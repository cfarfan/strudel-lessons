// Deutsch: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Mehr Sounds heißt schneller, nicht länger",
    "summary": "Mara fügt ihrer Drum-Zeile vier Sounds hinzu und erwartet einen längeren Loop. Der Loop bleibt 2 Sekunden lang: Stattdessen werden die Sounds kürzer.",
    "nodes": {
      "clock": { "label": "Zyklus-Uhr", "sub": "tickt alle 2 s" },
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "out": { "label": "Lautsprecher", "sub": "hörbar", "tag": "Audio" },
      "a1": { "label": "bd", "sub": "0,5 s" },
      "a2": { "label": "hh", "sub": "0,5 s" },
      "a3": { "label": "sd", "sub": "0,5 s" },
      "a4": { "label": "hh", "sub": "0,5 s" },
      "b1": { "label": "bd", "sub": "0,25 s" },
      "b2": { "label": "hh", "sub": "0,25 s" },
      "b3": { "label": "sd", "sub": "0,25 s" },
      "b4": { "label": "hh", "sub": "0,25 s" },
      "b5": { "label": "bd", "sub": "0,25 s" },
      "b6": { "label": "hh", "sub": "0,25 s" },
      "b7": { "label": "sd", "sub": "0,25 s" },
      "r7": { "label": "~", "sub": "still" },
      "b8": { "label": "hh", "sub": "0,25 s" },
      "rule": { "label": "Slot-Länge = 2 s ÷ Zahl der Elemente", "sub": "4 Elemente: 0,5 s · 8 Elemente: 0,25 s · 16 Elemente: 0,125 s" }
    },
    "edges": { "c-p": "jeden Zyklus" },
    "groups": { "cyc": "ein Zyklus = 2 s" },
    "steps": [
      {
        "title": "Vier Sounds teilen sich 2 Sekunden",
        "text": [
          "Maras Drum-Zeile ist <code>s(\"bd hh sd hh\")</code>. Strudel spielt alles in den Anführungszeichen einmal pro <b>Zyklus</b>, und ein Zyklus dauert 2 Sekunden.",
          "Vier Sounds teilen sich diese 2 s gleichmäßig, also bekommt jeder einen Slot von 0,5 s."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Sounds", "value": "4" },
          { "label": "Jeder Slot", "value": "0,5 s" }
        ],
        "flows": [ "bd", "hh", "sd", null ]
      },
      {
        "title": "Mara will einen längeren Loop",
        "text": [
          "Sie tippt vier weitere Sounds in die Anführungszeichen. In den meisten Musikprogrammen käme so ein zweiter Takt dazu, also erwartet sie einen Loop von 4 Sekunden.",
          "Das ist die <b>Falle des längeren Loops</b>. So funktioniert Strudel nicht."
        ],
        "subs": { "pat": "\"bd hh sd hh bd hh sd hh\"" },
        "metrics": [
          { "label": "Sounds", "value": "8" },
          { "label": "Mara erwartet", "value": "4-s-Loop" }
        ],
        "callout": "Jetzt 8 Sounds. Ein 4-s-Loop?"
      },
      {
        "title": "Der Zyklus bleibt 2 s, die Slots schrumpfen",
        "text": [
          "Die Uhr hat sich nicht geändert, also dauert der Zyklus weiter 2 Sekunden. Alle 8 Sounds werden hinein<b>gepresst</b>, und jeder Slot schrumpft von 0,5 s auf 0,25 s.",
          "Der Loop ist genau so lang wie vorher. Er klingt nur doppelt so schnell."
        ],
        "takeaway": "Der Zyklus steht fest. Was du auch tippst, es wird so geteilt, dass es hineinpasst.",
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Sounds", "value": "8" },
          { "label": "Jeder Slot", "value": "0,25 s" }
        ],
        "flows": [ "bd", "hh", "sd", null, null, null, null, null ]
      },
      {
        "title": "Eine Pause behält ihren Slot",
        "text": [
          "Mara ersetzt den siebten Sound durch <code>~</code>. Dieses Zeichen ist eine <b>Pause</b>: ein Slot Stille. Er braucht trotzdem seine 0,25 s.",
          "Die anderen sieben Sounds bleiben genau, wo sie waren. Nichts rutscht nach vorn, um die Lücke zu füllen."
        ],
        "subs": { "pat": "\"bd hh sd hh bd hh ~ hh\"" },
        "metrics": [
          { "label": "Slots", "value": "8" },
          { "label": "Sounds", "value": "7" },
          { "label": "Still", "value": "0,25 s" }
        ],
        "flows": [ "bd", "hh", "sd", null, null, null, null ]
      },
      {
        "title": "Elemente zählen, Zyklus teilen",
        "text": [
          "Die Regel ist eine einzige Division. Die <b>Slot-Länge</b> ist der Zyklus, 2 s, geteilt durch die Zahl der Elemente in den Anführungszeichen: 4 Elemente bekommen je 0,5 s, 8 je 0,25 s, 16 je 0,125 s.",
          "Für einen Loop, der länger als ein Zyklus ist, brauchst du andere Zeichen. Sie kommen im nächsten Schritt des Kurses."
        ],
        "takeaway": "Mehr Elemente in den Anführungszeichen heißt schnellere Sounds. Der Loop bleibt einen Zyklus lang.",
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Slots", "value": "8" },
          { "label": "Jeder Slot", "value": "0,25 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt s(\"bd sd hh\") im Standardtempo (ein Zyklus = 2 s). Wie lang ist der Slot jedes Sounds, und wie lang ist der Loop?",
        "options": [
          "Je etwa 0,67 s, und der Loop dauert 2 s",
          "Je 0,5 s, und der Loop dauert 1,5 s",
          "Je 0,5 s, danach 0,5 s Stille",
          "Je 2 s, und der Loop dauert 6 s"
        ],
        "why": "Der Zyklus bleibt 2 s und wird durch die Zahl der Elemente geteilt: 2 s ÷ 3 ≈ 0,67 s pro Slot."
      },
      {
        "q": "Sie ändert s(\"bd sd\") zu s(\"bd ~ sd ~\"). Wann beginnt die Snare (sd) jetzt?",
        "options": [
          "1 s nach Beginn des Zyklus, im selben Moment wie vorher",
          "0,5 s nach Beginn, weil es mehr Elemente gibt",
          "1,5 s nach Beginn, weil die Pausen sie nach hinten schieben",
          "Sie spielt nicht mehr, weil eine Pause den Sound daneben stumm macht"
        ],
        "why": "Bei 2 Elementen beginnt sd im zweiten Slot von je 1 s. Bei 4 Elementen im dritten Slot von je 0,5 s. Beides ist nach 1 s: Pausen belegen nur ihre eigenen Slots."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Tempo heißt Zyklen pro Minute",
    "summary": "Mara will ihr Set mit 140 BPM spielen. Eine Zeile, setcpm(140/4), macht jeden Zyklus kürzer, und ihr Pattern-Text bleibt, wie er war.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "will 140 BPM" },
      "clock": { "label": "Zyklus-Uhr", "sub": "30 Zyklen pro Minute" },
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "a1": { "label": "bd", "sub": "0,5 s" },
      "a2": { "label": "hh", "sub": "0,5 s" },
      "a3": { "label": "sd", "sub": "0,5 s" },
      "a4": { "label": "hh", "sub": "0,5 s" },
      "b1": { "label": "bd", "sub": "0,43 s" },
      "b2": { "label": "hh", "sub": "0,43 s" },
      "b3": { "label": "sd", "sub": "0,43 s" },
      "b4": { "label": "hh", "sub": "0,43 s" },
      "bpm": { "label": "Schläge pro Minute", "sub": "30 Zyklen × 4 Schläge = 120 BPM" }
    },
    "edges": { "m-c": "setcpm(140/4)", "c-p": "jeden Zyklus" },
    "groups": { "g30": "ein Zyklus = 2 s", "g35": "ein Zyklus ≈ 1,71 s" },
    "steps": [
      {
        "title": "Der Standard: 30 Zyklen pro Minute",
        "text": [
          "Strudel zählt sein Tempo in <b>Zyklen pro Minute</b>, kurz cpm. Der Standard ist 30.",
          "Eine Minute hat 60 Sekunden, also dauert jeder Zyklus 60 ÷ 30 = 2 s. Maras vier Drum-Sounds bekommen je 0,5 s."
        ],
        "metrics": [
          { "label": "Tempo", "value": "30 cpm" },
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Jeder Sound", "value": "0,5 s" }
        ],
        "flows": [ "Zyklus" ]
      },
      {
        "title": "In Schlägen sind das 120 BPM",
        "text": [
          "Musiker zählen meist in <b>BPM</b>, Schlägen pro Minute. Mara hört ihre vier Sounds als vier Schläge, also ist ein Zyklus ein Takt mit vier Schlägen.",
          "30 Zyklen × 4 Schläge = 120 BPM."
        ],
        "metrics": [
          { "label": "Tempo", "value": "30 cpm" },
          { "label": "Schläge pro Zyklus", "value": "4" },
          { "label": "BPM", "value": "120" }
        ]
      },
      {
        "title": "Mara will 140 BPM",
        "text": [
          "Ihr Set soll mit 140 BPM laufen. Sie fügt ganz oben eine Zeile ein: <code>setcpm(140/4)</code>. <b>setcpm</b> setzt die Zyklen pro Minute.",
          "Die Division überlässt sie Strudel: 140 Schläge ÷ 4 Schläge pro Zyklus = 35 Zyklen pro Minute."
        ],
        "subs": { "clock": "35 Zyklen pro Minute" },
        "metrics": [
          { "label": "Tempo", "value": "35 cpm" },
          { "label": "Schläge pro Zyklus", "value": "4" },
          { "label": "BPM", "value": "140" }
        ],
        "flows": [ "35 cpm" ]
      },
      {
        "title": "Jeder Zyklus schrumpft auf 1,71 s",
        "text": [
          "Mehr Zyklen pro Minute heißt eine kürzere <b>Zykluslänge</b>: 60 ÷ 35 ≈ 1,71 s statt 2 s.",
          "Die vier Sounds teilen sich den Zyklus weiter gleichmäßig, also bekommt jeder jetzt etwa 0,43 s."
        ],
        "takeaway": "Zykluslänge in Sekunden = 60 ÷ cpm.",
        "subs": { "bpm": "35 Zyklen × 4 Schläge = 140 BPM" },
        "metrics": [
          { "label": "Tempo", "value": "35 cpm" },
          { "label": "Ein Zyklus", "value": "≈ 1,71 s" },
          { "label": "Jeder Sound", "value": "≈ 0,43 s" }
        ],
        "flows": [ "Zyklus" ]
      },
      {
        "title": "Der Pattern-Text hat sich nicht geändert",
        "text": [
          "Schau auf die Drum-Zeile: immer noch <code>s(\"bd hh sd hh\")</code>. Ein Pattern sagt nur, wie ein Zyklus geteilt wird. Wie lange der Zyklus dauert, ist Sache der Uhr.",
          "Das Tempo ist <b>global</b>: eine Uhr für alles, was spielt. Jedes Pattern im Set wird also gemeinsam schneller."
        ],
        "takeaway": "setcpm(BPM / 4) setzt das Tempo für Musik mit 4 Schlägen pro Zyklus. Patterns bleiben, wie sie sind.",
        "metrics": [
          { "label": "Tempo", "value": "35 cpm" },
          { "label": "Pattern-Text", "value": "unverändert" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Freund schreibt setcpm(60) über s(\"bd sd\"). Wie lang ist ein Zyklus, und wie lange bekommt jeder Sound?",
        "options": [
          "Der Zyklus dauert 1 s, jeder Sound 0,5 s",
          "Der Zyklus dauert 2 s, jeder Sound 1 s",
          "Der Zyklus dauert 60 s, jeder Sound 30 s",
          "Der Zyklus dauert 1 s, jeder Sound 1 s"
        ],
        "why": "Zykluslänge = 60 ÷ cpm = 60 ÷ 60 = 1 s. Zwei Sounds teilen sie sich gleichmäßig: je 0,5 s."
      },
      {
        "q": "Maras nächster Track hat 4 Schläge pro Zyklus und soll mit 100 BPM laufen. Welche Zeile braucht sie?",
        "options": [ "setcpm(100/4)", "setcpm(100)", "setcpm(100*4)", "setcpm(4)" ],
        "why": "setcpm zählt Zyklen, nicht Schläge. 100 Schläge ÷ 4 Schläge pro Zyklus = 25 Zyklen pro Minute. setcpm(100) wäre viermal zu schnell."
      }
    ]
  }
});
