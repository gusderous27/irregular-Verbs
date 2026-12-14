/* Cuenta, invitado y progreso sincronizado. La clave "publishable" es pública por diseño; los datos los protege RLS. */
(function(){
  const URL_SB="https://ojslewybmcayfmvuhqsc.supabase.co", KEY_SB="sb_publishable_JmENOILK3rOPz9-0IqcA1A_1or2An5-";
  const K={verbos:"verbos-familia-v1",perfect:"have-been-v1",oraciones:"oraciones-v1",prep:"prep-v1"}, OWNER="ingles-owner", GUEST="ingles-invitado";
  const base=location.href.split(/[?#]/)[0].replace(/[^/]*$/,"");
  const box=document.getElementById("cuenta");
  const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
  const say=t=>{const s=document.getElementById("estado");if(s)s.textContent=t};
  const guest={on(){try{return localStorage.getItem(GUEST)==="1"}catch(e){return false}},set(){try{localStorage.setItem(GUEST,"1")}catch(e){}},del(){try{localStorage.removeItem(GUEST)}catch(e){}}};
  let user=null, sb=null, timer=null, chain=Promise.resolve(true), done;
  const ready=new Promise(r=>done=r);
  const inicio=()=>location.replace(base+"index.html");

  window.cuenta={ready,get user(){return user},isGuest:()=>!user&&guest.on(),enterAsGuest:()=>guest.set(),
    push(){if(!sb||!user)return;clearTimeout(timer);timer=setTimeout(sync,600)},
    async login(){if(!sb){say("No se pudo cargar el inicio de sesión.");return}
      const{error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:base+"index.html"}});
      if(error)say("No se pudo iniciar sesión.")},
    async perfil(){if(!sb||!user)return{};const{data,error}=await sb.from("eng_perfil").select("nombre,apellido,pais,foto").eq("user_id",user.id).maybeSingle();if(error)throw error;return data||{}},
    async guardarPerfil(p){const r=await sb.from("eng_perfil").upsert({user_id:user.id,nombre:p.nombre||null,apellido:p.apellido||null,pais:p.pais||null,foto:p.foto||null,actualizado:new Date().toISOString()});if(r.error)throw r.error},
    async eliminar(){if(!user)return false;
      const a=await sb.from("eng_progreso").delete().eq("user_id",user.id);if(a.error)throw a.error;
      const b=await sb.from("eng_perfil").delete().eq("user_id",user.id);if(b.error)throw b.error;
      clearTimeout(timer);user=null;await sb.auth.signOut({scope:"local"});clear();guest.del();inicio();return true},
    async logout(){if(user){if(!await sync())return;await sb.auth.signOut({scope:"local"});clear()}guest.del();inicio()}};

  if(!window.supabase){if(box)box.textContent="No se pudo cargar el inicio de sesión. Podés practicar igual.";done(null);return}
  sb=window.supabase.createClient(URL_SB,KEY_SB);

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
  function sync(){return chain=chain.then(doSync).then(ok=>{if(ok)say("Progreso guardado.");return ok}).catch(()=>{say("No se pudo guardar en tu cuenta. Queda en este equipo.");return false})}
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&user)sync()});

  function clear(){try{Object.values(K).forEach(k=>localStorage.removeItem(k));localStorage.removeItem(OWNER)}catch(e){}}
  function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function draw(){if(!box)return;
    const info=el("div"),st=el("small",null,user?"":"Tu progreso se guarda solo en este dispositivo.");st.id="estado";
    const b=el("button",user?"":"btn prim",user?"Cerrar sesión":"Entrar con Google");b.type="button";
    if(user){info.append(el("b",null,"Hola, "+(user.user_metadata?.full_name||user.email)),st);b.onclick=()=>window.cuenta.logout()}
    else{info.append(el("b",null,"Modo invitado"),st);b.onclick=()=>window.cuenta.login()}
    box.className="acc";box.replaceChildren(info,b)}

  sb.auth.getSession().then(({data})=>{
    user=data.session?.user||null;
    if(user){guest.del();try{const o=localStorage.getItem(OWNER);if(o&&o!==user.id)clear();localStorage.setItem(OWNER,user.id)}catch(e){}}
    else if(!guest.on()&&document.body.dataset.guard!=="off"){inicio();return}
    draw();done(user);if(user)sync()
  }).catch(()=>{draw();done(null)});
})();
