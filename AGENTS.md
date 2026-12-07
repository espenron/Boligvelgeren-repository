# Boligvelgeren: regler for alle som koder (mennesker og KI)

Sju studenter i team Palladium bygger samme prototype, hver med sitt eget KI-verktøy (Claude, ChatGPT, Gemini, Copilot, Cursor …). Denne fila sørger for at koden ser ut som én person skrev den. **Les hele fila før du endrer noe, og følg den gjennom hele oppgaven.** Ved konflikt med generelle råd vinner denne fila.

## Prosjektet på 30 sekunder

- Boligvelgeren hjelper kjøpere å finne, sammenligne og rangere nye leiligheter i prosjektet **Solhagen**, med vekt på hvor mye **sol** hver bolig får.
- Brukerflyten (fra prototypen i sprint 1): oppdager → får tilgang → filtrerer → ser på boliger → ser lyset → sammenligner → rangerer → sender.
- Dette er en **klikkbar prototype for brukertester**, ikke et ekte produkt.

## Ufravikelige regler

1. **Kun frontend.** Ingen backend, database, innlogging, API-kall (`fetch`, axios) eller eksterne tjenester.
2. **Bare eksempeldata** fra `src/data/`. Oppdiktede, troverdige tall. Aldri ekte soldata eller ekte personopplysninger.
3. **Prototype-merket, `noindex` i `index.html` og `public/robots.txt` skal bli værende.**
4. **Ingen nye npm-pakker** uten at teamet har avtalt det. Begrunn det i PR-en.
5. **Ikke rør konfigurasjon** (`package.json`, `vite.config.ts`, `tsconfig*.json`, `.oxlintrc.json`, `.github/`, `scripts/`) med mindre oppgaven gjelder nettopp det.
6. **Rør bare filene oppgaven trenger.** Ikke skriv om, flytt eller formater om andres kode «mens du er der».

## Språk og navngiving

| Hva                                        | Regel                      | Eksempel                                    |
| ------------------------------------------ | -------------------------- | ------------------------------------------- |
| Kode (variabler, funksjoner, typer, filer) | Engelsk                    | `apartments`, `formatPrice`                 |
| Tekst brukeren ser                         | Norsk bokmål               | «Legg til i favoritter»                     |
| Kommentarer i koden                        | Engelsk eller norsk, kort  | `// Most sun first`                         |
| URL-er                                     | Norsk                      | `/boliger`, `/boliger/B-402`, `/favoritter` |
| Filer og mapper                            | kebab-case                 | `apartment-card.tsx`                        |
| Komponenter, typer, interfaces             | PascalCase                 | `ApartmentCard`, `SunType`                  |
| Funksjoner og variabler                    | camelCase                  | `getApartmentById`                          |
| Skjermer                                   | `<navn>-screen.tsx`        | `favorites-screen.tsx`                      |
| Branches                                   | `<pbi>-<kort-beskrivelse>` | `b1-bedroom-filter`                         |
| Commits                                    | Norsk, imperativ           | «Legg til filter for soverom»               |

**Ordliste** (bruk disse ordene i koden, så alle KI-verktøy velger det samme):

| Norsk                    | I koden                       |
| ------------------------ | ----------------------------- |
| bolig, leilighet         | `apartment`                   |
| bygg, etasje             | `building`, `floor`           |
| areal (m²)               | `areaM2`                      |
| soverom, bad             | `bedrooms`, `bathrooms`       |
| pris (kr)                | `priceNok`                    |
| sol, soltype, soltimer   | `sun`, `sunType`, `sunHours…` |
| utsikt                   | `view`                        |
| favoritt                 | `favorite`                    |
| sammenligning            | `comparison`                  |
| prioritering, rekkefølge | `ranking`                     |
| filter                   | `filter`                      |
| innsending, kvittering   | `submission`, `receipt`       |
| interesse(liste)         | `interest`                    |
| frist                    | `deadline`                    |

Mangler et ord? Legg det til i tabellen i samme PR.

## Mappestruktur

```text
src/
  main.tsx                 starter appen (ikke endre)
  app/
    app.tsx                rammen: prototype-merke, header og skjermene
    routes.tsx             én linje per skjerm (URL → skjerm)
  screens/                 én fil per skjerm i brukerflyten
    apartment-list-screen.tsx
    apartment-detail-screen.tsx
  components/
    ui/                    generiske byggeklosser (knapp, merke, kort …)
    apartments/            alt om boliger (apartment-card …)
    sun/                   lysmodul, soltidslinje, plantegning
    favorites/  comparison/  ranking/  filters/   (lages når de trengs)
  data/                    eksempeldata (apartments.ts)
  types/                   delte typer (apartment.ts)
  lib/                     rene hjelpefunksjoner (format.ts, labels.ts)
  state/                   delt tilstand mellom skjermer (React Context)
  styles/
    tokens.css             ALLE farger, avstander og skriftstørrelser
    global.css             grunnstil for hele appen
```

Nye toppnivåmapper i `src/` avtales i teamet først. Konvensjonssjekken stopper dem.

## Slik skriver vi kode

**Komponenter**

- Én komponent per fil. Navngitt eksport: `export function ApartmentCard()`. Aldri `export default`.
- Props-typen heter `<Komponent>Props` og står i samme fil.
- Komponenter får data via props. Bare skjermer henter fra `src/data/` eller `src/state/`.
- Hold filene under ca. 250 linjer. Blir den større, del den opp.

**Skjermer og navigasjon**

- Ny skjerm = ny fil i `src/screens/` + én linje i `src/app/routes.tsx`. Ikke rør `app.tsx` for dette.
- Navigasjon med `<Link to="/boliger">` og `useNavigate()` fra `react-router`.

**Data og typer**

- Alle typer som brukes flere steder ligger i `src/types/`. Ikke bruk `any`.
- Tall og eksempeldata ligger i `src/data/`, aldri rett i komponenter.
- Norske visningstekster for verdier (f.eks. `allDay` → «Sol hele dagen») ligger i `src/lib/labels.ts`.
- Pris og areal vises alltid med `formatPrice` og `formatArea` fra `src/lib/format.ts`.
- Endrer du en type i `src/types/`, si fra i stand-up. Mange filer avhenger av den.

**Tilstand**

- Lokal tilstand: `useState` i komponenten.
- Tilstand som flere skjermer trenger (favoritter, rangering, filter): én React Context per tema i `src/state/`, f.eks. `favorites-context.tsx`. Ingen Redux, Zustand eller lignende.

**Stil**

- CSS Modules: `apartment-card.module.css` ved siden av `apartment-card.tsx`, importert som `styles`.
- Farger, avstander, skriftstørrelser og radius **bare** via variablene i `src/styles/tokens.css` (`var(--color-sun)`). Faste farger (`#fff`, `rgb()`) andre steder stoppes av sjekken.
- Ikke Tailwind, styled-components eller inline `style={{}}` (unntak: verdier som regnes ut, f.eks. bredde i prosent).
- Mobil først: appen skal se bra ut på en telefon (ca. 390 px bred).

**Tilgjengelighet**

- Bruk ekte `<button>` og `<Link>`, ikke klikkbare `<div>`-er. Bilder har `alt`-tekst på norsk.

## Slik løser du en oppgave

1. Hent siste versjon og lag branch: `git checkout main && git pull && git checkout -b <pbi>-<beskrivelse>`.
2. Les filene du skal endre, og finn ut hva som finnes fra før. **Gjenbruk før du lager nytt** (komponenter i `components/ui/`, funksjoner i `lib/`).
3. Gjør én liten endring om gangen og test i nettleseren (`npm run dev`).
4. Kjør sjekkene før du sier deg ferdig:
   ```bash
   npm run format   # rydder formatering automatisk
   npm run check    # typer, lint, formatering og konvensjoner
   npm run build
   ```
   Alle `FEIL` skal fikses. En `ADVARSEL` du lar stå, forklarer du i PR-en.
5. Oppsummer kort: hva som er endret, hvilke filer, og hvordan man tester det.

## Teamflyt

- Én oppgave (PBI/task) = én branch = én pull request. Aldri push rett til `main`.
- Små PR-er som merges samme dag. Gamle brancher gir konflikter.
- PR-en må ha grønn sjekk før merge. Bruk **Squash and merge**.
- Felles filer (`routes.tsx`, `src/types/`, `src/data/`, `tokens.css`, `labels.ts`): gjør minst mulig endring, og si fra i stand-up.
