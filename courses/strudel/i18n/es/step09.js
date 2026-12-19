// Español: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "a-signal-is-a-moving-knob": {
      "title": "Una señal es una perilla que gira sola",
      "summary": "Los ocho hi-hats de Mara suenan todos al mismo volumen. Una palabra, saw, gira la perilla de volumen por ella: cada golpe lee la perilla en el momento en que empieza.",
      "nodes": {
        "pat": {
          "label": "Hi-hats",
          "sub": "s(\"hh*8\").gain(.5)",
          "tag": "patrón"
        },
        "sig": {
          "label": "Señal",
          "sub": "saw: 0 → 1 cada 2 s",
          "tag": "señal"
        },
        "out": {
          "label": "Altavoces",
          "sub": "8 golpes iguales",
          "tag": "audio"
        },
        "h0": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "0 s"
        },
        "h1": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "0,25 s"
        },
        "h2": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "0,5 s"
        },
        "h3": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "0,75 s"
        },
        "h4": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "1 s"
        },
        "h5": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "1,25 s"
        },
        "h6": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "1,5 s"
        },
        "h7": {
          "label": "hh",
          "sub": "gain 0,5",
          "tag": "1,75 s"
        }
      },
      "edges": {},
      "groups": {
        "cyc": "un ciclo = 2 s · cada golpe con su momento de inicio"
      },
      "steps": [
        {
          "title": "Ocho golpes, todos iguales",
          "text": [
            "Los hi-hats de Mara suenan 8 veces por ciclo, uno cada 0,25 s. Con <code>.gain(.5)</code> todos los golpes tienen el mismo volumen. Suena a máquina.",
            "Quiere que crezcan de flojo a fuerte. Escribir 8 números serviría, pero hay un camino más corto: un <b>valor que se mueve</b>."
          ],
          "metrics": [
            {
              "label": "Golpes por ciclo",
              "value": "8"
            },
            {
              "label": "Gain",
              "value": "0,5 siempre"
            }
          ],
          "flows": [
            "hh"
          ]
        },
        {
          "title": "saw: una rampa de 0 a 1",
          "text": [
            "Strudel trae valores que se mueven ya hechos, llamados <b>señales</b>. Una de ellas es <code>saw</code>: sube de forma constante de 0 a 1 durante un ciclo, cae de vuelta a 0 y vuelve a subir.",
            "Piensa en una perilla de volumen que gira una mano invisible, a ritmo parejo, cada 2 s. No lleva comillas: es un nombre, no mini-notación."
          ],
          "metrics": [
            {
              "label": "En 0 s",
              "value": "0"
            },
            {
              "label": "En 1 s",
              "value": "0,5"
            },
            {
              "label": "Justo antes de 2 s",
              "value": "casi 1"
            }
          ]
        },
        {
          "title": "Cada golpe lee la perilla cuando empieza",
          "text": [
            "Mara escribe <code>.gain(saw)</code>. Una señal no produce sonido ni golpes por sí sola. Cada hi-hat la <b>lee</b> una vez, en el momento en que empieza el golpe.",
            "El primer golpe empieza en 0 s y lee 0. El quinto empieza en 1 s, a media rampa: 0,5. El último empieza en 1,75 s: 0,875."
          ],
          "takeaway": "Una señal no tiene eventos. Cada evento la lee en su propio momento de inicio.",
          "subs": {
            "pat": "s(\"hh*8\").gain(saw)",
            "h0": "0",
            "h1": "0,125",
            "h2": "0,25",
            "h3": "0,375",
            "h4": "0,5",
            "h5": "0,625",
            "h6": "0,75",
            "h7": "0,875"
          },
          "metrics": [
            {
              "label": "Golpe 1",
              "value": "0"
            },
            {
              "label": "Golpe 5",
              "value": "0,5"
            },
            {
              "label": "Golpe 8",
              "value": "0,875"
            }
          ]
        },
        {
          "title": "De flojo a fuerte, en cada ciclo",
          "text": [
            "Ahora los hi-hats crecen: cada golpe es 0,125 más fuerte que el anterior, y a los 2 s la rampa vuelve a empezar. El primer golpe, con gain 0, no suena.",
            "Ningún golpe llega a 1, porque ningún golpe empieza justo al final de la rampa. Esa subida es un <b>crescendo</b>, escrito con una palabra."
          ],
          "subs": {
            "out": "de flojo a fuerte"
          },
          "metrics": [
            {
              "label": "Paso entre golpes",
              "value": "1 / 8 = 0,125"
            },
            {
              "label": "Golpe más fuerte",
              "value": "0,875"
            }
          ],
          "flows": [
            "flojo",
            "fuerte"
          ]
        },
        {
          "title": "Otras señales, otros movimientos",
          "text": [
            "Cambia una palabra y la perilla se mueve distinto. <code>sine</code> sube y baja con suavidad: sus 8 lecturas empiezan en 0,5, llegan a 1 en el tercer golpe y tocan 0 en el séptimo.",
            "<code>tri</code> sube y baja en líneas rectas, <code>square</code> salta entre 0 y 1, y <code>perlin</code> vaga al azar, con suavidad. Cada una es una <b>forma</b> distinta de movimiento."
          ],
          "takeaway": "Donde va un número, puede ir una señal: entonces el número se mueve con el tiempo.",
          "subs": {
            "pat": "s(\"hh*8\").gain(sine)",
            "sig": "sine: sube, baja, sube",
            "out": "una onda suave",
            "h0": "0,5",
            "h1": "0,85",
            "h2": "1",
            "h3": "0,85",
            "h4": "0,5",
            "h5": "0,15",
            "h6": "0",
            "h7": "0,15"
          },
          "metrics": [
            {
              "label": "sine en el golpe 1",
              "value": "0,5"
            },
            {
              "label": "en el golpe 3",
              "value": "1"
            },
            {
              "label": "en el golpe 7",
              "value": "0"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué gain recibe cada uno de los cuatro golpes de s(\"hh*4\").gain(saw)?",
          "options": [
            "0 · 0,25 · 0,5 · 0,75",
            "0,25 · 0,5 · 0,75 · 1",
            "0 · 0,33 · 0,67 · 1",
            "0,5 · 0,5 · 0,5 · 0,5"
          ],
          "why": "Cada golpe lee la rampa en su propio inicio: a 0, 1/4, 2/4 y 3/4 del ciclo. Ningún golpe empieza al final, así que ninguno lee 1."
        },
        {
          "q": "sine vale 0,5 al inicio del ciclo, 1 a un cuarto, 0,5 a la mitad y 0 a tres cuartos. En s(\"hh*4\").gain(sine), ¿qué golpe no suena?",
          "options": [
            "El cuarto",
            "El primero",
            "El tercero",
            "Ninguno"
          ],
          "why": "Los cuatro golpes empiezan a 0, 1/4, 1/2 y 3/4 del ciclo y leen 0,5; 1; 0,5 y 0. Gain 0 es silencio, así que el cuarto golpe no se oye."
        }
      ]
    },
    "range-and-slow-aim-the-signal": {
      "title": "range fija hasta dónde, slow fija cuánto dura",
      "summary": "Mara pone una sine en el filtro de su bajo y no oye nada. Dos funciones pequeñas apuntan la señal: range le da números útiles, slow estira un barrido a lo largo de 8 segundos.",
      "nodes": {
        "sig": {
          "label": "sine",
          "sub": "de 0 a 1 en 2 s",
          "tag": "señal"
        },
        "range": {
          "label": ".range(400, 2000)",
          "sub": "0 → 400, 1 → 2000",
          "tag": "función"
        },
        "slow": {
          "label": ".slow(4)",
          "sub": "4× más lento",
          "tag": "función"
        },
        "lpf": {
          "label": "Filtro del bajo",
          "sub": "cutoff: de 0 a 1 Hz",
          "tag": "efecto"
        },
        "out": {
          "label": "Altavoces",
          "sub": "silencio",
          "tag": "audio"
        },
        "q0": {
          "label": "inicio",
          "sub": "0 s · 1200 Hz"
        },
        "q1": {
          "label": "1/4",
          "sub": "0,5 s · 2000 Hz"
        },
        "q2": {
          "label": "1/2",
          "sub": "1 s · 1200 Hz"
        },
        "q3": {
          "label": "3/4",
          "sub": "1,5 s · 400 Hz"
        }
      },
      "edges": {},
      "groups": {
        "sweep": "un barrido de la sine, leído en cuatro momentos"
      },
      "steps": [
        {
          "title": "La trampa: una sine directa al filtro",
          "text": [
            "Mara quiere que el filtro de su bajo se abra y se cierre solo, así que escribe <code>.lpf(sine)</code>. El bajo se queda en silencio.",
            "Una señal se mueve entre 0 y 1. Como cutoff eso significa de 0 a 1 Hz, y casi nada es tan grave. La perilla gira, pero en el <b>rango</b> de números equivocado."
          ],
          "metrics": [
            {
              "label": "Señal",
              "value": "de 0 a 1"
            },
            {
              "label": "Cutoff",
              "value": "de 0 a 1 Hz"
            },
            {
              "label": "Se oye",
              "value": "nada"
            }
          ],
          "flows": [
            "0 … 1",
            "nada"
          ]
        },
        {
          "title": "range: hasta dónde llega la perilla",
          "text": [
            "<code>.range(400, 2000)</code> <b>reescala</b> la señal: 0 se vuelve 400 y 1 se vuelve 2000. El medio, 0,5, cae a mitad de camino: 400 + 0,5 × 1600 = 1200.",
            "Ahora el cutoff se mueve entre 400 Hz (oscuro) y 2000 Hz (brillante), y el bajo ha vuelto."
          ],
          "takeaway": "range(bajo, alto) convierte 0–1 en los números que necesita el efecto.",
          "subs": {
            "lpf": "de 400 a 2000 Hz",
            "out": "oscuro ↔ brillante"
          },
          "metrics": [
            {
              "label": "0",
              "value": "400 Hz"
            },
            {
              "label": "0,5",
              "value": "1200 Hz"
            },
            {
              "label": "1",
              "value": "2000 Hz"
            }
          ],
          "flows": [
            "0,5",
            "1200 Hz",
            "bajo"
          ]
        },
        {
          "title": "Un barrido por ciclo es demasiado rápido",
          "text": [
            "Una sine hace una subida y bajada completa por ciclo. Cada una de las 4 notas de bajo la lee en su propio inicio: 1200, 2000, 1200 y luego 400 Hz.",
            "Todo el <b>barrido</b>, a brillante y de vuelta a oscuro, se acaba en 2 s. Suena a temblor nervioso, y Mara quiere una subida lenta."
          ],
          "metrics": [
            {
              "label": "Un barrido",
              "value": "1 ciclo = 2 s"
            },
            {
              "label": "Notas por barrido",
              "value": "4"
            }
          ]
        },
        {
          "title": "slow: cuánto dura un barrido",
          "text": [
            "<code>.slow(4)</code> <b>estira</b> la señal: ahora un barrido dura 4 ciclos, que son 8 s. Es la misma función que frena cualquier patrón.",
            "El pico de 2000 Hz llega a los 2 s y el punto más oscuro a los 6 s. En todo el barrido, 16 notas de bajo leen la perilla, así que el filtro se mueve en 16 pasos pequeños."
          ],
          "subs": {
            "q0": "0 s · 1200 Hz",
            "q1": "2 s · 2000 Hz",
            "q2": "4 s · 1200 Hz",
            "q3": "6 s · 400 Hz"
          },
          "metrics": [
            {
              "label": "Un barrido",
              "value": "4 ciclos = 8 s"
            },
            {
              "label": "Notas por barrido",
              "value": "4 × 4 = 16"
            }
          ],
          "flows": [
            null,
            "despacio"
          ]
        },
        {
          "title": "El filtro respira solo",
          "text": [
            "Ahora el bajo se abre y se vuelve a cerrar cada 8 s, sin manos. En un set de 20 minutos, serían 150 barridos que Mara nunca tiene que tocar.",
            "Cualquier señal se puede apuntar igual: elige una forma, fija hasta dónde con <code>range</code>, fija cuánto dura con <code>slow</code>. Ese movimiento sin manos se llama <b>modulación</b>."
          ],
          "takeaway": "señal.range(bajo, alto).slow(ciclos): qué se mueve, hasta dónde, cuánto dura.",
          "subs": {
            "out": "un bajo que respira"
          },
          "metrics": [
            {
              "label": "Hasta dónde",
              "value": "400–2000 Hz"
            },
            {
              "label": "Cuánto dura",
              "value": "8 s"
            },
            {
              "label": "Barridos en 20 min",
              "value": "150"
            }
          ],
          "flows": [
            "0 … 1",
            null,
            "a lo largo de 8 s",
            "bajo"
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mara escribe .gain(sine.range(.4, .8)) en sus hi-hats. ¿Cuál es el gain en un momento en que la sine vale 0,5?",
          "options": [
            "0,6",
            "0,5",
            "0,4",
            "1,2"
          ],
          "why": "range lleva el 0 al número bajo y el 1 al alto. A mitad de camino entre 0,4 y 0,8 está 0,4 + 0,5 × 0,4 = 0,6."
        },
        {
          "q": "Añade .pan(sine.slow(8)) para que los hi-hats vayan y vengan entre los altavoces. Un ciclo dura 2 s. ¿Cuánto dura un viaje completo, ida y vuelta?",
          "options": [
            "16 s",
            "8 s",
            "4 s",
            "2 s"
          ],
          "why": "slow(8) estira un periodo de la señal a lo largo de 8 ciclos, y 8 × 2 s = 16 s. Aquí no hace falta range: pan ya espera de 0 a 1."
        }
      ]
    }
});
