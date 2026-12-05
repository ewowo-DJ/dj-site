// Luistert naar de SoundCloud-spelers op de pagina (via SoundCloud's Widget API) en meldt
// aan de rest van de site of er muziek speelt: het event 'ewowo-muziek' met {speelt, titel}.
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

const meld = (speelt, titel = '') => window.dispatchEvent(new CustomEvent('ewowo-muziek', {detail: {speelt, titel}}));

export function startMuziekLuisteraar() {
  let weg = false;
  laadApi()
    .then((SC) => {
      if (weg) return;
      document.querySelectorAll('iframe[src*="w.soundcloud.com/player"]').forEach((el) => {
        const w = SC.Widget(el);
        const titel = el.dataset.titel || '';
        w.bind(SC.Widget.Events.PLAY, () => meld(true, titel));
        w.bind(SC.Widget.Events.PAUSE, () => meld(false));
        w.bind(SC.Widget.Events.FINISH, () => meld(false));
      });
    })
    .catch(() => {});
  return () => {
    weg = true;
  };
}
