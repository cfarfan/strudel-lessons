// Polski: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Nawiasy kwadratowe dzielą jeden slot",
    "summary": "Mara chce szybkich hi-hatów między stopą a werblem. Nawiasy kwadratowe pakują kilka dźwięków do jednego slotu i niczego innego nie przesuwają.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "chce szybkich hi-hatów"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4c": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "nest": {
        "label": "Nawiasy mogą być w nawiasach",
        "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"
      }
    },
    "edges": {
      "m-p": "pisze"
    },
    "groups": {
      "cyc": "jeden cykl = 2 s",
      "g2": "jeden slot = 0,5 s",
      "g4": "jeden slot = 0,5 s"
    },
    "steps": [
      {
        "title": "Cztery sloty po 0,5 s",
        "text": [
          "Linijka perkusji Mary <code>s(\"bd hh sd hh\")</code> ma cztery elementy, więc cykl 2 s jest pocięty na cztery równe sloty po 0,5 s.",
          "Mara chce dwóch szybkich hi-hatów tam, gdzie jest pierwsze <code>hh</code>. Jeśli dopisze jeszcze jedno <code>hh</code>, będzie pięć elementów i <b>każdy slot</b> skurczy się do 0,4 s. Werbel się przesunie."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Nawiasy trzymają to w jednym slocie",
        "text": [
          "Zamyka dwa hi-haty w <b>nawiasach kwadratowych</b>: <code>[hh hh]</code>. Nawiasy liczą się jako jeden element, więc nadal są cztery sloty po 0,5 s.",
          "Dwa hi-haty dzielą ten jeden slot: po 0,25 s."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd hh\""
        },
        "metrics": [
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Slot 2",
            "value": "0,5 s"
          },
          {
            "label": "Każdy hi-hat w nim",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "[hh hh]"
        ]
      },
      {
        "title": "Trzy w slocie też działają",
        "text": [
          "W ostatnim slocie pisze <code>[hh hh hh]</code>. To, co jest w nawiasach, to <b>podsekwencja</b>: mała sekwencja, która działa według tej samej reguły co cykl.",
          "Jej czas dzieli się po równo: 0,5 s ÷ 3 ≈ 0,167 s na hi-hat."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd [hh hh hh]\""
        },
        "metrics": [
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Slot 4",
            "value": "0,5 s"
          },
          {
            "label": "Każdy hi-hat w nim",
            "value": "≈ 0,167 s"
          }
        ],
        "flows": [
          "[hh hh hh]"
        ]
      },
      {
        "title": "Stopa i werbel się nie ruszyły",
        "text": [
          "Cykl mieści teraz siedem dźwięków, ale stopa nadal zaczyna się w 0 s, a werbel w 1 s.",
          "Nawiasy zmieniają czas tylko <b>wewnątrz</b> własnego slotu. Bit dookoła nich zostaje równy."
        ],
        "takeaway": "[a b] = kilka dźwięków w czasie jednego. Nic poza nawiasami się nie rusza.",
        "subs": {
          "s1": "start w 0 s",
          "s3": "start w 1 s"
        },
        "metrics": [
          {
            "label": "Dźwięki na cykl",
            "value": "7"
          },
          {
            "label": "Start bd",
            "value": "0 s"
          },
          {
            "label": "Start sd",
            "value": "1 s"
          }
        ]
      },
      {
        "title": "Nawiasy w nawiasach",
        "text": [
          "Nawiasy można <b>zagnieżdżać</b>: slot w slocie w slocie. W <code>\"bd [hh [hh hh]]\"</code> są dwa sloty po 1 s.",
          "Drugi dzieli się na pół, na 0,5 s i 0,5 s, a wewnętrzne nawiasy dzielą swoją część jeszcze raz: po 0,25 s."
        ],
        "takeaway": "Policz elementy na każdym poziomie i podziel czas tego poziomu po równo.",
        "metrics": [
          {
            "label": "Slot zewnętrzny",
            "value": "1 s"
          },
          {
            "label": "W nim",
            "value": "0,5 s"
          },
          {
            "label": "A w tym",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "W domyślnym tempie (cykl = 2 s), jak długi jest każdy werbel w s(\"bd [sd sd sd sd]\")?",
        "options": [
          "0,25 s: nawiasy to jeden slot 1 s, który dzielą cztery werble",
          "0,4 s: pięć dźwięków dzieli cykl 2 s",
          "0,5 s: cztery werble dzielą cykl 2 s",
          "1 s: każdy werbel dostaje cały slot nawiasów"
        ],
        "why": "Na górnym poziomie są dwa elementy, bd i nawiasy, więc każdy dostaje 1 s. Cztery werble dzielą tę 1 s po równo."
      },
      {
        "q": "Mara gra s(\"[bd sd] hh\"). Kiedy zaczyna się hi-hat?",
        "options": [
          "1 s od początku cyklu",
          "0,67 s od początku cyklu",
          "1,33 s od początku cyklu",
          "0,5 s od początku cyklu"
        ],
        "why": "Na górnym poziomie są dwa elementy, więc każdy slot ma 1 s. Nawiasy wypełniają pierwszą sekundę, a hh zaczyna się razem z drugim slotem."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "Gwiazdka przyspiesza, ukośnik zwalnia",
    "summary": "Mara podwaja hi-haty znakiem * i rozciąga czteronutową linię basu na 8 sekund znakiem /, nie ruszając tempa.",
    "nodes": {
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "grp": {
        "label": "\"[bd sd]*2\" gra jak \"bd sd bd sd\"",
        "sub": "cała grupa gra dwa razy na cykl: 0,5 s na dźwięk"
      },
      "n1": {
        "label": "c2",
        "sub": "cykl 1 · 2 s"
      },
      "n2": {
        "label": "c3",
        "sub": "cykl 2 · 2 s"
      },
      "n3": {
        "label": "eb2",
        "sub": "cykl 3 · 2 s"
      },
      "n4": {
        "label": "g2",
        "sub": "cykl 4 · 2 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "perkusja · jeden cykl = 2 s",
      "four": "bas · cztery cykle = 8 s"
    },
    "steps": [
      {
        "title": "Cztery sloty, a Mara chce więcej hi-hatów",
        "text": [
          "Linijka perkusji Mary <code>s(\"bd hh sd hh\")</code> ma cztery sloty po 0,5 s. Mara chce, żeby każdy hi-hat uderzał dwa razy.",
          "Dwa znaki zmieniają prędkość jednego elementu bez zmiany tempa setu. To <b>operatory prędkości</b>: <code>*</code> i <code>/</code>."
        ],
        "metrics": [
          {
            "label": "Jeden cykl",
            "value": "2 s"
          },
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "hh*2: dwa razy szybciej, ten sam slot",
        "text": [
          "Pisze <code>hh*2</code>. <b>Gwiazdka</b> znaczy „razy”: zagraj ten element 2 razy szybciej. Zostaje on we własnym slocie 0,5 s, więc mieszczą się tam dwa hi-haty po 0,25 s.",
          "Stopa i werbel się nie ruszają. <code>hh*2</code> brzmi tak samo jak <code>[hh hh]</code>, a pisania jest mniej."
        ],
        "metrics": [
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Slot hh*2",
            "value": "0,5 s"
          },
          {
            "label": "Każdy hi-hat",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Gwiazdka po nawiasach powtarza grupę",
        "text": [
          "Gwiazdka działa też na <b>grupę</b> w nawiasach kwadratowych. <code>\"[bd sd]*2\"</code> gra całą grupę dwa razy w jej slocie.",
          "Sama w cyklu gra bd sd bd sd: cztery dźwięki po 0,5 s."
        ],
        "metrics": [
          {
            "label": "Grupa",
            "value": "bd sd"
          },
          {
            "label": "Razy na cykl",
            "value": "2"
          },
          {
            "label": "Każdy dźwięk",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Ukośnik rozciąga grupę na kilka cykli",
        "text": [
          "Dla basu Mara chce czegoś odwrotnego: wolno. Samo <code>[c2 c3 eb2 g2]</code> zmieściłoby się w jednym cyklu, 0,5 s na nutę.",
          "<b>Ukośnik</b> dzieli prędkość. Z <code>/4</code> grupa zajmuje 4 cykle, czyli 8 s. Każdy cykl gra jedną nutę, długą na 2 s."
        ],
        "takeaway": "Ukośnik to sposób, żeby jeden pattern był dłuższy niż cykl.",
        "metrics": [
          {
            "label": "Bez /4",
            "value": "0,5 s na nutę"
          },
          {
            "label": "Z /4",
            "value": "2 s na nutę"
          },
          {
            "label": "Pętla basu",
            "value": "8 s"
          }
        ]
      },
      {
        "title": "Dwie prędkości, jeden zegar",
        "text": [
          "Obie linijki grają razem. Perkusja powtarza się co 2 s. Bas potrzebuje 8 s, żeby wrócić na początek, czyli czterech pętli perkusji.",
          "Zegar ani razu się nie zmienił. <code>*</code> i <code>/</code> zmieniają <b>lokalną prędkość</b> elementu, do którego są doczepione, i nic więcej."
        ],
        "takeaway": "x*2: dwa razy szybciej w swoim slocie. [x y]/4: cztery razy wolniej, rozłożone na 4 cykle.",
        "metrics": [
          {
            "label": "Pętla perkusji",
            "value": "2 s"
          },
          {
            "label": "Pętla basu",
            "value": "8 s"
          },
          {
            "label": "Tempo",
            "value": "bez zmian"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "W domyślnym tempie (cykl = 2 s), jak długi jest każdy hi-hat w s(\"hh*4 sd\")?",
        "options": [
          "0,25 s: slot ma 1 s i mieści cztery hi-haty",
          "0,5 s: cztery hi-haty dzielą cykl 2 s",
          "0,4 s: pięć dźwięków dzieli cykl 2 s",
          "1 s: każdy hi-hat dostaje cały slot"
        ],
        "why": "Są dwa elementy, więc każdy slot ma 1 s. Gwiazdka gra hh cztery razy we własnym slocie: 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara gra note(\"[c2 g2]/2\"). Jak długo trwa c2 i po jakim czasie pattern się powtarza?",
        "options": [
          "c2 trwa 2 s, a pattern powtarza się co 4 s",
          "c2 trwa 1 s, a pattern powtarza się co 2 s",
          "c2 trwa 0,5 s, a pattern powtarza się co 1 s",
          "c2 trwa 4 s, a pattern powtarza się co 8 s"
        ],
        "why": "Grupa wypełniłaby jeden cykl (1 s na nutę). /2 robi ją dwa razy wolniejszą: jedna nuta na cykl 2 s, 4 s na obie."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Nawiasy ostre grają na zmianę",
    "summary": "Mara chce werbla w jednym takcie i clapa w następnym. Nawiasy ostre grają jeden element na cykl, więc pętla się wydłuża, a bit trzyma swoją prędkość.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "r1c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r1c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r1c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r1c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r2c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c3": {
        "label": "cp",
        "sub": "0,5 s"
      },
      "r2c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r3c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r3c4": {
        "label": "hh",
        "sub": "0,5 s"
      }
    },
    "edges": {},
    "groups": {
      "g1": "cykl 1 · 0–2 s",
      "g2": "cykl 2 · 2–4 s",
      "g3": "cykl 3 · 4–6 s"
    },
    "steps": [
      {
        "title": "Każdy cykl jest taki sam",
        "text": [
          "Linijka perkusji Mary <code>s(\"bd hh sd hh\")</code> gra w każdym cyklu te same cztery dźwięki. Mara chce, żeby trzeci slot się zmieniał: werbel w jednym cyklu, clap (<code>cp</code>) w następnym.",
          "Dopisanie <code>cp</code> jako piątego elementu tego nie da. Ścisnęłoby pięć dźwięków w każdym cyklu. Potrzebuje <b>zmienności w czasie</b>."
        ],
        "metrics": [
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          },
          {
            "label": "Powtarza się co",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "Nawiasy ostre: jeden slot, kilku kandydatów",
        "text": [
          "Pisze <code>\"bd hh &lt;sd cp&gt; hh\"</code>. <b>Nawiasy ostre</b> liczą się jako jeden element, więc nadal są cztery sloty po 0,5 s.",
          "W środku gra tylko jeden element na cykl. W cyklu 1 to pierwszy: <code>sd</code>."
        ],
        "subs": {
          "pat": "\"bd hh <sd cp> hh\""
        },
        "metrics": [
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          },
          {
            "label": "Cykl 1 gra",
            "value": "sd"
          }
        ],
        "callout": "cykl 1 wybiera sd"
      },
      {
        "title": "Cykl 2 gra clap",
        "text": [
          "Dwie sekundy później cykl zaczyna się od nowa, a nawiasy ostre przechodzą do drugiego elementu: <code>cp</code>.",
          "Elementy grają <b>na zmianę</b>, jeden na cykl. Stopa i hi-haty są takie same jak wcześniej, a każdy slot ma nadal 0,5 s."
        ],
        "metrics": [
          {
            "label": "Sloty",
            "value": "4"
          },
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          },
          {
            "label": "Cykl 2 gra",
            "value": "cp"
          }
        ],
        "flows": [
          "następny"
        ]
      },
      {
        "title": "Cykl 3 zaczyna listę od nowa",
        "text": [
          "Lista ma tylko dwa elementy, więc w cyklu 3 <b>zawija się</b> do pierwszego: werbel wraca.",
          "Cykle nieparzyste grają sd, parzyste grają cp. Pełna pętla ma teraz 2 cykle, czyli 4 s."
        ],
        "takeaway": "&lt;a b&gt; gra a w jednym cyklu i b w następnym, a potem zaczyna od nowa.",
        "metrics": [
          {
            "label": "Cykl 3 gra",
            "value": "sd"
          },
          {
            "label": "Powtarza się co",
            "value": "2 cykle = 4 s"
          }
        ],
        "flows": [
          "następny"
        ]
      },
      {
        "title": "Dłuższa pętla, ta sama prędkość",
        "text": [
          "Porównaj kolumny. Stopa, hi-haty i trzeci slot zaczynają się w tych samych momentach każdego cyklu. <b>Tempo</b> w ogóle się nie zmieniło.",
          "Trzeci element, jak w <code>&lt;sd cp oh&gt;</code>, też niczego by nie przyspieszył. Pętla miałaby 3 cykle, czyli 6 s."
        ],
        "takeaway": "Nawiasy kwadratowe przyspieszają dźwięki. Nawiasy ostre wydłużają pętlę.",
        "subs": {
          "r1c1": "start w 0 s",
          "r2c1": "start w 2 s",
          "r3c1": "start w 4 s"
        },
        "metrics": [
          {
            "label": "Każdy slot",
            "value": "0,5 s"
          },
          {
            "label": "<sd cp>",
            "value": "pętla 4 s"
          },
          {
            "label": "<sd cp oh>",
            "value": "pętla 6 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara gra s(\"hh <bd sd cp>\"). Które dźwięki gra cykl 4?",
        "options": [
          "hh, potem bd: lista trzech elementów zaczyna się od nowa",
          "hh, potem cp: ostatni element gra dalej",
          "tylko hh: lista się skończyła",
          "hh, bd, sd i cp, wszystko w jednym cyklu"
        ],
        "why": "Nawiasy ostre grają jeden element na cykl i się zawijają. Cykle 1, 2, 3 grają bd, sd, cp, więc cykl 4 to znowu bd."
      },
      {
        "q": "Zmienia s(\"bd <sd cp>\") na s(\"bd <sd cp oh rim>\"). Co się dzieje z długością każdego dźwięku?",
        "options": [
          "Nic: nadal po 1 s. Rośnie tylko pełna pętla, z 4 s do 8 s",
          "Każdy dźwięk robi się krótszy, bo pięć dźwięków dzieli cykl",
          "Cykl rośnie do 8 s, więc każdy dźwięk się wydłuża",
          "bd ma nadal 1 s, a cztery pozostałe dźwięki dzielą drugą połowę, po 0,25 s"
        ],
        "why": "Nawiasy ostre to jeden element, cokolwiek zawierają. Dwa elementy to dwa sloty po 1 s. Dodawanie kandydatów dodaje tylko cykle do pętli."
      }
    ]
  }
});
