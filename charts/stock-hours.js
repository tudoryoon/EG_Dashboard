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

export function stockHours(now) {
  const local=eastern.format(now);
  let minute=Number(local.slice(11,13))*60+Number(local.slice(14));
  if (minute>=1260) minute-=1440;
  const tradeDate=new Date(Date.parse(local.slice(0,10))+(minute<0?86400000:0));
  const date=tradeDate.toISOString().slice(0,10);
  const weekday=tradeDate.getUTCDay();
  const closed=weekday===0 || weekday===6 || holidays.has(date);
  const close=halfDays.has(date) ? 780 : 960;
  const session=closed ? null : minute<240 ? "야간" : minute<570 ? "프리마켓" :
    minute<close ? "정규장" : minute<close+240 ? "애프터마켓" : null;
  // The US clock changes on Sunday mornings, outside all these sessions.
  const midnight=(Math.floor(now/60000)-minute)*60;
  return {date,minute,closed,close,session,nightStart:midnight-180*60,open:midnight+570*60};
}
