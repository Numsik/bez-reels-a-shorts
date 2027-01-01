// Kam poslat místo téhle adresy (null = stránka je v pořádku).
function redirectFor(path) {
  // Jeden konkrétní Short otevři jako normální video.
  const short = path.match(/^\/shorts\/([\w-]+)/);
  if (short) return `/watch?v=${short[1]}`;
  if (/^\/shorts\/?$/.test(path)) return '/';

  // Záložka Shorts na kanálu nebo hashtagu: /@kanal/shorts → /@kanal
  const tab = path.match(/^(\/.+)\/shorts\/?$/);
  return tab ? tab[1] : null;
}

let leaving = false;

function check() {
  if (leaving) return;
  const target = redirectFor(location.pathname);
  if (!target) return;
  leaving = true;
  location.replace(target);
}

check();
// YouTube přepíná stránky bez znovunačtení, proto adresu hlídáme pořád.
navigation.addEventListener('currententrychange', check);
// Návrat tlačítkem Zpět může stránku obnovit z paměti i s nastaveným leaving.
addEventListener('pageshow', () => {
  leaving = false;
  check();
});

// Filtr „Shorts“ nad výsledky hledání se dá poznat jen podle textu, a to CSS neumí.
// Musí pryč: ukázal by samé schované Shorts a YouTube by na pozadí načítal další
// a další pořád dokola.
function markShortsFilter() {
  for (const chip of document.querySelectorAll('yt-chip-cloud-chip-renderer')) {
    chip.toggleAttribute('data-shorts-filter', chip.textContent.trim() === 'Shorts');
  }
}

new MutationObserver(markShortsFilter).observe(document, {
  childList: true,
  characterData: true,
  subtree: true,
});
