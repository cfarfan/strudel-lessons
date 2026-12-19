// Türkçe: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "waveforms-set-the-color": {
    "title": "Dalganın şekli sesin rengidir",
    "summary": "Mara'nın bası hiçbir sample olmadan çalıyor. Bir synth dalgayı canlı çizer ve dört dalga şekli arasında seçim yapmak bası yumuşaktan parlağa taşır.",
    "nodes": {
      "pat": {
        "label": "Bas satırı",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "pattern"
      },
      "osc": {
        "label": "Osilatör",
        "sub": "üçgen dalga",
        "tag": "synth"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "yumuşak bir bas",
        "tag": "ses"
      },
      "sine": {
        "label": "sine",
        "sub": "saf"
      },
      "tri": {
        "label": "triangle",
        "sub": "yumuşak · varsayılan"
      },
      "sq": {
        "label": "square",
        "sub": "oyuk"
      },
      "saw": {
        "label": "sawtooth",
        "sub": "en parlak"
      }
    },
    "edges": {},
    "groups": {
      "shapes": "dalga şekilleri"
    },
    "steps": [
      {
        "title": "Sesi olmayan bir nota yine de çalar",
        "text": [
          "Mara'nın bas satırı <code>note(\"c2 c3 eb2 g2\")</code>. Hiçbir ses adı vermedi, yine de yumuşak bir tonla çalıyor.",
          "Bir notanın sesi yoksa Strudel bir <b>synth</b> kullanır: bir kayıttan okunmak yerine canlı hesaplanan bir ses."
        ],
        "metrics": [
          {
            "label": "Adı verilen ses",
            "value": "yok"
          },
          {
            "label": "Notalar",
            "value": "4 × 0,5 sn"
          }
        ],
        "flows": [
          "c2",
          "yumuşak ton"
        ]
      },
      {
        "title": "Osilatör küçük bir dalgayı tekrarlar",
        "text": [
          "Synth'in kalbi bir <b>osilatördür</b>. Küçük bir dalgayı tekrar tekrar çizer, ne sıklıkta çizeceğini nota söyler: c2 için saniyede yaklaşık 65 kez (65 Hz).",
          "Ses dosyası yok, yani indirilecek bir şey de beklenecek bir şey de yok."
        ],
        "subs": {
          "osc": "saniyede 65 dalga"
        },
        "metrics": [
          {
            "label": "c2",
            "value": "65 Hz"
          },
          {
            "label": "İndirilecek dosya",
            "value": "0"
          }
        ],
        "flows": [
          "dalga"
        ]
      },
      {
        "title": "Yuvarlak şekiller yumuşak duyulur",
        "text": [
          "O dalganın şekli sesin rengidir. <b>sine</b> (sinüs) kusursuz yuvarlaktır: ıslık gibi tek bir saf ton.",
          "triangle (üçgen) dalganın köşeleri vardır, bunlar biraz keskinlik katar. Yine de yumuşaktır ve varsayılandır: Mara'nın başından beri duyduğu dalga."
        ],
        "subs": {
          "osc": "üçgen dalga"
        },
        "metrics": [
          {
            "label": "sine",
            "value": "saf"
          },
          {
            "label": "triangle",
            "value": "yumuşak"
          }
        ],
        "flows": [
          "varsayılan"
        ]
      },
      {
        "title": "Keskin şekiller parlak duyulur",
        "text": [
          "Bir dalgadaki keskin sıçramalar <b>üst tonlar</b> ekler: notanın üstüne binen daha kısık, daha tiz tonlar. Ne kadar çok üst ton, o kadar parlak ses.",
          "square (kare) oyuk duyulur, eski bir video oyunu gibi. sawtooth (testere dişi) en çok üst tona sahiptir: dördünün en parlağı ve en vızıltılısıdır."
        ],
        "takeaway": "Yumuşaktan parlağa: sine, triangle, square, sawtooth.",
        "metrics": [
          {
            "label": "square",
            "value": "oyuk"
          },
          {
            "label": "sawtooth",
            "value": "en parlak"
          }
        ],
        "flows": [
          "oyuk",
          "en parlak"
        ]
      },
      {
        "title": "Dördünü de dinle, döngü başına bir tane",
        "text": [
          "Şekil <code>.s()</code> ile seçilir, sample'ların adını veren aynı fonksiyonla. Mara onları sırayla çaldırıyor: <code>.s(\"&lt;sine triangle square sawtooth&gt;\")</code>.",
          "Açılı parantezler döngü başına bir şekil verir, yani 4 döngüde (8 sn) aynı bas satırını dört <b>dalga biçiminin</b> hepsiyle duymuş olur."
        ],
        "subs": {
          "osc": "her 2 sn'de yeni şekil",
          "out": "8 sn'de 4 renk"
        },
        "metrics": [
          {
            "label": "Şekil",
            "value": "4"
          },
          {
            "label": "Her biri",
            "value": "2 sn"
          },
          {
            "label": "Hepsini duymak",
            "value": "8 sn"
          }
        ],
        "flows": [
          "döngü 1",
          "döngü 2",
          "döngü 3",
          "döngü 4"
        ]
      },
      {
        "title": "Mara sawtooth'u seçiyor",
        "text": [
          "Bas davulların arasından sıyrılmalı, o yüzden Mara en parlağını tutuyor: <code>.s(\"sawtooth\")</code>.",
          "Şimdi neredeyse fazla vızıltılı. Sorun değil: parlak bir dalga, sonraki adımın efektlerine yontacak bir şey verir. <b>Sawtooth bas</b> setin geri kalanında yerinde kalıyor."
        ],
        "takeaway": "Synth'e dosya gerekmez. Ne kadar parlak duyulacağını dalga şekli belirler.",
        "subs": {
          "osc": "testere dişi dalga",
          "out": "parlak bir bas"
        },
        "metrics": [
          {
            "label": "Bas sesi",
            "value": "sawtooth"
          },
          {
            "label": "İndirilecek dosya",
            "value": "0"
          }
        ],
        "flows": [
          "sawtooth",
          "c2",
          "parlak ton"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir arkadaşının lead satırı note(\"c4 e4 g4\").s(\"sine\") fazla düz duyuluyor. En vızıltılı, en parlak halini istiyor. Neyi değiştirmeli?",
        "options": [
          ".s(\"sawtooth\")",
          ".s(\"triangle\")",
          ".s(\"sine\") kısmını tamamen silmeli",
          "Notaları bir oktav yukarıdan yazmalı"
        ],
        "why": "Parlaklık üst tonlardan gelir ve en çok üst ton sawtooth'tadır. .s() kısmını silmek varsayılan triangle'ı verir, o da yumuşaktır."
      },
      {
        "q": "Mara note(\"g2 g3\") yazıyor, başka hiçbir şey yazmıyor. Ne duyar?",
        "options": [
          "Üçgen dalgalı bir synth'in çaldığı iki nota",
          "Hiçbir şey, çünkü ses adı verilmedi",
          "Bir piyano sample'ının çaldığı iki nota",
          "Son kullandığı ses olan sawtooth'un çaldığı iki nota"
        ],
        "why": "Sesi olmayan bir nota varsayılan synth'e, üçgen dalgaya (triangle) düşer. Her pattern sıfırdan başlar: önceki bir .s() çağrısını hatırlamaz."
      }
    ]
  },
  "adsr-shapes-each-note": {
    "title": "Dört sayı her notanın gürlüğünü biçimlendirir",
    "summary": "Mara'nın sawtooth bası bir lamba gibi açılıp kapanıyor. Dört sayılık bir zarf, attack, decay, sustain ve release, aynı dalgayı bir pluck'a ya da bir pad'e çevirir.",
    "nodes": {
      "osc": {
        "label": "Sawtooth",
        "sub": "0,5 sn'lik bas notaları",
        "tag": "synth"
      },
      "env": {
        "label": "Zarf",
        "sub": "zaman içinde gürlük",
        "tag": "zarf"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "açık, sonra kapalı",
        "tag": "ses"
      },
      "a": {
        "label": "attack",
        "sub": "yükseliş"
      },
      "d": {
        "label": "decay",
        "sub": "düşüş"
      },
      "s": {
        "label": "sustain",
        "sub": "tutma"
      },
      "r": {
        "label": "release",
        "sub": "sönme"
      }
    },
    "edges": {},
    "groups": {
      "life": "nota sürerken: 0,5 sn"
    },
    "steps": [
      {
        "title": "Her nota düz bir blok",
        "text": [
          "Mara'nın sawtooth bası 0,5 sn'lik dört nota çalıyor. Her biri tam gürlükte açılıyor ve 0,5 sn sonra kapanıyor. Bir zil gibi, kaskatı duyuluyor.",
          "Her notanın kendine ait bir <b>şekli</b> olsun istiyor: bir başı, bir ortası ve bir sonu."
        ],
        "metrics": [
          {
            "label": "Her nota",
            "value": "0,5 sn"
          },
          {
            "label": "Şekil",
            "value": "düz"
          }
        ],
        "flows": [
          "açık / kapalı"
        ]
      },
      {
        "title": "Zarf, gürlüğü zaman içinde çizer",
        "text": [
          "<b>Zarf</b>, her bir nota boyunca gürlüğü açıp kısar. Dört aşaması vardır, hep bu sırayla: attack, decay, sustain, release.",
          "Adını baş harflerinden alır: ADSR. Her aşama tek bir sayıdır."
        ],
        "subs": {
          "out": "biçimli notalar"
        },
        "metrics": [
          {
            "label": "Aşama",
            "value": "4"
          },
          {
            "label": "Ad",
            "value": "ADSR"
          }
        ],
        "flows": [
          "düz nota",
          "biçimli nota"
        ]
      },
      {
        "title": "Attack yükselir, decay düşer",
        "text": [
          "<code>.attack(.1)</code>: notanın sessizlikten tam gürlüğe çıkması 0,1 sn sürer. Daha uzun bir <b>attack</b> daha yumuşak bir başlangıç yapar.",
          "<code>.decay(.1)</code>: o tepeden bir dinlenme düzeyine düşmesi 0,1 sn sürer. İki sayı da saniye cinsinden süredir."
        ],
        "subs": {
          "a": "0,1 sn · tama",
          "d": "0,1 sn · düzeye"
        },
        "metrics": [
          {
            "label": "attack",
            "value": "0,1 sn"
          },
          {
            "label": "decay",
            "value": "0,1 sn"
          },
          {
            "label": "Şimdiye kadar",
            "value": "0,5 sn'nin 0,2'si"
          }
        ]
      },
      {
        "title": "Sustain bir düzeydir, süre değil",
        "text": [
          "<code>.sustain(.5)</code> ötekilere benzemez: <b>dinlenme düzeyidir</b>, 0'dan (sessiz) 1'e (tam). Burada: yarım gürlük.",
          "Nota bitene kadar o düzeyde kalır. Attack ve decay 0,5 sn'nin 0,2 sn'sini kullandı, yani kalan 0,3 sn boyunca o düzeyde durur."
        ],
        "takeaway": "Üç süre ve bir düzey: yalnızca sustain saniye cinsinden değildir.",
        "subs": {
          "s": "düzey 0,5 · 0,3 sn tutulur"
        },
        "metrics": [
          {
            "label": "sustain",
            "value": "düzey 0,5"
          },
          {
            "label": "Tutulur",
            "value": "0,5 − 0,2 = 0,3 sn"
          }
        ]
      },
      {
        "title": "Release nota bittikten sonra söner",
        "text": [
          "<code>.release(.2)</code>: 0,5 sn dolduğunda sesin sessizliğe sönmesi 0,2 sn daha sürer. O kuyruk <b>release</b>'tir.",
          "Yani her nota 0,5 + 0,2 = 0,7 sn duyulur ve kuyruğu bir sonrakinin başıyla üst üste biner."
        ],
        "subs": {
          "r": "0,2 sn · sönüş"
        },
        "metrics": [
          {
            "label": "release",
            "value": "0,2 sn"
          },
          {
            "label": "Duyulma süresi",
            "value": "0,5 + 0,2 = 0,7 sn"
          }
        ],
        "flows": [
          "kuyruk"
        ]
      },
      {
        "title": "Bir pluck: attack yok, sustain yok",
        "text": [
          "Dört sayı aynı sırayla tek bir çağrıya sığar: <code>.adsr(\".1:.1:.5:.2\")</code>.",
          "Mara <code>.adsr(\"0:.1:0:.1\")</code> deniyor. Attack 0 tam gürlükte başlar, sustain 0 ise decay'in sessizliğe kadar düşmesine izin verir. Her nota 0,1 sn'lik bir <b>pluck</b>'tır, çekilen bir tel gibi."
        ],
        "subs": {
          "a": "0 sn · anında",
          "d": "0,1 sn · 0'a",
          "s": "düzey 0 · sessiz",
          "r": "sönecek bir şey kalmadı",
          "out": "kısa pluck'lar"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": "0 : .1 : 0 : .1"
          },
          {
            "label": "Ses sürer",
            "value": "0,1 sn"
          }
        ],
        "flows": [
          "pluck"
        ]
      },
      {
        "title": "Bir pad: yavaş attack, uzun release",
        "text": [
          "Şimdi tersi: <code>.adsr(\".3:.1:.8:1\")</code>. Her nota 0,3 sn boyunca kabarır ve bittikten sonra tam bir saniye söner, böylece kuyruklar birbirine karışır. O yumuşak ses örtüsü bir <b>pad</b>'dir.",
          "Aynı sawtooth, aynı notalar. Yalnızca zarf değişti."
        ],
        "takeaway": "Attack, decay, release süredir. Sustain bir düzeydir. Birlikte her notayı biçimlendirirler.",
        "subs": {
          "a": "0,3 sn · kabarma",
          "d": "0,1 sn",
          "s": "düzey 0,8 · 0,1 sn tutulur",
          "r": "1 sn · uzun sönüş",
          "out": "yumuşak bir örtü"
        },
        "metrics": [
          {
            "label": "adsr",
            "value": ".3 : .1 : .8 : 1"
          },
          {
            "label": "Duyulma süresi",
            "value": "0,5 + 1 = 1,5 sn"
          }
        ],
        "flows": [
          "pad"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir akor 4 sn sürüyor ve .adsr(\"1:.2:.6:2\") taşıyor. Akor başladıktan ne kadar sonra ses tamamen kaybolur?",
        "options": [
          "6 sn",
          "4 sn",
          "3,8 sn",
          "7,2 sn"
        ],
        "why": "Attack, decay ve sustain nota sürerken (4 sn) olur. Release, nota bittikten sonra eklenir: 4 + 2 = 6 sn."
      },
      {
        "q": "Mara her bas notasının anında vurmasını ve 0,5 sn'lik dilimi bitmeden çok önce, hızla sönmesini istiyor. Bunu hangi zarf yapar?",
        "options": [
          ".adsr(\"0:.1:0:.1\")",
          ".adsr(\".4:.1:1:.1\")",
          ".adsr(\"0:.1:1:1\")"
        ],
        "why": "Attack 0 anında vuruşu verir. Sustain 0, decay'in bir düzeyde durmak yerine sessizliğe düşmesi demektir, yani nota 0,1 sn sonra biter."
      }
    ]
  }
});
