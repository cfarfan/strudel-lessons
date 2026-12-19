// Nederlands: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "De vorm van de golf is de kleur van het geluid",
    "summary": "Mara's bas speelt zonder enige sample. Een synth tekent live een golf, en met de keuze uit vier golfvormen gaat de bas van zacht naar helder.",
    "nodes": {
      "pat": {
        "label": "Baslijn",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "pattern"
      },
      "osc": {
        "label": "Oscillator",
        "sub": "triangle-golf",
        "tag": "synth"
      },
      "out": {
        "label": "Speakers",
        "sub": "een zachte bas",
        "tag": "audio"
      },
      "sine": {
        "label": "sine",
        "sub": "puur"
      },
      "tri": {
        "label": "triangle",
        "sub": "zacht · de standaard"
      },
      "sq": {
        "label": "square",
        "sub": "hol"
      },
      "saw": {
        "label": "sawtooth",
        "sub": "helderst"
      }
    },
    "edges": {},
    "groups": {
      "shapes": "golfvormen"
    },
    "steps": [
      {
        "title": "Een noot zonder geluid speelt toch",
        "text": [
          "Mara's baslijn is <code>note(\"c2 c3 eb2 g2\")</code>. Ze heeft nooit een geluid genoemd, en toch speelt hij, met een zachte klank.",
          "Als een noot geen geluid heeft, gebruikt Strudel een <b>synth</b>: een geluid dat live wordt berekend in plaats van uit een opname gelezen."
        ],
        "metrics": [
          {
            "label": "Geluid genoemd",
            "value": "geen"
          },
          {
            "label": "Noten",
            "value": "4 × 0,5 s"
          }
        ],
        "flows": [
          "c2",
          "zachte klank"
        ]
      },
      {
        "title": "Een oscillator herhaalt één kleine golf",
        "text": [
          "Het hart van de synth is een <b>oscillator</b>. Die tekent steeds opnieuw één kleine golf, en de noot zegt hoe vaak: voor c2 ongeveer 65 keer per seconde (65 Hz).",
          "Er is geen audiobestand, dus er valt niets te downloaden en nergens op te wachten."
        ],
        "subs": {
          "osc": "65 golven per seconde"
        },
        "metrics": [
          {
            "label": "c2",
            "value": "65 Hz"
          },
          {
            "label": "Bestanden om te downloaden",
            "value": "0"
          }
        ],
        "flows": [
          "golf"
        ]
      },
      {
        "title": "Ronde vormen klinken zacht",
        "text": [
          "De vorm van die golf is de kleur van het geluid. Een <b>sine</b> (sinus) is perfect rond: één pure toon, zoals fluiten.",
          "Een triangle (driehoek) heeft hoeken, en die geven een beetje scherpte. Hij is nog steeds zacht, en hij is de standaard: de golf die Mara al de hele tijd hoort."
        ],
        "subs": {
          "osc": "triangle-golf"
        },
        "metrics": [
          {
            "label": "sine",
            "value": "puur"
          },
          {
            "label": "triangle",
            "value": "zacht"
          }
        ],
        "flows": [
          "standaard"
        ]
      },
      {
        "title": "Scherpe vormen klinken helder",
        "text": [
          "Scherpe sprongen in een golf voegen <b>boventonen</b> toe: zachtere, hogere tonen bovenop de noot. Meer boventonen, helderder geluid.",
          "Een square (blokgolf) klinkt hol, als een oud computerspel. Een sawtooth (zaagtand) heeft de meeste boventonen: hij is de helderste en de meest zoemende van de vier."
        ],
        "takeaway": "Van zacht naar helder: sine, triangle, square, sawtooth.",
        "metrics": [
          {
            "label": "square",
            "value": "hol"
          },
          {
            "label": "sawtooth",
            "value": "helderst"
          }
        ],
        "flows": [
          "hol",
          "helderst"
        ]
      },
      {
        "title": "Beluister ze alle vier, één per cyclus",
        "text": [
          "De vorm kies je met <code>.s()</code>, dezelfde functie die samples noemt. Mara laat ze elkaar afwisselen: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Punthaken geven één vorm per cyclus, dus in 4 cycli (8 s) heeft ze dezelfde baslijn in alle vier de <b>golfvormen</b> gehoord."
        ],
        "subs": {
          "osc": "elke 2 s een nieuwe vorm",
          "out": "4 kleuren in 8 s"
        },
        "metrics": [
          {
            "label": "Vormen",
            "value": "4"
          },
          {
            "label": "Elk",
            "value": "2 s"
          },
          {
            "label": "Alles gehoord in",
            "value": "8 s"
          }
        ],
        "flows": [
          "cyclus 1",
          "cyclus 2",
          "cyclus 3",
          "cyclus 4"
        ]
      },
      {
        "title": "Mara kiest de sawtooth",
        "text": [
          "Een bas moet door de drums heen komen, dus Mara houdt de helderste: <code>.s(\"sawtooth\")</code>.",
          "Hij zoemt nu bijna te veel. Dat is prima: een heldere golf geeft de effecten van de volgende stap iets om uit te snijden. De <b>sawtooth-bas</b> blijft de rest van haar set."
        ],
        "takeaway": "Een synth heeft geen bestand nodig. De golfvorm bepaalt hoe helder hij klinkt.",
        "subs": {
          "osc": "sawtooth-golf",
          "out": "een heldere bas"
        },
        "metrics": [
          {
            "label": "Basgeluid",
            "value": "sawtooth"
          },
          {
            "label": "Bestanden om te downloaden",
            "value": "0"
          }
        ],
        "flows": [
          "sawtooth",
          "c2",
          "heldere klank"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De leadlijn van een vriendin, note(\"c4 e4 g4\").s(\"sine\"), klinkt te kaal. Ze wil de meest zoemende, helderste versie. Wat moet ze veranderen?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          ".s(\"sine\") helemaal weghalen",
          "De noten één octaaf hoger schrijven"
        ],
        "why": "Helderheid komt van boventonen, en de sawtooth heeft de meeste. Zonder .s() krijg je de standaard, triangle, en die is zacht."
      },
      {
        "q": "Mara typt note(\"g2 g3\") en verder niets. Wat hoort ze?",
        "options": [
          "Twee noten, gespeeld door een synth met een triangle-golf",
          "Niets, want er is geen geluid genoemd",
          "Twee noten, gespeeld door een piano-sample",
          "Twee noten, gespeeld door een sawtooth, het laatste geluid dat ze gebruikte"
        ],
        "why": "Een noot zonder geluid valt terug op de standaardsynth, een triangle-golf. Elk pattern begint vers: het onthoudt geen eerdere .s()."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Vier getallen vormen het volume van elke noot",
    "summary": "Mara's sawtooth-bas gaat aan en uit als een lamp. Een envelope van vier getallen, attack, decay, sustain en release, maakt van dezelfde golf een pluck of een pad.",
    "nodes": {
      "osc": {
        "label": "Sawtooth",
        "sub": "basnoten van 0,5 s",
        "tag": "synth"
      },
      "env": {
        "label": "Envelope",
        "sub": "volume in de tijd",
        "tag": "envelope"
      },
      "out": {
        "label": "Speakers",
        "sub": "aan, dan uit",
        "tag": "audio"
      },
      "a": {
        "label": "attack",
        "sub": "stijgen"
      },
      "d": {
        "label": "decay",
        "sub": "dalen"
      },
      "s": {
        "label": "sustain",
        "sub": "houden"
      },
      "r": {
        "label": "release",
        "sub": "uitsterven"
      }
    },
    "edges": {},
    "groups": {
      "life": "zolang de noot duurt: 0,5 s"
    },
    "steps": [
      {
        "title": "Elke noot is een plat blok",
        "text": [
          "Mara's sawtooth-bas speelt vier noten van 0,5 s. Elke noot gaat aan op vol volume en gaat 0,5 s later uit. Het klinkt stijf, als een zoemer.",
          "Ze wil dat elke noot een eigen <b>vorm</b> heeft: een begin, een midden en een eind."
        ],
        "metrics": [
          {
            "label": "Elke noot",
            "value": "0,5 s"
          },
          {
            "label": "Vorm",
            "value": "plat"
          }
        ],
        "flows": [
          "aan / uit"
        ]
      },
      {
        "title": "Een envelope tekent het volume in de tijd",
        "text": [
          "Een <b>envelope</b> draait het volume omhoog en omlaag tijdens elke afzonderlijke noot. Hij heeft vier fasen, altijd in deze volgorde: attack, decay, sustain, release.",
          "De eerste letters geven hem zijn naam: ADSR. Elke fase is één getal."
        ],
        "subs": {
          "out": "gevormde noten"
        },
        "metrics": [
          {
            "label": "Fasen",
            "value": "4"
          },
          {
            "label": "Naam",
            "value": "ADSR"
          }
        ],
        "flows": [
          "platte noot",
          "gevormde noot"
        ]
      },
      {
        "title": "Attack stijgt, decay daalt",
        "text": [
          "<code>.attack(.1)</code>: de noot doet er 0,1 s over om van stilte naar vol volume te stijgen. Een langere <b>attack</b> geeft een zachter begin.",
          "<code>.decay(.1)</code>: vanaf die piek doet hij er 0,1 s over om naar een rustniveau te dalen. Beide getallen zijn tijden, in seconden."
        ],
        "subs": {
          "a": "0,1 s · naar vol",
          "d": "0,1 s · naar rust"
        },
        "metrics": [
          {
            "label": "attack",
            "value": "0,1 s"
          },
          {
            "label": "decay",
            "value": "0,1 s"
          },
          {
            "label": "Tot nu toe gebruikt",
            "value": "0,2 van 0,5 s"
          }
        ]
      },
      {
        "title": "Sustain is een niveau, geen tijd",
        "text": [
          "<code>.sustain(.5)</code> is de vreemde eend: het is het <b>rustniveau</b>, van 0 (stil) tot 1 (vol). Hier: half volume.",
          "De noot blijft op dat niveau tot hij eindigt. Attack en decay gebruikten 0,2 s van de 0,5 s, dus hij rust de andere 0,3 s."
        ],
        "takeaway": "Drie tijden en één niveau: alleen sustain is niet in seconden.",
        "subs": {
          "s": "niveau 0,5 · 0,3 s gehouden"
        },
        "metrics": [
          {
            "label": "sustain",
            "value": "niveau 0,5"
          },
          {
            "label": "Gehouden",
            "value": "0,5 − 0,2 = 0,3 s"
          }
        ]
      },
      {
        "title": "Release sterft uit nadat de noot eindigt",
        "text": [
          "<code>.release(.2)</code>: als de 0,5 s voorbij zijn, doet het geluid er nog 0,2 s over om uit te sterven tot stilte. Die staart is de <b>release</b>.",
          "Dus elke noot is 0,5 + 0,2 = 0,7 s te horen, en zijn staart overlapt het begin van de volgende."
        ],
        "subs": {
          "r": "0,2 s · uitsterven"
        },
        "metrics": [
          {
            "label": "release",
            "value": "0,2 s"
          },
          {
            "label": "Te horen",
            "value": "0,5 + 0,2 = 0,7 s"
          }
        ],
        "flows": [
          "staart"
        ]
      },
      {
        "title": "Een pluck: geen attack, geen sustain",
        "text": [
          "De vier getallen passen in één aanroep, in dezelfde volgorde: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara probeert <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 begint op vol volume, en sustain 0 laat de decay helemaal tot stilte dalen. Elke noot is een <b>pluck</b> van 0,1 s, als een getokkelde snaar."
        ],
        "subs": {
          "a": "0 s · meteen",
          "d": "0,1 s · naar 0",
          "s": "niveau 0 · stil",
          "r": "niets meer om uit te sterven",
          "out": "korte plucks"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": "0 : .1 : 0 : .1"
          },
          {
            "label": "Geluid duurt",
            "value": "0,1 s"
          }
        ],
        "flows": [
          "pluck"
        ]
      },
      {
        "title": "Een pad: trage attack, lange release",
        "text": [
          "Nu het omgekeerde: <code>.adsr(\".3:.1:.8:1\")</code>. Elke noot zwelt 0,3 s aan en sterft een volle seconde uit nadat hij eindigt, dus de staarten vloeien in elkaar over. Die zachte waas is een <b>pad</b>.",
          "Zelfde sawtooth, zelfde noten. Alleen de envelope is veranderd."
        ],
        "takeaway": "Attack, decay en release zijn tijden. Sustain is een niveau. Samen vormen ze elke noot.",
        "subs": {
          "a": "0,3 s · aanzwellen",
          "d": "0,1 s",
          "s": "niveau 0,8 · 0,1 s gehouden",
          "r": "1 s · lang uitsterven",
          "out": "een zachte waas"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": ".3 : .1 : .8 : 1"
          },
          {
            "label": "Te horen",
            "value": "0,5 + 1 = 1,5 s"
          }
        ],
        "flows": [
          "pad"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een akkoord duurt 4 s en heeft .adsr(\"1:.2:.6:2\"). Hoe lang na het begin van het akkoord is het geluid helemaal weg?",
        "options": [
          "6 s",
          "4 s",
          "3,8 s",
          "7,2 s"
        ],
        "why": "Attack, decay en sustain gebeuren allemaal terwijl de noot duurt (4 s). Release komt erbij nadat hij eindigt: 4 + 2 = 6 s."
      },
      {
        "q": "Mara wil dat elke basnoot meteen inslaat en snel wegsterft, ruim voordat zijn vak van 0,5 s voorbij is. Welke envelope doet dat?",
        "options": [
          ".adsr(\"0:.1:0:.1\")",
          ".adsr(\".4:.1:1:.1\")",
          ".adsr(\"0:.1:1:1\")"
        ],
        "why": "Attack 0 geeft de directe inslag. Sustain 0 betekent dat de decay tot stilte daalt in plaats van op een niveau te rusten, dus de noot is na 0,1 s voorbij."
      }
    ]
  }
});
