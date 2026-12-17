"""Build the optional pre-2025 close window for the RS period chart only."""
from __future__ import annotations

import json
from datetime import datetime, timezone

import requests

from market_rs_refresh_guard import load_payload
from msci_acwi_ntr import KEY as ACWI_KEY, TICKER as ACWI_TICKER
from update_market_breadth import ROOT, WINDOW, load_rs, load_warmup

OUTPUT = ROOT / "data" / "market-rs-warmup.js"


def refresh_closes(ticker, dates, overlap):
    """Require overlapping 2025 quotes on the same price basis before joining."""
    def stamp(day):
        return int(datetime.fromisoformat(day).replace(tzinfo=timezone.utc).timestamp())

    response = requests.get(
        f"https://query1.finance.yahoo.com/v8/finance/chart/{ticker}",
        params={"period1": stamp(dates[0]), "period2": stamp("2025-01-15"), "interval": "1d"},
        headers={"User-Agent": "Mozilla/5.0"}, timeout=20,
    )
    response.raise_for_status()
    chart = response.json()["chart"]["result"][0]
    quotes = {
        datetime.fromtimestamp(ts, timezone.utc).date().isoformat(): round(value, 2)
        for ts, value in zip(chart["timestamp"], chart["indicators"]["quote"][0]["close"])
        if value and value > 0
    }
    if not overlap or any(quotes.get(day) != round(price, 2) for day, price in overlap.items()):
        raise ValueError(f"{ticker}: Yahoo closes do not match the RS price basis")
    return [quotes.get(day) for day in dates]


def build_warmup(rs, breadth, previous, acwi):
    dates = breadth["dates"]
    if (len(dates) != WINDOW or dates != sorted(set(dates)) or dates[0] != "2024-01-02"
            or dates[-1] != "2024-12-31" or rs["historyDates"][0] != "2025-01-02"):
        raise ValueError("Invalid 2024 RS lookback calendar")
    saved = previous.get("prices", {}) if previous.get("dates") == dates else {}
    prices = {}
    for row in rs["rows"]:
        ticker = row["ticker"]
        current = rs["histories"][ticker]["price"]
        if not current[0]:
            continue
        if ticker == ACWI_TICKER:
            levels = dict(zip(acwi["dates"], acwi["values"]))
            prior = [levels.get(day) for day in dates]
        else:
            prior = saved.get(ticker) or breadth["prices"].get(ticker)
            # A large jump can indicate a split or ticker change. Never infer a factor.
            if not prior or not prior[-1] or not 0.6 <= prior[-1] / current[0] <= 1.6:
                overlap = dict(zip(rs["historyDates"][:3], current[:3]))
                print(f"Checking {ticker} against January 2025 closes", flush=True)
                prior = refresh_closes(ticker, dates, overlap)
        if len(prior) != WINDOW or not prior[-1] or any(x is not None and x <= 0 for x in prior):
            raise ValueError(f"Invalid 2024 RS closes for {ticker}")
        prices[ticker] = prior
    return {"dates": dates, "prices": prices}


def main():
    rs = load_rs()
    previous = load_payload(OUTPUT, "marketRsWarmup")
    acwi = load_payload(ROOT / "data" / "market-price-data.js", "marketPriceData")["items"][ACWI_KEY]
    result = build_warmup(rs, load_warmup(), previous, acwi)
    if result != previous:
        text = json.dumps(result, sort_keys=True, separators=(",", ":"), allow_nan=False)
        OUTPUT.write_text("window.marketRsWarmup = " + text + ";\n", encoding="utf-8", newline="\n")
    print(f"RS lookback: {len(result['prices'])} symbols, {len(result['dates'])} sessions")


if __name__ == "__main__":
    main()
