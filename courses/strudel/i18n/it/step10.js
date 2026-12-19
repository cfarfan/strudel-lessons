// Italiano: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast e slow cambiano la velocità di tutto il pattern",
    "summary": "Mara accelera e rallenta il suo loop di batteria con una chiamata, poi scopre che il numero dentro la chiamata può essere a sua volta un pattern.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Funzione",
        "sub": ".fast(2)",
        "tag": "funzione"
      },
      "a0": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a1": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "f0": {
        "label": "bd"
      },
      "f1": {
        "label": "hh"
      },
      "f2": {
        "label": "sd"
      },
      "f3": {
        "label": "hh"
      },
      "f4": {
        "label": "bd"
      },
      "f5": {
        "label": "hh"
      },
      "f6": {
        "label": "sd"
      },
      "f7": {
        "label": "hh"
      },
      "s0": {
        "label": "bd",
        "sub": "1 s"
      },
      "s1": {
        "label": "hh",
        "sub": "1 s"
      },
      "p0": {
        "label": "bd"
      },
      "p1": {
        "label": "hh"
      },
      "p2": {
        "label": "sd"
      },
      "p3": {
        "label": "hh"
      },
      "p4": {
        "label": "bd"
      },
      "p5": {
        "label": "hh"
      },
      "p6": {
        "label": "sd"
      },
      "p7": {
        "label": "hh"
      },
      "rule": {
        "label": "Quasi ogni argomento può essere un pattern",
        "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
      }
    },
    "edges": {
      "p-f": "tutto il pattern"
    },
    "groups": {
      "g1": "un ciclo = 2 s",
      "g2": "gli stessi 2 s, con .fast(2)",
      "g3": "gli stessi 2 s, con .slow(2)",
      "g4": "il ciclo dopo = 2 s"
    },
    "steps": [
      {
        "title": "Il loop a velocità normale",
        "text": [
          "Il loop di batteria di base di Mara ha 4 colpi in un ciclo di 2 secondi, quindi a ogni colpo toccano 0,5 s.",
          "Per il build-up del suo set vuole lo stesso loop a un'altra velocità, senza riscriverlo. Lo fa una <b>funzione di pattern</b>: prende un pattern intero e ne restituisce uno cambiato."
        ],
        "metrics": [
          {
            "label": "Colpi in 2 s",
            "value": "4"
          },
          {
            "label": "Un colpo",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".fast(2): il ciclo ci sta due volte",
        "text": [
          "Aggiunge <code>.fast(2)</code> alla fine della riga. <b>fast</b> comprime tutto il pattern in modo che suoni 2 volte in un ciclo.",
          "Gli stessi 2 secondi ora contengono 8 colpi da 0,25 s ciascuno: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          {
            "label": "Colpi in 2 s",
            "value": "8"
          },
          {
            "label": "Un colpo",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": ".slow(2): il ciclo dura il doppio",
        "text": [
          "<b>slow</b> fa il contrario. Con <code>.slow(2)</code> i 4 colpi sono distribuiti su 2 cicli, cioè 4 secondi.",
          "Ora ogni colpo dura 1 s. Nei primi 2 secondi senti solo bd e hh. Il sd e l'ultimo hh arrivano nei 2 secondi dopo."
        ],
        "subs": {
          "fn": ".slow(2)"
        },
        "metrics": [
          {
            "label": "Colpi in 2 s",
            "value": "2"
          },
          {
            "label": "Un colpo",
            "value": "1 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": "Il numero può essere un pattern",
        "text": [
          "Ora scrive <code>.fast(\"&lt;1 2&gt;\")</code>. Le parentesi angolari danno un valore per ciclo, quindi la velocità stessa è un <b>argomento con pattern</b>.",
          "Primo ciclo: velocità 1, 4 colpi. Ciclo dopo: velocità 2, 8 colpi. Poi ricomincia. Ogni 4 secondi sente 12 colpi."
        ],
        "subs": {
          "fn": ".fast(\"<1 2>\")"
        },
        "metrics": [
          {
            "label": "Ciclo 1",
            "value": "4 colpi"
          },
          {
            "label": "Ciclo 2",
            "value": "8 colpi"
          },
          {
            "label": "Ogni 4 s",
            "value": "12 colpi"
          }
        ],
        "flows": [
          null,
          "<1 2>",
          null
        ]
      },
      {
        "title": "Funziona quasi ovunque",
        "text": [
          "Questa è una <b>regola generale di Strudel</b>: dove una funzione prende un numero, quasi sempre prende anche un pattern di numeri.",
          "Quindi <code>.slow(\"&lt;1 2&gt;\")</code> funziona, e funziona anche <code>.lpf(\"&lt;400 2000&gt;\")</code> delle lezioni sui filtri. Una riga di codice può cambiare da sola da un ciclo all'altro."
        ],
        "takeaway": "fast e slow cambiano tutto il pattern. Il loro argomento, come quasi ogni argomento, può essere un pattern."
      }
    ],
    "quiz": [
      {
        "q": "Mara suona s(\"bd sd\").fast(\"<1 3>\"). Quanti colpi sente nel secondo ciclo?",
        "options": [
          "6",
          "2",
          "3",
          "8"
        ],
        "why": "\"<1 3>\" dà un valore per ciclo. Nel secondo ciclo la velocità è 3, quindi i 2 colpi suonano 3 volte: 6 colpi in 2 s."
      },
      {
        "q": "Suona s(\"bd hh sd hh\").slow(4). Quanto dura ogni colpo?",
        "options": [
          "2 s",
          "0,5 s",
          "1 s",
          "0,125 s"
        ],
        "why": "slow(4) stende il ciclo da 2 s a 8 s. I 4 colpi si dividono quegli 8 s in parti uguali: 2 s ciascuno."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux suona una copia cambiata nell'altro orecchio",
    "summary": "Mara inverte una linea di quattro note con rev, poi usa jux per tenere l'originale nell'altoparlante sinistro e la copia invertita in quello destro.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Funzione",
        "sub": ".rev()",
        "tag": "funzione"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "bb3",
        "sub": "0 s"
      },
      "b1": {
        "label": "g3",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "eb3",
        "sub": "1 s"
      },
      "b3": {
        "label": "c3",
        "sub": "1,5 s"
      },
      "spkL": {
        "label": "Altoparlante sinistro",
        "sub": "come scritto",
        "tag": "audio"
      },
      "spkR": {
        "label": "Altoparlante destro",
        "sub": "copia invertita",
        "tag": "audio"
      },
      "rule": {
        "label": ".jux(f)",
        "sub": "sinistra: il pattern · destra: f applicata a una copia"
      }
    },
    "edges": {
      "p-f": "ogni ciclo"
    },
    "groups": {
      "g1": "come scritto: un ciclo = 2 s",
      "g2": "invertito: gli stessi 2 s"
    },
    "steps": [
      {
        "title": "Una linea, uguale nelle due orecchie",
        "text": [
          "Mara suona quattro note di un accordo di do minore settima (Cm7), una dopo l'altra: c3, eb3, g3, bb3. Ne parte una ogni 0,5 s.",
          "I due altoparlanti ricevono esattamente lo stesso suono, quindi la linea sta al centro. Si chiama <b>mono</b>, e per 20 minuti suona piatto."
        ],
        "metrics": [
          {
            "label": "Note per ciclo",
            "value": "4"
          },
          {
            "label": "Una ogni",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".rev() suona ogni ciclo al contrario",
        "text": [
          "Primo strumento: <b>rev</b>, che sta per reverse, inverti. Con <code>.rev()</code> ogni ciclo viene suonato dalla fine all'inizio.",
          "c3 eb3 g3 bb3 diventa bb3 g3 eb3 c3. Sempre 4 note, a 0,5 s di distanza, negli stessi 2 secondi. Si ribalta solo l'ordine dentro il ciclo."
        ],
        "metrics": [
          {
            "label": "Come scritto",
            "value": "c3 eb3 g3 bb3"
          },
          {
            "label": "Invertito",
            "value": "bb3 g3 eb3 c3"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": ".jux(rev): originale a sinistra, invertito a destra",
        "text": [
          "Con <code>.rev()</code> da solo l'originale sparisce. Mara li vuole tutti e due, quindi scrive invece <code>.jux(rev)</code>.",
          "<b>jux</b> fa una copia del pattern, applica la funzione alla copia e manda i due ad altoparlanti diversi: l'originale a sinistra, la copia cambiata a destra."
        ],
        "subs": {
          "fn": ".jux(rev)"
        },
        "labels": {
          "p-f": "una copia"
        },
        "flows": [
          "una copia",
          null,
          null,
          null
        ]
      },
      {
        "title": "Ogni orecchio sente una nota diversa",
        "text": [
          "Guarda un solo momento. A 0 s l'altoparlante sinistro suona c3 mentre il destro suona bb3. A 0,5 s è eb3 contro g3.",
          "Le due orecchie non ricevono mai la stessa cosa nello stesso momento, e il cervello sente quella differenza come spazio. Questa è l'<b>ampiezza stereo</b>, con una sola chiamata in più."
        ],
        "takeaway": "Stesse note, ordine diverso per orecchio: la linea suona larga.",
        "metrics": [
          {
            "label": "A 0 s",
            "value": "c3 | bb3"
          },
          {
            "label": "A 0,5 s",
            "value": "eb3 | g3"
          },
          {
            "label": "A 1 s",
            "value": "g3 | eb3"
          }
        ]
      },
      {
        "title": "jux prende una funzione, non un risultato",
        "text": [
          "Nota che ha scritto <code>rev</code> senza parentesi. Passa a jux la funzione stessa, ed è jux a decidere dove usarla: solo sulla copia di destra.",
          "Una funzione passata così a un'altra funzione si chiama <b>callback</b>. La prossima lezione usa lo stesso trucco con piccole funzioni scritte da te."
        ],
        "takeaway": "rev ribalta ogni ciclo. jux(rev) tiene l'originale a sinistra e mette la copia ribaltata a destra."
      }
    ],
    "quiz": [
      {
        "q": "Mara suona s(\"bd hh sd cp\").jux(rev). Quale suono apre ogni ciclo nell'altoparlante destro?",
        "options": [
          "cp",
          "bd",
          "sd",
          "Niente: l'altoparlante destro è muto"
        ],
        "why": "jux manda la copia cambiata a destra. rev suona il ciclo al contrario, quindi il lato destro fa cp sd hh bd mentre il sinistro fa bd hh sd cp."
      },
      {
        "q": "Sulla stessa riga sostituisce .jux(rev) con .rev(). Che cosa cambia?",
        "options": [
          "Ora i due altoparlanti suonano la linea invertita e l'originale è sparito",
          "Niente: i due sono uguali",
          "L'altoparlante sinistro diventa muto",
          "La linea suona due volte più veloce"
        ],
        "why": ".rev() sostituisce il pattern con la sua versione invertita. È jux la parte che tiene l'originale e separa i due per altoparlante."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off aggiunge una copia in ritardo e cambiata",
    "summary": "Mara dà a una linea di quattro note un'eco che arriva 0,25 s dopo e 7 semitoni più in alto, con una sola chiamata a off.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Funzione",
        "sub": ".off(1/8, …)",
        "tag": "funzione"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "c3",
        "sub": "0,25 s"
      },
      "c1": {
        "label": "eb3",
        "sub": "0,75 s"
      },
      "c2": {
        "label": "g3",
        "sub": "1,25 s"
      },
      "c3": {
        "label": "bb3",
        "sub": "1,75 s"
      },
      "d0": {
        "label": "g3",
        "sub": "0,25 s"
      },
      "d1": {
        "label": "bb3",
        "sub": "0,75 s"
      },
      "d2": {
        "label": "d4",
        "sub": "1,25 s"
      },
      "d3": {
        "label": "f4",
        "sub": "1,75 s"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "linea + copia",
        "tag": "audio"
      },
      "rule": {
        "label": ".off(quanto dopo, che cosa fare alla copia)",
        "sub": ".off(1/4, x => x.add(12)): 0,5 s dopo, un'ottava sopra"
      }
    },
    "edges": {
      "p-f": "una copia"
    },
    "groups": {
      "g1": "la linea: un ciclo = 2 s",
      "g2": "la copia: 0,25 s dopo"
    },
    "steps": [
      {
        "title": "Una linea che vuole una risposta",
        "text": [
          "La linea di Mara ha quattro note, c3 eb3 g3 bb3, una ogni 0,5 s. È corretta e un po' spoglia.",
          "Lei vuole un'<b>eco</b>: a ogni nota risponde un attimo dopo una seconda nota. Scrivere a mano un secondo pattern funzionerebbe, ma c'è un modo più corto."
        ],
        "metrics": [
          {
            "label": "Note per ciclo",
            "value": "4"
          },
          {
            "label": "Una ogni",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "off: una copia, spostata più avanti",
        "text": [
          "<b>off</b> copia il pattern, sposta la copia più avanti nel tempo e la suona sopra l'originale.",
          "Il suo primo argomento dice di quanto ritarda, in cicli. 1/8 di un ciclo di 2 s sono 0,25 s, quindi la copia di c3 parte a 0,25 s, la copia di eb3 a 0,75 s, e così via."
        ],
        "metrics": [
          {
            "label": "Spostamento",
            "value": "1/8 di ciclo"
          },
          {
            "label": "In secondi",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": "x => … dice che cosa fare alla copia",
        "text": [
          "Il secondo argomento è una piccola funzione. <code>x =&gt; x.add(7)</code> si legge: chiama x la copia, e restituisci x con 7 in più. Questa forma corta è una <b>arrow function</b>.",
          "Aggiungere 7 a una nota la sposta 7 semitoni in su. La copia diventa g3 bb3 d4 f4."
        ],
        "subs": {
          "fn": ".off(1/8, x => x.add(7))"
        },
        "metrics": [
          {
            "label": "c3 + 7",
            "value": "g3"
          },
          {
            "label": "eb3 + 7",
            "value": "bb3"
          },
          {
            "label": "g3 + 7",
            "value": "d4"
          },
          {
            "label": "bb3 + 7",
            "value": "f4"
          }
        ],
        "flows": [
          "+7"
        ]
      },
      {
        "title": "Linea e copia suonano insieme",
        "text": [
          "Agli altoparlanti arrivano tutti e due gli strati. La copia cade esattamente tra le note della linea, quindi ogni 0,25 s parte una nota nuova: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Due linee che entrano così l'una nei vuoti dell'altra si <b>incastrano</b>. Mara ha scritto quattro note e ne sente otto."
        ],
        "takeaway": "off = il pattern, più una copia in ritardo e cambiata.",
        "metrics": [
          {
            "label": "Note scritte",
            "value": "4"
          },
          {
            "label": "Note che senti per ciclo",
            "value": "8"
          }
        ],
        "flows": [
          "la linea",
          "la copia"
        ]
      },
      {
        "title": "Due manopole: quanto dopo, e quale cambio",
        "text": [
          "Puoi cambiare tutti e due gli argomenti. <code>.off(1/4, x =&gt; x.add(12))</code> risponde 0,5 s dopo e un'ottava sopra.",
          "La funzione può fare tutto quello che può fare un pattern. Questo fa di off uno <b>strumento per sovrapporre</b> in generale: una riga di codice, due voci."
        ],
        "takeaway": "off(tempo, x =&gt; …): tempo è il ritardo in cicli, la funzione è il cambio fatto alla copia."
      }
    ],
    "quiz": [
      {
        "q": "Mara suona note(\"c3 g3\".off(1/4, x => x.add(12))). Quando parte la copia della prima nota, e che nota è?",
        "options": [
          "A 0,5 s, c4",
          "A 0,25 s, c4",
          "A 0,5 s, g3",
          "A 0 s, c4"
        ],
        "why": "Il primo argomento è il ritardo in cicli: 1/4 di 2 s sono 0,5 s. La funzione aggiunge 12 semitoni, un'ottava: c3 diventa c4."
      },
      {
        "q": "In .off(1/8, x => x.add(7)), che cos'è x?",
        "options": [
          "La copia del pattern che off sta per spostare",
          "Il numero 7",
          "Il ritardo, 1/8 di ciclo",
          "Gli altoparlanti"
        ],
        "why": "off passa una copia del pattern alla tua funzione. x è solo il nome che dai a quella copia; quello che la funzione restituisce è ciò che suona in ritardo."
      }
    ]
  }
});
