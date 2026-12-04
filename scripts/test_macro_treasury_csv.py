import unittest
from unittest.mock import patch

import update_market_macro as macro


class TreasuryCsvTest(unittest.TestCase):
    def collect(self, row):
        path = "/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv"
        manifest = {"complete": True, "effective_date": "2026-12-03", "artifacts": [{"path": path}]}
        history = {"dates": ["1990-01-02", "2026-12-03"], "values": [7.9, 4.8]}
        saved = {"panels": {"rates": {"series": dict.fromkeys(macro.US_TREASURY_SERIES, history)}}}
        with patch.object(macro, "fetch_json", return_value=manifest), patch.object(macro, "read_existing_payload", return_value=saved), patch.object(macro, "fetch_text", return_value="Date,2 Yr,5 Yr,10 Yr,30 Yr\n" + row):
            return macro.parse_us_treasury_yields()

    def test_preserves_old_history_and_replaces_overlap(self):
        self.assertEqual(self.collect("12/03/2026,4.86,4.92,5.08,5.42")["us10y"],
                         (["1990-01-02", "2026-12-03"], [7.9, 5.08]))

    def test_cached_row_cannot_hide_incomplete_download(self):
        with self.assertRaises(ValueError):
            self.collect("12/03/2026,4.86,4.92,,5.42")
