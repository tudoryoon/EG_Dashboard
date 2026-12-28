const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {DataNotReady, validateModel, readManifest, existingReport, exportReport} = require('./export.cjs');
const build = () => ({briefingDate: '2026-09-11', rsDate: '2026-09-11', missing: 0,
  indices: Array.from({length: 6}, () => ({asOf: '2026-09-11', price: 100})),
  sectors: [{label: 'Example', week: 2, month: 3}],
  rows: Array.from({length: 10}, (_, i) => ({ticker: `TEST${i}`, marketCap: 20e9, week: i, month: 10 - i}))});

test('weekly validation accepts matching Friday data', () => {
  assert.equal(validateModel(build(), {sessionDate: '2026-09-11'}).week.length, 10);
});
test('pending closes are retryable, invalid revisions are not', async () => {
  const session = {sessionDate: '2026-09-11'};
  assert.throws(() => validateModel({...build(), rsDate: '2026-09-10'}, session), DataNotReady);
  assert.throws(() => validateModel(build(), {sessionDate: '2026-09-18'}), DataNotReady);
  await assert.rejects(exportReport({session, revision: 'main'}), /full source commit/);
});
test('a duplicate dispatch verifies the published issue even after market data moves on', async () => {
  const directory = path.resolve(__dirname, '../../study/briefing-report/archive');
  const session = {sessionDate: '2026-09-11'};
  assert.ok(readManifest(directory).reports.some(row => row.date === session.sessionDate));
  const result = await exportReport({directory, session});
  assert.deepEqual(result, {changed: false, date: session.sessionDate});
});
test('stale, mixed, missing, and invalid index data fail closed', () => {
  assert.throws(() => validateModel(build(), {sessionDate: '2026-09-18'}), /stale/);
  assert.throws(() => validateModel({...build(), rsDate: '2026-09-10'}, null, true), /Mixed/);
  assert.throws(() => validateModel({...build(), missing: 1}, null, true), /lack current/);
  const broken = build(); broken.indices[0].asOf = '2026-09-10';
  assert.throws(() => validateModel(broken, null, true), /Index dates/);
});
test('sample mode never bypasses consistency checks', () => {
  assert.equal(validateModel(build(), null, true).month.length, 10);
  const broken = build(); broken.sectors[0].month = null;
  assert.throws(() => validateModel(broken, null, true), /Sector/);
});
test('a newly listed sector may lack returns, but a real gap still fails', () => {
  const model = build();
  model.sectors = Array.from({length: 20}, (_, i) => ({label: `S${i}`, week: 1, month: 2, quarter: 3}));
  Object.assign(model.sectors[0], {month: null, quarter: null});
  assert.equal(validateModel(model, null, true).week.length, 10);
  model.sectors[0].quarter = 5;
  assert.throws(() => validateModel(model, null, true), /Sector.*S0/);
  model.sectors.slice(0, 3).forEach(row => Object.assign(row, {month: null, quarter: null}));
  assert.throws(() => validateModel(model, null, true), /Sector/);
});
test('archive manifests reject unsafe dates and incomplete files', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eg-archive-test-'));
  try {
    assert.deepEqual(readManifest(dir), {version: 1, reports: []});
    assert.equal(existingReport(dir, {reports: []}, '2026-09-11'), null);
    assert.throws(() => existingReport(dir, {reports: [{date: '2026-09-11'}]}, '2026-09-11'), /integrity/);
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify({version: 1, reports: [{date: '../unsafe'}]}));
    assert.throws(() => readManifest(dir), /Invalid archive/);
  } finally {
    fs.unlinkSync(path.join(dir, 'index.json'));
    fs.rmdirSync(dir);
  }
});
