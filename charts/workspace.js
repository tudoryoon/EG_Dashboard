import {createElement, Search, Moon, Sun, Expand, Shrink, Settings2, MousePointer2, TrendingUp,
  Minus, Plus, Square, ChartNoAxesGantt, Trash2, Undo2, Lock, Unlock, Eye, EyeOff, X, RefreshCw,
  ZoomIn, ZoomOut, Scan, ChartCandlestick, ChevronLeft, ChevronRight} from "lucide";
import {defaults, makeEngine} from "./engine.js";
import {catalog, search, feeds, history, intraday, intervals, withRecentQuarters} from "./series.js";

const storeKey = "eg.chart.v1";
function read(key, fallback) {
  try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch {return fallback;}
}
function save(key, value) {
  try {localStorage.setItem(key,JSON.stringify(value));} catch { /* Private storage may be disabled. */ }
}
const icon = image => createElement(image).outerHTML;
const button = (action,label,image) => `<button type="button" data-action="${action}" title="${label}" aria-label="${label}">${icon(image)}</button>`;
const tools = [
  ["cursor","선택 · 이동",MousePointer2],["segment","추세선",TrendingUp],
  ["horizontalStraightLine","수평선",Minus],["box","사각형",Square],
  ["fibonacciLine","피보나치 되돌림",ChartNoAxesGantt]
];
const ny = new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York",month:"2-digit",day:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
const price = number => number.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:number < 1 ? 4 : 2});

async function fetchBars(symbol,interval,signal) {
  const endpoint = new URL("https://eg-chart-quotes.tmdals2008.workers.dev/bars");
  endpoint.search = new URLSearchParams({symbol,interval});
  const response = await fetch(endpoint,{signal});
  if (!response.ok) throw new Error("Unavailable");
  const data = await response.json();
  if (data.symbol !== symbol || data.interval !== interval) throw new Error("Unexpected quotes");
  return data;
}

export function mount(host, rs, prices) {
  const items = catalog(rs, prices);
  const prefs = read(storeKey,{ticker:"NVDA", frame:"D", dark:false, extended:false, ink:"#3479ef",
    indicators:structuredClone(defaults), recent:[]});
  if (!items.has(prefs.ticker)) prefs.ticker = items.keys().next().value;
  const $ = selector => host.querySelector(selector);
  const $$ = selector => host.querySelectorAll(selector);
  const action = id => $('[data-action="'+id+'"]');
  const persist = () => save(storeKey,prefs);
  const drawingsKey = () => [storeKey,prefs.ticker,prefs.frame,feeds[prefs.frame] && prefs.extended ? "all" : "regular"].join(".");
  let current, request, timer, ready = false, engine, sequence = 0, edit, results = [], active = 0;
  const lifetime = new AbortController();
  const {signal} = lifetime;

  host.innerHTML = `
    <div class="ec-toolbar">
      <div class="ec-symbol">${icon(Search)}<input type="search" role="combobox" aria-label="티커 또는 회사명 검색"
        autocomplete="off" aria-expanded="false" aria-controls="ec-results" placeholder="티커 · 회사명">
        <div id="ec-results" role="listbox" hidden></div>
      </div>
      <div class="ec-group ec-step">${button("prev","이전 종목",ChevronLeft)}${button("next","다음 종목",ChevronRight)}</div>
      <div class="ec-group ec-frames" role="group" aria-label="봉 주기">
        ${Object.entries(intervals).map(([key,s]) => `<button type="button" data-frame="${key}">${s}</button>`).join("")}
      </div>
      <button type="button" data-action="extended" title="미국 시간외 거래 포함">${icon(Sun)}시간외</button>
      <div class="ec-group ec-actions">
        <button type="button" data-action="settings">${icon(Settings2)}지표 설정</button>
        ${button("reload","시세 다시 조회",RefreshCw)}
        ${button("theme","테마 변경",Moon)}${button("full","전체 화면",Expand)}
      </div>
    </div>
    <div class="ec-board">
      <aside class="ec-tools" aria-label="차트 도구">
        ${tools.map(t=>button(...t)).join("")}
        <label title="그리기 색상"><input type="color" aria-label="그리기 색상" data-ink></label>
        <hr>${button("lock","그림 잠금",Unlock)}${button("hide","그림 숨기기",Eye)}
        ${button("undo","마지막 그림 삭제",Undo2)}${button("remove","선택한 그림 삭제",Trash2)}
        <hr>${button("in","확대",ZoomIn)}${button("out","축소",ZoomOut)}${button("reset","차트 위치 초기화",Scan)}
      </aside>
      <div class="ec-view">
        <div class="ec-quote"><div>${icon(ChartCandlestick)}<b data-symbol></b><span data-name></span>
          <strong data-price></strong><span data-return></span></div><small data-status role="status"></small></div>
        <div class="ec-indicators">${Object.entries(defaults).map(([key,item]) =>
          `<button type="button" data-ind="${key}"><span>${item.name}</span><small></small></button>`).join("")}</div>
        <div class="ec-stage"><div class="ec-plot"></div><div class="ec-message" hidden></div></div>
        <footer><span data-source></span><span>New York · ET</span></footer>
      </div>
    </div>
    <form hidden class="ec-settings">
      <div><strong>지표 설정</strong>${button("cancel","닫기",X)}</div>
      <section></section>
      <div><button type="button" data-action="defaults">기본값</button><button class="ec-apply">적용</button></div>
    </form>`;

  const input = $(".ec-symbol input"), menu = $("#ec-results"), settings = $(".ec-settings");
  function setPressed(el,value) {el.setAttribute("aria-pressed",String(value));}
  function pressed(id) {return action(id).getAttribute("aria-pressed")==="true";}
  function toolState(tool,selected,count) {
    for (const [name] of tools) setPressed(action(name),name === (tool || "cursor"));
    action("remove").disabled = !selected && !tool;
    action("undo").disabled = !count && !tool;
  }
  function theme() {
    host.classList.toggle("ec-dark",prefs.dark);
    action("theme").innerHTML = icon(prefs.dark ? Sun : Moon);
    action("theme").title = prefs.dark ? "화이트 모드" : "다크 모드";
    action("theme").setAttribute("aria-label",action("theme").title);
    engine?.theme();
  }
  theme();
  engine = makeEngine($(".ec-plot"),prefs,toolState,records => save(drawingsKey(),records));
  toolState(null,null,0);
  $("[data-ink]").value = prefs.ink;
  $("[data-ink]").oninput = e => {
    prefs.ink = e.target.value;
    engine.recolor(prefs.ink);
    persist();
  };
  function controls() {
    for (const el of $$("[data-ind]")) {
      const config = prefs.indicators[el.dataset.ind];
      setPressed(el,config.enabled);
      el.querySelector("small").replaceChildren(...config.lines.map(([period,color])=>{
        const n = document.createElement("b");
        n.textContent = period;
        n.style.borderColor = color;
        return n;
      }));
    }
  }
  function openSettings() {
    settings.hidden = false;
    settings.querySelector("section").innerHTML = Object.entries(edit).map(([key,config]) => `
      <fieldset data-name-key="${key}"><legend><label><input type="checkbox" ${config.enabled ? "checked":""}> ${config.name}</label></legend>
      <div class="ec-lines">${config.lines.map(([p,color],i) => `
        <label><input type="color" aria-label="${config.name} ${i+1} 색상" value="${color}">
        <input type="number" aria-label="${config.name} ${i+1} 기간" value="${p}" min="1" max="1000" required></label>`).join("")}
      ${key === "VOL" ? `<label><input type="color" value="${config.up}">상승</label><label><input type="color" value="${config.down}">하락</label>` : ""}
      ${key==="MA" || key==="EMA" ? button("add","이평선 추가",Plus) + button("subtract","마지막 이평선 제거",Minus):""}</div>
      </fieldset>`).join("");
    for(const field of settings.querySelectorAll("fieldset")) {
      const cfg = edit[field.dataset.nameKey];
      field.querySelector('[type="checkbox"]').onchange = e=>cfg.enabled=e.target.checked;
      field.querySelectorAll('[type="number"]').forEach((el,i)=>el.oninput=()=>cfg.lines[i][0]=Number(el.value));
      field.querySelectorAll('[type="color"]').forEach((el,i)=>el.oninput=()=>{
        if (i<cfg.lines.length) cfg.lines[i][1] = el.value;
        else cfg[i===1 ? "up":"down"] = el.value;
      });
      const add = field.querySelector('[data-action="add"]'), sub = field.querySelector('[data-action="subtract"]');
      if (add) {
        add.disabled = cfg.lines.length >= 6; sub.disabled = cfg.lines.length===1;
        add.onclick = ()=>{cfg.lines.push([Math.min(1000,cfg.lines.at(-1)[0]+10),"#db649f"]);openSettings();};
        sub.onclick = ()=>{cfg.lines.pop();openSettings();};
      }
    }
  }
  settings.onsubmit = e => {
    e.preventDefault();
    prefs.indicators = edit;
    persist();
    controls();
    for (const name of Object.keys(edit)) engine.setIndicator(name);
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
      [...new Set([...prefs.recent,"NVDA","AAPL","TSLA","SPY","QQQ","^GSPC","^NDX","^SOX","^IXIC","^DJI","^RUT"])].map(s=>items.get(s)).filter(Boolean);
    menu.hidden = false;
    input.setAttribute("aria-expanded","true");
    menu.replaceChildren();
    for (const item of results.slice(0,60)) {
      const entry = document.createElement("button");
      entry.id = "ec-symbol-"+menu.childElementCount;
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
  const tickers = [...items.keys()].sort();
  function choose(item) {
    prefs.ticker = item.symbol;
    prefs.recent = [item.symbol,...prefs.recent.filter(s=>s!==item.symbol)].slice(0,7);
    if (feeds[prefs.frame] && !item.intraday) prefs.frame = "D";
    closeMenu();
    input.blur();
    load();
  }
  function quote(bars, isMinute) {
    const bar = bars.at(-1), prev = bars.at(-2);
    const delta = prev && (bar.close/prev.close-1)*100;
    $("[data-price]").textContent = price(bar.close);
    const change = $("[data-return]");
    change.className = delta>=0 ? "pos" : "neg";
    change.textContent = prev ? (delta>=0?"+":"")+delta.toFixed(2)+"%" : "";
    change.title = "직전 봉 종가 대비";
    $("[data-status]").textContent = isMinute ? ny.format(bar.through)+" ET · "+bar.session+" · 지연 가능" :
      bar.through+" · 종가"+(bars.some(b=>b.closeOnly) ? " · 선 차트" : "");
    $("[data-source]").textContent = isMinute ? "Yahoo Finance · 분봉 · 1분마다 조회" :
      "EG Dashboard · "+(current.index ? "Index Trend":"RS");
    const vol = $('[data-ind="VOL"]');
    vol.disabled = !bars.some(b => b.volume>0);
    vol.title = vol.disabled ? "거래량 미제공" : "거래량";
  }
  async function load(background=false) {
    if (signal.aborted) return;
    const token = ++sequence;
    const message = $(".ec-message");
    clearTimeout(timer);
    request?.abort();
    const {ticker,frame,extended} = prefs;
    const interval = feeds[frame];
    current = items.get(ticker);
    if (!background) {
      engine.clearDrawings();
      ready = false;
      persist();
      input.value = ticker;
      $("[data-symbol]").textContent = ticker;
      $("[data-name]").textContent = current.title;
      for(const el of $$("[data-price],[data-return],[data-status],[data-source]")) el.textContent="";
      for(const el of $$("[data-frame]")) {
        setPressed(el,el.dataset.frame===frame);
        el.disabled = !current.intraday && !!feeds[el.dataset.frame];
      }
      action("extended").disabled = !interval || !!current.index;
      action("reload").disabled = !interval;
      action("reload").title = interval ? "시세 다시 조회" : "일·주·월봉은 대시보드 새로고침으로 갱신";
      setPressed(action("extended"),!action("extended").disabled && extended);
      host.classList.add("ec-loading");
      message.hidden = false;
      message.textContent = "시세 불러오는 중…";
    }
    const retry = () => {
      if (!interval || token!==sequence || signal.aborted) return;
      timer = setTimeout(()=>{if (document.hidden) retry(); else load(ready);},60000);
    };
    try {
      let bars;
      if (!interval) bars = history(current,rs,frame);
      else {
        request = new AbortController();
        const [data,quarters] = await Promise.all([
          fetchBars(ticker,interval,request.signal),
          interval==="60m" ? fetchBars(ticker,"15m",request.signal).catch(()=>null) : null
        ]);
        if (token!==sequence) return;
        bars = intraday(quarters ? withRecentQuarters(data,quarters) : data,frame,extended && !current.index);
      }
      if (!bars.length) throw new Error("Empty");
      if (background) {
        if (!engine.refresh(bars)) return;
      } else {
        engine.show(bars,read(drawingsKey(),[]));
        host.classList.remove("ec-loading");
        message.hidden = true;
        ready = true;
      }
      quote(bars,interval);
    } catch(error) {
      if (token!==sequence || signal.aborted) return;
      if (background) $("[data-source]").textContent = "갱신 지연 · 마지막 조회 유지";
      else message.textContent = ticker+" · "+intervals[frame]+"봉 데이터 미수신";
      console.warn(error);
    } finally {retry();}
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
    reload:()=>load(ready && !!feeds[prefs.frame]),
    extended:()=>{prefs.extended=!prefs.extended;load();},
    theme:()=>{prefs.dark=!prefs.dark;theme();persist();},
    full:()=>{
      host.classList.toggle("ec-expanded");
      toggle("full",host.classList.contains("ec-expanded"),host.classList.contains("ec-expanded") ? Shrink : Expand);
    },
    settings:()=>{edit=structuredClone(prefs.indicators);openSettings();},
    cancel:()=>settings.hidden = true,
    defaults:()=>{edit=structuredClone(defaults);openSettings();},
    hide:()=>{const on=!pressed("hide");engine.hide(on);toggle("hide",on,on?EyeOff:Eye);},
    lock:()=>{const on=!pressed("lock");engine.lock(on);toggle("lock",on,on?Lock:Unlock);},
    undo:engine.undo,remove:engine.remove,in:()=>engine.zoom(1),out:()=>engine.zoom(-1),reset:engine.reset
  };
  host.onclick = event=>{
    const el = event.target.closest("button");
    if (!el) return;
    const {action:id,frame,ind} = el.dataset;
    if (frame && prefs.frame!==frame) {prefs.frame=frame;load();}
    if (!ready && (el.closest(".ec-tools") || ind)) return;
    if (ind) {
      prefs.indicators[ind].enabled = !prefs.indicators[ind].enabled;
      persist();controls();engine.setIndicator(ind);
    }
    if (tools.some(([key])=>key===id)) tool(id);
    else commands[id]?.();
  };
  document.addEventListener("pointerdown",e=>{
    if (!menu.hidden && !$(".ec-symbol").contains(e.target)) closeMenu();
    if (!settings.contains(e.target) && !action("settings").contains(e.target)) settings.hidden=true;
  },{signal});
  document.addEventListener("keydown",e=>{
    if (e.key==="Escape") {
      if (!menu.hidden) {closeMenu();input.blur();}
      else if (!settings.hidden) settings.hidden=true;
      else if (!pressed("cursor")) engine.cancel();
      else if (host.classList.contains("ec-expanded")) commands.full();
    }
    if (e.key==="Delete" && !e.target.matches("input")) engine.remove();
  },{signal});
  controls();
  load();
  return ()=>{lifetime.abort();request?.abort();clearTimeout(timer);engine.destroy();};
}
