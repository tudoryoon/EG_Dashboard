// Keep a bounded set of recent series. Do not retain an entire second copy of RS.
export function recentSeries(limit) {
  const entries = new Map();
  let count = 0;
  return (key,create)=>{
    if (entries.has(key)) {
      const value = entries.get(key);
      entries.delete(key);
      entries.set(key,value);
      return value;
    }
    const bars = create();
    if (!bars.length || bars.length > limit) return bars;
    while (count+bars.length > limit) {
      const first = entries.keys().next().value;
      count -= entries.get(first).length;
      entries.delete(first);
    }
    count += bars.length;
    entries.set(key,bars);
    return bars;
  };
}

// Multiple panels and resolutions can subscribe to one Yahoo series. A short
// grace period lets a 15m -> 30m switch rejoin an in-flight 15m request.
export function quoteCache(download, now=Date.now) {
  const pending = new Map(), fresh = new Map();
  return function get(symbol,interval,signal,force=false) {
    const key = symbol+":"+interval;
    if (signal.aborted) return Promise.reject(signal.reason);
    const cached = fresh.get(key);
    const ttl=["live","live1m","night","night1m"].includes(interval) ? 8000 : 45000;
    if (!force && cached && now()-cached.time < ttl) return Promise.resolve(cached.value);
    fresh.delete(key);
    let task = pending.get(key);
    if (!task || task.controller.signal.aborted) {
      const controller = new AbortController();
      task = {controller,users:0};
      pending.set(key,task);
      const timeout = setTimeout(()=>controller.abort(),12500);
      task.promise = download(symbol,interval,controller.signal,force).then(value=>{
        if (controller.signal.aborted) throw controller.signal.reason;
        if (!value.rows?.length || (interval!=="1d" && !value.regular?.length)) throw new Error("No quotes");
        fresh.set(key,{value,time:now()});
        if (fresh.size>18) fresh.delete(fresh.keys().next().value);
        return value;
      }).finally(()=>{
        clearTimeout(timeout);
        clearTimeout(task.cleanup);
        if (pending.get(key)===task) pending.delete(key);
      });
    }
    clearTimeout(task.cleanup);
    task.users++;
    const release = ()=>{
      if (--task.users===0 && pending.get(key)===task) {
        task.cleanup = setTimeout(()=>task.controller.abort(),100);
      }
    };
    signal.addEventListener("abort",release,{once:true});
    return task.promise.finally(()=>signal.removeEventListener("abort",release));
  };
}
