// Deutsch: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Ein Pattern beantwortet Fragen zur Zeit",
    "summary": "Mara stellt sich ihr Pattern als Tonband mit Abspielkopf vor. Es ist etwas anderes: eine Regel, die sagen kann, was in jedem Zeitabschnitt passiert, ohne Erinnerung daran, wo sie war.",
    "nodes": {
      "sched": { "label": "Scheduler", "sub": "stellt die Fragen" },
      "pat": { "label": "Pattern", "sub": "\"c3 [eb3 g3]\"" },
      "h0": { "label": "c3", "sub": "0 → 1/2" },
      "h1": { "label": "eb3", "sub": "1/2 → 3/4" },
      "h2": { "label": "g3", "sub": "3/4 → 1" },
      "rule": { "label": "Kein Abspielkopf, kein Gedächtnis", "sub": "dieselbe Frage bekommt immer dieselbe Antwort" }
    },
    "edges": { "q": "eine Zeitspanne" },
    "groups": { "g1": "die Antwort" },
    "steps": [
      {
        "title": "Kein Tonband",
        "text": [
          "Es liegt nahe, sich Maras Pattern als Tonband vorzustellen: eine Liste von Noten mit einem Abspielkopf, der daran entlangläuft und sich merkt, wo er ist.",
          "Strudel funktioniert anders. Ein Pattern ist eine <b>Funktion der Zeit</b>: Du gibst ihm einen Zeitabschnitt, es sagt dir, was in diesem Abschnitt passiert. Jemand muss fragen, und das ist die Aufgabe des Schedulers."
        ]
      },
      {
        "title": "Frage: Was passiert von Zyklus 0 bis 1?",
        "text": [
          "Frag das Pattern nach dem ersten Zyklus. Es antwortet mit drei Ereignissen. Strudel nennt ein Ereignis einen <b>Hap</b>.",
          "c3 füllt die erste Hälfte des Zyklus. Die Klammern pressen eb3 und g3 in die zweite Hälfte, je ein Viertel. In Sekunden: c3 dauert 1 s, die anderen zwei je 0,5 s."
        ],
        "labels": { "q": "Zyklus 0 bis 1?" },
        "metrics": [
          { "label": "Gefragt", "value": "Zyklus 0 bis 1" },
          { "label": "Haps in der Antwort", "value": "3" }
        ],
        "flows": [ null, "3 Haps" ]
      },
      {
        "title": "Ein Hap ist ein Wert mit Anfang und Ende",
        "text": [
          "Jeder Hap trägt drei Dinge: was gespielt wird, wann es beginnt und wann es endet. Anfang und Ende zusammen sind seine <b>Zeitspanne</b>, gemessen in Zyklen.",
          "Nichts in einem Hap sagt: „Spiel mich nach dem vorigen.“ Jeder Hap kennt seinen eigenen Platz in der Zeit."
        ],
        "metrics": [
          { "label": "c3", "value": "0 s bis 1 s" },
          { "label": "eb3", "value": "1 s bis 1,5 s" },
          { "label": "g3", "value": "1,5 s bis 2 s" }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Eine kleinere Frage bekommt eine kleinere Antwort",
        "text": [
          "Frag nur nach der zweiten Hälfte des Zyklus, von 1/2 bis 1. Die Antwort enthält eb3 und g3. c3 liegt nicht in diesem Abschnitt, also fehlt es.",
          "Ein Pattern nach einem Zeitabschnitt zu fragen, heißt <b>Abfrage</b> (Query). Der Abschnitt kann ein ganzer Zyklus sein, ein halber oder ein paar Millisekunden."
        ],
        "labels": { "q": "Zyklus 1/2 bis 1?" },
        "metrics": [
          { "label": "Gefragt", "value": "Zyklus 1/2 bis 1" },
          { "label": "Haps in der Antwort", "value": "2" }
        ],
        "flows": [ null, "2 Haps" ]
      },
      {
        "title": "Zyklus 7 ist so leicht wie Zyklus 0",
        "text": [
          "Frag jetzt nach Zyklus 7 bis 8, 14 Sekunden nach Beginn der Musik. Das Pattern antwortet sofort: c3 von 7 bis 7 1/2, eb3 bis 7 3/4, g3 bis 8.",
          "Es hat nicht erst die Zyklen 0 bis 6 gespielt. Es rechnet die Antwort aus den Zahlen in der Frage aus, wie eine Formel. Es ist <b>zustandslos</b>: Es merkt sich keine Position."
        ],
        "takeaway": "Ein Pattern speichert keine Position. Jeder Zeitabschnitt kann jederzeit abgefragt werden.",
        "subs": { "h0": "7 → 7 1/2", "h1": "7 1/2 → 7 3/4", "h2": "7 3/4 → 8" },
        "labels": { "q": "Zyklus 7 bis 8?" },
        "metrics": [
          { "label": "Gefragt", "value": "Zyklus 7 bis 8" },
          { "label": "Vorher gespielte Zyklen", "value": "0" }
        ],
        "flows": [ null, "3 Haps" ]
      },
      {
        "title": "Gleiche Frage, gleiche Antwort",
        "text": [
          "Weil sich das Pattern nichts merkt, gibt zweimal Fragen nach demselben Abschnitt zweimal dieselben Haps. Programmierer nennen so etwas eine <b>reine Funktion</b>.",
          "Eine Folge davon kennst du schon: Zufall, der sich wiederholt, Zyklus für Zyklus. Die nächste Lektion zeigt die größte: den Code ändern, während die Musik spielt."
        ],
        "takeaway": "Pattern = eine Funktion von einer Zeitspanne zu den Haps darin.",
        "labels": { "q": "beliebige Zeitspanne" }
      }
    ],
    "quiz": [
      {
        "q": "Das Pattern \"bd sd\" wird gefragt, was von Zyklus 99 bis 100 passiert. Was muss vorher geschehen?",
        "options": [
          "Nichts: Es berechnet die Antwort direkt (bd von 99 bis 99 1/2, sd von 99 1/2 bis 100)",
          "Es muss die Zyklen 0 bis 98 durchspielen, um diese Position zu erreichen",
          "Es muss Position 99 in einer gespeicherten Notenliste nachschlagen",
          "Es muss warten, bis die Uhr Zyklus 99 erreicht"
        ],
        "why": "Ein Pattern ist eine Funktion der Zeit und merkt sich keine Position. Jede Zeitspanne kann direkt abgefragt werden, und die Antwort wird aus der Spanne selbst berechnet."
      },
      {
        "q": "Das Pattern \"c3 eb3 g3 bb3\" wird nach dem Abschnitt von 1/2 bis 1 des ersten Zyklus gefragt. Welche Haps sind in der Antwort?",
        "options": [ "g3 und bb3", "c3 und eb3", "Alle vier Noten", "Nur bb3" ],
        "why": "Vier Noten teilen sich den Zyklus, je ein Viertel. Eine Abfrage gibt die Haps in der gefragten Spanne zurück: g3 (1/2 bis 3/4) und bb3 (3/4 bis 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Warum du den Code mitten im Song ändern kannst",
    "summary": "Mara öffnet den Filter ihres Basses, während er spielt, und der Beat stolpert nie: Ein Scheduler fragt das aktuelle Pattern immer wieder nach den nächsten 50 ms, und die nächste Frage geht einfach an das neue Pattern.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "ändert live" },
      "editor": { "label": "Code-Editor", "sub": "strudel.cc", "tag": "REPL" },
      "patA": { "label": "Pattern A", "sub": "Bass mit .lpf(800)" },
      "patB": { "label": "Pattern B", "sub": "Bass mit .lpf(2000)" },
      "sched": { "label": "Scheduler", "sub": "fragt alle 50 ms" },
      "out": { "label": "Lautsprecher", "sub": "die Basslinie", "tag": "Audio" }
    },
    "edges": {
      "m-e": "tippt",
      "e-a": "Ctrl+Enter",
      "qa": "nächste 50 ms?",
      "ha": "Haps",
      "s-o": "0,1 s voraus",
      "e-b": "Ctrl+Enter",
      "qb": "nächste 50 ms?",
      "hb": "Haps"
    },
    "steps": [
      {
        "title": "Das Rätsel",
        "text": [
          "Maras Bass spielt. Sie ändert <code>.lpf(800)</code> zu <code>.lpf(2000)</code>, drückt Ctrl+Enter, und der Klang öffnet sich. Der Beat stolpert nicht, beginnt nicht neu und springt nicht.",
          "Ein Musikplayer müsste die alte Datei stoppen und eine neue laden. Strudel macht ein <b>nahtloses Update</b>. Die letzte Lektion enthält den Grund: Ein Pattern merkt sich keine Position."
        ]
      },
      {
        "title": "Der Scheduler fragt alle 50 ms",
        "text": [
          "Ein Pattern macht von selbst keinen Klang. Ein Teil von Strudel, der <b>Scheduler</b>, lässt eine Uhr laufen und stellt dem aktuellen Pattern alle 50 Millisekunden eine Frage: Was passiert im nächsten kleinen Zeitstück?",
          "Das sind 20 Fragen pro Sekunde und 40 für jeden Zyklus von 2 s. Jede Antwort ist eine Handvoll Haps, oft keiner."
        ],
        "metrics": [
          { "label": "Eine Frage alle", "value": "50 ms" },
          { "label": "Pro Sekunde", "value": "20" },
          { "label": "Pro Zyklus", "value": "40" }
        ]
      },
      {
        "title": "Haps werden 0,1 s im Voraus gebucht",
        "text": [
          "Der Scheduler gibt jeden Hap mit einer genauen Startzeit an die Audio-Engine, etwa 0,1 s in der Zukunft. Dieser Vorsprung ist der <b>Lookahead</b>.",
          "Er gibt dem Browser Zeit, den Klang vorzubereiten. So beginnt jede Note genau pünktlich, auch wenn der Computer beschäftigt ist."
        ],
        "metrics": [ { "label": "Lookahead", "value": "0,1 s" } ]
      },
      {
        "title": "Ctrl+Enter baut ein zweites Pattern",
        "text": [
          "Jetzt drückt Mara Ctrl+Enter. Strudel liest den Code noch einmal und baut ein neues Pattern, B, mit dem Filter bei 2000 Hz.",
          "Nichts wird gestoppt. In diesem Augenblick existieren beide Patterns, und dem Scheduler bleibt nur eine kleine Aufgabe: ein <b>Tausch</b>. Er notiert sich, dass B jetzt das aktuelle Pattern ist."
        ],
        "labels": { "m-e": ".lpf(2000)" },
        "metrics": [
          { "label": "Pattern A", "value": "antwortet noch" },
          { "label": "Pattern B", "value": "bereit" }
        ]
      },
      {
        "title": "Die nächste Frage geht an B",
        "text": [
          "Höchstens 50 ms später fragt der Scheduler wieder, und diese Frage geht an Pattern B. Die Uhr hat nicht angehalten, also betrifft die Frage denselben Moment des Songs wie bei A.",
          "B hat keine Position aufzuholen. Es antwortet direkt für diesen <b>Moment im Zyklus</b>, und der Bass läuft weiter, heller."
        ],
        "takeaway": "Gleiche Uhr, neues Pattern. Nichts beginnt neu.",
        "subs": { "out": "hellerer Bass" },
        "labels": { "hb": "Haps, lpf 2000" },
        "metrics": [ { "label": "Uhr", "value": "nie angehalten" } ]
      },
      {
        "title": "Zu hören nach höchstens etwa 0,15 s",
        "text": [
          "Rechne zusammen: höchstens 50 ms bis zur nächsten Frage, plus 0,1 s Lookahead. Die Änderung erreicht die Lautsprecher nach höchstens etwa 0,15 s.",
          "Diese Verzögerung ist die <b>Latenz</b> des Instruments. Sie ist weniger als ein Drittel eines Schlags von 0,5 s, kurz genug, um nach Gehör zu spielen."
        ],
        "takeaway": "Der Scheduler fragt das Pattern, das gerade aktuell ist. Darum kannst du den Code mitten im Song ändern.",
        "metrics": [
          { "label": "Warten auf eine Frage", "value": "≤ 50 ms" },
          { "label": "Lookahead", "value": "+ 100 ms" },
          { "label": "Zu hören nach", "value": "≈ 0,15 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara drückt mitten in Zyklus 12 Ctrl+Enter, mit einem neuen Drum-Pattern. Wo beginnt das neue Pattern?",
        "options": [
          "Mitten in Zyklus 12, genau da, wo der Song gerade ist",
          "Am Anfang seines eigenen Zyklus 0",
          "Am Anfang von Zyklus 13, wenn das alte Pattern fertig ist",
          "Dort, wo der Abspielkopf des alten Patterns gespeichert war"
        ],
        "why": "Die Uhr läuft weiter, und die nächste Frage, zum aktuellen Zeitstück, geht an das neue Pattern. Ein Pattern hat keine eigene Position, also antwortet es für diesen Moment."
      },
      {
        "q": "Stell dir einen Scheduler vor, der nur alle 500 ms fragt, mit demselben Lookahead von 0,1 s. Wie lange dauert es höchstens, bis eine Änderung zu hören ist?",
        "options": [ "Etwa 0,6 s", "Etwa 0,15 s", "Etwa 0,1 s", "Etwa 0,5 s" ],
        "why": "Im schlimmsten Fall kommt die Änderung kurz nach einer Frage: ein ganzes Intervall Warten (500 ms) plus der Lookahead (100 ms). Strudel fragt alle 50 ms, um das bei 0,15 s zu halten."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Jeder angehängte Aufruf fügt dem Ereignis ein Feld hinzu",
    "summary": "Mara schaut in einen Hap ihrer Basslinie und findet eine kleine beschriftete Liste: Jeder Aufruf in der Kette hat einen Eintrag geschrieben, und die Audio-Engine liest sie alle.",
    "nodes": {
      "cNote": { "label": "note", "sub": "note(\"c2 c3 eb2 g2\")", "tag": "Control" },
      "cS": { "label": "s", "sub": ".s(\"sawtooth\")", "tag": "Control" },
      "cLpf": { "label": "lpf", "sub": ".lpf(800)", "tag": "Control" },
      "fNote": { "label": "note: c2" },
      "fS": { "label": "s: sawtooth" },
      "fLpf": { "label": "cutoff: 800" },
      "eng": { "label": "Audio-Engine", "sub": "liest jedes Feld", "tag": "Audio" },
      "a0": { "label": "bd", "sub": "0 s" },
      "a1": { "label": "bd", "sub": "0,5 s" },
      "a2": { "label": "bd", "sub": "1 s" },
      "a3": { "label": "bd", "sub": "1,5 s" },
      "b0": { "label": "n: 0", "sub": "erste Hälfte des Zyklus" },
      "b1": { "label": "n: 1", "sub": "zweite Hälfte des Zyklus" },
      "c0": { "label": "s: bd, n: 0" },
      "c1": { "label": "s: bd, n: 0" },
      "c2": { "label": "s: bd, n: 1" },
      "c3": { "label": "s: bd, n: 1" }
    },
    "edges": { "n-f": "schreibt", "s-f": "ergänzt", "l-f": "ergänzt", "f-e": "ein Objekt" },
    "groups": { "g1": "erster Hap: 0 s bis 0,5 s" },
    "steps": [
      {
        "title": "Was steckt in einem Hap?",
        "text": [
          "Ein Pattern antwortet mit Haps, und jeder Hap hat eine Zeitspanne und einen <b>Wert</b>. Mara schaut sich den Wert des ersten Haps ihrer Basslinie an.",
          "Nach <code>note(\"c2 c3 eb2 g2\")</code> allein hat der Zyklus 4 Haps von 0,5 s. Der Wert des ersten ist eine Liste mit einem einzigen beschrifteten Eintrag: note ist c2."
        ],
        "metrics": [
          { "label": "Haps pro Zyklus", "value": "4" },
          { "label": "Felder in jedem", "value": "1" }
        ]
      },
      {
        "title": ".s(\"sawtooth\") fügt ein zweites Feld hinzu",
        "text": [
          "Der nächste Aufruf in der Kette ändert kein Timing und keine Noten. Er fügt jedem Hap einen weiteren Eintrag hinzu: s ist sawtooth.",
          "Funktionen wie note, s und lpf heißen <b>Controls</b>. Jedes Control schreibt ein benanntes Feld in den Wert des Haps."
        ],
        "metrics": [
          { "label": "Haps pro Zyklus", "value": "4" },
          { "label": "Felder in jedem", "value": "2" }
        ]
      },
      {
        "title": ".lpf(800) fügt ein drittes hinzu",
        "text": [
          "Der Filter-Aufruf macht dasselbe. Ein Detail: lpf speichert seine Zahl unter dem Feldnamen <b>cutoff</b>, der Cutoff-Frequenz des Filters.",
          "Der erste Hap enthält jetzt drei Einträge. Die anderen drei Haps sehen genauso aus, mit c3, eb2 und g2 als note."
        ],
        "metrics": [
          { "label": "Haps pro Zyklus", "value": "4" },
          { "label": "Felder in jedem", "value": "3" }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "Die Audio-Engine liest die Felder",
        "text": [
          "Wenn der Hap fällig ist, gibt der Scheduler dieses Objekt an die <b>Audio-Engine</b>. Sie liest s, um den Sound zu wählen, note für die Tonhöhe, cutoff für den Filter.",
          "Die Engine schlägt Felder nach ihrem Namen nach. Darum ist die Reihenfolge der Effekt-Aufrufe in deinem Code egal: Das Ergebnis ist dasselbe Objekt."
        ],
        "takeaway": "Eine Kette von Controls baut ein Objekt pro Hap. Die Audio-Engine liest es."
      },
      {
        "title": "Das erste Pattern legt den Rhythmus fest",
        "text": [
          "Was, wenn zwei Controls verschiedene Rhythmen haben? In <code>s(\"bd*4\").n(\"0 1\")</code> hat das erste 4 Ereignisse, das zweite 2.",
          "Die <b>Struktur</b>, also wann etwas passiert, kommt vom ersten Pattern. Das spätere fügt nur jedem Schlag, der in es hineinfällt, seinen Wert hinzu: 4 Schläge, mit n 0, 0, 1, 1."
        ],
        "takeaway": "Rhythmus vom ersten Pattern, zusätzliche Felder von den anderen.",
        "metrics": [
          { "label": "s(\"bd*4\")", "value": "4 Ereignisse" },
          { "label": "n(\"0 1\")", "value": "2 Ereignisse" },
          { "label": "Ergebnis", "value": "4 Schläge" }
        ],
        "flows": [ "n: 0", null, "n: 1", null ]
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt s(\"hh*4\").gain(\"1 0.5\"). Was hört sie in einem Zyklus?",
        "options": [
          "4 Hi-Hats: zwei mit gain 1, dann zwei mit gain 0,5",
          "2 Hi-Hats: eine mit gain 1, eine mit gain 0,5",
          "4 Hi-Hats, abwechselnd gain 1 und 0,5",
          "6 Hi-Hats: 4 von s und 2 von gain"
        ],
        "why": "Der Rhythmus kommt vom ersten Pattern: 4 Hi-Hats. gain fügt jeder nur ein Feld hinzu. Die Hi-Hats in der ersten Hälfte des Zyklus bekommen 1, die in der zweiten Hälfte 0,5."
      },
      {
        "q": "Welchen Wert hat der Hap, den s(\"bd\").room(0.5) erzeugt?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Zwei Haps: { s: 'bd' } und { room: 0.5 }",
          "Eine Audiodatei, in die der Reverb schon eingemischt ist",
          "Nur { s: 'bd' }: Effekte werden nicht im Hap gespeichert"
        ],
        "why": "Jedes Control in der Kette fügt demselben Objekt ein benanntes Feld hinzu. Der Klang entsteht später, wenn die Audio-Engine dieses Objekt liest."
      }
    ]
  }
});
