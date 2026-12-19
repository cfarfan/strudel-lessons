// Español: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
    "waveforms-set-the-color": {
      "title": "La forma de la onda es el color del sonido",
      "summary": "El bajo de Mara suena sin ningún sample. Un synth dibuja una onda en vivo, y elegir entre cuatro formas de onda lleva el bajo de suave a brillante.",
      "nodes": {
        "pat": {
          "label": "Línea de bajo",
          "sub": "note(\"c2 c3 eb2 g2\")",
          "tag": "patrón"
        },
        "osc": {
          "label": "Oscilador",
          "sub": "onda triangle",
          "tag": "synth"
        },
        "out": {
          "label": "Altavoces",
          "sub": "un bajo suave",
          "tag": "audio"
        },
        "sine": {
          "label": "sine",
          "sub": "pura"
        },
        "tri": {
          "label": "triangle",
          "sub": "suave · por defecto"
        },
        "sq": {
          "label": "square",
          "sub": "hueca"
        },
        "saw": {
          "label": "sawtooth",
          "sub": "la más brillante"
        }
      },
      "edges": {},
      "groups": {
        "shapes": "formas de onda"
      },
      "steps": [
        {
          "title": "Una nota sin sonido también suena",
          "text": [
            "La línea de bajo de Mara es <code>note(\"c2 c3 eb2 g2\")</code>. Nunca nombró un sonido, pero suena, con un tono suave.",
            "Cuando una nota no tiene sonido, Strudel usa un <b>synth</b> (sintetizador): un sonido que se calcula en vivo en vez de leerse de una grabación."
          ],
          "metrics": [
            {
              "label": "Sonido nombrado",
              "value": "ninguno"
            },
            {
              "label": "Notas",
              "value": "4 × 0,5 s"
            }
          ],
          "flows": [
            "c2",
            "tono suave"
          ]
        },
        {
          "title": "Un oscilador repite una onda pequeña",
          "text": [
            "El corazón del synth es un <b>oscilador</b>. Dibuja una onda pequeña una y otra vez, y la nota dice con qué frecuencia: para c2, unas 65 veces por segundo (65 Hz).",
            "No hay archivo de audio, así que no hay nada que descargar ni nada que esperar."
          ],
          "subs": {
            "osc": "65 ondas por segundo"
          },
          "metrics": [
            {
              "label": "c2",
              "value": "65 Hz"
            },
            {
              "label": "Archivos por descargar",
              "value": "0"
            }
          ],
          "flows": [
            "onda"
          ]
        },
        {
          "title": "Las formas redondas suenan suaves",
          "text": [
            "La forma de esa onda es el color del sonido. Una onda <b>sine</b> (senoidal) es perfectamente redonda: un tono puro, como un silbido.",
            "Una triangle (triangular) tiene esquinas, que añaden un poco de filo. Sigue siendo suave, y es la onda por defecto: la que Mara lleva oyendo todo el rato."
          ],
          "subs": {
            "osc": "onda triangle"
          },
          "metrics": [
            {
              "label": "sine",
              "value": "pura"
            },
            {
              "label": "triangle",
              "value": "suave"
            }
          ],
          "flows": [
            "por defecto"
          ]
        },
        {
          "title": "Las formas afiladas suenan brillantes",
          "text": [
            "Los saltos bruscos en una onda añaden <b>armónicos</b>: tonos más agudos y más flojos apilados sobre la nota. Más armónicos, sonido más brillante.",
            "Una square (cuadrada) suena hueca, como un videojuego antiguo. Una sawtooth (diente de sierra) es la que más armónicos tiene: es la más brillante y zumbona de las cuatro."
          ],
          "takeaway": "De suave a brillante: sine, triangle, square, sawtooth.",
          "metrics": [
            {
              "label": "square",
              "value": "hueca"
            },
            {
              "label": "sawtooth",
              "value": "la más brillante"
            }
          ],
          "flows": [
            "hueca",
            "la más brillante"
          ]
        },
        {
          "title": "Prueba las cuatro, una por ciclo",
          "text": [
            "La forma se elige con <code>.s()</code>, la misma función que nombra los samples. Mara deja que se turnen: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
            "Los corchetes angulares dan una forma por ciclo, así que en 4 ciclos (8 s) ha oído la misma línea de bajo en las cuatro <b>formas de onda</b>."
          ],
          "subs": {
            "osc": "forma nueva cada 2 s",
            "out": "4 colores en 8 s"
          },
          "metrics": [
            {
              "label": "Formas",
              "value": "4"
            },
            {
              "label": "Cada una",
              "value": "2 s"
            },
            {
              "label": "Todas oídas en",
              "value": "8 s"
            }
          ],
          "flows": [
            "ciclo 1",
            "ciclo 2",
            "ciclo 3",
            "ciclo 4"
          ]
        },
        {
          "title": "Mara elige la sawtooth",
          "text": [
            "Un bajo tiene que abrirse paso entre la batería, así que Mara se queda con la más brillante: <code>.s(\"sawtooth\")</code>.",
            "Ahora zumba casi demasiado. No pasa nada: una onda brillante les da a los efectos del siguiente paso algo que tallar. El <b>bajo sawtooth</b> se queda para el resto de su set."
          ],
          "takeaway": "Un synth no necesita archivo. La forma de su onda fija lo brillante que suena.",
          "subs": {
            "osc": "onda sawtooth",
            "out": "un bajo brillante"
          },
          "metrics": [
            {
              "label": "Sonido del bajo",
              "value": "sawtooth"
            },
            {
              "label": "Archivos por descargar",
              "value": "0"
            }
          ],
          "flows": [
            "sawtooth",
            "c2",
            "tono brillante"
          ]
        }
      ],
      "quiz": [
        {
          "q": "La melodía de una amiga, note(\"c4 e4 g4\").s(\"sine\"), suena demasiado sosa. Quiere la versión más zumbona y brillante. ¿Qué debe cambiar?",
          "options": [
            ".s(\"sawtooth\")",
            ".s(\"triangle\")",
            "Quitar .s(\"sine\") del todo",
            "Escribir las notas una octava más arriba"
          ],
          "why": "El brillo viene de los armónicos, y la sawtooth es la que más tiene. Quitar .s() da la triangle por defecto, que es suave."
        },
        {
          "q": "Mara escribe note(\"g2 g3\") y nada más. ¿Qué oye?",
          "options": [
            "Dos notas tocadas por un synth de onda triangle",
            "Nada, porque no se nombró ningún sonido",
            "Dos notas tocadas por un sample de piano",
            "Dos notas tocadas por una sawtooth, el último sonido que usó"
          ],
          "why": "Una nota sin sonido recurre al synth por defecto, una onda triangle. Cada patrón empieza de cero: no recuerda un .s() anterior."
        }
      ]
    },
    "adsr-shapes-each-note": {
      "title": "Cuatro números dan forma al volumen de cada nota",
      "summary": "El bajo sawtooth de Mara se enciende y se apaga como una luz. Una envolvente de cuatro números, attack, decay, sustain y release, convierte la misma onda en un pluck o en un pad.",
      "nodes": {
        "osc": {
          "label": "Sawtooth",
          "sub": "notas de bajo de 0,5 s",
          "tag": "synth"
        },
        "env": {
          "label": "Envolvente",
          "sub": "volumen en el tiempo",
          "tag": "envolvente"
        },
        "out": {
          "label": "Altavoces",
          "sub": "encendido y apagado",
          "tag": "audio"
        },
        "a": {
          "label": "attack",
          "sub": "sube"
        },
        "d": {
          "label": "decay",
          "sub": "baja"
        },
        "s": {
          "label": "sustain",
          "sub": "se mantiene"
        },
        "r": {
          "label": "release",
          "sub": "se apaga"
        }
      },
      "edges": {},
      "groups": {
        "life": "mientras dura la nota: 0,5 s"
      },
      "steps": [
        {
          "title": "Cada nota es un bloque plano",
          "text": [
            "El bajo sawtooth de Mara toca cuatro notas de 0,5 s. Cada una se enciende a todo volumen y, 0,5 s después, se apaga. Suena rígido, como un timbre.",
            "Quiere que cada nota tenga su propia <b>forma</b>: un principio, un medio y un final."
          ],
          "metrics": [
            {
              "label": "Cada nota",
              "value": "0,5 s"
            },
            {
              "label": "Forma",
              "value": "plana"
            }
          ],
          "flows": [
            "on / off"
          ]
        },
        {
          "title": "Una envolvente dibuja el volumen en el tiempo",
          "text": [
            "Una <b>envolvente</b> sube y baja el volumen durante cada nota. Tiene cuatro etapas, siempre en este orden: attack, decay, sustain, release.",
            "Las iniciales le dan nombre: ADSR. Cada etapa es un número."
          ],
          "subs": {
            "out": "notas con forma"
          },
          "metrics": [
            {
              "label": "Etapas",
              "value": "4"
            },
            {
              "label": "Nombre",
              "value": "ADSR"
            }
          ],
          "flows": [
            "nota plana",
            "nota con forma"
          ]
        },
        {
          "title": "El attack sube, el decay baja",
          "text": [
            "<code>.attack(.1)</code>: la nota tarda 0,1 s en subir del silencio a todo volumen. Un <b>attack</b> más largo da un inicio más suave.",
            "<code>.decay(.1)</code>: desde ese pico tarda 0,1 s en bajar a un nivel de reposo. Los dos números son tiempos, en segundos."
          ],
          "subs": {
            "a": "0,1 s · al máximo",
            "d": "0,1 s · al reposo"
          },
          "metrics": [
            {
              "label": "attack",
              "value": "0,1 s"
            },
            {
              "label": "decay",
              "value": "0,1 s"
            },
            {
              "label": "Usado hasta ahora",
              "value": "0,2 de 0,5 s"
            }
          ]
        },
        {
          "title": "El sustain es un nivel, no un tiempo",
          "text": [
            "<code>.sustain(.5)</code> es el raro del grupo: es el <b>nivel de reposo</b>, de 0 (silencio) a 1 (máximo). Aquí: la mitad del volumen.",
            "La nota se queda en ese nivel hasta que termina. El attack y el decay usaron 0,2 s de los 0,5 s, así que reposa los otros 0,3 s."
          ],
          "takeaway": "Tres tiempos y un nivel: solo el sustain no va en segundos.",
          "subs": {
            "s": "nivel 0,5 · mantenido 0,3 s"
          },
          "metrics": [
            {
              "label": "sustain",
              "value": "nivel 0,5"
            },
            {
              "label": "Mantenido",
              "value": "0,5 − 0,2 = 0,3 s"
            }
          ]
        },
        {
          "title": "El release se apaga después de que la nota termina",
          "text": [
            "<code>.release(.2)</code>: cuando pasan los 0,5 s, el sonido tarda 0,2 s más en apagarse hasta el silencio. Esa cola es el <b>release</b>.",
            "Así que cada nota se oye durante 0,5 + 0,2 = 0,7 s, y su cola se solapa con el inicio de la siguiente."
          ],
          "subs": {
            "r": "0,2 s · se apaga"
          },
          "metrics": [
            {
              "label": "release",
              "value": "0,2 s"
            },
            {
              "label": "Se oye durante",
              "value": "0,5 + 0,2 = 0,7 s"
            }
          ],
          "flows": [
            "cola"
          ]
        },
        {
          "title": "Un pluck: sin attack, sin sustain",
          "text": [
            "Los cuatro números caben en una sola llamada, en el mismo orden: <code>.adsr(\".1:.1:.5:.2\")</code>.",
            "Mara prueba <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 empieza a todo volumen, y sustain 0 deja que el decay baje hasta el silencio. Cada nota es un <b>pluck</b> de 0,1 s, como una cuerda pulsada."
          ],
          "subs": {
            "a": "0 s · instantáneo",
            "d": "0,1 s · hasta 0",
            "s": "nivel 0 · silencio",
            "r": "no queda nada que apagar",
            "out": "plucks cortos"
          },
          "metrics": [
            {
              "label": "adsr",
              "value": "0 : .1 : 0 : .1"
            },
            {
              "label": "El sonido dura",
              "value": "0,1 s"
            }
          ],
          "flows": [
            "pluck"
          ]
        },
        {
          "title": "Un pad: attack lento, release largo",
          "text": [
            "Ahora lo contrario: <code>.adsr(\".3:.1:.8:1\")</code>. Cada nota crece durante 0,3 s y se apaga durante un segundo entero después de terminar, así que las colas se funden entre sí. Ese colchón suave es un <b>pad</b>.",
            "La misma sawtooth, las mismas notas. Solo cambió la envolvente."
          ],
          "takeaway": "Attack, decay y release son tiempos. Sustain es un nivel. Juntos dan forma a cada nota.",
          "subs": {
            "a": "0,3 s · crece",
            "d": "0,1 s",
            "s": "nivel 0,8 · mantenido 0,1 s",
            "r": "1 s · se apaga lento",
            "out": "un colchón suave"
          },
          "metrics": [
            {
              "label": "adsr",
              "value": ".3 : .1 : .8 : 1"
            },
            {
              "label": "Se oye durante",
              "value": "0,5 + 1 = 1,5 s"
            }
          ],
          "flows": [
            "pad"
          ]
        }
      ],
      "quiz": [
        {
          "q": "Un acorde dura 4 s y tiene .adsr(\"1:.2:.6:2\"). ¿Cuánto tiempo después de que empiece el acorde desaparece el sonido por completo?",
          "options": [
            "6 s",
            "4 s",
            "3,8 s",
            "7,2 s"
          ],
          "why": "El attack, el decay y el sustain ocurren mientras dura la nota (4 s). El release se suma después de que termina: 4 + 2 = 6 s."
        },
        {
          "q": "Mara quiere que cada nota de bajo golpee al instante y se apague rápido, mucho antes de que acabe su casilla de 0,5 s. ¿Qué envolvente hace eso?",
          "options": [
            ".adsr(\"0:.1:0:.1\")",
            ".adsr(\".4:.1:1:.1\")",
            ".adsr(\"0:.1:1:1\")"
          ],
          "why": "Attack 0 da el golpe instantáneo. Sustain 0 significa que el decay baja hasta el silencio en vez de reposar en un nivel, así que la nota se acaba a los 0,1 s."
        }
      ]
    }
});
