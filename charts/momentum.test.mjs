import {test} from "node:test";
import assert from "node:assert/strict";
import {ratingIndicator} from "./rating.js";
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

test("composite rating defaults on, independently of momentum and saved RSI settings",()=>{
  const old={RSMomentum:{...momentumDefaults,enabled:false},WilderRSI:{enabled:true}};
  const upgraded=upgradeIndicators(old);
  assert.equal(upgraded.RSRating.enabled,true);
  assert.equal(upgraded.RSMomentum.enabled,false);
  assert.equal(upgraded.WilderRSI.enabled,true);
  upgraded.RSRating.enabled=false;
  assert.equal(upgradeIndicators(upgraded).RSRating.enabled,false);
  assert.equal(upgradeIndicators(old).RSRating.enabled,true);
});

test("composite overlay uses completed daily scores on its own scale, leaving breaks for missing ranks",()=>{
  const rows=[1,99,null,50].map((rating,i)=>({date:dates[i],rating}));
  const extendData={rows,color:()=>"#333"};
  const bars=rows.map(({date})=>({timestamp:Date.parse(date),through:date}));
  const result=ratingIndicator.calc(bars,{extendData});
  assert.deepEqual(result.map(r=>r.rating),[1,99,null,50]);
  const intraday=ratingIndicator.calc([{through:Date.parse(dates[1]+"T15:00Z")}],{extendData});
  assert.equal(intraday[0].rating,1);
  const points=[];
  const ctx={setLineDash:d=>assert.deepEqual(d,[4,4]),beginPath(){},stroke(){},
    moveTo:(x,y)=>points.push(["M",x,y]),lineTo:(x,y)=>points.push(["L",x,y])};
  ratingIndicator.draw({indicator:{result,extendData},ctx,visibleRange:{from:0,to:4},
    bounding:{height:200},xAxis:{convertToPixel:i=>i}});
  assert.deepEqual(points,[["M",0,188],["L",1,30],["M",3,109]]);
  assert.deepEqual(ratingIndicator.figures,[]);
});
