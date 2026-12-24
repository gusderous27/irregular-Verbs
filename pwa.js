/* Registra el service worker, busca versiones nuevas y recarga solo cuando hay una. */
window.EG_VER="29";
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  const hadCtl=!!navigator.serviceWorker.controller;let rec=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(hadCtl&&!rec){rec=true;location.reload()}});
  addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{
      r.update().catch(()=>{});
      document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{})});
    }).catch(()=>{});
  });
}
addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("egver");if(e)e.textContent="Versión "+window.EG_VER});
