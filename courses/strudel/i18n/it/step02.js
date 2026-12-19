// Italiano: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Le parentesi quadre condividono uno slot",
    "summary": "Mara vuole degli hi-hat veloci tra la cassa e il rullante. Le parentesi quadre mettono più suoni in un solo slot senza spostare nient'altro.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "vuole hi-hat veloci"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4c": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "nest": {
        "label": "Parentesi dentro altre parentesi",
        "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"
      }
    },
    "edges": {
      "m-p": "scrive"
    },
    "groups": {
      "cyc": "un ciclo = 2 s",
      "g2": "uno slot = 0,5 s",
      "g4": "uno slot = 0,5 s"
    },
    "steps": [
      {
        "title": "Quattro slot da 0,5 s",
        "text": [
          "La riga di batteria di Mara <code>s(\"bd hh sd hh\")</code> ha quattro elementi, quindi il ciclo di 2 s è tagliato in quattro slot uguali da 0,5 s.",
          "Lei vuole due hi-hat veloci dove c'è il primo <code>hh</code>. Se scrive un altro <code>hh</code>, gli elementi diventano cinque e <b>ogni slot</b> si accorcia a 0,4 s. Il rullante si sposta."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Le parentesi tengono tutto in uno slot",
        "text": [
          "Mette due hi-hat tra <b>parentesi quadre</b>: <code>[hh hh]</code>. Le parentesi contano come un solo elemento, quindi ci sono ancora quattro slot da 0,5 s.",
          "I due hi-hat si dividono quell'unico slot: 0,25 s ciascuno."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd hh\""
        },
        "metrics": [
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Slot 2",
            "value": "0,5 s"
          },
          {
            "label": "Ogni hi-hat lì",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "[hh hh]"
        ]
      },
      {
        "title": "Anche tre in uno slot va bene",
        "text": [
          "Nell'ultimo slot scrive <code>[hh hh hh]</code>. Quello che sta tra le parentesi è una <b>sottosequenza</b>: una piccola sequenza che segue la stessa regola del ciclo.",
          "Il suo tempo si divide in parti uguali: 0,5 s ÷ 3 ≈ 0,167 s per hi-hat."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd [hh hh hh]\""
        },
        "metrics": [
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Slot 4",
            "value": "0,5 s"
          },
          {
            "label": "Ogni hi-hat lì",
            "value": "≈ 0,167 s"
          }
        ],
        "flows": [
          "[hh hh hh]"
        ]
      },
      {
        "title": "Cassa e rullante non si sono mossi",
        "text": [
          "Ora il ciclo contiene sette suoni, ma la cassa parte ancora a 0 s e il rullante a 1 s.",
          "Le parentesi cambiano il tempo solo <b>dentro</b> il proprio slot. Il beat intorno resta stabile."
        ],
        "takeaway": "[a b] = più suoni nel tempo di uno. Fuori dalle parentesi non si muove niente.",
        "subs": {
          "s1": "parte a 0 s",
          "s3": "parte a 1 s"
        },
        "metrics": [
          {
            "label": "Suoni per ciclo",
            "value": "7"
          },
          {
            "label": "bd parte a",
            "value": "0 s"
          },
          {
            "label": "sd parte a",
            "value": "1 s"
          }
        ]
      },
      {
        "title": "Parentesi dentro parentesi",
        "text": [
          "Le parentesi si possono <b>annidare</b>: uno slot dentro uno slot dentro uno slot. In <code>\"bd [hh [hh hh]]\"</code> ci sono due slot da 1 s.",
          "Il secondo è diviso a metà in 0,5 s e 0,5 s, e le parentesi interne dividono ancora a metà la loro parte: 0,25 s ciascuno."
        ],
        "takeaway": "Conta gli elementi di ogni livello e dividi in parti uguali il tempo di quel livello.",
        "metrics": [
          {
            "label": "Slot esterno",
            "value": "1 s"
          },
          {
            "label": "Al suo interno",
            "value": "0,5 s"
          },
          {
            "label": "Dentro ancora",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Al tempo di base (ciclo = 2 s), quanto dura ogni rullante in s(\"bd [sd sd sd sd]\")?",
        "options": [
          "0,25 s: le parentesi sono uno slot da 1 s, diviso tra quattro rullanti",
          "0,4 s: cinque suoni si dividono il ciclo di 2 s",
          "0,5 s: quattro rullanti si dividono il ciclo di 2 s",
          "1 s: ogni rullante ha tutto lo slot delle parentesi"
        ],
        "why": "Il livello più alto ha due elementi, bd e le parentesi, quindi a ognuno tocca 1 s. I quattro rullanti si dividono quel secondo in parti uguali."
      },
      {
        "q": "Mara suona s(\"[bd sd] hh\"). Quando parte l'hi-hat?",
        "options": [
          "A 1 s dall'inizio del ciclo",
          "A 0,67 s dall'inizio del ciclo",
          "A 1,33 s dall'inizio del ciclo",
          "A 0,5 s dall'inizio del ciclo"
        ],
        "why": "Ci sono due elementi al livello più alto, quindi ogni slot dura 1 s. Le parentesi riempiono il primo secondo, e hh parte con il secondo slot."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "L'asterisco accelera, la barra rallenta",
    "summary": "Mara raddoppia gli hi-hat con * e stende una linea di basso di quattro note su 8 secondi con /, senza toccare il tempo.",
    "nodes": {
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "grp": {
        "label": "\"[bd sd]*2\" suona come \"bd sd bd sd\"",
        "sub": "tutto il gruppo gira due volte per ciclo: 0,5 s a suono"
      },
      "n1": {
        "label": "c2",
        "sub": "ciclo 1 · 2 s"
      },
      "n2": {
        "label": "c3",
        "sub": "ciclo 2 · 2 s"
      },
      "n3": {
        "label": "eb2",
        "sub": "ciclo 3 · 2 s"
      },
      "n4": {
        "label": "g2",
        "sub": "ciclo 4 · 2 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "batteria · un ciclo = 2 s",
      "four": "basso · quattro cicli = 8 s"
    },
    "steps": [
      {
        "title": "Quattro slot, e Mara vuole più hi-hat",
        "text": [
          "La riga di batteria di Mara <code>s(\"bd hh sd hh\")</code> ha quattro slot da 0,5 s. Lei vuole che ogni hi-hat suoni due volte.",
          "Due segni cambiano la velocità di un elemento senza cambiare il tempo del set. Sono gli <b>operatori di velocità</b>: <code>*</code> e <code>/</code>."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "hh*2: due volte più veloce, stesso slot",
        "text": [
          "Scrive <code>hh*2</code>. L'<b>asterisco</b> vuol dire \"per\": suona questo elemento 2 volte più veloce. Resta nel suo slot da 0,5 s, quindi lì ci stanno due hi-hat da 0,25 s.",
          "Cassa e rullante non si muovono. <code>hh*2</code> suona uguale a <code>[hh hh]</code>, e si scrive meno."
        ],
        "metrics": [
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Slot di hh*2",
            "value": "0,5 s"
          },
          {
            "label": "Ogni hi-hat",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Un asterisco dopo le parentesi ripete il gruppo",
        "text": [
          "L'asterisco funziona anche su un <b>gruppo</b> tra parentesi quadre. <code>\"[bd sd]*2\"</code> fa girare tutto il gruppo due volte nel suo slot.",
          "Da solo in un ciclo, suona bd sd bd sd: quattro suoni da 0,5 s."
        ],
        "metrics": [
          {
            "label": "Gruppo",
            "value": "bd sd"
          },
          {
            "label": "Volte per ciclo",
            "value": "2"
          },
          {
            "label": "Ogni suono",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "La barra stende un gruppo su più cicli",
        "text": [
          "Per il basso Mara vuole il contrario: lento. <code>[c2 c3 eb2 g2]</code> da solo starebbe in un ciclo, 0,5 s per nota.",
          "La <b>barra</b> divide la velocità. Con <code>/4</code> il gruppo occupa 4 cicli, cioè 8 s. Ogni ciclo suona una nota, lunga 2 s."
        ],
        "takeaway": "Con la barra un pattern diventa più lungo di un ciclo.",
        "metrics": [
          {
            "label": "Senza /4",
            "value": "0,5 s per nota"
          },
          {
            "label": "Con /4",
            "value": "2 s per nota"
          },
          {
            "label": "Loop del basso",
            "value": "8 s"
          }
        ]
      },
      {
        "title": "Due velocità, un orologio",
        "text": [
          "Le due righe suonano insieme. La batteria si ripete ogni 2 s. Al basso servono 8 s per fare il giro, cioè quattro loop di batteria.",
          "L'orologio non è mai cambiato. <code>*</code> e <code>/</code> cambiano la <b>velocità locale</b> dell'elemento a cui sono attaccati, e nient'altro."
        ],
        "takeaway": "x*2: due volte più veloce nel suo slot. [x y]/4: quattro volte più lento, steso su 4 cicli.",
        "metrics": [
          {
            "label": "Loop di batteria",
            "value": "2 s"
          },
          {
            "label": "Loop del basso",
            "value": "8 s"
          },
          {
            "label": "Tempo",
            "value": "invariato"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Al tempo di base (ciclo = 2 s), quanto dura ogni hi-hat in s(\"hh*4 sd\")?",
        "options": [
          "0,25 s: lo slot dura 1 s e contiene quattro hi-hat",
          "0,5 s: quattro hi-hat si dividono il ciclo di 2 s",
          "0,4 s: cinque suoni si dividono il ciclo di 2 s",
          "1 s: ogni hi-hat ha tutto lo slot"
        ],
        "why": "Ci sono due elementi, quindi ogni slot dura 1 s. L'asterisco suona hh quattro volte dentro il suo slot: 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara suona note(\"[c2 g2]/2\"). Quanto dura c2, e dopo quanto si ripete il pattern?",
        "options": [
          "c2 dura 2 s, e il pattern si ripete ogni 4 s",
          "c2 dura 1 s, e il pattern si ripete ogni 2 s",
          "c2 dura 0,5 s, e il pattern si ripete ogni 1 s",
          "c2 dura 4 s, e il pattern si ripete ogni 8 s"
        ],
        "why": "Il gruppo riempirebbe un ciclo (1 s per nota). /2 lo rende due volte più lento: una nota per ogni ciclo di 2 s, 4 s per tutte e due."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Le parentesi angolari fanno a turno",
    "summary": "Mara vuole un rullante in una battuta e un clap in quella dopo. Le parentesi angolari suonano un elemento per ciclo: il loop si allunga e il beat tiene la sua velocità.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "r1c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r1c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r1c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r1c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r2c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c3": {
        "label": "cp",
        "sub": "0,5 s"
      },
      "r2c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r3c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r3c4": {
        "label": "hh",
        "sub": "0,5 s"
      }
    },
    "edges": {},
    "groups": {
      "g1": "ciclo 1 · 0–2 s",
      "g2": "ciclo 2 · 2–4 s",
      "g3": "ciclo 3 · 4–6 s"
    },
    "steps": [
      {
        "title": "Ogni ciclo è uguale",
        "text": [
          "La riga di batteria di Mara <code>s(\"bd hh sd hh\")</code> suona gli stessi quattro suoni a ogni ciclo. Lei vuole che il terzo slot cambi: un rullante in un ciclo, un clap (<code>cp</code>) in quello dopo.",
          "Scrivere <code>cp</code> come quinto elemento non servirebbe. Comprimerebbe cinque suoni in ogni ciclo. Le serve una <b>variazione nel tempo</b>."
        ],
        "metrics": [
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          },
          {
            "label": "Si ripete ogni",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "Parentesi angolari: uno slot, più candidati",
        "text": [
          "Scrive <code>\"bd hh &lt;sd cp&gt; hh\"</code>. Le <b>parentesi angolari</b> contano come un solo elemento, quindi ci sono ancora quattro slot da 0,5 s.",
          "Al loro interno suona un solo elemento per ciclo. Nel ciclo 1 è il primo: <code>sd</code>."
        ],
        "subs": {
          "pat": "\"bd hh <sd cp> hh\""
        },
        "metrics": [
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          },
          {
            "label": "Il ciclo 1 suona",
            "value": "sd"
          }
        ],
        "callout": "il ciclo 1 sceglie sd"
      },
      {
        "title": "Il ciclo 2 suona il clap",
        "text": [
          "Due secondi dopo il ciclo riparte, e le parentesi angolari passano al loro secondo elemento: <code>cp</code>.",
          "Gli elementi <b>fanno a turno</b>, uno per ciclo. Cassa e hi-hat sono come prima, e ogni slot dura ancora 0,5 s."
        ],
        "metrics": [
          {
            "label": "Slot",
            "value": "4"
          },
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          },
          {
            "label": "Il ciclo 2 suona",
            "value": "cp"
          }
        ],
        "flows": [
          "prossimo"
        ]
      },
      {
        "title": "Il ciclo 3 ricomincia la lista",
        "text": [
          "La lista ha solo due elementi, quindi nel ciclo 3 <b>torna da capo</b> al primo: il rullante è di nuovo lì.",
          "I cicli dispari suonano sd, i cicli pari suonano cp. Ora il loop completo è lungo 2 cicli, cioè 4 s."
        ],
        "takeaway": "&lt;a b&gt; suona a in un ciclo e b in quello dopo, poi ricomincia.",
        "metrics": [
          {
            "label": "Il ciclo 3 suona",
            "value": "sd"
          },
          {
            "label": "Si ripete ogni",
            "value": "2 cicli = 4 s"
          }
        ],
        "flows": [
          "prossimo"
        ]
      },
      {
        "title": "Loop più lungo, stessa velocità",
        "text": [
          "Confronta le colonne. Cassa, hi-hat e terzo slot partono negli stessi momenti in ogni ciclo. Il <b>tempo</b> non è cambiato per niente.",
          "Neanche un terzo elemento, come in <code>&lt;sd cp oh&gt;</code>, renderebbe qualcosa più veloce. Il loop sarebbe lungo 3 cicli, 6 s."
        ],
        "takeaway": "Le parentesi quadre rendono i suoni più veloci. Le parentesi angolari rendono il loop più lungo.",
        "subs": {
          "r1c1": "parte a 0 s",
          "r2c1": "parte a 2 s",
          "r3c1": "parte a 4 s"
        },
        "metrics": [
          {
            "label": "Ogni slot",
            "value": "0,5 s"
          },
          {
            "label": "<sd cp>",
            "value": "loop di 4 s"
          },
          {
            "label": "<sd cp oh>",
            "value": "loop di 6 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara suona s(\"hh <bd sd cp>\"). Quali suoni suona il ciclo 4?",
        "options": [
          "hh, poi bd: la lista di tre ricomincia",
          "hh, poi cp: l'ultimo elemento continua a suonare",
          "solo hh: la lista è finita",
          "hh, bd, sd e cp, tutti in un ciclo"
        ],
        "why": "Le parentesi angolari suonano un elemento per ciclo e tornano da capo. I cicli 1, 2, 3 suonano bd, sd, cp, quindi il ciclo 4 è di nuovo bd."
      },
      {
        "q": "Cambia s(\"bd <sd cp>\") in s(\"bd <sd cp oh rim>\"). Che cosa succede alla durata di ogni suono?",
        "options": [
          "Niente: sempre 1 s ciascuno. Cresce solo il loop completo, da 4 s a 8 s",
          "Ogni suono si accorcia, perché cinque suoni si dividono il ciclo",
          "Il ciclo cresce a 8 s, quindi ogni suono si allunga",
          "bd resta di 1 s, e gli altri quattro suoni si dividono la seconda metà, 0,25 s ciascuno"
        ],
        "why": "Le parentesi angolari sono un solo elemento, qualsiasi cosa contengano. Due elementi vuol dire due slot da 1 s; aggiungere candidati aggiunge solo cicli al loop."
      }
    ]
  }
});
