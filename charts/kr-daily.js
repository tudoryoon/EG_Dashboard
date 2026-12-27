import {history} from "./series.js";

// Domestic shares are not the US ADRs. Keep these daily bars and drawings
// under their original exchange symbols, with no US extended-session data.
const records = new Map();
export async function koreanHistory(symbol,frame) {
  let record = records.get(symbol);
  if (!record || Date.now()-record.at>300000) {
    const request = fetch("https://eg-charts.tmdals2008.workers.dev/kr-daily?symbol="+encodeURIComponent(symbol),
      {signal:AbortSignal.timeout(12500)}).then(async response=>{
      if (!response.ok) throw new Error("KR history unavailable");
      const data = await response.json();
      if (data.symbol!==symbol) throw new Error("Unexpected Korean equity");
      return data;
    });
    record={at:Date.now(),request};
    records.set(symbol,record);
    request.catch(()=>{if (records.get(symbol)===record) records.delete(symbol);});
  }
  const bars = history({index:await record.request},null,frame);
  for (const bar of bars) bar.won=true;
  return bars;
}
