// Tiếng Việt: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Ngẫu nhiên, nhưng lần nào cũng như nhau",
    "summary": "Mara để may rủi bỏ bớt và thay đổi vài tiếng hi-hat, và hiểu vì sao kết quả \"ngẫu nhiên\" lại giống hệt nhau mỗi lần cô bắt đầu set.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*8\")"
      },
      "dice": {
        "label": "May rủi",
        "sub": "bỏ: 50% mỗi cú",
        "tag": "hàm"
      },
      "cyc": {
        "label": "Đồng hồ",
        "sub": "bây giờ: chu kỳ 3"
      },
      "h0": {
        "label": "hh"
      },
      "h1": {
        "label": "hh"
      },
      "h2": {
        "label": "hh"
      },
      "h3": {
        "label": "hh"
      },
      "h4": {
        "label": "hh"
      },
      "h5": {
        "label": "hh"
      },
      "h6": {
        "label": "hh"
      },
      "h7": {
        "label": "hh"
      },
      "r0": {
        "label": "hh",
        "sub": "được phát"
      },
      "r1": {
        "label": "hh",
        "sub": "được phát"
      },
      "r2": {
        "label": "hh",
        "sub": "được phát"
      },
      "r3": {
        "label": "hh",
        "sub": "bị bỏ"
      },
      "r4": {
        "label": "hh",
        "sub": "được phát"
      },
      "r5": {
        "label": "hh",
        "sub": "được phát"
      },
      "r6": {
        "label": "hh",
        "sub": "được phát"
      },
      "r7": {
        "label": "hh",
        "sub": "bị bỏ"
      }
    },
    "edges": {
      "p-d": "8 cú đánh",
      "d-h": "giữ hay bỏ",
      "c-d": "thời gian"
    },
    "groups": {
      "g1": "chu kỳ 3 = 2 s",
      "g2": "lại chu kỳ 3, sau khi dừng và bắt đầu lại từ đầu"
    },
    "steps": [
      {
        "title": "Tám tiếng hi-hat, giống hệt nhau",
        "text": [
          "Dòng hi-hat của Mara là <code>s(\"hh*8\")</code>: 8 cú đánh mỗi chu kỳ, cứ 0,25 s một cú, chu kỳ nào cũng vậy, suốt 20 phút. Nghe như máy.",
          "Một tay trống sẽ bỏ bớt vài cú. Mara muốn có <b>biến đổi</b> mà không phải gõ tay từng chu kỳ. Hãy nhìn một chu kỳ trong set của cô, chu kỳ 3."
        ],
        "metrics": [
          {
            "label": "Hi-hat mỗi chu kỳ",
            "value": "8"
          },
          {
            "label": "Một cú mỗi",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Dấu hỏi tung đồng xu cho từng cú đánh",
        "text": [
          "Cô thêm một ký tự: <code>s(\"hh*8?\")</code>. Dấu <b>?</b> cho mỗi cú đánh 50% khả năng bị bỏ.",
          "Ở chu kỳ vẽ ở đây, 4 trong 8 tiếng hi-hat đã mất. Chu kỳ khác mất những tiếng khác, khi thì 3, khi thì 5. Trung bình là một nửa."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "được phát",
          "h1": "bị bỏ",
          "h2": "được phát",
          "h3": "bị bỏ",
          "h4": "bị bỏ",
          "h5": "được phát",
          "h6": "được phát",
          "h7": "bị bỏ"
        },
        "metrics": [
          {
            "label": "Khả năng bị bỏ",
            "value": "50%"
          },
          {
            "label": "Nghe được ở chu kỳ này",
            "value": "4 trong 8"
          }
        ],
        "flows": [
          null,
          "còn 4"
        ]
      },
      {
        "title": ".degradeBy(0.2): chọn bao nhiêu",
        "text": [
          "Một nửa là nhiều. Hàm <b>degradeBy</b> làm cùng việc đó với lượng do bạn chọn: <code>.degradeBy(0.2)</code> bỏ 20% số cú đánh.",
          "Với 8 tiếng hi-hat mỗi chu kỳ, đó là 1 hoặc 2 tiếng bị bỏ ở phần lớn chu kỳ. Trong chuỗi, bạn có thể viết cùng điều đó là <code>\"hh*8?0.2\"</code>."
        ],
        "subs": {
          "pat": "s(\"hh*8\").degradeBy(0.2)",
          "dice": "bỏ: 20% mỗi cú",
          "h1": "được phát",
          "h4": "được phát"
        },
        "metrics": [
          {
            "label": "Khả năng bị bỏ",
            "value": "20%"
          },
          {
            "label": "Nghe được ở chu kỳ này",
            "value": "6 trong 8"
          }
        ],
        "flows": [
          null,
          "còn 6"
        ]
      },
      {
        "title": "Xúc xắc đọc đồng hồ",
        "text": [
          "Đây là điều bất ngờ. Strudel không gieo xúc xắc mới ở mỗi lần chạy. Nó tính từng lựa chọn \"ngẫu nhiên\" từ thời gian: chu kỳ nào, và chỗ nào trong đó. Đây là <b>ngẫu nhiên lặp lại được</b>.",
          "Dừng bằng Ctrl+. rồi bắt đầu lại: chu kỳ 3 bỏ đúng những tiếng hi-hat đó. Thứ Mara đã tập chính là thứ khán giả nghe."
        ],
        "takeaway": "Cùng code + cùng chu kỳ = cùng kết quả \"ngẫu nhiên\".",
        "metrics": [
          {
            "label": "Buổi tập, chu kỳ 3",
            "value": "6 trong 8"
          },
          {
            "label": "Tối nay, chu kỳ 3",
            "value": "vẫn 6 tiếng đó"
          }
        ],
        "flows": [
          "chu kỳ 3",
          "bỏ y hệt"
        ]
      },
      {
        "title": ".sometimes: đổi các cú đánh, giữ lại tất cả",
        "text": [
          "May rủi cũng có thể đổi các cú đánh mà vẫn giữ chúng. <code>.sometimes(x =&gt; x.speed(2))</code> áp dụng hàm lên khoảng một nửa số cú đánh.",
          "Những tiếng hi-hat đó phát ở tốc độ gấp đôi, nên nghe ngắn hơn và cao hơn. <b>sometimes</b> cũng lặp lại được theo cùng cách: vẫn những tiếng hi-hat đó thay đổi mỗi lần chu kỳ 3 tới sau khi bắt đầu lại từ đầu."
        ],
        "takeaway": "? và degradeBy bỏ cú đánh, sometimes đổi chúng. Cả ba cho cùng kết quả ở cùng chu kỳ.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "đổi: 50% mỗi cú",
          "h0": "speed 2",
          "h1": "speed 1",
          "h2": "speed 2",
          "h3": "speed 1",
          "h4": "speed 1",
          "h5": "speed 2",
          "h6": "speed 2",
          "h7": "speed 1"
        },
        "labels": {
          "d-h": "đổi hay không"
        },
        "metrics": [
          {
            "label": "Hi-hat nghe được",
            "value": "8 trong 8"
          },
          {
            "label": "Bị đổi ở chu kỳ này",
            "value": "4"
          }
        ],
        "flows": [
          "chu kỳ 3",
          "đổi 4"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ở buổi tập, s(\"cp*8?\") để lại một khoảng trống ở đầu chu kỳ 10 mà Mara rất thích. Tối nay cô bắt đầu set từ đầu với cùng code. Chuyện gì xảy ra ở chu kỳ 10?",
        "options": [
          "Vẫn khoảng trống đó: các lựa chọn ngẫu nhiên chỉ phụ thuộc vào thời gian",
          "Có lẽ là thứ khác: mỗi lần chạy gieo xúc xắc mới",
          "Không có khoảng trống nào: tính ngẫu nhiên bị tắt sau lần chạy đầu",
          "Tùy vào laptop của cô nhanh cỡ nào"
        ],
        "why": "Strudel tính các giá trị \"ngẫu nhiên\" từ vị trí trong thời gian. Cùng code được hỏi về cùng chu kỳ thì cho cùng câu trả lời ở mọi lần chạy."
      },
      {
        "q": "Cô phát s(\"cp*16\").degradeBy(0.25). Trung bình cô nghe khoảng bao nhiêu tiếng clap mỗi chu kỳ?",
        "options": [
          "12",
          "4",
          "16",
          "8"
        ],
        "why": "degradeBy(0.25) bỏ 25% số sự kiện. Một phần tư của 16 là 4, nên còn khoảng 12. Con số chính xác thay đổi theo từng chu kỳ."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Đổi một chu kỳ trong bốn",
    "summary": "Mara thêm một đoạn fill trống tự đến mỗi 8 giây: lastOf để yên ba chu kỳ và đổi chu kỳ thứ tư.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Hàm",
        "sub": ".lastOf(4, x => x.fast(2))",
        "tag": "hàm"
      },
      "k0": {
        "label": "Chu kỳ thứ 1",
        "sub": "4 cú đánh"
      },
      "k1": {
        "label": "Chu kỳ thứ 2",
        "sub": "4 cú đánh"
      },
      "k2": {
        "label": "Chu kỳ thứ 3",
        "sub": "4 cú đánh"
      },
      "k3": {
        "label": "Chu kỳ thứ 4",
        "sub": "4 cú đánh"
      },
      "z0": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z1": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z2": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z3": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z4": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "z5": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "z6": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "z7": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Đếm chu kỳ, đổi một cái",
        "sub": ".lastOf(8, x => x.rev()): mỗi chu kỳ thứ 8 phát ngược, một lần mỗi 16 s"
      }
    },
    "edges": {
      "p-f": "mọi chu kỳ",
      "f-l": "chỉ cái thứ 4",
      "f-f": "chỉ cái thứ 1"
    },
    "groups": {
      "g1": "4 chu kỳ = 8 s",
      "g2": "bên trong chu kỳ thứ 4: 2 s"
    },
    "steps": [
      {
        "title": "Bốn chu kỳ, giống hệt nhau",
        "text": [
          "Vòng trống của Mara phát cùng 4 cú đánh ở mọi chu kỳ: 16 cú đánh trong 8 giây, không có cột mốc nào.",
          "Các tay trống đánh dấu chỗ kết của một nhóm ô nhịp bằng một đoạn <b>fill</b>: một biến tấu ngắn, dày hơn, như muốn nói \"giờ có cái mới bắt đầu\". Mara muốn có một đoạn như vậy mà không phải đụng bàn phím mỗi lần."
        ],
        "metrics": [
          {
            "label": "4 chu kỳ",
            "value": "8 s"
          },
          {
            "label": "Số cú đánh",
            "value": "16"
          }
        ]
      },
      {
        "title": "lastOf(4, …) chọn cái thứ tư",
        "text": [
          "<b>lastOf</b> nhận một số đếm và một hàm. Nó đếm các chu kỳ theo nhóm 4 và chỉ áp dụng hàm lên chu kỳ cuối của mỗi nhóm.",
          "Chu kỳ 1 đến 3 đi qua nguyên vẹn. Chu kỳ thứ 4 đi qua <code>x =&gt; x.fast(2)</code>, dạng arrow function bạn đã biết từ off."
        ],
        "subs": {
          "k3": "8 cú đánh"
        },
        "metrics": [
          {
            "label": "Nguyên vẹn",
            "value": "3 chu kỳ"
          },
          {
            "label": "Bị đổi",
            "value": "1 chu kỳ"
          }
        ],
        "flows": [
          null,
          "fast(2)"
        ]
      },
      {
        "title": "Đoạn fill: 8 cú đánh trong 2 giây",
        "text": [
          "Bên trong chu kỳ thứ 4, vòng lặp phát ở <b>double time</b> (nhanh gấp đôi): bd hh sd hh hai lần, 8 cú đánh 0,25 s.",
          "Rồi việc đếm bắt đầu lại và ba chu kỳ yên ả theo sau. Đoạn fill quay lại mỗi 4 × 2 s = 8 s. Một nhóm 4 chu kỳ giờ có 4 + 4 + 4 + 8 = 20 cú đánh."
        ],
        "takeaway": "lastOf(4, f): ba chu kỳ như đã viết, chu kỳ thứ tư đi qua f.",
        "metrics": [
          {
            "label": "Fill mỗi",
            "value": "8 s"
          },
          {
            "label": "Cú đánh mỗi 8 s",
            "value": "20"
          }
        ]
      },
      {
        "title": "firstOf(4, …) chọn cái đầu tiên",
        "text": [
          "<b>firstOf</b> là hình ảnh phản chiếu: cùng số đếm, cùng hàm, áp dụng lên chu kỳ đầu của mỗi 4 chu kỳ.",
          "Giờ chu kỳ dày mở đầu mỗi nhóm và ba chu kỳ yên ả theo sau. Dùng lastOf để dẫn vào một thay đổi, firstOf để báo hiệu nó."
        ],
        "subs": {
          "fn": ".firstOf(4, x => x.fast(2))",
          "k0": "8 cú đánh",
          "k3": "4 cú đánh"
        },
        "metrics": [
          {
            "label": "Bị đổi",
            "value": "thứ 1 trong 4"
          },
          {
            "label": "Cú đánh mỗi 8 s",
            "value": "20"
          }
        ],
        "flows": [
          "fast(2)"
        ]
      },
      {
        "title": "Số đếm nào cũng được, hàm nào cũng được",
        "text": [
          "Cả hai đối số đều tự do. <code>.lastOf(8, x =&gt; x.rev())</code> phát ngược mỗi chu kỳ thứ 8, một lần mỗi 16 giây.",
          "Người nghe cảm nhạc theo từng nhóm 4 hoặc 8 chu kỳ, gọi là <b>câu nhạc</b>. Chỉ với một dòng, vòng lặp của Mara tự đánh dấu các câu nhạc của nó trong lúc tay cô bận việc khác."
        ],
        "takeaway": "firstOf và lastOf đếm chu kỳ và đổi một trong mỗi n chu kỳ. Một đoạn fill tự chơi.",
        "subs": {
          "fn": ".lastOf(n, x => …)",
          "k0": "4 cú đánh",
          "k3": "bị đổi"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara viết s(\"bd sd\").lastOf(8, x => x.fast(2)) ở nhịp độ mặc định (một chu kỳ = 2 s). Chu kỳ nhanh đến bao lâu một lần?",
        "options": [
          "Mỗi 16 s",
          "Mỗi 8 s",
          "Mỗi 2 s",
          "Mỗi 4 s"
        ],
        "why": "lastOf(8, …) đổi một chu kỳ trong mỗi 8 chu kỳ. Tám chu kỳ 2 s là 16 s."
      },
      {
        "q": "Cô phát s(\"bd sd\").firstOf(3, x => x.fast(2)). Có bao nhiêu cú đánh trong 3 chu kỳ đầu?",
        "options": [
          "8",
          "6",
          "12",
          "10"
        ],
        "why": "Chỉ chu kỳ đầu trong mỗi 3 chu kỳ được nhân đôi: 4 cú đánh, rồi 2, rồi 2. Tổng là 8."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Một khuôn tô đặt lên pattern: struct và mask",
    "summary": "Mara đặt một pattern thứ hai, rất đơn giản, lên hợp âm của mình như một khuôn tô: struct cho hợp âm một nhịp điệu, mask bật tắt cả chu kỳ.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "note(\"[c3,eb3,g3]\")"
      },
      "fn": {
        "label": "Khuôn tô",
        "sub": ".struct(\"x ~ x x\")",
        "tag": "hàm"
      },
      "out": {
        "label": "Loa",
        "sub": "thứ lọt qua",
        "tag": "âm thanh"
      },
      "a": {
        "label": "Hợp âm C thứ: c3 eb3 g3",
        "sub": "ngân suốt 2 s"
      },
      "b0": {
        "label": "x",
        "sub": "0 s"
      },
      "b1": {
        "label": "~",
        "sub": "0,5 s"
      },
      "b2": {
        "label": "x",
        "sub": "1 s"
      },
      "b3": {
        "label": "x",
        "sub": "1,5 s"
      },
      "c0": {
        "label": "hợp âm",
        "sub": "ô 0,5 s"
      },
      "c1": {
        "label": "im lặng",
        "sub": "0,5 s"
      },
      "c2": {
        "label": "hợp âm",
        "sub": "ô 0,5 s"
      },
      "c3": {
        "label": "hợp âm",
        "sub": "ô 0,5 s"
      },
      "ma0": {
        "label": "Chu kỳ thứ 1",
        "sub": "hợp âm, lặng, hợp âm, hợp âm"
      },
      "ma1": {
        "label": "Chu kỳ thứ 2",
        "sub": "hợp âm, lặng, hợp âm, hợp âm"
      },
      "mb0": {
        "label": "1",
        "sub": "cho qua"
      },
      "mb1": {
        "label": "0",
        "sub": "chặn"
      },
      "mc0": {
        "label": "3 hợp âm",
        "sub": "0 s đến 2 s"
      },
      "mc1": {
        "label": "im lặng",
        "sub": "2 s đến 4 s"
      },
      "rule": {
        "label": "struct: khuôn tô định KHI NÀO · mask: khuôn tô định CÓ KHÔNG",
        "sub": "các nốt luôn đến từ pattern bên dưới"
      }
    },
    "edges": {},
    "groups": {
      "g1": "một chu kỳ = 2 s",
      "g2": "hai chu kỳ = 4 s"
    },
    "steps": [
      {
        "title": "Một hợp âm không có nhịp điệu",
        "text": [
          "Mara chơi một hợp âm C thứ: c3, eb3 và g3 cùng lúc. Viết như vậy thì nó vang một lần mỗi chu kỳ và ngân suốt 2 giây.",
          "Các nốt thì đúng, nhưng không gì chuyển động. Cô muốn cùng hợp âm đó đánh theo một <b>nhịp điệu</b>, và không muốn gõ lại ba nốt cho mỗi cú đánh."
        ],
        "metrics": [
          {
            "label": "Hợp âm mỗi chu kỳ",
            "value": "1"
          },
          {
            "label": "Độ dài",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "struct: nhịp điệu viết bằng x và ~",
        "text": [
          "<b>struct</b> nhận một pattern thứ hai không chứa nốt nào, chỉ có nhịp điệu. Một <code>x</code> nghĩa là \"có thứ bắt đầu ở đây\", một <code>~</code> nghĩa là \"ở đây không có gì\".",
          "<code>.struct(\"x ~ x x\")</code> cắt chu kỳ thành 4 ô 0,5 s: đánh, lặng, đánh, đánh."
        ],
        "metrics": [
          {
            "label": "Số ô",
            "value": "4 × 0,5 s"
          },
          {
            "label": "x",
            "value": "3"
          },
          {
            "label": "~",
            "value": "1"
          }
        ]
      },
      {
        "title": "Hợp âm lộ ra qua các lỗ",
        "text": [
          "Hãy coi nhịp điệu như một <b>khuôn tô</b> đặt lên hợp âm. Chỗ nào có x, hợp âm lọt qua. Chỗ nào có ~, nó không lọt.",
          "Loa phát hợp âm ở 0 s, 1 s và 1,5 s, mỗi lần trong ô 0,5 s của riêng nó. Các nốt đến từ pattern thứ nhất, thời điểm đến từ khuôn tô."
        ],
        "takeaway": "struct giữ các nốt và thay nhịp điệu.",
        "metrics": [
          {
            "label": "Hợp âm mỗi chu kỳ",
            "value": "3"
          },
          {
            "label": "Một ô",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "hợp âm",
          null,
          null
        ]
      },
      {
        "title": "mask: khuôn tô cho cả chu kỳ",
        "text": [
          "<b>mask</b> dùng 1 và 0 theo cùng cách, nhưng không thêm nhịp điệu nào. Nó chỉ quyết định thứ đang có sẵn có được đi qua không: 1 cho qua, 0 chặn lại.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> có một giá trị mỗi chu kỳ. Hợp âm phát trong 2 s, rồi 2 s im lặng, và cứ thế."
        ],
        "subs": {
          "pat": "hợp âm + nhịp điệu",
          "fn": ".mask(\"<1 0>\")"
        },
        "metrics": [
          {
            "label": "Chu kỳ 1",
            "value": "3 hợp âm"
          },
          {
            "label": "Chu kỳ 2",
            "value": "0 hợp âm"
          }
        ]
      },
      {
        "title": "Hai khuôn tô, hai câu hỏi",
        "text": [
          "Cả hai hàm đều đặt một pattern bật/tắt đơn giản lên một pattern khác. struct trả lời <em>khi nào</em> mọi thứ xảy ra. mask trả lời chúng <em>có</em> xảy ra hay không.",
          "Việc này giữ <b>nhịp điệu và nốt tách rời nhau</b>: Mara có thể đổi hợp âm và giữ nhịp điệu, hoặc đổi nhịp điệu và giữ hợp âm, chỉ bằng cách sửa một chuỗi."
        ],
        "takeaway": "struct(\"x ~ x x\") áp một nhịp điệu. mask(\"&lt;1 0&gt;\") cho nó qua hoặc làm nó im."
      }
    ],
    "quiz": [
      {
        "q": "Mara phát note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Cô nghe thấy gì trong một chu kỳ 2 s?",
        "options": [
          "Ba nốt bass 0,5 s, với im lặng từ 1 s đến 1,5 s",
          "Một nốt bass dài 2 s",
          "Bốn nốt bass 0,5 s",
          "Ba nốt bass chia đều 2 s"
        ],
        "why": "struct áp nhịp điệu của nó lên nốt. Bốn ô 0,5 s: x, x, ~, x. Nốt vang ở ba ô x và ô thứ ba im lặng."
      },
      {
        "q": "Cô thêm .mask(\"<1 1 1 0>\") vào tiếng kick s(\"bd*4\"). Chuyện gì xảy ra?",
        "options": [
          "Kick phát trong 3 chu kỳ (6 s), rồi im lặng 1 chu kỳ (2 s)",
          "Kick phát 3 trong 4 cú đánh ở mọi chu kỳ",
          "Kick có nhịp điệu mới gồm 3 cú đánh",
          "Kick chỉ phát ở mỗi chu kỳ thứ 4"
        ],
        "why": "Ngoặc nhọn cho mỗi chu kỳ một giá trị. mask cho pattern đi qua ở chỗ giá trị là 1 và chặn nó ở chỗ giá trị là 0. Nó không bao giờ thêm hay dời cú đánh."
      }
    ]
  }
});
