export const smaDefaults = {
  name:"SMA", enabled:true,
  lines:[[10,"#ef4848"],[20,"#e2a210"],[50,"#357bea"],[200,"#0fa871"]],
  sma10Applied:true
};

// Existing presets could already have six averages. Keep all of them.
export const lineLimit = key=>key==="MA" ? 7 : key==="EMA" ? 6 : 1;

// Track the upgrade on each MA setting, not on the device: a preset can
// arrive later via sync, and users can still remove or hide SMA afterwards.
export function includeSma10(panels,presets=[]) {
  let changed=false;
  for (const panel of [...panels,...presets.flatMap(p=>p?.state?.panels??[])]) {
    const ma=panel?.indicators?.MA;
    if (!Array.isArray(ma?.lines) || ma.sma10Applied) continue;
    if (!ma.lines.some(([period])=>period===10)) ma.lines.unshift([...smaDefaults.lines[0]]);
    ma.enabled=true;
    ma.sma10Applied=true;
    changed=true;
  }
  return changed;
}
