import {createElement,Check,Minus,Plus,Trash2,X} from "lucide";
import {search} from "./series.js";

// Store only the user's changes. Rebuild memberships against each new briefing.
export function watchGroups(base,edits={}) {
  const prices=new Map();
  for (const group of base) for (const item of group.items) prices.set(item.ticker,item);
  const ordered=[...base.filter(g=>g.pinned),...(edits.custom || []),...base.filter(g=>!g.pinned)];
  return ordered.map(group=>{
    const original=group.items || [];
    const defaults=new Set(original.map(item=>item.ticker));
    const extra=new Set(edits.symbols?.[group.key] || []);
    for (const ticker of defaults) extra.delete(ticker);
    const additions=[...extra].map(ticker=>prices.get(ticker) || {ticker,needsPrice:true});
    return {
      key:group.key,original:group.label,custom:!group.items,extra,
      label:edits.names?.[group.key] || group.label,items:[...additions,...original]
    };
  });
}

export function watchEditor(panel,items,ticker,getGroups,commit) {
  const dialog=document.createElement("dialog");
  dialog.className="ew-editor";
  dialog.setAttribute("aria-label","관심종목 편집");
  dialog.innerHTML=`
    <form>
      <div><strong></strong><button type="button" data-dismiss aria-label="닫기" title="닫기">${createElement(X).outerHTML}</button></div>
      <select aria-label="추가할 분류"></select>
      <input type="text" autocomplete="off" spellcheck="false" autofocus>
      <small role="alert" hidden></small>
      <section></section>
      <footer>
        <button type="button" data-remove title="분류 삭제" aria-label="분류 삭제">${createElement(Trash2).outerHTML}</button>
        <button type="button" data-reset>기본 이름</button>
        <button type="submit"></button>
      </footer>
    </form>`;
  panel.append(dialog);
  const $=s=>dialog.querySelector(s);
  const form=$("form"),input=$("input"),select=$("select"),results=$("section"),error=$("small");
  let mode,lastKey;
  const current=()=>getGroups().find(g=>g.key===select.value);
  function report(message) {
    error.textContent=message;
    error.hidden=!message;
  }
  function save(key,change) {
    if (!commit(key,change)) {
      report("저장하지 못했어요. 브라우저 저장 공간을 확인하세요.");
      return false;
    }
    report("");
    lastKey=key;
    return true;
  }
  function toggle(symbol) {
    const group=current();
    if (!group) return;
    const remove=group.extra.has(symbol);
    if (!remove && group.items.some(i=>i.ticker===symbol)) return;
    if (!save(group.key,edits=>{
      const prev=edits.symbols[group.key] || [];
      edits.symbols[group.key]=remove ? prev.filter(s=>s!==symbol) : [symbol,...prev];
    })) return;
    input.value="";
    render();
    input.focus();
  }
  function render() {
    const group=current();
    results.replaceChildren();
    if (!group) return;
    const query=input.value.trim();
    const candidates=query ? search(items,query).slice(0,40).map(item=>item.symbol)
      : [...new Set([...group.extra,ticker(),...group.items.map(i=>i.ticker)])];
    const members=new Set(group.items.map(i=>i.ticker));
    if (!candidates.length) results.textContent="검색 결과가 없습니다.";
    for (const symbol of candidates) {
      const remove=group.extra.has(symbol);
      const row=document.createElement("button");
      row.type="button";
      row.disabled=members.has(symbol) && !remove;
      row.dataset.symbol=symbol;
      if (remove) row.setAttribute("data-member","");
      const code=document.createElement("b"),label=document.createElement("span");
      code.textContent=symbol;
      label.textContent=items.get(symbol)?.title || "";
      row.title=symbol+" · "+(remove?"분류에서 제거":row.disabled?"기본 종목":"추가");
      row.setAttribute("aria-label",row.title);
      row.append(code,label,createElement(remove?Minus:row.disabled?Check:Plus));
      row.onclick=()=>toggle(symbol);
      results.append(row);
    }
    results.scrollTop=0;
  }
  function open(action,key) {
    const groups=getGroups();
    if (!groups.length) return;
    mode=action;
    const symbols=mode==="symbols",create=mode==="create";
    const group=groups.find(g=>g.key===(key || lastKey)) || groups.find(g=>g.custom)
      || groups.find(g=>g.items.some(i=>i.ticker===ticker())) || groups[1] || groups[0];
    select.replaceChildren(...groups.map(g=>new Option(g.label,g.key)));
    select.value=group.key;
    $("strong").textContent=symbols?"심볼 추가":create?"분류 추가":"분류 이름 변경";
    select.hidden=results.hidden=!symbols;
    $("footer").hidden=symbols;
    $("[data-remove]").hidden=create || !group.custom;
    $("[data-reset]").hidden=create || group.custom || group.label===group.original;
    $("[type=submit]").textContent=create?"추가":"저장";
    input.value=mode==="rename"?group.label:"";
    input.maxLength=symbols?80:32;
    input.placeholder=symbols?"심볼 또는 종목명 검색":"분류 이름";
    input.setAttribute("aria-label",input.placeholder);
    report("");
    if (symbols) render();
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
  }
  input.oninput=()=>{report("");if (mode==="symbols") render();};
  select.onchange=()=>{render();input.focus();};
  $("[data-dismiss]").onclick=()=>dialog.close();
  $("[data-reset]").onclick=()=>{input.value=current().original;input.focus();};
  $("[data-remove]").onclick=()=>{
    const group=current();
    if (!group?.custom || !confirm(group.label+" 분류와 이 분류의 관심종목을 삭제할까요?")) return;
    if (save(group.key,edits=>{
      edits.custom=edits.custom.filter(g=>g.key!==group.key);
      delete edits.names[group.key];
      delete edits.symbols[group.key];
    })) dialog.close();
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const name=input.value.trim();
    if (mode==="symbols") {
      const first=results.firstElementChild;
      if (name && first && !first.disabled && !current()?.extra.has(first.dataset.symbol)) first.click();
      return;
    }
    const group=mode==="rename"?current():null;
    if (mode==="rename" && !group) return report("분류를 다시 선택해 주세요.");
    if (!name) return report("분류 이름을 입력해 주세요.");
    if (getGroups().some(g=>g.key!==group?.key && g.label.toLowerCase()===name.toLowerCase()))
      return report("이미 있는 분류 이름입니다.");
    const key=group?.key || "custom-"+crypto.randomUUID();
    if (!save(key,edits=>{
      if (!group) edits.custom.unshift({key,label:name});
      else if (group.custom) edits.custom.find(g=>g.key===key).label=name;
      else if (name===group.original) delete edits.names[key];
      else edits.names[key]=name;
    })) return;
    if (group) dialog.close();
    else open("symbols",key);
  };
  return {open,dialog};
}
