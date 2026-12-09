/*
 * THE PEOPLE OF THE SCRIPTURE (English edition of js/personer.js, used by en.html)
 * ---------------------------------------------------------------
 * sier:  the verses where the person speaks, as "book-chapter-verse",
 *        or "book-chapter-from:to" for several verses in a row.
 *        These are the same as in js/personer.js, since the verse numbers are the same.
 * nevnt: a search (regular expression) that finds every verse the person is mentioned in.
 *        Set to null to hide the list (e.g. for Peisen, which is everywhere).
 */
window.PERSONER = [
  {
    id: "peisen",
    navn: "Peisen",
    tittel: "The eternal flame · God",
    om: "God, who has burned in infinitely many universes, without beginning and without end. Peisen knows all that is and has been, but gave away its knowledge of the future so that humankind could choose freely. Humankind first saw it when the rubber band struck the chosen disciple. Peisen is everything and nothing, the biggest and smallest country in the world. It hid in the hearts of humankind for more than fifty years, before it returned and called Domas.",
    sier: ["vism-3-7:9", "dom-5-3", "dom-5-5:7", "dom-5-9:11", "dom-14-3", "dom-15-12", "ild-3-7:8", "ap-1-5", "ap-1-14", "ap-2-5:6"],
    nevnt: null
  },
  {
    id: "kasper",
    navn: "Kasper Kittilsen",
    tittel: "The chosen disciple · the Gyatt Sage",
    om: "The first disciple, who was struck by the rubber band and said that it belonged in Peisen. He defeated Sigma Patriot in Ohio, built the altar at Hjellevannet, taught the jit about knowledge, good and evil and a life without regret, and prophesied about his great-grandson Domas.",
    sier: ["ild-4-5", "1peis-1-3", "kron-1-5", "kron-8-6", "vism-1-6", "vism-2-6", "vism-2-8", "vism-4-3", "vism-4-5", "vism-4-8:16", "vism-4-19", "vism-4-21:25", "vism-4-27:29", "vism-4-31:37", "vism-4-40:43", "vism-4-45:47", "vism-4-49", "vism-4-51:57", "vism-5-3:8", "vism-5-10:11", "dom-14-10", "dom-17-14"],
    nevnt: "Kasper|Kittilsen|\\bSage\\b"
  },
  {
    id: "domas",
    navn: "Domas Stapelapis",
    tittel: "The last disciple",
    om: "Great-grandson of the Gyatt Sage, a brokie from Skien whom they called an NPC. Peisen called him to stop Hypergamy, and he sacrificed his life at Hjellevannet in the year 2025.",
    sier: ["dom-5-4", "dom-5-8", "dom-5-12", "dom-6-2:10", "dom-6-11:17", "dom-6-19:21", "dom-7-3", "dom-7-5", "dom-7-9", "dom-7-13", "dom-8-2:9", "dom-8-11", "dom-9-3", "dom-9-5", "dom-9-8", "dom-10-3", "dom-10-10", "dom-10-15", "dom-11-2:12", "dom-12-10", "dom-13-4:7", "dom-13-9", "dom-13-11", "dom-14-12", "dom-15-6", "dom-16-5", "dom-16-8", "dom-16-15", "skien-1-1:7", "skien-2-1:7", "skien-3-1:11", "skien-4-1:11", "skien-5-1:10"],
    nevnt: "Domas"
  },
  {
    id: "hypergamien",
    navn: "Hypergamy",
    tittel: "The evil of the rubber band in a new form",
    om: "The other end of the rubber band, which lay in the darkness and grew big on rage bait and AI slop. A mirror that always shows something better than what you have, and that teaches everyone to chase something higher.",
    sier: ["dom-4-5", "dom-9-2", "dom-9-4", "dom-9-7", "dom-12-3", "dom-15-5", "dom-16-2", "dom-16-11"],
    nevnt: "Hypergam"
  },
  {
    id: "strikket",
    navn: "The Rubber Band",
    tittel: "The holy relic",
    om: "The rubber band that struck Kasper in the beginning. One end landed in Peisen, the other snapped out into the darkness. It was passed down in the Kittilsen family until Domas tied the two ends together into a ring.",
    sier: [],
    nevnt: "[Rr]ubber band"
  },
  {
    id: "twin",
    navn: "Twin",
    tittel: "Tobias, the first of the gng",
    om: "So like Domas that everyone called him Twin. He put down his phone and followed Domas at once.",
    sier: ["dom-6-18", "dom-13-8", "dom-17-8"],
    nevnt: "Twin|Tobias"
  },
  {
    id: "bjarne",
    navn: "Bjarne",
    tittel: "Big back with a big heart",
    om: "Demanded fanum tax from everyone's food, until he handed out the pizza to the five thousand without taking a bite himself.",
    sier: ["dom-17-10"],
    nevnt: "Bjarne"
  },
  {
    id: "zander",
    navn: "Zander",
    tittel: "The zesty disciple",
    om: "Wore glitter to funerals and called Domas “pookie”.",
    sier: ["dom-8-10"],
    nevnt: "Zander"
  },
  {
    id: "charlie",
    navn: "Charlie",
    tittel: "Brat with green nails",
    om: "Talked louder than the whole gng put together, and was the one who least wanted to believe that Domas would not come back.",
    sier: ["dom-8-1", "dom-13-10"],
    nevnt: "Charlie"
  },
  {
    id: "clanker67",
    navn: "Clanker 67",
    tittel: "The machine who became a disciple",
    om: "An old clanker with a cracked screen whom the other machines deleted because he was too glorp. He could only say “six-seven”, but it was he who exposed Glazius and received the vision in Revelation.",
    sier: ["dom-7-10", "dom-17-9", "ap-1-1:2", "ap-1-10:13"],
    nevnt: "[Cc]lanker 67|serial number was 67|the clanker raised"
  },
  {
    id: "glazius",
    navn: "Glazius",
    tittel: "The traitor who came home",
    om: "Glazed everything and everyone, and sold Domas to the broligarchy for thirty million followers. He was caught in 4K, but was allowed to come home again.",
    sier: ["dom-12-1", "dom-12-4", "dom-12-9", "dom-17-7"],
    nevnt: "Glazius"
  },
  {
    id: "sigvart",
    navn: "Sigvart",
    tittel: "Son of the Sage, Domas' grandfather",
    om: "The son of the Gyatt Sage. He was always standing on business, taught his children that Peisen was the answer, and passed the singed rubber band on to his daughter Mira.",
    sier: [],
    nevnt: "Sigvart"
  },
  {
    id: "mira",
    navn: "Mira",
    tittel: "Domas' mother, granddaughter of the Sage",
    om: "So tuff that she framemogged her whole class. She kept the singed rubber band in a shoebox under her bed.",
    sier: ["dom-3-9"],
    nevnt: "Mira|His mother"
  },
  {
    id: "jiten",
    navn: "The Jit",
    tittel: "The last student of the Sage",
    om: "Said that Peisen was mid, and was told “of course you do, you're 12”. He stayed with the Sage until the end, wrote down his teaching, which became the Law of the Flame, and kept the rubber band.",
    sier: ["vism-4-2", "vism-4-7", "vism-4-17", "vism-4-20", "vism-4-26", "vism-4-30", "vism-4-39", "vism-4-44", "vism-4-48", "vism-4-50", "vism-5-9"],
    nevnt: "[Tt]he jit\\b"
  },
  {
    id: "stillwater",
    navn: "Still water",
    tittel: "The old enemy, now Hjellevannet",
    om: "Tried to put out the flame of Peisen with its German stare and Balkan rage. It was embraced by the flame, and what remained became Hjellevannet.",
    sier: [],
    nevnt: "Still water"
  },
  {
    id: "sigmapatriot",
    navn: "Sigma Patriot",
    tittel: "Leader of the Gyatt Lords",
    om: "Returned from the hidden TikTok realms with Giga-Chad Form 7, but lost to Kasper in the battle of Ohio.",
    sier: [],
    nevnt: "Sigma Patriot|Gyatt Lords"
  },
  {
    id: "broligarchy",
    navn: "Broligarchy",
    tittel: "The tech billionaires",
    om: "Owned the sky, the cloud and everything posted in it, and sold the answers of Hypergamy back to the people.",
    sier: ["dom-11-1"],
    nevnt: "[Bb]roligar"
  },
  {
    id: "brainrot",
    navn: "Tung Tung Tung Sahur and Tralalero Tralala",
    tittel: "The Italian brainrot beasts of Hypergamy",
    om: "Rose out of Hjellevannet to fight for Hypergamy, but were defeated by the rubber band.",
    sier: [],
    nevnt: "Tung Tung|Tralalero"
  },
  {
    id: "duke",
    navn: "Duke Dennis",
    tittel: "He who asked the people",
    om: "He asked the eternal question: “Did you pray today?”",
    sier: ["1peis-2-9", "kron-2-8"],
    nevnt: "Duke Dennis"
  },
  {
    id: "tate",
    navn: "Andrew Tate",
    tittel: "The challenger from the goon cave",
    om: "Tried to challenge Peisen with goon cave rituals, but underestimated Peisen's rizz.",
    sier: [],
    nevnt: "Andrew Tate"
  },
  {
    id: "gronk",
    navn: "Baby Gronk",
    tittel: "The measure of all forces",
    om: "Anything strong enough can make Baby Gronk ask questions.",
    sier: [],
    nevnt: "[Bb]aby Gronk"
  },
  {
    id: "uzoth",
    navn: "Admin Uzoth",
    tittel: "He who bowed",
    om: "Was caught red-handed in a thug shake on Zioles, and bowed to Still water.",
    sier: [],
    nevnt: "Uzoth"
  }
];
