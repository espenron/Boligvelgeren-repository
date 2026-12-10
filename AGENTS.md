# Boligvelgeren: regler for alle som koder (mennesker og KI)

Sju studenter i team Palladium bygger samme prototype, hver med sitt eget KI-verktøy (Claude, ChatGPT, Gemini, Copilot, Cursor …). Denne fila sørger for at koden ser ut som én person skrev den. **Les hele fila før du endrer noe, og følg den gjennom hele oppgaven.** Ved konflikt med generelle råd vinner denne fila.

**Les også:** [PRODUCT.md](PRODUCT.md) (hvem brukeren er, tone, hva vi ikke bygger) og [DESIGN.md](DESIGN.md) (Figma-skissen, farger, «ikke gjør»).

## Ufravikelige regler

1. **Kun frontend.** Ingen backend, database, innlogging, API-kall (`fetch`, axios) eller eksterne tjenester.
   _Fordi:_ dette er en klikkbar prototype for brukertester. En backend tar tid fra det vi skal teste, og ingen i teamet skal måtte drifte noe.
2. **Bare eksempeldata** fra `src/data/`. Oppdiktede, men troverdige tall. Aldri ekte soldata eller ekte personopplysninger.
   _Fordi:_ vi kan ikke stå inne for ekte tall, og testpersonene skal ikke tro at dette er et ekte salg.
3. **`noindex` i `index.html` og `public/robots.txt` skal bli værende**, og «eksempeldata»/«Dette er en prototype» skal stå der tall og innsending vises. Prototype-banneret øverst ble fjernet 10.12 etter ønske fra Espen.
   _Fordi:_ testlenken deles med testpersoner, men skal ikke kunne forveksles med et ekte produkt fra EIER.
4. **Ingen nye npm-pakker** uten at teamet har avtalt det. Begrunn det i PR-en.
   _Fordi:_ sju KI-verktøy vil ellers hente sju ulike biblioteker for det samme, og koden blir umulig å følge.
5. **Ikke rør konfigurasjon** (`package.json`, `vite.config.ts`, `tsconfig*.json`, `.oxlintrc.json`, `.github/`, `scripts/`) med mindre oppgaven gjelder nettopp det.
   _Fordi:_ en liten endring der kan ødelegge bygget eller sjekken for alle de andre.
6. **Rør bare filene oppgaven trenger.** Ikke skriv om, flytt eller formater om andres kode «mens du er der».
   _Fordi:_ det gir merge-konflikter og PR-er som ingen klarer å se gjennom.

## Språk og navngiving

| Hva                                        | Regel                 | Eksempel                      |
| ------------------------------------------ | --------------------- | ----------------------------- |
| Kode (variabler, funksjoner, typer, filer) | Engelsk               | `apartments`, `formatPrice`   |
| Tekst brukeren ser                         | Norsk bokmål          | «Legg til i favoritter»       |
| Kommentarer i koden                        | Kort, engelsk         | `// Most sun first`           |
| URL-er                                     | Norsk                 | `/boliger`, `/favoritter`     |
| Filer og mapper                            | kebab-case            | `apartment-card.tsx`          |
| Komponenter, typer, interfaces             | PascalCase            | `ApartmentCard`, `SunType`    |
| Funksjoner og variabler                    | camelCase             | `getApartmentById`            |
| Skjermer                                   | `<navn>-screen.tsx`   | `favorites-screen.tsx`        |
| Branches                                   | `<pbi>-<beskrivelse>` | `b1-bedroom-filter`           |
| Commits                                    | Norsk, imperativ      | «Legg til filter for soverom» |

_Fordi:_ KI-verktøy skriver mest konsekvent kode på engelsk, mens testpersonene er norske. Faste navneregler gjør at alle verktøyene velger samme navn, så vi slipper `BoligKort` og `HouseCard` for det samme.

**Ordliste** (bruk disse ordene i koden):

| Norsk                    | I koden                       |
| ------------------------ | ----------------------------- |
| bolig, leilighet         | `apartment`                   |
| bygg, etasje             | `building`, `floor`           |
| areal (m²)               | `areaM2`                      |
| soverom, bad             | `bedrooms`, `bathrooms`       |
| pris (kr)                | `priceNok`                    |
| sol, soltype, soltimer   | `sun`, `sunType`, `sunHours…` |
| energimerke              | `energyClass`                 |
| utsikt                   | `view`                        |
| årstid, klokkeslett, rom | `season`, `timeOfDay`, `room` |
| favoritt                 | `favorite`                    |
| sammenligning            | `comparison`                  |
| prioritering, rekkefølge | `ranking`                     |
| fordeling, ansiennitet   | `allocation`, `seniority`     |
| filter, sortering        | `filter`, `sort`              |
| innsending, kvittering   | `submission`, `receipt`       |
| frist                    | `deadline`                    |

Mangler et ord? Legg det til i tabellen i samme PR.

## Mappestruktur

```text
src/
  main.tsx                 starter appen (ikke endre)
  app/
    app.tsx                rammen: toppfelt, stegprikker og skjermene
    routes.tsx             én linje per skjerm (URL → skjerm)
  screens/                 én fil per skjerm i brukerflyten (se DESIGN.md)
  components/
    ui/                    generiske byggeklosser (knapp, brikke, kort, bunnpanel …)
    apartments/            boligkort, bildekarusell …
    sun/                   rommodell, årstid, klokkeslett
    favorites/  comparison/  ranking/  filters/  allocation/   (lages når de trengs)
  data/                    eksempeldata (apartments.ts)
  types/                   delte typer (apartment.ts)
  lib/                     rene hjelpefunksjoner (format.ts, labels.ts)
  state/                   delt tilstand mellom skjermer (React Context)
  styles/
    tokens.css             ALLE farger, avstander og skriftstørrelser (fra Figma)
    global.css             grunnstil for hele appen
```

_Fordi:_ når alle vet hvor ting ligger, finner KI-verktøyet riktig fil i stedet for å lage en ny. Nye toppnivåmapper avtales i teamet, og konvensjonssjekken stopper dem.

## Slik skriver vi kode

**Komponenter**

- Én komponent per fil, med navngitt eksport: `export function ApartmentCard()`. Aldri `export default`.
  _Fordi:_ med navngitt eksport heter komponenten det samme overalt, og verktøyene finner den når de søker.
- Props-typen heter `<Komponent>Props` og står i samme fil.
- Komponenter får data via props. Bare skjermer henter fra `src/data/` eller `src/state/`.
  _Fordi:_ da kan samme komponent brukes på flere skjermer uten endringer.
- Hold filene under ca. 250 linjer.
  _Fordi:_ små filer gir færre konflikter når flere jobber samtidig.

**Skjermer og navigasjon**

- Ny skjerm = ny fil i `src/screens/` + én linje i `src/app/routes.tsx`. Ikke rør `app.tsx` for dette.
  _Fordi:_ da blir konflikter i felles filer bare én linje, og hver skjerm har sin egen lenke som brukertester kan starte på.
- Naviger med `<Link to="/boliger">` og `useNavigate()` fra `react-router`.

**Data og typer**

- Typer som brukes flere steder ligger i `src/types/`. Ikke bruk `any`.
  _Fordi:_ TypeScript fanger feilene KI-verktøyene lager, men bare hvis typene er der.
- Tall og eksempeldata ligger i `src/data/`, aldri rett i komponenter.
  _Fordi:_ da viser alle skjermene de samme tallene for samme bolig.
- Norske visningstekster for verdier (f.eks. `allDay` → «Sol hele dagen») ligger i `src/lib/labels.ts`. Pris og areal vises alltid med `formatPrice` og `formatArea`.
  _Fordi:_ «3 950 000 kr» skal se likt ut overalt.
- Endrer du en type i `src/types/`, si fra i stand-up.
  _Fordi:_ mange filer avhenger av den.

**Tilstand**

- Lokal tilstand: `useState`. Tilstand som flere skjermer trenger (favoritter, rangering, filter): én React Context per tema i `src/state/`, f.eks. `favorites-context.tsx`. Ingen Redux, Zustand eller lignende.
  _Fordi:_ det er innebygd i React og nok for en prototype. Ett mønster er lettere for alle å forstå.

**Stil**

- CSS Modules: `apartment-card.module.css` ved siden av `apartment-card.tsx`, importert som `styles`.
  _Fordi:_ stilen gjelder bare den komponenten, så du kan ikke ødelegge andres skjerm ved et uhell.
- Farger, avstander, skriftstørrelser og radius **bare** via variablene i `src/styles/tokens.css` (`var(--color-primary)`).
  _Fordi:_ da følger appen Figma-skissen, og en fargeendring gjøres ett sted. Sjekken stopper faste farger.
- Ikke Tailwind, styled-components eller inline `style={{}}` (unntak: verdier som regnes ut, f.eks. bredde i prosent).
  _Fordi:_ ett stilsystem, ikke tre.
- Mobil først (393 px bred, som i Figma).
  _Fordi:_ testpersonene bruker mobilen, og skissen er tegnet for mobil.

**Tilgjengelighet**

- Ekte `<button>` og `<Link>`, ikke klikkbare `<div>`-er. Bilder har `alt`-tekst på norsk.
  _Fordi:_ det virker med tastatur og skjermleser, og testverktøy finner knappene.

## Slik løser du en oppgave

1. Hent siste versjon og lag branch: `git checkout main && git pull && git checkout -b <pbi>-<beskrivelse>`.
2. Les PRODUCT.md, DESIGN.md og filene du skal endre. **Gjenbruk før du lager nytt** (`components/ui/`, `lib/`).
3. Gjør én liten endring om gangen og test i nettleseren (`npm run dev`).
4. Kjør sjekkene før du sier deg ferdig:
   ```bash
   npm run format   # rydder formateringen automatisk
   npm run check    # typer, lint, formatering og konvensjoner
   npm run build
   ```
   Alle `FEIL` skal fikses. En `ADVARSEL` du lar stå, forklarer du i PR-en.
5. Oppsummer kort: hva som er endret, hvilke filer, og hvordan man tester det.

## Teamflyt

- Én oppgave (PBI/task) = én branch = én pull request. Aldri push rett til `main`.
  _Fordi:_ `main` er det testlenken viser, og den skal alltid virke.
- Små PR-er som merges samme dag.
  _Fordi:_ en branch som lever i flere dager, kolliderer med alt de andre har gjort.
- Grønn sjekk før merge. Bruk **Squash and merge**.
  _Fordi:_ da blir historikken én linje per oppgave, og ødelagt kode kommer ikke inn.
- Felles filer (`routes.tsx`, `src/types/`, `src/data/`, `tokens.css`, `labels.ts`): minst mulig endring, og si fra i stand-up.
  _Fordi:_ det er der konfliktene oppstår.
