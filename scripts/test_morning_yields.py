import unittest
from datetime import datetime

from refresh_morning_yields import apply_curves, completed_session, curve, latest
from update_daily_yields import parse_fred_daily, retain_treasury_tail


def fred(rows):
    return parse_fred_daily("observation_date,DGS10,DFII10,T10YIE\n" + rows)


class MorningYields(unittest.TestCase):
    def setUp(self):
        def panel(keys):
            return {"series": {k: {"dates": ["2026-12-18"], "values": [4]} for k in keys}}

        self.data = {
            "updatedAt": "2026-12-22",
            "panels": {"rates": panel(["us2y", "us5y", "us10y", "us30y"]),
                       "policy": panel(["real_5y", "inflation_5y"])},
            "dailyYieldDecomposition": fred("2026-12-18,5,2.86,2.14"),
        }
        self.nominal = curve('Date,"2 Yr","5 Yr","10 Yr","30 Yr"\n'
                             "12/22/2026,4,4,4,4\n12/21/2026,4.86,4.86,5.02,5.41", (2,5,10,30), "2026-12-21")
        self.real = curve('Date,"5 YR","10 YR"\n12/21/2026,2.73,2.87', (5,10), "2026-12-21")

    def test_korean_morning_weekend_holiday_and_dst(self):
        for stamp, expected in [("2026-12-22T06:42", "2026-12-21"), ("2026-12-21T06:42", "2026-12-18"),
                                ("2026-12-26T06:42", "2026-12-24"), ("2026-07-08T05:42", "2026-07-07")]:
            self.assertEqual(completed_session(datetime.fromisoformat(stamp + "+09:00")), expected)

    def test_unmatched_days_do_not_create_bei(self):
        apply_curves(self.data, self.nominal, {"2026-12-18": {10: 2.5}})
        self.assertEqual(latest(self.data)["us10y"], "2026-12-21")
        self.assertEqual(latest(self.data)["10y_decomposition"], "2026-12-18")
        self.assertEqual(self.data["dailyYieldDecomposition"]["series"]["real"], [2.86])

    def test_two_dispatches_and_late_fred(self):
        for _ in range(2):
            apply_curves(self.data, self.nominal, self.real)
        self.assertEqual(set(latest(self.data).values()), {"2026-12-21"})
        daily = self.data["dailyYieldDecomposition"]
        self.assertEqual(daily["series"]["bei"], [2.14, 2.15])
        self.assertEqual(daily["treasuryDates"], ["2026-12-21"])
        self.assertEqual(self.data["panels"]["policy"]["series"]["inflation_5y"]["values"][-1], 2.13)
        partial = fred("2026-12-18,5,2.86,2.14\n2026-12-21,,,2.15")
        self.assertEqual(retain_treasury_tail(partial, daily)["series"], daily["series"])
        final = fred("2026-12-18,5,2.86,2.14\n2026-12-21,5.02,2.88,2.14")
        self.assertEqual(retain_treasury_tail(final, daily), final)

    def test_invalid_rows(self):
        for body in ["12/21/2026,nan", "12/21/2026,2\n12/21/2026,3"]:
            with self.assertRaises(ValueError):
                curve("Date,10 YR\n" + body, (10,), "2026-12-21")
