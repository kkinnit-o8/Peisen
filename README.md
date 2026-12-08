# 🔥 Peisen – Den Hellige Skrift

Den offisielle «bibelen» for Peisen-troen, laget som en nettside der skriften er en fysisk bok du blar i.

## Innhold

**Det Gamle Testamente** (skrevet i VG1):

| Bok | Forkortelse | Hva det er |
|---|---|---|
| Første Peisebok | `1 Peis` | «Peisens Evangelium: Skibidi, Gyatt og Oppstandelsen» (den korte versjonen), 6 kapitler |
| Krønikeboken | `Krøn` | Hele historien i 10 kapitler, fra Skibidi Gyatt-tiden til «Legenden lever videre» |
| Paktens Bok | `Pakt` | Medlemskontrakten |

**Det Nye Testamente** står i innholdsfortegnelsen som «kommer snart».

Hver setning er ett vers med eget nummer, så du kan vise til den som i Bibelen, for eksempel **Krøn 1:5**:
> «Strikket hører hjemme i Peisen.»

## Bruk

- **Bla:** dra i et hjørne av siden, trykk ytterst på en side, bruk pilene nederst eller piltastene. Glidebryteren hopper raskt gjennom boka.
- **Innhold:** ☰-knappen øverst til venstre, eller innholdssiden inne i boka.
- **Søk:** skriv et ord (`mango`) eller en referanse (`Krøn 3:5`, `1 peis 2`, `pakt`).
- **Del et vers:** trykk på versnummeret. Teksten og en lenke blir kopiert.
- **Lenker:** `index.html#kron-3-5` åpner boka på Krøn 3:5. Du kan også lenke til et kapittel (`#kron-3`) eller en bok (`#1peis`).
- Siden husker hvor du slapp og viser en «Fortsett»-knapp neste gang du kommer tilbake.

## Filer

```
index.html        siden
css/stil.css      utseende
js/skriften.js    ALL teksten i boka
js/bok.js         bokmotoren (sideoppdeling, bla-animasjon, søk)
```

## Skrive Det Nye Testamente

All tekst ligger i `js/skriften.js`. For å legge til en ny bok, fjern `kommer: true` fra Det Nye Testamente og legg til bøker i `boker`:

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

Siden er bare statiske filer uten byggesteg. Du kan åpne `index.html` direkte, eller legge den ut gratis med GitHub Pages (Settings → Pages → «Deploy from a branch»), Netlify eller Cloudflare Pages.
