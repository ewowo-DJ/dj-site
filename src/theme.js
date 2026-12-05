// EWOWO-thema: het Gothic-thema uitgebreid met Hallmark's Arcade-materiaal.
// Een aubergine grond, lila-wit inkt, Bungee-kapitalen met een RGB-splitsing,
// Chivo voor tekst, Silkscreen voor jaartallen, harde schaduwen zonder blur,
// en twee luide inkten die om beurten spelen: ember (oranje) leidt, acid (limoen) antwoordt.
// Alle kleuren en lettertypes van de site staan hier, nergens anders.

import '@fontsource/bungee/400.css';
import '@fontsource/chivo/400.css';
import '@fontsource/chivo/700.css';
import '@fontsource/chivo/900.css';
import '@fontsource/silkscreen/700.css';
import {defineTheme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug, themeModes} from '../astryx-themes';

const c = {
  paper: 'oklch(14% 0.04 312)',
  paper2: 'oklch(18.5% 0.042 312)',
  paper3: 'oklch(23% 0.045 312)',
  ink: 'oklch(95% 0.014 315)',
  ink2: 'oklch(87% 0.018 315)',
  muted: 'oklch(74% 0.024 315)',
  rule: 'oklch(34% 0.05 312)',
  ember: 'oklch(66% 0.215 40)',
  acid: 'oklch(88% 0.195 115)',
  accentInk: 'oklch(14% 0.04 312)',
  crtR: 'oklch(63% 0.24 25)',
  crtC: 'oklch(78% 0.14 200)',
  shade: 'oklch(8% 0.02 315)',
};

const fonts = {
  display: '"Bungee", Impact, sans-serif',
  body: '"Chivo", ui-sans-serif, system-ui, sans-serif',
  figure: '"Silkscreen", ui-monospace, monospace',
};

const rgbSplit = `-1.5px 0 0 ${c.crtR}, 1.5px 0 0 ${c.crtC}`;
const pressShadow = `6px 6px 0 ${c.acid}`;
const DISPLAY = {
  fontFamily: fonts.display,
  fontWeight: '400',
  textTransform: 'uppercase',
  letterSpacing: '0',
  lineHeight: '1.02',
  textShadow: rgbSplit,
};

export const ewowoTheme = defineTheme({
  name: 'ewowo-arcade',
  extends: themes[defaultThemeSlug],

  typography: {
    scale: {base: 17, ratio: 1.25},
    body: {family: 'Chivo', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
    heading: {
      family: 'Chivo',
      fallbacks: 'ui-sans-serif, system-ui, sans-serif',
      weights: {1: 'bold', 2: 'bold', 3: 'bold', 4: 'bold'},
    },
    code: {family: 'Silkscreen', fallbacks: 'ui-monospace, monospace'},
  },

  // Persfysica: kort en strak.
  motion: {fast: 120, medium: 220, ratio: 0.75},

  // De RGB-splitsing als tokens, zodat het logo (een afbeelding) ze ook kan dragen.
  localTokens: {
    '--color-crt-r': c.crtR,
    '--color-crt-c': c.crtC,
    '--color-acid': c.acid,
  },

  tokens: {
    '--color-background-body': c.paper,
    '--color-background-surface': c.paper,
    '--color-background-card': c.paper2,
    '--color-background-muted': c.paper2,
    '--color-background-popover': c.paper3,
    '--color-overlay': `color-mix(in oklab, ${c.shade} 88%, transparent)`,
    '--color-overlay-hover': `color-mix(in oklab, ${c.ink} 6%, transparent)`,
    '--color-overlay-pressed': `color-mix(in oklab, ${c.ink} 12%, transparent)`,

    '--color-text-primary': c.ink,
    '--color-text-secondary': c.muted,
    '--color-text-accent': c.acid,
    '--color-icon-primary': c.ink,
    '--color-icon-secondary': c.muted,
    '--color-icon-accent': c.acid,

    '--color-accent': c.ember,
    '--color-accent-muted': `color-mix(in oklab, ${c.ember} 20%, transparent)`,
    '--color-on-accent': c.accentInk,

    '--color-border': c.rule,
    '--color-border-emphasized': c.muted,
    '--color-border-control': c.muted,

    // Badges: acid voor wie wint, ember voor genres, grond voor de rest.
    '--color-background-yellow': c.acid,
    '--color-text-yellow': c.accentInk,
    '--color-background-orange': c.ember,
    '--color-text-orange': c.accentInk,
    '--color-background-gray': c.paper3,
    '--color-text-gray': c.ink,

    '--focus-outline-color': c.acid,

    '--radius-inner': '4px',
    '--radius-element': '4px',
    '--radius-container': '4px',
    '--radius-page': '4px',

    '--shadow-low': pressShadow,
    '--shadow-med': pressShadow,
    '--shadow-high': `8px 8px 0 ${c.acid}`,
  },

  components: {
    heading: {
      base: {letterSpacing: '-0.02em', lineHeight: '1', fontWeight: '900'},
      'level:2': {fontSize: 'clamp(2.25rem, 2.5vw + 1rem, 3.5rem)'},
      'level:3': {fontSize: 'clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem)'},
      'type:display-1': {...DISPLAY, fontSize: 'clamp(4.25rem, 13vw, 15rem)'},
      'type:display-2': {...DISPLAY, fontSize: 'clamp(2.75rem, 5vw + 1rem, 5.25rem)'},
      'type:display-3': DISPLAY,
    },
    text: {
      'type:display-1': DISPLAY,
      'type:display-2': DISPLAY,
      'type:display-3': DISPLAY,
      // Jaartallen en cijfers: Silkscreen, alleen op 40px en groter.
      'type:figure': {
        fontFamily: fonts.figure,
        fontWeight: '700',
        fontSize: '2.5rem',
        lineHeight: '1',
        letterSpacing: '0',
        fontVariantNumeric: 'tabular-nums',
        color: 'var(--color-text-accent)',
      },
    },

    // Het drukvlak: ember, inktrand, harde acid-schaduw; hover weg van de schaduw, actief ertegen.
    button: {
      base: {
        borderRadius: '4px',
        fontFamily: fonts.body,
        fontWeight: '700',
        transitionProperty: 'translate, box-shadow, background-color',
        ':hover': {translate: '-1px -1px'},
        ':active': {translate: '3px 3px', boxShadow: `2px 2px 0 ${c.acid}`},
      },
      'variant:primary': {
        backgroundColor: c.ember,
        color: c.accentInk,
        borderColor: c.ink,
        borderWidth: '2px',
        borderStyle: 'solid',
        boxShadow: pressShadow,
      },
      'variant:secondary': {
        backgroundColor: 'transparent',
        color: 'var(--color-text-primary)',
        borderColor: 'var(--color-text-primary)',
        borderWidth: '2px',
        borderStyle: 'solid',
        boxShadow: pressShadow,
      },
      'variant:ghost': {
        color: 'var(--color-text-primary)',
        ':hover': {translate: '0 0', backgroundColor: 'transparent', textDecorationLine: 'underline', textDecorationColor: c.acid, textDecorationThickness: '2px', textUnderlineOffset: '4px'},
        ':active': {translate: '0 0', boxShadow: 'none'},
      },
    },

    link: {
      base: {
        color: 'var(--color-text-primary)',
        textDecorationLine: 'underline',
        textDecorationColor: c.acid,
        textDecorationThickness: '2px',
        textUnderlineOffset: '4px',
      },
    },

    badge: {
      base: {borderRadius: '0', fontWeight: '700'},
    },

    // De cursorrij: wat de lijst wil laten kiezen, in ember, zonder fade.
    item: {
      base: {transitionTimingFunction: 'steps(1)'},
      selected: {
        backgroundColor: c.ember,
        '--color-text-accent': c.accentInk,
        '--color-text-primary': c.accentInk,
        '--color-text-secondary': c.accentInk,
        color: c.accentInk,
      },
    },

    // De ember-band: één veld per pagina, met accent-inkt en geen RGB-splitsing.
    section: {
      'variant:ember': {
        backgroundColor: c.ember,
        color: c.accentInk,
        '--color-text-primary': c.accentInk,
        '--color-text-secondary': c.accentInk,
        '--color-text-accent': c.accentInk,
        '--focus-outline-color': c.accentInk,
      },
    },

    // Foto's komen door het scherm: een statische scanline en RGB-grille, nooit onder lopende tekst.
    'aspect-ratio': {
      base: {
        isolation: 'isolate',
        '::after': {
          content: '""',
          position: 'absolute',
          inset: '0',
          pointerEvents: 'none',
          backgroundImage: `repeating-linear-gradient(to right, color-mix(in oklab, ${c.crtR} 3%, transparent) 0 1px, color-mix(in oklab, ${c.crtC} 3%, transparent) 1px 2px, transparent 2px 3px), repeating-linear-gradient(to bottom, transparent 0 2px, color-mix(in oklab, ${c.shade} 7%, transparent) 2px 3px)`,
        },
      },
    },
  },
});

export const ewowoMode = themeModes[defaultThemeSlug] ?? 'dark';

// De displayletter, voor de enkele plek waar geen Heading of Text past.
export const displayFont = fonts.display;
