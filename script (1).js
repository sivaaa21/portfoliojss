/* ================================================
   SIVASANKAR A S — PORTFOLIO SCRIPTS
   ================================================ */

/* ── NAV: scroll class + hamburger ── */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  // Animate hamburger bars
  const bars = hamburger.querySelectorAll('span');
  if (open) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity  = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    const bars = hamburger.querySelectorAll('span');
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  });
});


/* ── SCROLL REVEAL ── */
const revealTargets = document.querySelectorAll(
  '.about, .about > *, .skills > *, .skill-card, .education > *, ' +
  '.timeline-item, .languages > *, .lang-row, .contact-inner, .contact-card'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children
        const delay = (entry.target.dataset.revealDelay || 0);
        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach((el, i) => {
  el.dataset.revealDelay = (i % 5) * 80;
  revealObserver.observe(el);
});


/* ── SKILL BARS: animate on reveal ── */
const skillFills = document.querySelectorAll('.skill-fill');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetW = fill.dataset.w || '70';
        setTimeout(() => {
          fill.style.width = targetW + '%';
        }, 200);
        barObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.4 }
);

skillFills.forEach(f => barObserver.observe(f));


/* ── LANGUAGE BARS: animate on reveal ── */
const langBars = document.querySelectorAll('.lang-bar');

const langObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetW = bar.dataset.w || '50';
        setTimeout(() => {
          bar.style.width = targetW + '%';
        }, 150);
        langObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.4 }
);

langBars.forEach(b => langObserver.observe(b));


/* ── ACTIVE NAV LINK on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach(s => activeObserver.observe(s));


/* ── CURSOR GLOW (subtle) ── */
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  width: 300px; height: 300px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(circle, rgba(26,107,255,0.05) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
  mix-blend-mode: multiply;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});


/* ── TYPING CURSOR in hero eyebrow ── */
const eyebrow = document.querySelector('.hero-eyebrow');
if (eyebrow) {
  const original = eyebrow.innerHTML;
  eyebrow.innerHTML = '';
  let i = 0;
  const raw = '<hello world />';
  const typed = () => {
    if (i <= raw.length) {
      eyebrow.innerHTML = `<span class="mono">&lt;${raw.slice(1, i)}`;
      if (i === raw.length) eyebrow.innerHTML = `<span class="mono">&lt;hello world /&gt;</span>`;
      i++;
      setTimeout(typed, 55);
    }
  };
  setTimeout(typed, 400);
}


/* ── SMOOTH ACTIVE STATE for nav ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
