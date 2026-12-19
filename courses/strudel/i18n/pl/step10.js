// Polski: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast i slow zmieniają prędkość całego patternu",
    "summary": "Mara przyspiesza i zwalnia pętlę perkusji jednym wywołaniem, a potem odkrywa, że liczba w wywołaniu sama może być patternem.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Funkcja",
        "sub": ".fast(2)",
        "tag": "funkcja"
      },
      "a0": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a1": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "f0": {
        "label": "bd"
      },
      "f1": {
        "label": "hh"
      },
      "f2": {
        "label": "sd"
      },
      "f3": {
        "label": "hh"
      },
      "f4": {
        "label": "bd"
      },
      "f5": {
        "label": "hh"
      },
      "f6": {
        "label": "sd"
      },
      "f7": {
        "label": "hh"
      },
      "s0": {
        "label": "bd",
        "sub": "1 s"
      },
      "s1": {
        "label": "hh",
        "sub": "1 s"
      },
      "p0": {
        "label": "bd"
      },
      "p1": {
        "label": "hh"
      },
      "p2": {
        "label": "sd"
      },
      "p3": {
        "label": "hh"
      },
      "p4": {
        "label": "bd"
      },
      "p5": {
        "label": "hh"
      },
      "p6": {
        "label": "sd"
      },
      "p7": {
        "label": "hh"
      },
      "rule": {
        "label": "Prawie każdy argument może być patternem",
        "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
      }
    },
    "edges": {
      "p-f": "cały pattern"
    },
    "groups": {
      "g1": "jeden cykl = 2 s",
      "g2": "te same 2 s, z .fast(2)",
      "g3": "te same 2 s, z .slow(2)",
      "g4": "następny cykl = 2 s"
    },
    "steps": [
      {
        "title": "Pętla w normalnej prędkości",
        "text": [
          "Podstawowa pętla perkusji Mary ma 4 uderzenia w jednym cyklu 2 sekund, więc każde uderzenie dostaje 0,5 s.",
          "Na build-up w secie chce tej samej pętli w innej prędkości, bez wpisywania jej od nowa. Robi to <b>funkcja patternu</b>: bierze cały pattern i oddaje zmieniony."
        ],
        "metrics": [
          {
            "label": "Uderzeń w 2 s",
            "value": "4"
          },
          {
            "label": "Jedno uderzenie",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".fast(2): cykl mieści się dwa razy",
        "text": [
          "Dodaje <code>.fast(2)</code> na końcu linijki. <b>fast</b> ściska cały pattern tak, że gra 2 razy w jednym cyklu.",
          "Te same 2 sekundy mieszczą teraz 8 uderzeń po 0,25 s: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          {
            "label": "Uderzeń w 2 s",
            "value": "8"
          },
          {
            "label": "Jedno uderzenie",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": ".slow(2): cykl trwa dwa razy dłużej",
        "text": [
          "<b>slow</b> robi odwrotnie. Z <code>.slow(2)</code> 4 uderzenia są rozłożone na 2 cykle, czyli 4 sekundy.",
          "Każde uderzenie trwa teraz 1 s. W pierwszych 2 sekundach słyszysz tylko bd i hh. sd i ostatnie hh przychodzą w następnych 2 sekundach."
        ],
        "subs": {
          "fn": ".slow(2)"
        },
        "metrics": [
          {
            "label": "Uderzeń w 2 s",
            "value": "2"
          },
          {
            "label": "Jedno uderzenie",
            "value": "1 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": "Liczba może być patternem",
        "text": [
          "Teraz pisze <code>.fast(\"&lt;1 2&gt;\")</code>. Nawiasy ostre dają jedną wartość na cykl, więc sama prędkość jest <b>argumentem w formie patternu</b>.",
          "Pierwszy cykl: prędkość 1, 4 uderzenia. Następny cykl: prędkość 2, 8 uderzeń. Potem zaczyna od nowa. Co 4 sekundy słyszy 12 uderzeń."
        ],
        "subs": {
          "fn": ".fast(\"<1 2>\")"
        },
        "metrics": [
          {
            "label": "Cykl 1",
            "value": "4 uderzenia"
          },
          {
            "label": "Cykl 2",
            "value": "8 uderzeń"
          },
          {
            "label": "Na 4 s",
            "value": "12 uderzeń"
          }
        ],
        "flows": [
          null,
          "<1 2>",
          null
        ]
      },
      {
        "title": "To działa prawie wszędzie",
        "text": [
          "To ogólna <b>reguła Strudel</b>: tam, gdzie funkcja bierze liczbę, prawie zawsze bierze też pattern liczb.",
          "Więc <code>.slow(\"&lt;1 2&gt;\")</code> działa, tak samo jak <code>.lpf(\"&lt;400 2000&gt;\")</code> z lekcji o filtrach. Jedna linijka kodu może sama się zmieniać z cyklu na cykl."
        ],
        "takeaway": "fast i slow zmieniają cały pattern. Ich argument, jak prawie każdy argument, może być patternem."
      }
    ],
    "quiz": [
      {
        "q": "Mara gra s(\"bd sd\").fast(\"<1 3>\"). Ile uderzeń słyszy w drugim cyklu?",
        "options": [
          "6",
          "2",
          "3",
          "8"
        ],
        "why": "\"<1 3>\" daje jedną wartość na cykl. W drugim cyklu prędkość to 3, więc 2 uderzenia grają 3 razy: 6 uderzeń w 2 s."
      },
      {
        "q": "Gra s(\"bd hh sd hh\").slow(4). Jak długo trwa każde uderzenie?",
        "options": [
          "2 s",
          "0,5 s",
          "1 s",
          "0,125 s"
        ],
        "why": "slow(4) rozciąga cykl z 2 s do 8 s. 4 uderzenia dzielą te 8 s po równo: po 2 s."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux gra zmienioną kopię w drugim uchu",
    "summary": "Mara odwraca czteronutową linię przez rev, a potem używa jux, żeby zostawić oryginał w lewym głośniku, a odwróconą kopię dać do prawego.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Funkcja",
        "sub": ".rev()",
        "tag": "funkcja"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "bb3",
        "sub": "0 s"
      },
      "b1": {
        "label": "g3",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "eb3",
        "sub": "1 s"
      },
      "b3": {
        "label": "c3",
        "sub": "1,5 s"
      },
      "spkL": {
        "label": "Lewy głośnik",
        "sub": "jak zapisano",
        "tag": "audio"
      },
      "spkR": {
        "label": "Prawy głośnik",
        "sub": "odwrócona kopia",
        "tag": "audio"
      },
      "rule": {
        "label": ".jux(f)",
        "sub": "lewo: pattern · prawo: f zastosowane do kopii"
      }
    },
    "edges": {
      "p-f": "co cykl"
    },
    "groups": {
      "g1": "jak zapisano: jeden cykl = 2 s",
      "g2": "odwrócone: te same 2 s"
    },
    "steps": [
      {
        "title": "Jedna linia, taka sama w obu uszach",
        "text": [
          "Mara gra cztery nuty akordu c-moll z septymą (Cm7), jedną po drugiej: c3, eb3, g3, bb3. Jedna zaczyna się co 0,5 s.",
          "Oba głośniki dostają dokładnie ten sam dźwięk, więc linia siedzi na środku. To się nazywa <b>mono</b> i przez 20 minut brzmi płasko."
        ],
        "metrics": [
          {
            "label": "Nut na cykl",
            "value": "4"
          },
          {
            "label": "Jedna co",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".rev() gra każdy cykl od tyłu",
        "text": [
          "Pierwsze narzędzie: <b>rev</b>, skrót od reverse, czyli odwróć. Z <code>.rev()</code> każdy cykl jest grany od końca do początku.",
          "c3 eb3 g3 bb3 staje się bb3 g3 eb3 c3. Nadal 4 nuty, co 0,5 s, w tych samych 2 sekundach. Odwraca się tylko kolejność wewnątrz cyklu."
        ],
        "metrics": [
          {
            "label": "Jak zapisano",
            "value": "c3 eb3 g3 bb3"
          },
          {
            "label": "Odwrócone",
            "value": "bb3 g3 eb3 c3"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": ".jux(rev): oryginał z lewej, odwrócony z prawej",
        "text": [
          "Z samym <code>.rev()</code> oryginał znika. Mara chce obu, więc pisze zamiast tego <code>.jux(rev)</code>.",
          "<b>jux</b> robi kopię patternu, stosuje funkcję do kopii i wysyła obie do różnych głośników: oryginał do lewego, zmienioną kopię do prawego."
        ],
        "subs": {
          "fn": ".jux(rev)"
        },
        "labels": {
          "p-f": "kopia"
        },
        "flows": [
          "kopia",
          null,
          null,
          null
        ]
      },
      {
        "title": "Każde ucho słyszy inną nutę",
        "text": [
          "Spójrz na jedną chwilę. W 0 s lewy głośnik gra c3, a prawy gra bb3. W 0,5 s to eb3 kontra g3.",
          "Oba uszy nigdy nie dostają tego samego w tym samym czasie, a mózg słyszy tę różnicę jako przestrzeń. To <b>szerokość stereo</b>, z jednego dodatkowego wywołania."
        ],
        "takeaway": "Te same nuty, inna kolejność w każdym uchu: linia brzmi szeroko.",
        "metrics": [
          {
            "label": "W 0 s",
            "value": "c3 | bb3"
          },
          {
            "label": "W 0,5 s",
            "value": "eb3 | g3"
          },
          {
            "label": "W 1 s",
            "value": "g3 | eb3"
          }
        ]
      },
      {
        "title": "jux bierze funkcję, nie wynik",
        "text": [
          "Zauważ, że napisała <code>rev</code> bez nawiasów. Podaje jux samą funkcję, a jux decyduje, gdzie jej użyć: tylko na kopii z prawej strony.",
          "Funkcja podana tak innej funkcji nazywa się <b>callback</b>. Następna lekcja używa tej samej sztuczki z twoimi własnymi małymi funkcjami."
        ],
        "takeaway": "rev odwraca każdy cykl. jux(rev) zostawia oryginał z lewej, a odwróconą kopię daje z prawej."
      }
    ],
    "quiz": [
      {
        "q": "Mara gra s(\"bd hh sd cp\").jux(rev). Który dźwięk zaczyna każdy cykl w prawym głośniku?",
        "options": [
          "cp",
          "bd",
          "sd",
          "Żaden: prawy głośnik milczy"
        ],
        "why": "jux wysyła zmienioną kopię na prawo. rev gra cykl od tyłu, więc prawa strona gra cp sd hh bd, a lewa bd hh sd cp."
      },
      {
        "q": "W tej samej linijce zastępuje .jux(rev) przez .rev(). Co się zmienia?",
        "options": [
          "Oba głośniki grają teraz odwróconą linię, a oryginał znika",
          "Nic: oba zapisy to to samo",
          "Lewy głośnik milknie",
          "Linia gra dwa razy szybciej"
        ],
        "why": ".rev() zastępuje pattern jego odwróconą wersją. To jux zachowuje oryginał i rozdziela oba na głośniki."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off dodaje spóźnioną, zmienioną kopię",
    "summary": "Mara daje czteronutowej linii echo, które przychodzi 0,25 s później i 7 półtonów wyżej, jednym wywołaniem off.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Funkcja",
        "sub": ".off(1/8, …)",
        "tag": "funkcja"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "c3",
        "sub": "0,25 s"
      },
      "c1": {
        "label": "eb3",
        "sub": "0,75 s"
      },
      "c2": {
        "label": "g3",
        "sub": "1,25 s"
      },
      "c3": {
        "label": "bb3",
        "sub": "1,75 s"
      },
      "d0": {
        "label": "g3",
        "sub": "0,25 s"
      },
      "d1": {
        "label": "bb3",
        "sub": "0,75 s"
      },
      "d2": {
        "label": "d4",
        "sub": "1,25 s"
      },
      "d3": {
        "label": "f4",
        "sub": "1,75 s"
      },
      "out": {
        "label": "Głośniki",
        "sub": "linia + kopia",
        "tag": "audio"
      },
      "rule": {
        "label": ".off(jak późno, co zrobić z kopią)",
        "sub": ".off(1/4, x => x.add(12)): 0,5 s później, oktawę wyżej"
      }
    },
    "edges": {
      "p-f": "kopia"
    },
    "groups": {
      "g1": "linia: jeden cykl = 2 s",
      "g2": "kopia: 0,25 s później"
    },
    "steps": [
      {
        "title": "Linia, która potrzebuje odpowiedzi",
        "text": [
          "Linia Mary to cztery nuty, c3 eb3 g3 bb3, jedna co 0,5 s. Jest poprawna i trochę goła.",
          "Mara chce <b>echa</b>: każdej nucie chwilę później odpowiada druga nuta. Wpisanie drugiego patternu ręcznie by zadziałało, ale jest krótszy sposób."
        ],
        "metrics": [
          {
            "label": "Nut na cykl",
            "value": "4"
          },
          {
            "label": "Jedna co",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "off: kopia przesunięta na później",
        "text": [
          "<b>off</b> kopiuje pattern, przesuwa kopię na później w czasie i gra ją na oryginale.",
          "Pierwszy argument mówi, jak późno, w cyklach. 1/8 cyklu 2 s to 0,25 s, więc kopia c3 zaczyna się w 0,25 s, kopia eb3 w 0,75 s i tak dalej."
        ],
        "metrics": [
          {
            "label": "Przesunięcie",
            "value": "1/8 cyklu"
          },
          {
            "label": "W sekundach",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": "x => … mówi, co zrobić z kopią",
        "text": [
          "Drugi argument to mała funkcja. <code>x =&gt; x.add(7)</code> czyta się tak: nazwij kopię x i oddaj x z dodanym 7. Ta krótka forma to <b>funkcja strzałkowa</b>.",
          "Dodanie 7 do nuty przesuwa ją o 7 półtonów w górę. Kopia staje się g3 bb3 d4 f4."
        ],
        "subs": {
          "fn": ".off(1/8, x => x.add(7))"
        },
        "metrics": [
          {
            "label": "c3 + 7",
            "value": "g3"
          },
          {
            "label": "eb3 + 7",
            "value": "bb3"
          },
          {
            "label": "g3 + 7",
            "value": "d4"
          },
          {
            "label": "bb3 + 7",
            "value": "f4"
          }
        ],
        "flows": [
          "+7"
        ]
      },
      {
        "title": "Linia i kopia grają razem",
        "text": [
          "Głośniki dostają obie warstwy. Kopia trafia dokładnie między nuty linii, więc nowa nuta zaczyna się co 0,25 s: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Dwie linie, które tak wchodzą sobie w luki, <b>zazębiają się</b>. Mara wpisała cztery nuty, a słyszy osiem."
        ],
        "takeaway": "off = pattern plus kopia, która jest spóźniona i zmieniona.",
        "metrics": [
          {
            "label": "Wpisane nuty",
            "value": "4"
          },
          {
            "label": "Słyszane nuty na cykl",
            "value": "8"
          }
        ],
        "flows": [
          "linia",
          "kopia"
        ]
      },
      {
        "title": "Dwie gałki: jak późno i jaka zmiana",
        "text": [
          "Oba argumenty możesz zmieniać. <code>.off(1/4, x =&gt; x.add(12))</code> odpowiada 0,5 s później i oktawę wyżej.",
          "Funkcja może zrobić wszystko, co może zrobić pattern. Dlatego off to ogólne <b>narzędzie do warstw</b>: jedna linijka kodu, dwa głosy."
        ],
        "takeaway": "off(czas, x =&gt; …): czas to opóźnienie w cyklach, funkcja to zmiana kopii."
      }
    ],
    "quiz": [
      {
        "q": "Mara gra note(\"c3 g3\".off(1/4, x => x.add(12))). Kiedy zaczyna się kopia pierwszej nuty i jaka to nuta?",
        "options": [
          "W 0,5 s, c4",
          "W 0,25 s, c4",
          "W 0,5 s, g3",
          "W 0 s, c4"
        ],
        "why": "Pierwszy argument to opóźnienie w cyklach: 1/4 z 2 s to 0,5 s. Funkcja dodaje 12 półtonów, czyli oktawę: c3 staje się c4."
      },
      {
        "q": "Czym jest x w .off(1/8, x => x.add(7))?",
        "options": [
          "Kopią patternu, którą off zaraz przesunie",
          "Liczbą 7",
          "Opóźnieniem, 1/8 cyklu",
          "Głośnikami"
        ],
        "why": "off podaje kopię patternu twojej funkcji. x to tylko nazwa, którą dajesz tej kopii. To, co funkcja zwraca, jest grane z opóźnieniem."
      }
    ]
  }
});
