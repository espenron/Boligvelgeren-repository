# Boligvelgeren · Solhagen

Boligvelgeren hjelper boligkjøpere å finne, sammenligne og rangere nye leiligheter, med vekt på **hvor mye sol** hver bolig får. Dette er team Palladium sitt studentprosjekt i PRO203 Smidig prosjekt (Høyskolen Kristiania). Appen er kun frontend, og alle data er eksempeldata.

**Testlenke til prototypen:** https://espenron.github.io/Boligvelgeren-repository/ (oppdateres automatisk etter hver merge til `main`). Lenken kan deles med testpersoner. Siden er merket som prototype og er skjult for søkemotorer (`noindex` og `robots.txt`), så den fremstår ikke som et ekte produkt.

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
git clone https://github.com/espenron/Boligvelgeren-repository.git
cd Boligvelgeren-repository
npm install      # første gang, og når noen har lagt til nye pakker
npm run dev
```

Åpne lenken som vises (vanligvis http://localhost:5173). Siden oppdateres av seg selv når du lagrer en fil.

**Brukertest på mobil eller en annen PC på samme nett:** kjør `npm run dev -- --host` og åpne «Network»-adressen som vises (f.eks. http://192.168.1.23:5173). Adressen virker bare på det lokale nettet, og bare mens du kjører kommandoen.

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
8. Etter et par minutter ligger endringen på testlenken. Alle andre får den lokalt neste gang de kjører `git pull` på `main`.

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
.github/workflows/   Sjekk av hver PR og publisering av testlenken
AGENTS.md            Felles regler for alle KI-verktøy (hovedfila)
CLAUDE.md, GEMINI.md Peker til AGENTS.md
```

## 5. Koding med KI-verktøy (Claude, ChatGPT, Gemini, Copilot …)

Alle bruker sitt eget KI-verktøy, men følger de samme reglene. Reglene står i **[AGENTS.md](AGENTS.md)**, som er hovedfila:

| Verktøy | Hvordan det finner reglene |
|---|---|
| Claude Code | Leser `CLAUDE.md`, som peker til AGENTS.md |
| ChatGPT / Codex | Codex leser AGENTS.md selv. I vanlig ChatGPT: lim inn AGENTS.md først i samtalen |
| Gemini CLI | Leser `GEMINI.md`, som peker til AGENTS.md |
| GitHub Copilot | Leser `.github/copilot-instructions.md`, som peker til AGENTS.md |
| Cursor og andre | Leser AGENTS.md selv, eller lim den inn |

Endrer vi reglene, endrer vi bare AGENTS.md.

**Når flere jobber i de samme filene:**

- Kjør `git pull` (eller `git merge main` i branchen din) **hver gang du starter å jobbe**.
- Små pull requests som merges samme dag. En branch som lever i flere dager gir konflikter.
- Lag nye ting som **egne komponenter** i `src/components/` i stedet for å skrive mye inn i `App.tsx`. Da jobber vi oftere i hver vår fil.
- Si fra i stand-up eller chatten hvis du må endre en felles fil (`App.tsx`, `types/bolig.ts`, `data/boliger.ts`, `index.css`).
- Be om én liten endring om gangen, test i nettleseren, og les `git diff` før du committer.
- Hold deg til PBI-en du jobber med. Ikke la KI-verktøyet skrive om eller formatere andres kode.

## 6. Nyttige kommandoer

| Kommando | Gjør |
|---|---|
| `npm run dev` | Starter appen lokalt |
| `npm run build` | Bygger appen (samme som GitHub gjør) |
| `npm run lint` | Finner vanlige feil i koden |
| `npm run preview` | Viser den bygde appen lokalt |

## 7. Avgrensning

- Kun frontend. Ingen innlogging, database eller ekte soldata.
- Dette er en prototype, ikke et ekte produkt. Behold prototype-merket og `noindex`, og ikke kjøp eller koble til eget domene.
- Noen få boliger med troverdige, oppdiktede tall er nok.
- All tekst i appen skal være på norsk.
