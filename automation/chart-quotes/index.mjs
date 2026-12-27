// Independent public price reader. No tokens, user credentials or dispatcher bindings.
import {macro} from "../../charts/macro.js";

const ORIGIN = "https://tudoryoon.github.io";
const ranges = new Map([["1m", "5d"], ["5m", "1mo"], ["15m", "1mo"], ["60m", "6mo"], ["1d","5y"]]);
const headers = { "access-control-allow-origin": ORIGIN, "x-content-type-options": "nosniff" };

export function quoteRequest(symbol, interval) {
  const market = macro.get(symbol);
  if (!ranges.has(interval) || (!market && !/^([A-Z]{1,6}(-[A-Z])?|\^(GSPC|IXIC|NDX|DJI|RUT|SOX))$/.test(symbol ?? ""))) return null;
  const url = new URL("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(market?.source || symbol));
  url.search = new URLSearchParams({interval, range: ranges.get(interval)});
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
  for (let i = 0; i < timestamp.length; i++) {
    // Yahoo can append a live trade to daily history. Only label completed bars as closes.
    if (daily && timestamp[i]>=session.start && session.end*1000>now) continue;
    const o = q.open[i], h = q.high[i], l = q.low[i], c = q.close[i];
    if (!(l > 0 && o >= l && c >= l && o <= h && c <= h && timestamp[i] > 0)) continue;
    rows.push([timestamp[i], o, h, l, c, q.volume?.[i] ?? null]);
  }
  if (!rows.length) throw new Error("No candles");
  return {symbol, interval, regular, rows};
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin");
    if (origin && origin !== ORIGIN) return new Response(null, {status: 403});
    const symbol = url.searchParams.get("symbol"), interval = url.searchParams.get("interval");
    const source = quoteRequest(symbol, interval);
    if (request.method !== "GET" || url.pathname !== "/bars" || !source) {
      return new Response(null, {status: 400, headers});
    }
    url.search = new URLSearchParams({symbol, interval});
    const cache = caches.default;
    const cached = await cache.match(url.href);
    if (cached) return cached;
    try {
      const upstream = await fetch(source, {headers: {"User-Agent": "Mozilla/5.0 (compatible; EG-Dashboard/1.0)", Accept: "application/json"},
        signal: AbortSignal.timeout(9500)});
      if (!upstream.ok) throw new Error("Provider " + upstream.status);
      const {chart} = await upstream.json();
      const data = extract(chart.result[0], symbol, interval);
      const response = Response.json(data, {headers: {...headers, "cache-control": "public, max-age="+(interval==="1d" ? 300 : 45)}});
      ctx.waitUntil(cache.put(url.href, response.clone()));
      return response;
    } catch (error) {
      console.warn(symbol, interval, error.message);
      return Response.json({error: "intraday_unavailable"}, {status: 502, headers});
    }
  },
};
