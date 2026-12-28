import {createElement,ChevronDown,ChevronsDownUp,ChevronsUpDown,X} from "lucide";
import {macro,macroWatch} from "./macro.js";

const number = new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const whole = new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
const signed = (n,fmt)=>(n>0?"+":"")+fmt.format(n);
const storageKey = "eg.watchlist.v1";
const marketTime = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul",dateStyle:"short",timeStyle:"medium"});
const macroGroup = {key:"chart-macro",label:"매크로",items:[...macroWatch.keys()].map(ticker=>({ticker}))};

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
  const label=macroWatch.get(symbol), market=macro.get(symbol);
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

export function mountWatchlist(root,{briefing,items,choose,ticker,signal,readMacro}) {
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
      <time></time><button type="button" data-fold></button>
      <button type="button" data-close title="관심종목 닫기" aria-label="관심종목 닫기">${createElement(X).outerHTML}</button>
    </div>
    <div class="ew-cols"><span>종목</span><span>가격</span><span>등락</span><span>등락률</span></div>
    <div class="ew-list"></div>`;
  const shade = document.createElement("div");
  shade.className="ew-shade";shade.hidden=true;
  root.append(shade,panel);
  const list = panel.querySelector(".ew-list"), fold = panel.querySelector("[data-fold]");
  const jump = panel.querySelector("select"), sections = new Map();
  const macroRows = new Map();
  const quotes={}, due=new Map();
  let quoteTimer, fetching=false;
  function paintQuotes() {
    for (const [symbol,row] of macroRows) {
      const quote=quotes[symbol];
      const when=quote?.date?.includes("T") ? marketTime.format(new Date(quote.date))+" KST" : quote?.date;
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
  async function refreshQuotes() {
    clearTimeout(quoteTimer);
    if (!open || document.hidden || collapsed.has(macroGroup.key) || fetching || signal.aborted) return;
    const now=Date.now();
    fetching=true;
    try {
      await Promise.all([...macroWatch.keys()].map(async key=>{
        if (due.get(key)>now) return;
        const next=await readMacro(key);
        due.set(key,readMacro.next(key));
        if (next) quotes[key]=next;
        else if (quotes[key]) quotes[key]={...quotes[key],stale:true};
      }));
    } finally {
      fetching=false;
      if (!signal.aborted && open && !document.hidden && !collapsed.has(macroGroup.key)) {
        paintQuotes();
        const wait=Math.min(...due.values())-Date.now();
        quoteTimer=setTimeout(refreshQuotes,Math.max(100,wait));
      }
    }
  }
  function save() {
    try {localStorage.setItem(storageKey,JSON.stringify({...prefs,closed:[...collapsed]}));} catch {}
  }
  const fitWidth=resizeWatchlist(root,panel,narrow,prefs,save,signal);
  function mark() {
    for (const row of selected) row.setAttribute("aria-pressed","false");
    const symbol=ticker();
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
    section.firstElementChild.setAttribute("aria-expanded",String(!close));
    section.lastElementChild.hidden=close;
    if (close) collapsed.add(key); else collapsed.delete(key);
    if (key===macroGroup.key) refreshQuotes();
  }
  fold.onclick=()=>{
    const close=[...sections.keys()].some(k=>!collapsed.has(k));
    for (const key of sections.keys()) toggle(key,close);
    list.scrollTop=0;
    foldState();save();
  };
  jump.onchange=()=>{
    const key=jump.value;
    if (!sections.has(key)) return;
    toggle(key,false);foldState();save();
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
  function draw(next) {
    if (!next?.sectorPanels?.length) throw new Error("Missing briefing");
    const scroll=list.scrollTop;
    const fragment=document.createDocumentFragment();
    sections.clear();macroRows.clear();buttons=[];
    jump.replaceChildren(new Option("섹터 바로가기",""));
    panel.querySelector("time").textContent=next.updatedAt;
    for (const group of [macroGroup,...next.sectorPanels]) {
      const section=document.createElement("section"), head=document.createElement("button");
      section.className="ew-sector";head.type="button";
      head.className="ew-heading";
      const count=document.createElement("small");
      count.textContent=group===macroGroup ? "장중 15초 · KST" : group.items.length;
      head.append(createElement(ChevronDown),group.label,count);
      const rows=document.createElement("div");
      for (const item of group.items) {
        const row=document.createElement("button");
        row.type="button";row.className="ew-row";
        row.dataset.ticker=item.ticker;
        if (group===macroGroup) {
          macroRows.set(item.ticker,row);
          row.classList.add("ew-macro");
          if (macro.get(item.ticker).yield) row.classList.add("ew-rate");
        }
        row.disabled=!items.has(item.ticker);
        row.title=[item.name,item.priceDate,item.currency,item.isStalePrice?"이전 시세":"",row.disabled?"차트 미지원":""].filter(Boolean).join(" · ");
        row.setAttribute("aria-pressed","false");
        if (item.isStalePrice) row.classList.add("ew-stale");
        else if (item.dayChangePct) row.classList.add(item.dayChangePct>0?"ew-up":"ew-down");
        for (const value of quoteCells(item)) {
          const span=document.createElement("span");span.textContent=value;row.append(span);
        }
        rows.append(row);buttons.push(row);
      }
      head.onclick=()=>{toggle(group.key,!rows.hidden);foldState();save();};
      section.append(head,rows);
      sections.set(group.key,section);
      jump.add(new Option(group.label,group.key));
      toggle(group.key,collapsed.has(group.key));
      fragment.append(section);
    }
    list.replaceChildren(fragment);
    data=next;anchor=null;list.scrollTop=scroll;
    paintQuotes();foldState();mark();
  }
  function activate(row) {
    if (!row || row.disabled) return;
    anchor=row;
    choose(items.get(row.dataset.ticker));
    if (narrow.matches) display(false);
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
    if (loading || !open || document.hidden || Date.now()-checked<300000) return;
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
    root.classList.toggle("ec-watching",open);
    panel.hidden=!open;shade.hidden=!open||!narrow.matches;
    fitWidth();
    update();
    if (open) {
      load();
      refreshQuotes();
      if (anchor && !anchor.parentNode.hidden && anchor.dataset.ticker===ticker()) reveal(anchor);
    } else clearTimeout(quoteTimer);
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
    if (e.key==="Escape" && open && (narrow.matches || panel.contains(document.activeElement))) {
      e.preventDefault();close();
    }
  },{signal,capture:true});
  const reset=()=>display(!narrow.matches && prefs.open!==false);
  narrow.addEventListener("change",reset,{signal});
  document.addEventListener("visibilitychange",load,{signal});
  document.addEventListener("visibilitychange",refreshQuotes,{signal});
  signal.addEventListener("abort",()=>clearTimeout(quoteTimer),{once:true});
  if (typeof briefing==="function") {
    const timer=setInterval(load,300000);
    signal.addEventListener("abort",()=>clearInterval(timer),{once:true});
  }
  reset();
  return update;
}
