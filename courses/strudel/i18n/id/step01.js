// Bahasa Indonesia: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Lebih banyak suara berarti lebih cepat, bukan lebih panjang",
    "summary": "Mara menambah empat suara ke baris drumnya dan mengharapkan loop yang lebih panjang. Loop-nya tetap 2 detik: suaranya yang jadi lebih pendek.",
    "nodes": {
      "clock": {
        "label": "Jam siklus",
        "sub": "berdetak tiap 2 s"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Speaker",
        "sub": "terdengar",
        "tag": "audio"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 s"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 s"
      },
      "r7": {
        "label": "~",
        "sub": "hening"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 s"
      },
      "rule": {
        "label": "Panjang slot = 2 s ÷ jumlah item",
        "sub": "4 item: 0,5 s · 8 item: 0,25 s · 16 item: 0,125 s"
      }
    },
    "edges": {
      "c-p": "tiap siklus"
    },
    "groups": {
      "cyc": "satu siklus = 2 s"
    },
    "steps": [
      {
        "title": "Empat suara berbagi 2 detik",
        "text": [
          "Baris drum Mara adalah <code>s(\"bd hh sd hh\")</code>. Strudel memainkan semua isi tanda kutip sekali per <b>siklus</b>, dan satu siklus berlangsung 2 detik.",
          "Empat suara berbagi 2 s itu sama rata, jadi masing-masing mendapat slot 0,5 s."
        ],
        "metrics": [
          {
            "label": "Satu siklus",
            "value": "2 s"
          },
          {
            "label": "Suara",
            "value": "4"
          },
          {
            "label": "Tiap slot",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null
        ]
      },
      {
        "title": "Mara ingin loop lebih panjang",
        "text": [
          "Ia mengetik empat suara lagi di dalam tanda kutip. Di kebanyakan program musik itu akan menambah birama kedua, jadi ia mengharapkan loop 4 detik.",
          "Inilah <b>jebakan loop lebih panjang</b>. Strudel tidak bekerja seperti itu."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Suara",
            "value": "8"
          },
          {
            "label": "Harapan Mara",
            "value": "loop 4 s"
          }
        ],
        "callout": "Sekarang 8 suara. Loop 4 s?"
      },
      {
        "title": "Siklus tetap 2 s, slotnya mengecil",
        "text": [
          "Jamnya tidak berubah, jadi siklusnya masih 2 detik. Kedelapan suara <b>dipadatkan</b> ke dalamnya, dan tiap slot mengecil dari 0,5 s menjadi 0,25 s.",
          "Loop-nya persis sepanjang tadi. Hanya terdengar dua kali lebih cepat."
        ],
        "takeaway": "Siklusnya tetap. Apa pun yang kamu ketik dibagi agar muat di dalamnya.",
        "metrics": [
          {
            "label": "Satu siklus",
            "value": "2 s"
          },
          {
            "label": "Suara",
            "value": "8"
          },
          {
            "label": "Tiap slot",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Jeda tetap memegang slotnya",
        "text": [
          "Mara mengganti suara ketujuh dengan <code>~</code>. Tanda itu adalah <b>jeda</b>: satu slot hening. Ia tetap memakan 0,25 s miliknya.",
          "Tujuh suara lainnya tetap persis di tempatnya. Tidak ada yang bergeser maju untuk mengisi celah."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Slot",
            "value": "8"
          },
          {
            "label": "Suara",
            "value": "7"
          },
          {
            "label": "Hening",
            "value": "0,25 s"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Hitung itemnya, bagi siklusnya",
        "text": [
          "Aturannya satu pembagian. <b>Panjang slot</b> adalah siklus, 2 s, dibagi jumlah item di dalam tanda kutip: 4 item mendapat 0,5 s masing-masing, 8 mendapat 0,25 s, 16 mendapat 0,125 s.",
          "Membuat loop lebih panjang dari satu siklus butuh tanda lain. Itu muncul di langkah berikutnya dalam kursus ini."
        ],
        "takeaway": "Lebih banyak item di dalam tanda kutip berarti suara lebih cepat. Loop-nya tetap sepanjang satu siklus.",
        "metrics": [
          {
            "label": "Satu siklus",
            "value": "2 s"
          },
          {
            "label": "Slot",
            "value": "8"
          },
          {
            "label": "Tiap slot",
            "value": "0,25 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara memainkan s(\"bd sd hh\") pada tempo default (satu siklus = 2 s). Berapa panjang slot tiap suara, dan berapa panjang loop-nya?",
        "options": [
          "Sekitar 0,67 s masing-masing, dan loop-nya 2 s",
          "0,5 s masing-masing, dan loop-nya 1,5 s",
          "0,5 s masing-masing, diikuti 0,5 s hening",
          "2 s masing-masing, dan loop-nya 6 s"
        ],
        "why": "Siklusnya tetap 2 s dan dibagi jumlah item: 2 s ÷ 3 ≈ 0,67 s per slot."
      },
      {
        "q": "Ia mengubah s(\"bd sd\") menjadi s(\"bd ~ sd ~\"). Kapan snare (sd) mulai sekarang?",
        "options": [
          "1 s setelah awal siklus, saat yang sama seperti sebelumnya",
          "0,5 s setelah awal, karena itemnya lebih banyak",
          "1,5 s setelah awal, karena jeda mendorongnya mundur",
          "Ia tidak bermain lagi, karena jeda membisukan suara di sebelahnya"
        ],
        "why": "Dengan 2 item, sd mulai di slot kedua yang panjangnya 1 s. Dengan 4 item, ia mulai di slot ketiga yang panjangnya 0,5 s. Keduanya 1 s dari awal: jeda hanya memegang slotnya sendiri."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Tempo adalah siklus per menit",
    "summary": "Mara ingin set-nya pada 140 BPM. Satu baris, setcpm(140/4), membuat setiap siklus lebih pendek, dan teks pattern-nya tetap seperti semula.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "ingin 140 BPM"
      },
      "clock": {
        "label": "Jam siklus",
        "sub": "30 siklus per menit"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 s"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 s"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 s"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 s"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 s"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 s"
      },
      "bpm": {
        "label": "Ketukan per menit",
        "sub": "30 siklus × 4 ketukan = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "tiap siklus"
    },
    "groups": {
      "g30": "satu siklus = 2 s",
      "g35": "satu siklus ≈ 1,71 s"
    },
    "steps": [
      {
        "title": "Default-nya: 30 siklus per menit",
        "text": [
          "Strudel menghitung temponya dalam <b>siklus per menit</b>, atau cpm. Default-nya 30.",
          "Satu menit ada 60 detik, jadi tiap siklus berlangsung 60 ÷ 30 = 2 s. Empat suara drum Mara mendapat 0,5 s masing-masing."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Satu siklus",
            "value": "2 s"
          },
          {
            "label": "Tiap suara",
            "value": "0,5 s"
          }
        ],
        "flows": [
          "siklus"
        ]
      },
      {
        "title": "Dalam ketukan, itu 120 BPM",
        "text": [
          "Musisi biasanya menghitung <b>BPM</b>, ketukan per menit. Mara mendengar empat suaranya sebagai empat ketukan, jadi satu siklus adalah satu birama berisi empat ketukan.",
          "30 siklus × 4 ketukan = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Ketukan per siklus",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara ingin 140 BPM",
        "text": [
          "Set-nya harus berjalan pada 140 BPM. Ia menambah satu baris di paling atas: <code>setcpm(140/4)</code>. <b>setcpm</b> mengatur siklus per menit.",
          "Ia membiarkan Strudel yang membagi: 140 ketukan ÷ 4 ketukan per siklus = 35 siklus per menit."
        ],
        "subs": {
          "clock": "35 siklus per menit"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Ketukan per siklus",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "140"
          }
        ],
        "flows": [
          "35 cpm"
        ]
      },
      {
        "title": "Tiap siklus mengecil jadi 1,71 s",
        "text": [
          "Lebih banyak siklus per menit berarti <b>panjang siklus</b> lebih pendek: 60 ÷ 35 ≈ 1,71 s, turun dari 2 s.",
          "Keempat suara tetap berbagi siklus sama rata, jadi kini masing-masing mendapat sekitar 0,43 s."
        ],
        "takeaway": "Panjang siklus dalam detik = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 siklus × 4 ketukan = 140 BPM"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Satu siklus",
            "value": "≈ 1,71 s"
          },
          {
            "label": "Tiap suara",
            "value": "≈ 0,43 s"
          }
        ],
        "flows": [
          "siklus"
        ]
      },
      {
        "title": "Teks pattern tidak berubah",
        "text": [
          "Lihat baris drumnya: masih <code>s(\"bd hh sd hh\")</code>. Pattern hanya mengatakan cara membagi satu siklus. Berapa lama siklus berlangsung adalah urusan jam.",
          "Temponya <b>global</b>: satu jam untuk semua yang bermain, jadi setiap pattern di set ikut makin cepat bersama-sama."
        ],
        "takeaway": "setcpm(BPM / 4) mengatur tempo untuk musik dengan 4 ketukan per siklus. Pattern tetap seperti tertulis.",
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Teks pattern",
            "value": "tidak berubah"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Seorang teman menulis setcpm(60) di atas s(\"bd sd\"). Berapa panjang satu siklus, dan berapa lama tiap suara?",
        "options": [
          "Siklusnya 1 s, tiap suara 0,5 s",
          "Siklusnya 2 s, tiap suara 1 s",
          "Siklusnya 60 s, tiap suara 30 s",
          "Siklusnya 1 s, tiap suara 1 s"
        ],
        "why": "Panjang siklus = 60 ÷ cpm = 60 ÷ 60 = 1 s. Dua suara membaginya sama rata: 0,5 s masing-masing."
      },
      {
        "q": "Track Mara berikutnya punya 4 ketukan per siklus dan harus berjalan pada 100 BPM. Baris mana yang ia butuhkan?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm menghitung siklus, bukan ketukan. 100 ketukan ÷ 4 ketukan per siklus = 25 siklus per menit. setcpm(100) akan empat kali terlalu cepat."
      }
    ]
  }
});
