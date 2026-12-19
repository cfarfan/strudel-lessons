// Nederlands: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Een signaal is een knop die vanzelf draait",
    "summary": "Mara's acht hi-hats slaan allemaal op hetzelfde volume. Eén woord, saw, draait de volumeknop voor haar: elke slag leest de knop op het moment dat hij begint.",
    "nodes": {
      "pat": {
        "label": "Hi-hats",
        "sub": "s(\"hh*8\").gain(.5)",
        "tag": "pattern"
      },
      "sig": {
        "label": "Signaal",
        "sub": "saw: 0 → 1 elke 2 s",
        "tag": "signaal"
      },
      "out": {
        "label": "Speakers",
        "sub": "8 gelijke slagen",
        "tag": "audio"
      },
      "h0": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0 s"
      },
      "h1": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,5 s"
      },
      "h3": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,75 s"
      },
      "h4": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1 s"
      },
      "h5": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,25 s"
      },
      "h6": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,5 s"
      },
      "h7": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,75 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "één cyclus = 2 s · elke slag met zijn starttijd"
    },
    "steps": [
      {
        "title": "Acht slagen, allemaal hetzelfde",
        "text": [
          "Mara's hi-hats spelen 8 keer per cyclus, één elke 0,25 s. Met <code>.gain(.5)</code> heeft elke slag hetzelfde volume. Het klinkt als een machine.",
          "Ze wil dat ze van zacht naar luid groeien. 8 getallen typen zou werken, maar het kan korter: een <b>bewegende waarde</b>."
        ],
        "metrics": [
          {
            "label": "Slagen per cyclus",
            "value": "8"
          },
          {
            "label": "Gain",
            "value": "elke keer 0,5"
          }
        ],
        "flows": [
          "hh"
        ]
      },
      {
        "title": "saw: een oplopende lijn van 0 naar 1",
        "text": [
          "Strudel heeft kant-en-klare bewegende waarden die <b>signalen</b> heten. Eén ervan is <code>saw</code>: het klimt gelijkmatig van 0 naar 1 tijdens één cyclus, valt terug naar 0 en klimt opnieuw.",
          "Denk aan een volumeknop die een onzichtbare hand in een gelijk tempo draait, elke 2 s. Het heeft geen aanhalingstekens: het is een naam, geen mini-notation."
        ],
        "metrics": [
          {
            "label": "Op 0 s",
            "value": "0"
          },
          {
            "label": "Op 1 s",
            "value": "0,5"
          },
          {
            "label": "Vlak voor 2 s",
            "value": "bijna 1"
          }
        ]
      },
      {
        "title": "Elke slag leest de knop als hij begint",
        "text": [
          "Mara schrijft <code>.gain(saw)</code>. Een signaal maakt zelf geen geluid en geen slagen. Elke hi-hat <b>leest</b> het één keer, op het moment dat de slag begint.",
          "De eerste slag begint op 0 s en leest 0. De vijfde begint op 1 s, halverwege de lijn: 0,5. De laatste begint op 1,75 s: 0,875."
        ],
        "takeaway": "Een signaal heeft geen events. Elk event leest het op zijn eigen starttijd.",
        "subs": {
          "pat": "s(\"hh*8\").gain(saw)",
          "h0": "0",
          "h1": "0,125",
          "h2": "0,25",
          "h3": "0,375",
          "h4": "0,5",
          "h5": "0,625",
          "h6": "0,75",
          "h7": "0,875"
        },
        "metrics": [
          {
            "label": "Slag 1",
            "value": "0"
          },
          {
            "label": "Slag 5",
            "value": "0,5"
          },
          {
            "label": "Slag 8",
            "value": "0,875"
          }
        ]
      },
      {
        "title": "Van zacht naar luid, elke cyclus",
        "text": [
          "De hi-hats zwellen nu aan: elke slag is 0,125 luider dan de vorige, en na 2 s begint de lijn opnieuw. De eerste slag, op gain 0, is stil.",
          "Geen slag haalt 1, want geen slag begint helemaal aan het eind van de lijn. Die aanzwelling is een <b>crescendo</b>, geschreven met één woord."
        ],
        "subs": {
          "out": "zacht naar luid"
        },
        "metrics": [
          {
            "label": "Stap tussen slagen",
            "value": "1 / 8 = 0,125"
          },
          {
            "label": "Luidste slag",
            "value": "0,875"
          }
        ],
        "flows": [
          "zacht",
          "luid"
        ]
      },
      {
        "title": "Andere signalen, andere bewegingen",
        "text": [
          "Wissel één woord en de knop beweegt anders. <code>sine</code> glijdt op en neer: zijn 8 lezingen beginnen op 0,5, pieken op 1 bij de derde slag en raken 0 bij de zevende.",
          "<code>tri</code> gaat in rechte lijnen op en neer, <code>square</code> springt tussen 0 en 1, en <code>perlin</code> dwaalt willekeurig maar vloeiend rond. Elk is een andere <b>vorm</b> van beweging."
        ],
        "takeaway": "Overal waar een getal past, past een signaal: het getal beweegt dan in de tijd.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: op, neer, op",
          "out": "een zachte golf",
          "h0": "0,5",
          "h1": "0,85",
          "h2": "1",
          "h3": "0,85",
          "h4": "0,5",
          "h5": "0,15",
          "h6": "0",
          "h7": "0,15"
        },
        "metrics": [
          {
            "label": "sine bij slag 1",
            "value": "0,5"
          },
          {
            "label": "bij slag 3",
            "value": "1"
          },
          {
            "label": "bij slag 7",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Welke gains krijgen de vier slagen van s(\"hh*4\").gain(saw)?",
        "options": [
          "0 · 0,25 · 0,5 · 0,75",
          "0,25 · 0,5 · 0,75 · 1",
          "0 · 0,33 · 0,67 · 1",
          "0,5 · 0,5 · 0,5 · 0,5"
        ],
        "why": "Elke slag leest de lijn op zijn eigen begin: op 0, 1/4, 2/4 en 3/4 van de cyclus. Geen slag begint aan het eind, dus geen leest 1."
      },
      {
        "q": "sine is 0,5 aan het begin van de cyclus, 1 na een kwart, 0,5 op de helft en 0 op driekwart. Welke slag is stil in s(\"hh*4\").gain(sine)?",
        "options": [
          "De vierde",
          "De eerste",
          "De derde",
          "Geen enkele"
        ],
        "why": "De vier slagen beginnen op 0, 1/4, 1/2 en 3/4 van de cyclus en lezen 0,5, dan 1, dan 0,5 en dan 0. Gain 0 is stilte, dus de vierde slag hoor je niet."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range bepaalt hoe ver, slow bepaalt hoe lang",
    "summary": "Mara zet een sine op haar basfilter en hoort niets. Twee kleine functies richten het signaal: range geeft het bruikbare getallen, slow rekt één sweep uit over 8 seconden.",
    "nodes": {
      "sig": {
        "label": "sine",
        "sub": "0 tot 1 in 2 s",
        "tag": "signaal"
      },
      "range": {
        "label": ".range(400, 2000)",
        "sub": "0 → 400, 1 → 2000",
        "tag": "functie"
      },
      "slow": {
        "label": ".slow(4)",
        "sub": "4× trager",
        "tag": "functie"
      },
      "lpf": {
        "label": "Basfilter",
        "sub": "cutoff: 0 tot 1 Hz",
        "tag": "effect"
      },
      "out": {
        "label": "Speakers",
        "sub": "stilte",
        "tag": "audio"
      },
      "q0": {
        "label": "start",
        "sub": "0 s · 1200 Hz"
      },
      "q1": {
        "label": "1/4",
        "sub": "0,5 s · 2000 Hz"
      },
      "q2": {
        "label": "1/2",
        "sub": "1 s · 1200 Hz"
      },
      "q3": {
        "label": "3/4",
        "sub": "1,5 s · 400 Hz"
      }
    },
    "edges": {},
    "groups": {
      "sweep": "één sweep van de sine, gelezen op vier momenten"
    },
    "steps": [
      {
        "title": "De valkuil: een sine recht het filter in",
        "text": [
          "Mara wil dat haar basfilter vanzelf open en dicht gaat, dus ze schrijft <code>.lpf(sine)</code>. De bas valt stil.",
          "Een signaal beweegt tussen 0 en 1. Als cutoff betekent dat 0 tot 1 Hz, en bijna niets is zo laag. De knop draait, maar in het verkeerde <b>bereik</b> van getallen."
        ],
        "metrics": [
          {
            "label": "Signaal",
            "value": "0 tot 1"
          },
          {
            "label": "Cutoff",
            "value": "0 tot 1 Hz"
          },
          {
            "label": "Te horen",
            "value": "niets"
          }
        ],
        "flows": [
          "0 … 1",
          "niets"
        ]
      },
      {
        "title": "range: hoe ver de knop draait",
        "text": [
          "<code>.range(400, 2000)</code> <b>herschaalt</b> het signaal: 0 wordt 400 en 1 wordt 2000. Het midden, 0,5, komt halverwege uit: 400 + 0,5 × 1600 = 1200.",
          "Nu beweegt de cutoff tussen 400 Hz (donker) en 2000 Hz (helder), en de bas is terug."
        ],
        "takeaway": "range(laag, hoog) maakt van 0–1 de getallen die het effect nodig heeft.",
        "subs": {
          "lpf": "400 tot 2000 Hz",
          "out": "donker ↔ helder"
        },
        "metrics": [
          {
            "label": "0",
            "value": "400 Hz"
          },
          {
            "label": "0,5",
            "value": "1200 Hz"
          },
          {
            "label": "1",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "0,5",
          "1200 Hz",
          "bas"
        ]
      },
      {
        "title": "Eén sweep per cyclus is te snel",
        "text": [
          "Een sine gaat per cyclus één keer helemaal op en neer. Elk van de 4 basnoten leest hem op zijn eigen begin: 1200, 2000, 1200 en dan 400 Hz.",
          "De hele <b>sweep</b>, helder en terug naar donker, is in 2 s voorbij. Het klinkt als een nerveus gewiebel, en Mara wil een trage opbouw."
        ],
        "metrics": [
          {
            "label": "Eén sweep",
            "value": "1 cyclus = 2 s"
          },
          {
            "label": "Noten per sweep",
            "value": "4"
          }
        ]
      },
      {
        "title": "slow: hoe lang één sweep duurt",
        "text": [
          "<code>.slow(4)</code> <b>rekt</b> het signaal uit: één sweep duurt nu 4 cycli, dus 8 s. Het is dezelfde functie die elk pattern vertraagt.",
          "De piek van 2000 Hz komt op 2 s en het donkerste punt op 6 s. Over de hele sweep lezen 16 basnoten elk de knop, dus het filter beweegt in 16 kleine stapjes."
        ],
        "subs": {
          "q0": "0 s · 1200 Hz",
          "q1": "2 s · 2000 Hz",
          "q2": "4 s · 1200 Hz",
          "q3": "6 s · 400 Hz"
        },
        "metrics": [
          {
            "label": "Eén sweep",
            "value": "4 cycli = 8 s"
          },
          {
            "label": "Noten per sweep",
            "value": "4 × 4 = 16"
          }
        ],
        "flows": [
          null,
          "langzaam"
        ]
      },
      {
        "title": "Het filter ademt vanzelf",
        "text": [
          "De bas gaat nu elke 8 s open en weer dicht, zonder handen. Laat je dat een set van 20 minuten lopen, dan zijn dat 150 sweeps die Mara nooit hoeft te spelen.",
          "Elk signaal kun je op dezelfde manier richten: kies een vorm, bepaal hoe ver met <code>range</code>, bepaal hoe lang met <code>slow</code>. Die beweging zonder handen heet <b>modulatie</b>."
        ],
        "takeaway": "signaal.range(laag, hoog).slow(cycli): wat beweegt, hoe ver, hoe lang.",
        "subs": {
          "out": "ademende bas"
        },
        "metrics": [
          {
            "label": "Hoe ver",
            "value": "400–2000 Hz"
          },
          {
            "label": "Hoe lang",
            "value": "8 s"
          },
          {
            "label": "Sweeps in 20 min",
            "value": "150"
          }
        ],
        "flows": [
          "0 … 1",
          null,
          "over 8 s",
          "bas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara schrijft .gain(sine.range(.4, .8)) op haar hi-hats. Wat is de gain op een moment dat de sine op 0,5 staat?",
        "options": [
          "0,6",
          "0,5",
          "0,4",
          "1,2"
        ],
        "why": "range koppelt 0 aan het lage getal en 1 aan het hoge. Halverwege tussen 0,4 en 0,8 is 0,4 + 0,5 × 0,4 = 0,6."
      },
      {
        "q": "Ze voegt .pan(sine.slow(8)) toe zodat de hi-hats tussen de speakers heen en weer drijven. Een cyclus duurt 2 s. Hoe lang duurt één volledige reis, heen en terug?",
        "options": [
          "16 s",
          "8 s",
          "4 s",
          "2 s"
        ],
        "why": "slow(8) rekt één periode van het signaal uit over 8 cycli, en 8 × 2 s = 16 s. range is hier niet nodig: pan verwacht al 0 tot 1."
      }
    ]
  }
});
