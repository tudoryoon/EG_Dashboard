import {feeds,intraday,periodKey} from "./series.js";
import {extendedWindow,stockHours} from "./stock-hours.js";

export function pollDelay(now,extended) {
  const {minute,closed,close}=stockHours(now);
  if (!closed && minute>=(extended?-240:565) && minute<close+(extended?245:5)) return 15000;
  return 300000-now%300000;
}

// A lagging history may end several US sessions before the extended print.
function historyClose(bar,at) {
  if (!bar?.through) return;
  const date=typeof bar.through==="string" ? bar.through : new Date(bar.through).toISOString().slice(0,10);
  if (date===extendedWindow(at)?.closeDate) return bar.close;
}

function dailyUpdate(base,data,frame,extended,date) {
  const last=base.at(-1);
  if (last.through>date) return base;
  const [open,close]=data.regular[0];
  const regular=data.rows.find(([t])=>t>=open && t<close);
  const extra=extended && data.rows.find(([t])=>t>=close || (!regular && t<open));
  const sameDay=last.through===date;
  // A published close wins over the one-minute feed. Extended prices only
  // overlay the current day; never write them into the next day's history.
  if (!extra && (sameDay || !regular)) return base;
  const samePeriod=periodKey(last.through,frame)===periodKey(date,frame);
  const bar=samePeriod ? {...last} : {timestamp:Date.parse(date+"T16:00:00Z")};
  for (const row of [!sameDay && regular,extra]) {
    if (!row) continue;
    const [,,high,low,price,volume]=row;
    if (bar.open==null) {
      bar.open=row[1];
      bar.volume=volume ?? undefined;
    } else if (volume!=null && bar.volume!=null) {
      bar.volume+=volume;
    }
    bar.high=Math.max(bar.high ?? high,high);
    bar.low=Math.min(bar.low ?? low,low);
    bar.close=price;
  }
  bar.through=date;
  bar.pending=!sameDay;
  bar.session=!extra ? "정규장" : data.nightStart ? "야간" : extra[0]<open ? "프리마켓" : "애프터마켓";
  bar.liveAt=extra ? extra[0]*1000 : data.regularAt ?? regular[0]*1000;
  bar.noExtendedVolume=!!extra && extra[5]==null;
  if (extra) {
    bar.regularClose=extra[0]>=close ? data.regularPrice ?? regular?.[4] ?? (sameDay ? last.close : undefined)
      : data.previousClose ?? historyClose(last,bar.liveAt);
  } else delete bar.regularClose;
  return [...(samePeriod?base.slice(0,-1):base),bar];
}

// Rebuild from an immutable baseline, carrying only the regular close
// into the next daily, weekly or monthly calculation.
export function liveSeries(history,frame,extended) {
  let base=history, day, settled, latest=0;
  const nights=new Map();
  return data=>{
    const date=new Date(data.regular[0][0]*1000).toISOString().slice(0,10);
    const stamp=data.rows.at(-1)[0];
    // BOATS and the backup market can have different last trade times.
    // Enforce monotonic timestamps within each feed, not across venues.
    const venue=data.nightSource==="BOATS" ? "BOATS" : "backup";
    const nightHistory=nights.get(venue);
    const sameNight=data.nightStart && data.nightStart===nightHistory?.nightStart;
    if (data.nightStart && date===day) {
      if (sameNight && stamp<nightHistory.rows.at(-1)[0]) return null;
    } else if (stamp<latest) return null;
    latest=stamp;
    // A quote may arrive while the minute service is unavailable. Preserve
    // previous bars and replace cumulative volume instead of adding it.
    if (data.nightStart && data.tickOnly && data.nightStart===nightHistory?.nightStart) {
      const rows=nightHistory.rows.slice();
      const last=rows.at(-1),tick=data.rows.at(-1);
      if (feeds[frame] && Math.floor(last[0]/60)!==Math.floor(tick[0]/60)) rows.push(tick);
      else rows[rows.length-1]=[stamp,last[1],Math.max(last[2],tick[2]),Math.min(last[3],tick[3]),
        tick[4],tick[5] ?? last[5]];
      data={...data,rows};
    }
    // CNBC refreshes its full history, but it may never include minutes
    // observed only on Nasdaq. Retain those prints without inventing volume.
    if (data.nightStart && !data.tickOnly && nightHistory?.nightStart===data.nightStart) {
      if (feeds[frame]) {
        const minutes=new Set(data.rows.map(row=>Math.floor(row[0]/60)));
        const missing=nightHistory.rows.filter(row=>!minutes.has(Math.floor(row[0]/60)));
        if (missing.length) data={...data,rows:data.rows.concat(missing).sort((a,b)=>a[0]-b[0])};
      } else {
        const previous=nightHistory.rows[0],row=data.rows[0].slice();
        row[2]=Math.max(previous[2],row[2]);
        row[3]=Math.min(previous[3],row[3]);
        data={...data,rows:[row]};
      }
    }
    if (data.nightStart) nights.set(venue,data);
    else nights.clear();
    // Keep observed overnight bars when the regular feed takes over at 04:00 ET.
    if (settled && (date>day || (!data.nightStart && settled.at(-1).session==="야간"))) base=settled;
    day=date;
    if (feeds[frame]) {
      const tail=intraday(data,frame,extended);
      if (!tail.length || tail.at(-1).timestamp<base.at(-1).timestamp) return null;
      const last=tail.at(-1);
      if (data.nightStart) last.nightVenue=venue;
      last.noExtendedVolume=last.session!=="정규장" && last.volume==null;
      if (last.session!=="정규장") {
        const regular=last.session==="애프터마켓" ? data.regularPrice : data.previousClose;
        last.regularClose=regular ?? tail.findLast(b=>b.session==="정규장")?.close ??
          historyClose(base.findLast(b=>b.session==="정규장"),last.through);
      }
      const first=base.findIndex(b=>b.timestamp>=tail[0].timestamp);
      settled=(first<0?base:base.slice(0,first)).concat(tail);
      return settled;
    }
    settled=dailyUpdate(base,data,frame,false,date);
    return extended ? dailyUpdate(base,data,frame,true,date) : settled;
  };
}
