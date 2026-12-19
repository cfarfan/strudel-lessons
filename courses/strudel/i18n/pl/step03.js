// Polski: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Przecinek układa rzędy w jednym cyklu",
    "summary": "Mara buduje bit house z trzech rzędów, stopy, clapa i hi-hatu, w jednym napisie. Każdy rząd mieści się w tym samym cyklu 2 s, więc do siebie pasują.",
    "nodes": {
      "k1": {
        "label": "bd",
        "sub": "w 0 s"
      },
      "k2": {
        "label": "bd",
        "sub": "w 0,5 s"
      },
      "k3": {
        "label": "bd",
        "sub": "w 1 s"
      },
      "k4": {
        "label": "bd",
        "sub": "w 1,5 s"
      },
      "c1": {
        "label": "cp",
        "sub": "w 0,5 s"
      },
      "c2": {
        "label": "cp",
        "sub": "w 1,5 s"
      },
      "h1": {
        "label": "hh",
        "sub": "w 0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "w 0,75 s"
      },
      "h3": {
        "label": "hh",
        "sub": "w 1,25 s"
      },
      "h4": {
        "label": "hh",
        "sub": "w 1,75 s"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "jedno ustawienie dla trzech rzędów"
      }
    },
    "edges": {},
    "groups": {
      "gk": "bd*4 · stopa",
      "gc": "[~ cp]*2 · clap",
      "gh": "[~ hh]*4 · hi-hat"
    },
    "steps": [
      {
        "title": "Jeden rząd: stopa",
        "text": [
          "Mara zaczyna swój bit house od <code>s(\"bd*4\")</code>: cztery stopy na cykl, jedna co 0,5 s. Ten równy puls to <b>bit</b>.",
          "Chce na nim clapa i hi-hatów. Wpisane po stopie, ze spacjami, ustawiłyby się za nią w kolejce i dzieliły jej czas."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Rzędy",
            "value": "1"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "4"
          }
        ]
      },
      {
        "title": "Przecinek zaczyna drugi rząd",
        "text": [
          "Pisze <b>przecinek</b>, a potem <code>[~ cp]*2</code>. Przecinek znaczy „w tym samym czasie”. To, co po nim, jest nowym rzędem, który dostaje cały cykl 2 s dla siebie.",
          "Rząd clapa to pauza i clap, zagrane dwa razy. Clapy zaczynają się w 0,5 s i 1,5 s."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Rzędy",
            "value": "2"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "6"
          }
        ]
      },
      {
        "title": "Trzeci rząd na hi-haty",
        "text": [
          "Jeszcze jeden przecinek, potem <code>[~ hh]*4</code>: pauza 0,25 s i hi-hat 0,25 s, cztery razy.",
          "Hi-haty zaczynają się w 0,25 s, 0,75 s, 1,25 s i 1,75 s. To dokładnie w połowie między dwiema stopami, czyli <b>off-beat</b>."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Rzędy",
            "value": "3"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "10"
          }
        ]
      },
      {
        "title": "Rzędy się zgadzają",
        "text": [
          "Każdy rząd sam dzieli te same 2 s, więc rzędy zostają <b>zsynchronizowane</b>. Czytaj kolumnę w dół: pierwszy clap i druga stopa zaczynają się w 0,5 s.",
          "Clapy trafiają na stopy 2 i 4. Hi-haty wypełniają dziury między stopami."
        ],
        "takeaway": "a, b gra a i b razem. Każda strona jest ściśnięta do tego samego cyklu.",
        "metrics": [
          {
            "label": "Stopa 2 + clap 1",
            "value": "0,5 s"
          },
          {
            "label": "Stopa 4 + clap 2",
            "value": "1,5 s"
          }
        ]
      },
      {
        "title": "Jeden łańcuch dla wszystkich rzędów",
        "text": [
          "Trzy rzędy są w jednym napisie, więc to jeden pattern. Doczepiona po nim metoda dociera do każdego rzędu.",
          "<code>.bank(\"RolandTR909\")</code> daje stopie, clapowi i hi-hatom brzmienie tego samego automatu perkusyjnego. To <b>bit house</b> Mary: 10 uderzeń na cykl z jednej linijki."
        ],
        "takeaway": "Spacje ustawiają dźwięki jeden po drugim. Przecinki układają rzędy jeden na drugim.",
        "metrics": [
          {
            "label": "Rzędy",
            "value": "3"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "10"
          },
          {
            "label": "Automat perkusyjny",
            "value": "TR909"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "W domyślnym tempie (cykl = 2 s), jak długi jest każdy slot hi-hatu w s(\"bd sd, hh hh hh\")?",
        "options": [
          "Około 0,67 s: rząd hi-hatów dzieli cykl 2 s przez swoje 3 elementy",
          "0,4 s: pięć dźwięków dzieli cykl",
          "1 s: tak samo jak bd i sd",
          "Około 0,33 s: rząd hi-hatów dostaje tylko połowę cyklu"
        ],
        "why": "Każda strona przecinka dostaje cały cykl dla siebie. Dwa elementy dostają po 1 s, trzy elementy po 2 s ÷ 3 ≈ 0,67 s."
      },
      {
        "q": "Mara gra s(\"bd*2, hh*4\"). Które hi-haty zaczynają się w tym samym momencie co stopa?",
        "options": [
          "Hi-haty 1 i 3, w 0 s i 1 s",
          "Hi-haty 2 i 4, w 0,5 s i 1,5 s",
          "Wszystkie cztery hi-haty",
          "Żaden: przecinek gra najpierw rząd stopy, a po nim rząd hi-hatów"
        ],
        "why": "Oba rzędy dzielą cykl 2 s. Stopy zaczynają się w 0 s i 1 s, hi-haty w 0, 0,5, 1 i 1,5 s. Pierwszy i trzeci hi-hat pokrywają się ze stopami."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: daje każdej partii własną linijkę",
    "summary": "Mara pisze perkusję, bas i melodię w trzech linijkach i słyszy tylko jedną. Z $: na początku grają wszystkie trzy, a _$: wycisza jedną bez kasowania.",
    "nodes": {
      "editor": {
        "label": "Edytor kodu",
        "sub": "trzy linijki",
        "tag": "REPL"
      },
      "drums": {
        "label": "Perkusja",
        "sub": "pominięta",
        "tag": "pattern"
      },
      "bass": {
        "label": "Bas",
        "sub": "pominięty",
        "tag": "pattern"
      },
      "mel": {
        "label": "Melodia",
        "sub": "ostatnia linijka: gra",
        "tag": "pattern"
      },
      "out": {
        "label": "Głośniki",
        "sub": "tylko melodia",
        "tag": "audio"
      },
      "signs": {
        "label": "Dwa znaki",
        "sub": "$: graj · _$: wycisz"
      }
    },
    "edges": {
      "e-d": "linijka 1",
      "e-b": "linijka 2",
      "e-m": "linijka 3"
    },
    "steps": [
      {
        "title": "Trzy linijki, jeden dźwięk",
        "text": [
          "Mara pisze perkusję, bas i melodię w trzech linijkach i naciska Ctrl+Enter. Słyszy tylko melodię pianina.",
          "To <b>pułapka ostatniej linijki</b>. Gdy zwykłe patterny stoją jeden pod drugim, Strudel gra tylko ostatni. Dwie linijki nad nim przepadają."
        ],
        "metrics": [
          {
            "label": "Linijki napisane",
            "value": "3"
          },
          {
            "label": "Linijki słyszane",
            "value": "1"
          }
        ],
        "flows": [
          null,
          "melodia"
        ]
      },
      {
        "title": "$: przed każdą linijką",
        "text": [
          "Stawia <b>$:</b> przed każdym patternem. Znak dolara i dwukropek mówią Strudelowi: ten też zagraj, obok pozostałych.",
          "Teraz trzy patterny grają naraz. Mają wspólny zegar, więc każdy z nich zaczyna swój cykl w tym samym momencie."
        ],
        "takeaway": "Jedno $: na partię. Bez niego gra tylko ostatni pattern.",
        "subs": {
          "drums": "$: 10 uderzeń na cykl",
          "bass": "$: 4 nuty na cykl",
          "mel": "$: 4 nuty na cykl",
          "out": "wszystkie trzy partie",
          "editor": "trzy linijki $:"
        },
        "labels": {
          "e-d": "$:",
          "e-b": "$:",
          "e-m": "$:"
        },
        "metrics": [
          {
            "label": "Linijki napisane",
            "value": "3"
          },
          {
            "label": "Linijki słyszane",
            "value": "3"
          }
        ],
        "flows": [
          "perkusja",
          "bas",
          "melodia"
        ]
      },
      {
        "title": "_$: wycisza jedną partię",
        "text": [
          "W środku setu Mara chce, żeby bas na chwilę wypadł. Dopisuje z przodu podkreślnik: <code>_$:</code>, i naciska Ctrl+Enter.",
          "Linijka jest <b>wyciszona</b>. Jej kod zostaje w edytorze, gotowy do powrotu. Perkusja i melodia grają dalej."
        ],
        "subs": {
          "bass": "_$: wyciszony, nie skasowany",
          "out": "perkusja + melodia"
        },
        "labels": {
          "e-b": "_$:"
        },
        "metrics": [
          {
            "label": "Linijki napisane",
            "value": "3"
          },
          {
            "label": "Linijki słyszane",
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
        "title": "Skasuj podkreślnik: bas wraca",
        "text": [
          "Szesnaście cykli później, czyli po 32 s, usuwa podkreślnik i naciska Ctrl+Enter. Bas wraca <b>równo</b> z resztą, bo wszystkie patterny idą za tym samym zegarem.",
          "Jeden znak mniej, jeden znak więcej. Tak live coder buduje napięcie i je rozładowuje."
        ],
        "subs": {
          "bass": "$: 4 nuty na cykl",
          "out": "wszystkie trzy partie"
        },
        "labels": {
          "e-b": "$:"
        },
        "metrics": [
          {
            "label": "Wyciszony przez",
            "value": "16 cykli = 32 s"
          },
          {
            "label": "Linijki słyszane",
            "value": "3"
          }
        ],
        "flows": [
          "$:",
          "bas"
        ]
      },
      {
        "title": "Jedna linijka na partię",
        "text": [
          "Od teraz utwór Mary to lista linijek <code>$:</code>: perkusja, bas, melodia, a później akordy. Każda linijka to jedna <b>partia</b>, którą może zmienić albo wyciszyć osobno.",
          "Zmienia linijkę, naciska Ctrl+Enter, a pozostałe partie grają dalej tak jak grały."
        ],
        "takeaway": "$: gra pattern obok pozostałych. _$: wycisza go i zachowuje kod.",
        "metrics": [
          {
            "label": "Partie",
            "value": "3"
          },
          {
            "label": "Żeby wyciszyć jedną",
            "value": "1 znak"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Znajomy pisze dwie linijki bez niczego z przodu: s(\"bd*4\"), a pod nią note(\"c2 g2\"). Co gra po Ctrl+Enter?",
        "options": [
          "Tylko nuty c2 i g2: wygrywa ostatni pattern",
          "Tylko stopa: wygrywa pierwszy pattern",
          "Oba, stopa i nuty razem",
          "Nic: dwa patterny bez $: to błąd"
        ],
        "why": "Bez $: gra tylko ostatni pattern. Postaw $: przed każdą linijką, żeby usłyszeć oba."
      },
      {
        "q": "Mara chce ciszy w perkusji na breakdown, a później chce ją przywrócić jednym naciśnięciem klawisza. Jaki ruch jest najlepszy?",
        "options": [
          "Zmienić $: w linijce perkusji na _$: i nacisnąć Ctrl+Enter",
          "Skasować linijkę perkusji i wpisać ją później od nowa",
          "Nacisnąć Ctrl+., a potem Ctrl+Enter, gdy perkusja ma wrócić",
          "Zastąpić każdą nazwę bębna w napisie znakiem ~"
        ],
        "why": "_$: wycisza jeden pattern i zachowuje jego kod, więc jedno naciśnięcie klawisza go przywraca. Ctrl+. zatrzymałoby wszystkie partie."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Nawiasy okrągłe rozkładają uderzenia równo",
    "summary": "Mara chce trzech stóp w takcie, które nie brzmią kanciasto. bd(3,8) rozkłada za nią 3 uderzenia na 8 kroków, a jedna zmieniona liczba daje nowy rytm.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
      },
      "a1": {
        "label": "bd",
        "sub": "krok 1"
      },
      "a2": {
        "label": "~",
        "sub": "krok 2"
      },
      "a3": {
        "label": "~",
        "sub": "krok 3"
      },
      "a4": {
        "label": "bd",
        "sub": "krok 4"
      },
      "a5": {
        "label": "~",
        "sub": "krok 5"
      },
      "a6": {
        "label": "~",
        "sub": "krok 6"
      },
      "a7": {
        "label": "bd",
        "sub": "krok 7"
      },
      "a8": {
        "label": "~",
        "sub": "krok 8"
      },
      "b1": {
        "label": "hh",
        "sub": "krok 1"
      },
      "b2": {
        "label": "~",
        "sub": "krok 2"
      },
      "b3": {
        "label": "hh",
        "sub": "krok 3"
      },
      "b4": {
        "label": "hh",
        "sub": "krok 4"
      },
      "b5": {
        "label": "~",
        "sub": "krok 5"
      },
      "b6": {
        "label": "hh",
        "sub": "krok 6"
      },
      "b7": {
        "label": "hh",
        "sub": "krok 7"
      },
      "b8": {
        "label": "~",
        "sub": "krok 8"
      },
      "names": {
        "label": "Stare rytmy, krótkie nazwy",
        "sub": "(3,8): tresillo · (5,8): cinquillo, oba z Kuby"
      }
    },
    "edges": {
      "g1": "3 kroki",
      "g2": "3 kroki"
    },
    "groups": {
      "ga": "stopa · 8 kroków po 0,25 s",
      "gb": "hi-hat · 8 kroków po 0,25 s"
    },
    "steps": [
      {
        "title": "Trzy stopy, wpisane ręcznie",
        "text": [
          "Cztery stopy na takt brzmią kanciasto. Mara chce trzech, rozstawionych tak, żeby bit ciągnął do przodu. Dzieli cykl na 8 <b>kroków</b> po 0,25 s i wpisuje każdy z nich.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> działa, ale musi liczyć pauzy, a jedna pomyłka psuje rytm."
        ],
        "metrics": [
          {
            "label": "Kroki",
            "value": "8"
          },
          {
            "label": "Każdy krok",
            "value": "0,25 s"
          },
          {
            "label": "Wpisane elementy",
            "value": "8"
          }
        ]
      },
      {
        "title": "bd(3,8) zapisuje to samo",
        "text": [
          "Nawiasy okrągłe po dźwięku robią <b>rytm euklidesowy</b>. Pierwsza liczba mówi, ile uderzeń, druga, ile kroków.",
          "<code>bd(3,8)</code> znaczy: 3 stopy rozłożone na 8 kroków. Pauzy rozstawia Strudel. Wynik to pattern, który wpisała ręcznie."
        ],
        "subs": {
          "pat": "\"bd(3,8)\""
        },
        "metrics": [
          {
            "label": "Uderzenia",
            "value": "3"
          },
          {
            "label": "Kroki",
            "value": "8"
          },
          {
            "label": "Każdy krok",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Tak równo, jak 3 mieści się w 8",
        "text": [
          "Ośmiu kroków nie da się pociąć na trzy równe części. Dlatego uderzenia są rozłożone <b>tak równo, jak się da</b>: odstępy to 3 kroki, 3 kroki i 2 kroki.",
          "Stopy zaczynają się w 0 s, 0,75 s i 1,5 s. Ten krótki ostatni odstęp sprawia, że rytm pcha do przodu."
        ],
        "takeaway": "x(uderzenia, kroki): uderzenia są rozłożone na kroki tak równo, jak się da.",
        "subs": {
          "a1": "w 0 s",
          "a4": "w 0,75 s",
          "a7": "w 1,5 s"
        },
        "metrics": [
          {
            "label": "Odstępy",
            "value": "3 + 3 + 2 kroki"
          },
          {
            "label": "W sekundach",
            "value": "0,75 + 0,75 + 0,5"
          }
        ]
      },
      {
        "title": "Zmień jedną liczbę, dostań nowy rytm",
        "text": [
          "Dla hi-hatu dodaje przecinek i <code>hh(5,8)</code>: 5 uderzeń na tych samych 8 krokach. Wypadają na krokach 1, 3, 4, 6 i 7.",
          "Oba rzędy używają tej samej <b>siatki kroków</b> po 0,25 s, więc stopa i hi-hat się zazębiają. Każda stopa ma na sobie hi-hat."
        ],
        "subs": {
          "pat": "\"bd(3,8), hh(5,8)\""
        },
        "metrics": [
          {
            "label": "Stopa",
            "value": "3 z 8 kroków"
          },
          {
            "label": "Hi-hat",
            "value": "5 z 8 kroków"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "8"
          }
        ]
      },
      {
        "title": "Jeden krótki zapis, wiele klasycznych rytmów",
        "text": [
          "Te patterny są dużo starsze niż komputery. Trzy na osiem to kubańskie <b>tresillo</b>, pięć na osiem to cinquillo.",
          "Wiele tradycyjnych rytmów z całego świata okazuje się jakąś liczbą uderzeń rozłożonych równo na jakąś liczbę kroków. Mara może je wypróbować, zmieniając dwie liczby."
        ],
        "takeaway": "Wybierz, ile uderzeń i ile kroków. Strudel rozstawi je za ciebie.",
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
            "label": "Wpisane liczby",
            "value": "2 na rytm"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "W domyślnym tempie (cykl = 2 s), kiedy zaczynają się dwa clapy z s(\"cp(2,8)\")?",
        "options": [
          "W 0 s i 1 s: kroki 1 i 5, tak daleko od siebie, jak się da",
          "W 0 s i 0,25 s: dwa pierwsze kroki",
          "W 0,5 s i 1,5 s: na uderzeniach 2 i 4",
          "W 0 s i 2 s: po jednym na granicę cyklu"
        ],
        "why": "Dwa uderzenia rozłożone równo na 8 kroków dzielą 4 kroki. Każdy krok to 0,25 s, więc clapy zaczynają się w 0 s i 1 s."
      },
      {
        "q": "Który pattern ma stopy w tych samych momentach co s(\"bd(4,8)\")?",
        "options": [
          "s(\"bd*4\"): stopa co 0,5 s",
          "s(\"bd*8\"): stopa na każdym kroku",
          "s(\"bd(3,8)\") z jedną dodatkową stopą na końcu",
          "s(\"[bd bd bd bd] ~\"): cztery stopy w pierwszej połowie"
        ],
        "why": "Cztery uderzenia rozłożone równo na 8 kroków trafiają na co drugi krok: 0, 0,5, 1 i 1,5 s. To ten sam czas co cztery równe stopy."
      }
    ]
  }
});
