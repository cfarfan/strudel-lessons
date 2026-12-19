// Português (Brasil): lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Uma vírgula empilha fileiras em um ciclo",
    "summary": "Mara monta uma batida de house com três fileiras, bumbo, clap e hi-hat, dentro de uma string. Cada fileira cabe no mesmo ciclo de 2 s, então elas se alinham.",
    "nodes": {
      "k1": {
        "label": "bd",
        "sub": "em 0 s"
      },
      "k2": {
        "label": "bd",
        "sub": "em 0,5 s"
      },
      "k3": {
        "label": "bd",
        "sub": "em 1 s"
      },
      "k4": {
        "label": "bd",
        "sub": "em 1,5 s"
      },
      "c1": {
        "label": "cp",
        "sub": "em 0,5 s"
      },
      "c2": {
        "label": "cp",
        "sub": "em 1,5 s"
      },
      "h1": {
        "label": "hh",
        "sub": "em 0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "em 0,75 s"
      },
      "h3": {
        "label": "hh",
        "sub": "em 1,25 s"
      },
      "h4": {
        "label": "hh",
        "sub": "em 1,75 s"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "um ajuste para as três fileiras"
      }
    },
    "edges": {},
    "groups": {
      "gk": "bd*4 · bumbo",
      "gc": "[~ cp]*2 · clap",
      "gh": "[~ hh]*4 · hi-hat"
    },
    "steps": [
      {
        "title": "Uma fileira: o bumbo",
        "text": [
          "Mara começa a batida de house com <code>s(\"bd*4\")</code>: quatro bumbos por ciclo, um a cada 0,5 s. Esse pulso constante é a <b>batida</b>.",
          "Ela quer um clap e hi-hats por cima. Digitados depois do bumbo com espaços, eles entrariam na fila atrás dele e dividiriam o tempo dele."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Fileiras",
            "value": "1"
          },
          {
            "label": "Toques por ciclo",
            "value": "4"
          }
        ]
      },
      {
        "title": "Uma vírgula começa uma segunda fileira",
        "text": [
          "Ela digita uma <b>vírgula</b>, depois <code>[~ cp]*2</code>. Uma vírgula quer dizer \"ao mesmo tempo\". O que vem depois é uma fileira nova, que fica com o ciclo inteiro de 2 s só para ela.",
          "A fileira do clap é uma pausa e um clap, tocados duas vezes. Os claps começam em 0,5 s e 1,5 s."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Fileiras",
            "value": "2"
          },
          {
            "label": "Toques por ciclo",
            "value": "6"
          }
        ]
      },
      {
        "title": "Uma terceira fileira para os hi-hats",
        "text": [
          "Mais uma vírgula, depois <code>[~ hh]*4</code>: uma pausa de 0,25 s e um hi-hat de 0,25 s, quatro vezes.",
          "Os hi-hats começam em 0,25 s, 0,75 s, 1,25 s e 1,75 s. É exatamente no meio entre dois bumbos, o <b>contratempo</b>."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Fileiras",
            "value": "3"
          },
          {
            "label": "Toques por ciclo",
            "value": "10"
          }
        ]
      },
      {
        "title": "As fileiras se alinham",
        "text": [
          "Cada fileira divide os mesmos 2 s por conta própria, então as fileiras ficam <b>em sincronia</b>. Leia uma coluna de cima a baixo: o primeiro clap e o segundo bumbo começam os dois em 0,5 s.",
          "Os claps caem nos bumbos 2 e 4. Os hi-hats preenchem os buracos entre os bumbos."
        ],
        "takeaway": "a, b toca a e b juntos. Cada lado é espremido no mesmo ciclo.",
        "metrics": [
          {
            "label": "Bumbo 2 + clap 1",
            "value": "0,5 s"
          },
          {
            "label": "Bumbo 4 + clap 2",
            "value": "1,5 s"
          }
        ]
      },
      {
        "title": "Uma cadeia para todas as fileiras",
        "text": [
          "As três fileiras moram em uma string, então são um pattern só. Um método encadeado depois dela alcança todas as fileiras.",
          "<code>.bank(\"RolandTR909\")</code> dá a bumbo, clap e hi-hats o som da mesma bateria eletrônica. Esta é a <b>batida de house</b> de Mara: 10 toques por ciclo em uma linha."
        ],
        "takeaway": "Espaços põem os sons um depois do outro. Vírgulas põem as fileiras uma em cima da outra.",
        "metrics": [
          {
            "label": "Fileiras",
            "value": "3"
          },
          {
            "label": "Toques por ciclo",
            "value": "10"
          },
          {
            "label": "Bateria eletrônica",
            "value": "TR909"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "No andamento padrão (ciclo = 2 s), quanto dura a vaga de cada hi-hat em s(\"bd sd, hh hh hh\")?",
        "options": [
          "Cerca de 0,67 s: a fileira de hi-hats divide o ciclo de 2 s pelos seus 3 itens",
          "0,4 s: cinco sons dividem o ciclo",
          "1 s: igual a bd e sd",
          "Cerca de 0,33 s: a fileira de hi-hats só fica com metade do ciclo"
        ],
        "why": "Cada lado da vírgula fica com o ciclo inteiro só para si. Dois itens ficam com 1 s cada; três itens ficam com 2 s ÷ 3 ≈ 0,67 s cada."
      },
      {
        "q": "Mara toca s(\"bd*2, hh*4\"). Quais hi-hats começam no mesmo momento que um bumbo?",
        "options": [
          "Os hi-hats 1 e 3, em 0 s e 1 s",
          "Os hi-hats 2 e 4, em 0,5 s e 1,5 s",
          "Os quatro hi-hats",
          "Nenhum: uma vírgula toca primeiro a fileira do bumbo e depois a dos hi-hats"
        ],
        "why": "As duas fileiras dividem o ciclo de 2 s. Os bumbos começam em 0 s e 1 s; os hi-hats em 0, 0,5, 1 e 1,5 s. O primeiro e o terceiro hi-hat coincidem com os bumbos."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: dá a cada parte a própria linha",
    "summary": "Mara escreve bateria, baixo e melodia em três linhas e só ouve uma. Com $: na frente, as três tocam juntas, e _$: silencia uma sem apagar.",
    "nodes": {
      "editor": {
        "label": "Editor de código",
        "sub": "três linhas",
        "tag": "REPL"
      },
      "drums": {
        "label": "Bateria",
        "sub": "ignorada",
        "tag": "pattern"
      },
      "bass": {
        "label": "Baixo",
        "sub": "ignorado",
        "tag": "pattern"
      },
      "mel": {
        "label": "Melodia",
        "sub": "a última linha: toca",
        "tag": "pattern"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "só a melodia",
        "tag": "áudio"
      },
      "signs": {
        "label": "Dois sinais",
        "sub": "$: toca · _$: silencia"
      }
    },
    "edges": {
      "e-d": "linha 1",
      "e-b": "linha 2",
      "e-m": "linha 3"
    },
    "steps": [
      {
        "title": "Três linhas, um som",
        "text": [
          "Mara digita a bateria, o baixo e a melodia em três linhas e aperta Ctrl+Enter. Ela só ouve a melodia de piano.",
          "Essa é a <b>armadilha da última linha</b>. Quando patterns simples vêm um depois do outro, o Strudel toca só o último. As duas linhas de cima são jogadas fora."
        ],
        "metrics": [
          {
            "label": "Linhas escritas",
            "value": "3"
          },
          {
            "label": "Linhas ouvidas",
            "value": "1"
          }
        ],
        "flows": [
          null,
          "melodia"
        ]
      },
      {
        "title": "$: na frente de cada linha",
        "text": [
          "Ela põe <b>$:</b> na frente de cada pattern. O cifrão com dois-pontos diz ao Strudel: toque este também, junto com os outros.",
          "Agora três patterns rodam ao mesmo tempo. Eles dividem o mesmo relógio, então todos começam o ciclo no mesmo momento."
        ],
        "takeaway": "Um $: por parte. Sem ele, só o último pattern toca.",
        "subs": {
          "drums": "$: 10 toques por ciclo",
          "bass": "$: 4 notas por ciclo",
          "mel": "$: 4 notas por ciclo",
          "out": "as três partes",
          "editor": "três linhas com $:"
        },
        "labels": {
          "e-d": "$:",
          "e-b": "$:",
          "e-m": "$:"
        },
        "metrics": [
          {
            "label": "Linhas escritas",
            "value": "3"
          },
          {
            "label": "Linhas ouvidas",
            "value": "3"
          }
        ],
        "flows": [
          "bateria",
          "baixo",
          "melodia"
        ]
      },
      {
        "title": "_$: silencia uma parte",
        "text": [
          "No meio do set, Mara quer que o baixo saia por um tempo. Ela digita um sublinhado na frente: <code>_$:</code>, e aperta Ctrl+Enter.",
          "A linha fica <b>silenciada</b>. O código continua no editor, pronto para voltar. Bateria e melodia seguem tocando."
        ],
        "subs": {
          "bass": "_$: silenciado, não apagado",
          "out": "bateria + melodia"
        },
        "labels": {
          "e-b": "_$:"
        },
        "metrics": [
          {
            "label": "Linhas escritas",
            "value": "3"
          },
          {
            "label": "Linhas ouvidas",
            "value": "2"
          }
        ],
        "flows": [
          "_$:",
          null,
          null
        ]
      },
      {
        "title": "Apague o sublinhado: o baixo voltou",
        "text": [
          "Dezesseis ciclos depois, ou seja, 32 s, ela tira o sublinhado e aperta Ctrl+Enter. O baixo volta <b>no tempo</b> com o resto, porque todos os patterns seguem o mesmo relógio.",
          "Um caractere sai, um caractere entra. É assim que quem faz live coding cria tensão e alívio."
        ],
        "subs": {
          "bass": "$: 4 notas por ciclo",
          "out": "as três partes"
        },
        "labels": {
          "e-b": "$:"
        },
        "metrics": [
          {
            "label": "Silenciado por",
            "value": "16 ciclos = 32 s"
          },
          {
            "label": "Linhas ouvidas",
            "value": "3"
          }
        ],
        "flows": [
          "$:",
          "baixo"
        ]
      },
      {
        "title": "Uma linha por parte",
        "text": [
          "Daqui em diante, a faixa de Mara é uma lista de linhas com <code>$:</code>: bateria, baixo, melodia e, mais tarde, acordes. Cada linha é uma <b>parte</b> que ela pode mudar ou silenciar sozinha.",
          "Ela edita uma linha, aperta Ctrl+Enter, e as outras partes seguem tocando como estavam."
        ],
        "takeaway": "$: toca um pattern ao lado dos outros. _$: silencia e guarda o código.",
        "metrics": [
          {
            "label": "Partes",
            "value": "3"
          },
          {
            "label": "Para silenciar uma",
            "value": "1 caractere"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um amigo digita duas linhas sem nada na frente: s(\"bd*4\") e, embaixo, note(\"c2 g2\"). O que toca depois do Ctrl+Enter?",
        "options": [
          "Só as notas c2 e g2: o último pattern vence",
          "Só o bumbo: o primeiro pattern vence",
          "Os dois, o bumbo e as notas juntos",
          "Nada: dois patterns sem $: são um erro"
        ],
        "why": "Sem $:, só o último pattern é tocado. Ponha $: na frente de cada linha para ouvir os dois."
      },
      {
        "q": "Mara quer a bateria em silêncio para um breakdown, e quer trazê-la de volta depois com uma tecla. Qual é a melhor jogada?",
        "options": [
          "Trocar o $: da linha de bateria por _$: e apertar Ctrl+Enter",
          "Apagar a linha de bateria e digitar de novo depois",
          "Apertar Ctrl+. e depois Ctrl+Enter quando a bateria deve voltar",
          "Trocar cada nome de bateria na string por ~"
        ],
        "why": "_$: silencia um pattern e guarda o código, então uma tecla o traz de volta. Ctrl+. pararia todas as partes."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Parênteses espalham os toques por igual",
    "summary": "Mara quer três bumbos em um compasso que não soem quadrados. bd(3,8) espalha 3 toques em 8 passos para ela, e um número trocado dá um ritmo novo.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
      },
      "a1": {
        "label": "bd",
        "sub": "passo 1"
      },
      "a2": {
        "label": "~",
        "sub": "passo 2"
      },
      "a3": {
        "label": "~",
        "sub": "passo 3"
      },
      "a4": {
        "label": "bd",
        "sub": "passo 4"
      },
      "a5": {
        "label": "~",
        "sub": "passo 5"
      },
      "a6": {
        "label": "~",
        "sub": "passo 6"
      },
      "a7": {
        "label": "bd",
        "sub": "passo 7"
      },
      "a8": {
        "label": "~",
        "sub": "passo 8"
      },
      "b1": {
        "label": "hh",
        "sub": "passo 1"
      },
      "b2": {
        "label": "~",
        "sub": "passo 2"
      },
      "b3": {
        "label": "hh",
        "sub": "passo 3"
      },
      "b4": {
        "label": "hh",
        "sub": "passo 4"
      },
      "b5": {
        "label": "~",
        "sub": "passo 5"
      },
      "b6": {
        "label": "hh",
        "sub": "passo 6"
      },
      "b7": {
        "label": "hh",
        "sub": "passo 7"
      },
      "b8": {
        "label": "~",
        "sub": "passo 8"
      },
      "names": {
        "label": "Ritmos antigos, nomes curtos",
        "sub": "(3,8): tresillo · (5,8): cinquillo, os dois de Cuba"
      }
    },
    "edges": {
      "g1": "3 passos",
      "g2": "3 passos"
    },
    "groups": {
      "ga": "bumbo · 8 passos de 0,25 s",
      "gb": "hi-hat · 8 passos de 0,25 s"
    },
    "steps": [
      {
        "title": "Três bumbos, digitados à mão",
        "text": [
          "Quatro bumbos por compasso soam quadrados. Mara quer três, espaçados para a batida puxar para a frente. Ela divide o ciclo em 8 <b>passos</b> de 0,25 s e digita cada um.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> funciona, mas ela precisa contar pausas, e um deslize quebra o ritmo."
        ],
        "metrics": [
          {
            "label": "Passos",
            "value": "8"
          },
          {
            "label": "Cada passo",
            "value": "0,25 s"
          },
          {
            "label": "Itens digitados",
            "value": "8"
          }
        ]
      },
      {
        "title": "bd(3,8) escreve a mesma coisa",
        "text": [
          "Parênteses depois de um som criam um <b>ritmo euclidiano</b>. O primeiro número é quantos toques, o segundo é quantos passos.",
          "<code>bd(3,8)</code> quer dizer: 3 bumbos, espalhados em 8 passos. O Strudel coloca as pausas. O resultado é o pattern que ela digitou à mão."
        ],
        "subs": {
          "pat": "\"bd(3,8)\""
        },
        "metrics": [
          {
            "label": "Toques",
            "value": "3"
          },
          {
            "label": "Passos",
            "value": "8"
          },
          {
            "label": "Cada passo",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Tão igual quanto 3 em 8 consegue ser",
        "text": [
          "Oito passos não podem ser cortados em três partes iguais. Então os toques são espalhados <b>do jeito mais igual possível</b>: os intervalos são de 3 passos, 3 passos e 2 passos.",
          "Os bumbos começam em 0 s, 0,75 s e 1,5 s. Esse último intervalo curto é o que faz o ritmo empurrar para a frente."
        ],
        "takeaway": "x(toques, passos): os toques são espalhados pelos passos do jeito mais igual possível.",
        "subs": {
          "a1": "em 0 s",
          "a4": "em 0,75 s",
          "a7": "em 1,5 s"
        },
        "metrics": [
          {
            "label": "Intervalos",
            "value": "3 + 3 + 2 passos"
          },
          {
            "label": "Em segundos",
            "value": "0,75 + 0,75 + 0,5"
          }
        ]
      },
      {
        "title": "Mude um número, ganhe um ritmo novo",
        "text": [
          "Para o hi-hat ela soma uma vírgula e <code>hh(5,8)</code>: 5 toques nos mesmos 8 passos. Eles caem nos passos 1, 3, 4, 6 e 7.",
          "As duas fileiras usam a mesma <b>grade de passos</b> de 0,25 s, então bumbo e hi-hat se encaixam. Todo bumbo tem um hi-hat por cima."
        ],
        "subs": {
          "pat": "\"bd(3,8), hh(5,8)\""
        },
        "metrics": [
          {
            "label": "Bumbo",
            "value": "3 de 8 passos"
          },
          {
            "label": "Hi-hat",
            "value": "5 de 8 passos"
          },
          {
            "label": "Toques por ciclo",
            "value": "8"
          }
        ]
      },
      {
        "title": "Uma notação curta, muitos ritmos clássicos",
        "text": [
          "Esses patterns são bem mais velhos que os computadores. Três em oito é o <b>tresillo</b> cubano; cinco em oito é o cinquillo.",
          "Muitos ritmos tradicionais do mundo todo acabam sendo um certo número de toques espalhados por igual em um certo número de passos. Mara pode testá-los mudando dois números."
        ],
        "takeaway": "Escolha quantos toques e quantos passos. O Strudel espaça para você.",
        "metrics": [
          {
            "label": "(3,8)",
            "value": "tresillo"
          },
          {
            "label": "(5,8)",
            "value": "cinquillo"
          },
          {
            "label": "Números digitados",
            "value": "2 por ritmo"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "No andamento padrão (ciclo = 2 s), quando começam os dois claps de s(\"cp(2,8)\")?",
        "options": [
          "Em 0 s e 1 s: passos 1 e 5, o mais longe possível um do outro",
          "Em 0 s e 0,25 s: os dois primeiros passos",
          "Em 0,5 s e 1,5 s: nas batidas 2 e 4",
          "Em 0 s e 2 s: um em cada limite de ciclo"
        ],
        "why": "Dois toques espalhados por igual em 8 passos ficam a 4 passos um do outro. Cada passo tem 0,25 s, então os claps começam em 0 s e 1 s."
      },
      {
        "q": "Qual pattern tem os bumbos nos mesmos momentos que s(\"bd(4,8)\")?",
        "options": [
          "s(\"bd*4\"): um bumbo a cada 0,5 s",
          "s(\"bd*8\"): um bumbo em cada passo",
          "s(\"bd(3,8)\") com um bumbo a mais no fim",
          "s(\"[bd bd bd bd] ~\"): quatro bumbos na primeira metade"
        ],
        "why": "Quatro toques espalhados por igual em 8 passos caem em um passo sim, um não: 0, 0,5, 1 e 1,5 s. É o mesmo tempo de quatro bumbos iguais."
      }
    ]
  }
});
