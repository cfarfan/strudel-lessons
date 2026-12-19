// Nederlands: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Zie wat je hoort",
    "summary": "Drie patterns spelen tegelijk en één ervan klinkt schel. Mara gebruikt highlighting, een pianoroll, een scope en kleuren om te zien welke regel welk geluid maakt.",
    "nodes": {
      "drums": {
        "label": "Drums",
        "sub": "s(\"bd*4, [~ cp]*2\")"
      },
      "bass": {
        "label": "Bas",
        "sub": "note(\"c2 c3 eb2 g2\")"
      },
      "mel": {
        "label": "Melodie",
        "sub": "n(\"0 2 4 7\")"
      },
      "b0": {
        "label": "c2"
      },
      "b1": {
        "label": "c3"
      },
      "b2": {
        "label": "eb2"
      },
      "b3": {
        "label": "g2"
      },
      "m0": {
        "label": "0"
      },
      "m1": {
        "label": "2"
      },
      "m2": {
        "label": "4"
      },
      "m3": {
        "label": "7"
      },
      "scope": {
        "label": "Scope",
        "sub": "golfvorm van de bas",
        "tag": "tekening"
      },
      "roll": {
        "label": "Pianoroll",
        "sub": "noten van de melodie",
        "tag": "tekening"
      },
      "out": {
        "label": "Speakers",
        "sub": "de mix",
        "tag": "audio"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Drie regels, één gemixt geluid",
        "text": [
          "Mara heeft drums, bas en melodie lopen. Iets in de mix klinkt schel, en de speakers geven haar alle drie de patterns als één geluid.",
          "Op het podium heeft ze seconden om de schuldige regel te vinden. Strudel helpt met <b>visuele feedback</b>: manieren om op het scherm te zien wat elk pattern nu doet."
        ],
        "metrics": [
          {
            "label": "Patterns die spelen",
            "value": "3"
          },
          {
            "label": "De schelle",
            "value": "?"
          }
        ],
        "flows": [
          "drums",
          "bas",
          "melodie"
        ]
      },
      {
        "title": "De editor licht op wat er klinkt",
        "text": [
          "Het eerste gereedschap staat altijd aan. Terwijl een pattern speelt, omlijnt de editor het stukje van elke string tussen aanhalingstekens dat op dit moment klinkt. Dit is <b>highlighting</b>.",
          "Een halve seconde na het begin van de cyclus staat de omlijning op <code>c3</code> in de bas en op <code>2</code> in de melodie. Ze springt mee in de maat van de muziek."
        ],
        "metrics": [
          {
            "label": "Tijd in de cyclus",
            "value": "0,5 s"
          },
          {
            "label": "Bas speelt",
            "value": "c3"
          },
          {
            "label": "Melodie speelt",
            "value": "2 = eb"
          }
        ]
      },
      {
        "title": "._pianoroll() tekent de noten",
        "text": [
          "Mara voegt <code>._pianoroll()</code> toe aan de melodie. Er verschijnt een kleine tekening vlak onder dat pattern in de code: de tijd loopt van links naar rechts, hogere noten staan hoger. Dat plaatje is een <b>pianoroll</b>.",
          "De underscore betekent \"teken het hier, in de code\". Zonder tekent <code>.pianoroll()</code> op de achtergrond van de pagina."
        ]
      },
      {
        "title": "._scope() tekent de geluidsgolf",
        "text": [
          "Op de bas voegt ze <code>._scope()</code> toe. Een <b>scope</b> laat de golfvorm van dat ene pattern zien: de echte vorm van het geluid dat naar de speakers gaat.",
          "De sawtooth-bas tekent een rij scherpe tanden. Een pianoroll zegt welke noten er spelen. Een scope zegt hoe ze klinken."
        ]
      },
      {
        "title": ".color() houdt patterns uit elkaar",
        "text": [
          "Met drie patterns lijken de omlijningen en tekeningen op elkaar. <code>.color(\"cyan\")</code> op de bas en <code>.color(\"magenta\")</code> op de melodie geven elk pattern een eigen <b>kleur</b> voor zijn highlights en zijn tekening.",
          "Schrijf <code>.color()</code> vóór de tekenaanroep, zodat de tekening de kleur overneemt."
        ],
        "subs": {
          "scope": "bas: cyan",
          "roll": "melodie: magenta"
        },
        "metrics": [
          {
            "label": "Bas",
            "value": "cyan"
          },
          {
            "label": "Melodie",
            "value": "magenta"
          }
        ]
      },
      {
        "title": "Gevonden: de bas",
        "text": [
          "Nu luistert Mara naar het schelle geluid en kijkt ze. De pianoroll van de melodie laat niets vreemds zien. De scope van de bas toont bij elke noot hoge, scherpe tanden. De melodie en de drums zijn onschuldig.",
          "Ze verlaagt het getal in <code>.lpf(3000)</code> naar 800 op die ene regel en drukt op Ctrl+Enter. Performers noemen dit <b>het scherm lezen</b>."
        ],
        "takeaway": "Highlights tonen wanneer, een pianoroll toont welke noten, een scope toont het geluid, kleuren tonen van wie.",
        "subs": {
          "bass": "te helder",
          "out": "opgelost"
        },
        "metrics": [
          {
            "label": "De schelle",
            "value": "de bas"
          },
          {
            "label": "Oplossing",
            "value": "1 aanpassing"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara wil alleen de noten van haar baspattern zien, getekend vlak onder dat pattern in de code. Wat voegt ze eraan toe?",
        "options": [
          "._pianoroll()",
          ".pianoroll()",
          "._scope()",
          ".color(\"cyan\")"
        ],
        "why": "Een pianoroll tekent noten. De variant met underscore tekent in de code, onder het pattern waar hij aan vastzit. Zonder underscore gaat de tekening naar de achtergrond van de pagina."
      },
      {
        "q": "Een clap in de mix is te luid en er spelen vier patterns. Wat is de snelste manier om de regel te vinden waar hij vandaan komt zonder de muziek te veranderen?",
        "options": [
          "Kijken welk deel van de code oplicht, elke keer dat de clap klinkt",
          "Op Ctrl+. drukken en de patterns één voor één afspelen",
          "._scope() aan elk pattern toevoegen en de vormen vergelijken",
          "Regels wissen tot de clap weg is"
        ],
        "why": "De editor highlight het stukje mini-notation dat nu klinkt. Dat staat altijd aan, vraagt geen extra code en onderbreekt de muziek niet."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Een liveset is kleine zetten, één tegelijk",
    "summary": "Mara speelt haar set van 20 minuten met drie regels code en een handvol piepkleine aanpassingen: een partij erin brengen, een filter openen, een partij dempen, en stoppen. Eén verandering per Ctrl+Enter houdt elke fout makkelijk terug te draaien.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "één aanpassing"
      },
      "editor": {
        "label": "Code-editor",
        "sub": "3 regels code",
        "tag": "REPL"
      },
      "drums": {
        "label": "Drums",
        "sub": "_$: gedempt"
      },
      "bass": {
        "label": "Bas",
        "sub": "_$: gedempt"
      },
      "mel": {
        "label": "Melodie",
        "sub": "$: piano, C mineur"
      },
      "out": {
        "label": "Speakers",
        "sub": "de zaal",
        "tag": "audio"
      },
      "undo": {
        "label": "Klinkt het verkeerd?",
        "sub": "Ctrl+Z, dan Ctrl+Enter: de vorige versie is terug"
      },
      "recap": {
        "label": "Je kunt nu",
        "sub": "patterns schrijven · geluiden en noten kiezen · ze vormen met effecten · ze omvormen · alles live veranderen"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "De hele set past op één scherm",
        "text": [
          "De 20 minuten van vanavond zijn drie regels: drums, bas en melodie, allemaal in C mineur. Mara schrijft geen nieuwe muziek op het podium. Ze stuurt wat er al is.",
          "Ze begint met drums en bas gedempt door <code>_$:</code> en alleen de pianomelodie aan. Haar plan is een lijst kleine aanpassingen, elk een <b>zet</b>."
        ],
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "0:00"
          },
          {
            "label": "Partijen die spelen",
            "value": "1 van 3"
          }
        ],
        "flows": [
          null,
          "melodie"
        ]
      },
      {
        "title": "Zet 1: breng de drums erin",
        "text": [
          "Op minuut 2 wist ze één teken, de underscore voor de drumregel, en drukt ze op Ctrl+Enter.",
          "Binnen ongeveer 0,15 s doen kick, clap en hi-hat mee, in de maat met de melodie. Van <code>_$:</code> naar <code>$:</code> gaan is een <b>unmute</b>: de kleinste zet die er is."
        ],
        "subs": {
          "drums": "$: TR-909-kit"
        },
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "2:00"
          },
          {
            "label": "Partijen die spelen",
            "value": "2 van 3"
          }
        ],
        "flows": [
          "wis _",
          null,
          "drums"
        ]
      },
      {
        "title": "Zet 2: voeg de bas toe",
        "text": [
          "Op minuut 5 doet ze hetzelfde op de tweede regel. De sawtooth-bas komt binnen onder een low-pass filter op 800 Hz, dus hij klinkt donker en rond.",
          "Alle drie de partijen spelen nu. Eén partij bovenop een andere is een <b>laag</b>, en ze één voor één toevoegen is hoe een set groeit."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 800"
        },
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "5:00"
          },
          {
            "label": "Partijen die spelen",
            "value": "3 van 3"
          }
        ],
        "flows": [
          "wis _",
          null,
          "bas"
        ]
      },
      {
        "title": "Zet 3: open het filter",
        "text": [
          "Op minuut 9 heeft de zaal meer energie nodig. Ze verandert één getal: <code>.lpf(800)</code> wordt <code>.lpf(2000)</code>.",
          "Geen nieuwe partij, geen nieuwe noten. De bas wordt alleen helderder, en iedereen voelt de lift. Eén waarde van een lopend pattern veranderen is een <b>tweak</b>."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 2000"
        },
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "9:00"
          },
          {
            "label": "Basfilter",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "800 → 2000",
          null,
          "helderder"
        ]
      },
      {
        "title": "Zet 4: demp een partij",
        "text": [
          "Op minuut 13 typt ze de underscore terug voor de drums. De beat valt weg, en bas en melodie zweven alleen.",
          "Dit rustige stuk is een <b>breakdown</b>. Een partij weghalen is een even sterke zet als er een toevoegen, en de regel blijft in de editor staan, klaar om terug te komen."
        ],
        "subs": {
          "drums": "_$: gedempt"
        },
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "13:00"
          },
          {
            "label": "Partijen die spelen",
            "value": "2 van 3"
          }
        ],
        "flows": [
          "typ _",
          null,
          null,
          null
        ]
      },
      {
        "title": "Zet 5: één verandering per Ctrl+Enter",
        "text": [
          "Op minuut 16 probeert ze <code>C4:major</code> op de melodie. Het botst meteen: de melodie heeft nu een e, en de baslijn heeft een eb.",
          "Omdat het haar enige verandering was, is de oplossing duidelijk: Ctrl+Z, Ctrl+Enter, en de oude versie is terug. Deze gewoonte is haar <b>vangnet</b>."
        ],
        "takeaway": "Eén verandering, Ctrl+Enter, luisteren. Dan is een fout altijd één Ctrl+Z ver weg.",
        "subs": {
          "mel": "C4:major? terug"
        },
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "16:00"
          },
          {
            "label": "Terug te draaien",
            "value": "1"
          }
        ],
        "flows": [
          "Ctrl+Z",
          "Ctrl+Enter"
        ]
      },
      {
        "title": "Ctrl+. en dat is de set",
        "text": [
          "Op minuut 20 drukt ze op Ctrl+. en de zaal wordt stil. Drie regels, vijf zetten, twintig minuten.",
          "Je kent alles wat ze gebruikte: patterns en cycli, samples, noten, synths, effecten, patternfuncties en een scheduler waarmee je alles live kunt veranderen. Dat is <b>live coding</b>. Open strudel.cc en speel."
        ],
        "takeaway": "Een liveset is een korte tekst en een paar kleine zetten die je kunt terugdraaien.",
        "subs": {
          "mel": "$: piano, C mineur",
          "out": "stilte"
        },
        "metrics": [
          {
            "label": "Tijd in de set",
            "value": "20:00"
          },
          {
            "label": "Regels code",
            "value": "3"
          },
          {
            "label": "Zetten",
            "value": "5"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara verandert het drumpattern, de basnoten en de toonladder van de melodie, en drukt dan één keer op Ctrl+Enter. Het klinkt verkeerd. Wat is haar probleem?",
        "options": [
          "Ze kan niet zeggen welke van de drie veranderingen het veroorzaakte",
          "Strudel past bij elke Ctrl+Enter alleen de eerste verandering toe",
          "Door drie veranderingen tegelijk raakt de scheduler achter",
          "Ctrl+Z werkt niet meer na Ctrl+Enter"
        ],
        "why": "Alle drie de veranderingen gaan samen in, dus elk ervan kan de oorzaak zijn. Met één verandering per Ctrl+Enter is de laatste aanpassing altijd de verdachte en lost één keer terugdraaien het op."
      },
      {
        "q": "Ze wil de bas de komende 8 seconden stil en daarna precies terug zoals hij was. Wat is de kleinste zet?",
        "options": [
          "_ voor de $: typen en op Ctrl+Enter drukken, en de _ later wissen",
          "De basregel wissen en later opnieuw typen",
          "Op Ctrl+. drukken en dan op Ctrl+Enter",
          "De noten één voor één in rusten veranderen"
        ],
        "why": "_$: dempt één pattern en laat de code staan. Haal je de underscore weg, dan komt het onveranderd terug. Ctrl+. zou elke partij stoppen."
      }
    ]
  }
});
