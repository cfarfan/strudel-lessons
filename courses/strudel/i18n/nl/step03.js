// Nederlands: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Een komma stapelt rijen in één cyclus",
    "summary": "Mara bouwt een housebeat uit drie rijen, kick, clap en hi-hat, binnen één string. Elke rij past in dezelfde cyclus van 2 s, dus ze lopen gelijk.",
    "nodes": {
      "k1": {
        "label": "bd",
        "sub": "op 0 s"
      },
      "k2": {
        "label": "bd",
        "sub": "op 0,5 s"
      },
      "k3": {
        "label": "bd",
        "sub": "op 1 s"
      },
      "k4": {
        "label": "bd",
        "sub": "op 1,5 s"
      },
      "c1": {
        "label": "cp",
        "sub": "op 0,5 s"
      },
      "c2": {
        "label": "cp",
        "sub": "op 1,5 s"
      },
      "h1": {
        "label": "hh",
        "sub": "op 0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "op 0,75 s"
      },
      "h3": {
        "label": "hh",
        "sub": "op 1,25 s"
      },
      "h4": {
        "label": "hh",
        "sub": "op 1,75 s"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "één instelling voor alle drie de rijen"
      }
    },
    "edges": {},
    "groups": {
      "gk": "bd*4 · kick",
      "gc": "[~ cp]*2 · clap",
      "gh": "[~ hh]*4 · hi-hat"
    },
    "steps": [
      {
        "title": "Eén rij: de kick",
        "text": [
          "Mara begint haar housebeat met <code>s(\"bd*4\")</code>: vier kicks per cyclus, één elke 0,5 s. Die vaste puls is de <b>beat</b>.",
          "Ze wil er een clap en hi-hats bovenop. Als ze die met spaties na de kick typt, sluiten ze achteraan en delen ze zijn tijd."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Rijen",
            "value": "1"
          },
          {
            "label": "Slagen per cyclus",
            "value": "4"
          }
        ]
      },
      {
        "title": "Een komma begint een tweede rij",
        "text": [
          "Ze typt een <b>komma</b> en dan <code>[~ cp]*2</code>. Een komma betekent \"tegelijk\". Wat volgt is een nieuwe rij die de hele cyclus van 2 s voor zichzelf krijgt.",
          "De claprij is een rust en een clap, twee keer gespeeld. De claps beginnen op 0,5 s en 1,5 s."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Rijen",
            "value": "2"
          },
          {
            "label": "Slagen per cyclus",
            "value": "6"
          }
        ]
      },
      {
        "title": "Een derde rij voor de hats",
        "text": [
          "Nog een komma, dan <code>[~ hh]*4</code>: een rust van 0,25 s en een hat van 0,25 s, vier keer.",
          "De hats beginnen op 0,25 s, 0,75 s, 1,25 s en 1,75 s. Dat is precies halverwege twee kicks, de <b>off-beat</b>."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Rijen",
            "value": "3"
          },
          {
            "label": "Slagen per cyclus",
            "value": "10"
          }
        ]
      },
      {
        "title": "De rijen lopen gelijk",
        "text": [
          "Elke rij verdeelt dezelfde 2 s op zijn eigen manier, dus de rijen blijven <b>synchroon</b>. Lees een kolom van boven naar beneden: de eerste clap en de tweede kick beginnen allebei op 0,5 s.",
          "De claps vallen op kick 2 en 4. De hats vullen de gaten tussen de kicks."
        ],
        "takeaway": "a, b speelt a en b samen. Elke kant wordt in dezelfde cyclus geperst.",
        "metrics": [
          {
            "label": "Kick 2 + clap 1",
            "value": "0,5 s"
          },
          {
            "label": "Kick 4 + clap 2",
            "value": "1,5 s"
          }
        ]
      },
      {
        "title": "Eén ketting voor alle rijen",
        "text": [
          "De drie rijen staan in één string, dus ze zijn één pattern. Een gekoppelde methode erna bereikt elke rij.",
          "<code>.bank(\"RolandTR909\")</code> geeft kick, clap en hats het geluid van dezelfde drummachine. Dit is Mara's <b>housebeat</b>: 10 slagen per cyclus uit één regel."
        ],
        "takeaway": "Spaties zetten geluiden na elkaar. Komma's zetten rijen op elkaar.",
        "metrics": [
          {
            "label": "Rijen",
            "value": "3"
          },
          {
            "label": "Slagen per cyclus",
            "value": "10"
          },
          {
            "label": "Drummachine",
            "value": "TR909"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hoe lang is elk hi-hatvak in s(\"bd sd, hh hh hh\") in het standaardtempo (cyclus = 2 s)?",
        "options": [
          "Ongeveer 0,67 s: de hatrij deelt de cyclus van 2 s door zijn eigen 3 items",
          "0,4 s: vijf geluiden delen de cyclus",
          "1 s: hetzelfde als bd en sd",
          "Ongeveer 0,33 s: de hatrij krijgt maar de helft van de cyclus"
        ],
        "why": "Elke kant van een komma krijgt de hele cyclus voor zichzelf. Twee items krijgen elk 1 s; drie items krijgen elk 2 s ÷ 3 ≈ 0,67 s."
      },
      {
        "q": "Mara speelt s(\"bd*2, hh*4\"). Welke hi-hats beginnen op hetzelfde moment als een kick?",
        "options": [
          "Hat 1 en 3, op 0 s en 1 s",
          "Hat 2 en 4, op 0,5 s en 1,5 s",
          "Alle vier de hats",
          "Geen: een komma speelt eerst de kickrij en daarna de hatrij"
        ],
        "why": "Beide rijen delen de cyclus van 2 s. Kicks beginnen op 0 s en 1 s; hats op 0 s, 0,5 s, 1 s en 1,5 s. De eerste en derde hat vallen samen met de kicks."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: geeft elke partij een eigen regel",
    "summary": "Mara schrijft drums, bas en melodie op drie regels en hoort er maar één. Met $: ervoor spelen ze alle drie samen, en _$: dempt er één zonder hem te wissen.",
    "nodes": {
      "editor": {
        "label": "Code-editor",
        "sub": "drie regels",
        "tag": "REPL"
      },
      "drums": {
        "label": "Drums",
        "sub": "genegeerd",
        "tag": "pattern"
      },
      "bass": {
        "label": "Bas",
        "sub": "genegeerd",
        "tag": "pattern"
      },
      "mel": {
        "label": "Melodie",
        "sub": "de laatste regel: speelt",
        "tag": "pattern"
      },
      "out": {
        "label": "Speakers",
        "sub": "alleen melodie",
        "tag": "audio"
      },
      "signs": {
        "label": "Twee tekens",
        "sub": "$: spelen · _$: dempen"
      }
    },
    "edges": {
      "e-d": "regel 1",
      "e-b": "regel 2",
      "e-m": "regel 3"
    },
    "steps": [
      {
        "title": "Drie regels, één geluid",
        "text": [
          "Mara typt haar drums, haar bas en haar melodie op drie regels en drukt op Ctrl+Enter. Ze hoort alleen de pianomelodie.",
          "Dit is de <b>laatste-regel-valkuil</b>. Als gewone patterns onder elkaar staan, speelt Strudel alleen het laatste. De twee regels erboven worden weggegooid."
        ],
        "metrics": [
          {
            "label": "Regels geschreven",
            "value": "3"
          },
          {
            "label": "Regels gehoord",
            "value": "1"
          }
        ],
        "flows": [
          null,
          "melodie"
        ]
      },
      {
        "title": "$: voor elke regel",
        "text": [
          "Ze zet <b>$:</b> voor elk pattern. Het dollarteken en de dubbele punt zeggen tegen Strudel: speel deze ook, naast de andere.",
          "Nu lopen er drie patterns tegelijk. Ze delen dezelfde klok, dus ze beginnen hun cyclus allemaal op hetzelfde moment."
        ],
        "takeaway": "Eén $: per partij. Zonder speelt alleen het laatste pattern.",
        "subs": {
          "drums": "$: 10 slagen per cyclus",
          "bass": "$: 4 noten per cyclus",
          "mel": "$: 4 noten per cyclus",
          "out": "alle drie de partijen",
          "editor": "drie regels met $:"
        },
        "labels": {
          "e-d": "$:",
          "e-b": "$:",
          "e-m": "$:"
        },
        "metrics": [
          {
            "label": "Regels geschreven",
            "value": "3"
          },
          {
            "label": "Regels gehoord",
            "value": "3"
          }
        ],
        "flows": [
          "drums",
          "bas",
          "melodie"
        ]
      },
      {
        "title": "_$: dempt één partij",
        "text": [
          "Midden in haar set wil Mara dat de bas even wegvalt. Ze typt er een underscore voor: <code>_$:</code>, en drukt op Ctrl+Enter.",
          "De regel is <b>gedempt</b>. De code blijft in de editor staan, klaar om terug te komen. Drums en melodie spelen door."
        ],
        "subs": {
          "bass": "_$: gedempt, niet gewist",
          "out": "drums + melodie"
        },
        "labels": {
          "e-b": "_$:"
        },
        "metrics": [
          {
            "label": "Regels geschreven",
            "value": "3"
          },
          {
            "label": "Regels gehoord",
            "value": "2"
          }
        ],
        "flows": [
          "_$:",
          null,
          null
        ]
      },
      {
        "title": "Haal de underscore weg: de bas is terug",
        "text": [
          "Zestien cycli later, dus na 32 s, haalt ze de underscore weg en drukt ze op Ctrl+Enter. De bas komt <b>in de maat</b> terug bij de rest, want alle patterns volgen dezelfde klok.",
          "Eén teken eruit, één teken erin. Zo bouwt een live coder spanning op en laat die weer los."
        ],
        "subs": {
          "bass": "$: 4 noten per cyclus",
          "out": "alle drie de partijen"
        },
        "labels": {
          "e-b": "$:"
        },
        "metrics": [
          {
            "label": "Gedempt",
            "value": "16 cycli = 32 s"
          },
          {
            "label": "Regels gehoord",
            "value": "3"
          }
        ],
        "flows": [
          "$:",
          "bas"
        ]
      },
      {
        "title": "Eén regel per partij",
        "text": [
          "Vanaf nu is Mara's track een lijst <code>$:</code>-regels: drums, bas, melodie, en later akkoorden. Elke regel is één <b>partij</b> die ze los kan veranderen of dempen.",
          "Ze past een regel aan, drukt op Ctrl+Enter, en de andere partijen spelen door zoals ze waren."
        ],
        "takeaway": "$: speelt een pattern naast de andere. _$: dempt het en bewaart de code.",
        "metrics": [
          {
            "label": "Partijen",
            "value": "3"
          },
          {
            "label": "Eén dempen",
            "value": "1 teken"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een vriend typt twee regels met niets ervoor: s(\"bd*4\") en daaronder note(\"c2 g2\"). Wat speelt er na Ctrl+Enter?",
        "options": [
          "Alleen de noten c2 en g2: het laatste pattern wint",
          "Alleen de kick: het eerste pattern wint",
          "Allebei, de kick en de noten samen",
          "Niets: twee patterns zonder $: geven een fout"
        ],
        "why": "Zonder $: wordt alleen het laatste pattern gespeeld. Zet $: voor elke regel om ze allebei te horen."
      },
      {
        "q": "Mara wil de drums stil voor een breakdown, en wil ze later met één toetsaanslag terug. Wat is de beste zet?",
        "options": [
          "De $: van de drumregel veranderen in _$: en op Ctrl+Enter drukken",
          "De drumregel wissen en later opnieuw typen",
          "Op Ctrl+. drukken en dan op Ctrl+Enter als de drums terug moeten",
          "Elke drumnaam in de string vervangen door ~"
        ],
        "why": "_$: dempt één pattern en bewaart de code, dus één toetsaanslag brengt het terug. Ctrl+. zou elke partij stoppen."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Ronde haakjes verdelen slagen gelijkmatig",
    "summary": "Mara wil drie kicks in een maat die niet hoekig klinken. bd(3,8) verdeelt 3 slagen over 8 stappen voor haar, en één ander getal geeft een nieuw ritme.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
      },
      "a1": {
        "label": "bd",
        "sub": "stap 1"
      },
      "a2": {
        "label": "~",
        "sub": "stap 2"
      },
      "a3": {
        "label": "~",
        "sub": "stap 3"
      },
      "a4": {
        "label": "bd",
        "sub": "stap 4"
      },
      "a5": {
        "label": "~",
        "sub": "stap 5"
      },
      "a6": {
        "label": "~",
        "sub": "stap 6"
      },
      "a7": {
        "label": "bd",
        "sub": "stap 7"
      },
      "a8": {
        "label": "~",
        "sub": "stap 8"
      },
      "b1": {
        "label": "hh",
        "sub": "stap 1"
      },
      "b2": {
        "label": "~",
        "sub": "stap 2"
      },
      "b3": {
        "label": "hh",
        "sub": "stap 3"
      },
      "b4": {
        "label": "hh",
        "sub": "stap 4"
      },
      "b5": {
        "label": "~",
        "sub": "stap 5"
      },
      "b6": {
        "label": "hh",
        "sub": "stap 6"
      },
      "b7": {
        "label": "hh",
        "sub": "stap 7"
      },
      "b8": {
        "label": "~",
        "sub": "stap 8"
      },
      "names": {
        "label": "Oude ritmes, korte namen",
        "sub": "(3,8): tresillo · (5,8): cinquillo, allebei uit Cuba"
      }
    },
    "edges": {
      "g1": "3 stappen",
      "g2": "3 stappen"
    },
    "groups": {
      "ga": "kick · 8 stappen van 0,25 s",
      "gb": "hi-hat · 8 stappen van 0,25 s"
    },
    "steps": [
      {
        "title": "Drie kicks, met de hand getypt",
        "text": [
          "Vier kicks per maat klinken hoekig. Mara wil er drie, zo verdeeld dat de beat naar voren leunt. Ze verdeelt de cyclus in 8 <b>stappen</b> van 0,25 s en typt ze allemaal.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> werkt, maar ze moet rusten tellen, en één foutje breekt het ritme."
        ],
        "metrics": [
          {
            "label": "Stappen",
            "value": "8"
          },
          {
            "label": "Elke stap",
            "value": "0,25 s"
          },
          {
            "label": "Getypte items",
            "value": "8"
          }
        ]
      },
      {
        "title": "bd(3,8) schrijft hetzelfde",
        "text": [
          "Ronde haakjes na een geluid maken een <b>Euclidisch ritme</b>. Het eerste getal is het aantal slagen, het tweede het aantal stappen.",
          "<code>bd(3,8)</code> betekent: 3 kicks, verdeeld over 8 stappen. Strudel plaatst de rusten. Het resultaat is het pattern dat ze met de hand typte."
        ],
        "subs": {
          "pat": "\"bd(3,8)\""
        },
        "metrics": [
          {
            "label": "Slagen",
            "value": "3"
          },
          {
            "label": "Stappen",
            "value": "8"
          },
          {
            "label": "Elke stap",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Zo gelijk als 3 in 8 kan",
        "text": [
          "Acht stappen kun je niet in drie gelijke delen knippen. Dus worden de slagen <b>zo gelijkmatig mogelijk</b> verdeeld: de afstanden zijn 3 stappen, 3 stappen en 2 stappen.",
          "De kicks beginnen op 0 s, 0,75 s en 1,5 s. Die korte laatste afstand laat het ritme naar voren duwen."
        ],
        "takeaway": "x(slagen, stappen): de slagen worden zo gelijkmatig mogelijk over de stappen verdeeld.",
        "subs": {
          "a1": "op 0 s",
          "a4": "op 0,75 s",
          "a7": "op 1,5 s"
        },
        "metrics": [
          {
            "label": "Afstanden",
            "value": "3 + 3 + 2 stappen"
          },
          {
            "label": "In seconden",
            "value": "0,75 + 0,75 + 0,5"
          }
        ]
      },
      {
        "title": "Verander één getal, krijg een nieuw ritme",
        "text": [
          "Voor de hi-hat voegt ze een komma en <code>hh(5,8)</code> toe: 5 slagen over dezelfde 8 stappen. Ze vallen op stap 1, 3, 4, 6 en 7.",
          "Beide rijen gebruiken hetzelfde <b>stappenraster</b> van 0,25 s, dus kick en hat grijpen in elkaar. Op elke kick ligt een hat."
        ],
        "subs": {
          "pat": "\"bd(3,8), hh(5,8)\""
        },
        "metrics": [
          {
            "label": "Kick",
            "value": "3 van 8 stappen"
          },
          {
            "label": "Hi-hat",
            "value": "5 van 8 stappen"
          },
          {
            "label": "Slagen per cyclus",
            "value": "8"
          }
        ]
      },
      {
        "title": "Eén korte notatie, veel klassieke ritmes",
        "text": [
          "Deze patterns zijn veel ouder dan computers. Drie over acht is de Cubaanse <b>tresillo</b>; vijf over acht is de cinquillo.",
          "Veel traditionele ritmes van over de hele wereld blijken een aantal slagen te zijn, gelijkmatig verdeeld over een aantal stappen. Mara kan ze proberen door twee getallen te veranderen."
        ],
        "takeaway": "Kies hoeveel slagen en hoeveel stappen. Strudel verdeelt ze voor je.",
        "metrics": [
          {
            "label": "(3,8)",
            "value": "tresillo"
          },
          {
            "label": "(5,8)",
            "value": "cinquillo"
          },
          {
            "label": "Getypte getallen",
            "value": "2 per ritme"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wanneer beginnen de twee claps van s(\"cp(2,8)\") in het standaardtempo (cyclus = 2 s)?",
        "options": [
          "Op 0 s en 1 s: stap 1 en 5, zo ver mogelijk uit elkaar",
          "Op 0 s en 0,25 s: de eerste twee stappen",
          "Op 0,5 s en 1,5 s: op beat 2 en 4",
          "Op 0 s en 2 s: één per cyclusgrens"
        ],
        "why": "Twee slagen gelijkmatig over 8 stappen liggen 4 stappen uit elkaar. Elke stap is 0,25 s, dus de claps beginnen op 0 s en 1 s."
      },
      {
        "q": "Welk pattern heeft zijn kicks op dezelfde momenten als s(\"bd(4,8)\")?",
        "options": [
          "s(\"bd*4\"): een kick elke 0,5 s",
          "s(\"bd*8\"): een kick op elke stap",
          "s(\"bd(3,8)\") met één extra kick aan het eind",
          "s(\"[bd bd bd bd] ~\"): vier kicks in de eerste helft"
        ],
        "why": "Vier slagen gelijkmatig over 8 stappen vallen op elke tweede stap: 0 s, 0,5 s, 1 s en 1,5 s. Dat is dezelfde timing als vier gelijke kicks."
      }
    ]
  }
});
