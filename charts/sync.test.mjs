import {test} from "node:test";
import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";
import {capture,clean,merge} from "./sync-data.js";
import {includeSma10} from "./sma.js";
import {syncRequest} from "./sync-worker.js";

const key = "eg.chart.v1.NVDA.D.regular";
const line = value=>({name:"horizontalStraightLine",color:"#3482ff",points:[{value,timestamp:101}]});
const indicator = (name,n)=>({name,enabled:true,lines:[[n,"#123456"]]});
function profile(n,values) {
  const indicators = {MA:indicator("SMA",n),EMA:indicator("EMA",12),
    VOL:{...indicator("거래량",10),up:"#124321",down:"#112233"},WilderRSI:indicator("RSI",14)};
  const panel = {indicators,ticker:"NVDA",frame:"D",extended:false,ink:"#3482ff",dark:true,recent:["NVDA"]};
  const workspace = {panels:[panel],active:0,layout:"1"};
  return capture(workspace,[{name:"Daily",state:workspace}],{[key]:values.map(line)});
}
test("saved split charts get SMA 10 once, retaining custom colors, six existing lines and drawings",()=>{
  const data=profile(12,[2,5]);
  const saved=data.presets[0].state;
  saved.layout="2";
  saved.panels.push(structuredClone(saved.panels[0]));
  const orig=[5,15,20,50,100,200].map(n=>[n,"#112233"]);
  saved.panels[0].indicators.MA.lines=structuredClone(orig);
  saved.panels[1].indicators.MA=indicator("SMA",10);
  data.styles[0].indicators.MA.enabled=false;
  assert.ok(includeSma10(data.styles,data.presets));
  const upgraded=clean(data);
  assert.deepEqual(upgraded.styles[0].indicators.MA.lines.map(([p])=>p),[10,12]);
  assert.equal(upgraded.styles[0].indicators.MA.enabled,true);
  const [a,b]=upgraded.presets[0].state.panels;
  assert.deepEqual(a.indicators.MA.lines,[[10,"#ef4848"],...orig]);
  assert.deepEqual(b.indicators.MA.lines,[[10,"#123456"]]);
  assert.deepEqual(upgraded.drawings[key],[line(2),line(5)]);
  a.indicators.MA.lines.shift();
  b.indicators.MA.enabled=false;
  assert.equal(includeSma10(upgraded.styles,upgraded.presets),false);
  assert.deepEqual(a.indicators.MA.lines,orig);
  assert.equal(b.indicators.MA.enabled,false);
  a.indicators.MA.lines.push([25,"#aaaaff"],[30,"#ffaaaa"]);
  assert.throws(()=>clean(upgraded));
});

test("first pairing combines legacy drawings and colliding presets, keeping device layout private",()=>{
  const desktop = profile(25,[1,2,2]), phone = profile(15,[1,4]);
  desktop.styles.push(desktop.styles[0]);
  const result = merge(null,phone,desktop);
  assert.deepEqual(result.drawings[key],[1,2,2,4].map(line));
  assert.deepEqual(result.presets.map(p=>p.name),["Daily","Daily (2)"]);
  assert.deepEqual(result.styles,desktop.styles);
  assert(!("dark" in result.presets[0].state.panels[0]));
  assert(!("layout" in result) && !("ticker" in result.styles[0]));
  assert.deepEqual(merge(result,result,result),result);
});
test("offline edits only remove known shapes, simultaneous moves and independent indicators survive",()=>{
  const before=profile(20,[1]),phone=profile(20,[2]),desktop=profile(50,[3]);
  phone.styles[0].indicators.EMA.enabled=false;
  const out=merge(before,phone,desktop);
  assert.deepEqual(out.drawings[key],[3,2].map(line));
  assert.equal(out.styles[0].indicators.MA.lines[0][0],50);
  assert.equal(out.styles[0].indicators.EMA.enabled,false);
  assert.deepEqual(merge(before,profile(20,[]),profile(20,[1,4])).drawings[key],[line(4)]);
  assert.deepEqual(merge(before,before,profile(20,[])).drawings,{});
  assert.deepEqual(merge(before,profile(20,[]),before).drawings,{});
});
test("RS period selection survives sync and rejects duplicated or invalid keys",()=>{
  const data=profile(20,[]);
  const cfg=data.styles[0].indicators.RSMomentum;
  cfg.lines[1][0]="6m";
  cfg.mode="raw";
  assert.deepEqual(clean(data).styles[0].indicators.RSMomentum,cfg);
  cfg.lines[1][0]="1m";
  assert.throws(()=>clean(data));
  cfg.lines[1][0]="9m";
  assert.throws(()=>clean(data));
});
test("do not accept unrecognized indicators or non-chart storage keys",()=>{
  const data = profile(15,[1]);
  data.drawings["eg.chart.v1.workspace"]=[];
  assert.throws(()=>clean(data));
  data.drawings={};
  data.styles[0].indicators.MA.name="<div>";
  assert.throws(()=>clean(data));
});
function service(t) {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("./sync.sql",import.meta.url),"utf8"));
  t.after(()=>db.close());
  const env = {PAIR_LIMIT:{limit:()=>({success:true})},CHARTS:{
    prepare(query) {
      const st = db.prepare(query);
      return {bind:(...args)=>({first:()=>st.get(...args),run:()=>({meta:st.run(...args)})})};
    },
    batch(queries) {
      db.exec("BEGIN");
      try {const results=queries.map(q=>q.run());db.exec("COMMIT");return results;}
      catch(error){db.exec("ROLLBACK");throw error;}
    }
  }};
  return async (action,token,params={},origin="https://tudoryoon.github.io")=>{
    const req=new Request("https://eg-charts.tmdals2008.workers.dev/sync",{method:"POST",
      headers:{origin,"content-type":"application/json",authorization:"Bearer "+token},
      body:JSON.stringify({action,...params})});
    const res=await syncRequest(req,env);
    return {status:res.status,...(res.status===403?{}:await res.json())};
  };
}
test("D1 pairing is one-time, isolated, revision-checked and revocable",async t=>{
  const api=service(t), data=profile(25,[10]);
  const {token}=await api("create",null,{data});
  assert.ok(token);
  assert.equal((await api("read",null)).status,401);
  assert.equal((await api("read",token,{},"https://example.net")).status,403);
  const {code:expired}=await api("invite",token);
  const {code}=await api("invite",token);
  assert.equal((await api("read",token)).inviting,true);
  assert.equal((await api("join",null,{code:expired})).status,410);
  const phone=await api("join",null,{code});
  assert.equal((await api("read",token)).devices,2);
  assert.equal((await api("read",token)).inviting,false);
  assert.ok(phone.token && phone.token!==token);
  assert.equal((await api("join",null,{code})).status,410);
  assert.deepEqual((await api("read",phone.token)).data,data);
  assert.equal((await api("read",phone.token,{revision:1})).data,null);
  const next = profile(30,[10,20]);
  assert.equal((await api("write",phone.token,{data:next,revision:1})).revision,2);
  assert.equal((await api("write",token,{data,revision:1})).status,409);
  assert.deepEqual((await api("read",token)).data,next);
  await api("disconnect",phone.token);
  assert.equal((await api("read",token)).devices,1);
  assert.equal((await api("read",phone.token)).status,401);
  assert.deepEqual((await api("read",token)).data,next);
  await api("disconnect",token);
  assert.equal((await api("read",token)).status,401);
});
