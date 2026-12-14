/* Login con Google y progreso sincronizado. La clave "publishable" es pública por diseño; los datos los protege RLS. */
(function(){
  const URL_SB="https://ojslewybmcayfmvuhqsc.supabase.co", KEY_SB="sb_publishable_JmENOILK3rOPz9-0IqcA1A_1or2An5-";
  const K={verbos:"verbos-familia-v1",perfect:"have-been-v1",oraciones:"oraciones-v1",prep:"prep-v1"}, OWNER="ingles-owner";
  const box=document.getElementById("cuenta");
  const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
  const say=t=>{const s=document.getElementById("estado");if(s)s.textContent=t};
  if(!window.supabase){if(box)box.textContent="No se pudo cargar el inicio de sesión. Podés practicar igual.";return}
  const sb=window.supabase.createClient(URL_SB,KEY_SB);
  let user=null, timer=null, chain=Promise.resolve(true);

  function merge(a,b){const out={verbos:{...a.verbos},perfect:{...a.perfect},prep:{...a.prep},oraciones:{...a.oraciones,...b.oraciones}};
    for(const[k,v]of Object.entries(b.verbos||{}))if(!out.verbos[k]||(v.t||0)>(out.verbos[k].t||0))out.verbos[k]=v;
    for(const[k,v]of Object.entries(b.perfect||{}))out.perfect[k]=Math.max(v,out.perfect[k]||0);
    for(const[k,v]of Object.entries(b.prep||{}))out.prep[k]=Math.max(v,out.prep[k]||0);
    return out}
  const local=()=>Object.fromEntries(Object.entries(K).map(([n,k])=>[n,read(k)]));
  async function doSync(){
    if(!user)return false;
    const{data,error}=await sb.from("eng_progreso").select("datos").eq("user_id",user.id).maybeSingle();
    if(error)throw error;
    const all=merge(data?.datos||{},local());
    try{for(const[n,k]of Object.entries(K))localStorage.setItem(k,JSON.stringify(all[n]))}catch(e){}
    window.onSync?.();
    const up=await sb.from("eng_progreso").upsert({user_id:user.id,datos:all,actualizado:new Date().toISOString()});
    if(up.error)throw up.error;
    return true}
  const sync=()=>chain=chain.then(doSync).then(ok=>{if(ok)say("Progreso guardado.");return ok}).catch(()=>{say("No se pudo guardar en tu cuenta. Queda en este equipo.");return false});
  window.cuenta={push(){clearTimeout(timer);timer=setTimeout(sync,600)}};
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&user)sync()});

  const clear=()=>{try{Object.values(K).forEach(k=>localStorage.removeItem(k));localStorage.removeItem(OWNER)}catch(e){}};
  function button(text,fn){const b=document.createElement("button");b.textContent=text;b.onclick=fn;return b}
  function draw(){if(!box)return;
    const p=document.createElement("p"),s=document.createElement("p");s.id="estado";
    if(user){p.textContent="Hola, "+(user.user_metadata?.full_name||user.email);
      box.replaceChildren(p,button("Cerrar sesión",async()=>{if(!await sync())return;await sb.auth.signOut({scope:"local"});clear();location.reload()}),s)}
    else{p.textContent="Entrá para guardar tu progreso en cualquier dispositivo. Guardamos tu cuenta y tus avances.";
      box.replaceChildren(p,button("Entrar con Google",async()=>{const{error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});if(error)say("No se pudo iniciar sesión.")}),s)}}
  sb.auth.getSession().then(({data})=>{
    user=data.session?.user||null;
    if(user){try{const o=localStorage.getItem(OWNER);if(o&&o!==user.id)clear();localStorage.setItem(OWNER,user.id)}catch(e){}}
    draw();if(user)sync()});
})();
