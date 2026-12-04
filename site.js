/* Shared by every page: the nav bar turns solid once you scroll, and the menu opens on phones. */
(() => {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const solid = () => nav.classList.toggle('solid', scrollY > 24 || nav.dataset.solid === '');
  addEventListener('scroll', solid, { passive: true });
  solid();
  const btn = nav.querySelector('.menu-btn');
  const close = () => { nav.classList.remove('open'); btn && btn.setAttribute('aria-expanded', 'false'); };
  btn && btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', close));

  // In-page links: glide to the section, then land exactly on it even if images
  // above it finished loading during the scroll and moved it.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"], a[href^="./#"]');
    if (!a || (a.pathname !== location.pathname)) return;
    const el = document.getElementById(a.hash.slice(1));
    if (!el) return;
    e.preventDefault();
    history.pushState(null, '', a.hash);
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    let last = -1, still = 0;
    const settle = () => {
      if (Math.abs(scrollY - last) < 1) still++; else still = 0;
      last = scrollY;
      if (still < 6) return requestAnimationFrame(settle);
      if (Math.abs(el.getBoundingClientRect().top) > 2) el.scrollIntoView({ behavior: 'auto' });
    };
    requestAnimationFrame(settle);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
