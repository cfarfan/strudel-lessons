// Bahasa Indonesia: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "scale-degrees-cannot-be-wrong": {
  "title": "Hitung posisi di tangga nada dan tidak ada not yang salah",
  "summary": "Mara menebak nomor not untuk melodinya dan satu bentrok dengan bass. Kalau ia menghitung posisi di tangga nada, setiap angka yang ia ketik cocok dengan nada dasarnya.",
  "nodes": {
   "nums": {"label":"Melodi","sub":"note(\"60 62 64 67\")","tag":"pattern"},
   "scale": {"label":".scale(name)","sub":"name: \"C4:minor\"","tag":"fungsi"},
   "out": {"label":"Speaker","sub":"di atas bass","tag":"audio"},
   "k0": {"label":"0","sub":"c4"},
   "k1": {"label":"1","sub":"d4"},
   "k2": {"label":"2","sub":"eb4"},
   "k3": {"label":"3","sub":"f4"},
   "k4": {"label":"4","sub":"g4"},
   "k5": {"label":"5","sub":"ab4"},
   "k6": {"label":"6","sub":"bb4"},
   "k7": {"label":"7","sub":"c5"}
  },
  "edges": {},
  "groups": {"row":"tangga nadanya, posisi demi posisi"},
  "steps": [
   {
    "title": "Jebakannya: menebak nomor not",
    "text": [
     "Mara ingin melodi di atas bass-nya. Ia menebak angka: <code>note(\"60 62 64 67\")</code>. Tiga not aman, tapi 64 adalah e4, dan bass-nya memainkan e mol.",
     "Keduanya saling bergesekan. Track-nya ada di <b>nada dasar</b> C minor, dan e bukan salah satu notnya."
    ],
    "metrics": [
     {"label":"Not yang cocok","value":"3 dari 4"}
    ],
    "flows": ["60 62","64 = e4"],
    "callout": "e4 melawan eb di bass: bentrok"
   },
   {
    "title": "Tangga nada adalah daftar not yang cocok",
    "text": [
     "<b>Tangga nada</b> adalah daftar pendek not yang enak didengar bersama. C minor punya 7: c, d, e mol, f, g, a mol, b mol. Setelah itu datang c lagi, satu oktaf ke atas.",
     "Di Strudel kamu menyebut namanya: <code>.scale(\"C4:minor\")</code>. Angka 4 adalah oktaf tempat daftarnya mulai."
    ],
    "metrics": [
     {"label":"Not di C minor","value":"7"}
    ]
   },
   {
    "title": "n menghitung posisi, mulai dari 0",
    "text": [
     "Kini Mara menulis posisi, bukan tuts piano: <code>n(\"0 2 4 7\")</code>. Tiap angka adalah <b>posisi di tangga nada</b>, dihitung dari 0.",
     "Posisi 0 adalah c4, 2 adalah eb4, 4 adalah g4, dan 7 adalah c5. Empat not, 0,5 s masing-masing, semuanya sesuai nada dasar."
    ],
    "takeaway": "n memilih posisi, scale mengubahnya menjadi not dari nada dasar itu.",
    "subs": {"nums":"n(\"0 2 4 7\")","out":"c4 eb4 g4 c5"},
    "metrics": [
     {"label":"Posisi","value":"0 2 4 7"},
     {"label":"Not","value":"c eb g c"},
     {"label":"Not yang cocok","value":"4 dari 4"}
    ],
    "flows": ["0 2 4 7","c eb g c"]
   },
   {
    "title": "Ubah satu angka: tetap cocok",
    "text": [
     "Ia mengubah 4 menjadi 5: <code>n(\"0 2 5 7\")</code>. Not ketiga pindah dari g4 ke ab4, not berikutnya di daftar.",
     "Angka apa pun yang ia ketik mendarat di not tangga nada, jadi <b>tidak ada angka yang salah</b>. Ia bisa berimprovisasi di depan penonton tanpa takut."
    ],
    "subs": {"nums":"n(\"0 2 5 7\")","out":"c4 eb4 ab4 c5"},
    "metrics": [
     {"label":"Posisi","value":"0 2 5 7"},
     {"label":"Not","value":"c eb ab c"},
     {"label":"Not yang cocok","value":"4 dari 4"}
    ],
    "flows": ["0 2 5 7"]
   },
   {
    "title": "Ubah tangga nadanya: semua not ikut",
    "text": [
     "Kembali ke <code>\"0 2 4 7\"</code>. Kini ia hanya mengubah namanya, menjadi <code>.scale(\"C4:major\")</code>. Tiga not di daftar berubah: e, a, dan b kehilangan mol-nya.",
     "Angka yang sama kini menghasilkan c, e, g, c. Pergantian itu adalah beda antara <b>minor</b> (lebih gelap) dan mayor (lebih terang)."
    ],
    "subs": {"nums":"n(\"0 2 4 7\")","out":"c4 e4 g4 c5","scale":"name: \"C4:major\"","k2":"e4","k5":"a4","k6":"b4"},
    "metrics": [
     {"label":"Posisi","value":"0 2 4 7"},
     {"label":"Di C mayor","value":"c e g c"}
    ],
    "flows": ["c e g c"]
   },
   {
    "title": "Melodi Mara, sesuai nada dasar",
    "text": [
     "Bass-nya di C minor, jadi Mara kembali ke <code>\"C4:minor\"</code> dan menambah <code>.s(\"piano\")</code> untuk memainkan melodi dengan <b>sample</b> piano.",
     "Mulai sekarang ia menulis melodi sebagai angka-angka kecil dan membiarkan tangga nada memilih tuts pianonya."
    ],
    "takeaway": "Tulis posisi, sebut tangga nadanya sekali, dan setiap not cocok dengan nada dasar.",
    "subs": {"out":"piano: c eb g c","scale":"name: \"C4:minor\"","k2":"eb4","k5":"ab4","k6":"bb4"},
    "metrics": [
     {"label":"Not","value":"c eb g c"},
     {"label":"Tiap not","value":"0,5 s"}
    ],
    "flows": ["0 2 4 7","c eb g c"]
   }
  ],
  "quiz": [
   {
    "q": "Apa yang dimainkan n(\"0 1 2\").scale(\"C4:minor\")?",
    "options": ["c4, d4, eb4","c4, c#4, d4","c4, d4, e4","c4, eb4, g4"],
    "why": "Angkanya adalah posisi di tangga nada, dihitung dari 0. C minor dimulai dengan c, d, e mol, jadi posisi 0, 1, 2 adalah ketiga not itu."
   },
   {
    "q": "Besok Mara bermain dengan teman yang track-nya di A minor. Melodinya n(\"0 2 4 7\").scale(\"C4:minor\"). Perubahan terkecil apa yang membuatnya cocok?",
    "options": ["Ubah nama tangga nada menjadi \"A4:minor\" dan pertahankan angkanya","Cari empat angka baru dan pertahankan \"C4:minor\"","Ganti n(...) dengan note(...) dan pertahankan sisanya"],
    "why": "Angkanya hanya mengatakan posisi mana yang dimainkan. Tangga nada yang menentukan posisi itu not apa, jadi mengubah namanya memindahkan semua not sekaligus."
   }
  ]
 },
 "chords-by-name": {
  "title": "Sebut nama akornya, Strudel mencari notnya",
  "summary": "Mara ingin akor piano di bawah melodinya. Mengetik setiap not dengan tangan bisa, tapi dua nama akor dan satu fungsi memberinya hal yang sama dengan perpindahan yang halus.",
  "nodes": {
   "hand": {"label":"Dengan tangan","sub":"note(\"[c3,eb3,g3]\")","tag":"pattern"},
   "names": {"label":"Nama akor","sub":"chord(\"<Cm7 Fm7>\")","tag":"pattern"},
   "voi": {"label":".voicing()","sub":"nama menjadi not","tag":"fungsi"},
   "out": {"label":"Speaker","sub":"3 not sekaligus","tag":"audio"},
   "h3": {"label":"g3"},
   "h2": {"label":"eb3"},
   "h1": {"label":"c3"},
   "a4": {"label":"bb"},
   "a3": {"label":"g"},
   "a2": {"label":"eb"},
   "a1": {"label":"c"},
   "b4": {"label":"eb"},
   "b3": {"label":"c"},
   "b2": {"label":"ab"},
   "b1": {"label":"f"},
   "share": {"label":"Not bersama","sub":"c dan eb ada di kedua akor"}
  },
  "edges": {},
  "groups": {"g1":"siklus 1 · Cm7","g2":"siklus 2 · Fm7"},
  "steps": [
   {
    "title": "Akor adalah beberapa not sekaligus",
    "text": [
     "Mara ingin harmoni di bawah melodinya. <b>Akor</b> adalah beberapa not yang dimainkan pada saat yang sama.",
     "Ia sudah kenal alatnya: koma memainkan hal-hal secara paralel. <code>note(\"[c3,eb3,g3]\")</code> menumpuk tiga not, dan ketiganya berbunyi bersama selama seluruh siklus 2 s."
    ],
    "metrics": [
     {"label":"Not sekaligus","value":"3"},
     {"label":"Lamanya","value":"2 s"}
    ],
    "flows": ["c3","eb3"]
   },
   {
    "title": "Akor punya nama",
    "text": [
     "Mengetik setiap not jadi lambat. Musisi memakai <b>nama akor</b>: huruf nada dasar ditambah jenisnya. Cm7 berarti c, e mol, g, b mol. Fm7 berarti f, a mol, c, e mol.",
     "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> menyebut satu akor per siklus: 2 s Cm7, lalu 2 s Fm7."
    ],
    "metrics": [
     {"label":"Cm7","value":"c eb g bb"},
     {"label":"Fm7","value":"f ab c eb"},
     {"label":"Loop","value":"2 akor = 4 s"}
    ]
   },
   {
    "title": ".voicing() mengubah nama menjadi not",
    "text": [
     "Nama belum menjadi suara. <code>.voicing()</code> mencari tiap nama dan memberi speaker not sungguhan: huruf-huruf Cm7 disebar di keyboard, lalu huruf-huruf Fm7.",
     "Mara mengetik dua nama pendek. <b>Fungsi voicing</b> memilih setiap not untuknya."
    ],
    "takeaway": "chord() menyebut nama akornya. voicing() memilih notnya.",
    "subs": {"out":"satu akor penuh sekaligus"},
    "metrics": [
     {"label":"Diketik","value":"2 nama"},
     {"label":"Dimainkan","value":"2 akor penuh"}
    ],
    "flows": ["Cm7","c eb g bb"]
   },
   {
    "title": "Ia menjaga not-notnya tetap berdekatan",
    "text": [
     "Akor yang sama bisa disusun dengan banyak cara, dari rendah ke tinggi. Satu susunan disebut <b>voicing</b>.",
     "Untuk tiap akor, <code>.voicing()</code> memilih susunan yang tetap di bagian keyboard yang sama, seperti pianis yang nyaris tidak menggeser tangannya. Di sini itu mudah: kedua akor berisi c dan e mol."
    ],
    "metrics": [
     {"label":"Not bersama","value":"c, eb"},
     {"label":"Lompatan","value":"kecil"}
    ],
    "flows": ["Fm7","not terdekat"]
   },
   {
    "title": "Akor Mara",
    "text": [
     "Ia menambah <code>.s(\"piano\")</code> dan akornya bergabung ke track: Cm7 selama satu siklus, Fm7 di siklus berikutnya, berputar terus tiap 4 s.",
     "Untuk mencoba <b>progresi</b> lain (sederet akor) ia cukup mengedit nama di antara kurung sudut."
    ],
    "takeaway": "Tulis nama akor. Biarkan voicing() memilih not yang berdekatan.",
    "subs": {"out":"akor piano"},
    "metrics": [
     {"label":"Tiap akor","value":"2 s"},
     {"label":"Loop","value":"4 s"}
    ],
    "flows": ["Cm7","Fm7","not"]
   }
  ],
  "quiz": [
   {
    "q": "Apa yang dimainkan note(\"[c3,e3,g3] [f3,a3,c4]\") dalam satu siklus 2 s?",
    "options": ["Dua akor tiga not, 1 s masing-masing","Enam not satu demi satu, 0,33 s masing-masing","Keenam not bersamaan selama 2 s","Satu akor per siklus, jadi loop-nya 4 s"],
    "why": "Koma menumpuk not pada saat yang sama, dan dua grup kurung itu adalah dua slot berurutan: 2 s / 2 = 1 s per akor."
   },
   {
    "q": "Mara menulis chord(\"<Cm7 Fm7 Gm7>\").voicing(). Apa yang dilakukan .voicing() untuknya?",
    "options": ["Mengubah tiap nama menjadi not, disusun agar akor-akornya tetap berdekatan","Memainkan not tiap akor satu demi satu","Membuat ketiga akor berbunyi di siklus yang sama"],
    "why": "voicing() mencari tiap nama akor dan memilih susunan notnya di sekitar bagian keyboard yang sama, jadi hanya perlu sedikit gerakan antarakor. Kurung sudut tetap memberi satu akor per siklus."
   }
  ]
 }
});
