// Português (Brasil): lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Um filtro low-pass fecha a porta para os agudos",
    "summary": "O baixo sawtooth de Mara está zumbido demais. Um número, o corte de um filtro low-pass, decide quanto dos agudos passa: de abafado a brilhante.",
    "nodes": {
      "osc": {
        "label": "Baixo sawtooth",
        "sub": "muitos harmônicos",
        "tag": "synth"
      },
      "lpf": {
        "label": "Filtro low-pass",
        "sub": "corte: 800 Hz",
        "tag": "efeito"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "brilhante e zumbido",
        "tag": "áudio"
      },
      "f1": {
        "label": "0–200",
        "sub": "forte"
      },
      "f2": {
        "label": "200–400",
        "sub": "forte"
      },
      "f3": {
        "label": "400–800",
        "sub": "forte"
      },
      "f4": {
        "label": "800–2000",
        "sub": "forte"
      },
      "f5": {
        "label": "2000–5000",
        "sub": "forte"
      },
      "f6": {
        "label": "5000+",
        "sub": "forte"
      }
    },
    "edges": {},
    "groups": {
      "spec": "o que há no som, do grave ao agudo (Hz)"
    },
    "steps": [
      {
        "title": "O baixo está zumbido demais",
        "text": [
          "O baixo sawtooth de Mara toca notas graves: c2 fica em uns 65 Hz. Mas uma sawtooth também carrega harmônicos muito acima da nota, até os milhares de Hz.",
          "Esses agudos são o zumbido. A faixa inteira, do grave ao agudo, se chama <b>espectro</b> do som. Agora, tudo isso chega às caixas de som."
        ],
        "metrics": [
          {
            "label": "Nota c2",
            "value": "65 Hz"
          },
          {
            "label": "Harmônicos",
            "value": "até 5000 Hz e mais"
          }
        ],
        "flows": [
          "graves",
          "agudos"
        ]
      },
      {
        "title": ".lpf(800) deixa os graves passarem",
        "text": [
          "Ela soma <code>.lpf(800)</code>, um <b>filtro low-pass</b> (passa-baixa). Os graves passam por ele. Tudo acima de 800 Hz é abaixado, cada vez mais quanto mais agudo for.",
          "É uma porta se fechando em uma sala barulhenta: a pancada ainda passa, o chiado fica lá dentro."
        ],
        "takeaway": "O número é o corte em Hz: abaixo dele passa, acima dele some aos poucos.",
        "subs": {
          "out": "quente, menos zumbido",
          "f1": "passa",
          "f2": "passa",
          "f3": "passa",
          "f4": "abaixado",
          "f5": "abaixado",
          "f6": "abaixado"
        },
        "metrics": [
          {
            "label": "Corte",
            "value": "800 Hz"
          },
          {
            "label": "Som",
            "value": "quente"
          }
        ],
        "flows": [
          "graves",
          "agudos",
          "graves"
        ]
      },
      {
        "title": "200: a porta está fechada",
        "text": [
          "Ela desce o <b>corte</b> (cutoff) para 200: <code>.lpf(200)</code>. Agora só a parte mais grave passa.",
          "O baixo vira um zumbido surdo e abafado. Soa como ficar do lado de fora da balada com a porta fechada: você sente o baixo e não ouve mais nada."
        ],
        "subs": {
          "lpf": "corte: 200 Hz",
          "out": "abafado",
          "f2": "abaixado",
          "f3": "abaixado"
        },
        "metrics": [
          {
            "label": "Corte",
            "value": "200 Hz"
          },
          {
            "label": "Som",
            "value": "abafado"
          }
        ],
        "flows": [
          "graves profundos"
        ]
      },
      {
        "title": "5000: a porta está escancarada",
        "text": [
          "Agora para o outro lado: <code>.lpf(5000)</code>. Quase todo o espectro passa e o baixo fica <b>brilhante</b> de novo, quase tão zumbido quanto sem filtro nenhum.",
          "Número baixo, som escuro. Número alto, som brilhante. Mara volta para 800, para um baixo quente."
        ],
        "subs": {
          "lpf": "corte: 5000 Hz",
          "out": "brilhante",
          "f2": "passa",
          "f3": "passa",
          "f4": "passa",
          "f5": "passa"
        },
        "metrics": [
          {
            "label": "Corte",
            "value": "5000 Hz"
          },
          {
            "label": "Som",
            "value": "brilhante"
          }
        ],
        "flows": [
          "graves",
          "agudos"
        ]
      },
      {
        "title": "O corte pode ser um pattern",
        "text": [
          "O número também pode ser mini-notação. <code>.lpf(\"&lt;400 2000&gt;\")</code> dá um corte por ciclo: 2 s escuros em 400, depois 2 s mais brilhantes em 2000.",
          "A porta abre e fecha sozinha a cada 4 s. Este é o primeiro <b>filtro em movimento</b> de Mara, o som de um build-up."
        ],
        "takeaway": "Corte baixo = escuro, corte alto = brilhante, e o corte pode mudar com o tempo.",
        "subs": {
          "lpf": "400, depois 2000 Hz",
          "out": "escuro, depois brilhante",
          "f3": "liga e desliga",
          "f4": "liga e desliga",
          "f5": "abaixado"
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
            "label": "Repete a cada",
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
        "q": "Mara põe .lpf(300) nos hi-hats: s(\"hh*8\").lpf(300). Um hi-hat é quase só frequências agudas. O que acontece?",
        "options": [
          "Os hi-hats quase somem: pouco do som deles fica abaixo de 300 Hz",
          "Os hi-hats ficam mais brilhantes e mais cortantes",
          "Nada muda, porque filtros só funcionam em synths",
          "Os hi-hats tocam em uma altura mais grave"
        ],
        "why": "Um filtro low-pass abaixa o que está acima do corte. De um som que vive quase todo acima de 300 Hz sobra muito pouco. Filtros funcionam em samples e em synths, e não mudam a altura."
      },
      {
        "q": "O baixo dela tem .lpf(\"<300 3000>\") e um ciclo dura 2 s. O que ela ouve?",
        "options": [
          "Um ciclo abafado, depois um ciclo brilhante, se revezando",
          "Uma varredura suave de 300 a 3000 Hz dentro de cada ciclo",
          "Cada nota alterna entre abafada e brilhante"
        ],
        "why": "Os colchetes angulares dão um valor por ciclo, então o corte é 300 por 2 s e 3000 pelos 2 s seguintes. A mudança é um salto, não um deslize."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Você escolhe os efeitos, o Strudel escolhe a ordem",
    "summary": "Mara encadeia três efeitos no baixo e se pergunta se a ordem importa. Não importa: o Strudel sempre os roda na ordem dele, e cada efeito só pode ser usado uma vez.",
    "nodes": {
      "ca": {
        "label": "Mara escreve",
        "sub": ".pan(0).lpf(800).gain(.8)",
        "tag": "REPL"
      },
      "card": {
        "label": "Ajustes de uma nota",
        "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
        "tag": "valores"
      },
      "cb": {
        "label": "Ao contrário",
        "sub": ".gain(.8).lpf(800).pan(0)",
        "tag": "REPL"
      },
      "osc": {
        "label": "Baixo",
        "sub": "sawtooth",
        "tag": "synth"
      },
      "gain": {
        "label": "gain",
        "sub": "0.8"
      },
      "lpf": {
        "label": "lpf",
        "sub": "800 Hz"
      },
      "dist": {
        "label": "distort",
        "sub": "não usado"
      },
      "pan": {
        "label": "pan",
        "sub": "0 = esquerda"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "lado esquerdo",
        "tag": "áudio"
      }
    },
    "edges": {},
    "groups": {
      "chain": "A ordem do Strudel"
    },
    "steps": [
      {
        "title": "Três efeitos, escritos como vieram à cabeça",
        "text": [
          "Mara molda o baixo com três <b>efeitos</b>: <code>.pan(0)</code> o manda para a caixa esquerda, <code>.lpf(800)</code> tira o zumbido, <code>.gain(.8)</code> o abaixa um pouco.",
          "Ela escreveu pan primeiro. O som passa por pan primeiro? Outra ordem soaria diferente?"
        ],
        "metrics": [
          {
            "label": "Efeitos",
            "value": "3"
          },
          {
            "label": "Ordem escrita",
            "value": "pan, lpf, gain"
          }
        ],
        "flows": [
          "qual ordem?"
        ]
      },
      {
        "title": "O Strudel tem a ordem dele",
        "text": [
          "Não. Dentro do Strudel os efeitos ficam em uma fila fixa, a <b>cadeia de sinal</b>, e todo som a atravessa da esquerda para a direita: gain primeiro, depois lpf, e pan perto do fim.",
          "Efeitos que ela não pediu, como distort, são pulados."
        ],
        "metrics": [
          {
            "label": "Ordem escrita",
            "value": "pan, lpf, gain"
          },
          {
            "label": "Ordem tocada",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "baixo",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Escrito ao contrário, soa igual",
        "text": [
          "Ela testa ao contrário: <code>.gain(.8).lpf(800).pan(0)</code>. As duas linhas levam à mesma cadeia, no mesmo lugar.",
          "As duas versões são <b>idênticas</b> para o ouvido. Ela pode escrever os efeitos na ordem que ficar mais fácil de ler."
        ],
        "takeaway": "A ordem em que você escreve os efeitos não muda o som.",
        "metrics": [
          {
            "label": "Versão 1",
            "value": "gain, lpf, pan"
          },
          {
            "label": "Versão 2",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "pan, lpf, gain",
          "gain, lpf, pan"
        ]
      },
      {
        "title": "Por quê: cada chamada só preenche um valor",
        "text": [
          "<code>.lpf(800)</code> não filtra nada na hora. Ele escreve um <b>ajuste</b> na nota: cutoff = 800. <code>.gain(.8)</code> escreve gain = 0.8, e assim por diante.",
          "Três ajustes em uma ficha são a mesma ficha em qualquer ordem. A cadeia lê a ficha depois, na ordem dela."
        ],
        "metrics": [
          {
            "label": "Ajustes na nota",
            "value": "3"
          },
          {
            "label": "Vagas por efeito",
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
        "title": "A armadilha: um segundo lpf substitui o primeiro",
        "text": [
          "Mara quer filtrar, distorcer e filtrar de novo: <code>.lpf(200).distort(3).lpf(2000)</code>. Mas a nota só tem <b>uma vaga</b> para o cutoff.",
          "O 2000 sobrescreve o 200. A cadeia filtra uma vez, em 2000 Hz, e depois distorce. Cada efeito funciona uma vez por pattern."
        ],
        "takeaway": "Você escolhe os efeitos e os valores. O Strudel fixa a ordem, e cada efeito conta uma vez.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "não usado",
          "pan": "não usado",
          "out": "um filtro só"
        },
        "metrics": [
          {
            "label": ".lpf(200)",
            "value": "sobrescrito"
          },
          {
            "label": "Filtros aplicados",
            "value": "1, não 2"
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
        "q": "s(\"hh*8\").pan(1).gain(.5) e s(\"hh*8\").gain(.5).pan(1) são diferentes para o ouvido?",
        "options": [
          "Não: o Strudel aplica gain antes de pan nos dois",
          "Sim: o primeiro faz o pan antes de abaixar o volume",
          "Sim: só o último efeito escrito é aplicado"
        ],
        "why": "Cada chamada só guarda um valor no evento. A cadeia de sinal depois roda na ordem fixa dela, em que gain vem antes de pan."
      },
      {
        "q": "Mara escreve s(\"bd*4\").gain(.5).gain(1). Qual é o volume do bumbo?",
        "options": [
          "Gain 1: o segundo valor substitui o primeiro",
          "Gain 0.5: o primeiro valor vence",
          "Gain 1.5: os dois valores são somados"
        ],
        "why": "Existe uma vaga por efeito. Chamar o mesmo efeito duas vezes em um pattern sobrescreve o valor anterior."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay e reverb são salas compartilhadas",
    "summary": "Mara dá à melodia um salão grande e à bateria uma sala pequena, e uma das duas perde: reverb e delay são compartilhados por todos os patterns do mesmo orbit.",
    "nodes": {
      "mel": {
        "label": "Melodia",
        "sub": ".room(.8).roomsize(8)",
        "tag": "pattern"
      },
      "drums": {
        "label": "Bateria",
        "sub": ".room(.2).roomsize(1)",
        "tag": "pattern"
      },
      "rev1": {
        "label": "Reverb",
        "sub": "tamanho 8: um salão",
        "tag": "efeito"
      },
      "del1": {
        "label": "Delay",
        "sub": "ecos",
        "tag": "efeito"
      },
      "rev2": {
        "label": "Reverb",
        "sub": "tamanho 1: sala pequena",
        "tag": "efeito"
      },
      "del2": {
        "label": "Delay",
        "sub": "livre para usar",
        "tag": "efeito"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "melodia em um salão",
        "tag": "áudio"
      }
    },
    "edges": {},
    "groups": {
      "o1": "orbit 1 (o padrão)",
      "o2": "orbit 2"
    },
    "steps": [
      {
        "title": "Um salão grande para a melodia",
        "text": [
          "Mara quer que a melodia de piano flutue. <code>.room(.8)</code> a envia para um <b>reverb</b>, o som de uma sala, e <code>.roomsize(8)</code> faz dessa sala um salão grande.",
          "<code>.delay(.5)</code> também a envia para um delay, que a repete como ecos."
        ],
        "metrics": [
          {
            "label": "room",
            "value": "0.8"
          },
          {
            "label": "roomsize",
            "value": "8"
          },
          {
            "label": "delay",
            "value": "0.5"
          }
        ],
        "flows": [
          "envia .8",
          "envia .5",
          "salão",
          "ecos"
        ]
      },
      {
        "title": "Eles moram fora do pattern",
        "text": [
          "Um filtro pertence a um pattern. Reverb e delay não: o Strudel guarda um de cada em uma caixa chamada <b>orbit</b>, e todo pattern começa no orbit 1.",
          "Um pattern só decide quanto de si mesmo enviar: 0.8 para o reverb, 0.5 para o delay."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Patterns nele",
            "value": "1"
          }
        ],
        "flows": [
          "envia .8",
          "envia .5"
        ]
      },
      {
        "title": "A bateria entra na mesma sala",
        "text": [
          "Para a bateria, Mara quer o contrário: um toque de uma sala pequena e seca. Ela escreve <code>.room(.2).roomsize(1)</code>.",
          "A bateria também está no orbit 1. O som dela, e o pedido de tamanho 1, vão para o <b>mesmo reverb</b> que a melodia está usando."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Patterns nele",
            "value": "2"
          }
        ],
        "flows": [
          "tamanho 8",
          "tamanho 1"
        ]
      },
      {
        "title": "A armadilha: uma sala não pode ter dois tamanhos",
        "text": [
          "Quanto enviar é escolha de cada pattern. O tamanho da sala não é: um reverb tem <b>um tamanho só</b>.",
          "A melodia pede 8 e a bateria pede 1. As duas não podem ganhar, e o resultado é imprevisível: o salão pode desabar, ou a bateria pode se afogar nele."
        ],
        "subs": {
          "rev1": "tamanho 8 ou 1?",
          "out": "uma das duas perde"
        },
        "metrics": [
          {
            "label": "Tamanhos pedidos",
            "value": "8 e 1"
          },
          {
            "label": "Reverbs",
            "value": "1"
          }
        ],
        "flows": [
          "tamanho 8",
          "tamanho 1",
          "?"
        ]
      },
      {
        "title": ".orbit(2): uma sala só para ela",
        "text": [
          "Mara soma <code>.orbit(2)</code> à bateria. Isso a muda para um segundo orbit, com <b>reverb e delay próprios</b>.",
          "Agora a melodia fica com o salão de tamanho 8 no orbit 1, e a bateria ganha a sala pequena de tamanho 1 no orbit 2."
        ],
        "takeaway": "Um reverb e um delay por orbit. Ajustes diferentes pedem orbits diferentes.",
        "subs": {
          "rev1": "tamanho 8: um salão",
          "out": "salão + bateria seca",
          "drums": "agora com .orbit(2)"
        },
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "melodia, tamanho 8"
          },
          {
            "label": "Orbit 2",
            "value": "bateria, tamanho 1"
          }
        ],
        "flows": [
          "tamanho 8",
          "tamanho 1",
          "salão",
          "sala pequena"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara toca três patterns com $: e nenhum deles tem .orbit(). Os três usam .room(). Quantos reverbs estão rodando?",
        "options": [
          "Um, compartilhado pelos três",
          "Três, um por pattern",
          "Nenhum, até ela somar .orbit(1)"
        ],
        "why": "Todo pattern começa no orbit 1, e um orbit tem exatamente um reverb e um delay. Os três patterns enviam para o mesmo."
      },
      {
        "q": "O baixo dela tem .delay(\".5:.25\") e os hi-hats têm .delay(\".5:.125\"): dois tempos de eco diferentes. Os ecos soam errado. O que resolve?",
        "options": [
          "Somar .orbit(2) a um dos dois patterns",
          "Subir o nível de delay dos dois para 1",
          "Escrever .delay() antes dos outros efeitos"
        ],
        "why": "Os dois patterns dividem o único delay do orbit 1, e um delay tem um tempo de eco só. Mudar um pattern para outro orbit dá a ele um delay próprio."
      }
    ]
  }
});
