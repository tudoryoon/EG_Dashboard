import quotes from "../automation/chart-quotes/index.mjs";
import {syncRequest} from "./sync-worker.js";
import {koreanRequest} from "./kr-worker.js";

export default {
  fetch(request,env,ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/sync") return syncRequest(request,env);
    if (url.pathname === "/kr-daily" && request.method==="GET") return koreanRequest(url,ctx);
    if (!["/bars","/macro","/extended"].includes(url.pathname) || request.method !== "GET") return new Response(null,{status:404});
    const origin = request.headers.get("origin");
    if (origin && origin!==url.origin) return new Response(null,{status:403});
    return quotes.fetch(new Request(url),env,ctx);
  }
};
