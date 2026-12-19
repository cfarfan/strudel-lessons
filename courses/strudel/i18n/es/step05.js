// Español: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "note-names-and-numbers": {
      "title": "Letras y números nombran las mismas teclas",
      "summary": "Mara necesita una línea de bajo, así que aprende las dos formas de nombrar una tecla de piano en Strudel: una letra con una octava, o un número donde +1 es la tecla siguiente y +12 es una octava más arriba.",
      "nodes": {
        "editor": {
          "label": "Editor de código",
          "sub": "note(\"c3 eb3 g3\")",
          "tag": "REPL"
        },
        "n1": {
          "label": "c3",
          "sub": "0,67 s"
        },
        "n2": {
          "label": "eb3",
          "sub": "0,67 s"
        },
        "n3": {
          "label": "g3",
          "sub": "0,67 s"
        },
        "out": {
          "label": "Altavoces",
          "sub": "tres alturas",
          "tag": "audio"
        },
        "a3": {
          "label": "a3",
          "sub": "57 · 220 Hz"
        },
        "a4": {
          "label": "a4",
          "sub": "69 · 440 Hz"
        },
        "a5": {
          "label": "a5",
          "sub": "81 · 880 Hz"
        },
        "b1": {
          "label": "c2",
          "sub": "36"
        },
        "b2": {
          "label": "c3",
          "sub": "48"
        },
        "b3": {
          "label": "eb2",
          "sub": "39"
        },
        "b4": {
          "label": "g2",
          "sub": "43"
        },
        "rule": {
          "label": "Cómo leer una nota",
          "sub": "letra, luego b (bemol) o # (sostenido), luego la octava"
        }
      },
      "edges": {
        "a-a": "+12",
        "a-b": "+12"
      },
      "groups": {
        "cyc": "un ciclo = 2 s"
      },
      "steps": [
        {
          "title": "Una línea de bajo necesita altura",
          "text": [
            "La batería de Mara ya suena. Ahora quiere una línea de bajo, y un nombre de tambor como <code>bd</code> no tiene altura que elegir.",
            "<code>note(\"c3 eb3 g3\")</code> toca tres <b>notas</b>: cada una es una tecla del piano. Tres notas comparten el ciclo de 2 s, así que cada una dura unos 0,67 s."
          ],
          "metrics": [
            {
              "label": "Notas por ciclo",
              "value": "3"
            },
            {
              "label": "Cada nota",
              "value": "0,67 s"
            }
          ],
          "flows": [
            "c3 eb3 g3",
            "altura"
          ]
        },
        {
          "title": "Una letra y luego una octava",
          "text": [
            "Un nombre de nota es una letra de la a a la g (c es do, d es re y así) y luego un número: la <b>octava</b>, que dice qué tan agudo en el piano. <code>c3</code> es el c de la octava 3.",
            "Una <code>b</code> después de la letra significa bemol, una tecla más abajo: <code>eb3</code> es e bemol (mi bemol). Un <code>#</code> significa sostenido, una tecla más arriba."
          ],
          "subs": {
            "n1": "c",
            "n2": "e bemol",
            "n3": "g"
          },
          "metrics": [
            {
              "label": "Octava",
              "value": "3"
            },
            {
              "label": "eb",
              "value": "e bemol"
            }
          ]
        },
        {
          "title": "Cada tecla también tiene un número",
          "text": [
            "Las mismas teclas tienen números, llamados <b>números MIDI</b>: c3 es 48, eb3 es 51, g3 es 55. <code>note(\"48 51 55\")</code> toca exactamente las mismas tres notas.",
            "Sumar 1 pasa a la tecla siguiente del piano, contando las negras. De c3 a eb3 hay 3 teclas: 48 + 3 = 51."
          ],
          "takeaway": "Letras o números: dos nombres para las mismas teclas.",
          "subs": {
            "editor": "note(\"48 51 55\")",
            "n1": "48",
            "n2": "51",
            "n3": "55",
            "rule": "número + 1 = la tecla siguiente del piano, contando las negras"
          },
          "metrics": [
            {
              "label": "c3",
              "value": "48"
            },
            {
              "label": "eb3",
              "value": "48 + 3 = 51"
            },
            {
              "label": "g3",
              "value": "48 + 7 = 55"
            }
          ],
          "flows": [
            "48 51 55"
          ]
        },
        {
          "title": "+12 es una octava: el doble de frecuencia",
          "text": [
            "Suma 12 y caes en la misma letra, una octava más arriba. La nota a3 es el número 57, a4 es 69, a5 es 81.",
            "Cada nota es una vibración con una <b>frecuencia</b>, contada en Hz (veces por segundo). Una octava más arriba la duplica: 220 Hz, 440 Hz, 880 Hz."
          ],
          "subs": {
            "rule": "+12 = una octava más arriba = el doble de frecuencia"
          },
          "metrics": [
            {
              "label": "a3",
              "value": "220 Hz"
            },
            {
              "label": "a4",
              "value": "440 Hz"
            },
            {
              "label": "a5",
              "value": "880 Hz"
            }
          ]
        },
        {
          "title": "Sin octava escrita es la octava 3",
          "text": [
            "Mara se pone perezosa y escribe <code>note(\"c eb g\")</code>, sin octavas. Suena igual que antes.",
            "Una letra sola recibe la <b>octava por defecto</b>, que es la 3. Así que <code>c</code> es c3, el número 48. Solo escribe la octava cuando quiere otra."
          ],
          "subs": {
            "editor": "note(\"c eb g\")",
            "n1": "c = c3",
            "n2": "eb = eb3",
            "n3": "g = g3",
            "rule": "sin octava escrita = octava 3"
          },
          "flows": [
            "c eb g"
          ]
        },
        {
          "title": "La línea de bajo de Mara",
          "text": [
            "Un bajo vive en lo grave, así que Mara escribe <code>note(\"c2 c3 eb2 g2\")</code>. Cuatro notas, 0,5 s cada una.",
            "Las dos primeras son la misma letra a una octava de distancia: c2 es 36 y c3 es 48, un salto de 12. Ese <b>salto de octava</b> le da rebote a la línea."
          ],
          "takeaway": "Letra + octava, o un número. +1 es la tecla siguiente, +12 es una octava más arriba.",
          "subs": {
            "editor": "note(\"c2 c3 eb2 g2\")",
            "out": "una línea de bajo grave",
            "rule": "c2 = 36, c3 = 48: misma letra, a 12 teclas"
          },
          "metrics": [
            {
              "label": "Notas por ciclo",
              "value": "4"
            },
            {
              "label": "Cada nota",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "c2 c3 eb2 g2",
            "bajo"
          ]
        }
      ],
      "quiz": [
        {
          "q": "Un amigo le manda a Mara la línea note(\"60 64 67\"). ¿Qué letras tocan las mismas tres notas?",
          "options": [
            "c4 e4 g4",
            "c3 e3 g3",
            "c5 e5 g5",
            "c4 eb4 g4"
          ],
          "why": "c3 es 48 y +12 es una octava más arriba, así que 60 es c4. Luego 64 está 4 teclas por encima de c4 (e4) y 67 está 7 teclas por encima (g4)."
        },
        {
          "q": "La nota a3 vibra a 220 Hz. ¿Cuál es la frecuencia de a2, una octava más abajo?",
          "options": [
            "110 Hz",
            "208 Hz",
            "219 Hz",
            "440 Hz"
          ],
          "why": "Una octava más arriba duplica la frecuencia, así que una octava más abajo la reduce a la mitad: 220 / 2 = 110 Hz."
        }
      ]
    },
    "at-stretches-bang-repeats": {
      "title": "@ estira una nota, ! la repite",
      "summary": "Mara quiere un c largo antes de un e bemol corto. Tres caracteres que se parecen, @, ! y *, le dan tres ritmos distintos con las mismas dos notas.",
      "nodes": {
        "p0": {
          "label": "\"c eb\"",
          "sub": "partes iguales",
          "tag": "patrón"
        },
        "z1": {
          "label": "c",
          "sub": "1 s"
        },
        "z2": {
          "label": "eb",
          "sub": "1 s"
        },
        "pa": {
          "label": "\"c@3 eb\"",
          "sub": "@ estira",
          "tag": "patrón"
        },
        "a1": {
          "label": "c",
          "sub": "1,5 s"
        },
        "a2": {
          "label": "eb",
          "sub": "0,5 s"
        },
        "pb": {
          "label": "\"c!3 eb\"",
          "sub": "! repite",
          "tag": "patrón"
        },
        "b1": {
          "label": "c",
          "sub": "0,5 s"
        },
        "b2": {
          "label": "c",
          "sub": "0,5 s"
        },
        "b3": {
          "label": "c",
          "sub": "0,5 s"
        },
        "b4": {
          "label": "eb",
          "sub": "0,5 s"
        },
        "pc": {
          "label": "\"c*3 eb\"",
          "sub": "* acelera",
          "tag": "patrón"
        },
        "c1": {
          "label": "c",
          "sub": "0,33 s"
        },
        "c2": {
          "label": "c",
          "sub": "0,33 s"
        },
        "c3": {
          "label": "c",
          "sub": "0,33 s"
        },
        "c4": {
          "label": "eb",
          "sub": "1 s"
        }
      },
      "edges": {},
      "steps": [
        {
          "title": "Dos notas, un segundo cada una",
          "text": [
            "Mara prueba una figura de dos notas: <code>note(\"c eb\")</code>. Las notas en fila reciben una <b>parte igual</b> del ciclo de 2 s, así que c dura 1 s y eb dura 1 s.",
            "Ella quiere otra cosa: un c largo y luego un eb corto justo al final."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "c",
              "value": "1 s"
            },
            {
              "label": "eb",
              "value": "1 s"
            }
          ],
          "flows": [
            "c eb"
          ]
        },
        {
          "title": "@ estira: una nota larga",
          "text": [
            "<code>c@3</code> le da a c un <b>peso</b> de 3: ocupa 3 veces más espacio que una nota normal. El ciclo ahora tiene 3 + 1 = 4 partes de 0,5 s.",
            "A c le tocan 3 y suena una vez, durante 1,5 s. A eb le tocan los últimos 0,5 s."
          ],
          "takeaway": "@ alarga una nota. Sigue sonando una sola vez.",
          "metrics": [
            {
              "label": "Partes",
              "value": "3 + 1 = 4"
            },
            {
              "label": "c",
              "value": "3 × 0,5 = 1,5 s"
            },
            {
              "label": "eb",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "c@3"
          ]
        },
        {
          "title": "! repite: la misma nota otra vez",
          "text": [
            "Cambia un carácter: <code>c!3</code>. El <b>!</b> escribe la nota 3 veces, así que <code>\"c!3 eb\"</code> es lo mismo que <code>\"c c c eb\"</code>.",
            "El ciclo tiene las mismas 4 partes de 0,5 s, pero ahora c suena tres veces en vez de mantenerse."
          ],
          "metrics": [
            {
              "label": "Notas que suenan",
              "value": "4"
            },
            {
              "label": "Cada una",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "c c c"
          ]
        },
        {
          "title": "* acelera dentro de la casilla",
          "text": [
            "Ya conoces <code>*</code>. En <code>\"c*3 eb\"</code> solo hay dos casillas de 1 s, y c suena 3 veces <b>dentro de su propia casilla</b>: 1 / 3 = 0,33 s cada una.",
            "Así que los tres c son rápidos, y eb conserva un segundo entero."
          ],
          "metrics": [
            {
              "label": "Casillas",
              "value": "2 × 1 s"
            },
            {
              "label": "Cada c",
              "value": "0,33 s"
            },
            {
              "label": "eb",
              "value": "1 s"
            }
          ],
          "flows": [
            "c*3"
          ]
        },
        {
          "title": "Un carácter, tres ritmos",
          "text": [
            "Lee las tres filas de arriba abajo. Las notas son las mismas, c y eb, y solo cambió un carácter.",
            "<code>@</code> y <code>!</code> les quitan espacio a los vecinos. <code>*</code> nunca lo hace: solo llena su propia casilla más rápido. Mara se queda con el <b>c largo</b> de la fila de arriba."
          ],
          "takeaway": "@ estira una nota. ! la repite en casillas nuevas. * la repite dentro de su casilla.",
          "metrics": [
            {
              "label": "c@3",
              "value": "1 c largo"
            },
            {
              "label": "c!3",
              "value": "3 c de 0,5 s"
            },
            {
              "label": "c*3",
              "value": "3 c de 0,33 s"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara escribe note(\"g@2 c eb\"). ¿Cuánto suena g en un ciclo de 2 s?",
          "options": [
            "1 s",
            "0,67 s",
            "0,5 s",
            "2 s"
          ],
          "why": "Los pesos suman 2 + 1 + 1 = 4 partes de 0,5 s. g tiene peso 2, así que dura 2 × 0,5 = 1 s."
        },
        {
          "q": "¿Qué toca s(\"hh!4 sd\") en un ciclo de 2 s?",
          "options": [
            "Cinco golpes de 0,4 s cada uno: cuatro hi-hats y luego una caja",
            "Cuatro hi-hats rápidos en el primer segundo y luego una caja de 1 s",
            "Un hi-hat que dura 1,6 s y luego una caja de 0,4 s"
          ],
          "why": "! repite el sonido en casillas nuevas: hh hh hh hh sd son cinco casillas iguales, y 2 s / 5 = 0,4 s. Cuatro rápidos en medio ciclo sería hh*4."
        }
      ]
    }
});
