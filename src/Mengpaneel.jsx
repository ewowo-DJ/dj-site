import {useEffect, useRef, useState} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';

// Het mengpaneel: een Hairline-figuur (public/hairline/). De kernel en de figuur
// worden als gewone scripts geladen; dit onderdeel is de 'bench' die ze opvangt.
const base = `${import.meta.env.BASE_URL}hairline/`;
const MIDDEN = 24; // het middelste getal van de figuur zijn range: het bereik van de duw

// Als er een mix speelt, 'danst' het paneel: een onzichtbare hand duwt op de maat (174 BPM,
// drum & bass) telkens een ander kanaal open. De punten zijn de vier kanalen in de viewBox.
const KANALEN = [
  [108, 152],
  [141, 168],
  [174, 185],
  [207, 201],
];
const PATROON = [0, 2, 1, 3, 2, 0, 3, 1];
const TEL = 60000 / 174;

// De lijnen in de kleuren van het thema: acid is de enige highlight.
const palet = {
  '--hairline-plate': 'var(--color-background-body)',
  '--hairline-hi': 'var(--color-text-accent)',
  '--hairline-edge': 'var(--color-text-secondary)',
  '--hairline-mid': 'color-mix(in oklab, var(--color-text-secondary) 55%, var(--color-background-body))',
  '--hairline-lo': 'var(--color-border)',
  '--hairline-stroke': '1.2',
  width: '100%',
  margin: 0,
  cursor: 'crosshair',
};

function laad(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

// De scripts laden één keer per pagina; de figuur zelf wordt per weergave gemount.
let definitie = null;
function figuurLaden() {
  definitie =
    definitie ||
    new Promise((resolve, reject) => {
      window.hairline = resolve;
      laad(`${base}kernel.js`)
        .then(() => laad(`${base}mixer.js`))
        .catch(reject);
    });
  return definitie;
}

export default function Mengpaneel() {
  const stage = useRef(null);
  const [lezing, setLezing] = useState('rest');
  const [speelt, setSpeelt] = useState('');

  useEffect(() => {
    let figuur = null;
    let weg = false;
    figuurLaden()
      .then((fig) => {
        if (weg || !stage.current) return;
        const HL = window.HL;
        HL.inject(document);
        const svg = HL.mk('svg', {viewBox: '0 0 400 320', 'aria-hidden': 'true'}, stage.current);
        const read = {
          set textContent(v) {
            setLezing(v == null ? '' : String(v));
          },
        };
        figuur = fig.mount({stage: stage.current, svg, read}, MIDDEN);
      })
      .catch(() => {});
    return () => {
      weg = true;
      figuur?.destroy();
    };
  }, []);

  // Op de maat meebewegen terwijl een mix speelt, behalve als je zelf met de muis op het paneel zit.
  useEffect(() => {
    const el = stage.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let tik = 0;
    let stap = 0;
    let hand = false;
    const duw = (type, [x, y]) => {
      const r = el.getBoundingClientRect();
      el.dispatchEvent(
        new PointerEvent(type, {pointerType: 'mouse', pointerId: 9, bubbles: false, clientX: r.left + (x / 400) * r.width, clientY: r.top + (y / 320) * r.height}),
      );
    };
    const stop = () => {
      clearInterval(tik);
      tik = 0;
      if (!hand) duw('pointerleave', KANALEN[0]);
    };
    const opMuziek = (e) => {
      setSpeelt(e.detail.speelt ? e.detail.titel || 'een mix' : '');
      if (!e.detail.speelt) return stop();
      if (tik) return;
      tik = setInterval(() => {
        if (hand) return;
        duw('pointermove', KANALEN[PATROON[stap++ % PATROON.length]]);
      }, TEL);
    };
    const binnen = (e) => {
      if (e.isTrusted) hand = true;
    };
    const buiten = (e) => {
      if (e.isTrusted) hand = false;
    };
    window.addEventListener('ewowo-muziek', opMuziek);
    el.addEventListener('pointerenter', binnen);
    el.addEventListener('pointerleave', buiten);
    return () => {
      clearInterval(tik);
      window.removeEventListener('ewowo-muziek', opMuziek);
      el.removeEventListener('pointerenter', binnen);
      el.removeEventListener('pointerleave', buiten);
    };
  }, []);

  const onder = speelt ? `Speelt nu: ${speelt}` : lezing === 'rest' ? 'Beweeg over de faders, of zet een mix op.' : lezing.replace('ch', 'Kanaal');

  return (
    <VStack gap={2}>
      <figure
        ref={stage}
        data-hairline="mixer"
        role="img"
        aria-label="Een DJ-mengpaneel: de faders bij je cursor schuiven open."
        style={palet}
      />
      <Text type="supporting" color="secondary">
        {onder}
      </Text>
    </VStack>
  );
}
