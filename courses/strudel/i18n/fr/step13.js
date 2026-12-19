// Français: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Voir ce que vous entendez",
    "summary": "Trois patterns jouent en même temps et l'un d'eux sonne agressif. Mara utilise le surlignage, un pianoroll, un scope et des couleurs pour voir quelle ligne produit quel son.",
    "nodes": {
      "drums": { "label": "Batterie", "sub": "s(\"bd*4, [~ cp]*2\")" },
      "bass": { "label": "Basse", "sub": "note(\"c2 c3 eb2 g2\")" },
      "mel": { "label": "Mélodie", "sub": "n(\"0 2 4 7\")" },
      "b0": { "label": "c2" },
      "b1": { "label": "c3" },
      "b2": { "label": "eb2" },
      "b3": { "label": "g2" },
      "m0": { "label": "0" },
      "m1": { "label": "2" },
      "m2": { "label": "4" },
      "m3": { "label": "7" },
      "scope": { "label": "Scope", "sub": "forme d'onde de la basse", "tag": "dessin" },
      "roll": { "label": "Pianoroll", "sub": "notes de la mélodie", "tag": "dessin" },
      "out": { "label": "Enceintes", "sub": "le mix", "tag": "audio" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Trois lignes, un seul son mélangé",
        "text": [
          "Mara fait tourner batterie, basse et mélodie. Quelque chose dans le mix sonne agressif, et les enceintes lui donnent les trois patterns en un seul son.",
          "Sur scène, elle a quelques secondes pour trouver la ligne coupable. Strudel aide avec un <b>retour visuel</b> : des façons de voir à l'écran ce que fait chaque pattern à l'instant."
        ],
        "metrics": [
          { "label": "Patterns qui jouent", "value": "3" },
          { "label": "L'agressif", "value": "?" }
        ],
        "flows": [ "batterie", "basse", "mélodie" ]
      },
      {
        "title": "L'éditeur éclaire ce qui sonne",
        "text": [
          "Le premier outil est toujours actif. Pendant qu'un pattern joue, l'éditeur encadre le bout de chaque chaîne entre guillemets qui sonne à cet instant. C'est le <b>surlignage</b>.",
          "Une demi-seconde après le début du cycle, le cadre est sur <code>c3</code> dans la basse et sur <code>2</code> dans la mélodie. Il saute d'un élément à l'autre au rythme de la musique."
        ],
        "metrics": [
          { "label": "Temps dans le cycle", "value": "0,5 s" },
          { "label": "La basse joue", "value": "c3" },
          { "label": "La mélodie joue", "value": "2 = eb" }
        ]
      },
      {
        "title": "._pianoroll() dessine les notes",
        "text": [
          "Mara ajoute <code>._pianoroll()</code> à la mélodie. Un petit dessin apparaît juste sous ce pattern dans le code : le temps va de gauche à droite, les notes plus aiguës sont plus haut. Cette image est un <b>pianoroll</b>.",
          "Le tiret bas veut dire « dessine-le ici, dans le code ». Sans lui, <code>.pianoroll()</code> dessine sur le fond de la page."
        ]
      },
      {
        "title": "._scope() dessine l'onde sonore",
        "text": [
          "Sur la basse, elle ajoute <code>._scope()</code>. Un <b>scope</b> montre la forme d'onde de ce seul pattern : la vraie forme du son qui part vers les enceintes.",
          "La basse en dent de scie dessine une rangée de dents pointues. Un pianoroll vous dit quelles notes jouent. Un scope vous dit comment elles sonnent."
        ]
      },
      {
        "title": ".color() distingue les patterns",
        "text": [
          "Avec trois patterns, les cadres et les dessins se ressemblent. <code>.color(\"cyan\")</code> sur la basse et <code>.color(\"magenta\")</code> sur la mélodie donnent à chaque pattern sa propre <b>couleur</b> pour son surlignage et son dessin.",
          "Écrivez <code>.color()</code> avant l'appel du dessin, pour que le dessin la reprenne."
        ],
        "subs": { "scope": "basse : cyan", "roll": "mélodie : magenta" },
        "metrics": [
          { "label": "Basse", "value": "cyan" },
          { "label": "Mélodie", "value": "magenta" }
        ]
      },
      {
        "title": "Trouvé : c'est la basse",
        "text": [
          "Mara guette maintenant le son agressif et regarde. Le pianoroll de la mélodie ne montre rien d'inhabituel. Le scope de la basse montre de hautes dents pointues à chaque note. La mélodie et la batterie sont innocentes.",
          "Elle baisse le nombre de <code>.lpf(3000)</code> à 800 sur cette seule ligne et appuie sur Ctrl+Enter. Les artistes appellent ça <b>lire l'écran</b>."
        ],
        "takeaway": "Le surlignage montre quand, un pianoroll montre quelles notes, un scope montre le son, les couleurs montrent à qui.",
        "subs": { "bass": "trop brillante", "out": "corrigé" },
        "metrics": [
          { "label": "L'agressif", "value": "la basse" },
          { "label": "Correction", "value": "1 modification" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara veut voir les notes de son seul pattern de basse, dessinées juste sous ce pattern dans le code. Qu'y ajoute-t-elle ?",
        "options": [ "._pianoroll()", ".pianoroll()", "._scope()", ".color(\"cyan\")" ],
        "why": "Un pianoroll dessine des notes. La variante avec tiret bas dessine dans le code, sous le pattern auquel elle est attachée. Sans le tiret bas, le dessin va sur le fond de la page."
      },
      {
        "q": "Un clap dans le mix est trop fort et quatre patterns jouent. Quel est le moyen le plus rapide de trouver la ligne d'où il vient sans changer la musique ?",
        "options": [
          "Regarder quelle partie du code s'éclaire chaque fois que le clap sonne",
          "Appuyer sur Ctrl+. et jouer les patterns un par un",
          "Ajouter ._scope() à chaque pattern et comparer les formes",
          "Effacer des lignes jusqu'à ce que le clap disparaisse"
        ],
        "why": "L'éditeur surligne le bout de mini-notation qui sonne à l'instant. C'est toujours actif, ça ne demande aucun code en plus et ça n'interrompt pas la musique."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Un set live, c'est de petits gestes, un à la fois",
    "summary": "Mara joue son set de 20 minutes avec trois lignes de code et une poignée de toutes petites modifications : faire entrer une partie, ouvrir un filtre, couper une partie, et arrêter. Un changement par Ctrl+Enter rend chaque erreur facile à annuler.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "une modification" },
      "editor": { "label": "Éditeur de code", "sub": "3 lignes de code", "tag": "REPL" },
      "drums": { "label": "Batterie", "sub": "_$: coupée" },
      "bass": { "label": "Basse", "sub": "_$: coupée" },
      "mel": { "label": "Mélodie", "sub": "$: piano, C mineur" },
      "out": { "label": "Enceintes", "sub": "la salle", "tag": "audio" },
      "undo": { "label": "Ça sonne faux ?", "sub": "Ctrl+Z, puis Ctrl+Enter : la dernière version est de retour" },
      "recap": { "label": "Vous savez maintenant", "sub": "écrire des patterns · choisir sons et notes · les façonner avec des effets · les transformer · tout changer en live" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Tout le set tient sur un écran",
        "text": [
          "Les 20 minutes de ce soir tiennent en trois lignes : batterie, basse et mélodie, toutes en C mineur. Mara n'écrit pas de nouvelle musique sur scène. Elle pilote ce qui est déjà là.",
          "Elle commence avec la batterie et la basse coupées par <code>_$:</code> et seule la mélodie de piano qui joue. Son plan est une liste de petites modifications, chacune étant un <b>geste</b>."
        ],
        "metrics": [
          { "label": "Temps du set", "value": "0:00" },
          { "label": "Parties qui jouent", "value": "1 sur 3" }
        ],
        "flows": [ null, "mélodie" ]
      },
      {
        "title": "Geste 1 : faire entrer la batterie",
        "text": [
          "À la minute 2, elle efface un caractère, le tiret bas devant la ligne de batterie, et appuie sur Ctrl+Enter.",
          "En 0,15 s environ, le kick, le clap et le hi-hat entrent, en rythme avec la mélodie. Transformer <code>_$:</code> en <code>$:</code>, c'est <b>rétablir</b> une partie : le plus petit geste qui soit."
        ],
        "subs": { "drums": "$: kit TR-909" },
        "metrics": [
          { "label": "Temps du set", "value": "2:00" },
          { "label": "Parties qui jouent", "value": "2 sur 3" }
        ],
        "flows": [ "effacer _", null, "batterie" ]
      },
      {
        "title": "Geste 2 : ajouter la basse",
        "text": [
          "À la minute 5, elle fait pareil sur la deuxième ligne. La basse en dent de scie entre sous un filtre passe-bas à 800 Hz, donc elle sonne sombre et ronde.",
          "Les trois parties jouent maintenant. Une partie par-dessus une autre est une <b>couche</b>, et c'est en les ajoutant une par une qu'un set grandit."
        ],
        "subs": { "bass": "$: sawtooth, lpf 800" },
        "metrics": [
          { "label": "Temps du set", "value": "5:00" },
          { "label": "Parties qui jouent", "value": "3 sur 3" }
        ],
        "flows": [ "effacer _", null, "basse" ]
      },
      {
        "title": "Geste 3 : ouvrir le filtre",
        "text": [
          "À la minute 9, la salle a besoin de plus d'énergie. Elle change un seul nombre : <code>.lpf(800)</code> devient <code>.lpf(2000)</code>.",
          "Pas de nouvelle partie, pas de nouvelles notes. La basse devient juste plus brillante, et tout le monde sent la montée. Changer une valeur d'un pattern qui tourne est une <b>retouche</b>."
        ],
        "subs": { "bass": "$: sawtooth, lpf 2000" },
        "metrics": [
          { "label": "Temps du set", "value": "9:00" },
          { "label": "Filtre de la basse", "value": "2000 Hz" }
        ],
        "flows": [ "800 → 2000", null, "plus brillant" ]
      },
      {
        "title": "Geste 4 : couper une partie",
        "text": [
          "À la minute 13, elle retape le tiret bas devant la batterie. Le beat disparaît, et la basse et la mélodie flottent seules.",
          "Ce passage calme est un <b>breakdown</b>. Enlever une partie est un geste aussi fort qu'en ajouter une, et la ligne reste dans l'éditeur, prête à revenir."
        ],
        "subs": { "drums": "_$: coupée" },
        "metrics": [
          { "label": "Temps du set", "value": "13:00" },
          { "label": "Parties qui jouent", "value": "2 sur 3" }
        ],
        "flows": [ "taper _", null, null, null ]
      },
      {
        "title": "Geste 5 : un changement par Ctrl+Enter",
        "text": [
          "À la minute 16, elle essaie <code>C4:major</code> sur la mélodie. Ça frotte tout de suite : la mélodie a maintenant un e, et la ligne de basse a un eb.",
          "Comme c'était son seul changement, la correction est évidente : Ctrl+Z, Ctrl+Enter, et l'ancienne version est de retour. Cette habitude est son <b>filet de sécurité</b>."
        ],
        "takeaway": "Un changement, Ctrl+Enter, écouter. Une erreur est alors toujours à un Ctrl+Z.",
        "subs": { "mel": "C4:major ? annuler" },
        "metrics": [
          { "label": "Temps du set", "value": "16:00" },
          { "label": "Changements à annuler", "value": "1" }
        ],
        "flows": [ "Ctrl+Z", "Ctrl+Enter" ]
      },
      {
        "title": "Ctrl+. et le set est fini",
        "text": [
          "À la minute 20, elle appuie sur Ctrl+. et la salle devient silencieuse. Trois lignes, cinq gestes, vingt minutes.",
          "Vous connaissez tout ce qu'elle a utilisé : patterns et cycles, samples, notes, synthés, effets, fonctions de pattern, et un planificateur qui vous laisse tout changer en live. C'est ça, le <b>live coding</b>. Ouvrez strudel.cc et jouez."
        ],
        "takeaway": "Un set live, c'est un texte court et quelques petits gestes réversibles.",
        "subs": { "mel": "$: piano, C mineur", "out": "silence" },
        "metrics": [
          { "label": "Temps du set", "value": "20:00" },
          { "label": "Lignes de code", "value": "3" },
          { "label": "Gestes", "value": "5" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara change le pattern de batterie, les notes de basse et la gamme de la mélodie, puis appuie une seule fois sur Ctrl+Enter. Ça sonne faux. Quel est son problème ?",
        "options": [
          "Elle ne peut pas savoir lequel des trois changements en est la cause",
          "Strudel n'applique que le premier changement de chaque Ctrl+Enter",
          "Trois changements d'un coup font perdre le tempo au planificateur",
          "Ctrl+Z ne marche plus après Ctrl+Enter"
        ],
        "why": "Les trois changements prennent effet ensemble, donc n'importe lequel peut être la cause. Avec un changement par Ctrl+Enter, la dernière modification est toujours le suspect et une seule annulation règle le problème."
      },
      {
        "q": "Elle veut que la basse se taise pendant les 8 prochaines secondes, puis revienne exactement comme avant. Quel est le plus petit geste ?",
        "options": [
          "Taper _ devant son $: et appuyer sur Ctrl+Enter, puis effacer le _ plus tard",
          "Effacer la ligne de basse et la retaper plus tard",
          "Appuyer sur Ctrl+. puis sur Ctrl+Enter",
          "Changer ses notes en silences une par une"
        ],
        "why": "_$: coupe un seul pattern et laisse son code en place. Enlever le tiret bas le ramène inchangé. Ctrl+. arrêterait toutes les parties."
      }
    ]
  }
});
