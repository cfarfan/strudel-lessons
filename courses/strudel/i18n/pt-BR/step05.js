// Português (Brasil): lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Letras e números dão nome às mesmas teclas",
    "summary": "Mara precisa de uma linha de baixo, então aprende os dois jeitos de dar nome a uma tecla do piano no Strudel: uma letra com uma oitava, ou um número em que +1 é a próxima tecla e +12 é uma oitava acima.",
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
        "label": "Caixas de som",
        "sub": "três alturas",
        "tag": "áudio"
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
        "label": "Como ler uma nota",
        "sub": "letra, depois b (bemol) ou # (sustenido), depois a oitava"
      }
    },
    "edges": {
      "a-a": "+12",
      "a-b": "+12"
    },
    "groups": {
      "cyc": "um ciclo = 2 s"
    },
    "steps": [
      {
        "title": "Uma linha de baixo precisa de altura",
        "text": [
          "A bateria de Mara está rodando. Agora ela quer uma linha de baixo, e um nome de bateria como <code>bd</code> não tem altura para escolher.",
          "<code>note(\"c3 eb3 g3\")</code> toca três <b>notas</b>: cada uma é uma tecla do piano. Três notas dividem o ciclo de 2 s, então cada uma dura cerca de 0,67 s."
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
        "title": "Uma letra, depois uma oitava",
        "text": [
          "Um nome de nota é uma letra de a a g (c é dó, d é ré, e assim até b, que é si), depois um número: a <b>oitava</b>, que diz o quanto a nota é aguda no piano. <code>c3</code> é o dó da oitava 3.",
          "Um <code>b</code> depois da letra quer dizer bemol, uma tecla abaixo: <code>eb3</code> é mi bemol. Um <code>#</code> quer dizer sustenido, uma tecla acima."
        ],
        "subs": {
          "n1": "dó",
          "n2": "mi bemol",
          "n3": "sol"
        },
        "metrics": [
          {
            "label": "Oitava",
            "value": "3"
          },
          {
            "label": "eb",
            "value": "mi bemol"
          }
        ]
      },
      {
        "title": "Toda tecla também tem um número",
        "text": [
          "As mesmas teclas têm números, chamados <b>números MIDI</b>: c3 é 48, eb3 é 51, g3 é 55. <code>note(\"48 51 55\")</code> toca exatamente as mesmas três notas.",
          "Somar 1 leva à próxima tecla do piano, contando as pretas. De c3 a eb3 são 3 teclas: 48 + 3 = 51."
        ],
        "takeaway": "Letras ou números: dois nomes para as mesmas teclas.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "número + 1 = a próxima tecla do piano, contando as pretas"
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
        "title": "+12 é uma oitava: o dobro da frequência",
        "text": [
          "Some 12 e você cai na mesma letra, uma oitava acima. A nota a3 é o número 57, a4 é 69, a5 é 81.",
          "Cada nota é uma vibração com uma <b>frequência</b>, contada em Hz (vezes por segundo). Uma oitava acima a dobra: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": {
          "rule": "+12 = uma oitava acima = o dobro da frequência"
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
        "title": "Sem oitava escrita, vale a oitava 3",
        "text": [
          "Mara fica com preguiça e digita <code>note(\"c eb g\")</code>, sem oitavas. Soa igual a antes.",
          "Uma letra sozinha recebe a <b>oitava padrão</b>, que é a 3. Então <code>c</code> é c3, número 48. Ela só escreve a oitava quando quer outra."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "sem oitava escrita = oitava 3"
        },
        "flows": [
          "c eb g"
        ]
      },
      {
        "title": "A linha de baixo de Mara",
        "text": [
          "Um baixo mora lá embaixo, então Mara escreve <code>note(\"c2 c3 eb2 g2\")</code>. Quatro notas, 0,5 s cada.",
          "As duas primeiras são a mesma letra com uma oitava de distância: c2 é 36 e c3 é 48, um salto de 12. Esse <b>salto de oitava</b> dá o balanço da linha."
        ],
        "takeaway": "Letra + oitava, ou um número. +1 é a próxima tecla, +12 é uma oitava acima.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "uma linha de baixo grave",
          "rule": "c2 = 36, c3 = 48: mesma letra, 12 teclas de distância"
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
          "baixo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um amigo manda para Mara a linha note(\"60 64 67\"). Quais letras tocam as mesmas três notas?",
        "options": [
          "c4 e4 g4",
          "c3 e3 g3",
          "c5 e5 g5",
          "c4 eb4 g4"
        ],
        "why": "c3 é 48 e +12 é uma oitava acima, então 60 é c4. Depois, 64 fica 4 teclas acima de c4 (e4) e 67 fica 7 teclas acima (g4)."
      },
      {
        "q": "A nota a3 vibra a 220 Hz. Qual é a frequência de a2, uma oitava abaixo?",
        "options": [
          "110 Hz",
          "208 Hz",
          "219 Hz",
          "440 Hz"
        ],
        "why": "Uma oitava acima dobra a frequência, então uma oitava abaixo a divide por dois: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ estica uma nota, ! a repete",
    "summary": "Mara quer um c longo antes de um mi bemol curto. Três caracteres parecidos, @, ! e *, dão a ela três ritmos diferentes com as mesmas duas notas.",
    "nodes": {
      "p0": {
        "label": "\"c eb\"",
        "sub": "partes iguais",
        "tag": "pattern"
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
        "sub": "@ estica",
        "tag": "pattern"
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
        "sub": "! repete",
        "tag": "pattern"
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
        "tag": "pattern"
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
        "title": "Duas notas, um segundo cada",
        "text": [
          "Mara testa uma figura de duas notas: <code>note(\"c eb\")</code>. Notas em sequência ficam com uma <b>parte igual</b> do ciclo de 2 s, então c dura 1 s e eb dura 1 s.",
          "Ela quer outra coisa: um c longo, depois um eb curto bem no fim."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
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
        "title": "@ estica: uma nota longa",
        "text": [
          "<code>c@3</code> dá a c um <b>peso</b> de 3: ele ocupa 3 vezes o espaço de uma nota simples. O ciclo agora tem 3 + 1 = 4 partes de 0,5 s.",
          "c fica com 3 delas e soa uma vez, por 1,5 s. eb fica com o último 0,5 s."
        ],
        "takeaway": "@ deixa uma nota mais longa. Ela ainda é tocada uma vez só.",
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
        "title": "! repete: a mesma nota de novo",
        "text": [
          "Mude um caractere: <code>c!3</code>. O <b>!</b> escreve a nota 3 vezes, então <code>\"c!3 eb\"</code> é o mesmo que <code>\"c c c eb\"</code>.",
          "O ciclo tem as mesmas 4 partes de 0,5 s, mas agora c é tocado três vezes em vez de sustentado."
        ],
        "metrics": [
          {
            "label": "Notas ouvidas",
            "value": "4"
          },
          {
            "label": "Cada uma",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c c c"
        ]
      },
      {
        "title": "* acelera dentro da vaga",
        "text": [
          "Você já conhece o <code>*</code>. Em <code>\"c*3 eb\"</code> há só duas vagas de 1 s, e c toca 3 vezes <b>dentro da própria vaga</b>: 1 / 3 = 0,33 s cada.",
          "Então os três c são rápidos, e eb fica com um segundo inteiro."
        ],
        "metrics": [
          {
            "label": "Vagas",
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
        "title": "Um caractere, três ritmos",
        "text": [
          "Leia as três fileiras de cima para baixo. As notas são as mesmas, c e eb, e só um caractere mudou.",
          "<code>@</code> e <code>!</code> tiram espaço dos vizinhos. <code>*</code> nunca tira: ele só enche a própria vaga mais rápido. Mara fica com o <b>c longo</b> da fileira de cima."
        ],
        "takeaway": "@ estica uma nota. ! a repete em vagas novas. * a repete dentro da vaga dela.",
        "metrics": [
          {
            "label": "c@3",
            "value": "1 c longo"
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
        "q": "Mara escreve note(\"g@2 c eb\"). Quanto tempo g soa em um ciclo de 2 s?",
        "options": [
          "1 s",
          "0,67 s",
          "0,5 s",
          "2 s"
        ],
        "why": "Os pesos somam 2 + 1 + 1 = 4 partes de 0,5 s. g tem peso 2, então dura 2 × 0,5 = 1 s."
      },
      {
        "q": "O que s(\"hh!4 sd\") toca em um ciclo de 2 s?",
        "options": [
          "Cinco toques de 0,4 s cada: quatro hi-hats, depois uma caixa",
          "Quatro hi-hats rápidos no primeiro segundo, depois uma caixa por 1 s",
          "Um hi-hat de 1,6 s, depois uma caixa por 0,4 s"
        ],
        "why": "! repete o som em vagas novas: hh hh hh hh sd são cinco vagas iguais, e 2 s / 5 = 0,4 s. Quatro rápidos em metade do ciclo seria hh*4."
      }
    ]
  }
});
