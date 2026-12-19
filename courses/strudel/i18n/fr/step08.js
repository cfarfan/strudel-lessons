// Français: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Un filtre passe-bas ferme la porte aux aigus",
    "summary": "La basse en dent de scie de Mara bourdonne trop. Un seul nombre, le cutoff d'un filtre passe-bas, décide de la part d'aigus qui passe : d'étouffé à brillant.",
    "nodes": {
      "osc": { "label": "Basse sawtooth", "sub": "beaucoup d'harmoniques", "tag": "synthé" },
      "lpf": { "label": "Filtre passe-bas", "sub": "cutoff : 800 Hz", "tag": "effet" },
      "out": { "label": "Enceintes", "sub": "brillant, bourdonnant", "tag": "audio" },
      "f1": { "label": "0–200", "sub": "fort" },
      "f2": { "label": "200–400", "sub": "fort" },
      "f3": { "label": "400–800", "sub": "fort" },
      "f4": { "label": "800–2000", "sub": "fort" },
      "f5": { "label": "2000–5000", "sub": "fort" },
      "f6": { "label": "5000+", "sub": "fort" }
    },
    "edges": {},
    "groups": { "spec": "ce qu'il y a dans le son, du grave à l'aigu (Hz)" },
    "steps": [
      {
        "title": "La basse bourdonne trop",
        "text": [
          "La basse en dent de scie de Mara joue des notes graves : c2 fait environ 65 Hz. Mais une dent de scie porte aussi des harmoniques bien au-dessus de la note, jusqu'à des milliers de Hz.",
          "Ces aigus, c'est le bourdonnement. Toute l'étendue, du grave à l'aigu, s'appelle le <b>spectre</b> du son. Pour l'instant, tout arrive aux enceintes."
        ],
        "metrics": [
          { "label": "Note c2", "value": "65 Hz" },
          { "label": "Harmoniques", "value": "jusqu'à 5000 Hz et plus" }
        ],
        "flows": [ "graves", "aigus" ]
      },
      {
        "title": ".lpf(800) laisse passer les graves",
        "text": [
          "Elle ajoute <code>.lpf(800)</code>, un <b>filtre passe-bas</b> (low-pass filter). Les graves le traversent. Tout ce qui est au-dessus de 800 Hz est baissé, de plus en plus à mesure qu'on monte.",
          "C'est une porte qui se ferme sur une salle bruyante : le boum passe encore, le grésillement reste à l'intérieur."
        ],
        "takeaway": "Le nombre est le cutoff en Hz : en dessous ça passe, au-dessus ça s'efface.",
        "subs": { "out": "chaud, moins bourdonnant", "f1": "passe", "f2": "passe", "f3": "passe", "f4": "baissé", "f5": "baissé", "f6": "baissé" },
        "metrics": [
          { "label": "Cutoff", "value": "800 Hz" },
          { "label": "Son", "value": "chaud" }
        ],
        "flows": [ "graves", "aigus", "graves" ]
      },
      {
        "title": "200 : la porte est fermée",
        "text": [
          "Elle baisse le <b>cutoff</b> (la fréquence de coupure) à 200 : <code>.lpf(200)</code>. Seule la partie la plus grave passe maintenant.",
          "La basse devient un ronronnement sourd et étouffé. On dirait qu'on est devant le club, porte fermée : vous sentez la basse et n'entendez rien d'autre."
        ],
        "subs": { "lpf": "cutoff : 200 Hz", "out": "étouffé", "f2": "baissé", "f3": "baissé" },
        "metrics": [
          { "label": "Cutoff", "value": "200 Hz" },
          { "label": "Son", "value": "étouffé" }
        ],
        "flows": [ "graves profonds" ]
      },
      {
        "title": "5000 : la porte est grande ouverte",
        "text": [
          "Dans l'autre sens maintenant : <code>.lpf(5000)</code>. Presque tout le spectre passe et la basse est de nouveau <b>brillante</b>, presque aussi bourdonnante que sans filtre.",
          "Petit nombre, son sombre. Grand nombre, son brillant. Mara revient à 800 pour une basse chaude."
        ],
        "subs": { "lpf": "cutoff : 5000 Hz", "out": "brillant", "f2": "passe", "f3": "passe", "f4": "passe", "f5": "passe" },
        "metrics": [
          { "label": "Cutoff", "value": "5000 Hz" },
          { "label": "Son", "value": "brillant" }
        ],
        "flows": [ "graves", "aigus" ]
      },
      {
        "title": "Le cutoff peut être un pattern",
        "text": [
          "Le nombre peut aussi être de la mini-notation. <code>.lpf(\"&lt;400 2000&gt;\")</code> donne un cutoff par cycle : 2 s sombres à 400, puis 2 s plus brillantes à 2000.",
          "La porte s'ouvre et se ferme toute seule toutes les 4 s. C'est le premier <b>filtre qui bouge</b> de Mara, le son d'une montée."
        ],
        "takeaway": "Cutoff bas = sombre, cutoff haut = brillant, et le cutoff peut changer dans le temps.",
        "subs": { "lpf": "400, puis 2000 Hz", "out": "sombre, puis brillant", "f3": "passe, puis non", "f4": "passe, puis non", "f5": "baissé" },
        "metrics": [
          { "label": "Cycle 1", "value": "400 Hz" },
          { "label": "Cycle 2", "value": "2000 Hz" },
          { "label": "Se répète toutes les", "value": "4 s" }
        ],
        "flows": [ "400", "2000" ]
      }
    ],
    "quiz": [
      {
        "q": "Mara met .lpf(300) sur ses hi-hats : s(\"hh*8\").lpf(300). Un hi-hat, c'est presque uniquement des hautes fréquences. Que se passe-t-il ?",
        "options": [
          "Les hi-hats disparaissent presque : très peu de leur son est sous 300 Hz",
          "Les hi-hats deviennent plus brillants et plus tranchants",
          "Rien ne change, car les filtres ne marchent que sur les synthés",
          "Les hi-hats jouent plus grave"
        ],
        "why": "Un filtre passe-bas baisse ce qui est au-dessus du cutoff. Un son qui vit presque entièrement au-dessus de 300 Hz n'a presque plus rien. Les filtres marchent sur les samples comme sur les synthés, et ils ne changent pas la hauteur."
      },
      {
        "q": "Sa basse a .lpf(\"<300 3000>\") et un cycle dure 2 s. Qu'entend-elle ?",
        "options": [
          "Un cycle étouffé, puis un cycle brillant, à tour de rôle",
          "Un balayage progressif de 300 à 3000 Hz dans chaque cycle",
          "Chaque note alterne entre étouffé et brillant"
        ],
        "why": "Les chevrons donnent une valeur par cycle, donc le cutoff vaut 300 pendant 2 s et 3000 pendant les 2 s suivantes. Le changement est un saut, pas un glissement."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Vous choisissez les effets, Strudel choisit l'ordre",
    "summary": "Mara chaîne trois effets sur sa basse et se demande si leur ordre compte. Non : Strudel les applique toujours dans son propre ordre, et chaque effet ne peut servir qu'une fois.",
    "nodes": {
      "ca": { "label": "Mara écrit", "sub": ".pan(0).lpf(800).gain(.8)", "tag": "REPL" },
      "card": { "label": "Réglages d'une note", "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }", "tag": "valeurs" },
      "cb": { "label": "Dans l'autre sens", "sub": ".gain(.8).lpf(800).pan(0)", "tag": "REPL" },
      "osc": { "label": "Basse", "sub": "sawtooth", "tag": "synthé" },
      "gain": { "label": "gain", "sub": "0.8" },
      "lpf": { "label": "lpf", "sub": "800 Hz" },
      "dist": { "label": "distort", "sub": "inutilisé" },
      "pan": { "label": "pan", "sub": "0 = gauche" },
      "out": { "label": "Enceintes", "sub": "côté gauche", "tag": "audio" }
    },
    "edges": {},
    "groups": { "chain": "l'ordre de Strudel" },
    "steps": [
      {
        "title": "Trois effets, écrits comme ils sont venus",
        "text": [
          "Mara façonne sa basse avec trois <b>effets</b> : <code>.pan(0)</code> l'envoie dans l'enceinte gauche, <code>.lpf(800)</code> enlève le bourdonnement, <code>.gain(.8)</code> la baisse un peu.",
          "Elle a écrit pan en premier. Le son passe-t-il d'abord par pan ? Un autre ordre sonnerait-il différemment ?"
        ],
        "metrics": [
          { "label": "Effets", "value": "3" },
          { "label": "Ordre écrit", "value": "pan, lpf, gain" }
        ],
        "flows": [ "quel ordre ?" ]
      },
      {
        "title": "Strudel a son propre ordre",
        "text": [
          "Non. Dans Strudel, les effets sont rangés dans une file fixe, la <b>chaîne du signal</b>, et chaque son la traverse de gauche à droite : gain d'abord, puis lpf, et pan vers la fin.",
          "Les effets qu'elle n'a pas demandés, comme distort, sont sautés."
        ],
        "metrics": [
          { "label": "Ordre écrit", "value": "pan, lpf, gain" },
          { "label": "Ordre joué", "value": "gain, lpf, pan" }
        ],
        "flows": [ "basse", null, null, null, null ]
      },
      {
        "title": "Écrit à l'envers, ça sonne pareil",
        "text": [
          "Elle essaie dans l'autre sens : <code>.gain(.8).lpf(800).pan(0)</code>. Les deux lignes entrent dans la même chaîne, au même endroit.",
          "Les deux versions sont <b>identiques</b> à l'oreille. Elle peut écrire les effets dans l'ordre qui se lit le mieux."
        ],
        "takeaway": "L'ordre dans lequel vous écrivez les effets ne change pas le son.",
        "metrics": [
          { "label": "Version 1", "value": "gain, lpf, pan" },
          { "label": "Version 2", "value": "gain, lpf, pan" }
        ],
        "flows": [ "pan, lpf, gain", "gain, lpf, pan" ]
      },
      {
        "title": "Pourquoi : chaque appel remplit juste une valeur",
        "text": [
          "<code>.lpf(800)</code> ne filtre rien sur le moment. Il écrit un <b>réglage</b> sur la note : cutoff = 800. <code>.gain(.8)</code> écrit gain = 0.8, et ainsi de suite.",
          "Trois réglages sur une fiche donnent la même fiche dans n'importe quel ordre. La chaîne lit la fiche plus tard, dans son propre ordre."
        ],
        "metrics": [
          { "label": "Réglages sur la note", "value": "3" },
          { "label": "Places par effet", "value": "1" }
        ],
        "flows": [ "3 valeurs", "3 valeurs", "cutoff 800" ]
      },
      {
        "title": "Le piège : un second lpf remplace le premier",
        "text": [
          "Mara veut filtrer, distordre, puis filtrer encore : <code>.lpf(200).distort(3).lpf(2000)</code>. Mais la note n'a qu'<b>une seule place</b> pour le cutoff.",
          "Le 2000 écrase le 200. La chaîne filtre une fois, à 2000 Hz, puis distord. Chaque effet sert une fois par pattern."
        ],
        "takeaway": "Vous choisissez les effets et leurs valeurs. Strudel fixe l'ordre, et chaque effet compte une fois.",
        "subs": { "ca": "lpf 200, distort 3, lpf 2000", "card": "{ cutoff: 2000, distort: 3 }", "lpf": "2000 Hz", "dist": "3", "gain": "inutilisé", "pan": "inutilisé", "out": "un seul filtre" },
        "metrics": [
          { "label": ".lpf(200)", "value": "écrasé" },
          { "label": "Filtres appliqués", "value": "1, pas 2" }
        ],
        "flows": [ "200, 2000", "cutoff 2000" ]
      }
    ],
    "quiz": [
      {
        "q": "s(\"hh*8\").pan(1).gain(.5) et s(\"hh*8\").gain(.5).pan(1) sont-ils différents à l'oreille ?",
        "options": [
          "Non : Strudel applique gain avant pan dans les deux cas",
          "Oui : le premier fait le pan avant de baisser le volume",
          "Oui : seul le dernier effet écrit est appliqué"
        ],
        "why": "Chaque appel range seulement une valeur sur l'événement. La chaîne du signal tourne ensuite dans son ordre fixe, où gain vient avant pan."
      },
      {
        "q": "Mara écrit s(\"bd*4\").gain(.5).gain(1). Quel est le volume de la grosse caisse ?",
        "options": [
          "Gain 1 : la seconde valeur remplace la première",
          "Gain 0.5 : la première valeur gagne",
          "Gain 1.5 : les deux valeurs s'additionnent"
        ],
        "why": "Il y a une place par effet. Appeler deux fois le même effet dans un pattern écrase la valeur précédente."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay et reverb sont des pièces partagées",
    "summary": "Mara donne une grande salle à sa mélodie et une petite pièce à sa batterie, et l'une des deux perd : la reverb et le delay sont partagés par tous les patterns du même orbit.",
    "nodes": {
      "mel": { "label": "Mélodie", "sub": ".room(.8).roomsize(8)", "tag": "pattern" },
      "drums": { "label": "Batterie", "sub": ".room(.2).roomsize(1)", "tag": "pattern" },
      "rev1": { "label": "Reverb", "sub": "taille 8 : une grande salle", "tag": "effet" },
      "del1": { "label": "Delay", "sub": "échos", "tag": "effet" },
      "rev2": { "label": "Reverb", "sub": "taille 1 : une petite pièce", "tag": "effet" },
      "del2": { "label": "Delay", "sub": "libre", "tag": "effet" },
      "out": { "label": "Enceintes", "sub": "mélodie dans une salle", "tag": "audio" }
    },
    "edges": {},
    "groups": { "o1": "orbit 1 (par défaut)", "o2": "orbit 2" },
    "steps": [
      {
        "title": "Une grande salle pour la mélodie",
        "text": [
          "Mara veut que sa mélodie de piano flotte. <code>.room(.8)</code> l'envoie dans une <b>reverb</b>, le son d'une pièce, et <code>.roomsize(8)</code> fait de cette pièce une grande salle.",
          "<code>.delay(.5)</code> l'envoie aussi dans un delay, qui la répète en échos."
        ],
        "metrics": [
          { "label": "room", "value": "0.8" },
          { "label": "roomsize", "value": "8" },
          { "label": "delay", "value": "0.5" }
        ],
        "flows": [ "envoi .8", "envoi .5", "salle", "échos" ]
      },
      {
        "title": "Ils vivent en dehors du pattern",
        "text": [
          "Un filtre appartient à un seul pattern. Pas la reverb ni le delay : Strudel en garde un de chaque dans une boîte appelée <b>orbit</b>, et chaque pattern commence sur l'orbit 1.",
          "Un pattern décide seulement de la part de lui-même qu'il y envoie : 0.8 vers la reverb, 0.5 vers le delay."
        ],
        "metrics": [
          { "label": "Orbit 1", "value": "1 reverb + 1 delay" },
          { "label": "Patterns dessus", "value": "1" }
        ],
        "flows": [ "envoi .8", "envoi .5" ]
      },
      {
        "title": "La batterie entre dans la même pièce",
        "text": [
          "Pour la batterie, Mara veut l'inverse : une touche de petite pièce bien serrée. Elle écrit <code>.room(.2).roomsize(1)</code>.",
          "La batterie est aussi sur l'orbit 1. Son son, et son souhait d'une taille 1, vont dans la <b>même reverb</b> que celle de la mélodie."
        ],
        "metrics": [
          { "label": "Orbit 1", "value": "1 reverb + 1 delay" },
          { "label": "Patterns dessus", "value": "2" }
        ],
        "flows": [ "taille 8", "taille 1" ]
      },
      {
        "title": "Le piège : une pièce ne peut pas avoir deux tailles",
        "text": [
          "La quantité à envoyer est le choix de chaque pattern. La taille de la pièce, non : une reverb a <b>une seule taille</b>.",
          "La mélodie demande 8 et la batterie demande 1. Elles ne peuvent pas l'avoir toutes les deux, et le résultat est imprévisible : la salle peut s'effondrer, ou la batterie peut s'y noyer."
        ],
        "subs": { "rev1": "taille 8 ou taille 1 ?", "out": "l'une des deux perd" },
        "metrics": [
          { "label": "Tailles demandées", "value": "8 et 1" },
          { "label": "Reverbs", "value": "1" }
        ],
        "flows": [ "taille 8", "taille 1", "?" ]
      },
      {
        "title": ".orbit(2) : une pièce rien que pour elle",
        "text": [
          "Mara ajoute <code>.orbit(2)</code> à la batterie. Cela la déplace sur un second orbit, avec <b>sa propre reverb et son propre delay</b>.",
          "La mélodie garde maintenant sa salle de taille 8 sur l'orbit 1, et la batterie a sa petite pièce de taille 1 sur l'orbit 2."
        ],
        "takeaway": "Une reverb et un delay par orbit. Des réglages différents demandent des orbits différents.",
        "subs": { "rev1": "taille 8 : une grande salle", "out": "salle + batterie serrée", "drums": "maintenant avec .orbit(2)" },
        "metrics": [
          { "label": "Orbit 1", "value": "mélodie, taille 8" },
          { "label": "Orbit 2", "value": "batterie, taille 1" }
        ],
        "flows": [ "taille 8", "taille 1", "salle", "petite pièce" ]
      }
    ],
    "quiz": [
      {
        "q": "Mara joue trois patterns avec $: et aucun n'a .orbit(). Les trois utilisent .room(). Combien de reverbs tournent ?",
        "options": [
          "Une seule, partagée par les trois",
          "Trois, une par pattern",
          "Aucune tant qu'elle n'ajoute pas .orbit(1)"
        ],
        "why": "Chaque pattern commence sur l'orbit 1, et un orbit a exactement une reverb et un delay. Les trois patterns envoient dans la même."
      },
      {
        "q": "Sa basse a .delay(\".5:.25\") et ses hi-hats ont .delay(\".5:.125\") : deux temps d'écho différents. Les échos sonnent faux. Qu'est-ce qui règle le problème ?",
        "options": [
          "Ajouter .orbit(2) à l'un des deux patterns",
          "Monter le niveau de delay des deux à 1",
          "Écrire .delay() avant les autres effets"
        ],
        "why": "Les deux patterns partagent l'unique delay de l'orbit 1, et un delay n'a qu'un temps d'écho. Déplacer un pattern sur un autre orbit lui donne son propre delay."
      }
    ]
  }
});
