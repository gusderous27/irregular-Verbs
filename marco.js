/* Cabecera (logo, avisos, tema), franja de colores y barra inferior compartidas. Se desactiva con <body data-marco="off">. */
(function(){
  const NOMBRE="English Gym";
  const LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lgr"><rect width="64" height="64" rx="15"/></clipPath></defs><g clip-path="url(#lgr)"><rect y="0.00" width="64" height="4.97" fill="#B22234"/><rect y="4.92" width="64" height="4.97" fill="#fff"/><rect y="9.85" width="64" height="4.97" fill="#B22234"/><rect y="14.77" width="64" height="4.97" fill="#fff"/><rect y="19.69" width="64" height="4.97" fill="#B22234"/><rect y="24.62" width="64" height="4.97" fill="#fff"/><rect y="29.54" width="64" height="4.97" fill="#B22234"/><rect y="34.46" width="64" height="4.97" fill="#fff"/><rect y="39.38" width="64" height="4.97" fill="#B22234"/><rect y="44.31" width="64" height="4.97" fill="#fff"/><rect y="49.23" width="64" height="4.97" fill="#B22234"/><rect y="54.15" width="64" height="4.97" fill="#fff"/><rect y="59.08" width="64" height="4.97" fill="#B22234"/><rect width="30" height="34.46" fill="#0A3161"/><polygon points="5.0,2.3 5.5,3.9 7.2,3.9 5.9,4.9 6.4,6.5 5.0,5.5 3.6,6.5 4.1,4.9 2.8,3.9 4.5,3.9" fill="#fff"/><polygon points="12.0,2.3 12.5,3.9 14.2,3.9 12.9,4.9 13.4,6.5 12.0,5.5 10.6,6.5 11.1,4.9 9.8,3.9 11.5,3.9" fill="#fff"/><polygon points="19.0,2.3 19.5,3.9 21.2,3.9 19.9,4.9 20.4,6.5 19.0,5.5 17.6,6.5 18.1,4.9 16.8,3.9 18.5,3.9" fill="#fff"/><polygon points="26.0,2.3 26.5,3.9 28.2,3.9 26.9,4.9 27.4,6.5 26.0,5.5 24.6,6.5 25.1,4.9 23.8,3.9 25.5,3.9" fill="#fff"/><polygon points="8.5,8.8 9.0,10.4 10.7,10.4 9.4,11.4 9.9,13.0 8.5,12.0 7.1,13.0 7.6,11.4 6.3,10.4 8.0,10.4" fill="#fff"/><polygon points="15.5,8.8 16.0,10.4 17.7,10.4 16.4,11.4 16.9,13.0 15.5,12.0 14.1,13.0 14.6,11.4 13.3,10.4 15.0,10.4" fill="#fff"/><polygon points="22.5,8.8 23.0,10.4 24.7,10.4 23.4,11.4 23.9,13.0 22.5,12.0 21.1,13.0 21.6,11.4 20.3,10.4 22.0,10.4" fill="#fff"/><polygon points="5.0,15.3 5.5,16.9 7.2,16.9 5.9,17.9 6.4,19.5 5.0,18.5 3.6,19.5 4.1,17.9 2.8,16.9 4.5,16.9" fill="#fff"/><polygon points="12.0,15.3 12.5,16.9 14.2,16.9 12.9,17.9 13.4,19.5 12.0,18.5 10.6,19.5 11.1,17.9 9.8,16.9 11.5,16.9" fill="#fff"/><polygon points="19.0,15.3 19.5,16.9 21.2,16.9 19.9,17.9 20.4,19.5 19.0,18.5 17.6,19.5 18.1,17.9 16.8,16.9 18.5,16.9" fill="#fff"/><polygon points="26.0,15.3 26.5,16.9 28.2,16.9 26.9,17.9 27.4,19.5 26.0,18.5 24.6,19.5 25.1,17.9 23.8,16.9 25.5,16.9" fill="#fff"/><polygon points="8.5,21.8 9.0,23.4 10.7,23.4 9.4,24.4 9.9,26.0 8.5,25.0 7.1,26.0 7.6,24.4 6.3,23.4 8.0,23.4" fill="#fff"/><polygon points="15.5,21.8 16.0,23.4 17.7,23.4 16.4,24.4 16.9,26.0 15.5,25.0 14.1,26.0 14.6,24.4 13.3,23.4 15.0,23.4" fill="#fff"/><polygon points="22.5,21.8 23.0,23.4 24.7,23.4 23.4,24.4 23.9,26.0 22.5,25.0 21.1,26.0 21.6,24.4 20.3,23.4 22.0,23.4" fill="#fff"/><polygon points="5.0,28.3 5.5,29.9 7.2,29.9 5.9,30.9 6.4,32.5 5.0,31.5 3.6,32.5 4.1,30.9 2.8,29.9 4.5,29.9" fill="#fff"/><polygon points="12.0,28.3 12.5,29.9 14.2,29.9 12.9,30.9 13.4,32.5 12.0,31.5 10.6,32.5 11.1,30.9 9.8,29.9 11.5,29.9" fill="#fff"/><polygon points="19.0,28.3 19.5,29.9 21.2,29.9 19.9,30.9 20.4,32.5 19.0,31.5 17.6,32.5 18.1,30.9 16.8,29.9 18.5,29.9" fill="#fff"/><polygon points="26.0,28.3 26.5,29.9 28.2,29.9 26.9,30.9 27.4,32.5 26.0,31.5 24.6,32.5 25.1,30.9 23.8,29.9 25.5,29.9" fill="#fff"/></g></svg>';
  const T=(k,v)=>window.I18N?window.I18N.t(k,v):k;
  const root=document.documentElement;
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const t0=get("ingles-tema");if(t0)root.dataset.tema=t0;
  const body=document.body;if(!body||body.dataset.marco==="off")return;
  const dark=()=>root.dataset.tema==="oscuro"||(!root.dataset.tema&&matchMedia("(prefers-color-scheme: dark)").matches);
  const h=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
  const here=location.pathname.split("/").pop()||"index.html";
  const base=location.href.split(/[?#]/)[0].replace(/[^/]*$/,"");
  const rd=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};

  /* tema: API compartida con la pantalla Cuenta */
  function toggleTema(){const n=dark()?"claro":"oscuro";root.dataset.tema=n;try{localStorage.setItem("ingles-tema",n)}catch(e){}document.dispatchEvent(new Event("tema"))}
  window.marco={esOscuro:dark,toggleTema,LOGO,NOMBRE};

  const SV={
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6l-6 6 6 6"/><path d="M4 12h16"/></svg>',
    tr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
    prog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>'};
  /* cabecera */
  const head=h("header","top",'<div class="hrow"><a class="brand" href="menu.html"><span class="iso" aria-hidden="true">'+LOGO+'</span><span><b>'+NOMBRE+'</b><small>'+T("slogan")+'</small></span></a></div><div class="bars" aria-hidden="true">'+"<span></span>".repeat(8)+"</div>");
  const hrow=head.querySelector(".hrow");
  const bell=h("button","ib","🔔");bell.type="button";bell.setAttribute("aria-label",T("avisos"));bell.setAttribute("aria-haspopup","true");bell.setAttribute("aria-expanded","false");
  const dot=h("span","dot");dot.hidden=true;bell.append(dot);
  const tb=h("a","ib",SV.user);tb.href="cuenta.html";tb.setAttribute("aria-label",T("nav.cuenta"));
  hrow.append(bell,tb);

  /* avisos: racha, repasos y avance, calculados con lo que hay guardado en el dispositivo */
  const dia=d=>Math.round(Date.UTC(Math.floor(d/10000),Math.floor(d/100)%100-1,d%100)/864e5);
  const hoyN=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
  function estado(){
    const TT=rd("ingles-tiempo-v1"),T0=Object.keys(TT).sort()[0]||"",HK=String(hoyN()),dias=(rd("ingles-racha-v1").days||[]).filter(d=>!T0||String(d)<T0||(TT[d]||0)>=60);if((TT[HK]||0)>=60&&!dias.includes(+HK))dias.push(+HK);const days=dias.map(dia),h=dia(hoyN()),set=new Set(days);
    const practicoHoy=set.has(h);let n=0,c=practicoHoy?h:h-1;while(set.has(c)){n++;c--}
    const p=rd("verbos-familia-v1"),v=Object.values(p);
    const due=v.filter(x=>x.due<=hoyN()).length,afi=v.filter(x=>x.box>=3).length;
    return{practicoHoy,racha:n,due,afi}}
  /* avisos: cada uno tiene un id; "visto" apaga el numerito, la cruz lo quita por hoy */
  const KA="ingles-avisos-v1";
  const rdA=()=>{const o=rd(KA),d=hoyN();return o.d===d?{d,visto:o.visto||[],quitado:o.quitado||[]}:{d,visto:[],quitado:[]}};
  const wrA=o=>{try{localStorage.setItem(KA,JSON.stringify(o))}catch(e){}};
  function avisos(){const e=estado(),L=[];
    if(!e.practicoHoy)L.push(["hoy","⏰",T("n.hoy"),"menu.html",1]);
    if(e.racha>=2)L.push(["racha","🔥",T("n.rachaN",{n:e.racha}),null,0]);
    else if(e.racha===1&&e.practicoHoy)L.push(["racha","🔥",T("n.racha1"),null,0]);
    else if(e.racha>=1&&!e.practicoHoy)L.push(["racha","🔥",T("n.rachaRiesgo",{n:e.racha}),null,0]);
    else L.push(["racha","🌱",T("n.racha0"),null,0]);
    if(e.due>0)L.push(["due:"+e.due,"🔁",e.due===1?T("n.repasar1"):T("n.repasarN",{n:e.due}),"verbos.html",1]);
    else if(e.afi>0)L.push(["aldia","✅",T("n.alDia"),null,0]);
    if(e.afi>0)L.push(["afi:"+e.afi,"🏅",T("n.afianzados",{n:e.afi,p:Math.round(e.afi/98*100)}),null,0]);
    const o=rdA();return{L:L.filter(x=>!o.quitado.includes(x[0])),o}}
  const panel=h("div","npanel");panel.hidden=true;panel.setAttribute("role","region");panel.setAttribute("aria-label",T("avisos"));
  function badge(){const{L,o}=avisos();const n=L.filter(x=>x[4]&&!o.visto.includes(x[0])).length;dot.textContent=n;dot.hidden=!n}
  function abrir(){const{L,o}=avisos();
    const items=L.map(([id,ic,tx,href])=>{
      const r=h("div","nit");const i=h("span","ni");i.textContent=ic;
      const s=h(href?"a":"span","nx");s.textContent=tx;if(href)s.href=href;
      const q=h("button","nq");q.type="button";q.textContent="×";q.setAttribute("aria-label",T("n.cerrar"));
      q.onclick=ev=>{ev.stopPropagation();const p=rdA();p.quitado.push(id);wrA(p);abrir();badge()};
      r.append(i,s,q);return r});
    const vacio=h("p","nv");vacio.textContent=T("avisos.vacio");
    const borrar=h("button","nb2");borrar.type="button";borrar.textContent=T("n.borrar");
    borrar.onclick=ev=>{ev.stopPropagation();const p=rdA();p.quitado=L.map(x=>x[0]).concat(p.quitado);wrA(p);abrir();badge()};
    panel.replaceChildren(h("b","nt",T("avisos")),...(items.length?items:[vacio]),...(items.length?[borrar]:[]));
    o.visto=L.map(x=>x[0]);wrA(o);badge();
    panel.hidden=false;bell.setAttribute("aria-expanded","true")}
  function cerrar(){panel.hidden=true;bell.setAttribute("aria-expanded","false")}
  bell.onclick=e=>{e.stopPropagation();panel.hidden?abrir():cerrar()};
  document.addEventListener("click",e=>{if(!panel.hidden&&!panel.contains(e.target))cerrar()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")cerrar()});
  hrow.append(panel);badge();window.addEventListener("pageshow",badge);

  /* volver al listado de actividades del grupo: usa el historial si se vino desde ese listado, y si no abre el grupo */
  const DESDE=(()=>{try{const v=sessionStorage.getItem("eg-desde");sessionStorage.removeItem("eg-desde");return v}catch(e){return null}})();
  window.alGrupo=function(g){
    if(DESDE===g&&history.length>1){let gone=false;addEventListener("pagehide",()=>{gone=true},{once:true});history.back();setTimeout(()=>{if(!gone)location.replace("menu.html#"+g)},800)}
    else location.replace("menu.html#"+g)};
  /* atrás y adelante: primero responde la pantalla (actividad -> inicio de la sección), después el historial */
  const ref=document.referrer.split(/[?#]/)[0];
  const desdeLogin=!ref||ref===base||/\/index\.html$/.test(ref);
  function atras(){
    try{if(window.atras&&window.atras()===true){scrollTo(0,0);return}}catch(e){}
    if(ref.startsWith(base)&&!desdeLogin)history.back();
    else if(here!=="menu.html")location.href="menu.html"}
  function adelante(){
    const f=window.adelante;
    if(typeof f==="function"){window.adelante=null;try{f();scrollTo(0,0)}catch(e){}return}
    history.forward()}
  const nav=h("nav","bnav");nav.setAttribute("aria-label","Navegación");
  const row=h("div","nrow");
  const link=(href,ic,k)=>{const a=h("a","nb",'<span class="i" aria-hidden="true">'+ic+'</span><span class="t">'+T(k)+"</span>");a.href=href;
    if(href===here||(href==="menu.html"&&here!=="cuenta.html"&&here!=="translate.html"&&here!=="progreso.html"))a.setAttribute("aria-current","page");return a};
  const btn=(ic,k,fn)=>{const b=h("button","nb",'<span class="i" aria-hidden="true">'+ic+'</span><span class="t">'+T(k)+"</span>");b.type="button";b.onclick=fn;return b};
  row.append(link("menu.html",SV.home,"nav.inicio"),btn(SV.back,"nav.atras",atras),link("translate.html",SV.tr,"nav.traducir"),link("progreso.html",SV.prog,"nav.progreso"));
  nav.append(row);
  body.prepend(head);body.append(nav);

  /* tiempo de práctica: cuenta segundos solo con la pantalla visible y con actividad en los últimos 45 s */
  (function(){
    const KT="ingles-tiempo-v1";let last=Date.now(),acc=0;
    const key=()=>{const d=new Date();return String(d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate())};
    const poke=()=>{last=Date.now()};
    ["pointerdown","keydown","touchstart","scroll","input"].forEach(e=>addEventListener(e,poke,{passive:true,capture:true}));
    function flush(){if(!acc)return;try{const o=rd(KT),k=key();o[k]=(o[k]||0)+acc;acc=0;const ks=Object.keys(o).sort();while(ks.length>60)delete o[ks.shift()];localStorage.setItem(KT,JSON.stringify(o))}catch(e){}}
    setInterval(()=>{if(document.visibilityState==="visible"&&Date.now()-last<45000){acc+=5;if(acc>=15)flush()}},5000);
    document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){flush();try{window.cuenta&&window.cuenta.push()}catch(e){}}});
    addEventListener("pagehide",flush);
  })();
})();
