// Italiano: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Scrivi, suona, cambia, ferma",
    "summary": "Mara apre strudel.cc prima del suo live set e impara tutto lo strumento in due scorciatoie: Ctrl+Enter suona o aggiorna il codice, Ctrl+. lo ferma.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "suona un set di 20 minuti"
      },
      "editor": {
        "label": "Editor di codice",
        "sub": "strudel.cc, in una scheda del browser",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "bd, poi sd, a ogni ciclo"
      },
      "out": {
        "label": "Altoparlanti",
        "sub": "il loop, che si sente",
        "tag": "audio"
      },
      "keys": {
        "label": "Due scorciatoie",
        "sub": "Ctrl+Enter: suona o aggiorna · Ctrl+. : ferma"
      }
    },
    "edges": {
      "m-e": "scrive",
      "e-p": "Ctrl+Enter",
      "p-o": "in loop"
    },
    "steps": [
      {
        "title": "Uno strumento su cui scrivi",
        "text": [
          "Stasera Mara suona un set di 20 minuti, e il suo strumento è una scheda del browser: <b>Strudel</b>, su strudel.cc. Niente da installare.",
          "Scrive una riga: <code>s(\"bd sd\")</code>. <code>bd</code> è una cassa, <code>sd</code> un rullante. Ancora non si sente niente."
        ],
        "metrics": [
          {
            "label": "Da installare",
            "value": "niente"
          },
          {
            "label": "Set",
            "value": "20 min"
          }
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Ctrl+Enter: il testo diventa un pattern",
        "text": [
          "Preme Ctrl+Enter. Strudel legge la riga e ne costruisce un <b>pattern</b>: una cassa, poi un rullante, ancora e ancora.",
          "Il testo è solo una ricetta. Il pattern è la cosa che suona."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Il pattern va in loop da solo",
        "text": [
          "Dagli altoparlanti esce cassa, rullante, cassa, rullante. Un giro del pattern è un <b>ciclo</b>, e dura 2 secondi.",
          "Mara ha le mani libere: il loop continua finché lei non lo cambia o non lo ferma."
        ],
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Suoni per ciclo",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Cambia il testo mentre suona",
        "text": [
          "Modifica la riga in <code>s(\"bd sd cp hh\")</code>, aggiungendo un clap e un hi-hat, e preme di nuovo Ctrl+Enter.",
          "La musica non si ferma per ripartire. Il nuovo pattern subentra quasi subito, a tempo con quello vecchio. Questo è il <b>live coding</b>."
        ],
        "takeaway": "Modifica, Ctrl+Enter, ascolta. Il loop non deve mai fermarsi.",
        "subs": {
          "pattern": "bd, sd, cp, hh, a ogni ciclo"
        },
        "metrics": [
          {
            "label": "Un ciclo",
            "value": "2 s"
          },
          {
            "label": "Suoni per ciclo",
            "value": "4"
          }
        ],
        "flows": [
          "riga nuova",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. è l'interruttore per spegnere",
        "text": [
          "Per fermare tutto preme <b>Ctrl+.</b> (Ctrl e il tasto del punto). Silenzio, subito.",
          "Lo strumento è tutto qui: scrivi, Ctrl+Enter per sentire, Ctrl+. per fermare. Il resto di questo corso parla di che cosa scrivere."
        ],
        "takeaway": "Ctrl+Enter suona o aggiorna. Ctrl+. ferma.",
        "subs": {
          "out": "silenzio"
        }
      }
    ],
    "quiz": [
      {
        "q": "Il loop di Mara sta suonando. Lei cambia \"bd sd\" in \"bd sd hh\" nell'editor e aspetta. Che cosa sente?",
        "options": [
          "Il loop vecchio, uguale, finché non preme Ctrl+Enter",
          "Il loop nuovo, perché Strudel legge il testo mentre lei scrive",
          "Silenzio, perché modificare ferma il suono",
          "Il loop vecchio e quello nuovo uno sopra l'altro"
        ],
        "why": "Il testo è solo una ricetta. Strudel ne costruisce un nuovo pattern quando premi Ctrl+Enter, non prima."
      },
      {
        "q": "A metà set un pattern suona male e Mara vuole il silenzio adesso. Che cosa preme?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. ferma tutti i suoni. Ctrl+Enter farebbe suonare di nuovo il codice."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Di che cosa è fatta una riga",
    "summary": "Mara smonta la sua riga di batteria: il nome di una funzione, un ritmo tra virgolette e un metodo concatenato che aggiunge un'impostazione a ogni suono.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "il nome di una funzione",
        "tag": "funzione"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "testo tra virgolette doppie",
        "tag": "pattern"
      },
      "quotes": {
        "label": "Due tipi di virgolette",
        "sub": "\"doppie\": un pattern · 'singole': testo semplice"
      },
      "c1": {
        "label": "bd",
        "sub": "s: bd"
      },
      "c2": {
        "label": "hh",
        "sub": "s: hh"
      },
      "c3": {
        "label": "sd",
        "sub": "s: sd"
      },
      "c4": {
        "label": "hh",
        "sub": "s: hh"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "un metodo concatenato",
        "tag": "funzione"
      }
    },
    "edges": {
      "f-s": "legge"
    },
    "steps": [
      {
        "title": "Una riga, tre parti",
        "text": [
          "La riga di batteria di Mara è <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Sembra una sola parola lunga, ma ha tre parti.",
          "Un nome, un testo tra virgolette e un secondo nome che inizia con un punto. Quasi ogni riga di <b>codice Strudel</b> ha questa forma."
        ],
        "metrics": [
          {
            "label": "Parti",
            "value": "3"
          }
        ]
      },
      {
        "title": "s è una funzione",
        "text": [
          "<code>s</code> sta per sound, suono. È una <b>funzione</b>: uno strumento con un nome che prende quello che sta tra le sue parentesi tonde e ci fa un solo lavoro.",
          "Il lavoro di <code>s</code> è scegliere quali suoni suonano."
        ],
        "flows": [
          "quali suoni?"
        ]
      },
      {
        "title": "Le virgolette contengono un piccolo linguaggio del ritmo",
        "text": [
          "Il testo tra virgolette doppie è <b>mini-notation</b>, un piccolo linguaggio per il ritmo. Quattro nomi separati da spazi diventano quattro suoni, uno dopo l'altro.",
          "Condividono un ciclo di 2 secondi, quindi a ogni suono toccano 0,5 s. Ognuno porta una sola impostazione: il suo nome."
        ],
        "metrics": [
          {
            "label": "Suoni",
            "value": "4"
          },
          {
            "label": "Ognuno",
            "value": "0,5 s"
          },
          {
            "label": "Impostazioni per suono",
            "value": "1"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          "hh"
        ]
      },
      {
        "title": "Un punto aggiunge un'altra impostazione",
        "text": [
          "Il punto attacca una seconda funzione alla prima. Si chiama <b>concatenazione</b>. <code>.bank(\"RolandTR909\")</code> aggiunge un'impostazione, la drum machine, a ogni suono del pattern.",
          "Il ritmo resta uguale: sempre quattro suoni, 0,5 s ciascuno. Ora ogni suono porta due impostazioni."
        ],
        "takeaway": "La prima funzione decide il ritmo. Ogni .metodo() dopo aggiunge un'impostazione a ogni suono.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          {
            "label": "Suoni",
            "value": "4"
          },
          {
            "label": "Ognuno",
            "value": "0,5 s"
          },
          {
            "label": "Impostazioni per suono",
            "value": "2"
          }
        ],
        "flows": [
          "bank",
          null,
          null,
          null
        ]
      },
      {
        "title": "Virgolette doppie o singole",
        "text": [
          "Un dettaglio fa inciampare chi inizia. Il testo tra virgolette doppie viene letto come un pattern. Il testo tra virgolette singole è una <b>stringa semplice</b>: Strudel la prende così com'è, senza cercarci dentro un ritmo.",
          "Quindi <code>s('bd hh sd hh')</code> chiede un solo suono con un nome lungo e strano, e non suona niente."
        ],
        "takeaway": "Funzione, pattern tra virgolette doppie, poi metodi concatenati. Leggi ogni riga di Strudel in quest'ordine."
      }
    ],
    "quiz": [
      {
        "q": "Mara scrive s(\"bd sd\").gain(0.5). Quanti suoni suonano in un ciclo, e che cosa fa .gain(0.5)?",
        "options": [
          "2 suoni, e ognuno riceve l'impostazione gain 0.5",
          "3 suoni: bd, sd e un terzo creato da gain",
          "2 suoni, ma solo l'ultimo, sd, riceve gain 0.5",
          "1 suono, perché gain sostituisce quello che ha fatto s"
        ],
        "why": "La prima funzione e il suo pattern decidono quanti suoni ci sono. Un metodo concatenato aggiunge un'impostazione a ognuno di loro."
      },
      {
        "q": "Un amico scrive s('bd hh') con le virgolette singole e non sente niente. Perché?",
        "options": [
          "Le virgolette singole creano testo semplice, quindi Strudel cerca un solo suono chiamato \"bd hh\" e non lo divide in due",
          "Le virgolette singole silenziano un pattern finché non premi Ctrl+Enter due volte",
          "Un pattern ha bisogno di almeno quattro suoni per suonare",
          "La funzione s funziona solo insieme a .bank()"
        ],
        "why": "Solo il testo tra virgolette doppie viene letto come mini-notation. Il testo tra virgolette singole viene passato così com'è."
      }
    ]
  }
});
