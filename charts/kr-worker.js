const headers = {"access-control-allow-origin":"https://tudoryoon.github.io"};
export function krDaily(result,symbol,now=Date.now()) {
  const {meta,timestamp,indicators} = result;
  if (meta.symbol!==symbol || meta.currency!=="KRW" || meta.exchangeTimezoneName!=="Asia/Seoul" ||
      meta.dataGranularity!=="1d") throw new Error("Mismatched market");
  const out={symbol,dates:[],values:[],opens:[],highs:[],lows:[],volume:[]};
  const q=indicators.quote[0];
  for (let i=0;i<timestamp.length;i++) {
    const date = new Date(timestamp[i]*1000+9*3600000).toISOString().slice(0,10);
    const o=q.open[i], h=q.high[i], l=q.low[i], c=q.close[i];
    if (Date.parse(date+"T15:30:00+09:00")>now || !(l>0 && o>=l && c>=l && o<=h && c<=h) ||
        date<=out.dates.at(-1)) continue;
    out.dates.push(date);
    out.opens.push(o);out.highs.push(h);out.lows.push(l);out.values.push(c);
    out.volume.push(q.volume?.[i]??null);
  }
  if (!out.dates.length) throw new Error("Missing daily candles");
  return out;
}
export async function koreanRequest(url,ctx) {
  const symbol=url.searchParams.get("symbol");
  if (!["005930.KS","000660.KS"].includes(symbol)) return new Response(null,{status:400,headers});
  url.search=new URLSearchParams({symbol});
  const saved=await caches.default.match(url.href);
  if (saved) return saved;
  try {
    const response=await fetch("https://query1.finance.yahoo.com/v8/finance/chart/"+symbol+"?interval=1d&range=2y",
      {headers:{"User-Agent":"Mozilla/5.0 (compatible; EG-Dashboard/1.0)"},signal:AbortSignal.timeout(9500)});
    if (!response.ok) throw new Error("History unavailable");
    const {chart}=await response.json();
    const daily=Response.json(krDaily(chart.result[0],symbol),{headers:{...headers,"cache-control":"public, max-age=300"}});
    ctx.waitUntil(caches.default.put(url.href,daily.clone()));
    return daily;
  } catch {return new Response(null,{status:502,headers});}
}
