(async()=>{
const q=new URLSearchParams(location.search);const n=parseInt(q.get('ch')||'1',10);
const s=await (await fetch('/series.json')).json();const ch=s.chapters.find(c=>c.n===n);
const root=document.getElementById('canvas');const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if(!ch||ch.status!=='published'){root.innerHTML='<div class="end"><div class="k">Chapter '+n+'</div><h1>Coming soon</h1><div class="nav"><a href="/">Back to series</a></div></div>';root.removeAttribute('aria-busy');return;}
const data=await (await fetch('/'+ch.panels)).json();
document.title='Ch. '+n+' '+ch.title+' · '+s.title;document.getElementById('chlabel').textContent='Ch. '+n+' · '+ch.title;
const U='var(--u)';const parts=['<div class="chhead"><div class="k">Chapter '+n+'</div><h1>'+esc(ch.title)+'</h1></div>'];
const tail={left:'t-right',right:'t-left',above:'t-down',below:'t-up'};
const bubble=(l,dir)=>{const cls=l.type==='speech'?'speech '+(tail[dir]||''):l.type;const who=l.speaker?'<span class="sr">'+esc(l.speaker)+(l.type==='thought'?' thinks':l.type==='whisper'?' whispers':' says')+': </span>':l.type==='narration'?'<span class="sr">Narration: </span>':'';
return '<div class="l '+cls+'"'+(l.speakerId?' data-speaker="'+l.speakerId+'"':'')+'>'+who+esc(l.text)+'</div>';};
for(const p of data.panels){
 const free=100-p.displayWidth;const lsp=p.align==='left'?0:p.align==='right'?free:free/2;const rsp=free-lsp;
 const above=[],below=[],left=[],right=[],over=[];
 for(const l of p.lettering){
  if(l.type==='sfx'||l.anchor==='overlay'){over.push(l);continue}
  if(l.anchor==='left'){(lsp>=22?left:above).push(l);continue}
  if(l.anchor==='right'){(rsp>=22?right:below).push(l);continue}
  (l.anchor==='above'?above:below).push(l);
 }
 const alt=esc(p.purpose+'. '+p.prompt.split('. ').slice(0,2).join('. '));
 let h='<section class="pb" id="'+p.id+'" style="padding-top:calc('+U+'*'+p.spacingBefore+');padding-bottom:calc('+U+'*'+p.spacingAfter+')">';
 if(above.length)h+='<div class="lrow above '+p.align+'">'+above.map(l=>bubble(l,'above')).join('')+'</div>';
 h+='<div class="prow '+p.align+'">';
 if(left.length)h+='<div class="side" style="left:1.5%;width:'+(lsp-3)+'%">'+left.map(l=>bubble(l,'left')).join('')+'</div>';
 h+='<figure class="panel '+(p.borderless?'borderless':'framed')+'" style="width:'+p.displayWidth+'%"><img src="/'+p.art+'" alt="'+alt+'" width="'+p.pixelSize[0]+'" height="'+p.pixelSize[1]+'" loading="'+(p.order<=2?'eager':'lazy')+'" decoding="async">';
 h+=over.map(l=>'<div class="l sfx" aria-hidden="true" style="left:'+(l.x??50)+'%;top:'+(l.y??50)+'%">'+esc(l.text)+'</div>').join('')+'</figure>';
 if(right.length)h+='<div class="side" style="right:1.5%;width:'+(rsp-3)+'%">'+right.map(l=>bubble(l,'right')).join('')+'</div>';
 h+='</div>';
 if(below.length)h+='<div class="lrow below '+p.align+'">'+below.map(l=>bubble(l,'below')).join('')+'</div>';
 parts.push(h+'</section>');
}
const prev=s.chapters.find(c=>c.n===n-1),next=s.chapters.find(c=>c.n===n+1);
const link=(c,lab)=>!c?'':c.status==='published'?'<a href="/read?ch='+c.n+'">'+lab+'</a>':'<span>'+lab.replace(/[←→]/g,'').trim()+': coming soon</span>';
parts.push('<div class="end"><div class="k">End of Chapter '+n+'</div><h1 class="serif" style="font-weight:400;font-style:italic">'+esc(ch.title)+'</h1><div class="nav">'+link(prev,'← Chapter '+(n-1))+'<a href="/">Chapter list</a>'+link(next,'Chapter '+(n+1)+' →')+'</div></div>');
root.innerHTML=parts.join('');root.removeAttribute('aria-busy');
if(next&&next.status==='published'){const a=document.getElementById('nextTop');a.href='/read?ch='+next.n;a.hidden=false}
const bar=document.getElementById('progress'),top=document.getElementById('topbar');let last=0,saveT;
const prog=JSON.parse(localStorage.getItem('tqh-progress')||'{}');
if(q.get('resume')&&prog.ch===n)requestAnimationFrame(()=>scrollTo(0,prog.pct*(document.documentElement.scrollHeight-innerHeight)));
const onScroll=()=>{const d=document.documentElement;const pct=Math.min(1,Math.max(0,scrollY/((d.scrollHeight-innerHeight)||1)));bar.style.width=(pct*100)+'%';bar.setAttribute('aria-valuenow',Math.round(pct*100));
 top.classList.toggle('hide',scrollY>last&&scrollY>120);last=scrollY;clearTimeout(saveT);saveT=setTimeout(()=>localStorage.setItem('tqh-progress',JSON.stringify({ch:n,pct})),300)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
})();