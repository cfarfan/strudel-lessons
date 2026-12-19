// Deutsch: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "Die Form der Welle ist die Farbe des Klangs",
    "summary": "Maras Bass spielt ganz ohne Sample. Ein Synth zeichnet live eine Welle, und die Wahl zwischen vier Wellenformen bringt den Bass von weich zu hell.",
    "nodes": {
      "pat": { "label": "Basslinie", "sub": "note(\"c2 c3 eb2 g2\")", "tag": "Pattern" },
      "osc": { "label": "Oszillator", "sub": "Dreieckwelle", "tag": "Synth" },
      "out": { "label": "Lautsprecher", "sub": "ein weicher Bass", "tag": "Audio" },
      "sine": { "label": "sine", "sub": "rein" },
      "tri": { "label": "triangle", "sub": "weich · Standard" },
      "sq": { "label": "square", "sub": "hohl" },
      "saw": { "label": "sawtooth", "sub": "am hellsten" }
    },
    "edges": {},
    "groups": { "shapes": "Wellenformen" },
    "steps": [
      {
        "title": "Eine Note ohne Sound spielt trotzdem",
        "text": [
          "Maras Basslinie ist <code>note(\"c2 c3 eb2 g2\")</code>. Sie hat nie einen Sound genannt, und doch spielt sie, mit einem weichen Ton.",
          "Hat eine Note keinen Sound, nutzt Strudel einen <b>Synth</b>: einen Klang, der live berechnet statt aus einer Aufnahme gelesen wird."
        ],
        "metrics": [
          { "label": "Sound genannt", "value": "keiner" },
          { "label": "Noten", "value": "4 × 0,5 s" }
        ],
        "flows": [ "c2", "weicher Ton" ]
      },
      {
        "title": "Ein Oszillator wiederholt eine kleine Welle",
        "text": [
          "Das Herz des Synths ist ein <b>Oszillator</b>. Er zeichnet eine kleine Welle immer wieder, und die Note sagt, wie oft: für c2 etwa 65-mal pro Sekunde (65 Hz).",
          "Es gibt keine Audiodatei, also nichts herunterzuladen und nichts, worauf du warten musst."
        ],
        "subs": { "osc": "65 Wellen pro Sekunde" },
        "metrics": [
          { "label": "c2", "value": "65 Hz" },
          { "label": "Dateien zum Laden", "value": "0" }
        ],
        "flows": [ "Welle" ]
      },
      {
        "title": "Runde Formen klingen weich",
        "text": [
          "Die Form dieser Welle ist die Farbe des Klangs. Ein <b>Sinus</b> (sine) ist perfekt rund: ein reiner Ton, wie ein Pfiff.",
          "Ein Dreieck (triangle) hat Ecken, die etwas Kante geben. Es ist immer noch weich, und es ist der Standard: die Welle, die Mara die ganze Zeit gehört hat."
        ],
        "subs": { "osc": "Dreieckwelle" },
        "metrics": [
          { "label": "sine", "value": "rein" },
          { "label": "triangle", "value": "weich" }
        ],
        "flows": [ "Standard" ]
      },
      {
        "title": "Scharfe Formen klingen hell",
        "text": [
          "Scharfe Sprünge in einer Welle fügen <b>Obertöne</b> hinzu: leisere, höhere Töne, die auf der Note liegen. Mehr Obertöne, hellerer Klang.",
          "Ein Rechteck (square) klingt hohl, wie ein altes Videospiel. Ein Sägezahn (sawtooth) hat die meisten Obertöne: Er ist der hellste der vier und schnarrt am stärksten."
        ],
        "takeaway": "Von weich bis hell: sine, triangle, square, sawtooth.",
        "metrics": [
          { "label": "square", "value": "hohl" },
          { "label": "sawtooth", "value": "am hellsten" }
        ],
        "flows": [ "hohl", "am hellsten" ]
      },
      {
        "title": "Alle vier anhören, eine pro Zyklus",
        "text": [
          "Die Form wählst du mit <code>.s()</code>, derselben Funktion, die Samples nennt. Mara lässt sie sich abwechseln: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Spitze Klammern geben eine Form pro Zyklus. Nach 4 Zyklen (8 s) hat sie also dieselbe Basslinie in allen vier <b>Wellenformen</b> gehört."
        ],
        "subs": { "osc": "alle 2 s eine neue Form", "out": "4 Farben in 8 s" },
        "metrics": [
          { "label": "Formen", "value": "4" },
          { "label": "Jede", "value": "2 s" },
          { "label": "Alle gehört in", "value": "8 s" }
        ],
        "flows": [ "Zyklus 1", "Zyklus 2", "Zyklus 3", "Zyklus 4" ]
      },
      {
        "title": "Mara nimmt den Sägezahn",
        "text": [
          "Ein Bass muss sich gegen die Drums durchsetzen, also behält Mara die hellste Form: <code>.s(\"sawtooth\")</code>.",
          "Jetzt schnarrt er fast zu sehr. Das ist in Ordnung: Eine helle Welle gibt den Effekten des nächsten Schritts etwas zum Formen. Der <b>Sägezahn-Bass</b> bleibt für den Rest ihres Sets."
        ],
        "takeaway": "Ein Synth braucht keine Datei. Seine Wellenform bestimmt, wie hell er klingt.",
        "subs": { "osc": "Sägezahnwelle", "out": "ein heller Bass" },
        "metrics": [
          { "label": "Bass-Sound", "value": "sawtooth" },
          { "label": "Dateien zum Laden", "value": "0" }
        ],
        "flows": [ "sawtooth", "c2", "heller Ton" ]
      }
    ],
    "quiz": [
      {
        "q": "Die Lead-Linie einer Freundin, note(\"c4 e4 g4\").s(\"sine\"), klingt zu schlicht. Sie will die hellste Version, die am stärksten schnarrt. Was sollte sie ändern?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          ".s(\"sine\") ganz entfernen",
          "Die Noten eine Oktave höher schreiben"
        ],
        "why": "Helligkeit kommt von Obertönen, und der Sägezahn hat die meisten. Ohne .s() bekommst du den Standard, das Dreieck, und das ist weich."
      },
      {
        "q": "Mara tippt note(\"g2 g3\") und sonst nichts. Was hört sie?",
        "options": [
          "Zwei Noten, gespielt von einem Synth mit Dreieckwelle",
          "Nichts, weil kein Sound genannt wurde",
          "Zwei Noten, gespielt von einem Klavier-Sample",
          "Zwei Noten, gespielt von einem Sägezahn, dem letzten Sound, den sie genutzt hat"
        ],
        "why": "Eine Note ohne Sound fällt auf den Standard-Synth zurück, eine Dreieckwelle. Jedes Pattern beginnt frisch: Es merkt sich kein früheres .s()."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Vier Zahlen formen die Lautstärke jeder Note",
    "summary": "Maras Sägezahn-Bass geht an und aus wie ein Lichtschalter. Eine Hüllkurve aus vier Zahlen, attack, decay, sustain und release, macht aus derselben Welle einen Pluck oder ein Pad.",
    "nodes": {
      "osc": { "label": "Sägezahn", "sub": "Bassnoten von 0,5 s", "tag": "Synth" },
      "env": { "label": "Hüllkurve", "sub": "Lautstärke über die Zeit", "tag": "Hüllkurve" },
      "out": { "label": "Lautsprecher", "sub": "an, dann aus", "tag": "Audio" },
      "a": { "label": "attack", "sub": "Anstieg" },
      "d": { "label": "decay", "sub": "Abfall" },
      "s": { "label": "sustain", "sub": "Halten" },
      "r": { "label": "release", "sub": "Ausklang" }
    },
    "edges": {},
    "groups": { "life": "solange die Note dauert: 0,5 s" },
    "steps": [
      {
        "title": "Jede Note ist ein flacher Block",
        "text": [
          "Maras Sägezahn-Bass spielt vier Noten von 0,5 s. Jede geht mit voller Lautstärke an und 0,5 s später wieder aus. Das klingt steif, wie ein Summer.",
          "Sie will, dass jede Note eine eigene <b>Form</b> hat: einen Anfang, eine Mitte und ein Ende."
        ],
        "metrics": [
          { "label": "Jede Note", "value": "0,5 s" },
          { "label": "Form", "value": "flach" }
        ],
        "flows": [ "an / aus" ]
      },
      {
        "title": "Eine Hüllkurve zeichnet Lautstärke über die Zeit",
        "text": [
          "Eine <b>Hüllkurve</b> dreht die Lautstärke während jeder einzelnen Note hoch und runter. Sie hat vier Phasen, immer in dieser Reihenfolge: attack, decay, sustain, release.",
          "Die Anfangsbuchstaben geben ihr den Namen: ADSR. Jede Phase ist eine Zahl."
        ],
        "subs": { "out": "geformte Noten" },
        "metrics": [
          { "label": "Phasen", "value": "4" },
          { "label": "Name", "value": "ADSR" }
        ],
        "flows": [ "flache Note", "geformte Note" ]
      },
      {
        "title": "Attack steigt, Decay fällt",
        "text": [
          "<code>.attack(.1)</code>: Die Note braucht 0,1 s, um von der Stille zur vollen Lautstärke zu steigen. Ein längerer <b>Attack</b> macht den Anfang weicher.",
          "<code>.decay(.1)</code>: Von dieser Spitze braucht sie 0,1 s, um auf einen Haltepegel zu fallen. Beide Zahlen sind Zeiten, in Sekunden."
        ],
        "subs": { "a": "0,1 s · bis voll", "d": "0,1 s · bis Haltepegel" },
        "metrics": [
          { "label": "attack", "value": "0,1 s" },
          { "label": "decay", "value": "0,1 s" },
          { "label": "Bisher verbraucht", "value": "0,2 von 0,5 s" }
        ]
      },
      {
        "title": "Sustain ist ein Pegel, keine Zeit",
        "text": [
          "<code>.sustain(.5)</code> ist der Sonderfall: Es ist der <b>Haltepegel</b>, von 0 (still) bis 1 (voll). Hier: halbe Lautstärke.",
          "Die Note bleibt auf diesem Pegel, bis sie endet. Attack und Decay haben 0,2 s der 0,5 s verbraucht, also hält sie die übrigen 0,3 s."
        ],
        "takeaway": "Drei Zeiten und ein Pegel: Nur sustain steht nicht in Sekunden.",
        "subs": { "s": "Pegel 0,5 · 0,3 s gehalten" },
        "metrics": [
          { "label": "sustain", "value": "Pegel 0,5" },
          { "label": "Gehalten", "value": "0,5 − 0,2 = 0,3 s" }
        ]
      },
      {
        "title": "Release klingt aus, nachdem die Note endet",
        "text": [
          "<code>.release(.2)</code>: Wenn die 0,5 s vorbei sind, braucht der Klang noch 0,2 s, um zur Stille auszuklingen. Dieser Ausklang ist der <b>Release</b>.",
          "Jede Note ist also 0,5 + 0,2 = 0,7 s lang zu hören, und ihr Ausklang überlappt den Anfang der nächsten."
        ],
        "subs": { "r": "0,2 s · Ausklang" },
        "metrics": [
          { "label": "release", "value": "0,2 s" },
          { "label": "Zu hören", "value": "0,5 + 0,2 = 0,7 s" }
        ],
        "flows": [ "Ausklang" ]
      },
      {
        "title": "Ein Pluck: kein Attack, kein Sustain",
        "text": [
          "Die vier Zahlen passen in einen Aufruf, in derselben Reihenfolge: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara probiert <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 beginnt mit voller Lautstärke, und Sustain 0 lässt den Decay ganz bis zur Stille fallen. Jede Note ist ein <b>Pluck</b> von 0,1 s, wie eine gezupfte Saite."
        ],
        "subs": {
          "a": "0 s · sofort",
          "d": "0,1 s · bis 0",
          "s": "Pegel 0 · still",
          "r": "nichts mehr zum Ausklingen",
          "out": "kurze Plucks"
        },
        "metrics": [
          { "label": "adsr", "value": "0 : .1 : 0 : .1" },
          { "label": "Klang dauert", "value": "0,1 s" }
        ],
        "flows": [ "Pluck" ]
      },
      {
        "title": "Ein Pad: langsamer Attack, langer Release",
        "text": [
          "Jetzt das Gegenteil: <code>.adsr(\".3:.1:.8:1\")</code>. Jede Note schwillt 0,3 s lang an und klingt nach ihrem Ende eine ganze Sekunde aus, sodass die Ausklänge ineinander verschwimmen. Diese weiche Fläche ist ein <b>Pad</b>.",
          "Derselbe Sägezahn, dieselben Noten. Nur die Hüllkurve hat sich geändert."
        ],
        "takeaway": "Attack, Decay und Release sind Zeiten. Sustain ist ein Pegel. Zusammen formen sie jede Note.",
        "subs": {
          "a": "0,3 s · anschwellen",
          "d": "0,1 s",
          "s": "Pegel 0,8 · 0,1 s gehalten",
          "r": "1 s · langer Ausklang",
          "out": "eine weiche Fläche"
        },
        "metrics": [
          { "label": "adsr", "value": ".3 : .1 : .8 : 1" },
          { "label": "Zu hören", "value": "0,5 + 1 = 1,5 s" }
        ],
        "flows": [ "Pad" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Akkord dauert 4 s und hat .adsr(\"1:.2:.6:2\"). Wie lange nach Beginn des Akkords ist der Klang ganz verschwunden?",
        "options": [ "6 s", "4 s", "3,8 s", "7,2 s" ],
        "why": "Attack, Decay und Sustain passieren alle, solange die Note dauert (4 s). Der Release kommt nach ihrem Ende dazu: 4 + 2 = 6 s."
      },
      {
        "q": "Mara will, dass jede Bassnote sofort einsetzt und schnell verklingt, lange bevor ihr Slot von 0,5 s vorbei ist. Welche Hüllkurve leistet das?",
        "options": [ ".adsr(\"0:.1:0:.1\")", ".adsr(\".4:.1:1:.1\")", ".adsr(\"0:.1:1:1\")" ],
        "why": "Attack 0 gibt den sofortigen Einsatz. Sustain 0 heißt, der Decay fällt bis zur Stille, statt auf einem Pegel zu halten. Die Note ist also nach 0,1 s vorbei."
      }
    ]
  }
});
