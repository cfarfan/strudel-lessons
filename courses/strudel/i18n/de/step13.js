// Deutsch: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Sieh, was du hörst",
    "summary": "Drei Patterns spielen gleichzeitig, und eins davon klingt scharf. Mara nutzt Hervorhebung, einen Pianoroll, einen Scope und Farben, um zu sehen, welche Zeile welchen Klang macht.",
    "nodes": {
      "drums": { "label": "Drums", "sub": "s(\"bd*4, [~ cp]*2\")" },
      "bass": { "label": "Bass", "sub": "note(\"c2 c3 eb2 g2\")" },
      "mel": { "label": "Melodie", "sub": "n(\"0 2 4 7\")" },
      "b0": { "label": "c2" },
      "b1": { "label": "c3" },
      "b2": { "label": "eb2" },
      "b3": { "label": "g2" },
      "m0": { "label": "0" },
      "m1": { "label": "2" },
      "m2": { "label": "4" },
      "m3": { "label": "7" },
      "scope": { "label": "Scope", "sub": "Wellenform des Basses", "tag": "Zeichnung" },
      "roll": { "label": "Pianoroll", "sub": "Noten der Melodie", "tag": "Zeichnung" },
      "out": { "label": "Lautsprecher", "sub": "der Mix", "tag": "Audio" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Drei Zeilen, ein gemischter Klang",
        "text": [
          "Bei Mara laufen Drums, Bass und Melodie. Etwas im Mix klingt scharf, und die Lautsprecher geben ihr alle drei Patterns als einen Klang.",
          "Auf der Bühne hat sie Sekunden, um die schuldige Zeile zu finden. Strudel hilft mit <b>visuellem Feedback</b>: Wegen, auf dem Bildschirm zu sehen, was jedes Pattern gerade tut."
        ],
        "metrics": [
          { "label": "Spielende Patterns", "value": "3" },
          { "label": "Das scharfe", "value": "?" }
        ],
        "flows": [ "Drums", "Bass", "Melodie" ]
      },
      {
        "title": "Der Editor zeigt, was gerade klingt",
        "text": [
          "Das erste Werkzeug ist immer an. Während ein Pattern spielt, umrahmt der Editor in jedem String in Anführungszeichen das Stück, das in diesem Moment klingt. Das ist die <b>Hervorhebung</b>.",
          "Eine halbe Sekunde nach Beginn des Zyklus sitzt der Rahmen im Bass auf <code>c3</code> und in der Melodie auf <code>2</code>. Er springt im Takt der Musik weiter."
        ],
        "metrics": [
          { "label": "Zeit im Zyklus", "value": "0,5 s" },
          { "label": "Bass spielt", "value": "c3" },
          { "label": "Melodie spielt", "value": "2 = eb" }
        ]
      },
      {
        "title": "._pianoroll() zeichnet die Noten",
        "text": [
          "Mara hängt <code>._pianoroll()</code> an die Melodie. Direkt unter diesem Pattern erscheint im Code eine kleine Zeichnung: Die Zeit läuft von links nach rechts, höhere Noten sitzen weiter oben. Dieses Bild ist ein <b>Pianoroll</b>.",
          "Der Unterstrich heißt: „Zeichne es hier, im Code.“ Ohne ihn zeichnet <code>.pianoroll()</code> auf den Hintergrund der Seite."
        ]
      },
      {
        "title": "._scope() zeichnet die Schallwelle",
        "text": [
          "An den Bass hängt sie <code>._scope()</code>. Ein <b>Scope</b> zeigt die Wellenform dieses einen Patterns: die tatsächliche Form des Klangs, der zu den Lautsprechern geht.",
          "Der Sägezahn-Bass zeichnet eine Reihe scharfer Zähne. Ein Pianoroll sagt dir, welche Noten spielen. Ein Scope sagt dir, wie sie klingen."
        ]
      },
      {
        "title": ".color() unterscheidet Patterns",
        "text": [
          "Bei drei Patterns sehen Rahmen und Zeichnungen gleich aus. <code>.color(\"cyan\")</code> am Bass und <code>.color(\"magenta\")</code> an der Melodie geben jedem Pattern eine eigene <b>Farbe</b> für seine Hervorhebungen und seine Zeichnung.",
          "Schreib <code>.color()</code> vor den Zeichen-Aufruf, damit die Zeichnung die Farbe übernimmt."
        ],
        "subs": { "scope": "Bass: cyan", "roll": "Melodie: magenta" },
        "metrics": [
          { "label": "Bass", "value": "cyan" },
          { "label": "Melodie", "value": "magenta" }
        ]
      },
      {
        "title": "Gefunden: der Bass",
        "text": [
          "Jetzt hört Mara auf den scharfen Klang und schaut hin. Der Pianoroll der Melodie zeigt nichts Ungewöhnliches. Der Scope des Basses zeigt bei jeder Note hohe, scharfe Zähne. Melodie und Drums sind unschuldig.",
          "Sie senkt in dieser einen Zeile die Zahl in <code>.lpf(3000)</code> auf 800 und drückt Ctrl+Enter. Live-Musiker nennen das <b>den Bildschirm lesen</b>."
        ],
        "takeaway": "Hervorhebungen zeigen, wann, ein Pianoroll zeigt, welche Noten, ein Scope zeigt den Klang, Farben zeigen, von wem.",
        "subs": { "bass": "zu hell", "out": "behoben" },
        "metrics": [
          { "label": "Das scharfe", "value": "der Bass" },
          { "label": "Lösung", "value": "1 Änderung" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara will nur die Noten ihres Bass-Patterns sehen, direkt unter diesem Pattern im Code gezeichnet. Was hängt sie an?",
        "options": [ "._pianoroll()", ".pianoroll()", "._scope()", ".color(\"cyan\")" ],
        "why": "Ein Pianoroll zeichnet Noten. Die Variante mit Unterstrich zeichnet im Code, unter dem Pattern, an dem sie hängt. Ohne Unterstrich geht die Zeichnung auf den Hintergrund der Seite."
      },
      {
        "q": "Ein Clap im Mix ist zu laut, und vier Patterns spielen. Wie findest du am schnellsten die Zeile, aus der er kommt, ohne die Musik zu ändern?",
        "options": [
          "Schauen, welcher Teil des Codes jedes Mal aufleuchtet, wenn der Clap klingt",
          "Ctrl+. drücken und die Patterns einzeln abspielen",
          "._scope() an jedes Pattern hängen und die Formen vergleichen",
          "Zeilen löschen, bis der Clap weg ist"
        ],
        "why": "Der Editor hebt das Stück Mini-Notation hervor, das gerade klingt. Das ist immer an, braucht keinen zusätzlichen Code und unterbricht die Musik nicht."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Ein Live-Set besteht aus kleinen Zügen, einer nach dem anderen",
    "summary": "Mara spielt ihr 20-Minuten-Set mit drei Zeilen Code und einer Handvoll winziger Änderungen: eine Stimme einbringen, einen Filter öffnen, eine Stimme stummschalten und stoppen. Eine Änderung pro Ctrl+Enter hält jeden Fehler leicht rückgängig zu machen.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "eine Änderung" },
      "editor": { "label": "Code-Editor", "sub": "3 Zeilen Code", "tag": "REPL" },
      "drums": { "label": "Drums", "sub": "_$: stumm" },
      "bass": { "label": "Bass", "sub": "_$: stumm" },
      "mel": { "label": "Melodie", "sub": "$: piano, c-Moll" },
      "out": { "label": "Lautsprecher", "sub": "der Raum", "tag": "Audio" },
      "undo": { "label": "Klingt falsch?", "sub": "Ctrl+Z, dann Ctrl+Enter: Die letzte Version ist zurück" },
      "recap": { "label": "Du kannst jetzt", "sub": "Patterns schreiben · Sounds und Noten wählen · mit Effekten formen · umformen · alles live ändern" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Das ganze Set passt auf einen Bildschirm",
        "text": [
          "Die 20 Minuten von heute Abend sind drei Zeilen: Drums, Bass und Melodie, alle in c-Moll. Mara schreibt auf der Bühne keine neue Musik. Sie steuert, was schon da ist.",
          "Sie beginnt mit Drums und Bass, die mit <code>_$:</code> stumm sind, und nur die Klaviermelodie spielt. Ihr Plan ist eine Liste kleiner Änderungen, jede ein <b>Zug</b>."
        ],
        "metrics": [
          { "label": "Set-Zeit", "value": "0:00" },
          { "label": "Spielende Stimmen", "value": "1 von 3" }
        ],
        "flows": [ null, "Melodie" ]
      },
      {
        "title": "Zug 1: die Drums einbringen",
        "text": [
          "Bei Minute 2 löscht sie ein Zeichen, den Unterstrich vor der Drum-Zeile, und drückt Ctrl+Enter.",
          "Nach höchstens etwa 0,15 s kommen Kick, Clap und Hi-Hat dazu, im Takt mit der Melodie. Aus <code>_$:</code> ein <code>$:</code> zu machen, ist ein <b>Unmute</b>: der kleinste Zug, den es gibt."
        ],
        "subs": { "drums": "$: TR-909-Kit" },
        "metrics": [
          { "label": "Set-Zeit", "value": "2:00" },
          { "label": "Spielende Stimmen", "value": "2 von 3" }
        ],
        "flows": [ "_ löschen", null, "Drums" ]
      },
      {
        "title": "Zug 2: den Bass dazunehmen",
        "text": [
          "Bei Minute 5 macht sie dasselbe in der zweiten Zeile. Der Sägezahn-Bass setzt unter einem Tiefpassfilter bei 800 Hz ein, also klingt er dunkel und rund.",
          "Jetzt spielen alle drei Stimmen. Eine Stimme über einer anderen ist eine <b>Ebene</b>, und sie eine nach der anderen hinzuzufügen, lässt ein Set wachsen."
        ],
        "subs": { "bass": "$: sawtooth, lpf 800" },
        "metrics": [
          { "label": "Set-Zeit", "value": "5:00" },
          { "label": "Spielende Stimmen", "value": "3 von 3" }
        ],
        "flows": [ "_ löschen", null, "Bass" ]
      },
      {
        "title": "Zug 3: den Filter öffnen",
        "text": [
          "Bei Minute 9 braucht der Raum mehr Energie. Sie ändert eine Zahl: Aus <code>.lpf(800)</code> wird <code>.lpf(2000)</code>.",
          "Keine neue Stimme, keine neuen Noten. Der Bass wird nur heller, und alle spüren den Schub. Einen Wert eines laufenden Patterns zu ändern, ist ein <b>Tweak</b>."
        ],
        "subs": { "bass": "$: sawtooth, lpf 2000" },
        "metrics": [
          { "label": "Set-Zeit", "value": "9:00" },
          { "label": "Bassfilter", "value": "2000 Hz" }
        ],
        "flows": [ "800 → 2000", null, "heller" ]
      },
      {
        "title": "Zug 4: eine Stimme stummschalten",
        "text": [
          "Bei Minute 13 tippt sie den Unterstrich wieder vor die Drums. Der Beat fällt weg, und Bass und Melodie schweben allein.",
          "Diese ruhige Strecke ist ein <b>Breakdown</b>. Eine Stimme wegzunehmen, ist ein ebenso starker Zug, wie eine hinzuzufügen, und die Zeile bleibt im Editor, bereit für die Rückkehr."
        ],
        "subs": { "drums": "_$: stumm" },
        "metrics": [
          { "label": "Set-Zeit", "value": "13:00" },
          { "label": "Spielende Stimmen", "value": "2 von 3" }
        ],
        "flows": [ "_ tippen", null, null, null ]
      },
      {
        "title": "Zug 5: eine Änderung pro Ctrl+Enter",
        "text": [
          "Bei Minute 16 probiert sie <code>C4:major</code> an der Melodie. Es reibt sich sofort: Die Melodie hat jetzt ein e, und die Basslinie hat ein eb.",
          "Weil es ihre einzige Änderung war, ist die Lösung klar: Ctrl+Z, Ctrl+Enter, und die alte Version ist zurück. Diese Gewohnheit ist ihr <b>Sicherheitsnetz</b>."
        ],
        "takeaway": "Eine Änderung, Ctrl+Enter, zuhören. Dann ist ein Fehler immer nur ein Ctrl+Z entfernt.",
        "subs": { "mel": "C4:major? zurück" },
        "metrics": [
          { "label": "Set-Zeit", "value": "16:00" },
          { "label": "Änderungen zum Zurücknehmen", "value": "1" }
        ],
        "flows": [ "Ctrl+Z", "Ctrl+Enter" ]
      },
      {
        "title": "Ctrl+. und das ist das Set",
        "text": [
          "Bei Minute 20 drückt sie Ctrl+. und der Raum wird still. Drei Zeilen, fünf Züge, zwanzig Minuten.",
          "Du kennst alles, was sie genutzt hat: Patterns und Zyklen, Samples, Noten, Synths, Effekte, Pattern-Funktionen und einen Scheduler, mit dem du alles live ändern kannst. Das ist <b>Live Coding</b>. Öffne strudel.cc und spiel."
        ],
        "takeaway": "Ein Live-Set ist ein kurzer Text und ein paar kleine, umkehrbare Züge.",
        "subs": { "mel": "$: piano, c-Moll", "out": "Stille" },
        "metrics": [
          { "label": "Set-Zeit", "value": "20:00" },
          { "label": "Zeilen Code", "value": "3" },
          { "label": "Züge", "value": "5" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara ändert das Drum-Pattern, die Bassnoten und die Tonleiter der Melodie und drückt dann einmal Ctrl+Enter. Es klingt falsch. Was ist ihr Problem?",
        "options": [
          "Sie kann nicht sagen, welche der drei Änderungen schuld ist",
          "Strudel wendet pro Ctrl+Enter nur die erste Änderung an",
          "Drei Änderungen auf einmal bringen den Scheduler aus dem Takt",
          "Ctrl+Z funktioniert nach Ctrl+Enter nicht mehr"
        ],
        "why": "Alle drei Änderungen wirken zusammen, also könnte jede die Ursache sein. Bei einer Änderung pro Ctrl+Enter ist immer die letzte verdächtig, und einmal Rückgängig behebt es."
      },
      {
        "q": "Sie will den Bass für die nächsten 8 Sekunden stumm haben und dann genau so zurück, wie er war. Was ist der kleinste Zug?",
        "options": [
          "_ vor sein $: tippen und Ctrl+Enter drücken, dann das _ später löschen",
          "Die Basszeile löschen und später neu tippen",
          "Ctrl+. drücken und dann Ctrl+Enter",
          "Seine Noten eine nach der anderen in Pausen ändern"
        ],
        "why": "_$: schaltet ein Pattern stumm und lässt seinen Code an Ort und Stelle. Entfernst du den Unterstrich, kommt es unverändert zurück. Ctrl+. würde jede Stimme stoppen."
      }
    ]
  }
});
