// Luistert naar de SoundCloud-spelers op de pagina (via SoundCloud's Widget API) en meldt aan de rest
// van de site wat er speelt: 'ewowo-muziek' met {speelt, titel} en 'ewowo-stand' met hoe ver de mix is (0 tot 1).
// De echte audio kan de site niet lezen (SoundCloud staat dat niet toe); alleen spelen en pauzeren.

let api = null;
function laadApi() {
  api =
    api ||
    new Promise((resolve, reject) => {
      if (window.SC?.Widget) return resolve(window.SC);
      const s = document.createElement('script');
      s.src = 'https://w.soundcloud.com/player/api.js';
      s.onload = () => resolve(window.SC);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  return api;
}

const meld = (naam, detail) => window.dispatchEvent(new CustomEvent(naam, {detail}));

// De speler die het laatst startte; de balk onderaan bedient deze.
let actief = null;
export const wissel = () => actief?.toggle();
export const pauzeer = () => actief?.pause();

export function startMuziekLuisteraar() {
  let weg = false;
  laadApi()
    .then((SC) => {
      if (weg) return;
      document.querySelectorAll('iframe[src*="w.soundcloud.com/player"]').forEach((el) => {
        const w = SC.Widget(el);
        const titel = el.dataset.titel || '';
        // Alleen de actieve speler telt: start je een tweede mix, dan komt de pauze van de eerste te laat.
        const stop = () => {
          if (actief === w) meld('ewowo-muziek', {speelt: false, titel});
        };
        w.bind(SC.Widget.Events.PLAY, () => {
          actief = w;
          meld('ewowo-muziek', {speelt: true, titel});
        });
        w.bind(SC.Widget.Events.PAUSE, stop);
        w.bind(SC.Widget.Events.FINISH, stop);
        w.bind(SC.Widget.Events.PLAY_PROGRESS, (e) => {
          if (actief === w) meld('ewowo-stand', e.relativePosition);
        });
      });
    })
    .catch(() => {});
  return () => {
    weg = true;
  };
}
