// Het logo als fotomasker: de letters zijn wit, en de letter onder je muis vult zich met een foto, samen met zijn streepje.
// Elke letter heeft zijn eigen, vaste foto. Zonder muis is het logo gewoon wit (de hover staat in index.html).
// De letters zijn het logo (public/logo/ewowo-logo-wit.png) nagetekend als lijnen, op dezelfde 745 × 173.
import {useId} from 'react';

const HOOGTE = 173;

// vak: [links, breedte] van de letter; streep: het balkje eronder.
const letters = [
  {vak: [0, 151], d: 'M23.5 18.7V131.5M92.2 19.1H118.5M64.1 75.2H90.3M92.2 131.2H118.5', streep: 'M9.6 163.1H141.3'},
  {vak: [136, 206], d: 'M151.1 20.5L172.9 132.6M226.9 96.2L208.7 126.4M251.7 95.9L268.1 127.1M326.7 17.9L302.3 129.5', streep: 'M160.5 163.1H323.1'},
  {vak: [332, 118], d: 'M370.7 23.4Q335.6 74.9 369.9 126.8M406.2 23.5Q440.8 75.3 406.1 126.9', streep: 'M342.1 163.1H440.2'},
  {vak: [434, 207], d: 'M450 20.5L471.7 132.6M525.7 96.2L507.6 126.4M550.6 95.9L566.9 127.1M625.5 17.9L601.2 129.5', streep: 'M459.4 163.1H621.8'},
  {vak: [631, 114], d: 'M668.5 23.4Q633.4 74.9 667.7 126.8M704 23.5Q738.7 75.2 703.9 126.9', streep: 'M640.9 163.1H735.3'},
];

// De kleuren per letter, van donker over midden naar licht: [rood, groen, blauw] per lichtstap.
// Allemaal uit het licht op de hero-foto: violet, magenta, blauw, roze en cyaan.
const kleuren = [
  ['0.2 0.5 0.82 1 1', '0.04 0.08 0.25 0.62 0.9', '0.5 0.9 1 1 1'],
  ['0.32 0.75 1 1 1', '0 0.05 0.25 0.6 0.9', '0.4 0.72 0.9 0.95 1'],
  ['0.05 0.1 0.25 0.6 0.92', '0.06 0.2 0.5 0.8 0.96', '0.55 1 1 1 1'],
  ['0.38 0.85 1 1 1', '0.02 0.1 0.38 0.7 0.92', '0.3 0.5 0.68 0.85 0.96'],
  ['0.04 0.05 0.2 0.6 0.92', '0.12 0.4 0.75 0.92 1', '0.45 0.8 0.95 1 1'],
];

export default function LogoMasker({fotos, alt, style}) {
  const id = useId();
  return (
    <svg viewBox={`0 0 745 ${HOOGTE}`} role="img" aria-label={alt} style={{...style, overflow: 'visible'}}>
      {/* De kleurfilters: elke foto wordt zwart-wit en krijgt dan de kleuren van zijn letter. */}
      {kleuren.map(([r, g, b], i) => (
        <filter key={r} id={`${id}-licht-${i}`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={r} />
            <feFuncG type="table" tableValues={g} />
            <feFuncB type="table" tableValues={b} />
          </feComponentTransfer>
        </filter>
      ))}
      {letters.map((l, i) => {
        const [x, breedte] = l.vak;
        return (
          <g key={x} className="letter" style={{'--i': i}}>
            <mask id={`${id}-${i}`} maskUnits="userSpaceOnUse" x={x} y={0} width={breedte} height={HOOGTE}>
              <path d={l.d} className="letter-lijn" />
              <path d={l.streep} className="letter-lijn letter-streep" />
            </mask>
            <path d={l.d} className="letter-lijn" />
            <path d={l.streep} className="letter-lijn letter-streep" />
            <g mask={`url(#${id}-${i})`}>
              <image href={fotos[i]} filter={`url(#${id}-licht-${i})`} x={x} y={0} width={breedte} height={HOOGTE} preserveAspectRatio="xMidYMid slice" className="letter-foto" />
            </g>
            {/* Het raakvlak: het hele vak van de letter telt, niet alleen de lijnen. */}
            <rect x={x} width={breedte} height={HOOGTE} fill="none" pointerEvents="all" />
          </g>
        );
      })}
    </svg>
  );
}
