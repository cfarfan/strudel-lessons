// Français: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Comptez dans une gamme et aucune note n'est fausse",
    "summary": "Mara devine des numéros de notes pour sa mélodie et l'un d'eux frotte contre la basse. En comptant plutôt des positions dans une gamme, chaque numéro qu'elle tape tombe dans la tonalité.",
    "nodes": {
      "nums": { "label": "Mélodie", "sub": "note(\"60 62 64 67\")", "tag": "pattern" },
      "scale": { "label": ".scale(nom)", "sub": "nom : \"C4:minor\"", "tag": "fonction" },
      "out": { "label": "Enceintes", "sub": "par-dessus la basse", "tag": "audio" },
      "k0": { "label": "0", "sub": "c4" },
      "k1": { "label": "1", "sub": "d4" },
      "k2": { "label": "2", "sub": "eb4" },
      "k3": { "label": "3", "sub": "f4" },
      "k4": { "label": "4", "sub": "g4" },
      "k5": { "label": "5", "sub": "ab4" },
      "k6": { "label": "6", "sub": "bb4" },
      "k7": { "label": "7", "sub": "c5" }
    },
    "edges": {},
    "groups": { "row": "la gamme, position par position" },
    "steps": [
      {
        "title": "Le piège : deviner des numéros de notes",
        "text": [
          "Mara veut une mélodie par-dessus sa basse. Elle devine des numéros : <code>note(\"60 62 64 67\")</code>. Trois notes vont bien, mais 64 est e4, et sa basse joue e bémol.",
          "Les deux frottent l'une contre l'autre. Son morceau est dans la <b>tonalité</b> de C mineur (do mineur), et e n'en fait pas partie."
        ],
        "metrics": [ { "label": "Notes dans la tonalité", "value": "3 sur 4" } ],
        "flows": [ "60 62", "64 = e4" ],
        "callout": "e4 contre le eb de la basse : ça frotte"
      },
      {
        "title": "Une gamme est la liste des notes qui vont ensemble",
        "text": [
          "Une <b>gamme</b> est une courte liste de notes qui sonnent bien ensemble. C mineur en a 7 : c, d, e bémol, f, g, a bémol, b bémol. Après elles revient c, une octave plus haut.",
          "Dans Strudel, vous la nommez : <code>.scale(\"C4:minor\")</code>. Le 4 est l'octave où la liste commence."
        ],
        "metrics": [ { "label": "Notes en C mineur", "value": "7" } ]
      },
      {
        "title": "n compte des positions, à partir de 0",
        "text": [
          "Mara écrit maintenant des positions au lieu de touches de piano : <code>n(\"0 2 4 7\")</code>. Chaque numéro est une <b>position dans la gamme</b>, comptée à partir de 0.",
          "La position 0 est c4, la 2 est eb4, la 4 est g4 et la 7 est c5. Quatre notes de 0,5 s, toutes dans la tonalité."
        ],
        "takeaway": "n choisit une position, scale en fait une note de la tonalité.",
        "subs": { "nums": "n(\"0 2 4 7\")", "out": "c4 eb4 g4 c5" },
        "metrics": [
          { "label": "Positions", "value": "0 2 4 7" },
          { "label": "Notes", "value": "c eb g c" },
          { "label": "Notes dans la tonalité", "value": "4 sur 4" }
        ],
        "flows": [ "0 2 4 7", "c eb g c" ]
      },
      {
        "title": "Changez un numéro : ça tombe encore juste",
        "text": [
          "Elle change le 4 en 5 : <code>n(\"0 2 5 7\")</code>. La troisième note passe de g4 à ab4, la note suivante de la liste.",
          "Quel que soit le numéro qu'elle tape, il tombe sur une note de la gamme, donc il n'y a <b>pas de mauvais numéro</b>. Elle peut improviser devant un public sans crainte."
        ],
        "subs": { "nums": "n(\"0 2 5 7\")", "out": "c4 eb4 ab4 c5" },
        "metrics": [
          { "label": "Positions", "value": "0 2 5 7" },
          { "label": "Notes", "value": "c eb ab c" },
          { "label": "Notes dans la tonalité", "value": "4 sur 4" }
        ],
        "flows": [ "0 2 5 7" ]
      },
      {
        "title": "Changez la gamme : toutes les notes suivent",
        "text": [
          "Retour à <code>\"0 2 4 7\"</code>. Elle ne change maintenant que le nom, en <code>.scale(\"C4:major\")</code>. Trois notes de la liste changent : e, a et b perdent leur bémol.",
          "Les mêmes numéros donnent maintenant c, e, g, c. Cet échange est la différence entre <b>mineur</b> (plus sombre) et majeur (plus lumineux)."
        ],
        "subs": { "nums": "n(\"0 2 4 7\")", "out": "c4 e4 g4 c5", "scale": "nom : \"C4:major\"", "k2": "e4", "k5": "a4", "k6": "b4" },
        "metrics": [
          { "label": "Positions", "value": "0 2 4 7" },
          { "label": "En C majeur", "value": "c e g c" }
        ],
        "flows": [ "c e g c" ]
      },
      {
        "title": "La mélodie de Mara, dans la tonalité",
        "text": [
          "Sa basse est en C mineur, donc Mara revient à <code>\"C4:minor\"</code> et ajoute <code>.s(\"piano\")</code> pour jouer la mélodie avec un <b>sample</b> de piano.",
          "Désormais, elle écrit ses mélodies avec de petits numéros et laisse la gamme choisir les touches du piano."
        ],
        "takeaway": "Écrivez des positions, nommez la gamme une fois, et chaque note tombe dans la tonalité.",
        "subs": { "out": "piano : c eb g c", "scale": "nom : \"C4:minor\"", "k2": "eb4", "k5": "ab4", "k6": "bb4" },
        "metrics": [
          { "label": "Notes", "value": "c eb g c" },
          { "label": "Chaque note", "value": "0,5 s" }
        ],
        "flows": [ "0 2 4 7", "c eb g c" ]
      }
    ],
    "quiz": [
      {
        "q": "Que joue n(\"0 1 2\").scale(\"C4:minor\") ?",
        "options": [ "c4, d4, eb4", "c4, c#4, d4", "c4, d4, e4", "c4, eb4, g4" ],
        "why": "Les numéros sont des positions dans la gamme, comptées à partir de 0. C mineur commence par c, d, e bémol, donc les positions 0, 1, 2 sont ces trois notes."
      },
      {
        "q": "Demain, Mara joue avec une amie dont le morceau est en A mineur (la mineur). Sa mélodie est n(\"0 2 4 7\").scale(\"C4:minor\"). Quel est le plus petit changement pour qu'elle colle ?",
        "options": [
          "Changer le nom de la gamme en \"A4:minor\" et garder les numéros",
          "Trouver quatre nouveaux numéros et garder \"C4:minor\"",
          "Remplacer n(...) par note(...) et garder tout le reste"
        ],
        "why": "Les numéros disent seulement quelles positions jouer. La gamme décide de quelles notes il s'agit, donc changer son nom déplace toutes les notes d'un coup."
      }
    ]
  },
  "chords-by-name": {
    "title": "Nommez l'accord, Strudel trouve les notes",
    "summary": "Mara veut des accords de piano sous sa mélodie. Taper chaque note à la main marche, mais deux noms d'accords et une fonction lui donnent la même chose avec des changements en douceur.",
    "nodes": {
      "hand": { "label": "À la main", "sub": "note(\"[c3,eb3,g3]\")", "tag": "pattern" },
      "names": { "label": "Noms d'accords", "sub": "chord(\"<Cm7 Fm7>\")", "tag": "pattern" },
      "voi": { "label": ".voicing()", "sub": "les noms deviennent des notes", "tag": "fonction" },
      "out": { "label": "Enceintes", "sub": "3 notes à la fois", "tag": "audio" },
      "h3": { "label": "g3" },
      "h2": { "label": "eb3" },
      "h1": { "label": "c3" },
      "a4": { "label": "bb" },
      "a3": { "label": "g" },
      "a2": { "label": "eb" },
      "a1": { "label": "c" },
      "b4": { "label": "eb" },
      "b3": { "label": "c" },
      "b2": { "label": "ab" },
      "b1": { "label": "f" },
      "share": { "label": "Notes communes", "sub": "c et eb sont dans les deux accords" }
    },
    "edges": {},
    "groups": { "g1": "cycle 1 · Cm7", "g2": "cycle 2 · Fm7" },
    "steps": [
      {
        "title": "Un accord, c'est plusieurs notes à la fois",
        "text": [
          "Mara veut de l'harmonie sous sa mélodie. Un <b>accord</b>, c'est plusieurs notes jouées en même temps.",
          "Elle connaît déjà l'outil : une virgule joue des choses en parallèle. <code>note(\"[c3,eb3,g3]\")</code> empile trois notes, et les trois sonnent ensemble pendant tout le cycle de 2 s."
        ],
        "metrics": [
          { "label": "Notes à la fois", "value": "3" },
          { "label": "Elles durent", "value": "2 s" }
        ],
        "flows": [ "c3", "eb3" ]
      },
      {
        "title": "Les accords ont des noms",
        "text": [
          "Taper chaque note devient lent. Les musiciens utilisent plutôt un <b>nom d'accord</b> : la lettre de la fondamentale plus un type. Cm7 veut dire c, e bémol, g, b bémol. Fm7 veut dire f, a bémol, c, e bémol.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> nomme un accord par cycle : 2 s de Cm7, puis 2 s de Fm7."
        ],
        "metrics": [
          { "label": "Cm7", "value": "c eb g bb" },
          { "label": "Fm7", "value": "f ab c eb" },
          { "label": "Boucle", "value": "2 accords = 4 s" }
        ]
      },
      {
        "title": ".voicing() transforme les noms en notes",
        "text": [
          "Un nom n'est pas encore un son. <code>.voicing()</code> cherche chaque nom et donne de vraies notes aux enceintes : les lettres de Cm7 réparties sur le clavier, puis celles de Fm7.",
          "Mara a tapé deux noms courts. La <b>fonction voicing</b> a choisi chaque note pour elle."
        ],
        "takeaway": "chord() nomme l'accord. voicing() choisit les notes.",
        "subs": { "out": "un accord complet d'un coup" },
        "metrics": [
          { "label": "Tapé", "value": "2 noms" },
          { "label": "Joué", "value": "2 accords complets" }
        ],
        "flows": [ "Cm7", "c eb g bb" ]
      },
      {
        "title": "Elle garde les notes proches les unes des autres",
        "text": [
          "Le même accord peut se disposer de plusieurs façons, du grave à l'aigu. Une disposition s'appelle un <b>voicing</b>.",
          "Pour chaque accord, <code>.voicing()</code> choisit une disposition qui reste dans la même zone du clavier, comme une pianiste qui bouge à peine la main. Ici, c'est facile : les deux accords contiennent c et e bémol."
        ],
        "metrics": [
          { "label": "Notes communes", "value": "c, eb" },
          { "label": "Sauts", "value": "petits" }
        ],
        "flows": [ "Fm7", "notes voisines" ]
      },
      {
        "title": "Les accords de Mara",
        "text": [
          "Elle ajoute <code>.s(\"piano\")</code> et les accords rejoignent le morceau : Cm7 pendant un cycle, Fm7 pendant le suivant, en boucle toutes les 4 s.",
          "Pour essayer une autre <b>progression</b> (une suite d'accords), elle modifie seulement les noms entre les chevrons."
        ],
        "takeaway": "Écrivez des noms d'accords. Laissez voicing() choisir des notes voisines.",
        "subs": { "out": "accords de piano" },
        "metrics": [
          { "label": "Chaque accord", "value": "2 s" },
          { "label": "Boucle", "value": "4 s" }
        ],
        "flows": [ "Cm7", "Fm7", "notes" ]
      }
    ],
    "quiz": [
      {
        "q": "Que joue note(\"[c3,e3,g3] [f3,a3,c4]\") dans un cycle de 2 s ?",
        "options": [
          "Deux accords de trois notes, 1 s chacun",
          "Six notes l'une après l'autre, 0,33 s chacune",
          "Les six notes ensemble pendant 2 s",
          "Un accord par cycle, donc la boucle dure 4 s"
        ],
        "why": "Les virgules empilent des notes au même moment, et les deux groupes entre crochets sont deux cases à la suite : 2 s / 2 = 1 s par accord."
      },
      {
        "q": "Mara écrit chord(\"<Cm7 Fm7 Gm7>\").voicing(). Que fait .voicing() pour elle ?",
        "options": [
          "Transforme chaque nom en notes, disposées pour que les accords restent proches",
          "Joue les notes de chaque accord l'une après l'autre",
          "Fait sonner les trois accords dans le même cycle"
        ],
        "why": "voicing() cherche chaque nom d'accord et choisit une disposition de ses notes dans la même zone du clavier, donc il faut peu de mouvement entre les accords. Les chevrons donnent toujours un accord par cycle."
      }
    ]
  }
});
