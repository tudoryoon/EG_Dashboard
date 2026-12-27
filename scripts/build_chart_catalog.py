"""Build small symbol indexes for byte-range reads of the published market files."""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCES = {
    "data/market-rs-data.js": ("histories", "rs"),
    "data/market-price-data.js": ("items", "prices"),
}


def build(raw: bytes, field: str) -> dict:
    text = raw.decode("utf-8")
    match = re.search(r'"' + field + r'"\s*:\s*\{', text)
    if not match:
        raise ValueError(f"No {field} in source")
    # Both files end with a mapping of symbols to histories. Decode one
    # value at a time to avoid keeping the full universe in memory.
    prefix = text[text.index("{"):match.start()].rstrip().removesuffix(",") + "}"
    meta = json.loads(prefix)
    names = {row["ticker"]: row.get("name") for row in meta.get("rows", [])}
    decoder = json.JSONDecoder()
    rows = []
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
            if key in names:
                rows.append({"ticker":key, "name":names[key], "span":span})
        else:
            rows.append({"symbol":value["symbol"], "label":value["label"],
                         "isIndex":bool(value.get("isIndex")), "span":span})
        sep = re.compile(r'\s*([,}])').match(text, end)
        if sep[1] == "}":
            break
        pos = sep.end()
        offset = stop + len(text[end:pos].encode())
    if not rows or (names and len(rows) != len(names)):
        raise ValueError("Some chart symbols are missing histories")
    result = {"updatedAt":meta["updatedAt"],"version":hashlib.sha256(raw).hexdigest()[:16]}
    if field == "histories":
        result.update(rows=rows, historyDates=meta["historyDates"])
    else:
        result.update(items=rows)
    return result


def briefing(raw: bytes) -> dict:
    payload = json.loads(raw.decode("utf-8").split("=", 1)[1].strip().removesuffix(";"))
    fields = ("ticker", "label", "name", "price", "previousClose", "dayChangePct",
              "currency", "priceDate", "isStalePrice")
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
            data = build(raw, field)
        else:
            continue
        output = Path("charts") / f"catalog-{key}.json"
        (ROOT / output).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n",
                                   encoding="utf-8", newline="\n")
        print(output.as_posix())


if __name__ == "__main__":
    main(sys.argv[1:] or [*SOURCES, "data/market-briefing-data.js"])
