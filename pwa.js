/* Registra el service worker para que la app se pueda instalar y funcione sin conexión. */
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
