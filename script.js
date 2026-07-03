/* =========================================================
   KUKI'S BIRTHDAY — "TWILIGHT GARDEN"
   Interactivity: countdown, clock, reveals, confetti, fireworks,
   lightbox, carousel, wishes tabs, timeline, cake, surprise.
   ========================================================= */

/* ---------- CONFIG: EDIT HERE FOR FUTURE UPDATES ---------- */
const SITE_CONFIG = {
  name: "Bharti Garg",
  nickname: "Kuki",
  birthDate: "2009-08-04", // YYYY-MM-DD
};

/* ================= PRELOADER ================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    document.body.style.overflow = 'auto';
    runHeroIntro();
  }, 1600);
});

/* ================= NAV ================= */
const nav = document.getElementById('site-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ================= CUSTOM CURSOR ================= */
const cursorGlow = document.getElementById('cursor-glow');
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});
document.querySelectorAll('a,button,.masonry-item,.wish-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorGlow.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursorGlow.classList.remove('grow'));
});

/* ================= AMBIENT LAYER: stars + floating butterflies/hearts/petals/sparkles ================= */
const ambient = document.getElementById('ambient-layer');

function makeStars(n){
  for(let i=0;i<n;i++){
    const s = document.createElement('div');
    s.className = 'star';
    s.style.left = Math.random()*100 + 'vw';
    s.style.top = Math.random()*100 + 'vh';
    s.style.animationDelay = (Math.random()*4) + 's';
    ambient.appendChild(s);
  }
}
makeStars(70);

const butterflySVG = `
<svg class="butterfly-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <g class="wing" fill="url(#bwing)">
    <path d="M12 12 C 4 2, -2 6, 4 12 C -2 18, 4 22, 12 12 Z"/>
  </g>
  <g class="wing" fill="url(#bwing2)">
    <path d="M12 12 C 20 2, 26 6, 20 12 C 26 18, 20 22, 12 12 Z"/>
  </g>
  <line x1="12" y1="8" x2="12" y2="16" stroke="#f2ca88" stroke-width="1"/>
  <defs>
    <linearGradient id="bwing" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dba876"/><stop offset="100%" stop-color="#c39bef"/>
    </linearGradient>
    <linearGradient id="bwing2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f4bfce"/><stop offset="100%" stop-color="#f2ca88"/>
    </linearGradient>
  </defs>
</svg>`;

function spawnFloaty(type){
  const el = document.createElement('div');
  el.className = 'floaty';
  if(type === 'butterfly') el.innerHTML = butterflySVG;
  else if(type === 'heart'){ el.classList.add('heart-float'); el.textContent = '❤'; }
  else if(type === 'petal'){ el.classList.add('petal-float'); }
  else if(type === 'sparkle'){ el.classList.add('sparkle-float'); }

  const startX = Math.random()*100;
  const duration = 14 + Math.random()*10;
  const drift = (Math.random()*160 - 80);
  el.style.left = startX + 'vw';
  el.style.top = '108vh';
  ambient.appendChild(el);

  const anim = el.animate([
    { transform: 'translate(0,0) rotate(0deg)', opacity: 0 },
    { transform: `translate(${drift*0.3}px,-40vh) rotate(15deg)`, opacity: 0.9, offset: 0.15 },
    { transform: `translate(${drift*0.6}px,-75vh) rotate(-10deg)`, opacity: 0.9, offset: 0.7 },
    { transform: `translate(${drift}px,-120vh) rotate(10deg)`, opacity: 0 }
  ], { duration: duration*1000, easing: 'ease-in-out' });

  anim.onfinish = () => { el.remove(); };
}

setInterval(() => spawnFloaty('butterfly'), 3200);
setInterval(() => spawnFloaty('heart'), 2600);
setInterval(() => spawnFloaty('petal'), 2200);
setInterval(() => spawnFloaty('sparkle'), 900);
for(let i=0;i<4;i++) setTimeout(()=>spawnFloaty('butterfly'), i*700);

/* ================= SCROLL REVEAL ================= */
const revealItems = document.querySelectorAll('.reveal, .masonry-item, .wish-card, .t-item');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(item => io.observe(item));

/* ================= HERO: intro timeline, countdown, age ================= */
function runHeroIntro(){
  const tl = [
    '.hero-eyebrow', '.hero-title', '.hero-nickname', '.hero-meta',
    '.hero-age-badge', '.hero-countdown', '.scroll-cue'
  ];
  tl.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if(!el) return;
    el.style.transition = 'opacity .9s ease, transform .9s ease';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300 + i*260);
  });
  launchInitialConfetti();
}

/* Age calculation */
function calcAge(birthISO){
  const b = new Date(birthISO);
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const hasHadBirthdayThisYear = (now.getMonth() > b.getMonth()) ||
    (now.getMonth() === b.getMonth() && now.getDate() >= b.getDate());
  if(!hasHadBirthdayThisYear) age -= 1;
  return age;
}
const turningNumEl = document.getElementById('turning-num');
if(turningNumEl) turningNumEl.textContent = calcAge(SITE_CONFIG.birthDate) + 1;

/* Countdown to next birthday */
function nextBirthday(birthISO){
  const b = new Date(birthISO);
  const now = new Date();
  let next = new Date(now.getFullYear(), b.getMonth(), b.getDate(), 0,0,0);
  if(next < now) next = new Date(now.getFullYear()+1, b.getMonth(), b.getDate());
  return next;
}
function updateCountdown(){
  const target = nextBirthday(SITE_CONFIG.birthDate);
  const now = new Date();
  let diff = target - now;
  if(diff <= 0){
    document.getElementById('countdown-wrap').innerHTML = '<div class="countdown-label">It is her Birthday!</div>';
    return;
  }
  const d = Math.floor(diff/(1000*60*60*24));
  const h = Math.floor((diff/(1000*60*60))%24);
  const m = Math.floor((diff/(1000*60))%60);
  const s = Math.floor((diff/1000)%60);
  document.getElementById('cd-days').textContent = String(d).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ================= LIVE CLOCK ================= */
function updateClock(){
  const now = new Date();
  const opts = { hour: '2-digit', minute:'2-digit', second:'2-digit', hour12:true };
  document.getElementById('live-clock').textContent = now.toLocaleTimeString('en-IN', opts);
  document.getElementById('live-date').textContent = now.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
}
updateClock();
setInterval(updateClock, 1000);

/* ================= TYPEWRITER ================= */
function typewriter(el, text, speed=45){
  el.textContent = '';
  el.classList.add('type-cursor');
  let i = 0;
  function step(){
    if(i <= text.length){
      el.textContent = text.slice(0,i);
      i++;
      setTimeout(step, speed);
    } else {
      el.classList.remove('type-cursor');
    }
  }
  step();
}
const twEl = document.getElementById('typewriter-line');
const twObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      typewriter(twEl, twEl.dataset.text, 42);
      twObserver.disconnect();
    }
  });
}, { threshold: 0.6 });
if(twEl) twObserver.observe(twEl);

/* ================= GALLERY: TABS + MASONRY FILTER ================= */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.masonry-item').forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.style.display = show ? '' : 'none';
    });
  });
});

/* ================= LIGHTBOX ================= */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCap = document.getElementById('lb-cap');
let lbIndex = 0;
let galleryImages = [];

function buildGalleryImagesList(){
  galleryImages = Array.from(document.querySelectorAll('.masonry-item[data-src]')).map(item => ({
    src: item.dataset.src,
    cap: item.dataset.caption || ''
  }));
}
buildGalleryImagesList();

function openLightbox(index){
  lbIndex = index;
  const item = galleryImages[lbIndex];
  if(!item) return;
  lbImg.src = item.src;
  lbCap.textContent = item.cap;
  lightbox.classList.add('open');
}
document.querySelectorAll('.masonry-item[data-src]').forEach((item, idx) => {
  item.addEventListener('click', () => openLightbox(idx));
});
document.getElementById('lb-close').addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) lightbox.classList.remove('open'); });
document.getElementById('lb-prev').addEventListener('click', () => openLightbox((lbIndex-1+galleryImages.length)%galleryImages.length));
document.getElementById('lb-next').addEventListener('click', () => openLightbox((lbIndex+1)%galleryImages.length));
window.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'Escape') lightbox.classList.remove('open');
  if(e.key === 'ArrowRight') openLightbox((lbIndex+1)%galleryImages.length);
  if(e.key === 'ArrowLeft') openLightbox((lbIndex-1+galleryImages.length)%galleryImages.length);
});

/* ================= CAROUSEL / SLIDESHOW ================= */
const track = document.getElementById('carousel-track');
const slides = Array.from(document.querySelectorAll('.carousel-slide'));
const dotsWrap = document.getElementById('carousel-dots');
let cIndex = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'c-dot' + (i===0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsWrap.appendChild(dot);
});
function goToSlide(i){
  cIndex = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${cIndex*100}%)`;
  document.querySelectorAll('.c-dot').forEach((d,idx) => d.classList.toggle('active', idx===cIndex));
}
document.getElementById('carousel-next').addEventListener('click', () => goToSlide(cIndex+1));
document.getElementById('carousel-prev').addEventListener('click', () => goToSlide(cIndex-1));
let carouselTimer = setInterval(() => goToSlide(cIndex+1), 5000);
document.querySelector('.carousel-track-wrap').addEventListener('mouseenter', () => clearInterval(carouselTimer));
document.querySelector('.carousel-track-wrap').addEventListener('mouseleave', () => carouselTimer = setInterval(() => goToSlide(cIndex+1), 5000));

/* ================= WISHES TABS ================= */
document.querySelectorAll('.wishes-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.wishes-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.wish-category-group').forEach(g => g.classList.remove('active'));
    document.getElementById('wg-' + btn.dataset.wish).classList.add('active');
  });
});

/* ================= CAKE / CANDLE BLOW ================= */
const flame = document.getElementById('flame');
const smoke = document.getElementById('smoke');
const cakeMsg = document.getElementById('cake-message');
let blown = false;
document.getElementById('blow-btn')?.addEventListener('click', () => {
  if(blown) return;
  blown = true;
  flame.classList.add('blown');
  smoke.classList.add('show');
  cakeMsg.classList.add('show');
  burstConfetti(window.innerWidth/2, window.innerHeight*0.55, 80);
});

/* ================= SURPRISE REVEAL ================= */
const surpriseBtn = document.getElementById('surprise-btn');
const surpriseOverlay = document.getElementById('surprise-overlay');
const surpriseInner = document.getElementById('surprise-inner');
surpriseBtn.addEventListener('click', () => {
  surpriseOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => surpriseInner.classList.add('show'), 60);
  burstConfetti(window.innerWidth/2, window.innerHeight*0.3, 160);
  launchFireworks(5);
  for(let i=0;i<20;i++) setTimeout(()=>spawnFloaty('heart'), i*90);
});
document.getElementById('surprise-close').addEventListener('click', () => {
  surpriseOverlay.classList.remove('open');
  surpriseInner.classList.remove('show');
  document.body.style.overflow = 'auto';
});

/* ================= CANVAS: CONFETTI + FIREWORKS + BALLOONS ================= */
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
function resizeCanvas(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particles = [];
const confettiColors = ['#dba876','#f2ca88','#f4bfce','#c39bef','#faf4ea'];

function burstConfetti(x, y, count=100){
  for(let i=0;i<count;i++){
    const angle = Math.random()*Math.PI*2;
    const speed = 2 + Math.random()*7;
    particles.push({
      type:'confetti',
      x, y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed - 2,
      size: 5 + Math.random()*5,
      color: confettiColors[Math.floor(Math.random()*confettiColors.length)],
      rot: Math.random()*360,
      vrot: (Math.random()-0.5)*10,
      life: 0,
      maxLife: 90 + Math.random()*60,
      shape: Math.random() > 0.5 ? 'rect' : 'circle'
    });
  }
}

function launchInitialConfetti(){
  burstConfetti(window.innerWidth*0.2, window.innerHeight*0.15, 60);
  burstConfetti(window.innerWidth*0.8, window.innerHeight*0.15, 60);
  spawnBalloons(6);
}

function spawnBalloons(count){
  const balloonColors = ['#dba876','#f4bfce','#c39bef','#f2ca88'];
  for(let i=0;i<count;i++){
    particles.push({
      type:'balloon',
      x: Math.random()*window.innerWidth,
      y: window.innerHeight + 100 + Math.random()*300,
      vx: (Math.random()-0.5)*0.6,
      vy: -(0.6 + Math.random()*0.8),
      size: 26 + Math.random()*16,
      color: balloonColors[Math.floor(Math.random()*balloonColors.length)],
      sway: Math.random()*Math.PI*2,
      life:0, maxLife: 1000
    });
  }
}

function launchFireworks(count=4){
  let i = 0;
  const interval = setInterval(() => {
    const x = window.innerWidth*0.15 + Math.random()*window.innerWidth*0.7;
    const y = window.innerHeight*0.15 + Math.random()*window.innerHeight*0.35;
    burstConfetti(x, y, 70);
    i++;
    if(i >= count) clearInterval(interval);
  }, 450);
}

function drawBalloon(p){
  ctx.save();
  ctx.translate(p.x + Math.sin(p.sway)*14, p.y);
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.ellipse(0,0, p.size*0.62, p.size, 0,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0,p.size);
  ctx.lineTo(0,p.size+40);
  ctx.stroke();
  ctx.restore();
}

function animateFX(){
  ctx.clearRect(0,0,canvas.width, canvas.height);
  particles.forEach(p => {
    p.life++;
    if(p.type === 'confetti'){
      p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - p.life/p.maxLife);
      if(p.shape==='rect') ctx.fillRect(-p.size/2,-p.size/4,p.size,p.size/2);
      else { ctx.beginPath(); ctx.arc(0,0,p.size/2,0,Math.PI*2); ctx.fill(); }
      ctx.restore();
    } else if(p.type === 'balloon'){
      p.sway += 0.03;
      p.x += p.vx; p.y += p.vy;
      drawBalloon(p);
    }
  });
  particles = particles.filter(p => {
    if(p.type==='confetti') return p.life < p.maxLife;
    if(p.type==='balloon') return p.y > -150 && p.life < p.maxLife;
    return false;
  });
  requestAnimationFrame(animateFX);
}
animateFX();

/* click sparkle interaction anywhere */
document.addEventListener('click', (e) => {
  if(e.target.closest('button') || e.target.closest('a') || e.target.closest('.masonry-item')) return;
  burstConfetti(e.clientX, e.clientY, 10);
});

/* Gentle periodic balloon rise */
setInterval(() => spawnBalloons(1), 6000);
