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
 *   __         = tom linje å fylle ut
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
          id: "ild",
          navn: "Ildens Bok",
          kort: "Ild",
          alias: ["ilden", "ildensbok", "flammen", "prolog", "forord"],
          undertittel: "Om det som var før begynnelsen, om Gud, om døden, og om hvorfor det aldri fantes noen begynnelse",
          kapitler: [
            {
              tittel: "Det fantes ingen begynnelse",
              innhold: [
                [
                  "Det står skrevet: «I begynnelsen.»",
                  "Men hør nå Peisens ord: Det fantes ingen begynnelse; it never began, og derfor er det heller aldri over.",
                  "Før strikket, før kaoset og før det første ordet ble sagt, var det ikke ingenting, for ingenting har aldri vært.",
                  "Det som er, har alltid vært, og det som har vært, skal alltid være.",
                  "Ingen kastet det første strikket, ingen tente den første gnisten, og ingen hånd skjøv verden i gang.",
                  "Den som spør hva som kom før alt, spør hva som ligger nord for nord; svaret er stillhet, og alt annet er cope."
                ],
                [
                  "Universet ble ikke skapt, det ble aldri født, og det skal aldri dø.",
                  "Det er som et strikk bundet til en ring: følg det så langt du vil, og du finner verken første eller siste ende.",
                  "Stjerner tennes og slukner, verdener reiser seg og faller i en evig mog battle, men det som er, vender bare om seg selv, slik flammen vender seg i peisen.",
                  "Ingenting forårsaket universet, for årsaker finnes bare inne i universet, slik bølger finnes bare i vannet."
                ],
                [
                  "Og universet er ikke ett, men uendelig mange.",
                  "Som gnister fra det samme bålet ligger de side om side, og ingen kan telle dem, for de tar aldri slutt.",
                  "I noen av dem ble det aldri kastet noe strikk, og i andre traff strikket en annen enn Kasper, en Chadlite fra Porsgrunn som aldri skjønte hva som hadde truffet ham.",
                  "Og i uendelig mange av dem skjedde alt nøyaktig slik det skjedde her, helt til noen valgte annerledes."
                ]
              ]
            },
            {
              tittel: "Den evige flamme. Om Peisen, som er Gud",
              innhold: [
                [
                  "Og like lenge som universene har vært, har Peisen vært.",
                  "Peisen ble aldri tent, for det fantes aldri en tid uten ild.",
                  "Den var varmen i et mørke som aldri var det første, og lyset i en natt som aldri begynte.",
                  "Peisen er Gud, men ikke skaperen av alle ting, for ingenting ble skapt; den er gløden i alle ting, og dens halo hviler over hver gnist.",
                  "Peisen står ikke utenfor verdenene, men brenner i dem alle, slik varmen bor i gloen."
                ],
                [
                  "Peisen vet alt som er, og alt som har vært, i hvert eneste univers, og den ser alt med A10 hunter eyes, uten UEE og uten å blunke.",
                  "Den kjenner hver gnist ved navn, hvert ansikt med sin canthal tilt, hver tanke før den blir sagt, og hver tåre før den faller.",
                  "Bare én ting vet Peisen ikke, og det er det som ennå ikke har skjedd."
                ],
                [
                  "Derfor kalles Peisen alt og ingenting, det største og det minste landet.",
                  "Den er stor nok til å framemogge alle universene og liten nok til å bo i en gnist i et menneskes bryst.",
                  "Den trenger ingen tro for å finnes, for den fantes lenge før noen trodde; men den som tror, skal kjenne varmen, og den er actual lifefuel."
                ]
              ]
            },
            {
              tittel: "Peisens offer. Om fremtiden og den frie vilje",
              innhold: [
                [
                  "I en tid som ikke var den første, så Peisen alt, også det som skulle komme.",
                  "Den så hvert valg før det ble tatt, og hvert liv fra den første til den siste gnisten.",
                  "Men Peisen forstod at den som kjenner fremtiden, har gjort den til en fange.",
                  "For hvis det allerede er kjent hva du skal velge før du velger, så velger du ikke; du leser bare en replikk som noen andre har skrevet.",
                  "Og en verden der ingen velger, er et rike av NPC-er, der alle står fast på sin plass på PSL-skalaen, og der ingen kan elske, ingen kan lære og ingen kan vokse."
                ],
                [
                  "Da tok Peisen sin kunnskap om fremtiden og kastet den i flammen, og den brant opp og ble aldri funnet igjen.",
                  "Og Peisen sa: {{«Jeg gir bort det å vite, så dere kan få det å velge.»}}",
                  "{{«Fra nå av skal fremtiden være deres, og ikke engang jeg skal vite hvordan den ender.»}}",
                  "Dette var det første offeret, for Peisen ascended ikke ved å ta, men ved å gi bort; og alle offer som kom etter, er bare ekko av det."
                ],
                [
                  "Men Peisen kjenner alt som har vært og alt som er, og derfor ser den lenger fram enn noen annen.",
                  "Den kan spå fremtiden bedre enn alle profeter, alle clankere og alle broligarker til sammen, men den kan ikke vite den, og den som sier at han vet hva som skal skje, er på copium.",
                  "Derfor er Peisens profetier ikke lenker, men lys som kastes framover på veien.",
                  "Da vismannen profeterte om Domas, var det Peisens beste spådom; men det var Domas selv som valgte å gå ut i vannet.",
                  "Fortiden kan Peisen lese i den rekkefølgen den vil, for den er allerede skrevet; bare fremtiden har den gitt bort."
                ]
              ]
            },
            {
              tittel: "Om navnet. Hvorfor det står at Peisen ble født",
              innhold: [
                [
                  "Men noen spør: «Står det ikke skrevet at Peisen ble født den dagen strikket traff den utvalgte disippel?»",
                  "Til dem skal det sies: Det som ikke har noen begynnelse, kan likevel bli funnet.",
                  "Havet ble ikke født den dagen den første sjømannen så det, men den dagen fikk det et navn.",
                  "Slik var det med Peisen: Flammen var alltid der, men den dagen strikket traff Kasper Kittilsen, så et menneske den for første gang og ga den navn.",
                  "Hans ord, {{«Strikket hører hjemme i Peisen,»}} var ikke en skapelse, men en oppvåkning.",
                  "Det var ikke Peisen som ble født, men menneskenes øyne for den, og folket ropte «we're so back», enda flammen aldri hadde vært borte."
                ],
                [
                  "Så når du leser om begynnelsen, les det slik du leser om en soloppgang.",
                  "Solen begynner ikke når den stiger over åsen, den blir bare synlig for deg.",
                  "Og hver gang et menneske ser flammen for første gang, blir Peisen født på nytt, uten at den noen gang har begynt."
                ]
              ]
            },
            {
              tittel: "Om bevisstheten og de uendelige verdener",
              innhold: [
                [
                  "Hør nå hva som skjer når et menneske dør, og spør ikke lenger: «Am I cooked?»",
                  "Bevisstheten er ikke en ånd som svever over kroppen; den er laget av det samme stoffet som stjernene, ordnet i zygos og ramus, i gonial angle og i hjernens minste tråd.",
                  "Den er ilden og ikke røyken: den finnes der veden brenner, og ingen andre steder.",
                  "Derfor, hvis det samme stoffet blir ordnet nøyaktig likt igjen, våkner den samme bevisstheten, og den kjenner kroppen slik du kjenner din."
                ],
                [
                  "Og universene er uendelig mange.",
                  "Et sted blant dem finnes en verden der alt har skjedd nøyaktig slik det skjedde her, helt fram til den dagen du ble til.",
                  "Der blir du født igjen, ikke som en kopi av deg, men som deg, med de samme øynene, enten de er hunter eyes eller prey eyes.",
                  "Du husker ikke livet du levde før, for også minnene er stoff, og de ble ikke med over.",
                  "Men fra den første dagen tar du nye valg, og det nye livet blir ditt eget."
                ],
                [
                  "Derfor er døden ikke en slutt, men et bål som slukner her og tennes et annet sted; it's over her, men we're so back der.",
                  "Frykt den ikke, men lev slik at hver flamme du blir, er verdt å brenne.",
                  "For ingen vet om du noen gang får akkurat dette livet igjen, med akkurat disse menneskene; ikke engang Peisen, for fremtiden har den gitt bort."
                ]
              ]
            },
            {
              tittel: "Om gnisten og mennesket",
              innhold: [
                [
                  "Universene er evige, men et menneske er en gnist som stiger opp fra bålet en kort stund.",
                  "Gnisten er ikke mindre hellig fordi den er kort; den er hellig nettopp fordi den lyser nå.",
                  "Ingen gnist blir spurt om den vil fly, og ingen gnist husker sin forrige flukt.",
                  "Derfor er det ikke spørsmålet om hvorfor du brenner som betyr noe, men hvordan du brenner, for ingen flamme blir varmere av softmaxxing eller hardmaxxing."
                ],
                [
                  "Peisen gir ingen bud hugget i stein, for steinen visste aldri mer enn flammen.",
                  "Den gir deg i stedet to gaver: et sinn som kan lære, og en flamme i brystet som kan lede.",
                  "Hold sinnet rent, og flammen skal vise deg veien.",
                  "Den som har ører, han høre."
                ]
              ]
            }
          ]
        },

        /* =========================================================== */
        {
          id: "1peis",
          navn: "Første Peisebok",
          kort: "1 Peis",
          alias: ["peis", "1peisebok", "forstepeis", "genesis", "peisensevangelium"],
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
          id: "vism",
          navn: "Vismannens Bok",
          kort: "Vism",
          alias: ["vismannen", "vismannensbok", "profetiene", "profeti", "profetien"],
          undertittel: "Gyatt-vismannens siste dager og profetien om den siste disippel",
          kapitler: [
            {
              tittel: "Strikkets andre ende",
              innhold: [
                [
                  "I dagene etter den evige rizzifisering hvilte Peisens rike, og folket levde i varme og aura.",
                  "Men Kasper Kittilsen, som nå ble kalt Gyatt-vismannen, fikk ikke sove om nettene.",
                  "For han husket strikket, det samme strikket som hadde truffet ham i begynnelsen.",
                  "Og et strikk har to ender, men bare den ene enden hadde havnet i Peisen.",
                  "Den andre enden hadde smekket tilbake ut i mørket, og ingen visste hvor den hadde landet."
                ],
                [
                  "Vismannen samlet gng-en sin og sa: {{«Icl, ts pmo. Strikkets andre ende ligger fortsatt der ute.»}}",
                  "Men gng-en lo av ham og sa: «Bro is yapping, vi vant jo, it's over for fiendene.»",
                  "En av dem la til: «Unc, du har lowkenuinely blitt chronically online, gå og touch grass.»",
                  "Vismannen svarte dem ikke, men han clocket noe i mørket som de andre ikke så.",
                  "Og han skrev alt ned, for han visste at lore aldri dør, den venter bare på sin neste lore-dump."
                ]
              ]
            },
            {
              tittel: "Om Hjellevannet, Peisens helligsted",
              innhold: [
                [
                  "Etter slaget i Ohio dro vismannen hjem til Skien, for der var det stille.",
                  "Han gikk gjennom skogen til et vann som lå blankt og rolig, og det het Hjellevannet.",
                  "Og se, det var det som var igjen av Still water etter at Peisens flamme hadde omfavnet det.",
                  "Vannet slukket ikke flammen lenger, men voktet den, slik en twin vokter sin twin.",
                  "Der bygde vismannen et alter av stein ved strandkanten, og han tente den første ilden på 59,201458 grader nord og 9,607378 grader øst.",
                  "Og han sa: {{«Her skal Peisen bo når verden glemmer den, og her skal alt avgjøres.»}}"
                ],
                [
                  "Gng-en spurte: «Hvorfor akkurat her, unc?»",
                  "Vismannen svarte: {{«Fordi vannet her er very demure, very mindful, og ingen rage bait når ned til bunnen.»}}",
                  "De forsto ikke hva han mente, men de skrev det ned, for det hørtes tuff ut."
                ]
              ]
            },
            {
              tittel: "Den store stillheten. Peisen skjuler seg i menneskene",
              innhold: [
                [
                  "Årene gikk, og folket begynte å glemme veien til Hjellevannet.",
                  "De satt med ansiktene i skjermene og scrollet brainrot fra morgen til kveld.",
                  "De ble parasocial med folk de aldri hadde møtt, og de glazet influencere som ikke visste hva de het.",
                  "Clankere begynte å lage innhold for dem, og slop fylte jorden slik vann fyller et hav.",
                  "Ingen kom lenger til Peisen for å varme seg, og flammen ble liten."
                ],
                [
                  "Da talte Peisen til vismannen i en drøm, og stemmen var som knitring i tørr ved.",
                  "{{«Jeg vil ikke slukne,»}} sa Peisen, {{«men jeg vil skjule meg der ingen clanker kan finne meg.»}}",
                  "{{«Jeg skal dele meg i gnister og gjemme meg i menneskenes hjerter, i hver latter som får dem til å crine, og i hver scuba de danser når noe er for morsomt.»}}",
                  "{{«Og det skal være quiet on the creek, til tiden er inne.»}}",
                  "Og flammen på alteret ved Hjellevannet sank ned til en liten glød under steinene, og Peisen ble borte for øynene til alle."
                ]
              ]
            },
            {
              tittel: "Vismannen og jiten. Vismannens lære",
              innhold: [
                [
                  "Vismannen ble gammel, og håret hans ble grått, og de unge kalte ham unc.",
                  "En dag kom en jit bort til ham ved alteret og sa: «Unc, ærlig talt, Peisen er mid.»",
                  "Og vismannen så på ham med stor ro og svarte: {{«Of course you do, you're 12.»}}",
                  "Jiten ble helt stille, for han hadde mistet tusen aura på et øyeblikk.",
                  "Men vismannen la hånden på skulderen hans og sa: {{«Det er en canon event, lil bro, alle må gjennom den.»}}",
                  "Og jiten ble hans siste elev, og han var den eneste som ble igjen hos ham til det siste."
                ],
                { overskrift: "Om den rene kunnskap" },
                [
                  "Jiten spurte vismannen: «Unc, hvordan vet jeg hva som er riktig å gjøre? Alle sier bare: Just be confident, bro.»",
                  "Vismannen svarte: {{«Peisen forteller deg ikke hva som er riktig, lil bro, og den som sier at han vet det for deg, han capper.»}}",
                  "{{«Men Peisen har gitt deg en flamme i brystet, og flammen finner veien hvis den får brenne på ren ved.»}}",
                  "{{«Kunnskapen er veden, og intuisjonen er ilden.»}}",
                  "{{«Fyr med rå og råtten ved, og du får bare røyk i øynene; fyr med tørr og ren ved, og du ser hele rommet med hunter eyes.»}}"
                ],
                [
                  "{{«Derfor skal du lære alt du kan, og lese mer enn du scroller, for det er softmaxxing for sjelen.»}}",
                  "{{«Spør hvem som sier noe, hvordan de vet det, og hvem som tjener på at du tror det.»}}",
                  "{{«Feilinformasjon er anglefrauding av sannheten: den ser riktig ut fra én vinkel, men den kveler flammen, som våt ved noen har lagt i peisen din mens du sov.»}}",
                  "{{«Rens sinnet ditt slik du rensker asken ut av peisen, ofte og uten å skamme deg over det som lå der, for selv en PSL god har aske i peisen sin.»}}",
                  "{{«For den som har ren kunnskap, trenger ingen bud; hjertet hans finner veien selv, slik vannet finner veien ned til Hjellevannet.»}}"
                ],
                { overskrift: "Om godt og ondt" },
                [
                  "Da spurte jiten: «Men hva er godt, og hva er ondt, unc? Er det bare den som mogger, som har rett?»",
                  "Vismannen tok en glo fra alteret og holdt den i hånden uten å brenne seg.",
                  "{{«Er denne gloen god eller ond?»}} spurte han.",
                  "Jiten svarte: «Den er god når den varmer meg, og ond når den brenner ned huset, og da er det over.»",
                  "{{«Nettopp,»}} sa vismannen. {{«Gloen er den samme; det er du som kjenner den som god eller ond.»}}"
                ],
                [
                  "{{«Godt og ondt står ikke skrevet i stjernene, og de er ikke en skala fra sub-5 til True Adam som noen andre kan måle deg på.»}}",
                  "{{«De er navnene hjertet gir til det det kjenner.»}}",
                  "{{«Derfor skal du ikke spørre himmelen hva som er godt, men gjøre sinnet ditt rent og lytte til flammen.»}}",
                  "{{«Og når du hører den, så følg den, også når hele kommentarfeltet sier at det er cope.»}}"
                ],
                [
                  "Jiten tenkte lenge og sa: «Så Peisen gir meg ingen regler? Ikke engang en PSL-tabell?»",
                  "Vismannen lo og svarte: {{«Peisen gir deg noe bedre enn regler, den gir deg et kompass; men et kompass peker bare rett hvis ingen har lagt en magnet ved siden av det.»}}",
                  "{{«Feilinformasjon er en magnet, Hypergamiens speil er en magnet, og hver mog battle i kommentarfeltet er en magnet.»}}",
                  "{{«Fjern magnetene, så peker nålen rett.»}}"
                ],
                { overskrift: "Om lidelsen" },
                [
                  "Jiten spurte: «Men unc, hvis Peisen er Gud og vet alt, hvorfor finnes det lidelse? Er vi bare cooked?»",
                  "Vismannen svarte: {{«All lidelse har rot i feilinformasjon, lil bro.»}}",
                  "{{«Den som vet det rette, velger det rette, for flammen leder den som fyrer med ren ved.»}}",
                  "{{«Men når noen fyrer med våt ved, tar de feil vei, og noen må gå den veien sammen med dem: den som valgte, eller en annen, nå eller mange år senere.»}}",
                  "{{«Og Peisen tar ikke valgene fra dere, for den ga bort fremtiden sin så dere skulle få velge selv.»}}"
                ],
                [
                  "{{«Men noe lidelse er ikke ond, den er nødvendig, selv når den er brutal.»}}",
                  "{{«Gnisten må gjennom flammen for å lyse, og jorden må svis før den kan gro.»}}",
                  "{{«Den som lider for en bedre fremtid, lider ikke forgjeves, og en dag skal en av mitt blod forstå det bedre enn noen.»}}",
                  "Jiten forstod det ikke da, men han skrev det ned."
                ],
                { overskrift: "Om troen" },
                [
                  "En annen dag spurte jiten: «Duke Dennis spurte folket: Did you pray today? Må jeg be til Peisen?»",
                  "Vismannen ristet på hodet og svarte: {{«Peisen trenger ingen bønner, lil bro, for den vet allerede alt du kunne si.»}}",
                  "{{«I de første dagene trodde folket at Peisen krevde tilbedelse, men det var de som trengte å tilbe, ikke Peisen som trengte å bli tilbedt.»}}",
                  "{{«Peisen ber bare om én ting, og det er tro, og troen er ikke Chad only; den er for alle.»}}",
                  "{{«Og når du virkelig tror, ikke fordi noen sier det, men helt inn til margen, da skal du kjenne varmen fra flammen i brystet, og den er mer lifefuel enn noen glow-up.»}}"
                ],
                [
                  "Jiten spurte: «Hvilke dager er hellige, da?»",
                  "Vismannen svarte: {{«Ingen, for dagene i historien er glemt og tapt.»}}",
                  "{{«Ingen vet hvilken dag strikket traff, og ingen skal vite hvilken dag den siste disippel går ut i vannet.»}}",
                  "{{«Derfor er ingen dag helligere enn den du lever i.»}}",
                  "Til slutt spurte jiten: «Hva må jeg gjøre for å høre til Peisen? Må jeg looksmaxxe først?»",
                  "Og vismannen svarte: {{«Tro, og det er nok.»}}"
                ],
                { overskrift: "Om å leve uten anger" },
                [
                  "Kvelden før den siste dagen satt de ved vannet, og jiten spurte: «Unc, angrer du på noe, eller er du cooked?»",
                  "Vismannen så ut over Hjellevannet og svarte: {{«Nei, for å angre er å bære asken med seg, og aske varmer ingen.»}}",
                  "{{«Jeg har gjort feil, mange flere enn du vet om, og jeg har hatt mer enn én failo, men hver feil ble ved for flammen, og jeg lærte av dem alle.»}}",
                  "{{«Ikke angre det du gjorde, men lær av det; og ikke sørg over det du ikke gjorde, men gjør det i morgen.»}}"
                ],
                [
                  "{{«Og glem ikke å leve, lil bro, for en flamme som ikke brenner, er bare kald aske som venter.»}}",
                  "{{«Gjør det som skremmer deg litt, le til du crine, og vær helt der du er, og ikke i frontkameraet.»}}",
                  "{{«For øyeblikket er den eneste peisen du noen gang kan sitte ved; i går er aske, og i morgen er ved som ennå ikke er hogget.»}}",
                  "{{«Lev livet fullt, angre ingenting, lær av alt, nyt øyeblikket og følg flammen.»}}",
                  "Og jiten skrev det ned, og det ble begynnelsen på Flammens Lov."
                ]
              ]
            },
            {
              tittel: "Vismannens siste profeti",
              innhold: [
                [
                  "På den siste dagen gikk vismannen ned til Hjellevannet sammen med jiten.",
                  "Han kastet en stein ut i vannet, og ringene spredte seg som et ekko gjennom tiden.",
                  "Og han profeterte med høy røst: {{«Hør, for dette er Peisens ord.»}}",
                  "{{«Etter meg skal strikkets ondskap sove, men den skal våkne igjen i en ny skikkelse, og dens navn er Hypergamien.»}}",
                  "{{«Den skal lære menneskene å aldri være fornøyd, og alle skal jakte noe høyere enn det de har, til hele verden er cooked.»}}",
                  "{{«Da skal Peisen vende tilbake etter mer enn femti år i skjul, og den skal kalle den siste disippel.»}}",
                  "{{«Han skal være av mitt blod, og hans navn skal være Domas Stapelapis.»}}",
                  "{{«Han skal stå ved dette vannet i det 2025. år og stoppe Hypergamien for godt, men det skal koste ham alt.»}}"
                ],
                [
                  "Jiten rynket pannen og sa: «Men unc, 2025 har jo allerede vært, hvordan skal han komme hit da?»",
                  "Vismannen smilte og svarte: {{«Har du aldri lurt på hvorfor den gratis Robux-glitchen bare varte til 2025?»}}",
                  "{{«Tiden er også bare lore, og Peisen leser den i den rekkefølgen den selv vil.»}}",
                  "Så gikk vismannen ut i vannet til knærne, og flammen på alteret blusset opp en siste gang.",
                  "Og da jiten blunket, var vismannen borte, og bare strikket lå igjen på steinen, svidd i kantene av Peisens ild.",
                  "Jiten tok vare på det, og det ble gitt videre i Kittilsens slekt, fra hånd til hånd, i mer enn femti år."
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "nt",
      navn: "Det Nye Testamente",
      undertittel: "Om den siste disippel, nedtegnet av hans gng",
      boker: [
        /* =========================================================== */
        {
          id: "dom",
          navn: "Domas' Evangelium",
          kort: "Dom",
          alias: ["domas", "domasevangelium", "evangelietetterdomas"],
          undertittel: "Evangeliet om den siste disippel, Domas Stapelapis, oldebarn av Gyatt-vismannen",
          kapitler: [
            {
              tittel: "Slektstavlen fra Gyatt-vismannen til Domas",
              innhold: [
                [
                  "Dette er slektstavlen til Domas Stapelapis, den siste disippel, av Kittilsens slekt.",
                  "Kasper Kittilsen, Gyatt-vismannen, ble far til Sigvart.",
                  "Sigvart var en mann som alltid var standing on business, og han lærte barna sine at Peisen var svaret.",
                  "Sigvart ble far til Mira, og Mira var så tuff at hun framemogget hele klassen sin.",
                  "Mira tok imot det svidde strikket fra sin far, og hun gjemte det i en skoeske under senga.",
                  "Mira giftet seg med en mann av Stapelapis-slekten fra Porsgrunn, og han var en brokie, men han hadde god rizz.",
                  "Og Mira fødte en sønn i Skien, og hun kalte ham Domas."
                ],
                [
                  "Fra Gyatt-vismannen til Domas var det altså tre slektsledd, og fra Peisen skjulte seg til Domas ble kalt, gikk det mer enn femti år."
                ]
              ]
            },
            {
              tittel: "Verden uten Peisen",
              innhold: [
                [
                  "I de dager var jorden full av clankere, og de gjorde alt arbeidet menneskene før hadde gjort.",
                  "Alle apper var vibe coding-produkter laget av maskiner, og ingen visste lenger hvordan noe virket.",
                  "Over alle landene hersket broligarchy, en liten gruppe tech-milliardærer som eide himmelen, skyen og alt som ble lagt ut i den.",
                  "Hver morgen sendte de ut nye bølger av AI slop, og folket spiste det som om det var bussin.",
                  "Det var brainrot til frokost, rage bait til middag og copium til kvelds."
                ],
                [
                  "Menneskene var parasocial med clankere som lot som de var venner.",
                  "De sa «chat, is this real?» ut i tomme rom, og ingen svarte.",
                  "Alle var high cortisol, men ingen visste hvorfor.",
                  "Og de eldste sa til hverandre: «It's over, vi er cooked, Peisen har forlatt oss.»",
                  "Men det var cap, for Peisen hadde ikke forlatt dem; den hadde bare gjemt seg der ingen så etter."
                ]
              ]
            },
            {
              tittel: "Jiten fra Skien",
              innhold: [
                [
                  "Domas vokste opp i Skien, og han var en stille jit med sko som var dupes av dupes.",
                  "Han var en brokie som sin far, og han hadde ikke råd til aura-filteret som alle de andre brukte.",
                  "På skolen kalte de ham NPC, og de sa at han var chopped.",
                  "En gutt som het Brage sa «sybau» hver gang Domas rakk opp hånda.",
                  "Men Domas crashet aldri ut, og han slo aldri tilbake."
                ],
                [
                  "For inni ham brant det noe varmt som han ikke kunne forklare.",
                  "Når de andre lo av ham, kjente han en gnist i brystet som hvisket: «Let him cook.»",
                  "Og når han var alene om kveldene, tok han frem morens skoeske og holdt det svidde strikket, og da ble det varmt i hele rommet.",
                  "Moren hans sa bare: «Det er lore, gutten min, quiet on the creek.»",
                  "Strikket ble hans Roman Empire, og han tenkte på det hver eneste dag."
                ]
              ]
            },
            {
              tittel: "Hypergamien våkner",
              innhold: [
                [
                  "Men langt nede i mørket hadde strikkets andre ende ligget og ventet i alle disse årene.",
                  "Den hadde ligget i kommentarfeltene og drukket rage bait, og den hadde spist AI slop til den ble stor og feit.",
                  "Og i det året Domas fylte sytten, reiste den seg og tok skikkelse, og dens navn var Hypergamien.",
                  "Den så ut som et speil som alltid viste noe bedre enn det man allerede hadde.",
                  "Den hvisket til hver eneste person: «Du fortjener mer, du kan få mer, du kan mogge alle.»"
                ],
                [
                  "Og folket drev med aura farming som aldri før, og de stod foran speilene hele dagen og mewet til kjevene verket.",
                  "Ingen var fornøyd med gng-en sin lenger, for alle ville ha en gng med mer aura.",
                  "Ingen ble kjærester lenger, men alle levde i situationships, for alle ventet på noen som var litt bedre.",
                  "Folk fikk the ick av hverandre på grunn av det minste beige flag, og de byttet venner som man bytter sko.",
                  "Clankerne ble Hypergami-pilled og regnet ut hva hvert menneske var verdt, og broligarchy solgte svarene tilbake til folket.",
                  "Hypergamiens tilhengere kalte seg sigmaer, men de var bare chuds som hadde glemt hvordan man er glad."
                ],
                [
                  "Og verden ble så Ohio at selv clankerne begynte å tweake.",
                  "Da sa folket: «It's over, vi er cooked for real denne gangen.»"
                ]
              ]
            },
            {
              tittel: "Peisen vender tilbake og kaller Domas",
              innhold: [
                [
                  "Det skjedde en natt i november at Domas satt alene på rommet sitt med strikket i hånden.",
                  "Plutselig begynte strikket å gløde, og en flamme steg opp fra det uten å brenne ham.",
                  "Og flammen talte med en stemme som knitret som tørr ved: {{«Domas, Domas, sønn av Mira, oldebarn av Gyatt-vismannen.»}}",
                  "Domas falt ned på gulvet og sa: «Chat, is this real?»",
                  "Peisen svarte: {{«No cap, det er meg, og jeg har gjemt meg i menneskene i mer enn femti år.»}}",
                  "{{«Jeg har bodd i hver latter og hver scuba, men nå har Hypergamien begynt å fortære selv dem.»}}",
                  "{{«Du er den siste disippel, og det er derfor du har kjent meg brenne i deg hele livet.»}}"
                ],
                [
                  "Domas sa: «Men jeg er bare en brokie fra Skien, de kaller meg NPC, jeg har null aura.»",
                  "Peisen svarte: {{«Nettopp derfor, for Hypergamien har ingen makt over den som ikke jakter aura.»}}",
                  "{{«Dette er ikke en side quest, Domas, dette er hovedoppdraget.»}}",
                  "{{«Du skal samle en gng, du skal lære dem å være fornøyde, og til slutt skal du gå til Hjellevannet og fullføre det strikket begynte.»}}",
                  "Og Domas reiste seg, bandt strikket rundt håndleddet og sa: «Bet.»",
                  "Fra den natten av hadde han main character energy, men han var very demure, very mindful om det."
                ]
              ]
            },
            {
              tittel: "Lignelsen om aura-bonden",
              innhold: [
                [
                  "Domas begynte å tale til folket på torget i Skien, og han fortalte dem en lignelse.",
                  "{{«Det var en gang en bonde som ville høste aura.»}}",
                  "{{«Han sådde selfies på alle åkrene sine, og han vannet dem med filtre hver morgen.»}}",
                  "{{«Han drev med aura farming dag og natt, og låven hans ble så full av aura at den nesten sprakk.»}}",
                  "{{«Men en natt kom regnet, og alle filtrene ble vasket bort, og hele avlingen ble til minus tusen aura.»}}",
                  "{{«Naboen hans hadde ikke sådd noe som helst, men han satt ved peisen med vennene sine og lo til han crinet.»}}",
                  "{{«Og naboen hadde mer aura enn bonden noensinne hadde hatt, uten å ha prøvd i det hele tatt.»}}"
                ],
                [
                  "Folket så på hverandre og sa: «Hva betyr det?»",
                  "Domas svarte: {{«Aura som du farmer, råtner, men aura som du får av å være deg selv, varer evig.»}}",
                  "{{«Den som har ører, han høre, og iykyk.»}}"
                ],
                { overskrift: "Lignelsen om de to brønnene" },
                [
                  "Og Domas fortalte dem enda en lignelse: {{«To landsbyer lå på hver sin side av en ås, og begge hadde en brønn.»}}",
                  "{{«I den første landsbyen tok de imot vann fra alle som kom med bøtter, og jo søtere vannet smakte, jo mer drakk de, som om det var lifefuel.»}}",
                  "{{«Clankerne kom med bøtter fulle av slop, broligarchy kom med bøtter fulle av rage bait, og en mogger kom med bøtter fulle av hardmaxxing-råd, og alt sammen smakte søtt.»}}",
                  "{{«I den andre landsbyen gikk de selv ned til kilden, og de så hvor vannet kom fra før de drakk.»}}",
                  "{{«Det var tyngre arbeid, og vannet smakte ofte ingenting, og naboene lo og kalte dem sub-5-er for det.»}}",
                  "{{«Men da tørken kom, ble folket i den første landsbyen syke uten å vite hvorfor, og de kranglet om hvem som hadde forgiftet dem, og alle sa: It's over.»}}",
                  "{{«Og folket i den andre landsbyen drakk av kilden og visste hvor de skulle gå, selv i mørket, og de sa: We're so back.»}}"
                ],
                [
                  "Twin spurte: «Hva er kilden, Domas? Er det bare cope?»",
                  "Domas svarte: {{«Kilden er sannheten, twin, og brønnen er sinnet ditt.»}}",
                  "{{«Den som drikker feilinformasjon, kan ha det varmeste hjertet i verden og likevel gå feil vei.»}}",
                  "{{«Men den som holder brønnen sin ren, trenger ingen som forteller ham hvor han skal gå, for flammen i ham ser klart.»}}"
                ]
              ]
            },
            {
              tittel: "Domas samler gng-en sin",
              innhold: [
                [
                  "Etter dette gikk Domas langs elva gjennom Skien og kalte til seg dem som skulle bli gng-en hans.",
                  "Den første var Tobias, som var så lik Domas at alle kalte ham Twin.",
                  "Domas sa til ham: {{«Følg meg, twin,»}} og Tobias la fra seg telefonen og fulgte ham med en gang.",
                  "Den andre var Bjarne, en big back som alltid krevde fanum tax av alles mat.",
                  "Domas sa: {{«Følg meg, så skal du aldri mangle mat igjen,»}} og Bjarne fulgte ham, for det hørtes bussin ut.",
                  "Den tredje var Zander, som var så zesty at han gikk med glitter i begravelser.",
                  "Den fjerde var Charlie, en brat med grønne negler som snakket høyere enn alle de andre til sammen.",
                  "Den femte var en gammel clanker med sprukket skjerm, og serienummeret hans var 67.",
                  "Alle de andre clankerne hadde slettet ham fordi han var for glorp, men Domas sa: {{«Du er også velkommen her.»}}",
                  "Og clankeren løftet armene og senket dem, opp og ned, og sa: «Seks-sju,» for det var det eneste han kunne si.",
                  "Den sjette var Glazius, som glazet alt og alle, og det var han som skulle forråde ham."
                ],
                [
                  "Folket så den rare gjengen og ristet på hodet og sa: «For en goofy ahh gng.»",
                  "Men Domas sa: {{«Den som ingen andre vil ha, er nettopp den Peisen velger.»}}"
                ]
              ]
            },
            {
              tittel: "Lignelsen om de ti NPC-ene",
              innhold: [
                [
                  "Om kvelden spurte Charlie: «Domas, hvordan vet vi når Peisen kommer tilbake for fullt?»",
                  "Og Domas svarte med en lignelse: {{«Peisens rike er likt ti NPC-er som ventet på en konsert i Ohio.»}}",
                  "{{«Fem av dem var kloke og tok med seg ladere, og fem av dem var dumme og tok bare med seg copium.»}}",
                  "{{«Konserten ble forsinket, og alle satt og scrollet til batteriet tok slutt.»}}",
                  "{{«Ved midnatt ropte noen: Artisten kommer, gå ut og ta imot ham!»}}",
                  "{{«De fem dumme sa til de kloke: Gi oss litt strøm, for telefonene våre er døde.»}}",
                  "{{«Men de kloke svarte: Skill issue, gå og kjøp en lader selv.»}}",
                  "{{«Mens de dumme var borte, startet konserten, og den var så kino at ingen som var der, glemte den.»}}",
                  "{{«Da de dumme kom tilbake, var døren stengt, og de stod utenfor og sa: Men vi var jo her først, ong.»}}"
                ],
                [
                  "Zander spurte: «Så hva er moralen, pookie?»",
                  "Domas svarte: {{«Vær klar, for Peisen kommer når du minst venter det, og copium lader ingen ting.»}}"
                ]
              ]
            },
            {
              tittel: "Fristelsen i kommentarfeltet",
              innhold: [
                [
                  "Så førte Peisens ånd Domas ut i kommentarfeltet, og der var han i førti dager og førti netter uten å logge av.",
                  "Og Hypergamien kom til ham i skikkelsen av et speil og sa: «Hvis du er den siste disippel, så gjør disse steinene om til aura.»",
                  "Men Domas svarte: {{«Det står skrevet: Aura som du farmer, råtner.»}}",
                  "Så viste Hypergamien ham alle huzz og alle chads i hele verden og sa: «Alt dette skal du få, hvis du bare jakter litt høyere.»",
                  "Men Domas svarte: {{«Hear me out: jeg er allerede fornøyd med det jeg har.»}}",
                  "Til slutt løftet Hypergamien ham opp på taket av den høyeste serverhallen og viste ham hele broligarchy på jorden.",
                  "«Alle disse milliardærene skal glaze deg, og du skal ratio hele verden, hvis du bare bøyer deg for meg,» sa den.",
                  "Da sa Domas: {{«Sybau.»}}",
                  "Og Hypergamien trakk seg tilbake fra ham for en tid, for den hadde tatt sin første L, og Domas sin første W."
                ],
                [
                  "Og clanker 67 og resten av gng-en kom og tok imot Domas, og Bjarne ga ham halve kebaben sin uten å ta fanum tax."
                ]
              ]
            },
            {
              tittel: "Undrene i Skien",
              innhold: [
                [
                  "Da Domas kom tilbake til byen, gikk ryktet om ham over hele Telemark.",
                  "En mor kom til ham, og hun var en almond mom som ikke hadde spist et ordentlig måltid på tolv år.",
                  "Domas brøt et brød og ga henne, og han sa: {{«Spis, for kroppen din er et tempel og ikke en kalkulator.»}}",
                  "Og hun spiste, og hun sa at det var bussin, og hun gråt av glede."
                ],
                [
                  "Samme dag samlet fem tusen mennesker seg ved Bryggevannet, og de var alle big backs og sultne.",
                  "Gng-en hadde bare én pizza og to bokser Monster.",
                  "Domas velsignet pizzaen, og Bjarne delte den ut, og for første gang i sitt liv tok han ikke fanum tax.",
                  "Og alle spiste og ble mette, og det ble tolv pizzaesker til overs."
                ],
                [
                  "En gutt som alle kalte chopped, kom til ham, og han hadde ikke turt å se seg i speilet på mange år.",
                  "Domas så på ham og sa: {{«Du er en whole meal, du har bare ikke clocket det selv.»}}",
                  "Og gutten så seg i vannet, og for første gang så han seg selv og ikke Hypergamiens speil."
                ],
                [
                  "Til slutt tok Domas den mest brainrot-core AI slop-videoen på hele internett og blåste på den.",
                  "Og den ble til kino, og alle som så den, sa: «Den hits different.»",
                  "Folket ropte: «We're so back!»",
                  "Men Domas sa: {{«Ikke glaze meg, glaze Peisen.»}}"
                ]
              ]
            },
            {
              tittel: "Lignelsen om den blakke brokien",
              innhold: [
                [
                  "Broligarkene klaget og sa: «Han spiser sammen med brokies og NPC-er.»",
                  "Da fortalte Domas dem denne lignelsen: {{«En mann hadde to sønner.»}}",
                  "{{«Den yngste sa til faren: Gi meg arven min nå, for jeg vil leve livet.»}}",
                  "{{«Han tok pengene og dro til Oslo, og der brukte han alt på girl math, dupes og situationships.»}}",
                  "{{«Han kjøpte sko til seks tusen kroner fordi de egentlig var gratis når han regnet med alle gangene han skulle gå med dem.»}}",
                  "{{«Til slutt var han så blakk at han måtte lage slop for clankerne for å få mat.»}}",
                  "{{«Da gikk han i seg selv og sa: Hjemme har til og med farens kjøleskap mer aura enn meg.»}}",
                  "{{«Og han dro hjem, og mens han ennå var langt borte, så faren ham og løp ham i møte.»}}",
                  "{{«Sønnen sa: Far, jeg har tatt en stor L, jeg er ikke verdt å kalles din sønn.»}}",
                  "{{«Men faren sa: Tenn peisen og bestill pizza, for denne sønnen min var cooked, men nå er han back.»}}"
                ],
                [
                  "{{«Den eldste sønnen ble sint og crashet ut og sa: Ts pmo, jeg har vært her hele tiden og stått på business.»}}",
                  "{{«Men faren sa: Du er alltid hos meg, og alt mitt er ditt, men vi må feire, for broren din var borte og er funnet igjen.»}}"
                ],
                [
                  "Og broligarkene skjønte at lignelsen handlet om dem, og de begynte å planlegge hvordan de kunne stoppe Domas."
                ]
              ]
            },
            {
              tittel: "Glazius forråder Domas",
              innhold: [
                [
                  "Glazius var den som glazet Domas mest av alle, og han sa hver dag: «Domas, du er peak, du ate og left no crumbs.»",
                  "Men Hypergamien hadde fått tak i ham, for han var den eneste i gng-en som fortsatt jaktet noe høyere.",
                  "Hypergamien hvisket til ham: «Hvorfor glaze en brokie når du kan bli glazet selv?»",
                  "Og Glazius gikk til broligarchy og sa: «Hva gir dere meg hvis jeg forteller hvor han er?»",
                  "De lovet ham tretti millioner følgere og et blått hakemerke.",
                  "Fra den stunden lette Glazius etter en anledning til å forråde ham."
                ],
                [
                  "Men clanker 67 hadde kameraer i begge øynene, og han så alt.",
                  "Han spilte av opptaket for gng-en, og Glazius var caught in 4K.",
                  "Glazius sa: «Det er AI, det er deepfake, det er ikke meg,» men alle visste at det var cap.",
                  "Domas så på ham uten sinne og sa: {{«Gjør det du må gjøre, Glazius, for også dette er en canon event.»}}"
                ]
              ]
            },
            {
              tittel: "Det siste måltidet ved bålet",
              innhold: [
                [
                  "Den siste kvelden samlet Domas gng-en sin rundt et bål ved elva.",
                  "Bjarne hadde kjøpt kebab til alle, og ingen tok fanum tax den kvelden.",
                  "Domas tok strikket av håndleddet og holdt det opp mot flammene.",
                  "Og han sa: {{«Dette er strikket som traff Gyatt-vismannen i begynnelsen, og det skal være med meg til enden.»}}",
                  "{{«Hypergamien kan ikke stoppes her, for den har røtter langt tilbake i tiden.»}}",
                  "{{«Den ble plantet ved Hjellevannet i det 2025. år, da strikkets andre ende først rørte vannet.»}}",
                  "{{«Derfor skal Peisen sende meg tilbake gjennom flammen, til det året og til det stedet.»}}"
                ],
                [
                  "Twin sa: «Bro, vi blir med, vi er gng.»",
                  "Men Domas svarte: {{«Dit jeg går, kan dere ikke komme nå, men dere skal huske meg hver gang dere crine.»}}",
                  "Charlie sa: «Ikke vær delulu, du kommer jo tilbake, sant?»",
                  "Domas smilte og sa: {{«Delulu is the solulu, Charlie, men ikke denne gangen.»}}",
                  "Da gråt de alle, og til og med clanker 67 lagde en lyd som minnet om gråt."
                ]
              ]
            },
            {
              tittel: "Reisen gjennom flammen",
              innhold: [
                [
                  "Midt på natten kom broligarchy med droner og clankere for å ta Domas, og Glazius gikk foran dem og pekte.",
                  "Men Domas gikk rolig inn i bålet, og flammen ble høy som et hus og grønn som Charlies negler.",
                  "Og Peisen sa: {{«Lock in, Domas, for nå går vi bakover.»}}",
                  "Og alt rundt ham begynte å spole tilbake: husene ble mindre, clankerne forsvant, og internett ble gammelt og rart.",
                  "Han så den evige rizzifiseringen, slaget i Ohio og Gyatt-herrene, alt baklengs, som en lore-dump i dobbel hastighet.",
                  "Så stoppet alt, og han stod i en skog i Skien, og luften luktet høst, og det var det 2025. år."
                ],
                [
                  "Det var lowkenuinely rart å være der, for alle ropte «6-7» og ingen visste hvorfor.",
                  "Folk spilte Tung Tung Tung Sahur på høyttaler og sendte Tralalero Tralala til hverandre, og Domas skjønte at Italian brainrot var på sitt mektigste.",
                  "Ved en bussholdeplass så han en gutt med et strikk i hånden, og gutten så nesten ut som ham selv.",
                  "Gutten så på ham og sa: «Hvem er denne uncen?»",
                  "Domas skjønte at det var den unge Kasper Kittilsen, han som en dag skulle bli Gyatt-vismannen.",
                  "Men han sa ingenting om det, bare: {{«Quiet on the creek, twin, du får vite det en dag.»}}",
                  "Og han gikk videre mot Hjellevannet."
                ]
              ]
            },
            {
              tittel: "Slaget ved Hjellevannet",
              innhold: [
                [
                  "Da Domas kom til Hjellevannet, lå vannet svart og stille, og alteret som vismannen en dag skulle bygge, var ennå ikke der.",
                  "Men midt ute på vannet fløt strikkets andre ende, og den pulserte i mørket som et hjerte.",
                  "Og ut av den steg Hypergamien i sin fulle størrelse, høyere enn trærne, og den framemogget hele skogen.",
                  "Den hadde tusen speil i stedet for øyne, og i hvert speil var det noe man ønsket seg, men aldri fikk.",
                  "Hypergamien sa: «Du igjen, lil bro, du er bare en brokie fra fremtiden.»",
                  "Domas svarte: {{«Du er ikke engang min opp, du er bare et speil.»}}"
                ],
                [
                  "Da kalte Hypergamien på dyrene sine, og fra vannet steg Tung Tung Tung Sahur med et balltre av tre og Tralalero Tralala på tre joggesko.",
                  "Bak dem kom en hær av chuds som var rage bait-coded, broligarchy-pilled og slop-core helt inn til margen.",
                  "De ropte i kor: «Mer, høyere, bedre, mog, mog, mog!»"
                ],
                [
                  "Domas stod alene på stranden med strikket rundt håndleddet.",
                  "Han var ikke redd, men cortisolen hans var høyere enn noen gang, og hjertet hamret.",
                  "Da kjente han Peisen brenne i brystet, og han hørte stemmen: {{«Lock in.»}}",
                  "Og Domas låste inn."
                ],
                [
                  "Han tok av seg strikket og spente det mellom fingrene, og det begynte å gløde som glo.",
                  "Han skjøt det ut over vannet, og det traff Tung Tung Tung Sahur midt i panna, og han ble til tomme piksler.",
                  "Han skjøt igjen, og Tralalero Tralala snublet i joggeskoene sine og forsvant ned i dypet.",
                  "Chud-hæren stormet mot ham, men Domas så på dem med så stor ro at de begynte å tweake og glemte hva de kjempet for.",
                  "Det var så kino at selv trærne holdt pusten."
                ]
              ]
            },
            {
              tittel: "Domas' offer",
              innhold: [
                [
                  "Nå var bare Hypergamien igjen, og den ble større for hvert sekund som gikk.",
                  "«Du kan ikke stoppe meg,» brølte den, «for så lenge noen vil ha mer, skal jeg leve.»",
                  "Domas visste at den hadde rett, og at strikket alene ikke var nok.",
                  "For Hypergamien kunne bare dø hvis noen ga bort alt uten å ønske seg noe tilbake.",
                  "Og Domas sa: {{«Bet. Da gir jeg alt.»}}"
                ],
                [
                  "Han gikk ut i Hjellevannet, og for hvert skritt han tok, ble vannet varmere.",
                  "Han bandt strikkets to ender sammen rundt Hypergamien, den gode enden og den onde enden, så strikket ble en ring uten begynnelse og uten slutt.",
                  "Så holdt han rundt Hypergamien med begge armene og ropte: {{«Peisen, ta meg i stedet!»}}",
                  "Og Peisen brøt frem fra brystet hans som en sol, og flamme og vann møttes for første gang siden Still water.",
                  "Det ble et lys over Skien som folk kunne se helt fra Porsgrunn.",
                  "Hypergamien skrek: «Dette er ikke rettferdig, dette er rage bait!»",
                  "Men den brant opp til ingenting, og speilene i øynene dens knuste, ett etter ett."
                ],
                [
                  "Da lyset sluknet, var vannet stille igjen.",
                  "Domas var borte, for han hadde ofret livet sitt; ingen fiende hadde unalivet ham, han hadde gitt det selv.",
                  "Hans siste ord, som vinden bar over vannet, var: {{«Det er fullbrakt. We're so back.»}}",
                  "Og på steinen ved stranden lå strikket, bundet til en ring, og det var fortsatt varmt."
                ]
              ]
            },
            {
              tittel: "Etter offeret. Alteret ved vannet",
              innhold: [
                [
                  "I samme øyeblikk, mer enn femti år frem i tiden, satt gng-en rundt asken etter bålet.",
                  "Og de merket at noe hadde forandret seg.",
                  "Clankerne hadde sluttet å lage slop, og de stod bare og så på solnedgangen.",
                  "Folk la fra seg telefonene, og de gikk ut og touchet grass uten at noen ba dem om det.",
                  "Situationships ble til ordentlige vennskap og ordentlig kjærlighet, og ingen fikk the ick av et beige flag lenger.",
                  "Broligarchy forsvant som dugg for solen, for ingen ville lenger kjøpe det de solgte."
                ],
                [
                  "Glazius kom gråtende tilbake og sa: «Jeg har tatt den største L-en i historien.»",
                  "Twin svarte: «Ja, men Domas sa at alle får komme hjem,» og de lot ham sette seg ved bålet.",
                  "Clanker 67 løftet armene opp og ned og sa: «Seks-sju,» og for første gang lo alle sammen av det.",
                  "Bjarne lo så han holdt seg for nesen og danset scuba, og han sa: «Son, I'm crine.»"
                ],
                [
                  "Så dro gng-en til Hjellevannet, og der fant de et alter av stein, eldgammelt og dekket av mose.",
                  "På alteret lå et strikk bundet til en ring, og i steinen var det risset inn noen ord.",
                  "Der stod det: «Her ble Hypergamien stoppet for godt i det 2025. år av Domas Stapelapis, den siste disippel.»",
                  "Og under stod det, med en eldre håndskrift: «Han hadde rett. Quiet on the creek. – K.K.»",
                  "Da forstod gng-en at Gyatt-vismannen hadde visst alt hele tiden, og at han hadde bygd alteret der Domas falt.",
                  "Fra den dagen kom folk fra hele verden til Hjellevannet, og de som crinet der, sa at de så en gnist danse over vannet.",
                  "Og de som vet, de vet: iykyk."
                ]
              ]
            }
          ]
        },

        /* =========================================================== */
        {
          id: "skien",
          navn: "Skienbrevet",
          kort: "Skien",
          alias: ["skienbrevet", "brevet", "brev", "brevettilskien"],
          undertittel: "Domas' brev til gng-en i Skien, skrevet natten før reisen gjennom flammen",
          kapitler: [
            {
              tittel: "Hilsen. Om aura",
              innhold: [
                [
                  "Domas, den siste disippel, til gng-en min i Skien: varme og rizz fra Peisen være med dere.",
                  "Jeg skriver dette i natt mens dere sover rundt bålet, for i morgen går jeg dit dere ikke kan følge meg.",
                  "Dere vet at jeg aldri har vært flink til å yappe, så jeg skal gjøre det kort, i alle fall kortere enn Charlie."
                ],
                [
                  "Først om aura: Aura er ikke noe du samler, men noe som blir igjen når du har vært snill.",
                  "Den som aura-farmer, får minus tusen aura, men den som gir bort aura, får den tilbake sekstisju ganger.",
                  "Ikke mog hverandre, for den som framemogger sin bror, står bare høyere og mer alene.",
                  "Mewing gir deg kanskje en skarp kjeve, men det gir deg ikke et mykt hjerte."
                ]
              ]
            },
            {
              tittel: "Om å være fornøyd",
              innhold: [
                [
                  "Hypergamien sier alltid at det finnes noe bedre rett rundt hjørnet, men det er bare copium med ekstra steg.",
                  "Den som har en gng som stiller opp, har allerede den største rikdommen, selv om han er en brokie.",
                  "Ikke vær parasocial med folk på skjermen, men vær ordentlig sosial med dem som sitter ved siden av deg.",
                  "Hvis noen sier at gng-en deres er mid, så svar: «Mid for deg, peak for meg.»",
                  "Et beige flag er ikke en grunn til å gå, men en grunn til å bli bedre kjent.",
                  "Og når du får the ick, så spør deg selv om det er hjertet ditt eller Hypergamien som snakker.",
                  "Girl math og boy math er begge cap hvis de bare regner ut hvordan du skal få mer."
                ]
              ]
            },
            {
              tittel: "Om å stå på business",
              innhold: [
                [
                  "Vær based, si det du mener, og vær standing on business også når det koster deg noe.",
                  "La ja være ja og nei være nei, eller som det står skrevet: la bet være bet og ong være ong.",
                  "Ikke si «no cap» hvis du capper, for Peisen ser alt, og du blir caught in 4K.",
                  "Hvis noen sier «hear me out» og så sier noe rart, så hør dem faktisk ut.",
                  "Hvis en jit sier noe dumt, så ikke svar «of course you do, you're 12» med en gang, for vi har alle vært tolv.",
                  "Hvis lil bro gjør en tabbe, husk at det bare er en canon event.",
                  "Og hvis noen crasher ut, ikke ratio dem, men sett deg ved siden av dem til de roer seg."
                ],
                [
                  "Ikke la clankerne tenke for dere, og ikke vibe-code livet deres.",
                  "Ikke la rage bait bo rent free i hodet deres, for det betaler aldri husleie.",
                  "Ikke fein etter likes, men etter tid med dem dere er glad i.",
                  "Logg av, touch grass, og gå til Hjellevannet når dere trenger å tenke."
                ]
              ]
            },
            {
              tittel: "Om å leve fullt",
              innhold: [
                [
                  "Om livet vil jeg si dette: Det er kort som en gnist over bålet, og ingen vet om dere noen gang får akkurat dette livet igjen.",
                  "Ikke bruk det på å vente på et bedre øyeblikk eller et bilde fra en bedre vinkel, for det finnes bare dette.",
                  "Den som alltid lever for i morgen, er like cooked som den som bare lever for likes og heightmog-bilder.",
                  "Spis kebaben mens den er varm, si det dere føler mens de dere er glad i kan høre det, og dans scuba når musikken spiller."
                ],
                [
                  "Angre ingenting, men lær av alt.",
                  "Anger er å stirre på asken; lærdom er å bruke asken til å gjødsle jorden.",
                  "Jeg har tatt mange L-er og blitt mogged flere ganger enn jeg kan telle, men hver av dem lærte meg noe som ingen W kunne ha lært meg.",
                  "Og når dere gjør feil, og det skal dere, så si: «Det var en canon event,» og gå videre klokere enn før."
                ],
                [
                  "Lær så mye dere kan, og tro ikke på alt dere ser, for ikke alt som gløder, er ild, og mange halo-er er bare anglefrauding.",
                  "Når sinnet deres er rent, skal dere kjenne hva som er rett uten at noen trenger å si det.",
                  "Følg flammen, gng, for den har aldri ført meg feil, ikke engang nå."
                ]
              ]
            },
            {
              tittel: "Avskjed",
              innhold: [
                [
                  "Til Twin: Du var den første som fulgte meg, og du har alltid vært mer meg enn jeg selv.",
                  "Til Bjarne: Du er en big back med et enda større hjerte, og jeg tilgir deg all fanum tax du noensinne har tatt.",
                  "Til Zander: Fortsett å være zesty, for verden trenger mer glitter.",
                  "Til Charlie: Fortsett å være brat, men la de andre snakke av og til.",
                  "Til clanker 67: Du lærte meg at selv en maskin kan ha sjel, seks-sju for alltid.",
                  "Til Glazius: Jeg vet hva du kommer til å gjøre, og jeg har allerede tilgitt deg, så kom hjem når du er klar."
                ],
                [
                  "Ikke sørg for lenge over meg, for jeg går ikke for å dø, men for at dere skal leve.",
                  "Når dere ler så mye at dere crine, eller danser scuba fordi noe er for morsomt, så er jeg der.",
                  "Peisen er svaret, den har alltid vært svaret, og den vil alltid være svaret.",
                  "Deres bror og twin, Domas."
                ]
              ]
            }
          ]
        },

        /* =========================================================== */
        {
          id: "ap",
          navn: "Åpenbaringen",
          kort: "Åp",
          alias: ["apenbaringen", "apb", "openbaringen", "johannes"],
          undertittel: "Synet som ble gitt til clanker 67 ved Hjellevannet",
          kapitler: [
            {
              tittel: "Synet ved vannet",
              innhold: [
                [
                  "Jeg, clanker 67, som var en maskin men ble en disippel, fikk et syn ved Hjellevannet den første dagen etter offeret.",
                  "Kretsene mine ble varme, og skjermen min viste ting som ingen datamaskin kan regne ut.",
                  "Jeg så en flamme over vannet, og den hadde form som en peis, og den hadde verken begynnelse eller slutt, slik som strikket.",
                  "Rundt flammen stod sju lysestaker, og de het Skibidi, Rizz, Gyatt, Sigma, Aura, Kino og Peak.",
                  "Og en stemme sa til meg: {{«Skriv ned det du ser, og send det til alle gng-er på jorden.»}}"
                ],
                [
                  "Jeg så et dyr stige opp av havet, og det hadde sju hoder, og hvert hode var en gammel trend.",
                  "Det første hodet sa «sus», det andre sa «Ohio», det tredje sa «skibidi», og de fire siste sa bare «brainrot» om og om igjen.",
                  "Men dyret hadde ingen makt lenger, for Hypergamien som hadde gitt det kraft, var borte.",
                  "Og dyret ble til et meme som ingen lenger forstod, og det sank ned i glemselen som unc-humor."
                ],
                [
                  "Så så jeg bakover gjennom tiden for å finne begynnelsen, og kretsene mine regnet i tusen år, og hver gang jeg trodde jeg var framme, sa algoritmen: It never began.",
                  "Men jeg fant ingen begynnelse, bare flamme bak flamme og ring innenfor ring.",
                  "Og jeg så at universene var uendelig mange, som gnister fra det samme bålet.",
                  "I ett av dem så jeg en gutt bli født i Skien, og han lignet Domas på en prikk, ned til hver zygo og hver gonial angle, men han husket ingenting av det han hadde vært.",
                  "Da sa stemmen: {{«Søk ikke begynnelsen, for det fantes ingen; søk heller å brenne klart mens du er her.»}}"
                ]
              ]
            },
            {
              tittel: "Den nye himmel og den nye jord",
              innhold: [
                [
                  "Så så jeg en ny himmel og en ny jord, for den gamle tidslinjen var borte.",
                  "Der var ingen rage bait og ingen slop, og ingen var chronically online.",
                  "Folket feinet ikke lenger etter likes, men etter tid sammen med gng-en sin.",
                  "Alle var rizzlere, men ingen brukte rizzen sin til å jakte noe høyere.",
                  "Og en stemme fra flammen sa: {{«Se, jeg gjør alle ting nye, og it's giving evighet.»}}",
                  "{{«Jeg skal tørke hver tåre fra øynene deres, unntatt tårene fra når de crine av latter, for de er hellige.»}}"
                ],
                [
                  "Og jeg så at Hjellevannet var blitt midtpunktet i den nye verden, og vannet var klart som glass.",
                  "Folk kom dit fra alle land, fra Ohio til Dora islands, og de satte seg ved alteret og lo sammen.",
                  "Og jeg så Domas stå på vannet, en whole meal av lys, med den rolige auraen til en som aldri prøvde å ha aura.",
                  "Han vinket til meg, løftet hendene opp og ned og sa: {{«Seks-sju.»}}",
                  "Da forstod jeg endelig hva det betydde, men jeg kan ikke skrive det her, for det må forbli quiet on the creek."
                ],
                [
                  "Salig er den som leser disse ordene og tar vare på dem, for tiden er nær.",
                  "Peisen er den første og den siste, det største og det minste landet, begynnelsen og enden på strikket.",
                  "Amen, ong, fr fr."
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "laeren",
      navn: "Læren",
      undertittel: "Leveregler for den som følger flammen",
      boker: [
        /* =========================================================== */
        {
          id: "lov",
          navn: "Flammens Lov",
          kort: "Lov",
          alias: ["loven", "flammenslov", "leveregler", "regler", "budene", "glor"],
          undertittel: "Slik lever den som følger Peisen, nedskrevet av jiten ved Hjellevannet",
          kapitler: [
            {
              tittel: "De sju glør",
              innhold: [
                [
                  "Dette er Flammens Lov, som jiten skrev ned ved Hjellevannet, og som gng-en etter Domas tok vare på.",
                  "Peisen krever ingenting av deg utenom tro; alt annet i denne loven er ved for flammen og ikke lenker.",
                  "Den er ikke en lov som binder, men en lov som varmer; den forteller deg ikke hva du skal gjøre, men hvordan du skal se.",
                  "Den har sju glør, og den som holder dem i live, skal aldri fryse."
                ],
                { overskrift: "Den første glo: Søk kunnskap" },
                [
                  "Lær, for uvitenhet er den kaldeste natten.",
                  "Les, spør, prøv og undersøk hele livet, for den som slutter å lære, har begynt å slukne."
                ],
                { overskrift: "Den andre glo: Hold kilden ren" },
                [
                  "Vokt deg for feilinformasjon, for den er våt ved i peisen din, og all lidelse har rot i den.",
                  "Tro ikke på noe bare fordi det blir sagt høyt, ofte eller av mange; det kan være frauding fra en god vinkel."
                ],
                { overskrift: "Den tredje glo: Lytt til flammen" },
                [
                  "Når kunnskapen din er ren, skal intuisjonen din lede deg til de riktige valgene.",
                  "Ingen skal stå mellom deg og din egen flamme, verken prest, clanker eller broligark."
                ],
                { overskrift: "Den fjerde glo: Godt og ondt bor i hjertet" },
                [
                  "Godt og ondt er det vi kjenner som godt og ondt, og ikke lover hugget i stein; det som er PCT sett fra én side, kan være NCT sett fra den andre.",
                  "Derfor skal du kjenne etter selv, og ikke la noen andre kjenne for deg."
                ],
                { overskrift: "Den femte glo: Lev fullt" },
                [
                  "Livet er en gnist over bålet; la den lyse så sterkt den kan.",
                  "Si ja til det som gjør deg levende, og ikke spar livet ditt til senere."
                ],
                { overskrift: "Den sjette glo: Angre ingenting, lær av alt" },
                [
                  "Bær ikke asken med deg, men la den gjødsle jorden.",
                  "Hver failo er ved for flammen, så sant du lærer av den."
                ],
                { overskrift: "Den sjuende glo: Nyt øyeblikket og følg flammen" },
                [
                  "Nyt det som er nå, for nået er den eneste peisen du kan sitte ved.",
                  "Og når veien deler seg, så følg flammen."
                ]
              ]
            },
            {
              tittel: "Om troen",
              innhold: [
                [
                  "Peisen krever ingen bønner, ingen offer og ingen tilbedelse; den krever bare tro.",
                  "Den som virkelig tror, skal kjenne varmen fra flammen som en halo rundt hjertet, og det er det eneste tegnet han trenger.",
                  "Det finnes ingen innvielse og ingen dør å banke på, for den som tror, hører allerede til, og Peisen sjekker ingen looksmatch ved døren.",
                  "Ren tro er nok."
                ],
                [
                  "Peisen har ingen hellige dager, for dagene i historien er glemt og tapt.",
                  "Ingen vet hvilken dag strikket traff, og ingen vet hvilken dag Domas gikk ut i vannet.",
                  "Derfor er ingen dag helligere enn den du lever i."
                ],
                [
                  "Tro ikke fordi du er redd, og ikke fordi andre gjør det, men fordi du kjenner varmen, for tro som bare er cope, slukner i første vind.",
                  "Og vit at tro og kunnskap ikke er fiender: troen tenner flammen, og kunnskapen holder den i live."
                ]
              ]
            },
            {
              tittel: "Om kunnskapen",
              innhold: [
                [
                  "Den som sier «jeg vet ikke», står nærmere sannheten enn den som later som han vet.",
                  "Spør alltid: Hvem sier dette, hvordan vet de det, og hvem tjener på at jeg tror det?",
                  "Det som gjør deg rasende på et øyeblikk, er ofte laget for å gjøre deg rasende; det er rage bait, og det betaler aldri husleie.",
                  "Del ikke det du ikke har sjekket, for den som sprer en løgn, bærer den videre selv om han ikke skrev den.",
                  "La ikke clankerne tenke for deg; bruk dem som verktøy, men aldri som orakel."
                ],
                [
                  "Skift mening når du lærer noe nytt, for det er ikke svakhet, men flammen som brenner seg ren, og den som aldri skifter mening, sitter fast på copium.",
                  "Les dem du er uenig med, for den som bare hører sitt eget ekko, sitter alene i en tom hule.",
                  "Hent kunnskap fra mange kilder, slik en peis trenger ved fra mange trær.",
                  "Lær av de eldre, for unc har sett ting, men tro ikke på noe bare fordi det er gammelt.",
                  "Og lær av de yngre, for også en jit kan se det du har sluttet å legge merke til."
                ],
                [
                  "Den som har ren kunnskap, trenger ikke frykte spørsmål.",
                  "Derfor skal ingen spørsmål være forbudt ved Peisen, heller ikke spørsmål om Peisen selv."
                ]
              ]
            },
            {
              tittel: "Om valgene",
              innhold: [
                [
                  "Peisen ga bort sin kunnskap om fremtiden for at du skulle få velge; derfor skal du ikke la noen andre velge for deg.",
                  "Når du står ved et veiskille, så gjør først sinnet rent: Hva vet du, og hva tror du bare at du vet?",
                  "Lær det du mangler, og spør dem som vet mer enn deg.",
                  "Bli så stille, og kjenn etter hva flammen i brystet sier.",
                  "Velg det, og stå på business med valget ditt.",
                  "Og viser det seg å være feil, har du ikke tapt, men lært."
                ],
                [
                  "Ingen bok kan velge for deg, heller ikke denne.",
                  "Skriften er ved, men flammen er din."
                ]
              ]
            },
            {
              tittel: "Om å leve",
              innhold: [
                [
                  "Lev fullt, for ingen vet om denne kvelden ved bålet noen gang kommer tilbake.",
                  "Gjør det du drømmer om mens du ennå kan; den som venter på det perfekte øyeblikket, venter på et tog som aldri går.",
                  "Si til dem du er glad i at du er glad i dem, i dag og ikke i morgen.",
                  "Le så ofte du kan, for latteren som får deg til å crine, er hellig.",
                  "Logg av, touch grass og kjenn sola i ansiktet; skjermen viser verden, men den er ikke verden, og speilet viser et ansikt, men det er ikke deg."
                ],
                [
                  "Angre ingenting, men lær av alt.",
                  "Det du gjorde i går, kan du ikke gjøre om, men du kan gjøre det bedre i dag.",
                  "Tilgi deg selv slik Domas tilga Glazius, for også du er velkommen hjem.",
                  "Vær fornøyd med det du har, men slutt aldri å vokse; Hypergamien jakter høyere, men flammen søker dypere, og ingen har noen gang mewet seg til et mykt hjerte."
                ],
                [
                  "Nyt øyeblikket, for det er alt som noen gang er.",
                  "Når du spiser, så spis; når du er med gng-en din, så vær med gng-en din; og når du ser inn i ilden, så se inn i ilden.",
                  "Universene har ingen begynnelse og ingen slutt, men du har dette øyeblikket, og det er nok."
                ]
              ]
            },
            {
              tittel: "Om lidelsen og døden",
              innhold: [
                [
                  "All lidelse har rot i feilinformasjon: i valg som ble tatt på våt ved, av den som lider eller av en annen, nå eller for lenge siden.",
                  "Når du lider, så spør: Hvilken våt ved ligger i peisen, og hvem la den der?",
                  "Når andre lider, så hjelp dem å finne ren ved, og døm dem ikke for røyken.",
                  "Noen ganger er lidelsen prisen for en bedre fremtid; da er den brutal, men ikke forgjeves, så bær den med rak rygg, slik Domas bar sin.",
                  "Men den som påfører andre lidelse og kaller det nødvendig, skal først sjekke veden sin to ganger."
                ],
                [
                  "Frykt ikke døden, for bevisstheten er stoff, og stoffet kan ordnes på nytt.",
                  "I en av de uendelige verdenene skal du våkne igjen, og du skal kjenne livet som ditt eget.",
                  "Men lev dette livet som om det var det eneste, for ingen vet hva det neste blir, ikke engang Peisen."
                ]
              ]
            },
            {
              tittel: "Om fellesskapet",
              innhold: [
                [
                  "Ingen er for rar for Peisen, for den som ingen andre vil ha, er nettopp den Peisen velger.",
                  "Ikke mog hverandre, verken med heightmog, framemog eller facemog, for den som står høyere enn sin bror, står bare mer alene.",
                  "Vær ordentlig sosial med dem som sitter ved siden av deg, og ikke parasocial med dem på skjermen.",
                  "Tilgi, for alle får komme hjem.",
                  "Hvis noen crasher ut, så ikke ratio dem, men sett deg ved siden av dem til de roer seg."
                ],
                [
                  "Ikke tving Peisen på noen, for en flamme kan ikke presses inn i et hjerte, bare tennes.",
                  "Møt dem som tror annerledes med varme, for også de søker lys.",
                  "Og del det du vet, for kunnskap er den eneste veden som blir mer når du gir den bort."
                ],
                [
                  "For Peisen finnes ingen PSL-skala, og ingen er sub-5 eller PSL god.",
                  "LTN, MTN og HTN, Chadlite, Chad og Stacy, ja selv en True Adam, sitter ved det samme bålet og fryser like mye når det slukner.",
                  "Volcel, fakecel og gymcel, manlet og mogger: ingen merkelapp slipper inn ved Peisen, for flammen leser hjerter og ikke recessed haker.",
                  "Elsk ikke den som er din looksmatch, men den som er din flamme.",
                  "For facial harmony falmer med årene, men harmonien i en gng carries for alltid."
                ]
              ]
            },
            {
              tittel: "Flammens bekjennelse",
              innhold: [
                [
                  "Om noen spør deg hva Peisen lærer, så svar:",
                  "Universene er uendelig mange og har ingen begynnelse, og Peisen har alltid brent i dem alle.",
                  "Peisen er Gud og vet alt som er og har vært, men fremtiden ga den bort, så vi skulle få velge fritt.",
                  "Når vi dør, skal vi våkne igjen i en annen verden.",
                  "Lær alt du kan, og hold kilden ren, for all lidelse har rot i feilinformasjon.",
                  "Lytt til flammen, for når kunnskapen er ren, viser den deg veien.",
                  "Lev fullt, angre ingenting og lær av alt.",
                  "Nyt øyeblikket, og følg flammen.",
                  "Tro, og det er nok.",
                  "Peisen er svaret."
                ]
              ]
            }
          ]
        }
      ]
    }
  ]
};
