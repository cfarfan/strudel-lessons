// Italiano: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Un segnale è una manopola che gira da sola",
    "summary": "Gli otto hi-hat di Mara colpiscono tutti allo stesso volume. Una parola, saw, gira la manopola del volume al posto suo: ogni colpo legge la manopola nel momento in cui parte.",
    "nodes": {
      "pat": {
        "label": "Hi-hat",
        "sub": "s(\"hh*8\").gain(.5)",
        "tag": "pattern"
      },
      "sig": {
        "label": "Segnale",
        "sub": "saw: 0 → 1 ogni 2 s",
        "tag": "segnale"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "8 colpi uguali",
        "tag": "audio"
      },
      "h0": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0 s"
      },
      "h1": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,5 s"
      },
      "h3": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,75 s"
      },
      "h4": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1 s"
      },
      "h5": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,25 s"
      },
      "h6": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,5 s"
      },
      "h7": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,75 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "un ciclo = 2 s · ogni colpo con il suo tempo di partenza"
    },
    "steps": [
      {
        "title": "Otto colpi, tutti uguali",
        "text": [
          "Gli hi-hat di Mara suonano 8 volte per ciclo, uno ogni 0,25 s. Con <code>.gain(.5)</code> ogni colpo ha lo stesso volume. Sembra una macchina.",
          "Lei vuole che crescano da piano a forte. Scrivere 8 numeri funzionerebbe, ma c'è un modo più corto: un <b>valore che si muove</b>."
        ],
        "metrics": [
          {
            "label": "Colpi per ciclo",
            "value": "8"
          },
          {
            "label": "Gain",
            "value": "0,5 ogni volta"
          }
        ],
        "flows": [
          "hh"
        ]
      },
      {
        "title": "saw: una rampa da 0 a 1",
        "text": [
          "Strudel ha dei valori che si muovono già pronti, chiamati <b>segnali</b>. Uno è <code>saw</code>: sale in modo costante da 0 a 1 durante un ciclo, ricade a 0 e risale.",
          "Pensa a una manopola del volume girata da una mano invisibile, a passo regolare, ogni 2 s. Non ha virgolette: è un nome, non mini-notation."
        ],
        "metrics": [
          {
            "label": "A 0 s",
            "value": "0"
          },
          {
            "label": "A 1 s",
            "value": "0,5"
          },
          {
            "label": "Appena prima di 2 s",
            "value": "quasi 1"
          }
        ]
      },
      {
        "title": "Ogni colpo legge la manopola quando parte",
        "text": [
          "Mara scrive <code>.gain(saw)</code>. Un segnale non produce né suoni né colpi suoi. Ogni hi-hat lo <b>legge</b> una volta, nel momento in cui il colpo parte.",
          "Il primo colpo parte a 0 s e legge 0. Il quinto parte a 1 s, a metà rampa: 0,5. L'ultimo parte a 1,75 s: 0,875."
        ],
        "takeaway": "Un segnale non ha eventi. Ogni evento lo legge al proprio tempo di partenza.",
        "subs": {
          "pat": "s(\"hh*8\").gain(saw)",
          "h0": "0",
          "h1": "0,125",
          "h2": "0,25",
          "h3": "0,375",
          "h4": "0,5",
          "h5": "0,625",
          "h6": "0,75",
          "h7": "0,875"
        },
        "metrics": [
          {
            "label": "Colpo 1",
            "value": "0"
          },
          {
            "label": "Colpo 5",
            "value": "0,5"
          },
          {
            "label": "Colpo 8",
            "value": "0,875"
          }
        ]
      },
      {
        "title": "Da piano a forte, a ogni ciclo",
        "text": [
          "Ora gli hi-hat crescono: ogni colpo è 0,125 più forte di quello prima, e dopo 2 s la rampa ricomincia. Il primo colpo, a gain 0, è muto.",
          "Nessun colpo arriva a 1, perché nessun colpo parte proprio alla fine della rampa. Quella crescita è un <b>crescendo</b>, scritto con una parola."
        ],
        "subs": {
          "out": "da piano a forte"
        },
        "metrics": [
          {
            "label": "Salto tra i colpi",
            "value": "1 / 8 = 0,125"
          },
          {
            "label": "Colpo più forte",
            "value": "0,875"
          }
        ],
        "flows": [
          "piano",
          "forte"
        ]
      },
      {
        "title": "Altri segnali, altri movimenti",
        "text": [
          "Cambia una parola e la manopola si muove in un altro modo. <code>sine</code> scivola su e giù: le sue 8 letture partono da 0,5, toccano il picco di 1 al terzo colpo e lo 0 al settimo.",
          "<code>tri</code> sale e scende in linee rette, <code>square</code> salta tra 0 e 1, e <code>perlin</code> vaga a caso, in modo morbido. Ognuno è una <b>forma</b> diversa di movimento."
        ],
        "takeaway": "Dove va un numero può andare un segnale: così il numero si muove nel tempo.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: su, giù, su",
          "out": "un'onda dolce",
          "h0": "0,5",
          "h1": "0,85",
          "h2": "1",
          "h3": "0,85",
          "h4": "0,5",
          "h5": "0,15",
          "h6": "0",
          "h7": "0,15"
        },
        "metrics": [
          {
            "label": "sine al colpo 1",
            "value": "0,5"
          },
          {
            "label": "al colpo 3",
            "value": "1"
          },
          {
            "label": "al colpo 7",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quali gain ricevono i quattro colpi di s(\"hh*4\").gain(saw)?",
        "options": [
          "0, 0,25, 0,5, 0,75",
          "0,25, 0,5, 0,75, 1",
          "0, 0,33, 0,67, 1",
          "0,5, 0,5, 0,5, 0,5"
        ],
        "why": "Ogni colpo legge la rampa alla propria partenza: a 0, 1/4, 2/4 e 3/4 del ciclo. Nessun colpo parte alla fine, quindi nessuno legge 1."
      },
      {
        "q": "sine vale 0,5 all'inizio del ciclo, 1 a un quarto, 0,5 a metà e 0 a tre quarti. In s(\"hh*4\").gain(sine), quale colpo è muto?",
        "options": [
          "Il quarto",
          "Il primo",
          "Il terzo",
          "Nessuno"
        ],
        "why": "I quattro colpi partono a 0, 1/4, 1/2 e 3/4 del ciclo e leggono 0,5, 1, 0,5 e 0. Gain 0 è silenzio, quindi il quarto colpo non si sente."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range decide fin dove, slow decide per quanto",
    "summary": "Mara mette un sine sul filtro del basso e non sente niente. Due piccole funzioni puntano il segnale: range gli dà numeri utili, slow stende un giro su 8 secondi.",
    "nodes": {
      "sig": {
        "label": "sine",
        "sub": "da 0 a 1 in 2 s",
        "tag": "segnale"
      },
      "range": {
        "label": ".range(400, 2000)",
        "sub": "0 → 400, 1 → 2000",
        "tag": "funzione"
      },
      "slow": {
        "label": ".slow(4)",
        "sub": "4× più lento",
        "tag": "funzione"
      },
      "lpf": {
        "label": "Filtro del basso",
        "sub": "cutoff: da 0 a 1 Hz",
        "tag": "effetto"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "silenzio",
        "tag": "audio"
      },
      "q0": {
        "label": "inizio",
        "sub": "0 s · 1200 Hz"
      },
      "q1": {
        "label": "1/4",
        "sub": "0,5 s · 2000 Hz"
      },
      "q2": {
        "label": "1/2",
        "sub": "1 s · 1200 Hz"
      },
      "q3": {
        "label": "3/4",
        "sub": "1,5 s · 400 Hz"
      }
    },
    "edges": {},
    "groups": {
      "sweep": "un giro del sine, letto in quattro momenti"
    },
    "steps": [
      {
        "title": "La trappola: un sine dritto nel filtro",
        "text": [
          "Mara vuole che il filtro del basso si apra e si chiuda da solo, quindi scrive <code>.lpf(sine)</code>. Il basso diventa muto.",
          "Un segnale si muove tra 0 e 1. Come cutoff vuol dire da 0 a 1 Hz, e quasi niente è così grave. La manopola gira, ma nell'<b>intervallo</b> di numeri sbagliato."
        ],
        "metrics": [
          {
            "label": "Segnale",
            "value": "da 0 a 1"
          },
          {
            "label": "Cutoff",
            "value": "da 0 a 1 Hz"
          },
          {
            "label": "Si sente",
            "value": "niente"
          }
        ],
        "flows": [
          "0 … 1",
          "niente"
        ]
      },
      {
        "title": "range: fin dove arriva la manopola",
        "text": [
          "<code>.range(400, 2000)</code> <b>riscala</b> il segnale: 0 diventa 400 e 1 diventa 2000. Il mezzo, 0,5, cade a metà strada: 400 + 0,5 × 1600 = 1200.",
          "Ora il cutoff si muove tra 400 Hz (scuro) e 2000 Hz (brillante), e il basso è tornato."
        ],
        "takeaway": "range(basso, alto) trasforma 0–1 nei numeri che servono all'effetto.",
        "subs": {
          "lpf": "da 400 a 2000 Hz",
          "out": "scuro ↔ brillante"
        },
        "metrics": [
          {
            "label": "0",
            "value": "400 Hz"
          },
          {
            "label": "0,5",
            "value": "1200 Hz"
          },
          {
            "label": "1",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "0,5",
          "1200 Hz",
          "basso"
        ]
      },
      {
        "title": "Un giro per ciclo è troppo veloce",
        "text": [
          "Un sine fa un su e giù completo per ciclo. Ognuna delle 4 note di basso lo legge alla propria partenza: 1200, 2000, 1200, poi 400 Hz.",
          "Tutto il <b>giro</b>, brillante e di nuovo scuro, finisce in 2 s. Sembra un tremolio nervoso, e Mara vuole una crescita lenta."
        ],
        "metrics": [
          {
            "label": "Un giro",
            "value": "1 ciclo = 2 s"
          },
          {
            "label": "Note per giro",
            "value": "4"
          }
        ]
      },
      {
        "title": "slow: quanto dura un giro",
        "text": [
          "<code>.slow(4)</code> <b>stende</b> il segnale: ora un giro occupa 4 cicli, cioè 8 s. È la stessa funzione che rallenta qualsiasi pattern.",
          "Il picco di 2000 Hz arriva a 2 s e il punto più scuro a 6 s. In tutto il giro, 16 note di basso leggono ognuna la manopola, quindi il filtro si muove in 16 piccoli passi."
        ],
        "subs": {
          "q0": "0 s · 1200 Hz",
          "q1": "2 s · 2000 Hz",
          "q2": "4 s · 1200 Hz",
          "q3": "6 s · 400 Hz"
        },
        "metrics": [
          {
            "label": "Un giro",
            "value": "4 cicli = 8 s"
          },
          {
            "label": "Note per giro",
            "value": "4 × 4 = 16"
          }
        ],
        "flows": [
          null,
          "piano piano"
        ]
      },
      {
        "title": "Il filtro respira da solo",
        "text": [
          "Ora il basso si apre e si richiude ogni 8 s, senza mani. Lasciato andare per un set di 20 minuti, sarebbero 150 giri che Mara non deve mai suonare.",
          "Ogni segnale si può puntare allo stesso modo: scegli una forma, decidi fin dove con <code>range</code>, decidi per quanto con <code>slow</code>. Questo movimento senza mani si chiama <b>modulazione</b>."
        ],
        "takeaway": "segnale.range(basso, alto).slow(cicli): che cosa si muove, fin dove, per quanto.",
        "subs": {
          "out": "un basso che respira"
        },
        "metrics": [
          {
            "label": "Fin dove",
            "value": "400–2000 Hz"
          },
          {
            "label": "Per quanto",
            "value": "8 s"
          },
          {
            "label": "Giri in 20 min",
            "value": "150"
          }
        ],
        "flows": [
          "0 … 1",
          null,
          "in 8 s",
          "basso"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara scrive .gain(sine.range(.4, .8)) sui suoi hi-hat. Quanto vale il gain in un momento in cui il sine è a 0,5?",
        "options": [
          "0,6",
          "0,5",
          "0,4",
          "1,2"
        ],
        "why": "range porta lo 0 sul numero basso e l'1 su quello alto. A metà tra 0,4 e 0,8 c'è 0,4 + 0,5 × 0,4 = 0,6."
      },
      {
        "q": "Aggiunge .pan(sine.slow(8)) così gli hi-hat si spostano tra gli altoparlanti. Un ciclo dura 2 s. Quanto dura un viaggio completo, andata e ritorno?",
        "options": [
          "16 s",
          "8 s",
          "4 s",
          "2 s"
        ],
        "why": "slow(8) stende un periodo del segnale su 8 cicli, e 8 × 2 s = 16 s. Qui non serve range: pan si aspetta già valori da 0 a 1."
      }
    ]
  }
});
