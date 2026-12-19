// Español: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "play-change-stop": {
      "title": "Escribe, toca, cambia, para",
      "summary": "Mara abre strudel.cc antes de su set en vivo y aprende todo el instrumento en dos atajos: Ctrl+Enter toca o actualiza el código, Ctrl+. lo para.",
      "nodes": {
        "mara": {
          "label": "Mara",
          "sub": "toca un set de 20 minutos"
        },
        "editor": {
          "label": "Editor de código",
          "sub": "strudel.cc, en una pestaña del navegador",
          "tag": "REPL"
        },
        "pattern": {
          "label": "Patrón",
          "sub": "bd, luego sd, en cada ciclo"
        },
        "out": {
          "label": "Altavoces",
          "sub": "el loop, en voz alta",
          "tag": "audio"
        },
        "keys": {
          "label": "Dos atajos",
          "sub": "Ctrl+Enter: tocar o actualizar · Ctrl+. : parar"
        }
      },
      "edges": {
        "m-e": "escribe",
        "e-p": "Ctrl+Enter",
        "p-o": "se repite"
      },
      "steps": [
        {
          "title": "Un instrumento que se toca escribiendo",
          "text": [
            "Mara toca esta noche un set de 20 minutos, y su instrumento es una pestaña del navegador: <b>Strudel</b>, en strudel.cc. No hay nada que instalar.",
            "Escribe una línea: <code>s(\"bd sd\")</code>. <code>bd</code> es un bombo, <code>sd</code> una caja. Todavía no suena nada."
          ],
          "metrics": [
            {
              "label": "Por instalar",
              "value": "nada"
            },
            {
              "label": "Set",
              "value": "20 min"
            }
          ],
          "flows": [
            "s(\"bd sd\")"
          ]
        },
        {
          "title": "Ctrl+Enter: el texto se vuelve un patrón",
          "text": [
            "Pulsa Ctrl+Enter. Strudel lee la línea y construye con ella un <b>patrón</b>: un bombo, luego una caja, una y otra vez.",
            "El texto es solo una receta. El patrón es lo que suena."
          ],
          "flows": [
            "s(\"bd sd\")"
          ]
        },
        {
          "title": "El patrón se repite solo",
          "text": [
            "Los altavoces tocan bombo, caja, bombo, caja. Una pasada por el patrón es un <b>ciclo</b>, y dura 2 segundos.",
            "Mara tiene las manos libres: el loop sigue hasta que ella lo cambie o lo pare."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Sonidos por ciclo",
              "value": "2"
            }
          ],
          "flows": [
            "bd",
            "sd"
          ]
        },
        {
          "title": "Cambia el texto mientras suena",
          "text": [
            "Cambia la línea a <code>s(\"bd sd cp hh\")</code>, que añade un clap y un hi-hat, y pulsa Ctrl+Enter otra vez.",
            "La música no se para ni vuelve a empezar. El patrón nuevo toma el relevo casi al instante, a tiempo con el anterior. Eso es <b>live coding</b>."
          ],
          "takeaway": "Edita, Ctrl+Enter, escucha. El loop nunca tiene que parar.",
          "subs": {
            "pattern": "bd, sd, cp, hh, en cada ciclo"
          },
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Sonidos por ciclo",
              "value": "4"
            }
          ],
          "flows": [
            "línea nueva",
            "bd sd cp hh"
          ]
        },
        {
          "title": "Ctrl+. es el interruptor de apagado",
          "text": [
            "Para pararlo todo pulsa <b>Ctrl+.</b> (Ctrl y la tecla del punto). Silencio, al instante.",
            "Ese es todo el instrumento: escribe, Ctrl+Enter para oírlo, Ctrl+. para parar. El resto del curso trata de qué escribir."
          ],
          "takeaway": "Ctrl+Enter toca o actualiza. Ctrl+. para.",
          "subs": {
            "out": "silencio"
          }
        }
      ],
      "quiz": [
        {
          "q": "El loop de Mara está sonando. Cambia \"bd sd\" por \"bd sd hh\" en el editor y espera. ¿Qué oye?",
          "options": [
            "El loop anterior, sin cambios, hasta que pulse Ctrl+Enter",
            "El loop nuevo, porque Strudel lee el texto mientras ella escribe",
            "Silencio, porque editar corta el sonido",
            "El loop anterior y el nuevo, uno encima del otro"
          ],
          "why": "El texto es solo una receta. Strudel construye un patrón nuevo con él cuando pulsas Ctrl+Enter, y no antes."
        },
        {
          "q": "En mitad del set un patrón suena mal y Mara quiere silencio ya. ¿Qué pulsa?",
          "options": [
            "Ctrl+.",
            "Ctrl+Enter",
            "Escape",
            "Ctrl+Z"
          ],
          "why": "Ctrl+. para todo el sonido. Ctrl+Enter volvería a tocar el código."
        }
      ]
    },
    "anatomy-of-a-line": {
      "title": "De qué está hecha una línea",
      "summary": "Mara desarma su línea de batería: un nombre de función, un ritmo entre comillas y un método encadenado que añade un ajuste a cada sonido.",
      "nodes": {
        "fn": {
          "label": "s( … )",
          "sub": "un nombre de función",
          "tag": "función"
        },
        "str": {
          "label": "\"bd hh sd hh\"",
          "sub": "texto entre comillas dobles",
          "tag": "patrón"
        },
        "quotes": {
          "label": "Dos tipos de comillas",
          "sub": "\"dobles\": un patrón · 'simples': texto plano"
        },
        "c1": {
          "label": "bd",
          "sub": "s: bd"
        },
        "c2": {
          "label": "hh",
          "sub": "s: hh"
        },
        "c3": {
          "label": "sd",
          "sub": "s: sd"
        },
        "c4": {
          "label": "hh",
          "sub": "s: hh"
        },
        "bank": {
          "label": ".bank(\"RolandTR909\")",
          "sub": "un método encadenado",
          "tag": "función"
        }
      },
      "edges": {
        "f-s": "lee"
      },
      "steps": [
        {
          "title": "Una línea, tres partes",
          "text": [
            "La línea de batería de Mara es <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Parece una sola palabra larga, pero tiene tres partes.",
            "Un nombre, un texto entre comillas y un segundo nombre que empieza con un punto. Casi todas las líneas de <b>código de Strudel</b> tienen esta forma."
          ],
          "metrics": [
            {
              "label": "Partes",
              "value": "3"
            }
          ]
        },
        {
          "title": "s es una función",
          "text": [
            "<code>s</code> es la abreviatura de sound (sonido). Es una <b>función</b>: una herramienta con nombre que toma lo que hay dentro de sus paréntesis y hace un trabajo con ello.",
            "El trabajo de <code>s</code> es elegir qué sonidos suenan."
          ],
          "flows": [
            "¿qué sonidos?"
          ]
        },
        {
          "title": "Las comillas guardan un pequeño lenguaje de ritmo",
          "text": [
            "El texto entre comillas dobles es <b>mini-notación</b>, un pequeño lenguaje para el ritmo. Cuatro nombres separados por espacios se vuelven cuatro sonidos, uno tras otro.",
            "Comparten un ciclo de 2 segundos, así que a cada sonido le tocan 0,5 s. Cada uno lleva un solo ajuste: su nombre."
          ],
          "metrics": [
            {
              "label": "Sonidos",
              "value": "4"
            },
            {
              "label": "Cada uno",
              "value": "0,5 s"
            },
            {
              "label": "Ajustes por sonido",
              "value": "1"
            }
          ],
          "flows": [
            "bd",
            "hh",
            "sd",
            "hh"
          ]
        },
        {
          "title": "Un punto añade un ajuste más",
          "text": [
            "El punto pega una segunda función a la primera. Eso es <b>encadenar</b>. <code>.bank(\"RolandTR909\")</code> añade un ajuste, la caja de ritmos, a cada sonido del patrón.",
            "El ritmo sigue igual: cuatro sonidos, 0,5 s cada uno. Ahora cada sonido lleva dos ajustes."
          ],
          "takeaway": "La primera función fija el ritmo. Cada .método() que le sigue añade un ajuste a cada sonido.",
          "subs": {
            "c1": "s: bd, bank: RolandTR909",
            "c2": "s: hh, bank: RolandTR909",
            "c3": "s: sd, bank: RolandTR909",
            "c4": "s: hh, bank: RolandTR909"
          },
          "metrics": [
            {
              "label": "Sonidos",
              "value": "4"
            },
            {
              "label": "Cada uno",
              "value": "0,5 s"
            },
            {
              "label": "Ajustes por sonido",
              "value": "2"
            }
          ],
          "flows": [
            "bank",
            null,
            null,
            null
          ]
        },
        {
          "title": "Comillas dobles o comillas simples",
          "text": [
            "Un detalle confunde a quien empieza. El texto entre comillas dobles se lee como un patrón. El texto entre comillas simples es <b>texto plano</b>: Strudel lo toma tal cual, sin buscar un ritmo dentro.",
            "Así que <code>s('bd hh sd hh')</code> pide un solo sonido con un nombre largo y raro, y no suena nada."
          ],
          "takeaway": "Función, patrón entre comillas dobles y luego métodos encadenados. Lee cualquier línea de Strudel en ese orden."
        }
      ],
      "quiz": [
        {
          "q": "Mara escribe s(\"bd sd\").gain(0.5). ¿Cuántos sonidos suenan en un ciclo y qué hace .gain(0.5)?",
          "options": [
            "2 sonidos, y cada uno recibe el ajuste gain 0.5",
            "3 sonidos: bd, sd y un tercero creado por gain",
            "2 sonidos, pero solo el último, sd, recibe gain 0.5",
            "1 sonido, porque gain reemplaza lo que hizo s"
          ],
          "why": "La primera función y su patrón deciden cuántos sonidos hay. Un método encadenado añade un ajuste a cada uno de ellos."
        },
        {
          "q": "Un amigo escribe s('bd hh') con comillas simples y no oye nada. ¿Por qué?",
          "options": [
            "Las comillas simples crean texto plano, así que Strudel busca un solo sonido llamado \"bd hh\" y no lo parte en dos",
            "Las comillas simples silencian un patrón hasta que pulsas Ctrl+Enter dos veces",
            "Un patrón necesita al menos cuatro sonidos para sonar",
            "La función s solo funciona junto con .bank()"
          ],
          "why": "Solo el texto entre comillas dobles se lee como mini-notación. El texto entre comillas simples pasa sin cambios."
        }
      ]
    }
});
