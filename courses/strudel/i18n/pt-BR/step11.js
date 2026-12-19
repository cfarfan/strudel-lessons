// Português (Brasil): lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Aleatório, mas igual todas as vezes",
    "summary": "Mara deixa o acaso cortar e mudar alguns hi-hats, e aprende por que o resultado \"aleatório\" é idêntico toda vez que ela começa o set.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*8\")"
      },
      "dice": {
        "label": "Acaso",
        "sub": "cortar: 50% por toque",
        "tag": "função"
      },
      "cyc": {
        "label": "Relógio",
        "sub": "agora: ciclo 3"
      },
      "h0": {
        "label": "hh"
      },
      "h1": {
        "label": "hh"
      },
      "h2": {
        "label": "hh"
      },
      "h3": {
        "label": "hh"
      },
      "h4": {
        "label": "hh"
      },
      "h5": {
        "label": "hh"
      },
      "h6": {
        "label": "hh"
      },
      "h7": {
        "label": "hh"
      },
      "r0": {
        "label": "hh",
        "sub": "toca"
      },
      "r1": {
        "label": "hh",
        "sub": "toca"
      },
      "r2": {
        "label": "hh",
        "sub": "toca"
      },
      "r3": {
        "label": "hh",
        "sub": "cortado"
      },
      "r4": {
        "label": "hh",
        "sub": "toca"
      },
      "r5": {
        "label": "hh",
        "sub": "toca"
      },
      "r6": {
        "label": "hh",
        "sub": "toca"
      },
      "r7": {
        "label": "hh",
        "sub": "cortado"
      }
    },
    "edges": {
      "p-d": "8 toques",
      "d-h": "fica ou sai",
      "c-d": "a hora"
    },
    "groups": {
      "g1": "ciclo 3 = 2 s",
      "g2": "ciclo 3 de novo, depois de parar e recomeçar"
    },
    "steps": [
      {
        "title": "Oito hi-hats, todos iguais",
        "text": [
          "A linha de hi-hat de Mara é <code>s(\"hh*8\")</code>: 8 toques por ciclo, um a cada 0,25 s, em todo ciclo, por 20 minutos. Soa como uma máquina.",
          "Um baterista deixaria alguns toques de fora. Mara quer <b>variação</b> sem digitar cada ciclo à mão. Olhe um ciclo do set dela, o ciclo 3."
        ],
        "metrics": [
          {
            "label": "Hi-hats por ciclo",
            "value": "8"
          },
          {
            "label": "Um a cada",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Um ponto de interrogação joga uma moeda por toque",
        "text": [
          "Ela soma um caractere: <code>s(\"hh*8?\")</code>. O <b>?</b> dá a cada toque 50% de chance de ser cortado.",
          "No ciclo desenhado aqui, 4 dos 8 hi-hats sumiram. Outro ciclo perde outros hi-hats, às vezes 3, às vezes 5. Em média, metade."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "toca",
          "h1": "cortado",
          "h2": "toca",
          "h3": "cortado",
          "h4": "cortado",
          "h5": "toca",
          "h6": "toca",
          "h7": "cortado"
        },
        "metrics": [
          {
            "label": "Chance de cortar",
            "value": "50%"
          },
          {
            "label": "Ouvidos neste ciclo",
            "value": "4 de 8"
          }
        ],
        "flows": [
          null,
          "sobram 4"
        ]
      },
      {
        "title": ".degradeBy(0.2): escolha o quanto",
        "text": [
          "Metade é muito. A função <b>degradeBy</b> faz o mesmo trabalho com uma quantidade que você escolhe: <code>.degradeBy(0.2)</code> corta 20% dos toques.",
          "Com 8 hi-hats por ciclo, isso dá 1 ou 2 cortados na maioria dos ciclos. Na string você pode escrever a mesma coisa como <code>\"hh*8?0.2\"</code>."
        ],
        "subs": {
          "pat": "s(\"hh*8\").degradeBy(0.2)",
          "dice": "cortar: 20% por toque",
          "h1": "toca",
          "h4": "toca"
        },
        "metrics": [
          {
            "label": "Chance de cortar",
            "value": "20%"
          },
          {
            "label": "Ouvidos neste ciclo",
            "value": "6 de 8"
          }
        ],
        "flows": [
          null,
          "sobram 6"
        ]
      },
      {
        "title": "Os dados leem o relógio",
        "text": [
          "Aqui vem a surpresa. O Strudel não joga dados novos a cada execução. Ele calcula cada escolha \"aleatória\" a partir do tempo: qual ciclo, e em que ponto dele. Isso é <b>aleatoriedade repetível</b>.",
          "Pare com Ctrl+. e comece de novo: o ciclo 3 corta exatamente os mesmos hi-hats. O que Mara ensaiou é o que o público ouve."
        ],
        "takeaway": "Mesmo código + mesmo ciclo = mesmo resultado \"aleatório\".",
        "metrics": [
          {
            "label": "Ensaio, ciclo 3",
            "value": "6 de 8"
          },
          {
            "label": "Hoje à noite, ciclo 3",
            "value": "os mesmos 6"
          }
        ],
        "flows": [
          "ciclo 3",
          "mesmos cortes"
        ]
      },
      {
        "title": ".sometimes: muda toques, mantém todos",
        "text": [
          "O acaso também pode mudar toques e mantê-los. <code>.sometimes(x =&gt; x.speed(2))</code> aplica a função a mais ou menos metade dos toques.",
          "Esses hi-hats tocam em velocidade dobrada, então soam mais curtos e mais agudos. <b>sometimes</b> é repetível do mesmo jeito: os mesmos hi-hats mudam toda vez que o ciclo 3 chega depois de um recomeço."
        ],
        "takeaway": "? e degradeBy cortam toques, sometimes os muda. Os três dão o mesmo resultado no mesmo ciclo.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "mudar: 50% por toque",
          "h0": "speed 2",
          "h1": "speed 1",
          "h2": "speed 2",
          "h3": "speed 1",
          "h4": "speed 1",
          "h5": "speed 2",
          "h6": "speed 2",
          "h7": "speed 1"
        },
        "labels": {
          "d-h": "muda ou não"
        },
        "metrics": [
          {
            "label": "Hi-hats ouvidos",
            "value": "8 de 8"
          },
          {
            "label": "Mudados neste ciclo",
            "value": "4"
          }
        ],
        "flows": [
          "ciclo 3",
          "muda 4"
        ]
      }
    ],
    "quiz": [
      {
        "q": "No ensaio, s(\"cp*8?\") deixou um buraco no começo do ciclo 10 que Mara adorou. Hoje à noite ela começa o set do início com o mesmo código. O que acontece no ciclo 10?",
        "options": [
          "O mesmo buraco: as escolhas aleatórias dependem só do tempo",
          "Provavelmente outra coisa: cada execução joga dados novos",
          "Nenhum buraco: a aleatoriedade é desligada depois da primeira execução",
          "Depende da velocidade do laptop dela"
        ],
        "why": "O Strudel calcula valores \"aleatórios\" a partir da posição no tempo. O mesmo código perguntado sobre o mesmo ciclo dá a mesma resposta em toda execução."
      },
      {
        "q": "Ela toca s(\"cp*16\").degradeBy(0.25). Mais ou menos quantos claps ela ouve por ciclo, em média?",
        "options": [
          "12",
          "4",
          "16",
          "8"
        ],
        "why": "degradeBy(0.25) corta 25% dos eventos. Um quarto de 16 é 4, então sobram uns 12. O número exato varia de ciclo para ciclo."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Mude um ciclo a cada quatro",
    "summary": "Mara soma uma virada de bateria que chega sozinha a cada 8 segundos: lastOf deixa três ciclos em paz e muda o quarto.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Função",
        "sub": ".lastOf(4, x => x.fast(2))",
        "tag": "função"
      },
      "k0": {
        "label": "1º ciclo",
        "sub": "4 toques"
      },
      "k1": {
        "label": "2º ciclo",
        "sub": "4 toques"
      },
      "k2": {
        "label": "3º ciclo",
        "sub": "4 toques"
      },
      "k3": {
        "label": "4º ciclo",
        "sub": "4 toques"
      },
      "z0": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z1": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z2": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z3": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z4": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z5": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z6": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z7": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Conte ciclos, mude um",
        "sub": ".lastOf(8, x => x.rev()): todo 8º ciclo de trás para frente, uma vez a cada 16 s"
      }
    },
    "edges": {
      "p-f": "todo ciclo",
      "f-l": "só o 4º",
      "f-f": "só o 1º"
    },
    "groups": {
      "g1": "4 ciclos = 8 s",
      "g2": "dentro do 4º ciclo: 2 s"
    },
    "steps": [
      {
        "title": "Quatro ciclos, todos parecidos",
        "text": [
          "O loop de bateria de Mara toca os mesmos 4 toques em todo ciclo: 16 toques em 8 segundos, sem nenhum ponto de referência.",
          "Bateristas marcam o fim de um grupo de compassos com uma <b>virada</b>: uma variação curta e mais agitada que diz \"algo novo começa agora\". Mara quer uma sem mexer no teclado toda vez."
        ],
        "metrics": [
          {
            "label": "4 ciclos",
            "value": "8 s"
          },
          {
            "label": "Toques",
            "value": "16"
          }
        ]
      },
      {
        "title": "lastOf(4, …) escolhe o quarto",
        "text": [
          "<b>lastOf</b> recebe uma contagem e uma função. Ele conta os ciclos em grupos de 4 e aplica a função só ao último de cada grupo.",
          "Os ciclos 1 a 3 passam sem mudança. O 4º passa por <code>x =&gt; x.fast(2)</code>, a forma de arrow function que você conhece de off."
        ],
        "subs": {
          "k3": "8 toques"
        },
        "metrics": [
          {
            "label": "Sem mudança",
            "value": "3 ciclos"
          },
          {
            "label": "Mudado",
            "value": "1 ciclo"
          }
        ],
        "flows": [
          null,
          "fast(2)"
        ]
      },
      {
        "title": "A virada: 8 toques em 2 segundos",
        "text": [
          "Dentro do 4º ciclo o loop toca em <b>tempo dobrado</b>: bd hh sd hh duas vezes, 8 toques de 0,25 s.",
          "Depois a contagem recomeça e vêm três ciclos calmos. A virada volta a cada 4 × 2 s = 8 s. Um grupo de 4 ciclos agora tem 4 + 4 + 4 + 8 = 20 toques."
        ],
        "takeaway": "lastOf(4, f): três ciclos como escritos, o quarto passando por f.",
        "metrics": [
          {
            "label": "Virada a cada",
            "value": "8 s"
          },
          {
            "label": "Toques a cada 8 s",
            "value": "20"
          }
        ]
      },
      {
        "title": "firstOf(4, …) escolhe o primeiro",
        "text": [
          "<b>firstOf</b> é a imagem no espelho: mesma contagem, mesma função, aplicada ao primeiro ciclo de cada 4.",
          "Agora o ciclo agitado abre cada grupo e três calmos vêm depois. Use lastOf para conduzir a uma mudança, firstOf para anunciar uma."
        ],
        "subs": {
          "fn": ".firstOf(4, x => x.fast(2))",
          "k0": "8 toques",
          "k3": "4 toques"
        },
        "metrics": [
          {
            "label": "Mudado",
            "value": "1º de 4"
          },
          {
            "label": "Toques a cada 8 s",
            "value": "20"
          }
        ],
        "flows": [
          "fast(2)"
        ]
      },
      {
        "title": "Qualquer contagem, qualquer função",
        "text": [
          "Os dois argumentos são livres. <code>.lastOf(8, x =&gt; x.rev())</code> toca todo 8º ciclo de trás para frente, uma vez a cada 16 segundos.",
          "Quem ouve sente a música em grupos de 4 ou 8 ciclos, chamados <b>frases</b>. Com uma linha, o loop de Mara marca as próprias frases enquanto as mãos dela cuidam de outra coisa."
        ],
        "takeaway": "firstOf e lastOf contam ciclos e mudam um a cada n. Uma virada que se toca sozinha.",
        "subs": {
          "fn": ".lastOf(n, x => …)",
          "k0": "4 toques",
          "k3": "mudado"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara escreve s(\"bd sd\").lastOf(8, x => x.fast(2)) no andamento padrão (um ciclo = 2 s). De quanto em quanto tempo vem o ciclo rápido?",
        "options": [
          "A cada 16 s",
          "A cada 8 s",
          "A cada 2 s",
          "A cada 4 s"
        ],
        "why": "lastOf(8, …) muda um ciclo a cada 8. Oito ciclos de 2 s são 16 s."
      },
      {
        "q": "Ela toca s(\"bd sd\").firstOf(3, x => x.fast(2)). Quantos toques há nos primeiros 3 ciclos?",
        "options": [
          "8",
          "6",
          "12",
          "10"
        ],
        "why": "Só o primeiro de cada 3 ciclos é dobrado: 4 toques, depois 2, depois 2. Isso dá 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Um estêncil sobre um pattern: struct e mask",
    "summary": "Mara põe um segundo pattern, bem simples, sobre o acorde como um estêncil: struct dá um ritmo ao acorde, mask liga e desliga ciclos inteiros.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "note(\"[c3,eb3,g3]\")"
      },
      "fn": {
        "label": "Estêncil",
        "sub": ".struct(\"x ~ x x\")",
        "tag": "função"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "o que passa",
        "tag": "áudio"
      },
      "a": {
        "label": "Acorde de dó menor: c3 eb3 g3",
        "sub": "sustentado pelos 2 s inteiros"
      },
      "b0": {
        "label": "x",
        "sub": "0 s"
      },
      "b1": {
        "label": "~",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "x",
        "sub": "1 s"
      },
      "b3": {
        "label": "x",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "acorde",
        "sub": "vaga de 0,5 s"
      },
      "c1": {
        "label": "silêncio",
        "sub": "0,5 s"
      },
      "c2": {
        "label": "acorde",
        "sub": "vaga de 0,5 s"
      },
      "c3": {
        "label": "acorde",
        "sub": "vaga de 0,5 s"
      },
      "ma0": {
        "label": "1º ciclo",
        "sub": "acorde, pausa, acorde, acorde"
      },
      "ma1": {
        "label": "2º ciclo",
        "sub": "acorde, pausa, acorde, acorde"
      },
      "mb0": {
        "label": "1",
        "sub": "deixa passar"
      },
      "mb1": {
        "label": "0",
        "sub": "bloqueia"
      },
      "mc0": {
        "label": "3 acordes",
        "sub": "de 0 s a 2 s"
      },
      "mc1": {
        "label": "silêncio",
        "sub": "de 2 s a 4 s"
      },
      "rule": {
        "label": "struct: o estêncil decide QUANDO · mask: o estêncil decide SE",
        "sub": "as notas sempre vêm do pattern de baixo"
      }
    },
    "edges": {},
    "groups": {
      "g1": "um ciclo = 2 s",
      "g2": "dois ciclos = 4 s"
    },
    "steps": [
      {
        "title": "Um acorde sem ritmo",
        "text": [
          "Mara toca um acorde de dó menor: c3, eb3 e g3 juntos. Escrito assim, ele soa uma vez por ciclo e fica soando pelos 2 segundos inteiros.",
          "As notas estão certas, mas nada se move. Ela quer que o mesmo acorde bata em um <b>ritmo</b>, e não quer digitar as três notas de novo para cada toque."
        ],
        "metrics": [
          {
            "label": "Acordes por ciclo",
            "value": "1"
          },
          {
            "label": "Duração",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "struct: um ritmo escrito com x e ~",
        "text": [
          "<b>struct</b> recebe um segundo pattern que não tem nota nenhuma, só um ritmo. Um <code>x</code> quer dizer \"algo começa aqui\", um <code>~</code> quer dizer \"nada aqui\".",
          "<code>.struct(\"x ~ x x\")</code> corta o ciclo em 4 vagas de 0,5 s: toque, pausa, toque, toque."
        ],
        "metrics": [
          {
            "label": "Vagas",
            "value": "4 × 0,5 s"
          },
          {
            "label": "x",
            "value": "3"
          },
          {
            "label": "~",
            "value": "1"
          }
        ]
      },
      {
        "title": "O acorde aparece pelos buracos",
        "text": [
          "Pense no ritmo como um <b>estêncil</b> posto sobre o acorde. Onde há um x, o acorde passa. Onde há um ~, não passa.",
          "As caixas de som tocam o acorde em 0 s, 1 s e 1,5 s, cada vez na própria vaga de 0,5 s. As notas vêm do primeiro pattern, o tempo vem do estêncil."
        ],
        "takeaway": "struct mantém as notas e troca o ritmo.",
        "metrics": [
          {
            "label": "Acordes por ciclo",
            "value": "3"
          },
          {
            "label": "Uma vaga",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "acorde",
          null,
          null
        ]
      },
      {
        "title": "mask: um estêncil para ciclos inteiros",
        "text": [
          "<b>mask</b> usa 1 e 0 do mesmo jeito, mas não soma ritmo nenhum. Ele só decide se o que já está ali pode passar: 1 deixa passar, 0 bloqueia.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> tem um valor por ciclo. Os acordes tocam por 2 s, depois 2 s de silêncio, e assim por diante."
        ],
        "subs": {
          "pat": "acorde + ritmo",
          "fn": ".mask(\"<1 0>\")"
        },
        "metrics": [
          {
            "label": "Ciclo 1",
            "value": "3 acordes"
          },
          {
            "label": "Ciclo 2",
            "value": "0 acordes"
          }
        ]
      },
      {
        "title": "Dois estênceis, duas perguntas",
        "text": [
          "As duas funções põem um pattern simples de liga/desliga sobre outro pattern. struct responde <em>quando</em> as coisas acontecem. mask responde <em>se</em> elas acontecem.",
          "Isso mantém <b>ritmo e notas separados</b>: Mara pode mudar o acorde e manter o ritmo, ou mudar o ritmo e manter o acorde, editando uma string."
        ],
        "takeaway": "struct(\"x ~ x x\") impõe um ritmo. mask(\"&lt;1 0&gt;\") deixa passar ou silencia."
      }
    ],
    "quiz": [
      {
        "q": "Mara toca note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). O que ela ouve em um ciclo de 2 s?",
        "options": [
          "Três notas de baixo de 0,5 s, com silêncio de 1 s a 1,5 s",
          "Uma nota de baixo que dura 2 s",
          "Quatro notas de baixo de 0,5 s",
          "Três notas de baixo que dividem os 2 s por igual"
        ],
        "why": "struct impõe o ritmo dele à nota. Quatro vagas de 0,5 s: x, x, ~, x. A nota soa nas três vagas com x e a terceira vaga fica em silêncio."
      },
      {
        "q": "Ela soma .mask(\"<1 1 1 0>\") ao bumbo s(\"bd*4\"). O que acontece?",
        "options": [
          "O bumbo toca por 3 ciclos (6 s), depois fica mudo por 1 ciclo (2 s)",
          "O bumbo toca 3 dos 4 toques em todo ciclo",
          "O bumbo ganha um ritmo novo de 3 toques",
          "O bumbo toca só a cada 4º ciclo"
        ],
        "why": "Os colchetes angulares dão um valor por ciclo. mask deixa o pattern passar onde o valor é 1 e o bloqueia onde é 0. Ele nunca soma nem move toques."
      }
    ]
  }
});
