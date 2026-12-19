// Italiano: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Lettere e numeri indicano gli stessi tasti",
    "summary": "A Mara serve una linea di basso, quindi impara i due modi di indicare un tasto del pianoforte in Strudel: una lettera con un'ottava, oppure un numero dove +1 è il tasto dopo e +12 è un'ottava sopra.",
    "nodes": {
      "editor": {
        "label": "Editor di codice",
        "sub": "note(\"c3 eb3 g3\")",
        "tag": "REPL"
      },
      "n1": {
        "label": "c3",
        "sub": "0,67 s"
      },
      "n2": {
        "label": "eb3",
        "sub": "0,67 s"
      },
      "n3": {
        "label": "g3",
        "sub": "0,67 s"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "tre altezze",
        "tag": "audio"
      },
      "a3": {
        "label": "a3",
        "sub": "57 · 220 Hz"
      },
      "a4": {
        "label": "a4",
        "sub": "69 · 440 Hz"
      },
      "a5": {
        "label": "a5",
        "sub": "81 · 880 Hz"
      },
      "b1": {
        "label": "c2",
        "sub": "36"
      },
      "b2": {
        "label": "c3",
        "sub": "48"
      },
      "b3": {
        "label": "eb2",
        "sub": "39"
      },
      "b4": {
        "label": "g2",
        "sub": "43"
      },
      "rule": {
        "label": "Leggere una nota",
        "sub": "lettera, poi b (bemolle) o # (diesis), poi l'ottava"
      }
    },
    "edges": {
      "a-a": "+12",
      "a-b": "+12"
    },
    "groups": {
      "cyc": "un ciclo = 2 s"
    },
    "steps": [
      {
        "title": "Una linea di basso ha bisogno di altezza",
        "text": [
          "La batteria di Mara sta girando. Ora vuole una linea di basso, e un nome di batteria come <code>bd</code> non ha un'altezza da scegliere.",
          "<code>note(\"c3 eb3 g3\")</code> suona tre <b>note</b>: ognuna è un tasto del pianoforte. Tre note si dividono il ciclo di 2 s, quindi ognuna dura circa 0,67 s."
        ],
        "metrics": [
          {
            "label": "Note per ciclo",
            "value": "3"
          },
          {
            "label": "Ogni nota",
            "value": "0,67 s"
          }
        ],
        "flows": [
          "c3 eb3 g3",
          "altezza"
        ]
      },
      {
        "title": "Una lettera, poi un'ottava",
        "text": [
          "Il nome di una nota è una lettera da a a g, poi un numero: l'<b>ottava</b>, che dice quanto in alto sul pianoforte. <code>c3</code> è il c (il do) dell'ottava 3.",
          "Una <code>b</code> dopo la lettera vuol dire bemolle, un tasto più in basso: <code>eb3</code> è mi bemolle. Un <code>#</code> vuol dire diesis, un tasto più in alto."
        ],
        "subs": {
          "n1": "do",
          "n2": "mi bemolle",
          "n3": "sol"
        },
        "metrics": [
          {
            "label": "Ottava",
            "value": "3"
          },
          {
            "label": "eb",
            "value": "mi bemolle"
          }
        ]
      },
      {
        "title": "Ogni tasto ha anche un numero",
        "text": [
          "Gli stessi tasti hanno dei numeri, chiamati <b>numeri MIDI</b>: c3 è 48, eb3 è 51, g3 è 55. <code>note(\"48 51 55\")</code> suona esattamente le stesse tre note.",
          "Aggiungere 1 porta al tasto dopo del pianoforte, tasti neri compresi. Da c3 a eb3 ci sono 3 tasti: 48 + 3 = 51."
        ],
        "takeaway": "Lettere o numeri: due nomi per gli stessi tasti.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "numero + 1 = il tasto dopo del pianoforte, neri compresi"
        },
        "metrics": [
          {
            "label": "c3",
            "value": "48"
          },
          {
            "label": "eb3",
            "value": "48 + 3 = 51"
          },
          {
            "label": "g3",
            "value": "48 + 7 = 55"
          }
        ],
        "flows": [
          "48 51 55"
        ]
      },
      {
        "title": "+12 è un'ottava: il doppio della frequenza",
        "text": [
          "Aggiungi 12 e arrivi sulla stessa lettera, un'ottava sopra. La nota a3 è il numero 57, a4 è 69, a5 è 81.",
          "Ogni nota è una vibrazione con una <b>frequenza</b>, contata in Hz (volte al secondo). Un'ottava sopra la raddoppia: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": {
          "rule": "+12 = un'ottava sopra = il doppio della frequenza"
        },
        "metrics": [
          {
            "label": "a3",
            "value": "220 Hz"
          },
          {
            "label": "a4",
            "value": "440 Hz"
          },
          {
            "label": "a5",
            "value": "880 Hz"
          }
        ]
      },
      {
        "title": "Nessuna ottava scritta vuol dire ottava 3",
        "text": [
          "Mara si impigrisce e scrive <code>note(\"c eb g\")</code>, senza ottave. Suona come prima.",
          "Una lettera da sola prende l'<b>ottava di base</b>, che è la 3. Quindi <code>c</code> è c3, numero 48. Lei scrive l'ottava solo quando ne vuole un'altra."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "nessuna ottava scritta = ottava 3"
        },
        "flows": [
          "c eb g"
        ]
      },
      {
        "title": "La linea di basso di Mara",
        "text": [
          "Un basso vive in basso, quindi Mara scrive <code>note(\"c2 c3 eb2 g2\")</code>. Quattro note, 0,5 s ciascuna.",
          "Le prime due sono la stessa lettera a un'ottava di distanza: c2 è 36 e c3 è 48, un salto di 12. Quel <b>salto di ottava</b> dà alla linea il suo rimbalzo."
        ],
        "takeaway": "Lettera + ottava, oppure un numero. +1 è il tasto dopo, +12 è un'ottava sopra.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "una linea di basso grave",
          "rule": "c2 = 36, c3 = 48: stessa lettera, 12 tasti di distanza"
        },
        "metrics": [
          {
            "label": "Note per ciclo",
            "value": "4"
          },
          {
            "label": "Ogni nota",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c2 c3 eb2 g2",
          "basso"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un amico manda a Mara la riga note(\"60 64 67\"). Quali lettere suonano le stesse tre note?",
        "options": [
          "c4 e4 g4",
          "c3 e3 g3",
          "c5 e5 g5",
          "c4 eb4 g4"
        ],
        "why": "c3 è 48 e +12 è un'ottava sopra, quindi 60 è c4. Poi 64 è 4 tasti sopra c4 (e4) e 67 è 7 tasti sopra (g4)."
      },
      {
        "q": "La nota a3 vibra a 220 Hz. Qual è la frequenza di a2, un'ottava sotto?",
        "options": [
          "110 Hz",
          "208 Hz",
          "219 Hz",
          "440 Hz"
        ],
        "why": "Un'ottava sopra raddoppia la frequenza, quindi un'ottava sotto la dimezza: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ allunga una nota, ! la ripete",
    "summary": "Mara vuole un c lungo prima di un mi bemolle corto. Tre caratteri che si somigliano, @, ! e *, le danno tre ritmi diversi con le stesse due note.",
    "nodes": {
      "p0": {
        "label": "\"c eb\"",
        "sub": "parti uguali",
        "tag": "pattern"
      },
      "z1": {
        "label": "c",
        "sub": "1 s"
      },
      "z2": {
        "label": "eb",
        "sub": "1 s"
      },
      "pa": {
        "label": "\"c@3 eb\"",
        "sub": "@ allunga",
        "tag": "pattern"
      },
      "a1": {
        "label": "c",
        "sub": "1,5 s"
      },
      "a2": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pb": {
        "label": "\"c!3 eb\"",
        "sub": "! ripete",
        "tag": "pattern"
      },
      "b1": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b3": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b4": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pc": {
        "label": "\"c*3 eb\"",
        "sub": "* accelera",
        "tag": "pattern"
      },
      "c1": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c2": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c3": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c4": {
        "label": "eb",
        "sub": "1 s"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Due note, un secondo ciascuna",
        "text": [
          "Mara prova una figura di due note: <code>note(\"c eb\")</code>. Alle note in fila tocca una <b>parte uguale</b> del ciclo di 2 s, quindi c dura 1 s e eb dura 1 s.",
          "Lei vuole un'altra cosa: un c lungo, poi un eb corto proprio alla fine."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "c",
            "value": "1 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c eb"
        ]
      },
      {
        "title": "@ allunga: una nota lunga",
        "text": [
          "<code>c@3</code> dà a c un <b>peso</b> di 3: occupa 3 volte lo spazio di una nota normale. Ora il ciclo ha 3 + 1 = 4 parti da 0,5 s.",
          "A c ne toccano 3 e suona una volta sola, per 1,5 s. A eb toccano gli ultimi 0,5 s."
        ],
        "takeaway": "@ rende una nota più lunga. Viene comunque suonata una volta sola.",
        "metrics": [
          {
            "label": "Parti",
            "value": "3 + 1 = 4"
          },
          {
            "label": "c",
            "value": "3 × 0,5 = 1,5 s"
          },
          {
            "label": "eb",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c@3"
        ]
      },
      {
        "title": "! ripete: di nuovo la stessa nota",
        "text": [
          "Cambia un carattere: <code>c!3</code>. Il <b>!</b> scrive la nota 3 volte, quindi <code>\"c!3 eb\"</code> è uguale a <code>\"c c c eb\"</code>.",
          "Il ciclo ha le stesse 4 parti da 0,5 s, ma ora c viene suonato tre volte invece di essere tenuto."
        ],
        "metrics": [
          {
            "label": "Note che senti",
            "value": "4"
          },
          {
            "label": "Ognuna",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c c c"
        ]
      },
      {
        "title": "* accelera dentro lo slot",
        "text": [
          "Conosci già <code>*</code>. In <code>\"c*3 eb\"</code> ci sono solo due slot da 1 s, e c suona 3 volte <b>dentro il suo slot</b>: 1 / 3 = 0,33 s ciascuno.",
          "Quindi i tre c sono veloci, e eb si tiene un secondo intero."
        ],
        "metrics": [
          {
            "label": "Slot",
            "value": "2 × 1 s"
          },
          {
            "label": "Ogni c",
            "value": "0,33 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c*3"
        ]
      },
      {
        "title": "Un carattere, tre ritmi",
        "text": [
          "Leggi le tre righe dall'alto in basso. Le note sono le stesse, c e eb, ed è cambiato un solo carattere.",
          "<code>@</code> e <code>!</code> prendono spazio ai vicini. <code>*</code> non lo fa mai: riempie solo più in fretta il suo slot. Mara tiene il <b>c lungo</b> della riga in alto."
        ],
        "takeaway": "@ allunga una nota. ! la ripete in slot nuovi. * la ripete dentro il suo slot.",
        "metrics": [
          {
            "label": "c@3",
            "value": "1 c lungo"
          },
          {
            "label": "c!3",
            "value": "3 c da 0,5 s"
          },
          {
            "label": "c*3",
            "value": "3 c da 0,33 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara scrive note(\"g@2 c eb\"). Quanto dura g in un ciclo di 2 s?",
        "options": [
          "1 s",
          "0,67 s",
          "0,5 s",
          "2 s"
        ],
        "why": "I pesi sommati danno 2 + 1 + 1 = 4 parti da 0,5 s. g ha peso 2, quindi dura 2 × 0,5 = 1 s."
      },
      {
        "q": "Che cosa suona s(\"hh!4 sd\") in un ciclo di 2 s?",
        "options": [
          "Cinque colpi da 0,4 s ciascuno: quattro hi-hat, poi un rullante",
          "Quattro hi-hat veloci nel primo secondo, poi un rullante per 1 s",
          "Un hi-hat che dura 1,6 s, poi un rullante per 0,4 s"
        ],
        "why": "! ripete il suono in slot nuovi: hh hh hh hh sd sono cinque slot uguali, e 2 s / 5 = 0,4 s. Quattro veloci in metà ciclo sarebbe hh*4."
      }
    ]
  }
});
