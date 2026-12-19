// Italiano: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Un pattern risponde a domande sul tempo",
    "summary": "Mara si immagina il suo pattern come un nastro con una testina. È un'altra cosa: una regola che sa dire che cosa succede in qualsiasi tratto di tempo, senza ricordare dov'era.",
    "nodes": {
      "sched": {
        "label": "Scheduler",
        "sub": "fa le domande"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 [eb3 g3]\""
      },
      "h0": {
        "label": "c3",
        "sub": "0 → 1/2"
      },
      "h1": {
        "label": "eb3",
        "sub": "1/2 → 3/4"
      },
      "h2": {
        "label": "g3",
        "sub": "3/4 → 1"
      },
      "rule": {
        "label": "Niente testina, niente memoria",
        "sub": "la stessa domanda riceve sempre la stessa risposta"
      }
    },
    "edges": {
      "q": "un intervallo di tempo"
    },
    "groups": {
      "g1": "la risposta"
    },
    "steps": [
      {
        "title": "Non è un nastro",
        "text": [
          "Viene naturale immaginare il pattern di Mara come un nastro: una lista di note con una testina che la percorre e ricorda dov'è.",
          "Strudel funziona in un altro modo. Un pattern è una <b>funzione del tempo</b>: gli dai un tratto di tempo, lui ti dice che cosa succede in quel tratto. Qualcuno deve fare la domanda, e quello è il compito dello scheduler."
        ]
      },
      {
        "title": "Domanda: che cosa succede dal ciclo 0 all'1?",
        "text": [
          "Chiedi al pattern del primo ciclo. Risponde con tre eventi. Strudel chiama un evento <b>hap</b>.",
          "c3 riempie la prima metà del ciclo. Le parentesi comprimono eb3 e g3 nella seconda metà, un quarto ciascuno. In secondi: c3 dura 1 s, gli altri due 0,5 s ciascuno."
        ],
        "labels": {
          "q": "ciclo da 0 a 1?"
        },
        "metrics": [
          {
            "label": "Domanda",
            "value": "ciclo da 0 a 1"
          },
          {
            "label": "Hap nella risposta",
            "value": "3"
          }
        ],
        "flows": [
          null,
          "3 hap"
        ]
      },
      {
        "title": "Un hap è un valore con un inizio e una fine",
        "text": [
          "Ogni hap porta tre cose: che cosa suonare, quando inizia e quando finisce. Inizio e fine insieme sono il suo <b>intervallo di tempo</b>, misurato in cicli.",
          "Niente in un hap dice \"suonami dopo quello prima\". Ogni hap conosce il proprio posto nel tempo."
        ],
        "metrics": [
          {
            "label": "c3",
            "value": "da 0 s a 1 s"
          },
          {
            "label": "eb3",
            "value": "da 1 s a 1,5 s"
          },
          {
            "label": "g3",
            "value": "da 1,5 s a 2 s"
          }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Una domanda più piccola riceve una risposta più piccola",
        "text": [
          "Chiedi solo della seconda metà del ciclo, da 1/2 a 1. La risposta contiene eb3 e g3. c3 non sta in quel tratto, quindi resta fuori.",
          "Chiedere a un pattern di un tratto di tempo si chiama <b>query</b>. Il tratto può essere un ciclo intero, mezzo ciclo o pochi millisecondi."
        ],
        "labels": {
          "q": "ciclo da 1/2 a 1?"
        },
        "metrics": [
          {
            "label": "Domanda",
            "value": "ciclo da 1/2 a 1"
          },
          {
            "label": "Hap nella risposta",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "2 hap"
        ]
      },
      {
        "title": "Il ciclo 7 è facile come il ciclo 0",
        "text": [
          "Ora chiedi del ciclo da 7 a 8, a 14 secondi dall'inizio della musica. Il pattern risponde subito: c3 da 7 a 7 1/2, eb3 fino a 7 3/4, g3 fino a 8.",
          "Non ha suonato prima i cicli da 0 a 6. Ricava la risposta dai numeri della domanda, come una formula. È <b>senza stato</b>: non tiene nessuna posizione."
        ],
        "takeaway": "Un pattern non memorizza nessuna posizione. Puoi chiedere di qualsiasi tratto di tempo in qualsiasi momento.",
        "subs": {
          "h0": "7 → 7 1/2",
          "h1": "7 1/2 → 7 3/4",
          "h2": "7 3/4 → 8"
        },
        "labels": {
          "q": "ciclo da 7 a 8?"
        },
        "metrics": [
          {
            "label": "Domanda",
            "value": "ciclo da 7 a 8"
          },
          {
            "label": "Cicli suonati prima",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "3 hap"
        ]
      },
      {
        "title": "Stessa domanda, stessa risposta",
        "text": [
          "Dato che il pattern non ricorda niente, chiedere due volte dello stesso tratto dà due volte gli stessi hap. Chi programma chiama una cosa così <b>funzione pura</b>.",
          "Una conseguenza l'hai già vista: il caso che si ripete, ciclo dopo ciclo. La prossima lezione mostra la più grande: cambiare il codice mentre la musica suona."
        ],
        "takeaway": "Pattern = una funzione che va da un intervallo di tempo agli hap che ci sono dentro.",
        "labels": {
          "q": "un intervallo qualsiasi"
        }
      }
    ],
    "quiz": [
      {
        "q": "Al pattern \"bd sd\" viene chiesto che cosa succede dal ciclo 99 al 100. Che cosa deve succedere prima?",
        "options": [
          "Niente: calcola la risposta direttamente (bd da 99 a 99 1/2, sd da 99 1/2 a 100)",
          "Deve suonare i cicli da 0 a 98 per arrivare a quella posizione",
          "Deve cercare la posizione 99 in una lista di note memorizzata",
          "Deve aspettare che l'orologio arrivi al ciclo 99"
        ],
        "why": "Un pattern è una funzione del tempo e non tiene nessuna posizione. Si può chiedere direttamente di qualsiasi intervallo di tempo, e la risposta si ricava dall'intervallo stesso."
      },
      {
        "q": "Al pattern \"c3 eb3 g3 bb3\" viene chiesto del tratto da 1/2 a 1 del primo ciclo. Quali hap ci sono nella risposta?",
        "options": [
          "g3 e bb3",
          "c3 e eb3",
          "Tutte e quattro le note",
          "Solo bb3"
        ],
        "why": "Quattro note si dividono il ciclo, un quarto ciascuna. Una query restituisce gli hap dentro l'intervallo chiesto: g3 (da 1/2 a 3/4) e bb3 (da 3/4 a 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Perché puoi cambiare il codice a metà brano",
    "summary": "Mara apre il filtro del basso mentre suona e il beat non inciampa mai: uno scheduler chiede al pattern attuale i prossimi 50 ms, ancora e ancora, e la domanda dopo va semplicemente al pattern nuovo.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "modifica dal vivo"
      },
      "editor": {
        "label": "Editor di codice",
        "sub": "strudel.cc",
        "tag": "REPL"
      },
      "patA": {
        "label": "Pattern A",
        "sub": "basso con .lpf(800)"
      },
      "patB": {
        "label": "Pattern B",
        "sub": "basso con .lpf(2000)"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "chiede ogni 50 ms"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "la linea di basso",
        "tag": "audio"
      }
    },
    "edges": {
      "m-e": "scrive",
      "e-a": "Ctrl+Enter",
      "qa": "prossimi 50 ms?",
      "ha": "hap",
      "s-o": "0,1 s prima",
      "e-b": "Ctrl+Enter",
      "qb": "prossimi 50 ms?",
      "hb": "hap"
    },
    "steps": [
      {
        "title": "Il rompicapo",
        "text": [
          "Il basso di Mara sta suonando. Lei cambia <code>.lpf(800)</code> in <code>.lpf(2000)</code>, preme Ctrl+Enter, e il suono si apre. Il beat non inciampa, non riparte e non salta.",
          "Un lettore musicale dovrebbe fermare il vecchio file e caricarne uno nuovo. Strudel fa un <b>aggiornamento senza stacchi</b>. Il motivo sta nell'ultima lezione: un pattern non tiene nessuna posizione."
        ]
      },
      {
        "title": "Lo scheduler chiede ogni 50 ms",
        "text": [
          "Un pattern da solo non fa nessun suono. Una parte di Strudel chiamata <b>scheduler</b> fa girare un orologio e, ogni 50 millisecondi, fa al pattern attuale una domanda: che cosa succede nella prossima piccola fetta di tempo?",
          "Sono 20 domande al secondo, e 40 per ogni ciclo di 2 s. Ogni risposta è una manciata di hap, spesso nessuno."
        ],
        "metrics": [
          {
            "label": "Una domanda ogni",
            "value": "50 ms"
          },
          {
            "label": "Al secondo",
            "value": "20"
          },
          {
            "label": "Per ciclo",
            "value": "40"
          }
        ]
      },
      {
        "title": "Gli hap sono prenotati 0,1 s prima",
        "text": [
          "Lo scheduler consegna ogni hap al motore audio con un tempo di partenza esatto, circa 0,1 s nel futuro. Questo anticipo è il <b>lookahead</b>.",
          "Dà al browser il tempo di preparare il suono, così ogni nota parte esattamente a tempo anche quando il computer è occupato."
        ],
        "metrics": [
          {
            "label": "Lookahead",
            "value": "0,1 s"
          }
        ]
      },
      {
        "title": "Ctrl+Enter costruisce un secondo pattern",
        "text": [
          "Ora Mara preme Ctrl+Enter. Strudel rilegge il codice e costruisce un pattern nuovo, B, con il filtro a 2000 Hz.",
          "Non si ferma niente. In questo istante esistono tutti e due i pattern, e allo scheduler resta un solo piccolo compito: uno <b>scambio</b>. Si segna che ora il pattern attuale è B."
        ],
        "labels": {
          "m-e": ".lpf(2000)"
        },
        "metrics": [
          {
            "label": "Pattern A",
            "value": "risponde ancora"
          },
          {
            "label": "Pattern B",
            "value": "pronto"
          }
        ]
      },
      {
        "title": "La domanda dopo va a B",
        "text": [
          "Al massimo 50 ms dopo lo scheduler chiede di nuovo, e questa domanda va al pattern B. L'orologio non si è fermato, quindi la domanda riguarda lo stesso momento del brano che avrebbe riguardato per A.",
          "B non ha nessuna posizione da recuperare. Risponde direttamente per quel <b>momento del ciclo</b>, e il basso continua, più brillante."
        ],
        "takeaway": "Stesso orologio, pattern nuovo. Niente riparte.",
        "subs": {
          "out": "basso più brillante"
        },
        "labels": {
          "hb": "hap, lpf 2000"
        },
        "metrics": [
          {
            "label": "Orologio",
            "value": "mai fermato"
          }
        ]
      },
      {
        "title": "Si sente entro circa 0,15 s",
        "text": [
          "Fai la somma: al massimo 50 ms fino alla domanda dopo, più gli 0,1 s di lookahead. Il cambio arriva agli altoparlanti entro circa 0,15 s.",
          "Quel ritardo è la <b>latenza</b> dello strumento. È meno di un terzo di un battito da 0,5 s, abbastanza corto per suonare a orecchio."
        ],
        "takeaway": "Lo scheduler chiede al pattern che è attuale in quel momento. Per questo puoi cambiare il codice a metà brano.",
        "metrics": [
          {
            "label": "Attesa della domanda",
            "value": "≤ 50 ms"
          },
          {
            "label": "Lookahead",
            "value": "+ 100 ms"
          },
          {
            "label": "Si sente entro",
            "value": "≈ 0,15 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara preme Ctrl+Enter a metà del ciclo 12 con un nuovo pattern di batteria. Da dove parte il pattern nuovo?",
        "options": [
          "Da metà del ciclo 12, esattamente dov'è il brano adesso",
          "Dall'inizio del suo ciclo 0",
          "Dall'inizio del ciclo 13, dopo che il vecchio pattern ha finito",
          "Da dove era salvata la testina del vecchio pattern"
        ],
        "why": "L'orologio continua a girare e la domanda dopo, sulla fetta di tempo attuale, va al pattern nuovo. Un pattern non ha una posizione sua, quindi risponde per quel momento."
      },
      {
        "q": "Immagina uno scheduler che chiede solo ogni 500 ms, con lo stesso lookahead di 0,1 s. Qual è l'attesa più lunga prima di sentire un cambio?",
        "options": [
          "Circa 0,6 s",
          "Circa 0,15 s",
          "Circa 0,1 s",
          "Circa 0,5 s"
        ],
        "why": "Nel caso peggiore il cambio arriva appena dopo una domanda: un intervallo intero di attesa (500 ms) più il lookahead (100 ms). Strudel chiede ogni 50 ms per tenerla a 0,15 s."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Ogni chiamata concatenata aggiunge un campo all'evento",
    "summary": "Mara guarda dentro un hap della sua linea di basso e trova una piccola lista con etichette: ogni chiamata della catena ha scritto una voce, e il motore audio le legge tutte.",
    "nodes": {
      "cNote": {
        "label": "note",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "controllo"
      },
      "cS": {
        "label": "s",
        "sub": ".s(\"sawtooth\")",
        "tag": "controllo"
      },
      "cLpf": {
        "label": "lpf",
        "sub": ".lpf(800)",
        "tag": "controllo"
      },
      "fNote": {
        "label": "note: c2"
      },
      "fS": {
        "label": "s: sawtooth"
      },
      "fLpf": {
        "label": "cutoff: 800"
      },
      "eng": {
        "label": "Motore audio",
        "sub": "legge ogni campo",
        "tag": "audio"
      },
      "a0": {
        "label": "bd",
        "sub": "0 s"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "bd",
        "sub": "1 s"
      },
      "a3": {
        "label": "bd",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "n: 0",
        "sub": "prima metà del ciclo"
      },
      "b1": {
        "label": "n: 1",
        "sub": "seconda metà del ciclo"
      },
      "c0": {
        "label": "s: bd, n: 0"
      },
      "c1": {
        "label": "s: bd, n: 0"
      },
      "c2": {
        "label": "s: bd, n: 1"
      },
      "c3": {
        "label": "s: bd, n: 1"
      }
    },
    "edges": {
      "n-f": "scrive",
      "s-f": "aggiunge",
      "l-f": "aggiunge",
      "f-e": "un oggetto"
    },
    "groups": {
      "g1": "primo hap: da 0 s a 0,5 s"
    },
    "steps": [
      {
        "title": "Che cosa c'è dentro un hap?",
        "text": [
          "Un pattern risponde con degli hap, e ogni hap ha un intervallo di tempo e un <b>valore</b>. Mara guarda il valore del primo hap della sua linea di basso.",
          "Dopo il solo <code>note(\"c2 c3 eb2 g2\")</code>, il ciclo ha 4 hap da 0,5 s. Il valore del primo è una lista con una sola voce etichettata: note è c2."
        ],
        "metrics": [
          {
            "label": "Hap per ciclo",
            "value": "4"
          },
          {
            "label": "Campi in ognuno",
            "value": "1"
          }
        ]
      },
      {
        "title": ".s(\"sawtooth\") aggiunge un secondo campo",
        "text": [
          "La chiamata dopo nella catena non cambia né i tempi né le note. Aggiunge un'altra voce a ogni hap: s è sawtooth.",
          "Funzioni come note, s e lpf si chiamano <b>controlli</b>. Ogni controllo scrive un campo con un nome nel valore dell'hap."
        ],
        "metrics": [
          {
            "label": "Hap per ciclo",
            "value": "4"
          },
          {
            "label": "Campi in ognuno",
            "value": "2"
          }
        ]
      },
      {
        "title": ".lpf(800) ne aggiunge un terzo",
        "text": [
          "La chiamata del filtro fa lo stesso. Un dettaglio: lpf salva il suo numero sotto il nome di campo <b>cutoff</b>, la frequenza di taglio del filtro.",
          "Ora il primo hap contiene tre voci. Gli altri tre hap sono uguali, con c3, eb2 e g2 come note."
        ],
        "metrics": [
          {
            "label": "Hap per ciclo",
            "value": "4"
          },
          {
            "label": "Campi in ognuno",
            "value": "3"
          }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "Il motore audio legge i campi",
        "text": [
          "Quando arriva il momento dell'hap, lo scheduler consegna questo oggetto al <b>motore audio</b>. Lui legge s per scegliere il suono, note per l'altezza, cutoff per il filtro.",
          "Il motore cerca i campi per nome. Ecco perché l'ordine delle chiamate degli effetti nel tuo codice non conta: il risultato è lo stesso oggetto."
        ],
        "takeaway": "Una catena di controlli costruisce un oggetto per hap. Il motore audio lo legge."
      },
      {
        "title": "Il primo pattern decide il ritmo",
        "text": [
          "E se due controlli hanno ritmi diversi? In <code>s(\"bd*4\").n(\"0 1\")</code> il primo ha 4 eventi, il secondo 2.",
          "La <b>struttura</b>, cioè quando succedono le cose, viene dal primo pattern. Quello dopo aggiunge solo il suo valore a ogni colpo che cade al suo interno: 4 colpi, con n 0, 0, 1, 1."
        ],
        "takeaway": "Il ritmo dal primo pattern, i campi in più dagli altri.",
        "metrics": [
          {
            "label": "s(\"bd*4\")",
            "value": "4 eventi"
          },
          {
            "label": "n(\"0 1\")",
            "value": "2 eventi"
          },
          {
            "label": "Risultato",
            "value": "4 colpi"
          }
        ],
        "flows": [
          "n: 0",
          null,
          "n: 1",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara suona s(\"hh*4\").gain(\"1 0.5\"). Che cosa sente in un ciclo?",
        "options": [
          "4 hi-hat: due a gain 1, poi due a gain 0.5",
          "2 hi-hat: uno a gain 1, uno a gain 0.5",
          "4 hi-hat, che alternano gain 1 e 0.5",
          "6 hi-hat: 4 da s e 2 da gain"
        ],
        "why": "Il ritmo viene dal primo pattern: 4 hi-hat. gain aggiunge solo un campo a ognuno. Gli hi-hat nella prima metà del ciclo ricevono 1, quelli nella seconda metà 0.5."
      },
      {
        "q": "Qual è il valore dell'hap prodotto da s(\"bd\").room(0.5)?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Due hap: { s: 'bd' } e { room: 0.5 }",
          "Un file audio con il riverbero già mixato dentro",
          "Solo { s: 'bd' }: gli effetti non vengono salvati nell'hap"
        ],
        "why": "Ogni controllo della catena aggiunge un campo con un nome allo stesso oggetto. Il suono viene creato dopo, quando il motore audio legge quell'oggetto."
      }
    ]
  }
});
