"""Aggregate UMD Cyber Events Database snapshots; publish counts, never case details."""
import calendar
import re
from collections import Counter
from datetime import date, datetime, timedelta
from html.parser import HTMLParser
from io import BytesIO
from urllib.parse import urljoin, urlsplit

import requests
from openpyxl import load_workbook

HOME = "https://spp.umd.edu/research-impact/publications/cyber-events-database-home"
REPORT_START = date(2025, 1, 1)  # GDELT collection methodology


class WorkbookLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        url = urljoin(HOME, dict(attrs).get("href") or "")
        parsed = urlsplit(url)
        if (tag == "a" and parsed.scheme == "https" and parsed.hostname in
                {"gotech.umd.edu", "spp.umd.edu"} and parsed.path.lower().endswith(".xlsx")):
            self.links.append(url)


def as_day(value):
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if value is None or str(value).strip().upper() in {"", "NA", "N/A"}:
        return None
    return date.fromisoformat(str(value).strip())


def aggregate(rows, through):
    ids, daily, monthly = {}, Counter(), Counter()
    for slug, event, reported in rows:
        if not slug and not event and not reported:
            continue
        if not slug:
            raise ValueError("Missing UMD event ID")
        if slug in ids:
            # UMD sometimes lists one event twice with a revised classification.
            # Count it once, but never guess between conflicting dates.
            if ids[slug] != (event, reported):
                raise ValueError(f"Conflicting dates for duplicate UMD event ID {slug}")
            continue
        ids[slug] = (event, reported)
        day = as_day(event)
        if day and date(2014, 1, 1) <= day <= through:
            monthly[day.isoformat()[:7]] += 1
        report = as_day(reported)
        if report and REPORT_START <= report <= through:
            daily[report] += 1
    if not daily or through.strftime("%Y-%m") not in monthly:
        raise ValueError("Incomplete UMD workbook")
    days = {}
    for i in range((through - REPORT_START).days + 1):
        d = REPORT_START + timedelta(days=i)
        days[d.isoformat()] = daily[d]
    return {"days": days, "eventMonths": dict(sorted(monthly.items())), "records": len(ids),
            "sourceThrough": through.isoformat()}


def download(today):
    page = requests.get(HOME, timeout=45)
    page.raise_for_status()
    match = re.search(r"Current dataset includes records for\s+2014\s*[-–]\s*([A-Za-z]+\s+\d{4})", page.text, re.I)
    if not match:
        raise ValueError("Unknown UMD release coverage")
    month = datetime.strptime(match[1], "%B %Y").date()
    through = month.replace(day=calendar.monthrange(month.year, month.month)[1])
    if through >= today:
        raise ValueError("Expected a completed UMD release month")
    parser = WorkbookLinks()
    parser.feed(page.text)
    label = month.strftime("%B%Y").lower()
    url = next(u for u in parser.links if label in re.sub(r"(%20|[ _-])", "", u.lower()))
    response = requests.get(url, timeout=90)
    response.raise_for_status()
    book = load_workbook(BytesIO(response.content), read_only=True, data_only=True)
    try:
        rows = book["Cyber Events Database"].values
        header = next(rows)
        indices = [header.index(key) for key in ("slug", "event_date", "reported_date")]
        result = aggregate((tuple(row[i] for i in indices) for row in rows), through)
    finally:
        book.close()
    return {**result, "sourceUrl": url, "checked": today.isoformat()}
