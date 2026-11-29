// Run against a local dashboard server or the deployed Pages URL.
const {chromium} = require(process.env.PLAYWRIGHT_PATH || "playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const url = process.argv[2] || "http://dashboard.test/#/screening/market-scorecard";
(async () => {
  const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL || "chrome"});
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({viewport: {width, height: 900}});
      const errors = [];
      page.on("pageerror", err => errors.push(err.message));
      if (!process.argv[2]) await page.route("http://dashboard.test/**", async route => {
        const name = decodeURIComponent(new URL(route.request().url()).pathname.slice(1)) || "index.html";
        const root = path.resolve(__dirname, "..");
        const file = path.resolve(root, name);
        if (!file.startsWith(root + path.sep)) return route.abort();
        try {
          await route.fulfill({path: file, ...(name.endsWith(".mjs") ? {contentType:"text/javascript"} : {})});
        } catch { await route.fulfill({status:404, body:"Not found"}); }
      });
      await page.goto(url, {waitUntil: "domcontentloaded"});
      const tabs = page.getByRole("tablist", {name: "시장"}).getByRole("tab");
      await tabs.first().waitFor({timeout: 60000});
      assert.equal(await tabs.count(), 3);
      for (const [i, key] of ["us", "usq", "sox"].entries()) {
        await tabs.nth(i).click();
        const plot = page.locator("#" + key + "_quad");
        assert.ok(await plot.isVisible());
        assert.ok(await plot.locator("circle").count() > 10);
        const bb = await plot.boundingBox(), cmp = await page.locator("#cmp").boundingBox();
        assert.ok(bb.y + bb.height <= cmp.y && bb.width > 200);
        await page.locator("#" + key + "_strategy summary").click();
        assert.ok(await page.locator("#" + key + "_periods tbody tr").count() >= 1);
        if (!process.argv[2]) {
          const days = require("../study/market-scorecard/" + key + ".json").history.slice(-120);
          const dots = page.locator("#" + key + "_days button");
          assert.deepEqual(await dots.evaluateAll(nodes => nodes.map(n => n.dataset.date)), days.map(d => d.date));
          const missing = days.findIndex(d => d.s4 == null || d.s6 == null);
          const i = missing < 0 ? 0 : missing;
          await dots.nth(i).click();
          const info = page.locator("#" + key + "_dayinfo");
          assert.ok((await info.innerText()).includes(days[i].date));
          if (missing >= 0) assert.match(await info.innerText(), /표본 부족/);
          await dots.nth(i).press("End");
          assert.ok((await info.innerText()).includes(days.at(-1).date));
          if (key === "usq") {
            for (const [date, scores] of [["2026-11-19","돌파 4.96 / 눌림목 2.86"],["2026-11-20","돌파 4.74 / 눌림목 3.63"]]) {
              const index = days.findIndex(d => d.date === date);
              if (index < 0) continue;
              await dots.nth(index).click();
              assert.equal(await info.innerText(), date + " · 관망 / 포지션 축소 · " + scores);
            }
            assert.match(await plot.textContent(), /돌파 전략 우세/);
          }
        }
        if (key === "sox" && !process.argv[2]) {
          const d = require("../study/market-scorecard/sox.json");
          const provisional = d.history.slice(-120).filter(r => r.quad_status === "provisional");
          assert.equal(await plot.locator('circle[stroke="var(--s-weak)"][r="2.2"]').count(), provisional.length);
          assert.equal((await page.locator("#sox_periods").innerText()).includes("(잠정)"), !!provisional.length);
        }
      }
      assert.ok(await page.locator("#cmp").evaluate(el => !/과창판|KRX/.test(el.textContent)));
      assert.ok(await page.locator(".wrap").filter({has: tabs.first()}).evaluate(el => el.scrollWidth <= el.clientWidth + 2));
      assert.deepEqual(errors, []);
      console.log(width + "px: 3 US markets, historical intervals visible, no overflow");
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => {console.error(e); process.exitCode = 1;});
