// Deutsch: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Buchstaben und Zahlen benennen dieselben Tasten",
    "summary": "Mara braucht eine Basslinie. Also lernt sie die zwei Arten, in Strudel eine Klaviertaste zu benennen: ein Buchstabe mit Oktave oder eine Zahl, bei der +1 die nächste Taste ist und +12 eine Oktave höher.",
    "nodes": {
      "editor": { "label": "Code-Editor", "sub": "note(\"c3 eb3 g3\")", "tag": "REPL" },
      "n1": { "label": "c3", "sub": "0,67 s" },
      "n2": { "label": "eb3", "sub": "0,67 s" },
      "n3": { "label": "g3", "sub": "0,67 s" },
      "out": { "label": "Lautsprecher", "sub": "drei Tonhöhen", "tag": "Audio" },
      "a3": { "label": "a3", "sub": "57 · 220 Hz" },
      "a4": { "label": "a4", "sub": "69 · 440 Hz" },
      "a5": { "label": "a5", "sub": "81 · 880 Hz" },
      "b1": { "label": "c2", "sub": "36" },
      "b2": { "label": "c3", "sub": "48" },
      "b3": { "label": "eb2", "sub": "39" },
      "b4": { "label": "g2", "sub": "43" },
      "rule": { "label": "Eine Note lesen", "sub": "Buchstabe, dann b (tiefer) oder # (höher), dann die Oktave" }
    },
    "edges": { "a-a": "+12", "a-b": "+12" },
    "groups": { "cyc": "ein Zyklus = 2 s" },
    "steps": [
      {
        "title": "Eine Basslinie braucht Tonhöhe",
        "text": [
          "Maras Drums laufen. Jetzt will sie eine Basslinie, und bei einem Drum-Namen wie <code>bd</code> gibt es keine Tonhöhe zu wählen.",
          "<code>note(\"c3 eb3 g3\")</code> spielt drei <b>Noten</b>: Jede ist eine Taste des Klaviers. Drei Noten teilen sich den Zyklus von 2 s, also dauert jede etwa 0,67 s."
        ],
        "metrics": [
          { "label": "Noten pro Zyklus", "value": "3" },
          { "label": "Jede Note", "value": "0,67 s" }
        ],
        "flows": [ "c3 eb3 g3", "Tonhöhe" ]
      },
      {
        "title": "Ein Buchstabe, dann eine Oktave",
        "text": [
          "Ein Notenname ist ein Buchstabe von a bis g, dann eine Zahl: die <b>Oktave</b>, die sagt, wie hoch auf dem Klavier. <code>c3</code> ist das c in Oktave 3.",
          "Ein <code>b</code> nach dem Buchstaben heißt eine Taste tiefer: <code>eb3</code> ist ein es. Ein <code>#</code> heißt eine Taste höher."
        ],
        "subs": { "n1": "c", "n2": "es", "n3": "g" },
        "metrics": [
          { "label": "Oktave", "value": "3" },
          { "label": "eb", "value": "es" }
        ]
      },
      {
        "title": "Jede Taste hat auch eine Nummer",
        "text": [
          "Dieselben Tasten haben Nummern, die <b>MIDI-Nummern</b>: c3 ist 48, eb3 ist 51, g3 ist 55. <code>note(\"48 51 55\")</code> spielt genau dieselben drei Noten.",
          "Plus 1 geht zur nächsten Klaviertaste, schwarze Tasten eingeschlossen. Von c3 bis eb3 sind es 3 Tasten: 48 + 3 = 51."
        ],
        "takeaway": "Buchstaben oder Zahlen: zwei Namen für dieselben Tasten.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "Zahl + 1 = die nächste Klaviertaste, schwarze Tasten eingeschlossen"
        },
        "metrics": [
          { "label": "c3", "value": "48" },
          { "label": "eb3", "value": "48 + 3 = 51" },
          { "label": "g3", "value": "48 + 7 = 55" }
        ],
        "flows": [ "48 51 55" ]
      },
      {
        "title": "+12 ist eine Oktave: doppelte Frequenz",
        "text": [
          "Zähl 12 dazu, und du landest auf demselben Buchstaben, eine Oktave höher. Die Note a3 hat die Nummer 57, a4 die 69, a5 die 81.",
          "Jede Note ist eine Schwingung mit einer <b>Frequenz</b>, gezählt in Hz (Schwingungen pro Sekunde). Eine Oktave höher verdoppelt sie: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": { "rule": "+12 = eine Oktave höher = doppelte Frequenz" },
        "metrics": [
          { "label": "a3", "value": "220 Hz" },
          { "label": "a4", "value": "440 Hz" },
          { "label": "a5", "value": "880 Hz" }
        ]
      },
      {
        "title": "Keine Oktave geschrieben heißt Oktave 3",
        "text": [
          "Mara wird bequem und tippt <code>note(\"c eb g\")</code>, ohne Oktaven. Es klingt wie vorher.",
          "Ein Buchstabe allein bekommt die <b>Standard-Oktave</b>, und das ist 3. Also ist <code>c</code> gleich c3, Nummer 48. Sie schreibt die Oktave nur, wenn sie eine andere will."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "keine Oktave geschrieben = Oktave 3"
        },
        "flows": [ "c eb g" ]
      },
      {
        "title": "Maras Basslinie",
        "text": [
          "Ein Bass liegt tief, also schreibt Mara <code>note(\"c2 c3 eb2 g2\")</code>. Vier Noten, je 0,5 s.",
          "Die ersten zwei sind derselbe Buchstabe im Abstand einer Oktave: c2 ist 36 und c3 ist 48, ein Sprung von 12. Dieser <b>Oktavsprung</b> lässt die Linie federn."
        ],
        "takeaway": "Buchstabe + Oktave oder eine Zahl. +1 ist die nächste Taste, +12 ist eine Oktave höher.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "eine tiefe Basslinie",
          "rule": "c2 = 36, c3 = 48: gleicher Buchstabe, 12 Tasten Abstand"
        },
        "metrics": [
          { "label": "Noten pro Zyklus", "value": "4" },
          { "label": "Jede Note", "value": "0,5 s" }
        ],
        "flows": [ "c2 c3 eb2 g2", "Bass" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Freund schickt Mara die Zeile note(\"60 64 67\"). Welche Buchstaben spielen dieselben drei Noten?",
        "options": [ "c4 e4 g4", "c3 e3 g3", "c5 e5 g5", "c4 eb4 g4" ],
        "why": "c3 ist 48, und +12 ist eine Oktave höher, also ist 60 gleich c4. Dann liegt 64 genau 4 Tasten über c4 (e4) und 67 genau 7 Tasten darüber (g4)."
      },
      {
        "q": "Die Note a3 schwingt mit 220 Hz. Welche Frequenz hat a2, eine Oktave tiefer?",
        "options": [ "110 Hz", "208 Hz", "219 Hz", "440 Hz" ],
        "why": "Eine Oktave höher verdoppelt die Frequenz, also halbiert eine Oktave tiefer sie: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ dehnt eine Note, ! wiederholt sie",
    "summary": "Mara will ein langes c vor einem kurzen es. Drei Zeichen, die sich ähnlich sehen, @, ! und *, geben ihr drei verschiedene Rhythmen aus denselben zwei Noten.",
    "nodes": {
      "p0": { "label": "\"c eb\"", "sub": "gleiche Anteile", "tag": "Pattern" },
      "z1": { "label": "c", "sub": "1 s" },
      "z2": { "label": "eb", "sub": "1 s" },
      "pa": { "label": "\"c@3 eb\"", "sub": "@ dehnt", "tag": "Pattern" },
      "a1": { "label": "c", "sub": "1,5 s" },
      "a2": { "label": "eb", "sub": "0,5 s" },
      "pb": { "label": "\"c!3 eb\"", "sub": "! wiederholt", "tag": "Pattern" },
      "b1": { "label": "c", "sub": "0,5 s" },
      "b2": { "label": "c", "sub": "0,5 s" },
      "b3": { "label": "c", "sub": "0,5 s" },
      "b4": { "label": "eb", "sub": "0,5 s" },
      "pc": { "label": "\"c*3 eb\"", "sub": "* macht schneller", "tag": "Pattern" },
      "c1": { "label": "c", "sub": "0,33 s" },
      "c2": { "label": "c", "sub": "0,33 s" },
      "c3": { "label": "c", "sub": "0,33 s" },
      "c4": { "label": "eb", "sub": "1 s" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Zwei Noten, je eine Sekunde",
        "text": [
          "Mara probiert eine Figur aus zwei Noten: <code>note(\"c eb\")</code>. Noten in einer Reihe bekommen einen <b>gleichen Anteil</b> am Zyklus von 2 s, also dauert c 1 s und eb 1 s.",
          "Sie will etwas anderes: ein langes c, dann ein kurzes eb ganz am Ende."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "c", "value": "1 s" },
          { "label": "eb", "value": "1 s" }
        ],
        "flows": [ "c eb" ]
      },
      {
        "title": "@ dehnt: eine lange Note",
        "text": [
          "<code>c@3</code> gibt c ein <b>Gewicht</b> von 3: Es braucht 3-mal so viel Platz wie eine einfache Note. Der Zyklus hat jetzt 3 + 1 = 4 Teile von 0,5 s.",
          "c bekommt 3 davon und klingt einmal, 1,5 s lang. eb bekommt die letzten 0,5 s."
        ],
        "takeaway": "@ macht eine Note länger. Sie wird trotzdem nur einmal angeschlagen.",
        "metrics": [
          { "label": "Teile", "value": "3 + 1 = 4" },
          { "label": "c", "value": "3 × 0,5 = 1,5 s" },
          { "label": "eb", "value": "0,5 s" }
        ],
        "flows": [ "c@3" ]
      },
      {
        "title": "! wiederholt: dieselbe Note noch einmal",
        "text": [
          "Ändere ein Zeichen: <code>c!3</code>. Das <b>!</b> schreibt die Note 3-mal, also ist <code>\"c!3 eb\"</code> dasselbe wie <code>\"c c c eb\"</code>.",
          "Der Zyklus hat dieselben 4 Teile von 0,5 s, aber jetzt wird c dreimal angeschlagen statt gehalten."
        ],
        "metrics": [
          { "label": "Gehörte Noten", "value": "4" },
          { "label": "Jede", "value": "0,5 s" }
        ],
        "flows": [ "c c c" ]
      },
      {
        "title": "* macht im Slot schneller",
        "text": [
          "<code>*</code> kennst du schon. In <code>\"c*3 eb\"</code> gibt es nur zwei Slots von 1 s, und c spielt 3-mal <b>in seinem eigenen Slot</b>: 1 / 3 = je 0,33 s.",
          "Die drei c sind also schnell, und eb behält eine ganze Sekunde."
        ],
        "metrics": [
          { "label": "Slots", "value": "2 × 1 s" },
          { "label": "Jedes c", "value": "0,33 s" },
          { "label": "eb", "value": "1 s" }
        ],
        "flows": [ "c*3" ]
      },
      {
        "title": "Ein Zeichen, drei Rhythmen",
        "text": [
          "Lies die drei Reihen von oben nach unten. Die Noten sind dieselben, c und eb, und nur ein Zeichen hat sich geändert.",
          "<code>@</code> und <code>!</code> nehmen den Nachbarn Platz weg. <code>*</code> tut das nie: Es füllt nur seinen eigenen Slot schneller. Mara behält das <b>lange c</b> der obersten Reihe."
        ],
        "takeaway": "@ dehnt eine Note. ! wiederholt sie in neuen Slots. * wiederholt sie in ihrem Slot.",
        "metrics": [
          { "label": "c@3", "value": "1 langes c" },
          { "label": "c!3", "value": "3 c von 0,5 s" },
          { "label": "c*3", "value": "3 c von 0,33 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara schreibt note(\"g@2 c eb\"). Wie lange klingt g in einem Zyklus von 2 s?",
        "options": [ "1 s", "0,67 s", "0,5 s", "2 s" ],
        "why": "Die Gewichte ergeben 2 + 1 + 1 = 4 Teile von 0,5 s. g hat Gewicht 2, also dauert es 2 × 0,5 = 1 s."
      },
      {
        "q": "Was spielt s(\"hh!4 sd\") in einem Zyklus von 2 s?",
        "options": [
          "Fünf Schläge von je 0,4 s: vier Hi-Hats, dann eine Snare",
          "Vier schnelle Hi-Hats in der ersten Sekunde, dann eine Snare für 1 s",
          "Eine Hi-Hat, die 1,6 s dauert, dann eine Snare für 0,4 s"
        ],
        "why": "! wiederholt den Sound in neuen Slots: hh hh hh hh sd sind fünf gleiche Slots, und 2 s / 5 = 0,4 s. Vier schnelle in der halben Zeit wären hh*4."
      }
    ]
  }
});
