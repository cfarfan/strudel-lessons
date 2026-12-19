// Español: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "fast-and-slow-take-patterns": {
      "title": "fast y slow cambian la velocidad de todo el patrón",
      "summary": "Mara acelera y frena su loop de batería con una sola llamada, y luego descubre que el número de dentro de la llamada también puede ser un patrón.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "s(\"bd hh sd hh\")"
        },
        "fn": {
          "label": "Función",
          "sub": ".fast(2)",
          "tag": "función"
        },
        "a0": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "a1": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "a2": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "a3": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "f0": {
          "label": "bd"
        },
        "f1": {
          "label": "hh"
        },
        "f2": {
          "label": "sd"
        },
        "f3": {
          "label": "hh"
        },
        "f4": {
          "label": "bd"
        },
        "f5": {
          "label": "hh"
        },
        "f6": {
          "label": "sd"
        },
        "f7": {
          "label": "hh"
        },
        "s0": {
          "label": "bd",
          "sub": "1 s"
        },
        "s1": {
          "label": "hh",
          "sub": "1 s"
        },
        "p0": {
          "label": "bd"
        },
        "p1": {
          "label": "hh"
        },
        "p2": {
          "label": "sd"
        },
        "p3": {
          "label": "hh"
        },
        "p4": {
          "label": "bd"
        },
        "p5": {
          "label": "hh"
        },
        "p6": {
          "label": "sd"
        },
        "p7": {
          "label": "hh"
        },
        "rule": {
          "label": "Casi cualquier argumento puede ser un patrón",
          "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
        }
      },
      "edges": {
        "p-f": "todo el patrón"
      },
      "groups": {
        "g1": "un ciclo = 2 s",
        "g2": "los mismos 2 s, con .fast(2)",
        "g3": "los mismos 2 s, con .slow(2)",
        "g4": "el ciclo siguiente = 2 s"
      },
      "steps": [
        {
          "title": "El loop a velocidad normal",
          "text": [
            "El loop básico de batería de Mara tiene 4 golpes en un ciclo de 2 segundos, así que a cada golpe le tocan 0,5 s.",
            "Para la subida de su set quiere el mismo loop a otra velocidad, sin volver a escribirlo. Eso lo hace una <b>función de patrón</b>: toma un patrón entero y devuelve uno cambiado."
          ],
          "metrics": [
            {
              "label": "Golpes en 2 s",
              "value": "4"
            },
            {
              "label": "Un golpe",
              "value": "0,5 s"
            }
          ]
        },
        {
          "title": ".fast(2): el ciclo cabe dos veces",
          "text": [
            "Añade <code>.fast(2)</code> al final de la línea. <b>fast</b> aprieta todo el patrón para que suene 2 veces en un ciclo.",
            "Los mismos 2 segundos ahora tienen 8 golpes de 0,25 s cada uno: bd hh sd hh, bd hh sd hh."
          ],
          "metrics": [
            {
              "label": "Golpes en 2 s",
              "value": "8"
            },
            {
              "label": "Un golpe",
              "value": "0,25 s"
            }
          ],
          "flows": [
            "bd hh sd hh",
            null
          ]
        },
        {
          "title": ".slow(2): el ciclo tarda el doble",
          "text": [
            "<b>slow</b> hace lo contrario. Con <code>.slow(2)</code> los 4 golpes se reparten en 2 ciclos, que son 4 segundos.",
            "Ahora cada golpe dura 1 s. En los primeros 2 segundos solo oyes bd y hh. El sd y el último hh llegan en los 2 segundos siguientes."
          ],
          "subs": {
            "fn": ".slow(2)"
          },
          "metrics": [
            {
              "label": "Golpes en 2 s",
              "value": "2"
            },
            {
              "label": "Un golpe",
              "value": "1 s"
            }
          ],
          "flows": [
            "bd hh sd hh",
            null
          ]
        },
        {
          "title": "El número puede ser un patrón",
          "text": [
            "Ahora escribe <code>.fast(\"&lt;1 2&gt;\")</code>. Los corchetes angulares dan un valor por ciclo, así que la propia velocidad es un <b>argumento con patrón</b>.",
            "Primer ciclo: velocidad 1, 4 golpes. Ciclo siguiente: velocidad 2, 8 golpes. Luego vuelve a empezar. Cada 4 segundos oye 12 golpes."
          ],
          "subs": {
            "fn": ".fast(\"<1 2>\")"
          },
          "metrics": [
            {
              "label": "Ciclo 1",
              "value": "4 golpes"
            },
            {
              "label": "Ciclo 2",
              "value": "8 golpes"
            },
            {
              "label": "Cada 4 s",
              "value": "12 golpes"
            }
          ],
          "flows": [
            null,
            "<1 2>",
            null
          ]
        },
        {
          "title": "Esto funciona casi en todas partes",
          "text": [
            "Esta es una <b>regla general de Strudel</b>: donde una función acepta un número, casi siempre acepta también un patrón de números.",
            "Así que <code>.slow(\"&lt;1 2&gt;\")</code> funciona, y también <code>.lpf(\"&lt;400 2000&gt;\")</code> de las lecciones del filtro. Una línea de código puede cambiar sola de un ciclo a otro."
          ],
          "takeaway": "fast y slow cambian todo el patrón. Su argumento, como casi cualquier argumento, puede ser un patrón."
        }
      ],
      "quiz": [
        {
          "q": "Mara toca s(\"bd sd\").fast(\"<1 3>\"). ¿Cuántos golpes oye en el segundo ciclo?",
          "options": [
            "6",
            "2",
            "3",
            "8"
          ],
          "why": "\"<1 3>\" da un valor por ciclo. En el segundo ciclo la velocidad es 3, así que los 2 golpes suenan 3 veces: 6 golpes en 2 s."
        },
        {
          "q": "Toca s(\"bd hh sd hh\").slow(4). ¿Cuánto dura cada golpe?",
          "options": [
            "2 s",
            "0,5 s",
            "1 s",
            "0,125 s"
          ],
          "why": "slow(4) estira el ciclo de 2 s a 8 s. Los 4 golpes se reparten esos 8 s a partes iguales: 2 s cada uno."
        }
      ]
    },
    "rev-and-jux": {
      "title": "jux toca una copia cambiada en el otro oído",
      "summary": "Mara invierte una línea de cuatro notas con rev, y luego usa jux para dejar el original en el altavoz izquierdo y la copia invertida en el derecho.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "\"c3 eb3 g3 bb3\""
        },
        "fn": {
          "label": "Función",
          "sub": ".rev()",
          "tag": "función"
        },
        "a0": {
          "label": "c3",
          "sub": "0 s"
        },
        "a1": {
          "label": "eb3",
          "sub": "0,5 s"
        },
        "a2": {
          "label": "g3",
          "sub": "1 s"
        },
        "a3": {
          "label": "bb3",
          "sub": "1,5 s"
        },
        "b0": {
          "label": "bb3",
          "sub": "0 s"
        },
        "b1": {
          "label": "g3",
          "sub": "0,5 s"
        },
        "b2": {
          "label": "eb3",
          "sub": "1 s"
        },
        "b3": {
          "label": "c3",
          "sub": "1,5 s"
        },
        "spkL": {
          "label": "Altavoz izquierdo",
          "sub": "como está escrito",
          "tag": "audio"
        },
        "spkR": {
          "label": "Altavoz derecho",
          "sub": "copia invertida",
          "tag": "audio"
        },
        "rule": {
          "label": ".jux(f)",
          "sub": "izquierda: el patrón · derecha: f aplicada a una copia"
        }
      },
      "edges": {
        "p-f": "cada ciclo"
      },
      "groups": {
        "g1": "como está escrito: un ciclo = 2 s",
        "g2": "invertido: los mismos 2 s"
      },
      "steps": [
        {
          "title": "Una línea, igual en los dos oídos",
          "text": [
            "Mara toca cuatro notas de un acorde de C menor 7, una tras otra: c3, eb3, g3, bb3. Empieza una cada 0,5 s.",
            "Los dos altavoces reciben exactamente el mismo sonido, así que la línea queda en el centro. Eso se llama <b>mono</b>, y durante 20 minutos suena plano."
          ],
          "metrics": [
            {
              "label": "Notas por ciclo",
              "value": "4"
            },
            {
              "label": "Una cada",
              "value": "0,5 s"
            }
          ]
        },
        {
          "title": ".rev() toca cada ciclo al revés",
          "text": [
            "Primera herramienta: <b>rev</b>, abreviatura de reverse (invertir). Con <code>.rev()</code> cada ciclo se toca desde el final hasta el principio.",
            "c3 eb3 g3 bb3 se vuelve bb3 g3 eb3 c3. Siguen siendo 4 notas, separadas 0,5 s, en los mismos 2 segundos. Solo se invierte el orden dentro del ciclo."
          ],
          "metrics": [
            {
              "label": "Como está escrito",
              "value": "c3 eb3 g3 bb3"
            },
            {
              "label": "Invertido",
              "value": "bb3 g3 eb3 c3"
            }
          ],
          "flows": [
            "c3 eb3 g3 bb3",
            null
          ]
        },
        {
          "title": ".jux(rev): original a la izquierda, invertido a la derecha",
          "text": [
            "Con <code>.rev()</code> solo, el original desaparece. Mara quiere los dos, así que escribe <code>.jux(rev)</code>.",
            "<b>jux</b> hace una copia del patrón, aplica la función a la copia y manda las dos a altavoces distintos: el original a la izquierda, la copia cambiada a la derecha."
          ],
          "subs": {
            "fn": ".jux(rev)"
          },
          "labels": {
            "p-f": "una copia"
          },
          "flows": [
            "una copia",
            null,
            null,
            null
          ]
        },
        {
          "title": "Cada oído oye una nota distinta",
          "text": [
            "Mira un momento concreto. En 0 s el altavoz izquierdo toca c3 mientras el derecho toca bb3. En 0,5 s es eb3 contra g3.",
            "Los dos oídos nunca reciben lo mismo al mismo tiempo, y el cerebro oye esa diferencia como espacio. Esto es <b>amplitud estéreo</b>, con una sola llamada extra."
          ],
          "takeaway": "Mismas notas, distinto orden en cada oído: la línea suena amplia.",
          "metrics": [
            {
              "label": "En 0 s",
              "value": "c3 | bb3"
            },
            {
              "label": "En 0,5 s",
              "value": "eb3 | g3"
            },
            {
              "label": "En 1 s",
              "value": "g3 | eb3"
            }
          ]
        },
        {
          "title": "jux recibe una función, no un resultado",
          "text": [
            "Fíjate en que escribió <code>rev</code> sin paréntesis. Le entrega a jux la función misma, y jux decide dónde usarla: solo en la copia de la derecha.",
            "Una función que se entrega así a otra función se llama <b>callback</b>. La siguiente lección usa el mismo truco con tus propias funciones pequeñas."
          ],
          "takeaway": "rev invierte cada ciclo. jux(rev) deja el original a la izquierda y pone la copia invertida a la derecha."
        }
      ],
      "quiz": [
        {
          "q": "Mara toca s(\"bd hh sd cp\").jux(rev). ¿Qué sonido empieza cada ciclo en el altavoz derecho?",
          "options": [
            "cp",
            "bd",
            "sd",
            "Nada: el altavoz derecho está en silencio"
          ],
          "why": "jux manda la copia cambiada a la derecha. rev toca el ciclo al revés, así que el lado derecho hace cp sd hh bd mientras el izquierdo hace bd hh sd cp."
        },
        {
          "q": "Cambia .jux(rev) por .rev() en la misma línea. ¿Qué cambia?",
          "options": [
            "Ahora los dos altavoces tocan la línea invertida y el original desaparece",
            "Nada: las dos son lo mismo",
            "El altavoz izquierdo se queda en silencio",
            "La línea suena el doble de rápido"
          ],
          "why": ".rev() reemplaza el patrón por su versión invertida. jux es la parte que conserva el original y separa las dos por altavoz."
        }
      ]
    },
    "off-adds-a-shifted-copy": {
      "title": "off añade una copia tardía y cambiada",
      "summary": "Mara le da a una línea de cuatro notas un eco que llega 0,25 s después y 7 semitonos más arriba, con una sola llamada a off.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "\"c3 eb3 g3 bb3\""
        },
        "fn": {
          "label": "Función",
          "sub": ".off(1/8, …)",
          "tag": "función"
        },
        "a0": {
          "label": "c3",
          "sub": "0 s"
        },
        "a1": {
          "label": "eb3",
          "sub": "0,5 s"
        },
        "a2": {
          "label": "g3",
          "sub": "1 s"
        },
        "a3": {
          "label": "bb3",
          "sub": "1,5 s"
        },
        "c0": {
          "label": "c3",
          "sub": "0,25 s"
        },
        "c1": {
          "label": "eb3",
          "sub": "0,75 s"
        },
        "c2": {
          "label": "g3",
          "sub": "1,25 s"
        },
        "c3": {
          "label": "bb3",
          "sub": "1,75 s"
        },
        "d0": {
          "label": "g3",
          "sub": "0,25 s"
        },
        "d1": {
          "label": "bb3",
          "sub": "0,75 s"
        },
        "d2": {
          "label": "d4",
          "sub": "1,25 s"
        },
        "d3": {
          "label": "f4",
          "sub": "1,75 s"
        },
        "out": {
          "label": "Altavoces",
          "sub": "línea + copia",
          "tag": "audio"
        },
        "rule": {
          "label": ".off(cuán tarde, qué hacer con la copia)",
          "sub": ".off(1/4, x => x.add(12)): 0,5 s después, una octava más arriba"
        }
      },
      "edges": {
        "p-f": "una copia"
      },
      "groups": {
        "g1": "la línea: un ciclo = 2 s",
        "g2": "la copia: 0,25 s después"
      },
      "steps": [
        {
          "title": "Una línea que necesita respuesta",
          "text": [
            "La línea de Mara son cuatro notas, c3 eb3 g3 bb3, una cada 0,5 s. Es correcta y un poco desnuda.",
            "Quiere un <b>eco</b>: que a cada nota le responda una segunda nota un momento después. Escribir un segundo patrón a mano serviría, pero hay un camino más corto."
          ],
          "metrics": [
            {
              "label": "Notas por ciclo",
              "value": "4"
            },
            {
              "label": "Una cada",
              "value": "0,5 s"
            }
          ]
        },
        {
          "title": "off: una copia, desplazada más tarde",
          "text": [
            "<b>off</b> copia el patrón, mueve la copia más tarde en el tiempo y la toca encima del original.",
            "Su primer argumento dice cuánto retraso, en ciclos. 1/8 de un ciclo de 2 s son 0,25 s, así que la copia de c3 empieza en 0,25 s, la copia de eb3 en 0,75 s, y así."
          ],
          "metrics": [
            {
              "label": "Desplazamiento",
              "value": "1/8 de ciclo"
            },
            {
              "label": "En segundos",
              "value": "0,25 s"
            }
          ],
          "flows": [
            "c3 eb3 g3 bb3",
            null
          ]
        },
        {
          "title": "x => … dice qué hacer con la copia",
          "text": [
            "El segundo argumento es una función pequeña. <code>x =&gt; x.add(7)</code> se lee: llama x a la copia y devuelve x con 7 sumado. Esta forma corta es una <b>función flecha</b>.",
            "Sumar 7 a una nota la sube 7 semitonos. La copia se vuelve g3 bb3 d4 f4."
          ],
          "subs": {
            "fn": ".off(1/8, x => x.add(7))"
          },
          "metrics": [
            {
              "label": "c3 + 7",
              "value": "g3"
            },
            {
              "label": "eb3 + 7",
              "value": "bb3"
            },
            {
              "label": "g3 + 7",
              "value": "d4"
            },
            {
              "label": "bb3 + 7",
              "value": "f4"
            }
          ],
          "flows": [
            "+7"
          ]
        },
        {
          "title": "La línea y la copia suenan juntas",
          "text": [
            "Los altavoces reciben las dos capas. La copia cae justo entre las notas de la línea, así que empieza una nota nueva cada 0,25 s: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
            "Dos líneas que encajan así en los huecos de la otra <b>se entrelazan</b>. Mara escribió cuatro notas y oye ocho."
          ],
          "takeaway": "off = el patrón, más una copia que llega tarde y cambiada.",
          "metrics": [
            {
              "label": "Notas escritas",
              "value": "4"
            },
            {
              "label": "Notas que suenan por ciclo",
              "value": "8"
            }
          ],
          "flows": [
            "la línea",
            "la copia"
          ]
        },
        {
          "title": "Dos perillas: cuán tarde y qué cambio",
          "text": [
            "Puedes cambiar los dos argumentos. <code>.off(1/4, x =&gt; x.add(12))</code> responde 0,5 s después y una octava más arriba.",
            "La función puede hacer todo lo que puede hacer un patrón. Eso convierte a off en una <b>herramienta de capas</b> general: una línea de código, dos voces."
          ],
          "takeaway": "off(tiempo, x =&gt; …): tiempo es el retraso en ciclos, la función es el cambio a la copia."
        }
      ],
      "quiz": [
        {
          "q": "Mara toca note(\"c3 g3\".off(1/4, x => x.add(12))). ¿Cuándo empieza la copia de la primera nota y qué nota es?",
          "options": [
            "En 0,5 s, c4",
            "En 0,25 s, c4",
            "En 0,5 s, g3",
            "En 0 s, c4"
          ],
          "why": "El primer argumento es el retraso en ciclos: 1/4 de 2 s son 0,5 s. La función suma 12 semitonos, una octava: c3 se vuelve c4."
        },
        {
          "q": "En .off(1/8, x => x.add(7)), ¿qué es x?",
          "options": [
            "La copia del patrón que off está a punto de desplazar",
            "El número 7",
            "El retraso, 1/8 de ciclo",
            "Los altavoces"
          ],
          "why": "off le entrega una copia del patrón a tu función. x es solo el nombre que le das a esa copia; lo que devuelve la función es lo que suena más tarde."
        }
      ]
    }
});
