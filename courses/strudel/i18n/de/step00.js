// Deutsch: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Tippen, abspielen, ändern, stoppen",
    "summary": "Mara öffnet strudel.cc vor ihrem Live-Set und lernt das ganze Instrument in zwei Tastenkürzeln: Ctrl+Enter spielt den Code ab oder aktualisiert ihn, Ctrl+. stoppt ihn.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "spielt ein 20-Minuten-Set" },
      "editor": { "label": "Code-Editor", "sub": "strudel.cc, in einem Browser-Tab", "tag": "REPL" },
      "pattern": { "label": "Pattern", "sub": "bd, dann sd, jeden Zyklus" },
      "out": { "label": "Lautsprecher", "sub": "der Loop, hörbar", "tag": "Audio" },
      "keys": { "label": "Zwei Tastenkürzel", "sub": "Ctrl+Enter: abspielen, updaten · Ctrl+. : Stopp" }
    },
    "edges": { "m-e": "tippt", "e-p": "Ctrl+Enter", "p-o": "loopt" },
    "steps": [
      {
        "title": "Ein Instrument zum Tippen",
        "text": [
          "Mara spielt heute Abend ein Set von 20 Minuten, und ihr Instrument ist ein Browser-Tab: <b>Strudel</b>, auf strudel.cc. Nichts zu installieren.",
          "Sie tippt eine Zeile: <code>s(\"bd sd\")</code>. <code>bd</code> ist eine Bassdrum, <code>sd</code> eine Snare. Noch klingt nichts."
        ],
        "metrics": [
          { "label": "Zu installieren", "value": "nichts" },
          { "label": "Set", "value": "20 min" }
        ],
        "flows": [ "s(\"bd sd\")" ]
      },
      {
        "title": "Ctrl+Enter: Aus Text wird ein Pattern",
        "text": [
          "Sie drückt Ctrl+Enter. Strudel liest die Zeile und baut daraus ein <b>Pattern</b>: eine Bassdrum, dann eine Snare, immer wieder.",
          "Der Text ist nur ein Rezept. Das Pattern ist das, was spielt."
        ],
        "flows": [ "s(\"bd sd\")" ]
      },
      {
        "title": "Das Pattern loopt von selbst",
        "text": [
          "Die Lautsprecher spielen Bassdrum, Snare, Bassdrum, Snare. Ein Durchlauf des Patterns ist ein <b>Zyklus</b>, und er dauert 2 Sekunden.",
          "Maras Hände sind frei: Der Loop läuft weiter, bis sie ihn ändert oder stoppt."
        ],
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Sounds pro Zyklus", "value": "2" }
        ],
        "flows": [ "bd", "sd" ]
      },
      {
        "title": "Den Text ändern, während er spielt",
        "text": [
          "Sie ändert die Zeile zu <code>s(\"bd sd cp hh\")</code>, fügt also einen Clap und eine Hi-Hat hinzu, und drückt wieder Ctrl+Enter.",
          "Die Musik stoppt nicht und fängt nicht neu an. Das neue Pattern übernimmt fast sofort, im Takt mit dem alten. Das ist <b>Live Coding</b>."
        ],
        "takeaway": "Ändern, Ctrl+Enter, zuhören. Der Loop muss nie anhalten.",
        "subs": { "pattern": "bd, sd, cp, hh, jeden Zyklus" },
        "metrics": [
          { "label": "Ein Zyklus", "value": "2 s" },
          { "label": "Sounds pro Zyklus", "value": "4" }
        ],
        "flows": [ "neue Zeile", "bd sd cp hh" ]
      },
      {
        "title": "Ctrl+. ist der Ausschalter",
        "text": [
          "Um alles zu stoppen, drückt sie <b>Ctrl+.</b> (Ctrl und die Punkt-Taste). Sofort Stille.",
          "Das ist das ganze Instrument: tippen, Ctrl+Enter zum Hören, Ctrl+. zum Stoppen. Alles andere in diesem Kurs dreht sich darum, was du tippst."
        ],
        "takeaway": "Ctrl+Enter spielt ab oder aktualisiert. Ctrl+. stoppt.",
        "subs": { "out": "Stille" }
      }
    ],
    "quiz": [
      {
        "q": "Maras Loop läuft. Sie ändert im Editor \"bd sd\" zu \"bd sd hh\" und wartet. Was hört sie?",
        "options": [
          "Den alten Loop, unverändert, bis sie Ctrl+Enter drückt",
          "Den neuen Loop, weil Strudel den Text beim Tippen liest",
          "Stille, weil das Ändern den Ton stoppt",
          "Den alten und den neuen Loop übereinander"
        ],
        "why": "Der Text ist nur ein Rezept. Strudel baut daraus ein neues Pattern, wenn du Ctrl+Enter drückst, und nicht vorher."
      },
      {
        "q": "Mitten im Set klingt ein Pattern falsch, und Mara will sofort Stille. Was drückt sie?",
        "options": [ "Ctrl+.", "Ctrl+Enter", "Escape", "Ctrl+Z" ],
        "why": "Ctrl+. stoppt jeden Ton. Ctrl+Enter würde den Code wieder abspielen."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Woraus eine Zeile besteht",
    "summary": "Mara nimmt ihre Drum-Zeile auseinander: ein Funktionsname, ein Rhythmus in Anführungszeichen und eine angehängte Methode, die jedem Sound eine Einstellung mitgibt.",
    "nodes": {
      "fn": { "label": "s( … )", "sub": "ein Funktionsname", "tag": "Funktion" },
      "str": { "label": "\"bd hh sd hh\"", "sub": "Text in doppelten Anführungszeichen", "tag": "Pattern" },
      "quotes": { "label": "Zwei Arten Anführungszeichen", "sub": "\"doppelt\": ein Pattern · 'einfach': reiner Text" },
      "c1": { "label": "bd", "sub": "s: bd" },
      "c2": { "label": "hh", "sub": "s: hh" },
      "c3": { "label": "sd", "sub": "s: sd" },
      "c4": { "label": "hh", "sub": "s: hh" },
      "bank": { "label": ".bank(\"RolandTR909\")", "sub": "eine angehängte Methode", "tag": "Funktion" }
    },
    "edges": { "f-s": "liest" },
    "steps": [
      {
        "title": "Eine Zeile, drei Teile",
        "text": [
          "Maras Drum-Zeile ist <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Sie sieht aus wie ein langes Wort, hat aber drei Teile.",
          "Ein Name, ein Text in Anführungszeichen und ein zweiter Name, der mit einem Punkt beginnt. Fast jede Zeile <b>Strudel-Code</b> hat diese Form."
        ],
        "metrics": [ { "label": "Teile", "value": "3" } ]
      },
      {
        "title": "s ist eine Funktion",
        "text": [
          "<code>s</code> steht für Sound. Es ist eine <b>Funktion</b>: ein Werkzeug mit Namen, das nimmt, was in seinen runden Klammern steht, und damit eine Aufgabe erledigt.",
          "Die Aufgabe von <code>s</code>: wählen, welche Sounds spielen."
        ],
        "flows": [ "welche Sounds?" ]
      },
      {
        "title": "In den Anführungszeichen: eine kleine Rhythmussprache",
        "text": [
          "Der Text in doppelten Anführungszeichen ist <b>Mini-Notation</b>, eine kleine Sprache für Rhythmus. Vier Namen, durch Leerzeichen getrennt, werden zu vier Sounds, einer nach dem anderen.",
          "Sie teilen sich einen Zyklus von 2 Sekunden, also bekommt jeder Sound 0,5 s. Jeder trägt eine einzige Einstellung: seinen Namen."
        ],
        "metrics": [
          { "label": "Sounds", "value": "4" },
          { "label": "Jeder", "value": "0,5 s" },
          { "label": "Einstellungen pro Sound", "value": "1" }
        ],
        "flows": [ "bd", "hh", "sd", "hh" ]
      },
      {
        "title": "Ein Punkt fügt eine Einstellung hinzu",
        "text": [
          "Der Punkt klebt eine zweite Funktion an die erste. Das ist <b>Verkettung</b>. <code>.bank(\"RolandTR909\")</code> gibt jedem Sound des Patterns eine Einstellung mit: den Drumcomputer.",
          "Der Rhythmus bleibt gleich: weiter vier Sounds, je 0,5 s. Jeder Sound trägt jetzt zwei Einstellungen."
        ],
        "takeaway": "Die erste Funktion legt den Rhythmus fest. Jede .methode() danach gibt jedem Sound eine Einstellung mit.",
        "subs": {
          "c1": "s: bd, bank:\u00a0RolandTR909",
          "c2": "s: hh, bank:\u00a0RolandTR909",
          "c3": "s: sd, bank:\u00a0RolandTR909",
          "c4": "s: hh, bank:\u00a0RolandTR909"
        },
        "metrics": [
          { "label": "Sounds", "value": "4" },
          { "label": "Jeder", "value": "0,5 s" },
          { "label": "Einstellungen pro Sound", "value": "2" }
        ],
        "flows": [ "bank", null, null, null ]
      },
      {
        "title": "Doppelte oder einfache Anführungszeichen",
        "text": [
          "Über ein Detail stolpern Anfänger. Text in doppelten Anführungszeichen wird als Pattern gelesen. Text in einfachen Anführungszeichen ist ein <b>reiner String</b>: Strudel nimmt ihn, wie er ist, und sucht darin keinen Rhythmus.",
          "<code>s('bd hh sd hh')</code> verlangt also einen einzigen Sound mit einem langen, seltsamen Namen und spielt nichts."
        ],
        "takeaway": "Funktion, Pattern in doppelten Anführungszeichen, dann angehängte Methoden. Lies jede Strudel-Zeile in dieser Reihenfolge."
      }
    ],
    "quiz": [
      {
        "q": "Mara schreibt s(\"bd sd\").gain(0.5). Wie viele Sounds spielen in einem Zyklus, und was macht .gain(0.5)?",
        "options": [
          "2 Sounds, und jeder bekommt die Einstellung gain 0,5",
          "3 Sounds: bd, sd und ein dritter, den gain erzeugt",
          "2 Sounds, aber nur der letzte, sd, bekommt gain 0,5",
          "1 Sound, weil gain ersetzt, was s erzeugt hat"
        ],
        "why": "Die erste Funktion und ihr Pattern entscheiden, wie viele Sounds es gibt. Eine angehängte Methode gibt jedem davon eine Einstellung mit."
      },
      {
        "q": "Ein Freund tippt s('bd hh') mit einfachen Anführungszeichen und hört nichts. Warum?",
        "options": [
          "Einfache Anführungszeichen ergeben reinen Text: Strudel sucht einen Sound namens \"bd hh\" und teilt ihn nicht in zwei",
          "Einfache Anführungszeichen schalten ein Pattern stumm, bis du zweimal Ctrl+Enter drückst",
          "Ein Pattern braucht mindestens vier Sounds, um zu spielen",
          "Die Funktion s funktioniert nur zusammen mit .bank()"
        ],
        "why": "Nur Text in doppelten Anführungszeichen wird als Mini-Notation gelesen. Text in einfachen wird unverändert weitergegeben."
      }
    ]
  }
});
