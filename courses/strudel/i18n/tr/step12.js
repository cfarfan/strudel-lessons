// Türkçe: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-pattern-answers-questions-about-time": {
    "title": "Pattern, zaman hakkındaki soruları cevaplar",
    "summary": "Mara pattern'ini okuma kafası olan bir bant gibi hayal ediyor. O başka bir şey: herhangi bir zaman aralığında ne olduğunu söyleyebilen, nerede kaldığını hatırlamayan bir kural.",
    "nodes": {
      "sched": {
        "label": "Zamanlayıcı",
        "sub": "soruları sorar"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"c3 [eb3 g3]\""
      },
      "h0": {
        "label": "c3",
        "sub": "0 → 1/2"
      },
      "h1": {
        "label": "eb3",
        "sub": "1/2 → 3/4"
      },
      "h2": {
        "label": "g3",
        "sub": "3/4 → 1"
      },
      "rule": {
        "label": "Okuma kafası yok, hafıza yok",
        "sub": "aynı soru her zaman aynı cevabı alır"
      }
    },
    "edges": {
      "q": "bir zaman aralığı"
    },
    "groups": {
      "g1": "cevap"
    },
    "steps": [
      {
        "title": "Bant değil",
        "text": [
          "Mara'nın pattern'ini bir bant gibi hayal etmek doğaldır: bir nota listesi ve üzerinde ilerleyip nerede olduğunu hatırlayan bir okuma kafası.",
          "Strudel başka türlü çalışır. Pattern bir <b>zaman fonksiyonudur</b>: ona bir zaman aralığı verirsin, o da o aralıkta ne olduğunu söyler. Birinin sorması gerekir, bu da zamanlayıcının işidir."
        ]
      },
      {
        "title": "Soru: döngü 0'dan 1'e ne olur?",
        "text": [
          "Pattern'e ilk döngüyü sor. Üç olayla cevap verir. Strudel bir olaya <b>hap</b> der.",
          "c3 döngünün ilk yarısını doldurur. Köşeli parantezler eb3 ve g3'ü ikinci yarıya sıkıştırır, her birine bir çeyrek. Saniye olarak: c3 1 sn sürer, diğer ikisi 0,5'er sn."
        ],
        "labels": {
          "q": "döngü 0'dan 1'e?"
        },
        "metrics": [
          {
            "label": "Sorulan",
            "value": "döngü 0'dan 1'e"
          },
          {
            "label": "Cevaptaki hap",
            "value": "3"
          }
        ],
        "flows": [
          null,
          "3 hap"
        ]
      },
      {
        "title": "Hap, başı ve sonu olan bir değerdir",
        "text": [
          "Her hap üç şey taşır: ne çalınacağı, ne zaman başladığı ve ne zaman bittiği. Başlangıç ve bitiş birlikte onun <b>zaman aralığıdır</b> ve döngü cinsinden ölçülür.",
          "Bir hap'in içinde \"beni öncekinden sonra çal\" diyen hiçbir şey yoktur. Her hap zamandaki kendi yerini bilir."
        ],
        "metrics": [
          {
            "label": "c3",
            "value": "0 sn'den 1 sn'ye"
          },
          {
            "label": "eb3",
            "value": "1 sn'den 1,5 sn'ye"
          },
          {
            "label": "g3",
            "value": "1,5 sn'den 2 sn'ye"
          }
        ],
        "callout": "value: c3 · begin: 0 · end: 1/2"
      },
      {
        "title": "Daha küçük soru, daha küçük cevap",
        "text": [
          "Yalnızca döngünün ikinci yarısını sor, 1/2'den 1'e. Cevapta eb3 ve g3 var. c3 o aralıkta değil, o yüzden dışarıda kalır.",
          "Bir pattern'e bir zaman aralığını sormaya <b>sorgu</b> denir. Aralık bütün bir döngü, yarım döngü ya da birkaç milisaniye olabilir."
        ],
        "labels": {
          "q": "döngü 1/2'den 1'e?"
        },
        "metrics": [
          {
            "label": "Sorulan",
            "value": "döngü 1/2'den 1'e"
          },
          {
            "label": "Cevaptaki hap",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "2 hap"
        ]
      },
      {
        "title": "Döngü 7, döngü 0 kadar kolay",
        "text": [
          "Şimdi döngü 7'den 8'e sor, müziğin 14. saniyesi. Pattern anında cevap verir: c3 7'den 7 1/2'ye, eb3 7 3/4'e kadar, g3 8'e kadar.",
          "Önce 0'dan 6'ya kadar olan döngüleri çalmadı. Cevabı, bir formül gibi, sorudaki sayılardan hesaplar. <b>Durumsuzdur</b>: hiçbir konum tutmaz."
        ],
        "takeaway": "Pattern konum saklamaz. Her zaman aralığı her an sorulabilir.",
        "subs": {
          "h0": "7 → 7 1/2",
          "h1": "7 1/2 → 7 3/4",
          "h2": "7 3/4 → 8"
        },
        "labels": {
          "q": "döngü 7'den 8'e?"
        },
        "metrics": [
          {
            "label": "Sorulan",
            "value": "döngü 7'den 8'e"
          },
          {
            "label": "Önce çalınan döngü",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "3 hap"
        ]
      },
      {
        "title": "Aynı soru, aynı cevap",
        "text": [
          "Pattern hiçbir şey hatırlamadığı için aynı aralığı iki kez sormak aynı hap'leri iki kez verir. Programcılar böyle bir şeye <b>saf fonksiyon</b> der.",
          "Bunun bir sonucuyla zaten tanıştın: döngü döngü tekrarlanan şans. Sonraki ders en büyüğünü gösteriyor: müzik çalarken kodu değiştirmek."
        ],
        "takeaway": "Pattern = bir zaman aralığından onun içindeki hap'lere giden bir fonksiyon.",
        "labels": {
          "q": "herhangi bir aralık"
        }
      }
    ],
    "quiz": [
      {
        "q": "\"bd sd\" pattern'ine döngü 99'dan 100'e ne olduğu soruluyor. Önce ne olması gerekir?",
        "options": [
          "Hiçbir şey: cevabı doğrudan hesaplar (bd 99'dan 99 1/2'ye, sd 99 1/2'den 100'e)",
          "O konuma varmak için 0'dan 98'e kadar olan döngüleri çalması gerekir",
          "Saklanmış bir nota listesinde 99. konuma bakması gerekir",
          "Saat döngü 99'a gelene kadar beklemesi gerekir"
        ],
        "why": "Pattern bir zaman fonksiyonudur ve konum tutmaz. Her zaman aralığı doğrudan sorulabilir ve cevap aralığın kendisinden hesaplanır."
      },
      {
        "q": "\"c3 eb3 g3 bb3\" pattern'ine ilk döngünün 1/2'den 1'e kadar olan aralığı soruluyor. Cevapta hangi hap'ler var?",
        "options": [
          "g3 ve bb3",
          "c3 ve eb3",
          "Dört notanın hepsi",
          "Yalnızca bb3"
        ],
        "why": "Dört nota döngüyü paylaşır, her biri bir çeyrek. Bir sorgu, sorulan aralığın içindeki hap'leri döndürür: g3 (1/2'den 3/4'e) ve bb3 (3/4'ten 1'e)."
      }
    ]
  },
  "the-scheduler-asks-every-50-ms": {
    "title": "Şarkının ortasında kodu neden değiştirebilirsin",
    "summary": "Mara bası çalarken filtresini açıyor ve ritim hiç tökezlemiyor: bir zamanlayıcı geçerli pattern'e tekrar tekrar sonraki 50 ms'yi soruyor ve bir sonraki soru doğruca yeni pattern'e gidiyor.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "canlı düzenler"
      },
      "editor": {
        "label": "Kod editörü",
        "sub": "strudel.cc",
        "tag": "REPL"
      },
      "patA": {
        "label": "Pattern A",
        "sub": ".lpf(800) ile bas"
      },
      "patB": {
        "label": "Pattern B",
        "sub": ".lpf(2000) ile bas"
      },
      "sched": {
        "label": "Zamanlayıcı",
        "sub": "her 50 ms'de sorar"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "bas satırı",
        "tag": "ses"
      }
    },
    "edges": {
      "m-e": "yazar",
      "e-a": "Ctrl+Enter",
      "qa": "sonraki 50 ms?",
      "ha": "hap'ler",
      "s-o": "0,1 sn önceden",
      "e-b": "Ctrl+Enter",
      "qb": "sonraki 50 ms?",
      "hb": "hap'ler"
    },
    "steps": [
      {
        "title": "Bilmece",
        "text": [
          "Mara'nın bası çalıyor. <code>.lpf(800)</code>'ü <code>.lpf(2000)</code> yapıyor, Ctrl+Enter'a basıyor ve ses açılıyor. Ritim tökezlemiyor, yeniden başlamıyor, atlamıyor.",
          "Bir müzik çaların eski dosyayı durdurup yenisini yüklemesi gerekirdi. Strudel <b>kesintisiz bir güncelleme</b> yapar. Nedeni önceki derste: pattern hiçbir konum tutmaz."
        ]
      },
      {
        "title": "Zamanlayıcı her 50 ms'de sorar",
        "text": [
          "Pattern kendi başına ses çıkarmaz. Strudel'in <b>zamanlayıcı</b> denen bir parçası bir saat çalıştırır ve her 50 milisaniyede geçerli pattern'e tek bir soru sorar: sonraki küçük zaman diliminde ne oluyor?",
          "Bu saniyede 20 soru, her 2 sn'lik döngü için de 40 soru eder. Her cevap bir avuç hap'tir, çoğu zaman hiç yoktur."
        ],
        "metrics": [
          {
            "label": "Soru aralığı",
            "value": "50 ms"
          },
          {
            "label": "Saniyede",
            "value": "20"
          },
          {
            "label": "Döngüde",
            "value": "40"
          }
        ]
      },
      {
        "title": "Hap'ler 0,1 sn önceden ayarlanır",
        "text": [
          "Zamanlayıcı her hap'i, yaklaşık 0,1 sn ilerideki kesin bir başlangıç zamanıyla ses motoruna verir. Bu avansa <b>lookahead</b> denir.",
          "Tarayıcıya sesi hazırlaması için zaman tanır, böylece bilgisayar meşgulken bile her nota tam zamanında başlar."
        ],
        "metrics": [
          {
            "label": "Lookahead",
            "value": "0,1 sn"
          }
        ]
      },
      {
        "title": "Ctrl+Enter ikinci bir pattern kurar",
        "text": [
          "Şimdi Mara Ctrl+Enter'a basıyor. Strudel kodu yeniden okur ve filtresi 2000 Hz'de olan yeni bir pattern kurar: B.",
          "Hiçbir şey durdurulmaz. Bu an için iki pattern de vardır ve zamanlayıcıya tek bir küçük iş kalır: bir <b>değiş tokuş</b>. Geçerli pattern'in artık B olduğunu not eder."
        ],
        "labels": {
          "m-e": ".lpf(2000)"
        },
        "metrics": [
          {
            "label": "Pattern A",
            "value": "hâlâ cevaplıyor"
          },
          {
            "label": "Pattern B",
            "value": "hazır"
          }
        ]
      },
      {
        "title": "Sonraki soru B'ye gider",
        "text": [
          "En geç 50 ms sonra zamanlayıcı yine sorar ve bu soru pattern B'ye gider. Saat durmadı, yani soru, A'ya sorulsaydı olacağı gibi, şarkının aynı anıyla ilgilidir.",
          "B'nin yetişmesi gereken bir konum yoktur. Doğrudan <b>döngüdeki o an</b> için cevap verir ve bas daha parlak devam eder."
        ],
        "takeaway": "Aynı saat, yeni pattern. Hiçbir şey yeniden başlamaz.",
        "subs": {
          "out": "daha parlak bas"
        },
        "labels": {
          "hb": "hap'ler, lpf 2000"
        },
        "metrics": [
          {
            "label": "Saat",
            "value": "hiç durmadı"
          }
        ]
      },
      {
        "title": "Yaklaşık 0,15 sn içinde duyulur",
        "text": [
          "Topla: sonraki soruya kadar en çok 50 ms, artı 0,1 sn'lik lookahead. Değişiklik hoparlörlere yaklaşık 0,15 sn içinde ulaşır.",
          "Bu bekleme enstrümanın <b>gecikmesidir</b> (latency). 0,5 sn'lik bir vuruşun üçte birinden azdır, kulaktan çalmaya yetecek kadar kısa."
        ],
        "takeaway": "Zamanlayıcı, o an hangi pattern geçerliyse ona sorar. Kodu şarkının ortasında bu yüzden değiştirebilirsin.",
        "metrics": [
          {
            "label": "Soruyu bekleme",
            "value": "≤ 50 ms"
          },
          {
            "label": "Lookahead",
            "value": "+ 100 ms"
          },
          {
            "label": "Duyulma süresi",
            "value": "≈ 0,15 sn"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara döngü 12'nin ortasında yeni bir davul pattern'iyle Ctrl+Enter'a basıyor. Yeni pattern nereden başlar?",
        "options": [
          "Döngü 12'nin ortasından, şarkının şu an tam olduğu yerden",
          "Kendi döngü 0'ının başından",
          "Eski pattern bitince, döngü 13'ün başından",
          "Eski pattern'in okuma kafasının saklandığı yerden"
        ],
        "why": "Saat çalışmaya devam eder ve şimdiki zaman dilimiyle ilgili bir sonraki soru yeni pattern'e gider. Pattern'in kendine ait bir konumu yoktur, o yüzden o an için cevap verir."
      },
      {
        "q": "Aynı 0,1 sn'lik lookahead ile yalnızca her 500 ms'de soran bir zamanlayıcı hayal et. Bir değişikliğin duyulması için en uzun bekleme ne kadardır?",
        "options": [
          "Yaklaşık 0,6 sn",
          "Yaklaşık 0,15 sn",
          "Yaklaşık 0,1 sn",
          "Yaklaşık 0,5 sn"
        ],
        "why": "En kötü durumda değişiklik bir sorunun hemen ardına denk gelir: tam bir aralık bekleme (500 ms) artı lookahead (100 ms). Strudel bunu 0,15 sn'de tutmak için her 50 ms'de sorar."
      }
    ]
  },
  "controls-merge-into-one-event": {
    "title": "Zincirlenen her çağrı olaya bir alan ekler",
    "summary": "Mara bas satırının tek bir hap'inin içine bakıyor ve etiketli küçük bir liste buluyor: zincirdeki her çağrı bir satır yazmış, ses motoru da hepsini okuyor.",
    "nodes": {
      "cNote": {
        "label": "note",
        "sub": "note(\"c2 c3 eb2 g2\")",
        "tag": "kontrol"
      },
      "cS": {
        "label": "s",
        "sub": ".s(\"sawtooth\")",
        "tag": "kontrol"
      },
      "cLpf": {
        "label": "lpf",
        "sub": ".lpf(800)",
        "tag": "kontrol"
      },
      "fNote": {
        "label": "note: c2"
      },
      "fS": {
        "label": "s: sawtooth"
      },
      "fLpf": {
        "label": "cutoff: 800"
      },
      "eng": {
        "label": "Ses motoru",
        "sub": "her alanı okur",
        "tag": "ses"
      },
      "a0": {
        "label": "bd",
        "sub": "0 sn"
      },
      "a1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "a2": {
        "label": "bd",
        "sub": "1 sn"
      },
      "a3": {
        "label": "bd",
        "sub": "1,5 sn"
      },
      "b0": {
        "label": "n: 0",
        "sub": "döngünün ilk yarısı"
      },
      "b1": {
        "label": "n: 1",
        "sub": "döngünün ikinci yarısı"
      },
      "c0": {
        "label": "s: bd, n: 0"
      },
      "c1": {
        "label": "s: bd, n: 0"
      },
      "c2": {
        "label": "s: bd, n: 1"
      },
      "c3": {
        "label": "s: bd, n: 1"
      }
    },
    "edges": {
      "n-f": "yazar",
      "s-f": "ekler",
      "l-f": "ekler",
      "f-e": "tek nesne"
    },
    "groups": {
      "g1": "ilk hap: 0 sn'den 0,5 sn'ye"
    },
    "steps": [
      {
        "title": "Bir hap'in içinde ne var?",
        "text": [
          "Pattern hap'lerle cevap verir ve her hap'in bir zaman aralığı ile bir <b>değeri</b> vardır. Mara bas satırının ilk hap'inin değerine bakıyor.",
          "Yalnızca <code>note(\"c2 c3 eb2 g2\")</code> yazıldığında döngüde 0,5 sn'lik 4 hap vardır. İlkinin değeri, tek bir etiketli satırı olan bir listedir: note, c2'dir."
        ],
        "metrics": [
          {
            "label": "Döngü başına hap",
            "value": "4"
          },
          {
            "label": "Her birindeki alan",
            "value": "1"
          }
        ]
      },
      {
        "title": ".s(\"sawtooth\") ikinci bir alan ekler",
        "text": [
          "Zincirdeki sonraki çağrı ne zamanlamayı ne de notaları değiştirir. Her hap'e bir satır daha ekler: s, sawtooth'tur.",
          "note, s ve lpf gibi fonksiyonlara <b>kontrol</b> denir. Her kontrol hap'in değerine adı olan tek bir alan yazar."
        ],
        "metrics": [
          {
            "label": "Döngü başına hap",
            "value": "4"
          },
          {
            "label": "Her birindeki alan",
            "value": "2"
          }
        ]
      },
      {
        "title": ".lpf(800) üçüncüsünü ekler",
        "text": [
          "Filtre çağrısı da aynısını yapar. Bir ayrıntı: lpf sayısını <b>cutoff</b> alan adıyla saklar, yani filtrenin kesim frekansı.",
          "İlk hap'te artık üç satır var. Diğer üç hap de aynı görünür; note alanları c3, eb2 ve g2'dir."
        ],
        "metrics": [
          {
            "label": "Döngü başına hap",
            "value": "4"
          },
          {
            "label": "Her birindeki alan",
            "value": "3"
          }
        ],
        "callout": "{ note: 'c2', s: 'sawtooth', cutoff: 800 }"
      },
      {
        "title": "Ses motoru alanları okur",
        "text": [
          "Hap'in zamanı geldiğinde zamanlayıcı bu nesneyi <b>ses motoruna</b> verir. Motor, sesi seçmek için s'yi, perde için note'u, filtre için cutoff'u okur.",
          "Motor alanları adlarıyla arar. Kodundaki efekt çağrılarının sırası bu yüzden önemli değildir: sonuç aynı nesnedir."
        ],
        "takeaway": "Bir kontrol zinciri hap başına tek bir nesne kurar. Ses motoru onu okur."
      },
      {
        "title": "Ritmi ilk pattern belirler",
        "text": [
          "Ya iki kontrolün ritimleri farklıysa? <code>s(\"bd*4\").n(\"0 1\")</code> içinde ilkinin 4 olayı, ikincisinin 2 olayı var.",
          "<b>Yapı</b>, yani olayların ne zaman olduğu, ilk pattern'den gelir. Sonraki yalnızca kendi içine düşen her vuruşa değerini ekler: 4 vuruş; n değerleri 0, 0, 1, 1."
        ],
        "takeaway": "Ritim ilk pattern'den, ek alanlar diğerlerinden gelir.",
        "metrics": [
          {
            "label": "s(\"bd*4\")",
            "value": "4 olay"
          },
          {
            "label": "n(\"0 1\")",
            "value": "2 olay"
          },
          {
            "label": "Sonuç",
            "value": "4 vuruş"
          }
        ],
        "flows": [
          "n: 0",
          null,
          "n: 1",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara s(\"hh*4\").gain(\"1 0.5\") çalıyor. Bir döngüde ne duyar?",
        "options": [
          "4 hat: ikisi gain 1, sonra ikisi gain 0,5",
          "2 hat: biri gain 1, biri gain 0,5",
          "4 hat, gain 1 ve 0,5 arasında dönüşümlü",
          "6 hat: 4'ü s'den, 2'si gain'den"
        ],
        "why": "Ritim ilk pattern'den gelir: 4 hat. gain her birine yalnızca bir alan ekler. Döngünün ilk yarısındaki hat'ler 1, ikinci yarısındakiler 0,5 alır."
      },
      {
        "q": "s(\"bd\").room(0.5) çağrısının ürettiği hap'in değeri nedir?",
        "options": [
          "{ s: 'bd', room: 0.5 }",
          "İki hap: { s: 'bd' } ve { room: 0.5 }",
          "Reverb'ü çoktan karıştırılmış bir ses dosyası",
          "Yalnızca { s: 'bd' }: efektler hap'te saklanmaz"
        ],
        "why": "Zincirdeki her kontrol aynı nesneye adı olan bir alan ekler. Ses sonra, ses motoru o nesneyi okuduğunda üretilir."
      }
    ]
  }
});
