// Polski: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Pattern odpowiada na pytania o czas",
    "summary": "Mara wyobraża sobie swój pattern jako taśmę z głowicą. To coś innego: reguła, która umie powiedzieć, co dzieje się w dowolnym odcinku czasu, i nie pamięta, gdzie była.",
    "nodes": {
      "sched": {
        "label": "Scheduler",
        "sub": "zadaje pytania"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 [eb3 g3]\""
      },
      "h0": {
        "label": "c3",
        "sub": "0 → 1/2"
      },
      "h1": {
        "label": "eb3",
        "sub": "1/2 → 3/4"
      },
      "h2": {
        "label": "g3",
        "sub": "3/4 → 1"
      },
      "rule": {
        "label": "Bez głowicy, bez pamięci",
        "sub": "to samo pytanie zawsze dostaje tę samą odpowiedź"
      }
    },
    "edges": {
      "q": "odcinek czasu"
    },
    "groups": {
      "g1": "odpowiedź"
    },
    "steps": [
      {
        "title": "To nie taśma",
        "text": [
          "Łatwo wyobrazić sobie pattern Mary jako taśmę: listę nut z głowicą, która się po niej przesuwa i pamięta, gdzie jest.",
          "Strudel działa inaczej. Pattern to <b>funkcja czasu</b>: dajesz mu odcinek czasu, a on mówi, co się w tym odcinku dzieje. Ktoś musi pytać i to jest zadanie schedulera."
        ]
      },
      {
        "title": "Pytanie: co się dzieje od cyklu 0 do 1?",
        "text": [
          "Zapytaj pattern o pierwszy cykl. Odpowiada trzema zdarzeniami. Strudel nazywa zdarzenie <b>hap</b>.",
          "c3 wypełnia pierwszą połowę cyklu. Nawiasy ściskają eb3 i g3 do drugiej połowy, po ćwierci na każdą. W sekundach: c3 trwa 1 s, dwie pozostałe po 0,5 s."
        ],
        "labels": {
          "q": "cykl 0 do 1?"
        },
        "metrics": [
          {
            "label": "Pytanie",
            "value": "cykl 0 do 1"
          },
          {
            "label": "Hapy w odpowiedzi",
            "value": "3"
          }
        ],
        "flows": [
          null,
          "3 hapy"
        ]
      },
      {
        "title": "Hap to wartość z początkiem i końcem",
        "text": [
          "Każdy hap niesie trzy rzeczy: co zagrać, kiedy się zaczyna i kiedy się kończy. Początek i koniec razem to jego <b>odcinek czasu</b>, mierzony w cyklach.",
          "Nic w hapie nie mówi „zagraj mnie po poprzednim”. Każdy hap zna własne miejsce w czasie."
        ],
        "metrics": [
          {
            "label": "c3",
            "value": "od 0 s do 1 s"
          },
          {
            "label": "eb3",
            "value": "od 1 s do 1,5 s"
          },
          {
            "label": "g3",
            "value": "od 1,5 s do 2 s"
          }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Mniejsze pytanie dostaje mniejszą odpowiedź",
        "text": [
          "Zapytaj tylko o drugą połowę cyklu, od 1/2 do 1. W odpowiedzi są eb3 i g3. c3 nie ma w tym odcinku, więc zostaje pominięte.",
          "Pytanie patternu o odcinek czasu nazywa się <b>zapytaniem</b> (query). Odcinek może być całym cyklem, jego połową albo kilkoma milisekundami."
        ],
        "labels": {
          "q": "cykl 1/2 do 1?"
        },
        "metrics": [
          {
            "label": "Pytanie",
            "value": "cykl 1/2 do 1"
          },
          {
            "label": "Hapy w odpowiedzi",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "2 hapy"
        ]
      },
      {
        "title": "Cykl 7 jest tak samo łatwy jak cykl 0",
        "text": [
          "Teraz zapytaj o cykl od 7 do 8, czyli 14 sekund od początku muzyki. Pattern odpowiada od razu: c3 od 7 do 7 1/2, eb3 do 7 3/4, g3 do 8.",
          "Nie zagrał najpierw cykli od 0 do 6. Wylicza odpowiedź z liczb w pytaniu, jak wzór. Jest <b>bezstanowy</b>: nie trzyma żadnej pozycji."
        ],
        "takeaway": "Pattern nie przechowuje pozycji. O dowolny odcinek czasu można zapytać w dowolnej chwili.",
        "subs": {
          "h0": "7 → 7 1/2",
          "h1": "7 1/2 → 7 3/4",
          "h2": "7 3/4 → 8"
        },
        "labels": {
          "q": "cykl 7 do 8?"
        },
        "metrics": [
          {
            "label": "Pytanie",
            "value": "cykl 7 do 8"
          },
          {
            "label": "Cykle zagrane wcześniej",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "3 hapy"
        ]
      },
      {
        "title": "To samo pytanie, ta sama odpowiedź",
        "text": [
          "Skoro pattern niczego nie pamięta, dwa pytania o ten sam odcinek dają dwa razy te same hapy. Programiści nazywają coś takiego <b>czystą funkcją</b>.",
          "Jeden skutek już znasz: przypadek, który się powtarza, cykl po cyklu. Następna lekcja pokazuje największy: zmianę kodu, gdy muzyka gra."
        ],
        "takeaway": "Pattern = funkcja z odcinka czasu w hapy, które w nim są.",
        "labels": {
          "q": "dowolny odcinek czasu"
        }
      }
    ],
    "quiz": [
      {
        "q": "Pattern \"bd sd\" dostaje pytanie, co się dzieje od cyklu 99 do 100. Co musi się stać najpierw?",
        "options": [
          "Nic: wylicza odpowiedź bezpośrednio (bd od 99 do 99 1/2, sd od 99 1/2 do 100)",
          "Musi przegrać cykle od 0 do 98, żeby dojść do tej pozycji",
          "Musi poszukać pozycji 99 w zapisanej liście nut",
          "Musi poczekać, aż zegar dojdzie do cyklu 99"
        ],
        "why": "Pattern to funkcja czasu i nie trzyma żadnej pozycji. O każdy odcinek czasu można zapytać bezpośrednio, a odpowiedź jest wyliczana z samego odcinka."
      },
      {
        "q": "Pattern \"c3 eb3 g3 bb3\" dostaje pytanie o odcinek od 1/2 do 1 pierwszego cyklu. Które hapy są w odpowiedzi?",
        "options": [
          "g3 i bb3",
          "c3 i eb3",
          "Wszystkie cztery nuty",
          "Tylko bb3"
        ],
        "why": "Cztery nuty dzielą cykl, po ćwierci na każdą. Zapytanie zwraca hapy z odcinka, o który pytasz: g3 (od 1/2 do 3/4) i bb3 (od 3/4 do 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Czemu możesz zmieniać kod w środku utworu",
    "summary": "Mara otwiera filtr basu, gdy ten gra, a bit ani razu się nie potyka: scheduler pyta bieżący pattern o następne 50 ms, raz za razem, a następne pytanie po prostu trafia do nowego patternu.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "zmienia na żywo"
      },
      "editor": {
        "label": "Edytor kodu",
        "sub": "strudel.cc",
        "tag": "REPL"
      },
      "patA": {
        "label": "Pattern A",
        "sub": "bas z .lpf(800)"
      },
      "patB": {
        "label": "Pattern B",
        "sub": "bas z .lpf(2000)"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "pyta co 50 ms"
      },
      "out": {
        "label": "Głośniki",
        "sub": "linia basu",
        "tag": "audio"
      }
    },
    "edges": {
      "m-e": "pisze",
      "e-a": "Ctrl+Enter",
      "qa": "następne 50 ms?",
      "ha": "hapy",
      "s-o": "0,1 s naprzód",
      "e-b": "Ctrl+Enter",
      "qb": "następne 50 ms?",
      "hb": "hapy"
    },
    "steps": [
      {
        "title": "Zagadka",
        "text": [
          "Bas Mary gra. Mara zmienia <code>.lpf(800)</code> na <code>.lpf(2000)</code>, naciska Ctrl+Enter i dźwięk się otwiera. Bit się nie potyka, nie startuje od nowa i niczego nie gubi.",
          "Odtwarzacz muzyki musiałby zatrzymać stary plik i wczytać nowy. Strudel robi <b>płynną aktualizację</b>. Powód jest w poprzedniej lekcji: pattern nie trzyma żadnej pozycji."
        ]
      },
      {
        "title": "Scheduler pyta co 50 ms",
        "text": [
          "Pattern sam nie robi żadnego dźwięku. Część Strudel, nazywana <b>schedulerem</b>, prowadzi zegar i co 50 milisekund zadaje bieżącemu patternowi jedno pytanie: co się dzieje w następnym małym kawałku czasu?",
          "To 20 pytań na sekundę i 40 na każdy cykl 2 s. Każda odpowiedź to garść hapów, często żaden."
        ],
        "metrics": [
          {
            "label": "Pytanie co",
            "value": "50 ms"
          },
          {
            "label": "Na sekundę",
            "value": "20"
          },
          {
            "label": "Na cykl",
            "value": "40"
          }
        ]
      },
      {
        "title": "Hapy są rezerwowane 0,1 s naprzód",
        "text": [
          "Scheduler podaje każdy hap silnikowi audio z dokładnym czasem startu, około 0,1 s w przyszłości. Ten zapas to <b>lookahead</b>.",
          "Daje przeglądarce czas na przygotowanie dźwięku, więc każda nuta zaczyna się dokładnie na czas, nawet gdy komputer jest zajęty."
        ],
        "metrics": [
          {
            "label": "Lookahead",
            "value": "0,1 s"
          }
        ]
      },
      {
        "title": "Ctrl+Enter buduje drugi pattern",
        "text": [
          "Teraz Mara naciska Ctrl+Enter. Strudel czyta kod jeszcze raz i buduje nowy pattern, B, z filtrem na 2000 Hz.",
          "Nic się nie zatrzymuje. Przez tę chwilę istnieją oba patterny, a schedulerowi zostaje jedno małe zadanie: <b>podmiana</b>. Zapisuje sobie, że bieżącym patternem jest teraz B."
        ],
        "labels": {
          "m-e": ".lpf(2000)"
        },
        "metrics": [
          {
            "label": "Pattern A",
            "value": "nadal odpowiada"
          },
          {
            "label": "Pattern B",
            "value": "gotowy"
          }
        ]
      },
      {
        "title": "Następne pytanie trafia do B",
        "text": [
          "Najwyżej 50 ms później scheduler pyta znowu i to pytanie trafia do patternu B. Zegar się nie zatrzymał, więc pytanie dotyczy tego samego momentu utworu, którego dotyczyłoby dla A.",
          "B nie ma pozycji do nadrobienia. Odpowiada wprost dla tego <b>momentu w cyklu</b>, a bas gra dalej, jaśniej."
        ],
        "takeaway": "Ten sam zegar, nowy pattern. Nic nie startuje od nowa.",
        "subs": {
          "out": "jaśniejszy bas"
        },
        "labels": {
          "hb": "hapy, lpf 2000"
        },
        "metrics": [
          {
            "label": "Zegar",
            "value": "ani razu nie stanął"
          }
        ]
      },
      {
        "title": "Słychać w ciągu około 0,15 s",
        "text": [
          "Zsumuj to: najwyżej 50 ms do następnego pytania plus 0,1 s lookaheadu. Zmiana dociera do głośników w ciągu około 0,15 s.",
          "To opóźnienie to <b>latencja</b> instrumentu. To mniej niż jedna trzecia jednego uderzenia 0,5 s, na tyle krótko, żeby grać ze słuchu."
        ],
        "takeaway": "Scheduler pyta ten pattern, który jest bieżący. Dlatego możesz zmieniać kod w środku utworu.",
        "metrics": [
          {
            "label": "Czekanie na pytanie",
            "value": "≤ 50 ms"
          },
          {
            "label": "Lookahead",
            "value": "+ 100 ms"
          },
          {
            "label": "Słychać w ciągu",
            "value": "≈ 0,15 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara naciska Ctrl+Enter w środku cyklu 12 z nowym patternem perkusji. Gdzie zaczyna nowy pattern?",
        "options": [
          "W środku cyklu 12, dokładnie tam, gdzie utwór jest teraz",
          "Na początku własnego cyklu 0",
          "Na początku cyklu 13, gdy stary pattern skończy",
          "Tam, gdzie była zapisana głowica starego patternu"
        ],
        "why": "Zegar chodzi dalej, a następne pytanie, o bieżący kawałek czasu, trafia do nowego patternu. Pattern nie ma własnej pozycji, więc odpowiada dla tego momentu."
      },
      {
        "q": "Wyobraź sobie scheduler, który pyta tylko co 500 ms, z tym samym lookaheadem 0,1 s. Ile najdłużej czeka się, zanim zmianę słychać?",
        "options": [
          "Około 0,6 s",
          "Około 0,15 s",
          "Około 0,1 s",
          "Około 0,5 s"
        ],
        "why": "W najgorszym razie zmiana przychodzi tuż po pytaniu: pełny odstęp czekania (500 ms) plus lookahead (100 ms). Strudel pyta co 50 ms, żeby utrzymać to na 0,15 s."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Każde doczepione wywołanie dodaje pole do zdarzenia",
    "summary": "Mara zagląda do jednego hapu swojej linii basu i znajduje małą listę z etykietami: każde wywołanie w łańcuchu zapisało jeden wpis, a silnik audio czyta je wszystkie.",
    "nodes": {
      "cNote": {
        "label": "note",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "kontrolka"
      },
      "cS": {
        "label": "s",
        "sub": ".s(\"sawtooth\")",
        "tag": "kontrolka"
      },
      "cLpf": {
        "label": "lpf",
        "sub": ".lpf(800)",
        "tag": "kontrolka"
      },
      "fNote": {
        "label": "note: c2"
      },
      "fS": {
        "label": "s: sawtooth"
      },
      "fLpf": {
        "label": "cutoff: 800"
      },
      "eng": {
        "label": "Silnik audio",
        "sub": "czyta każde pole",
        "tag": "audio"
      },
      "a0": {
        "label": "bd",
        "sub": "0 s"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "bd",
        "sub": "1 s"
      },
      "a3": {
        "label": "bd",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "n: 0",
        "sub": "pierwsza połowa cyklu"
      },
      "b1": {
        "label": "n: 1",
        "sub": "druga połowa cyklu"
      },
      "c0": {
        "label": "s: bd, n: 0"
      },
      "c1": {
        "label": "s: bd, n: 0"
      },
      "c2": {
        "label": "s: bd, n: 1"
      },
      "c3": {
        "label": "s: bd, n: 1"
      }
    },
    "edges": {
      "n-f": "zapisuje",
      "s-f": "dodaje",
      "l-f": "dodaje",
      "f-e": "jeden obiekt"
    },
    "groups": {
      "g1": "pierwszy hap: od 0 s do 0,5 s"
    },
    "steps": [
      {
        "title": "Co jest w środku hapu?",
        "text": [
          "Pattern odpowiada hapami, a każdy hap ma odcinek czasu i <b>wartość</b>. Mara patrzy na wartość pierwszego hapu swojej linii basu.",
          "Po samym <code>note(\"c2 c3 eb2 g2\")</code> cykl ma 4 hapy po 0,5 s. Wartość pierwszego to lista z jednym wpisem z etykietą: note to c2."
        ],
        "metrics": [
          {
            "label": "Hapów na cykl",
            "value": "4"
          },
          {
            "label": "Pól w każdym",
            "value": "1"
          }
        ]
      },
      {
        "title": ".s(\"sawtooth\") dodaje drugie pole",
        "text": [
          "Następne wywołanie w łańcuchu nie zmienia ani czasu, ani nut. Dodaje jeszcze jeden wpis do każdego hapu: s to sawtooth.",
          "Funkcje takie jak note, s i lpf nazywają się <b>kontrolkami</b>. Każda kontrolka zapisuje jedno nazwane pole w wartości hapu."
        ],
        "metrics": [
          {
            "label": "Hapów na cykl",
            "value": "4"
          },
          {
            "label": "Pól w każdym",
            "value": "2"
          }
        ]
      },
      {
        "title": ".lpf(800) dodaje trzecie",
        "text": [
          "Wywołanie filtra robi to samo. Jeden szczegół: lpf zapisuje swoją liczbę pod nazwą pola <b>cutoff</b>, czyli częstotliwością odcięcia filtra.",
          "Pierwszy hap ma teraz trzy wpisy. Trzy pozostałe hapy wyglądają tak samo, z c3, eb2 i g2 jako nutą."
        ],
        "metrics": [
          {
            "label": "Hapów na cykl",
            "value": "4"
          },
          {
            "label": "Pól w każdym",
            "value": "3"
          }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "Silnik audio czyta pola",
        "text": [
          "Gdy przychodzi czas hapu, scheduler podaje ten obiekt <b>silnikowi audio</b>. Ten czyta s, żeby wybrać dźwięk, note dla wysokości, cutoff dla filtra.",
          "Silnik szuka pól po nazwie. Dlatego kolejność wywołań efektów w twoim kodzie nie ma znaczenia: wynik to ten sam obiekt."
        ],
        "takeaway": "Łańcuch kontrolek buduje jeden obiekt na hap. Czyta go silnik audio."
      },
      {
        "title": "Pierwszy pattern ustala rytm",
        "text": [
          "A jeśli dwie kontrolki mają różne rytmy? W <code>s(\"bd*4\").n(\"0 1\")</code> pierwsza ma 4 zdarzenia, druga 2.",
          "<b>Struktura</b>, czyli to, kiedy coś się dzieje, pochodzi z pierwszego patternu. Późniejszy tylko dodaje swoją wartość do każdego uderzenia, które w nim wypada: 4 uderzenia, z n 0, 0, 1, 1."
        ],
        "takeaway": "Rytm z pierwszego patternu, dodatkowe pola z reszty.",
        "metrics": [
          {
            "label": "s(\"bd*4\")",
            "value": "4 zdarzenia"
          },
          {
            "label": "n(\"0 1\")",
            "value": "2 zdarzenia"
          },
          {
            "label": "Wynik",
            "value": "4 uderzenia"
          }
        ],
        "flows": [
          "n: 0",
          null,
          "n: 1",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara gra s(\"hh*4\").gain(\"1 0.5\"). Co słyszy w jednym cyklu?",
        "options": [
          "4 hi-haty: dwa z gain 1, potem dwa z gain 0.5",
          "2 hi-haty: jeden z gain 1, jeden z gain 0.5",
          "4 hi-haty, na zmianę gain 1 i 0.5",
          "6 hi-hatów: 4 z s i 2 z gain"
        ],
        "why": "Rytm pochodzi z pierwszego patternu: 4 hi-haty. gain tylko dodaje każdemu pole. Hi-haty z pierwszej połowy cyklu dostają 1, te z drugiej połowy dostają 0.5."
      },
      {
        "q": "Jaka jest wartość hapu, który daje s(\"bd\").room(0.5)?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Dwa hapy: { s: 'bd' } i { room: 0.5 }",
          "Plik audio z już wmiksowanym reverbem",
          "Tylko { s: 'bd' }: efekty nie są zapisywane w hapie"
        ],
        "why": "Każda kontrolka w łańcuchu dodaje jedno nazwane pole do tego samego obiektu. Dźwięk powstaje później, gdy silnik audio czyta ten obiekt."
      }
    ]
  }
});
