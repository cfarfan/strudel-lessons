// Deutsch: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Ein Name, viele Aufnahmen",
    "summary": "Maras Hi-Hat klingt bei jedem Schlag gleich. Der Name hh ist eine nummerierte Liste von Aufnahmen: Eine Nummer wählt eine aus, und .bank() tauscht den ganzen Drumcomputer.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"hh*4\")" },
      "s0": { "label": "hh:0", "sub": "Aufnahme 1", "tag": "Sample" },
      "s1": { "label": "hh:1", "sub": "Aufnahme 2", "tag": "Sample" },
      "s2": { "label": "hh:2", "sub": "Aufnahme 3", "tag": "Sample" },
      "s3": { "label": "hh:3", "sub": "Aufnahme 4", "tag": "Sample" },
      "out": { "label": "Lautsprecher", "sub": "dieselbe Hi-Hat, 4-mal", "tag": "Audio" },
      "bank": { "label": "bank + _ + Name", "sub": "aus hh wird RolandTR909_hh" }
    },
    "edges": {},
    "groups": { "list": "RolandTR909_hh · 4 Aufnahmen" },
    "steps": [
      {
        "title": "Ein Soundname ist eine Liste",
        "text": [
          "Maras TR909-Hi-Hat, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, klingt bei jedem Schlag identisch. Sie spielt ein <b>Sample</b>, eine kurze Audioaufnahme, viermal.",
          "Aber der Name <code>hh</code> zeigt nicht auf eine Datei. Er zeigt auf eine nummerierte Liste von 4 Aufnahmen, und bisher hört sie nur Nummer 0."
        ],
        "metrics": [
          { "label": "Aufnahmen in der Liste", "value": "4" },
          { "label": "Genutzt", "value": "1" }
        ],
        "flows": [ "hh", "hh:0" ]
      },
      {
        "title": "Doppelpunkt und Nummer wählen eine andere",
        "text": [
          "Sie schreibt <code>hh:2</code>. Der Teil nach dem Doppelpunkt ist die <b>Sample-Nummer</b>: welche Aufnahme der Liste gespielt wird. Gezählt wird ab 0, also ist <code>hh:2</code> die dritte.",
          "Mit <code>\"hh hh:2 hh hh:2\"</code> wechseln die Hi-Hats zwischen zwei Aufnahmen."
        ],
        "subs": { "pat": "s(\"hh hh:2 hh hh:2\")", "out": "zwei verschiedene Hi-Hats" },
        "metrics": [
          { "label": "Aufnahmen in der Liste", "value": "4" },
          { "label": "Genutzt", "value": "2" }
        ],
        "flows": [ "hh", null, "hh:2", null ]
      },
      {
        "title": "n() macht aus den Nummern ein eigenes Pattern",
        "text": [
          "Immer wieder <code>hh:</code> zu tippen, wird lang. Die Funktion <b>n</b> enthält nur die Nummern: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Vier Nummern, vier Slots von 0,5 s, vier verschiedene Aufnahmen. Die Nummern können Klammern, Sterne und spitze Klammern nutzen wie jedes Pattern."
        ],
        "takeaway": "s() wählt die Liste. n() wählt den Eintrag in der Liste.",
        "subs": { "pat": "n(\"0 1 2 3\").s(\"hh\")", "out": "vier verschiedene Hi-Hats" },
        "metrics": [
          { "label": "Aufnahmen in der Liste", "value": "4" },
          { "label": "Genutzt", "value": "4" }
        ],
        "flows": [ "n 0", null, "n 1", null, "n 2", null, "n 3", null ]
      },
      {
        "title": "Eine Nummer hinter dem Ende beginnt von vorn",
        "text": [
          "Was, wenn Mara <code>n(\"4\")</code> verlangt? Die Liste endet bei 3. Strudel beschwert sich nicht: Die Nummer <b>springt</b> an den Anfang zurück.",
          "Bei 4 Aufnahmen spielt 4 dieselbe Datei wie 0 und 5 dieselbe wie 1."
        ],
        "subs": { "pat": "n(\"4\").s(\"hh\")", "out": "wieder die erste Hi-Hat" },
        "metrics": [
          { "label": "Verlangt", "value": "n 4" },
          { "label": "Spielt", "value": "hh:0" }
        ],
        "flows": [ "n 4", "hh:0" ],
        "callout": "aus 4 wird 0"
      },
      {
        "title": ".bank() tauscht den ganzen Drumcomputer",
        "text": [
          "Woher kam diese Liste? <code>.bank(\"RolandTR909\")</code> setzt den Namen der Maschine und einen Unterstrich vor jeden Soundnamen. Aus <code>hh</code> wird <code>RolandTR909_hh</code>, und aus <code>bd</code> wird <code>RolandTR909_bd</code>.",
          "Eine <b>Bank</b> ist der Satz Listen eines Drumcomputers. Ändere dieses eine Wort, und jede Drum im Pattern ändert sich mit."
        ],
        "takeaway": "Name = welche Liste. Nummer = welche Aufnahme. Bank = welcher Drumcomputer.",
        "subs": { "pat": "n(\"0 1 2 3\").s(\"hh\")", "out": "vier TR909-Hi-Hats" },
        "metrics": [
          { "label": "hh", "value": "RolandTR909_hh" },
          { "label": "bd", "value": "RolandTR909_bd" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Die Liste RolandTR909_hh hat 4 Aufnahmen. Mara spielt n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Welche Aufnahme spielt der sechste Schlag (n = 5)?",
        "options": [
          "Die zweite, dieselbe wie n = 1",
          "Keine: Eine Nummer hinter dem Ende bleibt stumm",
          "Die letzte, dieselbe wie n = 3",
          "Die erste, dieselbe wie n = 0"
        ],
        "why": "Nummern hinter dem Ende beginnen von vorn. Bei 4 Aufnahmen ist 4 dasselbe wie 0 und 5 dasselbe wie 1."
      },
      {
        "q": "Sie spielt s(\"sd\").bank(\"RolandTR808\"). Wie heißt der Sound, den Strudel nachschlägt, vollständig?",
        "options": [ "RolandTR808_sd", "sd_RolandTR808", "RolandTR808:sd", "sd:808" ],
        "why": "bank setzt den Namen des Drumcomputers und einen Unterstrich vor den Soundnamen. Der Doppelpunkt ist für Sample-Nummern da."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Samples laden beim ersten Abspielen",
    "summary": "Mara bringt vor ihrem Publikum einen brandneuen Drum-Break, und der erste Schlag bleibt stumm. Audiodateien werden erst beim ersten Gebrauch geholt. Also lernt sie, neue Sounds vorher einmal leise zu spielen.",
    "nodes": {
      "editor": { "label": "Code-Editor", "sub": "live auf der Bühne", "tag": "REPL" },
      "map": { "label": "Sample-Map", "sub": "nur Namen + URLs" },
      "repo": { "label": "GitHub-Repo", "sub": "tidalcycles/dirt-samples" },
      "cache": { "label": "Geladenes Audio", "sub": "breaks165, im Speicher", "tag": "Cache" },
      "out": { "label": "Lautsprecher", "sub": "der House-Beat", "tag": "Audio" }
    },
    "edges": { "e-m": "samples(…)", "m-r": "strudel.json", "e-o": "Schläge", "r-c": "Audiodatei" },
    "steps": [
      {
        "title": "Am Anfang ist nur eine Map geladen",
        "text": [
          "Vor ihrem Set fügt Mara eine Bibliothek hinzu: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel holt eine kleine Datei aus diesem Repo, <code>strudel.json</code>.",
          "Das ist eine <b>Sample-Map</b>: eine Liste von Soundnamen und der URL jeder Audiodatei. Noch wurde kein Audio heruntergeladen."
        ],
        "metrics": [
          { "label": "Map geladen", "value": "ja" },
          { "label": "Audiodateien geladen", "value": "0" }
        ],
        "flows": [ null, "strudel.json" ]
      },
      {
        "title": "Ein neuer Sound, vor Publikum",
        "text": [
          "Nach zehn Minuten tippt sie <code>s(\"breaks165\")</code>, einen Drum-Break aus dieser Bibliothek, und drückt Ctrl+Enter.",
          "Strudel findet den Namen in der Map und fragt erst jetzt das Repo nach der Audiodatei. Das ist <b>Lazy Loading</b>: Nichts wird geholt, bevor es gebraucht wird."
        ],
        "labels": { "e-m": "nachsehen", "m-r": "holen" },
        "metrics": [
          { "label": "Audiodateien geladen", "value": "0" },
          { "label": "breaks165", "value": "lädt" }
        ],
        "flows": [ "breaks165?", "GET file" ]
      },
      {
        "title": "Der erste Schlag bleibt stumm",
        "text": [
          "Die Uhr wartet nicht auf Downloads. Angenommen, die Datei braucht im WLAN des Clubs 0,8 s. Der erste Schlag des Breaks war sofort fällig, und es gab nichts zum Abspielen.",
          "Das ist die <b>Falle des ersten Schlags</b>: Der große Einsatz, den Mara geplant hat, ist ein Loch in der Musik."
        ],
        "subs": { "out": "Beat, kein Break" },
        "metrics": [
          { "label": "Download", "value": "0,8 s" },
          { "label": "Erster Schlag", "value": "stumm" }
        ],
        "flows": [ "breaks165" ]
      },
      {
        "title": "Einmal geladen, bleibt es geladen",
        "text": [
          "Die Datei kommt an, und Strudel behält sie im Speicher. Ab dem nächsten Schlag spielt der Break pünktlich, jedes Mal.",
          "Jeder Sound wird <b>einmal geladen</b>. Nur der allererste Gebrauch zahlt für den Download."
        ],
        "subs": { "out": "Beat + Break" },
        "metrics": [
          { "label": "Audiodateien geladen", "value": "1" },
          { "label": "Nächste Schläge", "value": "pünktlich" }
        ],
        "flows": [ null, "breaks165" ]
      },
      {
        "title": "Die Lösung: leise spielen, bevor du es brauchst",
        "text": [
          "Also macht Mara ein <b>Warm-up</b>. Eine Minute vor dem Einsatz fügt sie den Break mit <code>.gain(0.05)</code> hinzu, fast unhörbar. Der Download passiert, während niemand darauf achtet.",
          "Wenn der Moment kommt, dreht sie gain hoch. Die Datei ist schon im Speicher, und der erste laute Schlag sitzt."
        ],
        "takeaway": "Ein neues Sample kann seinen ersten Schlag verpassen. Lös es einmal leise aus, bevor es darauf ankommt.",
        "subs": { "cache": "breaks165, früh bereit", "out": "Beat + Break" },
        "metrics": [
          { "label": "gain im Warm-up", "value": "0,05" },
          { "label": "Erster lauter Schlag", "value": "pünktlich" }
        ],
        "flows": [ "breaks165", null ]
      }
    ],
    "quiz": [
      {
        "q": "Maras Set nutzt eine Kick, die sie den ganzen Abend gespielt hat, und ein Vocal-Sample, das sie noch nie ausgelöst hat. Welcher erste Schlag könnte stumm bleiben?",
        "options": [
          "Das Vocal: Seine Audiodatei wird erst beim ersten Abspielen heruntergeladen",
          "Die Kick: Oft genutzte Dateien werden wieder entladen",
          "Beide: Jeder Schlag lädt seine Datei neu herunter",
          "Keiner: Alles Audio wird beim Öffnen der Seite heruntergeladen"
        ],
        "why": "Am Anfang ist nur die Map mit Namen und URLs geladen. Jede Audiodatei wird beim ersten Gebrauch geholt und dann behalten. Gefährdet sind also nur Sounds, die noch nie gespielt wurden."
      },
      {
        "q": "Was lädt samples('github:tidalcycles/dirt-samples') herunter, wenn Mara es ausführt?",
        "options": [
          "Eine Datei, strudel.json, die Soundnamen auf Audio-URLs abbildet",
          "Jede Audiodatei im Repository",
          "Nur die Audiodateien, die ihr Code erwähnt",
          "Nichts, bis der erste Sound gespielt wird"
        ],
        "why": "samples() lädt eine Map. Das Audio hinter jedem Namen bleibt auf dem Server, bis ein Pattern diesen Namen zum ersten Mal spielt."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Ein langes Sample in spielbare Stücke schneiden",
    "summary": "Mara hat einen aufgenommenen Drum-Break und will daraus ihren eigenen Rhythmus machen. slice schneidet die Aufnahme in 8 nummerierte Stücke, und ein Zahlen-Pattern spielt sie in neuer Reihenfolge.",
    "nodes": {
      "brk": { "label": "breaks165", "sub": "eine lange Drum-Aufnahme", "tag": "Sample" },
      "cut": { "label": ".slice(8, \"…\")", "sub": "schneidet, spielt dann nach Nummer", "tag": "Funktion" },
      "b0": { "label": "0", "sub": "Stück" },
      "b1": { "label": "1", "sub": "Stück" },
      "b2": { "label": "2", "sub": "Stück" },
      "b3": { "label": "3", "sub": "Stück" },
      "b4": { "label": "4", "sub": "Stück" },
      "b5": { "label": "5", "sub": "Stück" },
      "b6": { "label": "6", "sub": "Stück" },
      "b7": { "label": "7", "sub": "Stück" },
      "c0": { "label": "0", "sub": "bei 0 s" },
      "c1": { "label": "3", "sub": "bei 0,25 s" },
      "c2": { "label": "2", "sub": "bei 0,5 s" },
      "c3": { "label": "1", "sub": "bei 0,75 s" },
      "c4": { "label": "4", "sub": "bei 1 s" },
      "c5": { "label": "7", "sub": "bei 1,25 s" },
      "c6": { "label": "6", "sub": "bei 1,5 s" },
      "c7": { "label": "5", "sub": "bei 1,75 s" },
      "tip": { "label": "Die Reihenfolge ist ein normales Pattern", "sub": "Pausen, Klammern und * gehen: \"0 ~ 0 3 [4 4] 7 6 ~\"" }
    },
    "edges": { "b-c": "in 8 Teile" },
    "groups": { "gb": "die Aufnahme, in 8 gleiche Stücke geschnitten", "gc": "ein Zyklus = 2 s" },
    "steps": [
      {
        "title": "Eine lange Aufnahme",
        "text": [
          "Aus der Sample-Bibliothek lädt Mara <code>breaks165</code>, einen <b>Drum-Break</b>: Ein Schlagzeuger spielt ein ganzes Pattern aus Kicks, Snares und Hi-Hats, aufgenommen als ein langes Sample.",
          "<code>s(\"breaks165\")</code> startet diese Aufnahme einmal pro Zyklus von vorn. Sie kann den Rhythmus des Schlagzeugers nur so nehmen, wie er ist."
        ],
        "metrics": [
          { "label": "Samples", "value": "1" },
          { "label": "Spielbare Stücke", "value": "1" }
        ]
      },
      {
        "title": "slice(8) schneidet sie in 8 Stücke",
        "text": [
          "Sie hängt <code>.slice(8, …)</code> an. Das erste Argument sagt, in wie viele gleiche Stücke geschnitten wird. Jedes Stück ist ein <b>Slice</b>, und die Slices sind von 0 bis 7 nummeriert.",
          "Slice 0 ist das erste Achtel der Aufnahme, Slice 7 das letzte."
        ],
        "metrics": [
          { "label": "Stücke", "value": "8" },
          { "label": "Nummeriert", "value": "0 bis 7" }
        ]
      },
      {
        "title": "Ein Zahlen-Pattern bestimmt die Reihenfolge",
        "text": [
          "Das zweite Argument ist ein Pattern aus Slice-Nummern: <code>\"0 3 2 1 4 7 6 5\"</code>. Das ist die <b>Spielreihenfolge</b>.",
          "Acht Zahlen teilen sich den Zyklus von 2 s, also gibt es acht Slots von 0,25 s. Jeder Slot spielt das Slice, dessen Nummer dort steht."
        ],
        "metrics": [
          { "label": "Slots pro Zyklus", "value": "8" },
          { "label": "Jeder Slot", "value": "0,25 s" }
        ]
      },
      {
        "title": "Slice 1 und 3 tauschen die Plätze",
        "text": [
          "Verfolg zwei Stücke. Slice 3 spielt jetzt im zweiten Slot, bei 0,25 s. Slice 1 spielt im vierten Slot, bei 0,75 s. Sie haben <b>getauscht</b>.",
          "Slice 5 und 7 tauschen genauso. Die Drum-Sounds gehören dem Schlagzeuger, aber der Rhythmus gehört jetzt Mara."
        ],
        "takeaway": "slice(8, \"…\"): in 8 schneiden, dann die Stücke in der Reihenfolge der Zahlen spielen.",
        "metrics": [
          { "label": "Slice 3 spielt bei", "value": "0,25 s" },
          { "label": "Slice 1 spielt bei", "value": "0,75 s" }
        ],
        "flows": [ "Slice 3", "Slice 1" ]
      },
      {
        "title": "Die Zahlen sind Mini-Notation",
        "text": [
          "Die Reihenfolge steht in doppelten Anführungszeichen, also funktioniert hier alles aus den früheren Schritten: Eine Zahl kann sich wiederholen, ein <code>~</code> lässt ein Loch, Klammern pressen zwei Slices in einen Slot.",
          "Aus einer Aufnahme ist ein kleines <b>Drum-Kit</b> mit 8 Sounds geworden, das Mara nach Nummern spielt."
        ],
        "takeaway": "Ein langes Sample plus slice gibt dir Stücke, die du wie jeden anderen Sound in Patterns setzt.",
        "metrics": [
          { "label": "Samples", "value": "1" },
          { "label": "Spielbare Stücke", "value": "8" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt s(\"breaks165\").slice(4, \"3 2 1 0\"). Was hört sie in einem Zyklus?",
        "options": [
          "Die vier Viertel des Breaks in umgekehrter Reihenfolge, jedes Viertel selbst läuft vorwärts",
          "Die ganze Aufnahme rückwärts, wie ein Band im Rücklauf",
          "Nur das letzte Viertel des Breaks, viermal",
          "Den Break mit vierfacher Geschwindigkeit"
        ],
        "why": "slice schneidet das Sample in nummerierte Stücke, und das Pattern legt ihre Reihenfolge fest. Die Reihenfolge ändert sich; das Audio in jedem Stück nicht."
      },
      {
        "q": "Was spielt s(\"breaks165\").slice(8, \"0 0 0 0\") im Standardtempo (Zyklus = 2 s)?",
        "options": [
          "Das erste Achtel des Breaks viermal, einmal alle 0,5 s",
          "Die erste Hälfte des Breaks, weil vier Stücke gespielt werden",
          "Das erste Achtel einmal, dann Stille",
          "Alle acht Stücke der Reihe nach, doppelt so schnell"
        ],
        "why": "Die erste Zahl sagt, in wie viele Stücke geschnitten wird; das Pattern entscheidet, welches Stück in jedem Slot spielt. Vier Elemente heißt vier Slots von 0,5 s, und alle spielen Slice 0."
      }
    ]
  }
});
