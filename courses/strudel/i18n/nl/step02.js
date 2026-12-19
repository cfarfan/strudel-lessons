// Nederlands: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Vierkante haken delen één vak",
    "summary": "Mara wil snelle hi-hats tussen haar kick en snare. Vierkante haken proppen meerdere geluiden in één vak zonder iets anders te verschuiven.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "wil snelle hats"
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
        "label": "Haken kunnen binnen haken staan",
        "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"
      }
    },
    "edges": {
      "m-p": "typt"
    },
    "groups": {
      "cyc": "één cyclus = 2 s",
      "g2": "één vak = 0,5 s",
      "g4": "één vak = 0,5 s"
    },
    "steps": [
      {
        "title": "Vier vakken van 0,5 s",
        "text": [
          "Mara's drumregel <code>s(\"bd hh sd hh\")</code> heeft vier items, dus de cyclus van 2 s wordt in vier gelijke vakken van 0,5 s geknipt.",
          "Ze wil twee snelle hi-hats op de plek van de eerste <code>hh</code>. Typt ze één <code>hh</code> erbij, dan zijn er vijf items en krimpt <b>elk vak</b> naar 0,4 s. De snare verschuift."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Elk vak",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Met haken blijft het één vak",
        "text": [
          "Ze zet twee hats tussen <b>vierkante haken</b>: <code>[hh hh]</code>. De haken tellen als één item, dus er zijn nog steeds vier vakken van 0,5 s.",
          "De twee hats delen dat ene vak: elk 0,25 s."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd hh\""
        },
        "metrics": [
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Vak 2",
            "value": "0,5 s"
          },
          {
            "label": "Elke hat erin",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "[hh hh]"
        ]
      },
      {
        "title": "Drie in een vak kan ook",
        "text": [
          "In het laatste vak schrijft ze <code>[hh hh hh]</code>. Wat tussen de haken staat is een <b>subreeks</b>: een kleine reeks die dezelfde regel volgt als de cyclus.",
          "De tijd wordt gelijk verdeeld: 0,5 s ÷ 3 ≈ 0,167 s per hat."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd [hh hh hh]\""
        },
        "metrics": [
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Vak 4",
            "value": "0,5 s"
          },
          {
            "label": "Elke hat erin",
            "value": "≈ 0,167 s"
          }
        ],
        "flows": [
          "[hh hh hh]"
        ]
      },
      {
        "title": "Kick en snare zijn niet verschoven",
        "text": [
          "De cyclus bevat nu zeven geluiden, maar de kick begint nog steeds op 0 s en de snare op 1 s.",
          "Haken veranderen de tijd alleen <b>binnen</b> hun eigen vak. De beat eromheen blijft strak."
        ],
        "takeaway": "[a b] = meerdere geluiden in de tijd van één. Buiten de haken verschuift niets.",
        "subs": {
          "s1": "begint op 0 s",
          "s3": "begint op 1 s"
        },
        "metrics": [
          {
            "label": "Geluiden per cyclus",
            "value": "7"
          },
          {
            "label": "bd begint",
            "value": "0 s"
          },
          {
            "label": "sd begint",
            "value": "1 s"
          }
        ]
      },
      {
        "title": "Haken binnen haken",
        "text": [
          "Haken kun je <b>nesten</b>: een vak in een vak in een vak. In <code>\"bd [hh [hh hh]]\"</code> zijn er twee vakken van 1 s.",
          "Het tweede wordt gehalveerd in 0,5 s en 0,5 s, en de binnenste haken halveren hun deel nog eens: elk 0,25 s."
        ],
        "takeaway": "Tel de items op elk niveau en verdeel de tijd van dat niveau gelijk.",
        "metrics": [
          {
            "label": "Buitenste vak",
            "value": "1 s"
          },
          {
            "label": "Daarbinnen",
            "value": "0,5 s"
          },
          {
            "label": "En daarbinnen",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hoe lang duurt elke snare in s(\"bd [sd sd sd sd]\") in het standaardtempo (cyclus = 2 s)?",
        "options": [
          "0,25 s: de haken zijn één vak van 1 s, gedeeld door vier snares",
          "0,4 s: vijf geluiden delen de cyclus van 2 s",
          "0,5 s: vier snares delen de cyclus van 2 s",
          "1 s: elke snare krijgt het hele vak van de haken"
        ],
        "why": "Het bovenste niveau heeft twee items, bd en de haken, dus elk krijgt 1 s. De vier snares verdelen die 1 s gelijk."
      },
      {
        "q": "Mara speelt s(\"[bd sd] hh\"). Wanneer begint de hi-hat?",
        "options": [
          "1 s na het begin van de cyclus",
          "0,67 s na het begin van de cyclus",
          "1,33 s na het begin van de cyclus",
          "0,5 s na het begin van de cyclus"
        ],
        "why": "Er zijn twee items op het bovenste niveau, dus elk vak is 1 s. De haken vullen de eerste seconde, en hh begint met het tweede vak."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "Ster versnelt, slash vertraagt",
    "summary": "Mara verdubbelt haar hi-hats met * en rekt een baslijn van vier noten uit over 8 seconden met /, zonder aan het tempo te komen.",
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
        "label": "\"[bd sd]*2\" speelt als \"bd sd bd sd\"",
        "sub": "de hele groep loopt twee keer per cyclus: 0,5 s per geluid"
      },
      "n1": {
        "label": "c2",
        "sub": "cyclus 1 · 2 s"
      },
      "n2": {
        "label": "c3",
        "sub": "cyclus 2 · 2 s"
      },
      "n3": {
        "label": "eb2",
        "sub": "cyclus 3 · 2 s"
      },
      "n4": {
        "label": "g2",
        "sub": "cyclus 4 · 2 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "drums · één cyclus = 2 s",
      "four": "bas · vier cycli = 8 s"
    },
    "steps": [
      {
        "title": "Vier vakken, en Mara wil meer hats",
        "text": [
          "Mara's drumregel <code>s(\"bd hh sd hh\")</code> heeft vier vakken van 0,5 s. Ze wil dat elke hi-hat twee keer slaat.",
          "Twee tekens veranderen de snelheid van één item zonder het tempo van de set te veranderen. Het zijn de <b>snelheidsoperatoren</b>: <code>*</code> en <code>/</code>."
        ],
        "metrics": [
          {
            "label": "Eén cyclus",
            "value": "2 s"
          },
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Elk vak",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "hh*2: twee keer zo snel, zelfde vak",
        "text": [
          "Ze typt <code>hh*2</code>. De <b>ster</b> betekent \"keer\": speel dit item 2 keer zo snel. Het blijft in zijn eigen vak van 0,5 s, dus daar passen twee hats van 0,25 s.",
          "Kick en snare verschuiven niet. <code>hh*2</code> klinkt hetzelfde als <code>[hh hh]</code>, met minder typwerk."
        ],
        "metrics": [
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Vak van hh*2",
            "value": "0,5 s"
          },
          {
            "label": "Elke hat",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Een ster na haken herhaalt de groep",
        "text": [
          "De ster werkt ook op een <b>groep</b> tussen vierkante haken. <code>\"[bd sd]*2\"</code> speelt de hele groep twee keer in zijn vak.",
          "Alleen in een cyclus speelt hij bd sd bd sd: vier geluiden van 0,5 s."
        ],
        "metrics": [
          {
            "label": "Groep",
            "value": "bd sd"
          },
          {
            "label": "Keer per cyclus",
            "value": "2"
          },
          {
            "label": "Elk geluid",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Een slash rekt een groep uit over cycli",
        "text": [
          "Voor de bas wil Mara het omgekeerde: langzaam. <code>[c2 c3 eb2 g2]</code> alleen zou in één cyclus passen, 0,5 s per noot.",
          "De <b>slash</b> deelt de snelheid. Met <code>/4</code> duurt de groep 4 cycli, dus 8 s. Elke cyclus speelt één noot van 2 s."
        ],
        "takeaway": "Met een slash wordt één pattern langer dan een cyclus.",
        "metrics": [
          {
            "label": "Zonder /4",
            "value": "0,5 s per noot"
          },
          {
            "label": "Met /4",
            "value": "2 s per noot"
          },
          {
            "label": "Basloop",
            "value": "8 s"
          }
        ]
      },
      {
        "title": "Twee snelheden, één klok",
        "text": [
          "De twee regels spelen samen. De drums herhalen elke 2 s. De bas heeft 8 s nodig om rond te komen, dat zijn vier drumloops.",
          "De klok is nooit veranderd. <code>*</code> en <code>/</code> veranderen de <b>lokale snelheid</b> van het item waar ze aan vastzitten, en verder niets."
        ],
        "takeaway": "x*2: twee keer zo snel in zijn vak. [x y]/4: vier keer zo langzaam, verdeeld over 4 cycli.",
        "metrics": [
          {
            "label": "Drumloop",
            "value": "2 s"
          },
          {
            "label": "Basloop",
            "value": "8 s"
          },
          {
            "label": "Tempo",
            "value": "onveranderd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hoe lang duurt elke hi-hat in s(\"hh*4 sd\") in het standaardtempo (cyclus = 2 s)?",
        "options": [
          "0,25 s: het vak is 1 s en bevat vier hats",
          "0,5 s: vier hats delen de cyclus van 2 s",
          "0,4 s: vijf geluiden delen de cyclus van 2 s",
          "1 s: elke hat krijgt het hele vak"
        ],
        "why": "Er zijn twee items, dus elk vak is 1 s. De ster speelt hh vier keer binnen zijn eigen vak: 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara speelt note(\"[c2 g2]/2\"). Hoe lang duurt c2, en na hoe lang herhaalt het pattern?",
        "options": [
          "c2 duurt 2 s, en het pattern herhaalt elke 4 s",
          "c2 duurt 1 s, en het pattern herhaalt elke 2 s",
          "c2 duurt 0,5 s, en het pattern herhaalt elke 1 s",
          "c2 duurt 4 s, en het pattern herhaalt elke 8 s"
        ],
        "why": "De groep zou één cyclus vullen (1 s per noot). /2 maakt hem twee keer zo langzaam: één noot per cyclus van 2 s, 4 s voor allebei."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Punthaken wisselen elkaar af",
    "summary": "Mara wil een snare in de ene maat en een clap in de volgende. Punthaken spelen één item per cyclus, dus de loop wordt langer en de beat houdt zijn snelheid.",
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
      "g1": "cyclus 1 · 0–2 s",
      "g2": "cyclus 2 · 2–4 s",
      "g3": "cyclus 3 · 4–6 s"
    },
    "steps": [
      {
        "title": "Elke cyclus is hetzelfde",
        "text": [
          "Mara's drumregel <code>s(\"bd hh sd hh\")</code> speelt in elke cyclus dezelfde vier geluiden. Ze wil dat het derde vak verandert: een snare in de ene cyclus, een clap (<code>cp</code>) in de volgende.",
          "<code>cp</code> als vijfde item typen doet dat niet. Dan worden er vijf geluiden in elke cyclus geperst. Ze heeft <b>variatie in de tijd</b> nodig."
        ],
        "metrics": [
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Elk vak",
            "value": "0,5 s"
          },
          {
            "label": "Herhaalt elke",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "Punthaken: één vak, meerdere kandidaten",
        "text": [
          "Ze schrijft <code>\"bd hh &lt;sd cp&gt; hh\"</code>. De <b>punthaken</b> tellen als één item, dus er zijn nog steeds vier vakken van 0,5 s.",
          "Daarbinnen speelt maar één item per cyclus. In cyclus 1 is dat het eerste: <code>sd</code>."
        ],
        "subs": {
          "pat": "\"bd hh <sd cp> hh\""
        },
        "metrics": [
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Elk vak",
            "value": "0,5 s"
          },
          {
            "label": "Cyclus 1 speelt",
            "value": "sd"
          }
        ],
        "callout": "cyclus 1 kiest sd"
      },
      {
        "title": "Cyclus 2 speelt de clap",
        "text": [
          "Twee seconden later begint de cyclus opnieuw, en de punthaken gaan door naar hun tweede item: <code>cp</code>.",
          "De items <b>wisselen elkaar af</b>, één per cyclus. Kick en hats zijn hetzelfde als eerst, en elk vak is nog steeds 0,5 s."
        ],
        "metrics": [
          {
            "label": "Vakken",
            "value": "4"
          },
          {
            "label": "Elk vak",
            "value": "0,5 s"
          },
          {
            "label": "Cyclus 2 speelt",
            "value": "cp"
          }
        ],
        "flows": [
          "volgende"
        ]
      },
      {
        "title": "Cyclus 3 begint de lijst opnieuw",
        "text": [
          "De lijst heeft maar twee items, dus in cyclus 3 <b>begint hij weer vooraan</b>: de snare is terug.",
          "Oneven cycli spelen sd, even cycli spelen cp. De hele loop is nu 2 cycli lang, dus 4 s."
        ],
        "takeaway": "&lt;a b&gt; speelt a in de ene cyclus en b in de volgende, en begint dan opnieuw.",
        "metrics": [
          {
            "label": "Cyclus 3 speelt",
            "value": "sd"
          },
          {
            "label": "Herhaalt elke",
            "value": "2 cycli = 4 s"
          }
        ],
        "flows": [
          "volgende"
        ]
      },
      {
        "title": "Langere loop, zelfde snelheid",
        "text": [
          "Vergelijk de kolommen. Kick, hats en het derde vak beginnen in elke cyclus op dezelfde momenten. Het <b>tempo</b> is helemaal niet veranderd.",
          "Een derde item, zoals in <code>&lt;sd cp oh&gt;</code>, maakt ook niets sneller. De loop wordt dan 3 cycli lang, 6 s."
        ],
        "takeaway": "Vierkante haken maken geluiden sneller. Punthaken maken de loop langer.",
        "subs": {
          "r1c1": "begint op 0 s",
          "r2c1": "begint op 2 s",
          "r3c1": "begint op 4 s"
        },
        "metrics": [
          {
            "label": "Elk vak",
            "value": "0,5 s"
          },
          {
            "label": "<sd cp>",
            "value": "loop van 4 s"
          },
          {
            "label": "<sd cp oh>",
            "value": "loop van 6 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt s(\"hh <bd sd cp>\"). Welke geluiden speelt cyclus 4?",
        "options": [
          "hh, dan bd: de lijst van drie begint opnieuw",
          "hh, dan cp: het laatste item blijft spelen",
          "alleen hh: de lijst is op",
          "hh, bd, sd en cp, allemaal in één cyclus"
        ],
        "why": "Punthaken spelen één item per cyclus en beginnen daarna weer vooraan. Cycli 1, 2, 3 spelen bd, sd, cp, dus cyclus 4 is weer bd."
      },
      {
        "q": "Ze verandert s(\"bd <sd cp>\") in s(\"bd <sd cp oh rim>\"). Wat gebeurt er met de lengte van elk geluid?",
        "options": [
          "Niets: nog steeds elk 1 s. Alleen de hele loop groeit, van 4 s naar 8 s",
          "Elk geluid wordt korter, omdat vijf geluiden de cyclus delen",
          "De cyclus groeit naar 8 s, dus elk geluid wordt langer",
          "bd blijft 1 s, en de vier andere geluiden delen de tweede helft, elk 0,25 s"
        ],
        "why": "De punthaken zijn één item, wat er ook in staat. Twee items betekent twee vakken van 1 s; meer kandidaten voegen alleen cycli toe aan de loop."
      }
    ]
  }
});
