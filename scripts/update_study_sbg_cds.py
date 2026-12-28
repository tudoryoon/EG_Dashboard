"""SoftBank Group JPY senior 5Y CDS: DTCC spreads and estimates from upfront trades."""
from __future__ import annotations

import argparse
import csv
import io
import json
import math
import statistics
import zipfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta

import update_study_cds as dtcc


OUTPUT = dtcc.ROOT / "data" / "study-sbg-cds-data.js"
PREFIX = "window.studySbgCdsData = "
MOF = "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/"
ISSUER = {"sbg": {"ticker": "SBG", "name": "SoftBank Group", "color": "#be185d"}}
COUPON = 0.01
RECOVERY = 0.35


def jgb_rates():
    rates = {}
    for path in ("historical/jgbcme_all.csv", "jgbcme.csv"):
        lines = dtcc.fetch_bytes(MOF + path).decode("utf-8-sig", errors="replace").splitlines()
        start = next(i for i, line in enumerate(lines) if line.startswith("Date,"))
        for row in csv.DictReader(lines[start:]):
            try:
                day = datetime.strptime(row["Date"], "%Y/%m/%d").date()
                rate = float(row["5Y"])
            except (ValueError, TypeError):
                continue  # Holidays and footnotes
            if -5 < rate < 20:
                rates[day] = rate
    return rates


def estimate_bps(day, maturity, upfront, rate_pct):
    import QuantLib as ql

    # Use the actual contract maturity. The flat prior JGB yield is a proxy, not an ISDA curve.
    t, end = ql.Date.from_date(day), ql.Date.from_date(maturity)
    ql.Settings.instance().evaluationDate = t
    curve = ql.YieldTermStructureHandle(ql.FlatForward(t, rate_pct / 100, ql.Actual365Fixed()))
    schedule = ql.Schedule(t, end, ql.Period(3, ql.Months), ql.Japan(), ql.Following,
                           ql.Unadjusted, ql.DateGeneration.CDS2015, False)
    cds = ql.CreditDefaultSwap(ql.Protection.Buyer, 1e6, upfront, COUPON, schedule,
                               ql.Following, ql.Actual360(), True, True, t, ql.Date(),
                               None, ql.Actual360(True), True, t, 3)
    return 1e4 * cds.conventionalSpread(RECOVERY, curve, ql.Actual365Fixed(), ql.CreditDefaultSwap.ISDA)


def positive_amount(value):
    try:
        amount = float(value.replace(",", ""))  # Never strip the cap marker (+).
    except ValueError:
        return None
    return amount if math.isfinite(amount) and amount > 0 else None


def price_trade(row, rates):
    if (dtcc.normalize_name(row.get("underlying asset name", "")) != "SOFTBANK GROUP CORP"
            or row.get("action type") != "NEWT" or row.get("event type") != "TRAD"
            or "CDS CORP SN SR" not in dtcc.normalize_name(row.get("upi fisn", ""))
            or row.get("notional currency-leg 1") != "JPY"
            or not row.get("dissemination identifier")
            or any(row.get(field, "").upper() in {"TRUE", "1", "Y"} for field in
                   ("non-standardized term indicator", "package indicator", "custom basket indicator"))):
        return None
    day = dtcc.parse_iso_date(row.get("execution timestamp", ""))
    effective = dtcc.parse_iso_date(row.get("effective date", ""))
    maturity = dtcc.parse_iso_date(row.get("expiration date", ""))
    # Some novations also appear as NEWT/TRAD at the historical contract's spread.
    if not day or not effective or not 0 <= (effective - day).days <= 5:
        return None
    if not maturity or not dtcc.MIN_TENOR_DAYS <= (maturity - day).days <= dtcc.MAX_TENOR_DAYS:
        return None
    notional = positive_amount(row.get("notional amount-leg 1", ""))
    trade = {"id": row["dissemination identifier"], "executedAt": row["execution timestamp"],
             "maturity": maturity.isoformat(), "notionalJpy": notional}
    if row.get("spread-leg 1"):
        if row.get("spread notation-leg 1") != "3":
            return None
        bps = dtcc.parse_spread_bps(row["spread-leg 1"], "3")
        return {**trade, "kind": "reported", "spreadBps": bps} if bps is not None else None
    fee = positive_amount(row.get("other payment amount", ""))
    if (not fee or not notional or fee >= notional * (1 - RECOVERY)
            or row.get("other payment type") != "UFRO" or row.get("other payment currency") != "JPY"
            or positive_amount(row.get("fixed rate-leg 1", "")) != COUPON
            or row.get("fixed rate payment frequency period-leg 1") != "MNTH"
            or row.get("fixed rate payment frequency period multiplier-leg 1") != "3"
            or row.get("fixed rate day count convention-leg 1") != "A004"
            or maturity.month not in (3, 6, 9, 12) or maturity.day != 20):
        return None
    prior = next((d for i in range(1, 11) if (d := day - timedelta(days=i)) in rates), None)
    if not prior:
        raise ValueError(f"No recent prior MOF 5Y rate for {day}")
    bps = estimate_bps(day, maturity, fee / notional, rates[prior])
    if not 1 <= bps <= 2000:
        return None
    return {**trade, "kind": "estimated", "spreadBps": round(bps, 3), "upfrontJpy": fee,
            "rateDate": prior.isoformat(), "ratePct": rates[prior]}


def fetch_rows(entry):
    with zipfile.ZipFile(io.BytesIO(dtcc.fetch_bytes(entry["fullFilePath"]))) as archive:
        name = next(n for n in archive.namelist() if n.lower().endswith(".csv"))
        with archive.open(name) as raw:
            header = raw.readline().decode("utf-8-sig")
            if "underlying asset name" not in header.lower() or "other payment amount" not in header.lower():
                raise ValueError(f"Unexpected DTCC schema: {name}")
            lines = [line.decode("utf-8") for line in raw if b"SOFTBANK" in line.upper()]
            return [dtcc.lower_row(row) for row in csv.DictReader([header, *lines])]


def build_series(trades, latest):
    groups = defaultdict(list)
    for trade in trades:
        groups[trade["executedAt"][:10]].append(trade)
    daily = {}
    for day, rows in groups.items():
        rows.sort(key=lambda r: (r["executedAt"], r["id"]))
        daily[day] = {"sbg": {
            "observedBps": round(statistics.median(r["spreadBps"] for r in rows), 2),
            "trades": rows, "directTradeCount": sum(r["kind"] == "reported" for r in rows),
            "allTradeCount": len(rows),
        }}
    payload = dtcc.build_payload(daily, latest, ISSUER)
    item = payload["items"]["sbg"]
    item["trades"] = item.pop("directTrades")
    for field in ("lowBps", "highBps", "directTradeCounts", "allTradeCounts"):
        item.pop(field)
    if not item["latest"]["observedDays"]:
        raise ValueError("No usable SoftBank CDS trades; preserving prior data")
    return {"updatedAt": latest.isoformat(), "dates": payload["dates"], "item": item}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--backfill", action="store_true")
    args = parser.parse_args()
    existing = {}
    if OUTPUT.exists():
        raw = OUTPUT.read_text(encoding="utf-8").removeprefix(PREFIX).strip().removesuffix(";")
        existing = json.loads(raw)
    files = {day.isoformat(): entry for entry in dtcc.fetch_file_list()
             if (day := dtcc.parse_file_date(entry["fileName"]))}
    latest = date.fromisoformat(max(files))
    if latest.isoformat() < existing.get("updatedAt", ""):
        raise ValueError("DTCC file list regressed")
    start = (latest - timedelta(days=dtcc.LOOKBACK_DAYS)).isoformat()
    refresh = (latest - timedelta(days=dtcc.DEFAULT_REFRESH_DAYS)).isoformat()
    known = {d for d in existing.get("files", []) if d >= start}
    selected = sorted(d for d in files if d >= start and (args.backfill or d >= refresh or d not in known))
    # Replace by source file but chart by execution day, including late reports.
    trades = {t["id"]: t for group in existing.get("item", {}).get("trades", []) for t in group
              if t["fileDate"] not in selected and t["executedAt"][:10] >= start}
    rates = jgb_rates()
    with ThreadPoolExecutor(max_workers=8) as pool:
        # QuantLib uses a process-global evaluation date, so only the I/O runs in parallel.
        for day, rows in zip(selected, pool.map(fetch_rows, (files[d] for d in selected))):
            for row in rows:
                trade = price_trade(row, rates)
                if trade:
                    trades[trade["id"]] = {**trade, "fileDate": day}
    result = build_series(trades.values(), latest)
    result["files"] = sorted(known.union(selected))
    if result["item"]["latest"]["observedDate"] < existing.get("item", {}).get("latest", {}).get("observedDate", ""):
        raise ValueError("SoftBank last observation regressed")
    OUTPUT.write_text(PREFIX + json.dumps(result, separators=(",", ":")) + ";\n", encoding="utf-8", newline="\n")
    print(f"SBG CDS through {latest}, refreshed {len(selected)} files: {result['item']['latest']}")


if __name__ == "__main__":
    main()
