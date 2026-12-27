import {Cloud,Copy,Download,Link2,RefreshCw,Unlink,createElement} from "lucide";
import {syncClient,exportCopies} from "./sync-client.js";

const icon = image=>createElement(image).outerHTML;
export function connectionMenu(menu,options) {
  const block = document.createElement("details");
  block.className = "ec-connect";
  block.innerHTML = `
    <summary>${icon(Cloud)} 기기 동기화 <small role="status"></small></summary>
    <div class="ec-pair-tools">
      <button type="button" data-invite>${icon(Link2)}<span>연결 코드 만들기</span></button>
      <button type="button" data-refresh title="지금 동기화" aria-label="지금 동기화">${icon(RefreshCw)}</button>
      <button type="button" data-export title="연결 전 백업 다운로드" aria-label="연결 전 백업 다운로드">${icon(Download)}</button>
      <button type="button" data-disconnect title="이 기기 연결 해제" aria-label="이 기기 연결 해제">${icon(Unlink)}</button>
    </div>
    <div class="ec-code" hidden><b></b><small></small>
      <button type="button" data-copy title="코드 복사" aria-label="코드 복사">${icon(Copy)}</button>
    </div>
    <div class="ec-join">
      <input maxlength="16" aria-label="기기 연결 코드" placeholder="연결 코드 입력" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <button type="button" class="ec-apply" data-join>연결</button>
    </div>`;
  menu.querySelector("form").after(block);
  const $ = key=>block.querySelector(key);
  const status = $("summary small"), code = $(".ec-code"), input = $("input");
  let expires, client;
  function update(message,inviting) {
    const connected = client?.connected();
    status.textContent = message;
    $(".ec-join").hidden = !!connected;
    for (const key of ["refresh","export","disconnect"]) $("[data-"+key+"]").hidden = !connected;
    $("[data-invite] span").textContent = connected?"기기 추가":"연결 코드 만들기";
    if (!connected || inviting===false) hide();
  }
  function hide() {
    clearTimeout(expires);
    code.hidden=true;
    code.querySelector("b").textContent="";
  }
  client = syncClient({...options,status:update});
  update(client.connected()?"연결됨":"이 기기에 저장");
  options.signal.addEventListener("abort",hide,{once:true});
  block.ontoggle = ()=>{if (!block.open) hide();};
  $("[data-invite]").onclick = async ()=>{
    hide();
    const invitation = await client.pair("invite");
    if (!invitation || options.signal.aborted) return;
    code.hidden=false;
    code.querySelector("b").textContent = invitation.code.match(/.{4}/g).join("-");
    code.querySelector("small").textContent = "5분 · 일회용";
    expires = setTimeout(hide,300000);
  };
  $("[data-copy]").onclick = async ()=>{
    try {
      await navigator.clipboard.writeText(code.querySelector("b").textContent);
      code.querySelector("small").textContent="복사 완료";
    } catch {code.querySelector("small").textContent="직접 복사";}
  };
  $("[data-join]").onclick = async ()=>{
    const value = input.value.toUpperCase().replace(/[-\s]/g,"");
    if (!/^[A-Z2-9]{12}$/.test(value)) {status.textContent="12자리 코드 확인";input.focus();return;}
    input.blur();
    await client.pair("join",value);
    if (client.connected()) input.value="";
  };
  input.onkeydown=e=>{if (e.key==="Enter") {e.preventDefault();$("[data-join]").click();}};
  $("[data-refresh]").onclick=()=>{status.textContent="동기화 중";client.resume();};
  $("[data-export]").onclick=()=>exportCopies().catch(()=>status.textContent="백업 확인 실패");
  $("[data-disconnect]").onclick=()=>{
    if (confirm("이 기기의 설정과 그림은 그대로 남습니다. 마지막 기기를 해제하면 서버 사본은 삭제됩니다. 연결을 해제할까요?"))
      client.pair("disconnect");
  };
  return client;
}
