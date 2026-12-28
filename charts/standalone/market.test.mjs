import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {catalog} from "../series.js";

// No persistent storage, as in restricted browser contexts.
globalThis.window = {};
const {dailyReader} = await import("./market.js");
delete globalThis.window;

function span(data) {
  return [300,299+Buffer.byteLength(data),createHash("sha256").update(data).digest("hex").slice(0,24)];
}

test("mobile daily and weekly views share one range; reject same-length stale quotes",async t=>{
  const body = JSON.stringify({price:[15,17],open:[14,16],high:[16,18],low:[13,15],volume:[8,5],rsRatingAll:[34,35]});
  const rs = {rows:[{ticker:"ABC",span:span(body)}],historyDates:["2026-12-21","2026-12-22"],version:"v1"};
  const prices = {items:[]};
  const read = dailyReader({rs,prices});
  const item = catalog(rs,prices).get("ABC");
  const urls = [];
  t.mock.method(globalThis,"fetch",async (url,options)=>{
    urls.push(url);
    assert.equal(options.headers.Range,"bytes=300-"+(299+body.length));
    return new Response(urls.length===1 ? body.replace("17","99") : body,{status:206});
  });
  const [d,w] = await Promise.all([read(item,"D"),read(item,"W")]);
  assert.equal(d.at(-1).close,17);
  assert.equal(w.length,1);
  assert.equal(w[0].volume,13);
  assert.equal((await read(item,"M"))[0].close,17);
  assert.deepEqual(await read.ratings("ABC"),[34,35]);
  assert.equal(await read.ratings("OTHER"),undefined);
  assert.equal(urls.length,2);
  assert.match(urls[1],/raw\.githubusercontent\.com/);
});

test("skip whole-file responses and load only verified index history",async t=>{
  const body = JSON.stringify({dates:["2026-12-18"],values:[35]});
  const rs = {rows:[]}, prices = {items:[{symbol:"^TEST",label:"Index",isIndex:true,span:span(body)}],version:"v2"};
  let calls = 0, cancelled = false;
  t.mock.method(globalThis,"fetch",async url=>{
    assert.ok(url.endsWith("market-price-data.js?v=v2"));
    if (++calls===1) return new Response(new ReadableStream({cancel(){cancelled=true;}}));
    return new Response(body,{status:206});
  });
  const [bar] = await dailyReader({rs,prices})(catalog(rs,prices).get("^TEST"),"D");
  assert.equal(cancelled,true);
  assert.equal(bar.close,35);
  assert.equal(bar.closeOnly,true);
});
