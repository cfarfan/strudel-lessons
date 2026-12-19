// Polski: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Więcej dźwięków to szybciej, nie dłużej",
    "summary": "Mara dopisuje cztery dźwięki do linijki perkusji i spodziewa się dłuższej pętli. Pętla nadal trwa 2 sekundy: to dźwięki robią się krótsze.",
    "nodes": {
      "clock": {
        "label": "Zegar cykli",
        "sub": "tyka co 2 s"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Głośniki",
        "sub": "na głos",
        "tag": "audio"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "r7": {
        "label": "~",
        "sub": "cisza"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Długość slotu = 2 s ÷ liczba elementów",
        "sub": "4 elementy: 0,5 s · 8: 0,25 s · 16: 0,125 s"
      }
    },
    "edges": {
      "c-p": "co cykl"
    },
    "groups": {
      "cyc": "jeden cykl = 2 s"
    },
    "steps": [
      {
        "title": "Cztery dźwięki dzielą 2 sekundy",
        "text": [
          "Linijka perkusji Mary to <code>s(\"bd hh sd hh\")</code>. Strudel gra wszystko z cudzysłowu raz na <b>cykl</b>, a cykl trwa 2 sekundy.",
          "Cztery dźwięki dzielą te 2 s po równo, więc każdy dostaje slot 0,5 s."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Dźwięki",
            "value": "4"
          },
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null
        ]
      },
      {
        "title": "Mara chce dłuższej pętli",
        "text": [
          "Dopisuje w cudzysłowie cztery kolejne dźwięki. W większości programów muzycznych dodałoby to drugi takt, więc spodziewa się pętli na 4 sekundy.",
          "To <b>pułapka dłuższej pętli</b>. Strudel tak nie działa."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Dźwięki",
            "value": "8"
          },
          {
            "label": "Mara czeka na",
            "value": "pętlę 4 s"
          }
        ],
        "callout": "Teraz 8 dźwięków. Pętla 4 s?"
      },
      {
        "title": "Cykl ma dalej 2 s, sloty się kurczą",
        "text": [
          "Zegar się nie zmienił, więc cykl nadal trwa 2 sekundy. Wszystkie 8 dźwięków jest w nim <b>ściśniętych</b>, a każdy slot kurczy się z 0,5 s do 0,25 s.",
          "Pętla jest dokładnie tak długa jak wcześniej. Brzmi tylko dwa razy szybciej."
        ],
        "takeaway": "Cykl jest stały. Cokolwiek wpiszesz, zostanie podzielone tak, żeby się w nim zmieścić.",
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Dźwięki",
            "value": "8"
          },
          {
            "label": "Każdy slot",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Pauza zachowuje swój slot",
        "text": [
          "Mara zastępuje siódmy dźwięk znakiem <code>~</code>. Ten znak to <b>pauza</b>: slot ciszy. Nadal zajmuje swoje 0,25 s.",
          "Pozostałe siedem dźwięków zostaje dokładnie tam, gdzie było. Nic nie przesuwa się do przodu, żeby zapełnić lukę."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Sloty",
            "value": "8"
          },
          {
            "label": "Dźwięki",
            "value": "7"
          },
          {
            "label": "Cisza",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Policz elementy, podziel cykl",
        "text": [
          "Reguła to jedno dzielenie. <b>Długość slotu</b> to cykl, czyli 2 s, podzielony przez liczbę elementów w cudzysłowie: 4 elementy dostają po 0,5 s, 8 po 0,25 s, 16 po 0,125 s.",
          "Żeby pętla była dłuższa niż jeden cykl, potrzeba innych znaków. Pojawią się w następnym kroku kursu."
        ],
        "takeaway": "Więcej elementów w cudzysłowie to szybsze dźwięki. Pętla nadal trwa jeden cykl.",
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Sloty",
            "value": "8"
          },
          {
            "label": "Każdy slot",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara gra s(\"bd sd hh\") w domyślnym tempie (jeden cykl = 2 s). Jak długi jest slot każdego dźwięku i jak długa jest pętla?",
        "options": [
          "Około 0,67 s każdy, a pętla ma 2 s",
          "0,5 s każdy, a pętla ma 1,5 s",
          "0,5 s każdy, a potem 0,5 s ciszy",
          "2 s każdy, a pętla ma 6 s"
        ],
        "why": "Cykl nadal trwa 2 s i dzieli się przez liczbę elementów: 2 s ÷ 3 ≈ 0,67 s na slot."
      },
      {
        "q": "Zmienia s(\"bd sd\") na s(\"bd ~ sd ~\"). Kiedy teraz zaczyna się werbel (sd)?",
        "options": [
          "1 s po początku cyklu, w tym samym momencie co wcześniej",
          "0,5 s po początku, bo jest więcej elementów",
          "1,5 s po początku, bo pauzy go opóźniają",
          "Już nie gra, bo pauza ucisza dźwięk obok siebie"
        ],
        "why": "Przy 2 elementach sd zaczyna się w drugim slocie po 1 s. Przy 4 elementach zaczyna się w trzecim slocie po 0,5 s. W obu przypadkach to 1 s od początku: pauzy zajmują tylko własne sloty."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Tempo to cykle na minutę",
    "summary": "Mara chce grać set w 140 BPM. Jedna linijka, setcpm(140/4), skraca każdy cykl, a tekst jej patternu zostaje taki, jaki był.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "chce 140 BPM"
      },
      "clock": {
        "label": "Zegar cykli",
        "sub": "30 cykli na minutę"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "bpm": {
        "label": "Uderzenia na minutę",
        "sub": "30 cykli × 4 uderzenia = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "co cykl"
    },
    "groups": {
      "g30": "jeden cykl = 2 s",
      "g35": "jeden cykl ≈ 1,71 s"
    },
    "steps": [
      {
        "title": "Domyślnie: 30 cykli na minutę",
        "text": [
          "Strudel liczy tempo w <b>cyklach na minutę</b>, w skrócie cpm. Domyślnie to 30.",
          "Minuta ma 60 sekund, więc każdy cykl trwa 60 ÷ 30 = 2 s. Cztery dźwięki perkusji Mary dostają po 0,5 s."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Każdy dźwięk",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "cykl"
        ]
      },
      {
        "title": "W uderzeniach to 120 BPM",
        "text": [
          "Muzycy zwykle liczą <b>BPM</b>, uderzenia na minutę. Mara słyszy swoje cztery dźwięki jako cztery uderzenia, więc jeden cykl to jeden takt na cztery.",
          "30 cykli × 4 uderzenia = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara chce 140 BPM",
        "text": [
          "Jej set ma iść w 140 BPM. Dodaje na górze linijkę: <code>setcpm(140/4)</code>. <b>setcpm</b> ustawia liczbę cykli na minutę.",
          "Dzielenie zostawia Strudelowi: 140 uderzeń ÷ 4 uderzenia na cykl = 35 cykli na minutę."
        ],
        "subs": {
          "clock": "35 cykli na minutę"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Uderzeń na cykl",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "140"
          }
        ],
        "flows": [
          "35 cpm"
        ]
      },
      {
        "title": "Każdy cykl kurczy się do 1,71 s",
        "text": [
          "Więcej cykli na minutę to krótsza <b>długość cyklu</b>: 60 ÷ 35 ≈ 1,71 s, zamiast 2 s.",
          "Cztery dźwięki nadal dzielą cykl po równo, więc każdy dostaje teraz około 0,43 s."
        ],
        "takeaway": "Długość cyklu w sekundach = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 cykli × 4 uderzenia = 140 BPM"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Jeden cykl",
            "value": "≈ 1,71 s"
          },
          {
            "label": "Każdy dźwięk",
            "value": "≈ 0,43 s"
          }
        ],
        "flows": [
          "cykl"
        ]
      },
      {
        "title": "Tekst patternu się nie zmienił",
        "text": [
          "Spójrz na linijkę perkusji: nadal <code>s(\"bd hh sd hh\")</code>. Pattern mówi tylko, jak podzielić cykl. Jak długo trwa cykl, to sprawa zegara.",
          "Tempo jest <b>globalne</b>: jeden zegar dla wszystkiego, co gra, więc wszystkie patterny w secie przyspieszają razem."
        ],
        "takeaway": "setcpm(BPM / 4) ustawia tempo dla muzyki z 4 uderzeniami na cykl. Patterny zostają, jak były.",
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Tekst patternu",
            "value": "bez zmian"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Znajomy pisze setcpm(60) nad s(\"bd sd\"). Jak długi jest jeden cykl i ile czasu dostaje każdy dźwięk?",
        "options": [
          "Cykl ma 1 s, każdy dźwięk 0,5 s",
          "Cykl ma 2 s, każdy dźwięk 1 s",
          "Cykl ma 60 s, każdy dźwięk 30 s",
          "Cykl ma 1 s, każdy dźwięk 1 s"
        ],
        "why": "Długość cyklu = 60 ÷ cpm = 60 ÷ 60 = 1 s. Dwa dźwięki dzielą go po równo: po 0,5 s."
      },
      {
        "q": "Następny utwór Mary ma 4 uderzenia na cykl i ma iść w 100 BPM. Której linijki potrzebuje?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm liczy cykle, nie uderzenia. 100 uderzeń ÷ 4 uderzenia na cykl = 25 cykli na minutę. setcpm(100) byłoby cztery razy za szybko."
      }
    ]
  }
});
