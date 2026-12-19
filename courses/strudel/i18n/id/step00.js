// Bahasa Indonesia: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Ketik, putar, ubah, hentikan",
    "summary": "Mara membuka strudel.cc sebelum set live-nya dan mempelajari seluruh alat musik ini lewat dua shortcut: Ctrl+Enter memutar atau memperbarui kode, Ctrl+. menghentikannya.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "main set 20 menit"
      },
      "editor": {
        "label": "Editor kode",
        "sub": "strudel.cc, di tab browser",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "bd, lalu sd, tiap siklus"
      },
      "out": {
        "label": "Speaker",
        "sub": "loop-nya, terdengar",
        "tag": "audio"
      },
      "keys": {
        "label": "Dua shortcut",
        "sub": "Ctrl+Enter: putar atau perbarui · Ctrl+. : stop"
      }
    },
    "edges": {
      "m-e": "mengetik",
      "e-p": "Ctrl+Enter",
      "p-o": "berulang"
    },
    "steps": [
      {
        "title": "Alat musik yang kamu ketik",
        "text": [
          "Mara main set 20 menit malam ini, dan alat musiknya adalah sebuah tab browser: <b>Strudel</b>, di strudel.cc. Tidak ada yang perlu dipasang.",
          "Ia mengetik satu baris: <code>s(\"bd sd\")</code>. <code>bd</code> adalah bass drum, <code>sd</code> adalah snare. Belum ada yang berbunyi."
        ],
        "metrics": [
          {
            "label": "Dipasang",
            "value": "tidak ada"
          },
          {
            "label": "Set",
            "value": "20 mnt"
          }
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Ctrl+Enter: teks menjadi pattern",
        "text": [
          "Ia menekan Ctrl+Enter. Strudel membaca baris itu dan membangun sebuah <b>pattern</b> darinya: bass drum, lalu snare, terus berulang.",
          "Teksnya hanyalah resep. Pattern-lah yang dimainkan."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Pattern berulang sendiri",
        "text": [
          "Speaker memainkan bass drum, snare, bass drum, snare. Satu putaran pattern adalah satu <b>siklus</b>, dan lamanya 2 detik.",
          "Tangan Mara bebas: loop-nya terus berjalan sampai ia mengubah atau menghentikannya."
        ],
        "metrics": [
          {
            "label": "Satu siklus",
            "value": "2 s"
          },
          {
            "label": "Suara per siklus",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Ubah teks saat ia bermain",
        "text": [
          "Ia mengubah barisnya menjadi <code>s(\"bd sd cp hh\")</code>, menambah clap dan hi-hat, lalu menekan Ctrl+Enter lagi.",
          "Musiknya tidak berhenti lalu mulai lagi. Pattern baru mengambil alih hampir seketika, seirama dengan yang lama. Itulah <b>live coding</b>."
        ],
        "takeaway": "Edit, Ctrl+Enter, dengarkan. Loop-nya tidak pernah perlu berhenti.",
        "subs": {
          "pattern": "bd, sd, cp, hh, tiap siklus"
        },
        "metrics": [
          {
            "label": "Satu siklus",
            "value": "2 s"
          },
          {
            "label": "Suara per siklus",
            "value": "4"
          }
        ],
        "flows": [
          "baris baru",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. adalah tombol mati",
        "text": [
          "Untuk menghentikan semuanya ia menekan <b>Ctrl+.</b> (Ctrl dan tombol titik). Hening, seketika.",
          "Itulah seluruh alat musiknya: ketik, Ctrl+Enter untuk mendengar, Ctrl+. untuk berhenti. Sisa kursus ini membahas apa yang diketik."
        ],
        "takeaway": "Ctrl+Enter memutar atau memperbarui. Ctrl+. menghentikan.",
        "subs": {
          "out": "hening"
        }
      }
    ],
    "quiz": [
      {
        "q": "Loop Mara sedang bermain. Ia mengubah \"bd sd\" menjadi \"bd sd hh\" di editor lalu menunggu. Apa yang ia dengar?",
        "options": [
          "Loop lama, tidak berubah, sampai ia menekan Ctrl+Enter",
          "Loop baru, karena Strudel membaca teks selagi ia mengetik",
          "Hening, karena mengedit menghentikan suara",
          "Loop lama dan loop baru bertumpuk"
        ],
        "why": "Teksnya hanyalah resep. Strudel membangun pattern baru darinya saat kamu menekan Ctrl+Enter, bukan sebelumnya."
      },
      {
        "q": "Di tengah set, sebuah pattern terdengar salah dan Mara ingin hening sekarang juga. Apa yang ia tekan?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. menghentikan semua suara. Ctrl+Enter malah memutar kodenya lagi."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Isi satu baris",
    "summary": "Mara membongkar baris drumnya: nama fungsi, ritme dalam tanda kutip, dan method berantai yang menambah satu pengaturan ke setiap suara.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "nama fungsi",
        "tag": "fungsi"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "teks dalam kutip ganda",
        "tag": "pattern"
      },
      "quotes": {
        "label": "Dua jenis tanda kutip",
        "sub": "\"ganda\": pattern · 'tunggal': teks biasa"
      },
      "c1": {
        "label": "bd",
        "sub": "s: bd"
      },
      "c2": {
        "label": "hh",
        "sub": "s: hh"
      },
      "c3": {
        "label": "sd",
        "sub": "s: sd"
      },
      "c4": {
        "label": "hh",
        "sub": "s: hh"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "method berantai",
        "tag": "fungsi"
      }
    },
    "edges": {
      "f-s": "membaca"
    },
    "steps": [
      {
        "title": "Satu baris, tiga bagian",
        "text": [
          "Baris drum Mara adalah <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Kelihatannya seperti satu kata panjang, tapi ada tiga bagian.",
          "Sebuah nama, teks dalam tanda kutip, dan nama kedua yang diawali titik. Hampir setiap baris <b>kode Strudel</b> berbentuk seperti ini."
        ],
        "metrics": [
          {
            "label": "Bagian",
            "value": "3"
          }
        ]
      },
      {
        "title": "s adalah fungsi",
        "text": [
          "<code>s</code> adalah singkatan dari sound. Ia sebuah <b>fungsi</b>: alat bernama yang mengambil isi kurung biasanya dan melakukan satu tugas dengannya.",
          "Tugas <code>s</code> adalah memilih suara mana yang dimainkan."
        ],
        "flows": [
          "suara mana?"
        ]
      },
      {
        "title": "Tanda kutip berisi bahasa ritme kecil",
        "text": [
          "Teks dalam kutip ganda adalah <b>mini-notation</b>, bahasa kecil untuk ritme. Empat nama yang dipisah spasi menjadi empat suara, satu demi satu.",
          "Keempatnya berbagi satu siklus 2 detik, jadi tiap suara mendapat 0,5 s. Masing-masing membawa satu pengaturan: namanya."
        ],
        "metrics": [
          {
            "label": "Suara",
            "value": "4"
          },
          {
            "label": "Masing-masing",
            "value": "0,5 s"
          },
          {
            "label": "Pengaturan per suara",
            "value": "1"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          "hh"
        ]
      },
      {
        "title": "Titik menambah satu pengaturan lagi",
        "text": [
          "Titik menempelkan fungsi kedua ke fungsi pertama. Itu namanya <b>chaining</b>. <code>.bank(\"RolandTR909\")</code> menambah satu pengaturan, yaitu drum machine, ke setiap suara di pattern.",
          "Ritmenya tetap sama: masih empat suara, masing-masing 0,5 s. Kini tiap suara membawa dua pengaturan."
        ],
        "takeaway": "Fungsi pertama menentukan ritme. Setiap .method() sesudahnya menambah satu pengaturan ke tiap suara.",
        "subs": {
          "c1": "s: bd, bank:\u00a0RolandTR909",
          "c2": "s: hh, bank:\u00a0RolandTR909",
          "c3": "s: sd, bank:\u00a0RolandTR909",
          "c4": "s: hh, bank:\u00a0RolandTR909"
        },
        "metrics": [
          {
            "label": "Suara",
            "value": "4"
          },
          {
            "label": "Masing-masing",
            "value": "0,5 s"
          },
          {
            "label": "Pengaturan per suara",
            "value": "2"
          }
        ],
        "flows": [
          "bank",
          null,
          null,
          null
        ]
      },
      {
        "title": "Kutip ganda atau kutip tunggal",
        "text": [
          "Ada satu detail yang sering menjebak pemula. Teks dalam kutip ganda dibaca sebagai pattern. Teks dalam kutip tunggal adalah <b>string biasa</b>: Strudel mengambilnya apa adanya, tanpa mencari ritme di dalamnya.",
          "Jadi <code>s('bd hh sd hh')</code> meminta satu suara dengan nama panjang yang aneh, dan tidak memainkan apa-apa."
        ],
        "takeaway": "Fungsi, pattern dalam kutip ganda, lalu method berantai. Baca baris Strudel mana pun dengan urutan itu."
      }
    ],
    "quiz": [
      {
        "q": "Mara menulis s(\"bd sd\").gain(0.5). Berapa suara yang bermain dalam satu siklus, dan apa yang dilakukan .gain(0.5)?",
        "options": [
          "2 suara, dan masing-masing mendapat pengaturan gain 0,5",
          "3 suara: bd, sd, dan suara ketiga buatan gain",
          "2 suara, tapi hanya yang terakhir, sd, yang mendapat gain 0,5",
          "1 suara, karena gain menggantikan yang dibuat s"
        ],
        "why": "Fungsi pertama dan pattern-nya menentukan berapa banyak suara yang ada. Method berantai menambah satu pengaturan ke setiap suara itu."
      },
      {
        "q": "Seorang teman mengetik s('bd hh') dengan kutip tunggal dan tidak mendengar apa-apa. Kenapa?",
        "options": [
          "Kutip tunggal membuat teks biasa, jadi Strudel mencari satu suara bernama \"bd hh\" dan tidak memecahnya jadi dua",
          "Kutip tunggal membisukan pattern sampai kamu menekan Ctrl+Enter dua kali",
          "Pattern butuh minimal empat suara agar bisa bermain",
          "Fungsi s hanya bekerja bersama .bank()"
        ],
        "why": "Hanya teks berkutip ganda yang dibaca sebagai mini-notation. Teks berkutip tunggal diteruskan tanpa diubah."
      }
    ]
  }
});
