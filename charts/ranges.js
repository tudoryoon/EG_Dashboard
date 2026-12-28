export const ranges = {
  "1D":"5m", "5D":"15m", "1M":"D", "3M":"D", "6M":"D", YTD:"D", "1Y":"D", "5Y":"W", "전체":"M"
};

const eastern = new Intl.DateTimeFormat("sv-SE",{
  timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"
});

export function tradingDate(bar, overnight) {
  if (typeof bar.through==="string") return bar.through;
  if (bar.tradeDate) return bar.tradeDate;
  const stamp=eastern.format(bar.through);
  const day=stamp.slice(0,10);
  if (!overnight || Number(stamp.slice(-2))<18) return day;
  return new Date(Date.parse(day)+86400000).toISOString().slice(0,10);
}

// Calendar navigation follows the visible axis. Daily bars use a stable
// synthetic timestamp for saved drawings, not an intraday execution time.
export function displayDay(bar) {
  return typeof bar.through==="string" ? bar.through :
    new Date(bar.timestamp+9*3600000).toISOString().slice(0,10);
}

// Work back from the latest available bar, not today's date. Count trading sessions
// for short ranges and calendar months for longer ranges, including month ends.
export function rangeCount(bars,range,overnight=false) {
  if (range==="전체") return bars.length;
  const last=tradingDate(bars.at(-1),overnight);
  let i=bars.length-1;
  if (range==="1D" || range==="5D") {
    let sessions=parseInt(range,10), day=last;
    while (i>0) {
      const previous=tradingDate(bars[i-1],overnight);
      if (previous!==day && --sessions===0) break;
      day=previous;
      i--;
    }
  } else {
    const [year,month,day]=last.split("-").map(Number);
    let start=year+"-01-01";
    if (range!=="YTD") {
      const m=month-1-parseInt(range,10)*(range.endsWith("Y")?12:1);
      const monthEnd=new Date(Date.UTC(year,m+1,0)).getUTCDate();
      start=new Date(Date.UTC(year,m,Math.min(day,monthEnd))).toISOString().slice(0,10);
    }
    while (i>0 && bars[i-1].through>=start) i--;
  }
  return bars.length-i;
}
