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

## Picture Steps (mappen `bilder/`)

Engelska genom bilder, steg för steg: en bild och en kort mening i taget, med uppläsning och övningar (välj bild, välj mening, bygg meningen, skriv). Startsidan har tre rutor: First Steps, Next Steps och Into the World.

- Innehållet finns i `bilder/js/data.js`. Varje bild beskrivs med en kort scenrad (emoji och enkla former); formatet förklaras överst i filen.
- Word Bank hämtar orden från lektionerna automatiskt.
- Höj `?v=N` på css/js i `bilder/index.html` vid ändringar, annars kan Safari visa en gammal version.
