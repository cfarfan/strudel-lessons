// Polski: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Sygnał to gałka, która kręci się sama",
    "summary": "Osiem hi-hatów Mary uderza z tą samą głośnością. Jedno słowo, saw, kręci za nią gałką głośności: każde uderzenie odczytuje gałkę w chwili, gdy się zaczyna.",
    "nodes": {
      "pat": {
        "label": "Hi-haty",
        "sub": "s(\"hh*8\").gain(.5)",
        "tag": "pattern"
      },
      "sig": {
        "label": "Sygnał",
        "sub": "saw: 0 → 1 co 2 s",
        "tag": "sygnał"
      },
      "out": {
        "label": "Głośniki",
        "sub": "8 równych uderzeń",
        "tag": "audio"
      },
      "h0": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "0 s"
      },
      "h1": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "0,5 s"
      },
      "h3": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "0,75 s"
      },
      "h4": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "1 s"
      },
      "h5": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "1,25 s"
      },
      "h6": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "1,5 s"
      },
      "h7": {
        "label": "hh",
        "sub": "gain 0.5",
        "tag": "1,75 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "jeden cykl = 2 s · każde uderzenie z czasem startu"
    },
    "steps": [
      {
        "title": "Osiem uderzeń, wszystkie takie same",
        "text": [
          "Hi-haty Mary grają 8 razy na cykl, jeden co 0,25 s. Z <code>.gain(.5)</code> każde uderzenie ma tę samą głośność. Brzmi to jak maszyna.",
          "Mara chce, żeby rosły od cichego do głośnego. Wpisanie 8 liczb by zadziałało, ale jest krótszy sposób: <b>ruchoma wartość</b>."
        ],
        "metrics": [
          {
            "label": "Uderzeń na cykl",
            "value": "8"
          },
          {
            "label": "Gain",
            "value": "0.5 za każdym razem"
          }
        ],
        "flows": [
          "hh"
        ]
      },
      {
        "title": "saw: rampa od 0 do 1",
        "text": [
          "Strudel ma gotowe ruchome wartości, nazywane <b>sygnałami</b>. Jeden z nich to <code>saw</code>: równo wspina się od 0 do 1 w ciągu jednego cyklu, spada z powrotem do 0 i wspina się znowu.",
          "Pomyśl o gałce głośności, którą niewidzialna ręka kręci w równym tempie, co 2 s. Nie ma cudzysłowu: to nazwa, nie mini-notacja."
        ],
        "metrics": [
          {
            "label": "W 0 s",
            "value": "0"
          },
          {
            "label": "W 1 s",
            "value": "0.5"
          },
          {
            "label": "Tuż przed 2 s",
            "value": "prawie 1"
          }
        ]
      },
      {
        "title": "Każde uderzenie odczytuje gałkę, gdy się zaczyna",
        "text": [
          "Mara pisze <code>.gain(saw)</code>. Sygnał sam nie robi żadnego dźwięku ani żadnych uderzeń. Każdy hi-hat <b>odczytuje</b> go raz, w chwili, gdy uderzenie się zaczyna.",
          "Pierwsze uderzenie zaczyna się w 0 s i odczytuje 0. Piąte zaczyna się w 1 s, w połowie rampy: 0.5. Ostatnie zaczyna się w 1,75 s: 0.875."
        ],
        "takeaway": "Sygnał nie ma zdarzeń. Każde zdarzenie odczytuje go w swoim czasie startu.",
        "subs": {
          "pat": "s(\"hh*8\").gain(saw)",
          "h0": "0",
          "h1": "0.125",
          "h2": "0.25",
          "h3": "0.375",
          "h4": "0.5",
          "h5": "0.625",
          "h6": "0.75",
          "h7": "0.875"
        },
        "metrics": [
          {
            "label": "Uderzenie 1",
            "value": "0"
          },
          {
            "label": "Uderzenie 5",
            "value": "0.5"
          },
          {
            "label": "Uderzenie 8",
            "value": "0.875"
          }
        ]
      },
      {
        "title": "Od cichego do głośnego, w każdym cyklu",
        "text": [
          "Hi-haty teraz narastają: każde uderzenie jest o 0.125 głośniejsze od poprzedniego, a po 2 s rampa zaczyna się od nowa. Pierwsze uderzenie, z gain 0, jest ciche.",
          "Żadne uderzenie nie dochodzi do 1, bo żadne nie zaczyna się na samym końcu rampy. To narastanie to <b>crescendo</b>, zapisane jednym słowem."
        ],
        "subs": {
          "out": "od cichego do głośnego"
        },
        "metrics": [
          {
            "label": "Krok między uderzeniami",
            "value": "1 / 8 = 0.125"
          },
          {
            "label": "Najgłośniejsze uderzenie",
            "value": "0.875"
          }
        ],
        "flows": [
          "cicho",
          "głośno"
        ]
      },
      {
        "title": "Inne sygnały, inne ruchy",
        "text": [
          "Podmień jedno słowo, a gałka porusza się inaczej. <code>sine</code> płynie w górę i w dół: jego 8 odczytów zaczyna się od 0.5, ma szczyt 1 przy trzecim uderzeniu i dotyka 0 przy siódmym.",
          "<code>tri</code> idzie w górę i w dół po prostych liniach, <code>square</code> skacze między 0 a 1, a <code>perlin</code> błądzi losowo, ale płynnie. Każdy to inny <b>kształt</b> ruchu."
        ],
        "takeaway": "Tam, gdzie wpisujesz liczbę, możesz wpisać sygnał: liczba wtedy zmienia się w czasie.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: góra, dół, góra",
          "out": "łagodna fala",
          "h0": "0.5",
          "h1": "0.85",
          "h2": "1",
          "h3": "0.85",
          "h4": "0.5",
          "h5": "0.15",
          "h6": "0",
          "h7": "0.15"
        },
        "metrics": [
          {
            "label": "sine przy uderzeniu 1",
            "value": "0.5"
          },
          {
            "label": "przy uderzeniu 3",
            "value": "1"
          },
          {
            "label": "przy uderzeniu 7",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jakie wartości gain dostają cztery uderzenia s(\"hh*4\").gain(saw)?",
        "options": [
          "0, 0.25, 0.5, 0.75",
          "0.25, 0.5, 0.75, 1",
          "0, 0.33, 0.67, 1",
          "0.5, 0.5, 0.5, 0.5"
        ],
        "why": "Każde uderzenie odczytuje rampę przy swoim starcie: w 0, 1/4, 2/4 i 3/4 drogi przez cykl. Żadne nie zaczyna się na końcu, więc żadne nie odczytuje 1."
      },
      {
        "q": "sine ma 0.5 na początku cyklu, 1 po ćwierci, 0.5 w połowie i 0 po trzech ćwierciach. W s(\"hh*4\").gain(sine), które uderzenie jest ciche?",
        "options": [
          "Czwarte",
          "Pierwsze",
          "Trzecie",
          "Żadne"
        ],
        "why": "Cztery uderzenia zaczynają się w 0, 1/4, 1/2 i 3/4 cyklu i odczytują 0.5, 1, 0.5 i 0. Gain 0 to cisza, więc czwartego uderzenia nie słychać."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range ustawia, jak daleko, slow, jak długo",
    "summary": "Mara daje sine na filtr basu i nic nie słyszy. Dwie małe funkcje celują sygnałem: range daje mu przydatne liczby, slow rozciąga jedno przejście na 8 sekund.",
    "nodes": {
      "sig": {
        "label": "sine",
        "sub": "0 do 1 w 2 s",
        "tag": "sygnał"
      },
      "range": {
        "label": ".range(400, 2000)",
        "sub": "0 → 400, 1 → 2000",
        "tag": "funkcja"
      },
      "slow": {
        "label": ".slow(4)",
        "sub": "4× wolniej",
        "tag": "funkcja"
      },
      "lpf": {
        "label": "Filtr basu",
        "sub": "cutoff: 0 do 1 Hz",
        "tag": "efekt"
      },
      "out": {
        "label": "Głośniki",
        "sub": "cisza",
        "tag": "audio"
      },
      "q0": {
        "label": "start",
        "sub": "0 s · 1200 Hz"
      },
      "q1": {
        "label": "1/4",
        "sub": "0,5 s · 2000 Hz"
      },
      "q2": {
        "label": "1/2",
        "sub": "1 s · 1200 Hz"
      },
      "q3": {
        "label": "3/4",
        "sub": "1,5 s · 400 Hz"
      }
    },
    "edges": {},
    "groups": {
      "sweep": "jedno przejście sine, odczytane w czterech momentach"
    },
    "steps": [
      {
        "title": "Pułapka: sine prosto do filtra",
        "text": [
          "Mara chce, żeby filtr basu otwierał się i zamykał sam, więc pisze <code>.lpf(sine)</code>. Bas milknie.",
          "Sygnał porusza się między 0 a 1. Jako cutoff to znaczy od 0 do 1 Hz, a prawie nic nie jest tak nisko. Gałka się kręci, ale w złym <b>zakresie</b> liczb."
        ],
        "metrics": [
          {
            "label": "Sygnał",
            "value": "0 do 1"
          },
          {
            "label": "Cutoff",
            "value": "0 do 1 Hz"
          },
          {
            "label": "Słychać",
            "value": "nic"
          }
        ],
        "flows": [
          "0 … 1",
          "nic"
        ]
      },
      {
        "title": "range: jak daleko idzie gałka",
        "text": [
          "<code>.range(400, 2000)</code> <b>przeskalowuje</b> sygnał: 0 staje się 400, a 1 staje się 2000. Środek, 0.5, wypada w połowie: 400 + 0.5 × 1600 = 1200.",
          "Teraz cutoff porusza się między 400 Hz (ciemno) a 2000 Hz (jasno) i bas wraca."
        ],
        "takeaway": "range(dół, góra) zamienia 0–1 na liczby, których potrzebuje efekt.",
        "subs": {
          "lpf": "400 do 2000 Hz",
          "out": "ciemny ↔ jasny"
        },
        "metrics": [
          {
            "label": "0",
            "value": "400 Hz"
          },
          {
            "label": "0.5",
            "value": "1200 Hz"
          },
          {
            "label": "1",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "0.5",
          "1200 Hz",
          "bas"
        ]
      },
      {
        "title": "Jedno przejście na cykl to za szybko",
        "text": [
          "Sine robi jedno pełne góra-dół na cykl. Każda z 4 nut basu odczytuje go przy swoim starcie: 1200, 2000, 1200, potem 400 Hz.",
          "Całe <b>przejście</b>, do jasnego i z powrotem do ciemnego, kończy się w 2 s. Brzmi jak nerwowe drganie, a Mara chce powolnego narastania."
        ],
        "metrics": [
          {
            "label": "Jedno przejście",
            "value": "1 cykl = 2 s"
          },
          {
            "label": "Nut na przejście",
            "value": "4"
          }
        ]
      },
      {
        "title": "slow: jak długo trwa jedno przejście",
        "text": [
          "<code>.slow(4)</code> <b>rozciąga</b> sygnał: jedno przejście zajmuje teraz 4 cykle, czyli 8 s. To ta sama funkcja, która zwalnia dowolny pattern.",
          "Szczyt 2000 Hz przychodzi w 2 s, a najciemniejszy punkt w 6 s. W całym przejściu 16 nut basu odczytuje gałkę, więc filtr porusza się w 16 małych krokach."
        ],
        "subs": {
          "q0": "0 s · 1200 Hz",
          "q1": "2 s · 2000 Hz",
          "q2": "4 s · 1200 Hz",
          "q3": "6 s · 400 Hz"
        },
        "metrics": [
          {
            "label": "Jedno przejście",
            "value": "4 cykle = 8 s"
          },
          {
            "label": "Nut na przejście",
            "value": "4 × 4 = 16"
          }
        ],
        "flows": [
          null,
          "powoli"
        ]
      },
      {
        "title": "Filtr oddycha sam",
        "text": [
          "Bas otwiera się teraz i zamyka co 8 s, bez użycia rąk. Zostawiony na 20-minutowy set dałby 150 przejść, których Mara nie musi grać.",
          "Każdym sygnałem można celować tak samo: wybierz kształt, ustaw, jak daleko, przez <code>range</code>, ustaw, jak długo, przez <code>slow</code>. Ten ruch bez użycia rąk nazywa się <b>modulacją</b>."
        ],
        "takeaway": "sygnał.range(dół, góra).slow(cykle): co się rusza, jak daleko, jak długo.",
        "subs": {
          "out": "oddychający bas"
        },
        "metrics": [
          {
            "label": "Jak daleko",
            "value": "400–2000 Hz"
          },
          {
            "label": "Jak długo",
            "value": "8 s"
          },
          {
            "label": "Przejść w 20 min",
            "value": "150"
          }
        ],
        "flows": [
          "0 … 1",
          null,
          "przez 8 s",
          "bas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara pisze .gain(sine.range(.4, .8)) na hi-hatach. Jaki jest gain w chwili, gdy sine ma 0.5?",
        "options": [
          "0.6",
          "0.5",
          "0.4",
          "1.2"
        ],
        "why": "range przypisuje 0 do niskiej liczby, a 1 do wysokiej. W połowie między 0.4 a 0.8 jest 0.4 + 0.5 × 0.4 = 0.6."
      },
      {
        "q": "Dodaje .pan(sine.slow(8)), żeby hi-haty dryfowały między głośnikami. Cykl trwa 2 s. Ile trwa jedna pełna droga, tam i z powrotem?",
        "options": [
          "16 s",
          "8 s",
          "4 s",
          "2 s"
        ],
        "why": "slow(8) rozciąga jeden okres sygnału na 8 cykli, a 8 × 2 s = 16 s. range nie jest tu potrzebne: pan i tak oczekuje wartości od 0 do 1."
      }
    ]
  }
});
