// Polski: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Pisz, graj, zmieniaj, zatrzymaj",
    "summary": "Mara otwiera strudel.cc przed swoim setem na żywo i poznaje cały instrument w dwóch skrótach: Ctrl+Enter gra albo aktualizuje kod, Ctrl+. go zatrzymuje.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "gra 20-minutowy set"
      },
      "editor": {
        "label": "Edytor kodu",
        "sub": "strudel.cc, w karcie przeglądarki",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "bd, potem sd, co cykl"
      },
      "out": {
        "label": "Głośniki",
        "sub": "pętla, na głos",
        "tag": "audio"
      },
      "keys": {
        "label": "Dwa skróty",
        "sub": "Ctrl+Enter: graj lub aktualizuj · Ctrl+. : stop"
      }
    },
    "edges": {
      "m-e": "pisze",
      "e-p": "Ctrl+Enter",
      "p-o": "zapętla"
    },
    "steps": [
      {
        "title": "Instrument, na którym się pisze",
        "text": [
          "Mara gra dziś wieczorem 20-minutowy set, a jej instrument to karta przeglądarki: <b>Strudel</b>, na strudel.cc. Nic nie trzeba instalować.",
          "Pisze jedną linijkę: <code>s(\"bd sd\")</code>. <code>bd</code> to stopa (bęben basowy), <code>sd</code> to werbel. Jeszcze nic nie słychać."
        ],
        "metrics": [
          {
            "label": "Do instalacji",
            "value": "nic"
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
        "title": "Ctrl+Enter: tekst staje się patternem",
        "text": [
          "Naciska Ctrl+Enter. Strudel czyta linijkę i buduje z niej <b>pattern</b>: stopa, potem werbel, w kółko.",
          "Tekst to tylko przepis. Gra pattern."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Pattern zapętla się sam",
        "text": [
          "Głośniki grają: stopa, werbel, stopa, werbel. Jedno przejście przez pattern to <b>cykl</b> i trwa 2 sekundy.",
          "Mara ma wolne ręce: pętla gra, dopóki jej nie zmieni albo nie zatrzyma."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Dźwięki na cykl",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Zmień tekst, gdy gra",
        "text": [
          "Zmienia linijkę na <code>s(\"bd sd cp hh\")</code>, czyli dodaje clap i hi-hat, i znowu naciska Ctrl+Enter.",
          "Muzyka nie zatrzymuje się i nie startuje od nowa. Nowy pattern wchodzi niemal od razu, równo ze starym. To jest <b>live coding</b>."
        ],
        "takeaway": "Zmień, Ctrl+Enter, słuchaj. Pętla nigdy nie musi się zatrzymać.",
        "subs": {
          "pattern": "bd, sd, cp, hh, co cykl"
        },
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Dźwięki na cykl",
            "value": "4"
          }
        ],
        "flows": [
          "nowa linijka",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. to wyłącznik",
        "text": [
          "Żeby zatrzymać wszystko, naciska <b>Ctrl+.</b> (Ctrl i klawisz kropki). Cisza, od razu.",
          "To cały instrument: pisz, Ctrl+Enter, żeby usłyszeć, Ctrl+., żeby zatrzymać. Cała reszta kursu jest o tym, co pisać."
        ],
        "takeaway": "Ctrl+Enter gra albo aktualizuje. Ctrl+. zatrzymuje.",
        "subs": {
          "out": "cisza"
        }
      }
    ],
    "quiz": [
      {
        "q": "Pętla Mary gra. Mara zmienia w edytorze \"bd sd\" na \"bd sd hh\" i czeka. Co słyszy?",
        "options": [
          "Starą pętlę, bez zmian, dopóki nie naciśnie Ctrl+Enter",
          "Nową pętlę, bo Strudel czyta tekst w trakcie pisania",
          "Ciszę, bo edycja zatrzymuje dźwięk",
          "Starą i nową pętlę jedną na drugiej"
        ],
        "why": "Tekst to tylko przepis. Strudel buduje z niego nowy pattern, gdy naciśniesz Ctrl+Enter, nie wcześniej."
      },
      {
        "q": "W środku setu pattern brzmi źle i Mara chce ciszy natychmiast. Co naciska?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. zatrzymuje cały dźwięk. Ctrl+Enter zagrałby kod jeszcze raz."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Z czego składa się linijka",
    "summary": "Mara rozkłada swoją linijkę perkusji na części: nazwa funkcji, rytm w cudzysłowie i doczepiona metoda, która dodaje jedno ustawienie każdemu dźwiękowi.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "nazwa funkcji",
        "tag": "funkcja"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "tekst w podwójnym cudzysłowie",
        "tag": "pattern"
      },
      "quotes": {
        "label": "Dwa rodzaje cudzysłowów",
        "sub": "\"podwójny\": pattern · 'pojedynczy': zwykły tekst"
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
        "sub": "doczepiona metoda",
        "tag": "funkcja"
      }
    },
    "edges": {
      "f-s": "czyta"
    },
    "steps": [
      {
        "title": "Jedna linijka, trzy części",
        "text": [
          "Linijka perkusji Mary to <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Wygląda jak jedno długie słowo, ale ma trzy części.",
          "Nazwa, tekst w cudzysłowie i druga nazwa, która zaczyna się od kropki. Prawie każda linijka <b>kodu Strudel</b> ma ten kształt."
        ],
        "metrics": [
          {
            "label": "Części",
            "value": "3"
          }
        ]
      },
      {
        "title": "s to funkcja",
        "text": [
          "<code>s</code> to skrót od sound, czyli dźwięk. To <b>funkcja</b>: narzędzie z nazwą, które bierze to, co jest w jego nawiasach okrągłych, i robi z tym jedną rzecz.",
          "Zadanie <code>s</code> to wybrać, które dźwięki grają."
        ],
        "flows": [
          "które dźwięki?"
        ]
      },
      {
        "title": "W cudzysłowie mieści się mały język rytmu",
        "text": [
          "Tekst w podwójnym cudzysłowie to <b>mini-notacja</b>, mały język do rytmu. Cztery nazwy rozdzielone spacjami stają się czterema dźwiękami, jeden po drugim.",
          "Dzielą jeden cykl 2 sekund, więc każdy dźwięk dostaje 0,5 s. Każdy niesie jedno ustawienie: swoją nazwę."
        ],
        "metrics": [
          {
            "label": "Dźwięki",
            "value": "4"
          },
          {
            "label": "Każdy",
            "value": "0,5 s"
          },
          {
            "label": "Ustawień na dźwięk",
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
        "title": "Kropka dodaje jeszcze jedno ustawienie",
        "text": [
          "Kropka dokleja drugą funkcję do pierwszej. To <b>łączenie w łańcuch</b>. <code>.bank(\"RolandTR909\")</code> dodaje jedno ustawienie, automat perkusyjny, każdemu dźwiękowi patternu.",
          "Rytm zostaje ten sam: nadal cztery dźwięki po 0,5 s. Każdy dźwięk niesie teraz dwa ustawienia."
        ],
        "takeaway": "Pierwsza funkcja ustala rytm. Każda .metoda() po niej dodaje jedno ustawienie każdemu dźwiękowi.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          {
            "label": "Dźwięki",
            "value": "4"
          },
          {
            "label": "Każdy",
            "value": "0,5 s"
          },
          {
            "label": "Ustawień na dźwięk",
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
        "title": "Cudzysłów podwójny czy pojedynczy",
        "text": [
          "Na jednym szczególe potykają się początkujący. Tekst w podwójnym cudzysłowie jest czytany jako pattern. Tekst w pojedynczym to <b>zwykły napis</b>: Strudel bierze go taki, jaki jest, i nie szuka w nim rytmu.",
          "Dlatego <code>s('bd hh sd hh')</code> prosi o jeden dźwięk o długiej, dziwnej nazwie i nie gra nic."
        ],
        "takeaway": "Funkcja, pattern w podwójnym cudzysłowie, potem doczepione metody. Czytaj każdą linijkę Strudel w tej kolejności."
      }
    ],
    "quiz": [
      {
        "q": "Mara pisze s(\"bd sd\").gain(0.5). Ile dźwięków gra w jednym cyklu i co robi .gain(0.5)?",
        "options": [
          "2 dźwięki i każdy dostaje ustawienie gain 0.5",
          "3 dźwięki: bd, sd i trzeci, zrobiony przez gain",
          "2 dźwięki, ale tylko ostatni, sd, dostaje gain 0.5",
          "1 dźwięk, bo gain zastępuje to, co zrobiło s"
        ],
        "why": "Pierwsza funkcja i jej pattern decydują, ile jest dźwięków. Doczepiona metoda dodaje jedno ustawienie każdemu z nich."
      },
      {
        "q": "Znajomy pisze s('bd hh') w pojedynczym cudzysłowie i nic nie słyszy. Dlaczego?",
        "options": [
          "Pojedynczy cudzysłów daje zwykły tekst, więc Strudel szuka jednego dźwięku o nazwie \"bd hh\" i nie dzieli go na dwa",
          "Pojedynczy cudzysłów wycisza pattern, dopóki nie naciśniesz Ctrl+Enter dwa razy",
          "Pattern potrzebuje co najmniej czterech dźwięków, żeby zagrać",
          "Funkcja s działa tylko razem z .bank()"
        ],
        "why": "Tylko tekst w podwójnym cudzysłowie jest czytany jako mini-notacja. Tekst w pojedynczym przechodzi dalej bez zmian."
      }
    ]
  }
});
