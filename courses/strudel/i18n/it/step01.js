// Italiano: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Più suoni vuol dire più veloce, non più lungo",
    "summary": "Mara aggiunge quattro suoni alla sua riga di batteria e si aspetta un loop più lungo. Il loop resta di 2 secondi: sono i suoni a diventare più corti.",
    "nodes": {
      "clock": {
        "label": "Orologio dei cicli",
        "sub": "scatta ogni 2 s"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "si sente",
        "tag": "audio"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "r7": {
        "label": "~",
        "sub": "muto"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Durata dello slot = 2 s ÷ numero di elementi",
        "sub": "4 elementi: 0,5 s · 8 elementi: 0,25 s · 16 elementi: 0,125 s"
      }
    },
    "edges": {
      "c-p": "ogni ciclo"
    },
    "groups": {
      "cyc": "un ciclo = 2 s"
    },
    "steps": [
      {
        "title": "Quattro suoni si dividono 2 secondi",
        "text": [
          "La riga di batteria di Mara è <code>s(\"bd hh sd hh\")</code>. Strudel suona tutto quello che sta tra le virgolette una volta per <b>ciclo</b>, e un ciclo dura 2 secondi.",
          "Quattro suoni si dividono quei 2 s in parti uguali, quindi a ognuno tocca uno slot di 0,5 s."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Suoni",
            "value": "4"
          },
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null
        ]
      },
      {
        "title": "Mara vuole un loop più lungo",
        "text": [
          "Scrive altri quattro suoni tra le virgolette. In quasi tutti i programmi di musica questo aggiungerebbe una seconda battuta, quindi si aspetta un loop di 4 secondi.",
          "Questa è la <b>trappola del loop più lungo</b>. Strudel non funziona così."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Suoni",
            "value": "8"
          },
          {
            "label": "Mara si aspetta",
            "value": "loop di 4 s"
          }
        ],
        "callout": "Ora 8 suoni. Un loop di 4 s?"
      },
      {
        "title": "Il ciclo resta di 2 s, gli slot si accorciano",
        "text": [
          "L'orologio non è cambiato, quindi il ciclo è ancora di 2 secondi. Tutti e 8 i suoni ci vengono <b>compressi</b> dentro, e ogni slot passa da 0,5 s a 0,25 s.",
          "Il loop è lungo esattamente come prima. Suona solo due volte più veloce."
        ],
        "takeaway": "Il ciclo è fisso. Qualsiasi cosa scrivi viene divisa per starci dentro.",
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Suoni",
            "value": "8"
          },
          {
            "label": "Ogni slot",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Una pausa tiene il suo slot",
        "text": [
          "Mara sostituisce il settimo suono con <code>~</code>. Quel segno è una <b>pausa</b>: uno slot di silenzio. Occupa comunque i suoi 0,25 s.",
          "Gli altri sette suoni restano esattamente dov'erano. Niente scivola in avanti per riempire il vuoto."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Slot",
            "value": "8"
          },
          {
            "label": "Suoni",
            "value": "7"
          },
          {
            "label": "Silenzio",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Conta gli elementi, dividi il ciclo",
        "text": [
          "La regola è una divisione. La <b>durata dello slot</b> è il ciclo, 2 s, diviso per il numero di elementi tra le virgolette: 4 elementi hanno 0,5 s ciascuno, 8 ne hanno 0,25 s, 16 ne hanno 0,125 s.",
          "Per fare un loop più lungo di un ciclo servono altri segni. Arrivano nel prossimo passo del corso."
        ],
        "takeaway": "Più elementi tra le virgolette vuol dire suoni più veloci. Il loop resta lungo un ciclo.",
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Slot",
            "value": "8"
          },
          {
            "label": "Ogni slot",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara suona s(\"bd sd hh\") al tempo di base (un ciclo = 2 s). Quanto dura lo slot di ogni suono, e quanto dura il loop?",
        "options": [
          "Circa 0,67 s ciascuno, e il loop dura 2 s",
          "0,5 s ciascuno, e il loop dura 1,5 s",
          "0,5 s ciascuno, seguiti da 0,5 s di silenzio",
          "2 s ciascuno, e il loop dura 6 s"
        ],
        "why": "Il ciclo resta di 2 s e si divide per il numero di elementi: 2 s ÷ 3 ≈ 0,67 s per slot."
      },
      {
        "q": "Cambia s(\"bd sd\") in s(\"bd ~ sd ~\"). Quando parte adesso il rullante (sd)?",
        "options": [
          "1 s dopo l'inizio del ciclo, lo stesso momento di prima",
          "0,5 s dopo l'inizio, perché ci sono più elementi",
          "1,5 s dopo l'inizio, perché le pause lo spingono più in là",
          "Non suona più, perché una pausa silenzia il suono accanto"
        ],
        "why": "Con 2 elementi sd parte al secondo slot da 1 s. Con 4 elementi parte al terzo slot da 0,5 s. In tutti e due i casi è a 1 s: le pause tengono solo il proprio slot."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Il tempo si conta in cicli al minuto",
    "summary": "Mara vuole il suo set a 140 BPM. Una riga, setcpm(140/4), accorcia ogni ciclo, e il testo del suo pattern resta com'era.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "vuole 140 BPM"
      },
      "clock": {
        "label": "Orologio dei cicli",
        "sub": "30 cicli al minuto"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "bpm": {
        "label": "Battiti al minuto",
        "sub": "30 cicli × 4 battiti = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "ogni ciclo"
    },
    "groups": {
      "g30": "un ciclo = 2 s",
      "g35": "un ciclo ≈ 1,71 s"
    },
    "steps": [
      {
        "title": "Di base: 30 cicli al minuto",
        "text": [
          "Strudel conta il tempo in <b>cicli al minuto</b>, o cpm. Il valore di base è 30.",
          "Un minuto ha 60 secondi, quindi ogni ciclo dura 60 ÷ 30 = 2 s. Ai quattro suoni di batteria di Mara toccano 0,5 s ciascuno."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Ogni suono",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "ciclo"
        ]
      },
      {
        "title": "In battiti, sono 120 BPM",
        "text": [
          "I musicisti di solito contano i <b>BPM</b>, battiti al minuto. Mara sente i suoi quattro suoni come quattro battiti, quindi un ciclo è una battuta di quattro battiti.",
          "30 cicli × 4 battiti = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Battiti per ciclo",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara vuole 140 BPM",
        "text": [
          "Il suo set deve andare a 140 BPM. Aggiunge una riga in cima: <code>setcpm(140/4)</code>. <b>setcpm</b> imposta i cicli al minuto.",
          "Lascia fare la divisione a Strudel: 140 battiti ÷ 4 battiti per ciclo = 35 cicli al minuto."
        ],
        "subs": {
          "clock": "35 cicli al minuto"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Battiti per ciclo",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "140"
          }
        ],
        "flows": [
          "35 cpm"
        ]
      },
      {
        "title": "Ogni ciclo si accorcia a 1,71 s",
        "text": [
          "Più cicli al minuto vuol dire una <b>durata del ciclo</b> più corta: 60 ÷ 35 ≈ 1,71 s, invece di 2 s.",
          "I quattro suoni si dividono ancora il ciclo in parti uguali, quindi ora a ognuno toccano circa 0,43 s."
        ],
        "takeaway": "Durata del ciclo in secondi = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 cicli × 4 battiti = 140 BPM"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Un ciclo",
            "value": "≈ 1,71 s"
          },
          {
            "label": "Ogni suono",
            "value": "≈ 0,43 s"
          }
        ],
        "flows": [
          "ciclo"
        ]
      },
      {
        "title": "Il testo del pattern non è cambiato",
        "text": [
          "Guarda la riga di batteria: è ancora <code>s(\"bd hh sd hh\")</code>. Un pattern dice solo come dividere un ciclo. Quanto dura il ciclo è compito dell'orologio.",
          "Il tempo è <b>globale</b>: un solo orologio per tutto quello che suona, quindi tutti i pattern del set accelerano insieme."
        ],
        "takeaway": "setcpm(BPM / 4) imposta il tempo per la musica con 4 battiti per ciclo. I pattern restano come li hai scritti.",
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Testo del pattern",
            "value": "invariato"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un amico scrive setcpm(60) sopra s(\"bd sd\"). Quanto dura un ciclo, e quanto tocca a ogni suono?",
        "options": [
          "Il ciclo dura 1 s, ogni suono 0,5 s",
          "Il ciclo dura 2 s, ogni suono 1 s",
          "Il ciclo dura 60 s, ogni suono 30 s",
          "Il ciclo dura 1 s, ogni suono 1 s"
        ],
        "why": "Durata del ciclo = 60 ÷ cpm = 60 ÷ 60 = 1 s. Due suoni se lo dividono in parti uguali: 0,5 s ciascuno."
      },
      {
        "q": "La prossima traccia di Mara ha 4 battiti per ciclo e deve andare a 100 BPM. Quale riga le serve?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm conta i cicli, non i battiti. 100 battiti ÷ 4 battiti per ciclo = 25 cicli al minuto. setcpm(100) sarebbe quattro volte troppo veloce."
      }
    ]
  }
});
