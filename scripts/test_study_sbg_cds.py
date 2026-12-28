import importlib.util
import unittest
from datetime import date

import update_study_sbg_cds as sbg


TRADE = {
    "underlying asset name": "SoftBank Group Corp.", "action type": "NEWT", "event type": "TRAD",
    "dissemination identifier": "7021631480000000101", "upi fisn": "NA/CDS Corp SN Sr",
    "execution timestamp": "2026-12-22T06:19:27Z", "effective date": "2026-12-23",
    "expiration date": "2031-12-20", "notional amount-leg 1": "250,000,000",
    "notional currency-leg 1": "JPY", "fixed rate-leg 1": "0.01",
    "fixed rate payment frequency period-leg 1": "MNTH",
    "fixed rate payment frequency period multiplier-leg 1": "3",
    "fixed rate day count convention-leg 1": "A004", "other payment currency": "JPY",
    "other payment type": "UFRO", "other payment amount": "42161110.00000",
}


class SoftBankCdsTest(unittest.TestCase):
    def test_excludes_unusable_terms(self):
        for field, value in {
            "underlying asset name": "SoftBank Corp.", "upi fisn": "NA/CDS Corp SN Sub",
            "notional currency-leg 1": "USD", "notional amount-leg 1": "500,000,000+",
            "event type": "NOVA", "effective date": "2026-08-13", "expiration date": "2029-12-20",
            "other payment amount": "-10000", "other payment currency": "USD",
            "fixed rate-leg 1": "0.05", "package indicator": "TRUE",
        }.items():
            with self.subTest(field=field):
                self.assertIsNone(sbg.price_trade({**TRADE, field: value}, {}))

    def test_direct_and_ambiguous_units(self):
        direct = {**TRADE, "spread-leg 1": "0.0435", "spread notation-leg 1": "3"}
        self.assertEqual(sbg.price_trade(direct, {})["spreadBps"], 435)
        self.assertIsNone(sbg.price_trade({**direct, "spread-leg 1": "435"}, {}))

    def test_no_future_rate(self):
        with self.assertRaises(ValueError):
            sbg.price_trade(TRADE, {date(2026, 12, 22): 2.1})

    @unittest.skipUnless(importlib.util.find_spec("QuantLib"), "Pricing library not installed")
    def test_estimate_and_carry(self):
        trade = sbg.price_trade(TRADE, {date(2026, 12, 21): 2.149, date(2026, 12, 22): 3.1})
        self.assertEqual(trade["rateDate"], "2026-12-21")
        self.assertAlmostEqual(trade["spreadBps"], 527.402, places=2)
        result = sbg.build_series([{**trade, "fileDate": "2026-12-23"}], date(2026, 12, 24))
        self.assertEqual(result["item"]["observedBps"][-3:], [527.4, None, None])
        self.assertEqual(result["item"]["values"][-3:], [527.4] * 3)
        latest = result["item"]["latest"]
        self.assertEqual(latest["observedDate"], "2026-12-22")
        self.assertEqual(latest["directTrades1y"], 0)
        self.assertEqual(latest["allTrades1y"], 1)


if __name__ == "__main__":
    unittest.main()
