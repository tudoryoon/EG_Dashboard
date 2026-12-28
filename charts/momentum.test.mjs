import {test} from "node:test";
import assert from "node:assert/strict";
import {dailyMomentum,decodeRanks,momentumDefaults,periods,projectMomentum,upgradeIndicators} from "./momentum.js";

const dates=Array.from({length:8},(_,i)=>"2026-12-0"+(i+1));
const raw={...momentumDefaults,mode:"raw"};
const ranks={"1m":[20,50,60,40,null,70,80,40],"3m":Array(8).fill(50),"6m":Array(8).fill(30)};
const signals=config=>dailyMomentum(dates,ranks,config).map(r=>r.cross?.side||0);

test("daily RS uses five complete ranks, crosses survive ties but not missing data",()=>{
  assert.deepEqual(signals(raw),[0,0,1,-1,0,0,0,-1]);
  assert.deepEqual(signals({...raw,crosses:false}),Array(8).fill(0));
  const data={...ranks,"1m":[10,20,20,70,80,90,80,80]};
  const rows=dailyMomentum(dates,data,momentumDefaults);
  assert.deepEqual(rows.map(r=>r["1m"]),[undefined,undefined,undefined,undefined,40,56,68,80]);
  assert.equal(rows[5].cross.side,1);
  assert.equal(rows[5].cross.value,56);
  assert.ok(dailyMomentum(dates,ranks,momentumDefaults).every(r=>r["1m"]===undefined));
});

test("only the selected pair can cross, independent of selection order",()=>{
  assert.deepEqual(signals({...raw,lines:[["6m"],["1m"]]}),[0,1,0,0,0,0,0,0]);
  assert.deepEqual(signals({...raw,lines:[["1m"],["3m"],["6m"]]}),Array(8).fill(0));
  assert.deepEqual(signals({...raw,lines:[["1m"]]}),Array(8).fill(0));
});

test("intraday RS never sees a future close or repeats the signal on every bar",()=>{
  const rows=dailyMomentum(dates,ranks,raw);
  const bars=["2026-12-03T15:00Z","2026-12-04T15:00Z","2026-12-04T16:00Z"].map(time=>({through:Date.parse(time)}));
  const result=projectMomentum(bars,rows);
  assert.deepEqual(result.map(x=>x["1m"]),[50,60,60]);
  assert.deepEqual(result.map(x=>x.cross?.side),[undefined,1,undefined]);
  const weekly=projectMomentum([{timestamp:Date.parse(dates[0]),through:dates[3]}],rows);
  assert.equal(weekly[0].cross.side,-1);
  assert.equal(weekly[0].date,dates[3]);
});

test("rank byte order and legacy settings",()=>{
  const bytes=Uint8Array.from(periods.flatMap((_,i)=>[i+1,0]));
  const data=decodeRanks(Buffer.from(bytes).toString("base64"),2);
  assert.deepEqual(data["3m"],[4,null]);
  assert.throws(()=>decodeRanks("AAAA",2));
  const upgraded=upgradeIndicators({WilderRSI:{enabled:true,lines:[[21,"#234567"]]}});
  assert.equal(upgraded.WilderRSI.enabled,false);
  assert.equal(upgraded.WilderRSI.lines[0][0],21);
  assert.equal(upgraded.RSMomentum.enabled,true);
  upgraded.RSMomentum.enabled=false;
  assert.equal(upgradeIndicators(upgraded).RSMomentum.enabled,false);
  assert.equal(momentumDefaults.enabled,true);
});
