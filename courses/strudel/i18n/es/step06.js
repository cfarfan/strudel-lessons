// Español: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "scale-degrees-cannot-be-wrong": {
      "title": "Cuenta posiciones en una escala y ninguna nota falla",
      "summary": "Mara adivina números de nota para su melodía y uno choca con el bajo. Si cuenta posiciones en una escala, cada número que escribe encaja en la tonalidad.",
      "nodes": {
        "nums": {
          "label": "Melodía",
          "sub": "note(\"60 62 64 67\")",
          "tag": "patrón"
        },
        "scale": {
          "label": ".scale(nombre)",
          "sub": "nombre: \"C4:minor\"",
          "tag": "función"
        },
        "out": {
          "label": "Altavoces",
          "sub": "sobre el bajo",
          "tag": "audio"
        },
        "k0": {
          "label": "0",
          "sub": "c4"
        },
        "k1": {
          "label": "1",
          "sub": "d4"
        },
        "k2": {
          "label": "2",
          "sub": "eb4"
        },
        "k3": {
          "label": "3",
          "sub": "f4"
        },
        "k4": {
          "label": "4",
          "sub": "g4"
        },
        "k5": {
          "label": "5",
          "sub": "ab4"
        },
        "k6": {
          "label": "6",
          "sub": "bb4"
        },
        "k7": {
          "label": "7",
          "sub": "c5"
        }
      },
      "edges": {},
      "groups": {
        "row": "la escala, posición por posición"
      },
      "steps": [
        {
          "title": "La trampa: adivinar números de nota",
          "text": [
            "Mara quiere una melodía sobre su bajo. Adivina números: <code>note(\"60 62 64 67\")</code>. Tres notas están bien, pero 64 es e4, y su bajo toca e bemol.",
            "Las dos rozan entre sí. Su tema está en la <b>tonalidad</b> de C menor (do menor), y e no es una de sus notas."
          ],
          "metrics": [
            {
              "label": "Notas en la tonalidad",
              "value": "3 de 4"
            }
          ],
          "flows": [
            "60 62",
            "64 = e4"
          ],
          "callout": "e4 contra el eb del bajo: un choque"
        },
        {
          "title": "Una escala es la lista de notas que encajan",
          "text": [
            "Una <b>escala</b> es una lista corta de notas que suenan bien juntas. C menor tiene 7: c, d, e bemol, f, g, a bemol, b bemol. Después viene c otra vez, una octava más arriba.",
            "En Strudel le pones nombre: <code>.scale(\"C4:minor\")</code>. El 4 es la octava donde empieza la lista."
          ],
          "metrics": [
            {
              "label": "Notas en C menor",
              "value": "7"
            }
          ]
        },
        {
          "title": "n cuenta posiciones, empezando en 0",
          "text": [
            "Ahora Mara escribe posiciones en vez de teclas de piano: <code>n(\"0 2 4 7\")</code>. Cada número es una <b>posición en la escala</b>, contada desde 0.",
            "La posición 0 es c4, la 2 es eb4, la 4 es g4 y la 7 es c5. Cuatro notas, 0,5 s cada una, todas en la tonalidad."
          ],
          "takeaway": "n elige una posición, scale la convierte en una nota de la tonalidad.",
          "subs": {
            "nums": "n(\"0 2 4 7\")",
            "out": "c4 eb4 g4 c5"
          },
          "metrics": [
            {
              "label": "Posiciones",
              "value": "0 2 4 7"
            },
            {
              "label": "Notas",
              "value": "c eb g c"
            },
            {
              "label": "Notas en la tonalidad",
              "value": "4 de 4"
            }
          ],
          "flows": [
            "0 2 4 7",
            "c eb g c"
          ]
        },
        {
          "title": "Cambia un número: sigue encajando",
          "text": [
            "Cambia el 4 por un 5: <code>n(\"0 2 5 7\")</code>. La tercera nota pasa de g4 a ab4, la siguiente nota de la lista.",
            "Escriba el número que escriba, cae en una nota de la escala, así que <b>no hay número equivocado</b>. Puede improvisar ante un público sin miedo."
          ],
          "subs": {
            "nums": "n(\"0 2 5 7\")",
            "out": "c4 eb4 ab4 c5"
          },
          "metrics": [
            {
              "label": "Posiciones",
              "value": "0 2 5 7"
            },
            {
              "label": "Notas",
              "value": "c eb ab c"
            },
            {
              "label": "Notas en la tonalidad",
              "value": "4 de 4"
            }
          ],
          "flows": [
            "0 2 5 7"
          ]
        },
        {
          "title": "Cambia la escala: todas las notas la siguen",
          "text": [
            "De vuelta a <code>\"0 2 4 7\"</code>. Ahora cambia solo el nombre, a <code>.scale(\"C4:major\")</code>. Cambian tres notas de la lista: e, a y b pierden su bemol.",
            "Los mismos números ahora dan c, e, g, c. Ese cambio es la diferencia entre <b>menor</b> (más oscuro) y mayor (más brillante)."
          ],
          "subs": {
            "nums": "n(\"0 2 4 7\")",
            "out": "c4 e4 g4 c5",
            "scale": "nombre: \"C4:major\"",
            "k2": "e4",
            "k5": "a4",
            "k6": "b4"
          },
          "metrics": [
            {
              "label": "Posiciones",
              "value": "0 2 4 7"
            },
            {
              "label": "En C mayor",
              "value": "c e g c"
            }
          ],
          "flows": [
            "c e g c"
          ]
        },
        {
          "title": "La melodía de Mara, en la tonalidad",
          "text": [
            "Su bajo está en C menor, así que Mara vuelve a <code>\"C4:minor\"</code> y añade <code>.s(\"piano\")</code> para tocar la melodía con un <b>sample</b> de piano.",
            "A partir de ahora escribe las melodías como números pequeños y deja que la escala elija las teclas del piano."
          ],
          "takeaway": "Escribe posiciones, nombra la escala una vez, y cada nota encaja en la tonalidad.",
          "subs": {
            "out": "piano: c eb g c",
            "scale": "nombre: \"C4:minor\"",
            "k2": "eb4",
            "k5": "ab4",
            "k6": "bb4"
          },
          "metrics": [
            {
              "label": "Notas",
              "value": "c eb g c"
            },
            {
              "label": "Cada nota",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "0 2 4 7",
            "c eb g c"
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué toca n(\"0 1 2\").scale(\"C4:minor\")?",
          "options": [
            "c4, d4, eb4",
            "c4, c#4, d4",
            "c4, d4, e4",
            "c4, eb4, g4"
          ],
          "why": "Los números son posiciones en la escala, contadas desde 0. C menor empieza con c, d, e bemol, así que las posiciones 0, 1 y 2 son esas tres notas."
        },
        {
          "q": "Mañana Mara toca con una amiga cuyo tema está en A menor (la menor). Su melodía es n(\"0 2 4 7\").scale(\"C4:minor\"). ¿Cuál es el cambio más pequeño para que encaje?",
          "options": [
            "Cambiar el nombre de la escala a \"A4:minor\" y dejar los números",
            "Calcular cuatro números nuevos y dejar \"C4:minor\"",
            "Cambiar n(...) por note(...) y dejar todo lo demás"
          ],
          "why": "Los números solo dicen qué posiciones tocar. La escala decide qué notas son esas posiciones, así que cambiar su nombre mueve todas las notas de una vez."
        }
      ]
    },
    "chords-by-name": {
      "title": "Nombra el acorde, Strudel encuentra las notas",
      "summary": "Mara quiere acordes de piano bajo su melodía. Escribir cada nota a mano funciona, pero dos nombres de acorde y una función le dan lo mismo con cambios suaves.",
      "nodes": {
        "hand": {
          "label": "A mano",
          "sub": "note(\"[c3,eb3,g3]\")",
          "tag": "patrón"
        },
        "names": {
          "label": "Nombres de acorde",
          "sub": "chord(\"<Cm7 Fm7>\")",
          "tag": "patrón"
        },
        "voi": {
          "label": ".voicing()",
          "sub": "los nombres se vuelven notas",
          "tag": "función"
        },
        "out": {
          "label": "Altavoces",
          "sub": "3 notas a la vez",
          "tag": "audio"
        },
        "h3": {
          "label": "g3"
        },
        "h2": {
          "label": "eb3"
        },
        "h1": {
          "label": "c3"
        },
        "a4": {
          "label": "bb"
        },
        "a3": {
          "label": "g"
        },
        "a2": {
          "label": "eb"
        },
        "a1": {
          "label": "c"
        },
        "b4": {
          "label": "eb"
        },
        "b3": {
          "label": "c"
        },
        "b2": {
          "label": "ab"
        },
        "b1": {
          "label": "f"
        },
        "share": {
          "label": "Notas compartidas",
          "sub": "c y eb están en los dos acordes"
        }
      },
      "edges": {},
      "groups": {
        "g1": "ciclo 1 · Cm7",
        "g2": "ciclo 2 · Fm7"
      },
      "steps": [
        {
          "title": "Un acorde son varias notas a la vez",
          "text": [
            "Mara quiere armonía bajo su melodía. Un <b>acorde</b> son varias notas tocadas al mismo tiempo.",
            "Ya conoce la herramienta: una coma toca cosas en paralelo. <code>note(\"[c3,eb3,g3]\")</code> apila tres notas, y las tres suenan juntas durante todo el ciclo de 2 s."
          ],
          "metrics": [
            {
              "label": "Notas a la vez",
              "value": "3"
            },
            {
              "label": "Duran",
              "value": "2 s"
            }
          ],
          "flows": [
            "c3",
            "eb3"
          ]
        },
        {
          "title": "Los acordes tienen nombre",
          "text": [
            "Escribir cada nota se hace lento. Los músicos usan un <b>nombre de acorde</b>: una letra raíz más un tipo. Cm7 significa c, e bemol, g, b bemol. Fm7 significa f, a bemol, c, e bemol.",
            "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> nombra un acorde por ciclo: 2 s de Cm7 y luego 2 s de Fm7."
          ],
          "metrics": [
            {
              "label": "Cm7",
              "value": "c eb g bb"
            },
            {
              "label": "Fm7",
              "value": "f ab c eb"
            },
            {
              "label": "Loop",
              "value": "2 acordes = 4 s"
            }
          ]
        },
        {
          "title": ".voicing() convierte los nombres en notas",
          "text": [
            "Un nombre todavía no es un sonido. <code>.voicing()</code> busca cada nombre y entrega notas reales a los altavoces: las letras de Cm7 repartidas por el teclado, luego las letras de Fm7.",
            "Mara escribió dos nombres cortos. La <b>función voicing</b> eligió cada nota por ella."
          ],
          "takeaway": "chord() nombra el acorde. voicing() elige las notas.",
          "subs": {
            "out": "un acorde completo a la vez"
          },
          "metrics": [
            {
              "label": "Escrito",
              "value": "2 nombres"
            },
            {
              "label": "Suena",
              "value": "2 acordes completos"
            }
          ],
          "flows": [
            "Cm7",
            "c eb g bb"
          ]
        },
        {
          "title": "Mantiene las notas cerca",
          "text": [
            "El mismo acorde se puede ordenar de muchas formas, de grave a agudo. Cada forma de ordenarlo se llama <b>voicing</b>.",
            "Para cada acorde, <code>.voicing()</code> elige una disposición que se queda en la misma zona del teclado, como una pianista que apenas mueve la mano. Aquí es fácil: los dos acordes contienen c y e bemol."
          ],
          "metrics": [
            {
              "label": "Notas compartidas",
              "value": "c, eb"
            },
            {
              "label": "Saltos",
              "value": "pequeños"
            }
          ],
          "flows": [
            "Fm7",
            "notas cercanas"
          ]
        },
        {
          "title": "Los acordes de Mara",
          "text": [
            "Añade <code>.s(\"piano\")</code> y los acordes entran en el tema: Cm7 durante un ciclo, Fm7 durante el siguiente, dando vueltas cada 4 s.",
            "Para probar otra <b>progresión</b> (una fila de acordes) solo edita los nombres entre los corchetes angulares."
          ],
          "takeaway": "Escribe nombres de acorde. Deja que voicing() elija notas cercanas.",
          "subs": {
            "out": "acordes de piano"
          },
          "metrics": [
            {
              "label": "Cada acorde",
              "value": "2 s"
            },
            {
              "label": "Loop",
              "value": "4 s"
            }
          ],
          "flows": [
            "Cm7",
            "Fm7",
            "notas"
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué toca note(\"[c3,e3,g3] [f3,a3,c4]\") en un ciclo de 2 s?",
          "options": [
            "Dos acordes de tres notas, 1 s cada uno",
            "Seis notas una tras otra, 0,33 s cada una",
            "Las seis notas juntas durante 2 s",
            "Un acorde por ciclo, así que el loop dura 4 s"
          ],
          "why": "Las comas apilan notas al mismo tiempo, y los dos grupos entre corchetes son dos casillas seguidas: 2 s / 2 = 1 s por acorde."
        },
        {
          "q": "Mara escribe chord(\"<Cm7 Fm7 Gm7>\").voicing(). ¿Qué hace .voicing() por ella?",
          "options": [
            "Convierte cada nombre en notas, dispuestas para que los acordes queden cerca",
            "Toca las notas de cada acorde una tras otra",
            "Hace que los tres acordes suenen en el mismo ciclo"
          ],
          "why": "voicing() busca cada nombre de acorde y elige una disposición de sus notas en la misma zona del teclado, así que hace falta poco movimiento entre acordes. Los corchetes angulares siguen dando un acorde por ciclo."
        }
      ]
    }
});
