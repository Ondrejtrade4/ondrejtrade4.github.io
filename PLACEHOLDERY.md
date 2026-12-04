# Podklady potřebné od klienta

Tento soubor uvádí veškerý obsah, který je na webu zatím označen jako [PLACEHOLDER] a musí dodat klient Ondřej Malý.

---

## 1. Fotografie

### Portrétní foto (hero + sekce O mně)
- **Formát:** min. 1200 × 1600 px, verticální (na výšku), profesionální
- **Obsah:** Ondřej Malý sám, čistý nebo nenápadný background, přirozené světlo
- **Jak bude použito:** Hlavní hero sekce na homepage, sekce O mně
- **Dodat jako:** JPG/PNG/WebP, budeme konvertovat na WebP

### Případně další fotky
- Fotka z coachingového sezení (anonymizovaná nebo s povolením klienta)
- Fotka pracovního zázemí / místa kde probíhají sezení

---

## 2. Ceny

Každý formát spolupráce potřebuje finální cenu v Kč:

| Formát | Soubor | Pole |
|--------|--------|------|
| Konzultace (60 min) | `src/content/programs/konzultace.md` | `price:` |
| Pravidelný coaching (měsíčně) | `src/content/programs/coaching.md` | `price:`, `priceNote:` |
| Intenzivní program | `src/content/programs/intenzivni.md` | `price:`, `priceNote:` |

Příklady formátu:
```
price: "4 500 Kč"
priceNote: "/ 60 min"
```
nebo
```
price: "od 12 000 Kč"
priceNote: "/ měsíc"
```

---

## 3. Bio / Osobní text

Sekce **O mně** (`/o-mne/`) potřebuje:
- Krátké bio (3–5 odstavců): zázemí, jak se Ondřej dostal k performance coachingu, s kým pracuje a proč
- Case study nebo 2–3 konkrétní příklady (anonymizované), kde byl coaching klíčový
- Certifikace nebo formální vzdělání (pokud má)
- Jaký je jeho styl a hodnoty

---

## 4. Recenze / reference klientů

Pro sekci Reference na stránce `/o-mne/` nebo na stránkách oblastí:
- Minimálně 3–5 recenzí od reálných klientů
- Formát: jméno (nebo křestní jméno + iniciála příjmení), pozice/obor, citát (2–4 věty), souhlas se zveřejněním

---

## 5. Kontaktní údaje

Aktuálně jsou na webu placeholder hodnoty:
- **Telefon:** doplnit reálné číslo do `src/i18n/cs.ts` (pole `footer`) a na stránce `/kontakt/`
- **E-mail:** doplnit pracovní e-mail
- **Adresa:** pokud probíhají sezení fyzicky, uvést město/adresu

---

## 6. Sociální sítě

- **LinkedIn:** URL profilu (vložit do `src/i18n/cs.ts` → `footer.social`)
- **Instagram:** URL profilu (pokud existuje)

---

## 7. Právní dokumenty

Stránky `/gdpr/`, `/obchodni-podminky/` a `/disclaimer/` jsou připraveny jako prázdné šablony:
- **GDPR / Ochrana osobních údajů:** text zpracuje právník nebo použít generátor pro OSVČ
- **Obchodní podmínky:** pro coaching jako OSVČ
- **Disclaimer:** pro trading coaching (zákonná povinnost – není investiční poradenství)
  - Základ je už na webu ve footeru, potřebuje rozšíření na celou stránku

---

## 8. Doména

- **Plánovaná doména:** `ondrejmaly.cz` (nebo jiná?)
- Doménu je třeba nasměrovat na GitHub Pages (Settings → Pages → Custom domain), zařídí studio

---

## Jak dodat podklady

E-mailem nebo přes sdílené úložiště (Disk/Dropbox). Fotky neposílat přes WhatsApp — kvůli kompresi.
