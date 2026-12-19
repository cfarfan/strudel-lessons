// Italiano: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Conta i gradini di una scala e nessuna nota è sbagliata",
    "summary": "Mara tira a indovinare i numeri di nota per la sua melodia e uno stride con il basso. Se invece conta le posizioni in una scala, ogni numero che scrive sta nella tonalità.",
    "nodes": {
      "nums": {
        "label": "Melodia",
        "sub": "note(\"60 62 64 67\")",
        "tag": "pattern"
      },
      "scale": {
        "label": ".scale(nome)",
        "sub": "nome: \"C4:minor\"",
        "tag": "funzione"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "sopra il basso",
        "tag": "audio"
      },
      "k0": {
        "label": "0",
        "sub": "c4"
      },
      "k1": {
        "label": "1",
        "sub": "d4"
      },
      "k2": {
        "label": "2",
        "sub": "eb4"
      },
      "k3": {
        "label": "3",
        "sub": "f4"
      },
      "k4": {
        "label": "4",
        "sub": "g4"
      },
      "k5": {
        "label": "5",
        "sub": "ab4"
      },
      "k6": {
        "label": "6",
        "sub": "bb4"
      },
      "k7": {
        "label": "7",
        "sub": "c5"
      }
    },
    "edges": {},
    "groups": {
      "row": "la scala, posizione per posizione"
    },
    "steps": [
      {
        "title": "La trappola: indovinare i numeri di nota",
        "text": [
          "Mara vuole una melodia sopra il basso. Tira a indovinare dei numeri: <code>note(\"60 62 64 67\")</code>. Tre note vanno bene, ma 64 è e4 (mi), e il suo basso suona mi bemolle.",
          "Le due note si urtano. La sua traccia è nella <b>tonalità</b> di do minore, e il mi non è una delle sue note."
        ],
        "metrics": [
          {
            "label": "Note in tonalità",
            "value": "3 su 4"
          }
        ],
        "flows": [
          "60 62",
          "64 = e4"
        ],
        "callout": "e4 contro l'eb del basso: stridono"
      },
      {
        "title": "Una scala è la lista delle note che stanno bene",
        "text": [
          "Una <b>scala</b> è una breve lista di note che stanno bene insieme. Do minore ne ha 7: do, re, mi bemolle, fa, sol, la bemolle, si bemolle. Dopo torna il do, un'ottava sopra.",
          "In Strudel le dai un nome: <code>.scale(\"C4:minor\")</code>. Il 4 è l'ottava da cui parte la lista."
        ],
        "metrics": [
          {
            "label": "Note in do minore",
            "value": "7"
          }
        ]
      },
      {
        "title": "n conta le posizioni, partendo da 0",
        "text": [
          "Ora Mara scrive posizioni invece di tasti del pianoforte: <code>n(\"0 2 4 7\")</code>. Ogni numero è una <b>posizione nella scala</b>, contata da 0.",
          "La posizione 0 è c4, la 2 è eb4, la 4 è g4 e la 7 è c5. Quattro note, 0,5 s ciascuna, tutte in tonalità."
        ],
        "takeaway": "n sceglie una posizione, scale la trasforma in una nota della tonalità.",
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 eb4 g4 c5"
        },
        "metrics": [
          {
            "label": "Posizioni",
            "value": "0 2 4 7"
          },
          {
            "label": "Note",
            "value": "c eb g c"
          },
          {
            "label": "Note in tonalità",
            "value": "4 su 4"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      },
      {
        "title": "Cambia un numero: sta ancora bene",
        "text": [
          "Cambia il 4 in un 5: <code>n(\"0 2 5 7\")</code>. La terza nota passa da g4 a ab4, la nota dopo nella lista.",
          "Qualsiasi numero scriva cade su una nota della scala, quindi <b>non esiste un numero sbagliato</b>. Può improvvisare davanti al pubblico senza paura."
        ],
        "subs": {
          "nums": "n(\"0 2 5 7\")",
          "out": "c4 eb4 ab4 c5"
        },
        "metrics": [
          {
            "label": "Posizioni",
            "value": "0 2 5 7"
          },
          {
            "label": "Note",
            "value": "c eb ab c"
          },
          {
            "label": "Note in tonalità",
            "value": "4 su 4"
          }
        ],
        "flows": [
          "0 2 5 7"
        ]
      },
      {
        "title": "Cambia la scala: tutte le note la seguono",
        "text": [
          "Torna a <code>\"0 2 4 7\"</code>. Ora cambia solo il nome, in <code>.scale(\"C4:major\")</code>. Tre note della lista cambiano: mi, la e si perdono il bemolle.",
          "Gli stessi numeri ora danno c, e, g, c. Quello scambio è la differenza tra <b>minore</b> (più scuro) e maggiore (più luminoso)."
        ],
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 e4 g4 c5",
          "scale": "nome: \"C4:major\"",
          "k2": "e4",
          "k5": "a4",
          "k6": "b4"
        },
        "metrics": [
          {
            "label": "Posizioni",
            "value": "0 2 4 7"
          },
          {
            "label": "In do maggiore",
            "value": "c e g c"
          }
        ],
        "flows": [
          "c e g c"
        ]
      },
      {
        "title": "La melodia di Mara, in tonalità",
        "text": [
          "Il suo basso è in do minore, quindi Mara torna a <code>\"C4:minor\"</code> e aggiunge <code>.s(\"piano\")</code> per suonare la melodia con un <b>sample</b> di pianoforte.",
          "D'ora in poi scrive le melodie come numeri piccoli e lascia che sia la scala a scegliere i tasti del pianoforte."
        ],
        "takeaway": "Scrivi le posizioni, dai il nome della scala una volta, e ogni nota sta nella tonalità.",
        "subs": {
          "out": "piano: c eb g c",
          "scale": "nome: \"C4:minor\"",
          "k2": "eb4",
          "k5": "ab4",
          "k6": "bb4"
        },
        "metrics": [
          {
            "label": "Note",
            "value": "c eb g c"
          },
          {
            "label": "Ogni nota",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Che cosa suona n(\"0 1 2\").scale(\"C4:minor\")?",
        "options": [
          "c4, d4, eb4",
          "c4, c#4, d4",
          "c4, d4, e4",
          "c4, eb4, g4"
        ],
        "why": "I numeri sono posizioni nella scala, contate da 0. Do minore inizia con do, re, mi bemolle (c, d, eb), quindi le posizioni 0, 1, 2 sono quelle tre note."
      },
      {
        "q": "Domani Mara suona con un'amica che ha una traccia in la minore (A minor). La sua melodia è n(\"0 2 4 7\").scale(\"C4:minor\"). Qual è il cambio più piccolo per farla stare bene?",
        "options": [
          "Cambiare il nome della scala in \"A4:minor\" e tenere i numeri",
          "Calcolare quattro numeri nuovi e tenere \"C4:minor\"",
          "Sostituire n(...) con note(...) e tenere tutto il resto"
        ],
        "why": "I numeri dicono solo quali posizioni suonare. È la scala a decidere quali note sono quelle posizioni, quindi cambiare il suo nome sposta tutte le note insieme."
      }
    ]
  },
  "chords-by-name": {
    "title": "Dai il nome dell'accordo, Strudel trova le note",
    "summary": "Mara vuole degli accordi di pianoforte sotto la melodia. Scrivere ogni nota a mano funziona, ma due nomi di accordo e una funzione le danno la stessa cosa con passaggi morbidi.",
    "nodes": {
      "hand": {
        "label": "A mano",
        "sub": "note(\"[c3,eb3,g3]\")",
        "tag": "pattern"
      },
      "names": {
        "label": "Nomi degli accordi",
        "sub": "chord(\"<Cm7 Fm7>\")",
        "tag": "pattern"
      },
      "voi": {
        "label": ".voicing()",
        "sub": "i nomi diventano note",
        "tag": "funzione"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "3 note insieme",
        "tag": "audio"
      },
      "h3": {
        "label": "g3"
      },
      "h2": {
        "label": "eb3"
      },
      "h1": {
        "label": "c3"
      },
      "a4": {
        "label": "bb"
      },
      "a3": {
        "label": "g"
      },
      "a2": {
        "label": "eb"
      },
      "a1": {
        "label": "c"
      },
      "b4": {
        "label": "eb"
      },
      "b3": {
        "label": "c"
      },
      "b2": {
        "label": "ab"
      },
      "b1": {
        "label": "f"
      },
      "share": {
        "label": "Note in comune",
        "sub": "c e eb sono in tutti e due gli accordi"
      }
    },
    "edges": {},
    "groups": {
      "g1": "ciclo 1 · Cm7",
      "g2": "ciclo 2 · Fm7"
    },
    "steps": [
      {
        "title": "Un accordo è più note insieme",
        "text": [
          "Mara vuole dell'armonia sotto la melodia. Un <b>accordo</b> è più note suonate nello stesso momento.",
          "Lo strumento lo conosce già: una virgola suona le cose in parallelo. <code>note(\"[c3,eb3,g3]\")</code> impila tre note, e tutte e tre suonano insieme per l'intero ciclo di 2 s."
        ],
        "metrics": [
          {
            "label": "Note insieme",
            "value": "3"
          },
          {
            "label": "Durano",
            "value": "2 s"
          }
        ],
        "flows": [
          "c3",
          "eb3"
        ]
      },
      {
        "title": "Gli accordi hanno un nome",
        "text": [
          "Scrivere ogni nota diventa lento. I musicisti usano invece un <b>nome di accordo</b>: la lettera della fondamentale più un tipo. Cm7 vuol dire c, eb, g, bb (do, mi bemolle, sol, si bemolle). Fm7 vuol dire f, ab, c, eb (fa, la bemolle, do, mi bemolle).",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> indica un accordo per ciclo: 2 s di Cm7, poi 2 s di Fm7."
        ],
        "metrics": [
          {
            "label": "Cm7",
            "value": "c eb g bb"
          },
          {
            "label": "Fm7",
            "value": "f ab c eb"
          },
          {
            "label": "Loop",
            "value": "2 accordi = 4 s"
          }
        ]
      },
      {
        "title": ".voicing() trasforma i nomi in note",
        "text": [
          "Un nome non è ancora un suono. <code>.voicing()</code> cerca ogni nome e consegna agli altoparlanti delle note vere: le lettere di Cm7 distribuite sulla tastiera, poi le lettere di Fm7.",
          "Mara ha scritto due nomi corti. La <b>funzione voicing</b> ha scelto ogni nota per lei."
        ],
        "takeaway": "chord() dà il nome all'accordo. voicing() sceglie le note.",
        "subs": {
          "out": "un accordo intero insieme"
        },
        "metrics": [
          {
            "label": "Scritto",
            "value": "2 nomi"
          },
          {
            "label": "Suonato",
            "value": "2 accordi interi"
          }
        ],
        "flows": [
          "Cm7",
          "c eb g bb"
        ]
      },
      {
        "title": "Tiene le note vicine tra loro",
        "text": [
          "Lo stesso accordo si può disporre in tanti modi, dal grave all'acuto. Una disposizione si chiama <b>voicing</b>.",
          "Per ogni accordo <code>.voicing()</code> sceglie una disposizione che resta nella stessa zona della tastiera, come una pianista che muove appena la mano. Qui è facile: tutti e due gli accordi contengono c e eb."
        ],
        "metrics": [
          {
            "label": "Note in comune",
            "value": "c, eb"
          },
          {
            "label": "Salti",
            "value": "piccoli"
          }
        ],
        "flows": [
          "Fm7",
          "note vicine"
        ]
      },
      {
        "title": "Gli accordi di Mara",
        "text": [
          "Aggiunge <code>.s(\"piano\")</code> e gli accordi entrano nella traccia: Cm7 per un ciclo, Fm7 per quello dopo, in tondo ogni 4 s.",
          "Per provare un'altra <b>progressione</b> (una fila di accordi) modifica solo i nomi tra le parentesi angolari."
        ],
        "takeaway": "Scrivi i nomi degli accordi. Lascia che voicing() scelga note vicine.",
        "subs": {
          "out": "accordi di piano"
        },
        "metrics": [
          {
            "label": "Ogni accordo",
            "value": "2 s"
          },
          {
            "label": "Loop",
            "value": "4 s"
          }
        ],
        "flows": [
          "Cm7",
          "Fm7",
          "note"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Che cosa suona note(\"[c3,e3,g3] [f3,a3,c4]\") in un ciclo di 2 s?",
        "options": [
          "Due accordi di tre note, 1 s ciascuno",
          "Sei note una dopo l'altra, 0,33 s ciascuna",
          "Tutte e sei le note insieme per 2 s",
          "Un accordo per ciclo, quindi il loop dura 4 s"
        ],
        "why": "Le virgole impilano le note nello stesso momento, e i due gruppi tra parentesi sono due slot in fila: 2 s / 2 = 1 s per accordo."
      },
      {
        "q": "Mara scrive chord(\"<Cm7 Fm7 Gm7>\").voicing(). Che cosa fa .voicing() per lei?",
        "options": [
          "Trasforma ogni nome in note, disposte in modo che gli accordi restino vicini",
          "Suona le note di ogni accordo una dopo l'altra",
          "Fa suonare tutti e tre gli accordi nello stesso ciclo"
        ],
        "why": "voicing() cerca ogni nome di accordo e sceglie una disposizione delle sue note nella stessa zona della tastiera, così tra un accordo e l'altro serve poco movimento. Le parentesi angolari danno comunque un accordo per ciclo."
      }
    ]
  }
});
