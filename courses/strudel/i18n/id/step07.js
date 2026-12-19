// Bahasa Indonesia: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "waveforms-set-the-color": {
  "title": "Bentuk gelombang adalah warna suara",
  "summary": "Bass Mara bermain tanpa sample apa pun. Synth menggambar gelombang secara langsung, dan memilih di antara empat bentuk gelombang membawa bass dari lembut ke terang.",
  "nodes": {
   "pat": {"label":"Bass line","sub":"note(\"c2 c3 eb2 g2\")","tag":"pattern"},
   "osc": {"label":"Osilator","sub":"gelombang triangle","tag":"synth"},
   "out": {"label":"Speaker","sub":"bass yang lembut","tag":"audio"},
   "sine": {"label":"sine","sub":"murni"},
   "tri": {"label":"triangle","sub":"lembut · default"},
   "sq": {"label":"square","sub":"kopong"},
   "saw": {"label":"sawtooth","sub":"paling terang"}
  },
  "edges": {},
  "groups": {"shapes":"bentuk gelombang"},
  "steps": [
   {
    "title": "Not tanpa nama suara tetap berbunyi",
    "text": [
     "Bass line Mara adalah <code>note(\"c2 c3 eb2 g2\")</code>. Ia tidak pernah menyebut nama suara, tapi bass-nya berbunyi, dengan nada yang lembut.",
     "Kalau sebuah not tidak punya suara, Strudel memakai <b>synth</b>: suara yang dihitung secara langsung, bukan dibaca dari rekaman."
    ],
    "metrics": [
     {"label":"Suara disebut","value":"tidak ada"},
     {"label":"Not","value":"4 × 0,5 s"}
    ],
    "flows": ["c2","nada lembut"]
   },
   {
    "title": "Osilator mengulang satu gelombang kecil",
    "text": [
     "Jantung synth adalah <b>osilator</b>. Ia menggambar satu gelombang kecil berulang-ulang, dan not-nya menentukan seberapa sering: untuk c2, sekitar 65 kali per detik (65 Hz).",
     "Tidak ada file audio, jadi tidak ada yang diunduh dan tidak ada yang ditunggu."
    ],
    "subs": {"osc":"65 gelombang per detik"},
    "metrics": [
     {"label":"c2","value":"65 Hz"},
     {"label":"File untuk diunduh","value":"0"}
    ],
    "flows": ["gelombang"]
   },
   {
    "title": "Bentuk bulat terdengar lembut",
    "text": [
     "Bentuk gelombang itu adalah warna suaranya. <b>Sine</b> bulat sempurna: satu nada murni, seperti siulan.",
     "Triangle punya sudut, yang menambah sedikit ketajaman. Ia tetap lembut, dan ia default-nya: gelombang yang Mara dengar sejak tadi."
    ],
    "subs": {"osc":"gelombang triangle"},
    "metrics": [
     {"label":"sine","value":"murni"},
     {"label":"triangle","value":"lembut"}
    ],
    "flows": ["default"]
   },
   {
    "title": "Bentuk tajam terdengar terang",
    "text": [
     "Lompatan tajam pada gelombang menambah <b>overtone</b>: nada-nada lebih pelan dan lebih tinggi yang menumpuk di atas not-nya. Makin banyak overtone, makin terang suaranya.",
     "Square terdengar kopong, seperti video game lama. Sawtooth punya overtone paling banyak: ia yang paling terang dan paling berdengung dari keempatnya."
    ],
    "takeaway": "Dari lembut ke terang: sine, triangle, square, sawtooth.",
    "metrics": [
     {"label":"square","value":"kopong"},
     {"label":"sawtooth","value":"paling terang"}
    ],
    "flows": ["kopong","paling terang"]
   },
   {
    "title": "Coba keempatnya, satu per siklus",
    "text": [
     "Bentuknya dipilih dengan <code>.s()</code>, fungsi yang sama yang menyebut nama sample. Mara membiarkan mereka bergiliran: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
     "Kurung sudut memberi satu bentuk per siklus, jadi dalam 4 siklus (8 s) ia sudah mendengar bass line yang sama dalam keempat <b>bentuk gelombang</b>."
    ],
    "subs": {"osc":"bentuk baru tiap 2 s","out":"4 warna dalam 8 s"},
    "metrics": [
     {"label":"Bentuk","value":"4"},
     {"label":"Masing-masing","value":"2 s"},
     {"label":"Semua terdengar dalam","value":"8 s"}
    ],
    "flows": ["siklus 1","siklus 2","siklus 3","siklus 4"]
   },
   {
    "title": "Mara memilih sawtooth",
    "text": [
     "Bass harus menembus drum, jadi Mara memilih yang paling terang: <code>.s(\"sawtooth\")</code>.",
     "Sekarang ia nyaris terlalu berdengung. Tidak apa-apa: gelombang yang terang memberi efek di langkah berikutnya sesuatu untuk dipahat. <b>Bass sawtooth</b> ini dipakai sampai akhir set-nya."
    ],
    "takeaway": "Synth tidak butuh file. Bentuk gelombangnya menentukan seberapa terang suaranya.",
    "subs": {"osc":"gelombang sawtooth","out":"bass yang terang"},
    "metrics": [
     {"label":"Suara bass","value":"sawtooth"},
     {"label":"File untuk diunduh","value":"0"}
    ],
    "flows": ["sawtooth","c2","nada terang"]
   }
  ],
  "quiz": [
   {
    "q": "Lead line seorang teman, note(\"c4 e4 g4\").s(\"sine\"), terdengar terlalu polos. Ia ingin versi yang paling berdengung dan paling terang. Apa yang harus ia ubah?",
    "options": [".s(\"sawtooth\")",".s(\"triangle\")","Hapus .s(\"sine\") sepenuhnya","Tulis notnya satu oktaf lebih tinggi"],
    "why": "Terangnya suara datang dari overtone, dan sawtooth punya paling banyak. Menghapus .s() memberi triangle default, yang lembut."
   },
   {
    "q": "Mara mengetik note(\"g2 g3\") dan tidak ada yang lain. Apa yang ia dengar?",
    "options": ["Dua not yang dimainkan synth gelombang triangle","Tidak ada, karena tidak ada suara yang disebut","Dua not yang dimainkan sample piano","Dua not yang dimainkan sawtooth, suara terakhir yang ia pakai"],
    "why": "Not tanpa suara jatuh ke synth default, gelombang triangle. Tiap pattern mulai dari nol: ia tidak mengingat .s() sebelumnya."
   }
  ]
 },
 "adsr-shapes-each-note": {
  "title": "Empat angka membentuk kerasnya tiap not",
  "summary": "Bass sawtooth Mara menyala dan mati seperti lampu. Envelope berisi empat angka, attack, decay, sustain, dan release, mengubah gelombang yang sama menjadi pluck atau pad.",
  "nodes": {
   "osc": {"label":"Sawtooth","sub":"not bass 0,5 s","tag":"synth"},
   "env": {"label":"Envelope","sub":"keras suara seiring waktu","tag":"envelope"},
   "out": {"label":"Speaker","sub":"nyala, lalu mati","tag":"audio"},
   "a": {"label":"attack","sub":"naik"},
   "d": {"label":"decay","sub":"turun"},
   "s": {"label":"sustain","sub":"tahan"},
   "r": {"label":"release","sub":"memudar"}
  },
  "edges": {},
  "groups": {"life":"selama not berlangsung: 0,5 s"},
  "steps": [
   {
    "title": "Setiap not adalah balok datar",
    "text": [
     "Bass sawtooth Mara memainkan empat not 0,5 s. Masing-masing menyala dengan keras penuh dan, 0,5 s kemudian, mati. Bunyinya kaku, seperti buzzer.",
     "Ia ingin tiap not punya <b>bentuk</b> sendiri: awal, tengah, dan akhir."
    ],
    "metrics": [
     {"label":"Tiap not","value":"0,5 s"},
     {"label":"Bentuk","value":"datar"}
    ],
    "flows": ["nyala / mati"]
   },
   {
    "title": "Envelope menggambar keras suara seiring waktu",
    "text": ["<b>Envelope</b> menaikkan dan menurunkan keras suara selama setiap not. Ia punya empat tahap, selalu dalam urutan ini: attack, decay, sustain, release.","Huruf-huruf pertamanya memberi namanya: ADSR. Tiap tahap adalah satu angka."],
    "subs": {"out":"not yang berbentuk"},
    "metrics": [
     {"label":"Tahap","value":"4"},
     {"label":"Nama","value":"ADSR"}
    ],
    "flows": ["not datar","not berbentuk"]
   },
   {
    "title": "Attack naik, decay turun",
    "text": [
     "<code>.attack(.1)</code>: not butuh 0,1 s untuk naik dari hening ke keras penuh. <b>Attack</b> yang lebih panjang membuat awal yang lebih lembut.",
     "<code>.decay(.1)</code>: dari puncak itu ia butuh 0,1 s untuk turun ke level istirahat. Kedua angka itu adalah waktu, dalam detik."
    ],
    "subs": {"a":"0,1 s · ke penuh","d":"0,1 s · ke istirahat"},
    "metrics": [
     {"label":"attack","value":"0,1 s"},
     {"label":"decay","value":"0,1 s"},
     {"label":"Terpakai sejauh ini","value":"0,2 dari 0,5 s"}
    ]
   },
   {
    "title": "Sustain adalah level, bukan waktu",
    "text": [
     "<code>.sustain(.5)</code> berbeda sendiri: ia adalah <b>level istirahat</b>, dari 0 (hening) sampai 1 (penuh). Di sini: setengah keras.",
     "Not bertahan di level itu sampai selesai. Attack dan decay memakai 0,2 s dari 0,5 s, jadi ia beristirahat selama 0,3 s sisanya."
    ],
    "takeaway": "Tiga waktu dan satu level: hanya sustain yang bukan dalam detik.",
    "subs": {"s":"level 0,5 · ditahan 0,3 s"},
    "metrics": [
     {"label":"sustain","value":"level 0,5"},
     {"label":"Ditahan","value":"0,5 − 0,2 = 0,3 s"}
    ]
   },
   {
    "title": "Release memudar setelah not selesai",
    "text": [
     "<code>.release(.2)</code>: saat 0,5 s itu habis, suaranya butuh 0,2 s lagi untuk memudar ke hening. Ekor itu adalah <b>release</b>.",
     "Jadi tiap not terdengar selama 0,5 + 0,2 = 0,7 s, dan ekornya menimpa awal not berikutnya."
    ],
    "subs": {"r":"0,2 s · memudar"},
    "metrics": [
     {"label":"release","value":"0,2 s"},
     {"label":"Terdengar selama","value":"0,5 + 0,2 = 0,7 s"}
    ],
    "flows": ["ekor"]
   },
   {
    "title": "Pluck: tanpa attack, tanpa sustain",
    "text": [
     "Keempat angka muat dalam satu panggilan, dengan urutan yang sama: <code>.adsr(\".1:.1:.5:.2\")</code>.",
     "Mara mencoba <code>.adsr(\"0:.1:0:.1\")</code>. Attack 0 mulai dengan keras penuh, dan sustain 0 membiarkan decay turun sampai hening. Tiap not adalah <b>pluck</b> 0,1 s, seperti senar yang dipetik."
    ],
    "subs": {"a":"0 s · seketika","d":"0,1 s · ke 0","s":"level 0 · hening","r":"tak ada sisa untuk memudar","out":"pluck pendek"},
    "metrics": [
     {"label":"adsr","value":"0 : .1 : 0 : .1"},
     {"label":"Suara berlangsung","value":"0,1 s"}
    ],
    "flows": ["pluck"]
   },
   {
    "title": "Pad: attack lambat, release panjang",
    "text": [
     "Sekarang kebalikannya: <code>.adsr(\".3:.1:.8:1\")</code>. Tiap not membesar selama 0,3 s dan memudar selama satu detik penuh setelah selesai, jadi ekor-ekornya saling melebur. Sapuan lembut itu adalah <b>pad</b>.",
     "Sawtooth yang sama, not yang sama. Hanya envelope-nya yang berubah."
    ],
    "takeaway": "Attack, decay, release adalah waktu. Sustain adalah level. Bersama-sama mereka membentuk setiap not.",
    "subs": {"a":"0,3 s · membesar","d":"0,1 s","s":"level 0,8 · ditahan 0,1 s","r":"1 s · memudar lama","out":"sapuan lembut"},
    "metrics": [
     {"label":"adsr","value":".3 : .1 : .8 : 1"},
     {"label":"Terdengar selama","value":"0,5 + 1 = 1,5 s"}
    ],
    "flows": ["pad"]
   }
  ],
  "quiz": [
   {
    "q": "Sebuah akor berlangsung 4 s dan punya .adsr(\"1:.2:.6:2\"). Berapa lama setelah akor mulai suaranya benar-benar hilang?",
    "options": ["6 s","4 s","3,8 s","7,2 s"],
    "why": "Attack, decay, dan sustain semuanya terjadi selama not berlangsung (4 s). Release ditambahkan setelah not selesai: 4 + 2 = 6 s."
   },
   {
    "q": "Mara ingin tiap not bass langsung menghantam dan cepat menghilang, jauh sebelum slot 0,5 s-nya habis. Envelope mana yang melakukan itu?",
    "options": [".adsr(\"0:.1:0:.1\")",".adsr(\".4:.1:1:.1\")",".adsr(\"0:.1:1:1\")"],
    "why": "Attack 0 memberi hantaman seketika. Sustain 0 berarti decay turun sampai hening, bukan beristirahat di sebuah level, jadi not selesai setelah 0,1 s."
   }
  ]
 }
});
