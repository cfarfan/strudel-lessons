// Deutsch: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Ein Komma stapelt Reihen in einem Zyklus",
    "summary": "Mara baut einen House-Beat aus drei Reihen, Kick, Clap und Hi-Hat, in einem einzigen String. Jede Reihe passt in denselben Zyklus von 2 s, also liegen sie genau übereinander.",
    "nodes": {
      "k1": { "label": "bd", "sub": "bei 0 s" },
      "k2": { "label": "bd", "sub": "bei 0,5 s" },
      "k3": { "label": "bd", "sub": "bei 1 s" },
      "k4": { "label": "bd", "sub": "bei 1,5 s" },
      "c1": { "label": "cp", "sub": "bei 0,5 s" },
      "c2": { "label": "cp", "sub": "bei 1,5 s" },
      "h1": { "label": "hh", "sub": "bei 0,25 s" },
      "h2": { "label": "hh", "sub": "bei 0,75 s" },
      "h3": { "label": "hh", "sub": "bei 1,25 s" },
      "h4": { "label": "hh", "sub": "bei 1,75 s" },
      "bank": { "label": ".bank(\"RolandTR909\")", "sub": "eine Einstellung für alle drei Reihen" }
    },
    "edges": {},
    "groups": { "gk": "bd*4 · Kick", "gc": "[~ cp]*2 · Clap", "gh": "[~ hh]*4 · Hi-Hat" },
    "steps": [
      {
        "title": "Eine Reihe: die Kick",
        "text": [
          "Mara beginnt ihren House-Beat mit <code>s(\"bd*4\")</code>: vier Kicks pro Zyklus, eine alle 0,5 s. Dieser gleichmäßige Puls ist der <b>Beat</b>.",
          "Darüber will sie einen Clap und Hi-Hats. Mit Leerzeichen hinter die Kick getippt, würden sie sich hinten anstellen und sich die Zeit mit ihr teilen."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Reihen", "value": "1" },
          { "label": "Schläge pro Zyklus", "value": "4" }
        ]
      },
      {
        "title": "Ein Komma beginnt eine zweite Reihe",
        "text": [
          "Sie tippt ein <b>Komma</b>, dann <code>[~ cp]*2</code>. Ein Komma heißt „gleichzeitig“. Was folgt, ist eine neue Reihe, die den ganzen Zyklus von 2 s für sich bekommt.",
          "Die Clap-Reihe ist eine Pause und ein Clap, zweimal gespielt. Die Claps beginnen bei 0,5 s und 1,5 s."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Reihen", "value": "2" },
          { "label": "Schläge pro Zyklus", "value": "6" }
        ]
      },
      {
        "title": "Eine dritte Reihe für die Hi-Hats",
        "text": [
          "Noch ein Komma, dann <code>[~ hh]*4</code>: eine Pause von 0,25 s und eine Hi-Hat von 0,25 s, viermal.",
          "Die Hi-Hats beginnen bei 0,25 s, 0,75 s, 1,25 s und 1,75 s. Das ist genau in der Mitte zwischen zwei Kicks, der <b>Offbeat</b>."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Reihen", "value": "3" },
          { "label": "Schläge pro Zyklus", "value": "10" }
        ]
      },
      {
        "title": "Die Reihen liegen übereinander",
        "text": [
          "Jede Reihe teilt dieselben 2 s für sich auf, also bleiben die Reihen <b>synchron</b>. Lies eine Spalte von oben nach unten: Der erste Clap und die zweite Kick beginnen beide bei 0,5 s.",
          "Die Claps landen auf Kick 2 und 4. Die Hi-Hats füllen die Lücken zwischen den Kicks."
        ],
        "takeaway": "a, b spielt a und b zusammen. Jede Seite wird in denselben Zyklus gepresst.",
        "metrics": [
          { "label": "Kick 2 + Clap 1", "value": "0,5 s" },
          { "label": "Kick 4 + Clap 2", "value": "1,5 s" }
        ]
      },
      {
        "title": "Eine Kette für alle Reihen",
        "text": [
          "Die drei Reihen stehen in einem String, also sind sie ein Pattern. Eine angehängte Methode dahinter erreicht jede Reihe.",
          "<code>.bank(\"RolandTR909\")</code> gibt Kick, Clap und Hi-Hats den Klang desselben Drumcomputers. Das ist Maras <b>House-Beat</b>: 10 Schläge pro Zyklus aus einer Zeile."
        ],
        "takeaway": "Leerzeichen setzen Sounds hintereinander. Kommas legen Reihen übereinander.",
        "metrics": [
          { "label": "Reihen", "value": "3" },
          { "label": "Schläge pro Zyklus", "value": "10" },
          { "label": "Drumcomputer", "value": "TR909" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wie lang ist im Standardtempo (Zyklus = 2 s) jeder Hi-Hat-Slot in s(\"bd sd, hh hh hh\")?",
        "options": [
          "Etwa 0,67 s: Die Hi-Hat-Reihe teilt den Zyklus von 2 s durch ihre eigenen 3 Elemente",
          "0,4 s: Fünf Sounds teilen sich den Zyklus",
          "1 s: genauso wie bd und sd",
          "Etwa 0,33 s: Die Hi-Hat-Reihe bekommt nur die Hälfte des Zyklus"
        ],
        "why": "Jede Seite eines Kommas bekommt den ganzen Zyklus für sich. Zwei Elemente bekommen je 1 s; drei Elemente je 2 s ÷ 3 ≈ 0,67 s."
      },
      {
        "q": "Mara spielt s(\"bd*2, hh*4\"). Welche Hi-Hats beginnen im selben Moment wie eine Kick?",
        "options": [
          "Hi-Hat 1 und 3, bei 0 s und 1 s",
          "Hi-Hat 2 und 4, bei 0,5 s und 1,5 s",
          "Alle vier Hi-Hats",
          "Keine: Ein Komma spielt erst die Kick-Reihe und danach die Hi-Hat-Reihe"
        ],
        "why": "Beide Reihen teilen sich den Zyklus von 2 s. Kicks beginnen bei 0 s und 1 s; Hi-Hats bei 0 s, 0,5 s, 1 s und 1,5 s. Die erste und die dritte Hi-Hat fallen mit den Kicks zusammen."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: gibt jeder Stimme eine eigene Zeile",
    "summary": "Mara schreibt Drums, Bass und Melodie in drei Zeilen und hört nur eine. Mit $: davor spielen alle drei zusammen, und _$: schaltet eine stumm, ohne sie zu löschen.",
    "nodes": {
      "editor": { "label": "Code-Editor", "sub": "drei Zeilen", "tag": "REPL" },
      "drums": { "label": "Drums", "sub": "ignoriert", "tag": "Pattern" },
      "bass": { "label": "Bass", "sub": "ignoriert", "tag": "Pattern" },
      "mel": { "label": "Melodie", "sub": "letzte Zeile: spielt", "tag": "Pattern" },
      "out": { "label": "Lautsprecher", "sub": "nur Melodie", "tag": "Audio" },
      "signs": { "label": "Zwei Zeichen", "sub": "$: abspielen · _$: stumm" }
    },
    "edges": { "e-d": "Zeile 1", "e-b": "Zeile 2", "e-m": "Zeile 3" },
    "steps": [
      {
        "title": "Drei Zeilen, ein Sound",
        "text": [
          "Mara tippt ihre Drums, ihren Bass und ihre Melodie in drei Zeilen und drückt Ctrl+Enter. Sie hört nur die Klaviermelodie.",
          "Das ist die <b>Falle der letzten Zeile</b>. Wenn einfache Patterns aufeinander folgen, spielt Strudel nur das letzte. Die zwei Zeilen darüber werden verworfen."
        ],
        "metrics": [
          { "label": "Zeilen geschrieben", "value": "3" },
          { "label": "Zeilen gehört", "value": "1" }
        ],
        "flows": [ null, "Melodie" ]
      },
      {
        "title": "$: vor jede Zeile",
        "text": [
          "Sie setzt <b>$:</b> vor jedes Pattern. Dollarzeichen und Doppelpunkt sagen Strudel: Spiel dieses auch, neben den anderen.",
          "Jetzt laufen drei Patterns gleichzeitig. Sie teilen sich dieselbe Uhr, also beginnt jedes seinen Zyklus im selben Moment."
        ],
        "takeaway": "Ein $: pro Stimme. Ohne es spielt nur das letzte Pattern.",
        "subs": {
          "drums": "$: 10 Schläge pro Zyklus",
          "bass": "$: 4 Noten pro Zyklus",
          "mel": "$: 4 Noten pro Zyklus",
          "out": "alle drei Stimmen",
          "editor": "drei $:-Zeilen"
        },
        "labels": { "e-d": "$:", "e-b": "$:", "e-m": "$:" },
        "metrics": [
          { "label": "Zeilen geschrieben", "value": "3" },
          { "label": "Zeilen gehört", "value": "3" }
        ],
        "flows": [ "Drums", "Bass", "Melodie" ]
      },
      {
        "title": "_$: schaltet eine Stimme stumm",
        "text": [
          "Mitten im Set will Mara, dass der Bass eine Weile aussetzt. Sie tippt einen Unterstrich davor: <code>_$:</code>, und drückt Ctrl+Enter.",
          "Die Zeile ist <b>stumm</b>. Ihr Code bleibt im Editor, bereit für die Rückkehr. Drums und Melodie spielen weiter."
        ],
        "subs": { "bass": "_$: stumm, nicht gelöscht", "out": "Drums + Melodie" },
        "labels": { "e-b": "_$:" },
        "metrics": [
          { "label": "Zeilen geschrieben", "value": "3" },
          { "label": "Zeilen gehört", "value": "2" }
        ],
        "flows": [ "_$:", null, null ]
      },
      {
        "title": "Unterstrich löschen: Der Bass ist zurück",
        "text": [
          "Sechzehn Zyklen später, also nach 32 s, entfernt sie den Unterstrich und drückt Ctrl+Enter. Der Bass kommt <b>im Takt</b> mit dem Rest zurück, weil alle Patterns derselben Uhr folgen.",
          "Ein Zeichen raus, ein Zeichen rein. So baut eine Live-Coderin Spannung auf und löst sie wieder."
        ],
        "subs": { "bass": "$: 4 Noten pro Zyklus", "out": "alle drei Stimmen" },
        "labels": { "e-b": "$:" },
        "metrics": [
          { "label": "Stumm für", "value": "16 Zyklen = 32 s" },
          { "label": "Zeilen gehört", "value": "3" }
        ],
        "flows": [ "$:", "Bass" ]
      },
      {
        "title": "Eine Zeile pro Stimme",
        "text": [
          "Von hier an ist Maras Track eine Liste von <code>$:</code>-Zeilen: Drums, Bass, Melodie und später Akkorde. Jede Zeile ist eine <b>Stimme</b>, die sie allein ändern oder stummschalten kann.",
          "Sie ändert eine Zeile, drückt Ctrl+Enter, und die anderen Stimmen spielen weiter wie zuvor."
        ],
        "takeaway": "$: spielt ein Pattern neben den anderen. _$: schaltet es stumm und behält den Code.",
        "metrics": [
          { "label": "Stimmen", "value": "3" },
          { "label": "Eine stummschalten", "value": "1 Zeichen" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Freund tippt zwei Zeilen ohne etwas davor: s(\"bd*4\") und darunter note(\"c2 g2\"). Was spielt nach Ctrl+Enter?",
        "options": [
          "Nur die Noten c2 und g2: Das letzte Pattern gewinnt",
          "Nur die Kick: Das erste Pattern gewinnt",
          "Beides, die Kick und die Noten zusammen",
          "Nichts: Zwei Patterns ohne $: sind ein Fehler"
        ],
        "why": "Ohne $: wird nur das letzte Pattern gespielt. Setz $: vor jede Zeile, um beide zu hören."
      },
      {
        "q": "Mara will für einen Breakdown Stille von den Drums und sie später mit einem Tastendruck zurückholen. Was ist der beste Zug?",
        "options": [
          "Das $: der Drum-Zeile zu _$: ändern und Ctrl+Enter drücken",
          "Die Drum-Zeile löschen und später neu tippen",
          "Ctrl+. drücken und dann Ctrl+Enter, wenn die Drums zurückkommen sollen",
          "Jeden Drum-Namen im String durch ~ ersetzen"
        ],
        "why": "_$: schaltet ein Pattern stumm und behält seinen Code, also bringt ein Tastendruck es zurück. Ctrl+. würde jede Stimme stoppen."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Runde Klammern verteilen Schläge gleichmäßig",
    "summary": "Mara will drei Kicks in einem Takt, die nicht steif klingen. bd(3,8) verteilt für sie 3 Schläge auf 8 Schritte, und eine geänderte Zahl ergibt einen neuen Rhythmus.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"bd ~ ~ bd ~ ~ bd ~\"" },
      "a1": { "label": "bd", "sub": "Schritt 1" },
      "a2": { "label": "~", "sub": "Schritt 2" },
      "a3": { "label": "~", "sub": "Schritt 3" },
      "a4": { "label": "bd", "sub": "Schritt 4" },
      "a5": { "label": "~", "sub": "Schritt 5" },
      "a6": { "label": "~", "sub": "Schritt 6" },
      "a7": { "label": "bd", "sub": "Schritt 7" },
      "a8": { "label": "~", "sub": "Schritt 8" },
      "b1": { "label": "hh", "sub": "Schritt 1" },
      "b2": { "label": "~", "sub": "Schritt 2" },
      "b3": { "label": "hh", "sub": "Schritt 3" },
      "b4": { "label": "hh", "sub": "Schritt 4" },
      "b5": { "label": "~", "sub": "Schritt 5" },
      "b6": { "label": "hh", "sub": "Schritt 6" },
      "b7": { "label": "hh", "sub": "Schritt 7" },
      "b8": { "label": "~", "sub": "Schritt 8" },
      "names": { "label": "Alte Rhythmen, kurze Namen", "sub": "(3,8): Tresillo · (5,8): Cinquillo, beide aus Kuba" }
    },
    "edges": { "g1": "3 Schritte", "g2": "3 Schritte" },
    "groups": { "ga": "Kick · 8 Schritte von 0,25 s", "gb": "Hi-Hat · 8 Schritte von 0,25 s" },
    "steps": [
      {
        "title": "Drei Kicks, von Hand getippt",
        "text": [
          "Vier Kicks pro Takt klingen steif. Mara will drei, so verteilt, dass der Beat nach vorn drängt. Sie teilt den Zyklus in 8 <b>Schritte</b> von 0,25 s und tippt jeden einzeln.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> funktioniert, aber sie muss Pausen zählen, und ein Vertipper zerstört den Rhythmus."
        ],
        "metrics": [
          { "label": "Schritte", "value": "8" },
          { "label": "Jeder Schritt", "value": "0,25 s" },
          { "label": "Getippte Elemente", "value": "8" }
        ]
      },
      {
        "title": "bd(3,8) schreibt dasselbe",
        "text": [
          "Runde Klammern nach einem Sound ergeben einen <b>euklidischen Rhythmus</b>. Die erste Zahl sagt, wie viele Schläge, die zweite, wie viele Schritte.",
          "<code>bd(3,8)</code> heißt: 3 Kicks, verteilt auf 8 Schritte. Strudel setzt die Pausen. Das Ergebnis ist das Pattern, das sie von Hand getippt hat."
        ],
        "subs": { "pat": "\"bd(3,8)\"" },
        "metrics": [
          { "label": "Schläge", "value": "3" },
          { "label": "Schritte", "value": "8" },
          { "label": "Jeder Schritt", "value": "0,25 s" }
        ]
      },
      {
        "title": "So gleichmäßig, wie 3 in 8 passt",
        "text": [
          "Acht Schritte lassen sich nicht in drei gleiche Teile schneiden. Also werden die Schläge <b>so gleichmäßig wie möglich</b> verteilt: Die Abstände sind 3 Schritte, 3 Schritte und 2 Schritte.",
          "Die Kicks beginnen bei 0 s, 0,75 s und 1,5 s. Der kurze letzte Abstand lässt den Rhythmus nach vorn drängen."
        ],
        "takeaway": "x(Schläge, Schritte): Die Schläge werden so gleichmäßig wie möglich auf die Schritte verteilt.",
        "subs": { "a1": "bei 0 s", "a4": "bei 0,75 s", "a7": "bei 1,5 s" },
        "metrics": [
          { "label": "Abstände", "value": "3 + 3 + 2 Schritte" },
          { "label": "In Sekunden", "value": "0,75 + 0,75 + 0,5" }
        ]
      },
      {
        "title": "Eine Zahl ändern, neuer Rhythmus",
        "text": [
          "Für die Hi-Hat fügt sie ein Komma und <code>hh(5,8)</code> hinzu: 5 Schläge auf denselben 8 Schritten. Sie fallen auf die Schritte 1, 3, 4, 6 und 7.",
          "Beide Reihen nutzen dasselbe <b>Schrittraster</b> von 0,25 s, also greifen Kick und Hi-Hat ineinander. Auf jeder Kick liegt eine Hi-Hat."
        ],
        "subs": { "pat": "\"bd(3,8), hh(5,8)\"" },
        "metrics": [
          { "label": "Kick", "value": "3 von 8 Schritten" },
          { "label": "Hi-Hat", "value": "5 von 8 Schritten" },
          { "label": "Schläge pro Zyklus", "value": "8" }
        ]
      },
      {
        "title": "Eine kurze Schreibweise, viele klassische Rhythmen",
        "text": [
          "Diese Patterns sind viel älter als Computer. Drei auf acht ist der kubanische <b>Tresillo</b>; fünf auf acht ist der Cinquillo.",
          "Viele traditionelle Rhythmen aus aller Welt sind am Ende eine Zahl von Schlägen, gleichmäßig verteilt auf eine Zahl von Schritten. Mara kann sie ausprobieren, indem sie zwei Zahlen ändert."
        ],
        "takeaway": "Wähl, wie viele Schläge und wie viele Schritte. Strudel verteilt sie für dich.",
        "metrics": [
          { "label": "(3,8)", "value": "Tresillo" },
          { "label": "(5,8)", "value": "Cinquillo" },
          { "label": "Getippte Zahlen", "value": "2 pro Rhythmus" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wann beginnen im Standardtempo (Zyklus = 2 s) die zwei Claps von s(\"cp(2,8)\")?",
        "options": [
          "Bei 0 s und 1 s: Schritt 1 und 5, so weit auseinander wie möglich",
          "Bei 0 s und 0,25 s: die ersten zwei Schritte",
          "Bei 0,5 s und 1,5 s: auf Schlag 2 und 4",
          "Bei 0 s und 2 s: einer an jeder Zyklusgrenze"
        ],
        "why": "Zwei Schläge, gleichmäßig auf 8 Schritte verteilt, liegen 4 Schritte auseinander. Jeder Schritt dauert 0,25 s, also beginnen die Claps bei 0 s und 1 s."
      },
      {
        "q": "Welches Pattern hat seine Kicks zu denselben Zeitpunkten wie s(\"bd(4,8)\")?",
        "options": [
          "s(\"bd*4\"): eine Kick alle 0,5 s",
          "s(\"bd*8\"): eine Kick auf jedem Schritt",
          "s(\"bd(3,8)\") mit einer zusätzlichen Kick am Ende",
          "s(\"[bd bd bd bd] ~\"): vier Kicks in der ersten Hälfte"
        ],
        "why": "Vier Schläge, gleichmäßig auf 8 Schritte verteilt, landen auf jedem zweiten Schritt: 0 s, 0,5 s, 1 s und 1,5 s. Das ist dasselbe Timing wie vier gleiche Kicks."
      }
    ]
  }
});
