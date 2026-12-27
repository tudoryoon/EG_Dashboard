"""Refresh the chart-only ETF directory without adding funds to equity screens."""
import csv
import hashlib
import io
import json
import re
import urllib.request
from pathlib import Path


URL = "https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqtraded.txt"
OUTPUT = Path(__file__).resolve().parents[1] / "charts/catalog-etfs.json"


def directory(text):
    rows = csv.DictReader(io.StringIO(text), delimiter="|")
    return {row["Symbol"]: row["Security Name"].strip()
            for row in rows
            if row["ETF"] == "Y" and row["Test Issue"] == "N"
            and row["Nasdaq Traded"] == "Y" and row["Security Name"].strip()
            and re.fullmatch(r"[A-Z]{1,6}", row["Symbol"])}


def main():
    with urllib.request.urlopen(URL, timeout=20) as response:
        text = response.read().decode("utf-8-sig")
    funds = directory(text)
    if "File Creation Time:" not in text or len(funds) < 4000 or not {"SPY", "QQQ", "VTI"} <= funds.keys():
        raise ValueError("Incomplete Nasdaq ETF directory; keeping the previous catalog")
    digest = hashlib.sha256(json.dumps(funds, sort_keys=True).encode()).hexdigest()[:16]
    data = {"version": digest, "funds": funds}
    OUTPUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n",
                      encoding="utf-8", newline="\n")
    print(f"{len(funds)} US ETFs, version {digest}")


if __name__ == "__main__":
    main()
