import {useEffect, useRef, useState} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';

// Het mengpaneel: een Hairline-figuur (public/hairline/). De kernel en de figuur
// worden als gewone scripts geladen; dit onderdeel is de 'bench' die ze opvangt.
const base = `${import.meta.env.BASE_URL}hairline/`;
const MIDDEN = 24; // het middelste getal van de figuur zijn range: het bereik van de duw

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
        {lezing === 'rest' ? 'Beweeg over de faders.' : lezing.replace('ch', 'Kanaal')}
      </Text>
    </VStack>
  );
}
