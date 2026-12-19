// Tiếng Việt: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Nhìn thấy thứ bạn nghe",
    "summary": "Ba pattern phát cùng lúc và một trong số đó nghe chói. Mara dùng highlight, pianoroll, scope và màu sắc để thấy dòng nào đang tạo ra âm thanh nào.",
    "nodes": {
      "drums": {
        "label": "Trống",
        "sub": "s(\"bd*4, [~ cp]*2\")"
      },
      "bass": {
        "label": "Bass",
        "sub": "note(\"c2 c3 eb2 g2\")"
      },
      "mel": {
        "label": "Giai điệu",
        "sub": "n(\"0 2 4 7\")"
      },
      "b0": {
        "label": "c2"
      },
      "b1": {
        "label": "c3"
      },
      "b2": {
        "label": "eb2"
      },
      "b3": {
        "label": "g2"
      },
      "m0": {
        "label": "0"
      },
      "m1": {
        "label": "2"
      },
      "m2": {
        "label": "4"
      },
      "m3": {
        "label": "7"
      },
      "scope": {
        "label": "Scope",
        "sub": "dạng sóng của bass",
        "tag": "hình vẽ"
      },
      "roll": {
        "label": "Pianoroll",
        "sub": "các nốt giai điệu",
        "tag": "hình vẽ"
      },
      "out": {
        "label": "Loa",
        "sub": "bản mix",
        "tag": "âm thanh"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Ba dòng, một âm thanh trộn chung",
        "text": [
          "Mara đang chạy trống, bass và giai điệu. Có gì đó trong bản mix nghe chói, mà loa đưa cho cô cả ba pattern thành một âm thanh.",
          "Trên sân khấu cô chỉ có vài giây để tìm ra dòng có lỗi. Strudel giúp bằng <b>phản hồi hình ảnh</b>: những cách để thấy trên màn hình mỗi pattern đang làm gì ngay lúc này."
        ],
        "metrics": [
          {
            "label": "Pattern đang phát",
            "value": "3"
          },
          {
            "label": "Cái nghe chói",
            "value": "?"
          }
        ],
        "flows": [
          "trống",
          "bass",
          "giai điệu"
        ]
      },
      {
        "title": "Trình soạn code làm sáng thứ đang vang",
        "text": [
          "Công cụ đầu tiên luôn bật. Khi một pattern phát, trình soạn code viền quanh phần của mỗi chuỗi trong dấu nháy đang vang lên vào lúc đó. Đây là <b>highlight</b> (tô sáng).",
          "Nửa giây sau đầu chu kỳ, đường viền nằm trên <code>c3</code> ở bass và trên <code>2</code> ở giai điệu. Nó nhảy theo đúng nhịp nhạc."
        ],
        "metrics": [
          {
            "label": "Thời gian trong chu kỳ",
            "value": "0,5 s"
          },
          {
            "label": "Bass phát",
            "value": "c3"
          },
          {
            "label": "Giai điệu phát",
            "value": "2 = eb"
          }
        ]
      },
      {
        "title": "._pianoroll() vẽ các nốt",
        "text": [
          "Mara thêm <code>._pianoroll()</code> vào giai điệu. Một hình vẽ nhỏ hiện ra ngay dưới pattern đó trong code: thời gian chạy từ trái sang phải, nốt cao hơn nằm cao hơn. Bức hình đó là một <b>pianoroll</b>.",
          "Dấu gạch dưới nghĩa là \"vẽ ở đây, bên trong code\". Không có nó, <code>.pianoroll()</code> vẽ lên nền trang."
        ]
      },
      {
        "title": "._scope() vẽ sóng âm",
        "text": [
          "Ở bass cô thêm <code>._scope()</code>. Một <b>scope</b> cho thấy dạng sóng của riêng pattern đó: hình dạng thật của âm thanh đang đi tới loa.",
          "Bass sawtooth vẽ ra một hàng răng nhọn. Pianoroll cho bạn biết nốt nào đang phát. Scope cho bạn biết chúng nghe ra sao."
        ]
      },
      {
        "title": ".color() phân biệt các pattern",
        "text": [
          "Với ba pattern, các đường viền và hình vẽ trông giống nhau. <code>.color(\"cyan\")</code> ở bass và <code>.color(\"magenta\")</code> ở giai điệu cho mỗi pattern một <b>màu</b> riêng cho highlight và hình vẽ của nó.",
          "Hãy viết <code>.color()</code> trước lời gọi vẽ, để hình vẽ nhận được màu."
        ],
        "subs": {
          "scope": "bass: cyan",
          "roll": "giai điệu: magenta"
        },
        "metrics": [
          {
            "label": "Bass",
            "value": "cyan"
          },
          {
            "label": "Giai điệu",
            "value": "magenta"
          }
        ]
      },
      {
        "title": "Tìm ra rồi: là bass",
        "text": [
          "Giờ Mara lắng nghe âm thanh chói và quan sát. Pianoroll của giai điệu không cho thấy gì lạ. Scope của bass cho thấy những chiếc răng cao, nhọn ở mọi nốt. Giai điệu và trống vô tội.",
          "Cô hạ con số trong <code>.lpf(3000)</code> xuống 800 trên đúng dòng đó và nhấn Ctrl+Enter. Người biểu diễn gọi việc này là <b>đọc màn hình</b>."
        ],
        "takeaway": "Highlight cho thấy khi nào, pianoroll cho thấy nốt nào, scope cho thấy âm thanh, màu cho thấy của ai.",
        "subs": {
          "bass": "quá sáng",
          "out": "đã sửa"
        },
        "metrics": [
          {
            "label": "Cái nghe chói",
            "value": "bass"
          },
          {
            "label": "Cách sửa",
            "value": "1 lần sửa"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara muốn chỉ thấy các nốt của pattern bass, vẽ ngay dưới pattern đó trong code. Cô thêm gì vào nó?",
        "options": [
          "._pianoroll()",
          ".pianoroll()",
          "._scope()",
          ".color(\"cyan\")"
        ],
        "why": "Pianoroll vẽ các nốt. Biến thể có dấu gạch dưới vẽ bên trong code, dưới pattern mà nó gắn vào. Không có dấu gạch dưới thì hình vẽ ra nền trang."
      },
      {
        "q": "Một tiếng clap trong bản mix quá to và có bốn pattern đang phát. Cách nhanh nhất để tìm ra dòng tạo ra nó mà không đổi nhạc là gì?",
        "options": [
          "Quan sát phần code nào sáng lên mỗi khi tiếng clap vang",
          "Nhấn Ctrl+. rồi phát từng pattern một",
          "Thêm ._scope() vào mọi pattern và so các hình dạng",
          "Xóa dần các dòng cho đến khi hết tiếng clap"
        ],
        "why": "Trình soạn code tô sáng phần mini-notation đang vang lên ngay lúc này. Nó luôn bật, không cần thêm code và không làm gián đoạn nhạc."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Một set live là những nước đi nhỏ, từng cái một",
    "summary": "Mara diễn set 20 phút của mình với ba dòng code và vài chỉnh sửa tí hon: đưa một phần vào, mở bộ lọc, tắt tiếng một phần, và dừng. Mỗi Ctrl+Enter một thay đổi thì lỗi nào cũng dễ hoàn tác.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "một lần sửa"
      },
      "editor": {
        "label": "Trình soạn code",
        "sub": "3 dòng code",
        "tag": "REPL"
      },
      "drums": {
        "label": "Trống",
        "sub": "_$: tắt tiếng"
      },
      "bass": {
        "label": "Bass",
        "sub": "_$: tắt tiếng"
      },
      "mel": {
        "label": "Giai điệu",
        "sub": "$: piano, C thứ"
      },
      "out": {
        "label": "Loa",
        "sub": "khán phòng",
        "tag": "âm thanh"
      },
      "undo": {
        "label": "Nghe sai?",
        "sub": "Ctrl+Z, rồi Ctrl+Enter: phiên bản trước trở lại"
      },
      "recap": {
        "label": "Giờ bạn có thể",
        "sub": "viết pattern · chọn âm thanh và nốt · nặn chúng bằng hiệu ứng · biến đổi chúng · đổi tất cả khi đang live"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Cả set nằm vừa một màn hình",
        "text": [
          "20 phút tối nay là ba dòng: trống, bass và giai điệu, tất cả ở giọng C thứ. Mara không viết nhạc mới trên sân khấu. Cô lái những gì đã có sẵn.",
          "Cô bắt đầu với trống và bass bị tắt tiếng bằng <code>_$:</code> và chỉ có giai điệu piano đang phát. Kế hoạch của cô là một danh sách các chỉnh sửa nhỏ, mỗi cái là một <b>nước đi</b>."
        ],
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "0:00"
          },
          {
            "label": "Phần đang phát",
            "value": "1 trong 3"
          }
        ],
        "flows": [
          null,
          "giai điệu"
        ]
      },
      {
        "title": "Nước đi 1: đưa trống vào",
        "text": [
          "Ở phút thứ 2 cô xóa một ký tự, dấu gạch dưới trước dòng trống, rồi nhấn Ctrl+Enter.",
          "Trong khoảng 0,15 s, kick, clap và hi-hat nhập cuộc, đúng nhịp với giai điệu. Biến <code>_$:</code> thành <code>$:</code> là một cú <b>bật tiếng</b> (unmute): nước đi nhỏ nhất có thể."
        ],
        "subs": {
          "drums": "$: bộ trống TR-909"
        },
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "2:00"
          },
          {
            "label": "Phần đang phát",
            "value": "2 trong 3"
          }
        ],
        "flows": [
          "xóa _",
          null,
          "trống"
        ]
      },
      {
        "title": "Nước đi 2: thêm bass",
        "text": [
          "Ở phút thứ 5 cô làm y vậy ở dòng thứ hai. Bass sawtooth đi vào dưới một low-pass filter ở 800 Hz, nên nghe tối và tròn.",
          "Giờ cả ba phần đều phát. Một phần chồng lên phần khác là một <b>lớp</b>, và thêm từng lớp một là cách một set lớn dần."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 800"
        },
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "5:00"
          },
          {
            "label": "Phần đang phát",
            "value": "3 trong 3"
          }
        ],
        "flows": [
          "xóa _",
          null,
          "bass"
        ]
      },
      {
        "title": "Nước đi 3: mở bộ lọc",
        "text": [
          "Ở phút thứ 9 khán phòng cần thêm năng lượng. Cô đổi một con số: <code>.lpf(800)</code> thành <code>.lpf(2000)</code>.",
          "Không phần mới, không nốt mới. Bass chỉ sáng hơn, và ai cũng cảm thấy sự bốc lên. Đổi một giá trị của pattern đang chạy là một cú <b>tinh chỉnh</b> (tweak)."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 2000"
        },
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "9:00"
          },
          {
            "label": "Bộ lọc bass",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "800 → 2000",
          null,
          "sáng hơn"
        ]
      },
      {
        "title": "Nước đi 4: tắt tiếng một phần",
        "text": [
          "Ở phút thứ 13 cô gõ lại dấu gạch dưới trước dòng trống. Beat rút đi, còn bass và giai điệu lơ lửng một mình.",
          "Quãng lặng này là một đoạn <b>breakdown</b>. Lấy đi một phần cũng mạnh như thêm một phần, và dòng đó vẫn nằm trong trình soạn code, sẵn sàng quay lại."
        ],
        "subs": {
          "drums": "_$: tắt tiếng"
        },
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "13:00"
          },
          {
            "label": "Phần đang phát",
            "value": "2 trong 3"
          }
        ],
        "flows": [
          "gõ _",
          null,
          null,
          null
        ]
      },
      {
        "title": "Nước đi 5: mỗi Ctrl+Enter một thay đổi",
        "text": [
          "Ở phút thứ 16 cô thử <code>C4:major</code> cho giai điệu. Nó chọi ngay: giờ giai điệu có nốt e, còn câu bass có eb.",
          "Vì đó là thay đổi duy nhất của cô, cách sửa rất rõ: Ctrl+Z, Ctrl+Enter, và phiên bản cũ trở lại. Thói quen này là <b>lưới an toàn</b> của cô."
        ],
        "takeaway": "Một thay đổi, Ctrl+Enter, nghe. Vậy thì lỗi nào cũng chỉ cách một Ctrl+Z.",
        "subs": {
          "mel": "C4:major? hoàn tác"
        },
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "16:00"
          },
          {
            "label": "Thay đổi cần hoàn tác",
            "value": "1"
          }
        ],
        "flows": [
          "Ctrl+Z",
          "Ctrl+Enter"
        ]
      },
      {
        "title": "Ctrl+. và thế là xong set",
        "text": [
          "Ở phút thứ 20 cô nhấn Ctrl+. và khán phòng lặng đi. Ba dòng, năm nước đi, hai mươi phút.",
          "Bạn đã biết mọi thứ cô dùng: pattern và chu kỳ, sample, nốt, synth, hiệu ứng, hàm pattern, và một scheduler cho bạn đổi tất cả khi đang live. Đó là <b>live coding</b>. Mở strudel.cc và chơi thôi."
        ],
        "takeaway": "Một set live là một đoạn chữ ngắn và vài nước đi nhỏ, đảo ngược được.",
        "subs": {
          "mel": "$: piano, C thứ",
          "out": "im lặng"
        },
        "metrics": [
          {
            "label": "Thời gian set",
            "value": "20:00"
          },
          {
            "label": "Số dòng code",
            "value": "3"
          },
          {
            "label": "Số nước đi",
            "value": "5"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara đổi pattern trống, các nốt bass và âm giai của giai điệu, rồi nhấn Ctrl+Enter một lần. Nghe sai. Vấn đề của cô là gì?",
        "options": [
          "Cô không biết thay đổi nào trong ba cái đã gây ra",
          "Strudel chỉ áp dụng thay đổi đầu tiên của mỗi lần Ctrl+Enter",
          "Ba thay đổi cùng lúc làm scheduler lệch thời gian",
          "Ctrl+Z không còn chạy sau Ctrl+Enter"
        ],
        "why": "Cả ba thay đổi có hiệu lực cùng lúc, nên cái nào cũng có thể là nguyên nhân. Với mỗi Ctrl+Enter một thay đổi, lần sửa cuối luôn là nghi phạm và một lần hoàn tác là sửa xong."
      },
      {
        "q": "Cô muốn bass im lặng trong 8 giây tới rồi trở lại đúng như cũ. Nước đi nhỏ nhất là gì?",
        "options": [
          "Gõ _ trước $: của nó và nhấn Ctrl+Enter, rồi xóa _ sau đó",
          "Xóa dòng bass rồi gõ lại sau",
          "Nhấn Ctrl+. rồi Ctrl+Enter",
          "Đổi từng nốt của nó thành dấu lặng"
        ],
        "why": "_$: tắt tiếng một pattern và để nguyên code của nó. Bỏ dấu gạch dưới là đưa nó trở lại y nguyên. Ctrl+. sẽ dừng mọi phần."
      }
    ]
  }
});
