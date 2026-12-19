// Español: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "commas-stack-layers": {
      "title": "Una coma apila filas en un ciclo",
      "summary": "Mara arma un ritmo house con tres filas, bombo, clap y hi-hat, dentro de un solo texto. Cada fila ocupa el mismo ciclo de 2 s, así que quedan alineadas.",
      "nodes": {
        "k1": {
          "label": "bd",
          "sub": "en 0 s"
        },
        "k2": {
          "label": "bd",
          "sub": "en 0,5 s"
        },
        "k3": {
          "label": "bd",
          "sub": "en 1 s"
        },
        "k4": {
          "label": "bd",
          "sub": "en 1,5 s"
        },
        "c1": {
          "label": "cp",
          "sub": "en 0,5 s"
        },
        "c2": {
          "label": "cp",
          "sub": "en 1,5 s"
        },
        "h1": {
          "label": "hh",
          "sub": "en 0,25 s"
        },
        "h2": {
          "label": "hh",
          "sub": "en 0,75 s"
        },
        "h3": {
          "label": "hh",
          "sub": "en 1,25 s"
        },
        "h4": {
          "label": "hh",
          "sub": "en 1,75 s"
        },
        "bank": {
          "label": ".bank(\"RolandTR909\")",
          "sub": "un ajuste para las tres filas"
        }
      },
      "edges": {},
      "groups": {
        "gk": "bd*4 · bombo",
        "gc": "[~ cp]*2 · clap",
        "gh": "[~ hh]*4 · hi-hat"
      },
      "steps": [
        {
          "title": "Una fila: el bombo",
          "text": [
            "Mara empieza su ritmo house con <code>s(\"bd*4\")</code>: cuatro bombos por ciclo, uno cada 0,5 s. Ese pulso constante es el <b>beat</b>.",
            "Quiere un clap y hi-hats encima. Escritos después del bombo con espacios, harían cola detrás de él y compartirían su tiempo."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Filas",
              "value": "1"
            },
            {
              "label": "Golpes por ciclo",
              "value": "4"
            }
          ]
        },
        {
          "title": "Una coma empieza una segunda fila",
          "text": [
            "Escribe una <b>coma</b> y luego <code>[~ cp]*2</code>. Una coma significa \"al mismo tiempo\". Lo que sigue es una fila nueva que tiene todo el ciclo de 2 s para ella sola.",
            "La fila del clap es un silencio y un clap, tocados dos veces. Los claps empiezan en 0,5 s y 1,5 s."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Filas",
              "value": "2"
            },
            {
              "label": "Golpes por ciclo",
              "value": "6"
            }
          ]
        },
        {
          "title": "Una tercera fila para los hi-hats",
          "text": [
            "Otra coma y luego <code>[~ hh]*4</code>: un silencio de 0,25 s y un hi-hat de 0,25 s, cuatro veces.",
            "Los hi-hats empiezan en 0,25 s, 0,75 s, 1,25 s y 1,75 s. Eso es justo a medio camino entre dos bombos, el <b>contratiempo</b>."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Filas",
              "value": "3"
            },
            {
              "label": "Golpes por ciclo",
              "value": "10"
            }
          ]
        },
        {
          "title": "Las filas se alinean",
          "text": [
            "Cada fila divide los mismos 2 s por su cuenta, así que las filas van <b>sincronizadas</b>. Lee una columna hacia abajo: el primer clap y el segundo bombo empiezan los dos en 0,5 s.",
            "Los claps caen sobre los bombos 2 y 4. Los hi-hats llenan los huecos entre los bombos."
          ],
          "takeaway": "a, b toca a y b juntos. Cada lado se aprieta dentro del mismo ciclo.",
          "metrics": [
            {
              "label": "Bombo 2 + clap 1",
              "value": "0,5 s"
            },
            {
              "label": "Bombo 4 + clap 2",
              "value": "1,5 s"
            }
          ]
        },
        {
          "title": "Una cadena para todas las filas",
          "text": [
            "Las tres filas viven en un solo texto, así que son un solo patrón. Un método encadenado detrás llega a todas las filas.",
            "<code>.bank(\"RolandTR909\")</code> da al bombo, al clap y a los hi-hats el sonido de la misma caja de ritmos. Este es el <b>ritmo house</b> de Mara: 10 golpes por ciclo con una línea."
          ],
          "takeaway": "Los espacios ponen los sonidos uno tras otro. Las comas ponen las filas una encima de otra.",
          "metrics": [
            {
              "label": "Filas",
              "value": "3"
            },
            {
              "label": "Golpes por ciclo",
              "value": "10"
            },
            {
              "label": "Caja de ritmos",
              "value": "TR909"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Al tempo por defecto (ciclo = 2 s), ¿cuánto dura cada casilla de hi-hat en s(\"bd sd, hh hh hh\")?",
          "options": [
            "Unos 0,67 s: la fila de hi-hats divide el ciclo de 2 s entre sus 3 elementos",
            "0,4 s: cinco sonidos comparten el ciclo",
            "1 s: igual que bd y sd",
            "Unos 0,33 s: a la fila de hi-hats solo le toca medio ciclo"
          ],
          "why": "Cada lado de una coma tiene todo el ciclo para él solo. A dos elementos les toca 1 s a cada uno; a tres elementos, 2 s ÷ 3 ≈ 0,67 s a cada uno."
        },
        {
          "q": "Mara toca s(\"bd*2, hh*4\"). ¿Qué hi-hats empiezan en el mismo momento que un bombo?",
          "options": [
            "Los hi-hats 1 y 3, en 0 s y 1 s",
            "Los hi-hats 2 y 4, en 0,5 s y 1,5 s",
            "Los cuatro hi-hats",
            "Ninguno: una coma toca primero la fila del bombo y después la de hi-hats"
          ],
          "why": "Las dos filas comparten el ciclo de 2 s. Los bombos empiezan en 0 s y 1 s; los hi-hats en 0, 0,5, 1 y 1,5 s. El primer y el tercer hi-hat coinciden con los bombos."
        }
      ]
    },
    "dollar-sign-patterns": {
      "title": "$: da a cada parte su propia línea",
      "summary": "Mara escribe batería, bajo y melodía en tres líneas y solo oye una. Con $: delante, las tres suenan juntas, y _$: silencia una sin borrarla.",
      "nodes": {
        "editor": {
          "label": "Editor de código",
          "sub": "tres líneas",
          "tag": "REPL"
        },
        "drums": {
          "label": "Batería",
          "sub": "ignorada",
          "tag": "patrón"
        },
        "bass": {
          "label": "Bajo",
          "sub": "ignorada",
          "tag": "patrón"
        },
        "mel": {
          "label": "Melodía",
          "sub": "la última línea: suena",
          "tag": "patrón"
        },
        "out": {
          "label": "Altavoces",
          "sub": "solo la melodía",
          "tag": "audio"
        },
        "signs": {
          "label": "Dos signos",
          "sub": "$: tocar · _$: silenciar"
        }
      },
      "edges": {
        "e-d": "línea 1",
        "e-b": "línea 2",
        "e-m": "línea 3"
      },
      "steps": [
        {
          "title": "Tres líneas, un sonido",
          "text": [
            "Mara escribe su batería, su bajo y su melodía en tres líneas y pulsa Ctrl+Enter. Solo oye la melodía de piano.",
            "Esta es la <b>trampa de la última línea</b>. Cuando hay varios patrones sueltos seguidos, Strudel solo toca el último. Las dos líneas de arriba se descartan."
          ],
          "metrics": [
            {
              "label": "Líneas escritas",
              "value": "3"
            },
            {
              "label": "Líneas que suenan",
              "value": "1"
            }
          ],
          "flows": [
            null,
            "melodía"
          ]
        },
        {
          "title": "$: delante de cada línea",
          "text": [
            "Pone <b>$:</b> delante de cada patrón. El signo de dólar y los dos puntos le dicen a Strudel: toca este también, junto a los demás.",
            "Ahora tres patrones corren a la vez. Comparten el mismo reloj, así que todos empiezan su ciclo en el mismo momento."
          ],
          "takeaway": "Un $: por parte. Sin él, solo suena el último patrón.",
          "subs": {
            "drums": "$: 10 golpes por ciclo",
            "bass": "$: 4 notas por ciclo",
            "mel": "$: 4 notas por ciclo",
            "out": "las tres partes",
            "editor": "tres líneas con $:"
          },
          "labels": {
            "e-d": "$:",
            "e-b": "$:",
            "e-m": "$:"
          },
          "metrics": [
            {
              "label": "Líneas escritas",
              "value": "3"
            },
            {
              "label": "Líneas que suenan",
              "value": "3"
            }
          ],
          "flows": [
            "batería",
            "bajo",
            "melodía"
          ]
        },
        {
          "title": "_$: silencia una parte",
          "text": [
            "En mitad de su set, Mara quiere que el bajo desaparezca un rato. Escribe un guion bajo delante: <code>_$:</code>, y pulsa Ctrl+Enter.",
            "La línea queda <b>silenciada</b>. Su código sigue en el editor, listo para volver. La batería y la melodía siguen sonando."
          ],
          "subs": {
            "bass": "_$: silenciado, no borrado",
            "out": "batería + melodía"
          },
          "labels": {
            "e-b": "_$:"
          },
          "metrics": [
            {
              "label": "Líneas escritas",
              "value": "3"
            },
            {
              "label": "Líneas que suenan",
              "value": "2"
            }
          ],
          "flows": [
            "_$:",
            null,
            null
          ]
        },
        {
          "title": "Borra el guion bajo: vuelve el bajo",
          "text": [
            "Dieciséis ciclos después, que son 32 s, quita el guion bajo y pulsa Ctrl+Enter. El bajo vuelve <b>a tiempo</b> con el resto, porque todos los patrones siguen el mismo reloj.",
            "Un carácter fuera, un carácter dentro. Así crea tensión y alivio quien hace live coding."
          ],
          "subs": {
            "bass": "$: 4 notas por ciclo",
            "out": "las tres partes"
          },
          "labels": {
            "e-b": "$:"
          },
          "metrics": [
            {
              "label": "Silenciado durante",
              "value": "16 ciclos = 32 s"
            },
            {
              "label": "Líneas que suenan",
              "value": "3"
            }
          ],
          "flows": [
            "$:",
            "bajo"
          ]
        },
        {
          "title": "Una línea por parte",
          "text": [
            "De aquí en adelante, el tema de Mara es una lista de líneas <code>$:</code>: batería, bajo, melodía y, más tarde, acordes. Cada línea es una <b>parte</b> que puede cambiar o silenciar por separado.",
            "Edita una línea, pulsa Ctrl+Enter, y las otras partes siguen sonando como estaban."
          ],
          "takeaway": "$: toca un patrón junto a los demás. _$: lo silencia y conserva el código.",
          "metrics": [
            {
              "label": "Partes",
              "value": "3"
            },
            {
              "label": "Para silenciar una",
              "value": "1 carácter"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Un amigo escribe dos líneas sin nada delante: s(\"bd*4\") y, debajo, note(\"c2 g2\"). ¿Qué suena tras Ctrl+Enter?",
          "options": [
            "Solo las notas c2 y g2: gana el último patrón",
            "Solo el bombo: gana el primer patrón",
            "Los dos, el bombo y las notas juntos",
            "Nada: dos patrones sin $: son un error"
          ],
          "why": "Sin $: solo se toca el último patrón. Pon $: delante de cada línea para oír los dos."
        },
        {
          "q": "Mara quiere silenciar la batería para un breakdown y recuperarla después con una sola tecla. ¿Cuál es la mejor jugada?",
          "options": [
            "Cambiar el $: de la línea de batería por _$: y pulsar Ctrl+Enter",
            "Borrar la línea de batería y volver a escribirla después",
            "Pulsar Ctrl+. y luego Ctrl+Enter cuando deba volver la batería",
            "Cambiar cada nombre de tambor del texto por ~"
          ],
          "why": "_$: silencia un patrón y conserva su código, así que una tecla lo trae de vuelta. Ctrl+. pararía todas las partes."
        }
      ]
    },
    "euclid-spreads-hits-evenly": {
      "title": "Los paréntesis reparten los golpes",
      "summary": "Mara quiere tres bombos en un compás que no suenen cuadrados. bd(3,8) reparte 3 golpes en 8 pasos por ella, y cambiar un número da un ritmo nuevo.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
        },
        "a1": {
          "label": "bd",
          "sub": "paso 1"
        },
        "a2": {
          "label": "~",
          "sub": "paso 2"
        },
        "a3": {
          "label": "~",
          "sub": "paso 3"
        },
        "a4": {
          "label": "bd",
          "sub": "paso 4"
        },
        "a5": {
          "label": "~",
          "sub": "paso 5"
        },
        "a6": {
          "label": "~",
          "sub": "paso 6"
        },
        "a7": {
          "label": "bd",
          "sub": "paso 7"
        },
        "a8": {
          "label": "~",
          "sub": "paso 8"
        },
        "b1": {
          "label": "hh",
          "sub": "paso 1"
        },
        "b2": {
          "label": "~",
          "sub": "paso 2"
        },
        "b3": {
          "label": "hh",
          "sub": "paso 3"
        },
        "b4": {
          "label": "hh",
          "sub": "paso 4"
        },
        "b5": {
          "label": "~",
          "sub": "paso 5"
        },
        "b6": {
          "label": "hh",
          "sub": "paso 6"
        },
        "b7": {
          "label": "hh",
          "sub": "paso 7"
        },
        "b8": {
          "label": "~",
          "sub": "paso 8"
        },
        "names": {
          "label": "Ritmos antiguos, nombres cortos",
          "sub": "(3,8): tresillo · (5,8): cinquillo, los dos de Cuba"
        }
      },
      "edges": {
        "g1": "3 pasos",
        "g2": "3 pasos"
      },
      "groups": {
        "ga": "bombo · 8 pasos de 0,25 s",
        "gb": "hi-hat · 8 pasos de 0,25 s"
      },
      "steps": [
        {
          "title": "Tres bombos, escritos a mano",
          "text": [
            "Cuatro bombos por compás suenan cuadrados. Mara quiere tres, espaciados para que el ritmo empuje hacia delante. Divide el ciclo en 8 <b>pasos</b> de 0,25 s y escribe cada uno.",
            "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> funciona, pero tiene que contar silencios, y un descuido rompe el ritmo."
          ],
          "metrics": [
            {
              "label": "Pasos",
              "value": "8"
            },
            {
              "label": "Cada paso",
              "value": "0,25 s"
            },
            {
              "label": "Elementos escritos",
              "value": "8"
            }
          ]
        },
        {
          "title": "bd(3,8) escribe lo mismo",
          "text": [
            "Unos paréntesis después de un sonido crean un <b>ritmo euclidiano</b>. El primer número es cuántos golpes, el segundo es cuántos pasos.",
            "<code>bd(3,8)</code> significa: 3 bombos, repartidos en 8 pasos. Strudel coloca los silencios. El resultado es el patrón que escribió a mano."
          ],
          "subs": {
            "pat": "\"bd(3,8)\""
          },
          "metrics": [
            {
              "label": "Golpes",
              "value": "3"
            },
            {
              "label": "Pasos",
              "value": "8"
            },
            {
              "label": "Cada paso",
              "value": "0,25 s"
            }
          ]
        },
        {
          "title": "Tan parejo como caben 3 en 8",
          "text": [
            "Ocho pasos no se pueden cortar en tres partes iguales. Así que los golpes se reparten <b>lo más parejo posible</b>: los espacios son de 3 pasos, 3 pasos y 2 pasos.",
            "Los bombos empiezan en 0 s, 0,75 s y 1,5 s. Ese último espacio corto es lo que hace que el ritmo empuje hacia delante."
          ],
          "takeaway": "x(golpes, pasos): los golpes se reparten en los pasos lo más parejo que se puede.",
          "subs": {
            "a1": "en 0 s",
            "a4": "en 0,75 s",
            "a7": "en 1,5 s"
          },
          "metrics": [
            {
              "label": "Espacios",
              "value": "3 + 3 + 2 pasos"
            },
            {
              "label": "En segundos",
              "value": "0,75 + 0,75 + 0,5"
            }
          ]
        },
        {
          "title": "Cambia un número, sale un ritmo nuevo",
          "text": [
            "Para el hi-hat añade una coma y <code>hh(5,8)</code>: 5 golpes en los mismos 8 pasos. Caen en los pasos 1, 3, 4, 6 y 7.",
            "Las dos filas usan la misma <b>rejilla de pasos</b> de 0,25 s, así que bombo y hi-hat encajan. Cada bombo tiene un hi-hat encima."
          ],
          "subs": {
            "pat": "\"bd(3,8), hh(5,8)\""
          },
          "metrics": [
            {
              "label": "Bombo",
              "value": "3 de 8 pasos"
            },
            {
              "label": "Hi-hat",
              "value": "5 de 8 pasos"
            },
            {
              "label": "Golpes por ciclo",
              "value": "8"
            }
          ]
        },
        {
          "title": "Una notación corta, muchos ritmos clásicos",
          "text": [
            "Estos patrones son mucho más antiguos que los ordenadores. Tres sobre ocho es el <b>tresillo</b> cubano; cinco sobre ocho es el cinquillo.",
            "Muchos ritmos tradicionales de todo el mundo resultan ser cierto número de golpes repartidos de forma pareja en cierto número de pasos. Mara puede probarlos cambiando dos números."
          ],
          "takeaway": "Elige cuántos golpes y cuántos pasos. Strudel los espacia por ti.",
          "metrics": [
            {
              "label": "(3,8)",
              "value": "tresillo"
            },
            {
              "label": "(5,8)",
              "value": "cinquillo"
            },
            {
              "label": "Números escritos",
              "value": "2 por ritmo"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Al tempo por defecto (ciclo = 2 s), ¿cuándo empiezan los dos claps de s(\"cp(2,8)\")?",
          "options": [
            "En 0 s y 1 s: pasos 1 y 5, lo más separados posible",
            "En 0 s y 0,25 s: los dos primeros pasos",
            "En 0,5 s y 1,5 s: en los pulsos 2 y 4",
            "En 0 s y 2 s: uno en cada límite de ciclo"
          ],
          "why": "Dos golpes repartidos de forma pareja en 8 pasos quedan a 4 pasos de distancia. Cada paso dura 0,25 s, así que los claps empiezan en 0 s y 1 s."
        },
        {
          "q": "¿Qué patrón tiene sus bombos en los mismos momentos que s(\"bd(4,8)\")?",
          "options": [
            "s(\"bd*4\"): un bombo cada 0,5 s",
            "s(\"bd*8\"): un bombo en cada paso",
            "s(\"bd(3,8)\") con un bombo extra al final",
            "s(\"[bd bd bd bd] ~\"): cuatro bombos en la primera mitad"
          ],
          "why": "Cuatro golpes repartidos de forma pareja en 8 pasos caen cada dos pasos: 0, 0,5, 1 y 1,5 s. Es el mismo tiempo que cuatro bombos iguales."
        }
      ]
    }
});
