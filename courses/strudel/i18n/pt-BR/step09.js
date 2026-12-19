// Português (Brasil): lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Um sinal é um botão que gira sozinho",
    "summary": "Os oito hi-hats de Mara batem todos no mesmo volume. Uma palavra, saw, gira o botão de volume por ela: cada toque lê o botão no momento em que começa.",
    "nodes": {
      "pat": {
        "label": "Hi-hats",
        "sub": "s(\"hh*8\").gain(.5)",
        "tag": "pattern"
      },
      "sig": {
        "label": "Sinal",
        "sub": "saw: 0 → 1 a cada 2 s",
        "tag": "sinal"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "8 toques iguais",
        "tag": "áudio"
      },
      "h0": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0 s"
      },
      "h1": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,5 s"
      },
      "h3": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,75 s"
      },
      "h4": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1 s"
      },
      "h5": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,25 s"
      },
      "h6": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,5 s"
      },
      "h7": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,75 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "um ciclo = 2 s · cada toque com sua hora de início"
    },
    "steps": [
      {
        "title": "Oito toques, todos iguais",
        "text": [
          "Os hi-hats de Mara tocam 8 vezes por ciclo, um a cada 0,25 s. Com <code>.gain(.5)</code> todo toque tem o mesmo volume. Soa como uma máquina.",
          "Ela quer que eles cresçam do baixinho ao alto. Digitar 8 números funcionaria, mas há um jeito mais curto: um <b>valor que se move</b>."
        ],
        "metrics": [
          {
            "label": "Toques por ciclo",
            "value": "8"
          },
          {
            "label": "Gain",
            "value": "0,5 sempre"
          }
        ],
        "flows": [
          "hh"
        ]
      },
      {
        "title": "saw: uma rampa de 0 a 1",
        "text": [
          "O Strudel tem valores prontos que se movem, chamados <b>sinais</b>. Um deles é <code>saw</code>: ele sobe sem parar de 0 a 1 durante um ciclo, cai de volta para 0 e sobe de novo.",
          "Pense em um botão de volume girado por uma mão invisível, em ritmo constante, a cada 2 s. Ele não tem aspas: é um nome, não mini-notação."
        ],
        "metrics": [
          {
            "label": "Em 0 s",
            "value": "0"
          },
          {
            "label": "Em 1 s",
            "value": "0,5"
          },
          {
            "label": "Logo antes de 2 s",
            "value": "quase 1"
          }
        ]
      },
      {
        "title": "Cada toque lê o botão quando começa",
        "text": [
          "Mara escreve <code>.gain(saw)</code>. Um sinal não faz som nem toques por conta própria. Cada hi-hat o <b>lê</b> uma vez, no momento em que o toque começa.",
          "O primeiro toque começa em 0 s e lê 0. O quinto começa em 1 s, na metade da rampa: 0,5. O último começa em 1,75 s: 0,875."
        ],
        "takeaway": "Um sinal não tem eventos. Cada evento o lê na própria hora de início.",
        "subs": {
          "pat": "s(\"hh*8\").gain(saw)",
          "h0": "0",
          "h1": "0,125",
          "h2": "0,25",
          "h3": "0,375",
          "h4": "0,5",
          "h5": "0,625",
          "h6": "0,75",
          "h7": "0,875"
        },
        "metrics": [
          {
            "label": "Toque 1",
            "value": "0"
          },
          {
            "label": "Toque 5",
            "value": "0,5"
          },
          {
            "label": "Toque 8",
            "value": "0,875"
          }
        ]
      },
      {
        "title": "Do baixinho ao alto, a cada ciclo",
        "text": [
          "Os hi-hats agora crescem: cada toque é 0,125 mais alto que o anterior, e depois de 2 s a rampa recomeça. O primeiro toque, com gain 0, é mudo.",
          "Nenhum toque chega a 1, porque nenhum toque começa bem no fim da rampa. Esse crescimento é um <b>crescendo</b>, escrito com uma palavra."
        ],
        "subs": {
          "out": "do baixinho ao alto"
        },
        "metrics": [
          {
            "label": "Degrau entre toques",
            "value": "1 / 8 = 0,125"
          },
          {
            "label": "Toque mais alto",
            "value": "0,875"
          }
        ],
        "flows": [
          "baixinho",
          "alto"
        ]
      },
      {
        "title": "Outros sinais, outros movimentos",
        "text": [
          "Troque uma palavra e o botão se move de outro jeito. <code>sine</code> desliza para cima e para baixo: as 8 leituras começam em 0,5, chegam ao pico de 1 no terceiro toque e tocam o 0 no sétimo.",
          "<code>tri</code> sobe e desce em linhas retas, <code>square</code> salta entre 0 e 1, e <code>perlin</code> vagueia ao acaso, suavemente. Cada um é um <b>formato</b> diferente de movimento."
        ],
        "takeaway": "Onde vai um número, pode ir um sinal: o número então se move com o tempo.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: sobe, desce, sobe",
          "out": "uma onda suave",
          "h0": "0,5",
          "h1": "0,85",
          "h2": "1",
          "h3": "0,85",
          "h4": "0,5",
          "h5": "0,15",
          "h6": "0",
          "h7": "0,15"
        },
        "metrics": [
          {
            "label": "sine no toque 1",
            "value": "0,5"
          },
          {
            "label": "no toque 3",
            "value": "1"
          },
          {
            "label": "no toque 7",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quais valores de gain os quatro toques de s(\"hh*4\").gain(saw) recebem?",
        "options": [
          "0; 0,25; 0,5; 0,75",
          "0,25; 0,5; 0,75; 1",
          "0; 0,33; 0,67; 1",
          "0,5; 0,5; 0,5; 0,5"
        ],
        "why": "Cada toque lê a rampa no próprio início: em 0, 1/4, 2/4 e 3/4 do ciclo. Nenhum toque começa no fim, então nenhum lê 1."
      },
      {
        "q": "sine vale 0,5 no começo do ciclo, 1 a um quarto, 0,5 na metade e 0 a três quartos. Em s(\"hh*4\").gain(sine), qual toque é mudo?",
        "options": [
          "O quarto",
          "O primeiro",
          "O terceiro",
          "Nenhum deles"
        ],
        "why": "Os quatro toques começam em 0, 1/4, 1/2 e 3/4 do ciclo e leem 0,5, 1, 0,5 e 0. Gain 0 é silêncio, então o quarto toque não é ouvido."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range define até onde, slow define por quanto tempo",
    "summary": "Mara põe um sine no filtro do baixo e não ouve nada. Duas funções pequenas apontam o sinal: range dá a ele números úteis, slow estica uma varredura por 8 segundos.",
    "nodes": {
      "sig": {
        "label": "sine",
        "sub": "0 a 1 em 2 s",
        "tag": "sinal"
      },
      "range": {
        "label": ".range(400, 2000)",
        "sub": "0 → 400, 1 → 2000",
        "tag": "função"
      },
      "slow": {
        "label": ".slow(4)",
        "sub": "4× mais lento",
        "tag": "função"
      },
      "lpf": {
        "label": "Filtro do baixo",
        "sub": "corte: 0 a 1 Hz",
        "tag": "efeito"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "silêncio",
        "tag": "áudio"
      },
      "q0": {
        "label": "início",
        "sub": "0 s · 1200 Hz"
      },
      "q1": {
        "label": "1/4",
        "sub": "0,5 s · 2000 Hz"
      },
      "q2": {
        "label": "1/2",
        "sub": "1 s · 1200 Hz"
      },
      "q3": {
        "label": "3/4",
        "sub": "1,5 s · 400 Hz"
      }
    },
    "edges": {},
    "groups": {
      "sweep": "uma varredura do sine, lida em quatro momentos"
    },
    "steps": [
      {
        "title": "A armadilha: um sine direto no filtro",
        "text": [
          "Mara quer que o filtro do baixo abra e feche sozinho, então escreve <code>.lpf(sine)</code>. O baixo fica mudo.",
          "Um sinal se move entre 0 e 1. Como corte, isso quer dizer de 0 a 1 Hz, e quase nada é tão grave assim. O botão gira, mas na <b>faixa</b> errada de números."
        ],
        "metrics": [
          {
            "label": "Sinal",
            "value": "0 a 1"
          },
          {
            "label": "Corte",
            "value": "0 a 1 Hz"
          },
          {
            "label": "Ouvido",
            "value": "nada"
          }
        ],
        "flows": [
          "0 … 1",
          "nada"
        ]
      },
      {
        "title": "range: até onde o botão vai",
        "text": [
          "<code>.range(400, 2000)</code> <b>muda a escala</b> do sinal: 0 vira 400 e 1 vira 2000. O meio, 0,5, cai na metade: 400 + 0,5 × 1600 = 1200.",
          "Agora o corte se move entre 400 Hz (escuro) e 2000 Hz (brilhante), e o baixo está de volta."
        ],
        "takeaway": "range(mín, máx) transforma 0–1 nos números de que o efeito precisa.",
        "subs": {
          "lpf": "400 a 2000 Hz",
          "out": "escuro ↔ brilhante"
        },
        "metrics": [
          {
            "label": "0",
            "value": "400 Hz"
          },
          {
            "label": "0,5",
            "value": "1200 Hz"
          },
          {
            "label": "1",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "0,5",
          "1200 Hz",
          "baixo"
        ]
      },
      {
        "title": "Uma varredura por ciclo é rápido demais",
        "text": [
          "Um sine faz uma subida e descida completa por ciclo. Cada uma das 4 notas do baixo o lê no próprio início: 1200, 2000, 1200, depois 400 Hz.",
          "A <b>varredura</b> inteira, brilhante e de volta ao escuro, acaba em 2 s. Soa como um tremor nervoso, e Mara quer uma subida lenta."
        ],
        "metrics": [
          {
            "label": "Uma varredura",
            "value": "1 ciclo = 2 s"
          },
          {
            "label": "Notas por varredura",
            "value": "4"
          }
        ]
      },
      {
        "title": "slow: quanto tempo leva uma varredura",
        "text": [
          "<code>.slow(4)</code> <b>estica</b> o sinal: uma varredura agora leva 4 ciclos, ou seja, 8 s. É a mesma função que desacelera qualquer pattern.",
          "O pico de 2000 Hz chega em 2 s e o ponto mais escuro em 6 s. Ao longo da varredura inteira, 16 notas do baixo leem o botão, então o filtro se move em 16 degraus pequenos."
        ],
        "subs": {
          "q0": "0 s · 1200 Hz",
          "q1": "2 s · 2000 Hz",
          "q2": "4 s · 1200 Hz",
          "q3": "6 s · 400 Hz"
        },
        "metrics": [
          {
            "label": "Uma varredura",
            "value": "4 ciclos = 8 s"
          },
          {
            "label": "Notas por varredura",
            "value": "4 × 4 = 16"
          }
        ],
        "flows": [
          null,
          "devagar"
        ]
      },
      {
        "title": "O filtro respira sozinho",
        "text": [
          "O baixo agora abre e fecha de novo a cada 8 s, sem as mãos. Rodando por um set de 20 minutos, seriam 150 varreduras que Mara nunca precisa tocar.",
          "Qualquer sinal pode ser apontado do mesmo jeito: escolha um formato, defina até onde com <code>range</code>, defina por quanto tempo com <code>slow</code>. Esse movimento sem as mãos se chama <b>modulação</b>."
        ],
        "takeaway": "sinal.range(mín, máx).slow(ciclos): o que se move, até onde, por quanto tempo.",
        "subs": {
          "out": "baixo que respira"
        },
        "metrics": [
          {
            "label": "Até onde",
            "value": "400–2000 Hz"
          },
          {
            "label": "Por quanto tempo",
            "value": "8 s"
          },
          {
            "label": "Varreduras em 20 min",
            "value": "150"
          }
        ],
        "flows": [
          "0 … 1",
          null,
          "em 8 s",
          "baixo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara escreve .gain(sine.range(.4, .8)) nos hi-hats. Qual é o gain em um momento em que o sine está em 0,5?",
        "options": [
          "0,6",
          "0,5",
          "0,4",
          "1,2"
        ],
        "why": "range leva 0 ao número mais baixo e 1 ao mais alto. Na metade entre 0,4 e 0,8 fica 0,4 + 0,5 × 0,4 = 0,6."
      },
      {
        "q": "Ela soma .pan(sine.slow(8)) para os hi-hats passearem entre as caixas de som. Um ciclo dura 2 s. Quanto tempo leva uma viagem completa, ida e volta?",
        "options": [
          "16 s",
          "8 s",
          "4 s",
          "2 s"
        ],
        "why": "slow(8) estica um período do sinal por 8 ciclos, e 8 × 2 s = 16 s. Aqui não é preciso range: pan já espera de 0 a 1."
      }
    ]
  }
});
