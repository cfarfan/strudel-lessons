// Bahasa Indonesia: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "a-signal-is-a-moving-knob": {
  "title": "Sinyal adalah kenop yang berputar sendiri",
  "summary": "Delapan hi-hat Mara semuanya berbunyi dengan volume yang sama. Satu kata, saw, memutar kenop volume untuknya: tiap pukulan membaca kenop itu pada saat ia mulai.",
  "nodes": {
   "pat": {"label":"Hi-hat","sub":"s(\"hh*8\").gain(.5)","tag":"pattern"},
   "sig": {"label":"Sinyal","sub":"saw: 0 → 1 tiap 2 s","tag":"sinyal"},
   "out": {"label":"Speaker","sub":"8 pukulan sama","tag":"audio"},
   "h0": {"label":"hh","sub":"gain 0,5","tag":"0 s"},
   "h1": {"label":"hh","sub":"gain 0,5","tag":"0,25 s"},
   "h2": {"label":"hh","sub":"gain 0,5","tag":"0,5 s"},
   "h3": {"label":"hh","sub":"gain 0,5","tag":"0,75 s"},
   "h4": {"label":"hh","sub":"gain 0,5","tag":"1 s"},
   "h5": {"label":"hh","sub":"gain 0,5","tag":"1,25 s"},
   "h6": {"label":"hh","sub":"gain 0,5","tag":"1,5 s"},
   "h7": {"label":"hh","sub":"gain 0,5","tag":"1,75 s"}
  },
  "edges": {},
  "groups": {"cyc":"satu siklus = 2 s · tiap pukulan dengan waktu mulainya"},
  "steps": [
   {
    "title": "Delapan pukulan, semuanya sama",
    "text": [
     "Hi-hat Mara bermain 8 kali per siklus, satu tiap 0,25 s. Dengan <code>.gain(.5)</code> setiap pukulan punya volume yang sama. Bunyinya seperti mesin.",
     "Ia ingin mereka membesar dari pelan ke keras. Mengetik 8 angka bisa saja, tapi ada cara yang lebih pendek: <b>nilai yang bergerak</b>."
    ],
    "metrics": [
     {"label":"Pukulan per siklus","value":"8"},
     {"label":"Gain","value":"0,5 setiap kali"}
    ],
    "flows": ["hh"]
   },
   {
    "title": "saw: ramp dari 0 ke 1",
    "text": [
     "Strudel punya nilai bergerak siap pakai yang disebut <b>sinyal</b>. Salah satunya <code>saw</code>: ia naik dengan stabil dari 0 ke 1 selama satu siklus, jatuh kembali ke 0, lalu naik lagi.",
     "Bayangkan kenop volume yang diputar tangan tak terlihat, dengan laju yang rata, tiap 2 s. Ia tidak pakai tanda kutip: ia sebuah nama, bukan mini-notation."
    ],
    "metrics": [
     {"label":"Di 0 s","value":"0"},
     {"label":"Di 1 s","value":"0,5"},
     {"label":"Tepat sebelum 2 s","value":"hampir 1"}
    ]
   },
   {
    "title": "Tiap pukulan membaca kenop saat ia mulai",
    "text": [
     "Mara menulis <code>.gain(saw)</code>. Sinyal tidak membuat suara dan tidak membuat pukulan sendiri. Tiap hi-hat <b>membacanya</b> sekali, pada saat pukulan itu mulai.",
     "Pukulan pertama mulai di 0 s dan membaca 0. Yang kelima mulai di 1 s, di tengah ramp: 0,5. Yang terakhir mulai di 1,75 s: 0,875."
    ],
    "takeaway": "Sinyal tidak punya event. Tiap event membacanya pada waktu mulainya sendiri.",
    "subs": {"pat":"s(\"hh*8\").gain(saw)","h0":"0","h1":"0,125","h2":"0,25","h3":"0,375","h4":"0,5","h5":"0,625","h6":"0,75","h7":"0,875"},
    "metrics": [
     {"label":"Pukulan 1","value":"0"},
     {"label":"Pukulan 5","value":"0,5"},
     {"label":"Pukulan 8","value":"0,875"}
    ]
   },
   {
    "title": "Pelan ke keras, setiap siklus",
    "text": [
     "Hi-hat kini membesar: tiap pukulan 0,125 lebih keras dari yang sebelumnya, dan setelah 2 s ramp-nya mulai lagi. Pukulan pertama, dengan gain 0, hening.",
     "Tidak ada pukulan yang mencapai 1, karena tidak ada pukulan yang mulai tepat di ujung ramp. Pembesaran itu adalah <b>crescendo</b>, ditulis dengan satu kata."
    ],
    "subs": {"out":"pelan ke keras"},
    "metrics": [
     {"label":"Selisih antarpukulan","value":"1 / 8 = 0,125"},
     {"label":"Pukulan terkeras","value":"0,875"}
    ],
    "flows": ["pelan","keras"]
   },
   {
    "title": "Sinyal lain, gerakan lain",
    "text": [
     "Ganti satu kata dan kenopnya bergerak dengan cara lain. <code>sine</code> meluncur naik turun: 8 bacaannya mulai di 0,5, memuncak di 1 pada pukulan ketiga, dan menyentuh 0 pada pukulan ketujuh.",
     "<code>tri</code> naik turun dalam garis lurus, <code>square</code> melompat antara 0 dan 1, dan <code>perlin</code> mengembara secara acak, dengan mulus. Masing-masing adalah <b>bentuk</b> gerakan yang berbeda."
    ],
    "takeaway": "Di mana pun angka bisa ditaruh, sinyal juga bisa: angkanya lalu bergerak seiring waktu.",
    "subs": {"pat":"s(\"hh*8\").gain(sine)","sig":"sine: naik, turun, naik","out":"gelombang lembut","h0":"0,5","h1":"0,85","h2":"1","h3":"0,85","h4":"0,5","h5":"0,15","h6":"0","h7":"0,15"},
    "metrics": [
     {"label":"sine di pukulan 1","value":"0,5"},
     {"label":"di pukulan 3","value":"1"},
     {"label":"di pukulan 7","value":"0"}
    ]
   }
  ],
  "quiz": [
   {
    "q": "Gain berapa yang didapat keempat pukulan s(\"hh*4\").gain(saw)?",
    "options": ["0, 0,25, 0,5, 0,75","0,25, 0,5, 0,75, 1","0, 0,33, 0,67, 1","0,5, 0,5, 0,5, 0,5"],
    "why": "Tiap pukulan membaca ramp pada waktu mulainya sendiri: 0, 1/4, 2/4, dan 3/4 perjalanan siklus. Tidak ada pukulan yang mulai di ujung, jadi tidak ada yang membaca 1."
   },
   {
    "q": "sine bernilai 0,5 di awal siklus, 1 di seperempat, 0,5 di setengah, dan 0 di tiga perempat. Di s(\"hh*4\").gain(sine), pukulan mana yang hening?",
    "options": ["Yang keempat","Yang pertama","Yang ketiga","Tidak ada"],
    "why": "Keempat pukulan mulai di 0, 1/4, 1/2, dan 3/4 siklus dan membaca 0,5, 1, 0,5, dan 0. Gain 0 berarti hening, jadi pukulan keempat tidak terdengar."
   }
  ]
 },
 "range-and-slow-aim-the-signal": {
  "title": "range mengatur seberapa jauh, slow mengatur seberapa lama",
  "summary": "Mara memasang sine pada filter bass-nya dan tidak mendengar apa-apa. Dua fungsi kecil mengarahkan sinyal: range memberinya angka yang berguna, slow merentangkan satu sapuan menjadi 8 detik.",
  "nodes": {
   "sig": {"label":"sine","sub":"0 ke 1 dalam 2 s","tag":"sinyal"},
   "range": {"label":".range(400, 2000)","sub":"0 → 400, 1 → 2000","tag":"fungsi"},
   "slow": {"label":".slow(4)","sub":"4× lebih lambat","tag":"fungsi"},
   "lpf": {"label":"Filter bass","sub":"cutoff: 0 sampai 1 Hz","tag":"efek"},
   "out": {"label":"Speaker","sub":"hening","tag":"audio"},
   "q0": {"label":"awal","sub":"0 s · 1200 Hz"},
   "q1": {"label":"1/4","sub":"0,5 s · 2000 Hz"},
   "q2": {"label":"1/2","sub":"1 s · 1200 Hz"},
   "q3": {"label":"3/4","sub":"1,5 s · 400 Hz"}
  },
  "edges": {},
  "groups": {"sweep":"satu sapuan sine, dibaca pada empat saat"},
  "steps": [
   {
    "title": "Jebakannya: sine langsung ke filter",
    "text": [
     "Mara ingin filter bass-nya membuka dan menutup sendiri, jadi ia menulis <code>.lpf(sine)</code>. Bass-nya jadi hening.",
     "Sinyal bergerak antara 0 dan 1. Sebagai cutoff itu berarti 0 sampai 1 Hz, dan hampir tidak ada yang serendah itu. Kenopnya berputar, tapi di <b>rentang</b> angka yang salah."
    ],
    "metrics": [
     {"label":"Sinyal","value":"0 sampai 1"},
     {"label":"Cutoff","value":"0 sampai 1 Hz"},
     {"label":"Terdengar","value":"tidak ada"}
    ],
    "flows": ["0 … 1","tidak ada"]
   },
   {
    "title": "range: seberapa jauh kenop bergerak",
    "text": [
     "<code>.range(400, 2000)</code> <b>mengubah skala</b> sinyal: 0 menjadi 400 dan 1 menjadi 2000. Tengahnya, 0,5, mendarat di tengah-tengah: 400 + 0,5 × 1600 = 1200.",
     "Kini cutoff bergerak antara 400 Hz (gelap) dan 2000 Hz (terang), dan bass-nya kembali."
    ],
    "takeaway": "range(rendah, tinggi) mengubah 0–1 menjadi angka yang dibutuhkan efek.",
    "subs": {"lpf":"400 sampai 2000 Hz","out":"gelap ↔ terang"},
    "metrics": [
     {"label":"0","value":"400 Hz"},
     {"label":"0,5","value":"1200 Hz"},
     {"label":"1","value":"2000 Hz"}
    ],
    "flows": ["0,5","1200 Hz","bass"]
   },
   {
    "title": "Satu sapuan per siklus terlalu cepat",
    "text": [
     "Sine melakukan satu naik-turun penuh per siklus. Masing-masing dari 4 not bass membacanya pada waktu mulainya sendiri: 1200, 2000, 1200, lalu 400 Hz.",
     "Seluruh <b>sapuan</b>, terang lalu kembali gelap, selesai dalam 2 s. Bunyinya seperti goyangan gugup, padahal Mara ingin build yang lambat."
    ],
    "metrics": [
     {"label":"Satu sapuan","value":"1 siklus = 2 s"},
     {"label":"Not per sapuan","value":"4"}
    ]
   },
   {
    "title": "slow: seberapa lama satu sapuan",
    "text": [
     "<code>.slow(4)</code> <b>merentangkan</b> sinyal: satu sapuan kini memakan 4 siklus, yaitu 8 s. Ini fungsi yang sama yang memperlambat pattern apa pun.",
     "Puncak 2000 Hz tiba di 2 s dan titik tergelap di 6 s. Sepanjang seluruh sapuan, 16 not bass masing-masing membaca kenop, jadi filternya bergerak dalam 16 langkah kecil."
    ],
    "subs": {"q0":"0 s · 1200 Hz","q1":"2 s · 2000 Hz","q2":"4 s · 1200 Hz","q3":"6 s · 400 Hz"},
    "metrics": [
     {"label":"Satu sapuan","value":"4 siklus = 8 s"},
     {"label":"Not per sapuan","value":"4 × 4 = 16"}
    ],
    "flows": [null,"pelan-pelan"]
   },
   {
    "title": "Filternya bernapas sendiri",
    "text": [
     "Bass kini membuka dan menutup lagi tiap 8 s, tanpa tangan. Dibiarkan berjalan selama set 20 menit, itu 150 sapuan yang tidak perlu Mara mainkan.",
     "Sinyal apa pun bisa diarahkan dengan cara yang sama: pilih bentuknya, atur seberapa jauh dengan <code>range</code>, atur seberapa lama dengan <code>slow</code>. Gerakan tanpa tangan itu disebut <b>modulasi</b>."
    ],
    "takeaway": "signal.range(rendah, tinggi).slow(siklus): apa yang bergerak, seberapa jauh, seberapa lama.",
    "subs": {"out":"bass yang bernapas"},
    "metrics": [
     {"label":"Seberapa jauh","value":"400–2000 Hz"},
     {"label":"Seberapa lama","value":"8 s"},
     {"label":"Sapuan dalam 20 mnt","value":"150"}
    ],
    "flows": ["0 … 1",null,"selama 8 s","bass"]
   }
  ],
  "quiz": [
   {
    "q": "Mara menulis .gain(sine.range(.4, .8)) pada hi-hat-nya. Berapa gain-nya pada saat sine bernilai 0,5?",
    "options": ["0,6","0,5","0,4","1,2"],
    "why": "range memetakan 0 ke angka rendah dan 1 ke angka tinggi. Tengah-tengah antara 0,4 dan 0,8 adalah 0,4 + 0,5 × 0,4 = 0,6."
   },
   {
    "q": "Ia menambah .pan(sine.slow(8)) agar hi-hat hanyut di antara kedua speaker. Satu siklus berlangsung 2 s. Berapa lama satu perjalanan penuh, pergi dan pulang?",
    "options": ["16 s","8 s","4 s","2 s"],
    "why": "slow(8) merentangkan satu periode sinyal menjadi 8 siklus, dan 8 × 2 s = 16 s. Di sini range tidak diperlukan: pan memang mengharapkan 0 sampai 1."
   }
  ]
 }
});
