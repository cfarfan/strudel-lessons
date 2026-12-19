// Tiếng Việt: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Pattern trả lời các câu hỏi về thời gian",
    "summary": "Mara hình dung pattern của mình như một cuộn băng có đầu đọc. Nó là thứ khác: một quy tắc nói được chuyện gì xảy ra trong bất kỳ khoảng thời gian nào, không nhớ gì về chỗ nó đã ở.",
    "nodes": {
      "sched": {
        "label": "Scheduler",
        "sub": "đặt câu hỏi"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 [eb3 g3]\""
      },
      "h0": {
        "label": "c3",
        "sub": "0 → 1/2"
      },
      "h1": {
        "label": "eb3",
        "sub": "1/2 → 3/4"
      },
      "h2": {
        "label": "g3",
        "sub": "3/4 → 1"
      },
      "rule": {
        "label": "Không đầu đọc, không trí nhớ",
        "sub": "cùng câu hỏi luôn nhận cùng câu trả lời"
      }
    },
    "edges": {
      "q": "một khoảng thời gian"
    },
    "groups": {
      "g1": "câu trả lời"
    },
    "steps": [
      {
        "title": "Không phải cuộn băng",
        "text": [
          "Thật tự nhiên khi hình dung pattern của Mara như một cuộn băng: một danh sách nốt với một đầu đọc chạy dọc theo và nhớ mình đang ở đâu.",
          "Strudel chạy theo cách khác. Pattern là một <b>hàm của thời gian</b>: bạn đưa nó một khoảng thời gian, nó cho bạn biết chuyện gì xảy ra trong khoảng đó. Phải có thứ gì đó đặt câu hỏi, và đó là việc của scheduler (bộ lập lịch)."
        ]
      },
      {
        "title": "Câu hỏi: chuyện gì xảy ra từ chu kỳ 0 đến 1?",
        "text": [
          "Hãy hỏi pattern về chu kỳ đầu tiên. Nó trả lời bằng ba sự kiện. Strudel gọi một sự kiện là một <b>hap</b>.",
          "c3 lấp nửa đầu chu kỳ. Cặp ngoặc nén eb3 và g3 vào nửa sau, mỗi nốt một phần tư. Tính bằng giây: c3 dài 1 s, hai nốt kia mỗi nốt 0,5 s."
        ],
        "labels": {
          "q": "chu kỳ 0 đến 1?"
        },
        "metrics": [
          {
            "label": "Đã hỏi",
            "value": "chu kỳ 0 đến 1"
          },
          {
            "label": "Số hap trong câu trả lời",
            "value": "3"
          }
        ],
        "flows": [
          null,
          "3 hap"
        ]
      },
      {
        "title": "Hap là một giá trị có điểm đầu và điểm cuối",
        "text": [
          "Mỗi hap mang ba thứ: phát cái gì, bắt đầu khi nào, và kết thúc khi nào. Điểm đầu và điểm cuối hợp lại là <b>khoảng thời gian</b> của nó, đo bằng chu kỳ.",
          "Không có gì trong hap nói \"phát tôi sau cái trước\". Mỗi hap tự biết chỗ của mình trong thời gian."
        ],
        "metrics": [
          {
            "label": "c3",
            "value": "0 s đến 1 s"
          },
          {
            "label": "eb3",
            "value": "1 s đến 1,5 s"
          },
          {
            "label": "g3",
            "value": "1,5 s đến 2 s"
          }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Câu hỏi nhỏ hơn nhận câu trả lời nhỏ hơn",
        "text": [
          "Chỉ hỏi về nửa sau của chu kỳ, từ 1/2 đến 1. Câu trả lời chứa eb3 và g3. c3 không nằm trong khoảng đó, nên bị bỏ ra.",
          "Hỏi pattern về một khoảng thời gian gọi là một <b>truy vấn</b> (query). Khoảng đó có thể là cả một chu kỳ, nửa chu kỳ, hoặc vài mili giây."
        ],
        "labels": {
          "q": "chu kỳ 1/2 đến 1?"
        },
        "metrics": [
          {
            "label": "Đã hỏi",
            "value": "chu kỳ 1/2 đến 1"
          },
          {
            "label": "Số hap trong câu trả lời",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "2 hap"
        ]
      },
      {
        "title": "Chu kỳ 7 cũng dễ như chu kỳ 0",
        "text": [
          "Giờ hỏi về chu kỳ 7 đến 8, tức 14 giây sau khi nhạc bắt đầu. Pattern trả lời ngay: c3 từ 7 đến 7 1/2, eb3 đến 7 3/4, g3 đến 8.",
          "Nó không hề phát các chu kỳ 0 đến 6 trước. Nó tính câu trả lời từ các con số trong câu hỏi, như một công thức. Nó <b>không trạng thái</b> (stateless): nó không giữ vị trí nào."
        ],
        "takeaway": "Pattern không lưu vị trí. Khoảng thời gian nào cũng hỏi được, vào bất cứ lúc nào.",
        "subs": {
          "h0": "7 → 7 1/2",
          "h1": "7 1/2 → 7 3/4",
          "h2": "7 3/4 → 8"
        },
        "labels": {
          "q": "chu kỳ 7 đến 8?"
        },
        "metrics": [
          {
            "label": "Đã hỏi",
            "value": "chu kỳ 7 đến 8"
          },
          {
            "label": "Chu kỳ phải phát trước",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "3 hap"
        ]
      },
      {
        "title": "Cùng câu hỏi, cùng câu trả lời",
        "text": [
          "Vì pattern không nhớ gì, hỏi hai lần về cùng một khoảng thì nhận hai lần cùng những hap đó. Lập trình viên gọi thứ như vậy là một <b>hàm thuần túy</b> (pure function).",
          "Bạn đã gặp một hệ quả của điều này: may rủi lặp lại được, từng chu kỳ một. Bài sau cho thấy hệ quả lớn nhất: đổi code trong lúc nhạc đang phát."
        ],
        "takeaway": "Pattern = một hàm đi từ một khoảng thời gian tới các hap bên trong nó.",
        "labels": {
          "q": "khoảng thời gian bất kỳ"
        }
      }
    ],
    "quiz": [
      {
        "q": "Pattern \"bd sd\" được hỏi chuyện gì xảy ra từ chu kỳ 99 đến 100. Điều gì phải xảy ra trước?",
        "options": [
          "Không gì cả: nó tính thẳng câu trả lời (bd từ 99 đến 99 1/2, sd từ 99 1/2 đến 100)",
          "Nó phải phát qua các chu kỳ 0 đến 98 để tới vị trí đó",
          "Nó phải tra vị trí 99 trong một danh sách nốt đã lưu",
          "Nó phải chờ đến khi đồng hồ tới chu kỳ 99"
        ],
        "why": "Pattern là một hàm của thời gian và không giữ vị trí nào. Khoảng thời gian nào cũng hỏi thẳng được, và câu trả lời được tính từ chính khoảng đó."
      },
      {
        "q": "Pattern \"c3 eb3 g3 bb3\" được hỏi về khoảng từ 1/2 đến 1 của chu kỳ đầu tiên. Những hap nào có trong câu trả lời?",
        "options": [
          "g3 và bb3",
          "c3 và eb3",
          "Cả bốn nốt",
          "Chỉ bb3"
        ],
        "why": "Bốn nốt chia nhau chu kỳ, mỗi nốt một phần tư. Một truy vấn trả về các hap nằm trong khoảng được hỏi: g3 (1/2 đến 3/4) và bb3 (3/4 đến 1)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Vì sao bạn đổi được code giữa bài nhạc",
    "summary": "Mara mở bộ lọc của bass trong lúc nó đang phát và beat không hề vấp: một scheduler hỏi pattern hiện tại về 50 ms kế tiếp, hết lần này đến lần khác, và câu hỏi kế tiếp đơn giản là đi tới pattern mới.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "sửa live"
      },
      "editor": {
        "label": "Trình soạn code",
        "sub": "strudel.cc",
        "tag": "REPL"
      },
      "patA": {
        "label": "Pattern A",
        "sub": "bass với .lpf(800)"
      },
      "patB": {
        "label": "Pattern B",
        "sub": "bass với .lpf(2000)"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "hỏi mỗi 50 ms"
      },
      "out": {
        "label": "Loa",
        "sub": "câu bass",
        "tag": "âm thanh"
      }
    },
    "edges": {
      "m-e": "gõ",
      "e-a": "Ctrl+Enter",
      "qa": "50 ms kế tiếp?",
      "ha": "các hap",
      "s-o": "trước 0,1 s",
      "e-b": "Ctrl+Enter",
      "qb": "50 ms kế tiếp?",
      "hb": "các hap"
    },
    "steps": [
      {
        "title": "Câu đố",
        "text": [
          "Bass của Mara đang phát. Cô đổi <code>.lpf(800)</code> thành <code>.lpf(2000)</code>, nhấn Ctrl+Enter, và âm thanh mở ra. Beat không vấp, không phát lại từ đầu, không nhảy cóc.",
          "Một trình phát nhạc sẽ phải dừng file cũ và tải file mới. Strudel thì làm một <b>cập nhật liền mạch</b>. Bài trước đã chứa lý do: pattern không giữ vị trí nào."
        ]
      },
      {
        "title": "Scheduler hỏi mỗi 50 ms",
        "text": [
          "Pattern tự nó không tạo ra âm thanh. Một phần của Strudel gọi là <b>scheduler</b> chạy một đồng hồ và, cứ mỗi 50 mili giây, hỏi pattern hiện tại một câu: chuyện gì xảy ra trong lát thời gian nhỏ kế tiếp?",
          "Đó là 20 câu hỏi mỗi giây, và 40 câu cho mỗi chu kỳ 2 s. Mỗi câu trả lời là vài hap, nhiều khi không có hap nào."
        ],
        "metrics": [
          {
            "label": "Một câu hỏi mỗi",
            "value": "50 ms"
          },
          {
            "label": "Mỗi giây",
            "value": "20"
          },
          {
            "label": "Mỗi chu kỳ",
            "value": "40"
          }
        ]
      },
      {
        "title": "Hap được đặt lịch trước 0,1 s",
        "text": [
          "Scheduler giao từng hap cho bộ máy âm thanh kèm một thời điểm bắt đầu chính xác, khoảng 0,1 s trong tương lai. Khoảng đi trước này là <b>lookahead</b>.",
          "Nó cho trình duyệt thời gian chuẩn bị âm thanh, nên mọi nốt bắt đầu đúng lúc ngay cả khi máy tính đang bận."
        ],
        "metrics": [
          {
            "label": "Lookahead",
            "value": "0,1 s"
          }
        ]
      },
      {
        "title": "Ctrl+Enter dựng một pattern thứ hai",
        "text": [
          "Giờ Mara nhấn Ctrl+Enter. Strudel đọc lại code và dựng một pattern mới, B, với bộ lọc ở 2000 Hz.",
          "Không gì bị dừng. Trong khoảnh khắc này cả hai pattern cùng tồn tại, và scheduler chỉ còn một việc nhỏ: một cú <b>hoán đổi</b>. Nó ghi nhận rằng giờ B là pattern hiện tại."
        ],
        "labels": {
          "m-e": ".lpf(2000)"
        },
        "metrics": [
          {
            "label": "Pattern A",
            "value": "vẫn đang trả lời"
          },
          {
            "label": "Pattern B",
            "value": "sẵn sàng"
          }
        ]
      },
      {
        "title": "Câu hỏi kế tiếp đi tới B",
        "text": [
          "Nhiều nhất 50 ms sau scheduler lại hỏi, và câu hỏi này đi tới pattern B. Đồng hồ không dừng, nên câu hỏi vẫn là về đúng thời điểm của bài nhạc như khi nó dành cho A.",
          "B không có vị trí nào phải đuổi cho kịp. Nó trả lời thẳng cho <b>thời điểm trong chu kỳ</b> đó, và bass tiếp tục, sáng hơn."
        ],
        "takeaway": "Cùng đồng hồ, pattern mới. Không gì phát lại từ đầu.",
        "subs": {
          "out": "bass sáng hơn"
        },
        "labels": {
          "hb": "các hap, lpf 2000"
        },
        "metrics": [
          {
            "label": "Đồng hồ",
            "value": "chưa hề dừng"
          }
        ]
      },
      {
        "title": "Nghe được trong khoảng 0,15 s",
        "text": [
          "Cộng lại: nhiều nhất 50 ms cho đến câu hỏi kế tiếp, cộng 0,1 s lookahead. Thay đổi tới được loa trong khoảng 0,15 s.",
          "Độ trễ đó là <b>latency</b> của nhạc cụ. Nó chưa tới một phần ba của một phách 0,5 s, đủ ngắn để chơi bằng tai."
        ],
        "takeaway": "Scheduler hỏi pattern nào đang là hiện tại. Vì vậy bạn đổi được code giữa bài nhạc.",
        "metrics": [
          {
            "label": "Chờ một câu hỏi",
            "value": "≤ 50 ms"
          },
          {
            "label": "Lookahead",
            "value": "+ 100 ms"
          },
          {
            "label": "Nghe được trong",
            "value": "≈ 0,15 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara nhấn Ctrl+Enter giữa chu kỳ 12 với một pattern trống mới. Pattern mới bắt đầu từ đâu?",
        "options": [
          "Giữa chu kỳ 12, đúng chỗ bài nhạc đang ở",
          "Ở đầu chu kỳ 0 của riêng nó",
          "Ở đầu chu kỳ 13, sau khi pattern cũ xong",
          "Ở chỗ đầu đọc của pattern cũ được lưu lại"
        ],
        "why": "Đồng hồ vẫn chạy và câu hỏi kế tiếp, về lát thời gian hiện tại, đi tới pattern mới. Pattern không có vị trí của riêng nó, nên nó trả lời cho đúng thời điểm đó."
      },
      {
        "q": "Hãy tưởng tượng một scheduler chỉ hỏi mỗi 500 ms, với cùng lookahead 0,1 s. Phải chờ lâu nhất bao lâu thì nghe được một thay đổi?",
        "options": [
          "Khoảng 0,6 s",
          "Khoảng 0,15 s",
          "Khoảng 0,1 s",
          "Khoảng 0,5 s"
        ],
        "why": "Trường hợp xấu nhất, thay đổi tới ngay sau một câu hỏi: chờ trọn một khoảng (500 ms) cộng lookahead (100 ms). Strudel hỏi mỗi 50 ms để giữ con số này ở 0,15 s."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Mỗi lời gọi nối chuỗi thêm một trường vào sự kiện",
    "summary": "Mara nhìn vào bên trong một hap của câu bass và thấy một danh sách nhỏ có nhãn: mỗi lời gọi trong chuỗi đã ghi một mục, và bộ máy âm thanh đọc tất cả.",
    "nodes": {
      "cNote": {
        "label": "note",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "control"
      },
      "cS": {
        "label": "s",
        "sub": ".s(\"sawtooth\")",
        "tag": "control"
      },
      "cLpf": {
        "label": "lpf",
        "sub": ".lpf(800)",
        "tag": "control"
      },
      "fNote": {
        "label": "note: c2"
      },
      "fS": {
        "label": "s: sawtooth"
      },
      "fLpf": {
        "label": "cutoff: 800"
      },
      "eng": {
        "label": "Bộ máy âm thanh",
        "sub": "đọc mọi trường",
        "tag": "âm thanh"
      },
      "a0": {
        "label": "bd",
        "sub": "0 s"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "bd",
        "sub": "1 s"
      },
      "a3": {
        "label": "bd",
        "sub": "1,5 s"
      },
      "b0": {
        "label": "n: 0",
        "sub": "nửa đầu chu kỳ"
      },
      "b1": {
        "label": "n: 1",
        "sub": "nửa sau chu kỳ"
      },
      "c0": {
        "label": "s: bd, n: 0"
      },
      "c1": {
        "label": "s: bd, n: 0"
      },
      "c2": {
        "label": "s: bd, n: 1"
      },
      "c3": {
        "label": "s: bd, n: 1"
      }
    },
    "edges": {
      "n-f": "ghi",
      "s-f": "thêm",
      "l-f": "thêm",
      "f-e": "một object"
    },
    "groups": {
      "g1": "hap đầu tiên: 0 s đến 0,5 s"
    },
    "steps": [
      {
        "title": "Bên trong một hap có gì?",
        "text": [
          "Pattern trả lời bằng các hap, và mỗi hap có một khoảng thời gian và một <b>giá trị</b>. Mara nhìn vào giá trị của hap đầu tiên trong câu bass.",
          "Chỉ với <code>note(\"c2 c3 eb2 g2\")</code>, chu kỳ có 4 hap 0,5 s. Giá trị của hap đầu là một danh sách với đúng một mục có nhãn: note là c2."
        ],
        "metrics": [
          {
            "label": "Số hap mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "Số trường mỗi hap",
            "value": "1"
          }
        ]
      },
      {
        "title": ".s(\"sawtooth\") thêm trường thứ hai",
        "text": [
          "Lời gọi kế tiếp trong chuỗi không đổi thời điểm nào và không đổi nốt nào. Nó thêm một mục nữa vào mọi hap: s là sawtooth.",
          "Các hàm như note, s và lpf được gọi là <b>control</b>. Mỗi control ghi một trường có tên vào giá trị của hap."
        ],
        "metrics": [
          {
            "label": "Số hap mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "Số trường mỗi hap",
            "value": "2"
          }
        ]
      },
      {
        "title": ".lpf(800) thêm trường thứ ba",
        "text": [
          "Lời gọi bộ lọc cũng làm vậy. Một chi tiết: lpf lưu con số của nó dưới tên trường <b>cutoff</b>, tần số cắt của bộ lọc.",
          "Giờ hap đầu tiên chứa ba mục. Ba hap còn lại trông y vậy, với c3, eb2 và g2 làm note."
        ],
        "metrics": [
          {
            "label": "Số hap mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "Số trường mỗi hap",
            "value": "3"
          }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "Bộ máy âm thanh đọc các trường",
        "text": [
          "Khi hap đến hạn, scheduler giao object này cho <b>bộ máy âm thanh</b>. Nó đọc s để chọn âm thanh, note để lấy cao độ, cutoff cho bộ lọc.",
          "Bộ máy tra các trường theo tên. Vì vậy thứ tự các lời gọi hiệu ứng trong code không quan trọng: kết quả vẫn là cùng một object."
        ],
        "takeaway": "Một chuỗi control dựng một object cho mỗi hap. Bộ máy âm thanh đọc nó."
      },
      {
        "title": "Pattern đầu tiên định nhịp điệu",
        "text": [
          "Nếu hai control có nhịp điệu khác nhau thì sao? Trong <code>s(\"bd*4\").n(\"0 1\")</code>, cái đầu có 4 sự kiện, cái sau có 2.",
          "<b>Cấu trúc</b>, tức là khi nào mọi thứ xảy ra, đến từ pattern đầu tiên. Pattern sau chỉ thêm giá trị của nó vào từng cú đánh rơi vào bên trong nó: 4 cú đánh, với n là 0, 0, 1, 1."
        ],
        "takeaway": "Nhịp điệu từ pattern đầu tiên, các trường thêm từ phần còn lại.",
        "metrics": [
          {
            "label": "s(\"bd*4\")",
            "value": "4 sự kiện"
          },
          {
            "label": "n(\"0 1\")",
            "value": "2 sự kiện"
          },
          {
            "label": "Kết quả",
            "value": "4 cú đánh"
          }
        ],
        "flows": [
          "n: 0",
          null,
          "n: 1",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara phát s(\"hh*4\").gain(\"1 0.5\"). Cô nghe thấy gì trong một chu kỳ?",
        "options": [
          "4 tiếng hi-hat: hai tiếng ở gain 1, rồi hai tiếng ở gain 0.5",
          "2 tiếng hi-hat: một ở gain 1, một ở gain 0.5",
          "4 tiếng hi-hat, luân phiên gain 1 và 0.5",
          "6 tiếng hi-hat: 4 từ s và 2 từ gain"
        ],
        "why": "Nhịp điệu đến từ pattern đầu tiên: 4 tiếng hi-hat. gain chỉ thêm một trường vào mỗi tiếng. Các tiếng ở nửa đầu chu kỳ nhận 1, các tiếng ở nửa sau nhận 0.5."
      },
      {
        "q": "Giá trị của hap mà s(\"bd\").room(0.5) tạo ra là gì?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "Hai hap: { s: 'bd' } và { room: 0.5 }",
          "Một file âm thanh đã trộn sẵn reverb",
          "Chỉ { s: 'bd' }: hiệu ứng không được lưu trong hap"
        ],
        "why": "Mọi control trong chuỗi thêm một trường có tên vào cùng một object. Âm thanh được tạo ra sau, khi bộ máy âm thanh đọc object đó."
      }
    ]
  }
});
