import {test} from "node:test";
import assert from "node:assert/strict";
import {stockHours} from "./stock-hours.js";
import {liveSeries,pollDelay} from "./live.js";
import {displayDay,tradingDate} from "./ranges.js";
import {nightSeries} from "../automation/chart-quotes/night.mjs";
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

test("night hours follow ET across midnight, DST, weekends and the holiday reopening",()=>{
  assert.equal(hours.date,"2026-12-28");
  assert.equal(hours.nightStart*1000,ms("2026-12-28T02:00"));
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
