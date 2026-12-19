// Français: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Les crochets se partagent une case",
    "summary": "Mara veut des hi-hats rapides entre son kick et sa snare. Les crochets rangent plusieurs sons dans une seule case sans rien déplacer d'autre.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "veut des hi-hats rapides" },
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "s1": { "label": "bd", "sub": "0,5 s" },
      "h2": { "label": "hh", "sub": "0,5 s" },
      "h2a": { "label": "hh", "sub": "0,25 s" },
      "h2b": { "label": "hh", "sub": "0,25 s" },
      "s3": { "label": "sd", "sub": "0,5 s" },
      "h4": { "label": "hh", "sub": "0,5 s" },
      "h4a": { "label": "hh", "sub": "0,167 s" },
      "h4b": { "label": "hh", "sub": "0,167 s" },
      "h4c": { "label": "hh", "sub": "0,167 s" },
      "nest": { "label": "Des crochets dans des crochets", "sub": "\"bd [hh [hh hh]]\" : bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s" }
    },
    "edges": { "m-p": "tape" },
    "groups": { "cyc": "un cycle = 2 s", "g2": "une case = 0,5 s", "g4": "une case = 0,5 s" },
    "steps": [
      {
        "title": "Quatre cases de 0,5 s",
        "text": [
          "La ligne de batterie de Mara, <code>s(\"bd hh sd hh\")</code>, a quatre éléments, donc le cycle de 2 s est coupé en quatre cases égales de 0,5 s.",
          "Elle veut deux hi-hats rapides à la place du premier <code>hh</code>. Si elle tape un <code>hh</code> de plus, il y a cinq éléments et <b>chaque case</b> rétrécit à 0,4 s. La snare se déplace."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Cases", "value": "4" },
          { "label": "Chaque case", "value": "0,5 s" }
        ]
      },
      {
        "title": "Les crochets tiennent dans une case",
        "text": [
          "Elle entoure deux hi-hats de <b>crochets</b> : <code>[hh hh]</code>. Les crochets comptent pour un seul élément, donc il y a toujours quatre cases de 0,5 s.",
          "Les deux hi-hats se partagent cette unique case : 0,25 s chacun."
        ],
        "subs": { "pat": "\"bd [hh hh] sd hh\"" },
        "metrics": [
          { "label": "Cases", "value": "4" },
          { "label": "Case 2", "value": "0,5 s" },
          { "label": "Chaque hi-hat dedans", "value": "0,25 s" }
        ],
        "flows": [ "[hh hh]" ]
      },
      {
        "title": "Trois dans une case, ça marche aussi",
        "text": [
          "Dans la dernière case, elle écrit <code>[hh hh hh]</code>. Ce qu'il y a dans les crochets est une <b>sous-séquence</b> : une petite séquence qui suit la même règle que le cycle.",
          "Son temps se divise à parts égales : 0,5 s ÷ 3 ≈ 0,167 s par hi-hat."
        ],
        "subs": { "pat": "\"bd [hh hh] sd [hh hh hh]\"" },
        "metrics": [
          { "label": "Cases", "value": "4" },
          { "label": "Case 4", "value": "0,5 s" },
          { "label": "Chaque hi-hat dedans", "value": "≈ 0,167 s" }
        ],
        "flows": [ "[hh hh hh]" ]
      },
      {
        "title": "Le kick et la snare n'ont pas bougé",
        "text": [
          "Le cycle contient maintenant sept sons, mais le kick commence toujours à 0 s et la snare à 1 s.",
          "Les crochets ne changent le temps qu'<b>à l'intérieur</b> de leur propre case. Le rythme autour reste stable."
        ],
        "takeaway": "[a b] = plusieurs sons dans le temps d'un seul. Rien ne bouge en dehors des crochets.",
        "subs": { "s1": "commence à 0 s", "s3": "commence à 1 s" },
        "metrics": [
          { "label": "Sons par cycle", "value": "7" },
          { "label": "Début de bd", "value": "0 s" },
          { "label": "Début de sd", "value": "1 s" }
        ]
      },
      {
        "title": "Des crochets dans des crochets",
        "text": [
          "Les crochets peuvent s'<b>imbriquer</b> : une case dans une case dans une case. Dans <code>\"bd [hh [hh hh]]\"</code>, il y a deux cases de 1 s.",
          "La seconde est coupée en 0,5 s et 0,5 s, et les crochets intérieurs coupent encore leur part en deux : 0,25 s chacun."
        ],
        "takeaway": "Comptez les éléments à chaque niveau et divisez le temps de ce niveau à parts égales.",
        "metrics": [
          { "label": "Case extérieure", "value": "1 s" },
          { "label": "À l'intérieur", "value": "0,5 s" },
          { "label": "Encore dedans", "value": "0,25 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Au tempo par défaut (cycle = 2 s), combien dure chaque snare dans s(\"bd [sd sd sd sd]\") ?",
        "options": [
          "0,25 s : les crochets sont une case de 1 s, partagée par quatre snares",
          "0,4 s : cinq sons se partagent le cycle de 2 s",
          "0,5 s : quatre snares se partagent le cycle de 2 s",
          "1 s : chaque snare reçoit toute la case des crochets"
        ],
        "why": "Le premier niveau a deux éléments, bd et les crochets, donc chacun reçoit 1 s. Les quatre snares se partagent cette seconde à parts égales."
      },
      {
        "q": "Mara joue s(\"[bd sd] hh\"). Quand le hi-hat commence-t-il ?",
        "options": [
          "À 1 s dans le cycle",
          "À 0,67 s dans le cycle",
          "À 1,33 s dans le cycle",
          "À 0,5 s dans le cycle"
        ],
        "why": "Il y a deux éléments au premier niveau, donc chaque case dure 1 s. Les crochets remplissent la première seconde, et hh commence avec la deuxième case."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "L'étoile accélère, la barre ralentit",
    "summary": "Mara double ses hi-hats avec * et étire une ligne de basse de quatre notes sur 8 secondes avec /, sans toucher au tempo.",
    "nodes": {
      "s1": { "label": "bd", "sub": "0,5 s" },
      "h2": { "label": "hh", "sub": "0,5 s" },
      "h2a": { "label": "hh", "sub": "0,25 s" },
      "h2b": { "label": "hh", "sub": "0,25 s" },
      "s3": { "label": "sd", "sub": "0,5 s" },
      "h4": { "label": "hh", "sub": "0,5 s" },
      "h4a": { "label": "hh", "sub": "0,25 s" },
      "h4b": { "label": "hh", "sub": "0,25 s" },
      "grp": { "label": "\"[bd sd]*2\" joue comme \"bd sd bd sd\"", "sub": "tout le groupe passe deux fois par cycle : 0,5 s par son" },
      "n1": { "label": "c2", "sub": "cycle 1 · 2 s" },
      "n2": { "label": "c3", "sub": "cycle 2 · 2 s" },
      "n3": { "label": "eb2", "sub": "cycle 3 · 2 s" },
      "n4": { "label": "g2", "sub": "cycle 4 · 2 s" }
    },
    "edges": {},
    "groups": { "cyc": "batterie · un cycle = 2 s", "four": "basse · quatre cycles = 8 s" },
    "steps": [
      {
        "title": "Quatre cases, et Mara veut plus de hi-hats",
        "text": [
          "La ligne de batterie de Mara, <code>s(\"bd hh sd hh\")</code>, a quatre cases de 0,5 s. Elle veut que chaque hi-hat frappe deux fois.",
          "Deux signes changent la vitesse d'un élément sans changer le tempo du set. Ce sont les <b>opérateurs de vitesse</b> : <code>*</code> et <code>/</code>."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Cases", "value": "4" },
          { "label": "Chaque case", "value": "0,5 s" }
        ]
      },
      {
        "title": "hh*2 : deux fois plus vite, même case",
        "text": [
          "Elle tape <code>hh*2</code>. L'<b>étoile</b> veut dire « fois » : jouer cet élément 2 fois plus vite. Il reste dans sa case de 0,5 s, donc deux hi-hats de 0,25 s y tiennent.",
          "Le kick et la snare ne bougent pas. <code>hh*2</code> sonne comme <code>[hh hh]</code>, avec moins à taper."
        ],
        "metrics": [
          { "label": "Cases", "value": "4" },
          { "label": "Case de hh*2", "value": "0,5 s" },
          { "label": "Chaque hi-hat", "value": "0,25 s" }
        ]
      },
      {
        "title": "Une étoile après des crochets répète le groupe",
        "text": [
          "L'étoile marche aussi sur un <b>groupe</b> entre crochets. <code>\"[bd sd]*2\"</code> fait passer tout le groupe deux fois dans sa case.",
          "Seul dans un cycle, il joue bd sd bd sd : quatre sons de 0,5 s."
        ],
        "metrics": [
          { "label": "Groupe", "value": "bd sd" },
          { "label": "Fois par cycle", "value": "2" },
          { "label": "Chaque son", "value": "0,5 s" }
        ]
      },
      {
        "title": "La barre étire un groupe sur plusieurs cycles",
        "text": [
          "Pour la basse, Mara veut l'inverse : lent. <code>[c2 c3 eb2 g2]</code> tout seul tiendrait dans un cycle, 0,5 s par note.",
          "La <b>barre oblique</b> divise la vitesse. Avec <code>/4</code>, le groupe prend 4 cycles, soit 8 s. Chaque cycle joue une note de 2 s."
        ],
        "takeaway": "La barre oblique, c'est ce qui rend un pattern plus long qu'un cycle.",
        "metrics": [
          { "label": "Sans /4", "value": "0,5 s par note" },
          { "label": "Avec /4", "value": "2 s par note" },
          { "label": "Boucle de basse", "value": "8 s" }
        ]
      },
      {
        "title": "Deux vitesses, une seule horloge",
        "text": [
          "Les deux lignes jouent ensemble. La batterie se répète toutes les 2 s. La basse met 8 s à revenir au début, soit quatre boucles de batterie.",
          "L'horloge n'a jamais changé. <code>*</code> et <code>/</code> changent la <b>vitesse locale</b> de l'élément auquel ils sont collés, et rien d'autre."
        ],
        "takeaway": "x*2 : deux fois plus vite dans sa case. [x y]/4 : quatre fois plus lent, étalé sur 4 cycles.",
        "metrics": [
          { "label": "Boucle de batterie", "value": "2 s" },
          { "label": "Boucle de basse", "value": "8 s" },
          { "label": "Tempo", "value": "inchangé" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Au tempo par défaut (cycle = 2 s), combien dure chaque hi-hat dans s(\"hh*4 sd\") ?",
        "options": [
          "0,25 s : la case dure 1 s et contient quatre hi-hats",
          "0,5 s : quatre hi-hats se partagent le cycle de 2 s",
          "0,4 s : cinq sons se partagent le cycle de 2 s",
          "1 s : chaque hi-hat reçoit toute la case"
        ],
        "why": "Il y a deux éléments, donc chaque case dure 1 s. L'étoile joue hh quatre fois dans sa propre case : 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara joue note(\"[c2 g2]/2\"). Combien dure c2, et au bout de combien de temps le pattern se répète-t-il ?",
        "options": [
          "c2 dure 2 s, et le pattern se répète toutes les 4 s",
          "c2 dure 1 s, et le pattern se répète toutes les 2 s",
          "c2 dure 0,5 s, et le pattern se répète toutes les 1 s",
          "c2 dure 4 s, et le pattern se répète toutes les 8 s"
        ],
        "why": "Le groupe remplirait un cycle (1 s par note). /2 le rend deux fois plus lent : une note par cycle de 2 s, 4 s pour les deux."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Les chevrons jouent à tour de rôle",
    "summary": "Mara veut une snare dans une mesure et un clap dans la suivante. Les chevrons jouent un élément par cycle : la boucle s'allonge et le rythme garde sa vitesse.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "r1c1": { "label": "bd", "sub": "0,5 s" },
      "r1c2": { "label": "hh", "sub": "0,5 s" },
      "r1c3": { "label": "sd", "sub": "0,5 s" },
      "r1c4": { "label": "hh", "sub": "0,5 s" },
      "r2c1": { "label": "bd", "sub": "0,5 s" },
      "r2c2": { "label": "hh", "sub": "0,5 s" },
      "r2c3": { "label": "cp", "sub": "0,5 s" },
      "r2c4": { "label": "hh", "sub": "0,5 s" },
      "r3c1": { "label": "bd", "sub": "0,5 s" },
      "r3c2": { "label": "hh", "sub": "0,5 s" },
      "r3c3": { "label": "sd", "sub": "0,5 s" },
      "r3c4": { "label": "hh", "sub": "0,5 s" }
    },
    "edges": {},
    "groups": { "g1": "cycle 1 · 0–2 s", "g2": "cycle 2 · 2–4 s", "g3": "cycle 3 · 4–6 s" },
    "steps": [
      {
        "title": "Tous les cycles sont pareils",
        "text": [
          "La ligne de batterie de Mara, <code>s(\"bd hh sd hh\")</code>, joue les quatre mêmes sons à chaque cycle. Elle veut que la troisième case change : une snare dans un cycle, un clap (<code>cp</code>) dans le suivant.",
          "Taper <code>cp</code> comme cinquième élément ne ferait pas ça. Cela serrerait cinq sons dans chaque cycle. Il lui faut de la <b>variation dans le temps</b>."
        ],
        "metrics": [
          { "label": "Cases", "value": "4" },
          { "label": "Chaque case", "value": "0,5 s" },
          { "label": "Se répète toutes les", "value": "2 s" }
        ]
      },
      {
        "title": "Les chevrons : une case, plusieurs candidats",
        "text": [
          "Elle écrit <code>\"bd hh &lt;sd cp&gt; hh\"</code>. Les <b>chevrons</b> comptent pour un seul élément, donc il y a toujours quatre cases de 0,5 s.",
          "À l'intérieur, un seul élément joue par cycle. Au cycle 1, c'est le premier : <code>sd</code>."
        ],
        "subs": { "pat": "\"bd hh <sd cp> hh\"" },
        "metrics": [
          { "label": "Cases", "value": "4" },
          { "label": "Chaque case", "value": "0,5 s" },
          { "label": "Le cycle 1 joue", "value": "sd" }
        ],
        "callout": "le cycle 1 choisit sd"
      },
      {
        "title": "Le cycle 2 joue le clap",
        "text": [
          "Deux secondes plus tard, le cycle recommence, et les chevrons passent à leur deuxième élément : <code>cp</code>.",
          "Les éléments jouent <b>à tour de rôle</b>, un par cycle. Le kick et les hi-hats sont les mêmes qu'avant, et chaque case dure toujours 0,5 s."
        ],
        "metrics": [
          { "label": "Cases", "value": "4" },
          { "label": "Chaque case", "value": "0,5 s" },
          { "label": "Le cycle 2 joue", "value": "cp" }
        ],
        "flows": [ "suivant" ]
      },
      {
        "title": "Le cycle 3 reprend la liste au début",
        "text": [
          "La liste n'a que deux éléments, donc au cycle 3 elle <b>revient au début</b> : la snare est de retour.",
          "Les cycles impairs jouent sd, les cycles pairs jouent cp. La boucle complète dure maintenant 2 cycles, soit 4 s."
        ],
        "takeaway": "&lt;a b&gt; joue a dans un cycle et b dans le suivant, puis recommence.",
        "metrics": [
          { "label": "Le cycle 3 joue", "value": "sd" },
          { "label": "Se répète tous les", "value": "2 cycles = 4 s" }
        ],
        "flows": [ "suivant" ]
      },
      {
        "title": "Boucle plus longue, même vitesse",
        "text": [
          "Comparez les colonnes. Le kick, les hi-hats et la troisième case commencent aux mêmes moments dans chaque cycle. Le <b>tempo</b> n'a pas changé du tout.",
          "Un troisième élément, comme dans <code>&lt;sd cp oh&gt;</code>, n'accélérerait rien non plus. La boucle durerait 3 cycles, 6 s."
        ],
        "takeaway": "Les crochets rendent les sons plus rapides. Les chevrons rendent la boucle plus longue.",
        "subs": { "r1c1": "commence à 0 s", "r2c1": "commence à 2 s", "r3c1": "commence à 4 s" },
        "metrics": [
          { "label": "Chaque case", "value": "0,5 s" },
          { "label": "<sd cp>", "value": "boucle de 4 s" },
          { "label": "<sd cp oh>", "value": "boucle de 6 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara joue s(\"hh <bd sd cp>\"). Quels sons joue le cycle 4 ?",
        "options": [
          "hh, puis bd : la liste de trois recommence",
          "hh, puis cp : le dernier élément continue de jouer",
          "hh seulement : la liste est épuisée",
          "hh, bd, sd et cp, tous dans un seul cycle"
        ],
        "why": "Les chevrons jouent un élément par cycle et reviennent au début. Les cycles 1, 2, 3 jouent bd, sd, cp, donc le cycle 4 rejoue bd."
      },
      {
        "q": "Elle change s(\"bd <sd cp>\") en s(\"bd <sd cp oh rim>\"). Que devient la durée de chaque son ?",
        "options": [
          "Rien : toujours 1 s chacun. Seule la boucle complète grandit, de 4 s à 8 s",
          "Chaque son raccourcit, car cinq sons se partagent le cycle",
          "Le cycle passe à 8 s, donc chaque son s'allonge",
          "bd reste à 1 s, et les quatre autres sons se partagent la seconde moitié, 0,25 s chacun"
        ],
        "why": "Les chevrons sont un seul élément, quoi qu'ils contiennent. Deux éléments, c'est deux cases de 1 s ; ajouter des candidats ajoute seulement des cycles à la boucle."
      }
    ]
  }
});
