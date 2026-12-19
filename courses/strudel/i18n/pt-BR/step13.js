// Português (Brasil): lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Veja o que você ouve",
    "summary": "Três patterns tocam ao mesmo tempo e um deles soa áspero. Mara usa o destaque, um pianoroll, um scope e cores para ver qual linha está fazendo qual som.",
    "nodes": {
      "drums": {
        "label": "Bateria",
        "sub": "s(\"bd*4, [~ cp]*2\")"
      },
      "bass": {
        "label": "Baixo",
        "sub": "note(\"c2 c3 eb2 g2\")"
      },
      "mel": {
        "label": "Melodia",
        "sub": "n(\"0 2 4 7\")"
      },
      "b0": {
        "label": "c2"
      },
      "b1": {
        "label": "c3"
      },
      "b2": {
        "label": "eb2"
      },
      "b3": {
        "label": "g2"
      },
      "m0": {
        "label": "0"
      },
      "m1": {
        "label": "2"
      },
      "m2": {
        "label": "4"
      },
      "m3": {
        "label": "7"
      },
      "scope": {
        "label": "Scope",
        "sub": "onda do baixo",
        "tag": "desenho"
      },
      "roll": {
        "label": "Pianoroll",
        "sub": "notas da melodia",
        "tag": "desenho"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "a mixagem",
        "tag": "áudio"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Três linhas, um som misturado",
        "text": [
          "Mara tem bateria, baixo e melodia rodando. Algo na mixagem soa áspero, e as caixas de som entregam os três patterns como um som só.",
          "No palco ela tem segundos para achar a linha culpada. O Strudel ajuda com <b>retorno visual</b>: jeitos de ver na tela o que cada pattern está fazendo agora."
        ],
        "metrics": [
          {
            "label": "Patterns tocando",
            "value": "3"
          },
          {
            "label": "O áspero",
            "value": "?"
          }
        ],
        "flows": [
          "bateria",
          "baixo",
          "melodia"
        ]
      },
      {
        "title": "O editor acende o que está soando",
        "text": [
          "A primeira ferramenta está sempre ligada. Enquanto um pattern toca, o editor contorna o pedaço de cada string entre aspas que está soando neste momento. Isso é o <b>destaque</b> (highlighting).",
          "Meio segundo depois do começo do ciclo, o contorno está em <code>c3</code> no baixo e em <code>2</code> na melodia. Ele pula junto com a música."
        ],
        "metrics": [
          {
            "label": "Tempo no ciclo",
            "value": "0,5 s"
          },
          {
            "label": "O baixo toca",
            "value": "c3"
          },
          {
            "label": "A melodia toca",
            "value": "2 = eb"
          }
        ]
      },
      {
        "title": "._pianoroll() desenha as notas",
        "text": [
          "Mara soma <code>._pianoroll()</code> à melodia. Um pequeno desenho aparece logo abaixo desse pattern no código: o tempo corre da esquerda para a direita, notas mais agudas ficam mais no alto. Essa imagem é um <b>pianoroll</b>.",
          "O sublinhado quer dizer \"desenhe aqui, dentro do código\". Sem ele, <code>.pianoroll()</code> desenha no fundo da página."
        ]
      },
      {
        "title": "._scope() desenha a onda do som",
        "text": [
          "No baixo ela soma <code>._scope()</code>. Um <b>scope</b> mostra a forma de onda só desse pattern: o formato real do som que vai para as caixas.",
          "O baixo sawtooth desenha uma fileira de dentes pontudos. Um pianoroll diz quais notas tocam. Um scope diz como elas soam."
        ]
      },
      {
        "title": ".color() diferencia os patterns",
        "text": [
          "Com três patterns, os contornos e os desenhos se parecem. <code>.color(\"cyan\")</code> no baixo e <code>.color(\"magenta\")</code> na melodia dão a cada pattern uma <b>cor</b> própria para os destaques e para o desenho.",
          "Escreva <code>.color()</code> antes da chamada de desenho, para o desenho pegar a cor."
        ],
        "subs": {
          "scope": "baixo: cyan",
          "roll": "melodia: magenta"
        },
        "metrics": [
          {
            "label": "Baixo",
            "value": "cyan"
          },
          {
            "label": "Melodia",
            "value": "magenta"
          }
        ]
      },
      {
        "title": "Achou: é o baixo",
        "text": [
          "Agora Mara procura o som áspero com o ouvido e observa. O pianoroll da melodia não mostra nada de estranho. O scope do baixo mostra dentes altos e pontudos em toda nota. A melodia e a bateria são inocentes.",
          "Ela desce o número em <code>.lpf(3000)</code> para 800 só nessa linha e aperta Ctrl+Enter. Quem se apresenta chama isso de <b>ler a tela</b>."
        ],
        "takeaway": "Os destaques mostram quando, um pianoroll mostra quais notas, um scope mostra o som, as cores mostram de quem.",
        "subs": {
          "bass": "brilhante demais",
          "out": "resolvido"
        },
        "metrics": [
          {
            "label": "O áspero",
            "value": "o baixo"
          },
          {
            "label": "Conserto",
            "value": "1 edição"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara quer ver as notas só do pattern de baixo, desenhadas logo abaixo desse pattern no código. O que ela soma a ele?",
        "options": [
          "._pianoroll()",
          ".pianoroll()",
          "._scope()",
          ".color(\"cyan\")"
        ],
        "why": "Um pianoroll desenha notas. A variante com sublinhado desenha dentro do código, abaixo do pattern em que está presa. Sem o sublinhado, o desenho vai para o fundo da página."
      },
      {
        "q": "Um clap na mixagem está alto demais e quatro patterns estão tocando. Qual é o jeito mais rápido de achar de qual linha ele vem sem mudar a música?",
        "options": [
          "Observar qual parte do código acende toda vez que o clap soa",
          "Apertar Ctrl+. e tocar os patterns um por um",
          "Somar ._scope() a todos os patterns e comparar os formatos",
          "Apagar linhas até o clap sumir"
        ],
        "why": "O editor destaca o pedaço de mini-notação que está soando agora. Ele está sempre ligado, não pede código extra e não interrompe a música."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Um set ao vivo são jogadas pequenas, uma de cada vez",
    "summary": "Mara toca o set de 20 minutos com três linhas de código e um punhado de edições minúsculas: trazer uma parte, abrir um filtro, silenciar uma parte e parar. Uma mudança por Ctrl+Enter deixa todo erro fácil de desfazer.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "uma edição"
      },
      "editor": {
        "label": "Editor de código",
        "sub": "3 linhas de código",
        "tag": "REPL"
      },
      "drums": {
        "label": "Bateria",
        "sub": "_$: silenciada"
      },
      "bass": {
        "label": "Baixo",
        "sub": "_$: silenciado"
      },
      "mel": {
        "label": "Melodia",
        "sub": "$: piano, dó menor"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "a sala",
        "tag": "áudio"
      },
      "undo": {
        "label": "Soou errado?",
        "sub": "Ctrl+Z, depois Ctrl+Enter: a última versão está de volta"
      },
      "recap": {
        "label": "Agora você sabe",
        "sub": "escrever patterns · escolher sons e notas · moldá-los com efeitos · transformá-los · mudar tudo ao vivo"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "O set inteiro cabe em uma tela",
        "text": [
          "Os 20 minutos de hoje à noite são três linhas: bateria, baixo e melodia, tudo em dó menor. Mara não escreve música nova no palco. Ela conduz o que já está ali.",
          "Ela começa com bateria e baixo silenciados por <code>_$:</code> e só a melodia de piano tocando. O plano dela é uma lista de edições pequenas, cada uma uma <b>jogada</b>."
        ],
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "0:00"
          },
          {
            "label": "Partes tocando",
            "value": "1 de 3"
          }
        ],
        "flows": [
          null,
          "melodia"
        ]
      },
      {
        "title": "Jogada 1: traga a bateria",
        "text": [
          "No minuto 2 ela apaga um caractere, o sublinhado na frente da linha de bateria, e aperta Ctrl+Enter.",
          "Em cerca de 0,15 s o bumbo, o clap e o hi-hat entram, no tempo da melodia. Transformar <code>_$:</code> em <code>$:</code> é <b>tirar do mudo</b>: a menor jogada que existe."
        ],
        "subs": {
          "drums": "$: kit TR-909"
        },
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "2:00"
          },
          {
            "label": "Partes tocando",
            "value": "2 de 3"
          }
        ],
        "flows": [
          "apaga _",
          null,
          "bateria"
        ]
      },
      {
        "title": "Jogada 2: some o baixo",
        "text": [
          "No minuto 5 ela faz o mesmo na segunda linha. O baixo sawtooth entra sob um filtro low-pass em 800 Hz, então soa escuro e redondo.",
          "As três partes agora tocam. Uma parte em cima da outra é uma <b>camada</b>, e é somando uma por uma que um set cresce."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 800"
        },
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "5:00"
          },
          {
            "label": "Partes tocando",
            "value": "3 de 3"
          }
        ],
        "flows": [
          "apaga _",
          null,
          "baixo"
        ]
      },
      {
        "title": "Jogada 3: abra o filtro",
        "text": [
          "No minuto 9 a sala precisa de mais energia. Ela muda um número: <code>.lpf(800)</code> vira <code>.lpf(2000)</code>.",
          "Nenhuma parte nova, nenhuma nota nova. O baixo só fica mais brilhante, e todo mundo sente a subida. Mudar um valor de um pattern que está rodando é um <b>retoque</b>."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 2000"
        },
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "9:00"
          },
          {
            "label": "Filtro do baixo",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "800 → 2000",
          null,
          "mais brilho"
        ]
      },
      {
        "title": "Jogada 4: silencie uma parte",
        "text": [
          "No minuto 13 ela digita o sublinhado de volta na frente da bateria. A batida sai, e baixo e melodia flutuam sozinhos.",
          "Esse trecho calmo é um <b>breakdown</b>. Tirar uma parte é uma jogada tão forte quanto somar uma, e a linha fica no editor, pronta para voltar."
        ],
        "subs": {
          "drums": "_$: silenciada"
        },
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "13:00"
          },
          {
            "label": "Partes tocando",
            "value": "2 de 3"
          }
        ],
        "flows": [
          "digita _",
          null,
          null,
          null
        ]
      },
      {
        "title": "Jogada 5: uma mudança por Ctrl+Enter",
        "text": [
          "No minuto 16 ela testa <code>C4:major</code> na melodia. Dá choque na hora: a melodia agora tem um e, e a linha de baixo tem um eb.",
          "Como foi a única mudança dela, o conserto é óbvio: Ctrl+Z, Ctrl+Enter, e a versão antiga está de volta. Esse hábito é a <b>rede de segurança</b> dela."
        ],
        "takeaway": "Uma mudança, Ctrl+Enter, ouça. Assim um erro fica sempre a um Ctrl+Z de distância.",
        "subs": {
          "mel": "C4:major? desfaz"
        },
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "16:00"
          },
          {
            "label": "Mudanças a desfazer",
            "value": "1"
          }
        ],
        "flows": [
          "Ctrl+Z",
          "Ctrl+Enter"
        ]
      },
      {
        "title": "Ctrl+. e esse é o set",
        "text": [
          "No minuto 20 ela aperta Ctrl+. e a sala fica em silêncio. Três linhas, cinco jogadas, vinte minutos.",
          "Você conhece tudo o que ela usou: patterns e ciclos, samples, notas, synths, efeitos, funções de pattern e um scheduler que deixa você mudar tudo ao vivo. Isso é <b>live coding</b>. Abra o strudel.cc e toque."
        ],
        "takeaway": "Um set ao vivo é um texto curto e algumas jogadas pequenas e reversíveis.",
        "subs": {
          "mel": "$: piano, dó menor",
          "out": "silêncio"
        },
        "metrics": [
          {
            "label": "Tempo do set",
            "value": "20:00"
          },
          {
            "label": "Linhas de código",
            "value": "3"
          },
          {
            "label": "Jogadas",
            "value": "5"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara muda o pattern de bateria, as notas do baixo e a escala da melodia, e depois aperta Ctrl+Enter uma vez. Soa errado. Qual é o problema dela?",
        "options": [
          "Ela não sabe qual das três mudanças causou isso",
          "O Strudel só aplica a primeira mudança de cada Ctrl+Enter",
          "Três mudanças de uma vez fazem o scheduler perder o tempo",
          "Ctrl+Z não funciona mais depois de Ctrl+Enter"
        ],
        "why": "As três mudanças entram juntas, então qualquer uma pode ser a causa. Com uma mudança por Ctrl+Enter, a última edição é sempre a suspeita e um desfazer resolve."
      },
      {
        "q": "Ela quer o baixo em silêncio pelos próximos 8 segundos e depois de volta exatamente como estava. Qual é a menor jogada?",
        "options": [
          "Digitar _ na frente do $: dele e apertar Ctrl+Enter, depois apagar o _",
          "Apagar a linha do baixo e digitar de novo depois",
          "Apertar Ctrl+. e depois Ctrl+Enter",
          "Trocar as notas dele por pausas, uma por uma"
        ],
        "why": "_$: silencia um pattern e deixa o código no lugar. Tirar o sublinhado o traz de volta sem mudança. Ctrl+. pararia todas as partes."
      }
    ]
  }
});
