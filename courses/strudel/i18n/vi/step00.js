// Tiếng Việt: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Gõ, phát, sửa, dừng",
    "summary": "Mara mở strudel.cc trước set diễn live của mình và học cả nhạc cụ này qua hai phím tắt: Ctrl+Enter phát hoặc cập nhật code, Ctrl+. dừng lại.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "diễn một set 20 phút"
      },
      "editor": {
        "label": "Trình soạn code",
        "sub": "strudel.cc, trong một tab trình duyệt",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "bd, rồi sd, mỗi chu kỳ"
      },
      "out": {
        "label": "Loa",
        "sub": "vòng lặp, thành tiếng",
        "tag": "âm thanh"
      },
      "keys": {
        "label": "Hai phím tắt",
        "sub": "Ctrl+Enter: phát hoặc cập nhật · Ctrl+. : dừng"
      }
    },
    "edges": {
      "m-e": "gõ",
      "e-p": "Ctrl+Enter",
      "p-o": "lặp lại"
    },
    "steps": [
      {
        "title": "Một nhạc cụ để bạn gõ phím",
        "text": [
          "Tối nay Mara diễn một set 20 phút, và nhạc cụ của cô là một tab trình duyệt: <b>Strudel</b>, tại strudel.cc. Không cần cài gì cả.",
          "Cô gõ một dòng: <code>s(\"bd sd\")</code>. <code>bd</code> là trống bass, <code>sd</code> là snare. Chưa có tiếng gì vang lên."
        ],
        "metrics": [
          {
            "label": "Cần cài",
            "value": "không gì cả"
          },
          {
            "label": "Set",
            "value": "20 phút"
          }
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Ctrl+Enter: chữ biến thành pattern",
        "text": [
          "Cô nhấn Ctrl+Enter. Strudel đọc dòng đó và dựng một <b>pattern</b> từ nó: một tiếng trống bass, rồi một tiếng snare, cứ thế lặp lại.",
          "Dòng chữ chỉ là công thức. Pattern mới là thứ được phát."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Pattern tự lặp lại",
        "text": [
          "Loa phát trống bass, snare, trống bass, snare. Một lượt đi hết pattern là một <b>chu kỳ</b>, và nó dài 2 giây.",
          "Tay Mara được rảnh: vòng lặp cứ chạy cho đến khi cô sửa hoặc dừng nó."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số âm mỗi chu kỳ",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Sửa chữ trong lúc nhạc đang phát",
        "text": [
          "Cô sửa dòng thành <code>s(\"bd sd cp hh\")</code>, thêm một tiếng clap và một tiếng hi-hat, rồi nhấn Ctrl+Enter lần nữa.",
          "Nhạc không dừng rồi phát lại từ đầu. Pattern mới thay thế gần như ngay lập tức, khớp nhịp với pattern cũ. Đó là <b>live coding</b>."
        ],
        "takeaway": "Sửa, Ctrl+Enter, nghe. Vòng lặp không bao giờ phải dừng.",
        "subs": {
          "pattern": "bd, sd, cp, hh, mỗi chu kỳ"
        },
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số âm mỗi chu kỳ",
            "value": "4"
          }
        ],
        "flows": [
          "dòng mới",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. là công tắc tắt",
        "text": [
          "Để dừng mọi thứ, cô nhấn <b>Ctrl+.</b> (Ctrl và phím dấu chấm). Im lặng, ngay lập tức.",
          "Cả nhạc cụ chỉ có vậy: gõ, Ctrl+Enter để nghe, Ctrl+. để dừng. Phần còn lại của khóa học này nói về việc gõ cái gì."
        ],
        "takeaway": "Ctrl+Enter phát hoặc cập nhật. Ctrl+. dừng.",
        "subs": {
          "out": "im lặng"
        }
      }
    ],
    "quiz": [
      {
        "q": "Vòng lặp của Mara đang phát. Cô đổi \"bd sd\" thành \"bd sd hh\" trong trình soạn code rồi chờ. Cô nghe thấy gì?",
        "options": [
          "Vòng lặp cũ, không đổi, cho đến khi cô nhấn Ctrl+Enter",
          "Vòng lặp mới, vì Strudel đọc chữ ngay khi cô gõ",
          "Im lặng, vì việc sửa làm tắt tiếng",
          "Vòng lặp cũ và mới chồng lên nhau"
        ],
        "why": "Dòng chữ chỉ là công thức. Strudel dựng một pattern mới từ nó khi bạn nhấn Ctrl+Enter, chứ không sớm hơn."
      },
      {
        "q": "Giữa set diễn, một pattern nghe sai và Mara muốn im lặng ngay. Cô nhấn gì?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. dừng mọi âm thanh. Ctrl+Enter sẽ phát lại code."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Một dòng code gồm những gì",
    "summary": "Mara tách dòng trống của mình ra: một tên hàm, một nhịp điệu trong dấu nháy, và một method nối chuỗi thêm một thiết lập cho mọi âm thanh.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "một tên hàm",
        "tag": "hàm"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "chữ trong dấu nháy kép",
        "tag": "pattern"
      },
      "quotes": {
        "label": "Hai loại dấu nháy",
        "sub": "\"kép\": một pattern · 'đơn': chữ thường"
      },
      "c1": {
        "label": "bd",
        "sub": "s: bd"
      },
      "c2": {
        "label": "hh",
        "sub": "s: hh"
      },
      "c3": {
        "label": "sd",
        "sub": "s: sd"
      },
      "c4": {
        "label": "hh",
        "sub": "s: hh"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "một method nối chuỗi",
        "tag": "hàm"
      }
    },
    "edges": {
      "f-s": "đọc"
    },
    "steps": [
      {
        "title": "Một dòng, ba phần",
        "text": [
          "Dòng trống của Mara là <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Trông như một từ dài, nhưng nó có ba phần.",
          "Một cái tên, một đoạn chữ trong dấu nháy, và một cái tên thứ hai bắt đầu bằng dấu chấm. Gần như mọi dòng <b>code Strudel</b> đều có dạng này."
        ],
        "metrics": [
          {
            "label": "Số phần",
            "value": "3"
          }
        ]
      },
      {
        "title": "s là một hàm",
        "text": [
          "<code>s</code> là viết tắt của sound (âm thanh). Nó là một <b>hàm</b>: một công cụ có tên, nhận thứ nằm trong ngoặc tròn của nó và làm một việc với thứ đó.",
          "Việc của <code>s</code> là chọn âm thanh nào được phát."
        ],
        "flows": [
          "âm thanh nào?"
        ]
      },
      {
        "title": "Dấu nháy chứa một ngôn ngữ nhịp điệu tí hon",
        "text": [
          "Đoạn chữ trong dấu nháy kép là <b>mini-notation</b>, một ngôn ngữ nhỏ để viết nhịp điệu. Bốn cái tên cách nhau bằng dấu cách thành bốn âm thanh, nối tiếp nhau.",
          "Chúng chia nhau một chu kỳ 2 giây, nên mỗi âm thanh được 0,5 s. Mỗi âm mang đúng một thiết lập: tên của nó."
        ],
        "metrics": [
          {
            "label": "Số âm",
            "value": "4"
          },
          {
            "label": "Mỗi âm",
            "value": "0,5 s"
          },
          {
            "label": "Thiết lập mỗi âm",
            "value": "1"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          "hh"
        ]
      },
      {
        "title": "Dấu chấm thêm một thiết lập nữa",
        "text": [
          "Dấu chấm gắn hàm thứ hai vào hàm thứ nhất. Đó là <b>nối chuỗi</b>. <code>.bank(\"RolandTR909\")</code> thêm một thiết lập, chiếc máy trống, cho mọi âm thanh của pattern.",
          "Nhịp điệu giữ nguyên: vẫn bốn âm thanh, mỗi âm 0,5 s. Giờ mỗi âm mang hai thiết lập."
        ],
        "takeaway": "Hàm đầu tiên định nhịp điệu. Mỗi .method() sau nó thêm một thiết lập cho từng âm thanh.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          {
            "label": "Số âm",
            "value": "4"
          },
          {
            "label": "Mỗi âm",
            "value": "0,5 s"
          },
          {
            "label": "Thiết lập mỗi âm",
            "value": "2"
          }
        ],
        "flows": [
          "bank",
          null,
          null,
          null
        ]
      },
      {
        "title": "Nháy kép hay nháy đơn",
        "text": [
          "Có một chi tiết hay làm người mới vấp. Chữ trong nháy kép được đọc như một pattern. Chữ trong nháy đơn là một <b>chuỗi thường</b>: Strudel lấy nguyên xi, không tìm nhịp điệu bên trong.",
          "Vậy <code>s('bd hh sd hh')</code> đòi một âm thanh duy nhất có cái tên dài và lạ, và không phát gì cả."
        ],
        "takeaway": "Hàm, pattern trong nháy kép, rồi các method nối chuỗi. Hãy đọc mọi dòng Strudel theo thứ tự đó."
      }
    ],
    "quiz": [
      {
        "q": "Mara viết s(\"bd sd\").gain(0.5). Có bao nhiêu âm thanh phát trong một chu kỳ, và .gain(0.5) làm gì?",
        "options": [
          "2 âm thanh, và mỗi âm đều nhận thiết lập gain 0.5",
          "3 âm thanh: bd, sd, và một âm thứ ba do gain tạo ra",
          "2 âm thanh, nhưng chỉ âm cuối, sd, nhận gain 0.5",
          "1 âm thanh, vì gain thay thế thứ mà s tạo ra"
        ],
        "why": "Hàm đầu tiên và pattern của nó quyết định có bao nhiêu âm thanh. Một method nối chuỗi thêm một thiết lập cho từng âm trong số đó."
      },
      {
        "q": "Một người bạn gõ s('bd hh') với nháy đơn và không nghe thấy gì. Vì sao?",
        "options": [
          "Nháy đơn tạo chữ thường, nên Strudel tìm một âm thanh tên là \"bd hh\" và không tách nó làm hai",
          "Nháy đơn tắt tiếng pattern cho đến khi bạn nhấn Ctrl+Enter hai lần",
          "Một pattern cần ít nhất bốn âm thanh mới phát được",
          "Hàm s chỉ chạy khi đi cùng .bank()"
        ],
        "why": "Chỉ chữ trong nháy kép mới được đọc như mini-notation. Chữ trong nháy đơn được chuyển đi nguyên vẹn."
      }
    ]
  }
});
