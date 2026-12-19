// Deutsch: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Ein Tiefpassfilter schließt die Tür vor den Höhen",
    "summary": "Maras Sägezahn-Bass schnarrt zu sehr. Eine Zahl, der Cutoff eines Tiefpassfilters, entscheidet, wie viel von den Höhen durchkommt: von dumpf bis hell.",
    "nodes": {
      "osc": { "label": "Sägezahn-Bass", "sub": "viele Obertöne", "tag": "Synth" },
      "lpf": { "label": "Tiefpassfilter", "sub": "Cutoff: 800 Hz", "tag": "Effekt" },
      "out": { "label": "Lautsprecher", "sub": "hell und schnarrend", "tag": "Audio" },
      "f1": { "label": "0–200", "sub": "laut" },
      "f2": { "label": "200–400", "sub": "laut" },
      "f3": { "label": "400–800", "sub": "laut" },
      "f4": { "label": "800–2000", "sub": "laut" },
      "f5": { "label": "2000–5000", "sub": "laut" },
      "f6": { "label": "5000+", "sub": "laut" }
    },
    "edges": {},
    "groups": { "spec": "was im Klang steckt, von tief nach hoch (Hz)" },
    "steps": [
      {
        "title": "Der Bass schnarrt zu sehr",
        "text": [
          "Maras Sägezahn-Bass spielt tiefe Noten: c2 liegt bei etwa 65 Hz. Aber ein Sägezahn trägt auch Obertöne weit über der Note, bis in die Tausende Hz.",
          "Diese Höhen sind das Schnarren. Der ganze Bereich, von tief bis hoch, heißt das <b>Spektrum</b> des Klangs. Im Moment erreicht alles davon die Lautsprecher."
        ],
        "metrics": [
          { "label": "Note c2", "value": "65 Hz" },
          { "label": "Obertöne", "value": "bis 5000 Hz und mehr" }
        ],
        "flows": [ "Tiefen", "Höhen" ]
      },
      {
        "title": ".lpf(800) lässt die Tiefen durch",
        "text": [
          "Sie fügt <code>.lpf(800)</code> hinzu, einen <b>Tiefpassfilter</b>. Tiefen gehen hindurch. Alles über 800 Hz wird leiser gedreht, umso mehr, je höher es liegt.",
          "Es ist eine Tür, die sich vor einem lauten Raum schließt: Das Wummern kommt noch durch, das Zischen bleibt drinnen."
        ],
        "takeaway": "Die Zahl ist der Cutoff in Hz: Darunter kommt durch, darüber wird leiser.",
        "subs": { "out": "warm, weniger Schnarren", "f1": "kommt durch", "f2": "kommt durch", "f3": "kommt durch", "f4": "leiser", "f5": "leiser", "f6": "leiser" },
        "metrics": [
          { "label": "Cutoff", "value": "800 Hz" },
          { "label": "Klang", "value": "warm" }
        ],
        "flows": [ "Tiefen", "Höhen", "Tiefen" ]
      },
      {
        "title": "200: Die Tür ist zu",
        "text": [
          "Sie senkt den <b>Cutoff</b> auf 200: <code>.lpf(200)</code>. Jetzt kommt nur der tiefste Teil durch.",
          "Der Bass wird zu einem dumpfen Brummen. Es klingt, als stündest du vor dem Club bei geschlossener Tür: Du spürst den Bass und hörst sonst nichts."
        ],
        "subs": { "lpf": "Cutoff: 200 Hz", "out": "dumpf", "f2": "leiser", "f3": "leiser" },
        "metrics": [
          { "label": "Cutoff", "value": "200 Hz" },
          { "label": "Klang", "value": "dumpf" }
        ],
        "flows": [ "tiefste Tiefen" ]
      },
      {
        "title": "5000: Die Tür steht weit offen",
        "text": [
          "Jetzt andersherum: <code>.lpf(5000)</code>. Fast das ganze Spektrum kommt durch, und der Bass ist wieder <b>hell</b>, fast so schnarrend wie ganz ohne Filter.",
          "Niedrige Zahl, dunkler Klang. Hohe Zahl, heller Klang. Mara geht für einen warmen Bass zurück auf 800."
        ],
        "subs": { "lpf": "Cutoff: 5000 Hz", "out": "hell", "f2": "kommt durch", "f3": "kommt durch", "f4": "kommt durch", "f5": "kommt durch" },
        "metrics": [
          { "label": "Cutoff", "value": "5000 Hz" },
          { "label": "Klang", "value": "hell" }
        ],
        "flows": [ "Tiefen", "Höhen" ]
      },
      {
        "title": "Der Cutoff kann ein Pattern sein",
        "text": [
          "Die Zahl kann auch Mini-Notation sein. <code>.lpf(\"&lt;400 2000&gt;\")</code> gibt einen Cutoff pro Zyklus: 2 s dunkel bei 400, dann 2 s heller bei 2000.",
          "Die Tür öffnet und schließt sich von selbst, alle 4 s. Das ist Maras erster <b>bewegter Filter</b>, der Klang eines Aufbaus."
        ],
        "takeaway": "Niedriger Cutoff = dunkel, hoher Cutoff = hell, und der Cutoff kann sich mit der Zeit ändern.",
        "subs": { "lpf": "400, dann 2000 Hz", "out": "dunkel, dann hell", "f3": "an und aus", "f4": "an und aus", "f5": "leiser" },
        "metrics": [
          { "label": "Zyklus 1", "value": "400 Hz" },
          { "label": "Zyklus 2", "value": "2000 Hz" },
          { "label": "Wiederholt sich alle", "value": "4 s" }
        ],
        "flows": [ "400", "2000" ]
      }
    ],
    "quiz": [
      {
        "q": "Mara legt .lpf(300) auf ihre Hi-Hats: s(\"hh*8\").lpf(300). Eine Hi-Hat besteht fast nur aus hohen Frequenzen. Was passiert?",
        "options": [
          "Die Hi-Hats verschwinden fast: Wenig von ihrem Klang liegt unter 300 Hz",
          "Die Hi-Hats werden heller und schärfer",
          "Nichts ändert sich, weil Filter nur bei Synths wirken",
          "Die Hi-Hats spielen in einer tieferen Tonhöhe"
        ],
        "why": "Ein Tiefpassfilter dreht leiser, was über dem Cutoff liegt. Von einem Klang, der fast ganz über 300 Hz liegt, bleibt sehr wenig. Filter wirken auf Samples wie auf Synths, und sie ändern die Tonhöhe nicht."
      },
      {
        "q": "Ihr Bass hat .lpf(\"<300 3000>\"), und ein Zyklus dauert 2 s. Was hört sie?",
        "options": [
          "Einen dumpfen Zyklus, dann einen hellen, immer abwechselnd",
          "Eine gleitende Fahrt von 300 auf 3000 Hz in jedem Zyklus",
          "Jede Note wechselt zwischen dumpf und hell"
        ],
        "why": "Spitze Klammern geben einen Wert pro Zyklus, also ist der Cutoff 2 s lang 300 und die nächsten 2 s 3000. Der Wechsel ist ein Sprung, kein Gleiten."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Du wählst die Effekte, Strudel wählt die Reihenfolge",
    "summary": "Mara hängt drei Effekte an ihren Bass und fragt sich, ob die Reihenfolge zählt. Sie zählt nicht: Strudel führt sie immer in seiner eigenen Reihenfolge aus, und jeden Effekt gibt es nur einmal.",
    "nodes": {
      "ca": { "label": "Mara schreibt", "sub": ".pan(0).lpf(800).gain(.8)", "tag": "REPL" },
      "card": { "label": "Einstellungen einer Note", "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }", "tag": "Werte" },
      "cb": { "label": "Andersherum", "sub": ".gain(.8).lpf(800).pan(0)", "tag": "REPL" },
      "osc": { "label": "Bass", "sub": "sawtooth", "tag": "Synth" },
      "gain": { "label": "gain", "sub": "0,8" },
      "lpf": { "label": "lpf", "sub": "800 Hz" },
      "dist": { "label": "distort", "sub": "ungenutzt" },
      "pan": { "label": "pan", "sub": "0 = links" },
      "out": { "label": "Lautsprecher", "sub": "linke Seite", "tag": "Audio" }
    },
    "edges": {},
    "groups": { "chain": "Strudels Reihenfolge" },
    "steps": [
      {
        "title": "Drei Effekte, geschrieben, wie sie ihr einfielen",
        "text": [
          "Mara formt ihren Bass mit drei <b>Effekten</b>: <code>.pan(0)</code> schickt ihn auf den linken Lautsprecher, <code>.lpf(800)</code> nimmt das Schnarren weg, <code>.gain(.8)</code> dreht ihn etwas leiser.",
          "Sie hat pan zuerst geschrieben. Geht der Klang zuerst durch pan? Würde eine andere Reihenfolge anders klingen?"
        ],
        "metrics": [
          { "label": "Effekte", "value": "3" },
          { "label": "Geschrieben", "value": "pan, lpf, gain" }
        ],
        "flows": [ "welche Reihenfolge?" ]
      },
      {
        "title": "Strudel hat seine eigene Reihenfolge",
        "text": [
          "Nein. In Strudel stehen die Effekte in einer festen Reihe, der <b>Signalkette</b>, und jeder Klang läuft von links nach rechts hindurch: erst gain, dann lpf, und pan kurz vor dem Ende.",
          "Effekte, die sie nicht verlangt hat, wie distort, werden übersprungen."
        ],
        "metrics": [
          { "label": "Geschrieben", "value": "pan, lpf, gain" },
          { "label": "Gespielt", "value": "gain, lpf, pan" }
        ],
        "flows": [ "Bass", null, null, null, null ]
      },
      {
        "title": "Rückwärts geschrieben klingt es gleich",
        "text": [
          "Sie probiert es andersherum: <code>.gain(.8).lpf(800).pan(0)</code>. Beide Zeilen führen in dieselbe Kette, an derselben Stelle.",
          "Die zwei Versionen sind fürs Ohr <b>identisch</b>. Sie kann Effekte in der Reihenfolge schreiben, die sich am besten liest."
        ],
        "takeaway": "Die Reihenfolge, in der du Effekte schreibst, ändert den Klang nicht.",
        "metrics": [
          { "label": "Version 1", "value": "gain, lpf, pan" },
          { "label": "Version 2", "value": "gain, lpf, pan" }
        ],
        "flows": [ "pan, lpf, gain", "gain, lpf, pan" ]
      },
      {
        "title": "Warum: Jeder Aufruf trägt nur einen Wert ein",
        "text": [
          "<code>.lpf(800)</code> filtert nichts auf der Stelle. Es schreibt eine <b>Einstellung</b> auf die Note: cutoff = 800. <code>.gain(.8)</code> schreibt gain = 0.8, und so weiter.",
          "Drei Einstellungen auf einer Karte sind in jeder Reihenfolge dieselbe Karte. Die Kette liest die Karte später, in ihrer eigenen Reihenfolge."
        ],
        "metrics": [
          { "label": "Einstellungen auf der Note", "value": "3" },
          { "label": "Plätze pro Effekt", "value": "1" }
        ],
        "flows": [ "3 Werte", "3 Werte", "cutoff 800" ]
      },
      {
        "title": "Die Falle: Ein zweites lpf ersetzt das erste",
        "text": [
          "Mara will filtern, verzerren, dann noch einmal filtern: <code>.lpf(200).distort(3).lpf(2000)</code>. Aber die Note hat nur <b>einen Platz</b> für den Cutoff.",
          "Die 2000 überschreibt die 200. Die Kette filtert einmal, bei 2000 Hz, und verzerrt dann. Jeder Effekt wirkt einmal pro Pattern."
        ],
        "takeaway": "Du wählst die Effekte und ihre Werte. Strudel legt die Reihenfolge fest, und jeder Effekt zählt einmal.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "ungenutzt",
          "pan": "ungenutzt",
          "out": "ein Filter"
        },
        "metrics": [
          { "label": ".lpf(200)", "value": "überschrieben" },
          { "label": "Angewandte Filter", "value": "1, nicht 2" }
        ],
        "flows": [ "200, 2000", "cutoff 2000" ]
      }
    ],
    "quiz": [
      {
        "q": "Klingen s(\"hh*8\").pan(1).gain(.5) und s(\"hh*8\").gain(.5).pan(1) fürs Ohr verschieden?",
        "options": [
          "Nein: Strudel wendet in beiden gain vor pan an",
          "Ja: Das erste verteilt mit pan, bevor es die Lautstärke senkt",
          "Ja: Nur der zuletzt geschriebene Effekt wird angewandt"
        ],
        "why": "Jeder Aufruf speichert nur einen Wert auf dem Ereignis. Die Signalkette läuft dann in ihrer eigenen festen Reihenfolge, in der gain vor pan kommt."
      },
      {
        "q": "Mara schreibt s(\"bd*4\").gain(.5).gain(1). Wie laut ist die Bassdrum?",
        "options": [
          "gain 1: Der zweite Wert ersetzt den ersten",
          "gain 0,5: Der erste Wert gewinnt",
          "gain 1,5: Die zwei Werte werden addiert"
        ],
        "why": "Es gibt einen Platz pro Effekt. Rufst du denselben Effekt in einem Pattern zweimal auf, überschreibt das den früheren Wert."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay und Reverb sind geteilte Räume",
    "summary": "Mara gibt ihrer Melodie einen großen Saal und ihren Drums einen kleinen Raum, und eins von beiden verliert: Reverb und Delay teilen sich alle Patterns auf demselben Orbit.",
    "nodes": {
      "mel": { "label": "Melodie", "sub": ".room(.8).roomsize(8)", "tag": "Pattern" },
      "drums": { "label": "Drums", "sub": ".room(.2).roomsize(1)", "tag": "Pattern" },
      "rev1": { "label": "Reverb", "sub": "Größe 8: ein großer Saal", "tag": "Effekt" },
      "del1": { "label": "Delay", "sub": "Echos", "tag": "Effekt" },
      "rev2": { "label": "Reverb", "sub": "Größe 1: ein kleiner Raum", "tag": "Effekt" },
      "del2": { "label": "Delay", "sub": "frei", "tag": "Effekt" },
      "out": { "label": "Lautsprecher", "sub": "Melodie im Saal", "tag": "Audio" }
    },
    "edges": {},
    "groups": { "o1": "Orbit 1 (der Standard)", "o2": "Orbit 2" },
    "steps": [
      {
        "title": "Ein großer Saal für die Melodie",
        "text": [
          "Mara will, dass ihre Klaviermelodie schwebt. <code>.room(.8)</code> schickt sie in einen <b>Reverb</b>, den Klang eines Raums, und <code>.roomsize(8)</code> macht aus diesem Raum einen großen Saal.",
          "<code>.delay(.5)</code> schickt sie außerdem in ein Delay, das sie als Echos wiederholt."
        ],
        "metrics": [
          { "label": "room", "value": "0,8" },
          { "label": "roomsize", "value": "8" },
          { "label": "delay", "value": "0,5" }
        ],
        "flows": [ "Send .8", "Send .5", "Saal", "Echos" ]
      },
      {
        "title": "Sie leben außerhalb des Patterns",
        "text": [
          "Ein Filter gehört zu einem Pattern. Reverb und Delay nicht: Strudel hält von jedem eins in einer Box, die <b>Orbit</b> heißt, und jedes Pattern beginnt auf Orbit 1.",
          "Ein Pattern entscheidet nur, wie viel von sich es hineinschickt: 0,8 in den Reverb, 0,5 ins Delay."
        ],
        "metrics": [
          { "label": "Orbit 1", "value": "1 Reverb + 1 Delay" },
          { "label": "Patterns darauf", "value": "1" }
        ],
        "flows": [ "Send .8", "Send .5" ]
      },
      {
        "title": "Die Drums kommen in denselben Raum",
        "text": [
          "Für die Drums will Mara das Gegenteil: einen Hauch von einem kleinen, engen Raum. Sie schreibt <code>.room(.2).roomsize(1)</code>.",
          "Auch die Drums sind auf Orbit 1. Ihr Klang und ihr Wunsch nach Größe 1 gehen an <b>denselben Reverb</b>, den die Melodie nutzt."
        ],
        "metrics": [
          { "label": "Orbit 1", "value": "1 Reverb + 1 Delay" },
          { "label": "Patterns darauf", "value": "2" }
        ],
        "flows": [ "Größe 8", "Größe 1" ]
      },
      {
        "title": "Die Falle: Ein Raum kann nicht zwei Größen haben",
        "text": [
          "Wie viel es hineinschickt, entscheidet jedes Pattern selbst. Die Größe des Raums nicht: Ein Reverb hat <b>eine Größe</b>.",
          "Die Melodie verlangt 8, und die Drums verlangen 1. Beide können es nicht bekommen, und das Ergebnis ist unvorhersehbar: Der Saal kann zusammenfallen, oder die Drums gehen darin unter."
        ],
        "subs": { "rev1": "Größe 8 oder Größe 1?", "out": "eins von beiden verliert" },
        "metrics": [
          { "label": "Verlangte Größen", "value": "8 und 1" },
          { "label": "Reverbs", "value": "1" }
        ],
        "flows": [ "Größe 8", "Größe 1", "?" ]
      },
      {
        "title": ".orbit(2): ein eigener Raum",
        "text": [
          "Mara fügt den Drums <code>.orbit(2)</code> hinzu. Das verschiebt sie auf einen zweiten Orbit, mit <b>eigenem Reverb und Delay</b>.",
          "Jetzt behält die Melodie ihren Saal der Größe 8 auf Orbit 1, und die Drums bekommen ihren kleinen Raum der Größe 1 auf Orbit 2."
        ],
        "takeaway": "Ein Reverb und ein Delay pro Orbit. Verschiedene Einstellungen brauchen verschiedene Orbits.",
        "subs": { "rev1": "Größe 8: ein großer Saal", "out": "Saal + enge Drums", "drums": "jetzt mit .orbit(2)" },
        "metrics": [
          { "label": "Orbit 1", "value": "Melodie, Größe 8" },
          { "label": "Orbit 2", "value": "Drums, Größe 1" }
        ],
        "flows": [ "Größe 8", "Größe 1", "Saal", "kleiner Raum" ]
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt drei Patterns mit $:, und keins davon hat .orbit(). Alle drei nutzen .room(). Wie viele Reverbs laufen?",
        "options": [
          "Einer, den sich alle drei teilen",
          "Drei, einer pro Pattern",
          "Keiner, bis sie .orbit(1) hinzufügt"
        ],
        "why": "Jedes Pattern beginnt auf Orbit 1, und ein Orbit hat genau einen Reverb und ein Delay. Alle drei Patterns schicken in denselben."
      },
      {
        "q": "Ihr Bass hat .delay(\".5:.25\") und ihre Hi-Hats haben .delay(\".5:.125\"): zwei verschiedene Echozeiten. Die Echos klingen falsch. Was behebt das?",
        "options": [
          ".orbit(2) an eins der zwei Patterns hängen",
          "Den Delay-Pegel von beiden auf 1 erhöhen",
          ".delay() vor die anderen Effekte schreiben"
        ],
        "why": "Beide Patterns teilen sich das eine Delay von Orbit 1, und ein Delay hat eine Echozeit. Verschiebst du ein Pattern auf einen anderen Orbit, bekommt es ein eigenes Delay."
      }
    ]
  }
});
