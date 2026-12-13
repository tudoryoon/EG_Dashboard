import json
import unittest
from unittest.mock import Mock

import update_ramp_ai as ramp


def sample():
    month = {"date_month": "2026-11-01", **dict.fromkeys(ramp.MONTH_FIELDS, 1)}
    volumes = [
        dict(period_grain="weekly", period_start="2026-11-28", period_end="2026-12-04",
             metric_key=metric, dimension_type=dimension, model_maker="openai", metric_value=value)
        for metric in ("token_volume", "token_spend")
        for dimension, value in (("model", 10), ("maker", 8))
    ]
    prices = [
        dict(usage_date="2026-12-04", token_type=kind, series_key=key, price_per_million=1)
        for kind in ramp.PRICE_TYPES for key in ramp.PRICE_KEYS
    ]
    return month, volumes, prices


class RampTests(unittest.TestCase):
    def snapshot(self):
        data = ramp.build([sample()[0]], *sample()[1:])
        data["adoption"] = {"rows": [["2026-11", 57.8]]}
        data["tokenWeekSummary"] = {"weekEnd": "2026-12-04"}
        return data

    def test_public_token_data_uses_maker_not_model_or_both(self):
        month, volumes, prices = sample()
        adoption = {"date_month": "2026-11-01", "adoption_rate_pct": 57.8}
        props = dict(dataVersion="current", spendPerEmployee=[month], adoptionOverall=[adoption],
                     adoptionVendor=[dict(adoption, vendor="OpenAI")])
        page = Mock()
        page.text = "<script>self.__next_f.push(" + json.dumps([1, json.dumps(props, separators=(",", ":"))]) + """)</script>
            <table><tr><th>Metric</th><th>Week ending Dec 4, 2026</th><th>Week ending Nov 6, 2026</th><th>Change</th></tr>
            <tr><td>Share of token spend: OpenAI</td><td>34.2%</td><td></td><td></td></tr>
            <tr><td>Blended price per million tokens: OpenAI &amp; Anthropic</td><td>$0.43</td><td></td><td></td></tr></table>"""
        session = Mock()
        session.get.side_effect = [page, Mock(json=lambda: volumes), Mock(json=lambda: prices)]
        data = ramp.collect(session)
        for call, name in zip(session.get.call_args_list[1:], ("tokenVolumes", "tokenPrices")):
            self.assertEqual(call.args[0], f"{ramp.SOURCE}/token-data/{name}")
            self.assertEqual(call.kwargs["params"], {"version": "current"})
        self.assertEqual(data["weekly"]["token_spend"], [["2026-12-04", 8]])
        ramp.validate_snapshot(data, None)

    def test_reject_legacy_sunday_and_missing_maker(self):
        month, volumes, prices = sample()
        with self.assertRaisesRegex(ValueError, "Incomplete"):
            ramp.build([month], [r for r in volumes if r["dimension_type"] == "model"], prices)
        volumes[1].update(period_start="2026-11-09", period_end="2026-11-15")
        with self.assertRaisesRegex(ValueError, "Saturday-Friday"):
            ramp.build([month], volumes, prices)

    def test_http_success_cannot_hide_lag_or_regression(self):
        for key in ("token_spend", "token_volume", *ramp.PRICE_TYPES):
            with self.subTest(key=key):
                data = self.snapshot()
                (data["weekly"] | data["prices"])[key][-1][0] = "2026-11-17"
                with self.assertRaises(ValueError):
                    ramp.validate_snapshot(data, None)
        previous = self.snapshot()
        previous["prices"]["output"][-1][0] = "2026-12-05"
        with self.assertRaisesRegex(ValueError, "Stale Ramp output"):
            ramp.validate_snapshot(self.snapshot(), previous)


if __name__ == "__main__":
    unittest.main()
