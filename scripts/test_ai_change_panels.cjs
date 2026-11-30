const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const assert = require("node:assert/strict");
const path = require("node:path");

async function pair(panel) {
  return panel.evaluate(el => {
    const [line, bar] = Array.from(el.querySelectorAll("canvas"), c => Chart.getChart(c));
    const values = d => d.data.map(p => typeof p === "object" && p !== null ? p.y : p);
    const current = bar.data.datasets.map(d => values(d).at(-1));
    const colored = bar.data.datasets.every(d => values(d).every((v, i) =>
      v == null || v === 0 || (v > 0 ? ["#16734a","#359968","#79b99a"] : ["#b93831","#d55952","#ea9893"]).includes(d.backgroundColor[i])));
    const x = line.scales.x.min;
    return {types:[line.config.type,bar.config.type], current, colored,
      offset:Math.abs(line.scales.x.getPixelForValue(x)-bar.scales.x.getPixelForValue(x)),
      visible:bar.getVisibleDatasetCount()};
  });
}

(async () => {
  const b = await chromium.launch({channel:"chrome"});
  try {
    for (const width of [1440,390]) {
      const p = await b.newPage({viewport:{width,height:900}}), errors = [];
      p.on("pageerror",e => errors.push(e.message));
      await p.route("http://dashboard.test/**", route => {
        const root = path.resolve(__dirname,"..");
        const file = path.resolve(root, new URL(route.request().url()).pathname.slice(1) || "index.html");
        return file.startsWith(root+path.sep) ? route.fulfill({path:file}).catch(()=>route.abort()) : route.abort();
      });
      await p.goto("http://dashboard.test/#/tech/ai-data/overview",{waitUntil:"domcontentloaded"});
      await p.waitForFunction(()=>document.querySelectorAll(".ai-trends canvas").length===12);
      const panels = p.locator(".ai-trends article");
      const expected = await p.evaluate(() => {
        const rows = window.studyRampData.adoption.rows, last = rows.at(-1);
        const delta = n => last[1] - rows.at(-1-n)[1];
        return [delta(1),delta(12)];
      });
      assert(Math.abs((await pair(panels.first())).current[0]-expected[0])<1e-8);
      for (const panel of await panels.all()) {
        const first = await pair(panel);
        assert.deepEqual(first.types,["line","bar"]);
        assert(first.colored && first.offset < 1, JSON.stringify(first));
        assert.equal(await panel.locator("select").inputValue(),"mom");
        await panel.locator("select").selectOption("yoy");
        assert((await pair(panel)).colored);
      }
      assert(Math.abs((await pair(panels.first())).current[0]-expected[1])<1e-8);
      const weeklyPanel = panels.nth(2);
      await weeklyPanel.locator("select").selectOption("mom");
      const weeklyExpected = await weeklyPanel.evaluate(el => {
        const data = Chart.getChart(el.querySelector("canvas")).data.datasets[0].data;
        const last = data.at(-1), prev = data.find(p=>p.x===last.x-28*86400000);
        return prev?.y > 0 && Number.isFinite(last.y) ? (last.y/prev.y-1)*100 : null;
      });
      assert.equal((await pair(weeklyPanel)).current[0],weeklyExpected);
      await panels.first().locator("a").click();
      await p.waitForFunction(()=>document.querySelectorAll(".ramp-study canvas").length===8);
      for (const panel of await p.locator(".ramp-study > section").all()) {
        for (const period of ["yoy","mom"]) {
          await panel.locator(".ramp-growth select").selectOption(period);
          const info = await pair(panel);
          assert.deepEqual(info.types,["line","bar"]);
          assert(info.colored && info.offset < 1,JSON.stringify(info));
        }
      }
      const weekly = p.locator(".ramp-study > section").nth(1);
      await weekly.locator("[data-mode]").selectOption("share");
      await weekly.getByRole("checkbox",{name:"OpenAI",exact:true}).uncheck();
      assert.equal((await pair(weekly)).visible, await weekly.locator("input:checked").count());
      assert.match(await weekly.locator(".ramp-growth dl").innerText(), /%p/);
      await p.goBack();
      await p.waitForFunction(()=>document.querySelectorAll(".ai-trends canvas").length===12);
      assert.equal(await p.evaluate(()=>Object.keys(Chart.instances).length),12);
      assert.deepEqual(errors,[]);
      await p.close();
      console.log(width+"px: all 10 pairs, periods, colors, alignment and navigation passed");
    }
  } finally { await b.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
