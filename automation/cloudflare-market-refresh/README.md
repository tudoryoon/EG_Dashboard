# EG Dashboard Market Refresh Dispatcher

This Cloudflare Worker dispatches the market-critical GitHub workflows after
the New York close, plus the AI Data workflow at 11:08 KST and DRAM Spot at 12:28 KST daily. It is a scheduler only: generation,
validation, commits, and pushes remain in GitHub Actions.

## Worker configuration

- Worker name: `eg-market-refresh-dispatcher`
- Cron trigger: `* * * * *`
- Secret: `GH_ACTIONS_TOKEN`
- Variables:
  - `GITHUB_OWNER=tudoryoon`
  - `GITHUB_REPO=EG_Dashboard`

The Worker uses the scheduled event time in `America/New_York`, so it follows
US daylight saving time without manually changing cron expressions.

| New York time | Workflow | Purpose |
| --- | --- | --- |
| 16:42 | `update-market-critical-morning.yml` | Daily Briefing primary |
| 16:57 | `update-market-rs.yml` | RS, Trend Score, CANSLIM primary |
| 17:12 | `update-market-critical-morning.yml` | Daily Briefing freshness retry |
| 17:25 | `update-market-rs.yml` | RS, Trend Score, CANSLIM freshness retry |

The separate `update-dram-spot.yml` GitHub cron is 12:17 KST daily. Cloudflare
dispatches it at 12:28 KST, independent of US daylight saving time and weekends.
It updates the three mainstream DRAM chip benchmarks only; NAND, GDDR6, and
RDIMM stay in `update-memory-spot.yml` at 07:50 KST.
Past DRAM dates always come from the public history sheet. Only the current
KST date can use a direct TrendForce/DRAMeXchange quote, with its publication time.
Do not carry yesterday's directly collected quote into missing historical dates.

The retry dispatches use `refresh_if_stale=true`. The workflow exits before
dependency installation when the latest completed QQQ session is already in
the generated files.

## GitHub token

Create a fine-grained personal access token restricted to the `EG_Dashboard`
repository with `Actions: Read and write`. Store it only as the Cloudflare
Worker secret `GH_ACTIONS_TOKEN`; do not commit or paste it into this project.
