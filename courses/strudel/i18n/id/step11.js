// Bahasa Indonesia: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "chance-that-repeats": {
  "title": "Acak, tapi sama setiap kali",
  "summary": "Mara membiarkan peluang membuang dan mengubah sebagian hi-hat-nya, dan belajar kenapa hasil \"acak\" itu identik setiap kali ia memulai set.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"s(\"hh*8\")"},
   "dice": {"label":"Peluang","sub":"buang: 50% per pukulan","tag":"fungsi"},
   "cyc": {"label":"Jam","sub":"sekarang: siklus 3"},
   "h0": {"label":"hh"},
   "h1": {"label":"hh"},
   "h2": {"label":"hh"},
   "h3": {"label":"hh"},
   "h4": {"label":"hh"},
   "h5": {"label":"hh"},
   "h6": {"label":"hh"},
   "h7": {"label":"hh"},
   "r0": {"label":"hh","sub":"main"},
   "r1": {"label":"hh","sub":"main"},
   "r2": {"label":"hh","sub":"main"},
   "r3": {"label":"hh","sub":"dibuang"},
   "r4": {"label":"hh","sub":"main"},
   "r5": {"label":"hh","sub":"main"},
   "r6": {"label":"hh","sub":"main"},
   "r7": {"label":"hh","sub":"dibuang"}
  },
  "edges": {"p-d":"8 pukulan","d-h":"simpan atau buang","c-d":"waktunya"},
  "groups": {"g1":"siklus 3 = 2 s","g2":"siklus 3 lagi, setelah stop dan mulai dari awal"},
  "steps": [
   {
    "title": "Delapan hi-hat, semuanya sama",
    "text": [
     "Baris hi-hat Mara adalah <code>s(\"hh*8\")</code>: 8 pukulan per siklus, satu tiap 0,25 s, setiap siklus, selama 20 menit. Bunyinya seperti mesin.",
     "Seorang drummer akan melewatkan beberapa pukulan. Mara ingin <b>variasi</b> tanpa mengetik tiap siklus dengan tangan. Lihat satu siklus dari set-nya, siklus 3."
    ],
    "metrics": [
     {"label":"Hi-hat per siklus","value":"8"},
     {"label":"Satu tiap","value":"0,25 s"}
    ]
   },
   {
    "title": "Tanda tanya melempar koin per pukulan",
    "text": [
     "Ia menambah satu karakter: <code>s(\"hh*8?\")</code>. <b>?</b> memberi setiap pukulan peluang 50% untuk dibuang.",
     "Di siklus yang digambar di sini, 4 dari 8 hi-hat hilang. Siklus lain kehilangan hi-hat lain, kadang 3, kadang 5. Rata-rata, setengahnya."
    ],
    "subs": {"pat":"s(\"hh*8?\")","h0":"main","h1":"dibuang","h2":"main","h3":"dibuang","h4":"dibuang","h5":"main","h6":"main","h7":"dibuang"},
    "metrics": [
     {"label":"Peluang dibuang","value":"50%"},
     {"label":"Terdengar di siklus ini","value":"4 dari 8"}
    ],
    "flows": [null,"sisa 4"]
   },
   {
    "title": ".degradeBy(0.2): pilih seberapa banyak",
    "text": [
     "Setengah itu banyak. Fungsi <b>degradeBy</b> melakukan tugas yang sama dengan jumlah yang kamu pilih: <code>.degradeBy(0.2)</code> membuang 20% pukulan.",
     "Dengan 8 hi-hat per siklus, itu 1 atau 2 yang dibuang di kebanyakan siklus. Di dalam string kamu bisa menulis hal yang sama sebagai <code>\"hh*8?0.2\"</code>."
    ],
    "subs": {"pat":"s(\"hh*8\").degradeBy(0.2)","dice":"buang: 20% per pukulan","h1":"main","h4":"main"},
    "metrics": [
     {"label":"Peluang dibuang","value":"20%"},
     {"label":"Terdengar di siklus ini","value":"6 dari 8"}
    ],
    "flows": [null,"sisa 6"]
   },
   {
    "title": "Dadunya membaca jam",
    "text": [
     "Ini kejutannya. Strudel tidak melempar dadu baru di setiap run. Ia menghitung tiap pilihan \"acak\" dari waktu: siklus yang mana, dan di bagian mana. Inilah <b>keacakan yang bisa diulang</b>.",
     "Stop dengan Ctrl+. dan mulai lagi: siklus 3 membuang hi-hat yang persis sama. Yang Mara latih adalah yang didengar penonton."
    ],
    "takeaway": "Kode sama + siklus sama = hasil \"acak\" yang sama.",
    "metrics": [
     {"label":"Latihan, siklus 3","value":"6 dari 8"},
     {"label":"Malam ini, siklus 3","value":"6 yang sama"}
    ],
    "flows": ["siklus 3","buangan sama"]
   },
   {
    "title": ".sometimes: ubah pukulan, simpan semuanya",
    "text": [
     "Peluang juga bisa mengubah pukulan dan tetap menyimpannya. <code>.sometimes(x =&gt; x.speed(2))</code> menerapkan fungsinya ke sekitar setengah pukulan.",
     "Hi-hat itu bermain dengan kecepatan dua kali lipat, jadi terdengar lebih pendek dan lebih tinggi. <b>sometimes</b> bisa diulang dengan cara yang sama: hi-hat yang sama berubah setiap kali siklus 3 datang setelah mulai dari awal."
    ],
    "takeaway": "? dan degradeBy membuang pukulan, sometimes mengubahnya. Ketiganya memberi hasil yang sama di siklus yang sama.",
    "subs": {"pat":".sometimes(x => x.speed(2))","dice":"ubah: 50% per pukulan","h0":"speed 2","h1":"speed 1","h2":"speed 2","h3":"speed 1","h4":"speed 1","h5":"speed 2","h6":"speed 2","h7":"speed 1"},
    "labels": {"d-h":"ubah atau tidak"},
    "metrics": [
     {"label":"Hi-hat terdengar","value":"8 dari 8"},
     {"label":"Diubah di siklus ini","value":"4"}
    ],
    "flows": ["siklus 3","ubah 4"]
   }
  ],
  "quiz": [
   {
    "q": "Saat latihan, s(\"cp*8?\") meninggalkan celah di awal siklus 10 yang Mara suka sekali. Malam ini ia memulai set dari awal dengan kode yang sama. Apa yang terjadi di siklus 10?",
    "options": ["Celah yang sama: pilihan acaknya hanya bergantung pada waktu","Mungkin hal lain: setiap run melempar dadu baru","Tidak ada celah sama sekali: keacakan dimatikan setelah run pertama","Tergantung seberapa cepat laptopnya"],
    "why": "Strudel menghitung nilai \"acak\" dari posisi dalam waktu. Kode yang sama, ditanya tentang siklus yang sama, memberi jawaban yang sama di setiap run."
   },
   {
    "q": "Ia memainkan s(\"cp*16\").degradeBy(0.25). Kira-kira berapa clap yang ia dengar per siklus, rata-rata?",
    "options": ["12","4","16","8"],
    "why": "degradeBy(0.25) membuang 25% event. Seperempat dari 16 adalah 4, jadi tersisa sekitar 12. Jumlah persisnya berbeda dari siklus ke siklus."
   }
  ]
 },
 "every-fourth-cycle": {
  "title": "Ubah satu siklus dari empat",
  "summary": "Mara menambah drum fill yang datang sendiri tiap 8 detik: lastOf membiarkan tiga siklus apa adanya dan mengubah yang keempat.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"s(\"bd hh sd hh\")"},
   "fn": {"label":"Fungsi","sub":".lastOf(4, x => x.fast(2))","tag":"fungsi"},
   "k0": {"label":"siklus ke-1","sub":"4 pukulan"},
   "k1": {"label":"siklus ke-2","sub":"4 pukulan"},
   "k2": {"label":"siklus ke-3","sub":"4 pukulan"},
   "k3": {"label":"siklus ke-4","sub":"4 pukulan"},
   "z0": {"label":"bd","sub":"0,25 s"},
   "z1": {"label":"hh","sub":"0,25 s"},
   "z2": {"label":"sd","sub":"0,25 s"},
   "z3": {"label":"hh","sub":"0,25 s"},
   "z4": {"label":"bd","sub":"0,25 s"},
   "z5": {"label":"hh","sub":"0,25 s"},
   "z6": {"label":"sd","sub":"0,25 s"},
   "z7": {"label":"hh","sub":"0,25 s"},
   "rule": {"label":"Hitung siklus, ubah satu","sub":".lastOf(8, x => x.rev()): tiap siklus ke-8 mundur, sekali per 16 s"}
  },
  "edges": {"p-f":"tiap siklus","f-l":"hanya yang ke-4","f-f":"hanya yang ke-1"},
  "groups": {"g1":"4 siklus = 8 s","g2":"di dalam siklus ke-4: 2 s"},
  "steps": [
   {
    "title": "Empat siklus, semuanya mirip",
    "text": [
     "Loop drum Mara memainkan 4 pukulan yang sama di setiap siklus: 16 pukulan dalam 8 detik, tanpa penanda di mana pun.",
     "Drummer menandai akhir sekelompok birama dengan <b>fill</b>: variasi pendek yang lebih ramai dan berkata \"sesuatu yang baru mulai sekarang\". Mara ingin satu, tanpa menyentuh keyboard setiap kali."
    ],
    "metrics": [
     {"label":"4 siklus","value":"8 s"},
     {"label":"Pukulan","value":"16"}
    ]
   },
   {
    "title": "lastOf(4, …) memilih yang keempat",
    "text": [
     "<b>lastOf</b> menerima sebuah hitungan dan sebuah fungsi. Ia menghitung siklus dalam kelompok 4 dan menerapkan fungsinya hanya ke siklus terakhir tiap kelompok.",
     "Siklus 1 sampai 3 lewat tanpa disentuh. Yang ke-4 melewati <code>x =&gt; x.fast(2)</code>, bentuk arrow function yang kamu kenal dari off."
    ],
    "subs": {"k3":"8 pukulan"},
    "metrics": [
     {"label":"Tidak disentuh","value":"3 siklus"},
     {"label":"Diubah","value":"1 siklus"}
    ],
    "flows": [null,"fast(2)"]
   },
   {
    "title": "Fill-nya: 8 pukulan dalam 2 detik",
    "text": [
     "Di dalam siklus ke-4 loop-nya bermain dalam <b>double time</b>: bd hh sd hh dua kali, 8 pukulan 0,25 s.",
     "Lalu hitungan mulai lagi dan tiga siklus tenang menyusul. Fill-nya kembali tiap 4 × 2 s = 8 s. Satu kelompok 4 siklus kini punya 4 + 4 + 4 + 8 = 20 pukulan."
    ],
    "takeaway": "lastOf(4, f): tiga siklus seperti tertulis, yang keempat lewat f.",
    "metrics": [
     {"label":"Fill tiap","value":"8 s"},
     {"label":"Pukulan per 8 s","value":"20"}
    ]
   },
   {
    "title": "firstOf(4, …) memilih yang pertama",
    "text": [
     "<b>firstOf</b> adalah cerminannya: hitungan sama, fungsi sama, diterapkan ke siklus pertama dari tiap 4.",
     "Kini siklus yang ramai membuka tiap kelompok dan tiga yang tenang menyusul. Pakai lastOf untuk mengantar ke sebuah perubahan, firstOf untuk mengumumkannya."
    ],
    "subs": {"fn":".firstOf(4, x => x.fast(2))","k0":"8 pukulan","k3":"4 pukulan"},
    "metrics": [
     {"label":"Diubah","value":"ke-1 dari 4"},
     {"label":"Pukulan per 8 s","value":"20"}
    ],
    "flows": ["fast(2)"]
   },
   {
    "title": "Hitungan apa pun, fungsi apa pun",
    "text": [
     "Kedua argumen bebas. <code>.lastOf(8, x =&gt; x.rev())</code> memainkan tiap siklus ke-8 mundur, sekali per 16 detik.",
     "Pendengar merasakan musik dalam kelompok 4 atau 8 siklus, yang disebut <b>frasa</b>. Dengan satu baris, loop Mara menandai frasanya sendiri sementara tangannya sibuk dengan hal lain."
    ],
    "takeaway": "firstOf dan lastOf menghitung siklus dan mengubah satu dari tiap n. Fill yang bermain sendiri.",
    "subs": {"fn":".lastOf(n, x => …)","k0":"4 pukulan","k3":"diubah"}
   }
  ],
  "quiz": [
   {
    "q": "Mara menulis s(\"bd sd\").lastOf(8, x => x.fast(2)) pada tempo default (satu siklus = 2 s). Seberapa sering siklus cepat itu datang?",
    "options": ["Tiap 16 s","Tiap 8 s","Tiap 2 s","Tiap 4 s"],
    "why": "lastOf(8, …) mengubah satu siklus dari tiap 8. Delapan siklus 2 s adalah 16 s."
   },
   {
    "q": "Ia memainkan s(\"bd sd\").firstOf(3, x => x.fast(2)). Berapa pukulan yang ada dalam 3 siklus pertama?",
    "options": ["8","6","12","10"],
    "why": "Hanya siklus pertama dari tiap 3 yang digandakan: 4 pukulan, lalu 2, lalu 2. Jumlahnya 8."
   }
  ]
 },
 "struct-and-mask": {
  "title": "Stensil di atas pattern: struct dan mask",
  "summary": "Mara meletakkan pattern kedua yang sangat sederhana di atas akornya seperti stensil: struct memberi akor itu ritme, mask menyalakan dan mematikan seluruh siklus.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"note(\"[c3,eb3,g3]\")"},
   "fn": {"label":"Stensil","sub":".struct(\"x ~ x x\")","tag":"fungsi"},
   "out": {"label":"Speaker","sub":"yang berhasil lolos","tag":"audio"},
   "a": {"label":"Akor C minor: c3 eb3 g3","sub":"ditahan selama 2 s penuh"},
   "b0": {"label":"x","sub":"0 s"},
   "b1": {"label":"~","sub":"0,5 s"},
   "b2": {"label":"x","sub":"1 s"},
   "b3": {"label":"x","sub":"1,5 s"},
   "c0": {"label":"akor","sub":"slot 0,5 s"},
   "c1": {"label":"hening","sub":"0,5 s"},
   "c2": {"label":"akor","sub":"slot 0,5 s"},
   "c3": {"label":"akor","sub":"slot 0,5 s"},
   "ma0": {"label":"siklus ke-1","sub":"akor, jeda, akor, akor"},
   "ma1": {"label":"siklus ke-2","sub":"akor, jeda, akor, akor"},
   "mb0": {"label":"1","sub":"loloskan"},
   "mb1": {"label":"0","sub":"tahan"},
   "mc0": {"label":"3 akor","sub":"0 s sampai 2 s"},
   "mc1": {"label":"hening","sub":"2 s sampai 4 s"},
   "rule": {"label":"struct: stensil menentukan KAPAN · mask: stensil menentukan APAKAH","sub":"notnya selalu datang dari pattern di bawahnya"}
  },
  "edges": {},
  "groups": {"g1":"satu siklus = 2 s","g2":"dua siklus = 4 s"},
  "steps": [
   {
    "title": "Akor tanpa ritme",
    "text": [
     "Mara memainkan akor C minor: c3, eb3, dan g3 bersamaan. Ditulis seperti ini ia berbunyi sekali per siklus dan berdering selama 2 detik penuh.",
     "Not-notnya benar, tapi tidak ada yang bergerak. Ia ingin akor yang sama berbunyi dalam sebuah <b>ritme</b>, dan ia tidak mau mengetik ulang ketiga not untuk tiap pukulan."
    ],
    "metrics": [
     {"label":"Akor per siklus","value":"1"},
     {"label":"Panjang","value":"2 s"}
    ]
   },
   {
    "title": "struct: ritme yang ditulis dengan x dan ~",
    "text": [
     "<b>struct</b> menerima pattern kedua yang sama sekali tidak berisi not, hanya ritme. <code>x</code> berarti \"sesuatu mulai di sini\", <code>~</code> berarti \"tidak ada apa-apa di sini\".",
     "<code>.struct(\"x ~ x x\")</code> memotong siklus menjadi 4 slot 0,5 s: pukulan, jeda, pukulan, pukulan."
    ],
    "metrics": [
     {"label":"Slot","value":"4 × 0,5 s"},
     {"label":"x","value":"3"},
     {"label":"~","value":"1"}
    ]
   },
   {
    "title": "Akornya tampak lewat lubang-lubangnya",
    "text": [
     "Bayangkan ritme itu sebagai <b>stensil</b> yang diletakkan di atas akor. Di mana ada x, akornya lolos. Di mana ada ~, tidak.",
     "Speaker memainkan akor di 0 s, 1 s, dan 1,5 s, tiap kali di slot 0,5 s-nya sendiri. Notnya datang dari pattern pertama, timing-nya dari stensil."
    ],
    "takeaway": "struct mempertahankan notnya dan mengganti ritmenya.",
    "metrics": [
     {"label":"Akor per siklus","value":"3"},
     {"label":"Satu slot","value":"0,5 s"}
    ],
    "flows": ["akor",null,null]
   },
   {
    "title": "mask: stensil untuk seluruh siklus",
    "text": [
     "<b>mask</b> memakai 1 dan 0 dengan cara yang sama, tapi tidak menambah ritme. Ia hanya menentukan apakah yang sudah ada boleh lewat: 1 meloloskannya, 0 menahannya.",
     "<code>.mask(\"&lt;1 0&gt;\")</code> punya satu nilai per siklus. Akornya bermain selama 2 s, lalu 2 s hening, dan seterusnya."
    ],
    "subs": {"pat":"akor + ritme","fn":".mask(\"<1 0>\")"},
    "metrics": [
     {"label":"Siklus 1","value":"3 akor"},
     {"label":"Siklus 2","value":"0 akor"}
    ]
   },
   {
    "title": "Dua stensil, dua pertanyaan",
    "text": [
     "Kedua fungsi meletakkan pattern nyala/mati yang sederhana di atas pattern lain. struct menjawab <em>kapan</em> sesuatu terjadi. mask menjawab <em>apakah</em> itu terjadi.",
     "Ini menjaga <b>ritme dan not tetap terpisah</b>: Mara bisa mengubah akor dan mempertahankan ritmenya, atau mengubah ritme dan mempertahankan akornya, dengan mengedit satu string."
    ],
    "takeaway": "struct(\"x ~ x x\") memaksakan sebuah ritme. mask(\"&lt;1 0&gt;\") meloloskannya atau membungkamnya."
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\"). Apa yang ia dengar dalam satu siklus 2 s?",
    "options": ["Tiga not bass 0,5 s, dengan hening dari 1 s sampai 1,5 s","Satu not bass yang berlangsung 2 s","Empat not bass 0,5 s","Tiga not bass yang membagi 2 s itu sama rata"],
    "why": "struct memaksakan ritmenya pada not itu. Empat slot 0,5 s: x, x, ~, x. Notnya berbunyi di tiga slot x dan slot ketiga tetap hening."
   },
   {
    "q": "Ia menambah .mask(\"<1 1 1 0>\") ke kick drum-nya s(\"bd*4\"). Apa yang terjadi?",
    "options": ["Kick bermain selama 3 siklus (6 s), lalu hening selama 1 siklus (2 s)","Kick memainkan 3 dari 4 pukulannya di setiap siklus","Kick mendapat ritme baru berisi 3 pukulan","Kick hanya bermain di tiap siklus ke-4"],
    "why": "Kurung sudut memberi satu nilai per siklus. mask meloloskan pattern di mana nilainya 1 dan menahannya di mana nilainya 0. Ia tidak pernah menambah atau menggeser pukulan."
   }
  ]
 }
});
