/* Cabecera, franja de colores y barra inferior compartidas. Se desactiva con <body data-marco="off">. */
(function(){
  const NOMBRE="English Gym",LEMA="Un poco cada día";
  const LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lgr"><rect width="64" height="64" rx="15"/></clipPath></defs><g clip-path="url(#lgr)"><rect width="64" height="64" fill="#012169"/><path d="M0 0L64 64M64 0L0 64" stroke="#fff" stroke-width="12"/><path d="M0 0L64 64M64 0L0 64" stroke="#C8102E" stroke-width="4"/><path d="M32 0V64M0 32H64" stroke="#fff" stroke-width="20"/><path d="M32 0V64M0 32H64" stroke="#C8102E" stroke-width="11"/></g></svg>';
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
