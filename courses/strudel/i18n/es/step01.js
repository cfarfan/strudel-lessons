// Español: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "the-cycle-is-the-clock": {
      "title": "Más sonidos es más rápido, no más largo",
      "summary": "Mara añade cuatro sonidos a su línea de batería y espera un loop más largo. El loop sigue durando 2 segundos: los sonidos se acortan.",
      "nodes": {
        "clock": {
          "label": "Reloj de ciclos",
          "sub": "marca cada 2 s"
        },
        "pat": {
          "label": "Patrón",
          "sub": "\"bd hh sd hh\""
        },
        "out": {
          "label": "Altavoces",
          "sub": "en voz alta",
          "tag": "audio"
        },
        "a1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "a2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "a3": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "a4": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "b1": {
          "label": "bd",
          "sub": "0,25 s"
        },
        "b2": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "b3": {
          "label": "sd",
          "sub": "0,25 s"
        },
        "b4": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "b5": {
          "label": "bd",
          "sub": "0,25 s"
        },
        "b6": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "b7": {
          "label": "sd",
          "sub": "0,25 s"
        },
        "r7": {
          "label": "~",
          "sub": "silencio"
        },
        "b8": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "rule": {
          "label": "Duración de casilla = 2 s ÷ número de elementos",
          "sub": "4 elementos: 0,5 s · 8 elementos: 0,25 s · 16 elementos: 0,125 s"
        }
      },
      "edges": {
        "c-p": "cada ciclo"
      },
      "groups": {
        "cyc": "un ciclo = 2 s"
      },
      "steps": [
        {
          "title": "Cuatro sonidos comparten 2 segundos",
          "text": [
            "La línea de batería de Mara es <code>s(\"bd hh sd hh\")</code>. Strudel toca todo lo que hay entre las comillas una vez por <b>ciclo</b>, y un ciclo dura 2 segundos.",
            "Cuatro sonidos se reparten esos 2 s a partes iguales, así que a cada uno le toca una casilla de 0,5 s."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Sonidos",
              "value": "4"
            },
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "bd",
            "hh",
            "sd",
            null
          ]
        },
        {
          "title": "Mara quiere un loop más largo",
          "text": [
            "Escribe cuatro sonidos más entre las comillas. En casi cualquier programa de música eso añadiría un segundo compás, así que espera un loop de 4 segundos.",
            "Esta es la <b>trampa del loop más largo</b>. Strudel no funciona así."
          ],
          "subs": {
            "pat": "\"bd hh sd hh bd hh sd hh\""
          },
          "metrics": [
            {
              "label": "Sonidos",
              "value": "8"
            },
            {
              "label": "Mara espera",
              "value": "loop de 4 s"
            }
          ],
          "callout": "Ahora hay 8 sonidos. ¿Un loop de 4 s?"
        },
        {
          "title": "El ciclo sigue en 2 s, las casillas se encogen",
          "text": [
            "El reloj no cambió, así que el ciclo sigue durando 2 segundos. Los 8 sonidos se <b>aprietan</b> dentro, y cada casilla se encoge de 0,5 s a 0,25 s.",
            "El loop dura exactamente lo mismo que antes. Solo suena el doble de rápido."
          ],
          "takeaway": "El ciclo es fijo. Lo que escribas se divide para caber dentro.",
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Sonidos",
              "value": "8"
            },
            {
              "label": "Cada casilla",
              "value": "0,25 s"
            }
          ],
          "flows": [
            "bd",
            "hh",
            "sd",
            null,
            null,
            null,
            null,
            null
          ]
        },
        {
          "title": "Un silencio conserva su casilla",
          "text": [
            "Mara cambia el séptimo sonido por <code>~</code>. Ese signo es un <b>silencio</b>: una casilla sin sonido. Aun así ocupa sus 0,25 s.",
            "Los otros siete sonidos se quedan justo donde estaban. Nada se adelanta para llenar el hueco."
          ],
          "subs": {
            "pat": "\"bd hh sd hh bd hh ~ hh\""
          },
          "metrics": [
            {
              "label": "Casillas",
              "value": "8"
            },
            {
              "label": "Sonidos",
              "value": "7"
            },
            {
              "label": "En silencio",
              "value": "0,25 s"
            }
          ],
          "flows": [
            "bd",
            "hh",
            "sd",
            null,
            null,
            null,
            null
          ]
        },
        {
          "title": "Cuenta los elementos, divide el ciclo",
          "text": [
            "La regla es una división. La <b>duración de la casilla</b> es el ciclo, 2 s, dividido entre el número de elementos entre las comillas: a 4 elementos les tocan 0,5 s a cada uno, a 8 les tocan 0,25 s, a 16 les tocan 0,125 s.",
            "Para hacer un loop más largo que un ciclo hacen falta otros signos. Llegan en el siguiente paso del curso."
          ],
          "takeaway": "Más elementos entre las comillas son sonidos más rápidos. El loop sigue durando un ciclo.",
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Casillas",
              "value": "8"
            },
            {
              "label": "Cada casilla",
              "value": "0,25 s"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara toca s(\"bd sd hh\") al tempo por defecto (un ciclo = 2 s). ¿Cuánto dura la casilla de cada sonido y cuánto dura el loop?",
          "options": [
            "Unos 0,67 s cada una, y el loop dura 2 s",
            "0,5 s cada una, y el loop dura 1,5 s",
            "0,5 s cada una, seguidas de 0,5 s de silencio",
            "2 s cada una, y el loop dura 6 s"
          ],
          "why": "El ciclo sigue durando 2 s y se divide entre el número de elementos: 2 s ÷ 3 ≈ 0,67 s por casilla."
        },
        {
          "q": "Cambia s(\"bd sd\") por s(\"bd ~ sd ~\"). ¿Cuándo empieza ahora la caja (sd)?",
          "options": [
            "1 s después del inicio del ciclo, el mismo momento que antes",
            "0,5 s después del inicio, porque hay más elementos",
            "1,5 s después del inicio, porque los silencios la retrasan",
            "Ya no suena, porque un silencio apaga el sonido de al lado"
          ],
          "why": "Con 2 elementos, sd empieza en la segunda casilla de 1 s. Con 4 elementos, empieza en la tercera casilla de 0,5 s. En ambos casos es al cabo de 1 s: los silencios solo ocupan sus propias casillas."
        }
      ]
    },
    "tempo-with-setcpm": {
      "title": "El tempo son ciclos por minuto",
      "summary": "Mara quiere su set a 140 BPM. Una línea, setcpm(140/4), acorta cada ciclo, y el texto de su patrón se queda como estaba.",
      "nodes": {
        "mara": {
          "label": "Mara",
          "sub": "quiere 140 BPM"
        },
        "clock": {
          "label": "Reloj de ciclos",
          "sub": "30 ciclos por minuto"
        },
        "pat": {
          "label": "Patrón",
          "sub": "\"bd hh sd hh\""
        },
        "a1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "a2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "a3": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "a4": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "b1": {
          "label": "bd",
          "sub": "0,43 s"
        },
        "b2": {
          "label": "hh",
          "sub": "0,43 s"
        },
        "b3": {
          "label": "sd",
          "sub": "0,43 s"
        },
        "b4": {
          "label": "hh",
          "sub": "0,43 s"
        },
        "bpm": {
          "label": "Pulsos por minuto",
          "sub": "30 ciclos × 4 pulsos = 120 BPM"
        }
      },
      "edges": {
        "m-c": "setcpm(140/4)",
        "c-p": "cada ciclo"
      },
      "groups": {
        "g30": "un ciclo = 2 s",
        "g35": "un ciclo ≈ 1,71 s"
      },
      "steps": [
        {
          "title": "Por defecto: 30 ciclos por minuto",
          "text": [
            "Strudel cuenta su tempo en <b>ciclos por minuto</b>, o cpm. Por defecto son 30.",
            "Un minuto tiene 60 segundos, así que cada ciclo dura 60 ÷ 30 = 2 s. A los cuatro sonidos de batería de Mara les tocan 0,5 s a cada uno."
          ],
          "metrics": [
            {
              "label": "Tempo",
              "value": "30 cpm"
            },
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Cada sonido",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "ciclo"
          ]
        },
        {
          "title": "En pulsos, eso son 120 BPM",
          "text": [
            "Los músicos suelen contar en <b>BPM</b>, pulsos por minuto. Mara oye sus cuatro sonidos como cuatro pulsos, así que un ciclo es un compás de cuatro pulsos.",
            "30 ciclos × 4 pulsos = 120 BPM."
          ],
          "metrics": [
            {
              "label": "Tempo",
              "value": "30 cpm"
            },
            {
              "label": "Pulsos por ciclo",
              "value": "4"
            },
            {
              "label": "BPM",
              "value": "120"
            }
          ]
        },
        {
          "title": "Mara quiere 140 BPM",
          "text": [
            "Su set debe ir a 140 BPM. Añade una línea arriba del todo: <code>setcpm(140/4)</code>. <b>setcpm</b> fija los ciclos por minuto.",
            "Deja que Strudel haga la división: 140 pulsos ÷ 4 pulsos por ciclo = 35 ciclos por minuto."
          ],
          "subs": {
            "clock": "35 ciclos por minuto"
          },
          "metrics": [
            {
              "label": "Tempo",
              "value": "35 cpm"
            },
            {
              "label": "Pulsos por ciclo",
              "value": "4"
            },
            {
              "label": "BPM",
              "value": "140"
            }
          ],
          "flows": [
            "35 cpm"
          ]
        },
        {
          "title": "Cada ciclo se encoge a 1,71 s",
          "text": [
            "Más ciclos por minuto significa una <b>duración del ciclo</b> más corta: 60 ÷ 35 ≈ 1,71 s, en vez de 2 s.",
            "Los cuatro sonidos siguen repartiéndose el ciclo a partes iguales, así que ahora a cada uno le tocan unos 0,43 s."
          ],
          "takeaway": "Duración del ciclo en segundos = 60 ÷ cpm.",
          "subs": {
            "bpm": "35 ciclos × 4 pulsos = 140 BPM"
          },
          "metrics": [
            {
              "label": "Tempo",
              "value": "35 cpm"
            },
            {
              "label": "Un ciclo",
              "value": "≈ 1,71 s"
            },
            {
              "label": "Cada sonido",
              "value": "≈ 0,43 s"
            }
          ],
          "flows": [
            "ciclo"
          ]
        },
        {
          "title": "El texto del patrón no cambió",
          "text": [
            "Mira la línea de batería: sigue siendo <code>s(\"bd hh sd hh\")</code>. Un patrón solo dice cómo dividir un ciclo. Cuánto dura el ciclo es cosa del reloj.",
            "El tempo es <b>global</b>: un solo reloj para todo lo que suena, así que todos los patrones del set se aceleran a la vez."
          ],
          "takeaway": "setcpm(BPM / 4) fija el tempo para música con 4 pulsos por ciclo. Los patrones se quedan como están escritos.",
          "metrics": [
            {
              "label": "Tempo",
              "value": "35 cpm"
            },
            {
              "label": "Texto del patrón",
              "value": "sin cambios"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Un amigo escribe setcpm(60) encima de s(\"bd sd\"). ¿Cuánto dura un ciclo y cuánto le toca a cada sonido?",
          "options": [
            "El ciclo dura 1 s, cada sonido 0,5 s",
            "El ciclo dura 2 s, cada sonido 1 s",
            "El ciclo dura 60 s, cada sonido 30 s",
            "El ciclo dura 1 s, cada sonido 1 s"
          ],
          "why": "Duración del ciclo = 60 ÷ cpm = 60 ÷ 60 = 1 s. Dos sonidos se lo reparten a partes iguales: 0,5 s cada uno."
        },
        {
          "q": "El próximo tema de Mara tiene 4 pulsos por ciclo y debe ir a 100 BPM. ¿Qué línea necesita?",
          "options": [
            "setcpm(100/4)",
            "setcpm(100)",
            "setcpm(100*4)",
            "setcpm(4)"
          ],
          "why": "setcpm cuenta ciclos, no pulsos. 100 pulsos ÷ 4 pulsos por ciclo = 25 ciclos por minuto. setcpm(100) iría cuatro veces demasiado rápido."
        }
      ]
    }
});
