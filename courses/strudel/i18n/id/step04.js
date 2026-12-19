// Bahasa Indonesia: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "sample-numbers-and-banks": {
  "title": "Satu nama, banyak rekaman",
  "summary": "Hi-hat Mara terdengar sama di setiap pukulan. Nama hh adalah daftar rekaman bernomor: sebuah angka memilih satu, dan .bank() mengganti seluruh drum machine.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"s(\"hh*4\")"},
   "s0": {"label":"hh:0","sub":"rekaman 1","tag":"sample"},
   "s1": {"label":"hh:1","sub":"rekaman 2","tag":"sample"},
   "s2": {"label":"hh:2","sub":"rekaman 3","tag":"sample"},
   "s3": {"label":"hh:3","sub":"rekaman 4","tag":"sample"},
   "out": {"label":"Speaker","sub":"hi-hat sama, 4 kali","tag":"audio"},
   "bank": {"label":"bank + _ + nama","sub":"hh menjadi RolandTR909_hh"}
  },
  "edges": {},
  "groups": {"list":"RolandTR909_hh · 4 rekaman"},
  "steps": [
   {
    "title": "Nama suara adalah sebuah daftar",
    "text": [
     "Hi-hat TR909 Mara, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, terdengar persis sama di setiap pukulan. Ia memainkan satu <b>sample</b>, rekaman audio pendek, empat kali.",
     "Tapi nama <code>hh</code> tidak menunjuk ke satu file. Ia menunjuk ke daftar bernomor berisi 4 rekaman, dan sejauh ini Mara hanya mendengar nomor 0."
    ],
    "metrics": [
     {"label":"Rekaman di daftar","value":"4"},
     {"label":"Dipakai","value":"1"}
    ],
    "flows": ["hh","hh:0"]
   },
   {
    "title": "Titik dua dan angka memilih yang lain",
    "text": [
     "Ia menulis <code>hh:2</code>. Bagian setelah titik dua adalah <b>nomor sample</b>: rekaman mana dari daftar yang dimainkan. Hitungan mulai dari 0, jadi <code>hh:2</code> adalah yang ketiga.",
     "Dengan <code>\"hh hh:2 hh hh:2\"</code> hi-hat berganti-ganti antara dua rekaman."
    ],
    "subs": {"pat":"s(\"hh hh:2 hh hh:2\")","out":"dua hi-hat berbeda"},
    "metrics": [
     {"label":"Rekaman di daftar","value":"4"},
     {"label":"Dipakai","value":"2"}
    ],
    "flows": ["hh",null,"hh:2",null]
   },
   {
    "title": "n() menjadikan angka-angka itu pattern sendiri",
    "text": [
     "Mengetik <code>hh:</code> berulang-ulang jadi panjang. Fungsi <b>n</b> hanya memegang angkanya: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
     "Empat angka, empat slot 0,5 s, empat rekaman berbeda. Angka-angka itu bisa memakai kurung, bintang, dan kurung sudut seperti pattern mana pun."
    ],
    "takeaway": "s() memilih daftarnya. n() memilih item di dalam daftar.",
    "subs": {"pat":"n(\"0 1 2 3\").s(\"hh\")","out":"empat hi-hat berbeda"},
    "metrics": [
     {"label":"Rekaman di daftar","value":"4"},
     {"label":"Dipakai","value":"4"}
    ],
    "flows": ["n 0",null,"n 1",null,"n 2",null,"n 3",null]
   },
   {
    "title": "Angka yang melewati ujung mulai dari awal lagi",
    "text": ["Bagaimana kalau Mara meminta <code>n(\"4\")</code>? Daftarnya berakhir di 3. Strudel tidak protes: angkanya <b>kembali ke awal</b>.","Dengan 4 rekaman, 4 memainkan file yang sama dengan 0, dan 5 sama dengan 1."],
    "subs": {"pat":"n(\"4\").s(\"hh\")","out":"hi-hat pertama lagi"},
    "metrics": [
     {"label":"Diminta","value":"n 4"},
     {"label":"Dimainkan","value":"hh:0"}
    ],
    "flows": ["n 4","hh:0"],
    "callout": "4 kembali ke 0"
   },
   {
    "title": ".bank() mengganti seluruh drum machine",
    "text": [
     "Dari mana daftar ini datang? <code>.bank(\"RolandTR909\")</code> menaruh nama mesin dan garis bawah di depan setiap nama suara. <code>hh</code> menjadi <code>RolandTR909_hh</code>, dan <code>bd</code> menjadi <code>RolandTR909_bd</code>.",
     "<b>Bank</b> adalah kumpulan daftar milik satu drum machine. Ubah satu kata itu dan setiap drum di pattern ikut berubah."
    ],
    "takeaway": "Nama = daftar mana. Angka = rekaman mana. Bank = drum machine mana.",
    "subs": {"pat":"n(\"0 1 2 3\").s(\"hh\")","out":"empat hi-hat TR909"},
    "metrics": [
     {"label":"hh","value":"RolandTR909_hh"},
     {"label":"bd","value":"RolandTR909_bd"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Daftar RolandTR909_hh punya 4 rekaman. Mara memainkan n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\"). Rekaman mana yang dimainkan pukulan keenam (n = 5)?",
    "options": ["Yang kedua, sama dengan n = 1","Tidak ada: angka yang melewati ujung itu hening","Yang terakhir, sama dengan n = 3","Yang pertama, sama dengan n = 0"],
    "why": "Angka yang melewati ujung kembali ke awal. Dengan 4 rekaman, 4 sama dengan 0 dan 5 sama dengan 1."
   },
   {
    "q": "Ia memainkan s(\"sd\").bank(\"RolandTR808\"). Apa nama lengkap suara yang dicari Strudel?",
    "options": ["RolandTR808_sd","sd_RolandTR808","RolandTR808:sd","sd:808"],
    "why": "bank menaruh nama drum machine dan garis bawah di depan nama suara. Titik dua dipakai untuk nomor sample."
   }
  ]
 },
 "samples-load-when-first-played": {
  "title": "Sample diunduh saat pertama kali dimainkan",
  "summary": "Mara memasukkan drum break yang benar-benar baru di depan penontonnya dan pukulan pertamanya hening. File audio diambil saat pertama dipakai, jadi ia belajar memainkan suara baru sekali, pelan-pelan, sebelum waktunya.",
  "nodes": {
   "editor": {"label":"Editor kode","sub":"live di panggung","tag":"REPL"},
   "map": {"label":"Peta sample","sub":"hanya nama + URL"},
   "repo": {"label":"Repo GitHub","sub":"tidalcycles/dirt-samples"},
   "cache": {"label":"Audio termuat","sub":"breaks165, di memori","tag":"cache"},
   "out": {"label":"Speaker","sub":"house beat-nya","tag":"audio"}
  },
  "edges": {"e-m":"samples(…)","m-r":"strudel.json","e-o":"pukulan","r-c":"file audio"},
  "steps": [
   {
    "title": "Di awal, hanya peta yang dimuat",
    "text": [
     "Sebelum set-nya, Mara menambah sebuah library: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel mengambil satu file kecil dari repo itu, <code>strudel.json</code>.",
     "Itu adalah <b>peta sample</b>: daftar nama suara dan URL tiap file audio. Belum ada audio yang diunduh."
    ],
    "metrics": [
     {"label":"Peta termuat","value":"ya"},
     {"label":"File audio termuat","value":"0"}
    ],
    "flows": [null,"strudel.json"]
   },
   {
    "title": "Suara baru, di depan penonton",
    "text": [
     "Sepuluh menit berjalan, ia mengetik <code>s(\"breaks165\")</code>, sebuah drum break dari library itu, lalu menekan Ctrl+Enter.",
     "Strudel menemukan nama itu di peta dan baru sekarang meminta file audionya ke repo. Ini namanya <b>lazy loading</b>: tidak ada yang diambil sampai dibutuhkan."
    ],
    "labels": {"e-m":"cari","m-r":"ambil"},
    "metrics": [
     {"label":"File audio termuat","value":"0"},
     {"label":"breaks165","value":"mengunduh"}
    ],
    "flows": ["breaks165?","GET file"]
   },
   {
    "title": "Pukulan pertama hening",
    "text": [
     "Jam tidak menunggu unduhan. Anggap file itu butuh 0,8 s untuk sampai lewat Wi-Fi tempat acara. Pukulan pertama break seharusnya langsung berbunyi, padahal belum ada yang bisa dimainkan.",
     "Itulah <b>jebakan pukulan pertama</b>: kemunculan megah yang Mara rencanakan jadi lubang di musiknya."
    ],
    "subs": {"out":"beat, tanpa break"},
    "metrics": [
     {"label":"Unduhan","value":"0,8 s"},
     {"label":"Pukulan pertama","value":"hening"}
    ],
    "flows": ["breaks165"]
   },
   {
    "title": "Sekali termuat, tetap termuat",
    "text": ["File-nya tiba dan Strudel menyimpannya di memori. Mulai pukulan berikutnya, break bermain tepat waktu, setiap kali.","Tiap suara <b>dimuat sekali</b>. Hanya pemakaian paling pertama yang menanggung unduhan."],
    "subs": {"out":"beat + break"},
    "metrics": [
     {"label":"File audio termuat","value":"1"},
     {"label":"Pukulan berikutnya","value":"tepat waktu"}
    ],
    "flows": [null,"breaks165"]
   },
   {
    "title": "Solusinya: mainkan pelan sebelum kamu butuh",
    "text": [
     "Jadi Mara melakukan <b>pemanasan</b>. Semenit sebelum kemunculan itu ia menambah break dengan <code>.gain(0.05)</code>, nyaris hening. Unduhannya terjadi saat tidak ada yang menunggu suaranya.",
     "Saat momennya tiba ia menaikkan gain. File-nya sudah ada di memori, dan pukulan keras pertama masuk tepat."
    ],
    "takeaway": "Sample baru bisa kehilangan pukulan pertamanya. Picu sekali, pelan-pelan, sebelum momen yang penting.",
    "subs": {"cache":"breaks165, siap lebih awal","out":"beat + break"},
    "metrics": [
     {"label":"Gain pemanasan","value":"0,05"},
     {"label":"Pukulan keras pertama","value":"tepat waktu"}
    ],
    "flows": ["breaks165",null]
   }
  ],
  "quiz": [
   {
    "q": "Set Mara memakai kick yang sudah ia mainkan sepanjang malam dan sample vokal yang belum pernah ia picu. Pukulan pertama mana yang berisiko hening?",
    "options": ["Vokal: file audionya baru diunduh saat pertama kali dimainkan","Kick: file yang sering dipakai dikeluarkan dari memori","Keduanya: setiap pukulan mengunduh file-nya lagi","Tidak ada: semua audio diunduh saat halaman dibuka"],
    "why": "Di awal hanya peta nama dan URL yang dimuat. Tiap file audio diambil saat pertama dipakai lalu disimpan, jadi hanya suara yang belum pernah dimainkan yang berisiko."
   },
   {
    "q": "Apa yang diunduh samples('github:tidalcycles/dirt-samples') saat Mara menjalankannya?",
    "options": ["Satu file, strudel.json, yang memetakan nama suara ke URL audio","Setiap file audio di repositori","Hanya file audio yang disebut kodenya","Tidak ada, sampai suara pertama dimainkan"],
    "why": "samples() memuat sebuah peta. Audio di balik tiap nama tetap di server sampai sebuah pattern memainkan nama itu untuk pertama kali."
   }
  ]
 },
 "chop-a-break-into-pieces": {
  "title": "Potong sample panjang jadi bagian yang bisa dimainkan",
  "summary": "Mara punya rekaman drum break dan ingin membuat ritmenya sendiri dari situ. slice memotong rekaman menjadi 8 potongan bernomor, dan sebuah pattern angka memainkannya dengan urutan baru.",
  "nodes": {
   "brk": {"label":"breaks165","sub":"satu rekaman drum panjang","tag":"sample"},
   "cut": {"label":".slice(8, \"…\")","sub":"potong, lalu main per nomor","tag":"fungsi"},
   "b0": {"label":"0","sub":"potongan"},
   "b1": {"label":"1","sub":"potongan"},
   "b2": {"label":"2","sub":"potongan"},
   "b3": {"label":"3","sub":"potongan"},
   "b4": {"label":"4","sub":"potongan"},
   "b5": {"label":"5","sub":"potongan"},
   "b6": {"label":"6","sub":"potongan"},
   "b7": {"label":"7","sub":"potongan"},
   "c0": {"label":"0","sub":"di 0 s"},
   "c1": {"label":"3","sub":"di 0,25 s"},
   "c2": {"label":"2","sub":"di 0,5 s"},
   "c3": {"label":"1","sub":"di 0,75 s"},
   "c4": {"label":"4","sub":"di 1 s"},
   "c5": {"label":"7","sub":"di 1,25 s"},
   "c6": {"label":"6","sub":"di 1,5 s"},
   "c7": {"label":"5","sub":"di 1,75 s"},
   "tip": {"label":"Urutannya adalah pattern biasa","sub":"jeda, kurung, dan * bisa dipakai: \"0 ~ 0 3 [4 4] 7 6 ~\""}
  },
  "edges": {"b-c":"potong 8"},
  "groups": {"gb":"rekamannya, dipotong jadi 8 potongan sama besar","gc":"satu siklus = 2 s"},
  "steps": [
   {
    "title": "Satu rekaman panjang",
    "text": [
     "Dari library sample, Mara memuat <code>breaks165</code>, sebuah <b>drum break</b>: seorang drummer memainkan pattern penuh berisi kick, snare, dan hi-hat, direkam sebagai satu sample panjang.",
     "<code>s(\"breaks165\")</code> memulai rekaman itu dari awalnya sekali per siklus. Ia hanya bisa menerima ritme sang drummer apa adanya."
    ],
    "metrics": [
     {"label":"Sample","value":"1"},
     {"label":"Potongan yang bisa dimainkan","value":"1"}
    ]
   },
   {
    "title": "slice(8) memotongnya jadi 8 potongan",
    "text": [
     "Ia merangkai <code>.slice(8, …)</code>. Argumen pertama mengatakan berapa potongan sama besar yang dibuat. Tiap potongan adalah satu <b>slice</b>, dan slice-nya dinomori dari 0 sampai 7.",
     "Slice 0 adalah seperdelapan pertama rekaman, slice 7 yang terakhir."
    ],
    "metrics": [
     {"label":"Potongan","value":"8"},
     {"label":"Dinomori","value":"0 sampai 7"}
    ]
   },
   {
    "title": "Pattern angka memilih urutannya",
    "text": [
     "Argumen kedua adalah pattern nomor slice: <code>\"0 3 2 1 4 7 6 5\"</code>. Inilah <b>urutan main</b>-nya.",
     "Delapan angka berbagi siklus 2 s, jadi ada delapan slot 0,25 s. Tiap slot memainkan slice yang nomornya tertulis di sana."
    ],
    "metrics": [
     {"label":"Slot per siklus","value":"8"},
     {"label":"Tiap slot","value":"0,25 s"}
    ]
   },
   {
    "title": "Slice 1 dan 3 bertukar tempat",
    "text": [
     "Ikuti dua potongan. Slice 3 kini bermain di slot kedua, di 0,25 s. Slice 1 bermain di slot keempat, di 0,75 s. Keduanya sudah <b>bertukar</b>.",
     "Slice 5 dan 7 bertukar dengan cara yang sama. Suara drumnya milik sang drummer, tapi ritmenya kini milik Mara."
    ],
    "takeaway": "slice(8, \"…\"): potong jadi 8, lalu mainkan potongannya sesuai urutan angka.",
    "metrics": [
     {"label":"Slice 3 bermain di","value":"0,25 s"},
     {"label":"Slice 1 bermain di","value":"0,75 s"}
    ],
    "flows": ["slice 3","slice 1"]
   },
   {
    "title": "Angka-angkanya adalah mini-notation",
    "text": [
     "Urutannya ditulis dalam kutip ganda, jadi semua dari langkah-langkah sebelumnya berlaku di sini: angka bisa berulang, <code>~</code> meninggalkan lubang, kurung memadatkan dua slice ke satu slot.",
     "Satu rekaman telah menjadi <b>drum kit</b> kecil berisi 8 suara yang Mara mainkan dengan nomor."
    ],
    "takeaway": "Sample panjang ditambah slice memberimu potongan yang bisa dijadikan pattern seperti suara lain.",
    "metrics": [
     {"label":"Sample","value":"1"},
     {"label":"Potongan yang bisa dimainkan","value":"8"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan s(\"breaks165\").slice(4, \"3 2 1 0\"). Apa yang ia dengar dalam satu siklus?",
    "options": [
     "Empat perempat break dengan urutan terbalik, tiap perempatnya sendiri bermain maju",
     "Seluruh rekaman dimainkan mundur, seperti kaset yang diputar terbalik",
     "Hanya perempat terakhir break, empat kali",
     "Break dengan kecepatan empat kali lipat"
    ],
    "why": "slice memotong sample menjadi potongan bernomor dan pattern menentukan urutannya. Urutannya berubah; audio di dalam tiap potongan tidak."
   },
   {
    "q": "Pada tempo default (siklus = 2 s), apa yang dimainkan s(\"breaks165\").slice(8, \"0 0 0 0\")?",
    "options": ["Seperdelapan pertama break empat kali, sekali tiap 0,5 s","Paruh pertama break, karena empat potongan dimainkan","Seperdelapan pertama sekali, lalu hening","Kedelapan potongan berurutan, dua kali lebih cepat"],
    "why": "Angka pertama adalah jumlah potongan; pattern menentukan potongan mana yang bermain di tiap slot. Empat item berarti empat slot 0,5 s, semuanya memainkan slice 0."
   }
  ]
 }
});
