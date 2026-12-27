// Tekent een Instagram-beeld op een canvas, in de stijl van de site.
// Kleuren komen uit het thema (src/theme.js), via de CSS-variabelen op het canvas.

export const formaten = {
  post: {b: 1080, h: 1350, boven: 80, onder: 80},
  // Instagram legt in een story zijn eigen knoppen over de boven- en onderkant: daar komt geen tekst.
  story: {b: 1080, h: 1920, boven: 250, onder: 340},
};
const RAND = 80;

export const laadBeeld = (src) =>
  new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });

// hoog: welk deel zichtbaar blijft als er boven en onder iets af moet (0 = bovenkant, 0.5 = midden).
function vul(c, im, x, y, b, h, hoog = 0.5) {
  const s = Math.max(b / im.width, h / im.height);
  const w = b / s;
  const k = h / s;
  c.drawImage(im, (im.width - w) / 2, (im.height - k) * hoog, w, k, x, y, b, h);
}

function regels(c, tekst, breedte) {
  const uit = [];
  let nu = '';
  tekst.split(/\s+/).filter(Boolean).forEach((woord) => {
    const probeer = nu ? `${nu} ${woord}` : woord;
    if (nu && c.measureText(probeer).width > breedte) {
      uit.push(nu);
      nu = woord;
    } else nu = probeer;
  });
  return nu ? [...uit, nu] : uit;
}

// Verklein de letter tot de tekst in de breedte en het aantal regels past.
function passend(c, tekst, font, groot, breedte, max) {
  for (let px = groot; ; px -= 4) {
    c.font = font(px);
    const r = regels(c, tekst, breedte);
    if (px <= 32 || (r.length <= max && r.every((x) => c.measureText(x).width <= breedte))) return {px, r};
  }
}

export function teken(canvas, {formaat, kader, titel, regel, balk, foto, logo}) {
  const {b, h, boven, onder} = formaten[formaat];
  canvas.width = b;
  canvas.height = h;
  const c = canvas.getContext('2d');
  const stijl = getComputedStyle(canvas);
  const kleur = (naam) => stijl.getPropertyValue(naam).trim();
  const grond = kleur('--color-background-body');
  const inkt = kleur('--color-text-primary');
  const acid = kleur('--color-acid');
  const breed = b - 2 * RAND;
  c.textBaseline = 'alphabetic';

  c.fillStyle = grond;
  c.fillRect(0, 0, b, h);

  // Eerst meten, van onder naar boven: de oranje balk, de regel, de titel. Dan pas tekenen, met de foto eerst.
  let y = h - onder;
  const balkOnder = y;
  if (balk) y -= 112 + 56;
  const onderregel = passend(c, regel, (px) => `700 ${px}px Silkscreen`, 52, breed, 2);
  const kop = passend(c, titel, (px) => `400 ${px}px Bungee`, 132, breed, 3);
  const regelHoogte = onderregel.r.length * onderregel.px * 1.15;
  const kopHoogte = kop.r.length * kop.px * 1.02;
  const tekstTop = y - regelHoogte - (regelHoogte ? 24 : 0) - kopHoogte;

  if (foto) {
    if (kader) {
      const top = boven + 150;
      const hoog = tekstTop - 72 - top;
      if (hoog > 0) {
        c.fillStyle = acid;
        c.fillRect(RAND + 16, top + 16, breed, hoog);
        vul(c, foto, RAND, top, breed, hoog, 0.3);
      }
    } else {
      vul(c, foto, 0, 0, b, h);
      const verloop = (van, tot, dicht) => {
        const g = c.createLinearGradient(0, van, 0, tot);
        g.addColorStop(0, 'transparent');
        g.addColorStop(1, grond);
        c.globalAlpha = dicht;
        c.fillStyle = g;
        c.fillRect(0, Math.min(van, tot), b, Math.abs(tot - van));
        c.globalAlpha = 1;
      };
      verloop(tekstTop - 420, tekstTop + 60, 0.88);
      c.globalAlpha = 0.88;
      c.fillStyle = grond;
      c.fillRect(0, tekstTop + 60, b, h);
      c.globalAlpha = 1;
      verloop(boven + 260, 0, 0.75);
    }
  }

  if (balk) {
    const p = passend(c, balk, (px) => `700 ${px}px Chivo`, 44, breed - 72, 1);
    c.fillStyle = acid;
    c.fillRect(RAND + 12, balkOnder - 100, breed, 112);
    c.fillStyle = kleur('--color-accent');
    c.fillRect(RAND, balkOnder - 112, breed, 112);
    c.fillStyle = kleur('--color-on-accent');
    c.fillText(p.r.join(' '), RAND + 36, balkOnder - 56 + p.px * 0.35);
  }

  if (logo) c.drawImage(logo, RAND, boven, 380, (380 * logo.height) / logo.width);

  c.font = `400 ${kop.px}px Bungee`;
  kop.r.forEach((r, i) => {
    const basis = tekstTop + kop.px * (0.8 + i * 1.02);
    [[-5, kleur('--color-crt-r')], [5, kleur('--color-crt-c')], [0, inkt]].forEach(([dx, k]) => {
      c.fillStyle = k;
      c.fillText(r, RAND + dx, basis);
    });
  });
  c.font = `700 ${onderregel.px}px Silkscreen`;
  c.fillStyle = acid;
  onderregel.r.forEach((r, i) => c.fillText(r, RAND, y - regelHoogte + onderregel.px * (0.85 + i * 1.15)));
}
