// Français: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Plus de sons, c'est plus rapide, pas plus long",
    "summary": "Mara ajoute quatre sons à sa ligne de batterie et s'attend à une boucle plus longue. La boucle reste à 2 secondes : ce sont les sons qui raccourcissent.",
    "nodes": {
      "clock": { "label": "Horloge des cycles", "sub": "bat toutes les 2 s" },
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "out": { "label": "Enceintes", "sub": "à voix haute", "tag": "audio" },
      "a1": { "label": "bd", "sub": "0,5 s" },
      "a2": { "label": "hh", "sub": "0,5 s" },
      "a3": { "label": "sd", "sub": "0,5 s" },
      "a4": { "label": "hh", "sub": "0,5 s" },
      "b1": { "label": "bd", "sub": "0,25 s" },
      "b2": { "label": "hh", "sub": "0,25 s" },
      "b3": { "label": "sd", "sub": "0,25 s" },
      "b4": { "label": "hh", "sub": "0,25 s" },
      "b5": { "label": "bd", "sub": "0,25 s" },
      "b6": { "label": "hh", "sub": "0,25 s" },
      "b7": { "label": "sd", "sub": "0,25 s" },
      "r7": { "label": "~", "sub": "muet" },
      "b8": { "label": "hh", "sub": "0,25 s" },
      "rule": { "label": "Durée d'une case = 2 s ÷ nombre d'éléments", "sub": "4 éléments : 0,5 s · 8 éléments : 0,25 s · 16 éléments : 0,125 s" }
    },
    "edges": { "c-p": "chaque cycle" },
    "groups": { "cyc": "un cycle = 2 s" },
    "steps": [
      {
        "title": "Quatre sons se partagent 2 secondes",
        "text": [
          "La ligne de batterie de Mara est <code>s(\"bd hh sd hh\")</code>. Strudel joue tout ce qu'il y a entre les guillemets une fois par <b>cycle</b>, et un cycle dure 2 secondes.",
          "Quatre sons se partagent ces 2 s à parts égales, donc chacun reçoit une case de 0,5 s."
        ],
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Sons", "value": "4" },
          { "label": "Chaque case", "value": "0,5 s" }
        ],
        "flows": [ "bd", "hh", "sd", null ]
      },
      {
        "title": "Mara veut une boucle plus longue",
        "text": [
          "Elle tape quatre sons de plus entre les guillemets. Dans la plupart des logiciels de musique, cela ajouterait une deuxième mesure, donc elle s'attend à une boucle de 4 secondes.",
          "C'est le <b>piège de la boucle plus longue</b>. Strudel ne marche pas comme ça."
        ],
        "subs": { "pat": "\"bd hh sd hh bd hh sd hh\"" },
        "metrics": [
          { "label": "Sons", "value": "8" },
          { "label": "Mara attend", "value": "boucle de 4 s" }
        ],
        "callout": "8 sons maintenant. Une boucle de 4 s ?"
      },
      {
        "title": "Le cycle reste à 2 s, les cases rétrécissent",
        "text": [
          "L'horloge n'a pas changé, donc le cycle dure toujours 2 secondes. Les 8 sons y sont tous <b>serrés</b>, et chaque case passe de 0,5 s à 0,25 s.",
          "La boucle est exactement aussi longue qu'avant. Elle sonne juste deux fois plus vite."
        ],
        "takeaway": "Le cycle est fixe. Tout ce que vous tapez est divisé pour tenir dedans.",
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Sons", "value": "8" },
          { "label": "Chaque case", "value": "0,25 s" }
        ],
        "flows": [ "bd", "hh", "sd", null, null, null, null, null ]
      },
      {
        "title": "Un silence garde sa case",
        "text": [
          "Mara remplace le septième son par <code>~</code>. Ce signe est un <b>silence</b> : une case sans son. Il prend quand même ses 0,25 s.",
          "Les sept autres sons restent exactement où ils étaient. Rien n'avance pour combler le trou."
        ],
        "subs": { "pat": "\"bd hh sd hh bd hh ~ hh\"" },
        "metrics": [
          { "label": "Cases", "value": "8" },
          { "label": "Sons", "value": "7" },
          { "label": "Muet", "value": "0,25 s" }
        ],
        "flows": [ "bd", "hh", "sd", null, null, null, null ]
      },
      {
        "title": "Comptez les éléments, divisez le cycle",
        "text": [
          "La règle tient en une division. La <b>durée d'une case</b> est le cycle, 2 s, divisé par le nombre d'éléments entre les guillemets : 4 éléments reçoivent 0,5 s chacun, 8 reçoivent 0,25 s, 16 reçoivent 0,125 s.",
          "Pour une boucle plus longue qu'un cycle, il faut d'autres signes. Ils arrivent à l'étape suivante du cours."
        ],
        "takeaway": "Plus d'éléments entre les guillemets, c'est des sons plus rapides. La boucle dure toujours un cycle.",
        "metrics": [
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Cases", "value": "8" },
          { "label": "Chaque case", "value": "0,25 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara joue s(\"bd sd hh\") au tempo par défaut (un cycle = 2 s). Combien dure la case de chaque son, et combien dure la boucle ?",
        "options": [
          "Environ 0,67 s chacune, et la boucle dure 2 s",
          "0,5 s chacune, et la boucle dure 1,5 s",
          "0,5 s chacune, suivies de 0,5 s de silence",
          "2 s chacune, et la boucle dure 6 s"
        ],
        "why": "Le cycle reste à 2 s et se divise par le nombre d'éléments : 2 s ÷ 3 ≈ 0,67 s par case."
      },
      {
        "q": "Elle change s(\"bd sd\") en s(\"bd ~ sd ~\"). Quand la snare (sd) commence-t-elle maintenant ?",
        "options": [
          "1 s après le début du cycle, au même moment qu'avant",
          "0,5 s après le début, car il y a plus d'éléments",
          "1,5 s après le début, car les silences la repoussent",
          "Elle ne joue plus, car un silence coupe le son voisin"
        ],
        "why": "Avec 2 éléments, sd commence à la deuxième case de 1 s. Avec 4 éléments, elle commence à la troisième case de 0,5 s. Dans les deux cas, c'est à 1 s : les silences n'occupent que leurs propres cases."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Le tempo, c'est des cycles par minute",
    "summary": "Mara veut son set à 140 BPM. Une seule ligne, setcpm(140/4), raccourcit chaque cycle, et le texte de son pattern reste tel quel.",
    "nodes": {
      "mara": { "label": "Mara", "sub": "veut 140 BPM" },
      "clock": { "label": "Horloge des cycles", "sub": "30 cycles par minute" },
      "pat": { "label": "Pattern", "sub": "\"bd hh sd hh\"" },
      "a1": { "label": "bd", "sub": "0,5 s" },
      "a2": { "label": "hh", "sub": "0,5 s" },
      "a3": { "label": "sd", "sub": "0,5 s" },
      "a4": { "label": "hh", "sub": "0,5 s" },
      "b1": { "label": "bd", "sub": "0,43 s" },
      "b2": { "label": "hh", "sub": "0,43 s" },
      "b3": { "label": "sd", "sub": "0,43 s" },
      "b4": { "label": "hh", "sub": "0,43 s" },
      "bpm": { "label": "Temps par minute", "sub": "30 cycles × 4 temps = 120 BPM" }
    },
    "edges": { "m-c": "setcpm(140/4)", "c-p": "chaque cycle" },
    "groups": { "g30": "un cycle = 2 s", "g35": "un cycle ≈ 1,71 s" },
    "steps": [
      {
        "title": "Par défaut : 30 cycles par minute",
        "text": [
          "Strudel compte son tempo en <b>cycles par minute</b>, ou cpm. La valeur par défaut est 30.",
          "Une minute fait 60 secondes, donc chaque cycle dure 60 ÷ 30 = 2 s. Les quatre sons de batterie de Mara reçoivent 0,5 s chacun."
        ],
        "metrics": [
          { "label": "Tempo", "value": "30 cpm" },
          { "label": "Un cycle", "value": "2 s" },
          { "label": "Chaque son", "value": "0,5 s" }
        ],
        "flows": [ "cycle" ]
      },
      {
        "title": "En temps, cela fait 120 BPM",
        "text": [
          "Les musiciens comptent plutôt en <b>BPM</b>, les temps par minute (beats per minute). Mara entend ses quatre sons comme quatre temps, donc un cycle est une mesure de quatre temps.",
          "30 cycles × 4 temps = 120 BPM."
        ],
        "metrics": [
          { "label": "Tempo", "value": "30 cpm" },
          { "label": "Temps par cycle", "value": "4" },
          { "label": "BPM", "value": "120" }
        ]
      },
      {
        "title": "Mara veut 140 BPM",
        "text": [
          "Son set doit tourner à 140 BPM. Elle ajoute une ligne tout en haut : <code>setcpm(140/4)</code>. <b>setcpm</b> règle les cycles par minute.",
          "Elle laisse Strudel faire la division : 140 temps ÷ 4 temps par cycle = 35 cycles par minute."
        ],
        "subs": { "clock": "35 cycles par minute" },
        "metrics": [
          { "label": "Tempo", "value": "35 cpm" },
          { "label": "Temps par cycle", "value": "4" },
          { "label": "BPM", "value": "140" }
        ],
        "flows": [ "35 cpm" ]
      },
      {
        "title": "Chaque cycle descend à 1,71 s",
        "text": [
          "Plus de cycles par minute, c'est une <b>durée de cycle</b> plus courte : 60 ÷ 35 ≈ 1,71 s, au lieu de 2 s.",
          "Les quatre sons se partagent toujours le cycle à parts égales, donc chacun reçoit maintenant environ 0,43 s."
        ],
        "takeaway": "Durée du cycle en secondes = 60 ÷ cpm.",
        "subs": { "bpm": "35 cycles × 4 temps = 140 BPM" },
        "metrics": [
          { "label": "Tempo", "value": "35 cpm" },
          { "label": "Un cycle", "value": "≈ 1,71 s" },
          { "label": "Chaque son", "value": "≈ 0,43 s" }
        ],
        "flows": [ "cycle" ]
      },
      {
        "title": "Le texte du pattern n'a pas changé",
        "text": [
          "Regardez la ligne de batterie : toujours <code>s(\"bd hh sd hh\")</code>. Un pattern dit seulement comment diviser un cycle. La durée du cycle, c'est l'affaire de l'horloge.",
          "Le tempo est <b>global</b> : une seule horloge pour tout ce qui joue, donc tous les patterns du set accélèrent ensemble."
        ],
        "takeaway": "setcpm(BPM / 4) règle le tempo pour une musique à 4 temps par cycle. Les patterns restent tels qu'ils sont écrits.",
        "metrics": [
          { "label": "Tempo", "value": "35 cpm" },
          { "label": "Texte du pattern", "value": "inchangé" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un ami écrit setcpm(60) au-dessus de s(\"bd sd\"). Combien dure un cycle, et combien de temps reçoit chaque son ?",
        "options": [
          "Le cycle dure 1 s, chaque son 0,5 s",
          "Le cycle dure 2 s, chaque son 1 s",
          "Le cycle dure 60 s, chaque son 30 s",
          "Le cycle dure 1 s, chaque son 1 s"
        ],
        "why": "Durée du cycle = 60 ÷ cpm = 60 ÷ 60 = 1 s. Deux sons se le partagent à parts égales : 0,5 s chacun."
      },
      {
        "q": "Le prochain morceau de Mara a 4 temps par cycle et doit tourner à 100 BPM. De quelle ligne a-t-elle besoin ?",
        "options": [ "setcpm(100/4)", "setcpm(100)", "setcpm(100*4)", "setcpm(4)" ],
        "why": "setcpm compte des cycles, pas des temps. 100 temps ÷ 4 temps par cycle = 25 cycles par minute. setcpm(100) serait quatre fois trop rapide."
      }
    ]
  }
});
