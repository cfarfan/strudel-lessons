// Tiếng Việt: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast và slow đổi tốc độ của cả pattern",
    "summary": "Mara tăng tốc và làm chậm vòng trống của mình chỉ bằng một lời gọi, rồi nhận ra con số bên trong lời gọi cũng có thể là một pattern.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Hàm",
        "sub": ".fast(2)",
        "tag": "hàm"
      },
      "a0": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a1": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "f0": {
        "label": "bd"
      },
      "f1": {
        "label": "hh"
      },
      "f2": {
        "label": "sd"
      },
      "f3": {
        "label": "hh"
      },
      "f4": {
        "label": "bd"
      },
      "f5": {
        "label": "hh"
      },
      "f6": {
        "label": "sd"
      },
      "f7": {
        "label": "hh"
      },
      "s0": {
        "label": "bd",
        "sub": "1 s"
      },
      "s1": {
        "label": "hh",
        "sub": "1 s"
      },
      "p0": {
        "label": "bd"
      },
      "p1": {
        "label": "hh"
      },
      "p2": {
        "label": "sd"
      },
      "p3": {
        "label": "hh"
      },
      "p4": {
        "label": "bd"
      },
      "p5": {
        "label": "hh"
      },
      "p6": {
        "label": "sd"
      },
      "p7": {
        "label": "hh"
      },
      "rule": {
        "label": "Gần như đối số nào cũng có thể là pattern",
        "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
      }
    },
    "edges": {
      "p-f": "cả pattern"
    },
    "groups": {
      "g1": "một chu kỳ = 2 s",
      "g2": "cùng 2 s đó, với .fast(2)",
      "g3": "cùng 2 s đó, với .slow(2)",
      "g4": "chu kỳ kế tiếp = 2 s"
    },
    "steps": [
      {
        "title": "Vòng lặp ở tốc độ thường",
        "text": [
          "Vòng trống cơ bản của Mara có 4 cú đánh trong một chu kỳ 2 giây, nên mỗi cú được 0,5 s.",
          "Cho đoạn build-up trong set, cô muốn cùng vòng lặp đó ở tốc độ khác mà không phải gõ lại. Một <b>hàm pattern</b> làm việc đó: nó nhận cả một pattern và trả về một pattern đã thay đổi."
        ],
        "metrics": [
          {
            "label": "Cú đánh trong 2 s",
            "value": "4"
          },
          {
            "label": "Một cú đánh",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".fast(2): chu kỳ vừa hai lần",
        "text": [
          "Cô thêm <code>.fast(2)</code> vào cuối dòng. <b>fast</b> nén cả pattern để nó phát 2 lần trong một chu kỳ.",
          "Cũng 2 giây đó giờ chứa 8 cú đánh, mỗi cú 0,25 s: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          {
            "label": "Cú đánh trong 2 s",
            "value": "8"
          },
          {
            "label": "Một cú đánh",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": ".slow(2): chu kỳ dài gấp đôi",
        "text": [
          "<b>slow</b> làm ngược lại. Với <code>.slow(2)</code>, 4 cú đánh được trải ra 2 chu kỳ, tức 4 giây.",
          "Giờ mỗi cú dài 1 s. Trong 2 giây đầu bạn chỉ nghe bd và hh. Tiếng sd và hh cuối tới trong 2 giây sau."
        ],
        "subs": {
          "fn": ".slow(2)"
        },
        "metrics": [
          {
            "label": "Cú đánh trong 2 s",
            "value": "2"
          },
          {
            "label": "Một cú đánh",
            "value": "1 s"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": "Con số có thể là một pattern",
        "text": [
          "Giờ cô viết <code>.fast(\"&lt;1 2&gt;\")</code>. Ngoặc nhọn cho mỗi chu kỳ một giá trị, nên chính tốc độ là một <b>đối số dạng pattern</b>.",
          "Chu kỳ đầu: tốc độ 1, 4 cú đánh. Chu kỳ sau: tốc độ 2, 8 cú đánh. Rồi nó bắt đầu lại. Cứ mỗi 4 giây cô nghe 12 cú đánh."
        ],
        "subs": {
          "fn": ".fast(\"<1 2>\")"
        },
        "metrics": [
          {
            "label": "Chu kỳ 1",
            "value": "4 cú đánh"
          },
          {
            "label": "Chu kỳ 2",
            "value": "8 cú đánh"
          },
          {
            "label": "Mỗi 4 s",
            "value": "12 cú đánh"
          }
        ],
        "flows": [
          null,
          "<1 2>",
          null
        ]
      },
      {
        "title": "Cách này dùng được gần như mọi nơi",
        "text": [
          "Đây là một <b>quy tắc chung của Strudel</b>: chỗ nào hàm nhận một con số thì hầu như luôn nhận được cả một pattern số.",
          "Vậy <code>.slow(\"&lt;1 2&gt;\")</code> chạy được, và <code>.lpf(\"&lt;400 2000&gt;\")</code> ở các bài về bộ lọc cũng vậy. Một dòng code có thể tự thay đổi từ chu kỳ này sang chu kỳ khác."
        ],
        "takeaway": "fast và slow đổi cả pattern. Đối số của chúng, như gần như mọi đối số, có thể là một pattern."
      }
    ],
    "quiz": [
      {
        "q": "Mara phát s(\"bd sd\").fast(\"<1 3>\"). Cô nghe bao nhiêu cú đánh ở chu kỳ thứ hai?",
        "options": [
          "6",
          "2",
          "3",
          "8"
        ],
        "why": "\"<1 3>\" cho mỗi chu kỳ một giá trị. Ở chu kỳ thứ hai tốc độ là 3, nên 2 cú đánh phát 3 lần: 6 cú đánh trong 2 s."
      },
      {
        "q": "Cô phát s(\"bd hh sd hh\").slow(4). Mỗi cú đánh dài bao lâu?",
        "options": [
          "2 s",
          "0,5 s",
          "1 s",
          "0,125 s"
        ],
        "why": "slow(4) kéo chu kỳ từ 2 s thành 8 s. 4 cú đánh chia đều 8 s đó: mỗi cú 2 s."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux phát một bản sao đã đổi ở tai bên kia",
    "summary": "Mara đảo ngược một câu bốn nốt bằng rev, rồi dùng jux để giữ bản gốc ở loa trái và bản sao đảo ngược ở loa phải.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Hàm",
        "sub": ".rev()",
        "tag": "hàm"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "bb3",
        "sub": "0 s"
      },
      "b1": {
        "label": "g3",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "eb3",
        "sub": "1 s"
      },
      "b3": {
        "label": "c3",
        "sub": "1,5 s"
      },
      "spkL": {
        "label": "Loa trái",
        "sub": "như đã viết",
        "tag": "âm thanh"
      },
      "spkR": {
        "label": "Loa phải",
        "sub": "bản sao đảo ngược",
        "tag": "âm thanh"
      },
      "rule": {
        "label": ".jux(f)",
        "sub": "trái: pattern · phải: f áp dụng lên một bản sao"
      }
    },
    "edges": {
      "p-f": "mỗi chu kỳ"
    },
    "groups": {
      "g1": "như đã viết: một chu kỳ = 2 s",
      "g2": "đảo ngược: cùng 2 s đó"
    },
    "steps": [
      {
        "title": "Một câu nhạc, hai tai nghe như nhau",
        "text": [
          "Mara chơi bốn nốt của hợp âm C thứ bảy (Cm7), nối tiếp nhau: c3, eb3, g3, bb3. Cứ 0,5 s một nốt bắt đầu.",
          "Cả hai loa nhận đúng cùng một âm thanh, nên câu nhạc nằm ở giữa. Đó gọi là <b>mono</b>, và nghe suốt 20 phút thì thấy phẳng lì."
        ],
        "metrics": [
          {
            "label": "Số nốt mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "Một nốt mỗi",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": ".rev() phát ngược từng chu kỳ",
        "text": [
          "Công cụ đầu tiên: <b>rev</b>, viết tắt của reverse (đảo ngược). Với <code>.rev()</code>, mỗi chu kỳ được phát từ cuối về đầu.",
          "c3 eb3 g3 bb3 thành bb3 g3 eb3 c3. Vẫn 4 nốt, cách nhau 0,5 s, trong cùng 2 giây. Chỉ thứ tự bên trong chu kỳ bị lật."
        ],
        "metrics": [
          {
            "label": "Như đã viết",
            "value": "c3 eb3 g3 bb3"
          },
          {
            "label": "Đảo ngược",
            "value": "bb3 g3 eb3 c3"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": ".jux(rev): bản gốc bên trái, bản đảo bên phải",
        "text": [
          "Chỉ có <code>.rev()</code> thì bản gốc mất. Mara muốn cả hai, nên cô viết <code>.jux(rev)</code> thay vào.",
          "<b>jux</b> tạo một bản sao của pattern, áp dụng hàm lên bản sao, và đưa hai bản tới hai loa khác nhau: bản gốc sang trái, bản sao đã đổi sang phải."
        ],
        "subs": {
          "fn": ".jux(rev)"
        },
        "labels": {
          "p-f": "một bản sao"
        },
        "flows": [
          "một bản sao",
          null,
          null,
          null
        ]
      },
      {
        "title": "Mỗi tai nghe một nốt khác",
        "text": [
          "Nhìn vào một thời điểm. Tại 0 s loa trái phát c3 trong khi loa phải phát bb3. Tại 0,5 s là eb3 đối với g3.",
          "Hai tai không bao giờ nhận cùng một thứ cùng lúc, và bộ não nghe sự khác biệt đó thành không gian. Đây là <b>độ rộng stereo</b>, chỉ từ một lời gọi thêm."
        ],
        "takeaway": "Cùng các nốt, mỗi tai một thứ tự: câu nhạc nghe rộng ra.",
        "metrics": [
          {
            "label": "Tại 0 s",
            "value": "c3 | bb3"
          },
          {
            "label": "Tại 0,5 s",
            "value": "eb3 | g3"
          },
          {
            "label": "Tại 1 s",
            "value": "g3 | eb3"
          }
        ]
      },
      {
        "title": "jux nhận một hàm, không phải một kết quả",
        "text": [
          "Để ý cô viết <code>rev</code> không có ngoặc tròn. Cô đưa cho jux chính cái hàm, và jux quyết định dùng nó ở đâu: chỉ trên bản sao bên phải.",
          "Một hàm được đưa cho hàm khác như vậy gọi là <b>callback</b>. Bài sau dùng cùng mẹo đó với những hàm nhỏ của chính bạn."
        ],
        "takeaway": "rev lật từng chu kỳ. jux(rev) giữ bản gốc bên trái và đặt bản đã lật bên phải."
      }
    ],
    "quiz": [
      {
        "q": "Mara phát s(\"bd hh sd cp\").jux(rev). Âm thanh nào mở đầu mỗi chu kỳ ở loa phải?",
        "options": [
          "cp",
          "bd",
          "sd",
          "Không gì cả: loa phải im lặng"
        ],
        "why": "jux đưa bản sao đã đổi sang phải. rev phát ngược chu kỳ, nên bên phải đi cp sd hh bd còn bên trái đi bd hh sd cp."
      },
      {
        "q": "Cô thay .jux(rev) bằng .rev() trên cùng dòng đó. Cái gì thay đổi?",
        "options": [
          "Giờ cả hai loa phát câu đảo ngược và bản gốc mất",
          "Không gì cả: hai cái như nhau",
          "Loa trái im lặng",
          "Câu nhạc phát nhanh gấp đôi"
        ],
        "why": ".rev() thay pattern bằng bản đảo ngược của nó. jux mới là phần giữ lại bản gốc và tách hai bản ra hai loa."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off thêm một bản sao đến trễ và đã đổi",
    "summary": "Mara cho một câu bốn nốt một tiếng vọng đến trễ 0,25 s và cao hơn 7 nửa cung, bằng một lời gọi off.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Hàm",
        "sub": ".off(1/8, …)",
        "tag": "hàm"
      },
      "a0": {
        "label": "c3",
        "sub": "0 s"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "g3",
        "sub": "1 s"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "c3",
        "sub": "0,25 s"
      },
      "c1": {
        "label": "eb3",
        "sub": "0,75 s"
      },
      "c2": {
        "label": "g3",
        "sub": "1,25 s"
      },
      "c3": {
        "label": "bb3",
        "sub": "1,75 s"
      },
      "d0": {
        "label": "g3",
        "sub": "0,25 s"
      },
      "d1": {
        "label": "bb3",
        "sub": "0,75 s"
      },
      "d2": {
        "label": "d4",
        "sub": "1,25 s"
      },
      "d3": {
        "label": "f4",
        "sub": "1,75 s"
      },
      "out": {
        "label": "Loa",
        "sub": "câu nhạc + bản sao",
        "tag": "âm thanh"
      },
      "rule": {
        "label": ".off(trễ bao nhiêu, làm gì với bản sao)",
        "sub": ".off(1/4, x => x.add(12)): trễ 0,5 s, cao hơn một quãng tám"
      }
    },
    "edges": {
      "p-f": "một bản sao"
    },
    "groups": {
      "g1": "câu nhạc: một chu kỳ = 2 s",
      "g2": "bản sao: trễ 0,25 s"
    },
    "steps": [
      {
        "title": "Một câu nhạc cần lời đáp",
        "text": [
          "Câu nhạc của Mara có bốn nốt, c3 eb3 g3 bb3, cứ 0,5 s một nốt. Nó đúng, và hơi trơ trọi.",
          "Cô muốn một <b>tiếng vọng</b>: mỗi nốt được một nốt thứ hai đáp lại sau một thoáng. Gõ tay một pattern thứ hai cũng được, nhưng có cách ngắn hơn."
        ],
        "metrics": [
          {
            "label": "Số nốt mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "Một nốt mỗi",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "off: một bản sao, dời về sau",
        "text": [
          "<b>off</b> sao chép pattern, dời bản sao về sau theo thời gian, và phát nó chồng lên bản gốc.",
          "Đối số thứ nhất nói trễ bao nhiêu, tính bằng chu kỳ. 1/8 của chu kỳ 2 s là 0,25 s, nên bản sao của c3 bắt đầu ở 0,25 s, bản sao của eb3 ở 0,75 s, và cứ thế."
        ],
        "metrics": [
          {
            "label": "Độ dời",
            "value": "1/8 chu kỳ"
          },
          {
            "label": "Tính bằng giây",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": "x => … nói phải làm gì với bản sao",
        "text": [
          "Đối số thứ hai là một hàm nhỏ. <code>x =&gt; x.add(7)</code> đọc là: gọi bản sao là x, và trả về x cộng thêm 7. Dạng viết ngắn này là một <b>arrow function</b> (hàm mũi tên).",
          "Cộng 7 vào một nốt là đưa nó lên 7 nửa cung. Bản sao thành g3 bb3 d4 f4."
        ],
        "subs": {
          "fn": ".off(1/8, x => x.add(7))"
        },
        "metrics": [
          {
            "label": "c3 + 7",
            "value": "g3"
          },
          {
            "label": "eb3 + 7",
            "value": "bb3"
          },
          {
            "label": "g3 + 7",
            "value": "d4"
          },
          {
            "label": "bb3 + 7",
            "value": "f4"
          }
        ],
        "flows": [
          "+7"
        ]
      },
      {
        "title": "Câu nhạc và bản sao phát cùng nhau",
        "text": [
          "Loa nhận cả hai lớp. Bản sao rơi đúng vào giữa các nốt của câu nhạc, nên cứ 0,25 s có một nốt mới bắt đầu: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Hai câu nhạc lọt vào khoảng trống của nhau như vậy gọi là <b>đan cài</b>. Mara gõ bốn nốt và nghe tám."
        ],
        "takeaway": "off = pattern, cộng một bản sao đến trễ và đã đổi.",
        "metrics": [
          {
            "label": "Số nốt đã gõ",
            "value": "4"
          },
          {
            "label": "Số nốt nghe mỗi chu kỳ",
            "value": "8"
          }
        ],
        "flows": [
          "câu nhạc",
          "bản sao"
        ]
      },
      {
        "title": "Hai núm vặn: trễ bao nhiêu, và đổi gì",
        "text": [
          "Cả hai đối số đều tùy bạn đổi. <code>.off(1/4, x =&gt; x.add(12))</code> đáp lại trễ 0,5 s và cao hơn một quãng tám.",
          "Hàm đó làm được mọi thứ mà một pattern làm được. Vì vậy off là một <b>công cụ xếp lớp</b> đa dụng: một dòng code, hai bè."
        ],
        "takeaway": "off(thời gian, x =&gt; …): thời gian là độ trễ tính bằng chu kỳ, hàm là thay đổi áp lên bản sao."
      }
    ],
    "quiz": [
      {
        "q": "Mara phát note(\"c3 g3\".off(1/4, x => x.add(12))). Bản sao của nốt đầu tiên bắt đầu lúc nào, và là nốt gì?",
        "options": [
          "Tại 0,5 s, c4",
          "Tại 0,25 s, c4",
          "Tại 0,5 s, g3",
          "Tại 0 s, c4"
        ],
        "why": "Đối số thứ nhất là độ trễ tính bằng chu kỳ: 1/4 của 2 s là 0,5 s. Hàm cộng 12 nửa cung, tức một quãng tám: c3 thành c4."
      },
      {
        "q": "Trong .off(1/8, x => x.add(7)), x là gì?",
        "options": [
          "Bản sao của pattern mà off sắp dời đi",
          "Con số 7",
          "Độ trễ, 1/8 chu kỳ",
          "Loa"
        ],
        "why": "off đưa một bản sao của pattern cho hàm của bạn. x chỉ là cái tên bạn đặt cho bản sao đó; thứ hàm trả về là thứ được phát trễ."
      }
    ]
  }
});
