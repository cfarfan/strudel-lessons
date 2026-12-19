// Nederlands: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Een low-pass filter doet de deur dicht voor het hoog",
    "summary": "Mara's sawtooth-bas zoemt te veel. Eén getal, de cutoff van een low-pass filter, bepaalt hoeveel van het hoog erdoor komt: van dof tot helder.",
    "nodes": {
      "osc": {
        "label": "Sawtooth-bas",
        "sub": "veel boventonen",
        "tag": "synth"
      },
      "lpf": {
        "label": "Low-pass filter",
        "sub": "cutoff: 800 Hz",
        "tag": "effect"
      },
      "out": {
        "label": "Speakers",
        "sub": "helder en zoemend",
        "tag": "audio"
      },
      "f1": {
        "label": "0–200",
        "sub": "luid"
      },
      "f2": {
        "label": "200–400",
        "sub": "luid"
      },
      "f3": {
        "label": "400–800",
        "sub": "luid"
      },
      "f4": {
        "label": "800–2000",
        "sub": "luid"
      },
      "f5": {
        "label": "2000–5000",
        "sub": "luid"
      },
      "f6": {
        "label": "5000+",
        "sub": "luid"
      }
    },
    "edges": {},
    "groups": {
      "spec": "wat er in het geluid zit, van laag naar hoog (Hz)"
    },
    "steps": [
      {
        "title": "De bas zoemt te veel",
        "text": [
          "Mara's sawtooth-bas speelt lage noten: c2 is ongeveer 65 Hz. Maar een sawtooth draagt ook boventonen ver boven de noot, tot in de duizenden Hz.",
          "Dat hoog is het gezoem. Het hele bereik, van laag naar hoog, heet het <b>spectrum</b> van het geluid. Nu bereikt alles de speakers."
        ],
        "metrics": [
          {
            "label": "Noot c2",
            "value": "65 Hz"
          },
          {
            "label": "Boventonen",
            "value": "tot 5000 Hz en hoger"
          }
        ],
        "flows": [
          "laag",
          "hoog"
        ]
      },
      {
        "title": ".lpf(800) laat het laag door",
        "text": [
          "Ze voegt <code>.lpf(800)</code> toe, een <b>low-pass filter</b>. Het laag gaat erdoor. Alles boven 800 Hz wordt zachter gezet, steeds meer naarmate het hoger is.",
          "Het is een deur die dichtgaat voor een luide zaal: de dreun komt er nog door, het gesis blijft binnen."
        ],
        "takeaway": "Het getal is de cutoff in Hz: eronder gaat door, erboven sterft weg.",
        "subs": {
          "out": "warm, minder gezoem",
          "f1": "gaat door",
          "f2": "gaat door",
          "f3": "gaat door",
          "f4": "zachter gezet",
          "f5": "zachter gezet",
          "f6": "zachter gezet"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "800 Hz"
          },
          {
            "label": "Geluid",
            "value": "warm"
          }
        ],
        "flows": [
          "laag",
          "hoog",
          "laag"
        ]
      },
      {
        "title": "200: de deur is dicht",
        "text": [
          "Ze verlaagt de <b>cutoff</b> naar 200: <code>.lpf(200)</code>. Nu komt alleen het diepste deel erdoor.",
          "De bas wordt een dof, gesmoord gebrom. Het klinkt alsof je buiten de club staat met de deur dicht: je voelt de bas en hoort verder niets."
        ],
        "subs": {
          "lpf": "cutoff: 200 Hz",
          "out": "dof",
          "f2": "zachter gezet",
          "f3": "zachter gezet"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "200 Hz"
          },
          {
            "label": "Geluid",
            "value": "dof"
          }
        ],
        "flows": [
          "diep laag"
        ]
      },
      {
        "title": "5000: de deur staat wijd open",
        "text": [
          "Nu de andere kant op: <code>.lpf(5000)</code>. Bijna het hele spectrum gaat erdoor en de bas is weer <b>helder</b>, bijna net zo zoemend als zonder filter.",
          "Laag getal, donker geluid. Hoog getal, helder geluid. Mara gaat terug naar 800 voor een warme bas."
        ],
        "subs": {
          "lpf": "cutoff: 5000 Hz",
          "out": "helder",
          "f2": "gaat door",
          "f3": "gaat door",
          "f4": "gaat door",
          "f5": "gaat door"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "5000 Hz"
          },
          {
            "label": "Geluid",
            "value": "helder"
          }
        ],
        "flows": [
          "laag",
          "hoog"
        ]
      },
      {
        "title": "De cutoff kan een pattern zijn",
        "text": [
          "Het getal kan ook mini-notation zijn. <code>.lpf(\"&lt;400 2000&gt;\")</code> geeft één cutoff per cyclus: 2 s donker op 400, dan 2 s helderder op 2000.",
          "De deur gaat elke 4 s vanzelf open en dicht. Dit is Mara's eerste <b>bewegende filter</b>, het geluid van een opbouw."
        ],
        "takeaway": "Lage cutoff = donker, hoge cutoff = helder, en de cutoff kan in de tijd veranderen.",
        "subs": {
          "lpf": "400, dan 2000 Hz",
          "out": "donker, dan helder",
          "f3": "aan en uit",
          "f4": "aan en uit",
          "f5": "zachter gezet"
        },
        "metrics": [
          {
            "label": "Cyclus 1",
            "value": "400 Hz"
          },
          {
            "label": "Cyclus 2",
            "value": "2000 Hz"
          },
          {
            "label": "Herhaalt elke",
            "value": "4 s"
          }
        ],
        "flows": [
          "400",
          "2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara zet .lpf(300) op haar hi-hats: s(\"hh*8\").lpf(300). Een hi-hat bestaat bijna helemaal uit hoge frequenties. Wat gebeurt er?",
        "options": [
          "De hi-hats verdwijnen bijna: weinig van hun geluid zit onder 300 Hz",
          "De hi-hats worden helderder en scherper",
          "Er verandert niets, want filters werken alleen op synths",
          "De hi-hats spelen op een lagere toonhoogte"
        ],
        "why": "Een low-pass filter zet zachter wat boven de cutoff zit. Van een geluid dat bijna helemaal boven 300 Hz leeft, blijft heel weinig over. Filters werken op samples én synths, en ze veranderen de toonhoogte niet."
      },
      {
        "q": "Haar bas heeft .lpf(\"<300 3000>\") en een cyclus duurt 2 s. Wat hoort ze?",
        "options": [
          "Een doffe cyclus, dan een heldere cyclus, om en om",
          "Een vloeiende sweep van 300 naar 3000 Hz binnen elke cyclus",
          "Elke noot wisselt tussen dof en helder"
        ],
        "why": "Punthaken geven één waarde per cyclus, dus de cutoff is 2 s lang 300 en de volgende 2 s 3000. De verandering is een sprong, geen glijbeweging."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Jij kiest de effecten, Strudel kiest de volgorde",
    "summary": "Mara koppelt drie effecten aan haar bas en vraagt zich af of de volgorde uitmaakt. Dat doet die niet: Strudel voert ze altijd in zijn eigen volgorde uit, en elk effect kun je maar één keer gebruiken.",
    "nodes": {
      "ca": {
        "label": "Mara schrijft",
        "sub": ".pan(0).lpf(800).gain(.8)",
        "tag": "REPL"
      },
      "card": {
        "label": "Instellingen van één noot",
        "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
        "tag": "waarden"
      },
      "cb": {
        "label": "Andersom",
        "sub": ".gain(.8).lpf(800).pan(0)",
        "tag": "REPL"
      },
      "osc": {
        "label": "Bas",
        "sub": "sawtooth",
        "tag": "synth"
      },
      "gain": {
        "label": "gain",
        "sub": "0,8"
      },
      "lpf": {
        "label": "lpf",
        "sub": "800 Hz"
      },
      "dist": {
        "label": "distort",
        "sub": "niet gebruikt"
      },
      "pan": {
        "label": "pan",
        "sub": "0 = links"
      },
      "out": {
        "label": "Speakers",
        "sub": "links",
        "tag": "audio"
      }
    },
    "edges": {},
    "groups": {
      "chain": "Strudels volgorde"
    },
    "steps": [
      {
        "title": "Drie effecten, geschreven zoals ze opkwamen",
        "text": [
          "Mara vormt haar bas met drie <b>effecten</b>: <code>.pan(0)</code> stuurt hem naar de linkerspeaker, <code>.lpf(800)</code> haalt het gezoem weg, <code>.gain(.8)</code> zet hem iets zachter.",
          "Ze schreef pan eerst. Gaat het geluid dan eerst door pan? Zou een andere volgorde anders klinken?"
        ],
        "metrics": [
          {
            "label": "Effecten",
            "value": "3"
          },
          {
            "label": "Geschreven volgorde",
            "value": "pan, lpf, gain"
          }
        ],
        "flows": [
          "welke volgorde?"
        ]
      },
      {
        "title": "Strudel heeft zijn eigen volgorde",
        "text": [
          "Nee. Binnen Strudel staan de effecten in een vaste rij, de <b>signaalketen</b>, en elk geluid loopt er van links naar rechts doorheen: eerst gain, dan lpf, en pan bijna aan het eind.",
          "Effecten waar ze niet om vroeg, zoals distort, worden overgeslagen."
        ],
        "metrics": [
          {
            "label": "Geschreven volgorde",
            "value": "pan, lpf, gain"
          },
          {
            "label": "Gespeelde volgorde",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "bas",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Achterstevoren geschreven klinkt het hetzelfde",
        "text": [
          "Ze probeert het andersom: <code>.gain(.8).lpf(800).pan(0)</code>. Beide regels komen in dezelfde keten uit, op dezelfde plek.",
          "De twee versies zijn voor het oor <b>identiek</b>. Ze kan effecten schrijven in de volgorde die het best leest."
        ],
        "takeaway": "De volgorde waarin je effecten schrijft, verandert het geluid niet.",
        "metrics": [
          {
            "label": "Versie 1",
            "value": "gain, lpf, pan"
          },
          {
            "label": "Versie 2",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "pan, lpf, gain",
          "gain, lpf, pan"
        ]
      },
      {
        "title": "Waarom: elke aanroep vult alleen een waarde in",
        "text": [
          "<code>.lpf(800)</code> filtert niets ter plekke. Het schrijft één <b>instelling</b> op de noot: cutoff = 800. <code>.gain(.8)</code> schrijft gain = 0,8, enzovoort.",
          "Drie instellingen op één kaart zijn in elke volgorde dezelfde kaart. De keten leest de kaart later, in zijn eigen volgorde."
        ],
        "metrics": [
          {
            "label": "Instellingen op de noot",
            "value": "3"
          },
          {
            "label": "Vakjes per effect",
            "value": "1"
          }
        ],
        "flows": [
          "3 waarden",
          "3 waarden",
          "cutoff 800"
        ]
      },
      {
        "title": "De valkuil: een tweede lpf vervangt de eerste",
        "text": [
          "Mara wil filteren, vervormen en dan nog eens filteren: <code>.lpf(200).distort(3).lpf(2000)</code>. Maar de noot heeft maar <b>één vakje</b> voor de cutoff.",
          "De 2000 overschrijft de 200. De keten filtert één keer, op 2000 Hz, en vervormt daarna. Elk effect werkt één keer per pattern."
        ],
        "takeaway": "Jij kiest de effecten en hun waarden. Strudel legt de volgorde vast, en elk effect telt één keer.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "niet gebruikt",
          "pan": "niet gebruikt",
          "out": "één filter"
        },
        "metrics": [
          {
            "label": ".lpf(200)",
            "value": "overschreven"
          },
          {
            "label": "Filters toegepast",
            "value": "1, niet 2"
          }
        ],
        "flows": [
          "200, 2000",
          "cutoff 2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Klinken s(\"hh*8\").pan(1).gain(.5) en s(\"hh*8\").gain(.5).pan(1) verschillend?",
        "options": [
          "Nee: Strudel past in beide gain toe vóór pan",
          "Ja: de eerste pant voordat hij het volume lager zet",
          "Ja: alleen het laatst geschreven effect wordt toegepast"
        ],
        "why": "Elke aanroep slaat alleen een waarde op bij het event. De signaalketen loopt daarna in zijn eigen vaste volgorde, waarin gain vóór pan komt."
      },
      {
        "q": "Mara schrijft s(\"bd*4\").gain(.5).gain(1). Hoe luid is de bassdrum?",
        "options": [
          "Gain 1: de tweede waarde vervangt de eerste",
          "Gain 0,5: de eerste waarde wint",
          "Gain 1,5: de twee waarden worden opgeteld"
        ],
        "why": "Er is één vakje per effect. Roep je hetzelfde effect twee keer aan in een pattern, dan overschrijft de tweede de eerdere waarde."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay en reverb zijn gedeelde ruimtes",
    "summary": "Mara geeft haar melodie een grote zaal en haar drums een kleine kamer, en één van de twee verliest: reverb en delay worden gedeeld door elk pattern op dezelfde orbit.",
    "nodes": {
      "mel": {
        "label": "Melodie",
        "sub": ".room(.8).roomsize(8)",
        "tag": "pattern"
      },
      "drums": {
        "label": "Drums",
        "sub": ".room(.2).roomsize(1)",
        "tag": "pattern"
      },
      "rev1": {
        "label": "Reverb",
        "sub": "grootte 8: een grote zaal",
        "tag": "effect"
      },
      "del1": {
        "label": "Delay",
        "sub": "echo's",
        "tag": "effect"
      },
      "rev2": {
        "label": "Reverb",
        "sub": "grootte 1: een kleine kamer",
        "tag": "effect"
      },
      "del2": {
        "label": "Delay",
        "sub": "vrij",
        "tag": "effect"
      },
      "out": {
        "label": "Speakers",
        "sub": "melodie in een zaal",
        "tag": "audio"
      }
    },
    "edges": {},
    "groups": {
      "o1": "orbit 1 (de standaard)",
      "o2": "orbit 2"
    },
    "steps": [
      {
        "title": "Een grote zaal voor de melodie",
        "text": [
          "Mara wil dat haar pianomelodie zweeft. <code>.room(.8)</code> stuurt hem een <b>reverb</b> in, het geluid van een ruimte, en <code>.roomsize(8)</code> maakt van die ruimte een grote zaal.",
          "<code>.delay(.5)</code> stuurt hem ook een delay in, die hem herhaalt als echo's."
        ],
        "metrics": [
          {
            "label": "room",
            "value": "0,8"
          },
          {
            "label": "roomsize",
            "value": "8"
          },
          {
            "label": "delay",
            "value": "0,5"
          }
        ],
        "flows": [
          "send .8",
          "send .5",
          "zaal",
          "echo's"
        ]
      },
      {
        "title": "Ze wonen buiten het pattern",
        "text": [
          "Een filter hoort bij één pattern. Reverb en delay niet: Strudel bewaart er van elk één in een doos die een <b>orbit</b> heet, en elk pattern begint op orbit 1.",
          "Een pattern bepaalt alleen hoeveel van zichzelf het erin stuurt: 0,8 naar de reverb, 0,5 naar de delay."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Patterns erop",
            "value": "1"
          }
        ],
        "flows": [
          "send .8",
          "send .5"
        ]
      },
      {
        "title": "De drums lopen dezelfde ruimte in",
        "text": [
          "Voor de drums wil Mara het omgekeerde: een vleugje van een kleine, strakke kamer. Ze schrijft <code>.room(.2).roomsize(1)</code>.",
          "De drums zitten ook op orbit 1. Hun geluid, en hun wens voor grootte 1, gaan naar <b>dezelfde reverb</b> die de melodie gebruikt."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Patterns erop",
            "value": "2"
          }
        ],
        "flows": [
          "grootte 8",
          "grootte 1"
        ]
      },
      {
        "title": "De valkuil: één ruimte kan geen twee groottes hebben",
        "text": [
          "Hoeveel je stuurt, kiest elk pattern zelf. De grootte van de ruimte niet: één reverb heeft <b>één grootte</b>.",
          "De melodie vraagt om 8 en de drums vragen om 1. Ze kunnen het niet allebei krijgen, en het resultaat is onvoorspelbaar: de zaal kan instorten, of de drums kunnen erin verdrinken."
        ],
        "subs": {
          "rev1": "grootte 8 of grootte 1?",
          "out": "één van de twee verliest"
        },
        "metrics": [
          {
            "label": "Gevraagde groottes",
            "value": "8 en 1"
          },
          {
            "label": "Reverbs",
            "value": "1"
          }
        ],
        "flows": [
          "grootte 8",
          "grootte 1",
          "?"
        ]
      },
      {
        "title": ".orbit(2): een eigen ruimte",
        "text": [
          "Mara voegt <code>.orbit(2)</code> toe aan de drums. Dat verhuist ze naar een tweede orbit, met <b>een eigen reverb en delay</b>.",
          "Nu houdt de melodie haar zaal van grootte 8 op orbit 1, en de drums krijgen hun kleine kamer van grootte 1 op orbit 2."
        ],
        "takeaway": "Eén reverb en één delay per orbit. Andere instellingen vragen om andere orbits.",
        "subs": {
          "rev1": "grootte 8: een grote zaal",
          "out": "zaal + strakke drums",
          "drums": "nu met .orbit(2)"
        },
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "melodie, grootte 8"
          },
          {
            "label": "Orbit 2",
            "value": "drums, grootte 1"
          }
        ],
        "flows": [
          "grootte 8",
          "grootte 1",
          "zaal",
          "kleine kamer"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt drie patterns met $: en geen ervan heeft .orbit(). Alle drie gebruiken ze .room(). Hoeveel reverbs draaien er?",
        "options": [
          "Eén, gedeeld door alle drie",
          "Drie, één per pattern",
          "Geen, tot ze .orbit(1) toevoegt"
        ],
        "why": "Elk pattern begint op orbit 1, en een orbit heeft precies één reverb en één delay. Alle drie de patterns sturen naar dezelfde."
      },
      {
        "q": "Haar bas heeft .delay(\".5:.25\") en haar hi-hats hebben .delay(\".5:.125\"): twee verschillende echotijden. De echo's klinken verkeerd. Wat lost het op?",
        "options": [
          ".orbit(2) toevoegen aan een van de twee patterns",
          "Het delayniveau van beide verhogen naar 1",
          ".delay() vóór de andere effecten schrijven"
        ],
        "why": "Beide patterns delen de ene delay van orbit 1, en een delay heeft één echotijd. Verhuis je één pattern naar een andere orbit, dan krijgt het een eigen delay."
      }
    ]
  }
});
