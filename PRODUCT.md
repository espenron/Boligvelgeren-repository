# Produktet: Boligvelgeren

Kort om hva vi bygger, for hvem, og hva vi ikke bygger. Les denne før du lager en ny skjerm eller skriver tekst i appen.

## Hvem og hvorfor

- **Brukeren** er en kjøper i et nytt boligprosjekt fra EIER (eksempelprosjektet heter **Solhagen**). Hun eller han har meldt interesse, slippes inn når salget åpner, og har en frist på å sende valget sitt.
- **Jobben** er å **finne, sammenligne og rangere** 3–5 boliger, **forstå hvordan boligene fordeles**, og føle seg trygg nok til å **sende valget** før fristen.
- **Det testene våre viste (Dok 1, åtte testpersoner):** ingen forsto fordelingen, folk husket ikke forskjellene på boligene når de skulle rangere, og de savnet soverom, bad og bilder. Sol-idéen virket, men glidebryteren var vanskelig på mobil. Sol er viktig, men ikke for alle: noen satte beliggenhet først.

## Brukerflyten

Utforsk prosjektet → boligliste med filter og sortering → boligside → «Følg solen hjem» (sol per rom, årstid og klokkeslett) → favoritter → sammenlign og ranger → send valget → bekreftelse. Skjermene og rekkefølgen står i Figma-skissen (se [DESIGN.md](DESIGN.md)).

## Fordelingen (antakelse, ikke bekreftet av EIER)

Den som har vært **medlem i EIER lengst** (ansiennitet) får velge først, og får den øverste boligen på lista si som ikke er tatt. Når du sender innen fristen og hvor mye egenkapital du har, teller ikke. Appen skal alltid forklare dette med enkle ord og vise at det er en forenklet forklaring.

## Tone

- Enkel, vennlig norsk bokmål. Korte setninger. Du-form («Sett boligene i den rekkefølgen du vil ha dem»).
- Forklar fagord første gang («ansiennitet, altså hvor lenge du har vært medlem»).
- Rolig og trygt, aldri mas eller salgspress. Ingen «Bare 2 igjen!» eller nedtelling i rødt.
- Tall er alltid eksempeldata, og det skal stå et sted på skjermen («Sol og energi er eksempeldata»).

## Det appen ikke skal gjøre

- Ingen backend, innlogging, BankID, betaling eller ekte innsending. «Send valget» er bare en simulering.
- Ikke et ekte produkt: tall merkes som eksempeldata, kvitteringen sier at det er en prototype, og siden skal ikke kunne finnes i søk.
- Ingen ekte soldata, ekte priser eller ekte personopplysninger. Alt er oppdiktet, men troverdig.
- Ikke love noe på vegne av EIER (pris, tildeling, frister). Det er et studentprosjekt.
- Ikke ta med retninger fra caset som vi har satt til senere (AI-assistent, 3D-modell, personlige anbefalinger) uten at produkteier har prioritert det i backloggen.
