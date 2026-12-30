// Yahoo's chart feed has fulldayPrice but no overnight trade time. The
// public quote page identifies BOATS, the print and its regular close.
const raw=value=>value?.raw ?? value;

export function boatsQuote(row,symbol,session,now) {
  if (session?.session!=="야간" || row?.symbol!==symbol || row.currency!=="USD" ||
      (row.overnightMarketSource ?? row.quoteSourceName)!=="BOATS Real Time Price") return null;
  const at=raw(row.overnightMarketTime)*1000;
  const closeAt=raw(row.regularMarketTime)*1000;
  const price=raw(row.overnightMarketPrice),close=raw(row.regularMarketPrice);
  if (!(price>0 && close>0 && Number.isFinite(price) && Number.isFinite(close)) ||
      !(at>=session.start && at<=now && closeAt<session.start) ||
      new Date(closeAt).toISOString().slice(0,10)!==session.closeDate) return null;
  const change=raw(row.regularMarketChange);
  const quote={at,price,close,source:"BOATS"};
  if (Number.isFinite(change) && close>change) quote.closeChange=change/(close-change)*100;
  return quote;
}

export function pageQuote(text,symbol,session,now) {
  const payload=JSON.parse(JSON.parse(text).body);
  const row=payload.quoteSummary?.result?.[0]?.price ?? payload.quoteResponse?.result?.find(r=>r.symbol===symbol);
  return boatsQuote(row,symbol,session,now);
}

async function fetchBoats(symbol,session) {
  const response=await fetch("https://finance.yahoo.com/quote/"+symbol+"/",{
    headers:{"User-Agent":"Mozilla/5.0 (compatible; EG-Dashboard/1.0)","Accept":"text/html"},
    signal:AbortSignal.timeout(4500)
  });
  if (!response.ok) throw new Error("Yahoo HTTP "+response.status);
  let text="",quote;
  const html=new HTMLRewriter().on('script[data-sveltekit-fetched][data-url*="/finance/quote"]',{
    text(chunk) {
      text+=chunk.text;
      if (!chunk.lastInTextNode) return;
      try {
        const result=pageQuote(text,symbol,session,Date.now());
        if (result && (!quote || result.at>quote.at)) quote=result;
      } catch { /* Ignore unrelated page data. */ }
      text="";
    }
  });
  await html.transform(response).body.pipeTo(new WritableStream());
  if (!quote) console.warn("BOATS no print",symbol,response.redirected,new URL(response.url).hostname);
  return quote;
}

// One short-lived, symbol-specific snapshot shared by charts and watchlists.
export function boatsReader(request,ctx) {
  return async (symbol,session)=>{
    const key=new URL("/boats/"+session.start+"/"+symbol,request.url).href;
    const cached=await caches.default.match(key);
    if (cached) return cached.json();
    const value=await fetchBoats(symbol,session).catch(error=>{
      console.warn("BOATS unavailable",symbol,error.message);
      return null;
    });
    ctx.waitUntil(caches.default.put(key,Response.json(value,{headers:{"cache-control":"public, max-age=10"}})));
    return value;
  };
}
