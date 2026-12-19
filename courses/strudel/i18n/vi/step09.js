// Tiếng Việt: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Tín hiệu là một núm vặn tự xoay",
    "summary": "Tám tiếng hi-hat của Mara đều đánh cùng một âm lượng. Một từ, saw, vặn núm âm lượng giúp cô: mỗi cú đánh đọc núm vặn vào lúc nó bắt đầu.",
    "nodes": {
      "pat": {
        "label": "Hi-hats",
        "sub": "s(\"hh*8\").gain(.5)",
        "tag": "pattern"
      },
      "sig": {
        "label": "Tín hiệu",
        "sub": "saw: 0 → 1 mỗi 2 s",
        "tag": "tín hiệu"
      },
      "out": {
        "label": "Loa",
        "sub": "8 cú đánh bằng nhau",
        "tag": "âm thanh"
      },
      "h0": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0 s"
      },
      "h1": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,5 s"
      },
      "h3": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,75 s"
      },
      "h4": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1 s"
      },
      "h5": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,25 s"
      },
      "h6": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,5 s"
      },
      "h7": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,75 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "một chu kỳ = 2 s · mỗi cú đánh kèm thời điểm bắt đầu"
    },
    "steps": [
      {
        "title": "Tám cú đánh, giống hệt nhau",
        "text": [
          "Hi-hat của Mara phát 8 lần mỗi chu kỳ, cứ 0,25 s một lần. Với <code>.gain(.5)</code>, mọi cú đánh có cùng âm lượng. Nghe như máy.",
          "Cô muốn chúng lớn dần từ khẽ đến to. Gõ 8 con số cũng được, nhưng có cách ngắn hơn: một <b>giá trị chuyển động</b>."
        ],
        "metrics": [
          {
            "label": "Cú đánh mỗi chu kỳ",
            "value": "8"
          },
          {
            "label": "Gain",
            "value": "0,5 mọi lần"
          }
        ],
        "flows": [
          "hh"
        ]
      },
      {
        "title": "saw: một con dốc từ 0 đến 1",
        "text": [
          "Strudel có sẵn các giá trị chuyển động gọi là <b>tín hiệu</b>. Một trong số đó là <code>saw</code>: nó leo đều từ 0 đến 1 trong một chu kỳ, rơi về 0, rồi leo lại.",
          "Hãy nghĩ tới một núm âm lượng được một bàn tay vô hình vặn, đều tay, mỗi 2 s. Nó không có dấu nháy: nó là một cái tên, không phải mini-notation."
        ],
        "metrics": [
          {
            "label": "Tại 0 s",
            "value": "0"
          },
          {
            "label": "Tại 1 s",
            "value": "0,5"
          },
          {
            "label": "Ngay trước 2 s",
            "value": "gần 1"
          }
        ]
      },
      {
        "title": "Mỗi cú đánh đọc núm vặn khi bắt đầu",
        "text": [
          "Mara viết <code>.gain(saw)</code>. Tín hiệu không tự tạo ra âm thanh hay cú đánh nào. Mỗi tiếng hi-hat <b>đọc</b> nó một lần, vào lúc cú đánh bắt đầu.",
          "Cú đánh đầu tiên bắt đầu ở 0 s và đọc được 0. Cú thứ năm bắt đầu ở 1 s, giữa con dốc: 0,5. Cú cuối bắt đầu ở 1,75 s: 0,875."
        ],
        "takeaway": "Tín hiệu không có sự kiện. Mỗi sự kiện đọc nó ở thời điểm bắt đầu của riêng mình.",
        "subs": {
          "pat": "s(\"hh*8\").gain(saw)",
          "h0": "0",
          "h1": "0,125",
          "h2": "0,25",
          "h3": "0,375",
          "h4": "0,5",
          "h5": "0,625",
          "h6": "0,75",
          "h7": "0,875"
        },
        "metrics": [
          {
            "label": "Cú 1",
            "value": "0"
          },
          {
            "label": "Cú 5",
            "value": "0,5"
          },
          {
            "label": "Cú 8",
            "value": "0,875"
          }
        ]
      },
      {
        "title": "Từ khẽ đến to, mỗi chu kỳ",
        "text": [
          "Giờ hi-hat lớn dần: mỗi cú đánh to hơn cú trước 0,125, và sau 2 s con dốc bắt đầu lại. Cú đầu tiên, ở gain 0, im lặng.",
          "Không cú nào chạm tới 1, vì không cú nào bắt đầu ở tận cuối con dốc. Sự lớn dần đó là một <b>crescendo</b>, viết bằng một từ."
        ],
        "subs": {
          "out": "từ khẽ đến to"
        },
        "metrics": [
          {
            "label": "Bước giữa các cú",
            "value": "1 / 8 = 0,125"
          },
          {
            "label": "Cú to nhất",
            "value": "0,875"
          }
        ],
        "flows": [
          "khẽ",
          "to"
        ]
      },
      {
        "title": "Tín hiệu khác, chuyển động khác",
        "text": [
          "Đổi một từ là núm vặn chuyển động kiểu khác. <code>sine</code> lượn lên xuống: 8 lần đọc của nó bắt đầu ở 0,5, lên đỉnh 1 ở cú thứ ba và chạm 0 ở cú thứ bảy.",
          "<code>tri</code> lên xuống theo đường thẳng, <code>square</code> nhảy giữa 0 và 1, còn <code>perlin</code> lang thang ngẫu nhiên mà mượt. Mỗi cái là một <b>hình dạng</b> chuyển động khác nhau."
        ],
        "takeaway": "Chỗ nào đặt được một con số thì đặt được một tín hiệu: khi đó con số chuyển động theo thời gian.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: lên, xuống, lên",
          "out": "một làn sóng nhẹ",
          "h0": "0,5",
          "h1": "0,85",
          "h2": "1",
          "h3": "0,85",
          "h4": "0,5",
          "h5": "0,15",
          "h6": "0",
          "h7": "0,15"
        },
        "metrics": [
          {
            "label": "sine ở cú 1",
            "value": "0,5"
          },
          {
            "label": "ở cú 3",
            "value": "1"
          },
          {
            "label": "ở cú 7",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bốn cú đánh của s(\"hh*4\").gain(saw) nhận những gain nào?",
        "options": [
          "0; 0,25; 0,5; 0,75",
          "0,25; 0,5; 0,75; 1",
          "0; 0,33; 0,67; 1",
          "0,5; 0,5; 0,5; 0,5"
        ],
        "why": "Mỗi cú đánh đọc con dốc ở thời điểm bắt đầu của riêng mình: 0, 1/4, 2/4 và 3/4 quãng đường của chu kỳ. Không cú nào bắt đầu ở cuối, nên không cú nào đọc được 1."
      },
      {
        "q": "sine là 0,5 ở đầu chu kỳ, 1 ở một phần tư, 0,5 ở giữa và 0 ở ba phần tư. Trong s(\"hh*4\").gain(sine), cú đánh nào im lặng?",
        "options": [
          "Cú thứ tư",
          "Cú thứ nhất",
          "Cú thứ ba",
          "Không cú nào"
        ],
        "why": "Bốn cú đánh bắt đầu ở 0, 1/4, 1/2 và 3/4 chu kỳ và đọc được 0,5; 1; 0,5 và 0. Gain 0 là im lặng, nên cú thứ tư không nghe được."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range định xa bao nhiêu, slow định lâu bao nhiêu",
    "summary": "Mara đặt một sine lên bộ lọc bass và không nghe thấy gì. Hai hàm nhỏ giúp nhắm tín hiệu: range cho nó những con số dùng được, slow kéo một lượt quét dài ra 8 giây.",
    "nodes": {
      "sig": {
        "label": "sine",
        "sub": "0 đến 1 trong 2 s",
        "tag": "tín hiệu"
      },
      "range": {
        "label": ".range(400, 2000)",
        "sub": "0 → 400, 1 → 2000",
        "tag": "function"
      },
      "slow": {
        "label": ".slow(4)",
        "sub": "chậm hơn 4×",
        "tag": "function"
      },
      "lpf": {
        "label": "Bộ lọc bass",
        "sub": "cutoff: 0 đến 1 Hz",
        "tag": "hiệu ứng"
      },
      "out": {
        "label": "Loa",
        "sub": "im lặng",
        "tag": "âm thanh"
      },
      "q0": {
        "label": "đầu",
        "sub": "0 s · 1200 Hz"
      },
      "q1": {
        "label": "1/4",
        "sub": "0,5 s · 2000 Hz"
      },
      "q2": {
        "label": "1/2",
        "sub": "1 s · 1200 Hz"
      },
      "q3": {
        "label": "3/4",
        "sub": "1,5 s · 400 Hz"
      }
    },
    "edges": {},
    "groups": {
      "sweep": "một lượt quét của sine, đọc ở bốn thời điểm"
    },
    "steps": [
      {
        "title": "Cái bẫy: đưa thẳng sine vào bộ lọc",
        "text": [
          "Mara muốn bộ lọc bass tự mở rồi khép, nên cô viết <code>.lpf(sine)</code>. Bass im bặt.",
          "Tín hiệu chuyển động giữa 0 và 1. Làm cutoff thì nghĩa là 0 đến 1 Hz, mà hầu như không có gì trầm đến thế. Núm vặn có xoay, nhưng trong sai <b>khoảng</b> số."
        ],
        "metrics": [
          {
            "label": "Tín hiệu",
            "value": "0 đến 1"
          },
          {
            "label": "Cutoff",
            "value": "0 đến 1 Hz"
          },
          {
            "label": "Nghe được",
            "value": "không gì cả"
          }
        ],
        "flows": [
          "0 … 1",
          "không gì cả"
        ]
      },
      {
        "title": "range: núm vặn đi xa bao nhiêu",
        "text": [
          "<code>.range(400, 2000)</code> <b>đổi thang</b> tín hiệu: 0 thành 400 và 1 thành 2000. Điểm giữa, 0,5, rơi vào chính giữa: 400 + 0,5 × 1600 = 1200.",
          "Giờ cutoff chuyển động giữa 400 Hz (tối) và 2000 Hz (sáng), và bass đã trở lại."
        ],
        "takeaway": "range(thấp, cao) biến 0–1 thành những con số mà hiệu ứng cần.",
        "subs": {
          "lpf": "400 đến 2000 Hz",
          "out": "tối ↔ sáng"
        },
        "metrics": [
          {
            "label": "0",
            "value": "400 Hz"
          },
          {
            "label": "0,5",
            "value": "1200 Hz"
          },
          {
            "label": "1",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "0,5",
          "1200 Hz",
          "bass"
        ]
      },
      {
        "title": "Mỗi chu kỳ một lượt quét là quá nhanh",
        "text": [
          "Sine đi trọn một lượt lên xuống mỗi chu kỳ. Mỗi nốt trong 4 nốt bass đọc nó ở thời điểm bắt đầu của mình: 1200, 2000, 1200, rồi 400 Hz.",
          "Cả <b>lượt quét</b>, sáng lên rồi tối lại, xong trong 2 s. Nghe như một cơn run bồn chồn, mà Mara muốn một đoạn dâng lên chậm rãi."
        ],
        "metrics": [
          {
            "label": "Một lượt quét",
            "value": "1 chu kỳ = 2 s"
          },
          {
            "label": "Số nốt mỗi lượt quét",
            "value": "4"
          }
        ]
      },
      {
        "title": "slow: một lượt quét mất bao lâu",
        "text": [
          "<code>.slow(4)</code> <b>kéo dài</b> tín hiệu: giờ một lượt quét mất 4 chu kỳ, tức 8 s. Đó cũng là hàm làm chậm mọi pattern.",
          "Đỉnh 2000 Hz tới ở 2 s và điểm tối nhất ở 6 s. Trong cả lượt quét, 16 nốt bass mỗi nốt đọc núm vặn một lần, nên bộ lọc chuyển động qua 16 bước nhỏ."
        ],
        "subs": {
          "q0": "0 s · 1200 Hz",
          "q1": "2 s · 2000 Hz",
          "q2": "4 s · 1200 Hz",
          "q3": "6 s · 400 Hz"
        },
        "metrics": [
          {
            "label": "Một lượt quét",
            "value": "4 chu kỳ = 8 s"
          },
          {
            "label": "Số nốt mỗi lượt quét",
            "value": "4 × 4 = 16"
          }
        ],
        "flows": [
          null,
          "chậm rãi"
        ]
      },
      {
        "title": "Bộ lọc tự thở",
        "text": [
          "Giờ bass mở ra rồi khép lại mỗi 8 s, không cần đụng tay. Cứ để chạy suốt set 20 phút thì đó là 150 lượt quét mà Mara không bao giờ phải tự chơi.",
          "Tín hiệu nào cũng nhắm được theo cách đó: chọn một hình dạng, định xa bao nhiêu bằng <code>range</code>, định lâu bao nhiêu bằng <code>slow</code>. Chuyển động rảnh tay đó gọi là <b>modulation</b> (điều biến)."
        ],
        "takeaway": "signal.range(thấp, cao).slow(số chu kỳ): cái gì chuyển động, xa bao nhiêu, lâu bao nhiêu.",
        "subs": {
          "out": "bass biết thở"
        },
        "metrics": [
          {
            "label": "Xa bao nhiêu",
            "value": "400–2000 Hz"
          },
          {
            "label": "Lâu bao nhiêu",
            "value": "8 s"
          },
          {
            "label": "Lượt quét trong 20 phút",
            "value": "150"
          }
        ],
        "flows": [
          "0 … 1",
          null,
          "trong 8 s",
          "bass"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara viết .gain(sine.range(.4, .8)) lên hi-hat. Gain là bao nhiêu vào lúc sine ở 0,5?",
        "options": [
          "0,6",
          "0,5",
          "0,4",
          "1,2"
        ],
        "why": "range ánh xạ 0 vào số thấp và 1 vào số cao. Chính giữa 0,4 và 0,8 là 0,4 + 0,5 × 0,4 = 0,6."
      },
      {
        "q": "Cô thêm .pan(sine.slow(8)) để hi-hat trôi qua lại giữa hai loa. Một chu kỳ dài 2 s. Một chuyến trọn vẹn, đi rồi về, mất bao lâu?",
        "options": [
          "16 s",
          "8 s",
          "4 s",
          "2 s"
        ],
        "why": "slow(8) kéo một chu trình của tín hiệu dài ra 8 chu kỳ, và 8 × 2 s = 16 s. Ở đây không cần range: pan vốn nhận 0 đến 1."
      }
    ]
  }
});
