// Français: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Lettres et numéros nomment les mêmes touches",
    "summary": "Mara a besoin d'une ligne de basse, donc elle apprend les deux façons de nommer une touche de piano dans Strudel : une lettre avec une octave, ou un numéro où +1 est la touche suivante et +12 une octave plus haut.",
    "nodes": {
      "editor": { "label": "Éditeur de code", "sub": "note(\"c3 eb3 g3\")", "tag": "REPL" },
      "n1": { "label": "c3", "sub": "0,67 s" },
      "n2": { "label": "eb3", "sub": "0,67 s" },
      "n3": { "label": "g3", "sub": "0,67 s" },
      "out": { "label": "Enceintes", "sub": "trois hauteurs", "tag": "audio" },
      "a3": { "label": "a3", "sub": "57 · 220 Hz" },
      "a4": { "label": "a4", "sub": "69 · 440 Hz" },
      "a5": { "label": "a5", "sub": "81 · 880 Hz" },
      "b1": { "label": "c2", "sub": "36" },
      "b2": { "label": "c3", "sub": "48" },
      "b3": { "label": "eb2", "sub": "39" },
      "b4": { "label": "g2", "sub": "43" },
      "rule": { "label": "Lire une note", "sub": "la lettre, puis b (bémol) ou # (dièse), puis l'octave" }
    },
    "edges": { "a-a": "+12", "a-b": "+12" },
    "groups": { "cyc": "un cycle = 2 s" },
    "steps": [
      {
        "title": "Une ligne de basse a besoin de hauteur",
        "text": [
          "La batterie de Mara tourne. Elle veut maintenant une ligne de basse, et un nom de batterie comme <code>bd</code> n'a pas de hauteur à choisir.",
          "<code>note(\"c3 eb3 g3\")</code> joue trois <b>notes</b> : chacune est une touche du piano. Trois notes se partagent le cycle de 2 s, donc chacune dure environ 0,67 s."
        ],
        "metrics": [
          { "label": "Notes par cycle", "value": "3" },
          { "label": "Chaque note", "value": "0,67 s" }
        ],
        "flows": [ "c3 eb3 g3", "hauteur" ]
      },
      {
        "title": "Une lettre, puis une octave",
        "text": [
          "Un nom de note est une lettre de a à g (la, si, do, ré, mi, fa, sol), puis un chiffre : l'<b>octave</b>, qui dit à quelle hauteur sur le piano. <code>c3</code> est le c (do) de l'octave 3.",
          "Un <code>b</code> après la lettre veut dire bémol, une touche plus bas : <code>eb3</code> est e bémol (mi bémol). Un <code>#</code> veut dire dièse, une touche plus haut."
        ],
        "subs": { "n1": "c", "n2": "e bémol", "n3": "g" },
        "metrics": [
          { "label": "Octave", "value": "3" },
          { "label": "eb", "value": "e bémol" }
        ]
      },
      {
        "title": "Chaque touche a aussi un numéro",
        "text": [
          "Les mêmes touches ont des numéros, appelés <b>numéros MIDI</b> : c3 vaut 48, eb3 vaut 51, g3 vaut 55. <code>note(\"48 51 55\")</code> joue exactement les trois mêmes notes.",
          "Ajouter 1 fait passer à la touche suivante du piano, touches noires comprises. De c3 à eb3, il y a 3 touches : 48 + 3 = 51."
        ],
        "takeaway": "Lettres ou numéros : deux noms pour les mêmes touches.",
        "subs": { "editor": "note(\"48 51 55\")", "n1": "48", "n2": "51", "n3": "55", "rule": "numéro + 1 = la touche suivante, touches noires comprises" },
        "metrics": [
          { "label": "c3", "value": "48" },
          { "label": "eb3", "value": "48 + 3 = 51" },
          { "label": "g3", "value": "48 + 7 = 55" }
        ],
        "flows": [ "48 51 55" ]
      },
      {
        "title": "+12, c'est une octave : la fréquence double",
        "text": [
          "Ajoutez 12 et vous tombez sur la même lettre, une octave plus haut. La note a3 a le numéro 57, a4 le 69, a5 le 81.",
          "Chaque note est une vibration qui a une <b>fréquence</b>, comptée en Hz (fois par seconde). Une octave plus haut la double : 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": { "rule": "+12 = une octave plus haut = le double de la fréquence" },
        "metrics": [
          { "label": "a3", "value": "220 Hz" },
          { "label": "a4", "value": "440 Hz" },
          { "label": "a5", "value": "880 Hz" }
        ]
      },
      {
        "title": "Pas d'octave écrite, c'est l'octave 3",
        "text": [
          "Mara devient paresseuse et tape <code>note(\"c eb g\")</code>, sans octaves. Ça sonne comme avant.",
          "Une lettre seule reçoit l'<b>octave par défaut</b>, la 3. Donc <code>c</code> est c3, numéro 48. Elle n'écrit l'octave que quand elle en veut une autre."
        ],
        "subs": { "editor": "note(\"c eb g\")", "n1": "c = c3", "n2": "eb = eb3", "n3": "g = g3", "rule": "pas d'octave écrite = octave 3" },
        "flows": [ "c eb g" ]
      },
      {
        "title": "La ligne de basse de Mara",
        "text": [
          "Une basse vit dans le grave, donc Mara écrit <code>note(\"c2 c3 eb2 g2\")</code>. Quatre notes de 0,5 s.",
          "Les deux premières sont la même lettre à une octave d'écart : c2 vaut 36 et c3 vaut 48, un saut de 12. Ce <b>saut d'octave</b> donne son rebond à la ligne."
        ],
        "takeaway": "Lettre + octave, ou un numéro. +1 est la touche suivante, +12 une octave plus haut.",
        "subs": { "editor": "note(\"c2 c3 eb2 g2\")", "out": "une ligne de basse grave", "rule": "c2 = 36, c3 = 48 : même lettre, 12 touches d'écart" },
        "metrics": [
          { "label": "Notes par cycle", "value": "4" },
          { "label": "Chaque note", "value": "0,5 s" }
        ],
        "flows": [ "c2 c3 eb2 g2", "basse" ]
      }
    ],
    "quiz": [
      {
        "q": "Un ami envoie à Mara la ligne note(\"60 64 67\"). Quelles lettres jouent les trois mêmes notes ?",
        "options": [ "c4 e4 g4", "c3 e3 g3", "c5 e5 g5", "c4 eb4 g4" ],
        "why": "c3 vaut 48 et +12 fait monter d'une octave, donc 60 est c4. Ensuite 64 est 4 touches au-dessus de c4 (e4) et 67 est 7 touches au-dessus (g4)."
      },
      {
        "q": "La note a3 vibre à 220 Hz. Quelle est la fréquence de a2, une octave plus bas ?",
        "options": [ "110 Hz", "208 Hz", "219 Hz", "440 Hz" ],
        "why": "Une octave plus haut double la fréquence, donc une octave plus bas la divise par deux : 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ étire une note, ! la répète",
    "summary": "Mara veut un long c avant un court e bémol. Trois caractères qui se ressemblent, @, ! et *, lui donnent trois rythmes différents avec les deux mêmes notes.",
    "nodes": {
      "p0": { "label": "\"c eb\"", "sub": "parts égales", "tag": "pattern" },
      "z1": { "label": "c", "sub": "1 s" },
      "z2": { "label": "eb", "sub": "1 s" },
      "pa": { "label": "\"c@3 eb\"", "sub": "@ étire", "tag": "pattern" },
      "a1": { "label": "c", "sub": "1,5 s" },
      "a2": { "label": "eb", "sub": "0,5 s" },
      "pb": { "label": "\"c!3 eb\"", "sub": "! répète", "tag": "pattern" },
      "b1": { "label": "c", "sub": "0,5 s" },
      "b2": { "label": "c", "sub": "0,5 s" },
      "b3": { "label": "c", "sub": "0,5 s" },
      "b4": { "label": "eb", "sub": "0,5 s" },
      "pc": { "label": "\"c*3 eb\"", "sub": "* accélère", "tag": "pattern" },
      "c1": { "label": "c", "sub": "0,33 s" },
      "c2": { "label": "c", "sub": "0,33 s" },
      "c3": { "label": "c", "sub": "0,33 s" },
      "c4": { "label": "eb", "sub": "1 s" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Deux notes, une seconde chacune",
        "text": [
          "Mara essaie un motif de deux notes : <code>note(\"c eb\")</code>. Des notes à la suite reçoivent une <b>part égale</b> du cycle de 2 s, donc c dure 1 s et eb dure 1 s.",
          "Elle veut autre chose : un long c, puis un court eb tout à la fin."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "c", "value": "1 s" },
          { "label": "eb", "value": "1 s" }
        ],
        "flows": [ "c eb" ]
      },
      {
        "title": "@ étire : une seule note longue",
        "text": [
          "<code>c@3</code> donne à c un <b>poids</b> de 3 : il prend 3 fois plus de place qu'une note simple. Le cycle a maintenant 3 + 1 = 4 parts de 0,5 s.",
          "c en reçoit 3 et sonne une fois, pendant 1,5 s. eb reçoit les 0,5 s restantes."
        ],
        "takeaway": "@ allonge une note. Elle n'est toujours frappée qu'une fois.",
        "metrics": [
          { "label": "Parts", "value": "3 + 1 = 4" },
          { "label": "c", "value": "3 × 0,5 = 1,5 s" },
          { "label": "eb", "value": "0,5 s" }
        ],
        "flows": [ "c@3" ]
      },
      {
        "title": "! répète : la même note encore",
        "text": [
          "Changez un caractère : <code>c!3</code>. Le <b>!</b> écrit la note 3 fois, donc <code>\"c!3 eb\"</code> revient à <code>\"c c c eb\"</code>.",
          "Le cycle a les 4 mêmes parts de 0,5 s, mais c est maintenant frappé trois fois au lieu d'être tenu."
        ],
        "metrics": [
          { "label": "Notes entendues", "value": "4" },
          { "label": "Chacune", "value": "0,5 s" }
        ],
        "flows": [ "c c c" ]
      },
      {
        "title": "* accélère dans la case",
        "text": [
          "Vous connaissez déjà <code>*</code>. Dans <code>\"c*3 eb\"</code>, il n'y a que deux cases de 1 s, et c joue 3 fois <b>dans sa propre case</b> : 1 / 3 = 0,33 s chacun.",
          "Les trois c sont donc rapides, et eb garde une seconde entière."
        ],
        "metrics": [
          { "label": "Cases", "value": "2 × 1 s" },
          { "label": "Chaque c", "value": "0,33 s" },
          { "label": "eb", "value": "1 s" }
        ],
        "flows": [ "c*3" ]
      },
      {
        "title": "Un caractère, trois rythmes",
        "text": [
          "Lisez les trois rangées de haut en bas. Les notes sont les mêmes, c et eb, et un seul caractère a changé.",
          "<code>@</code> et <code>!</code> prennent de la place aux voisins. <code>*</code> ne le fait jamais : il remplit juste sa propre case plus vite. Mara garde le <b>long c</b> de la rangée du haut."
        ],
        "takeaway": "@ étire une note. ! la répète dans de nouvelles cases. * la répète dans sa case.",
        "metrics": [
          { "label": "c@3", "value": "1 long c" },
          { "label": "c!3", "value": "3 c de 0,5 s" },
          { "label": "c*3", "value": "3 c de 0,33 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara écrit note(\"g@2 c eb\"). Combien de temps sonne g dans un cycle de 2 s ?",
        "options": [ "1 s", "0,67 s", "0,5 s", "2 s" ],
        "why": "Les poids font 2 + 1 + 1 = 4 parts de 0,5 s. g a un poids de 2, donc il dure 2 × 0,5 = 1 s."
      },
      {
        "q": "Que joue s(\"hh!4 sd\") dans un cycle de 2 s ?",
        "options": [
          "Cinq coups de 0,4 s chacun : quatre hi-hats, puis une snare",
          "Quatre hi-hats rapides dans la première seconde, puis une snare de 1 s",
          "Un hi-hat de 1,6 s, puis une snare de 0,4 s"
        ],
        "why": "! répète le son dans de nouvelles cases : hh hh hh hh sd fait cinq cases égales, et 2 s / 5 = 0,4 s. Quatre hi-hats rapides dans la moitié du cycle, ce serait hh*4."
      }
    ]
  }
});
