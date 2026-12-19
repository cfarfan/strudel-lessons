// Deutsch: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Eckige Klammern teilen sich einen Slot",
    "summary": "Mara will schnelle Hi-Hats zwischen Kick und Snare. Eckige Klammern packen mehrere Sounds in einen Slot, ohne etwas anderes zu verschieben.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "will schnelle Hi-Hats" },
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "s1": { "label": "bd", "sub": "0,5 s" },
      "h2": { "label": "hh", "sub": "0,5 s" },
      "h2a": { "label": "hh", "sub": "0,25 s" },
      "h2b": { "label": "hh", "sub": "0,25 s" },
      "s3": { "label": "sd", "sub": "0,5 s" },
      "h4": { "label": "hh", "sub": "0,5 s" },
      "h4a": { "label": "hh", "sub": "0,167 s" },
      "h4b": { "label": "hh", "sub": "0,167 s" },
      "h4c": { "label": "hh", "sub": "0,167 s" },
      "nest": { "label": "Klammern können in Klammern stehen", "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s" }
    },
    "edges": { "m-p": "tippt" },
    "groups": { "cyc": "ein Zyklus = 2 s", "g2": "ein Slot = 0,5 s", "g4": "ein Slot = 0,5 s" },
    "steps": [
      {
        "title": "Vier Slots von 0,5 s",
        "text": [
          "Maras Drum-Zeile <code>s(\"bd hh sd hh\")</code> hat vier Elemente, also wird der Zyklus von 2 s in vier gleiche Slots von 0,5 s geschnitten.",
          "Sie will zwei schnelle Hi-Hats dort, wo das erste <code>hh</code> steht. Tippt sie ein weiteres <code>hh</code>, sind es fünf Elemente, und <b>jeder Slot</b> schrumpft auf 0,4 s. Die Snare verschiebt sich."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Slots", "value": "4" },
          { "label": "Jeder Slot", "value": "0,5 s" }
        ]
      },
      {
        "title": "Mit Klammern bleibt es ein Slot",
        "text": [
          "Sie setzt zwei Hi-Hats in <b>eckige Klammern</b>: <code>[hh hh]</code>. Die Klammern zählen als ein Element, also sind es weiter vier Slots von 0,5 s.",
          "Die zwei Hi-Hats teilen sich diesen einen Slot: je 0,25 s."
        ],
        "subs": { "pat": "\"bd [hh hh] sd hh\"" },
        "metrics": [
          { "label": "Slots", "value": "4" },
          { "label": "Slot 2", "value": "0,5 s" },
          { "label": "Jede Hi-Hat darin", "value": "0,25 s" }
        ],
        "flows": [ "[hh hh]" ]
      },
      {
        "title": "Drei in einem Slot geht auch",
        "text": [
          "In den letzten Slot schreibt sie <code>[hh hh hh]</code>. Was in den Klammern steht, ist eine <b>Untersequenz</b>: eine kleine Sequenz, die derselben Regel folgt wie der Zyklus.",
          "Ihre Zeit wird gleichmäßig geteilt: 0,5 s ÷ 3 ≈ 0,167 s pro Hi-Hat."
        ],
        "subs": { "pat": "\"bd [hh hh] sd [hh hh hh]\"" },
        "metrics": [
          { "label": "Slots", "value": "4" },
          { "label": "Slot 4", "value": "0,5 s" },
          { "label": "Jede Hi-Hat darin", "value": "≈ 0,167 s" }
        ],
        "flows": [ "[hh hh hh]" ]
      },
      {
        "title": "Kick und Snare haben sich nicht bewegt",
        "text": [
          "Der Zyklus enthält jetzt sieben Sounds, aber die Kick beginnt weiter bei 0 s und die Snare bei 1 s.",
          "Klammern ändern die Zeit nur <b>innerhalb</b> ihres eigenen Slots. Der Beat um sie herum bleibt stabil."
        ],
        "takeaway": "[a b] = mehrere Sounds in der Zeit von einem. Außerhalb der Klammern bewegt sich nichts.",
        "subs": { "s1": "beginnt bei 0 s", "s3": "beginnt bei 1 s" },
        "metrics": [
          { "label": "Sounds pro Zyklus", "value": "7" },
          { "label": "bd beginnt", "value": "0 s" },
          { "label": "sd beginnt", "value": "1 s" }
        ]
      },
      {
        "title": "Klammern in Klammern",
        "text": [
          "Klammern lassen sich <b>verschachteln</b>: ein Slot in einem Slot in einem Slot. In <code>\"bd [hh [hh hh]]\"</code> gibt es zwei Slots von 1 s.",
          "Der zweite wird in 0,5 s und 0,5 s halbiert, und die inneren Klammern halbieren ihren Teil noch einmal: je 0,25 s."
        ],
        "takeaway": "Zähl die Elemente auf jeder Ebene und teil die Zeit dieser Ebene gleichmäßig.",
        "metrics": [
          { "label": "Äußerer Slot", "value": "1 s" },
          { "label": "Darin", "value": "0,5 s" },
          { "label": "Und darin", "value": "0,25 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wie lang ist im Standardtempo (Zyklus = 2 s) jede Snare in s(\"bd [sd sd sd sd]\")?",
        "options": [
          "0,25 s: Die Klammern sind ein Slot von 1 s, den sich vier Snares teilen",
          "0,4 s: Fünf Sounds teilen sich den Zyklus von 2 s",
          "0,5 s: Vier Snares teilen sich den Zyklus von 2 s",
          "1 s: Jede Snare bekommt den ganzen Klammer-Slot"
        ],
        "why": "Die oberste Ebene hat zwei Elemente, bd und die Klammern, also bekommt jedes 1 s. Die vier Snares teilen sich diese 1 s gleichmäßig."
      },
      {
        "q": "Mara spielt s(\"[bd sd] hh\"). Wann beginnt die Hi-Hat?",
        "options": [
          "1 s nach Beginn des Zyklus",
          "0,67 s nach Beginn des Zyklus",
          "1,33 s nach Beginn des Zyklus",
          "0,5 s nach Beginn des Zyklus"
        ],
        "why": "Auf der obersten Ebene stehen zwei Elemente, also dauert jeder Slot 1 s. Die Klammern füllen die erste Sekunde, und hh beginnt mit dem zweiten Slot."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "Stern macht schneller, Schrägstrich langsamer",
    "summary": "Mara verdoppelt ihre Hi-Hats mit * und dehnt eine Basslinie aus vier Noten mit / auf 8 Sekunden, ohne das Tempo anzufassen.",
    "nodes": {
      "s1": { "label": "bd", "sub": "0,5 s" },
      "h2": { "label": "hh", "sub": "0,5 s" },
      "h2a": { "label": "hh", "sub": "0,25 s" },
      "h2b": { "label": "hh", "sub": "0,25 s" },
      "s3": { "label": "sd", "sub": "0,5 s" },
      "h4": { "label": "hh", "sub": "0,5 s" },
      "h4a": { "label": "hh", "sub": "0,25 s" },
      "h4b": { "label": "hh", "sub": "0,25 s" },
      "grp": { "label": "\"[bd sd]*2\" spielt wie \"bd sd bd sd\"", "sub": "die ganze Gruppe läuft zweimal pro Zyklus: 0,5 s pro Sound" },
      "n1": { "label": "c2", "sub": "Zyklus 1 · 2 s" },
      "n2": { "label": "c3", "sub": "Zyklus 2 · 2 s" },
      "n3": { "label": "eb2", "sub": "Zyklus 3 · 2 s" },
      "n4": { "label": "g2", "sub": "Zyklus 4 · 2 s" }
    },
    "edges": {},
    "groups": { "cyc": "Drums · ein Zyklus = 2 s", "four": "Bass · vier Zyklen = 8 s" },
    "steps": [
      {
        "title": "Vier Slots, und Mara will mehr Hi-Hats",
        "text": [
          "Maras Drum-Zeile <code>s(\"bd hh sd hh\")</code> hat vier Slots von 0,5 s. Sie will, dass jede Hi-Hat zweimal schlägt.",
          "Zwei Zeichen ändern die Geschwindigkeit eines Elements, ohne das Tempo des Sets zu ändern. Das sind die <b>Tempo-Operatoren</b>: <code>*</code> und <code>/</code>."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Slots", "value": "4" },
          { "label": "Jeder Slot", "value": "0,5 s" }
        ]
      },
      {
        "title": "hh*2: doppelt so schnell, gleicher Slot",
        "text": [
          "Sie tippt <code>hh*2</code>. Der <b>Stern</b> heißt „mal“: Spiel dieses Element 2-mal so schnell. Es bleibt in seinem Slot von 0,5 s, also passen dort zwei Hi-Hats von 0,25 s hinein.",
          "Kick und Snare bewegen sich nicht. <code>hh*2</code> klingt genauso wie <code>[hh hh]</code>, mit weniger Tippen."
        ],
        "metrics": [
          { "label": "Slots", "value": "4" },
          { "label": "Slot von hh*2", "value": "0,5 s" },
          { "label": "Jede Hi-Hat", "value": "0,25 s" }
        ]
      },
      {
        "title": "Ein Stern nach Klammern wiederholt die Gruppe",
        "text": [
          "Der Stern wirkt auch auf eine <b>Gruppe</b> in eckigen Klammern. <code>\"[bd sd]*2\"</code> lässt die ganze Gruppe zweimal in ihrem Slot laufen.",
          "Steht sie allein in einem Zyklus, spielt sie bd sd bd sd: vier Sounds von 0,5 s."
        ],
        "metrics": [
          { "label": "Gruppe", "value": "bd sd" },
          { "label": "Mal pro Zyklus", "value": "2" },
          { "label": "Jeder Sound", "value": "0,5 s" }
        ]
      },
      {
        "title": "Der Schrägstrich dehnt eine Gruppe über Zyklen",
        "text": [
          "Für den Bass will Mara das Gegenteil: langsam. <code>[c2 c3 eb2 g2]</code> allein würde in einen Zyklus passen, 0,5 s pro Note.",
          "Der <b>Schrägstrich</b> teilt die Geschwindigkeit. Mit <code>/4</code> braucht die Gruppe 4 Zyklen, also 8 s. Jeder Zyklus spielt eine Note, 2 s lang."
        ],
        "takeaway": "Mit einem Schrägstrich wird ein Pattern länger als ein Zyklus.",
        "metrics": [
          { "label": "Ohne /4", "value": "0,5 s pro Note" },
          { "label": "Mit /4", "value": "2 s pro Note" },
          { "label": "Bass-Loop", "value": "8 s" }
        ]
      },
      {
        "title": "Zwei Geschwindigkeiten, eine Uhr",
        "text": [
          "Beide Zeilen spielen zusammen. Die Drums wiederholen sich alle 2 s. Der Bass braucht 8 s für eine Runde, das sind vier Drum-Loops.",
          "Die Uhr hat sich nie geändert. <code>*</code> und <code>/</code> ändern die <b>lokale Geschwindigkeit</b> des Elements, an dem sie hängen, und sonst nichts."
        ],
        "takeaway": "x*2: doppelt so schnell in seinem Slot. [x y]/4: viermal so langsam, verteilt auf 4 Zyklen.",
        "metrics": [
          { "label": "Drum-Loop", "value": "2 s" },
          { "label": "Bass-Loop", "value": "8 s" },
          { "label": "Tempo", "value": "unverändert" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wie lang ist im Standardtempo (Zyklus = 2 s) jede Hi-Hat in s(\"hh*4 sd\")?",
        "options": [
          "0,25 s: Der Slot dauert 1 s und enthält vier Hi-Hats",
          "0,5 s: Vier Hi-Hats teilen sich den Zyklus von 2 s",
          "0,4 s: Fünf Sounds teilen sich den Zyklus von 2 s",
          "1 s: Jede Hi-Hat bekommt den ganzen Slot"
        ],
        "why": "Es gibt zwei Elemente, also dauert jeder Slot 1 s. Der Stern spielt hh viermal in seinem eigenen Slot: 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara spielt note(\"[c2 g2]/2\"). Wie lange dauert c2, und nach wie langer Zeit wiederholt sich das Pattern?",
        "options": [
          "c2 dauert 2 s, und das Pattern wiederholt sich alle 4 s",
          "c2 dauert 1 s, und das Pattern wiederholt sich alle 2 s",
          "c2 dauert 0,5 s, und das Pattern wiederholt sich jede Sekunde",
          "c2 dauert 4 s, und das Pattern wiederholt sich alle 8 s"
        ],
        "why": "Die Gruppe würde einen Zyklus füllen (1 s pro Note). /2 macht sie halb so schnell: eine Note pro Zyklus von 2 s, 4 s für beide."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Spitze Klammern wechseln sich ab",
    "summary": "Mara will in einem Takt eine Snare und im nächsten einen Clap. Spitze Klammern spielen ein Element pro Zyklus: Der Loop wird länger, und der Beat behält sein Tempo.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "r1c1": { "label": "bd", "sub": "0,5 s" },
      "r1c2": { "label": "hh", "sub": "0,5 s" },
      "r1c3": { "label": "sd", "sub": "0,5 s" },
      "r1c4": { "label": "hh", "sub": "0,5 s" },
      "r2c1": { "label": "bd", "sub": "0,5 s" },
      "r2c2": { "label": "hh", "sub": "0,5 s" },
      "r2c3": { "label": "cp", "sub": "0,5 s" },
      "r2c4": { "label": "hh", "sub": "0,5 s" },
      "r3c1": { "label": "bd", "sub": "0,5 s" },
      "r3c2": { "label": "hh", "sub": "0,5 s" },
      "r3c3": { "label": "sd", "sub": "0,5 s" },
      "r3c4": { "label": "hh", "sub": "0,5 s" }
    },
    "edges": {},
    "groups": { "g1": "Zyklus 1 · 0–2 s", "g2": "Zyklus 2 · 2–4 s", "g3": "Zyklus 3 · 4–6 s" },
    "steps": [
      {
        "title": "Jeder Zyklus ist gleich",
        "text": [
          "Maras Drum-Zeile <code>s(\"bd hh sd hh\")</code> spielt in jedem Zyklus dieselben vier Sounds. Sie will, dass der dritte Slot wechselt: eine Snare in einem Zyklus, ein Clap (<code>cp</code>) im nächsten.",
          "<code>cp</code> als fünftes Element zu tippen, würde das nicht leisten. Es würde fünf Sounds in jeden Zyklus pressen. Sie braucht <b>Abwechslung über die Zeit</b>."
        ],
        "metrics": [
          { "label": "Slots", "value": "4" },
          { "label": "Jeder Slot", "value": "0,5 s" },
          { "label": "Wiederholt sich alle", "value": "2 s" }
        ]
      },
      {
        "title": "Spitze Klammern: ein Slot, mehrere Kandidaten",
        "text": [
          "Sie schreibt <code>\"bd hh &lt;sd cp&gt; hh\"</code>. Die <b>spitzen Klammern</b> zählen als ein Element, also sind es weiter vier Slots von 0,5 s.",
          "Darin spielt pro Zyklus nur ein Element. In Zyklus 1 ist es das erste: <code>sd</code>."
        ],
        "subs": { "pat": "\"bd hh <sd cp> hh\"" },
        "metrics": [
          { "label": "Slots", "value": "4" },
          { "label": "Jeder Slot", "value": "0,5 s" },
          { "label": "Zyklus 1 spielt", "value": "sd" }
        ],
        "callout": "Zyklus 1 wählt sd"
      },
      {
        "title": "Zyklus 2 spielt den Clap",
        "text": [
          "Zwei Sekunden später beginnt der Zyklus von vorn, und die spitzen Klammern gehen zu ihrem zweiten Element weiter: <code>cp</code>.",
          "Die Elemente <b>wechseln sich ab</b>, eins pro Zyklus. Kick und Hi-Hats sind wie vorher, und jeder Slot dauert weiter 0,5 s."
        ],
        "metrics": [
          { "label": "Slots", "value": "4" },
          { "label": "Jeder Slot", "value": "0,5 s" },
          { "label": "Zyklus 2 spielt", "value": "cp" }
        ],
        "flows": [ "weiter" ]
      },
      {
        "title": "Zyklus 3 beginnt die Liste von vorn",
        "text": [
          "Die Liste hat nur zwei Elemente, also fängt sie in Zyklus 3 <b>wieder von vorn</b> an: Die Snare ist wieder da.",
          "Ungerade Zyklen spielen sd, gerade Zyklen cp. Der ganze Loop ist jetzt 2 Zyklen lang, also 4 s."
        ],
        "takeaway": "&lt;a b&gt; spielt a in einem Zyklus und b im nächsten und beginnt dann von vorn.",
        "metrics": [
          { "label": "Zyklus 3 spielt", "value": "sd" },
          { "label": "Wiederholt sich alle", "value": "2 Zyklen = 4 s" }
        ],
        "flows": [ "weiter" ]
      },
      {
        "title": "Längerer Loop, gleiches Tempo",
        "text": [
          "Vergleich die Spalten. Kick, Hi-Hats und der dritte Slot beginnen in jedem Zyklus zu denselben Zeitpunkten. Das <b>Tempo</b> hat sich überhaupt nicht geändert.",
          "Ein drittes Element, wie in <code>&lt;sd cp oh&gt;</code>, würde auch nichts schneller machen. Der Loop wäre 3 Zyklen lang, 6 s."
        ],
        "takeaway": "Eckige Klammern machen Sounds schneller. Spitze Klammern machen den Loop länger.",
        "subs": { "r1c1": "beginnt bei 0 s", "r2c1": "beginnt bei 2 s", "r3c1": "beginnt bei 4 s" },
        "metrics": [
          { "label": "Jeder Slot", "value": "0,5 s" },
          { "label": "<sd cp>", "value": "4-s-Loop" },
          { "label": "<sd cp oh>", "value": "6-s-Loop" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt s(\"hh <bd sd cp>\"). Welche Sounds spielt Zyklus 4?",
        "options": [
          "hh, dann bd: Die Dreierliste beginnt von vorn",
          "hh, dann cp: Das letzte Element spielt weiter",
          "Nur hh: Die Liste ist zu Ende",
          "hh, bd, sd und cp, alle in einem Zyklus"
        ],
        "why": "Spitze Klammern spielen ein Element pro Zyklus und beginnen danach von vorn. Die Zyklen 1, 2, 3 spielen bd, sd, cp, also ist Zyklus 4 wieder bd."
      },
      {
        "q": "Sie ändert s(\"bd <sd cp>\") zu s(\"bd <sd cp oh rim>\"). Was passiert mit der Länge jedes Sounds?",
        "options": [
          "Nichts: weiter je 1 s. Nur der ganze Loop wächst, von 4 s auf 8 s",
          "Jeder Sound wird kürzer, weil sich fünf Sounds den Zyklus teilen",
          "Der Zyklus wächst auf 8 s, also wird jeder Sound länger",
          "bd bleibt 1 s, und die vier anderen Sounds teilen sich die zweite Hälfte, je 0,25 s"
        ],
        "why": "Die spitzen Klammern sind ein Element, egal was sie enthalten. Zwei Elemente heißt zwei Slots von 1 s; mehr Kandidaten fügen dem Loop nur Zyklen hinzu."
      }
    ]
  }
});
