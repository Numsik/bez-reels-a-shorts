// Okénko pod ikonou. Jen ukládá nastavení, na stránkách si ho common.js přečte sám.
const MINUTE = 60_000;
const PAUSE_MINUTES = 15;
const WAIT_MINUTES = 5;   // jak dlouho se čeká, než jde něco vypnout
const READY_MINUTES = 10; // jak dlouho po odpočtu to jde potvrdit, pak se musí čekat znovu

// Co jde vypnout, a jak se na to okénko zeptá
const QUESTIONS = {
  instagram: { question: 'Fakt chceš zpátky Reels?', verb: 'Vypnout', save: () => ({ instagram: false }) },
  youtube: { question: 'Fakt chceš zpátky Shorts?', verb: 'Vypnout', save: () => ({ youtube: false }) },
  pause: {
    question: `Fakt chceš všechno na ${PAUSE_MINUTES} minut povolit?`,
    verb: 'Povolit',
    save: () => ({ pauseUntil: Date.now() + PAUSE_MINUTES * MINUTE }),
  },
};

const $ = id => document.getElementById(id);
const sites = $('sites');
const pause = $('pause');
let request = null; // rozběhnutý odpočet: { what, readyAt }
let paused = false;
let timer;

const clock = time => new Date(time).toLocaleTimeString('cs', { hour: 'numeric', minute: '2-digit' });
const countdown = ms => {
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

// Odpočet je uložený jako čas konce, takže běží i se zavřeným okénkem.
const ask = what => chrome.storage.local.set({ request: { what, readyAt: Date.now() + WAIT_MINUTES * MINUTE } });

async function render() {
  const saved = await chrome.storage.local.get({ instagram: true, youtube: true, pauseUntil: 0, request: null });
  const now = Date.now();
  for (const input of sites.elements) input.checked = saved[input.name];

  const expiresAt = saved.request && saved.request.readyAt + READY_MINUTES * MINUTE;
  request = expiresAt > now ? saved.request : null;
  const wasAsking = !$('confirm').hidden;
  $('confirm').hidden = !request;
  $('main').hidden = !!request;
  clearTimeout(timer);

  if (request) {
    const { question, verb } = QUESTIONS[request.what];
    const wait = request.readyAt - now;
    $('question').textContent = question;
    $('hint').textContent = wait > 0
      ? 'Okénko můžeš zavřít, odpočet běží dál.'
      : `Teď to jde. Po ${clock(expiresAt)} by se čekalo znovu.`;
    $('allow').disabled = wait > 0;
    $('allow').textContent = wait > 0 ? `${verb} za ${countdown(wait)}` : verb;
    if (!wasAsking) $('keep').focus();
    timer = setTimeout(render, wait > 0 ? wait % 1000 || 1000 : expiresAt - now);
    return;
  }

  const pauseLeft = saved.pauseUntil - now;
  paused = pauseLeft > 0;
  sites.disabled = paused;
  $('note').textContent = paused ? `Do ${clock(saved.pauseUntil)} je všechno povolené, pak se to samo zase zapne.` : '';
  pause.textContent = paused ? 'Zapnout hned' : `Povolit na ${PAUSE_MINUTES} minut`;
  pause.hidden = !paused && !saved.instagram && !saved.youtube; // není co povolovat
  if (paused) timer = setTimeout(render, pauseLeft);
}

// Zapnout jde hned, vypnout až po odpočtu.
sites.addEventListener('change', ({ target }) => {
  if (target.checked) {
    chrome.storage.local.set({ [target.name]: true });
  } else {
    target.checked = true;
    ask(target.name);
  }
});
pause.addEventListener('click', () => {
  if (paused) chrome.storage.local.set({ pauseUntil: 0 });
  else ask('pause');
});
$('keep').addEventListener('click', () => chrome.storage.local.set({ request: null }));
$('allow').addEventListener('click', () => {
  if (request && Date.now() >= request.readyAt) {
    chrome.storage.local.set({ ...QUESTIONS[request.what].save(), request: null });
  }
});
chrome.storage.onChanged.addListener(render);

await render();
// Nejdřív vykresli skutečný stav a teprve pak povol přechody, ať se přepínače při otevření nehýbou.
document.body.getBoundingClientRect();
document.body.classList.remove('loading');
