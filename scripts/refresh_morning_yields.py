"""Small, independent Treasury refresh for the US close, before FRED catches up."""
import csv
import io
import math
import sys
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

import pandas_market_calendars as calendars
import requests

from update_market_macro import read_existing_payload, write_payload

ARCHIVE = "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/"
TERMS = (2, 5, 10, 30)


def completed_session(now):
    ny = now.astimezone(ZoneInfo("America/New_York"))
    end = ny.date() if ny.hour >= 16 else ny.date() - timedelta(days=1)
    return calendars.get_calendar("SIFMA_US").valid_days(end - timedelta(days=14), end)[-1].date().isoformat()


def curve(text, terms, target):
    rows = csv.DictReader(io.StringIO(text.lstrip("\ufeff")))
    columns = {name.strip().lower(): name for name in rows.fieldnames or []}
    result = {}
    for row in rows:
        day = datetime.strptime(row["Date"], "%m/%d/%Y").date().isoformat()
        if day > target:
            continue
        if day in result:
            raise ValueError(f"Duplicate Treasury date {day}")
        result[day] = {}
        for term in terms:
            raw = row[columns[f"{term} yr"]].strip()
            if raw in ("", "N/A"):
                continue
            value = float(raw)
            if not math.isfinite(value):
                raise ValueError(f"Invalid {term}Y on {day}")
            result[day][term] = value
    return result


def download(year, real, target):
    kind = "real-" if real else ""
    url = f"{ARCHIVE}par-{kind}yield-curve-rates-{year}.csv"
    response = requests.get(url, headers={"Cache-Control": "no-cache"}, timeout=(8, 20))
    response.raise_for_status()
    return curve(response.content.decode("utf-8-sig"), (5, 10) if real else TERMS, target)


def merge_points(item, recent):
    values = dict(zip(item["dates"], item["values"], strict=True))
    values.update(recent)
    item["dates"] = sorted(values)
    item["values"] = [values[d] for d in item["dates"]]


def apply_curves(payload, nominal, real):
    rates = payload["panels"]["rates"]["series"]
    policy = payload["panels"]["policy"]["series"]
    data = payload["dailyYieldDecomposition"]
    for term in TERMS:
        merge_points(rates[f"us{term}y"], {d: row[term] for d, row in nominal.items() if term in row})

    pending = set(data.get("treasuryDates", []))
    series = data["series"]
    points = {d: {k: values[i] for k, values in series.items()} for i, d in enumerate(data["dates"])}
    real5, bei5 = {}, {}
    for day in nominal.keys() & real.keys():
        if 5 in nominal[day] and 5 in real[day]:
            real5[day] = real[day][5]
            bei5[day] = round(nominal[day][5] - real5[day], 2)
        if day in points and day not in pending:
            continue
        if 10 in nominal[day] and 10 in real[day]:
            n, r = nominal[day][10], real[day][10]
            points[day] = {"nominal": n, "real": r, "bei": round(n - r, 2)}
            pending.add(day)
    for key, updates in (("real_5y", real5), ("inflation_5y", bei5)):
        item = policy[key]
        merge_points(item, {d: v for d, v in updates.items() if d > item["dates"][-1]})
    dates = sorted(points)
    data.update(dates=dates, updatedAt=dates[-1],
                series={k: [points[d][k] for d in dates] for k in series})
    if pending:
        data["treasuryDates"] = sorted(pending)
    payload["updatedAt"] = max(payload["updatedAt"], dates[-1], rates["us10y"]["dates"][-1])


def latest(payload):
    panels = payload["panels"]
    items = {f"us{t}y": panels["rates"]["series"][f"us{t}y"] for t in TERMS}
    items.update({k: panels["policy"]["series"][k] for k in ("real_5y", "inflation_5y")})
    items["10y_decomposition"] = payload["dailyYieldDecomposition"]
    return {k: v["dates"][-1] for k, v in items.items()}


def main():
    target = completed_session(datetime.now(ZoneInfo("America/New_York")))
    payload = read_existing_payload()
    oldest = min(latest(payload).values())
    print(f"Completed US bond session {target}; before: {latest(payload)}")
    if oldest >= target:
        return
    nominal, real = {}, {}
    for year in range(int(oldest[:4]), int(target[:4]) + 1):
        for is_real, destination in ((False, nominal), (True, real)):
            try:
                destination.update(download(year, is_real, target))
            except Exception as error:
                print(f"::warning::Treasury {year} real={is_real}: {error}")
    apply_curves(payload, nominal, real)
    write_payload(payload)
    print(f"After: {latest(payload)}")
    if min(latest(payload).values()) < target:
        print(f"::warning::Treasury data incomplete for {target}; retained actual observation dates.")
        sys.exit(1)


if __name__ == "__main__":
    main()
