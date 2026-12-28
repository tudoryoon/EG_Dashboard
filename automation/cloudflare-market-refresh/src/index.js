const NEW_YORK = "America/New_York";
const SEOUL = "Asia/Seoul";

const STALE_ONLY = { refresh_if_stale: "true", dispatch_source: "cloudflare" };

// Weekdays in New York. Follows the US close through daylight saving time.
const NEW_YORK_DISPATCHES = {
  "16:20": { workflow: "update-market-briefing-fedwatch.yml", label: "fedwatch-primary" },
  "16:42": { workflow: "update-market-critical-morning.yml", label: "daily-briefing-primary", inputs: STALE_ONLY },
  "16:57": { workflow: "update-market-rs.yml", label: "market-rs-primary", inputs: STALE_ONLY },
  "17:05": { workflow: "update-market-prices.yml", label: "index-vix-credit-valuation" },
  "17:12": { workflow: "update-market-critical-morning.yml", label: "daily-briefing-freshness-retry", inputs: STALE_ONLY },
  "17:16": { workflow: "update-m7-prices.yml", label: "m7-prices" },
  "17:25": { workflow: "update-market-rs.yml", label: "market-rs-freshness-retry", inputs: STALE_ONLY },
  "17:35": { workflow: "update-market-briefing-fedwatch.yml", label: "fedwatch-retry" },
  "17:38": { workflow: "update-market-prices.yml", label: "index-vix-credit-valuation-retry" },
};

const MON_SAT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TUE_SAT = MON_SAT.slice(1);
const MON_FRI = MON_SAT.slice(0, 5);

// Fixed Korean time, for sources that do not follow the US close.
// `days` are Seoul weekdays; omitted means daily.
const SEOUL_DISPATCHES = {
  "06:18": { workflow: "update-etf-status.yml", label: "etf-status-early" },
  "06:23": { workflow: "update-study-cds.yml", label: "cds-and-bonds", days: MON_SAT },
  "06:25": { workflow: "update-market-rs.yml", label: "chart-close", days: TUE_SAT,
    inputs: { ...STALE_ONLY, dispatch_source: "chart-close", prices_only: "true" } },
  "07:00": { workflow: "publish-weekly-briefing.yml", label: "weekly-briefing-pdf", days: ["Sat"],
    inputs: { dry_run: "false" } },
  "07:29": { workflow: "update-macro-data.yml", label: "macro-releases" },
  "07:46": { workflow: "update-market-macro-afternoon.yml", label: "market-macro-full" },
  "07:50": { workflow: "update-memory-spot.yml", label: "memory-other" },
  "08:23": { workflow: "update-fx-dashboard.yml", label: "fx-and-commodities" },
  "09:15": { workflow: "update-msci-acwi.yml", label: "msci-acwi-1", days: TUE_SAT },
  "09:17": { workflow: "refresh-morning-yields.yml", label: "treasury-final-check" },
  "09:30": { workflow: "update-msci-acwi.yml", label: "msci-acwi-2", days: TUE_SAT },
  "09:41": { workflow: "update-cyber-weekly.yml", label: "cybersecurity" },
  "10:00": { workflow: "update-msci-acwi.yml", label: "msci-acwi-3", days: TUE_SAT },
  "10:07": { workflow: "update-etf-status.yml", label: "etf-status-final" },
  "11:08": {
    workflow: "update-openrouter-rankings.yml",
    label: "ai-data-daily-follow-up",
    inputs: { dispatch_source: "cloudflare" },
  },
  "11:33": { workflow: "update-macro-data.yml", label: "macro-friday-releases", days: ["Sat"] },
  "12:28": {
    workflow: "update-dram-spot.yml",
    label: "dram-spot-follow-up",
    inputs: { dispatch_source: "cloudflare" },
  },
  "13:10": { workflow: "update-market-macro-afternoon.yml", label: "market-macro-recheck" },
  "23:33": {
    workflow: "update-market-prices.yml",
    label: "credit-spreads-after-fred",
    days: MON_FRI,
    inputs: { credit_only: "true" },
  },
};

function localScheduleParts(timestamp, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(timestamp));
  const values = Object.fromEntries(
    parts.filter(({ type }) => type !== "literal").map(({ type, value }) => [type, value]),
  );
  return { weekday: values.weekday, time: `${values.hour}:${values.minute}` };
}

const newYorkScheduleParts = (timestamp) => localScheduleParts(timestamp, NEW_YORK);

// The two tables can meet in the same minute when US daylight saving time changes.
function workForScheduledTime(timestamp) {
  const seoul = localScheduleParts(timestamp, SEOUL);
  const newYork = newYorkScheduleParts(timestamp);
  const work = [];
  const fixed = SEOUL_DISPATCHES[seoul.time];
  if (fixed && (!fixed.days || fixed.days.includes(seoul.weekday))) work.push(fixed);
  const market = NEW_YORK_DISPATCHES[newYork.time];
  if (market && MON_FRI.includes(newYork.weekday)) {
    // The 17:25 ET full RS retry coincides with the chart job during DST.
    if (fixed?.label === "chart-close" && market.workflow === fixed.workflow) {
      work[0] = { ...market, inputs: { ...market.inputs, dispatch_source: fixed.label } };
    }
    else work.push(market);
  }
  return work;
}

async function dispatchWorkflow(env, work, scheduledTime) {
  const owner = env.GITHUB_OWNER || "tudoryoon";
  const repository = env.GITHUB_REPO || "EG_Dashboard";
  if (!env.GH_ACTIONS_TOKEN) {
    throw new Error("GH_ACTIONS_TOKEN is not configured");
  }

  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repository}/actions/workflows/${work.workflow}/dispatches`,
    {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env.GH_ACTIONS_TOKEN}`,
        "User-Agent": "eg-market-refresh-dispatcher",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({
        ref: "main",
        // GitHub rejects inputs that a workflow does not declare.
        ...(work.inputs && { inputs: work.inputs }),
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub dispatch failed (${response.status}): ${await response.text()}`);
  }

  console.log(JSON.stringify({ event: "workflow_dispatched", label: work.label, scheduledTime }));
}

export default {
  async scheduled(controller, env, ctx) {
    const scheduledTime = controller.scheduledTime || Date.now();
    for (const work of workForScheduledTime(scheduledTime)) {
      ctx.waitUntil(dispatchWorkflow(env, work, new Date(scheduledTime).toISOString()));
    }
  },

  async fetch() {
    return Response.json({ service: "eg-market-refresh-dispatcher", status: "ok" });
  },
};

export { NEW_YORK_DISPATCHES, SEOUL_DISPATCHES, newYorkScheduleParts, workForScheduledTime };
