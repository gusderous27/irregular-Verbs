/* Cabecera (logo, avisos, tema), franja de colores y barra inferior compartidas. Se desactiva con <body data-marco="off">. */
(function(){
  const NOMBRE="English Gym";
  const LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lgr"><rect width="64" height="64" rx="15"/></clipPath></defs><g clip-path="url(#lgr)"><rect width="64" height="64" fill="#012169"/><path d="M0 0L64 64M64 0L0 64" stroke="#fff" stroke-width="12"/><path d="M0 0L64 64M64 0L0 64" stroke="#C8102E" stroke-width="4"/><path d="M32 0V64M0 32H64" stroke="#fff" stroke-width="20"/><path d="M32 0V64M0 32H64" stroke="#C8102E" stroke-width="11"/></g></svg>';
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
