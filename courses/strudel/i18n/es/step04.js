// Español: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "sample-numbers-and-banks": {
      "title": "Un nombre, muchas grabaciones",
      "summary": "El hi-hat de Mara suena igual en cada golpe. El nombre hh es una lista numerada de grabaciones: un número elige una, y .bank() cambia toda la caja de ritmos.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "s(\"hh*4\")"
        },
        "s0": {
          "label": "hh:0",
          "sub": "grabación 1",
          "tag": "sample"
        },
        "s1": {
          "label": "hh:1",
          "sub": "grabación 2",
          "tag": "sample"
        },
        "s2": {
          "label": "hh:2",
          "sub": "grabación 3",
          "tag": "sample"
        },
        "s3": {
          "label": "hh:3",
          "sub": "grabación 4",
          "tag": "sample"
        },
        "out": {
          "label": "Altavoces",
          "sub": "el mismo hi-hat, 4 veces",
          "tag": "audio"
        },
        "bank": {
          "label": "bank + _ + nombre",
          "sub": "hh se vuelve RolandTR909_hh"
        }
      },
      "edges": {},
      "groups": {
        "list": "RolandTR909_hh · 4 grabaciones"
      },
      "steps": [
        {
          "title": "Un nombre de sonido es una lista",
          "text": [
            "El hi-hat TR909 de Mara, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, suena idéntico en cada golpe. Toca un <b>sample</b>, una grabación de audio corta, cuatro veces.",
            "Pero el nombre <code>hh</code> no apunta a un solo archivo. Apunta a una lista numerada de 4 grabaciones, y hasta ahora ella solo oye la número 0."
          ],
          "metrics": [
            {
              "label": "Grabaciones en la lista",
              "value": "4"
            },
            {
              "label": "Usadas",
              "value": "1"
            }
          ],
          "flows": [
            "hh",
            "hh:0"
          ]
        },
        {
          "title": "Dos puntos y un número eligen otra",
          "text": [
            "Escribe <code>hh:2</code>. Lo que va después de los dos puntos es el <b>número de sample</b>: qué grabación de la lista tocar. Se cuenta desde 0, así que <code>hh:2</code> es la tercera.",
            "Con <code>\"hh hh:2 hh hh:2\"</code> los hi-hats alternan entre dos grabaciones."
          ],
          "subs": {
            "pat": "s(\"hh hh:2 hh hh:2\")",
            "out": "dos hi-hats distintos"
          },
          "metrics": [
            {
              "label": "Grabaciones en la lista",
              "value": "4"
            },
            {
              "label": "Usadas",
              "value": "2"
            }
          ],
          "flows": [
            "hh",
            null,
            "hh:2",
            null
          ]
        },
        {
          "title": "n() convierte los números en su propio patrón",
          "text": [
            "Escribir <code>hh:</code> una y otra vez se hace largo. La función <b>n</b> guarda solo los números: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
            "Cuatro números, cuatro casillas de 0,5 s, cuatro grabaciones distintas. Los números pueden usar corchetes, asteriscos y corchetes angulares como cualquier patrón."
          ],
          "takeaway": "s() elige la lista. n() elige el elemento de la lista.",
          "subs": {
            "pat": "n(\"0 1 2 3\").s(\"hh\")",
            "out": "cuatro hi-hats distintos"
          },
          "metrics": [
            {
              "label": "Grabaciones en la lista",
              "value": "4"
            },
            {
              "label": "Usadas",
              "value": "4"
            }
          ],
          "flows": [
            "n 0",
            null,
            "n 1",
            null,
            "n 2",
            null,
            "n 3",
            null
          ]
        },
        {
          "title": "Un número que se pasa del final vuelve a empezar",
          "text": [
            "¿Y si Mara pide <code>n(\"4\")</code>? La lista termina en 3. Strudel no se queja: el número <b>da la vuelta</b> al principio.",
            "Con 4 grabaciones, 4 toca el mismo archivo que 0, y 5 el mismo que 1."
          ],
          "subs": {
            "pat": "n(\"4\").s(\"hh\")",
            "out": "otra vez el primer hi-hat"
          },
          "metrics": [
            {
              "label": "Pedido",
              "value": "n 4"
            },
            {
              "label": "Suena",
              "value": "hh:0"
            }
          ],
          "flows": [
            "n 4",
            "hh:0"
          ],
          "callout": "4 da la vuelta a 0"
        },
        {
          "title": ".bank() cambia toda la caja de ritmos",
          "text": [
            "¿De dónde salió esta lista? <code>.bank(\"RolandTR909\")</code> pone el nombre de la máquina y un guion bajo delante de cada nombre de sonido. <code>hh</code> se vuelve <code>RolandTR909_hh</code>, y <code>bd</code> se vuelve <code>RolandTR909_bd</code>.",
            "Un <b>banco</b> es el conjunto de listas de una caja de ritmos. Cambia esa única palabra y todos los tambores del patrón cambian con ella."
          ],
          "takeaway": "Nombre = qué lista. Número = qué grabación. Banco = qué caja de ritmos.",
          "subs": {
            "pat": "n(\"0 1 2 3\").s(\"hh\")",
            "out": "cuatro hi-hats TR909"
          },
          "metrics": [
            {
              "label": "hh",
              "value": "RolandTR909_hh"
            },
            {
              "label": "bd",
              "value": "RolandTR909_bd"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "La lista RolandTR909_hh tiene 4 grabaciones. Mara toca n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). ¿Qué grabación toca el sexto golpe (n = 5)?",
          "options": [
            "La segunda, la misma que n = 1",
            "Ninguna: un número que se pasa del final queda en silencio",
            "La última, la misma que n = 3",
            "La primera, la misma que n = 0"
          ],
          "why": "Los números que se pasan del final dan la vuelta. Con 4 grabaciones, 4 es lo mismo que 0 y 5 es lo mismo que 1."
        },
        {
          "q": "Toca s(\"sd\").bank(\"RolandTR808\"). ¿Cuál es el nombre completo del sonido que busca Strudel?",
          "options": [
            "RolandTR808_sd",
            "sd_RolandTR808",
            "RolandTR808:sd",
            "sd:808"
          ],
          "why": "bank pone el nombre de la caja de ritmos y un guion bajo delante del nombre del sonido. Los dos puntos son para los números de sample."
        }
      ]
    },
    "samples-load-when-first-played": {
      "title": "Los samples se descargan la primera vez que suenan",
      "summary": "Mara suelta un break de batería recién estrenado ante su público y el primer golpe queda en silencio. Los archivos de audio se descargan al primer uso, así que aprende a tocar los sonidos nuevos una vez, bajito, con antelación.",
      "nodes": {
        "editor": {
          "label": "Editor de código",
          "sub": "en vivo, en el escenario",
          "tag": "REPL"
        },
        "map": {
          "label": "Mapa de samples",
          "sub": "solo nombres + URLs"
        },
        "repo": {
          "label": "Repo de GitHub",
          "sub": "tidalcycles/dirt-samples"
        },
        "cache": {
          "label": "Audio cargado",
          "sub": "breaks165, en memoria",
          "tag": "caché"
        },
        "out": {
          "label": "Altavoces",
          "sub": "el ritmo house",
          "tag": "audio"
        }
      },
      "edges": {
        "e-m": "samples(…)",
        "m-r": "strudel.json",
        "e-o": "golpes",
        "r-c": "archivo de audio"
      },
      "steps": [
        {
          "title": "Al principio solo se carga un mapa",
          "text": [
            "Antes de su set, Mara añade una biblioteca: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel descarga un archivo pequeño de ese repo, <code>strudel.json</code>.",
            "Es un <b>mapa de samples</b>: una lista de nombres de sonido y la URL de cada archivo de audio. Todavía no se ha descargado nada de audio."
          ],
          "metrics": [
            {
              "label": "Mapa cargado",
              "value": "sí"
            },
            {
              "label": "Archivos de audio cargados",
              "value": "0"
            }
          ],
          "flows": [
            null,
            "strudel.json"
          ]
        },
        {
          "title": "Un sonido nuevo, delante del público",
          "text": [
            "A los diez minutos escribe <code>s(\"breaks165\")</code>, un break de batería de esa biblioteca, y pulsa Ctrl+Enter.",
            "Strudel encuentra el nombre en el mapa y solo entonces le pide al repo el archivo de audio. Esto es <b>carga diferida</b>: no se descarga nada hasta que hace falta."
          ],
          "labels": {
            "e-m": "buscar",
            "m-r": "descargar"
          },
          "metrics": [
            {
              "label": "Archivos de audio cargados",
              "value": "0"
            },
            {
              "label": "breaks165",
              "value": "descargando"
            }
          ],
          "flows": [
            "breaks165?",
            "GET archivo"
          ]
        },
        {
          "title": "El primer golpe queda en silencio",
          "text": [
            "El reloj no espera a las descargas. Pongamos que el archivo tarda 0,8 s en llegar con el wifi del local. El primer golpe del break tocaba ya, y no había nada que tocar.",
            "Esa es la <b>trampa del primer golpe</b>: la gran entrada que Mara planeó es un hueco en la música."
          ],
          "subs": {
            "out": "ritmo, sin break"
          },
          "metrics": [
            {
              "label": "Descarga",
              "value": "0,8 s"
            },
            {
              "label": "Primer golpe",
              "value": "en silencio"
            }
          ],
          "flows": [
            "breaks165"
          ]
        },
        {
          "title": "Una vez cargado, cargado se queda",
          "text": [
            "El archivo llega y Strudel lo guarda en memoria. Desde el siguiente golpe, el break suena a tiempo, siempre.",
            "Cada sonido se <b>carga una vez</b>. Solo el primer uso paga la descarga."
          ],
          "subs": {
            "out": "ritmo + break"
          },
          "metrics": [
            {
              "label": "Archivos de audio cargados",
              "value": "1"
            },
            {
              "label": "Siguientes golpes",
              "value": "a tiempo"
            }
          ],
          "flows": [
            null,
            "breaks165"
          ]
        },
        {
          "title": "La solución: tócalo bajito antes de necesitarlo",
          "text": [
            "Así que Mara hace un <b>calentamiento</b>. Un minuto antes de la entrada añade el break con <code>.gain(0.05)</code>, casi inaudible. La descarga ocurre cuando nadie la está esperando.",
            "Cuando llega el momento, sube el gain. El archivo ya está en memoria, y el primer golpe fuerte entra."
          ],
          "takeaway": "Un sample nuevo puede perder su primer golpe. Dispáralo una vez, bajito, antes del momento que importa.",
          "subs": {
            "cache": "breaks165, listo antes",
            "out": "ritmo + break"
          },
          "metrics": [
            {
              "label": "Gain de calentamiento",
              "value": "0.05"
            },
            {
              "label": "Primer golpe fuerte",
              "value": "a tiempo"
            }
          ],
          "flows": [
            "breaks165",
            null
          ]
        }
      ],
      "quiz": [
        {
          "q": "El set de Mara usa un bombo que ha tocado toda la noche y un sample de voz que nunca ha disparado. ¿Qué primer golpe corre el riesgo de quedar en silencio?",
          "options": [
            "La voz: su archivo de audio solo se descarga cuando suena por primera vez",
            "El bombo: los archivos que se usan mucho se descargan de la memoria",
            "Los dos: cada golpe descarga su archivo otra vez",
            "Ninguno: todo el audio se descarga al abrir la página"
          ],
          "why": "Al principio solo se carga el mapa de nombres y URLs. Cada archivo de audio se descarga al primer uso y luego se guarda, así que solo corren riesgo los sonidos que nunca han sonado."
        },
        {
          "q": "¿Qué descarga samples('github:tidalcycles/dirt-samples') cuando Mara lo ejecuta?",
          "options": [
            "Un archivo, strudel.json, que relaciona nombres de sonido con URLs de audio",
            "Todos los archivos de audio del repositorio",
            "Solo los archivos de audio que menciona su código",
            "Nada hasta que suene el primer sonido"
          ],
          "why": "samples() carga un mapa. El audio de cada nombre se queda en el servidor hasta que un patrón toca ese nombre por primera vez."
        }
      ]
    },
    "chop-a-break-into-pieces": {
      "title": "Corta un sample largo en trozos tocables",
      "summary": "Mara tiene un break de batería grabado y quiere sacar de él su propio ritmo. slice corta la grabación en 8 trozos numerados, y un patrón de números los toca en otro orden.",
      "nodes": {
        "brk": {
          "label": "breaks165",
          "sub": "una grabación larga de batería",
          "tag": "sample"
        },
        "cut": {
          "label": ".slice(8, \"…\")",
          "sub": "corta y luego toca por número",
          "tag": "función"
        },
        "b0": {
          "label": "0",
          "sub": "trozo"
        },
        "b1": {
          "label": "1",
          "sub": "trozo"
        },
        "b2": {
          "label": "2",
          "sub": "trozo"
        },
        "b3": {
          "label": "3",
          "sub": "trozo"
        },
        "b4": {
          "label": "4",
          "sub": "trozo"
        },
        "b5": {
          "label": "5",
          "sub": "trozo"
        },
        "b6": {
          "label": "6",
          "sub": "trozo"
        },
        "b7": {
          "label": "7",
          "sub": "trozo"
        },
        "c0": {
          "label": "0",
          "sub": "en 0 s"
        },
        "c1": {
          "label": "3",
          "sub": "en 0,25 s"
        },
        "c2": {
          "label": "2",
          "sub": "en 0,5 s"
        },
        "c3": {
          "label": "1",
          "sub": "en 0,75 s"
        },
        "c4": {
          "label": "4",
          "sub": "en 1 s"
        },
        "c5": {
          "label": "7",
          "sub": "en 1,25 s"
        },
        "c6": {
          "label": "6",
          "sub": "en 1,5 s"
        },
        "c7": {
          "label": "5",
          "sub": "en 1,75 s"
        },
        "tip": {
          "label": "El orden es un patrón normal",
          "sub": "silencios, corchetes y * funcionan: \"0 ~ 0 3 [4 4] 7 6 ~\""
        }
      },
      "edges": {
        "b-c": "corta en 8"
      },
      "groups": {
        "gb": "la grabación, cortada en 8 trozos iguales",
        "gc": "un ciclo = 2 s"
      },
      "steps": [
        {
          "title": "Una grabación larga",
          "text": [
            "De la biblioteca de samples, Mara carga <code>breaks165</code>, un <b>break de batería</b>: un baterista tocando un patrón completo de bombos, cajas y hi-hats, grabado como un solo sample largo.",
            "<code>s(\"breaks165\")</code> arranca esa grabación desde el principio una vez por ciclo. Solo puede tomar el ritmo del baterista tal como es."
          ],
          "metrics": [
            {
              "label": "Samples",
              "value": "1"
            },
            {
              "label": "Trozos que puede tocar",
              "value": "1"
            }
          ]
        },
        {
          "title": "slice(8) la corta en 8 trozos",
          "text": [
            "Encadena <code>.slice(8, …)</code>. El primer argumento dice en cuántos trozos iguales cortar. Cada trozo es un <b>corte</b>, y los cortes se numeran de 0 a 7.",
            "El corte 0 es el primer octavo de la grabación, el corte 7 el último."
          ],
          "metrics": [
            {
              "label": "Trozos",
              "value": "8"
            },
            {
              "label": "Numerados",
              "value": "de 0 a 7"
            }
          ]
        },
        {
          "title": "Un patrón de números elige el orden",
          "text": [
            "El segundo argumento es un patrón de números de corte: <code>\"0 3 2 1 4 7 6 5\"</code>. Este es el <b>orden de reproducción</b>.",
            "Ocho números comparten el ciclo de 2 s, así que hay ocho casillas de 0,25 s. Cada casilla toca el corte cuyo número está ahí."
          ],
          "metrics": [
            {
              "label": "Casillas por ciclo",
              "value": "8"
            },
            {
              "label": "Cada casilla",
              "value": "0,25 s"
            }
          ]
        },
        {
          "title": "Los cortes 1 y 3 cambian de sitio",
          "text": [
            "Sigue dos trozos. El corte 3 ahora suena en la segunda casilla, en 0,25 s. El corte 1 suena en la cuarta casilla, en 0,75 s. Se han <b>intercambiado</b>.",
            "Los cortes 5 y 7 se intercambian igual. Los sonidos de batería son del baterista, pero el ritmo ahora es de Mara."
          ],
          "takeaway": "slice(8, \"…\"): corta en 8 y luego toca los trozos en el orden de los números.",
          "metrics": [
            {
              "label": "El corte 3 suena en",
              "value": "0,25 s"
            },
            {
              "label": "El corte 1 suena en",
              "value": "0,75 s"
            }
          ],
          "flows": [
            "corte 3",
            "corte 1"
          ]
        },
        {
          "title": "Los números son mini-notación",
          "text": [
            "El orden va entre comillas dobles, así que aquí funciona todo lo de los pasos anteriores: un número se puede repetir, un <code>~</code> deja un hueco, los corchetes aprietan dos cortes en una casilla.",
            "Una grabación se ha vuelto una pequeña <b>batería</b> de 8 sonidos que Mara toca por número."
          ],
          "takeaway": "Un sample largo más slice te da trozos con los que hacer patrones como con cualquier otro sonido.",
          "metrics": [
            {
              "label": "Samples",
              "value": "1"
            },
            {
              "label": "Trozos que puede tocar",
              "value": "8"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara toca s(\"breaks165\").slice(4, \"3 2 1 0\"). ¿Qué oye en un ciclo?",
          "options": [
            "Los cuatro cuartos del break en orden inverso, cada cuarto sonando hacia delante",
            "Toda la grabación al revés, como una cinta marcha atrás",
            "Solo el último cuarto del break, cuatro veces",
            "El break a cuatro veces su velocidad"
          ],
          "why": "slice corta el sample en trozos numerados y el patrón fija su orden. Cambia el orden; el audio dentro de cada trozo no."
        },
        {
          "q": "Al tempo por defecto (ciclo = 2 s), ¿qué toca s(\"breaks165\").slice(8, \"0 0 0 0\")?",
          "options": [
            "El primer octavo del break cuatro veces, una cada 0,5 s",
            "La primera mitad del break, porque se tocan cuatro trozos",
            "El primer octavo una vez y luego silencio",
            "Los ocho trozos en orden, el doble de rápido"
          ],
          "why": "El primer número es en cuántos trozos cortar; el patrón decide qué trozo suena en cada casilla. Cuatro elementos son cuatro casillas de 0,5 s, y todas tocan el corte 0."
        }
      ]
    }
});
