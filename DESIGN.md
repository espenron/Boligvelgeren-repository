# Design: slik skal Boligvelgeren se ut

> **Kun lokalt designforsøk, 16. desember.** I denne kopien tester vi oransje toppfelt på alle sider, hvit EIER-logo til venstre (opptil 96 px, kun hussymbolet ved siden av tilbakepilen på smale telefoner) og «Prototype» på mørk oransje (#b01200). Hovedknappene bruker EIER-lilla (#7075dd) med stor, fet tekst. Lyse knapper, filtre, rangeringstall og nedtrekksmenyer har mørk tekst. Teamets opprinnelige retningslinjer for den publiserte versjonen står nedenfor.

**Oppsettet følger Figma-skissen:** https://www.figma.com/design/nEA38oH7QpME5MXIXPAOZ0/Boligvelgeren. Den er **kun til å se på**. Ikke endre, lime inn eller kopiere ting tilbake dit.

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
| 2 Ranger             | 08 Sammenlign og ranger                   | `ranking-screen.tsx`                         | `/ranger`          |
| 3 Send               | 09 Send valget                            | `submit-screen.tsx`                          | `/send`            |
| 4 Kvittering         | 10 Bekreftelse                            | `receipt-screen.tsx`                         | `/kvittering`      |
| –                    | Slik fordeles boligene (bunnpanel)        | `components/allocation/allocation-sheet.tsx` | –                  |
| –                    | Sorter boliger (bunnpanel)                | `components/filters/sort-sheet.tsx`          | –                  |

Ramme 02 (Utforsk bygget) og 07 (Favoritter) er slått inn i Utforsk: etasje er et filter, og favorittene (2–3) vises i en fast linje nederst. Gamle lenker (`/bygget`, `/favoritter`, `/boliger/filter`) sender til `/boliger`.

Bildene følger teamets eksempeldata. B4 og B6 leveres separat.

## Farger

Fargekilden er **EIER_Palladium_DesignGuide.pdf**, «EIER – Fargepalett og typografi», datert 2. desember 2026. Figma er fortsatt kilden for oppsettet. Fargeoppdateringen hører til **C6 – farger og visuell flyt**.

| Farge fra guiden | CSS-variabel               | Verdi               | Brukes til                                                                      |
| ---------------- | -------------------------- | ------------------- | ------------------------------------------------------------------------------- |
| Mørk lilla       | `--color-primary`          | #5041a1             | Hovedknapper med hvit tekst, valgte alternativer, hjerter og fremhevet tekst    |
| Lilla            | `--color-accent`           | #7075dd             | Dekorative forbindelser mellom fullførte steg; ikke bak vanlig hvit knappetekst |
| Lys lavendel     | `--color-primary-light`    | #eff0ff             | Valgte brikker, infobokser og kvittering                                        |
| Lys lavendel     | `--color-surface`          | #eff0ff             | Boligkort og øvrige innholdsflater                                              |
| Lys fersken      | `--color-hero`             | #ffe9e2             | Prosjektfakta på startsiden                                                     |
| Nesten svart     | `--color-text`             | #1a1a1a             | Overskrifter og vanlig tekst                                                    |
| Grå              | `--color-text-muted`       | #6b6b73             | Hjelpetekst, etiketter og «eksempeldata»                                        |
| Hvit             | `--color-background`       | #ffffff             | Bakgrunn og sekundærknapper                                                     |
| Hvit             | `--color-on-primary`       | #ffffff             | Tekst på mørklilla knapper og det oransje toppfeltet                            |
| Oransje          | `--color-brand-eier`       | #f13a15             | Hele toppfeltet på Start, merkevarekanter og symbolflater                       |
| Lys fersken      | `--color-desktop-backdrop` | `var(--color-hero)` | Bakgrunnen rundt telefonen på datamaskin                                        |

Hele toppfeltet på Start har EIER-oransje bakgrunn (#f13a15), med hvit tekst: «Boligvelgeren» til venstre og «Solhagen · Prototype» til høyre. Fargene er inspirert av eierbolig.no, men vi bruker ikke EIERs logo. Mørk lilla med hvit tekst gir ca. 8,04:1. Sekundærknapper er hvite med mørk tekst og en synlig kant. Valgte brikker har mørklilla kant og tekst i tillegg til lys lavendel bakgrunn; sterke valg har mørklilla bakgrunn med hvit tekst.

Guidens mørke oransje er foreslått til registrering, og korallfargene til partnerbanner og illustrasjoner. Disse flatene finnes ikke i denne prototypen, så fargene innføres ikke her. Typografi og original merkevaregrafikk er også tatt inn i den lokale C6-testen.

Eksisterende funksjonsfarger beholdes: `--color-border` (#dddee6) til skillelinjer, `--color-sun` (#ffe29a) bare til sol, grønt til beste sammenligningsverdi, gule varselfarger til prototype-merket og mørkt gjennomsiktig overlegg til paneler. De er ikke nye merkevarefarger.

På datamaskin vises appen som en telefon midt på skjermen, på lys ferskenfarget bakgrunn (`--color-desktop-backdrop`, `--radius-phone`).

## Typografi og merkevaregrafikk

- **Plus Jakarta Sans**, verifisert i den aktive CSS-en på [eierbolig.no](https://eierbolig.no/) 10. desember 2026. Variabel font (200–800) ligger lokalt i `src/assets/fonts/`, med SIL Open Font License i `ofl.txt`. Latin- og Latin Extended-filene støtter norsk tekst. Ingen eksterne fontkall eller nye npm-pakker.
- Behold vektene fra designguiden: brødtekst 400, etiketter 500, knapper 600 og overskrifter 700. Fontfamilie og linjehøyder styres fra `tokens.css`.
- **Ingen EIER-logo, hussymbol eller sparegris** (avgjort av Espen 14.12). Prototypen skal ikke kunne forveksles med et ekte produkt fra EIER (AGENTS.md regel 3). Fargene og fonten er greie å bruke.
- Fontlisensen ligger i `src/assets/fonts/ofl.txt`. `noindex`, `robots.txt` og merking av eksempeldata beholdes. Prototype-banneret er fjernet av teamet.

## Form og avstand

- **Mobil først:** rammene er 393 × 852 (iPhone). Innholdet har 16 px marg på sidene (`--space-4`). Test alltid i mobilbredde.
- **Faste deler:** toppfelt (64 px) med tilbakepil og «Solhagen», og stegprikker under toppfeltet. Ingen bunnavigasjon.
- **Kort og bokser:** lys lavendelfarget flate (`--color-surface`), runde hjørner (`--radius-lg`), ingen skygge.
- **Knapper:** hovedknapp i full bredde, lilla med hvit tekst, 52 px høy (`--radius-md`). Valgbrikker (Vår/Sommer, Stue/Kjøkken, 09.00/12.00) ligger i en rad med lik bredde. Den valgte har lys lavendel bakgrunn, mørklilla tekst og kant.
- **Boligkort (Utforsk):** kompakt rad, så 4–5 boliger synes samtidig: lite bilde til venstre, «B-601 · 3 850 000 kr» i fet skrift, «1 soverom · 49 m² · 6. etg.», «☀ 5 t sol i juni · Energi B» i grått, og hjertet som egen knapp til høyre. «Eksempeldata» står én gang over lista.
- **Tekst:** stor fet overskrift per skjerm («Finn din bolig», «Følg solen hjem»), vanlig tekst 16 px og hjelpetekst 14 px.

## Ikke gjør

- ❌ `color: #5041a1` eller `background: purple` → ✅ `color: var(--color-primary)`
- ❌ Gul (`--color-sun`) på knapper eller overskrifter → ✅ gult betyr bare sol
- ❌ Skygger, gradienter og nye farger «fordi det ser bra ut» → ✅ flate kort i `--color-surface`. Trengs en ny farge, legg den i `tokens.css` og her i samme PR
- ❌ Klikkbare `<div>`-er → ✅ `<button>` eller `<Link>`
- ❌ Engelsk tekst i appen («Save», «Compare») → ✅ «Lagre», «Sammenlign»
- ❌ En glidebryter som eneste måte å velge klokkeslett på → ✅ glidebryter **og** redigerbart klokkeslett. Begge dekker 00:00–23:59 og starter på 06:00. Testpersonene slet med å velge nøyaktig tid på mobil.
- ❌ Bunnavigasjon eller lenker som hopper fram i flyten → ✅ stegprikkene og «Neste»-knappen
- ❌ Ekte bilder fra nettet eller av ekte personer → ✅ genererte eksempelbilder uten personer, merket som eksempeldata

## B4: Plantegninger og galleri

Ti PNG-plantegninger og illustrasjonsbilder fra Solhagen-dokumentene vises per bolig. Galleriet har fem bilder, piler, sveiping, fullskjerm og direkte tilgang til plantegningen. Tegninger vises hele. Hvite bildeknapper har 85 prosent dekkevne og sentrerte SVG-piler. Kjøkken, soverom og bad deles per boligtype. Romplassering er antatt.

## C6: Farger og visuell flyt

Pilene i informasjonspaneler er sentrerte SVG-ikoner. Solpanelets funksjoner og beregninger beholdes fra main.
