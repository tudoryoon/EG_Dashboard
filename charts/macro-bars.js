import {macroDay} from "./macro.js";
import {dailyQuotes,feeds} from "./series.js";

// Roll the quote into a daily row before grouping. The provider sends total
// daily volume, not volume since the previous update.
function currentDay(data,quote,at) {
  const rows=data.rows;
  const day=Date.parse(macroDay(data.symbol,at))/1000;
  const last=rows.at(-1);
  const priorDay=Math.floor(last[0]/86400)*86400;
  if (day<priorDay || data.liveAt>at) return;
  const current=day===priorDay ? last : undefined;
  const open=quote.open ?? current?.[1];
  if (!Number.isFinite(open)) return;
  const high=Math.max(quote.high ?? current?.[2] ?? open,quote.price,open);
  const low=Math.min(quote.low ?? current?.[3] ?? open,quote.price,open);
  const next=current ? rows.slice(0,-1) : rows.slice();
  next.push([day,open,high,low,quote.price,quote.volume ?? current?.[5] ?? null]);
  return {...data,rows:next,liveAt:at,previousClose:quote.previousClose};
}

// Only preview an observed quote. Leave unobserved minutes empty until the
// next provider history response replaces partial candles.
function currentMinute(bars,data,frame,quote,at) {
  const last=bars.at(-1);
  if (at<last.through) return bars;
  const session=data.regular.findLast(([from,to])=>at>=from*1000 && at<to*1000);
  const step=parseInt(frame,10)*60000;
  const origin=session ? session[0]*1000 : last.timestamp;
  const timestamp=origin+Math.floor((at-origin)/step)*step;
  if (timestamp<last.timestamp) return bars;
  const same=timestamp===last.timestamp;
  const price=quote.price;
  const bar=same ? {...last} : {timestamp,open:price,high:price,low:price};
  bar.high=Math.max(bar.high,price);
  bar.low=Math.min(bar.low,price);
  bar.close=price;
  bar.through=bar.liveAt=at;
  bar.preview=true;
  return [...(same ? bars.slice(0,-1) : bars),bar];
}

export function macroSeries(frame) {
  let data,bars,checked=0;
  const intraday=!!feeds[frame];
  return {
    needsHistory(now) {
      return !data || now-checked >= (intraday ? 60000 : 900000);
    },
    history(next,history,now) {
      checked=now;
      // Some chart feeds (notably DXY) trail the quote feed by several minutes.
      // Keep newer observed ticks until their actual bars arrive.
      if (intraday && bars) {
        const latest=history.at(-1);
        const pending=bars.filter(b=>b.preview && b.through>latest.through && b.timestamp>=latest.timestamp);
        if (pending.length) {
          if (pending[0].timestamp===latest.timestamp) {
            pending[0]={...pending[0],open:latest.open,volume:latest.volume,
              high:Math.max(latest.high,pending[0].high),low:Math.min(latest.low,pending[0].low)};
            history=history.slice(0,-1);
          }
          history=history.concat(pending);
        }
      }
      if (!bars || (history.at(-1).through>=bars.at(-1).through && !(data.liveAt>next.liveAt))) {
        data=next;
        bars=history;
      }
    },
    update(quote) {
      if (!quote?.date?.includes("T")) return bars;
      const at=Date.parse(quote.date);
      if (intraday) bars=currentMinute(bars,data,frame,quote,at);
      else {
        const next=currentDay(data,quote,at);
        if (!next) return bars;
        data=next;
        bars=dailyQuotes(data,frame);
      }
      return bars;
    }
  };
}
