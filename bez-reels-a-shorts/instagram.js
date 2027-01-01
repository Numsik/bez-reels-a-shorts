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

guard('instagram', redirectFor, on => {
  // Podle téhle značky instagram.css pozná, že jsme v Hledat.
  const isSearch = /^\/explore\/?$/.test(location.pathname);
  document.documentElement.toggleAttribute('data-only-search', on && isSearch);
});
