// Türkçe: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "sample-numbers-and-banks": {
    "title": "Tek ad, pek çok kayıt",
    "summary": "Mara'nın hi-hat'i her vuruşta aynı duyuluyor. hh adı numaralı bir kayıt listesidir: bir numara birini seçer, .bank() ise bütün davul makinesini değiştirir.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "s(\"hh*4\")"
      },
      "s0": {
        "label": "hh:0",
        "sub": "kayıt 1",
        "tag": "sample"
      },
      "s1": {
        "label": "hh:1",
        "sub": "kayıt 2",
        "tag": "sample"
      },
      "s2": {
        "label": "hh:2",
        "sub": "kayıt 3",
        "tag": "sample"
      },
      "s3": {
        "label": "hh:3",
        "sub": "kayıt 4",
        "tag": "sample"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "aynı hat, 4 kez",
        "tag": "ses"
      },
      "bank": {
        "label": "bank + _ + ad",
        "sub": "hh, RolandTR909_hh olur"
      }
    },
    "edges": {},
    "groups": {
      "list": "RolandTR909_hh · 4 kayıt"
    },
    "steps": [
      {
        "title": "Bir ses adı bir listedir",
        "text": [
          "Mara'nın TR909 hi-hat'i, <code>s(\"hh*4\").bank(\"RolandTR909\")</code>, her vuruşta birebir aynı duyuluyor. Tek bir <b>sample</b>'ı, yani kısa bir ses kaydını dört kez çalıyor.",
          "Ama <code>hh</code> adı tek bir dosyayı göstermez. 4 kayıtlık numaralı bir listeyi gösterir ve Mara şimdiye kadar yalnızca 0 numarayı duyuyor."
        ],
        "metrics": [
          {
            "label": "Listedeki kayıt",
            "value": "4"
          },
          {
            "label": "Kullanılan",
            "value": "1"
          }
        ],
        "flows": [
          "hh",
          "hh:0"
        ]
      },
      {
        "title": "İki nokta ve bir numara başka birini seçer",
        "text": [
          "<code>hh:2</code> yazıyor. İki noktadan sonraki kısım <b>sample numarasıdır</b>: listedeki hangi kaydın çalınacağı. Sayma 0'dan başlar, yani <code>hh:2</code> üçüncü kayıttır.",
          "<code>\"hh hh:2 hh hh:2\"</code> ile hat'ler iki kayıt arasında gidip gelir."
        ],
        "subs": {
          "pat": "s(\"hh hh:2 hh hh:2\")",
          "out": "iki farklı hat"
        },
        "metrics": [
          {
            "label": "Listedeki kayıt",
            "value": "4"
          },
          {
            "label": "Kullanılan",
            "value": "2"
          }
        ],
        "flows": [
          "hh",
          null,
          "hh:2",
          null
        ]
      },
      {
        "title": "n() numaraları kendi pattern'ine çevirir",
        "text": [
          "Tekrar tekrar <code>hh:</code> yazmak uzar. <b>n</b> fonksiyonu yalnızca numaraları tutar: <code>n(\"0 1 2 3\").s(\"hh\")</code>.",
          "Dört numara, 0,5 sn'lik dört dilim, dört farklı kayıt. Numaralar her pattern gibi köşeli parantez, yıldız ve açılı parantez kullanabilir."
        ],
        "takeaway": "s() listeyi seçer. n() listedeki öğeyi seçer.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "dört farklı hat"
        },
        "metrics": [
          {
            "label": "Listedeki kayıt",
            "value": "4"
          },
          {
            "label": "Kullanılan",
            "value": "4"
          }
        ],
        "flows": [
          "n 0",
          null,
          "n 1",
          null,
          "n 2",
          null,
          "n 3",
          null
        ]
      },
      {
        "title": "Sonu aşan numara baştan başlar",
        "text": [
          "Mara <code>n(\"4\")</code> isterse ne olur? Liste 3'te biter. Strudel şikâyet etmez: numara <b>başa sarar</b>.",
          "4 kayıtla, 4 numara 0 ile aynı dosyayı çalar, 5 de 1 ile aynı dosyayı."
        ],
        "subs": {
          "pat": "n(\"4\").s(\"hh\")",
          "out": "yine ilk hat"
        },
        "metrics": [
          {
            "label": "İstenen",
            "value": "n 4"
          },
          {
            "label": "Çalan",
            "value": "hh:0"
          }
        ],
        "flows": [
          "n 4",
          "hh:0"
        ],
        "callout": "4, 0'a sarar"
      },
      {
        "title": ".bank() bütün davul makinesini değiştirir",
        "text": [
          "Bu liste nereden geldi? <code>.bank(\"RolandTR909\")</code>, her ses adının başına makinenin adını ve bir alt çizgi koyar. <code>hh</code>, <code>RolandTR909_hh</code> olur; <code>bd</code> de <code>RolandTR909_bd</code> olur.",
          "<b>Bank</b>, tek bir davul makinesinin liste takımıdır. O tek kelimeyi değiştir, pattern'deki bütün davullar onunla birlikte değişir."
        ],
        "takeaway": "Ad = hangi liste. Numara = hangi kayıt. Bank = hangi davul makinesi.",
        "subs": {
          "pat": "n(\"0 1 2 3\").s(\"hh\")",
          "out": "dört TR909 hat'i"
        },
        "metrics": [
          {
            "label": "hh",
            "value": "RolandTR909_hh"
          },
          {
            "label": "bd",
            "value": "RolandTR909_bd"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RolandTR909_hh listesinde 4 kayıt var. Mara n(\"0 1 2 3 4 5\").s(\"hh\").bank(\"RolandTR909\") çalıyor. Altıncı vuruş (n = 5) hangi kaydı çalar?",
        "options": [
          "İkincisini, n = 1 ile aynı",
          "Hiçbirini: sonu aşan numara sessizdir",
          "Sonuncusunu, n = 3 ile aynı",
          "Birincisini, n = 0 ile aynı"
        ],
        "why": "Sonu aşan numaralar başa sarar. 4 kayıtla, 4 numara 0 ile, 5 numara 1 ile aynıdır."
      },
      {
        "q": "s(\"sd\").bank(\"RolandTR808\") çalıyor. Strudel'in aradığı sesin tam adı nedir?",
        "options": [
          "RolandTR808_sd",
          "sd_RolandTR808",
          "RolandTR808:sd",
          "sd:808"
        ],
        "why": "bank, ses adının başına davul makinesinin adını ve bir alt çizgi koyar. İki nokta sample numaraları içindir."
      }
    ]
  },
  "samples-load-when-first-played": {
    "title": "Sample'lar ilk çaldıklarında indirilir",
    "summary": "Mara seyircinin önünde yepyeni bir davul break'i sokuyor ve ilk vuruş sessiz kalıyor. Ses dosyaları ilk kullanımda getirilir; o da yeni sesleri önceden, bir kez, kısık sesle çalmayı öğreniyor.",
    "nodes": {
      "editor": {
        "label": "Kod editörü",
        "sub": "sahnede, canlı",
        "tag": "REPL"
      },
      "map": {
        "label": "Sample haritası",
        "sub": "yalnızca adlar + URL'ler"
      },
      "repo": {
        "label": "GitHub deposu",
        "sub": "tidalcycles/dirt-samples"
      },
      "cache": {
        "label": "Yüklenmiş ses",
        "sub": "breaks165, bellekte",
        "tag": "önbellek"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "house beat'i",
        "tag": "ses"
      }
    },
    "edges": {
      "e-m": "samples(…)",
      "m-r": "strudel.json",
      "e-o": "vuruşlar",
      "r-c": "ses dosyası"
    },
    "steps": [
      {
        "title": "Başta yalnızca bir harita yüklenir",
        "text": [
          "Setinden önce Mara bir kütüphane ekliyor: <code>samples('github:tidalcycles/dirt-samples')</code>. Strudel o depodan tek bir küçük dosya getirir: <code>strudel.json</code>.",
          "Bu bir <b>sample haritasıdır</b>: ses adlarının ve her ses dosyasının URL'sinin listesi. Henüz hiçbir ses indirilmedi."
        ],
        "metrics": [
          {
            "label": "Harita yüklendi",
            "value": "evet"
          },
          {
            "label": "Yüklenen ses dosyası",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "strudel.json"
        ]
      },
      {
        "title": "Seyircinin önünde yeni bir ses",
        "text": [
          "Onuncu dakikada <code>s(\"breaks165\")</code> yazıyor, o kütüphaneden bir davul break'i, ve Ctrl+Enter'a basıyor.",
          "Strudel adı haritada bulur ve ses dosyasını depodan ancak şimdi ister. Buna <b>tembel yükleme</b> denir: gerekene kadar hiçbir şey getirilmez."
        ],
        "labels": {
          "e-m": "ara",
          "m-r": "getir"
        },
        "metrics": [
          {
            "label": "Yüklenen ses dosyası",
            "value": "0"
          },
          {
            "label": "breaks165",
            "value": "indiriliyor"
          }
        ],
        "flows": [
          "breaks165?",
          "GET dosya"
        ]
      },
      {
        "title": "İlk vuruş sessiz",
        "text": [
          "Saat indirmeleri beklemez. Diyelim ki dosyanın mekânın Wi-Fi'ında gelmesi 0,8 sn sürüyor. Break'in ilk vuruşu hemen çalmalıydı, ama çalacak bir şey yoktu.",
          "Bu, <b>ilk vuruş tuzağıdır</b>: Mara'nın planladığı büyük giriş, müzikte bir boşluk olur."
        ],
        "subs": {
          "out": "beat var, break yok"
        },
        "metrics": [
          {
            "label": "İndirme",
            "value": "0,8 sn"
          },
          {
            "label": "İlk vuruş",
            "value": "sessiz"
          }
        ],
        "flows": [
          "breaks165"
        ]
      },
      {
        "title": "Bir kez yüklendi mi, yüklü kalır",
        "text": [
          "Dosya gelir ve Strudel onu bellekte tutar. Sonraki vuruştan itibaren break her seferinde zamanında çalar.",
          "Her ses <b>bir kez yüklenir</b>. İndirmenin bedelini yalnızca ilk kullanım öder."
        ],
        "subs": {
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "Yüklenen ses dosyası",
            "value": "1"
          },
          {
            "label": "Sonraki vuruşlar",
            "value": "zamanında"
          }
        ],
        "flows": [
          null,
          "breaks165"
        ]
      },
      {
        "title": "Çözüm: ihtiyacın olmadan önce kısık sesle çal",
        "text": [
          "Bu yüzden Mara bir <b>ısınma</b> yapıyor. Girişten bir dakika önce break'i <code>.gain(0.05)</code> ile, neredeyse sessiz ekliyor. İndirme, kimse onu dinlemezken olur.",
          "An geldiğinde gain'i yükseltiyor. Dosya zaten bellekte ve ilk yüksek vuruş yerine oturuyor."
        ],
        "takeaway": "Yeni bir sample ilk vuruşunu kaçırabilir. Önemli andan önce onu bir kez, kısık sesle tetikle.",
        "subs": {
          "cache": "breaks165, önceden hazır",
          "out": "beat + break"
        },
        "metrics": [
          {
            "label": "Isınma gain'i",
            "value": "0.05"
          },
          {
            "label": "İlk yüksek vuruş",
            "value": "zamanında"
          }
        ],
        "flows": [
          "breaks165",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara'nın setinde bütün akşam çaldığı bir kick ve hiç tetiklemediği bir vokal sample'ı var. Hangisinin ilk vuruşu sessiz kalma riski taşır?",
        "options": [
          "Vokal: ses dosyası ancak ilk çalındığında indirilir",
          "Kick: sık kullanılan dosyalar bellekten atılır",
          "İkisi de: her vuruş dosyasını yeniden indirir",
          "Hiçbiri: bütün sesler sayfa açılınca indirilir"
        ],
        "why": "Başta yalnızca adların ve URL'lerin haritası yüklenir. Her ses dosyası ilk kullanımda getirilir ve sonra saklanır, yani yalnızca hiç çalınmamış sesler risk altındadır."
      },
      {
        "q": "Mara çalıştırdığında samples('github:tidalcycles/dirt-samples') ne indirir?",
        "options": [
          "Tek bir dosya, strudel.json; ses adlarını ses URL'leriyle eşler",
          "Depodaki bütün ses dosyalarını",
          "Yalnızca kodunda geçen ses dosyalarını",
          "İlk ses çalınana kadar hiçbir şey"
        ],
        "why": "samples() bir harita yükler. Her adın arkasındaki ses, bir pattern o adı ilk kez çalana kadar sunucuda kalır."
      }
    ]
  },
  "chop-a-break-into-pieces": {
    "title": "Uzun bir sample'ı çalınabilir parçalara böl",
    "summary": "Mara'nın kayıtlı bir davul break'i var ve ondan kendi ritmini çıkarmak istiyor. slice kaydı 8 numaralı parçaya böler, bir numara pattern'i de onları yeni bir sırayla çalar.",
    "nodes": {
      "brk": {
        "label": "breaks165",
        "sub": "tek bir uzun davul kaydı",
        "tag": "sample"
      },
      "cut": {
        "label": ".slice(8, \"…\")",
        "sub": "böler, sonra numarayla çalar",
        "tag": "fonksiyon"
      },
      "b0": {
        "label": "0",
        "sub": "parça"
      },
      "b1": {
        "label": "1",
        "sub": "parça"
      },
      "b2": {
        "label": "2",
        "sub": "parça"
      },
      "b3": {
        "label": "3",
        "sub": "parça"
      },
      "b4": {
        "label": "4",
        "sub": "parça"
      },
      "b5": {
        "label": "5",
        "sub": "parça"
      },
      "b6": {
        "label": "6",
        "sub": "parça"
      },
      "b7": {
        "label": "7",
        "sub": "parça"
      },
      "c0": {
        "label": "0",
        "sub": "0 sn'de"
      },
      "c1": {
        "label": "3",
        "sub": "0,25 sn'de"
      },
      "c2": {
        "label": "2",
        "sub": "0,5 sn'de"
      },
      "c3": {
        "label": "1",
        "sub": "0,75 sn'de"
      },
      "c4": {
        "label": "4",
        "sub": "1 sn'de"
      },
      "c5": {
        "label": "7",
        "sub": "1,25 sn'de"
      },
      "c6": {
        "label": "6",
        "sub": "1,5 sn'de"
      },
      "c7": {
        "label": "5",
        "sub": "1,75 sn'de"
      },
      "tip": {
        "label": "Sıra, sıradan bir pattern'dir",
        "sub": "suslar, parantezler ve * çalışır: \"0 ~ 0 3 [4 4] 7 6 ~\""
      }
    },
    "edges": {
      "b-c": "8'e böl"
    },
    "groups": {
      "gb": "kayıt, 8 eşit parçaya bölünmüş",
      "gc": "bir döngü = 2 sn"
    },
    "steps": [
      {
        "title": "Tek bir uzun kayıt",
        "text": [
          "Mara sample kütüphanesinden <code>breaks165</code>'i yüklüyor, bir <b>davul break'i</b>: kick, snare ve hat'lerden tam bir pattern çalan bir davulcu, tek bir uzun sample olarak kaydedilmiş.",
          "<code>s(\"breaks165\")</code> o kaydı her döngüde bir kez baştan başlatır. Davulcunun ritmini ancak olduğu gibi alabilir."
        ],
        "metrics": [
          {
            "label": "Sample",
            "value": "1"
          },
          {
            "label": "Çalabileceği parça",
            "value": "1"
          }
        ]
      },
      {
        "title": "slice(8) onu 8 parçaya böler",
        "text": [
          "Arkasına <code>.slice(8, …)</code> zincirliyor. İlk argüman kaç eşit parçaya bölüneceğini söyler. Her parça bir <b>kesittir</b> ve kesitler 0'dan 7'ye numaralanır.",
          "Kesit 0 kaydın ilk sekizde biridir, kesit 7 sonuncusu."
        ],
        "metrics": [
          {
            "label": "Parça",
            "value": "8"
          },
          {
            "label": "Numaralar",
            "value": "0'dan 7'ye"
          }
        ]
      },
      {
        "title": "Bir numara pattern'i sırayı seçer",
        "text": [
          "İkinci argüman kesit numaralarından oluşan bir pattern'dir: <code>\"0 3 2 1 4 7 6 5\"</code>. Bu, <b>çalma sırasıdır</b>.",
          "Sekiz numara 2 sn'lik döngüyü paylaşır, yani 0,25 sn'lik sekiz dilim vardır. Her dilim, orada numarası yazan kesiti çalar."
        ],
        "metrics": [
          {
            "label": "Döngü başına dilim",
            "value": "8"
          },
          {
            "label": "Her dilim",
            "value": "0,25 sn"
          }
        ]
      },
      {
        "title": "Kesit 1 ve 3 yer değiştirir",
        "text": [
          "İki parçayı izle. Kesit 3 artık ikinci dilimde, 0,25 sn'de çalıyor. Kesit 1 dördüncü dilimde, 0,75 sn'de çalıyor. <b>Yer değiştirdiler</b>.",
          "Kesit 5 ve 7 de aynı şekilde yer değiştirir. Davul sesleri davulcunun, ama ritim artık Mara'nın."
        ],
        "takeaway": "slice(8, \"…\"): 8'e böl, sonra parçaları numaraların sırasıyla çal.",
        "metrics": [
          {
            "label": "Kesit 3 çalar",
            "value": "0,25 sn'de"
          },
          {
            "label": "Kesit 1 çalar",
            "value": "0,75 sn'de"
          }
        ],
        "flows": [
          "kesit 3",
          "kesit 1"
        ]
      },
      {
        "title": "Numaralar mini-notasyondur",
        "text": [
          "Sıra çift tırnak içinde yazılır, yani önceki adımlardaki her şey burada da çalışır: bir numara tekrarlanabilir, bir <code>~</code> boşluk bırakır, köşeli parantezler iki kesiti tek dilime sıkıştırır.",
          "Tek bir kayıt, Mara'nın numarayla çaldığı 8 sesli küçük bir <b>davul setine</b> dönüştü."
        ],
        "takeaway": "Uzun bir sample ve slice, her ses gibi pattern'e dizebileceğin parçalar verir.",
        "metrics": [
          {
            "label": "Sample",
            "value": "1"
          },
          {
            "label": "Çalabileceği parça",
            "value": "8"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara s(\"breaks165\").slice(4, \"3 2 1 0\") çalıyor. Bir döngüde ne duyar?",
        "options": [
          "Break'in dört çeyreğini ters sırayla; her çeyreğin kendisi ileri doğru çalar",
          "Bütün kaydı tersten, geri sarılan bir bant gibi",
          "Break'in yalnızca son çeyreğini, dört kez",
          "Break'i dört kat hızlı"
        ],
        "why": "slice sample'ı numaralı parçalara böler, pattern de sıralarını belirler. Sıra değişir; her parçanın içindeki ses değişmez."
      },
      {
        "q": "Varsayılan tempoda (döngü = 2 sn), s(\"breaks165\").slice(8, \"0 0 0 0\") ne çalar?",
        "options": [
          "Break'in ilk sekizde birini dört kez, her 0,5 sn'de bir",
          "Break'in ilk yarısını, çünkü dört parça çalınır",
          "İlk sekizde biri bir kez, sonra sessizlik",
          "Sekiz parçanın hepsini sırayla, iki kat hızlı"
        ],
        "why": "İlk sayı kaç parçaya bölüneceğini söyler; hangi parçanın hangi dilimde çalacağına pattern karar verir. Dört öğe, 0,5 sn'lik dört dilim demektir ve hepsi kesit 0'ı çalar."
      }
    ]
  }
});
