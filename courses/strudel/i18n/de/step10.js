// Deutsch: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast und slow ändern das Tempo des ganzen Patterns",
    "summary": "Mara macht ihren Drum-Loop mit einem Aufruf schneller und langsamer und merkt dann, dass die Zahl im Aufruf selbst ein Pattern sein kann.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"bd hh sd hh\")" },
      "fn": { "label": "Funktion", "sub": ".fast(2)", "tag": "Funktion" },
      "a0": { "label": "bd", "sub": "0,5 s" },
      "a1": { "label": "hh", "sub": "0,5 s" },
      "a2": { "label": "sd", "sub": "0,5 s" },
      "a3": { "label": "hh", "sub": "0,5 s" },
      "f0": { "label": "bd" },
      "f1": { "label": "hh" },
      "f2": { "label": "sd" },
      "f3": { "label": "hh" },
      "f4": { "label": "bd" },
      "f5": { "label": "hh" },
      "f6": { "label": "sd" },
      "f7": { "label": "hh" },
      "s0": { "label": "bd", "sub": "1 s" },
      "s1": { "label": "hh", "sub": "1 s" },
      "p0": { "label": "bd" },
      "p1": { "label": "hh" },
      "p2": { "label": "sd" },
      "p3": { "label": "hh" },
      "p4": { "label": "bd" },
      "p5": { "label": "hh" },
      "p6": { "label": "sd" },
      "p7": { "label": "hh" },
      "rule": { "label": "Fast jedes Argument kann ein Pattern sein", "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")" }
    },
    "edges": { "p-f": "ganzes Pattern" },
    "groups": {
      "g1": "ein Zyklus = 2 s",
      "g2": "dieselben 2 s, mit .fast(2)",
      "g3": "dieselben 2 s, mit .slow(2)",
      "g4": "der nächste Zyklus = 2 s"
    },
    "steps": [
      {
        "title": "Der Loop im normalen Tempo",
        "text": [
          "Maras einfacher Drum-Loop hat 4 Schläge in einem Zyklus von 2 Sekunden, also bekommt jeder Schlag 0,5 s.",
          "Für den Aufbau in ihrem Set will sie denselben Loop in einem anderen Tempo, ohne ihn neu zu tippen. Das macht eine <b>Pattern-Funktion</b>: Sie nimmt ein ganzes Pattern und gibt ein verändertes zurück."
        ],
        "metrics": [
          { "label": "Schläge in 2 s", "value": "4" },
          { "label": "Ein Schlag", "value": "0,5 s" }
        ]
      },
      {
        "title": ".fast(2): Der Zyklus passt zweimal",
        "text": [
          "Sie hängt <code>.fast(2)</code> ans Ende der Zeile. <b>fast</b> presst das ganze Pattern zusammen, sodass es 2-mal in einem Zyklus spielt.",
          "Dieselben 2 Sekunden enthalten jetzt 8 Schläge von je 0,25 s: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          { "label": "Schläge in 2 s", "value": "8" },
          { "label": "Ein Schlag", "value": "0,25 s" }
        ],
        "flows": [ "bd hh sd hh", null ]
      },
      {
        "title": ".slow(2): Der Zyklus dauert doppelt so lang",
        "text": [
          "<b>slow</b> macht das Gegenteil. Mit <code>.slow(2)</code> werden die 4 Schläge auf 2 Zyklen verteilt, also auf 4 Sekunden.",
          "Jeder Schlag dauert jetzt 1 s. In den ersten 2 Sekunden hörst du nur bd und hh. Das sd und das letzte hh kommen in den nächsten 2 Sekunden."
        ],
        "subs": { "fn": ".slow(2)" },
        "metrics": [
          { "label": "Schläge in 2 s", "value": "2" },
          { "label": "Ein Schlag", "value": "1 s" }
        ],
        "flows": [ "bd hh sd hh", null ]
      },
      {
        "title": "Die Zahl kann ein Pattern sein",
        "text": [
          "Jetzt schreibt sie <code>.fast(\"&lt;1 2&gt;\")</code>. Die spitzen Klammern geben einen Wert pro Zyklus, also ist das Tempo selbst ein <b>Argument als Pattern</b>.",
          "Erster Zyklus: Tempo 1, 4 Schläge. Nächster Zyklus: Tempo 2, 8 Schläge. Dann beginnt es von vorn. Alle 4 Sekunden hört sie 12 Schläge."
        ],
        "subs": { "fn": ".fast(\"<1 2>\")" },
        "metrics": [
          { "label": "Zyklus 1", "value": "4 Schläge" },
          { "label": "Zyklus 2", "value": "8 Schläge" },
          { "label": "Pro 4 s", "value": "12 Schläge" }
        ],
        "flows": [ null, "<1 2>", null ]
      },
      {
        "title": "Das geht fast überall",
        "text": [
          "Das ist eine allgemeine <b>Regel in Strudel</b>: Wo eine Funktion eine Zahl nimmt, nimmt sie fast immer auch ein Pattern aus Zahlen.",
          "Also funktioniert <code>.slow(\"&lt;1 2&gt;\")</code>, und ebenso <code>.lpf(\"&lt;400 2000&gt;\")</code> aus den Filter-Lektionen. Eine Zeile Code kann sich von Zyklus zu Zyklus von selbst ändern."
        ],
        "takeaway": "fast und slow ändern das ganze Pattern. Ihr Argument kann, wie fast jedes Argument, ein Pattern sein."
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt s(\"bd sd\").fast(\"<1 3>\"). Wie viele Schläge hört sie im zweiten Zyklus?",
        "options": [ "6", "2", "3", "8" ],
        "why": "\"<1 3>\" gibt einen Wert pro Zyklus. Im zweiten Zyklus ist das Tempo 3, also spielen die 2 Schläge 3-mal: 6 Schläge in 2 s."
      },
      {
        "q": "Sie spielt s(\"bd hh sd hh\").slow(4). Wie lange dauert jeder Schlag?",
        "options": [ "2 s", "0,5 s", "1 s", "0,125 s" ],
        "why": "slow(4) dehnt den Zyklus von 2 s auf 8 s. Die 4 Schläge teilen sich diese 8 s gleichmäßig: je 2 s."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux spielt eine veränderte Kopie im anderen Ohr",
    "summary": "Mara dreht eine Linie aus vier Noten mit rev um und nutzt dann jux, um das Original im linken Lautsprecher zu behalten und die umgedrehte Kopie im rechten.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"c3 eb3 g3 bb3\"" },
      "fn": { "label": "Funktion", "sub": ".rev()", "tag": "Funktion" },
      "a0": { "label": "c3", "sub": "0 s" },
      "a1": { "label": "eb3", "sub": "0,5 s" },
      "a2": { "label": "g3", "sub": "1 s" },
      "a3": { "label": "bb3", "sub": "1,5 s" },
      "b0": { "label": "bb3", "sub": "0 s" },
      "b1": { "label": "g3", "sub": "0,5 s" },
      "b2": { "label": "eb3", "sub": "1 s" },
      "b3": { "label": "c3", "sub": "1,5 s" },
      "spkL": { "label": "Linker Lautsprecher", "sub": "wie geschrieben", "tag": "Audio" },
      "spkR": { "label": "Rechter Lautsprecher", "sub": "umgedrehte Kopie", "tag": "Audio" },
      "rule": { "label": ".jux(f)", "sub": "links: das Pattern · rechts: f auf eine Kopie angewandt" }
    },
    "edges": { "p-f": "jeden Zyklus" },
    "groups": { "g1": "wie geschrieben: ein Zyklus = 2 s", "g2": "umgedreht: dieselben 2 s" },
    "steps": [
      {
        "title": "Eine Linie, in beiden Ohren gleich",
        "text": [
          "Mara spielt vier Noten eines Cm7-Akkords, eine nach der anderen: c3, eb3, g3, bb3. Alle 0,5 s beginnt eine.",
          "Beide Lautsprecher bekommen genau denselben Klang, also sitzt die Linie in der Mitte. Das heißt <b>Mono</b>, und 20 Minuten lang klingt das flach."
        ],
        "metrics": [
          { "label": "Noten pro Zyklus", "value": "4" },
          { "label": "Eine alle", "value": "0,5 s" }
        ]
      },
      {
        "title": ".rev() spielt jeden Zyklus rückwärts",
        "text": [
          "Erstes Werkzeug: <b>rev</b>, kurz für reverse (umkehren). Mit <code>.rev()</code> wird jeder Zyklus von seinem Ende zu seinem Anfang gespielt.",
          "Aus c3 eb3 g3 bb3 wird bb3 g3 eb3 c3. Weiter 4 Noten, 0,5 s auseinander, in denselben 2 Sekunden. Nur die Reihenfolge im Zyklus dreht sich um."
        ],
        "metrics": [
          { "label": "Wie geschrieben", "value": "c3 eb3 g3 bb3" },
          { "label": "Umgedreht", "value": "bb3 g3 eb3 c3" }
        ],
        "flows": [ "c3 eb3 g3 bb3", null ]
      },
      {
        "title": ".jux(rev): Original links, umgedreht rechts",
        "text": [
          "Mit <code>.rev()</code> allein ist das Original weg. Mara will beides, also schreibt sie stattdessen <code>.jux(rev)</code>.",
          "<b>jux</b> macht eine Kopie des Patterns, wendet die Funktion auf die Kopie an und schickt die zwei auf verschiedene Lautsprecher: das Original nach links, die veränderte Kopie nach rechts."
        ],
        "subs": { "fn": ".jux(rev)" },
        "labels": { "p-f": "eine Kopie" },
        "flows": [ "eine Kopie", null, null, null ]
      },
      {
        "title": "Jedes Ohr hört eine andere Note",
        "text": [
          "Schau auf einen Moment. Bei 0 s spielt der linke Lautsprecher c3 und der rechte bb3. Bei 0,5 s ist es eb3 gegen g3.",
          "Die zwei Ohren bekommen nie dasselbe zur selben Zeit, und das Gehirn hört diesen Unterschied als Raum. Das ist <b>Stereobreite</b>, aus einem zusätzlichen Aufruf."
        ],
        "takeaway": "Gleiche Noten, andere Reihenfolge pro Ohr: Die Linie klingt breit.",
        "metrics": [
          { "label": "Bei 0 s", "value": "c3 | bb3" },
          { "label": "Bei 0,5 s", "value": "eb3 | g3" },
          { "label": "Bei 1 s", "value": "g3 | eb3" }
        ]
      },
      {
        "title": "jux nimmt eine Funktion, kein Ergebnis",
        "text": [
          "Beachte: Sie hat <code>rev</code> ohne Klammern geschrieben. Sie gibt jux die Funktion selbst, und jux entscheidet, wo es sie nutzt: nur auf der rechten Kopie.",
          "Eine Funktion, die so an eine andere Funktion übergeben wird, heißt <b>Callback</b>. Die nächste Lektion nutzt denselben Trick mit deinen eigenen kleinen Funktionen."
        ],
        "takeaway": "rev dreht jeden Zyklus um. jux(rev) behält das Original links und legt die umgedrehte Kopie nach rechts."
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt s(\"bd hh sd cp\").jux(rev). Welcher Sound beginnt jeden Zyklus im rechten Lautsprecher?",
        "options": [ "cp", "bd", "sd", "Keiner: Der rechte Lautsprecher bleibt stumm" ],
        "why": "jux schickt die veränderte Kopie nach rechts. rev spielt den Zyklus rückwärts, also läuft rechts cp sd hh bd, während links bd hh sd cp läuft."
      },
      {
        "q": "Sie ersetzt in derselben Zeile .jux(rev) durch .rev(). Was ändert sich?",
        "options": [
          "Beide Lautsprecher spielen jetzt die umgedrehte Linie, und das Original ist weg",
          "Nichts: Beides ist dasselbe",
          "Der linke Lautsprecher verstummt",
          "Die Linie spielt doppelt so schnell"
        ],
        "why": ".rev() ersetzt das Pattern durch seine umgedrehte Version. jux ist der Teil, der das Original behält und die zwei nach Lautsprecher trennt."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off fügt eine späte, veränderte Kopie hinzu",
    "summary": "Mara gibt einer Linie aus vier Noten ein Echo, das 0,25 s später und 7 Halbtöne höher kommt, mit einem Aufruf von off.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"c3 eb3 g3 bb3\"" },
      "fn": { "label": "Funktion", "sub": ".off(1/8, …)", "tag": "Funktion" },
      "a0": { "label": "c3", "sub": "0 s" },
      "a1": { "label": "eb3", "sub": "0,5 s" },
      "a2": { "label": "g3", "sub": "1 s" },
      "a3": { "label": "bb3", "sub": "1,5 s" },
      "c0": { "label": "c3", "sub": "0,25 s" },
      "c1": { "label": "eb3", "sub": "0,75 s" },
      "c2": { "label": "g3", "sub": "1,25 s" },
      "c3": { "label": "bb3", "sub": "1,75 s" },
      "d0": { "label": "g3", "sub": "0,25 s" },
      "d1": { "label": "bb3", "sub": "0,75 s" },
      "d2": { "label": "d4", "sub": "1,25 s" },
      "d3": { "label": "f4", "sub": "1,75 s" },
      "out": { "label": "Lautsprecher", "sub": "Linie + Kopie", "tag": "Audio" },
      "rule": { "label": ".off(wie spät, was die Kopie ändert)", "sub": ".off(1/4, x => x.add(12)): 0,5 s später, eine Oktave höher" }
    },
    "edges": { "p-f": "eine Kopie" },
    "groups": { "g1": "die Linie: ein Zyklus = 2 s", "g2": "die Kopie: 0,25 s später" },
    "steps": [
      {
        "title": "Eine Linie, die eine Antwort braucht",
        "text": [
          "Maras Linie hat vier Noten, c3 eb3 g3 bb3, eine alle 0,5 s. Sie ist richtig und ein bisschen kahl.",
          "Sie will ein <b>Echo</b>: Jede Note bekommt einen Moment später eine zweite Note als Antwort. Ein zweites Pattern von Hand zu tippen, würde gehen, aber es gibt einen kürzeren Weg."
        ],
        "metrics": [
          { "label": "Noten pro Zyklus", "value": "4" },
          { "label": "Eine alle", "value": "0,5 s" }
        ]
      },
      {
        "title": "off: eine Kopie, nach hinten verschoben",
        "text": [
          "<b>off</b> kopiert das Pattern, verschiebt die Kopie in der Zeit nach hinten und spielt sie über dem Original.",
          "Das erste Argument sagt, wie spät, in Zyklen. 1/8 eines Zyklus von 2 s sind 0,25 s, also beginnt die Kopie von c3 bei 0,25 s, die Kopie von eb3 bei 0,75 s, und so weiter."
        ],
        "metrics": [
          { "label": "Verschiebung", "value": "1/8 Zyklus" },
          { "label": "In Sekunden", "value": "0,25 s" }
        ],
        "flows": [ "c3 eb3 g3 bb3", null ]
      },
      {
        "title": "x => … sagt, was mit der Kopie passiert",
        "text": [
          "Das zweite Argument ist eine kleine Funktion. <code>x =&gt; x.add(7)</code> liest sich so: Nenn die Kopie x und gib x mit 7 dazugezählt zurück. Diese Kurzform ist eine <b>Pfeilfunktion</b>.",
          "7 zu einer Note zu addieren, schiebt sie 7 Halbtöne nach oben. Die Kopie wird zu g3 bb3 d4 f4."
        ],
        "subs": { "fn": ".off(1/8, x => x.add(7))" },
        "metrics": [
          { "label": "c3 + 7", "value": "g3" },
          { "label": "eb3 + 7", "value": "bb3" },
          { "label": "g3 + 7", "value": "d4" },
          { "label": "bb3 + 7", "value": "f4" }
        ],
        "flows": [ "+7" ]
      },
      {
        "title": "Linie und Kopie spielen zusammen",
        "text": [
          "Die Lautsprecher bekommen beide Ebenen. Die Kopie landet genau zwischen den Noten der Linie, also beginnt alle 0,25 s eine neue Note: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Zwei Linien, die so in die Lücken der anderen passen, <b>greifen ineinander</b>. Mara hat vier Noten getippt und hört acht."
        ],
        "takeaway": "off = das Pattern plus eine Kopie, die später kommt und verändert ist.",
        "metrics": [
          { "label": "Getippte Noten", "value": "4" },
          { "label": "Gehörte Noten pro Zyklus", "value": "8" }
        ],
        "flows": [ "die Linie", "die Kopie" ]
      },
      {
        "title": "Zwei Regler: wie spät und welche Änderung",
        "text": [
          "Beide Argumente kannst du ändern. <code>.off(1/4, x =&gt; x.add(12))</code> antwortet 0,5 s später und eine Oktave höher.",
          "Die Funktion kann alles, was ein Pattern kann. Das macht off zu einem allgemeinen <b>Werkzeug für Ebenen</b>: eine Zeile Code, zwei Stimmen."
        ],
        "takeaway": "off(zeit, x =&gt; …): zeit ist die Verzögerung in Zyklen, die Funktion ist die Änderung an der Kopie."
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt note(\"c3 g3\".off(1/4, x => x.add(12))). Wann beginnt die Kopie der ersten Note, und welche Note ist es?",
        "options": [ "Bei 0,5 s, c4", "Bei 0,25 s, c4", "Bei 0,5 s, g3", "Bei 0 s, c4" ],
        "why": "Das erste Argument ist die Verzögerung in Zyklen: 1/4 von 2 s sind 0,5 s. Die Funktion addiert 12 Halbtöne, eine Oktave: Aus c3 wird c4."
      },
      {
        "q": "Was ist x in .off(1/8, x => x.add(7))?",
        "options": [
          "Die Kopie des Patterns, die off gleich verschiebt",
          "Die Zahl 7",
          "Die Verzögerung, 1/8 eines Zyklus",
          "Die Lautsprecher"
        ],
        "why": "off gibt deiner Funktion eine Kopie des Patterns. x ist nur der Name, den du dieser Kopie gibst; was die Funktion zurückgibt, wird später gespielt."
      }
    ]
  }
});
