// Français: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Un pattern répond à des questions sur le temps",
    "summary": "Mara imagine son pattern comme une bande avec une tête de lecture. C'est autre chose : une règle qui peut dire ce qui se passe dans n'importe quel intervalle de temps, sans se souvenir d'où elle en était.",
    "nodes": {
      "sched": { "label": "Planificateur", "sub": "pose les questions" },
      "pat": { "label": "Pattern", "sub": "\"c3 [eb3 g3]\"" },
      "h0": { "label": "c3", "sub": "0 → 1/2" },
      "h1": { "label": "eb3", "sub": "1/2 → 3/4" },
      "h2": { "label": "g3", "sub": "3/4 → 1" },
      "rule": { "label": "Ni tête de lecture, ni mémoire", "sub": "la même question reçoit toujours la même réponse" }
    },
    "edges": { "q": "un intervalle" },
    "groups": { "g1": "la réponse" },
    "steps": [
      {
        "title": "Pas une bande",
        "text": [
          "Il est naturel d'imaginer le pattern de Mara comme une bande : une liste de notes avec une tête de lecture qui avance dessus et se souvient d'où elle est.",
          "Strudel marche autrement. Un pattern est une <b>fonction du temps</b> : vous lui donnez un intervalle de temps, il vous dit ce qui s'y passe. Il faut que quelqu'un pose la question, et c'est le travail du planificateur (scheduler)."
        ]
      },
      {
        "title": "Question : que se passe-t-il du cycle 0 au cycle 1 ?",
        "text": [
          "Interrogez le pattern sur le premier cycle. Il répond par trois événements. Strudel appelle un événement un <b>hap</b>.",
          "c3 remplit la première moitié du cycle. Les crochets serrent eb3 et g3 dans la seconde moitié, un quart chacun. En secondes : c3 dure 1 s, les deux autres 0,5 s chacun."
        ],
        "labels": { "q": "cycle 0 à 1 ?" },
        "metrics": [
          { "label": "Demandé", "value": "cycle 0 à 1" },
          { "label": "Haps dans la réponse", "value": "3" }
        ],
        "flows": [ null, "3 haps" ]
      },
      {
        "title": "Un hap est une valeur avec un début et une fin",
        "text": [
          "Chaque hap porte trois choses : quoi jouer, quand ça commence et quand ça finit. Le début et la fin forment son <b>intervalle de temps</b>, mesuré en cycles.",
          "Rien dans un hap ne dit « joue-moi après le précédent ». Chaque hap connaît sa propre place dans le temps."
        ],
        "metrics": [
          { "label": "c3", "value": "de 0 s à 1 s" },
          { "label": "eb3", "value": "de 1 s à 1,5 s" },
          { "label": "g3", "value": "de 1,5 s à 2 s" }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Une question plus petite reçoit une réponse plus petite",
        "text": [
          "Interrogez-le seulement sur la seconde moitié du cycle, de 1/2 à 1. La réponse contient eb3 et g3. c3 n'est pas dans cet intervalle, donc il est laissé de côté.",
          "Interroger un pattern sur un intervalle de temps s'appelle une <b>requête</b> (query). L'intervalle peut être un cycle entier, la moitié d'un cycle ou quelques millisecondes."
        ],
        "labels": { "q": "cycle 1/2 à 1 ?" },
        "metrics": [
          { "label": "Demandé", "value": "cycle 1/2 à 1" },
          { "label": "Haps dans la réponse", "value": "2" }
        ],
        "flows": [ null, "2 haps" ]
      },
      {
        "title": "Le cycle 7 est aussi facile que le cycle 0",
        "text": [
          "Interrogez-le maintenant sur le cycle 7 à 8, à 14 secondes dans la musique. Le pattern répond tout de suite : c3 de 7 à 7 1/2, eb3 jusqu'à 7 3/4, g3 jusqu'à 8.",
          "Il n'a pas joué les cycles 0 à 6 avant. Il calcule la réponse à partir des nombres de la question, comme une formule. Il est <b>sans état</b> : il ne garde aucune position."
        ],
        "takeaway": "Un pattern ne stocke aucune position. On peut l'interroger sur n'importe quel intervalle, à n'importe quel moment.",
        "subs": { "h0": "7 → 7 1/2", "h1": "7 1/2 → 7 3/4", "h2": "7 3/4 → 8" },
        "labels": { "q": "cycle 7 à 8 ?" },
        "metrics": [
          { "label": "Demandé", "value": "cycle 7 à 8" },
          { "label": "Cycles joués avant", "value": "0" }
        ],
        "flows": [ null, "3 haps" ]
      },
      {
        "title": "Même question, même réponse",
        "text": [
          "Comme le pattern ne se souvient de rien, l'interroger deux fois sur le même intervalle donne deux fois les mêmes haps. Les programmeurs appellent cela une <b>fonction pure</b>.",
          "Vous en avez déjà vu une conséquence : le hasard qui se répète, cycle après cycle. La leçon suivante montre la plus grande : changer le code pendant que la musique joue."
        ],
        "takeaway": "Pattern = une fonction qui va d'un intervalle de temps aux haps qu'il contient.",
        "labels": { "q": "un intervalle au choix" }
      }
    ],
    "quiz": [
      {
        "q": "On demande au pattern \"bd sd\" ce qui se passe du cycle 99 au cycle 100. Que doit-il se passer d'abord ?",
        "options": [
          "Rien : il calcule la réponse directement (bd de 99 à 99 1/2, sd de 99 1/2 à 100)",
          "Il doit jouer les cycles 0 à 98 pour arriver à cette position",
          "Il doit chercher la position 99 dans une liste de notes stockée",
          "Il doit attendre que l'horloge arrive au cycle 99"
        ],
        "why": "Un pattern est une fonction du temps et ne garde aucune position. On peut l'interroger directement sur n'importe quel intervalle, et la réponse se calcule à partir de l'intervalle lui-même."
      },
      {
        "q": "On interroge le pattern \"c3 eb3 g3 bb3\" sur l'intervalle de 1/2 à 1 du premier cycle. Quels haps sont dans la réponse ?",
        "options": [ "g3 et bb3", "c3 et eb3", "Les quatre notes", "Seulement bb3" ],
        "why": "Quatre notes se partagent le cycle, un quart chacune. Une requête rend les haps situés dans l'intervalle demandé : g3 (de 1/2 à 3/4) et bb3 (de 3/4 à 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Pourquoi vous pouvez changer le code en plein morceau",
    "summary": "Mara ouvre le filtre de sa basse pendant qu'elle joue et le rythme ne trébuche jamais : un planificateur demande au pattern courant les 50 ms suivantes, encore et encore, et la question suivante va simplement au nouveau pattern.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "modifie en live" },
      "editor": { "label": "Éditeur de code", "sub": "strudel.cc", "tag": "REPL" },
      "patA": { "label": "Pattern A", "sub": "basse avec .lpf(800)" },
      "patB": { "label": "Pattern B", "sub": "basse avec .lpf(2000)" },
      "sched": { "label": "Planificateur", "sub": "demande toutes les 50 ms" },
      "out": { "label": "Enceintes", "sub": "la ligne de basse", "tag": "audio" }
    },
    "edges": { "m-e": "tape", "e-a": "Ctrl+Enter", "qa": "50 ms suivantes ?", "ha": "haps", "s-o": "0,1 s d'avance", "e-b": "Ctrl+Enter", "qb": "50 ms suivantes ?", "hb": "haps" },
    "steps": [
      {
        "title": "L'énigme",
        "text": [
          "La basse de Mara joue. Elle change <code>.lpf(800)</code> en <code>.lpf(2000)</code>, appuie sur Ctrl+Enter, et le son s'ouvre. Le rythme ne trébuche pas, ne redémarre pas, ne saute pas.",
          "Un lecteur de musique devrait arrêter l'ancien fichier et en charger un nouveau. Strudel fait une <b>mise à jour sans coupure</b>. La leçon précédente en donne la raison : un pattern ne garde aucune position."
        ]
      },
      {
        "title": "Le planificateur demande toutes les 50 ms",
        "text": [
          "Un pattern ne produit aucun son par lui-même. Une partie de Strudel appelée le <b>planificateur</b> (scheduler) fait tourner une horloge et, toutes les 50 millisecondes, pose une question au pattern courant : que se passe-t-il dans la petite tranche de temps qui vient ?",
          "Cela fait 20 questions par seconde, et 40 pour chaque cycle de 2 s. Chaque réponse est une poignée de haps, souvent aucun."
        ],
        "metrics": [
          { "label": "Une question toutes les", "value": "50 ms" },
          { "label": "Par seconde", "value": "20" },
          { "label": "Par cycle", "value": "40" }
        ]
      },
      {
        "title": "Les haps sont réservés 0,1 s à l'avance",
        "text": [
          "Le planificateur donne chaque hap au moteur audio avec une heure de début exacte, environ 0,1 s dans le futur. Cette avance, c'est le <b>lookahead</b>.",
          "Elle laisse au navigateur le temps de préparer le son, donc chaque note commence pile à l'heure même quand l'ordinateur est occupé."
        ],
        "metrics": [ { "label": "Lookahead", "value": "0,1 s" } ]
      },
      {
        "title": "Ctrl+Enter construit un second pattern",
        "text": [
          "Mara appuie maintenant sur Ctrl+Enter. Strudel relit le code et construit un nouveau pattern, B, avec le filtre à 2000 Hz.",
          "Rien n'est arrêté. À cet instant, les deux patterns existent, et il ne reste au planificateur qu'un petit travail : un <b>échange</b>. Il note que B est maintenant le pattern courant."
        ],
        "labels": { "m-e": ".lpf(2000)" },
        "metrics": [
          { "label": "Pattern A", "value": "répond encore" },
          { "label": "Pattern B", "value": "prêt" }
        ]
      },
      {
        "title": "La question suivante va à B",
        "text": [
          "Au plus 50 ms plus tard, le planificateur redemande, et cette question va au pattern B. L'horloge ne s'est pas arrêtée, donc la question porte sur le même moment du morceau que si elle était allée à A.",
          "B n'a aucune position à rattraper. Il répond directement pour ce <b>moment du cycle</b>, et la basse continue, plus brillante."
        ],
        "takeaway": "Même horloge, nouveau pattern. Rien ne redémarre.",
        "subs": { "out": "basse plus brillante" },
        "labels": { "hb": "haps, lpf 2000" },
        "metrics": [ { "label": "Horloge", "value": "jamais arrêtée" } ]
      },
      {
        "title": "Entendu en 0,15 s environ",
        "text": [
          "Faites le compte : au plus 50 ms jusqu'à la question suivante, plus les 0,1 s de lookahead. Le changement arrive aux enceintes en 0,15 s environ.",
          "Ce délai est la <b>latence</b> de l'instrument. C'est moins d'un tiers d'un temps de 0,5 s, assez court pour jouer à l'oreille."
        ],
        "takeaway": "Le planificateur interroge le pattern courant, quel qu'il soit. C'est pour ça que vous pouvez changer le code en plein morceau.",
        "metrics": [
          { "label": "Attente d'une question", "value": "≤ 50 ms" },
          { "label": "Lookahead", "value": "+ 100 ms" },
          { "label": "Entendu en", "value": "≈ 0,15 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara appuie sur Ctrl+Enter au milieu du cycle 12 avec un nouveau pattern de batterie. Où commence le nouveau pattern ?",
        "options": [
          "Au milieu du cycle 12, exactement là où en est le morceau",
          "Au début de son propre cycle 0",
          "Au début du cycle 13, quand l'ancien pattern a fini",
          "Là où la tête de lecture de l'ancien pattern était enregistrée"
        ],
        "why": "L'horloge continue de tourner et la question suivante, sur la tranche de temps en cours, va au nouveau pattern. Un pattern n'a pas de position à lui, donc il répond pour ce moment."
      },
      {
        "q": "Imaginez un planificateur qui ne demanderait que toutes les 500 ms, avec le même lookahead de 0,1 s. Quelle est la plus longue attente avant d'entendre un changement ?",
        "options": [ "Environ 0,6 s", "Environ 0,15 s", "Environ 0,1 s", "Environ 0,5 s" ],
        "why": "Dans le pire cas, le changement tombe juste après une question : un intervalle entier d'attente (500 ms) plus le lookahead (100 ms). Strudel demande toutes les 50 ms pour garder ce délai à 0,15 s."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Chaque appel chaîné ajoute un champ à l'événement",
    "summary": "Mara regarde à l'intérieur d'un hap de sa ligne de basse et y trouve une petite liste étiquetée : chaque appel de la chaîne a écrit une entrée, et le moteur audio les lit toutes.",
    "nodes": {
      "cNote": { "label": "note", "sub": "note(\"c2 c3 eb2 g2\")", "tag": "contrôle" },
      "cS": { "label": "s", "sub": ".s(\"sawtooth\")", "tag": "contrôle" },
      "cLpf": { "label": "lpf", "sub": ".lpf(800)", "tag": "contrôle" },
      "fNote": { "label": "note: c2" },
      "fS": { "label": "s: sawtooth" },
      "fLpf": { "label": "cutoff: 800" },
      "eng": { "label": "Moteur audio", "sub": "lit chaque champ", "tag": "audio" },
      "a0": { "label": "bd", "sub": "0 s" },
      "a1": { "label": "bd", "sub": "0,5 s" },
      "a2": { "label": "bd", "sub": "1 s" },
      "a3": { "label": "bd", "sub": "1,5 s" },
      "b0": { "label": "n: 0", "sub": "première moitié du cycle" },
      "b1": { "label": "n: 1", "sub": "seconde moitié du cycle" },
      "c0": { "label": "s: bd, n: 0" },
      "c1": { "label": "s: bd, n: 0" },
      "c2": { "label": "s: bd, n: 1" },
      "c3": { "label": "s: bd, n: 1" }
    },
    "edges": { "n-f": "écrit", "s-f": "ajoute", "l-f": "ajoute", "f-e": "un seul objet" },
    "groups": { "g1": "premier hap : de 0 s à 0,5 s" },
    "steps": [
      {
        "title": "Qu'y a-t-il dans un hap ?",
        "text": [
          "Un pattern répond par des haps, et chaque hap a un intervalle de temps et une <b>valeur</b>. Mara regarde la valeur du premier hap de sa ligne de basse.",
          "Après <code>note(\"c2 c3 eb2 g2\")</code> seul, le cycle a 4 haps de 0,5 s. La valeur du premier est une liste avec une seule entrée étiquetée : note vaut c2."
        ],
        "metrics": [
          { "label": "Haps par cycle", "value": "4" },
          { "label": "Champs dans chacun", "value": "1" }
        ]
      },
      {
        "title": ".s(\"sawtooth\") ajoute un deuxième champ",
        "text": [
          "L'appel suivant de la chaîne ne change ni le placement ni les notes. Il ajoute une entrée de plus à chaque hap : s vaut sawtooth.",
          "Les fonctions comme note, s et lpf s'appellent des <b>contrôles</b>. Chaque contrôle écrit un champ nommé dans la valeur du hap."
        ],
        "metrics": [
          { "label": "Haps par cycle", "value": "4" },
          { "label": "Champs dans chacun", "value": "2" }
        ]
      },
      {
        "title": ".lpf(800) en ajoute un troisième",
        "text": [
          "L'appel du filtre fait pareil. Un détail : lpf range son nombre sous le nom de champ <b>cutoff</b>, la fréquence de coupure du filtre.",
          "Le premier hap contient maintenant trois entrées. Les trois autres haps sont pareils, avec c3, eb2 et g2 comme note."
        ],
        "metrics": [
          { "label": "Haps par cycle", "value": "4" },
          { "label": "Champs dans chacun", "value": "3" }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "Le moteur audio lit les champs",
        "text": [
          "Quand vient l'heure du hap, le planificateur donne cet objet au <b>moteur audio</b>. Il lit s pour choisir le son, note pour la hauteur, cutoff pour le filtre.",
          "Le moteur cherche les champs par leur nom. C'est pour ça que l'ordre des appels d'effets dans votre code ne compte pas : le résultat est le même objet."
        ],
        "takeaway": "Une chaîne de contrôles construit un objet par hap. Le moteur audio le lit."
      },
      {
        "title": "Le premier pattern fixe le rythme",
        "text": [
          "Et si deux contrôles ont des rythmes différents ? Dans <code>s(\"bd*4\").n(\"0 1\")</code>, le premier a 4 événements, le second 2.",
          "La <b>structure</b>, c'est-à-dire quand les choses arrivent, vient du premier pattern. Le suivant ajoute seulement sa valeur à chaque coup qui tombe dedans : 4 coups, avec n 0, 0, 1, 1."
        ],
        "takeaway": "Le rythme vient du premier pattern, les champs en plus viennent des autres.",
        "metrics": [
          { "label": "s(\"bd*4\")", "value": "4 événements" },
          { "label": "n(\"0 1\")", "value": "2 événements" },
          { "label": "Résultat", "value": "4 coups" }
        ],
        "flows": [ "n: 0", null, "n: 1", null ]
      }
    ],
    "quiz": [
      {
        "q": "Mara joue s(\"hh*4\").gain(\"1 0.5\"). Qu'entend-elle dans un cycle ?",
        "options": [
          "4 hi-hats : deux au gain 1, puis deux au gain 0.5",
          "2 hi-hats : un au gain 1, un au gain 0.5",
          "4 hi-hats, en alternant gain 1 et 0.5",
          "6 hi-hats : 4 venus de s et 2 venus de gain"
        ],
        "why": "Le rythme vient du premier pattern : 4 hi-hats. gain ajoute seulement un champ à chacun. Les hi-hats de la première moitié du cycle reçoivent 1, ceux de la seconde moitié reçoivent 0.5."
      },
      {
        "q": "Quelle est la valeur du hap que produit s(\"bd\").room(0.5) ?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Deux haps : { s: 'bd' } et { room: 0.5 }",
          "Un fichier audio avec la reverb déjà mixée",
          "{ s: 'bd' } seulement : les effets ne sont pas stockés dans le hap"
        ],
        "why": "Chaque contrôle de la chaîne ajoute un champ nommé au même objet. Le son est fabriqué plus tard, quand le moteur audio lit cet objet."
      }
    ]
  }
});
