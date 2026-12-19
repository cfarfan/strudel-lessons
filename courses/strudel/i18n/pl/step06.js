// Polski: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Licz stopnie skali, a żadna nuta nie będzie zła",
    "summary": "Mara zgaduje numery nut do melodii i jedna gryzie się z basem. Gdy zamiast tego liczy pozycje w skali, każda wpisana liczba pasuje do tonacji.",
    "nodes": {
      "nums": {
        "label": "Melodia",
        "sub": "note(\"60 62 64 67\")",
        "tag": "pattern"
      },
      "scale": {
        "label": ".scale(name)",
        "sub": "name: \"C4:minor\"",
        "tag": "funkcja"
      },
      "out": {
        "label": "Głośniki",
        "sub": "nad basem",
        "tag": "audio"
      },
      "k0": {
        "label": "0",
        "sub": "c4"
      },
      "k1": {
        "label": "1",
        "sub": "d4"
      },
      "k2": {
        "label": "2",
        "sub": "eb4"
      },
      "k3": {
        "label": "3",
        "sub": "f4"
      },
      "k4": {
        "label": "4",
        "sub": "g4"
      },
      "k5": {
        "label": "5",
        "sub": "ab4"
      },
      "k6": {
        "label": "6",
        "sub": "bb4"
      },
      "k7": {
        "label": "7",
        "sub": "c5"
      }
    },
    "edges": {},
    "groups": {
      "row": "skala, pozycja po pozycji"
    },
    "steps": [
      {
        "title": "Pułapka: zgadywanie numerów nut",
        "text": [
          "Mara chce melodii nad swoim basem. Zgaduje liczby: <code>note(\"60 62 64 67\")</code>. Trzy nuty są w porządku, ale 64 to e4, a jej bas gra e z bemolem.",
          "Te dwie nuty się gryzą. Jej utwór jest w <b>tonacji</b> c-moll, a e nie jest jedną z jej nut."
        ],
        "metrics": [
          {
            "label": "Nuty w tonacji",
            "value": "3 z 4"
          }
        ],
        "flows": [
          "60 62",
          "64 = e4"
        ],
        "callout": "e4 kontra eb w basie: zgrzyt"
      },
      {
        "title": "Skala to lista nut, które pasują",
        "text": [
          "<b>Skala</b> to krótka lista nut, które dobrze razem brzmią. C-moll ma ich 7: c, d, e z bemolem, f, g, a z bemolem, b z bemolem. Po nich znowu jest c, oktawę wyżej.",
          "W Strudel podajesz jej nazwę: <code>.scale(\"C4:minor\")</code>. 4 to oktawa, w której lista się zaczyna."
        ],
        "metrics": [
          {
            "label": "Nuty w c-moll",
            "value": "7"
          }
        ]
      },
      {
        "title": "n liczy pozycje, zaczynając od 0",
        "text": [
          "Teraz Mara pisze pozycje zamiast klawiszy pianina: <code>n(\"0 2 4 7\")</code>. Każda liczba to <b>pozycja w skali</b>, liczona od 0.",
          "Pozycja 0 to c4, 2 to eb4, 4 to g4, a 7 to c5. Cztery nuty po 0,5 s, wszystkie w tonacji."
        ],
        "takeaway": "n wybiera pozycję, scale zamienia ją na nutę z tonacji.",
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 eb4 g4 c5"
        },
        "metrics": [
          {
            "label": "Pozycje",
            "value": "0 2 4 7"
          },
          {
            "label": "Nuty",
            "value": "c eb g c"
          },
          {
            "label": "Nuty w tonacji",
            "value": "4 z 4"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      },
      {
        "title": "Zmień liczbę: nadal pasuje",
        "text": [
          "Zmienia 4 na 5: <code>n(\"0 2 5 7\")</code>. Trzecia nuta przesuwa się z g4 na ab4, następną nutę z listy.",
          "Jakąkolwiek liczbę wpisze, trafi ona na nutę ze skali, więc <b>nie ma złej liczby</b>. Może improwizować przed publicznością bez strachu."
        ],
        "subs": {
          "nums": "n(\"0 2 5 7\")",
          "out": "c4 eb4 ab4 c5"
        },
        "metrics": [
          {
            "label": "Pozycje",
            "value": "0 2 5 7"
          },
          {
            "label": "Nuty",
            "value": "c eb ab c"
          },
          {
            "label": "Nuty w tonacji",
            "value": "4 z 4"
          }
        ],
        "flows": [
          "0 2 5 7"
        ]
      },
      {
        "title": "Zmień skalę: wszystkie nuty pójdą za nią",
        "text": [
          "Wracamy do <code>\"0 2 4 7\"</code>. Teraz zmienia tylko nazwę, na <code>.scale(\"C4:major\")</code>. Zmieniają się trzy nuty z listy: e, a i b tracą bemol.",
          "Te same liczby dają teraz c, e, g, c. Ta zamiana to różnica między <b>moll</b> (ciemniej) a dur (jaśniej)."
        ],
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 e4 g4 c5",
          "scale": "name: \"C4:major\"",
          "k2": "e4",
          "k5": "a4",
          "k6": "b4"
        },
        "metrics": [
          {
            "label": "Pozycje",
            "value": "0 2 4 7"
          },
          {
            "label": "W C-dur",
            "value": "c e g c"
          }
        ],
        "flows": [
          "c e g c"
        ]
      },
      {
        "title": "Melodia Mary, w tonacji",
        "text": [
          "Jej bas jest w c-moll, więc Mara wraca do <code>\"C4:minor\"</code> i dodaje <code>.s(\"piano\")</code>, żeby zagrać melodię <b>samplem</b> pianina.",
          "Od teraz pisze melodie małymi liczbami, a klawisze pianina wybiera za nią skala."
        ],
        "takeaway": "Pisz pozycje, podaj skalę raz, a każda nuta pasuje do tonacji.",
        "subs": {
          "out": "pianino: c eb g c",
          "scale": "name: \"C4:minor\"",
          "k2": "eb4",
          "k5": "ab4",
          "k6": "bb4"
        },
        "metrics": [
          {
            "label": "Nuty",
            "value": "c eb g c"
          },
          {
            "label": "Każda nuta",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co gra n(\"0 1 2\").scale(\"C4:minor\")?",
        "options": [
          "c4, d4, eb4",
          "c4, c#4, d4",
          "c4, d4, e4",
          "c4, eb4, g4"
        ],
        "why": "Liczby to pozycje w skali, liczone od 0. C-moll zaczyna się od c, d, e z bemolem, więc pozycje 0, 1, 2 to te trzy nuty."
      },
      {
        "q": "Jutro Mara gra ze znajomym, którego utwór jest w a-moll. Jej melodia to n(\"0 2 4 7\").scale(\"C4:minor\"). Jaka najmniejsza zmiana sprawi, że będzie pasować?",
        "options": [
          "Zmienić nazwę skali na \"A4:minor\" i zostawić liczby",
          "Wymyślić cztery nowe liczby i zostawić \"C4:minor\"",
          "Zastąpić n(...) przez note(...) i zostawić resztę"
        ],
        "why": "Liczby mówią tylko, które pozycje grać. Skala decyduje, jakimi nutami są te pozycje, więc zmiana jej nazwy przesuwa wszystkie nuty naraz."
      }
    ]
  },
  "chords-by-name": {
    "title": "Podaj nazwę akordu, Strudel znajdzie nuty",
    "summary": "Mara chce akordów pianina pod melodią. Wpisywanie każdej nuty ręcznie działa, ale dwie nazwy akordów i jedna funkcja dają jej to samo z płynnymi zmianami.",
    "nodes": {
      "hand": {
        "label": "Ręcznie",
        "sub": "note(\"[c3,eb3,g3]\")",
        "tag": "pattern"
      },
      "names": {
        "label": "Nazwy akordów",
        "sub": "chord(\"<Cm7 Fm7>\")",
        "tag": "pattern"
      },
      "voi": {
        "label": ".voicing()",
        "sub": "nazwy stają się nutami",
        "tag": "funkcja"
      },
      "out": {
        "label": "Głośniki",
        "sub": "3 nuty naraz",
        "tag": "audio"
      },
      "h3": {
        "label": "g3"
      },
      "h2": {
        "label": "eb3"
      },
      "h1": {
        "label": "c3"
      },
      "a4": {
        "label": "bb"
      },
      "a3": {
        "label": "g"
      },
      "a2": {
        "label": "eb"
      },
      "a1": {
        "label": "c"
      },
      "b4": {
        "label": "eb"
      },
      "b3": {
        "label": "c"
      },
      "b2": {
        "label": "ab"
      },
      "b1": {
        "label": "f"
      },
      "share": {
        "label": "Wspólne nuty",
        "sub": "c i eb są w obu akordach"
      }
    },
    "edges": {},
    "groups": {
      "g1": "cykl 1 · Cm7",
      "g2": "cykl 2 · Fm7"
    },
    "steps": [
      {
        "title": "Akord to kilka nut naraz",
        "text": [
          "Mara chce harmonii pod melodią. <b>Akord</b> to kilka nut zagranych w tym samym czasie.",
          "Narzędzie już zna: przecinek gra rzeczy równolegle. <code>note(\"[c3,eb3,g3]\")</code> układa trzy nuty jedna na drugiej i wszystkie trzy brzmią razem przez cały cykl 2 s."
        ],
        "metrics": [
          {
            "label": "Nut naraz",
            "value": "3"
          },
          {
            "label": "Trwają",
            "value": "2 s"
          }
        ],
        "flows": [
          "c3",
          "eb3"
        ]
      },
      {
        "title": "Akordy mają nazwy",
        "text": [
          "Wpisywanie każdej nuty robi się wolne. Muzycy używają zamiast tego <b>nazwy akordu</b>: litera podstawy plus typ. Cm7 znaczy c, e z bemolem, g, b z bemolem. Fm7 znaczy f, a z bemolem, c, e z bemolem.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> podaje jeden akord na cykl: 2 s Cm7, potem 2 s Fm7."
        ],
        "metrics": [
          {
            "label": "Cm7",
            "value": "c eb g bb"
          },
          {
            "label": "Fm7",
            "value": "f ab c eb"
          },
          {
            "label": "Pętla",
            "value": "2 akordy = 4 s"
          }
        ]
      },
      {
        "title": ".voicing() zamienia nazwy na nuty",
        "text": [
          "Nazwa to jeszcze nie dźwięk. <code>.voicing()</code> sprawdza każdą nazwę i podaje głośnikom prawdziwe nuty: litery Cm7 rozłożone na klawiaturze, potem litery Fm7.",
          "Mara wpisała dwie krótkie nazwy. <b>Funkcja voicing</b> wybrała za nią każdą nutę."
        ],
        "takeaway": "chord() nazywa akord. voicing() wybiera nuty.",
        "subs": {
          "out": "pełny akord naraz"
        },
        "metrics": [
          {
            "label": "Wpisane",
            "value": "2 nazwy"
          },
          {
            "label": "Zagrane",
            "value": "2 pełne akordy"
          }
        ],
        "flows": [
          "Cm7",
          "c eb g bb"
        ]
      },
      {
        "title": "Trzyma nuty blisko siebie",
        "text": [
          "Ten sam akord można ułożyć na wiele sposobów, od dołu do góry. Jeden taki układ nazywa się <b>voicing</b>.",
          "Dla każdego akordu <code>.voicing()</code> wybiera układ, który zostaje w tej samej części klawiatury, tak jak pianistka ledwo rusza ręką. Tutaj to łatwe: oba akordy zawierają c i e z bemolem."
        ],
        "metrics": [
          {
            "label": "Wspólne nuty",
            "value": "c, eb"
          },
          {
            "label": "Skoki",
            "value": "małe"
          }
        ],
        "flows": [
          "Fm7",
          "bliskie nuty"
        ]
      },
      {
        "title": "Akordy Mary",
        "text": [
          "Dodaje <code>.s(\"piano\")</code> i akordy dołączają do utworu: Cm7 przez jeden cykl, Fm7 przez następny, w kółko co 4 s.",
          "Żeby wypróbować inną <b>progresję</b> (rząd akordów), zmienia tylko nazwy w nawiasach ostrych."
        ],
        "takeaway": "Pisz nazwy akordów. Niech voicing() wybierze bliskie nuty.",
        "subs": {
          "out": "akordy pianina"
        },
        "metrics": [
          {
            "label": "Każdy akord",
            "value": "2 s"
          },
          {
            "label": "Pętla",
            "value": "4 s"
          }
        ],
        "flows": [
          "Cm7",
          "Fm7",
          "nuty"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co gra note(\"[c3,e3,g3] [f3,a3,c4]\") w jednym cyklu 2 s?",
        "options": [
          "Dwa akordy po trzy nuty, każdy przez 1 s",
          "Sześć nut jedna po drugiej, po 0,33 s",
          "Wszystkie sześć nut razem przez 2 s",
          "Jeden akord na cykl, więc pętla trwa 4 s"
        ],
        "why": "Przecinki układają nuty w tym samym czasie, a dwie grupy w nawiasach to dwa sloty z rzędu: 2 s / 2 = 1 s na akord."
      },
      {
        "q": "Mara pisze chord(\"<Cm7 Fm7 Gm7>\").voicing(). Co robi dla niej .voicing()?",
        "options": [
          "Zamienia każdą nazwę na nuty, ułożone tak, żeby akordy były blisko siebie",
          "Gra nuty każdego akordu jedna po drugiej",
          "Sprawia, że wszystkie trzy akordy brzmią w tym samym cyklu"
        ],
        "why": "voicing() sprawdza każdą nazwę akordu i wybiera układ jego nut w tej samej części klawiatury, więc między akordami trzeba mało ruchu. Nawiasy ostre nadal dają jeden akord na cykl."
      }
    ]
  }
});
