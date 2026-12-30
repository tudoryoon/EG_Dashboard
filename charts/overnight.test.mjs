import {test} from "node:test";
import assert from "node:assert/strict";
import {extendedWindow,stockHours} from "./stock-hours.js";
import {boatsQuote,pageQuote} from "../automation/chart-quotes/boats.mjs";
import {liveSeries,pollDelay} from "./live.js";
import {displayDay,tradingDate} from "./ranges.js";
import {nightSeries,nightFeed,extendedQuotes} from "../automation/chart-quotes/night.mjs";
import {sessionFeed} from "../automation/chart-quotes/live.mjs";

const ms=s=>Date.parse(s+"Z");
const now=ms("2026-12-28T04:39:00");
const hours=stockHours(now);
const stamp=ms("2026-12-28T04:38:39.772");
const quotes={FormattedQuoteResult:{FormattedQuote:[{code:0,countryCode:"US",type:"STOCK",
  symbol:"ANT",currencyCode:"USD",last:"157.05",change:"+4.14",last_time:"2026-12-24",
  ExtendedMktQuote:{last:"156.65",last_time:new Date(stamp).toISOString(),volume:"1,387,579"}}]}};
const minute=(tradeTimeinMills,price)=>({tradeTimeinMills,open:price,high:price,low:price,close:price,volume:120});
const chart={barData:{symbol:"ANT.O",exchange:{country:"US"},priceBars:[
  minute(ms("2026-12-26T08:20"),670),minute(ms("2026-12-28T02:00"),156.77),
  minute(ms("2026-12-28T04:38"),156.73),minute(now+60000,187)]}};
const base={timestamp:ms("2026-12-24T16:00"),through:"2026-12-24",close:157.05,open:155,high:159,low:153};

test("BOATS requires a current overnight print and the matching US regular close",()=>{
  const session=extendedWindow(now);
  const row={symbol:"ANT",currency:"USD",overnightMarketSource:"BOATS Real Time Price",
    overnightMarketTime:ms("2026-12-28T01:13")/1000,overnightMarketPrice:{raw:156.05},
    regularMarketTime:ms("2026-12-24T18:00")/1000,regularMarketPrice:{raw:157.05}};
  const text=JSON.stringify({body:JSON.stringify({quoteSummary:{result:[{price:row}]}})});
  assert.deepEqual(pageQuote(text,"ANT",session,now),{at:ms("2026-12-28T01:13"),price:156.05,close:157.05,source:"BOATS"});
  assert.equal(pollDelay(ms("2027-06-07T00:10"),true),15000);
  assert.equal(stockHours(ms("2027-06-07T00:10")).session,"야간");
  for (const bad of [{symbol:"OTHER"},{overnightMarketSource:"Delayed"},{regularMarketTime:0},
    {overnightMarketPrice:null},{overnightMarketTime:(session.start-1000)/1000},{overnightMarketTime:now/1000+1}])
    assert.equal(boatsQuote({...row,...bad},"ANT",session,now),null);
});

test("an older BOATS sale wins, missing symbols alone fall back, and both charts can switch back",async()=>{
  const print={at:ms("2026-12-28T01:13"),price:156.05,close:157.05,source:"BOATS"};
  const boats=async symbol=>symbol==="ANT"?print:null;
  const requests=[];
  const backup=async url=>{
    requests.push(url);
    if (url.hostname==="quote.cnbc.com") return quotes;
    if (url.hostname==="ts-api.cnbc.com") return chart;
    return {data:[]};
  };
  assert.deepEqual(await extendedQuotes(["ANT"],now,backup,boats),{ANT:print});
  const feed=interval=>nightFeed("ANT",interval,hours,backup,()=>now,boats);
  const daily=await feed("live"),minutes=await feed("live1m");
  assert.equal(requests.length,0);
  assert.equal(daily.rows[0][5],null);
  const mixed=await extendedQuotes(["ANT","OTHER"],now,backup,boats);
  assert.equal(requests[0].searchParams.get("symbols"),"OTHER");
  assert.equal(mixed.ANT.source,"BOATS");
  for (const [frame,data] of [["D",daily],["1m",minutes]]) {
    const series=liveSeries([base],frame,true);
    const fallback=await nightFeed("ANT",data.interval,hours,backup,()=>now,async()=>{throw new Error("timeout")});
    assert.equal(series(data).at(-1).close,156.05);
    assert.equal(series(fallback).at(-1).close,156.65);
    const restored=series(data);
    assert.equal(restored.at(-1).close,156.05);
    assert.equal(restored.at(-1).high,156.05);
    assert.equal(restored.length,2);
  }
});

test("charts and watchlist agree on the newest overnight sale, not the provider response time",async()=>{
  const clock=ms("2026-12-30T08:02");
  const row={...quotes.FormattedQuoteResult.FormattedQuote[0],symbol:"ANET",last:"232.72",
    last_time:"2026-12-29",ExtendedMktQuote:{last:"235.78",last_time:"2026-12-30T01:32:22.208-0500",volume:"6,465"}};
  const sale={symbol:"ANET",lastSalePrice:"$234.44",netChange:"+1.72",previousClosePrice:234.69,
    lastTradeTimestamp:"Dec 30, 2026 2:59 AM ET",lastTradeTimestampDateTime:"2026-12-30T03:02:00-05:00"};
  const read=async url=>{
    if (url.hostname==="quote.cnbc.com") return {FormattedQuoteResult:{FormattedQuote:[row]}};
    if (url.hostname==="ts-api.cnbc.com") return null;
    return {data:[sale]};
  };
  const snapshot=async()=> (await extendedQuotes(["ANET"],clock,read)).ANET;
  const watch=await snapshot();
  assert.deepEqual(watch,{price:234.44,close:232.72,at:ms("2026-12-30T07:59"),source:"Nasdaq"});
  for (const interval of ["live","live1m"]) {
    const feed=await nightFeed("ANET",interval,stockHours(clock),read,()=>clock);
    assert.equal(feed.nightSource,watch.source);
    assert.equal(feed.previousClose,watch.close);
    assert.equal(feed.rows.at(-1)[0]*1000,watch.at);
    assert.equal(feed.rows.at(-1)[4],watch.price);
    assert.equal(feed.rows.at(-1)[5],interval==="live"?6465:null);
  }
  const cnbc={barData:{symbol:"ANET.K",exchange:{country:"US"},priceBars:[minute(watch.at,234.25)]}};
  const payload={FormattedQuoteResult:{FormattedQuote:[{...row,feedSymbol:"ANET.K"}]}};
  const first=nightSeries("ANET","live1m",stockHours(clock),clock,payload,cnbc,watch);
  assert.deepEqual(first.rows,[[watch.at/1000,234.25,234.44,234.25,234.44,120]]);
  const later={...watch,at:watch.at+60000,price:234.51};
  const move=liveSeries([base],"1m",true);
  move(first);
  const second=nightSeries("ANET","live1m",stockHours(clock),clock,payload,null,later);
  assert.deepEqual(move(second).slice(-2).map(b=>b.close),[234.44,234.51]);
  assert.equal(move(first),null);
  const third={...second,tickOnly:false,rows:[[later.at/1000+60,235,235,235,235,null]]};
  assert.deepEqual(move(third).slice(-3).map(b=>b.close),[234.44,234.51,235]);
  for (const label of ["Dec 30, 2026 1:32 AM ET","Dec 30, 2026 3:03 AM ET","Dec 29, 2026 2:59 AM ET",null]) {
    sale.lastTradeTimestamp=label;
    assert.equal((await snapshot()).price,235.78);
  }
  sale.lastTradeTimestamp="Dec 30, 2026 2:59 AM ET";
  sale.netChange="+22";
  assert.equal((await snapshot()).price,235.78);
  sale.netChange="+1.72";
  sale.symbol="WRONG";
  assert.equal((await snapshot()).price,235.78);
});

test("Nasdaq batches include ETFs, respect summer midnight and isolate unavailable batches",async()=>{
  const clock=ms("2027-06-08T04:35");
  const symbols=Array.from({length:42},(_,i)=>"T"+i);
  const records=symbols.map(symbol=>({...quotes.FormattedQuoteResult.FormattedQuote[0],symbol,
    last_time:"2027-06-07",subType:"Exchange Traded Fund",ExtendedMktQuote:{
      last_time:"2027-06-07T21:51:05-04:00",last:"156.98"}}));
  const requests=[];
  const read=async url=>{
    if (url.hostname==="quote.cnbc.com") return {FormattedQuoteResult:{FormattedQuote:records}};
    const keys=url.searchParams.getAll("symbol");
    requests.push(keys);
    if (keys[0]==="T20|etf") throw new Error("unavailable");
    return {data:keys.map(key=>({symbol:key.split("|")[0],lastSalePrice:"$158.05",netChange:"+1.00",
      lastTradeTimestamp:key==="T0|etf"?"Jun 7, 2027 11:55 PM ET":"Jun 8, 2027 12:02 AM ET"}))};
  };
  const watch=await extendedQuotes(symbols,clock,read);
  assert.deepEqual(requests.map(keys=>keys.length),[20,20,2]);
  assert.equal(watch.T0.at,ms("2027-06-08T03:55"));
  assert.equal(watch.T19.at,ms("2027-06-08T04:02"));
  assert.equal(watch.T20.price,156.98);
  assert.equal(watch.T41.price,158.05);
});

test("night hours follow ET across midnight, DST, weekends and the holiday reopening",()=>{
  assert.equal(hours.date,"2026-12-28");
  assert.equal(hours.nightStart*1000,ms("2026-12-28T01:00"));
  assert.equal(stockHours(ms("2026-12-28T05:30")).nightStart,hours.nightStart);
  assert.equal(stockHours(ms("2026-12-28T09:00")).session,"프리마켓");
  assert.equal(stockHours(ms("2026-12-25T03:00")).session,null);
  assert.equal(stockHours(ms("2026-12-26T03:00")).session,null);
  assert.equal(stockHours(ms("2027-06-07T01:00")).session,"야간");
  assert.equal(stockHours(ms("2027-06-07T08:00")).session,"프리마켓");
  assert.equal(pollDelay(now,true),15000);
  assert.ok(pollDelay(now,false)>15000);
});

test("overnight combines the correct symbol's current minutes and quote without double counting",()=>{
  const data=nightSeries("ANT","live",hours,now,quotes,chart);
  assert.equal(data.closeChange.toFixed(2),"2.71");
  assert.deepEqual(data.rows,[[stamp/1000,156.77,156.77,156.65,156.65,1387579]]);
  assert.equal(nightSeries("NVDA","live",hours,now,quotes,chart),null);
  assert.equal(nightSeries("ANT","live",hours,now+86400000,null,null),null);
  assert.equal(nightSeries("ANT","live",hours,now,null,chart).rows[0][5],240);
  const daily=liveSeries([base],"D",true);
  const preview=daily(data).at(-1);
  assert.equal(preview.through,"2026-12-28");
  assert.equal(preview.session,"야간");
  assert.equal(preview.regularClose,157.05);
  assert.equal(preview.liveAt,stamp);
  assert.equal(daily(data).at(-1).volume,1387579);
  const tick=nightSeries("ANT","live",hours,now,quotes,null);
  assert.equal(daily(tick).at(-1).open,156.77);
  assert.equal(daily(tick).at(-1).volume,1387579);
  assert.equal(base.close,157.05);
  assert.equal(liveSeries([base],"D",false)(data).at(-1),base);
});

test("intraday KST dates and US trading dates remain independent; night bars survive premarket",()=>{
  const data=nightSeries("ANT","live1m",hours,now,quotes,chart);
  const series=liveSeries([{timestamp:ms("2026-12-24T21:59"),through:ms("2026-12-24T21:59")}],"1m",true);
  const bars=series(data);
  assert.equal(displayDay(bars[0]),"2026-12-25");
  assert.equal(tradingDate(bars[0],false),"2026-12-24");
  assert.equal(displayDay(base),"2026-12-24");
  assert.equal(tradingDate(bars.at(-1),false),"2026-12-28");
  assert.equal(bars.at(-1).regularClose,157.05);
  const pre={symbol:"ANT",interval:"live1m",regular:data.regular,previousClose:157.05,
    rows:[[ms("2026-12-28T09:01")/1000,157,157,157,157,null]]};
  assert.deepEqual(series(pre).slice(1).map(b=>b.session),["야간","야간","프리마켓"]);
  assert.equal(series(pre).length,4);
});

test("ANT early close: extended change uses the same day's regular close, not the prior bar",()=>{
  const start=ms("2026-12-24T14:30")/1000,end=start+210*60;
  const meta={symbol:"ANT",exchangeTimezoneName:"America/New_York",dataGranularity:"1m",
    regularMarketTime:end+1,regularMarketPrice:157.05,previousClose:152.91,
    currentTradingPeriod:{regular:{start,end},post:{end:end+7*3600}}};
  const prices=[157.05,157.80,157.861];
  const result={meta,timestamp:[end-60,end+14280,end+14398],indicators:{quote:[
    {open:prices,high:prices,low:prices,close:prices}]}};
  for (const frame of ["D","W","M","1m","15m"]) {
    const data=sessionFeed(result,"ANT",frame.endsWith("m")?"live1m":"live",now);
    const bar=liveSeries([base],frame,true)(data).at(-1);
    assert.equal(bar.session,"애프터마켓");
    assert.equal(bar.regularClose,157.05);
    assert.equal(((bar.close/bar.regularClose-1)*100).toFixed(2),"0.52");
  }
});

test("switching off night quotes after midnight uses the last completed Yahoo session",()=>{
  const start=ms("2026-12-24T14:30")/1000,end=start+210*60;
  const meta={symbol:"ANT",exchangeTimezoneName:"America/New_York",dataGranularity:"1m",
    regularMarketTime:end+1,regularMarketPrice:157.05,
    tradingPeriods:{regular:[[{start,end}]],post:[[{start:end,end:end+7*3600}]]},
    currentTradingPeriod:{pre:{start:hours.open-19800},regular:{start:hours.open,end:hours.open+23400}}};
  const prices=[157.05,157.861];
  const result={meta,timestamp:[end-60,end+14398],indicators:{quote:[
    {open:prices,high:prices,low:prices,close:prices}]}};
  for (const interval of ["live","live1m"]) {
    const data=sessionFeed(result,"ANT",interval,ms("2026-12-28T05:17"));
    assert.deepEqual(data.regular,[[start,end]]);
    const bar=liveSeries([base],interval==="live"?"D":"1m",false)(data).at(-1);
    assert.equal(bar.close,157.05);
  }
  meta.regularMarketTime=hours.open;
  assert.throws(()=>sessionFeed(result,"ANT","live",ms("2026-12-28T05:17")),/No session trades/);
});
