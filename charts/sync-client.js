import {baseKey,workspaceKey,presetsKey,drawingKey,clean,capture,merge,equal,limit} from "./sync-data.js";
import {snapshot} from "./layouts.js";
import {includeSma10} from "./sma.js";

const endpoint = "https://eg-charts.tmdals2008.workers.dev/sync";
const sessionKey = "eg.charts.pair.v1";
const read = key=>JSON.parse(localStorage.getItem(key));
const session = ()=>read(sessionKey);
const encode = value=>JSON.stringify(value);

async function call(action,token,params={}) {
  const headers = {"content-type":"application/json"};
  if (token) headers.authorization = "Bearer "+token;
  const response = await fetch(endpoint,{
    method:"POST",credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(12000),
    headers,body:encode({action,...params})
  });
  if (!response.ok) throw Object.assign(new Error(action),{status:response.status});
  return response.json();
}

function localData() {
  const workspace = read(workspaceKey);
  const presets = read(presetsKey)||[];
  const drawings = {};
  for (const key of Object.keys(localStorage)) if (drawingKey.test(key)) drawings[key] = read(key);
  return {workspace,presets,drawings,data:capture(workspace,presets,drawings)};
}

// IndexedDB has its own quota. Never start pairing unless the local snapshot
// committed successfully. Device credentials are not part of an export.
async function backups(snapshot) {
  const db = await new Promise((resolve,reject)=>{
    const request = indexedDB.open("eg-chart-backups",1);
    request.onupgradeneeded = ()=>request.result.createObjectStore("copies",{autoIncrement:true});
    request.onsuccess = ()=>resolve(request.result);
    request.onerror = ()=>reject(request.error);
  });
  try {
    return await new Promise((resolve,reject)=>{
      const tx = db.transaction("copies",snapshot?"readwrite":"readonly");
      const store = tx.objectStore("copies");
      const req = snapshot ? store.add(snapshot) : store.getAll();
      tx.oncomplete = ()=>resolve(req.result);
      tx.onabort = ()=>reject(tx.error);
    });
  } finally {db.close();}
}
export async function exportCopies() {
  const url = URL.createObjectURL(new Blob([encode(await backups())],{type:"application/json"}));
  const link = document.createElement("a");
  link.href=url;link.download="eg-charts-backup.json";link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function bounded(data) {
  if (new TextEncoder().encode(encode(data)).length>limit) throw Object.assign(new Error(),{status:413});
  return data;
}
function commit(entries) {
  const old = [];
  try {
    for (const [key,value] of entries) {
      const previous = localStorage.getItem(key);
      localStorage.setItem(key,encode(value));
      old.push([key,previous]);
    }
  } catch (error) {
    for (const [key,value] of old.reverse()) {
      if (value===null) localStorage.removeItem(key);
      else localStorage.setItem(key,value);
    }
    throw error;
  }
}

function applyLocal(local,data,credentials) {
  const entries = [];
  const {workspace} = local;
  if (!equal(local.data.styles,data.styles.slice(0,workspace.panels.length)) || !equal(local.data.recent,data.recent)) {
    workspace.panels.forEach((p,i)=>Object.assign(p,data.styles[i],{recent:data.recent}));
    entries.push([workspaceKey,workspace],[baseKey,workspace.panels[0]]);
  }
  if (!equal(local.data.presets,data.presets) || local.presets.length!==data.presets.length)
    entries.push([presetsKey,data.presets]);
  for (const key of new Set([...Object.keys(local.data.drawings),...Object.keys(data.drawings)])) {
    if (!equal(local.data.drawings[key],data.drawings[key])) entries.push([key,data.drawings[key]||[]]);
  }
  commit([...entries,[sessionKey,credentials]]);
  return entries.map(([key])=>key);
}

function pairedStyles(local,remote) {
  if (equal(local.data.styles,remote.styles.slice(0,local.data.styles.length))) return;
  const name = "연결 전 설정 "+new Date().toISOString().slice(0,19).replace("T"," ");
  local.data = capture(local.workspace,[{name,state:snapshot(local.workspace)},...local.presets],local.drawings);
}

const errors = {
  400:"설정 형식 또는 코드를 확인하세요",401:"연결이 만료됐어요",409:"다시 동기화 중",
  410:"코드 만료 또는 이미 사용됨",413:"동기화 용량 초과 · 로컬 유지",429:"잠시 후 다시 시도하세요"
};

export function syncClient({signal,paused,changed,status}) {
  let running = false, timer, pending = false, busy = false;
  const lock = task=>navigator.locks ? navigator.locks.request(sessionKey,task) : task();
  function report(message,inviting) {
    if (!signal.aborted) status(message,inviting);
  }
  function failed(error) {
    report(errors[error.status] || (error.name==="QuotaExceededError" ? "저장 공간 부족 · 로컬 유지" :
      !navigator.onLine ? "오프라인 · 연결 시 재시도" : "동기화 지연 · 로컬 유지"));
  }

  async function run() {
    const account = session();
    if (!account || signal.aborted) return;
    const {token,revision,base} = account;
    const reply = await call("read",token,{revision});
    if (signal.aborted || session()?.token!==token) return;
    if (paused()) {schedule(1500);return;}
    const done = ()=>report(reply.devices>1 ? reply.devices+"대 · 동기화 완료" : "1대 · 연결 대기",reply.inviting);
    if (!pending && !reply.data && base) return done();
    const remote = clean(reply.data||base);
    // Normalize the common ancestor as well: a default change must not
    // look like a competing edit to a preset renamed/edited on another device.
    const upgraded=includeSma10(remote.styles,remote.presets);
    if (base) includeSma10(base.styles,base.presets);
    const local = localData();
    const input = {...local};
    if (!base) pairedStyles(input,remote);
    // Deliberate removals leave an empty array. A missing browser key is
    // not a deletion request: restore it from the server instead.
    const ancestor = base && {...base,drawings:Object.fromEntries(
      Object.entries(base.drawings).filter(([key])=>Object.hasOwn(local.drawings,key))
    ),presets:localStorage.getItem(presetsKey)===null ? [] : base.presets};
    const combined = bounded(merge(ancestor,input.data,remote));
    const next = {token,revision:reply.revision,base:remote};
    const keys = applyLocal(local,combined,next);
    if (keys.length) changed(keys);
    pending = false;
    if (upgraded || !equal(combined,remote)) {
      try {
        const saved = await call("write",token,{revision:next.revision,data:combined});
        if (session()?.token===token)
          commit([[sessionKey,{token,revision:saved.revision,base:combined}]]);
      } catch (error) {
        pending = true;
        if (error.status===409) schedule(700);
        throw error;
      }
    }
    done();
  }
  async function poll() {
    if (signal.aborted || document.hidden || busy || !connected()) return;
    if (running) {schedule(1200);return;}
    running = true;
    try {await lock(run);} catch (error) {failed(error);}
    finally {running=false;}
  }
  function schedule(delay=650) {
    clearTimeout(timer);
    if (!signal.aborted) timer = setTimeout(poll,delay);
  }
  function connected() {
    try {return !!localStorage.getItem(sessionKey);} catch {return false;}
  }
  function notify() {
    if (!connected()) return;
    pending=true;report("저장 중");schedule();
  }
  async function pair(action,code) {
    if (busy) return;
    busy=true;
    report("연결 중");
    try {
      return await lock(async()=>{
        let account = session();
        if (action==="disconnect") {
          if (!account) return;
          try {await call("disconnect",account.token);}
          catch(error) {if (error.status!==401) throw error;}
          localStorage.removeItem(sessionKey);
          report("이 기기에 저장");
          return;
        }
        if (account && action==="join") throw new Error("Already paired");
        if (!account) {
          const {workspace,presets,drawings,data} = localData();
          bounded(data);
          await backups({date:new Date().toISOString(),workspace,presets,drawings,first:read(baseKey)});
          const joining = action==="join";
          const {token} = await call(joining?"join":"create",null,joining?{code}:{data});
          account={token,revision:joining?0:1,base:joining?null:data};
          commit([[sessionKey,account]]);
          pending=true;
        }
        if (action==="invite") {
          const invitation = await call("invite",account.token);
          report("연결 대기");
          return invitation;
        }
        report("동기화 중");
      });
    } catch (error) {failed(error);}
    finally {busy=false;schedule(0);}
  }
  const resume = ()=>{if (connected()&&!document.hidden) {pending=true;schedule(0);}};
  window.addEventListener("online",resume,{signal});
  document.addEventListener("visibilitychange",resume,{signal});
  window.addEventListener("storage",e=>{
    if (e.key===sessionKey) report(connected()?"기기 동기화":"이 기기에 저장");
    else if (connected() && (e.key===workspaceKey||e.key===presetsKey||drawingKey.test(e.key))) {
      changed([e.key]);notify();
    }
  },{signal});
  const interval = setInterval(poll,15000);
  signal.addEventListener("abort",()=>{clearInterval(interval);clearTimeout(timer);},{once:true});
  resume();
  return {connected,notify,pair,resume,
    style:i=>connected()?session()?.base?.styles[i]:null};
}
