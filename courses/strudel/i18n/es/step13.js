// Español: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "see-what-is-playing": {
      "title": "Ve lo que oyes",
      "summary": "Suenan tres patrones a la vez y uno de ellos suena áspero. Mara usa el resaltado, un pianoroll, un scope y colores para ver qué línea produce qué sonido.",
      "nodes": {
        "drums": {
          "label": "Batería",
          "sub": "s(\"bd*4, [~ cp]*2\")"
        },
        "bass": {
          "label": "Bajo",
          "sub": "note(\"c2 c3 eb2 g2\")"
        },
        "mel": {
          "label": "Melodía",
          "sub": "n(\"0 2 4 7\")"
        },
        "b0": {
          "label": "c2"
        },
        "b1": {
          "label": "c3"
        },
        "b2": {
          "label": "eb2"
        },
        "b3": {
          "label": "g2"
        },
        "m0": {
          "label": "0"
        },
        "m1": {
          "label": "2"
        },
        "m2": {
          "label": "4"
        },
        "m3": {
          "label": "7"
        },
        "scope": {
          "label": "Scope",
          "sub": "forma de onda del bajo",
          "tag": "dibujo"
        },
        "roll": {
          "label": "Pianoroll",
          "sub": "notas de la melodía",
          "tag": "dibujo"
        },
        "out": {
          "label": "Altavoces",
          "sub": "la mezcla",
          "tag": "audio"
        }
      },
      "edges": {},
      "steps": [
        {
          "title": "Tres líneas, un sonido mezclado",
          "text": [
            "Mara tiene batería, bajo y melodía sonando. Algo en la mezcla suena áspero, y los altavoces le dan los tres patrones como un solo sonido.",
            "En el escenario tiene segundos para encontrar la línea culpable. Strudel ayuda con <b>pistas visuales</b>: formas de ver en pantalla qué está haciendo cada patrón ahora mismo."
          ],
          "metrics": [
            {
              "label": "Patrones sonando",
              "value": "3"
            },
            {
              "label": "El áspero",
              "value": "?"
            }
          ],
          "flows": [
            "batería",
            "bajo",
            "melodía"
          ]
        },
        {
          "title": "El editor ilumina lo que está sonando",
          "text": [
            "La primera herramienta siempre está encendida. Mientras suena un patrón, el editor enmarca el trozo de cada texto entre comillas que suena en este momento. Esto es el <b>resaltado</b>.",
            "A medio segundo del ciclo, el marco está sobre <code>c3</code> en el bajo y sobre <code>2</code> en la melodía. Va saltando al ritmo de la música."
          ],
          "metrics": [
            {
              "label": "Tiempo en el ciclo",
              "value": "0,5 s"
            },
            {
              "label": "El bajo toca",
              "value": "c3"
            },
            {
              "label": "La melodía toca",
              "value": "2 = eb"
            }
          ]
        },
        {
          "title": "._pianoroll() dibuja las notas",
          "text": [
            "Mara añade <code>._pianoroll()</code> a la melodía. Aparece un dibujo pequeño justo debajo de ese patrón en el código: el tiempo corre de izquierda a derecha, las notas más agudas quedan más arriba. Ese dibujo es un <b>pianoroll</b>.",
            "El guion bajo significa \"dibújalo aquí, dentro del código\". Sin él, <code>.pianoroll()</code> dibuja en el fondo de la página."
          ]
        },
        {
          "title": "._scope() dibuja la onda del sonido",
          "text": [
            "En el bajo añade <code>._scope()</code>. Un <b>scope</b> muestra la forma de onda de ese único patrón: la forma real del sonido que va a los altavoces.",
            "El bajo sawtooth dibuja una fila de dientes afilados. Un pianoroll te dice qué notas suenan. Un scope te dice cómo suenan."
          ]
        },
        {
          "title": ".color() distingue los patrones",
          "text": [
            "Con tres patrones, los marcos y los dibujos se parecen. <code>.color(\"cyan\")</code> en el bajo y <code>.color(\"magenta\")</code> en la melodía dan a cada patrón su propio <b>color</b> para su resaltado y su dibujo.",
            "Escribe <code>.color()</code> antes de la llamada de dibujo, para que el dibujo lo tome."
          ],
          "subs": {
            "scope": "bajo: cyan",
            "roll": "melodía: magenta"
          },
          "metrics": [
            {
              "label": "Bajo",
              "value": "cyan"
            },
            {
              "label": "Melodía",
              "value": "magenta"
            }
          ]
        },
        {
          "title": "Encontrado: el bajo",
          "text": [
            "Ahora Mara escucha el sonido áspero y mira. El pianoroll de la melodía no muestra nada raro. El scope del bajo muestra dientes altos y afilados en cada nota. La melodía y la batería son inocentes.",
            "Baja el número de <code>.lpf(3000)</code> a 800 en esa única línea y pulsa Ctrl+Enter. Quienes tocan en vivo llaman a esto <b>leer la pantalla</b>."
          ],
          "takeaway": "El resaltado muestra cuándo, un pianoroll muestra qué notas, un scope muestra el sonido, los colores muestran de quién.",
          "subs": {
            "bass": "demasiado brillante",
            "out": "arreglado"
          },
          "metrics": [
            {
              "label": "El áspero",
              "value": "el bajo"
            },
            {
              "label": "Arreglo",
              "value": "1 edición"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara quiere ver solo las notas de su patrón de bajo, dibujadas justo debajo de ese patrón en el código. ¿Qué le añade?",
          "options": [
            "._pianoroll()",
            ".pianoroll()",
            "._scope()",
            ".color(\"cyan\")"
          ],
          "why": "Un pianoroll dibuja notas. La variante con guion bajo dibuja dentro del código, debajo del patrón al que va pegada. Sin el guion bajo, el dibujo va al fondo de la página."
        },
        {
          "q": "Un clap en la mezcla suena demasiado fuerte y hay cuatro patrones sonando. ¿Cuál es la forma más rápida de encontrar la línea de la que viene sin cambiar la música?",
          "options": [
            "Mirar qué parte del código se ilumina cada vez que suena el clap",
            "Pulsar Ctrl+. y tocar los patrones uno por uno",
            "Añadir ._scope() a cada patrón y comparar las formas",
            "Borrar líneas hasta que el clap desaparezca"
          ],
          "why": "El editor resalta el trozo de mini-notación que está sonando ahora mismo. Siempre está encendido, no necesita código extra y no interrumpe la música."
        }
      ]
    },
    "a-live-set-in-small-moves": {
      "title": "Un set en vivo son movimientos pequeños, de uno en uno",
      "summary": "Mara toca su set de 20 minutos con tres líneas de código y un puñado de ediciones diminutas: meter una parte, abrir un filtro, silenciar una parte y parar. Un cambio por cada Ctrl+Enter hace que cualquier error sea fácil de deshacer.",
      "nodes": {
        "mara": {
          "label": "Mara",
          "sub": "una edición"
        },
        "editor": {
          "label": "Editor de código",
          "sub": "3 líneas de código",
          "tag": "REPL"
        },
        "drums": {
          "label": "Batería",
          "sub": "_$: silenciada"
        },
        "bass": {
          "label": "Bajo",
          "sub": "_$: silenciada"
        },
        "mel": {
          "label": "Melodía",
          "sub": "$: piano, C menor"
        },
        "out": {
          "label": "Altavoces",
          "sub": "la sala",
          "tag": "audio"
        },
        "undo": {
          "label": "¿Suena mal?",
          "sub": "Ctrl+Z y luego Ctrl+Enter: vuelve la última versión"
        },
        "recap": {
          "label": "Ya sabes",
          "sub": "escribir patrones · elegir sonidos y notas · darles forma con efectos · transformarlos · cambiarlo todo en vivo"
        }
      },
      "edges": {},
      "steps": [
        {
          "title": "Todo el set cabe en una pantalla",
          "text": [
            "Los 20 minutos de esta noche son tres líneas: batería, bajo y melodía, todo en C menor. Mara no escribe música nueva en el escenario. Dirige lo que ya está ahí.",
            "Empieza con la batería y el bajo silenciados con <code>_$:</code> y solo la melodía de piano sonando. Su plan es una lista de ediciones pequeñas, cada una un <b>movimiento</b>."
          ],
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "0:00"
            },
            {
              "label": "Partes sonando",
              "value": "1 de 3"
            }
          ],
          "flows": [
            null,
            "melodía"
          ]
        },
        {
          "title": "Movimiento 1: meter la batería",
          "text": [
            "En el minuto 2 borra un carácter, el guion bajo delante de la línea de batería, y pulsa Ctrl+Enter.",
            "En unos 0,15 s entran el bombo, el clap y el hi-hat, a tiempo con la melodía. Convertir <code>_$:</code> en <code>$:</code> es <b>reactivar</b> una parte: el movimiento más pequeño que hay."
          ],
          "subs": {
            "drums": "$: kit TR-909"
          },
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "2:00"
            },
            {
              "label": "Partes sonando",
              "value": "2 de 3"
            }
          ],
          "flows": [
            "borra _",
            null,
            "batería"
          ]
        },
        {
          "title": "Movimiento 2: añadir el bajo",
          "text": [
            "En el minuto 5 hace lo mismo en la segunda línea. El bajo sawtooth entra bajo un filtro paso bajo a 800 Hz, así que suena oscuro y redondo.",
            "Ahora suenan las tres partes. Una parte encima de otra es una <b>capa</b>, y añadirlas una a una es como crece un set."
          ],
          "subs": {
            "bass": "$: sawtooth, lpf 800"
          },
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "5:00"
            },
            {
              "label": "Partes sonando",
              "value": "3 de 3"
            }
          ],
          "flows": [
            "borra _",
            null,
            "bajo"
          ]
        },
        {
          "title": "Movimiento 3: abrir el filtro",
          "text": [
            "En el minuto 9 la sala necesita más energía. Cambia un número: <code>.lpf(800)</code> pasa a ser <code>.lpf(2000)</code>.",
            "Ninguna parte nueva, ninguna nota nueva. El bajo solo se vuelve más brillante, y todo el mundo siente el empujón. Cambiar un valor de un patrón que suena es un <b>retoque</b>."
          ],
          "subs": {
            "bass": "$: sawtooth, lpf 2000"
          },
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "9:00"
            },
            {
              "label": "Filtro del bajo",
              "value": "2000 Hz"
            }
          ],
          "flows": [
            "800 → 2000",
            null,
            "más brillante"
          ]
        },
        {
          "title": "Movimiento 4: silenciar una parte",
          "text": [
            "En el minuto 13 vuelve a escribir el guion bajo delante de la batería. El ritmo desaparece, y el bajo y la melodía flotan solos.",
            "Este tramo tranquilo es un <b>breakdown</b>. Quitar una parte es un movimiento tan fuerte como añadir una, y la línea sigue en el editor, lista para volver."
          ],
          "subs": {
            "drums": "_$: silenciada"
          },
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "13:00"
            },
            {
              "label": "Partes sonando",
              "value": "2 de 3"
            }
          ],
          "flows": [
            "escribe _",
            null,
            null,
            null
          ]
        },
        {
          "title": "Movimiento 5: un cambio por cada Ctrl+Enter",
          "text": [
            "En el minuto 16 prueba <code>C4:major</code> en la melodía. Choca al instante: la melodía ahora tiene un e, y la línea de bajo tiene un eb.",
            "Como fue su único cambio, el arreglo es obvio: Ctrl+Z, Ctrl+Enter, y vuelve la versión anterior. Este hábito es su <b>red de seguridad</b>."
          ],
          "takeaway": "Un cambio, Ctrl+Enter, escucha. Así un error siempre queda a un Ctrl+Z.",
          "subs": {
            "mel": "¿C4:major? deshacer"
          },
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "16:00"
            },
            {
              "label": "Cambios por deshacer",
              "value": "1"
            }
          ],
          "flows": [
            "Ctrl+Z",
            "Ctrl+Enter"
          ]
        },
        {
          "title": "Ctrl+. y ese es el set",
          "text": [
            "En el minuto 20 pulsa Ctrl+. y la sala queda en silencio. Tres líneas, cinco movimientos, veinte minutos.",
            "Ya conoces todo lo que usó: patrones y ciclos, samples, notas, synths, efectos, funciones de patrón y un planificador que te deja cambiarlo todo en vivo. Eso es <b>live coding</b>. Abre strudel.cc y toca."
          ],
          "takeaway": "Un set en vivo es un texto corto y unos pocos movimientos pequeños y reversibles.",
          "subs": {
            "mel": "$: piano, C menor",
            "out": "silencio"
          },
          "metrics": [
            {
              "label": "Tiempo del set",
              "value": "20:00"
            },
            {
              "label": "Líneas de código",
              "value": "3"
            },
            {
              "label": "Movimientos",
              "value": "5"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara cambia el patrón de batería, las notas del bajo y la escala de la melodía, y luego pulsa Ctrl+Enter una vez. Suena mal. ¿Cuál es su problema?",
          "options": [
            "No puede saber cuál de los tres cambios lo causó",
            "Strudel solo aplica el primer cambio de cada Ctrl+Enter",
            "Tres cambios a la vez hacen que el planificador pierda el tiempo",
            "Ctrl+Z ya no funciona después de Ctrl+Enter"
          ],
          "why": "Los tres cambios entran a la vez, así que cualquiera puede ser la causa. Con un cambio por cada Ctrl+Enter, la última edición es siempre la sospechosa y un deshacer lo arregla."
        },
        {
          "q": "Quiere el bajo en silencio los próximos 8 segundos y luego de vuelta exactamente como estaba. ¿Cuál es el movimiento más pequeño?",
          "options": [
            "Escribir _ delante de su $: y pulsar Ctrl+Enter, y luego borrar el _",
            "Borrar la línea de bajo y volver a escribirla después",
            "Pulsar Ctrl+. y luego Ctrl+Enter",
            "Cambiar sus notas por silencios una a una"
          ],
          "why": "_$: silencia un patrón y deja su código en su sitio. Quitar el guion bajo lo trae de vuelta sin cambios. Ctrl+. pararía todas las partes."
        }
      ]
    }
});
