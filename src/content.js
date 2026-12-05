// Alle tekst, links en foto's van de site staan hier.
// Pas dit bestand aan; de pagina's hoeven niet te veranderen.
// Foto's: zet je eigen bestanden in public/fotos/ en wijzig de bestandsnamen hieronder.

const foto = (naam) => `${import.meta.env.BASE_URL}fotos/${naam}`;

export const dj = {
  naam: 'DJ NAAM',
  slogan: 'House, techno en alles daartussen',
  intro:
    'Een korte zin over wie je bent en wat voor sfeer je neerzet. Pas deze tekst aan in src/content.js.',
  heroFoto: {src: foto('hero.svg'), alt: 'DJ NAAM achter de decks'},
  portret: {src: foto('portret.svg'), alt: 'Portretfoto van DJ NAAM'},
  genres: ['House', 'Tech house', 'Techno'],
  bio: [
    'Vertel hier je verhaal: hoe je begonnen bent, waar je draait en wat je sets uniek maakt.',
    'Een tweede alinea voor hoogtepunten: clubs, festivals, residenties of radioshows.',
  ],
};

// Mixes: zet bij embedUrl de "embed"-link van SoundCloud of Mixcloud
// (Delen → Insluiten → kopieer de src uit de iframe-code). Leeg laten = alleen een link.
export const mixes = [
  {
    titel: 'Zomermix 2026',
    omschrijving: '60 minuten deep en melodic house',
    url: 'https://soundcloud.com/',
    embedUrl: '',
  },
  {
    titel: 'Live @ Clubnaam',
    omschrijving: 'Opname van een complete clubset',
    url: 'https://www.mixcloud.com/',
    embedUrl: '',
  },
];

// Optredens: datum als JJJJ-MM-DD. Komend en eerder wordt automatisch gesplitst.
export const optredens = [
  {datum: '2027-01-17', locatie: 'Clubnaam', stad: 'Amsterdam', ticketUrl: ''},
  {datum: '2027-02-28', locatie: 'Festivalnaam', stad: 'Utrecht', ticketUrl: ''},
  {datum: '2026-10-12', locatie: 'Barnaam', stad: 'Rotterdam', ticketUrl: ''},
];

export const fotos = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: foto(`foto-${n}.svg`),
  alt: `Sfeerfoto ${n}`,
}));

export const boekingen = {
  email: 'boekingen@voorbeeld.nl',
  tekst: 'Voor clubs, festivals, bedrijfsfeesten en bruiloften. Stuur een mailtje met datum, locatie en soort event.',
};

// Laat een url leeg om die social weg te laten.
export const socials = [
  {naam: 'Instagram', handle: '@djnaam', url: 'https://instagram.com/'},
  {naam: 'TikTok', handle: '@djnaam', url: 'https://tiktok.com/'},
  {naam: 'SoundCloud', handle: 'djnaam', url: 'https://soundcloud.com/'},
  {naam: 'Mixcloud', handle: 'djnaam', url: 'https://www.mixcloud.com/'},
  {naam: 'Spotify', handle: '', url: ''},
];
