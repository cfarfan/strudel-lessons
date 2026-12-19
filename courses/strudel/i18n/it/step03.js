// Italiano: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Una virgola impila gli strati in un ciclo",
    "summary": "Mara costruisce un beat house con tre strati, cassa, clap e hi-hat, dentro una sola stringa. Ogni strato sta nello stesso ciclo di 2 s, quindi sono allineati.",
    "nodes": {
      "k1": {
        "label": "bd",
        "sub": "a 0 s"
      },
      "k2": {
        "label": "bd",
        "sub": "a 0,5 s"
      },
      "k3": {
        "label": "bd",
        "sub": "a 1 s"
      },
      "k4": {
        "label": "bd",
        "sub": "a 1,5 s"
      },
      "c1": {
        "label": "cp",
        "sub": "a 0,5 s"
      },
      "c2": {
        "label": "cp",
        "sub": "a 1,5 s"
      },
      "h1": {
        "label": "hh",
        "sub": "a 0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "a 0,75 s"
      },
      "h3": {
        "label": "hh",
        "sub": "a 1,25 s"
      },
      "h4": {
        "label": "hh",
        "sub": "a 1,75 s"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "un'impostazione per tutti e tre gli strati"
      }
    },
    "edges": {},
    "groups": {
      "gk": "bd*4 · cassa",
      "gc": "[~ cp]*2 · clap",
      "gh": "[~ hh]*4 · hi-hat"
    },
    "steps": [
      {
        "title": "Uno strato: la cassa",
        "text": [
          "Mara inizia il suo beat house con <code>s(\"bd*4\")</code>: quattro casse per ciclo, una ogni 0,5 s. Quella pulsazione regolare è il <b>beat</b>.",
          "Sopra vuole un clap e degli hi-hat. Scritti dopo la cassa con gli spazi, si metterebbero in coda dietro di lei e si dividerebbero il suo tempo."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Strati",
            "value": "1"
          },
          {
            "label": "Colpi per ciclo",
            "value": "4"
          }
        ]
      },
      {
        "title": "Una virgola apre un secondo strato",
        "text": [
          "Scrive una <b>virgola</b>, poi <code>[~ cp]*2</code>. Una virgola vuol dire \"nello stesso momento\". Quello che segue è un nuovo strato che ha tutto il ciclo di 2 s per sé.",
          "Lo strato del clap è una pausa e un clap, suonati due volte. I clap partono a 0,5 s e a 1,5 s."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Strati",
            "value": "2"
          },
          {
            "label": "Colpi per ciclo",
            "value": "6"
          }
        ]
      },
      {
        "title": "Un terzo strato per gli hi-hat",
        "text": [
          "Un'altra virgola, poi <code>[~ hh]*4</code>: una pausa di 0,25 s e un hi-hat di 0,25 s, quattro volte.",
          "Gli hi-hat partono a 0,25 s, 0,75 s, 1,25 s e 1,75 s. È esattamente a metà tra due casse, il <b>levare</b>."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Strati",
            "value": "3"
          },
          {
            "label": "Colpi per ciclo",
            "value": "10"
          }
        ]
      },
      {
        "title": "Gli strati sono allineati",
        "text": [
          "Ogni strato divide gli stessi 2 s per conto suo, quindi gli strati restano <b>sincronizzati</b>. Leggi una colonna dall'alto in basso: il primo clap e la seconda cassa partono tutti e due a 0,5 s.",
          "I clap cadono sulle casse 2 e 4. Gli hi-hat riempiono i buchi tra le casse."
        ],
        "takeaway": "a, b suona a e b insieme. Ogni lato viene compresso nello stesso ciclo.",
        "metrics": [
          {
            "label": "Cassa 2 + clap 1",
            "value": "0,5 s"
          },
          {
            "label": "Cassa 4 + clap 2",
            "value": "1,5 s"
          }
        ]
      },
      {
        "title": "Una sola catena per tutti gli strati",
        "text": [
          "I tre strati vivono in una sola stringa, quindi sono un solo pattern. Un metodo concatenato dopo la stringa arriva a ogni strato.",
          "<code>.bank(\"RolandTR909\")</code> dà a cassa, clap e hi-hat il suono della stessa drum machine. Questo è il <b>beat house</b> di Mara: 10 colpi per ciclo da una sola riga."
        ],
        "takeaway": "Gli spazi mettono i suoni uno dopo l'altro. Le virgole mettono gli strati uno sopra l'altro.",
        "metrics": [
          {
            "label": "Strati",
            "value": "3"
          },
          {
            "label": "Colpi per ciclo",
            "value": "10"
          },
          {
            "label": "Drum machine",
            "value": "TR909"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Al tempo di base (ciclo = 2 s), quanto dura ogni slot di hi-hat in s(\"bd sd, hh hh hh\")?",
        "options": [
          "Circa 0,67 s: lo strato degli hi-hat divide il ciclo di 2 s per i suoi 3 elementi",
          "0,4 s: cinque suoni si dividono il ciclo",
          "1 s: come bd e sd",
          "Circa 0,33 s: lo strato degli hi-hat ha solo metà del ciclo"
        ],
        "why": "Ogni lato di una virgola ha tutto il ciclo per sé. Due elementi hanno 1 s ciascuno; tre elementi hanno 2 s ÷ 3 ≈ 0,67 s ciascuno."
      },
      {
        "q": "Mara suona s(\"bd*2, hh*4\"). Quali hi-hat partono nello stesso momento di una cassa?",
        "options": [
          "Gli hi-hat 1 e 3, a 0 s e a 1 s",
          "Gli hi-hat 2 e 4, a 0,5 s e a 1,5 s",
          "Tutti e quattro gli hi-hat",
          "Nessuno: una virgola suona prima lo strato della cassa e dopo quello degli hi-hat"
        ],
        "why": "I due strati condividono il ciclo di 2 s. Le casse partono a 0 s e a 1 s; gli hi-hat a 0, 0,5, 1 e 1,5 s. Il primo e il terzo hi-hat coincidono con le casse."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: dà a ogni parte la sua riga",
    "summary": "Mara scrive batteria, basso e melodia su tre righe e ne sente solo una. Con $: davanti suonano tutte e tre insieme, e _$: ne silenzia una senza cancellarla.",
    "nodes": {
      "editor": {
        "label": "Editor di codice",
        "sub": "tre righe",
        "tag": "REPL"
      },
      "drums": {
        "label": "Batteria",
        "sub": "ignorata",
        "tag": "pattern"
      },
      "bass": {
        "label": "Basso",
        "sub": "ignorato",
        "tag": "pattern"
      },
      "mel": {
        "label": "Melodia",
        "sub": "l'ultima riga: suona",
        "tag": "pattern"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "solo la melodia",
        "tag": "audio"
      },
      "signs": {
        "label": "Due segni",
        "sub": "$: suona · _$: muto"
      }
    },
    "edges": {
      "e-d": "riga 1",
      "e-b": "riga 2",
      "e-m": "riga 3"
    },
    "steps": [
      {
        "title": "Tre righe, un solo suono",
        "text": [
          "Mara scrive la batteria, il basso e la melodia su tre righe e preme Ctrl+Enter. Sente solo la melodia di pianoforte.",
          "Questa è la <b>trappola dell'ultima riga</b>. Quando dei pattern semplici si susseguono, Strudel suona solo l'ultimo. Le due righe sopra vengono buttate via."
        ],
        "metrics": [
          {
            "label": "Righe scritte",
            "value": "3"
          },
          {
            "label": "Righe che senti",
            "value": "1"
          }
        ],
        "flows": [
          null,
          "melodia"
        ]
      },
      {
        "title": "$: davanti a ogni riga",
        "text": [
          "Mette <b>$:</b> davanti a ogni pattern. Il segno del dollaro e i due punti dicono a Strudel: suona anche questo, insieme agli altri.",
          "Ora tre pattern girano insieme. Condividono lo stesso orologio, quindi ognuno inizia il suo ciclo nello stesso momento."
        ],
        "takeaway": "Un $: per parte. Senza, suona solo l'ultimo pattern.",
        "subs": {
          "drums": "$: 10 colpi per ciclo",
          "bass": "$: 4 note per ciclo",
          "mel": "$: 4 note per ciclo",
          "out": "tutte e tre le parti",
          "editor": "tre righe con $:"
        },
        "labels": {
          "e-d": "$:",
          "e-b": "$:",
          "e-m": "$:"
        },
        "metrics": [
          {
            "label": "Righe scritte",
            "value": "3"
          },
          {
            "label": "Righe che senti",
            "value": "3"
          }
        ],
        "flows": [
          "batteria",
          "basso",
          "melodia"
        ]
      },
      {
        "title": "_$: silenzia una parte",
        "text": [
          "A metà set Mara vuole che il basso sparisca per un po'. Scrive un trattino basso davanti: <code>_$:</code>, e preme Ctrl+Enter.",
          "La riga è <b>silenziata</b>. Il suo codice resta nell'editor, pronto a tornare. Batteria e melodia continuano a suonare."
        ],
        "subs": {
          "bass": "_$: muto, non cancellato",
          "out": "batteria + melodia"
        },
        "labels": {
          "e-b": "_$:"
        },
        "metrics": [
          {
            "label": "Righe scritte",
            "value": "3"
          },
          {
            "label": "Righe che senti",
            "value": "2"
          }
        ],
        "flows": [
          "_$:",
          null,
          null
        ]
      },
      {
        "title": "Togli il trattino basso: il basso è tornato",
        "text": [
          "Sedici cicli dopo, cioè 32 s, toglie il trattino basso e preme Ctrl+Enter. Il basso rientra <b>a tempo</b> con il resto, perché tutti i pattern seguono lo stesso orologio.",
          "Un carattere fuori, un carattere dentro. È così che chi fa live coding costruisce tensione e rilascio."
        ],
        "subs": {
          "bass": "$: 4 note per ciclo",
          "out": "tutte e tre le parti"
        },
        "labels": {
          "e-b": "$:"
        },
        "metrics": [
          {
            "label": "Muto per",
            "value": "16 cicli = 32 s"
          },
          {
            "label": "Righe che senti",
            "value": "3"
          }
        ],
        "flows": [
          "$:",
          "basso"
        ]
      },
      {
        "title": "Una riga per parte",
        "text": [
          "Da qui in poi la traccia di Mara è una lista di righe <code>$:</code>: batteria, basso, melodia, e più avanti gli accordi. Ogni riga è una <b>parte</b> che lei può cambiare o silenziare da sola.",
          "Modifica una riga, preme Ctrl+Enter, e le altre parti continuano a suonare com'erano."
        ],
        "takeaway": "$: suona un pattern accanto agli altri. _$: lo silenzia e tiene il codice.",
        "metrics": [
          {
            "label": "Parti",
            "value": "3"
          },
          {
            "label": "Per silenziarne una",
            "value": "1 carattere"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un amico scrive due righe senza niente davanti: s(\"bd*4\") e, sotto, note(\"c2 g2\"). Che cosa suona dopo Ctrl+Enter?",
        "options": [
          "Solo le note c2 e g2: vince l'ultimo pattern",
          "Solo la cassa: vince il primo pattern",
          "Tutti e due, la cassa e le note insieme",
          "Niente: due pattern senza $: sono un errore"
        ],
        "why": "Senza $: suona solo l'ultimo pattern. Metti $: davanti a ogni riga per sentirli tutti e due."
      },
      {
        "q": "Mara vuole il silenzio dalla batteria per un breakdown, e più tardi la vuole di nuovo con un solo tasto. Qual è la mossa migliore?",
        "options": [
          "Cambiare il $: della riga di batteria in _$: e premere Ctrl+Enter",
          "Cancellare la riga di batteria e riscriverla più tardi",
          "Premere Ctrl+. e poi Ctrl+Enter quando la batteria deve tornare",
          "Sostituire ogni nome di batteria nella stringa con ~"
        ],
        "why": "_$: silenzia un solo pattern e tiene il suo codice, quindi basta un tasto per riaverlo. Ctrl+. fermerebbe tutte le parti."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Le parentesi tonde distribuiscono i colpi in modo uniforme",
    "summary": "Mara vuole tre casse in una battuta che non suonino squadrate. bd(3,8) distribuisce per lei 3 colpi su 8 passi, e cambiando un numero ottiene un ritmo nuovo.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
      },
      "a1": {
        "label": "bd",
        "sub": "passo 1"
      },
      "a2": {
        "label": "~",
        "sub": "passo 2"
      },
      "a3": {
        "label": "~",
        "sub": "passo 3"
      },
      "a4": {
        "label": "bd",
        "sub": "passo 4"
      },
      "a5": {
        "label": "~",
        "sub": "passo 5"
      },
      "a6": {
        "label": "~",
        "sub": "passo 6"
      },
      "a7": {
        "label": "bd",
        "sub": "passo 7"
      },
      "a8": {
        "label": "~",
        "sub": "passo 8"
      },
      "b1": {
        "label": "hh",
        "sub": "passo 1"
      },
      "b2": {
        "label": "~",
        "sub": "passo 2"
      },
      "b3": {
        "label": "hh",
        "sub": "passo 3"
      },
      "b4": {
        "label": "hh",
        "sub": "passo 4"
      },
      "b5": {
        "label": "~",
        "sub": "passo 5"
      },
      "b6": {
        "label": "hh",
        "sub": "passo 6"
      },
      "b7": {
        "label": "hh",
        "sub": "passo 7"
      },
      "b8": {
        "label": "~",
        "sub": "passo 8"
      },
      "names": {
        "label": "Ritmi antichi, nomi corti",
        "sub": "(3,8): tresillo · (5,8): cinquillo, tutti e due di Cuba"
      }
    },
    "edges": {
      "g1": "3 passi",
      "g2": "3 passi"
    },
    "groups": {
      "ga": "cassa · 8 passi da 0,25 s",
      "gb": "hi-hat · 8 passi da 0,25 s"
    },
    "steps": [
      {
        "title": "Tre casse, scritte a mano",
        "text": [
          "Quattro casse per battuta suonano squadrate. Mara ne vuole tre, distanziate in modo che il beat spinga in avanti. Divide il ciclo in 8 <b>passi</b> da 0,25 s e li scrive tutti.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> funziona, ma deve contare le pause, e basta una svista per rompere il ritmo."
        ],
        "metrics": [
          {
            "label": "Passi",
            "value": "8"
          },
          {
            "label": "Ogni passo",
            "value": "0,25 s"
          },
          {
            "label": "Elementi scritti",
            "value": "8"
          }
        ]
      },
      {
        "title": "bd(3,8) scrive la stessa cosa",
        "text": [
          "Le parentesi tonde dopo un suono creano un <b>ritmo euclideo</b>. Il primo numero dice quanti colpi, il secondo quanti passi.",
          "<code>bd(3,8)</code> vuol dire: 3 casse, distribuite su 8 passi. Le pause le mette Strudel. Il risultato è il pattern che lei aveva scritto a mano."
        ],
        "subs": {
          "pat": "\"bd(3,8)\""
        },
        "metrics": [
          {
            "label": "Colpi",
            "value": "3"
          },
          {
            "label": "Passi",
            "value": "8"
          },
          {
            "label": "Ogni passo",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Uniforme quanto può esserlo 3 in 8",
        "text": [
          "Otto passi non si possono tagliare in tre parti uguali. Quindi i colpi vengono distribuiti <b>nel modo più uniforme possibile</b>: le distanze sono 3 passi, 3 passi e 2 passi.",
          "Le casse partono a 0 s, 0,75 s e 1,5 s. È quell'ultima distanza corta a far spingere in avanti il ritmo."
        ],
        "takeaway": "x(colpi, passi): i colpi sono distribuiti sui passi nel modo più uniforme possibile.",
        "subs": {
          "a1": "a 0 s",
          "a4": "a 0,75 s",
          "a7": "a 1,5 s"
        },
        "metrics": [
          {
            "label": "Distanze",
            "value": "3 + 3 + 2 passi"
          },
          {
            "label": "In secondi",
            "value": "0,75 + 0,75 + 0,5"
          }
        ]
      },
      {
        "title": "Cambia un numero, ottieni un ritmo nuovo",
        "text": [
          "Per l'hi-hat aggiunge una virgola e <code>hh(5,8)</code>: 5 colpi sugli stessi 8 passi. Cadono sui passi 1, 3, 4, 6 e 7.",
          "I due strati usano la stessa <b>griglia di passi</b> da 0,25 s, quindi cassa e hi-hat si incastrano. Ogni cassa ha un hi-hat sopra."
        ],
        "subs": {
          "pat": "\"bd(3,8), hh(5,8)\""
        },
        "metrics": [
          {
            "label": "Cassa",
            "value": "3 passi su 8"
          },
          {
            "label": "Hi-hat",
            "value": "5 passi su 8"
          },
          {
            "label": "Colpi per ciclo",
            "value": "8"
          }
        ]
      },
      {
        "title": "Una notazione corta, tanti ritmi classici",
        "text": [
          "Questi pattern sono molto più vecchi dei computer. Tre su otto è il <b>tresillo</b> cubano; cinque su otto è il cinquillo.",
          "Molti ritmi tradizionali di tutto il mondo si rivelano essere un certo numero di colpi distribuiti in modo uniforme su un certo numero di passi. Mara può provarli cambiando due numeri."
        ],
        "takeaway": "Scegli quanti colpi e quanti passi. Strudel li distanzia per te.",
        "metrics": [
          {
            "label": "(3,8)",
            "value": "tresillo"
          },
          {
            "label": "(5,8)",
            "value": "cinquillo"
          },
          {
            "label": "Numeri scritti",
            "value": "2 per ritmo"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Al tempo di base (ciclo = 2 s), quando partono i due clap di s(\"cp(2,8)\")?",
        "options": [
          "A 0 s e a 1 s: passi 1 e 5, il più lontano possibile",
          "A 0 s e a 0,25 s: i primi due passi",
          "A 0,5 s e a 1,5 s: sui battiti 2 e 4",
          "A 0 s e a 2 s: uno a ogni confine di ciclo"
        ],
        "why": "Due colpi distribuiti in modo uniforme su 8 passi distano 4 passi. Ogni passo dura 0,25 s, quindi i clap partono a 0 s e a 1 s."
      },
      {
        "q": "Quale pattern ha le casse negli stessi momenti di s(\"bd(4,8)\")?",
        "options": [
          "s(\"bd*4\"): una cassa ogni 0,5 s",
          "s(\"bd*8\"): una cassa a ogni passo",
          "s(\"bd(3,8)\") con una cassa in più alla fine",
          "s(\"[bd bd bd bd] ~\"): quattro casse nella prima metà"
        ],
        "why": "Quattro colpi distribuiti in modo uniforme su 8 passi cadono un passo sì e uno no: 0, 0,5, 1 e 1,5 s. È lo stesso tempo di quattro casse uguali."
      }
    ]
  }
});
