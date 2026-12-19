// Bahasa Indonesia: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "note-names-and-numbers": {
  "title": "Huruf dan angka menamai tuts yang sama",
  "summary": "Mara butuh bass line, jadi ia mempelajari dua cara menamai tuts piano di Strudel: huruf dengan oktaf, atau angka di mana +1 adalah tuts berikutnya dan +12 adalah satu oktaf ke atas.",
  "nodes": {
   "editor": {"label":"Editor kode","sub":"note(\"c3 eb3 g3\")","tag":"REPL"},
   "n1": {"label":"c3","sub":"0,67 s"},
   "n2": {"label":"eb3","sub":"0,67 s"},
   "n3": {"label":"g3","sub":"0,67 s"},
   "out": {"label":"Speaker","sub":"tiga nada","tag":"audio"},
   "a3": {"label":"a3","sub":"57 · 220 Hz"},
   "a4": {"label":"a4","sub":"69 · 440 Hz"},
   "a5": {"label":"a5","sub":"81 · 880 Hz"},
   "b1": {"label":"c2","sub":"36"},
   "b2": {"label":"c3","sub":"48"},
   "b3": {"label":"eb2","sub":"39"},
   "b4": {"label":"g2","sub":"43"},
   "rule": {"label":"Membaca not","sub":"huruf, lalu b (mol) atau # (kres), lalu oktaf"}
  },
  "edges": {"a-a":"+12","a-b":"+12"},
  "groups": {"cyc":"satu siklus = 2 s"},
  "steps": [
   {
    "title": "Bass line butuh tinggi nada",
    "text": [
     "Drum Mara sudah berjalan. Sekarang ia ingin bass line, dan nama drum seperti <code>bd</code> tidak punya tinggi nada untuk dipilih.",
     "<code>note(\"c3 eb3 g3\")</code> memainkan tiga <b>not</b>: masing-masing adalah satu tuts piano. Tiga not berbagi siklus 2 s, jadi masing-masing berbunyi sekitar 0,67 s."
    ],
    "metrics": [
     {"label":"Not per siklus","value":"3"},
     {"label":"Tiap not","value":"0,67 s"}
    ],
    "flows": ["c3 eb3 g3","nada"]
   },
   {
    "title": "Huruf, lalu oktaf",
    "text": [
     "Nama not adalah huruf dari a sampai g, lalu sebuah angka: <b>oktaf</b>, yang mengatakan seberapa tinggi di piano. <code>c3</code> adalah c di oktaf 3.",
     "<code>b</code> setelah huruf berarti mol, satu tuts lebih rendah: <code>eb3</code> adalah e mol. <code>#</code> berarti kres, satu tuts lebih tinggi."
    ],
    "subs": {"n1":"c","n2":"e mol","n3":"g"},
    "metrics": [
     {"label":"Oktaf","value":"3"},
     {"label":"eb","value":"e mol"}
    ]
   },
   {
    "title": "Setiap tuts juga punya angka",
    "text": [
     "Tuts yang sama punya angka, namanya <b>nomor MIDI</b>: c3 adalah 48, eb3 adalah 51, g3 adalah 55. <code>note(\"48 51 55\")</code> memainkan tiga not yang persis sama.",
     "Menambah 1 berarti pindah ke tuts piano berikutnya, termasuk tuts hitam. Dari c3 ke eb3 ada 3 tuts: 48 + 3 = 51."
    ],
    "takeaway": "Huruf atau angka: dua nama untuk tuts yang sama.",
    "subs": {"editor":"note(\"48 51 55\")","n1":"48","n2":"51","n3":"55","rule":"angka + 1 = tuts piano berikutnya, termasuk tuts hitam"},
    "metrics": [
     {"label":"c3","value":"48"},
     {"label":"eb3","value":"48 + 3 = 51"},
     {"label":"g3","value":"48 + 7 = 55"}
    ],
    "flows": ["48 51 55"]
   },
   {
    "title": "+12 adalah satu oktaf: frekuensi dua kali lipat",
    "text": [
     "Tambah 12 dan kamu mendarat di huruf yang sama, satu oktaf ke atas. Not a3 adalah nomor 57, a4 adalah 69, a5 adalah 81.",
     "Tiap not adalah getaran dengan <b>frekuensi</b>, dihitung dalam Hz (kali per detik). Satu oktaf ke atas melipatduakannya: 220 Hz, 440 Hz, 880 Hz."
    ],
    "subs": {"rule":"+12 = satu oktaf ke atas = frekuensi dua kali lipat"},
    "metrics": [
     {"label":"a3","value":"220 Hz"},
     {"label":"a4","value":"440 Hz"},
     {"label":"a5","value":"880 Hz"}
    ]
   },
   {
    "title": "Tanpa oktaf berarti oktaf 3",
    "text": [
     "Mara jadi malas dan mengetik <code>note(\"c eb g\")</code>, tanpa oktaf. Bunyinya sama seperti tadi.",
     "Huruf saja mendapat <b>oktaf default</b>, yaitu 3. Jadi <code>c</code> adalah c3, nomor 48. Ia hanya menulis oktaf kalau ingin yang lain."
    ],
    "subs": {"editor":"note(\"c eb g\")","n1":"c = c3","n2":"eb = eb3","n3":"g = g3","rule":"tanpa oktaf tertulis = oktaf 3"},
    "flows": ["c eb g"]
   },
   {
    "title": "Bass line Mara",
    "text": [
     "Bass hidup di nada rendah, jadi Mara menulis <code>note(\"c2 c3 eb2 g2\")</code>. Empat not, 0,5 s masing-masing.",
     "Dua yang pertama adalah huruf yang sama berjarak satu oktaf: c2 adalah 36 dan c3 adalah 48, lompatan 12. <b>Lompatan oktaf</b> itu membuat bass line-nya memantul."
    ],
    "takeaway": "Huruf + oktaf, atau angka. +1 adalah tuts berikutnya, +12 adalah satu oktaf ke atas.",
    "subs": {"editor":"note(\"c2 c3 eb2 g2\")","out":"bass line rendah","rule":"c2 = 36, c3 = 48: huruf sama, berjarak 12 tuts"},
    "metrics": [
     {"label":"Not per siklus","value":"4"},
     {"label":"Tiap not","value":"0,5 s"}
    ],
    "flows": ["c2 c3 eb2 g2","bass"]
   }
  ],
  "quiz": [
   {
    "q": "Seorang teman mengirimi Mara baris note(\"60 64 67\"). Huruf mana yang memainkan tiga not yang sama?",
    "options": ["c4 e4 g4","c3 e3 g3","c5 e5 g5","c4 eb4 g4"],
    "why": "c3 adalah 48 dan +12 adalah satu oktaf ke atas, jadi 60 adalah c4. Lalu 64 adalah 4 tuts di atas c4 (e4) dan 67 adalah 7 tuts di atasnya (g4)."
   },
   {
    "q": "Not a3 bergetar pada 220 Hz. Berapa frekuensi a2, satu oktaf lebih rendah?",
    "options": ["110 Hz","208 Hz","219 Hz","440 Hz"],
    "why": "Satu oktaf ke atas melipatduakan frekuensi, jadi satu oktaf ke bawah membaginya dua: 220 / 2 = 110 Hz."
   }
  ]
 },
 "at-stretches-bang-repeats": {
  "title": "@ memanjangkan not, ! mengulangnya",
  "summary": "Mara ingin satu c panjang sebelum e mol yang pendek. Tiga karakter yang mirip, @, !, dan *, memberinya tiga ritme berbeda dari dua not yang sama.",
  "nodes": {
   "p0": {"label":"\"c eb\"","sub":"bagian sama rata","tag":"pattern"},
   "z1": {"label":"c","sub":"1 s"},
   "z2": {"label":"eb","sub":"1 s"},
   "pa": {"label":"\"c@3 eb\"","sub":"@ memanjangkan","tag":"pattern"},
   "a1": {"label":"c","sub":"1,5 s"},
   "a2": {"label":"eb","sub":"0,5 s"},
   "pb": {"label":"\"c!3 eb\"","sub":"! mengulang","tag":"pattern"},
   "b1": {"label":"c","sub":"0,5 s"},
   "b2": {"label":"c","sub":"0,5 s"},
   "b3": {"label":"c","sub":"0,5 s"},
   "b4": {"label":"eb","sub":"0,5 s"},
   "pc": {"label":"\"c*3 eb\"","sub":"* mempercepat","tag":"pattern"},
   "c1": {"label":"c","sub":"0,33 s"},
   "c2": {"label":"c","sub":"0,33 s"},
   "c3": {"label":"c","sub":"0,33 s"},
   "c4": {"label":"eb","sub":"1 s"}
  },
  "edges": {},
  "steps": [
   {
    "title": "Dua not, satu detik masing-masing",
    "text": ["Mara mencoba figur dua not: <code>note(\"c eb\")</code>. Not yang berderet mendapat <b>bagian sama rata</b> dari siklus 2 s, jadi c berbunyi 1 s dan eb berbunyi 1 s.","Ia ingin yang lain: c panjang, lalu eb pendek di paling akhir."],
    "metrics": [
     {"label":"Satu siklus","value":"2 s"},
     {"label":"c","value":"1 s"},
     {"label":"eb","value":"1 s"}
    ],
    "flows": ["c eb"]
   },
   {
    "title": "@ memanjangkan: satu not panjang",
    "text": ["<code>c@3</code> memberi c <b>bobot</b> 3: ia memakan tempat 3 kali lebih banyak dari not biasa. Siklusnya kini punya 3 + 1 = 4 bagian 0,5 s.","c mendapat 3 di antaranya dan berbunyi sekali, selama 1,5 s. eb mendapat 0,5 s terakhir."],
    "takeaway": "@ membuat satu not lebih panjang. Ia tetap dibunyikan sekali.",
    "metrics": [
     {"label":"Bagian","value":"3 + 1 = 4"},
     {"label":"c","value":"3 × 0,5 = 1,5 s"},
     {"label":"eb","value":"0,5 s"}
    ],
    "flows": ["c@3"]
   },
   {
    "title": "! mengulang: not yang sama lagi",
    "text": [
     "Ubah satu karakter: <code>c!3</code>. <b>!</b> menulis not itu 3 kali, jadi <code>\"c!3 eb\"</code> sama dengan <code>\"c c c eb\"</code>.",
     "Siklusnya punya 4 bagian 0,5 s yang sama, tapi kini c dibunyikan tiga kali, bukan ditahan."
    ],
    "metrics": [
     {"label":"Not terdengar","value":"4"},
     {"label":"Masing-masing","value":"0,5 s"}
    ],
    "flows": ["c c c"]
   },
   {
    "title": "* mempercepat di dalam slot",
    "text": ["Kamu sudah kenal <code>*</code>. Di <code>\"c*3 eb\"</code> hanya ada dua slot 1 s, dan c bermain 3 kali <b>di dalam slotnya sendiri</b>: 1 / 3 = 0,33 s masing-masing.","Jadi ketiga c itu cepat, dan eb tetap mendapat satu detik penuh."],
    "metrics": [
     {"label":"Slot","value":"2 × 1 s"},
     {"label":"Tiap c","value":"0,33 s"},
     {"label":"eb","value":"1 s"}
    ],
    "flows": ["c*3"]
   },
   {
    "title": "Satu karakter, tiga ritme",
    "text": [
     "Baca ketiga baris dari atas ke bawah. Not-nya sama, c dan eb, dan hanya satu karakter yang berubah.",
     "<code>@</code> dan <code>!</code> mengambil tempat dari tetangganya. <code>*</code> tidak pernah: ia hanya mengisi slotnya sendiri lebih cepat. Mara memilih <b>c panjang</b> dari baris teratas."
    ],
    "takeaway": "@ memanjangkan satu not. ! mengulangnya di slot baru. * mengulangnya di dalam slotnya.",
    "metrics": [
     {"label":"c@3","value":"1 c panjang"},
     {"label":"c!3","value":"3 c, 0,5 s"},
     {"label":"c*3","value":"3 c, 0,33 s"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Mara menulis note(\"g@2 c eb\"). Berapa lama g berbunyi dalam siklus 2 s?",
    "options": ["1 s","0,67 s","0,5 s","2 s"],
    "why": "Bobotnya berjumlah 2 + 1 + 1 = 4 bagian 0,5 s. g punya bobot 2, jadi ia berbunyi 2 × 0,5 = 1 s."
   },
   {
    "q": "Apa yang dimainkan s(\"hh!4 sd\") dalam satu siklus 2 s?",
    "options": ["Lima pukulan 0,4 s masing-masing: empat hi-hat, lalu satu snare","Empat hi-hat cepat di detik pertama, lalu snare selama 1 s","Satu hi-hat selama 1,6 s, lalu snare selama 0,4 s"],
    "why": "! mengulang suara di slot baru: hh hh hh hh sd adalah lima slot sama besar, dan 2 s / 5 = 0,4 s. Empat yang cepat di setengah siklus adalah hh*4."
   }
  ]
 }
});
