import {clean,limit} from "./sync-data.js";

const trusted = new Set(["https://tudoryoon.github.io","https://eg-charts.tmdals2008.workers.dev"]);
const bytes = new TextEncoder();
const hex = array=>Array.from(array,b=>b.toString(16).padStart(2,"0")).join("");
const digest = async value=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes.encode(value))));
const random = n=>crypto.getRandomValues(new Uint8Array(n));

export async function syncRequest(request,env) {
  const origin = request.headers.get("origin");
  if (!trusted.has(origin)) return new Response(null,{status:403});
  const headers = {
    "access-control-allow-origin":origin,"access-control-allow-headers":"authorization, content-type",
    "access-control-allow-methods":"POST, OPTIONS","access-control-max-age":"3600",
    "cache-control":"private, no-store","vary":"Origin","x-content-type-options":"nosniff"
  };
  const reply = (data,status=200)=>Response.json(data,{status,headers});
  if (request.method==="OPTIONS") return new Response(null,{status:204,headers});
  if (request.method!=="POST"||!request.headers.get("content-type")?.startsWith("application/json")) return reply({},400);
  if (Number(request.headers.get("content-length"))>limit+256) return reply({},413);
  let input,content;
  try {
    const text = await request.text();
    if (text.length>limit+256) return reply({},413);
    input = JSON.parse(text);
    if (!input?.action) return reply({},400);
    if (input.action==="create"||input.action==="write") {
      content = JSON.stringify(clean(input.data));
      if (bytes.encode(content).length>limit) return reply({},413);
    }
  } catch {return reply({},400);}
  const {action,revision} = input;
  const db = env.CHARTS;
  const sql = (query,...args)=>db.prepare(query).bind(...args);
  try {
    if (["join","invite","create"].includes(action)) {
      const {success} = await env.PAIR_LIMIT.limit({key:request.headers.get("cf-connecting-ip") || "local"});
      if (!success) return reply({},429);
    }
    if (action==="create"||action==="join") {
      const token = hex(random(32)), key = await digest(token);
      if (action==="create") {
        const id = crypto.randomUUID();
        await db.batch([
          sql("INSERT INTO profiles(id,content) VALUES(?,?)",id,content),
          sql("INSERT INTO devices(token,profile) VALUES(?,?)",key,id)
        ]);
        return reply({token});
      }
      if (typeof input.code!=="string" || !/^[A-Z2-9]{12}$/.test(input.code)) return reply({},400);
      const code = await digest(input.code);
      // D1 batches run in a transaction: only one new device can consume a code.
      const [joined] = await db.batch([
        sql(`INSERT INTO devices(token,profile) SELECT ?,d.profile FROM invitations i
          JOIN devices d ON d.token=i.owner WHERE i.code=? AND i.expires>?`,key,code,Date.now()),
        sql("DELETE FROM invitations WHERE code=?",code)
      ]);
      return joined.meta.changes===1 ? reply({token}) : reply({},410);
    }

    const bearer = request.headers.get("authorization");
    if (!/^Bearer [a-f0-9]{64}$/.test(bearer)) return reply({},401);
    const key = await digest(bearer.slice(7));
    const account = "SELECT profile FROM devices WHERE token=?";
    if (action==="read") {
      const row = await sql(`SELECT revision,CASE WHEN revision!=? THEN content END AS content,
          (SELECT count(*) FROM devices WHERE profile=profiles.id) AS devices,
          EXISTS(SELECT 1 FROM invitations WHERE owner=? AND expires>?) AS inviting
        FROM profiles WHERE id=(${account})`,Number.isSafeInteger(revision)?revision:0,key,Date.now(),key).first();
      if (!row) return reply({},401);
      return reply({revision:row.revision,devices:row.devices,inviting:!!row.inviting,
        data:row.content ? JSON.parse(row.content) : null});
    }
    if (action==="write" && Number.isSafeInteger(revision)) {
      const result = await sql(`UPDATE profiles SET content=?,revision=revision+1
        WHERE id=(${account}) AND revision=?`,content,key,revision).run();
      return result.meta.changes ? reply({revision:revision+1}) : reply({},409);
    }
    const device = await sql(account,key).first();
    if (!device) return reply({},401);
    if (action==="invite") {
      const code = Array.from(random(12),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join("");
      const expires = Date.now()+300000;
      await db.batch([
        sql("DELETE FROM invitations WHERE owner=? OR expires<=?",key,Date.now()),
        sql("INSERT INTO invitations(code,owner,expires) VALUES(?,?,?)",await digest(code),key,expires)
      ]);
      return reply({code,expires});
    }
    if (action==="disconnect") {
      await db.batch([
        sql("DELETE FROM devices WHERE token=?",key),
        sql("DELETE FROM profiles WHERE id=? AND NOT EXISTS(SELECT 1 FROM devices WHERE profile=?)",device.profile,device.profile)
      ]);
      return reply({ok:true});
    }
    return reply({},400);
  } catch {return reply({},503);}
}
