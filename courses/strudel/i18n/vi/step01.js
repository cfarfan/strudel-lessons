// Tiếng Việt: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Thêm âm thanh là nhanh hơn, không dài hơn",
    "summary": "Mara thêm bốn âm thanh vào dòng trống và chờ một vòng lặp dài hơn. Vòng lặp vẫn dài 2 giây: thay vào đó các âm thanh ngắn lại.",
    "nodes": {
      "clock": {
        "label": "Đồng hồ chu kỳ",
        "sub": "điểm nhịp mỗi 2 s"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Loa",
        "sub": "thành tiếng",
        "tag": "âm thanh"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "r7": {
        "label": "~",
        "sub": "im lặng"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Độ dài ô = 2 s ÷ số mục",
        "sub": "4 mục: 0,5 s · 8 mục: 0,25 s · 16 mục: 0,125 s"
      }
    },
    "edges": {
      "c-p": "mỗi chu kỳ"
    },
    "groups": {
      "cyc": "một chu kỳ = 2 s"
    },
    "steps": [
      {
        "title": "Bốn âm thanh chia nhau 2 giây",
        "text": [
          "Dòng trống của Mara là <code>s(\"bd hh sd hh\")</code>. Strudel phát mọi thứ trong dấu nháy một lần mỗi <b>chu kỳ</b>, và một chu kỳ dài 2 giây.",
          "Bốn âm thanh chia đều 2 s đó, nên mỗi âm được một ô dài 0,5 s."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số âm",
            "value": "4"
          },
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null
        ]
      },
      {
        "title": "Mara muốn một vòng lặp dài hơn",
        "text": [
          "Cô gõ thêm bốn âm thanh vào trong dấu nháy. Ở phần lớn phần mềm làm nhạc, việc đó sẽ thêm một ô nhịp thứ hai, nên cô chờ một vòng lặp 4 giây.",
          "Đây là <b>cái bẫy vòng lặp dài hơn</b>. Strudel không chạy theo cách đó."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Số âm",
            "value": "8"
          },
          {
            "label": "Mara chờ đợi",
            "value": "vòng lặp 4 s"
          }
        ],
        "callout": "Giờ có 8 âm thanh. Vòng lặp 4 s?"
      },
      {
        "title": "Chu kỳ vẫn 2 s, các ô co lại",
        "text": [
          "Đồng hồ không đổi, nên chu kỳ vẫn dài 2 giây. Cả 8 âm thanh bị <b>nén</b> vào đó, và mỗi ô co từ 0,5 s xuống 0,25 s.",
          "Vòng lặp dài đúng như trước. Nó chỉ nghe nhanh gấp đôi."
        ],
        "takeaway": "Chu kỳ là cố định. Bạn gõ gì thì cũng bị chia ra cho vừa bên trong nó.",
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số âm",
            "value": "8"
          },
          {
            "label": "Mỗi ô",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Dấu lặng vẫn giữ ô của nó",
        "text": [
          "Mara thay âm thanh thứ bảy bằng <code>~</code>. Ký hiệu đó là một <b>dấu lặng</b>: một ô im lặng. Nó vẫn chiếm 0,25 s của mình.",
          "Bảy âm thanh còn lại ở nguyên chỗ cũ. Không có gì trượt lên để lấp chỗ trống."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Số ô",
            "value": "8"
          },
          {
            "label": "Số âm",
            "value": "7"
          },
          {
            "label": "Im lặng",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Đếm số mục, chia chu kỳ",
        "text": [
          "Quy tắc chỉ là một phép chia. <b>Độ dài ô</b> là chu kỳ, 2 s, chia cho số mục trong dấu nháy: 4 mục thì mỗi mục 0,5 s, 8 mục thì 0,25 s, 16 mục thì 0,125 s.",
          "Muốn vòng lặp dài hơn một chu kỳ thì cần các ký hiệu khác. Chúng nằm ở bước tiếp theo của khóa học."
        ],
        "takeaway": "Thêm mục trong dấu nháy là âm thanh nhanh hơn. Vòng lặp vẫn dài một chu kỳ.",
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số ô",
            "value": "8"
          },
          {
            "label": "Mỗi ô",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara phát s(\"bd sd hh\") ở nhịp độ mặc định (một chu kỳ = 2 s). Ô của mỗi âm thanh dài bao lâu, và vòng lặp dài bao lâu?",
        "options": [
          "Mỗi ô khoảng 0,67 s, và vòng lặp dài 2 s",
          "Mỗi ô 0,5 s, và vòng lặp dài 1,5 s",
          "Mỗi ô 0,5 s, sau đó là 0,5 s im lặng",
          "Mỗi ô 2 s, và vòng lặp dài 6 s"
        ],
        "why": "Chu kỳ vẫn dài 2 s và được chia cho số mục: 2 s ÷ 3 ≈ 0,67 s mỗi ô."
      },
      {
        "q": "Cô đổi s(\"bd sd\") thành s(\"bd ~ sd ~\"). Giờ tiếng snare (sd) bắt đầu lúc nào?",
        "options": [
          "1 s sau đầu chu kỳ, đúng thời điểm như trước",
          "0,5 s sau đầu chu kỳ, vì có nhiều mục hơn",
          "1,5 s sau đầu chu kỳ, vì các dấu lặng đẩy nó ra sau",
          "Nó không phát nữa, vì dấu lặng làm tắt âm thanh bên cạnh"
        ],
        "why": "Với 2 mục, sd bắt đầu ở ô thứ hai, mỗi ô 1 s. Với 4 mục, nó bắt đầu ở ô thứ ba, mỗi ô 0,5 s. Cả hai đều là 1 s tính từ đầu: dấu lặng chỉ giữ ô của chính nó."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Nhịp độ là số chu kỳ mỗi phút",
    "summary": "Mara muốn set của mình chạy ở 140 BPM. Một dòng, setcpm(140/4), làm mọi chu kỳ ngắn lại, còn chữ trong pattern của cô vẫn y nguyên.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "muốn 140 BPM"
      },
      "clock": {
        "label": "Đồng hồ chu kỳ",
        "sub": "30 chu kỳ mỗi phút"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "bpm": {
        "label": "Số phách mỗi phút",
        "sub": "30 chu kỳ × 4 phách = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "mỗi chu kỳ"
    },
    "groups": {
      "g30": "một chu kỳ = 2 s",
      "g35": "một chu kỳ ≈ 1,71 s"
    },
    "steps": [
      {
        "title": "Mặc định: 30 chu kỳ mỗi phút",
        "text": [
          "Strudel tính nhịp độ bằng <b>số chu kỳ mỗi phút</b>, hay cpm. Mặc định là 30.",
          "Một phút có 60 giây, nên mỗi chu kỳ dài 60 ÷ 30 = 2 s. Bốn tiếng trống của Mara mỗi tiếng được 0,5 s."
        ],
        "metrics": [
          {
            "label": "Nhịp độ",
            "value": "30 cpm"
          },
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Mỗi âm",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "chu kỳ"
        ]
      },
      {
        "title": "Tính theo phách, đó là 120 BPM",
        "text": [
          "Nhạc công thường đếm <b>BPM</b>, số phách mỗi phút. Mara nghe bốn âm thanh của mình như bốn phách, nên một chu kỳ là một ô nhịp bốn phách.",
          "30 chu kỳ × 4 phách = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Nhịp độ",
            "value": "30 cpm"
          },
          {
            "label": "Phách mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara muốn 140 BPM",
        "text": [
          "Set của cô cần chạy ở 140 BPM. Cô thêm một dòng lên đầu: <code>setcpm(140/4)</code>. <b>setcpm</b> đặt số chu kỳ mỗi phút.",
          "Cô để Strudel làm phép chia: 140 phách ÷ 4 phách mỗi chu kỳ = 35 chu kỳ mỗi phút."
        ],
        "subs": {
          "clock": "35 chu kỳ mỗi phút"
        },
        "metrics": [
          {
            "label": "Nhịp độ",
            "value": "35 cpm"
          },
          {
            "label": "Phách mỗi chu kỳ",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "140"
          }
        ],
        "flows": [
          "35 cpm"
        ]
      },
      {
        "title": "Mỗi chu kỳ co lại còn 1,71 s",
        "text": [
          "Nhiều chu kỳ mỗi phút hơn nghĩa là <b>độ dài chu kỳ</b> ngắn hơn: 60 ÷ 35 ≈ 1,71 s, giảm từ 2 s.",
          "Bốn âm thanh vẫn chia đều chu kỳ, nên giờ mỗi âm được khoảng 0,43 s."
        ],
        "takeaway": "Độ dài chu kỳ tính bằng giây = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 chu kỳ × 4 phách = 140 BPM"
        },
        "metrics": [
          {
            "label": "Nhịp độ",
            "value": "35 cpm"
          },
          {
            "label": "Một chu kỳ",
            "value": "≈ 1,71 s"
          },
          {
            "label": "Mỗi âm",
            "value": "≈ 0,43 s"
          }
        ],
        "flows": [
          "chu kỳ"
        ]
      },
      {
        "title": "Chữ trong pattern không đổi",
        "text": [
          "Nhìn dòng trống xem: vẫn là <code>s(\"bd hh sd hh\")</code>. Pattern chỉ nói cách chia một chu kỳ. Chu kỳ dài bao lâu là việc của đồng hồ.",
          "Nhịp độ là <b>toàn cục</b>: một đồng hồ cho mọi thứ đang phát, nên mọi pattern trong set cùng nhanh lên."
        ],
        "takeaway": "setcpm(BPM / 4) đặt nhịp độ cho nhạc có 4 phách mỗi chu kỳ. Pattern giữ nguyên như đã viết.",
        "metrics": [
          {
            "label": "Nhịp độ",
            "value": "35 cpm"
          },
          {
            "label": "Chữ trong pattern",
            "value": "không đổi"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một người bạn viết setcpm(60) phía trên s(\"bd sd\"). Một chu kỳ dài bao lâu, và mỗi âm thanh được bao lâu?",
        "options": [
          "Chu kỳ dài 1 s, mỗi âm thanh 0,5 s",
          "Chu kỳ dài 2 s, mỗi âm thanh 1 s",
          "Chu kỳ dài 60 s, mỗi âm thanh 30 s",
          "Chu kỳ dài 1 s, mỗi âm thanh 1 s"
        ],
        "why": "Độ dài chu kỳ = 60 ÷ cpm = 60 ÷ 60 = 1 s. Hai âm thanh chia đều: mỗi âm 0,5 s."
      },
      {
        "q": "Bản nhạc tiếp theo của Mara có 4 phách mỗi chu kỳ và cần chạy ở 100 BPM. Cô cần dòng nào?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm đếm chu kỳ, không đếm phách. 100 phách ÷ 4 phách mỗi chu kỳ = 25 chu kỳ mỗi phút. setcpm(100) sẽ nhanh gấp bốn lần mức cần."
      }
    ]
  }
});
