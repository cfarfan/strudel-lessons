// Português (Brasil): lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "O formato da onda é a cor do som",
    "summary": "O baixo de Mara toca sem nenhum sample. Um synth desenha uma onda na hora, e escolher entre quatro formatos de onda leva o baixo de suave a brilhante.",
    "nodes": {
      "pat": {
        "label": "Linha de baixo",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "pattern"
      },
      "osc": {
        "label": "Oscilador",
        "sub": "onda triangle",
        "tag": "synth"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "um baixo suave",
        "tag": "áudio"
      },
      "sine": {
        "label": "sine",
        "sub": "pura"
      },
      "tri": {
        "label": "triangle",
        "sub": "suave · o padrão"
      },
      "sq": {
        "label": "square",
        "sub": "oca"
      },
      "saw": {
        "label": "sawtooth",
        "sub": "a mais brilhante"
      }
    },
    "edges": {},
    "groups": {
      "shapes": "formatos de onda"
    },
    "steps": [
      {
        "title": "Uma nota sem som ainda toca",
        "text": [
          "A linha de baixo de Mara é <code>note(\"c2 c3 eb2 g2\")</code>. Ela nunca deu nome a um som, e mesmo assim toca, com um timbre suave.",
          "Quando uma nota não tem som, o Strudel usa um <b>synth</b>: um som calculado na hora em vez de lido de uma gravação."
        ],
        "metrics": [
          {
            "label": "Som escolhido",
            "value": "nenhum"
          },
          {
            "label": "Notas",
            "value": "4 × 0,5 s"
          }
        ],
        "flows": [
          "c2",
          "timbre suave"
        ]
      },
      {
        "title": "Um oscilador repete uma pequena onda",
        "text": [
          "O coração do synth é um <b>oscilador</b>. Ele desenha uma pequena onda sem parar, e a nota diz com que frequência: para c2, cerca de 65 vezes por segundo (65 Hz).",
          "Não existe arquivo de áudio, então não há nada para baixar e nada para esperar."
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
            "label": "Arquivos para baixar",
            "value": "0"
          }
        ],
        "flows": [
          "onda"
        ]
      },
      {
        "title": "Formatos redondos soam macios",
        "text": [
          "O formato dessa onda é a cor do som. Uma <b>sine</b> (senoide) é perfeitamente redonda: um som puro, como um assobio.",
          "Uma triangle (triangular) tem cantos, que dão um pouco de aspereza. Ainda é suave, e é o padrão: a onda que Mara vem ouvindo o tempo todo."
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
          "padrão"
        ]
      },
      {
        "title": "Formatos pontudos soam brilhantes",
        "text": [
          "Saltos bruscos em uma onda somam <b>harmônicos</b>: sons mais fracos e mais agudos empilhados sobre a nota. Mais harmônicos, som mais brilhante.",
          "Uma square (quadrada) soa oca, como um videogame antigo. Uma sawtooth (dente de serra) é a que tem mais harmônicos: é a mais brilhante e a mais zumbida das quatro."
        ],
        "takeaway": "Do macio ao brilhante: sine, triangle, square, sawtooth.",
        "metrics": [
          {
            "label": "square",
            "value": "oca"
          },
          {
            "label": "sawtooth",
            "value": "a mais brilhante"
          }
        ],
        "flows": [
          "oca",
          "a mais brilhante"
        ]
      },
      {
        "title": "Ouça as quatro, uma por ciclo",
        "text": [
          "O formato é escolhido com <code>.s()</code>, a mesma função que dá nome aos samples. Mara deixa que se revezem: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Os colchetes angulares dão um formato por ciclo, então em 4 ciclos (8 s) ela ouviu a mesma linha de baixo nas quatro <b>formas de onda</b>."
        ],
        "subs": {
          "osc": "formato novo a cada 2 s",
          "out": "4 cores em 8 s"
        },
        "metrics": [
          {
            "label": "Formatos",
            "value": "4"
          },
          {
            "label": "Cada um",
            "value": "2 s"
          },
          {
            "label": "Todos ouvidos em",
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
        "title": "Mara escolhe a sawtooth",
        "text": [
          "Um baixo precisa atravessar a bateria, então Mara fica com a mais brilhante: <code>.s(\"sawtooth\")</code>.",
          "Agora está quase zumbido demais. Tudo bem: uma onda brilhante dá aos efeitos da próxima etapa algo para esculpir. O <b>baixo sawtooth</b> fica até o fim do set."
        ],
        "takeaway": "Um synth não precisa de arquivo. O formato da onda define o quanto ele soa brilhante.",
        "subs": {
          "osc": "onda sawtooth",
          "out": "um baixo brilhante"
        },
        "metrics": [
          {
            "label": "Som do baixo",
            "value": "sawtooth"
          },
          {
            "label": "Arquivos para baixar",
            "value": "0"
          }
        ],
        "flows": [
          "sawtooth",
          "c2",
          "timbre brilhante"
        ]
      }
    ],
    "quiz": [
      {
        "q": "A linha solo de uma amiga, note(\"c4 e4 g4\").s(\"sine\"), soa sem graça. Ela quer a versão mais zumbida e brilhante. O que ela deve mudar?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          "Tirar .s(\"sine\") por completo",
          "Escrever as notas uma oitava acima"
        ],
        "why": "O brilho vem dos harmônicos, e a sawtooth é a que tem mais. Tirar .s() dá a triangle padrão, que é suave."
      },
      {
        "q": "Mara digita note(\"g2 g3\") e mais nada. O que ela ouve?",
        "options": [
          "Duas notas tocadas por um synth de onda triangle",
          "Nada, porque nenhum som foi escolhido",
          "Duas notas tocadas por um sample de piano",
          "Duas notas tocadas por uma sawtooth, o último som que ela usou"
        ],
        "why": "Uma nota sem som cai no synth padrão, uma onda triangle. Cada pattern começa do zero: ele não se lembra de um .s() anterior."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Quatro números moldam o volume de cada nota",
    "summary": "O baixo sawtooth de Mara liga e desliga como uma lâmpada. Um envelope de quatro números, attack, decay, sustain e release, transforma a mesma onda em um pluck ou em um pad.",
    "nodes": {
      "osc": {
        "label": "Sawtooth",
        "sub": "notas de baixo de 0,5 s",
        "tag": "synth"
      },
      "env": {
        "label": "Envelope",
        "sub": "volume ao longo do tempo",
        "tag": "envelope"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "liga, depois desliga",
        "tag": "áudio"
      },
      "a": {
        "label": "attack",
        "sub": "sobe"
      },
      "d": {
        "label": "decay",
        "sub": "cai"
      },
      "s": {
        "label": "sustain",
        "sub": "segura"
      },
      "r": {
        "label": "release",
        "sub": "some"
      }
    },
    "edges": {},
    "groups": {
      "life": "enquanto a nota dura: 0,5 s"
    },
    "steps": [
      {
        "title": "Toda nota é um bloco reto",
        "text": [
          "O baixo sawtooth de Mara toca quatro notas de 0,5 s. Cada uma liga no volume máximo e, 0,5 s depois, desliga. Soa duro, como uma campainha.",
          "Ela quer que cada nota tenha um <b>formato</b> próprio: um começo, um meio e um fim."
        ],
        "metrics": [
          {
            "label": "Cada nota",
            "value": "0,5 s"
          },
          {
            "label": "Formato",
            "value": "reto"
          }
        ],
        "flows": [
          "liga / desliga"
        ]
      },
      {
        "title": "Um envelope desenha o volume ao longo do tempo",
        "text": [
          "Um <b>envelope</b> sobe e desce o volume durante cada nota. Ele tem quatro estágios, sempre nesta ordem: attack, decay, sustain, release.",
          "As primeiras letras dão o nome: ADSR. Cada estágio é um número."
        ],
        "subs": {
          "out": "notas moldadas"
        },
        "metrics": [
          {
            "label": "Estágios",
            "value": "4"
          },
          {
            "label": "Nome",
            "value": "ADSR"
          }
        ],
        "flows": [
          "nota reta",
          "nota moldada"
        ]
      },
      {
        "title": "O attack sobe, o decay cai",
        "text": [
          "<code>.attack(.1)</code>: a nota leva 0,1 s para subir do silêncio ao volume máximo. Um <b>attack</b> mais longo dá um começo mais suave.",
          "<code>.decay(.1)</code>: desse pico ela leva 0,1 s para cair até um nível de descanso. Os dois números são tempos, em segundos."
        ],
        "subs": {
          "a": "0,1 s · até o máximo",
          "d": "0,1 s · até o descanso"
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
            "label": "Usado até aqui",
            "value": "0,2 de 0,5 s"
          }
        ]
      },
      {
        "title": "Sustain é um nível, não um tempo",
        "text": [
          "<code>.sustain(.5)</code> é o diferente da turma: é o <b>nível de descanso</b>, de 0 (silêncio) a 1 (máximo). Aqui: metade do volume.",
          "A nota fica nesse nível até acabar. Attack e decay usaram 0,2 s dos 0,5 s, então ela descansa pelos outros 0,3 s."
        ],
        "takeaway": "Três tempos e um nível: só o sustain não é em segundos.",
        "subs": {
          "s": "nível 0,5 · por 0,3 s"
        },
        "metrics": [
          {
            "label": "sustain",
            "value": "nível 0,5"
          },
          {
            "label": "Segura por",
            "value": "0,5 − 0,2 = 0,3 s"
          }
        ]
      },
      {
        "title": "O release some depois que a nota acaba",
        "text": [
          "<code>.release(.2)</code>: quando os 0,5 s terminam, o som leva mais 0,2 s para sumir até o silêncio. Essa cauda é o <b>release</b>.",
          "Então cada nota é ouvida por 0,5 + 0,2 = 0,7 s, e a cauda dela se sobrepõe ao começo da seguinte."
        ],
        "subs": {
          "r": "0,2 s · vai sumindo"
        },
        "metrics": [
          {
            "label": "release",
            "value": "0,2 s"
          },
          {
            "label": "Ouvida por",
            "value": "0,5 + 0,2 = 0,7 s"
          }
        ],
        "flows": [
          "cauda"
        ]
      },
      {
        "title": "Um pluck: sem attack, sem sustain",
        "text": [
          "Os quatro números cabem em uma chamada, na mesma ordem: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara testa <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 começa no volume máximo, e sustain 0 deixa o decay cair até o silêncio. Cada nota é um <b>pluck</b> de 0,1 s, como uma corda dedilhada."
        ],
        "subs": {
          "a": "0 s · na hora",
          "d": "0,1 s · até 0",
          "s": "nível 0 · silêncio",
          "r": "nada mais para sumir",
          "out": "plucks curtos"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": "0 : .1 : 0 : .1"
          },
          {
            "label": "O som dura",
            "value": "0,1 s"
          }
        ],
        "flows": [
          "pluck"
        ]
      },
      {
        "title": "Um pad: attack lento, release longo",
        "text": [
          "Agora o contrário: <code>.adsr(\".3:.1:.8:1\")</code>. Cada nota cresce por 0,3 s e some por um segundo inteiro depois de acabar, então as caudas se misturam. Essa mancha suave de som é um <b>pad</b>.",
          "Mesma sawtooth, mesmas notas. Só o envelope mudou."
        ],
        "takeaway": "Attack, decay e release são tempos. Sustain é um nível. Juntos eles moldam cada nota.",
        "subs": {
          "a": "0,3 s · cresce",
          "d": "0,1 s",
          "s": "nível 0,8 · por 0,1 s",
          "r": "1 s · some devagar",
          "out": "uma mancha suave"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": ".3 : .1 : .8 : 1"
          },
          {
            "label": "Ouvida por",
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
        "q": "Um acorde dura 4 s e tem .adsr(\"1:.2:.6:2\"). Quanto tempo depois do começo do acorde o som some por completo?",
        "options": [
          "6 s",
          "4 s",
          "3,8 s",
          "7,2 s"
        ],
        "why": "Attack, decay e sustain acontecem todos enquanto a nota dura (4 s). O release é somado depois que ela acaba: 4 + 2 = 6 s."
      },
      {
        "q": "Mara quer que cada nota do baixo bata na hora e morra rápido, bem antes de acabar a vaga de 0,5 s. Qual envelope faz isso?",
        "options": [
          ".adsr(\"0:.1:0:.1\")",
          ".adsr(\".4:.1:1:.1\")",
          ".adsr(\"0:.1:1:1\")"
        ],
        "why": "Attack 0 dá a batida imediata. Sustain 0 quer dizer que o decay cai até o silêncio em vez de descansar em um nível, então a nota acaba depois de 0,1 s."
      }
    ]
  }
});
