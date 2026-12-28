import {test} from "node:test";
import assert from "node:assert/strict";
import {macroDay,macroDelay,macroWatch} from "./macro.js";
import {macroSeries} from "./macro-bars.js";
import {macroReader} from "./macro-feed.js";
import {dailyQuotes,intraday} from "./series.js";
import worker from "../automation/chart-quotes/index.mjs";

const time=s=>Date.parse(s+"Z");
const delay=(symbol,s)=>macroDelay(symbol,time(s));

test("all 11 instruments refresh in trading hours; Sunday and the daily breaks are instrument specific",()=>{
  for (const symbol of macroWatch.keys()) {
    assert.equal(delay(symbol,"2026-12-28T15:00"),15000,symbol);
    assert.equal(delay(symbol,"2026-12-26T15:00"),300000,symbol);
    assert.equal(delay(symbol,"2026-12-25T15:00"),300000,symbol);
  }
  for (const symbol of ["US02Y","US10Y","US30Y"]) {
    assert.equal(delay(symbol,"2026-12-27T23:25"),300000);
    assert.equal(delay(symbol,"2026-12-27T23:29:55"),5000);
    assert.equal(delay(symbol,"2026-12-27T23:30"),15000);
    assert.equal(delay(symbol,"2026-07-05T22:30"),15000);
  }
  for (const symbol of ["GC=F","SI=F","HG=F","CL=F","BZ=F","NG=F"]) {
    assert.equal(delay(symbol,"2026-12-28T22:30"),300000);
    assert.equal(delay(symbol,"2026-12-28T23:00"),15000);
    assert.equal(delay(symbol,"2026-07-06T21:45"),300000);
    assert.equal(delay(symbol,"2026-07-06T22:00"),15000);
  }
  assert.equal(delay("DXY","2026-12-27T23:00"),15000);
  assert.equal(delay("DXY","2026-12-29T00:30"),300000);
  assert.equal(delay("DXY","2026-12-29T00:45"),15000);
  assert.equal(macroDay("DXY",time("2026-12-29T00:10")),"2026-12-28");
  assert.equal(macroDay("DXY",time("2026-12-29T00:46")),"2026-12-29");
  assert.equal(delay("^VIX","2026-12-28T08:10"),300000);
  assert.equal(delay("^VIX","2026-12-28T08:15"),15000);
  assert.equal(delay("^VIX","2026-12-28T14:25"),300000);
  assert.equal(delay("^VIX","2026-12-28T14:30"),15000);
  assert.equal(delay("^VIX","2026-12-28T21:15"),300000);
});

test("daily, weekly and monthly previews replace cumulative volume and preserve original bars",()=>{
  const data={symbol:"GC=F",interval:"1d",rows:[[time("2026-12-28T00:00")/1000,91,95,90,92,100]]};
  const quote={price:96,previousClose:92,open:92,high:99,low:90,volume:15,date:"2026-12-28T23:30:00Z"};
  for (const frame of ["D","W","M"]) {
    const series=macroSeries(frame);
    series.history(data,dailyQuotes(data,frame),0);
    series.update(quote);
    const next=series.update({...quote,volume:22,price:97}).at(-1);
    assert.equal(next.volume,frame==="D"?22:122);
    assert.equal(next.through,"2026-12-29");
    assert.equal(next.close,97);
    assert.equal(next.previousClose,frame==="D"?92:undefined);
    assert.equal(series.update({...quote,date:"2026-12-28T23:29:59Z"}).at(-1).close,97);
    assert.equal(data.rows.length,1);
  }
});

test("new quotes move the active candle without inventing older minutes or reverting to slower history",()=>{
  const start=time("2026-12-28T05:00")/1000;
  const data={symbol:"DXY",interval:"1m",regular:[[start,start+86400]],rows:[[start,107,108,105,106,null]]};
  const series=macroSeries("1m");
  series.history(data,intraday(data,"1m",false),0);
  const quote={price:105.5,date:"2026-12-28T05:10:02Z"};
  series.update(quote);
  const bars=series.update({price:107,date:"2026-12-28T05:10:17Z"});
  assert.equal(bars.length,2);
  assert.equal(bars[1].open,105.5);
  assert.equal(bars[1].high,107);
  series.history(data,intraday(data,"1m",false),60000);
  assert.equal(series.update(quote).at(-1).close,107);
  const corrected={...data,rows:[...data.rows,[start+600,105,109,105,108,31]]};
  series.update({price:107,date:"2026-12-28T05:11:02Z"});
  series.history(corrected,intraday(corrected,"1m",false),120000);
  const repaired=series.update();
  assert.equal(repaired.at(-2).volume,31);
  assert.equal(repaired.at(-2).high,109);
  assert.equal(repaired.at(-1).close,107);
});

test("chart and sidebar share a batch, ignore stale responses and isolate per-symbol failures",async t=>{
  let now=time("2026-12-28T15:00");
  t.mock.method(Date,"now",()=>now);
  const requests=[];
  const quote={date:"2026-12-27T18:35:00-05:00",price:4.81};
  t.mock.method(globalThis,"fetch",async url=>{
    requests.push(url.searchParams.get("symbols"));
    if (requests.length===1) return Response.json({US02Y:quote});
    return Response.json({US02Y:{...quote,date:"2026-12-26"}});
  });
  const read=macroReader("https://example.com",new AbortController().signal);
  const [a,b,c]=await Promise.all([read("US02Y"),read("US02Y"),read("SI=F")]);
  assert.deepEqual(requests,["US02Y,SI=F"]);
  assert.equal(a,b);
  assert.equal(c,undefined);
  const next=read.next("US02Y");
  assert.equal(next-now,15000);
  now+=11000;
  assert.equal(await read("US02Y"),a);
  assert.equal(read.next("US02Y"),next);
  assert.equal(requests.length,1);
  assert.equal(await read("US02Y",true),undefined);
  assert.equal(await read("US02Y"),a);
});

test("Worker only requests selected contracts and caches for less than one refresh cycle",async t=>{
  const urls=[];
  const original=globalThis.caches;
  globalThis.caches={default:{match:async()=>null,put:async()=>{}}};
  t.after(()=>{if(original) globalThis.caches=original; else delete globalThis.caches;});
  t.mock.method(globalThis,"fetch",async url=>{
    urls.push(decodeURIComponent(url.pathname).split("/").at(-1));
    const meta={symbol:"HG=F",shortName:"Copper",instrumentType:"FUTURE",regularMarketPrice:4.23,
      chartPreviousClose:4.24,regularMarketTime:1798452360};
    return Response.json({chart:{result:[{meta}]}});
  });
  const fetchQuote=query=>worker.fetch(new Request("https://example.com/macro?symbols="+query),{},{waitUntil(){}});
  assert.equal((await fetchQuote("UNKNOWN")).status,400);
  const response=await fetchQuote("HG%3DF");
  assert.deepEqual(urls,["HG=F"]);
  assert.equal(response.headers.get("cache-control"),"public, max-age=10");
  assert.equal((await response.json())["HG=F"].price,4.23);
});
