// Kam poslat místo téhle adresy (null = stránka je v pořádku).
function redirectFor(path) {
  const [, first, second] = path.split('/');

  if (first === 'reel' || first === 'reels') {
    // /reel/ID i /reels/ID spustí nekonečný feed, /p/ID ukáže jen to jedno video.
    const isVideo = second && second !== 'audio';
    return isVideo ? `/p/${second}/` : '/';
  }

  // Záložka Reels na profilu: /uzivatel/reels/ → /uzivatel/
  return second === 'reels' ? `/${first}/` : null;
}

let leaving = false;

function check() {
  if (leaving) return;

  const target = redirectFor(location.pathname);
  if (target) {
    leaving = true;
    location.replace(target);
    return;
  }

  // Podle téhle značky instagram.css pozná, že jsme v Hledat.
  const isSearch = /^\/explore\/?$/.test(location.pathname);
  document.documentElement.toggleAttribute('data-only-search', isSearch);
}

check();
// Instagram přepíná stránky bez znovunačtení, proto adresu hlídáme pořád.
navigation.addEventListener('currententrychange', check);
// Návrat tlačítkem Zpět může stránku obnovit z paměti i s nastaveným leaving.
addEventListener('pageshow', () => {
  leaving = false;
  check();
});
