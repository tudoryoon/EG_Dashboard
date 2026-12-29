import {createElement, RefreshCw, X} from "lucide";

const directory = "https://tudoryoon.github.io/EG_Dashboard/charts/catalog-exchanges.json";
let listings;
function exchanges() {
  if (!listings) {
    listings = fetch(directory,{signal:AbortSignal.timeout(8500)}).then(async response=>{
      if (!response.ok) throw new Error("Exchange directory unavailable");
      const data=await response.json();
      if (!data.NASDAQ?.includes("AAPL")) throw new Error("Invalid exchange directory");
      return data;
    }).catch(error=>{listings=null; throw error;});
  }
  return listings;
}

// Unqualified tickers can silently resolve to an unrelated foreign listing.
export function listedSymbol(ticker,groups) {
  const symbol=ticker.replace("-",".");
  const venue=Object.keys(groups).find(key=>groups[key].includes(symbol));
  return venue ? venue+":"+symbol : null;
}

export function widgetUrl(symbol,dark,domain) {
  const url=new URL("https://www.tradingview-widget.com/embed-widget/advanced-chart/?locale=kr");
  url.hash=encodeURIComponent(JSON.stringify({
    symbol,interval:"M",range:"ALL",withdateranges:true,timezone:"Asia/Seoul",
    theme:dark?"dark":"light",style:"1",allow_symbol_change:false,save_image:false,
    autosize:true,width:"100%",height:"100%",utm_source:domain,utm_medium:"widget_new",
    utm_campaign:"advanced-chart"
  }));
  return url.href;
}

// Only the active symbol gets an isolated provider chart. Never replace the
// workspace dataset or send its drawings, indicators or sync keys to the frame.
export function openLongHistory(host,item,dark) {
  const dialog=document.createElement("dialog");
  dialog.className="ec-history";
  dialog.setAttribute("aria-label",item.symbol+" 최대 기간 차트");
  dialog.innerHTML=`
    <div class="ec-history-head">
      <strong></strong><span></span>
      <button type="button" title="다시 조회" aria-label="다시 조회"></button>
      <button type="button" title="차트로 돌아가기" aria-label="차트로 돌아가기" autofocus></button>
    </div>
    <div class="ec-history-body"><span role="status"></span></div>
    <a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank">Track all markets on TradingView</a>`;
  const [retry,close]=dialog.querySelectorAll("button");
  retry.append(createElement(RefreshCw));
  close.append(createElement(X));
  dialog.querySelector("strong").textContent=item.symbol+" · 최대 기간";
  dialog.querySelector(".ec-history-head span").textContent=item.title;
  const body=dialog.querySelector(".ec-history-body");
  const status=body.querySelector("span");
  const credit=dialog.querySelector("a");
  host.append(dialog);
  dialog.onclose=()=>dialog.remove();
  close.onclick=()=>dialog.close();
  dialog.showModal();
  async function load() {
    retry.disabled=true;
    body.replaceChildren(status);
    status.textContent="장기 차트 불러오는 중…";
    try {
      const symbol=await exchanges().then(groups=>listedSymbol(item.symbol,groups));
      if (!dialog.open || !dialog.isConnected) return;
      if (!symbol) {
        status.textContent="현재 미국 상장 명부에서 거래소를 확인할 수 없습니다.";
        return;
      }
      const frame=document.createElement("iframe");
      frame.title=symbol+" · TradingView";
      frame.referrerPolicy="origin";
      frame.src=widgetUrl(symbol,dark,location.hostname);
      frame.onload=()=>status.remove();
      credit.href="https://www.tradingview.com/symbols/"+symbol.replace(":","-")+"/";
      body.append(frame);
    } catch {
      status.textContent="거래소 명부를 불러오지 못했습니다.";
    } finally {
      retry.disabled=false;
    }
  }
  retry.onclick=load;
  load();
}
