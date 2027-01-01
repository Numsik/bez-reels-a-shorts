// Společné pro Instagram i YouTube: čte přepínače z okénka pod ikonou a hlídá adresu stránky.
//   site        název přepínače ('instagram' nebo 'youtube')
//   redirectFor kam poslat místo dané adresy (null = stránka je v pořádku)
//   update      co ještě na stránce nastavit, dostane true/false podle toho, jestli je zapnuto
function guard(site, redirectFor, update = () => {}) {
  let on = false;
  let leaving = false;
  let timer;

  // Po aktualizaci rozšíření zůstane v otevřené kartě stará kopie skriptu. Ta už nesmí nic dělat.
  const isOld = () => !chrome.runtime?.id;

  function check() {
    if (leaving || isOld()) return;
    const target = on && redirectFor(location.pathname);
    if (target) {
      leaving = true;
      location.replace(target);
    } else {
      update(on);
    }
  }

  async function refresh() {
    if (isOld()) return;
    const saved = await chrome.storage.local.get({ [site]: true, pauseUntil: 0 });
    const pauseLeft = saved.pauseUntil - Date.now();
    on = saved[site] && pauseLeft <= 0;
    // Bez téhle značky platí styly v CSS. Díky tomu schovávají hned, ještě než se nastavení načte.
    document.documentElement.toggleAttribute('data-guard-off', !on);

    clearTimeout(timer);
    if (pauseLeft > 0) timer = setTimeout(refresh, pauseLeft);
    check();
  }

  refresh();
  chrome.storage.onChanged.addListener(refresh);
  // Oba weby přepínají stránky bez znovunačtení, proto adresu hlídáme pořád.
  navigation.addEventListener('currententrychange', check);
  // Uspaný počítač zastaví i časovač pauzy, tak ji po návratu na kartu zkontroluj znovu.
  document.addEventListener('visibilitychange', refresh);
  // Návrat tlačítkem Zpět může stránku obnovit z paměti i s nastaveným leaving.
  addEventListener('pageshow', () => {
    leaving = false;
    refresh();
  });
}
