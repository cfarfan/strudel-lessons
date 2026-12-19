// Bahasa Indonesia: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "a-pattern-answers-questions-about-time": {
  "title": "Pattern menjawab pertanyaan tentang waktu",
  "summary": "Mara membayangkan pattern-nya sebagai pita dengan playhead. Ternyata ia hal lain: sebuah aturan yang bisa mengatakan apa yang terjadi di rentang waktu mana pun, tanpa ingatan tentang posisinya.",
  "nodes": {
   "sched": {"label":"Scheduler","sub":"yang bertanya"},
   "pat": {"label":"Pattern","sub":"\"c3 [eb3 g3]\""},
   "h0": {"label":"c3","sub":"0 → 1/2"},
   "h1": {"label":"eb3","sub":"1/2 → 3/4"},
   "h2": {"label":"g3","sub":"3/4 → 1"},
   "rule": {"label":"Tanpa playhead, tanpa ingatan","sub":"pertanyaan yang sama selalu mendapat jawaban yang sama"}
  },
  "edges": {"q":"rentang waktu"},
  "groups": {"g1":"jawabannya"},
  "steps": [
   {
    "title": "Bukan pita",
    "text": [
     "Wajar kalau membayangkan pattern Mara sebagai pita: daftar not dengan playhead yang bergerak di sepanjangnya dan mengingat posisinya.",
     "Strudel bekerja dengan cara lain. Pattern adalah <b>fungsi waktu</b>: kamu memberinya satu rentang waktu, ia memberitahumu apa yang terjadi di rentang itu. Harus ada yang bertanya, dan itu tugas scheduler."
    ]
   },
   {
    "title": "Pertanyaan: apa yang terjadi dari siklus 0 sampai 1?",
    "text": [
     "Tanyai pattern itu tentang siklus pertama. Ia menjawab dengan tiga event. Strudel menyebut event sebagai <b>hap</b>.",
     "c3 mengisi paruh pertama siklus. Kurung memadatkan eb3 dan g3 ke paruh kedua, seperempat masing-masing. Dalam detik: c3 berlangsung 1 s, dua lainnya 0,5 s masing-masing."
    ],
    "labels": {"q":"siklus 0 sampai 1?"},
    "metrics": [
     {"label":"Ditanya","value":"siklus 0 sampai 1"},
     {"label":"Hap di jawaban","value":"3"}
    ],
    "flows": [null,"3 hap"]
   },
   {
    "title": "Hap adalah nilai dengan awal dan akhir",
    "text": [
     "Tiap hap membawa tiga hal: apa yang dimainkan, kapan mulainya, dan kapan berakhirnya. Awal dan akhir itu bersama-sama adalah <b>rentang waktu</b>-nya, diukur dalam siklus.",
     "Tidak ada apa pun di dalam hap yang berkata \"mainkan aku setelah yang sebelumnya\". Setiap hap tahu tempatnya sendiri dalam waktu."
    ],
    "metrics": [
     {"label":"c3","value":"0 s sampai 1 s"},
     {"label":"eb3","value":"1 s sampai 1,5 s"},
     {"label":"g3","value":"1,5 s sampai 2 s"}
    ],
    "callout": "value: c3 · begin: 0 · end: 1/2"
   },
   {
    "title": "Pertanyaan lebih kecil, jawaban lebih kecil",
    "text": [
     "Tanyakan hanya paruh kedua siklus, dari 1/2 sampai 1. Jawabannya berisi eb3 dan g3. c3 tidak ada di rentang itu, jadi tidak ikut.",
     "Menanyai pattern tentang satu rentang waktu disebut <b>query</b>. Rentangnya bisa satu siklus penuh, setengahnya, atau beberapa milidetik."
    ],
    "labels": {"q":"siklus 1/2 sampai 1?"},
    "metrics": [
     {"label":"Ditanya","value":"siklus 1/2 sampai 1"},
     {"label":"Hap di jawaban","value":"2"}
    ],
    "flows": [null,"2 hap"]
   },
   {
    "title": "Siklus 7 semudah siklus 0",
    "text": [
     "Sekarang tanyakan siklus 7 sampai 8, 14 detik sejak musik mulai. Pattern langsung menjawab: c3 dari 7 sampai 7 1/2, eb3 sampai 7 3/4, g3 sampai 8.",
     "Ia tidak memainkan siklus 0 sampai 6 dulu. Ia menghitung jawabannya dari angka-angka di pertanyaan, seperti rumus. Ia <b>stateless</b>: ia tidak menyimpan posisi."
    ],
    "takeaway": "Pattern tidak menyimpan posisi. Rentang waktu mana pun bisa ditanyakan kapan saja.",
    "subs": {"h0":"7 → 7 1/2","h1":"7 1/2 → 7 3/4","h2":"7 3/4 → 8"},
    "labels": {"q":"siklus 7 sampai 8?"},
    "metrics": [
     {"label":"Ditanya","value":"siklus 7 sampai 8"},
     {"label":"Siklus dimainkan dulu","value":"0"}
    ],
    "flows": [null,"3 hap"]
   },
   {
    "title": "Pertanyaan sama, jawaban sama",
    "text": [
     "Karena pattern tidak mengingat apa-apa, bertanya dua kali tentang rentang yang sama memberi hap yang sama dua kali. Programmer menyebut hal seperti ini <b>pure function</b>.",
     "Kamu sudah bertemu satu akibatnya: peluang yang berulang, siklus demi siklus. Pelajaran berikutnya menunjukkan akibat terbesarnya: mengubah kode saat musik bermain."
    ],
    "takeaway": "Pattern = fungsi dari satu rentang waktu ke hap-hap di dalamnya.",
    "labels": {"q":"rentang waktu apa pun"}
   }
  ],
  "quiz": [
   {
    "q": "Pattern \"bd sd\" ditanya apa yang terjadi dari siklus 99 sampai 100. Apa yang harus terjadi dulu?",
    "options": [
     "Tidak ada: ia langsung menghitung jawabannya (bd dari 99 sampai 99 1/2, sd dari 99 1/2 sampai 100)",
     "Ia harus memainkan siklus 0 sampai 98 untuk mencapai posisi itu",
     "Ia harus mencari posisi 99 di daftar not yang tersimpan",
     "Ia harus menunggu sampai jam mencapai siklus 99"
    ],
    "why": "Pattern adalah fungsi waktu dan tidak menyimpan posisi. Rentang waktu mana pun bisa ditanyakan langsung, dan jawabannya dihitung dari rentang itu sendiri."
   },
   {
    "q": "Pattern \"c3 eb3 g3 bb3\" ditanya tentang rentang dari 1/2 sampai 1 di siklus pertama. Hap mana yang ada di jawabannya?",
    "options": ["g3 dan bb3","c3 dan eb3","Keempat not","Hanya bb3"],
    "why": "Empat not berbagi siklus, seperempat masing-masing. Sebuah query mengembalikan hap di dalam rentang yang ditanyakan: g3 (1/2 sampai 3/4) dan bb3 (3/4 sampai 1)."
   }
  ]
 },
 "the-scheduler-asks-every-50-ms": {
  "title": "Kenapa kamu bisa mengubah kode di tengah lagu",
  "summary": "Mara membuka filter bass-nya saat bass itu bermain dan beat-nya tidak pernah tersandung: scheduler menanyai pattern saat ini tentang 50 ms berikutnya, lagi dan lagi, dan pertanyaan berikutnya tinggal diajukan ke pattern baru.",
  "nodes": {
   "mara": {"label":"Mara","sub":"mengedit live"},
   "editor": {"label":"Editor kode","sub":"strudel.cc","tag":"REPL"},
   "patA": {"label":"Pattern A","sub":"bass dengan .lpf(800)"},
   "patB": {"label":"Pattern B","sub":"bass dengan .lpf(2000)"},
   "sched": {"label":"Scheduler","sub":"bertanya tiap 50 ms"},
   "out": {"label":"Speaker","sub":"bass line-nya","tag":"audio"}
  },
  "edges": {"m-e":"mengetik","e-a":"Ctrl+Enter","qa":"50 ms berikutnya?","ha":"hap","s-o":"0,1 s di depan","e-b":"Ctrl+Enter","qb":"50 ms berikutnya?","hb":"hap"},
  "steps": [
   {
    "title": "Teka-tekinya",
    "text": [
     "Bass Mara sedang bermain. Ia mengubah <code>.lpf(800)</code> menjadi <code>.lpf(2000)</code>, menekan Ctrl+Enter, dan suaranya terbuka. Beat-nya tidak tersandung, tidak mulai ulang, tidak melompat.",
     "Pemutar musik harus menghentikan file lama dan memuat yang baru. Strudel melakukan <b>pembaruan tanpa jeda</b>. Pelajaran sebelumnya menyimpan alasannya: pattern tidak menyimpan posisi."
    ]
   },
   {
    "title": "Scheduler bertanya tiap 50 ms",
    "text": [
     "Pattern tidak membuat suara sendiri. Bagian Strudel yang disebut <b>scheduler</b> menjalankan sebuah jam dan, tiap 50 milidetik, menanyai pattern saat ini satu hal: apa yang terjadi di irisan waktu kecil berikutnya?",
     "Itu 20 pertanyaan per detik, dan 40 untuk setiap siklus 2 s. Tiap jawaban berisi segelintir hap, sering kali tidak ada."
    ],
    "metrics": [
     {"label":"Satu pertanyaan tiap","value":"50 ms"},
     {"label":"Per detik","value":"20"},
     {"label":"Per siklus","value":"40"}
    ]
   },
   {
    "title": "Hap dipesan 0,1 s di depan",
    "text": [
     "Scheduler menyerahkan tiap hap ke mesin audio dengan waktu mulai yang persis, sekitar 0,1 s di masa depan. Jarak awal ini adalah <b>lookahead</b>.",
     "Ia memberi browser waktu untuk menyiapkan suaranya, jadi setiap not mulai tepat waktu bahkan saat komputer sedang sibuk."
    ],
    "metrics": [
     {"label":"Lookahead","value":"0,1 s"}
    ]
   },
   {
    "title": "Ctrl+Enter membangun pattern kedua",
    "text": [
     "Sekarang Mara menekan Ctrl+Enter. Strudel membaca kodenya lagi dan membangun pattern baru, B, dengan filter di 2000 Hz.",
     "Tidak ada yang dihentikan. Untuk sesaat ini kedua pattern ada, dan scheduler hanya punya satu tugas kecil tersisa: sebuah <b>pertukaran</b>. Ia mencatat bahwa B kini pattern saat ini."
    ],
    "labels": {"m-e":".lpf(2000)"},
    "metrics": [
     {"label":"Pattern A","value":"masih menjawab"},
     {"label":"Pattern B","value":"siap"}
    ]
   },
   {
    "title": "Pertanyaan berikutnya diajukan ke B",
    "text": [
     "Paling lama 50 ms kemudian scheduler bertanya lagi, dan pertanyaan ini diajukan ke pattern B. Jamnya tidak berhenti, jadi pertanyaannya tentang saat yang sama dalam lagu seperti kalau diajukan ke A.",
     "B tidak punya posisi yang harus dikejar. Ia langsung menjawab untuk <b>saat dalam siklus</b> itu, dan bass-nya berlanjut, lebih terang."
    ],
    "takeaway": "Jam sama, pattern baru. Tidak ada yang mulai ulang.",
    "subs": {"out":"bass lebih terang"},
    "labels": {"hb":"hap, lpf 2000"},
    "metrics": [
     {"label":"Jam","value":"tidak pernah berhenti"}
    ]
   },
   {
    "title": "Terdengar dalam sekitar 0,15 s",
    "text": [
     "Jumlahkan: paling lama 50 ms sampai pertanyaan berikutnya, ditambah lookahead 0,1 s. Perubahannya sampai ke speaker dalam sekitar 0,15 s.",
     "Keterlambatan itu adalah <b>latensi</b> alat musik ini. Itu kurang dari sepertiga satu ketukan 0,5 s, cukup pendek untuk bermain dengan mengandalkan telinga."
    ],
    "takeaway": "Scheduler menanyai pattern mana pun yang sedang aktif. Itulah kenapa kamu bisa mengubah kode di tengah lagu.",
    "metrics": [
     {"label":"Menunggu pertanyaan","value":"≤ 50 ms"},
     {"label":"Lookahead","value":"+ 100 ms"},
     {"label":"Terdengar dalam","value":"≈ 0,15 s"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Mara menekan Ctrl+Enter di tengah siklus 12 dengan pattern drum baru. Di mana pattern baru itu mulai?",
    "options": ["Di tengah siklus 12, persis di tempat lagunya sekarang","Di awal siklus 0 miliknya sendiri","Di awal siklus 13, setelah pattern lama selesai","Di mana pun playhead pattern lama tersimpan"],
    "why": "Jamnya terus berjalan dan pertanyaan berikutnya, tentang irisan waktu saat ini, diajukan ke pattern baru. Pattern tidak punya posisi sendiri, jadi ia menjawab untuk saat itu."
   },
   {
    "q": "Bayangkan scheduler yang hanya bertanya tiap 500 ms, dengan lookahead 0,1 s yang sama. Berapa penantian terlama sebelum sebuah perubahan terdengar?",
    "options": ["Sekitar 0,6 s","Sekitar 0,15 s","Sekitar 0,1 s","Sekitar 0,5 s"],
    "why": "Kasus terburuk, perubahannya datang tepat setelah sebuah pertanyaan: satu interval penuh menunggu (500 ms) ditambah lookahead (100 ms). Strudel bertanya tiap 50 ms untuk menjaganya di 0,15 s."
   }
  ]
 },
 "controls-merge-into-one-event": {
  "title": "Setiap panggilan berantai menambah satu field ke event",
  "summary": "Mara melihat isi satu hap dari bass line-nya dan menemukan daftar kecil berlabel: tiap panggilan di rantai menulis satu entri, dan mesin audio membaca semuanya.",
  "nodes": {
   "cNote": {"label":"note","sub":"note(\"c2 c3 eb2 g2\")","tag":"control"},
   "cS": {"label":"s","sub":".s(\"sawtooth\")","tag":"control"},
   "cLpf": {"label":"lpf","sub":".lpf(800)","tag":"control"},
   "fNote": {"label":"note: c2"},
   "fS": {"label":"s: sawtooth"},
   "fLpf": {"label":"cutoff: 800"},
   "eng": {"label":"Mesin audio","sub":"membaca setiap field","tag":"audio"},
   "a0": {"label":"bd","sub":"0 s"},
   "a1": {"label":"bd","sub":"0,5 s"},
   "a2": {"label":"bd","sub":"1 s"},
   "a3": {"label":"bd","sub":"1,5 s"},
   "b0": {"label":"n: 0","sub":"paruh pertama siklus"},
   "b1": {"label":"n: 1","sub":"paruh kedua siklus"},
   "c0": {"label":"s: bd, n: 0"},
   "c1": {"label":"s: bd, n: 0"},
   "c2": {"label":"s: bd, n: 1"},
   "c3": {"label":"s: bd, n: 1"}
  },
  "edges": {"n-f":"menulis","s-f":"menambah","l-f":"menambah","f-e":"satu objek"},
  "groups": {"g1":"hap pertama: 0 s sampai 0,5 s"},
  "steps": [
   {
    "title": "Apa isi sebuah hap?",
    "text": [
     "Pattern menjawab dengan hap, dan tiap hap punya rentang waktu dan sebuah <b>nilai</b>. Mara melihat nilai hap pertama dari bass line-nya.",
     "Setelah <code>note(\"c2 c3 eb2 g2\")</code> saja, siklusnya punya 4 hap 0,5 s. Nilai hap pertama adalah daftar dengan satu entri berlabel: note adalah c2."
    ],
    "metrics": [
     {"label":"Hap per siklus","value":"4"},
     {"label":"Field di tiap hap","value":"1"}
    ]
   },
   {
    "title": ".s(\"sawtooth\") menambah field kedua",
    "text": [
     "Panggilan berikutnya di rantai tidak mengubah timing dan tidak mengubah not. Ia menambah satu entri lagi ke setiap hap: s adalah sawtooth.",
     "Fungsi seperti note, s, dan lpf disebut <b>control</b>. Tiap control menulis satu field bernama ke dalam nilai hap."
    ],
    "metrics": [
     {"label":"Hap per siklus","value":"4"},
     {"label":"Field di tiap hap","value":"2"}
    ]
   },
   {
    "title": ".lpf(800) menambah yang ketiga",
    "text": [
     "Panggilan filter melakukan hal yang sama. Satu detail: lpf menyimpan angkanya di bawah nama field <b>cutoff</b>, frekuensi cutoff filter itu.",
     "Hap pertama kini berisi tiga entri. Tiga hap lainnya tampak sama, dengan c3, eb2, dan g2 sebagai note-nya."
    ],
    "metrics": [
     {"label":"Hap per siklus","value":"4"},
     {"label":"Field di tiap hap","value":"3"}
    ],
    "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
   },
   {
    "title": "Mesin audio membaca field-fieldnya",
    "text": [
     "Saat hap itu tiba waktunya, scheduler menyerahkan objek ini ke <b>mesin audio</b>. Ia membaca s untuk memilih suara, note untuk tinggi nada, cutoff untuk filter.",
     "Mesin itu mencari field berdasarkan nama. Itulah kenapa urutan panggilan efek di kodemu tidak penting: hasilnya objek yang sama."
    ],
    "takeaway": "Serantai control membangun satu objek per hap. Mesin audio yang membacanya."
   },
   {
    "title": "Pattern pertama menentukan ritme",
    "text": [
     "Bagaimana kalau dua control punya ritme berbeda? Di <code>s(\"bd*4\").n(\"0 1\")</code> yang pertama punya 4 event, yang kedua 2.",
     "<b>Struktur</b>-nya, artinya kapan sesuatu terjadi, datang dari pattern pertama. Yang belakangan hanya menambah nilainya ke tiap pukulan yang jatuh di dalamnya: 4 pukulan, dengan n 0, 0, 1, 1."
    ],
    "takeaway": "Ritme dari pattern pertama, field tambahan dari sisanya.",
    "metrics": [
     {"label":"s(\"bd*4\")","value":"4 event"},
     {"label":"n(\"0 1\")","value":"2 event"},
     {"label":"Hasil","value":"4 pukulan"}
    ],
    "flows": ["n: 0",null,"n: 1",null]
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan s(\"hh*4\").gain(\"1 0.5\"). Apa yang ia dengar dalam satu siklus?",
    "options": ["4 hi-hat: dua dengan gain 1, lalu dua dengan gain 0,5","2 hi-hat: satu dengan gain 1, satu dengan gain 0,5","4 hi-hat, bergantian gain 1 dan 0,5","6 hi-hat: 4 dari s dan 2 dari gain"],
    "why": "Ritmenya datang dari pattern pertama: 4 hi-hat. gain hanya menambah satu field ke masing-masing. Hi-hat di paruh pertama siklus mendapat 1, yang di paruh kedua mendapat 0,5."
   },
   {
    "q": "Apa nilai hap yang dihasilkan s(\"bd\").room(0.5)?",
    "options": ["{ s: 'bd', room: 0.5 }","Dua hap: { s: 'bd' } dan { room: 0.5 }","File audio dengan reverb yang sudah dicampur","{ s: 'bd' } saja: efek tidak disimpan di hap"],
    "why": "Setiap control di rantai menambah satu field bernama ke objek yang sama. Suaranya dibuat belakangan, saat mesin audio membaca objek itu."
   }
  ]
 }
});
