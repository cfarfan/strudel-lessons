// Deutsch: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Ein Signal ist ein Regler, der sich selbst dreht",
    "summary": "Maras acht Hi-Hats schlagen alle gleich laut. Ein Wort, saw, dreht den Lautstärkeregler für sie: Jeder Schlag liest den Regler in dem Moment ab, in dem er beginnt.",
    "nodes": {
      "pat": { "label": "Hi-Hats", "sub": "s(\"hh*8\").gain(.5)", "tag": "Pattern" },
      "sig": { "label": "Signal", "sub": "saw: 0 → 1 alle 2 s", "tag": "Signal" },
      "out": { "label": "Lautsprecher", "sub": "8 gleiche Schläge", "tag": "Audio" },
      "h0": { "label": "hh", "sub": "gain 0,5", "tag": "0 s" },
      "h1": { "label": "hh", "sub": "gain 0,5", "tag": "0,25 s" },
      "h2": { "label": "hh", "sub": "gain 0,5", "tag": "0,5 s" },
      "h3": { "label": "hh", "sub": "gain 0,5", "tag": "0,75 s" },
      "h4": { "label": "hh", "sub": "gain 0,5", "tag": "1 s" },
      "h5": { "label": "hh", "sub": "gain 0,5", "tag": "1,25 s" },
      "h6": { "label": "hh", "sub": "gain 0,5", "tag": "1,5 s" },
      "h7": { "label": "hh", "sub": "gain 0,5", "tag": "1,75 s" }
    },
    "edges": {},
    "groups": { "cyc": "ein Zyklus = 2 s · jeder Schlag mit seiner Startzeit" },
    "steps": [
      {
        "title": "Acht Schläge, alle gleich",
        "text": [
          "Maras Hi-Hats spielen 8-mal pro Zyklus, eine alle 0,25 s. Mit <code>.gain(.5)</code> hat jeder Schlag dieselbe Lautstärke. Das klingt wie eine Maschine.",
          "Sie will, dass sie von leise zu laut wachsen. 8 Zahlen zu tippen, würde gehen, aber es gibt einen kürzeren Weg: einen <b>bewegten Wert</b>."
        ],
        "metrics": [
          { "label": "Schläge pro Zyklus", "value": "8" },
          { "label": "gain", "value": "jedes Mal 0,5" }
        ],
        "flows": [ "hh" ]
      },
      {
        "title": "saw: eine Rampe von 0 bis 1",
        "text": [
          "Strudel hat fertige bewegte Werte, die <b>Signale</b>. Eins davon ist <code>saw</code>: Es steigt während eines Zyklus gleichmäßig von 0 auf 1, fällt zurück auf 0 und steigt wieder.",
          "Denk an einen Lautstärkeregler, den eine unsichtbare Hand dreht, in gleichmäßigem Tempo, alle 2 s. Es hat keine Anführungszeichen: Es ist ein Name, keine Mini-Notation."
        ],
        "metrics": [
          { "label": "Bei 0 s", "value": "0" },
          { "label": "Bei 1 s", "value": "0,5" },
          { "label": "Kurz vor 2 s", "value": "fast 1" }
        ]
      },
      {
        "title": "Jeder Schlag liest den Regler ab, wenn er beginnt",
        "text": [
          "Mara schreibt <code>.gain(saw)</code>. Ein Signal macht selbst keinen Klang und keine Schläge. Jede Hi-Hat <b>liest</b> es einmal ab, in dem Moment, in dem der Schlag beginnt.",
          "Der erste Schlag beginnt bei 0 s und liest 0. Der fünfte beginnt bei 1 s, auf halber Höhe der Rampe: 0,5. Der letzte beginnt bei 1,75 s: 0,875."
        ],
        "takeaway": "Ein Signal hat keine Ereignisse. Jedes Ereignis liest es zu seiner eigenen Startzeit ab.",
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
          { "label": "Schlag 1", "value": "0" },
          { "label": "Schlag 5", "value": "0,5" },
          { "label": "Schlag 8", "value": "0,875" }
        ]
      },
      {
        "title": "Von leise zu laut, jeden Zyklus",
        "text": [
          "Die Hi-Hats schwellen jetzt an: Jeder Schlag ist 0,125 lauter als der davor, und nach 2 s beginnt die Rampe von vorn. Der erste Schlag, mit gain 0, ist stumm.",
          "Kein Schlag erreicht 1, weil kein Schlag ganz am Ende der Rampe beginnt. Dieses Anschwellen ist ein <b>Crescendo</b>, geschrieben mit einem Wort."
        ],
        "subs": { "out": "leise bis laut" },
        "metrics": [
          { "label": "Schritt zwischen Schlägen", "value": "1 / 8 = 0,125" },
          { "label": "Lautester Schlag", "value": "0,875" }
        ],
        "flows": [ "leise", "laut" ]
      },
      {
        "title": "Andere Signale, andere Bewegungen",
        "text": [
          "Tausch ein Wort, und der Regler bewegt sich anders. <code>sine</code> gleitet auf und ab: Seine 8 Werte beginnen bei 0,5, erreichen beim dritten Schlag die Spitze 1 und berühren beim siebten die 0.",
          "<code>tri</code> geht in geraden Linien auf und ab, <code>square</code> springt zwischen 0 und 1, und <code>perlin</code> wandert zufällig, aber weich. Jedes ist eine andere <b>Form</b> der Bewegung."
        ],
        "takeaway": "Wo eine Zahl stehen kann, kann auch ein Signal stehen: Die Zahl bewegt sich dann mit der Zeit.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: auf, ab, auf",
          "out": "eine sanfte Welle",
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
          { "label": "sine bei Schlag 1", "value": "0,5" },
          { "label": "bei Schlag 3", "value": "1" },
          { "label": "bei Schlag 7", "value": "0" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Welche gain-Werte bekommen die vier Schläge von s(\"hh*4\").gain(saw)?",
        "options": [ "0; 0,25; 0,5; 0,75", "0,25; 0,5; 0,75; 1", "0; 0,33; 0,67; 1", "0,5; 0,5; 0,5; 0,5" ],
        "why": "Jeder Schlag liest die Rampe an seinem eigenen Start ab: bei 0, 1/4, 2/4 und 3/4 des Zyklus. Kein Schlag beginnt am Ende, also liest keiner 1."
      },
      {
        "q": "sine ist 0,5 am Anfang des Zyklus, 1 nach einem Viertel, 0,5 bei der Hälfte und 0 bei drei Vierteln. Welcher Schlag ist in s(\"hh*4\").gain(sine) stumm?",
        "options": [ "Der vierte", "Der erste", "Der dritte", "Keiner" ],
        "why": "Die vier Schläge beginnen bei 0, 1/4, 1/2 und 3/4 des Zyklus und lesen 0,5; 1; 0,5 und 0. gain 0 ist Stille, also ist der vierte Schlag nicht zu hören."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range bestimmt, wie weit, slow, wie lange",
    "summary": "Mara legt einen Sinus auf ihren Bassfilter und hört nichts. Zwei kleine Funktionen richten das Signal aus: range gibt ihm brauchbare Zahlen, slow dehnt einen Sweep auf 8 Sekunden.",
    "nodes": {
      "sig": { "label": "sine", "sub": "0 bis 1 in 2 s", "tag": "Signal" },
      "range": { "label": ".range(400, 2000)", "sub": "0 → 400, 1 → 2000", "tag": "Funktion" },
      "slow": { "label": ".slow(4)", "sub": "4× langsamer", "tag": "Funktion" },
      "lpf": { "label": "Bassfilter", "sub": "Cutoff: 0 bis 1 Hz", "tag": "Effekt" },
      "out": { "label": "Lautsprecher", "sub": "Stille", "tag": "Audio" },
      "q0": { "label": "Start", "sub": "0 s · 1200 Hz" },
      "q1": { "label": "1/4", "sub": "0,5 s · 2000 Hz" },
      "q2": { "label": "1/2", "sub": "1 s · 1200 Hz" },
      "q3": { "label": "3/4", "sub": "1,5 s · 400 Hz" }
    },
    "edges": {},
    "groups": { "sweep": "ein Sweep des Sinus, zu vier Zeitpunkten abgelesen" },
    "steps": [
      {
        "title": "Die Falle: ein Sinus direkt in den Filter",
        "text": [
          "Mara will, dass sich ihr Bassfilter von selbst öffnet und schließt, also schreibt sie <code>.lpf(sine)</code>. Der Bass verstummt.",
          "Ein Signal bewegt sich zwischen 0 und 1. Als Cutoff heißt das 0 bis 1 Hz, und fast nichts liegt so tief. Der Regler dreht sich, aber im falschen <b>Bereich</b> von Zahlen."
        ],
        "metrics": [
          { "label": "Signal", "value": "0 bis 1" },
          { "label": "Cutoff", "value": "0 bis 1 Hz" },
          { "label": "Zu hören", "value": "nichts" }
        ],
        "flows": [ "0 … 1", "nichts" ]
      },
      {
        "title": "range: wie weit der Regler dreht",
        "text": [
          "<code>.range(400, 2000)</code> <b>skaliert</b> das Signal um: Aus 0 wird 400, und aus 1 wird 2000. Die Mitte, 0,5, landet auf halbem Weg: 400 + 0,5 × 1600 = 1200.",
          "Jetzt bewegt sich der Cutoff zwischen 400 Hz (dunkel) und 2000 Hz (hell), und der Bass ist zurück."
        ],
        "takeaway": "range(tief, hoch) macht aus 0–1 die Zahlen, die der Effekt braucht.",
        "subs": { "lpf": "400 bis 2000 Hz", "out": "dunkel ↔ hell" },
        "metrics": [
          { "label": "0", "value": "400 Hz" },
          { "label": "0,5", "value": "1200 Hz" },
          { "label": "1", "value": "2000 Hz" }
        ],
        "flows": [ "0,5", "1200 Hz", "Bass" ]
      },
      {
        "title": "Ein Sweep pro Zyklus ist zu schnell",
        "text": [
          "Ein Sinus geht pro Zyklus einmal ganz auf und ab. Jede der 4 Bassnoten liest ihn an ihrem eigenen Start ab: 1200, 2000, 1200, dann 400 Hz.",
          "Der ganze <b>Sweep</b>, hell und zurück zu dunkel, ist nach 2 s vorbei. Das klingt wie ein nervöses Wackeln, und Mara will einen langsamen Aufbau."
        ],
        "metrics": [
          { "label": "Ein Sweep", "value": "1 Zyklus = 2 s" },
          { "label": "Noten pro Sweep", "value": "4" }
        ]
      },
      {
        "title": "slow: wie lange ein Sweep dauert",
        "text": [
          "<code>.slow(4)</code> <b>dehnt</b> das Signal: Ein Sweep dauert jetzt 4 Zyklen, also 8 s. Es ist dieselbe Funktion, die jedes Pattern verlangsamt.",
          "Die Spitze von 2000 Hz kommt bei 2 s und der dunkelste Punkt bei 6 s. Über den ganzen Sweep lesen 16 Bassnoten je einmal den Regler ab, also bewegt sich der Filter in 16 kleinen Schritten."
        ],
        "subs": { "q0": "0 s · 1200 Hz", "q1": "2 s · 2000 Hz", "q2": "4 s · 1200 Hz", "q3": "6 s · 400 Hz" },
        "metrics": [
          { "label": "Ein Sweep", "value": "4 Zyklen = 8 s" },
          { "label": "Noten pro Sweep", "value": "4 × 4 = 16" }
        ],
        "flows": [ null, "langsam" ]
      },
      {
        "title": "Der Filter atmet von selbst",
        "text": [
          "Der Bass öffnet und schließt sich jetzt alle 8 s, ganz ohne Hände. Läuft das ein Set von 20 Minuten lang, sind das 150 Sweeps, die Mara nie spielen muss.",
          "Jedes Signal lässt sich so ausrichten: Wähl eine Form, bestimm mit <code>range</code>, wie weit, und mit <code>slow</code>, wie lange. Diese Bewegung ohne Hände heißt <b>Modulation</b>."
        ],
        "takeaway": "signal.range(tief, hoch).slow(zyklen): was sich bewegt, wie weit, wie lange.",
        "subs": { "out": "atmender Bass" },
        "metrics": [
          { "label": "Wie weit", "value": "400–2000 Hz" },
          { "label": "Wie lange", "value": "8 s" },
          { "label": "Sweeps in 20 min", "value": "150" }
        ],
        "flows": [ "0 … 1", null, "über 8 s", "Bass" ]
      }
    ],
    "quiz": [
      {
        "q": "Mara schreibt .gain(sine.range(.4, .8)) auf ihre Hi-Hats. Wie hoch ist gain in einem Moment, in dem der Sinus bei 0,5 steht?",
        "options": [ "0,6", "0,5", "0,4", "1,2" ],
        "why": "range bildet 0 auf die tiefe Zahl ab und 1 auf die hohe. Auf halbem Weg zwischen 0,4 und 0,8 liegt 0,4 + 0,5 × 0,4 = 0,6."
      },
      {
        "q": "Sie fügt .pan(sine.slow(8)) hinzu, damit die Hi-Hats zwischen den Lautsprechern wandern. Ein Zyklus dauert 2 s. Wie lange dauert ein ganzer Weg, hin und zurück?",
        "options": [ "16 s", "8 s", "4 s", "2 s" ],
        "why": "slow(8) dehnt eine Periode des Signals auf 8 Zyklen, und 8 × 2 s = 16 s. range ist hier nicht nötig: pan erwartet schon 0 bis 1."
      }
    ]
  }
});
