// Français: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Un nom, plusieurs enregistrements",
    "summary": "Le hi-hat de Mara sonne pareil à chaque coup. Le nom hh est une liste numérotée d'enregistrements : un numéro en choisit un, et .bank() change toute la boîte à rythmes.",
    "nodes": {
      "pat": { "label": "Pattern", "sub": "s(\"hh*4\")" },
      "s0": { "label": "hh:0", "sub": "enregistrement 1", "tag": "sample" },
      "s1": { "label": "hh:1", "sub": "enregistrement 2", "tag": "sample" },
      "s2": { "label": "hh:2", "sub": "enregistrement 3", "tag": "sample" },
      "s3": { "label": "hh:3", "sub": "enregistrement 4", "tag": "sample" },
      "out": { "label": "Enceintes", "sub": "le même hi-hat, 4 fois", "tag": "audio" },
      "bank": { "label": "bank + _ + nom", "sub": "hh devient RolandTR909_hh" }
    },
    "edges": {},
    "groups": { "list": "RolandTR909_hh · 4 enregistrements" },
    "steps": [
      {
        "title": "Un nom de son est une liste",
        "text": [
          "Le hi-hat TR909 de Mara, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, sonne pareil à chaque coup. Il joue un seul <b>sample</b>, un court enregistrement audio, quatre fois.",
          "Mais le nom <code>hh</code> ne désigne pas un seul fichier. Il désigne une liste numérotée de 4 enregistrements, et pour l'instant elle n'entend que le numéro 0."
        ],
        "metrics": [
          { "label": "Enregistrements dans la liste", "value": "4" },
          { "label": "Utilisés", "value": "1" }
        ],
        "flows": [ "hh", "hh:0" ]
      },
      {
        "title": "Deux-points et un numéro en choisissent un autre",
        "text": [
          "Elle écrit <code>hh:2</code>. Ce qui suit les deux-points est le <b>numéro de sample</b> : quel enregistrement de la liste jouer. On compte à partir de 0, donc <code>hh:2</code> est le troisième.",
          "Avec <code>\"hh hh:2 hh hh:2\"</code>, les hi-hats alternent entre deux enregistrements."
        ],
        "subs": { "pat": "s(\"hh hh:2 hh hh:2\")", "out": "deux hi-hats différents" },
        "metrics": [
          { "label": "Enregistrements dans la liste", "value": "4" },
          { "label": "Utilisés", "value": "2" }
        ],
        "flows": [ "hh", null, "hh:2", null ]
      },
      {
        "title": "n() fait des numéros un pattern à part",
        "text": [
          "Taper <code>hh:</code> encore et encore, c'est long. La fonction <b>n</b> ne contient que les numéros : <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Quatre numéros, quatre cases de 0,5 s, quatre enregistrements différents. Les numéros acceptent les crochets, les étoiles et les chevrons comme n'importe quel pattern."
        ],
        "takeaway": "s() choisit la liste. n() choisit l'élément dans la liste.",
        "subs": { "pat": "n(\"0 1 2 3\").s(\"hh\")", "out": "quatre hi-hats différents" },
        "metrics": [
          { "label": "Enregistrements dans la liste", "value": "4" },
          { "label": "Utilisés", "value": "4" }
        ],
        "flows": [ "n 0", null, "n 1", null, "n 2", null, "n 3", null ]
      },
      {
        "title": "Un numéro après la fin repart du début",
        "text": [
          "Et si Mara demande <code>n(\"4\")</code> ? La liste s'arrête à 3. Strudel ne se plaint pas : le numéro <b>revient au début</b>.",
          "Avec 4 enregistrements, 4 joue le même fichier que 0, et 5 le même que 1."
        ],
        "subs": { "pat": "n(\"4\").s(\"hh\")", "out": "le premier hi-hat à nouveau" },
        "metrics": [
          { "label": "Demandé", "value": "n 4" },
          { "label": "Joue", "value": "hh:0" }
        ],
        "flows": [ "n 4", "hh:0" ],
        "callout": "4 revient à 0"
      },
      {
        "title": ".bank() change toute la boîte à rythmes",
        "text": [
          "D'où venait cette liste ? <code>.bank(\"RolandTR909\")</code> met le nom de la machine et un tiret bas devant chaque nom de son. <code>hh</code> devient <code>RolandTR909_hh</code>, et <code>bd</code> devient <code>RolandTR909_bd</code>.",
          "Une <b>banque</b> est l'ensemble des listes d'une boîte à rythmes. Changez ce seul mot et toute la batterie du pattern change avec lui."
        ],
        "takeaway": "Nom = quelle liste. Numéro = quel enregistrement. Banque = quelle boîte à rythmes.",
        "subs": { "pat": "n(\"0 1 2 3\").s(\"hh\")", "out": "quatre hi-hats TR909" },
        "metrics": [
          { "label": "hh", "value": "RolandTR909_hh" },
          { "label": "bd", "value": "RolandTR909_bd" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La liste RolandTR909_hh a 4 enregistrements. Mara joue n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Quel enregistrement joue le sixième coup (n = 5) ?",
        "options": [
          "Le deuxième, le même que n = 1",
          "Aucun : un numéro après la fin est muet",
          "Le dernier, le même que n = 3",
          "Le premier, le même que n = 0"
        ],
        "why": "Les numéros après la fin reviennent au début. Avec 4 enregistrements, 4 équivaut à 0 et 5 équivaut à 1."
      },
      {
        "q": "Elle joue s(\"sd\").bank(\"RolandTR808\"). Quel est le nom complet du son que Strudel va chercher ?",
        "options": [ "RolandTR808_sd", "sd_RolandTR808", "RolandTR808:sd", "sd:808" ],
        "why": "bank met le nom de la boîte à rythmes et un tiret bas devant le nom du son. Les deux-points servent aux numéros de sample."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Les samples se téléchargent la première fois qu'ils jouent",
    "summary": "Mara lance un break de batterie tout neuf devant son public et le premier coup est muet. Les fichiers audio sont récupérés à la première utilisation, donc elle apprend à jouer les nouveaux sons une fois, tout bas, à l'avance.",
    "nodes": {
      "editor": { "label": "Éditeur de code", "sub": "en live sur scène", "tag": "REPL" },
      "map": { "label": "Carte des samples", "sub": "noms + URL seulement" },
      "repo": { "label": "Dépôt GitHub", "sub": "tidalcycles/dirt-samples" },
      "cache": { "label": "Audio chargé", "sub": "breaks165, en mémoire", "tag": "cache" },
      "out": { "label": "Enceintes", "sub": "le beat house", "tag": "audio" }
    },
    "edges": { "e-m": "samples(…)", "m-r": "strudel.json", "e-o": "coups", "r-c": "fichier audio" },
    "steps": [
      {
        "title": "Au départ, seule une carte est chargée",
        "text": [
          "Avant son set, Mara ajoute une bibliothèque : <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel récupère un seul petit fichier de ce dépôt, <code>strudel.json</code>.",
          "C'est une <b>carte des samples</b> : une liste de noms de sons avec l'URL de chaque fichier audio. Aucun audio n'a encore été téléchargé."
        ],
        "metrics": [
          { "label": "Carte chargée", "value": "oui" },
          { "label": "Fichiers audio chargés", "value": "0" }
        ],
        "flows": [ null, "strudel.json" ]
      },
      {
        "title": "Un nouveau son, devant le public",
        "text": [
          "Au bout de dix minutes, elle tape <code>s(\"breaks165\")</code>, un break de batterie de cette bibliothèque, et appuie sur Ctrl+Enter.",
          "Strudel trouve le nom dans la carte et demande seulement maintenant le fichier audio au dépôt. C'est le <b>chargement paresseux</b> : rien n'est récupéré avant d'être nécessaire."
        ],
        "labels": { "e-m": "chercher", "m-r": "récupérer" },
        "metrics": [
          { "label": "Fichiers audio chargés", "value": "0" },
          { "label": "breaks165", "value": "en téléchargement" }
        ],
        "flows": [ "breaks165 ?", "GET fichier" ]
      },
      {
        "title": "Le premier coup est muet",
        "text": [
          "L'horloge n'attend pas les téléchargements. Disons que le fichier met 0,8 s à arriver sur le Wi-Fi de la salle. Le premier coup du break devait partir tout de suite, sans rien à jouer.",
          "C'est le <b>piège du premier coup</b> : la grande entrée que Mara avait prévue est un trou dans la musique."
        ],
        "subs": { "out": "beat, sans break" },
        "metrics": [
          { "label": "Téléchargement", "value": "0,8 s" },
          { "label": "Premier coup", "value": "muet" }
        ],
        "flows": [ "breaks165" ]
      },
      {
        "title": "Une fois chargé, il reste chargé",
        "text": [
          "Le fichier arrive et Strudel le garde en mémoire. Dès le coup suivant, le break joue à l'heure, à chaque fois.",
          "Chaque son est <b>chargé une seule fois</b>. Seule la toute première utilisation paie le téléchargement."
        ],
        "subs": { "out": "beat + break" },
        "metrics": [
          { "label": "Fichiers audio chargés", "value": "1" },
          { "label": "Coups suivants", "value": "à l'heure" }
        ],
        "flows": [ null, "breaks165" ]
      },
      {
        "title": "La solution : le jouer tout bas avant d'en avoir besoin",
        "text": [
          "Mara fait donc un <b>échauffement</b>. Une minute avant l'entrée, elle ajoute le break avec <code>.gain(0.05)</code>, presque inaudible. Le téléchargement se fait pendant que personne ne l'attend.",
          "Le moment venu, elle monte le gain. Le fichier est déjà en mémoire, et le premier coup fort tombe juste."
        ],
        "takeaway": "Un nouveau sample peut rater son premier coup. Déclenchez-le une fois, tout bas, avant le moment qui compte.",
        "subs": { "cache": "breaks165, prêt en avance", "out": "beat + break" },
        "metrics": [
          { "label": "Gain d'échauffement", "value": "0.05" },
          { "label": "Premier coup fort", "value": "à l'heure" }
        ],
        "flows": [ "breaks165", null ]
      }
    ],
    "quiz": [
      {
        "q": "Le set de Mara utilise un kick qu'elle a joué toute la soirée et un sample de voix qu'elle n'a jamais déclenché. Quel premier coup risque d'être muet ?",
        "options": [
          "La voix : son fichier audio n'est téléchargé que la première fois qu'il joue",
          "Le kick : les fichiers souvent utilisés sont déchargés",
          "Les deux : chaque coup retélécharge son fichier",
          "Aucun : tout l'audio est téléchargé à l'ouverture de la page"
        ],
        "why": "Au départ, seule la carte des noms et des URL est chargée. Chaque fichier audio est récupéré à la première utilisation puis gardé, donc seuls les sons jamais joués sont à risque."
      },
      {
        "q": "Que télécharge samples('github:tidalcycles/dirt-samples') quand Mara l'exécute ?",
        "options": [
          "Un seul fichier, strudel.json, qui relie les noms de sons aux URL des fichiers audio",
          "Tous les fichiers audio du dépôt",
          "Seulement les fichiers audio que son code mentionne",
          "Rien avant que le premier son joue"
        ],
        "why": "samples() charge une carte. L'audio derrière chaque nom reste sur le serveur jusqu'à ce qu'un pattern joue ce nom pour la première fois."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Couper un long sample en bouts jouables",
    "summary": "Mara a un break de batterie enregistré et veut en tirer son propre rythme. slice coupe l'enregistrement en 8 bouts numérotés, et un pattern de numéros les joue dans un nouvel ordre.",
    "nodes": {
      "brk": { "label": "breaks165", "sub": "un long enregistrement de batterie", "tag": "sample" },
      "cut": { "label": ".slice(8, \"…\")", "sub": "coupe, puis joue par numéro", "tag": "fonction" },
      "b0": { "label": "0", "sub": "bout" },
      "b1": { "label": "1", "sub": "bout" },
      "b2": { "label": "2", "sub": "bout" },
      "b3": { "label": "3", "sub": "bout" },
      "b4": { "label": "4", "sub": "bout" },
      "b5": { "label": "5", "sub": "bout" },
      "b6": { "label": "6", "sub": "bout" },
      "b7": { "label": "7", "sub": "bout" },
      "c0": { "label": "0", "sub": "à 0 s" },
      "c1": { "label": "3", "sub": "à 0,25 s" },
      "c2": { "label": "2", "sub": "à 0,5 s" },
      "c3": { "label": "1", "sub": "à 0,75 s" },
      "c4": { "label": "4", "sub": "à 1 s" },
      "c5": { "label": "7", "sub": "à 1,25 s" },
      "c6": { "label": "6", "sub": "à 1,5 s" },
      "c7": { "label": "5", "sub": "à 1,75 s" },
      "tip": { "label": "L'ordre est un pattern normal", "sub": "silences, crochets et * marchent : \"0 ~ 0 3 [4 4] 7 6 ~\"" }
    },
    "edges": { "b-c": "coupé en 8" },
    "groups": { "gb": "l'enregistrement, coupé en 8 bouts égaux", "gc": "un cycle = 2 s" },
    "steps": [
      {
        "title": "Un seul long enregistrement",
        "text": [
          "Dans la bibliothèque de samples, Mara charge <code>breaks165</code>, un <b>break de batterie</b> : un batteur qui joue un pattern complet de kicks, de snares et de hi-hats, enregistré en un seul long sample.",
          "<code>s(\"breaks165\")</code> lance cet enregistrement depuis son début une fois par cycle. Elle ne peut que prendre le rythme du batteur tel quel."
        ],
        "metrics": [
          { "label": "Samples", "value": "1" },
          { "label": "Bouts qu'elle peut jouer", "value": "1" }
        ]
      },
      {
        "title": "slice(8) le coupe en 8 bouts",
        "text": [
          "Elle chaîne <code>.slice(8, …)</code>. Le premier argument dit en combien de bouts égaux couper. Chaque bout est une <b>tranche</b>, et les tranches sont numérotées de 0 à 7.",
          "La tranche 0 est le premier huitième de l'enregistrement, la tranche 7 le dernier."
        ],
        "metrics": [
          { "label": "Bouts", "value": "8" },
          { "label": "Numérotés", "value": "de 0 à 7" }
        ]
      },
      {
        "title": "Un pattern de numéros choisit l'ordre",
        "text": [
          "Le second argument est un pattern de numéros de tranches : <code>\"0 3 2 1 4 7 6 5\"</code>. C'est l'<b>ordre de jeu</b>.",
          "Huit numéros se partagent le cycle de 2 s, donc il y a huit cases de 0,25 s. Chaque case joue la tranche dont le numéro s'y trouve."
        ],
        "metrics": [
          { "label": "Cases par cycle", "value": "8" },
          { "label": "Chaque case", "value": "0,25 s" }
        ]
      },
      {
        "title": "Les tranches 1 et 3 échangent leurs places",
        "text": [
          "Suivez deux bouts. La tranche 3 joue maintenant dans la deuxième case, à 0,25 s. La tranche 1 joue dans la quatrième case, à 0,75 s. Elles ont <b>échangé</b> leurs places.",
          "Les tranches 5 et 7 s'échangent de la même façon. Les sons de batterie sont ceux du batteur, mais le rythme est maintenant celui de Mara."
        ],
        "takeaway": "slice(8, \"…\") : couper en 8, puis jouer les bouts dans l'ordre des numéros.",
        "metrics": [
          { "label": "La tranche 3 joue à", "value": "0,25 s" },
          { "label": "La tranche 1 joue à", "value": "0,75 s" }
        ],
        "flows": [ "tranche 3", "tranche 1" ]
      },
      {
        "title": "Les numéros sont de la mini-notation",
        "text": [
          "L'ordre est écrit entre guillemets doubles, donc tout ce que vous avez vu aux étapes précédentes marche ici : un numéro peut se répéter, un <code>~</code> laisse un trou, des crochets serrent deux tranches dans une case.",
          "Un seul enregistrement est devenu un petit <b>kit de batterie</b> de 8 sons que Mara joue par numéro."
        ],
        "takeaway": "Un long sample plus slice vous donne des bouts à mettre en pattern comme n'importe quel son.",
        "metrics": [
          { "label": "Samples", "value": "1" },
          { "label": "Bouts qu'elle peut jouer", "value": "8" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara joue s(\"breaks165\").slice(4, \"3 2 1 0\"). Qu'entend-elle dans un cycle ?",
        "options": [
          "Les quatre quarts du break dans l'ordre inverse, chaque quart jouant lui-même à l'endroit",
          "Tout l'enregistrement joué à l'envers, comme une bande inversée",
          "Seulement le dernier quart du break, quatre fois",
          "Le break à quatre fois sa vitesse"
        ],
        "why": "slice coupe le sample en bouts numérotés et le pattern fixe leur ordre. L'ordre change ; l'audio à l'intérieur de chaque bout ne change pas."
      },
      {
        "q": "Au tempo par défaut (cycle = 2 s), que joue s(\"breaks165\").slice(8, \"0 0 0 0\") ?",
        "options": [
          "Le premier huitième du break quatre fois, une fois toutes les 0,5 s",
          "La première moitié du break, car quatre bouts sont joués",
          "Le premier huitième une fois, puis le silence",
          "Les huit bouts dans l'ordre, deux fois plus vite"
        ],
        "why": "Le premier nombre dit en combien de bouts couper ; le pattern décide quel bout joue dans chaque case. Quatre éléments, c'est quatre cases de 0,5 s, qui jouent toutes la tranche 0."
      }
    ]
  }
});
