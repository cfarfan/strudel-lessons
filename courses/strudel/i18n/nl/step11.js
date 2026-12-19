// Nederlands: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Willekeurig, maar elke keer hetzelfde",
    "summary": "Mara laat het toeval een paar van haar hi-hats weglaten en veranderen, en leert waarom het \"willekeurige\" resultaat identiek is, elke keer dat ze de set start.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*8\")"
      },
      "dice": {
        "label": "Toeval",
        "sub": "weglaten: 50% per slag",
        "tag": "functie"
      },
      "cyc": {
        "label": "Klok",
        "sub": "nu: cyclus 3"
      },
      "h0": {
        "label": "hh"
      },
      "h1": {
        "label": "hh"
      },
      "h2": {
        "label": "hh"
      },
      "h3": {
        "label": "hh"
      },
      "h4": {
        "label": "hh"
      },
      "h5": {
        "label": "hh"
      },
      "h6": {
        "label": "hh"
      },
      "h7": {
        "label": "hh"
      },
      "r0": {
        "label": "hh",
        "sub": "speelt"
      },
      "r1": {
        "label": "hh",
        "sub": "speelt"
      },
      "r2": {
        "label": "hh",
        "sub": "speelt"
      },
      "r3": {
        "label": "hh",
        "sub": "weggelaten"
      },
      "r4": {
        "label": "hh",
        "sub": "speelt"
      },
      "r5": {
        "label": "hh",
        "sub": "speelt"
      },
      "r6": {
        "label": "hh",
        "sub": "speelt"
      },
      "r7": {
        "label": "hh",
        "sub": "weggelaten"
      }
    },
    "edges": {
      "p-d": "8 slagen",
      "d-h": "houden of weglaten",
      "c-d": "de tijd"
    },
    "groups": {
      "g1": "cyclus 3 = 2 s",
      "g2": "cyclus 3 opnieuw, na een stop en een verse start"
    },
    "steps": [
      {
        "title": "Acht hats, allemaal hetzelfde",
        "text": [
          "Mara's hi-hatregel is <code>s(\"hh*8\")</code>: 8 slagen per cyclus, één elke 0,25 s, elke cyclus, 20 minuten lang. Het klinkt als een machine.",
          "Een drummer zou een paar slagen weglaten. Mara wil <b>variatie</b> zonder elke cyclus met de hand te typen. Kijk naar één cyclus van haar set, cyclus 3."
        ],
        "metrics": [
          {
            "label": "Hats per cyclus",
            "value": "8"
          },
          {
            "label": "Eén elke",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Een vraagteken gooit een munt op per slag",
        "text": [
          "Ze voegt één teken toe: <code>s(\"hh*8?\")</code>. Het <b>?</b> geeft elke slag 50% kans om weg te vallen.",
          "In de cyclus die je hier ziet, zijn 4 van de 8 hats weg. Een andere cyclus verliest andere hats, soms 3, soms 5. Gemiddeld de helft."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "speelt",
          "h1": "weggelaten",
          "h2": "speelt",
          "h3": "weggelaten",
          "h4": "weggelaten",
          "h5": "speelt",
          "h6": "speelt",
          "h7": "weggelaten"
        },
        "metrics": [
          {
            "label": "Kans op weglaten",
            "value": "50%"
          },
          {
            "label": "Gehoord deze cyclus",
            "value": "4 van 8"
          }
        ],
        "flows": [
          null,
          "4 over"
        ]
      },
      {
        "title": ".degradeBy(0.2): kies hoeveel",
        "text": [
          "De helft is veel. De functie <b>degradeBy</b> doet hetzelfde werk met een hoeveelheid die jij kiest: <code>.degradeBy(0.2)</code> laat 20% van de slagen weg.",
          "Met 8 hats per cyclus zijn dat er in de meeste cycli 1 of 2. In de string kun je hetzelfde schrijven als <code>\"hh*8?0.2\"</code>."
        ],
        "subs": {
          "pat": "s(\"hh*8\").degradeBy(0.2)",
          "dice": "weglaten: 20% per slag",
          "h1": "speelt",
          "h4": "speelt"
        },
        "metrics": [
          {
            "label": "Kans op weglaten",
            "value": "20%"
          },
          {
            "label": "Gehoord deze cyclus",
            "value": "6 van 8"
          }
        ],
        "flows": [
          null,
          "6 over"
        ]
      },
      {
        "title": "De dobbelstenen lezen de klok",
        "text": [
          "Hier komt de verrassing. Strudel gooit niet bij elke run nieuwe dobbelstenen. Het berekent elke \"willekeurige\" keuze uit de tijd: welke cyclus, en waar daarin. Dit is <b>herhaalbaar toeval</b>.",
          "Stop met Ctrl+. en start opnieuw: cyclus 3 laat precies dezelfde hats weg. Wat Mara repeteerde, is wat het publiek hoort."
        ],
        "takeaway": "Zelfde code + zelfde cyclus = zelfde \"willekeurige\" resultaat.",
        "metrics": [
          {
            "label": "Repetitie, cyclus 3",
            "value": "6 van 8"
          },
          {
            "label": "Vanavond, cyclus 3",
            "value": "dezelfde 6"
          }
        ],
        "flows": [
          "cyclus 3",
          "zelfde gaten"
        ]
      },
      {
        "title": ".sometimes: verander slagen, houd ze allemaal",
        "text": [
          "Toeval kan slagen ook veranderen en ze toch houden. <code>.sometimes(x =&gt; x.speed(2))</code> past de functie toe op ongeveer de helft van de slagen.",
          "Die hats spelen op dubbele snelheid, dus ze klinken korter en hoger. <b>sometimes</b> is op dezelfde manier herhaalbaar: dezelfde hats veranderen elke keer dat cyclus 3 langskomt na een verse start."
        ],
        "takeaway": "? en degradeBy laten slagen weg, sometimes verandert ze. Alle drie geven hetzelfde resultaat op dezelfde cyclus.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "veranderen: 50% per slag",
          "h0": "speed 2",
          "h1": "speed 1",
          "h2": "speed 2",
          "h3": "speed 1",
          "h4": "speed 1",
          "h5": "speed 2",
          "h6": "speed 2",
          "h7": "speed 1"
        },
        "labels": {
          "d-h": "veranderen of niet"
        },
        "metrics": [
          {
            "label": "Hats gehoord",
            "value": "8 van 8"
          },
          {
            "label": "Veranderd deze cyclus",
            "value": "4"
          }
        ],
        "flows": [
          "cyclus 3",
          "verander 4"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bij de repetitie liet s(\"cp*8?\") een gat aan het begin van cyclus 10 waar Mara dol op was. Vanavond start ze de set vanaf het begin met dezelfde code. Wat gebeurt er bij cyclus 10?",
        "options": [
          "Hetzelfde gat: de willekeurige keuzes hangen alleen af van de tijd",
          "Waarschijnlijk iets anders: elke run gooit nieuwe dobbelstenen",
          "Helemaal geen gaten: het toeval gaat uit na de eerste run",
          "Het hangt af van hoe snel haar laptop is"
        ],
        "why": "Strudel berekent \"willekeurige\" waarden uit de positie in de tijd. Dezelfde code geeft voor dezelfde cyclus bij elke run hetzelfde antwoord."
      },
      {
        "q": "Ze speelt s(\"cp*16\").degradeBy(0.25). Hoeveel claps hoort ze gemiddeld ongeveer per cyclus?",
        "options": [
          "12",
          "4",
          "16",
          "8"
        ],
        "why": "degradeBy(0.25) laat 25% van de events weg. Een kwart van 16 is 4, dus er blijven er ongeveer 12 over. Het precieze aantal verschilt per cyclus."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Verander één cyclus op de vier",
    "summary": "Mara voegt een drumfill toe die elke 8 seconden vanzelf komt: lastOf laat drie cycli met rust en verandert de vierde.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Functie",
        "sub": ".lastOf(4, x => x.fast(2))",
        "tag": "functie"
      },
      "k0": {
        "label": "1e cyclus",
        "sub": "4 slagen"
      },
      "k1": {
        "label": "2e cyclus",
        "sub": "4 slagen"
      },
      "k2": {
        "label": "3e cyclus",
        "sub": "4 slagen"
      },
      "k3": {
        "label": "4e cyclus",
        "sub": "4 slagen"
      },
      "z0": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z1": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z2": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z3": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z4": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z5": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z6": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z7": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Tel cycli, verander er één",
        "sub": ".lastOf(8, x => x.rev()): elke 8e cyclus achterstevoren, één keer per 16 s"
      }
    },
    "edges": {
      "p-f": "elke cyclus",
      "f-l": "alleen de 4e",
      "f-f": "alleen de 1e"
    },
    "groups": {
      "g1": "4 cycli = 8 s",
      "g2": "binnen de 4e cyclus: 2 s"
    },
    "steps": [
      {
        "title": "Vier cycli, allemaal gelijk",
        "text": [
          "Mara's drumloop speelt in elke cyclus dezelfde 4 slagen: 16 slagen in 8 seconden, zonder één herkenningspunt.",
          "Drummers markeren het eind van een groep maten met een <b>fill</b>: een korte, drukkere variatie die zegt \"nu begint er iets nieuws\". Mara wil er een zonder elke keer het toetsenbord aan te raken."
        ],
        "metrics": [
          {
            "label": "4 cycli",
            "value": "8 s"
          },
          {
            "label": "Slagen",
            "value": "16"
          }
        ]
      },
      {
        "title": "lastOf(4, …) kiest de vierde",
        "text": [
          "<b>lastOf</b> neemt een aantal en een functie. Het telt de cycli in groepen van 4 en past de functie alleen toe op de laatste van elke groep.",
          "Cyclus 1 tot en met 3 gaan er onaangeroerd doorheen. De 4e gaat door <code>x =&gt; x.fast(2)</code>, de arrow function-vorm die je kent van off."
        ],
        "subs": {
          "k3": "8 slagen"
        },
        "metrics": [
          {
            "label": "Onaangeroerd",
            "value": "3 cycli"
          },
          {
            "label": "Veranderd",
            "value": "1 cyclus"
          }
        ],
        "flows": [
          null,
          "fast(2)"
        ]
      },
      {
        "title": "De fill: 8 slagen in 2 seconden",
        "text": [
          "Binnen de 4e cyclus speelt de loop in <b>dubbel tempo</b>: bd hh sd hh twee keer, 8 slagen van 0,25 s.",
          "Dan begint het tellen opnieuw en volgen er drie rustige cycli. De fill komt elke 4 × 2 s = 8 s terug. Een groep van 4 cycli heeft nu 4 + 4 + 4 + 8 = 20 slagen."
        ],
        "takeaway": "lastOf(4, f): drie cycli zoals geschreven, de vierde door f.",
        "metrics": [
          {
            "label": "Fill elke",
            "value": "8 s"
          },
          {
            "label": "Slagen per 8 s",
            "value": "20"
          }
        ]
      },
      {
        "title": "firstOf(4, …) kiest de eerste",
        "text": [
          "<b>firstOf</b> is het spiegelbeeld: zelfde aantal, zelfde functie, toegepast op de eerste cyclus van elke 4.",
          "Nu opent de drukke cyclus elke groep en volgen er drie rustige. Gebruik lastOf om naar een verandering toe te leiden, firstOf om er een aan te kondigen."
        ],
        "subs": {
          "fn": ".firstOf(4, x => x.fast(2))",
          "k0": "8 slagen",
          "k3": "4 slagen"
        },
        "metrics": [
          {
            "label": "Veranderd",
            "value": "1e van 4"
          },
          {
            "label": "Slagen per 8 s",
            "value": "20"
          }
        ],
        "flows": [
          "fast(2)"
        ]
      },
      {
        "title": "Elk aantal, elke functie",
        "text": [
          "Beide argumenten zijn vrij. <code>.lastOf(8, x =&gt; x.rev())</code> speelt elke 8e cyclus achterstevoren, één keer per 16 seconden.",
          "Luisteraars voelen muziek in groepen van 4 of 8 cycli, <b>frases</b> genoemd. Met één regel markeert Mara's loop zijn eigen frases terwijl haar handen met iets anders bezig zijn."
        ],
        "takeaway": "firstOf en lastOf tellen cycli en veranderen er één op elke n. Een fill die zichzelf speelt.",
        "subs": {
          "fn": ".lastOf(n, x => …)",
          "k0": "4 slagen",
          "k3": "veranderd"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara schrijft s(\"bd sd\").lastOf(8, x => x.fast(2)) in het standaardtempo (één cyclus = 2 s). Hoe vaak komt de snelle cyclus?",
        "options": [
          "Elke 16 s",
          "Elke 8 s",
          "Elke 2 s",
          "Elke 4 s"
        ],
        "why": "lastOf(8, …) verandert één cyclus op elke 8. Acht cycli van 2 s zijn 16 s."
      },
      {
        "q": "Ze speelt s(\"bd sd\").firstOf(3, x => x.fast(2)). Hoeveel slagen zijn er in de eerste 3 cycli?",
        "options": [
          "8",
          "6",
          "12",
          "10"
        ],
        "why": "Alleen de eerste van elke 3 cycli wordt verdubbeld: 4 slagen, dan 2, dan 2. Dat is samen 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Een sjabloon over een pattern: struct en mask",
    "summary": "Mara legt een tweede, heel simpel pattern als een sjabloon over haar akkoord: struct geeft het akkoord een ritme, mask zet hele cycli aan en uit.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "note(\"[c3,eb3,g3]\")"
      },
      "fn": {
        "label": "Sjabloon",
        "sub": ".struct(\"x ~ x x\")",
        "tag": "functie"
      },
      "out": {
        "label": "Speakers",
        "sub": "wat erdoor komt",
        "tag": "audio"
      },
      "a": {
        "label": "C mineur-akkoord: c3 eb3 g3",
        "sub": "de hele 2 s aangehouden"
      },
      "b0": {
        "label": "x",
        "sub": "0 s"
      },
      "b1": {
        "label": "~",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "x",
        "sub": "1 s"
      },
      "b3": {
        "label": "x",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "akkoord",
        "sub": "vak van 0,5 s"
      },
      "c1": {
        "label": "stilte",
        "sub": "0,5 s"
      },
      "c2": {
        "label": "akkoord",
        "sub": "vak van 0,5 s"
      },
      "c3": {
        "label": "akkoord",
        "sub": "vak van 0,5 s"
      },
      "ma0": {
        "label": "1e cyclus",
        "sub": "akkoord, rust, akkoord, akkoord"
      },
      "ma1": {
        "label": "2e cyclus",
        "sub": "akkoord, rust, akkoord, akkoord"
      },
      "mb0": {
        "label": "1",
        "sub": "doorlaten"
      },
      "mb1": {
        "label": "0",
        "sub": "blokkeren"
      },
      "mc0": {
        "label": "3 akkoorden",
        "sub": "0 s tot 2 s"
      },
      "mc1": {
        "label": "stilte",
        "sub": "2 s tot 4 s"
      },
      "rule": {
        "label": "struct: het sjabloon bepaalt WANNEER · mask: het sjabloon bepaalt OF",
        "sub": "de noten komen altijd uit het pattern eronder"
      }
    },
    "edges": {},
    "groups": {
      "g1": "één cyclus = 2 s",
      "g2": "twee cycli = 4 s"
    },
    "steps": [
      {
        "title": "Een akkoord zonder ritme",
        "text": [
          "Mara speelt een C mineur-akkoord: c3, eb3 en g3 samen. Zo geschreven klinkt het één keer per cyclus en blijft het de hele 2 seconden doorklinken.",
          "De noten kloppen, maar er beweegt niets. Ze wil dat hetzelfde akkoord in een <b>ritme</b> slaat, en ze wil de drie noten niet voor elke slag opnieuw typen."
        ],
        "metrics": [
          {
            "label": "Akkoorden per cyclus",
            "value": "1"
          },
          {
            "label": "Lengte",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "struct: een ritme geschreven met x en ~",
        "text": [
          "<b>struct</b> neemt een tweede pattern dat helemaal geen noten bevat, alleen een ritme. Een <code>x</code> betekent \"hier begint iets\", een <code>~</code> betekent \"hier niets\".",
          "<code>.struct(\"x ~ x x\")</code> knipt de cyclus in 4 vakken van 0,5 s: slag, rust, slag, slag."
        ],
        "metrics": [
          {
            "label": "Vakken",
            "value": "4 × 0,5 s"
          },
          {
            "label": "x",
            "value": "3"
          },
          {
            "label": "~",
            "value": "1"
          }
        ]
      },
      {
        "title": "Het akkoord schijnt door de gaten",
        "text": [
          "Zie het ritme als een <b>sjabloon</b> dat over het akkoord ligt. Waar een x staat, komt het akkoord erdoor. Waar een ~ staat niet.",
          "De speakers spelen het akkoord op 0 s, 1 s en 1,5 s, elke keer in zijn eigen vak van 0,5 s. De noten komen uit het eerste pattern, de timing uit het sjabloon."
        ],
        "takeaway": "struct houdt de noten en vervangt het ritme.",
        "metrics": [
          {
            "label": "Akkoorden per cyclus",
            "value": "3"
          },
          {
            "label": "Eén vak",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "akkoord",
          null,
          null
        ]
      },
      {
        "title": "mask: een sjabloon voor hele cycli",
        "text": [
          "<b>mask</b> gebruikt 1 en 0 op dezelfde manier, maar voegt geen ritme toe. Het bepaalt alleen of wat er al is door mag: 1 laat het door, 0 blokkeert het.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> heeft één waarde per cyclus. De akkoorden spelen 2 s, dan 2 s stilte, enzovoort."
        ],
        "subs": {
          "pat": "akkoord + ritme",
          "fn": ".mask(\"<1 0>\")"
        },
        "metrics": [
          {
            "label": "Cyclus 1",
            "value": "3 akkoorden"
          },
          {
            "label": "Cyclus 2",
            "value": "0 akkoorden"
          }
        ]
      },
      {
        "title": "Twee sjablonen, twee vragen",
        "text": [
          "Beide functies leggen een simpel aan/uit-pattern over een ander pattern. struct beantwoordt <em>wanneer</em> dingen gebeuren. mask beantwoordt <em>of</em> ze gebeuren.",
          "Zo blijven <b>ritme en noten gescheiden</b>: Mara kan het akkoord veranderen en het ritme houden, of het ritme veranderen en het akkoord houden, door één string aan te passen."
        ],
        "takeaway": "struct(\"x ~ x x\") legt een ritme op. mask(\"&lt;1 0&gt;\") laat het door of maakt het stil."
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Wat hoort ze in één cyclus van 2 s?",
        "options": [
          "Drie basnoten van 0,5 s, met stilte van 1 s tot 1,5 s",
          "Eén basnoot die 2 s duurt",
          "Vier basnoten van 0,5 s",
          "Drie basnoten die de 2 s gelijk delen"
        ],
        "why": "struct legt zijn ritme op aan de noot. Vier vakken van 0,5 s: x, x, ~, x. De noot klinkt in de drie x-vakken en het derde vak blijft stil."
      },
      {
        "q": "Ze voegt .mask(\"<1 1 1 0>\") toe aan haar kick s(\"bd*4\"). Wat gebeurt er?",
        "options": [
          "De kick speelt 3 cycli (6 s) en is dan 1 cyclus (2 s) stil",
          "De kick speelt in elke cyclus 3 van zijn 4 slagen",
          "De kick krijgt een nieuw ritme van 3 slagen",
          "De kick speelt alleen in elke 4e cyclus"
        ],
        "why": "De punthaken geven één waarde per cyclus. mask laat het pattern door waar de waarde 1 is en blokkeert het waar die 0 is. Het voegt nooit slagen toe en verschuift ze niet."
      }
    ]
  }
});
