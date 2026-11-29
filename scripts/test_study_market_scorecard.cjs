const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = name => fs.readFileSync(path.join(__dirname, "../study/market-scorecard", name), "utf8");
const markets = Object.fromEntries(["us", "usq", "sox"].map(k => [k, JSON.parse(read(k + ".json"))]));
assert.equal(markets.usq.history.length, 252);
for (const row of markets.usq.history) {
  for (const i of [4, 6]) {
    assert.ok(Object.hasOwn(row, "e" + i), "Missing event history on " + row.date);
    assert.equal(row["e" + i]?.score ?? null, row["s" + i]);
  }
}
assert.equal(new Set(markets.sox.membership.members).size, 30);
assert.equal(markets.sox.n_universe, 30);
assert.deepEqual(Object.keys(markets.sox.sector_rel).sort(), [...markets.sox.membership.members].sort());
const soxLeaders = new Set(markets.sox.latest.top3);
assert.equal(soxLeaders.size, 3);
const soxCutoff = Object.values(markets.sox.sector_rel).sort((a,b)=>b-a)[2];
assert.ok([...soxLeaders].every(ticker => markets.sox.sector_rel[ticker] >= soxCutoff));
assert.ok(markets.sox.history.every(r => r.sox > 0 && !("qqq" in r)));
for (const row of markets.sox.history) {
  for (const i of [4,6]) {
    assert.equal(row["s" + i] == null, row["n" + i + "_63"] < 5);
  }
  if (row.s4 == null || row.s6 == null) assert.equal(row.quad, "표본 부족");
  const n = Math.min(row.n4_63, row.n6_63);
  assert.equal(row.quad_status, n < 5 ? "withheld" : n < 8 ? "provisional" : "confirmed");
}
assert.doesNotMatch(read("view.html") + read("view.mjs"), /KRX300|과창판|pane_(?:kr|cn)/);
assert.ok(read("view.html").indexOf('id="strategies"') < read("view.html").indexOf('id="cmp"'));
assert.doesNotMatch(read("view.mjs"), /claudeusercontent|[?&]sk=/i);

function quadrant(b, p) {
  if (b >= 5) return p >= 5 ? "양방향 우호" : "돌파 전략 우세";
  return p >= 5 ? "눌림목 매수 우위" : "관망 / 포지션 축소";
}

for (const [name, {history, latest, asof}] of Object.entries(markets)) {
  assert.ok(history.length >= 120, name);
  assert.equal(history.at(-1).date, asof);
  for (const [idx, row] of history.entries()) {
    if (idx) assert.ok(history[idx - 1].date < row.date);
    // Stored scores are rounded; the source assigns quadrants before rounding.
    if ([row.s4, row.s6].every(n => Number.isFinite(n) && n !== 5)) {
      assert.equal(row.quad, quadrant(row.s4, row.s6), name + " " + row.date);
    }
  }
  for (const i of [4, 6]) {
    if (!latest["e" + i]) {
      assert.equal(latest["s" + i], null);
      continue;
    }
    const {hit, avg_ret, score} = latest["e" + i];
    const retScore = Math.max(0, Math.min(10, 5 + 2 * avg_ret));
    assert.ok(Math.abs(hit * 0.06 + retScore * 0.4 - score) <= 0.013, name + " " + i);
    assert.equal(score, latest["s" + i]);
  }
  console.log(name, asof, history.length, latest.s4, latest.s6, latest.quad);
}
