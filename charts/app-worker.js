import quotes from "../automation/chart-quotes/index.mjs";

export default {
  fetch(request,env,ctx) {
    const url = new URL(request.url);
    if (url.pathname !== "/bars" || request.method !== "GET") return new Response(null,{status:404});
    const origin = request.headers.get("origin");
    if (origin && origin!==url.origin) return new Response(null,{status:403});
    return quotes.fetch(new Request(url),env,ctx);
  }
};
