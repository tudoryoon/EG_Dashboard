"""Build the Research/RAMP snapshot from the public Ramp AI Index chart feeds."""
import json
import math
import re
from collections import defaultdict
from pathlib import Path

import requests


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
    tmp = TARGET.with_suffix(".tmp")
    tmp.write_text("window.studyRampData=" + json.dumps(data, separators=(",", ":"), allow_nan=False) + ";\n",
                   encoding="utf-8")
    tmp.replace(TARGET)
    print("Latest month / week ending / price date:", data["monthly"][-1][0],
          data["weekly"]["token_volume"][-1][0], data["prices"]["all_tokens"][-1][0])


if __name__ == "__main__":
    main()
