import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {catalog,history,search,dailyQuotes,intraday} from "./series.js";
import {macroCells,quoteCells,watchBounds} from "./watchlist.js";
import {macroWatch} from "./macro.js";
import {parseQuotes,treasurySeries,joinHistory} from "../automation/chart-quotes/markets.mjs";
import {extract,quoteRequest} from "../automation/chart-quotes/index.mjs";
import {krDaily} from "./kr-worker.js";

test("all eleven macro rows open intraday charts, including TVC-style 2Y aliases",()=>{
  const items=catalog({rows:[]},{items:{}});
  assert.equal(macroWatch.size,11);
  for (const symbol of macroWatch.keys()) {
    assert.ok(items.get(symbol)?.intraday,symbol);
    assert.ok(quoteRequest(symbol,"1m"),symbol);
  }
  for (const alias of ["2Y","US2Y","US02Y","TVC:US02Y","미국채 2Y"])
    assert.equal(search(items,alias)[0].symbol,"US02Y");
  assert.equal(search(items,"브렌트유")[0].symbol,"BZ=F");
  assert.equal(quoteRequest("US02Y","1m").searchParams.get("symbol"),"US2Y");
  assert.deepEqual(macroCells("US02Y"),["미국채 2Y","—","—","—"]);
});

test("Treasury daily live candle uses yield, not bond price, and Sunday night rolls to Monday",()=>{
  const row={symbol:"US2Y",code:0,type:"BOND",exchange:"Tradeweb",last:"4.856%",previous_day_closing:"4.858%",
    open:"4.866%",high:"4.874%",low:"4.851%",realTime:true,last_time:"2026-12-27T19:09:36.000-0500"};
  const quotes=parseQuotes({FormattedQuoteResult:{FormattedQuote:[row,{...row,symbol:"US30Y",last:"99.25"}]}});
  assert.equal(quotes.US30Y,undefined);
  assert.deepEqual(macroCells("US02Y",quotes.US02Y),["미국채 2Y","4.856%","-0.2bp","-0.04%"]);
  const barData={symbol:"5093151",priceBars:[{tradeTimeinMills:Date.parse("2026-12-24"),
    open:4.86,high:4.87,low:4.85,close:4.855}]};
  assert.throws(()=>treasurySeries({barData},"US10Y","1d",quotes.US02Y));
  const data=treasurySeries({barData},"US02Y","1d",quotes.US02Y);
  const last=dailyQuotes(data,"D").at(-1);
  assert.equal(last.through,"2026-12-28");
  assert.equal(last.close,4.856);
  assert.equal(last.previousClose,4.858);
  assert.equal(dailyQuotes(data,"W").at(-1).previousClose,undefined);
});

test("Treasury overnight trades remain visible and replace overlapping source sessions",()=>{
  const t=Date.parse("2026-12-28T00:10:00Z");
  const barData={symbol:"US10YT=TWEB",priceBars:[10,11].map((minute,i)=>({
    tradeTimeinMills:t+i*60000,tradeTime:"2026122719"+minute+"00",open:5,high:5.1,low:4.9,close:5+i*.01
  }))};
  const today=treasurySeries({barData},"US10Y","1m");
  const old=t/1000-86400;
  const joined=joinHistory({symbol:"US10Y",interval:"1m",regular:[[old,old+600],[old+86400,old+87000]],
    rows:[[old,4,4,4,4,null],[old+86400,4,4,4,4,null]]},today);
  assert.deepEqual(intraday(joined,"1m",false).map(b=>b.close),[4,5,5.01]);
  assert.equal(intraday({...today,interval:"15m"},"15m",false).length,1);
});

test("overnight Brent daily OHLC stays visible as a delayed quote on the correct trading day",()=>{
  const t=Date.parse("2026-12-27T23:30:00Z")/1000;
  const meta={symbol:"BZ=F",exchangeTimezoneName:"America/New_York",dataGranularity:"1d",
    currentTradingPeriod:{regular:{start:t-18*3600,end:t+5*3600}},regularMarketTime:t};
  const result={meta,timestamp:[t-3*86400,t],
    indicators:{quote:[{open:[90,88.4],low:[89,87.33],high:[91,88.6],close:[90.8,87.36]}]}};
  const bars=dailyQuotes(extract(result,"BZ=F","1d",t*1000),"D");
  assert.equal(bars.length,2);
  assert.equal(bars.at(-1).through,"2026-12-28");
  assert.equal(bars.at(-1).liveAt,t*1000);
  assert.equal(bars.at(-1).close,87.36);
});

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
