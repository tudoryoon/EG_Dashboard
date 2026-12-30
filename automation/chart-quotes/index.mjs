// Independent public price reader. No tokens, user credentials or dispatcher bindings.
import {macro,macroWatch} from "../../charts/macro.js";
import {sessionFeed} from "./live.mjs";
import {extendedQuotes,nightFeed} from "./night.mjs";
import {boatsReader} from "./boats.mjs";
import {stockHours} from "../../charts/stock-hours.js";
import {jsonFeed,marketDaily,marketSnapshot,treasuryBars,treasuryUrl} from "./markets.mjs";

const ORIGIN = "https://tudoryoon.github.io";
const ranges = new Map([["1m", "5d"], ["5m", "1mo"], ["15m", "1mo"], ["60m", "6mo"], ["1d","5y"]]);
const headers = { "access-control-allow-origin": ORIGIN, "x-content-type-options": "nosniff" };
const liveInterval=interval=>interval==="live" || interval==="live1m";

export function quoteRequest(symbol, interval) {
  const market = macro.get(symbol);
  const live=liveInterval(interval);
  if ((live ? !!market : !ranges.has(interval)) || (!market && !/^([A-Z]{1,6}(-[A-Z])?|\^(GSPC|IXIC|NDX|DJI|RUT|SOX))$/.test(symbol ?? ""))) return null;
  if (market?.tradeweb && !market.source) return treasuryUrl(symbol,interval);
  const url = new URL("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(market?.source || symbol));
  url.search = new URLSearchParams(live ? {interval:"1m",range:"1d"} : {interval, range: ranges.get(interval)});
  if (interval!=="1d") url.searchParams.set("includePrePost","true");
  return url;
}

export function extract(result, symbol, interval, now=Date.now()) {
  const {meta, timestamp, indicators} = result;
  const market = macro.get(symbol);
  const daily = interval==="1d";
  const zone = market?.yield || symbol==="^VIX" ? "America/Chicago" : "America/New_York";
  if (meta.symbol !== (market?.source || symbol) || meta.exchangeTimezoneName !== zone ||
      (meta.dataGranularity !== interval && !(interval === "60m" && meta.dataGranularity === "1h")) ||
      !timestamp?.length || (!daily && !meta.tradingPeriods)) {
    throw new Error("No matching US sessions");
  }
  const q = indicators.quote[0];
  const periods = meta.tradingPeriods;
  const regular = daily ? [] : (periods.regular ?? periods).flat().map(p => [p.start, p.end]);
  const session = meta.currentTradingPeriod?.regular;
  if (daily ? !(session?.end > session?.start) : !regular.length) throw new Error("No regular session");
  const rows = [];
  let liveAt;
  for (let i = 0; i < timestamp.length; i++) {
    const active=daily && timestamp[i]>=session.start && session.end*1000>now;
    if (active && !symbol.endsWith("=F")) continue;
    const o = q.open[i], h = q.high[i], l = q.low[i], c = q.close[i];
    if (!(l > 0 && o >= l && c >= l && o <= h && c <= h && timestamp[i] > 0)) continue;
    let time=timestamp[i];
    if (active && meta.regularMarketTime>=session.start) {
      liveAt=meta.regularMarketTime*1000;
      // A futures session starts the evening before its trade date.
      const local=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York",year:"numeric",
        month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).format(liveAt);
      time=Date.parse(local.slice(0,10)+"T00:00Z")/1000+(Number(local.slice(-2))>=18?86400:0);
      if (rows.length && Math.floor(rows.at(-1)[0]/86400)===time/86400) rows.pop();
    } else if (active) continue;
    rows.push([time, o, h, l, c, q.volume?.[i] ?? null]);
  }
  if (!rows.length) throw new Error("No candles");
  return {symbol, interval, regular, rows,liveAt};
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin");
    if (origin && origin !== ORIGIN) return new Response(null, {status: 403});
    if (url.pathname==="/extended" && request.method==="GET") {
      const symbols=[...new Set((url.searchParams.get("symbols")||"").split(","))].sort();
      if (symbols.length>48 || symbols.some(s=>!/^[A-Z]{1,6}(-[A-Z])?$/.test(s)))
        return new Response(null,{status:400,headers});
      url.search=new URLSearchParams({symbols:symbols.join(",")});
      const cache=caches.default;
      const cached=await cache.match(url.href);
      if (cached) return cached;
      try {
        const response=Response.json(await extendedQuotes(symbols,Date.now(),jsonFeed,boatsReader(request,ctx)),{
          headers:{...headers,"cache-control":"public, max-age=10"}});
        ctx.waitUntil(cache.put(url.href,response.clone()));
        return response;
      } catch {
        return Response.json({error:"extended_unavailable"},{status:502,headers});
      }
    }
    const symbol = url.searchParams.get("symbol"), interval = url.searchParams.get("interval");
    const source = quoteRequest(symbol, interval);
    const snapshot = url.pathname==="/macro";
    const selection=snapshot && url.searchParams.get("symbols")?.split(",");
    const symbols=snapshot ? [...macroWatch.keys()].filter(s=>!selection || selection.includes(s)) : [];
    if (snapshot && !symbols.length) return new Response(null,{status:400,headers});
    if (request.method !== "GET" || (!snapshot && (url.pathname !== "/bars" || !source))) {
      return new Response(null, {status: 400, headers});
    }
    const night=!snapshot && liveInterval(interval) && !symbol.startsWith("^") &&
      url.searchParams.get("extended")==="1" ? stockHours(Date.now()) : null;
    url.search = snapshot ? new URLSearchParams({symbols:symbols.join(",")}) : new URLSearchParams({symbol, interval});
    if (night?.session==="야간") url.searchParams.set("extended","1");
    const cache = caches.default;
    const cached = await cache.match(url.href);
    if (cached) return cached;
    try {
      const market = macro.get(symbol);
      const treasury=market?.tradeweb;
      const history=async()=>extract((await jsonFeed(source)).chart.result[0],symbol,interval);
      const macroDay=interval==="1d" && macroWatch.has(symbol);
      let data;
      if (snapshot) data=await marketSnapshot(symbols);
      else if (liveInterval(interval)) {
        if (night?.session==="야간") data=await nightFeed(symbol,interval,night,jsonFeed,Date.now,boatsReader(request,ctx));
        if (!data) data=sessionFeed((await jsonFeed(source)).chart.result[0],symbol,interval);
      }
      else if (treasury) data=await treasuryBars(symbol,interval,market.source ? history() : null);
      else if (macroDay) data=await marketDaily(symbol,history());
      else data=await history();
      const ttl = snapshot || liveInterval(interval) ? 10 : interval==="1d" && !macroDay ? 300 : 45;
      const response = Response.json(data, {headers: {...headers, "cache-control": "public, max-age="+ttl}});
      ctx.waitUntil(cache.put(url.href, response.clone()));
      return response;
    } catch (error) {
      console.warn(symbol, interval, error.message);
      return Response.json({error: "intraday_unavailable"}, {status: 502, headers});
    }
  },
};
