(async()=>{
const s=await (await fetch('/series.json')).json();const el=document.getElementById('home');
const prog=JSON.parse(localStorage.getItem('tqh-progress')||'{}');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cont=prog.ch&&prog.pct>0.02&&prog.pct<0.98;
let h='<div class="hero"><img src="/'+s.cover+'" alt="Series cover: Yeon in the washing house, her scarred hand on a white shroud, a young man\'s face reflected in the water basin, Old Bong watching from the shadows." width="768" height="1024" fetchpriority="high"></div>';
h+='<div class="hero-text"><div class="studio">'+esc(s.studio)+' Original</div><h1>'+esc(s.title)+'</h1><p class="ko">'+esc(s.korean)+'</p>';
h+='<div class="tags">'+s.genres.map(g=>'<span>'+esc(g)+'</span>').join('')+'</div>';
h+='<p class="tagline serif">'+esc(s.tagline)+'</p><div class="syn">'+s.synopsis.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div>';
h+='<a class="cta" href="/read?ch=1">Read Chapter 1</a>'+(cont?'<a class="cta alt" href="/read?ch='+prog.ch+'&resume=1">Continue ('+Math.round(prog.pct*100)+'%)</a>':'')+'</div>';
h+='<section class="block"><h2>Cast</h2><div class="cast">'+s.characters.map(c=>'<figure><img loading="lazy" decoding="async" src="/'+c.img+'" alt="'+esc(c.name+', '+c.role)+'"><figcaption>'+esc(c.name)+'<small>'+esc(c.role)+'</small></figcaption></figure>').join('')+'</div></section>';
h+='<section class="block"><h2>Chapters</h2><ul class="chapters">'+s.chapters.map(c=>c.status==='published'?'<li><a href="/read?ch='+c.n+'"><span class="n">'+String(c.n).padStart(2,'0')+'</span><span class="t">'+esc(c.title)+'</span><span class="badge">Read</span></a></li>':'<li><div class="soon"><span class="n">'+String(c.n).padStart(2,'0')+'</span><span class="t">'+esc(c.title)+'</span><span class="badge">Coming soon</span></div></li>').join('')+'</ul></section>';
h+='<footer>An original series produced by the TachiAI studio. Every panel is a separate illustration, and the lettering is a live text layer.</footer>';
el.innerHTML=h;el.removeAttribute('aria-busy');})();