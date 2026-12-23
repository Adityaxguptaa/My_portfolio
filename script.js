const R=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
theme.onclick=()=>{const d=R.dataset.theme?R.dataset.theme==='dark':mq.matches;R.dataset.theme=d?'light':'dark';draw()};
const x=net.getContext('2d');let W,H,P=[],mx=-999,my=-999;
function size(){W=net.clientWidth;H=net.clientHeight;const r=devicePixelRatio||1;net.width=W*r;net.height=H*r;x.setTransform(r,0,0,r,0,0);P=Array.from({length:Math.min(90,W/11|0)},()=>({x:Math.random()*W,y:Math.random()*H,a:Math.random()-.5,b:Math.random()-.5}));draw()}
function draw(){x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=getComputedStyle(R).getPropertyValue('--ink');
P.forEach((p,i)=>{x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
for(const q of P.slice(i+1).concat({x:mx,y:my})){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.globalAlpha=(1-d/120)*.5;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}})}
function tick(){if(scrollY<700){for(const p of P){p.x=(p.x+p.a*.5+W)%W;p.y=(p.y+p.b*.5+H)%H}draw()}requestAnimationFrame(tick)}
hero.onpointermove=e=>{const b=net.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;if(still)draw()};
hero.onpointerleave=()=>{mx=my=-999};
new ResizeObserver(size).observe(net);mq.addEventListener('change',draw);if(!still)tick();
addEventListener('scroll',()=>bar.style.width=scrollY/(R.scrollHeight-innerHeight)*100+'%',{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('hide');io.unobserve(e.target)}}));
document.querySelectorAll('.r').forEach(el=>{if(!still&&el.getBoundingClientRect().top>innerHeight){el.classList.add('hide');io.observe(el)}});
document.querySelectorAll('.card').forEach(el=>el.onpointermove=e=>{const b=el.getBoundingClientRect();el.style.setProperty('--x',e.clientX-b.left+'px');el.style.setProperty('--y',e.clientY-b.top+'px')});
