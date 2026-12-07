# Instruksjoner for KI-verktøy

Dette er Boligvelgeren, et studentprosjekt (PRO203 Smidig prosjekt, team Palladium). Sju studenter koder i samme repo, ofte med KI-verktøy. Hold endringene små og lette å lese.

## Teknologi
- Vite + React 19 + TypeScript. Kun frontend: ingen backend, database, innlogging eller eksterne API-er.
- Ingen nye npm-pakker uten at teamet har avtalt det. Bruk vanlig CSS i `src/index.css` eller en egen `.css`-fil ved siden av komponenten.

## Regler
- Appen er en prototype. Ikke fjern prototype-merket i `App.tsx`, `noindex` i `index.html` eller `public/robots.txt`.
- All tekst brukeren ser skal være på **norsk bokmål**. Navn på komponenter, variabler og kommentarer skrives også på norsk der det er naturlig (f.eks. `BoligListe`, `formaterPris`).
- Én komponent per fil i `src/components/`, med navngitt eksport (`export function BoligKort`).
- Datatyper ligger i `src/types/`. Eksempeldata ligger i `src/data/`. Ikke legg tall rett i komponentene.
- Data er oppdiktet eksempeldata. Ikke hent ekte soldata eller boligdata fra nettet.
- Ikke endre `.github/workflows/`, `vite.config.ts` eller `package.json` med mindre oppgaven gjelder nettopp det.
- Rør bare filene som oppgaven trenger. Ikke formater om eller skriv om andres kode.
- Kjør `npm run lint` og `npm run build` før du sier at du er ferdig. Begge må gå uten feil.

## Arbeidsflyt
- Flere personer og ulike KI-verktøy (Claude, ChatGPT, Gemini, Copilot) jobber i de samme filene. Gjør minst mulig endring i felles filer (`App.tsx`, `src/types/`, `src/data/`, `index.css`) og legg ny funksjonalitet i nye komponenter.
- Jobb aldri direkte på `main`. Lag en branch med navn etter PBI-en, f.eks. `b1-soverom-filter`, og åpne en pull request.
- Commit-meldinger på norsk i imperativ: «Legg til filter for soverom».
