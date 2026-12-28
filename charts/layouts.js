import {feeds} from "./series.js";

// Each digit gives the number of charts in a row. A 12-column grid fits 1, 2, 3 or 4.
export const layouts = ["1","2","11","12","3","22","4","23","32","33","222","34","43","44","2222"];

export function cells(layout) {
  return [...layout].flatMap((n,row) => Array.from({length:Number(n)},(_,col) => ({
    gridRow:String(row+1), gridColumn:(1+col*12/n)+" / span "+12/n
  })));
}

const symbols = ["NVDA","QQQ","SPY","^SOX","AAPL","MSFT","TSLA","META"];

export function defaultWorkspace(first) {
  return {layout:"1",active:0,panels:[first]};
}

export function changeLayout(state,layout) {
  if (!layouts.includes(layout)) throw new Error("Invalid chart layout");
  state.layout = layout;
  const count = cells(layout).length;
  if (state.active >= count) state.active = 0;
  while (state.panels.length < count) {
    const panel = structuredClone(state.panels[0]);
    panel.ticker = symbols.find(t => !state.panels.some(p=>p.ticker===t)) || "NVDA";
    state.panels.push(panel);
  }
  return count;
}

// Keep hidden slots for a temporary layout change, but save only visible charts in presets.
export function snapshot(state) {
  return structuredClone({...state,panels:state.panels.slice(0,cells(state.layout).length)});
}

// The workspace may retain slots from a larger layout. Only the current
// split participates, including mobile cells that have not mounted yet.
export function timeTargets(state,items,linked) {
  const targets=[];
  const count=cells(state.layout).length;
  for (let index=0;index<count;index++) {
    if (!linked && index!==state.active) continue;
    const prefs=state.panels[index];
    const item=items.get(prefs.ticker);
    if (!item) continue;
    const intraday=!!item.intraday;
    targets.push({index,prefs,intraday,extended:intraday && !item.index && !item.market});
  }
  return targets;
}

export function changeTime(state,items,linked,{frame,extended,range}) {
  const changes=[];
  for (const target of timeTargets(state,items,linked)) {
    const {prefs,index}=target;
    const nextFrame=frame && (!feeds[frame] || target.intraday) ? frame : prefs.frame;
    const nextExtended=target.extended ? extended ?? prefs.extended : prefs.extended;
    const changed=prefs.frame!==nextFrame || prefs.extended!==nextExtended;
    const fit=nextFrame===frame ? range : undefined;
    if (!changed && !fit) continue;
    Object.assign(prefs,{frame:nextFrame,extended:nextExtended});
    changes.push({index,changed,fit});
  }
  return changes;
}
