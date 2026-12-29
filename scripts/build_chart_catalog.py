"""Build small symbol indexes for byte-range reads of the published market files."""
from __future__ import annotations

import base64
import hashlib
import json
import re
import sys
from bisect import bisect_left, bisect_right
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCES = {
    "data/market-rs-data.js": ("histories", "rs"),
    "data/market-price-data.js": ("items", "prices"),
}


def build(raw: bytes, field: str, ranks_path: Path | None = None) -> dict:
    text = raw.decode("utf-8")
    match = re.search(r'"' + field + r'"\s*:\s*\{', text)
    if not match:
        raise ValueError(f"No {field} in source")
    # Both files end with a mapping of symbols to histories. Decode one
    # value at a time to avoid keeping the full universe in memory.
    prefix = text[text.index("{"):match.start()].rstrip().removesuffix(",") + "}"
    meta = json.loads(prefix)
    profiles = {row["ticker"]: row for row in meta.get("rows", [])}
    decoder = json.JSONDecoder()
    rows = []
    closes = {}
    pos = match.end()
    offset = len(text[:pos].encode())
    while True:
        key_begin = re.compile(r'\s*').match(text, pos).end()
        key, end = decoder.raw_decode(text, key_begin)
        begin = re.compile(r'\s*:\s*').match(text, end).end()
        value, end = decoder.raw_decode(text, begin)
        start = offset + len(text[pos:begin].encode())
        stop = start + len(text[begin:end].encode())
        # Short content fingerprint detects different revisions during publication.
        stamp = hashlib.sha256(raw[start:stop]).hexdigest()[:24]
        span = [start, stop - 1, stamp]
        if field == "histories":
            if key in profiles:
                profile = profiles[key]
                row = {"ticker": key, "name": profile.get("name"), "span": span}
                for field_name in ("marketCap", "rsRatingAll", "atr21Pct", "asOfDate", "rsProvisional"):
                    if profile.get(field_name) is not None and profile[field_name] is not False:
                        row[field_name] = profile[field_name]
                rows.append(row)
                if ranks_path:
                    closes[key] = value["price"]
        else:
            rows.append({"symbol":value["symbol"], "label":value["label"],
                         "isIndex":bool(value.get("isIndex")), "span":span})
        sep = re.compile(r'\s*([,}])').match(text, end)
        if sep[1] == "}":
            break
        pos = sep.end()
        offset = stop + len(text[end:pos].encode())
    if not rows or (profiles and len(rows) != len(profiles)):
        raise ValueError("Some chart symbols are missing histories")
    result = {"updatedAt":meta["updatedAt"],"version":hashlib.sha256(raw).hexdigest()[:16]}
    if field == "histories":
        result.update(rows=rows, historyDates=meta["historyDates"])
        if ranks_path:
            warmup = (ROOT / "data/market-rs-warmup.js").read_text(encoding="utf-8")
            prior = json.loads(warmup.split("=", 1)[1].strip().removesuffix(";"))
            if len(prior["dates"]) != 252 or prior["dates"][-1] >= meta["historyDates"][0]:
                raise ValueError("Invalid RS momentum lookback")
            ranks = period_ranks(meta, closes, prior["prices"])
            # One small, independently verifiable range per ticker, not a full-universe app download.
            packed = bytearray(b"[")
            for row in rows:
                if len(packed) > 1:
                    packed.extend(b",\n")
                part = b'"' + base64.b64encode(ranks[row["ticker"]]) + b'"'
                start = len(packed)
                packed.extend(part)
                row["momentum"] = [start, len(packed) - 1, hashlib.sha256(part).hexdigest()[:24]]
            packed.extend(b"]\n")
            ranks_path.write_bytes(packed)
            result["momentumVersion"] = hashlib.sha256(packed).hexdigest()[:16]
    else:
        result.update(items=rows)
    return result


def period_ranks(meta, closes, prior):
    """Equivalent to dashboard.marketRsPeriodHistory, sorting once per day and period."""
    periods = {"1w": 5, "2w": 10, "1m": 21, "3m": 63, "6m": 126, "12m": 252}
    dates = meta["historyDates"]
    rows = {r["ticker"]: r for r in meta["rows"]}
    result = {key: bytearray(len(periods) * len(dates)) for key in rows}
    prices = {key: prior.get(key, [None] * 252) + closes[key] for key in rows}
    peers = [(key, values) for key, values in prices.items() if not rows[key].get("isIndex")]
    indexes = [key for key in rows if rows[key].get("isIndex")]
    positions = {day: i for i, day in enumerate(dates)}
    for p, (field, length) in enumerate(periods.items()):
        for i in range(len(dates)):
            offset = p * len(dates) + i
            end = 252 + i
            start = end - length
            ranked = [(v[end] / v[start] - 1, key) for key, v in peers
                      if (v[end] or 0) > 0 and (v[start] or 0) > 0]
            ranked.sort(reverse=True)
            n = len(ranked)
            first = 0
            while first < n:
                last = first + 1
                while last < n and ranked[last][0] == ranked[first][0]:
                    last += 1
                score = 99 if n == 1 else round(99 - 98 * (first + (last - first - 1) / 2) / (n - 1))
                for j in range(first, last):
                    result[ranked[j][1]][offset] = score
                first = last
            for key in indexes:
                v = prices[key]
                if n and (v[end] or 0) > 0 and (v[start] or 0) > 0:
                    change = 1 - v[end] / v[start]
                    lo = bisect_left(ranked, change, key=lambda pair: -pair[0])
                    hi = bisect_right(ranked, change, key=lambda pair: -pair[0])
                    result[key][offset] = round(1 + 98 * (n - lo - (hi - lo) / 2) / n)
        # Snapshot uses higher-precision adjusted prices than historical display data.
        for key, row in rows.items():
            i = positions.get(row.get("asOfDate") or meta["updatedAt"])
            if i is not None:
                result[key][p * len(dates) + i] = (row.get("rsPeriods") or {}).get(field) or 0
    return result


def briefing(raw: bytes) -> dict:
    payload = json.loads(raw.decode("utf-8").split("=", 1)[1].strip().removesuffix(";"))
    fields = ("ticker", "label", "name", "price", "previousClose", "dayChangePct",
              "currency", "priceDate", "isStalePrice", "marketCap")
    # Preserve memberships as well as ordering: a symbol can be in several sectors.
    return {"updatedAt": payload["updatedAt"], "sectorPanels": [
        {"key": sector["key"], "label": sector["label"],
         "items": [{k: row.get(k) for k in fields} for row in sector["items"]]}
        for sector in payload["sectorPanels"]
    ]}


def main(paths):
    for source in paths:
        if source == "data/market-briefing-data.js":
            key = "briefing"
            data = briefing((ROOT / source).read_bytes())
        elif source in SOURCES:
            field, key = SOURCES[source]
            raw = (ROOT / source).read_bytes().replace(b"\r\n", b"\n")
            ranks_path = Path("charts/catalog-rs-ranks.json") if key == "rs" else None
            data = build(raw, field, ROOT / ranks_path if ranks_path else None)
            if ranks_path:
                print(ranks_path.as_posix())
        else:
            continue
        output = Path("charts") / f"catalog-{key}.json"
        (ROOT / output).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n",
                                   encoding="utf-8", newline="\n")
        print(output.as_posix())


if __name__ == "__main__":
    main(sys.argv[1:] or [*SOURCES, "data/market-briefing-data.js"])
