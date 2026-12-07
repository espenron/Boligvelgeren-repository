# Design: slik skal Boligvelgeren se ut

**Kilden er Figma-skissen:** https://www.figma.com/design/nEA38oH7QpME5MXIXPAOZ0/Boligvelgeren. Den er **kun til å se på**. Ikke endre, lime inn eller kopiere ting tilbake dit.

Alle verdiene under ligger som variabler i [`src/styles/tokens.css`](src/styles/tokens.css). Bruk alltid variabelen, aldri tallet.

## Skjermene i skissen

| Figma-ramme                          | Skjerm i koden (`src/screens/`)              | URL                |
| ------------------------------------ | -------------------------------------------- | ------------------ |
| 01 Prosjektoversikt                  | `project-overview-screen.tsx`                | `/`                |
| 02 Utforsk bygget                    | `building-screen.tsx`                        | `/bygget`          |
| 03 Boligliste (+ 03b, 03c sortering) | `apartment-list-screen.tsx`                  | `/boliger`         |
| 04 Filtrere                          | `filter-screen.tsx`                          | `/boliger/filter`  |
| 05 Boligdetaljer                     | `apartment-detail-screen.tsx`                | `/boliger/:id`     |
| 06 Følg solen hjem                   | `sun-screen.tsx`                             | `/boliger/:id/sol` |
| 07 Favoritter                        | `favorites-screen.tsx`                       | `/favoritter`      |
| 08 Sammenlign og ranger              | `ranking-screen.tsx`                         | `/sammenlign`      |
| 09 Send valget                       | `submit-screen.tsx`                          | `/send`            |
| 10 Bekreftelse                       | `receipt-screen.tsx`                         | `/kvittering`      |
| Slik fordeles boligene (bunnpanel)   | `components/allocation/allocation-sheet.tsx` | –                  |
| Sorter boliger (bunnpanel)           | `components/filters/sort-sheet.tsx`          | –                  |

Alle skjermene finnes nå i koden. Bildene ligger i `src/assets/images/` og er foreløpig klippet ut av en eksport av skissen (ett bilde per bygg). De byttes til originalene fra Figma senere.

## Farger

| Figma-variabel                   | CSS-variabel            | Verdi   | Brukes til                                                              |
| -------------------------------- | ----------------------- | ------- | ----------------------------------------------------------------------- |
| primary                          | `--color-primary`       | #5041a1 | Hovedknapper, aktiv fane, glidebryter, fylt hjerte                      |
| active                           | `--color-primary-light` | #eff0ff | Valgt brikke (årstid, rom, klokkeslett), infobokser                     |
| ink                              | `--color-text`          | #1a1a1a | All vanlig tekst og overskrifter                                        |
| muted                            | `--color-text-muted`    | #6b6b73 | Hjelpetekst, etiketter, «eksempeldata»                                  |
| surface                          | `--color-surface`       | #f6f6f8 | Kort, knapper som ikke er valgt, faktabokser                            |
| white                            | `--color-background`    | #ffffff | Bakgrunnen på skjermen                                                  |
| border                           | `--color-border`        | #dddee6 | Skillelinjer og kanter                                                  |
| sunlight                         | `--color-sun`           | #ffe29a | Direkte sol i rommodellen. Bare til sol                                 |
| (oransje linje under toppfeltet) | `--color-brand-eier`    | #f26b1d | EIER-linja og sol-ikonet. Fargen er lest av skjermbildet, sjekk i Figma |

På datamaskin vises appen som en telefon midt på skjermen, på grå bakgrunn (`--color-desktop-backdrop`, `--radius-phone`).

## Form og avstand

- **Mobil først:** rammene er 393 × 852 (iPhone). Innholdet har 16 px marg på sidene (`--space-4`). Test alltid i mobilbredde.
- **Faste deler:** toppfelt (64 px) med tilbakepil og «Solhagen», og bunnavigasjon med tre faner: **Utforsk, Favoritter, Sammenlign**.
- **Kort og bokser:** lys grå flate (`--color-surface`), runde hjørner (`--radius-lg`), ingen skygge.
- **Knapper:** hovedknapp i full bredde, lilla med hvit tekst, 52 px høy (`--radius-md`). Valgbrikker (Vår/Sommer, Stue/Kjøkken, 09.00/12.00) ligger i en rad med lik bredde. Den valgte er lys lilla.
- **Boligkort:** bilde øverst med hjerte oppe til høyre, deretter «B-601 · 3 850 000 kr» i fet skrift, «1 soverom · 49 m² · 6. etasje», «5 t direkte sol · Energi B» og «eksempeldata»-linja i grått.
- **Tekst:** stor fet overskrift per skjerm («Finn din bolig», «Følg solen hjem»), vanlig tekst 16 px og hjelpetekst 14 px.

## Ikke gjør

- ❌ `color: #5041a1` eller `background: purple` → ✅ `color: var(--color-primary)`
- ❌ Gul (`--color-sun`) på knapper eller overskrifter → ✅ gult betyr bare sol
- ❌ Skygger, gradienter og nye farger «fordi det ser bra ut» → ✅ flate kort i `--color-surface`. Trengs en ny farge, legg den i `tokens.css` og her i samme PR
- ❌ Klikkbare `<div>`-er → ✅ `<button>` eller `<Link>`
- ❌ Engelsk tekst i appen («Save», «Compare») → ✅ «Lagre», «Sammenlign»
- ❌ En glidebryter som eneste måte å velge klokkeslett på → ✅ glidebryter **og** faste knapper (09.00 / 12.00 / 17.00 / 20.00). Testpersonene slet med glidebryteren på mobil
- ❌ Nye faner i bunnavigasjonen → ✅ de tre fra skissen
- ❌ Ekte bilder fra nettet eller av ekte personer → ✅ illustrasjoner som tydelig er eksempler
