// Türkçe: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "fast-and-slow-take-patterns": {
    "title": "fast ve slow bütün pattern'in hızını değiştirir",
    "summary": "Mara davul loop'unu tek bir çağrıyla hızlandırıp yavaşlatıyor, sonra çağrının içindeki sayının kendisinin de bir pattern olabileceğini keşfediyor.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Fonksiyon",
        "sub": ".fast(2)",
        "tag": "fonksiyon"
      },
      "a0": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "a1": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "a2": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "a3": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "f0": {
        "label": "bd"
      },
      "f1": {
        "label": "hh"
      },
      "f2": {
        "label": "sd"
      },
      "f3": {
        "label": "hh"
      },
      "f4": {
        "label": "bd"
      },
      "f5": {
        "label": "hh"
      },
      "f6": {
        "label": "sd"
      },
      "f7": {
        "label": "hh"
      },
      "s0": {
        "label": "bd",
        "sub": "1 sn"
      },
      "s1": {
        "label": "hh",
        "sub": "1 sn"
      },
      "p0": {
        "label": "bd"
      },
      "p1": {
        "label": "hh"
      },
      "p2": {
        "label": "sd"
      },
      "p3": {
        "label": "hh"
      },
      "p4": {
        "label": "bd"
      },
      "p5": {
        "label": "hh"
      },
      "p6": {
        "label": "sd"
      },
      "p7": {
        "label": "hh"
      },
      "rule": {
        "label": "Neredeyse her argüman bir pattern olabilir",
        "sub": ".fast(\"<1 2>\") · .slow(\"<1 2>\") · .lpf(\"<400 2000>\")"
      }
    },
    "edges": {
      "p-f": "bütün pattern"
    },
    "groups": {
      "g1": "bir döngü = 2 sn",
      "g2": "aynı 2 sn, .fast(2) ile",
      "g3": "aynı 2 sn, .slow(2) ile",
      "g4": "sonraki döngü = 2 sn"
    },
    "steps": [
      {
        "title": "Normal hızda loop",
        "text": [
          "Mara'nın temel davul loop'unda 2 saniyelik bir döngüde 4 vuruş var, yani her vuruşa 0,5 sn düşer.",
          "Setindeki build-up için aynı loop'u yeniden yazmadan başka bir hızda istiyor. Bunu bir <b>pattern fonksiyonu</b> yapar: bütün bir pattern alır ve değişmiş bir pattern geri verir."
        ],
        "metrics": [
          {
            "label": "2 sn'de vuruş",
            "value": "4"
          },
          {
            "label": "Bir vuruş",
            "value": "0,5 sn"
          }
        ]
      },
      {
        "title": ".fast(2): döngü iki kez sığar",
        "text": [
          "Satırın sonuna <code>.fast(2)</code> ekliyor. <b>fast</b> bütün pattern'i sıkıştırır, böylece bir döngüde 2 kez çalar.",
          "Aynı 2 saniyede artık her biri 0,25 sn'lik 8 vuruş var: bd hh sd hh, bd hh sd hh."
        ],
        "metrics": [
          {
            "label": "2 sn'de vuruş",
            "value": "8"
          },
          {
            "label": "Bir vuruş",
            "value": "0,25 sn"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": ".slow(2): döngü iki kat uzun sürer",
        "text": [
          "<b>slow</b> tersini yapar. <code>.slow(2)</code> ile 4 vuruş 2 döngüye, yani 4 saniyeye yayılır.",
          "Her vuruş artık 1 sn sürer. İlk 2 saniyede yalnızca bd ve hh duyarsın. sd ve son hh sonraki 2 saniyede gelir."
        ],
        "subs": {
          "fn": ".slow(2)"
        },
        "metrics": [
          {
            "label": "2 sn'de vuruş",
            "value": "2"
          },
          {
            "label": "Bir vuruş",
            "value": "1 sn"
          }
        ],
        "flows": [
          "bd hh sd hh",
          null
        ]
      },
      {
        "title": "Sayı bir pattern olabilir",
        "text": [
          "Şimdi <code>.fast(\"&lt;1 2&gt;\")</code> yazıyor. Açılı parantezler döngü başına bir değer verir, yani hızın kendisi <b>pattern'li bir argümandır</b>.",
          "İlk döngü: hız 1, 4 vuruş. Sonraki döngü: hız 2, 8 vuruş. Sonra baştan başlar. Her 4 saniyede 12 vuruş duyar."
        ],
        "subs": {
          "fn": ".fast(\"<1 2>\")"
        },
        "metrics": [
          {
            "label": "Döngü 1",
            "value": "4 vuruş"
          },
          {
            "label": "Döngü 2",
            "value": "8 vuruş"
          },
          {
            "label": "4 sn'de",
            "value": "12 vuruş"
          }
        ],
        "flows": [
          null,
          "<1 2>",
          null
        ]
      },
      {
        "title": "Bu neredeyse her yerde çalışır",
        "text": [
          "Bu, genel bir <b>Strudel kuralıdır</b>: bir fonksiyon nerede bir sayı alıyorsa, neredeyse her zaman bir sayı pattern'i de alır.",
          "Yani <code>.slow(\"&lt;1 2&gt;\")</code> çalışır, filtre derslerindeki <code>.lpf(\"&lt;400 2000&gt;\")</code> de öyle. Tek bir kod satırı döngüden döngüye kendi kendine değişebilir."
        ],
        "takeaway": "fast ve slow bütün pattern'i değiştirir. Argümanları, neredeyse her argüman gibi, bir pattern olabilir."
      }
    ],
    "quiz": [
      {
        "q": "Mara s(\"bd sd\").fast(\"<1 3>\") çalıyor. İkinci döngüde kaç vuruş duyar?",
        "options": [
          "6",
          "2",
          "3",
          "8"
        ],
        "why": "\"<1 3>\" döngü başına bir değer verir. İkinci döngüde hız 3'tür, yani 2 vuruş 3 kez çalar: 2 sn'de 6 vuruş."
      },
      {
        "q": "s(\"bd hh sd hh\").slow(4) çalıyor. Her vuruş ne kadar sürer?",
        "options": [
          "2 sn",
          "0,5 sn",
          "1 sn",
          "0,125 sn"
        ],
        "why": "slow(4) döngüyü 2 sn'den 8 sn'ye uzatır. 4 vuruş o 8 sn'yi eşit paylaşır: her biri 2 sn."
      }
    ]
  },
  "rev-and-jux": {
    "title": "jux değişmiş bir kopyayı öbür kulakta çalar",
    "summary": "Mara dört notalı bir satırı rev ile ters çeviriyor, sonra jux ile aslını sol hoparlörde, ters çevrilmiş kopyayı sağda tutuyor.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Fonksiyon",
        "sub": ".rev()",
        "tag": "fonksiyon"
      },
      "a0": {
        "label": "c3",
        "sub": "0 sn"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 sn"
      },
      "a2": {
        "label": "g3",
        "sub": "1 sn"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 sn"
      },
      "b0": {
        "label": "bb3",
        "sub": "0 sn"
      },
      "b1": {
        "label": "g3",
        "sub": "0,5 sn"
      },
      "b2": {
        "label": "eb3",
        "sub": "1 sn"
      },
      "b3": {
        "label": "c3",
        "sub": "1,5 sn"
      },
      "spkL": {
        "label": "Sol hoparlör",
        "sub": "yazıldığı gibi",
        "tag": "ses"
      },
      "spkR": {
        "label": "Sağ hoparlör",
        "sub": "ters kopya",
        "tag": "ses"
      },
      "rule": {
        "label": ".jux(f)",
        "sub": "sol: pattern · sağ: bir kopyaya uygulanmış f"
      }
    },
    "edges": {
      "p-f": "her döngü"
    },
    "groups": {
      "g1": "yazıldığı gibi: bir döngü = 2 sn",
      "g2": "ters: aynı 2 sn"
    },
    "steps": [
      {
        "title": "Tek satır, iki kulakta da aynı",
        "text": [
          "Mara bir Do minör 7 akorunun dört notasını art arda çalıyor: c3, eb3, g3, bb3. Her 0,5 sn'de biri başlıyor.",
          "İki hoparlör de tam olarak aynı sesi alır, bu yüzden satır ortada durur. Buna <b>mono</b> denir ve 20 dakika boyunca yavan duyulur."
        ],
        "metrics": [
          {
            "label": "Döngü başına nota",
            "value": "4"
          },
          {
            "label": "Aralık",
            "value": "0,5 sn"
          }
        ]
      },
      {
        "title": ".rev() her döngüyü tersten çalar",
        "text": [
          "İlk araç: <b>rev</b>, reverse (ters çevir) kelimesinin kısaltması. <code>.rev()</code> ile her döngü sonundan başına doğru çalınır.",
          "c3 eb3 g3 bb3, bb3 g3 eb3 c3 olur. Yine 4 nota, 0,5 sn arayla, aynı 2 saniyede. Yalnızca döngünün içindeki sıra ters döner."
        ],
        "metrics": [
          {
            "label": "Yazıldığı gibi",
            "value": "c3 eb3 g3 bb3"
          },
          {
            "label": "Ters",
            "value": "bb3 g3 eb3 c3"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": ".jux(rev): aslı solda, tersi sağda",
        "text": [
          "Yalnızca <code>.rev()</code> ile asıl satır kaybolur. Mara ikisini de istiyor, o yüzden onun yerine <code>.jux(rev)</code> yazıyor.",
          "<b>jux</b> pattern'in bir kopyasını çıkarır, fonksiyonu kopyaya uygular ve ikisini farklı hoparlörlere gönderir: aslını sola, değişmiş kopyayı sağa."
        ],
        "subs": {
          "fn": ".jux(rev)"
        },
        "labels": {
          "p-f": "bir kopya"
        },
        "flows": [
          "bir kopya",
          null,
          null,
          null
        ]
      },
      {
        "title": "Her kulak farklı bir nota duyar",
        "text": [
          "Tek bir ana bak. 0 sn'de sol hoparlör c3 çalarken sağ bb3 çalar. 0,5 sn'de eb3'e karşı g3 vardır.",
          "İki kulak aynı anda hiç aynı şeyi almaz ve beyin bu farkı mekân olarak duyar. Bu <b>stereo genişliğidir</b>, tek bir ek çağrıyla."
        ],
        "takeaway": "Aynı notalar, her kulakta farklı sıra: satır geniş duyulur.",
        "metrics": [
          {
            "label": "0 sn'de",
            "value": "c3 | bb3"
          },
          {
            "label": "0,5 sn'de",
            "value": "eb3 | g3"
          },
          {
            "label": "1 sn'de",
            "value": "g3 | eb3"
          }
        ]
      },
      {
        "title": "jux bir fonksiyon alır, sonuç değil",
        "text": [
          "Dikkat et, <code>rev</code>'i parantezsiz yazdı. jux'a fonksiyonun kendisini veriyor, nerede kullanılacağına da jux karar veriyor: yalnızca sağdaki kopyada.",
          "Başka bir fonksiyona böyle verilen fonksiyona <b>callback</b> denir. Sonraki ders aynı numarayı senin kendi küçük fonksiyonlarınla kullanıyor."
        ],
        "takeaway": "rev her döngüyü ters çevirir. jux(rev) aslını solda tutar, ters çevrilmiş kopyayı sağa koyar."
      }
    ],
    "quiz": [
      {
        "q": "Mara s(\"bd hh sd cp\").jux(rev) çalıyor. Sağ hoparlörde her döngüyü hangi ses başlatır?",
        "options": [
          "cp",
          "bd",
          "sd",
          "Hiçbiri: sağ hoparlör sessizdir"
        ],
        "why": "jux değişmiş kopyayı sağa gönderir. rev döngüyü tersten çalar, yani sağ taraf cp sd hh bd diye giderken sol bd hh sd cp diye gider."
      },
      {
        "q": "Aynı satırda .jux(rev) yerine .rev() yazıyor. Ne değişir?",
        "options": [
          "İki hoparlör de artık ters satırı çalar, aslı kaybolur",
          "Hiçbir şey: ikisi aynıdır",
          "Sol hoparlör susar",
          "Satır iki kat hızlı çalar"
        ],
        "why": ".rev() pattern'i ters çevrilmiş haliyle değiştirir. Aslını tutan ve ikisini hoparlörlere ayıran kısım jux'tır."
      }
    ]
  },
  "off-adds-a-shifted-copy": {
    "title": "off geç gelen, değişmiş bir kopya ekler",
    "summary": "Mara dört notalı bir satıra, off'a tek bir çağrıyla, 0,25 sn sonra ve 7 yarım ses yukarıdan gelen bir yankı veriyor.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 eb3 g3 bb3\""
      },
      "fn": {
        "label": "Fonksiyon",
        "sub": ".off(1/8, …)",
        "tag": "fonksiyon"
      },
      "a0": {
        "label": "c3",
        "sub": "0 sn"
      },
      "a1": {
        "label": "eb3",
        "sub": "0,5 sn"
      },
      "a2": {
        "label": "g3",
        "sub": "1 sn"
      },
      "a3": {
        "label": "bb3",
        "sub": "1,5 sn"
      },
      "c0": {
        "label": "c3",
        "sub": "0,25 sn"
      },
      "c1": {
        "label": "eb3",
        "sub": "0,75 sn"
      },
      "c2": {
        "label": "g3",
        "sub": "1,25 sn"
      },
      "c3": {
        "label": "bb3",
        "sub": "1,75 sn"
      },
      "d0": {
        "label": "g3",
        "sub": "0,25 sn"
      },
      "d1": {
        "label": "bb3",
        "sub": "0,75 sn"
      },
      "d2": {
        "label": "d4",
        "sub": "1,25 sn"
      },
      "d3": {
        "label": "f4",
        "sub": "1,75 sn"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "satır + kopya",
        "tag": "ses"
      },
      "rule": {
        "label": ".off(ne kadar geç, kopyaya ne yapılacak)",
        "sub": ".off(1/4, x => x.add(12)): 0,5 sn sonra, bir oktav yukarı"
      }
    },
    "edges": {
      "p-f": "bir kopya"
    },
    "groups": {
      "g1": "satır: bir döngü = 2 sn",
      "g2": "kopya: 0,25 sn sonra"
    },
    "steps": [
      {
        "title": "Cevap bekleyen bir satır",
        "text": [
          "Mara'nın satırı dört nota: c3 eb3 g3 bb3, her 0,5 sn'de bir. Doğru ama biraz çıplak.",
          "Bir <b>yankı</b> istiyor: her notaya bir an sonra ikinci bir nota cevap versin. İkinci bir pattern'i elle yazmak işe yarardı, ama daha kısa bir yol var."
        ],
        "metrics": [
          {
            "label": "Döngü başına nota",
            "value": "4"
          },
          {
            "label": "Aralık",
            "value": "0,5 sn"
          }
        ]
      },
      {
        "title": "off: ileri kaydırılmış bir kopya",
        "text": [
          "<b>off</b> pattern'i kopyalar, kopyayı zamanda ileri kaydırır ve aslının üstüne çalar.",
          "İlk argümanı, döngü cinsinden ne kadar geç olacağını söyler. 2 sn'lik bir döngünün 1/8'i 0,25 sn'dir; yani c3'ün kopyası 0,25 sn'de, eb3'ün kopyası 0,75 sn'de başlar ve böyle devam eder."
        ],
        "metrics": [
          {
            "label": "Kayma",
            "value": "1/8 döngü"
          },
          {
            "label": "Saniye olarak",
            "value": "0,25 sn"
          }
        ],
        "flows": [
          "c3 eb3 g3 bb3",
          null
        ]
      },
      {
        "title": "x => … kopyaya ne yapılacağını söyler",
        "text": [
          "İkinci argüman küçük bir fonksiyondur. <code>x =&gt; x.add(7)</code> şöyle okunur: kopyaya x de ve x'i 7 eklenmiş olarak geri ver. Bu kısa biçime <b>ok fonksiyonu</b> denir.",
          "Bir notaya 7 eklemek onu 7 yarım ses yukarı taşır. Kopya g3 bb3 d4 f4 olur."
        ],
        "subs": {
          "fn": ".off(1/8, x => x.add(7))"
        },
        "metrics": [
          {
            "label": "c3 + 7",
            "value": "g3"
          },
          {
            "label": "eb3 + 7",
            "value": "bb3"
          },
          {
            "label": "g3 + 7",
            "value": "d4"
          },
          {
            "label": "bb3 + 7",
            "value": "f4"
          }
        ],
        "flows": [
          "+7"
        ]
      },
      {
        "title": "Satır ve kopya birlikte çalar",
        "text": [
          "Hoparlörler iki katmanı da alır. Kopya tam olarak satırın notalarının arasına düşer, böylece her 0,25 sn'de yeni bir nota başlar: c3, g3, eb3, bb3, g3, d4, bb3, f4.",
          "Birbirinin boşluklarına böyle oturan iki satır <b>iç içe geçer</b>. Mara dört nota yazdı ve sekiz nota duyuyor."
        ],
        "takeaway": "off = pattern, artı geç gelen ve değişmiş bir kopya.",
        "metrics": [
          {
            "label": "Yazılan nota",
            "value": "4"
          },
          {
            "label": "Döngü başına duyulan nota",
            "value": "8"
          }
        ],
        "flows": [
          "satır",
          "kopya"
        ]
      },
      {
        "title": "İki düğme: ne kadar geç ve hangi değişiklik",
        "text": [
          "İki argümanı da değiştirebilirsin. <code>.off(1/4, x =&gt; x.add(12))</code> 0,5 sn sonra ve bir oktav yukarıdan cevap verir.",
          "Fonksiyon, bir pattern'in yapabildiği her şeyi yapabilir. Bu da off'u genel bir <b>katmanlama aracı</b> yapar: tek satır kod, iki ses."
        ],
        "takeaway": "off(zaman, x =&gt; …): zaman, döngü cinsinden gecikmedir; fonksiyon ise kopyadaki değişikliktir."
      }
    ],
    "quiz": [
      {
        "q": "Mara note(\"c3 g3\".off(1/4, x => x.add(12))) çalıyor. İlk notanın kopyası ne zaman başlar ve hangi notadır?",
        "options": [
          "0,5 sn'de, c4",
          "0,25 sn'de, c4",
          "0,5 sn'de, g3",
          "0 sn'de, c4"
        ],
        "why": "İlk argüman döngü cinsinden gecikmedir: 2 sn'nin 1/4'ü 0,5 sn'dir. Fonksiyon 12 yarım ses, yani bir oktav ekler: c3, c4 olur."
      },
      {
        "q": ".off(1/8, x => x.add(7)) içinde x nedir?",
        "options": [
          "off'un kaydırmak üzere olduğu pattern kopyası",
          "7 sayısı",
          "Gecikme, yani döngünün 1/8'i",
          "Hoparlörler"
        ],
        "why": "off, pattern'in bir kopyasını senin fonksiyonuna verir. x yalnızca o kopyaya verdiğin addır; fonksiyonun geri verdiği şey, geç çalınan şeydir."
      }
    ]
  }
});
