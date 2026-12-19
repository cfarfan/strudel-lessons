// Polski: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "Kształt fali to barwa dźwięku",
    "summary": "Bas Mary gra bez żadnego sampla. Synth rysuje falę na żywo, a wybór jednego z czterech kształtów fali prowadzi bas od miękkiego do jasnego.",
    "nodes": {
      "pat": {
        "label": "Linia basu",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "pattern"
      },
      "osc": {
        "label": "Oscylator",
        "sub": "fala trójkątna",
        "tag": "synth"
      },
      "out": {
        "label": "Głośniki",
        "sub": "miękki bas",
        "tag": "audio"
      },
      "sine": {
        "label": "sine",
        "sub": "czysta"
      },
      "tri": {
        "label": "triangle",
        "sub": "miękka · domyślna"
      },
      "sq": {
        "label": "square",
        "sub": "pusta"
      },
      "saw": {
        "label": "sawtooth",
        "sub": "najjaśniejsza"
      }
    },
    "edges": {},
    "groups": {
      "shapes": "kształty fali"
    },
    "steps": [
      {
        "title": "Nuta bez dźwięku i tak gra",
        "text": [
          "Linia basu Mary to <code>note(\"c2 c3 eb2 g2\")</code>. Nigdy nie podała nazwy dźwięku, a jednak gra, miękkim tonem.",
          "Gdy nuta nie ma dźwięku, Strudel używa <b>synthu</b>, czyli syntezatora: dźwięku liczonego na żywo, a nie czytanego z nagrania."
        ],
        "metrics": [
          {
            "label": "Podany dźwięk",
            "value": "brak"
          },
          {
            "label": "Nuty",
            "value": "4 × 0,5 s"
          }
        ],
        "flows": [
          "c2",
          "miękki ton"
        ]
      },
      {
        "title": "Oscylator powtarza jedną małą falę",
        "text": [
          "Sercem synthu jest <b>oscylator</b>. Rysuje jedną małą falę w kółko, a nuta mówi, jak często: dla c2 około 65 razy na sekundę (65 Hz).",
          "Nie ma pliku audio, więc nie ma czego pobierać i na co czekać."
        ],
        "subs": {
          "osc": "65 fal na sekundę"
        },
        "metrics": [
          {
            "label": "c2",
            "value": "65 Hz"
          },
          {
            "label": "Pliki do pobrania",
            "value": "0"
          }
        ],
        "flows": [
          "fala"
        ]
      },
      {
        "title": "Okrągłe kształty brzmią łagodnie",
        "text": [
          "Kształt tej fali to barwa dźwięku. <b>Sinus</b> (sine) jest idealnie okrągły: jeden czysty ton, jak gwizd.",
          "Trójkąt (triangle) ma rogi, które dodają trochę ostrości. Nadal jest miękki i jest domyślny: to fala, którą Mara słyszała przez cały czas."
        ],
        "subs": {
          "osc": "fala trójkątna"
        },
        "metrics": [
          {
            "label": "sine",
            "value": "czysta"
          },
          {
            "label": "triangle",
            "value": "miękka"
          }
        ],
        "flows": [
          "domyślna"
        ]
      },
      {
        "title": "Ostre kształty brzmią jasno",
        "text": [
          "Ostre skoki w fali dodają <b>alikwoty</b>: cichsze, wyższe tony ułożone nad nutą. Więcej alikwotów to jaśniejszy dźwięk.",
          "Fala prostokątna (square) brzmi pusto, jak stara gra wideo. Fala piłokształtna (sawtooth) ma najwięcej alikwotów: jest najjaśniejsza i najbardziej bzycząca z czterech."
        ],
        "takeaway": "Od łagodnej do jasnej: sine, triangle, square, sawtooth.",
        "metrics": [
          {
            "label": "square",
            "value": "pusta"
          },
          {
            "label": "sawtooth",
            "value": "najjaśniejsza"
          }
        ],
        "flows": [
          "pusta",
          "najjaśniejsza"
        ]
      },
      {
        "title": "Przesłuchaj wszystkie cztery, jedną na cykl",
        "text": [
          "Kształt wybiera się przez <code>.s()</code>, tę samą funkcję, która nazywa sample. Mara każe im grać na zmianę: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Nawiasy ostre dają jeden kształt na cykl, więc po 4 cyklach (8 s) usłyszała tę samą linię basu we wszystkich czterech <b>kształtach fali</b>."
        ],
        "subs": {
          "osc": "nowy kształt co 2 s",
          "out": "4 barwy w 8 s"
        },
        "metrics": [
          {
            "label": "Kształty",
            "value": "4"
          },
          {
            "label": "Każdy przez",
            "value": "2 s"
          },
          {
            "label": "Wszystkie w",
            "value": "8 s"
          }
        ],
        "flows": [
          "cykl 1",
          "cykl 2",
          "cykl 3",
          "cykl 4"
        ]
      },
      {
        "title": "Mara wybiera sawtooth",
        "text": [
          "Bas musi przebić się przez perkusję, więc Mara zostawia najjaśniejszą falę: <code>.s(\"sawtooth\")</code>.",
          "Teraz bzyczy prawie za mocno. To dobrze: jasna fala daje efektom z następnego kroku coś do rzeźbienia. <b>Bas sawtooth</b> zostaje do końca jej setu."
        ],
        "takeaway": "Synth nie potrzebuje pliku. Kształt jego fali decyduje, jak jasno brzmi.",
        "subs": {
          "osc": "fala piłokształtna",
          "out": "jasny bas"
        },
        "metrics": [
          {
            "label": "Dźwięk basu",
            "value": "sawtooth"
          },
          {
            "label": "Pliki do pobrania",
            "value": "0"
          }
        ],
        "flows": [
          "sawtooth",
          "c2",
          "jasny ton"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Linia prowadząca znajomej, note(\"c4 e4 g4\").s(\"sine\"), brzmi zbyt zwyczajnie. Chce najbardziej bzyczącej, najjaśniejszej wersji. Co powinna zmienić?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          "Całkiem usunąć .s(\"sine\")",
          "Zapisać nuty oktawę wyżej"
        ],
        "why": "Jasność bierze się z alikwotów, a sawtooth ma ich najwięcej. Usunięcie .s() daje domyślny triangle, który jest miękki."
      },
      {
        "q": "Mara pisze note(\"g2 g3\") i nic więcej. Co słyszy?",
        "options": [
          "Dwie nuty zagrane przez synth z falą trójkątną",
          "Nic, bo nie podała dźwięku",
          "Dwie nuty zagrane samplem pianina",
          "Dwie nuty zagrane przez sawtooth, ostatni dźwięk, którego użyła"
        ],
        "why": "Nuta bez dźwięku dostaje domyślny synth, falę trójkątną. Każdy pattern zaczyna od zera: nie pamięta wcześniejszego .s()."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Cztery liczby kształtują głośność każdej nuty",
    "summary": "Bas sawtooth Mary włącza się i wyłącza jak światło. Obwiednia z czterech liczb, attack, decay, sustain i release, zmienia tę samą falę w pluck albo pad.",
    "nodes": {
      "osc": {
        "label": "Sawtooth",
        "sub": "nuty basu po 0,5 s",
        "tag": "synth"
      },
      "env": {
        "label": "Obwiednia",
        "sub": "głośność w czasie",
        "tag": "obwiednia"
      },
      "out": {
        "label": "Głośniki",
        "sub": "włącz, potem wyłącz",
        "tag": "audio"
      },
      "a": {
        "label": "attack",
        "sub": "narasta"
      },
      "d": {
        "label": "decay",
        "sub": "opada"
      },
      "s": {
        "label": "sustain",
        "sub": "trzyma"
      },
      "r": {
        "label": "release",
        "sub": "wygasa"
      }
    },
    "edges": {},
    "groups": {
      "life": "gdy nuta trwa: 0,5 s"
    },
    "steps": [
      {
        "title": "Każda nuta to płaski klocek",
        "text": [
          "Bas sawtooth Mary gra cztery nuty po 0,5 s. Każda włącza się na pełnej głośności i 0,5 s później się wyłącza. Brzmi sztywno, jak brzęczyk.",
          "Mara chce, żeby każda nuta miała własny <b>kształt</b>: początek, środek i koniec."
        ],
        "metrics": [
          {
            "label": "Każda nuta",
            "value": "0,5 s"
          },
          {
            "label": "Kształt",
            "value": "płaski"
          }
        ],
        "flows": [
          "wł. / wył."
        ]
      },
      {
        "title": "Obwiednia rysuje głośność w czasie",
        "text": [
          "<b>Obwiednia</b> podkręca i ścisza głośność w trakcie każdej pojedynczej nuty. Ma cztery etapy, zawsze w tej kolejności: attack, decay, sustain, release.",
          "Od pierwszych liter bierze się jej nazwa: ADSR. Każdy etap to jedna liczba."
        ],
        "subs": {
          "out": "ukształtowane nuty"
        },
        "metrics": [
          {
            "label": "Etapy",
            "value": "4"
          },
          {
            "label": "Nazwa",
            "value": "ADSR"
          }
        ],
        "flows": [
          "płaska nuta",
          "nuta z kształtem"
        ]
      },
      {
        "title": "Attack narasta, decay opada",
        "text": [
          "<code>.attack(.1)</code>: nuta potrzebuje 0,1 s, żeby urosnąć od ciszy do pełnej głośności. Dłuższy <b>attack</b> daje miększy początek.",
          "<code>.decay(.1)</code>: z tego szczytu potrzebuje 0,1 s, żeby opaść do poziomu spoczynku. Obie liczby to czasy, w sekundach."
        ],
        "subs": {
          "a": "0,1 s · do pełnej",
          "d": "0,1 s · do spoczynku"
        },
        "metrics": [
          {
            "label": "attack",
            "value": "0,1 s"
          },
          {
            "label": "decay",
            "value": "0,1 s"
          },
          {
            "label": "Zużyte do tej pory",
            "value": "0,2 z 0,5 s"
          }
        ]
      },
      {
        "title": "Sustain to poziom, nie czas",
        "text": [
          "<code>.sustain(.5)</code> jest inne niż reszta: to <b>poziom spoczynku</b>, od 0 (cisza) do 1 (pełna głośność). Tutaj: połowa głośności.",
          "Nuta zostaje na tym poziomie, dopóki się nie skończy. Attack i decay zużyły 0,2 s z 0,5 s, więc przez pozostałe 0,3 s trzyma poziom."
        ],
        "takeaway": "Trzy czasy i jeden poziom: tylko sustain nie jest w sekundach.",
        "subs": {
          "s": "poziom 0.5 · trzymany 0,3 s"
        },
        "metrics": [
          {
            "label": "sustain",
            "value": "poziom 0.5"
          },
          {
            "label": "Trzymany",
            "value": "0,5 − 0,2 = 0,3 s"
          }
        ]
      },
      {
        "title": "Release wygasa po końcu nuty",
        "text": [
          "<code>.release(.2)</code>: gdy 0,5 s minie, dźwięk potrzebuje jeszcze 0,2 s, żeby wygasnąć do ciszy. Ten ogon to <b>release</b>.",
          "Więc każdą nutę słychać przez 0,5 + 0,2 = 0,7 s, a jej ogon nachodzi na początek następnej."
        ],
        "subs": {
          "r": "0,2 s · wygasanie"
        },
        "metrics": [
          {
            "label": "release",
            "value": "0,2 s"
          },
          {
            "label": "Słychać przez",
            "value": "0,5 + 0,2 = 0,7 s"
          }
        ],
        "flows": [
          "ogon"
        ]
      },
      {
        "title": "Pluck: bez attacku, bez sustainu",
        "text": [
          "Cztery liczby mieszczą się w jednym wywołaniu, w tej samej kolejności: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara próbuje <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 zaczyna od pełnej głośności, a sustain 0 pozwala, by decay opadł aż do ciszy. Każda nuta to <b>pluck</b> na 0,1 s, jak szarpnięta struna."
        ],
        "subs": {
          "a": "0 s · od razu",
          "d": "0,1 s · do 0",
          "s": "poziom 0 · cisza",
          "r": "nie ma już co wygasać",
          "out": "krótkie plucki"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": "0 : .1 : 0 : .1"
          },
          {
            "label": "Dźwięk trwa",
            "value": "0,1 s"
          }
        ],
        "flows": [
          "pluck"
        ]
      },
      {
        "title": "Pad: wolny attack, długi release",
        "text": [
          "Teraz odwrotnie: <code>.adsr(\".3:.1:.8:1\")</code>. Każda nuta narasta przez 0,3 s i wygasa przez całą sekundę po swoim końcu, więc ogony zlewają się ze sobą. Ta miękka plama to <b>pad</b>.",
          "Ten sam sawtooth, te same nuty. Zmieniła się tylko obwiednia."
        ],
        "takeaway": "Attack, decay i release to czasy. Sustain to poziom. Razem kształtują każdą nutę.",
        "subs": {
          "a": "0,3 s · narasta",
          "d": "0,1 s",
          "s": "poziom 0.8 · trzymany 0,1 s",
          "r": "1 s · długie wygasanie",
          "out": "miękka plama"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": ".3 : .1 : .8 : 1"
          },
          {
            "label": "Słychać przez",
            "value": "0,5 + 1 = 1,5 s"
          }
        ],
        "flows": [
          "pad"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Akord trwa 4 s i ma .adsr(\"1:.2:.6:2\"). Ile czasu po starcie akordu dźwięk całkiem znika?",
        "options": [
          "6 s",
          "4 s",
          "3,8 s",
          "7,2 s"
        ],
        "why": "Attack, decay i sustain dzieją się, gdy nuta trwa (4 s). Release dochodzi po jej końcu: 4 + 2 = 6 s."
      },
      {
        "q": "Mara chce, żeby każda nuta basu uderzała od razu i szybko zanikała, dużo przed końcem swojego slotu 0,5 s. Która obwiednia to robi?",
        "options": [
          ".adsr(\"0:.1:0:.1\")",
          ".adsr(\".4:.1:1:.1\")",
          ".adsr(\"0:.1:1:1\")"
        ],
        "why": "Attack 0 daje natychmiastowe uderzenie. Sustain 0 znaczy, że decay opada do ciszy, zamiast zatrzymać się na poziomie, więc nuta kończy się po 0,1 s."
      }
    ]
  }
});
