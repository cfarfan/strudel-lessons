// Français: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Taper, jouer, changer, arrêter",
    "summary": "Mara ouvre strudel.cc avant son set live et apprend tout l'instrument en deux raccourcis : Ctrl+Enter joue ou met à jour le code, Ctrl+. l'arrête.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "joue un set de 20 minutes" },
      "editor": { "label": "Éditeur de code", "sub": "strudel.cc, dans un onglet", "tag": "REPL" },
      "pattern": { "label": "Pattern", "sub": "bd, puis sd, à chaque cycle" },
      "out": { "label": "Enceintes", "sub": "la boucle, à voix haute", "tag": "audio" },
      "keys": { "label": "Deux raccourcis", "sub": "Ctrl+Enter : jouer ou mettre à jour · Ctrl+. : arrêter" }
    },
    "edges": { "m-e": "tape", "e-p": "Ctrl+Enter", "p-o": "boucle" },
    "steps": [
      {
        "title": "Un instrument sur lequel on tape",
        "text": [
          "Mara joue un set de 20 minutes ce soir, et son instrument est un onglet de navigateur : <b>Strudel</b>, sur strudel.cc. Rien à installer.",
          "Elle tape une ligne : <code>s(\"bd sd\")</code>. <code>bd</code> est une grosse caisse (bass drum), <code>sd</code> une caisse claire (snare). Rien ne sonne encore."
        ],
        "metrics": [
          { "label": "À installer", "value": "rien" },
          { "label": "Set", "value": "20 min" }
        ],
        "flows": [ "s(\"bd sd\")" ]
      },
      {
        "title": "Ctrl+Enter : le texte devient un pattern",
        "text": [
          "Elle appuie sur Ctrl+Enter. Strudel lit la ligne et en fait un <b>pattern</b> : une grosse caisse, puis une snare, encore et encore.",
          "Le texte n'est qu'une recette. Le pattern est ce qui joue."
        ],
        "flows": [ "s(\"bd sd\")" ]
      },
      {
        "title": "Le pattern boucle tout seul",
        "text": [
          "Les enceintes jouent grosse caisse, snare, grosse caisse, snare. Un passage dans le pattern est un <b>cycle</b>, et il dure 2 secondes.",
          "Mara a les mains libres : la boucle continue jusqu'à ce qu'elle la change ou l'arrête."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Sons par cycle", "value": "2" }
        ],
        "flows": [ "bd", "sd" ]
      },
      {
        "title": "Changer le texte pendant que ça joue",
        "text": [
          "Elle modifie la ligne en <code>s(\"bd sd cp hh\")</code>, ce qui ajoute un clap et un hi-hat, et appuie de nouveau sur Ctrl+Enter.",
          "La musique ne s'arrête pas pour repartir. Le nouveau pattern prend le relais presque aussitôt, calé sur l'ancien. C'est ça, le <b>live coding</b>."
        ],
        "takeaway": "Modifier, Ctrl+Enter, écouter. La boucle n'a jamais besoin de s'arrêter.",
        "subs": { "pattern": "bd, sd, cp, hh, à chaque cycle" },
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Sons par cycle", "value": "4" }
        ],
        "flows": [ "nouvelle ligne", "bd sd cp hh" ]
      },
      {
        "title": "Ctrl+. est l'interrupteur",
        "text": [
          "Pour tout arrêter, elle appuie sur <b>Ctrl+.</b> (Ctrl et la touche point). Silence, tout de suite.",
          "Voilà tout l'instrument : taper, Ctrl+Enter pour entendre, Ctrl+. pour arrêter. Tout le reste de ce cours parle de ce qu'il faut taper."
        ],
        "takeaway": "Ctrl+Enter joue ou met à jour. Ctrl+. arrête.",
        "subs": { "out": "silence" }
      }
    ],
    "quiz": [
      {
        "q": "La boucle de Mara joue. Elle change \"bd sd\" en \"bd sd hh\" dans l'éditeur et attend. Qu'entend-elle ?",
        "options": [
          "L'ancienne boucle, inchangée, jusqu'à ce qu'elle appuie sur Ctrl+Enter",
          "La nouvelle boucle, car Strudel lit le texte pendant qu'elle tape",
          "Le silence, car modifier le texte coupe le son",
          "L'ancienne et la nouvelle boucle l'une sur l'autre"
        ],
        "why": "Le texte n'est qu'une recette. Strudel en fait un nouveau pattern quand vous appuyez sur Ctrl+Enter, pas avant."
      },
      {
        "q": "Au milieu du set, un pattern sonne faux et Mara veut le silence tout de suite. Sur quoi appuie-t-elle ?",
        "options": [ "Ctrl+.", "Ctrl+Enter", "Escape", "Ctrl+Z" ],
        "why": "Ctrl+. coupe tous les sons. Ctrl+Enter rejouerait le code."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "De quoi est faite une ligne",
    "summary": "Mara démonte sa ligne de batterie : un nom de fonction, un rythme entre guillemets et une méthode chaînée qui ajoute un réglage à chaque son.",
    "nodes": {
      "fn": { "label": "s( … )", "sub": "un nom de fonction", "tag": "fonction" },
      "str": { "label": "\"bd hh sd hh\"", "sub": "du texte entre guillemets doubles", "tag": "pattern" },
      "quotes": { "label": "Deux sortes de guillemets", "sub": "\"doubles\" : un pattern · 'simples' : du texte brut" },
      "c1": { "label": "bd", "sub": "s: bd" },
      "c2": { "label": "hh", "sub": "s: hh" },
      "c3": { "label": "sd", "sub": "s: sd" },
      "c4": { "label": "hh", "sub": "s: hh" },
      "bank": { "label": ".bank(\"RolandTR909\")", "sub": "une méthode chaînée", "tag": "fonction" }
    },
    "edges": { "f-s": "lit" },
    "steps": [
      {
        "title": "Une ligne, trois parties",
        "text": [
          "La ligne de batterie de Mara est <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. On dirait un seul long mot, mais elle a trois parties.",
          "Un nom, un texte entre guillemets et un second nom qui commence par un point. Presque chaque ligne de <b>code Strudel</b> a cette forme."
        ],
        "metrics": [ { "label": "Parties", "value": "3" } ]
      },
      {
        "title": "s est une fonction",
        "text": [
          "<code>s</code> est l'abréviation de sound. C'est une <b>fonction</b> : un outil qui a un nom, qui prend ce qu'il y a entre ses parenthèses et en fait une seule chose.",
          "Le rôle de <code>s</code> est de choisir quels sons jouent."
        ],
        "flows": [ "quels sons ?" ]
      },
      {
        "title": "Les guillemets contiennent un petit langage de rythme",
        "text": [
          "Le texte entre guillemets doubles est de la <b>mini-notation</b>, un petit langage pour le rythme. Quatre noms séparés par des espaces deviennent quatre sons, l'un après l'autre.",
          "Ils se partagent un cycle de 2 secondes, donc chaque son reçoit 0,5 s. Chacun porte un seul réglage : son nom."
        ],
        "metrics": [
          { "label": "Sons", "value": "4" },
          { "label": "Chacun", "value": "0,5 s" },
          { "label": "Réglages par son", "value": "1" }
        ],
        "flows": [ "bd", "hh", "sd", "hh" ]
      },
      {
        "title": "Un point ajoute un réglage de plus",
        "text": [
          "Le point colle une seconde fonction à la première. C'est le <b>chaînage</b>. <code>.bank(\"RolandTR909\")</code> ajoute un réglage, la boîte à rythmes, à chaque son du pattern.",
          "Le rythme reste le même : toujours quatre sons de 0,5 s. Chaque son porte maintenant deux réglages."
        ],
        "takeaway": "La première fonction fixe le rythme. Chaque .méthode() qui suit ajoute un réglage à chaque son.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          { "label": "Sons", "value": "4" },
          { "label": "Chacun", "value": "0,5 s" },
          { "label": "Réglages par son", "value": "2" }
        ],
        "flows": [ "bank", null, null, null ]
      },
      {
        "title": "Guillemets doubles ou simples",
        "text": [
          "Un détail piège les débutants. Un texte entre guillemets doubles est lu comme un pattern. Un texte entre guillemets simples est une <b>chaîne brute</b> : Strudel la prend telle quelle, sans y chercher de rythme.",
          "Donc <code>s('bd hh sd hh')</code> demande un seul son au nom long et bizarre, et ne joue rien."
        ],
        "takeaway": "Fonction, pattern entre guillemets doubles, puis méthodes chaînées. Lisez toute ligne Strudel dans cet ordre."
      }
    ],
    "quiz": [
      {
        "q": "Mara écrit s(\"bd sd\").gain(0.5). Combien de sons jouent dans un cycle, et que fait .gain(0.5) ?",
        "options": [
          "2 sons, et chacun reçoit le réglage gain 0.5",
          "3 sons : bd, sd et un troisième créé par gain",
          "2 sons, mais seul le dernier, sd, reçoit gain 0.5",
          "1 son, car gain remplace ce que s a créé"
        ],
        "why": "La première fonction et son pattern décident du nombre de sons. Une méthode chaînée ajoute un réglage à chacun d'eux."
      },
      {
        "q": "Un ami tape s('bd hh') avec des guillemets simples et n'entend rien. Pourquoi ?",
        "options": [
          "Les guillemets simples donnent du texte brut, donc Strudel cherche un seul son nommé \"bd hh\" et ne le coupe pas en deux",
          "Les guillemets simples coupent le son d'un pattern jusqu'à ce qu'on appuie deux fois sur Ctrl+Enter",
          "Un pattern a besoin d'au moins quatre sons pour jouer",
          "La fonction s ne marche qu'avec .bank()"
        ],
        "why": "Seul le texte entre guillemets doubles est lu comme de la mini-notation. Le texte entre guillemets simples est transmis tel quel."
      }
    ]
  }
});
