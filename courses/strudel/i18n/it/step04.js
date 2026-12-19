// Italiano: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Un nome, tante registrazioni",
    "summary": "L'hi-hat di Mara suona uguale a ogni colpo. Il nome hh è una lista numerata di registrazioni: un numero ne sceglie una, e .bank() cambia tutta la drum machine.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*4\")"
      },
      "s0": {
        "label": "hh:0",
        "sub": "registrazione 1",
        "tag": "sample"
      },
      "s1": {
        "label": "hh:1",
        "sub": "registrazione 2",
        "tag": "sample"
      },
      "s2": {
        "label": "hh:2",
        "sub": "registrazione 3",
        "tag": "sample"
      },
      "s3": {
        "label": "hh:3",
        "sub": "registrazione 4",
        "tag": "sample"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "lo stesso hi-hat, 4 volte",
        "tag": "audio"
      },
      "bank": {
        "label": "bank + _ + nome",
        "sub": "hh diventa RolandTR909_hh"
      }
    },
    "edges": {},
    "groups": {
      "list": "RolandTR909_hh · 4 registrazioni"
    },
    "steps": [
      {
        "title": "Il nome di un suono è una lista",
        "text": [
          "L'hi-hat TR909 di Mara, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, suona identico a ogni colpo. Suona un solo <b>sample</b>, una breve registrazione audio, quattro volte.",
          "Ma il nome <code>hh</code> non indica un solo file. Indica una lista numerata di 4 registrazioni, e finora lei sente solo la numero 0."
        ],
        "metrics": [
          {
            "label": "Registrazioni in lista",
            "value": "4"
          },
          {
            "label": "Usate",
            "value": "1"
          }
        ],
        "flows": [
          "hh",
          "hh:0"
        ]
      },
      {
        "title": "Due punti e un numero ne scelgono un'altra",
        "text": [
          "Scrive <code>hh:2</code>. La parte dopo i due punti è il <b>numero del sample</b>: quale registrazione della lista suonare. Si conta da 0, quindi <code>hh:2</code> è la terza.",
          "Con <code>\"hh hh:2 hh hh:2\"</code> gli hi-hat si alternano tra due registrazioni."
        ],
        "subs": {
          "pat": "s(\"hh hh:2 hh hh:2\")",
          "out": "due hi-hat diversi"
        },
        "metrics": [
          {
            "label": "Registrazioni in lista",
            "value": "4"
          },
          {
            "label": "Usate",
            "value": "2"
          }
        ],
        "flows": [
          "hh",
          null,
          "hh:2",
          null
        ]
      },
      {
        "title": "n() fa dei numeri un pattern a parte",
        "text": [
          "Scrivere <code>hh:</code> ancora e ancora diventa lungo. La funzione <b>n</b> contiene solo i numeri: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Quattro numeri, quattro slot da 0,5 s, quattro registrazioni diverse. I numeri possono usare parentesi, asterischi e parentesi angolari come ogni pattern."
        ],
        "takeaway": "s() sceglie la lista. n() sceglie l'elemento della lista.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "quattro hi-hat diversi"
        },
        "metrics": [
          {
            "label": "Registrazioni in lista",
            "value": "4"
          },
          {
            "label": "Usate",
            "value": "4"
          }
        ],
        "flows": [
          "n 0",
          null,
          "n 1",
          null,
          "n 2",
          null,
          "n 3",
          null
        ]
      },
      {
        "title": "Un numero oltre la fine ricomincia da capo",
        "text": [
          "E se Mara chiede <code>n(\"4\")</code>? La lista finisce a 3. Strudel non si lamenta: il numero <b>torna da capo</b>, all'inizio.",
          "Con 4 registrazioni, 4 suona lo stesso file di 0, e 5 lo stesso di 1."
        ],
        "subs": {
          "pat": "n(\"4\").s(\"hh\")",
          "out": "di nuovo il primo hi-hat"
        },
        "metrics": [
          {
            "label": "Richiesto",
            "value": "n 4"
          },
          {
            "label": "Suona",
            "value": "hh:0"
          }
        ],
        "flows": [
          "n 4",
          "hh:0"
        ],
        "callout": "4 torna a 0"
      },
      {
        "title": ".bank() cambia tutta la drum machine",
        "text": [
          "Da dove arriva questa lista? <code>.bank(\"RolandTR909\")</code> mette il nome della macchina e un trattino basso davanti a ogni nome di suono. <code>hh</code> diventa <code>RolandTR909_hh</code>, e <code>bd</code> diventa <code>RolandTR909_bd</code>.",
          "Un <b>bank</b> è l'insieme delle liste di una drum machine. Cambia quella sola parola e tutta la batteria del pattern cambia con lei."
        ],
        "takeaway": "Nome = quale lista. Numero = quale registrazione. Bank = quale drum machine.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "quattro hi-hat TR909"
        },
        "metrics": [
          {
            "label": "hh",
            "value": "RolandTR909_hh"
          },
          {
            "label": "bd",
            "value": "RolandTR909_bd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La lista RolandTR909_hh ha 4 registrazioni. Mara suona n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Quale registrazione suona il sesto colpo (n = 5)?",
        "options": [
          "La seconda, la stessa di n = 1",
          "Nessuna: un numero oltre la fine è muto",
          "L'ultima, la stessa di n = 3",
          "La prima, la stessa di n = 0"
        ],
        "why": "I numeri oltre la fine tornano da capo. Con 4 registrazioni, 4 è uguale a 0 e 5 è uguale a 1."
      },
      {
        "q": "Suona s(\"sd\").bank(\"RolandTR808\"). Qual è il nome completo del suono che Strudel va a cercare?",
        "options": [
          "RolandTR808_sd",
          "sd_RolandTR808",
          "RolandTR808:sd",
          "sd:808"
        ],
        "why": "bank mette il nome della drum machine e un trattino basso davanti al nome del suono. I due punti servono per i numeri dei sample."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "I sample si scaricano la prima volta che suonano",
    "summary": "Mara lancia un drum break nuovo di zecca davanti al pubblico e il primo colpo è muto. I file audio si scaricano al primo uso, quindi impara a suonare i suoni nuovi una volta, piano, in anticipo.",
    "nodes": {
      "editor": {
        "label": "Editor di codice",
        "sub": "dal vivo sul palco",
        "tag": "REPL"
      },
      "map": {
        "label": "Mappa dei sample",
        "sub": "solo nomi + URL"
      },
      "repo": {
        "label": "Repo GitHub",
        "sub": "tidalcycles/dirt-samples"
      },
      "cache": {
        "label": "Audio caricato",
        "sub": "breaks165, in memoria",
        "tag": "cache"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "il beat house",
        "tag": "audio"
      }
    },
    "edges": {
      "e-m": "samples(…)",
      "m-r": "strudel.json",
      "e-o": "colpi",
      "r-c": "file audio"
    },
    "steps": [
      {
        "title": "All'inizio è caricata solo una mappa",
        "text": [
          "Prima del set Mara aggiunge una libreria: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel scarica da quel repo un solo piccolo file, <code>strudel.json</code>.",
          "È una <b>mappa dei sample</b>: una lista di nomi di suoni con l'URL di ogni file audio. Nessun audio è stato ancora scaricato."
        ],
        "metrics": [
          {
            "label": "Mappa caricata",
            "value": "sì"
          },
          {
            "label": "File audio caricati",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "strudel.json"
        ]
      },
      {
        "title": "Un suono nuovo, davanti al pubblico",
        "text": [
          "Dopo dieci minuti scrive <code>s(\"breaks165\")</code>, un drum break di quella libreria, e preme Ctrl+Enter.",
          "Strudel trova il nome nella mappa e solo adesso chiede al repo il file audio. Questo è il <b>lazy loading</b>: non si scarica niente finché non serve."
        ],
        "labels": {
          "e-m": "cerca",
          "m-r": "scarica"
        },
        "metrics": [
          {
            "label": "File audio caricati",
            "value": "0"
          },
          {
            "label": "breaks165",
            "value": "in download"
          }
        ],
        "flows": [
          "breaks165?",
          "GET file"
        ]
      },
      {
        "title": "Il primo colpo è muto",
        "text": [
          "L'orologio non aspetta i download. Metti che il file ci metta 0,8 s ad arrivare con il Wi-Fi del locale. Il primo colpo del break doveva partire subito, e non c'era niente da suonare.",
          "Questa è la <b>trappola del primo colpo</b>: il grande ingresso che Mara aveva preparato è un buco nella musica."
        ],
        "subs": {
          "out": "beat, niente break"
        },
        "metrics": [
          {
            "label": "Download",
            "value": "0,8 s"
          },
          {
            "label": "Primo colpo",
            "value": "muto"
          }
        ],
        "flows": [
          "breaks165"
        ]
      },
      {
        "title": "Una volta caricato, resta caricato",
        "text": [
          "Il file arriva e Strudel lo tiene in memoria. Dal colpo dopo in poi il break suona a tempo, ogni volta.",
          "Ogni suono viene <b>caricato una volta sola</b>. Solo il primissimo uso paga il download."
        ],
        "subs": {
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "File audio caricati",
            "value": "1"
          },
          {
            "label": "Colpi successivi",
            "value": "a tempo"
          }
        ],
        "flows": [
          null,
          "breaks165"
        ]
      },
      {
        "title": "La soluzione: suonalo piano prima che ti serva",
        "text": [
          "Quindi Mara fa un <b>riscaldamento</b>. Un minuto prima dell'ingresso aggiunge il break con <code>.gain(0.05)</code>, quasi muto. Il download avviene mentre nessuno ci fa caso.",
          "Quando arriva il momento alza il gain. Il file è già in memoria, e il primo colpo forte arriva."
        ],
        "takeaway": "Un sample nuovo può saltare il primo colpo. Fallo partire una volta, piano, prima del momento che conta.",
        "subs": {
          "cache": "breaks165, pronto prima",
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "Gain di riscaldamento",
            "value": "0.05"
          },
          {
            "label": "Primo colpo forte",
            "value": "a tempo"
          }
        ],
        "flows": [
          "breaks165",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il set di Mara usa una cassa che ha suonato tutta la sera e un sample vocale che non ha mai fatto partire. Quale primo colpo rischia di essere muto?",
        "options": [
          "La voce: il suo file audio si scarica solo quando suona per la prima volta",
          "La cassa: i file usati spesso vengono tolti dalla memoria",
          "Tutti e due: ogni colpo scarica di nuovo il suo file",
          "Nessuno dei due: tutto l'audio si scarica quando si apre la pagina"
        ],
        "why": "All'inizio è caricata solo la mappa di nomi e URL. Ogni file audio si scarica al primo uso e poi resta, quindi rischiano solo i suoni mai suonati."
      },
      {
        "q": "Che cosa scarica samples('github:tidalcycles/dirt-samples') quando Mara lo esegue?",
        "options": [
          "Un solo file, strudel.json, che collega i nomi dei suoni agli URL degli audio",
          "Tutti i file audio del repository",
          "Solo i file audio che il suo codice nomina",
          "Niente finché non suona il primo suono"
        ],
        "why": "samples() carica una mappa. L'audio dietro ogni nome resta sul server finché un pattern non suona quel nome per la prima volta."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Taglia un sample lungo in pezzi da suonare",
    "summary": "Mara ha un drum break registrato e vuole tirarne fuori un ritmo suo. slice taglia la registrazione in 8 pezzi numerati, e un pattern di numeri li suona in un ordine nuovo.",
    "nodes": {
      "brk": {
        "label": "breaks165",
        "sub": "una lunga registrazione di batteria",
        "tag": "sample"
      },
      "cut": {
        "label": ".slice(8, \"…\")",
        "sub": "taglia, poi suona per numero",
        "tag": "funzione"
      },
      "b0": {
        "label": "0",
        "sub": "pezzo"
      },
      "b1": {
        "label": "1",
        "sub": "pezzo"
      },
      "b2": {
        "label": "2",
        "sub": "pezzo"
      },
      "b3": {
        "label": "3",
        "sub": "pezzo"
      },
      "b4": {
        "label": "4",
        "sub": "pezzo"
      },
      "b5": {
        "label": "5",
        "sub": "pezzo"
      },
      "b6": {
        "label": "6",
        "sub": "pezzo"
      },
      "b7": {
        "label": "7",
        "sub": "pezzo"
      },
      "c0": {
        "label": "0",
        "sub": "a 0 s"
      },
      "c1": {
        "label": "3",
        "sub": "a 0,25 s"
      },
      "c2": {
        "label": "2",
        "sub": "a 0,5 s"
      },
      "c3": {
        "label": "1",
        "sub": "a 0,75 s"
      },
      "c4": {
        "label": "4",
        "sub": "a 1 s"
      },
      "c5": {
        "label": "7",
        "sub": "a 1,25 s"
      },
      "c6": {
        "label": "6",
        "sub": "a 1,5 s"
      },
      "c7": {
        "label": "5",
        "sub": "a 1,75 s"
      },
      "tip": {
        "label": "L'ordine è un pattern normale",
        "sub": "pause, parentesi e * funzionano: \"0 ~ 0 3 [4 4] 7 6 ~\""
      }
    },
    "edges": {
      "b-c": "taglia in 8"
    },
    "groups": {
      "gb": "la registrazione, tagliata in 8 pezzi uguali",
      "gc": "un ciclo = 2 s"
    },
    "steps": [
      {
        "title": "Una sola registrazione lunga",
        "text": [
          "Dalla libreria di sample Mara carica <code>breaks165</code>, un <b>drum break</b>: un batterista che suona un pattern completo di casse, rullanti e hi-hat, registrato come un unico sample lungo.",
          "<code>s(\"breaks165\")</code> fa partire quella registrazione dall'inizio una volta per ciclo. Lei può solo prendere il ritmo del batterista così com'è."
        ],
        "metrics": [
          {
            "label": "Sample",
            "value": "1"
          },
          {
            "label": "Pezzi che può suonare",
            "value": "1"
          }
        ]
      },
      {
        "title": "slice(8) la taglia in 8 pezzi",
        "text": [
          "Concatena <code>.slice(8, …)</code>. Il primo argomento dice in quanti pezzi uguali tagliare. Ogni pezzo è una <b>fetta</b>, e le fette sono numerate da 0 a 7.",
          "La fetta 0 è il primo ottavo della registrazione, la fetta 7 l'ultimo."
        ],
        "metrics": [
          {
            "label": "Pezzi",
            "value": "8"
          },
          {
            "label": "Numerati",
            "value": "da 0 a 7"
          }
        ]
      },
      {
        "title": "Un pattern di numeri sceglie l'ordine",
        "text": [
          "Il secondo argomento è un pattern di numeri di fetta: <code>\"0 3 2 1 4 7 6 5\"</code>. Questo è l'<b>ordine di esecuzione</b>.",
          "Otto numeri si dividono il ciclo di 2 s, quindi ci sono otto slot da 0,25 s. Ogni slot suona la fetta con il numero che sta lì."
        ],
        "metrics": [
          {
            "label": "Slot per ciclo",
            "value": "8"
          },
          {
            "label": "Ogni slot",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Le fette 1 e 3 si scambiano di posto",
        "text": [
          "Segui due pezzi. La fetta 3 ora suona nel secondo slot, a 0,25 s. La fetta 1 suona nel quarto slot, a 0,75 s. Si sono <b>scambiate</b>.",
          "Le fette 5 e 7 si scambiano allo stesso modo. I suoni di batteria sono del batterista, ma ora il ritmo è di Mara."
        ],
        "takeaway": "slice(8, \"…\"): taglia in 8, poi suona i pezzi nell'ordine dei numeri.",
        "metrics": [
          {
            "label": "La fetta 3 suona a",
            "value": "0,25 s"
          },
          {
            "label": "La fetta 1 suona a",
            "value": "0,75 s"
          }
        ],
        "flows": [
          "fetta 3",
          "fetta 1"
        ]
      },
      {
        "title": "I numeri sono mini-notation",
        "text": [
          "L'ordine è scritto tra virgolette doppie, quindi qui funziona tutto quello che hai visto nei passi precedenti: un numero si può ripetere, un <code>~</code> lascia un buco, le parentesi comprimono due fette in uno slot.",
          "Una sola registrazione è diventata un piccolo <b>drum kit</b> di 8 suoni che Mara suona per numero."
        ],
        "takeaway": "Un sample lungo più slice ti dà dei pezzi da mettere in pattern come ogni altro suono.",
        "metrics": [
          {
            "label": "Sample",
            "value": "1"
          },
          {
            "label": "Pezzi che può suonare",
            "value": "8"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara suona s(\"breaks165\").slice(4, \"3 2 1 0\"). Che cosa sente in un ciclo?",
        "options": [
          "I quattro quarti del break in ordine inverso, e ogni quarto suona in avanti",
          "Tutta la registrazione suonata all'indietro, come un nastro al contrario",
          "Solo l'ultimo quarto del break, quattro volte",
          "Il break a quattro volte la sua velocità"
        ],
        "why": "slice taglia il sample in pezzi numerati e il pattern ne decide l'ordine. Cambia l'ordine; l'audio dentro ogni pezzo no."
      },
      {
        "q": "Al tempo di base (ciclo = 2 s), che cosa suona s(\"breaks165\").slice(8, \"0 0 0 0\")?",
        "options": [
          "Il primo ottavo del break quattro volte, una ogni 0,5 s",
          "La prima metà del break, perché suonano quattro pezzi",
          "Il primo ottavo una volta, poi silenzio",
          "Tutti e otto i pezzi in ordine, due volte più veloci"
        ],
        "why": "Il primo numero dice in quanti pezzi tagliare; il pattern decide quale pezzo suona in ogni slot. Quattro elementi vuol dire quattro slot da 0,5 s, e tutti suonano la fetta 0."
      }
    ]
  }
});
