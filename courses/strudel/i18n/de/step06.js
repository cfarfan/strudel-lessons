// Deutsch: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Zähl Stufen in einer Tonleiter, und keine Note ist falsch",
    "summary": "Mara rät Notennummern für ihre Melodie, und eine reibt sich mit dem Bass. Zählt sie stattdessen Positionen in einer Tonleiter, passt jede Zahl, die sie tippt, zur Tonart.",
    "nodes": {
      "nums": { "label": "Melodie", "sub": "note(\"60 62 64 67\")", "tag": "Pattern" },
      "scale": { "label": ".scale(name)", "sub": "name: \"C4:minor\"", "tag": "Funktion" },
      "out": { "label": "Lautsprecher", "sub": "über dem Bass", "tag": "Audio" },
      "k0": { "label": "0", "sub": "c4" },
      "k1": { "label": "1", "sub": "d4" },
      "k2": { "label": "2", "sub": "eb4" },
      "k3": { "label": "3", "sub": "f4" },
      "k4": { "label": "4", "sub": "g4" },
      "k5": { "label": "5", "sub": "ab4" },
      "k6": { "label": "6", "sub": "bb4" },
      "k7": { "label": "7", "sub": "c5" }
    },
    "edges": {},
    "groups": { "row": "die Tonleiter, Position für Position" },
    "steps": [
      {
        "title": "Die Falle: Notennummern raten",
        "text": [
          "Mara will eine Melodie über ihrem Bass. Sie rät Zahlen: <code>note(\"60 62 64 67\")</code>. Drei Noten passen, aber 64 ist e4, und ihr Bass spielt es.",
          "Die beiden reiben sich. Ihr Track steht in der <b>Tonart</b> c-Moll, und e gehört nicht zu ihren Noten."
        ],
        "metrics": [ { "label": "Noten in der Tonart", "value": "3 von 4" } ],
        "flows": [ "60 62", "64 = e4" ],
        "callout": "e4 gegen das eb im Bass: Das reibt sich"
      },
      {
        "title": "Eine Tonleiter ist die Liste der passenden Noten",
        "text": [
          "Eine <b>Tonleiter</b> ist eine kurze Liste von Noten, die gut zusammen klingen. c-Moll hat 7: c, d, es, f, g, as, b (in Strudel: eb, ab, bb). Danach kommt wieder c, eine Oktave höher.",
          "In Strudel nennst du sie beim Namen: <code>.scale(\"C4:minor\")</code>. Die 4 ist die Oktave, in der die Liste beginnt."
        ],
        "metrics": [ { "label": "Noten in c-Moll", "value": "7" } ]
      },
      {
        "title": "n zählt Positionen, ab 0",
        "text": [
          "Jetzt schreibt Mara Positionen statt Klaviertasten: <code>n(\"0 2 4 7\")</code>. Jede Zahl ist eine <b>Position in der Tonleiter</b>, gezählt ab 0.",
          "Position 0 ist c4, 2 ist eb4, 4 ist g4, und 7 ist c5. Vier Noten, je 0,5 s, alle in der Tonart."
        ],
        "takeaway": "n wählt eine Position, scale macht daraus eine Note der Tonart.",
        "subs": { "nums": "n(\"0 2 4 7\")", "out": "c4 eb4 g4 c5" },
        "metrics": [
          { "label": "Positionen", "value": "0 2 4 7" },
          { "label": "Noten", "value": "c eb g c" },
          { "label": "Noten in der Tonart", "value": "4 von 4" }
        ],
        "flows": [ "0 2 4 7", "c eb g c" ]
      },
      {
        "title": "Eine Zahl ändern: Es passt trotzdem",
        "text": [
          "Sie ändert die 4 in eine 5: <code>n(\"0 2 5 7\")</code>. Die dritte Note geht von g4 zu ab4, der nächsten Note der Liste.",
          "Welche Zahl sie auch tippt, sie landet auf einer Note der Tonleiter. Es gibt also <b>keine falsche Zahl</b>. Sie kann vor Publikum ohne Angst improvisieren."
        ],
        "subs": { "nums": "n(\"0 2 5 7\")", "out": "c4 eb4 ab4 c5" },
        "metrics": [
          { "label": "Positionen", "value": "0 2 5 7" },
          { "label": "Noten", "value": "c eb ab c" },
          { "label": "Noten in der Tonart", "value": "4 von 4" }
        ],
        "flows": [ "0 2 5 7" ]
      },
      {
        "title": "Die Tonleiter ändern: Jede Note folgt",
        "text": [
          "Zurück zu <code>\"0 2 4 7\"</code>. Jetzt ändert sie nur den Namen, zu <code>.scale(\"C4:major\")</code>. Drei Noten der Liste ändern sich: Aus es, as und b werden e, a und h (in Strudel: b).",
          "Dieselben Zahlen ergeben jetzt c, e, g, c. Dieser Tausch ist der Unterschied zwischen <b>Moll</b> (dunkler) und Dur (heller)."
        ],
        "subs": { "nums": "n(\"0 2 4 7\")", "out": "c4 e4 g4 c5", "scale": "name: \"C4:major\"", "k2": "e4", "k5": "a4", "k6": "b4" },
        "metrics": [
          { "label": "Positionen", "value": "0 2 4 7" },
          { "label": "In C-Dur", "value": "c e g c" }
        ],
        "flows": [ "c e g c" ]
      },
      {
        "title": "Maras Melodie, in der Tonart",
        "text": [
          "Ihr Bass steht in c-Moll, also geht Mara zurück zu <code>\"C4:minor\"</code> und fügt <code>.s(\"piano\")</code> hinzu, um die Melodie mit einem Klavier-<b>Sample</b> zu spielen.",
          "Von jetzt an schreibt sie Melodien als kleine Zahlen und lässt die Tonleiter die Klaviertasten wählen."
        ],
        "takeaway": "Schreib Positionen, nenn die Tonleiter einmal, und jede Note passt zur Tonart.",
        "subs": { "out": "Klavier: c eb g c", "scale": "name: \"C4:minor\"", "k2": "eb4", "k5": "ab4", "k6": "bb4" },
        "metrics": [
          { "label": "Noten", "value": "c eb g c" },
          { "label": "Jede Note", "value": "0,5 s" }
        ],
        "flows": [ "0 2 4 7", "c eb g c" ]
      }
    ],
    "quiz": [
      {
        "q": "Was spielt n(\"0 1 2\").scale(\"C4:minor\")?",
        "options": [ "c4, d4, eb4", "c4, c#4, d4", "c4, d4, e4", "c4, eb4, g4" ],
        "why": "Die Zahlen sind Positionen in der Tonleiter, gezählt ab 0. c-Moll beginnt mit c, d, es, also sind die Positionen 0, 1, 2 diese drei Noten."
      },
      {
        "q": "Morgen spielt Mara mit einer Freundin, deren Track in a-Moll steht. Ihre Melodie ist n(\"0 2 4 7\").scale(\"C4:minor\"). Was ist die kleinste Änderung, damit sie passt?",
        "options": [
          "Den Namen der Tonleiter zu \"A4:minor\" ändern und die Zahlen behalten",
          "Vier neue Zahlen ausrechnen und \"C4:minor\" behalten",
          "n(...) durch note(...) ersetzen und alles andere behalten"
        ],
        "why": "Die Zahlen sagen nur, welche Positionen gespielt werden. Die Tonleiter entscheidet, welche Noten diese Positionen sind. Ihr Name verschiebt also jede Note auf einmal."
      }
    ]
  },
  "chords-by-name": {
    "title": "Nenn den Akkord, Strudel findet die Noten",
    "summary": "Mara will Klavierakkorde unter ihrer Melodie. Jede Note von Hand zu tippen, funktioniert, aber zwei Akkordnamen und eine Funktion geben ihr dasselbe mit weichen Wechseln.",
    "nodes": {
      "hand": { "label": "Von Hand", "sub": "note(\"[c3,eb3,g3]\")", "tag": "Pattern" },
      "names": { "label": "Akkordnamen", "sub": "chord(\"<Cm7 Fm7>\")", "tag": "Pattern" },
      "voi": { "label": ".voicing()", "sub": "aus Namen werden Noten", "tag": "Funktion" },
      "out": { "label": "Lautsprecher", "sub": "3 Noten zugleich", "tag": "Audio" },
      "h3": { "label": "g3" },
      "h2": { "label": "eb3" },
      "h1": { "label": "c3" },
      "a4": { "label": "bb" },
      "a3": { "label": "g" },
      "a2": { "label": "eb" },
      "a1": { "label": "c" },
      "b4": { "label": "eb" },
      "b3": { "label": "c" },
      "b2": { "label": "ab" },
      "b1": { "label": "f" },
      "share": { "label": "Gemeinsame Noten", "sub": "c und eb stecken in beiden Akkorden" }
    },
    "edges": {},
    "groups": { "g1": "Zyklus 1 · Cm7", "g2": "Zyklus 2 · Fm7" },
    "steps": [
      {
        "title": "Ein Akkord ist mehrere Noten zugleich",
        "text": [
          "Mara will Harmonie unter ihrer Melodie. Ein <b>Akkord</b> ist mehrere Noten, die gleichzeitig gespielt werden.",
          "Das Werkzeug kennt sie schon: Ein Komma spielt Dinge parallel. <code>note(\"[c3,eb3,g3]\")</code> stapelt drei Noten, und alle drei klingen zusammen, den ganzen Zyklus von 2 s lang."
        ],
        "metrics": [
          { "label": "Noten zugleich", "value": "3" },
          { "label": "Sie dauern", "value": "2 s" }
        ],
        "flows": [ "c3", "eb3" ]
      },
      {
        "title": "Akkorde haben Namen",
        "text": [
          "Jede Note zu tippen, wird langsam. Musiker nutzen stattdessen einen <b>Akkordnamen</b>: einen Grundton plus einen Typ. Cm7 heißt c, es, g, b (geschrieben: c eb g bb). Fm7 heißt f, as, c, es.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> nennt einen Akkord pro Zyklus: 2 s Cm7, dann 2 s Fm7."
        ],
        "metrics": [
          { "label": "Cm7", "value": "c eb g bb" },
          { "label": "Fm7", "value": "f ab c eb" },
          { "label": "Loop", "value": "2 Akkorde = 4 s" }
        ]
      },
      {
        "title": ".voicing() macht aus Namen Noten",
        "text": [
          "Ein Name ist noch kein Klang. <code>.voicing()</code> schlägt jeden Namen nach und gibt den Lautsprechern echte Noten: die Buchstaben von Cm7, über die Tastatur verteilt, dann die Buchstaben von Fm7.",
          "Mara hat zwei kurze Namen getippt. Die <b>Voicing-Funktion</b> hat jede Note für sie gewählt."
        ],
        "takeaway": "chord() nennt den Akkord. voicing() wählt die Noten.",
        "subs": { "out": "ein voller Akkord zugleich" },
        "metrics": [
          { "label": "Getippt", "value": "2 Namen" },
          { "label": "Gespielt", "value": "2 volle Akkorde" }
        ],
        "flows": [ "Cm7", "c eb g bb" ]
      },
      {
        "title": "Es hält die Noten nah beieinander",
        "text": [
          "Derselbe Akkord lässt sich auf viele Arten anordnen, von tief nach hoch. Eine Anordnung heißt <b>Voicing</b>.",
          "Für jeden Akkord wählt <code>.voicing()</code> eine Anordnung, die im selben Bereich der Tastatur bleibt, so wie eine Pianistin ihre Hand kaum bewegt. Hier ist das leicht: Beide Akkorde enthalten c und es."
        ],
        "metrics": [
          { "label": "Gemeinsame Noten", "value": "c, eb" },
          { "label": "Sprünge", "value": "klein" }
        ],
        "flows": [ "Fm7", "nahe Noten" ]
      },
      {
        "title": "Maras Akkorde",
        "text": [
          "Sie fügt <code>.s(\"piano\")</code> hinzu, und die Akkorde kommen in den Track: Cm7 für einen Zyklus, Fm7 für den nächsten, immer im Kreis, alle 4 s.",
          "Um eine andere <b>Akkordfolge</b> (eine Reihe von Akkorden) zu probieren, ändert sie nur die Namen zwischen den spitzen Klammern."
        ],
        "takeaway": "Schreib Akkordnamen. Lass voicing() nahe Noten wählen.",
        "subs": { "out": "Klavierakkorde" },
        "metrics": [
          { "label": "Jeder Akkord", "value": "2 s" },
          { "label": "Loop", "value": "4 s" }
        ],
        "flows": [ "Cm7", "Fm7", "Noten" ]
      }
    ],
    "quiz": [
      {
        "q": "Was spielt note(\"[c3,e3,g3] [f3,a3,c4]\") in einem Zyklus von 2 s?",
        "options": [
          "Zwei Akkorde aus drei Noten, je 1 s",
          "Sechs Noten nacheinander, je 0,33 s",
          "Alle sechs Noten zusammen, 2 s lang",
          "Einen Akkord pro Zyklus, der Loop dauert also 4 s"
        ],
        "why": "Kommas stapeln Noten gleichzeitig, und die zwei Klammergruppen sind zwei Slots hintereinander: 2 s / 2 = 1 s pro Akkord."
      },
      {
        "q": "Mara schreibt chord(\"<Cm7 Fm7 Gm7>\").voicing(). Was macht .voicing() für sie?",
        "options": [
          "Macht aus jedem Namen Noten, so angeordnet, dass die Akkorde nah beieinander bleiben",
          "Spielt die Noten jedes Akkords nacheinander",
          "Lässt alle drei Akkorde im selben Zyklus klingen"
        ],
        "why": "voicing() schlägt jeden Akkordnamen nach und wählt eine Anordnung seiner Noten im selben Bereich der Tastatur, sodass zwischen den Akkorden wenig Bewegung nötig ist. Die spitzen Klammern geben weiter einen Akkord pro Zyklus."
      }
    ]
  }
});
