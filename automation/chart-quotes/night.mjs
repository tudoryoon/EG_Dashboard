import {jsonFeed} from "./markets.mjs";
import {extendedWindow} from "../../charts/stock-hours.js";

const number=value=>Number(String(value).replaceAll(",",""));

function stockQuoteUrl(symbols) {
  const url=new URL("https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol");
  url.search=new URLSearchParams({symbols:symbols.join("|"),requestMethod:"itv",noform:"1",partnerId:"2",
    fund:"1",exthrs:"1",output:"json"});
  return url;
}

const usStock=row=>row.code===0 && row.countryCode==="US" && row.currencyCode==="USD" && row.type==="STOCK";

export async function extendedQuotes(symbols,now=Date.now(),read=jsonFeed) {
  const window=extendedWindow(now);
  const quotes={};
  if (!window) return quotes;
  const keys=new Map(symbols.map(symbol=>[symbol.replace("-","."),symbol]));
  const payload=await read(stockQuoteUrl([...keys.keys()]));
  for (const row of payload.FormattedQuoteResult.FormattedQuote) {
    const symbol=keys.get(row.symbol), ext=row.ExtendedMktQuote;
    if (!symbol || !usStock(row) || !ext || row.last_time?.slice(0,10)!==window.closeDate) continue;
    const at=Date.parse(ext.last_time), price=number(ext.last), close=number(row.last);
    if (!(price>0 && close>0 && Number.isFinite(price) && Number.isFinite(close))) continue;
    const quote={price,close,delayed:String(row.realTime)!=="true"};
    if (ext.last_time?.includes("T") && at>=window.start && at<=now) quote.at=at;
    else if (window.nightDate && ext.last_time===window.nightDate && ext.type==="PRE_MKT" && number(ext.volume)>0)
      quote.nightDate=window.nightDate;
    else continue;
    quotes[symbol]=quote;
  }
  return quotes;
}

// CNBC labels the overnight quote PRE_MKT. Use the timestamp, not that
// label: sparse ETFs sometimes have bars left over from an earlier session.
export function nightSeries(symbol,interval,hours,now,quotes,chart) {
  const {nightStart,open,close,date}=hours;
  const key=symbol.replace("-", ".");
  const inSession=t=>t>=nightStart && t<nightStart+7*3600 && t*1000<=now;
  const record=quotes?.FormattedQuoteResult?.FormattedQuote?.find(row=>
    row.symbol===key && usStock(row));
  const ext=record?.ExtendedMktQuote;
  const stamp=Date.parse(ext?.last_time)/1000,price=number(ext?.last);
  const tick=inSession(stamp) && price>0 && Number.isFinite(price);
  const bars=chart?.barData;
  const ric=symbol.replace(/-([A-Z])$/,(_,letter)=>letter.toLowerCase());
  const rows=[];
  if (bars?.exchange?.country==="US" && bars.symbol &&
      [key,ric,ric+".O",ric+".N",record?.feedSymbol].includes(bars.symbol)) {
    for (const bar of bars.priceBars ?? []) {
      const t=bar.tradeTimeinMills/1000;
      const [o,h,l,c,v]=[bar.open,bar.high,bar.low,bar.close,bar.volume].map(number);
      if (!inSession(t) || t<=rows.at(-1)?.[0] || !(l>0 && l<=Math.min(o,c) &&
          h>=Math.max(o,c) && Number.isFinite(h))) continue;
      rows.push([t,o,h,l,c,v>0?v:null]);
    }
  }
  const last=rows.at(-1);
  const useTick=tick && (!last || stamp>=last[0]);
  if (useTick) {
    if (last && Math.floor(stamp/60)===Math.floor(last[0]/60)) {
      last[0]=stamp;
      last[2]=Math.max(last[2],price);
      last[3]=Math.min(last[3],price);
      last[4]=price;
    } else {
      // A single observed print, not synthetic bars for minutes with no trades.
      rows.push([stamp,price,price,price,price,null]);
    }
  }
  if (!rows.length) return null;
  const result={symbol,interval,regular:[[open,open+(close-570)*60]],nightStart,rows};
  if (!last) result.tickOnly=true;
  const regularDate=record?.last_time?.slice(0,10);
  if (regularDate<date && number(record.last)>0 && Number.isFinite(number(record.last))) {
    result.previousClose=number(record.last);
    result.closeDate=regularDate;
    const change=number(record.change);
    const prior=result.previousClose-change;
    if (Number.isFinite(change) && prior>0) result.closeChange=change/prior*100;
  }
  if (interval==="live") {
    const end=rows.at(-1);
    const volume=useTick ? number(ext.volume) : 0;
    result.rows=[[end[0],rows[0][1],Math.max(...rows.map(r=>r[2])),Math.min(...rows.map(r=>r[3])),
      end[4],volume>0?volume:rows.reduce((sum,r)=>sum+(r[5] ?? 0),0) || null]];
  }
  return result;
}

export async function nightFeed(symbol,interval,hours) {
  const key=symbol.replace("-", ".");
  const quote=stockQuoteUrl([key]);
  const chart=new URL("https://ts-api.cnbc.com/harmony/app/charts/1D.json");
  chart.searchParams.set("symbol",key);
  const [quotes,bars]=await Promise.all([quote,chart].map(url=>jsonFeed(url).catch(()=>null)));
  return nightSeries(symbol,interval,hours,Date.now(),quotes,bars);
}
