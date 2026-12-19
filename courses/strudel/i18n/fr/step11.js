// Français: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Aléatoire, mais pareil à chaque fois",
    "summary": "Mara laisse le hasard sauter et modifier certains de ses hi-hats, et découvre pourquoi le résultat « aléatoire » est identique chaque fois qu'elle lance le set.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"hh*8\")" },
      "dice": { "label": "Hasard", "sub": "sauter : 50 % par coup", "tag": "fonction" },
      "cyc": { "label": "Horloge", "sub": "maintenant : cycle 3" },
      "h0": { "label": "hh" },
      "h1": { "label": "hh" },
      "h2": { "label": "hh" },
      "h3": { "label": "hh" },
      "h4": { "label": "hh" },
      "h5": { "label": "hh" },
      "h6": { "label": "hh" },
      "h7": { "label": "hh" },
      "r0": { "label": "hh", "sub": "joue" },
      "r1": { "label": "hh", "sub": "joue" },
      "r2": { "label": "hh", "sub": "joue" },
      "r3": { "label": "hh", "sub": "sauté" },
      "r4": { "label": "hh", "sub": "joue" },
      "r5": { "label": "hh", "sub": "joue" },
      "r6": { "label": "hh", "sub": "joue" },
      "r7": { "label": "hh", "sub": "sauté" }
    },
    "edges": { "p-d": "8 coups", "d-h": "garder ou sauter", "c-d": "l'heure" },
    "groups": { "g1": "cycle 3 = 2 s", "g2": "le cycle 3 à nouveau, après un arrêt et un nouveau départ" },
    "steps": [
      {
        "title": "Huit hi-hats, tous pareils",
        "text": [
          "La ligne de hi-hat de Mara est <code>s(\"hh*8\")</code> : 8 coups par cycle, un toutes les 0,25 s, à chaque cycle, pendant 20 minutes. Ça sonne comme une machine.",
          "Un batteur laisserait tomber quelques coups. Mara veut de la <b>variation</b> sans taper chaque cycle à la main. Regardez un cycle de son set, le cycle 3."
        ],
        "metrics": [
          { "label": "Hi-hats par cycle", "value": "8" },
          { "label": "Un toutes les", "value": "0,25 s" }
        ]
      },
      {
        "title": "Un point d'interrogation tire à pile ou face pour chaque coup",
        "text": [
          "Elle ajoute un caractère : <code>s(\"hh*8?\")</code>. Le <b>?</b> donne à chaque coup 50 % de chances d'être sauté.",
          "Dans le cycle dessiné ici, 4 des 8 hi-hats ont disparu. Un autre cycle perd d'autres hi-hats, parfois 3, parfois 5. En moyenne, la moitié."
        ],
        "subs": { "pat": "s(\"hh*8?\")", "h0": "joue", "h1": "sauté", "h2": "joue", "h3": "sauté", "h4": "sauté", "h5": "joue", "h6": "joue", "h7": "sauté" },
        "metrics": [
          { "label": "Chance de sauter", "value": "50 %" },
          { "label": "Entendus ce cycle", "value": "4 sur 8" }
        ],
        "flows": [ null, "il en reste 4" ]
      },
      {
        "title": ".degradeBy(0.2) : choisir la quantité",
        "text": [
          "La moitié, c'est beaucoup. La fonction <b>degradeBy</b> fait le même travail avec une quantité que vous choisissez : <code>.degradeBy(0.2)</code> saute 20 % des coups.",
          "Avec 8 hi-hats par cycle, cela fait 1 ou 2 coups sautés dans la plupart des cycles. Dans la chaîne, vous pouvez écrire la même chose ainsi : <code>\"hh*8?0.2\"</code>."
        ],
        "subs": { "pat": "s(\"hh*8\").degradeBy(0.2)", "dice": "sauter : 20 % par coup", "h1": "joue", "h4": "joue" },
        "metrics": [
          { "label": "Chance de sauter", "value": "20 %" },
          { "label": "Entendus ce cycle", "value": "6 sur 8" }
        ],
        "flows": [ null, "il en reste 6" ]
      },
      {
        "title": "Les dés lisent l'horloge",
        "text": [
          "Voici la surprise. Strudel ne lance pas de nouveaux dés à chaque exécution. Il calcule chaque choix « aléatoire » à partir du temps : quel cycle, et où dans ce cycle. C'est un <b>hasard reproductible</b>.",
          "Arrêtez avec Ctrl+. et relancez : le cycle 3 saute exactement les mêmes hi-hats. Ce que Mara a répété est ce que le public entend."
        ],
        "takeaway": "Même code + même cycle = même résultat « aléatoire ».",
        "metrics": [
          { "label": "Répétition, cycle 3", "value": "6 sur 8" },
          { "label": "Ce soir, cycle 3", "value": "les 6 mêmes" }
        ],
        "flows": [ "cycle 3", "mêmes sauts" ]
      },
      {
        "title": ".sometimes : modifier des coups, les garder tous",
        "text": [
          "Le hasard peut aussi modifier des coups et les garder. <code>.sometimes(x =&gt; x.speed(2))</code> applique la fonction à environ la moitié des coups.",
          "Ces hi-hats jouent à vitesse double, donc ils sonnent plus courts et plus aigus. <b>sometimes</b> est reproductible de la même façon : les mêmes hi-hats changent chaque fois que le cycle 3 revient après un nouveau départ."
        ],
        "takeaway": "? et degradeBy sautent des coups, sometimes les modifie. Les trois donnent le même résultat au même cycle.",
        "subs": { "pat": ".sometimes(x => x.speed(2))", "dice": "modifier : 50 % par coup", "h0": "speed 2", "h1": "speed 1", "h2": "speed 2", "h3": "speed 1", "h4": "speed 1", "h5": "speed 2", "h6": "speed 2", "h7": "speed 1" },
        "labels": { "d-h": "modifier ou non" },
        "metrics": [
          { "label": "Hi-hats entendus", "value": "8 sur 8" },
          { "label": "Modifiés ce cycle", "value": "4" }
        ],
        "flows": [ "cycle 3", "en modifier 4" ]
      }
    ],
    "quiz": [
      {
        "q": "En répétition, s(\"cp*8?\") a laissé un trou au début du cycle 10 que Mara a adoré. Ce soir, elle lance le set depuis le début avec le même code. Que se passe-t-il au cycle 10 ?",
        "options": [
          "Le même trou : les choix aléatoires ne dépendent que du temps",
          "Sans doute autre chose : chaque exécution lance de nouveaux dés",
          "Aucun trou : le hasard est désactivé après la première exécution",
          "Ça dépend de la vitesse de son ordinateur"
        ],
        "why": "Strudel calcule les valeurs « aléatoires » à partir de la position dans le temps. Le même code interrogé sur le même cycle donne la même réponse à chaque exécution."
      },
      {
        "q": "Elle joue s(\"cp*16\").degradeBy(0.25). Combien de claps entend-elle par cycle, en moyenne ?",
        "options": [ "12", "4", "16", "8" ],
        "why": "degradeBy(0.25) saute 25 % des événements. Un quart de 16 fait 4, donc il en reste environ 12. Le nombre exact varie d'un cycle à l'autre."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Changer un cycle sur quatre",
    "summary": "Mara ajoute un fill de batterie qui arrive tout seul toutes les 8 secondes : lastOf laisse trois cycles tranquilles et modifie le quatrième.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"bd hh sd hh\")" },
      "fn": { "label": "Fonction", "sub": ".lastOf(4, x => x.fast(2))", "tag": "fonction" },
      "k0": { "label": "1er cycle", "sub": "4 coups" },
      "k1": { "label": "2e cycle", "sub": "4 coups" },
      "k2": { "label": "3e cycle", "sub": "4 coups" },
      "k3": { "label": "4e cycle", "sub": "4 coups" },
      "z0": { "label": "bd", "sub": "0,25 s" },
      "z1": { "label": "hh", "sub": "0,25 s" },
      "z2": { "label": "sd", "sub": "0,25 s" },
      "z3": { "label": "hh", "sub": "0,25 s" },
      "z4": { "label": "bd", "sub": "0,25 s" },
      "z5": { "label": "hh", "sub": "0,25 s" },
      "z6": { "label": "sd", "sub": "0,25 s" },
      "z7": { "label": "hh", "sub": "0,25 s" },
      "rule": { "label": "Compter les cycles, en changer un", "sub": ".lastOf(8, x => x.rev()) : un cycle sur 8 à l'envers, une fois toutes les 16 s" }
    },
    "edges": { "p-f": "chaque cycle", "f-l": "seulement le 4e", "f-f": "seulement le 1er" },
    "groups": { "g1": "4 cycles = 8 s", "g2": "dans le 4e cycle : 2 s" },
    "steps": [
      {
        "title": "Quatre cycles, tous semblables",
        "text": [
          "La boucle de batterie de Mara joue les 4 mêmes coups à chaque cycle : 16 coups en 8 secondes, sans aucun repère.",
          "Les batteurs marquent la fin d'un groupe de mesures par un <b>fill</b> : une variation courte et plus chargée qui dit « quelque chose de nouveau commence ». Mara en veut un sans toucher au clavier à chaque fois."
        ],
        "metrics": [
          { "label": "4 cycles", "value": "8 s" },
          { "label": "Coups", "value": "16" }
        ]
      },
      {
        "title": "lastOf(4, …) choisit le quatrième",
        "text": [
          "<b>lastOf</b> prend un nombre et une fonction. Il compte les cycles par groupes de 4 et applique la fonction au dernier de chaque groupe seulement.",
          "Les cycles 1 à 3 passent sans changement. Le 4e passe par <code>x =&gt; x.fast(2)</code>, la fonction fléchée que vous connaissez depuis off."
        ],
        "subs": { "k3": "8 coups" },
        "metrics": [
          { "label": "Inchangés", "value": "3 cycles" },
          { "label": "Modifié", "value": "1 cycle" }
        ],
        "flows": [ null, "fast(2)" ]
      },
      {
        "title": "Le fill : 8 coups en 2 secondes",
        "text": [
          "Dans le 4e cycle, la boucle joue à <b>vitesse double</b> : bd hh sd hh deux fois, 8 coups de 0,25 s.",
          "Puis le compte recommence et trois cycles calmes suivent. Le fill revient toutes les 4 × 2 s = 8 s. Un groupe de 4 cycles a maintenant 4 + 4 + 4 + 8 = 20 coups."
        ],
        "takeaway": "lastOf(4, f) : trois cycles comme écrits, le quatrième à travers f.",
        "metrics": [
          { "label": "Un fill toutes les", "value": "8 s" },
          { "label": "Coups par 8 s", "value": "20" }
        ]
      },
      {
        "title": "firstOf(4, …) choisit le premier",
        "text": [
          "<b>firstOf</b> est son miroir : même nombre, même fonction, appliquée au premier cycle sur 4.",
          "Le cycle chargé ouvre maintenant chaque groupe et trois cycles calmes suivent. Utilisez lastOf pour amener un changement, firstOf pour en annoncer un."
        ],
        "subs": { "fn": ".firstOf(4, x => x.fast(2))", "k0": "8 coups", "k3": "4 coups" },
        "metrics": [
          { "label": "Modifié", "value": "le 1er sur 4" },
          { "label": "Coups par 8 s", "value": "20" }
        ],
        "flows": [ "fast(2)" ]
      },
      {
        "title": "N'importe quel nombre, n'importe quelle fonction",
        "text": [
          "Les deux arguments sont libres. <code>.lastOf(8, x =&gt; x.rev())</code> joue un cycle sur 8 à l'envers, une fois toutes les 16 secondes.",
          "Les auditeurs ressentent la musique par groupes de 4 ou 8 cycles, appelés <b>phrases</b>. Avec une ligne, la boucle de Mara marque ses propres phrases pendant que ses mains sont occupées ailleurs."
        ],
        "takeaway": "firstOf et lastOf comptent les cycles et en changent un sur n. Un fill qui se joue tout seul.",
        "subs": { "fn": ".lastOf(n, x => …)", "k0": "4 coups", "k3": "modifié" }
      }
    ],
    "quiz": [
      {
        "q": "Mara écrit s(\"bd sd\").lastOf(8, x => x.fast(2)) au tempo par défaut (un cycle = 2 s). Tous les combien revient le cycle rapide ?",
        "options": [ "Toutes les 16 s", "Toutes les 8 s", "Toutes les 2 s", "Toutes les 4 s" ],
        "why": "lastOf(8, …) modifie un cycle sur 8. Huit cycles de 2 s font 16 s."
      },
      {
        "q": "Elle joue s(\"bd sd\").firstOf(3, x => x.fast(2)). Combien de coups y a-t-il dans les 3 premiers cycles ?",
        "options": [ "8", "6", "12", "10" ],
        "why": "Seul le premier cycle sur 3 est doublé : 4 coups, puis 2, puis 2. Cela fait 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Un pochoir sur un pattern : struct et mask",
    "summary": "Mara pose un second pattern, très simple, sur son accord comme un pochoir : struct donne un rythme à l'accord, mask allume et éteint des cycles entiers.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "note(\"[c3,eb3,g3]\")" },
      "fn": { "label": "Pochoir", "sub": ".struct(\"x ~ x x\")", "tag": "fonction" },
      "out": { "label": "Enceintes", "sub": "ce qui passe", "tag": "audio" },
      "a": { "label": "Accord de C mineur : c3 eb3 g3", "sub": "tenu pendant les 2 s" },
      "b0": { "label": "x", "sub": "0 s" },
      "b1": { "label": "~", "sub": "0,5 s" },
      "b2": { "label": "x", "sub": "1 s" },
      "b3": { "label": "x", "sub": "1,5 s" },
      "c0": { "label": "accord", "sub": "case de 0,5 s" },
      "c1": { "label": "silence", "sub": "0,5 s" },
      "c2": { "label": "accord", "sub": "case de 0,5 s" },
      "c3": { "label": "accord", "sub": "case de 0,5 s" },
      "ma0": { "label": "1er cycle", "sub": "accord, silence, accord, accord" },
      "ma1": { "label": "2e cycle", "sub": "accord, silence, accord, accord" },
      "mb0": { "label": "1", "sub": "laisse passer" },
      "mb1": { "label": "0", "sub": "bloque" },
      "mc0": { "label": "3 accords", "sub": "de 0 s à 2 s" },
      "mc1": { "label": "silence", "sub": "de 2 s à 4 s" },
      "rule": { "label": "struct : le pochoir décide QUAND · mask : le pochoir décide SI", "sub": "les notes viennent toujours du pattern en dessous" }
    },
    "edges": {},
    "groups": { "g1": "un cycle = 2 s", "g2": "deux cycles = 4 s" },
    "steps": [
      {
        "title": "Un accord sans rythme",
        "text": [
          "Mara joue un accord de C mineur : c3, eb3 et g3 ensemble. Écrit ainsi, il sonne une fois par cycle et résonne pendant les 2 secondes entières.",
          "Les notes sont bonnes, mais rien ne bouge. Elle veut que le même accord frappe en <b>rythme</b>, et elle ne veut pas retaper les trois notes pour chaque coup."
        ],
        "metrics": [
          { "label": "Accords par cycle", "value": "1" },
          { "label": "Durée", "value": "2 s" }
        ]
      },
      {
        "title": "struct : un rythme écrit avec x et ~",
        "text": [
          "<b>struct</b> prend un second pattern qui ne contient aucune note, seulement un rythme. Un <code>x</code> veut dire « quelque chose commence ici », un <code>~</code> veut dire « rien ici ».",
          "<code>.struct(\"x ~ x x\")</code> coupe le cycle en 4 cases de 0,5 s : coup, silence, coup, coup."
        ],
        "metrics": [
          { "label": "Cases", "value": "4 × 0,5 s" },
          { "label": "x", "value": "3" },
          { "label": "~", "value": "1" }
        ]
      },
      {
        "title": "L'accord passe par les trous",
        "text": [
          "Voyez le rythme comme un <b>pochoir</b> posé sur l'accord. Là où il y a un x, l'accord passe. Là où il y a un ~, il ne passe pas.",
          "Les enceintes jouent l'accord à 0 s, 1 s et 1,5 s, chaque fois dans sa propre case de 0,5 s. Les notes viennent du premier pattern, le placement vient du pochoir."
        ],
        "takeaway": "struct garde les notes et remplace le rythme.",
        "metrics": [
          { "label": "Accords par cycle", "value": "3" },
          { "label": "Une case", "value": "0,5 s" }
        ],
        "flows": [ "accord", null, null ]
      },
      {
        "title": "mask : un pochoir pour des cycles entiers",
        "text": [
          "<b>mask</b> utilise 1 et 0 de la même façon, mais n'ajoute aucun rythme. Il décide seulement si ce qui est déjà là peut passer : 1 laisse passer, 0 bloque.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> a une valeur par cycle. Les accords jouent pendant 2 s, puis 2 s de silence, et ainsi de suite."
        ],
        "subs": { "pat": "accord + rythme", "fn": ".mask(\"<1 0>\")" },
        "metrics": [
          { "label": "Cycle 1", "value": "3 accords" },
          { "label": "Cycle 2", "value": "0 accord" }
        ]
      },
      {
        "title": "Deux pochoirs, deux questions",
        "text": [
          "Les deux fonctions posent un pattern simple, allumé ou éteint, sur un autre pattern. struct répond à <em>quand</em> les choses arrivent. mask répond à <em>si</em> elles arrivent.",
          "Cela garde <b>le rythme et les notes séparés</b> : Mara peut changer l'accord et garder le rythme, ou changer le rythme et garder l'accord, en modifiant une seule chaîne."
        ],
        "takeaway": "struct(\"x ~ x x\") impose un rythme. mask(\"&lt;1 0&gt;\") le laisse passer ou le fait taire."
      }
    ],
    "quiz": [
      {
        "q": "Mara joue note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Qu'entend-elle dans un cycle de 2 s ?",
        "options": [
          "Trois notes de basse de 0,5 s, avec un silence de 1 s à 1,5 s",
          "Une note de basse qui dure 2 s",
          "Quatre notes de basse de 0,5 s",
          "Trois notes de basse qui se partagent les 2 s à parts égales"
        ],
        "why": "struct impose son rythme à la note. Quatre cases de 0,5 s : x, x, ~, x. La note sonne dans les trois cases x et la troisième case reste muette."
      },
      {
        "q": "Elle ajoute .mask(\"<1 1 1 0>\") à son kick s(\"bd*4\"). Que se passe-t-il ?",
        "options": [
          "Le kick joue pendant 3 cycles (6 s), puis se tait pendant 1 cycle (2 s)",
          "Le kick joue 3 de ses 4 coups à chaque cycle",
          "Le kick reçoit un nouveau rythme de 3 coups",
          "Le kick ne joue qu'un cycle sur 4"
        ],
        "why": "Les chevrons donnent une valeur par cycle. mask laisse passer le pattern là où la valeur est 1 et le bloque là où elle est 0. Il n'ajoute ni ne déplace jamais de coups."
      }
    ]
  }
});
