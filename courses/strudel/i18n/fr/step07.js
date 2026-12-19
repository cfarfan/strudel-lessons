// Français: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "La forme de l'onde, c'est la couleur du son",
    "summary": "La basse de Mara joue sans aucun sample. Un synthé dessine une onde en direct, et choisir parmi quatre formes d'onde fait passer la basse de douce à brillante.",
    "nodes": {
      "pat": { "label": "Ligne de basse", "sub": "note(\"c2 c3 eb2 g2\")", "tag": "pattern" },
      "osc": { "label": "Oscillateur", "sub": "onde triangle", "tag": "synthé" },
      "out": { "label": "Enceintes", "sub": "une basse douce", "tag": "audio" },
      "sine": { "label": "sine", "sub": "pure" },
      "tri": { "label": "triangle", "sub": "douce · par défaut" },
      "sq": { "label": "square", "sub": "creuse" },
      "saw": { "label": "sawtooth", "sub": "la plus brillante" }
    },
    "edges": {},
    "groups": { "shapes": "formes d'onde" },
    "steps": [
      {
        "title": "Une note sans son joue quand même",
        "text": [
          "La ligne de basse de Mara est <code>note(\"c2 c3 eb2 g2\")</code>. Elle n'a jamais nommé de son, et pourtant ça joue, avec un timbre doux.",
          "Quand une note n'a pas de son, Strudel utilise un <b>synthé</b> : un son calculé en direct au lieu d'être lu dans un enregistrement."
        ],
        "metrics": [
          { "label": "Son nommé", "value": "aucun" },
          { "label": "Notes", "value": "4 × 0,5 s" }
        ],
        "flows": [ "c2", "timbre doux" ]
      },
      {
        "title": "Un oscillateur répète une petite onde",
        "text": [
          "Le cœur du synthé est un <b>oscillateur</b>. Il dessine une petite onde encore et encore, et la note dit à quelle fréquence : pour c2, environ 65 fois par seconde (65 Hz).",
          "Il n'y a pas de fichier audio, donc rien à télécharger et rien à attendre."
        ],
        "subs": { "osc": "65 ondes par seconde" },
        "metrics": [
          { "label": "c2", "value": "65 Hz" },
          { "label": "Fichiers à télécharger", "value": "0" }
        ],
        "flows": [ "onde" ]
      },
      {
        "title": "Les formes rondes sonnent doux",
        "text": [
          "La forme de cette onde est la couleur du son. Une <b>sinusoïde</b> (sine) est parfaitement ronde : un seul son pur, comme un sifflement.",
          "Un triangle a des angles, qui ajoutent un peu de mordant. Il reste doux, et c'est la forme par défaut : l'onde que Mara entend depuis le début."
        ],
        "subs": { "osc": "onde triangle" },
        "metrics": [
          { "label": "sine", "value": "pure" },
          { "label": "triangle", "value": "douce" }
        ],
        "flows": [ "par défaut" ]
      },
      {
        "title": "Les formes pointues sonnent brillant",
        "text": [
          "Les sauts brusques d'une onde ajoutent des <b>harmoniques</b> : des sons plus aigus et plus faibles, empilés au-dessus de la note. Plus d'harmoniques, son plus brillant.",
          "Un carré (square) sonne creux, comme un vieux jeu vidéo. Une dent de scie (sawtooth) a le plus d'harmoniques : c'est la plus brillante et la plus bourdonnante des quatre."
        ],
        "takeaway": "Du doux au brillant : sine, triangle, square, sawtooth.",
        "metrics": [
          { "label": "square", "value": "creuse" },
          { "label": "sawtooth", "value": "la plus brillante" }
        ],
        "flows": [ "creuse", "la plus brillante" ]
      },
      {
        "title": "Écoutez les quatre, une par cycle",
        "text": [
          "La forme se choisit avec <code>.s()</code>, la même fonction qui nomme les samples. Mara les fait jouer à tour de rôle : <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Les chevrons donnent une forme par cycle, donc en 4 cycles (8 s) elle a entendu la même ligne de basse avec les quatre <b>formes d'onde</b>."
        ],
        "subs": { "osc": "nouvelle forme toutes les 2 s", "out": "4 couleurs en 8 s" },
        "metrics": [
          { "label": "Formes", "value": "4" },
          { "label": "Chacune", "value": "2 s" },
          { "label": "Toutes entendues en", "value": "8 s" }
        ],
        "flows": [ "cycle 1", "cycle 2", "cycle 3", "cycle 4" ]
      },
      {
        "title": "Mara choisit la dent de scie",
        "text": [
          "Une basse doit percer à travers la batterie, donc Mara garde la plus brillante : <code>.s(\"sawtooth\")</code>.",
          "Elle bourdonne presque trop maintenant. Tant mieux : une onde brillante donne aux effets de l'étape suivante de la matière à sculpter. La <b>basse en dent de scie</b> reste pour toute la suite de son set."
        ],
        "takeaway": "Un synthé n'a pas besoin de fichier. La forme de son onde fixe sa brillance.",
        "subs": { "osc": "onde sawtooth", "out": "une basse brillante" },
        "metrics": [
          { "label": "Son de la basse", "value": "sawtooth" },
          { "label": "Fichiers à télécharger", "value": "0" }
        ],
        "flows": [ "sawtooth", "c2", "timbre brillant" ]
      }
    ],
    "quiz": [
      {
        "q": "La mélodie d'une amie, note(\"c4 e4 g4\").s(\"sine\"), sonne trop simple. Elle veut la version la plus bourdonnante et la plus brillante. Que doit-elle changer ?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          "Enlever complètement .s(\"sine\")",
          "Écrire les notes une octave plus haut"
        ],
        "why": "La brillance vient des harmoniques, et la dent de scie (sawtooth) en a le plus. Enlever .s() donne le triangle par défaut, qui est doux."
      },
      {
        "q": "Mara tape note(\"g2 g3\") et rien d'autre. Qu'entend-elle ?",
        "options": [
          "Deux notes jouées par un synthé à onde triangle",
          "Rien, car aucun son n'a été nommé",
          "Deux notes jouées par un sample de piano",
          "Deux notes jouées par une dent de scie, le dernier son qu'elle a utilisé"
        ],
        "why": "Une note sans son se rabat sur le synthé par défaut, une onde triangle. Chaque pattern repart de zéro : il ne se souvient pas d'un .s() précédent."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Quatre nombres sculptent le volume de chaque note",
    "summary": "La basse en dent de scie de Mara s'allume et s'éteint comme une lampe. Une enveloppe de quatre nombres, attack, decay, sustain et release, fait de la même onde un pluck ou une nappe.",
    "nodes": {
      "osc": { "label": "Sawtooth", "sub": "notes de basse de 0,5 s", "tag": "synthé" },
      "env": { "label": "Enveloppe", "sub": "le volume dans le temps", "tag": "enveloppe" },
      "out": { "label": "Enceintes", "sub": "allumé, puis éteint", "tag": "audio" },
      "a": { "label": "attack", "sub": "montée" },
      "d": { "label": "decay", "sub": "chute" },
      "s": { "label": "sustain", "sub": "maintien" },
      "r": { "label": "release", "sub": "fondu" }
    },
    "edges": {},
    "groups": { "life": "tant que la note dure : 0,5 s" },
    "steps": [
      {
        "title": "Chaque note est un bloc plat",
        "text": [
          "La basse en dent de scie de Mara joue quatre notes de 0,5 s. Chacune s'allume à plein volume et, 0,5 s plus tard, s'éteint. Ça sonne raide, comme un buzzer.",
          "Elle veut que chaque note ait sa propre <b>forme</b> : un début, un milieu et une fin."
        ],
        "metrics": [
          { "label": "Chaque note", "value": "0,5 s" },
          { "label": "Forme", "value": "plate" }
        ],
        "flows": [ "allumé / éteint" ]
      },
      {
        "title": "Une enveloppe dessine le volume dans le temps",
        "text": [
          "Une <b>enveloppe</b> monte et baisse le volume pendant chaque note. Elle a quatre phases, toujours dans cet ordre : attack, decay, sustain, release.",
          "Leurs initiales lui donnent son nom : ADSR. Chaque phase est un nombre."
        ],
        "subs": { "out": "notes sculptées" },
        "metrics": [
          { "label": "Phases", "value": "4" },
          { "label": "Nom", "value": "ADSR" }
        ],
        "flows": [ "note plate", "note sculptée" ]
      },
      {
        "title": "L'attack monte, le decay redescend",
        "text": [
          "<code>.attack(.1)</code> : la note met 0,1 s à monter du silence au plein volume. Une <b>attack</b> plus longue donne un début plus doux.",
          "<code>.decay(.1)</code> : depuis ce sommet, elle met 0,1 s à redescendre à un niveau de repos. Ces deux nombres sont des durées, en secondes."
        ],
        "subs": { "a": "0,1 s · jusqu'au max", "d": "0,1 s · jusqu'au repos" },
        "metrics": [
          { "label": "attack", "value": "0,1 s" },
          { "label": "decay", "value": "0,1 s" },
          { "label": "Déjà utilisé", "value": "0,2 s sur 0,5 s" }
        ]
      },
      {
        "title": "Le sustain est un niveau, pas une durée",
        "text": [
          "<code>.sustain(.5)</code> est l'intrus : c'est le <b>niveau de repos</b>, de 0 (silence) à 1 (plein volume). Ici : la moitié du volume.",
          "La note reste à ce niveau jusqu'à sa fin. Attack et decay ont pris 0,2 s sur les 0,5 s, donc elle se repose pendant les 0,3 s restantes."
        ],
        "takeaway": "Trois durées et un niveau : seul le sustain n'est pas en secondes.",
        "subs": { "s": "niveau 0,5 · tenu 0,3 s" },
        "metrics": [
          { "label": "sustain", "value": "niveau 0,5" },
          { "label": "Tenu", "value": "0,5 − 0,2 = 0,3 s" }
        ]
      },
      {
        "title": "Le release s'efface après la fin de la note",
        "text": [
          "<code>.release(.2)</code> : quand les 0,5 s sont écoulées, le son met encore 0,2 s à s'effacer jusqu'au silence. Cette queue, c'est le <b>release</b>.",
          "Chaque note s'entend donc pendant 0,5 + 0,2 = 0,7 s, et sa queue chevauche le début de la suivante."
        ],
        "subs": { "r": "0,2 s · fondu" },
        "metrics": [
          { "label": "release", "value": "0,2 s" },
          { "label": "Entendue pendant", "value": "0,5 + 0,2 = 0,7 s" }
        ],
        "flows": [ "queue" ]
      },
      {
        "title": "Un pluck : pas d'attack, pas de sustain",
        "text": [
          "Les quatre nombres tiennent dans un seul appel, dans le même ordre : <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara essaie <code>.adsr(\"0:.1:0:.1\")</code>. Une attack de 0 démarre à plein volume, et un sustain de 0 laisse le decay descendre jusqu'au silence. Chaque note est un <b>pluck</b> de 0,1 s, comme une corde pincée."
        ],
        "subs": { "a": "0 s · immédiat", "d": "0,1 s · jusqu'à 0", "s": "niveau 0 · silence", "r": "plus rien à effacer", "out": "plucks courts" },
        "metrics": [
          { "label": "adsr", "value": "0 : .1 : 0 : .1" },
          { "label": "Le son dure", "value": "0,1 s" }
        ],
        "flows": [ "pluck" ]
      },
      {
        "title": "Une nappe : attack lente, long release",
        "text": [
          "Maintenant l'inverse : <code>.adsr(\".3:.1:.8:1\")</code>. Chaque note enfle pendant 0,3 s et s'efface pendant une seconde entière après sa fin, donc les queues se fondent les unes dans les autres. Ce voile doux est une <b>nappe</b> (pad).",
          "Même dent de scie, mêmes notes. Seule l'enveloppe a changé."
        ],
        "takeaway": "Attack, decay et release sont des durées. Le sustain est un niveau. Ensemble, ils sculptent chaque note.",
        "subs": { "a": "0,3 s · enfle", "d": "0,1 s", "s": "niveau 0,8 · tenu 0,1 s", "r": "1 s · long fondu", "out": "un voile doux" },
        "metrics": [
          { "label": "adsr", "value": ".3 : .1 : .8 : 1" },
          { "label": "Entendue pendant", "value": "0,5 + 1 = 1,5 s" }
        ],
        "flows": [ "nappe" ]
      }
    ],
    "quiz": [
      {
        "q": "Un accord dure 4 s et a .adsr(\"1:.2:.6:2\"). Combien de temps après le début de l'accord le son a-t-il complètement disparu ?",
        "options": [ "6 s", "4 s", "3,8 s", "7,2 s" ],
        "why": "Attack, decay et sustain se passent tous pendant que la note dure (4 s). Le release s'ajoute après sa fin : 4 + 2 = 6 s."
      },
      {
        "q": "Mara veut que chaque note de basse frappe d'un coup et s'éteigne vite, bien avant la fin de sa case de 0,5 s. Quelle enveloppe fait cela ?",
        "options": [ ".adsr(\"0:.1:0:.1\")", ".adsr(\".4:.1:1:.1\")", ".adsr(\"0:.1:1:1\")" ],
        "why": "Une attack de 0 donne la frappe immédiate. Un sustain de 0 veut dire que le decay descend jusqu'au silence au lieu de se poser sur un niveau, donc la note est finie après 0,1 s."
      }
    ]
  }
});
