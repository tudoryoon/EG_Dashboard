const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'dashboard.js'), 'utf8');
const start = source.indexOf('function renderStudyCdsOverview(');
const end = source.indexOf('\nfunction ', start + 1);
const tickers = ['GOOGL', 'MSFT', 'NVDA', 'META', 'ORCL', 'AMZN', 'SPCX'];
const items = Object.fromEntries(tickers.map((ticker, i) => [ticker.toLowerCase(), {
  ticker, name: ticker, latest: {bps: i === 6 ? null : 50 + i, staleDays: i === 6 ? null : 0},
}]));
const rootElement = {classList: {remove() {}}, innerHTML: '', querySelectorAll: () => [], querySelector: () => ({})};
const charts = [];
const context = vm.createContext({
  studyCdsData: {items, dates: ['2026-10-23'], ranges: [{key: '1y', label: '1Y'}]},
  state: {studyCdsRange: '1y', studyCdsCompanySelection: tickers, studyCdsIndexSelection: ['nasdaq100']},
  usOverviewRoot: rootElement, companyGrid: {classList: {add() {}}, innerHTML: ''},
  escapeHtml: value => String(value), formatStudyCdsBps: value => value == null ? '-' : `${value}bp`,
  getStudyCdsFreshness: () => ({className: '', label: ''}), formatStudyCdsObservationDate: value => value || '-',
  renderStudyCrwvBondSection: () => '<div>bond panel</div>', bindStudyCrwvBondControls() {},
  createStudyCrwvBondChart() {}, createStudyCdsChart: (_, item) => charts.push(item.ticker),
  createStudyCdsComparisonChart: (_, selected) => charts.push(selected.map(item => item.ticker)),
});
vm.runInContext(source.slice(start, end), context);
context.renderStudyCdsOverview();
assert.match(source, /studyCdsIndexSelection: \["nasdaq100"\]/);
assert.deepEqual(Array.from(rootElement.innerHTML.matchAll(/data-study-cds-index="([^"]+)"\s+aria-pressed="([^"]+)"/g),
  match => match.slice(1)), [['nasdaq100', 'true'], ['sox', 'false']]);
assert.ok(rootElement.innerHTML.includes('Index & 7-Company CDS Comparison'));
assert.ok(rootElement.innerHTML.includes('data-study-cds-company="SPCX"'));
assert.ok(rootElement.innerHTML.includes('data-study-cds-chart="SPCX"'));
assert.ok(rootElement.innerHTML.includes('6개사 중앙값'));
assert.ok(rootElement.innerHTML.includes('GOOGL 50bp'));
assert.ok(charts[0].includes('SPCX') && charts.includes('SPCX'));
items.spcx.latest.bps = 265;
context.renderStudyCdsOverview();
assert.ok(rootElement.innerHTML.includes('7개사 중앙값'));
assert.ok(rootElement.innerHTML.includes('SPCX 265bp'));
const sbg = items.sbg = {
  ticker: 'SBG', currency: 'JPY', name: 'SoftBank Group', asOf: '2026-10-24',
  dates: ['2026-10-22', '2026-10-23'], values: [525, 525], observedBps: [525, null],
  trades: [[{kind: 'estimated', notionalJpy: 250000000, spreadBps: 525}], []],
  latest: {bps: 525, observedDate: '2026-10-22', directTrades1y: 0, allTrades1y: 1}
};
const initialCompanies = source.match(/^  studyCdsCompanySelection: (.+),$/m)[1];
context.state.studyCdsCompanySelection = vm.runInContext(initialCompanies, context);
const comparisonIndex = charts.length;
context.renderStudyCdsOverview();
assert.ok(rootElement.innerHTML.includes('data-study-cds-chart="SBG"'));
assert.match(rootElement.innerHTML, /data-study-cds-company="SBG"\s+aria-pressed="true"/);
assert.ok(charts[comparisonIndex].includes('SBG'));
assert.ok(rootElement.innerHTML.includes('최근 추정치'));
assert.ok(rootElement.innerHTML.includes('USD 7개사 중앙값'));
assert.ok(rootElement.innerHTML.includes('SPCX 265bp'));
for (const name of ['formatStudyCdsBps', 'getStudyCdsFreshness', 'getStudyCdsPayload', 'getStudyCdsTickSet', 'createStudyCdsChart', 'createStudyCdsComparisonChart']) {
  const offset = source.indexOf(`function ${name}(`);
  vm.runInContext(source.slice(offset, source.indexOf('\nfunction ', offset + 1)), context);
}
assert.equal(context.formatStudyCdsBps(null), '-');
assert.equal(context.getStudyCdsFreshness({staleDays: null}).label, '관측 없음');
context.charts = [];
context.Chart = function(_, config) { this.config = config; };
context.getMacroTickIndexes = () => [0, 1, 22, 43];
assert.deepEqual([...context.getStudyCdsTickSet(Array(63), '3m', 640)], [1, 22, 43]);
context.getMacroTickIndexes = () => [];
context.getStudyCdsIndexPayload = () => null;
context.studyCdsData.dates = ['2026-10-21', '2026-10-22', '2026-10-23'];
const sample = {...items.spcx, values: [null, 250, 250], observedBps: [null, 250, null]};
context.createStudyCdsChart({}, sample, '1y');
const single = context.charts[0].config;
assert.equal(JSON.stringify(single.data.datasets[0].pointRadius), '[0,2.8,0]');
assert.ok(single.options.plugins.tooltip.callbacks.label({dataIndex: 2, parsed: {y: 250}}).includes('이월'));
assert.ok(single.options.plugins.tooltip.callbacks.label({dataIndex: 1, parsed: {y: 250}}).includes('일별 중앙값'));
assert.equal(JSON.stringify(single.data.datasets[0].segment.borderDash({p1DataIndex: 2})), '[5,4]');
context.createStudyCdsComparisonChart({}, [sample], '1y', []);
const combo = context.charts[1].config;
assert.equal(JSON.stringify(combo.data.datasets[0].data), '[null,250,250]');
assert.equal(JSON.stringify(combo.data.datasets[0].pointRadius), '[0,2.1,0]');
assert.ok(combo.options.plugins.tooltip.callbacks.label({dataIndex: 2, parsed: {y: 250}, dataset: combo.data.datasets[0]}).includes('이월'));
context.createStudyCdsChart({}, sbg, '1y');
const tip = context.charts[2].config.options.plugins.tooltip.callbacks;
assert.match(tip.afterLabel({dataIndex: 0})[0], /선급금 환산.*¥250,000,000/);
context.createStudyCdsComparisonChart({}, [sample, sbg], '1y', []);
const aligned = context.charts[3].config.data.datasets[1];
assert.equal(JSON.stringify(aligned.data), '[null,525,525]');
assert.match(aligned.label, /JPY 추정/);
const defaults = [];
context.getStudyCdsIndexPayload = key => { defaults.push(key); return null; };
context.createStudyCdsComparisonChart({}, [sample], '1y');
assert.deepEqual(defaults, ['nasdaq100']);
console.log('CDS company selection and summary tests passed');
