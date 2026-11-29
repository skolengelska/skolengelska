# School Talk

En statisk webbplats för att träna engelska som används i skolan: dialoger, rollspel, fraser, övningar och ord. Allt läses upp med webbläsarens brittiska röst (Web Speech API), kan spelas långsamt och har svensk översättning som går att dölja.

## Struktur

- **Teman** (startsidan) är huvudvägen. Varje tema har flikarna Dialoger, Rollspel, Fraser och Träna: `#/tema/<tema>/<flik>`.
- **Träna**, **Ord** och **Grammatik** nås från flikraden längst ner (iPhone/iPad) eller menyn högst upp (dator).
- Långsam uppläsning, svensk översättning och röst finns under inställningsknappen uppe till höger.
- Gamla adresser som `#/dialoger/<tema>` skickas vidare till temasidan.

## Publicera med GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, mapp: `/ (root)`.

## Ändra innehåll

Allt innehåll (teman, dialoger, fraser och ordlistor) finns i `js/data.js`. Grammatiken finns i `js/grammar.js`.
