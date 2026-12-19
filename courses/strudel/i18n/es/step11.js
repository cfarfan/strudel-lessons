// Español: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "chance-that-repeats": {
      "title": "Al azar, pero igual cada vez",
      "summary": "Mara deja que el azar quite y cambie algunos de sus hi-hats, y aprende por qué el resultado \"aleatorio\" es idéntico cada vez que empieza el set.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "s(\"hh*8\")"
        },
        "dice": {
          "label": "Azar",
          "sub": "quitar: 50% por golpe",
          "tag": "función"
        },
        "cyc": {
          "label": "Reloj",
          "sub": "ahora: ciclo 3"
        },
        "h0": {
          "label": "hh"
        },
        "h1": {
          "label": "hh"
        },
        "h2": {
          "label": "hh"
        },
        "h3": {
          "label": "hh"
        },
        "h4": {
          "label": "hh"
        },
        "h5": {
          "label": "hh"
        },
        "h6": {
          "label": "hh"
        },
        "h7": {
          "label": "hh"
        },
        "r0": {
          "label": "hh",
          "sub": "suena"
        },
        "r1": {
          "label": "hh",
          "sub": "suena"
        },
        "r2": {
          "label": "hh",
          "sub": "suena"
        },
        "r3": {
          "label": "hh",
          "sub": "quitado"
        },
        "r4": {
          "label": "hh",
          "sub": "suena"
        },
        "r5": {
          "label": "hh",
          "sub": "suena"
        },
        "r6": {
          "label": "hh",
          "sub": "suena"
        },
        "r7": {
          "label": "hh",
          "sub": "quitado"
        }
      },
      "edges": {
        "p-d": "8 golpes",
        "d-h": "dejar o quitar",
        "c-d": "el tiempo"
      },
      "groups": {
        "g1": "ciclo 3 = 2 s",
        "g2": "el ciclo 3 otra vez, tras parar y empezar de nuevo"
      },
      "steps": [
        {
          "title": "Ocho hi-hats, todos iguales",
          "text": [
            "La línea de hi-hat de Mara es <code>s(\"hh*8\")</code>: 8 golpes por ciclo, uno cada 0,25 s, en cada ciclo, durante 20 minutos. Suena a máquina.",
            "Un baterista se saltaría algunos golpes. Mara quiere <b>variación</b> sin escribir cada ciclo a mano. Mira un ciclo de su set, el ciclo 3."
          ],
          "metrics": [
            {
              "label": "Hi-hats por ciclo",
              "value": "8"
            },
            {
              "label": "Uno cada",
              "value": "0,25 s"
            }
          ]
        },
        {
          "title": "Un signo de interrogación lanza una moneda por golpe",
          "text": [
            "Añade un carácter: <code>s(\"hh*8?\")</code>. El <b>?</b> da a cada golpe un 50% de probabilidad de quitarse.",
            "En el ciclo dibujado aquí, 4 de los 8 hi-hats han desaparecido. Otro ciclo pierde otros hi-hats, a veces 3, a veces 5. De media, la mitad."
          ],
          "subs": {
            "pat": "s(\"hh*8?\")",
            "h0": "suena",
            "h1": "quitado",
            "h2": "suena",
            "h3": "quitado",
            "h4": "quitado",
            "h5": "suena",
            "h6": "suena",
            "h7": "quitado"
          },
          "metrics": [
            {
              "label": "Probabilidad de quitar",
              "value": "50%"
            },
            {
              "label": "Suenan este ciclo",
              "value": "4 de 8"
            }
          ],
          "flows": [
            null,
            "quedan 4"
          ]
        },
        {
          "title": ".degradeBy(0.2): elige cuánto",
          "text": [
            "La mitad es mucho. La función <b>degradeBy</b> hace el mismo trabajo con la cantidad que tú elijas: <code>.degradeBy(0.2)</code> quita el 20% de los golpes.",
            "Con 8 hi-hats por ciclo eso son 1 o 2 quitados en la mayoría de los ciclos. Dentro del texto puedes escribir lo mismo como <code>\"hh*8?0.2\"</code>."
          ],
          "subs": {
            "pat": "s(\"hh*8\").degradeBy(0.2)",
            "dice": "quitar: 20% por golpe",
            "h1": "suena",
            "h4": "suena"
          },
          "metrics": [
            {
              "label": "Probabilidad de quitar",
              "value": "20%"
            },
            {
              "label": "Suenan este ciclo",
              "value": "6 de 8"
            }
          ],
          "flows": [
            null,
            "quedan 6"
          ]
        },
        {
          "title": "Los dados leen el reloj",
          "text": [
            "Aquí viene la sorpresa. Strudel no tira dados nuevos en cada ejecución. Calcula cada elección \"aleatoria\" a partir del tiempo: qué ciclo y en qué punto de él. Esto es <b>azar repetible</b>.",
            "Para con Ctrl+. y vuelve a empezar: el ciclo 3 quita exactamente los mismos hi-hats. Lo que Mara ensayó es lo que oye el público."
          ],
          "takeaway": "Mismo código + mismo ciclo = mismo resultado \"aleatorio\".",
          "metrics": [
            {
              "label": "Ensayo, ciclo 3",
              "value": "6 de 8"
            },
            {
              "label": "Esta noche, ciclo 3",
              "value": "los mismos 6"
            }
          ],
          "flows": [
            "ciclo 3",
            "mismos huecos"
          ]
        },
        {
          "title": ".sometimes: cambia golpes, los conserva todos",
          "text": [
            "El azar también puede cambiar golpes sin quitarlos. <code>.sometimes(x =&gt; x.speed(2))</code> aplica la función a más o menos la mitad de los golpes.",
            "Esos hi-hats suenan al doble de velocidad, así que suenan más cortos y más agudos. <b>sometimes</b> es repetible de la misma forma: cambian los mismos hi-hats cada vez que llega el ciclo 3 tras empezar de nuevo."
          ],
          "takeaway": "? y degradeBy quitan golpes, sometimes los cambia. Los tres dan el mismo resultado en el mismo ciclo.",
          "subs": {
            "pat": ".sometimes(x => x.speed(2))",
            "dice": "cambiar: 50% por golpe",
            "h0": "speed 2",
            "h1": "speed 1",
            "h2": "speed 2",
            "h3": "speed 1",
            "h4": "speed 1",
            "h5": "speed 2",
            "h6": "speed 2",
            "h7": "speed 1"
          },
          "labels": {
            "d-h": "cambiar o no"
          },
          "metrics": [
            {
              "label": "Hi-hats que suenan",
              "value": "8 de 8"
            },
            {
              "label": "Cambiados este ciclo",
              "value": "4"
            }
          ],
          "flows": [
            "ciclo 3",
            "cambia 4"
          ]
        }
      ],
      "quiz": [
        {
          "q": "En el ensayo, s(\"cp*8?\") dejó un hueco al inicio del ciclo 10 que a Mara le encantó. Esta noche empieza el set desde el principio con el mismo código. ¿Qué pasa en el ciclo 10?",
          "options": [
            "El mismo hueco: las elecciones al azar dependen solo del tiempo",
            "Seguramente otra cosa: cada ejecución tira dados nuevos",
            "Ningún hueco: el azar se apaga tras la primera ejecución",
            "Depende de lo rápido que sea su portátil"
          ],
          "why": "Strudel calcula los valores \"aleatorios\" a partir de la posición en el tiempo. El mismo código, preguntado por el mismo ciclo, da la misma respuesta en cada ejecución."
        },
        {
          "q": "Toca s(\"cp*16\").degradeBy(0.25). ¿Cuántos claps oye por ciclo más o menos, de media?",
          "options": [
            "12",
            "4",
            "16",
            "8"
          ],
          "why": "degradeBy(0.25) quita el 25% de los eventos. Un cuarto de 16 es 4, así que quedan unos 12. El número exacto varía de un ciclo a otro."
        }
      ]
    },
    "every-fourth-cycle": {
      "title": "Cambia un ciclo de cada cuatro",
      "summary": "Mara añade un fill de batería que llega solo cada 8 segundos: lastOf deja tres ciclos en paz y cambia el cuarto.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "s(\"bd hh sd hh\")"
        },
        "fn": {
          "label": "Función",
          "sub": ".lastOf(4, x => x.fast(2))",
          "tag": "función"
        },
        "k0": {
          "label": "1.er ciclo",
          "sub": "4 golpes"
        },
        "k1": {
          "label": "2.º ciclo",
          "sub": "4 golpes"
        },
        "k2": {
          "label": "3.er ciclo",
          "sub": "4 golpes"
        },
        "k3": {
          "label": "4.º ciclo",
          "sub": "4 golpes"
        },
        "z0": {
          "label": "bd",
          "sub": "0,25 s"
        },
        "z1": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "z2": {
          "label": "sd",
          "sub": "0,25 s"
        },
        "z3": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "z4": {
          "label": "bd",
          "sub": "0,25 s"
        },
        "z5": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "z6": {
          "label": "sd",
          "sub": "0,25 s"
        },
        "z7": {
          "label": "hh",
          "sub": "0,25 s"
        },
        "rule": {
          "label": "Cuenta ciclos, cambia uno",
          "sub": ".lastOf(8, x => x.rev()): cada 8.º ciclo al revés, una vez cada 16 s"
        }
      },
      "edges": {
        "p-f": "cada ciclo",
        "f-l": "solo el 4.º",
        "f-f": "solo el 1.º"
      },
      "groups": {
        "g1": "4 ciclos = 8 s",
        "g2": "dentro del 4.º ciclo: 2 s"
      },
      "steps": [
        {
          "title": "Cuatro ciclos, todos iguales",
          "text": [
            "El loop de batería de Mara toca los mismos 4 golpes en cada ciclo: 16 golpes en 8 segundos, sin ninguna señal por el camino.",
            "Los bateristas marcan el final de un grupo de compases con un <b>fill</b>: una variación corta y más movida que dice \"aquí empieza algo nuevo\". Mara quiere uno sin tocar el teclado cada vez."
          ],
          "metrics": [
            {
              "label": "4 ciclos",
              "value": "8 s"
            },
            {
              "label": "Golpes",
              "value": "16"
            }
          ]
        },
        {
          "title": "lastOf(4, …) elige el cuarto",
          "text": [
            "<b>lastOf</b> recibe una cuenta y una función. Cuenta los ciclos en grupos de 4 y aplica la función solo al último de cada grupo.",
            "Los ciclos 1 a 3 pasan sin tocarse. El 4.º pasa por <code>x =&gt; x.fast(2)</code>, la forma de función flecha que conoces de off."
          ],
          "subs": {
            "k3": "8 golpes"
          },
          "metrics": [
            {
              "label": "Sin tocar",
              "value": "3 ciclos"
            },
            {
              "label": "Cambiado",
              "value": "1 ciclo"
            }
          ],
          "flows": [
            null,
            "fast(2)"
          ]
        },
        {
          "title": "El fill: 8 golpes en 2 segundos",
          "text": [
            "Dentro del 4.º ciclo el loop suena al <b>doble de velocidad</b>: bd hh sd hh dos veces, 8 golpes de 0,25 s.",
            "Luego la cuenta vuelve a empezar y siguen tres ciclos tranquilos. El fill vuelve cada 4 × 2 s = 8 s. Un grupo de 4 ciclos ahora tiene 4 + 4 + 4 + 8 = 20 golpes."
          ],
          "takeaway": "lastOf(4, f): tres ciclos como están escritos, el cuarto pasa por f.",
          "metrics": [
            {
              "label": "Fill cada",
              "value": "8 s"
            },
            {
              "label": "Golpes cada 8 s",
              "value": "20"
            }
          ]
        },
        {
          "title": "firstOf(4, …) elige el primero",
          "text": [
            "<b>firstOf</b> es la imagen en espejo: misma cuenta, misma función, aplicada al primer ciclo de cada 4.",
            "Ahora el ciclo movido abre cada grupo y le siguen tres tranquilos. Usa lastOf para llevar hacia un cambio, firstOf para anunciarlo."
          ],
          "subs": {
            "fn": ".firstOf(4, x => x.fast(2))",
            "k0": "8 golpes",
            "k3": "4 golpes"
          },
          "metrics": [
            {
              "label": "Cambiado",
              "value": "1.º de 4"
            },
            {
              "label": "Golpes cada 8 s",
              "value": "20"
            }
          ],
          "flows": [
            "fast(2)"
          ]
        },
        {
          "title": "Cualquier cuenta, cualquier función",
          "text": [
            "Los dos argumentos son libres. <code>.lastOf(8, x =&gt; x.rev())</code> toca cada 8.º ciclo al revés, una vez cada 16 segundos.",
            "Quien escucha siente la música en grupos de 4 u 8 ciclos, llamados <b>frases</b>. Con una línea, el loop de Mara marca sus propias frases mientras ella tiene las manos ocupadas en otra cosa."
          ],
          "takeaway": "firstOf y lastOf cuentan ciclos y cambian uno de cada n. Un fill que se toca solo.",
          "subs": {
            "fn": ".lastOf(n, x => …)",
            "k0": "4 golpes",
            "k3": "cambiado"
          }
        }
      ],
      "quiz": [
        {
          "q": "Mara escribe s(\"bd sd\").lastOf(8, x => x.fast(2)) al tempo por defecto (un ciclo = 2 s). ¿Cada cuánto llega el ciclo rápido?",
          "options": [
            "Cada 16 s",
            "Cada 8 s",
            "Cada 2 s",
            "Cada 4 s"
          ],
          "why": "lastOf(8, …) cambia un ciclo de cada 8. Ocho ciclos de 2 s son 16 s."
        },
        {
          "q": "Toca s(\"bd sd\").firstOf(3, x => x.fast(2)). ¿Cuántos golpes hay en los primeros 3 ciclos?",
          "options": [
            "8",
            "6",
            "12",
            "10"
          ],
          "why": "Solo se duplica el primero de cada 3 ciclos: 4 golpes, luego 2, luego 2. Eso suma 8."
        }
      ]
    },
    "struct-and-mask": {
      "title": "Una plantilla sobre un patrón: struct y mask",
      "summary": "Mara pone un segundo patrón muy simple sobre su acorde, como una plantilla: struct le da un ritmo al acorde, mask enciende y apaga ciclos enteros.",
      "nodes": {
        "pat": {
          "label": "Patrón",
          "sub": "note(\"[c3,eb3,g3]\")"
        },
        "fn": {
          "label": "Plantilla",
          "sub": ".struct(\"x ~ x x\")",
          "tag": "función"
        },
        "out": {
          "label": "Altavoces",
          "sub": "lo que pasa",
          "tag": "audio"
        },
        "a": {
          "label": "Acorde de C menor: c3 eb3 g3",
          "sub": "mantenido los 2 s enteros"
        },
        "b0": {
          "label": "x",
          "sub": "0 s"
        },
        "b1": {
          "label": "~",
          "sub": "0,5 s"
        },
        "b2": {
          "label": "x",
          "sub": "1 s"
        },
        "b3": {
          "label": "x",
          "sub": "1,5 s"
        },
        "c0": {
          "label": "acorde",
          "sub": "casilla de 0,5 s"
        },
        "c1": {
          "label": "silencio",
          "sub": "0,5 s"
        },
        "c2": {
          "label": "acorde",
          "sub": "casilla de 0,5 s"
        },
        "c3": {
          "label": "acorde",
          "sub": "casilla de 0,5 s"
        },
        "ma0": {
          "label": "1.er ciclo",
          "sub": "acorde, silencio, acorde, acorde"
        },
        "ma1": {
          "label": "2.º ciclo",
          "sub": "acorde, silencio, acorde, acorde"
        },
        "mb0": {
          "label": "1",
          "sub": "deja pasar"
        },
        "mb1": {
          "label": "0",
          "sub": "bloquea"
        },
        "mc0": {
          "label": "3 acordes",
          "sub": "de 0 s a 2 s"
        },
        "mc1": {
          "label": "silencio",
          "sub": "de 2 s a 4 s"
        },
        "rule": {
          "label": "struct: la plantilla decide CUÁNDO · mask: la plantilla decide SI",
          "sub": "las notas siempre vienen del patrón de debajo"
        }
      },
      "edges": {},
      "groups": {
        "g1": "un ciclo = 2 s",
        "g2": "dos ciclos = 4 s"
      },
      "steps": [
        {
          "title": "Un acorde sin ritmo",
          "text": [
            "Mara toca un acorde de C menor: c3, eb3 y g3 juntos. Escrito así suena una vez por ciclo y dura los 2 segundos enteros.",
            "Las notas están bien, pero nada se mueve. Quiere que el mismo acorde golpee con un <b>ritmo</b>, y no quiere volver a escribir las tres notas en cada golpe."
          ],
          "metrics": [
            {
              "label": "Acordes por ciclo",
              "value": "1"
            },
            {
              "label": "Duración",
              "value": "2 s"
            }
          ]
        },
        {
          "title": "struct: un ritmo escrito con x y ~",
          "text": [
            "<b>struct</b> recibe un segundo patrón que no tiene ninguna nota, solo un ritmo. Una <code>x</code> significa \"aquí empieza algo\", un <code>~</code> significa \"aquí nada\".",
            "<code>.struct(\"x ~ x x\")</code> corta el ciclo en 4 casillas de 0,5 s: golpe, silencio, golpe, golpe."
          ],
          "metrics": [
            {
              "label": "Casillas",
              "value": "4 × 0,5 s"
            },
            {
              "label": "x",
              "value": "3"
            },
            {
              "label": "~",
              "value": "1"
            }
          ]
        },
        {
          "title": "El acorde se asoma por los huecos",
          "text": [
            "Piensa en el ritmo como una <b>plantilla</b> puesta sobre el acorde. Donde hay una x, el acorde pasa. Donde hay un ~, no pasa.",
            "Los altavoces tocan el acorde en 0 s, 1 s y 1,5 s, cada vez en su propia casilla de 0,5 s. Las notas vienen del primer patrón, los tiempos de la plantilla."
          ],
          "takeaway": "struct conserva las notas y reemplaza el ritmo.",
          "metrics": [
            {
              "label": "Acordes por ciclo",
              "value": "3"
            },
            {
              "label": "Una casilla",
              "value": "0,5 s"
            }
          ],
          "flows": [
            "acorde",
            null,
            null
          ]
        },
        {
          "title": "mask: una plantilla para ciclos enteros",
          "text": [
            "<b>mask</b> usa 1 y 0 de la misma forma, pero no añade ritmo. Solo decide si lo que ya está ahí puede pasar: 1 lo deja pasar, 0 lo bloquea.",
            "<code>.mask(\"&lt;1 0&gt;\")</code> tiene un valor por ciclo. Los acordes suenan 2 s, luego 2 s de silencio, y así."
          ],
          "subs": {
            "pat": "acorde + ritmo",
            "fn": ".mask(\"<1 0>\")"
          },
          "metrics": [
            {
              "label": "Ciclo 1",
              "value": "3 acordes"
            },
            {
              "label": "Ciclo 2",
              "value": "0 acordes"
            }
          ]
        },
        {
          "title": "Dos plantillas, dos preguntas",
          "text": [
            "Las dos funciones ponen un patrón simple de sí/no sobre otro patrón. struct responde <em>cuándo</em> pasan las cosas. mask responde <em>si</em> pasan.",
            "Esto mantiene <b>ritmo y notas separados</b>: Mara puede cambiar el acorde y dejar el ritmo, o cambiar el ritmo y dejar el acorde, editando un solo texto."
          ],
          "takeaway": "struct(\"x ~ x x\") impone un ritmo. mask(\"&lt;1 0&gt;\") lo deja pasar o lo silencia."
        }
      ],
      "quiz": [
        {
          "q": "Mara toca note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). ¿Qué oye en un ciclo de 2 s?",
          "options": [
            "Tres notas de bajo de 0,5 s, con silencio de 1 s a 1,5 s",
            "Una nota de bajo que dura 2 s",
            "Cuatro notas de bajo de 0,5 s",
            "Tres notas de bajo que se reparten los 2 s a partes iguales"
          ],
          "why": "struct impone su ritmo a la nota. Cuatro casillas de 0,5 s: x, x, ~, x. La nota suena en las tres casillas con x y la tercera casilla queda en silencio."
        },
        {
          "q": "Añade .mask(\"<1 1 1 0>\") a su bombo s(\"bd*4\"). ¿Qué pasa?",
          "options": [
            "El bombo suena 3 ciclos (6 s) y luego calla 1 ciclo (2 s)",
            "El bombo toca 3 de sus 4 golpes en cada ciclo",
            "El bombo recibe un ritmo nuevo de 3 golpes",
            "El bombo suena solo cada 4.º ciclo"
          ],
          "why": "Los corchetes angulares dan un valor por ciclo. mask deja pasar el patrón donde el valor es 1 y lo bloquea donde es 0. Nunca añade ni mueve golpes."
        }
      ]
    }
});
