// Português (Brasil): lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Digite, toque, mude, pare",
    "summary": "Mara abre o strudel.cc antes do set ao vivo e aprende o instrumento inteiro em dois atalhos: Ctrl+Enter toca ou atualiza o código, Ctrl+. para.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "toca um set de 20 minutos"
      },
      "editor": {
        "label": "Editor de código",
        "sub": "strudel.cc, em uma aba do navegador",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "bd, depois sd, a cada ciclo"
      },
      "out": {
        "label": "Caixas de som",
        "sub": "o loop, em voz alta",
        "tag": "áudio"
      },
      "keys": {
        "label": "Dois atalhos",
        "sub": "Ctrl+Enter: toca ou atualiza · Ctrl+. : para"
      }
    },
    "edges": {
      "m-e": "digita",
      "e-p": "Ctrl+Enter",
      "p-o": "em loop"
    },
    "steps": [
      {
        "title": "Um instrumento em que você digita",
        "text": [
          "Mara toca um set de 20 minutos hoje à noite, e o instrumento dela é uma aba do navegador: o <b>Strudel</b>, em strudel.cc. Nada para instalar.",
          "Ela digita uma linha: <code>s(\"bd sd\")</code>. <code>bd</code> é um bumbo (bass drum), <code>sd</code> uma caixa (snare drum). Ainda não soa nada."
        ],
        "metrics": [
          {
            "label": "Para instalar",
            "value": "nada"
          },
          {
            "label": "Set",
            "value": "20 min"
          }
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Ctrl+Enter: o texto vira um pattern",
        "text": [
          "Ela aperta Ctrl+Enter. O Strudel lê a linha e monta um <b>pattern</b> a partir dela: um bumbo, depois uma caixa, sem parar.",
          "O texto é só uma receita. O pattern é o que toca."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "O pattern se repete sozinho",
        "text": [
          "As caixas de som tocam bumbo, caixa, bumbo, caixa. Uma passada pelo pattern é um <b>ciclo</b>, e ele dura 2 segundos.",
          "As mãos de Mara ficam livres: o loop continua até ela mudar ou parar."
        ],
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Sons por ciclo",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Mude o texto enquanto toca",
        "text": [
          "Ela edita a linha para <code>s(\"bd sd cp hh\")</code>, somando um clap e um hi-hat, e aperta Ctrl+Enter de novo.",
          "A música não para para recomeçar. O novo pattern assume quase na hora, no mesmo tempo do antigo. Isso é <b>live coding</b>."
        ],
        "takeaway": "Edite, Ctrl+Enter, ouça. O loop nunca precisa parar.",
        "subs": {
          "pattern": "bd, sd, cp, hh, a cada ciclo"
        },
        "metrics": [
          {
            "label": "Um ciclo",
            "value": "2 s"
          },
          {
            "label": "Sons por ciclo",
            "value": "4"
          }
        ],
        "flows": [
          "linha nova",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. é o botão de desligar",
        "text": [
          "Para parar tudo, ela aperta <b>Ctrl+.</b> (Ctrl e a tecla de ponto). Silêncio, na hora.",
          "O instrumento inteiro é isso: digite, Ctrl+Enter para ouvir, Ctrl+. para parar. Todo o resto deste curso é sobre o que digitar."
        ],
        "takeaway": "Ctrl+Enter toca ou atualiza. Ctrl+. para.",
        "subs": {
          "out": "silêncio"
        }
      }
    ],
    "quiz": [
      {
        "q": "O loop de Mara está tocando. Ela troca \"bd sd\" por \"bd sd hh\" no editor e espera. O que ela ouve?",
        "options": [
          "O loop antigo, sem mudança, até ela apertar Ctrl+Enter",
          "O loop novo, porque o Strudel lê o texto enquanto ela digita",
          "Silêncio, porque editar para o som",
          "O loop antigo e o novo, um por cima do outro"
        ],
        "why": "O texto é só uma receita. O Strudel monta um novo pattern a partir dele quando você aperta Ctrl+Enter, e não antes."
      },
      {
        "q": "No meio do set, um pattern soa errado e Mara quer silêncio agora mesmo. O que ela aperta?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. para todo o som. Ctrl+Enter tocaria o código de novo."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Do que uma linha é feita",
    "summary": "Mara desmonta a linha de bateria: um nome de função, um ritmo entre aspas e um método encadeado que soma um ajuste a cada som.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "um nome de função",
        "tag": "função"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "texto entre aspas duplas",
        "tag": "pattern"
      },
      "quotes": {
        "label": "Dois tipos de aspas",
        "sub": "\"duplas\": um pattern · 'simples': texto puro"
      },
      "c1": {
        "label": "bd",
        "sub": "s: bd"
      },
      "c2": {
        "label": "hh",
        "sub": "s: hh"
      },
      "c3": {
        "label": "sd",
        "sub": "s: sd"
      },
      "c4": {
        "label": "hh",
        "sub": "s: hh"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "um método encadeado",
        "tag": "função"
      }
    },
    "edges": {
      "f-s": "lê"
    },
    "steps": [
      {
        "title": "Uma linha, três partes",
        "text": [
          "A linha de bateria de Mara é <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Parece uma palavra comprida, mas tem três partes.",
          "Um nome, um texto entre aspas e um segundo nome que começa com um ponto. Quase toda linha de <b>código Strudel</b> tem esse formato."
        ],
        "metrics": [
          {
            "label": "Partes",
            "value": "3"
          }
        ]
      },
      {
        "title": "s é uma função",
        "text": [
          "<code>s</code> é a abreviação de sound (som). É uma <b>função</b>: uma ferramenta com nome que pega o que está entre os parênteses e faz um trabalho com isso.",
          "O trabalho de <code>s</code> é escolher quais sons tocam."
        ],
        "flows": [
          "quais sons?"
        ]
      },
      {
        "title": "As aspas guardam uma mini linguagem de ritmo",
        "text": [
          "O texto entre aspas duplas é <b>mini-notação</b>, uma pequena linguagem para ritmo. Quatro nomes separados por espaços viram quatro sons, um depois do outro.",
          "Eles dividem um ciclo de 2 segundos, então cada som fica com 0,5 s. Cada um carrega um único ajuste: o nome."
        ],
        "metrics": [
          {
            "label": "Sons",
            "value": "4"
          },
          {
            "label": "Cada um",
            "value": "0,5 s"
          },
          {
            "label": "Ajustes por som",
            "value": "1"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          "hh"
        ]
      },
      {
        "title": "Um ponto soma mais um ajuste",
        "text": [
          "O ponto cola uma segunda função na primeira. Isso é <b>encadear</b>. <code>.bank(\"RolandTR909\")</code> soma um ajuste, a bateria eletrônica, a cada som do pattern.",
          "O ritmo continua igual: ainda quatro sons, 0,5 s cada. Agora cada som carrega dois ajustes."
        ],
        "takeaway": "A primeira função define o ritmo. Cada .method() depois dela soma um ajuste a cada som.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          {
            "label": "Sons",
            "value": "4"
          },
          {
            "label": "Cada um",
            "value": "0,5 s"
          },
          {
            "label": "Ajustes por som",
            "value": "2"
          }
        ],
        "flows": [
          "bank",
          null,
          null,
          null
        ]
      },
      {
        "title": "Aspas duplas ou aspas simples",
        "text": [
          "Um detalhe derruba iniciantes. Texto entre aspas duplas é lido como pattern. Texto entre aspas simples é uma <b>string pura</b>: o Strudel pega do jeito que está, sem procurar um ritmo ali dentro.",
          "Então <code>s('bd hh sd hh')</code> pede um único som com um nome comprido e estranho, e não toca nada."
        ],
        "takeaway": "Função, pattern entre aspas duplas, depois métodos encadeados. Leia qualquer linha de Strudel nessa ordem."
      }
    ],
    "quiz": [
      {
        "q": "Mara escreve s(\"bd sd\").gain(0.5). Quantos sons tocam em um ciclo, e o que .gain(0.5) faz?",
        "options": [
          "2 sons, e cada um deles recebe o ajuste gain 0.5",
          "3 sons: bd, sd e um terceiro criado por gain",
          "2 sons, mas só o último, sd, recebe gain 0.5",
          "1 som, porque gain substitui o que s criou"
        ],
        "why": "A primeira função e o pattern dela decidem quantos sons existem. Um método encadeado soma um ajuste a cada um deles."
      },
      {
        "q": "Um amigo digita s('bd hh') com aspas simples e não ouve nada. Por quê?",
        "options": [
          "Aspas simples criam texto puro, então o Strudel procura um som chamado \"bd hh\" e não o divide em dois",
          "Aspas simples silenciam um pattern até você apertar Ctrl+Enter duas vezes",
          "Um pattern precisa de pelo menos quatro sons para tocar",
          "A função s só funciona junto com .bank()"
        ],
        "why": "Só o texto entre aspas duplas é lido como mini-notação. O texto entre aspas simples passa adiante sem mudança."
      }
    ]
  }
});
