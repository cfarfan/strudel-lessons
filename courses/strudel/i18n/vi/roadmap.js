// Tiếng Việt: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Làm quen với REPL",
      "phase": "Những âm thanh đầu tiên",
      "intro": [
        "Strudel là một nhạc cụ bạn chơi bằng cách gõ phím. Nó chạy trong một tab trình duyệt tại strudel.cc: viết một dòng, nhấn Ctrl+Enter, nghe nó lặp lại; sửa dòng đó, nhấn lần nữa, và nhạc đổi theo mà không dừng.",
        "• Ctrl+Enter phát hoặc cập nhật. Ctrl+. dừng.",
        "• Ví dụ xuyên suốt: Mara dựng một bản nhạc, từng dòng một, cho một set live 20 phút."
      ]
    },
    "step-1": {
      "title": "Chu kỳ: chiếc đồng hồ",
      "phase": "Những âm thanh đầu tiên",
      "intro": [
        "Strudel không đếm phách, nó đếm chu kỳ. Mọi thứ trong dấu nháy được nén vào một chu kỳ, nên thêm âm thanh là âm thanh nhanh hơn, không bao giờ là vòng lặp dài hơn.",
        "• Mặc định một chu kỳ dài 2 giây: một ô nhịp 4/4 ở 120 BPM.",
        "• `setcpm` đặt nhịp độ theo số chu kỳ mỗi phút."
      ]
    },
    "step-2": {
      "title": "Dấu ngoặc: thời gian trong thời gian",
      "phase": "Những âm thanh đầu tiên",
      "intro": [
        "Ba loại ngoặc và hai toán tử nặn thời gian bên trong một chu kỳ: ngoặc vuông dùng chung một ô, `*` và `/` tăng tốc và làm chậm, còn ngoặc nhọn thay phiên nhau, mỗi chu kỳ một mục."
      ]
    },
    "step-3": {
      "title": "Các lớp và nhịp điệu",
      "phase": "Những âm thanh đầu tiên",
      "intro": [
        "Một beat là nhiều hàng phát cùng lúc. Dấu phẩy xếp chồng các hàng trong một chuỗi, `$:` mở một pattern riêng mà bạn có thể tắt tiếng độc lập, và ngoặc tròn rải đều các cú đánh bằng thuật toán Euclid.",
        "• `bd(3,8)` nghĩa là 3 cú đánh rải lên 8 bước."
      ]
    },
    "step-4": {
      "title": "Sample",
      "phase": "Những âm thanh đầu tiên",
      "intro": [
        "Sample là một file âm thanh ngắn. Một tên âm thanh chỉ tới cả một thư mục sample: chọn một cái theo số, đổi cả máy trống bằng `bank`, tải sample của riêng bạn từ một URL, và cắt một bản thu dài thành các mảnh chơi được."
      ]
    },
    "step-5": {
      "title": "Nốt nhạc",
      "phase": "Giai điệu",
      "intro": [
        "Âm thanh có cao độ nhận một `note`: một chữ cái kèm quãng tám, hoặc một con số mà 60 là nốt C giữa đàn và mỗi bước là một phím piano. `@` làm nốt dài hơn và `!` lặp lại nó."
      ]
    },
    "step-6": {
      "title": "Âm giai và hợp âm",
      "phase": "Giai điệu",
      "intro": [
        "Âm giai là một tập các nốt nghe hay khi đi cùng nhau. Viết giai điệu bằng vị trí trong âm giai thì không con số nào sai được; gọi tên một hợp âm và để Strudel chọn phát những nốt nào."
      ]
    },
    "step-7": {
      "title": "Synth",
      "phase": "Giai điệu",
      "intro": [
        "Synth tạo âm thanh từ một sóng lặp đi lặp lại thay vì từ một bản thu. Hình dạng của sóng quyết định nó sáng đến đâu, và một envelope nặn độ to của mỗi nốt từ đầu đến cuối."
      ]
    },
    "step-8": {
      "title": "Hiệu ứng",
      "phase": "Nặn âm thanh",
      "intro": [
        "Hiệu ứng thay đổi âm thanh sau khi nó được tạo ra: bộ lọc bỏ dải cao, delay lặp lại nó, reverb đặt nó vào một căn phòng. Thứ tự của chúng do Strudel định sẵn, không theo thứ tự bạn viết.",
        "• Delay và reverb được dùng chung bởi mọi pattern trên cùng một orbit."
      ]
    },
    "step-9": {
      "title": "Tín hiệu",
      "phase": "Nặn âm thanh",
      "intro": [
        "Tín hiệu là một giá trị chuyển động mượt theo thời gian, như một bàn tay chậm rãi vặn núm. Dùng nó ở bất cứ chỗ nào đặt được con số: một sine lên âm lượng, một con dốc lên bộ lọc."
      ]
    },
    "step-10": {
      "title": "Mẹo với thời gian",
      "phase": "Biến đổi pattern",
      "intro": [
        "Hàm pattern nhận một pattern và trả về một pattern đã thay đổi: nhanh hơn, đảo ngược, hoặc có thêm một bản sao bị dời chồng lên trên. Một dòng ngắn biến vòng lặp đơn điệu thành thứ luôn chuyển động."
      ]
    },
    "step-11": {
      "title": "May rủi và điều kiện",
      "phase": "Biến đổi pattern",
      "intro": [
        "Một vòng lặp không bao giờ đổi thì chỉ một phút là chán. Hãy bỏ ngẫu nhiên vài cú đánh, đổi mỗi chu kỳ thứ tư, hoặc giữ các nốt và áp một nhịp điệu mới lên chúng.",
        "• Ngẫu nhiên trong Strudel chỉ phụ thuộc vào thời gian, nên cùng một chu kỳ luôn nghe như nhau."
      ]
    },
    "step-12": {
      "title": "Bên trong cỗ máy",
      "phase": "Chơi live",
      "intro": [
        "Pattern không phải là một danh sách nốt. Nó là một hàm: hỏi nó về một khoảng thời gian và nó trả lời bằng các sự kiện nằm trong đó. Chỉ một ý đó giải thích vì sao bạn đổi được code trong lúc nhạc đang phát."
      ]
    },
    "step-13": {
      "title": "Chơi live",
      "phase": "Chơi live",
      "intro": [
        "Một set live là vài pattern bạn đưa vào, thay đổi và rút ra trong lúc mọi người đang nghe. Hãy thấy được cái gì đang phát, giữ mỗi thay đổi thật nhỏ, và luôn biết cách quay về im lặng."
      ]
    }
  }
});
