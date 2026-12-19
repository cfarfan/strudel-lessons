// Nederlands: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Tel stappen in een toonladder en geen noot is fout",
    "summary": "Mara gokt nootnummers voor haar melodie en één botst met de bas. Als ze posities in een toonladder telt, past elk getal dat ze typt in de toonsoort.",
    "nodes": {
      "nums": {
        "label": "Melodie",
        "sub": "note(\"60 62 64 67\")",
        "tag": "pattern"
      },
      "scale": {
        "label": ".scale(name)",
        "sub": "naam: \"C4:minor\"",
        "tag": "functie"
      },
      "out": {
        "label": "Speakers",
        "sub": "over de bas",
        "tag": "audio"
      },
      "k0": {
        "label": "0",
        "sub": "c4"
      },
      "k1": {
        "label": "1",
        "sub": "d4"
      },
      "k2": {
        "label": "2",
        "sub": "eb4"
      },
      "k3": {
        "label": "3",
        "sub": "f4"
      },
      "k4": {
        "label": "4",
        "sub": "g4"
      },
      "k5": {
        "label": "5",
        "sub": "ab4"
      },
      "k6": {
        "label": "6",
        "sub": "bb4"
      },
      "k7": {
        "label": "7",
        "sub": "c5"
      }
    },
    "edges": {},
    "groups": {
      "row": "de toonladder, positie voor positie"
    },
    "steps": [
      {
        "title": "De valkuil: nootnummers gokken",
        "text": [
          "Mara wil een melodie over haar bas. Ze gokt getallen: <code>note(\"60 62 64 67\")</code>. Drie noten zijn goed, maar 64 is e4, en haar bas speelt e-mol.",
          "Die twee schuren tegen elkaar. Haar track staat in de <b>toonsoort</b> C mineur, en e is daar geen noot van."
        ],
        "metrics": [
          {
            "label": "Noten in toonsoort",
            "value": "3 van 4"
          }
        ],
        "flows": [
          "60 62",
          "64 = e4"
        ],
        "callout": "e4 tegen de eb van de bas: een botsing"
      },
      {
        "title": "Een toonladder is de lijst noten die passen",
        "text": [
          "Een <b>toonladder</b> is een korte lijst noten die goed samen klinken. C mineur heeft er 7: c, d, e-mol, f, g, a-mol, b-mol. Daarna komt weer c, één octaaf hoger.",
          "In Strudel noem je hem: <code>.scale(\"C4:minor\")</code>. De 4 is het octaaf waar de lijst begint."
        ],
        "metrics": [
          {
            "label": "Noten in C mineur",
            "value": "7"
          }
        ]
      },
      {
        "title": "n telt posities, vanaf 0",
        "text": [
          "Nu schrijft Mara posities in plaats van pianotoetsen: <code>n(\"0 2 4 7\")</code>. Elk getal is een <b>positie in de toonladder</b>, geteld vanaf 0.",
          "Positie 0 is c4, 2 is eb4, 4 is g4 en 7 is c5. Vier noten, elk 0,5 s, allemaal in de toonsoort."
        ],
        "takeaway": "n kiest een positie, scale maakt er een noot uit de toonsoort van.",
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 eb4 g4 c5"
        },
        "metrics": [
          {
            "label": "Posities",
            "value": "0 2 4 7"
          },
          {
            "label": "Noten",
            "value": "c eb g c"
          },
          {
            "label": "Noten in toonsoort",
            "value": "4 van 4"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      },
      {
        "title": "Verander een getal: het past nog steeds",
        "text": [
          "Ze verandert de 4 in een 5: <code>n(\"0 2 5 7\")</code>. De derde noot gaat van g4 naar ab4, de volgende noot in de lijst.",
          "Welk getal ze ook typt, het komt uit op een noot van de toonladder, dus er is <b>geen fout getal</b>. Ze kan voor publiek improviseren zonder angst."
        ],
        "subs": {
          "nums": "n(\"0 2 5 7\")",
          "out": "c4 eb4 ab4 c5"
        },
        "metrics": [
          {
            "label": "Posities",
            "value": "0 2 5 7"
          },
          {
            "label": "Noten",
            "value": "c eb ab c"
          },
          {
            "label": "Noten in toonsoort",
            "value": "4 van 4"
          }
        ],
        "flows": [
          "0 2 5 7"
        ]
      },
      {
        "title": "Verander de toonladder: elke noot volgt",
        "text": [
          "Terug naar <code>\"0 2 4 7\"</code>. Nu verandert ze alleen de naam, in <code>.scale(\"C4:major\")</code>. Drie noten van de lijst veranderen: e, a en b verliezen hun mol.",
          "Dezelfde getallen geven nu c, e, g, c. Die wissel is het verschil tussen <b>mineur</b> (donkerder) en majeur (helderder)."
        ],
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 e4 g4 c5",
          "scale": "naam: \"C4:major\"",
          "k2": "e4",
          "k5": "a4",
          "k6": "b4"
        },
        "metrics": [
          {
            "label": "Posities",
            "value": "0 2 4 7"
          },
          {
            "label": "In C majeur",
            "value": "c e g c"
          }
        ],
        "flows": [
          "c e g c"
        ]
      },
      {
        "title": "Mara's melodie, in de toonsoort",
        "text": [
          "Haar bas staat in C mineur, dus Mara gaat terug naar <code>\"C4:minor\"</code> en voegt <code>.s(\"piano\")</code> toe om de melodie met een piano-<b>sample</b> te spelen.",
          "Vanaf nu schrijft ze melodieën als kleine getallen en laat ze de toonladder de pianotoetsen kiezen."
        ],
        "takeaway": "Schrijf posities, noem de toonladder één keer, en elke noot past in de toonsoort.",
        "subs": {
          "out": "piano: c eb g c",
          "scale": "naam: \"C4:minor\"",
          "k2": "eb4",
          "k5": "ab4",
          "k6": "bb4"
        },
        "metrics": [
          {
            "label": "Noten",
            "value": "c eb g c"
          },
          {
            "label": "Elke noot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat speelt n(\"0 1 2\").scale(\"C4:minor\")?",
        "options": [
          "c4, d4, eb4",
          "c4, c#4, d4",
          "c4, d4, e4",
          "c4, eb4, g4"
        ],
        "why": "De getallen zijn posities in de toonladder, geteld vanaf 0. C mineur begint met c, d, e-mol, dus positie 0, 1, 2 zijn die drie noten."
      },
      {
        "q": "Morgen speelt Mara met een vriend wiens track in A mineur staat. Haar melodie is n(\"0 2 4 7\").scale(\"C4:minor\"). Wat is de kleinste verandering waardoor hij past?",
        "options": [
          "De naam van de toonladder veranderen in \"A4:minor\" en de getallen houden",
          "Vier nieuwe getallen uitrekenen en \"C4:minor\" houden",
          "n(...) vervangen door note(...) en de rest houden"
        ],
        "why": "De getallen zeggen alleen welke posities er spelen. De toonladder bepaalt welke noten die posities zijn, dus een andere naam verplaatst elke noot tegelijk."
      }
    ]
  },
  "chords-by-name": {
    "title": "Noem het akkoord, Strudel vindt de noten",
    "summary": "Mara wil piano-akkoorden onder haar melodie. Elke noot met de hand typen werkt, maar twee akkoordnamen en één functie geven haar hetzelfde, met soepele wissels.",
    "nodes": {
      "hand": {
        "label": "Met de hand",
        "sub": "note(\"[c3,eb3,g3]\")",
        "tag": "pattern"
      },
      "names": {
        "label": "Akkoordnamen",
        "sub": "chord(\"<Cm7 Fm7>\")",
        "tag": "pattern"
      },
      "voi": {
        "label": ".voicing()",
        "sub": "namen worden noten",
        "tag": "functie"
      },
      "out": {
        "label": "Speakers",
        "sub": "3 noten tegelijk",
        "tag": "audio"
      },
      "h3": {
        "label": "g3"
      },
      "h2": {
        "label": "eb3"
      },
      "h1": {
        "label": "c3"
      },
      "a4": {
        "label": "bb"
      },
      "a3": {
        "label": "g"
      },
      "a2": {
        "label": "eb"
      },
      "a1": {
        "label": "c"
      },
      "b4": {
        "label": "eb"
      },
      "b3": {
        "label": "c"
      },
      "b2": {
        "label": "ab"
      },
      "b1": {
        "label": "f"
      },
      "share": {
        "label": "Gedeelde noten",
        "sub": "c en eb zitten in beide akkoorden"
      }
    },
    "edges": {},
    "groups": {
      "g1": "cyclus 1 · Cm7",
      "g2": "cyclus 2 · Fm7"
    },
    "steps": [
      {
        "title": "Een akkoord is meerdere noten tegelijk",
        "text": [
          "Mara wil harmonie onder haar melodie. Een <b>akkoord</b> is een paar noten die tegelijk klinken.",
          "Het gereedschap kent ze al: een komma speelt dingen naast elkaar. <code>note(\"[c3,eb3,g3]\")</code> stapelt drie noten, en ze klinken alle drie samen, de hele cyclus van 2 s."
        ],
        "metrics": [
          {
            "label": "Noten tegelijk",
            "value": "3"
          },
          {
            "label": "Ze duren",
            "value": "2 s"
          }
        ],
        "flows": [
          "c3",
          "eb3"
        ]
      },
      {
        "title": "Akkoorden hebben namen",
        "text": [
          "Elke noot typen gaat traag. Muzikanten gebruiken liever een <b>akkoordnaam</b>: de letter van de grondtoon plus een type. Cm7 betekent c, e-mol, g, b-mol. Fm7 betekent f, a-mol, c, e-mol.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> noemt één akkoord per cyclus: 2 s Cm7, dan 2 s Fm7."
        ],
        "metrics": [
          {
            "label": "Cm7",
            "value": "c eb g bb"
          },
          {
            "label": "Fm7",
            "value": "f ab c eb"
          },
          {
            "label": "Loop",
            "value": "2 akkoorden = 4 s"
          }
        ]
      },
      {
        "title": ".voicing() maakt van namen noten",
        "text": [
          "Een naam is nog geen geluid. <code>.voicing()</code> zoekt elke naam op en geeft de speakers echte noten: de letters van Cm7 verspreid over het klavier, dan de letters van Fm7.",
          "Mara typte twee korte namen. De <b>voicing-functie</b> koos elke noot voor haar."
        ],
        "takeaway": "chord() noemt het akkoord. voicing() kiest de noten.",
        "subs": {
          "out": "een vol akkoord tegelijk"
        },
        "metrics": [
          {
            "label": "Getypt",
            "value": "2 namen"
          },
          {
            "label": "Gespeeld",
            "value": "2 volle akkoorden"
          }
        ],
        "flows": [
          "Cm7",
          "c eb g bb"
        ]
      },
      {
        "title": "Het houdt de noten dicht bij elkaar",
        "text": [
          "Hetzelfde akkoord kun je op veel manieren rangschikken, van laag naar hoog. Eén zo'n rangschikking heet een <b>voicing</b>.",
          "Voor elk akkoord kiest <code>.voicing()</code> een rangschikking die in hetzelfde deel van het klavier blijft, zoals een pianist haar hand nauwelijks verplaatst. Hier is dat makkelijk: beide akkoorden bevatten c en e-mol."
        ],
        "metrics": [
          {
            "label": "Gedeelde noten",
            "value": "c, eb"
          },
          {
            "label": "Sprongen",
            "value": "klein"
          }
        ],
        "flows": [
          "Fm7",
          "noten dichtbij"
        ]
      },
      {
        "title": "Mara's akkoorden",
        "text": [
          "Ze voegt <code>.s(\"piano\")</code> toe en de akkoorden doen mee in de track: Cm7 één cyclus lang, Fm7 de volgende, steeds rond, elke 4 s.",
          "Om een andere <b>progressie</b> (een rij akkoorden) te proberen, past ze alleen de namen tussen de punthaken aan."
        ],
        "takeaway": "Schrijf akkoordnamen. Laat voicing() noten dichtbij kiezen.",
        "subs": {
          "out": "piano-akkoorden"
        },
        "metrics": [
          {
            "label": "Elk akkoord",
            "value": "2 s"
          },
          {
            "label": "Loop",
            "value": "4 s"
          }
        ],
        "flows": [
          "Cm7",
          "Fm7",
          "noten"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat speelt note(\"[c3,e3,g3] [f3,a3,c4]\") in één cyclus van 2 s?",
        "options": [
          "Twee akkoorden van drie noten, elk 1 s",
          "Zes noten na elkaar, elk 0,33 s",
          "Alle zes noten samen, 2 s lang",
          "Eén akkoord per cyclus, dus de loop duurt 4 s"
        ],
        "why": "Komma's stapelen noten op hetzelfde moment, en de twee groepen tussen haken zijn twee vakken op een rij: 2 s / 2 = 1 s per akkoord."
      },
      {
        "q": "Mara schrijft chord(\"<Cm7 Fm7 Gm7>\").voicing(). Wat doet .voicing() voor haar?",
        "options": [
          "Maakt van elke naam noten, zo gerangschikt dat de akkoorden dicht bij elkaar blijven",
          "Speelt de noten van elk akkoord na elkaar",
          "Laat alle drie de akkoorden in dezelfde cyclus klinken"
        ],
        "why": "voicing() zoekt elke akkoordnaam op en kiest een rangschikking van de noten rond hetzelfde deel van het klavier, zodat er tussen akkoorden weinig beweging nodig is. De punthaken geven nog steeds één akkoord per cyclus."
      }
    ]
  }
});
