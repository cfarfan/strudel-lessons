// Italiano: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Casuale, ma uguale ogni volta",
    "summary": "Mara lascia che il caso tolga e cambi alcuni dei suoi hi-hat, e scopre perché il risultato \"casuale\" è identico ogni volta che fa partire il set.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*8\")"
      },
      "dice": {
        "label": "Caso",
        "sub": "toglie: 50% per colpo",
        "tag": "funzione"
      },
      "cyc": {
        "label": "Orologio",
        "sub": "adesso: ciclo 3"
      },
      "h0": {
        "label": "hh"
      },
      "h1": {
        "label": "hh"
      },
      "h2": {
        "label": "hh"
      },
      "h3": {
        "label": "hh"
      },
      "h4": {
        "label": "hh"
      },
      "h5": {
        "label": "hh"
      },
      "h6": {
        "label": "hh"
      },
      "h7": {
        "label": "hh"
      },
      "r0": {
        "label": "hh",
        "sub": "suona"
      },
      "r1": {
        "label": "hh",
        "sub": "suona"
      },
      "r2": {
        "label": "hh",
        "sub": "suona"
      },
      "r3": {
        "label": "hh",
        "sub": "tolto"
      },
      "r4": {
        "label": "hh",
        "sub": "suona"
      },
      "r5": {
        "label": "hh",
        "sub": "suona"
      },
      "r6": {
        "label": "hh",
        "sub": "suona"
      },
      "r7": {
        "label": "hh",
        "sub": "tolto"
      }
    },
    "edges": {
      "p-d": "8 colpi",
      "d-h": "tiene o toglie",
      "c-d": "il tempo"
    },
    "groups": {
      "g1": "ciclo 3 = 2 s",
      "g2": "di nuovo il ciclo 3, dopo uno stop e una nuova partenza"
    },
    "steps": [
      {
        "title": "Otto hi-hat, tutti uguali",
        "text": [
          "La riga di hi-hat di Mara è <code>s(\"hh*8\")</code>: 8 colpi per ciclo, uno ogni 0,25 s, a ogni ciclo, per 20 minuti. Sembra una macchina.",
          "Un batterista lascerebbe fuori qualche colpo. Mara vuole <b>variazione</b> senza scrivere a mano ogni ciclo. Guarda un ciclo del suo set, il ciclo 3."
        ],
        "metrics": [
          {
            "label": "Hi-hat per ciclo",
            "value": "8"
          },
          {
            "label": "Uno ogni",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Un punto di domanda lancia una moneta per colpo",
        "text": [
          "Aggiunge un carattere: <code>s(\"hh*8?\")</code>. Il <b>?</b> dà a ogni colpo il 50% di probabilità di essere tolto.",
          "Nel ciclo disegnato qui, 4 degli 8 hi-hat sono spariti. Un altro ciclo perde altri hi-hat, a volte 3, a volte 5. In media, la metà."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "suona",
          "h1": "tolto",
          "h2": "suona",
          "h3": "tolto",
          "h4": "tolto",
          "h5": "suona",
          "h6": "suona",
          "h7": "tolto"
        },
        "metrics": [
          {
            "label": "Probabilità di toglierlo",
            "value": "50%"
          },
          {
            "label": "Sentiti in questo ciclo",
            "value": "4 su 8"
          }
        ],
        "flows": [
          null,
          "ne restano 4"
        ]
      },
      {
        "title": ".degradeBy(0.2): scegli tu quanto",
        "text": [
          "La metà è tanto. La funzione <b>degradeBy</b> fa lo stesso lavoro con una quantità scelta da te: <code>.degradeBy(0.2)</code> toglie il 20% dei colpi.",
          "Con 8 hi-hat per ciclo vuol dire 1 o 2 tolti nella maggior parte dei cicli. Nella stringa puoi scrivere la stessa cosa come <code>\"hh*8?0.2\"</code>."
        ],
        "subs": {
          "pat": "s(\"hh*8\").degradeBy(0.2)",
          "dice": "toglie: 20% per colpo",
          "h1": "suona",
          "h4": "suona"
        },
        "metrics": [
          {
            "label": "Probabilità di toglierlo",
            "value": "20%"
          },
          {
            "label": "Sentiti in questo ciclo",
            "value": "6 su 8"
          }
        ],
        "flows": [
          null,
          "ne restano 6"
        ]
      },
      {
        "title": "I dadi leggono l'orologio",
        "text": [
          "Ecco la sorpresa. Strudel non tira dadi nuovi a ogni esecuzione. Calcola ogni scelta \"casuale\" dal tempo: quale ciclo, e in che punto. Questa è <b>casualità ripetibile</b>.",
          "Ferma con Ctrl+. e riparti: il ciclo 3 toglie esattamente gli stessi hi-hat. Quello che Mara ha provato è quello che sente il pubblico."
        ],
        "takeaway": "Stesso codice + stesso ciclo = stesso risultato \"casuale\".",
        "metrics": [
          {
            "label": "In prova, ciclo 3",
            "value": "6 su 8"
          },
          {
            "label": "Stasera, ciclo 3",
            "value": "gli stessi 6"
          }
        ],
        "flows": [
          "ciclo 3",
          "stessi tagli"
        ]
      },
      {
        "title": ".sometimes: cambia i colpi, li tiene tutti",
        "text": [
          "Il caso può anche cambiare i colpi e tenerli. <code>.sometimes(x =&gt; x.speed(2))</code> applica la funzione a circa metà dei colpi.",
          "Quegli hi-hat suonano a velocità doppia, quindi sembrano più corti e più acuti. <b>sometimes</b> è ripetibile allo stesso modo: cambiano gli stessi hi-hat ogni volta che torna il ciclo 3 dopo una nuova partenza."
        ],
        "takeaway": "? e degradeBy tolgono colpi, sometimes li cambia. Tutti e tre danno lo stesso risultato nello stesso ciclo.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "cambia: 50% per colpo",
          "h0": "speed 2",
          "h1": "speed 1",
          "h2": "speed 2",
          "h3": "speed 1",
          "h4": "speed 1",
          "h5": "speed 2",
          "h6": "speed 2",
          "h7": "speed 1"
        },
        "labels": {
          "d-h": "cambia o no"
        },
        "metrics": [
          {
            "label": "Hi-hat sentiti",
            "value": "8 su 8"
          },
          {
            "label": "Cambiati in questo ciclo",
            "value": "4"
          }
        ],
        "flows": [
          "ciclo 3",
          "ne cambia 4"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In prova, s(\"cp*8?\") ha lasciato all'inizio del ciclo 10 un vuoto che a Mara è piaciuto tantissimo. Stasera fa partire il set dall'inizio con lo stesso codice. Che cosa succede al ciclo 10?",
        "options": [
          "Lo stesso vuoto: le scelte casuali dipendono solo dal tempo",
          "Probabilmente qualcos'altro: ogni esecuzione tira dadi nuovi",
          "Nessun vuoto: la casualità si spegne dopo la prima esecuzione",
          "Dipende da quanto è veloce il suo portatile"
        ],
        "why": "Strudel calcola i valori \"casuali\" dalla posizione nel tempo. Lo stesso codice, interrogato sullo stesso ciclo, dà la stessa risposta a ogni esecuzione."
      },
      {
        "q": "Suona s(\"cp*16\").degradeBy(0.25). Quanti clap sente più o meno per ciclo, in media?",
        "options": [
          "12",
          "4",
          "16",
          "8"
        ],
        "why": "degradeBy(0.25) toglie il 25% degli eventi. Un quarto di 16 è 4, quindi ne restano circa 12. Il numero esatto varia da ciclo a ciclo."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Cambia un ciclo su quattro",
    "summary": "Mara aggiunge un fill di batteria che arriva da solo ogni 8 secondi: lastOf lascia stare tre cicli e cambia il quarto.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Funzione",
        "sub": ".lastOf(4, x => x.fast(2))",
        "tag": "funzione"
      },
      "k0": {
        "label": "1° ciclo",
        "sub": "4 colpi"
      },
      "k1": {
        "label": "2° ciclo",
        "sub": "4 colpi"
      },
      "k2": {
        "label": "3° ciclo",
        "sub": "4 colpi"
      },
      "k3": {
        "label": "4° ciclo",
        "sub": "4 colpi"
      },
      "z0": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z1": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z2": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z3": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z4": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z5": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z6": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z7": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Conta i cicli, cambiane uno",
        "sub": ".lastOf(8, x => x.rev()): un ciclo su 8 al contrario, una volta ogni 16 s"
      }
    },
    "edges": {
      "p-f": "ogni ciclo",
      "f-l": "solo il 4°",
      "f-f": "solo il 1°"
    },
    "groups": {
      "g1": "4 cicli = 8 s",
      "g2": "dentro il 4° ciclo: 2 s"
    },
    "steps": [
      {
        "title": "Quattro cicli, tutti uguali",
        "text": [
          "Il loop di batteria di Mara suona gli stessi 4 colpi a ogni ciclo: 16 colpi in 8 secondi, senza nessun punto di riferimento.",
          "I batteristi segnano la fine di un gruppo di battute con un <b>fill</b>: una variazione corta e più fitta che dice \"adesso inizia qualcosa di nuovo\". Mara ne vuole uno senza toccare la tastiera ogni volta."
        ],
        "metrics": [
          {
            "label": "4 cicli",
            "value": "8 s"
          },
          {
            "label": "Colpi",
            "value": "16"
          }
        ]
      },
      {
        "title": "lastOf(4, …) sceglie il quarto",
        "text": [
          "<b>lastOf</b> prende un numero e una funzione. Conta i cicli a gruppi di 4 e applica la funzione solo all'ultimo di ogni gruppo.",
          "I cicli da 1 a 3 passano intatti. Il 4° passa da <code>x =&gt; x.fast(2)</code>, la forma arrow function che conosci da off."
        ],
        "subs": {
          "k3": "8 colpi"
        },
        "metrics": [
          {
            "label": "Intatti",
            "value": "3 cicli"
          },
          {
            "label": "Cambiato",
            "value": "1 ciclo"
          }
        ],
        "flows": [
          null,
          "fast(2)"
        ]
      },
      {
        "title": "Il fill: 8 colpi in 2 secondi",
        "text": [
          "Dentro il 4° ciclo il loop suona a <b>tempo doppio</b>: bd hh sd hh due volte, 8 colpi da 0,25 s.",
          "Poi il conto ricomincia e seguono tre cicli tranquilli. Il fill torna ogni 4 × 2 s = 8 s. Ora un gruppo di 4 cicli ha 4 + 4 + 4 + 8 = 20 colpi."
        ],
        "takeaway": "lastOf(4, f): tre cicli come scritti, il quarto passa da f.",
        "metrics": [
          {
            "label": "Fill ogni",
            "value": "8 s"
          },
          {
            "label": "Colpi ogni 8 s",
            "value": "20"
          }
        ]
      },
      {
        "title": "firstOf(4, …) sceglie il primo",
        "text": [
          "<b>firstOf</b> è l'immagine allo specchio: stesso numero, stessa funzione, applicata al primo ciclo di ogni 4.",
          "Ora il ciclo fitto apre ogni gruppo e ne seguono tre tranquilli. Usa lastOf per portare verso un cambio, firstOf per annunciarne uno."
        ],
        "subs": {
          "fn": ".firstOf(4, x => x.fast(2))",
          "k0": "8 colpi",
          "k3": "4 colpi"
        },
        "metrics": [
          {
            "label": "Cambiato",
            "value": "il 1° di 4"
          },
          {
            "label": "Colpi ogni 8 s",
            "value": "20"
          }
        ],
        "flows": [
          "fast(2)"
        ]
      },
      {
        "title": "Qualsiasi numero, qualsiasi funzione",
        "text": [
          "Tutti e due gli argomenti sono liberi. <code>.lastOf(8, x =&gt; x.rev())</code> suona un ciclo su 8 al contrario, una volta ogni 16 secondi.",
          "Chi ascolta sente la musica a gruppi di 4 o 8 cicli, chiamati <b>frasi</b>. Con una riga, il loop di Mara segna da solo le sue frasi mentre lei ha le mani occupate in altro."
        ],
        "takeaway": "firstOf e lastOf contano i cicli e ne cambiano uno ogni n. Un fill che si suona da solo.",
        "subs": {
          "fn": ".lastOf(n, x => …)",
          "k0": "4 colpi",
          "k3": "cambiato"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara scrive s(\"bd sd\").lastOf(8, x => x.fast(2)) al tempo di base (un ciclo = 2 s). Ogni quanto arriva il ciclo veloce?",
        "options": [
          "Ogni 16 s",
          "Ogni 8 s",
          "Ogni 2 s",
          "Ogni 4 s"
        ],
        "why": "lastOf(8, …) cambia un ciclo ogni 8. Otto cicli da 2 s sono 16 s."
      },
      {
        "q": "Suona s(\"bd sd\").firstOf(3, x => x.fast(2)). Quanti colpi ci sono nei primi 3 cicli?",
        "options": [
          "8",
          "6",
          "12",
          "10"
        ],
        "why": "Solo il primo di ogni 3 cicli è raddoppiato: 4 colpi, poi 2, poi 2. In tutto 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Una mascherina sopra un pattern: struct e mask",
    "summary": "Mara appoggia sul suo accordo un secondo pattern molto semplice, come una mascherina: struct dà un ritmo all'accordo, mask accende e spegne cicli interi.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "note(\"[c3,eb3,g3]\")"
      },
      "fn": {
        "label": "Mascherina",
        "sub": ".struct(\"x ~ x x\")",
        "tag": "funzione"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "quello che passa",
        "tag": "audio"
      },
      "a": {
        "label": "Accordo di do minore: c3 eb3 g3",
        "sub": "tenuto per tutti i 2 s"
      },
      "b0": {
        "label": "x",
        "sub": "0 s"
      },
      "b1": {
        "label": "~",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "x",
        "sub": "1 s"
      },
      "b3": {
        "label": "x",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "accordo",
        "sub": "slot da 0,5 s"
      },
      "c1": {
        "label": "silenzio",
        "sub": "0,5 s"
      },
      "c2": {
        "label": "accordo",
        "sub": "slot da 0,5 s"
      },
      "c3": {
        "label": "accordo",
        "sub": "slot da 0,5 s"
      },
      "ma0": {
        "label": "1° ciclo",
        "sub": "accordo, pausa, accordo, accordo"
      },
      "ma1": {
        "label": "2° ciclo",
        "sub": "accordo, pausa, accordo, accordo"
      },
      "mb0": {
        "label": "1",
        "sub": "lascia passare"
      },
      "mb1": {
        "label": "0",
        "sub": "blocca"
      },
      "mc0": {
        "label": "3 accordi",
        "sub": "da 0 s a 2 s"
      },
      "mc1": {
        "label": "silenzio",
        "sub": "da 2 s a 4 s"
      },
      "rule": {
        "label": "struct: la mascherina decide QUANDO · mask: la mascherina decide SE",
        "sub": "le note arrivano sempre dal pattern sotto"
      }
    },
    "edges": {},
    "groups": {
      "g1": "un ciclo = 2 s",
      "g2": "due cicli = 4 s"
    },
    "steps": [
      {
        "title": "Un accordo senza ritmo",
        "text": [
          "Mara suona un accordo di do minore: c3, eb3 e g3 insieme. Scritto così suona una volta per ciclo e risuona per tutti i 2 secondi.",
          "Le note sono giuste, ma non si muove niente. Lei vuole che lo stesso accordo colpisca con un <b>ritmo</b>, e non vuole riscrivere le tre note per ogni colpo."
        ],
        "metrics": [
          {
            "label": "Accordi per ciclo",
            "value": "1"
          },
          {
            "label": "Durata",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "struct: un ritmo scritto con x e ~",
        "text": [
          "<b>struct</b> prende un secondo pattern che non contiene nessuna nota, solo un ritmo. Una <code>x</code> vuol dire \"qui parte qualcosa\", una <code>~</code> vuol dire \"qui niente\".",
          "<code>.struct(\"x ~ x x\")</code> taglia il ciclo in 4 slot da 0,5 s: colpo, pausa, colpo, colpo."
        ],
        "metrics": [
          {
            "label": "Slot",
            "value": "4 × 0,5 s"
          },
          {
            "label": "x",
            "value": "3"
          },
          {
            "label": "~",
            "value": "1"
          }
        ]
      },
      {
        "title": "L'accordo si vede attraverso i buchi",
        "text": [
          "Pensa al ritmo come a una <b>mascherina</b> appoggiata sull'accordo. Dove c'è una x, l'accordo passa. Dove c'è una ~, no.",
          "Gli altoparlanti suonano l'accordo a 0 s, 1 s e 1,5 s, ogni volta nel suo slot da 0,5 s. Le note arrivano dal primo pattern, i tempi dalla mascherina."
        ],
        "takeaway": "struct tiene le note e sostituisce il ritmo.",
        "metrics": [
          {
            "label": "Accordi per ciclo",
            "value": "3"
          },
          {
            "label": "Uno slot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "accordo",
          null,
          null
        ]
      },
      {
        "title": "mask: una mascherina per cicli interi",
        "text": [
          "<b>mask</b> usa 1 e 0 allo stesso modo, ma non aggiunge nessun ritmo. Decide solo se quello che c'è già può passare: 1 lo lascia passare, 0 lo blocca.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> ha un valore per ciclo. Gli accordi suonano per 2 s, poi 2 s di silenzio, e così via."
        ],
        "subs": {
          "pat": "accordo + ritmo",
          "fn": ".mask(\"<1 0>\")"
        },
        "metrics": [
          {
            "label": "Ciclo 1",
            "value": "3 accordi"
          },
          {
            "label": "Ciclo 2",
            "value": "0 accordi"
          }
        ]
      },
      {
        "title": "Due mascherine, due domande",
        "text": [
          "Tutte e due le funzioni appoggiano un semplice pattern acceso/spento sopra un altro pattern. struct risponde a <em>quando</em> succedono le cose. mask risponde a <em>se</em> succedono.",
          "Così <b>ritmo e note restano separati</b>: Mara può cambiare l'accordo e tenere il ritmo, o cambiare il ritmo e tenere l'accordo, modificando una sola stringa."
        ],
        "takeaway": "struct(\"x ~ x x\") impone un ritmo. mask(\"&lt;1 0&gt;\") lo lascia passare o lo silenzia."
      }
    ],
    "quiz": [
      {
        "q": "Mara suona note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Che cosa sente in un ciclo di 2 s?",
        "options": [
          "Tre note di basso da 0,5 s, con silenzio da 1 s a 1,5 s",
          "Una nota di basso che dura 2 s",
          "Quattro note di basso da 0,5 s",
          "Tre note di basso che si dividono i 2 s in parti uguali"
        ],
        "why": "struct impone il suo ritmo alla nota. Quattro slot da 0,5 s: x, x, ~, x. La nota suona nei tre slot con la x e il terzo slot resta muto."
      },
      {
        "q": "Aggiunge .mask(\"<1 1 1 0>\") alla sua cassa s(\"bd*4\"). Che cosa succede?",
        "options": [
          "La cassa suona per 3 cicli (6 s), poi tace per 1 ciclo (2 s)",
          "La cassa suona 3 dei suoi 4 colpi in ogni ciclo",
          "La cassa prende un ritmo nuovo di 3 colpi",
          "La cassa suona solo un ciclo ogni 4"
        ],
        "why": "Le parentesi angolari danno un valore per ciclo. mask lascia passare il pattern dove il valore è 1 e lo blocca dove è 0. Non aggiunge né sposta mai dei colpi."
      }
    ]
  }
});
