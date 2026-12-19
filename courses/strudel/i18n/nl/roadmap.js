// Nederlands: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Maak kennis met de REPL",
      "phase": "Eerste geluiden",
      "intro": [
        "Strudel is een muziekinstrument dat je bespeelt door te typen. Het draait in een browsertab op strudel.cc: schrijf een regel, druk op Ctrl+Enter en hoor hem loopen; verander de regel, druk opnieuw, en de muziek verandert zonder te stoppen.",
        "• Ctrl+Enter speelt af of werkt bij. Ctrl+. stopt.",
        "• Het voorbeeld dat steeds terugkomt: Mara bouwt één track, regel voor regel, voor een liveset van 20 minuten."
      ]
    },
    "step-1": {
      "title": "Cycli: de klok",
      "phase": "Eerste geluiden",
      "intro": [
        "Strudel telt geen beats, het telt cycli. Alles tussen de aanhalingstekens wordt in één cyclus geperst, dus meer geluiden betekent snellere geluiden, nooit een langere loop.",
        "• Standaard duurt een cyclus 2 seconden: één 4/4-maat op 120 BPM.",
        "• `setcpm` zet het tempo in cycli per minuut."
      ]
    },
    "step-2": {
      "title": "Haakjes: tijd binnen tijd",
      "phase": "Eerste geluiden",
      "intro": [
        "Drie soorten haakjes en twee operatoren vormen de tijd binnen een cyclus: vierkante haken delen één vak, `*` en `/` versnellen en vertragen, en punthaken wisselen elkaar af, één item per cyclus."
      ]
    },
    "step-3": {
      "title": "Lagen en ritmes",
      "phase": "Eerste geluiden",
      "intro": [
        "Een beat is een paar rijen die tegelijk spelen. Een komma stapelt rijen binnen één string, `$:` start een apart pattern dat je los kunt dempen, en ronde haakjes verdelen slagen gelijkmatig met het Euclidische algoritme.",
        "• `bd(3,8)` betekent 3 slagen verdeeld over 8 stappen."
      ]
    },
    "step-4": {
      "title": "Samples",
      "phase": "Eerste geluiden",
      "intro": [
        "Een sample is een kort audiobestand. Een geluidsnaam wijst naar een map vol samples: kies er een met een nummer, wissel de hele drummachine met `bank`, laad je eigen samples via een URL en knip een lange opname in speelbare stukken."
      ]
    },
    "step-5": {
      "title": "Noten",
      "phase": "Melodie",
      "intro": [
        "Geluiden met toonhoogte krijgen een `note`: een letter met een octaaf, of een getal waarbij 60 de centrale C is en elke stap één pianotoets. `@` maakt een noot langer en `!` herhaalt hem."
      ]
    },
    "step-6": {
      "title": "Toonladders en akkoorden",
      "phase": "Melodie",
      "intro": [
        "Een toonladder is een set noten die goed samen klinken. Schrijf melodieën als posities in de toonladder en geen enkel getal kan fout zijn; noem een akkoord en laat Strudel kiezen welke noten er spelen."
      ]
    },
    "step-7": {
      "title": "Synths",
      "phase": "Melodie",
      "intro": [
        "Een synth maakt geluid uit een golf die zich herhaalt, in plaats van uit een opname. De vorm van de golf bepaalt hoe helder hij klinkt, en een envelope bepaalt hoe luid elke noot is van begin tot eind."
      ]
    },
    "step-8": {
      "title": "Effecten",
      "phase": "Vorm het geluid",
      "intro": [
        "Effecten veranderen een geluid nadat het gemaakt is: een filter haalt hoge tonen weg, delay herhaalt het, reverb zet het in een ruimte. Hun volgorde ligt vast in Strudel en hangt niet af van de volgorde waarin je ze schrijft.",
        "• Delay en reverb worden gedeeld door elk pattern op dezelfde orbit."
      ]
    },
    "step-9": {
      "title": "Signalen",
      "phase": "Vorm het geluid",
      "intro": [
        "Een signaal is een waarde die vloeiend beweegt in de tijd, zoals een hand die langzaam aan een knop draait. Gebruik er een overal waar een getal past: een sinus op het volume, een oplopende lijn op het filter."
      ]
    },
    "step-10": {
      "title": "Trucs met tijd",
      "phase": "Patterns omvormen",
      "intro": [
        "Patternfuncties nemen een pattern en geven een veranderd pattern terug: sneller, achterstevoren, of met een verschoven kopie erbovenop. Eén korte regel maakt van een gewone loop iets dat blijft bewegen."
      ]
    },
    "step-11": {
      "title": "Toeval en voorwaarden",
      "phase": "Patterns omvormen",
      "intro": [
        "Een loop die nooit verandert, verveelt binnen een minuut. Laat willekeurig slagen weg, verander iets elke vierde cyclus, of houd de noten en leg ze een nieuw ritme op.",
        "• Toeval in Strudel hangt alleen af van de tijd, dus dezelfde cyclus klinkt altijd hetzelfde."
      ]
    },
    "step-12": {
      "title": "Onder de motorkap",
      "phase": "Speel het live",
      "intro": [
        "Een pattern is geen lijst noten. Het is een functie: vraag het naar een stuk tijd en het antwoordt met de events daarbinnen. Dat ene idee verklaart waarom je de code kunt veranderen terwijl de muziek speelt."
      ]
    },
    "step-13": {
      "title": "Live spelen",
      "phase": "Speel het live",
      "intro": [
        "Een liveset is een paar patterns die je erin brengt, verandert en eruit haalt terwijl mensen luisteren. Zie wat er speelt, houd elke verandering klein en weet altijd hoe je terugkomt bij stilte."
      ]
    }
  }
});
