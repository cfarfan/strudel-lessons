// Português (Brasil): lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Um pattern responde a perguntas sobre o tempo",
    "summary": "Mara imagina o pattern como uma fita com uma cabeça de leitura. Ele é outra coisa: uma regra que sabe dizer o que acontece em qualquer trecho de tempo, sem memória de onde estava.",
    "nodes": {
      "sched": {
        "label": "Scheduler",
        "sub": "faz as perguntas"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 [eb3 g3]\""
      },
      "h0": {
        "label": "c3",
        "sub": "0 → 1/2"
      },
      "h1": {
        "label": "eb3",
        "sub": "1/2 → 3/4"
      },
      "h2": {
        "label": "g3",
        "sub": "3/4 → 1"
      },
      "rule": {
        "label": "Sem cabeça de leitura, sem memória",
        "sub": "a mesma pergunta sempre recebe a mesma resposta"
      }
    },
    "edges": {
      "q": "um intervalo"
    },
    "groups": {
      "g1": "a resposta"
    },
    "steps": [
      {
        "title": "Não é uma fita",
        "text": [
          "É natural imaginar o pattern de Mara como uma fita: uma lista de notas com uma cabeça de leitura que anda por ela e lembra onde está.",
          "O Strudel funciona de outro jeito. Um pattern é uma <b>função do tempo</b>: você dá a ele um trecho de tempo, ele diz o que acontece nesse trecho. Alguém precisa perguntar, e esse é o trabalho do scheduler (o agendador)."
        ]
      },
      {
        "title": "Pergunta: o que acontece do ciclo 0 ao 1?",
        "text": [
          "Pergunte ao pattern sobre o primeiro ciclo. Ele responde com três eventos. O Strudel chama um evento de <b>hap</b>.",
          "c3 ocupa a primeira metade do ciclo. Os colchetes espremem eb3 e g3 na segunda metade, um quarto cada. Em segundos: c3 dura 1 s, os outros dois 0,5 s cada."
        ],
        "labels": {
          "q": "ciclo 0 a 1?"
        },
        "metrics": [
          {
            "label": "Perguntado",
            "value": "ciclo 0 a 1"
          },
          {
            "label": "Haps na resposta",
            "value": "3"
          }
        ],
        "flows": [
          null,
          "3 haps"
        ]
      },
      {
        "title": "Um hap é um valor com começo e fim",
        "text": [
          "Cada hap carrega três coisas: o que tocar, quando começa e quando termina. O começo e o fim juntos são o <b>intervalo de tempo</b> dele, medido em ciclos.",
          "Nada em um hap diz \"toque-me depois do anterior\". Cada hap sabe o próprio lugar no tempo."
        ],
        "metrics": [
          {
            "label": "c3",
            "value": "de 0 s a 1 s"
          },
          {
            "label": "eb3",
            "value": "de 1 s a 1,5 s"
          },
          {
            "label": "g3",
            "value": "de 1,5 s a 2 s"
          }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Uma pergunta menor recebe uma resposta menor",
        "text": [
          "Pergunte só sobre a segunda metade do ciclo, de 1/2 a 1. A resposta traz eb3 e g3. c3 não está nesse trecho, então fica de fora.",
          "Perguntar a um pattern sobre um trecho de tempo se chama <b>query</b> (consulta). O trecho pode ser um ciclo inteiro, metade de um, ou alguns milissegundos."
        ],
        "labels": {
          "q": "ciclo 1/2 a 1?"
        },
        "metrics": [
          {
            "label": "Perguntado",
            "value": "ciclo 1/2 a 1"
          },
          {
            "label": "Haps na resposta",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "2 haps"
        ]
      },
      {
        "title": "O ciclo 7 é tão fácil quanto o ciclo 0",
        "text": [
          "Agora pergunte sobre o ciclo 7 a 8, aos 14 segundos de música. O pattern responde na hora: c3 de 7 a 7 1/2, eb3 até 7 3/4, g3 até 8.",
          "Ele não tocou os ciclos 0 a 6 antes. Ele calcula a resposta a partir dos números da pergunta, como uma fórmula. Ele é <b>sem estado</b> (stateless): não guarda posição."
        ],
        "takeaway": "Um pattern não guarda posição. Qualquer trecho de tempo pode ser perguntado a qualquer momento.",
        "subs": {
          "h0": "7 → 7 1/2",
          "h1": "7 1/2 → 7 3/4",
          "h2": "7 3/4 → 8"
        },
        "labels": {
          "q": "ciclo 7 a 8?"
        },
        "metrics": [
          {
            "label": "Perguntado",
            "value": "ciclo 7 a 8"
          },
          {
            "label": "Ciclos tocados antes",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "3 haps"
        ]
      },
      {
        "title": "Mesma pergunta, mesma resposta",
        "text": [
          "Como o pattern não lembra de nada, perguntar duas vezes sobre o mesmo trecho dá os mesmos haps duas vezes. Programadores chamam isso de <b>função pura</b>.",
          "Você já viu um resultado disso: o acaso que se repete, ciclo por ciclo. A próxima aula mostra o maior deles: mudar o código enquanto a música toca."
        ],
        "takeaway": "Pattern = uma função que leva um intervalo de tempo aos haps dentro dele.",
        "labels": {
          "q": "qualquer intervalo"
        }
      }
    ],
    "quiz": [
      {
        "q": "Perguntam ao pattern \"bd sd\" o que acontece do ciclo 99 ao 100. O que precisa acontecer antes?",
        "options": [
          "Nada: ele calcula a resposta direto (bd de 99 a 99 1/2, sd de 99 1/2 a 100)",
          "Ele precisa tocar os ciclos 0 a 98 para chegar a essa posição",
          "Ele precisa procurar a posição 99 em uma lista guardada de notas",
          "Ele precisa esperar o relógio chegar ao ciclo 99"
        ],
        "why": "Um pattern é uma função do tempo e não guarda posição. Qualquer intervalo de tempo pode ser perguntado direto, e a resposta é calculada a partir do próprio intervalo."
      },
      {
        "q": "Perguntam ao pattern \"c3 eb3 g3 bb3\" sobre o trecho de 1/2 a 1 do primeiro ciclo. Quais haps estão na resposta?",
        "options": [
          "g3 e bb3",
          "c3 e eb3",
          "As quatro notas",
          "Só bb3"
        ],
        "why": "Quatro notas dividem o ciclo, um quarto cada. Uma query devolve os haps dentro do intervalo perguntado: g3 (de 1/2 a 3/4) e bb3 (de 3/4 a 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Por que você pode mudar o código no meio da música",
    "summary": "Mara abre o filtro do baixo enquanto ele toca e a batida nunca tropeça: um scheduler pergunta ao pattern atual sobre os próximos 50 ms, de novo e de novo, e a pergunta seguinte simplesmente vai para o novo pattern.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "edita ao vivo"
      },
      "editor": {
        "label": "Editor de código",
        "sub": "strudel.cc",
        "tag": "REPL"
      },
      "patA": {
        "label": "Pattern A",
        "sub": "baixo com .lpf(800)"
      },
      "patB": {
        "label": "Pattern B",
        "sub": "baixo com .lpf(2000)"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "pergunta a cada 50 ms"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "a linha de baixo",
        "tag": "áudio"
      }
    },
    "edges": {
      "m-e": "digita",
      "e-a": "Ctrl+Enter",
      "qa": "próximos 50 ms?",
      "ha": "haps",
      "s-o": "0,1 s à frente",
      "e-b": "Ctrl+Enter",
      "qb": "próximos 50 ms?",
      "hb": "haps"
    },
    "steps": [
      {
        "title": "O enigma",
        "text": [
          "O baixo de Mara está tocando. Ela troca <code>.lpf(800)</code> por <code>.lpf(2000)</code>, aperta Ctrl+Enter, e o som se abre. A batida não tropeça, não recomeça e não pula.",
          "Um player de música teria que parar o arquivo antigo e carregar um novo. O Strudel faz uma <b>atualização sem emenda</b>. A última aula guarda o motivo: um pattern não guarda posição."
        ]
      },
      {
        "title": "O scheduler pergunta a cada 50 ms",
        "text": [
          "Um pattern não faz som sozinho. Uma parte do Strudel chamada <b>scheduler</b> roda um relógio e, a cada 50 milissegundos, faz uma pergunta ao pattern atual: o que acontece na próxima fatia pequena de tempo?",
          "São 20 perguntas por segundo, e 40 a cada ciclo de 2 s. Cada resposta é um punhado de haps, muitas vezes nenhum."
        ],
        "metrics": [
          {
            "label": "Uma pergunta a cada",
            "value": "50 ms"
          },
          {
            "label": "Por segundo",
            "value": "20"
          },
          {
            "label": "Por ciclo",
            "value": "40"
          }
        ]
      },
      {
        "title": "Os haps são marcados 0,1 s à frente",
        "text": [
          "O scheduler entrega cada hap ao motor de áudio com uma hora exata de início, cerca de 0,1 s no futuro. Essa vantagem é o <b>lookahead</b>.",
          "Ele dá ao navegador tempo para preparar o som, então toda nota começa exatamente na hora, mesmo com o computador ocupado."
        ],
        "metrics": [
          {
            "label": "Lookahead",
            "value": "0,1 s"
          }
        ]
      },
      {
        "title": "Ctrl+Enter monta um segundo pattern",
        "text": [
          "Agora Mara aperta Ctrl+Enter. O Strudel lê o código de novo e monta um novo pattern, B, com o filtro em 2000 Hz.",
          "Nada é parado. Por esse instante os dois patterns existem, e o scheduler só tem mais um trabalho pequeno: uma <b>troca</b>. Ele anota que B agora é o pattern atual."
        ],
        "labels": {
          "m-e": ".lpf(2000)"
        },
        "metrics": [
          {
            "label": "Pattern A",
            "value": "ainda respondendo"
          },
          {
            "label": "Pattern B",
            "value": "pronto"
          }
        ]
      },
      {
        "title": "A próxima pergunta vai para B",
        "text": [
          "No máximo 50 ms depois o scheduler pergunta de novo, e essa pergunta vai para o pattern B. O relógio não parou, então a pergunta é sobre o mesmo momento da música que seria para A.",
          "B não tem posição para alcançar. Ele responde direto para aquele <b>momento do ciclo</b>, e o baixo continua, mais brilhante."
        ],
        "takeaway": "Mesmo relógio, novo pattern. Nada recomeça.",
        "subs": {
          "out": "baixo mais brilhante"
        },
        "labels": {
          "hb": "haps, lpf 2000"
        },
        "metrics": [
          {
            "label": "Relógio",
            "value": "nunca parou"
          }
        ]
      },
      {
        "title": "Ouvido em cerca de 0,15 s",
        "text": [
          "Some tudo: no máximo 50 ms até a próxima pergunta, mais o lookahead de 0,1 s. A mudança chega às caixas de som em cerca de 0,15 s.",
          "Esse atraso é a <b>latência</b> do instrumento. É menos de um terço de uma batida de 0,5 s, curto o bastante para tocar de ouvido."
        ],
        "takeaway": "O scheduler pergunta ao pattern que for o atual. É por isso que você pode mudar o código no meio da música.",
        "metrics": [
          {
            "label": "Espera por uma pergunta",
            "value": "≤ 50 ms"
          },
          {
            "label": "Lookahead",
            "value": "+ 100 ms"
          },
          {
            "label": "Ouvido em",
            "value": "≈ 0,15 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara aperta Ctrl+Enter no meio do ciclo 12 com um novo pattern de bateria. Onde o novo pattern começa?",
        "options": [
          "No meio do ciclo 12, exatamente onde a música está agora",
          "No começo do próprio ciclo 0",
          "No início do ciclo 13, depois que o pattern antigo termina",
          "Onde a cabeça de leitura do pattern antigo estava guardada"
        ],
        "why": "O relógio continua rodando e a próxima pergunta, sobre a fatia de tempo atual, vai para o novo pattern. Um pattern não tem posição própria, então responde para aquele momento."
      },
      {
        "q": "Imagine um scheduler que perguntasse só a cada 500 ms, com o mesmo lookahead de 0,1 s. Qual é a espera mais longa antes de uma mudança ser ouvida?",
        "options": [
          "Cerca de 0,6 s",
          "Cerca de 0,15 s",
          "Cerca de 0,1 s",
          "Cerca de 0,5 s"
        ],
        "why": "No pior caso, a mudança chega logo depois de uma pergunta: um intervalo inteiro de espera (500 ms) mais o lookahead (100 ms). O Strudel pergunta a cada 50 ms para manter isso em 0,15 s."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Cada chamada encadeada soma um campo ao evento",
    "summary": "Mara olha dentro de um hap da linha de baixo e encontra uma pequena lista com rótulos: cada chamada da cadeia escreveu uma entrada, e o motor de áudio lê todas.",
    "nodes": {
      "cNote": {
        "label": "note",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "controle"
      },
      "cS": {
        "label": "s",
        "sub": ".s(\"sawtooth\")",
        "tag": "controle"
      },
      "cLpf": {
        "label": "lpf",
        "sub": ".lpf(800)",
        "tag": "controle"
      },
      "fNote": {
        "label": "note: c2"
      },
      "fS": {
        "label": "s: sawtooth"
      },
      "fLpf": {
        "label": "cutoff: 800"
      },
      "eng": {
        "label": "Motor de áudio",
        "sub": "lê todos os campos",
        "tag": "áudio"
      },
      "a0": {
        "label": "bd",
        "sub": "0 s"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "bd",
        "sub": "1 s"
      },
      "a3": {
        "label": "bd",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "n: 0",
        "sub": "primeira metade do ciclo"
      },
      "b1": {
        "label": "n: 1",
        "sub": "segunda metade do ciclo"
      },
      "c0": {
        "label": "s: bd, n: 0"
      },
      "c1": {
        "label": "s: bd, n: 0"
      },
      "c2": {
        "label": "s: bd, n: 1"
      },
      "c3": {
        "label": "s: bd, n: 1"
      }
    },
    "edges": {
      "n-f": "escreve",
      "s-f": "soma",
      "l-f": "soma",
      "f-e": "um objeto"
    },
    "groups": {
      "g1": "primeiro hap: de 0 s a 0,5 s"
    },
    "steps": [
      {
        "title": "O que há dentro de um hap?",
        "text": [
          "Um pattern responde com haps, e cada hap tem um intervalo de tempo e um <b>valor</b>. Mara olha o valor do primeiro hap da linha de baixo.",
          "Depois de <code>note(\"c2 c3 eb2 g2\")</code> sozinho, o ciclo tem 4 haps de 0,5 s. O valor do primeiro é uma lista com uma única entrada rotulada: note é c2."
        ],
        "metrics": [
          {
            "label": "Haps por ciclo",
            "value": "4"
          },
          {
            "label": "Campos em cada um",
            "value": "1"
          }
        ]
      },
      {
        "title": ".s(\"sawtooth\") soma um segundo campo",
        "text": [
          "A próxima chamada da cadeia não muda o tempo nem as notas. Ela soma mais uma entrada a cada hap: s é sawtooth.",
          "Funções como note, s e lpf são chamadas de <b>controles</b>. Cada controle escreve um campo com nome no valor do hap."
        ],
        "metrics": [
          {
            "label": "Haps por ciclo",
            "value": "4"
          },
          {
            "label": "Campos em cada um",
            "value": "2"
          }
        ]
      },
      {
        "title": ".lpf(800) soma um terceiro",
        "text": [
          "A chamada do filtro faz o mesmo. Um detalhe: lpf guarda o número no campo de nome <b>cutoff</b>, a frequência de corte do filtro.",
          "O primeiro hap agora tem três entradas. Os outros três haps são iguais, com c3, eb2 e g2 como note."
        ],
        "metrics": [
          {
            "label": "Haps por ciclo",
            "value": "4"
          },
          {
            "label": "Campos em cada um",
            "value": "3"
          }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "O motor de áudio lê os campos",
        "text": [
          "Quando chega a hora do hap, o scheduler entrega esse objeto ao <b>motor de áudio</b>. Ele lê s para escolher o som, note para a altura, cutoff para o filtro.",
          "O motor procura os campos pelo nome. É por isso que a ordem das chamadas de efeito no seu código não importa: o resultado é o mesmo objeto."
        ],
        "takeaway": "Uma cadeia de controles monta um objeto por hap. O motor de áudio o lê."
      },
      {
        "title": "O primeiro pattern define o ritmo",
        "text": [
          "E se dois controles tiverem ritmos diferentes? Em <code>s(\"bd*4\").n(\"0 1\")</code> o primeiro tem 4 eventos, o segundo 2.",
          "A <b>estrutura</b>, ou seja, quando as coisas acontecem, vem do primeiro pattern. O seguinte só soma o valor dele a cada toque que cai dentro dele: 4 toques, com n 0, 0, 1, 1."
        ],
        "takeaway": "O ritmo vem do primeiro pattern, os campos extras vêm do resto.",
        "metrics": [
          {
            "label": "s(\"bd*4\")",
            "value": "4 eventos"
          },
          {
            "label": "n(\"0 1\")",
            "value": "2 eventos"
          },
          {
            "label": "Resultado",
            "value": "4 toques"
          }
        ],
        "flows": [
          "n: 0",
          null,
          "n: 1",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara toca s(\"hh*4\").gain(\"1 0.5\"). O que ela ouve em um ciclo?",
        "options": [
          "4 hi-hats: dois com gain 1, depois dois com gain 0.5",
          "2 hi-hats: um com gain 1, um com gain 0.5",
          "4 hi-hats, alternando gain 1 e 0.5",
          "6 hi-hats: 4 de s e 2 de gain"
        ],
        "why": "O ritmo vem do primeiro pattern: 4 hi-hats. gain só soma um campo a cada um. Os hi-hats da primeira metade do ciclo recebem 1, os da segunda metade recebem 0.5."
      },
      {
        "q": "Qual é o valor do hap que s(\"bd\").room(0.5) produz?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Dois haps: { s: 'bd' } e { room: 0.5 }",
          "Um arquivo de áudio com o reverb já mixado",
          "Só { s: 'bd' }: os efeitos não são guardados no hap"
        ],
        "why": "Cada controle da cadeia soma um campo com nome ao mesmo objeto. O som é feito depois, quando o motor de áudio lê esse objeto."
      }
    ]
  }
});
