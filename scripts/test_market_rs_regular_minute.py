import unittest
from unittest.mock import Mock, patch

import pandas as pd

import update_market_rs as rs


class RegularMinuteRangeTests(unittest.TestCase):
    def chart_response(self, final_close=48.78):
        first = pd.Timestamp("2026-11-12 09:30", tz="America/New_York")
        count = 391
        stamps = [int((first + pd.Timedelta(minutes=i)).timestamp()) for i in range(count)]
        quote = {
            "open": [47.33] + [48.0] * (count - 1),
            "high": [47.33] + [52.75] + [49.0] * (count - 2),
            "low": [47.33] + [47.82] * (count - 1),
            "close": [48.0] * (count - 1) + [final_close],
        }
        response = Mock()
        response.json.return_value = {"chart": {"result": [{
            "meta": {"exchangeTimezoneName": "America/New_York"},
            "timestamp": stamps,
            "indicators": {"quote": [quote]},
        }]}}
        return response

    def half_day_response(self, count, final):
        response = self.chart_response()
        result = response.json.return_value["chart"]["result"][0]
        first = pd.Timestamp("2026-12-24 09:30", tz="America/New_York")
        start = int(first.timestamp())
        result["meta"].update(symbol="UPS", tradingPeriods=[[{"start": start, "end": start + 210 * 60}]])
        result["timestamp"] = [start + i * 60 for i in range(count)]
        for key, values in result["indicators"]["quote"][0].items():
            values[count:] = []
            if key == "close":
                values[-1] = final
        return response

    @patch.object(rs.requests, "get")
    def test_verified_half_day_requeries_exact_regular_range(self, get):
        get.side_effect = [self.half_day_response(211, 50.7), self.half_day_response(211, 48.78)]
        day = pd.Timestamp("2026-12-24")
        self.assertEqual(rs.fetch_regular_minute_ohlc("UPS", day, 48.78),
                         ("UPS", {"open": 47.33, "high": 52.75, "low": 47.33}))
        params = get.call_args.kwargs["params"]
        self.assertEqual(params["period2"] - params["period1"], 211 * 60)
        self.assertEqual(params["includePrePost"], "false")

    @patch.object(rs.requests, "get")
    def test_half_day_rejects_after_hours_wrong_close_or_changed_session(self, get):
        day = pd.Timestamp("2026-12-24")
        changed = self.half_day_response(211, 48.78)
        changed.json.return_value["chart"]["result"][0]["meta"]["tradingPeriods"][0][0]["end"] += 60
        for last in (self.half_day_response(212, 48.78), self.half_day_response(211, 50.7), changed):
            get.side_effect = [self.half_day_response(211, 50.7), last]
            self.assertIsNone(rs.fetch_regular_minute_ohlc("UPS", day, 48.78))

    @patch.object(rs.requests, "get")
    def test_reconstructs_range_from_completed_regular_minutes(self, get):
        get.return_value = self.chart_response()
        result = rs.fetch_regular_minute_ohlc("AMBQ", pd.Timestamp("2026-11-12"), 48.78)
        self.assertEqual(result, ("AMBQ", {"open": 47.33, "high": 52.75, "low": 47.33}))
        self.assertEqual(get.call_args.kwargs["params"]["includePrePost"], "false")

    @patch.object(rs.requests, "get")
    def test_rejects_wrong_close_or_out_of_session_bar(self, get):
        get.return_value = self.chart_response(final_close=50.70)
        self.assertIsNone(rs.fetch_regular_minute_ohlc("AMBQ", pd.Timestamp("2026-11-12"), 48.78))
        get.return_value = self.chart_response()
        get.return_value.json.return_value["chart"]["result"][0]["timestamp"][-1] += 60
        self.assertIsNone(rs.fetch_regular_minute_ohlc("AMBQ", pd.Timestamp("2026-11-12"), 48.78))

    @patch.object(rs.requests, "get")
    def test_accepts_late_first_and_early_last_actual_trade(self, get):
        get.return_value = self.chart_response()
        result = get.return_value.json.return_value["chart"]["result"][0]
        quote = result["indicators"]["quote"][0]
        for key in quote:
            quote[key] = quote[key][49:]
        result["timestamp"] = result["timestamp"][49:]
        quote["open"][0] = quote["low"][0] = 47.33
        quote["high"][0] = 47.33
        quote["close"][0] = 47.33
        quote["high"][50] = 52.75
        for index in range(313, len(result["timestamp"])):
            for key in quote:
                quote[key][index] = None
        quote["close"][312] = 48.78
        self.assertEqual(rs.fetch_regular_minute_ohlc("BRT", pd.Timestamp("2026-11-12"), 48.78),
                         ("BRT", {"open": 47.33, "high": 52.75, "low": 47.33}))

    @patch.object(rs, "fetch_regular_minute_ohlc")
    def test_repairs_only_invalid_latest_candle(self, fetch):
        date = pd.DatetimeIndex(["2026-11-12"])
        close = pd.DataFrame({"BAD": [48.78], "GOOD": [10.0]}, index=date)
        opening = pd.DataFrame({"BAD": [47.33], "GOOD": [9.5]}, index=date)
        high = pd.DataFrame({"BAD": [52.64], "GOOD": [10.1]}, index=date)
        low = pd.DataFrame({"BAD": [47.82], "GOOD": [9.4]}, index=date)
        fetch.return_value = ("BAD", {"open": 47.33, "high": 52.75, "low": 47.33})
        rs.repair_invalid_latest_daily_ranges(close, opening, high, low)
        self.assertEqual(low.at[date[0], "BAD"], 47.33)
        self.assertEqual(high.at[date[0], "GOOD"], 10.1)
        fetch.assert_called_once()


    @patch.object(rs.curl_requests, "get")
    @patch.object(rs.requests, "get")
    def test_sparse_tci_requires_matching_dated_regular_ohlc(self, get, corroboration):
        yahoo = self.chart_response()
        result = yahoo.json.return_value["chart"]["result"][0]
        result["meta"].update(symbol="TCI", instrumentType="EQUITY", exchangeName="NYQ", currency="USD")
        result["timestamp"] = result["timestamp"][-2:]
        result["indicators"]["quote"] = [{
            "open": [45.86, 45.78], "high": [45.86, 45.78],
            "low": [45.86, 45.78], "close": [45.86, 45.78],
        }]
        historical = Mock()
        historical.text = """<table><tr><th>Date</th><th>Open</th><th>High</th><th>Low</th><th>Close</th></tr>
            <tr><td>Nov 12, 2026</td><td>45.86</td><td>45.86</td><td>45.78</td><td>45.78</td></tr></table>"""
        get.return_value = yahoo
        corroboration.return_value = historical
        day = pd.Timestamp("2026-11-12")
        self.assertEqual(rs.fetch_regular_minute_ohlc("TCI", day, 45.78),
                         ("TCI", {"open": 45.86, "high": 45.86, "low": 45.78}))
        self.assertEqual(corroboration.call_args.kwargs["params"]["start"], "2026-11-12")
        valid = historical.text
        for wrong_html in (valid.replace("Nov 12", "Nov 11"), valid.replace("<td>45.86</td>", "<td>46.07</td>", 1)):
            historical.text = wrong_html
            self.assertIsNone(rs.fetch_regular_minute_ohlc("TCI", day, 45.78))
        get.reset_mock()
        corroboration.reset_mock()
        self.assertIsNone(rs.fetch_regular_minute_ohlc("BRT", day, 45.78))
        get.assert_called_once()
        corroboration.assert_not_called()




class HoldingsShareClassTests(unittest.TestCase):
    @patch.object(rs, "get_manual_universe_members", return_value=[])
    @patch.object(rs, "read_ishares_holdings_csv")
    def test_keeps_navigator_successor_when_blackrock_omits_its_ticker(self, read_holdings, _):
        columns = ["Ticker", "Name", "Asset Class", "Exchange"]
        read_holdings.return_value = pd.DataFrame([
            ("INR", "INFINITY NATURAL RESOURCES CLASS A", "Equity", "NYSE"),
            ("--", "NAVIGATOR GAS PLC", "Equity", "NYSE"),
            ("--", "ANOTHER COMPANY", "Equity", "NYSE"),
        ], columns=columns)
        with patch.dict(rs.UNIVERSES, {"russell2000": rs.UNIVERSES["russell2000"]}, clear=True), \
                patch.dict(rs.MIN_UNIVERSE_MEMBERS, {"russell2000": 1}):
            members = rs.fetch_universe_frame().set_index("ticker")
        self.assertEqual(set(members.index), {"INR", "NVGS"})
        self.assertTrue(members.at["NVGS", "member_russell2000"])

    @patch.object(rs, "fetch_price_frames")
    def test_normalizes_holdings_classes_and_backfills_only_missing_history(self, fetch):
        expected = {"BH A": "BH-A", "CRD A": "CRD-A", "GEF B": "GEF-B", "MOG A": "MOG-A"}
        self.assertEqual({key: rs.normalize_ticker(key) for key in expected}, expected)
        self.assertEqual(rs.normalize_ticker("BH"), "BH")
        self.assertEqual(rs.normalize_ticker("GEF"), "GEF")
        dates = pd.bdate_range("2025-11-01", "2026-12-02")
        base = pd.DataFrame({"GEF-B": [95.0], "MOG-A": [347.49]}, index=dates[-1:])
        full = pd.DataFrame({"MOG-A": [340.0] * len(dates)}, index=dates)
        fetch.return_value = (full,) * 6
        repaired = rs.backfill_new_share_class_history(["GEF-B", "MOG-A"], {"GEF-B": {}}, (base,) * 6)
        fetch.assert_called_once_with(["MOG-A"], period="2y")
        self.assertEqual(repaired[1]["MOG-A"].count(), len(dates))
        self.assertEqual(repaired[0].iloc[-1].to_dict(), {"GEF-B": 95.0, "MOG-A": 347.49})
        fetch.return_value = (full.iloc[:-1],) * 6
        with self.assertRaisesRegex(RuntimeError, "Incomplete Yahoo share-class history: MOG-A"):
            rs.backfill_new_share_class_history(["MOG-A"], {}, (base,) * 6)



    @patch.object(rs, "MAX_SHARES_FETCH", 3)
    @patch.object(rs, "fetch_shares_outstanding_for_symbol", side_effect=lambda symbol: (symbol, 300_000_000))
    def test_new_holdings_classes_use_existing_share_lookup_budget(self, fetch):
        symbols = ["AAA", "AAB", "GEF-B", "MOG-A", "OLD"]
        cache = rs.build_shares_cache(symbols, {"OLD": {"sharesOutstanding": 6}}, ["OLD"])
        self.assertEqual({call.args[0] for call in fetch.call_args_list}, {"OLD", "GEF-B", "MOG-A"})
        self.assertEqual(fetch.call_count, 3)
        self.assertEqual(cache["GEF-B"], cache["MOG-A"])



if __name__ == "__main__":
    unittest.main()
