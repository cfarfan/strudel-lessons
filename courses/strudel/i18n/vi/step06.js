// Tiếng Việt: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Đếm bậc trong âm giai thì không nốt nào sai",
    "summary": "Mara đoán số nốt cho giai điệu và một nốt chọi với bass. Đếm vị trí trong một âm giai thì mọi con số cô gõ đều hợp giọng.",
    "nodes": {
      "nums": {
        "label": "Giai điệu",
        "sub": "note(\"60 62 64 67\")",
        "tag": "pattern"
      },
      "scale": {
        "label": ".scale(tên)",
        "sub": "tên: \"C4:minor\"",
        "tag": "hàm"
      },
      "out": {
        "label": "Loa",
        "sub": "trên nền bass",
        "tag": "âm thanh"
      },
      "k0": {
        "label": "0",
        "sub": "c4"
      },
      "k1": {
        "label": "1",
        "sub": "d4"
      },
      "k2": {
        "label": "2",
        "sub": "eb4"
      },
      "k3": {
        "label": "3",
        "sub": "f4"
      },
      "k4": {
        "label": "4",
        "sub": "g4"
      },
      "k5": {
        "label": "5",
        "sub": "ab4"
      },
      "k6": {
        "label": "6",
        "sub": "bb4"
      },
      "k7": {
        "label": "7",
        "sub": "c5"
      }
    },
    "edges": {},
    "groups": {
      "row": "âm giai, từng vị trí một"
    },
    "steps": [
      {
        "title": "Cái bẫy: đoán số nốt",
        "text": [
          "Mara muốn một giai điệu trên nền bass. Cô đoán các con số: <code>note(\"60 62 64 67\")</code>. Ba nốt thì ổn, nhưng 64 là e4, mà bass của cô chơi e giáng.",
          "Hai nốt đó cọ vào nhau. Bản nhạc của cô ở <b>giọng</b> C thứ (C minor), và e không phải nốt của giọng này."
        ],
        "metrics": [
          {
            "label": "Nốt hợp giọng",
            "value": "3 trong 4"
          }
        ],
        "flows": [
          "60 62",
          "64 = e4"
        ],
        "callout": "e4 chọi với eb của bass"
      },
      {
        "title": "Âm giai là danh sách các nốt hợp nhau",
        "text": [
          "Một <b>âm giai</b> là một danh sách ngắn các nốt nghe hay khi đi cùng nhau. C thứ có 7 nốt: c, d, e giáng, f, g, a giáng, b giáng. Sau đó lại là c, cao hơn một quãng tám.",
          "Trong Strudel bạn gọi tên nó: <code>.scale(\"C4:minor\")</code>. Số 4 là quãng tám nơi danh sách bắt đầu."
        ],
        "metrics": [
          {
            "label": "Số nốt của C thứ",
            "value": "7"
          }
        ]
      },
      {
        "title": "n đếm vị trí, bắt đầu từ 0",
        "text": [
          "Giờ Mara viết vị trí thay cho phím piano: <code>n(\"0 2 4 7\")</code>. Mỗi con số là một <b>vị trí trong âm giai</b>, đếm từ 0.",
          "Vị trí 0 là c4, 2 là eb4, 4 là g4, và 7 là c5. Bốn nốt, mỗi nốt 0,5 s, tất cả đều hợp giọng."
        ],
        "takeaway": "n chọn một vị trí, scale biến nó thành một nốt của giọng.",
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 eb4 g4 c5"
        },
        "metrics": [
          {
            "label": "Vị trí",
            "value": "0 2 4 7"
          },
          {
            "label": "Nốt",
            "value": "c eb g c"
          },
          {
            "label": "Nốt hợp giọng",
            "value": "4 trong 4"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      },
      {
        "title": "Đổi một con số: vẫn hợp",
        "text": [
          "Cô đổi số 4 thành 5: <code>n(\"0 2 5 7\")</code>. Nốt thứ ba chuyển từ g4 sang ab4, nốt kế tiếp trong danh sách.",
          "Cô gõ số nào thì nó cũng rơi vào một nốt của âm giai, nên <b>không có con số sai</b>. Cô có thể ứng tấu trước khán giả mà không sợ."
        ],
        "subs": {
          "nums": "n(\"0 2 5 7\")",
          "out": "c4 eb4 ab4 c5"
        },
        "metrics": [
          {
            "label": "Vị trí",
            "value": "0 2 5 7"
          },
          {
            "label": "Nốt",
            "value": "c eb ab c"
          },
          {
            "label": "Nốt hợp giọng",
            "value": "4 trong 4"
          }
        ],
        "flows": [
          "0 2 5 7"
        ]
      },
      {
        "title": "Đổi âm giai: mọi nốt đi theo",
        "text": [
          "Quay lại <code>\"0 2 4 7\"</code>. Giờ cô chỉ đổi cái tên, thành <code>.scale(\"C4:major\")</code>. Ba nốt trong danh sách thay đổi: e, a và b mất dấu giáng.",
          "Cũng những con số đó giờ cho c, e, g, c. Sự hoán đổi đó là khác biệt giữa <b>thứ</b> (minor, tối hơn) và trưởng (major, sáng hơn)."
        ],
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 e4 g4 c5",
          "scale": "tên: \"C4:major\"",
          "k2": "e4",
          "k5": "a4",
          "k6": "b4"
        },
        "metrics": [
          {
            "label": "Vị trí",
            "value": "0 2 4 7"
          },
          {
            "label": "Ở C trưởng",
            "value": "c e g c"
          }
        ],
        "flows": [
          "c e g c"
        ]
      },
      {
        "title": "Giai điệu của Mara, hợp giọng",
        "text": [
          "Bass của cô ở giọng C thứ, nên Mara quay về <code>\"C4:minor\"</code> và thêm <code>.s(\"piano\")</code> để chơi giai điệu bằng một <b>sample</b> piano.",
          "Từ giờ cô viết giai điệu bằng những con số nhỏ và để âm giai chọn phím piano."
        ],
        "takeaway": "Viết vị trí, gọi tên âm giai một lần, và mọi nốt đều hợp giọng.",
        "subs": {
          "out": "piano: c eb g c",
          "scale": "tên: \"C4:minor\"",
          "k2": "eb4",
          "k5": "ab4",
          "k6": "bb4"
        },
        "metrics": [
          {
            "label": "Nốt",
            "value": "c eb g c"
          },
          {
            "label": "Mỗi nốt",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      }
    ],
    "quiz": [
      {
        "q": "n(\"0 1 2\").scale(\"C4:minor\") phát gì?",
        "options": [
          "c4, d4, eb4",
          "c4, c#4, d4",
          "c4, d4, e4",
          "c4, eb4, g4"
        ],
        "why": "Các con số là vị trí trong âm giai, đếm từ 0. C thứ bắt đầu bằng c, d, e giáng, nên các vị trí 0, 1, 2 là ba nốt đó."
      },
      {
        "q": "Ngày mai Mara chơi cùng một người bạn có bản nhạc ở giọng A thứ. Giai điệu của cô là n(\"0 2 4 7\").scale(\"C4:minor\"). Thay đổi nhỏ nhất nào làm nó hợp?",
        "options": [
          "Đổi tên âm giai thành \"A4:minor\" và giữ các con số",
          "Tính ra bốn con số mới và giữ \"C4:minor\"",
          "Thay n(...) bằng note(...) và giữ mọi thứ khác"
        ],
        "why": "Các con số chỉ nói phát vị trí nào. Âm giai quyết định các vị trí đó là nốt gì, nên đổi tên nó là dời mọi nốt cùng lúc."
      }
    ]
  },
  "chords-by-name": {
    "title": "Gọi tên hợp âm, Strudel tìm nốt",
    "summary": "Mara muốn hợp âm piano dưới giai điệu. Gõ tay từng nốt cũng được, nhưng hai tên hợp âm và một hàm cho cô đúng thứ đó, lại chuyển hợp âm mượt mà.",
    "nodes": {
      "hand": {
        "label": "Gõ tay",
        "sub": "note(\"[c3,eb3,g3]\")",
        "tag": "pattern"
      },
      "names": {
        "label": "Tên hợp âm",
        "sub": "chord(\"<Cm7 Fm7>\")",
        "tag": "pattern"
      },
      "voi": {
        "label": ".voicing()",
        "sub": "tên thành nốt",
        "tag": "hàm"
      },
      "out": {
        "label": "Loa",
        "sub": "3 nốt cùng lúc",
        "tag": "âm thanh"
      },
      "h3": {
        "label": "g3"
      },
      "h2": {
        "label": "eb3"
      },
      "h1": {
        "label": "c3"
      },
      "a4": {
        "label": "bb"
      },
      "a3": {
        "label": "g"
      },
      "a2": {
        "label": "eb"
      },
      "a1": {
        "label": "c"
      },
      "b4": {
        "label": "eb"
      },
      "b3": {
        "label": "c"
      },
      "b2": {
        "label": "ab"
      },
      "b1": {
        "label": "f"
      },
      "share": {
        "label": "Nốt chung",
        "sub": "c và eb có trong cả hai hợp âm"
      }
    },
    "edges": {},
    "groups": {
      "g1": "chu kỳ 1 · Cm7",
      "g2": "chu kỳ 2 · Fm7"
    },
    "steps": [
      {
        "title": "Hợp âm là nhiều nốt cùng lúc",
        "text": [
          "Mara muốn có hòa âm dưới giai điệu. Một <b>hợp âm</b> là nhiều nốt được chơi cùng một lúc.",
          "Cô đã biết công cụ rồi: dấu phẩy phát mọi thứ song song. <code>note(\"[c3,eb3,g3]\")</code> xếp chồng ba nốt, và cả ba vang cùng nhau suốt chu kỳ 2 s."
        ],
        "metrics": [
          {
            "label": "Số nốt cùng lúc",
            "value": "3"
          },
          {
            "label": "Chúng dài",
            "value": "2 s"
          }
        ],
        "flows": [
          "c3",
          "eb3"
        ]
      },
      {
        "title": "Hợp âm có tên",
        "text": [
          "Gõ từng nốt thì chậm. Nhạc công dùng <b>tên hợp âm</b>: một chữ cái nốt gốc cộng với một loại. Cm7 nghĩa là c, e giáng, g, b giáng. Fm7 nghĩa là f, a giáng, c, e giáng.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> gọi tên một hợp âm mỗi chu kỳ: 2 s Cm7, rồi 2 s Fm7."
        ],
        "metrics": [
          {
            "label": "Cm7",
            "value": "c eb g bb"
          },
          {
            "label": "Fm7",
            "value": "f ab c eb"
          },
          {
            "label": "Vòng lặp",
            "value": "2 hợp âm = 4 s"
          }
        ]
      },
      {
        "title": ".voicing() biến tên thành nốt",
        "text": [
          "Cái tên chưa phải là âm thanh. <code>.voicing()</code> tra từng cái tên và đưa cho loa những nốt thật: các chữ cái của Cm7 trải trên bàn phím, rồi các chữ cái của Fm7.",
          "Mara chỉ gõ hai cái tên ngắn. <b>Hàm voicing</b> đã chọn mọi nốt giúp cô."
        ],
        "takeaway": "chord() gọi tên hợp âm. voicing() chọn các nốt.",
        "subs": {
          "out": "cả hợp âm cùng lúc"
        },
        "metrics": [
          {
            "label": "Đã gõ",
            "value": "2 cái tên"
          },
          {
            "label": "Được phát",
            "value": "2 hợp âm đầy đủ"
          }
        ],
        "flows": [
          "Cm7",
          "c eb g bb"
        ]
      },
      {
        "title": "Nó giữ các nốt gần nhau",
        "text": [
          "Cùng một hợp âm có thể sắp xếp theo nhiều cách, từ thấp lên cao. Một cách sắp xếp gọi là một <b>voicing</b>.",
          "Với mỗi hợp âm, <code>.voicing()</code> chọn một cách sắp xếp nằm trong cùng một vùng bàn phím, như một nghệ sĩ piano hầu như không dời tay. Ở đây việc đó dễ: cả hai hợp âm đều có c và e giáng."
        ],
        "metrics": [
          {
            "label": "Nốt chung",
            "value": "c, eb"
          },
          {
            "label": "Bước nhảy",
            "value": "nhỏ"
          }
        ],
        "flows": [
          "Fm7",
          "nốt gần nhau"
        ]
      },
      {
        "title": "Hợp âm của Mara",
        "text": [
          "Cô thêm <code>.s(\"piano\")</code> và hợp âm nhập vào bản nhạc: Cm7 một chu kỳ, Fm7 chu kỳ sau, cứ xoay vòng mỗi 4 s.",
          "Để thử một <b>vòng hợp âm</b> khác (một dãy hợp âm), cô chỉ cần sửa các tên giữa cặp ngoặc nhọn."
        ],
        "takeaway": "Viết tên hợp âm. Để voicing() chọn các nốt gần nhau.",
        "subs": {
          "out": "hợp âm piano"
        },
        "metrics": [
          {
            "label": "Mỗi hợp âm",
            "value": "2 s"
          },
          {
            "label": "Vòng lặp",
            "value": "4 s"
          }
        ],
        "flows": [
          "Cm7",
          "Fm7",
          "nốt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "note(\"[c3,e3,g3] [f3,a3,c4]\") phát gì trong một chu kỳ 2 s?",
        "options": [
          "Hai hợp âm ba nốt, mỗi hợp âm 1 s",
          "Sáu nốt nối tiếp nhau, mỗi nốt 0,33 s",
          "Cả sáu nốt cùng lúc trong 2 s",
          "Mỗi chu kỳ một hợp âm, nên vòng lặp dài 4 s"
        ],
        "why": "Dấu phẩy xếp chồng các nốt cùng lúc, và hai nhóm ngoặc là hai ô liền nhau: 2 s / 2 = 1 s mỗi hợp âm."
      },
      {
        "q": "Mara viết chord(\"<Cm7 Fm7 Gm7>\").voicing(). .voicing() làm gì giúp cô?",
        "options": [
          "Biến mỗi cái tên thành các nốt, sắp xếp sao cho các hợp âm nằm gần nhau",
          "Phát các nốt của mỗi hợp âm lần lượt từng nốt",
          "Làm cả ba hợp âm vang trong cùng một chu kỳ"
        ],
        "why": "voicing() tra từng tên hợp âm và chọn một cách sắp xếp các nốt quanh cùng một vùng bàn phím, nên giữa các hợp âm ít phải di chuyển. Cặp ngoặc nhọn vẫn cho mỗi chu kỳ một hợp âm."
      }
    ]
  }
});
