// Scrollbeweging voor browsers zonder CSS-scrolltijdlijnen (bv. Firefox).
// Waar die wel bestaan, doet index.html alles en doet dit niets.
// Met reduced motion: niets. Zonder JavaScript: alles staat gewoon zichtbaar.

export function startBeweging() {
  const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stil || CSS.supports('animation-timeline: view()')) return () => {};

  document.documentElement.classList.add('js-scroll');
  const io = new IntersectionObserver(
    (items) =>
      items.forEach((it) => {
        if (it.isIntersecting) {
          it.target.classList.add('in');
          io.unobserve(it.target);
        }
      }),
    {rootMargin: '0px 0px -12% 0px'},
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  let wacht = false;
  const teken = () => {
    wacht = false;
    const h = innerHeight;
    const y = scrollY;
    document.querySelectorAll('.hero-photo').forEach((el) => {
      const p = Math.min(1, y / h);
      el.style.scale = String(1 + 0.18 * p);
      el.style.translate = `0 ${10 * p}%`;
    });
    document.querySelectorAll('.hero-tekst').forEach((el) => {
      const p = Math.min(1, y / (0.85 * h));
      el.style.translate = `0 ${-45 * p}%`;
      el.style.opacity = String(1 - p);
    });
    document.querySelectorAll('.band').forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (h - r.top) / (h + r.height)));
      const t = el.classList.contains('band-r') ? -30 * (1 - p) : -30 * p;
      el.style.translate = `${t}% 0`;
    });
  };
  const opScroll = () => {
    if (!wacht) {
      wacht = true;
      requestAnimationFrame(teken);
    }
  };
  addEventListener('scroll', opScroll, {passive: true});
  teken();
  return () => {
    removeEventListener('scroll', opScroll);
    io.disconnect();
    document.documentElement.classList.remove('js-scroll');
  };
}
