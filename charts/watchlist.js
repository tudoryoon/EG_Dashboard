import {createElement,ChevronDown,ChevronsDownUp,ChevronsUpDown,X} from "lucide";

const number = new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const whole = new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
const signed = (n,fmt)=>(n>0?"+":"")+fmt.format(n);
const storageKey = "eg.watchlist.v1";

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

export function mountWatchlist(root,{briefing,items,choose,ticker,signal}) {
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
    <div class="ew-head">
      <label>Daily Briefing ${createElement(ChevronDown).outerHTML}
        <select aria-label="섹터 바로가기"></select>
      </label>
      <time></time><button type="button" data-fold></button>
      <button type="button" data-close title="관심종목 닫기" aria-label="관심종목 닫기">${createElement(X).outerHTML}</button>
    </div>
    <div class="ew-cols"><span>종목</span><span>종가</span><span>등락</span><span>등락률</span></div>
    <div class="ew-list"></div>`;
  const shade = document.createElement("div");
  shade.className="ew-shade";shade.hidden=true;
  root.append(shade,panel);
  const list = panel.querySelector(".ew-list"), fold = panel.querySelector("[data-fold]");
  const jump = panel.querySelector("select"), sections = new Map();
  function save() {
    try {localStorage.setItem(storageKey,JSON.stringify({open:prefs.open,closed:[...collapsed]}));} catch {}
  }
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
    sections.clear();buttons=[];
    jump.replaceChildren(new Option("섹터 바로가기",""));
    panel.querySelector("time").textContent=next.updatedAt;
    for (const group of next.sectorPanels) {
      const section=document.createElement("section"), head=document.createElement("button");
      section.className="ew-sector";head.type="button";
      head.className="ew-heading";
      const count=document.createElement("small");
      count.textContent=group.items.length;
      head.append(createElement(ChevronDown),group.label,count);
      const rows=document.createElement("div");
      for (const item of group.items) {
        const row=document.createElement("button");
        row.type="button";row.className="ew-row";
        row.dataset.ticker=item.ticker;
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
    foldState();mark();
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
    update();
    if (open) {
      load();
      if (anchor && !anchor.parentNode.hidden && anchor.dataset.ticker===ticker()) reveal(anchor);
    }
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
  if (typeof briefing==="function") {
    const timer=setInterval(load,300000);
    signal.addEventListener("abort",()=>clearInterval(timer),{once:true});
  }
  reset();
  return update;
}
