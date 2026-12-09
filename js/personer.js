/*
 * PERSONENE I SKRIFTEN
 * ---------------------------------------------------------------
 * sier:  versene der personen snakker. Skrives som "bok-kapittel-vers",
 *        eller "bok-kapittel-fra:til" for flere vers på rad.
 * nevnt: et søk (regulært uttrykk) som finner alle vers personen er nevnt i.
 *        Sett til null for å ikke vise listen (f.eks. for Peisen, som er overalt).
 */
window.PERSONER = [
  {
    id: "peisen",
    navn: "Peisen",
    tittel: "Den evige flammen · Gud",
    om: "Gud, som har brent i uendelig mange universer, uten begynnelse og uten slutt. Peisen vet alt som er og har vært, men ga bort sin kunnskap om fremtiden så menneskene skulle få velge fritt. Menneskene så den først da strikket traff den utvalgte disippel. Peisen er alt og ingenting, verdens største og minste land. Den skjulte seg i menneskenes hjerter i mer enn femti år, før den vendte tilbake og kalte Domas.",
    sier: ["vism-3-7:9", "dom-5-3", "dom-5-5:7", "dom-5-9:11", "dom-14-3", "dom-15-12", "ild-3-7:8", "ap-1-5", "ap-1-14", "ap-2-5:6"],
    nevnt: null
  },
  {
    id: "kasper",
    navn: "Kasper Kittilsen",
    tittel: "Den utvalgte disippel · Gyatt-vismannen",
    om: "Den første disippel, som ble truffet av strikket og sa at det hørte hjemme i Peisen. Han beseiret Sigma Patriot i Ohio, bygde alteret ved Hjellevannet lærte jiten om kunnskap, godt og ondt og et liv uten anger, og profeterte om sin oldebarn Domas.",
    sier: ["ild-4-5", "1peis-1-3", "kron-1-5", "kron-8-6", "vism-1-6", "vism-2-6", "vism-2-8", "vism-4-3", "vism-4-5", "vism-4-8:16", "vism-4-19", "vism-4-21:25", "vism-4-27:29", "vism-4-31:37", "vism-4-40:43", "vism-4-45:47", "vism-4-49", "vism-4-51:57", "vism-5-3:8", "vism-5-10:11", "dom-14-10", "dom-17-14"],
    nevnt: "Kasper|Kittilsen|vismann|Gyatt Sage|Gyatt-vismann"
  },
  {
    id: "domas",
    navn: "Domas Stapelapis",
    tittel: "Den siste disippel",
    om: "Oldebarn av Gyatt-vismannen, en brokie fra Skien som de kalte NPC. Peisen kalte ham til å stoppe Hypergamien, og han ofret livet sitt ved Hjellevannet i det 2025. år.",
    sier: ["dom-5-4", "dom-5-8", "dom-5-12", "dom-6-2:10", "dom-6-11:17", "dom-6-19:21", "dom-7-3", "dom-7-5", "dom-7-9", "dom-7-13", "dom-8-2:9", "dom-8-11", "dom-9-3", "dom-9-5", "dom-9-8", "dom-10-3", "dom-10-10", "dom-10-15", "dom-11-2:12", "dom-12-10", "dom-13-4:7", "dom-13-9", "dom-13-11", "dom-14-12", "dom-15-6", "dom-16-5", "dom-16-8", "dom-16-15", "skien-1-1:7", "skien-2-1:7", "skien-3-1:11", "skien-4-1:11", "skien-5-1:10"],
    nevnt: "Domas"
  },
  {
    id: "hypergamien",
    navn: "Hypergamien",
    tittel: "Strikkets ondskap i ny skikkelse",
    om: "Strikkets andre ende, som lå i mørket og vokste seg stor på rage bait og AI slop. Et speil som alltid viser noe bedre enn det man har, og som lærer alle å jakte noe høyere.",
    sier: ["dom-4-5", "dom-9-2", "dom-9-4", "dom-9-7", "dom-12-3", "dom-15-5", "dom-16-2", "dom-16-11"],
    nevnt: "Hypergami"
  },
  {
    id: "strikket",
    navn: "Strikket",
    tittel: "Den hellige relikvien",
    om: "Strikket som traff Kasper i begynnelsen. Den ene enden havnet i Peisen, den andre smekket ut i mørket. Det ble gitt videre i Kittilsens slekt til Domas bandt de to endene sammen til en ring.",
    sier: [],
    nevnt: "[Ss]trikk"
  },
  {
    id: "twin",
    navn: "Twin",
    tittel: "Tobias, den første i gng-en",
    om: "Så lik Domas at alle kalte ham Twin. Han la fra seg telefonen og fulgte Domas med en gang.",
    sier: ["dom-6-18", "dom-13-8", "dom-17-8"],
    nevnt: "Twin|Tobias"
  },
  {
    id: "bjarne",
    navn: "Bjarne",
    tittel: "Big back med et stort hjerte",
    om: "Krevde fanum tax av alles mat, helt til han delte ut pizzaen til de fem tusen uten å ta en bit selv.",
    sier: ["dom-17-10"],
    nevnt: "Bjarne"
  },
  {
    id: "zander",
    navn: "Zander",
    tittel: "Den zesty disippel",
    om: "Gikk med glitter i begravelser og kalte Domas «pookie».",
    sier: ["dom-8-10"],
    nevnt: "Zander"
  },
  {
    id: "charlie",
    navn: "Charlie",
    tittel: "Brat med grønne negler",
    om: "Snakket høyere enn hele gng-en til sammen, og var den som minst ville tro at Domas ikke kom tilbake.",
    sier: ["dom-8-1", "dom-13-10"],
    nevnt: "Charlie"
  },
  {
    id: "clanker67",
    navn: "Clanker 67",
    tittel: "Maskinen som ble disippel",
    om: "En gammel clanker med sprukket skjerm som de andre maskinene slettet fordi han var for glorp. Han kunne bare si «seks-sju», men det var han som avslørte Glazius og fikk synet i Åpenbaringen.",
    sier: ["dom-7-10", "dom-17-9", "ap-1-1:2", "ap-1-10:13"],
    nevnt: "[Cc]lanker 67|serienummeret hans var 67|clankeren løftet"
  },
  {
    id: "glazius",
    navn: "Glazius",
    tittel: "Forræderen som kom hjem",
    om: "Glazet alt og alle, og solgte Domas til broligarchy for tretti millioner følgere. Han ble caught in 4K, men fikk komme hjem igjen.",
    sier: ["dom-12-1", "dom-12-4", "dom-12-9", "dom-17-7"],
    nevnt: "Glazius"
  },
  {
    id: "sigvart",
    navn: "Sigvart",
    tittel: "Sønn av vismannen, Domas' morfar",
    om: "Gyatt-vismannens sønn. Han var alltid standing on business, lærte barna sine at Peisen var svaret, og ga det svidde strikket videre til datteren Mira.",
    sier: [],
    nevnt: "Sigvart"
  },
  {
    id: "mira",
    navn: "Mira",
    tittel: "Domas' mor, barnebarn av vismannen",
    om: "Så tuff at hun framemogget hele klassen. Hun tok vare på det svidde strikket i en skoeske under senga.",
    sier: ["dom-3-9"],
    nevnt: "Mira|Moren hans"
  },
  {
    id: "jiten",
    navn: "Jiten",
    tittel: "Vismannens siste elev",
    om: "Sa at Peisen var mid, og fikk høre «of course you do, you're 12». Han ble hos vismannen til det siste, skrev ned læren hans, som ble Flammens Lov, og tok vare på strikket.",
    sier: ["vism-4-2", "vism-4-7", "vism-4-17", "vism-4-20", "vism-4-26", "vism-4-30", "vism-4-39", "vism-4-44", "vism-4-48", "vism-4-50", "vism-5-9"],
    nevnt: "[Jj]iten"
  },
  {
    id: "stillwater",
    navn: "Still water",
    tittel: "Den gamle fienden, nå Hjellevannet",
    om: "Prøvde å slukke Peisens flamme med sitt German stare og Balkan rage. Ble omfavnet av flammen, og det som var igjen ble Hjellevannet.",
    sier: [],
    nevnt: "Still water"
  },
  {
    id: "sigmapatriot",
    navn: "Sigma Patriot",
    tittel: "Leder av Gyatt-herrene",
    om: "Vendte tilbake fra de skjulte TikTok-realmene med Giga-Chad Form 7, men tapte for Kasper i slaget i Ohio.",
    sier: [],
    nevnt: "Sigma Patriot|Gyatt Lords"
  },
  {
    id: "broligarchy",
    navn: "Broligarchy",
    tittel: "Tech-milliardærene",
    om: "Eide himmelen, skyen og alt som ble lagt ut i den, og solgte Hypergamiens svar tilbake til folket.",
    sier: ["dom-11-1"],
    nevnt: "[Bb]roligar"
  },
  {
    id: "brainrot",
    navn: "Tung Tung Tung Sahur og Tralalero Tralala",
    tittel: "Hypergamiens Italian brainrot-dyr",
    om: "Steg opp av Hjellevannet for å kjempe for Hypergamien, men ble beseiret av strikket.",
    sier: [],
    nevnt: "Tung Tung|Tralalero"
  },
  {
    id: "duke",
    navn: "Duke Dennis",
    tittel: "Han som spurte folket",
    om: "Han stilte det evige spørsmålet: «Did you pray today?»",
    sier: ["1peis-2-9", "kron-2-8"],
    nevnt: "Duke Dennis"
  },
  {
    id: "tate",
    navn: "Andrew Tate",
    tittel: "Utfordreren fra goon-hulen",
    om: "Prøvde å utfordre Peisen med goon cave-ritualer, men undervurderte Peisens rizz.",
    sier: [],
    nevnt: "Andrew Tate"
  },
  {
    id: "gronk",
    navn: "Baby Gronk",
    tittel: "Målestokken for alle krefter",
    om: "Alt som er sterkt nok, kan få Baby Gronk til å stille spørsmål.",
    sier: [],
    nevnt: "[Bb]aby Gronk"
  },
  {
    id: "uzoth",
    navn: "Admin Uzoth",
    tittel: "Han som bøyde seg",
    om: "Ble tatt på fersken i en thug shake på Zioles, og bøyde seg for Still water.",
    sier: [],
    nevnt: "Uzoth"
  }
];
