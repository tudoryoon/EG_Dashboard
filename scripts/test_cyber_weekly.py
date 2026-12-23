import json
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

import update_cyber_weekly as c


class WeeklyTest(unittest.TestCase):
    def test_nvd_annual_calendar_boundaries(self):
        def count_days(url, params):
            self.assertEqual(url, c.NVD)
            self.assertIn("noRejected", params)
            self.assertEqual(params["resultsPerPage"], 1)
            self.assertTrue(params["pubStartDate"].endswith("T00:00:00.000Z"))
            self.assertTrue(params["pubEndDate"].endswith("T23:59:59.999Z"))
            start = date.fromisoformat(params["pubStartDate"][:10])
            stop = date.fromisoformat(params["pubEndDate"][:10])
            self.assertLess((stop - start).days, 120)
            return {"totalResults": (stop - start).days + 1}

        with patch.object(c, "fetch", side_effect=count_days), patch.object(c.time, "sleep"):
            leap = c.nvd_annual(date(2024, 3, 1))
            self.assertEqual((leap["sourceThrough"], leap["priorThrough"]), ("2024-02-29", "2023-02-28"))
            self.assertEqual((leap["yearToDate"], leap["priorYearToDate"]), (60, 59))
            year = c.nvd_annual(date(2026, 1, 1))
            self.assertEqual((year["yearToDate"], year["priorYear"], year["priorYearToDate"]), (365, 366, 366))
            self.assertEqual(c.nvd_annual(date(2026, 1, 2))["yearToDate"], 1)

    def test_bad_nvd_quarter_keeps_prior_snapshot(self):
        old = {"nvdAnnual": {"sourceThrough": "2026-04-01", "yearToDate": 50}}
        with tempfile.TemporaryDirectory() as tmp, patch.object(c, "PATH", Path(tmp) / "weekly.js"), patch.object(
            c, "fetch", return_value={"totalResults": 0}
        ):
            saved = c.PREFIX + json.dumps(old) + ";"
            c.PATH.write_text(saved, encoding="utf-8")
            self.assertTrue(c.collect(["nvdAnnual"], date(2026, 4, 3), 0))
            self.assertEqual(c.PATH.read_text(encoding="utf-8"), saved)

    def test_claim_identity_and_incomplete_week(self):
        def claim(group, day):
            return {"group_name": group, "post_title": " example ", "discovered": day + " 13:30:20"}
        data = c.ransomware([claim("A", "2026-11-22"), claim("a", "2026-11-23"),
                             claim("B", "2026-11-29"), claim("C", "2026-12-01")], date(2026, 12, 1))
        self.assertEqual([data["weeks"][d] for d in ("2026-11-09", "2026-11-16", "2026-11-23")], [0, 1, 1])
        self.assertNotIn("2026-11-30", data["weeks"])
        self.assertEqual(data["days"]["2026-11-22"], 1)
        self.assertEqual(data["days"]["2026-11-23"], 0)
        self.assertNotIn("2026-12-01", data["days"])

    def test_ai_grades_disclosure_and_missing_day(self):
        row = {"id": "1", "confidence": "STRONG", "date": "2026-11-01", "sources": [
            {"date": "2026-11"}, {"date": "2026-11-22"}, {"date": "2026-11-20"}]}
        raw = {"updated": "2026-11-24", "incidents": [row, row, {**row, "id": "2", "confidence": "SUSPECTED"},
               {**row, "id": "3", "sources": []}, {**row, "id": "4", "disclosed": "2026-11-15"}]}
        item = c.ai_incidents(raw, date(2026, 12, 1))
        self.assertEqual(item["weeks"]["2026-11-09"], 1)
        self.assertEqual(item["weeks"]["2026-11-16"], 1)
        self.assertNotIn("2026-11-23", item["weeks"])
        self.assertEqual(item["excludedNoDay"], 1)

    def test_nvd_all_pages_and_duplicates(self):
        def page(i, id_):
            return {"startIndex": i, "totalResults": 2, "vulnerabilities": [
                {"cve": {"id": id_, "published": "2026-11-29T23:59:59.999"}}]}
        for last in ("B", "A"):
            with patch.object(c, "fetch", side_effect=[page(0, "A"), page(1, last)]), patch.object(c.time, "sleep"):
                if last == "B":
                    self.assertEqual(c.nvd_week(date(2026, 11, 23)), 2)
                else:
                    with self.assertRaises(ValueError):
                        c.nvd_week(date(2026, 11, 23))

    def test_failed_source_preserves_existing_series(self):
        old = {"weeks": {"2026-11-16": 17}, "sourceThrough": "2026-11-22"}
        with tempfile.TemporaryDirectory() as tmp, patch.object(c, "PATH", Path(tmp) / "weekly.js"), patch.object(
            c, "fetch", side_effect=RuntimeError("unavailable")
        ), patch.object(c, "nvd_week", side_effect=lambda d, daily: daily.update({d.isoformat(): 3}) or 3), patch.object(c.time, "sleep"):
            c.PATH.write_text(c.PREFIX + json.dumps({"ransom": old}) + ";", encoding="utf-8")
            self.assertTrue(c.collect(["ransom", "nvd"], date(2026, 12, 1), 0))
            result = json.loads(c.PATH.read_text(encoding="utf-8").removeprefix(c.PREFIX).strip().removesuffix(";"))
            self.assertEqual(result["ransom"], old)
            self.assertEqual(result["nvd"]["weeks"]["2026-11-23"], 3)
            self.assertEqual(result["nvd"]["days"]["2026-11-23"], 3)

    def test_umd_repeated_event_counts_once_unless_dates_conflict(self):
        from cyber_umd import aggregate
        rows = [("a", "2025-01-02", "2025-01-03"), ("a", "2025-01-02", "2025-01-03"), ("b", "2025-01-05", "2025-01-06")]
        result = aggregate(rows, date(2025, 1, 31))
        self.assertEqual((result["records"], result["days"]["2025-01-03"], result["eventMonths"]["2025-01"]), (2, 1, 2))
        with self.assertRaisesRegex(ValueError, "Conflicting"):
            aggregate(rows + [("b", "2025-01-05", "2025-01-09")], date(2025, 1, 31))
        with self.assertRaisesRegex(ValueError, "Missing"):
            aggregate(rows + [(None, "2025-01-05", "2025-01-06")], date(2025, 1, 31))


if __name__ == "__main__":
    unittest.main()
