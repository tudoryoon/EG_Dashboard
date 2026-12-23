"""Publish aggregate counts only; never retain incident narratives or victim details."""
import argparse
import json
import re
import sys
import time
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

import requests

START = date(2023, 1, 2)
WEEK = timedelta(days=7)
DAY = timedelta(days=1)
ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / "data" / "research-cyber-weekly.js"
PREFIX = "window.cyberWeeklyData = "
RANSOM = "https://data.ransomware.live/posts.json"
MIRROR = "https://ransom.privtools.eu/assets/victims.json"
AI = "https://hackingincidents.ai/incidents.json"
NVD = "https://services.nvd.nist.gov/rest/json/cves/2.0"
VERIFIED_REPORT_DAYS = {
    "https://www.thestar.com.my/tech/tech-news/2023/05/22/deepfake-scam-in-china-fans-worries-over-ai-driven-fraud": "2023-05-22",
}


def monday(d):
    return d - timedelta(days=d.weekday())


def exact_day(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        return None


def discovery_day(value):
    if not isinstance(value, str):
        return None
    try:
        stamp = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    return (stamp.astimezone(timezone.utc) if stamp.tzinfo else stamp).date()


def fetch(url, params=None):
    for attempt in range(3):
        response = requests.get(url, params=params, timeout=(10, 90))
        if response.status_code not in (429, 500, 502, 503, 504) or attempt == 2:
            response.raise_for_status()
            return response.json()
        delay = response.headers.get("Retry-After", "")
        if delay.isdigit() and int(delay) > 120:
            response.raise_for_status()
        time.sleep(int(delay) if delay.isdigit() else 10 * (attempt + 1))


def week_counts(records, through, today):
    last = min(monday(today) - WEEK, monday(through + DAY) - WEEK)
    counts = Counter(monday(d) for d in records.values())
    weeks = {}
    d = START
    while d <= last:
        weeks[d.isoformat()] = counts[d]
        d += WEEK
    if not weeks or not sum(weeks.values()):
        raise ValueError("No usable weekly history")
    daily = Counter(records.values())
    days = {}
    d = START
    while d <= min(today - DAY, through):
        days[d.isoformat()] = daily[d]
        d += DAY
    return {"weeks": weeks, "days": days, "sourceThrough": through.isoformat(), "checked": today.isoformat()}


def ransomware(raw, today):
    seen = {}
    for row in raw:
        # The public dump does not consistently expose a record ID.
        key = tuple(" ".join((row[k] or "").casefold().split()) for k in ("group_name", "post_title"))
        d = discovery_day(row["discovered"])
        if all(key) and d and d <= today:
            seen[key] = min(d, seen.get(key, d))
    if not seen:
        raise ValueError("No dated ransomware claims")
    return week_counts(seen, max(seen.values()), today)


def ai_incidents(raw, today):
    through = exact_day(raw["updated"])
    seen = {}
    undated = set()
    for r in raw["incidents"]:
        if r["confidence"] not in ("CONFIRMED", "STRONG"):
            continue
        key = r["id"]
        if not key:
            raise ValueError("Missing AI record ID")
        d = exact_day(r.get("disclosed"))
        if not d:
            # Activity date is not a disclosure date; use earliest dated source instead.
            dated = []
            for s in r["sources"]:
                reported = s.get("date")
                verified = VERIFIED_REPORT_DAYS.get(s.get("url"))
                if verified and reported == verified[:7]:
                    reported = verified
                if day := exact_day(reported):
                    dated.append(day)
            d = min(dated, default=None)
        if d and d <= through:
            seen[key] = min(d, seen.get(key, d))
        else:
            undated.add(key)
    return {**week_counts(seen, through, today), "excludedNoDay": len(undated - seen.keys())}


def nvd_week(start, daily=None):
    params = {"pubStartDate": start.isoformat() + "T00:00:00.000Z",
              "pubEndDate": (start + WEEK - DAY).isoformat() + "T23:59:59.999Z",
              "noRejected": "", "resultsPerPage": 2000, "startIndex": 0}
    ids = set()
    while True:
        page = fetch(NVD, params)
        rows = page["vulnerabilities"]
        if page["startIndex"] != params["startIndex"]:
            raise ValueError("Unexpected NVD page")
        for record in rows:
            cve = record["cve"]
            d = exact_day(cve["published"][:10])
            if not d or not start <= d < start + WEEK or cve.get("vulnStatus") == "Rejected":
                raise ValueError("Unexpected NVD publication window/status")
            if cve["id"] not in ids and daily is not None:
                daily[d.isoformat()] += 1
            ids.add(cve["id"])
        params["startIndex"] += len(rows)
        if params["startIndex"] >= page["totalResults"]:
            if len(ids) != page["totalResults"]:
                raise ValueError("NVD total mismatch")
            return len(ids)
        if not rows:
            raise ValueError("Incomplete NVD page")
        time.sleep(6.2)


def nvd_annual(today):
    # Re-query totals, not cached weekly buckets: rejections can revise past years.
    # Calendar quarters fit NVD's 120-day limit. Cache common quarters within a run.
    end = today - DAY
    prior_year = end.year - 1
    prior_end = date(prior_year, 2, 28) if (end.month, end.day) == (2, 29) else end.replace(year=prior_year)
    totals = {}

    def through(last):
        total = 0
        for month in range(1, last.month + 1, 3):
            start = date(last.year, month, 1)
            stop = min(last, date(last.year, month + 3, 1) - DAY) if month < 10 else last
            if (start, stop) not in totals:
                if totals:
                    time.sleep(6.2)
                page = fetch(NVD, {
                    "pubStartDate": start.isoformat() + "T00:00:00.000Z",
                    "pubEndDate": stop.isoformat() + "T23:59:59.999Z",
                    "noRejected": "", "resultsPerPage": 1,
                })
                count = page["totalResults"]
                if type(count) is not int or count < 0 or (not count and (stop - start).days >= 7):
                    raise ValueError(f"Invalid NVD total for {start} through {stop}")
                totals[start, stop] = count
            total += totals[start, stop]
        return total

    current = through(end)
    previous = through(date(prior_year, 12, 31))
    matched = through(prior_end)
    if matched > previous:
        raise ValueError("Prior YTD exceeds annual CVE count")
    return {"sourceThrough": end.isoformat(), "priorThrough": prior_end.isoformat(),
            "yearToDate": current, "priorYear": previous, "priorYearToDate": matched,
            "checked": today.isoformat()}


def collect(keys, today, backfill, bootstrap_mirror=False):
    old = json.loads(PATH.read_text(encoding="utf-8").removeprefix(PREFIX).strip().removesuffix(";")) if PATH.exists() else {}
    out = dict(old)
    errors = []
    for key in keys:
        try:
            if key == "umd":
                from cyber_umd import download
                item = download(today)
                if item["sourceThrough"] < old.get(key, {}).get("sourceThrough", ""):
                    raise ValueError("UMD source regressed")
                out[key] = item
                print(key, item["sourceThrough"], item["records"], flush=True)
            elif key == "nvdAnnual":
                if "nvd" in keys:
                    time.sleep(6.2)
                item = nvd_annual(today)
                if item["sourceThrough"] < old.get(key, {}).get("sourceThrough", ""):
                    raise ValueError("Annual NVD source regressed")
                out[key] = item
                print(key, item, flush=True)
            elif key == "nvd":
                weeks = dict(old.get(key, {}).get("weeks", {}))
                days = dict(old.get(key, {}).get("days", {}))
                end = monday(today) - WEEK
                candidates = [end - i * WEEK for i in range((end - START).days // 7 + 1)]
                missing = [d for d in candidates[2:] if d.isoformat() not in weeks or d.isoformat() not in days]
                work = candidates[:2] + missing[:backfill]
                # Revisit older counts as well: CVEs can later be rejected.
                older = [d for d in candidates[2:] if d.isoformat() in weeks]
                if older:
                    work.append(older[today.toordinal() % len(older)])
                for d in work:
                    daily = Counter()
                    weeks[d.isoformat()] = nvd_week(d, daily)
                    for i in range(7):
                        day = (d + i * DAY).isoformat()
                        days[day] = daily[day]
                    out[key] = {**old.get(key, {}), "weeks": dict(sorted(weeks.items())), "days": dict(sorted(days.items())), "checked": today.isoformat(),
                                "sourceThrough": (date.fromisoformat(max(weeks)) + WEEK - DAY).isoformat()}
                    print(key, d, weeks[d.isoformat()], flush=True)
                    time.sleep(6.2)
            else:
                if key == "ransom":
                    if bootstrap_mirror and key in old:
                        raise ValueError("Mirror is only for an empty initial series")
                    url = MIRROR if bootstrap_mirror else RANSOM
                    item = {**ransomware(fetch(url), today), "sourceUrl": url}
                else:
                    item = {**ai_incidents(fetch(AI), today), "sourceUrl": AI}
                if item["sourceThrough"] < old.get(key, {}).get("sourceThrough", ""):
                    raise ValueError("Source regressed")
                out[key] = item
                print(key, item["sourceThrough"], len(item["weeks"]), flush=True)
        except Exception as exc:
            errors.append(key)
            print(f"{key}: {type(exc).__name__}: {exc}", file=sys.stderr, flush=True)
    if out != old:
        PATH.write_text(PREFIX + json.dumps(out, separators=(",", ":")) + ";\n", encoding="utf-8", newline="\n")
    return bool(errors)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    sources = ["umd", "ransom", "ai", "nvd", "nvdAnnual"]
    parser.add_argument("--sources", nargs="+", choices=sources, default=sources)
    parser.add_argument("--backfill", type=int, default=8)
    parser.add_argument("--bootstrap-ransom-mirror", action="store_true")
    args = parser.parse_args()
    sys.exit(collect(args.sources, datetime.now(timezone.utc).date(), args.backfill, args.bootstrap_ransom_mirror))
