import test from "node:test";
import assert from "node:assert/strict";
import {catalog} from "./series.js";
import {describeSymbol,rangePosition} from "./watch-detail.js";

const rs={updatedAt:"2026-12-28",rows:[
  {ticker:"MSFT",name:"Microsoft Corporation",marketCap:3444788106897,rsRatingAll:49,atr21Pct:2.84},
  {ticker:"QQQ",name:"Invesco QQQ Trust",marketCap:266785170282,rsRatingAll:42},
  {ticker:"IPO",name:"New listing",rsRatingAll:60,rsProvisional:true,asOfDate:"2026-12-24"}
]};
const items=catalog(rs,{items:[{symbol:"^IXIC",label:"Nasdaq Composite",isIndex:true}]},
  {QQQ:"Invesco QQQ Trust",BUG:"Cybersecurity ETF"});
const briefing={sectorPanels:[
  {label:"M7",items:[{ticker:"MSFT"}]},
  {label:"클라우드",items:[{ticker:"MSFT"}]},
  {label:"메모리",items:[{ticker:"000660.KS",priceDate:"2026-12-29",marketCap:821358508316692}]}
]};

test("watch detail uses RS snapshot metrics and all briefing sectors",()=>{
  const profile=describeSymbol(items.get("MSFT"),briefing);
  assert.equal(profile.category,"M7 · 클라우드");
  assert.equal(profile.asOf,rs.updatedAt);
  assert.deepEqual(profile.facts,[["시가총액","$3.44T"],["RS Rating",49],["ATR 21D","2.84%"]]);
  const ipo=describeSymbol(items.get("IPO"));
  assert.equal(ipo.asOf,"2026-12-24");
  assert.deepEqual(ipo.facts,[["시가총액","—"],["RS 잠정",60],["ATR 21D","—"]]);
});

test("watch detail keeps local KRW units and never uses a fund value as company market cap",()=>{
  const kr=describeSymbol(items.get("000660.KS"),briefing);
  assert.deepEqual(kr.facts,[["시가총액","821.36조 원"]]);
  assert.equal(kr.asOf,"2026-12-29");
  assert.equal(kr.unit,"");
  for(const ticker of ["QQQ","BUG","^IXIC","USTEC","US10Y"]) {
    assert.ok(!describeSymbol(items.get(ticker),briefing).facts.some(([label])=>label==="시가총액"));
  }
});

test("the marker uses the selected bar, ignoring flat or incomplete prices",()=>{
  const bar={low:80,high:100,close:85};
  assert.equal(rangePosition(bar),25);
  assert.equal(rangePosition({...bar,close:100}),100);
  for(const value of [null,{}, {...bar,closeOnly:true},{...bar,close:105},{low:2,high:2,close:2}])
    assert.equal(rangePosition(value),null);
});
