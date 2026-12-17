import unittest
from unittest.mock import patch

import update_openrouter_rankings as usage


def raw_row(model, tokens, variant="standard", suffix="", reasoning=0):
    return {"model_permaslug": model, "variant_permaslug": model + suffix,
            "variant": variant, "date": "2026-10-27 00:00:00",
            "total_prompt_tokens": tokens - 10, "total_completion_tokens": 10,
            "total_native_tokens_reasoning": reasoning, "count": 2}


class WeeklyUsageTests(unittest.TestCase):
    def test_implementation_uses_spend_and_accepts_new_models_without_a_whitelist(self):
        task = {"tag": "software.implementation", "spendShareOfTotal": .16,
                "models": [{"model": "openai/new-model", "share": .042}]}
        raw = {"data": {"spend": {"windowDays": 30, "tasks": [task]},
                        "tokens": {"windowDays": 30, "tasks": [{**task, "spendShareOfTotal": .25}]}}}
        with patch.object(usage, "fetch_json", side_effect=[usage.requests.Timeout(), raw]), patch.object(usage.time, "sleep"):
            actual = usage.refresh_implementation({"stale": True, "history": {"2025-01-01": .1}}, {})
        self.assertEqual(actual["share"], .16)
        self.assertEqual(actual["models"][0]["id"], "openai/new-model")
        self.assertEqual(actual["models"][0]["share"], .042)
        self.assertNotIn("stale", actual)
        self.assertEqual(actual["observedAt"][:10], actual["observed"])
        self.assertEqual(actual["history"]["2025-01-01"], .1)

    def test_missing_implementation_does_not_redate_the_previous_snapshot(self):
        prior = {"observed": "2026-11-01", "observedAt": "2026-11-01T01:00:00Z", "share": .1}
        with patch.object(usage, "fetch_json", return_value={"data":{"spend":{"tasks":[]}}}):
            self.assertEqual(usage.refresh_implementation(prior, {}), {**prior, "stale": True})

    def test_seven_day_window_rejects_silent_thirty_day_response(self):
        task = {"tag": "software.implementation", "spendShareOfTotal": .17,
                "models": [{"model": "openai/new", "share": .05}]}
        raw = {"data": {"spend": {"windowDays": 30, "tasks": [task]}}}
        previous = {"windowDays": 7, "share": .16, "history": {"2026-11-30": .16}}
        with patch.object(usage, "fetch_json", return_value=raw) as fetch:
            result = usage.refresh_implementation(previous, {}, 7)
            fetch.assert_called_once_with(f"{usage.RANKINGS_API_BASE}/task-spend", params={"window": "7d"})
            self.assertEqual(result, {**previous, "stale": True})
            self.assertEqual(usage.refresh_implementation({"windowDays": 30, "share": .4}, {}, 7), {"stale": True})

    def test_cached_metadata_only_supplies_names_not_ranks_or_shares(self):
        saved = {"leaderboards": {"day": [{"modelId": "x/model", "name": "Model X"}]},
                 "implementationSpend": {"models": [{"id": "y/model", "name": "Model Y", "share": .5}]}}
        self.assertEqual(usage.stored_model_names(saved), {"x/model": "Model X", "y/model": "Model Y"})

    def test_batch_metadata_does_not_overwrite_standard_canonical_name(self):
        catalog = {"data": [
            {"id": "openai/test:batch", "canonical_slug": "openai/test-20260101", "name": "GPT Test (batch)"},
            {"id": "openai/test", "canonical_slug": "openai/test-20260101", "name": "GPT Test"},
        ]}
        with patch.object(usage, "fetch_json", return_value=catalog):
            names = usage.build_model_name_map()
        self.assertEqual(names["openai/test-20260101"], "GPT Test")
        self.assertEqual(names["openai/test:batch"], "GPT Test (batch)")

    def test_uses_prompt_plus_completion_without_double_counting_reasoning(self):
        row = usage.normalize_leaderboard_row(raw_row("openai/test", 100, reasoning=10), 1, {})
        self.assertEqual(row["tokens"], 100)
        self.assertEqual(row["reasoningTokens"], 10)

    def test_all_models_including_below_rank_100_and_variants_are_summed(self):
        raw = [raw_row(f"openai/test-{i}", 100) for i in range(105)]
        raw += [raw_row("openai/test-0", 50, "free", ":free"), raw_row("anthropic/test", 200)]
        rows = [usage.normalize_leaderboard_row(r, i + 1, {}) for i, r in enumerate(raw)]
        data = usage.build_weekly_usage(rows, {}, {}, {})
        company = next(c for c in data["companies"] if c["key"] == "openai")
        self.assertEqual(company["tokens"], 10550)
        self.assertEqual(company["modelCount"], 106)
        self.assertEqual(sum(m["tokens"] for m in company["models"]), company["tokens"])
        self.assertEqual(data["totalTokens"], 10750)
        self.assertEqual(data["windowStart"], "2026-10-21")
        self.assertEqual(data["asOf"], "2026-10-27")
        self.assertTrue(any(m["key"].endswith(":free") for m in company["models"]))

    def test_historical_union_not_only_latest_top_models_and_missing_not_zero(self):
        raw = {"data": {"data": [
            {"x": "2026-10-19", "ys": {"openai/old": 100, "Others": 20}},
            {"x": "2026-10-26", "ys": {"openai/new": 200, "Others": 30}},
        ], "cachedAt": 123}}
        data = usage.weekly_history(raw)
        self.assertEqual(data["series"]["openai/old"], [100, None])
        self.assertEqual(data["series"]["openai/new"], [None, 200])
        self.assertNotIn("Others", data["series"])
        self.assertEqual(data["cachedAt"], 123)
        self.assertEqual(usage.weekly_history(raw, include_totals=True)["totals"], [120, 230])

    def test_snapshot_requires_matched_complete_week_and_all_company_total(self):
        archive = {}
        sample = {"windowStart":"2026-11-23", "asOf":"2026-11-29","totalTokens":100,
                  "companies":[{"key":"google","tokens":10},{"key":"other-company","tokens":90}]}
        for overrides in ({"windowStart":"2026-11-24"}, {"asOf":"2026-11-30"}, {"totalTokens":10}, {"stale":True}):
            usage.remember_company_week(archive, sample | overrides)
        self.assertFalse(archive)
        usage.remember_company_week(archive, sample)
        self.assertEqual(archive["2026-11-23"]["total"],100)
        self.assertIsNone(archive["2026-11-23"]["tokens"]["x-ai"])

    def test_company_aliases_match_canonical_author_history_and_preserve_models(self):
        raw = [raw_row("meta/muse", 100), raw_row("meta-llama/llama", 25),
               raw_row("qwen/qwen-test", 50), raw_row("Qwen/embedding", 10),
               raw_row("alibaba/wan", 0), raw_row("bytedance-seed/seed", 20),
               raw_row("bytedance/ui-tars", 5)]
        rows = [usage.normalize_leaderboard_row(row, i + 1, {}) for i, row in enumerate(raw)]
        # The source author chart already uses corporate keys, not model prefixes.
        authors = {"data": {"data": [{"x": "2026-10-19", "ys": {"meta": 120, "qwen": 60}}]}}
        data = usage.build_weekly_usage(rows, authors, {}, {})
        companies = {company["key"]: company for company in data["companies"]}
        self.assertEqual(set(companies), {"meta", "qwen", "bytedance"})
        self.assertEqual(companies["meta"]["tokens"], 125)
        self.assertEqual(companies["meta"]["label"], "Meta")
        self.assertEqual(companies["meta"]["modelCount"], 2)
        self.assertEqual(companies["meta"]["authors"], ["meta", "meta-llama"])
        self.assertEqual(companies["qwen"]["tokens"], 60)
        self.assertEqual(companies["qwen"]["modelCount"], 3)
        self.assertEqual(companies["bytedance"]["tokens"], 25)
        self.assertEqual(data["totalTokens"], 210)
        self.assertIn("meta-llama/llama", [model["key"] for model in companies["meta"]["models"]])
        self.assertEqual(data["companyHistory"]["series"]["meta"], [120])

    def test_duplicate_variants_and_negative_usage_are_rejected(self):
        row = usage.normalize_leaderboard_row(raw_row("openai/test", 100), 1, {})
        with self.assertRaisesRegex(ValueError, "duplicate"):
            usage.build_weekly_usage([row, row], {}, {}, {})
        with self.assertRaisesRegex(ValueError, "Negative"):
            usage.build_weekly_usage([{**row, "tokens": -1}], {}, {}, {})
        with self.assertRaisesRegex(ValueError, "Missing"):
            usage.build_weekly_usage([{**row, "variantId": ""}], {}, {}, {})

    def test_zero_activity_empty_source_placeholder_is_not_a_company_or_model(self):
        row = usage.normalize_leaderboard_row(raw_row("openai/test", 100), 1, {})
        empty = {**row, "variantId": "", "modelId": "", "author": "openrouter",
                 "tokens": 0, "requests": 0, "date": "2026-10-28"}
        data = usage.build_weekly_usage([row, empty], {}, {}, {})
        self.assertEqual(data["ignoredEmptyRows"], 1)
        self.assertEqual(data["modelCount"], 1)
        self.assertEqual(data["asOf"], "2026-10-27")
        self.assertEqual([company["key"] for company in data["companies"]], ["openai"])
        with self.assertRaisesRegex(ValueError, "Empty"):
            usage.build_weekly_usage([empty], {}, {}, {})

    def test_empty_source_does_not_create_zero_company(self):
        with self.assertRaises(ValueError):
            usage.build_weekly_usage([], {}, {}, {})

    def test_collection_passes_full_weekly_rows_before_leaderboard_truncation(self):
        raw = [raw_row(f"openai/test-{i}", 100) for i in range(105)]
        chart = {"data": {"data": [{"x": "2026-10-26", "ys": {"openai/test-0": 100}}]}}

        def fetch(path, params=None, **kwargs):
            if path == usage.DAILY_USAGE_ENDPOINT:
                raise RuntimeError("No API key")
            if path.endswith("/task-spend"):
                days = int(params["window"].removesuffix("d"))
                return {"data": {"spend": {"windowDays": days, "tasks": [{
                    "tag": "software.implementation", "spendShareOfTotal": .17 if days == 7 else .16,
                    "models": [{"model": f"test/model-{days}", "share": .04}]}]}}}
            if path.endswith("/models"):
                return {"data": raw}
            return chart

        with patch.object(usage, "load_existing_payload", return_value={}), \
             patch.object(usage, "build_model_name_map", return_value={}), \
             patch.object(usage, "fetch_json", side_effect=fetch):
            data = usage.build_payload()
        self.assertEqual(len(data["leaderboards"]["week"]), 100)
        for key, days, share in [("implementationSpend7d", 7, .17), ("implementationSpend", 30, .16)]:
            item = data[key]
            self.assertEqual(item["windowDays"], days)
            self.assertEqual(item["models"][0]["id"], f"test/model-{days}")
            self.assertEqual(item["history"], {item["observed"]: share})
        self.assertEqual(data["weeklyUsage"]["companies"][0]["tokens"], 10500)
        snapshot = data["dailyUsage"]
        self.assertEqual(snapshot["sourceMode"], "publicDaySnapshot")
        self.assertEqual(sum(s["values"][0] for s in snapshot["series"]), 10500)
        repeated = usage.public_day_snapshot([usage.normalize_leaderboard_row(raw[0], 1, {})], snapshot, snapshot["asOf"])
        self.assertEqual(repeated["dates"], snapshot["dates"])
        self.assertEqual(sum(s["values"][0] for s in repeated["series"]), 100)

    def test_weekly_endpoint_failure_preserves_last_good_usage(self):
        previous = {"asOf": "2026-10-26", "companies": [{"key": "openai", "tokens": 123}]}
        chart = {"data": {"data": []}}

        def fetch(path, params=None, **kwargs):
            if path.endswith("/author-market-share"):
                raise RuntimeError("offline")
            if path == usage.DAILY_USAGE_ENDPOINT:
                raise RuntimeError("No API key")
            if path.endswith("/models"):
                return {"data": [raw_row("openai/test", 100)]}
            return chart

        with patch.object(usage, "load_existing_payload", return_value={"weeklyUsage": previous}), \
             patch.object(usage, "build_model_name_map", return_value={}), \
             patch.object(usage, "fetch_json", side_effect=fetch):
            data = usage.build_payload()
        self.assertEqual(data["weeklyUsage"]["asOf"], "2026-10-26")
        self.assertEqual(data["weeklyUsage"]["companies"][0]["tokens"], 123)
        self.assertTrue(data["weeklyUsage"]["stale"])


if __name__ == "__main__":
    unittest.main()
