import {createElement,ChevronDown,ChevronsDownUp,ChevronsUpDown,FolderPlus,Pencil,Plus,X} from "lucide";
import {macro,macroWatch} from "./macro.js";
import {extendedReturn,extendedWindow,stockHours} from "./stock-hours.js";
import {pollDelay} from "./live.js";
import {watchEditor,watchGroups} from "./watch-editor.js";
import {watchDetail} from "./watch-detail.js";
import {indexCfds} from "./series.js";

const number = new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const whole = new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
const signed = (n,fmt)=>(n>0?"+":"")+fmt.format(n);
const storageKey = "eg.watchlist.v1";
const marketTime = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul",dateStyle:"short",timeStyle:"medium"});
const macroGroup = {key:"chart-macro",label:"매크로",items:[...macroWatch.keys()].map(ticker=>({ticker}))};
const indexReferences=new Map([
  ["IWM",{label:"러셀2000",instrument:"IWM ETF"}],
  ["SOXX",{label:"반도체",instrument:"SOXX ETF"}],
  ["^IXIC",{label:"나스닥종합",instrument:"IXIC 지수"}]
]);
export const indexGroup={key:"chart-cfds",label:"주요 지수",pinned:true,
  items:[...indexCfds.keys(),...indexReferences.keys()].map(ticker=>({ticker}))};
export const etfGroup={key:"chart-etfs",label:"주요 ETF",pinned:true,
  items:["CALF","SCHD"].map(ticker=>({ticker,needsPrice:true}))};

export function watchBounds(available,narrow) {
  const max = narrow ? Math.min(available,640) : Math.min(Math.floor(available/2),680);
  return {min:Math.min(228,max),max};
}

function resizeWatchlist(root,panel,narrow,prefs,save,signal) {
  const handle=panel.querySelector(".ew-resize");
  const key=()=>narrow.matches?"mobileWidth":"width";
  let min,max,width,drag,frame;
  function setWidth(value) {
    width=Math.round(Math.min(max,Math.max(min,value)));
    root.style.setProperty("--watch-width",width+"px");
    handle.setAttribute("aria-valuenow",width);
    handle.setAttribute("aria-valuetext",width+"px");
  }
  function fit() {
    if (panel.hidden || !root.clientWidth) return;
    ({min,max}=watchBounds(root.clientWidth,narrow.matches));
    handle.setAttribute("aria-valuemin",min);
    handle.setAttribute("aria-valuemax",max);
    const stored=prefs[key()];
    setWidth(Number.isFinite(stored)?stored:parseFloat(getComputedStyle(root).getPropertyValue("--watch-default")));
  }
  function remember() {
    prefs[key()]=width;
    save();
  }
  function finish(e) {
    if (!drag || (e && e.pointerId!==drag.id)) return;
    const start=drag;
    drag=null;
    cancelAnimationFrame(frame);
    frame=0;
    root.classList.remove("ec-resizing");
    if (handle.hasPointerCapture(start.id)) handle.releasePointerCapture(start.id);
    if (e?.type==="pointerup") {
      setWidth(start.width+(start.x-e.clientX)*start.scale);
      if (width!==start.width) remember();
    } else setWidth(start.width);
  }
  handle.onpointerdown=e=>{
    if (!e.isPrimary || e.button!==0 || drag) return;
    handle.setPointerCapture(e.pointerId);
    // The dashboard can be zoomed independently from the browser viewport.
    drag={id:e.pointerId,width,x:e.clientX,scale:panel.offsetWidth/panel.getBoundingClientRect().width};
    root.classList.add("ec-resizing");
  };
  handle.onpointermove=e=>{
    if (!drag || e.pointerId!==drag.id) return;
    drag.next=drag.width+(drag.x-e.clientX)*drag.scale;
    if (!frame) frame=requestAnimationFrame(()=>{frame=0;setWidth(drag.next);});
  };
  handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=finish;
  handle.ondblclick=()=>{delete prefs[key()];fit();save();};
  handle.onkeydown=e=>{
    const step=e.shiftKey?40:10;
    const values={ArrowLeft:width+step,ArrowRight:width-step,Home:min,End:max};
    if (!Object.hasOwn(values,e.key) || drag) return;
    e.preventDefault();
    setWidth(values[e.key]);remember();
  };
  const observer=new ResizeObserver(()=>{if (!drag) fit();});
  observer.observe(root);
  signal.addEventListener("abort",()=>{observer.disconnect();finish();},{once:true});
  return ()=>{finish();fit();};
}

export function quoteCells(item) {
  const {price,previousClose,dayChangePct:pct,isStalePrice:stale} = item;
  const won = item.currency==="KRW", fmt = won?whole:number;
  const delta = !stale && Number.isFinite(price) && Number.isFinite(previousClose)
    ? Number((price-previousClose).toFixed(won?0:2)):null;
  return [won ? item.label.replace(/ KR$/,"") : item.ticker,
    Number.isFinite(price)?fmt.format(price):"—",
    delta==null?"—":signed(delta,fmt),
    !stale && Number.isFinite(pct)?signed(pct,number)+"%":"—"];
}

export function macroCells(symbol,quote) {
  const label=macroWatch.get(symbol) || symbol, market=macro.get(symbol);
  if (!Number.isFinite(quote?.price)) return [label,"—","—","—"];
  const {price,previousClose}=quote;
  const value=price.toLocaleString("en-US",{minimumFractionDigits:market.precision,maximumFractionDigits:market.precision});
  const change=Number.isFinite(previousClose)?price-previousClose:NaN;
  const diff=market.yield ? Number((change*100).toFixed(1)) : Number(change.toFixed(market.precision));
  const pct=previousClose ? Number((100*change/previousClose).toFixed(2)) : null;
  return [label,value+(market.yield?"%":""),
    Number.isFinite(diff)?(diff>0?"+":"")+diff.toFixed(market.yield?1:market.precision)+(market.yield?"bp":""):"—",
    pct==null?"—":signed(pct,number)+"%"];
}

export function extendedCell(quote,session,now) {
  const value=extendedReturn(quote,session,now);
  if (!value) return null;
  const time=quote.source==="Nasdaq" ? marketTime.format(quote.at).slice(0,16) :
    quote.nightDate ? null : marketTime.format(quote.at);
  const title=[session.session,time?"마지막 체결 "+time+" KST":"체결 시각 미제공",
    session.closeDate+" 종가 $"+number.format(quote.close)+" → $"+number.format(quote.price),
    quote.source || (quote.delayed?"CNBC 지연 시세":"CNBC")].join(" · ");
  return {...value,title};
}

// Stable batches share the edge cache across viewers. A ticker in several
// sectors is requested once and updates every occurrence.
function watchExtended(list,origin,signal) {
  const visible=new Set();
  let entries=[],batches=[],timer,active=false,lastStart;
  const observer=new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      if (isIntersecting && list.contains(target)) visible.add(target);
      else visible.delete(target);
    }
    schedule(100);
  },{root:list,rootMargin:"64px 0px"});
  function paint(batch,quotes,session,now) {
    for (const [symbol,rows] of batch.entries) {
      const quote=quotes[symbol],prior=batch.latest.get(symbol);
      // A returning BOATS print takes precedence even if the backup was newer.
      const sameVenue=(prior?.source==="BOATS")===(quote?.source==="BOATS");
      const current=sameVenue && prior?.at>quote?.at && prior.at>=session?.start ? prior : quote;
      const value=extendedCell(current,session,now);
      if (value && current.at) batch.latest.set(symbol,current);
      for (const row of rows) {
        const cell=row.lastElementChild;
        cell.textContent=value?.text ?? "—";
        cell.title=value?.title ?? (session?"현재 세션 체결 없음 또는 시세 미수신":"시간외 거래시간 아님");
        cell.classList.toggle("ew-gain",value?.pct>0);
        cell.classList.toggle("ew-loss",value?.pct<0);
      }
    }
  }
  function schedule(delay) {
    clearTimeout(timer);
    if (active && !signal.aborted) timer=setTimeout(refresh,delay);
  }
  async function request(batch) {
    batch.pending=true;
    const url=new URL("/extended",origin);
    url.searchParams.set("symbols",batch.entries.map(([symbol])=>symbol).sort().join(","));
    let quotes={};
    try {
      const response=await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(10000)])});
      if (response.ok) quotes=await response.json();
    } catch { /* A missing quote is not a flat trade. */ }
    batch.pending=false;
    if (!active || signal.aborted || !batches.includes(batch)) return;
    const now=Date.now();
    paint(batch,quotes,extendedWindow(now),now);
  }
  function refresh() {
    const now=Date.now(),session=extendedWindow(now);
    if (!batches.length || lastStart!==session?.start) {
      // BOATS has a page per symbol, whereas CNBC accepts a single batch.
      const size=session?.session==="야간"?6:48;
      batches=[];
      for (let i=0;i<entries.length;i+=size)
        batches.push({entries:entries.slice(i,i+size),next:0,latest:new Map()});
    }
    let wait=60000-now%60000;
    for (const batch of batches) {
      if (lastStart!==session?.start || batch.next && now-batch.next>15000) {
        paint(batch,{},session,now);
        batch.next=0;
      }
      if (!session || !batch.entries.some(([,rows])=>rows.some(row=>visible.has(row)))) continue;
      if (now>=batch.next && !batch.pending) {
        batch.next=now+15000;
        request(batch);
      }
      wait=Math.min(wait,Math.max(250,batch.next-now));
    }
    lastStart=session?.start;
    schedule(wait);
  }
  signal.addEventListener("abort",()=>{clearTimeout(timer);observer.disconnect();},{once:true});
  return {
    reset(rows) {
      observer.disconnect();
      visible.clear();
      batches=[];
      entries=[...rows];
      for (const group of rows.values()) for (const row of group) observer.observe(row);
      schedule(0);
    },
    display(show) {
      active=show && !document.hidden;
      schedule(0);
    }
  };
}

export function dailyItem(item,bars) {
  const last=bars.at(-1),price=last?.close,previousClose=last?.previousClose ?? bars.at(-2)?.close;
  return {
    ticker:item.symbol,name:item.title,label:item.title.split(" ")[0],currency:item.kr?"KRW":"USD",
    price,previousClose,priceDate:last?.through,
    dayChangePct:previousClose>0 && Number.isFinite(price) ? 100*(price/previousClose-1) : null
  };
}

// Extended trades belong in their separate column, never in the daily return.
export function regularQuote(data,now) {
  const [open,close]=data.regular[0];
  const bar=data.rows.find(([t])=>t>=open && t<close);
  if (!bar) return null;
  const price=data.regularPrice ?? bar[4],previousClose=data.previousClose;
  const at=data.regularAt ?? bar[0]*1000;
  const active=stockHours(now).session==="정규장";
  const stale=active && now-at>120000;
  const date=new Date(active?at:open*1000).toISOString();
  return {price,previousClose,date:active?date:date.slice(0,10),source:"Yahoo · 정규장",stale,
    status:stale?"이전 시세":active?null:"종가",
    pct:!stale && previousClose>0 ? 100*(price/previousClose-1) : null};
}

export function stockQuote(item,data,now) {
  const quote=data && regularQuote(data,now);
  if (!quote || !Number.isFinite(quote.price) || quote.price<=0) return item;
  const priceDate=quote.date.slice(0,10);
  if (priceDate<item.priceDate || (quote.stale && priceDate<stockHours(now).date)) return item;
  const previousClose=quote.previousClose>0 ? quote.previousClose :
    priceDate===item.priceDate ? item.previousClose : null;
  return {...item,priceDate,price:quote.price,previousClose,isStalePrice:quote.stale,
    dayChangePct:previousClose>0 ? 100*(quote.price/previousClose-1) : null,
    source:quote.source,asOf:quote.date};
}

export function mountWatchlist(root,{briefing,items,choose,ticker,activeQuote,signal,readMacro,readCfd,readLive,readDaily,quotesOrigin}) {
  const narrow = matchMedia("(max-width:960px)");
  let prefs = {};
  try {prefs=JSON.parse(localStorage.getItem(storageKey))||{};} catch {}
  const collapsed = new Set(prefs.closed||[]);
  let open=false, data, selected=[], anchor, buttons=[], loading=false, checked=0;
  const panel = document.createElement("aside");
  panel.className="ec-watch";
  panel.hidden=true;
  panel.setAttribute("aria-label","Daily Briefing 관심종목");
  panel.innerHTML=`
    <div class="ew-resize" role="separator" tabindex="0" aria-orientation="vertical"
      aria-label="관심종목 너비 조절" title="너비 조절 · 더블클릭으로 초기화"></div>
    <div class="ew-head">
      <label>Daily Briefing ${createElement(ChevronDown).outerHTML}
        <select aria-label="섹터 바로가기"></select>
      </label>
      <time></time>
      <div>
        <button type="button" data-add disabled title="심볼 추가" aria-label="심볼 추가">${createElement(Plus).outerHTML}</button>
        <button type="button" data-create disabled title="분류 추가" aria-label="분류 추가">${createElement(FolderPlus).outerHTML}</button>
        <button type="button" data-fold></button>
        <button type="button" data-close title="관심종목 닫기" aria-label="관심종목 닫기">${createElement(X).outerHTML}</button>
      </div>
    </div>
    <div class="ew-cols"><span>종목</span><span>가격</span><span>등락</span><span>등락률</span><span title="야간·프리마켓은 직전 거래일, 애프터마켓은 당일 정규장 종가 대비">시간외</span></div>
    <div class="ew-list"></div>`;
  const shade = document.createElement("div");
  shade.className="ew-shade";shade.hidden=true;
  root.append(shade,panel);
  const list = panel.querySelector(".ew-list"), fold = panel.querySelector("[data-fold]");
  const extended=watchExtended(list,quotesOrigin,signal);
  const jump = panel.querySelector("select"), sections = new Map();
  let groups=[];
  const editor=watchEditor(panel,items,ticker,()=>groups,(key,change)=>{
    const edits=structuredClone(prefs.edits || {custom:[],names:{},symbols:{}});
    change(edits);
    const wasClosed=collapsed.delete(key);
    if (!save({...prefs,edits})) {
      if (wasClosed) collapsed.add(key);
      return false;
    }
    prefs.edits=edits;
    draw(data);
    if (sections.has(key)) list.scrollTop=sections.get(key).offsetTop;
    return true;
  });
  panel.querySelector("[data-add]").onclick=()=>editor.open("symbols");
  panel.querySelector("[data-create]").onclick=()=>editor.open("create");
  const marketRows = new Map();
  const quotes={}, due=new Map();
  let quoteTimer, fetching=false;
  async function readReference(symbol) {
    const data=await readLive(symbol).catch(()=>null);
    const live=data && regularQuote(data,Date.now());
    if (live || quotes[symbol]) return live;
    const item=items.get(symbol);
    const daily=await readDaily(item).then(bars=>dailyItem(item,bars)).catch(()=>null);
    if (!Number.isFinite(daily?.price)) return null;
    return {...daily,date:daily.priceDate,pct:daily.dayChangePct,source:"저장된 일봉",status:"일봉"};
  }
  function paintQuotes() {
    for (const [row,symbol] of marketRows) {
      const quote=quotes[symbol];
      const when=quote?.date?.includes("T") ? marketTime.format(new Date(quote.date))+" KST" : quote?.date;
      const cfd=indexCfds.get(symbol);
      const reference=indexReferences.get(symbol);
      if (cfd || reference) {
        const pct=quote?.pct;
        const status=quote ? quote.status : "미수신";
        row.title=[items.get(symbol).title,symbol,quote?.source,status,when,
          cfd?"Biquote 일간 등락률":"전일 정규장 종가 대비"].filter(Boolean).join(" · ");
        row.classList.toggle("ew-up",pct>0);
        row.classList.toggle("ew-down",pct<0);
        row.classList.toggle("ew-stale",!quote || quote.stale);
        row.children[0].textContent=(cfd || reference).label;
        row.children[0].dataset.asof=!quote || quote.stale ? status :
          reference && status ? when.slice(5,10)+" "+status : when.slice(11,19);
        const precision=cfd ? items.get(symbol).market.precision : 2;
        row.children[1].textContent=quote ? quote.price.toLocaleString("en-US",{
          minimumFractionDigits:precision,maximumFractionDigits:precision
        }) : "—";
        row.children[1].dataset.asof=reference?.instrument ?? symbol;
        if (reference) row.children[2].textContent=quoteCells({...quote,isStalePrice:quote?.stale})[2];
        row.children[3].textContent=Number.isFinite(pct) ? signed(pct,number)+"%" : "—";
        continue;
      }
      const diff=Number.isFinite(quote?.previousClose)?quote.price-quote.previousClose:NaN;
      row.title=[macro.get(symbol).title,quote?.source,when,quote?.delayed?"지연 시세":"",
        quote?.stale?"이전 시세":"",!quote?"시세 미수신":""].filter(Boolean).join(" · ");
      row.classList.toggle("ew-up",diff>0 && !quote.stale);
      row.classList.toggle("ew-down",diff<0 && !quote.stale);
      row.classList.toggle("ew-stale",!!quote?.stale);
      macroCells(symbol,quote).forEach((text,i)=>row.children[i].textContent=text);
      const today=when?.slice(0,10)===marketTime.format(Date.now()).slice(0,10);
      row.children[0].dataset.asof=quote?.stale?"이전 시세":when ?
        (today && quote.date.includes("T") ? when.slice(11,16) : when.slice(5,10))+(quote.delayed?" 지연":"") : "";
    }
  }
  const visibleMarkets=()=>new Set([...marketRows].filter(([row])=>!row.parentNode.hidden).map(([,key])=>key));
  async function refreshQuotes() {
    clearTimeout(quoteTimer);
    if (!open || document.hidden || signal.aborted || fetching) return;
    const now=Date.now();
    fetching=true;
    try {
      await Promise.all([...visibleMarkets()].map(async key=>{
        if (due.get(key)>now) return;
        const reference=indexReferences.has(key);
        const read=reference?readReference:indexCfds.has(key)?readCfd:readMacro;
        const next=await read(key);
        due.set(key,reference?now+pollDelay(now,false):read.next(key));
        if (next) quotes[key]=next;
        else if (quotes[key]) quotes[key]={...quotes[key],stale:true,status:"이전 시세",pct:null};
        if (reference || indexCfds.has(key)) paintQuotes();
      }));
    } finally {
      fetching=false;
      const active=visibleMarkets();
      if (open && !signal.aborted && !document.hidden && active.size) {
        paintQuotes();
        const wait=Math.min(...[...active].map(key=>due.get(key) || 0))-Date.now();
        quoteTimer=setTimeout(refreshQuotes,Math.max(100,wait));
      }
    }
  }
  function save(value=prefs) {
    try {localStorage.setItem(storageKey,JSON.stringify({...value,closed:[...collapsed]}));return true;}
    catch {return false;}
  }
  const fitWidth=resizeWatchlist(root,panel,narrow,prefs,save,signal);
  const detail=watchDetail(panel,{prefs,save,close});
  function mark() {
    const symbol=ticker();
    detail(items.get(symbol),data,activeQuote());
    if (selected.length && selected[0].dataset.ticker===symbol && list.contains(selected[0])) return;
    for (const row of selected) row.setAttribute("aria-pressed","false");
    selected=buttons.filter(b=>b.dataset.ticker===symbol);
    for (const row of selected) row.setAttribute("aria-pressed","true");
  }
  function foldState() {
    const all=sections.size>0 && [...sections.keys()].every(k=>collapsed.has(k));
    fold.title=all?"전체 펼치기":"전체 접기";
    fold.setAttribute("aria-label",fold.title);
    fold.replaceChildren(createElement(all?ChevronsUpDown:ChevronsDownUp));
  }
  function toggle(key,close) {
    const section=sections.get(key);
    section.querySelector(".ew-heading").setAttribute("aria-expanded",String(!close));
    section.lastElementChild.hidden=close;
    if (close) collapsed.add(key); else collapsed.delete(key);
  }
  fold.onclick=()=>{
    const close=[...sections.keys()].some(k=>!collapsed.has(k));
    for (const key of sections.keys()) toggle(key,close);
    list.scrollTop=0;
    foldState();save();refreshQuotes();
  };
  jump.onchange=()=>{
    const key=jump.value;
    if (!sections.has(key)) return;
    toggle(key,false);foldState();save();refreshQuotes();
    list.scrollTop=sections.get(key).offsetTop;
    jump.selectedIndex=0;
  };
  function reveal(row) {
    if (!row?.offsetHeight) return;
    const y=row.getBoundingClientRect().top-list.getBoundingClientRect().top;
    const header=row.parentNode.previousElementSibling.offsetHeight;
    if (y<header) list.scrollTop+=y-header;
    else if (y+row.offsetHeight>list.clientHeight) list.scrollTop+=y+row.offsetHeight-list.clientHeight;
  }
  // The briefing is a starting snapshot. Share the chart feed across visible
  // memberships and bound in-flight requests during fast scrolls.
  const daily=new Map(),visibleDaily=new Set(),pending=new Set();
  let stockTimer;
  function paintDaily(row,quote) {
    const symbol=row.dataset.ticker,item=items.get(symbol);
    if (!Number.isFinite(quote?.price)) {
      row.title=item.title+" · 시세 미수신";
      row.classList.add("ew-stale");
      return;
    }
    const when=quote.asOf?.includes("T") ? marketTime.format(new Date(quote.asOf))+" KST" : quote.priceDate;
    row.title=[item.title,when,quote.currency,quote.source,quote.isStalePrice?"이전 시세":""].filter(Boolean).join(" · ");
    row.classList.toggle("ew-stale",!!quote.isStalePrice);
    row.classList.toggle("ew-up",!quote.isStalePrice && quote.dayChangePct>0);
    row.classList.toggle("ew-down",!quote.isStalePrice && quote.dayChangePct<0);
    const cells=item.market?macroCells(symbol,quote):quoteCells(quote);
    cells.forEach((text,i)=>row.children[i].textContent=text);
  }
  async function refreshStock(symbol,entry,now) {
    pending.add(symbol);
    const item=items.get(symbol);
    try {
      const session=extendedWindow(now);
      let quote=entry.quote;
      if (entry.us) {
        const feed=await readLive(symbol).catch(()=>null);
        quote=stockQuote(quote,feed,Date.now());
      }
      if (!entry.us || !Number.isFinite(quote?.price) || (session && quote.priceDate<session.closeDate)) {
        const saved=await readDaily(item).then(bars=>dailyItem(item,bars)).catch(()=>null);
        if (Number.isFinite(saved?.price) && (!quote?.priceDate || saved.priceDate>quote.priceDate)) quote=saved;
      }
      if (signal.aborted || daily.get(symbol)!==entry) return;
      entry.quote=quote;
      entry.next=now+(entry.us ? pollDelay(now,false) : 300000);
      for (const row of entry.rows) paintDaily(row,quote);
    } finally {
      pending.delete(symbol);
      refreshVisible();
    }
  }
  function refreshVisible() {
    clearTimeout(stockTimer);
    if (!open || document.hidden || signal.aborted || !visibleDaily.size) return;
    const now=Date.now(),session=extendedWindow(now);
    let wait=Infinity;
    for (const row of visibleDaily) {
      const symbol=row.dataset.ticker,entry=daily.get(symbol);
      if (!entry || pending.has(symbol)) continue;
      // A published close for this session needs no additional Yahoo call.
      if (entry.us && session && entry.quote.priceDate===session.closeDate &&
          !entry.quote.isStalePrice && !entry.quote.source && entry.quote.price>0) {
        wait=Math.min(wait,pollDelay(now,false));
        continue;
      }
      if (entry.next>now) wait=Math.min(wait,entry.next-now);
      else if (pending.size<4) refreshStock(symbol,entry,now);
    }
    if (Number.isFinite(wait)) stockTimer=setTimeout(refreshVisible,wait);
  }
  const observer=new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      if (isIntersecting && list.contains(target)) {
        visibleDaily.add(target);
      } else visibleDaily.delete(target);
    }
    clearTimeout(stockTimer);
    stockTimer=setTimeout(refreshVisible,100);
  },{root:list,rootMargin:"64px 0px"});
  signal.addEventListener("abort",()=>{observer.disconnect();clearTimeout(stockTimer);},{once:true});
  function draw(next) {
    if (!next?.sectorPanels?.length) throw new Error("Missing briefing");
    const scroll=list.scrollTop;
    const fragment=document.createDocumentFragment();
    const stocks=new Map();
    sections.clear();marketRows.clear();buttons=[];
    observer.disconnect();visibleDaily.clear();daily.clear();
    jump.replaceChildren(new Option("섹터 바로가기",""));
    panel.querySelector("time").textContent="구성 "+next.updatedAt;
    groups=watchGroups([indexGroup,etfGroup,macroGroup,...next.sectorPanels],prefs.edits);
    for (const group of groups) {
      const section=document.createElement("section"), head=document.createElement("button");
      const bar=document.createElement("div");
      bar.className="ew-bar";
      section.className="ew-sector";head.type="button";
      head.className="ew-heading";
      const count=document.createElement("small"),label=document.createElement("span");
      count.textContent=group.key===indexGroup.key ? "KST" :
        group.key===macroGroup.key ? "장중 15초 · KST" : group.items.length;
      label.textContent=head.title=group.label;
      head.append(createElement(ChevronDown),label,count);
      bar.append(head);
      for (const [mode,title,icon] of [["rename","분류 이름 변경",Pencil],["symbols","심볼 추가",Plus]]) {
        const button=document.createElement("button");
        button.type="button";
        button.title=group.label+" · "+title;
        button.setAttribute("aria-label",button.title);
        button.dataset.edit=mode;
        button.append(createElement(icon));
        button.onclick=()=>editor.open(mode,group.key);
        bar.append(button);
      }
      const rows=document.createElement("div");
      for (const item of group.items) {
        const row=document.createElement("button");
        row.type="button";row.className="ew-row";
        row.dataset.ticker=item.ticker;
        const info=items.get(item.ticker);
        const reference=info && indexReferences.has(item.ticker);
        if (reference || indexCfds.has(item.ticker) || macroWatch.has(item.ticker)) {
          marketRows.set(row,item.ticker);
          row.classList.add("ew-macro");
          if (reference || info?.market?.cfd) row.classList.add("ew-index");
        }
        if (info?.market?.yield) row.classList.add("ew-rate");
        row.disabled=!info;
        row.title=[item.name || info?.title,item.priceDate,item.currency,item.isStalePrice?"이전 시세":"",row.disabled?"차트 미지원":""].filter(Boolean).join(" · ");
        row.setAttribute("aria-pressed","false");
        if (item.isStalePrice) row.classList.add("ew-stale");
        else if (item.dayChangePct) row.classList.add(item.dayChangePct>0?"ew-up":"ew-down");
        for (const value of quoteCells(item)) {
          const span=document.createElement("span");span.textContent=value;row.append(span);
        }
        const extra=document.createElement("span");
        extra.className="ew-extra";
        extra.textContent="—";
        row.append(extra);
        if (info && !info.index && !info.market && !info.kr && (reference || item.currency==="USD" || item.needsPrice)) {
          if (!stocks.has(item.ticker)) stocks.set(item.ticker,[]);
          stocks.get(item.ticker).push(row);
        }
        rows.append(row);buttons.push(row);
        if (info && !marketRows.has(row) && (item.needsPrice || stocks.has(item.ticker))) {
          const symbol=item.ticker;
          if (!daily.has(symbol)) daily.set(symbol,{us:stocks.has(symbol),quote:item,rows:[],next:0});
          daily.get(symbol).rows.push(row);
          observer.observe(row);
        }
      }
      head.onclick=()=>{toggle(group.key,!rows.hidden);foldState();save();refreshQuotes();};
      section.append(bar,rows);
      sections.set(group.key,section);
      jump.add(new Option(group.label,group.key));
      toggle(group.key,collapsed.has(group.key));
      fragment.append(section);
    }
    list.replaceChildren(fragment);
    for (const button of panel.querySelectorAll("[data-add],[data-create]")) button.disabled=false;
    extended.reset(stocks);
    data=next;anchor=null;list.scrollTop=scroll;
    paintQuotes();refreshQuotes();foldState();mark();
  }
  function activate(row) {
    if (!row || row.disabled) return;
    if (narrow.matches && row.dataset.ticker===ticker()) return close();
    anchor=row;
    choose(items.get(row.dataset.ticker));
    if (narrow.matches && prefs.detailClosed) display(false);
    else reveal(row);
  }
  list.onclick=e=>activate(e.target.closest(".ew-row"));
  list.onkeydown=e=>{
    const row=e.target.closest(".ew-row");
    if (!row || !["ArrowUp","ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const visible=buttons.filter(b=>!b.disabled&&!b.parentNode.hidden);
    const next=visible[visible.indexOf(row)+(e.key==="ArrowDown"?1:-1)];
    if (next) {next.focus({preventScroll:true});reveal(next);activate(next);}
  };
  async function load() {
    if (loading || !open || document.hidden) return;
    refreshVisible();
    if (Date.now()-checked<300000 || data && typeof briefing!=="function") return;
    loading=true;
    if (!data) list.textContent="불러오는 중…";
    try {
      const next=typeof briefing==="function"?await briefing():briefing;
      if (signal.aborted) return;
      if (!data || JSON.stringify(next)!==JSON.stringify(data)) draw(next);
      checked=Date.now();
    } catch {
      if (!data) {
        const retry=document.createElement("button");retry.type="button";
        retry.textContent="목록 다시 불러오기";retry.onclick=load;list.replaceChildren(retry);
      }
    } finally {loading=false;}
  }
  function update() {
    for (const b of root.querySelectorAll('[data-action="watchlist"]')) {
      b.setAttribute("aria-expanded",String(open));
      b.setAttribute("aria-pressed",String(open));
    }
    if (open) mark();
  }
  function display(value) {
    open=value;
    if (!open) editor.dialog.close();
    root.classList.toggle("ec-watching",open);
    panel.hidden=!open;shade.hidden=!open||!narrow.matches;
    extended.display(open);
    fitWidth();
    update();
    if (open) {
      load();
      refreshQuotes();
      if (anchor && !anchor.parentNode.hidden && anchor.dataset.ticker===ticker()) reveal(anchor);
    } else {clearTimeout(quoteTimer);clearTimeout(stockTimer);}
  }
  function close() {
    if (!narrow.matches) {prefs.open=false;save();}
    display(false);
  }
  shade.onclick=panel.querySelector("[data-close]").onclick=close;
  root.addEventListener("click",e=>{
    if (!e.target.closest('[data-action="watchlist"]')) return;
    if (open) close();
    else {if (!narrow.matches) {prefs.open=true;save();} display(true);}
  },{signal});
  document.addEventListener("keydown",e=>{
    if (editor.dialog.open) {
      if (e.key==="Escape" && !e.isComposing) {e.preventDefault();editor.dialog.close();}
      return;
    }
    if (e.key==="Escape" && open && (narrow.matches || panel.contains(document.activeElement))) {
      e.preventDefault();close();
    }
  },{signal,capture:true});
  const reset=()=>display(!narrow.matches && prefs.open!==false);
  narrow.addEventListener("change",reset,{signal});
  document.addEventListener("visibilitychange",load,{signal});
  document.addEventListener("visibilitychange",refreshQuotes,{signal});
  document.addEventListener("visibilitychange",()=>extended.display(open),{signal});
  signal.addEventListener("abort",()=>clearTimeout(quoteTimer),{once:true});
  const timer=setInterval(load,300000);
  signal.addEventListener("abort",()=>clearInterval(timer),{once:true});
  reset();
  return update;
}
