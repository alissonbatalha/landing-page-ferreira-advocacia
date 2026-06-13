/* =============================================
   HERO — trigger animations after load (prevents blank flash)
   ============================================= */
window.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (hero) requestAnimationFrame(() => hero.classList.add('hero--loaded'));
});

/* ==============================================
   Ferreira & Associados — Advocacia Trabalhista
   main.js
   ============================================== */

/* =============================================
   NAV — background on scroll
   ============================================= */
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(10, 10, 10, 0.97)'
    : 'rgba(10, 10, 10, 0.85)';
}, { passive: true });

/* =============================================
   SCROLL REVEAL
   ============================================= */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('reveal--visible');
      }, entry.target.dataset.delay || 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* =============================================
   FOOTER — DYNAMIC YEAR
   ============================================= */
const yearEl = document.getElementById('js-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
