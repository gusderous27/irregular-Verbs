/* Cuenta, invitado y progreso sincronizado. La clave "publishable" es pública por diseño; los datos los protege RLS. */
(function(){
  const URL_SB="https://ojslewybmcayfmvuhqsc.supabase.co", KEY_SB="sb_publishable_JmENOILK3rOPz9-0IqcA1A_1or2An5-";
  const KR="ingles-racha-v1";
  const K={verbos:"verbos-familia-v1",perfect:"have-been-v1",oraciones:"oraciones-v1",prep:"prep-v1",ehs:"ehs-v1",phr:"phr-v1",lnk:"lnk-v1",ped:"ped-v1",spk:"spk-v1",dom:"dominio-v1",tiempo:"ingles-tiempo-v1",us_est:"us_est-v1",us_his:"us_his-v1",niv:"niv-v1",racha:KR}, OWNER="ingles-owner", GUEST="ingles-invitado";
  const t=(k,v)=>window.I18N?window.I18N.t(k,v):k;
  const base=location.href.split(/[?#]/)[0].replace(/[^/]*$/,"");
  const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
  const say=m=>{const s=document.getElementById("estado");if(s)s.textContent=m};
  const guest={on(){try{return localStorage.getItem(GUEST)==="1"}catch(e){return false}},set(){try{localStorage.setItem(GUEST,"1")}catch(e){}},del(){try{localStorage.removeItem(GUEST)}catch(e){}}};
  const hoy=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
  function racha(){try{const days=read(KR).days||[],h=hoy();if((read("ingles-tiempo-v1")[h]||0)<60)return;if(days[days.length-1]!==h){days.push(h);localStorage.setItem(KR,JSON.stringify({days:days.slice(-120)}))}}catch(e){}}
  let user=null, sb=null, timer=null, chain=Promise.resolve(true), done;
  const ready=new Promise(r=>done=r);
  const inicio=()=>location.replace(base+"index.html");

  window.cuenta={ready,get user(){return user},isGuest:()=>!user&&guest.on(),enterAsGuest:()=>guest.set(),
    push(){racha();if(!sb||!user)return;clearTimeout(timer);timer=setTimeout(sync,600)},
    async stats(){if(!sb||!user)return null;const{data,error}=await sb.rpc("eng_admin_stats");return error?null:data},
    async session(){if(!sb)return null;const{data}=await sb.auth.getSession();return data.session},
    async login(){if(window.__EGAPP&&window.__nsr){__nsr.openLogin("https://gusderous27.github.io/irregular-Verbs/app-login.html");return}
      if(!sb){say(t("s.errLogin"));return}
      const{error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:base+"index.html"}});
      if(error)say(t("s.errLogin"))},
    async perfil(){if(!sb||!user)return{};const{data,error}=await sb.from("eng_perfil").select("nombre,apellido,pais,foto").eq("user_id",user.id).maybeSingle();if(error)throw error;return data||{}},
    async guardarPerfil(p){const r=await sb.from("eng_perfil").upsert({user_id:user.id,nombre:p.nombre||null,apellido:p.apellido||null,pais:p.pais||null,foto:p.foto||null,actualizado:new Date().toISOString()});if(r.error)throw r.error},
    async eliminar(){if(!user)return false;
      const a=await sb.from("eng_progreso").delete().eq("user_id",user.id);if(a.error)throw a.error;
      const b=await sb.from("eng_perfil").delete().eq("user_id",user.id);if(b.error)throw b.error;
      clearTimeout(timer);user=null;await sb.auth.signOut({scope:"local"});clear();guest.del();inicio();return true},
    async logout(){if(user){if(!await sync())return;await sb.auth.signOut({scope:"local"});clear()}guest.del();inicio()}};

  if(!window.supabase){say(t("s.sinSesion"));done(null);return}
  sb=window.supabase.createClient(URL_SB,KEY_SB);
  /* en la app de Android: recibe la sesión que se inició en Chrome */
  window.__egAuth=async(a,r)=>{try{const{error}=await sb.auth.setSession({access_token:a,refresh_token:r});if(!error){guest.del();location.href="menu.html"}else say(t("s.errLogin"))}catch(e){say(t("s.errLogin"))}};

  function merge(a,b){const out={verbos:{...a.verbos},perfect:{...a.perfect},prep:{...a.prep},ehs:{...a.ehs},phr:{...a.phr},lnk:{...a.lnk},ped:{...a.ped},spk:{...a.spk},dom:{},tiempo:{...a.tiempo},oraciones:{...a.oraciones,...b.oraciones}};
    for(const[k,v]of Object.entries(b.verbos||{}))if(!out.verbos[k]||(v.t||0)>(out.verbos[k].t||0))out.verbos[k]=v;
    for(const[k,v]of Object.entries(b.perfect||{}))out.perfect[k]=Math.max(v,out.perfect[k]||0);
    for(const[k,v]of Object.entries(b.prep||{}))out.prep[k]=Math.max(v,out.prep[k]||0);
    for(const[k,v]of Object.entries(b.ehs||{}))out.ehs[k]=Math.max(v,out.ehs[k]||0);
    for(const[k,v]of Object.entries(b.phr||{}))out.phr[k]=Math.max(v,out.phr[k]||0);
    for(const[k,v]of Object.entries(b.lnk||{}))out.lnk[k]=Math.max(v,out.lnk[k]||0);
    for(const[k,v]of Object.entries(b.ped||{}))out.ped[k]=Math.max(v,out.ped[k]||0);
    for(const[k,v]of Object.entries(b.spk||{}))out.spk[k]=Math.max(v,out.spk[k]||0);
    for(const sec of new Set([...Object.keys(a.dom||{}),...Object.keys(b.dom||{})])){const o={...(a.dom||{})[sec]};for(const[k,v]of Object.entries((b.dom||{})[sec]||{}))o[k]=Math.max(v,o[k]||0);out.dom[sec]=o}
    for(const[k,v]of Object.entries(b.tiempo||{}))out.tiempo[k]=Math.max(v,out.tiempo[k]||0);
    out.racha={days:[...new Set([...(a.racha?.days||[]),...(b.racha?.days||[])])].sort((x,y)=>x-y).slice(-120)};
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
  function sync(){return chain=chain.then(doSync).then(ok=>{if(ok)say(t("s.guardado"));return ok}).catch(()=>{say(t("s.errGuardar"));return false})}
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&user)sync()});
  function clear(){try{Object.values(K).forEach(k=>localStorage.removeItem(k));localStorage.removeItem(OWNER)}catch(e){}}

  sb.auth.getSession().then(({data})=>{
    user=data.session?.user||null;
    if(user){guest.del();try{const o=localStorage.getItem(OWNER);if(o&&o!==user.id)clear();localStorage.setItem(OWNER,user.id)}catch(e){}}
    else if(!guest.on()&&document.body.dataset.guard!=="off"){inicio();return}
    done(user);if(user)sync()
  }).catch(()=>{done(null)});
})();
