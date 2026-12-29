import {macro} from "./macro.js";

// Separate identifiers keep CFD drawings, histories and search results distinct
// from the underlying cash indices (^DJI, ^GSPC and ^NDX).
export const indexCfds=new Map([
  ["US30",{label:"다우존스",title:"다우존스 30 CFD",aliases:"DJIA Dow Jones Wall Street 30",instrument:"US Wall Street 30 Index"}],
  ["US500",{label:"S&P500",title:"S&P 500 CFD",aliases:"SP500 SPX500 에스앤피",instrument:"US SPX 500 Index"}],
  ["USTEC",{label:"나스닥100",title:"나스닥 100 CFD",aliases:"US100 NAS100 NASDAQ100 US Tech 100",instrument:"US Tech 100 Index"}]
]);

const aliases = {
  "^GSPC": "SPX S&P500 에스앤피", "^IXIC": "NASDAQ 나스닥 종합", "^NDX": "NASDAQ100 나스닥100",
  "^DJI": "DJIA 다우존스", "^SOX": "필라델피아 반도체", "^RUT": "러셀2000",
  NVDA: "엔비디아", AAPL: "애플", MSFT: "마이크로소프트", GOOGL: "알파벳 구글", TSLA: "테슬라",
  META: "메타", AMZN: "아마존", AVGO: "브로드컴", AMD: "에이엠디", MU: "마이크론"
};
export const intervals = {"1m":"1분","5m":"5분","15m":"15분","30m":"30분","60m":"1시간","240m":"4시간",D:"일",W:"주",M:"월"};
export const feeds = {"1m":"1m","5m":"5m","15m":"15m","30m":"15m","60m":"60m","240m":"60m"};
export const normalize = text => text.trim().toUpperCase().replace(/\s+US$/, "").replaceAll(".", "-").replaceAll(" ", "");

export function catalog(rs, prices, funds={}) {
  const items = new Map();
  function add(symbol, name, index) {
    const title = name.replace(/ (Common Stock|Ordinary Shares)$/i, "");
    const intraday = !index || symbol.startsWith("^");
    items.set(symbol, {symbol, title, index, intraday, search: normalize(symbol+" "+title+" "+(aliases[symbol] || ""))});
  }
  for (const row of rs.rows) {
    add(row.ticker, row.name || row.ticker);
    const item = items.get(row.ticker);
    item.rs = row;
    item.asOf = row.asOfDate || rs.updatedAt;
  }
  for (const item of Object.values(prices.items)) {
    if (!items.has(item.symbol) || item.isIndex) add(item.symbol, item.label, item);
  }
  for (const [symbol,name] of Object.entries(funds)) {
    if (!items.has(symbol)) {
      add(symbol,name);
      items.get(symbol).remote = true;
    }
    items.get(symbol).etf = true;
    items.get(symbol).search += " ETF "+normalize(name);
  }
  for (const [symbol,market] of macro) {
    add(symbol,market.title);
    const item = items.get(symbol);
    item.remote = true;
    item.market = market;
    item.search += " 매크로 MACRO "+normalize((market.source || "")+" "+market.aliases);
  }
  for (const [symbol,info] of indexCfds) {
    add(symbol,info.title);
    const item=items.get(symbol);
    item.market={...info,precision:symbol==="US30"?2:3,cfd:true};
    item.remote=true;
    item.search+=" "+normalize(info.aliases+" "+info.instrument);
  }
  for (const [symbol,name] of [["005930.KS","삼성전자 Samsung Electronics"],["000660.KS","SK하이닉스 SK hynix"]]) {
    add(symbol,name);
    Object.assign(items.get(symbol),{kr:true,intraday:false});
  }
  return items;
}

export function search(items, text) {
  const q = normalize(text);
  const rank = item => item.symbol === q ? 0 : item.symbol.startsWith(q) ? 1 :
    item.market?.cfd ? (item.market.aliases.split(" ").includes(q)?2:4) : item.market ? 2 : 3;
  return [...items.values()].filter(item => item.search.includes(q)).sort((a,b) =>
    rank(a) - rank(b) || a.symbol.localeCompare(b.symbol));
}

export function dailyQuotes(data,frame) {
  if (data.interval!=="1d") throw new Error("Expected daily prices");
  const index={dates:[],opens:[],highs:[],lows:[],values:[],volume:[]};
  for (const [time,o,h,l,c,v] of data.rows) {
    const date = new Date(time*1000).toISOString().slice(0,10);
    if (date<=index.dates.at(-1)) continue;
    index.dates.push(date);
    index.opens.push(o);
    index.highs.push(h);
    index.lows.push(l);
    index.values.push(c);
    index.volume.push(v);
  }
  const bars=history({index},null,frame);
  if (data.liveAt && bars.length) {
    bars.at(-1).liveAt=data.liveAt;
    if (frame==="D") bars.at(-1).previousClose=data.previousClose;
  }
  return bars;
}

function merge(bars, time, open, high, low, close, volume, session) {
  const last = bars.at(-1);
  if (last?.timestamp === time) {
    last.high = Math.max(last.high, high);
    last.low = Math.min(last.low, low);
    last.close = close;
    last.volume = last.volume == null || volume == null ? undefined : last.volume + volume;
  } else {
    bars.push({timestamp: time, open, high, low, close, volume, session});
  }
}

export function periodKey(date,frame) {
  if (frame==="W") return Math.floor((Date.parse(date)/86400000+3)/7);
  return frame==="M" ? date.slice(0,7) : date;
}

export function history(item, rs, frame) {
  const index = item.index;
  const raw = index || rs.histories[item.symbol];
  if (!raw) return [];
  const dates = index ? index.dates : rs.historyDates;
  const bars = [];
  let previous;
  dates.forEach((date, i) => {
    const close = (index ? index.values : raw.price)[i];
    if (!(close > 0)) return;
    const o = (index ? index.opens : raw.open)?.[i];
    const h = (index ? index.highs : raw.high)?.[i];
    const l = (index ? index.lows : raw.low)?.[i];
    const time = Date.parse(date+"T16:00:00Z");
    // Group actual trading dates by Monday/month. Keep the first observed date on the axis.
    const key = periodKey(date,frame);
    const stamp = key === previous ? bars.at(-1).timestamp : time;
    if (o > 0 && h > 0 && l > 0) {
      merge(bars, stamp, o, h, l, close, raw.volume?.[i]);
    } else if (index) {
      // Only expose the close for indices without OHLC. Use the line renderer.
      merge(bars, stamp, close, close, close, close);
      bars.at(-1).closeOnly = true;
    } else return;
    bars.at(-1).through = date;
    previous = key;
  });
  return bars;
}

// Yahoo's hourly feed can omit the final half-hour on early closes.
// Keep its older history, then use real quarter-hours from the first full session.
export function withRecentQuarters(hours, quarters) {
  if (hours.symbol !== quarters.symbol || hours.interval !== "60m" || quarters.interval !== "15m")
    throw new Error("Mismatched hourly source");
  const from = quarters.regular[1]?.[0];
  if (!from || quarters.rows.at(-1)?.[0] < hours.rows.at(-1)?.[0]) return hours;
  const cutoff = macro.has(hours.symbol) ? from : from - 330 * 60;
  return {...hours,
    regular:[...hours.regular.filter(([open])=>open < from), ...quarters.regular.slice(1)],
    rows:[...hours.rows.filter(([t])=>t < cutoff), ...quarters.rows.filter(([t])=>t >= cutoff)]};
}

export function intraday(data, frame, extended) {
  if (!feeds[frame] || (feeds[frame] !== data.interval && data.interval!=="live1m")) throw new Error("Interval mismatch");
  const seconds = parseInt(frame, 10) * 60;
  const market = macro.get(data.symbol);
  const bars = [];
  let i = 0;
  // Group by the provider's actual session boundaries (DST, early closes).
  for (const [t,o,h,l,c,v] of data.rows) {
    while (i < data.regular.length && t >= data.regular[i][1] + (market ? 0 : 7*3600)) i++;
    if (i === data.regular.length) break;
    const [open, close] = data.regular[i];
    // Futures and DXY have overnight quotes. Never apply US equity trading hours to them.
    const pre = market ? open : data.nightStart ?? open - 330*60, post = market ? close : open + 630*60;
    if (t < pre || t >= post) continue;
    const session = data.nightStart ? "야간" : t < open ? "프리마켓" : t < close ? "정규장" : "애프터마켓";
    if (!extended && session !== "정규장") continue;
    const base = t < open ? pre : t < close ? open : close;
    const time = base + Math.floor((t - base) / seconds) * seconds;
    // Quote feeds may append a live price inside the last candle, with no volume.
    if (data.interval!=="live1m" && t % 60 !== 0 && bars.at(-1)?.timestamp === time*1000) continue;
    merge(bars,time*1000,o,h,l,c,v,session);
    bars.at(-1).through = t*1000;
    if (data.nightStart) bars.at(-1).tradeDate=new Date(open*1000).toISOString().slice(0,10);
  }
  return bars;
}
