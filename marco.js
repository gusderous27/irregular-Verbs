/* Cabecera, franja de colores y barra inferior compartidas. Se desactiva con <body data-marco="off">. */
(function(){
  const NOMBRE="English Gym",LEMA="Un poco cada día";
  const LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lgr"><rect width="64" height="64" rx="15"/></clipPath><clipPath id="lgu"><polygon points="0,0 64,0 0,64"/></clipPath><clipPath id="lgs"><polygon points="64,0 64,64 0,64"/></clipPath></defs><g clip-path="url(#lgr)"><g clip-path="url(#lgu)"><rect width="64" height="64" fill="#012169"/><path d="M0 0L64 64M64 0L0 64" stroke="#fff" stroke-width="11"/><path d="M0 0L64 64M64 0L0 64" stroke="#C8102E" stroke-width="4"/><path d="M32 0V64M0 32H64" stroke="#fff" stroke-width="18"/><path d="M32 0V64M0 32H64" stroke="#C8102E" stroke-width="10"/></g><g clip-path="url(#lgs)"><rect width="64" height="64" fill="#fff"/><rect x="0" y="0.00" width="64" height="9.14" fill="#B22234"/><rect x="0" y="18.29" width="64" height="9.14" fill="#B22234"/><rect x="0" y="36.57" width="64" height="9.14" fill="#B22234"/><rect x="0" y="54.86" width="64" height="9.14" fill="#B22234"/><rect x="33" y="29" width="31" height="21" fill="#3C3B6E"/><polygon points="41.0,33.1 41.7,35.0 43.8,35.1 42.2,36.4 42.7,38.3 41.0,37.2 39.3,38.3 39.8,36.4 38.2,35.1 40.3,35.0" fill="#fff"/><polygon points="49.0,33.1 49.7,35.0 51.8,35.1 50.2,36.4 50.7,38.3 49.0,37.2 47.3,38.3 47.8,36.4 46.2,35.1 48.3,35.0" fill="#fff"/><polygon points="57.0,33.1 57.7,35.0 59.8,35.1 58.2,36.4 58.7,38.3 57.0,37.2 55.3,38.3 55.8,36.4 54.2,35.1 56.3,35.0" fill="#fff"/><polygon points="45.0,40.6 45.7,42.5 47.8,42.6 46.2,43.9 46.7,45.8 45.0,44.7 43.3,45.8 43.8,43.9 42.2,42.6 44.3,42.5" fill="#fff"/><polygon points="53.0,40.6 53.7,42.5 55.8,42.6 54.2,43.9 54.7,45.8 53.0,44.7 51.3,45.8 51.8,43.9 50.2,42.6 52.3,42.5" fill="#fff"/></g><path d="M64 0L0 64" stroke="#fff" stroke-width="2.4"/></g></svg>';
  const root=document.documentElement;
  const get=()=>{try{return localStorage.getItem("ingles-tema")}catch(e){return null}};
  const t0=get();if(t0)root.dataset.tema=t0;
  const body=document.body;if(!body||body.dataset.marco==="off")return;
  const dark=()=>root.dataset.tema==="oscuro"||(!root.dataset.tema&&matchMedia("(prefers-color-scheme: dark)").matches);
  const h=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
  const here=location.pathname.split("/").pop()||"index.html";
  const base=location.href.split(/[?#]/)[0].replace(/[^/]*$/,"");
  const head=h("header","top",'<div class="hrow"><a class="brand" href="menu.html"><span class="iso" aria-hidden="true">'+LOGO+'</span><span><b>'+NOMBRE+'</b><small>'+LEMA+'</small></span></a></div><div class="bars" aria-hidden="true">'+"<span></span>".repeat(8)+"</div>");
  const tb=h("button","ib");tb.type="button";
  const paint=()=>{tb.textContent=dark()?"☀️":"🌙";tb.setAttribute("aria-label",dark()?"Cambiar a tema claro":"Cambiar a tema oscuro")};
  tb.onclick=()=>{const n=dark()?"claro":"oscuro";root.dataset.tema=n;try{localStorage.setItem("ingles-tema",n)}catch(e){}paint()};
  paint();head.querySelector(".hrow").append(tb);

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
  const link=(href,ic,t)=>{const a=h("a","nb",'<span class="i" aria-hidden="true">'+ic+'</span><span class="t">'+t+"</span>");a.href=href;
    if(href===here||(href==="menu.html"&&here!=="cuenta.html"))a.setAttribute("aria-current","page");return a};
  const btn=(ic,t,fn)=>{const b=h("button","nb",'<span class="i" aria-hidden="true">'+ic+'</span><span class="t">'+t+"</span>");b.type="button";b.onclick=fn;return b};
  row.append(link("menu.html","🏠","Inicio"),btn("←","Atrás",atras),btn("→","Adelante",adelante),link("cuenta.html","👤","Cuenta"));
  nav.append(row);
  body.prepend(head);body.append(nav);
})();
