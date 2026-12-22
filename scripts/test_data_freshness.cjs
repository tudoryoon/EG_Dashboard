const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, expectedSession, VIEWS } = require('../data-freshness.js');

const at = (kst) => Date.parse(`${kst}:00+09:00`);
const data = (m7, close = '2026-12-21') => ({
  marketBriefingData: { updatedAt: close }, marketPriceData: { updatedAt: close }, marketRsData: { updatedAt: close },
  m7PriceData: { updatedAt: m7 },
});

assert.equal(expectedSession(at('2026-12-22T07:30')), '2026-12-18', 'Before 18:00 New York the previous close is expected');
assert.equal(expectedSession(at('2026-12-22T08:30')), '2026-12-21');
assert.equal(expectedSession(at('2026-12-20T12:00')), '2026-12-18', 'Weekends keep Friday');

const late = describe('Research/M7', data('2026-12-18'), at('2026-12-22T12:00'));
assert.equal(late.stale, true, 'M7 is late once another collector has the next close');
assert.match(late.text, /2026-12-18 · 지연/);
assert.equal(describe('Research/M7', data('2026-12-21'), at('2026-12-22T12:00')).stale, false);
assert.equal(describe('DailyBriefing', data('', '2026-12-24'), at('2026-12-28T12:00')).stale, false, 'A holiday is not a delay');
assert.equal(describe('DailyBriefing', data('', '2026-12-17'), at('2026-12-22T12:00')).stale, true, 'A stopped pipeline is a delay');
assert.equal(describe('Research/M7', data(''), at('2026-12-22T12:00')).stale, true, 'Missing data is never shown as current');

const vix = (hy) => ({ ...data(''), marketVixData: { family: { vix: { dates: ['2026-12-21'] } }, fixedIncome: { hySpread: { dates: [hy] } } } });
assert.equal(describe('Screening/VIX', vix('2026-12-18'), at('2026-12-22T12:00')).stale, false, 'FRED credit lags by a session');
assert.match(describe('Screening/VIX', vix('2026-12-10'), at('2026-12-22T12:00')).text, /HY 스프레드 12-10 지연/);
assert.equal(describe('Tech/Cloud', { cloudDashboardData: { updatedAt: '2026-01-01' } }, at('2026-12-22T12:00')).stale, false, 'Manual data has no schedule to miss');
assert.equal(describe('Research/MuseAI', {}), null);

// Every date path must exist in the published files, or a view would always look late.
const root = path.join(__dirname, '..');
global.window = {};
for (const [, file] of fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="\.\/(data\/[^?"]+)/g)) {
  (0, eval)(fs.readFileSync(path.join(root, file), 'utf8'));
}
for (const view of Object.keys(VIEWS)) {
  for (const item of describe(view, window).items) assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `${view}: ${item.label}`);
}
console.log('Data freshness tests passed.');
