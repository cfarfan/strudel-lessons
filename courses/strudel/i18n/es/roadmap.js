// Español: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Conoce el REPL",
      "phase": "Primeros sonidos",
      "intro": [
        "Strudel es un instrumento musical que se toca escribiendo. Funciona en una pestaña del navegador, en strudel.cc: escribe una línea, pulsa Ctrl+Enter y óyela en loop; cambia la línea, pulsa otra vez, y la música cambia sin parar.",
        "• Ctrl+Enter toca o actualiza. Ctrl+. para.",
        "• El ejemplo de todo el curso: Mara arma un tema, línea a línea, para un set en vivo de 20 minutos."
      ]
    },
    "step-1": {
      "title": "Ciclos: el reloj",
      "phase": "Primeros sonidos",
      "intro": [
        "Strudel no cuenta pulsos, cuenta ciclos. Todo lo que hay entre las comillas se aprieta en un ciclo, así que más sonidos son sonidos más rápidos, nunca un loop más largo.",
        "• Por defecto un ciclo dura 2 segundos: un compás de 4/4 a 120 BPM.",
        "• `setcpm` fija el tempo en ciclos por minuto."
      ]
    },
    "step-2": {
      "title": "Corchetes: tiempo dentro del tiempo",
      "phase": "Primeros sonidos",
      "intro": [
        "Tres tipos de corchetes y dos operadores dan forma al tiempo dentro de un ciclo: los corchetes comparten una casilla, `*` y `/` aceleran y frenan, y los corchetes angulares se turnan, un elemento por ciclo."
      ]
    },
    "step-3": {
      "title": "Capas y ritmos",
      "phase": "Primeros sonidos",
      "intro": [
        "Un ritmo son varias filas sonando a la vez. Una coma apila filas dentro de un mismo texto, `$:` empieza un patrón aparte que puedes silenciar por separado, y los paréntesis reparten los golpes de forma pareja con el algoritmo euclidiano.",
        "• `bd(3,8)` significa 3 golpes repartidos en 8 pasos."
      ]
    },
    "step-4": {
      "title": "Samples",
      "phase": "Primeros sonidos",
      "intro": [
        "Un sample es un archivo de audio corto. Un nombre de sonido apunta a una carpeta de ellos: elige uno por número, cambia toda la caja de ritmos con `bank`, carga los tuyos desde una URL y corta una grabación larga en trozos tocables."
      ]
    },
    "step-5": {
      "title": "Notas",
      "phase": "Melodía",
      "intro": [
        "Los sonidos con altura reciben una `note`: una letra con una octava, o un número donde 60 es el do central y cada paso es una tecla del piano. `@` alarga una nota y `!` la repite."
      ]
    },
    "step-6": {
      "title": "Escalas y acordes",
      "phase": "Melodía",
      "intro": [
        "Una escala es un conjunto de notas que suenan bien juntas. Escribe las melodías como posiciones en la escala y ningún número puede fallar; nombra un acorde y deja que Strudel elija qué notas tocar."
      ]
    },
    "step-7": {
      "title": "Synths",
      "phase": "Melodía",
      "intro": [
        "Un synth (sintetizador) crea sonido a partir de una onda que se repite, en vez de una grabación. La forma de la onda fija lo brillante que es, y una envolvente da forma al volumen de cada nota de principio a fin."
      ]
    },
    "step-8": {
      "title": "Efectos",
      "phase": "Dale forma al sonido",
      "intro": [
        "Los efectos cambian un sonido después de crearlo: un filtro quita agudos, el delay lo repite, el reverb lo mete en una sala. Su orden lo fija Strudel, no el orden en que los escribes.",
        "• El delay y el reverb los comparten todos los patrones del mismo orbit."
      ]
    },
    "step-9": {
      "title": "Señales",
      "phase": "Dale forma al sonido",
      "intro": [
        "Una señal es un valor que se mueve con suavidad en el tiempo, como una mano que gira despacio una perilla. Usa una donde vaya un número: una sine en el volumen, una rampa en el filtro."
      ]
    },
    "step-10": {
      "title": "Trucos de tiempo",
      "phase": "Transforma patrones",
      "intro": [
        "Las funciones de patrón toman un patrón y devuelven uno cambiado: más rápido, al revés o con una copia desplazada encima. Una línea corta convierte un loop simple en algo que no deja de moverse."
      ]
    },
    "step-11": {
      "title": "Azar y condiciones",
      "phase": "Transforma patrones",
      "intro": [
        "Un loop que nunca cambia aburre en un minuto. Quita golpes al azar, cambia cada cuarto ciclo, o conserva las notas e imponles un ritmo nuevo.",
        "• El azar en Strudel depende solo del tiempo, así que el mismo ciclo siempre suena igual."
      ]
    },
    "step-12": {
      "title": "Bajo el capó",
      "phase": "Tócalo en vivo",
      "intro": [
        "Un patrón no es una lista de notas. Es una función: pregúntale por un tramo de tiempo y responde con los eventos que hay dentro. Esa única idea explica por qué puedes cambiar el código mientras suena la música."
      ]
    },
    "step-13": {
      "title": "Tocar en vivo",
      "phase": "Tócalo en vivo",
      "intro": [
        "Un set en vivo son unos pocos patrones que metes, cambias y quitas mientras la gente escucha. Ve lo que suena, haz cada cambio pequeño y ten siempre claro cómo volver al silencio."
      ]
    }
  }
});
