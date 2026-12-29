import {createElement, ChartCandlestick, ChevronDown} from "lucide";

const compact = new Intl.NumberFormat("en-US", {notation:"compact", maximumFractionDigits:2});

function marketCap(value,kr) {
  if (!(Number.isFinite(value) && value>0)) return "—";
  if (!kr) return "$"+compact.format(value);
  const trillion=value>=1e12;
  return (value/(trillion?1e12:1e8)).toLocaleString("ko-KR",{maximumFractionDigits:2})+(trillion?"조 원":"억 원");
}

export function describeSymbol(item,briefing) {
  const {symbol,rs,market,kr}=item;
  const sectors=[];
  let member;
  for (const sector of briefing?.sectorPanels || []) {
    const row=sector.items.find(entry=>entry.ticker===symbol);
    if (row) {
      member ??= row;
      sectors.push(sector.label);
    }
  }
  const etf=item.etf || /\bETF\b|^Invesco QQQ Trust|Index (Shares|Fund)$/i.test(item.title);
  const stock=!etf && !market && !item.index;
  const type=etf?"ETF":market?.cfd?"지수 CFD":market?"매크로":item.index?"지수":kr?"한국 주식":"미국 주식";
  const facts=[];
  if (stock) facts.push(["시가총액",marketCap(rs?.marketCap ?? member?.marketCap,kr)]);
  if (rs) {
    facts.push([rs.rsProvisional?"RS 잠정":"RS Rating",rs.rsRatingAll ?? "—"]);
    facts.push(["ATR 21D",Number.isFinite(rs.atr21Pct)?rs.atr21Pct.toFixed(2)+"%":"—"]);
  }
  return {
    symbol,name:item.title,category:sectors.join(" · ") || type,
    asOf:item.asOf || member?.priceDate,unit:(stock && !kr) || etf ? "USD" : "",facts
  };
}

export function rangePosition(bar) {
  if (!bar || bar.closeOnly) return null;
  const {low,high,close}=bar;
  if (![low,high,close].every(Number.isFinite) || close<low || close>high || high===low) return null;
  return 100*(close-low)/(high-low);
}

export function watchDetail(panel,{prefs,save,close}) {
  const box=document.createElement("section");
  box.className="ew-detail";
  box.setAttribute("aria-label","선택 종목 정보");
  box.innerHTML=`
    <div class="ew-detail-head">
      <button type="button" class="ew-disclose"><b></b><span></span>${createElement(ChevronDown).outerHTML}</button>
      <button type="button" class="ew-view" title="차트 보기" aria-label="차트 보기">${createElement(ChartCandlestick).outerHTML}</button>
    </div>
    <div class="ew-detail-body">
      <div class="ew-context"><span></span><small></small></div>
      <div class="ew-last"><strong></strong><small></small><b></b><span></span></div>
      <div class="ew-range"><span></span><i></i><span></span></div>
      <dl></dl>
    </div>`;
  panel.append(box);
  const $=selector=>box.querySelector(selector);
  const toggle=$(".ew-disclose"),body=$(".ew-detail-body");
  function fold() {
    body.hidden=!!prefs.detailClosed;
    toggle.setAttribute("aria-expanded",String(!body.hidden));
    toggle.title=body.hidden?"종목 정보 펼치기":"종목 정보 접기";
  }
  toggle.onclick=()=>{prefs.detailClosed=!prefs.detailClosed;fold();save();};
  $(".ew-view").onclick=close;
  fold();
  let current,source;
  return (item,briefing,quote)=>{
    if (current!==item || source!==briefing) {
      current=item;
      source=briefing;
      const profile=describeSymbol(item,briefing);
      $(".ew-disclose b").textContent=profile.symbol;
      $(".ew-disclose span").textContent=$(".ew-disclose span").title=profile.name;
      $(".ew-context span").textContent=$(".ew-context span").title=profile.category;
      $(".ew-context small").textContent=profile.asOf?profile.asOf+" 기준":"";
      $(".ew-last small").textContent=profile.unit;
      $("dl").replaceChildren(...profile.facts.map(([label,value])=>{
        const pair=document.createElement("div");
        const dt=document.createElement("dt"),dd=document.createElement("dd");
        dt.textContent=label;
        dd.textContent=value;
        pair.append(dt,dd);
        return pair;
      }));
    }
    $(".ew-last strong").textContent=quote?.price ?? "—";
    $(".ew-last b").textContent=quote?.change ?? "";
    $(".ew-last b").className=quote?.direction || "";
    $(".ew-last span").textContent=quote?.period || "";
    $(".ew-last").title=quote?.title || "";
    const pos=rangePosition(quote?.bar);
    $(".ew-range").style.visibility=pos==null?"hidden":"";
    if (pos!=null) {
      $(".ew-range span:first-child").textContent="저 "+quote.low;
      $(".ew-range span:last-child").textContent="고 "+quote.high;
      $(".ew-range i").style.setProperty("--position",pos+"%");
      $(".ew-range").title=quote.period+" 저가 · 현재가 · 고가";
    }
  };
}
