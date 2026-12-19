// Tiếng Việt: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Low-pass filter khép cửa trước dải cao",
    "summary": "Bass sawtooth của Mara quá rè. Một con số, cutoff của low-pass filter, quyết định bao nhiêu phần dải cao lọt qua: từ bị nghẹt đến sáng.",
    "nodes": {
      "osc": {
        "label": "Bass sawtooth",
        "sub": "rất nhiều bội âm",
        "tag": "synth"
      },
      "lpf": {
        "label": "Low-pass filter",
        "sub": "cutoff: 800 Hz",
        "tag": "hiệu ứng"
      },
      "out": {
        "label": "Loa",
        "sub": "sáng và rè",
        "tag": "âm thanh"
      },
      "f1": {
        "label": "0–200",
        "sub": "to"
      },
      "f2": {
        "label": "200–400",
        "sub": "to"
      },
      "f3": {
        "label": "400–800",
        "sub": "to"
      },
      "f4": {
        "label": "800–2000",
        "sub": "to"
      },
      "f5": {
        "label": "2000–5000",
        "sub": "to"
      },
      "f6": {
        "label": "5000+",
        "sub": "to"
      }
    },
    "edges": {},
    "groups": {
      "spec": "những gì có trong âm thanh, từ trầm đến cao (Hz)"
    },
    "steps": [
      {
        "title": "Bass quá rè",
        "text": [
          "Bass sawtooth của Mara chơi các nốt trầm: c2 khoảng 65 Hz. Nhưng sawtooth còn mang các bội âm cao hơn nốt rất xa, lên tới hàng nghìn Hz.",
          "Dải cao đó chính là tiếng rè. Cả dải, từ trầm đến cao, gọi là <b>phổ</b> của âm thanh. Lúc này toàn bộ phổ tới được loa."
        ],
        "metrics": [
          {
            "label": "Nốt c2",
            "value": "65 Hz"
          },
          {
            "label": "Bội âm",
            "value": "tới 5000 Hz và hơn nữa"
          }
        ],
        "flows": [
          "dải trầm",
          "dải cao"
        ]
      },
      {
        "title": ".lpf(800) cho dải trầm đi qua",
        "text": [
          "Cô thêm <code>.lpf(800)</code>, một <b>low-pass filter</b> (bộ lọc thông thấp). Dải trầm đi qua nó. Mọi thứ trên 800 Hz bị vặn nhỏ, càng cao càng nhỏ.",
          "Nó như cánh cửa khép lại trước một căn phòng ồn: tiếng thình thịch vẫn lọt qua, tiếng xì xèo ở lại bên trong."
        ],
        "takeaway": "Con số là cutoff tính bằng Hz: dưới nó thì đi qua, trên nó thì nhỏ dần.",
        "subs": {
          "out": "ấm, bớt rè",
          "f1": "đi qua",
          "f2": "đi qua",
          "f3": "đi qua",
          "f4": "bị vặn nhỏ",
          "f5": "bị vặn nhỏ",
          "f6": "bị vặn nhỏ"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "800 Hz"
          },
          {
            "label": "Âm thanh",
            "value": "ấm"
          }
        ],
        "flows": [
          "dải trầm",
          "dải cao",
          "dải trầm"
        ]
      },
      {
        "title": "200: cửa đóng kín",
        "text": [
          "Cô hạ <b>cutoff</b> xuống 200: <code>.lpf(200)</code>. Giờ chỉ phần trầm nhất lọt qua.",
          "Bass thành một tiếng ù đục, nghẹt. Nghe như đứng ngoài câu lạc bộ khi cửa đóng: bạn cảm thấy bass và không nghe gì khác."
        ],
        "subs": {
          "lpf": "cutoff: 200 Hz",
          "out": "nghẹt",
          "f2": "bị vặn nhỏ",
          "f3": "bị vặn nhỏ"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "200 Hz"
          },
          {
            "label": "Âm thanh",
            "value": "nghẹt"
          }
        ],
        "flows": [
          "trầm sâu"
        ]
      },
      {
        "title": "5000: cửa mở toang",
        "text": [
          "Giờ làm ngược lại: <code>.lpf(5000)</code>. Gần như cả phổ đi qua và bass lại <b>sáng</b>, rè gần bằng lúc không có bộ lọc nào.",
          "Số thấp, âm tối. Số cao, âm sáng. Mara quay về 800 để có tiếng bass ấm."
        ],
        "subs": {
          "lpf": "cutoff: 5000 Hz",
          "out": "sáng",
          "f2": "đi qua",
          "f3": "đi qua",
          "f4": "đi qua",
          "f5": "đi qua"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "5000 Hz"
          },
          {
            "label": "Âm thanh",
            "value": "sáng"
          }
        ],
        "flows": [
          "dải trầm",
          "dải cao"
        ]
      },
      {
        "title": "Cutoff có thể là một pattern",
        "text": [
          "Con số cũng có thể là mini-notation. <code>.lpf(\"&lt;400 2000&gt;\")</code> cho mỗi chu kỳ một cutoff: 2 s tối ở 400, rồi 2 s sáng hơn ở 2000.",
          "Cánh cửa tự mở rồi khép mỗi 4 s. Đây là <b>bộ lọc chuyển động</b> đầu tiên của Mara, âm thanh của một đoạn build-up."
        ],
        "takeaway": "Cutoff thấp = tối, cutoff cao = sáng, và cutoff có thể đổi theo thời gian.",
        "subs": {
          "lpf": "400, rồi 2000 Hz",
          "out": "tối, rồi sáng",
          "f3": "bật rồi tắt",
          "f4": "bật rồi tắt",
          "f5": "bị vặn nhỏ"
        },
        "metrics": [
          {
            "label": "Chu kỳ 1",
            "value": "400 Hz"
          },
          {
            "label": "Chu kỳ 2",
            "value": "2000 Hz"
          },
          {
            "label": "Lặp lại mỗi",
            "value": "4 s"
          }
        ],
        "flows": [
          "400",
          "2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara đặt .lpf(300) lên hi-hat: s(\"hh*8\").lpf(300). Hi-hat gần như toàn tần số cao. Chuyện gì xảy ra?",
        "options": [
          "Hi-hat gần như biến mất: rất ít âm thanh của nó nằm dưới 300 Hz",
          "Hi-hat sáng hơn và sắc hơn",
          "Không gì đổi, vì bộ lọc chỉ chạy với synth",
          "Hi-hat phát ở cao độ thấp hơn"
        ],
        "why": "Low-pass filter vặn nhỏ những gì nằm trên cutoff. Một âm thanh gần như nằm trọn trên 300 Hz thì còn lại rất ít. Bộ lọc chạy với cả sample lẫn synth, và nó không đổi cao độ."
      },
      {
        "q": "Bass của cô có .lpf(\"<300 3000>\") và một chu kỳ dài 2 s. Cô nghe thấy gì?",
        "options": [
          "Một chu kỳ nghẹt, rồi một chu kỳ sáng, thay phiên nhau",
          "Một lượt quét mượt từ 300 đến 3000 Hz trong mỗi chu kỳ",
          "Từng nốt đổi qua lại giữa nghẹt và sáng"
        ],
        "why": "Ngoặc nhọn cho mỗi chu kỳ một giá trị, nên cutoff là 300 trong 2 s và 3000 trong 2 s kế tiếp. Sự thay đổi là một bước nhảy, không phải trượt dần."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Bạn chọn hiệu ứng, Strudel chọn thứ tự",
    "summary": "Mara nối ba hiệu ứng lên bass và tự hỏi thứ tự của chúng có quan trọng không. Không: Strudel luôn chạy chúng theo thứ tự của riêng nó, và mỗi hiệu ứng chỉ dùng được một lần.",
    "nodes": {
      "ca": {
        "label": "Mara viết",
        "sub": ".pan(0).lpf(800).gain(.8)",
        "tag": "REPL"
      },
      "card": {
        "label": "Thiết lập của một nốt",
        "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
        "tag": "giá trị"
      },
      "cb": {
        "label": "Viết ngược lại",
        "sub": ".gain(.8).lpf(800).pan(0)",
        "tag": "REPL"
      },
      "osc": {
        "label": "Bass",
        "sub": "sawtooth",
        "tag": "synth"
      },
      "gain": {
        "label": "gain",
        "sub": "0.8"
      },
      "lpf": {
        "label": "lpf",
        "sub": "800 Hz"
      },
      "dist": {
        "label": "distort",
        "sub": "không dùng"
      },
      "pan": {
        "label": "pan",
        "sub": "0 = trái"
      },
      "out": {
        "label": "Loa",
        "sub": "bên trái",
        "tag": "âm thanh"
      }
    },
    "edges": {},
    "groups": {
      "chain": "thứ tự của Strudel"
    },
    "steps": [
      {
        "title": "Ba hiệu ứng, viết theo lúc nghĩ ra",
        "text": [
          "Mara nặn tiếng bass bằng ba <b>hiệu ứng</b>: <code>.pan(0)</code> đưa nó sang loa trái, <code>.lpf(800)</code> bỏ tiếng rè, <code>.gain(.8)</code> vặn nhỏ nó một chút.",
          "Cô viết pan trước. Vậy âm thanh có đi qua pan trước không? Thứ tự khác thì nghe có khác không?"
        ],
        "metrics": [
          {
            "label": "Số hiệu ứng",
            "value": "3"
          },
          {
            "label": "Thứ tự viết",
            "value": "pan, lpf, gain"
          }
        ],
        "flows": [
          "thứ tự nào?"
        ]
      },
      {
        "title": "Strudel có thứ tự của riêng nó",
        "text": [
          "Không. Bên trong Strudel, các hiệu ứng nằm thành một hàng cố định, gọi là <b>chuỗi tín hiệu</b>, và mọi âm thanh đi qua nó từ trái sang phải: gain trước, rồi lpf, và pan ở gần cuối.",
          "Những hiệu ứng cô không yêu cầu, như distort, bị bỏ qua."
        ],
        "metrics": [
          {
            "label": "Thứ tự viết",
            "value": "pan, lpf, gain"
          },
          {
            "label": "Thứ tự phát",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "bass",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Viết ngược, nghe vẫn vậy",
        "text": [
          "Cô thử viết ngược lại: <code>.gain(.8).lpf(800).pan(0)</code>. Cả hai dòng đều dẫn vào cùng một chuỗi, ở cùng một chỗ.",
          "Hai phiên bản nghe <b>giống hệt nhau</b>. Cô có thể viết hiệu ứng theo thứ tự nào dễ đọc nhất."
        ],
        "takeaway": "Thứ tự bạn viết hiệu ứng không làm đổi âm thanh.",
        "metrics": [
          {
            "label": "Phiên bản 1",
            "value": "gain, lpf, pan"
          },
          {
            "label": "Phiên bản 2",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "pan, lpf, gain",
          "gain, lpf, pan"
        ]
      },
      {
        "title": "Vì sao: mỗi lời gọi chỉ điền một giá trị",
        "text": [
          "<code>.lpf(800)</code> không lọc gì ngay tại chỗ. Nó ghi một <b>thiết lập</b> lên nốt: cutoff = 800. <code>.gain(.8)</code> ghi gain = 0.8, và cứ thế.",
          "Ba thiết lập trên một tấm thẻ thì xếp thứ tự nào cũng là tấm thẻ đó. Chuỗi tín hiệu đọc tấm thẻ sau, theo thứ tự của riêng nó."
        ],
        "metrics": [
          {
            "label": "Thiết lập trên nốt",
            "value": "3"
          },
          {
            "label": "Số ô mỗi hiệu ứng",
            "value": "1"
          }
        ],
        "flows": [
          "3 giá trị",
          "3 giá trị",
          "cutoff 800"
        ]
      },
      {
        "title": "Cái bẫy: lpf thứ hai thay thế cái thứ nhất",
        "text": [
          "Mara muốn lọc, làm méo tiếng, rồi lọc lần nữa: <code>.lpf(200).distort(3).lpf(2000)</code>. Nhưng nốt chỉ có <b>một ô</b> cho cutoff.",
          "Số 2000 ghi đè lên số 200. Chuỗi tín hiệu lọc một lần, ở 2000 Hz, rồi làm méo. Mỗi hiệu ứng chạy một lần cho mỗi pattern."
        ],
        "takeaway": "Bạn chọn hiệu ứng và giá trị của chúng. Strudel định thứ tự, và mỗi hiệu ứng chỉ tính một lần.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "không dùng",
          "pan": "không dùng",
          "out": "một bộ lọc"
        },
        "metrics": [
          {
            "label": ".lpf(200)",
            "value": "bị ghi đè"
          },
          {
            "label": "Bộ lọc được áp dụng",
            "value": "1, không phải 2"
          }
        ],
        "flows": [
          "200, 2000",
          "cutoff 2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "s(\"hh*8\").pan(1).gain(.5) và s(\"hh*8\").gain(.5).pan(1) nghe có khác nhau không?",
        "options": [
          "Không: Strudel áp dụng gain trước pan ở cả hai",
          "Có: cái đầu pan trước rồi mới vặn nhỏ âm lượng",
          "Có: chỉ hiệu ứng viết cuối cùng được áp dụng"
        ],
        "why": "Mỗi lời gọi chỉ lưu một giá trị lên sự kiện. Sau đó chuỗi tín hiệu chạy theo thứ tự cố định của riêng nó, trong đó gain đứng trước pan."
      },
      {
        "q": "Mara viết s(\"bd*4\").gain(.5).gain(1). Tiếng trống bass to cỡ nào?",
        "options": [
          "Gain 1: giá trị thứ hai thay thế giá trị thứ nhất",
          "Gain 0.5: giá trị thứ nhất thắng",
          "Gain 1.5: hai giá trị được cộng lại"
        ],
        "why": "Mỗi hiệu ứng có một ô. Gọi cùng một hiệu ứng hai lần trong một pattern thì ghi đè giá trị trước."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay và reverb là những căn phòng dùng chung",
    "summary": "Mara cho giai điệu một sảnh lớn và cho trống một căn phòng nhỏ, và một bên bị thua: reverb và delay được dùng chung bởi mọi pattern trên cùng một orbit.",
    "nodes": {
      "mel": {
        "label": "Giai điệu",
        "sub": ".room(.8).roomsize(8)",
        "tag": "pattern"
      },
      "drums": {
        "label": "Trống",
        "sub": ".room(.2).roomsize(1)",
        "tag": "pattern"
      },
      "rev1": {
        "label": "Reverb",
        "sub": "size 8: một sảnh lớn",
        "tag": "hiệu ứng"
      },
      "del1": {
        "label": "Delay",
        "sub": "tiếng vọng",
        "tag": "hiệu ứng"
      },
      "rev2": {
        "label": "Reverb",
        "sub": "size 1: một phòng nhỏ",
        "tag": "hiệu ứng"
      },
      "del2": {
        "label": "Delay",
        "sub": "còn trống",
        "tag": "hiệu ứng"
      },
      "out": {
        "label": "Loa",
        "sub": "giai điệu trong sảnh",
        "tag": "âm thanh"
      }
    },
    "edges": {},
    "groups": {
      "o1": "orbit 1 (mặc định)",
      "o2": "orbit 2"
    },
    "steps": [
      {
        "title": "Một sảnh lớn cho giai điệu",
        "text": [
          "Mara muốn giai điệu piano của mình bay bổng. <code>.room(.8)</code> gửi nó vào một <b>reverb</b>, tức âm thanh của một căn phòng, và <code>.roomsize(8)</code> biến căn phòng đó thành một sảnh lớn.",
          "<code>.delay(.5)</code> còn gửi nó vào một delay, thứ lặp lại nó thành các tiếng vọng."
        ],
        "metrics": [
          {
            "label": "room",
            "value": "0.8"
          },
          {
            "label": "roomsize",
            "value": "8"
          },
          {
            "label": "delay",
            "value": "0.5"
          }
        ],
        "flows": [
          "gửi .8",
          "gửi .5",
          "sảnh",
          "tiếng vọng"
        ]
      },
      {
        "title": "Chúng sống bên ngoài pattern",
        "text": [
          "Bộ lọc thuộc về một pattern. Reverb và delay thì không: Strudel giữ mỗi loại một cái trong một chiếc hộp gọi là <b>orbit</b>, và mọi pattern đều bắt đầu ở orbit 1.",
          "Pattern chỉ quyết định gửi bao nhiêu phần của mình vào: 0.8 cho reverb, 0.5 cho delay."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Pattern trên đó",
            "value": "1"
          }
        ],
        "flows": [
          "gửi .8",
          "gửi .5"
        ]
      },
      {
        "title": "Trống bước vào cùng căn phòng",
        "text": [
          "Với trống, Mara muốn điều ngược lại: một chút cảm giác của căn phòng nhỏ, gọn. Cô viết <code>.room(.2).roomsize(1)</code>.",
          "Trống cũng ở orbit 1. Âm thanh của chúng, và mong muốn size 1 của chúng, đi vào <b>cùng cái reverb</b> mà giai điệu đang dùng."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Pattern trên đó",
            "value": "2"
          }
        ],
        "flows": [
          "size 8",
          "size 1"
        ]
      },
      {
        "title": "Cái bẫy: một căn phòng không thể có hai kích cỡ",
        "text": [
          "Gửi bao nhiêu là lựa chọn riêng của từng pattern. Kích cỡ căn phòng thì không: một reverb có <b>một kích cỡ</b>.",
          "Giai điệu đòi 8 còn trống đòi 1. Không thể chiều cả hai, và kết quả khó đoán: sảnh lớn có thể sụp, hoặc trống có thể chìm nghỉm trong đó."
        ],
        "subs": {
          "rev1": "size 8 hay size 1?",
          "out": "một bên thua"
        },
        "metrics": [
          {
            "label": "Kích cỡ được đòi",
            "value": "8 và 1"
          },
          {
            "label": "Số reverb",
            "value": "1"
          }
        ],
        "flows": [
          "size 8",
          "size 1",
          "?"
        ]
      },
      {
        "title": ".orbit(2): một căn phòng riêng",
        "text": [
          "Mara thêm <code>.orbit(2)</code> vào trống. Việc đó chuyển trống sang một orbit thứ hai, với <b>reverb và delay của riêng nó</b>.",
          "Giờ giai điệu giữ sảnh lớn size 8 ở orbit 1, còn trống có căn phòng nhỏ size 1 ở orbit 2."
        ],
        "takeaway": "Mỗi orbit một reverb và một delay. Thiết lập khác nhau thì cần orbit khác nhau.",
        "subs": {
          "rev1": "size 8: một sảnh lớn",
          "out": "sảnh lớn + trống gọn",
          "drums": "giờ có .orbit(2)"
        },
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "giai điệu, size 8"
          },
          {
            "label": "Orbit 2",
            "value": "trống, size 1"
          }
        ],
        "flows": [
          "size 8",
          "size 1",
          "sảnh",
          "phòng nhỏ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara phát ba pattern bằng $: và không cái nào có .orbit(). Cả ba đều dùng .room(). Có bao nhiêu reverb đang chạy?",
        "options": [
          "Một, dùng chung cho cả ba",
          "Ba, mỗi pattern một cái",
          "Không cái nào cho đến khi cô thêm .orbit(1)"
        ],
        "why": "Mọi pattern đều bắt đầu ở orbit 1, và một orbit có đúng một reverb và một delay. Cả ba pattern đều gửi vào cùng một cái."
      },
      {
        "q": "Bass của cô có .delay(\".5:.25\") và hi-hat có .delay(\".5:.125\"): hai thời gian vọng khác nhau. Tiếng vọng nghe sai. Sửa bằng cách nào?",
        "options": [
          "Thêm .orbit(2) vào một trong hai pattern",
          "Tăng mức delay của cả hai lên 1",
          "Viết .delay() trước các hiệu ứng khác"
        ],
        "why": "Cả hai pattern dùng chung một delay của orbit 1, mà một delay chỉ có một thời gian vọng. Chuyển một pattern sang orbit khác là cho nó một delay riêng."
      }
    ]
  }
});
