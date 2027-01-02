# Bez Reels a Shorts

Rozšíření do Chromu na počítači. Na Instagramu schová Reels a v Hledat nechá jen vyhledávání, na YouTube schová Shorts. Zprávy, příběhy a běžná videa zůstanou.

**[Stáhnout ZIP](https://numsik.github.io/bez-reels-a-shorts/bez-reels-a-shorts.zip)** · [Web s ukázkou](https://numsik.github.io/bez-reels-a-shorts/)

## Jak ho přidat do Chromu

1. Stáhni ZIP a rozbal ho. Vznikne složka `bez-reels-a-shorts`.
2. Přesuň ji někam, kde zůstane, třeba do Dokumentů. Chrome z ní rozšíření pořád čte, takže když ji smažeš, přestane fungovat.
3. Napiš v Chromu do adresního řádku `chrome://extensions` a dej Enter.
4. Vpravo nahoře zapni **Režim pro vývojáře** a nech ho zapnutý. Bez něj může Chrome ručně přidaná rozšíření vypnout.
5. Vlevo nahoře klikni na **Načíst rozbalené** a vyber složku `bez-reels-a-shorts`.

![Stránka Rozšíření: vpravo nahoře přepínač Režim pro vývojáře, vlevo tlačítko Načíst rozbalené](docs/img/pridani.png)

Když se to povede, otevře se stránka „Hotovo, běží to“. Karty s Instagramem a YouTube obnovovat nemusíš.

V anglickém Chromu hledej **Developer mode** a **Load unpacked**.

## Jak se používá

Po přidání nemusíš nic nastavovat, schovává se hned. Když chceš něco změnit, klikni na ikonu rozšíření vpravo nahoře. Pokud ji nevidíš, je pod ikonou puzzle a špendlíkem si ji připneš na lištu.

![Okénko rozšíření: dva přepínače a tlačítko Povolit na 15 minut, vedle otázka „Fakt chceš zpátky Reels?“ s odpočtem a nakonec okénko během pauzy](docs/img/okenko.png)

- **Instagram bez Reels** a **YouTube bez Shorts** vypneš a zapneš každý zvlášť.
- **Povolit na 15 minut** všechno na chvíli ukáže a pak se to samo zase schová. Dřív to vrátíš tlačítkem **Zapnout hned**.
- **Vypnout ani povolit to nejde hned.** Okénko se nejdřív zeptá, jestli to fakt chceš, a začne odpočítávat 5 minut. Odpočet běží, i když okénko zavřeš. Potom máš 10 minut na potvrzení, jinak se čeká znovu. Zapnout to jde vždycky hned.

## Co zmizí a co zůstane

| | Zmizí | Zůstane |
|---|---|---|
| **Instagram** | Reels v menu i na profilech, mřížka videí pod vyhledáváním | vyhledávání, domovská stránka i s videi mezi příspěvky, příběhy, zprávy |
| **YouTube** | Shorts v menu, na domovské stránce, v odběrech, ve vyhledávání, na kanálech a vedle videí | všechna běžná videa |

Když ti někdo pošle odkaz na konkrétní Reel nebo Short, otevře se jako obyčejný příspěvek nebo video, bez dalšího scrollování.

## Když něco nejde

- **Chrome píše, že chybí manifest.** Vybraná je jiná složka. Správná je ta, ve které je přímo soubor `manifest.json`.
- **Chybí tlačítko Načíst rozbalené.** Není zapnutý Režim pro vývojáře.
- **Rozšíření přestalo fungovat.** Zkontroluj, že složka je pořád na svém místě a Režim pro vývojáře je zapnutý.
- **Reels nebo Shorts se někde zase objevily.** Instagram a YouTube svoje stránky občas předělají. [Napiš sem](https://github.com/Numsik/bez-reels-a-shorts/issues), kde je vidíš.

## Nová verze a odebrání

Novou verzi stáhni a přidej stejně jako první. Nahradí tu starou a přepínače zůstanou, jak byly.

Odebereš ho na stránce `chrome://extensions` tlačítkem **Odebrat**. Potom můžeš smazat i složku.

## Soukromí

Rozšíření běží jen na instagram.com a youtube.com. Pamatuje si jen přepínače, pauzu a odpočet, a to přímo v Chromu. Nikam nic neposílá.

Není nijak spojené s Instagramem ani YouTube.

## Pro vývojáře

- `bez-reels-a-shorts/` – samotné rozšíření
  - `common.js` čte přepínače a hlídá adresu stránky, `instagram.*` a `youtube.*` říkají, co na kterém webu schovat
  - `popup.*` je okénko pod ikonou, `welcome.html` se ukáže po přidání, vzhled obou je v `ui.css`
  - `background.js` pustí rozšíření i v kartách, které už jsou otevřené
- `docs/` – stránka na GitHub Pages, ZIP ke stažení a obrázky do tohohle návodu

Po úpravě zvyš v `manifest.json` číslo verze. ZIP na stránce se sám neobnoví, zabal ho znovu (`manifest.json` musí být v ZIPu úplně nahoře, jinak ho Chrome přetažením nevezme):

```bash
cd bez-reels-a-shorts && rm ../docs/bez-reels-a-shorts.zip && zip -r -X ../docs/bez-reels-a-shorts.zip . -x '*.DS_Store'
```
