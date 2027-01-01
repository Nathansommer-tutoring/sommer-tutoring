{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Links shared from the old one-page site
const old={'#math':'/math','#try':'/math#try','#about':'/about','#how':'/how','#price':'/price','#policies':'/good-to-know','#contact':'/contact'}[location.hash];
if(old&&($('g')||location.hash==='#policies'))location.replace(old);

const menu=$('menu');menu.querySelector('nav').addEventListener('click',()=>menu.open=false);addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))menu.open=false});

if($('g')){
// Hero graph: plays by itself, morphing from one function to the next.
const svg=$('g'),NS='http://www.w3.org/2000/svg',h1=document.querySelector('h1');
const el=(n,c)=>{const e=document.createElementNS(NS,n);e.setAttribute('class',c);svg.append(e);return e};
const grid=el('path','grid'),ax=el('path','ax'),cv=el('path','cv');
// [name, equation, y(x), first x if the graph has a starting point]
const F=[
 ['Line','y = x + 1',x=>x+1],
 ['Line','y = −½x + 2',x=>-x/2+2],
 ['Parabola','y = x² − 2',x=>x*x-2],
 ['Parabola','y = −½x² + 3',x=>-x*x/2+3],
 ['Square root','y = √(x + 3)',x=>Math.sqrt(x+3),-3],
 ['Square root','y = 2√x − 1',x=>2*Math.sqrt(x)-1,0],
 ['Logarithm','y = log₂ x',x=>Math.log2(x),.04],
 ['Exponential','y = 2ˣ − 2',x=>2**x-2],
 ['Absolute value','y = |x| − 2',x=>Math.abs(x)-2],
 ['Cubic','y = x³ − 3x',x=>x**3-3*x],
 ['Sine wave','y = 2 sin x',x=>2*Math.sin(x)],
 ['Circle','x² + y² = 9',null]];
const N=240,LOW=-4.2,TOP=5.2;let U=44,W=0,H=0,ox=0,oy=0,shapes=[],now=2,from=null,start=0,seen=true;
// Points evenly spaced along each graph, so any shape can turn into any other.
function trace([,,f,first]){
  const p=[];
  if(!f)for(let i=0;i<=720;i++){const t=Math.PI-i*Math.PI/360;p.push([3*Math.cos(t),3*Math.sin(t)])}
  else{const a=Math.max(-ox/U-.5,first??-99),b=(W-ox)/U+.5;for(let i=0;i<=3000;i++){const x=a+(b-a)*(i/3000)**(first===undefined?1:2),y=f(x);if(y>=LOW&&y<=TOP)p.push([x,y])}}
  const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  const out=[];for(let i=0,k=0;i<=N;i++){const want=d.at(-1)*i/N;while(k<d.length-1&&d[k]<want)k++;out.push(p[k])}return out}
function draw(p){cv.setAttribute('d',p.map(([x,y],i)=>(i?'L':'M')+(ox+x*U).toFixed(1)+' '+(oy-y*U).toFixed(1)).join(''));}
function label(){const [n,e]=F[now];for(const [id,t] of[['eq',e],['say',n]]){const x=$(id);x.textContent=t;x.classList.remove('in');void x.offsetWidth;x.classList.add('in')}}
const HOLD=2100,MORPH=1100;let shown=shapes[0];
let held=false,frame=0;
function play(t){
  if(held)return;
  if(!start)start=t;const e=t-start;
  if(from){const k=Math.min(1,e/MORPH),z=k<.5?4*k**3:1-(-2*k+2)**3/2,to=shapes[now];shown=from.map((p,i)=>[p[0]+(to[i][0]-p[0])*z,p[1]+(to[i][1]-p[1])*z]);if(k===1){from=null;start=t}}
  else{shown=shapes[now];if(e>HOLD){from=shown;now=(now+1)%F.length;start=t;label()}}
  draw(shown);if(seen)frame=requestAnimationFrame(play)}
// Size the headline so it still fits at its widest.
const fit=()=>{if(!h1.clientWidth)return;const wd=h1.style.getPropertyValue('--wd');h1.style.transition='none';h1.style.fontSize='100px';h1.style.setProperty('--wd','125%');
  const m=document.createRange();m.selectNodeContents(h1);const need=m.getBoundingClientRect().width;h1.style.fontSize=Math.min(170,100*h1.clientWidth/need*.99)+'px';
  h1.style.setProperty('--wd',wd||'62%');void h1.offsetWidth;h1.style.transition=''};
document.fonts.ready.then(fit);addEventListener('resize',fit);setTimeout(()=>h1.style.setProperty('--wd','125%'),900);
const size=new ResizeObserver(()=>{if(!svg.clientWidth)return;W=svg.clientWidth;H=svg.clientHeight;U=Math.min(H/7.4,W/7.6);ox=Math.round(W/2);oy=Math.round(H*.56);
  let d='';for(let x=ox%U;x<=W;x+=U)d+=`M${x} 0V${H}`;for(let y=oy%U;y<=H;y+=U)d+=`M0 ${y}H${W}`;
  grid.setAttribute('d',d);ax.setAttribute('d',`M0 ${oy}H${W}M${ox} 0V${H}`);shapes=F.map(trace);from=null;draw(shapes[now])});size.observe(svg);
label();
if(!calm){const eye=new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was&&!held&&shapes.length){start=0;from=null;frame=requestAnimationFrame(play)}});seen=false;eye.observe(svg);
  $('hold').hidden=false;$('hold').onclick=()=>{held=!held;cancelAnimationFrame(frame);start=0;from=null;draw(shapes[now]);$('hold').textContent=held?'Play graph':'Pause graph';if(!held&&seen)frame=requestAnimationFrame(play)}}
}

if($('lines')){
// Step-by-step problem
const S=[
 {q:'What would you do first?',o:[['Add 3 to both sides','The 3 is still inside the bracket. What’s outside, holding it in?'],['Divide both sides by 2',1],['Subtract 2 from both sides','The 2 is multiplying the bracket, so subtracting won’t undo it. What’s the opposite of times 2?']],n:'x − 3 = 5'},
 {q:'Good. The 2 is gone. What’s next?',o:[['Subtract 3 from both sides','That would leave x − 6. You want the opposite of minus 3.'],['Divide both sides by 3','The 3 is being subtracted, not multiplied. How do you undo minus 3?'],['Add 3 to both sides',1]],n:'x = 8'},
 {q:'You have an answer. How do you know it’s right?',o:[['Put 8 back in for x',1],['Hope for the best','Tempting, but checking takes ten seconds. Where could the 8 go?']],n:'2(8 − 3) = 10'}];
let at=0;
function ask(){const s=S[at],o=$('opts');o.replaceChildren();
  if(!s){$('ask').textContent='2 times 5 is 10, so it works. You’re unstuck.';const b=document.createElement('button');b.className='go';b.textContent='Do it again';b.onclick=()=>{at=0;$('lines').innerHTML='<li>2(x − 3) = 10</li>';ask();$('opts').firstChild.focus({preventScroll:true})};o.append(b);return}
  $('ask').textContent=s.q;
  for(const [t,r] of s.o){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{
    if(r===1){const l=document.createElement('li');l.textContent=s.n;$('lines').append(l);at++;ask();$('opts').firstChild.focus({preventScroll:true})}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('ask').textContent=r}};o.append(b)}}
ask();
}

if($('tabs')){
// Courses
const D='var(--ink)',G='var(--pop)',O='var(--extra)',V='var(--hero)',R=(x,y,w,h,f,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,T=(x,y,t,a='middle',f=D)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${f}">${t}</text>`;
const C=[
 ['6th grade','3 notebooks cost $6. How much do 5 cost?','$10','One costs $2, so five cost $10.',[0,1,2,3,4].map(i=>R(10+i*78,40,64,100,i<3?O:G)+T(42+i*78,98,i<3?'$2':'?')).join('')],
 ['7th grade','A $40 jacket is 25% off. What do you pay?','$30','25% of 40 is 10, and 40 − 10 is 30.',[0,1,2,3].map(i=>R(10+i*97,50,88,88,i<3?G:V)+T(54+i*97,100,i<3?'$10':'25% off')).join('')],
 ['8th grade','What’s the slope of the line through (1, 2) and (3, 8)?','3','Up 6, across 2. 6 ÷ 2 is 3.',`<path d="M170 172H222V16" fill="none" stroke="${O}" stroke-width="6"/><path d="M160 198L232 -14" stroke="${D}" stroke-width="7" stroke-linecap="round"/><circle cx="170" cy="172" r="10" fill="${G}" stroke="${D}" stroke-width="4"/><circle cx="222" cy="16" r="10" fill="${G}" stroke="${D}" stroke-width="4"/>${T(196,196,'2')}${T(236,102,'6','start')}${T(152,166,'(1, 2)','end')}${T(242,14,'(3, 8)','start')}`],
 ['Algebra 1','Solve 3x + 4 = 19.','x = 5','Take away 4 to get 3x = 15, then divide by 3.',[0,1,2].map(i=>R(8+i*100,30,96,70,G)+T(56+i*100,71,'x')).join('')+R(308,30,76,70,O)+T(346,71,'4')+R(8,108,376,70,V)+T(196,149,'19')],
 ['Geometry','A right triangle has legs 6 and 8. How long is the longest side?','10','36 + 64 is 100, and the square root of 100 is 10.',`<path d="M100 180H300L100 30Z" fill="${G}"/><path d="M100 160h20v20" fill="none" stroke="${D}" stroke-width="4"/>${T(200,202,'8')}${T(84,110,'6')}${T(214,92,'?','start')}`],
 ['Algebra 2','Solve 2ˣ = 32.','x = 5','2, 4, 8, 16, 32. That’s five 2s multiplied together.',[2,4,8,16,32].map((n,i)=>R(10+i*78,180-n*5,64,n*5,i<4?G:O)+T(42+i*78,202,n)).join('')]];
let sel=2;
function show(i,focus){sel=i;[...$('tabs').children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});if(focus)$('tabs').children[i].focus({preventScroll:true});
  const [n,q,a,w,s]=C[i];$('card').setAttribute('aria-labelledby','t'+i);$('card').innerHTML=`<h3>${q}</h3><svg viewBox="0 -20 396 230" aria-hidden="true"><g class="in">${s}</g></svg><div id="ans"><button class="btn" id="rev">Show the answer</button></div>`;
  $('card').querySelectorAll('.in>*').forEach((e,j)=>e.style.animationDelay=j*35+'ms');
  $('rev').onclick=()=>{$('ans').innerHTML=`<strong tabindex="-1">${a}</strong><span>${w}</span>`;$('ans').firstChild.focus({preventScroll:true})}}
C.forEach((c,i)=>{const b=document.createElement('button');b.id='t'+i;b.role='tab';b.setAttribute('role','tab');b.setAttribute('aria-controls','card');b.textContent=c[0];b.onclick=()=>show(i);$('tabs').append(b)});
$('tabs').addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show((sel+d+C.length)%C.length,true)}});
show(sel);
}

if($('place')){
// Where we meet
const P={inp:['Fowlerville','Webberville','Williamston','Okemos','Stockbridge','Howell','Brighton'],onl:['Online,','from','anywhere.']};
const where=k=>{$('sw').classList.toggle('on',k==='onl');for(const i of['inp','onl'])$(i).setAttribute('aria-pressed',i===k);$('spot').textContent=spot[k];$('place').innerHTML=P[k].map((t,i)=>`<span style="--i:${i}">${t}</span>`).join(' ')};
const spot={inp:'In Fowlerville, we can meet at Biggby or the library. In another town, suggest a spot when you book.',onl:'We meet on Zoom. You choose it when you book.'};
$('inp').onclick=()=>where('inp');$('onl').onclick=()=>where('onl');where('inp');
}

if($('word')){
// Springy word: each letter is a spring that tugs its neighbours.
const L=[...'unstuck'].map(c=>{const e=document.createElement('span');e.textContent=c;$('word').append(e);return {e,y:0,v:0}});let sp=0;
function spring(){let live=false;L.forEach((l,i)=>{const n=((L[i-1]?.y??0)+(L[i+1]?.y??0))/2;l.v+=(-l.y*.09+(n-l.y)*.07);l.v*=.93});
  L.forEach((l,i)=>{l.y=Math.max(-.6,Math.min(1.1,l.y+l.v));if(Math.abs(l.y)+Math.abs(l.v)>.003)live=true;else l.y=l.v=0;l.e.style.transform=`scale(${(1-l.y*.22).toFixed(3)},${(1+l.y).toFixed(3)}) rotate(${(l.v*(i%2?14:-14)).toFixed(2)}deg)`});sp=live?requestAnimationFrame(spring):0}
const poke=(i,f)=>{if(calm||!L[i])return;L[i].v+=f;if(!sp)sp=requestAnimationFrame(spring)};
const at2=e=>L.findIndex(l=>l.e===e.target.closest?.('#word span'));let on=-1;
$('word').addEventListener('pointermove',e=>{const i=at2(e);if(i!==on){on=i;poke(i,.13)}});$('word').addEventListener('pointerleave',()=>on=-1);$('word').addEventListener('pointerdown',e=>poke(at2(e),-.24));
}

if($('copy')){
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('sommer.tutoring@gmail.com');$('copy').textContent=$('copied').textContent='Copied'}catch{$('copy').textContent='Select the address to copy it'}setTimeout(()=>{$('copy').textContent='Copy email';$('copied').textContent=''},2200)};
}

const amt=document.querySelector('.amt');
if(amt&&!calm)amt.animate([{fontStretch:'62%'},{fontStretch:'100%'}],{duration:800,easing:'cubic-bezier(.2,.9,.25,1)'});
}
