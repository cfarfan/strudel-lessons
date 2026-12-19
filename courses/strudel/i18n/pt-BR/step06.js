// Português (Brasil): lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Conte posições em uma escala e nenhuma nota sai errada",
    "summary": "Mara chuta números de nota para a melodia e um deles briga com o baixo. Contando posições em uma escala, todo número que ela digita cabe no tom.",
    "nodes": {
      "nums": {
        "label": "Melodia",
        "sub": "note(\"60 62 64 67\")",
        "tag": "pattern"
      },
      "scale": {
        "label": ".scale(nome)",
        "sub": "nome: \"C4:minor\"",
        "tag": "função"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "sobre o baixo",
        "tag": "áudio"
      },
      "k0": {
        "label": "0",
        "sub": "c4"
      },
      "k1": {
        "label": "1",
        "sub": "d4"
      },
      "k2": {
        "label": "2",
        "sub": "eb4"
      },
      "k3": {
        "label": "3",
        "sub": "f4"
      },
      "k4": {
        "label": "4",
        "sub": "g4"
      },
      "k5": {
        "label": "5",
        "sub": "ab4"
      },
      "k6": {
        "label": "6",
        "sub": "bb4"
      },
      "k7": {
        "label": "7",
        "sub": "c5"
      }
    },
    "edges": {},
    "groups": {
      "row": "a escala, posição por posição"
    },
    "steps": [
      {
        "title": "A armadilha: chutar números de nota",
        "text": [
          "Mara quer uma melodia sobre o baixo. Ela chuta números: <code>note(\"60 62 64 67\")</code>. Três notas vão bem, mas 64 é e4, e o baixo dela toca mi bemol (eb).",
          "As duas se atritam. A faixa dela está no <b>tom</b> de dó menor, e e (mi) não é uma das notas dele."
        ],
        "metrics": [
          {
            "label": "Notas no tom",
            "value": "3 de 4"
          }
        ],
        "flows": [
          "60 62",
          "64 = e4"
        ],
        "callout": "e4 contra o eb do baixo: um choque"
      },
      {
        "title": "Uma escala é a lista das notas que cabem",
        "text": [
          "Uma <b>escala</b> é uma lista curta de notas que soam bem juntas. Dó menor tem 7: c, d, eb, f, g, ab, bb. Depois delas vem c de novo, uma oitava acima.",
          "No Strudel você diz o nome dela: <code>.scale(\"C4:minor\")</code>. O 4 é a oitava em que a lista começa."
        ],
        "metrics": [
          {
            "label": "Notas em dó menor",
            "value": "7"
          }
        ]
      },
      {
        "title": "n conta posições, começando em 0",
        "text": [
          "Agora Mara escreve posições em vez de teclas do piano: <code>n(\"0 2 4 7\")</code>. Cada número é uma <b>posição na escala</b>, contada a partir de 0.",
          "A posição 0 é c4, a 2 é eb4, a 4 é g4 e a 7 é c5. Quatro notas, 0,5 s cada, todas no tom."
        ],
        "takeaway": "n escolhe uma posição, scale a transforma em uma nota do tom.",
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 eb4 g4 c5"
        },
        "metrics": [
          {
            "label": "Posições",
            "value": "0 2 4 7"
          },
          {
            "label": "Notas",
            "value": "c eb g c"
          },
          {
            "label": "Notas no tom",
            "value": "4 de 4"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      },
      {
        "title": "Mude um número: ainda cabe",
        "text": [
          "Ela troca o 4 por um 5: <code>n(\"0 2 5 7\")</code>. A terceira nota passa de g4 para ab4, a próxima nota da lista.",
          "Qualquer número que ela digitar cai em uma nota da escala, então <b>não existe número errado</b>. Ela pode improvisar na frente do público sem medo."
        ],
        "subs": {
          "nums": "n(\"0 2 5 7\")",
          "out": "c4 eb4 ab4 c5"
        },
        "metrics": [
          {
            "label": "Posições",
            "value": "0 2 5 7"
          },
          {
            "label": "Notas",
            "value": "c eb ab c"
          },
          {
            "label": "Notas no tom",
            "value": "4 de 4"
          }
        ],
        "flows": [
          "0 2 5 7"
        ]
      },
      {
        "title": "Mude a escala: todas as notas acompanham",
        "text": [
          "De volta a <code>\"0 2 4 7\"</code>. Agora ela muda só o nome, para <code>.scale(\"C4:major\")</code>. Três notas da lista mudam: e, a e b perdem o bemol.",
          "Os mesmos números agora dão c, e, g, c. Essa troca é a diferença entre <b>menor</b> (mais escuro) e maior (mais claro)."
        ],
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 e4 g4 c5",
          "scale": "nome: \"C4:major\"",
          "k2": "e4",
          "k5": "a4",
          "k6": "b4"
        },
        "metrics": [
          {
            "label": "Posições",
            "value": "0 2 4 7"
          },
          {
            "label": "Em dó maior",
            "value": "c e g c"
          }
        ],
        "flows": [
          "c e g c"
        ]
      },
      {
        "title": "A melodia de Mara, no tom",
        "text": [
          "O baixo dela está em dó menor, então Mara volta para <code>\"C4:minor\"</code> e soma <code>.s(\"piano\")</code> para tocar a melodia com um <b>sample</b> de piano.",
          "De agora em diante ela escreve melodias como números pequenos e deixa a escala escolher as teclas do piano."
        ],
        "takeaway": "Escreva posições, diga o nome da escala uma vez, e toda nota cabe no tom.",
        "subs": {
          "out": "piano: c eb g c",
          "scale": "nome: \"C4:minor\"",
          "k2": "eb4",
          "k5": "ab4",
          "k6": "bb4"
        },
        "metrics": [
          {
            "label": "Notas",
            "value": "c eb g c"
          },
          {
            "label": "Cada nota",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O que n(\"0 1 2\").scale(\"C4:minor\") toca?",
        "options": [
          "c4, d4, eb4",
          "c4, c#4, d4",
          "c4, d4, e4",
          "c4, eb4, g4"
        ],
        "why": "Os números são posições na escala, contadas a partir de 0. Dó menor começa com c, d, eb, então as posições 0, 1, 2 são essas três notas."
      },
      {
        "q": "Amanhã Mara toca com um amigo cuja faixa está em lá menor. A melodia dela é n(\"0 2 4 7\").scale(\"C4:minor\"). Qual é a menor mudança que a faz caber?",
        "options": [
          "Trocar o nome da escala por \"A4:minor\" e manter os números",
          "Calcular quatro números novos e manter \"C4:minor\"",
          "Trocar n(...) por note(...) e manter todo o resto"
        ],
        "why": "Os números só dizem quais posições tocar. A escala decide quais notas são essas posições, então mudar o nome dela move todas as notas de uma vez."
      }
    ]
  },
  "chords-by-name": {
    "title": "Diga o nome do acorde, o Strudel acha as notas",
    "summary": "Mara quer acordes de piano sob a melodia. Digitar cada nota à mão funciona, mas dois nomes de acorde e uma função dão a mesma coisa, com trocas suaves.",
    "nodes": {
      "hand": {
        "label": "À mão",
        "sub": "note(\"[c3,eb3,g3]\")",
        "tag": "pattern"
      },
      "names": {
        "label": "Nomes de acorde",
        "sub": "chord(\"<Cm7 Fm7>\")",
        "tag": "pattern"
      },
      "voi": {
        "label": ".voicing()",
        "sub": "nomes viram notas",
        "tag": "função"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "3 notas de uma vez",
        "tag": "áudio"
      },
      "h3": {
        "label": "g3"
      },
      "h2": {
        "label": "eb3"
      },
      "h1": {
        "label": "c3"
      },
      "a4": {
        "label": "bb"
      },
      "a3": {
        "label": "g"
      },
      "a2": {
        "label": "eb"
      },
      "a1": {
        "label": "c"
      },
      "b4": {
        "label": "eb"
      },
      "b3": {
        "label": "c"
      },
      "b2": {
        "label": "ab"
      },
      "b1": {
        "label": "f"
      },
      "share": {
        "label": "Notas em comum",
        "sub": "c e eb estão nos dois acordes"
      }
    },
    "edges": {},
    "groups": {
      "g1": "ciclo 1 · Cm7",
      "g2": "ciclo 2 · Fm7"
    },
    "steps": [
      {
        "title": "Um acorde são várias notas de uma vez",
        "text": [
          "Mara quer harmonia sob a melodia. Um <b>acorde</b> são várias notas tocadas ao mesmo tempo.",
          "Ela já conhece a ferramenta: uma vírgula toca coisas em paralelo. <code>note(\"[c3,eb3,g3]\")</code> empilha três notas, e as três soam juntas pelo ciclo inteiro de 2 s."
        ],
        "metrics": [
          {
            "label": "Notas de uma vez",
            "value": "3"
          },
          {
            "label": "Duram",
            "value": "2 s"
          }
        ],
        "flows": [
          "c3",
          "eb3"
        ]
      },
      {
        "title": "Acordes têm nomes",
        "text": [
          "Digitar cada nota fica lento. Músicos usam um <b>nome de acorde</b>: a letra da nota fundamental mais um tipo. Cm7 quer dizer c, eb, g, bb. Fm7 quer dizer f, ab, c, eb.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> dá o nome de um acorde por ciclo: 2 s de Cm7, depois 2 s de Fm7."
        ],
        "metrics": [
          {
            "label": "Cm7",
            "value": "c eb g bb"
          },
          {
            "label": "Fm7",
            "value": "f ab c eb"
          },
          {
            "label": "Loop",
            "value": "2 acordes = 4 s"
          }
        ]
      },
      {
        "title": ".voicing() transforma nomes em notas",
        "text": [
          "Um nome ainda não é um som. <code>.voicing()</code> procura cada nome e entrega notas de verdade às caixas de som: as letras de Cm7 espalhadas pelo teclado, depois as letras de Fm7.",
          "Mara digitou dois nomes curtos. A <b>função voicing</b> escolheu cada nota para ela."
        ],
        "takeaway": "chord() dá o nome do acorde. voicing() escolhe as notas.",
        "subs": {
          "out": "um acorde inteiro de uma vez"
        },
        "metrics": [
          {
            "label": "Digitado",
            "value": "2 nomes"
          },
          {
            "label": "Tocado",
            "value": "2 acordes inteiros"
          }
        ],
        "flows": [
          "Cm7",
          "c eb g bb"
        ]
      },
      {
        "title": "Ela mantém as notas perto umas das outras",
        "text": [
          "O mesmo acorde pode ser arrumado de muitos jeitos, do grave ao agudo. Cada arrumação se chama <b>voicing</b>.",
          "Para cada acorde, <code>.voicing()</code> escolhe uma arrumação que fica na mesma região do teclado, do jeito que uma pianista quase não mexe a mão. Aqui é fácil: os dois acordes têm c e eb."
        ],
        "metrics": [
          {
            "label": "Notas em comum",
            "value": "c, eb"
          },
          {
            "label": "Saltos",
            "value": "pequenos"
          }
        ],
        "flows": [
          "Fm7",
          "notas próximas"
        ]
      },
      {
        "title": "Os acordes de Mara",
        "text": [
          "Ela soma <code>.s(\"piano\")</code> e os acordes entram na faixa: Cm7 por um ciclo, Fm7 no seguinte, dando a volta a cada 4 s.",
          "Para testar outra <b>progressão</b> (uma sequência de acordes), ela só edita os nomes entre os colchetes angulares."
        ],
        "takeaway": "Escreva nomes de acorde. Deixe voicing() escolher notas próximas.",
        "subs": {
          "out": "acordes de piano"
        },
        "metrics": [
          {
            "label": "Cada acorde",
            "value": "2 s"
          },
          {
            "label": "Loop",
            "value": "4 s"
          }
        ],
        "flows": [
          "Cm7",
          "Fm7",
          "notas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O que note(\"[c3,e3,g3] [f3,a3,c4]\") toca em um ciclo de 2 s?",
        "options": [
          "Dois acordes de três notas, 1 s cada",
          "Seis notas uma depois da outra, 0,33 s cada",
          "As seis notas juntas por 2 s",
          "Um acorde por ciclo, então o loop dura 4 s"
        ],
        "why": "As vírgulas empilham notas ao mesmo tempo, e os dois grupos entre colchetes são duas vagas em sequência: 2 s / 2 = 1 s por acorde."
      },
      {
        "q": "Mara escreve chord(\"<Cm7 Fm7 Gm7>\").voicing(). O que .voicing() faz por ela?",
        "options": [
          "Transforma cada nome em notas, arrumadas para os acordes ficarem próximos",
          "Toca as notas de cada acorde uma depois da outra",
          "Faz os três acordes soarem no mesmo ciclo"
        ],
        "why": "voicing() procura cada nome de acorde e escolhe uma arrumação das notas na mesma região do teclado, então pouco movimento é preciso entre os acordes. Os colchetes angulares ainda dão um acorde por ciclo."
      }
    ]
  }
});
