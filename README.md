# Bez Reels a Shorts

Rozšíření do Chromu. Na Instagramu schová Reels a v Hledat nechá jen vyhledávání, na YouTube schová Shorts.

**Stažení a návod k instalaci:** https://numsik.github.io/bez-reels-a-shorts/

## Co je kde

- `bez-reels-a-shorts/` – samotné rozšíření, tuhle složku načteš do Chromu
- `docs/` – stránka na GitHub Pages a ZIP ke stažení

## Když rozšíření upravíš

ZIP na stránce se sám neobnoví, zabal ho znovu:

```bash
rm docs/bez-reels-a-shorts.zip && zip -r -X docs/bez-reels-a-shorts.zip bez-reels-a-shorts -x '*.DS_Store'
```
