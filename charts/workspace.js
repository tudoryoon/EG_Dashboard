import {createElement, Search, Moon, Sun, Expand, Shrink, Settings2, MousePointer2, TrendingUp,
  Minus, Plus, Square, ChartNoAxesGantt, Trash2, Undo2, Lock, Unlock, Eye, EyeOff, X, RefreshCw,
  ZoomIn, ZoomOut, Scan, ChartCandlestick, ChevronLeft, ChevronRight, Grid2X2, Save,
  Maximize2, Minimize2, Smartphone, List, CalendarArrowUp, Link2, Link2Off} from "lucide";
import {layouts, cells, defaultWorkspace, changeLayout, snapshot, timeTargets, changeTime} from "./layouts.js";
import {recentSeries, quoteCache} from "./cache.js";
import {liveSeries,pollDelay} from "./live.js";
import {extendedReturn,extendedWindow,stockHours} from "./stock-hours.js";
import {macroWatch,macroDelay} from "./macro.js";
import {macroReader} from "./macro-feed.js";
import {cfdReader,cfdBars} from "./cfd.js";
import {macroSeries} from "./macro-bars.js";
import {defaults, makeEngine} from "./engine.js";
import {includeSma10,lineLimit} from "./sma.js";
import {colors,periods,upgradeIndicators} from "./momentum.js";
import {ranges,displayDay} from "./ranges.js";
import {openLongHistory} from "./long-history.js";
import {connectionMenu} from "./sync-controls.js";
import {mountWatchlist} from "./watchlist.js";
import {koreanHistory} from "./kr-daily.js";
import {baseKey as storeKey,workspaceKey as boardKey,presetsKey,equal} from "./sync-data.js";
import {catalog, search, feeds, history, dailyQuotes, intraday, intervals, withRecentQuarters} from "./series.js";

function read(key, fallback) {
  try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch {return fallback;}
}
function save(key, value) {
  try {localStorage.setItem(key,JSON.stringify(value));return true;} catch {return false;}
}
const icon = image => createElement(image).outerHTML;
const button = (action,label,image) => `<button type="button" data-action="${action}" title="${label}" aria-label="${label}">${icon(image)}</button>`;
const tools = [
  ["cursor","선택 · 이동",MousePointer2],["segment","추세선",TrendingUp],
  ["horizontalStraightLine","수평선",Minus],["box","사각형",Square],
  ["fibonacciLine","피보나치 되돌림",ChartNoAxesGantt]
];
const kst = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul",dateStyle:"short",timeStyle:"medium"});
const price = number => number.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:number < 1 ? 4 : 2});
const seoul = new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Seoul",timeStyle:"medium"});

const quotesOrigin = document.documentElement.classList.contains("chart-app")
  ? location.origin : "https://eg-chart-quotes.tmdals2008.workers.dev";
const fetchBars = quoteCache(async (symbol,interval,signal,force) => {
  const endpoint = new URL("/bars",quotesOrigin);
  const night=interval.startsWith("night");
  if (night) interval=interval.replace("night","live");
  endpoint.search = new URLSearchParams({symbol,interval});
  if (night) endpoint.searchParams.set("extended","1");
  const response = await fetch(endpoint,{signal,cache:force?"reload":"default"});
  if (!response.ok) throw new Error("Unavailable");
  const data = await response.json();
  if (data.symbol !== symbol || data.interval !== interval) throw new Error("Unexpected quotes");
  return data;
});

const histories = new WeakMap();

function layoutButton(layout) {
  const slots = cells(layout);
  const diagram = slots.map(cell =>
    `<i style="grid-row:${cell.gridRow};grid-column:${cell.gridColumn}"></i>`).join("");
  const title = slots.length+"개 차트 · "+[...layout].join(" + ");
  return `<button type="button" data-layout="${layout}" title="${title}" aria-label="${title}">
    <span class="ec-diagram">${diagram}</span>${slots.length}</button>`;
}

export function mount(root,rs,prices,options={}) {
  const first = read(storeKey,{ticker:"NVDA", frame:"D", dark:!!options.getHistory && matchMedia("(prefers-color-scheme: dark)").matches, extended:false, ink:"#3479ef",
    indicators:structuredClone(defaults), recent:[]});
  let state = read(boardKey,defaultWorkspace(first));
  const linkKey=boardKey+".linkTime";
  let linked=read(linkKey,true)!==false;
  for (const panel of state.panels) panel.indicators=upgradeIndicators(panel.indicators);
  includeSma10(state.panels);
  const presets=read(presetsKey,[]);
  if (includeSma10([],presets)) save(presetsKey,presets);
  // Mounting alone used to persist momentum as enabled. Migrate only that
  // unmodified combination once, never a named preset or a later opt-in.
  const defaultsKey=boardKey+".optionalMomentum";
  if (!read(defaultsKey,false)) {
    const previous={...defaults,RSMomentum:{...defaults.RSMomentum,enabled:true}};
    for (const {indicators} of state.panels) {
      if (Object.keys(previous).every(key=>equal(indicators[key],previous[key]))) {
        indicators.RSMomentum.enabled=false;
      }
    }
    save(defaultsKey,true);
  }
  let focused = false;
  const panels = [];
  let updateWatch;
  const lifetime = new AbortController();
  const {signal} = lifetime;

  root.innerHTML = `
    <div class="ec-global">
      <button type="button" data-action="layout" title="화면 분할" aria-label="화면 분할" aria-expanded="false">
        ${icon(Grid2X2)}<b></b>
      </button>
      ${button("presets","차트 설정 저장 · 불러오기",Save)}
      ${options.getHistory ? "" : '<a class="ec-app-link" href="https://eg-charts.tmdals2008.workers.dev/" target="_blank" rel="noopener" title="EG Charts 모바일 앱 열기" aria-label="EG Charts 모바일 앱 열기">'+icon(Smartphone)+'</a>'}
      ${button("theme","테마 변경",Moon)}
      ${button("full","전체 화면",Expand)}
      ${button("watchlist","Daily Briefing 관심종목",List)}
    </div>
    <div class="ec-switcher" role="group" aria-label="차트 바로 이동"></div>
    <div class="ec-grid"></div>
    <section class="ec-popover ec-layout" hidden>
      <strong>화면 분할</strong>
      <div>${layouts.map(layoutButton).join("")}</div>
    </section>
    <section class="ec-popover ec-presets" hidden>
      <strong>차트 설정</strong>
      <form><input type="text" maxlength="50" placeholder="설정 이름" aria-label="설정 이름" required>
        <button class="ec-apply">저장</button></form>
      <div role="status"></div><div class="ec-list"></div>
    </section>`;
  const grid = root.querySelector(".ec-grid");
  const switcher = root.querySelector(".ec-switcher");
  function reveal(index) {
    const view = panels[index].view;
    if (view.offsetTop<grid.scrollTop) grid.scrollTop = view.offsetTop;
    else if (view.offsetTop+view.offsetHeight>grid.scrollTop+grid.clientHeight)
      grid.scrollTop = view.offsetTop+view.offsetHeight-grid.clientHeight;
  }
  const items = catalog(rs,prices,options.funds);
  const originalTitle = document.title;
  function updateSelected() {
    const {ticker}=state.panels[state.active];
    const {quote}=panels[state.active];
    const item=items.get(ticker);
    const usd=item.rs || item.etf || ticker.endsWith("=F");
    const value=quote ? " "+(usd?"$":"")+quote.price : "";
    const title=ticker+value+(quote?.stale?" 지연":"")+" · "+originalTitle;
    if (document.title!==title) document.title=title;
    updateWatch?.();
  }
  if (!histories.has(rs)) histories.set(rs,recentSeries(36000));
  const observer = new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      const panel = panels[Number(target.dataset.slot)];
      if (panel?.view!==target) continue;
      panel.visible = isIntersecting;
      if (isIntersecting) {
        if (panel.instance) panel.instance.resume();
        else panel.start();
      }
    }
  });
  const global = root.querySelector(".ec-global");
  const layoutMenu = root.querySelector(".ec-layout");
  const presetsMenu = root.querySelector(".ec-presets");
  const control = id => global.querySelector('[data-action="'+id+'"]');
  const nameInput = presetsMenu.querySelector("input");
  const notice = presetsMenu.querySelector('[role="status"]');
  const pressedPointers = new Set();
  root.addEventListener("pointerdown",e=>pressedPointers.add(e.pointerId),{signal,capture:true});
  for (const type of ["pointerup","pointercancel"])
    window.addEventListener(type,e=>pressedPointers.delete(e.pointerId),{signal,capture:true});
  window.addEventListener("blur",()=>pressedPointers.clear(),{signal});
  const sync = connectionMenu(presetsMenu,{
    signal,
    paused:()=>pressedPointers.size>0 || panels.some(p=>p.instance?.editing()),
    changed(keys) {
      if (keys.includes(boardKey)) {
        const saved = read(boardKey,null);
        state.panels.forEach((prefs,i)=>{
          const incoming = saved?.panels[i];
          if (!incoming) return;
          const {ink,recent} = incoming;
          const indicators=upgradeIndicators(incoming.indicators);
          const redraw = !equal(prefs.indicators,indicators) || prefs.ink!==ink;
          Object.assign(prefs,{indicators,ink,recent});
          if (redraw) panels[i]?.instance?.indicators();
        });
      }
      if (keys.includes(presetsKey) && !presetsMenu.hidden) listPresets();
      for (const key of keys) if (key!==boardKey && key!==storeKey && key!==presetsKey) {
        const records = read(key,[]);
        for (const panel of panels) panel.instance?.sync(key,records);
      }
    }
  });

  function persist() {
    save(boardKey,state);
    save(storeKey,state.panels[0]);
  }
  const desktop=matchMedia("(min-width:961px)");
  function tick() {
    if (!desktop.matches || document.hidden) return;
    const clock=panels[state.active]?.host.querySelector(".ec-rangebar time");
    if (clock) clock.textContent=seoul.format(Date.now())+" KST";
  }
  const clockTimer=setInterval(tick,1000);
  signal.addEventListener("abort",()=>clearInterval(clockTimer),{once:true});
  function active(index) {
    if (index !== state.active) panels[state.active]?.instance?.deactivate();
    state.active = index;
    panels.forEach(({host,view},i)=>{
      host.hidden = i!==index;
      view.classList.toggle("ec-active",i===index);
      switcher.children[i].setAttribute("aria-pressed",String(i===index));
    });
    panels[index].start();
    panels[index].instance.timeControls();
    tick();
    updateSelected();
    const selected = switcher.children[index];
    if (selected.offsetWidth) {
      switcher.scrollLeft = selected.offsetLeft-(switcher.clientWidth-selected.offsetWidth)/2;
    }
    persist();
  }
  function updateIcon(el,image,title,on) {
    el.innerHTML = icon(image);
    el.title = title;
    el.setAttribute("aria-label",title);
    el.setAttribute("aria-pressed",String(on));
  }
  function theme(dark,redraw=true) {
    root.classList.toggle("ec-dark",dark);
    updateIcon(control("theme"),dark ? Sun : Moon,dark ? "화이트 모드" : "다크 모드",dark);
    state.panels.forEach(prefs=>prefs.dark=dark);
    if (redraw) {
      panels.forEach(panel=>panel.instance?.theme());
      persist();
    }
  }
  function full() {
    const expanded = root.classList.toggle("ec-expanded");
    updateIcon(control("full"),expanded ? Shrink : Expand,expanded ? "전체 화면 종료" : "전체 화면",expanded);
  }
  function focus(index) {
    focused = !focused;
    root.classList.toggle("ec-focused",focused);
    panels.forEach(({view},i)=>{view.hidden = focused && i!==index;});
    for (const target of [panels[index].view,panels[index].host])
      updateIcon(target.querySelector('[data-action="focus"]'),focused ? Minimize2 : Maximize2,
        focused ? "분할 화면 복귀" : "이 차트 확대",focused);
    if (!focused) reveal(index);
  }
  function setTime(options) {
    const changes=changeTime(state,items,linked,options);
    if (changes.length) persist();
    for (const {index,changed,fit} of changes) {
      const panel=panels[index];
      if (panel.instance) panel.instance.setTime(changed,fit);
      else {
        const prefs=state.panels[index];
        panel.range=fit;
        panel.view.querySelector(".ec-placeholder").textContent=prefs.ticker+" · "+intervals[prefs.frame];
      }
    }
    panels[state.active].instance.timeControls();
  }
  const board = {
    items,tickers:[...items.keys()].sort(),persist,focus,
    setTime,
    timeScope() {
      const targets=timeTargets(state,items,linked);
      const stocks=targets.filter(t=>t.extended);
      return {linked,intraday:targets.some(t=>t.intraday),canExtend:stocks.length>0,
        extended:stocks.length>0 && stocks.every(t=>t.prefs.extended)};
    },
    toggleLink() {
      linked=!linked;
      save(linkKey,linked);
      if (!linked) return panels[state.active].instance.timeControls();
      const [selected]=timeTargets(state,items,false);
      setTime({frame:selected.prefs.frame,extended:selected.extended ? selected.prefs.extended : undefined});
    },
    readMacro:macroReader(quotesOrigin,signal),
    readCfd:cfdReader(signal),
    dates:rs.historyDates, getRanks:options.getRanks,
    getRatings:options.getHistory?.ratings ?? (ticker=>rs.histories?.[ticker]?.rsRatingAll),
    ranked:new Set(rs.rows.map(row=>row.ticker)),
    notify:sync.notify,
    recent(list) {
      if (sync.connected()) for (const prefs of state.panels) prefs.recent=list;
    },
    // Keep the browser tab quote live without polling every hidden split.
    shouldPoll:index=>document.hidden ? index===state.active : panels[index]?.visible,
    label(index,ticker) {
      panels[index].quote=null;
      switcher.children[index].textContent=ticker;
      if (index===state.active) updateSelected();
    },
    quote(index,value) {
      panels[index].quote=value;
      if (index===state.active) updateSelected();
    },
    delayed(index) {
      const quote=panels[index].quote;
      if (!quote || quote.stale) return;
      quote.stale=true;
      if (quote.bar.session && quote.bar.session!=="정규장") {
        quote.change="—";
        quote.direction="";
      }
      if (index===state.active) updateSelected();
    },
    history:options.getHistory || ((item,frame)=>histories.get(rs)(item.symbol+":"+frame,()=>history(item,rs,frame))),
    escape() {
      if (focused) focus(state.active);
      else if (root.classList.contains("ec-expanded")) full();
    },
    drawings(index,key,records) {
      if (!save(key,records)) {
        notice.textContent="그림 저장 실패 · 기기 저장 공간을 확인하세요.";
        return;
      }
      sync.notify();
      panels.forEach((panel,i)=>{if (i!==index) panel.instance?.sync(key,records);});
    }
  };
  function clear() {
    while (panels.length) panels.pop().destroy();
  }
  function arrange(layout) {
    if (focused) focus(state.active);
    const existing = state.panels.length;
    const count = changeLayout(state,layout);
    for (let i=existing;i<count;i++) Object.assign(state.panels[i],sync.style(i));
    includeSma10(state.panels);
    // The active panel can read its canvas colors synchronously during mount.
    if (!panels.length) theme(state.panels[0].dark,false);
    const slots = cells(layout);
    while (panels.length > count) panels.pop().destroy();
    root.classList.toggle("ec-split",count>1);
    grid.style.setProperty("--rows",layout.length);
    switcher.replaceChildren(...slots.map((_,i)=>{
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = state.panels[i].ticker;
      button.onclick = ()=>{active(i);reveal(i);};
      return button;
    }));
    control("layout").querySelector("b").textContent = count;
    for (const btn of layoutMenu.querySelectorAll("[data-layout]"))
      btn.setAttribute("aria-pressed",String(btn.dataset.layout===layout));
    slots.forEach((slot,i)=>{
      if (panels[i]) {
        Object.assign(panels[i].view.style,slot);
        return;
      }
      const host = document.createElement("div");
      host.className = "ec-controls";
      host.hidden = i!==state.active;
      root.append(host);
      const view = document.createElement("div");
      view.className = "ec-view";
      view.dataset.slot = i;
      view.setAttribute("role","group");
      view.setAttribute("aria-label","차트 "+(i+1));
      Object.assign(view.style,slot);
      const select = ()=>{if (state.active!==i) active(i);};
      view.addEventListener("pointerdown",select,true);
      view.addEventListener("focusin",select);
      grid.append(view);
      // Always mount the selected chart. Other cells allocate canvases and
      // fetch prices only when they enter the scrollable grid.
      const prefs = state.panels[i];
      const label = document.createElement("span");
      label.className = "ec-placeholder";
      label.textContent = prefs.ticker+" · "+intervals[prefs.frame];
      view.append(label);
      const panel = {
        host,view,visible:false,
        start() {this.instance ??= mountPanel(host,view,board,prefs,i,this.range);},
        destroy() {
          observer.unobserve(view);
          this.instance?.destroy();
          host.remove();view.remove();
        }
      };
      panels.push(panel);
      observer.observe(view);
    });
    active(state.active);
    reveal(state.active);
  }
  function close() {
    layoutMenu.hidden = presetsMenu.hidden = true;
    presetsMenu.querySelector("details").open = false;
    for (const id of ["layout","presets"]) control(id).setAttribute("aria-expanded","false");
  }
  function show(menu,id) {
    const opening = menu.hidden;
    close();
    if (!opening) return;
    menu.hidden = false;
    control(id).setAttribute("aria-expanded","true");
    if (menu===presetsMenu) {
      notice.textContent = "";
      listPresets();
      if (matchMedia("(pointer:fine)").matches) {nameInput.focus();nameInput.select();}
    }
  }
  function listPresets() {
    const list = presetsMenu.querySelector(".ec-list");
    list.replaceChildren();
    for (const entry of read(presetsKey,[])) {
      const row = document.createElement("div");
      row.innerHTML = `<button type="button"><b></b><small></small></button>`+
        button("overwrite","현재 설정으로 덮어쓰기",Save)+button("delete","설정 삭제",Trash2);
      const load = row.firstElementChild;
      load.querySelector("b").textContent = entry.name;
      load.querySelector("small").textContent = entry.state.panels.map(p=>p.ticker+" "+intervals[p.frame]).join(" · ");
      load.title = "불러오기 · "+entry.name;
      load.onclick = ()=>{
        close();
        if (focused) focus(state.active);
        clear();
        const {dark,recent} = state.panels[0];
        state = structuredClone(entry.state);
        for (const prefs of state.panels) {
          if (sync.connected() || prefs.dark==null) prefs.dark = dark;
          if (sync.connected() || !prefs.recent) prefs.recent = recent;
        }
        nameInput.value = entry.name;
        arrange(state.layout);
        sync.notify();
      };
      row.children[1].onclick = ()=>storePreset(entry.name);
      row.children[2].onclick = ()=>{
        if (!confirm(entry.name+" 설정을 삭제할까요?")) return;
        const remaining = read(presetsKey,[]).filter(item=>item.name!==entry.name);
        if (save(presetsKey,remaining)) {notice.textContent="삭제했어요.";sync.notify();}
        else notice.textContent="삭제할 수 없습니다.";
        listPresets();
      };
      list.append(row);
    }
  }
  function storePreset(name) {
    if (!name) {nameInput.focus();return;}
    const records = read(presetsKey,[]);
    const remaining = records.filter(item=>item.name!==name);
    if (records.length!==remaining.length && !confirm(name+" 설정을 덮어쓸까요?")) return;
    if (save(presetsKey,[{name,state:snapshot(state)},...remaining])) {
      sync.notify();
      notice.textContent = "저장 완료 · "+name;
      nameInput.value = "";
      listPresets();
    } else notice.textContent = "저장 공간 또는 브라우저 권한을 확인해 주세요.";
  }
  presetsMenu.querySelector("form").onsubmit = e=>{e.preventDefault();storePreset(nameInput.value.trim());};
  control("layout").onclick = ()=>show(layoutMenu,"layout");
  control("presets").onclick = ()=>show(presetsMenu,"presets");
  control("theme").onclick = ()=>theme(!state.panels[0].dark);
  control("full").onclick = full;
  layoutMenu.onclick = e=>{
    const target = e.target.closest("[data-layout]");
    if (target) {close();arrange(target.dataset.layout);}
  };
  document.addEventListener("pointerdown",e=>{
    if (!e.target.closest(".ec-popover,[data-action=layout],[data-action=presets]")) close();
  },{signal});
  document.addEventListener("keydown",e=>{
    if (layoutMenu.hidden && presetsMenu.hidden) return;
    if (e.key==="Escape") {close();e.preventDefault();}
  },{signal});
  arrange(state.layout);
  updateWatch = mountWatchlist(root,{
    briefing:options.briefing || window.marketBriefingData,items,signal,readMacro:board.readMacro,quotesOrigin,
    readCfd:board.readCfd,
    readLive:symbol=>fetchBars(symbol,"live",signal),
    async readDaily(item) {
      if (item.kr) return koreanHistory(item.symbol,"D");
      if (item.remote) return dailyQuotes(await fetchBars(item.symbol,"1d",signal),"D");
      return board.history(item,"D");
    },
    ticker:()=>state.panels[state.active].ticker,
    activeQuote:()=>panels[state.active]?.quote,
    choose:item=>{close();panels[state.active].instance.choose(item);reveal(state.active);}
  });
  return ()=>{lifetime.abort();observer.disconnect();clear();document.title=originalTitle;};
}

function mountPanel(host, view, board, prefs, index, initialRange) {
  const {items, tickers, persist} = board;
  prefs.indicators=upgradeIndicators(prefs.indicators);
  if (!items.has(prefs.ticker)) prefs.ticker = items.keys().next().value;
  const $ = selector => host.querySelector(selector) || view.querySelector(selector);
  const $$ = selector => [...host.querySelectorAll(selector),...view.querySelectorAll(selector)];
  const action = id => $('[data-action="'+id+'"]');
  const drawingsKey = () => [storeKey,prefs.ticker,prefs.frame,feeds[prefs.frame] && prefs.extended && !current?.market ? "all" : "regular"].join(".");
  let current, request, timer, paused = false, ready = false, engine, sequence = 0, edit, results = [], active = 0;
  let live, macroData;
  const lifetime = new AbortController();
  const {signal} = lifetime;

  const maxButton='<button type="button" data-action="history">최대</button>';
  host.innerHTML = `
    <div class="ec-toolbar">
      <div class="ec-symbol">${icon(Search)}<input type="search" role="combobox" aria-label="티커, 회사명, ETF 또는 매크로 지표 검색"
        autocomplete="off" aria-expanded="false" aria-controls="ec-results-${index}" placeholder="티커 · 지표">
        <div id="ec-results-${index}" class="ec-results" role="listbox" hidden></div>
      </div>
      <div class="ec-group ec-step">${button("prev","이전 종목",ChevronLeft)}${button("next","다음 종목",ChevronRight)}</div>
      <div class="ec-group ec-frames" role="group" aria-label="봉 주기">
        ${Object.entries(intervals).map(([key,s]) => `<button type="button" data-frame="${key}">${s}</button>`).join("")}
        ${maxButton}
      </div>
      ${button("watchlist","Daily Briefing 관심종목",List)}
      <button type="button" data-action="extended" title="야간·프리마켓·애프터마켓 포함" aria-label="미국 시간외 거래 포함">${icon(Sun)}시간외</button>
      <button type="button" data-action="link-time" aria-label="분할 차트 봉 주기 및 시간외 전체 연동"></button>
      <div class="ec-group ec-actions">
        <button type="button" data-action="settings" title="지표 설정">${icon(Settings2)}지표 설정</button>
        ${button("reload","시세 다시 조회",RefreshCw)}
      </div>
    </div>
    <div class="ec-rangebar">
      <div class="ec-ranges" role="group" aria-label="표시 기간">
        ${Object.entries(ranges).map(([key,frame])=>`<button type="button" data-range="${key}" aria-pressed="false"
          title="${key} · ${intervals[frame]}${feeds[frame]?"":"봉"}">${key}</button>`).join("")}
        ${maxButton}
      </div>
      <label class="ec-calendar" title="날짜로 이동">${icon(CalendarArrowUp)}
        <input type="date" aria-label="날짜로 이동" disabled>
      </label>
      <span data-active-source></span>
      <time title="한국 표준시"></time>
      ${button("focus","이 차트 확대",Maximize2)}
    </div>
      <aside class="ec-tools" aria-label="차트 도구">
        ${tools.map(t=>button(...t)).join("")}
        <label title="그리기 색상"><input type="color" aria-label="그리기 색상" data-ink></label>
        <hr>${button("lock","그림 잠금",Unlock)}${button("hide","그림 숨기기",Eye)}
        ${button("undo","마지막 그림 삭제",Undo2)}${button("remove","선택한 그림 삭제",Trash2)}
        <hr>${button("in","확대",ZoomIn)}${button("out","축소",ZoomOut)}${button("reset","차트 위치 초기화",Scan)}
      </aside>
    <form hidden class="ec-settings">
      <div><strong>지표 설정</strong>${button("cancel","닫기",X)}</div>
      <section></section>
      <div><button type="button" data-action="defaults">기본값</button><button class="ec-apply">적용</button></div>
    </form>`;

  view.innerHTML = `
    <div class="ec-quote"><div><button type="button" data-action="search" title="종목 검색">${icon(ChartCandlestick)}<b data-symbol></b></button>
      <span data-period></span><span data-name></span><span data-session hidden></span>
      <strong data-price></strong><span data-return></span><span data-extended-return hidden></span></div>
      <small data-reference hidden><span data-regular-close></span><span data-close-change></span></small>
      <small data-status role="status"></small>${button("focus","이 차트 확대",Maximize2)}</div>
    <div class="ec-indicators">${Object.entries(defaults).map(([key,item]) =>
      `<button type="button" data-ind="${key}"><span>${item.name}</span><small></small></button>`).join("")}</div>
    <div class="ec-stage"><div class="ec-plot"></div><div class="ec-message" hidden></div></div>
    <footer><span data-source></span><span>Seoul · KST</span></footer>`;
  const input = $(".ec-symbol input"), menu = $(".ec-results"), settings = $(".ec-settings");
  const dateInput=$(".ec-calendar input");
  const shortcuts=$$("[data-range]");
  let selectedRange="";
  function markRange(key) {
    selectedRange=key;
    for (const el of shortcuts) setPressed(el,el.dataset.range===key);
  }
  function setPressed(el,value) {el.setAttribute("aria-pressed",String(value));}
  function pressed(id) {return action(id).getAttribute("aria-pressed")==="true";}
  function timeControls() {
    const scope=board.timeScope();
    const link=action("link-time");
    if (link.getAttribute("aria-pressed")!==String(scope.linked)) {
      link.innerHTML=icon(scope.linked ? Link2 : Link2Off)+"<span>"+(scope.linked?"전체":"개별")+"</span>";
      link.title=scope.linked ? "봉 주기·시간외 전체 연동 중 · 개별로 전환" :
        "개별 조절 중 · 현재 차트 기준으로 전체 연동";
      setPressed(link,scope.linked);
    }
    for (const el of $$("[data-frame]")) {
      setPressed(el,el.dataset.frame===prefs.frame);
      el.disabled=!scope.intraday && !!feeds[el.dataset.frame];
    }
    for (const el of shortcuts) el.disabled=!!feeds[ranges[el.dataset.range]] && !scope.intraday;
    action("extended").disabled=!scope.canExtend;
    setPressed(action("extended"),scope.extended);
  }
  function toolState(tool,selected,count) {
    for (const [name] of tools) setPressed(action(name),name === (tool || "cursor"));
    action("remove").disabled = !selected && !tool;
    action("undo").disabled = !count && !tool;
  }
  const ratingChip=$('[data-ind="RSRating"]');
  const ratingValue=document.createElement("b");
  ratingValue.className="ec-rating-value";
  ratingChip.append(ratingValue);
  let latestRating, ratingVersion=0;
  function displayRating(value,latest=false) {
    if (latest) latestRating=value;
    const text=Number.isFinite(value) && value>=1 && value<=99 ? String(value) : "-";
    if (ratingValue.textContent!==text) ratingValue.textContent=text;
  }
  $(".ec-plot").addEventListener("pointerleave",()=>displayRating(latestRating),{signal});
  controls();
  engine = makeEngine($(".ec-plot"),prefs,toolState,records => board.drawings(index,drawingsKey(),records),markRange,displayRating);
  dateInput.onchange=()=>{
    if (dateInput.value && dateInput.validity.valid) engine.goTo(dateInput.value);
    dateInput.value="";
  };
  toolState(null,null,0);
  $("[data-ink]").value = prefs.ink;
  $("[data-ink]").oninput = e => {
    prefs.ink = e.target.value;
    engine.recolor(prefs.ink);
    persist();
    board.notify();
  };
  function controls() {
    for (const el of $$("[data-ind]")) {
      const config = prefs.indicators[el.dataset.ind];
      setPressed(el,config.enabled);
      el.querySelector("small").replaceChildren(...config.lines.map(([period,color])=>{
        const n = document.createElement("b");
        n.textContent = String(period).toUpperCase();
        n.style.borderColor = color;
        return n;
      }));
    }
  }
  async function updateRating() {
    const version=++ratingVersion;
    const valid=()=>!signal.aborted && version===ratingVersion;
    ratingChip.hidden=!board.ranked.has(prefs.ticker);
    ratingChip.title="종합 RS Rating (1~99) · "+(feeds[prefs.frame]?"직전 거래일":"일간 종가 기준");
    if (ratingChip.hidden || !ready || !prefs.indicators.RSRating.enabled) {
      engine.setIndicator("RSRating");
      setPressed(ratingChip,false);
      return;
    }
    try {
      const ratings=await board.getRatings(prefs.ticker);
      if (!valid()) return;
      const shown=engine.setIndicator("RSRating",ratings && {dates:board.dates,ratings});
      setPressed(ratingChip,!!shown);
      if (!shown) ratingChip.title="RS Rating 이력 없음";
    } catch (error) {
      if (!valid()) return;
      console.warn("RS Rating:",error);
      engine.setIndicator("RSRating");
      ratingChip.title="RS Rating 미수신";
      setPressed(ratingChip,false);
    }
  }
  let momentumVersion=0;
  async function updateMomentum() {
    const version=++momentumVersion;
    const valid=()=>!signal.aborted && version===momentumVersion;
    const chip=$('[data-ind="RSMomentum"]');
    const config=prefs.indicators.RSMomentum;
    const available=board.ranked.has(prefs.ticker) && !!board.getRanks;
    chip.disabled=!available;
    const label=note=>{
      chip.querySelector("span").textContent=note || config.name;
      chip.title=note || (feeds[prefs.frame]?"직전 거래일 확정 RS":"일간 RS")+
        " · "+(config.mode==="raw"?"Raw":"5일 평균")+
        (config.lines.length===2 && config.crosses?" · ▲ 골든크로스 / ▼ 데드크로스":"");
    };
    label(available?"":"RS 미대상");
    if (!available || !config.enabled || !ready) {
      engine.setIndicator("RSMomentum");
      setPressed(chip,false);
      return;
    }
    try {
      const ranks=await board.getRanks(prefs.ticker,config.lines.map(([key])=>key),valid);
      if (!valid()) return;
      const shown=engine.setIndicator("RSMomentum",ranks && {dates:board.dates,ranks});
      if (!shown) label(ranks?"RS 이력 부족":"RS 미수신");
      setPressed(chip,!!shown);
    } catch (error) {
      if (!valid()) return;
      console.warn("RS Momentum:",error);
      engine.setIndicator("RSMomentum");
      label("RS 미수신");
      setPressed(chip,false);
    }
  }
  function applyIndicators() {
    controls();
    for (const key of Object.keys(defaults)) if (key!=="RSMomentum" && key!=="RSRating") engine.setIndicator(key);
    updateRating();
    updateMomentum();
  }
  function momentumSettings(config) {
    return `<fieldset data-name-key="RSMomentum">
      <legend><label><input type="checkbox" ${config.enabled?"checked":""}> 일간 RS 모멘텀</label></legend>
      <div class="ec-lines ec-rs-periods">${periods.map(key=>{
        const entry=config.lines.find(([p])=>p===key);
        return `<div><button type="button" data-rs-period="${key}" aria-pressed="${!!entry}"
          ${entry && config.lines.length===1?"disabled":""}>${key.toUpperCase()}</button>
          <input type="color" aria-label="RS ${key.toUpperCase()} 색상" value="${entry?.[1]??colors[key]}" ${entry?"":"disabled"}></div>`;
      }).join("")}</div>
      <div class="ec-lines ec-rs-options">
        <button type="button" data-rs-mode="sma5" aria-pressed="${config.mode==="sma5"}">5일 평균</button>
        <button type="button" data-rs-mode="raw" aria-pressed="${config.mode==="raw"}">Raw</button>
        ${config.lines.length===2?`<label><input type="checkbox" data-rs-cross ${config.crosses?"checked":""}>
          <span>▲ 골든</span><span>▼ 데드</span></label>`:""}
      </div></fieldset>`;
  }
  function openSettings() {
    settings.hidden = false;
    settings.querySelector("section").innerHTML = Object.keys(defaults).map(key=>{
      const config=edit[key];
      if (key==="RSMomentum") return momentumSettings(config);
      if (key==="RSRating") return `<fieldset data-name-key="RSRating">
        <legend><label><input type="checkbox" ${config.enabled?"checked":""}> RS Rating · 종합 (1~99)</label></legend></fieldset>`;
      return `
      <fieldset data-name-key="${key}"><legend><label><input type="checkbox" ${config.enabled ? "checked":""}> ${config.name}</label></legend>
      <div class="ec-lines">${config.lines.map(([p,color],i) => `
        <label><input type="color" aria-label="${config.name} ${i+1} 색상" value="${color}">
        <input type="number" aria-label="${config.name} ${i+1} 기간" value="${p}" min="1" max="1000" required></label>`).join("")}
      ${key === "VOL" ? `<label><input type="color" value="${config.up}">상승</label><label><input type="color" value="${config.down}">하락</label>` : ""}
      ${key==="MA" || key==="EMA" ? button("add","이평선 추가",Plus) + button("subtract","마지막 이평선 제거",Minus):""}</div>
      </fieldset>`;
    }).join("");
    for(const field of settings.querySelectorAll("fieldset")) {
      const cfg = edit[field.dataset.nameKey];
      field.querySelector('[type="checkbox"]').onchange = e=>cfg.enabled=e.target.checked;
      if (field.dataset.nameKey==="RSMomentum") {
        for (const el of field.querySelectorAll("[data-rs-period]")) {
          const key=el.dataset.rsPeriod;
          const color=el.nextElementSibling;
          color.oninput=()=>cfg.lines.find(([p])=>p===key)[1]=color.value;
          el.onclick=()=>{
            const lines=new Map(cfg.lines);
            if (lines.has(key)) lines.delete(key);
            else lines.set(key,colors[key]);
            cfg.lines=periods.filter(p=>lines.has(p)).map(p=>[p,lines.get(p)]);
            openSettings();
          };
        }
        for (const el of field.querySelectorAll("[data-rs-mode]"))
          el.onclick=()=>{cfg.mode=el.dataset.rsMode;openSettings();};
        const cross=field.querySelector("[data-rs-cross]");
        if (cross) cross.onchange=()=>cfg.crosses=cross.checked;
        continue;
      }
      field.querySelectorAll('[type="number"]').forEach((el,i)=>el.oninput=()=>cfg.lines[i][0]=Number(el.value));
      field.querySelectorAll('[type="color"]').forEach((el,i)=>el.oninput=()=>{
        if (i<cfg.lines.length) cfg.lines[i][1] = el.value;
        else cfg[i===1 ? "up":"down"] = el.value;
      });
      const add = field.querySelector('[data-action="add"]'), sub = field.querySelector('[data-action="subtract"]');
      if (add) {
        add.disabled = cfg.lines.length >= lineLimit(field.dataset.nameKey); sub.disabled = cfg.lines.length===1;
        add.onclick = ()=>{cfg.lines.push([Math.min(1000,cfg.lines.at(-1)[0]+10),"#db649f"]);openSettings();};
        sub.onclick = ()=>{cfg.lines.pop();openSettings();};
      }
    }
  }
  settings.onsubmit = e => {
    e.preventDefault();
    prefs.indicators = edit;
    persist();
    board.notify();
    applyIndicators();
    settings.hidden = true;
  };
  function closeMenu() {
    menu.hidden = true;
    input.value = prefs.ticker;
    input.setAttribute("aria-expanded","false");
    input.removeAttribute("aria-activedescendant");
  }
  function highlight() {
    [...menu.children].forEach((el,i)=>el.setAttribute("aria-selected",String(i===active)));
    const target = menu.children[active];
    if (target) {
      input.setAttribute("aria-activedescendant",target.id);
      target.scrollIntoView({block:"nearest"});
    }
  }
  function lookup(text) {
    results = text.trim() ? search(items,text) :
      [...new Set([...prefs.recent,"NVDA","AAPL","TSLA","SPY","QQQ","^GSPC","^NDX","^SOX","^IXIC","^DJI","^RUT",
        "US02Y","US10Y","US30Y","GC=F","SI=F","HG=F","DXY","CL=F","BZ=F","NG=F","^VIX","US05Y","US03M"])].map(s=>items.get(s)).filter(Boolean);
    menu.hidden = false;
    input.setAttribute("aria-expanded","true");
    menu.replaceChildren();
    for (const item of results.slice(0,60)) {
      const entry = document.createElement("button");
      entry.id = "ec-symbol-"+index+"-"+menu.childElementCount;
      entry.type = "button";
      entry.setAttribute("role","option");
      const ticker = document.createElement("b");
      ticker.textContent = item.symbol;
      entry.append(ticker,item.title);
      entry.onclick = () => choose(item);
      menu.append(entry);
    }
    if (!results.length) menu.textContent = "일치하는 종목 없음";
    active = 0;
    menu.scrollTop = 0;
    highlight();
  }
  input.onfocus = ()=>{input.select(); lookup("");};
  input.onclick = ()=>{if(menu.hidden) {input.select();lookup("");}};
  input.oninput = () => lookup(input.value);
  input.onkeydown = event=>{
    if (event.isComposing) return;
    if (event.key==="Enter" && results[active]) choose(results[active]);
    if (event.key==="ArrowDown" || event.key==="ArrowUp") {
      event.preventDefault();
      active = Math.max(0,Math.min(menu.childElementCount-1,active+(event.key==="ArrowDown" ? 1:-1)));
      highlight();
    }
  };
  function choose(item) {
    prefs.ticker = item.symbol;
    prefs.recent = [item.symbol,...prefs.recent.filter(s=>s!==item.symbol)].slice(0,7);
    board.recent(prefs.recent);
    if (feeds[prefs.frame] && !item.intraday) prefs.frame = "D";
    closeMenu();
    input.blur();
    persist();
    board.notify();
    load();
  }
  function quote(bars, isMinute, data, snapshot) {
    const bar = bars.at(-1), prev = bars.at(-2);
    const market = current.market;
    const now=Date.now(),status=$("[data-status]");
    const showExtended=live && prefs.extended && !current.index;
    const extra=showExtended && bar.session && bar.session!=="정규장";
    const prior=extra ? bar.regularClose : bar.previousClose ?? prev?.close;
    const windowInfo=showExtended ? extendedWindow(now) : null;
    const extended=extra && bar.session===windowInfo?.session ? extendedReturn({
      price:bar.close,close:prior,at:bar.liveAt ?? bar.through,closeDate:data?.closeDate
    },windowInfo,now) : null;
    const delta=market?.cfd ? snapshot?.pct : market?.yield ? (bar.close-prior)*100 : (bar.close/prior-1)*100;
    const session=$("[data-session]"),reference=$("[data-reference]");
    session.hidden=reference.hidden=!extra;
    const venue=data?.nightStart ? data.nightSource || "CNBC" : "";
    session.textContent=extra ? [bar.session,venue].filter(Boolean).join(" · ") : "";
    $("[data-regular-close]").textContent=extra ? "정규장 종가 "+(prior>0 ? price(prior) : "미수신") : "";
    const regularChange=data?.closeChange ?? (bar.session==="애프터마켓" && prior>0 && data?.previousClose>0
      ? (prior/data.previousClose-1)*100 : null);
    const closeChange=$("[data-close-change]");
    closeChange.textContent=extra && Number.isFinite(regularChange) ?
      " "+(regularChange>0?"+":"")+regularChange.toFixed(2)+"%" : "";
    closeChange.className=regularChange>0?"pos":regularChange<0?"neg":"";
    reference.title=extra && data?.closeDate ? data.closeDate+" 미국 거래일" : "";
    const format=value=>current.kr ? "₩"+value.toLocaleString("en-US") :
      market ? value.toLocaleString("en-US",{minimumFractionDigits:market.precision,maximumFractionDigits:market.precision})+(market.yield?"%":"") : price(value);
    $("[data-price]").textContent = format(bar.close);
    const regular=$("[data-return]"),badge=$("[data-extended-return]");
    regular.hidden=!!extra;
    badge.hidden=!showExtended;
    badge.textContent="시간외 "+(extended?.text ?? "—");
    badge.className=extended?.pct>0 ? "pos" : extended?.pct<0 ? "neg" : "";
    badge.title=extended ? windowInfo.closeDate+" 정규장 종가 $"+price(prior)+" 대비" :
      windowInfo ? "현재 세션 체결가 또는 기준 종가 미수신" : "시간외 거래시간 아님";
    regular.className=delta>=0 ? "pos" : "neg";
    regular.textContent=!extra && Number.isFinite(delta) ? (delta>=0?"+":"")+(market?.yield ? delta.toFixed(1)+"bp" : delta.toFixed(2)+"%") : "";
    regular.title=market?.cfd ? "Biquote 일간 등락률" : bar.previousClose!=null ? "전일 종가 대비" : "직전 봉 종가 대비";
    const change=extra ? badge : regular;
    const delayed=current.symbol.endsWith("=F") || snapshot?.delayed;
    const missingNight=windowInfo?.session==="야간" && !data?.nightStart;
    const closeAt=live && data?.regularAt && bar.through===new Date(data.regular[0][0]*1000).toISOString().slice(0,10)
      ? data.regularAt : null;
    const at=market?.cfd ? snapshot?.stamp : bar.liveAt ?? (isMinute ? bar.through : closeAt);
    const old=market?.cfd ? !snapshot || snapshot.stale : missingNight || (live && at && now-at>120000);
    const label=market?.cfd ? "CFD · "+(snapshot?.status || "시세 미수신") :
      missingNight ? "야간 미수신 · 이전 시세" : old ? (extra?"마지막 체결":"마지막 시세") : delayed ? "지연 시세" :
      extra ? "" : bar.session || (closeAt?"정규장 종가":"최근 시세");
    const stamp=at ? kst.format(at).slice(0,data?.nightSource==="Nasdaq"?16:19)+" KST" : "";
    if (extended) badge.title+=" · "+(venue || "Yahoo")+" · 마지막 체결 "+stamp;
    status.classList.toggle("ec-stale",!!old);
    status.textContent = market?.cfd && !at ? label : at ? [label,stamp].filter(Boolean).join(" · ") :
      (missingNight ? "야간 미수신 · " : "")+bar.through+" · 종가"+(bars.some(b=>b.closeOnly) ? " · 선 차트" : "");
    $("[data-source]").textContent = market?.cfd ? "Biquote · CFD 호가 중간값 · 장중 15초 조회 · UTC 기준 봉" :
      live ? (data?.nightSource==="BOATS" ? "BOATS 야간 · Yahoo Finance" :
        data?.nightSource==="Nasdaq" ? "Nasdaq 야간 · 거래량 CNBC" : data?.nightStart?"CNBC 야간 · 과거 Yahoo":"Yahoo")+" · 장중 15초 조회 · 지연 가능" :
      macroData ? (snapshot?.source || (market.tradeweb?"Tradeweb · CNBC":data?.liveSource || "Yahoo Finance"))+" · 장중 15초 조회" :
      data?.tradeweb ? "Tradeweb · CNBC"+(market.source?" / 과거 Yahoo":"")+" · 1분마다 조회" :
      data?.liveSource ? data.liveSource+" / 과거 Yahoo · 1분마다 조회" :
      current.kr ? "Yahoo Finance · KRX" : isMinute ? "Yahoo Finance · 분봉 · 1분마다 조회" :
      current.remote ? "Yahoo Finance · "+(market ? market.source || current.symbol : "ETF") :
      "EG Dashboard · "+(current.index ? "Index Trend":"RS");
    if (bar.noExtendedVolume) status.textContent+=isMinute?" · 현재 봉 거래량 미제공":" · 시간외 거래량 미제공";
    status.title=status.textContent;
    $("[data-price]").title = [reference.textContent,status.textContent,$("[data-source]").textContent].filter(Boolean).join(" · ");
    board.quote(index,{
      bar,price:$("[data-price]").textContent,low:format(bar.low),high:format(bar.high),
      change:extra ? extended?.text ?? "—" : regular.textContent,direction:change.className,
      period:(extra ? bar.session+" · " : "")+intervals[prefs.frame]+"봉",
      title:[change.title,status.textContent].filter(Boolean).join(" · ")
    });
    dateInput.min=displayDay(bars[0]);
    dateInput.max=displayDay(bar);
    dateInput.disabled=false;
    const vol = $('[data-ind="VOL"]');
    vol.disabled = !bars.some(b => b.volume>0);
    vol.title = vol.disabled ? "거래량 미제공" : "거래량";
  }
  async function load(background=false, force=false, range=selectedRange) {
    if (signal.aborted) return;
    const token = ++sequence;
    const message = $(".ec-message");
    clearTimeout(timer);
    paused = false;
    request?.abort();
    const {ticker,frame,extended} = prefs;
    const interval = feeds[frame];
    const started=Date.now();
    current = items.get(ticker);
    const tracked=macroWatch.has(ticker);
    const cfd=current.market?.cfd;
    const streaming=current.intraday && !current.market;
    const includeExtended=extended && !current.index && !current.market;
    if (!background) {
      live=null;
      macroData=tracked ? macroSeries(frame) : null;
      ++ratingVersion;
      engine.setIndicator("RSRating");
      displayRating(undefined,true);
      ++momentumVersion;
      engine.setIndicator("RSMomentum");
      markRange(ranges[range]===frame ? range : "");
      dateInput.disabled=true;
      $("[data-active-source]").textContent="";
      engine.cancel();
      ready = false;
      input.value = ticker;
      board.label(index,ticker);
      $("[data-symbol]").textContent = ticker;
      $("[data-period]").textContent = intervals[frame]+(interval ? "" : "봉");
      $("[data-name]").textContent = current.title;
      for (const button of $$('[data-action="history"]')) {
        button.hidden=!(current.rs || current.etf || current.kr);
        button.setAttribute("aria-haspopup",current.kr ? "false" : "dialog");
        button.title=current.kr ? "TradingView에서 한국 주식 차트 열기" : "선택 종목 최대 기간 · TradingView";
      }
      for(const el of $$("[data-price],[data-return],[data-status],[data-source]")) el.textContent="";
      $("[data-session]").hidden=$("[data-reference]").hidden=$("[data-extended-return]").hidden=true;
      $("[data-price]").removeAttribute("title");
      if (!host.hidden) timeControls();
      action("reload").disabled = !streaming && !interval && !current.remote;
      action("reload").title = action("reload").disabled ? "일·주·월봉은 대시보드 새로고침으로 갱신" : "시세 다시 조회";
      view.classList.add("ec-loading");
      message.hidden = false;
      message.textContent = "시세 불러오는 중…";
    }
    const retry = () => {
      if ((!streaming && !interval && !current.remote) || token!==sequence || signal.aborted) return;
      let delay=interval || current.market ? 60000 : 900000;
      if (cfd) {
        delay=Math.max(1000,(board.readCfd.next() || started+15000)-Date.now());
      } else if (tracked) {
        const next=background ? board.readMacro.next(ticker) : started+macroDelay(ticker,started);
        delay=!background && ready ? 0 : Math.max(100,next-Date.now());
      } else if (streaming) {
        // Paint history first, then poll from the start of each request, not its completion.
        const now=Date.now();
        delay=!background && ready ? 0 : Math.max(1000,pollDelay(now,includeExtended)-(now-started));
      }
      timer = setTimeout(()=>{
        if (view.hidden || !board.shouldPoll(index)) paused = true;
        else load(ready);
      },delay);
    };
    try {
      let bars,data,snapshot;
      const readQuote=background && tracked ? board.readMacro(ticker,force) : null;
      if (cfd) {
        [snapshot,data]=await Promise.all([board.readCfd(ticker,force),board.readCfd.history(ticker,frame,force)]);
        if (token!==sequence || signal.aborted) return;
        bars=cfdBars(data,frame,snapshot);
      } else if (background && live) {
        request=new AbortController();
        const feed=includeExtended && stockHours(started).session==="야간" ? "night" : "live";
        data=await fetchBars(ticker,feed+(interval?"1m":""),request.signal,force);
        if (token!==sequence || signal.aborted) return;
        bars=live(data);
        if (!bars) throw new Error("No newer session prices");
      } else if (!interval && !current.remote) {
        const result = current.kr ? koreanHistory(ticker,frame) : board.history(current,frame);
        bars = Array.isArray(result) ? result : await result;
        if (token!==sequence || signal.aborted) return;
      }
      else if (!readQuote || force || macroData.needsHistory(started)) {
        request = new AbortController();
        let quarters;
        [data,quarters] = await Promise.all([
          fetchBars(ticker,interval || "1d",request.signal,force),
          interval==="60m" && !current.market?.tradeweb ? fetchBars(ticker,"15m",request.signal,force).catch(()=>null) : null
        ]).catch(error=>{
          // A slow history endpoint should not discard a fresh quote.
          if (!readQuote) throw error;
          return [];
        });
        if (token!==sequence || signal.aborted) return;
        if (data) {
          if (quarters) data=withRecentQuarters(data,quarters);
          bars = interval ? intraday(data,frame,includeExtended) : dailyQuotes(data,frame);
          if (macroData && bars.length) macroData.history(data,bars,started);
        }
      }
      if (readQuote) {
        snapshot=await readQuote;
        if (token!==sequence || signal.aborted) return;
        if (!snapshot && !bars) throw new Error("No current market quote");
        bars=macroData.update(snapshot);
      }
      if (!bars.length) throw new Error("Empty");
      if (background) {
        if (!engine.refresh(bars)) return;
      } else {
        if (streaming) live=liveSeries(bars,frame,includeExtended);
        // A resize of the previous plot can fire while the new timeframe is loading.
        engine.show(bars,read(drawingsKey(),[]),current.market?.precision,ranges[range]===frame ? range : "");
        view.classList.remove("ec-loading");
        message.hidden = true;
        ready = true;
        updateRating();
        updateMomentum();
      }
      quote(bars,interval,data,snapshot);
    } catch(error) {
      if (token!==sequence || signal.aborted) return;
      if (background) {
        $("[data-source]").textContent = "갱신 지연 · 마지막 조회 유지";
        const badge=$("[data-extended-return]");
        if (!badge.hidden) {
          badge.textContent="시간외 —";
          badge.className="";
          badge.title="시간외 시세 갱신 지연";
        }
        board.delayed(index);
        const status=$("[data-status]");
        if (!status.classList.contains("ec-stale")) status.textContent="갱신 지연 · "+status.textContent;
        status.classList.add("ec-stale");
      }
      else {
        message.textContent = ticker+" · "+intervals[frame]+"봉 데이터 미수신";
        message.insertAdjacentHTML("beforeend",button("reload","다시 조회",RefreshCw));
      }
      console.warn(error);
    } finally {
      if (token===sequence) $("[data-active-source]").textContent=$("[data-source]").textContent;
      retry();
    }
  }
  function toggle(id,on,image) {
    setPressed(action(id),on);
    action(id).innerHTML = icon(image);
  }
  function tool(name) {
    if (name==="cursor" || pressed(name)) {engine.cancel();return;}
    if (pressed("hide")) action("hide").click();
    if (pressed("lock")) action("lock").click();
    engine.draw(name);
  }
  const commands = {
    prev:()=>choose(items.get(tickers[(tickers.indexOf(prefs.ticker)+tickers.length-1)%tickers.length])),
    next:()=>choose(items.get(tickers[(tickers.indexOf(prefs.ticker)+1)%tickers.length])),
    reload:()=>load(ready && (!!live || !!feeds[prefs.frame] || current.remote),true),
    extended:()=>board.setTime({extended:!pressed("extended")}),
    "link-time":board.toggleLink,
    search:()=>input.focus(),
    history:()=>{
      // The widget doesn't show these KRX shares. Open the Korean listing directly.
      if (current.kr) window.open("https://kr.tradingview.com/chart/?symbol=KRX%3A"+current.symbol.split(".")[0]+"&interval=M&range=ALL","_blank","noopener");
      else openLongHistory(host,current,prefs.dark);
    },
    focus:()=>board.focus(index),
    settings:()=>{edit=structuredClone(prefs.indicators);openSettings();},
    cancel:()=>settings.hidden = true,
    defaults:()=>{edit=structuredClone(defaults);openSettings();},
    hide:()=>{const on=!pressed("hide");engine.hide(on);toggle("hide",on,on?EyeOff:Eye);},
    lock:()=>{const on=!pressed("lock");engine.lock(on);toggle("lock",on,on?Lock:Unlock);},
    undo:engine.undo,remove:engine.remove,in:()=>engine.zoom(1),out:()=>engine.zoom(-1),reset:engine.reset
  };
  host.onclick = view.onclick = event=>{
    const el = event.target.closest("button");
    if (!el) return;
    const {action:id,frame,ind,range} = el.dataset;
    if (range || frame) return board.setTime({frame:frame || ranges[range],range});
    if (!ready && (el.closest(".ec-tools") || ind)) return;
    if (ind) {
      prefs.indicators[ind].enabled = !prefs.indicators[ind].enabled;
      persist();board.notify();controls();
      if (ind==="RSMomentum") updateMomentum();
      else if (ind==="RSRating") updateRating();
      else engine.setIndicator(ind);
    }
    if (tools.some(([key])=>key===id)) tool(id);
    else commands[id]?.();
  };
  document.addEventListener("pointerdown",e=>{
    if (!menu.hidden && !$(".ec-symbol").contains(e.target)) closeMenu();
    if (!settings.contains(e.target) && !action("settings").contains(e.target)) settings.hidden=true;
  },{signal});
  document.addEventListener("keydown",e=>{
    if (host.hidden || e.defaultPrevented || host.querySelector("dialog[open]")) return;
    if (e.key==="Escape") {
      if (!menu.hidden) {closeMenu();input.blur();}
      else if (!settings.hidden) settings.hidden=true;
      else if (!pressed("cursor")) engine.cancel();
      else board.escape();
    }
    if (ready && e.key==="Delete" && !e.target.matches("input")) engine.remove();
  },{signal});
  function resume() {
    if (paused && !view.hidden && board.shouldPoll(index)) load(ready);
  }
  document.addEventListener("visibilitychange",resume,{signal});
  load(false,false,initialRange);
  return {
    resume,choose,theme:engine.theme,timeControls,
    setTime(changed,range) {
      if (!changed && ready) engine.fit(range);
      else load(false,false,range);
    },
    editing:()=>!settings.hidden || engine.isDrawing(),
    indicators() {
      $("[data-ink]").value=prefs.ink;
      applyIndicators();
    },
    sync(key,records) {if (ready && drawingsKey()===key) engine.restore(records);},
    deactivate() {closeMenu();settings.hidden=true;engine.cancel();},
    destroy() {
      lifetime.abort();request?.abort();clearTimeout(timer);engine.destroy();
    }
  };
}
