// Polski: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Low-pass filter zamyka drzwi przed górą",
    "summary": "Bas sawtooth Mary za mocno bzyczy. Jedna liczba, cutoff filtra low-pass, decyduje, ile góry przechodzi: od stłumionego do jasnego.",
    "nodes": {
      "osc": {
        "label": "Bas sawtooth",
        "sub": "dużo alikwotów",
        "tag": "synth"
      },
      "lpf": {
        "label": "Low-pass filter",
        "sub": "cutoff: 800 Hz",
        "tag": "efekt"
      },
      "out": {
        "label": "Głośniki",
        "sub": "jasno i bzycząco",
        "tag": "audio"
      },
      "f1": {
        "label": "0–200",
        "sub": "głośno"
      },
      "f2": {
        "label": "200–400",
        "sub": "głośno"
      },
      "f3": {
        "label": "400–800",
        "sub": "głośno"
      },
      "f4": {
        "label": "800–2000",
        "sub": "głośno"
      },
      "f5": {
        "label": "2000–5000",
        "sub": "głośno"
      },
      "f6": {
        "label": "5000+",
        "sub": "głośno"
      }
    },
    "edges": {},
    "groups": {
      "spec": "co jest w dźwięku, od dołu do góry (Hz)"
    },
    "steps": [
      {
        "title": "Bas za mocno bzyczy",
        "text": [
          "Bas sawtooth Mary gra niskie nuty: c2 to około 65 Hz. Ale sawtooth niesie też alikwoty daleko nad nutą, aż do tysięcy Hz.",
          "Ta góra to właśnie bzyczenie. Cały zakres, od dołu do góry, nazywa się <b>widmem</b> dźwięku. Na razie do głośników dociera całe."
        ],
        "metrics": [
          {
            "label": "Nuta c2",
            "value": "65 Hz"
          },
          {
            "label": "Alikwoty",
            "value": "do 5000 Hz i wyżej"
          }
        ],
        "flows": [
          "dół",
          "góra"
        ]
      },
      {
        "title": ".lpf(800) przepuszcza dół",
        "text": [
          "Dodaje <code>.lpf(800)</code>, czyli <b>low-pass filter</b> (filtr dolnoprzepustowy). Dół przez niego przechodzi. Wszystko powyżej 800 Hz jest ściszane, tym mocniej, im jest wyżej.",
          "To drzwi zamykane przed głośną salą: dudnienie nadal przechodzi, syczenie zostaje w środku."
        ],
        "takeaway": "Liczba to cutoff w Hz: to, co niżej, przechodzi, to, co wyżej, zanika.",
        "subs": {
          "out": "ciepło, mniej bzyczenia",
          "f1": "przechodzi",
          "f2": "przechodzi",
          "f3": "przechodzi",
          "f4": "ściszone",
          "f5": "ściszone",
          "f6": "ściszone"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "800 Hz"
          },
          {
            "label": "Dźwięk",
            "value": "ciepły"
          }
        ],
        "flows": [
          "dół",
          "góra",
          "dół"
        ]
      },
      {
        "title": "200: drzwi są zamknięte",
        "text": [
          "Obniża <b>cutoff</b> do 200: <code>.lpf(200)</code>. Teraz przechodzi tylko najgłębsza część.",
          "Bas zmienia się w głuchy, stłumiony pomruk. Brzmi to jak stanie przed klubem z zamkniętymi drzwiami: czujesz bas i nie słyszysz nic więcej."
        ],
        "subs": {
          "lpf": "cutoff: 200 Hz",
          "out": "stłumiony",
          "f2": "ściszone",
          "f3": "ściszone"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "200 Hz"
          },
          {
            "label": "Dźwięk",
            "value": "stłumiony"
          }
        ],
        "flows": [
          "głęboki dół"
        ]
      },
      {
        "title": "5000: drzwi są otwarte na oścież",
        "text": [
          "Teraz w drugą stronę: <code>.lpf(5000)</code>. Przechodzi prawie całe widmo i bas jest znowu <b>jasny</b>, bzyczy prawie tak jak zupełnie bez filtra.",
          "Niska liczba, ciemny dźwięk. Wysoka liczba, jasny dźwięk. Mara wraca do 800, żeby bas był ciepły."
        ],
        "subs": {
          "lpf": "cutoff: 5000 Hz",
          "out": "jasny",
          "f2": "przechodzi",
          "f3": "przechodzi",
          "f4": "przechodzi",
          "f5": "przechodzi"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "5000 Hz"
          },
          {
            "label": "Dźwięk",
            "value": "jasny"
          }
        ],
        "flows": [
          "dół",
          "góra"
        ]
      },
      {
        "title": "Cutoff może być patternem",
        "text": [
          "Ta liczba też może być mini-notacją. <code>.lpf(\"&lt;400 2000&gt;\")</code> daje jeden cutoff na cykl: 2 s ciemno przy 400, potem 2 s jaśniej przy 2000.",
          "Drzwi otwierają się i zamykają same co 4 s. To pierwszy <b>ruchomy filtr</b> Mary, brzmienie build-upu."
        ],
        "takeaway": "Niski cutoff = ciemno, wysoki cutoff = jasno, a cutoff może się zmieniać w czasie.",
        "subs": {
          "lpf": "400, potem 2000 Hz",
          "out": "ciemny, potem jasny",
          "f3": "raz tak, raz nie",
          "f4": "raz tak, raz nie",
          "f5": "ściszone"
        },
        "metrics": [
          {
            "label": "Cykl 1",
            "value": "400 Hz"
          },
          {
            "label": "Cykl 2",
            "value": "2000 Hz"
          },
          {
            "label": "Powtarza się co",
            "value": "4 s"
          }
        ],
        "flows": [
          "400",
          "2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara daje .lpf(300) na hi-haty: s(\"hh*8\").lpf(300). Hi-hat to prawie same wysokie częstotliwości. Co się dzieje?",
        "options": [
          "Hi-haty prawie znikają: mało ich dźwięku jest poniżej 300 Hz",
          "Hi-haty robią się jaśniejsze i ostrzejsze",
          "Nic się nie zmienia, bo filtry działają tylko na synthy",
          "Hi-haty grają niżej"
        ],
        "why": "Low-pass filter ścisza to, co jest powyżej cutoffu. Z dźwięku, który żyje prawie cały powyżej 300 Hz, zostaje bardzo mało. Filtry działają tak samo na sample i synthy i nie zmieniają wysokości."
      },
      {
        "q": "Jej bas ma .lpf(\"<300 3000>\"), a cykl trwa 2 s. Co słyszy?",
        "options": [
          "Stłumiony cykl, potem jasny cykl, na zmianę",
          "Płynne przejście od 300 do 3000 Hz w każdym cyklu",
          "Każda nuta przełącza się między stłumioną a jasną"
        ],
        "why": "Nawiasy ostre dają jedną wartość na cykl, więc cutoff to 300 przez 2 s i 3000 przez następne 2 s. Zmiana to skok, nie płynne przejście."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Ty wybierasz efekty, Strudel wybiera kolejność",
    "summary": "Mara doczepia do basu trzy efekty i zastanawia się, czy ich kolejność ma znaczenie. Nie ma: Strudel zawsze puszcza je we własnej kolejności, a każdego efektu można użyć tylko raz.",
    "nodes": {
      "ca": {
        "label": "Mara pisze",
        "sub": ".pan(0).lpf(800).gain(.8)",
        "tag": "REPL"
      },
      "card": {
        "label": "Ustawienia jednej nuty",
        "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
        "tag": "wartości"
      },
      "cb": {
        "label": "Na odwrót",
        "sub": ".gain(.8).lpf(800).pan(0)",
        "tag": "REPL"
      },
      "osc": {
        "label": "Bas",
        "sub": "sawtooth",
        "tag": "synth"
      },
      "gain": {
        "label": "gain",
        "sub": "0.8"
      },
      "lpf": {
        "label": "lpf",
        "sub": "800 Hz"
      },
      "dist": {
        "label": "distort",
        "sub": "nieużyty"
      },
      "pan": {
        "label": "pan",
        "sub": "0 = lewo"
      },
      "out": {
        "label": "Głośniki",
        "sub": "lewa strona",
        "tag": "audio"
      }
    },
    "edges": {},
    "groups": {
      "chain": "Kolejność Strudel"
    },
    "steps": [
      {
        "title": "Trzy efekty, zapisane tak, jak przyszły do głowy",
        "text": [
          "Mara kształtuje bas trzema <b>efektami</b>: <code>.pan(0)</code> wysyła go do lewego głośnika, <code>.lpf(800)</code> usuwa bzyczenie, <code>.gain(.8)</code> trochę go ścisza.",
          "Napisała pan jako pierwszy. Czy dźwięk przechodzi najpierw przez pan? Czy inna kolejność brzmiałaby inaczej?"
        ],
        "metrics": [
          {
            "label": "Efekty",
            "value": "3"
          },
          {
            "label": "Kolejność zapisu",
            "value": "pan, lpf, gain"
          }
        ],
        "flows": [
          "jaka kolejność?"
        ]
      },
      {
        "title": "Strudel ma własną kolejność",
        "text": [
          "Nie. W środku Strudel efekty stoją w stałym rzędzie, w <b>łańcuchu sygnału</b>, a każdy dźwięk przechodzi przez niego od lewej do prawej: najpierw gain, potem lpf, a pan blisko końca.",
          "Efekty, o które nie prosiła, jak distort, są pomijane."
        ],
        "metrics": [
          {
            "label": "Kolejność zapisu",
            "value": "pan, lpf, gain"
          },
          {
            "label": "Kolejność grania",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "bas",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Zapisane od tyłu brzmi tak samo",
        "text": [
          "Próbuje na odwrót: <code>.gain(.8).lpf(800).pan(0)</code>. Obie linijki prowadzą do tego samego łańcucha, w to samo miejsce.",
          "Obie wersje są dla ucha <b>identyczne</b>. Może pisać efekty w takiej kolejności, jaka najlepiej się czyta."
        ],
        "takeaway": "Kolejność, w jakiej piszesz efekty, nie zmienia dźwięku.",
        "metrics": [
          {
            "label": "Wersja 1",
            "value": "gain, lpf, pan"
          },
          {
            "label": "Wersja 2",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "pan, lpf, gain",
          "gain, lpf, pan"
        ]
      },
      {
        "title": "Dlaczego: każde wywołanie tylko wpisuje wartość",
        "text": [
          "<code>.lpf(800)</code> niczego nie filtruje na miejscu. Zapisuje na nucie jedno <b>ustawienie</b>: cutoff = 800. <code>.gain(.8)</code> zapisuje gain = 0.8 i tak dalej.",
          "Trzy ustawienia na jednej karcie to ta sama karta w każdej kolejności. Łańcuch czyta kartę później, we własnej kolejności."
        ],
        "metrics": [
          {
            "label": "Ustawienia na nucie",
            "value": "3"
          },
          {
            "label": "Miejsc na efekt",
            "value": "1"
          }
        ],
        "flows": [
          "3 wartości",
          "3 wartości",
          "cutoff 800"
        ]
      },
      {
        "title": "Pułapka: drugie lpf zastępuje pierwsze",
        "text": [
          "Mara chce filtrować, przesterować, a potem filtrować jeszcze raz: <code>.lpf(200).distort(3).lpf(2000)</code>. Ale nuta ma tylko <b>jedno miejsce</b> na cutoff.",
          "2000 nadpisuje 200. Łańcuch filtruje raz, przy 2000 Hz, a potem przesterowuje. Każdy efekt działa raz na pattern."
        ],
        "takeaway": "Ty wybierasz efekty i ich wartości. Strudel ustala kolejność, a każdy efekt liczy się raz.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "nieużyty",
          "pan": "nieużyty",
          "out": "jeden filtr"
        },
        "metrics": [
          {
            "label": ".lpf(200)",
            "value": "nadpisane"
          },
          {
            "label": "Użyte filtry",
            "value": "1, nie 2"
          }
        ],
        "flows": [
          "200, 2000",
          "cutoff 2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Czy s(\"hh*8\").pan(1).gain(.5) i s(\"hh*8\").gain(.5).pan(1) różnią się dla ucha?",
        "options": [
          "Nie: w obu Strudel stosuje gain przed pan",
          "Tak: pierwsze ustawia pan, zanim ściszy głośność",
          "Tak: stosowany jest tylko ostatni zapisany efekt"
        ],
        "why": "Każde wywołanie tylko zapisuje wartość na zdarzeniu. Łańcuch sygnału działa potem we własnej stałej kolejności, w której gain jest przed pan."
      },
      {
        "q": "Mara pisze s(\"bd*4\").gain(.5).gain(1). Jak głośna jest stopa?",
        "options": [
          "Gain 1: druga wartość zastępuje pierwszą",
          "Gain 0.5: wygrywa pierwsza wartość",
          "Gain 1.5: obie wartości się dodają"
        ],
        "why": "Na każdy efekt jest jedno miejsce. Wywołanie tego samego efektu dwa razy w patternie nadpisuje wcześniejszą wartość."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay i reverb to wspólne pomieszczenia",
    "summary": "Mara daje melodii wielką halę, a perkusji mały pokój, i jedno z nich przegrywa: reverb i delay są wspólne dla wszystkich patternów na tym samym orbicie.",
    "nodes": {
      "mel": {
        "label": "Melodia",
        "sub": ".room(.8).roomsize(8)",
        "tag": "pattern"
      },
      "drums": {
        "label": "Perkusja",
        "sub": ".room(.2).roomsize(1)",
        "tag": "pattern"
      },
      "rev1": {
        "label": "Reverb",
        "sub": "rozmiar 8: wielka hala",
        "tag": "efekt"
      },
      "del1": {
        "label": "Delay",
        "sub": "echa",
        "tag": "efekt"
      },
      "rev2": {
        "label": "Reverb",
        "sub": "rozmiar 1: mały pokój",
        "tag": "efekt"
      },
      "del2": {
        "label": "Delay",
        "sub": "wolny",
        "tag": "efekt"
      },
      "out": {
        "label": "Głośniki",
        "sub": "melodia w hali",
        "tag": "audio"
      }
    },
    "edges": {},
    "groups": {
      "o1": "orbit 1 (domyślny)",
      "o2": "orbit 2"
    },
    "steps": [
      {
        "title": "Wielka hala dla melodii",
        "text": [
          "Mara chce, żeby jej melodia pianina płynęła. <code>.room(.8)</code> wysyła ją do <b>reverbu</b>, czyli brzmienia pomieszczenia, a <code>.roomsize(8)</code> robi z tego pomieszczenia wielką halę.",
          "<code>.delay(.5)</code> wysyła ją też do delaya, który powtarza ją jako echa."
        ],
        "metrics": [
          {
            "label": "room",
            "value": "0.8"
          },
          {
            "label": "roomsize",
            "value": "8"
          },
          {
            "label": "delay",
            "value": "0.5"
          }
        ],
        "flows": [
          "wyślij .8",
          "wyślij .5",
          "hala",
          "echa"
        ]
      },
      {
        "title": "Mieszkają poza patternem",
        "text": [
          "Filtr należy do jednego patternu. Reverb i delay nie: Strudel trzyma po jednym z nich w pudełku zwanym <b>orbit</b>, a każdy pattern zaczyna na orbicie 1.",
          "Pattern decyduje tylko, ile siebie tam wysłać: 0.8 do reverbu, 0.5 do delaya."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Patterny na nim",
            "value": "1"
          }
        ],
        "flows": [
          "wyślij .8",
          "wyślij .5"
        ]
      },
      {
        "title": "Perkusja wchodzi do tego samego pomieszczenia",
        "text": [
          "Dla perkusji Mara chce czegoś odwrotnego: odrobiny małego, ciasnego pokoju. Pisze <code>.room(.2).roomsize(1)</code>.",
          "Perkusja też jest na orbicie 1. Jej dźwięk i jej prośba o rozmiar 1 trafiają do <b>tego samego reverbu</b>, którego używa melodia."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Patterny na nim",
            "value": "2"
          }
        ],
        "flows": [
          "rozmiar 8",
          "rozmiar 1"
        ]
      },
      {
        "title": "Pułapka: jedno pomieszczenie nie może mieć dwóch rozmiarów",
        "text": [
          "Ile wysłać, to wybór każdego patternu. Rozmiar pomieszczenia już nie: jeden reverb ma <b>jeden rozmiar</b>.",
          "Melodia prosi o 8, a perkusja o 1. Obie nie mogą go dostać, a wynik jest nieprzewidywalny: hala może się zapaść albo perkusja może w niej utonąć."
        ],
        "subs": {
          "rev1": "rozmiar 8 czy 1?",
          "out": "jedno z nich przegrywa"
        },
        "metrics": [
          {
            "label": "Rozmiary w prośbach",
            "value": "8 i 1"
          },
          {
            "label": "Reverby",
            "value": "1"
          }
        ],
        "flows": [
          "rozmiar 8",
          "rozmiar 1",
          "?"
        ]
      },
      {
        "title": ".orbit(2): własne pomieszczenie",
        "text": [
          "Mara dodaje do perkusji <code>.orbit(2)</code>. To przenosi ją na drugi orbit, z <b>własnym reverbem i delayem</b>.",
          "Teraz melodia zachowuje swoją halę o rozmiarze 8 na orbicie 1, a perkusja dostaje swój mały pokój o rozmiarze 1 na orbicie 2."
        ],
        "takeaway": "Jeden reverb i jeden delay na orbit. Różne ustawienia potrzebują różnych orbitów.",
        "subs": {
          "rev1": "rozmiar 8: wielka hala",
          "out": "hala + ciasna perkusja",
          "drums": "teraz z .orbit(2)"
        },
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "melodia, rozmiar 8"
          },
          {
            "label": "Orbit 2",
            "value": "perkusja, rozmiar 1"
          }
        ],
        "flows": [
          "rozmiar 8",
          "rozmiar 1",
          "hala",
          "mały pokój"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara gra trzy patterny z $: i żaden nie ma .orbit(). Wszystkie trzy używają .room(). Ile reverbów działa?",
        "options": [
          "Jeden, wspólny dla wszystkich trzech",
          "Trzy, po jednym na pattern",
          "Żaden, dopóki nie doda .orbit(1)"
        ],
        "why": "Każdy pattern zaczyna na orbicie 1, a orbit ma dokładnie jeden reverb i jeden delay. Wszystkie trzy patterny wysyłają dźwięk do tego samego."
      },
      {
        "q": "Jej bas ma .delay(\".5:.25\"), a hi-haty mają .delay(\".5:.125\"): dwa różne czasy echa. Echa brzmią źle. Co to naprawi?",
        "options": [
          "Dodać .orbit(2) do jednego z dwóch patternów",
          "Podnieść poziom delaya w obu do 1",
          "Napisać .delay() przed innymi efektami"
        ],
        "why": "Oba patterny dzielą jeden delay orbitu 1, a delay ma jeden czas echa. Przeniesienie jednego patternu na inny orbit daje mu własny delay."
      }
    ]
  }
});
