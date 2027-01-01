# Bez Reels a Shorts

Rozšíření do Chromu. Na Instagramu schová Reels a v Hledat nechá jen vyhledávání, na YouTube schová Shorts.

**Stažení a návod k instalaci:** https://numsik.github.io/bez-reels-a-shorts/

## Co je kde

- `bez-reels-a-shorts/` – samotné rozšíření
  - `common.js` čte přepínače a hlídá adresu stránky, `instagram.*` a `youtube.*` říkají, co na kterém webu schovat
  - `popup.*` je okénko pod ikonou, `welcome.html` se ukáže po přidání, vzhled obou je v `ui.css`
  - `background.js` pustí rozšíření i v kartách, které už jsou otevřené
- `docs/` – stránka na GitHub Pages a ZIP ke stažení

## Když rozšíření upravíš

V `manifest.json` zvyš číslo verze. ZIP na stránce se sám neobnoví, zabal ho znovu (`manifest.json` musí být v ZIPu úplně nahoře, jinak ho Chrome přetažením nevezme):

```bash
cd bez-reels-a-shorts && rm ../docs/bez-reels-a-shorts.zip && zip -r -X ../docs/bez-reels-a-shorts.zip . -x '*.DS_Store'
```
