// Bahasa Indonesia: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "fast-and-slow-take-patterns": {
  "title": "fast dan slow mengubah kecepatan seluruh pattern",
  "summary": "Mara mempercepat dan memperlambat loop drumnya dengan satu panggilan, lalu menemukan bahwa angka di dalam panggilan itu sendiri bisa berupa pattern.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"s(\"bd hh sd hh\")"},
   "fn": {"label":"Fungsi","sub":".fast(2)","tag":"fungsi"},
   "a0": {"label":"bd","sub":"0,5 s"},
   "a1": {"label":"hh","sub":"0,5 s"},
   "a2": {"label":"sd","sub":"0,5 s"},
   "a3": {"label":"hh","sub":"0,5 s"},
   "f0": {"label":"bd"},
   "f1": {"label":"hh"},
   "f2": {"label":"sd"},
   "f3": {"label":"hh"},
   "f4": {"label":"bd"},
   "f5": {"label":"hh"},
   "f6": {"label":"sd"},
   "f7": {"label":"hh"},
   "s0": {"label":"bd","sub":"1 s"},
   "s1": {"label":"hh","sub":"1 s"},
   "p0": {"label":"bd"},
   "p1": {"label":"hh"},
   "p2": {"label":"sd"},
   "p3": {"label":"hh"},
   "p4": {"label":"bd"},
   "p5": {"label":"hh"},
   "p6": {"label":"sd"},
   "p7": {"label":"hh"},
   "rule": {"label":"Hampir semua argumen bisa berupa pattern","sub":".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"}
  },
  "edges": {"p-f":"seluruh pattern"},
  "groups": {"g1":"satu siklus = 2 s","g2":"2 s yang sama, dengan .fast(2)","g3":"2 s yang sama, dengan .slow(2)","g4":"siklus berikutnya = 2 s"},
  "steps": [
   {
    "title": "Loop pada kecepatan normal",
    "text": [
     "Loop drum dasar Mara punya 4 pukulan dalam satu siklus 2 detik, jadi tiap pukulan mendapat 0,5 s.",
     "Untuk build-up di set-nya ia ingin loop yang sama dengan kecepatan lain, tanpa mengetik ulang. <b>Fungsi pattern</b> melakukan itu: ia menerima seluruh pattern dan mengembalikan pattern yang sudah diubah."
    ],
    "metrics": [
     {"label":"Pukulan dalam 2 s","value":"4"},
     {"label":"Satu pukulan","value":"0,5 s"}
    ]
   },
   {
    "title": ".fast(2): siklusnya muat dua kali",
    "text": ["Ia menambah <code>.fast(2)</code> di akhir baris. <b>fast</b> memadatkan seluruh pattern sehingga ia bermain 2 kali dalam satu siklus.","2 detik yang sama kini berisi 8 pukulan 0,25 s: bd hh sd hh, bd hh sd hh."],
    "metrics": [
     {"label":"Pukulan dalam 2 s","value":"8"},
     {"label":"Satu pukulan","value":"0,25 s"}
    ],
    "flows": ["bd hh sd hh",null]
   },
   {
    "title": ".slow(2): siklusnya dua kali lebih lama",
    "text": [
     "<b>slow</b> melakukan kebalikannya. Dengan <code>.slow(2)</code> keempat pukulan disebar ke 2 siklus, yaitu 4 detik.",
     "Tiap pukulan kini berlangsung 1 s. Dalam 2 detik pertama kamu hanya mendengar bd dan hh. sd dan hh terakhir datang di 2 detik berikutnya."
    ],
    "subs": {"fn":".slow(2)"},
    "metrics": [
     {"label":"Pukulan dalam 2 s","value":"2"},
     {"label":"Satu pukulan","value":"1 s"}
    ],
    "flows": ["bd hh sd hh",null]
   },
   {
    "title": "Angkanya bisa berupa pattern",
    "text": [
     "Kini ia menulis <code>.fast(\"&lt;1 2&gt;\")</code>. Kurung sudut memberi satu nilai per siklus, jadi kecepatannya sendiri adalah <b>argumen berpattern</b>.",
     "Siklus pertama: kecepatan 1, 4 pukulan. Siklus berikutnya: kecepatan 2, 8 pukulan. Lalu mulai lagi. Tiap 4 detik ia mendengar 12 pukulan."
    ],
    "subs": {"fn":".fast(\"<1 2>\")"},
    "metrics": [
     {"label":"Siklus 1","value":"4 pukulan"},
     {"label":"Siklus 2","value":"8 pukulan"},
     {"label":"Per 4 s","value":"12 pukulan"}
    ],
    "flows": [null,"<1 2>",null]
   },
   {
    "title": "Ini berlaku hampir di mana-mana",
    "text": [
     "Ini <b>aturan umum Strudel</b>: di mana sebuah fungsi menerima angka, ia hampir selalu menerima pattern angka juga.",
     "Jadi <code>.slow(\"&lt;1 2&gt;\")</code> bisa, begitu juga <code>.lpf(\"&lt;400 2000&gt;\")</code> dari pelajaran filter. Satu baris kode bisa berubah sendiri dari siklus ke siklus."
    ],
    "takeaway": "fast dan slow mengubah seluruh pattern. Argumennya, seperti hampir semua argumen, bisa berupa pattern."
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan s(\"bd sd\").fast(\"<1 3>\"). Berapa pukulan yang ia dengar di siklus kedua?",
    "options": ["6","2","3","8"],
    "why": "\"<1 3>\" memberi satu nilai per siklus. Di siklus kedua kecepatannya 3, jadi 2 pukulan itu bermain 3 kali: 6 pukulan dalam 2 s."
   },
   {
    "q": "Ia memainkan s(\"bd hh sd hh\").slow(4). Berapa lama tiap pukulan berlangsung?",
    "options": ["2 s","0,5 s","1 s","0,125 s"],
    "why": "slow(4) merentangkan siklus dari 2 s menjadi 8 s. Keempat pukulan membagi 8 s itu sama rata: 2 s masing-masing."
   }
  ]
 },
 "rev-and-jux": {
  "title": "jux memainkan salinan yang diubah di telinga satunya",
  "summary": "Mara membalik baris empat not dengan rev, lalu memakai jux untuk menyimpan aslinya di speaker kiri dan salinan terbaliknya di kanan.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"\"c3 eb3 g3 bb3\""},
   "fn": {"label":"Fungsi","sub":".rev()","tag":"fungsi"},
   "a0": {"label":"c3","sub":"0 s"},
   "a1": {"label":"eb3","sub":"0,5 s"},
   "a2": {"label":"g3","sub":"1 s"},
   "a3": {"label":"bb3","sub":"1,5 s"},
   "b0": {"label":"bb3","sub":"0 s"},
   "b1": {"label":"g3","sub":"0,5 s"},
   "b2": {"label":"eb3","sub":"1 s"},
   "b3": {"label":"c3","sub":"1,5 s"},
   "spkL": {"label":"Speaker kiri","sub":"seperti tertulis","tag":"audio"},
   "spkR": {"label":"Speaker kanan","sub":"salinan terbalik","tag":"audio"},
   "rule": {"label":".jux(f)","sub":"kiri: pattern-nya · kanan: f diterapkan ke salinan"}
  },
  "edges": {"p-f":"tiap siklus"},
  "groups": {"g1":"seperti tertulis: satu siklus = 2 s","g2":"terbalik: 2 s yang sama"},
  "steps": [
   {
    "title": "Satu baris, sama di kedua telinga",
    "text": [
     "Mara memainkan empat not dari akor C minor 7, satu demi satu: c3, eb3, g3, bb3. Satu not mulai tiap 0,5 s.",
     "Kedua speaker mendapat suara yang persis sama, jadi barisnya duduk di tengah. Itu disebut <b>mono</b>, dan selama 20 menit bunyinya datar."
    ],
    "metrics": [
     {"label":"Not per siklus","value":"4"},
     {"label":"Satu tiap","value":"0,5 s"}
    ]
   },
   {
    "title": ".rev() memainkan tiap siklus mundur",
    "text": [
     "Alat pertama: <b>rev</b>, singkatan dari reverse. Dengan <code>.rev()</code> setiap siklus dimainkan dari akhir ke awalnya.",
     "c3 eb3 g3 bb3 menjadi bb3 g3 eb3 c3. Tetap 4 not, berjarak 0,5 s, dalam 2 detik yang sama. Hanya urutan di dalam siklus yang terbalik."
    ],
    "metrics": [
     {"label":"Seperti tertulis","value":"c3 eb3 g3 bb3"},
     {"label":"Terbalik","value":"bb3 g3 eb3 c3"}
    ],
    "flows": ["c3 eb3 g3 bb3",null]
   },
   {
    "title": ".jux(rev): asli di kiri, terbalik di kanan",
    "text": [
     "Dengan <code>.rev()</code> saja aslinya hilang. Mara ingin dua-duanya, jadi ia menulis <code>.jux(rev)</code>.",
     "<b>jux</b> membuat salinan pattern, menerapkan fungsi itu ke salinannya, dan mengirim keduanya ke speaker berbeda: aslinya ke kiri, salinan yang diubah ke kanan."
    ],
    "subs": {"fn":".jux(rev)"},
    "labels": {"p-f":"salinan"},
    "flows": ["salinan",null,null,null]
   },
   {
    "title": "Tiap telinga mendengar not berbeda",
    "text": [
     "Lihat satu saat. Di 0 s speaker kiri memainkan c3 sementara yang kanan memainkan bb3. Di 0,5 s, eb3 melawan g3.",
     "Kedua telinga tidak pernah mendapat hal yang sama pada saat yang sama, dan otak mendengar perbedaan itu sebagai ruang. Inilah <b>lebar stereo</b>, dari satu panggilan tambahan."
    ],
    "takeaway": "Not sama, urutan berbeda per telinga: barisnya terdengar lebar.",
    "metrics": [
     {"label":"Di 0 s","value":"c3 | bb3"},
     {"label":"Di 0,5 s","value":"eb3 | g3"},
     {"label":"Di 1 s","value":"g3 | eb3"}
    ]
   },
   {
    "title": "jux menerima fungsi, bukan hasil",
    "text": [
     "Perhatikan ia menulis <code>rev</code> tanpa tanda kurung. Ia menyerahkan fungsinya sendiri ke jux, dan jux yang menentukan di mana memakainya: hanya pada salinan sebelah kanan.",
     "Fungsi yang diserahkan ke fungsi lain seperti ini disebut <b>callback</b>. Pelajaran berikutnya memakai trik yang sama dengan fungsi kecil buatanmu sendiri."
    ],
    "takeaway": "rev membalik tiap siklus. jux(rev) menyimpan aslinya di kiri dan menaruh salinan terbaliknya di kanan."
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan s(\"bd hh sd cp\").jux(rev). Suara mana yang memulai tiap siklus di speaker kanan?",
    "options": ["cp","bd","sd","Tidak ada: speaker kanan hening"],
    "why": "jux mengirim salinan yang diubah ke kanan. rev memainkan siklus mundur, jadi sisi kanan berbunyi cp sd hh bd sementara sisi kiri berbunyi bd hh sd cp."
   },
   {
    "q": "Ia mengganti .jux(rev) dengan .rev() di baris yang sama. Apa yang berubah?",
    "options": ["Kedua speaker kini memainkan baris terbalik dan aslinya hilang","Tidak ada: keduanya sama saja","Speaker kiri jadi hening","Barisnya bermain dua kali lebih cepat"],
    "why": ".rev() mengganti pattern dengan versi terbaliknya. jux-lah yang menyimpan aslinya dan memisahkan keduanya per speaker."
   }
  ]
 },
 "off-adds-a-shifted-copy": {
  "title": "off menambah salinan yang telat dan diubah",
  "summary": "Mara memberi baris empat not sebuah gema yang datang 0,25 s kemudian dan 7 semiton lebih tinggi, dengan satu panggilan off.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"\"c3 eb3 g3 bb3\""},
   "fn": {"label":"Fungsi","sub":".off(1/8, …)","tag":"fungsi"},
   "a0": {"label":"c3","sub":"0 s"},
   "a1": {"label":"eb3","sub":"0,5 s"},
   "a2": {"label":"g3","sub":"1 s"},
   "a3": {"label":"bb3","sub":"1,5 s"},
   "c0": {"label":"c3","sub":"0,25 s"},
   "c1": {"label":"eb3","sub":"0,75 s"},
   "c2": {"label":"g3","sub":"1,25 s"},
   "c3": {"label":"bb3","sub":"1,75 s"},
   "d0": {"label":"g3","sub":"0,25 s"},
   "d1": {"label":"bb3","sub":"0,75 s"},
   "d2": {"label":"d4","sub":"1,25 s"},
   "d3": {"label":"f4","sub":"1,75 s"},
   "out": {"label":"Speaker","sub":"baris + salinan","tag":"audio"},
   "rule": {"label":".off(seberapa telat, apa yang dilakukan ke salinan)","sub":".off(1/4, x => x.add(12)): 0,5 s kemudian, satu oktaf ke atas"}
  },
  "edges": {"p-f":"salinan"},
  "groups": {"g1":"barisnya: satu siklus = 2 s","g2":"salinannya: 0,25 s kemudian"},
  "steps": [
   {
    "title": "Baris yang butuh jawaban",
    "text": [
     "Baris Mara terdiri dari empat not, c3 eb3 g3 bb3, satu tiap 0,5 s. Benar, tapi agak polos.",
     "Ia ingin <b>gema</b>: tiap not dijawab sesaat kemudian oleh not kedua. Mengetik pattern kedua dengan tangan bisa saja, tapi ada cara yang lebih pendek."
    ],
    "metrics": [
     {"label":"Not per siklus","value":"4"},
     {"label":"Satu tiap","value":"0,5 s"}
    ]
   },
   {
    "title": "off: salinan, digeser lebih telat",
    "text": [
     "<b>off</b> menyalin pattern, menggeser salinannya lebih telat dalam waktu, dan memainkannya di atas aslinya.",
     "Argumen pertamanya mengatakan seberapa telat, dalam siklus. 1/8 dari siklus 2 s adalah 0,25 s, jadi salinan c3 mulai di 0,25 s, salinan eb3 di 0,75 s, dan seterusnya."
    ],
    "metrics": [
     {"label":"Geseran","value":"1/8 siklus"},
     {"label":"Dalam detik","value":"0,25 s"}
    ],
    "flows": ["c3 eb3 g3 bb3",null]
   },
   {
    "title": "x => … mengatakan apa yang dilakukan ke salinan",
    "text": [
     "Argumen kedua adalah fungsi kecil. <code>x =&gt; x.add(7)</code> dibaca: sebut salinannya x, dan kembalikan x yang ditambah 7. Bentuk pendek ini adalah <b>arrow function</b>.",
     "Menambah 7 ke sebuah not menaikkannya 7 semiton. Salinannya menjadi g3 bb3 d4 f4."
    ],
    "subs": {"fn":".off(1/8, x => x.add(7))"},
    "metrics": [
     {"label":"c3 + 7","value":"g3"},
     {"label":"eb3 + 7","value":"bb3"},
     {"label":"g3 + 7","value":"d4"},
     {"label":"bb3 + 7","value":"f4"}
    ],
    "flows": ["+7"]
   },
   {
    "title": "Baris dan salinan bermain bersama",
    "text": [
     "Speaker mendapat kedua lapisan. Salinannya mendarat persis di antara not-not barisnya, jadi satu not baru mulai tiap 0,25 s: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
     "Dua baris yang saling mengisi celah seperti ini <b>saling mengunci</b>. Mara mengetik empat not dan mendengar delapan."
    ],
    "takeaway": "off = pattern-nya, ditambah salinan yang telat dan diubah.",
    "metrics": [
     {"label":"Not diketik","value":"4"},
     {"label":"Not terdengar per siklus","value":"8"}
    ],
    "flows": ["barisnya","salinannya"]
   },
   {
    "title": "Dua kenop: seberapa telat, dan perubahan apa",
    "text": [
     "Kedua argumen bebas kamu ubah. <code>.off(1/4, x =&gt; x.add(12))</code> menjawab 0,5 s kemudian dan satu oktaf ke atas.",
     "Fungsinya bisa melakukan apa pun yang bisa dilakukan pattern. Itu menjadikan off <b>alat pelapis</b> yang umum: satu baris kode, dua suara."
    ],
    "takeaway": "off(waktu, x =&gt; …): waktu adalah keterlambatan dalam siklus, fungsinya adalah perubahan pada salinan."
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan note(\"c3 g3\".off(1/4, x => x.add(12))). Kapan salinan not pertama mulai, dan not apa itu?",
    "options": ["Di 0,5 s, c4","Di 0,25 s, c4","Di 0,5 s, g3","Di 0 s, c4"],
    "why": "Argumen pertama adalah keterlambatan dalam siklus: 1/4 dari 2 s adalah 0,5 s. Fungsinya menambah 12 semiton, satu oktaf: c3 menjadi c4."
   },
   {
    "q": "Di .off(1/8, x => x.add(7)), apakah x itu?",
    "options": ["Salinan pattern yang akan digeser off","Angka 7","Keterlambatannya, 1/8 siklus","Speaker"],
    "why": "off menyerahkan salinan pattern ke fungsimu. x hanyalah nama yang kamu berikan pada salinan itu; apa yang dikembalikan fungsi adalah yang dimainkan telat."
   }
  ]
 }
});
