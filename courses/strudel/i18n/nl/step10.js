// Nederlands: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast en slow veranderen de snelheid van het hele pattern",
    "summary": "Mara versnelt en vertraagt haar drumloop met één aanroep, en ontdekt dan dat het getal in de aanroep zelf een pattern kan zijn.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Functie",
        "sub": ".fast(2)",
        "tag": "functie"
      },
      "a0": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a1": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "f0": {
        "label": "bd"
      },
      "f1": {
        "label": "hh"
      },
      "f2": {
        "label": "sd"
      },
      "f3": {
        "label": "hh"
      },
      "f4": {
        "label": "bd"
      },
      "f5": {
        "label": "hh"
      },
      "f6": {
        "label": "sd"
      },
      "f7": {
        "label": "hh"
      },
      "s0": {
        "label": "bd",
        "sub": "1 s"
      },
      "s1": {
        "label": "hh",
        "sub": "1 s"
      },
      "p0": {
        "label": "bd"
      },
      "p1": {
        "label": "hh"
      },
      "p2": {
        "label": "sd"
      },
      "p3": {
        "label": "hh"
      },
      "p4": {
        "label": "bd"
      },
      "p5": {
        "label": "hh"
      },
      "p6": {
        "label": "sd"
      },
      "p7": {
        "label": "hh"
      },
      "rule": {
        "label": "Bijna elk argument kan een pattern zijn",
        "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
      }
    },
    "edges": {
      "p-f": "hele pattern"
    },
    "groups": {
      "g1": "één cyclus = 2 s",
      "g2": "dezelfde 2 s, met .fast(2)",
      "g3": "dezelfde 2 s, met .slow(2)",
      "g4": "de volgende cyclus = 2 s"
    },
    "steps": [
      {
        "title": "De loop op normale snelheid",
        "text": [
          "Mara's basisdrumloop heeft 4 slagen in één cyclus van 2 seconden, dus elke slag krijgt 0,5 s.",
          "Voor de opbouw in haar set wil ze dezelfde loop op een andere snelheid, zonder hem opnieuw te typen. Een <b>patternfunctie</b> doet dat: die neemt een heel pattern en geeft een veranderd pattern terug."
        ],
        "metrics": [
          {
            "label": "Slagen in 2 s",
            "value": "4"
          },
          {
            "label": "Eén slag",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".fast(2): de cyclus past er twee keer in",
        "text": [
          "Ze zet <code>.fast(2)</code> aan het eind van de regel. <b>fast</b> perst het hele pattern samen zodat het 2 keer in één cyclus speelt.",
          "Dezelfde 2 seconden bevatten nu 8 slagen van elk 0,25 s: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          {
            "label": "Slagen in 2 s",
            "value": "8"
          },
          {
            "label": "Eén slag",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": ".slow(2): de cyclus duurt twee keer zo lang",
        "text": [
          "<b>slow</b> doet het omgekeerde. Met <code>.slow(2)</code> worden de 4 slagen verdeeld over 2 cycli, dus 4 seconden.",
          "Elke slag duurt nu 1 s. In de eerste 2 seconden hoor je alleen bd en hh. De sd en de laatste hh komen in de volgende 2 seconden."
        ],
        "subs": {
          "fn": ".slow(2)"
        },
        "metrics": [
          {
            "label": "Slagen in 2 s",
            "value": "2"
          },
          {
            "label": "Eén slag",
            "value": "1 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": "Het getal kan een pattern zijn",
        "text": [
          "Nu schrijft ze <code>.fast(\"&lt;1 2&gt;\")</code>. De punthaken geven één waarde per cyclus, dus de snelheid zelf is een <b>argument als pattern</b>.",
          "Eerste cyclus: snelheid 1, 4 slagen. Volgende cyclus: snelheid 2, 8 slagen. Dan begint het opnieuw. Elke 4 seconden hoort ze 12 slagen."
        ],
        "subs": {
          "fn": ".fast(\"<1 2>\")"
        },
        "metrics": [
          {
            "label": "Cyclus 1",
            "value": "4 slagen"
          },
          {
            "label": "Cyclus 2",
            "value": "8 slagen"
          },
          {
            "label": "Per 4 s",
            "value": "12 slagen"
          }
        ],
        "flows": [
          null,
          "<1 2>",
          null
        ]
      },
      {
        "title": "Dit werkt bijna overal",
        "text": [
          "Dit is een algemene <b>regel van Strudel</b>: waar een functie een getal neemt, neemt ze bijna altijd ook een pattern van getallen.",
          "Dus <code>.slow(\"&lt;1 2&gt;\")</code> werkt, en <code>.lpf(\"&lt;400 2000&gt;\")</code> uit de filterlessen ook. Eén regel code kan vanzelf veranderen van cyclus tot cyclus."
        ],
        "takeaway": "fast en slow veranderen het hele pattern. Hun argument kan, zoals bijna elk argument, een pattern zijn."
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt s(\"bd sd\").fast(\"<1 3>\"). Hoeveel slagen hoort ze in de tweede cyclus?",
        "options": [
          "6",
          "2",
          "3",
          "8"
        ],
        "why": "\"<1 3>\" geeft één waarde per cyclus. In de tweede cyclus is de snelheid 3, dus de 2 slagen spelen 3 keer: 6 slagen in 2 s."
      },
      {
        "q": "Ze speelt s(\"bd hh sd hh\").slow(4). Hoe lang duurt elke slag?",
        "options": [
          "2 s",
          "0,5 s",
          "1 s",
          "0,125 s"
        ],
        "why": "slow(4) rekt de cyclus uit van 2 s naar 8 s. De 4 slagen delen die 8 s gelijk: elk 2 s."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux speelt een veranderde kopie in het andere oor",
    "summary": "Mara keert een lijn van vier noten om met rev, en gebruikt dan jux om het origineel in de linkerspeaker te houden en de omgekeerde kopie in de rechter.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Functie",
        "sub": ".rev()",
        "tag": "functie"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "bb3",
        "sub": "0 s"
      },
      "b1": {
        "label": "g3",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "eb3",
        "sub": "1 s"
      },
      "b3": {
        "label": "c3",
        "sub": "1,5 s"
      },
      "spkL": {
        "label": "Linkerspeaker",
        "sub": "zoals geschreven",
        "tag": "audio"
      },
      "spkR": {
        "label": "Rechterspeaker",
        "sub": "omgekeerde kopie",
        "tag": "audio"
      },
      "rule": {
        "label": ".jux(f)",
        "sub": "links: het pattern · rechts: f toegepast op een kopie"
      }
    },
    "edges": {
      "p-f": "elke cyclus"
    },
    "groups": {
      "g1": "zoals geschreven: één cyclus = 2 s",
      "g2": "omgekeerd: dezelfde 2 s"
    },
    "steps": [
      {
        "title": "Eén lijn, hetzelfde in beide oren",
        "text": [
          "Mara speelt vier noten van een C mineur 7-akkoord, de een na de ander: c3, eb3, g3, bb3. Elke 0,5 s begint er één.",
          "Beide speakers krijgen precies hetzelfde geluid, dus de lijn zit in het midden. Dat heet <b>mono</b>, en 20 minuten lang klinkt dat vlak."
        ],
        "metrics": [
          {
            "label": "Noten per cyclus",
            "value": "4"
          },
          {
            "label": "Eén elke",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".rev() speelt elke cyclus achterstevoren",
        "text": [
          "Eerste gereedschap: <b>rev</b>, kort voor reverse. Met <code>.rev()</code> wordt elke cyclus van zijn eind naar zijn begin gespeeld.",
          "c3 eb3 g3 bb3 wordt bb3 g3 eb3 c3. Nog steeds 4 noten, 0,5 s uit elkaar, in dezelfde 2 seconden. Alleen de volgorde binnen de cyclus draait om."
        ],
        "metrics": [
          {
            "label": "Zoals geschreven",
            "value": "c3 eb3 g3 bb3"
          },
          {
            "label": "Omgekeerd",
            "value": "bb3 g3 eb3 c3"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": ".jux(rev): origineel links, omgekeerd rechts",
        "text": [
          "Met alleen <code>.rev()</code> is het origineel weg. Mara wil allebei, dus ze schrijft in plaats daarvan <code>.jux(rev)</code>.",
          "<b>jux</b> maakt een kopie van het pattern, past de functie toe op de kopie en stuurt de twee naar verschillende speakers: het origineel naar links, de veranderde kopie naar rechts."
        ],
        "subs": {
          "fn": ".jux(rev)"
        },
        "labels": {
          "p-f": "een kopie"
        },
        "flows": [
          "een kopie",
          null,
          null,
          null
        ]
      },
      {
        "title": "Elk oor hoort een andere noot",
        "text": [
          "Kijk naar één moment. Op 0 s speelt de linkerspeaker c3 terwijl de rechter bb3 speelt. Op 0,5 s is het eb3 tegen g3.",
          "De twee oren krijgen nooit hetzelfde op hetzelfde moment, en het brein hoort dat verschil als ruimte. Dit is <b>stereobreedte</b>, uit één extra aanroep."
        ],
        "takeaway": "Zelfde noten, andere volgorde per oor: de lijn klinkt breed.",
        "metrics": [
          {
            "label": "Op 0 s",
            "value": "c3 | bb3"
          },
          {
            "label": "Op 0,5 s",
            "value": "eb3 | g3"
          },
          {
            "label": "Op 1 s",
            "value": "g3 | eb3"
          }
        ]
      },
      {
        "title": "jux neemt een functie, geen resultaat",
        "text": [
          "Zie je dat ze <code>rev</code> zonder haakjes schreef? Ze geeft jux de functie zelf, en jux bepaalt waar die wordt gebruikt: alleen op de rechterkopie.",
          "Een functie die je zo aan een andere functie geeft, heet een <b>callback</b>. De volgende les gebruikt dezelfde truc met je eigen kleine functies."
        ],
        "takeaway": "rev draait elke cyclus om. jux(rev) houdt het origineel links en zet de omgedraaide kopie rechts."
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt s(\"bd hh sd cp\").jux(rev). Welk geluid begint elke cyclus in de rechterspeaker?",
        "options": [
          "cp",
          "bd",
          "sd",
          "Niets: de rechterspeaker is stil"
        ],
        "why": "jux stuurt de veranderde kopie naar rechts. rev speelt de cyclus achterstevoren, dus rechts gaat cp sd hh bd terwijl links bd hh sd cp gaat."
      },
      {
        "q": "Ze vervangt .jux(rev) door .rev() op dezelfde regel. Wat verandert er?",
        "options": [
          "Beide speakers spelen nu de omgekeerde lijn en het origineel is weg",
          "Niets: de twee zijn hetzelfde",
          "De linkerspeaker valt stil",
          "De lijn speelt twee keer zo snel"
        ],
        "why": ".rev() vervangt het pattern door zijn omgekeerde versie. jux is het deel dat het origineel houdt en de twee per speaker scheidt."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off voegt een late, veranderde kopie toe",
    "summary": "Mara geeft een lijn van vier noten een echo die 0,25 s later komt en 7 halve tonen hoger klinkt, met één aanroep van off.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Functie",
        "sub": ".off(1/8, …)",
        "tag": "functie"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "c3",
        "sub": "0,25 s"
      },
      "c1": {
        "label": "eb3",
        "sub": "0,75 s"
      },
      "c2": {
        "label": "g3",
        "sub": "1,25 s"
      },
      "c3": {
        "label": "bb3",
        "sub": "1,75 s"
      },
      "d0": {
        "label": "g3",
        "sub": "0,25 s"
      },
      "d1": {
        "label": "bb3",
        "sub": "0,75 s"
      },
      "d2": {
        "label": "d4",
        "sub": "1,25 s"
      },
      "d3": {
        "label": "f4",
        "sub": "1,75 s"
      },
      "out": {
        "label": "Speakers",
        "sub": "lijn + kopie",
        "tag": "audio"
      },
      "rule": {
        "label": ".off(hoe laat, wat je met de kopie doet)",
        "sub": ".off(1/4, x => x.add(12)): 0,5 s later, één octaaf hoger"
      }
    },
    "edges": {
      "p-f": "een kopie"
    },
    "groups": {
      "g1": "de lijn: één cyclus = 2 s",
      "g2": "de kopie: 0,25 s later"
    },
    "steps": [
      {
        "title": "Een lijn die een antwoord nodig heeft",
        "text": [
          "Mara's lijn is vier noten, c3 eb3 g3 bb3, één elke 0,5 s. Hij klopt en is een beetje kaal.",
          "Ze wil een <b>echo</b>: elke noot krijgt even later antwoord van een tweede noot. Een tweede pattern met de hand typen zou werken, maar het kan korter."
        ],
        "metrics": [
          {
            "label": "Noten per cyclus",
            "value": "4"
          },
          {
            "label": "Eén elke",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "off: een kopie, later geschoven",
        "text": [
          "<b>off</b> kopieert het pattern, schuift de kopie later in de tijd en speelt hem bovenop het origineel.",
          "Het eerste argument zegt hoe laat, in cycli. 1/8 van een cyclus van 2 s is 0,25 s, dus de kopie van c3 begint op 0,25 s, de kopie van eb3 op 0,75 s, enzovoort."
        ],
        "metrics": [
          {
            "label": "Verschuiving",
            "value": "1/8 cyclus"
          },
          {
            "label": "In seconden",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": "x => … zegt wat je met de kopie doet",
        "text": [
          "Het tweede argument is een kleine functie. <code>x =&gt; x.add(7)</code> lees je als: noem de kopie x, en geef x terug met 7 erbij opgeteld. Deze korte vorm is een <b>arrow function</b>.",
          "Tel 7 op bij een noot en hij gaat 7 halve tonen omhoog. De kopie wordt g3 bb3 d4 f4."
        ],
        "subs": {
          "fn": ".off(1/8, x => x.add(7))"
        },
        "metrics": [
          {
            "label": "c3 + 7",
            "value": "g3"
          },
          {
            "label": "eb3 + 7",
            "value": "bb3"
          },
          {
            "label": "g3 + 7",
            "value": "d4"
          },
          {
            "label": "bb3 + 7",
            "value": "f4"
          }
        ],
        "flows": [
          "+7"
        ]
      },
      {
        "title": "Lijn en kopie spelen samen",
        "text": [
          "De speakers krijgen beide lagen. De kopie valt precies tussen de noten van de lijn, dus elke 0,25 s begint er een nieuwe noot: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Twee lijnen die zo in elkaars gaten passen, <b>grijpen in elkaar</b>. Mara typte vier noten en hoort er acht."
        ],
        "takeaway": "off = het pattern, plus een kopie die later komt en veranderd is.",
        "metrics": [
          {
            "label": "Noten getypt",
            "value": "4"
          },
          {
            "label": "Noten gehoord per cyclus",
            "value": "8"
          }
        ],
        "flows": [
          "de lijn",
          "de kopie"
        ]
      },
      {
        "title": "Twee knoppen: hoe laat, en welke verandering",
        "text": [
          "Beide argumenten mag je veranderen. <code>.off(1/4, x =&gt; x.add(12))</code> antwoordt 0,5 s later en één octaaf hoger.",
          "De functie kan alles wat een pattern kan. Dat maakt off een algemeen <b>gereedschap voor lagen</b>: één regel code, twee stemmen."
        ],
        "takeaway": "off(tijd, x =&gt; …): tijd is de vertraging in cycli, de functie is de verandering van de kopie."
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt note(\"c3 g3\".off(1/4, x => x.add(12))). Wanneer begint de kopie van de eerste noot, en welke noot is het?",
        "options": [
          "Op 0,5 s, c4",
          "Op 0,25 s, c4",
          "Op 0,5 s, g3",
          "Op 0 s, c4"
        ],
        "why": "Het eerste argument is de vertraging in cycli: 1/4 van 2 s is 0,5 s. De functie telt er 12 halve tonen bij op, één octaaf: c3 wordt c4."
      },
      {
        "q": "Wat is x in .off(1/8, x => x.add(7))?",
        "options": [
          "De kopie van het pattern die off gaat verschuiven",
          "Het getal 7",
          "De vertraging, 1/8 van een cyclus",
          "De speakers"
        ],
        "why": "off geeft een kopie van het pattern aan jouw functie. x is gewoon de naam die je die kopie geeft; wat de functie teruggeeft, wordt later gespeeld."
      }
    ]
  }
});
