// Okénko pod ikonou. Jen ukládá nastavení, na stránkách si ho common.js přečte sám.
const PAUSE_MINUTES = 15;
const sites = document.getElementById('sites');
const note = document.getElementById('note');
const pause = document.getElementById('pause');
let paused = false;
let timer;

async function render() {
  const saved = await chrome.storage.local.get({ instagram: true, youtube: true, pauseUntil: 0 });
  for (const input of sites.elements) input.checked = saved[input.name];

  const pauseLeft = saved.pauseUntil - Date.now();
  const end = new Date(saved.pauseUntil).toLocaleTimeString('cs', { hour: 'numeric', minute: '2-digit' });
  paused = pauseLeft > 0;
  sites.disabled = paused;
  note.textContent = paused ? `Do ${end} je všechno povolené, pak se to samo zase zapne.` : '';
  pause.textContent = paused ? 'Zapnout hned' : `Povolit na ${PAUSE_MINUTES} minut`;
  pause.hidden = !paused && !saved.instagram && !saved.youtube; // není co povolovat

  clearTimeout(timer);
  if (paused) timer = setTimeout(render, pauseLeft);
}

sites.addEventListener('change', ({ target }) => {
  chrome.storage.local.set({ [target.name]: target.checked });
});
pause.addEventListener('click', () => {
  chrome.storage.local.set({ pauseUntil: paused ? 0 : Date.now() + PAUSE_MINUTES * 60_000 });
});
chrome.storage.onChanged.addListener(render);

await render();
// Nejdřív vykresli skutečný stav a teprve pak povol přechody, ať se přepínače při otevření nehýbou.
document.body.getBoundingClientRect();
document.body.classList.remove('loading');
