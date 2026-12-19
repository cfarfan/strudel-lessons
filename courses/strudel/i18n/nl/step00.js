// Nederlands: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Typen, afspelen, veranderen, stoppen",
    "summary": "Mara opent strudel.cc voor haar liveset en leert het hele instrument in twee sneltoetsen: Ctrl+Enter speelt de code af of werkt hem bij, Ctrl+. stopt hem.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "speelt een set van 20 minuten"
      },
      "editor": {
        "label": "Code-editor",
        "sub": "strudel.cc, in een browsertab",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "bd, dan sd, elke cyclus"
      },
      "out": {
        "label": "Speakers",
        "sub": "de loop, hardop",
        "tag": "audio"
      },
      "keys": {
        "label": "Twee sneltoetsen",
        "sub": "Ctrl+Enter: afspelen of bijwerken · Ctrl+. : stoppen"
      }
    },
    "edges": {
      "m-e": "typt",
      "e-p": "Ctrl+Enter",
      "p-o": "loopt"
    },
    "steps": [
      {
        "title": "Een instrument waarop je typt",
        "text": [
          "Mara speelt vanavond een set van 20 minuten, en haar instrument is een browsertab: <b>Strudel</b>, op strudel.cc. Niets te installeren.",
          "Ze typt één regel: <code>s(\"bd sd\")</code>. <code>bd</code> is een bassdrum, <code>sd</code> een snare. Er klinkt nog niets."
        ],
        "metrics": [
          {
            "label": "Installeren",
            "value": "niets"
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
        "title": "Ctrl+Enter: de tekst wordt een pattern",
        "text": [
          "Ze drukt op Ctrl+Enter. Strudel leest de regel en bouwt er een <b>pattern</b> van: een bassdrum, dan een snare, steeds opnieuw.",
          "De tekst is alleen een recept. Het pattern is wat er speelt."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Het pattern loopt vanzelf",
        "text": [
          "De speakers spelen bassdrum, snare, bassdrum, snare. Eén keer door het pattern heen is een <b>cyclus</b>, en die duurt 2 seconden.",
          "Mara heeft haar handen vrij: de loop gaat door tot ze hem verandert of stopt."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Geluiden per cyclus",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Verander de tekst terwijl hij speelt",
        "text": [
          "Ze verandert de regel in <code>s(\"bd sd cp hh\")</code>, met een clap en een hi-hat erbij, en drukt weer op Ctrl+Enter.",
          "De muziek stopt niet om opnieuw te beginnen. Het nieuwe pattern neemt het bijna meteen over, in de maat met het oude. Dat is <b>live coding</b>."
        ],
        "takeaway": "Aanpassen, Ctrl+Enter, luisteren. De loop hoeft nooit te stoppen.",
        "subs": {
          "pattern": "bd, sd, cp, hh, elke cyclus"
        },
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Geluiden per cyclus",
            "value": "4"
          }
        ],
        "flows": [
          "nieuwe regel",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. is de uitknop",
        "text": [
          "Om alles te stoppen drukt ze op <b>Ctrl+.</b> (Ctrl en de punttoets). Meteen stilte.",
          "Dat is het hele instrument: typen, Ctrl+Enter om het te horen, Ctrl+. om te stoppen. De rest van deze cursus gaat over wat je typt."
        ],
        "takeaway": "Ctrl+Enter speelt af of werkt bij. Ctrl+. stopt.",
        "subs": {
          "out": "stilte"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara's loop speelt. Ze verandert \"bd sd\" in \"bd sd hh\" in de editor en wacht. Wat hoort ze?",
        "options": [
          "De oude loop, onveranderd, tot ze op Ctrl+Enter drukt",
          "De nieuwe loop, want Strudel leest de tekst terwijl ze typt",
          "Stilte, want aanpassen stopt het geluid",
          "De oude en de nieuwe loop over elkaar heen"
        ],
        "why": "De tekst is alleen een recept. Strudel bouwt er pas een nieuw pattern van als je op Ctrl+Enter drukt, niet eerder."
      },
      {
        "q": "Midden in de set klinkt een pattern verkeerd en Mara wil nu meteen stilte. Waar drukt ze op?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. stopt al het geluid. Ctrl+Enter zou de code opnieuw afspelen."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Waar één regel uit bestaat",
    "summary": "Mara haalt haar drumregel uit elkaar: een functienaam, een ritme tussen aanhalingstekens en een gekoppelde methode die elk geluid één instelling meegeeft.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "een functienaam",
        "tag": "functie"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "tekst tussen dubbele aanhalingstekens",
        "tag": "pattern"
      },
      "quotes": {
        "label": "Twee soorten aanhalingstekens",
        "sub": "\"dubbel\": een pattern · 'enkel': gewone tekst"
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
        "sub": "een gekoppelde methode",
        "tag": "functie"
      }
    },
    "edges": {
      "f-s": "leest"
    },
    "steps": [
      {
        "title": "Eén regel, drie delen",
        "text": [
          "Mara's drumregel is <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Het lijkt één lang woord, maar het heeft drie delen.",
          "Een naam, een tekst tussen aanhalingstekens en een tweede naam die met een punt begint. Bijna elke regel <b>Strudel-code</b> heeft deze vorm."
        ],
        "metrics": [
          {
            "label": "Delen",
            "value": "3"
          }
        ]
      },
      {
        "title": "s is een functie",
        "text": [
          "<code>s</code> is kort voor sound. Het is een <b>functie</b>: een stuk gereedschap met een naam, dat neemt wat tussen zijn ronde haakjes staat en er één taak mee doet.",
          "De taak van <code>s</code> is kiezen welke geluiden er spelen."
        ],
        "flows": [
          "welke geluiden?"
        ]
      },
      {
        "title": "Tussen de aanhalingstekens staat een mini-ritmetaal",
        "text": [
          "De tekst tussen dubbele aanhalingstekens is <b>mini-notation</b>, een kleine taal voor ritme. Vier namen met spaties ertussen worden vier geluiden, de een na de ander.",
          "Ze delen één cyclus van 2 seconden, dus elk geluid krijgt 0,5 s. Elk geluid draagt één instelling: zijn naam."
        ],
        "metrics": [
          {
            "label": "Geluiden",
            "value": "4"
          },
          {
            "label": "Elk",
            "value": "0,5 s"
          },
          {
            "label": "Instellingen per geluid",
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
        "title": "Een punt voegt nog een instelling toe",
        "text": [
          "De punt plakt een tweede functie aan de eerste. Dat heet <b>chaining</b>. <code>.bank(\"RolandTR909\")</code> geeft elk geluid van het pattern één instelling mee: de drummachine.",
          "Het ritme blijft hetzelfde: nog steeds vier geluiden, elk 0,5 s. Elk geluid draagt nu twee instellingen."
        ],
        "takeaway": "De eerste functie bepaalt het ritme. Elke .methode() erna geeft elk geluid één instelling mee.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          {
            "label": "Geluiden",
            "value": "4"
          },
          {
            "label": "Elk",
            "value": "0,5 s"
          },
          {
            "label": "Instellingen per geluid",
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
        "title": "Dubbele of enkele aanhalingstekens",
        "text": [
          "Eén detail laat beginners struikelen. Tekst tussen dubbele aanhalingstekens wordt gelezen als pattern. Tekst tussen enkele aanhalingstekens is een <b>gewone string</b>: Strudel neemt hem zoals hij is, zonder er een ritme in te zoeken.",
          "Dus <code>s('bd hh sd hh')</code> vraagt om één geluid met een lange, vreemde naam, en speelt niets."
        ],
        "takeaway": "Functie, pattern tussen dubbele aanhalingstekens, dan gekoppelde methodes. Lees elke Strudel-regel in die volgorde."
      }
    ],
    "quiz": [
      {
        "q": "Mara schrijft s(\"bd sd\").gain(0.5). Hoeveel geluiden spelen er in één cyclus, en wat doet .gain(0.5)?",
        "options": [
          "2 geluiden, en elk krijgt de instelling gain 0,5",
          "3 geluiden: bd, sd en een derde dat gain maakt",
          "2 geluiden, maar alleen het laatste, sd, krijgt gain 0,5",
          "1 geluid, want gain vervangt wat s maakte"
        ],
        "why": "De eerste functie en haar pattern bepalen hoeveel geluiden er zijn. Een gekoppelde methode geeft elk daarvan één instelling mee."
      },
      {
        "q": "Een vriend typt s('bd hh') met enkele aanhalingstekens en hoort niets. Waarom?",
        "options": [
          "Enkele aanhalingstekens maken gewone tekst, dus Strudel zoekt één geluid met de naam \"bd hh\" en splitst het niet in twee",
          "Enkele aanhalingstekens dempen een pattern tot je twee keer op Ctrl+Enter drukt",
          "Een pattern heeft minstens vier geluiden nodig om te spelen",
          "De functie s werkt alleen samen met .bank()"
        ],
        "why": "Alleen tekst tussen dubbele aanhalingstekens wordt gelezen als mini-notation. Tekst tussen enkele aanhalingstekens wordt onveranderd doorgegeven."
      }
    ]
  }
});
