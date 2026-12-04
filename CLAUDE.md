# Web Ondřeje Malého — pokyny pro Clauda

Tento web si spravuje jeho majitel Ondřej Malý (performance coach). Není programátor.
Mluv s ním česky, jednoduše a bez technických výrazů. Neptej se ho na věci, které
si můžeš zjistit sám ze souborů. Tyto pokyny platí pro každou úpravu webu.

## Jak web funguje

- Astro (statický web), Node 24 (viz `.nvmrc`), hosting GitHub Pages.
- Adresa: https://ondrejtrade4.github.io (plánovaná doména ondrejmaly.cz).
- Zveřejnění: jakmile se změna dostane do větve `main`, GitHub web sám sestaví
  a zveřejní, obvykle do tří minut (záložka Actions, postup „Zveřejnění webu“).
  Nic se nenasazuje ručně.

## Kde co je

| Co | Soubor |
|----|--------|
| Texty úvodní stránky, menu, patička, formuláře, recenze | `src/i18n/cs.ts` |
| Časté otázky | `src/content/faq/faq.json` |
| Programy a ceny | `src/content/programs/*.md` |
| Oblasti (trading, sport, podnikání, osobní výkon) | `src/content/areas/*.md` |
| Podstránky | `src/pages/*.astro` |
| Sekce úvodní stránky a jejich pořadí | `src/components/sections/`, `src/pages/index.astro` |
| Obrázky a videa | `public/` |
| Barvy a písmo | `src/styles/tokens.css` |

Seznam podkladů, které na webu ještě chybí, je v `PLACEHOLDERY.md`.

## Postup u každé úpravy

1. Proveď úpravu ve vlastní pracovní větvi, ne přímo v `main`.
2. Spusť `npm install` (pokud ještě neproběhl) a `npm run build`. Musí projít bez chyb.
3. Jednou nebo dvěma větami Ondřejovi popiš, co se na webu změní. Pokud jde o text,
   ukaž mu, jak bude znít.
4. Změnu ulož (`git commit`), odešli svou větev na GitHub a vytvoř z ní pull request
   do `main`. Když pull request vytvořit nemůžeš, řekni Ondřejovi, ať klikne na
   tlačítko pro jeho vytvoření.
5. Řekni Ondřejovi, že změna je připravená a zveřejní se, až na GitHubu v pull
   requestu klikne na „Merge pull request“ a pak na „Confirm merge“. Bez toho
   se na webu nic nezmění.
6. Pokud můžeš, po sloučení ověř na adrese webu, že se změna objevila. Když tam
   ani po deseti minutách není, ať Ondřej dá vědět Martinovi ze studia.

## Pravidla

- Obrázky ukládej jako WebP, nejvýš 1600 px na šířku.
- Videa ukládej jako MP4 (H.264), nejvýš 1280 px na šířku a 20 MB na soubor.
  Ke každému videu vytvoř náhledový obrázek.
- Recenze, ceny, čísla a údaje jen skutečné, přesně podle toho, co Ondřej dodá.
  Nic nevymýšlej ani nepřikrášluj.
- Vzhled neměň, pokud o to Ondřej výslovně nepožádá.
- Nic nemaž (soubory, sekce, stránky) bez výslovného souhlasu.
- Do `.github/`, `astro.config.mjs` a `package.json` nezasahuj. Větší změny
  (nové stránky, přestavba sekcí, nové funkce) raději doporuč řešit se studiem
  a bez výslovného potvrzení je nedělej.
- Repozitář je veřejný. Nikdy do něj neukládej hesla, přístupové klíče ani
  osobní údaje klientů.
- Formuláře na stránkách Kontakt a Konzultace zatím nikam neodesílají, jen zobrazí
  potvrzení. Pokud se na ně Ondřej zeptá, řekni mu to.
- Když se po zveřejnění něco rozbije, neopravuj naslepo. Připrav pull request,
  který vrátí poslední funkční stav (`git revert`), a řekni, co se stalo.
