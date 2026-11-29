const assert = require("node:assert/strict");
const path = require("node:path");
const {chromium} = require(process.env.PLAYWRIGHT_PATH || "playwright");

(async () => {
  const browser = await chromium.launch({channel: "chrome"});
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    const base = "http://dashboard.test/";
    const root = path.resolve(__dirname, "..");
    await page.route(base + "**", async route => {
      const name = decodeURIComponent(new URL(route.request().url()).pathname.slice(1)) || "index.html";
      const file = path.resolve(root, name);
      if (!file.startsWith(root + path.sep)) return route.abort();
      await route.fulfill({path:file}).catch(() => route.abort());
    });
    await page.goto(base + "#/screening/rs-small-cap", {waitUntil:"domcontentloaded"});
    await page.locator('[data-rs-small-cap="50"]').waitFor();
    async function benchmark(){
      const timings = await page.evaluate(() => ["sp500","all","sp500","all","sp500","all"].map(key => {
        const start = performance.now();
        document.querySelector('[data-rs-universe="'+key+'"]').click();
        void document.body.offsetHeight;
        return Math.round(performance.now()-start);
      }));
      console.log("Universe switches (ms)",timings,"ticker nodes",await page.locator("[data-rs-ticker]").count());
    }
    const floor = page.locator("[data-rs-floor]");
    assert.ok(await floor.isChecked());
    assert.equal(await page.locator("[data-rs-period-briefing-only],[data-rs-new-high-briefing-only]").count(),0);
    if(process.env.RS_BENCHMARK) {
      await floor.uncheck();
      await benchmark();
      await floor.check();
    }
    assert.equal(await page.locator('[data-rs-small-cap="50"]').getAttribute("aria-pressed"), "true");
    for (const limit of [50, 1, 10, 20]) {
      await page.locator('[data-rs-small-cap="' + limit + '"]').click();
      const actual = await page.evaluate(limit => {
        const expected = marketRsData.rows.filter(r => r.marketCap > 0 && r.marketCap < limit * 1e9 && (limit === 1 || r.marketCap >= 1e9));
        const tickers = new Set(expected.map(r => r.ticker));
        return {expected:expected.length, actual:getVisibleMarketRsRows().length,
          all:state.rsBriefingSector === "all" && state.rsUniverse === "all",
          selected:tickers.has(state.rsSelectedTicker),
          eligible:document.querySelector(".market-rs-period-eligible").textContent,
          bad:Array.from(document.querySelectorAll("[data-rs-ticker]")).some(b => !tickers.has(b.dataset.rsTicker))};
      },limit);
      assert.ok(actual.expected > 0 && actual.all && actual.selected && !actual.bad);
      assert.equal(actual.actual,actual.expected);
      assert.equal(actual.eligible,actual.expected + " eligible");
      assert.equal(await floor.isDisabled(),limit===1);
      console.log("Under $" + limit + "B:", actual.actual);
    }
    const list = page.locator('[data-rs-page="1w"]');
    const initial = await list.locator("button").count();
    assert.equal(initial,40);
    await list.evaluate(el => el.scrollTop = el.scrollHeight);
    await list.locator("button").nth(initial).waitFor();
    const more = list.locator("button").nth(initial+2);
    const ticker = await more.getAttribute("data-rs-ticker");
    await more.click();
    assert.equal(await page.evaluate(()=>state.rsSelectedTicker),ticker);
    assert.ok(await list.locator("button").count() > initial);
    const table = page.locator('[data-rs-page="table"] tr');
    assert.equal(await table.count(),80);
    await page.locator(".market-rs-table-wrap").evaluate(el=>el.scrollTop=el.scrollHeight);
    await table.nth(80).waitFor();
    await floor.uncheck();
    assert.equal(await page.evaluate(()=>getVisibleMarketRsRows().length),await page.evaluate(()=>marketRsData.rows.filter(r=>r.marketCap>0 && r.marketCap<20e9).length));
    const subtabs = page.locator(".subtab-switch");
    assert.deepEqual(await subtabs.locator("button").allTextContents().then(labels => labels.slice(labels.indexOf("RS"),labels.indexOf("RS")+2)), ["RS","RS 스몰캡"]);
    await subtabs.locator("button").filter({hasText:/^RS$/}).click({timeout:5000});
    assert.equal(await page.locator("[data-rs-small-cap]").count(),0);
    assert.equal(await page.locator("[data-rs-period-briefing-only],[data-rs-new-high-briefing-only]").count(),2);
    assert.equal(await page.evaluate(() => state.rsBriefingSector),"briefingAll");
    await subtabs.locator("button").filter({hasText:/^RS 스몰캡$/}).click({timeout:5000});
    assert.equal(await page.locator('[data-rs-small-cap="20"]').getAttribute("aria-pressed"),"true");
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(e => {console.error(e);process.exitCode=1;});
