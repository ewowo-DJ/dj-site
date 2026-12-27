// Alle tekst, links en foto's van de site staan hier.
// Pas dit bestand aan; de pagina's hoeven niet te veranderen.

import mixesData from './data/mixes.json';
import instagramData from './data/instagram.json';
import tiktokData from './data/tiktok.json';
import optredensData from './data/optredens.json';
import ervaringData from './data/ervaring.json';
import fotosData from './data/fotos.json';
import back2backData from './data/back2back.json';
import setupData from './data/setup.json';

// Foto's staan op je Cloudinary-account (dezelfde als op djcollectief.be).
// cl() vraagt een verkleinde, snel ladende versie op.
// uitsnede: optioneel, eerst een stuk uit de foto knippen (bv. 'c_crop,w_0.5,h_0.75,x_0.38,y_0.17/').
const cl = (pad, breedte = 1600, uitsnede = '') =>
  `https://res.cloudinary.com/devasysdf/image/upload/${uitsnede}w_${breedte},q_auto,f_auto/${pad}`;
// Dezelfde foto in een paar breedtes, zodat een telefoon geen foto van 2000 pixels laadt.
const srcSet = (pad, breedtes) => breedtes.map((b) => `${cl(pad, b)} ${b}w`).join(', ');

// Je logo, wit op transparant (public/logo/). Verhouding 745 × 173.
export const logo = {src: `${import.meta.env.BASE_URL}logo/ewowo-logo-wit.png`, alt: 'EWOWO', ratio: 745 / 173};

export const fotograaf = 'Foto’s Zomerbar 2026: © Mauro Smismans';

export const dj = {
  naam: 'EWOWO',
  echteNaam: 'Ewoud Van Biesen',
  slogan: 'Drum & bass, house, garage en commerciële bangers.',
  intro:
    'Veelzijdig DJ met een scherp gevoel voor energie. Van drum & bass tot garage en catchy commerciële bangers, ewowo fixt het wel.',
  // positie: welk deel van de foto zichtbaar blijft als hij wordt bijgesneden (links/boven = 0%).
  heroFoto: {
    src: cl('v1783339134/7_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_ghg7w9.jpg', 2000),
    srcSet: srcSet('v1783339134/7_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_ghg7w9.jpg', [800, 1400, 2000]),
    alt: 'EWOWO achter de decks in paars licht, met publiek op de voorgrond',
    positie: '50% 58%',
  },
  portret: {
    src: cl('v1783339437/2_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_mc1ugy.jpg', 1200),
    srcSet: srcSet('v1783339437/2_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_mc1ugy.jpg', [600, 1200]),
    alt: 'EWOWO aan de draaitafels, met lichtstrepen door een lange belichting',
    positie: '50% 35%',
  },
  genres: ['Drum & bass', 'House', 'Garage', 'Commercieel'],
  kenmerken: ['Energy', 'Vibes', 'Allrounder'],
  bio: [
    'Winnaar van de Zomerbar Chiro HK DJ-contest 2026 en finalist van Roozekes DnB. Of het nu een fuif, een bar of een contest is: de dansvloer blijft vol.',
  ],
};

// De lijsten hieronder staan in src/data/*.json, zodat je ze zonder code kunt aanpassen
// via Pages CMS (app.pagescms.org, zie .pages.yml). Hier worden ze alleen klaargezet voor de pagina.

const soundcloud = 'https://soundcloud.com/user-390911959';
export const soundcloudProfiel = soundcloud;
const speler = (url) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`;

// Mixes, nieuwste eerst: elke set krijgt een eigen speler.
export const mixes = mixesData.filter((m) => m.url).map((m) => ({...m, embedUrl: speler(m.url)}));

// Instagram: de posts in de strip, nieuwste eerst. Een link als instagram.com/p/<code>/ of /reel/<code>/.
export const instagram = {
  profiel: 'https://www.instagram.com/_ewowo_/',
  handle: '@_ewowo_',
  posts: instagramData.map((p) => (p.link || '').match(/\/(?:p|reel)\/([^/?#]+)/)?.[1]).filter(Boolean),
};

// TikTok: video-links als tiktok.com/@naam/video/<nummer>. Leeg = de sectie staat niet op de site.
export const tiktok = tiktokData.map((t) => (t.link || '').match(/video\/(\d+)/)?.[1]).filter(Boolean);

// Komende optredens: datum als JJJJ-MM-DD. Voorbije data verdwijnen vanzelf uit deze lijst.
export const optredens = optredensData.filter((o) => o.datum && o.locatie);

// Ervaring: eerdere optredens en prijzen, nieuwste eerst. notitie: leeg, Winnaar of Finalist.
export const ervaring = ervaringData.filter((e) => e.titel);

// Foto's: het pad op Cloudinary (alles na /upload/), de eerste twee staan groot.
export const fotos = fotosData.filter((f) => f.pad).map((f) => ({src: cl(f.pad), klein: cl(f.pad, 640), srcSet: srcSet(f.pad, [640, 1000, 1600]), alt: f.alt}));

// De vaste foto in elke letter van het grote logo: E, W, O, W, O (paden op Cloudinary, zoals in fotos.json).
export const letterFotos = [
  // Bijgesneden, zodat het gezicht in het middelste streepje van de E valt.
  cl('v1783340354/11_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_yiren0.jpg', 640, 'c_crop,w_0.5,h_0.75,x_0.38,y_0.17/'),
  cl('v1783340355/JqwQiMGD_gz0off.jpg', 640),
  cl('v1783339437/2_Zomerbar2026_ChiroHK_Z_Copyright2026Mauro_Smismans_mc1ugy.jpg', 640),
  cl('v1783340364/ODZ7RdLi_srdvkb.jpg', 640),
  cl('v1783340356/E0-2IFvN_prxpgp.jpg', 640),
];

// Back2back: dj's waarmee je samen draait. Leeg = de sectie staat niet op de site.
// logo (bestand in public/), instagram (zonder @), foto (pad op Cloudinary) en notitie mogen leeg blijven.
export const back2back = back2backData
  .filter((d) => d.naam)
  .map((d) => ({...d, link: d.instagram ? `https://www.instagram.com/${d.instagram.replace(/^@/, '')}/` : '', handle: d.instagram ? `@${d.instagram.replace(/^@/, '')}` : '', foto: d.foto ? cl(d.foto, 640) : ''}));

// Achter de decks: je materiaal. Leeg = de sectie staat niet op de site.
export const setup = setupData.filter((s) => s.onderdeel && s.model);

export const boekingen = {
  email: 'ewowo@outlook.be',
  // Opent meteen een gesprek met je op Instagram.
  instagramDm: 'https://ig.me/m/_ewowo_',
  tekst: 'Voor fuiven, bars, feesten en evenementen. Fee op aanvraag: stuur een mailtje of een DM met datum, locatie en soort event.',
};

// Laat een url leeg om die social weg te laten.
export const socials = [
  {naam: 'Instagram', handle: '@_ewowo_', url: 'https://www.instagram.com/_ewowo_/'},
  {naam: 'SoundCloud', handle: 'DJ ewowo', url: soundcloud},
];
