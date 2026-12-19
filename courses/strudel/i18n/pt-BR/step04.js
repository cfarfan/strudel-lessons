// Português (Brasil): lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Um nome, muitas gravações",
    "summary": "O hi-hat de Mara soa igual em todo toque. O nome hh é uma lista numerada de gravações: um número escolhe uma, e .bank() troca a bateria eletrônica inteira.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*4\")"
      },
      "s0": {
        "label": "hh:0",
        "sub": "gravação 1",
        "tag": "sample"
      },
      "s1": {
        "label": "hh:1",
        "sub": "gravação 2",
        "tag": "sample"
      },
      "s2": {
        "label": "hh:2",
        "sub": "gravação 3",
        "tag": "sample"
      },
      "s3": {
        "label": "hh:3",
        "sub": "gravação 4",
        "tag": "sample"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "o mesmo hi-hat, 4 vezes",
        "tag": "áudio"
      },
      "bank": {
        "label": "bank + _ + nome",
        "sub": "hh vira RolandTR909_hh"
      }
    },
    "edges": {},
    "groups": {
      "list": "RolandTR909_hh · 4 gravações"
    },
    "steps": [
      {
        "title": "Um nome de som é uma lista",
        "text": [
          "O hi-hat TR909 de Mara, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, soa idêntico em todo toque. Ele toca um <b>sample</b>, uma gravação de áudio curta, quatro vezes.",
          "Mas o nome <code>hh</code> não aponta para um arquivo só. Ele aponta para uma lista numerada de 4 gravações, e até agora ela só ouviu a número 0."
        ],
        "metrics": [
          {
            "label": "Gravações na lista",
            "value": "4"
          },
          {
            "label": "Usadas",
            "value": "1"
          }
        ],
        "flows": [
          "hh",
          "hh:0"
        ]
      },
      {
        "title": "Dois-pontos e um número escolhem outra",
        "text": [
          "Ela escreve <code>hh:2</code>. A parte depois dos dois-pontos é o <b>número do sample</b>: qual gravação da lista tocar. A contagem começa em 0, então <code>hh:2</code> é a terceira.",
          "Com <code>\"hh hh:2 hh hh:2\"</code> os hi-hats alternam entre duas gravações."
        ],
        "subs": {
          "pat": "s(\"hh hh:2 hh hh:2\")",
          "out": "dois hi-hats diferentes"
        },
        "metrics": [
          {
            "label": "Gravações na lista",
            "value": "4"
          },
          {
            "label": "Usadas",
            "value": "2"
          }
        ],
        "flows": [
          "hh",
          null,
          "hh:2",
          null
        ]
      },
      {
        "title": "n() transforma os números em um pattern próprio",
        "text": [
          "Digitar <code>hh:</code> de novo e de novo fica comprido. A função <b>n</b> guarda só os números: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Quatro números, quatro vagas de 0,5 s, quatro gravações diferentes. Os números podem usar colchetes, asteriscos e colchetes angulares como qualquer pattern."
        ],
        "takeaway": "s() escolhe a lista. n() escolhe o item da lista.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "quatro hi-hats diferentes"
        },
        "metrics": [
          {
            "label": "Gravações na lista",
            "value": "4"
          },
          {
            "label": "Usadas",
            "value": "4"
          }
        ],
        "flows": [
          "n 0",
          null,
          "n 1",
          null,
          "n 2",
          null,
          "n 3",
          null
        ]
      },
      {
        "title": "Um número além do fim recomeça",
        "text": [
          "E se Mara pedir <code>n(\"4\")</code>? A lista termina em 3. O Strudel não reclama: o número <b>dá a volta</b> para o começo.",
          "Com 4 gravações, 4 toca o mesmo arquivo que 0, e 5 o mesmo que 1."
        ],
        "subs": {
          "pat": "n(\"4\").s(\"hh\")",
          "out": "o primeiro hi-hat de novo"
        },
        "metrics": [
          {
            "label": "Pedido",
            "value": "n 4"
          },
          {
            "label": "Toca",
            "value": "hh:0"
          }
        ],
        "flows": [
          "n 4",
          "hh:0"
        ],
        "callout": "4 dá a volta para 0"
      },
      {
        "title": ".bank() troca a bateria eletrônica inteira",
        "text": [
          "De onde veio essa lista? <code>.bank(\"RolandTR909\")</code> põe o nome da máquina e um sublinhado na frente de cada nome de som. <code>hh</code> vira <code>RolandTR909_hh</code>, e <code>bd</code> vira <code>RolandTR909_bd</code>.",
          "Um <b>bank</b> é o conjunto de listas de uma bateria eletrônica. Mude essa única palavra e todos os tambores do pattern mudam junto."
        ],
        "takeaway": "Nome = qual lista. Número = qual gravação. Bank = qual bateria eletrônica.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "quatro hi-hats TR909"
        },
        "metrics": [
          {
            "label": "hh",
            "value": "RolandTR909_hh"
          },
          {
            "label": "bd",
            "value": "RolandTR909_bd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "A lista RolandTR909_hh tem 4 gravações. Mara toca n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Qual gravação o sexto toque (n = 5) toca?",
        "options": [
          "A segunda, a mesma de n = 1",
          "Nenhuma: um número além do fim fica em silêncio",
          "A última, a mesma de n = 3",
          "A primeira, a mesma de n = 0"
        ],
        "why": "Números além do fim dão a volta. Com 4 gravações, 4 é o mesmo que 0 e 5 é o mesmo que 1."
      },
      {
        "q": "Ela toca s(\"sd\").bank(\"RolandTR808\"). Qual é o nome completo do som que o Strudel procura?",
        "options": [
          "RolandTR808_sd",
          "sd_RolandTR808",
          "RolandTR808:sd",
          "sd:808"
        ],
        "why": "bank põe o nome da bateria eletrônica e um sublinhado na frente do nome do som. Os dois-pontos são para números de sample."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Samples são baixados na primeira vez que tocam",
    "summary": "Mara solta um break de bateria novinho na frente do público e o primeiro toque sai mudo. Os arquivos de áudio são buscados no primeiro uso, então ela aprende a tocar sons novos uma vez, baixinho, com antecedência.",
    "nodes": {
      "editor": {
        "label": "Editor de código",
        "sub": "ao vivo no palco",
        "tag": "REPL"
      },
      "map": {
        "label": "Mapa de samples",
        "sub": "só nomes + URLs"
      },
      "repo": {
        "label": "Repositório GitHub",
        "sub": "tidalcycles/dirt-samples"
      },
      "cache": {
        "label": "Áudio carregado",
        "sub": "breaks165, na memória",
        "tag": "cache"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "a batida de house",
        "tag": "áudio"
      }
    },
    "edges": {
      "e-m": "samples(…)",
      "m-r": "strudel.json",
      "e-o": "toques",
      "r-c": "arquivo de áudio"
    },
    "steps": [
      {
        "title": "No começo, só um mapa é carregado",
        "text": [
          "Antes do set, Mara soma uma biblioteca: <code>samples('github:tidalcycles/dirt-samples')</code>. O Strudel busca um arquivo pequeno desse repositório, <code>strudel.json</code>.",
          "É um <b>mapa de samples</b>: uma lista de nomes de sons e a URL de cada arquivo de áudio. Nenhum áudio foi baixado ainda."
        ],
        "metrics": [
          {
            "label": "Mapa carregado",
            "value": "sim"
          },
          {
            "label": "Arquivos de áudio carregados",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "strudel.json"
        ]
      },
      {
        "title": "Um som novo, na frente do público",
        "text": [
          "Aos dez minutos, ela digita <code>s(\"breaks165\")</code>, um break de bateria dessa biblioteca, e aperta Ctrl+Enter.",
          "O Strudel acha o nome no mapa e só agora pede o arquivo de áudio ao repositório. Isso é <b>lazy loading</b>: nada é buscado até ser necessário."
        ],
        "labels": {
          "e-m": "procura",
          "m-r": "busca"
        },
        "metrics": [
          {
            "label": "Arquivos de áudio carregados",
            "value": "0"
          },
          {
            "label": "breaks165",
            "value": "baixando"
          }
        ],
        "flows": [
          "breaks165?",
          "GET arquivo"
        ]
      },
      {
        "title": "O primeiro toque sai mudo",
        "text": [
          "O relógio não espera downloads. Digamos que o arquivo leve 0,8 s para chegar pelo Wi-Fi do lugar. O primeiro toque do break era para já, sem nada para tocar.",
          "Essa é a <b>armadilha do primeiro toque</b>: a grande entrada que Mara planejou vira um buraco na música."
        ],
        "subs": {
          "out": "batida, sem break"
        },
        "metrics": [
          {
            "label": "Download",
            "value": "0,8 s"
          },
          {
            "label": "Primeiro toque",
            "value": "mudo"
          }
        ],
        "flows": [
          "breaks165"
        ]
      },
      {
        "title": "Depois de carregado, fica carregado",
        "text": [
          "O arquivo chega e o Strudel o guarda na memória. Do próximo toque em diante, o break toca na hora, todas as vezes.",
          "Cada som é <b>carregado uma vez</b>. Só o primeiríssimo uso paga pelo download."
        ],
        "subs": {
          "out": "batida + break"
        },
        "metrics": [
          {
            "label": "Arquivos de áudio carregados",
            "value": "1"
          },
          {
            "label": "Próximos toques",
            "value": "na hora"
          }
        ],
        "flows": [
          null,
          "breaks165"
        ]
      },
      {
        "title": "A solução: toque baixinho antes de precisar",
        "text": [
          "Então Mara faz um <b>aquecimento</b>. Um minuto antes da entrada, ela soma o break com <code>.gain(0.05)</code>, quase mudo. O download acontece enquanto ninguém está prestando atenção nele.",
          "Quando chega o momento, ela sobe o gain. O arquivo já está na memória, e o primeiro toque alto acerta."
        ],
        "takeaway": "Um sample novo pode perder o primeiro toque. Dispare-o uma vez, baixinho, antes do momento que importa.",
        "subs": {
          "cache": "breaks165, pronto antes",
          "out": "batida + break"
        },
        "metrics": [
          {
            "label": "Gain do aquecimento",
            "value": "0.05"
          },
          {
            "label": "Primeiro toque alto",
            "value": "na hora"
          }
        ],
        "flows": [
          "breaks165",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "O set de Mara usa um bumbo que ela tocou a noite toda e um sample de voz que ela nunca disparou. Qual primeiro toque corre o risco de sair mudo?",
        "options": [
          "A voz: o arquivo de áudio dela só é baixado quando toca pela primeira vez",
          "O bumbo: arquivos muito usados são descarregados",
          "Os dois: todo toque baixa o arquivo de novo",
          "Nenhum: todo o áudio é baixado quando a página abre"
        ],
        "why": "No começo, só o mapa de nomes e URLs é carregado. Cada arquivo de áudio é buscado no primeiro uso e depois guardado, então só os sons nunca tocados correm risco."
      },
      {
        "q": "O que samples('github:tidalcycles/dirt-samples') baixa quando Mara o executa?",
        "options": [
          "Um arquivo, strudel.json, que liga nomes de sons a URLs de áudio",
          "Todos os arquivos de áudio do repositório",
          "Só os arquivos de áudio que o código dela menciona",
          "Nada, até o primeiro som ser tocado"
        ],
        "why": "samples() carrega um mapa. O áudio por trás de cada nome fica no servidor até um pattern tocar esse nome pela primeira vez."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Corte um sample longo em pedaços tocáveis",
    "summary": "Mara tem um break de bateria gravado e quer tirar dele um ritmo próprio. slice corta a gravação em 8 pedaços numerados, e um pattern de números os toca em uma ordem nova.",
    "nodes": {
      "brk": {
        "label": "breaks165",
        "sub": "uma gravação longa de bateria",
        "tag": "sample"
      },
      "cut": {
        "label": ".slice(8, \"…\")",
        "sub": "corta, depois toca por número",
        "tag": "função"
      },
      "b0": {
        "label": "0",
        "sub": "pedaço"
      },
      "b1": {
        "label": "1",
        "sub": "pedaço"
      },
      "b2": {
        "label": "2",
        "sub": "pedaço"
      },
      "b3": {
        "label": "3",
        "sub": "pedaço"
      },
      "b4": {
        "label": "4",
        "sub": "pedaço"
      },
      "b5": {
        "label": "5",
        "sub": "pedaço"
      },
      "b6": {
        "label": "6",
        "sub": "pedaço"
      },
      "b7": {
        "label": "7",
        "sub": "pedaço"
      },
      "c0": {
        "label": "0",
        "sub": "em 0 s"
      },
      "c1": {
        "label": "3",
        "sub": "em 0,25 s"
      },
      "c2": {
        "label": "2",
        "sub": "em 0,5 s"
      },
      "c3": {
        "label": "1",
        "sub": "em 0,75 s"
      },
      "c4": {
        "label": "4",
        "sub": "em 1 s"
      },
      "c5": {
        "label": "7",
        "sub": "em 1,25 s"
      },
      "c6": {
        "label": "6",
        "sub": "em 1,5 s"
      },
      "c7": {
        "label": "5",
        "sub": "em 1,75 s"
      },
      "tip": {
        "label": "A ordem é um pattern normal",
        "sub": "pausas, colchetes e * funcionam: \"0 ~ 0 3 [4 4] 7 6 ~\""
      }
    },
    "edges": {
      "b-c": "corta em 8"
    },
    "groups": {
      "gb": "a gravação, cortada em 8 pedaços iguais",
      "gc": "um ciclo = 2 s"
    },
    "steps": [
      {
        "title": "Uma gravação longa",
        "text": [
          "Da biblioteca de samples, Mara carrega <code>breaks165</code>, um <b>break de bateria</b>: um baterista tocando um pattern completo de bumbos, caixas e hi-hats, gravado como um sample longo.",
          "<code>s(\"breaks165\")</code> começa essa gravação do início uma vez por ciclo. Ela só pode usar o ritmo do baterista do jeito que está."
        ],
        "metrics": [
          {
            "label": "Samples",
            "value": "1"
          },
          {
            "label": "Pedaços que ela pode tocar",
            "value": "1"
          }
        ]
      },
      {
        "title": "slice(8) corta em 8 pedaços",
        "text": [
          "Ela encadeia <code>.slice(8, …)</code>. O primeiro argumento diz em quantos pedaços iguais cortar. Cada pedaço é uma <b>fatia</b>, e as fatias são numeradas de 0 a 7.",
          "A fatia 0 é o primeiro oitavo da gravação, a fatia 7 o último."
        ],
        "metrics": [
          {
            "label": "Pedaços",
            "value": "8"
          },
          {
            "label": "Numerados",
            "value": "0 a 7"
          }
        ]
      },
      {
        "title": "Um pattern de números escolhe a ordem",
        "text": [
          "O segundo argumento é um pattern de números de fatia: <code>\"0 3 2 1 4 7 6 5\"</code>. Essa é a <b>ordem de execução</b>.",
          "Oito números dividem o ciclo de 2 s, então são oito vagas de 0,25 s. Cada vaga toca a fatia cujo número está ali."
        ],
        "metrics": [
          {
            "label": "Vagas por ciclo",
            "value": "8"
          },
          {
            "label": "Cada vaga",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "As fatias 1 e 3 trocam de lugar",
        "text": [
          "Siga dois pedaços. A fatia 3 agora toca na segunda vaga, em 0,25 s. A fatia 1 toca na quarta vaga, em 0,75 s. Elas <b>trocaram</b>.",
          "As fatias 5 e 7 trocam do mesmo jeito. Os sons de bateria são do baterista, mas o ritmo agora é de Mara."
        ],
        "takeaway": "slice(8, \"…\"): corte em 8, depois toque os pedaços na ordem dos números.",
        "metrics": [
          {
            "label": "A fatia 3 toca em",
            "value": "0,25 s"
          },
          {
            "label": "A fatia 1 toca em",
            "value": "0,75 s"
          }
        ],
        "flows": [
          "fatia 3",
          "fatia 1"
        ]
      },
      {
        "title": "Os números são mini-notação",
        "text": [
          "A ordem é escrita entre aspas duplas, então tudo das etapas anteriores funciona aqui: um número pode se repetir, um <code>~</code> deixa um buraco, colchetes espremem duas fatias em uma vaga.",
          "Uma gravação virou um pequeno <b>kit de bateria</b> de 8 sons que Mara toca por número."
        ],
        "takeaway": "Um sample longo mais slice dá pedaços para usar em patterns como qualquer outro som.",
        "metrics": [
          {
            "label": "Samples",
            "value": "1"
          },
          {
            "label": "Pedaços que ela pode tocar",
            "value": "8"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara toca s(\"breaks165\").slice(4, \"3 2 1 0\"). O que ela ouve em um ciclo?",
        "options": [
          "Os quatro quartos do break em ordem inversa, cada quarto tocando para a frente",
          "A gravação inteira de trás para frente, como uma fita ao contrário",
          "Só o último quarto do break, quatro vezes",
          "O break em quatro vezes a velocidade"
        ],
        "why": "slice corta o sample em pedaços numerados e o pattern define a ordem deles. A ordem muda; o áudio dentro de cada pedaço não."
      },
      {
        "q": "No andamento padrão (ciclo = 2 s), o que s(\"breaks165\").slice(8, \"0 0 0 0\") toca?",
        "options": [
          "O primeiro oitavo do break quatro vezes, uma a cada 0,5 s",
          "A primeira metade do break, porque quatro pedaços são tocados",
          "O primeiro oitavo uma vez, depois silêncio",
          "Os oito pedaços em ordem, duas vezes mais rápido"
        ],
        "why": "O primeiro número é em quantos pedaços cortar; o pattern decide qual pedaço toca em cada vaga. Quatro itens dão quatro vagas de 0,5 s, todas tocando a fatia 0."
      }
    ]
  }
});
