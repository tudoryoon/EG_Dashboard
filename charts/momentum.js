import {tradingDate} from "./ranges.js";

// Same order as build_chart_catalog.period_ranks; zero represents an unpublished rank.
export const colors = {
  "1w":"#d02679","2w":"#008ba7","1m":"#eb690b","3m":"#5968d8","6m":"#008574","12m":"#ad6c38"
};
export const periods = Object.keys(colors);
export const ratingDefaults={name:"RS Rating",enabled:true,lines:[]};
export const momentumDefaults = {
  name:"RS 모멘텀", enabled:false, mode:"sma5", crosses:true,
  lines:[["1m",colors["1m"]],["3m",colors["3m"]]]
};
export function upgradeIndicators(indicators) {
  if (indicators.RSMomentum && indicators.RSRating) return indicators;
  const result={...indicators};
  if (!result.RSMomentum) {
    result.WilderRSI={...result.WilderRSI,enabled:false};
    result.RSMomentum=structuredClone(momentumDefaults);
  }
  result.RSRating ??= structuredClone(ratingDefaults);
  return result;
}

export function decodeRanks(encoded,length) {
  const data = atob(encoded);
  if (data.length !== periods.length*length) throw new Error("Invalid RS history");
  return Object.fromEntries(periods.map((key,i)=>[key,
    Array.from(data.slice(i*length,(i+1)*length),c=>c.charCodeAt(0)||null)]));
}

export function dailyMomentum(dates,ranks,config) {
  const fields=config.lines.map(([key])=>key);
  const [fast,slow]=periods.filter(key=>fields.includes(key));
  const rows=dates.map(date=>({date}));
  const size=config.mode==="raw"?1:5;
  for (const key of fields) {
    const values=ranks[key];
    let sum=0, valid=0;
    rows.forEach((row,i)=>{
      if (Number.isFinite(values[i])) {sum+=values[i];valid++;}
      if (Number.isFinite(values[i-size])) {sum-=values[i-size];valid--;}
      if (valid===size) row[key]=sum/size;
    });
  }
  if (config.crosses && fields.length===2) {
    let last=0;
    for (const row of rows) {
      const side=Math.sign(row[fast]-row[slow]);
      // A tie preserves the previous ordering. A gap resets it.
      if (!Number.isFinite(side)) last=0;
      else if (side) {
        if (last && side!==last) row.cross={side,value:row[fast],date:row.date};
        last=side;
      }
    }
  }
  return rows;
}

export function projectMomentum(bars,daily) {
  let i=-1, previous;
  return bars.map(bar=>{
    const intraday=typeof bar.through==="number";
    // Intraday candles only know the preceding close. Never leak the day's final RS.
    const end=tradingDate(bar,false);
    let cross;
    while (i+1<daily.length && (intraday?daily[i+1].date<end:daily[i+1].date<=end)) {
      i++;
      // A weekly/monthly candle can hold multiple daily signals. Keep the last one.
      if (!intraday && daily[i].cross && daily[i].date>=new Date(bar.timestamp).toISOString().slice(0,10)) cross=daily[i].cross;
    }
    if (i<0 || (!intraday && !bar.pending && daily[i].date!==end)) return {};
    const row=daily[i];
    if (intraday) cross=previous===i ? undefined : row.cross;
    previous=i;
    return {...row,cross};
  });
}

const signalColor = side=>side>0?"#09a473":"#e44453";
export const momentumIndicator = {
  name:"RSMomentum",shortName:"RS",precision:1,minValue:0,maxValue:100,
  regenerateFigures:keys=>keys.map(key=>({key,type:"line",title:key.toUpperCase()+": "})),
  calc:(bars,{extendData})=>projectMomentum(bars,extendData.rows),
  createTooltipDataSource({indicator,crosshair,bounding}) {
    const {config,intraday}=indicator.extendData;
    const row=indicator.result[crosshair.dataIndex] ?? indicator.result.at(-1);
    const values=config.lines.map(([key,color])=>({
      title:"",value:{text:key.toUpperCase()+" "+(row?.[key]?.toFixed(config.mode==="raw"?0:1)??"-"),color}
    }));
    if (row?.cross) {
      const {side,date}=row.cross;
      const label=side>0?"▲ 골든크로스":"▼ 데드크로스";
      values.push({title:"",value:{text:label+(date!==row.date?" "+date.slice(5):""),color:signalColor(side)}});
    }
    return {name:(intraday?"전일 RS":"일간 RS")+(config.mode==="raw"?" Raw":" MA5"),
      calcParamsText:row?.date && bounding.width>390 ? " · "+row.date.slice(5) : "",values};
  },
  draw({indicator,ctx,visibleRange,xAxis,yAxis,bounding,barSpace}) {
    const r=Math.min(bounding.height<65?3.5:6,Math.max(4.5,barSpace.bar*.65));
    ctx.save();
    for(let i=Math.max(0,visibleRange.from);i<visibleRange.to;i++) {
      const cross=indicator.result[i]?.cross;
      if (!cross) continue;
      const x=xAxis.convertToPixel(i);
      const y=Math.max(2*r+1,Math.min(bounding.height-2*r-1,yAxis.convertToPixel(cross.value)));
      ctx.fillStyle=signalColor(cross.side);
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x-r,y+cross.side*2*r);
      ctx.lineTo(x+r,y+cross.side*2*r);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return false;
  }
};
