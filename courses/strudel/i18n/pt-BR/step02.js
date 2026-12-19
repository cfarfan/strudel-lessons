// Português (Brasil): lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Colchetes dividem uma mesma vaga",
    "summary": "Mara quer hi-hats rápidos entre o bumbo e a caixa. Os colchetes encaixam vários sons em uma vaga sem mexer em mais nada.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "quer hi-hats rápidos"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4c": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "nest": {
        "label": "Colchetes cabem dentro de colchetes",
        "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"
      }
    },
    "edges": {
      "m-p": "digita"
    },
    "groups": {
      "cyc": "um ciclo = 2 s",
      "g2": "uma vaga = 0,5 s",
      "g4": "uma vaga = 0,5 s"
    },
    "steps": [
      {
        "title": "Quatro vagas de 0,5 s",
        "text": [
          "A linha de bateria de Mara, <code>s(\"bd hh sd hh\")</code>, tem quatro itens, então o ciclo de 2 s é cortado em quatro vagas iguais de 0,5 s.",
          "Ela quer dois hi-hats rápidos onde está o primeiro <code>hh</code>. Se ela digitar mais um <code>hh</code>, serão cinco itens e <b>todas as vagas</b> encolhem para 0,4 s. A caixa sai do lugar."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Os colchetes seguram tudo em uma vaga",
        "text": [
          "Ela põe dois hi-hats entre <b>colchetes</b>: <code>[hh hh]</code>. Os colchetes contam como um item, então ainda são quatro vagas de 0,5 s.",
          "Os dois hi-hats dividem essa única vaga: 0,25 s cada."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd hh\""
        },
        "metrics": [
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Vaga 2",
            "value": "0,5 s"
          },
          {
            "label": "Cada hi-hat nela",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "[hh hh]"
        ]
      },
      {
        "title": "Três em uma vaga também funciona",
        "text": [
          "Na última vaga ela escreve <code>[hh hh hh]</code>. O que está dentro dos colchetes é uma <b>subsequência</b>: uma pequena sequência que segue a mesma regra do ciclo.",
          "O tempo dela é dividido por igual: 0,5 s ÷ 3 ≈ 0,167 s por hi-hat."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd [hh hh hh]\""
        },
        "metrics": [
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Vaga 4",
            "value": "0,5 s"
          },
          {
            "label": "Cada hi-hat nela",
            "value": "≈ 0,167 s"
          }
        ],
        "flows": [
          "[hh hh hh]"
        ]
      },
      {
        "title": "Bumbo e caixa não saíram do lugar",
        "text": [
          "O ciclo agora tem sete sons, mas o bumbo ainda começa em 0 s e a caixa em 1 s.",
          "Os colchetes só mudam o tempo <b>dentro</b> da própria vaga. A batida em volta continua firme."
        ],
        "takeaway": "[a b] = vários sons no tempo de um. Nada fora dos colchetes se move.",
        "subs": {
          "s1": "começa em 0 s",
          "s3": "começa em 1 s"
        },
        "metrics": [
          {
            "label": "Sons por ciclo",
            "value": "7"
          },
          {
            "label": "bd começa",
            "value": "0 s"
          },
          {
            "label": "sd começa",
            "value": "1 s"
          }
        ]
      },
      {
        "title": "Colchetes dentro de colchetes",
        "text": [
          "Os colchetes podem ser <b>aninhados</b>: uma vaga dentro de uma vaga dentro de uma vaga. Em <code>\"bd [hh [hh hh]]\"</code> há duas vagas de 1 s.",
          "A segunda é dividida ao meio, em 0,5 s e 0,5 s, e os colchetes de dentro dividem a parte deles ao meio de novo: 0,25 s cada."
        ],
        "takeaway": "Conte os itens de cada nível e divida o tempo daquele nível por igual.",
        "metrics": [
          {
            "label": "Vaga de fora",
            "value": "1 s"
          },
          {
            "label": "Dentro dela",
            "value": "0,5 s"
          },
          {
            "label": "Dentro dessa",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "No andamento padrão (ciclo = 2 s), quanto dura cada caixa em s(\"bd [sd sd sd sd]\")?",
        "options": [
          "0,25 s: os colchetes são uma vaga de 1 s, dividida por quatro caixas",
          "0,4 s: cinco sons dividem o ciclo de 2 s",
          "0,5 s: quatro caixas dividem o ciclo de 2 s",
          "1 s: cada caixa fica com a vaga inteira dos colchetes"
        ],
        "why": "O nível de cima tem dois itens, bd e os colchetes, então cada um fica com 1 s. As quatro caixas dividem esse 1 s por igual."
      },
      {
        "q": "Mara toca s(\"[bd sd] hh\"). Quando o hi-hat começa?",
        "options": [
          "A 1 s do começo do ciclo",
          "A 0,67 s do começo do ciclo",
          "A 1,33 s do começo do ciclo",
          "A 0,5 s do começo do ciclo"
        ],
        "why": "Há dois itens no nível de cima, então cada vaga tem 1 s. Os colchetes ocupam o primeiro segundo, e hh começa com a segunda vaga."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "Asterisco acelera, barra desacelera",
    "summary": "Mara dobra os hi-hats com * e estica uma linha de baixo de quatro notas por 8 segundos com /, sem mexer no andamento.",
    "nodes": {
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "grp": {
        "label": "\"[bd sd]*2\" toca como \"bd sd bd sd\"",
        "sub": "o grupo inteiro roda duas vezes por ciclo: 0,5 s por som"
      },
      "n1": {
        "label": "c2",
        "sub": "ciclo 1 · 2 s"
      },
      "n2": {
        "label": "c3",
        "sub": "ciclo 2 · 2 s"
      },
      "n3": {
        "label": "eb2",
        "sub": "ciclo 3 · 2 s"
      },
      "n4": {
        "label": "g2",
        "sub": "ciclo 4 · 2 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "bateria · um ciclo = 2 s",
      "four": "baixo · quatro ciclos = 8 s"
    },
    "steps": [
      {
        "title": "Quatro vagas, e Mara quer mais hi-hats",
        "text": [
          "A linha de bateria de Mara, <code>s(\"bd hh sd hh\")</code>, tem quatro vagas de 0,5 s. Ela quer que cada hi-hat toque duas vezes.",
          "Dois sinais mudam a velocidade de um item sem mudar o andamento do set. São os <b>operadores de velocidade</b>: <code>*</code> e <code>/</code>."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "hh*2: duas vezes mais rápido, mesma vaga",
        "text": [
          "Ela digita <code>hh*2</code>. O <b>asterisco</b> quer dizer \"vezes\": toque este item 2 vezes mais rápido. Ele fica na própria vaga de 0,5 s, então cabem ali dois hi-hats de 0,25 s.",
          "Bumbo e caixa não se movem. <code>hh*2</code> soa igual a <code>[hh hh]</code>, com menos digitação."
        ],
        "metrics": [
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Vaga de hh*2",
            "value": "0,5 s"
          },
          {
            "label": "Cada hi-hat",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Um asterisco depois de colchetes repete o grupo",
        "text": [
          "O asterisco também funciona em um <b>grupo</b> entre colchetes. <code>\"[bd sd]*2\"</code> roda o grupo inteiro duas vezes na vaga dele.",
          "Sozinho em um ciclo, ele toca bd sd bd sd: quatro sons de 0,5 s."
        ],
        "metrics": [
          {
            "label": "Grupo",
            "value": "bd sd"
          },
          {
            "label": "Vezes por ciclo",
            "value": "2"
          },
          {
            "label": "Cada som",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "A barra estica um grupo por vários ciclos",
        "text": [
          "Para o baixo, Mara quer o contrário: devagar. <code>[c2 c3 eb2 g2]</code> sozinho caberia em um ciclo, 0,5 s por nota.",
          "A <b>barra</b> divide a velocidade. Com <code>/4</code> o grupo leva 4 ciclos, ou seja, 8 s. Cada ciclo toca uma nota, de 2 s."
        ],
        "takeaway": "É com a barra que um pattern fica mais longo que um ciclo.",
        "metrics": [
          {
            "label": "Sem /4",
            "value": "0,5 s por nota"
          },
          {
            "label": "Com /4",
            "value": "2 s por nota"
          },
          {
            "label": "Loop do baixo",
            "value": "8 s"
          }
        ]
      },
      {
        "title": "Duas velocidades, um relógio",
        "text": [
          "As duas linhas tocam juntas. A bateria se repete a cada 2 s. O baixo precisa de 8 s para dar a volta, o que dá quatro loops de bateria.",
          "O relógio nunca mudou. <code>*</code> e <code>/</code> mudam a <b>velocidade local</b> do item em que estão presos, e mais nada."
        ],
        "takeaway": "x*2: duas vezes mais rápido na própria vaga. [x y]/4: quatro vezes mais lento, espalhado por 4 ciclos.",
        "metrics": [
          {
            "label": "Loop da bateria",
            "value": "2 s"
          },
          {
            "label": "Loop do baixo",
            "value": "8 s"
          },
          {
            "label": "Andamento",
            "value": "igual"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "No andamento padrão (ciclo = 2 s), quanto dura cada hi-hat em s(\"hh*4 sd\")?",
        "options": [
          "0,25 s: a vaga tem 1 s e guarda quatro hi-hats",
          "0,5 s: quatro hi-hats dividem o ciclo de 2 s",
          "0,4 s: cinco sons dividem o ciclo de 2 s",
          "1 s: cada hi-hat fica com a vaga inteira"
        ],
        "why": "São dois itens, então cada vaga tem 1 s. O asterisco toca hh quatro vezes dentro da própria vaga: 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara toca note(\"[c2 g2]/2\"). Quanto dura c2, e em quanto tempo o pattern se repete?",
        "options": [
          "c2 dura 2 s, e o pattern se repete a cada 4 s",
          "c2 dura 1 s, e o pattern se repete a cada 2 s",
          "c2 dura 0,5 s, e o pattern se repete a cada 1 s",
          "c2 dura 4 s, e o pattern se repete a cada 8 s"
        ],
        "why": "O grupo encheria um ciclo (1 s por nota). /2 o deixa duas vezes mais lento: uma nota por ciclo de 2 s, 4 s para as duas."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Colchetes angulares se revezam",
    "summary": "Mara quer uma caixa em um compasso e um clap no seguinte. Os colchetes angulares tocam um item por ciclo, então o loop fica mais longo e a batida mantém a velocidade.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "r1c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r1c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r1c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r1c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r2c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c3": {
        "label": "cp",
        "sub": "0,5 s"
      },
      "r2c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r3c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r3c4": {
        "label": "hh",
        "sub": "0,5 s"
      }
    },
    "edges": {},
    "groups": {
      "g1": "ciclo 1 · 0–2 s",
      "g2": "ciclo 2 · 2–4 s",
      "g3": "ciclo 3 · 4–6 s"
    },
    "steps": [
      {
        "title": "Todo ciclo é igual",
        "text": [
          "A linha de bateria de Mara, <code>s(\"bd hh sd hh\")</code>, toca os mesmos quatro sons em todo ciclo. Ela quer que a terceira vaga mude: uma caixa em um ciclo, um clap (<code>cp</code>) no seguinte.",
          "Digitar <code>cp</code> como quinto item não faria isso. Espremeria cinco sons em todo ciclo. Ela precisa de <b>variação ao longo do tempo</b>."
        ],
        "metrics": [
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          },
          {
            "label": "Repete a cada",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "Colchetes angulares: uma vaga, vários candidatos",
        "text": [
          "Ela escreve <code>\"bd hh &lt;sd cp&gt; hh\"</code>. Os <b>colchetes angulares</b> contam como um item, então ainda são quatro vagas de 0,5 s.",
          "Dentro deles, só um item toca por ciclo. No ciclo 1 é o primeiro: <code>sd</code>."
        ],
        "subs": {
          "pat": "\"bd hh <sd cp> hh\""
        },
        "metrics": [
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          },
          {
            "label": "O ciclo 1 toca",
            "value": "sd"
          }
        ],
        "callout": "o ciclo 1 escolhe sd"
      },
      {
        "title": "O ciclo 2 toca o clap",
        "text": [
          "Dois segundos depois o ciclo recomeça, e os colchetes angulares passam para o segundo item: <code>cp</code>.",
          "Os itens <b>se revezam</b>, um por ciclo. Bumbo e hi-hats são os mesmos de antes, e toda vaga ainda tem 0,5 s."
        ],
        "metrics": [
          {
            "label": "Vagas",
            "value": "4"
          },
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          },
          {
            "label": "O ciclo 2 toca",
            "value": "cp"
          }
        ],
        "flows": [
          "próximo"
        ]
      },
      {
        "title": "O ciclo 3 recomeça a lista",
        "text": [
          "A lista só tem dois itens, então no ciclo 3 ela <b>dá a volta</b> e retorna ao primeiro: a caixa está de volta.",
          "Ciclos ímpares tocam sd, ciclos pares tocam cp. O loop completo agora tem 2 ciclos, ou seja, 4 s."
        ],
        "takeaway": "&lt;a b&gt; toca a em um ciclo e b no seguinte, depois recomeça.",
        "metrics": [
          {
            "label": "O ciclo 3 toca",
            "value": "sd"
          },
          {
            "label": "Repete a cada",
            "value": "2 ciclos = 4 s"
          }
        ],
        "flows": [
          "próximo"
        ]
      },
      {
        "title": "Loop mais longo, mesma velocidade",
        "text": [
          "Compare as colunas. Bumbo, hi-hats e a terceira vaga começam nos mesmos momentos em todo ciclo. O <b>andamento</b> não mudou nada.",
          "Um terceiro item, como em <code>&lt;sd cp oh&gt;</code>, também não deixaria nada mais rápido. O loop teria 3 ciclos, 6 s."
        ],
        "takeaway": "Colchetes deixam os sons mais rápidos. Colchetes angulares deixam o loop mais longo.",
        "subs": {
          "r1c1": "começa em 0 s",
          "r2c1": "começa em 2 s",
          "r3c1": "começa em 4 s"
        },
        "metrics": [
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          },
          {
            "label": "<sd cp>",
            "value": "loop de 4 s"
          },
          {
            "label": "<sd cp oh>",
            "value": "loop de 6 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara toca s(\"hh <bd sd cp>\"). Quais sons o ciclo 4 toca?",
        "options": [
          "hh, depois bd: a lista de três recomeça",
          "hh, depois cp: o último item continua tocando",
          "só hh: a lista acabou",
          "hh, bd, sd e cp, todos em um ciclo"
        ],
        "why": "Os colchetes angulares tocam um item por ciclo e dão a volta. Os ciclos 1, 2 e 3 tocam bd, sd, cp, então o ciclo 4 é bd de novo."
      },
      {
        "q": "Ela troca s(\"bd <sd cp>\") por s(\"bd <sd cp oh rim>\"). O que acontece com a duração de cada som?",
        "options": [
          "Nada: ainda 1 s cada. Só o loop completo cresce, de 4 s para 8 s",
          "Cada som fica mais curto, porque cinco sons dividem o ciclo",
          "O ciclo cresce para 8 s, então todo som fica mais longo",
          "bd continua com 1 s, e os outros quatro sons dividem a segunda metade, 0,25 s cada"
        ],
        "why": "Os colchetes angulares são um item, não importa o que guardem. Dois itens quer dizer duas vagas de 1 s; somar candidatos só soma ciclos ao loop."
      }
    ]
  }
});
