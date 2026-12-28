import {projectMomentum} from "./momentum.js";

// Draw in pane pixels, not the price scale. Empty figures keep 1..99 out of autoscaling.
export const ratingIndicator={
  name:"RSRating",shortName:"",figures:[],
  calc:(bars,{extendData})=>projectMomentum(bars,extendData.rows),
  createTooltipDataSource:()=>({name:"",calcParamsText:"",values:[]}),
  draw({ctx,indicator,bounding,visibleRange,xAxis}) {
    const {height}=bounding;
    const top=Math.min(height*.15,30), bottom=height-Math.min(height*.08,12);
    ctx.strokeStyle=indicator.extendData.color();
    ctx.lineWidth=height<160?1.15:1.5;
    ctx.setLineDash([4,4]);
    ctx.beginPath();
    let connected=false;
    const start=Math.max(0,visibleRange.from-1);
    const end=Math.min(indicator.result.length,visibleRange.to+1);
    for (let i=start;i<end;i++) {
      const rating=indicator.result[i]?.rating;
      if (!Number.isFinite(rating) || rating<1 || rating>99) {
        connected=false;
        continue;
      }
      const x=xAxis.convertToPixel(i);
      const y=bottom-(rating-1)/98*(bottom-top);
      if (connected) ctx.lineTo(x,y);
      else ctx.moveTo(x,y);
      connected=true;
    }
    ctx.stroke();
    return true;
  }
};
