// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Apparition douce des blocs au défilement (contenu visible sans JS)
document.documentElement.classList.add('js');
const revealEls = document.querySelectorAll('.activity, .why-item, .fact, .card, .cta-band-inner, .feature, .other-card, .chain-col');
revealEls.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// Le formulaire de contact est désormais hébergé sur Systeme.io
// (https://contact.yaka-energies.fr) : plus de code de formulaire ici.

// Schéma des missions
//  - ordinateur : une onde sinusoïdale parcourt la ligne horizontale ;
//  - mobile (schéma vertical) : un simple point orange descend la ligne ;
//  dans les deux cas, chaque rond s'allume à son passage.
(function () {
  const track = document.querySelector('.chain-track');
  const wave = track && track.querySelector('.chain-pulse');
  const dots = track ? Array.from(track.querySelectorAll('.node-dot')) : [];
  if (!track || !wave || !dots.length) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const HALF = 45, SPEED = 170, PAUSE = 1000; // px, px/s, ms
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  const path = document.createElementNS(NS, 'path');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.appendChild(path); wave.appendChild(svg);
  let visible = true, t0 = null;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(track);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (t0 === null) t0 = now;
    const vertical = getComputedStyle(track).flexDirection === 'column';
    const tr = track.getBoundingClientRect();
    const pos = dots.map(d => {
      const r = d.getBoundingClientRect();
      return vertical ? r.top + r.height / 2 - tr.top : r.left + r.width / 2 - tr.left;
    });
    const margin = vertical ? 40 : 70, reach = vertical ? 45 : 55;
    const start = pos[0] - margin, end = pos[pos.length - 1] + margin;
    const travel = ((end - start) / SPEED) * 1000;
    const phase = (now - t0) % (travel + PAUSE);
    const running = phase < travel;
    const p = start + (running ? (phase / travel) * (end - start) : (end - start));
    if (vertical) {
      // point orange
      wave.style.transform = `translate(0,${p - 4.5}px)`;
      wave.style.opacity = running ? Math.min(1, (p - start) / margin, (end - p) / margin) : 0;
    } else {
      // onde : amplitude enveloppée, phase qui avance
      const L = 90, T = 22, AMP = 8, K = (2 * Math.PI) / 30, OMEGA = 12, ph = OMEGA * (now - t0) / 1000;
      svg.setAttribute('viewBox', `0 0 ${L} ${T}`);
      let d = '';
      for (let u = 0; u <= L; u += 2) {
        const env = Math.sin(Math.PI * u / L);
        const v = T / 2 + AMP * env * env * Math.sin(K * u - ph);
        d += (u ? 'L' : 'M') + `${u} ${v.toFixed(1)}`;
      }
      path.setAttribute('d', d);
      wave.style.transform = `translate(${p - HALF}px,-6.5px)`;
      wave.style.opacity = running ? Math.min(1, (p - start) / 40, (end - p) / 40) : 0;
    }
    dots.forEach((dot, i) => {
      const g = running ? Math.max(0, 1 - Math.abs(p - pos[i]) / reach) : 0;
      dot.style.setProperty('--g', (g * g * (3 - 2 * g)).toFixed(3));
    });
  }
  requestAnimationFrame(frame);
})();
