// Nederlands: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Eén naam, veel opnames",
    "summary": "Mara's hi-hat klinkt bij elke slag hetzelfde. De naam hh is een genummerde lijst opnames: een nummer kiest er één, en .bank() wisselt de hele drummachine.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*4\")"
      },
      "s0": {
        "label": "hh:0",
        "sub": "opname 1",
        "tag": "sample"
      },
      "s1": {
        "label": "hh:1",
        "sub": "opname 2",
        "tag": "sample"
      },
      "s2": {
        "label": "hh:2",
        "sub": "opname 3",
        "tag": "sample"
      },
      "s3": {
        "label": "hh:3",
        "sub": "opname 4",
        "tag": "sample"
      },
      "out": {
        "label": "Speakers",
        "sub": "dezelfde hat, 4 keer",
        "tag": "audio"
      },
      "bank": {
        "label": "bank + _ + naam",
        "sub": "hh wordt RolandTR909_hh"
      }
    },
    "edges": {},
    "groups": {
      "list": "RolandTR909_hh · 4 opnames"
    },
    "steps": [
      {
        "title": "Een geluidsnaam is een lijst",
        "text": [
          "Mara's TR909-hi-hat, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, klinkt bij elke slag identiek. Hij speelt één <b>sample</b>, een korte audio-opname, vier keer.",
          "Maar de naam <code>hh</code> wijst niet naar één bestand. Hij wijst naar een genummerde lijst van 4 opnames, en tot nu toe hoort ze alleen nummer 0."
        ],
        "metrics": [
          {
            "label": "Opnames in de lijst",
            "value": "4"
          },
          {
            "label": "Gebruikt",
            "value": "1"
          }
        ],
        "flows": [
          "hh",
          "hh:0"
        ]
      },
      {
        "title": "Een dubbele punt en een nummer kiezen een andere",
        "text": [
          "Ze schrijft <code>hh:2</code>. Het deel na de dubbele punt is het <b>samplenummer</b>: welke opname uit de lijst er speelt. Tellen begint bij 0, dus <code>hh:2</code> is de derde.",
          "Met <code>\"hh hh:2 hh hh:2\"</code> wisselen de hats tussen twee opnames."
        ],
        "subs": {
          "pat": "s(\"hh hh:2 hh hh:2\")",
          "out": "twee verschillende hats"
        },
        "metrics": [
          {
            "label": "Opnames in de lijst",
            "value": "4"
          },
          {
            "label": "Gebruikt",
            "value": "2"
          }
        ],
        "flows": [
          "hh",
          null,
          "hh:2",
          null
        ]
      },
      {
        "title": "n() maakt van de nummers een eigen pattern",
        "text": [
          "Steeds opnieuw <code>hh:</code> typen wordt lang. De functie <b>n</b> bevat alleen de nummers: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Vier nummers, vier vakken van 0,5 s, vier verschillende opnames. De nummers kunnen haken, sterren en punthaken gebruiken, net als elk pattern."
        ],
        "takeaway": "s() kiest de lijst. n() kiest het item in de lijst.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "vier verschillende hats"
        },
        "metrics": [
          {
            "label": "Opnames in de lijst",
            "value": "4"
          },
          {
            "label": "Gebruikt",
            "value": "4"
          }
        ],
        "flows": [
          "n 0",
          null,
          "n 1",
          null,
          "n 2",
          null,
          "n 3",
          null
        ]
      },
      {
        "title": "Een nummer voorbij het eind begint opnieuw",
        "text": [
          "En als Mara om <code>n(\"4\")</code> vraagt? De lijst stopt bij 3. Strudel klaagt niet: het nummer <b>begint weer vooraan</b>.",
          "Met 4 opnames speelt 4 hetzelfde bestand als 0, en 5 hetzelfde als 1."
        ],
        "subs": {
          "pat": "n(\"4\").s(\"hh\")",
          "out": "weer de eerste hat"
        },
        "metrics": [
          {
            "label": "Gevraagd",
            "value": "n 4"
          },
          {
            "label": "Speelt",
            "value": "hh:0"
          }
        ],
        "flows": [
          "n 4",
          "hh:0"
        ],
        "callout": "4 wordt weer 0"
      },
      {
        "title": ".bank() wisselt de hele drummachine",
        "text": [
          "Waar kwam deze lijst vandaan? <code>.bank(\"RolandTR909\")</code> zet de naam van de machine en een underscore voor elke geluidsnaam. <code>hh</code> wordt <code>RolandTR909_hh</code>, en <code>bd</code> wordt <code>RolandTR909_bd</code>.",
          "Een <b>bank</b> is de set lijsten van één drummachine. Verander dat ene woord en elke drum in het pattern verandert mee."
        ],
        "takeaway": "Naam = welke lijst. Nummer = welke opname. Bank = welke drummachine.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "vier TR909-hats"
        },
        "metrics": [
          {
            "label": "hh",
            "value": "RolandTR909_hh"
          },
          {
            "label": "bd",
            "value": "RolandTR909_bd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "De lijst RolandTR909_hh heeft 4 opnames. Mara speelt n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Welke opname speelt de zesde slag (n = 5)?",
        "options": [
          "De tweede, dezelfde als n = 1",
          "Geen: een nummer voorbij het eind is stil",
          "De laatste, dezelfde als n = 3",
          "De eerste, dezelfde als n = 0"
        ],
        "why": "Nummers voorbij het eind beginnen weer vooraan. Met 4 opnames is 4 hetzelfde als 0 en 5 hetzelfde als 1."
      },
      {
        "q": "Ze speelt s(\"sd\").bank(\"RolandTR808\"). Wat is de volledige naam van het geluid dat Strudel opzoekt?",
        "options": [
          "RolandTR808_sd",
          "sd_RolandTR808",
          "RolandTR808:sd",
          "sd:808"
        ],
        "why": "bank zet de naam van de drummachine en een underscore voor de geluidsnaam. De dubbele punt is voor samplenummers."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Samples downloaden de eerste keer dat ze spelen",
    "summary": "Mara zet een gloednieuwe drumbreak in voor haar publiek en de eerste slag is stil. Audiobestanden worden bij het eerste gebruik opgehaald, dus ze leert nieuwe geluiden vooraf één keer zacht te spelen.",
    "nodes": {
      "editor": {
        "label": "Code-editor",
        "sub": "live op het podium",
        "tag": "REPL"
      },
      "map": {
        "label": "Samplemap",
        "sub": "alleen namen + URL's"
      },
      "repo": {
        "label": "GitHub-repo",
        "sub": "tidalcycles/dirt-samples"
      },
      "cache": {
        "label": "Geladen audio",
        "sub": "breaks165, in het geheugen",
        "tag": "cache"
      },
      "out": {
        "label": "Speakers",
        "sub": "de housebeat",
        "tag": "audio"
      }
    },
    "edges": {
      "e-m": "samples(…)",
      "m-r": "strudel.json",
      "e-o": "slagen",
      "r-c": "audiobestand"
    },
    "steps": [
      {
        "title": "Aan het begin is er alleen een map geladen",
        "text": [
          "Voor haar set voegt Mara een bibliotheek toe: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel haalt één klein bestand uit die repo op, <code>strudel.json</code>.",
          "Het is een <b>samplemap</b>: een lijst geluidsnamen met de URL van elk audiobestand. Er is nog geen audio gedownload."
        ],
        "metrics": [
          {
            "label": "Map geladen",
            "value": "ja"
          },
          {
            "label": "Audiobestanden geladen",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "strudel.json"
        ]
      },
      {
        "title": "Een nieuw geluid, voor het publiek",
        "text": [
          "Na tien minuten typt ze <code>s(\"breaks165\")</code>, een drumbreak uit die bibliotheek, en drukt op Ctrl+Enter.",
          "Strudel vindt de naam in de map en vraagt de repo nu pas om het audiobestand. Dit is <b>lazy loading</b>: er wordt niets opgehaald tot het nodig is."
        ],
        "labels": {
          "e-m": "opzoeken",
          "m-r": "ophalen"
        },
        "metrics": [
          {
            "label": "Audiobestanden geladen",
            "value": "0"
          },
          {
            "label": "breaks165",
            "value": "bezig met downloaden"
          }
        ],
        "flows": [
          "breaks165?",
          "GET bestand"
        ]
      },
      {
        "title": "De eerste slag is stil",
        "text": [
          "De klok wacht niet op downloads. Stel dat het bestand er 0,8 s over doet via de wifi van de zaal. De eerste slag van de break moest meteen komen, en er was niets om te spelen.",
          "Dat is de <b>eerste-slag-valkuil</b>: de grote entree die Mara had gepland is een gat in de muziek."
        ],
        "subs": {
          "out": "beat, geen break"
        },
        "metrics": [
          {
            "label": "Download",
            "value": "0,8 s"
          },
          {
            "label": "Eerste slag",
            "value": "stil"
          }
        ],
        "flows": [
          "breaks165"
        ]
      },
      {
        "title": "Eenmaal geladen blijft het geladen",
        "text": [
          "Het bestand komt binnen en Strudel houdt het in het geheugen. Vanaf de volgende slag speelt de break op tijd, elke keer.",
          "Elk geluid wordt <b>één keer geladen</b>. Alleen het allereerste gebruik betaalt voor de download."
        ],
        "subs": {
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "Audiobestanden geladen",
            "value": "1"
          },
          {
            "label": "Volgende slagen",
            "value": "op tijd"
          }
        ],
        "flows": [
          null,
          "breaks165"
        ]
      },
      {
        "title": "De oplossing: speel het zacht voordat je het nodig hebt",
        "text": [
          "Dus doet Mara een <b>warming-up</b>. Een minuut voor de entree voegt ze de break toe met <code>.gain(0.05)</code>, bijna onhoorbaar. De download gebeurt terwijl niemand erop let.",
          "Als het moment daar is, zet ze de gain omhoog. Het bestand zit al in het geheugen, en de eerste luide slag komt aan."
        ],
        "takeaway": "Een nieuwe sample kan zijn eerste slag missen. Speel hem één keer zacht, vóór het moment dat telt.",
        "subs": {
          "cache": "breaks165, vroeg klaar",
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "Gain bij warming-up",
            "value": "0.05"
          },
          {
            "label": "Eerste luide slag",
            "value": "op tijd"
          }
        ],
        "flows": [
          "breaks165",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara's set gebruikt een kick die ze de hele avond al speelt en een vocal-sample die ze nog nooit heeft gestart. Welke eerste slag kan stil blijven?",
        "options": [
          "De vocal: het audiobestand wordt pas gedownload als hij voor het eerst speelt",
          "De kick: bestanden die vaak worden gebruikt, worden uit het geheugen gehaald",
          "Allebei: elke slag downloadt zijn bestand opnieuw",
          "Geen van beide: alle audio wordt gedownload als de pagina opent"
        ],
        "why": "Aan het begin is alleen de map met namen en URL's geladen. Elk audiobestand wordt bij het eerste gebruik opgehaald en daarna bewaard, dus alleen geluiden die nog nooit speelden lopen risico."
      },
      {
        "q": "Wat downloadt samples('github:tidalcycles/dirt-samples') als Mara het uitvoert?",
        "options": [
          "Eén bestand, strudel.json, dat geluidsnamen aan audio-URL's koppelt",
          "Elk audiobestand in de repository",
          "Alleen de audiobestanden die haar code noemt",
          "Niets, tot het eerste geluid wordt gespeeld"
        ],
        "why": "samples() laadt een map. De audio achter elke naam blijft op de server tot een pattern die naam voor het eerst speelt."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Knip een lange sample in speelbare stukken",
    "summary": "Mara heeft een opgenomen drumbreak en wil er haar eigen ritme uit halen. slice knipt de opname in 8 genummerde stukken, en een nummerpattern speelt ze in een nieuwe volgorde.",
    "nodes": {
      "brk": {
        "label": "breaks165",
        "sub": "één lange drumopname",
        "tag": "sample"
      },
      "cut": {
        "label": ".slice(8, \"…\")",
        "sub": "knipt, speelt dan op nummer",
        "tag": "functie"
      },
      "b0": {
        "label": "0",
        "sub": "stuk"
      },
      "b1": {
        "label": "1",
        "sub": "stuk"
      },
      "b2": {
        "label": "2",
        "sub": "stuk"
      },
      "b3": {
        "label": "3",
        "sub": "stuk"
      },
      "b4": {
        "label": "4",
        "sub": "stuk"
      },
      "b5": {
        "label": "5",
        "sub": "stuk"
      },
      "b6": {
        "label": "6",
        "sub": "stuk"
      },
      "b7": {
        "label": "7",
        "sub": "stuk"
      },
      "c0": {
        "label": "0",
        "sub": "op 0 s"
      },
      "c1": {
        "label": "3",
        "sub": "op 0,25 s"
      },
      "c2": {
        "label": "2",
        "sub": "op 0,5 s"
      },
      "c3": {
        "label": "1",
        "sub": "op 0,75 s"
      },
      "c4": {
        "label": "4",
        "sub": "op 1 s"
      },
      "c5": {
        "label": "7",
        "sub": "op 1,25 s"
      },
      "c6": {
        "label": "6",
        "sub": "op 1,5 s"
      },
      "c7": {
        "label": "5",
        "sub": "op 1,75 s"
      },
      "tip": {
        "label": "De volgorde is een gewoon pattern",
        "sub": "rusten, haken en * werken: \"0 ~ 0 3 [4 4] 7 6 ~\""
      }
    },
    "edges": {
      "b-c": "in 8 geknipt"
    },
    "groups": {
      "gb": "de opname, in 8 gelijke stukken geknipt",
      "gc": "één cyclus = 2 s"
    },
    "steps": [
      {
        "title": "Eén lange opname",
        "text": [
          "Uit de samplebibliotheek laadt Mara <code>breaks165</code>, een <b>drumbreak</b>: een drummer die een heel pattern van kicks, snares en hats speelt, opgenomen als één lange sample.",
          "<code>s(\"breaks165\")</code> start die opname één keer per cyclus vanaf het begin. Ze kan het ritme van de drummer alleen nemen zoals het is."
        ],
        "metrics": [
          {
            "label": "Samples",
            "value": "1"
          },
          {
            "label": "Stukken die ze kan spelen",
            "value": "1"
          }
        ]
      },
      {
        "title": "slice(8) knipt hem in 8 stukken",
        "text": [
          "Ze koppelt <code>.slice(8, …)</code> eraan. Het eerste argument zegt in hoeveel gelijke stukken er wordt geknipt. Elk stuk is een <b>slice</b>, en de slices zijn genummerd van 0 tot en met 7.",
          "Slice 0 is het eerste achtste van de opname, slice 7 het laatste."
        ],
        "metrics": [
          {
            "label": "Stukken",
            "value": "8"
          },
          {
            "label": "Genummerd",
            "value": "0 t/m 7"
          }
        ]
      },
      {
        "title": "Een nummerpattern kiest de volgorde",
        "text": [
          "Het tweede argument is een pattern van slicenummers: <code>\"0 3 2 1 4 7 6 5\"</code>. Dit is de <b>speelvolgorde</b>.",
          "Acht nummers delen de cyclus van 2 s, dus er zijn acht vakken van 0,25 s. Elk vak speelt de slice waarvan het nummer daar staat."
        ],
        "metrics": [
          {
            "label": "Vakken per cyclus",
            "value": "8"
          },
          {
            "label": "Elk vak",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Slice 1 en 3 wisselen van plek",
        "text": [
          "Volg twee stukken. Slice 3 speelt nu in het tweede vak, op 0,25 s. Slice 1 speelt in het vierde vak, op 0,75 s. Ze zijn <b>omgewisseld</b>.",
          "Slice 5 en 7 wisselen op dezelfde manier. De drumgeluiden zijn van de drummer, maar het ritme is nu van Mara."
        ],
        "takeaway": "slice(8, \"…\"): knip in 8 en speel de stukken in de volgorde van de nummers.",
        "metrics": [
          {
            "label": "Slice 3 speelt op",
            "value": "0,25 s"
          },
          {
            "label": "Slice 1 speelt op",
            "value": "0,75 s"
          }
        ],
        "flows": [
          "slice 3",
          "slice 1"
        ]
      },
      {
        "title": "De nummers zijn mini-notation",
        "text": [
          "De volgorde staat tussen dubbele aanhalingstekens, dus alles uit de eerdere stappen werkt hier: een nummer mag vaker voorkomen, een <code>~</code> laat een gat, haken persen twee slices in één vak.",
          "Eén opname is een kleine <b>drumkit</b> van 8 geluiden geworden, die Mara op nummer bespeelt."
        ],
        "takeaway": "Een lange sample plus slice geeft je stukken waar je patterns mee maakt, net als met elk ander geluid.",
        "metrics": [
          {
            "label": "Samples",
            "value": "1"
          },
          {
            "label": "Stukken die ze kan spelen",
            "value": "8"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara speelt s(\"breaks165\").slice(4, \"3 2 1 0\"). Wat hoort ze in één cyclus?",
        "options": [
          "De vier kwarten van de break in omgekeerde volgorde, elk kwart zelf vooruit gespeeld",
          "De hele opname achterstevoren, als een teruggespoelde band",
          "Alleen het laatste kwart van de break, vier keer",
          "De break op vier keer zijn snelheid"
        ],
        "why": "slice knipt de sample in genummerde stukken en het pattern bepaalt hun volgorde. De volgorde verandert; de audio binnen elk stuk niet."
      },
      {
        "q": "Wat speelt s(\"breaks165\").slice(8, \"0 0 0 0\") in het standaardtempo (cyclus = 2 s)?",
        "options": [
          "Het eerste achtste van de break vier keer, één keer per 0,5 s",
          "De eerste helft van de break, omdat er vier stukken spelen",
          "Het eerste achtste één keer, daarna stilte",
          "Alle acht stukken op volgorde, twee keer zo snel"
        ],
        "why": "Het eerste getal is het aantal stukken; het pattern bepaalt welk stuk in elk vak speelt. Vier items betekent vier vakken van 0,5 s, die allemaal slice 0 spelen."
      }
    ]
  }
});
