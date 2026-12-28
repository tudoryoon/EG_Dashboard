// One trading day only. Use the exchange's actual session (including half days).
export function sessionFeed(result,symbol,interval,now=Date.now()) {
  const {meta,timestamp,indicators}=result;
  let session=meta.currentTradingPeriod;
  // At midnight ET Yahoo advances the schedule before the first new print.
  // Match the prior close and last minute to their actual (possibly short) day.
  const last=timestamp?.at(-1);
  if (last<(session?.pre?.start ?? session?.regular?.start)) {
    const periods=meta.tradingPeriods;
    const regular=periods?.regular?.flat().at(-1);
    const pre=periods?.pre?.flat().at(-1),post=periods?.post?.flat().at(-1);
    if (regular && meta.regularMarketTime>=regular.start && meta.regularMarketTime<=regular.end+3*3600 &&
        last>=regular.start && last<(post?.end ?? regular.end)) session={regular,pre,post};
  }
  const {start:open,end:close}=session?.regular ?? {};
  if (meta.symbol!==symbol || meta.exchangeTimezoneName!=="America/New_York" ||
      meta.dataGranularity!=="1m" || !(open>0 && close>open && close-open<=86400))
    throw new Error("No matching stock session");
  const pre=session.pre?.start ?? open, post=session.post?.end ?? close;
  const price=meta.regularMarketPrice, time=meta.regularMarketTime;
  // A closing auction can be timestamped seconds after the bell. Match the
  // exchange date, not just seconds strictly inside regular trading hours.
  const matching=time>=open && time<=close+3*3600 && time*1000<=now && price>0;
  const q=indicators.quote[0], minutes=[];
  const buckets=[[],[],[]];
  for (let i=0;i<timestamp.length;i++) {
    const t=timestamp[i], o=q.open[i], h=q.high[i], l=q.low[i], c=q.close[i], v=q.volume?.[i];
    if (!(t>=pre && t<post && t*1000<=now && l>0 && h>=Math.max(o,c) && l<=Math.min(o,c))) continue;
    const group=t<open?0:t<close?1:2;
    const previous=minutes.at(-1);
    const volume=Number.isFinite(v) && v>=0 ? v : null;
    if (t===close && matching && time>=close && Math.abs(c-price)<.0001 && volume>0) {
      // Yahoo sometimes emits the closing print at the start of the post feed.
      // Its shares already count toward regularMarketVolume.
      if (previous && previous[0]>=close-60) {
        previous[2]=Math.max(previous[2],h);
        previous[3]=Math.min(previous[3],l);
        previous[4]=price;
        previous[5]=(previous[5] ?? 0)+volume;
      }
      continue;
    }
    // The trailing live tick often repeats the last minute with zero volume.
    if (previous && Math.floor(previous[0]/60)===Math.floor(t/60)) {
      previous[0]=t;
      previous[2]=Math.max(previous[2],h);
      previous[3]=Math.min(previous[3],l);
      previous[4]=c;
      if (volume>0) previous[5]=volume;
      continue;
    }
    const row=[t,o,h,l,c,group===1 ? volume : volume || null];
    buckets[group].push(row);
    minutes.push(row);
  }
  if (!minutes.length) throw new Error("No session trades");
  const regular=buckets[1].at(-1);
  if (matching && regular && time>=regular[0] &&
      Math.floor(Math.min(close-1,time)/60)===Math.floor(regular[0]/60)) {
    regular[0]=Math.min(close-1,time);
    regular[2]=Math.max(regular[2],price);
    regular[3]=Math.min(regular[3],price);
    regular[4]=price;
  }
  const data={symbol,interval,regular:[[open,close]],rows:minutes};
  const previous=meta.previousClose ?? meta.chartPreviousClose;
  if (previous>0) data.previousClose=previous;
  if (matching) data.regularPrice=price;
  if (interval==="live1m") return data;

  // Send only the three session totals for daily/weekly/monthly panels.
  data.rows=[];
  for (const [group,rows] of buckets.entries()) {
    if (!rows.length) continue;
    let [stamp,,high,low,last]=rows.at(-1);
    let volume=0;
    for (const row of rows) {
      high=Math.max(high,row[2]);
      low=Math.min(low,row[3]);
      volume+=row[5] ?? 0;
    }
    if (group===1 && matching && time>=stamp) {
      high=Math.max(high,price,meta.regularMarketDayHigh ?? 0);
      low=Math.min(low,price,meta.regularMarketDayLow || low);
      last=price;
      stamp=Math.min(close-1,time);
      // The consolidated day volume includes prints absent from minute bars.
      if (!symbol.startsWith("^") && meta.regularMarketVolume>0) volume=meta.regularMarketVolume;
      data.regularAt=time*1000;
    }
    data.rows.push([stamp,rows[0][1],high,low,last,volume || null]);
  }
  return data;
}
