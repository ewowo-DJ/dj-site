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
  document.querySelectorAll('.reveal, .pop').forEach((el) => io.observe(el));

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

// Sectieovergangen: klik je op een link naar een sectie, dan glijdt de pagina erheen en krijgt de kop
// waar je landt een korte glitch (de CSS-klasse .aankomst in index.html). De landingsplek wordt berekend
// zonder de schuif-animaties, anders schiet de pagina voorbij de kop.
function layoutTop(el) {
  let y = 0;
  for (let e = el; e; e = e.offsetParent) y += e.offsetTop;
  return y;
}

export function startOvergangen() {
  const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let io = null;
  const opKlik = (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const hash = a.getAttribute('href');
    const doel = document.getElementById(hash.slice(1));
    if (!doel) return;
    e.preventDefault();
    const marge = parseFloat(getComputedStyle(doel).scrollMarginTop) || 0;
    window.scrollTo({top: Math.max(0, layoutTop(doel) - marge), behavior: stil ? 'auto' : 'smooth'});
    history.pushState(null, '', hash);
    if (stil || doel.tagName !== 'H2') return;
    io?.disconnect();
    doel.classList.remove('aankomst');
    io = new IntersectionObserver(
      ([item]) => {
        if (!item.isIntersecting) return;
        io.disconnect();
        void doel.offsetWidth; // opnieuw starten als je twee keer op dezelfde link klikt
        doel.classList.add('aankomst');
      },
      {rootMargin: '0px 0px -40% 0px'},
    );
    io.observe(doel);
  };
  document.addEventListener('click', opKlik);
  return () => {
    document.removeEventListener('click', opKlik);
    io?.disconnect();
  };
}
