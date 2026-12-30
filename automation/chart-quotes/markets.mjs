import {macroDay,macroWatch} from "../../charts/macro.js";

const symbols = new Map([["US2Y","US02Y"],["US10Y","US10Y"],["US30Y","US30Y"],[".DXY","DXY"],[".VIX","^VIX"]]);
const treasuryIds = {US02Y:"5093151",US10Y:"5093160",US30Y:"5093168"};
const quoteUrl = new URL("https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol");
quoteUrl.search = new URLSearchParams({symbols:[...symbols.keys()].join("|"),requestMethod:"itv",
  noform:"1",partnerId:"2",fund:"1",exthrs:"1",output:"json"});

export async function jsonFeed(url,timeout=8500) {
  const response = await fetch(url,{headers:{"User-Agent":"Mozilla/5.0 (compatible; EG-Dashboard/1.0)",Accept:"application/json"},
    signal:AbortSignal.timeout(timeout)});
  if (!response.ok) throw new Error("Provider "+response.status);
  return response.json();
}

const numeric = value=>parseFloat(String(value).replaceAll(",",""));
export function parseQuotes(payload) {
  const result = {};
  for (const row of payload.FormattedQuoteResult.FormattedQuote) {
    const symbol=symbols.get(row.symbol);
    if (!symbol || row.code!==0) continue;
    // Bond price and yield have separate fields. Only compare percentage yields.
    if (symbol.startsWith("US") && (row.type!=="BOND" || !row.last?.endsWith("%"))) continue;
    const price=numeric(row.last), previousClose=numeric(row.previous_day_closing);
    const date=row.last_time;
    if (!Number.isFinite(price) || !Number.isFinite(previousClose) || !Number.isFinite(Date.parse(date))) continue;
    result[symbol]={price,previousClose:!date.includes("T") && price===previousClose ? null : previousClose,
      date,source:row.exchange==="Tradeweb"?"Tradeweb · CNBC":"CNBC",
      delayed:String(row.realTime)!=="true"};
    const [open,high,low]=[row.open,row.high,row.low].map(numeric);
    if (low>0 && low<=Math.min(price,open) && high>=Math.max(price,open))
      Object.assign(result[symbol],{open,high,low});
  }
  return result;
}

async function liveQuotes() {
  return parseQuotes(await jsonFeed(quoteUrl));
}

async function future(symbol) {
  // Use the same contract as the chart. Nearby futures can roll on different dates across vendors.
  const url=new URL("https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(symbol));
  url.search = new URLSearchParams({interval:"1d",range:"1d",includePrePost:"true"});
  const {meta,indicators}= (await jsonFeed(url)).chart.result[0];
  const previousClose=meta.previousClose ?? meta.chartPreviousClose;
  if (meta.symbol!==symbol || meta.instrumentType!=="FUTURE" || !Number.isFinite(meta.regularMarketPrice) ||
      !Number.isFinite(previousClose) || !(meta.regularMarketTime>0)) throw new Error("Invalid futures quote");
  const quote={price:meta.regularMarketPrice,previousClose,
    date:new Date(meta.regularMarketTime*1000).toISOString(),source:meta.shortName+" · Yahoo Finance",delayed:true};
  const open=indicators?.quote?.[0]?.open?.at(-1);
  const high=meta.regularMarketDayHigh,low=meta.regularMarketDayLow;
  if (low>0 && low<=Math.min(quote.price,open) && high>=Math.max(quote.price,open))
    Object.assign(quote,{open,high,low,volume:meta.regularMarketVolume});
  return {[symbol]:quote};
}

export async function marketSnapshot(symbols=[...macroWatch.keys()]) {
  const requests=symbols.filter(s=>s.endsWith("=F")).map(future);
  if (symbols.length>requests.length) requests.push(liveQuotes());
  const results=await Promise.allSettled(requests);
  const quotes=Object.assign({},...results.filter(r=>r.status==="fulfilled").map(r=>r.value));
  if (!symbols.some(s=>quotes[s])) throw new Error("No macro quotes");
  return Object.fromEntries(symbols.filter(s=>quotes[s]).map(s=>[s,quotes[s]]));
}

export function treasuryUrl(symbol,interval) {
  const range=interval==="1d"?"6M":interval==="1m"?"1D":"5D";
  return new URL("https://ts-api.cnbc.com/harmony/app/charts/"+range+".json?symbol="+symbol.replace("US02Y","US2Y"));
}

export function treasurySeries({barData},symbol,interval,quote) {
  const daily=interval==="1d";
  const expected=daily?treasuryIds[symbol]:symbol.replace("US02Y","US2Y")+"T=TWEB";
  if (String(barData.symbol)!==expected || !barData.priceBars?.length)
    throw new Error("Unexpected Treasury series");
  const rows=[], sessions=new Set();
  for (const bar of barData.priceBars) {
    const t=bar.tradeTimeinMills/1000;
    const [o,h,l,c]=[bar.open,bar.high,bar.low,bar.close].map(Number);
    if (!(t>0 && l>0 && l<=Math.min(o,c) && h>=Math.max(o,c)) || t<=rows.at(-1)?.[0]) continue;
    if (!daily) {
      const local=String(bar.tradeTime);
      if (!/^\d{14}$/.test(local)) continue;
      sessions.add(t-Number(local.slice(8,10))*3600-Number(local.slice(10,12))*60-Number(local.slice(12)));
    }
    rows.push([t,o,h,l,c,null]);
  }
  if (!rows.length) throw new Error("Empty Treasury history");
  const data={symbol,interval,regular:[...sessions].map(start=>[start,start+86400]),rows,tradeweb:true};
  return daily ? currentDaily(data,quote) : data;
}

function currentDaily(data,quote) {
  const {rows}=data;
  if (quote && Number.isFinite(quote.open) && quote.date.includes("T")) {
    // The Sunday evening New York session belongs to Monday's trading day.
    const day=Date.parse(macroDay(data.symbol,Date.parse(quote.date)))/1000;
    const lastDay=Math.floor(rows.at(-1)[0]/86400)*86400;
    if (day>=lastDay) {
      if (day===lastDay) rows.pop();
      rows.push([day,quote.open,quote.high,quote.low,quote.price,null]);
      return {...data,liveAt:Date.parse(quote.date),previousClose:quote.previousClose,liveSource:quote.source};
    }
  }
  return data;
}

export async function marketDaily(symbol,history) {
  const futures=symbol.endsWith("=F");
  const [data,quotes]=await Promise.all([history,(futures?future(symbol):liveQuotes()).catch(()=>null)]);
  const quote=quotes?.[symbol];
  if (!futures) return currentDaily(data,quote);
  // Yahoo's continuous contract can switch months. Compare with the quoted contract's own prior close.
  if (data.liveAt && quote && Math.abs(data.liveAt-Date.parse(quote.date))<3600000)
    data.previousClose=quote.previousClose;
  return data;
}

// Keep the longer Yahoo back history for 10Y/30Y, without overlapping trading sessions.
export function joinHistory(older,recent) {
  if (!older) return recent;
  if (older.symbol!==recent.symbol || older.interval!==recent.interval) throw new Error("Mismatched series");
  const start=recent.regular[0]?.[0] ?? Math.floor(recent.rows[0][0]/86400)*86400;
  return {...recent,regular:[...older.regular.filter(([,end])=>end<=start),...recent.regular],
    rows:[...older.rows.filter(([t])=>t<start),...recent.rows]};
}

export async function treasuryBars(symbol,interval,history) {
  const series=async (frame,quote)=>treasurySeries(await jsonFeed(treasuryUrl(symbol,frame)),symbol,frame,await quote);
  const daily=interval==="1d";
  const quote=daily?liveQuotes().then(q=>q[symbol]).catch(()=>null):null;
  const [older,main,today]=await Promise.all([
    history?.catch(()=>null),series(interval,quote).catch(()=>null),
    !daily && interval!=="1m" ? series("1m").catch(()=>null) : null
  ]);
  if (!main) {
    if (older) return older;
    throw new Error("No Treasury history");
  }
  // The multi-day feed can lag by a full 5-minute candle. Roll up today's minute bars locally.
  const recent=today && today.rows.at(-1)[0]>=main.rows.at(-1)[0] ?
    joinHistory(main,{...today,interval}) : main;
  return joinHistory(older,recent);
}
