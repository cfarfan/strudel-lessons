// Tiếng Việt: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Chữ cái và con số gọi tên cùng những phím đàn",
    "summary": "Mara cần một câu bass, nên cô học hai cách gọi tên một phím piano trong Strudel: một chữ cái kèm quãng tám, hoặc một con số mà +1 là phím kế tiếp và +12 là lên một quãng tám.",
    "nodes": {
      "editor": {
        "label": "Trình soạn code",
        "sub": "note(\"c3 eb3 g3\")",
        "tag": "REPL"
      },
      "n1": {
        "label": "c3",
        "sub": "0,67 s"
      },
      "n2": {
        "label": "eb3",
        "sub": "0,67 s"
      },
      "n3": {
        "label": "g3",
        "sub": "0,67 s"
      },
      "out": {
        "label": "Loa",
        "sub": "ba cao độ",
        "tag": "âm thanh"
      },
      "a3": {
        "label": "a3",
        "sub": "57 · 220 Hz"
      },
      "a4": {
        "label": "a4",
        "sub": "69 · 440 Hz"
      },
      "a5": {
        "label": "a5",
        "sub": "81 · 880 Hz"
      },
      "b1": {
        "label": "c2",
        "sub": "36"
      },
      "b2": {
        "label": "c3",
        "sub": "48"
      },
      "b3": {
        "label": "eb2",
        "sub": "39"
      },
      "b4": {
        "label": "g2",
        "sub": "43"
      },
      "rule": {
        "label": "Cách đọc một nốt",
        "sub": "chữ cái, rồi b (giáng) hoặc # (thăng), rồi quãng tám"
      }
    },
    "edges": {
      "a-a": "+12",
      "a-b": "+12"
    },
    "groups": {
      "cyc": "một chu kỳ = 2 s"
    },
    "steps": [
      {
        "title": "Câu bass cần cao độ",
        "text": [
          "Trống của Mara đang chạy. Giờ cô muốn một câu bass, mà một tên trống như <code>bd</code> thì không có cao độ để chọn.",
          "<code>note(\"c3 eb3 g3\")</code> phát ba <b>nốt</b>: mỗi nốt là một phím trên đàn piano. Ba nốt chia nhau chu kỳ 2 s, nên mỗi nốt dài khoảng 0,67 s."
        ],
        "metrics": [
          {
            "label": "Số nốt mỗi chu kỳ",
            "value": "3"
          },
          {
            "label": "Mỗi nốt",
            "value": "0,67 s"
          }
        ],
        "flows": [
          "c3 eb3 g3",
          "cao độ"
        ]
      },
      {
        "title": "Một chữ cái, rồi một quãng tám",
        "text": [
          "Tên nốt là một chữ cái từ a đến g, rồi một con số: <b>quãng tám</b>, cho biết cao đến đâu trên đàn piano. <code>c3</code> là nốt c ở quãng tám 3.",
          "Chữ <code>b</code> sau chữ cái nghĩa là giáng, thấp hơn một phím: <code>eb3</code> là e giáng. Dấu <code>#</code> nghĩa là thăng, cao hơn một phím."
        ],
        "subs": {
          "n1": "c",
          "n2": "e giáng",
          "n3": "g"
        },
        "metrics": [
          {
            "label": "Quãng tám",
            "value": "3"
          },
          {
            "label": "eb",
            "value": "e giáng"
          }
        ]
      },
      {
        "title": "Mỗi phím còn có một con số",
        "text": [
          "Cũng những phím đó có số, gọi là <b>số MIDI</b>: c3 là 48, eb3 là 51, g3 là 55. <code>note(\"48 51 55\")</code> phát đúng ba nốt ấy.",
          "Cộng 1 là sang phím piano kế tiếp, tính cả phím đen. Từ c3 đến eb3 là 3 phím: 48 + 3 = 51."
        ],
        "takeaway": "Chữ cái hay con số: hai cái tên cho cùng những phím đàn.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "số + 1 = phím piano kế tiếp, tính cả phím đen"
        },
        "metrics": [
          {
            "label": "c3",
            "value": "48"
          },
          {
            "label": "eb3",
            "value": "48 + 3 = 51"
          },
          {
            "label": "g3",
            "value": "48 + 7 = 55"
          }
        ],
        "flows": [
          "48 51 55"
        ]
      },
      {
        "title": "+12 là một quãng tám: tần số gấp đôi",
        "text": [
          "Cộng 12 là bạn tới cùng chữ cái đó, cao hơn một quãng tám. Nốt a3 là số 57, a4 là 69, a5 là 81.",
          "Mỗi nốt là một dao động có <b>tần số</b>, đo bằng Hz (số lần mỗi giây). Lên một quãng tám là gấp đôi tần số: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": {
          "rule": "+12 = lên một quãng tám = tần số gấp đôi"
        },
        "metrics": [
          {
            "label": "a3",
            "value": "220 Hz"
          },
          {
            "label": "a4",
            "value": "440 Hz"
          },
          {
            "label": "a5",
            "value": "880 Hz"
          }
        ]
      },
      {
        "title": "Không viết quãng tám nghĩa là quãng tám 3",
        "text": [
          "Mara lười đi và gõ <code>note(\"c eb g\")</code>, không có quãng tám. Nghe vẫn y như trước.",
          "Chữ cái đứng một mình nhận <b>quãng tám mặc định</b>, là 3. Vậy <code>c</code> là c3, số 48. Cô chỉ viết quãng tám khi muốn một quãng khác."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "không viết quãng tám = quãng tám 3"
        },
        "flows": [
          "c eb g"
        ]
      },
      {
        "title": "Câu bass của Mara",
        "text": [
          "Bass sống ở vùng trầm, nên Mara viết <code>note(\"c2 c3 eb2 g2\")</code>. Bốn nốt, mỗi nốt 0,5 s.",
          "Hai nốt đầu là cùng một chữ cái cách nhau một quãng tám: c2 là 36 và c3 là 48, một bước nhảy 12. <b>Bước nhảy quãng tám</b> đó làm câu bass nảy lên."
        ],
        "takeaway": "Chữ cái + quãng tám, hoặc một con số. +1 là phím kế tiếp, +12 là lên một quãng tám.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "một câu bass trầm",
          "rule": "c2 = 36, c3 = 48: cùng chữ cái, cách nhau 12 phím"
        },
        "metrics": [
          {
            "label": "Số nốt mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "Mỗi nốt",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c2 c3 eb2 g2",
          "bass"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một người bạn gửi Mara dòng note(\"60 64 67\"). Những chữ cái nào phát đúng ba nốt đó?",
        "options": [
          "c4 e4 g4",
          "c3 e3 g3",
          "c5 e5 g5",
          "c4 eb4 g4"
        ],
        "why": "c3 là 48 và +12 là lên một quãng tám, nên 60 là c4. Vậy 64 cao hơn c4 4 phím (e4) và 67 cao hơn 7 phím (g4)."
      },
      {
        "q": "Nốt a3 dao động ở 220 Hz. Tần số của a2, thấp hơn một quãng tám, là bao nhiêu?",
        "options": [
          "110 Hz",
          "208 Hz",
          "219 Hz",
          "440 Hz"
        ],
        "why": "Lên một quãng tám là gấp đôi tần số, nên xuống một quãng tám là chia đôi: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ kéo dài một nốt, ! lặp lại nó",
    "summary": "Mara muốn một nốt c dài trước một nốt e giáng ngắn. Ba ký tự trông giống nhau, @, ! và *, cho cô ba nhịp điệu khác nhau từ cùng hai nốt.",
    "nodes": {
      "p0": {
        "label": "\"c eb\"",
        "sub": "chia đều",
        "tag": "pattern"
      },
      "z1": {
        "label": "c",
        "sub": "1 s"
      },
      "z2": {
        "label": "eb",
        "sub": "1 s"
      },
      "pa": {
        "label": "\"c@3 eb\"",
        "sub": "@ kéo dài",
        "tag": "pattern"
      },
      "a1": {
        "label": "c",
        "sub": "1,5 s"
      },
      "a2": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pb": {
        "label": "\"c!3 eb\"",
        "sub": "! lặp lại",
        "tag": "pattern"
      },
      "b1": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b3": {
        "label": "c",
        "sub": "0,5 s"
      },
      "b4": {
        "label": "eb",
        "sub": "0,5 s"
      },
      "pc": {
        "label": "\"c*3 eb\"",
        "sub": "* tăng tốc",
        "tag": "pattern"
      },
      "c1": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c2": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c3": {
        "label": "c",
        "sub": "0,33 s"
      },
      "c4": {
        "label": "eb",
        "sub": "1 s"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Hai nốt, mỗi nốt một giây",
        "text": [
          "Mara thử một nét nhạc hai nốt: <code>note(\"c eb\")</code>. Các nốt đứng liền nhau được <b>chia đều</b> chu kỳ 2 s, nên c dài 1 s và eb dài 1 s.",
          "Cô muốn thứ khác: một nốt c dài, rồi một nốt eb ngắn ở tận cuối."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "c",
            "value": "1 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c eb"
        ]
      },
      {
        "title": "@ kéo dài: một nốt dài",
        "text": [
          "<code>c@3</code> cho c một <b>trọng số</b> là 3: nó chiếm chỗ gấp 3 lần một nốt thường. Giờ chu kỳ có 3 + 1 = 4 phần, mỗi phần 0,5 s.",
          "c được 3 phần và vang lên một lần, trong 1,5 s. eb được 0,5 s cuối."
        ],
        "takeaway": "@ làm một nốt dài hơn. Nó vẫn chỉ được đánh một lần.",
        "metrics": [
          {
            "label": "Số phần",
            "value": "3 + 1 = 4"
          },
          {
            "label": "c",
            "value": "3 × 0,5 = 1,5 s"
          },
          {
            "label": "eb",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c@3"
        ]
      },
      {
        "title": "! lặp lại: lại nốt đó",
        "text": [
          "Đổi một ký tự: <code>c!3</code>. Dấu <b>!</b> viết nốt đó 3 lần, nên <code>\"c!3 eb\"</code> giống hệt <code>\"c c c eb\"</code>.",
          "Chu kỳ vẫn có 4 phần 0,5 s đó, nhưng giờ c được đánh ba lần thay vì ngân dài."
        ],
        "metrics": [
          {
            "label": "Số nốt nghe được",
            "value": "4"
          },
          {
            "label": "Mỗi nốt",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "c c c"
        ]
      },
      {
        "title": "* tăng tốc bên trong ô",
        "text": [
          "Bạn đã biết <code>*</code> rồi. Trong <code>\"c*3 eb\"</code> chỉ có hai ô 1 s, và c phát 3 lần <b>bên trong ô của chính nó</b>: 1 / 3 = 0,33 s mỗi lần.",
          "Vậy ba nốt c thì nhanh, còn eb giữ trọn một giây."
        ],
        "metrics": [
          {
            "label": "Số ô",
            "value": "2 × 1 s"
          },
          {
            "label": "Mỗi nốt c",
            "value": "0,33 s"
          },
          {
            "label": "eb",
            "value": "1 s"
          }
        ],
        "flows": [
          "c*3"
        ]
      },
      {
        "title": "Một ký tự, ba nhịp điệu",
        "text": [
          "Đọc ba hàng từ trên xuống. Các nốt vẫn vậy, c và eb, chỉ có một ký tự thay đổi.",
          "<code>@</code> và <code>!</code> lấy chỗ của hàng xóm. <code>*</code> thì không bao giờ: nó chỉ lấp ô của mình nhanh hơn. Mara giữ <b>nốt c dài</b> của hàng trên cùng."
        ],
        "takeaway": "@ kéo dài một nốt. ! lặp lại nó ở các ô mới. * lặp lại nó bên trong ô của nó.",
        "metrics": [
          {
            "label": "c@3",
            "value": "1 nốt c dài"
          },
          {
            "label": "c!3",
            "value": "3 nốt c, mỗi nốt 0,5 s"
          },
          {
            "label": "c*3",
            "value": "3 nốt c, mỗi nốt 0,33 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara viết note(\"g@2 c eb\"). Trong một chu kỳ 2 s, g vang bao lâu?",
        "options": [
          "1 s",
          "0,67 s",
          "0,5 s",
          "2 s"
        ],
        "why": "Các trọng số cộng lại là 2 + 1 + 1 = 4 phần, mỗi phần 0,5 s. g có trọng số 2, nên nó dài 2 × 0,5 = 1 s."
      },
      {
        "q": "s(\"hh!4 sd\") phát gì trong một chu kỳ 2 s?",
        "options": [
          "Năm cú đánh, mỗi cú 0,4 s: bốn tiếng hi-hat, rồi một tiếng snare",
          "Bốn tiếng hi-hat nhanh trong giây đầu, rồi một tiếng snare dài 1 s",
          "Một tiếng hi-hat dài 1,6 s, rồi một tiếng snare dài 0,4 s"
        ],
        "why": "! lặp lại âm thanh ở các ô mới: hh hh hh hh sd là năm ô bằng nhau, và 2 s / 5 = 0,4 s. Bốn tiếng nhanh trong nửa chu kỳ thì phải là hh*4."
      }
    ]
  }
});
