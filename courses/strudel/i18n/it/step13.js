// Italiano: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Guarda quello che senti",
    "summary": "Tre pattern suonano insieme e uno ha un suono aspro. Mara usa l'evidenziazione, un pianoroll, uno scope e i colori per vedere quale riga fa quale suono.",
    "nodes": {
      "drums": {
        "label": "Batteria",
        "sub": "s(\"bd*4, [~ cp]*2\")"
      },
      "bass": {
        "label": "Basso",
        "sub": "note(\"c2 c3 eb2 g2\")"
      },
      "mel": {
        "label": "Melodia",
        "sub": "n(\"0 2 4 7\")"
      },
      "b0": {
        "label": "c2"
      },
      "b1": {
        "label": "c3"
      },
      "b2": {
        "label": "eb2"
      },
      "b3": {
        "label": "g2"
      },
      "m0": {
        "label": "0"
      },
      "m1": {
        "label": "2"
      },
      "m2": {
        "label": "4"
      },
      "m3": {
        "label": "7"
      },
      "scope": {
        "label": "Scope",
        "sub": "forma d'onda del basso",
        "tag": "disegno"
      },
      "roll": {
        "label": "Pianoroll",
        "sub": "note della melodia",
        "tag": "disegno"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "il mix",
        "tag": "audio"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Tre righe, un solo suono mescolato",
        "text": [
          "Mara ha batteria, basso e melodia che girano. Qualcosa nel mix ha un suono aspro, e dagli altoparlanti i tre pattern le arrivano come un suono solo.",
          "Sul palco ha pochi secondi per trovare la riga colpevole. Strudel aiuta con un <b>riscontro visivo</b>: modi per vedere sullo schermo che cosa sta facendo ogni pattern in questo momento."
        ],
        "metrics": [
          {
            "label": "Pattern che suonano",
            "value": "3"
          },
          {
            "label": "Quello aspro",
            "value": "?"
          }
        ],
        "flows": [
          "batteria",
          "basso",
          "melodia"
        ]
      },
      {
        "title": "L'editor illumina quello che sta suonando",
        "text": [
          "Il primo strumento è sempre acceso. Mentre un pattern suona, l'editor mette un bordo intorno al pezzo di ogni stringa tra virgolette che sta suonando in quel momento. Questa è l'<b>evidenziazione</b>.",
          "A mezzo secondo dall'inizio del ciclo, il bordo sta su <code>c3</code> nel basso e su <code>2</code> nella melodia. Salta in avanti a tempo con la musica."
        ],
        "metrics": [
          {
            "label": "Tempo nel ciclo",
            "value": "0,5 s"
          },
          {
            "label": "Il basso suona",
            "value": "c3"
          },
          {
            "label": "La melodia suona",
            "value": "2 = eb"
          }
        ]
      },
      {
        "title": "._pianoroll() disegna le note",
        "text": [
          "Mara aggiunge <code>._pianoroll()</code> alla melodia. Proprio sotto quel pattern nel codice compare un piccolo disegno: il tempo scorre da sinistra a destra, le note più acute stanno più in alto. Quell'immagine è un <b>pianoroll</b>.",
          "Il trattino basso vuol dire \"disegnalo qui, dentro il codice\". Senza, <code>.pianoroll()</code> disegna sullo sfondo della pagina."
        ]
      },
      {
        "title": "._scope() disegna l'onda sonora",
        "text": [
          "Sul basso aggiunge <code>._scope()</code>. Uno <b>scope</b> mostra la forma d'onda di quel solo pattern: la forma reale del suono che va agli altoparlanti.",
          "Il basso sawtooth disegna una fila di denti aguzzi. Un pianoroll ti dice quali note suonano. Uno scope ti dice come suonano."
        ]
      },
      {
        "title": ".color() distingue i pattern",
        "text": [
          "Con tre pattern, i bordi e i disegni si somigliano. <code>.color(\"cyan\")</code> sul basso e <code>.color(\"magenta\")</code> sulla melodia danno a ogni pattern il suo <b>colore</b> per l'evidenziazione e per il disegno.",
          "Scrivi <code>.color()</code> prima della chiamata che disegna, così il disegno lo prende."
        ],
        "subs": {
          "scope": "basso: cyan",
          "roll": "melodia: magenta"
        },
        "metrics": [
          {
            "label": "Basso",
            "value": "cyan"
          },
          {
            "label": "Melodia",
            "value": "magenta"
          }
        ]
      },
      {
        "title": "Trovato: è il basso",
        "text": [
          "Ora Mara ascolta il suono aspro e guarda. Il pianoroll della melodia non mostra niente di strano. Lo scope del basso mostra denti alti e aguzzi a ogni nota. La melodia e la batteria sono innocenti.",
          "Abbassa a 800 il numero in <code>.lpf(3000)</code> su quella sola riga e preme Ctrl+Enter. Chi suona dal vivo lo chiama <b>leggere lo schermo</b>."
        ],
        "takeaway": "L'evidenziazione mostra quando, un pianoroll mostra quali note, uno scope mostra il suono, i colori mostrano di chi.",
        "subs": {
          "bass": "troppo brillante",
          "out": "risolto"
        },
        "metrics": [
          {
            "label": "Quello aspro",
            "value": "il basso"
          },
          {
            "label": "Soluzione",
            "value": "1 modifica"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara vuole vedere le note del solo pattern di basso, disegnate proprio sotto quel pattern nel codice. Che cosa gli aggiunge?",
        "options": [
          "._pianoroll()",
          ".pianoroll()",
          "._scope()",
          ".color(\"cyan\")"
        ],
        "why": "Un pianoroll disegna le note. La variante con il trattino basso disegna dentro il codice, sotto il pattern a cui è attaccata. Senza il trattino basso il disegno va sullo sfondo della pagina."
      },
      {
        "q": "Un clap nel mix è troppo forte e stanno suonando quattro pattern. Qual è il modo più veloce per trovare la riga da cui arriva senza cambiare la musica?",
        "options": [
          "Guardare quale parte del codice si illumina ogni volta che suona il clap",
          "Premere Ctrl+. e suonare i pattern uno per uno",
          "Aggiungere ._scope() a ogni pattern e confrontare le forme",
          "Cancellare righe finché il clap sparisce"
        ],
        "why": "L'editor evidenzia il pezzo di mini-notation che sta suonando in questo momento. È sempre acceso, non richiede altro codice e non interrompe la musica."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Un live set è fatto di piccole mosse, una alla volta",
    "summary": "Mara suona il suo set di 20 minuti con tre righe di codice e una manciata di modifiche minuscole: far entrare una parte, aprire un filtro, silenziare una parte, e fermare. Un cambio per ogni Ctrl+Enter rende ogni errore facile da annullare.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "una modifica"
      },
      "editor": {
        "label": "Editor di codice",
        "sub": "3 righe di codice",
        "tag": "REPL"
      },
      "drums": {
        "label": "Batteria",
        "sub": "_$: muta"
      },
      "bass": {
        "label": "Basso",
        "sub": "_$: muto"
      },
      "mel": {
        "label": "Melodia",
        "sub": "$: piano, do minore"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "la sala",
        "tag": "audio"
      },
      "undo": {
        "label": "Suona male?",
        "sub": "Ctrl+Z, poi Ctrl+Enter: torna la versione di prima"
      },
      "recap": {
        "label": "Ora sai",
        "sub": "scrivere pattern · scegliere suoni e note · dargli forma con gli effetti · trasformarli · cambiare tutto dal vivo"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Tutto il set sta in una schermata",
        "text": [
          "I 20 minuti di stasera sono tre righe: batteria, basso e melodia, tutte in do minore. Mara non scrive musica nuova sul palco. Guida quello che c'è già.",
          "Parte con batteria e basso silenziati da <code>_$:</code> e solo la melodia di pianoforte che suona. Il suo piano è una lista di piccole modifiche, ognuna una <b>mossa</b>."
        ],
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "0:00"
          },
          {
            "label": "Parti che suonano",
            "value": "1 su 3"
          }
        ],
        "flows": [
          null,
          "melodia"
        ]
      },
      {
        "title": "Mossa 1: fai entrare la batteria",
        "text": [
          "Al minuto 2 cancella un carattere, il trattino basso davanti alla riga di batteria, e preme Ctrl+Enter.",
          "Entro circa 0,15 s cassa, clap e hi-hat entrano, a tempo con la melodia. Trasformare <code>_$:</code> in <code>$:</code> è un <b>unmute</b>: la mossa più piccola che esista."
        ],
        "subs": {
          "drums": "$: kit TR-909"
        },
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "2:00"
          },
          {
            "label": "Parti che suonano",
            "value": "2 su 3"
          }
        ],
        "flows": [
          "cancella _",
          null,
          "batteria"
        ]
      },
      {
        "title": "Mossa 2: aggiungi il basso",
        "text": [
          "Al minuto 5 fa lo stesso sulla seconda riga. Il basso sawtooth entra sotto un filtro passa-basso a 800 Hz, quindi suona scuro e rotondo.",
          "Ora suonano tutte e tre le parti. Una parte sopra un'altra è uno <b>strato</b>, e aggiungerli uno alla volta è il modo in cui un set cresce."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 800"
        },
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "5:00"
          },
          {
            "label": "Parti che suonano",
            "value": "3 su 3"
          }
        ],
        "flows": [
          "cancella _",
          null,
          "basso"
        ]
      },
      {
        "title": "Mossa 3: apri il filtro",
        "text": [
          "Al minuto 9 la sala ha bisogno di più energia. Cambia un numero: <code>.lpf(800)</code> diventa <code>.lpf(2000)</code>.",
          "Nessuna parte nuova, nessuna nota nuova. Il basso diventa solo più brillante, e tutti sentono la spinta. Cambiare un valore di un pattern che sta suonando è un <b>ritocco</b>."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 2000"
        },
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "9:00"
          },
          {
            "label": "Filtro del basso",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "800 → 2000",
          null,
          "più brillante"
        ]
      },
      {
        "title": "Mossa 4: silenzia una parte",
        "text": [
          "Al minuto 13 riscrive il trattino basso davanti alla batteria. Il beat sparisce, e basso e melodia galleggiano da soli.",
          "Questo tratto tranquillo è un <b>breakdown</b>. Togliere una parte è una mossa forte quanto aggiungerne una, e la riga resta nell'editor, pronta a tornare."
        ],
        "subs": {
          "drums": "_$: muta"
        },
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "13:00"
          },
          {
            "label": "Parti che suonano",
            "value": "2 su 3"
          }
        ],
        "flows": [
          "scrivi _",
          null,
          null,
          null
        ]
      },
      {
        "title": "Mossa 5: un cambio per ogni Ctrl+Enter",
        "text": [
          "Al minuto 16 prova <code>C4:major</code> sulla melodia. Stride subito: ora la melodia ha un e (mi), e la linea di basso ha un eb (mi bemolle).",
          "Dato che era il suo unico cambio, la soluzione è ovvia: Ctrl+Z, Ctrl+Enter, e torna la versione vecchia. Questa abitudine è la sua <b>rete di sicurezza</b>."
        ],
        "takeaway": "Un cambio, Ctrl+Enter, ascolta. Così un errore è sempre a un solo Ctrl+Z di distanza.",
        "subs": {
          "mel": "C4:major? annulla"
        },
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "16:00"
          },
          {
            "label": "Cambi da annullare",
            "value": "1"
          }
        ],
        "flows": [
          "Ctrl+Z",
          "Ctrl+Enter"
        ]
      },
      {
        "title": "Ctrl+. e il set è finito",
        "text": [
          "Al minuto 20 preme Ctrl+. e la sala resta in silenzio. Tre righe, cinque mosse, venti minuti.",
          "Conosci tutto quello che ha usato: pattern e cicli, sample, note, synth, effetti, funzioni di pattern, e uno scheduler che ti lascia cambiare tutto dal vivo. Questo è il <b>live coding</b>. Apri strudel.cc e suona."
        ],
        "takeaway": "Un live set è un testo corto e poche mosse piccole e reversibili.",
        "subs": {
          "mel": "$: piano, do minore",
          "out": "silenzio"
        },
        "metrics": [
          {
            "label": "Tempo del set",
            "value": "20:00"
          },
          {
            "label": "Righe di codice",
            "value": "3"
          },
          {
            "label": "Mosse",
            "value": "5"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara cambia il pattern di batteria, le note del basso e la scala della melodia, poi preme Ctrl+Enter una volta. Suona male. Qual è il suo problema?",
        "options": [
          "Non sa quale dei tre cambi l'ha causato",
          "Strudel applica solo il primo cambio di ogni Ctrl+Enter",
          "Tre cambi insieme fanno perdere il tempo allo scheduler",
          "Ctrl+Z non funziona più dopo Ctrl+Enter"
        ],
        "why": "I tre cambi entrano in funzione insieme, quindi la causa può essere uno qualsiasi. Con un cambio per ogni Ctrl+Enter, il sospettato è sempre l'ultima modifica e basta un annulla per sistemare."
      },
      {
        "q": "Vuole il basso muto per i prossimi 8 secondi e poi di nuovo esattamente com'era. Qual è la mossa più piccola?",
        "options": [
          "Scrivere _ davanti al suo $: e premere Ctrl+Enter, poi cancellare il _ più tardi",
          "Cancellare la riga di basso e riscriverla più tardi",
          "Premere Ctrl+. e poi Ctrl+Enter",
          "Cambiare le sue note in pause una per una"
        ],
        "why": "_$: silenzia un solo pattern e lascia il suo codice al suo posto. Togliere il trattino basso lo riporta com'era. Ctrl+. fermerebbe tutte le parti."
      }
    ]
  }
});
