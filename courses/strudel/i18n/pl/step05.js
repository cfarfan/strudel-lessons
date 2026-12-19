// Polski: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Litery i liczby nazywają te same klawisze",
    "summary": "Mara potrzebuje linii basu, więc poznaje dwa sposoby nazywania klawisza pianina w Strudel: litera z oktawą albo liczba, gdzie +1 to następny klawisz, a +12 to oktawa wyżej.",
    "nodes": {
      "editor": {
        "label": "Edytor kodu",
        "sub": "note(\"c3 eb3 g3\")",
        "tag": "REPL"
      },
      "n1": {
        "label": "c3",
        "sub": "0,67 s"
      },
      "n2": {
        "label": "eb3",
        "sub": "0,67 s"
      },
      "n3": {
        "label": "g3",
        "sub": "0,67 s"
      },
      "out": {
        "label": "Głośniki",
        "sub": "trzy wysokości",
        "tag": "audio"
      },
      "a3": {
        "label": "a3",
        "sub": "57 · 220 Hz"
      },
      "a4": {
        "label": "a4",
        "sub": "69 · 440 Hz"
      },
      "a5": {
        "label": "a5",
        "sub": "81 · 880 Hz"
      },
      "b1": {
        "label": "c2",
        "sub": "36"
      },
      "b2": {
        "label": "c3",
        "sub": "48"
      },
      "b3": {
        "label": "eb2",
        "sub": "39"
      },
      "b4": {
        "label": "g2",
        "sub": "43"
      },
      "rule": {
        "label": "Jak czytać nutę",
        "sub": "litera, potem b (bemol) lub # (krzyżyk), potem oktawa"
      }
    },
    "edges": {
      "a-a": "+12",
      "a-b": "+12"
    },
    "groups": {
      "cyc": "jeden cykl = 2 s"
    },
    "steps": [
      {
        "title": "Linia basu potrzebuje wysokości",
        "text": [
          "Perkusja Mary gra. Teraz Mara chce linii basu, a nazwa bębna, taka jak <code>bd</code>, nie ma wysokości do wyboru.",
          "<code>note(\"c3 eb3 g3\")</code> gra trzy <b>nuty</b>: każda to klawisz pianina. Trzy nuty dzielą cykl 2 s, więc każda trwa około 0,67 s."
        ],
        "metrics": [
          {
            "label": "Nut na cykl",
            "value": "3"
          },
          {
            "label": "Każda nuta",
            "value": "0,67 s"
          }
        ],
        "flows": [
          "c3 eb3 g3",
          "wysokość"
        ]
      },
      {
        "title": "Litera, potem oktawa",
        "text": [
          "Nazwa nuty to litera od a do g, a potem liczba: <b>oktawa</b>, która mówi, jak wysoko na pianinie. <code>c3</code> to c w oktawie 3.",
          "<code>b</code> po literze znaczy bemol, czyli jeden klawisz niżej: <code>eb3</code> to e z bemolem. <code>#</code> znaczy krzyżyk, czyli jeden klawisz wyżej."
        ],
        "subs": {
          "n1": "c",
          "n2": "e bemol",
          "n3": "g"
        },
        "metrics": [
          {
            "label": "Oktawa",
            "value": "3"
          },
          {
            "label": "eb",
            "value": "e bemol"
          }
        ]
      },
      {
        "title": "Każdy klawisz ma też numer",
        "text": [
          "Te same klawisze mają numery, nazywane <b>numerami MIDI</b>: c3 to 48, eb3 to 51, g3 to 55. <code>note(\"48 51 55\")</code> gra dokładnie te same trzy nuty.",
          "Dodanie 1 przenosi na następny klawisz pianina, licząc czarne. Od c3 do eb3 są 3 klawisze: 48 + 3 = 51."
        ],
        "takeaway": "Litery albo liczby: dwie nazwy tych samych klawiszy.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "liczba + 1 = następny klawisz pianina, licząc czarne"
        },
        "metrics": [
          {
            "label": "c3",
            "value": "48"
          },
          {
            "label": "eb3",
            "value": "48 + 3 = 51"
          },
          {
            "label": "g3",
            "value": "48 + 7 = 55"
          }
        ],
        "flows": [
          "48 51 55"
        ]
      },
      {
        "title": "+12 to jedna oktawa: dwa razy większa częstotliwość",
        "text": [
          "Dodaj 12, a trafisz na tę samą literę, oktawę wyżej. Nuta a3 ma numer 57, a4 ma 69, a5 ma 81.",
          "Każda nuta to drganie o jakiejś <b>częstotliwości</b>, liczonej w Hz (razy na sekundę). Oktawa wyżej ją podwaja: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": {
          "rule": "+12 = oktawa wyżej = dwa razy większa częstotliwość"
        },
        "metrics": [
          {
            "label": "a3",
            "value": "220 Hz"
          },
          {
            "label": "a4",
            "value": "440 Hz"
          },
          {
            "label": "a5",
            "value": "880 Hz"
          }
        ]
      },
      {
        "title": "Brak oktawy znaczy oktawę 3",
        "text": [
          "Marze nie chce się pisać i wpisuje <code>note(\"c eb g\")</code>, bez oktaw. Brzmi tak samo jak wcześniej.",
          "Sama litera dostaje <b>domyślną oktawę</b>, czyli 3. Więc <code>c</code> to c3, numer 48. Oktawę pisze tylko wtedy, gdy chce innej."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "brak oktawy = oktawa 3"
        },
        "flows": [
          "c eb g"
        ]
      },
      {
        "title": "Linia basu Mary",
        "text": [
          "Bas mieszka nisko, więc Mara pisze <code>note(\"c2 c3 eb2 g2\")</code>. Cztery nuty po 0,5 s.",
          "Dwie pierwsze to ta sama litera w odstępie oktawy: c2 to 36, a c3 to 48, skok o 12. Ten <b>skok o oktawę</b> daje linii sprężystość."
        ],
        "takeaway": "Litera + oktawa albo liczba. +1 to następny klawisz, +12 to oktawa wyżej.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "niska linia basu",
          "rule": "c2 = 36, c3 = 48: ta sama litera, 12 klawiszy różnicy"
        },
        "metrics": [
          {
            "label": "Nut na cykl",
            "value": "4"
          },
          {
            "label": "Każda nuta",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c2 c3 eb2 g2",
          "bas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Znajomy wysyła Marze linijkę note(\"60 64 67\"). Które litery grają te same trzy nuty?",
        "options": [
          "c4 e4 g4",
          "c3 e3 g3",
          "c5 e5 g5",
          "c4 eb4 g4"
        ],
        "why": "c3 to 48, a +12 to oktawa wyżej, więc 60 to c4. Dalej 64 jest 4 klawisze nad c4 (e4), a 67 jest 7 klawiszy nad nim (g4)."
      },
      {
        "q": "Nuta a3 drga z częstotliwością 220 Hz. Jaka jest częstotliwość a2, oktawę niżej?",
        "options": [
          "110 Hz",
          "208 Hz",
          "219 Hz",
          "440 Hz"
        ],
        "why": "Oktawa wyżej podwaja częstotliwość, więc oktawa niżej dzieli ją na pół: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ rozciąga nutę, ! ją powtarza",
    "summary": "Mara chce jednego długiego c przed krótkim e z bemolem. Trzy podobne do siebie znaki, @, ! i *, dają jej trzy różne rytmy z tych samych dwóch nut.",
    "nodes": {
      "p0": {
        "label": "\"c eb\"",
        "sub": "równe części",
        "tag": "pattern"
      },
      "z1": {
        "label": "c",
        "sub": "1 s"
      },
      "z2": {
        "label": "eb",
        "sub": "1 s"
      },
      "pa": {
        "label": "\"c@3 eb\"",
        "sub": "@ rozciąga",
        "tag": "pattern"
      },
      "a1": {
        "label": "c",
        "sub": "1,5 s"
      },
      "a2": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pb": {
        "label": "\"c!3 eb\"",
        "sub": "! powtarza",
        "tag": "pattern"
      },
      "b1": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b3": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b4": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pc": {
        "label": "\"c*3 eb\"",
        "sub": "* przyspiesza",
        "tag": "pattern"
      },
      "c1": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c2": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c3": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c4": {
        "label": "eb",
        "sub": "1 s"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Dwie nuty, każda po sekundzie",
        "text": [
          "Mara próbuje figury z dwóch nut: <code>note(\"c eb\")</code>. Nuty w rzędzie dostają <b>równą część</b> cyklu 2 s, więc c trwa 1 s i eb trwa 1 s.",
          "Chce czegoś innego: długiego c, a potem krótkiego eb na samym końcu."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "c",
            "value": "1 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c eb"
        ]
      },
      {
        "title": "@ rozciąga: jedna długa nuta",
        "text": [
          "<code>c@3</code> daje c <b>wagę</b> 3: zajmuje 3 razy więcej miejsca niż zwykła nuta. Cykl ma teraz 3 + 1 = 4 części po 0,5 s.",
          "c dostaje 3 z nich i brzmi raz, przez 1,5 s. eb dostaje ostatnie 0,5 s."
        ],
        "takeaway": "@ wydłuża jedną nutę. Nadal jest uderzana raz.",
        "metrics": [
          {
            "label": "Części",
            "value": "3 + 1 = 4"
          },
          {
            "label": "c",
            "value": "3 × 0,5 = 1,5 s"
          },
          {
            "label": "eb",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c@3"
        ]
      },
      {
        "title": "! powtarza: ta sama nuta jeszcze raz",
        "text": [
          "Zmień jeden znak: <code>c!3</code>. <b>!</b> wpisuje nutę 3 razy, więc <code>\"c!3 eb\"</code> to to samo co <code>\"c c c eb\"</code>.",
          "Cykl ma te same 4 części po 0,5 s, ale teraz c jest uderzane trzy razy, a nie trzymane."
        ],
        "metrics": [
          {
            "label": "Słyszane nuty",
            "value": "4"
          },
          {
            "label": "Każda",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c c c"
        ]
      },
      {
        "title": "* przyspiesza wewnątrz slotu",
        "text": [
          "<code>*</code> już znasz. W <code>\"c*3 eb\"</code> są tylko dwa sloty po 1 s, a c gra 3 razy <b>wewnątrz własnego slotu</b>: 1 / 3 = 0,33 s każde.",
          "Więc trzy c są szybkie, a eb zachowuje pełną sekundę."
        ],
        "metrics": [
          {
            "label": "Sloty",
            "value": "2 × 1 s"
          },
          {
            "label": "Każde c",
            "value": "0,33 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c*3"
        ]
      },
      {
        "title": "Jeden znak, trzy rytmy",
        "text": [
          "Przeczytaj trzy rzędy od góry do dołu. Nuty są te same, c i eb, a zmienił się tylko jeden znak.",
          "<code>@</code> i <code>!</code> zabierają miejsce sąsiadom. <code>*</code> nigdy: tylko szybciej wypełnia własny slot. Mara zostawia <b>długie c</b> z górnego rzędu."
        ],
        "takeaway": "@ rozciąga jedną nutę. ! powtarza ją w nowych slotach. * powtarza ją wewnątrz jej slotu.",
        "metrics": [
          {
            "label": "c@3",
            "value": "1 długie c"
          },
          {
            "label": "c!3",
            "value": "3 c po 0,5 s"
          },
          {
            "label": "c*3",
            "value": "3 c po 0,33 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara pisze note(\"g@2 c eb\"). Jak długo brzmi g w cyklu 2 s?",
        "options": [
          "1 s",
          "0,67 s",
          "0,5 s",
          "2 s"
        ],
        "why": "Wagi sumują się do 2 + 1 + 1 = 4 części po 0,5 s. g ma wagę 2, więc trwa 2 × 0,5 = 1 s."
      },
      {
        "q": "Co gra s(\"hh!4 sd\") w jednym cyklu 2 s?",
        "options": [
          "Pięć uderzeń po 0,4 s: cztery hi-haty, potem werbel",
          "Cztery szybkie hi-haty w pierwszej sekundzie, potem werbel przez 1 s",
          "Jeden hi-hat trwający 1,6 s, potem werbel przez 0,4 s"
        ],
        "why": "! powtarza dźwięk w nowych slotach: hh hh hh hh sd to pięć równych slotów, a 2 s / 5 = 0,4 s. Cztery szybkie w połowie cyklu to byłoby hh*4."
      }
    ]
  }
});
