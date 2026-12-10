# Trykke Peisen som innbundet bok

Her ligger alt som trengs for å trykke skriften som en ekte bok: innbundet (hardcover), A5, 60 sider.

## Filene (i `ut/`)

| Fil | Hva det er |
|---|---|
| `peisen-innmat-svart-hvitt.pdf` | Sidene i boka, 60 sider A5. Billigst. Ord sagt av den utvalgte disippel står i *kursiv* |
| `peisen-innmat-farge.pdf` | De samme sidene med røde bokstaver og røde versnumre. Dyrere å trykke |
| `peisen-omslag.pdf` | Omslaget: bakside, rygg og forside på ett ark, 346,5 × 254,5 mm. Dette lastes opp |
| `peisen-omslag-med-hjelpelinjer.pdf` | Samme omslag med strek for perm, rygg og trygg sone. Bare til å se på, **ikke** last opp |
| `peisen-forside.pdf` | Bare forsiden, til å vise fram |
| `mål.json` | Målene filene er laget med |

Velg **én** av innmat-filene. Svart-hvitt holder lenge, men det er farge som gir røde bokstaver.

## Steg for steg: bestille hos Lulu

Filene er laget etter Lulus krav for innbundet bok (Hardcover Casewrap): innmaten i nøyaktig A5, og en rygg på 6 mm, som gjelder for 24–84 sider. Lulu trykker fra ett eksemplar og sender til Norge.

1. **Last ned filene.** Du trenger `peisen-innmat-svart-hvitt.pdf` (eller `-farge`) og `peisen-omslag.pdf`.
2. **Lag en gratis konto** på [lulu.com](https://www.lulu.com).
3. **Start et nytt prosjekt for en trykt bok** (Print Book). Velg at boka er til privat bruk, ikke for salg. Da trenger du ikke ISBN eller strekkode.
4. **Fyll inn tittel:** «Peisen – Den Hellige Skrift». Forfatter kan dere skrive som dere vil, for eksempel «Peisens disipler».
5. **Last opp innmaten.** Lulu sjekker fila og skal finne 60 sider.
6. **Velg utseende:**
   - Størrelse: **A5** (5.83 × 8.27 in, 148 × 210 mm)
   - Innbinding: **Hardcover Casewrap**
   - Innmat: **Standard Black & White** for svart-hvitt-fila, eller **Standard Color** for farge-fila
   - Papir: **Cream** gir et varmt, gammelt preg. White går også
   - Omslag: **Matte** passer best til det røde «tøyet»
7. **Last opp omslaget** (`peisen-omslag.pdf`). Lulu viser hvilken størrelse omslaget skal ha.
   - Vår fil er **346,5 × 254,5 mm (13,64 × 10,02 in)** med **6 mm rygg**.
   - Sier Lulu at størrelsen er feil, så noter tallene Lulu oppgir (bredde × høyde og rygg). Da lager du et nytt omslag med `node lag-trykkfiler.js --omslag=BREDDExHØYDE --rygg=MM` (se under), eller sender tallene til Claude.
8. **Se gjennom forhåndsvisningen.** Bla gjennom hele boka. Sjekk at forsiden sitter midt på permen og at ingen tekst er kuttet. Ta tak i alle advarsler Lulu viser før du går videre.
9. **Sjekk prisen og bestill ett eksemplar** til din egen adresse. Prisen for trykk og frakt står i handlekurven før du betaler. Lulu skriver at toll og avgifter ved import betales av mottakeren hvis det kommer noe.
10. **Når boka kommer:** se over den. Er alt bra, kan dere bestille flere eksemplarer fra det samme prosjektet. Da trenger dere ikke laste opp noe på nytt.

Tips: Bestill én bok først som prøve. Små feil, som en forside som sitter litt skjevt, ser man best på en ekte bok.

## Bestille hos et annet trykkeri (for eksempel Print24)

Andre trykkerier, som [Print24](https://print24.com/no/trykksaker/boker), trykker også innbundne bøker fra ett eksemplar, men de har egne mål.

1. Velg innbundet bok (hardcover), 60 sider, svart-hvitt eller farge, og 1 eksemplar i kalkulatoren deres.
2. Finn ut hvilke formater de tilbyr for innbundet bok, hvor mye *utfall* (bleed) innmaten skal ha, og hvor stort omslaget skal være (mange gir en mal når du har valgt sidetall).
3. Lag filene på nytt med de målene, for eksempel:
   ```bash
   node lag-trykkfiler.js --utfall=2 --omslag=340x250 --rygg=9
   ```
   Tilbyr de ikke A5, kan formatet endres med `--bredde=` og `--hoyde=` (i mm).

## Lage filene på nytt

Har teksten i `js/skriften.js` eller `js/personer.js` endret seg, må filene lages på nytt. Det tar noen sekunder:

```bash
cd trykk
npm install
node lag-trykkfiler.js
```

Det krever Node og Playwright med Chromium. På en egen maskin installeres Playwright med `npm install playwright` og `npx playwright install chromium`. Fontene (EB Garamond, Cormorant Garamond, Instrument Sans og Noto Emoji, alle med fri lisens) hentes fra Google Fonts første gang.

`node lag-trykkfiler.js --hjelp` viser alle valgene. De viktigste:

| Valg | Hva det gjør |
|---|---|
| `--omslag=BREDDExHØYDE` | Hele omslaget i mm, slik trykkeriets mal oppgir det |
| `--rygg=MM` | Ryggbredden i mm. Uten dette brukes Lulus tabell ut fra sidetallet |
| `--utfall=MM` | Utfall rundt hver side i innmaten. 0 = nøyaktig A5 |
| `--bredde=MM --hoyde=MM` | Bokas format (standard 148 × 210, A5) |

Sidetallet fylles alltid opp med blanke sider bakerst til det er delelig med 4.
