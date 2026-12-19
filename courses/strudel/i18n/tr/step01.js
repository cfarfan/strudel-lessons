// Türkçe: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "the-cycle-is-the-clock": {
    "title": "Daha çok ses daha hızlı demek, daha uzun değil",
    "summary": "Mara davul satırına dört ses ekliyor ve daha uzun bir loop bekliyor. Loop 2 saniye kalıyor: onun yerine sesler kısalıyor.",
    "nodes": {
      "clock": {
        "label": "Döngü saati",
        "sub": "2 sn'de bir atar"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "sesli olarak",
        "tag": "ses"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "b1": {
        "label": "bd",
        "sub": "0,25 sn"
      },
      "b2": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "b3": {
        "label": "sd",
        "sub": "0,25 sn"
      },
      "b4": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "b5": {
        "label": "bd",
        "sub": "0,25 sn"
      },
      "b6": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "b7": {
        "label": "sd",
        "sub": "0,25 sn"
      },
      "r7": {
        "label": "~",
        "sub": "sessiz"
      },
      "b8": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "rule": {
        "label": "Dilim uzunluğu = 2 sn ÷ öğe sayısı",
        "sub": "4 öğe: 0,5 sn · 8 öğe: 0,25 sn · 16 öğe: 0,125 sn"
      }
    },
    "edges": {
      "c-p": "her döngü"
    },
    "groups": {
      "cyc": "bir döngü = 2 sn"
    },
    "steps": [
      {
        "title": "Dört ses 2 saniyeyi paylaşır",
        "text": [
          "Mara'nın davul satırı <code>s(\"bd hh sd hh\")</code>. Strudel tırnakların içindeki her şeyi her <b>döngüde</b> bir kez çalar ve bir döngü 2 saniye sürer.",
          "Dört ses bu 2 sn'yi eşit paylaşır, yani her birine 0,5 sn'lik bir dilim düşer."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Ses",
            "value": "4"
          },
          {
            "label": "Her dilim",
            "value": "0,5 sn"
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
        "title": "Mara daha uzun bir loop istiyor",
        "text": [
          "Tırnakların içine dört ses daha yazıyor. Çoğu müzik programında bu ikinci bir ölçü eklerdi, o yüzden 4 saniyelik bir loop bekliyor.",
          "Bu, <b>uzun loop tuzağıdır</b>. Strudel böyle çalışmaz."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh sd hh\""
        },
        "metrics": [
          {
            "label": "Ses",
            "value": "8"
          },
          {
            "label": "Mara'nın beklediği",
            "value": "4 sn loop"
          }
        ],
        "callout": "Artık 8 ses var. 4 sn'lik bir loop mu?"
      },
      {
        "title": "Döngü 2 sn kalır, dilimler küçülür",
        "text": [
          "Saat değişmedi, yani döngü hâlâ 2 saniye. 8 sesin hepsi onun içine <b>sıkıştırılır</b> ve her dilim 0,5 sn'den 0,25 sn'ye küçülür.",
          "Loop tam olarak eskisi kadar uzun. Yalnızca iki kat hızlı duyulur."
        ],
        "takeaway": "Döngü sabittir. Ne yazarsan yaz, içine sığacak şekilde bölünür.",
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Ses",
            "value": "8"
          },
          {
            "label": "Her dilim",
            "value": "0,25 sn"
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
        "title": "Sus kendi dilimini tutar",
        "text": [
          "Mara yedinci sesin yerine <code>~</code> yazıyor. Bu işaret bir <b>sus</b>tur: sessiz bir dilim. Yine de 0,25 sn'sini alır.",
          "Diğer yedi ses tam olarak oldukları yerde kalır. Boşluğu doldurmak için hiçbir şey öne kaymaz."
        ],
        "subs": {
          "pat": "\"bd hh sd hh bd hh ~ hh\""
        },
        "metrics": [
          {
            "label": "Dilim",
            "value": "8"
          },
          {
            "label": "Ses",
            "value": "7"
          },
          {
            "label": "Sessiz",
            "value": "0,25 sn"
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
        "title": "Öğeleri say, döngüyü böl",
        "text": [
          "Kural tek bir bölme işlemi. <b>Dilim uzunluğu</b>, döngünün, yani 2 sn'nin, tırnaklardaki öğe sayısına bölümüdür: 4 öğenin her biri 0,5 sn alır, 8 öğe 0,25 sn, 16 öğe 0,125 sn.",
          "Bir loop'u bir döngüden uzun yapmak için başka işaretler gerekir. Onlar kursun bir sonraki adımında."
        ],
        "takeaway": "Tırnaklarda daha çok öğe, daha hızlı ses demektir. Loop bir döngü uzunluğunda kalır.",
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Dilim",
            "value": "8"
          },
          {
            "label": "Her dilim",
            "value": "0,25 sn"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara varsayılan tempoda (bir döngü = 2 sn) s(\"bd sd hh\") çalıyor. Her sesin dilimi ne kadar, loop ne kadar sürer?",
        "options": [
          "Her biri yaklaşık 0,67 sn, loop 2 sn",
          "Her biri 0,5 sn, loop 1,5 sn",
          "Her biri 0,5 sn, ardından 0,5 sn sessizlik",
          "Her biri 2 sn, loop 6 sn"
        ],
        "why": "Döngü 2 sn kalır ve öğe sayısına bölünür: 2 sn ÷ 3 ≈ dilim başına 0,67 sn."
      },
      {
        "q": "s(\"bd sd\") satırını s(\"bd ~ sd ~\") yapıyor. Snare (sd) şimdi ne zaman başlar?",
        "options": [
          "Döngünün başından 1 sn sonra, öncekiyle aynı anda",
          "Baştan 0,5 sn sonra, çünkü daha çok öğe var",
          "Baştan 1,5 sn sonra, çünkü suslar onu ileri iter",
          "Artık çalmaz, çünkü sus yanındaki sesi susturur"
        ],
        "why": "2 öğeyle sd, 1 sn'lik ikinci dilimde başlar. 4 öğeyle 0,5 sn'lik üçüncü dilimde başlar. İkisi de 1 sn sonradır: suslar yalnızca kendi dilimlerini tutar."
      }
    ]
  },
  "tempo-with-setcpm": {
    "title": "Tempo, dakikadaki döngü sayısıdır",
    "summary": "Mara setini 140 BPM'de istiyor. Tek bir satır, setcpm(140/4), her döngüyü kısaltır ve pattern metni olduğu gibi kalır.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "140 BPM istiyor"
      },
      "clock": {
        "label": "Döngü saati",
        "sub": "dakikada 30 döngü"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "a2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "a3": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "a4": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "b1": {
        "label": "bd",
        "sub": "0,43 sn"
      },
      "b2": {
        "label": "hh",
        "sub": "0,43 sn"
      },
      "b3": {
        "label": "sd",
        "sub": "0,43 sn"
      },
      "b4": {
        "label": "hh",
        "sub": "0,43 sn"
      },
      "bpm": {
        "label": "Dakikadaki vuruş",
        "sub": "30 döngü × 4 vuruş = 120 BPM"
      }
    },
    "edges": {
      "m-c": "setcpm(140/4)",
      "c-p": "her döngü"
    },
    "groups": {
      "g30": "bir döngü = 2 sn",
      "g35": "bir döngü ≈ 1,71 sn"
    },
    "steps": [
      {
        "title": "Varsayılan: dakikada 30 döngü",
        "text": [
          "Strudel temposunu <b>dakikadaki döngü</b> sayısıyla, yani cpm ile sayar. Varsayılan değer 30'dur.",
          "Bir dakika 60 saniyedir, yani her döngü 60 ÷ 30 = 2 sn sürer. Mara'nın dört davul sesinin her biri 0,5 sn alır."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Her ses",
            "value": "0,5 sn"
          }
        ],
        "flows": [
          "döngü"
        ]
      },
      {
        "title": "Vuruş olarak bu 120 BPM eder",
        "text": [
          "Müzisyenler genelde <b>BPM</b> sayar, yani dakikadaki vuruş. Mara dört sesini dört vuruş olarak duyuyor, yani bir döngü dört vuruşluk bir ölçüdür.",
          "30 döngü × 4 vuruş = 120 BPM."
        ],
        "metrics": [
          {
            "label": "Tempo",
            "value": "30 cpm"
          },
          {
            "label": "Döngü başına vuruş",
            "value": "4"
          },
          {
            "label": "BPM",
            "value": "120"
          }
        ]
      },
      {
        "title": "Mara 140 BPM istiyor",
        "text": [
          "Seti 140 BPM'de çalmalı. En üste bir satır ekliyor: <code>setcpm(140/4)</code>. <b>setcpm</b> dakikadaki döngü sayısını ayarlar.",
          "Bölmeyi Strudel'e bırakıyor: 140 vuruş ÷ döngü başına 4 vuruş = dakikada 35 döngü."
        ],
        "subs": {
          "clock": "dakikada 35 döngü"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Döngü başına vuruş",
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
        "title": "Her döngü 1,71 sn'ye küçülür",
        "text": [
          "Dakikada daha çok döngü, daha kısa bir <b>döngü uzunluğu</b> demektir: 60 ÷ 35 ≈ 1,71 sn, eskiden 2 sn'ydi.",
          "Dört ses döngüyü yine eşit paylaşır, yani artık her birine yaklaşık 0,43 sn düşer."
        ],
        "takeaway": "Saniye olarak döngü uzunluğu = 60 ÷ cpm.",
        "subs": {
          "bpm": "35 döngü × 4 vuruş = 140 BPM"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Bir döngü",
            "value": "≈ 1,71 sn"
          },
          {
            "label": "Her ses",
            "value": "≈ 0,43 sn"
          }
        ],
        "flows": [
          "döngü"
        ]
      },
      {
        "title": "Pattern metni değişmedi",
        "text": [
          "Davul satırına bak: hâlâ <code>s(\"bd hh sd hh\")</code>. Bir pattern yalnızca döngünün nasıl bölüneceğini söyler. Döngünün ne kadar süreceği saatin işidir.",
          "Tempo <b>globaldir</b>: çalan her şey için tek bir saat vardır, bu yüzden setteki bütün pattern'ler birlikte hızlanır."
        ],
        "takeaway": "setcpm(BPM / 4), döngü başına 4 vuruşlu müzik için tempoyu ayarlar. Pattern'ler yazıldığı gibi kalır.",
        "metrics": [
          {
            "label": "Tempo",
            "value": "35 cpm"
          },
          {
            "label": "Pattern metni",
            "value": "değişmedi"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir arkadaşın s(\"bd sd\") satırının üstüne setcpm(60) yazıyor. Bir döngü ne kadar sürer ve her ses ne kadar alır?",
        "options": [
          "Döngü 1 sn, her ses 0,5 sn",
          "Döngü 2 sn, her ses 1 sn",
          "Döngü 60 sn, her ses 30 sn",
          "Döngü 1 sn, her ses 1 sn"
        ],
        "why": "Döngü uzunluğu = 60 ÷ cpm = 60 ÷ 60 = 1 sn. İki ses onu eşit paylaşır: her biri 0,5 sn."
      },
      {
        "q": "Mara'nın sıradaki parçası döngü başına 4 vuruşlu ve 100 BPM'de çalmalı. Hangi satıra ihtiyacı var?",
        "options": [
          "setcpm(100/4)",
          "setcpm(100)",
          "setcpm(100*4)",
          "setcpm(4)"
        ],
        "why": "setcpm vuruşları değil, döngüleri sayar. 100 vuruş ÷ döngü başına 4 vuruş = dakikada 25 döngü. setcpm(100) dört kat fazla hızlı olurdu."
      }
    ]
  }
});
