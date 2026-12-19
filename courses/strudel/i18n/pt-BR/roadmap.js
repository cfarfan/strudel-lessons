// Português (Brasil): roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Conheça o REPL",
      "phase": "Primeiros sons",
      "intro": [
        "O Strudel é um instrumento musical que você toca digitando. Ele roda em uma aba do navegador, em strudel.cc: escreva uma linha, aperte Ctrl+Enter e ouça o loop; mude a linha, aperte de novo, e a música muda sem parar.",
        "• Ctrl+Enter toca ou atualiza. Ctrl+. para.",
        "• O exemplo do curso: Mara monta uma faixa, linha por linha, para um set ao vivo de 20 minutos."
      ]
    },
    "step-1": {
      "title": "Ciclos: o relógio",
      "phase": "Primeiros sons",
      "intro": [
        "O Strudel não conta batidas, conta ciclos. Tudo o que está entre as aspas é espremido em um ciclo, então mais sons quer dizer sons mais rápidos, nunca um loop mais longo.",
        "• Por padrão, um ciclo dura 2 segundos: um compasso 4/4 a 120 BPM.",
        "• `setcpm` define o andamento em ciclos por minuto."
      ]
    },
    "step-2": {
      "title": "Colchetes: tempo dentro do tempo",
      "phase": "Primeiros sons",
      "intro": [
        "Três tipos de colchetes e dois operadores moldam o tempo dentro de um ciclo: os colchetes dividem uma mesma vaga, `*` e `/` aceleram e desaceleram, e os colchetes angulares se revezam, um item por ciclo."
      ]
    },
    "step-3": {
      "title": "Camadas e ritmos",
      "phase": "Primeiros sons",
      "intro": [
        "Uma batida são várias fileiras tocando ao mesmo tempo. Uma vírgula empilha fileiras dentro de uma string, `$:` começa um pattern separado que você pode silenciar sozinho, e os parênteses espalham toques por igual com o algoritmo euclidiano.",
        "• `bd(3,8)` quer dizer 3 toques espalhados em 8 passos."
      ]
    },
    "step-4": {
      "title": "Samples",
      "phase": "Primeiros sons",
      "intro": [
        "Um sample é um arquivo de áudio curto. Um nome de som aponta para uma pasta deles: escolha um pelo número, troque a bateria eletrônica inteira com `bank`, carregue os seus de uma URL e corte uma gravação longa em pedaços tocáveis."
      ]
    },
    "step-5": {
      "title": "Notas",
      "phase": "Melodia",
      "intro": [
        "Sons com altura recebem um `note`: uma letra com uma oitava, ou um número em que 60 é o dó central e cada passo é uma tecla do piano. `@` deixa uma nota mais longa e `!` a repete."
      ]
    },
    "step-6": {
      "title": "Escalas e acordes",
      "phase": "Melodia",
      "intro": [
        "Uma escala é um conjunto de notas que soam bem juntas. Escreva melodias como posições na escala e nenhum número pode dar errado; diga o nome de um acorde e deixe o Strudel escolher quais notas tocar."
      ]
    },
    "step-7": {
      "title": "Synths",
      "phase": "Melodia",
      "intro": [
        "Um synth cria som a partir de uma onda que se repete, em vez de uma gravação. O formato da onda define o quanto ela é brilhante, e um envelope molda o volume de cada nota do começo ao fim."
      ]
    },
    "step-8": {
      "title": "Efeitos",
      "phase": "Molde o som",
      "intro": [
        "Efeitos mudam um som depois que ele é criado: um filtro tira os agudos, o delay o repete, o reverb o coloca em uma sala. A ordem deles é fixada pelo Strudel, não pela ordem em que você escreve.",
        "• Delay e reverb são compartilhados por todos os patterns do mesmo orbit."
      ]
    },
    "step-9": {
      "title": "Sinais",
      "phase": "Molde o som",
      "intro": [
        "Um sinal é um valor que se move suavemente com o tempo, como uma mão girando um botão devagar. Use um em qualquer lugar onde vai um número: um sine no volume, uma rampa no filtro."
      ]
    },
    "step-10": {
      "title": "Truques de tempo",
      "phase": "Transforme patterns",
      "intro": [
        "Funções de pattern recebem um pattern e devolvem um pattern alterado: mais rápido, de trás para frente ou com uma cópia deslocada por cima. Uma linha curta transforma um loop simples em algo que não para de se mexer."
      ]
    },
    "step-11": {
      "title": "Acaso e condições",
      "phase": "Transforme patterns",
      "intro": [
        "Um loop que nunca muda cansa em um minuto. Tire toques ao acaso, mude a cada quatro ciclos, ou mantenha as notas e imponha um ritmo novo a elas.",
        "• A aleatoriedade no Strudel depende só do tempo, então o mesmo ciclo sempre soa igual."
      ]
    },
    "step-12": {
      "title": "Por baixo do capô",
      "phase": "Toque ao vivo",
      "intro": [
        "Um pattern não é uma lista de notas. É uma função: pergunte a ele sobre um trecho de tempo e ele responde com os eventos que estão ali. Essa única ideia explica por que você pode mudar o código enquanto a música toca."
      ]
    },
    "step-13": {
      "title": "Tocando ao vivo",
      "phase": "Toque ao vivo",
      "intro": [
        "Um set ao vivo são alguns patterns que você traz, muda e tira enquanto as pessoas ouvem. Veja o que está tocando, faça mudanças pequenas e saiba sempre como voltar ao silêncio."
      ]
    }
  }
});
