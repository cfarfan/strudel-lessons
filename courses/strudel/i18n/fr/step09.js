// Français: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Un signal est un bouton qui tourne tout seul",
    "summary": "Les huit hi-hats de Mara frappent tous au même volume. Un seul mot, saw, tourne le bouton de volume pour elle : chaque coup lit le bouton au moment où il commence.",
    "nodes": {
      "pat": { "label": "Hi-hats", "sub": "s(\"hh*8\").gain(.5)", "tag": "pattern" },
      "sig": { "label": "Signal", "sub": "saw : 0 → 1 toutes les 2 s", "tag": "signal" },
      "out": { "label": "Enceintes", "sub": "8 coups égaux", "tag": "audio" },
      "h0": { "label": "hh", "sub": "gain 0,5", "tag": "0 s" },
      "h1": { "label": "hh", "sub": "gain 0,5", "tag": "0,25 s" },
      "h2": { "label": "hh", "sub": "gain 0,5", "tag": "0,5 s" },
      "h3": { "label": "hh", "sub": "gain 0,5", "tag": "0,75 s" },
      "h4": { "label": "hh", "sub": "gain 0,5", "tag": "1 s" },
      "h5": { "label": "hh", "sub": "gain 0,5", "tag": "1,25 s" },
      "h6": { "label": "hh", "sub": "gain 0,5", "tag": "1,5 s" },
      "h7": { "label": "hh", "sub": "gain 0,5", "tag": "1,75 s" }
    },
    "edges": {},
    "groups": { "cyc": "un cycle = 2 s · chaque coup avec son heure de début" },
    "steps": [
      {
        "title": "Huit coups, tous pareils",
        "text": [
          "Les hi-hats de Mara jouent 8 fois par cycle, un toutes les 0,25 s. Avec <code>.gain(.5)</code>, chaque coup a le même volume. Ça sonne comme une machine.",
          "Elle veut qu'ils montent du faible au fort. Taper 8 nombres marcherait, mais il y a plus court : une <b>valeur qui bouge</b>."
        ],
        "metrics": [
          { "label": "Coups par cycle", "value": "8" },
          { "label": "Gain", "value": "0,5 à chaque fois" }
        ],
        "flows": [ "hh" ]
      },
      {
        "title": "saw : une rampe de 0 à 1",
        "text": [
          "Strudel a des valeurs qui bougent toutes prêtes, appelées <b>signaux</b>. L'un d'eux est <code>saw</code> : il monte régulièrement de 0 à 1 pendant un cycle, retombe à 0, et remonte.",
          "Imaginez un bouton de volume tourné par une main invisible, à vitesse constante, toutes les 2 s. Il n'a pas de guillemets : c'est un nom, pas de la mini-notation."
        ],
        "metrics": [
          { "label": "À 0 s", "value": "0" },
          { "label": "À 1 s", "value": "0,5" },
          { "label": "Juste avant 2 s", "value": "presque 1" }
        ]
      },
      {
        "title": "Chaque coup lit le bouton quand il commence",
        "text": [
          "Mara écrit <code>.gain(saw)</code>. Un signal ne produit ni son ni coup par lui-même. Chaque hi-hat le <b>lit</b> une fois, au moment où le coup commence.",
          "Le premier coup commence à 0 s et lit 0. Le cinquième commence à 1 s, à mi-hauteur de la rampe : 0,5. Le dernier commence à 1,75 s : 0,875."
        ],
        "takeaway": "Un signal n'a pas d'événements. Chaque événement le lit à son propre début.",
        "subs": { "pat": "s(\"hh*8\").gain(saw)", "h0": "0", "h1": "0,125", "h2": "0,25", "h3": "0,375", "h4": "0,5", "h5": "0,625", "h6": "0,75", "h7": "0,875" },
        "metrics": [
          { "label": "Coup 1", "value": "0" },
          { "label": "Coup 5", "value": "0,5" },
          { "label": "Coup 8", "value": "0,875" }
        ]
      },
      {
        "title": "Du faible au fort, à chaque cycle",
        "text": [
          "Les hi-hats enflent maintenant : chaque coup est plus fort de 0,125 que le précédent, et après 2 s la rampe recommence. Le premier coup, au gain 0, est muet.",
          "Aucun coup n'atteint 1, car aucun coup ne commence tout au bout de la rampe. Cette montée est un <b>crescendo</b>, écrit en un seul mot."
        ],
        "subs": { "out": "du faible au fort" },
        "metrics": [
          { "label": "Écart entre les coups", "value": "1 / 8 = 0,125" },
          { "label": "Coup le plus fort", "value": "0,875" }
        ],
        "flows": [ "faible", "fort" ]
      },
      {
        "title": "D'autres signaux, d'autres mouvements",
        "text": [
          "Changez un mot et le bouton bouge autrement. <code>sine</code> monte et descend en douceur : ses 8 lectures commencent à 0,5, culminent à 1 au troisième coup et touchent 0 au septième.",
          "<code>tri</code> monte et descend en lignes droites, <code>square</code> saute entre 0 et 1, et <code>perlin</code> se promène au hasard, en douceur. Chacun est une <b>forme</b> de mouvement différente."
        ],
        "takeaway": "Partout où va un nombre, un signal peut aller : le nombre bouge alors dans le temps.",
        "subs": { "pat": "s(\"hh*8\").gain(sine)", "sig": "sine : monte, descend, monte", "out": "une vague douce", "h0": "0,5", "h1": "0,85", "h2": "1", "h3": "0,85", "h4": "0,5", "h5": "0,15", "h6": "0", "h7": "0,15" },
        "metrics": [
          { "label": "sine au coup 1", "value": "0,5" },
          { "label": "au coup 3", "value": "1" },
          { "label": "au coup 7", "value": "0" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quels gains reçoivent les quatre coups de s(\"hh*4\").gain(saw) ?",
        "options": [ "0 ; 0,25 ; 0,5 ; 0,75", "0,25 ; 0,5 ; 0,75 ; 1", "0 ; 0,33 ; 0,67 ; 1", "0,5 ; 0,5 ; 0,5 ; 0,5" ],
        "why": "Chaque coup lit la rampe à son propre début : à 0, 1/4, 2/4 et 3/4 du cycle. Aucun coup ne commence à la fin, donc aucun ne lit 1."
      },
      {
        "q": "sine vaut 0,5 au début du cycle, 1 au quart, 0,5 à la moitié et 0 aux trois quarts. Dans s(\"hh*4\").gain(sine), quel coup est muet ?",
        "options": [ "Le quatrième", "Le premier", "Le troisième", "Aucun" ],
        "why": "Les quatre coups commencent à 0, 1/4, 1/2 et 3/4 du cycle et lisent 0,5, 1, 0,5 et 0. Un gain de 0, c'est le silence, donc le quatrième coup ne s'entend pas."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range règle l'étendue, slow règle la durée",
    "summary": "Mara met un sine sur le filtre de sa basse et n'entend rien. Deux petites fonctions dirigent le signal : range lui donne des nombres utiles, slow étire un balayage sur 8 secondes.",
    "nodes": {
      "sig": { "label": "sine", "sub": "de 0 à 1 en 2 s", "tag": "signal" },
      "range": { "label": ".range(400, 2000)", "sub": "0 → 400, 1 → 2000", "tag": "fonction" },
      "slow": { "label": ".slow(4)", "sub": "4× plus lent", "tag": "fonction" },
      "lpf": { "label": "Filtre de la basse", "sub": "cutoff : de 0 à 1 Hz", "tag": "effet" },
      "out": { "label": "Enceintes", "sub": "silence", "tag": "audio" },
      "q0": { "label": "début", "sub": "0 s · 1200 Hz" },
      "q1": { "label": "1/4", "sub": "0,5 s · 2000 Hz" },
      "q2": { "label": "1/2", "sub": "1 s · 1200 Hz" },
      "q3": { "label": "3/4", "sub": "1,5 s · 400 Hz" }
    },
    "edges": {},
    "groups": { "sweep": "un balayage du sine, lu à quatre moments" },
    "steps": [
      {
        "title": "Le piège : un sine directement dans le filtre",
        "text": [
          "Mara veut que le filtre de sa basse s'ouvre et se ferme tout seul, donc elle écrit <code>.lpf(sine)</code>. La basse se tait.",
          "Un signal bouge entre 0 et 1. Comme cutoff, cela veut dire de 0 à 1 Hz, et presque rien n'est aussi grave. Le bouton tourne, mais dans la mauvaise <b>étendue</b> de nombres."
        ],
        "metrics": [
          { "label": "Signal", "value": "de 0 à 1" },
          { "label": "Cutoff", "value": "de 0 à 1 Hz" },
          { "label": "Entendu", "value": "rien" }
        ],
        "flows": [ "0 … 1", "rien" ]
      },
      {
        "title": "range : jusqu'où va le bouton",
        "text": [
          "<code>.range(400, 2000)</code> <b>change l'échelle</b> du signal : 0 devient 400 et 1 devient 2000. Le milieu, 0,5, tombe à mi-chemin : 400 + 0,5 × 1600 = 1200.",
          "Le cutoff bouge maintenant entre 400 Hz (sombre) et 2000 Hz (brillant), et la basse est de retour."
        ],
        "takeaway": "range(bas, haut) transforme 0–1 en nombres dont l'effet a besoin.",
        "subs": { "lpf": "de 400 à 2000 Hz", "out": "sombre ↔ brillant" },
        "metrics": [
          { "label": "0", "value": "400 Hz" },
          { "label": "0,5", "value": "1200 Hz" },
          { "label": "1", "value": "2000 Hz" }
        ],
        "flows": [ "0,5", "1200 Hz", "basse" ]
      },
      {
        "title": "Un balayage par cycle, c'est trop rapide",
        "text": [
          "Un sine fait un aller-retour complet par cycle. Chacune des 4 notes de basse le lit à son propre début : 1200, 2000, 1200, puis 400 Hz.",
          "Tout le <b>balayage</b>, brillant puis retour au sombre, est fini en 2 s. Ça sonne comme un tremblement nerveux, et Mara veut une montée lente."
        ],
        "metrics": [
          { "label": "Un balayage", "value": "1 cycle = 2 s" },
          { "label": "Notes par balayage", "value": "4" }
        ]
      },
      {
        "title": "slow : combien de temps dure un balayage",
        "text": [
          "<code>.slow(4)</code> <b>étire</b> le signal : un balayage prend maintenant 4 cycles, soit 8 s. C'est la même fonction qui ralentit n'importe quel pattern.",
          "Le sommet de 2000 Hz arrive à 2 s et le point le plus sombre à 6 s. Sur tout le balayage, 16 notes de basse lisent chacune le bouton, donc le filtre bouge en 16 petits pas."
        ],
        "subs": { "q0": "0 s · 1200 Hz", "q1": "2 s · 2000 Hz", "q2": "4 s · 1200 Hz", "q3": "6 s · 400 Hz" },
        "metrics": [
          { "label": "Un balayage", "value": "4 cycles = 8 s" },
          { "label": "Notes par balayage", "value": "4 × 4 = 16" }
        ],
        "flows": [ null, "lentement" ]
      },
      {
        "title": "Le filtre respire tout seul",
        "text": [
          "La basse s'ouvre et se referme maintenant toutes les 8 s, sans les mains. Sur un set de 20 minutes, cela ferait 150 balayages que Mara n'a jamais à jouer.",
          "N'importe quel signal se dirige de la même façon : choisissez une forme, réglez l'étendue avec <code>range</code>, réglez la durée avec <code>slow</code>. Ce mouvement sans les mains s'appelle la <b>modulation</b>."
        ],
        "takeaway": "signal.range(bas, haut).slow(cycles) : ce qui bouge, jusqu'où, pendant combien de temps.",
        "subs": { "out": "une basse qui respire" },
        "metrics": [
          { "label": "Étendue", "value": "400–2000 Hz" },
          { "label": "Durée", "value": "8 s" },
          { "label": "Balayages en 20 min", "value": "150" }
        ],
        "flows": [ "0 … 1", null, "sur 8 s", "basse" ]
      }
    ],
    "quiz": [
      {
        "q": "Mara écrit .gain(sine.range(.4, .8)) sur ses hi-hats. Quel est le gain à un moment où le sine vaut 0,5 ?",
        "options": [ "0,6", "0,5", "0,4", "1,2" ],
        "why": "range fait correspondre 0 au nombre bas et 1 au nombre haut. À mi-chemin entre 0,4 et 0,8, on a 0,4 + 0,5 × 0,4 = 0,6."
      },
      {
        "q": "Elle ajoute .pan(sine.slow(8)) pour que les hi-hats dérivent entre les enceintes. Un cycle dure 2 s. Combien de temps prend un aller-retour complet ?",
        "options": [ "16 s", "8 s", "4 s", "2 s" ],
        "why": "slow(8) étire une période du signal sur 8 cycles, et 8 × 2 s = 16 s. Pas besoin de range ici : pan attend déjà de 0 à 1."
      }
    ]
  }
});
