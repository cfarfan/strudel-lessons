// Polski: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Zobacz to, co słyszysz",
    "summary": "Trzy patterny grają naraz i jeden z nich brzmi ostro. Mara używa podświetlania, pianorolla, scope'a i kolorów, żeby zobaczyć, która linijka robi który dźwięk.",
    "nodes": {
      "drums": {
        "label": "Perkusja",
        "sub": "s(\"bd*4, [~ cp]*2\")"
      },
      "bass": {
        "label": "Bas",
        "sub": "note(\"c2 c3 eb2 g2\")"
      },
      "mel": {
        "label": "Melodia",
        "sub": "n(\"0 2 4 7\")"
      },
      "b0": {
        "label": "c2"
      },
      "b1": {
        "label": "c3"
      },
      "b2": {
        "label": "eb2"
      },
      "b3": {
        "label": "g2"
      },
      "m0": {
        "label": "0"
      },
      "m1": {
        "label": "2"
      },
      "m2": {
        "label": "4"
      },
      "m3": {
        "label": "7"
      },
      "scope": {
        "label": "Scope",
        "sub": "kształt fali basu",
        "tag": "rysunek"
      },
      "roll": {
        "label": "Pianoroll",
        "sub": "nuty melodii",
        "tag": "rysunek"
      },
      "out": {
        "label": "Głośniki",
        "sub": "miks",
        "tag": "audio"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Trzy linijki, jeden zmiksowany dźwięk",
        "text": [
          "U Mary grają perkusja, bas i melodia. Coś w miksie brzmi ostro, a głośniki dają jej wszystkie trzy patterny jako jeden dźwięk.",
          "Na scenie ma sekundy, żeby znaleźć winną linijkę. Strudel pomaga <b>wizualną informacją zwrotną</b>: sposobami, żeby zobaczyć na ekranie, co każdy pattern robi w tej chwili."
        ],
        "metrics": [
          {
            "label": "Grające patterny",
            "value": "3"
          },
          {
            "label": "Ten ostry",
            "value": "?"
          }
        ],
        "flows": [
          "perkusja",
          "bas",
          "melodia"
        ]
      },
      {
        "title": "Edytor podświetla to, co brzmi",
        "text": [
          "Pierwsze narzędzie jest zawsze włączone. Gdy pattern gra, edytor obrysowuje ten kawałek każdego napisu w cudzysłowie, który brzmi w tej chwili. To <b>podświetlanie</b>.",
          "Pół sekundy od początku cyklu obrys jest na <code>c3</code> w basie i na <code>2</code> w melodii. Skacze dalej równo z muzyką."
        ],
        "metrics": [
          {
            "label": "Czas w cyklu",
            "value": "0,5 s"
          },
          {
            "label": "Bas gra",
            "value": "c3"
          },
          {
            "label": "Melodia gra",
            "value": "2 = eb"
          }
        ]
      },
      {
        "title": "._pianoroll() rysuje nuty",
        "text": [
          "Mara dodaje do melodii <code>._pianoroll()</code>. Tuż pod tym patternem w kodzie pojawia się mały rysunek: czas biegnie od lewej do prawej, wyższe nuty są wyżej. Ten obrazek to <b>pianoroll</b>.",
          "Podkreślnik znaczy „narysuj to tutaj, w kodzie”. Bez niego <code>.pianoroll()</code> rysuje na tle strony."
        ]
      },
      {
        "title": "._scope() rysuje falę dźwięku",
        "text": [
          "Do basu dodaje <code>._scope()</code>. <b>Scope</b> pokazuje kształt fali tego jednego patternu: prawdziwy kształt dźwięku, który idzie do głośników.",
          "Bas sawtooth rysuje rząd ostrych zębów. Pianoroll mówi, które nuty grają. Scope mówi, jak brzmią."
        ]
      },
      {
        "title": ".color() odróżnia patterny",
        "text": [
          "Przy trzech patternach obrysy i rysunki wyglądają podobnie. <code>.color(\"cyan\")</code> na basie i <code>.color(\"magenta\")</code> na melodii dają każdemu patternowi własny <b>kolor</b> podświetleń i rysunku.",
          "Napisz <code>.color()</code> przed wywołaniem rysunku, żeby rysunek go przejął."
        ],
        "subs": {
          "scope": "bas: cyan",
          "roll": "melodia: magenta"
        },
        "metrics": [
          {
            "label": "Bas",
            "value": "cyan"
          },
          {
            "label": "Melodia",
            "value": "magenta"
          }
        ]
      },
      {
        "title": "Znalezione: bas",
        "text": [
          "Teraz Mara nasłuchuje ostrego dźwięku i patrzy. Pianoroll melodii nie pokazuje nic niezwykłego. Scope basu pokazuje wysokie, ostre zęby przy każdej nucie. Melodia i perkusja są niewinne.",
          "W tej jednej linijce obniża liczbę w <code>.lpf(3000)</code> do 800 i naciska Ctrl+Enter. Wykonawcy nazywają to <b>czytaniem ekranu</b>."
        ],
        "takeaway": "Podświetlenia pokazują kiedy, pianoroll pokazuje które nuty, scope pokazuje dźwięk, kolory pokazują czyj.",
        "subs": {
          "bass": "za jasny",
          "out": "naprawione"
        },
        "metrics": [
          {
            "label": "Ten ostry",
            "value": "bas"
          },
          {
            "label": "Naprawa",
            "value": "1 zmiana"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara chce zobaczyć nuty tylko swojego patternu basu, narysowane tuż pod tym patternem w kodzie. Co do niego dodaje?",
        "options": [
          "._pianoroll()",
          ".pianoroll()",
          "._scope()",
          ".color(\"cyan\")"
        ],
        "why": "Pianoroll rysuje nuty. Wariant z podkreślnikiem rysuje w kodzie, pod patternem, do którego jest doczepiony. Bez podkreślnika rysunek trafia na tło strony."
      },
      {
        "q": "Clap w miksie jest za głośny, a grają cztery patterny. Jak najszybciej znaleźć linijkę, z której pochodzi, bez zmieniania muzyki?",
        "options": [
          "Patrzeć, która część kodu podświetla się za każdym razem, gdy brzmi clap",
          "Nacisnąć Ctrl+. i grać patterny jeden po drugim",
          "Dodać ._scope() do każdego patternu i porównać kształty",
          "Kasować linijki, aż clap zniknie"
        ],
        "why": "Edytor podświetla ten kawałek mini-notacji, który brzmi w tej chwili. Jest zawsze włączony, nie potrzebuje dodatkowego kodu i nie przerywa muzyki."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Set na żywo to małe ruchy, jeden naraz",
    "summary": "Mara gra swój 20-minutowy set trzema linijkami kodu i garścią malutkich zmian: wprowadź partię, otwórz filtr, wycisz partię i zatrzymaj. Jedna zmiana na Ctrl+Enter sprawia, że każdy błąd łatwo cofnąć.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "jedna zmiana"
      },
      "editor": {
        "label": "Edytor kodu",
        "sub": "3 linijki kodu",
        "tag": "REPL"
      },
      "drums": {
        "label": "Perkusja",
        "sub": "_$: wyciszona"
      },
      "bass": {
        "label": "Bas",
        "sub": "_$: wyciszony"
      },
      "mel": {
        "label": "Melodia",
        "sub": "$: pianino, c-moll"
      },
      "out": {
        "label": "Głośniki",
        "sub": "sala",
        "tag": "audio"
      },
      "undo": {
        "label": "Brzmi źle?",
        "sub": "Ctrl+Z, potem Ctrl+Enter: poprzednia wersja wraca"
      },
      "recap": {
        "label": "Umiesz już",
        "sub": "pisać patterny · wybierać dźwięki i nuty · kształtować je efektami · przekształcać je · zmieniać to wszystko na żywo"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Cały set mieści się na jednym ekranie",
        "text": [
          "Dzisiejsze 20 minut to trzy linijki: perkusja, bas i melodia, wszystko w c-moll. Mara nie pisze na scenie nowej muzyki. Steruje tym, co już jest.",
          "Zaczyna z perkusją i basem wyciszonymi przez <code>_$:</code> i tylko z grającą melodią pianina. Jej plan to lista małych zmian, a każda to jeden <b>ruch</b>."
        ],
        "metrics": [
          {
            "label": "Czas setu",
            "value": "0:00"
          },
          {
            "label": "Grające partie",
            "value": "1 z 3"
          }
        ],
        "flows": [
          null,
          "melodia"
        ]
      },
      {
        "title": "Ruch 1: wprowadź perkusję",
        "text": [
          "W 2. minucie kasuje jeden znak, podkreślnik przed linijką perkusji, i naciska Ctrl+Enter.",
          "W ciągu około 0,15 s dołączają stopa, clap i hi-hat, równo z melodią. Zmiana <code>_$:</code> na <code>$:</code> to <b>odciszenie</b>: najmniejszy ruch, jaki istnieje."
        ],
        "subs": {
          "drums": "$: zestaw TR-909"
        },
        "metrics": [
          {
            "label": "Czas setu",
            "value": "2:00"
          },
          {
            "label": "Grające partie",
            "value": "2 z 3"
          }
        ],
        "flows": [
          "skasuj _",
          null,
          "perkusja"
        ]
      },
      {
        "title": "Ruch 2: dodaj bas",
        "text": [
          "W 5. minucie robi to samo w drugiej linijce. Bas sawtooth wchodzi pod filtrem low-pass na 800 Hz, więc brzmi ciemno i okrągło.",
          "Teraz grają wszystkie trzy partie. Jedna partia na drugiej to <b>warstwa</b>, a dodawanie ich po jednej to sposób, w jaki set rośnie."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 800"
        },
        "metrics": [
          {
            "label": "Czas setu",
            "value": "5:00"
          },
          {
            "label": "Grające partie",
            "value": "3 z 3"
          }
        ],
        "flows": [
          "skasuj _",
          null,
          "bas"
        ]
      },
      {
        "title": "Ruch 3: otwórz filtr",
        "text": [
          "W 9. minucie sala potrzebuje więcej energii. Mara zmienia jedną liczbę: <code>.lpf(800)</code> staje się <code>.lpf(2000)</code>.",
          "Żadnej nowej partii, żadnych nowych nut. Bas po prostu robi się jaśniejszy i wszyscy czują, że utwór się unosi. Zmiana jednej wartości w grającym patternie to <b>tweak</b>."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 2000"
        },
        "metrics": [
          {
            "label": "Czas setu",
            "value": "9:00"
          },
          {
            "label": "Filtr basu",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "800 → 2000",
          null,
          "jaśniej"
        ]
      },
      {
        "title": "Ruch 4: wycisz partię",
        "text": [
          "W 13. minucie wpisuje podkreślnik z powrotem przed perkusją. Bit wypada, a bas i melodia płyną same.",
          "Ten cichy fragment to <b>breakdown</b>. Zabranie partii to ruch tak samo mocny jak dodanie, a linijka zostaje w edytorze, gotowa do powrotu."
        ],
        "subs": {
          "drums": "_$: wyciszona"
        },
        "metrics": [
          {
            "label": "Czas setu",
            "value": "13:00"
          },
          {
            "label": "Grające partie",
            "value": "2 z 3"
          }
        ],
        "flows": [
          "wpisz _",
          null,
          null,
          null
        ]
      },
      {
        "title": "Ruch 5: jedna zmiana na Ctrl+Enter",
        "text": [
          "W 16. minucie próbuje <code>C4:major</code> na melodii. Od razu zgrzyta: melodia ma teraz e, a linia basu ma eb.",
          "To była jej jedyna zmiana, więc naprawa jest oczywista: Ctrl+Z, Ctrl+Enter i stara wersja wraca. Ten nawyk to jej <b>siatka bezpieczeństwa</b>."
        ],
        "takeaway": "Jedna zmiana, Ctrl+Enter, słuchaj. Wtedy błąd jest zawsze o jedno Ctrl+Z stąd.",
        "subs": {
          "mel": "C4:major? cofnij"
        },
        "metrics": [
          {
            "label": "Czas setu",
            "value": "16:00"
          },
          {
            "label": "Zmiany do cofnięcia",
            "value": "1"
          }
        ],
        "flows": [
          "Ctrl+Z",
          "Ctrl+Enter"
        ]
      },
      {
        "title": "Ctrl+. i to jest cały set",
        "text": [
          "W 20. minucie naciska Ctrl+. i w sali robi się cicho. Trzy linijki, pięć ruchów, dwadzieścia minut.",
          "Znasz wszystko, czego użyła: patterny i cykle, sample, nuty, synthy, efekty, funkcje patternów i scheduler, który pozwala zmieniać to wszystko na żywo. To jest <b>live coding</b>. Otwórz strudel.cc i graj."
        ],
        "takeaway": "Set na żywo to krótki tekst i kilka małych, odwracalnych ruchów.",
        "subs": {
          "mel": "$: pianino, c-moll",
          "out": "cisza"
        },
        "metrics": [
          {
            "label": "Czas setu",
            "value": "20:00"
          },
          {
            "label": "Linijki kodu",
            "value": "3"
          },
          {
            "label": "Ruchy",
            "value": "5"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara zmienia pattern perkusji, nuty basu i skalę melodii, a potem raz naciska Ctrl+Enter. Brzmi źle. Jaki ma problem?",
        "options": [
          "Nie wie, która z trzech zmian to spowodowała",
          "Strudel stosuje tylko pierwszą zmianę z każdego Ctrl+Enter",
          "Trzy zmiany naraz sprawiają, że scheduler gubi czas",
          "Ctrl+Z nie działa już po Ctrl+Enter"
        ],
        "why": "Wszystkie trzy zmiany wchodzą razem, więc przyczyną może być każda. Przy jednej zmianie na Ctrl+Enter podejrzana jest zawsze ostatnia zmiana i naprawia ją jedno cofnięcie."
      },
      {
        "q": "Chce, żeby bas milczał przez następne 8 sekund, a potem wrócił dokładnie taki, jaki był. Jaki jest najmniejszy ruch?",
        "options": [
          "Wpisać _ przed jego $: i nacisnąć Ctrl+Enter, a później skasować _",
          "Skasować linijkę basu i wpisać ją później od nowa",
          "Nacisnąć Ctrl+., a potem Ctrl+Enter",
          "Zmieniać jego nuty na pauzy, jedną po drugiej"
        ],
        "why": "_$: wycisza jeden pattern i zostawia jego kod na miejscu. Usunięcie podkreślnika przywraca go bez zmian. Ctrl+. zatrzymałoby wszystkie partie."
      }
    ]
  }
});
