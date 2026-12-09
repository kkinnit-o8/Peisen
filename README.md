# 🔥 Peisen – Den Hellige Skrift

Den offisielle «bibelen» for Peisen-troen, laget som en nettside der skriften er en fysisk bok du blar i.

## Innhold

**Det Gamle Testamente** (skrevet i VG1):

| Bok | Forkortelse | Hva det er |
|---|---|---|
| Ildens Bok | `Ild` | Forordet: universet har ingen begynnelse, Peisen har alltid brent, og hvorfor det likevel står at Peisen «ble født» |
| Første Peisebok | `1 Peis` | «Peisens Evangelium: Skibidi, Gyatt og Oppstandelsen» (den korte versjonen), 6 kapitler |
| Krønikeboken | `Krøn` | Hele historien i 10 kapitler, fra Skibidi Gyatt-tiden til «Legenden lever videre» |
| Vismannens Bok | `Vism` | Kasper blir gammel, bygger alteret ved Hjellevannet, lærer jiten om kunnskap, godt og ondt og et liv uten anger (Vism 4), og profeterer om Domas |

**Det Nye Testamente** (skrevet i VG3):

| Bok | Forkortelse | Hva det er |
|---|---|---|
| Domas' Evangelium | `Dom` | Den siste disippel, Domas Stapelapis, stopper Hypergamien ved Hjellevannet i det 2025. år. 17 kapitler med lignelser, blant annet om de to brønnene (Dom 6) |
| Skienbrevet | `Skien` | Domas' brev til gng-en sin, skrevet natten før han reiste gjennom flammen. Kapittel 4 handler om å leve fullt |
| Åpenbaringen | `Åp` | Synet som clanker 67 fikk ved Hjellevannet |

**Læren:**

| Bok | Forkortelse | Hva det er |
|---|---|---|
| Flammens Lov | `Lov` | Regelboka for hvordan en som følger Peisen skal leve: de sju glør, om kunnskap, om valg, om å leve, om fellesskapet og Flammens bekjennelse |

## Troen i korte trekk

- **Universet har ingen begynnelse.** Ingenting skapte det, og Peisen har alltid brent (Ild 1–2). Da strikket traff Kasper, var det ikke Peisen som ble født, men menneskenes øyne for den (Ild 3).
- **Peisen sier ikke hva som er riktig.** Lær alt du kan og hold deg unna feilinformasjon. Er kunnskapen ren, leder intuisjonen deg til de riktige valgene (Vism 4:7–16, Dom 6:11–21).
- **Godt og ondt er det vi kjenner som godt og ondt,** ikke lover hugget i stein (Vism 4:17–29).
- **Lev fullt, angre ingenting, lær av alt, nyt øyeblikket og følg flammen** (Vism 4:30–38, Skien 4, Lov 1–6).

Hver setning er ett vers med eget nummer, så du kan vise til den som i Bibelen, for eksempel **Krøn 1:5**:
> «Strikket hører hjemme i Peisen.»

## English edition

`en.html` is the whole scripture in English, with the same verse numbers, so `en.html#kron-3-5` and `index.html#kron-3-5` are the same verse. The **EN / NO** button in the top bar switches language and keeps your place in the book.

- English text: `js/skriften-en.js`, people: `js/personer-en.js`.
- When you add or change a verse in `js/skriften.js`, do the same in `js/skriften-en.js`, so that both have exactly the same chapters and the same number of verses.
- The AI page (`ai.html`) is only in Norwegian.

## Bruk

- **Bla:** dra i et hjørne av siden, trykk ytterst på en side, bruk pilene nederst eller piltastene. Glidebryteren hopper raskt gjennom boka.
- **Forsiden** viser dagens vers, et tilfeldig vers fra skriften. Trykk «Åpne boken» for å lese det der det står, eller «Nytt vers» for et nytt.
- **Innhold:** «Innhold» øverst (☰ på mobil), eller innholdssiden inne i boka.
- **Personer:** knappen ved siden av viser alle personene i boka, hva de sier og hvor de er nevnt.
- **Søk:** skriv et ord (`mango`) eller en referanse (`Krøn 3:5`, `1 peis 2`).
- **Del et vers:** trykk på versnummeret. Teksten og en lenke blir kopiert.
- **Lenker:** `index.html#kron-3-5` åpner boka på Krøn 3:5. Du kan også lenke til et kapittel (`#kron-3`) eller en bok (`#1peis`).
- Siden husker hvor du slapp og viser en «Fortsett»-knapp neste gang du kommer tilbake.
- **English:** knappen «EN» øverst åpner den engelske utgaven på samme sted i boka.
- **Spør AI:** knappen «Spør AI» øverst (💬 på mobil) åpner `ai.html`. Der kan du stille spørsmål om boken. Svarene viser til vers, og du kan trykke på dem for å åpne verset i boka.

## AI-siden (`ai.html`)

Alle kan bruke AI-en, uten nøkkel eller innlogging. Slik henger det sammen:

```
ai.html (GitHub Pages)  →  server i Lovable Cloud (edge-funksjonen «spor-skriften»)  →  OpenRouter
```

- **Serveren** ligger i Lovable-prosjektet «Peisen – server for Spør Skriften». Koden står også i `server/spor-skriften.ts`, og databasetabellen i `server/database.sql`.
- **OpenRouter-nøkkelen** ligger som hemmeligheten `OPENROUTER_API_KEY` på serveren. Den skal aldri inn i koden her, for repoet og nettsiden er offentlige.
- **Boka** henter serveren selv fra nettsiden (`js/skriften.js` og `js/personer.js`). Endrer du boka, får AI-en med seg det innen 10 minutter etter at nettsiden er oppdatert.
- **Grenser**, så ingen kan tømme kontoen: 30 spørsmål per person per time og 500 totalt per døgn. Det kan endres med `MAKS_PER_TIME` og `MAKS_PER_DAG` på serveren. Sett gjerne også en kredittgrense på nøkkelen hos OpenRouter.
- **Modellen** er Claude Haiku 5.5 (rundt et par øre per spørsmål). Den kan byttes med `OPENROUTER_MODEL` på serveren.

## Filer

```
index.html        siden
css/stil.css      utseende (designet «Galleri»: lyst, med rødt tøyomslag)
js/skriften.js    ALL teksten i boka
js/personer.js    personene og hvilke vers de sier
en.html           den engelske utgaven
js/skriften-en.js all teksten på engelsk (samme vers som js/skriften.js)
js/personer-en.js personene på engelsk
js/bok.js         bokmotoren (sideoppdeling, bla-animasjon, søk)
ai.html           AI-siden: still spørsmål om boken
css/ai.css        utseendet til AI-siden
js/ai.js          AI-siden: sender samtalen til serveren og viser svaret
server/           koden til serveren bak AI-en (kjører i Lovable Cloud)
```

## Legge til nye bøker

All tekst ligger i `js/skriften.js`. En ny bok legges inn i `boker` for testamentet den hører til:

```js
{
  id: "apg",                 // brukes i lenker: #apg-1-3
  navn: "Disiplenes Gjerninger",
  kort: "Apg",               // brukes i referanser: Apg 1:3
  undertittel: "...",
  kapitler: [
    {
      tittel: "Overskrift for kapittel 1",
      innhold: [
        ["Første setning.", "Andre setning.", "Tredje setning."],  // et avsnitt
        ["Nytt avsnitt starter her."]
      ]
    }
  ]
}
```

- Én setning = ett vers. Nummereringen skjer automatisk.
- `{{ ... }}` gir røde bokstaver (ord sagt av den utvalgte disippel).
- `{ overskrift: "..." }` lager en mellomoverskrift inne i et kapittel.

Boka deler seg selv opp i sider, så du trenger ikke tenke på sideskift.

## Publisere

Siden ligger ute på **https://kkinnit-o8.github.io/Peisen/** når GitHub Pages er slått på:

1. Gå til repoet på GitHub → **Settings** → **Pages**.
2. Under «Build and deployment», velg **Source: Deploy from a branch**.
3. Velg grenen med nettsiden og mappen **/ (root)**, og trykk **Save**.
4. Vent et par minutter, så er siden ute.

Hver gang du pusher endringer til den grenen, oppdateres nettsiden av seg selv.

## Legge til en person

Personene ligger i `js/personer.js`. Hver person har et navn, en tittel, en kort beskrivelse, en liste over versene der de snakker (`"dom-5-4"` eller `"dom-6-2:10"` for flere vers på rad), og et søkeord som finner versene de er nevnt i.
