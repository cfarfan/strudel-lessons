// Italiano: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "La forma dell'onda è il colore del suono",
    "summary": "Il basso di Mara suona senza nessun sample. Un synth disegna un'onda dal vivo, e scegliendo tra quattro forme d'onda il basso passa da morbido a brillante.",
    "nodes": {
      "pat": {
        "label": "Linea di basso",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "pattern"
      },
      "osc": {
        "label": "Oscillatore",
        "sub": "onda triangolare",
        "tag": "synth"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "un basso morbido",
        "tag": "audio"
      },
      "sine": {
        "label": "sine",
        "sub": "pura"
      },
      "tri": {
        "label": "triangle",
        "sub": "morbida · di base"
      },
      "sq": {
        "label": "square",
        "sub": "vuota"
      },
      "saw": {
        "label": "sawtooth",
        "sub": "la più brillante"
      }
    },
    "edges": {},
    "groups": {
      "shapes": "forme d'onda"
    },
    "steps": [
      {
        "title": "Una nota senza suono suona lo stesso",
        "text": [
          "La linea di basso di Mara è <code>note(\"c2 c3 eb2 g2\")</code>. Non ha mai indicato un suono, eppure suona, con un timbro morbido.",
          "Quando una nota non ha un suono, Strudel usa un <b>synth</b>: un suono calcolato dal vivo invece che letto da una registrazione."
        ],
        "metrics": [
          {
            "label": "Suono indicato",
            "value": "nessuno"
          },
          {
            "label": "Note",
            "value": "4 × 0,5 s"
          }
        ],
        "flows": [
          "c2",
          "timbro morbido"
        ]
      },
      {
        "title": "Un oscillatore ripete una piccola onda",
        "text": [
          "Il cuore del synth è un <b>oscillatore</b>. Disegna una piccola onda ancora e ancora, e la nota dice quante volte: per c2, circa 65 volte al secondo (65 Hz).",
          "Non c'è nessun file audio, quindi non c'è niente da scaricare e niente da aspettare."
        ],
        "subs": {
          "osc": "65 onde al secondo"
        },
        "metrics": [
          {
            "label": "c2",
            "value": "65 Hz"
          },
          {
            "label": "File da scaricare",
            "value": "0"
          }
        ],
        "flows": [
          "onda"
        ]
      },
      {
        "title": "Le forme rotonde suonano dolci",
        "text": [
          "La forma di quell'onda è il colore del suono. Una <b>sine</b> (sinusoide) è perfettamente rotonda: un solo tono puro, come un fischio.",
          "Una triangle (triangolare) ha degli spigoli, che aggiungono un po' di grinta. È ancora morbida, ed è quella di base: l'onda che Mara ha sentito finora."
        ],
        "subs": {
          "osc": "onda triangolare"
        },
        "metrics": [
          {
            "label": "sine",
            "value": "pura"
          },
          {
            "label": "triangle",
            "value": "morbida"
          }
        ],
        "flows": [
          "di base"
        ]
      },
      {
        "title": "Le forme spigolose suonano brillanti",
        "text": [
          "I salti bruschi in un'onda aggiungono <b>armonici</b>: toni più deboli e più acuti impilati sopra la nota. Più armonici, suono più brillante.",
          "Una square (quadra) suona vuota, come un vecchio videogioco. Una sawtooth (dente di sega) ha più armonici di tutte: è la più brillante e ronzante delle quattro."
        ],
        "takeaway": "Da dolce a brillante: sine, triangle, square, sawtooth.",
        "metrics": [
          {
            "label": "square",
            "value": "vuota"
          },
          {
            "label": "sawtooth",
            "value": "la più brillante"
          }
        ],
        "flows": [
          "vuota",
          "la più brillante"
        ]
      },
      {
        "title": "Provale tutte e quattro, una per ciclo",
        "text": [
          "La forma si sceglie con <code>.s()</code>, la stessa funzione che indica i sample. Mara le fa andare a turno: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Le parentesi angolari danno una forma per ciclo, quindi in 4 cicli (8 s) ha sentito la stessa linea di basso in tutte e quattro le <b>forme d'onda</b>."
        ],
        "subs": {
          "osc": "forma nuova ogni 2 s",
          "out": "4 colori in 8 s"
        },
        "metrics": [
          {
            "label": "Forme",
            "value": "4"
          },
          {
            "label": "Ognuna",
            "value": "2 s"
          },
          {
            "label": "Sentite tutte in",
            "value": "8 s"
          }
        ],
        "flows": [
          "ciclo 1",
          "ciclo 2",
          "ciclo 3",
          "ciclo 4"
        ]
      },
      {
        "title": "Mara sceglie la sawtooth",
        "text": [
          "Un basso deve farsi sentire in mezzo alla batteria, quindi Mara tiene la più brillante: <code>.s(\"sawtooth\")</code>.",
          "Adesso ronza quasi troppo. Va bene così: un'onda brillante dà agli effetti del prossimo passo qualcosa da scolpire. Il <b>basso sawtooth</b> resta per tutto il suo set."
        ],
        "takeaway": "Un synth non ha bisogno di file. La forma della sua onda decide quanto suona brillante.",
        "subs": {
          "osc": "onda a dente di sega",
          "out": "un basso brillante"
        },
        "metrics": [
          {
            "label": "Suono del basso",
            "value": "sawtooth"
          },
          {
            "label": "File da scaricare",
            "value": "0"
          }
        ],
        "flows": [
          "sawtooth",
          "c2",
          "timbro brillante"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La linea solista di un'amica, note(\"c4 e4 g4\").s(\"sine\"), suona troppo semplice. Vuole la versione più ronzante e brillante. Che cosa deve cambiare?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          "Togliere del tutto .s(\"sine\")",
          "Scrivere le note un'ottava sopra"
        ],
        "why": "La brillantezza viene dagli armonici, e la sawtooth ne ha più di tutte. Togliere .s() dà la triangle di base, che è morbida."
      },
      {
        "q": "Mara scrive note(\"g2 g3\") e nient'altro. Che cosa sente?",
        "options": [
          "Due note suonate da un synth a onda triangolare",
          "Niente, perché non ha indicato un suono",
          "Due note suonate da un sample di pianoforte",
          "Due note suonate da una sawtooth, l'ultimo suono che ha usato"
        ],
        "why": "Una nota senza suono ripiega sul synth di base, un'onda triangolare. Ogni pattern parte da zero: non ricorda un .s() precedente."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Quattro numeri danno forma al volume di ogni nota",
    "summary": "Il basso sawtooth di Mara si accende e si spegne come una luce. Un inviluppo di quattro numeri, attack, decay, sustain e release, trasforma la stessa onda in un pluck o in un pad.",
    "nodes": {
      "osc": {
        "label": "Sawtooth",
        "sub": "note di basso da 0,5 s",
        "tag": "synth"
      },
      "env": {
        "label": "Inviluppo",
        "sub": "volume nel tempo",
        "tag": "inviluppo"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "acceso, poi spento",
        "tag": "audio"
      },
      "a": {
        "label": "attack",
        "sub": "sale"
      },
      "d": {
        "label": "decay",
        "sub": "scende"
      },
      "s": {
        "label": "sustain",
        "sub": "tiene"
      },
      "r": {
        "label": "release",
        "sub": "sfuma"
      }
    },
    "edges": {},
    "groups": {
      "life": "finché dura la nota: 0,5 s"
    },
    "steps": [
      {
        "title": "Ogni nota è un blocco piatto",
        "text": [
          "Il basso sawtooth di Mara suona quattro note da 0,5 s. Ognuna si accende a tutto volume e, 0,5 s dopo, si spegne. Suona rigido, come un cicalino.",
          "Lei vuole che ogni nota abbia una <b>forma</b> sua: un inizio, un mezzo e una fine."
        ],
        "metrics": [
          {
            "label": "Ogni nota",
            "value": "0,5 s"
          },
          {
            "label": "Forma",
            "value": "piatta"
          }
        ],
        "flows": [
          "acceso / spento"
        ]
      },
      {
        "title": "Un inviluppo disegna il volume nel tempo",
        "text": [
          "Un <b>inviluppo</b> alza e abbassa il volume durante ogni singola nota. Ha quattro fasi, sempre in quest'ordine: attack, decay, sustain, release.",
          "Le iniziali gli danno il nome: ADSR. Ogni fase è un numero."
        ],
        "subs": {
          "out": "note con una forma"
        },
        "metrics": [
          {
            "label": "Fasi",
            "value": "4"
          },
          {
            "label": "Nome",
            "value": "ADSR"
          }
        ],
        "flows": [
          "nota piatta",
          "nota con forma"
        ]
      },
      {
        "title": "L'attack sale, il decay scende",
        "text": [
          "<code>.attack(.1)</code>: la nota ci mette 0,1 s a salire dal silenzio al volume pieno. Un <b>attack</b> più lungo dà un inizio più morbido.",
          "<code>.decay(.1)</code>: da quel picco ci mette 0,1 s a scendere a un livello di riposo. Tutti e due i numeri sono tempi, in secondi."
        ],
        "subs": {
          "a": "0,1 s · al massimo",
          "d": "0,1 s · al riposo"
        },
        "metrics": [
          {
            "label": "attack",
            "value": "0,1 s"
          },
          {
            "label": "decay",
            "value": "0,1 s"
          },
          {
            "label": "Usati finora",
            "value": "0,2 di 0,5 s"
          }
        ]
      },
      {
        "title": "Il sustain è un livello, non un tempo",
        "text": [
          "<code>.sustain(.5)</code> è quello diverso dagli altri: è il <b>livello di riposo</b>, da 0 (muto) a 1 (pieno). Qui: metà volume.",
          "La nota resta a quel livello finché non finisce. Attack e decay hanno usato 0,2 s degli 0,5 s, quindi riposa per gli altri 0,3 s."
        ],
        "takeaway": "Tre tempi e un livello: solo il sustain non è in secondi.",
        "subs": {
          "s": "livello 0,5 · tenuto per 0,3 s"
        },
        "metrics": [
          {
            "label": "sustain",
            "value": "livello 0,5"
          },
          {
            "label": "Tenuto",
            "value": "0,5 − 0,2 = 0,3 s"
          }
        ]
      },
      {
        "title": "Il release sfuma dopo la fine della nota",
        "text": [
          "<code>.release(.2)</code>: quando gli 0,5 s sono finiti, al suono servono altri 0,2 s per sfumare nel silenzio. Quella coda è il <b>release</b>.",
          "Quindi ogni nota si sente per 0,5 + 0,2 = 0,7 s, e la sua coda si sovrappone all'inizio di quella dopo."
        ],
        "subs": {
          "r": "0,2 s · sfuma"
        },
        "metrics": [
          {
            "label": "release",
            "value": "0,2 s"
          },
          {
            "label": "Si sente per",
            "value": "0,5 + 0,2 = 0,7 s"
          }
        ],
        "flows": [
          "coda"
        ]
      },
      {
        "title": "Un pluck: niente attack, niente sustain",
        "text": [
          "I quattro numeri stanno in una sola chiamata, nello stesso ordine: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara prova <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 parte a volume pieno, e sustain 0 lascia scendere il decay fino al silenzio. Ogni nota è un <b>pluck</b> di 0,1 s, come una corda pizzicata."
        ],
        "subs": {
          "a": "0 s · immediato",
          "d": "0,1 s · fino a 0",
          "s": "livello 0 · muto",
          "r": "niente da sfumare",
          "out": "pluck corti"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": "0 : .1 : 0 : .1"
          },
          {
            "label": "Il suono dura",
            "value": "0,1 s"
          }
        ],
        "flows": [
          "pluck"
        ]
      },
      {
        "title": "Un pad: attack lento, release lungo",
        "text": [
          "Ora il contrario: <code>.adsr(\".3:.1:.8:1\")</code>. Ogni nota cresce per 0,3 s e sfuma per un secondo intero dopo la fine, così le code si confondono l'una nell'altra. Quel tappeto morbido è un <b>pad</b>.",
          "Stessa sawtooth, stesse note. È cambiato solo l'inviluppo."
        ],
        "takeaway": "Attack, decay e release sono tempi. Il sustain è un livello. Insieme danno forma a ogni nota.",
        "subs": {
          "a": "0,3 s · cresce",
          "d": "0,1 s",
          "s": "livello 0,8 · tenuto per 0,1 s",
          "r": "1 s · sfuma a lungo",
          "out": "un tappeto morbido"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": ".3 : .1 : .8 : 1"
          },
          {
            "label": "Si sente per",
            "value": "0,5 + 1 = 1,5 s"
          }
        ],
        "flows": [
          "pad"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un accordo dura 4 s e ha .adsr(\"1:.2:.6:2\"). Quanto tempo dopo l'inizio dell'accordo il suono è sparito del tutto?",
        "options": [
          "6 s",
          "4 s",
          "3,8 s",
          "7,2 s"
        ],
        "why": "Attack, decay e sustain avvengono tutti mentre la nota dura (4 s). Il release si aggiunge dopo la fine: 4 + 2 = 6 s."
      },
      {
        "q": "Mara vuole che ogni nota di basso colpisca subito e si spenga in fretta, ben prima che finisca il suo slot da 0,5 s. Quale inviluppo fa questo?",
        "options": [
          ".adsr(\"0:.1:0:.1\")",
          ".adsr(\".4:.1:1:.1\")",
          ".adsr(\"0:.1:1:1\")"
        ],
        "why": "Attack 0 dà il colpo immediato. Sustain 0 vuol dire che il decay scende fino al silenzio invece di fermarsi a un livello, quindi la nota è finita dopo 0,1 s."
      }
    ]
  }
});
