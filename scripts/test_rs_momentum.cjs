const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'dashboard.js'), 'utf8');
const context = vm.createContext({
  marketRsPeriodHistory: (data, row, series) => data[series.field],
});
for (const [first, last] of [
  ['calculateSmaSeries', 'calculateAtrPercentSeries'],
  ['rsMomentumCrosses', 'createRsMomentumChart'],
]) {
  vm.runInContext(source.slice(source.indexOf('function ' + first + '('), source.indexOf('function ' + last + '(')), context);
}

const fast = [30, 50, 50, 60, 50, 60, 45, null, 60, 40, 55];
const slow = fast.map(() => 50);
assert.deepEqual(Array.from(context.rsMomentumCrosses(fast, slow)), [0, 0, 0, 1, 0, 0, -1, 0, 0, -1, 1]);
assert.deepEqual(Array.from(context.rsMomentumCrosses([10, 30, 40], [20, null, 20])), [0, 0, 0]);

const data = {'1m': [10, 10, 10, 10, 10, 90, 90, 90, 10, 10, 10], '3m': slow, '6m': fast};
const sessions = {'1m': 21, '3m': 63, '6m': 126};
const make = (mode, start = 0, signals = true, fields = ['1m', '3m']) =>
  context.buildRsMomentumDatasets(data, {}, fields.map(field => ({field, sessions: sessions[field]})), mode, signals, start, 1);
const avg = make('sma5');
const raw = make('raw');
assert.deepEqual(Array.from(avg[0].data), [null, null, null, null, null, 10, 26, 42, 58, 58, 58, 42, null]);
const three = make('sma5', 0, true, ['1m', '3m', '6m']);
assert.equal(three.length, 3);
assert.deepEqual(Array.from(three[2].data).slice(-5), [null, null, null, null, null]);
assert.deepEqual(Array.from(raw[0].data), [null, ...data['1m'], null]);
const marker = (sets, i) => Array.from(sets[i].data).findIndex(Number.isFinite) - 1;
assert.deepEqual([marker(avg, 2), marker(avg, 3)], [7, 10]);
assert.deepEqual([marker(raw, 2), marker(raw, 3)], [5, 8]);
assert.equal(marker(make('sma5', 7), 2), 0, 'A crossover at the start of the range must survive slicing');
assert.equal(make('raw', 0, false).length, 2);
assert.equal(make('raw', 0, true, ['6m']).length, 1);
const reversed = make('raw', 0, true, ['6m', '1m']);
assert.equal(reversed[2].pairLabel, '1M × 6M');
assert.equal(marker(reversed, 2), 5);
assert.ok(reversed[3].data.every(value => value === null), 'A gap must not create a dead cross');
const alternate = make('raw', 0, true, ['6m', '3m']);
assert.deepEqual([marker(alternate, 2), marker(alternate, 3)], [6, 3]);
console.log('RS Momentum: ties, gaps, 5-day averages, raw values, range and signal visibility passed.');
