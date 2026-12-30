import {init, dispose, registerIndicator, registerOverlay,utils} from "klinecharts";
import {RSI} from "technicalindicators/lib/oscillators/RSI.js";
import {rangeCount,displayDay} from "./ranges.js";
import {macro} from "./macro.js";
import {dailyMomentum,momentumDefaults,momentumIndicator,projectMomentum,ratingDefaults} from "./momentum.js";
import {ratingIndicator} from "./rating.js";
import {smaDefaults} from "./sma.js";

registerIndicator(momentumIndicator);
registerIndicator(ratingIndicator);

registerOverlay({
  name: "box", totalStep: 3, needDefaultPointFigure: true,
  createPointFigures({coordinates:[a,b],overlay}) {
    if (!b) return [];
    const points = [a, {x:b.x,y:a.y}, b, {x:a.x,y:b.y}];
    return [{type:"polygon", attrs:{coordinates:points}, styles:{style:"fill",color:overlay.styles.line.color+"20"}},
      {type:"line", attrs:{coordinates:[...points,a]}}];
  }
});

// KLineCharts v9's built-in RSI uses a rolling sum. Use Wilder smoothing.
registerIndicator({
  name:"WilderRSI", shortName:"RSI", calcParams:[14], precision:2, minValue:0, maxValue:100,
  figures:[{key:"rsi",title:"RSI: ",type:"line"}, {key:"top",type:"line"}, {key:"bottom",type:"line"}],
  calc(bars, {calcParams:[period]}) {
    const rsi = new RSI({period,values:[]});
    return bars.map(bar => ({rsi:rsi.nextValue(bar.close), top:70, bottom:30}));
  }
});

export const defaults = {
  MA: smaDefaults,
  EMA: {name:"EMA", enabled:false, lines:[[10,"#ef4848"],[100,"#9660da"]]},
  VOL: {name:"거래량", enabled:true, lines:[[20,"#8595ad"]], up:"#20a690", down:"#e66468"},
  RSRating: ratingDefaults,
  RSMomentum: momentumDefaults,
  WilderRSI: {name:"RSI", enabled:false, lines:[[14,"#9561eb"]]}
};
const paneId = name => ["MA","EMA","RSRating"].includes(name) ? "candle_pane" : name;
const line = (color,size=1.6) => ({color,size,style:"solid",smooth:false,dashedValue:[2,2]});

function smaReadout({indicator,crosshair,bounding}) {
  const row=indicator.result[crosshair.dataIndex];
  const compact=bounding.width<360;
  const values=indicator.figures.map(({key},i)=>{
    const color=indicator.styles.lines[i].color;
    const period=indicator.calcParams[i];
    const value=row?.[key];
    const text=Number.isFinite(value)?value.toFixed(indicator.precision):"-";
    return {title:{text:(compact?"":"SMA")+period+" ",color},value:text};
  });
  return {name:compact?"SMA":"",calcParamsText:"",values};
}

// The built-in legend inherits the translucent bars, including their opacity.
function volumeReadout({indicator,crosshair}) {
  const row=indicator.result[crosshair.dataIndex];
  return {values:indicator.figures.map(({title,key})=>({title,value:row?.[key]}))};
}

export function makeEngine(node, prefs, onTool, onChange, onRange, onRating) {
  let bars = [], closeOnly = false, selected, drawing, locked = false, hidden = false;
  const chart = init(node, {locale:"en-US",timezone:"Asia/Seoul",customApi:{
    formatDate(formatter,timestamp,format) {
      if (typeof bars.at(-1)?.through!=="string") return utils.formatDate(formatter,timestamp,format);
      const date=new Date(timestamp).toISOString().slice(0,10);
      if (format==="YYYY") return date.slice(0,4);
      if (format==="YYYY-MM") return date.slice(0,7);
      return format==="MM-DD" || format==="HH:mm" ? date.slice(5) : date;
    }
  }});
  let drawings = new Map();
  let range="";
  const overnight=()=>macro.has(prefs.ticker) && prefs.ticker!=="^VIX";
  function clearRange() {
    if (!range) return;
    range="";
    onRange(range);
  }
  chart.subscribeAction("onZoom",clearRange);
  chart.subscribeAction("onScroll",clearRange);
  let overPrice=false;
  chart.subscribeAction("onCrosshairChange",({paneId,dataIndex,realDataIndex,indicatorData})=>{
    overPrice=paneId==="candle_pane" && dataIndex===realDataIndex;
    onRating(indicatorData?.candle_pane?.RSRating?.rating);
  });
  function candleReadout({current,prev}) {
    // KLineCharts otherwise falls back to a fixed corner on other panes.
    if (!overPrice) return [];
    if (closeOnly) return [{title:"종가  ",value:"{close}"}];
    const change={title:"등락  ",value:prev?"{change}":"-"};
    if (chart.getSize("candle_pane","main")?.height<124) {
      return [
        {title:"시 "+current.open.toFixed(precision)+"   ",value:"고 {high}"},
        {title:"저 "+current.low.toFixed(precision)+"   ",value:"종 {close}"},
        change
      ];
    }
    return [{title:"시가  ",value:"{open}"},{title:"고가  ",value:"{high}"},
      {title:"저가  ",value:"{low}"},{title:"종가  ",value:"{close}"},change];
  }
  const paneHeight = () => Math.min(146,Math.round(node.clientHeight * (node.clientHeight<160 ? .16 : .19)));
  let lastWidth = node.clientWidth;
  let precision, resizeFrame, lastHeight = node.clientHeight;
  function resize() {
    if (!node.clientWidth || !node.clientHeight) return;
    // Each pane adjustment also redraws the axes. Wait for that canvas pass
    // before changing the next pane, or Chromium can keep the old pixel height.
    const ids = lastHeight===node.clientHeight ? [] :
      ["VOL","RSMomentum","WilderRSI"].filter(id=>chart.getIndicatorByPaneId(id,id));
    const adjust = () => {
      const id = ids.shift();
      if (id) {
        chart.setPaneOptions({id,height:paneHeight()});
        resizeFrame = requestAnimationFrame(adjust);
        return;
      }
      lastHeight = node.clientHeight;
      scale();
      // The price-axis width and the time-axis canvas settle on the next paint.
      resizeFrame=requestAnimationFrame(()=>{
        if (!node.clientWidth || !node.clientHeight) return;
        chart.resize();
        if (range) fit(range);
        else if (Math.abs(node.clientWidth-lastWidth)>lastWidth*.3) reset();
        lastWidth = node.clientWidth;
      });
    };
    adjust();
  }
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resize);
  });
  observer.observe(node);

  function scale() {
    const compact = node.clientWidth < 520;
    const tight = node.clientHeight < 210;
    const small = node.clientHeight < 395 || (compact && document.documentElement.classList.contains("chart-app"));
    const showRule = small ? "follow_cross" : "always";
    // Measure the new height before changing the price gap. A width-only paint
    // queued first can leave the previous layout's y-axis bitmap in place.
    chart.setStyles({
      // KLineCharts still offsets text by the tick length when ticks are hidden.
      xAxis:{size:tight ? 24 : 28,tickLine:{show:false,length:0},
        tickText:{size:tight ? 10 : 12,marginStart:tight ? 5 : 6,marginEnd:6}},
      candle:{priceMark:{high:{show:!tight},low:{show:!tight}},
        tooltip:{offsetTop:tight?0:6,offsetBottom:tight?0:6,
          text:{size:tight?10:11,marginTop:tight?1:2,marginBottom:tight?1:2}}},
      indicator:{tooltip:{showRule,showParams:!compact,
        text:{size:tight?10:12,marginTop:tight?1:3,marginBottom:tight?1:3}}}
    });
    chart.setPaneOptions({id:"candle_pane",gap:{top:small ? .14 : compact ? 96 : 72,bottom:.1}});
  }

  function theme() {
    const dim = prefs.dark;
    const palette = getComputedStyle(node);
    const color = key=>palette.getPropertyValue("--"+key).trim();
    const text = color("ec-axis");
    const grid = {color:color("ec-grid"),style:"solid"};
    const axis = {tickText:{color:text},axisLine:{color:color("edge")},tickLine:{color:color("edge")}};
    const cross = {line:{color:dim?"#80828b":"#9699a2"},
      text:{borderColor:"#41434b",backgroundColor:"#41434b"}};
    const up = color("ec-up"), down = color("ec-down");
    const extreme = {color:color("muted")};
    chart.setStyles(dim ? "dark" : "light");
    chart.setStyles({
      grid:{horizontal:grid,vertical:grid},
      xAxis:axis, yAxis:axis, crosshair:{horizontal:cross,vertical:cross},
      candle:{
        type:closeOnly ? "area" : "candle_solid",
        area:{lineColor:dim?"#6999ef":"#386ed8",lineSize:2,backgroundColor:"#4386fa10"},
        bar:{upColor:up,upBorderColor:up,upWickColor:up,
          downColor:down,downBorderColor:down,downWickColor:down},
        priceMark:{high:extreme,low:extreme,last:{
          upColor:dim?up:color("rise"),downColor:dim?down:color("fall"),
          text:{color:dim?"#101113":"#ffffff"},line:{dashedValue:[2,3]}}},
        tooltip:{showRule:"follow_cross",showType:"rect",custom:candleReadout,
          text:{color:color("fg"),marginTop:2,marginBottom:2,marginLeft:2,marginRight:2},
          rect:{position:"pointer",offsetLeft:14,offsetRight:14,offsetTop:2,offsetBottom:2,
            paddingTop:3,paddingBottom:3,paddingLeft:5,paddingRight:5,
            color:dim?"#202125f7":"#fffffff7",borderColor:dim?"#41434b":"#d4d5da"}},
      },
      separator:{color:color("edge"),size:1}, indicator:{tooltip:{showParams:node.clientWidth>=520,text:{color:text}}}
    });
    scale();
    chart.resize();
  }
  function setIndicator(name,series) {
    const config = prefs.indicators[name];
    const id = paneId(name);
    const active = chart.getIndicatorByPaneId(id, name);
    if (!config.enabled || !bars.length || (name === "VOL" && !bars.some(b => b.volume > 0)) ||
        ((name==="RSMomentum" || name==="RSRating") && !series)) {
      if (active) chart.removeIndicator(id,name);
      return;
    }
    const styles = {lines:config.lines.map(([p,c]) => line(c,p===20 || p===200 ? 2 : 1.5))};
    if (name === "WilderRSI") styles.lines.push(line("#98a4b366",1),line("#98a4b366",1));
    if (name === "VOL") {
      const volumeColor=key=>config[key]===defaults.VOL[key] ? config[key]+"99" : config[key];
      styles.bars = [{upColor:volumeColor("up"),downColor:volumeColor("down"),noChangeColor:"#90939c"}];
    }
    const indicator = {name, shortName:config.name, calcParams:config.lines.map(([p]) => p),styles};
    if (name==="MA") indicator.createTooltipDataSource=smaReadout;
    if (name==="VOL") indicator.createTooltipDataSource=volumeReadout;
    if (name==="RSRating") {
      indicator.extendData={
        rows:series.dates.map((date,i)=>({date,rating:series.ratings[i]})),
        color:()=>prefs.dark?"#dedfe3a8":"#1b1c21a8"
      };
      onRating(projectMomentum([bars.at(-1)],indicator.extendData.rows)[0].rating,true);
    }
    if (name==="RSMomentum") {
      const rows=dailyMomentum(series.dates,series.ranks,config);
      if (!rows.some(row=>indicator.calcParams.some(field=>Number.isFinite(row[field])))) {
        if (active) chart.removeIndicator(id,name);
        return false;
      }
      indicator.extendData={rows,config,intraday:typeof bars.at(-1).through==="number"};
    }
    if (active) chart.overrideIndicator(indicator,id);
    else chart.createIndicator(indicator,true, id === "candle_pane" ? {id} :
      {id, height:paneHeight(),minHeight:14});
    return true;
  }
  function select(id) {
    selected = id;
    onTool(null,selected,drawings.size);
  }
  function cancel() {
    if (drawing) chart.removeOverlay(drawing);
    drawing = null;
    select(null);
  }
  function overlay(name, saved) {
    const color = saved?.color ?? prefs.ink;
    const capture = ({overlay}) => {
      const points = overlay.points.map(({timestamp,value,dataIndex}) =>
        timestamp != null ? {timestamp,value} : {dataIndex,value});
      drawings.set(overlay.id,{name,points,color:overlay.styles?.line?.color || color});
      onChange([...drawings.values()]);
      drawing = null;
      select(overlay.id);
      return false;
    };
    const id = chart.createOverlay({
      name, lock:locked,visible:!hidden, styles:{line:line(color,name==="fibonacciLine"?1:2),
        text:{color:"#fff",backgroundColor:"#27374b",size:11,paddingTop:0,paddingBottom:0}},
      ...(saved && {points:saved.points}),
      onDrawEnd:capture, onPressedMoveEnd:capture,
      onSelected:({overlay}) => {select(overlay.id); return false;},
      onDeselected:({overlay}) => {if (selected === overlay.id) select(null);return false;},
      onRemoved:({overlay}) => {
        if (drawings.delete(overlay.id)) onChange([...drawings.values()]);
        select(null);
        return false;
      }
    },"candle_pane");
    if (saved) drawings.set(id,saved);
    else {drawing = id; onTool(name,null,drawings.size);}
  }
  function restore(records) {
    drawings.clear();
    chart.removeOverlay();
    drawing = null;
    for (const record of records) overlay(record.name, record);
    select(null);
  }
  function reset() {
    clearRange();
    chart.setBarSpace(Math.max(4,Math.min(14,node.clientWidth/135)));
    chart.setOffsetRightDistance(Math.min(58,node.clientWidth*.06));
    chart.scrollToRealTime();
  }
  function fit(key) {
    if (!bars.length || !node.clientWidth) return;
    const count=rangeCount(bars,key,overnight());
    const width=chart.getSize("candle_pane","main")?.width || node.clientWidth;
    const right=Math.min(58,width*.06);
    chart.setBarSpace(Math.max(1,Math.min(50,(width-right)/count)));
    chart.setOffsetRightDistance(right);
    range=key;
    onRange(range);
  }
  function goTo(day) {
    if (!day || !bars.length) return;
    const index=bars.findIndex(b=>displayDay(b)>=day);
    if (index<0) return;
    clearRange();
    const width=chart.getSize("candle_pane","main").width;
    chart.scrollToDataIndex(Math.min(bars.length-1,index+Math.floor(width/chart.getBarSpace()/2)));
  }
  return {
    theme, setIndicator, cancel, reset, restore, fit, goTo,
    isDrawing:()=>!!drawing,
    destroy() { observer.disconnect();cancelAnimationFrame(resizeFrame);drawings.clear();dispose(node); },
    show(data, records, marketPrecision, key) {
      const first = !bars.length;
      const wasLine = closeOnly;
      bars = data;
      closeOnly = bars.some(b => b.closeOnly);
      if (first || wasLine!==closeOnly) theme();
      const nextPrecision = marketPrecision ?? (bars.at(-1).won ? 0 : bars.at(-1).close < 1 ? 4 : 2);
      if (first || precision!==nextPrecision) {
        precision = nextPrecision;
        chart.setPriceVolumePrecision(precision,0);
      }
      // KLineCharts mutates its list on updateData; keep cached histories immutable.
      chart.applyNewData(bars.slice(),false);
      // Existing indicators recalculate on applyNewData. Only volume may be
      // absent on an index, so avoid overriding every pane on ticker changes.
      if (first) {
        for (const key of ["MA","EMA","VOL","WilderRSI"]) setIndicator(key);
      } else if (Boolean(chart.getIndicatorByPaneId("VOL","VOL")) !==
          (prefs.indicators.VOL.enabled && bars.some(b=>b.volume>0))) setIndicator("VOL");
      if (key) fit(key);
      else reset();
      if (records.length || drawings.size) restore(records);
    },
    refresh(data) {
      const old = bars.at(-1);
      if (!old || drawing) return false;
      const last=data.at(-1);
      const venueSwitch=old.nightVenue && last.nightVenue && old.nightVenue!==last.nightVenue &&
        old.tradeDate===last.tradeDate;
      if (last.timestamp < old.timestamp && !venueSwitch) return false;
      if (data===bars) return true;
      // A delayed feed can replace earlier preview candles without changing the last tick.
      const reconciled=old.preview && bars[0]!==data[0] &&
        bars.some((bar,i)=>bar.preview && i<bars.length-1 && !data[i]?.preview);
      if (!reconciled && old===data.at(-1)) return true;
      if (venueSwitch || reconciled || data[0].timestamp !== bars[0].timestamp || data.length < bars.length ||
          data[bars.length-1].timestamp !== old.timestamp) {
        chart.applyNewData(data.slice(),false);
      } else {
        for (const bar of data.slice(bars.length-1)) chart.updateData(bar);
      }
      bars = data;
      if (old.timestamp!==bars.at(-1).timestamp) {
        const rating=chart.getIndicatorByPaneId("candle_pane","RSRating");
        if (rating) onRating(projectMomentum([bars.at(-1)],rating.extendData.rows)[0].rating,true);
        if (prefs.indicators.VOL.enabled && !chart.getIndicatorByPaneId("VOL","VOL")) setIndicator("VOL");
      }
      if (range && old.timestamp!==bars.at(-1).timestamp) fit(range);
      return true;
    },
    draw(name) {cancel();overlay(name);},
    remove() { if (selected || drawing) chart.removeOverlay(drawing || selected);cancel(); },
    undo() { if (drawing) cancel(); else if (drawings.size) chart.removeOverlay([...drawings.keys()].at(-1)); },
    hide(value) { hidden = value;chart.overrideOverlay({visible:!value}); },
    lock(value) { locked = value;chart.overrideOverlay({lock:value}); },
    recolor(color) {
      const id = drawing || selected;
      if (!id) return;
      chart.overrideOverlay({id,styles:{line:{color}}});
      if (drawings.has(id)) {
        drawings.get(id).color = color;
        onChange([...drawings.values()]);
      }
    },
    zoom(delta) { chart.zoomAtCoordinate(delta>0 ? 1.25 : .8); }
  };
}
