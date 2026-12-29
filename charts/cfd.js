import {dailyQuotes,indexCfds} from "./series.js";

const intervals={"1m":"1m","5m":"5m","15m":"15m","30m":"30m","60m":"1h","240m":"4h"};
const latest="latest?"+new URLSearchParams([...indexCfds.keys()].map(s=>["symbols",s]));
const source="Biquote · CFD 호가 중간값";

export function cfdQuote(symbol,tick,previous,now) {
  const info=indexCfds.get(symbol);
  const stamp=Date.parse(tick?.timestamp);
  if (!info || tick?.symbol!==symbol || tick.exchange!=="INDEX" || tick.description!==info.instrument ||
      !Number.isFinite(stamp) || stamp>now+30000 || stamp<previous?.stamp ||
      ![tick.bid,tick.ask,tick.mid].every(Number.isFinite) || tick.bid<=0 || tick.ask<tick.bid ||
      Math.abs((tick.bid+tick.ask)/2-tick.mid)>.01) {
    return previous ? {...previous,stale:true,status:"이전 시세",pct:null} : null;
  }
  const closed=tick.marketState==="closed";
  const stale=closed || tick.marketState!=="open" || tick.stale!==false ||
    tick.quoteAgeSeconds>60 || now-stamp>60000;
  return {stamp,date:new Date(stamp).toISOString(),price:tick.mid,source,closed,stale,
    status:closed?"휴장":stale?"이전 시세":"실시간",
    pct:!stale && Number.isFinite(tick.dayDiffPercent)?tick.dayDiffPercent:null};
}

function parseHistory(data,symbol,interval) {
  if (data?.symbol!==symbol || data.interval!==interval) throw new Error("Unexpected CFD instrument");
  const rows=new Map();
  for (const {openTime,open,high,low,close} of data.bars) {
    const time=Date.parse(openTime);
    if (!Number.isFinite(time) || ![open,high,low,close].every(n=>Number.isFinite(n) && n>0) ||
        low>Math.min(open,close) || high<Math.max(open,close)) continue;
    // CFD tick counts are not exchange-traded volume.
    rows.set(time,{timestamp:time,through:time,open,high,low,close});
  }
  if (!rows.size) throw new Error("Empty CFD history");
  return [...rows.values()].sort((a,b)=>a.timestamp-b.timestamp);
}

export function cfdBars(history,frame,quote) {
  // Provider bars open on UTC boundaries, including the Sunday session.
  const bars=history.slice(),last=bars.at(-1);
  const span=intervals[frame]?parseInt(frame,10)*60000:86400000;
  if (quote && !quote.stale && quote.stamp>=last.timestamp) {
    const timestamp=Math.floor(quote.stamp/span)*span,price=quote.price;
    if (timestamp===last.timestamp) {
      bars[bars.length-1]={...last,close:price,through:quote.stamp,
        low:Math.min(price,last.low),high:Math.max(price,last.high)};
    } else {
      bars.push({timestamp,through:quote.stamp,open:price,high:price,low:price,close:price});
    }
  }
  if (intervals[frame]) return bars;
  return dailyQuotes({interval:"1d",rows:bars.map(b=>[b.timestamp/1000,b.open,b.high,b.low,b.close])},frame);
}

// One browser-side request for all three instruments, shared by watchlist and
// panels. No quote key, forwarding proxy or cache of stale HTTP responses.
export function cfdReader(signal,request=fetch,clock=Date.now) {
  const quotes=new Map(),histories=new Map();
  let pending,due=0;
  async function fetchData(path) {
    const response=await request("https://biquote.io/api/"+path,{
      signal:AbortSignal.any([signal,AbortSignal.timeout(10000)]),cache:"no-store",credentials:"omit"
    });
    if (!response.ok) throw new Error("Biquote "+response.status);
    return response.json();
  }
  async function update() {
    const start=clock();
    const ticks=await fetchData(latest).catch(()=>null);
    for (const symbol of indexCfds.keys())
      quotes.set(symbol,cfdQuote(symbol,ticks?.[symbol],quotes.get(symbol),clock()));
    due=start+([...quotes.values()].every(q=>q?.closed)?60000:15000);
  }
  async function read(symbol,force=false) {
    if (!indexCfds.has(symbol) || signal.aborted) return null;
    if (!pending && (force || clock()>=due)) pending=update().finally(()=>{pending=null;});
    await pending;
    return quotes.get(symbol);
  }
  read.next=()=>due;
  read.history=async (symbol,frame,force=false)=>{
    if (!indexCfds.has(symbol)) throw new Error("Unknown CFD");
    const interval=intervals[frame] || "1d",key=symbol+":"+interval;
    const now=clock(),prior=histories.get(key);
    if (prior?.pending) return prior.pending;
    if (!force && prior && now-prior.at<14000) return prior.bars;
    const entry=prior || {};
    histories.set(key,entry);
    // Refresh the live and preceding candles for true highs/lows between polls.
    const partial=!force && entry.bars && now-entry.at<90000;
    entry.pending=fetchData(symbol+"/ohlc?interval="+interval+"&limit="+(partial?3:500))
      .then(data=>{
        const fresh=parseHistory(data,symbol,interval);
        const bars=partial ? entry.bars.filter(b=>b.timestamp<fresh[0].timestamp).concat(fresh).slice(-500) : fresh;
        if (entry.bars && bars.at(-1).timestamp<entry.bars.at(-1).timestamp) throw new Error("Older CFD history");
        entry.at=now;
        entry.bars=bars;
        return bars;
      }).finally(()=>{entry.pending=null;});
    return entry.pending;
  };
  return read;
}
