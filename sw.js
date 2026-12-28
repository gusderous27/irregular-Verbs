/* English Gym: caché para uso sin conexión. Primero red (siempre ves la última versión), si no hay internet usa lo guardado. */
const V="eg-v41";
const BASE=["./index.html", "./menu.html", "./verbos.html", "./perfect.html", "./practicar.html", "./preposiciones.html", "./ehs.html", "./phrasal.html", "./linkers.html", "./progreso.html", "./dominio.js", "./speaking.html", "./frases.js", "./speaking-data.js", "./fonemas.html", "./fonemas-data.js", "./speaking-mas.js", "./guiones-data.js", "./guiones-series.js", "./guiones-ehs.js", "./entrevista-data.js", "./ehs-siglas.js", "./ehs-extra.html", "./estados.html", "./historia.html", "./historia-data.js", "./niveles.html", "./mapas-b.js", "./mapas-i.js", "./mapas-a.js", "./estados-data.js", "./ehs-extra-data.js", "./pronunciacion.html", "./linkers-data.js", "./pronunciacion-data.js", "./translate.html", "./cuenta.html", "./ehs-data.js", "./phrasal-data.js", "./estilo.css", "./marco.js", "./idioma.js", "./cuenta.js", "./voz.js", "./frescas.js", "./pwa.js", "./manifest.webmanifest", "./logo.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(BASE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  const mismo=u.origin===location.origin;
  const lib=/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if(!mismo&&!lib)return; /* Supabase, traductor y corrector van directo a internet */
  e.respondWith(fetch(r,mismo?{cache:"no-cache"}:undefined).then(res=>{if(res.ok){const k=res.clone();caches.open(V).then(c=>c.put(r,k))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:mismo}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
