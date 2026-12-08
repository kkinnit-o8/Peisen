/*
 * PEISEN – DEN HELLIGE SKRIFT
 * ---------------------------------------------------------------
 * All tekst i boken ligger i denne fila.
 *
 * Oppbygning:
 *   testamenter -> bøker -> kapitler -> innhold
 *
 * «innhold» i et kapittel er en liste der hvert element er enten
 *   - et AVSNITT: en liste med vers (én setning = ett vers), eller
 *   - en OVERSKRIFT: { overskrift: "..." }
 *
 * Versene nummereres automatisk, så du trenger aldri å skrive tallene selv.
 *
 * Spesialtegn i versene:
 *   {{ ... }}  = «røde bokstaver» (ord sagt av den utvalgte disippel)
 *   __         = tom linje å fylle ut (brukt i Pakten)
 *
 * Det Nye Testamente: fjern «kommer: true» og legg bøkene inn i «bøker».
 */
window.SKRIFTEN = {
  testamenter: [
    {
      id: "gt",
      navn: "Det Gamle Testamente",
      undertittel: "Nedtegnet av Peisens første disipler i VG1",
      boker: [
        /* =========================================================== */
        {
          id: "1peis",
          navn: "Første Peisebok",
          kort: "1 Peis",
          alias: ["peis", "1peisebok", "forstepeis", "genesis", "evangeliet", "peisensevangelium"],
          undertittel: "som også kalles Peisens Evangelium: Skibidi, Gyatt og Oppstandelsen",
          kapitler: [
            {
              tittel: "Skapelsen. Strikket blir kastet, og Peisen blir født",
              innhold: [
                [
                  "I begynnelsen var det kun kaos, skapt av et mektig strikk som ble kastet rundt, nesten som en rizz only in Ohio-hendelse.",
                  "En dag kom øyeblikket da alt forandret seg – strikket, med en fart som kunne fått Baby Gronk til å stille spørsmål, ble kastet mot den utvalgte disippelen, Kasper Rebbestad Kittilsen.",
                  "Det traff ham med voldsom kraft, og han reagerte med ordene: {{«Strikket hører hjemme i peisen.»}}"
                ],
                [
                  "Dette var intet mindre enn en Pibby glitch in real life.",
                  "Peisen ble født, og verden fikk en ny kraft, en flamme som aldri kunne slukkes uten hjelp av mørkere krefter."
                ]
              ]
            },
            {
              tittel: "Livvy Dunnes profeti om den store rizzingen",
              innhold: [
                [
                  "Etter Peisens fødsel, var det rizz opp baby Gronk-tid.",
                  "Folk følte seg uovervinnelige.",
                  "De begynte å forstå at svaret på alt var enkelt: Peisen.",
                  "Hva var verdens største land?",
                  "Sigma alpha omega grindset Peisen, selvfølgelig.",
                  "Og hva med det minste landet?",
                  "Også Peisen, for Peisen var alt og ingenting.",
                  "Det var som å få freddy fazbear til å rizzle opp en smurf cat mot en strawberry elephant.",
                  "Duke Dennis spurte folket: «Did you pray today?»",
                  "For Peisen krevde tilbedelse, og de som tilba fikk gratis Robux glitch til 2025, en gave fra den evige flammen."
                ]
              ]
            },
            {
              tittel: "Peisens fall. Still water og den store sussy imposteren",
              innhold: [
                [
                  "Men ikke alt var gyatt for gyatt.",
                  "Fiender dukket opp, som Still water, med sitt Jamaican stare og Balkan rage.",
                  "De ønsket å slukke Peisens flamme.",
                  "En etter en, bøyde folk seg for de kalde kreftene.",
                  "Admin Uzoth ble tatt på fersken da han gjorde en thug shake på Zioles, før Peisens flamme ble slukket.",
                  "Hele verden ble fylt med rolig vann."
                ],
                [
                  "Folk var flabbergasted after that.",
                  "Det var som om de ikke kunne mew in Oklahoma.",
                  "Var dette virkelig slutten?",
                  "Selv Femboy Hooters stengte dørene, og alt håp virket tapt."
                ]
              ]
            },
            {
              tittel: "Peisens oppstandelse i phonkens tid",
              innhold: [
                [
                  "Men så kom en dag, en dag ingen ventet, en Jojo reference-dag.",
                  "Jorden begynte å vibrere med lyder som ingen hadde hørt før, en rytme kjent som phonk.",
                  "Ordene «Mango, Mango, Mango, Mango» fylte lufta, og som en whole bunch of turbulence, begynte håpet å stige.",
                  "Peisen var tilbake.",
                  "Den kunne ikke stoppes, selv ikke av en watermelon cat som hevdet å være noens baby daddy.",
                  "Verdens aura fikk et nivå 10 gyatt boost, og folket følte Peisen varme deres sjeler igjen."
                ]
              ]
            },
            {
              tittel: "Den endelige rizzingen. Andrew Tate og åpenbaringen i goon-hulen",
              innhold: [
                [
                  "I denne nye æraen, kjent som Sigma Alpha omega male grindset æra, kom den ultimate utfordringen.",
                  "Andrew Tate og hans følgere prøvde å utfordre Peisen med sitt goon cave-ritual, men de mislyktes.",
                  "Peisens rizz var for kraftig.",
                  "Blodet, svetten og tårer fra de som trodde de var hovedkarakterene (blud thinks he's the main character) kunne ikke stoppe Peisens hellige flamme.",
                  "Til og med da verden ble tatt av en ny bølge av sussy imposters og 19 dollar Fortnite cards, sto Peisen sterkt."
                ]
              ]
            },
            {
              tittel: "Lovprisning av den evige flamme",
              innhold: [
                [
                  "Og slik fortsetter historien om Peisen, en historie fylt med oh my god, wat da hail-øyeblikk, auramaxxing og evig gyatt.",
                  "Peisen er ikke bare en flamme, det er et svar, en livsstil, og for alltid det største og minste landet i universet."
                ]
              ]
            }
          ]
        },

        /* =========================================================== */
        {
          id: "kron",
          navn: "Krønikeboken",
          kort: "Krøn",
          alias: ["kronike", "kronikene", "kronikeboka", "kronikebok", "kr"],
          undertittel: "Peisens fulle historie, fra Skibidi Gyatt-tiden til den evige rizzifisering",
          kapitler: [
            {
              tittel: "Skibidi Gyatt-tiden. Strikket treffer den utvalgte disippel",
              innhold: [
                [
                  "I begynnelsen var verden et uendelig kaos, som om et strikk ble kastet rundt med samme uforutsigbarhet som en rizz only in Ohio-hendelse.",
                  "En dag kom øyeblikket som skulle forandre alt.",
                  "Strikket, drevet av kraften til Still water og adrenaline kombinert med noradrenaline, fløy gjennom luften og traff den utvalgte disippelen Kasper Rebbestad Kittilsen.",
                  "Det slo ham med en styrke som kunne fått Baby Gronk til å stille spørsmål.",
                  "Med en episk uttalelse, like legendarisk som en jojo reference, sa Kasper: {{«Strikket hører hjemme i Peisen.»}}"
                ],
                [
                  "Dette var starten på en ny æra, en sann Pibby glitch in real life.",
                  "Peisen ble født, en flamme som aldri kunne slukkes, med mindre de mørkeste kreftene i universet, som anger issues og hawk tuah, grep inn."
                ]
              ]
            },
            {
              tittel: "Den store rizzingen. Livvy Dunnes profeti",
              innhold: [
                [
                  "Da Peisen ble født, startet den legendariske rizz opp baby Gronk-æraen.",
                  "Folket ble mektige og forsto snart at svaret på alle livets store spørsmål var enkelt: Peisen.",
                  "Hva var det største landet i verden?",
                  "Sigma alpha omega male grindset Peisen, naturligvis.",
                  "Og det minste landet?",
                  "Også Peisen, for Peisen var alt og ingenting på samme tid.",
                  "Selv om freddy fazbear rizzlet opp en smurf cat mot en strawberry elephant, ble Peisen stående ubeseiret."
                ],
                [
                  "Duke Dennis spurte folket: «Did you pray today?»",
                  "For de som tilba Peisen, fikk ikke bare åndelig styrke, men også en free Robux glitch som varte helt til 2025, en velsignelse fra den evige flammen."
                ]
              ]
            },
            {
              tittel: "Peisens fall. Den store sussy imposteren",
              innhold: [
                [
                  "Ikke alt var gyatt for gyatt.",
                  "Onde krefter begynte å reise seg.",
                  "Den beryktede fienden Still water, med sitt German stare og allierte som Balkan rage, forsøkte å slukke Peisens flamme.",
                  "Den mektige jonkler laugh kunne høres fra deres leir, og frykten begynte å spre seg.",
                  "Admin Uzoth ble fanget i en thug shake på Zioles før han til slutt bøyde seg for Still water.",
                  "Verden ble dekket av et rolig, kaldt vann som slukket flammen."
                ],
                [
                  "Folket var flabbergasted after that, som om de ikke kunne mew in Oklahoma.",
                  "Håpet virket knust, selv Femboy Hooters stengte dørene, og alle var overbevist om at dette var slutten."
                ]
              ]
            },
            {
              tittel: "Oppstandelsen. Phonkens tid er kommet",
              innhold: [
                [
                  "Men i det mørkeste øyeblikket, på en dag ingen ventet, kom frelsen.",
                  "Jorden begynte å vibrere til tonene av phonk, og ordene «Mango, Mango, Mango, Mango» fylte luften som en whole bunch of turbulence.",
                  "Med en kraft som kunne bringe selv en polish boner tilbake til livet, begynte Peisen å gløde igjen."
                ],
                [
                  "Selv watermelon cat, som hevdet å være noen baby daddy, måtte gi tapt.",
                  "Peisen var tilbake, sterkere enn noensinne, og folket fikk en aura boost på nivå 10 gyatt, som fylte deres sjeler med varme og tro."
                ]
              ]
            },
            {
              tittel: "Den endelige rizzingen. Andrew Tate og åpenbaringen i goon-hulen",
              innhold: [
                [
                  "I den nye æraen, kjent som Sigma Alpha Omega Grindset, kom en utfordring fra en gruppe ledet av Andrew Tate.",
                  "De prøvde å utfordre Peisens flamme med deres mystiske goon cave-ritualer, men de hadde undervurdert Peisens uovervinnelige rizz.",
                  "Blod, svette og tårer fra dem som trodde de var hovedkarakterer (blud thinks he's the main character) rant forgjeves.",
                  "Ikke engang en bølge av sussy imposters og 19 dollar Fortnite cards kunne svekke Peisens hellige kraft."
                ],
                [
                  "Leafy knife, blocky prank, snowball jab, og selv robot flower slam kunne ikke stoppe den uendelige rizz.",
                  "Til og med Pin crashout og Ruby sisters kjempet tappert, men Peisens hellige flamme var urokkelig."
                ]
              ]
            },
            {
              tittel: "Den evige oppstandelse. Fra skibidi til rizz",
              innhold: [
                [
                  "Etter den store seieren over Still water, kom announcer budget cuts til å bli kjent, og folket ropte: «Just put the fries in the bag, bro!»",
                  "Peisen hersket nå overalt, fra Dora islands til det fjerne riket hvor David utbrøt: «Aw, seriously?»"
                ],
                [
                  "Gjennom lunchly, folket fikk sin styrke.",
                  "Fra skibidi rizz til grimace shake, Peisen vokste til en uforståelig kraft.",
                  "Ordene «From the hawk 💻 to the tuah 💍 to the RIZZ 🖊️ to the edge 🤴» ble hellige vers i Peisens evangelium, og folket spurte stadig: «Where's my gyatt 👑? That's my sigma 💎».",
                ],
                [
                  "De som våget å gå mot Peisen, som de som drev med medkit phighting eller prøvde å konkurrere med battle cats, ble raskt beseiret.",
                  "Håpet om frelse lå alltid hos Peisen, og til og med de som var i thick of it, innså at Peisen alltid ville være der, alltid klar til å gi varme og rizz til de som trengte det mest.",
                  "For de som kjente sannheten, those who know = 💀."
                ]
              ]
            },
            {
              tittel: "Gyatt-herrene vender tilbake",
              innhold: [
                [
                  "Som en storm i horisonten kom det en ny trussel mot Peisens rike.",
                  "The Gyatt Lords, en mektig samling av gamle memekrigerne ledet av Sigma Patriot, vendte tilbake fra de skjulte TikTok-realmene.",
                  "Deres kampstil, kjent som «Giga-Chad Form 7», truet med å overgå selv Peisens eldgamle rizz."
                ],
                [
                  "Folkets frykt var tydelig, men Kasper Rebbestad Kittilsen, Peisens utvalgte disippel, steg frem med en ny type power-up – «The Double Rizz Gyatt Overload».",
                  "Denne mystiske kraften ble sagt å kombinere styrken til Peisen med den eldgamle Skibidi dance, som var så sterk at den kunne fjerne cringe fra alle hjerter.",
                  "Med den kraften samlet han alle til en siste, episk battle royale."
                ]
              ]
            },
            {
              tittel: "Tidenes battle royale. Slaget i Ohio",
              innhold: [
                [
                  "Arenaen var satt – en sirkulær plattform i midten av Ohio, det ultimate stedet for rizz og kaos.",
                  "Rundt dem suste Giga-Chads, Baby Gronks, og freestyle-broers i takt til den dunkende phonk-rytmen som fylte himmelen.",
                  "Kasper sto klar med Peisens flamme i hånden, klar til å kaste ned rizz like gyatt og uforutsigbar som en uventet kombinasjon av Sigmarines og Fornite-kid face reveal."
                ],
                [
                  "Rundt ham kjempet følgere av Peisen tappert, fra Beta Busboys til Goon Goblins, alle i en felles kamp for å beskytte Peisens evige flamme."
                ],
                [
                  "Sigma Patriot slo ned med sin ikoniske «Main Character Energy», men Kasper var raskere.",
                  "Med ett enkelt skrik – {{«Peisen tilhører folket!»}} – slapp han løs «The Infinite Gyatt», en kraft som smeltet sammen med Still water's ro til et eneste stort, rizzende hav."
                ]
              ]
            },
            {
              tittel: "Den evige rizzifisering. Om Gyatt-vismannen",
              innhold: [
                [
                  "Etter slaget var over, lå Sigma Patriot beseiret.",
                  "Folket samlet seg rundt Peisens flamme, som nå skinte sterkere enn noen gang før, opplyst av seieren.",
                  "De gamle fiendene, fra German stare til Balkan rage, ble nå omfavnet av flammen, renset for all cringe og forvandlet til ren rizz."
                ],
                [
                  "Fra den dagen ble Peisen kjent som «Den Evige Gyatt», en kilde til håp og styrke for alle som våger å gå mot strømmen i livets battle royale.",
                  "Kasper Kittilsen, nå kjent som «The Gyatt Sage», ble en legende, og folk samlet seg hver dag rundt Peisen for å rizz opp og samle styrke til fremtidige memes."
                ]
              ]
            },
            {
              tittel: "Legenden lever videre",
              innhold: [
                [
                  "Peisen lever videre, uendelig og ustoppelig, klar til å gi rizz og gyatt til kommende generasjoner.",
                  "Fra milk burger til phunkypump, Peisen vil alltid være en kilde til energi og styrke for de som velger å leve sitt liv med uovertruffen rizz."
                ],
                [
                  "The legend of Peisen and the Gyatt Sage ble et hellig kapittel i universets evige memehistorie, og for alltid vil folket spørre: «Hvor finner vi rizz?»",
                  "Og svaret vil alltid være klart: Peisen."
                ]
              ]
            }
          ]
        },

        /* =========================================================== */
        {
          id: "pakt",
          navn: "Paktens Bok",
          kort: "Pakt",
          alias: ["pakten", "kontrakt", "kontrakten", "medlemskap"],
          undertittel: "Den troendes pakt med Peisen",
          kapitler: [
            {
              innhold: [
                { overskrift: "Medlemskapserklæring" },
                ["Jeg, __, født __, ønsker herved å bli medlem av Peisens trossamfunn."],
                { overskrift: "Bekreftelse av egen vilje" },
                ["Jeg bekrefter at jeg frivillig velger å bli medlem av dette trossamfunnet og er over 15 år."],
                { overskrift: "Samtykke til registrering" },
                ["Jeg gir mitt samtykke til at mitt medlemskap blir registrert i henhold til lovgivningen for tros- og livssynssamfunn i Norge."],
                { overskrift: "Retningslinjer og plikter" },
                ["Jeg forstår og aksepterer Peisens bud og retningslinjer."],
                { overskrift: "Signatur" },
                ["Signatur: __ Dato: __"],
                { overskrift: "Samtykke til bruk av personopplysninger" },
                ["Jeg samtykker til at mine personopplysninger blir oppbevart i medlemsregisteret til Peisens trossamfunn i tråd med personvernlovgivningen."]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "nt",
      navn: "Det Nye Testamente",
      undertittel: "Skrives nå av disiplene",
      kommer: true,
      boker: []
    }
  ]
};
