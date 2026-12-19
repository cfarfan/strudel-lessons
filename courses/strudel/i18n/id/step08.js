// Bahasa Indonesia: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
 "lpf-closes-the-door": {
  "title": "Low-pass filter menutup pintu bagi frekuensi tinggi",
  "summary": "Bass sawtooth Mara terlalu berdengung. Satu angka, cutoff dari low-pass filter, menentukan seberapa banyak frekuensi tinggi yang lolos: dari teredam sampai terang.",
  "nodes": {
   "osc": {"label":"Bass sawtooth","sub":"banyak overtone","tag":"synth"},
   "lpf": {"label":"Low-pass filter","sub":"cutoff: 800 Hz","tag":"efek"},
   "out": {"label":"Speaker","sub":"terang dan berdengung","tag":"audio"},
   "f1": {"label":"0–200","sub":"keras"},
   "f2": {"label":"200–400","sub":"keras"},
   "f3": {"label":"400–800","sub":"keras"},
   "f4": {"label":"800–2000","sub":"keras"},
   "f5": {"label":"2000–5000","sub":"keras"},
   "f6": {"label":"5000+","sub":"keras"}
  },
  "edges": {},
  "groups": {"spec":"isi suaranya, dari rendah ke tinggi (Hz)"},
  "steps": [
   {
    "title": "Bass-nya terlalu berdengung",
    "text": [
     "Bass sawtooth Mara memainkan not rendah: c2 sekitar 65 Hz. Tapi sawtooth juga membawa overtone jauh di atas not itu, sampai ribuan Hz.",
     "Frekuensi tinggi itulah dengungnya. Seluruh rentang, dari rendah ke tinggi, disebut <b>spektrum</b> suara. Saat ini semuanya sampai ke speaker."
    ],
    "metrics": [
     {"label":"Not c2","value":"65 Hz"},
     {"label":"Overtone","value":"sampai 5000 Hz lebih"}
    ],
    "flows": ["rendah","tinggi"]
   },
   {
    "title": ".lpf(800) meloloskan frekuensi rendah",
    "text": [
     "Ia menambah <code>.lpf(800)</code>, sebuah <b>low-pass filter</b>. Frekuensi rendah lolos melewatinya. Semua di atas 800 Hz dikecilkan, makin tinggi makin kecil.",
     "Ini seperti pintu yang menutup ruangan bising: dentumannya tetap tembus, desisnya tertahan di dalam."
    ],
    "takeaway": "Angkanya adalah cutoff dalam Hz: di bawahnya lolos, di atasnya memudar.",
    "subs": {"out":"hangat, kurang dengung","f1":"lolos","f2":"lolos","f3":"lolos","f4":"dikecilkan","f5":"dikecilkan","f6":"dikecilkan"},
    "metrics": [
     {"label":"Cutoff","value":"800 Hz"},
     {"label":"Suara","value":"hangat"}
    ],
    "flows": ["rendah","tinggi","rendah"]
   },
   {
    "title": "200: pintunya tertutup",
    "text": [
     "Ia menurunkan <b>cutoff</b> ke 200: <code>.lpf(200)</code>. Kini hanya bagian terdalam yang lolos.",
     "Bass-nya berubah jadi dengung yang tumpul dan teredam. Rasanya seperti berdiri di luar klub dengan pintu tertutup: kamu merasakan bass-nya dan tidak mendengar yang lain."
    ],
    "subs": {"lpf":"cutoff: 200 Hz","out":"teredam","f2":"dikecilkan","f3":"dikecilkan"},
    "metrics": [
     {"label":"Cutoff","value":"200 Hz"},
     {"label":"Suara","value":"teredam"}
    ],
    "flows": ["rendah sekali"]
   },
   {
    "title": "5000: pintunya terbuka lebar",
    "text": [
     "Sekarang arah sebaliknya: <code>.lpf(5000)</code>. Hampir seluruh spektrum lolos dan bass-nya <b>terang</b> lagi, nyaris sama berdengungnya dengan tanpa filter.",
     "Angka rendah, suara gelap. Angka tinggi, suara terang. Mara kembali ke 800 untuk bass yang hangat."
    ],
    "subs": {"lpf":"cutoff: 5000 Hz","out":"terang","f2":"lolos","f3":"lolos","f4":"lolos","f5":"lolos"},
    "metrics": [
     {"label":"Cutoff","value":"5000 Hz"},
     {"label":"Suara","value":"terang"}
    ],
    "flows": ["rendah","tinggi"]
   },
   {
    "title": "Cutoff bisa berupa pattern",
    "text": [
     "Angkanya juga bisa berupa mini-notation. <code>.lpf(\"&lt;400 2000&gt;\")</code> memberi satu cutoff per siklus: 2 s gelap di 400, lalu 2 s lebih terang di 2000.",
     "Pintunya membuka dan menutup sendiri tiap 4 s. Ini <b>filter bergerak</b> pertama Mara, suara sebuah build-up."
    ],
    "takeaway": "Cutoff rendah = gelap, cutoff tinggi = terang, dan cutoff bisa berubah seiring waktu.",
    "subs": {"lpf":"400, lalu 2000 Hz","out":"gelap, lalu terang","f3":"nyala dan mati","f4":"nyala dan mati","f5":"dikecilkan"},
    "metrics": [
     {"label":"Siklus 1","value":"400 Hz"},
     {"label":"Siklus 2","value":"2000 Hz"},
     {"label":"Berulang tiap","value":"4 s"}
    ],
    "flows": ["400","2000"]
   }
  ],
  "quiz": [
   {
    "q": "Mara memasang .lpf(300) pada hi-hat-nya: s(\"hh*8\").lpf(300). Hi-hat hampir seluruhnya frekuensi tinggi. Apa yang terjadi?",
    "options": ["Hi-hat nyaris hilang: hanya sedikit suaranya yang di bawah 300 Hz","Hi-hat jadi lebih terang dan lebih tajam","Tidak ada yang berubah, karena filter hanya bekerja pada synth","Hi-hat bermain dengan nada lebih rendah"],
    "why": "Low-pass filter mengecilkan apa yang ada di atas cutoff. Suara yang hampir seluruhnya di atas 300 Hz hanya tersisa sedikit. Filter bekerja pada sample maupun synth, dan tidak mengubah tinggi nada."
   },
   {
    "q": "Bass-nya punya .lpf(\"<300 3000>\") dan satu siklus berlangsung 2 s. Apa yang ia dengar?",
    "options": ["Satu siklus teredam, lalu satu siklus terang, bergiliran","Sapuan halus dari 300 ke 3000 Hz di dalam setiap siklus","Tiap not berganti antara teredam dan terang"],
    "why": "Kurung sudut memberi satu nilai per siklus, jadi cutoff-nya 300 selama 2 s dan 3000 selama 2 s berikutnya. Perubahannya melompat, bukan meluncur."
   }
  ]
 },
 "effects-run-in-a-fixed-order": {
  "title": "Kamu memilih efeknya, Strudel memilih urutannya",
  "summary": "Mara merangkai tiga efek pada bass-nya dan bertanya-tanya apakah urutannya penting. Tidak: Strudel selalu menjalankannya dengan urutannya sendiri, dan tiap efek hanya bisa dipakai sekali.",
  "nodes": {
   "ca": {"label":"Mara menulis","sub":".pan(0).lpf(800).gain(.8)","tag":"REPL"},
   "card": {"label":"Pengaturan satu not","sub":"{ gain: 0.8, cutoff: 800, pan: 0 }","tag":"nilai"},
   "cb": {"label":"Urutan dibalik","sub":".gain(.8).lpf(800).pan(0)","tag":"REPL"},
   "osc": {"label":"Bass","sub":"sawtooth","tag":"synth"},
   "gain": {"label":"gain","sub":"0,8"},
   "lpf": {"label":"lpf","sub":"800 Hz"},
   "dist": {"label":"distort","sub":"tidak dipakai"},
   "pan": {"label":"pan","sub":"0 = kiri"},
   "out": {"label":"Speaker","sub":"sisi kiri","tag":"audio"}
  },
  "edges": {},
  "groups": {"chain":"urutan Strudel"},
  "steps": [
   {
    "title": "Tiga efek, ditulis seingatnya",
    "text": [
     "Mara membentuk bass-nya dengan tiga <b>efek</b>: <code>.pan(0)</code> mengirimnya ke speaker kiri, <code>.lpf(800)</code> membuang dengungnya, <code>.gain(.8)</code> mengecilkannya sedikit.",
     "Ia menulis pan lebih dulu. Apakah suaranya melewati pan lebih dulu? Apakah urutan lain akan terdengar berbeda?"
    ],
    "metrics": [
     {"label":"Efek","value":"3"},
     {"label":"Urutan ditulis","value":"pan, lpf, gain"}
    ],
    "flows": ["urutan mana?"]
   },
   {
    "title": "Strudel punya urutannya sendiri",
    "text": [
     "Tidak. Di dalam Strudel efek-efek berjajar dalam barisan tetap, yaitu <b>rantai sinyal</b>, dan setiap suara melewatinya dari kiri ke kanan: gain dulu, lalu lpf, dan pan menjelang akhir.",
     "Efek yang tidak ia minta, seperti distort, dilewati."
    ],
    "metrics": [
     {"label":"Urutan ditulis","value":"pan, lpf, gain"},
     {"label":"Urutan dimainkan","value":"gain, lpf, pan"}
    ],
    "flows": ["bass",null,null,null,null]
   },
   {
    "title": "Ditulis terbalik, bunyinya sama",
    "text": [
     "Ia mencoba urutan sebaliknya: <code>.gain(.8).lpf(800).pan(0)</code>. Kedua baris masuk ke rantai yang sama, di tempat yang sama.",
     "Kedua versi <b>identik</b> di telinga. Ia bisa menulis efek dengan urutan apa pun yang paling enak dibaca."
    ],
    "takeaway": "Urutan kamu menulis efek tidak mengubah suaranya.",
    "metrics": [
     {"label":"Versi 1","value":"gain, lpf, pan"},
     {"label":"Versi 2","value":"gain, lpf, pan"}
    ],
    "flows": ["pan, lpf, gain","gain, lpf, pan"]
   },
   {
    "title": "Kenapa: tiap panggilan hanya mengisi satu nilai",
    "text": [
     "<code>.lpf(800)</code> tidak langsung memfilter apa pun. Ia menulis satu <b>pengaturan</b> pada not: cutoff = 800. <code>.gain(.8)</code> menulis gain = 0,8, dan seterusnya.",
     "Tiga pengaturan di satu kartu adalah kartu yang sama dalam urutan apa pun. Rantai membaca kartu itu nanti, dengan urutannya sendiri."
    ],
    "metrics": [
     {"label":"Pengaturan pada not","value":"3"},
     {"label":"Slot per efek","value":"1"}
    ],
    "flows": ["3 nilai","3 nilai","cutoff 800"]
   },
   {
    "title": "Jebakannya: lpf kedua menggantikan yang pertama",
    "text": [
     "Mara ingin memfilter, mendistorsi, lalu memfilter lagi: <code>.lpf(200).distort(3).lpf(2000)</code>. Tapi not hanya punya <b>satu slot</b> untuk cutoff.",
     "Angka 2000 menimpa 200. Rantai memfilter sekali, di 2000 Hz, lalu mendistorsi. Tiap efek bekerja sekali per pattern."
    ],
    "takeaway": "Kamu memilih efek dan nilainya. Strudel menetapkan urutannya, dan tiap efek dihitung sekali.",
    "subs": {"ca":"lpf 200, distort 3, lpf 2000","card":"{ cutoff: 2000, distort: 3 }","lpf":"2000 Hz","dist":"3","gain":"tidak dipakai","pan":"tidak dipakai","out":"satu filter"},
    "metrics": [
     {"label":".lpf(200)","value":"tertimpa"},
     {"label":"Filter diterapkan","value":"1, bukan 2"}
    ],
    "flows": ["200, 2000","cutoff 2000"]
   }
  ],
  "quiz": [
   {
    "q": "Apakah s(\"hh*8\").pan(1).gain(.5) dan s(\"hh*8\").gain(.5).pan(1) berbeda di telinga?",
    "options": ["Tidak: Strudel menerapkan gain sebelum pan di keduanya","Ya: yang pertama melakukan pan sebelum mengecilkan volume","Ya: hanya efek terakhir yang ditulis yang diterapkan"],
    "why": "Tiap panggilan hanya menyimpan satu nilai pada event. Rantai sinyal lalu berjalan dengan urutan tetapnya sendiri, di mana gain datang sebelum pan."
   },
   {
    "q": "Mara menulis s(\"bd*4\").gain(.5).gain(1). Seberapa keras bass drum-nya?",
    "options": ["Gain 1: nilai kedua menggantikan yang pertama","Gain 0,5: nilai pertama yang menang","Gain 1,5: kedua nilai dijumlahkan"],
    "why": "Ada satu slot per efek. Memanggil efek yang sama dua kali dalam satu pattern menimpa nilai sebelumnya."
   }
  ]
 },
 "delay-and-reverb-share-an-orbit": {
  "title": "Delay dan reverb adalah ruangan bersama",
  "summary": "Mara memberi melodinya aula besar dan drumnya ruangan kecil, dan salah satunya kalah: reverb dan delay dipakai bersama oleh semua pattern di orbit yang sama.",
  "nodes": {
   "mel": {"label":"Melodi","sub":".room(.8).roomsize(8)","tag":"pattern"},
   "drums": {"label":"Drum","sub":".room(.2).roomsize(1)","tag":"pattern"},
   "rev1": {"label":"Reverb","sub":"ukuran 8: aula besar","tag":"efek"},
   "del1": {"label":"Delay","sub":"gema","tag":"efek"},
   "rev2": {"label":"Reverb","sub":"ukuran 1: ruangan kecil","tag":"efek"},
   "del2": {"label":"Delay","sub":"bebas dipakai","tag":"efek"},
   "out": {"label":"Speaker","sub":"melodi di aula","tag":"audio"}
  },
  "edges": {},
  "groups": {"o1":"orbit 1 (default)","o2":"orbit 2"},
  "steps": [
   {
    "title": "Aula besar untuk melodi",
    "text": [
     "Mara ingin melodi pianonya melayang. <code>.room(.8)</code> mengirimnya ke <b>reverb</b>, suara sebuah ruangan, dan <code>.roomsize(8)</code> menjadikan ruangan itu aula besar.",
     "<code>.delay(.5)</code> juga mengirimnya ke delay, yang mengulangnya sebagai gema."
    ],
    "metrics": [
     {"label":"room","value":"0,8"},
     {"label":"roomsize","value":"8"},
     {"label":"delay","value":"0,5"}
    ],
    "flows": ["kirim .8","kirim .5","aula","gema"]
   },
   {
    "title": "Mereka hidup di luar pattern",
    "text": [
     "Filter milik satu pattern. Reverb dan delay tidak: Strudel menyimpan masing-masing satu di dalam kotak bernama <b>orbit</b>, dan setiap pattern mulai di orbit 1.",
     "Pattern hanya menentukan seberapa banyak dirinya yang dikirim masuk: 0,8 ke reverb, 0,5 ke delay."
    ],
    "metrics": [
     {"label":"Orbit 1","value":"1 reverb + 1 delay"},
     {"label":"Pattern di dalamnya","value":"1"}
    ],
    "flows": ["kirim .8","kirim .5"]
   },
   {
    "title": "Drum masuk ke ruangan yang sama",
    "text": [
     "Untuk drum Mara ingin kebalikannya: sedikit sentuhan ruangan kecil yang rapat. Ia menulis <code>.room(.2).roomsize(1)</code>.",
     "Drum juga ada di orbit 1. Suaranya, dan permintaannya akan ukuran 1, masuk ke <b>reverb yang sama</b> yang dipakai melodi."
    ],
    "metrics": [
     {"label":"Orbit 1","value":"1 reverb + 1 delay"},
     {"label":"Pattern di dalamnya","value":"2"}
    ],
    "flows": ["ukuran 8","ukuran 1"]
   },
   {
    "title": "Jebakannya: satu ruangan tidak bisa punya dua ukuran",
    "text": [
     "Seberapa banyak yang dikirim adalah pilihan tiap pattern sendiri. Ukuran ruangannya bukan: satu reverb punya <b>satu ukuran</b>.",
     "Melodi meminta 8 dan drum meminta 1. Keduanya tidak bisa sama-sama mendapatkannya, dan hasilnya tidak terduga: aulanya bisa runtuh, atau drumnya bisa tenggelam di dalamnya."
    ],
    "subs": {"rev1":"ukuran 8 atau ukuran 1?","out":"salah satunya kalah"},
    "metrics": [
     {"label":"Ukuran diminta","value":"8 dan 1"},
     {"label":"Reverb","value":"1"}
    ],
    "flows": ["ukuran 8","ukuran 1","?"]
   },
   {
    "title": ".orbit(2): ruangan milik sendiri",
    "text": [
     "Mara menambah <code>.orbit(2)</code> ke drum. Itu memindahkannya ke orbit kedua, dengan <b>reverb dan delay-nya sendiri</b>.",
     "Kini melodi mempertahankan aula ukuran 8 di orbit 1, dan drum mendapat ruangan kecil ukuran 1 di orbit 2."
    ],
    "takeaway": "Satu reverb dan satu delay per orbit. Pengaturan berbeda butuh orbit berbeda.",
    "subs": {"rev1":"ukuran 8: aula besar","out":"aula + drum rapat","drums":"kini dengan .orbit(2)"},
    "metrics": [
     {"label":"Orbit 1","value":"melodi, ukuran 8"},
     {"label":"Orbit 2","value":"drum, ukuran 1"}
    ],
    "flows": ["ukuran 8","ukuran 1","aula","ruangan kecil"]
   }
  ],
  "quiz": [
   {
    "q": "Mara memainkan tiga pattern dengan $: dan tidak ada yang punya .orbit(). Ketiganya memakai .room(). Berapa reverb yang berjalan?",
    "options": ["Satu, dipakai bersama oleh ketiganya","Tiga, satu per pattern","Tidak ada sampai ia menambah .orbit(1)"],
    "why": "Setiap pattern mulai di orbit 1, dan satu orbit punya tepat satu reverb dan satu delay. Ketiga pattern mengirim ke reverb yang sama."
   },
   {
    "q": "Bass-nya punya .delay(\".5:.25\") dan hi-hat-nya punya .delay(\".5:.125\"): dua waktu gema yang berbeda. Gemanya terdengar salah. Apa yang memperbaikinya?",
    "options": ["Tambah .orbit(2) ke salah satu dari kedua pattern","Naikkan level delay keduanya ke 1","Tulis .delay() sebelum efek lainnya"],
    "why": "Kedua pattern memakai satu delay milik orbit 1 bersama-sama, dan satu delay punya satu waktu gema. Memindahkan satu pattern ke orbit lain memberinya delay sendiri."
   }
  ]
 }
});
