// Bahasa Indonesia: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "square-brackets-share-a-slot": {
  "title": "Kurung siku berbagi satu slot",
  "summary": "Mara ingin hi-hat cepat di antara kick dan snare-nya. Kurung siku memasukkan beberapa suara ke satu slot tanpa menggeser yang lain.",
  "nodes": {
   "mara": {"label":"Mara","sub":"ingin hi-hat cepat"},
   "pat": {"label":"Pattern","sub":"\"bd hh sd hh\""},
   "s1": {"label":"bd","sub":"0,5 s"},
   "h2": {"label":"hh","sub":"0,5 s"},
   "h2a": {"label":"hh","sub":"0,25 s"},
   "h2b": {"label":"hh","sub":"0,25 s"},
   "s3": {"label":"sd","sub":"0,5 s"},
   "h4": {"label":"hh","sub":"0,5 s"},
   "h4a": {"label":"hh","sub":"0,167 s"},
   "h4b": {"label":"hh","sub":"0,167 s"},
   "h4c": {"label":"hh","sub":"0,167 s"},
   "nest": {"label":"Kurung bisa ada di dalam kurung","sub":"\"bd [hh [hh hh]]\": bd 1 s · hh 0,5 s · hh 0,25 s · hh 0,25 s"}
  },
  "edges": {"m-p":"mengetik"},
  "groups": {"cyc":"satu siklus = 2 s","g2":"satu slot = 0,5 s","g4":"satu slot = 0,5 s"},
  "steps": [
   {
    "title": "Empat slot 0,5 s",
    "text": [
     "Baris drum Mara <code>s(\"bd hh sd hh\")</code> punya empat item, jadi siklus 2 s dipotong menjadi empat slot sama besar, 0,5 s.",
     "Ia ingin dua hi-hat cepat di tempat <code>hh</code> pertama. Kalau ia mengetik satu <code>hh</code> lagi, itemnya jadi lima dan <b>setiap slot</b> mengecil jadi 0,4 s. Snare-nya bergeser."
    ],
    "metrics": [
     {"label":"Satu siklus","value":"2 s"},
     {"label":"Slot","value":"4"},
     {"label":"Tiap slot","value":"0,5 s"}
    ]
   },
   {
    "title": "Kurung menjaganya tetap satu slot",
    "text": ["Ia membungkus dua hi-hat dengan <b>kurung siku</b>: <code>[hh hh]</code>. Kurung itu dihitung sebagai satu item, jadi tetap ada empat slot 0,5 s.","Kedua hi-hat berbagi satu slot itu: 0,25 s masing-masing."],
    "subs": {"pat":"\"bd [hh hh] sd hh\""},
    "metrics": [
     {"label":"Slot","value":"4"},
     {"label":"Slot 2","value":"0,5 s"},
     {"label":"Tiap hi-hat di dalamnya","value":"0,25 s"}
    ],
    "flows": ["[hh hh]"]
   },
   {
    "title": "Tiga dalam satu slot juga bisa",
    "text": ["Di slot terakhir ia menulis <code>[hh hh hh]</code>. Isi kurung itu adalah <b>sub-sequence</b>: urutan kecil yang mengikuti aturan yang sama dengan siklus.","Waktunya dibagi sama rata: 0,5 s ÷ 3 ≈ 0,167 s per hi-hat."],
    "subs": {"pat":"\"bd [hh hh] sd [hh hh hh]\""},
    "metrics": [
     {"label":"Slot","value":"4"},
     {"label":"Slot 4","value":"0,5 s"},
     {"label":"Tiap hi-hat di dalamnya","value":"≈ 0,167 s"}
    ],
    "flows": ["[hh hh hh]"]
   },
   {
    "title": "Kick dan snare tidak bergeser",
    "text": ["Siklusnya kini berisi tujuh suara, tapi kick tetap mulai di 0 s dan snare di 1 s.","Kurung hanya mengubah waktu <b>di dalam</b> slotnya sendiri. Beat di sekitarnya tetap stabil."],
    "takeaway": "[a b] = beberapa suara dalam waktu satu suara. Tidak ada yang bergeser di luar kurung.",
    "subs": {"s1":"mulai di 0 s","s3":"mulai di 1 s"},
    "metrics": [
     {"label":"Suara per siklus","value":"7"},
     {"label":"bd mulai","value":"0 s"},
     {"label":"sd mulai","value":"1 s"}
    ]
   },
   {
    "title": "Kurung di dalam kurung",
    "text": [
     "Kurung bisa <b>bersarang</b>: slot di dalam slot di dalam slot. Di <code>\"bd [hh [hh hh]]\"</code> ada dua slot 1 s.",
     "Slot kedua dibelah menjadi 0,5 s dan 0,5 s, dan kurung bagian dalam membelah bagiannya lagi: 0,25 s masing-masing."
    ],
    "takeaway": "Hitung item di tiap tingkat dan bagi waktu tingkat itu sama rata.",
    "metrics": [
     {"label":"Slot luar","value":"1 s"},
     {"label":"Di dalamnya","value":"0,5 s"},
     {"label":"Di dalamnya lagi","value":"0,25 s"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Pada tempo default (siklus = 2 s), berapa lama tiap snare di s(\"bd [sd sd sd sd]\")?",
    "options": ["0,25 s: kurungnya satu slot 1 s, dibagi empat snare","0,4 s: lima suara berbagi siklus 2 s","0,5 s: empat snare berbagi siklus 2 s","1 s: tiap snare mendapat seluruh slot kurung"],
    "why": "Tingkat teratas punya dua item, bd dan kurung, jadi masing-masing mendapat 1 s. Empat snare membagi 1 s itu sama rata."
   },
   {
    "q": "Mara memainkan s(\"[bd sd] hh\"). Kapan hi-hat mulai?",
    "options": ["1 s setelah awal siklus","0,67 s setelah awal siklus","1,33 s setelah awal siklus","0,5 s setelah awal siklus"],
    "why": "Ada dua item di tingkat teratas, jadi tiap slot 1 s. Kurung mengisi detik pertama, dan hh mulai bersama slot kedua."
   }
  ]
 },
 "star-speeds-slash-slows": {
  "title": "Bintang mempercepat, garis miring memperlambat",
  "summary": "Mara menggandakan hi-hat-nya dengan * dan merentangkan bass line empat not menjadi 8 detik dengan /, tanpa menyentuh tempo.",
  "nodes": {
   "s1": {"label":"bd","sub":"0,5 s"},
   "h2": {"label":"hh","sub":"0,5 s"},
   "h2a": {"label":"hh","sub":"0,25 s"},
   "h2b": {"label":"hh","sub":"0,25 s"},
   "s3": {"label":"sd","sub":"0,5 s"},
   "h4": {"label":"hh","sub":"0,5 s"},
   "h4a": {"label":"hh","sub":"0,25 s"},
   "h4b": {"label":"hh","sub":"0,25 s"},
   "grp": {"label":"\"[bd sd]*2\" dimainkan sebagai \"bd sd bd sd\"","sub":"seluruh grup jalan dua kali per siklus: 0,5 s per suara"},
   "n1": {"label":"c2","sub":"siklus 1 · 2 s"},
   "n2": {"label":"c3","sub":"siklus 2 · 2 s"},
   "n3": {"label":"eb2","sub":"siklus 3 · 2 s"},
   "n4": {"label":"g2","sub":"siklus 4 · 2 s"}
  },
  "edges": {},
  "groups": {"cyc":"drum · satu siklus = 2 s","four":"bass · empat siklus = 8 s"},
  "steps": [
   {
    "title": "Empat slot, dan Mara ingin lebih banyak hi-hat",
    "text": [
     "Baris drum Mara <code>s(\"bd hh sd hh\")</code> punya empat slot 0,5 s. Ia ingin setiap hi-hat berbunyi dua kali.",
     "Dua tanda mengubah kecepatan satu item tanpa mengubah tempo set. Keduanya adalah <b>operator kecepatan</b>: <code>*</code> dan <code>/</code>."
    ],
    "metrics": [
     {"label":"Satu siklus","value":"2 s"},
     {"label":"Slot","value":"4"},
     {"label":"Tiap slot","value":"0,5 s"}
    ]
   },
   {
    "title": "hh*2: dua kali lebih cepat, slot sama",
    "text": [
     "Ia mengetik <code>hh*2</code>. <b>Bintang</b> berarti \"kali\": mainkan item ini 2 kali lebih cepat. Ia tetap di slotnya sendiri, 0,5 s, jadi dua hi-hat 0,25 s muat di sana.",
     "Kick dan snare tidak bergeser. <code>hh*2</code> terdengar sama dengan <code>[hh hh]</code>, dengan lebih sedikit ketikan."
    ],
    "metrics": [
     {"label":"Slot","value":"4"},
     {"label":"Slot hh*2","value":"0,5 s"},
     {"label":"Tiap hi-hat","value":"0,25 s"}
    ]
   },
   {
    "title": "Bintang setelah kurung mengulang grupnya",
    "text": ["Bintang juga bekerja pada <b>grup</b> dalam kurung siku. <code>\"[bd sd]*2\"</code> menjalankan seluruh grup dua kali di slotnya.","Kalau sendirian dalam satu siklus, ia memainkan bd sd bd sd: empat suara 0,5 s."],
    "metrics": [
     {"label":"Grup","value":"bd sd"},
     {"label":"Kali per siklus","value":"2"},
     {"label":"Tiap suara","value":"0,5 s"}
    ]
   },
   {
    "title": "Garis miring merentangkan grup ke beberapa siklus",
    "text": [
     "Untuk bass, Mara ingin kebalikannya: lambat. <code>[c2 c3 eb2 g2]</code> saja akan muat dalam satu siklus, 0,5 s per not.",
     "<b>Garis miring</b> membagi kecepatan. Dengan <code>/4</code> grup itu memakan 4 siklus, yaitu 8 s. Tiap siklus memainkan satu not, sepanjang 2 s."
    ],
    "takeaway": "Garis miring adalah cara satu pattern menjadi lebih panjang dari satu siklus.",
    "metrics": [
     {"label":"Tanpa /4","value":"0,5 s per not"},
     {"label":"Dengan /4","value":"2 s per not"},
     {"label":"Loop bass","value":"8 s"}
    ]
   },
   {
    "title": "Dua kecepatan, satu jam",
    "text": [
     "Kedua baris bermain bersama. Drum berulang tiap 2 s. Bass butuh 8 s untuk kembali ke awal, yaitu empat loop drum.",
     "Jamnya tidak pernah berubah. <code>*</code> dan <code>/</code> mengubah <b>kecepatan lokal</b> item yang ditempelinya, dan tidak yang lain."
    ],
    "takeaway": "x*2: dua kali lebih cepat di slotnya. [x y]/4: empat kali lebih lambat, disebar ke 4 siklus.",
    "metrics": [
     {"label":"Loop drum","value":"2 s"},
     {"label":"Loop bass","value":"8 s"},
     {"label":"Tempo","value":"tidak berubah"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Pada tempo default (siklus = 2 s), berapa lama tiap hi-hat di s(\"hh*4 sd\")?",
    "options": ["0,25 s: slotnya 1 s dan berisi empat hi-hat","0,5 s: empat hi-hat berbagi siklus 2 s","0,4 s: lima suara berbagi siklus 2 s","1 s: tiap hi-hat mendapat seluruh slot"],
    "why": "Ada dua item, jadi tiap slot 1 s. Bintang memainkan hh empat kali di dalam slotnya sendiri: 1 s ÷ 4 = 0,25 s."
   },
   {
    "q": "Mara memainkan note(\"[c2 g2]/2\"). Berapa lama c2 berbunyi, dan berapa lama sampai pattern-nya berulang?",
    "options": ["c2 berbunyi 2 s, dan pattern berulang tiap 4 s","c2 berbunyi 1 s, dan pattern berulang tiap 2 s","c2 berbunyi 0,5 s, dan pattern berulang tiap 1 s","c2 berbunyi 4 s, dan pattern berulang tiap 8 s"],
    "why": "Grup itu seharusnya mengisi satu siklus (1 s per not). /2 membuatnya dua kali lebih lambat: satu not per siklus 2 s, 4 s untuk keduanya."
   }
  ]
 },
 "angle-brackets-take-turns": {
  "title": "Kurung sudut bergiliran",
  "summary": "Mara ingin snare di satu birama dan clap di birama berikutnya. Kurung sudut memainkan satu item per siklus, jadi loop-nya makin panjang dan beat-nya tetap secepat tadi.",
  "nodes": {
   "pat": {"label":"Pattern","sub":"\"bd hh sd hh\""},
   "r1c1": {"label":"bd","sub":"0,5 s"},
   "r1c2": {"label":"hh","sub":"0,5 s"},
   "r1c3": {"label":"sd","sub":"0,5 s"},
   "r1c4": {"label":"hh","sub":"0,5 s"},
   "r2c1": {"label":"bd","sub":"0,5 s"},
   "r2c2": {"label":"hh","sub":"0,5 s"},
   "r2c3": {"label":"cp","sub":"0,5 s"},
   "r2c4": {"label":"hh","sub":"0,5 s"},
   "r3c1": {"label":"bd","sub":"0,5 s"},
   "r3c2": {"label":"hh","sub":"0,5 s"},
   "r3c3": {"label":"sd","sub":"0,5 s"},
   "r3c4": {"label":"hh","sub":"0,5 s"}
  },
  "edges": {},
  "groups": {"g1":"siklus 1 · 0–2 s","g2":"siklus 2 · 2–4 s","g3":"siklus 3 · 4–6 s"},
  "steps": [
   {
    "title": "Setiap siklus sama",
    "text": [
     "Baris drum Mara <code>s(\"bd hh sd hh\")</code> memainkan empat suara yang sama di setiap siklus. Ia ingin slot ketiga berubah: snare di satu siklus, clap (<code>cp</code>) di siklus berikutnya.",
     "Mengetik <code>cp</code> sebagai item kelima tidak akan menghasilkan itu. Itu malah memadatkan lima suara ke setiap siklus. Ia butuh <b>variasi seiring waktu</b>."
    ],
    "metrics": [
     {"label":"Slot","value":"4"},
     {"label":"Tiap slot","value":"0,5 s"},
     {"label":"Berulang tiap","value":"2 s"}
    ]
   },
   {
    "title": "Kurung sudut: satu slot, beberapa kandidat",
    "text": [
     "Ia menulis <code>\"bd hh &lt;sd cp&gt; hh\"</code>. <b>Kurung sudut</b> dihitung sebagai satu item, jadi tetap ada empat slot 0,5 s.",
     "Di dalamnya, hanya satu item yang bermain per siklus. Di siklus 1 itu item pertama: <code>sd</code>."
    ],
    "subs": {"pat":"\"bd hh <sd cp> hh\""},
    "metrics": [
     {"label":"Slot","value":"4"},
     {"label":"Tiap slot","value":"0,5 s"},
     {"label":"Siklus 1 memainkan","value":"sd"}
    ],
    "callout": "siklus 1 memilih sd"
   },
   {
    "title": "Siklus 2 memainkan clap",
    "text": [
     "Dua detik kemudian siklus mulai lagi, dan kurung sudut pindah ke item keduanya: <code>cp</code>.",
     "Item-itemnya <b>bergiliran</b>, satu per siklus. Kick dan hi-hat sama seperti tadi, dan setiap slot tetap 0,5 s."
    ],
    "metrics": [
     {"label":"Slot","value":"4"},
     {"label":"Tiap slot","value":"0,5 s"},
     {"label":"Siklus 2 memainkan","value":"cp"}
    ],
    "flows": ["berikutnya"]
   },
   {
    "title": "Siklus 3 mengulang daftarnya",
    "text": ["Daftarnya hanya punya dua item, jadi di siklus 3 ia <b>kembali ke awal</b>, ke item pertama: snare muncul lagi.","Siklus ganjil memainkan sd, siklus genap memainkan cp. Loop penuhnya kini sepanjang 2 siklus, yaitu 4 s."],
    "takeaway": "&lt;a b&gt; memainkan a di satu siklus dan b di siklus berikutnya, lalu mulai lagi.",
    "metrics": [
     {"label":"Siklus 3 memainkan","value":"sd"},
     {"label":"Berulang tiap","value":"2 siklus = 4 s"}
    ],
    "flows": ["berikutnya"]
   },
   {
    "title": "Loop lebih panjang, kecepatan sama",
    "text": [
     "Bandingkan kolom-kolomnya. Kick, hi-hat, dan slot ketiga mulai di saat yang sama di setiap siklus. <b>Tempo</b>-nya tidak berubah sama sekali.",
     "Item ketiga, seperti di <code>&lt;sd cp oh&gt;</code>, juga tidak akan mempercepat apa pun. Loop-nya akan sepanjang 3 siklus, 6 s."
    ],
    "takeaway": "Kurung siku membuat suara lebih cepat. Kurung sudut membuat loop lebih panjang.",
    "subs": {"r1c1":"mulai di 0 s","r2c1":"mulai di 2 s","r3c1":"mulai di 4 s"},
    "metrics": [
     {"label":"Tiap slot","value":"0,5 s"},
     {"label":"<sd cp>","value":"loop 4 s"},
     {"label":"<sd cp oh>","value":"loop 6 s"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan s(\"hh <bd sd cp>\"). Suara apa yang dimainkan siklus 4?",
    "options": ["hh, lalu bd: daftar tiga item mulai lagi","hh, lalu cp: item terakhir terus bermain","hh saja: daftarnya sudah habis","hh, bd, sd, dan cp, semua dalam satu siklus"],
    "why": "Kurung sudut memainkan satu item per siklus dan kembali ke awal. Siklus 1, 2, 3 memainkan bd, sd, cp, jadi siklus 4 kembali bd."
   },
   {
    "q": "Ia mengubah s(\"bd <sd cp>\") menjadi s(\"bd <sd cp oh rim>\"). Apa yang terjadi pada panjang tiap suara?",
    "options": [
     "Tidak ada: tetap 1 s masing-masing. Hanya loop penuhnya yang bertambah, dari 4 s menjadi 8 s",
     "Tiap suara jadi lebih pendek, karena lima suara berbagi siklus",
     "Siklusnya membesar jadi 8 s, jadi setiap suara lebih panjang",
     "bd tetap 1 s, dan empat suara lainnya berbagi paruh kedua, 0,25 s masing-masing"
    ],
    "why": "Kurung sudut adalah satu item apa pun isinya. Dua item berarti dua slot 1 s; menambah kandidat hanya menambah siklus ke loop."
   }
  ]
 }
});
