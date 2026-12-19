// Bahasa Indonesia: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "see-what-is-playing": {
  "title": "Lihat apa yang kamu dengar",
  "summary": "Tiga pattern bermain sekaligus dan salah satunya terdengar kasar. Mara memakai highlighting, pianoroll, scope, dan warna untuk melihat baris mana yang membuat suara mana.",
  "nodes": {
   "drums": {"label":"Drum","sub":"s(\"bd*4, [~ cp]*2\")"},
   "bass": {"label":"Bass","sub":"note(\"c2 c3 eb2 g2\")"},
   "mel": {"label":"Melodi","sub":"n(\"0 2 4 7\")"},
   "b0": {"label":"c2"},
   "b1": {"label":"c3"},
   "b2": {"label":"eb2"},
   "b3": {"label":"g2"},
   "m0": {"label":"0"},
   "m1": {"label":"2"},
   "m2": {"label":"4"},
   "m3": {"label":"7"},
   "scope": {"label":"Scope","sub":"gelombang bass","tag":"gambar"},
   "roll": {"label":"Pianoroll","sub":"not melodi","tag":"gambar"},
   "out": {"label":"Speaker","sub":"mix-nya","tag":"audio"}
  },
  "edges": {},
  "steps": [
   {
    "title": "Tiga baris, satu suara campuran",
    "text": [
     "Drum, bass, dan melodi Mara sedang berjalan. Ada sesuatu di mix yang terdengar kasar, dan speaker memberinya ketiga pattern sebagai satu suara.",
     "Di panggung ia hanya punya beberapa detik untuk menemukan baris yang bersalah. Strudel membantu dengan <b>umpan balik visual</b>: cara-cara melihat di layar apa yang sedang dilakukan tiap pattern saat ini."
    ],
    "metrics": [
     {"label":"Pattern bermain","value":"3"},
     {"label":"Yang kasar","value":"?"}
    ],
    "flows": ["drum","bass","melodi"]
   },
   {
    "title": "Editor menyalakan apa yang sedang berbunyi",
    "text": [
     "Alat pertama selalu menyala. Selagi pattern bermain, editor memberi garis tepi pada bagian tiap string berkutip yang sedang berbunyi saat ini. Inilah <b>highlighting</b>.",
     "Setengah detik setelah siklus mulai, garis tepinya ada di <code>c3</code> pada bass dan di <code>2</code> pada melodi. Ia melompat-lompat mengikuti musik."
    ],
    "metrics": [
     {"label":"Waktu dalam siklus","value":"0,5 s"},
     {"label":"Bass memainkan","value":"c3"},
     {"label":"Melodi memainkan","value":"2 = eb"}
    ]
   },
   {
    "title": "._pianoroll() menggambar notnya",
    "text": [
     "Mara menambah <code>._pianoroll()</code> ke melodi. Sebuah gambar kecil muncul tepat di bawah pattern itu di dalam kode: waktu berjalan dari kiri ke kanan, not yang lebih tinggi ada lebih di atas. Gambar itu adalah <b>pianoroll</b>.",
     "Garis bawahnya berarti \"gambar di sini, di dalam kode\". Tanpa itu, <code>.pianoroll()</code> menggambar di latar belakang halaman."
    ]
   },
   {
    "title": "._scope() menggambar gelombang suaranya",
    "text": [
     "Pada bass ia menambah <code>._scope()</code>. <b>Scope</b> menunjukkan bentuk gelombang dari satu pattern itu: bentuk sebenarnya dari suara yang menuju speaker.",
     "Bass sawtooth menggambar sederet gigi tajam. Pianoroll memberitahumu not mana yang bermain. Scope memberitahumu seperti apa bunyinya."
    ]
   },
   {
    "title": ".color() membedakan pattern",
    "text": [
     "Dengan tiga pattern, garis tepi dan gambarnya tampak mirip. <code>.color(\"cyan\")</code> pada bass dan <code>.color(\"magenta\")</code> pada melodi memberi tiap pattern <b>warna</b> sendiri untuk highlight dan gambarnya.",
     "Tulis <code>.color()</code> sebelum panggilan gambar, supaya gambarnya ikut memakainya."
    ],
    "subs": {"scope":"bass: cyan","roll":"melodi: magenta"},
    "metrics": [
     {"label":"Bass","value":"cyan"},
     {"label":"Melodi","value":"magenta"}
    ]
   },
   {
    "title": "Ketemu: bass-nya",
    "text": [
     "Kini Mara mendengarkan suara kasar itu sambil melihat. Pianoroll melodi tidak menunjukkan hal yang aneh. Scope bass menunjukkan gigi tinggi dan tajam di setiap not. Melodi dan drum tidak bersalah.",
     "Ia menurunkan angka di <code>.lpf(3000)</code> menjadi 800 di satu baris itu dan menekan Ctrl+Enter. Para penampil menyebut ini <b>membaca layar</b>."
    ],
    "takeaway": "Highlight menunjukkan kapan, pianoroll menunjukkan not mana, scope menunjukkan suaranya, warna menunjukkan milik siapa.",
    "subs": {"bass":"terlalu terang","out":"beres"},
    "metrics": [
     {"label":"Yang kasar","value":"bass-nya"},
     {"label":"Perbaikan","value":"1 edit"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Mara ingin melihat not dari pattern bass-nya saja, digambar tepat di bawah pattern itu di dalam kode. Apa yang ia tambahkan?",
    "options": ["._pianoroll()",".pianoroll()","._scope()",".color(\"cyan\")"],
    "why": "Pianoroll menggambar not. Varian bergaris bawah menggambar di dalam kode, di bawah pattern yang ditempelinya. Tanpa garis bawah, gambarnya muncul di latar belakang halaman."
   },
   {
    "q": "Sebuah clap di mix terlalu keras dan empat pattern sedang bermain. Apa cara tercepat menemukan baris asalnya tanpa mengubah musiknya?",
    "options": ["Perhatikan bagian kode mana yang menyala setiap kali clap berbunyi","Tekan Ctrl+. dan mainkan pattern-nya satu per satu","Tambah ._scope() ke setiap pattern dan bandingkan bentuknya","Hapus baris sampai clap-nya hilang"],
    "why": "Editor memberi highlight pada bagian mini-notation yang sedang berbunyi saat ini. Ia selalu menyala, tidak butuh kode tambahan, dan tidak mengganggu musiknya."
   }
  ]
 },
 "a-live-set-in-small-moves": {
  "title": "Set live adalah gerakan kecil, satu per satu",
  "summary": "Mara memainkan set 20 menitnya dengan tiga baris kode dan segelintir edit kecil: masukkan satu bagian, buka filter, bisukan satu bagian, dan berhenti. Satu perubahan per Ctrl+Enter membuat setiap kesalahan mudah dibatalkan.",
  "nodes": {
   "mara": {"label":"Mara","sub":"satu edit"},
   "editor": {"label":"Editor kode","sub":"3 baris kode","tag":"REPL"},
   "drums": {"label":"Drum","sub":"_$: dibisukan"},
   "bass": {"label":"Bass","sub":"_$: dibisukan"},
   "mel": {"label":"Melodi","sub":"$: piano, C minor"},
   "out": {"label":"Speaker","sub":"ruangannya","tag":"audio"},
   "undo": {"label":"Terdengar salah?","sub":"Ctrl+Z, lalu Ctrl+Enter: versi terakhir kembali"},
   "recap": {"label":"Sekarang kamu bisa","sub":"menulis pattern · memilih suara dan not · membentuknya dengan efek · mengubahnya · mengganti semuanya live"}
  },
  "edges": {},
  "steps": [
   {
    "title": "Seluruh set muat di satu layar",
    "text": [
     "20 menit malam ini adalah tiga baris: drum, bass, dan melodi, semuanya di C minor. Mara tidak menulis musik baru di panggung. Ia mengemudikan apa yang sudah ada.",
     "Ia mulai dengan drum dan bass dibisukan oleh <code>_$:</code> dan hanya melodi piano yang bermain. Rencananya adalah daftar edit kecil, masing-masing satu <b>gerakan</b>."
    ],
    "metrics": [
     {"label":"Waktu set","value":"0:00"},
     {"label":"Bagian bermain","value":"1 dari 3"}
    ],
    "flows": [null,"melodi"]
   },
   {
    "title": "Gerakan 1: masukkan drum",
    "text": [
     "Di menit ke-2 ia menghapus satu karakter, garis bawah di depan baris drum, lalu menekan Ctrl+Enter.",
     "Dalam sekitar 0,15 s kick, clap, dan hi-hat bergabung, seirama dengan melodi. Mengubah <code>_$:</code> menjadi <code>$:</code> adalah <b>unmute</b>: gerakan terkecil yang ada."
    ],
    "subs": {"drums":"$: kit TR-909"},
    "metrics": [
     {"label":"Waktu set","value":"2:00"},
     {"label":"Bagian bermain","value":"2 dari 3"}
    ],
    "flows": ["hapus _",null,"drum"]
   },
   {
    "title": "Gerakan 2: tambah bass",
    "text": [
     "Di menit ke-5 ia melakukan hal yang sama di baris kedua. Bass sawtooth masuk di bawah low-pass filter 800 Hz, jadi bunyinya gelap dan bulat.",
     "Ketiga bagian kini bermain. Satu bagian di atas bagian lain adalah satu <b>lapisan</b>, dan menambahkannya satu per satu adalah cara sebuah set tumbuh."
    ],
    "subs": {"bass":"$: sawtooth, lpf 800"},
    "metrics": [
     {"label":"Waktu set","value":"5:00"},
     {"label":"Bagian bermain","value":"3 dari 3"}
    ],
    "flows": ["hapus _",null,"bass"]
   },
   {
    "title": "Gerakan 3: buka filter",
    "text": [
     "Di menit ke-9 ruangan butuh energi lebih. Ia mengubah satu angka: <code>.lpf(800)</code> menjadi <code>.lpf(2000)</code>.",
     "Tidak ada bagian baru, tidak ada not baru. Bass-nya hanya jadi lebih terang, dan semua orang merasakan angkatannya. Mengubah satu nilai dari pattern yang sedang berjalan adalah <b>tweak</b>."
    ],
    "subs": {"bass":"$: sawtooth, lpf 2000"},
    "metrics": [
     {"label":"Waktu set","value":"9:00"},
     {"label":"Filter bass","value":"2000 Hz"}
    ],
    "flows": ["800 → 2000",null,"lebih terang"]
   },
   {
    "title": "Gerakan 4: bisukan satu bagian",
    "text": [
     "Di menit ke-13 ia mengetik lagi garis bawah di depan drum. Beat-nya menghilang, dan bass serta melodi melayang sendirian.",
     "Bagian tenang ini adalah <b>breakdown</b>. Mengambil satu bagian sama kuatnya dengan menambah satu, dan barisnya tetap di editor, siap kembali."
    ],
    "subs": {"drums":"_$: dibisukan"},
    "metrics": [
     {"label":"Waktu set","value":"13:00"},
     {"label":"Bagian bermain","value":"2 dari 3"}
    ],
    "flows": ["ketik _",null,null,null]
   },
   {
    "title": "Gerakan 5: satu perubahan per Ctrl+Enter",
    "text": [
     "Di menit ke-16 ia mencoba <code>C4:major</code> pada melodi. Langsung bentrok: melodinya kini punya e, dan bass line-nya punya eb.",
     "Karena itu satu-satunya perubahannya, perbaikannya jelas: Ctrl+Z, Ctrl+Enter, dan versi lama kembali. Kebiasaan ini adalah <b>jaring pengaman</b>-nya."
    ],
    "takeaway": "Satu perubahan, Ctrl+Enter, dengarkan. Dengan begitu kesalahan selalu hanya sejauh satu Ctrl+Z.",
    "subs": {"mel":"C4:major? batalkan"},
    "metrics": [
     {"label":"Waktu set","value":"16:00"},
     {"label":"Perubahan untuk dibatalkan","value":"1"}
    ],
    "flows": ["Ctrl+Z","Ctrl+Enter"]
   },
   {
    "title": "Ctrl+. dan selesailah set-nya",
    "text": [
     "Di menit ke-20 ia menekan Ctrl+. dan ruangan jadi hening. Tiga baris, lima gerakan, dua puluh menit.",
     "Kamu tahu semua yang ia pakai: pattern dan siklus, sample, not, synth, efek, fungsi pattern, dan scheduler yang membiarkanmu mengubah semuanya secara live. Itulah <b>live coding</b>. Buka strudel.cc dan mainkan."
    ],
    "takeaway": "Set live adalah teks pendek dan beberapa gerakan kecil yang bisa dibatalkan.",
    "subs": {"mel":"$: piano, C minor","out":"hening"},
    "metrics": [
     {"label":"Waktu set","value":"20:00"},
     {"label":"Baris kode","value":"3"},
     {"label":"Gerakan","value":"5"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Mara mengubah pattern drum, not bass, dan tangga nada melodi, lalu menekan Ctrl+Enter sekali. Bunyinya salah. Apa masalahnya?",
    "options": ["Ia tidak tahu mana dari ketiga perubahan itu penyebabnya","Strudel hanya menerapkan perubahan pertama dari tiap Ctrl+Enter","Tiga perubahan sekaligus membuat scheduler kehilangan waktu","Ctrl+Z tidak lagi bekerja setelah Ctrl+Enter"],
    "why": "Ketiga perubahan berlaku bersamaan, jadi salah satunya bisa saja penyebabnya. Dengan satu perubahan per Ctrl+Enter, edit terakhir selalu tersangkanya dan satu undo memperbaikinya."
   },
   {
    "q": "Ia ingin bass hening selama 8 detik ke depan lalu kembali persis seperti tadi. Gerakan terkecilnya apa?",
    "options": ["Ketik _ di depan $:-nya dan tekan Ctrl+Enter, lalu hapus _ itu nanti","Hapus baris bass dan ketik ulang nanti","Tekan Ctrl+. lalu Ctrl+Enter","Ubah notnya menjadi jeda satu per satu"],
    "why": "_$: membisukan satu pattern dan membiarkan kodenya di tempat. Menghapus garis bawahnya mengembalikannya tanpa perubahan. Ctrl+. akan menghentikan semua bagian."
   }
  ]
 }
});
