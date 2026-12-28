import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, {
  NEW_YORK_DISPATCHES, SEOUL_DISPATCHES, newYorkScheduleParts, workForScheduledTime,
} from "../src/index.js";

const only = (timestamp) => {
  const work = workForScheduledTime(timestamp);
  assert.ok(work.length <= 1, `Unexpected overlap: ${work.map((item) => item.label)}`);
  return work[0];
};

test("uses New York daylight saving time for the daily briefing primary run", () => {
  const scheduledTime = Date.parse("2026-08-31T20:42:00Z");
  assert.deepEqual(newYorkScheduleParts(scheduledTime), { weekday: "Mon", time: "16:42" });
  assert.equal(only(scheduledTime)?.label, "daily-briefing-primary");
});

test("uses New York standard time for the RS primary run", () => {
  const scheduledTime = Date.parse("2026-12-07T21:57:00Z");
  assert.deepEqual(newYorkScheduleParts(scheduledTime), { weekday: "Mon", time: "16:57" });
  assert.equal(only(scheduledTime)?.label, "market-rs-primary");
});

test("dispatches both retries 30 minutes later", () => {
  assert.equal(only(Date.parse("2026-08-31T21:12:00Z"))?.label, "daily-briefing-freshness-retry");
  assert.equal(only(Date.parse("2026-12-07T22:25:00Z"))?.label, "market-rs-freshness-retry");
});

test("does not dispatch at the former market-close times", () => {
  for (const time of ["20:12", "20:27", "20:55"]) {
    assert.equal(only(Date.parse(`2026-08-31T${time}:00Z`)), undefined);
  }
});

test("does not run workflows on New York weekends", () => {
  const scheduledTime = Date.parse("2026-09-05T20:42:00Z");
  assert.equal(only(scheduledTime), undefined);
});

test("DRAM follows fixed 12:28 KST including weekends and both US DST seasons", () => {
  for (const day of ["2026-08-31", "2026-11-05", "2026-11-07", "2026-12-07"]) {
    const work = only(Date.parse(`${day}T03:28:00Z`));
    assert.equal(work?.workflow, "update-dram-spot.yml");
    assert.deepEqual(work?.inputs, {dispatch_source:"cloudflare"});
    assert.equal(only(Date.parse(`${day}T03:27:00Z`)), undefined);
  }
});

test("AI refresh runs only at 11:08 KST, including weekends in both DST seasons", () => {
  for (const day of ["2026-08-29", "2026-12-01", "2026-12-06"]) {
    assert.deepEqual(only(Date.parse(day + "T02:08:00Z")), {
      workflow: "update-openrouter-rankings.yml", label: "ai-data-daily-follow-up",
      inputs: {dispatch_source: "cloudflare"},
    });
    for (const minute of ["07", "09"])
      assert.equal(only(Date.parse(day + "T02:" + minute + ":00Z")), undefined);
  }
});

test("DRAM dispatch sends only inputs supported by its dedicated workflow", async (t) => {
  let request;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    request = {url, body: JSON.parse(options.body)};
    return {ok:true};
  });
  const pending = [];
  await worker.scheduled({scheduledTime:Date.parse("2026-11-05T03:28:00Z")},
    {GH_ACTIONS_TOKEN:"test-token"}, {waitUntil:promise => pending.push(promise)});
  await Promise.all(pending);
  assert.match(request.url, /workflows\/update-dram-spot.yml\/dispatches$/);
  assert.deepEqual(request.body, {ref:"main",inputs:{dispatch_source:"cloudflare"}});
});

test("moved datasets run at their Korean times in both US seasons", () => {
  for (const day of ["2026-08-26", "2026-12-23"]) { // Wednesdays
    const at = (time) => only(Date.parse(`${day}T${time}:00+09:00`));
    assert.equal(at("07:29")?.workflow, "update-macro-data.yml");
    assert.equal(at("07:46")?.workflow, "update-market-macro-afternoon.yml");
    assert.equal(at("08:23")?.workflow, "update-fx-dashboard.yml");
    assert.equal(at("09:17")?.workflow, "refresh-morning-yields.yml");
    assert.equal(at("09:41")?.workflow, "update-cyber-weekly.yml");
    assert.equal(at("13:10")?.workflow, "update-market-macro-afternoon.yml");
    assert.deepEqual(at("23:33")?.inputs, { credit_only: "true" });
  }
});

test("chart close in winter, full RS retry without duplicate dispatch in summer", () => {
  const at = day => only(Date.parse(day + "T06:25:00+09:00"));
  assert.equal(at("2026-12-22").inputs.prices_only, "true");
  assert.equal(at("2026-12-26").inputs.dispatch_source, "chart-close");
  assert.equal(at("2026-12-27"), undefined);
  assert.equal(at("2026-12-28"), undefined);
  assert.equal(at("2026-08-26").label, "market-rs-freshness-retry");
  assert.equal(at("2026-08-26").inputs.dispatch_source, "chart-close");
  assert.equal(at("2026-08-26").inputs.prices_only, undefined);
});

test("weekly PDF publishes on Saturday at 07:00 Seoul in both US seasons", () => {
  for (const friday of ["2026-08-28", "2026-12-18", "2026-12-25"]) {
    const at = Date.parse(friday + "T22:00:00Z");
    const work = only(at);
    assert.equal(work.workflow, "publish-weekly-briefing.yml");
    assert.deepEqual(work.inputs, { dry_run: "false" });
    for (const delta of [-86400000, -60000, 60000, 86400000]) {
      assert.equal(only(at + delta), undefined);
    }
  }
});

test("day limits use the Seoul weekday", () => {
  const at = (stamp) => only(Date.parse(`${stamp}:00+09:00`))?.label;
  assert.equal(at("2026-12-20T06:23"), undefined); // Sunday
  assert.equal(at("2026-12-21T09:15"), undefined); // Monday: no new US close
  assert.equal(at("2026-12-26T09:15"), "msci-acwi-1");
  assert.equal(at("2026-12-26T23:33"), undefined);
  assert.equal(at("2026-12-26T11:33"), "macro-friday-releases");
  assert.equal(at("2026-12-25T11:33"), undefined);
});

test("VIX, credit and M7 follow the US close", () => {
  assert.equal(only(Date.parse("2026-12-21T22:05:00Z"))?.workflow, "update-market-prices.yml");
  assert.equal(only(Date.parse("2026-08-31T21:05:00Z"))?.workflow, "update-market-prices.yml");
  assert.equal(only(Date.parse("2026-12-21T22:16:00Z"))?.workflow, "update-m7-prices.yml");
});

test("no year-round minute dispatches two workflows at once", () => {
  for (const day of ["2026-08-26", "2026-12-23", "2026-08-29", "2026-12-26"]) {
    const start = Date.parse(`${day}T00:00:00Z`);
    for (let minute = 0; minute < 1440; minute += 1) only(start + minute * 60000);
  }
});

test("every dispatch targets a manual workflow and only sends inputs it declares", () => {
  for (const work of [...Object.values(NEW_YORK_DISPATCHES), ...Object.values(SEOUL_DISPATCHES)]) {
    const text = readFileSync(new URL(`../../../.github/workflows/${work.workflow}`, import.meta.url), "utf8")
      .replace(/\r\n/g, "\n");
    const block = text.match(/^  workflow_dispatch:\n((?:    .*\n|\n)*)/m);
    assert.ok(block, `${work.workflow} has no workflow_dispatch`);
    for (const key of Object.keys(work.inputs ?? {})) {
      assert.match(block[1], new RegExp(`^      ${key}:`, "m"), `${work.workflow} does not declare ${key}`);
    }
  }
});

test("a workflow without inputs is dispatched with ref only", async (t) => {
  const bodies = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    bodies.push([url.split("/workflows/")[1], JSON.parse(options.body)]);
    return { ok: true };
  });
  const pending = [];
  await worker.scheduled({ scheduledTime: Date.parse("2026-12-21T22:16:00Z") },
    { GH_ACTIONS_TOKEN: "test-token" }, { waitUntil: (promise) => pending.push(promise) });
  await Promise.all(pending);
  assert.deepEqual(bodies, [["update-m7-prices.yml/dispatches", { ref: "main" }]]);
});
