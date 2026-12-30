// Exchange boundaries use New York time. A night session belongs to the
// following trading day, even when the calendar date changes mid-session.
const eastern=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York",
  year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const holidays=new Set([
  "2026-12-25",
  "2027-01-01","2027-01-18","2027-02-15","2027-03-26","2027-05-31","2027-06-18","2027-07-05","2027-09-06","2027-11-25","2027-12-24",
  "2028-01-17","2028-02-21","2028-04-14","2028-05-29","2028-06-19","2028-07-04","2028-09-04","2028-11-23","2028-12-25"
]);
const halfDays=new Set(["2026-12-24","2027-11-26","2028-07-03","2028-11-24"]);

function closedDay(day) {
  const weekday=day.getUTCDay();
  return weekday===0 || weekday===6 || holidays.has(day.toISOString().slice(0,10));
}

export function stockHours(now) {
  const local=eastern.format(now);
  let minute=Number(local.slice(11,13))*60+Number(local.slice(14));
  if (minute>=1200) minute-=1440; // BOATS opens at 20:00 ET.
  const tradeDate=new Date(Date.parse(local.slice(0,10))+(minute<0?86400000:0));
  const date=tradeDate.toISOString().slice(0,10);
  const closed=closedDay(tradeDate);
  const close=halfDays.has(date) ? 780 : 960;
  const session=closed ? null : minute<240 ? "야간" : minute<570 ? "프리마켓" :
    minute<close ? "정규장" : minute<close+240 ? "애프터마켓" : null;
  // The US clock changes on Sunday mornings, outside all these sessions.
  const midnight=(Math.floor(now/60000)-minute)*60;
  return {date,minute,closed,close,session,nightStart:midnight-240*60,open:midnight+570*60};
}

// CNBC groups overnight and pre-market under the same label. Only use
// trades from this session and a reference close from the matching US date.
export function extendedWindow(now) {
  const {session,date,nightStart,open,close}=stockHours(now);
  if (!session || session==="정규장") return null;
  if (session==="애프터마켓") return {session,start:(open+(close-570)*60)*1000,closeDate:date};
  const previous=new Date(date);
  do previous.setUTCDate(previous.getUTCDate()-1); while (closedDay(previous));
  const closeDate=previous.toISOString().slice(0,10);
  const eve=new Date(Date.parse(date)-86400000).toISOString().slice(0,10);
  // A Sunday/holiday evening has no earlier US stock session to confuse
  // with an overnight print when the provider drops its time after midnight.
  const nightDate=session==="야간" && eve>closeDate ? eve : null;
  return {session,start:(session==="야간"?nightStart:open-330*60)*1000,closeDate,nightDate};
}

// Panels and watchlist rows must compare a print from this session to the same US close.
export function extendedReturn(quote,session,now) {
  if (!session || !quote || !(quote.price>0 && quote.close>0) ||
      !Number.isFinite(quote.price) || !Number.isFinite(quote.close)) return null;
  if (quote.closeDate && quote.closeDate!==session.closeDate) return null;
  const dated=quote.nightDate && quote.nightDate===session.nightDate;
  if (!dated && !(quote.at>=session.start && quote.at<=now)) return null;
  const pct=Number(((quote.price/quote.close-1)*100).toFixed(2)) || 0;
  return {pct,text:(pct>0?"+":"")+pct.toFixed(2)+"%"};
}
