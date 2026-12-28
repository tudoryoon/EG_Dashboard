import {history} from "../series.js";
import {recentSeries} from "../cache.js";
import {decodeRanks} from "../momentum.js";

const pages = "https://tudoryoon.github.io/EG_Dashboard/";
const raw = "https://raw.githubusercontent.com/tudoryoon/EG_Dashboard/main/";
const cache = window.caches?.open("eg-history-v1").catch(()=>null);
const catalogKey = "/local/catalog";
const inflight = new Map();
const revisions = new Map();

async function cached(path) {
  try {return await (await (await cache)?.match(path))?.json();} catch {return null;}
}
async function remember(path,value) {
  const db = await cache;
  if (!db) return;
  try {
    await db.put(path,Response.json(value));
    const keys = (await db.keys()).filter(r=>new URL(r.url).pathname!==catalogKey);
    for (const key of keys.slice(0,-28)) await db.delete(key);
  } catch { /* Private browsing or storage quota. */ }
}
export const lastCatalog = ()=>cached(catalogKey);

async function getCatalog(kind) {
  const url = "charts/catalog-"+kind+".json?v="+Math.floor(Date.now()/300000);
  for (const base of [pages,raw]) {
    try {
      const response = await fetch(base+url,{signal:AbortSignal.timeout(8500)});
      if (!response.ok) continue;
      const data = await response.json();
      if (kind==="briefing" && data.sectorPanels?.length) return data;
      if (kind==="etfs" && data.version && data.funds) return data;
      if (data.version && (kind==="rs" ? data.rows?.length && data.historyDates?.length : data.items?.length)) return data;
    } catch { /* Try the other publication endpoint. */ }
  }
  throw new Error("Catalog unavailable");
}

export async function latestCatalog() {
  const [rs,prices,etfs] = await Promise.all([getCatalog("rs"),getCatalog("prices"),
    getCatalog("etfs").catch(async ()=>(await lastCatalog())?.etfs)]);
  const data = {rs,prices,etfs};
  void remember(catalogKey,data);
  return data;
}

export async function briefing() {
  const key="/local/briefing";
  try {
    const data=await getCatalog("briefing");
    void remember(key,data);
    return data;
  } catch {return cached(key);}
}

// During a Pages rollout the catalog and the large file can be served from
// different builds. Try the commits that published the last two catalogs.
async function* sources(path,version) {
  yield pages;
  yield raw;
  if (!navigator.onLine) return;
  const kind = path.includes("-rs-") ? "rs" : "prices";
  if (!revisions.has(version)) {
    const url = "https://api.github.com/repos/tudoryoon/EG_Dashboard/commits?path=charts/catalog-"+kind+".json&per_page=2";
    const request = fetch(url,{signal:AbortSignal.timeout(4000)})
      .then(r=>r.ok ? r.json() : []).catch(()=>[]);
    revisions.set(version,request);
    setTimeout(()=>revisions.delete(version),60000);
  }
  for (const {sha} of await revisions.get(version))
    if (/^[a-f0-9]{40}$/.test(sha)) yield raw.replace("/main/","/"+sha+"/");
}

async function download(path,version,[start,end,stamp]) {
  const key = "/local/history/"+stamp;
  const previous = await cached(key);
  if (previous) return previous;
  for await (const base of sources(path,version)) {
    try {
      const result = await fetch(base+path+"?v="+version,{
        headers:{Range:"bytes="+start+"-"+end},cache:"no-store",signal:AbortSignal.timeout(8500)
      });
      // Never download the whole RS snapshot if a CDN ignores the byte range.
      if (result.status!==206) {await result.body?.cancel();continue;}
      const bytes = await result.arrayBuffer();
      if (bytes.byteLength!==end-start+1) continue;
      const hash = await crypto.subtle.digest("SHA-256",bytes);
      const actual = Array.from(new Uint8Array(hash,0,12),n=>n.toString(16).padStart(2,"0")).join("");
      if (stamp!==actual) continue;
      const value = JSON.parse(new TextDecoder().decode(bytes));
      void remember(key,value);
      return value;
    } catch { /* A rollout or weak connection can interrupt a range response. */ }
  }
  throw new Error("No verified history");
}

export function rankReader(rs) {
  const spans = new Map(rs.rows.map(row=>[row.ticker,row.momentum]));
  const recent = new Map();
  return async symbol=>{
    const span = spans.get(symbol);
    if (!span) return;
    if (recent.has(symbol)) return recent.get(symbol);
    const stamp = span[2];
    if (!inflight.has(stamp)) {
      inflight.set(stamp,download("charts/catalog-rs-ranks.json",rs.momentumVersion,span)
        .finally(()=>inflight.delete(stamp)));
    }
    const ranks=decodeRanks(await inflight.get(stamp),rs.historyDates.length);
    recent.set(symbol,ranks);
    if (recent.size>24) recent.delete(recent.keys().next().value);
    return ranks;
  };
}

export function dailyReader({rs,prices}) {
  const spans = new Map(rs.rows.map(row=>[row.ticker,row.span]));
  const series = recentSeries(36000);
  const records = new Map();
  async function record(symbol,index) {
    const span = index?.span || spans.get(symbol);
    const stamp = span[2];
    let value = records.get(stamp);
    if (!value) {
      if (!inflight.has(stamp)) {
        const source = index ? ["data/market-price-data.js",prices.version] :
          ["data/market-rs-data.js",rs.version];
        inflight.set(stamp,download(...source,span).finally(()=>inflight.delete(stamp)));
      }
      value = await inflight.get(stamp);
      records.set(stamp,value);
      if (records.size>16) records.delete(records.keys().next().value);
    }
    return value;
  }
  async function read(item,frame) {
    const {symbol}=item;
    const value=await record(symbol,item.index);
    return series(symbol+":"+frame,()=>item.index ? history({index:value},rs,frame) :
      history(item,{historyDates:rs.historyDates,histories:{[symbol]:value}},frame));
  }
  read.ratings=async symbol=>spans.has(symbol) ? (await record(symbol)).rsRatingAll : undefined;
  return read;
}
