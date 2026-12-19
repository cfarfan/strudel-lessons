// Nederlands: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Meer geluiden betekent sneller, niet langer",
    "summary": "Mara voegt vier geluiden toe aan haar drumregel en verwacht een langere loop. De loop blijft 2 seconden: de geluiden worden korter.",
    "nodes": {
      "clock": {
        "label": "Cyclusklok",
        "sub": "tikt elke 2 s"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Speakers",
        "sub": "hardop",
        "tag": "audio"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "r7": {
        "label": "~",
        "sub": "stil"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Vaklengte = 2 s ÷ aantal items",
        "sub": "4 items: 0,5 s · 8 items: 0,25 s · 16 items: 0,125 s"
      }
    },
    "edges": {
      "c-p": "elke cyclus"
    },
    "groups": {
      "cyc": "één cyclus = 2 s"
    },
    "steps": [
      {
        "title": "Vier geluiden delen 2 seconden",
        "text": [
          "Mara's drumregel is <code>s(\"bd hh sd hh\")</code>. Strudel speelt alles tussen de aanhalingstekens één keer per <b>cyclus</b>, en een cyclus duurt 2 seconden.",
          "Vier geluiden delen die 2 s gelijk, dus elk krijgt een vak van 0,5 s."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Geluiden",
            "value": "4"
          },
          {
            "label": "Elk vak",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null
        ]
      },
      {
        "title": "Mara wil een langere loop",
        "text": [
          "Ze typt nog vier geluiden tussen de aanhalingstekens. In de meeste muziekprogramma's komt er dan een tweede maat bij, dus ze verwacht een loop van 4 seconden.",
          "Dit is de <b>langere-loop-valkuil</b>. Zo werkt Strudel niet."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Geluiden",
            "value": "8"
          },
          {
            "label": "Mara verwacht",
            "value": "loop van 4 s"
          }
        ],
        "callout": "Nu 8 geluiden. Een loop van 4 s?"
      },
      {
        "title": "De cyclus blijft 2 s, de vakken krimpen",
        "text": [
          "De klok is niet veranderd, dus de cyclus is nog steeds 2 seconden. Alle 8 geluiden worden erin <b>geperst</b>, en elk vak krimpt van 0,5 s naar 0,25 s.",
          "De loop is precies even lang als eerst. Hij klinkt alleen twee keer zo snel."
        ],
        "takeaway": "De cyclus ligt vast. Wat je ook typt, het wordt verdeeld zodat het erin past.",
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Geluiden",
            "value": "8"
          },
          {
            "label": "Elk vak",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Een rust houdt zijn vak",
        "text": [
          "Mara vervangt het zevende geluid door <code>~</code>. Dat teken is een <b>rust</b>: een vak stilte. Het neemt nog steeds zijn 0,25 s in.",
          "De andere zeven geluiden blijven precies waar ze waren. Niets schuift naar voren om het gat te vullen."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Vakken",
            "value": "8"
          },
          {
            "label": "Geluiden",
            "value": "7"
          },
          {
            "label": "Stil",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Tel de items, deel de cyclus",
        "text": [
          "De regel is één deling. De <b>vaklengte</b> is de cyclus, 2 s, gedeeld door het aantal items tussen de aanhalingstekens: 4 items krijgen elk 0,5 s, 8 krijgen 0,25 s, 16 krijgen 0,125 s.",
          "Voor een loop die langer is dan één cyclus heb je andere tekens nodig. Die komen in de volgende stap van de cursus."
        ],
        "takeaway": "Meer items tussen de aanhalingstekens betekent snellere geluiden. De loop blijft één cyclus lang.",
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Vakken",
            "value": "8"
          },
          {
            "label": "Elk vak",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt s(\"bd sd hh\") in het standaardtempo (één cyclus = 2 s). Hoe lang is het vak van elk geluid, en hoe lang is de loop?",
        "options": [
          "Elk ongeveer 0,67 s, en de loop is 2 s",
          "Elk 0,5 s, en de loop is 1,5 s",
          "Elk 0,5 s, gevolgd door 0,5 s stilte",
          "Elk 2 s, en de loop is 6 s"
        ],
        "why": "De cyclus blijft 2 s en wordt gedeeld door het aantal items: 2 s ÷ 3 ≈ 0,67 s per vak."
      },
      {
        "q": "Ze verandert s(\"bd sd\") in s(\"bd ~ sd ~\"). Wanneer begint de snare (sd) nu?",
        "options": [
          "1 s na het begin van de cyclus, hetzelfde moment als eerst",
          "0,5 s na het begin, omdat er meer items zijn",
          "1,5 s na het begin, omdat de rusten hem later duwen",
          "Hij speelt niet meer, want een rust dempt het geluid ernaast"
        ],
        "why": "Met 2 items begint sd bij het tweede vak van 1 s. Met 4 items begint hij bij het derde vak van 0,5 s. Allebei 1 s na het begin: rusten houden alleen hun eigen vak bezet."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Tempo is cycli per minuut",
    "summary": "Mara wil haar set op 140 BPM. Eén regel, setcpm(140/4), maakt elke cyclus korter, en haar patterntekst blijft zoals hij was.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "wil 140 BPM"
      },
      "clock": {
        "label": "Cyclusklok",
        "sub": "30 cycli per minuut"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "bpm": {
        "label": "Beats per minuut",
        "sub": "30 cycli × 4 beats = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "elke cyclus"
    },
    "groups": {
      "g30": "één cyclus = 2 s",
      "g35": "één cyclus ≈ 1,71 s"
    },
    "steps": [
      {
        "title": "De standaard: 30 cycli per minuut",
        "text": [
          "Strudel telt zijn tempo in <b>cycli per minuut</b>, oftewel cpm. De standaard is 30.",
          "Een minuut heeft 60 seconden, dus elke cyclus duurt 60 ÷ 30 = 2 s. Mara's vier drumgeluiden krijgen elk 0,5 s."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Elk geluid",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "cyclus"
        ]
      },
      {
        "title": "In beats is dat 120 BPM",
        "text": [
          "Muzikanten tellen meestal in <b>BPM</b>, beats per minuut. Mara hoort haar vier geluiden als vier beats, dus één cyclus is één maat van vier beats.",
          "30 cycli × 4 beats = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Beats per cyclus",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara wil 140 BPM",
        "text": [
          "Haar set moet op 140 BPM lopen. Ze zet er een regel boven: <code>setcpm(140/4)</code>. <b>setcpm</b> stelt de cycli per minuut in.",
          "Ze laat Strudel de deling doen: 140 beats ÷ 4 beats per cyclus = 35 cycli per minuut."
        ],
        "subs": {
          "clock": "35 cycli per minuut"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Beats per cyclus",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "140"
          }
        ],
        "flows": [
          "35 cpm"
        ]
      },
      {
        "title": "Elke cyclus krimpt naar 1,71 s",
        "text": [
          "Meer cycli per minuut betekent een kortere <b>cycluslengte</b>: 60 ÷ 35 ≈ 1,71 s, in plaats van 2 s.",
          "De vier geluiden delen de cyclus nog steeds gelijk, dus elk krijgt nu ongeveer 0,43 s."
        ],
        "takeaway": "Cycluslengte in seconden = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 cycli × 4 beats = 140 BPM"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Eén cyclus",
            "value": "≈ 1,71 s"
          },
          {
            "label": "Elk geluid",
            "value": "≈ 0,43 s"
          }
        ],
        "flows": [
          "cyclus"
        ]
      },
      {
        "title": "De patterntekst is niet veranderd",
        "text": [
          "Kijk naar de drumregel: nog steeds <code>s(\"bd hh sd hh\")</code>. Een pattern zegt alleen hoe je een cyclus verdeelt. Hoe lang de cyclus duurt, is het werk van de klok.",
          "Het tempo is <b>globaal</b>: één klok voor alles wat speelt, dus elk pattern in de set versnelt mee."
        ],
        "takeaway": "setcpm(BPM / 4) zet het tempo voor muziek met 4 beats per cyclus. Patterns blijven zoals je ze schreef.",
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Patterntekst",
            "value": "onveranderd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een vriend schrijft setcpm(60) boven s(\"bd sd\"). Hoe lang is één cyclus, en hoe lang krijgt elk geluid?",
        "options": [
          "De cyclus is 1 s, elk geluid 0,5 s",
          "De cyclus is 2 s, elk geluid 1 s",
          "De cyclus is 60 s, elk geluid 30 s",
          "De cyclus is 1 s, elk geluid 1 s"
        ],
        "why": "Cycluslengte = 60 ÷ cpm = 60 ÷ 60 = 1 s. Twee geluiden delen die gelijk: elk 0,5 s."
      },
      {
        "q": "Mara's volgende track heeft 4 beats per cyclus en moet op 100 BPM lopen. Welke regel heeft ze nodig?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm telt cycli, geen beats. 100 beats ÷ 4 beats per cyclus = 25 cycli per minuut. setcpm(100) zou vier keer te snel zijn."
      }
    ]
  }
});
