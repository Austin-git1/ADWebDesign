/* ═════════════════════════════════════════════════════════════
   ADWebDesign — Shared Scripts
═════════════════════════════════════════════════════════════ */

/* ─── Custom Cursor ─────────────────────────────────────────── */
const cursor = document.createElement('div');
cursor.className = 'cursor';
document.body.appendChild(cursor);

let mouseX = -100, mouseY = -100;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});
document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });

document.querySelectorAll('a, button, .project-card, .pricing-card, label').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

/* ─── Nav scroll ─────────────────────────────────────────────── */
const nav = document.getElementById('main-nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ─── Hamburger ─────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
}
function closeMobile() {
  if (hamburger)  hamburger.classList.remove('open');
  if (mobileMenu) mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Intersection Observer reveals ─────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ─── Intro Animation ───────────────────────────────────────── */
(function initIntro() {
  const intro  = document.getElementById('intro');
  if (!intro) return;

  /* Skip intro if already shown this session */
  if (sessionStorage.getItem('adwd-intro')) {
    intro.style.display = 'none';
    triggerHeroEntrance();
    return;
  }

  const canvas = document.getElementById('intro-canvas');
  const ctx    = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }, { passive: true });

  /* Glowing line class */
  class GlowLine {
    constructor(stagger) {
      this.reset();
      if (stagger) {
        this.progress = Math.random();
        this.opacity  = Math.random() * this.maxOpacity;
        this.phase    = Math.random() > 0.4 ? 'hold' : 'in';
        this.holdCnt  = Math.random() * this.holdMax;
      }
    }
    reset() {
      this.x1      = Math.random() * W;
      this.y1      = Math.random() * H;
      // Mostly diagonal angles
      const base   = Math.random() > 0.5 ? 0 : Math.PI;
      this.angle   = base + (Math.random() - 0.5) * Math.PI * 0.55;
      this.len     = Math.random() * 260 + 80;
      this.spd     = Math.random() * 0.013 + 0.005;
      this.progress = 0;
      this.opacity  = 0;
      this.maxOpacity = Math.random() * 0.5 + 0.08;
      this.lw      = Math.random() * 1.3 + 0.3;
      this.phase   = 'in';
      this.holdMax = Math.random() * 110 + 55;
      this.holdCnt = 0;
    }
    update() {
      if (this.phase === 'in') {
        this.progress = Math.min(1, this.progress + this.spd);
        this.opacity  = Math.min(this.maxOpacity, this.opacity + 0.016);
        if (this.progress >= 1) this.phase = 'hold';
      } else if (this.phase === 'hold') {
        if (++this.holdCnt >= this.holdMax) this.phase = 'out';
      } else {
        this.opacity -= 0.011;
        if (this.opacity <= 0) this.reset();
      }
    }
    draw() {
      const ex = this.x1 + Math.cos(this.angle) * this.len * this.progress;
      const ey = this.y1 + Math.sin(this.angle) * this.len * this.progress;
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.strokeStyle = '#C9A84C';
      ctx.lineWidth   = this.lw;
      ctx.shadowBlur  = 20;
      ctx.shadowColor = '#C9A84C';
      ctx.beginPath();
      ctx.moveTo(this.x1, this.y1);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.restore();
    }
  }

  const lines = Array.from({ length: 50 }, (_, i) => new GlowLine(i < 30));
  let raf;

  function tick() {
    ctx.clearRect(0, 0, W, H);
    lines.forEach(l => { l.update(); l.draw(); });
    raf = requestAnimationFrame(tick);
  }
  tick();

  /* Fade in text after 0.9s */
  setTimeout(() => {
    const txt = intro.querySelector('.intro-text');
    if (txt) txt.classList.add('visible');
  }, 900);

  /* After 4s → fade out intro, reveal hero */
  setTimeout(() => {
    intro.classList.add('fade-out');
    cancelAnimationFrame(raf);
    setTimeout(() => {
      intro.style.display = 'none';
      triggerHeroEntrance();
    }, 900);
  }, 4000);

  sessionStorage.setItem('adwd-intro', '1');
})();

function triggerHeroEntrance() {
  ['hero-eyebrow', 'hero-title', 'hero-sub', 'hero-cta'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      /* Small stagger per element */
      const delay = ['hero-eyebrow', 'hero-title', 'hero-sub', 'hero-cta'].indexOf(id) * 120;
      setTimeout(() => el.classList.add('visible'), delay);
    }
  });
}
