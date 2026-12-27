import {test} from "node:test";
import assert from "node:assert/strict";
import {catalog, search, history, intraday, withRecentQuarters} from "./series.js";
import {extract, quoteRequest} from "../automation/chart-quotes/index.mjs";
import {layouts, cells, defaultWorkspace, changeLayout, snapshot} from "./layouts.js";
import {recentSeries, quoteCache} from "./cache.js";

test("daily cache evicts by retained candles and promotes recently viewed history",()=>{
  const history = recentSeries(4);
  const fail = ()=>assert.fail("unnecessary recompute");
  history("A",()=>[1,2]);
  history("B",()=>[3,4]);
  assert.deepEqual(history("A",fail),[1,2]);
  history("C",()=>[5,6]);
  assert.deepEqual(history("A",fail),[1,2]);
  assert.deepEqual(history("B",()=>[7]),[7]);
});

test("quote requests share in-flight work, expire after 45s and support explicit refresh",async()=>{
  let time=0,requests=0;
  const quotes = quoteCache(async()=>({rows:[++requests],regular:[[1,2]]}),()=>time);
  const first = new AbortController(), second = new AbortController();
  const one = quotes("A","15m",first.signal);
  first.abort();
  const two = quotes("A","15m",second.signal);
  assert.equal(await one,await two);
  assert.equal(requests,1);
  time=44999;
  await quotes("A","15m",second.signal);
  assert.equal(requests,1);
  time++;
  await quotes("A","15m",second.signal);
  await quotes("A","15m",second.signal,true);
  await quotes("B","15m",second.signal);
  await quotes("A","1m",second.signal);
  assert.equal(requests,5);
});

test("failed or abandoned requests do not poison following loads",async()=>{
  let attempts=0;
  const quotes = quoteCache(async(s,iv,signal)=>{
    if (++attempts===1) return {rows:[]};
    if (attempts===2) return new Promise((_,reject)=>signal.addEventListener("abort",()=>reject(signal.reason)));
    return {rows:[123],regular:[[1,2]]};
  });
  const controller = new AbortController();
  await assert.rejects(quotes("A","5m",controller.signal));
  const running = quotes("A","5m",controller.signal);
  controller.abort();
  await assert.rejects(running);
  assert.deepEqual((await quotes("A","5m",new AbortController().signal)).rows,[123]);
});

test("1 to 8 charts cover the grid exactly once in every layout",()=>{
  assert.deepEqual([...new Set(layouts.map(code=>cells(code).length))],[1,2,3,4,5,6,7,8]);
  for (const code of layouts) {
    const slots = new Set();
    for (const cell of cells(code)) {
      const [start,span] = cell.gridColumn.split(" / span ").map(Number);
      for (let i=start;i<start+span;i++) {
        assert.ok(i>=1 && i<=12);
        const key = cell.gridRow+":"+i;
        assert.ok(!slots.has(key));
        slots.add(key);
      }
    }
    assert.equal(slots.size,code.length*12);
  }
});

test("indicators stay independent and presets capture only visible charts by value",()=>{
  const state = defaultWorkspace({ticker:"NVDA",frame:"D",indicators:{MA:{lines:[[20,"#abcdef"]]}}});
  changeLayout(state,"44");
  assert.equal(new Set(state.panels.map(p=>p.ticker)).size,8);
  state.active = 7;
  state.panels[7].frame = "15m";
  state.panels[7].indicators.MA.lines[0][0]=50;
  const saved = snapshot(state);
  state.panels[7].indicators.MA.lines[0][0]=100;
  changeLayout(state,"22");
  assert.equal(state.active,0);
  assert.equal(snapshot(state).panels.length,4);
  assert.equal(saved.panels[7].indicators.MA.lines[0][0],50);
  assert.equal(state.panels[0].indicators.MA.lines[0][0],20);
  changeLayout(state,"2222");
  assert.equal(state.panels[7].frame,"15m");
  assert.throws(()=>changeLayout(state,"999"));
});

const stock = {symbol:"NVDA"};
const rs = {
  rows:[{ticker:"NVDA",name:"NVIDIA Corporation"},{ticker:"BRK-B",name:"Berkshire Hathaway"}],
  historyDates:["2026-01-29","2026-01-30","2026-02-02","2026-02-03"],
  histories:{NVDA:{open:[10,12,14,null],high:[12,15,17,null],low:[8,11,12,null],price:[11,14,16,18],volume:[20,25,45,7]}}
};

test("search includes RS, ETF and index names, and handles US/class suffixes",()=>{
  const items=catalog(rs,{items:{sp:{symbol:"^GSPC",label:"S&P 500",isIndex:true},etf:{symbol:"QQQ",label:"Invesco"}}});
  for (const [q,s] of [["NVDA US","NVDA"],["BRK.B","BRK-B"],["엔비디아","NVDA"],["SPX","^GSPC"],["Invesco","QQQ"]])
    assert.equal(search(items,q)[0].symbol,s);
});

test("daily, Monday-based weekly and calendar monthly candles use only observed OHLCV",()=>{
  assert.equal(history(stock,rs,"D").length,3);
  for (const frame of ["W","M"]) {
    const bars=history(stock,rs,frame);
    assert.equal(bars.length,2);
    const {open,high,low,close,volume,through}=bars[0];
    assert.deepEqual([open,high,low,close,volume,through],[10,15,8,14,45,"2026-01-30"]);
    assert.equal(bars[1].through,"2026-02-02");
  }
  const index={dates:["2026-02-02"],values:[80]};
  assert.equal(history({index},rs,"D")[0].closeOnly,true);
});

test("4h aggregation stays inside sessions, including early closes, EST and EDT",()=>{
  const regular=[[Date.parse("2026-07-06T13:30Z")/1000,390],[Date.parse("2026-12-24T14:30Z")/1000,210]]
    .map(([open,length])=>[open,open+length*60]);
  const rows=regular.flatMap(([open,close])=>[open-3600,open,open+3600,open+7200,open+10800,open+14400,close+3600]
    .map(t=>[t,3,5,1,4,10]));
  const data={regular,rows,interval:"60m"};
  const bars=intraday(data,"240m",false);
  assert.deepEqual(bars.map(b=>b.volume),[40,10,40]);
  assert.equal(bars[2].timestamp,regular[1][0]*1000);
  assert.deepEqual(intraday(data,"240m",true).map(b=>b.session),
    ["프리마켓","정규장","정규장","애프터마켓","프리마켓","정규장","애프터마켓"]);
  assert.throws(()=>intraday(data,"5m",false));
});

test("hourly early close uses the last two quarter-hours without duplicating older volume",()=>{
  const t=Date.parse("2026-12-24T14:30Z")/1000;
  const regular=[t-86400,t].map(open=>[open,open+12600]);
  const candle=(time,c)=>[time,140,150,139,c,100];
  const hours={symbol:"NVDA",interval:"60m",regular,rows:[candle(t-86400,140),candle(t+7200,142.37)]};
  const quarters={...hours,interval:"15m",rows:Array.from({length:14},(_,i)=>candle(t+900*i,i===13?141.83:142))};
  const data=withRecentQuarters(hours,quarters);
  assert.deepEqual(intraday(data,"240m",false).map(b=>[b.close,b.volume]),[[140,100],[141.83,1400]]);
  assert.equal(intraday(data,"60m",false).at(-1).volume,200);
});

test("30m bars merge adjacent quarters, never invent missing periods",()=>{
  const start=Date.parse("2026-07-06T13:30Z")/1000;
  const data={interval:"15m",regular:[[start,start+23400]],rows:[[start,3,5,1,4,10],[start+900,4,8,3,6,15],[start+3600,5,6,2,4,3]]};
  const result=intraday(data,"30m",false);
  assert.deepEqual(result.map(b=>[b.open,b.high,b.low,b.close,b.volume]),[[3,8,1,6,25],[5,6,2,4,3]]);
  assert.equal(result[0].through,(start+900)*1000);
});

test("worker restricts symbols and resolutions, accepts Yahoo hourly alias and filters missing candles",()=>{
  assert.equal(quoteRequest("NVDA?range=1y","5m"),null);
  assert.equal(quoteRequest("^NDX","2m"),null);
  assert.equal(quoteRequest("BRK-B","1m").searchParams.get("includePrePost"),"true");
  const result={meta:{symbol:"SPY",exchangeTimezoneName:"America/New_York",dataGranularity:"1h",tradingPeriods:{regular:[[{start:100,end:23500}]]}},
    timestamp:[100,3700],indicators:{quote:[{open:[1,0],low:[1,null],high:[3,2],close:[2,1]}]}};
  assert.deepEqual(extract(result,"SPY","60m").rows,[[100,1,3,1,2,null]]);
  assert.throws(()=>extract(result,"NVDA","60m"));
  assert.throws(()=>extract(result,"SPY","15m"));
});
