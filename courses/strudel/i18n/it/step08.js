// Italiano: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Un filtro passa-basso chiude la porta agli acuti",
    "summary": "Il basso sawtooth di Mara ronza troppo. Un numero, il cutoff di un filtro passa-basso, decide quanta parte degli acuti passa: da ovattato a brillante.",
    "nodes": {
      "osc": {
        "label": "Basso sawtooth",
        "sub": "tanti armonici",
        "tag": "synth"
      },
      "lpf": {
        "label": "Filtro passa-basso",
        "sub": "cutoff: 800 Hz",
        "tag": "effetto"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "brillante e ronzante",
        "tag": "audio"
      },
      "f1": {
        "label": "0–200",
        "sub": "forte"
      },
      "f2": {
        "label": "200–400",
        "sub": "forte"
      },
      "f3": {
        "label": "400–800",
        "sub": "forte"
      },
      "f4": {
        "label": "800–2000",
        "sub": "forte"
      },
      "f5": {
        "label": "2000–5000",
        "sub": "forte"
      },
      "f6": {
        "label": "5000+",
        "sub": "forte"
      }
    },
    "edges": {},
    "groups": {
      "spec": "che cosa c'è nel suono, dal grave all'acuto (Hz)"
    },
    "steps": [
      {
        "title": "Il basso ronza troppo",
        "text": [
          "Il basso sawtooth di Mara suona note gravi: c2 è circa 65 Hz. Ma una sawtooth porta anche armonici molto sopra la nota, fino alle migliaia di Hz.",
          "Quegli acuti sono il ronzio. Tutta la gamma, dal grave all'acuto, si chiama <b>spettro</b> del suono. Adesso arriva tutta agli altoparlanti."
        ],
        "metrics": [
          {
            "label": "Nota c2",
            "value": "65 Hz"
          },
          {
            "label": "Armonici",
            "value": "fino a 5000 Hz e oltre"
          }
        ],
        "flows": [
          "gravi",
          "acuti"
        ]
      },
      {
        "title": ".lpf(800) lascia passare i gravi",
        "text": [
          "Aggiunge <code>.lpf(800)</code>, un <b>filtro passa-basso</b>. I gravi lo attraversano. Tutto quello che sta sopra gli 800 Hz viene abbassato, sempre di più man mano che sale.",
          "È una porta che si chiude su una stanza rumorosa: il colpo sordo passa ancora, il frizzare resta dentro."
        ],
        "takeaway": "Il numero è il cutoff in Hz: sotto passa, sopra sfuma.",
        "subs": {
          "out": "caldo, meno ronzio",
          "f1": "passa",
          "f2": "passa",
          "f3": "passa",
          "f4": "abbassato",
          "f5": "abbassato",
          "f6": "abbassato"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "800 Hz"
          },
          {
            "label": "Suono",
            "value": "caldo"
          }
        ],
        "flows": [
          "gravi",
          "acuti",
          "gravi"
        ]
      },
      {
        "title": "200: la porta è chiusa",
        "text": [
          "Abbassa il <b>cutoff</b> a 200: <code>.lpf(200)</code>. Ora passa solo la parte più profonda.",
          "Il basso diventa un ronzio sordo e ovattato. Sembra di stare fuori dal club con la porta chiusa: senti il basso e nient'altro."
        ],
        "subs": {
          "lpf": "cutoff: 200 Hz",
          "out": "ovattato",
          "f2": "abbassato",
          "f3": "abbassato"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "200 Hz"
          },
          {
            "label": "Suono",
            "value": "ovattato"
          }
        ],
        "flows": [
          "gravi profondi"
        ]
      },
      {
        "title": "5000: la porta è spalancata",
        "text": [
          "Ora al contrario: <code>.lpf(5000)</code>. Passa quasi tutto lo spettro e il basso è di nuovo <b>brillante</b>, ronzante quasi come senza filtro.",
          "Numero basso, suono scuro. Numero alto, suono brillante. Mara torna a 800 per un basso caldo."
        ],
        "subs": {
          "lpf": "cutoff: 5000 Hz",
          "out": "brillante",
          "f2": "passa",
          "f3": "passa",
          "f4": "passa",
          "f5": "passa"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "5000 Hz"
          },
          {
            "label": "Suono",
            "value": "brillante"
          }
        ],
        "flows": [
          "gravi",
          "acuti"
        ]
      },
      {
        "title": "Il cutoff può essere un pattern",
        "text": [
          "Anche il numero può essere mini-notation. <code>.lpf(\"&lt;400 2000&gt;\")</code> dà un cutoff per ciclo: 2 s scuri a 400, poi 2 s più brillanti a 2000.",
          "La porta si apre e si chiude da sola ogni 4 s. Questo è il primo <b>filtro in movimento</b> di Mara, il suono di un build-up."
        ],
        "takeaway": "Cutoff basso = scuro, cutoff alto = brillante, e il cutoff può cambiare nel tempo.",
        "subs": {
          "lpf": "400, poi 2000 Hz",
          "out": "scuro, poi brillante",
          "f3": "va e viene",
          "f4": "va e viene",
          "f5": "abbassato"
        },
        "metrics": [
          {
            "label": "Ciclo 1",
            "value": "400 Hz"
          },
          {
            "label": "Ciclo 2",
            "value": "2000 Hz"
          },
          {
            "label": "Si ripete ogni",
            "value": "4 s"
          }
        ],
        "flows": [
          "400",
          "2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara mette .lpf(300) sui suoi hi-hat: s(\"hh*8\").lpf(300). Un hi-hat è fatto quasi solo di frequenze acute. Che cosa succede?",
        "options": [
          "Gli hi-hat quasi spariscono: poco del loro suono sta sotto i 300 Hz",
          "Gli hi-hat diventano più brillanti e taglienti",
          "Non cambia niente, perché i filtri funzionano solo sui synth",
          "Gli hi-hat suonano a un'altezza più bassa"
        ],
        "why": "Un filtro passa-basso abbassa quello che sta sopra il cutoff. A un suono che vive quasi tutto sopra i 300 Hz resta molto poco. I filtri funzionano sia sui sample sia sui synth, e non cambiano l'altezza."
      },
      {
        "q": "Il suo basso ha .lpf(\"<300 3000>\") e un ciclo dura 2 s. Che cosa sente?",
        "options": [
          "Un ciclo ovattato, poi un ciclo brillante, a turno",
          "Una salita graduale da 300 a 3000 Hz dentro ogni ciclo",
          "Ogni nota passa da ovattata a brillante"
        ],
        "why": "Le parentesi angolari danno un valore per ciclo, quindi il cutoff è 300 per 2 s e 3000 per i 2 s dopo. Il cambio è un salto, non una scivolata."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Tu scegli gli effetti, Strudel sceglie l'ordine",
    "summary": "Mara concatena tre effetti sul basso e si chiede se il loro ordine conti. Non conta: Strudel li esegue sempre nel suo ordine, e ogni effetto si può usare una volta sola.",
    "nodes": {
      "ca": {
        "label": "Mara scrive",
        "sub": ".pan(0).lpf(800).gain(.8)",
        "tag": "REPL"
      },
      "card": {
        "label": "Impostazioni di una nota",
        "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
        "tag": "valori"
      },
      "cb": {
        "label": "Al contrario",
        "sub": ".gain(.8).lpf(800).pan(0)",
        "tag": "REPL"
      },
      "osc": {
        "label": "Basso",
        "sub": "sawtooth",
        "tag": "synth"
      },
      "gain": {
        "label": "gain",
        "sub": "0.8"
      },
      "lpf": {
        "label": "lpf",
        "sub": "800 Hz"
      },
      "dist": {
        "label": "distort",
        "sub": "non usato"
      },
      "pan": {
        "label": "pan",
        "sub": "0 = sinistra"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "lato sinistro",
        "tag": "audio"
      }
    },
    "edges": {},
    "groups": {
      "chain": "l'ordine di Strudel"
    },
    "steps": [
      {
        "title": "Tre effetti, scritti come le sono venuti in mente",
        "text": [
          "Mara dà forma al basso con tre <b>effetti</b>: <code>.pan(0)</code> lo manda all'altoparlante sinistro, <code>.lpf(800)</code> toglie il ronzio, <code>.gain(.8)</code> lo abbassa un po'.",
          "Ha scritto pan per primo. Il suono passa prima da pan? Un altro ordine suonerebbe diverso?"
        ],
        "metrics": [
          {
            "label": "Effetti",
            "value": "3"
          },
          {
            "label": "Ordine scritto",
            "value": "pan, lpf, gain"
          }
        ],
        "flows": [
          "quale ordine?"
        ]
      },
      {
        "title": "Strudel ha il suo ordine",
        "text": [
          "No. Dentro Strudel gli effetti stanno in una fila fissa, la <b>catena del segnale</b>, e ogni suono la percorre da sinistra a destra: prima gain, poi lpf, e pan verso la fine.",
          "Gli effetti che lei non ha chiesto, come distort, vengono saltati."
        ],
        "metrics": [
          {
            "label": "Ordine scritto",
            "value": "pan, lpf, gain"
          },
          {
            "label": "Ordine suonato",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "basso",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Scritto al contrario, suona uguale",
        "text": [
          "Prova al contrario: <code>.gain(.8).lpf(800).pan(0)</code>. Tutte e due le righe entrano nella stessa catena, nello stesso punto.",
          "Le due versioni sono <b>identiche</b> all'orecchio. Può scrivere gli effetti nell'ordine che si legge meglio."
        ],
        "takeaway": "L'ordine in cui scrivi gli effetti non cambia il suono.",
        "metrics": [
          {
            "label": "Versione 1",
            "value": "gain, lpf, pan"
          },
          {
            "label": "Versione 2",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "pan, lpf, gain",
          "gain, lpf, pan"
        ]
      },
      {
        "title": "Perché: ogni chiamata compila solo un valore",
        "text": [
          "<code>.lpf(800)</code> non filtra niente sul momento. Scrive un'<b>impostazione</b> sulla nota: cutoff = 800. <code>.gain(.8)</code> scrive gain = 0.8, e così via.",
          "Tre impostazioni su una scheda sono la stessa scheda in qualsiasi ordine. La catena legge la scheda più tardi, nel suo ordine."
        ],
        "metrics": [
          {
            "label": "Impostazioni sulla nota",
            "value": "3"
          },
          {
            "label": "Posti per effetto",
            "value": "1"
          }
        ],
        "flows": [
          "3 valori",
          "3 valori",
          "cutoff 800"
        ]
      },
      {
        "title": "La trappola: un secondo lpf sostituisce il primo",
        "text": [
          "Mara vuole filtrare, distorcere, poi filtrare di nuovo: <code>.lpf(200).distort(3).lpf(2000)</code>. Ma la nota ha <b>un solo posto</b> per il cutoff.",
          "Il 2000 sovrascrive il 200. La catena filtra una volta, a 2000 Hz, e poi distorce. Ogni effetto funziona una volta per pattern."
        ],
        "takeaway": "Tu scegli gli effetti e i loro valori. Strudel fissa l'ordine, e ogni effetto conta una volta.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "non usato",
          "pan": "non usato",
          "out": "un solo filtro"
        },
        "metrics": [
          {
            "label": ".lpf(200)",
            "value": "sovrascritto"
          },
          {
            "label": "Filtri applicati",
            "value": "1, non 2"
          }
        ],
        "flows": [
          "200, 2000",
          "cutoff 2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "s(\"hh*8\").pan(1).gain(.5) e s(\"hh*8\").gain(.5).pan(1) sono diversi all'orecchio?",
        "options": [
          "No: Strudel applica gain prima di pan in tutti e due",
          "Sì: il primo fa il pan prima di abbassare il volume",
          "Sì: viene applicato solo l'ultimo effetto scritto"
        ],
        "why": "Ogni chiamata salva solo un valore sull'evento. Poi la catena del segnale gira nel suo ordine fisso, dove gain viene prima di pan."
      },
      {
        "q": "Mara scrive s(\"bd*4\").gain(.5).gain(1). Quanto è forte la cassa?",
        "options": [
          "Gain 1: il secondo valore sostituisce il primo",
          "Gain 0.5: vince il primo valore",
          "Gain 1.5: i due valori si sommano"
        ],
        "why": "C'è un solo posto per effetto. Chiamare lo stesso effetto due volte in un pattern sovrascrive il valore precedente."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay e riverbero sono stanze condivise",
    "summary": "Mara dà alla melodia una grande sala e alla batteria una stanza piccola, e una delle due perde: riverbero e delay sono condivisi da tutti i pattern sulla stessa orbit.",
    "nodes": {
      "mel": {
        "label": "Melodia",
        "sub": ".room(.8).roomsize(8)",
        "tag": "pattern"
      },
      "drums": {
        "label": "Batteria",
        "sub": ".room(.2).roomsize(1)",
        "tag": "pattern"
      },
      "rev1": {
        "label": "Riverbero",
        "sub": "size 8: una grande sala",
        "tag": "effetto"
      },
      "del1": {
        "label": "Delay",
        "sub": "echi",
        "tag": "effetto"
      },
      "rev2": {
        "label": "Riverbero",
        "sub": "size 1: una stanza piccola",
        "tag": "effetto"
      },
      "del2": {
        "label": "Delay",
        "sub": "libero",
        "tag": "effetto"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "melodia in una sala",
        "tag": "audio"
      }
    },
    "edges": {},
    "groups": {
      "o1": "orbit 1 (quella di base)",
      "o2": "orbit 2"
    },
    "steps": [
      {
        "title": "Una grande sala per la melodia",
        "text": [
          "Mara vuole che la sua melodia di pianoforte galleggi. <code>.room(.8)</code> la manda in un <b>riverbero</b>, il suono di una stanza, e <code>.roomsize(8)</code> fa di quella stanza una grande sala.",
          "<code>.delay(.5)</code> la manda anche in un delay, che la ripete come echi."
        ],
        "metrics": [
          {
            "label": "room",
            "value": "0.8"
          },
          {
            "label": "roomsize",
            "value": "8"
          },
          {
            "label": "delay",
            "value": "0.5"
          }
        ],
        "flows": [
          "manda .8",
          "manda .5",
          "sala",
          "echi"
        ]
      },
      {
        "title": "Vivono fuori dal pattern",
        "text": [
          "Un filtro appartiene a un solo pattern. Riverbero e delay no: Strudel ne tiene uno per tipo in una scatola chiamata <b>orbit</b>, e ogni pattern parte sull'orbit 1.",
          "Un pattern decide solo quanto di sé mandarci dentro: 0.8 al riverbero, 0.5 al delay."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 riverbero + 1 delay"
          },
          {
            "label": "Pattern sopra",
            "value": "1"
          }
        ],
        "flows": [
          "manda .8",
          "manda .5"
        ]
      },
      {
        "title": "La batteria entra nella stessa stanza",
        "text": [
          "Per la batteria Mara vuole il contrario: un tocco di stanza piccola e asciutta. Scrive <code>.room(.2).roomsize(1)</code>.",
          "Anche la batteria è sull'orbit 1. Il suo suono, e la sua richiesta di size 1, vanno allo <b>stesso riverbero</b> che sta usando la melodia."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 riverbero + 1 delay"
          },
          {
            "label": "Pattern sopra",
            "value": "2"
          }
        ],
        "flows": [
          "size 8",
          "size 1"
        ]
      },
      {
        "title": "La trappola: una stanza non può avere due misure",
        "text": [
          "Quanto mandare lo sceglie ogni pattern per sé. La misura della stanza no: un riverbero ha <b>una sola misura</b>.",
          "La melodia chiede 8 e la batteria chiede 1. Non possono averla tutte e due, e il risultato è imprevedibile: la sala può crollare, oppure la batteria può annegarci dentro."
        ],
        "subs": {
          "rev1": "size 8 o size 1?",
          "out": "una delle due perde"
        },
        "metrics": [
          {
            "label": "Misure richieste",
            "value": "8 e 1"
          },
          {
            "label": "Riverberi",
            "value": "1"
          }
        ],
        "flows": [
          "size 8",
          "size 1",
          "?"
        ]
      },
      {
        "title": ".orbit(2): una stanza tutta per loro",
        "text": [
          "Mara aggiunge <code>.orbit(2)</code> alla batteria. Questo la sposta su una seconda orbit, con <b>il suo riverbero e il suo delay</b>.",
          "Ora la melodia tiene la sua sala di size 8 sull'orbit 1, e la batteria ha la sua stanza piccola di size 1 sull'orbit 2."
        ],
        "takeaway": "Un riverbero e un delay per orbit. Impostazioni diverse vogliono orbit diverse.",
        "subs": {
          "rev1": "size 8: una grande sala",
          "out": "sala + batteria asciutta",
          "drums": "ora con .orbit(2)"
        },
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "melodia, size 8"
          },
          {
            "label": "Orbit 2",
            "value": "batteria, size 1"
          }
        ],
        "flows": [
          "size 8",
          "size 1",
          "sala",
          "stanza piccola"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara suona tre pattern con $: e nessuno ha .orbit(). Tutti e tre usano .room(). Quanti riverberi sono in funzione?",
        "options": [
          "Uno, condiviso da tutti e tre",
          "Tre, uno per pattern",
          "Nessuno finché non aggiunge .orbit(1)"
        ],
        "why": "Ogni pattern parte sull'orbit 1, e un'orbit ha esattamente un riverbero e un delay. Tutti e tre i pattern mandano il suono nello stesso."
      },
      {
        "q": "Il suo basso ha .delay(\".5:.25\") e i suoi hi-hat hanno .delay(\".5:.125\"): due tempi di eco diversi. Gli echi suonano sbagliati. Che cosa lo risolve?",
        "options": [
          "Aggiungere .orbit(2) a uno dei due pattern",
          "Alzare a 1 il livello del delay di tutti e due",
          "Scrivere .delay() prima degli altri effetti"
        ],
        "why": "I due pattern condividono l'unico delay dell'orbit 1, e un delay ha un solo tempo di eco. Spostare un pattern su un'altra orbit gli dà un delay tutto suo."
      }
    ]
  }
});
