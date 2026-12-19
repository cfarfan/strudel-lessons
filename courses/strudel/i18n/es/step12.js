// Español: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "a-pattern-answers-questions-about-time": {
      "title": "Un patrón responde preguntas sobre el tiempo",
      "summary": "Mara imagina su patrón como una cinta con un cabezal. Es otra cosa: una regla que puede decir qué pasa en cualquier tramo de tiempo, sin recordar dónde estaba.",
      "nodes": {
        "sched": {
          "label": "Planificador",
          "sub": "hace las preguntas"
        },
        "pat": {
          "label": "Patrón",
          "sub": "\"c3 [eb3 g3]\""
        },
        "h0": {
          "label": "c3",
          "sub": "0 → 1/2"
        },
        "h1": {
          "label": "eb3",
          "sub": "1/2 → 3/4"
        },
        "h2": {
          "label": "g3",
          "sub": "3/4 → 1"
        },
        "rule": {
          "label": "Sin cabezal, sin memoria",
          "sub": "la misma pregunta recibe siempre la misma respuesta"
        }
      },
      "edges": {
        "q": "un tramo de tiempo"
      },
      "groups": {
        "g1": "la respuesta"
      },
      "steps": [
        {
          "title": "No es una cinta",
          "text": [
            "Es natural imaginar el patrón de Mara como una cinta: una lista de notas con un cabezal que avanza por ella y recuerda dónde está.",
            "Strudel funciona distinto. Un patrón es una <b>función del tiempo</b>: le das un tramo de tiempo y te dice qué pasa en ese tramo. Alguien tiene que preguntar, y ese es el trabajo del planificador (scheduler)."
          ]
        },
        {
          "title": "Pregunta: ¿qué pasa del ciclo 0 al 1?",
          "text": [
            "Pregúntale al patrón por el primer ciclo. Responde con tres eventos. Strudel llama <b>hap</b> a un evento.",
            "c3 llena la primera mitad del ciclo. Los corchetes aprietan eb3 y g3 en la segunda mitad, un cuarto cada uno. En segundos: c3 dura 1 s, los otros dos 0,5 s cada uno."
          ],
          "labels": {
            "q": "¿ciclo 0 a 1?"
          },
          "metrics": [
            {
              "label": "Preguntado",
              "value": "ciclo 0 a 1"
            },
            {
              "label": "Haps en la respuesta",
              "value": "3"
            }
          ],
          "flows": [
            null,
            "3 haps"
          ]
        },
        {
          "title": "Un hap es un valor con un inicio y un final",
          "text": [
            "Cada hap lleva tres cosas: qué tocar, cuándo empieza y cuándo termina. El inicio y el final juntos son su <b>tramo de tiempo</b>, medido en ciclos.",
            "Nada en un hap dice \"tócame después del anterior\". Cada hap conoce su propio lugar en el tiempo."
          ],
          "metrics": [
            {
              "label": "c3",
              "value": "de 0 s a 1 s"
            },
            {
              "label": "eb3",
              "value": "de 1 s a 1,5 s"
            },
            {
              "label": "g3",
              "value": "de 1,5 s a 2 s"
            }
          ],
          "callout": "value: c3 · begin: 0 · end: 1/2"
        },
        {
          "title": "Una pregunta más pequeña recibe una respuesta más pequeña",
          "text": [
            "Pregunta solo por la segunda mitad del ciclo, de 1/2 a 1. La respuesta contiene eb3 y g3. c3 no está en ese tramo, así que se queda fuera.",
            "Preguntarle a un patrón por un tramo de tiempo se llama <b>consulta</b> (query). El tramo puede ser un ciclo entero, medio ciclo o unos pocos milisegundos."
          ],
          "labels": {
            "q": "¿ciclo 1/2 a 1?"
          },
          "metrics": [
            {
              "label": "Preguntado",
              "value": "ciclo 1/2 a 1"
            },
            {
              "label": "Haps en la respuesta",
              "value": "2"
            }
          ],
          "flows": [
            null,
            "2 haps"
          ]
        },
        {
          "title": "El ciclo 7 es tan fácil como el ciclo 0",
          "text": [
            "Ahora pregunta por el ciclo 7 a 8, a 14 segundos de música. El patrón responde al instante: c3 de 7 a 7 1/2, eb3 hasta 7 3/4, g3 hasta 8.",
            "No tocó antes los ciclos 0 a 6. Calcula la respuesta con los números de la pregunta, como una fórmula. Es <b>sin estado</b>: no guarda ninguna posición."
          ],
          "takeaway": "Un patrón no guarda posición. Se puede preguntar por cualquier tramo de tiempo en cualquier momento.",
          "subs": {
            "h0": "7 → 7 1/2",
            "h1": "7 1/2 → 7 3/4",
            "h2": "7 3/4 → 8"
          },
          "labels": {
            "q": "¿ciclo 7 a 8?"
          },
          "metrics": [
            {
              "label": "Preguntado",
              "value": "ciclo 7 a 8"
            },
            {
              "label": "Ciclos tocados antes",
              "value": "0"
            }
          ],
          "flows": [
            null,
            "3 haps"
          ]
        },
        {
          "title": "Misma pregunta, misma respuesta",
          "text": [
            "Como el patrón no recuerda nada, preguntar dos veces por el mismo tramo da los mismos haps dos veces. Los programadores llaman a algo así una <b>función pura</b>.",
            "Ya viste un resultado de esto: el azar que se repite, ciclo a ciclo. La siguiente lección muestra el más grande: cambiar el código mientras suena la música."
          ],
          "takeaway": "Patrón = una función que va de un tramo de tiempo a los haps que hay dentro.",
          "labels": {
            "q": "cualquier tramo"
          }
        }
      ],
      "quiz": [
        {
          "q": "Al patrón \"bd sd\" le preguntan qué pasa del ciclo 99 al 100. ¿Qué tiene que pasar antes?",
          "options": [
            "Nada: calcula la respuesta directamente (bd de 99 a 99 1/2, sd de 99 1/2 a 100)",
            "Tiene que tocar los ciclos 0 a 98 para llegar a esa posición",
            "Tiene que buscar la posición 99 en una lista de notas guardada",
            "Tiene que esperar a que el reloj llegue al ciclo 99"
          ],
          "why": "Un patrón es una función del tiempo y no guarda posición. Se puede preguntar directamente por cualquier tramo de tiempo, y la respuesta se calcula a partir del propio tramo."
        },
        {
          "q": "Al patrón \"c3 eb3 g3 bb3\" le preguntan por el tramo de 1/2 a 1 del primer ciclo. ¿Qué haps hay en la respuesta?",
          "options": [
            "g3 y bb3",
            "c3 y eb3",
            "Las cuatro notas",
            "Solo bb3"
          ],
          "why": "Cuatro notas comparten el ciclo, un cuarto cada una. Una consulta devuelve los haps que hay dentro del tramo preguntado: g3 (de 1/2 a 3/4) y bb3 (de 3/4 a 1)."
        }
      ]
    },
    "the-scheduler-asks-every-50-ms": {
      "title": "Por qué puedes cambiar el código a mitad de canción",
      "summary": "Mara abre el filtro de su bajo mientras suena y el ritmo no tropieza: un planificador le pregunta al patrón actual por los próximos 50 ms, una y otra vez, y la siguiente pregunta simplemente va al patrón nuevo.",
      "nodes": {
        "mara": {
          "label": "Mara",
          "sub": "edita en vivo"
        },
        "editor": {
          "label": "Editor de código",
          "sub": "strudel.cc",
          "tag": "REPL"
        },
        "patA": {
          "label": "Patrón A",
          "sub": "bajo con .lpf(800)"
        },
        "patB": {
          "label": "Patrón B",
          "sub": "bajo con .lpf(2000)"
        },
        "sched": {
          "label": "Planificador",
          "sub": "pregunta cada 50 ms"
        },
        "out": {
          "label": "Altavoces",
          "sub": "la línea de bajo",
          "tag": "audio"
        }
      },
      "edges": {
        "m-e": "escribe",
        "e-a": "Ctrl+Enter",
        "qa": "¿próximos 50 ms?",
        "ha": "haps",
        "s-o": "0,1 s antes",
        "e-b": "Ctrl+Enter",
        "qb": "¿próximos 50 ms?",
        "hb": "haps"
      },
      "steps": [
        {
          "title": "El enigma",
          "text": [
            "El bajo de Mara está sonando. Cambia <code>.lpf(800)</code> por <code>.lpf(2000)</code>, pulsa Ctrl+Enter, y el sonido se abre. El ritmo no tropieza, no se reinicia ni salta.",
            "Un reproductor de música tendría que parar el archivo viejo y cargar uno nuevo. Strudel hace una <b>actualización sin cortes</b>. La razón está en la lección anterior: un patrón no guarda posición."
          ]
        },
        {
          "title": "El planificador pregunta cada 50 ms",
          "text": [
            "Un patrón no suena por sí solo. Una parte de Strudel llamada <b>planificador</b> (scheduler) lleva un reloj y, cada 50 milisegundos, le hace una pregunta al patrón actual: ¿qué pasa en el próximo trocito de tiempo?",
            "Son 20 preguntas por segundo, y 40 por cada ciclo de 2 s. Cada respuesta es un puñado de haps, a menudo ninguno."
          ],
          "metrics": [
            {
              "label": "Una pregunta cada",
              "value": "50 ms"
            },
            {
              "label": "Por segundo",
              "value": "20"
            },
            {
              "label": "Por ciclo",
              "value": "40"
            }
          ]
        },
        {
          "title": "Los haps se programan 0,1 s antes",
          "text": [
            "El planificador entrega cada hap al motor de audio con un momento de inicio exacto, unos 0,1 s en el futuro. Esta ventaja es el <b>lookahead</b> (anticipación).",
            "Le da tiempo al navegador para preparar el sonido, así que cada nota empieza justo a tiempo aunque el ordenador esté ocupado."
          ],
          "metrics": [
            {
              "label": "Lookahead",
              "value": "0,1 s"
            }
          ]
        },
        {
          "title": "Ctrl+Enter construye un segundo patrón",
          "text": [
            "Ahora Mara pulsa Ctrl+Enter. Strudel vuelve a leer el código y construye un patrón nuevo, B, con el filtro en 2000 Hz.",
            "No se para nada. En este instante existen los dos patrones, y al planificador solo le queda un trabajo pequeño: un <b>cambio</b>. Anota que B es ahora el patrón actual."
          ],
          "labels": {
            "m-e": ".lpf(2000)"
          },
          "metrics": [
            {
              "label": "Patrón A",
              "value": "sigue respondiendo"
            },
            {
              "label": "Patrón B",
              "value": "listo"
            }
          ]
        },
        {
          "title": "La siguiente pregunta va a B",
          "text": [
            "Como mucho 50 ms después el planificador vuelve a preguntar, y esta pregunta va al patrón B. El reloj no se paró, así que la pregunta es sobre el mismo momento de la canción que habría sido para A.",
            "B no tiene ninguna posición que recuperar. Responde directamente por ese <b>momento del ciclo</b>, y el bajo continúa, más brillante."
          ],
          "takeaway": "Mismo reloj, patrón nuevo. Nada se reinicia.",
          "subs": {
            "out": "bajo más brillante"
          },
          "labels": {
            "hb": "haps, lpf 2000"
          },
          "metrics": [
            {
              "label": "Reloj",
              "value": "nunca se paró"
            }
          ]
        },
        {
          "title": "Se oye en unos 0,15 s",
          "text": [
            "Suma: como mucho 50 ms hasta la siguiente pregunta, más los 0,1 s de lookahead. El cambio llega a los altavoces en unos 0,15 s.",
            "Ese retraso es la <b>latencia</b> del instrumento. Es menos de un tercio de un pulso de 0,5 s, lo bastante corto para tocar de oído."
          ],
          "takeaway": "El planificador le pregunta al patrón que sea el actual. Por eso puedes cambiar el código a mitad de canción.",
          "metrics": [
            {
              "label": "Espera a una pregunta",
              "value": "≤ 50 ms"
            },
            {
              "label": "Lookahead",
              "value": "+ 100 ms"
            },
            {
              "label": "Se oye en",
              "value": "≈ 0,15 s"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara pulsa Ctrl+Enter en mitad del ciclo 12 con un patrón de batería nuevo. ¿Dónde empieza el patrón nuevo?",
          "options": [
            "En mitad del ciclo 12, justo donde está la canción ahora",
            "Al principio de su propio ciclo 0",
            "Al inicio del ciclo 13, cuando termina el patrón viejo",
            "Donde estuviera guardado el cabezal del patrón viejo"
          ],
          "why": "El reloj sigue corriendo y la siguiente pregunta, sobre el trocito de tiempo actual, va al patrón nuevo. Un patrón no tiene posición propia, así que responde por ese momento."
        },
        {
          "q": "Imagina un planificador que preguntara solo cada 500 ms, con el mismo lookahead de 0,1 s. ¿Cuál es la espera más larga antes de que se oiga un cambio?",
          "options": [
            "Unos 0,6 s",
            "Unos 0,15 s",
            "Unos 0,1 s",
            "Unos 0,5 s"
          ],
          "why": "En el peor caso, el cambio llega justo después de una pregunta: un intervalo entero de espera (500 ms) más el lookahead (100 ms). Strudel pregunta cada 50 ms para dejarlo en 0,15 s."
        }
      ]
    },
    "controls-merge-into-one-event": {
      "title": "Cada llamada encadenada añade un campo al evento",
      "summary": "Mara mira dentro de un hap de su línea de bajo y encuentra una pequeña lista con etiquetas: cada llamada de la cadena escribió una entrada, y el motor de audio las lee todas.",
      "nodes": {
        "cNote": {
          "label": "note",
          "sub": "note(\"c2 c3 eb2 g2\")",
          "tag": "control"
        },
        "cS": {
          "label": "s",
          "sub": ".s(\"sawtooth\")",
          "tag": "control"
        },
        "cLpf": {
          "label": "lpf",
          "sub": ".lpf(800)",
          "tag": "control"
        },
        "fNote": {
          "label": "note: c2"
        },
        "fS": {
          "label": "s: sawtooth"
        },
        "fLpf": {
          "label": "cutoff: 800"
        },
        "eng": {
          "label": "Motor de audio",
          "sub": "lee cada campo",
          "tag": "audio"
        },
        "a0": {
          "label": "bd",
          "sub": "0 s"
        },
        "a1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "a2": {
          "label": "bd",
          "sub": "1 s"
        },
        "a3": {
          "label": "bd",
          "sub": "1,5 s"
        },
        "b0": {
          "label": "n: 0",
          "sub": "primera mitad del ciclo"
        },
        "b1": {
          "label": "n: 1",
          "sub": "segunda mitad del ciclo"
        },
        "c0": {
          "label": "s: bd, n: 0"
        },
        "c1": {
          "label": "s: bd, n: 0"
        },
        "c2": {
          "label": "s: bd, n: 1"
        },
        "c3": {
          "label": "s: bd, n: 1"
        }
      },
      "edges": {
        "n-f": "escribe",
        "s-f": "añade",
        "l-f": "añade",
        "f-e": "un objeto"
      },
      "groups": {
        "g1": "primer hap: de 0 s a 0,5 s"
      },
      "steps": [
        {
          "title": "¿Qué hay dentro de un hap?",
          "text": [
            "Un patrón responde con haps, y cada hap tiene un tramo de tiempo y un <b>valor</b>. Mara mira el valor del primer hap de su línea de bajo.",
            "Con solo <code>note(\"c2 c3 eb2 g2\")</code>, el ciclo tiene 4 haps de 0,5 s. El valor del primero es una lista con una sola entrada etiquetada: note es c2."
          ],
          "metrics": [
            {
              "label": "Haps por ciclo",
              "value": "4"
            },
            {
              "label": "Campos en cada uno",
              "value": "1"
            }
          ]
        },
        {
          "title": ".s(\"sawtooth\") añade un segundo campo",
          "text": [
            "La siguiente llamada de la cadena no cambia ni tiempos ni notas. Añade una entrada más a cada hap: s es sawtooth.",
            "Las funciones como note, s y lpf se llaman <b>controles</b>. Cada control escribe un campo con nombre en el valor del hap."
          ],
          "metrics": [
            {
              "label": "Haps por ciclo",
              "value": "4"
            },
            {
              "label": "Campos en cada uno",
              "value": "2"
            }
          ]
        },
        {
          "title": ".lpf(800) añade un tercero",
          "text": [
            "La llamada del filtro hace lo mismo. Un detalle: lpf guarda su número bajo el nombre de campo <b>cutoff</b>, la frecuencia de corte del filtro.",
            "El primer hap ahora tiene tres entradas. Los otros tres haps son iguales, con c3, eb2 y g2 como nota."
          ],
          "metrics": [
            {
              "label": "Haps por ciclo",
              "value": "4"
            },
            {
              "label": "Campos en cada uno",
              "value": "3"
            }
          ],
          "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
        },
        {
          "title": "El motor de audio lee los campos",
          "text": [
            "Cuando le toca al hap, el planificador entrega este objeto al <b>motor de audio</b>. Lee s para elegir el sonido, note para la altura, cutoff para el filtro.",
            "El motor busca los campos por nombre. Por eso el orden de las llamadas de efectos en tu código no importa: el resultado es el mismo objeto."
          ],
          "takeaway": "Una cadena de controles construye un objeto por hap. El motor de audio lo lee."
        },
        {
          "title": "El primer patrón fija el ritmo",
          "text": [
            "¿Y si dos controles tienen ritmos distintos? En <code>s(\"bd*4\").n(\"0 1\")</code> el primero tiene 4 eventos, el segundo 2.",
            "La <b>estructura</b>, es decir, cuándo pasan las cosas, viene del primer patrón. El siguiente solo añade su valor a cada golpe que cae dentro de él: 4 golpes, con n 0, 0, 1, 1."
          ],
          "takeaway": "El ritmo, del primer patrón; los campos extra, del resto.",
          "metrics": [
            {
              "label": "s(\"bd*4\")",
              "value": "4 eventos"
            },
            {
              "label": "n(\"0 1\")",
              "value": "2 eventos"
            },
            {
              "label": "Resultado",
              "value": "4 golpes"
            }
          ],
          "flows": [
            "n: 0",
            null,
            "n: 1",
            null
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara toca s(\"hh*4\").gain(\"1 0.5\"). ¿Qué oye en un ciclo?",
          "options": [
            "4 hi-hats: dos con gain 1 y luego dos con gain 0.5",
            "2 hi-hats: uno con gain 1 y otro con gain 0.5",
            "4 hi-hats, alternando gain 1 y 0.5",
            "6 hi-hats: 4 de s y 2 de gain"
          ],
          "why": "El ritmo viene del primer patrón: 4 hi-hats. gain solo añade un campo a cada uno. Los hi-hats de la primera mitad del ciclo reciben 1, los de la segunda mitad reciben 0.5."
        },
        {
          "q": "¿Cuál es el valor del hap que produce s(\"bd\").room(0.5)?",
          "options": [
            "{ s: 'bd', room: 0.5 }",
            "Dos haps: { s: 'bd' } y { room: 0.5 }",
            "Un archivo de audio con el reverb ya mezclado",
            "Solo { s: 'bd' }: los efectos no se guardan en el hap"
          ],
          "why": "Cada control de la cadena añade un campo con nombre al mismo objeto. El sonido se crea después, cuando el motor de audio lee ese objeto."
        }
      ]
    }
});
