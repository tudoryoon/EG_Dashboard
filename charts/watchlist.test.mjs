import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {catalog,history} from "./series.js";
import {quoteCells,watchBounds} from "./watchlist.js";
import {krDaily} from "./kr-worker.js";

test("watchlist leaves room for the chart on desktop and fits a phone overlay",()=>{
  assert.deepEqual(watchBounds(1001,false),{min:228,max:500});
  assert.deepEqual(watchBounds(1800,false),{min:228,max:680});
  assert.deepEqual(watchBounds(390,true),{min:228,max:390});
  assert.deepEqual(watchBounds(220,true),{min:220,max:220});
});

test("quote rows distinguish missing prices from flat closes and keep won in whole units",()=>{
  const usd={ticker:"AAPL",price:105.03,previousClose:100,dayChangePct:5.03};
  assert.deepEqual(quoteCells(usd),["AAPL","105.03","+5.03","+5.03%"]);
  assert.deepEqual(quoteCells({...usd,isStalePrice:true}),["AAPL","105.03","—","—"]);
  assert.deepEqual(quoteCells({ticker:"ABC",price:null}),["ABC","—","—","—"]);
  assert.deepEqual(quoteCells({currency:"KRW",label:"삼성전자 KR",price:180000,previousClose:181000,dayChangePct:-.55}),
    ["삼성전자","180,000","-1,000","-0.55%"]);
});

test("mobile sector ordering and duplicate memberships match the briefing",()=>{
  const text=readFileSync(new URL("../data/market-briefing-data.js",import.meta.url),"utf8");
  const original=JSON.parse(text.slice(text.indexOf("{"),text.lastIndexOf("}")+1));
  const file=name=>JSON.parse(readFileSync(new URL("catalog-"+name+".json",import.meta.url),"utf8"));
  const mobile=file("briefing");
  const memberships=data=>data.sectorPanels.map(g=>[g.key,g.label,g.items.map(i=>[i.ticker,i.price,i.dayChangePct])]);
  assert.deepEqual(memberships(mobile),memberships(original));
  const items=catalog(file("rs"),file("prices"));
  for (const sector of mobile.sectorPanels) for (const row of sector.items)
    assert.ok(items.has(row.ticker),row.ticker);
});

test("KRX charts use local closes, skip incomplete sessions and do not substitute an ADR",()=>{
  const symbol="000660.KS";
  const bars={meta:{symbol,currency:"KRW",exchangeTimezoneName:"Asia/Seoul",dataGranularity:"1d"},
    timestamp:["2026-12-22","2026-12-23","2026-12-24"].map(d=>Date.parse(d+"T00:00:00Z")/1000),
    indicators:{quote:[{open:[100,120,140],close:[110,130,150],low:[90,110,130],high:[115,140,160],volume:[1,2,3]}]}};
  const index=krDaily(bars,symbol,Date.parse("2026-12-24T13:00:00+09:00"));
  assert.deepEqual(index.dates,["2026-12-22","2026-12-23"]);
  assert.equal(history({index},null,"W")[0].close,130);
  assert.throws(()=>krDaily(bars,"SKHY"));
});
