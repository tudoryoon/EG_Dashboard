import {macroWatch,macroDelay} from "./macro.js";

// Coalesce simultaneous requests from visible panels and the sidebar. A closed
// market can stay out of the next batch without losing its last known quote.
export function macroReader(origin,signal) {
  const cache=new Map(), pending=new Map(), batch=new Set(), due=new Map();
  async function flush() {
    const symbols=[...macroWatch.keys()].filter(key=>batch.has(key));
    batch.clear();
    let next={};
    try {
      const url=new URL("/macro",origin);
      if (symbols.length<macroWatch.size) url.searchParams.set("symbols",symbols.join(","));
      const response=await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(12000)])});
      if (response.ok) next=await response.json();
    } catch { /* Retain the most recent successful data in each view. */ }
    for (const symbol of symbols) {
      const quote=next?.[symbol];
      const prev=cache.get(symbol);
      const stamp=Date.parse(quote?.date);
      const valid=Number.isFinite(quote?.price) && Number.isFinite(stamp) && !(prev?.stamp>stamp);
      if (valid) cache.set(symbol,{quote,stamp});
      pending.get(symbol).resolve(valid ? quote : undefined);
      pending.delete(symbol);
    }
  }
  function read(symbol,force=false) {
    if (!macroWatch.has(symbol) || signal.aborted) return Promise.resolve();
    if (pending.has(symbol)) return pending.get(symbol).promise;
    const now=Date.now(),saved=cache.get(symbol);
    if (!force && saved && now<due.get(symbol)) return Promise.resolve(saved.quote);
    due.set(symbol,now+macroDelay(symbol,now));
    let resolve;
    const promise=new Promise(done=>{resolve=done;});
    pending.set(symbol,{promise,resolve});
    if (!batch.size) setTimeout(flush,20);
    batch.add(symbol);
    return promise;
  }
  // A panel opened between watchlist ticks joins the existing schedule.
  read.next=symbol=>due.get(symbol);
  return read;
}
