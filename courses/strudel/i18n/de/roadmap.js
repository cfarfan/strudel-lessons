// Deutsch: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Die REPL kennenlernen",
      "phase": "Erste Klänge",
      "intro": [
        "Strudel ist ein Musikinstrument, das du durch Tippen spielst. Es läuft in einem Browser-Tab auf strudel.cc: Schreib eine Zeile, drück Ctrl+Enter, hör sie als Loop; ändere die Zeile, drück noch einmal, und die Musik ändert sich, ohne anzuhalten.",
        "• Ctrl+Enter spielt ab oder aktualisiert. Ctrl+. stoppt.",
        "• Das durchgehende Beispiel: Mara baut einen Track, Zeile für Zeile, für ein Live-Set von 20 Minuten."
      ]
    },
    "step-1": {
      "title": "Zyklen: die Uhr",
      "phase": "Erste Klänge",
      "intro": [
        "Strudel zählt keine Schläge, es zählt Zyklen. Alles in den Anführungszeichen wird in einen Zyklus gepresst. Mehr Sounds heißt also schnellere Sounds, nie ein längerer Loop.",
        "• Normalerweise dauert ein Zyklus 2 Sekunden: ein 4/4-Takt bei 120 BPM.",
        "• `setcpm` setzt das Tempo in Zyklen pro Minute."
      ]
    },
    "step-2": {
      "title": "Klammern: Zeit in der Zeit",
      "phase": "Erste Klänge",
      "intro": [
        "Drei Arten von Klammern und zwei Operatoren formen die Zeit in einem Zyklus: Eckige Klammern teilen sich einen Slot, `*` und `/` machen schneller und langsamer, und spitze Klammern wechseln sich ab, ein Element pro Zyklus."
      ]
    },
    "step-3": {
      "title": "Ebenen und Rhythmen",
      "phase": "Erste Klänge",
      "intro": [
        "Ein Beat besteht aus mehreren Reihen, die gleichzeitig spielen. Ein Komma stapelt Reihen in einem String, `$:` startet ein eigenes Pattern, das du einzeln stummschalten kannst, und runde Klammern verteilen Schläge gleichmäßig mit dem euklidischen Algorithmus.",
        "• `bd(3,8)` heißt: 3 Schläge, verteilt auf 8 Schritte."
      ]
    },
    "step-4": {
      "title": "Samples",
      "phase": "Erste Klänge",
      "intro": [
        "Ein Sample ist eine kurze Audiodatei. Ein Soundname zeigt auf einen Ordner voller Samples: Wähl eins per Nummer, tausch den ganzen Drumcomputer mit `bank`, lade eigene von einer URL und schneide eine lange Aufnahme in spielbare Stücke."
      ]
    },
    "step-5": {
      "title": "Noten",
      "phase": "Melodie",
      "intro": [
        "Sounds mit Tonhöhe bekommen eine `note`: einen Buchstaben mit Oktave oder eine Zahl, bei der 60 das mittlere C ist und jeder Schritt eine Klaviertaste. `@` macht eine Note länger, und `!` wiederholt sie."
      ]
    },
    "step-6": {
      "title": "Tonleitern und Akkorde",
      "phase": "Melodie",
      "intro": [
        "Eine Tonleiter ist eine Gruppe von Noten, die gut zusammen klingen. Schreib Melodien als Positionen in der Tonleiter, und keine Zahl kann falsch sein; nenn einen Akkord, und Strudel wählt, welche Noten gespielt werden."
      ]
    },
    "step-7": {
      "title": "Synths",
      "phase": "Melodie",
      "intro": [
        "Ein Synth erzeugt Klang aus einer sich wiederholenden Welle statt aus einer Aufnahme. Die Form der Welle bestimmt, wie hell er klingt, und eine Hüllkurve formt, wie laut jede Note von Anfang bis Ende ist."
      ]
    },
    "step-8": {
      "title": "Effekte",
      "phase": "Den Klang formen",
      "intro": [
        "Effekte verändern einen Sound, nachdem er erzeugt wurde: Ein Filter nimmt Höhen weg, Delay wiederholt ihn, Reverb stellt ihn in einen Raum. Ihre Reihenfolge legt Strudel fest, nicht die Reihenfolge, in der du sie schreibst.",
        "• Delay und Reverb teilen sich alle Patterns auf demselben Orbit."
      ]
    },
    "step-9": {
      "title": "Signale",
      "phase": "Den Klang formen",
      "intro": [
        "Ein Signal ist ein Wert, der sich gleichmäßig mit der Zeit bewegt, wie eine Hand, die langsam an einem Regler dreht. Nutz eins überall, wo eine Zahl steht: einen Sinus auf der Lautstärke, eine Rampe auf dem Filter."
      ]
    },
    "step-10": {
      "title": "Tricks mit der Zeit",
      "phase": "Patterns umformen",
      "intro": [
        "Pattern-Funktionen nehmen ein Pattern und geben ein verändertes zurück: schneller, rückwärts oder mit einer verschobenen Kopie obendrauf. Eine kurze Zeile macht aus einem schlichten Loop etwas, das in Bewegung bleibt."
      ]
    },
    "step-11": {
      "title": "Zufall und Bedingungen",
      "phase": "Patterns umformen",
      "intro": [
        "Ein Loop, der sich nie ändert, wird nach einer Minute langweilig. Lass zufällig Schläge weg, ändere jeden vierten Zyklus oder behalte die Noten und gib ihnen einen neuen Rhythmus.",
        "• Zufall hängt in Strudel nur von der Zeit ab. Derselbe Zyklus klingt also immer gleich."
      ]
    },
    "step-12": {
      "title": "Unter der Haube",
      "phase": "Live spielen",
      "intro": [
        "Ein Pattern ist keine Liste von Noten. Es ist eine Funktion: Frag es nach einem Zeitabschnitt, und es antwortet mit den Ereignissen darin. Diese eine Idee erklärt, warum du den Code ändern kannst, während die Musik spielt."
      ]
    },
    "step-13": {
      "title": "Live spielen",
      "phase": "Live spielen",
      "intro": [
        "Ein Live-Set besteht aus ein paar Patterns, die du einbringst, änderst und wieder herausnimmst, während Leute zuhören. Sieh, was spielt, halte jede Änderung klein und wisse immer, wie du zur Stille zurückkommst."
      ]
    }
  }
});
