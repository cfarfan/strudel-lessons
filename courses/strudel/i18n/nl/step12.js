// Nederlands: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Een pattern beantwoordt vragen over tijd",
    "summary": "Mara stelt zich haar pattern voor als een band met een afspeelkop. Het is iets anders: een regel die kan zeggen wat er in elk stuk tijd gebeurt, zonder te onthouden waar hij was.",
    "nodes": {
      "sched": {
        "label": "Scheduler",
        "sub": "stelt de vragen"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 [eb3 g3]\""
      },
      "h0": {
        "label": "c3",
        "sub": "0 → 1/2"
      },
      "h1": {
        "label": "eb3",
        "sub": "1/2 → 3/4"
      },
      "h2": {
        "label": "g3",
        "sub": "3/4 → 1"
      },
      "rule": {
        "label": "Geen afspeelkop, geen geheugen",
        "sub": "dezelfde vraag krijgt altijd hetzelfde antwoord"
      }
    },
    "edges": {
      "q": "een tijdspanne"
    },
    "groups": {
      "g1": "het antwoord"
    },
    "steps": [
      {
        "title": "Geen band",
        "text": [
          "Het ligt voor de hand om Mara's pattern als een band te zien: een lijst noten met een afspeelkop die erlangs beweegt en onthoudt waar hij is.",
          "Strudel werkt anders. Een pattern is een <b>functie van de tijd</b>: je geeft het een stuk tijd, en het zegt wat er in dat stuk gebeurt. Iets moet het vragen, en dat is het werk van de scheduler."
        ]
      },
      {
        "title": "Vraag: wat gebeurt er van cyclus 0 tot 1?",
        "text": [
          "Vraag het pattern naar de eerste cyclus. Het antwoordt met drie events. Strudel noemt een event een <b>hap</b>.",
          "c3 vult de eerste helft van de cyclus. De haken persen eb3 en g3 in de tweede helft, elk een kwart. In seconden: c3 duurt 1 s, de andere twee elk 0,5 s."
        ],
        "labels": {
          "q": "cyclus 0 tot 1?"
        },
        "metrics": [
          {
            "label": "Gevraagd",
            "value": "cyclus 0 tot 1"
          },
          {
            "label": "Haps in het antwoord",
            "value": "3"
          }
        ],
        "flows": [
          null,
          "3 haps"
        ]
      },
      {
        "title": "Een hap is een waarde met een begin en een eind",
        "text": [
          "Elke hap draagt drie dingen: wat er speelt, wanneer het begint en wanneer het eindigt. Begin en eind samen zijn zijn <b>tijdspanne</b>, gemeten in cycli.",
          "Niets in een hap zegt \"speel mij na de vorige\". Elke hap kent zijn eigen plek in de tijd."
        ],
        "metrics": [
          {
            "label": "c3",
            "value": "0 s tot 1 s"
          },
          {
            "label": "eb3",
            "value": "1 s tot 1,5 s"
          },
          {
            "label": "g3",
            "value": "1,5 s tot 2 s"
          }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Een kleinere vraag krijgt een kleiner antwoord",
        "text": [
          "Vraag alleen naar de tweede helft van de cyclus, van 1/2 tot 1. Het antwoord bevat eb3 en g3. c3 zit niet in dat stuk, dus die blijft weg.",
          "Een pattern naar een stuk tijd vragen heet een <b>query</b>. Het stuk kan een hele cyclus zijn, een halve, of een paar milliseconden."
        ],
        "labels": {
          "q": "cyclus 1/2 tot 1?"
        },
        "metrics": [
          {
            "label": "Gevraagd",
            "value": "cyclus 1/2 tot 1"
          },
          {
            "label": "Haps in het antwoord",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "2 haps"
        ]
      },
      {
        "title": "Cyclus 7 is net zo makkelijk als cyclus 0",
        "text": [
          "Vraag nu naar cyclus 7 tot 8, 14 seconden ver in de muziek. Het pattern antwoordt meteen: c3 van 7 tot 7 1/2, eb3 tot 7 3/4, g3 tot 8.",
          "Het heeft cyclus 0 tot en met 6 niet eerst gespeeld. Het rekent het antwoord uit met de getallen in de vraag, als een formule. Het is <b>stateless</b>: het bewaart geen positie."
        ],
        "takeaway": "Een pattern bewaart geen positie. Je kunt op elk moment naar elk stuk tijd vragen.",
        "subs": {
          "h0": "7 → 7 1/2",
          "h1": "7 1/2 → 7 3/4",
          "h2": "7 3/4 → 8"
        },
        "labels": {
          "q": "cyclus 7 tot 8?"
        },
        "metrics": [
          {
            "label": "Gevraagd",
            "value": "cyclus 7 tot 8"
          },
          {
            "label": "Cycli eerst gespeeld",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "3 haps"
        ]
      },
      {
        "title": "Zelfde vraag, zelfde antwoord",
        "text": [
          "Omdat het pattern niets onthoudt, geeft twee keer vragen naar hetzelfde stuk twee keer dezelfde haps. Programmeurs noemen zoiets een <b>pure functie</b>.",
          "Eén gevolg hiervan ken je al: toeval dat zich herhaalt, cyclus na cyclus. De volgende les laat het grootste zien: de code veranderen terwijl de muziek speelt."
        ],
        "takeaway": "Pattern = een functie van een tijdspanne naar de haps daarbinnen.",
        "labels": {
          "q": "elke tijdspanne"
        }
      }
    ],
    "quiz": [
      {
        "q": "Het pattern \"bd sd\" krijgt de vraag wat er gebeurt van cyclus 99 tot 100. Wat moet er eerst gebeuren?",
        "options": [
          "Niets: het berekent het antwoord direct (bd van 99 tot 99 1/2, sd van 99 1/2 tot 100)",
          "Het moet cyclus 0 tot en met 98 doorspelen om die positie te bereiken",
          "Het moet positie 99 opzoeken in een opgeslagen lijst noten",
          "Het moet wachten tot de klok bij cyclus 99 is"
        ],
        "why": "Een pattern is een functie van de tijd en bewaart geen positie. Je kunt direct naar elke tijdspanne vragen, en het antwoord wordt uitgerekend uit de spanne zelf."
      },
      {
        "q": "Het pattern \"c3 eb3 g3 bb3\" krijgt een vraag over het stuk van 1/2 tot 1 van de eerste cyclus. Welke haps zitten in het antwoord?",
        "options": [
          "g3 en bb3",
          "c3 en eb3",
          "Alle vier de noten",
          "Alleen bb3"
        ],
        "why": "Vier noten delen de cyclus, elk een kwart. Een query geeft de haps binnen de gevraagde spanne: g3 (1/2 tot 3/4) en bb3 (3/4 tot 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Waarom je de code midden in een nummer kunt veranderen",
    "summary": "Mara opent het filter van haar bas terwijl hij speelt en de beat hapert nooit: een scheduler vraagt het huidige pattern steeds opnieuw naar de volgende 50 ms, en de volgende vraag gaat gewoon naar het nieuwe pattern.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "past live aan"
      },
      "editor": {
        "label": "Code-editor",
        "sub": "strudel.cc",
        "tag": "REPL"
      },
      "patA": {
        "label": "Pattern A",
        "sub": "bas met .lpf(800)"
      },
      "patB": {
        "label": "Pattern B",
        "sub": "bas met .lpf(2000)"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "vraagt elke 50 ms"
      },
      "out": {
        "label": "Speakers",
        "sub": "de baslijn",
        "tag": "audio"
      }
    },
    "edges": {
      "m-e": "typt",
      "e-a": "Ctrl+Enter",
      "qa": "volgende 50 ms?",
      "ha": "haps",
      "s-o": "0,1 s vooruit",
      "e-b": "Ctrl+Enter",
      "qb": "volgende 50 ms?",
      "hb": "haps"
    },
    "steps": [
      {
        "title": "De puzzel",
        "text": [
          "Mara's bas speelt. Ze verandert <code>.lpf(800)</code> in <code>.lpf(2000)</code>, drukt op Ctrl+Enter, en het geluid gaat open. De beat hapert niet, begint niet opnieuw en slaat niets over.",
          "Een muziekspeler zou het oude bestand moeten stoppen en een nieuw moeten laden. Strudel doet een <b>naadloze update</b>. De reden zit in de vorige les: een pattern bewaart geen positie."
        ]
      },
      {
        "title": "De scheduler vraagt elke 50 ms",
        "text": [
          "Een pattern maakt zelf geen geluid. Een deel van Strudel dat de <b>scheduler</b> heet, laat een klok lopen en stelt het huidige pattern elke 50 milliseconden één vraag: wat gebeurt er in het volgende kleine stukje tijd?",
          "Dat zijn 20 vragen per seconde, en 40 voor elke cyclus van 2 s. Elk antwoord is een handvol haps, vaak geen enkele."
        ],
        "metrics": [
          {
            "label": "Een vraag elke",
            "value": "50 ms"
          },
          {
            "label": "Per seconde",
            "value": "20"
          },
          {
            "label": "Per cyclus",
            "value": "40"
          }
        ]
      },
      {
        "title": "Haps worden 0,1 s vooruit ingepland",
        "text": [
          "De scheduler geeft elke hap aan de audio-engine met een exacte starttijd, ongeveer 0,1 s in de toekomst. Die voorsprong is de <b>lookahead</b>.",
          "Zo heeft de browser tijd om het geluid klaar te zetten, en begint elke noot precies op tijd, ook als de computer het druk heeft."
        ],
        "metrics": [
          {
            "label": "Lookahead",
            "value": "0,1 s"
          }
        ]
      },
      {
        "title": "Ctrl+Enter bouwt een tweede pattern",
        "text": [
          "Nu drukt Mara op Ctrl+Enter. Strudel leest de code opnieuw en bouwt een nieuw pattern, B, met het filter op 2000 Hz.",
          "Er wordt niets gestopt. Heel even bestaan beide patterns, en de scheduler heeft nog maar één kleine taak: een <b>wissel</b>. Hij noteert dat B nu het huidige pattern is."
        ],
        "labels": {
          "m-e": ".lpf(2000)"
        },
        "metrics": [
          {
            "label": "Pattern A",
            "value": "antwoordt nog"
          },
          {
            "label": "Pattern B",
            "value": "klaar"
          }
        ]
      },
      {
        "title": "De volgende vraag gaat naar B",
        "text": [
          "Hooguit 50 ms later vraagt de scheduler opnieuw, en deze vraag gaat naar pattern B. De klok is niet gestopt, dus de vraag gaat over hetzelfde moment van het nummer als bij A.",
          "B heeft geen positie in te halen. Het antwoordt direct voor dat <b>moment in de cyclus</b>, en de bas gaat door, helderder."
        ],
        "takeaway": "Zelfde klok, nieuw pattern. Niets begint opnieuw.",
        "subs": {
          "out": "helderdere bas"
        },
        "labels": {
          "hb": "haps, lpf 2000"
        },
        "metrics": [
          {
            "label": "Klok",
            "value": "nooit gestopt"
          }
        ]
      },
      {
        "title": "Te horen binnen ongeveer 0,15 s",
        "text": [
          "Tel het op: hooguit 50 ms tot de volgende vraag, plus de 0,1 s lookahead. De verandering bereikt de speakers binnen ongeveer 0,15 s.",
          "Die vertraging is de <b>latency</b> van het instrument. Het is minder dan een derde van één beat van 0,5 s, kort genoeg om op het gehoor te spelen."
        ],
        "takeaway": "De scheduler vraagt het pattern dat op dat moment het huidige is. Daarom kun je code midden in een nummer veranderen.",
        "metrics": [
          {
            "label": "Wachten op een vraag",
            "value": "≤ 50 ms"
          },
          {
            "label": "Lookahead",
            "value": "+ 100 ms"
          },
          {
            "label": "Te horen binnen",
            "value": "≈ 0,15 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara drukt midden in cyclus 12 op Ctrl+Enter met een nieuw drumpattern. Waar begint het nieuwe pattern?",
        "options": [
          "Midden in cyclus 12, precies waar het nummer nu is",
          "Aan het begin van zijn eigen cyclus 0",
          "Aan het begin van cyclus 13, nadat het oude pattern klaar is",
          "Waar de afspeelkop van het oude pattern was opgeslagen"
        ],
        "why": "De klok loopt door en de volgende vraag, over het huidige stukje tijd, gaat naar het nieuwe pattern. Een pattern heeft geen eigen positie, dus het antwoordt voor dat moment."
      },
      {
        "q": "Stel je een scheduler voor die maar elke 500 ms vraagt, met dezelfde lookahead van 0,1 s. Hoe lang wacht je hooguit voordat je een verandering hoort?",
        "options": [
          "Ongeveer 0,6 s",
          "Ongeveer 0,15 s",
          "Ongeveer 0,1 s",
          "Ongeveer 0,5 s"
        ],
        "why": "In het slechtste geval komt de verandering net na een vraag: een volle wachttijd (500 ms) plus de lookahead (100 ms). Strudel vraagt elke 50 ms om dit op 0,15 s te houden."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Elke gekoppelde aanroep voegt een veld toe aan het event",
    "summary": "Mara kijkt in één hap van haar baslijn en vindt een klein lijstje met labels: elke aanroep in de ketting schreef één regel, en de audio-engine leest ze allemaal.",
    "nodes": {
      "cNote": {
        "label": "note",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "control"
      },
      "cS": {
        "label": "s",
        "sub": ".s(\"sawtooth\")",
        "tag": "control"
      },
      "cLpf": {
        "label": "lpf",
        "sub": ".lpf(800)",
        "tag": "control"
      },
      "fNote": {
        "label": "note: c2"
      },
      "fS": {
        "label": "s: sawtooth"
      },
      "fLpf": {
        "label": "cutoff: 800"
      },
      "eng": {
        "label": "Audio-engine",
        "sub": "leest elk veld",
        "tag": "audio"
      },
      "a0": {
        "label": "bd",
        "sub": "0 s"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "bd",
        "sub": "1 s"
      },
      "a3": {
        "label": "bd",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "n: 0",
        "sub": "eerste helft van de cyclus"
      },
      "b1": {
        "label": "n: 1",
        "sub": "tweede helft van de cyclus"
      },
      "c0": {
        "label": "s: bd, n: 0"
      },
      "c1": {
        "label": "s: bd, n: 0"
      },
      "c2": {
        "label": "s: bd, n: 1"
      },
      "c3": {
        "label": "s: bd, n: 1"
      }
    },
    "edges": {
      "n-f": "schrijft",
      "s-f": "voegt toe",
      "l-f": "voegt toe",
      "f-e": "één object"
    },
    "groups": {
      "g1": "eerste hap: 0 s tot 0,5 s"
    },
    "steps": [
      {
        "title": "Wat zit er in een hap?",
        "text": [
          "Een pattern antwoordt met haps, en elke hap heeft een tijdspanne en een <b>waarde</b>. Mara bekijkt de waarde van de eerste hap van haar baslijn.",
          "Na alleen <code>note(\"c2 c3 eb2 g2\")</code> heeft de cyclus 4 haps van 0,5 s. De waarde van de eerste is een lijst met één regel met een label: note is c2."
        ],
        "metrics": [
          {
            "label": "Haps per cyclus",
            "value": "4"
          },
          {
            "label": "Velden in elke hap",
            "value": "1"
          }
        ]
      },
      {
        "title": ".s(\"sawtooth\") voegt een tweede veld toe",
        "text": [
          "De volgende aanroep in de ketting verandert geen timing en geen noten. Hij voegt aan elke hap één regel toe: s is sawtooth.",
          "Functies als note, s en lpf heten <b>controls</b>. Elke control schrijft één veld met een naam in de waarde van de hap."
        ],
        "metrics": [
          {
            "label": "Haps per cyclus",
            "value": "4"
          },
          {
            "label": "Velden in elke hap",
            "value": "2"
          }
        ]
      },
      {
        "title": ".lpf(800) voegt een derde toe",
        "text": [
          "De filteraanroep doet hetzelfde. Eén detail: lpf bewaart zijn getal onder de veldnaam <b>cutoff</b>, de afsnijfrequentie van het filter.",
          "De eerste hap bevat nu drie regels. De andere drie haps zien er hetzelfde uit, met c3, eb2 en g2 als hun note."
        ],
        "metrics": [
          {
            "label": "Haps per cyclus",
            "value": "4"
          },
          {
            "label": "Velden in elke hap",
            "value": "3"
          }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "De audio-engine leest de velden",
        "text": [
          "Als de hap aan de beurt is, geeft de scheduler dit object aan de <b>audio-engine</b>. Die leest s om het geluid te kiezen, note voor de toonhoogte, cutoff voor het filter.",
          "De engine zoekt velden op naam op. Daarom maakt de volgorde van effectaanroepen in je code niet uit: het resultaat is hetzelfde object."
        ],
        "takeaway": "Een ketting van controls bouwt één object per hap. De audio-engine leest het."
      },
      {
        "title": "Het eerste pattern bepaalt het ritme",
        "text": [
          "En als twee controls een ander ritme hebben? In <code>s(\"bd*4\").n(\"0 1\")</code> heeft de eerste 4 events en de tweede 2.",
          "De <b>structuur</b>, dus wanneer dingen gebeuren, komt van het eerste pattern. Het latere voegt alleen zijn waarde toe aan elke slag die erbinnen valt: 4 slagen, met n 0, 0, 1, 1."
        ],
        "takeaway": "Ritme van het eerste pattern, extra velden van de rest.",
        "metrics": [
          {
            "label": "s(\"bd*4\")",
            "value": "4 events"
          },
          {
            "label": "n(\"0 1\")",
            "value": "2 events"
          },
          {
            "label": "Resultaat",
            "value": "4 slagen"
          }
        ],
        "flows": [
          "n: 0",
          null,
          "n: 1",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt s(\"hh*4\").gain(\"1 0.5\"). Wat hoort ze in één cyclus?",
        "options": [
          "4 hats: twee op gain 1, dan twee op gain 0,5",
          "2 hats: één op gain 1, één op gain 0,5",
          "4 hats, om en om gain 1 en 0,5",
          "6 hats: 4 van s en 2 van gain"
        ],
        "why": "Het ritme komt van het eerste pattern: 4 hats. gain voegt alleen een veld toe aan elke hat. De hats in de eerste helft van de cyclus krijgen 1, die in de tweede helft 0,5."
      },
      {
        "q": "Wat is de waarde van de hap die s(\"bd\").room(0.5) maakt?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Twee haps: { s: 'bd' } en { room: 0.5 }",
          "Een audiobestand waar de reverb al in gemixt is",
          "Alleen { s: 'bd' }: effecten worden niet in de hap bewaard"
        ],
        "why": "Elke control in de ketting voegt één veld met een naam toe aan hetzelfde object. Het geluid wordt later gemaakt, als de audio-engine dat object leest."
      }
    ]
  }
});
