# 🔥 Peisen – Den Hellige Skrift

Den offisielle «bibelen» for Peisen-troen, laget som en nettside der skriften er en fysisk bok du blar i.

## Innhold

**Det Gamle Testamente** (skrevet i VG1):

| Bok | Forkortelse | Hva det er |
|---|---|---|
| Første Peisebok | `1 Peis` | «Peisens Evangelium: Skibidi, Gyatt og Oppstandelsen» (den korte versjonen), 6 kapitler |
| Krønikeboken | `Krøn` | Hele historien i 10 kapitler, fra Skibidi Gyatt-tiden til «Legenden lever videre» |
| Vismannens Bok | `Vism` | Kasper blir gammel, bygger alteret ved Hjellevannet og profeterer om Domas (leder opp til Det Nye Testamente) |

**Det Nye Testamente** (skrevet i VG3):

| Bok | Forkortelse | Hva det er |
|---|---|---|
| Domas' Evangelium | `Dom` | Den siste disippel, Domas Stapelapis, stopper Hypergamien ved Hjellevannet i det 2025. år. 17 kapitler med lignelser |
| Skienbrevet | `Skien` | Domas' brev til gng-en sin, skrevet natten før han reiste gjennom flammen |
| Åpenbaringen | `Åp` | Synet som clanker 67 fikk ved Hjellevannet |

Hver setning er ett vers med eget nummer, så du kan vise til den som i Bibelen, for eksempel **Krøn 1:5**:
> «Strikket hører hjemme i Peisen.»

## Bruk

- **Bla:** dra i et hjørne av siden, trykk ytterst på en side, bruk pilene nederst eller piltastene. Glidebryteren hopper raskt gjennom boka.
- **Forsiden** viser dagens vers, et tilfeldig vers fra skriften. Trykk «Åpne boken» for å lese det der det står, eller «Nytt vers» for et nytt.
- **Innhold:** «Innhold» øverst (☰ på mobil), eller innholdssiden inne i boka.
- **Personer:** knappen ved siden av viser alle personene i boka, hva de sier og hvor de er nevnt.
- **Søk:** skriv et ord (`mango`) eller en referanse (`Krøn 3:5`, `1 peis 2`).
- **Del et vers:** trykk på versnummeret. Teksten og en lenke blir kopiert.
- **Lenker:** `index.html#kron-3-5` åpner boka på Krøn 3:5. Du kan også lenke til et kapittel (`#kron-3`) eller en bok (`#1peis`).
- Siden husker hvor du slapp og viser en «Fortsett»-knapp neste gang du kommer tilbake.

## Filer

```
index.html        siden
css/stil.css      utseende (designet «Galleri»: lyst, med rødt tøyomslag)
js/skriften.js    ALL teksten i boka
js/personer.js    personene og hvilke vers de sier
js/bok.js         bokmotoren (sideoppdeling, bla-animasjon, søk)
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
