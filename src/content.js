// Alle tekst, links en foto's van de site staan hier.
// Pas dit bestand aan; de pagina's hoeven niet te veranderen.

// Foto's staan op je Cloudinary-account (dezelfde als op djcollectief.be).
// cl() vraagt een verkleinde, snel ladende versie op.
const cl = (pad, breedte = 1600) =>
  `https://res.cloudinary.com/devasysdf/image/upload/w_${breedte},q_auto,f_auto/${pad}`;

// Je logo, wit op transparant (public/logo/). Verhouding 745 × 173.
export const logo = {src: `${import.meta.env.BASE_URL}logo/ewowo-logo-wit.png`, alt: 'EWOWO', ratio: 745 / 173};

export const fotograaf = 'Foto’s Zomerbar 2026: © Mauro Smismans';

export const dj = {
  naam: 'EWOWO',
  echteNaam: 'Ewoud Van Biesen',
  slogan: 'Drum & bass, garage en commerciële bangers.',
  intro:
    'Veelzijdig DJ met een scherp gevoel voor energie. Van drum & bass tot garage en catchy commerciële bangers, ewowo fixt het wel.',
  // positie: welk deel van de foto zichtbaar blijft als hij wordt bijgesneden (links/boven = 0%).
  heroFoto: {
    src: cl('v1783339134/7_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_ghg7w9.jpg', 2000),
    alt: 'EWOWO achter de decks in paars licht, met publiek op de voorgrond',
    positie: '50% 58%',
  },
  portret: {
    src: cl('v1783339437/2_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_mc1ugy.jpg', 1200),
    alt: 'EWOWO aan de draaitafels, met lichtstrepen door een lange belichting',
    positie: '50% 35%',
  },
  genres: ['Drum & bass', 'Garage', 'Commercieel'],
  kenmerken: ['Energy', 'Vibes', 'Allrounder'],
  bio: [
    'Winnaar van de Zomerbar Chiro DJ-contest 2026 en finalist van Roozekes DnB. Of het nu een fuif, een bar of een contest is: de dansvloer blijft vol.',
  ],
};

// Mixes: elke set krijgt een eigen speler op de pagina, nieuwste eerst.
// Een nieuwe mix toevoegen: plak de link van de track in url, vul titel, jaar en (optioneel) genre en omschrijving in.
const soundcloud = 'https://soundcloud.com/user-390911959';
export const soundcloudProfiel = soundcloud;
const speler = (url) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`;
export const mixes = [
  {
    titel: 'Beetleback-academy contest',
    jaar: 2026,
    genre: '',
    omschrijving: 'Mijn set voor de Beetleback-academy contest.',
    url: `${soundcloud}/beetleback-academy-contest`,
  },
].map((m) => ({...m, embedUrl: speler(m.url)}));

// Instagram: de posts die in de strip staan, nieuwste eerst.
// Een post toevoegen: open hem op Instagram, kopieer de code uit de link (instagram.com/p/<code>/) en zet hem vooraan.
export const instagram = {
  profiel: 'https://www.instagram.com/_ewowo_/',
  handle: '@_ewowo_',
  posts: ['DepZZ4XILkr', 'DeehVjVoWko', 'Dai2VmdjKNl', 'DZ71Syygvi-', 'DWqqJ3JjA8e', 'DJgl8vcCkyA'],
};

// Komende optredens: datum als JJJJ-MM-DD. Voorbije data verdwijnen vanzelf uit deze lijst.
export const optredens = [];

// Ervaring: eerdere optredens en prijzen, nieuwste eerst.
export const ervaring = [
  {jaar: 2026, titel: 'Nacht van de Jeugdbeweging Lebbeke'},
  {jaar: 2026, titel: 'NVDJ Dendermonde'},
  {jaar: 2026, titel: 'Zomerbar Chiro DJ-contest', notitie: 'Winnaar'},
  {jaar: 2026, titel: 'Scouts en Gisten'},
  {jaar: 2026, titel: 'Roozekes DnB', notitie: 'Finalist'},
  {jaar: 2025, titel: 'Scouts en Gisten'},
  {jaar: 2025, titel: 'Fonteinbar Scouts Lebbeke'},
  {jaar: 2025, titel: 'Districtsfuif District Land van Aymon'},
];

export const fotos = [
  {src: cl('v1783340354/11_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_yiren0.jpg'), alt: 'EWOWO draait op Zomerbar 2026 in groen licht'},
  {src: cl('v1783339195/dsdsdsdsds_ugyrlr.png'), alt: 'EWOWO achter de draaitafels'},
  {src: cl('v1783340356/E0-2IFvN_prxpgp.jpg'), alt: 'Sfeerbeeld van een set'},
  {src: cl('v1783340355/JqwQiMGD_gz0off.jpg'), alt: 'EWOWO tijdens een optreden'},
  {src: cl('v1783340364/ODZ7RdLi_srdvkb.jpg'), alt: 'Publiek tijdens een set van EWOWO'},
  {src: cl('v1783340394/303d5b02-0bd1-4c23-8700-740a8dc6d8ae_z3dene.jpg'), alt: 'EWOWO in actie'},
  {src: cl('v1783340561/w_jqW4nM_dahict.jpg'), alt: 'Sfeerfoto van een optreden'},
];

export const boekingen = {
  email: 'ewowo@outlook.be',
  tekst: 'Voor fuiven, bars, feesten en evenementen. Fee op aanvraag: stuur een mailtje met datum, locatie en soort event.',
};

// Laat een url leeg om die social weg te laten.
export const socials = [
  {naam: 'Instagram', handle: '@_ewowo_', url: 'https://www.instagram.com/_ewowo_/'},
  {naam: 'SoundCloud', handle: 'DJ ewowo', url: soundcloud},
  {naam: 'DJ Collectief', handle: 'djcollectief.be', url: 'https://djcollectief.be/'},
];
