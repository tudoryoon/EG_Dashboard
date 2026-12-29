import {layouts} from "./layouts.js";
import {intervals} from "./series.js";
import {periods,upgradeIndicators} from "./momentum.js";
import {lineLimit} from "./sma.js";

export const baseKey = "eg.chart.v1";
export const workspaceKey = baseKey+".workspace";
export const presetsKey = baseKey+".presets";
export const drawingKey = /^eg\.chart\.v1\.[A-Za-z0-9^_.=/-]{1,50}\.(1m|5m|15m|30m|60m|240m|D|W|M)\.(all|regular)$/;
export const equal = (a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const limit = 512*1024;
const names = {MA:"SMA",EMA:"EMA",VOL:"거래량",RSRating:"RS Rating",RSMomentum:"RS 모멘텀",WilderRSI:"RSI"};

function check(ok) {
  if (!ok) throw new TypeError("Invalid chart record");
}
function ticker(s) {
  check(typeof s==="string" && /^[A-Za-z0-9^_.=/-]{1,50}$/.test(s));
  return s;
}
function color(s) {
  check(typeof s==="string" && /^#[0-9a-f]{6}$/i.test(s));
  return s;
}
function style(panel) {
  const indicators = {};
  const source = upgradeIndicators(panel.indicators);
  for (const [id,name] of Object.entries(names)) {
    const input = source[id];
    check(input.name===name && typeof input.enabled==="boolean");
    if (id==="RSRating") {
      indicators[id]={name,enabled:input.enabled,lines:[]};
      continue;
    }
    if (id==="RSMomentum") {
      const {mode,enabled,crosses}=input;
      check(["sma5","raw"].includes(mode) && typeof crosses==="boolean");
      check(input.lines.length>0 && input.lines.length<=periods.length);
      const lines=input.lines.map(([key,c])=>{
        check(periods.includes(key));
        return [key,color(c)];
      });
      check(new Set(lines.map(([key])=>key)).size===lines.length);
      indicators[id]={name,enabled,mode,crosses,lines};
      continue;
    }
    check(input.lines.length>0 && input.lines.length<=lineLimit(id));
    const lines = input.lines.map(([period,c])=>{
      check(Number.isInteger(period) && period>=1 && period<=1000);
      return [period,color(c)];
    });
    indicators[id] = {name,enabled:input.enabled,lines};
    if (id==="MA" && input.sma10Applied===true) indicators[id].sma10Applied=true;
    if (id==="VOL") Object.assign(indicators[id],{up:color(input.up),down:color(input.down)});
  }
  return {indicators,ink:color(panel.ink)};
}
function preset({name,state}) {
  const {layout,active,panels} = state;
  check(typeof name==="string" && name.length>0 && name.length<=50);
  check(layouts.includes(layout) && panels.length===[...layout].reduce((sum,n)=>sum+Number(n),0));
  check(Number.isInteger(active) && active>=0 && active<panels.length);
  return {name,state:{layout,active,panels:panels.map(p=>{
    check(Object.hasOwn(intervals,p.frame) && typeof p.extended==="boolean");
    return {ticker:ticker(p.ticker),frame:p.frame,extended:p.extended,...style(p)};
  })}};
}
function drawing({name,points,color:c}) {
  check(["segment","horizontalStraightLine","box","fibonacciLine"].includes(name));
  check(points.length>=1 && points.length<=4);
  return {name,points:points.map(({timestamp,dataIndex,value})=>{
    check(Number.isFinite(value) && Number.isFinite(timestamp??dataIndex));
    return timestamp!=null ? {timestamp,value} : {dataIndex,value};
  }),color:color(c)};
}

// Keep credentials, theme, open tabs, zoom and active layout out of the wire format.
export function clean({v,styles,recent,presets,drawings}) {
  check(v===1 && styles.length>0 && styles.length<=8 && recent.length<=7);
  const records = {};
  for (const [key,value] of Object.entries(drawings)) {
    check(drawingKey.test(key));
    if (value.length) records[key] = value.map(drawing);
  }
  return {v,styles:styles.map(style),recent:recent.map(ticker),presets:presets.map(preset),drawings:records};
}

export function capture(workspace,presets,drawings) {
  const recent = [...new Set(workspace.panels.flatMap(p=>p.recent))].slice(0,7);
  return clean({v:1,styles:workspace.panels,recent,presets,drawings});
}

// Legacy drawings have no IDs. Match identical geometry and color by occurrence;
// moving an endpoint removes only a known old shape and adds its replacement.
function shapes(base=[],local=[],remote=[]) {
  function indexed(records) {
    const counts = new Map();
    return new Map(records.map(record=>{
      const key = JSON.stringify(record);
      const n = (counts.get(key)||0)+1;
      counts.set(key,n);
      return [key+"#"+n,record];
    }));
  }
  const before = indexed(base), here = indexed(local), there = indexed(remote);
  const out = [];
  for (const [id,value] of there) if (!before.has(id)||here.has(id)) out.push(value);
  for (const [id,value] of here) if (!before.has(id)&&!there.has(id)) out.push(value);
  return out;
}
function mergePresets(base,local,remote) {
  if (equal(local,base)) return remote;
  if (equal(remote,base)) return local;
  const byName = list=>new Map(list.map(p=>[p.name,p]));
  const before = byName(base), here = byName(local), there = byName(remote);
  const used = new Set([...here.keys(),...there.keys()]);
  const out = [];
  for (const name of used) {
    const a = before.get(name), b = here.get(name), c = there.get(name);
    if (equal(b,c)||equal(c,a)) {if (b) out.push(b);}
    else if (equal(b,a)) {if (c) out.push(c);}
    else if (!b||!c) out.push(b||c);
    else {
      let i = 2, copy;
      do {copy = name.slice(0,40)+" ("+(i++)+")";} while (used.has(copy));
      out.push(c,{...b,name:copy});
    }
  }
  return out;
}

export function merge(base,local,remote) {
  const drawings = {};
  for (const key of new Set([...Object.keys(remote.drawings),...Object.keys(local.drawings)])) {
    const rows = shapes(base?.drawings[key],local.drawings[key],remote.drawings[key]);
    if (rows.length) drawings[key]=rows;
  }
  const styles = Array.from({length:Math.max(remote.styles.length,local.styles.length)},(_,i)=>{
    const here=local.styles[i], there=remote.styles[i], old=base?.styles[i];
    if (!here || !there || !old) return there||here;
    const merged = structuredClone(there);
    if (here.ink!==old.ink) merged.ink=here.ink;
    for (const key of Object.keys(names))
      if (!equal(here.indicators[key],old.indicators[key])) merged.indicators[key]=here.indicators[key];
    return merged;
  });
  const recent = !base || equal(local.recent,base.recent) ? remote.recent.concat(local.recent) :
    local.recent.concat(remote.recent);
  return {v:1,styles,recent:[...new Set(recent)].slice(0,7),
    presets:mergePresets(base?.presets||[],local.presets,remote.presets),drawings};
}
