const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'dashboard.js'), 'utf8');
const section = (start, end) => source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start)));
const context = vm.createContext({});
vm.runInContext(section('function calculateSmaSeries(', 'function calculateAtrPercentSeries('), context);
const sma = (values, period) => Array.from(context.calculateSmaSeries(values, period));
assert.deepEqual(sma([1, 2, 9, 4, 5], 3), [null, null, 4, 5, 6]);
assert.deepEqual(sma([null, null, 3, 6, 12], 3), [null, null, null, null, 7]);
assert.deepEqual(sma([1, 2, null, 4, 5, 6], 3), [null, null, null, null, null, 5]);
assert.deepEqual(sma([1, NaN, Infinity, 4], 1), [1, null, null, 4]);
assert.deepEqual(sma([1, 2], 3), [null, null]);
assert.deepEqual(sma([1, 2], 0), []);
assert.deepEqual(sma(null, 20), []);

const defaults = vm.runInNewContext(`(${source.match(/rsChartSeries: (\{[^}]+\})/)[1]})`);
assert.deepEqual(Object.keys(defaults).filter(key => defaults[key]), ['rs', 'sma20', 'sma50', 'sma200']);
assert.match(source, /marketTrendSmas: \[20, 50, 200\]/);
assert.match(source, /rsChartSeries: \{ rs: true, sma10: false, sma20: true, sma50: true, sma100: false, sma200: true \}/);
const options = section('const MARKET_RS_CHART_SERIES =', 'const MARKET_RS_PRICE_CHART_TYPES');
assert.ok(!options.includes('EMA'));
vm.runInContext(source.match(/const PRICE_SMA_COLORS = [^;]+;/)[0], context);
vm.runInContext(section('const RS_RATING_COLOR =', 'const MARKET_RS_CANDLESTICK_PLUGIN'), context);
const overlays = vm.runInContext('MARKET_RS_CHART_SERIES', context);
assert.deepEqual(Array.from(overlays, s => s.period).filter(Boolean), [10, 20, 50, 100, 200]);
const periods = vm.runInContext('MARKET_RS_PERIOD_SERIES', context);
assert.deepEqual(Array.from(periods, s => s.sessions), [5, 10, 21, 63, 126, 252]);
assert.equal(new Set([...overlays, ...periods].map(s => s.color)).size, overlays.length + periods.length);
context.state = {rsChartSeries: {...defaults}};
context.marketRsData = {};
vm.runInContext(section('function marketRsPricePeriods(', 'function renderMarketRsChartPanels('), context);
assert(periods.every(s => !context.isMarketRsChartSeriesVisible(s.key)));
context.state.tab = 'Screening';
context.state.rsChartSeries.rs1m = true;
const controls = context.renderMarketRsChartControls({});
assert.equal(context.marketRsPricePeriods().length, 0);
assert.doesNotMatch(controls, /market-rs-period-row/);
assert.match(controls, /data-rs-chart-series="rs"/);
assert.match(controls, /data-rs-chart-series="sma200"/);
assert.equal(context.renderRsMomentumPanel().match(/data-momentum-period=/g).length, 6);
context.state.tab = 'DailyBriefing';
assert.equal(context.marketRsPricePeriods().length, 6);
assert.match(context.renderMarketRsChartControls({}), /data-rs-chart-series="rs1m"/);
const datesForRank = ["01","02","03","04","05","06","07","08","09","10","11","12"];
const rankData = {historyDates: datesForRank, updatedAt:"12", rows: [], histories: {}};
for (const [ticker, price] of Object.entries({A:110,B:110,C:90,D:120,INDEX:150})) {
  rankData.rows.push({ticker, isIndex:ticker==="INDEX", rsPeriods:{"1w":27}});
  rankData.histories[ticker] = {price:[100,100,100,100,100,price,null,price,price,price,price,price]};
}
const ranks = row => context.marketRsPeriodHistory(rankData, row, periods[0]);
const scores = ranks(rankData.rows[0]);
assert.equal(scores, ranks(rankData.rows[0]));
assert(scores.slice(0,5).every(x => x === null));
assert.deepEqual(rankData.rows.map(row=>ranks(row)[5]), [50,50,1,99,99]);
assert.equal(scores[6], null);
assert.equal(scores[11], 27); // Published adjusted-close rank supersedes reconstructed prices.
// Simulate lazy loading after the first chart render. Each period has a different base day.
const warmPrices = {A: Array(252).fill(null), B: Array(252).fill(100), D: Array(252).fill(200)};
for (const [i, period] of periods.entries()) warmPrices.A[252 - period.sessions] = i % 2 ? 150 : 50;
rankData.periodWarmup = {dates: Array(252), prices: warmPrices};
assert.deepEqual(Array.from(periods, period => context.marketRsPeriodHistory(rankData, rankData.rows[0], period)[0]),
  [99, 50, 99, 50, 99, 50]);
assert.equal(ranks(rankData.rows[2])[0], null, 'Do not invent pre-listing prices');
assert.equal(ranks(rankData.rows[0])[1], null);
assert.deepEqual(ranks(rankData.rows[0]).slice(5), scores.slice(5));
vm.runInContext(section('function marketRsSmaWindow(', 'function createMarketRsChart('), context);
const priorCloses = Array.from({length: 252}, (_, i) => i + 1);
const currentCloses = Array.from({length: 260}, (_, i) => i + 253);
for (const period of [10, 20, 50, 100, 200]) {
  const withPrior = start => Array.from(context.marketRsSmaWindow(currentCloses, priorCloses, period, start));
  const expected = currentCloses.map(price => price - (period - 1) / 2);
  assert.deepEqual(withPrior(0), expected);
  assert.deepEqual(withPrior(period - 2), expected.slice(period - 2));
  assert.deepEqual(withPrior(period - 1), expected.slice(period - 1));
  assert.deepEqual(Array.from(context.marketRsSmaWindow(currentCloses, undefined, period, 0)), sma(currentCloses, period));
  const listing = Array.from(context.marketRsSmaWindow(currentCloses, [null, ...priorCloses.slice(2 - period)], period, 0));
  assert.equal(listing[0], null);
  assert.equal(listing[1], expected[1]);
}
const rsChart = section('function createMarketRsChart(', 'function createMarketRsVolumeChart(');
assert.ok(rsChart.includes('marketRsSmaWindow('));
assert.ok(!rsChart.includes('calculateEmaSeries'));
assert.ok(rsChart.includes('borderDash: []'), 'SMA overlays use solid lines');
assert.ok(!rsChart.includes('borderDash: [5, 5]'));
const indexChart = section('function createMarketTrendChart(', 'function createMarketTrendRiskChart(');
assert.ok(indexChart.includes('payload.smaReferenceSeries'));
assert.ok(!indexChart.includes('emaReferenceSeries'));

const prices = Array.from({length: 260}, (_, index) => 100 + index * index / 100);
const dates = prices.map((_, index) => new Date(Date.UTC(2025, 0, 1 + index)).toISOString().slice(0, 10));
const item = {label: 'Test', isIndex: true, closeOnly: true, dates, values: prices};
Object.assign(context, {
  state: {marketTrendChartType: 'line', marketTrendSmas: [20, 50, 200], marketTrendIndex: 'test', marketTrendRange: '1m'},
  marketPriceData: {startDate: dates[0], items: {test: item}},
  MARKET_PRICE_SMA_OPTIONS: [20, 50, 100, 200],
  shiftDateByRange: (_, range) => range === '1m' ? dates.at(-20) : dates[0],
  calculateDrawdownPercentSeries: values => values.map(() => null),
  calculateRollingDrawdownPercentSeries: values => values.map(() => null),
  calculateAtrDrawdownMultipleSeries: values => values,
});
vm.runInContext(section('function getMarketTrendDayChange(', 'function formatMarketTrendGap('), context);
vm.runInContext(section('function buildMarketTrendGapSummary(', 'function buildMarketTrendRiskSummary('), context);
const short = context.buildMarketTrendChartPayload('1m', 'test');
const full = context.buildMarketTrendChartPayload('max', 'test');
assert.equal(short.labels.length, 20);
assert.deepEqual(Array.from(short.datasets, dataset => dataset.label), ['Test · Line', 'SMA 20', 'SMA 50', 'SMA 200']);
for (const period of [20, 50, 100, 200]) {
  const expected = Number((prices.slice(-period).reduce((sum, value) => sum + value, 0) / period).toFixed(4));
  assert.equal(short.smaReferenceSeries[period].at(-1), expected);
  assert.equal(short.smaReferenceSeries[period].at(-1), full.smaReferenceSeries[period].at(-1));
  assert.equal(short.smaReferenceSeries[period][0], full.smaReferenceSeries[period].at(-20));
}
context.state.marketTrendSmas = [100];
assert.equal(context.buildMarketTrendChartPayload('1m', 'test').datasets[1].label, 'SMA 100');
item.values = prices.slice(0, 25);
item.dates = dates.slice(0, 25);
context.state.marketTrendRange = 'max';
const summary = Array.from(context.buildMarketTrendGapSummary());
assert.ok(Number.isFinite(summary[0].gap));
assert.equal(summary.find(value => value.period === 200).smaValue, null);
assert.equal(summary.find(value => value.period === 200).gap, null);
assert.ok(source.includes('const ema50 = calculateEmaSeries(values, 50).at(-1);'));
assert.ok(source.includes('const extensionMarkup = ["ema21", "sma50"]'));
console.log('SMA charts: rolling arithmetic, warmup/null handling, defaults, full-history range invariance, gaps and scoped EMA preservation passed.');
