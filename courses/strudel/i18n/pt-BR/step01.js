// Português (Brasil): lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Mais sons quer dizer mais rápido, não mais longo",
    "summary": "Mara soma quatro sons à linha de bateria e espera um loop mais longo. O loop continua com 2 segundos: são os sons que ficam mais curtos.",
    "nodes": {
      "clock": {
        "label": "Relógio de ciclos",
        "sub": "bate a cada 2 s"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Caixas de som",
        "sub": "em voz alta",
        "tag": "áudio"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "r7": {
        "label": "~",
        "sub": "silêncio"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Vaga = 2 s ÷ número de itens",
        "sub": "4 itens: 0,5 s · 8 itens: 0,25 s · 16 itens: 0,125 s"
      }
    },
    "edges": {
      "c-p": "a cada ciclo"
    },
    "groups": {
      "cyc": "um ciclo = 2 s"
    },
    "steps": [
      {
        "title": "Quatro sons dividem 2 segundos",
        "text": [
          "A linha de bateria de Mara é <code>s(\"bd hh sd hh\")</code>. O Strudel toca tudo o que está entre as aspas uma vez por <b>ciclo</b>, e um ciclo dura 2 segundos.",
          "Quatro sons dividem esses 2 s por igual, então cada um fica com uma vaga de 0,5 s."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Sons",
            "value": "4"
          },
          {
            "label": "Cada vaga",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null
        ]
      },
      {
        "title": "Mara quer um loop mais longo",
        "text": [
          "Ela digita mais quatro sons entre as aspas. Na maioria dos programas de música isso criaria um segundo compasso, então ela espera um loop de 4 segundos.",
          "Essa é a <b>armadilha do loop mais longo</b>. O Strudel não funciona assim."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Sons",
            "value": "8"
          },
          {
            "label": "Mara espera",
            "value": "loop de 4 s"
          }
        ],
        "callout": "Agora são 8 sons. Um loop de 4 s?"
      },
      {
        "title": "O ciclo continua com 2 s, as vagas encolhem",
        "text": [
          "O relógio não mudou, então o ciclo ainda tem 2 segundos. Os 8 sons são <b>espremidos</b> dentro dele, e cada vaga encolhe de 0,5 s para 0,25 s.",
          "O loop tem exatamente a mesma duração de antes. Só soa duas vezes mais rápido."
        ],
        "takeaway": "O ciclo é fixo. O que você digitar é dividido para caber dentro dele.",
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Sons",
            "value": "8"
          },
          {
            "label": "Cada vaga",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Uma pausa mantém a vaga dela",
        "text": [
          "Mara troca o sétimo som por <code>~</code>. Esse sinal é uma <b>pausa</b>: uma vaga de silêncio. Ela ainda ocupa seus 0,25 s.",
          "Os outros sete sons ficam exatamente onde estavam. Nada desliza para a frente para tapar o buraco."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Vagas",
            "value": "8"
          },
          {
            "label": "Sons",
            "value": "7"
          },
          {
            "label": "Silêncio",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Conte os itens, divida o ciclo",
        "text": [
          "A regra é uma divisão. O <b>tamanho da vaga</b> é o ciclo, 2 s, dividido pelo número de itens entre as aspas: 4 itens ficam com 0,5 s cada, 8 com 0,25 s, 16 com 0,125 s.",
          "Fazer um loop mais longo que um ciclo pede outros sinais. Eles vêm na próxima etapa do curso."
        ],
        "takeaway": "Mais itens entre as aspas quer dizer sons mais rápidos. O loop continua com um ciclo.",
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Vagas",
            "value": "8"
          },
          {
            "label": "Cada vaga",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara toca s(\"bd sd hh\") no andamento padrão (um ciclo = 2 s). Quanto dura a vaga de cada som, e quanto dura o loop?",
        "options": [
          "Cerca de 0,67 s cada, e o loop tem 2 s",
          "0,5 s cada, e o loop tem 1,5 s",
          "0,5 s cada, seguidos de 0,5 s de silêncio",
          "2 s cada, e o loop tem 6 s"
        ],
        "why": "O ciclo continua com 2 s e é dividido pelo número de itens: 2 s ÷ 3 ≈ 0,67 s por vaga."
      },
      {
        "q": "Ela troca s(\"bd sd\") por s(\"bd ~ sd ~\"). Quando a caixa (sd) começa agora?",
        "options": [
          "1 s depois do começo do ciclo, o mesmo momento de antes",
          "0,5 s depois do começo, porque há mais itens",
          "1,5 s depois do começo, porque as pausas a empurram para mais tarde",
          "Ela não toca mais, porque uma pausa silencia o som ao lado"
        ],
        "why": "Com 2 itens, sd começa na segunda vaga de 1 s. Com 4 itens, começa na terceira vaga de 0,5 s. As duas ficam a 1 s do começo: as pausas só seguram as próprias vagas."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Andamento é ciclos por minuto",
    "summary": "Mara quer o set a 140 BPM. Uma linha, setcpm(140/4), encurta cada ciclo, e o texto do pattern fica como estava.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "quer 140 BPM"
      },
      "clock": {
        "label": "Relógio de ciclos",
        "sub": "30 ciclos por minuto"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "bpm": {
        "label": "Batidas por minuto",
        "sub": "30 ciclos × 4 batidas = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "a cada ciclo"
    },
    "groups": {
      "g30": "um ciclo = 2 s",
      "g35": "um ciclo ≈ 1,71 s"
    },
    "steps": [
      {
        "title": "O padrão: 30 ciclos por minuto",
        "text": [
          "O Strudel conta o andamento em <b>ciclos por minuto</b>, ou cpm. O padrão é 30.",
          "Um minuto tem 60 segundos, então cada ciclo dura 60 ÷ 30 = 2 s. Os quatro sons de bateria de Mara ficam com 0,5 s cada."
        ],
        "metrics": [
          {
            "label": "Andamento",
            "value": "30 cpm"
          },
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Cada som",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "ciclo"
        ]
      },
      {
        "title": "Em batidas, isso dá 120 BPM",
        "text": [
          "Músicos costumam contar em <b>BPM</b>, batidas por minuto. Mara ouve os quatro sons como quatro batidas, então um ciclo é um compasso de quatro batidas.",
          "30 ciclos × 4 batidas = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Andamento",
            "value": "30 cpm"
          },
          {
            "label": "Batidas por ciclo",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara quer 140 BPM",
        "text": [
          "O set dela deve rodar a 140 BPM. Ela soma uma linha no topo: <code>setcpm(140/4)</code>. <b>setcpm</b> define os ciclos por minuto.",
          "Ela deixa o Strudel fazer a divisão: 140 batidas ÷ 4 batidas por ciclo = 35 ciclos por minuto."
        ],
        "subs": {
          "clock": "35 ciclos por minuto"
        },
        "metrics": [
          {
            "label": "Andamento",
            "value": "35 cpm"
          },
          {
            "label": "Batidas por ciclo",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "140"
          }
        ],
        "flows": [
          "35 cpm"
        ]
      },
      {
        "title": "Cada ciclo encolhe para 1,71 s",
        "text": [
          "Mais ciclos por minuto quer dizer uma <b>duração do ciclo</b> menor: 60 ÷ 35 ≈ 1,71 s, em vez de 2 s.",
          "Os quatro sons ainda dividem o ciclo por igual, então cada um agora fica com cerca de 0,43 s."
        ],
        "takeaway": "Duração do ciclo em segundos = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 ciclos × 4 batidas = 140 BPM"
        },
        "metrics": [
          {
            "label": "Andamento",
            "value": "35 cpm"
          },
          {
            "label": "Um ciclo",
            "value": "≈ 1,71 s"
          },
          {
            "label": "Cada som",
            "value": "≈ 0,43 s"
          }
        ],
        "flows": [
          "ciclo"
        ]
      },
      {
        "title": "O texto do pattern não mudou",
        "text": [
          "Olhe a linha de bateria: ainda <code>s(\"bd hh sd hh\")</code>. Um pattern só diz como dividir um ciclo. Quanto o ciclo dura é trabalho do relógio.",
          "O andamento é <b>global</b>: um relógio para tudo o que toca, então todos os patterns do set aceleram juntos."
        ],
        "takeaway": "setcpm(BPM / 4) define o andamento para música com 4 batidas por ciclo. Os patterns ficam como foram escritos.",
        "metrics": [
          {
            "label": "Andamento",
            "value": "35 cpm"
          },
          {
            "label": "Texto do pattern",
            "value": "igual"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um amigo escreve setcpm(60) acima de s(\"bd sd\"). Quanto dura um ciclo, e com quanto tempo cada som fica?",
        "options": [
          "O ciclo tem 1 s, cada som 0,5 s",
          "O ciclo tem 2 s, cada som 1 s",
          "O ciclo tem 60 s, cada som 30 s",
          "O ciclo tem 1 s, cada som 1 s"
        ],
        "why": "Duração do ciclo = 60 ÷ cpm = 60 ÷ 60 = 1 s. Dois sons dividem por igual: 0,5 s cada."
      },
      {
        "q": "A próxima faixa de Mara tem 4 batidas por ciclo e deve rodar a 100 BPM. De qual linha ela precisa?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm conta ciclos, não batidas. 100 batidas ÷ 4 batidas por ciclo = 25 ciclos por minuto. setcpm(100) seria quatro vezes rápido demais."
      }
    ]
  }
});
