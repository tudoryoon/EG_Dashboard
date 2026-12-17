const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const assert = require("node:assert/strict");
const path = require("node:path");

async function verifyRampRange(panel, compact, monthly) {
  const range = panel.locator("[data-ramp-range]");
  const selected = () => compact ? range.inputValue() : panel.locator('[data-ramp-range][aria-pressed="true"]').innerText();
  const choose = value => compact ? range.selectOption(value) : panel.locator(`[data-ramp-range="${value}"]`).click();
  const changes = panel.locator(compact ? 'select[aria-label$="변화 기간"]' : ".ramp-growth select");
  const series = () => panel.evaluate(el => [...el.querySelectorAll("canvas")].map(canvas => {
    const chart = Chart.getChart(canvas);
    return chart.data.datasets[0].data.map((d,i) => typeof d === "object" && d !== null
      ? [new Date(d.x).toISOString().slice(0,10), d.y] : [chart.data.labels[i], d]);
  }));
  assert.equal(await selected(), "MAX");
  await changes.selectOption("yoy");
  const all = await series();
  await choose(monthly ? "3M" : "1M");
  const visible = await series();
  assert.equal(await changes.inputValue(), "yoy");
  const count = visible[0].length;
  if (monthly) assert.equal(count, 3);
  else assert(count >= 4 && count <= 31);
  assert.deepEqual(visible, all.map(rows => rows.slice(-count)));
  assert(Number.isFinite(visible[1][0][1]), "The first visible YoY must use the earlier history");
  await choose("YTD");
  const year = all[0].at(-1)[0].slice(0,4);
  assert.deepEqual(await series(), all.map(rows => rows.filter(([d]) => d.startsWith(year))));
  await choose("MAX");
  assert.deepEqual(await series(), all);
  await changes.selectOption("mom");
}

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
    for (const width of [1440,900,390]) {
      const p = await b.newPage({viewport:{width,height:900}}), errors = [];
      p.on("pageerror",e => errors.push(e.message));
      await p.route("http://dashboard.test/**", route => {
        const root = path.resolve(__dirname,"..");
        const file = path.resolve(root, new URL(route.request().url()).pathname.slice(1) || "index.html");
        return file.startsWith(root+path.sep) ? route.fulfill({path:file}).catch(()=>route.abort()) : route.abort();
      });
      await p.goto("http://dashboard.test/#/tech/ai-data/overview",{waitUntil:"domcontentloaded"});
      await p.waitForFunction(()=>document.querySelectorAll(".ai-trends canvas").length===16);
      const rampWeekly = p.locator('[data-slot="rampWeekly"]'), metric = rampWeekly.getByLabel("Ramp 주간 토큰 지표");
      const verifyLayout = async () => {
        const layouts = await p.locator(".ai-trends article:has(canvas)").evaluateAll(cards => cards.map(card => {
          const box = el => el.getBoundingClientRect();
          const [line, bars] = [...card.querySelectorAll("canvas")].map(box);
          const picker = card.querySelector('select[aria-label="Ramp 주간 토큰 지표"],select[aria-label="OpenRouter 점유율 집계 기준"]');
          return {slot:card.dataset.slot, row:box(card).top, title:box(card.querySelector("h3")).top,
            line:line.top, bars:bars.top, footer:!picker || box(picker).top >= bars.bottom - 1};
        }));
        for (const card of layouts) {
          assert.ok(card.footer, card.slot+" selector must follow both charts");
          for (const peer of layouts.filter(p=>Math.abs(p.row-card.row)<1))
            for (const k of ["title","line","bars"]) assert.ok(Math.abs(peer[k]-card[k])<1, card.slot+" / "+peer.slot+" "+k);
        }
      };
      await verifyLayout();
      assert.equal(await metric.inputValue(),"token_spend");
      for (const slot of ["adoption","spend","rampWeekly","price"]) {
        await verifyRampRange(p.locator(`[data-slot="${slot}"]`), true, ["adoption","spend"].includes(slot));
      }
      await rampWeekly.locator("[data-ramp-range]").selectOption("6M");
      assert.equal(await p.locator('[data-slot="price"] [data-ramp-range]').inputValue(), "MAX");
      const totals = {};
      for (const key of ["token_spend","token_volume"]) {
        await metric.selectOption(key);
        assert.equal(await rampWeekly.locator("[data-ramp-range]").inputValue(), "6M");
        totals[key] = await rampWeekly.evaluate((el,key)=>{
          const rows=window.studyRampData.weekly[key];
          const peak=Math.max(...rows.map(r=>Math.max(...r.slice(1))));
          return [100*rows.at(-1).slice(1).reduce((a,b)=>a+b,0)/peak,
            Chart.getChart(el.querySelector("canvas")).data.datasets[0].data.at(-1).y];
        }, key);
        assert.equal(totals[key][0],totals[key][1]);
      }
      await metric.selectOption("token_spend");
      await rampWeekly.locator("[data-ramp-range]").selectOption("MAX");
      const panels = p.locator(".ai-trends article:has(canvas)");
      const shares = p.locator('[data-slot="share"]');
      const routerRow = p.locator(".ai-trends").nth(1);
      assert.deepEqual(await routerRow.locator("article").evaluateAll(els=>els.map(el=>el.dataset.slot)),["usage","share","implementation"]);
      const implementation = p.locator('[data-slot="implementation"]');
      const verifySpend = async compact => {
        for (const days of [7,30]) {
          const button = implementation.locator(`[data-impl-days="${days}"]`);
          if (days === 30) await button.click();
          assert.equal(await button.getAttribute("aria-pressed"), "true");
          const data = await p.evaluate(days => days === 7 ? window.openrouterRankingsData.implementationSpend7d
                                                          : window.openrouterRankingsData.implementationSpend, days);
          const content = await implementation.innerText();
          assert(content.includes((100*data.share).toFixed(2)+"%"));
          const rows = await implementation.locator(compact ? "li" : "tbody tr").allTextContents();
          assert.equal(rows.length, data.models.length);
          data.models.forEach((m,i) => assert(rows[i].includes(m.name) && rows[i].includes((100*m.share).toFixed(2)+"%")));
        }
      };
      for (const panel of [shares, routerRow.locator('[data-slot="usage"]')]) {
        const week = await panel.evaluate(el => {
          const u = window.openrouterRankingsData.weeklyUsage;
          const start = u.companyHistory.dates.filter(d=>Date.parse(d)+6*86400000<=Date.parse(u.asOf)).at(-1);
          const end = new Date(Date.parse(start)+6*86400000).toISOString().slice(0,10);
          return [start, end].map(s=>s.slice(5).replace("-","."));
        });
        const text = await panel.locator(".ai-trend-values").innerText();
        assert(week.every(d=>text.includes(d)));
      }
      await verifySpend(true);
      await implementation.getByRole("link").click();
      await p.locator('.openrouter-page [data-impl-days="7"]').waitFor();
      await verifySpend(false);
      await p.goBack();
      assert.equal(await routerRow.locator('[data-impl-days="7"]').getAttribute("aria-pressed"), "true");
      const verifyShares = async panel => {
        const picker=panel.getByLabel("OpenRouter 점유율 집계 기준");
        assert.equal(await picker.inputValue(),"authors");
        await picker.selectOption("models");
        const result=await panel.evaluate(el=>{
          const u=window.openrouterRankingsData.weeklyUsage, w=Object.values(u.completedCompanyWeeks).at(-1);
          const l=Chart.getChart(el.querySelector("canvas"));
          return [l.data.datasets.map(d=>d.data.at(-1).y),
            ["google","openai","anthropic","deepseek","x-ai"].map(k=>100*w.tokens[k]/w.total)];
        });
        assert.deepEqual(result[0],result[1]);
      };
      await verifyShares(shares);
      await verifyLayout();
      await shares.getByRole("link").click();
      const detail=p.locator(".or-share-detail");
      await verifyShares(detail);
      await detail.getByRole("button",{name:"Grok (xAI)"}).click();
      assert.equal((await pair(detail)).visible,4);
      await p.goBack();
      await shares.getByLabel("OpenRouter 점유율 집계 기준").selectOption("authors");
      const prices = p.locator('[data-slot="index"]');
      const activePrices = () => prices.evaluate(el => [...el.querySelectorAll("canvas")].map(c => {
        const chart = Chart.getChart(c);
        return chart.data.datasets.filter((_, i) => chart.isDatasetVisible(i)).map(d => d.label);
      }));
      const trio = ["전체","Closed","Open"];
      assert.deepEqual(await activePrices(), [trio,trio]);
      const closed = prices.getByRole("button",{name:"Closed",exact:true});
      await closed.click();
      await prices.locator("select").selectOption("yoy");
      assert.deepEqual(await activePrices(), [["전체","Open"],["전체","Open"]]);
      assert.equal(await closed.getAttribute("aria-pressed"), "false");
      await closed.click();
      await prices.locator("select").selectOption("mom");
      assert.deepEqual(await activePrices(), [trio,trio]);
      const overviewMap = p.locator(".ai-market-summary .ramp-ms");
      const verifyMap = async (map, metric) => {
        const info = await map.evaluate((el,metric)=>{
          const board=el.querySelector(".ms-board").getBoundingClientRect(), rows=window.studyRampData.weekly[metric];
          const week=el.querySelector("[data-ms-week]").value, now=rows.find(r=>r[0]===week);
          const prev=rows.find(r=>Date.parse(r[0])===Date.parse(week)-28*86400000);
          const pct=r=>r[window.studyRampData.makers.indexOf("anthropic")+1]/r.slice(1).reduce((a,b)=>a+b,0)*100;
          const tiles=[...el.querySelectorAll(".ms-tile")], area=t=>{const r=t.getBoundingClientRect();return 100*r.width*r.height/(board.width*board.height);};
          const top=tiles.find(t=>t.title.startsWith("Anthropic ")), label=top.title;
          return {area:area(top),share:pct(now),delta:prev?(pct(now)-pct(prev)):null,label,
            coverage:tiles.reduce((sum,t)=>sum+area(t),0),count:el.querySelectorAll("tbody tr").length,makers:window.studyRampData.makers.length};
        },metric);
        assert(Math.abs(info.area-info.share)<0.12 && Math.abs(info.coverage-100)<0.15);
        assert.equal(info.count,info.makers);
        assert(info.label.includes(info.share.toFixed(2)+"%"));
        if(info.delta==null) assert(info.label.includes("MoM —"));
        else assert(info.label.includes((info.delta>=0?"+":"−")+Math.abs(info.delta).toFixed(2)+"%p"));
      };
      await verifyMap(overviewMap,"token_spend");
      await overviewMap.locator("[data-ms-metric]").selectOption("token_volume");
      await verifyMap(overviewMap,"token_volume");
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
        const fits = await panel.evaluate(el => {
          const [line, bar] = Array.from(el.querySelectorAll("canvas"), c => Chart.getChart(c));
          const data = line.data.datasets[0].data;
          return bar.height >= 200 && [line,bar].every(chart => {
            const x = chart.scales.x, box = chart.chartArea;
            const margins = [x.getPixelForValue(data[0].x)-box.left,box.right-x.getPixelForValue(data.at(-1).x)];
            return margins.every(px=>px >= 0 && px < box.width*0.025);
          });
        });
        assert(fits, "Overview plots should fill the date axis and have tall change bars");
        const period=panel.locator('select[aria-label$="변화 기간"]');
        assert.equal(await period.inputValue(),await period.locator('option[value="wow"]').count()?"wow":"mom");
        await period.selectOption("yoy");
        assert((await pair(panel)).colored);
      }
      assert(Math.abs((await pair(panels.first())).current[0]-expected[1])<1e-8);
      const weeklyPanel = p.locator('[data-slot="usage"]');
      await weeklyPanel.locator("select").selectOption("mom");
      const weeklyExpected = await weeklyPanel.evaluate(el => {
        const data = Chart.getChart(el.querySelector("canvas")).data.datasets[0].data;
        const last = data.at(-1), prev = data.find(p=>p.x===last.x-28*86400000);
        return prev?.y > 0 && Number.isFinite(last.y) ? (last.y/prev.y-1)*100 : null;
      });
      assert.equal((await pair(weeklyPanel)).current[0],weeklyExpected);
      await panels.first().locator("a").click();
      await p.waitForFunction(()=>document.querySelectorAll(".ramp-study canvas").length===8);
      for (const [slot,panel] of (await p.locator(".ramp-study > section").all()).entries()) {
        await verifyRampRange(panel, false, slot===0 || slot===3);
        for (const period of ["yoy","mom"]) {
          await panel.locator(".ramp-growth select").selectOption(period);
          // Chart.js resizes the paired canvases asynchronously after the period changes.
          await p.waitForFunction(el => {
            const [line, bars] = [...el.querySelectorAll("canvas")].map(c => Chart.getChart(c));
            return line.width === bars.width;
          }, await panel.elementHandle(), {timeout: 3000});
          const info = await pair(panel);
          assert.deepEqual(info.types,["line","bar"]);
          assert(info.colored && info.offset < 1,JSON.stringify(info));
        }
      }
      const weekly = p.locator(".ramp-study > section").nth(1);
      const boxes = weekly.getByRole("checkbox"), total = weekly.getByRole("checkbox",{name:"전체",exact:true});
      assert.equal(await boxes.first().evaluate(e=>e.labels[0].textContent),"전체");
      assert(await total.isChecked());
      assert.equal(await weekly.locator("input:checked").count(),1);
      assert.equal((await pair(weekly)).visible,1);
      assert.equal(await weekly.locator("[data-metric]").inputValue(),"token_spend");
      assert.equal(await weekly.locator("canvas").first().evaluate(c=>Chart.getChart(c).data.datasets[0].data.at(-1)),totals.token_spend[0]);
      assert.equal((await pair(weekly)).visible,1);
      await weekly.getByRole("checkbox",{name:"Anthropic",exact:true}).check();
      await weekly.locator('[data-ramp-range="6M"]').click();
      assert.equal((await pair(weekly)).visible,2);
      await weekly.locator("[data-mode]").selectOption("share");
      assert(!await weekly.locator(".ramp-ranges").isVisible());
      const map=weekly.locator(".ramp-ms");
      assert(await map.isVisible() && !await weekly.locator(".ramp-growth").isVisible());
      await verifyMap(map,"token_spend");
      await weekly.locator("[data-metric]").selectOption("token_volume");
      await verifyMap(map,"token_volume");
      const weeks=map.locator("[data-ms-week]");
      await weeks.selectOption({index:await weeks.locator("option").count()-1});
      await verifyMap(map,"token_volume");
      await weekly.locator("[data-mode]").selectOption("index");
      assert.equal(await weekly.locator('[data-ramp-range="6M"]').getAttribute("aria-pressed"), "true");
      assert(await total.isChecked());
      assert.equal((await pair(weekly)).visible,2);
      await p.goBack();
      await p.waitForFunction(()=>document.querySelectorAll(".ai-trends canvas").length===16);
      assert.equal(await metric.inputValue(),"token_spend");
      assert.equal(await p.evaluate(()=>Object.keys(Chart.instances).length),16);
      assert.deepEqual(errors,[]);
      await p.close();
      console.log(width+"px: all 10 pairs, periods, colors, alignment and navigation passed");
    }
  } finally { await b.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
