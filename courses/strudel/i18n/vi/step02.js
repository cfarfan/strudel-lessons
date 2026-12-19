// Tiếng Việt: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Ngoặc vuông dùng chung một ô",
    "summary": "Mara muốn những tiếng hi-hat nhanh giữa kick và snare. Ngoặc vuông gói nhiều âm thanh vào một ô mà không xê dịch thứ gì khác.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "muốn hi-hat nhanh"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "h4c": {
        "label": "hh",
        "sub": "0,167 s"
      },
      "nest": {
        "label": "Ngoặc có thể nằm trong ngoặc",
        "sub": "\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"
      }
    },
    "edges": {
      "m-p": "gõ"
    },
    "groups": {
      "cyc": "một chu kỳ = 2 s",
      "g2": "một ô = 0,5 s",
      "g4": "một ô = 0,5 s"
    },
    "steps": [
      {
        "title": "Bốn ô, mỗi ô 0,5 s",
        "text": [
          "Dòng trống <code>s(\"bd hh sd hh\")</code> của Mara có bốn mục, nên chu kỳ 2 s được cắt thành bốn ô bằng nhau, mỗi ô 0,5 s.",
          "Cô muốn hai tiếng hi-hat nhanh ở chỗ <code>hh</code> đầu tiên. Nếu cô gõ thêm một <code>hh</code> thì có năm mục và <b>mọi ô</b> co lại còn 0,4 s. Snare bị dời chỗ."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Ngoặc giữ mọi thứ trong một ô",
        "text": [
          "Cô bọc hai tiếng hi-hat trong <b>ngoặc vuông</b>: <code>[hh hh]</code>. Cặp ngoặc tính là một mục, nên vẫn có bốn ô 0,5 s.",
          "Hai tiếng hi-hat chia nhau một ô đó: mỗi tiếng 0,25 s."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd hh\""
        },
        "metrics": [
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Ô 2",
            "value": "0,5 s"
          },
          {
            "label": "Mỗi hi-hat trong ô",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "[hh hh]"
        ]
      },
      {
        "title": "Ba tiếng trong một ô cũng được",
        "text": [
          "Ở ô cuối cô viết <code>[hh hh hh]</code>. Thứ nằm trong ngoặc là một <b>chuỗi con</b>: một chuỗi nhỏ theo đúng quy tắc của chu kỳ.",
          "Thời gian của nó được chia đều: 0,5 s ÷ 3 ≈ 0,167 s mỗi tiếng hi-hat."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd [hh hh hh]\""
        },
        "metrics": [
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Ô 4",
            "value": "0,5 s"
          },
          {
            "label": "Mỗi hi-hat trong ô",
            "value": "≈ 0,167 s"
          }
        ],
        "flows": [
          "[hh hh hh]"
        ]
      },
      {
        "title": "Kick và snare không dời chỗ",
        "text": [
          "Giờ chu kỳ chứa bảy âm thanh, nhưng kick vẫn bắt đầu ở 0 s và snare ở 1 s.",
          "Ngoặc chỉ đổi thời gian <b>bên trong</b> ô của chính nó. Nhịp xung quanh vẫn đều."
        ],
        "takeaway": "[a b] = nhiều âm thanh trong thời gian của một âm. Không gì ngoài ngoặc bị dời.",
        "subs": {
          "s1": "bắt đầu ở 0 s",
          "s3": "bắt đầu ở 1 s"
        },
        "metrics": [
          {
            "label": "Số âm mỗi chu kỳ",
            "value": "7"
          },
          {
            "label": "bd bắt đầu",
            "value": "0 s"
          },
          {
            "label": "sd bắt đầu",
            "value": "1 s"
          }
        ]
      },
      {
        "title": "Ngoặc trong ngoặc",
        "text": [
          "Ngoặc có thể <b>lồng nhau</b>: một ô trong một ô trong một ô. Trong <code>\"bd [hh [hh hh]]\"</code> có hai ô dài 1 s.",
          "Ô thứ hai được chia đôi thành 0,5 s và 0,5 s, rồi cặp ngoặc bên trong lại chia đôi phần của nó: mỗi tiếng 0,25 s."
        ],
        "takeaway": "Đếm số mục ở từng tầng rồi chia đều thời gian của tầng đó.",
        "metrics": [
          {
            "label": "Ô ngoài",
            "value": "1 s"
          },
          {
            "label": "Bên trong nó",
            "value": "0,5 s"
          },
          {
            "label": "Bên trong nữa",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ở nhịp độ mặc định (chu kỳ = 2 s), mỗi tiếng snare trong s(\"bd [sd sd sd sd]\") dài bao lâu?",
        "options": [
          "0,25 s: cặp ngoặc là một ô dài 1 s, chia cho bốn tiếng snare",
          "0,4 s: năm âm thanh chia nhau chu kỳ 2 s",
          "0,5 s: bốn tiếng snare chia nhau chu kỳ 2 s",
          "1 s: mỗi tiếng snare được cả ô của cặp ngoặc"
        ],
        "why": "Tầng trên cùng có hai mục, bd và cặp ngoặc, nên mỗi mục được 1 s. Bốn tiếng snare chia đều 1 s đó."
      },
      {
        "q": "Mara phát s(\"[bd sd] hh\"). Tiếng hi-hat bắt đầu lúc nào?",
        "options": [
          "1 s tính từ đầu chu kỳ",
          "0,67 s tính từ đầu chu kỳ",
          "1,33 s tính từ đầu chu kỳ",
          "0,5 s tính từ đầu chu kỳ"
        ],
        "why": "Tầng trên cùng có hai mục, nên mỗi ô dài 1 s. Cặp ngoặc lấp đầy giây đầu tiên, và hh bắt đầu cùng ô thứ hai."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "Dấu sao tăng tốc, dấu gạch chéo làm chậm",
    "summary": "Mara nhân đôi hi-hat bằng * và kéo một câu bass bốn nốt dài ra 8 giây bằng /, không đụng tới nhịp độ.",
    "nodes": {
      "s1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "grp": {
        "label": "\"[bd sd]*2\" phát như \"bd sd bd sd\"",
        "sub": "cả nhóm chạy hai lần mỗi chu kỳ: 0,5 s mỗi âm"
      },
      "n1": {
        "label": "c2",
        "sub": "chu kỳ 1 · 2 s"
      },
      "n2": {
        "label": "c3",
        "sub": "chu kỳ 2 · 2 s"
      },
      "n3": {
        "label": "eb2",
        "sub": "chu kỳ 3 · 2 s"
      },
      "n4": {
        "label": "g2",
        "sub": "chu kỳ 4 · 2 s"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "trống · một chu kỳ = 2 s",
      "four": "bass · bốn chu kỳ = 8 s"
    },
    "steps": [
      {
        "title": "Bốn ô, và Mara muốn thêm hi-hat",
        "text": [
          "Dòng trống <code>s(\"bd hh sd hh\")</code> của Mara có bốn ô 0,5 s. Cô muốn mỗi tiếng hi-hat đánh hai lần.",
          "Có hai ký hiệu đổi tốc độ của một mục mà không đổi nhịp độ của cả set. Đó là các <b>toán tử tốc độ</b>: <code>*</code> và <code>/</code>."
        ],
        "metrics": [
          {
            "label": "Một chu kỳ",
            "value": "2 s"
          },
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "hh*2: nhanh gấp đôi, vẫn ô đó",
        "text": [
          "Cô gõ <code>hh*2</code>. <b>Dấu sao</b> nghĩa là \"nhân\": phát mục này nhanh gấp 2 lần. Nó vẫn nằm trong ô 0,5 s của mình, nên vừa hai tiếng hi-hat 0,25 s.",
          "Kick và snare không dời chỗ. <code>hh*2</code> nghe giống hệt <code>[hh hh]</code>, mà gõ ít hơn."
        ],
        "metrics": [
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Ô hh*2",
            "value": "0,5 s"
          },
          {
            "label": "Mỗi hi-hat",
            "value": "0,25 s"
          }
        ]
      },
      {
        "title": "Dấu sao sau ngoặc lặp lại cả nhóm",
        "text": [
          "Dấu sao cũng dùng được với một <b>nhóm</b> trong ngoặc vuông. <code>\"[bd sd]*2\"</code> chạy cả nhóm hai lần trong ô của nó.",
          "Khi đứng một mình trong chu kỳ, nó phát bd sd bd sd: bốn âm thanh, mỗi âm 0,5 s."
        ],
        "metrics": [
          {
            "label": "Nhóm",
            "value": "bd sd"
          },
          {
            "label": "Số lần mỗi chu kỳ",
            "value": "2"
          },
          {
            "label": "Mỗi âm",
            "value": "0,5 s"
          }
        ]
      },
      {
        "title": "Dấu gạch chéo kéo nhóm ra nhiều chu kỳ",
        "text": [
          "Với bass, Mara muốn điều ngược lại: chậm. <code>[c2 c3 eb2 g2]</code> đứng riêng sẽ vừa trong một chu kỳ, 0,5 s mỗi nốt.",
          "<b>Dấu gạch chéo</b> chia tốc độ. Với <code>/4</code>, nhóm chiếm 4 chu kỳ, tức 8 s. Mỗi chu kỳ phát một nốt, dài 2 s."
        ],
        "takeaway": "Dấu gạch chéo là cách để một pattern dài hơn một chu kỳ.",
        "metrics": [
          {
            "label": "Không có /4",
            "value": "0,5 s mỗi nốt"
          },
          {
            "label": "Có /4",
            "value": "2 s mỗi nốt"
          },
          {
            "label": "Vòng lặp bass",
            "value": "8 s"
          }
        ]
      },
      {
        "title": "Hai tốc độ, một đồng hồ",
        "text": [
          "Hai dòng phát cùng nhau. Trống lặp lại mỗi 2 s. Bass cần 8 s để quay lại đầu, tức bốn vòng trống.",
          "Đồng hồ không hề đổi. <code>*</code> và <code>/</code> đổi <b>tốc độ cục bộ</b> của mục mà chúng gắn vào, và không gì khác."
        ],
        "takeaway": "x*2: nhanh gấp đôi trong ô của nó. [x y]/4: chậm gấp bốn, trải ra 4 chu kỳ.",
        "metrics": [
          {
            "label": "Vòng lặp trống",
            "value": "2 s"
          },
          {
            "label": "Vòng lặp bass",
            "value": "8 s"
          },
          {
            "label": "Nhịp độ",
            "value": "không đổi"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ở nhịp độ mặc định (chu kỳ = 2 s), mỗi tiếng hi-hat trong s(\"hh*4 sd\") dài bao lâu?",
        "options": [
          "0,25 s: ô dài 1 s và chứa bốn tiếng hi-hat",
          "0,5 s: bốn tiếng hi-hat chia nhau chu kỳ 2 s",
          "0,4 s: năm âm thanh chia nhau chu kỳ 2 s",
          "1 s: mỗi tiếng hi-hat được cả ô"
        ],
        "why": "Có hai mục, nên mỗi ô dài 1 s. Dấu sao phát hh bốn lần trong ô của chính nó: 1 s ÷ 4 = 0,25 s."
      },
      {
        "q": "Mara phát note(\"[c2 g2]/2\"). c2 kéo dài bao lâu, và bao lâu thì pattern lặp lại?",
        "options": [
          "c2 dài 2 s, và pattern lặp lại mỗi 4 s",
          "c2 dài 1 s, và pattern lặp lại mỗi 2 s",
          "c2 dài 0,5 s, và pattern lặp lại mỗi 1 s",
          "c2 dài 4 s, và pattern lặp lại mỗi 8 s"
        ],
        "why": "Nhóm này vốn lấp đầy một chu kỳ (1 s mỗi nốt). /2 làm nó chậm gấp đôi: một nốt mỗi chu kỳ 2 s, 4 s cho cả hai."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Ngoặc nhọn thay phiên nhau",
    "summary": "Mara muốn snare ở ô nhịp này và clap ở ô nhịp sau. Ngoặc nhọn phát một mục mỗi chu kỳ, nên vòng lặp dài ra còn beat giữ nguyên tốc độ.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "r1c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r1c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r1c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r1c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r2c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r2c3": {
        "label": "cp",
        "sub": "0,5 s"
      },
      "r2c4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "r3c2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "r3c3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "r3c4": {
        "label": "hh",
        "sub": "0,5 s"
      }
    },
    "edges": {},
    "groups": {
      "g1": "chu kỳ 1 · 0–2 s",
      "g2": "chu kỳ 2 · 2–4 s",
      "g3": "chu kỳ 3 · 4–6 s"
    },
    "steps": [
      {
        "title": "Chu kỳ nào cũng giống nhau",
        "text": [
          "Dòng trống <code>s(\"bd hh sd hh\")</code> của Mara phát cùng bốn âm thanh ở mọi chu kỳ. Cô muốn ô thứ ba thay đổi: snare ở chu kỳ này, clap (<code>cp</code>) ở chu kỳ sau.",
          "Gõ <code>cp</code> làm mục thứ năm thì không được như vậy. Nó sẽ nén năm âm thanh vào mọi chu kỳ. Cô cần <b>sự thay đổi theo thời gian</b>."
        ],
        "metrics": [
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          },
          {
            "label": "Lặp lại mỗi",
            "value": "2 s"
          }
        ]
      },
      {
        "title": "Ngoặc nhọn: một ô, nhiều ứng viên",
        "text": [
          "Cô viết <code>\"bd hh &lt;sd cp&gt; hh\"</code>. Cặp <b>ngoặc nhọn</b> tính là một mục, nên vẫn có bốn ô 0,5 s.",
          "Bên trong nó, mỗi chu kỳ chỉ một mục được phát. Ở chu kỳ 1 là mục đầu tiên: <code>sd</code>."
        ],
        "subs": {
          "pat": "\"bd hh <sd cp> hh\""
        },
        "metrics": [
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          },
          {
            "label": "Chu kỳ 1 phát",
            "value": "sd"
          }
        ],
        "callout": "chu kỳ 1 chọn sd"
      },
      {
        "title": "Chu kỳ 2 phát clap",
        "text": [
          "Hai giây sau chu kỳ bắt đầu lại, và cặp ngoặc nhọn chuyển sang mục thứ hai: <code>cp</code>.",
          "Các mục <b>thay phiên nhau</b>, mỗi chu kỳ một mục. Kick và hi-hat vẫn như trước, và mọi ô vẫn dài 0,5 s."
        ],
        "metrics": [
          {
            "label": "Số ô",
            "value": "4"
          },
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          },
          {
            "label": "Chu kỳ 2 phát",
            "value": "cp"
          }
        ],
        "flows": [
          "tiếp theo"
        ]
      },
      {
        "title": "Chu kỳ 3 quay lại đầu danh sách",
        "text": [
          "Danh sách chỉ có hai mục, nên ở chu kỳ 3 nó <b>quay vòng</b> về mục đầu tiên: snare trở lại.",
          "Chu kỳ lẻ phát sd, chu kỳ chẵn phát cp. Giờ cả vòng lặp dài 2 chu kỳ, tức 4 s."
        ],
        "takeaway": "&lt;a b&gt; phát a ở chu kỳ này và b ở chu kỳ sau, rồi bắt đầu lại.",
        "metrics": [
          {
            "label": "Chu kỳ 3 phát",
            "value": "sd"
          },
          {
            "label": "Lặp lại mỗi",
            "value": "2 chu kỳ = 4 s"
          }
        ],
        "flows": [
          "tiếp theo"
        ]
      },
      {
        "title": "Vòng lặp dài hơn, tốc độ như cũ",
        "text": [
          "So các cột với nhau. Kick, hi-hat và ô thứ ba bắt đầu ở cùng thời điểm trong mọi chu kỳ. <b>Nhịp độ</b> không đổi chút nào.",
          "Thêm một mục thứ ba, như <code>&lt;sd cp oh&gt;</code>, cũng không làm gì nhanh hơn. Vòng lặp sẽ dài 3 chu kỳ, 6 s."
        ],
        "takeaway": "Ngoặc vuông làm âm thanh nhanh hơn. Ngoặc nhọn làm vòng lặp dài hơn.",
        "subs": {
          "r1c1": "bắt đầu ở 0 s",
          "r2c1": "bắt đầu ở 2 s",
          "r3c1": "bắt đầu ở 4 s"
        },
        "metrics": [
          {
            "label": "Mỗi ô",
            "value": "0,5 s"
          },
          {
            "label": "<sd cp>",
            "value": "vòng lặp 4 s"
          },
          {
            "label": "<sd cp oh>",
            "value": "vòng lặp 6 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara phát s(\"hh <bd sd cp>\"). Chu kỳ 4 phát những âm thanh nào?",
        "options": [
          "hh, rồi bd: danh sách ba mục bắt đầu lại",
          "hh, rồi cp: mục cuối cứ phát tiếp",
          "chỉ hh: danh sách đã hết",
          "hh, bd, sd và cp, tất cả trong một chu kỳ"
        ],
        "why": "Ngoặc nhọn phát một mục mỗi chu kỳ và quay vòng. Các chu kỳ 1, 2, 3 phát bd, sd, cp, nên chu kỳ 4 lại là bd."
      },
      {
        "q": "Cô đổi s(\"bd <sd cp>\") thành s(\"bd <sd cp oh rim>\"). Độ dài của mỗi âm thanh thay đổi thế nào?",
        "options": [
          "Không đổi: vẫn 1 s mỗi âm. Chỉ cả vòng lặp dài ra, từ 4 s lên 8 s",
          "Mỗi âm thanh ngắn lại, vì năm âm thanh chia nhau chu kỳ",
          "Chu kỳ dài ra thành 8 s, nên mọi âm thanh dài hơn",
          "bd vẫn 1 s, còn bốn âm thanh kia chia nhau nửa sau, mỗi âm 0,25 s"
        ],
        "why": "Cặp ngoặc nhọn là một mục, dù nó chứa gì. Hai mục nghĩa là hai ô 1 s; thêm ứng viên chỉ thêm chu kỳ vào vòng lặp."
      }
    ]
  }
});
