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


// File d'actualité (encart « Une expertise dédiée… ») :
// les fenêtres défilent vers la gauche puis retour à la première.
//  - fenêtre avec carte animée (iframe) : CARD_MAX ms ;
//  - autres fenêtres : DELAY ms (7 s, le temps de lire et que l'onde arrive au bout).
// La carte de vœux tourne en boucle (chargée une seule fois). Pause au survol / focus / onglet masqué ;
// pas de défilement auto si « réduire les animations ».
(function () {
  const root = document.querySelector('.news-carousel');
  if (!root) return;
  const track = root.querySelector('.news-track');
  const slides = Array.from(track.querySelectorAll('.news-slide:not(.news-clone)'));
  const real = slides.length; // le dernier élément du rail est un clone de la 1re fenêtre
  const dots = Array.from(root.querySelectorAll('.news-dot'));
  const frame = root.querySelector('iframe[data-src]');
  const cardSlide = frame ? slides.indexOf(frame.closest('.news-slide')) : -1;
  const DELAY = 5000, CARD_MAX = 9000; // la carte de vœux boucle (9 s par tour) : on la laisse faire un tour
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null, paused = document.documentElement.classList.contains('voeux-on'), // en pause tant que la carte plein écran est affichée
       busy = false, visible = false, started = false, cardDone = false;

  function ensureCard() { // la carte (boucle) n'est chargée qu'une fois et n'est jamais rechargée
    if (!frame || i !== cardSlide || started || !visible) return;
    started = true;
    if (!frame.getAttribute('src')) frame.src = frame.dataset.src;
  }
  function show(n, animate) {
    track.classList.toggle('is-anim', animate && !reduce);
    track.style.transform = `translateX(${-n * 100}%)`;
    if (n !== cardSlide) started = false;
    const cur = n % real;
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === cur)));
  }
  function go(n) {
    if (busy) return;
    if (n < 0) { // retour arrière depuis la 1re : saut discret vers le clone, puis glissement
      track.classList.remove('is-anim'); track.style.transform = `translateX(${-real * 100}%)`;
      void track.offsetWidth; i = real - 1; show(i, true); return;
    }
    i = n; busy = true; show(i, true);
    if (i === real) { // clone atteint : retour instantané à la vraie 1re fenêtre
      const done = () => { track.removeEventListener('transitionend', done); i = 0; show(0, false); busy = false; ensureCard(); schedule(); };
      if (reduce) done(); else track.addEventListener('transitionend', done);
    } else {
      setTimeout(() => { busy = false; }, reduce ? 0 : 820);
      ensureCard();
    }
  }
  function advance() { go(i + 1); schedule(); }
  function schedule() {
    clearTimeout(timer);
    if (reduce || paused || document.hidden || !visible) return;
    ensureCard();
    if (i === cardSlide && frame) {
      if (cardDone) { advance(); return; }
      timer = setTimeout(advance, CARD_MAX);
    } else if (i < real) {
      timer = setTimeout(advance, DELAY);
    }
  }
  const hold = v => { paused = v; schedule(); };

  window.addEventListener('message', e => {
    if (frame && e.source === frame.contentWindow && e.data && e.data.type === 'voeux-fini') {
      cardDone = true; if (i === cardSlide) schedule();
    }
  });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); schedule(); }));
  root.querySelector('.news-next').addEventListener('click', () => { go(i + 1); schedule(); });
  root.querySelector('.news-prev').addEventListener('click', () => { go(i - 1); schedule(); });
  root.addEventListener('mouseenter', () => hold(true));
  root.addEventListener('mouseleave', () => hold(false));
  root.addEventListener('focusin', () => hold(true));
  root.addEventListener('focusout', () => hold(false));
  document.addEventListener('visibilitychange', schedule);
  // tactile : glisser pour changer de fenêtre
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; paused = true; clearTimeout(timer); }, { passive: true });
  root.addEventListener('touchend', e => {
    if (x0 !== null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }
    x0 = null; paused = false; schedule();
  });
  // ne démarre (carte + minuteur) que lorsque l'encart est visible à l'écran
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(en => { visible = en[0].isIntersecting; schedule(); }, { threshold: 0.35 }).observe(root);
  } else { visible = true; }
  document.addEventListener('voeux-end', () => { paused = false; schedule(); });
  show(0, false); schedule();
})();


// Carte de vœux 2027 : plein écran à l'arrivée (une fois par langue et par session), puis elle se réduit
// jusqu'à la 1re fenêtre du carrousel d'actualité. Pas de relance en revenant à l'accueil par le site.
(function () {
  const root = document.documentElement, ov = document.getElementById('voeux-overlay');
  if (!ov) return;
  const key = 'yaka-voeux-2027-' + root.lang;
  const ifr = ov.querySelector('iframe');
  const card = document.querySelector('.news-card iframe[data-src]');
  let over = false;
  function release() {
    root.classList.remove('voeux-on');
    ov.remove();
    document.dispatchEvent(new Event('voeux-end'));
  }
  function shrink() {
    if (over) return; over = true;
    const box = card ? card.parentElement.getBoundingClientRect() : null;
    if (!box || !box.width) { release(); return; }
    ov.classList.add('is-shrinking');
    void ov.offsetWidth;
    Object.assign(ov.style, { top: box.top + 'px', left: box.left + 'px', width: box.width + 'px', height: box.height + 'px' });
    let ended = false;
    const end = () => { if (ended) return; ended = true; ov.classList.add('is-gone'); setTimeout(release, 380); };
    ov.addEventListener('transitionend', e => { if (e.propertyName === 'height') end(); });
    setTimeout(end, 1300);
  }
  if (!root.classList.contains('voeux-on')) { ov.remove(); return; }
  try { sessionStorage.setItem(key, '1'); } catch (e) {}
  ifr.src = ifr.dataset.src;
  if (card && !card.getAttribute('src')) card.src = card.dataset.src; // la carte du carrousel se charge pendant l'intro
  window.addEventListener('message', e => { if (e.source === ifr.contentWindow && e.data && e.data.type === 'voeux-fini') shrink(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') shrink(); });
  setTimeout(shrink, 40000); // sécurité
})();
