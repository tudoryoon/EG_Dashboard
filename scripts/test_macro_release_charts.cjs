const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'dashboard.js'), 'utf8');
const context = vm.createContext({ window: {}, console });
vm.runInContext(code.slice(code.indexOf('const YIELD_PAIRS ='), code.indexOf('const YIELD_CURVE_WINDOWS =')), context);
vm.runInContext(fs.readFileSync(path.join(root, 'data/macro-indicators-data.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'data/market-macro-data.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'data/market-price-data.js'), 'utf8'), context);
vm.runInContext(`const macroIndicatorsData = window.macroIndicatorsData;
const marketMacroData = window.marketMacroData;
const marketPriceData = window.marketPriceData;
const TOTAL_DASHBOARD_COLOR_BY_KEY = {};
const yearColors = ['black'];
const state = { macroDashboardSelection: [], totalDashboardSelection: [] };
function toDateKey(date) { return date; }`, context);
for (const name of ['shiftDateByRange', 'getMacroDerivedValues', 'getMacroDashboardSeriesByKey', 'alignPublishedMacroSeries',
  'macroValueBefore', 'macroReleaseTooltip', 'buildMacroIndicatorDashboardItem', 'mergeSeriesPreferRecent',
  'scaleSeriesValues', 'getMacroDashboardItems', 'getYieldCurveRows', 'getTotalDashboardSeriesItems',
  'getTotalDashboardSelectedItems', 'buildMacroDashboardChartPayload', 'buildTotalDashboardPayload']) {
  const start = code.indexOf(`function ${name}(`);
  assert.ok(start >= 0, name);
  const end = code.indexOf('\nfunction ', start + 1);
  vm.runInContext(code.slice(start, end < 0 ? undefined : end), context);
}
const run = (expression) => vm.runInContext(expression, context);
const cpi = run(`buildMacroIndicatorDashboardItem({key:'indicator:headline_cpi_yoy', label:'CPI', seriesKey:'headline_cpi', kind:'yoy'})`);
const latestCpiMonth = run(`macroIndicatorsData.indicators.find(i => i.key === 'cpi').series.find(s => s.key === 'headline_cpi').dates.at(-1)`);
const latestCpiRelease = run(`macroIndicatorsData.releaseCalendar.groups.cpi[${JSON.stringify(latestCpiMonth)}].releaseDate`);
assert.equal(cpi.dates.at(-1), latestCpiRelease);
assert.equal(cpi.releasePoints.at(-1).reference, latestCpiMonth);
const julyReleaseIndex = cpi.releasePoints.findIndex(point => point.reference === '2026-07');
assert.ok(julyReleaseIndex > 0);
assert.equal(cpi.dates[julyReleaseIndex], '2026-08-12');
assert.ok(!cpi.dates.includes('2026-07-01'));
assert.equal(run(`getMacroDerivedValues({dates:['2025-01','2026-01'], values:[100,110], yoyValues:[null,null]}, 'yoy')[1]`), 10);
assert.equal(run(`alignPublishedMacroSeries({dates:['1900-01'],values:[1]},'cpi').dates.length`), 0);
assert.equal(run(`alignPublishedMacroSeries({dates:['2026-07'],values:[null]},'cpi').dates.length`), 0);
const inflationStarts = {
  'indicator:headline_cpi_yoy': '1957-01-01',
  'indicator:core_cpi_yoy': '1958-01-01',
  'indicator:headline_pce_yoy': '1960-01-01',
  'indicator:core_pce_yoy': '1960-01-01',
};
for (const [key, start] of Object.entries(inflationStarts)) {
  const restored = run(`getTotalDashboardSeriesItems().find(item => item.key === ${JSON.stringify(key)})`);
  assert.equal(restored.dates[0], start, key);
  assert.ok(restored.dates.length > 790, `${key}: preserve stored long history`);
  assert.equal(restored.releasePoints[0].dateBasis, 'reference-month');
  assert.equal(restored.releasePoints.at(-1).dateBasis, undefined, 'Recent points retain verified publication dates');
  assert.match(run(`macroReleaseTooltip(${JSON.stringify(restored)}, ${JSON.stringify(start)})`), /대상월 기준\(발표일 미확인\)/);
  assert.match(run(`macroReleaseTooltip(${JSON.stringify(restored)}, ${JSON.stringify(restored.dates.at(-1))})`), /발표 \d{4}-\d{2}-\d{2} \(미국\)/);
  run(`state.totalDashboardSelection = [${JSON.stringify(key)}];`);
  const full = run(`buildTotalDashboardPayload('max')`);
  assert.equal(full.labels[0], start, 'Max must not clip inflation history at the market macro 1965 start');
  assert.ok(full.datasets[0].data.every(Number.isFinite));
}
assert.equal(run(`getMacroDashboardItems().find(item => item.key === 'indicator:headline_cpi_yoy').dates[0]`), '1994-02-17', 'Macro Dashboard uses the verified historical releases too');
const historyBoundary = run(`alignPublishedMacroSeries({dates:['1900-01','2016-01','2099-01'],values:[1,2,3]},'cpi',true)`);
assert.equal(historyBoundary.dates.length, 2, 'No reference-month fallback for unverified recent/future publication dates');
assert.equal(historyBoundary.dates[0], '1900-01-01');
assert.equal(historyBoundary.dates[1], '2016-02-19');
assert.equal(run(`alignPublishedMacroSeries({dates:['2015-11'],values:[null]},'cpi',true).dates.length`), 0);
assert.equal(run(`alignPublishedMacroSeries({dates:['1900-01'],values:[1]},'gdp',true).dates.length`), 0, 'Historical fallback is inflation-only');
assert.equal(run(`alignPublishedMacroSeries({dates:['1900-01'],values:[1]},'missing-calendar',true).dates.length`), 0, 'Unknown calendar has no reliable boundary');
for (const [group, reference, released, before] of [
  ['cpi', '1998-01', '1998-02-24', '1998-02-23'],
  ['pce', '1999-01', '1999-03-01', '1999-02-26'],
]) {
  for (const prefix of ['headline', 'core']) {
    const key = `indicator:${prefix}_${group}_yoy`;
    const item = run(`getTotalDashboardSeriesItems().find(item => item.key === ${JSON.stringify(key)})`);
    const point = item.releasePoints.findIndex(entry => entry.reference === reference);
    assert.ok(point > 0);
    assert.equal(item.dates[point], released);
    assert.equal(item.releasePoints[point].dateBasis, undefined, 'Historical dates are verified, not reference-month fallbacks');
    run(`state.totalDashboardSelection = ['market:sp500', ${JSON.stringify(key)}];
      state.totalDashboardCustomStart = ${JSON.stringify(before)};
      state.totalDashboardCustomEnd = ${JSON.stringify(released)};`);
    const payload = run(`buildTotalDashboardPayload('max')`);
    const values = payload.datasets.find(dataset => dataset.key === key).data;
    assert.equal(values[payload.labels.indexOf(before)], item.values[point - 1], 'Carry the preceding release before the historical announcement');
    assert.equal(values[payload.labels.indexOf(released)], item.values[point], 'Apply the new observation on its historical release date');
  }
}
for (const group of ['cpi', 'pce']) {
  const calendar = run(`macroIndicatorsData.releaseCalendar.groups[${JSON.stringify(group)}]`);
  for (let year = 1998; year <= 2015; year++) for (let month = 1; month <= 12; month++) {
    const reference = `${year}-${String(month).padStart(2, '0')}`;
    assert.ok(calendar[reference]?.releaseDate, `${group} ${reference}: complete historical calendar`);
    assert.ok(calendar[reference].releaseDate.slice(0, 7) > reference);
  }
}
run(`state.macroDashboardSelection = ['market:sp500','indicator:headline_cpi_yoy'];
state.totalDashboardSelection = ['market:sp500','indicator:headline_cpi_yoy'];
state.macroDashboardCustomStart = state.totalDashboardCustomStart = '2026-08-03';
state.macroDashboardCustomEnd = state.totalDashboardCustomEnd = '2026-08-14';`);
const macro = run(`buildMacroDashboardChartPayload('1m')`);
const total = run(`buildTotalDashboardPayload('1m')`);
const a = macro.datasets.find(d => d.label === 'CPI YoY');
const b = total.datasets.find(d => d.label === 'CPI YoY');
assert.equal(a.stepped, 'before');
assert.equal(b.stepped, 'before');
assert.ok(Number.isFinite(a.data[0]), 'Carry previous publication into a mid-month range');
for (const date of ['2026-08-03','2026-08-11','2026-08-12','2026-08-13']) {
  assert.equal(a.data[macro.labels.indexOf(date)], b.data[total.labels.indexOf(date)], date);
}
const last = cpi.values[julyReleaseIndex], previous = cpi.values[julyReleaseIndex - 1];
assert.equal(a.data[macro.labels.indexOf('2026-08-11')], previous);
assert.equal(a.data[macro.labels.indexOf('2026-08-12')], last);
const augustReleaseIndex = cpi.releasePoints.findIndex(point => point.reference === '2026-08');
assert.ok(augustReleaseIndex > 0);
assert.equal(cpi.dates[augustReleaseIndex], '2026-09-11');
run(`state.macroDashboardCustomStart = state.totalDashboardCustomStart = '2026-09-10';
state.macroDashboardCustomEnd = state.totalDashboardCustomEnd = '2026-09-14';`);
for (const payload of [run(`buildMacroDashboardChartPayload('1m')`), run(`buildTotalDashboardPayload('1m')`)]) {
  const values = payload.datasets.find(d => d.label === 'CPI YoY').data;
  assert.equal(values[payload.labels.indexOf('2026-09-10')], cpi.values[augustReleaseIndex - 1]);
  assert.equal(values[payload.labels.indexOf('2026-09-11')], cpi.values[augustReleaseIndex]);
}
run(`macroIndicatorsData.releaseCalendar.groups.test = {
 '2026-01':{releaseDate:'2026-03-01'}, '2026-02':{releaseDate:'2026-03-01'}}`);
assert.equal(run(`alignPublishedMacroSeries({dates:['2026-01','2026-02'],values:[1,2]}, 'test').values[0]`), 2);

const gdpYoy = run(`getMacroDashboardItems().find(item => item.key === 'gdp:real_gdp_yoy')`);
const totalGdpYoy = run(`getTotalDashboardSeriesItems().find(item => item.key === 'macro:gdp:real_gdp_yoy')`);
assert.ok(gdpYoy && totalGdpYoy, 'GDP YoY must be selectable in both dashboards');
assert.equal(gdpYoy.normalize, false);
assert.equal(gdpYoy.axis, 'percent');
assert.equal(totalGdpYoy.isRate, true);
assert.deepEqual(gdpYoy.dates, totalGdpYoy.dates);
assert.deepEqual(gdpYoy.values, totalGdpYoy.values);
assert.ok(run(`marketMacroData.panels.gdp.series.real_gdp_yoy.dates.length >= 180`));
assert.equal(run(`marketMacroData.panels.gdp.series.real_gdp_yoy.dates[0]`), '1981-01-01');
assert.ok(run(`getMacroDashboardItems().some(item => item.key === 'gdp:real_gdp_annualized')`));
assert.ok(run(`getTotalDashboardSeriesItems().some(item => item.key === 'macro:gdp:real_gdp_annualized')`));
const q2 = gdpYoy.releasePoints.findIndex(point => point.reference === '2026-04');
assert.ok(q2 > 0);
assert.equal(gdpYoy.dates[q2], '2026-07-30');
const nominal = run(`getMacroDashboardItems().find(item => item.key === 'gdp:nominal_gdp_yoy')`);
const totalNominal = run(`getTotalDashboardSeriesItems().find(item => item.key === 'macro:gdp:nominal_gdp_yoy')`);
assert.equal(nominal.axis, 'percent');
assert.equal(totalNominal.isRate, true);
assert.deepEqual(totalNominal.dates, nominal.dates);
assert.deepEqual(totalNominal.values, nominal.values);
assert.equal(nominal.dates[nominal.releasePoints.findIndex(point => point.reference === '2026-04')], '2026-07-30');
assert.equal(run(`alignPublishedMacroSeries({dates:['1900-01-01'],values:[2]}, 'gdp').dates.length`), 0);
run(`state.macroDashboardSelection = ['market:sp500','gdp:real_gdp_yoy'];
state.totalDashboardSelection = ['market:sp500','macro:gdp:real_gdp_yoy'];
state.macroDashboardCustomStart = state.totalDashboardCustomStart = '2026-07-29';
state.macroDashboardCustomEnd = state.totalDashboardCustomEnd = '2026-08-03';`);
for (const [payload, axis] of [
  [run(`buildMacroDashboardChartPayload('1m')`), 'yPercent'],
  [run(`buildTotalDashboardPayload('1m')`), 'yYield'],
]) {
  const dataset = payload.datasets.find(d => d.label === 'Real GDP YoY');
  assert.equal(dataset.yAxisID, axis);
  assert.equal(dataset.stepped, 'before');
  assert.equal(dataset.data[payload.labels.indexOf('2026-07-29')], gdpYoy.values[q2 - 1]);
  assert.equal(dataset.data[payload.labels.indexOf('2026-07-30')], gdpYoy.values[q2]);
  assert.equal(dataset.data[payload.labels.indexOf('2026-08-03')], gdpYoy.values[q2]);
}
console.log('Macro release charts: date alignment, no look-ahead date shift, carry-in, nulls, same-day releases, and both dashboards PASS');
