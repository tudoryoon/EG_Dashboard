// Keep chart/drawing identifiers stable while requesting the provider's own symbols.
export const macro = new Map([
  ["US02Y",{title:"미국채 2년 금리",aliases:"2Y US2Y TVC:US02Y 미국2년물 미2년 미국국채2년 미국채2Y 2년물 US Treasury Yield",yield:true,precision:3,tradeweb:true}],
  ["US10Y",{source:"^TNX",title:"미국채 10년 금리",aliases:"10Y TNX 미국10년물 미10년 미국국채10년 미국채10Y 10년물 US Treasury Yield",yield:true,precision:3,tradeweb:true}],
  ["US30Y",{source:"^TYX",title:"미국채 30년 금리",aliases:"30Y TYX 미국30년물 미30년 미국국채30년 미국채30Y 30년물 US Treasury Yield",yield:true,precision:3,tradeweb:true}],
  ["US05Y",{source:"^FVX",title:"미국채 5년 금리",aliases:"5Y US5Y FVX 미국5년물 미국국채5년 미국채5Y 5년물 US Treasury Yield",yield:true,precision:3}],
  ["US03M",{source:"^IRX",title:"미국채 13주 금리",aliases:"3M US3M IRX 3개월 미국국채3개월 미국채3개월 Treasury Bill",yield:true,precision:3}],
  ["DXY",{source:"DX-Y.NYB",title:"달러 인덱스",aliases:"달러지수 미국달러 US Dollar Index USDX",precision:3}],
  ["GC=F",{title:"금 선물 · Gold",aliases:"금 골드 GC COMEX",precision:2}],
  ["SI=F",{title:"은 선물 · Silver",aliases:"은 실버 SI COMEX",precision:3}],
  ["HG=F",{title:"구리 선물 · Copper",aliases:"구리 동 HG COMEX",precision:4}],
  ["CL=F",{title:"WTI 원유 선물",aliases:"원유 유가 오일 CL Crude Oil",precision:2}],
  ["BZ=F",{title:"브렌트유 선물 · Brent",aliases:"브렌트 원유 유가 오일 BZ Brent Crude Oil",precision:2}],
  ["NG=F",{title:"천연가스 선물",aliases:"가스 NG Natural Gas",precision:3}],
  ["^VIX",{title:"변동성 지수 · VIX",aliases:"VIX 공포지수 Volatility",precision:2}]
]);

export const macroWatch = new Map([
  ["US02Y","미국채 2Y"],["US10Y","미국채 10Y"],["US30Y","미국채 30Y"],
  ["GC=F","금"],["SI=F","은"],["HG=F","구리"],["DXY","DXY"],
  ["CL=F","WTI"],["BZ=F","브렌트유"],["NG=F","천연가스"],["^VIX","VIX"]
]);

const eastern=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York",
  year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});

// The chart and sidebar must agree on the exchange day, including Sunday evening.
function session(symbol,now) {
  const local=eastern.format(now);
  const date=local.slice(0,10);
  const day=new Date(date).getUTCDay();
  const clock=local.slice(11,16);
  const restart=symbol==="DXY" && day!==0 ? "19:45" : symbol.startsWith("US") ? "18:30" : "18:00";
  const night=symbol!=="^VIX" && clock>=restart;
  const tradingDay=night ? new Date(Date.parse(date)+86400000).toISOString().slice(0,10) : date;
  let open;
  if (symbol==="^VIX") {
    open=day>0 && day<6 && ((clock>="03:15" && clock<"09:25") || (clock>="09:30" && clock<"16:15"));
  } else {
    // Tradeweb's CNBC bars resume at 18:30 ET; ICE DXY has a shorter daily break.
    const close=symbol==="DXY" && day!==5 ? "19:15" : symbol.startsWith("US") ? "17:05" : "17:00";
    open=(day>0 && day<6 && clock<close) || (day<5 && night);
  }
  if (["01-01","12-25"].includes(tradingDay.slice(5))) open=false;
  return {open,tradingDay};
}

export const macroDay=(symbol,now)=>session(symbol,now).tradingDay;
export function macroDelay(symbol,now) {
  if (session(symbol,now).open) return 15000;
  // Every normal reopen is a five-minute boundary. Recheck at that boundary,
  // even when the panel was first opened seconds before it.
  return 300000-now%300000;
}
