// Polski: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Jedna nazwa, wiele nagrań",
    "summary": "Hi-hat Mary brzmi tak samo przy każdym uderzeniu. Nazwa hh to numerowana lista nagrań: numer wybiera jedno, a .bank() podmienia cały automat perkusyjny.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*4\")"
      },
      "s0": {
        "label": "hh:0",
        "sub": "nagranie 1",
        "tag": "sample"
      },
      "s1": {
        "label": "hh:1",
        "sub": "nagranie 2",
        "tag": "sample"
      },
      "s2": {
        "label": "hh:2",
        "sub": "nagranie 3",
        "tag": "sample"
      },
      "s3": {
        "label": "hh:3",
        "sub": "nagranie 4",
        "tag": "sample"
      },
      "out": {
        "label": "Głośniki",
        "sub": "ten sam hi-hat, 4 razy",
        "tag": "audio"
      },
      "bank": {
        "label": "bank + _ + nazwa",
        "sub": "hh staje się RolandTR909_hh"
      }
    },
    "edges": {},
    "groups": {
      "list": "RolandTR909_hh · 4 nagrania"
    },
    "steps": [
      {
        "title": "Nazwa dźwięku to lista",
        "text": [
          "Hi-hat TR909 Mary, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, brzmi identycznie przy każdym uderzeniu. Gra jeden <b>sampel</b>, krótkie nagranie audio, cztery razy.",
          "Ale nazwa <code>hh</code> nie wskazuje na jeden plik. Wskazuje na numerowaną listę 4 nagrań, a na razie Mara słyszy tylko numer 0."
        ],
        "metrics": [
          {
            "label": "Nagrań na liście",
            "value": "4"
          },
          {
            "label": "Użyte",
            "value": "1"
          }
        ],
        "flows": [
          "hh",
          "hh:0"
        ]
      },
      {
        "title": "Dwukropek i numer wybierają inne",
        "text": [
          "Pisze <code>hh:2</code>. Część po dwukropku to <b>numer sampla</b>: które nagranie z listy zagrać. Liczenie zaczyna się od 0, więc <code>hh:2</code> to trzecie.",
          "Z <code>\"hh hh:2 hh hh:2\"</code> hi-haty grają na zmianę dwa nagrania."
        ],
        "subs": {
          "pat": "s(\"hh hh:2 hh hh:2\")",
          "out": "dwa różne hi-haty"
        },
        "metrics": [
          {
            "label": "Nagrań na liście",
            "value": "4"
          },
          {
            "label": "Użyte",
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
        "title": "n() robi z numerów osobny pattern",
        "text": [
          "Pisanie <code>hh:</code> w kółko robi się długie. Funkcja <b>n</b> trzyma same numery: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Cztery numery, cztery sloty po 0,5 s, cztery różne nagrania. W numerach można używać nawiasów, gwiazdek i nawiasów ostrych jak w każdym patternie."
        ],
        "takeaway": "s() wybiera listę. n() wybiera element z listy.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "cztery różne hi-haty"
        },
        "metrics": [
          {
            "label": "Nagrań na liście",
            "value": "4"
          },
          {
            "label": "Użyte",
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
        "title": "Numer za końcem zaczyna od nowa",
        "text": [
          "A jeśli Mara poprosi o <code>n(\"4\")</code>? Lista kończy się na 3. Strudel nie narzeka: numer <b>zawija się</b> na początek.",
          "Przy 4 nagraniach 4 gra ten sam plik co 0, a 5 ten sam co 1."
        ],
        "subs": {
          "pat": "n(\"4\").s(\"hh\")",
          "out": "znowu pierwszy hi-hat"
        },
        "metrics": [
          {
            "label": "Prośba o",
            "value": "n 4"
          },
          {
            "label": "Gra",
            "value": "hh:0"
          }
        ],
        "flows": [
          "n 4",
          "hh:0"
        ],
        "callout": "4 zawija się do 0"
      },
      {
        "title": ".bank() podmienia cały automat perkusyjny",
        "text": [
          "Skąd wzięła się ta lista? <code>.bank(\"RolandTR909\")</code> stawia nazwę automatu i podkreślnik przed każdą nazwą dźwięku. <code>hh</code> staje się <code>RolandTR909_hh</code>, a <code>bd</code> staje się <code>RolandTR909_bd</code>.",
          "<b>Bank</b> to zestaw list jednego automatu perkusyjnego. Zmień to jedno słowo, a razem z nim zmieni się każdy bęben w patternie."
        ],
        "takeaway": "Nazwa = która lista. Numer = które nagranie. Bank = który automat perkusyjny.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "cztery hi-haty TR909"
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
        "q": "Lista RolandTR909_hh ma 4 nagrania. Mara gra n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Które nagranie gra szóste uderzenie (n = 5)?",
        "options": [
          "Drugie, to samo co n = 1",
          "Żadne: numer za końcem daje ciszę",
          "Ostatnie, to samo co n = 3",
          "Pierwsze, to samo co n = 0"
        ],
        "why": "Numery za końcem się zawijają. Przy 4 nagraniach 4 to to samo co 0, a 5 to to samo co 1."
      },
      {
        "q": "Gra s(\"sd\").bank(\"RolandTR808\"). Jaka jest pełna nazwa dźwięku, którego szuka Strudel?",
        "options": [
          "RolandTR808_sd",
          "sd_RolandTR808",
          "RolandTR808:sd",
          "sd:808"
        ],
        "why": "bank stawia nazwę automatu perkusyjnego i podkreślnik przed nazwą dźwięku. Dwukropek jest od numerów sampli."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Sample pobierają się przy pierwszym graniu",
    "summary": "Mara wrzuca przed publicznością zupełnie nowy break perkusyjny i pierwsze uderzenie jest ciche. Pliki audio są pobierane przy pierwszym użyciu, więc uczy się grać nowe dźwięki raz, cicho, z wyprzedzeniem.",
    "nodes": {
      "editor": {
        "label": "Edytor kodu",
        "sub": "na żywo na scenie",
        "tag": "REPL"
      },
      "map": {
        "label": "Mapa sampli",
        "sub": "tylko nazwy + adresy URL"
      },
      "repo": {
        "label": "Repozytorium GitHub",
        "sub": "tidalcycles/dirt-samples"
      },
      "cache": {
        "label": "Wczytane audio",
        "sub": "breaks165, w pamięci",
        "tag": "cache"
      },
      "out": {
        "label": "Głośniki",
        "sub": "bit house",
        "tag": "audio"
      }
    },
    "edges": {
      "e-m": "samples(…)",
      "m-r": "strudel.json",
      "e-o": "uderzenia",
      "r-c": "plik audio"
    },
    "steps": [
      {
        "title": "Na starcie wczytana jest tylko mapa",
        "text": [
          "Przed setem Mara dodaje bibliotekę: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel pobiera z tego repozytorium jeden mały plik, <code>strudel.json</code>.",
          "To <b>mapa sampli</b>: lista nazw dźwięków i adres URL każdego pliku audio. Żadne audio nie zostało jeszcze pobrane."
        ],
        "metrics": [
          {
            "label": "Mapa wczytana",
            "value": "tak"
          },
          {
            "label": "Wczytane pliki audio",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "strudel.json"
        ]
      },
      {
        "title": "Nowy dźwięk, przed publicznością",
        "text": [
          "W dziesiątej minucie pisze <code>s(\"breaks165\")</code>, break perkusyjny z tej biblioteki, i naciska Ctrl+Enter.",
          "Strudel znajduje nazwę w mapie i dopiero teraz prosi repozytorium o plik audio. To <b>leniwe wczytywanie</b>: nic nie jest pobierane, dopóki nie jest potrzebne."
        ],
        "labels": {
          "e-m": "szuka",
          "m-r": "pobiera"
        },
        "metrics": [
          {
            "label": "Wczytane pliki audio",
            "value": "0"
          },
          {
            "label": "breaks165",
            "value": "pobieranie"
          }
        ],
        "flows": [
          "breaks165?",
          "GET plik"
        ]
      },
      {
        "title": "Pierwsze uderzenie jest ciche",
        "text": [
          "Zegar nie czeka na pobieranie. Powiedzmy, że plik potrzebuje 0,8 s, żeby dotrzeć przez Wi-Fi w klubie. Pierwsze uderzenie breaka miało zagrać od razu, a nie było czego grać.",
          "To <b>pułapka pierwszego uderzenia</b>: wielkie wejście, które Mara zaplanowała, to dziura w muzyce."
        ],
        "subs": {
          "out": "bit, bez breaka"
        },
        "metrics": [
          {
            "label": "Pobieranie",
            "value": "0,8 s"
          },
          {
            "label": "Pierwsze uderzenie",
            "value": "ciche"
          }
        ],
        "flows": [
          "breaks165"
        ]
      },
      {
        "title": "Raz wczytany, zostaje wczytany",
        "text": [
          "Plik dociera i Strudel trzyma go w pamięci. Od następnego uderzenia break gra na czas, za każdym razem.",
          "Każdy dźwięk jest <b>wczytywany raz</b>. Za pobieranie płaci tylko pierwsze użycie."
        ],
        "subs": {
          "out": "bit + break"
        },
        "metrics": [
          {
            "label": "Wczytane pliki audio",
            "value": "1"
          },
          {
            "label": "Kolejne uderzenia",
            "value": "na czas"
          }
        ],
        "flows": [
          null,
          "breaks165"
        ]
      },
      {
        "title": "Rozwiązanie: zagraj go cicho, zanim będzie potrzebny",
        "text": [
          "Dlatego Mara robi <b>rozgrzewkę</b>. Minutę przed wejściem dodaje break z <code>.gain(0.05)</code>, prawie niesłyszalny. Pobieranie dzieje się, gdy nikt na niego nie czeka.",
          "Gdy przychodzi ten moment, podnosi gain. Plik jest już w pamięci i pierwsze głośne uderzenie trafia."
        ],
        "takeaway": "Nowy sampel może zgubić pierwsze uderzenie. Odpal go raz, cicho, przed momentem, który się liczy.",
        "subs": {
          "cache": "breaks165, gotowy wcześniej",
          "out": "bit + break"
        },
        "metrics": [
          {
            "label": "Gain rozgrzewki",
            "value": "0.05"
          },
          {
            "label": "Pierwsze głośne uderzenie",
            "value": "na czas"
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
        "q": "W secie Mary jest stopa, którą gra cały wieczór, i sampel wokalu, którego jeszcze nigdy nie odpaliła. Któremu pierwszemu uderzeniu grozi cisza?",
        "options": [
          "Wokalowi: jego plik audio jest pobierany dopiero, gdy gra pierwszy raz",
          "Stopie: często używane pliki są usuwane z pamięci",
          "Obu: każde uderzenie pobiera swój plik od nowa",
          "Żadnemu: całe audio pobiera się przy otwarciu strony"
        ],
        "why": "Na starcie wczytana jest tylko mapa nazw i adresów URL. Każdy plik audio jest pobierany przy pierwszym użyciu i potem trzymany, więc ryzyko dotyczy tylko dźwięków, które jeszcze nie grały."
      },
      {
        "q": "Co pobiera samples('github:tidalcycles/dirt-samples'), gdy Mara to uruchamia?",
        "options": [
          "Jeden plik, strudel.json, który przypisuje nazwom dźwięków adresy URL audio",
          "Każdy plik audio z repozytorium",
          "Tylko pliki audio, o których wspomina jej kod",
          "Nic, dopóki nie zagra pierwszy dźwięk"
        ],
        "why": "samples() wczytuje mapę. Audio za każdą nazwą zostaje na serwerze, dopóki jakiś pattern nie zagra tej nazwy pierwszy raz."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Potnij długi sampel na kawałki do grania",
    "summary": "Mara ma nagrany break perkusyjny i chce z niego zrobić własny rytm. slice tnie nagranie na 8 numerowanych kawałków, a pattern numerów gra je w nowej kolejności.",
    "nodes": {
      "brk": {
        "label": "breaks165",
        "sub": "jedno długie nagranie perkusji",
        "tag": "sample"
      },
      "cut": {
        "label": ".slice(8, \"…\")",
        "sub": "tnie, potem gra po numerach",
        "tag": "funkcja"
      },
      "b0": {
        "label": "0",
        "sub": "kawałek"
      },
      "b1": {
        "label": "1",
        "sub": "kawałek"
      },
      "b2": {
        "label": "2",
        "sub": "kawałek"
      },
      "b3": {
        "label": "3",
        "sub": "kawałek"
      },
      "b4": {
        "label": "4",
        "sub": "kawałek"
      },
      "b5": {
        "label": "5",
        "sub": "kawałek"
      },
      "b6": {
        "label": "6",
        "sub": "kawałek"
      },
      "b7": {
        "label": "7",
        "sub": "kawałek"
      },
      "c0": {
        "label": "0",
        "sub": "w 0 s"
      },
      "c1": {
        "label": "3",
        "sub": "w 0,25 s"
      },
      "c2": {
        "label": "2",
        "sub": "w 0,5 s"
      },
      "c3": {
        "label": "1",
        "sub": "w 0,75 s"
      },
      "c4": {
        "label": "4",
        "sub": "w 1 s"
      },
      "c5": {
        "label": "7",
        "sub": "w 1,25 s"
      },
      "c6": {
        "label": "6",
        "sub": "w 1,5 s"
      },
      "c7": {
        "label": "5",
        "sub": "w 1,75 s"
      },
      "tip": {
        "label": "Kolejność to zwykły pattern",
        "sub": "pauzy, nawiasy i * działają: \"0 ~ 0 3 [4 4] 7 6 ~\""
      }
    },
    "edges": {
      "b-c": "cięcie na 8"
    },
    "groups": {
      "gb": "nagranie pocięte na 8 równych kawałków",
      "gc": "jeden cykl = 2 s"
    },
    "steps": [
      {
        "title": "Jedno długie nagranie",
        "text": [
          "Z biblioteki sampli Mara wczytuje <code>breaks165</code>, czyli <b>break perkusyjny</b>: perkusista gra pełny pattern stóp, werbli i hi-hatów, nagrany jako jeden długi sampel.",
          "<code>s(\"breaks165\")</code> odpala to nagranie od początku raz na cykl. Mara może wziąć rytm perkusisty tylko taki, jaki jest."
        ],
        "metrics": [
          {
            "label": "Sample",
            "value": "1"
          },
          {
            "label": "Kawałki do grania",
            "value": "1"
          }
        ]
      },
      {
        "title": "slice(8) tnie je na 8 kawałków",
        "text": [
          "Doczepia <code>.slice(8, …)</code>. Pierwszy argument mówi, na ile równych kawałków ciąć. Każdy kawałek to <b>plaster</b>, a plastry mają numery od 0 do 7.",
          "Plaster 0 to pierwsza ósma część nagrania, plaster 7 to ostatnia."
        ],
        "metrics": [
          {
            "label": "Kawałki",
            "value": "8"
          },
          {
            "label": "Numery",
            "value": "od 0 do 7"
          }
        ]
      },
      {
        "title": "Pattern numerów wybiera kolejność",
        "text": [
          "Drugi argument to pattern numerów plastrów: <code>\"0 3 2 1 4 7 6 5\"</code>. To <b>kolejność grania</b>.",
          "Osiem numerów dzieli cykl 2 s, więc jest osiem slotów po 0,25 s. Każdy slot gra plaster, którego numer tam stoi."
        ],
        "metrics": [
          {
            "label": "Slotów na cykl",
            "value": "8"
          },
          {
            "label": "Każdy slot",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Plastry 1 i 3 zamieniają się miejscami",
        "text": [
          "Śledź dwa kawałki. Plaster 3 gra teraz w drugim slocie, w 0,25 s. Plaster 1 gra w czwartym slocie, w 0,75 s. <b>Zamieniły się</b>.",
          "Plastry 5 i 7 zamieniają się tak samo. Dźwięki bębnów są perkusisty, ale rytm jest teraz Mary."
        ],
        "takeaway": "slice(8, \"…\"): potnij na 8, a potem graj kawałki w kolejności numerów.",
        "metrics": [
          {
            "label": "Plaster 3 gra w",
            "value": "0,25 s"
          },
          {
            "label": "Plaster 1 gra w",
            "value": "0,75 s"
          }
        ],
        "flows": [
          "plaster 3",
          "plaster 1"
        ]
      },
      {
        "title": "Numery to mini-notacja",
        "text": [
          "Kolejność jest zapisana w podwójnym cudzysłowie, więc działa tu wszystko z wcześniejszych kroków: numer może się powtarzać, <code>~</code> zostawia dziurę, nawiasy ściskają dwa plastry do jednego slotu.",
          "Jedno nagranie stało się małym <b>zestawem perkusyjnym</b> z 8 dźwięków, na którym Mara gra numerami."
        ],
        "takeaway": "Długi sampel plus slice daje kawałki, z których układasz patterny jak z każdego innego dźwięku.",
        "metrics": [
          {
            "label": "Sample",
            "value": "1"
          },
          {
            "label": "Kawałki do grania",
            "value": "8"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara gra s(\"breaks165\").slice(4, \"3 2 1 0\"). Co słyszy w jednym cyklu?",
        "options": [
          "Cztery ćwiartki breaka w odwrotnej kolejności, a każda ćwiartka gra do przodu",
          "Całe nagranie zagrane od tyłu, jak taśma puszczona wstecz",
          "Tylko ostatnią ćwiartkę breaka, cztery razy",
          "Break cztery razy szybciej"
        ],
        "why": "slice tnie sampel na numerowane kawałki, a pattern ustala ich kolejność. Zmienia się kolejność, a audio wewnątrz każdego kawałka nie."
      },
      {
        "q": "W domyślnym tempie (cykl = 2 s), co gra s(\"breaks165\").slice(8, \"0 0 0 0\")?",
        "options": [
          "Pierwszą ósmą część breaka cztery razy, raz na 0,5 s",
          "Pierwszą połowę breaka, bo grają cztery kawałki",
          "Pierwszą ósmą część raz, a potem ciszę",
          "Wszystkie osiem kawałków po kolei, dwa razy szybciej"
        ],
        "why": "Pierwsza liczba mówi, na ile kawałków ciąć, a pattern decyduje, który kawałek gra w każdym slocie. Cztery elementy to cztery sloty po 0,5 s i wszystkie grają plaster 0."
      }
    ]
  }
});
