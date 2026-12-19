// Português (Brasil): lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast e slow mudam a velocidade do pattern inteiro",
    "summary": "Mara acelera e desacelera o loop de bateria com uma chamada, e depois descobre que o número dentro da chamada também pode ser um pattern.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Função",
        "sub": ".fast(2)",
        "tag": "função"
      },
      "a0": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a1": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "f0": {
        "label": "bd"
      },
      "f1": {
        "label": "hh"
      },
      "f2": {
        "label": "sd"
      },
      "f3": {
        "label": "hh"
      },
      "f4": {
        "label": "bd"
      },
      "f5": {
        "label": "hh"
      },
      "f6": {
        "label": "sd"
      },
      "f7": {
        "label": "hh"
      },
      "s0": {
        "label": "bd",
        "sub": "1 s"
      },
      "s1": {
        "label": "hh",
        "sub": "1 s"
      },
      "p0": {
        "label": "bd"
      },
      "p1": {
        "label": "hh"
      },
      "p2": {
        "label": "sd"
      },
      "p3": {
        "label": "hh"
      },
      "p4": {
        "label": "bd"
      },
      "p5": {
        "label": "hh"
      },
      "p6": {
        "label": "sd"
      },
      "p7": {
        "label": "hh"
      },
      "rule": {
        "label": "Quase todo argumento pode ser um pattern",
        "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
      }
    },
    "edges": {
      "p-f": "pattern inteiro"
    },
    "groups": {
      "g1": "um ciclo = 2 s",
      "g2": "os mesmos 2 s, com .fast(2)",
      "g3": "os mesmos 2 s, com .slow(2)",
      "g4": "o ciclo seguinte = 2 s"
    },
    "steps": [
      {
        "title": "O loop na velocidade normal",
        "text": [
          "O loop de bateria básico de Mara tem 4 toques em um ciclo de 2 segundos, então cada toque fica com 0,5 s.",
          "Para o build-up do set, ela quer o mesmo loop em outra velocidade, sem digitar de novo. Uma <b>função de pattern</b> faz isso: recebe um pattern inteiro e devolve um pattern alterado."
        ],
        "metrics": [
          {
            "label": "Toques em 2 s",
            "value": "4"
          },
          {
            "label": "Um toque",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".fast(2): o ciclo cabe duas vezes",
        "text": [
          "Ela soma <code>.fast(2)</code> no fim da linha. <b>fast</b> espreme o pattern inteiro para ele tocar 2 vezes em um ciclo.",
          "Os mesmos 2 segundos agora guardam 8 toques de 0,25 s cada: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          {
            "label": "Toques em 2 s",
            "value": "8"
          },
          {
            "label": "Um toque",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": ".slow(2): o ciclo leva o dobro do tempo",
        "text": [
          "<b>slow</b> faz o contrário. Com <code>.slow(2)</code> os 4 toques são espalhados por 2 ciclos, ou seja, 4 segundos.",
          "Cada toque agora dura 1 s. Nos primeiros 2 segundos você ouve só bd e hh. O sd e o último hh vêm nos 2 segundos seguintes."
        ],
        "subs": {
          "fn": ".slow(2)"
        },
        "metrics": [
          {
            "label": "Toques em 2 s",
            "value": "2"
          },
          {
            "label": "Um toque",
            "value": "1 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": "O número pode ser um pattern",
        "text": [
          "Agora ela escreve <code>.fast(\"&lt;1 2&gt;\")</code>. Os colchetes angulares dão um valor por ciclo, então a própria velocidade é um <b>argumento em pattern</b>.",
          "Primeiro ciclo: velocidade 1, 4 toques. Ciclo seguinte: velocidade 2, 8 toques. Depois recomeça. A cada 4 segundos ela ouve 12 toques."
        ],
        "subs": {
          "fn": ".fast(\"<1 2>\")"
        },
        "metrics": [
          {
            "label": "Ciclo 1",
            "value": "4 toques"
          },
          {
            "label": "Ciclo 2",
            "value": "8 toques"
          },
          {
            "label": "A cada 4 s",
            "value": "12 toques"
          }
        ],
        "flows": [
          null,
          "<1 2>",
          null
        ]
      },
      {
        "title": "Isso funciona em quase todo lugar",
        "text": [
          "Esta é uma <b>regra geral do Strudel</b>: onde uma função recebe um número, ela quase sempre recebe também um pattern de números.",
          "Então <code>.slow(\"&lt;1 2&gt;\")</code> funciona, e <code>.lpf(\"&lt;400 2000&gt;\")</code>, das aulas de filtro, também. Uma linha de código pode mudar sozinha de ciclo para ciclo."
        ],
        "takeaway": "fast e slow mudam o pattern inteiro. O argumento deles, como quase todo argumento, pode ser um pattern."
      }
    ],
    "quiz": [
      {
        "q": "Mara toca s(\"bd sd\").fast(\"<1 3>\"). Quantos toques ela ouve no segundo ciclo?",
        "options": [
          "6",
          "2",
          "3",
          "8"
        ],
        "why": "\"<1 3>\" dá um valor por ciclo. No segundo ciclo a velocidade é 3, então os 2 toques tocam 3 vezes: 6 toques em 2 s."
      },
      {
        "q": "Ela toca s(\"bd hh sd hh\").slow(4). Quanto dura cada toque?",
        "options": [
          "2 s",
          "0,5 s",
          "1 s",
          "0,125 s"
        ],
        "why": "slow(4) estica o ciclo de 2 s para 8 s. Os 4 toques dividem esses 8 s por igual: 2 s cada."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux toca uma cópia alterada no outro ouvido",
    "summary": "Mara inverte uma linha de quatro notas com rev, depois usa jux para manter o original na caixa esquerda e a cópia invertida na direita.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Função",
        "sub": ".rev()",
        "tag": "função"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "bb3",
        "sub": "0 s"
      },
      "b1": {
        "label": "g3",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "eb3",
        "sub": "1 s"
      },
      "b3": {
        "label": "c3",
        "sub": "1,5 s"
      },
      "spkL": {
        "label": "Caixa esquerda",
        "sub": "como escrito",
        "tag": "áudio"
      },
      "spkR": {
        "label": "Caixa direita",
        "sub": "cópia invertida",
        "tag": "áudio"
      },
      "rule": {
        "label": ".jux(f)",
        "sub": "esquerda: o pattern · direita: f aplicada a uma cópia"
      }
    },
    "edges": {
      "p-f": "a cada ciclo"
    },
    "groups": {
      "g1": "como escrito: um ciclo = 2 s",
      "g2": "invertido: os mesmos 2 s"
    },
    "steps": [
      {
        "title": "Uma linha, igual nos dois ouvidos",
        "text": [
          "Mara toca quatro notas de um acorde Cm7 (dó menor com sétima), uma depois da outra: c3, eb3, g3, bb3. Uma começa a cada 0,5 s.",
          "As duas caixas recebem exatamente o mesmo som, então a linha fica no meio. Isso se chama <b>mono</b>, e por 20 minutos soa sem relevo."
        ],
        "metrics": [
          {
            "label": "Notas por ciclo",
            "value": "4"
          },
          {
            "label": "Uma a cada",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".rev() toca cada ciclo de trás para frente",
        "text": [
          "Primeira ferramenta: <b>rev</b>, abreviação de reverse (inverter). Com <code>.rev()</code> todo ciclo é tocado do fim para o começo.",
          "c3 eb3 g3 bb3 vira bb3 g3 eb3 c3. Ainda 4 notas, a 0,5 s uma da outra, nos mesmos 2 segundos. Só a ordem dentro do ciclo vira."
        ],
        "metrics": [
          {
            "label": "Como escrito",
            "value": "c3 eb3 g3 bb3"
          },
          {
            "label": "Invertido",
            "value": "bb3 g3 eb3 c3"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": ".jux(rev): original à esquerda, invertido à direita",
        "text": [
          "Só com <code>.rev()</code> o original some. Mara quer os dois, então escreve <code>.jux(rev)</code>.",
          "<b>jux</b> faz uma cópia do pattern, aplica a função à cópia e manda os dois para caixas diferentes: o original para a esquerda, a cópia alterada para a direita."
        ],
        "subs": {
          "fn": ".jux(rev)"
        },
        "labels": {
          "p-f": "uma cópia"
        },
        "flows": [
          "uma cópia",
          null,
          null,
          null
        ]
      },
      {
        "title": "Cada ouvido ouve uma nota diferente",
        "text": [
          "Olhe um momento. Em 0 s a caixa esquerda toca c3 enquanto a direita toca bb3. Em 0,5 s é eb3 contra g3.",
          "Os dois ouvidos nunca recebem a mesma coisa ao mesmo tempo, e o cérebro ouve essa diferença como espaço. Isso é <b>largura estéreo</b>, com uma chamada a mais."
        ],
        "takeaway": "Mesmas notas, ordem diferente em cada ouvido: a linha soa larga.",
        "metrics": [
          {
            "label": "Em 0 s",
            "value": "c3 | bb3"
          },
          {
            "label": "Em 0,5 s",
            "value": "eb3 | g3"
          },
          {
            "label": "Em 1 s",
            "value": "g3 | eb3"
          }
        ]
      },
      {
        "title": "jux recebe uma função, não um resultado",
        "text": [
          "Repare que ela escreveu <code>rev</code> sem parênteses. Ela entrega a jux a própria função, e jux decide onde usá-la: só na cópia da direita.",
          "Uma função entregue a outra função desse jeito se chama <b>callback</b>. A próxima aula usa o mesmo truque com pequenas funções suas."
        ],
        "takeaway": "rev vira cada ciclo. jux(rev) mantém o original à esquerda e põe a cópia virada à direita."
      }
    ],
    "quiz": [
      {
        "q": "Mara toca s(\"bd hh sd cp\").jux(rev). Qual som começa cada ciclo na caixa direita?",
        "options": [
          "cp",
          "bd",
          "sd",
          "Nada: a caixa direita fica muda"
        ],
        "why": "jux manda a cópia alterada para a direita. rev toca o ciclo de trás para frente, então o lado direito faz cp sd hh bd enquanto o esquerdo faz bd hh sd cp."
      },
      {
        "q": "Ela troca .jux(rev) por .rev() na mesma linha. O que muda?",
        "options": [
          "As duas caixas agora tocam a linha invertida e o original some",
          "Nada: os dois são iguais",
          "A caixa esquerda fica muda",
          "A linha toca duas vezes mais rápido"
        ],
        "why": ".rev() substitui o pattern pela versão invertida. jux é a parte que mantém o original e separa os dois por caixa."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off soma uma cópia atrasada e alterada",
    "summary": "Mara dá a uma linha de quatro notas um eco que chega 0,25 s depois e 7 semitons acima, com uma chamada de off.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Função",
        "sub": ".off(1/8, …)",
        "tag": "função"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "c3",
        "sub": "0,25 s"
      },
      "c1": {
        "label": "eb3",
        "sub": "0,75 s"
      },
      "c2": {
        "label": "g3",
        "sub": "1,25 s"
      },
      "c3": {
        "label": "bb3",
        "sub": "1,75 s"
      },
      "d0": {
        "label": "g3",
        "sub": "0,25 s"
      },
      "d1": {
        "label": "bb3",
        "sub": "0,75 s"
      },
      "d2": {
        "label": "d4",
        "sub": "1,25 s"
      },
      "d3": {
        "label": "f4",
        "sub": "1,75 s"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "linha + cópia",
        "tag": "áudio"
      },
      "rule": {
        "label": ".off(quanto atraso, o que fazer com a cópia)",
        "sub": ".off(1/4, x => x.add(12)): 0,5 s depois, uma oitava acima"
      }
    },
    "edges": {
      "p-f": "uma cópia"
    },
    "groups": {
      "g1": "a linha: um ciclo = 2 s",
      "g2": "a cópia: 0,25 s depois"
    },
    "steps": [
      {
        "title": "Uma linha que pede uma resposta",
        "text": [
          "A linha de Mara tem quatro notas, c3 eb3 g3 bb3, uma a cada 0,5 s. Está correta e um pouco nua.",
          "Ela quer um <b>eco</b>: cada nota respondida um instante depois por uma segunda nota. Digitar um segundo pattern à mão funcionaria, mas há um jeito mais curto."
        ],
        "metrics": [
          {
            "label": "Notas por ciclo",
            "value": "4"
          },
          {
            "label": "Uma a cada",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "off: uma cópia, deslocada para depois",
        "text": [
          "<b>off</b> copia o pattern, move a cópia para mais tarde no tempo e a toca por cima do original.",
          "O primeiro argumento diz quanto atraso, em ciclos. 1/8 de um ciclo de 2 s é 0,25 s, então a cópia de c3 começa em 0,25 s, a cópia de eb3 em 0,75 s, e assim por diante."
        ],
        "metrics": [
          {
            "label": "Deslocamento",
            "value": "1/8 de ciclo"
          },
          {
            "label": "Em segundos",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": "x => … diz o que fazer com a cópia",
        "text": [
          "O segundo argumento é uma pequena função. <code>x =&gt; x.add(7)</code> se lê: chame a cópia de x e devolva x com 7 somado. Essa forma curta é uma <b>arrow function</b>.",
          "Somar 7 a uma nota a sobe 7 semitons. A cópia vira g3 bb3 d4 f4."
        ],
        "subs": {
          "fn": ".off(1/8, x => x.add(7))"
        },
        "metrics": [
          {
            "label": "c3 + 7",
            "value": "g3"
          },
          {
            "label": "eb3 + 7",
            "value": "bb3"
          },
          {
            "label": "g3 + 7",
            "value": "d4"
          },
          {
            "label": "bb3 + 7",
            "value": "f4"
          }
        ],
        "flows": [
          "+7"
        ]
      },
      {
        "title": "Linha e cópia tocam juntas",
        "text": [
          "As caixas de som recebem as duas camadas. A cópia cai exatamente entre as notas da linha, então uma nota nova começa a cada 0,25 s: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Duas linhas que cabem assim nos buracos uma da outra se <b>entrelaçam</b>. Mara digitou quatro notas e ouve oito."
        ],
        "takeaway": "off = o pattern, mais uma cópia atrasada e alterada.",
        "metrics": [
          {
            "label": "Notas digitadas",
            "value": "4"
          },
          {
            "label": "Notas ouvidas por ciclo",
            "value": "8"
          }
        ],
        "flows": [
          "a linha",
          "a cópia"
        ]
      },
      {
        "title": "Dois botões: quanto atraso e qual mudança",
        "text": [
          "Os dois argumentos são seus para mudar. <code>.off(1/4, x =&gt; x.add(12))</code> responde 0,5 s depois e uma oitava acima.",
          "A função pode fazer tudo o que um pattern pode fazer. Isso faz de off uma <b>ferramenta de camadas</b> geral: uma linha de código, duas vozes."
        ],
        "takeaway": "off(tempo, x =&gt; …): tempo é o atraso em ciclos, a função é a mudança na cópia."
      }
    ],
    "quiz": [
      {
        "q": "Mara toca note(\"c3 g3\".off(1/4, x => x.add(12))). Quando começa a cópia da primeira nota, e que nota é?",
        "options": [
          "Em 0,5 s, c4",
          "Em 0,25 s, c4",
          "Em 0,5 s, g3",
          "Em 0 s, c4"
        ],
        "why": "O primeiro argumento é o atraso em ciclos: 1/4 de 2 s é 0,5 s. A função soma 12 semitons, uma oitava: c3 vira c4."
      },
      {
        "q": "Em .off(1/8, x => x.add(7)), o que é x?",
        "options": [
          "A cópia do pattern que off está prestes a deslocar",
          "O número 7",
          "O atraso, 1/8 de ciclo",
          "As caixas de som"
        ],
        "why": "off entrega uma cópia do pattern à sua função. x é só o nome que você dá a essa cópia; o que a função devolve é o que toca atrasado."
      }
    ]
  }
});
