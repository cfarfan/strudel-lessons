// Español: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "lpf-closes-the-door": {
      "title": "Un filtro paso bajo les cierra la puerta a los agudos",
      "summary": "El bajo sawtooth de Mara zumba demasiado. Un número, el cutoff de un filtro paso bajo, decide cuánto de los agudos pasa: de apagado a brillante.",
      "nodes": {
        "osc": {
          "label": "Bajo sawtooth",
          "sub": "muchos armónicos",
          "tag": "synth"
        },
        "lpf": {
          "label": "Filtro paso bajo",
          "sub": "cutoff: 800 Hz",
          "tag": "efecto"
        },
        "out": {
          "label": "Altavoces",
          "sub": "brillante y zumbón",
          "tag": "audio"
        },
        "f1": {
          "label": "0–200",
          "sub": "fuerte"
        },
        "f2": {
          "label": "200–400",
          "sub": "fuerte"
        },
        "f3": {
          "label": "400–800",
          "sub": "fuerte"
        },
        "f4": {
          "label": "800–2000",
          "sub": "fuerte"
        },
        "f5": {
          "label": "2000–5000",
          "sub": "fuerte"
        },
        "f6": {
          "label": "5000+",
          "sub": "fuerte"
        }
      },
      "edges": {},
      "groups": {
        "spec": "lo que hay en el sonido, de grave a agudo (Hz)"
      },
      "steps": [
        {
          "title": "El bajo zumba demasiado",
          "text": [
            "El bajo sawtooth de Mara toca notas graves: c2 son unos 65 Hz. Pero una sawtooth también lleva armónicos muy por encima de la nota, hasta los miles de Hz.",
            "Esos agudos son el zumbido. Todo el rango, de grave a agudo, se llama el <b>espectro</b> del sonido. Ahora mismo llega entero a los altavoces."
          ],
          "metrics": [
            {
              "label": "Nota c2",
              "value": "65 Hz"
            },
            {
              "label": "Armónicos",
              "value": "hasta 5000 Hz y más"
            }
          ],
          "flows": [
            "graves",
            "agudos"
          ]
        },
        {
          "title": ".lpf(800) deja pasar los graves",
          "text": [
            "Añade <code>.lpf(800)</code>, un <b>filtro paso bajo</b>. Los graves lo atraviesan. Todo lo que está por encima de 800 Hz se atenúa, más cuanto más agudo es.",
            "Es una puerta que se cierra ante una sala ruidosa: el golpe grave sigue pasando, el chisporroteo se queda dentro."
          ],
          "takeaway": "El número es el cutoff (frecuencia de corte) en Hz: lo de abajo pasa, lo de arriba se apaga.",
          "subs": {
            "out": "cálido, menos zumbido",
            "f1": "pasa",
            "f2": "pasa",
            "f3": "pasa",
            "f4": "atenuado",
            "f5": "atenuado",
            "f6": "atenuado"
          },
          "metrics": [
            {
              "label": "Cutoff",
              "value": "800 Hz"
            },
            {
              "label": "Sonido",
              "value": "cálido"
            }
          ],
          "flows": [
            "graves",
            "agudos",
            "graves"
          ]
        },
        {
          "title": "200: la puerta está cerrada",
          "text": [
            "Baja el <b>cutoff</b> a 200: <code>.lpf(200)</code>. Ahora solo pasa la parte más grave.",
            "El bajo se vuelve un zumbido sordo y apagado. Suena como estar fuera del club con la puerta cerrada: sientes el bajo y no oyes nada más."
          ],
          "subs": {
            "lpf": "cutoff: 200 Hz",
            "out": "apagado",
            "f2": "atenuado",
            "f3": "atenuado"
          },
          "metrics": [
            {
              "label": "Cutoff",
              "value": "200 Hz"
            },
            {
              "label": "Sonido",
              "value": "apagado"
            }
          ],
          "flows": [
            "graves profundos"
          ]
        },
        {
          "title": "5000: la puerta está abierta de par en par",
          "text": [
            "Ahora al revés: <code>.lpf(5000)</code>. Pasa casi todo el espectro y el bajo vuelve a ser <b>brillante</b>, casi tan zumbón como sin filtro.",
            "Número bajo, sonido oscuro. Número alto, sonido brillante. Mara vuelve a 800 para un bajo cálido."
          ],
          "subs": {
            "lpf": "cutoff: 5000 Hz",
            "out": "brillante",
            "f2": "pasa",
            "f3": "pasa",
            "f4": "pasa",
            "f5": "pasa"
          },
          "metrics": [
            {
              "label": "Cutoff",
              "value": "5000 Hz"
            },
            {
              "label": "Sonido",
              "value": "brillante"
            }
          ],
          "flows": [
            "graves",
            "agudos"
          ]
        },
        {
          "title": "El cutoff puede ser un patrón",
          "text": [
            "El número también puede ser mini-notación. <code>.lpf(\"&lt;400 2000&gt;\")</code> da un cutoff por ciclo: 2 s oscuro en 400 y luego 2 s más brillante en 2000.",
            "La puerta se abre y se cierra sola cada 4 s. Este es el primer <b>filtro en movimiento</b> de Mara, el sonido de una subida."
          ],
          "takeaway": "Cutoff bajo = oscuro, cutoff alto = brillante, y el cutoff puede cambiar con el tiempo.",
          "subs": {
            "lpf": "400 y luego 2000 Hz",
            "out": "oscuro y luego brillante",
            "f3": "aparece y desaparece",
            "f4": "aparece y desaparece",
            "f5": "atenuado"
          },
          "metrics": [
            {
              "label": "Ciclo 1",
              "value": "400 Hz"
            },
            {
              "label": "Ciclo 2",
              "value": "2000 Hz"
            },
            {
              "label": "Se repite cada",
              "value": "4 s"
            }
          ],
          "flows": [
            "400",
            "2000"
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara pone .lpf(300) en sus hi-hats: s(\"hh*8\").lpf(300). Un hi-hat es casi todo frecuencias agudas. ¿Qué pasa?",
          "options": [
            "Los hi-hats casi desaparecen: poco de su sonido está por debajo de 300 Hz",
            "Los hi-hats se vuelven más brillantes y afilados",
            "No cambia nada, porque los filtros solo funcionan con synths",
            "Los hi-hats suenan más graves"
          ],
          "why": "Un filtro paso bajo atenúa lo que está por encima del cutoff. A un sonido que vive casi entero por encima de 300 Hz le queda muy poco. Los filtros funcionan igual con samples y con synths, y no cambian la altura."
        },
        {
          "q": "Su bajo tiene .lpf(\"<300 3000>\") y un ciclo dura 2 s. ¿Qué oye?",
          "options": [
            "Un ciclo apagado y luego un ciclo brillante, por turnos",
            "Un barrido suave de 300 a 3000 Hz dentro de cada ciclo",
            "Cada nota alterna entre apagada y brillante"
          ],
          "why": "Los corchetes angulares dan un valor por ciclo, así que el cutoff es 300 durante 2 s y 3000 durante los 2 s siguientes. El cambio es un salto, no un deslizamiento."
        }
      ]
    },
    "effects-run-in-a-fixed-order": {
      "title": "Tú eliges los efectos, Strudel elige el orden",
      "summary": "Mara encadena tres efectos en su bajo y se pregunta si el orden importa. No importa: Strudel siempre los aplica en su propio orden, y cada efecto solo se puede usar una vez.",
      "nodes": {
        "ca": {
          "label": "Mara escribe",
          "sub": ".pan(0).lpf(800).gain(.8)",
          "tag": "REPL"
        },
        "card": {
          "label": "Ajustes de una nota",
          "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
          "tag": "valores"
        },
        "cb": {
          "label": "Al revés",
          "sub": ".gain(.8).lpf(800).pan(0)",
          "tag": "REPL"
        },
        "osc": {
          "label": "Bajo",
          "sub": "sawtooth",
          "tag": "synth"
        },
        "gain": {
          "label": "gain",
          "sub": "0,8"
        },
        "lpf": {
          "label": "lpf",
          "sub": "800 Hz"
        },
        "dist": {
          "label": "distort",
          "sub": "sin usar"
        },
        "pan": {
          "label": "pan",
          "sub": "0 = izquierda"
        },
        "out": {
          "label": "Altavoces",
          "sub": "lado izquierdo",
          "tag": "audio"
        }
      },
      "edges": {},
      "groups": {
        "chain": "El orden de Strudel"
      },
      "steps": [
        {
          "title": "Tres efectos, escritos como se le ocurrieron",
          "text": [
            "Mara da forma a su bajo con tres <b>efectos</b>: <code>.pan(0)</code> lo manda al altavoz izquierdo, <code>.lpf(800)</code> quita el zumbido, <code>.gain(.8)</code> lo baja un poco.",
            "Escribió pan primero. ¿El sonido pasa primero por pan? ¿Sonaría distinto con otro orden?"
          ],
          "metrics": [
            {
              "label": "Efectos",
              "value": "3"
            },
            {
              "label": "Orden escrito",
              "value": "pan, lpf, gain"
            }
          ],
          "flows": [
            "¿qué orden?"
          ]
        },
        {
          "title": "Strudel tiene su propio orden",
          "text": [
            "No. Dentro de Strudel los efectos están en una fila fija, la <b>cadena de señal</b>, y cada sonido la recorre de izquierda a derecha: primero gain, luego lpf, y pan casi al final.",
            "Los efectos que no pidió, como distort, se saltan."
          ],
          "metrics": [
            {
              "label": "Orden escrito",
              "value": "pan, lpf, gain"
            },
            {
              "label": "Orden real",
              "value": "gain, lpf, pan"
            }
          ],
          "flows": [
            "bajo",
            null,
            null,
            null,
            null
          ]
        },
        {
          "title": "Escrito al revés, suena igual",
          "text": [
            "Prueba al revés: <code>.gain(.8).lpf(800).pan(0)</code>. Las dos líneas entran en la misma cadena, por el mismo sitio.",
            "Las dos versiones son <b>idénticas</b> al oído. Puede escribir los efectos en el orden que mejor se lea."
          ],
          "takeaway": "El orden en que escribes los efectos no cambia el sonido.",
          "metrics": [
            {
              "label": "Versión 1",
              "value": "gain, lpf, pan"
            },
            {
              "label": "Versión 2",
              "value": "gain, lpf, pan"
            }
          ],
          "flows": [
            "pan, lpf, gain",
            "gain, lpf, pan"
          ]
        },
        {
          "title": "Por qué: cada llamada solo rellena un valor",
          "text": [
            "<code>.lpf(800)</code> no filtra nada en el momento. Escribe un <b>ajuste</b> en la nota: cutoff = 800. <code>.gain(.8)</code> escribe gain = 0.8, y así con los demás.",
            "Tres ajustes en una ficha son la misma ficha en cualquier orden. La cadena lee la ficha después, en su propio orden."
          ],
          "metrics": [
            {
              "label": "Ajustes en la nota",
              "value": "3"
            },
            {
              "label": "Casillas por efecto",
              "value": "1"
            }
          ],
          "flows": [
            "3 valores",
            "3 valores",
            "cutoff 800"
          ]
        },
        {
          "title": "La trampa: un segundo lpf reemplaza al primero",
          "text": [
            "Mara quiere filtrar, distorsionar y volver a filtrar: <code>.lpf(200).distort(3).lpf(2000)</code>. Pero la nota solo tiene <b>una casilla</b> para el cutoff.",
            "El 2000 sobrescribe el 200. La cadena filtra una vez, a 2000 Hz, y luego distorsiona. Cada efecto actúa una vez por patrón."
          ],
          "takeaway": "Tú eliges los efectos y sus valores. Strudel fija el orden, y cada efecto cuenta una vez.",
          "subs": {
            "ca": "lpf 200, distort 3, lpf 2000",
            "card": "{ cutoff: 2000, distort: 3 }",
            "lpf": "2000 Hz",
            "dist": "3",
            "gain": "sin usar",
            "pan": "sin usar",
            "out": "un solo filtro"
          },
          "metrics": [
            {
              "label": ".lpf(200)",
              "value": "sobrescrito"
            },
            {
              "label": "Filtros aplicados",
              "value": "1, no 2"
            }
          ],
          "flows": [
            "200, 2000",
            "cutoff 2000"
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Suenan distinto s(\"hh*8\").pan(1).gain(.5) y s(\"hh*8\").gain(.5).pan(1)?",
          "options": [
            "No: Strudel aplica gain antes que pan en los dos",
            "Sí: el primero hace el pan antes de bajar el volumen",
            "Sí: solo se aplica el último efecto escrito"
          ],
          "why": "Cada llamada solo guarda un valor en el evento. Luego la cadena de señal corre en su propio orden fijo, donde gain va antes que pan."
        },
        {
          "q": "Mara escribe s(\"bd*4\").gain(.5).gain(1). ¿Qué tan fuerte suena el bombo?",
          "options": [
            "Gain 1: el segundo valor reemplaza al primero",
            "Gain 0.5: gana el primer valor",
            "Gain 1.5: los dos valores se suman"
          ],
          "why": "Hay una casilla por efecto. Llamar al mismo efecto dos veces en un patrón sobrescribe el valor anterior."
        }
      ]
    },
    "delay-and-reverb-share-an-orbit": {
      "title": "Delay y reverb son salas compartidas",
      "summary": "Mara le da a su melodía una gran sala y a su batería un cuarto pequeño, y una de las dos pierde: el reverb y el delay los comparten todos los patrones del mismo orbit.",
      "nodes": {
        "mel": {
          "label": "Melodía",
          "sub": ".room(.8).roomsize(8)",
          "tag": "patrón"
        },
        "drums": {
          "label": "Batería",
          "sub": ".room(.2).roomsize(1)",
          "tag": "patrón"
        },
        "rev1": {
          "label": "Reverb",
          "sub": "tamaño 8: una gran sala",
          "tag": "efecto"
        },
        "del1": {
          "label": "Delay",
          "sub": "ecos",
          "tag": "efecto"
        },
        "rev2": {
          "label": "Reverb",
          "sub": "tamaño 1: un cuarto pequeño",
          "tag": "efecto"
        },
        "del2": {
          "label": "Delay",
          "sub": "libre para usar",
          "tag": "efecto"
        },
        "out": {
          "label": "Altavoces",
          "sub": "melodía en una gran sala",
          "tag": "audio"
        }
      },
      "edges": {},
      "groups": {
        "o1": "orbit 1 (por defecto)",
        "o2": "orbit 2"
      },
      "steps": [
        {
          "title": "Una gran sala para la melodía",
          "text": [
            "Mara quiere que su melodía de piano flote. <code>.room(.8)</code> la manda a un <b>reverb</b>, el sonido de una sala, y <code>.roomsize(8)</code> convierte esa sala en una gran sala.",
            "<code>.delay(.5)</code> también la manda a un delay, que la repite en forma de ecos."
          ],
          "metrics": [
            {
              "label": "room",
              "value": "0,8"
            },
            {
              "label": "roomsize",
              "value": "8"
            },
            {
              "label": "delay",
              "value": "0,5"
            }
          ],
          "flows": [
            "envío .8",
            "envío .5",
            "gran sala",
            "ecos"
          ]
        },
        {
          "title": "Viven fuera del patrón",
          "text": [
            "Un filtro pertenece a un patrón. El reverb y el delay no: Strudel guarda uno de cada en una caja llamada <b>orbit</b>, y todos los patrones empiezan en el orbit 1.",
            "Un patrón solo decide cuánto de sí mismo envía: 0,8 al reverb, 0,5 al delay."
          ],
          "metrics": [
            {
              "label": "Orbit 1",
              "value": "1 reverb + 1 delay"
            },
            {
              "label": "Patrones en él",
              "value": "1"
            }
          ],
          "flows": [
            "envío .8",
            "envío .5"
          ]
        },
        {
          "title": "La batería entra en la misma sala",
          "text": [
            "Para la batería, Mara quiere lo contrario: un toque de un cuarto pequeño y seco. Escribe <code>.room(.2).roomsize(1)</code>.",
            "La batería también está en el orbit 1. Su sonido, y su petición de tamaño 1, van al <b>mismo reverb</b> que está usando la melodía."
          ],
          "metrics": [
            {
              "label": "Orbit 1",
              "value": "1 reverb + 1 delay"
            },
            {
              "label": "Patrones en él",
              "value": "2"
            }
          ],
          "flows": [
            "tamaño 8",
            "tamaño 1"
          ]
        },
        {
          "title": "La trampa: una sala no puede tener dos tamaños",
          "text": [
            "Cuánto enviar lo elige cada patrón. El tamaño de la sala no: un reverb tiene <b>un solo tamaño</b>.",
            "La melodía pide 8 y la batería pide 1. No pueden tenerlo las dos, y el resultado es impredecible: la gran sala puede encogerse, o la batería puede ahogarse en ella."
          ],
          "subs": {
            "rev1": "¿tamaño 8 o tamaño 1?",
            "out": "una de las dos pierde"
          },
          "metrics": [
            {
              "label": "Tamaños pedidos",
              "value": "8 y 1"
            },
            {
              "label": "Reverbs",
              "value": "1"
            }
          ],
          "flows": [
            "tamaño 8",
            "tamaño 1",
            "?"
          ]
        },
        {
          "title": ".orbit(2): una sala propia",
          "text": [
            "Mara añade <code>.orbit(2)</code> a la batería. Eso la mueve a un segundo orbit, con <b>su propio reverb y delay</b>.",
            "Ahora la melodía conserva su gran sala de tamaño 8 en el orbit 1, y la batería tiene su cuarto pequeño de tamaño 1 en el orbit 2."
          ],
          "takeaway": "Un reverb y un delay por orbit. Ajustes distintos necesitan orbits distintos.",
          "subs": {
            "rev1": "tamaño 8: una gran sala",
            "out": "gran sala + batería seca",
            "drums": "ahora con .orbit(2)"
          },
          "metrics": [
            {
              "label": "Orbit 1",
              "value": "melodía, tamaño 8"
            },
            {
              "label": "Orbit 2",
              "value": "batería, tamaño 1"
            }
          ],
          "flows": [
            "tamaño 8",
            "tamaño 1",
            "gran sala",
            "cuarto pequeño"
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara toca tres patrones con $: y ninguno tiene .orbit(). Los tres usan .room(). ¿Cuántos reverbs están funcionando?",
          "options": [
            "Uno, compartido por los tres",
            "Tres, uno por patrón",
            "Ninguno hasta que añada .orbit(1)"
          ],
          "why": "Todos los patrones empiezan en el orbit 1, y un orbit tiene exactamente un reverb y un delay. Los tres patrones envían al mismo."
        },
        {
          "q": "Su bajo tiene .delay(\".5:.25\") y sus hi-hats tienen .delay(\".5:.125\"): dos tiempos de eco distintos. Los ecos suenan mal. ¿Qué lo arregla?",
          "options": [
            "Añadir .orbit(2) a uno de los dos patrones",
            "Subir el nivel de delay de los dos a 1",
            "Escribir .delay() antes que los otros efectos"
          ],
          "why": "Los dos patrones comparten el único delay del orbit 1, y un delay tiene un solo tiempo de eco. Mover un patrón a otro orbit le da un delay propio."
        }
      ]
    }
});
