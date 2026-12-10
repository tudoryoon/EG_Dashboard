"""Build the Research/RAMP snapshot from the public Ramp AI Index chart feeds."""
import json
import math
import re
from collections import defaultdict
from datetime import datetime
from pathlib import Path

import requests
from bs4 import BeautifulSoup


SOURCE = "https://ramp.com/data/ai-index"
TARGET = Path(__file__).resolve().parents[1] / "data" / "study-ramp.js"
MONTH_FIELDS = ["median_pepm", "top_10_percent_median_pepm", "top_1_percent_median_pepm"]
PRICE_TYPES = ["all_tokens", "uncached_input", "output"]
PRICE_KEYS = ["blend", "openai", "anthropic"]


def number(x):
    if not isinstance(x, (int, float)) or not math.isfinite(x) or x < 0:
        raise ValueError(f"Invalid Ramp value: {x!r}")
    return x


def adoption_series(overall, vendors):
    if not overall or not vendors:
        raise ValueError("Missing Ramp adoption history")
    by_month = defaultdict(dict)
    def add(row, label):
        month = row["date_month"][:7]
        rate = number(row["adoption_rate_pct"])
        if rate > 100 or label in by_month[month]:
            raise ValueError(f"Invalid or duplicate adoption rate: {month} {label}")
        by_month[month][label] = round(rate, 6)

    for row in overall:
        add(row, "전체")
    for row in vendors:
        add(row, row["vendor"])
    labels = ["전체", *sorted({row["vendor"] for row in vendors})]
    return {"labels": labels, "rows": [[month, *[rates.get(k) for k in labels]]
                                      for month, rates in sorted(by_month.items())]}


def build(months, volumes, prices):
    monthly = sorted([[r["date_month"][:7], *[round(number(r[k]), 4) for k in MONTH_FIELDS]]
                      for r in months])
    weekly = {k: defaultdict(lambda: defaultdict(float)) for k in ("token_volume", "token_spend")}
    for r in volumes:
        if r["period_grain"] == "weekly" and r["dimension_type"] == "model":
            weekly[r["metric_key"]][r["period_end"]][r["model_maker"]] += number(r["metric_value"])
    makers = sorted({maker for weeks in weekly.values() for row in weeks.values() for maker in row})
    by_type = {t: defaultdict(dict) for t in PRICE_TYPES}
    for r in prices:
        if r["token_type"] in by_type and r["series_key"] in PRICE_KEYS:
            by_type[r["token_type"]][r["usage_date"]][r["series_key"]] = round(number(r["price_per_million"]), 6)
    if not monthly or not all(weekly.values()) or not all(by_type.values()):
        raise ValueError("Incomplete Ramp feed; keeping previous snapshot")
    return {
        "monthly": monthly, "makers": makers,
        "weekly": {k: [[day, *[round(row.get(m, 0), 8) for m in makers]]
                       for day, row in sorted(weeks.items())] for k, weeks in weekly.items()},
        "prices": {k: [[day, *[row.get(m) for m in PRICE_KEYS]] for day, row in sorted(days.items())]
                   for k, days in by_type.items()},
    }


def token_week_summary(html):
    for table in BeautifulSoup(html, "html.parser").find_all("table"):
        rows = [[c.get_text(" ", strip=True) for c in tr.select("th,td")] for tr in table.select("tr")]
        if not rows or len(rows[0]) != 4 or not rows[0][1].startswith("Week ending "):
            continue
        end, base = (datetime.strptime(s, "Week ending %b %d, %Y").date().isoformat() for s in rows[0][1:3])
        if base >= end:
            raise ValueError("Invalid Ramp weekly comparison dates")
        prices, shares = {}, {}
        for label, current, prior, _ in rows[1:]:
            category, _, name = label.partition(": ")
            if category == "Blended price per million tokens" and current.startswith("$"):
                prices[name] = number(float(current[1:]))
            elif category == "Share of token spend" and current.endswith("%"):
                shares[name] = number(float(current[:-1]))
        if "OpenAI & Anthropic" not in prices or not shares or max(shares.values()) > 100:
            raise ValueError("Incomplete Ramp weekly summary")
        note = table.find_previous("p")
        match = re.search(r"Total token spending (rose|fell) ([\d.]+)%", note.get_text(" ", strip=True) if note else "")
        change = float(match[2]) * (1 if match[1] == "rose" else -1) if match else None
        return {"weekEnd": end, "comparisonWeekEnd": base, "blendedPrices": prices,
                "spendSharesPct": shares, "spendChangePct": change}
    raise ValueError("Missing Ramp tokenomics summary")


def main():
    session = requests.Session()
    page = session.get(SOURCE, timeout=45)
    page.raise_for_status()
    body = "".join(json.loads(chunk)[1] for chunk in re.findall(
        r"self\.__next_f\.push\((\[1,.*?\])\)</script>", page.text, re.S))
    def prop(name):
        token = json.dumps(name) + ":"
        return json.JSONDecoder().raw_decode(body, body.index(token) + len(token))[0]

    params = {"format": "public", "version": prop("dataVersion")}
    def feed(name):
        response = session.get(f"{SOURCE}/chart-data/{name}", params=params, timeout=60)
        response.raise_for_status()
        return response.json()

    data = build(prop("spendPerEmployee"), feed("tokenVolumes"), feed("tokenPrices"))
    data["adoption"] = adoption_series(prop("adoptionOverall"), prop("adoptionVendor"))
    data["tokenWeekSummary"] = token_week_summary(page.text)
    tmp = TARGET.with_suffix(".tmp")
    tmp.write_text("window.studyRampData=" + json.dumps(data, separators=(",", ":"), allow_nan=False) + ";\n",
                   encoding="utf-8")
    tmp.replace(TARGET)
    print("Latest month / week ending / price date:", data["monthly"][-1][0],
          data["weekly"]["token_volume"][-1][0], data["prices"]["all_tokens"][-1][0])


if __name__ == "__main__":
    main()
