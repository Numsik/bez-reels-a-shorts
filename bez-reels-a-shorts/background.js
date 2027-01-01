// Po přidání nebo aktualizaci pusť rozšíření i v kartách, které už jsou otevřené, ať se nemusí obnovovat.
chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason !== 'install' && reason !== 'update') return;

  for (const { matches, css, js } of chrome.runtime.getManifest().content_scripts) {
    for (const { id: tabId } of await chrome.tabs.query({ url: matches })) {
      // Uspaná nebo nenačtená karta skript nepřijme. Nevadí, dostane ho při načtení.
      chrome.scripting.insertCSS({ target: { tabId }, files: css }).catch(() => {});
      chrome.scripting.executeScript({ target: { tabId }, files: js }).catch(() => {});
    }
  }

  if (reason === 'install') chrome.tabs.create({ url: 'welcome.html' });
});
