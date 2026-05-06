
/* ===== LOADER ===== */
window.addEventListener('load',()=>{setTimeout(()=>{document.getElementById('loader').classList.add('done')},2000)});

/* ===== CURSOR ===== */
const dot=document.getElementById('cursorDot'),ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx-3+'px';dot.style.top=my-3+'px'});
(function animRing(){rx+=(mx-rx)*.15;ry+=(my-ry)*.15;ring.style.left=rx-18+'px';ring.style.top=ry-18+'px';requestAnimationFrame(animRing)})();
document.querySelectorAll('a,button,.btn,.project-card,.skill-card,.timeline-card,.contact-card,.chip').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'))});

/* ===== PARTICLES ===== */
(function(){
const c=document.getElementById('particles'),ctx=c.getContext('2d');
let w,h,pts=[];
function resize(){w=c.width=window.innerWidth;h=c.height=window.innerHeight}
resize();window.addEventListener('resize',resize);
const N=60;
for(let i=0;i<N;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*3+2});
function draw(){
  ctx.clearRect(0,0,w,h);
  const isLight=document.body.classList.contains('light');
  for(let i=0;i<N;i++){
    let p=pts[i];
    // attract toward cursor
    const mdx=mx-p.x,mdy=my-p.y,md=Math.sqrt(mdx*mdx+mdy*mdy);
    if(md<220&&md>0){const f=.09*(1-md/220);p.vx+=mdx/md*f;p.vy+=mdy/md*f}
    // damping so they don't fly away
    p.vx*=.98;p.vy*=.98;
    // keep a gentle drift when far from cursor
    if(Math.abs(p.vx)<.08)p.vx+=(Math.random()-.5)*.06;
    if(Math.abs(p.vy)<.08)p.vy+=(Math.random()-.5)*.06;
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=isLight?'rgba(196,90,26,.75)':'rgba(196,90,26,.6)';ctx.fill();
    for(let j=i+1;j<N;j++){
      let q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<140){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
      ctx.strokeStyle=isLight?'rgba(196,90,26,'+(1-d/140)*.25+')':'rgba(214,168,79,'+(1-d/140)*.12+')';
      ctx.lineWidth=.5;ctx.stroke()}
    }
  }
  requestAnimationFrame(draw)
}
draw()})();

/* ===== NAVBAR ===== */
let lastScroll=0;
window.addEventListener('scroll',()=>{const st=window.scrollY;document.getElementById('navbar').classList.toggle('hidden',st>lastScroll&&st>80);lastScroll=st});
function toggleNav(){document.getElementById('navToggle').classList.toggle('open');document.getElementById('navLinks').classList.toggle('open')}
function closeNav(){document.getElementById('navToggle').classList.remove('open');document.getElementById('navLinks').classList.remove('open')}

/* ===== TYPING ANIMATION ===== */
(function(){
  const el=document.getElementById('typedName');
  const cursor=document.getElementById('typeCursor');
  const text='Ayush Jaiswal';
  let i=0;
  setTimeout(function type(){
    if(i<text.length){el.textContent+=text[i++];setTimeout(type,150)}
    else{setTimeout(()=>cursor.classList.add('hidden'),1500)}
  },2300);
})();

/* ===== THEME TOGGLE ===== */
(function(){
  const btn=document.getElementById('themeToggle');
  if(localStorage.getItem('theme')==='light') document.body.classList.add('light');
  btn.addEventListener('click',()=>{
    document.body.classList.toggle('light');
    localStorage.setItem('theme',document.body.classList.contains('light')?'light':'dark');
  });
})();

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar=document.getElementById('scrollProgress');
window.addEventListener('scroll',()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  progressBar.style.width=(window.scrollY/h*100)+'%';
},{ passive:true });

/* ===== CURSOR / TOUCH GLOW ===== */
const glowEl=document.getElementById('cursorGlow');
let glowVisible=false;
function moveGlow(x,y){glowEl.style.left=x+'px';glowEl.style.top=y+'px';if(!glowVisible){glowEl.style.opacity='1';glowVisible=true}}
document.addEventListener('mousemove',e=>moveGlow(e.clientX,e.clientY));
document.addEventListener('touchmove',e=>{const t=e.touches[0];moveGlow(t.clientX,t.clientY);mx=t.clientX;my=t.clientY},{passive:true});
document.addEventListener('touchstart',e=>{const t=e.touches[0];mx=t.clientX;my=t.clientY},{passive:true});

/* ===== TAP RIPPLE ===== */
function spawnRipple(x,y,el){
  const r=el.getBoundingClientRect();
  const size=Math.max(r.width,r.height);
  const span=document.createElement('span');
  span.className='ripple';
  span.style.cssText=`width:${size}px;height:${size}px;left:${x-r.left-size/2}px;top:${y-r.top-size/2}px`;
  el.classList.add('ripple-wrap');
  el.appendChild(span);
  span.addEventListener('animationend',()=>span.remove());
}
document.querySelectorAll('.skill-card,.project-card,.cert-card,.contact-card,.cv-btn,.social-icon-btn,.paper-btn,.edu-card,.timeline-card').forEach(el=>{
  el.addEventListener('touchstart',e=>{const t=e.touches[0];spawnRipple(t.clientX,t.clientY,el)},{passive:true});
  el.addEventListener('click',e=>spawnRipple(e.clientX,e.clientY,el));
});

/* ===== STAT COUNTER ===== */
const countObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el=e.target,target=+el.dataset.count,suffix=el.dataset.suffix||'';
    let cur=0;const step=Math.max(1,Math.ceil(target/30));
    const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur+suffix;if(cur>=target)clearInterval(t)},50);
    countObs.unobserve(el);
  });
},{threshold:.6});
document.querySelectorAll('.stat-num[data-count]').forEach(el=>countObs.observe(el));

/* ===== 3D CARD TILT ===== */
document.querySelectorAll('.hero-card,.skill-card,.project-card,.timeline-card,.edu-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateZ(6px)`;
  });
  card.addEventListener('mouseleave',()=>{card.style.transform='perspective(700px) rotateY(0deg) rotateX(0deg) translateZ(0px)'});
});

/* ===== MAGNETIC SOCIAL BUTTONS ===== */
document.querySelectorAll('.social-icon-btn,.cv-btn').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)*.3;
    const y=(e.clientY-r.top-r.height/2)*.3;
    btn.style.transform=`translate(${x}px,${y}px)`;
  });
  btn.addEventListener('mouseleave',()=>{btn.style.transform=''});
});

/* ===== ACTIVE NAV ===== */
const allSections=document.querySelectorAll('section[id]');
const allNavLinks=document.querySelectorAll('.nav-links a');
const activeObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      allNavLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));
    }
  });
},{threshold:.35,rootMargin:'-70px 0px -40% 0px'});
allSections.forEach(s=>activeObs.observe(s));

/* ===== REVEAL + SKILL BARS ===== */
const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');e.target.querySelectorAll('.skill-bar').forEach(b=>b.classList.add('animate'))}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
document.querySelectorAll('.section-title').forEach(el=>obs.observe(el));
