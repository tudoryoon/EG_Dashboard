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

    def test_historical_year_without_thirty_year_column(self):
        prefix = "/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-"
        files = {"2003.csv": "Date,2 Yr,5 Yr,10 Yr\n12/31/2003,1.8,3.2,4.2",
                 "2026.csv": "Date,2 Yr,5 Yr,10 Yr,30 Yr\n12/08/2026,4.5,4.7,5,5.4"}
        manifest = {"complete": True, "effective_date": "2026-12-08",
                    "artifacts": [{"path": prefix + name} for name in files]}
        with patch.object(macro, "fetch_json", return_value=manifest), patch.object(macro, "read_existing_payload", return_value={}), patch.object(macro, "fetch_text", side_effect=lambda url: files[url[-8:]]):
            result = macro.parse_us_treasury_yields()
        self.assertEqual(result["us30y"][0], ["2026-12-08"])
        self.assertEqual(result["us10y"][0], ["2003-12-31", "2026-12-08"])

    def test_spread_uses_only_overlapping_observations(self):
        feeds = {"SOFR": (["2018-04-03","2026-12-08"], [1.83,3.91]),
                 "IOER": (["2018-04-03"], [1.75]),
                 "IORB": (["2026-12-08","2026-12-10"], [3.9,4.15])}
        with patch.object(macro, "parse_fred_series", side_effect=lambda key, start: feeds[key]), patch.object(macro, "read_existing_payload", return_value={}):
            self.assertEqual(macro.parse_sofr_iorb_spread_bps(), (["2018-04-03","2026-12-08"], [8,1]))
