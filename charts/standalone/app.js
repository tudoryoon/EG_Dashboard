import "../workspace.css";
import "./mobile.css";
import {createElement,Download,RefreshCw} from "lucide";
import {mount} from "../workspace.js";
import {lastCatalog,latestCatalog,dailyReader,rankReader,briefing} from "./market.js";

const root = document.querySelector("main");
const status = document.querySelector("#status");
const install = document.querySelector("#install");
const theme = document.querySelector('meta[name="theme-color"]');
install.prepend(createElement(Download));
let prompt;
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();
  if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
  prompt = event;
  install.hidden = false;
});
install.onclick = async ()=>{
  const offer = prompt;
  install.hidden = true;
  prompt = null;
  if (offer) await offer.prompt();
};
window.addEventListener("appinstalled",()=>{prompt=null;install.hidden=true;});
if ("serviceWorker" in navigator) {
  const sw = navigator.serviceWorker;
  let controlled = !!sw.controller;
  sw.addEventListener("controllerchange",()=>{
    if (!controlled) {controlled=true;return;}
    document.querySelector("#update").hidden=false;
  });
  document.querySelector("#update").onclick=()=>location.reload();
  sw.register("/sw.js",{updateViaCache:"none"}).then(registration=>{
    let lastCheck=Date.now();
    document.addEventListener("visibilitychange",()=>{
      if (!document.hidden && Date.now()-lastCheck>60000) {
        lastCheck=Date.now();
        registration.update().catch(()=>{});
      }
    });
  }).catch(()=>{});
}

function color() {
  theme.content = root.classList.contains("ec-dark") ? "#10151f" : "#ffffff";
}
new MutationObserver(color).observe(root,{attributes:true,attributeFilter:["class"]});

let dispose, version, checking = false, checked = 0;
function show(data) {
  const next = data.rs.version+":"+data.rs.momentumVersion+":"+data.prices.version+":"+data.etfs?.version;
  if (version===next) return;
  const full = root.classList.contains("ec-expanded");
  dispose?.();
  root.className = "eg-chart";
  dispose = mount(root,data.rs,data.prices,{getHistory:dailyReader(data),getRanks:rankReader(data.rs),briefing,funds:data.etfs?.funds});
  if (full) root.querySelector("[data-action=full]").click();
  version = next;
  color();
}
async function refresh() {
  if (checking || document.hidden) return;
  checking = true;
  try {
    if (!dispose) {
      const saved = await lastCatalog();
      if (saved) show(saved);
    }
    const next = await latestCatalog();
    show(next);
    status.textContent = "";
    checked = Date.now();
  } catch {
    status.textContent = dispose ? "저장된 시세" : "연결 확인";
    if (!dispose) {
      const retry = document.createElement("button");
      retry.append(createElement(RefreshCw),"다시 시도");
      retry.onclick = ()=>{retry.disabled = true;refresh();};
      root.replaceChildren(retry);
    }
  } finally {checking = false;}
}
function resume() {
  if (Date.now()-checked>=300000) refresh();
}
document.addEventListener("visibilitychange",resume);
window.addEventListener("online",refresh);
window.addEventListener("offline",()=>{status.textContent="오프라인";});
setInterval(resume,300000);
refresh();
