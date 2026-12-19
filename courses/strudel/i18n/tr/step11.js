// Türkçe: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "chance-that-repeats": {
    "title": "Rastgele, ama her seferinde aynı",
    "summary": "Mara hi-hat'lerinin bazılarını şansa düşürtüp değiştirtiyor ve \"rastgele\" sonucun seti her başlattığında neden birebir aynı olduğunu öğreniyor.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*8\")"
      },
      "dice": {
        "label": "Şans",
        "sub": "düşür: vuruş başına %50",
        "tag": "fonksiyon"
      },
      "cyc": {
        "label": "Saat",
        "sub": "şimdi: döngü 3"
      },
      "h0": {
        "label": "hh"
      },
      "h1": {
        "label": "hh"
      },
      "h2": {
        "label": "hh"
      },
      "h3": {
        "label": "hh"
      },
      "h4": {
        "label": "hh"
      },
      "h5": {
        "label": "hh"
      },
      "h6": {
        "label": "hh"
      },
      "h7": {
        "label": "hh"
      },
      "r0": {
        "label": "hh",
        "sub": "çalar"
      },
      "r1": {
        "label": "hh",
        "sub": "çalar"
      },
      "r2": {
        "label": "hh",
        "sub": "çalar"
      },
      "r3": {
        "label": "hh",
        "sub": "düştü"
      },
      "r4": {
        "label": "hh",
        "sub": "çalar"
      },
      "r5": {
        "label": "hh",
        "sub": "çalar"
      },
      "r6": {
        "label": "hh",
        "sub": "çalar"
      },
      "r7": {
        "label": "hh",
        "sub": "düştü"
      }
    },
    "edges": {
      "p-d": "8 vuruş",
      "d-h": "tut ya da düşür",
      "c-d": "zaman"
    },
    "groups": {
      "g1": "döngü 3 = 2 sn",
      "g2": "yine döngü 3, durdurup baştan başlattıktan sonra"
    },
    "steps": [
      {
        "title": "Sekiz hat, hepsi aynı",
        "text": [
          "Mara'nın hi-hat satırı <code>s(\"hh*8\")</code>: döngü başına 8 vuruş, her 0,25 sn'de bir, her döngüde, 20 dakika boyunca. Makine gibi duyuluyor.",
          "Bir davulcu bazı vuruşları atlardı. Mara her döngüyü elle yazmadan <b>çeşitleme</b> istiyor. Setinin tek bir döngüsüne bak: döngü 3."
        ],
        "metrics": [
          {
            "label": "Döngü başına hat",
            "value": "8"
          },
          {
            "label": "Aralık",
            "value": "0,25 sn"
          }
        ]
      },
      {
        "title": "Soru işareti her vuruş için yazı tura atar",
        "text": [
          "Tek bir karakter ekliyor: <code>s(\"hh*8?\")</code>. <b>?</b> her vuruşa %50 düşme şansı verir.",
          "Burada çizilen döngüde 8 hat'in 4'ü gitti. Başka bir döngü başka hat'leri kaybeder, bazen 3, bazen 5. Ortalamada yarısı."
        ],
        "subs": {
          "pat": "s(\"hh*8?\")",
          "h0": "çalar",
          "h1": "düştü",
          "h2": "çalar",
          "h3": "düştü",
          "h4": "düştü",
          "h5": "çalar",
          "h6": "çalar",
          "h7": "düştü"
        },
        "metrics": [
          {
            "label": "Düşme şansı",
            "value": "%50"
          },
          {
            "label": "Bu döngüde duyulan",
            "value": "8'de 4"
          }
        ],
        "flows": [
          null,
          "4 kaldı"
        ]
      },
      {
        "title": ".degradeBy(0.2): ne kadar olacağını seç",
        "text": [
          "Yarısı çok fazla. <b>degradeBy</b> fonksiyonu aynı işi senin seçtiğin bir miktarla yapar: <code>.degradeBy(0.2)</code> vuruşların %20'sini düşürür.",
          "Döngü başına 8 hat ile bu, çoğu döngüde 1 ya da 2 düşen vuruş demektir. Metnin içinde aynı şeyi <code>\"hh*8?0.2\"</code> olarak yazabilirsin."
        ],
        "subs": {
          "pat": "s(\"hh*8\").degradeBy(0.2)",
          "dice": "düşür: vuruş başına %20",
          "h1": "çalar",
          "h4": "çalar"
        },
        "metrics": [
          {
            "label": "Düşme şansı",
            "value": "%20"
          },
          {
            "label": "Bu döngüde duyulan",
            "value": "8'de 6"
          }
        ],
        "flows": [
          null,
          "6 kaldı"
        ]
      },
      {
        "title": "Zarlar saati okur",
        "text": [
          "İşte sürpriz. Strudel her çalıştırmada yeni zar atmaz. Her \"rastgele\" seçimi zamandan hesaplar: hangi döngü ve onun neresi. Buna <b>tekrarlanabilir rastgelelik</b> denir.",
          "Ctrl+. ile durdur ve yeniden başlat: döngü 3 tam olarak aynı hat'leri düşürür. Mara ne prova ettiyse seyirci onu duyar."
        ],
        "takeaway": "Aynı kod + aynı döngü = aynı \"rastgele\" sonuç.",
        "metrics": [
          {
            "label": "Prova, döngü 3",
            "value": "8'de 6"
          },
          {
            "label": "Bu akşam, döngü 3",
            "value": "aynı 6"
          }
        ],
        "flows": [
          "döngü 3",
          "aynı düşenler"
        ]
      },
      {
        "title": ".sometimes: vuruşları değiştir, hepsini tut",
        "text": [
          "Şans, vuruşları değiştirip yerinde de bırakabilir. <code>.sometimes(x =&gt; x.speed(2))</code> fonksiyonu vuruşların yaklaşık yarısına uygular.",
          "O hat'ler iki kat hızda çalar, bu yüzden daha kısa ve daha tiz duyulur. <b>sometimes</b> de aynı şekilde tekrarlanabilirdir: baştan başlattıktan sonra döngü 3 her geldiğinde aynı hat'ler değişir."
        ],
        "takeaway": "? ve degradeBy vuruşları düşürür, sometimes onları değiştirir. Üçü de aynı döngüde aynı sonucu verir.",
        "subs": {
          "pat": ".sometimes(x => x.speed(2))",
          "dice": "değiştir: vuruş başına %50",
          "h0": "speed 2",
          "h1": "speed 1",
          "h2": "speed 2",
          "h3": "speed 1",
          "h4": "speed 1",
          "h5": "speed 2",
          "h6": "speed 2",
          "h7": "speed 1"
        },
        "labels": {
          "d-h": "değiştir ya da bırak"
        },
        "metrics": [
          {
            "label": "Duyulan hat",
            "value": "8'de 8"
          },
          {
            "label": "Bu döngüde değişen",
            "value": "4"
          }
        ],
        "flows": [
          "döngü 3",
          "4'ünü değiştir"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Provada s(\"cp*8?\"), döngü 10'un başında Mara'nın çok sevdiği bir boşluk bıraktı. Bu akşam seti aynı kodla baştan başlatıyor. Döngü 10'da ne olur?",
        "options": [
          "Aynı boşluk: rastgele seçimler yalnızca zamana bağlıdır",
          "Büyük olasılıkla başka bir şey: her çalıştırma yeni zar atar",
          "Hiç boşluk olmaz: rastgelelik ilk çalıştırmadan sonra kapanır",
          "Dizüstü bilgisayarının ne kadar hızlı olduğuna bağlı"
        ],
        "why": "Strudel \"rastgele\" değerleri zamandaki konumdan hesaplar. Aynı döngü hakkında sorulan aynı kod, her çalıştırmada aynı cevabı verir."
      },
      {
        "q": "s(\"cp*16\").degradeBy(0.25) çalıyor. Ortalamada döngü başına yaklaşık kaç clap duyar?",
        "options": [
          "12",
          "4",
          "16",
          "8"
        ],
        "why": "degradeBy(0.25) olayların %25'ini düşürür. 16'nın çeyreği 4'tür, yani yaklaşık 12 kalır. Tam sayı döngüden döngüye değişir."
      }
    ]
  },
  "every-fourth-cycle": {
    "title": "Dört döngüden birini değiştir",
    "summary": "Mara her 8 saniyede kendi kendine gelen bir davul fill'i ekliyor: lastOf üç döngüye dokunmaz, dördüncüyü değiştirir.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"bd hh sd hh\")"
      },
      "fn": {
        "label": "Fonksiyon",
        "sub": ".lastOf(4, x => x.fast(2))",
        "tag": "fonksiyon"
      },
      "k0": {
        "label": "1. döngü",
        "sub": "4 vuruş"
      },
      "k1": {
        "label": "2. döngü",
        "sub": "4 vuruş"
      },
      "k2": {
        "label": "3. döngü",
        "sub": "4 vuruş"
      },
      "k3": {
        "label": "4. döngü",
        "sub": "4 vuruş"
      },
      "z0": {
        "label": "bd",
        "sub": "0,25 sn"
      },
      "z1": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "z2": {
        "label": "sd",
        "sub": "0,25 sn"
      },
      "z3": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "z4": {
        "label": "bd",
        "sub": "0,25 sn"
      },
      "z5": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "z6": {
        "label": "sd",
        "sub": "0,25 sn"
      },
      "z7": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "rule": {
        "label": "Döngüleri say, birini değiştir",
        "sub": ".lastOf(8, x => x.rev()): her 8. döngü tersten, 16 sn'de bir"
      }
    },
    "edges": {
      "p-f": "her döngü",
      "f-l": "yalnızca 4.",
      "f-f": "yalnızca 1."
    },
    "groups": {
      "g1": "4 döngü = 8 sn",
      "g2": "4. döngünün içi: 2 sn"
    },
    "steps": [
      {
        "title": "Dört döngü, hepsi birbirinin aynı",
        "text": [
          "Mara'nın davul loop'u her döngüde aynı 4 vuruşu çalıyor: 8 saniyede 16 vuruş, hiçbir yerde bir işaret noktası yok.",
          "Davulcular bir ölçü grubunun sonunu bir <b>fill</b> ile işaretler: \"şimdi yeni bir şey başlıyor\" diyen kısa, daha hareketli bir çeşitleme. Mara her seferinde klavyeye dokunmadan bir tane istiyor."
        ],
        "metrics": [
          {
            "label": "4 döngü",
            "value": "8 sn"
          },
          {
            "label": "Vuruş",
            "value": "16"
          }
        ]
      },
      {
        "title": "lastOf(4, …) dördüncüyü seçer",
        "text": [
          "<b>lastOf</b> bir sayı ve bir fonksiyon alır. Döngüleri 4'lü gruplar halinde sayar ve fonksiyonu yalnızca her grubun sonuncusuna uygular.",
          "1'den 3'e kadar olan döngüler dokunulmadan geçer. 4. döngü <code>x =&gt; x.fast(2)</code> içinden geçer; bu, off'tan bildiğin ok fonksiyonu biçimi."
        ],
        "subs": {
          "k3": "8 vuruş"
        },
        "metrics": [
          {
            "label": "Dokunulmayan",
            "value": "3 döngü"
          },
          {
            "label": "Değişen",
            "value": "1 döngü"
          }
        ],
        "flows": [
          null,
          "fast(2)"
        ]
      },
      {
        "title": "Fill: 2 saniyede 8 vuruş",
        "text": [
          "4. döngünün içinde loop <b>çift tempoda</b> çalar: bd hh sd hh iki kez, 0,25 sn'lik 8 vuruş.",
          "Sonra sayma baştan başlar ve üç sakin döngü gelir. Fill her 4 × 2 sn = 8 sn'de geri döner. 4 döngülük bir grupta artık 4 + 4 + 4 + 8 = 20 vuruş var."
        ],
        "takeaway": "lastOf(4, f): üç döngü yazıldığı gibi, dördüncüsü f'den geçer.",
        "metrics": [
          {
            "label": "Fill aralığı",
            "value": "8 sn"
          },
          {
            "label": "8 sn'de vuruş",
            "value": "20"
          }
        ]
      },
      {
        "title": "firstOf(4, …) birinciyi seçer",
        "text": [
          "<b>firstOf</b> bunun ayna görüntüsüdür: aynı sayı, aynı fonksiyon, her 4 döngünün ilkine uygulanır.",
          "Artık hareketli döngü her grubu açar, ardından üç sakin döngü gelir. Bir değişikliğe götürmek için lastOf'u, onu duyurmak için firstOf'u kullan."
        ],
        "subs": {
          "fn": ".firstOf(4, x => x.fast(2))",
          "k0": "8 vuruş",
          "k3": "4 vuruş"
        },
        "metrics": [
          {
            "label": "Değişen",
            "value": "4'ün 1.'si"
          },
          {
            "label": "8 sn'de vuruş",
            "value": "20"
          }
        ],
        "flows": [
          "fast(2)"
        ]
      },
      {
        "title": "Her sayı, her fonksiyon olur",
        "text": [
          "İki argüman da serbesttir. <code>.lastOf(8, x =&gt; x.rev())</code> her 8. döngüyü tersten çalar, 16 saniyede bir.",
          "Dinleyiciler müziği 4 ya da 8 döngülük gruplar halinde hisseder; bunlara <b>cümle</b> denir. Tek bir satırla Mara'nın loop'u, onun elleri başka bir şeyle meşgulken kendi cümlelerini işaretler."
        ],
        "takeaway": "firstOf ve lastOf döngüleri sayar ve her n döngüden birini değiştirir. Kendi kendini çalan bir fill.",
        "subs": {
          "fn": ".lastOf(n, x => …)",
          "k0": "4 vuruş",
          "k3": "değişti"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara varsayılan tempoda (bir döngü = 2 sn) s(\"bd sd\").lastOf(8, x => x.fast(2)) yazıyor. Hızlı döngü ne sıklıkta gelir?",
        "options": [
          "Her 16 sn'de bir",
          "Her 8 sn'de bir",
          "Her 2 sn'de bir",
          "Her 4 sn'de bir"
        ],
        "why": "lastOf(8, …) her 8 döngüden birini değiştirir. 2 sn'lik sekiz döngü 16 sn eder."
      },
      {
        "q": "s(\"bd sd\").firstOf(3, x => x.fast(2)) çalıyor. İlk 3 döngüde kaç vuruş vardır?",
        "options": [
          "8",
          "6",
          "12",
          "10"
        ],
        "why": "Her 3 döngünün yalnızca ilki ikiye katlanır: 4 vuruş, sonra 2, sonra 2. Toplam 8 eder."
      }
    ]
  },
  "struct-and-mask": {
    "title": "Pattern'in üstünde bir şablon: struct ve mask",
    "summary": "Mara akorunun üstüne ikinci, çok basit bir pattern'i şablon gibi koyuyor: struct akora bir ritim verir, mask bütün döngüleri açıp kapatır.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "note(\"[c3,eb3,g3]\")"
      },
      "fn": {
        "label": "Şablon",
        "sub": ".struct(\"x ~ x x\")",
        "tag": "fonksiyon"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "geçebilen şey",
        "tag": "ses"
      },
      "a": {
        "label": "Do minör akoru: c3 eb3 g3",
        "sub": "2 sn'nin tamamında tutulur"
      },
      "b0": {
        "label": "x",
        "sub": "0 sn"
      },
      "b1": {
        "label": "~",
        "sub": "0,5 sn"
      },
      "b2": {
        "label": "x",
        "sub": "1 sn"
      },
      "b3": {
        "label": "x",
        "sub": "1,5 sn"
      },
      "c0": {
        "label": "akor",
        "sub": "0,5 sn'lik dilim"
      },
      "c1": {
        "label": "sessizlik",
        "sub": "0,5 sn"
      },
      "c2": {
        "label": "akor",
        "sub": "0,5 sn'lik dilim"
      },
      "c3": {
        "label": "akor",
        "sub": "0,5 sn'lik dilim"
      },
      "ma0": {
        "label": "1. döngü",
        "sub": "akor, sus, akor, akor"
      },
      "ma1": {
        "label": "2. döngü",
        "sub": "akor, sus, akor, akor"
      },
      "mb0": {
        "label": "1",
        "sub": "geçir"
      },
      "mb1": {
        "label": "0",
        "sub": "engelle"
      },
      "mc0": {
        "label": "3 akor",
        "sub": "0 sn ile 2 sn arası"
      },
      "mc1": {
        "label": "sessizlik",
        "sub": "2 sn ile 4 sn arası"
      },
      "rule": {
        "label": "struct: şablon NE ZAMAN der · mask: şablon OLSUN MU der",
        "sub": "notalar hep alttaki pattern'den gelir"
      }
    },
    "edges": {},
    "groups": {
      "g1": "bir döngü = 2 sn",
      "g2": "iki döngü = 4 sn"
    },
    "steps": [
      {
        "title": "Ritmi olmayan bir akor",
        "text": [
          "Mara bir Do minör akoru çalıyor: c3, eb3 ve g3 birlikte. Böyle yazılınca döngü başına bir kez duyulur ve 2 saniyenin tamamında çınlar.",
          "Notalar doğru, ama hiçbir şey hareket etmiyor. Aynı akorun bir <b>ritimle</b> vurmasını istiyor ve her vuruş için üç notayı yeniden yazmak istemiyor."
        ],
        "metrics": [
          {
            "label": "Döngü başına akor",
            "value": "1"
          },
          {
            "label": "Uzunluk",
            "value": "2 sn"
          }
        ]
      },
      {
        "title": "struct: x ve ~ ile yazılan bir ritim",
        "text": [
          "<b>struct</b>, içinde hiç nota olmayan, yalnızca ritim olan ikinci bir pattern alır. Bir <code>x</code> \"burada bir şey başlıyor\", bir <code>~</code> ise \"burada hiçbir şey yok\" demektir.",
          "<code>.struct(\"x ~ x x\")</code> döngüyü 0,5 sn'lik 4 dilime böler: vuruş, sus, vuruş, vuruş."
        ],
        "metrics": [
          {
            "label": "Dilim",
            "value": "4 × 0,5 sn"
          },
          {
            "label": "x",
            "value": "3"
          },
          {
            "label": "~",
            "value": "1"
          }
        ]
      },
      {
        "title": "Akor deliklerden görünür",
        "text": [
          "Ritmi, akorun üstüne konmuş bir <b>şablon</b> gibi düşün. x olan yerde akor geçer. ~ olan yerde geçmez.",
          "Hoparlörler akoru 0 sn'de, 1 sn'de ve 1,5 sn'de çalar, her seferinde kendi 0,5 sn'lik diliminde. Notalar ilk pattern'den, zamanlama şablondan gelir."
        ],
        "takeaway": "struct notaları tutar ve ritmi değiştirir.",
        "metrics": [
          {
            "label": "Döngü başına akor",
            "value": "3"
          },
          {
            "label": "Bir dilim",
            "value": "0,5 sn"
          }
        ],
        "flows": [
          "akor",
          null,
          null
        ]
      },
      {
        "title": "mask: bütün döngüler için bir şablon",
        "text": [
          "<b>mask</b>, 1 ve 0'ı aynı şekilde kullanır, ama ritim eklemez. Yalnızca zaten orada olanın geçip geçemeyeceğine karar verir: 1 geçirir, 0 engeller.",
          "<code>.mask(\"&lt;1 0&gt;\")</code> döngü başına bir değer taşır. Akorlar 2 sn çalar, sonra 2 sn sessizlik gelir ve böyle devam eder."
        ],
        "subs": {
          "pat": "akor + ritim",
          "fn": ".mask(\"<1 0>\")"
        },
        "metrics": [
          {
            "label": "Döngü 1",
            "value": "3 akor"
          },
          {
            "label": "Döngü 2",
            "value": "0 akor"
          }
        ]
      },
      {
        "title": "İki şablon, iki soru",
        "text": [
          "İki fonksiyon da başka bir pattern'in üstüne basit bir açık/kapalı pattern'i koyar. struct, olayların <em>ne zaman</em> olacağını cevaplar. mask, <em>olup olmayacağını</em> cevaplar.",
          "Bu, <b>ritmi ve notaları ayrı</b> tutar: Mara tek bir metni düzenleyerek akoru değiştirip ritmi tutabilir ya da ritmi değiştirip akoru tutabilir."
        ],
        "takeaway": "struct(\"x ~ x x\") bir ritim dayatır. mask(\"&lt;1 0&gt;\") onu geçirir ya da susturur."
      }
    ],
    "quiz": [
      {
        "q": "Mara note(\"c2\").s(\"sawtooth\").struct(\"x x ~ x\") çalıyor. 2 sn'lik bir döngüde ne duyar?",
        "options": [
          "0,5 sn'lik üç bas notası, 1 sn ile 1,5 sn arasında sessizlik",
          "2 sn süren tek bir bas notası",
          "0,5 sn'lik dört bas notası",
          "2 sn'yi eşit paylaşan üç bas notası"
        ],
        "why": "struct ritmini notaya dayatır. 0,5 sn'lik dört dilim: x, x, ~, x. Nota üç x diliminde duyulur, üçüncü dilim sessiz kalır."
      },
      {
        "q": "Kick'ine, s(\"bd*4\"), .mask(\"<1 1 1 0>\") ekliyor. Ne olur?",
        "options": [
          "Kick 3 döngü (6 sn) çalar, sonra 1 döngü (2 sn) susar",
          "Kick her döngüde 4 vuruşunun 3'ünü çalar",
          "Kick 3 vuruşluk yeni bir ritim alır",
          "Kick yalnızca her 4. döngüde çalar"
        ],
        "why": "Açılı parantezler döngü başına bir değer verir. mask, değerin 1 olduğu yerde pattern'i geçirir, 0 olduğu yerde engeller. Asla vuruş eklemez ya da kaydırmaz."
      }
    ]
  }
});
