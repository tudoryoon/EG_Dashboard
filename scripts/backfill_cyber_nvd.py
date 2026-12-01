"""One-time historical bootstrap: pip install requests ijson. No incident details persisted."""
import gzip
import io
import json
from collections import Counter
from datetime import date, datetime, timezone

import ijson
import requests

import update_cyber_weekly as c


def main():
    today = datetime.now(timezone.utc).date()
    counts, seen = Counter(), set()
    feeds = "https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-"
    # Feed year refers to the ID, not publication year; include every partition.
    for year in range(2002, today.year + 1):
        response = requests.get(f"{feeds}{year}.json.gz", timeout=120)
        response.raise_for_status()
        count = 0
        with gzip.GzipFile(fileobj=io.BytesIO(response.content)) as stream:
            for row in ijson.items(stream, "vulnerabilities.item.cve"):
                key = row["id"]
                if row["vulnStatus"] == "Rejected" or key in seen:
                    continue
                counts[date.fromisoformat(row["published"][:10])] += 1
                seen.add(key)
                count += 1
        if not count:
            raise ValueError(f"Empty NVD partition {year}")
        print(year, count, flush=True)
    data = json.loads(c.PATH.read_text(encoding="utf-8").removeprefix(c.PREFIX).strip().removesuffix(";"))
    series = data["nvd"]
    weekly = series["weeks"]
    daily = series.setdefault("days", {})
    d = date(2003, 1, 6)
    end = min(c.monday(today), c.monday(max(counts) + c.DAY))
    while d < end:
        dates = [d + i * c.DAY for i in range(7)]
        n = sum(counts[x] for x in dates)
        # An API snapshot may be fresher than the bulk feeds. Never overwrite it.
        if weekly.setdefault(d.isoformat(), n) == n:
            for day in dates:
                daily.setdefault(day.isoformat(), counts[day])
        d += c.WEEK
    series["weeks"] = dict(sorted(weekly.items()))
    series["days"] = dict(sorted(daily.items()))
    series["bulkSource"] = "https://nvd.nist.gov/vuln/data-feeds"
    c.PATH.write_text(c.PREFIX + json.dumps(data, separators=(",", ":")) + ";\n", encoding="utf-8", newline="\n")
    print(len(weekly), "weeks", len(daily), "daily counts")


if __name__ == "__main__":
    main()
