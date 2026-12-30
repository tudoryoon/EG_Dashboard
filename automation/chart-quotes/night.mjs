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

const easternDay=new Intl.DateTimeFormat("en-US",{
  timeZone:"America/New_York",month:"short",day:"numeric",year:"numeric"
});

// Nasdaq's lastTradeTimestampDateTime is the response clock. Only the ET
// minute in lastTradeTimestamp identifies a sale. Anchor it to 20:00 ET
// so both sides of midnight use the session's actual UTC offset.
function saleTime(label,window,now) {
  const match=/^([A-Z][a-z]{2}) 0?(\d{1,2}), (\d{4}) (\d{1,2}):(\d{2}) (AM|PM) ET$/.exec(label);
  if (!match) return;
  const [,month,day,year,h,m,period]=match;
  if (h<1 || h>12 || m>59) return;
  const hour=Number(h)%12+(period==="PM"?12:0);
  const at=window.start+((hour+4)%24*60+Number(m))*60000;
  if (at>=window.start+3600000 && at<=now && easternDay.format(at)===month+" "+Number(day)+", "+year) return at;
}

async function newerSales(records,window,now,read) {
  const sales=new Map();
  if (window?.session!=="야간") return sales;
  const minute=Math.floor(now/60000)*60000;
  const pending=records.filter(row=>{
    const ext=row.ExtendedMktQuote,at=Date.parse(ext?.last_time);
    return usStock(row) && row.last_time?.slice(0,10)===window.closeDate && number(row.last)>0 &&
      !(at>=minute && at<=now && number(ext?.last)>0);
  });
  const requests=[];
  // The watchlist API only processes the first 20 entries per request.
  for (let i=0;i<pending.length;i+=20) {
    const url=new URL("https://api.nasdaq.com/api/quote/watchlist");
    const batch=new Map();
    for (const row of pending.slice(i,i+20)) {
      const asset=row.subType==="Exchange Traded Fund"?"etf":"stocks";
      url.searchParams.append("symbol",row.symbol+"|"+asset);
      batch.set(row.symbol,row);
    }
    requests.push(read(url,3500).then(({data})=>{
      if (!Array.isArray(data)) return;
      for (const sale of data) {
        const row=batch.get(sale.symbol);
        if (!row) continue;
        const at=saleTime(sale.lastTradeTimestamp,window,now);
        const price=number(sale.lastSalePrice?.replace(/^\$/,""));
        const change=sale.netChange==="UNCH"?0:number(sale.netChange);
        const close=number(row.last);
        // previousClosePrice can refer to the session before the regular
        // close. Cross-check the reported change against the dated close.
        if (!at || !(price>0 && Number.isFinite(price)) || !Number.isFinite(change) ||
            Math.abs(price-change-close)>.010001) continue;
        sales.set(row.symbol,{price,close,at,source:"Nasdaq"});
      }
    }));
  }
  // One failed batch must not discard successful batches or the CNBC feed.
  await Promise.allSettled(requests);
  return sales;
}

export async function extendedQuotes(symbols,now=Date.now(),read=jsonFeed,boats) {
  const window=extendedWindow(now);
  const quotes={};
  if (!window) return quotes;
  if (boats && window.session==="야간") {
    await Promise.allSettled(symbols.map(async symbol=>{
      const quote=await boats(symbol,window);
      if (quote) quotes[symbol]=quote;
    }));
  }
  const keys=new Map(symbols.filter(s=>!quotes[s]).map(symbol=>[symbol.replace("-","."),symbol]));
  if (!keys.size) return quotes;
  const payload=await read(stockQuoteUrl([...keys.keys()])).catch(error=>{
    if (!Object.keys(quotes).length) throw error;
    return null;
  });
  if (!payload) return quotes;
  const records=payload.FormattedQuoteResult.FormattedQuote.filter(row=>keys.has(row.symbol));
  const sales=await newerSales(records,window,now,read);
  for (const row of records) {
    const symbol=keys.get(row.symbol), ext=row.ExtendedMktQuote;
    const sale=sales.get(row.symbol);
    if (sale) quotes[symbol]=sale;
    if (!symbol || !usStock(row) || !ext || row.last_time?.slice(0,10)!==window.closeDate) continue;
    const at=Date.parse(ext.last_time), price=number(ext.last), close=number(row.last);
    if (!(price>0 && close>0 && Number.isFinite(price) && Number.isFinite(close))) continue;
    const quote={price,close,delayed:String(row.realTime)!=="true"};
    if (ext.last_time?.includes("T") && at>=window.start && at<=now) quote.at=at;
    else if (window.nightDate && ext.last_time===window.nightDate && ext.type==="PRE_MKT" && number(ext.volume)>0)
      quote.nightDate=window.nightDate;
    else continue;
    if (!sale || quote.at>=sale.at) quotes[symbol]=quote;
  }
  return quotes;
}

// CNBC labels the overnight quote PRE_MKT. Use the timestamp, not that
// label: sparse ETFs sometimes have bars left over from an earlier session.
export function nightSeries(symbol,interval,hours,now,quotes,chart,sale) {
  const {nightStart,open,close,date}=hours;
  const key=symbol.replace("-", ".");
  const inSession=t=>t>=nightStart && t<nightStart+8*3600 && t*1000<=now;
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
  // Only append observed prints. Nasdaq's volume is not overnight volume.
  const saleAt=sale?.at/1000;
  const useSale=inSession(saleAt) && (!rows.length || saleAt>rows.at(-1)[0] ||
    (!useTick && saleAt===last?.[0]));
  if (useSale) {
    const p=sale.price;
    if (saleAt===last?.[0]) {
      // A CNBC minute bucket is less precise than a last sale, unlike a timestamped tick.
      last[2]=Math.max(last[2],p);
      last[3]=Math.min(last[3],p);
      last[4]=p;
    } else rows.push([saleAt,p,p,p,p,null]);
  }
  if (!rows.length) return null;
  const result={symbol,interval,regular:[[open,open+(close-570)*60]],nightStart,rows};
  if (useSale) result.nightSource=sale.source;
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

export async function nightFeed(symbol,interval,hours,read=jsonFeed,clock=Date.now,boats) {
  const session=extendedWindow(clock());
  if (boats && session?.session==="야간") {
    const print=await boats(symbol,session).catch(()=>null);
    if (print) {
      const {price,at,close,closeChange}=print;
      return {symbol,interval,nightSource:"BOATS",nightStart:hours.nightStart,tickOnly:true,
        regular:[[hours.open,hours.open+(hours.close-570)*60]],
        previousClose:close,closeDate:session.closeDate,closeChange,
        rows:[[at/1000,price,price,price,price,null]]};
    }
  }
  const key=symbol.replace("-", ".");
  const quote=stockQuoteUrl([key]);
  const chart=new URL("https://ts-api.cnbc.com/harmony/app/charts/1D.json");
  chart.searchParams.set("symbol",key);
  const [quotes,bars]=await Promise.all([quote,chart].map(url=>read(url).catch(()=>null)));
  const now=clock();
  const records=quotes?.FormattedQuoteResult?.FormattedQuote?.filter(row=>row.symbol===key) ?? [];
  const sales=await newerSales(records,extendedWindow(now),now,read);
  return nightSeries(symbol,interval,hours,now,quotes,bars,sales.get(key));
}
