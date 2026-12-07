# Boligvelgeren · Solhagen

Boligvelgeren hjelper boligkjøpere å finne, sammenligne og rangere nye leiligheter, med vekt på **hvor mye sol** hver bolig får. Dette er team Palladium sitt studentprosjekt i PRO203 Smidig prosjekt (Høyskolen Kristiania). Appen er kun frontend, og alle data er eksempeldata.

**Ferdig app:** https://espenron.github.io/boligvelgeren/ (oppdateres automatisk etter hver merge til `main`).

---

## 1. Dette trenger du (én gang)

| Verktøy | Hvorfor | Last ned |
|---|---|---|
| Git | Hente og sende kode | https://git-scm.com/downloads |
| Node.js 22 (LTS) | Kjøre appen lokalt | https://nodejs.org |
| En editor | Skrive kode | VS Code, Cursor eller lignende |
| GitHub-konto | Du må være lagt til i repoet | Be Espen om invitasjon |

Sjekk at alt er på plass i en terminal:

```bash
git --version
node --version   # skal starte med v22 (v20 eller nyere går også)
```

## 2. Klone og starte appen

```bash
git clone https://github.com/espenron/boligvelgeren.git
cd boligvelgeren
npm install      # første gang, og når noen har lagt til nye pakker
npm run dev
```

Åpne lenken som vises (vanligvis http://localhost:5173). Siden oppdateres av seg selv når du lagrer en fil.

## 3. Slik jobber vi: branch → pull request → merge

Vi skriver **aldri rett på `main`**. Hver oppgave får sin egen branch.

```bash
# 1. Hent det nyeste fra main
git checkout main
git pull

# 2. Lag en branch. Navn: PBI-id + kort beskrivelse
git checkout -b b1-soverom-filter

# 3. Kod, lagre, test i nettleseren. Lagre underveis:
git add .
git commit -m "Legg til filter for antall soverom"

# 4. Send branchen til GitHub
git push -u origin b1-soverom-filter
```

5. Gå til repoet på GitHub. Trykk **Compare & pull request**, fyll ut malen og trykk **Create pull request**.
6. GitHub sjekker automatisk at appen bygger (grønn hake ✅).
7. Be gjerne én annen på teamet se over. Er haken grønn, trykk **Squash and merge**.
8. Etter et par minutter ligger endringen ute på https://espenron.github.io/boligvelgeren/.

**Fikk du en konflikt?** Kjør `git checkout main && git pull`, gå tilbake til branchen din med `git checkout <branch>` og kjør `git merge main`. Rydd opp i filene som er merket, commit og push igjen. Spør KI-verktøyet ditt eller teamet om hjelp.

## 4. Mappestruktur

```
src/
  App.tsx            Startpunktet. Bestemmer hvilken visning som vises.
  components/        Én fil per komponent (BoligListe, BoligKort, BoligSide …)
  data/boliger.ts    Eksempeldata for Solhagen. Legg til boliger her.
  types/bolig.ts     Felles datatyper (Bolig, SolType …)
  utils.ts           Små hjelpefunksjoner (f.eks. formaterPris)
  index.css          Felles stil og farger
public/              Bilder og ikoner som skal brukes som de er
.github/workflows/   Automatisk sjekk av PR-er og publisering til GitHub Pages
AGENTS.md            Regler for KI-verktøy (Claude, Copilot, Cursor …)
```

## 5. Koding med KI-verktøy

Vi vibekoder med KI-verktøy. Filen [AGENTS.md](AGENTS.md) forteller verktøyet hvordan prosjektet er bygget, og de fleste verktøy leser den automatisk. Tips:

- Be om **én liten endring om gangen**, og test i nettleseren før du committer.
- Les gjennom hva verktøyet har endret (`git diff`) før du pusher.
- Hold deg til PBI-en du jobber med. Store omskrivinger av andres filer gir konflikter.

## 6. Nyttige kommandoer

| Kommando | Gjør |
|---|---|
| `npm run dev` | Starter appen lokalt |
| `npm run build` | Bygger appen (samme som GitHub gjør) |
| `npm run lint` | Finner vanlige feil i koden |
| `npm run preview` | Viser den bygde appen lokalt |

## 7. Avgrensning

- Kun frontend. Ingen innlogging, database eller ekte soldata.
- Noen få boliger med troverdige, oppdiktede tall er nok.
- All tekst i appen skal være på norsk.
