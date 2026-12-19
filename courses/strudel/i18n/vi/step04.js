// Tiếng Việt: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Một cái tên, nhiều bản thu",
    "summary": "Hi-hat của Mara nghe y hệt nhau ở mọi cú đánh. Cái tên hh là một danh sách bản thu có đánh số: một con số chọn một bản, và .bank() đổi cả máy trống.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*4\")"
      },
      "s0": {
        "label": "hh:0",
        "sub": "bản thu 1",
        "tag": "sample"
      },
      "s1": {
        "label": "hh:1",
        "sub": "bản thu 2",
        "tag": "sample"
      },
      "s2": {
        "label": "hh:2",
        "sub": "bản thu 3",
        "tag": "sample"
      },
      "s3": {
        "label": "hh:3",
        "sub": "bản thu 4",
        "tag": "sample"
      },
      "out": {
        "label": "Loa",
        "sub": "cùng một hi-hat, 4 lần",
        "tag": "âm thanh"
      },
      "bank": {
        "label": "bank + _ + tên",
        "sub": "hh thành RolandTR909_hh"
      }
    },
    "edges": {},
    "groups": {
      "list": "RolandTR909_hh · 4 bản thu"
    },
    "steps": [
      {
        "title": "Tên âm thanh là một danh sách",
        "text": [
          "Hi-hat TR909 của Mara, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, nghe giống hệt nhau ở mọi cú đánh. Nó phát một <b>sample</b>, tức một bản thu âm ngắn, bốn lần.",
          "Nhưng cái tên <code>hh</code> không chỉ tới một file. Nó chỉ tới một danh sách đánh số gồm 4 bản thu, và đến giờ cô mới chỉ nghe số 0."
        ],
        "metrics": [
          {
            "label": "Bản thu trong danh sách",
            "value": "4"
          },
          {
            "label": "Đã dùng",
            "value": "1"
          }
        ],
        "flows": [
          "hh",
          "hh:0"
        ]
      },
      {
        "title": "Dấu hai chấm và một con số chọn bản khác",
        "text": [
          "Cô viết <code>hh:2</code>. Phần sau dấu hai chấm là <b>số sample</b>: phát bản thu nào trong danh sách. Đếm bắt đầu từ 0, nên <code>hh:2</code> là bản thứ ba.",
          "Với <code>\"hh hh:2 hh hh:2\"</code>, hi-hat luân phiên giữa hai bản thu."
        ],
        "subs": {
          "pat": "s(\"hh hh:2 hh hh:2\")",
          "out": "hai hi-hat khác nhau"
        },
        "metrics": [
          {
            "label": "Bản thu trong danh sách",
            "value": "4"
          },
          {
            "label": "Đã dùng",
            "value": "2"
          }
        ],
        "flows": [
          "hh",
          null,
          "hh:2",
          null
        ]
      },
      {
        "title": "n() biến các con số thành pattern riêng",
        "text": [
          "Gõ <code>hh:</code> hết lần này đến lần khác thì dài dòng. Hàm <b>n</b> chỉ giữ các con số: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Bốn con số, bốn ô 0,5 s, bốn bản thu khác nhau. Các con số dùng được ngoặc vuông, dấu sao và ngoặc nhọn như mọi pattern."
        ],
        "takeaway": "s() chọn danh sách. n() chọn mục trong danh sách.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "bốn hi-hat khác nhau"
        },
        "metrics": [
          {
            "label": "Bản thu trong danh sách",
            "value": "4"
          },
          {
            "label": "Đã dùng",
            "value": "4"
          }
        ],
        "flows": [
          "n 0",
          null,
          "n 1",
          null,
          "n 2",
          null,
          "n 3",
          null
        ]
      },
      {
        "title": "Số vượt quá cuối danh sách thì quay lại đầu",
        "text": [
          "Nếu Mara đòi <code>n(\"4\")</code> thì sao? Danh sách kết thúc ở 3. Strudel không phàn nàn: con số <b>quay vòng</b> về đầu.",
          "Với 4 bản thu, 4 phát cùng file với 0, và 5 cùng file với 1."
        ],
        "subs": {
          "pat": "n(\"4\").s(\"hh\")",
          "out": "lại là hi-hat đầu tiên"
        },
        "metrics": [
          {
            "label": "Yêu cầu",
            "value": "n 4"
          },
          {
            "label": "Phát",
            "value": "hh:0"
          }
        ],
        "flows": [
          "n 4",
          "hh:0"
        ],
        "callout": "4 quay vòng về 0"
      },
      {
        "title": ".bank() đổi cả máy trống",
        "text": [
          "Danh sách này từ đâu ra? <code>.bank(\"RolandTR909\")</code> đặt tên máy và một dấu gạch dưới trước mọi tên âm thanh. <code>hh</code> thành <code>RolandTR909_hh</code>, và <code>bd</code> thành <code>RolandTR909_bd</code>.",
          "Một <b>bank</b> là bộ danh sách của một máy trống. Đổi đúng một từ đó là mọi tiếng trống trong pattern đổi theo."
        ],
        "takeaway": "Tên = danh sách nào. Số = bản thu nào. Bank = máy trống nào.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "bốn hi-hat TR909"
        },
        "metrics": [
          {
            "label": "hh",
            "value": "RolandTR909_hh"
          },
          {
            "label": "bd",
            "value": "RolandTR909_bd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Danh sách RolandTR909_hh có 4 bản thu. Mara phát n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Cú đánh thứ sáu (n = 5) phát bản thu nào?",
        "options": [
          "Bản thứ hai, giống n = 1",
          "Không bản nào: số vượt quá cuối danh sách thì im lặng",
          "Bản cuối cùng, giống n = 3",
          "Bản đầu tiên, giống n = 0"
        ],
        "why": "Số vượt quá cuối danh sách thì quay vòng. Với 4 bản thu, 4 giống 0 và 5 giống 1."
      },
      {
        "q": "Cô phát s(\"sd\").bank(\"RolandTR808\"). Tên đầy đủ của âm thanh mà Strudel tra là gì?",
        "options": [
          "RolandTR808_sd",
          "sd_RolandTR808",
          "RolandTR808:sd",
          "sd:808"
        ],
        "why": "bank đặt tên máy trống và một dấu gạch dưới trước tên âm thanh. Dấu hai chấm là để chọn số sample."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Sample được tải về ở lần phát đầu tiên",
    "summary": "Mara tung một drum break mới tinh trước khán giả và cú đánh đầu tiên im lặng. File âm thanh chỉ được tải ở lần dùng đầu tiên, nên cô học cách phát trước các âm thanh mới một lần, thật khẽ.",
    "nodes": {
      "editor": {
        "label": "Trình soạn code",
        "sub": "live trên sân khấu",
        "tag": "REPL"
      },
      "map": {
        "label": "Bản đồ sample",
        "sub": "chỉ có tên + URL"
      },
      "repo": {
        "label": "Repo GitHub",
        "sub": "tidalcycles/dirt-samples"
      },
      "cache": {
        "label": "Âm thanh đã tải",
        "sub": "breaks165, trong bộ nhớ",
        "tag": "cache"
      },
      "out": {
        "label": "Loa",
        "sub": "beat house",
        "tag": "âm thanh"
      }
    },
    "edges": {
      "e-m": "samples(…)",
      "m-r": "strudel.json",
      "e-o": "cú đánh",
      "r-c": "file âm thanh"
    },
    "steps": [
      {
        "title": "Lúc đầu, chỉ có một bản đồ được tải",
        "text": [
          "Trước set diễn, Mara thêm một thư viện: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel tải một file nhỏ từ repo đó, <code>strudel.json</code>.",
          "Đó là một <b>bản đồ sample</b>: danh sách tên âm thanh và URL của từng file âm thanh. Chưa có âm thanh nào được tải về."
        ],
        "metrics": [
          {
            "label": "Bản đồ đã tải",
            "value": "rồi"
          },
          {
            "label": "File âm thanh đã tải",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "strudel.json"
        ]
      },
      {
        "title": "Một âm thanh mới, ngay trước khán giả",
        "text": [
          "Mười phút sau khi bắt đầu, cô gõ <code>s(\"breaks165\")</code>, một drum break từ thư viện đó, rồi nhấn Ctrl+Enter.",
          "Strudel tìm thấy cái tên trong bản đồ và đến lúc này mới xin repo file âm thanh. Đây là <b>lazy loading</b> (tải lười): không gì được tải cho đến khi cần đến."
        ],
        "labels": {
          "e-m": "tra tên",
          "m-r": "tải về"
        },
        "metrics": [
          {
            "label": "File âm thanh đã tải",
            "value": "0"
          },
          {
            "label": "breaks165",
            "value": "đang tải"
          }
        ],
        "flows": [
          "breaks165?",
          "GET file"
        ]
      },
      {
        "title": "Cú đánh đầu tiên im lặng",
        "text": [
          "Đồng hồ không chờ việc tải. Giả sử file cần 0,8 s để về tới qua Wi-Fi của quán. Cú đánh đầu tiên của break đến hạn ngay lập tức, mà chưa có gì để phát.",
          "Đó là <b>cái bẫy cú đánh đầu tiên</b>: màn vào hoành tráng mà Mara đã tính lại thành một lỗ hổng trong nhạc."
        ],
        "subs": {
          "out": "có beat, chưa có break"
        },
        "metrics": [
          {
            "label": "Tải về",
            "value": "0,8 s"
          },
          {
            "label": "Cú đánh đầu",
            "value": "im lặng"
          }
        ],
        "flows": [
          "breaks165"
        ]
      },
      {
        "title": "Đã tải rồi thì ở lại luôn",
        "text": [
          "File về tới và Strudel giữ nó trong bộ nhớ. Từ cú đánh kế tiếp, break phát đúng lúc, lần nào cũng vậy.",
          "Mỗi âm thanh chỉ <b>tải một lần</b>. Chỉ lần dùng đầu tiên phải trả giá cho việc tải."
        ],
        "subs": {
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "File âm thanh đã tải",
            "value": "1"
          },
          {
            "label": "Các cú đánh sau",
            "value": "đúng lúc"
          }
        ],
        "flows": [
          null,
          "breaks165"
        ]
      },
      {
        "title": "Cách sửa: phát thật khẽ trước khi cần",
        "text": [
          "Vậy nên Mara làm một bước <b>khởi động</b>. Một phút trước màn vào, cô thêm break với <code>.gain(0.05)</code>, gần như im lặng. Việc tải diễn ra khi không ai để ý nghe.",
          "Đến lúc đó cô tăng gain lên. File đã nằm sẵn trong bộ nhớ, và cú đánh to đầu tiên vang lên đúng chỗ."
        ],
        "takeaway": "Một sample mới có thể lỡ cú đánh đầu tiên. Hãy kích nó một lần, thật khẽ, trước khoảnh khắc quan trọng.",
        "subs": {
          "cache": "breaks165, sẵn sàng sớm",
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "Gain khởi động",
            "value": "0.05"
          },
          {
            "label": "Cú đánh to đầu tiên",
            "value": "đúng lúc"
          }
        ],
        "flows": [
          "breaks165",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Set của Mara dùng một tiếng kick cô đã phát cả buổi tối và một sample giọng hát cô chưa kích lần nào. Cú đánh đầu tiên nào có nguy cơ im lặng?",
        "options": [
          "Giọng hát: file âm thanh của nó chỉ được tải khi phát lần đầu",
          "Tiếng kick: file dùng nhiều thì bị gỡ khỏi bộ nhớ",
          "Cả hai: cú đánh nào cũng tải lại file",
          "Không cái nào: mọi âm thanh được tải khi trang mở ra"
        ],
        "why": "Lúc đầu chỉ có bản đồ tên và URL được tải. Mỗi file âm thanh được tải ở lần dùng đầu tiên rồi được giữ lại, nên chỉ âm thanh chưa từng phát mới có nguy cơ."
      },
      {
        "q": "samples('github:tidalcycles/dirt-samples') tải gì về khi Mara chạy nó?",
        "options": [
          "Một file, strudel.json, nối tên âm thanh với URL của file âm thanh",
          "Mọi file âm thanh trong repo",
          "Chỉ những file âm thanh mà code của cô nhắc tới",
          "Không gì cả cho đến khi âm thanh đầu tiên được phát"
        ],
        "why": "samples() tải một bản đồ. Âm thanh đứng sau mỗi cái tên nằm lại trên máy chủ cho đến khi một pattern phát cái tên đó lần đầu."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Cắt một sample dài thành các mảnh chơi được",
    "summary": "Mara có một drum break thu sẵn và muốn lấy từ nó nhịp điệu của riêng mình. slice cắt bản thu thành 8 mảnh đánh số, và một pattern số phát chúng theo thứ tự mới.",
    "nodes": {
      "brk": {
        "label": "breaks165",
        "sub": "một bản thu trống dài",
        "tag": "sample"
      },
      "cut": {
        "label": ".slice(8, \"…\")",
        "sub": "cắt, rồi phát theo số",
        "tag": "hàm"
      },
      "b0": {
        "label": "0",
        "sub": "mảnh"
      },
      "b1": {
        "label": "1",
        "sub": "mảnh"
      },
      "b2": {
        "label": "2",
        "sub": "mảnh"
      },
      "b3": {
        "label": "3",
        "sub": "mảnh"
      },
      "b4": {
        "label": "4",
        "sub": "mảnh"
      },
      "b5": {
        "label": "5",
        "sub": "mảnh"
      },
      "b6": {
        "label": "6",
        "sub": "mảnh"
      },
      "b7": {
        "label": "7",
        "sub": "mảnh"
      },
      "c0": {
        "label": "0",
        "sub": "tại 0 s"
      },
      "c1": {
        "label": "3",
        "sub": "tại 0,25 s"
      },
      "c2": {
        "label": "2",
        "sub": "tại 0,5 s"
      },
      "c3": {
        "label": "1",
        "sub": "tại 0,75 s"
      },
      "c4": {
        "label": "4",
        "sub": "tại 1 s"
      },
      "c5": {
        "label": "7",
        "sub": "tại 1,25 s"
      },
      "c6": {
        "label": "6",
        "sub": "tại 1,5 s"
      },
      "c7": {
        "label": "5",
        "sub": "tại 1,75 s"
      },
      "tip": {
        "label": "Thứ tự là một pattern bình thường",
        "sub": "dấu lặng, ngoặc và * đều dùng được: \"0 ~ 0 3 [4 4] 7 6 ~\""
      }
    },
    "edges": {
      "b-c": "cắt làm 8"
    },
    "groups": {
      "gb": "bản thu, cắt thành 8 mảnh bằng nhau",
      "gc": "một chu kỳ = 2 s"
    },
    "steps": [
      {
        "title": "Một bản thu dài",
        "text": [
          "Từ thư viện sample, Mara tải <code>breaks165</code>, một <b>drum break</b>: một tay trống chơi trọn một pattern gồm kick, snare và hi-hat, thu lại thành một sample dài.",
          "<code>s(\"breaks165\")</code> phát bản thu đó từ đầu, mỗi chu kỳ một lần. Cô chỉ có thể nhận nguyên nhịp điệu của tay trống."
        ],
        "metrics": [
          {
            "label": "Số sample",
            "value": "1"
          },
          {
            "label": "Mảnh cô chơi được",
            "value": "1"
          }
        ]
      },
      {
        "title": "slice(8) cắt nó thành 8 mảnh",
        "text": [
          "Cô nối thêm <code>.slice(8, …)</code>. Đối số thứ nhất nói cắt thành bao nhiêu mảnh bằng nhau. Mỗi mảnh là một <b>slice</b>, và các slice được đánh số từ 0 đến 7.",
          "Slice 0 là một phần tám đầu tiên của bản thu, slice 7 là phần cuối."
        ],
        "metrics": [
          {
            "label": "Số mảnh",
            "value": "8"
          },
          {
            "label": "Đánh số",
            "value": "0 đến 7"
          }
        ]
      },
      {
        "title": "Một pattern số chọn thứ tự",
        "text": [
          "Đối số thứ hai là một pattern gồm các số slice: <code>\"0 3 2 1 4 7 6 5\"</code>. Đây là <b>thứ tự phát</b>.",
          "Tám con số chia nhau chu kỳ 2 s, nên có tám ô 0,25 s. Mỗi ô phát slice có số đứng ở đó."
        ],
        "metrics": [
          {
            "label": "Số ô mỗi chu kỳ",
            "value": "8"
          },
          {
            "label": "Mỗi ô",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Slice 1 và 3 đổi chỗ cho nhau",
        "text": [
          "Hãy theo dõi hai mảnh. Slice 3 giờ phát ở ô thứ hai, tại 0,25 s. Slice 1 phát ở ô thứ tư, tại 0,75 s. Chúng đã <b>đổi chỗ</b>.",
          "Slice 5 và 7 đổi chỗ theo cùng cách. Tiếng trống là của tay trống, nhưng nhịp điệu giờ là của Mara."
        ],
        "takeaway": "slice(8, \"…\"): cắt làm 8, rồi phát các mảnh theo thứ tự của các con số.",
        "metrics": [
          {
            "label": "Slice 3 phát tại",
            "value": "0,25 s"
          },
          {
            "label": "Slice 1 phát tại",
            "value": "0,75 s"
          }
        ],
        "flows": [
          "slice 3",
          "slice 1"
        ]
      },
      {
        "title": "Các con số là mini-notation",
        "text": [
          "Thứ tự được viết trong nháy kép, nên mọi thứ ở các bước trước đều dùng được ở đây: một số có thể lặp lại, một <code>~</code> để lại khoảng trống, ngoặc vuông nén hai slice vào một ô.",
          "Một bản thu đã thành một <b>bộ trống</b> nhỏ gồm 8 âm thanh mà Mara chơi theo số."
        ],
        "takeaway": "Một sample dài cộng với slice cho bạn các mảnh để xếp pattern như mọi âm thanh khác.",
        "metrics": [
          {
            "label": "Số sample",
            "value": "1"
          },
          {
            "label": "Mảnh cô chơi được",
            "value": "8"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara phát s(\"breaks165\").slice(4, \"3 2 1 0\"). Cô nghe thấy gì trong một chu kỳ?",
        "options": [
          "Bốn phần tư của break theo thứ tự ngược, còn bên trong mỗi phần tư vẫn phát xuôi",
          "Cả bản thu phát ngược, như băng quay ngược",
          "Chỉ phần tư cuối của break, bốn lần",
          "Break ở tốc độ gấp bốn"
        ],
        "why": "slice cắt sample thành các mảnh đánh số và pattern định thứ tự của chúng. Thứ tự đổi; âm thanh bên trong mỗi mảnh thì không."
      },
      {
        "q": "Ở nhịp độ mặc định (chu kỳ = 2 s), s(\"breaks165\").slice(8, \"0 0 0 0\") phát gì?",
        "options": [
          "Một phần tám đầu tiên của break bốn lần, cứ 0,5 s một lần",
          "Nửa đầu của break, vì có bốn mảnh được phát",
          "Một phần tám đầu tiên một lần, rồi im lặng",
          "Cả tám mảnh theo thứ tự, nhanh gấp đôi"
        ],
        "why": "Số thứ nhất là cắt thành bao nhiêu mảnh; pattern quyết định mảnh nào phát ở mỗi ô. Bốn mục nghĩa là bốn ô 0,5 s, tất cả đều phát slice 0."
      }
    ]
  }
});
