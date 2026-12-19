// Français: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Une virgule empile des rangées dans un cycle",
    "summary": "Mara construit un beat house à partir de trois rangées, kick, clap et hi-hat, dans une seule chaîne. Chaque rangée remplit le même cycle de 2 s, donc elles s'alignent.",
    "nodes": {
      "k1": { "label": "bd", "sub": "à 0 s" },
      "k2": { "label": "bd", "sub": "à 0,5 s" },
      "k3": { "label": "bd", "sub": "à 1 s" },
      "k4": { "label": "bd", "sub": "à 1,5 s" },
      "c1": { "label": "cp", "sub": "à 0,5 s" },
      "c2": { "label": "cp", "sub": "à 1,5 s" },
      "h1": { "label": "hh", "sub": "à 0,25 s" },
      "h2": { "label": "hh", "sub": "à 0,75 s" },
      "h3": { "label": "hh", "sub": "à 1,25 s" },
      "h4": { "label": "hh", "sub": "à 1,75 s" },
      "bank": { "label": ".bank(\"RolandTR909\")", "sub": "un réglage pour les trois rangées" }
    },
    "edges": {},
    "groups": { "gk": "bd*4 · kick", "gc": "[~ cp]*2 · clap", "gh": "[~ hh]*4 · hi-hat" },
    "steps": [
      {
        "title": "Une rangée : le kick",
        "text": [
          "Mara commence son beat house avec <code>s(\"bd*4\")</code> : quatre kicks par cycle, un toutes les 0,5 s. Cette pulsation régulière, c'est le <b>beat</b>.",
          "Elle veut un clap et des hi-hats par-dessus. Tapés après le kick avec des espaces, ils feraient la queue derrière lui et partageraient son temps."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Rangées", "value": "1" },
          { "label": "Coups par cycle", "value": "4" }
        ]
      },
      {
        "title": "Une virgule commence une deuxième rangée",
        "text": [
          "Elle tape une <b>virgule</b>, puis <code>[~ cp]*2</code>. Une virgule veut dire « en même temps ». Ce qui suit est une nouvelle rangée qui a tout le cycle de 2 s pour elle.",
          "La rangée du clap est un silence et un clap, joués deux fois. Les claps commencent à 0,5 s et 1,5 s."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Rangées", "value": "2" },
          { "label": "Coups par cycle", "value": "6" }
        ]
      },
      {
        "title": "Une troisième rangée pour les hi-hats",
        "text": [
          "Encore une virgule, puis <code>[~ hh]*4</code> : un silence de 0,25 s et un hi-hat de 0,25 s, quatre fois.",
          "Les hi-hats commencent à 0,25 s, 0,75 s, 1,25 s et 1,75 s. C'est pile à mi-chemin entre deux kicks : le <b>contretemps</b>."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Rangées", "value": "3" },
          { "label": "Coups par cycle", "value": "10" }
        ]
      },
      {
        "title": "Les rangées s'alignent",
        "text": [
          "Chaque rangée divise les mêmes 2 s de son côté, donc les rangées restent <b>synchronisées</b>. Lisez une colonne de haut en bas : le premier clap et le deuxième kick commencent tous deux à 0,5 s.",
          "Les claps tombent sur les kicks 2 et 4. Les hi-hats remplissent les trous entre les kicks."
        ],
        "takeaway": "a, b joue a et b ensemble. Chaque côté est serré dans le même cycle.",
        "metrics": [
          { "label": "Kick 2 + clap 1", "value": "0,5 s" },
          { "label": "Kick 4 + clap 2", "value": "1,5 s" }
        ]
      },
      {
        "title": "Une seule chaîne pour toutes les rangées",
        "text": [
          "Les trois rangées vivent dans une seule chaîne de texte, donc elles forment un seul pattern. Une méthode chaînée à la suite touche chaque rangée.",
          "<code>.bank(\"RolandTR909\")</code> donne au kick, au clap et aux hi-hats le son de la même boîte à rythmes. Voilà le <b>beat house</b> de Mara : 10 coups par cycle en une ligne."
        ],
        "takeaway": "Les espaces mettent les sons l'un après l'autre. Les virgules mettent les rangées l'une sur l'autre.",
        "metrics": [
          { "label": "Rangées", "value": "3" },
          { "label": "Coups par cycle", "value": "10" },
          { "label": "Boîte à rythmes", "value": "TR909" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Au tempo par défaut (cycle = 2 s), combien dure chaque case de hi-hat dans s(\"bd sd, hh hh hh\") ?",
        "options": [
          "Environ 0,67 s : la rangée des hi-hats divise le cycle de 2 s par ses 3 éléments",
          "0,4 s : cinq sons se partagent le cycle",
          "1 s : comme bd et sd",
          "Environ 0,33 s : la rangée des hi-hats n'a que la moitié du cycle"
        ],
        "why": "Chaque côté d'une virgule a tout le cycle pour lui. Deux éléments reçoivent 1 s chacun ; trois éléments reçoivent 2 s ÷ 3 ≈ 0,67 s chacun."
      },
      {
        "q": "Mara joue s(\"bd*2, hh*4\"). Quels hi-hats commencent en même temps qu'un kick ?",
        "options": [
          "Les hi-hats 1 et 3, à 0 s et 1 s",
          "Les hi-hats 2 et 4, à 0,5 s et 1,5 s",
          "Les quatre hi-hats",
          "Aucun : une virgule joue d'abord la rangée du kick, puis celle des hi-hats"
        ],
        "why": "Les deux rangées partagent le cycle de 2 s. Les kicks commencent à 0 s et 1 s ; les hi-hats à 0, 0,5, 1 et 1,5 s. Le premier et le troisième hi-hat coïncident avec les kicks."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: donne sa propre ligne à chaque partie",
    "summary": "Mara écrit batterie, basse et mélodie sur trois lignes et n'en entend qu'une. Avec $: devant, les trois jouent ensemble, et _$: en coupe une sans l'effacer.",
    "nodes": {
      "editor": { "label": "Éditeur de code", "sub": "trois lignes", "tag": "REPL" },
      "drums": { "label": "Batterie", "sub": "ignorée", "tag": "pattern" },
      "bass": { "label": "Basse", "sub": "ignorée", "tag": "pattern" },
      "mel": { "label": "Mélodie", "sub": "la dernière ligne : joue", "tag": "pattern" },
      "out": { "label": "Enceintes", "sub": "mélodie seule", "tag": "audio" },
      "signs": { "label": "Deux signes", "sub": "$: jouer · _$: couper" }
    },
    "edges": { "e-d": "ligne 1", "e-b": "ligne 2", "e-m": "ligne 3" },
    "steps": [
      {
        "title": "Trois lignes, un seul son",
        "text": [
          "Mara tape sa batterie, sa basse et sa mélodie sur trois lignes et appuie sur Ctrl+Enter. Elle n'entend que la mélodie de piano.",
          "C'est le <b>piège de la dernière ligne</b>. Quand des patterns simples se suivent, Strudel ne joue que le dernier. Les deux lignes du dessus sont jetées."
        ],
        "metrics": [
          { "label": "Lignes écrites", "value": "3" },
          { "label": "Lignes entendues", "value": "1" }
        ],
        "flows": [ null, "mélodie" ]
      },
      {
        "title": "$: devant chaque ligne",
        "text": [
          "Elle met <b>$:</b> devant chaque pattern. Le signe dollar et les deux-points disent à Strudel : joue celui-ci aussi, à côté des autres.",
          "Trois patterns tournent maintenant en même temps. Ils partagent la même horloge, donc chacun commence son cycle au même moment."
        ],
        "takeaway": "Un $: par partie. Sans lui, seul le dernier pattern joue.",
        "subs": {
          "drums": "$: 10 coups par cycle",
          "bass": "$: 4 notes par cycle",
          "mel": "$: 4 notes par cycle",
          "out": "les trois parties",
          "editor": "trois lignes $:"
        },
        "labels": { "e-d": "$:", "e-b": "$:", "e-m": "$:" },
        "metrics": [
          { "label": "Lignes écrites", "value": "3" },
          { "label": "Lignes entendues", "value": "3" }
        ],
        "flows": [ "batterie", "basse", "mélodie" ]
      },
      {
        "title": "_$: coupe une partie",
        "text": [
          "Au milieu de son set, Mara veut que la basse se taise un moment. Elle tape un tiret bas devant : <code>_$:</code>, et appuie sur Ctrl+Enter.",
          "La ligne est <b>coupée</b>. Son code reste dans l'éditeur, prêt à revenir. La batterie et la mélodie continuent de jouer."
        ],
        "subs": { "bass": "_$: coupée, pas effacée", "out": "batterie + mélodie" },
        "labels": { "e-b": "_$:" },
        "metrics": [
          { "label": "Lignes écrites", "value": "3" },
          { "label": "Lignes entendues", "value": "2" }
        ],
        "flows": [ "_$:", null, null ]
      },
      {
        "title": "Effacez le tiret bas : la basse revient",
        "text": [
          "Seize cycles plus tard, soit 32 s, elle enlève le tiret bas et appuie sur Ctrl+Enter. La basse revient <b>en rythme</b> avec le reste, car tous les patterns suivent la même horloge.",
          "Un caractère en moins, un caractère en plus. C'est comme ça qu'un live coder crée la tension et la relâche."
        ],
        "subs": { "bass": "$: 4 notes par cycle", "out": "les trois parties" },
        "labels": { "e-b": "$:" },
        "metrics": [
          { "label": "Coupée pendant", "value": "16 cycles = 32 s" },
          { "label": "Lignes entendues", "value": "3" }
        ],
        "flows": [ "$:", "basse" ]
      },
      {
        "title": "Une ligne par partie",
        "text": [
          "À partir d'ici, le morceau de Mara est une liste de lignes <code>$:</code> : batterie, basse, mélodie et, plus tard, accords. Chaque ligne est une <b>partie</b> qu'elle peut changer ou couper seule.",
          "Elle modifie une ligne, appuie sur Ctrl+Enter, et les autres parties continuent de jouer comme avant."
        ],
        "takeaway": "$: joue un pattern à côté des autres. _$: le coupe et garde le code.",
        "metrics": [
          { "label": "Parties", "value": "3" },
          { "label": "Pour en couper une", "value": "1 caractère" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un ami tape deux lignes sans rien devant : s(\"bd*4\") et, en dessous, note(\"c2 g2\"). Qu'est-ce qui joue après Ctrl+Enter ?",
        "options": [
          "Seulement les notes c2 et g2 : le dernier pattern gagne",
          "Seulement le kick : le premier pattern gagne",
          "Les deux, le kick et les notes ensemble",
          "Rien : deux patterns sans $: sont une erreur"
        ],
        "why": "Sans $:, seul le dernier pattern est joué. Mettez $: devant chaque ligne pour entendre les deux."
      },
      {
        "q": "Mara veut que la batterie se taise pour un breakdown, et veut la retrouver plus tard d'une seule touche. Quel est le meilleur geste ?",
        "options": [
          "Changer le $: de la ligne de batterie en _$: et appuyer sur Ctrl+Enter",
          "Effacer la ligne de batterie et la retaper plus tard",
          "Appuyer sur Ctrl+. puis sur Ctrl+Enter quand la batterie doit revenir",
          "Remplacer chaque nom de batterie de la chaîne par ~"
        ],
        "why": "_$: coupe un seul pattern et garde son code, donc une seule touche le ramène. Ctrl+. arrêterait toutes les parties."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Les parenthèses répartissent les coups",
    "summary": "Mara veut trois kicks dans une mesure qui ne sonnent pas carrés. bd(3,8) répartit 3 coups sur 8 pas pour elle, et un seul nombre changé donne un nouveau rythme.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"bd ~ ~ bd ~ ~ bd ~\"" },
      "a1": { "label": "bd", "sub": "pas 1" },
      "a2": { "label": "~", "sub": "pas 2" },
      "a3": { "label": "~", "sub": "pas 3" },
      "a4": { "label": "bd", "sub": "pas 4" },
      "a5": { "label": "~", "sub": "pas 5" },
      "a6": { "label": "~", "sub": "pas 6" },
      "a7": { "label": "bd", "sub": "pas 7" },
      "a8": { "label": "~", "sub": "pas 8" },
      "b1": { "label": "hh", "sub": "pas 1" },
      "b2": { "label": "~", "sub": "pas 2" },
      "b3": { "label": "hh", "sub": "pas 3" },
      "b4": { "label": "hh", "sub": "pas 4" },
      "b5": { "label": "~", "sub": "pas 5" },
      "b6": { "label": "hh", "sub": "pas 6" },
      "b7": { "label": "hh", "sub": "pas 7" },
      "b8": { "label": "~", "sub": "pas 8" },
      "names": { "label": "Vieux rythmes, noms courts", "sub": "(3,8) : tresillo · (5,8) : cinquillo, tous deux de Cuba" }
    },
    "edges": { "g1": "3 pas", "g2": "3 pas" },
    "groups": { "ga": "kick · 8 pas de 0,25 s", "gb": "hi-hat · 8 pas de 0,25 s" },
    "steps": [
      {
        "title": "Trois kicks, tapés à la main",
        "text": [
          "Quatre kicks par mesure, ça sonne carré. Mara en veut trois, espacés pour que le rythme penche vers l'avant. Elle divise le cycle en 8 <b>pas</b> de 0,25 s et les tape un par un.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> marche, mais elle doit compter les silences, et une seule erreur casse le rythme."
        ],
        "metrics": [
          { "label": "Pas", "value": "8" },
          { "label": "Chaque pas", "value": "0,25 s" },
          { "label": "Éléments tapés", "value": "8" }
        ]
      },
      {
        "title": "bd(3,8) écrit la même chose",
        "text": [
          "Des parenthèses après un son donnent un <b>rythme euclidien</b>. Le premier nombre est le nombre de coups, le second le nombre de pas.",
          "<code>bd(3,8)</code> veut dire : 3 kicks, répartis sur 8 pas. Strudel place les silences. Le résultat est le pattern qu'elle a tapé à la main."
        ],
        "subs": { "pat": "\"bd(3,8)\"" },
        "metrics": [
          { "label": "Coups", "value": "3" },
          { "label": "Pas", "value": "8" },
          { "label": "Chaque pas", "value": "0,25 s" }
        ]
      },
      {
        "title": "Aussi régulier que 3 dans 8 peut l'être",
        "text": [
          "Huit pas ne se coupent pas en trois parts égales. Les coups sont donc répartis <b>le plus régulièrement possible</b> : les écarts sont de 3 pas, 3 pas et 2 pas.",
          "Les kicks commencent à 0 s, 0,75 s et 1,5 s. C'est ce dernier écart, plus court, qui pousse le rythme vers l'avant."
        ],
        "takeaway": "x(coups, pas) : les coups sont répartis sur les pas le plus régulièrement possible.",
        "subs": { "a1": "à 0 s", "a4": "à 0,75 s", "a7": "à 1,5 s" },
        "metrics": [
          { "label": "Écarts", "value": "3 + 3 + 2 pas" },
          { "label": "En secondes", "value": "0,75 + 0,75 + 0,5" }
        ]
      },
      {
        "title": "Changez un nombre, obtenez un nouveau rythme",
        "text": [
          "Pour le hi-hat, elle ajoute une virgule et <code>hh(5,8)</code> : 5 coups sur les mêmes 8 pas. Ils tombent sur les pas 1, 3, 4, 6 et 7.",
          "Les deux rangées utilisent la même <b>grille de pas</b> de 0,25 s, donc kick et hi-hat s'emboîtent. Chaque kick a un hi-hat par-dessus."
        ],
        "subs": { "pat": "\"bd(3,8), hh(5,8)\"" },
        "metrics": [
          { "label": "Kick", "value": "3 pas sur 8" },
          { "label": "Hi-hat", "value": "5 pas sur 8" },
          { "label": "Coups par cycle", "value": "8" }
        ]
      },
      {
        "title": "Une notation courte, beaucoup de rythmes classiques",
        "text": [
          "Ces patterns sont bien plus vieux que les ordinateurs. Trois sur huit, c'est le <b>tresillo</b> cubain ; cinq sur huit, c'est le cinquillo.",
          "Beaucoup de rythmes traditionnels du monde entier se révèlent être un certain nombre de coups répartis régulièrement sur un certain nombre de pas. Mara peut les essayer en changeant deux nombres."
        ],
        "takeaway": "Choisissez le nombre de coups et le nombre de pas. Strudel les espace pour vous.",
        "metrics": [
          { "label": "(3,8)", "value": "tresillo" },
          { "label": "(5,8)", "value": "cinquillo" },
          { "label": "Nombres tapés", "value": "2 par rythme" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Au tempo par défaut (cycle = 2 s), quand commencent les deux claps de s(\"cp(2,8)\") ?",
        "options": [
          "À 0 s et 1 s : les pas 1 et 5, le plus loin possible l'un de l'autre",
          "À 0 s et 0,25 s : les deux premiers pas",
          "À 0,5 s et 1,5 s : sur les temps 2 et 4",
          "À 0 s et 2 s : un à chaque limite de cycle"
        ],
        "why": "Deux coups répartis régulièrement sur 8 pas sont à 4 pas d'écart. Chaque pas dure 0,25 s, donc les claps commencent à 0 s et 1 s."
      },
      {
        "q": "Quel pattern a ses kicks aux mêmes moments que s(\"bd(4,8)\") ?",
        "options": [
          "s(\"bd*4\") : un kick toutes les 0,5 s",
          "s(\"bd*8\") : un kick à chaque pas",
          "s(\"bd(3,8)\") avec un kick de plus à la fin",
          "s(\"[bd bd bd bd] ~\") : quatre kicks dans la première moitié"
        ],
        "why": "Quatre coups répartis régulièrement sur 8 pas tombent un pas sur deux : 0, 0,5, 1 et 1,5 s. C'est le même placement que quatre kicks égaux."
      }
    ]
  }
});
