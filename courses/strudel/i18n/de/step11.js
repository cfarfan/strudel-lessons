// Deutsch: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Zufällig, aber jedes Mal gleich",
    "summary": "Mara lässt den Zufall einige ihrer Hi-Hats weglassen und verändern und lernt, warum das „zufällige“ Ergebnis bei jedem Start des Sets identisch ist.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"hh*8\")" },
      "dice": { "label": "Zufall", "sub": "weglassen: 50 % pro Schlag", "tag": "Funktion" },
      "cyc": { "label": "Uhr", "sub": "jetzt: Zyklus 3" },
      "h0": { "label": "hh" },
      "h1": { "label": "hh" },
      "h2": { "label": "hh" },
      "h3": { "label": "hh" },
      "h4": { "label": "hh" },
      "h5": { "label": "hh" },
      "h6": { "label": "hh" },
      "h7": { "label": "hh" },
      "r0": { "label": "hh", "sub": "spielt" },
      "r1": { "label": "hh", "sub": "spielt" },
      "r2": { "label": "hh", "sub": "spielt" },
      "r3": { "label": "hh", "sub": "fällt weg" },
      "r4": { "label": "hh", "sub": "spielt" },
      "r5": { "label": "hh", "sub": "spielt" },
      "r6": { "label": "hh", "sub": "spielt" },
      "r7": { "label": "hh", "sub": "fällt weg" }
    },
    "edges": { "p-d": "8 Schläge", "d-h": "behalten oder weglassen", "c-d": "die Zeit" },
    "groups": { "g1": "Zyklus 3 = 2 s", "g2": "wieder Zyklus 3, nach Stopp und Neustart" },
    "steps": [
      {
        "title": "Acht Hi-Hats, alle gleich",
        "text": [
          "Maras Hi-Hat-Zeile ist <code>s(\"hh*8\")</code>: 8 Schläge pro Zyklus, einer alle 0,25 s, jeden Zyklus, 20 Minuten lang. Das klingt wie eine Maschine.",
          "Ein Schlagzeuger würde einige Schläge weglassen. Mara will <b>Abwechslung</b>, ohne jeden Zyklus von Hand zu tippen. Schau auf einen Zyklus ihres Sets, Zyklus 3."
        ],
        "metrics": [
          { "label": "Hi-Hats pro Zyklus", "value": "8" },
          { "label": "Eine alle", "value": "0,25 s" }
        ]
      },
      {
        "title": "Ein Fragezeichen wirft pro Schlag eine Münze",
        "text": [
          "Sie fügt ein Zeichen hinzu: <code>s(\"hh*8?\")</code>. Das <b>?</b> gibt jedem Schlag eine Chance von 50 %, wegzufallen.",
          "In dem Zyklus, der hier gezeichnet ist, sind 4 der 8 Hi-Hats weg. Ein anderer Zyklus verliert andere Hi-Hats, mal 3, mal 5. Im Schnitt die Hälfte."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "spielt",
          "h1": "fällt weg",
          "h2": "spielt",
          "h3": "fällt weg",
          "h4": "fällt weg",
          "h5": "spielt",
          "h6": "spielt",
          "h7": "fällt weg"
        },
        "metrics": [
          { "label": "Chance wegzufallen", "value": "50 %" },
          { "label": "Zu hören in diesem Zyklus", "value": "4 von 8" }
        ],
        "flows": [ null, "4 übrig" ]
      },
      {
        "title": ".degradeBy(0.2): Wähl, wie viel",
        "text": [
          "Die Hälfte ist viel. Die Funktion <b>degradeBy</b> macht dasselbe mit einer Menge, die du wählst: <code>.degradeBy(0.2)</code> lässt 20 % der Schläge weg.",
          "Bei 8 Hi-Hats pro Zyklus fallen in den meisten Zyklen 1 oder 2 weg. Im String kannst du dasselbe als <code>\"hh*8?0.2\"</code> schreiben."
        ],
        "subs": { "pat": "s(\"hh*8\").degradeBy(0.2)", "dice": "weglassen: 20 % pro Schlag", "h1": "spielt", "h4": "spielt" },
        "metrics": [
          { "label": "Chance wegzufallen", "value": "20 %" },
          { "label": "Zu hören in diesem Zyklus", "value": "6 von 8" }
        ],
        "flows": [ null, "6 übrig" ]
      },
      {
        "title": "Die Würfel lesen die Uhr",
        "text": [
          "Hier ist die Überraschung. Strudel würfelt nicht bei jedem Durchlauf neu. Es berechnet jede „zufällige“ Entscheidung aus der Zeit: welcher Zyklus und wo darin. Das ist <b>wiederholbarer Zufall</b>.",
          "Stopp mit Ctrl+. und starte neu: Zyklus 3 lässt genau dieselben Hi-Hats weg. Was Mara geprobt hat, hört auch das Publikum."
        ],
        "takeaway": "Gleicher Code + gleicher Zyklus = gleiches „zufälliges“ Ergebnis.",
        "metrics": [
          { "label": "Probe, Zyklus 3", "value": "6 von 8" },
          { "label": "Heute Abend, Zyklus 3", "value": "dieselben 6" }
        ],
        "flows": [ "Zyklus 3", "gleiche Lücken" ]
      },
      {
        "title": ".sometimes: Schläge ändern, alle behalten",
        "text": [
          "Zufall kann Schläge auch verändern und behalten. <code>.sometimes(x =&gt; x.speed(2))</code> wendet die Funktion auf etwa die Hälfte der Schläge an.",
          "Diese Hi-Hats spielen mit doppelter Geschwindigkeit, also klingen sie kürzer und höher. <b>sometimes</b> ist genauso wiederholbar: Dieselben Hi-Hats ändern sich jedes Mal, wenn nach einem Neustart Zyklus 3 kommt."
        ],
        "takeaway": "? und degradeBy lassen Schläge weg, sometimes verändert sie. Alle drei geben im selben Zyklus dasselbe Ergebnis.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "ändern: 50 % pro Schlag",
          "h0": "speed 2",
          "h1": "speed 1",
          "h2": "speed 2",
          "h3": "speed 1",
          "h4": "speed 1",
          "h5": "speed 2",
          "h6": "speed 2",
          "h7": "speed 1"
        },
        "labels": { "d-h": "ändern oder nicht" },
        "metrics": [
          { "label": "Hi-Hats zu hören", "value": "8 von 8" },
          { "label": "Geändert in diesem Zyklus", "value": "4" }
        ],
        "flows": [ "Zyklus 3", "4 ändern" ]
      }
    ],
    "quiz": [
      {
        "q": "Bei der Probe ließ s(\"cp*8?\") am Anfang von Zyklus 10 eine Lücke, die Mara liebte. Heute Abend startet sie das Set von vorn, mit demselben Code. Was passiert in Zyklus 10?",
        "options": [
          "Dieselbe Lücke: Die zufälligen Entscheidungen hängen nur von der Zeit ab",
          "Wahrscheinlich etwas anderes: Jeder Durchlauf würfelt neu",
          "Gar keine Lücken: Nach dem ersten Durchlauf ist der Zufall abgeschaltet",
          "Es hängt davon ab, wie schnell ihr Laptop ist"
        ],
        "why": "Strudel berechnet „zufällige“ Werte aus der Position in der Zeit. Derselbe Code, nach demselben Zyklus gefragt, gibt bei jedem Durchlauf dieselbe Antwort."
      },
      {
        "q": "Sie spielt s(\"cp*16\").degradeBy(0.25). Wie viele Claps hört sie im Schnitt etwa pro Zyklus?",
        "options": [ "12", "4", "16", "8" ],
        "why": "degradeBy(0.25) lässt 25 % der Ereignisse weg. Ein Viertel von 16 ist 4, also bleiben etwa 12. Die genaue Zahl schwankt von Zyklus zu Zyklus."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Einen von vier Zyklen ändern",
    "summary": "Mara fügt ein Drum-Fill hinzu, das alle 8 Sekunden von selbst kommt: lastOf lässt drei Zyklen in Ruhe und ändert den vierten.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"bd hh sd hh\")" },
      "fn": { "label": "Funktion", "sub": ".lastOf(4, x => x.fast(2))", "tag": "Funktion" },
      "k0": { "label": "1. Zyklus", "sub": "4 Schläge" },
      "k1": { "label": "2. Zyklus", "sub": "4 Schläge" },
      "k2": { "label": "3. Zyklus", "sub": "4 Schläge" },
      "k3": { "label": "4. Zyklus", "sub": "4 Schläge" },
      "z0": { "label": "bd", "sub": "0,25 s" },
      "z1": { "label": "hh", "sub": "0,25 s" },
      "z2": { "label": "sd", "sub": "0,25 s" },
      "z3": { "label": "hh", "sub": "0,25 s" },
      "z4": { "label": "bd", "sub": "0,25 s" },
      "z5": { "label": "hh", "sub": "0,25 s" },
      "z6": { "label": "sd", "sub": "0,25 s" },
      "z7": { "label": "hh", "sub": "0,25 s" },
      "rule": { "label": "Zyklen zählen, einen ändern", "sub": ".lastOf(8, x => x.rev()): jeder 8. Zyklus rückwärts, einmal pro 16 s" }
    },
    "edges": { "p-f": "jeden Zyklus", "f-l": "nur den 4.", "f-f": "nur den 1." },
    "groups": { "g1": "4 Zyklen = 8 s", "g2": "im 4. Zyklus: 2 s" },
    "steps": [
      {
        "title": "Vier Zyklen, alle gleich",
        "text": [
          "Maras Drum-Loop spielt in jedem Zyklus dieselben 4 Schläge: 16 Schläge in 8 Sekunden, nirgends ein Orientierungspunkt.",
          "Schlagzeuger markieren das Ende einer Gruppe von Takten mit einem <b>Fill</b>: einer kurzen, dichteren Variation, die sagt: „Jetzt beginnt etwas Neues.“ Mara will eins, ohne jedes Mal die Tastatur anzufassen."
        ],
        "metrics": [
          { "label": "4 Zyklen", "value": "8 s" },
          { "label": "Schläge", "value": "16" }
        ]
      },
      {
        "title": "lastOf(4, …) wählt den vierten",
        "text": [
          "<b>lastOf</b> nimmt eine Anzahl und eine Funktion. Es zählt die Zyklen in Vierergruppen und wendet die Funktion nur auf den letzten jeder Gruppe an.",
          "Die Zyklen 1 bis 3 laufen unberührt durch. Der 4. geht durch <code>x =&gt; x.fast(2)</code>, die Pfeilfunktion, die du von off kennst."
        ],
        "subs": { "k3": "8 Schläge" },
        "metrics": [
          { "label": "Unberührt", "value": "3 Zyklen" },
          { "label": "Geändert", "value": "1 Zyklus" }
        ],
        "flows": [ null, "fast(2)" ]
      },
      {
        "title": "Das Fill: 8 Schläge in 2 Sekunden",
        "text": [
          "Im 4. Zyklus spielt der Loop im <b>doppelten Tempo</b>: zweimal bd hh sd hh, 8 Schläge von 0,25 s.",
          "Dann beginnt das Zählen von vorn, und drei ruhige Zyklen folgen. Das Fill kommt alle 4 × 2 s = 8 s wieder. Eine Gruppe von 4 Zyklen hat jetzt 4 + 4 + 4 + 8 = 20 Schläge."
        ],
        "takeaway": "lastOf(4, f): drei Zyklen wie geschrieben, der vierte durch f.",
        "metrics": [
          { "label": "Fill alle", "value": "8 s" },
          { "label": "Schläge pro 8 s", "value": "20" }
        ]
      },
      {
        "title": "firstOf(4, …) wählt den ersten",
        "text": [
          "<b>firstOf</b> ist das Spiegelbild: gleiche Anzahl, gleiche Funktion, angewandt auf den ersten von je 4 Zyklen.",
          "Jetzt eröffnet der dichte Zyklus jede Gruppe, und drei ruhige folgen. Nimm lastOf, um in einen Wechsel hineinzuführen, und firstOf, um einen anzukündigen."
        ],
        "subs": { "fn": ".firstOf(4, x => x.fast(2))", "k0": "8 Schläge", "k3": "4 Schläge" },
        "metrics": [
          { "label": "Geändert", "value": "1. von 4" },
          { "label": "Schläge pro 8 s", "value": "20" }
        ],
        "flows": [ "fast(2)" ]
      },
      {
        "title": "Jede Anzahl, jede Funktion",
        "text": [
          "Beide Argumente sind frei. <code>.lastOf(8, x =&gt; x.rev())</code> spielt jeden 8. Zyklus rückwärts, einmal pro 16 Sekunden.",
          "Hörer empfinden Musik in Gruppen von 4 oder 8 Zyklen, den <b>Phrasen</b>. Mit einer Zeile markiert Maras Loop seine eigenen Phrasen, während ihre Hände mit etwas anderem beschäftigt sind."
        ],
        "takeaway": "firstOf und lastOf zählen Zyklen und ändern einen von je n. Ein Fill, das sich selbst spielt.",
        "subs": { "fn": ".lastOf(n, x => …)", "k0": "4 Schläge", "k3": "geändert" }
      }
    ],
    "quiz": [
      {
        "q": "Mara schreibt s(\"bd sd\").lastOf(8, x => x.fast(2)) im Standardtempo (ein Zyklus = 2 s). Wie oft kommt der schnelle Zyklus?",
        "options": [ "Alle 16 s", "Alle 8 s", "Alle 2 s", "Alle 4 s" ],
        "why": "lastOf(8, …) ändert einen von je 8 Zyklen. Acht Zyklen von 2 s sind 16 s."
      },
      {
        "q": "Sie spielt s(\"bd sd\").firstOf(3, x => x.fast(2)). Wie viele Schläge gibt es in den ersten 3 Zyklen?",
        "options": [ "8", "6", "12", "10" ],
        "why": "Nur der erste von je 3 Zyklen wird verdoppelt: 4 Schläge, dann 2, dann 2. Das macht 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Eine Schablone über einem Pattern: struct und mask",
    "summary": "Mara legt ein zweites, sehr einfaches Pattern wie eine Schablone über ihren Akkord: struct gibt dem Akkord einen Rhythmus, mask schaltet ganze Zyklen an und aus.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "note(\"[c3,eb3,g3]\")" },
      "fn": { "label": "Schablone", "sub": ".struct(\"x ~ x x\")", "tag": "Funktion" },
      "out": { "label": "Lautsprecher", "sub": "was durchkommt", "tag": "Audio" },
      "a": { "label": "c-Moll-Akkord: c3 eb3 g3", "sub": "die ganzen 2 s gehalten" },
      "b0": { "label": "x", "sub": "0 s" },
      "b1": { "label": "~", "sub": "0,5 s" },
      "b2": { "label": "x", "sub": "1 s" },
      "b3": { "label": "x", "sub": "1,5 s" },
      "c0": { "label": "Akkord", "sub": "0,5-s-Slot" },
      "c1": { "label": "Stille", "sub": "0,5 s" },
      "c2": { "label": "Akkord", "sub": "0,5-s-Slot" },
      "c3": { "label": "Akkord", "sub": "0,5-s-Slot" },
      "ma0": { "label": "1. Zyklus", "sub": "Akkord, Pause, Akkord, Akkord" },
      "ma1": { "label": "2. Zyklus", "sub": "Akkord, Pause, Akkord, Akkord" },
      "mb0": { "label": "1", "sub": "durchlassen" },
      "mb1": { "label": "0", "sub": "sperren" },
      "mc0": { "label": "3 Akkorde", "sub": "0 s bis 2 s" },
      "mc1": { "label": "Stille", "sub": "2 s bis 4 s" },
      "rule": { "label": "struct: Die Schablone bestimmt, WANN · mask: Sie bestimmt, OB", "sub": "die Noten kommen immer aus dem Pattern darunter" }
    },
    "edges": {},
    "groups": { "g1": "ein Zyklus = 2 s", "g2": "zwei Zyklen = 4 s" },
    "steps": [
      {
        "title": "Ein Akkord ohne Rhythmus",
        "text": [
          "Mara spielt einen c-Moll-Akkord: c3, eb3 und g3 zusammen. So geschrieben klingt er einmal pro Zyklus und hält die ganzen 2 Sekunden.",
          "Die Noten stimmen, aber nichts bewegt sich. Sie will, dass derselbe Akkord in einem <b>Rhythmus</b> schlägt, und sie will die drei Noten nicht für jeden Schlag neu tippen."
        ],
        "metrics": [
          { "label": "Akkorde pro Zyklus", "value": "1" },
          { "label": "Länge", "value": "2 s" }
        ]
      },
      {
        "title": "struct: ein Rhythmus aus x und ~",
        "text": [
          "<b>struct</b> nimmt ein zweites Pattern, das gar keine Noten enthält, nur einen Rhythmus. Ein <code>x</code> heißt „hier beginnt etwas“, ein <code>~</code> heißt „hier nichts“.",
          "<code>.struct(\"x ~ x x\")</code> schneidet den Zyklus in 4 Slots von 0,5 s: Schlag, Pause, Schlag, Schlag."
        ],
        "metrics": [
          { "label": "Slots", "value": "4 × 0,5 s" },
          { "label": "x", "value": "3" },
          { "label": "~", "value": "1" }
        ]
      },
      {
        "title": "Der Akkord scheint durch die Löcher",
        "text": [
          "Denk dir den Rhythmus als <b>Schablone</b>, die über dem Akkord liegt. Wo ein x steht, kommt der Akkord durch. Wo ein ~ steht, nicht.",
          "Die Lautsprecher spielen den Akkord bei 0 s, 1 s und 1,5 s, jedes Mal in seinem eigenen Slot von 0,5 s. Die Noten kommen aus dem ersten Pattern, das Timing aus der Schablone."
        ],
        "takeaway": "struct behält die Noten und ersetzt den Rhythmus.",
        "metrics": [
          { "label": "Akkorde pro Zyklus", "value": "3" },
          { "label": "Ein Slot", "value": "0,5 s" }
        ],
        "flows": [ "Akkord", null, null ]
      },
      {
        "title": "mask: eine Schablone für ganze Zyklen",
        "text": [
          "<b>mask</b> nutzt 1 und 0 auf dieselbe Art, fügt aber keinen Rhythmus hinzu. Es entscheidet nur, ob das, was schon da ist, durchdarf: 1 lässt es durch, 0 sperrt es.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> hat einen Wert pro Zyklus. Die Akkorde spielen 2 s lang, dann 2 s Stille, und so weiter."
        ],
        "subs": { "pat": "Akkord + Rhythmus", "fn": ".mask(\"<1 0>\")" },
        "metrics": [
          { "label": "Zyklus 1", "value": "3 Akkorde" },
          { "label": "Zyklus 2", "value": "0 Akkorde" }
        ]
      },
      {
        "title": "Zwei Schablonen, zwei Fragen",
        "text": [
          "Beide Funktionen legen ein einfaches An/Aus-Pattern über ein anderes Pattern. struct beantwortet, <em>wann</em> etwas passiert. mask beantwortet, <em>ob</em> es passiert.",
          "So bleiben <b>Rhythmus und Noten getrennt</b>: Mara kann den Akkord ändern und den Rhythmus behalten oder den Rhythmus ändern und den Akkord behalten, indem sie einen String ändert."
        ],
        "takeaway": "struct(\"x ~ x x\") gibt einen Rhythmus vor. mask(\"&lt;1 0&gt;\") lässt ihn durch oder macht ihn stumm."
      }
    ],
    "quiz": [
      {
        "q": "Mara spielt note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Was hört sie in einem Zyklus von 2 s?",
        "options": [
          "Drei Bassnoten von 0,5 s, mit Stille von 1 s bis 1,5 s",
          "Eine Bassnote, die 2 s dauert",
          "Vier Bassnoten von 0,5 s",
          "Drei Bassnoten, die sich die 2 s gleichmäßig teilen"
        ],
        "why": "struct gibt der Note seinen Rhythmus vor. Vier Slots von 0,5 s: x, x, ~, x. Die Note klingt in den drei x-Slots, und der dritte Slot bleibt still."
      },
      {
        "q": "Sie hängt .mask(\"<1 1 1 0>\") an ihre Kick s(\"bd*4\"). Was passiert?",
        "options": [
          "Die Kick spielt 3 Zyklen lang (6 s) und ist dann 1 Zyklus lang (2 s) stumm",
          "Die Kick spielt in jedem Zyklus 3 ihrer 4 Schläge",
          "Die Kick bekommt einen neuen Rhythmus aus 3 Schlägen",
          "Die Kick spielt nur in jedem 4. Zyklus"
        ],
        "why": "Die spitzen Klammern geben einen Wert pro Zyklus. mask lässt das Pattern durch, wo der Wert 1 ist, und sperrt es, wo er 0 ist. Es fügt nie Schläge hinzu und verschiebt keine."
      }
    ]
  }
});
