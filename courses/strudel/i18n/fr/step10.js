// Français: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast et slow changent la vitesse de tout le pattern",
    "summary": "Mara accélère et ralentit sa boucle de batterie d'un seul appel, puis découvre que le nombre dans l'appel peut lui-même être un pattern.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"bd hh sd hh\")" },
      "fn": { "label": "Fonction", "sub": ".fast(2)", "tag": "fonction" },
      "a0": { "label": "bd", "sub": "0,5 s" },
      "a1": { "label": "hh", "sub": "0,5 s" },
      "a2": { "label": "sd", "sub": "0,5 s" },
      "a3": { "label": "hh", "sub": "0,5 s" },
      "f0": { "label": "bd" },
      "f1": { "label": "hh" },
      "f2": { "label": "sd" },
      "f3": { "label": "hh" },
      "f4": { "label": "bd" },
      "f5": { "label": "hh" },
      "f6": { "label": "sd" },
      "f7": { "label": "hh" },
      "s0": { "label": "bd", "sub": "1 s" },
      "s1": { "label": "hh", "sub": "1 s" },
      "p0": { "label": "bd" },
      "p1": { "label": "hh" },
      "p2": { "label": "sd" },
      "p3": { "label": "hh" },
      "p4": { "label": "bd" },
      "p5": { "label": "hh" },
      "p6": { "label": "sd" },
      "p7": { "label": "hh" },
      "rule": { "label": "Presque tout argument peut être un pattern", "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")" }
    },
    "edges": { "p-f": "tout le pattern" },
    "groups": { "g1": "un cycle = 2 s", "g2": "les mêmes 2 s, avec .fast(2)", "g3": "les mêmes 2 s, avec .slow(2)", "g4": "le cycle suivant = 2 s" },
    "steps": [
      {
        "title": "La boucle à vitesse normale",
        "text": [
          "La boucle de batterie de base de Mara a 4 coups dans un cycle de 2 secondes, donc chaque coup reçoit 0,5 s.",
          "Pour la montée de son set, elle veut la même boucle à une autre vitesse, sans la retaper. Une <b>fonction de pattern</b> fait ça : elle prend un pattern entier et en rend un modifié."
        ],
        "metrics": [
          { "label": "Coups en 2 s", "value": "4" },
          { "label": "Un coup", "value": "0,5 s" }
        ]
      },
      {
        "title": ".fast(2) : le cycle tient deux fois",
        "text": [
          "Elle ajoute <code>.fast(2)</code> à la fin de la ligne. <b>fast</b> serre tout le pattern pour qu'il joue 2 fois dans un cycle.",
          "Les mêmes 2 secondes contiennent maintenant 8 coups de 0,25 s : bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          { "label": "Coups en 2 s", "value": "8" },
          { "label": "Un coup", "value": "0,25 s" }
        ],
        "flows": [ "bd hh sd hh", null ]
      },
      {
        "title": ".slow(2) : le cycle dure deux fois plus",
        "text": [
          "<b>slow</b> fait l'inverse. Avec <code>.slow(2)</code>, les 4 coups sont étalés sur 2 cycles, soit 4 secondes.",
          "Chaque coup dure maintenant 1 s. Dans les 2 premières secondes, vous n'entendez que bd et hh. Le sd et le dernier hh arrivent dans les 2 secondes suivantes."
        ],
        "subs": { "fn": ".slow(2)" },
        "metrics": [
          { "label": "Coups en 2 s", "value": "2" },
          { "label": "Un coup", "value": "1 s" }
        ],
        "flows": [ "bd hh sd hh", null ]
      },
      {
        "title": "Le nombre peut être un pattern",
        "text": [
          "Elle écrit maintenant <code>.fast(\"&lt;1 2&gt;\")</code>. Les chevrons donnent une valeur par cycle, donc la vitesse elle-même est un <b>argument en pattern</b>.",
          "Premier cycle : vitesse 1, 4 coups. Cycle suivant : vitesse 2, 8 coups. Puis ça recommence. Toutes les 4 secondes, elle entend 12 coups."
        ],
        "subs": { "fn": ".fast(\"<1 2>\")" },
        "metrics": [
          { "label": "Cycle 1", "value": "4 coups" },
          { "label": "Cycle 2", "value": "8 coups" },
          { "label": "Par 4 s", "value": "12 coups" }
        ],
        "flows": [ null, "<1 2>", null ]
      },
      {
        "title": "Ça marche presque partout",
        "text": [
          "C'est une <b>règle générale de Strudel</b> : là où une fonction prend un nombre, elle prend presque toujours aussi un pattern de nombres.",
          "Donc <code>.slow(\"&lt;1 2&gt;\")</code> marche, tout comme <code>.lpf(\"&lt;400 2000&gt;\")</code> des leçons sur le filtre. Une ligne de code peut changer toute seule d'un cycle à l'autre."
        ],
        "takeaway": "fast et slow changent tout le pattern. Leur argument, comme presque tout argument, peut être un pattern."
      }
    ],
    "quiz": [
      {
        "q": "Mara joue s(\"bd sd\").fast(\"<1 3>\"). Combien de coups entend-elle au deuxième cycle ?",
        "options": [ "6", "2", "3", "8" ],
        "why": "\"<1 3>\" donne une valeur par cycle. Au deuxième cycle, la vitesse est 3, donc les 2 coups jouent 3 fois : 6 coups en 2 s."
      },
      {
        "q": "Elle joue s(\"bd hh sd hh\").slow(4). Combien dure chaque coup ?",
        "options": [ "2 s", "0,5 s", "1 s", "0,125 s" ],
        "why": "slow(4) étire le cycle de 2 s à 8 s. Les 4 coups se partagent ces 8 s à parts égales : 2 s chacun."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux joue une copie modifiée dans l'autre oreille",
    "summary": "Mara inverse une ligne de quatre notes avec rev, puis utilise jux pour garder l'original dans l'enceinte gauche et la copie inversée dans la droite.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"c3 eb3 g3 bb3\"" },
      "fn": { "label": "Fonction", "sub": ".rev()", "tag": "fonction" },
      "a0": { "label": "c3", "sub": "0 s" },
      "a1": { "label": "eb3", "sub": "0,5 s" },
      "a2": { "label": "g3", "sub": "1 s" },
      "a3": { "label": "bb3", "sub": "1,5 s" },
      "b0": { "label": "bb3", "sub": "0 s" },
      "b1": { "label": "g3", "sub": "0,5 s" },
      "b2": { "label": "eb3", "sub": "1 s" },
      "b3": { "label": "c3", "sub": "1,5 s" },
      "spkL": { "label": "Enceinte gauche", "sub": "comme écrit", "tag": "audio" },
      "spkR": { "label": "Enceinte droite", "sub": "copie inversée", "tag": "audio" },
      "rule": { "label": ".jux(f)", "sub": "gauche : le pattern · droite : f appliquée à une copie" }
    },
    "edges": { "p-f": "chaque cycle" },
    "groups": { "g1": "comme écrit : un cycle = 2 s", "g2": "inversé : les mêmes 2 s" },
    "steps": [
      {
        "title": "Une ligne, la même dans les deux oreilles",
        "text": [
          "Mara joue quatre notes d'un accord de C mineur 7, l'une après l'autre : c3, eb3, g3, bb3. Une note commence toutes les 0,5 s.",
          "Les deux enceintes reçoivent exactement le même son, donc la ligne reste au milieu. Ça s'appelle le <b>mono</b>, et pendant 20 minutes, ça sonne plat."
        ],
        "metrics": [
          { "label": "Notes par cycle", "value": "4" },
          { "label": "Une toutes les", "value": "0,5 s" }
        ]
      },
      {
        "title": ".rev() joue chaque cycle à l'envers",
        "text": [
          "Premier outil : <b>rev</b>, abréviation de reverse. Avec <code>.rev()</code>, chaque cycle est joué de sa fin vers son début.",
          "c3 eb3 g3 bb3 devient bb3 g3 eb3 c3. Toujours 4 notes, à 0,5 s d'écart, dans les mêmes 2 secondes. Seul l'ordre à l'intérieur du cycle se retourne."
        ],
        "metrics": [
          { "label": "Comme écrit", "value": "c3 eb3 g3 bb3" },
          { "label": "Inversé", "value": "bb3 g3 eb3 c3" }
        ],
        "flows": [ "c3 eb3 g3 bb3", null ]
      },
      {
        "title": ".jux(rev) : original à gauche, inversé à droite",
        "text": [
          "Avec <code>.rev()</code> seul, l'original a disparu. Mara veut les deux, donc elle écrit plutôt <code>.jux(rev)</code>.",
          "<b>jux</b> fait une copie du pattern, applique la fonction à la copie et envoie les deux dans des enceintes différentes : l'original à gauche, la copie modifiée à droite."
        ],
        "subs": { "fn": ".jux(rev)" },
        "labels": { "p-f": "une copie" },
        "flows": [ "une copie", null, null, null ]
      },
      {
        "title": "Chaque oreille entend une note différente",
        "text": [
          "Regardez un instant précis. À 0 s, l'enceinte gauche joue c3 pendant que la droite joue bb3. À 0,5 s, c'est eb3 contre g3.",
          "Les deux oreilles ne reçoivent jamais la même chose au même moment, et le cerveau entend cette différence comme de l'espace. C'est la <b>largeur stéréo</b>, avec un seul appel de plus."
        ],
        "takeaway": "Mêmes notes, ordre différent par oreille : la ligne sonne large.",
        "metrics": [
          { "label": "À 0 s", "value": "c3 | bb3" },
          { "label": "À 0,5 s", "value": "eb3 | g3" },
          { "label": "À 1 s", "value": "g3 | eb3" }
        ]
      },
      {
        "title": "jux prend une fonction, pas un résultat",
        "text": [
          "Remarquez qu'elle a écrit <code>rev</code> sans parenthèses. Elle donne à jux la fonction elle-même, et jux décide où s'en servir : sur la copie de droite seulement.",
          "Une fonction donnée ainsi à une autre fonction s'appelle un <b>callback</b>. La leçon suivante utilise la même astuce avec vos propres petites fonctions."
        ],
        "takeaway": "rev retourne chaque cycle. jux(rev) garde l'original à gauche et met la copie retournée à droite."
      }
    ],
    "quiz": [
      {
        "q": "Mara joue s(\"bd hh sd cp\").jux(rev). Quel son commence chaque cycle dans l'enceinte droite ?",
        "options": [ "cp", "bd", "sd", "Rien : l'enceinte droite est muette" ],
        "why": "jux envoie la copie modifiée à droite. rev joue le cycle à l'envers, donc le côté droit fait cp sd hh bd pendant que le gauche fait bd hh sd cp."
      },
      {
        "q": "Elle remplace .jux(rev) par .rev() sur la même ligne. Qu'est-ce qui change ?",
        "options": [
          "Les deux enceintes jouent maintenant la ligne inversée et l'original a disparu",
          "Rien : les deux sont pareils",
          "L'enceinte gauche se tait",
          "La ligne joue deux fois plus vite"
        ],
        "why": ".rev() remplace le pattern par sa version inversée. C'est jux qui garde l'original et sépare les deux par enceinte."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off ajoute une copie en retard et modifiée",
    "summary": "Mara donne à une ligne de quatre notes un écho qui arrive 0,25 s plus tard et 7 demi-tons plus haut, avec un seul appel à off.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"c3 eb3 g3 bb3\"" },
      "fn": { "label": "Fonction", "sub": ".off(1/8, …)", "tag": "fonction" },
      "a0": { "label": "c3", "sub": "0 s" },
      "a1": { "label": "eb3", "sub": "0,5 s" },
      "a2": { "label": "g3", "sub": "1 s" },
      "a3": { "label": "bb3", "sub": "1,5 s" },
      "c0": { "label": "c3", "sub": "0,25 s" },
      "c1": { "label": "eb3", "sub": "0,75 s" },
      "c2": { "label": "g3", "sub": "1,25 s" },
      "c3": { "label": "bb3", "sub": "1,75 s" },
      "d0": { "label": "g3", "sub": "0,25 s" },
      "d1": { "label": "bb3", "sub": "0,75 s" },
      "d2": { "label": "d4", "sub": "1,25 s" },
      "d3": { "label": "f4", "sub": "1,75 s" },
      "out": { "label": "Enceintes", "sub": "ligne + copie", "tag": "audio" },
      "rule": { "label": ".off(quel retard, quoi faire à la copie)", "sub": ".off(1/4, x => x.add(12)) : 0,5 s plus tard, une octave plus haut" }
    },
    "edges": { "p-f": "une copie" },
    "groups": { "g1": "la ligne : un cycle = 2 s", "g2": "la copie : 0,25 s plus tard" },
    "steps": [
      {
        "title": "Une ligne qui attend une réponse",
        "text": [
          "La ligne de Mara fait quatre notes, c3 eb3 g3 bb3, une toutes les 0,5 s. Elle est correcte et un peu nue.",
          "Elle veut un <b>écho</b> : chaque note suivie, un instant plus tard, d'une seconde note qui lui répond. Taper un second pattern à la main marcherait, mais il y a plus court."
        ],
        "metrics": [
          { "label": "Notes par cycle", "value": "4" },
          { "label": "Une toutes les", "value": "0,5 s" }
        ]
      },
      {
        "title": "off : une copie, décalée plus tard",
        "text": [
          "<b>off</b> copie le pattern, décale la copie plus tard dans le temps et la joue par-dessus l'original.",
          "Son premier argument dit de combien, en cycles. 1/8 d'un cycle de 2 s fait 0,25 s, donc la copie de c3 commence à 0,25 s, la copie de eb3 à 0,75 s, et ainsi de suite."
        ],
        "metrics": [
          { "label": "Décalage", "value": "1/8 de cycle" },
          { "label": "En secondes", "value": "0,25 s" }
        ],
        "flows": [ "c3 eb3 g3 bb3", null ]
      },
      {
        "title": "x => … dit quoi faire à la copie",
        "text": [
          "Le second argument est une petite fonction. <code>x =&gt; x.add(7)</code> se lit : appelle la copie x, et rends x avec 7 en plus. Cette forme courte est une <b>fonction fléchée</b>.",
          "Ajouter 7 à une note la monte de 7 demi-tons. La copie devient g3 bb3 d4 f4."
        ],
        "subs": { "fn": ".off(1/8, x => x.add(7))" },
        "metrics": [
          { "label": "c3 + 7", "value": "g3" },
          { "label": "eb3 + 7", "value": "bb3" },
          { "label": "g3 + 7", "value": "d4" },
          { "label": "bb3 + 7", "value": "f4" }
        ],
        "flows": [ "+7" ]
      },
      {
        "title": "La ligne et la copie jouent ensemble",
        "text": [
          "Les enceintes reçoivent les deux couches. La copie tombe pile entre les notes de la ligne, donc une nouvelle note commence toutes les 0,25 s : c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Deux lignes qui se glissent ainsi dans les trous l'une de l'autre <b>s'emboîtent</b>. Mara a tapé quatre notes et en entend huit."
        ],
        "takeaway": "off = le pattern, plus une copie en retard et modifiée.",
        "metrics": [
          { "label": "Notes tapées", "value": "4" },
          { "label": "Notes entendues par cycle", "value": "8" }
        ],
        "flows": [ "la ligne", "la copie" ]
      },
      {
        "title": "Deux boutons : quel retard, et quel changement",
        "text": [
          "Les deux arguments sont à vous de changer. <code>.off(1/4, x =&gt; x.add(12))</code> répond 0,5 s plus tard et une octave plus haut.",
          "La fonction peut faire tout ce qu'un pattern sait faire. Cela fait de off un <b>outil de superposition</b> général : une ligne de code, deux voix."
        ],
        "takeaway": "off(temps, x =&gt; …) : temps est le retard en cycles, la fonction est le changement appliqué à la copie."
      }
    ],
    "quiz": [
      {
        "q": "Mara joue note(\"c3 g3\".off(1/4, x => x.add(12))). Quand commence la copie de la première note, et quelle note est-ce ?",
        "options": [ "À 0,5 s, c4", "À 0,25 s, c4", "À 0,5 s, g3", "À 0 s, c4" ],
        "why": "Le premier argument est le retard en cycles : 1/4 de 2 s fait 0,5 s. La fonction ajoute 12 demi-tons, une octave : c3 devient c4."
      },
      {
        "q": "Dans .off(1/8, x => x.add(7)), qu'est-ce que x ?",
        "options": [
          "La copie du pattern que off s'apprête à décaler",
          "Le nombre 7",
          "Le retard, 1/8 de cycle",
          "Les enceintes"
        ],
        "why": "off donne une copie du pattern à votre fonction. x est juste le nom que vous donnez à cette copie ; ce que la fonction rend est ce qui est joué en retard."
      }
    ]
  }
});
