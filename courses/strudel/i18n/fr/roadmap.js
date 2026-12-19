// Français: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Découvrir le REPL",
      "phase": "Premiers sons",
      "intro": [
        "Strudel est un instrument de musique dont on joue en tapant. Il tourne dans un onglet de navigateur sur strudel.cc : écrivez une ligne, appuyez sur Ctrl+Enter, écoutez-la boucler ; changez la ligne, appuyez encore, et la musique change sans s'arrêter.",
        "• Ctrl+Enter joue ou met à jour. Ctrl+. arrête.",
        "• L'exemple suivi : Mara construit un morceau, ligne par ligne, pour un set live de 20 minutes."
      ]
    },
    "step-1": {
      "title": "Les cycles : l'horloge",
      "phase": "Premiers sons",
      "intro": [
        "Strudel ne compte pas les temps, il compte les cycles. Tout ce qu'il y a entre les guillemets est serré dans un cycle, donc plus de sons veut dire des sons plus rapides, jamais une boucle plus longue.",
        "• Par défaut, un cycle dure 2 secondes : une mesure à 4/4 à 120 BPM.",
        "• `setcpm` règle le tempo en cycles par minute."
      ]
    },
    "step-2": {
      "title": "Les crochets : du temps dans le temps",
      "phase": "Premiers sons",
      "intro": [
        "Trois sortes de crochets et deux opérateurs façonnent le temps à l'intérieur d'un cycle : les crochets se partagent une case, `*` et `/` accélèrent et ralentissent, et les chevrons jouent à tour de rôle, un élément par cycle."
      ]
    },
    "step-3": {
      "title": "Couches et rythmes",
      "phase": "Premiers sons",
      "intro": [
        "Un beat, c'est plusieurs rangées qui jouent en même temps. Une virgule empile des rangées dans une même chaîne, `$:` commence un pattern séparé que vous pouvez couper tout seul, et les parenthèses répartissent les coups régulièrement avec l'algorithme d'Euclide.",
        "• `bd(3,8)` veut dire 3 coups répartis sur 8 pas."
      ]
    },
    "step-4": {
      "title": "Samples",
      "phase": "Premiers sons",
      "intro": [
        "Un sample est un court fichier audio. Un nom de son désigne un dossier de samples : choisissez-en un par son numéro, changez toute la boîte à rythmes avec `bank`, chargez les vôtres depuis une URL, et coupez un long enregistrement en bouts jouables."
      ]
    },
    "step-5": {
      "title": "Notes",
      "phase": "Mélodie",
      "intro": [
        "Les sons qui ont une hauteur prennent une `note` : une lettre avec une octave, ou un numéro où 60 est le do du milieu et où chaque pas est une touche de piano. `@` allonge une note et `!` la répète."
      ]
    },
    "step-6": {
      "title": "Gammes et accords",
      "phase": "Mélodie",
      "intro": [
        "Une gamme est un ensemble de notes qui sonnent bien ensemble. Écrivez vos mélodies comme des positions dans la gamme et aucun numéro ne peut être faux ; nommez un accord et laissez Strudel choisir quelles notes jouer."
      ]
    },
    "step-7": {
      "title": "Synthés",
      "phase": "Mélodie",
      "intro": [
        "Un synthé fabrique le son à partir d'une onde qui se répète, au lieu d'un enregistrement. La forme de l'onde fixe sa brillance, et une enveloppe sculpte le volume de chaque note du début à la fin."
      ]
    },
    "step-8": {
      "title": "Effets",
      "phase": "Façonner le son",
      "intro": [
        "Les effets changent un son après sa fabrication : un filtre enlève les aigus, le delay le répète, la reverb le met dans une pièce. Leur ordre est fixé par Strudel, pas par l'ordre dans lequel vous les écrivez.",
        "• Le delay et la reverb sont partagés par tous les patterns du même orbit."
      ]
    },
    "step-9": {
      "title": "Signaux",
      "phase": "Façonner le son",
      "intro": [
        "Un signal est une valeur qui bouge en douceur dans le temps, comme une main qui tourne lentement un bouton. Utilisez-en un partout où va un nombre : un sine sur le volume, une rampe sur le filtre."
      ]
    },
    "step-10": {
      "title": "Jouer avec le temps",
      "phase": "Transformer les patterns",
      "intro": [
        "Les fonctions de pattern prennent un pattern et en rendent un modifié : plus rapide, à l'envers, ou avec une copie décalée par-dessus. Une ligne courte transforme une boucle simple en quelque chose qui bouge sans cesse."
      ]
    },
    "step-11": {
      "title": "Hasard et conditions",
      "phase": "Transformer les patterns",
      "intro": [
        "Une boucle qui ne change jamais ennuie en une minute. Sautez des coups au hasard, changez un cycle sur quatre, ou gardez les notes et imposez-leur un nouveau rythme.",
        "• Le hasard dans Strudel ne dépend que du temps, donc le même cycle sonne toujours pareil."
      ]
    },
    "step-12": {
      "title": "Sous le capot",
      "phase": "Jouer en live",
      "intro": [
        "Un pattern n'est pas une liste de notes. C'est une fonction : interrogez-le sur un intervalle de temps et il répond avec les événements qui s'y trouvent. Cette seule idée explique pourquoi vous pouvez changer le code pendant que la musique joue."
      ]
    },
    "step-13": {
      "title": "Jouer en live",
      "phase": "Jouer en live",
      "intro": [
        "Un set live, c'est quelques patterns que vous faites entrer, changez et retirez pendant que les gens écoutent. Voyez ce qui joue, gardez chaque changement petit, et sachez toujours comment revenir au silence."
      ]
    }
  }
});
