// Polski: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Losowo, ale za każdym razem tak samo",
    "summary": "Mara pozwala przypadkowi wyrzucać i zmieniać niektóre hi-haty i dowiaduje się, czemu „losowy” wynik jest identyczny za każdym razem, gdy zaczyna set.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*8\")"
      },
      "dice": {
        "label": "Przypadek",
        "sub": "wyrzuć: 50% na uderzenie",
        "tag": "funkcja"
      },
      "cyc": {
        "label": "Zegar",
        "sub": "teraz: cykl 3"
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
        "sub": "gra"
      },
      "r1": {
        "label": "hh",
        "sub": "gra"
      },
      "r2": {
        "label": "hh",
        "sub": "gra"
      },
      "r3": {
        "label": "hh",
        "sub": "wypada"
      },
      "r4": {
        "label": "hh",
        "sub": "gra"
      },
      "r5": {
        "label": "hh",
        "sub": "gra"
      },
      "r6": {
        "label": "hh",
        "sub": "gra"
      },
      "r7": {
        "label": "hh",
        "sub": "wypada"
      }
    },
    "edges": {
      "p-d": "8 uderzeń",
      "d-h": "zostaw lub wyrzuć",
      "c-d": "czas"
    },
    "groups": {
      "g1": "cykl 3 = 2 s",
      "g2": "znowu cykl 3, po zatrzymaniu i nowym starcie"
    },
    "steps": [
      {
        "title": "Osiem hi-hatów, wszystkie takie same",
        "text": [
          "Linijka hi-hatów Mary to <code>s(\"hh*8\")</code>: 8 uderzeń na cykl, jedno co 0,25 s, w każdym cyklu, przez 20 minut. Brzmi to jak maszyna.",
          "Perkusista opuściłby niektóre uderzenia. Mara chce <b>zmienności</b> bez wpisywania każdego cyklu ręcznie. Spójrz na jeden cykl jej setu, cykl 3."
        ],
        "metrics": [
          {
            "label": "Hi-hatów na cykl",
            "value": "8"
          },
          {
            "label": "Jeden co",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Znak zapytania rzuca monetą dla każdego uderzenia",
        "text": [
          "Dodaje jeden znak: <code>s(\"hh*8?\")</code>. <b>?</b> daje każdemu uderzeniu 50% szans na wypadnięcie.",
          "W narysowanym tu cyklu znikają 4 z 8 hi-hatów. Inny cykl traci inne hi-haty, czasem 3, czasem 5. Średnio połowę."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "gra",
          "h1": "wypada",
          "h2": "gra",
          "h3": "wypada",
          "h4": "wypada",
          "h5": "gra",
          "h6": "gra",
          "h7": "wypada"
        },
        "metrics": [
          {
            "label": "Szansa na wypadnięcie",
            "value": "50%"
          },
          {
            "label": "Słychać w tym cyklu",
            "value": "4 z 8"
          }
        ],
        "flows": [
          null,
          "zostają 4"
        ]
      },
      {
        "title": ".degradeBy(0.2): wybierz, ile",
        "text": [
          "Połowa to dużo. Funkcja <b>degradeBy</b> robi to samo z ilością, którą wybierasz: <code>.degradeBy(0.2)</code> wyrzuca 20% uderzeń.",
          "Przy 8 hi-hatach na cykl to 1 lub 2 wyrzucone w większości cykli. W napisie możesz zapisać to samo jako <code>\"hh*8?0.2\"</code>."
        ],
        "subs": {
          "pat": "s(\"hh*8\").degradeBy(0.2)",
          "dice": "wyrzuć: 20% na uderzenie",
          "h1": "gra",
          "h4": "gra"
        },
        "metrics": [
          {
            "label": "Szansa na wypadnięcie",
            "value": "20%"
          },
          {
            "label": "Słychać w tym cyklu",
            "value": "6 z 8"
          }
        ],
        "flows": [
          null,
          "zostaje 6"
        ]
      },
      {
        "title": "Kości czytają zegar",
        "text": [
          "Tu jest niespodzianka. Strudel nie rzuca nowymi kośćmi przy każdym uruchomieniu. Każdy „losowy” wybór wylicza z czasu: który cykl i które miejsce w nim. To <b>powtarzalna losowość</b>.",
          "Zatrzymaj przez Ctrl+. i zacznij od nowa: cykl 3 wyrzuca dokładnie te same hi-haty. To, co Mara ćwiczyła, usłyszy publiczność."
        ],
        "takeaway": "Ten sam kod + ten sam cykl = ten sam „losowy” wynik.",
        "metrics": [
          {
            "label": "Próba, cykl 3",
            "value": "6 z 8"
          },
          {
            "label": "Dziś wieczorem, cykl 3",
            "value": "te same 6"
          }
        ],
        "flows": [
          "cykl 3",
          "te same luki"
        ]
      },
      {
        "title": ".sometimes: zmień uderzenia, zostaw wszystkie",
        "text": [
          "Przypadek może też zmieniać uderzenia i je zostawiać. <code>.sometimes(x =&gt; x.speed(2))</code> stosuje funkcję do mniej więcej połowy uderzeń.",
          "Te hi-haty grają z podwójną prędkością, więc brzmią krócej i wyżej. <b>sometimes</b> jest powtarzalne w ten sam sposób: te same hi-haty zmieniają się za każdym razem, gdy po nowym starcie przychodzi cykl 3."
        ],
        "takeaway": "? i degradeBy wyrzucają uderzenia, sometimes je zmienia. Wszystkie trzy dają ten sam wynik w tym samym cyklu.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "zmień: 50% na uderzenie",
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
          "d-h": "zmień albo nie"
        },
        "metrics": [
          {
            "label": "Słyszane hi-haty",
            "value": "8 z 8"
          },
          {
            "label": "Zmienione w tym cyklu",
            "value": "4"
          }
        ],
        "flows": [
          "cykl 3",
          "zmień 4"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Na próbie s(\"cp*8?\") zostawiło na początku cyklu 10 lukę, która zachwyciła Marę. Dziś wieczorem zaczyna set od początku z tym samym kodem. Co się dzieje w cyklu 10?",
        "options": [
          "Ta sama luka: losowe wybory zależą tylko od czasu",
          "Pewnie coś innego: każde uruchomienie rzuca nowymi kośćmi",
          "Żadnych luk: losowość wyłącza się po pierwszym uruchomieniu",
          "To zależy od tego, jak szybki jest jej laptop"
        ],
        "why": "Strudel wylicza „losowe” wartości z pozycji w czasie. Ten sam kod zapytany o ten sam cykl daje tę samą odpowiedź przy każdym uruchomieniu."
      },
      {
        "q": "Gra s(\"cp*16\").degradeBy(0.25). Ile mniej więcej clapów słyszy na cykl, średnio?",
        "options": [
          "12",
          "4",
          "16",
          "8"
        ],
        "why": "degradeBy(0.25) wyrzuca 25% zdarzeń. Ćwierć z 16 to 4, więc zostaje około 12. Dokładna liczba zmienia się z cyklu na cykl."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Zmień jeden cykl na cztery",
    "summary": "Mara dodaje fill perkusyjny, który przychodzi sam co 8 sekund: lastOf zostawia trzy cykle w spokoju i zmienia czwarty.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Funkcja",
        "sub": ".lastOf(4, x => x.fast(2))",
        "tag": "funkcja"
      },
      "k0": {
        "label": "1. cykl",
        "sub": "4 uderzenia"
      },
      "k1": {
        "label": "2. cykl",
        "sub": "4 uderzenia"
      },
      "k2": {
        "label": "3. cykl",
        "sub": "4 uderzenia"
      },
      "k3": {
        "label": "4. cykl",
        "sub": "4 uderzenia"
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
        "label": "Licz cykle, zmień jeden",
        "sub": ".lastOf(8, x => x.rev()): co 8. cykl od tyłu, raz na 16 s"
      }
    },
    "edges": {
      "p-f": "każdy cykl",
      "f-l": "tylko 4.",
      "f-f": "tylko 1."
    },
    "groups": {
      "g1": "4 cykle = 8 s",
      "g2": "wewnątrz 4. cyklu: 2 s"
    },
    "steps": [
      {
        "title": "Cztery cykle, wszystkie jednakowe",
        "text": [
          "Pętla perkusji Mary gra te same 4 uderzenia w każdym cyklu: 16 uderzeń w 8 sekund, bez żadnego punktu orientacyjnego.",
          "Perkusiści zaznaczają koniec grupy taktów <b>fillem</b>: krótką, gęstszą wariacją, która mówi „teraz zaczyna się coś nowego”. Mara chce takiego bez dotykania klawiatury za każdym razem."
        ],
        "metrics": [
          {
            "label": "4 cykle",
            "value": "8 s"
          },
          {
            "label": "Uderzenia",
            "value": "16"
          }
        ]
      },
      {
        "title": "lastOf(4, …) wybiera czwarty",
        "text": [
          "<b>lastOf</b> bierze liczbę i funkcję. Liczy cykle w grupach po 4 i stosuje funkcję tylko do ostatniego w każdej grupie.",
          "Cykle od 1 do 3 przechodzą nietknięte. Czwarty przechodzi przez <code>x =&gt; x.fast(2)</code>, czyli funkcję strzałkową, którą znasz z off."
        ],
        "subs": {
          "k3": "8 uderzeń"
        },
        "metrics": [
          {
            "label": "Nietknięte",
            "value": "3 cykle"
          },
          {
            "label": "Zmieniony",
            "value": "1 cykl"
          }
        ],
        "flows": [
          null,
          "fast(2)"
        ]
      },
      {
        "title": "Fill: 8 uderzeń w 2 sekundy",
        "text": [
          "Wewnątrz 4. cyklu pętla gra w <b>podwójnym tempie</b>: bd hh sd hh dwa razy, 8 uderzeń po 0,25 s.",
          "Potem liczenie zaczyna się od nowa i idą trzy spokojne cykle. Fill wraca co 4 × 2 s = 8 s. Grupa 4 cykli ma teraz 4 + 4 + 4 + 8 = 20 uderzeń."
        ],
        "takeaway": "lastOf(4, f): trzy cykle jak zapisano, czwarty przez f.",
        "metrics": [
          {
            "label": "Fill co",
            "value": "8 s"
          },
          {
            "label": "Uderzeń na 8 s",
            "value": "20"
          }
        ]
      },
      {
        "title": "firstOf(4, …) wybiera pierwszy",
        "text": [
          "<b>firstOf</b> to lustrzane odbicie: ta sama liczba, ta sama funkcja, zastosowana do pierwszego cyklu z każdych 4.",
          "Teraz gęsty cykl otwiera każdą grupę, a po nim idą trzy spokojne. Użyj lastOf, żeby doprowadzić do zmiany, a firstOf, żeby ją ogłosić."
        ],
        "subs": {
          "fn": ".firstOf(4, x => x.fast(2))",
          "k0": "8 uderzeń",
          "k3": "4 uderzenia"
        },
        "metrics": [
          {
            "label": "Zmieniony",
            "value": "1. z 4"
          },
          {
            "label": "Uderzeń na 8 s",
            "value": "20"
          }
        ],
        "flows": [
          "fast(2)"
        ]
      },
      {
        "title": "Dowolna liczba, dowolna funkcja",
        "text": [
          "Oba argumenty są dowolne. <code>.lastOf(8, x =&gt; x.rev())</code> gra co 8. cykl od tyłu, raz na 16 sekund.",
          "Słuchacze czują muzykę w grupach po 4 albo 8 cykli, nazywanych <b>frazami</b>. Jedną linijką pętla Mary sama zaznacza swoje frazy, gdy jej ręce są zajęte czymś innym."
        ],
        "takeaway": "firstOf i lastOf liczą cykle i zmieniają jeden na każde n. Fill, który gra się sam.",
        "subs": {
          "fn": ".lastOf(n, x => …)",
          "k0": "4 uderzenia",
          "k3": "zmieniony"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara pisze s(\"bd sd\").lastOf(8, x => x.fast(2)) w domyślnym tempie (jeden cykl = 2 s). Jak często przychodzi szybki cykl?",
        "options": [
          "Co 16 s",
          "Co 8 s",
          "Co 2 s",
          "Co 4 s"
        ],
        "why": "lastOf(8, …) zmienia jeden cykl na każde 8. Osiem cykli po 2 s to 16 s."
      },
      {
        "q": "Gra s(\"bd sd\").firstOf(3, x => x.fast(2)). Ile uderzeń jest w pierwszych 3 cyklach?",
        "options": [
          "8",
          "6",
          "12",
          "10"
        ],
        "why": "Podwojony jest tylko pierwszy z każdych 3 cykli: 4 uderzenia, potem 2, potem 2. Razem 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Szablon na patternie: struct i mask",
    "summary": "Mara kładzie na swój akord drugi, bardzo prosty pattern, jak szablon: struct daje akordowi rytm, mask włącza i wyłącza całe cykle.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "note(\"[c3,eb3,g3]\")"
      },
      "fn": {
        "label": "Szablon",
        "sub": ".struct(\"x ~ x x\")",
        "tag": "funkcja"
      },
      "out": {
        "label": "Głośniki",
        "sub": "to, co przechodzi",
        "tag": "audio"
      },
      "a": {
        "label": "Akord c-moll: c3 eb3 g3",
        "sub": "trzymany przez całe 2 s"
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
        "label": "akord",
        "sub": "slot 0,5 s"
      },
      "c1": {
        "label": "cisza",
        "sub": "0,5 s"
      },
      "c2": {
        "label": "akord",
        "sub": "slot 0,5 s"
      },
      "c3": {
        "label": "akord",
        "sub": "slot 0,5 s"
      },
      "ma0": {
        "label": "1. cykl",
        "sub": "akord, pauza, akord, akord"
      },
      "ma1": {
        "label": "2. cykl",
        "sub": "akord, pauza, akord, akord"
      },
      "mb0": {
        "label": "1",
        "sub": "przepuść"
      },
      "mb1": {
        "label": "0",
        "sub": "zablokuj"
      },
      "mc0": {
        "label": "3 akordy",
        "sub": "od 0 s do 2 s"
      },
      "mc1": {
        "label": "cisza",
        "sub": "od 2 s do 4 s"
      },
      "rule": {
        "label": "struct: szablon decyduje KIEDY · mask: szablon decyduje CZY",
        "sub": "nuty zawsze pochodzą z patternu pod spodem"
      }
    },
    "edges": {},
    "groups": {
      "g1": "jeden cykl = 2 s",
      "g2": "dwa cykle = 4 s"
    },
    "steps": [
      {
        "title": "Akord bez rytmu",
        "text": [
          "Mara gra akord c-moll: c3, eb3 i g3 razem. Zapisany w ten sposób brzmi raz na cykl i wybrzmiewa przez całe 2 sekundy.",
          "Nuty są dobre, ale nic się nie rusza. Mara chce, żeby ten sam akord uderzał w jakimś <b>rytmie</b>, i nie chce wpisywać trzech nut od nowa przy każdym uderzeniu."
        ],
        "metrics": [
          {
            "label": "Akordów na cykl",
            "value": "1"
          },
          {
            "label": "Długość",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "struct: rytm zapisany przez x i ~",
        "text": [
          "<b>struct</b> bierze drugi pattern, który nie ma żadnych nut, tylko rytm. <code>x</code> znaczy „tu coś się zaczyna”, <code>~</code> znaczy „tu nic”.",
          "<code>.struct(\"x ~ x x\")</code> tnie cykl na 4 sloty po 0,5 s: uderzenie, pauza, uderzenie, uderzenie."
        ],
        "metrics": [
          {
            "label": "Sloty",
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
        "title": "Akord widać przez dziury",
        "text": [
          "Pomyśl o rytmie jak o <b>szablonie</b> położonym na akordzie. Tam, gdzie jest x, akord przechodzi. Tam, gdzie jest ~, nie przechodzi.",
          "Głośniki grają akord w 0 s, 1 s i 1,5 s, za każdym razem w jego własnym slocie 0,5 s. Nuty pochodzą z pierwszego patternu, a czas z szablonu."
        ],
        "takeaway": "struct zostawia nuty i podmienia rytm.",
        "metrics": [
          {
            "label": "Akordów na cykl",
            "value": "3"
          },
          {
            "label": "Jeden slot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "akord",
          null,
          null
        ]
      },
      {
        "title": "mask: szablon na całe cykle",
        "text": [
          "<b>mask</b> używa 1 i 0 w ten sam sposób, ale nie dodaje rytmu. Decyduje tylko, czy to, co już tam jest, może przejść: 1 przepuszcza, 0 blokuje.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> ma jedną wartość na cykl. Akordy grają przez 2 s, potem 2 s ciszy i tak dalej."
        ],
        "subs": {
          "pat": "akord + rytm",
          "fn": ".mask(\"<1 0>\")"
        },
        "metrics": [
          {
            "label": "Cykl 1",
            "value": "3 akordy"
          },
          {
            "label": "Cykl 2",
            "value": "0 akordów"
          }
        ]
      },
      {
        "title": "Dwa szablony, dwa pytania",
        "text": [
          "Obie funkcje kładą prosty pattern włącz/wyłącz na inny pattern. struct odpowiada, <em>kiedy</em> coś się dzieje. mask odpowiada, <em>czy</em> się dzieje.",
          "Dzięki temu <b>rytm i nuty są osobno</b>: Mara może zmienić akord i zostawić rytm albo zmienić rytm i zostawić akord, edytując jeden napis."
        ],
        "takeaway": "struct(\"x ~ x x\") narzuca rytm. mask(\"&lt;1 0&gt;\") przepuszcza go albo ucisza."
      }
    ],
    "quiz": [
      {
        "q": "Mara gra note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Co słyszy w jednym cyklu 2 s?",
        "options": [
          "Trzy nuty basu po 0,5 s, z ciszą od 1 s do 1,5 s",
          "Jedną nutę basu, która trwa 2 s",
          "Cztery nuty basu po 0,5 s",
          "Trzy nuty basu, które dzielą 2 s po równo"
        ],
        "why": "struct narzuca nucie swój rytm. Cztery sloty po 0,5 s: x, x, ~, x. Nuta brzmi w trzech slotach x, a trzeci slot zostaje cichy."
      },
      {
        "q": "Dodaje .mask(\"<1 1 1 0>\") do swojej stopy s(\"bd*4\"). Co się dzieje?",
        "options": [
          "Stopa gra przez 3 cykle (6 s), a potem milczy przez 1 cykl (2 s)",
          "Stopa gra 3 ze swoich 4 uderzeń w każdym cyklu",
          "Stopa dostaje nowy rytm z 3 uderzeń",
          "Stopa gra tylko w co 4. cyklu"
        ],
        "why": "Nawiasy ostre dają jedną wartość na cykl. mask przepuszcza pattern tam, gdzie wartość to 1, i blokuje tam, gdzie to 0. Nigdy nie dodaje ani nie przesuwa uderzeń."
      }
    ]
  }
});
