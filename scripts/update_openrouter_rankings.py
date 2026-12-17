from __future__ import annotations

import argparse
import json
import os
import subprocess
import time
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

import requests


BASE_URL = "https://openrouter.ai"
RANKINGS_API_BASE = "/api/frontend/v1/rankings"
OUTPUT_PATH = Path(__file__).resolve().parents[1] / "data" / "openrouter-rankings-data.js"
HEADERS = {
    "Accept": "application/json",
    "User-Agent": "EG-Dashboard/1.0 (+https://github.com/tudoryoon/EG_Dashboard)",
}
CHART_ENDPOINTS = {
    "models": {
        "title": "Top Models",
        "subtitle": "Weekly usage of models across OpenRouter",
        "endpoint": f"{RANKINGS_API_BASE}/model-rankings-chart",
        "unit": "tokens",
        "topN": 12,
    },
    "marketShare": {
        "title": "Market Share",
        "subtitle": "OpenRouter token share by model author",
        "endpoint": f"{RANKINGS_API_BASE}/market-share",
        "unit": "tokens",
        "topN": 10,
    },
    "tools": {
        "title": "Tool Calls",
        "subtitle": "Tool usage across models on OpenRouter",
        "endpoint": f"{RANKINGS_API_BASE}/tools",
        "unit": "calls",
        "topN": 10,
    },
    "images": {
        "title": "Images",
        "subtitle": "Total images processed on OpenRouter",
        "endpoint": f"{RANKINGS_API_BASE}/images",
        "unit": "images",
        "topN": 10,
    },
    "imageOutput": {
        "title": "Image Output",
        "subtitle": "Total images generated on OpenRouter",
        "endpoint": f"{RANKINGS_API_BASE}/image-output",
        "unit": "images",
        "topN": 10,
    },
    "naturalLanguage": {
        "title": "Natural Language",
        "subtitle": "Usage by natural language prompt category on OpenRouter",
        "endpoint": f"{RANKINGS_API_BASE}/natural-language",
        "unit": "tokens",
        "topN": 10,
    },
}
LEADERBOARD_VIEWS = ["day", "week", "month"]
DAILY_USAGE_ENDPOINT = "/api/v1/datasets/rankings-daily"

# OpenRouter's model metadata does not expose a canonical open-weight flag.
# Keep this list deliberately conservative and surface everything else as
# "verification needed" rather than incorrectly labelling a proprietary model.
OPEN_WEIGHT_PREFIXES = (
    "deepseek/",
    "qwen/",
    "meta-llama/",
    "microsoft/phi",
    "nvidia/nemotron",
    "google/gemma",
    "allenai/olmo",
    "openai/gpt-oss",
    "moonshotai/kimi-k2",
    "z-ai/glm-4.5",
    "z-ai/glm-5",
    "mistralai/mixtral",
    "mistralai/mistral-nemo",
    "mistralai/open-mistral",
    "mistralai/devstral",
)
CLOSED_API_PREFIXES = (
    "anthropic/",
    "openai/",
    "google/",
    "x-ai/",
    "cohere/",
    "poolside/",
    "upstage/",
    "perplexity/",
    "amazon/",
    "ai21/",
)


def fetch_json(
    path: str,
    params: dict[str, str] | None = None,
    *,
    require_api_key: bool = False,
) -> dict[str, Any]:
    headers = dict(HEADERS)
    api_key = os.getenv("OPENROUTER_API_KEY", "").strip()
    if require_api_key:
        if not api_key:
            raise RuntimeError("OPENROUTER_API_KEY is not configured")
        headers["Authorization"] = f"Bearer {api_key}"
    # Optional display names must not exhaust the rankings job.
    timeout = (4, 6) if path == "/api/v1/models" else (6, 20)
    response = requests.get(BASE_URL + path, headers=headers, params=params, timeout=timeout)
    response.raise_for_status()
    return response.json()


def normalize_model_id(value: str | None) -> str:
    return str(value or "").strip().removeprefix("~")


def title_from_slug(slug: str) -> str:
    raw = normalize_model_id(slug)
    name = raw.split("/", 1)[-1]
    name = name.split(":")[0]
    return " ".join(part.upper() if part in {"gpt", "llm", "vl", "ai"} else part.capitalize() for part in name.replace("_", "-").split("-"))


def model_author(slug: str) -> str:
    raw = normalize_model_id(slug)
    return raw.split("/", 1)[0] if "/" in raw else "openrouter"


def classify_model_openness(model_id: str) -> str:
    normalized = normalize_model_id(model_id).lower().split(":", 1)[0]
    if normalized == "other":
        return "unknown"
    if normalized.startswith(OPEN_WEIGHT_PREFIXES):
        return "open"
    if normalized.startswith(CLOSED_API_PREFIXES):
        return "closed"
    return "unknown"


def openness_label(value: str) -> str:
    return {
        "open": "Open weights",
        "closed": "Closed API",
        "unknown": "Verification needed",
    }.get(value, "Verification needed")


def build_model_name_map() -> dict[str, str]:
    try:
        data = fetch_json("/api/v1/models").get("data", [])
    except Exception as error:
        print(f"Unable to fetch OpenRouter model metadata: {error}")
        return {}
    names: dict[str, str] = {}
    for row in data:
        name = str(row.get("name") or "").strip()
        if not name:
            continue
        normalized = normalize_model_id(row.get("id"))
        if normalized:
            names[normalized] = name
    # Variants can share a canonical slug; never replace a standard model's name.
    for row in sorted(data, key=lambda item: ":" in str(item.get("id") or "")):
        normalized = normalize_model_id(row.get("canonical_slug"))
        name = str(row.get("name") or "").strip()
        if normalized and name:
            names.setdefault(normalized, name)
    return names


def display_name(model_id: str, model_names: dict[str, str]) -> str:
    normalized = normalize_model_id(model_id)
    base = normalized.split(":", 1)[0]
    return model_names.get(normalized) or model_names.get(base) or title_from_slug(base)


def stored_model_names(payload):
    names = {}
    for company in payload.get("weeklyUsage", {}).get("companies", []):
        for model in company.get("models", []):
            if model.get("key") and ":" not in model["key"] and model.get("label"):
                names[model["key"]] = model["label"]
    for rows in payload.get("leaderboards", {}).values():
        for row in rows:
            names[row["modelId"]] = row["name"]
    for key in ("implementationSpend", "implementationSpend7d"):
        for row in payload.get(key, {}).get("models", []):
            names[row["id"]] = row["name"]
    return names


def normalize_chart_payload(raw: dict[str, Any], model_names: dict[str, str], config: dict[str, Any]) -> dict[str, Any]:
    rows = raw.get("data", {})
    if isinstance(rows, dict):
        cached_at = rows.get("cachedAt")
        rows = rows.get("data", [])
    else:
        cached_at = raw.get("cachedAt")
    rows = rows or []
    totals: dict[str, float] = {}
    latest = rows[-1].get("ys", {}) if rows else {}
    for key, value in latest.items():
        try:
            totals[key] = float(value)
        except Exception:
            continue
    top_keys = [key for key, _ in sorted(totals.items(), key=lambda item: item[1], reverse=True) if key != "Others"]
    top_keys = top_keys[: int(config.get("topN") or 10)]
    if "Others" in latest:
        top_keys.append("Others")

    return {
        "title": config["title"],
        "subtitle": config["subtitle"],
        "unit": config["unit"],
        "cachedAt": cached_at,
        "dates": [row.get("x") for row in rows],
        "series": [
            {
                "key": key,
                "label": "Others" if key == "Others" else display_name(key, model_names),
                "author": "" if key == "Others" else model_author(key),
                "openness": "unknown" if key == "Others" else classify_model_openness(key),
                "values": [row.get("ys", {}).get(key, 0) for row in rows],
            }
            for key in top_keys
        ],
    }


def normalize_leaderboard_row(row: dict[str, Any], rank: int, model_names: dict[str, str]) -> dict[str, Any]:
    model_id = normalize_model_id(row.get("model_permaslug"))
    variant_id = normalize_model_id(row.get("variant_permaslug") or model_id)
    prompt_tokens = int(row.get("total_prompt_tokens") or 0)
    completion_tokens = int(row.get("total_completion_tokens") or 0)
    reasoning_tokens = int(row.get("total_native_tokens_reasoning") or 0)
    total_tokens = prompt_tokens + completion_tokens
    return {
        "rank": rank,
        "date": str(row.get("date") or "")[:10],
        "modelId": model_id,
        "variantId": variant_id,
        "variant": row.get("variant") or "",
        "name": display_name(model_id, model_names),
        "author": model_author(model_id),
        "openness": classify_model_openness(model_id),
        "opennessLabel": openness_label(classify_model_openness(model_id)),
        "tokens": total_tokens,
        "promptTokens": prompt_tokens,
        "completionTokens": completion_tokens,
        "reasoningTokens": reasoning_tokens,
        "requests": int(row.get("count") or 0),
        "toolCalls": int(row.get("total_tool_calls") or 0),
        "change": row.get("change"),
    }


def load_existing_payload() -> dict[str, Any]:
    if not OUTPUT_PATH.exists():
        return {}
    prefix = "window.openrouterRankingsData = "
    try:
        raw = OUTPUT_PATH.read_text(encoding="utf-8").strip()
        if raw.startswith(prefix):
            return json.loads(raw[len(prefix):].rstrip(";"))
    except (OSError, ValueError, json.JSONDecodeError) as error:
        print(f"Unable to load previous OpenRouter payload: {error}")
    return {}


AUTHOR_LABELS = {
    "openai": "OpenAI", "anthropic": "Anthropic", "google": "Google",
    "deepseek": "DeepSeek", "x-ai": "xAI", "qwen": "Qwen / Alibaba",
    "meta": "Meta", "microsoft": "Microsoft", "nvidia": "NVIDIA",
    "moonshotai": "Moonshot AI", "z-ai": "Z.ai", "minimax": "MiniMax",
    "mistralai": "Mistral AI", "tencent": "Tencent", "stepfun": "StepFun",
    "bytedance": "ByteDance",
}
COMPANY_ALIASES = {
    "meta-llama": "meta",
    "alibaba": "qwen",
    "bytedance-seed": "bytedance",
}


def company_key(author: str) -> str:
    normalized = str(author or "").strip().lower()
    return COMPANY_ALIASES.get(normalized, normalized)


def weekly_history(raw: dict[str, Any], *, include_totals=False) -> dict[str, Any]:
    body = raw.get("data", {})
    rows = body.get("data", []) if isinstance(body, dict) else body
    rows = sorted(rows or [], key=lambda row: row["x"])
    keys = sorted({key for row in rows for key in row["ys"] if key.lower() != "others"})
    return {
        "dates": [row["x"] for row in rows],
        "cachedAt": body.get("cachedAt") if isinstance(body, dict) else raw.get("cachedAt"),
        **({"totals": [sum(row["ys"].values()) if any(k.lower() == "others" for k in row["ys"]) else None
                       for row in rows]} if include_totals else {}),
        # Missing named rows are inside Others, not zero usage.
        "series": {key: [row["ys"].get(key) for row in rows] for key in keys},
    }


SHARE_COMPANIES = ("google", "openai", "anthropic", "deepseek", "x-ai")


def remember_company_week(archive, usage):
    """Only Sunday-ending rolling snapshots coincide with a full Mon-Sun UTC week."""
    if not usage or usage.get("stale") or not usage.get("asOf"):
        return
    end = date.fromisoformat(usage["asOf"])
    start = (end - timedelta(days=6)).isoformat()
    if end.weekday() != 6 or start != usage.get("windowStart"):
        return
    companies = {c["key"]: c["tokens"] for c in usage["companies"]}
    total = usage["totalTokens"]
    if total <= 0 or sum(companies.values()) != total:
        return
    archive[start] = {"total": total, "tokens": {k: companies.get(k) for k in SHARE_COMPANIES}}


def build_weekly_usage(rows: list[dict[str, Any]], author_raw: dict[str, Any],
                       model_raw: dict[str, Any], model_names: dict[str, str]) -> dict[str, Any]:
    ignored_empty_rows = sum(not row["variantId"] and row["tokens"] == 0 and row["requests"] == 0 for row in rows)
    rows = [row for row in rows if row["variantId"] or row["tokens"] != 0 or row["requests"] != 0]
    if not rows:
        raise ValueError("Empty weekly model usage; refusing to replace stored totals")
    as_of = max(row["date"] for row in rows if row.get("date"))
    date.fromisoformat(as_of)
    companies: dict[str, Any] = {}
    seen_models: set[str] = set()
    for row in rows:
        # Keep disjoint variants explicit so their history matches the source chart.
        model_id = row["variantId"]
        if not model_id or model_id in seen_models:
            raise ValueError(f"Missing or duplicate weekly model variant: {model_id}")
        seen_models.add(model_id)
        if row["tokens"] < 0 or row["requests"] < 0:
            raise ValueError(f"Negative weekly usage: {model_id}")
        key = company_key(row["author"])
        company = companies.setdefault(key, {
            "key": key, "label": AUTHOR_LABELS.get(key, key),
            "tokens": 0, "requests": 0, "models": {}, "authors": set(),
        })
        company["authors"].add(row["author"])
        variant = row.get("variant") or ""
        label = display_name(row["modelId"], model_names)
        if variant and variant != "standard":
            label += f" ({variant})"
        model = company["models"].setdefault(model_id, {
            "key": model_id, "label": label,
            "tokens": 0, "requests": 0, "variants": [],
        })
        model["tokens"] += row["tokens"]
        model["requests"] += row["requests"]
        model["variants"].append(row["variantId"])
        company["tokens"] += row["tokens"]
        company["requests"] += row["requests"]
    for company in companies.values():
        company["models"] = sorted(company["models"].values(), key=lambda item: item["tokens"], reverse=True)
        company["modelCount"] = len(company["models"])
        company["authors"] = sorted(company["authors"])
    return {
        "asOf": as_of,
        "windowStart": (date.fromisoformat(as_of) - timedelta(days=6)).isoformat(),
        "totalTokens": sum(company["tokens"] for company in companies.values()),
        "modelCount": sum(company["modelCount"] for company in companies.values()),
        "ignoredEmptyRows": ignored_empty_rows,
        "companies": sorted(companies.values(), key=lambda item: item["tokens"], reverse=True),
        "companyHistory": weekly_history(author_raw, include_totals=True),
        "modelHistory": weekly_history(model_raw),
        "sourceUrl": BASE_URL + "/rankings",
        "authorHistoryUrl": BASE_URL + RANKINGS_API_BASE + "/author-market-share",
        "modelHistoryUrl": BASE_URL + CHART_ENDPOINTS["models"]["endpoint"],
        "scope": "OpenRouter public traffic only; all returned model variants, prompt + completion tokens, not users or revenue. Model-author namespaces belonging to the same company are combined.",
        "historyCoverage": "Weekly chart buckets are distinct from the trailing 7-day summary. Historical charts name only top authors/models and group the remainder into Others; missing named series are unreported, not zero. The latest week may be in progress.",
    }


def public_day_snapshot(rows, existing, observed):
    totals = {"open": 0, "closed": 0, "unknown": 0}
    seen = set()
    for row in rows:
        variant, n = row["variantId"], row["tokens"]
        if not variant and not n:
            continue
        if not variant or variant in seen or n < 0:
            raise ValueError("Invalid Day leaderboard variant or token count")
        seen.add(variant)
        totals[row["openness"]] += n
    if not sum(totals.values()):
        raise ValueError("Empty public Day leaderboard")
    prev = existing if existing and existing.get("sourceMode") == "publicDaySnapshot" else {}
    dates = sorted(set(prev.get("dates", [])) | {observed})
    series = []
    for key, total in totals.items():
        old = next((s["values"] for s in prev.get("series", []) if s["key"] == key), [])
        values = dict(zip(prev.get("dates", []), old))
        values[observed] = total
        series.append({"key": key, "label": openness_label(key), "values": [values.get(d) for d in dates]})
    return {"available": True, "sourceMode": "publicDaySnapshot", "dates": dates, "asOf": observed,
            "title": "Daily Usage: Open vs Closed", "subtitle": "공개 Day 랭킹 · 수집일(UTC) 기준 스냅샷",
            "coverage": f"Source: OpenRouter (openrouter.ai/rankings), as of {observed}. "
                        "공개 Day 랭킹 전체 변형의 입력+출력 토큰. UTC 하루 확정치나 공식 Top 50 데이터셋과 다릅니다.",
            "unit": "tokens", "series": series}


def build_daily_usage_payload(existing_daily: dict[str, Any] | None = None, public_rows=()) -> dict[str, Any]:
    fallback = existing_daily if isinstance(existing_daily, dict) else None
    try:
        raw = fetch_json(DAILY_USAGE_ENDPOINT, require_api_key=True)
        if not raw.get("data"):
            raise ValueError("Empty official daily dataset")
    except Exception as error:
        print(f"Unable to fetch OpenRouter daily usage dataset: {error}")
        if public_rows and (not fallback or not fallback.get("dates") or fallback.get("sourceMode") == "publicDaySnapshot"):
            try:
                return public_day_snapshot(public_rows, fallback, datetime.now(timezone.utc).date().isoformat())
            except ValueError as problem:
                print(f"::warning::Public Day snapshot unavailable: {problem}")
        if fallback and fallback.get("dates"):
            fallback["stale"] = True
            fallback["status"] = "Using the latest stored daily dataset."
            return fallback
        return {
            "available": False,
            "title": "Daily Usage: Open vs Closed",
            "subtitle": "OpenRouter daily token usage by model-weight availability",
            "unit": "tokens",
            "dates": [],
            "series": [],
            "coverage": "OpenRouter's official daily dataset requires an API key. Add OPENROUTER_API_KEY as a GitHub Actions secret to enable this chart.",
            "status": "Awaiting OpenRouter API key",
        }

    grouped: dict[str, dict[str, int]] = {}
    for row in raw.get("data", []):
        date = str(row.get("date") or "")[:10]
        if not date:
            continue
        try:
            tokens = int(row.get("total_tokens") or 0)
        except (TypeError, ValueError):
            continue
        bucket = grouped.setdefault(date, {"open": 0, "closed": 0, "unknown": 0})
        bucket[classify_model_openness(str(row.get("model_permaslug") or ""))] += tokens

    dates = sorted(grouped)
    meta = raw.get("meta") or {}
    return {
        "available": bool(dates),
        "title": "Daily Usage: Open vs Closed",
        "subtitle": "Daily OpenRouter token usage, grouped by model-weight availability",
        "unit": "tokens",
        "dates": dates,
        "asOf": meta.get("as_of") or "",
        "coverage": "Official OpenRouter daily Top 50 model totals plus the aggregated Other row. Other and unclassified models remain in Verification needed.",
        "status": "Official OpenRouter daily dataset",
        "series": [
            {"key": "open", "label": "Open weights", "values": [grouped[date]["open"] for date in dates]},
            {"key": "closed", "label": "Closed API", "values": [grouped[date]["closed"] for date in dates]},
            {"key": "unknown", "label": "Verification needed / Other", "values": [grouped[date]["unknown"] for date in dates]},
        ],
    }


def implementation_snapshot(raw, model_names):
    # The tokens branch has the same field names but a different denominator.
    spend = raw["data"]["spend"]
    task, = (row for row in spend["tasks"] if row["tag"] == "software.implementation")
    def share(value):
        if not isinstance(value, (int, float)) or not 0 <= value <= 1:
            raise ValueError("Invalid OpenRouter spend share")
        return value

    models = [{"id": row["model"], "name": display_name(row["model"], model_names),
               "share": share(row["share"]), "deltaPp": row.get("deltaPp")}
              for row in task["models"]]
    if (not models or len({row["id"] for row in models}) != len(models)
            or sum(row["share"] for row in models) > 1.000001 or spend["windowDays"] <= 0):
        raise ValueError("Invalid OpenRouter task-spend ranking")
    return {"share": share(task["spendShareOfTotal"]), "windowDays": spend["windowDays"],
            "models": sorted(models, key=lambda m: -m["share"])}


def refresh_implementation(previous, model_names, window_days=30):
    if previous.get("windowDays", window_days) != window_days:
        previous = {}
    for attempt in range(2):
        try:
            raw = fetch_json(f"{RANKINGS_API_BASE}/task-spend", params={"window": f"{window_days}d"})
            snapshot = implementation_snapshot(raw, model_names)
            # An unrecognized query parameter silently returns the default 30-day window.
            if snapshot["windowDays"] != window_days:
                raise ValueError(f"Expected {window_days} days, got {snapshot['windowDays']}")
            now = datetime.now(timezone.utc)
            observed = now.date().isoformat()
            history = {**previous.get("history", {}), observed: snapshot["share"]}
            return {**snapshot, "observed": observed, "observedAt": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "history": history}
        except (requests.RequestException, KeyError, ValueError, TypeError) as error:
            if attempt == 0 and isinstance(error, requests.RequestException):
                time.sleep(2)
                continue
            print(f"::warning::OpenRouter {window_days}d implementation spend refresh failed: {error}")
            return {**previous, "stale": True}


def build_payload() -> dict[str, Any]:
    existing_payload = load_existing_payload()
    model_names = build_model_name_map() or stored_model_names(existing_payload)
    charts = {}
    raw_charts = {}
    for key, config in CHART_ENDPOINTS.items():
        raw = fetch_json(str(config["endpoint"]))
        raw_charts[key] = raw
        charts[key] = normalize_chart_payload(raw, model_names, config)

    leaderboards = {}
    weekly_rows = []
    daily_rows = []
    for view in LEADERBOARD_VIEWS:
        data = fetch_json(f"{RANKINGS_API_BASE}/models", {"view": view}).get("data", [])
        rows = [normalize_leaderboard_row(row, index + 1, model_names) for index, row in enumerate(data)]
        rows.sort(key=lambda row: row["tokens"], reverse=True)
        for index, row in enumerate(rows, start=1):
            row["rank"] = index
        if view == "week":
            weekly_rows = rows
        elif view == "day":
            daily_rows = rows
        leaderboards[view] = rows[:100]

    try:
        author_raw = fetch_json(f"{RANKINGS_API_BASE}/author-market-share")
        weekly_usage = build_weekly_usage(weekly_rows, author_raw, raw_charts["models"], model_names)
    except Exception as error:
        previous = existing_payload.get("weeklyUsage")
        if not previous:
            raise
        weekly_usage = {**previous, "stale": True}
        print(f"Weekly usage refresh failed; preserving stored snapshot: {error}")

    previous_usage = existing_payload.get("weeklyUsage", {})
    archive = dict(previous_usage.get("completedCompanyWeeks", {}))
    remember_company_week(archive, previous_usage)
    remember_company_week(archive, weekly_usage)
    weekly_usage["completedCompanyWeeks"] = dict(sorted(archive.items()))
    latest_chart_dates = [chart["dates"][-1] for chart in charts.values() if chart.get("dates")]
    latest_leaderboard_dates = [
        row["date"]
        for rows in leaderboards.values()
        for row in rows[:1]
        if row.get("date")
    ]
    return {
        "updatedAt": max(latest_chart_dates + latest_leaderboard_dates) if latest_chart_dates or latest_leaderboard_dates else "",
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": {
            "name": "OpenRouter Rankings",
            "url": "https://openrouter.ai/rankings",
            "apiBase": f"https://openrouter.ai{RANKINGS_API_BASE}",
            "cadence": "daily",
        },
        "defaultLeaderboard": "week",
        "leaderboardViews": [
            {"key": "day", "label": "Today"},
            {"key": "week", "label": "This Week"},
            {"key": "month", "label": "This Month"},
        ],
        "charts": charts,
        "weeklyUsage": weekly_usage,
        "implementationSpend7d": refresh_implementation(existing_payload.get("implementationSpend7d", {}), model_names, 7),
        "implementationSpend": refresh_implementation(existing_payload.get("implementationSpend", {}), model_names, 30),
        "dailyUsage": build_daily_usage_payload(existing_payload.get("dailyUsage"), daily_rows),
        "leaderboards": leaderboards,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--backfill-company-weeks", action="store_true",
                        help="Recover complete weekly model snapshots from this repository's Git history.")
    args = parser.parse_args()
    payload = build_payload()
    if args.backfill_company_weeks:
        repo = OUTPUT_PATH.parents[1]
        path = OUTPUT_PATH.relative_to(repo).as_posix()
        commits = subprocess.check_output(["git", "log", "--reverse", "--format=%H", "--since=2026-10-01", "--", path], cwd=repo).splitlines()
        archive = {}
        for commit in commits:
            raw = subprocess.check_output(["git", "show", f"{commit.decode()}:{path}"], cwd=repo).decode("utf-8")
            historic = json.loads(raw.strip().removeprefix("window.openrouterRankingsData = ").rstrip(";"))
            remember_company_week(archive, historic.get("weeklyUsage"))
        usage = payload["weeklyUsage"]
        usage["completedCompanyWeeks"] = dict(sorted((archive | usage["completedCompanyWeeks"]).items()))
    OUTPUT_PATH.write_text(
        "window.openrouterRankingsData = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUTPUT_PATH} with OpenRouter data updated through {payload.get('updatedAt')}")


if __name__ == "__main__":
    main()
