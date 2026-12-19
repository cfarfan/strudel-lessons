// Tiếng Việt: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Dấu phẩy xếp chồng các hàng trong một chu kỳ",
    "summary": "Mara dựng một beat house từ ba hàng, kick, clap và hi-hat, trong cùng một chuỗi. Mỗi hàng nằm vừa cùng chu kỳ 2 s, nên chúng thẳng hàng với nhau.",
    "nodes": {
      "k1": {
        "label": "bd",
        "sub": "tại 0 s"
      },
      "k2": {
        "label": "bd",
        "sub": "tại 0,5 s"
      },
      "k3": {
        "label": "bd",
        "sub": "tại 1 s"
      },
      "k4": {
        "label": "bd",
        "sub": "tại 1,5 s"
      },
      "c1": {
        "label": "cp",
        "sub": "tại 0,5 s"
      },
      "c2": {
        "label": "cp",
        "sub": "tại 1,5 s"
      },
      "h1": {
        "label": "hh",
        "sub": "tại 0,25 s"
      },
      "h2": {
        "label": "hh",
        "sub": "tại 0,75 s"
      },
      "h3": {
        "label": "hh",
        "sub": "tại 1,25 s"
      },
      "h4": {
        "label": "hh",
        "sub": "tại 1,75 s"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "một thiết lập cho cả ba hàng"
      }
    },
    "edges": {},
    "groups": {
      "gk": "bd*4 · kick",
      "gc": "[~ cp]*2 · clap",
      "gh": "[~ hh]*4 · hi-hat"
    },
    "steps": [
      {
        "title": "Một hàng: kick",
        "text": [
          "Mara bắt đầu beat house của mình bằng <code>s(\"bd*4\")</code>: bốn tiếng kick mỗi chu kỳ, cứ 0,5 s một tiếng. Nhịp đập đều đó là <b>beat</b>.",
          "Cô muốn thêm clap và hi-hat lên trên. Nếu gõ sau kick bằng dấu cách, chúng sẽ xếp hàng phía sau và chia thời gian với nó."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số hàng",
            "value": "1"
          },
          {
            "label": "Cú đánh mỗi chu kỳ",
            "value": "4"
          }
        ]
      },
      {
        "title": "Dấu phẩy mở hàng thứ hai",
        "text": [
          "Cô gõ một <b>dấu phẩy</b>, rồi <code>[~ cp]*2</code>. Dấu phẩy nghĩa là \"cùng lúc\". Thứ đứng sau là một hàng mới, được cả chu kỳ 2 s cho riêng mình.",
          "Hàng clap là một dấu lặng và một tiếng clap, phát hai lần. Các tiếng clap bắt đầu ở 0,5 s và 1,5 s."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số hàng",
            "value": "2"
          },
          {
            "label": "Cú đánh mỗi chu kỳ",
            "value": "6"
          }
        ]
      },
      {
        "title": "Hàng thứ ba cho hi-hat",
        "text": [
          "Thêm một dấu phẩy nữa, rồi <code>[~ hh]*4</code>: một dấu lặng 0,25 s và một tiếng hi-hat 0,25 s, bốn lần.",
          "Các tiếng hi-hat bắt đầu ở 0,25 s; 0,75 s; 1,25 s và 1,75 s. Đó là đúng chính giữa hai tiếng kick, tức <b>off-beat</b>."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số hàng",
            "value": "3"
          },
          {
            "label": "Cú đánh mỗi chu kỳ",
            "value": "10"
          }
        ]
      },
      {
        "title": "Các hàng thẳng hàng với nhau",
        "text": [
          "Mỗi hàng tự chia cùng 2 s đó, nên các hàng luôn <b>đồng bộ</b>. Đọc dọc một cột: tiếng clap đầu tiên và tiếng kick thứ hai cùng bắt đầu ở 0,5 s.",
          "Clap rơi đúng vào kick 2 và 4. Hi-hat lấp các khoảng trống giữa những tiếng kick."
        ],
        "takeaway": "a, b phát a và b cùng nhau. Mỗi vế được nén vào cùng một chu kỳ.",
        "metrics": [
          {
            "label": "Kick 2 + clap 1",
            "value": "0,5 s"
          },
          {
            "label": "Kick 4 + clap 2",
            "value": "1,5 s"
          }
        ]
      },
      {
        "title": "Một chuỗi method cho mọi hàng",
        "text": [
          "Ba hàng nằm trong một chuỗi, nên chúng là một pattern. Một method nối chuỗi đặt sau nó sẽ chạm tới mọi hàng.",
          "<code>.bank(\"RolandTR909\")</code> cho kick, clap và hi-hat tiếng của cùng một máy trống. Đây là <b>beat house</b> của Mara: 10 cú đánh mỗi chu kỳ từ một dòng."
        ],
        "takeaway": "Dấu cách xếp các âm thanh nối tiếp nhau. Dấu phẩy xếp các hàng chồng lên nhau.",
        "metrics": [
          {
            "label": "Số hàng",
            "value": "3"
          },
          {
            "label": "Cú đánh mỗi chu kỳ",
            "value": "10"
          },
          {
            "label": "Máy trống",
            "value": "TR909"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ở nhịp độ mặc định (chu kỳ = 2 s), mỗi ô hi-hat trong s(\"bd sd, hh hh hh\") dài bao lâu?",
        "options": [
          "Khoảng 0,67 s: hàng hi-hat chia chu kỳ 2 s cho 3 mục của riêng nó",
          "0,4 s: năm âm thanh chia nhau chu kỳ",
          "1 s: giống bd và sd",
          "Khoảng 0,33 s: hàng hi-hat chỉ được nửa chu kỳ"
        ],
        "why": "Mỗi vế của dấu phẩy được cả chu kỳ cho riêng mình. Hai mục thì mỗi mục 1 s; ba mục thì mỗi mục 2 s ÷ 3 ≈ 0,67 s."
      },
      {
        "q": "Mara phát s(\"bd*2, hh*4\"). Những tiếng hi-hat nào bắt đầu cùng lúc với một tiếng kick?",
        "options": [
          "Hi-hat 1 và 3, tại 0 s và 1 s",
          "Hi-hat 2 và 4, tại 0,5 s và 1,5 s",
          "Cả bốn tiếng hi-hat",
          "Không tiếng nào: dấu phẩy phát hàng kick trước rồi mới tới hàng hi-hat"
        ],
        "why": "Cả hai hàng dùng chung chu kỳ 2 s. Kick bắt đầu ở 0 s và 1 s; hi-hat ở 0; 0,5; 1 và 1,5 s. Tiếng hi-hat thứ nhất và thứ ba trùng với các tiếng kick."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: cho mỗi phần một dòng riêng",
    "summary": "Mara viết trống, bass và giai điệu trên ba dòng và chỉ nghe được một. Có $: đứng trước, cả ba phát cùng nhau, và _$: tắt tiếng một dòng mà không xóa nó.",
    "nodes": {
      "editor": {
        "label": "Trình soạn code",
        "sub": "ba dòng",
        "tag": "REPL"
      },
      "drums": {
        "label": "Trống",
        "sub": "bị bỏ qua",
        "tag": "pattern"
      },
      "bass": {
        "label": "Bass",
        "sub": "bị bỏ qua",
        "tag": "pattern"
      },
      "mel": {
        "label": "Giai điệu",
        "sub": "dòng cuối: được phát",
        "tag": "pattern"
      },
      "out": {
        "label": "Loa",
        "sub": "chỉ có giai điệu",
        "tag": "âm thanh"
      },
      "signs": {
        "label": "Hai ký hiệu",
        "sub": "$: phát · _$: tắt tiếng"
      }
    },
    "edges": {
      "e-d": "dòng 1",
      "e-b": "dòng 2",
      "e-m": "dòng 3"
    },
    "steps": [
      {
        "title": "Ba dòng, một âm thanh",
        "text": [
          "Mara gõ trống, bass và giai điệu trên ba dòng rồi nhấn Ctrl+Enter. Cô chỉ nghe thấy giai điệu piano.",
          "Đây là <b>cái bẫy dòng cuối</b>. Khi các pattern trần nối tiếp nhau, Strudel chỉ phát cái cuối cùng. Hai dòng phía trên bị bỏ đi."
        ],
        "metrics": [
          {
            "label": "Số dòng đã viết",
            "value": "3"
          },
          {
            "label": "Số dòng nghe được",
            "value": "1"
          }
        ],
        "flows": [
          null,
          "giai điệu"
        ]
      },
      {
        "title": "$: đứng trước mỗi dòng",
        "text": [
          "Cô đặt <b>$:</b> trước mọi pattern. Dấu đô la và dấu hai chấm bảo Strudel: phát cả cái này nữa, cùng với những cái khác.",
          "Giờ ba pattern chạy cùng lúc. Chúng dùng chung một đồng hồ, nên cái nào cũng bắt đầu chu kỳ ở cùng một thời điểm."
        ],
        "takeaway": "Mỗi phần một $:. Thiếu nó thì chỉ pattern cuối cùng được phát.",
        "subs": {
          "drums": "$: 10 cú đánh mỗi chu kỳ",
          "bass": "$: 4 nốt mỗi chu kỳ",
          "mel": "$: 4 nốt mỗi chu kỳ",
          "out": "cả ba phần",
          "editor": "ba dòng $:"
        },
        "labels": {
          "e-d": "$:",
          "e-b": "$:",
          "e-m": "$:"
        },
        "metrics": [
          {
            "label": "Số dòng đã viết",
            "value": "3"
          },
          {
            "label": "Số dòng nghe được",
            "value": "3"
          }
        ],
        "flows": [
          "trống",
          "bass",
          "giai điệu"
        ]
      },
      {
        "title": "_$: tắt tiếng một phần",
        "text": [
          "Giữa set diễn, Mara muốn bass ngưng một lúc. Cô gõ một dấu gạch dưới ở phía trước: <code>_$:</code>, rồi nhấn Ctrl+Enter.",
          "Dòng đó bị <b>tắt tiếng</b>. Code của nó vẫn nằm trong trình soạn, sẵn sàng quay lại. Trống và giai điệu vẫn phát tiếp."
        ],
        "subs": {
          "bass": "_$: tắt tiếng, không bị xóa",
          "out": "trống + giai điệu"
        },
        "labels": {
          "e-b": "_$:"
        },
        "metrics": [
          {
            "label": "Số dòng đã viết",
            "value": "3"
          },
          {
            "label": "Số dòng nghe được",
            "value": "2"
          }
        ],
        "flows": [
          "_$:",
          null,
          null
        ]
      },
      {
        "title": "Xóa dấu gạch dưới: bass trở lại",
        "text": [
          "Mười sáu chu kỳ sau, tức 32 s, cô bỏ dấu gạch dưới và nhấn Ctrl+Enter. Bass trở lại <b>đúng nhịp</b> với phần còn lại, vì mọi pattern theo cùng một đồng hồ.",
          "Bớt một ký tự, thêm một ký tự. Đó là cách một live coder tạo căng thẳng rồi giải tỏa."
        ],
        "subs": {
          "bass": "$: 4 nốt mỗi chu kỳ",
          "out": "cả ba phần"
        },
        "labels": {
          "e-b": "$:"
        },
        "metrics": [
          {
            "label": "Tắt tiếng trong",
            "value": "16 chu kỳ = 32 s"
          },
          {
            "label": "Số dòng nghe được",
            "value": "3"
          }
        ],
        "flows": [
          "$:",
          "bass"
        ]
      },
      {
        "title": "Mỗi phần một dòng",
        "text": [
          "Từ đây trở đi, bản nhạc của Mara là một danh sách các dòng <code>$:</code>: trống, bass, giai điệu, và sau này là hợp âm. Mỗi dòng là một <b>phần</b> mà cô có thể sửa hoặc tắt tiếng riêng.",
          "Cô sửa một dòng, nhấn Ctrl+Enter, và các phần khác vẫn phát như cũ."
        ],
        "takeaway": "$: phát một pattern bên cạnh các pattern khác. _$: tắt tiếng nó và giữ lại code.",
        "metrics": [
          {
            "label": "Số phần",
            "value": "3"
          },
          {
            "label": "Để tắt một phần",
            "value": "1 ký tự"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một người bạn gõ hai dòng không có gì đứng trước: s(\"bd*4\") và, bên dưới, note(\"c2 g2\"). Cái gì phát sau khi nhấn Ctrl+Enter?",
        "options": [
          "Chỉ các nốt c2 và g2: pattern cuối cùng thắng",
          "Chỉ có kick: pattern đầu tiên thắng",
          "Cả hai, kick và các nốt cùng nhau",
          "Không gì cả: hai pattern thiếu $: là một lỗi"
        ],
        "why": "Thiếu $: thì chỉ pattern cuối cùng được phát. Đặt $: trước mỗi dòng để nghe cả hai."
      },
      {
        "q": "Mara muốn trống im lặng cho một đoạn breakdown, và muốn sau đó đưa trống trở lại chỉ bằng một lần gõ phím. Cách nào tốt nhất?",
        "options": [
          "Đổi $: của dòng trống thành _$: rồi nhấn Ctrl+Enter",
          "Xóa dòng trống rồi gõ lại sau",
          "Nhấn Ctrl+. rồi nhấn Ctrl+Enter khi trống cần trở lại",
          "Thay mọi tên trống trong chuỗi bằng ~"
        ],
        "why": "_$: tắt tiếng một pattern và giữ lại code của nó, nên một lần gõ phím là đưa nó trở lại. Ctrl+. sẽ dừng mọi phần."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Ngoặc tròn rải đều các cú đánh",
    "summary": "Mara muốn ba tiếng kick trong một ô nhịp mà nghe không vuông vức. bd(3,8) rải 3 cú đánh lên 8 bước giúp cô, và đổi một con số là có nhịp điệu mới.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
      },
      "a1": {
        "label": "bd",
        "sub": "bước 1"
      },
      "a2": {
        "label": "~",
        "sub": "bước 2"
      },
      "a3": {
        "label": "~",
        "sub": "bước 3"
      },
      "a4": {
        "label": "bd",
        "sub": "bước 4"
      },
      "a5": {
        "label": "~",
        "sub": "bước 5"
      },
      "a6": {
        "label": "~",
        "sub": "bước 6"
      },
      "a7": {
        "label": "bd",
        "sub": "bước 7"
      },
      "a8": {
        "label": "~",
        "sub": "bước 8"
      },
      "b1": {
        "label": "hh",
        "sub": "bước 1"
      },
      "b2": {
        "label": "~",
        "sub": "bước 2"
      },
      "b3": {
        "label": "hh",
        "sub": "bước 3"
      },
      "b4": {
        "label": "hh",
        "sub": "bước 4"
      },
      "b5": {
        "label": "~",
        "sub": "bước 5"
      },
      "b6": {
        "label": "hh",
        "sub": "bước 6"
      },
      "b7": {
        "label": "hh",
        "sub": "bước 7"
      },
      "b8": {
        "label": "~",
        "sub": "bước 8"
      },
      "names": {
        "label": "Nhịp điệu xưa, tên gọi ngắn",
        "sub": "(3,8): tresillo · (5,8): cinquillo, đều từ Cuba"
      }
    },
    "edges": {
      "g1": "3 bước",
      "g2": "3 bước"
    },
    "groups": {
      "ga": "kick · 8 bước, mỗi bước 0,25 s",
      "gb": "hi-hat · 8 bước, mỗi bước 0,25 s"
    },
    "steps": [
      {
        "title": "Ba tiếng kick, gõ bằng tay",
        "text": [
          "Bốn tiếng kick mỗi ô nhịp nghe vuông vức. Mara muốn ba tiếng, đặt cách nhau sao cho beat như chúi về phía trước. Cô chia chu kỳ thành 8 <b>bước</b> 0,25 s và gõ từng bước một.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> chạy được, nhưng cô phải đếm dấu lặng, và trượt tay một lần là hỏng nhịp điệu."
        ],
        "metrics": [
          {
            "label": "Số bước",
            "value": "8"
          },
          {
            "label": "Mỗi bước",
            "value": "0,25 s"
          },
          {
            "label": "Số mục phải gõ",
            "value": "8"
          }
        ]
      },
      {
        "title": "bd(3,8) viết ra đúng thứ đó",
        "text": [
          "Ngoặc tròn sau một âm thanh tạo ra một <b>nhịp điệu Euclid</b>. Số thứ nhất là bao nhiêu cú đánh, số thứ hai là bao nhiêu bước.",
          "<code>bd(3,8)</code> nghĩa là: 3 tiếng kick, rải lên 8 bước. Strudel tự đặt các dấu lặng. Kết quả chính là pattern cô đã gõ bằng tay."
        ],
        "subs": {
          "pat": "\"bd(3,8)\""
        },
        "metrics": [
          {
            "label": "Số cú đánh",
            "value": "3"
          },
          {
            "label": "Số bước",
            "value": "8"
          },
          {
            "label": "Mỗi bước",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Đều hết mức mà 3 trong 8 cho phép",
        "text": [
          "Tám bước không thể cắt thành ba phần bằng nhau. Nên các cú đánh được rải <b>đều nhất có thể</b>: các khoảng cách là 3 bước, 3 bước và 2 bước.",
          "Các tiếng kick bắt đầu ở 0 s; 0,75 s và 1,5 s. Khoảng cuối ngắn đó chính là thứ đẩy nhịp điệu về phía trước."
        ],
        "takeaway": "x(số cú đánh, số bước): các cú đánh được rải lên các bước đều nhất có thể.",
        "subs": {
          "a1": "tại 0 s",
          "a4": "tại 0,75 s",
          "a7": "tại 1,5 s"
        },
        "metrics": [
          {
            "label": "Khoảng cách",
            "value": "3 + 3 + 2 bước"
          },
          {
            "label": "Tính bằng giây",
            "value": "0,75 + 0,75 + 0,5"
          }
        ]
      },
      {
        "title": "Đổi một con số, có nhịp điệu mới",
        "text": [
          "Với hi-hat, cô thêm một dấu phẩy và <code>hh(5,8)</code>: 5 cú đánh trên cùng 8 bước đó. Chúng rơi vào các bước 1, 3, 4, 6 và 7.",
          "Cả hai hàng dùng cùng một <b>lưới bước</b> 0,25 s, nên kick và hi-hat khớp vào nhau. Tiếng kick nào cũng có một tiếng hi-hat nằm trên."
        ],
        "subs": {
          "pat": "\"bd(3,8), hh(5,8)\""
        },
        "metrics": [
          {
            "label": "Kick",
            "value": "3 trong 8 bước"
          },
          {
            "label": "Hi-hat",
            "value": "5 trong 8 bước"
          },
          {
            "label": "Cú đánh mỗi chu kỳ",
            "value": "8"
          }
        ]
      },
      {
        "title": "Một cách viết ngắn, nhiều nhịp điệu kinh điển",
        "text": [
          "Những pattern này có trước máy tính rất lâu. Ba trên tám là <b>tresillo</b> của Cuba; năm trên tám là cinquillo.",
          "Nhiều nhịp điệu truyền thống khắp thế giới hóa ra là một số cú đánh rải đều lên một số bước. Mara có thể thử chúng bằng cách đổi hai con số."
        ],
        "takeaway": "Chọn bao nhiêu cú đánh và bao nhiêu bước. Strudel tự giãn cách giúp bạn.",
        "metrics": [
          {
            "label": "(3,8)",
            "value": "tresillo"
          },
          {
            "label": "(5,8)",
            "value": "cinquillo"
          },
          {
            "label": "Số phải gõ",
            "value": "2 mỗi nhịp điệu"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ở nhịp độ mặc định (chu kỳ = 2 s), hai tiếng clap của s(\"cp(2,8)\") bắt đầu lúc nào?",
        "options": [
          "Tại 0 s và 1 s: bước 1 và 5, xa nhau nhất có thể",
          "Tại 0 s và 0,25 s: hai bước đầu tiên",
          "Tại 0,5 s và 1,5 s: ở phách 2 và 4",
          "Tại 0 s và 2 s: mỗi ranh giới chu kỳ một tiếng"
        ],
        "why": "Hai cú đánh rải đều lên 8 bước thì cách nhau 4 bước. Mỗi bước là 0,25 s, nên hai tiếng clap bắt đầu ở 0 s và 1 s."
      },
      {
        "q": "Pattern nào có các tiếng kick ở đúng những thời điểm như s(\"bd(4,8)\")?",
        "options": [
          "s(\"bd*4\"): cứ 0,5 s một tiếng kick",
          "s(\"bd*8\"): mỗi bước một tiếng kick",
          "s(\"bd(3,8)\") thêm một tiếng kick ở cuối",
          "s(\"[bd bd bd bd] ~\"): bốn tiếng kick ở nửa đầu"
        ],
        "why": "Bốn cú đánh rải đều lên 8 bước rơi vào mỗi bước thứ hai: 0; 0,5; 1 và 1,5 s. Đó đúng là thời điểm của bốn tiếng kick đều nhau."
      }
    ]
  }
});
