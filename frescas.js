/* Elige ejercicios que todavía no viste: recuerda lo último que salió y reinicia cuando se acaban. */
(function(){
  const K="vistos-v1";
  const rd=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
  const wr=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
  const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  window.fresh=function(key,pool,n,id){
    id=id||(x=>typeof x==="string"?x:JSON.stringify(x));
    const all=rd(),seen=new Set(all[key]||[]);
    const nuevos=mix(pool.filter(x=>!seen.has(id(x))));
    let pick=nuevos.slice(0,n),reinicio=false;
    if(pick.length<n){reinicio=true;const ids=new Set(pick.map(id));pick=pick.concat(mix(pool.filter(x=>!ids.has(id(x)))).slice(0,n-pick.length))}
    const base=reinicio?new Set():seen;pick.forEach(x=>base.add(id(x)));
    all[key]=[...base].slice(-400);wr(all);return mix(pick)};
})();
