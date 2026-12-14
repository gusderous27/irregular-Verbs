/* Cabecera, franja de colores y barra inferior compartidas. Se desactiva con <body data-marco="off">. */
(function(){
  const root=document.documentElement;
  const get=()=>{try{return localStorage.getItem("ingles-tema")}catch(e){return null}};
  const t0=get();if(t0)root.dataset.tema=t0;
  const body=document.body;if(!body||body.dataset.marco==="off")return;
  const dark=()=>root.dataset.tema==="oscuro"||(!root.dataset.tema&&matchMedia("(prefers-color-scheme: dark)").matches);
  const h=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
  const head=h("header","top",'<div class="hrow"><a class="brand" href="menu.html"><span class="iso" aria-hidden="true">EN</span><span><b>Mi práctica de inglés</b><small>Un poco cada día</small></span></a></div><div class="bars" aria-hidden="true">'+"<span></span>".repeat(8)+"</div>");
  const tb=h("button","ib");tb.type="button";
  const paint=()=>{tb.textContent=dark()?"☀️":"🌙";tb.setAttribute("aria-label",dark()?"Cambiar a tema claro":"Cambiar a tema oscuro")};
  const here=location.pathname.split("/").pop()||"index.html";
  if(here!=="menu.html"){const bk=h("button","ib","←");bk.type="button";bk.setAttribute("aria-label","Volver");bk.style.fontSize="22px";
    bk.onclick=()=>{try{if(window.atras&&window.atras()===true){scrollTo(0,0);return}}catch(e){}location.href="menu.html"};
    head.classList.add("sub");head.querySelector(".hrow").prepend(bk)}
  tb.onclick=()=>{const n=dark()?"claro":"oscuro";root.dataset.tema=n;try{localStorage.setItem("ingles-tema",n)}catch(e){}paint()};
  paint();head.querySelector(".hrow").append(tb);
  const items=[["menu.html","🏠","Inicio"],["cuenta.html","👤","Cuenta"]];
  const nav=h("nav","bnav");nav.setAttribute("aria-label","Secciones");
  const row=h("div","nrow");
  items.forEach(([href,ic,t])=>{const a=h("a","nb",'<span class="i" aria-hidden="true">'+ic+'</span><span class="t">'+t+"</span>");a.href=href;if(href===here||(href==="menu.html"&&here!=="cuenta.html"))a.setAttribute("aria-current","page");row.append(a)});
  nav.append(row);
  body.prepend(head);body.append(nav);
})();
