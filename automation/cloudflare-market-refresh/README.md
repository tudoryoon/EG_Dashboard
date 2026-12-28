# EG Dashboard Market Refresh Dispatcher

This Cloudflare Worker starts the time-sensitive GitHub workflows on time. It is
a scheduler only: generation, validation, commits, and pushes remain in GitHub
Actions. GitHub's own cron was observed running 2-20 hours late in December 2026,
so each moved workflow keeps just one daily GitHub cron as a backup in case the
Worker or its token stops working.

## Worker configuration

- Worker name: `eg-market-refresh-dispatcher`
- Cron trigger: `* * * * *`
- Secret: `GH_ACTIONS_TOKEN`
- Variables:
  - `GITHUB_OWNER=tudoryoon`
  - `GITHUB_REPO=EG_Dashboard`

The Worker uses the scheduled event time in `America/New_York`, so it follows
US daylight saving time without manually changing cron expressions.

New York weekdays (Korean time is +14h in winter, +13h in summer):

| New York time | Workflow | Purpose |
| --- | --- | --- |
| 16:20, 17:35 | `update-market-briefing-fedwatch.yml` | FedWatch probabilities |
| 16:42, 17:12 | `update-market-critical-morning.yml` | Daily Briefing, freshness retry |
| 16:57, 17:25 | `update-market-rs.yml` | RS, Trend Score, CANSLIM, freshness retry |
| 17:05, 17:38 | `update-market-prices.yml` | Index prices, VIX, HY/IG credit spreads, valuation |
| 17:16 | `update-m7-prices.yml` | M7 and memory comparison |

Fixed Korean time:

| Korean time | Workflow | Days |
| --- | --- | --- |
| 06:18, 10:07 | `update-etf-status.yml` | daily |
| 06:23 | `update-study-cds.yml` | Mon-Sat |
| 06:25 | `update-market-rs.yml` chart close, shared with the full 17:25 ET retry during DST | Tue-Sat |
| 07:00 | `publish-weekly-briefing.yml` (publish, not dry run) | Sat |
| 07:29 | `update-macro-data.yml` | daily, plus Sat 11:33 |
| 07:46, 13:10 | `update-market-macro-afternoon.yml` | daily |
| 07:50 | `update-memory-spot.yml` | daily |
| 08:23 | `update-fx-dashboard.yml` | daily |
| 09:15, 09:30, 10:00 | `update-msci-acwi.yml` | Tue-Sat |
| 09:17 | `refresh-morning-yields.yml` | daily |
| 09:41 | `update-cyber-weekly.yml` (after 09:00, when the UTC day closes) | daily |
| 11:08 | `update-openrouter-rankings.yml` | daily |
| 12:28 | `update-dram-spot.yml` | daily |
| 23:33 | `update-market-prices.yml` (`credit_only`) | Mon-Fri |

Schedule changes take effect only after `npx wrangler deploy` in this folder.

The separate `update-dram-spot.yml` GitHub cron is 12:17 KST daily. Cloudflare
dispatches it at 12:28 KST, independent of US daylight saving time and weekends.
It updates the three mainstream DRAM chip benchmarks only; NAND, GDDR6, and
RDIMM stay in `update-memory-spot.yml` at 07:50 KST.
Past DRAM dates always come from the public history sheet. Only the current
KST date can use a direct TrendForce/DRAMeXchange quote, with its publication time.
Do not carry yesterday's directly collected quote into missing historical dates.

Daily Briefing and RS dispatches use `refresh_if_stale=true`. The workflow exits before
dependency installation when the latest completed QQQ session is already in
the generated files.

## GitHub token

Create a fine-grained personal access token restricted to the `EG_Dashboard`
repository with `Actions: Read and write`. Store it only as the Cloudflare
Worker secret `GH_ACTIONS_TOKEN`; do not commit or paste it into this project.
