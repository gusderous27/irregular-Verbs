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

  /* cabecera */
  const head=h("header","top",'<div class="hrow"><a class="brand" href="menu.html"><span class="iso" aria-hidden="true">'+LOGO+'</span><span><b>'+NOMBRE+'</b><small>'+T("slogan")+'</small></span></a></div><div class="bars" aria-hidden="true">'+"<span></span>".repeat(8)+"</div>");
  const hrow=head.querySelector(".hrow");
  const bell=h("button","ib","🔔");bell.type="button";bell.setAttribute("aria-label",T("avisos"));bell.setAttribute("aria-haspopup","true");bell.setAttribute("aria-expanded","false");
  const dot=h("span","dot");dot.hidden=true;bell.append(dot);
  const tb=h("button","ib");tb.type="button";
  const paint=()=>{tb.textContent=dark()?"☀️":"🌙";tb.setAttribute("aria-label",dark()?T("tema.claro"):T("tema.oscuro"))};
  tb.onclick=toggleTema;document.addEventListener("tema",paint);paint();
  hrow.append(bell,tb);

  /* avisos: racha, repasos y avance, calculados con lo que hay guardado en el dispositivo */
  const dia=d=>Math.round(Date.UTC(Math.floor(d/10000),Math.floor(d/100)%100-1,d%100)/864e5);
  const hoyN=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
  function estado(){
    const days=(rd("ingles-racha-v1").days||[]).map(dia),h=dia(hoyN()),set=new Set(days);
    const practicoHoy=set.has(h);let n=0,c=practicoHoy?h:h-1;while(set.has(c)){n++;c--}
    const p=rd("verbos-familia-v1"),v=Object.values(p);
    const due=v.filter(x=>x.due<=hoyN()).length,afi=v.filter(x=>x.box>=3).length;
    return{practicoHoy,racha:n,due,afi}}
  function avisos(){const e=estado(),L=[];
    if(!e.practicoHoy)L.push(["⏰",T("n.hoy"),"menu.html"]);
    if(e.racha>=2)L.push(["🔥",T("n.rachaN",{n:e.racha}),null]);
    else if(e.racha===1&&e.practicoHoy)L.push(["🔥",T("n.racha1"),null]);
    else if(e.racha>=1&&!e.practicoHoy)L.push(["🔥",T("n.rachaRiesgo",{n:e.racha}),null]);
    else L.push(["🌱",T("n.racha0"),null]);
    if(e.due>0)L.push(["🔁",e.due===1?T("n.repasar1"):T("n.repasarN",{n:e.due}),"verbos.html"]);
    else if(e.afi>0)L.push(["✅",T("n.alDia"),null]);
    if(e.afi>0)L.push(["🏅",T("n.afianzados",{n:e.afi,p:Math.round(e.afi/76*100)}),null]);
    return{L,n:(e.practicoHoy?0:1)+(e.due>0?1:0)}}
  const panel=h("div","npanel");panel.hidden=true;panel.setAttribute("role","region");panel.setAttribute("aria-label",T("avisos"));
  function badge(){const n=avisos().n;dot.textContent=n;dot.hidden=!n}
  function abrir(){const{L}=avisos();panel.replaceChildren(h("b","nt",T("avisos")),...L.map(([ic,tx,href])=>{
      const r=h(href?"a":"div","nit");const i=h("span","ni");i.textContent=ic;const s=h("span","nx");s.textContent=tx;r.append(i,s);if(href)r.href=href;return r}));
    panel.hidden=false;bell.setAttribute("aria-expanded","true")}
  function cerrar(){panel.hidden=true;bell.setAttribute("aria-expanded","false")}
  bell.onclick=e=>{e.stopPropagation();panel.hidden?abrir():cerrar()};
  document.addEventListener("click",e=>{if(!panel.hidden&&!panel.contains(e.target))cerrar()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")cerrar()});
  head.append(panel);badge();window.addEventListener("pageshow",badge);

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
    if(href===here||(href==="menu.html"&&here!=="cuenta.html"))a.setAttribute("aria-current","page");return a};
  const btn=(ic,k,fn)=>{const b=h("button","nb",'<span class="i" aria-hidden="true">'+ic+'</span><span class="t">'+T(k)+"</span>");b.type="button";b.onclick=fn;return b};
  row.append(link("menu.html","🏠","nav.inicio"),btn("←","nav.atras",atras),btn("→","nav.adelante",adelante),link("cuenta.html","👤","nav.cuenta"));
  nav.append(row);
  body.prepend(head);body.append(nav);
})();
