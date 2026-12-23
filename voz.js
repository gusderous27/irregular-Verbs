/* Pronunciación con la voz del propio dispositivo (Web Speech API). Gratis, sin servidor; las voces dependen de cada aparato. */
(function(){
  const S=window.speechSynthesis,KV="ingles-voz",KR="ingles-vel";
  const rd=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const wr=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  let list=[];
  const load=()=>{try{list=(S.getVoices()||[]).filter(v=>/^en([-_]|$)/i.test(v.lang)).sort((a,b)=>(/en[-_]US/i.test(b.lang)-/en[-_]US/i.test(a.lang))||a.name.localeCompare(b.name))}catch(e){list=[]}document.dispatchEvent(new Event("voces"))};
  if(S){load();if(S.addEventListener)S.addEventListener("voiceschanged",load)}
  const chosen=()=>{const u=rd(KV);return list.find(v=>v.voiceURI===u)||list.find(v=>/en[-_]US/i.test(v.lang)&&/default|google|samantha|aaron|nicky|jenny|natural|premium|enhanced/i.test(v.name))||list.find(v=>/en[-_]US/i.test(v.lang))||list[0]||null};
  const rate=()=>parseFloat(rd(KR))||1;
  function say(parts,rt,done){if(!S||!list.length){if(done)done();return}
    const arr=(Array.isArray(parts)?parts:[parts]).map(p=>String(p).replace(/\//g,", ").replace(/_{3,}/g," blank ")).filter(Boolean);
    try{S.cancel();const v=chosen();arr.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang=v?v.lang:"en-US";if(v)u.voice=v;u.rate=rt||rate();if(i===arr.length-1&&done){u.onend=done;u.onerror=done}S.speak(u)})}catch(e){}}
  function btn(parts,label){const b=document.createElement("button");b.type="button";b.className="spk";b.textContent="🔊";b.setAttribute("aria-label",label||"Escuchar la pronunciación");
    const upd=()=>{b.hidden=!S||!list.length};upd();document.addEventListener("voces",upd);
    b.onclick=e=>{e.stopPropagation();say(typeof parts==="function"?parts():parts)};return b}
  window.voz={ok:()=>!!S&&list.length>0,voices:()=>list,current:()=>chosen(),setVoice:u=>wr(KV,u),rate,setRate:r=>wr(KR,String(r)),say,btn};
})();
