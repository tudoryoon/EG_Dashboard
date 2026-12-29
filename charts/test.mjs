import {test} from "node:test";
import assert from "node:assert/strict";
import {catalog, search, history, dailyQuotes, intraday, withRecentQuarters} from "./series.js";
import {readFileSync} from "node:fs";
import {extract, quoteRequest} from "../automation/chart-quotes/index.mjs";
import {layouts, cells, defaultWorkspace, changeLayout, snapshot, changeTime} from "./layouts.js";
import {recentSeries, quoteCache} from "./cache.js";
import {rangeCount, tradingDate} from "./ranges.js";
import {listedSymbol,widgetUrl} from "./long-history.js";

test("long history uses the listing venue, share class and maximum monthly range",()=>{
  const groups=JSON.parse(readFileSync(new URL("./catalog-exchanges.json",import.meta.url)));
  assert.equal(listedSymbol("AAPL",groups),"NASDAQ:AAPL");
  assert.equal(listedSymbol("BRK-B",groups),"NYSE:BRK.B");
  assert.equal(listedSymbol("SPY",groups),"AMEX:SPY");
  assert.equal(listedSymbol("CALF",groups),"CBOE:CALF");
  assert.equal(listedSymbol("UNKNOWN-TICKER",groups),null);
  const url=new URL(widgetUrl("NYSE:BRK.B",true,"example.com"));
  const options=JSON.parse(decodeURIComponent(url.hash.slice(1)));
  assert.equal(options.symbol,"NYSE:BRK.B");
  assert.equal(options.range,"ALL");
  assert.equal(options.interval,"M");
  assert.equal(options.theme,"dark");
  assert.equal(options.allow_symbol_change,false);
});

test("shortcuts count actual sessions and keep evening futures in the next trading day",()=>{
  const bars=["18T15","21T15","22T15","23T15","24T15","27T23","28T03","28T16"]
    .map(time=>({through:Date.parse("2026-12-"+time+":00Z")}));
  assert.equal(tradingDate(bars[5],true),"2026-12-28");
  assert.equal(tradingDate(bars[5],false),"2026-12-27");
  assert.equal(rangeCount(bars,"1D",true),3);
  assert.equal(rangeCount(bars,"5D",true),7);
  assert.equal(rangeCount(bars.slice(-2),"5D"),2);
});

test("range shortcuts anchor to the final trading date and clamp leap-month boundaries",()=>{
  const bars=["2018-01-02","2019-03-31","2023-03-31","2023-12-29","2024-01-02","2024-02-28",
    "2024-02-29","2024-03-31"].map(through=>({through}));
  assert.equal(rangeCount(bars,"1M"),2);
  assert.equal(rangeCount(bars,"3M"),4);
  assert.equal(rangeCount(bars,"6M"),5);
  assert.equal(rangeCount(bars,"YTD"),4);
  assert.equal(rangeCount(bars,"1Y"),6);
  assert.equal(rangeCount(bars,"5Y"),7);
  assert.equal(rangeCount(bars,"전체"),8);
});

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

test("linked split periods and extended hours respect each instrument and the current layout",()=>{
  const state=defaultWorkspace({ticker:"NVDA",frame:"D",extended:false});
  changeLayout(state,"44");
  state.panels[4].ticker="DXY";
  state.panels[7].ticker="005930.KS";
  const items=new Map(state.panels.map(p=>[p.ticker,{intraday:true}]));
  items.get("^SOX").index={};
  items.get("DXY").market={};
  items.get("005930.KS").intraday=false;
  changeTime(state,items,true,{frame:"15m",extended:true});
  assert.deepEqual(state.panels.map(p=>p.frame),[...Array(7).fill("15m"),"D"]);
  assert.deepEqual(state.panels.map(p=>p.extended),[true,true,true,false,false,true,true,false]);
  state.active=1;
  changeTime(state,items,false,{frame:"5m",extended:false});
  assert.equal(state.panels[0].extended,true);
  assert.equal(state.panels[1].extended,false);
  assert.equal(state.panels[2].frame,"15m");
  changeLayout(state,"2");
  const changes=changeTime(state,items,true,{frame:"5m",range:"1D"});
  assert.deepEqual(changes,[{index:0,changed:true,fit:"1D"},{index:1,changed:false,fit:"1D"}]);
  assert.equal(state.panels[2].frame,"15m");
  assert.deepEqual(changeTime(state,items,true,{frame:"5m"}),[]);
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

test("ETF additions do not replace RS or index histories; aliases resolve to the correct markets",()=>{
  const {funds}=JSON.parse(readFileSync(new URL("./catalog-etfs.json",import.meta.url)));
  const items=catalog({...rs,rows:[...rs.rows,{ticker:"QQQ",name:"Invesco"}]},
    {items:[{symbol:"SMH",label:"Semiconductor",isIndex:true}]},funds);
  assert.ok(Object.keys(funds).length>4000);
  for (const symbol of Object.keys(funds)) assert.ok(items.has(symbol));
  assert.equal(items.get("QQQ").remote,undefined);
  assert.ok(items.get("SMH").index);
  assert.equal(items.get("BUG").remote,true);
  for (const [input,expected] of [["BUG US","BUG"],["Global X Cybersecurity","BUG"],["10Y","US10Y"],
    ["미국채 30년","US30Y"],["^TNX","US10Y"],["달러지수","DXY"],["DX-Y.NYB","DXY"],
    ["금","GC=F"],["은","SI=F"],["구리","HG=F"],["DXY","DXY"]]) {
    assert.equal(search(items,input)[0].symbol,expected,input);
  }
});

test("daily quote worker excludes the live session and supports ETF and Treasury history",async()=>{
  const start = Date.parse("2026-12-21T14:30Z")/1000;
  const meta={symbol:"BUG",exchangeTimezoneName:"America/New_York",dataGranularity:"1d",
    currentTradingPeriod:{regular:{start,end:start+23400}}};
  const result={meta,timestamp:[start-4*86400,start-3*86400,start],
    indicators:{quote:[{open:[13,11,16],low:[10,11,15],high:[15,16,17],close:[11,15,17],volume:[4,5,6]}]}};
  const data=extract(result,"BUG","1d",start*1000);
  assert.equal(data.rows.length,2);
  const get=quoteCache(async()=>data);
  const [bar]=dailyQuotes(await get("BUG","1d",new AbortController().signal),"W");
  assert.deepEqual([bar.open,bar.high,bar.low,bar.close,bar.volume,bar.through],[13,16,10,15,9,"2026-12-18"]);
  assert.equal(dailyQuotes(data,"D").length,2);
  assert.equal(dailyQuotes(data,"M").length,1);
  assert.equal(quoteRequest("US10Y","1d").pathname.split("/").pop(),"%5ETNX");
  assert.equal(quoteRequest("DXY","15m").pathname.split("/").pop(),"DX-Y.NYB");
  assert.equal(quoteRequest("ANY=F","1d"),null);
  assert.throws(()=>extract(result,"US10Y","1d"));
  Object.assign(meta,{symbol:"^TNX",exchangeTimezoneName:"America/Chicago"});
  assert.equal(extract(result,"US10Y","1d",(start+23400)*1000).rows.length,3);
});

test("commodity and dollar index sessions retain overnight quotes across consecutive days",()=>{
  const start=Date.parse("2026-12-21T05:00Z")/1000;
  const regular=[start,start+86400].map(t=>[t,t+86340]);
  const rows=regular.flatMap(([t])=>[t+3600,t+22*3600].map(time=>[time,10,11,9,10,1]));
  for (const symbol of ["GC=F","HG=F","DXY"]) {
    const bars=intraday({symbol,interval:"60m",regular,rows},"240m",false);
    assert.deepEqual(bars.map(b=>b.timestamp),[0,20,24,44].map(h=>(start+h*3600)*1000));
  }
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
