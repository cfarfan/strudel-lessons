// Bahasa Indonesia: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "commas-stack-layers": {
  "title": "Koma menumpuk lapisan dalam satu siklus",
  "summary": "Mara membangun house beat dari tiga lapisan, kick, clap, dan hi-hat, di dalam satu string. Tiap lapisan mengisi siklus 2 s yang sama, jadi semuanya sejajar.",
  "nodes": {
   "k1": {"label":"bd","sub":"di 0 s"},
   "k2": {"label":"bd","sub":"di 0,5 s"},
   "k3": {"label":"bd","sub":"di 1 s"},
   "k4": {"label":"bd","sub":"di 1,5 s"},
   "c1": {"label":"cp","sub":"di 0,5 s"},
   "c2": {"label":"cp","sub":"di 1,5 s"},
   "h1": {"label":"hh","sub":"di 0,25 s"},
   "h2": {"label":"hh","sub":"di 0,75 s"},
   "h3": {"label":"hh","sub":"di 1,25 s"},
   "h4": {"label":"hh","sub":"di 1,75 s"},
   "bank": {"label":".bank(\"RolandTR909\")","sub":"satu pengaturan untuk ketiga lapisan"}
  },
  "edges": {},
  "groups": {"gk":"bd*4 · kick","gc":"[~ cp]*2 · clap","gh":"[~ hh]*4 · hi-hat"},
  "steps": [
   {
    "title": "Satu lapisan: kick",
    "text": [
     "Mara memulai house beat-nya dengan <code>s(\"bd*4\")</code>: empat kick per siklus, satu tiap 0,5 s. Denyut yang stabil itu adalah <b>beat</b>-nya.",
     "Ia ingin clap dan hi-hat di atasnya. Kalau diketik setelah kick dengan spasi, mereka akan antre di belakangnya dan berbagi waktunya."
    ],
    "metrics": [
     {"label":"Satu siklus","value":"2 s"},
     {"label":"Lapisan","value":"1"},
     {"label":"Pukulan per siklus","value":"4"}
    ]
   },
   {
    "title": "Koma memulai lapisan kedua",
    "text": [
     "Ia mengetik <b>koma</b>, lalu <code>[~ cp]*2</code>. Koma berarti \"pada saat yang sama\". Yang mengikutinya adalah lapisan baru yang mendapat seluruh siklus 2 s untuk dirinya sendiri.",
     "Lapisan clap adalah satu jeda dan satu clap, dimainkan dua kali. Clap-nya mulai di 0,5 s dan 1,5 s."
    ],
    "metrics": [
     {"label":"Satu siklus","value":"2 s"},
     {"label":"Lapisan","value":"2"},
     {"label":"Pukulan per siklus","value":"6"}
    ]
   },
   {
    "title": "Lapisan ketiga untuk hi-hat",
    "text": ["Satu koma lagi, lalu <code>[~ hh]*4</code>: jeda 0,25 s dan hi-hat 0,25 s, empat kali.","Hi-hat mulai di 0,25 s, 0,75 s, 1,25 s, dan 1,75 s. Itu persis di tengah antara dua kick, yaitu <b>off-beat</b>."],
    "metrics": [
     {"label":"Satu siklus","value":"2 s"},
     {"label":"Lapisan","value":"3"},
     {"label":"Pukulan per siklus","value":"10"}
    ]
   },
   {
    "title": "Lapisan-lapisannya sejajar",
    "text": [
     "Tiap lapisan membagi 2 s yang sama dengan caranya sendiri, jadi semua lapisan tetap <b>sinkron</b>. Baca satu kolom ke bawah: clap pertama dan kick kedua sama-sama mulai di 0,5 s.",
     "Clap jatuh di kick 2 dan 4. Hi-hat mengisi lubang di antara kick."
    ],
    "takeaway": "a, b memainkan a dan b bersamaan. Tiap sisi dipadatkan ke siklus yang sama.",
    "metrics": [
     {"label":"Kick 2 + clap 1","value":"0,5 s"},
     {"label":"Kick 4 + clap 2","value":"1,5 s"}
    ]
   },
   {
    "title": "Satu rantai untuk semua lapisan",
    "text": [
     "Ketiga lapisan ada di dalam satu string, jadi mereka satu pattern. Method berantai sesudahnya menjangkau setiap lapisan.",
     "<code>.bank(\"RolandTR909\")</code> memberi kick, clap, dan hi-hat suara drum machine yang sama. Inilah <b>house beat</b> Mara: 10 pukulan per siklus dari satu baris."
    ],
    "takeaway": "Spasi menaruh suara satu demi satu. Koma menaruh lapisan di atas satu sama lain.",
    "metrics": [
     {"label":"Lapisan","value":"3"},
     {"label":"Pukulan per siklus","value":"10"},
     {"label":"Drum machine","value":"TR909"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Pada tempo default (siklus = 2 s), berapa panjang tiap slot hi-hat di s(\"bd sd, hh hh hh\")?",
    "options": ["Sekitar 0,67 s: lapisan hi-hat membagi siklus 2 s dengan 3 itemnya sendiri","0,4 s: lima suara berbagi siklus","1 s: sama dengan bd dan sd","Sekitar 0,33 s: lapisan hi-hat hanya mendapat setengah siklus"],
    "why": "Tiap sisi koma mendapat seluruh siklus untuk dirinya sendiri. Dua item mendapat 1 s masing-masing; tiga item mendapat 2 s ÷ 3 ≈ 0,67 s masing-masing."
   },
   {
    "q": "Mara memainkan s(\"bd*2, hh*4\"). Hi-hat mana yang mulai di saat yang sama dengan kick?",
    "options": ["Hi-hat 1 dan 3, di 0 s dan 1 s","Hi-hat 2 dan 4, di 0,5 s dan 1,5 s","Keempat hi-hat","Tidak ada: koma memainkan lapisan kick dulu, lalu lapisan hi-hat sesudahnya"],
    "why": "Kedua lapisan berbagi siklus 2 s. Kick mulai di 0 s dan 1 s; hi-hat di 0, 0,5, 1, dan 1,5 s. Hi-hat pertama dan ketiga bertepatan dengan kick."
   }
  ]
 },
 "dollar-sign-patterns": {
  "title": "$: memberi tiap bagian barisnya sendiri",
  "summary": "Mara menulis drum, bass, dan melodi di tiga baris dan hanya mendengar satu. Dengan $: di depan, ketiganya bermain bersama, dan _$: membisukan satu tanpa menghapusnya.",
  "nodes": {
   "editor": {"label":"Editor kode","sub":"tiga baris","tag":"REPL"},
   "drums": {"label":"Drum","sub":"diabaikan","tag":"pattern"},
   "bass": {"label":"Bass","sub":"diabaikan","tag":"pattern"},
   "mel": {"label":"Melodi","sub":"baris terakhir: bermain","tag":"pattern"},
   "out": {"label":"Speaker","sub":"melodi saja","tag":"audio"},
   "signs": {"label":"Dua tanda","sub":"$: putar · _$: bisukan"}
  },
  "edges": {"e-d":"baris 1","e-b":"baris 2","e-m":"baris 3"},
  "steps": [
   {
    "title": "Tiga baris, satu suara",
    "text": [
     "Mara mengetik drum, bass, dan melodinya di tiga baris lalu menekan Ctrl+Enter. Ia hanya mendengar melodi piano.",
     "Inilah <b>jebakan baris terakhir</b>. Kalau pattern polos ditulis berurutan, Strudel hanya memainkan yang terakhir. Dua baris di atasnya dibuang."
    ],
    "metrics": [
     {"label":"Baris ditulis","value":"3"},
     {"label":"Baris terdengar","value":"1"}
    ],
    "flows": [null,"melodi"]
   },
   {
    "title": "$: di depan tiap baris",
    "text": [
     "Ia menaruh <b>$:</b> di depan setiap pattern. Tanda dolar dan titik dua memberi tahu Strudel: mainkan yang ini juga, bersama yang lain.",
     "Kini tiga pattern berjalan sekaligus. Mereka memakai jam yang sama, jadi semuanya memulai siklus di saat yang sama."
    ],
    "takeaway": "Satu $: per bagian. Tanpa itu, hanya pattern terakhir yang bermain.",
    "subs": {"drums":"$: 10 pukulan per siklus","bass":"$: 4 not per siklus","mel":"$: 4 not per siklus","out":"ketiga bagian","editor":"tiga baris $:"},
    "labels": {"e-d":"$:","e-b":"$:","e-m":"$:"},
    "metrics": [
     {"label":"Baris ditulis","value":"3"},
     {"label":"Baris terdengar","value":"3"}
    ],
    "flows": ["drum","bass","melodi"]
   },
   {
    "title": "_$: membisukan satu bagian",
    "text": [
     "Di tengah set-nya Mara ingin bass menghilang sebentar. Ia mengetik garis bawah di depannya: <code>_$:</code>, lalu menekan Ctrl+Enter.",
     "Baris itu <b>dibisukan</b>. Kodenya tetap di editor, siap kembali. Drum dan melodi terus bermain."
    ],
    "subs": {"bass":"_$: dibisukan, tidak dihapus","out":"drum + melodi"},
    "labels": {"e-b":"_$:"},
    "metrics": [
     {"label":"Baris ditulis","value":"3"},
     {"label":"Baris terdengar","value":"2"}
    ],
    "flows": ["_$:",null,null]
   },
   {
    "title": "Hapus garis bawahnya: bass kembali",
    "text": [
     "Enam belas siklus kemudian, yaitu 32 s, ia menghapus garis bawah itu dan menekan Ctrl+Enter. Bass kembali <b>tepat waktu</b> bersama yang lain, karena semua pattern mengikuti jam yang sama.",
     "Satu karakter keluar, satu karakter masuk. Begitulah seorang live coder membangun ketegangan lalu melepasnya."
    ],
    "subs": {"bass":"$: 4 not per siklus","out":"ketiga bagian"},
    "labels": {"e-b":"$:"},
    "metrics": [
     {"label":"Dibisukan selama","value":"16 siklus = 32 s"},
     {"label":"Baris terdengar","value":"3"}
    ],
    "flows": ["$:","bass"]
   },
   {
    "title": "Satu baris per bagian",
    "text": [
     "Mulai dari sini, track Mara adalah daftar baris <code>$:</code>: drum, bass, melodi, dan nanti akor. Tiap baris adalah satu <b>bagian</b> yang bisa ia ubah atau bisukan sendiri.",
     "Ia mengedit satu baris, menekan Ctrl+Enter, dan bagian lain terus bermain seperti tadi."
    ],
    "takeaway": "$: memainkan pattern di samping yang lain. _$: membisukannya dan menyimpan kodenya.",
    "metrics": [
     {"label":"Bagian","value":"3"},
     {"label":"Untuk membisukan satu","value":"1 karakter"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Seorang teman mengetik dua baris tanpa apa pun di depannya: s(\"bd*4\") dan, di bawahnya, note(\"c2 g2\"). Apa yang bermain setelah Ctrl+Enter?",
    "options": ["Hanya not c2 dan g2: pattern terakhir yang menang","Hanya kick: pattern pertama yang menang","Keduanya, kick dan not bersamaan","Tidak ada: dua pattern tanpa $: adalah error"],
    "why": "Tanpa $: hanya pattern terakhir yang dimainkan. Taruh $: di depan tiap baris untuk mendengar keduanya."
   },
   {
    "q": "Mara ingin drum hening untuk breakdown, dan ingin drum kembali nanti dengan satu ketikan. Langkah terbaiknya apa?",
    "options": ["Ubah $: di baris drum menjadi _$: lalu tekan Ctrl+Enter","Hapus baris drum dan ketik ulang nanti","Tekan Ctrl+. lalu Ctrl+Enter saat drum harus kembali","Ganti setiap nama drum di string dengan ~"],
    "why": "_$: membisukan satu pattern dan menyimpan kodenya, jadi satu ketikan mengembalikannya. Ctrl+. akan menghentikan semua bagian."
   }
  ]
 },
 "euclid-spreads-hits-evenly": {
  "title": "Kurung biasa menyebar pukulan secara merata",
  "summary": "Mara ingin tiga kick dalam satu birama yang tidak terdengar kaku. bd(3,8) menyebar 3 pukulan ke 8 langkah untuknya, dan satu angka yang diubah memberi ritme baru.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"\"bd ~ ~ bd ~ ~ bd ~\""},
   "a1": {"label":"bd","sub":"langkah 1"},
   "a2": {"label":"~","sub":"langkah 2"},
   "a3": {"label":"~","sub":"langkah 3"},
   "a4": {"label":"bd","sub":"langkah 4"},
   "a5": {"label":"~","sub":"langkah 5"},
   "a6": {"label":"~","sub":"langkah 6"},
   "a7": {"label":"bd","sub":"langkah 7"},
   "a8": {"label":"~","sub":"langkah 8"},
   "b1": {"label":"hh","sub":"langkah 1"},
   "b2": {"label":"~","sub":"langkah 2"},
   "b3": {"label":"hh","sub":"langkah 3"},
   "b4": {"label":"hh","sub":"langkah 4"},
   "b5": {"label":"~","sub":"langkah 5"},
   "b6": {"label":"hh","sub":"langkah 6"},
   "b7": {"label":"hh","sub":"langkah 7"},
   "b8": {"label":"~","sub":"langkah 8"},
   "names": {"label":"Ritme lama, nama pendek","sub":"(3,8): tresillo · (5,8): cinquillo, keduanya dari Kuba"}
  },
  "edges": {"g1":"3 langkah","g2":"3 langkah"},
  "groups": {"ga":"kick · 8 langkah 0,25 s","gb":"hi-hat · 8 langkah 0,25 s"},
  "steps": [
   {
    "title": "Tiga kick, diketik dengan tangan",
    "text": [
     "Empat kick per birama terdengar kaku. Mara ingin tiga, dengan jarak yang membuat beat-nya condong ke depan. Ia membagi siklus menjadi 8 <b>langkah</b> 0,25 s dan mengetik semuanya.",
     "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> berhasil, tapi ia harus menghitung jeda, dan satu salah ketik merusak ritmenya."
    ],
    "metrics": [
     {"label":"Langkah","value":"8"},
     {"label":"Tiap langkah","value":"0,25 s"},
     {"label":"Item diketik","value":"8"}
    ]
   },
   {
    "title": "bd(3,8) menulis hal yang sama",
    "text": [
     "Kurung biasa setelah sebuah suara membuat <b>ritme Euclidean</b>. Angka pertama adalah jumlah pukulan, angka kedua adalah jumlah langkah.",
     "<code>bd(3,8)</code> berarti: 3 kick, disebar ke 8 langkah. Strudel yang menaruh jedanya. Hasilnya adalah pattern yang tadi ia ketik dengan tangan."
    ],
    "subs": {"pat":"\"bd(3,8)\""},
    "metrics": [
     {"label":"Pukulan","value":"3"},
     {"label":"Langkah","value":"8"},
     {"label":"Tiap langkah","value":"0,25 s"}
    ]
   },
   {
    "title": "Serata mungkin untuk 3 dalam 8",
    "text": [
     "Delapan langkah tidak bisa dipotong menjadi tiga bagian sama besar. Jadi pukulannya disebar <b>serata mungkin</b>: jaraknya 3 langkah, 3 langkah, dan 2 langkah.",
     "Kick mulai di 0 s, 0,75 s, dan 1,5 s. Jarak terakhir yang pendek itulah yang membuat ritmenya mendorong ke depan."
    ],
    "takeaway": "x(pukulan, langkah): pukulan disebar ke langkah-langkah serata mungkin.",
    "subs": {"a1":"di 0 s","a4":"di 0,75 s","a7":"di 1,5 s"},
    "metrics": [
     {"label":"Jarak","value":"3 + 3 + 2 langkah"},
     {"label":"Dalam detik","value":"0,75 + 0,75 + 0,5"}
    ]
   },
   {
    "title": "Ubah satu angka, dapat ritme baru",
    "text": [
     "Untuk hi-hat ia menambah koma dan <code>hh(5,8)</code>: 5 pukulan di 8 langkah yang sama. Mereka jatuh di langkah 1, 3, 4, 6, dan 7.",
     "Kedua lapisan memakai <b>grid langkah</b> 0,25 s yang sama, jadi kick dan hi-hat saling mengunci. Setiap kick punya hi-hat di atasnya."
    ],
    "subs": {"pat":"\"bd(3,8), hh(5,8)\""},
    "metrics": [
     {"label":"Kick","value":"3 dari 8 langkah"},
     {"label":"Hi-hat","value":"5 dari 8 langkah"},
     {"label":"Pukulan per siklus","value":"8"}
    ]
   },
   {
    "title": "Satu notasi pendek, banyak ritme klasik",
    "text": [
     "Pattern-pattern ini jauh lebih tua dari komputer. Tiga dalam delapan adalah <b>tresillo</b> dari Kuba; lima dalam delapan adalah cinquillo.",
     "Banyak ritme tradisional dari seluruh dunia ternyata adalah sejumlah pukulan yang disebar merata ke sejumlah langkah. Mara bisa mencobanya dengan mengubah dua angka."
    ],
    "takeaway": "Pilih berapa pukulan dan berapa langkah. Strudel yang mengatur jaraknya untukmu.",
    "metrics": [
     {"label":"(3,8)","value":"tresillo"},
     {"label":"(5,8)","value":"cinquillo"},
     {"label":"Angka diketik","value":"2 per ritme"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Pada tempo default (siklus = 2 s), kapan dua clap dari s(\"cp(2,8)\") mulai?",
    "options": ["Di 0 s dan 1 s: langkah 1 dan 5, sejauh mungkin satu sama lain","Di 0 s dan 0,25 s: dua langkah pertama","Di 0,5 s dan 1,5 s: di ketukan 2 dan 4","Di 0 s dan 2 s: satu di tiap batas siklus"],
    "why": "Dua pukulan yang disebar merata ke 8 langkah berjarak 4 langkah. Tiap langkah 0,25 s, jadi clap mulai di 0 s dan 1 s."
   },
   {
    "q": "Pattern mana yang kick-nya ada di saat yang sama dengan s(\"bd(4,8)\")?",
    "options": ["s(\"bd*4\"): satu kick tiap 0,5 s","s(\"bd*8\"): satu kick di setiap langkah","s(\"bd(3,8)\") dengan satu kick tambahan di akhir","s(\"[bd bd bd bd] ~\"): empat kick di paruh pertama"],
    "why": "Empat pukulan yang disebar merata ke 8 langkah jatuh di setiap langkah kedua: 0, 0,5, 1, dan 1,5 s. Itu timing yang sama dengan empat kick yang sama rata."
   }
  ]
 }
});
