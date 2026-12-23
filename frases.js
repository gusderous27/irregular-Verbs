/* Revisa si una oración usa un phrasal verb (conjugado o separado) o un linker. */
(function(){
  const IRR={blow:["blew","blown"],break:["broke","broken"],bring:["brought"],burn:["burnt"],catch:["caught"],come:["came"],cut:["cut"],deal:["dealt"],fall:["fell","fallen"],find:["found"],get:["got","gotten"],give:["gave","given"],go:["went","gone"],hold:["held"],keep:["kept"],put:["put"],run:["ran"],set:["set"],shut:["shut"],sit:["sat"],stand:["stood"],take:["took","taken"],wake:["woke","woken"],wear:["wore","worn"],tie:["tied","tying"]};
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const norm=s=>" "+s.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z' ]+/g," ").replace(/\s+/g," ").trim()+" ";
  function forms(w){const f=new Set([w,w+"s",w+"es",w+"ed",w+"d",w+"ing"]),l=w[w.length-1];
    if(l==="e")f.add(w.slice(0,-1)+"ing");
    if(l==="y"){f.add(w.slice(0,-1)+"ies");f.add(w.slice(0,-1)+"ied")}
    f.add(w+l+"ed");f.add(w+l+"ing");(IRR[w]||[]).forEach(x=>f.add(x));return[...f]}
  window.usaFrase=function(text,phrase,linker){
    const t=norm(text),p=norm(phrase).trim();
    if(linker)return t.includes(" "+p+" ");
    const parts=p.split(" "),stem=parts[0],rest=parts.slice(1).join(" ");
    const re=new RegExp(" ("+forms(stem).map(esc).join("|")+")((?: [a-z']+){0,3}?) "+esc(rest)+" ");
    return re.test(t)};
})();
