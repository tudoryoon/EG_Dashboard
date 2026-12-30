import {test} from "node:test";
import assert from "node:assert/strict";
import {liveSeries,pollDelay} from "./live.js";
import {extendedReturn,extendedWindow} from "./stock-hours.js";
import {projectMomentum} from "./momentum.js";
import {quoteCache} from "./cache.js";
import {quoteRequest} from "../automation/chart-quotes/index.mjs";
import {sessionFeed} from "../automation/chart-quotes/live.mjs";

const open=Date.parse("2026-12-24T14:30Z")/1000, close=open+210*60;
const yesterday={timestamp:Date.parse("2026-12-23T16:00Z"),through:"2026-12-23",
  open:7,high:10,low:6,close:8,volume:180};
const pre=[open-60,9,11,9,10,null];
const normal=[open+30,10,14,9,12,100];
const post=[close+300,13,15,12,14,null];
const session=(...rows)=>({interval:"live",symbol:"ABC",regular:[[open,close]],rows});

test("extended returns compare pre-market, after-hours and overnight prints to the regular close",()=>{
  for (const frame of ["D","15m"]) {
    for (const [rows,expected] of [[[pre],"+25.00%"],[[normal,post],"+16.67%"]]) {
      const now=rows.at(-1)[0]*1000;
      const feed={...session(...rows),interval:frame==="D"?"live":"live1m",previousClose:8,regularPrice:12};
      const bar=liveSeries([yesterday],frame,true)(feed).at(-1);
      const quote={price:bar.close,close:bar.regularClose,at:bar.liveAt ?? bar.through};
      assert.equal(extendedReturn(quote,extendedWindow(now),now).text,expected);
    }
  }
  const now=Date.parse("2026-12-30T05:23Z"),window=extendedWindow(now);
  const quote={price:152.33,close:150.34,at:now,closeDate:"2026-12-29"};
  assert.equal(extendedReturn(quote,window,now).text,"+1.32%");
  assert.equal(extendedReturn({...quote,price:45.18,close:45.27},window,now).text,"-0.20%");
  assert.equal(extendedReturn({...quote,price:150.34},window,now).text,"0.00%");
  for (const invalid of [{close:0},{close:undefined},{closeDate:"2026-12-28"},{at:window.start-1},{at:now+1}])
    assert.equal(extendedReturn({...quote,...invalid},window,now),null);
});

test("missing reference prices only fall back to the matching regular close",()=>{
  for (const frame of ["D","15m"]) {
    const feed={...session(pre),interval:frame==="D"?"live":"live1m"};
    const from=date=>{
      const timestamp=Date.parse(date+"T20:59:00Z");
      const bar={...yesterday,session:"정규장",timestamp,through:frame==="D"?date:timestamp};
      return liveSeries([bar],frame,true)(feed).at(-1).regularClose;
    };
    assert.equal(from("2026-12-23"),8);
    assert.equal(from("2026-12-22"),undefined);
  }
});

test("short stock feed uses one day of minute data; macro routes stay separate",()=>{
  for (const interval of ["live","live1m"]) {
    const url=quoteRequest("ABC",interval);
    assert.equal(url.searchParams.get("range"),"1d");
    assert.equal(url.searchParams.get("interval"),"1m");
    assert.equal(url.searchParams.get("includePrePost"),"true");
    assert.equal(quoteRequest("US10Y",interval),null);
    assert.equal(quoteRequest("A&test",interval),null);
  }
});

test("half-day auction belongs to regular close; trailing partial ticks replace price only",()=>{
  const result={meta:{symbol:"ABC",exchangeTimezoneName:"America/New_York",dataGranularity:"1m",
    regularMarketTime:close+1,regularMarketPrice:12,regularMarketVolume:170,
    currentTradingPeriod:{regular:{start:open,end:close},pre:{start:open-19800},post:{end:close+14400}}},
    timestamp:[open-60,open,close-60,close,close+60,close+78],
    indicators:{quote:[{open:[8,9,10,12,13,14],high:[8,11,11,12,13,14],low:[8,9,10,12,13,14],
      close:[8,10,11,12,13,14],volume:[0,100,30,40,0,0]}]}};
  const day=sessionFeed(result,"ABC","live",(close+100)*1000);
  assert.deepEqual(day.rows,[[open-60,8,8,8,8,null],[close-1,9,12,9,12,170],[close+78,13,14,13,14,null]]);
  const minutes=sessionFeed(result,"ABC","live1m",(close+100)*1000);
  assert.deepEqual(minutes.rows.at(-2),[close-1,10,12,10,12,70]);
  assert.throws(()=>sessionFeed(result,"XYZ","live"));
});

test("daily preview is replaceable, never mutates published history or compounds volume",()=>{
  const base=Object.freeze([Object.freeze(yesterday)]);
  const regular=liveSeries(base,"D",false), extended=liveSeries(base,"D",true);
  assert.equal(regular(session(pre)),base);
  assert.equal(extended(session(pre)).at(-1).session,"프리마켓");
  const data=session(pre,normal,post);
  const current=regular(data);
  assert.equal(current.length,2);
  assert.equal(current[1].close,12);
  assert.equal(regular(data)[1].volume,100);
  const after=extended(data).at(-1);
  assert.deepEqual([after.session,after.close,after.volume,after.noExtendedVolume],["애프터마켓",14,100,true]);
  assert.equal(extended(session(pre)),null);
  const tomorrow={...session(normal),regular:[[open+86400,close+86400]],rows:[[open+86400,12,13,12,13,30]]};
  assert.deepEqual(extended(tomorrow).map(b=>b.close),[8,12,13]);
  const rs=projectMomentum(current,[{date:yesterday.through,rating:54,"1m":33,cross:{side:1}}]);
  assert.deepEqual(rs.map(row=>[row.rating,row["1m"]]),[[54,33],[54,33]]);
  assert.equal(rs.at(-1).cross,undefined);
});

test("weekly and monthly previews update existing periods without re-adding prior volume",()=>{
  for (const frame of ["W","M"]) {
    const refresh=liveSeries([yesterday],frame,false);
    for (const volume of [50,100,100]) {
      const bars=refresh(session([...normal.slice(0,5),volume]));
      assert.equal(bars.length,1);
      assert.equal(bars[0].volume,180+volume);
      assert.equal(bars[0].timestamp,yesterday.timestamp);
      assert.equal(bars[0].high,14);
    }
  }
});

test("one-minute snapshots aggregate into longer intervals and filter extended hours",()=>{
  const data={...session(pre,normal,[open+70,12,13,11,12,5],post),interval:"live1m"};
  const prior={timestamp:(open-86400)*1000,through:(open-86400)*1000};
  for (const frame of ["5m","15m","30m","60m","240m"]) {
    const bars=liveSeries([prior],frame,false)(data);
    assert.equal(bars.length,2);
    assert.equal(bars[1].volume,105);
    assert.equal(bars[1].close,12);
  }
  assert.equal(liveSeries([prior],"1m",true)(data).length,5);
});

test("market clock observes DST, weekends, pre/post toggle and cache expires before next poll",async()=>{
  const ms=value=>Date.parse("2026-"+value+"Z");
  assert.equal(pollDelay(ms("07-06T13:30"),false),15000);
  assert.equal(pollDelay(ms("12-28T13:30"),false),300000);
  assert.equal(pollDelay(ms("12-28T13:30"),true),15000);
  assert.equal(pollDelay(ms("12-28T23:30"),true),15000);
  assert.equal(pollDelay(ms("12-26T16:00"),true),300000);
  let time=0,calls=0;
  const get=quoteCache(async()=>session([++calls]),()=>time);
  const {signal}=new AbortController();
  await get("ABC","live",signal);
  time=1000;
  await get("ABC","live",signal);
  assert.equal(calls,1);
  time=15000;
  await get("ABC","live",signal);
  assert.equal(calls,2);
});
