# Design: slik skal Boligvelgeren se ut

**Kilden er Figma-skissen:** https://www.figma.com/design/nEA38oH7QpME5MXIXPAOZ0/Boligvelgeren. Den er **kun til å se på**. Ikke endre, lime inn eller kopiere ting tilbake dit.

Alle verdiene under ligger som variabler i [`src/styles/tokens.css`](src/styles/tokens.css). Bruk alltid variabelen, aldri tallet.

## Skjermene i skissen

Appen er en lineær flyt med stegprikker øverst: **Start · 1 Utforsk · 2 Ranger · 3 Send · 4 Kvittering** (se `src/lib/steps.ts`). Det er ingen bunnavigasjon; stegprikkene er oversikten. Hvert steg har én hovedknapp, «Neste: …», fast nederst (`components/ui/action-footer.tsx`). Fullførte steg kan trykkes for å gå tilbake.

**Ingen scroll som utgangspunkt:** hver skjerm skal passe på én mobilskjerm (393 × 852) slik den åpner. Boliglista i Utforsk er det eneste som alltid scroller. Mer informasjon legges bak en knapp med pil (`components/ui/info-panel.tsx`): boksen ekspanderer der den står, og da er det greit at siden scroller. Bare store tabeller («Se alle nøkkeltall») åpnes som panel oppå siden. Rangering gjøres ved å dra i håndtaket med seks prikker (⠿).

| Steg                 | Figma-ramme                               | Skjerm i koden (`src/screens/`)              | URL                |
| -------------------- | ----------------------------------------- | -------------------------------------------- | ------------------ |
| Start                | 01 Prosjektoversikt                       | `project-overview-screen.tsx`                | `/`                |
| 1 Utforsk            | 03 Boligliste + 04 Filtrere (som paneler) | `apartment-list-screen.tsx`                  | `/boliger`         |
| 1 Utforsk (sidespor) | 05 Boligdetaljer                          | `apartment-detail-screen.tsx`                | `/boliger/:id`     |
| 1 Utforsk (sidespor) | 06 Følg solen hjem                        | `sun-screen.tsx`                             | `/boliger/:id/sol` |
| 2 Ranger             | 08 Sammenlign og ranger                   | `ranking-screen.tsx`                         | `/sammenlign`      |
| 3 Send               | 09 Send valget                            | `submit-screen.tsx`                          | `/send`            |
| 4 Kvittering         | 10 Bekreftelse                            | `receipt-screen.tsx`                         | `/kvittering`      |
| –                    | Slik fordeles boligene (bunnpanel)        | `components/allocation/allocation-sheet.tsx` | –                  |
| –                    | Sorter boliger (bunnpanel)                | `components/filters/sort-sheet.tsx`          | –                  |

Ramme 02 (Utforsk bygget) og 07 (Favoritter) er slått inn i Utforsk: etasje er et filter, og favorittene (2–3) vises i en fast linje nederst. Gamle lenker (`/bygget`, `/favoritter`, `/boliger/filter`) sender til `/boliger`.

Alle skjermene finnes nå i koden. Bildene ligger i `src/assets/images/`. Stuebildet er klippet ut av en eksport av skissen (ett per bygg). Kjøkken, soverom og bad (`rooms/<bolig>-<rom>.jpg`, ett sett per bolig) er KI-genererte eksempelbilder laget i Figma; de viser ingen ekte boliger.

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

På datamaskin vises appen som en telefon midt på skjermen, på grå bakgrunn (`--color-desktop-backdrop`, `--radius-phone`). Bunnpaneler og dialoger åpnes inne i telefonen. På mobil fyller appen hele skjermen, uten telefonramme.

## Form og avstand

- **Mobil først:** rammene er 393 × 852 (iPhone). Innholdet har 16 px marg på sidene (`--space-4`). Test alltid i mobilbredde.
- **Faste deler:** toppfelt (64 px) med tilbakepil og «Solhagen», og stegprikker under. Ingen bunnavigasjon.
- **Kort og bokser:** lys grå flate (`--color-surface`), runde hjørner (`--radius-lg`), ingen skygge.
- **Knapper:** hovedknapp i full bredde, lilla med hvit tekst, 52 px høy (`--radius-md`). Valgbrikker (Vår/Sommer, Stue/Kjøkken, 09.00/12.00) ligger i en rad med lik bredde. Den valgte er lys lilla.
- **Boligkort (Utforsk):** kompakt rad, så 4–5 boliger synes samtidig: lite bilde til venstre, «B-601 · 3 850 000 kr» i fet skrift, «1 soverom · 49 m² · 6. etg.», «☀ 5 t sol i juni · Energi B» i grått, og hjertet som egen knapp til høyre. «Eksempeldata» står én gang over lista.
- **Tekst:** stor fet overskrift per skjerm («Finn din bolig», «Følg solen hjem»), vanlig tekst 16 px og hjelpetekst 14 px.

## Ikke gjør

- ❌ `color: #5041a1` eller `background: purple` → ✅ `color: var(--color-primary)`
- ❌ Gul (`--color-sun`) på knapper eller overskrifter → ✅ gult betyr bare sol
- ❌ Skygger, gradienter og nye farger «fordi det ser bra ut» → ✅ flate kort i `--color-surface`. Trengs en ny farge, legg den i `tokens.css` og her i samme PR
- ❌ Klikkbare `<div>`-er → ✅ `<button>` eller `<Link>`
- ❌ Engelsk tekst i appen («Save», «Compare») → ✅ «Lagre», «Sammenlign»
- ❌ En glidebryter som eneste måte å velge klokkeslett på → ✅ glidebryter **og** faste knapper (09.00 / 12.00 / 17.00 / 20.00). Testpersonene slet med glidebryteren på mobil
- ❌ Bunnavigasjon eller lenker som hopper fram i flyten → ✅ stegprikkene og «Neste»-knappen
- ❌ Ekte bilder fra nettet eller av ekte personer → ✅ genererte eksempelbilder uten personer, merket som eksempeldata

## B4: Plantegninger og galleri

Ti PNG-plantegninger og illustrasjonsbilder fra Solhagen-dokumentene vises per bolig. Galleriet har fem bilder, piler, sveiping, fullskjerm og direkte tilgang til plantegningen. Tegninger vises hele. Hvite bildeknapper har 85 prosent dekkevne og sentrerte SVG-piler. Kjøkken, soverom og bad deles per boligtype. Romplassering er antatt.
