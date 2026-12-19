// Türkçe: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "commas-stack-layers": {
    "title": "Virgül, sıraları tek döngüde üst üste koyar",
    "summary": "Mara tek bir metnin içinde üç sıradan, kick, clap ve hi-hat'ten bir house beat'i kuruyor. Her sıra aynı 2 sn'lik döngüye sığar, bu yüzden hizalanırlar.",
    "nodes": {
      "k1": {
        "label": "bd",
        "sub": "0 sn'de"
      },
      "k2": {
        "label": "bd",
        "sub": "0,5 sn'de"
      },
      "k3": {
        "label": "bd",
        "sub": "1 sn'de"
      },
      "k4": {
        "label": "bd",
        "sub": "1,5 sn'de"
      },
      "c1": {
        "label": "cp",
        "sub": "0,5 sn'de"
      },
      "c2": {
        "label": "cp",
        "sub": "1,5 sn'de"
      },
      "h1": {
        "label": "hh",
        "sub": "0,25 sn'de"
      },
      "h2": {
        "label": "hh",
        "sub": "0,75 sn'de"
      },
      "h3": {
        "label": "hh",
        "sub": "1,25 sn'de"
      },
      "h4": {
        "label": "hh",
        "sub": "1,75 sn'de"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "üç sıranın hepsine tek ayar"
      }
    },
    "edges": {},
    "groups": {
      "gk": "bd*4 · kick",
      "gc": "[~ cp]*2 · clap",
      "gh": "[~ hh]*4 · hi-hat"
    },
    "steps": [
      {
        "title": "Bir sıra: kick",
        "text": [
          "Mara house beat'ine <code>s(\"bd*4\")</code> ile başlıyor: döngü başına dört kick, her 0,5 sn'de bir. Bu düzenli nabız <b>beat</b>'tir.",
          "Üstüne bir clap ve hi-hat'ler istiyor. Kick'ten sonra boşluklarla yazılsalar onun arkasında sıraya girer ve süresini paylaşırlardı."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Sıra",
            "value": "1"
          },
          {
            "label": "Döngü başına vuruş",
            "value": "4"
          }
        ]
      },
      {
        "title": "Virgül ikinci bir sıra başlatır",
        "text": [
          "Bir <b>virgül</b> yazıyor, sonra <code>[~ cp]*2</code>. Virgül \"aynı anda\" demektir. Ardından gelen şey, 2 sn'lik döngünün tamamını kendine alan yeni bir sıradır.",
          "Clap sırası bir sus ve bir clap'tir, iki kez çalınır. Clap'ler 0,5 sn'de ve 1,5 sn'de başlar."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Sıra",
            "value": "2"
          },
          {
            "label": "Döngü başına vuruş",
            "value": "6"
          }
        ]
      },
      {
        "title": "Hat'ler için üçüncü bir sıra",
        "text": [
          "Bir virgül daha, sonra <code>[~ hh]*4</code>: 0,25 sn'lik bir sus ve 0,25 sn'lik bir hat, dört kez.",
          "Hat'ler 0,25 sn, 0,75 sn, 1,25 sn ve 1,75 sn'de başlar. Bu, iki kick'in tam ortasıdır: <b>off-beat</b>."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Sıra",
            "value": "3"
          },
          {
            "label": "Döngü başına vuruş",
            "value": "10"
          }
        ]
      },
      {
        "title": "Sıralar hizalanır",
        "text": [
          "Her sıra aynı 2 sn'yi kendi başına böler, bu yüzden sıralar <b>senkron</b> kalır. Bir sütunu yukarıdan aşağı oku: ilk clap ve ikinci kick, ikisi de 0,5 sn'de başlar.",
          "Clap'ler 2. ve 4. kick'lere denk gelir. Hat'ler kick'lerin arasındaki boşlukları doldurur."
        ],
        "takeaway": "a, b ifadesi a ile b'yi birlikte çalar. İki taraf da aynı döngüye sıkıştırılır.",
        "metrics": [
          {
            "label": "Kick 2 + clap 1",
            "value": "0,5 sn"
          },
          {
            "label": "Kick 4 + clap 2",
            "value": "1,5 sn"
          }
        ]
      },
      {
        "title": "Bütün sıralar için tek zincir",
        "text": [
          "Üç sıra tek bir metnin içinde yaşar, yani tek bir pattern'dir. Arkasına zincirlenen bir metot her sıraya ulaşır.",
          "<code>.bank(\"RolandTR909\")</code> kick'e, clap'e ve hat'lere aynı davul makinesinin sesini verir. İşte Mara'nın <b>house beat</b>'i: tek satırdan döngü başına 10 vuruş."
        ],
        "takeaway": "Boşluklar sesleri art arda dizer. Virgüller sıraları üst üste koyar.",
        "metrics": [
          {
            "label": "Sıra",
            "value": "3"
          },
          {
            "label": "Döngü başına vuruş",
            "value": "10"
          },
          {
            "label": "Davul makinesi",
            "value": "TR909"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Varsayılan tempoda (döngü = 2 sn), s(\"bd sd, hh hh hh\") içindeki her hi-hat dilimi ne kadar sürer?",
        "options": [
          "Yaklaşık 0,67 sn: hat sırası 2 sn'lik döngüyü kendi 3 öğesine böler",
          "0,4 sn: beş ses döngüyü paylaşır",
          "1 sn: bd ve sd ile aynı",
          "Yaklaşık 0,33 sn: hat sırası döngünün yalnızca yarısını alır"
        ],
        "why": "Virgülün her iki tarafı da döngünün tamamını kendine alır. İki öğenin her biri 1 sn alır; üç öğenin her biri 2 sn ÷ 3 ≈ 0,67 sn alır."
      },
      {
        "q": "Mara s(\"bd*2, hh*4\") çalıyor. Hangi hi-hat'ler bir kick ile aynı anda başlar?",
        "options": [
          "1. ve 3. hat, 0 sn'de ve 1 sn'de",
          "2. ve 4. hat, 0,5 sn'de ve 1,5 sn'de",
          "Dört hat'in hepsi",
          "Hiçbiri: virgül önce kick sırasını, ardından hat sırasını çalar"
        ],
        "why": "İki sıra da 2 sn'lik döngüyü paylaşır. Kick'ler 0 sn'de ve 1 sn'de başlar; hat'ler 0, 0,5, 1 ve 1,5 sn'de. Birinci ve üçüncü hat kick'lerle çakışır."
      }
    ]
  },
  "dollar-sign-patterns": {
    "title": "$: her partiye kendi satırını verir",
    "summary": "Mara davulları, bası ve melodiyi üç satıra yazıyor ve yalnızca birini duyuyor. Başlarına $: koyunca üçü birlikte çalar, _$: ise birini silmeden susturur.",
    "nodes": {
      "editor": {
        "label": "Kod editörü",
        "sub": "üç satır",
        "tag": "REPL"
      },
      "drums": {
        "label": "Davullar",
        "sub": "yok sayılır",
        "tag": "pattern"
      },
      "bass": {
        "label": "Bas",
        "sub": "yok sayılır",
        "tag": "pattern"
      },
      "mel": {
        "label": "Melodi",
        "sub": "son satır: çalar",
        "tag": "pattern"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "yalnızca melodi",
        "tag": "ses"
      },
      "signs": {
        "label": "İki işaret",
        "sub": "$: çal · _$: sustur"
      }
    },
    "edges": {
      "e-d": "satır 1",
      "e-b": "satır 2",
      "e-m": "satır 3"
    },
    "steps": [
      {
        "title": "Üç satır, tek ses",
        "text": [
          "Mara davullarını, basını ve melodisini üç satıra yazıp Ctrl+Enter'a basıyor. Yalnızca piyano melodisini duyuyor.",
          "Bu, <b>son satır tuzağıdır</b>. Düz pattern'ler art arda geldiğinde Strudel yalnızca sonuncuyu çalar. Üstündeki iki satır atılır."
        ],
        "metrics": [
          {
            "label": "Yazılan satır",
            "value": "3"
          },
          {
            "label": "Duyulan satır",
            "value": "1"
          }
        ],
        "flows": [
          null,
          "melodi"
        ]
      },
      {
        "title": "Her satırın başına $:",
        "text": [
          "Her pattern'in başına <b>$:</b> koyuyor. Dolar işareti ve iki nokta Strudel'e şunu söyler: bunu da çal, diğerlerinin yanında.",
          "Artık üç pattern aynı anda çalışıyor. Aynı saati paylaşırlar, bu yüzden her biri döngüsüne aynı anda başlar."
        ],
        "takeaway": "Her parti için bir $:. O olmadan yalnızca son pattern çalar.",
        "subs": {
          "drums": "$: döngü başına 10 vuruş",
          "bass": "$: döngü başına 4 nota",
          "mel": "$: döngü başına 4 nota",
          "out": "üç partinin hepsi",
          "editor": "üç $: satırı"
        },
        "labels": {
          "e-d": "$:",
          "e-b": "$:",
          "e-m": "$:"
        },
        "metrics": [
          {
            "label": "Yazılan satır",
            "value": "3"
          },
          {
            "label": "Duyulan satır",
            "value": "3"
          }
        ],
        "flows": [
          "davullar",
          "bas",
          "melodi"
        ]
      },
      {
        "title": "_$: tek bir partiyi susturur",
        "text": [
          "Setinin ortasında Mara basın bir süreliğine çıkmasını istiyor. Başına bir alt çizgi yazıyor: <code>_$:</code>, ve Ctrl+Enter'a basıyor.",
          "Satır <b>susturuldu</b>. Kodu editörde duruyor, geri dönmeye hazır. Davullar ve melodi çalmaya devam ediyor."
        ],
        "subs": {
          "bass": "_$: susturuldu, silinmedi",
          "out": "davullar + melodi"
        },
        "labels": {
          "e-b": "_$:"
        },
        "metrics": [
          {
            "label": "Yazılan satır",
            "value": "3"
          },
          {
            "label": "Duyulan satır",
            "value": "2"
          }
        ],
        "flows": [
          "_$:",
          null,
          null
        ]
      },
      {
        "title": "Alt çizgiyi sil: bas geri geldi",
        "text": [
          "On altı döngü sonra, yani 32 sn sonra, alt çizgiyi silip Ctrl+Enter'a basıyor. Bas, diğerleriyle <b>aynı zamanlamada</b> geri gelir, çünkü bütün pattern'ler aynı saati izler.",
          "Bir karakter çıkar, bir karakter girer. Bir live coder gerilimi ve çözülmeyi böyle kurar."
        ],
        "subs": {
          "bass": "$: döngü başına 4 nota",
          "out": "üç partinin hepsi"
        },
        "labels": {
          "e-b": "$:"
        },
        "metrics": [
          {
            "label": "Susturulma süresi",
            "value": "16 döngü = 32 sn"
          },
          {
            "label": "Duyulan satır",
            "value": "3"
          }
        ],
        "flows": [
          "$:",
          "bas"
        ]
      },
      {
        "title": "Her parti için bir satır",
        "text": [
          "Bundan sonra Mara'nın parçası bir <code>$:</code> satırları listesidir: davullar, bas, melodi, sonra da akorlar. Her satır, tek başına değiştirebileceği ya da susturabileceği bir <b>partidir</b>.",
          "Bir satırı düzenler, Ctrl+Enter'a basar ve diğer partiler olduğu gibi çalmaya devam eder."
        ],
        "takeaway": "$: bir pattern'i diğerlerinin yanında çalar. _$: onu susturur ve kodu saklar.",
        "metrics": [
          {
            "label": "Parti",
            "value": "3"
          },
          {
            "label": "Birini susturmak",
            "value": "1 karakter"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir arkadaşın başlarına hiçbir şey koymadan iki satır yazıyor: s(\"bd*4\") ve altına note(\"c2 g2\"). Ctrl+Enter'dan sonra ne çalar?",
        "options": [
          "Yalnızca c2 ve g2 notaları: son pattern kazanır",
          "Yalnızca kick: ilk pattern kazanır",
          "İkisi de, kick ve notalar birlikte",
          "Hiçbir şey: $: olmadan iki pattern hatadır"
        ],
        "why": "$: olmadan yalnızca son pattern çalınır. İkisini de duymak için her satırın başına $: koy."
      },
      {
        "q": "Mara bir breakdown için davulların susmasını, sonra da tek tuşla geri gelmesini istiyor. En iyi hamle hangisi?",
        "options": [
          "Davul satırındaki $: işaretini _$: yapıp Ctrl+Enter'a basmak",
          "Davul satırını silip sonra yeniden yazmak",
          "Ctrl+. basmak, davullar dönmesi gerektiğinde de Ctrl+Enter'a basmak",
          "Metindeki her davul adının yerine ~ yazmak"
        ],
        "why": "_$: tek bir pattern'i susturur ve kodunu saklar, böylece tek tuş onu geri getirir. Ctrl+. bütün partileri durdururdu."
      }
    ]
  },
  "euclid-spreads-hits-evenly": {
    "title": "Yuvarlak parantezler vuruşları eşit dağıtır",
    "summary": "Mara bir ölçüde, köşeli duyulmayan üç kick istiyor. bd(3,8) onun yerine 3 vuruşu 8 adıma dağıtır ve tek bir sayıyı değiştirmek yeni bir ritim verir.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd ~ ~ bd ~ ~ bd ~\""
      },
      "a1": {
        "label": "bd",
        "sub": "adım 1"
      },
      "a2": {
        "label": "~",
        "sub": "adım 2"
      },
      "a3": {
        "label": "~",
        "sub": "adım 3"
      },
      "a4": {
        "label": "bd",
        "sub": "adım 4"
      },
      "a5": {
        "label": "~",
        "sub": "adım 5"
      },
      "a6": {
        "label": "~",
        "sub": "adım 6"
      },
      "a7": {
        "label": "bd",
        "sub": "adım 7"
      },
      "a8": {
        "label": "~",
        "sub": "adım 8"
      },
      "b1": {
        "label": "hh",
        "sub": "adım 1"
      },
      "b2": {
        "label": "~",
        "sub": "adım 2"
      },
      "b3": {
        "label": "hh",
        "sub": "adım 3"
      },
      "b4": {
        "label": "hh",
        "sub": "adım 4"
      },
      "b5": {
        "label": "~",
        "sub": "adım 5"
      },
      "b6": {
        "label": "hh",
        "sub": "adım 6"
      },
      "b7": {
        "label": "hh",
        "sub": "adım 7"
      },
      "b8": {
        "label": "~",
        "sub": "adım 8"
      },
      "names": {
        "label": "Eski ritimler, kısa adlar",
        "sub": "(3,8): tresillo · (5,8): cinquillo, ikisi de Küba'dan"
      }
    },
    "edges": {
      "g1": "3 adım",
      "g2": "3 adım"
    },
    "groups": {
      "ga": "kick · 0,25 sn'lik 8 adım",
      "gb": "hi-hat · 0,25 sn'lik 8 adım"
    },
    "steps": [
      {
        "title": "Üç kick, elle yazılmış",
        "text": [
          "Ölçü başına dört kick köşeli duyulur. Mara, beat öne doğru yaslansın diye aralıklı üç kick istiyor. Döngüyü 0,25 sn'lik 8 <b>adıma</b> bölüp her birini yazıyor.",
          "<code>\"bd ~ ~ bd ~ ~ bd ~\"</code> çalışır, ama susları sayması gerekir ve tek bir hata ritmi bozar."
        ],
        "metrics": [
          {
            "label": "Adım",
            "value": "8"
          },
          {
            "label": "Her adım",
            "value": "0,25 sn"
          },
          {
            "label": "Yazılan öğe",
            "value": "8"
          }
        ]
      },
      {
        "title": "bd(3,8) aynı şeyi yazar",
        "text": [
          "Bir sesten sonraki yuvarlak parantezler bir <b>Öklid ritmi</b> kurar. İlk sayı kaç vuruş olduğunu, ikincisi kaç adım olduğunu söyler.",
          "<code>bd(3,8)</code> şu demektir: 8 adıma dağıtılmış 3 kick. Susları Strudel yerleştirir. Sonuç, onun elle yazdığı pattern'dir."
        ],
        "subs": {
          "pat": "\"bd(3,8)\""
        },
        "metrics": [
          {
            "label": "Vuruş",
            "value": "3"
          },
          {
            "label": "Adım",
            "value": "8"
          },
          {
            "label": "Her adım",
            "value": "0,25 sn"
          }
        ]
      },
      {
        "title": "3, 8'e ne kadar eşit dağılabilirse",
        "text": [
          "Sekiz adım üç eşit parçaya bölünemez. Bu yüzden vuruşlar <b>olabildiğince eşit</b> dağıtılır: aralıklar 3 adım, 3 adım ve 2 adımdır.",
          "Kick'ler 0 sn, 0,75 sn ve 1,5 sn'de başlar. Ritmi öne doğru iten şey o kısa son aralıktır."
        ],
        "takeaway": "x(vuruş, adım): vuruşlar adımlara olabildiğince eşit dağıtılır.",
        "subs": {
          "a1": "0 sn'de",
          "a4": "0,75 sn'de",
          "a7": "1,5 sn'de"
        },
        "metrics": [
          {
            "label": "Aralıklar",
            "value": "3 + 3 + 2 adım"
          },
          {
            "label": "Saniye olarak",
            "value": "0,75 + 0,75 + 0,5"
          }
        ]
      },
      {
        "title": "Bir sayıyı değiştir, yeni bir ritim al",
        "text": [
          "Hi-hat için bir virgül ve <code>hh(5,8)</code> ekliyor: aynı 8 adıma 5 vuruş. Bunlar 1, 3, 4, 6 ve 7. adımlara düşer.",
          "İki sıra da 0,25 sn'lik aynı <b>adım ızgarasını</b> kullanır, bu yüzden kick ve hat birbirine kilitlenir. Her kick'in üstünde bir hat vardır."
        ],
        "subs": {
          "pat": "\"bd(3,8), hh(5,8)\""
        },
        "metrics": [
          {
            "label": "Kick",
            "value": "8 adımın 3'ü"
          },
          {
            "label": "Hi-hat",
            "value": "8 adımın 5'i"
          },
          {
            "label": "Döngü başına vuruş",
            "value": "8"
          }
        ]
      },
      {
        "title": "Kısa bir yazım, pek çok klasik ritim",
        "text": [
          "Bu pattern'ler bilgisayarlardan çok daha eskidir. Sekizde üç, Küba'nın <b>tresillo</b>'sudur; sekizde beş ise cinquillo'dur.",
          "Dünyanın dört bir yanından pek çok geleneksel ritim, belli sayıda adıma eşit dağıtılmış belli sayıda vuruş çıkar. Mara iki sayıyı değiştirerek onları deneyebilir."
        ],
        "takeaway": "Kaç vuruş ve kaç adım olacağını seç. Aralıkları Strudel senin için ayarlar.",
        "metrics": [
          {
            "label": "(3,8)",
            "value": "tresillo"
          },
          {
            "label": "(5,8)",
            "value": "cinquillo"
          },
          {
            "label": "Yazılan sayı",
            "value": "ritim başına 2"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Varsayılan tempoda (döngü = 2 sn), s(\"cp(2,8)\") içindeki iki clap ne zaman başlar?",
        "options": [
          "0 sn'de ve 1 sn'de: 1. ve 5. adımlar, olabildiğince uzak",
          "0 sn'de ve 0,25 sn'de: ilk iki adım",
          "0,5 sn'de ve 1,5 sn'de: 2. ve 4. vuruşlarda",
          "0 sn'de ve 2 sn'de: her döngü sınırında bir tane"
        ],
        "why": "8 adıma eşit dağıtılmış iki vuruşun arası 4 adımdır. Her adım 0,25 sn'dir, yani clap'ler 0 sn'de ve 1 sn'de başlar."
      },
      {
        "q": "Hangi pattern'in kick'leri s(\"bd(4,8)\") ile aynı anlardadır?",
        "options": [
          "s(\"bd*4\"): her 0,5 sn'de bir kick",
          "s(\"bd*8\"): her adımda bir kick",
          "s(\"bd(3,8)\"), sonuna bir kick daha eklenmiş hali",
          "s(\"[bd bd bd bd] ~\"): ilk yarıda dört kick"
        ],
        "why": "8 adıma eşit dağıtılmış dört vuruş her ikinci adıma düşer: 0, 0,5, 1 ve 1,5 sn. Bu, dört eşit kick ile aynı zamanlamadır."
      }
    ]
  }
});
