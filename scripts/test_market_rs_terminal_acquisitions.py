"""Closed cash acquisitions must not receive a synthetic next-session RS bar."""

import unittest

import update_market_rs as rs


class TerminalAcquisitionTests(unittest.TestCase):
    def test_closed_names_are_removed_from_cached_universe(self):
        existing = {
            "rows": [
                {"ticker": "LXFR", "name": "Luxfer", "memberships": {"russell2000": True}},
                {"ticker": "PCRX", "name": "Pacira", "memberships": {"russell2000": True}},
                {"ticker": "ITGR", "name": "Integer", "memberships": {"russell2000": True}},
                {"ticker": "HZN", "name": "Bright Horizon", "memberships": {"russell2000": True}},
            ]
        }
        result = rs.read_cached_universe(existing)
        self.assertEqual(result["ticker"].tolist(), ["HZN"])

    def test_december_28_completed_mergers(self):
        cached = {"rows": [{"ticker": ticker, "name": ticker, "memberships": {"russell2000": True}}
                           for ticker in ("SMTI", "VRNS", "MDXG", "PFPT")]}
        self.assertEqual(set(rs.read_cached_universe(cached)["ticker"]), {"MDXG", "PFPT"})
        self.assertTrue(rs.is_terminal_symbol("SMTI"))
        self.assertTrue(rs.is_terminal_symbol("VRNS"))

    def test_closed_names_cannot_reenter_through_manual_universe(self):
        self.assertTrue(rs.is_terminal_symbol("LXFR"))
        self.assertTrue(rs.is_terminal_symbol("BIPC"))
        self.assertTrue(rs.is_terminal_symbol("AES"))
        self.assertTrue(rs.is_terminal_symbol("TECH"))
        self.assertTrue(rs.is_terminal_symbol("DSGR"))
        self.assertTrue(rs.is_terminal_symbol("HZO"))
        self.assertTrue(rs.is_terminal_symbol("PSNL"))
        self.assertTrue(rs.is_terminal_symbol("VAL"))
        self.assertTrue(rs.is_terminal_symbol("DV"))
        self.assertTrue(rs.is_terminal_symbol("BOW"))
        self.assertTrue(rs.is_terminal_symbol("PCRX"))
        self.assertTrue(rs.is_terminal_symbol("ITGR"))
        self.assertFalse(rs.is_terminal_symbol("HZN"))


if __name__ == "__main__":
    unittest.main()
