// Español: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "square-brackets-share-a-slot": {
      "title": "Los corchetes comparten una casilla",
      "summary": "Mara quiere hi-hats rápidos entre su bombo y su caja. Los corchetes meten varios sonidos en una casilla sin mover nada más.",
      "nodes": {
        "mara": {
          "label": "Mara",
          "sub": "quiere hi-hats rápidos"
        },
        "pat": {
          "label": "Patrón",
          "sub": "\"bd hh sd hh\""
        },
        "s1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "h2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "h2a": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "h2b": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "s3": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "h4": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "h4a": {
          "label": "hh",
          "sub": "0,167 s"
        },
        "h4b": {
          "label": "hh",
          "sub": "0,167 s"
        },
        "h4c": {
          "label": "hh",
          "sub": "0,167 s"
        },
        "nest": {
          "label": "Puede haber corchetes dentro de corchetes",
          "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"
        }
      },
      "edges": {
        "m-p": "escribe"
      },
      "groups": {
        "cyc": "un ciclo = 2 s",
        "g2": "una casilla = 0,5 s",
        "g4": "una casilla = 0,5 s"
      },
      "steps": [
        {
          "title": "Cuatro casillas de 0,5 s",
          "text": [
            "La línea de batería de Mara, <code>s(\"bd hh sd hh\")</code>, tiene cuatro elementos, así que el ciclo de 2 s se corta en cuatro casillas iguales de 0,5 s.",
            "Quiere dos hi-hats rápidos donde está el primer <code>hh</code>. Si escribe un <code>hh</code> más, hay cinco elementos y <b>todas las casillas</b> se encogen a 0,4 s. La caja se mueve."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            }
          ]
        },
        {
          "title": "Los corchetes lo dejan en una casilla",
          "text": [
            "Mete dos hi-hats entre <b>corchetes</b>: <code>[hh hh]</code>. Los corchetes cuentan como un elemento, así que sigue habiendo cuatro casillas de 0,5 s.",
            "Los dos hi-hats comparten esa única casilla: 0,25 s cada uno."
          ],
          "subs": {
            "pat": "\"bd [hh hh] sd hh\""
          },
          "metrics": [
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Casilla 2",
              "value": "0,5 s"
            },
            {
              "label": "Cada hi-hat dentro",
              "value": "0,25 s"
            }
          ],
          "flows": [
            "[hh hh]"
          ]
        },
        {
          "title": "Tres en una casilla también vale",
          "text": [
            "En la última casilla escribe <code>[hh hh hh]</code>. Lo que hay dentro de los corchetes es una <b>subsecuencia</b>: una secuencia pequeña que sigue la misma regla que el ciclo.",
            "Su tiempo se divide a partes iguales: 0,5 s ÷ 3 ≈ 0,167 s por hi-hat."
          ],
          "subs": {
            "pat": "\"bd [hh hh] sd [hh hh hh]\""
          },
          "metrics": [
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Casilla 4",
              "value": "0,5 s"
            },
            {
              "label": "Cada hi-hat dentro",
              "value": "≈ 0,167 s"
            }
          ],
          "flows": [
            "[hh hh hh]"
          ]
        },
        {
          "title": "El bombo y la caja no se movieron",
          "text": [
            "El ciclo ahora tiene siete sonidos, pero el bombo sigue empezando en 0 s y la caja en 1 s.",
            "Los corchetes solo cambian el tiempo <b>dentro</b> de su propia casilla. El ritmo a su alrededor sigue firme."
          ],
          "takeaway": "[a b] = varios sonidos en el tiempo de uno. Nada fuera de los corchetes se mueve.",
          "subs": {
            "s1": "empieza en 0 s",
            "s3": "empieza en 1 s"
          },
          "metrics": [
            {
              "label": "Sonidos por ciclo",
              "value": "7"
            },
            {
              "label": "bd empieza",
              "value": "0 s"
            },
            {
              "label": "sd empieza",
              "value": "1 s"
            }
          ]
        },
        {
          "title": "Corchetes dentro de corchetes",
          "text": [
            "Los corchetes se pueden <b>anidar</b>: una casilla dentro de una casilla dentro de otra casilla. En <code>\"bd [hh [hh hh]]\"</code> hay dos casillas de 1 s.",
            "La segunda se parte en 0,5 s y 0,5 s, y los corchetes de dentro vuelven a partir su mitad: 0,25 s cada uno."
          ],
          "takeaway": "Cuenta los elementos de cada nivel y divide el tiempo de ese nivel a partes iguales.",
          "metrics": [
            {
              "label": "Casilla exterior",
              "value": "1 s"
            },
            {
              "label": "Dentro de ella",
              "value": "0,5 s"
            },
            {
              "label": "Dentro de esa",
              "value": "0,25 s"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Al tempo por defecto (ciclo = 2 s), ¿cuánto dura cada caja en s(\"bd [sd sd sd sd]\")?",
          "options": [
            "0,25 s: los corchetes son una casilla de 1 s, compartida por cuatro cajas",
            "0,4 s: cinco sonidos comparten el ciclo de 2 s",
            "0,5 s: cuatro cajas comparten el ciclo de 2 s",
            "1 s: a cada caja le toca la casilla entera de los corchetes"
          ],
          "why": "El nivel superior tiene dos elementos, bd y los corchetes, así que a cada uno le toca 1 s. Las cuatro cajas se reparten ese 1 s a partes iguales."
        },
        {
          "q": "Mara toca s(\"[bd sd] hh\"). ¿Cuándo empieza el hi-hat?",
          "options": [
            "A 1 s del inicio del ciclo",
            "A 0,67 s del inicio del ciclo",
            "A 1,33 s del inicio del ciclo",
            "A 0,5 s del inicio del ciclo"
          ],
          "why": "Hay dos elementos en el nivel superior, así que cada casilla dura 1 s. Los corchetes llenan el primer segundo, y hh empieza con la segunda casilla."
        }
      ]
    },
    "star-speeds-slash-slows": {
      "title": "El asterisco acelera, la barra frena",
      "summary": "Mara duplica sus hi-hats con * y estira una línea de bajo de cuatro notas a lo largo de 8 segundos con /, sin tocar el tempo.",
      "nodes": {
        "s1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "h2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "h2a": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "h2b": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "s3": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "h4": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "h4a": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "h4b": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "grp": {
          "label": "\"[bd sd]*2\" suena como \"bd sd bd sd\"",
          "sub": "el grupo entero corre dos veces por ciclo: 0,5 s por sonido"
        },
        "n1": {
          "label": "c2",
          "sub": "ciclo 1 · 2 s"
        },
        "n2": {
          "label": "c3",
          "sub": "ciclo 2 · 2 s"
        },
        "n3": {
          "label": "eb2",
          "sub": "ciclo 3 · 2 s"
        },
        "n4": {
          "label": "g2",
          "sub": "ciclo 4 · 2 s"
        }
      },
      "edges": {},
      "groups": {
        "cyc": "batería · un ciclo = 2 s",
        "four": "bajo · cuatro ciclos = 8 s"
      },
      "steps": [
        {
          "title": "Cuatro casillas, y Mara quiere más hi-hats",
          "text": [
            "La línea de batería de Mara, <code>s(\"bd hh sd hh\")</code>, tiene cuatro casillas de 0,5 s. Quiere que cada hi-hat suene dos veces.",
            "Dos signos cambian la velocidad de un elemento sin cambiar el tempo del set. Son los <b>operadores de velocidad</b>: <code>*</code> y <code>/</code>."
          ],
          "metrics": [
            {
              "label": "Un ciclo",
              "value": "2 s"
            },
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            }
          ]
        },
        {
          "title": "hh*2: el doble de rápido, misma casilla",
          "text": [
            "Escribe <code>hh*2</code>. El <b>asterisco</b> significa \"por\": toca este elemento 2 veces más rápido. Se queda en su propia casilla de 0,5 s, así que ahí caben dos hi-hats de 0,25 s.",
            "El bombo y la caja no se mueven. <code>hh*2</code> suena igual que <code>[hh hh]</code>, y se escribe menos."
          ],
          "metrics": [
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Casilla de hh*2",
              "value": "0,5 s"
            },
            {
              "label": "Cada hi-hat",
              "value": "0,25 s"
            }
          ]
        },
        {
          "title": "Un asterisco tras los corchetes repite el grupo",
          "text": [
            "El asterisco también funciona con un <b>grupo</b> entre corchetes. <code>\"[bd sd]*2\"</code> corre el grupo entero dos veces en su casilla.",
            "Si está solo en un ciclo, toca bd sd bd sd: cuatro sonidos de 0,5 s."
          ],
          "metrics": [
            {
              "label": "Grupo",
              "value": "bd sd"
            },
            {
              "label": "Veces por ciclo",
              "value": "2"
            },
            {
              "label": "Cada sonido",
              "value": "0,5 s"
            }
          ]
        },
        {
          "title": "La barra estira un grupo a lo largo de varios ciclos",
          "text": [
            "Para el bajo, Mara quiere lo contrario: lento. <code>[c2 c3 eb2 g2]</code> solo cabría en un ciclo, 0,5 s por nota.",
            "La <b>barra</b> divide la velocidad. Con <code>/4</code> el grupo ocupa 4 ciclos, que son 8 s. Cada ciclo toca una nota de 2 s."
          ],
          "takeaway": "Con una barra, un patrón puede durar más que un ciclo.",
          "metrics": [
            {
              "label": "Sin /4",
              "value": "0,5 s por nota"
            },
            {
              "label": "Con /4",
              "value": "2 s por nota"
            },
            {
              "label": "Loop del bajo",
              "value": "8 s"
            }
          ]
        },
        {
          "title": "Dos velocidades, un reloj",
          "text": [
            "Las dos líneas suenan juntas. La batería se repite cada 2 s. El bajo necesita 8 s para dar la vuelta, que son cuatro loops de batería.",
            "El reloj nunca cambió. <code>*</code> y <code>/</code> cambian la <b>velocidad local</b> del elemento al que van pegados, y nada más."
          ],
          "takeaway": "x*2: el doble de rápido en su casilla. [x y]/4: cuatro veces más lento, repartido en 4 ciclos.",
          "metrics": [
            {
              "label": "Loop de batería",
              "value": "2 s"
            },
            {
              "label": "Loop del bajo",
              "value": "8 s"
            },
            {
              "label": "Tempo",
              "value": "sin cambios"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Al tempo por defecto (ciclo = 2 s), ¿cuánto dura cada hi-hat en s(\"hh*4 sd\")?",
          "options": [
            "0,25 s: la casilla dura 1 s y contiene cuatro hi-hats",
            "0,5 s: cuatro hi-hats comparten el ciclo de 2 s",
            "0,4 s: cinco sonidos comparten el ciclo de 2 s",
            "1 s: a cada hi-hat le toca la casilla entera"
          ],
          "why": "Hay dos elementos, así que cada casilla dura 1 s. El asterisco toca hh cuatro veces dentro de su propia casilla: 1 s ÷ 4 = 0,25 s."
        },
        {
          "q": "Mara toca note(\"[c2 g2]/2\"). ¿Cuánto dura c2 y cuánto tarda el patrón en repetirse?",
          "options": [
            "c2 dura 2 s, y el patrón se repite cada 4 s",
            "c2 dura 1 s, y el patrón se repite cada 2 s",
            "c2 dura 0,5 s, y el patrón se repite cada 1 s",
            "c2 dura 4 s, y el patrón se repite cada 8 s"
          ],
          "why": "El grupo llenaría un ciclo (1 s por nota). /2 lo hace el doble de lento: una nota por cada ciclo de 2 s, 4 s para las dos."
        }
      ]
    },
    "angle-brackets-take-turns": {
      "title": "Los corchetes angulares se turnan",
      "summary": "Mara quiere una caja en un compás y un clap en el siguiente. Los corchetes angulares tocan un elemento por ciclo, así que el loop se alarga y el ritmo mantiene su velocidad.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "\"bd hh sd hh\""
        },
        "r1c1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "r1c2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "r1c3": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "r1c4": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "r2c1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "r2c2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "r2c3": {
          "label": "cp",
          "sub": "0,5 s"
        },
        "r2c4": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "r3c1": {
          "label": "bd",
          "sub": "0,5 s"
        },
        "r3c2": {
          "label": "hh",
          "sub": "0,5 s"
        },
        "r3c3": {
          "label": "sd",
          "sub": "0,5 s"
        },
        "r3c4": {
          "label": "hh",
          "sub": "0,5 s"
        }
      },
      "edges": {},
      "groups": {
        "g1": "ciclo 1 · 0–2 s",
        "g2": "ciclo 2 · 2–4 s",
        "g3": "ciclo 3 · 4–6 s"
      },
      "steps": [
        {
          "title": "Todos los ciclos son iguales",
          "text": [
            "La línea de batería de Mara, <code>s(\"bd hh sd hh\")</code>, toca los mismos cuatro sonidos en cada ciclo. Quiere que la tercera casilla cambie: una caja en un ciclo, un clap (<code>cp</code>) en el siguiente.",
            "Escribir <code>cp</code> como quinto elemento no serviría. Apretaría cinco sonidos en cada ciclo. Necesita <b>variación en el tiempo</b>."
          ],
          "metrics": [
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            },
            {
              "label": "Se repite cada",
              "value": "2 s"
            }
          ]
        },
        {
          "title": "Corchetes angulares: una casilla, varios candidatos",
          "text": [
            "Escribe <code>\"bd hh &lt;sd cp&gt; hh\"</code>. Los <b>corchetes angulares</b> cuentan como un elemento, así que sigue habiendo cuatro casillas de 0,5 s.",
            "Dentro de ellos, solo suena un elemento por ciclo. En el ciclo 1 es el primero: <code>sd</code>."
          ],
          "subs": {
            "pat": "\"bd hh <sd cp> hh\""
          },
          "metrics": [
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            },
            {
              "label": "El ciclo 1 toca",
              "value": "sd"
            }
          ],
          "callout": "el ciclo 1 elige sd"
        },
        {
          "title": "El ciclo 2 toca el clap",
          "text": [
            "Dos segundos después el ciclo vuelve a empezar, y los corchetes angulares pasan a su segundo elemento: <code>cp</code>.",
            "Los elementos <b>se turnan</b>, uno por ciclo. El bombo y los hi-hats siguen igual que antes, y cada casilla sigue durando 0,5 s."
          ],
          "metrics": [
            {
              "label": "Casillas",
              "value": "4"
            },
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            },
            {
              "label": "El ciclo 2 toca",
              "value": "cp"
            }
          ],
          "flows": [
            "siguiente"
          ]
        },
        {
          "title": "El ciclo 3 vuelve a empezar la lista",
          "text": [
            "La lista solo tiene dos elementos, así que en el ciclo 3 <b>da la vuelta</b> al primero: vuelve la caja.",
            "Los ciclos impares tocan sd, los pares tocan cp. El loop completo ahora dura 2 ciclos, que son 4 s."
          ],
          "takeaway": "&lt;a b&gt; toca a en un ciclo y b en el siguiente, y vuelve a empezar.",
          "metrics": [
            {
              "label": "El ciclo 3 toca",
              "value": "sd"
            },
            {
              "label": "Se repite cada",
              "value": "2 ciclos = 4 s"
            }
          ],
          "flows": [
            "siguiente"
          ]
        },
        {
          "title": "Loop más largo, misma velocidad",
          "text": [
            "Compara las columnas. El bombo, los hi-hats y la tercera casilla empiezan en los mismos momentos en cada ciclo. El <b>tempo</b> no cambió nada.",
            "Un tercer elemento, como en <code>&lt;sd cp oh&gt;</code>, tampoco aceleraría nada. El loop duraría 3 ciclos, 6 s."
          ],
          "takeaway": "Los corchetes hacen los sonidos más rápidos. Los corchetes angulares hacen el loop más largo.",
          "subs": {
            "r1c1": "empieza en 0 s",
            "r2c1": "empieza en 2 s",
            "r3c1": "empieza en 4 s"
          },
          "metrics": [
            {
              "label": "Cada casilla",
              "value": "0,5 s"
            },
            {
              "label": "<sd cp>",
              "value": "loop de 4 s"
            },
            {
              "label": "<sd cp oh>",
              "value": "loop de 6 s"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara toca s(\"hh <bd sd cp>\"). ¿Qué sonidos toca el ciclo 4?",
          "options": [
            "hh y luego bd: la lista de tres vuelve a empezar",
            "hh y luego cp: el último elemento sigue sonando",
            "solo hh: la lista se acabó",
            "hh, bd, sd y cp, todos en un ciclo"
          ],
          "why": "Los corchetes angulares tocan un elemento por ciclo y dan la vuelta. Los ciclos 1, 2 y 3 tocan bd, sd, cp, así que el ciclo 4 vuelve a ser bd."
        },
        {
          "q": "Cambia s(\"bd <sd cp>\") por s(\"bd <sd cp oh rim>\"). ¿Qué pasa con la duración de cada sonido?",
          "options": [
            "Nada: sigue siendo 1 s cada uno. Solo crece el loop completo, de 4 s a 8 s",
            "Cada sonido se acorta, porque cinco sonidos comparten el ciclo",
            "El ciclo crece a 8 s, así que cada sonido se alarga",
            "bd sigue en 1 s, y los otros cuatro sonidos comparten la segunda mitad, 0,25 s cada uno"
          ],
          "why": "Los corchetes angulares son un solo elemento, tengan lo que tengan. Dos elementos son dos casillas de 1 s; añadir candidatos solo añade ciclos al loop."
        }
      ]
    }
});
