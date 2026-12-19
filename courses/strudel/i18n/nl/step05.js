// Nederlands: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Letters en getallen noemen dezelfde toetsen",
    "summary": "Mara heeft een baslijn nodig, dus ze leert de twee manieren om in Strudel een pianotoets te noemen: een letter met een octaaf, of een getal waarbij +1 de volgende toets is en +12 één octaaf hoger.",
    "nodes": {
      "editor": {
        "label": "Code-editor",
        "sub": "note(\"c3 eb3 g3\")",
        "tag": "REPL"
      },
      "n1": {
        "label": "c3",
        "sub": "0,67 s"
      },
      "n2": {
        "label": "eb3",
        "sub": "0,67 s"
      },
      "n3": {
        "label": "g3",
        "sub": "0,67 s"
      },
      "out": {
        "label": "Speakers",
        "sub": "drie toonhoogtes",
        "tag": "audio"
      },
      "a3": {
        "label": "a3",
        "sub": "57 · 220 Hz"
      },
      "a4": {
        "label": "a4",
        "sub": "69 · 440 Hz"
      },
      "a5": {
        "label": "a5",
        "sub": "81 · 880 Hz"
      },
      "b1": {
        "label": "c2",
        "sub": "36"
      },
      "b2": {
        "label": "c3",
        "sub": "48"
      },
      "b3": {
        "label": "eb2",
        "sub": "39"
      },
      "b4": {
        "label": "g2",
        "sub": "43"
      },
      "rule": {
        "label": "Een noot lezen",
        "sub": "letter, dan b (mol) of # (kruis), dan het octaaf"
      }
    },
    "edges": {
      "a-a": "+12",
      "a-b": "+12"
    },
    "groups": {
      "cyc": "één cyclus = 2 s"
    },
    "steps": [
      {
        "title": "Een baslijn heeft toonhoogte nodig",
        "text": [
          "Mara's drums lopen. Nu wil ze een baslijn, en een drumnaam als <code>bd</code> heeft geen toonhoogte om te kiezen.",
          "<code>note(\"c3 eb3 g3\")</code> speelt drie <b>noten</b>: elke noot is een toets van de piano. Drie noten delen de cyclus van 2 s, dus elke noot duurt ongeveer 0,67 s."
        ],
        "metrics": [
          {
            "label": "Noten per cyclus",
            "value": "3"
          },
          {
            "label": "Elke noot",
            "value": "0,67 s"
          }
        ],
        "flows": [
          "c3 eb3 g3",
          "toonhoogte"
        ]
      },
      {
        "title": "Een letter, dan een octaaf",
        "text": [
          "Een nootnaam is een letter van a tot g en dan een getal: het <b>octaaf</b>, dat zegt hoe hoog op de piano. <code>c3</code> is de c in octaaf 3.",
          "Een <code>b</code> na de letter betekent mol, één toets lager: <code>eb3</code> is e-mol. Een <code>#</code> betekent kruis, één toets hoger."
        ],
        "subs": {
          "n1": "c",
          "n2": "e-mol",
          "n3": "g"
        },
        "metrics": [
          {
            "label": "Octaaf",
            "value": "3"
          },
          {
            "label": "eb",
            "value": "e-mol"
          }
        ]
      },
      {
        "title": "Elke toets heeft ook een getal",
        "text": [
          "Dezelfde toetsen hebben getallen, <b>MIDI-nummers</b> genoemd: c3 is 48, eb3 is 51, g3 is 55. <code>note(\"48 51 55\")</code> speelt precies dezelfde drie noten.",
          "Tel er 1 bij op en je gaat naar de volgende pianotoets, zwarte toetsen meegeteld. Van c3 naar eb3 is 3 toetsen: 48 + 3 = 51."
        ],
        "takeaway": "Letters of getallen: twee namen voor dezelfde toetsen.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "getal + 1 = de volgende pianotoets, zwarte toetsen meegeteld"
        },
        "metrics": [
          {
            "label": "c3",
            "value": "48"
          },
          {
            "label": "eb3",
            "value": "48 + 3 = 51"
          },
          {
            "label": "g3",
            "value": "48 + 7 = 55"
          }
        ],
        "flows": [
          "48 51 55"
        ]
      },
      {
        "title": "+12 is één octaaf: dubbele frequentie",
        "text": [
          "Tel er 12 bij op en je komt uit op dezelfde letter, één octaaf hoger. De noot a3 is nummer 57, a4 is 69, a5 is 81.",
          "Elke noot is een trilling met een <b>frequentie</b>, geteld in Hz (keer per seconde). Eén octaaf hoger verdubbelt die: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": {
          "rule": "+12 = één octaaf hoger = dubbele frequentie"
        },
        "metrics": [
          {
            "label": "a3",
            "value": "220 Hz"
          },
          {
            "label": "a4",
            "value": "440 Hz"
          },
          {
            "label": "a5",
            "value": "880 Hz"
          }
        ]
      },
      {
        "title": "Geen octaaf geschreven betekent octaaf 3",
        "text": [
          "Mara wordt lui en typt <code>note(\"c eb g\")</code>, zonder octaven. Het klinkt hetzelfde als eerst.",
          "Een letter alleen krijgt het <b>standaardoctaaf</b>, en dat is 3. Dus <code>c</code> is c3, nummer 48. Ze schrijft het octaaf alleen als ze een ander wil."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "geen octaaf geschreven = octaaf 3"
        },
        "flows": [
          "c eb g"
        ]
      },
      {
        "title": "Mara's baslijn",
        "text": [
          "Een bas zit laag, dus Mara schrijft <code>note(\"c2 c3 eb2 g2\")</code>. Vier noten, elk 0,5 s.",
          "De eerste twee zijn dezelfde letter, één octaaf uit elkaar: c2 is 36 en c3 is 48, een sprong van 12. Die <b>octaafsprong</b> geeft de lijn zijn vering."
        ],
        "takeaway": "Letter + octaaf, of een getal. +1 is de volgende toets, +12 is één octaaf hoger.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "een lage baslijn",
          "rule": "c2 = 36, c3 = 48: zelfde letter, 12 toetsen uit elkaar"
        },
        "metrics": [
          {
            "label": "Noten per cyclus",
            "value": "4"
          },
          {
            "label": "Elke noot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c2 c3 eb2 g2",
          "bas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een vriend stuurt Mara de regel note(\"60 64 67\"). Welke letters spelen dezelfde drie noten?",
        "options": [
          "c4 e4 g4",
          "c3 e3 g3",
          "c5 e5 g5",
          "c4 eb4 g4"
        ],
        "why": "c3 is 48 en +12 is één octaaf hoger, dus 60 is c4. Dan ligt 64 vier toetsen boven c4 (e4) en 67 zeven toetsen erboven (g4)."
      },
      {
        "q": "De noot a3 trilt op 220 Hz. Wat is de frequentie van a2, één octaaf lager?",
        "options": [
          "110 Hz",
          "208 Hz",
          "219 Hz",
          "440 Hz"
        ],
        "why": "Eén octaaf hoger verdubbelt de frequentie, dus één octaaf lager halveert die: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ rekt een noot uit, ! herhaalt hem",
    "summary": "Mara wil één lange c voor een korte e-mol. Drie tekens die op elkaar lijken, @, ! en *, geven haar drie verschillende ritmes uit dezelfde twee noten.",
    "nodes": {
      "p0": {
        "label": "\"c eb\"",
        "sub": "gelijke delen",
        "tag": "pattern"
      },
      "z1": {
        "label": "c",
        "sub": "1 s"
      },
      "z2": {
        "label": "eb",
        "sub": "1 s"
      },
      "pa": {
        "label": "\"c@3 eb\"",
        "sub": "@ rekt uit",
        "tag": "pattern"
      },
      "a1": {
        "label": "c",
        "sub": "1,5 s"
      },
      "a2": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pb": {
        "label": "\"c!3 eb\"",
        "sub": "! herhaalt",
        "tag": "pattern"
      },
      "b1": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b3": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b4": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pc": {
        "label": "\"c*3 eb\"",
        "sub": "* versnelt",
        "tag": "pattern"
      },
      "c1": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c2": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c3": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c4": {
        "label": "eb",
        "sub": "1 s"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Twee noten, elk één seconde",
        "text": [
          "Mara probeert een figuur van twee noten: <code>note(\"c eb\")</code>. Noten op een rij krijgen een <b>gelijk deel</b> van de cyclus van 2 s, dus c duurt 1 s en eb duurt 1 s.",
          "Ze wil iets anders: een lange c, en dan een korte eb helemaal aan het eind."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "c",
            "value": "1 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c eb"
        ]
      },
      {
        "title": "@ rekt uit: één lange noot",
        "text": [
          "<code>c@3</code> geeft c een <b>gewicht</b> van 3: hij neemt 3 keer zoveel ruimte als een gewone noot. De cyclus heeft nu 3 + 1 = 4 delen van 0,5 s.",
          "c krijgt er 3 van en klinkt één keer, 1,5 s lang. eb krijgt de laatste 0,5 s."
        ],
        "takeaway": "@ maakt één noot langer. Hij wordt nog steeds één keer aangeslagen.",
        "metrics": [
          {
            "label": "Delen",
            "value": "3 + 1 = 4"
          },
          {
            "label": "c",
            "value": "3 × 0,5 = 1,5 s"
          },
          {
            "label": "eb",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c@3"
        ]
      },
      {
        "title": "! herhaalt: dezelfde noot nog eens",
        "text": [
          "Verander één teken: <code>c!3</code>. Het <b>!</b> schrijft de noot 3 keer, dus <code>\"c!3 eb\"</code> is hetzelfde als <code>\"c c c eb\"</code>.",
          "De cyclus heeft dezelfde 4 delen van 0,5 s, maar nu wordt c drie keer aangeslagen in plaats van aangehouden."
        ],
        "metrics": [
          {
            "label": "Noten gehoord",
            "value": "4"
          },
          {
            "label": "Elke",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c c c"
        ]
      },
      {
        "title": "* versnelt binnen het vak",
        "text": [
          "<code>*</code> ken je al. In <code>\"c*3 eb\"</code> zijn er maar twee vakken van 1 s, en c speelt 3 keer <b>binnen zijn eigen vak</b>: elk 1 / 3 = 0,33 s.",
          "Dus de drie c's zijn snel, en eb houdt een volle seconde."
        ],
        "metrics": [
          {
            "label": "Vakken",
            "value": "2 × 1 s"
          },
          {
            "label": "Elke c",
            "value": "0,33 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c*3"
        ]
      },
      {
        "title": "Eén teken, drie ritmes",
        "text": [
          "Lees de drie rijen van boven naar beneden. De noten zijn dezelfde, c en eb, en er is maar één teken veranderd.",
          "<code>@</code> en <code>!</code> nemen ruimte van de buren. <code>*</code> doet dat nooit: hij vult alleen zijn eigen vak sneller. Mara houdt de <b>lange c</b> van de bovenste rij."
        ],
        "takeaway": "@ rekt één noot uit. ! herhaalt hem in nieuwe vakken. * herhaalt hem binnen zijn vak.",
        "metrics": [
          {
            "label": "c@3",
            "value": "1 lange c"
          },
          {
            "label": "c!3",
            "value": "3 c's van 0,5 s"
          },
          {
            "label": "c*3",
            "value": "3 c's van 0,33 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara schrijft note(\"g@2 c eb\"). Hoe lang klinkt g in een cyclus van 2 s?",
        "options": [
          "1 s",
          "0,67 s",
          "0,5 s",
          "2 s"
        ],
        "why": "De gewichten zijn samen 2 + 1 + 1 = 4 delen van 0,5 s. g heeft gewicht 2, dus hij duurt 2 × 0,5 = 1 s."
      },
      {
        "q": "Wat speelt s(\"hh!4 sd\") in één cyclus van 2 s?",
        "options": [
          "Vijf slagen van elk 0,4 s: vier hi-hats, dan een snare",
          "Vier snelle hi-hats in de eerste seconde, dan een snare van 1 s",
          "Eén hi-hat van 1,6 s, dan een snare van 0,4 s"
        ],
        "why": "! herhaalt het geluid in nieuwe vakken: hh hh hh hh sd is vijf gelijke vakken, en 2 s / 5 = 0,4 s. Vier snelle in de halve cyclus zou hh*4 zijn."
      }
    ]
  }
});
