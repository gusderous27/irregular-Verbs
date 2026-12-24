/* Dominio: un ejercicio se da por aprendido cuando lo respondiste bien 3 veces (en días distintos).
   Una respuesta mal resta 1 (nunca baja de 0). El porcentaje de cada sección = aprendidos / total.
   Cada valor guardado: aciertos*4096 + día del último acierto. */
(function(){
  const K="dominio-v1",KT="dominio-tot-v1",NEED=3;
  /* Totales por defecto (se corrigen solos cuando abrís cada sección) */
  const TOT={verbos:98,perfect:122,prep:175,oraciones:127,ped:75,spk:108,phr:138,ehs:215,lnk:58,fon:44};
  const SEC=[
    ["verbos","Irregular Verbs","--c6","verbos repasados"],["perfect","Present Perfect","--c2","oraciones aprendidas"],["prep","Preposiciones","--c7","ejercicios aprendidos"],
    ["oraciones","Verbos en oraciones","--c4","verbos aprendidos"],["ped","Pronunciación de -ed","--c3","verbos aprendidos"],["spk","Speaking","--c1","frases y temas logrados"],
    ["phr","Phrasal Verbs","--c5","phrasal verbs aprendidos"],["ehs","Inglés técnico (EHS)","--c2","términos aprendidos"],["lnk","Linkers","--c6","conectores aprendidos"],["fon","Fonemas","--c3","sonidos aprendidos"]];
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
  window.dom={hit,learned,total,setTotal,resumen,NEED,meta,segHoy,SEC};
})();
