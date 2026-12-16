/* ===== script.js — interactions du portfolio ===== */

// Année automatique dans le footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menu hamburger
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

// Barre de progression + ombre de la navigation
const bar = document.getElementById('progress');
const nav = document.getElementById('nav');
function onScroll() {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 20);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Apparition au scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { const el = e.target; el.classList.add('visible'); io.unobserve(el); setTimeout(() => el.style.transitionDelay = '', 1000); }
  });
}, { threshold: 0.12 });
// Apparition décalée (effet cascade) puis observation
document.querySelectorAll('.reveal').forEach(el => {
  const i = [...el.parentElement.children].indexOf(el);
  el.style.transitionDelay = Math.min(i, 6) * 90 + 'ms';
  io.observe(el);
});

// Effet 3D léger au survol (ordinateur uniquement)
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.skill, .contact').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = 'transform .1s';
      el.style.transform = `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transition = ''; el.style.transform = ''; });
  });
}

// Galerie : zoom au clic (uniquement si une vraie photo est présente)
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
document.querySelectorAll('.g').forEach(fig => {
  fig.addEventListener('click', () => {
    const img = fig.querySelector('img');
    if (!img) return;
    lbImg.src = img.src; lbImg.alt = img.alt;
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
  });
});
function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
lb.addEventListener('click', closeLb);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
