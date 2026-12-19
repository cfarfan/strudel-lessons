// Tiếng Việt: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "Hình dạng sóng là màu của âm thanh",
    "summary": "Bass của Mara phát mà không cần sample nào. Một synth vẽ sóng ngay tại chỗ, và chọn giữa bốn dạng sóng đưa bass từ mềm đến sáng.",
    "nodes": {
      "pat": {
        "label": "Câu bass",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "pattern"
      },
      "osc": {
        "label": "Bộ dao động",
        "sub": "sóng triangle",
        "tag": "synth"
      },
      "out": {
        "label": "Loa",
        "sub": "một tiếng bass mềm",
        "tag": "âm thanh"
      },
      "sine": {
        "label": "sine",
        "sub": "thuần khiết"
      },
      "tri": {
        "label": "triangle",
        "sub": "mềm · mặc định"
      },
      "sq": {
        "label": "square",
        "sub": "rỗng"
      },
      "saw": {
        "label": "sawtooth",
        "sub": "sáng nhất"
      }
    },
    "edges": {},
    "groups": {
      "shapes": "các dạng sóng"
    },
    "steps": [
      {
        "title": "Nốt không có tên âm thanh vẫn phát",
        "text": [
          "Câu bass của Mara là <code>note(\"c2 c3 eb2 g2\")</code>. Cô chưa hề gọi tên âm thanh nào, vậy mà nó vẫn phát, với một âm sắc mềm.",
          "Khi một nốt không có âm thanh, Strudel dùng một <b>synth</b>: một âm thanh được tính toán tại chỗ thay vì đọc từ một bản thu."
        ],
        "metrics": [
          {
            "label": "Âm thanh đã gọi tên",
            "value": "không có"
          },
          {
            "label": "Nốt",
            "value": "4 × 0,5 s"
          }
        ],
        "flows": [
          "c2",
          "âm sắc mềm"
        ]
      },
      {
        "title": "Bộ dao động lặp lại một sóng nhỏ",
        "text": [
          "Trái tim của synth là một <b>bộ dao động</b> (oscillator). Nó vẽ đi vẽ lại một sóng nhỏ, và nốt nhạc cho biết nhanh cỡ nào: với c2 là khoảng 65 lần mỗi giây (65 Hz).",
          "Không có file âm thanh, nên không có gì để tải và không có gì phải chờ."
        ],
        "subs": {
          "osc": "65 sóng mỗi giây"
        },
        "metrics": [
          {
            "label": "c2",
            "value": "65 Hz"
          },
          {
            "label": "File cần tải",
            "value": "0"
          }
        ],
        "flows": [
          "sóng"
        ]
      },
      {
        "title": "Dạng tròn nghe êm dịu",
        "text": [
          "Hình dạng của sóng đó là màu của âm thanh. Sóng <b>sine</b> tròn hoàn hảo: một âm thuần khiết, như tiếng huýt sáo.",
          "Sóng triangle có góc cạnh, thêm một chút sắc. Nó vẫn mềm, và nó là mặc định: thứ sóng Mara vẫn nghe từ đầu đến giờ."
        ],
        "subs": {
          "osc": "sóng triangle"
        },
        "metrics": [
          {
            "label": "sine",
            "value": "thuần khiết"
          },
          {
            "label": "triangle",
            "value": "mềm"
          }
        ],
        "flows": [
          "mặc định"
        ]
      },
      {
        "title": "Dạng sắc nhọn nghe sáng",
        "text": [
          "Những bước nhảy gắt trong sóng thêm vào các <b>bội âm</b>: những âm cao hơn, nhỏ hơn, xếp chồng lên trên nốt. Càng nhiều bội âm, âm thanh càng sáng.",
          "Sóng square nghe rỗng, như trò chơi điện tử đời cũ. Sóng sawtooth có nhiều bội âm nhất: nó sáng nhất và rè nhất trong bốn dạng."
        ],
        "takeaway": "Từ êm đến sáng: sine, triangle, square, sawtooth.",
        "metrics": [
          {
            "label": "square",
            "value": "rỗng"
          },
          {
            "label": "sawtooth",
            "value": "sáng nhất"
          }
        ],
        "flows": [
          "rỗng",
          "sáng nhất"
        ]
      },
      {
        "title": "Nghe thử cả bốn, mỗi chu kỳ một dạng",
        "text": [
          "Dạng sóng được chọn bằng <code>.s()</code>, cũng là hàm gọi tên sample. Mara cho chúng thay phiên nhau: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Ngoặc nhọn cho mỗi chu kỳ một dạng, nên sau 4 chu kỳ (8 s) cô đã nghe cùng câu bass ở cả bốn <b>dạng sóng</b>."
        ],
        "subs": {
          "osc": "dạng mới mỗi 2 s",
          "out": "4 màu trong 8 s"
        },
        "metrics": [
          {
            "label": "Số dạng",
            "value": "4"
          },
          {
            "label": "Mỗi dạng",
            "value": "2 s"
          },
          {
            "label": "Nghe hết trong",
            "value": "8 s"
          }
        ],
        "flows": [
          "chu kỳ 1",
          "chu kỳ 2",
          "chu kỳ 3",
          "chu kỳ 4"
        ]
      },
      {
        "title": "Mara chọn sawtooth",
        "text": [
          "Bass phải xuyên qua được tiếng trống, nên Mara giữ dạng sáng nhất: <code>.s(\"sawtooth\")</code>.",
          "Giờ nó gần như quá rè. Không sao: một sóng sáng cho các hiệu ứng ở bước sau có thứ để gọt. <b>Bass sawtooth</b> ở lại đến hết set của cô."
        ],
        "takeaway": "Synth không cần file. Dạng sóng của nó quyết định nó nghe sáng đến đâu.",
        "subs": {
          "osc": "sóng sawtooth",
          "out": "một tiếng bass sáng"
        },
        "metrics": [
          {
            "label": "Âm thanh bass",
            "value": "sawtooth"
          },
          {
            "label": "File cần tải",
            "value": "0"
          }
        ],
        "flows": [
          "sawtooth",
          "c2",
          "âm sắc sáng"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Câu lead note(\"c4 e4 g4\").s(\"sine\") của một người bạn nghe quá đơn điệu. Cô ấy muốn bản rè nhất, sáng nhất. Cô ấy nên đổi gì?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          "Bỏ hẳn .s(\"sine\")",
          "Viết các nốt cao hơn một quãng tám"
        ],
        "why": "Độ sáng đến từ bội âm, và sawtooth có nhiều nhất. Bỏ .s() thì được triangle mặc định, vốn mềm."
      },
      {
        "q": "Mara gõ note(\"g2 g3\") và không gì khác. Cô nghe thấy gì?",
        "options": [
          "Hai nốt do một synth sóng triangle chơi",
          "Không gì cả, vì chưa gọi tên âm thanh nào",
          "Hai nốt do một sample piano chơi",
          "Hai nốt do sawtooth chơi, âm thanh cô dùng gần nhất"
        ],
        "why": "Nốt không có âm thanh thì dùng synth mặc định, một sóng triangle. Mỗi pattern bắt đầu từ đầu: nó không nhớ .s() trước đó."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Bốn con số nặn độ to của mỗi nốt",
    "summary": "Bass sawtooth của Mara bật tắt như bóng đèn. Một envelope gồm bốn con số, attack, decay, sustain và release, biến cùng một sóng thành pluck hoặc pad.",
    "nodes": {
      "osc": {
        "label": "Sawtooth",
        "sub": "các nốt bass 0,5 s",
        "tag": "synth"
      },
      "env": {
        "label": "Envelope",
        "sub": "độ to theo thời gian",
        "tag": "envelope"
      },
      "out": {
        "label": "Loa",
        "sub": "bật, rồi tắt",
        "tag": "âm thanh"
      },
      "a": {
        "label": "attack",
        "sub": "lên"
      },
      "d": {
        "label": "decay",
        "sub": "xuống"
      },
      "s": {
        "label": "sustain",
        "sub": "giữ"
      },
      "r": {
        "label": "release",
        "sub": "tắt dần"
      }
    },
    "edges": {},
    "groups": {
      "life": "trong lúc nốt kéo dài: 0,5 s"
    },
    "steps": [
      {
        "title": "Mỗi nốt là một khối phẳng",
        "text": [
          "Bass sawtooth của Mara chơi bốn nốt 0,5 s. Mỗi nốt bật lên ở độ to tối đa và, 0,5 s sau, tắt đi. Nghe cứng đơ, như còi báo.",
          "Cô muốn mỗi nốt có một <b>hình dạng</b> riêng: có đầu, có giữa và có cuối."
        ],
        "metrics": [
          {
            "label": "Mỗi nốt",
            "value": "0,5 s"
          },
          {
            "label": "Hình dạng",
            "value": "phẳng"
          }
        ],
        "flows": [
          "bật / tắt"
        ]
      },
      {
        "title": "Envelope vẽ độ to theo thời gian",
        "text": [
          "Một <b>envelope</b> vặn độ to lên xuống trong từng nốt một. Nó có bốn giai đoạn, luôn theo thứ tự này: attack, decay, sustain, release.",
          "Các chữ cái đầu tạo nên tên của nó: ADSR. Mỗi giai đoạn là một con số."
        ],
        "subs": {
          "out": "các nốt có hình dạng"
        },
        "metrics": [
          {
            "label": "Số giai đoạn",
            "value": "4"
          },
          {
            "label": "Tên",
            "value": "ADSR"
          }
        ],
        "flows": [
          "nốt phẳng",
          "nốt có dạng"
        ]
      },
      {
        "title": "Attack đi lên, decay đi xuống",
        "text": [
          "<code>.attack(.1)</code>: nốt mất 0,1 s để lên từ im lặng đến độ to tối đa. <b>Attack</b> dài hơn thì khởi đầu mềm hơn.",
          "<code>.decay(.1)</code>: từ đỉnh đó nó mất 0,1 s để xuống một mức nghỉ. Cả hai con số là thời gian, tính bằng giây."
        ],
        "subs": {
          "a": "0,1 s · lên tối đa",
          "d": "0,1 s · về mức nghỉ"
        },
        "metrics": [
          {
            "label": "attack",
            "value": "0,1 s"
          },
          {
            "label": "decay",
            "value": "0,1 s"
          },
          {
            "label": "Đã dùng",
            "value": "0,2 trong 0,5 s"
          }
        ]
      },
      {
        "title": "Sustain là một mức, không phải thời gian",
        "text": [
          "<code>.sustain(.5)</code> là kẻ khác biệt: nó là <b>mức nghỉ</b>, từ 0 (im lặng) đến 1 (tối đa). Ở đây: một nửa độ to.",
          "Nốt ở mức đó cho đến khi kết thúc. Attack và decay đã dùng 0,2 s trong 0,5 s, nên nó nghỉ ở đó 0,3 s còn lại."
        ],
        "takeaway": "Ba thời gian và một mức: chỉ sustain không tính bằng giây.",
        "subs": {
          "s": "mức 0,5 · giữ trong 0,3 s"
        },
        "metrics": [
          {
            "label": "sustain",
            "value": "mức 0,5"
          },
          {
            "label": "Giữ trong",
            "value": "0,5 − 0,2 = 0,3 s"
          }
        ]
      },
      {
        "title": "Release tắt dần sau khi nốt kết thúc",
        "text": [
          "<code>.release(.2)</code>: khi 0,5 s đã hết, âm thanh cần thêm 0,2 s để tắt dần về im lặng. Cái đuôi đó là <b>release</b>.",
          "Vậy mỗi nốt được nghe trong 0,5 + 0,2 = 0,7 s, và đuôi của nó chồng lên đầu nốt kế tiếp."
        ],
        "subs": {
          "r": "0,2 s · tắt dần"
        },
        "metrics": [
          {
            "label": "release",
            "value": "0,2 s"
          },
          {
            "label": "Nghe được trong",
            "value": "0,5 + 0,2 = 0,7 s"
          }
        ],
        "flows": [
          "đuôi"
        ]
      },
      {
        "title": "Pluck: không attack, không sustain",
        "text": [
          "Bốn con số nằm vừa trong một lời gọi, theo cùng thứ tự: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara thử <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 bắt đầu ngay ở độ to tối đa, và sustain 0 để decay rơi thẳng về im lặng. Mỗi nốt là một tiếng <b>pluck</b> 0,1 s, như dây đàn được gảy."
        ],
        "subs": {
          "a": "0 s · tức thì",
          "d": "0,1 s · về 0",
          "s": "mức 0 · im lặng",
          "r": "không còn gì để tắt dần",
          "out": "các tiếng pluck ngắn"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": "0 : .1 : 0 : .1"
          },
          {
            "label": "Âm thanh dài",
            "value": "0,1 s"
          }
        ],
        "flows": [
          "pluck"
        ]
      },
      {
        "title": "Pad: attack chậm, release dài",
        "text": [
          "Giờ làm ngược lại: <code>.adsr(\".3:.1:.8:1\")</code>. Mỗi nốt phồng lên trong 0,3 s và tắt dần suốt một giây sau khi kết thúc, nên các đuôi nhòe vào nhau. Lớp âm mềm đó là một <b>pad</b>.",
          "Vẫn sawtooth đó, vẫn những nốt đó. Chỉ envelope thay đổi."
        ],
        "takeaway": "Attack, decay, release là thời gian. Sustain là một mức. Cùng nhau chúng nặn hình mọi nốt.",
        "subs": {
          "a": "0,3 s · phồng lên",
          "d": "0,1 s",
          "s": "mức 0,8 · giữ trong 0,1 s",
          "r": "1 s · tắt dần lâu",
          "out": "một lớp âm mềm"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": ".3 : .1 : .8 : 1"
          },
          {
            "label": "Nghe được trong",
            "value": "0,5 + 1 = 1,5 s"
          }
        ],
        "flows": [
          "pad"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một hợp âm dài 4 s và có .adsr(\"1:.2:.6:2\"). Bao lâu sau khi hợp âm bắt đầu thì âm thanh tắt hẳn?",
        "options": [
          "6 s",
          "4 s",
          "3,8 s",
          "7,2 s"
        ],
        "why": "Attack, decay và sustain đều diễn ra trong lúc nốt kéo dài (4 s). Release được cộng thêm sau khi nó kết thúc: 4 + 2 = 6 s."
      },
      {
        "q": "Mara muốn mỗi nốt bass vang lên ngay và tắt nhanh, trước khi ô 0,5 s của nó kết thúc khá lâu. Envelope nào làm được vậy?",
        "options": [
          ".adsr(\"0:.1:0:.1\")",
          ".adsr(\".4:.1:1:.1\")",
          ".adsr(\"0:.1:1:1\")"
        ],
        "why": "Attack 0 cho cú vang tức thì. Sustain 0 nghĩa là decay rơi về im lặng thay vì nghỉ ở một mức, nên nốt kết thúc sau 0,1 s."
      }
    ]
  }
});
