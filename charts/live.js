import {feeds,intraday,periodKey} from "./series.js";

const eastern=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",
  weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});

export function pollDelay(now,extended) {
  const {weekday,hour,minute}=Object.fromEntries(eastern.formatToParts(now).map(p=>[p.type,p.value]));
  const time=Number(hour)*60+Number(minute);
  const weekdaySession=weekday!=="Sat" && weekday!=="Sun";
  if (weekdaySession && time>=(extended?240:570) && time<(extended?1205:965)) return 15000;
  // Keep a slow check for delayed closes, waking on the next minute near the open.
  const untilOpen=(extended?240:570)-time;
  return weekdaySession && untilOpen>0 && untilOpen<=5 ? 15000 : 300000;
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
  bar.session=!extra ? "정규장" : extra[0]<open ? "프리마켓" : "애프터마켓";
  bar.liveAt=extra ? extra[0]*1000 : data.regularAt ?? regular[0]*1000;
  bar.noExtendedVolume=!!extra && extra[5]==null;
  return [...(samePeriod?base.slice(0,-1):base),bar];
}

// Rebuild from an immutable baseline, carrying only the regular close
// into the next daily, weekly or monthly calculation.
export function liveSeries(history,frame,extended) {
  let base=history, day, settled, latest=0;
  return data=>{
    const date=new Date(data.regular[0][0]*1000).toISOString().slice(0,10);
    const stamp=data.rows.at(-1)[0];
    if (stamp<latest) return null;
    latest=stamp;
    if (day && date>day && settled) base=settled;
    day=date;
    if (feeds[frame]) {
      const tail=intraday(data,frame,extended);
      if (!tail.length || tail.at(-1).timestamp<base.at(-1).timestamp) return null;
      const last=tail.at(-1);
      last.noExtendedVolume=last.session!=="정규장" && last.volume==null;
      const first=base.findIndex(b=>b.timestamp>=tail[0].timestamp);
      settled=(first<0?base:base.slice(0,first)).concat(tail);
      return settled;
    }
    settled=dailyUpdate(base,data,frame,false,date);
    return extended ? dailyUpdate(base,data,frame,true,date) : settled;
  };
}
