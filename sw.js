// Revalidate only dashboard navigations. Leave quotes, scripts and reports to the browser.
const root = new URL(self.registration.scope).pathname;
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.mode !== "navigate" || request.method !== "GET") return;
  const { pathname } = new URL(request.url);
  if (pathname !== root && pathname !== root + "index.html") return;

  event.respondWith(fetch(request, { cache: "no-cache" }).catch(() => new Response(`<!doctype html>
    <html lang="ko">
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>EG Dashboard</title>
    <style>
      body { margin: 20vh auto; padding: 20px; max-width: 420px; font: 16px/1.5 system-ui; color: #242421; background: #f7f7f5; }
      h1 { font-size: 24px; }
      button { font: inherit; border: 0; border-radius: 8px; background: #242421; color: white; padding: 10px 16px; cursor: pointer; }
    </style>
    <h1>EG Dashboard</h1>
    <p>서버에 연결할 수 없어 최신 데이터를 불러오지 못했습니다.</p>
    <button onclick="location.reload()">다시 시도</button>
    </html>`, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  })));
});
