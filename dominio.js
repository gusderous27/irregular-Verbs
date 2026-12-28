/* Dominio: un ejercicio se da por aprendido cuando lo respondiste bien 3 veces (en días distintos).
   Una respuesta mal resta 1 (nunca baja de 0). El porcentaje de cada sección = aprendidos / total.
   Cada valor guardado: aciertos*4096 + día del último acierto. */
(function(){
  const K="dominio-v1",KT="dominio-tot-v1",NEED=3;
  /* Totales por defecto (se corrigen solos cuando abrís cada sección) */
  const TOT={verbos:98,perfect:122,prep:175,oraciones:127,ped:75,spk_sh:152,spk_fast:80,spk_talk:47,spk_gu:208,phr:138,ehs:256,ehs_gu:90,ehs_int:24,ehs_cart:28,ehs_dict:256,ehs_rep:24,ehs_conf:22,lnk:58,fon:44,us_est:50,us_his:99,map_b:120,map_i:90,map_a:90};
  const SEC=[
    ["verbos","Irregular Verbs","--c6","verbos repasados"],["perfect","Present Perfect","--c2","oraciones aprendidas"],["prep","Preposiciones","--c7","ejercicios aprendidos"],
    ["oraciones","Verbos en oraciones","--c4","verbos aprendidos"],["ped","Pronunciación de -ed","--c3","verbos aprendidos"],["spk_sh","Shadowing","--c1","frases logradas"],["spk_fast","Respondé rápido","--c2","preguntas logradas"],["spk_talk","Hablá 30 s / 1 min","--c3","temas logrados"],["spk_gu","Guiones","--c5","líneas logradas"],
    ["phr","Phrasal Verbs","--c5","phrasal verbs aprendidos"],["ehs","Inglés técnico (EHS)","--c2","términos aprendidos"],["ehs_gu","Charlas de seguridad","--c3","líneas logradas"],["ehs_int","Simulacro de entrevista","--c5","preguntas logradas"],["ehs_cart","Leé el cartel","--c1","carteles logrados"],["ehs_dict","Escuchá y escribí","--c4","frases logradas"],["ehs_rep","Armá un reporte","--c6","partes logradas"],["ehs_conf","Términos que confunden","--c7","ejercicios logrados"],["lnk","Linkers","--c6","conectores aprendidos"],["fon","Fonemas","--c3","sonidos aprendidos"],["us_est","Los 50 estados","--c1","estados aprendidos"],["us_his","Historia y cultura de EE. UU.","--c1","preguntas aprendidas"],["map_b","Basic · mapas","--c4","mapas aprendidos"],["map_i","Intermediate · mapas","--c5","mapas aprendidos"],["map_a","Advanced · mapas","--c1","mapas aprendidos"]];
  const rd=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
  const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const h=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return(x>>>0).toString(36)};
  const day=()=>Math.floor(Date.now()/864e5)-20000;
  const cnt=v=>Math.floor((v||0)/4096);
  function hit(sec,id,ok,soft){
    if(id==null||id==="")return;
    const o=rd(K),s=o[sec]||(o[sec]={}),k=h(String(id)),v=s[k]||0,n=cnt(v),d=v%4096;
    if(ok){if(n>0&&d===day())return;s[k]=(n+1)*4096+day()}
    else{if(soft||n===0)return;s[k]=(n-1)*4096+d}
    wr(K,o);try{window.cuenta&&window.cuenta.push()}catch(e){}}
  function learned(sec){
    if(sec==="verbos")return Object.values(rd("verbos-familia-v1")).filter(x=>x&&x.box>=3).length;
    return Object.values(rd(K)[sec]||{}).filter(v=>cnt(v)>=NEED).length}
  function total(sec){return rd(KT)[sec]||TOT[sec]}
  function setTotal(sec,n){if(!n||sec==="verbos")return;const t=rd(KT);if(t[sec]!==n){t[sec]=n;wr(KT,t)}}
  function resumen(){return SEC.map(([key,name,color,noun])=>{const l=learned(key),t=total(key);return{key,name,color,noun,learned:l,total:t,pct:t?Math.min(100,Math.round(l/t*100)):0}})}
  const get=(k)=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const hoyKey=()=>{const d=new Date();return String(d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate())};
  const meta=()=>{const m=parseInt(get("ingles-meta"),10);return[10,15,20,30,45,60].includes(m)?m:20};
  const segHoy=()=>rd("ingles-tiempo-v1")[hoyKey()]||0;
  function migrate(from,to,ids){const o=rd(K),f=o[from]||{},t=o[to]||(o[to]={});let n=0;ids.forEach(id=>{const k=h(String(id)),v=f[k];if(v&&!(t[k]>=v)){t[k]=v;n++}});if(n)wr(K,o);return n}
  /* una sola vez: el progreso viejo de Speaking se reparte en sus cuatro actividades */
  function migrarSpk(){const F="dominio-mig-spk-v1";if(get(F))return;
    const o=rd(K);if(!o.spk||!Object.keys(o.spk).length){try{localStorage.setItem(F,"1")}catch(e){}return}
    const run=()=>{try{const W=window;
      migrate("spk","spk_sh",W.SHADOW.flatMap(g=>g.lines.map(l=>"s:"+l[0])));
      migrate("spk","spk_fast",W.FAST.map(q=>"f:"+q[0]));
      migrate("spk","spk_talk",W.TALK.map(t=>"t:"+t[0]));
      migrate("spk","spk_gu",W.GUIONES.flatMap(g=>g.lines.filter(l=>l[0]==="y").map(l=>"g:"+l[1])));
      localStorage.setItem(F,"1");try{window.cuenta&&window.cuenta.push()}catch(e){}}catch(e){}};
    if(window.SHADOW&&window.FAST&&window.TALK&&window.GUIONES)return run();
    const files=["speaking-data.js","speaking-mas.js","guiones-data.js","guiones-series.js"];
    const next=i=>{if(i>=files.length)return run();const sc=document.createElement("script");sc.src=files[i]+"?v=16";sc.onload=()=>next(i+1);sc.onerror=()=>{};document.head.appendChild(sc)};
    next(0)}
  addEventListener("load",()=>setTimeout(migrarSpk,300));
  window.dom={hit,learned,total,setTotal,resumen,NEED,meta,segHoy,SEC,migrate};
})();
