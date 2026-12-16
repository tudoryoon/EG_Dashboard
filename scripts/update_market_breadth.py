from __future__ import annotations

import argparse
import gzip
import json
from datetime import datetime, timezone
from pathlib import Path

import numpy as np
import pandas as pd
import yfinance as yf

ROOT = Path(__file__).resolve().parents[1]
RS_PATH = ROOT / "data" / "market-rs-data.js"
OUTPUT_PATH = ROOT / "data" / "market-breadth-data.js"
WARMUP_PATH = ROOT / "data" / "market-breadth-warmup.json.gz"
WINDOW = 252
START = "2007-01-01"
HISTORY_START = "2006-01-01"
RS_START = "2025-01-01"
ARCHIVE_SESSIONS = 4530  # XNYS trading days from 2007 through 2024.
yf.set_tz_cache_location(str(ROOT / ".yfinance-cache"))


def load_rs() -> dict:
    text = RS_PATH.read_text(encoding="utf-8").strip()
    return json.loads(text.removeprefix("window.marketRsData = ").rstrip(";"))


def load_warmup() -> dict:
    if WARMUP_PATH.exists():
        return json.loads(gzip.decompress(WARMUP_PATH.read_bytes()))
    return {"dates": [], "prices": {}, "unavailable": {}}


def save_warmup(cache: dict) -> None:
    raw = json.dumps(cache, separators=(",", ":"), sort_keys=True).encode()
    WARMUP_PATH.write_bytes(gzip.compress(raw, mtime=0))


def get_close(frame: pd.DataFrame, ticker: str) -> pd.Series:
    if frame.empty:
        return pd.Series(dtype=float)
    try:
        part = frame[ticker] if isinstance(frame.columns, pd.MultiIndex) else frame
        close = part["Close"].dropna()
    except KeyError:
        return pd.Series(dtype=float)
    close.index = pd.to_datetime(close.index).tz_localize(None)
    return close.loc[(close > 0) & np.isfinite(close)]


def closing_extremes(prices: pd.Series):
    valid = prices.where((prices > 0) & np.isfinite(prices))
    rolling = valid.rolling(WINDOW, min_periods=WINDOW)
    high, low = rolling.max().to_numpy(), rolling.min().to_numpy()
    close = valid.to_numpy()
    eligible = np.isfinite(high) & np.isfinite(low) & np.isfinite(close)
    return eligible, eligible & (close >= high - 1e-9), eligible & (close <= low + 1e-9)


def encode_history(prices: pd.Series) -> str:
    # One character per session keeps the archive small and lets daily runs
    # recompute counts for today's universe without redownloading old closes.
    eligible, high, low = closing_extremes(prices)
    states = np.select([high & low, high, low, eligible], [b"B", b"H", b"L", b"."], default=b"-")
    return states.tobytes().decode("ascii")


def backfill_history(source: dict, cache: dict, *, full: bool = False) -> dict:
    archive = cache.setdefault("archive", {"dates": [], "signals": {}, "unavailable": {}})
    missing = []
    today = datetime.now(timezone.utc).date()
    for row in source["rows"]:
        ticker = row["ticker"]
        if row.get("isIndex") or ticker in archive["signals"] or ticker not in cache["prices"]:
            continue
        failed = archive["unavailable"].get(ticker)
        if not full and failed and (today - datetime.fromisoformat(failed).date()).days < 7:
            continue
        missing.append(ticker)
    if not missing:
        return cache
    if not full:
        missing = missing[:30]
    if not archive["dates"]:
        frame = yf.download(["^GSPC"], start=HISTORY_START, end=RS_START, auto_adjust=False,
                            progress=False, group_by="ticker", timeout=30)
        calendar = get_close(frame, "^GSPC").index
        if len(calendar[calendar < START]) != WINDOW - 1 or len(calendar[calendar >= START]) != ARCHIVE_SESSIONS:
            raise ValueError("Incomplete 2006-2024 Breadth benchmark calendar")
        archive["dates"] = calendar.strftime("%Y-%m-%d").tolist()
    index = pd.to_datetime(archive["dates"])
    first = index.searchsorted(START)
    for offset in range(0, len(missing), 80):
        batch = missing[offset:offset + 80]
        frame = yf.download(batch, start=HISTORY_START, end=RS_START, auto_adjust=False,
                            progress=False, threads=8, group_by="ticker", timeout=30)
        for ticker in batch:
            close = get_close(frame, ticker)
            if close.empty:
                archive["unavailable"][ticker] = today.isoformat()
                continue
            archive["signals"][ticker] = encode_history(close.reindex(index))[first:]
            archive["unavailable"].pop(ticker, None)
        if offset % 320 == 0 or offset + len(batch) == len(missing):
            save_warmup(cache)
        print(f"Breadth archive {offset + len(batch)}/{len(missing)}; cached {len(archive['signals'])}, failed {len(archive['unavailable'])}", flush=True)
    return cache


def backfill_warmup(source: dict, cache: dict, *, full: bool = False) -> dict:
    rows = [row for row in source["rows"] if not row.get("isIndex")]
    dates = source["historyDates"]
    missing = []
    for row in rows:
        ticker = row["ticker"]
        if ticker in cache["prices"]:
            continue
        previous_failure = cache["unavailable"].get(ticker, "")
        if not full and previous_failure:
            age = (datetime.now(timezone.utc).date() - pd.Timestamp(previous_failure).date()).days
            if age < 7:
                continue
        history = source["histories"].get(ticker, {}).get("price", [])
        first = next((dates[i] for i, value in enumerate(history) if value is not None), None)
        # A later listing cannot have enough pre-2025 history for the first chart date.
        if first and first > dates[0]:
            continue
        missing.append(ticker)
    if not full:
        missing = missing[:30]
    if not missing and cache["dates"]:
        return cache
    today = datetime.now(timezone.utc).date().isoformat()
    for offset in range(0, max(1, len(missing)), 80):
        batch = missing[offset:offset + 80]
        symbols = batch + (["^GSPC"] if not cache["dates"] else [])
        if not symbols:
            continue
        frame = yf.download(symbols, start="2024-01-01", end=RS_START, auto_adjust=False,
                            progress=False, threads=8, group_by="ticker", timeout=20)
        if not cache["dates"]:
            benchmark = get_close(frame, "^GSPC")
            if len(benchmark) < 251:
                raise RuntimeError("Insufficient 2024 benchmark sessions for Breadth")
            cache["dates"] = [day.strftime("%Y-%m-%d") for day in benchmark.index]
        index = pd.to_datetime(cache["dates"])
        for ticker in batch:
            close = get_close(frame, ticker)
            if close.empty:
                cache["unavailable"][ticker] = today
                continue
            aligned = close.reindex(index)
            cache["prices"][ticker] = [None if pd.isna(value) else round(float(value), 2) for value in aligned]
            cache["unavailable"].pop(ticker, None)
        save_warmup(cache)
        print(f"Breadth warmup {min(offset + len(batch), len(missing))}/{len(missing)}; cached {len(cache['prices'])}", flush=True)
    return cache


def count_rs_history(source: dict, cache: dict) -> dict:
    dates = source["historyDates"]
    warm_dates = cache["dates"]
    high_count = np.zeros(len(dates), dtype=int)
    low_count = np.zeros(len(dates), dtype=int)
    eligible_count = np.zeros(len(dates), dtype=int)
    rows = [row for row in source["rows"] if not row.get("isIndex")]
    for row in rows:
        ticker = row["ticker"]
        current = source["histories"].get(ticker, {}).get("price", [])
        if len(current) != len(dates):
            raise ValueError(f"Breadth price history length mismatch: {ticker}")
        prior = cache["prices"].get(ticker, [None] * len(warm_dates))
        if len(prior) != len(warm_dates):
            raise ValueError(f"Breadth warmup history length mismatch: {ticker}")
        eligible, high, low = closing_extremes(pd.Series(prior + current, dtype=float))
        eligible_count += eligible[len(warm_dates):]
        high_count += high[len(warm_dates):]
        low_count += low[len(warm_dates):]
    if not dates or dates[0] != "2025-01-02":
        raise ValueError("Expected RS history starting 2025-01-02")
    if eligible_count[0] < len(rows) * .8:
        raise ValueError(f"Insufficient 2024 warmup coverage: {eligible_count[0]}/{len(rows)}")
    return {
        "updatedAt": source["updatedAt"], "startDate": RS_START, "window": WINDOW,
        "universeCount": len(rows), "universeBasis": "current-rs-all", "priceBasis": "close",
        "dates": dates,
        "series": {"newHigh": high_count.tolist(), "newLow": low_count.tolist(),
                   "eligible": eligible_count.tolist()},
        "source": {"label": "Yahoo Finance Close (2006-2024) / EG RS ALL closing prices (2025+)",
                   "input": "data/market-rs-data.js", "warmupInput": "data/market-breadth-warmup.json.gz"},
    }


def build_breadth(source: dict, cache: dict) -> dict:
    result = count_rs_history(source, cache)
    archive = cache.get("archive", {})
    dates = [day for day in archive.get("dates", []) if day >= START]
    if (len(dates) != ARCHIVE_SESSIONS or dates[0] != "2007-01-03" or dates[-1] != "2024-12-31"
            or dates != sorted(set(dates))):
        raise ValueError("Missing or invalid Breadth history calendar; run with --backfill")
    counts = {key: np.zeros(len(dates), dtype=int) for key in result["series"]}
    for row in source["rows"]:
        if row.get("isIndex"):
            continue
        ticker = row["ticker"]
        flags = archive["signals"].get(ticker)
        if flags is None:
            continue
        if len(flags) != len(dates) or set(flags) - set("-.HLB"):
            raise ValueError(f"Invalid Breadth archive for {ticker}")
        states = np.frombuffer(flags.encode("ascii"), dtype="S1")
        counts["eligible"] += states != b"-"
        counts["newHigh"] += (states == b"H") | (states == b"B")
        counts["newLow"] += (states == b"L") | (states == b"B")
    # Older cohorts are naturally smaller. Test full coverage at the join, not in 2007.
    if counts["eligible"].min() == 0 or counts["eligible"][-1] < result["series"]["eligible"][0] * .97:
        raise ValueError("Insufficient Breadth archive coverage; run with --backfill")
    result["startDate"] = START
    result["dates"] = dates + result["dates"]
    for key, values in counts.items():
        result["series"][key] = values.tolist() + result["series"][key]
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description="Daily 52-week closing-price highs/lows from the RS ALL universe")
    parser.add_argument("--backfill", action="store_true", help="Backfill all missing historical symbols; daily runs cap each pass at 30")
    args = parser.parse_args()
    source = load_rs()
    cache = backfill_warmup(source, load_warmup(), full=args.backfill)
    cache = backfill_history(source, cache, full=args.backfill)
    payload = build_breadth(source, cache)
    OUTPUT_PATH.write_text("window.marketBreadthData = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8", newline="\n")
    print(f"Breadth {payload['dates'][0]} to {payload['updatedAt']}: highs {payload['series']['newHigh'][-1]}, lows {payload['series']['newLow'][-1]}, eligible {payload['series']['eligible'][-1]}", flush=True)


if __name__ == "__main__":
    main()
