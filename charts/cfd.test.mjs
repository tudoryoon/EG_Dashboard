import {test} from "node:test";
import assert from "node:assert/strict";
import {cfdBars,cfdQuote,cfdReader} from "./cfd.js";
import {catalog,indexCfds,search} from "./series.js";
import {etfGroup,indexGroup,regularQuote} from "./watchlist.js";
import {watchGroups} from "./watch-editor.js";
import {timeTargets} from "./layouts.js";

const at=Date.parse("2026-12-29T00:25:06Z");
function tick(symbol,stamp=at) {
  return {symbol,description:indexCfds.get(symbol).instrument,exchange:"INDEX",
    timestamp:new Date(stamp).toISOString(),marketState:"open",stale:false,
    bid:110,ask:111,mid:110.5,last:0,dayDiffPercent:0.29};
}

test("pinned index references keep their original ETF and index sessions, separate from the CFD feed",()=>{
  const groups=watchGroups([indexGroup,etfGroup,{key:"macro",items:[]}],
    {custom:[{key:"own",label:"Mine"}],symbols:{own:["USTEC","CALF"],"chart-cfds":["IWM","^IXIC"]}});
  assert.deepEqual(groups.map(g=>g.key),["chart-cfds","chart-etfs","own","macro"]);
  assert.deepEqual(groups[0].items.map(i=>i.ticker),["US30","US500","USTEC","IWM","SOXX","^IXIC"]);
  assert.deepEqual([...indexCfds.keys()],["US30","US500","USTEC"]);
  assert.deepEqual(groups[1].items.map(i=>i.ticker),["CALF","SCHD"]);
  assert.deepEqual(groups[2].items,[{ticker:"USTEC"},{ticker:"CALF",needsPrice:true}]);
  const items=catalog({rows:[{ticker:"IWM"}]},{items:[{symbol:"^NDX",label:"Nasdaq-100",isIndex:true},
    {symbol:"^IXIC",label:"Nasdaq Composite",isIndex:true}]},{SOXX:"Semiconductor ETF"});
  assert.equal(search(items,"나스닥100")[0].symbol,"^NDX");
  assert.equal(search(items,"US100")[0].symbol,"USTEC");
  const state={active:0,layout:"1",panels:[{ticker:"USTEC",frame:"D"}]};
  assert.equal(timeTargets(state,items,false)[0].extended,false);
  for (const ticker of ["IWM","SOXX","^IXIC"]) {
    state.panels[0].ticker=ticker;
    assert.equal(timeTargets(state,items,false)[0].extended,ticker!=="^IXIC");
  }
});

test("index reference returns exclude pre/post trades and label the US close date",()=>{
  const open=Date.parse("2026-12-28T14:30Z")/1000,close=open+390*60;
  const data={regular:[[open,close]],previousClose:100,regularPrice:125,regularAt:close*1000,
    rows:[[open-30,95,95,95,95],[close-1,100,124,100,124],[close+60,133,133,133,133]]};
  const quote=regularQuote(data,at);
  assert.equal(quote.date,"2026-12-28");
  assert.equal(quote.price,125);
  assert.equal(quote.pct,25);
  assert.equal(regularQuote({...data,rows:[data.rows[0]]},at),null);
  const stale=regularQuote(data,Date.parse("2026-12-29T15:40Z"));
  assert.equal(stale.stale,true);
  assert.equal(stale.pct,null);
});

test("a CFD is never live on missing, mismatched, stale, regressing or closed quotes",()=>{
  const row=tick("USTEC"),live=cfdQuote("USTEC",row,null,at);
  assert.equal(live.price,110.5);
  assert.equal(live.pct,.29);
  assert.equal(cfdQuote("USTEC",null,null,at),null);
  for (const bad of [undefined,tick("US500"),{...row,mid:0},{...row,stale:true},
    {...row,description:"Nasdaq Composite"},tick("USTEC",at-1),{...row,marketState:"closed"}]) {
    const result=cfdQuote("USTEC",bad,live,at);
    assert.ok(result.stale);
    assert.equal(result.pct,null);
  }
  assert.ok(cfdQuote("USTEC",row,null,at+61000).stale);
  assert.ok(cfdQuote("USTEC",{...row,marketState:"closed"},null,at).closed);
});

test("panels and watchlist share one batch per 15 seconds, including after US trading hours",async()=>{
  let time=at,requests=0;
  const read=cfdReader(new AbortController().signal,async url=>{
    requests++;
    const symbols=new URL(url).searchParams.getAll("symbols");
    assert.deepEqual(symbols,["US30","US500","USTEC"]);
    if (requests===3) throw new Error("offline");
    return {ok:true,json:()=>Object.fromEntries(symbols.map(s=>[s,tick(s,time)]))};
  },()=>time);
  const snapshots=await Promise.all(["USTEC","US30","US500","USTEC"].map(s=>read(s)));
  assert.ok(snapshots.every(s=>s.stamp===at));
  time+=14999;
  await read("US30");
  assert.equal(requests,1);
  time++;
  assert.equal((await read("US30")).stamp,time);
  assert.equal(requests,2);
  time+=15000;
  assert.ok((await read("US30")).stale);
});

test("native candles sort by UTC, refresh highs and lows, and never invent exchange volume",async()=>{
  let time=at;
  const reader=cfdReader(new AbortController().signal,async url=>{
    const {searchParams}=new URL(url);
    const bar=openTime=>({openTime,open:104,high:108,low:102,close:107,volume:0,tickVolume:500});
    const interval=searchParams.get("interval");
    const bars=interval==="1d" ? [bar("2026-12-29T00:00Z"),bar("2026-12-28T00:00Z")] :
      [bar("2026-12-29T00:25Z"),bar("2026-12-29T00:24Z")];
    if (searchParams.get("limit")==="3") bars[0].high=115;
    return {ok:true,json:()=>({symbol:"US30",interval,bars})};
  },()=>time);
  const live=cfdQuote("US30",tick("US30"),null,at);
  const raw=await reader.history("US30","1m");
  const bars=cfdBars(raw,"1m",live);
  assert.equal(bars.at(-1).high,110.5);
  assert.equal(bars.at(-1).volume,undefined);
  assert.equal(raw.at(-1).high,108);
  time+=15000;
  const updated=await reader.history("US30","1m");
  assert.equal(updated.at(-1).high,115);
  assert.equal(updated.length,2);
  const daily=await reader.history("US30","D");
  for (const frame of ["D","W","M"]) {
    const series=cfdBars(daily,frame,live);
    assert.equal(series.length,frame==="D"?2:1);
    assert.equal(series.at(-1).close,110.5);
  }
});
