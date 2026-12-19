// Türkçe: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "lpf-closes-the-door": {
    "title": "Low-pass filtre tizlere kapıyı kapatır",
    "summary": "Mara'nın sawtooth bası fazla vızıltılı. Tek bir sayı, bir low-pass filtrenin cutoff'u, tizlerin ne kadarının geçeceğine karar verir: boğuktan parlağa.",
    "nodes": {
      "osc": {
        "label": "Sawtooth bas",
        "sub": "bir sürü üst ton",
        "tag": "synth"
      },
      "lpf": {
        "label": "Low-pass filtre",
        "sub": "cutoff: 800 Hz",
        "tag": "efekt"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "parlak ve vızıltılı",
        "tag": "ses"
      },
      "f1": {
        "label": "0–200",
        "sub": "gür"
      },
      "f2": {
        "label": "200–400",
        "sub": "gür"
      },
      "f3": {
        "label": "400–800",
        "sub": "gür"
      },
      "f4": {
        "label": "800–2000",
        "sub": "gür"
      },
      "f5": {
        "label": "2000–5000",
        "sub": "gür"
      },
      "f6": {
        "label": "5000+",
        "sub": "gür"
      }
    },
    "edges": {},
    "groups": {
      "spec": "seste neler var, pesten tize (Hz)"
    },
    "steps": [
      {
        "title": "Bas fazla vızıltılı",
        "text": [
          "Mara'nın sawtooth bası pes notalar çalıyor: c2 yaklaşık 65 Hz'dir. Ama bir sawtooth, notanın çok üstünde, binlerce Hz'e kadar çıkan üst tonlar da taşır.",
          "Vızıltı işte o tizlerdir. Pesten tize bütün aralığa sesin <b>spektrumu</b> denir. Şu an hepsi hoparlörlere ulaşıyor."
        ],
        "metrics": [
          {
            "label": "c2 notası",
            "value": "65 Hz"
          },
          {
            "label": "Üst tonlar",
            "value": "5000 Hz ve üstüne kadar"
          }
        ],
        "flows": [
          "pesler",
          "tizler"
        ]
      },
      {
        "title": ".lpf(800) pesleri geçirir",
        "text": [
          "<code>.lpf(800)</code> ekliyor, bir <b>low-pass filtre</b>. Pesler içinden geçer. 800 Hz'in üstündeki her şey kısılır, ne kadar tizse o kadar çok.",
          "Gürültülü bir odaya kapanan bir kapı gibidir: gümbürtü yine geçer, cızırtı içeride kalır."
        ],
        "takeaway": "Sayı, Hz cinsinden cutoff'tur: altı geçer, üstü söner.",
        "subs": {
          "out": "sıcak, daha az vızıltı",
          "f1": "geçer",
          "f2": "geçer",
          "f3": "geçer",
          "f4": "kısılır",
          "f5": "kısılır",
          "f6": "kısılır"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "800 Hz"
          },
          {
            "label": "Ses",
            "value": "sıcak"
          }
        ],
        "flows": [
          "pesler",
          "tizler",
          "pesler"
        ]
      },
      {
        "title": "200: kapı kapalı",
        "text": [
          "<b>Cutoff</b>'u 200'e indiriyor: <code>.lpf(200)</code>. Artık yalnızca en derin kısım geçiyor.",
          "Bas donuk, boğuk bir uğultuya dönüşüyor. Kapısı kapalı bir kulübün dışında durmak gibi: bası hissedersin, başka hiçbir şey duymazsın."
        ],
        "subs": {
          "lpf": "cutoff: 200 Hz",
          "out": "boğuk",
          "f2": "kısılır",
          "f3": "kısılır"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "200 Hz"
          },
          {
            "label": "Ses",
            "value": "boğuk"
          }
        ],
        "flows": [
          "derin pesler"
        ]
      },
      {
        "title": "5000: kapı ardına kadar açık",
        "text": [
          "Şimdi öbür yöne: <code>.lpf(5000)</code>. Neredeyse bütün spektrum geçer ve bas yine <b>parlaktır</b>, neredeyse hiç filtre yokmuş gibi vızıltılı.",
          "Düşük sayı, karanlık ses. Yüksek sayı, parlak ses. Mara sıcak bir bas için 800'e dönüyor."
        ],
        "subs": {
          "lpf": "cutoff: 5000 Hz",
          "out": "parlak",
          "f2": "geçer",
          "f3": "geçer",
          "f4": "geçer",
          "f5": "geçer"
        },
        "metrics": [
          {
            "label": "Cutoff",
            "value": "5000 Hz"
          },
          {
            "label": "Ses",
            "value": "parlak"
          }
        ],
        "flows": [
          "pesler",
          "tizler"
        ]
      },
      {
        "title": "Cutoff bir pattern olabilir",
        "text": [
          "Sayı da mini-notasyon olabilir. <code>.lpf(\"&lt;400 2000&gt;\")</code> her döngüye bir cutoff verir: 400'de 2 sn karanlık, sonra 2000'de 2 sn daha parlak.",
          "Kapı her 4 sn'de kendi kendine açılıp kapanır. Bu, Mara'nın ilk <b>hareketli filtresi</b>, bir build-up'ın sesi."
        ],
        "takeaway": "Düşük cutoff = karanlık, yüksek cutoff = parlak ve cutoff zaman içinde değişebilir.",
        "subs": {
          "lpf": "400, sonra 2000 Hz",
          "out": "karanlık, sonra parlak",
          "f3": "bir var bir yok",
          "f4": "bir var bir yok",
          "f5": "kısılır"
        },
        "metrics": [
          {
            "label": "Döngü 1",
            "value": "400 Hz"
          },
          {
            "label": "Döngü 2",
            "value": "2000 Hz"
          },
          {
            "label": "Tekrar süresi",
            "value": "4 sn"
          }
        ],
        "flows": [
          "400",
          "2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara hi-hat'lerine .lpf(300) koyuyor: s(\"hh*8\").lpf(300). Bir hi-hat neredeyse tamamen tiz frekanslardan oluşur. Ne olur?",
        "options": [
          "Hi-hat'ler neredeyse kaybolur: seslerinin çok azı 300 Hz'in altındadır",
          "Hi-hat'ler daha parlak ve keskin olur",
          "Hiçbir şey değişmez, çünkü filtreler yalnızca synth'lerde çalışır",
          "Hi-hat'ler daha pes bir perdeden çalar"
        ],
        "why": "Low-pass filtre, cutoff'un üstünde olanı kısar. Neredeyse tamamı 300 Hz'in üstünde yaşayan bir sesten geriye çok az şey kalır. Filtreler sample'larda da synth'lerde de çalışır ve perdeyi değiştirmez."
      },
      {
        "q": "Basında .lpf(\"<300 3000>\") var ve bir döngü 2 sn sürüyor. Ne duyar?",
        "options": [
          "Boğuk bir döngü, sonra parlak bir döngü, sırayla",
          "Her döngünün içinde 300'den 3000 Hz'e yumuşak bir süpürme",
          "Her nota boğuk ile parlak arasında gidip gelir"
        ],
        "why": "Açılı parantezler döngü başına bir değer verir, yani cutoff 2 sn boyunca 300, sonraki 2 sn boyunca 3000'dir. Değişim bir sıçramadır, kayma değil."
      }
    ]
  },
  "effects-run-in-a-fixed-order": {
    "title": "Efektleri sen seçersin, sırayı Strudel seçer",
    "summary": "Mara basına üç efekt zincirliyor ve sıralarının önemli olup olmadığını merak ediyor. Önemli değil: Strudel onları hep kendi sırasıyla çalıştırır ve her efekt yalnızca bir kez kullanılabilir.",
    "nodes": {
      "ca": {
        "label": "Mara yazar",
        "sub": ".pan(0).lpf(800).gain(.8)",
        "tag": "REPL"
      },
      "card": {
        "label": "Tek bir notanın ayarları",
        "sub": "{ gain: 0.8, cutoff: 800, pan: 0 }",
        "tag": "değerler"
      },
      "cb": {
        "label": "Ters sırayla",
        "sub": ".gain(.8).lpf(800).pan(0)",
        "tag": "REPL"
      },
      "osc": {
        "label": "Bas",
        "sub": "sawtooth",
        "tag": "synth"
      },
      "gain": {
        "label": "gain",
        "sub": "0,8"
      },
      "lpf": {
        "label": "lpf",
        "sub": "800 Hz"
      },
      "dist": {
        "label": "distort",
        "sub": "kullanılmıyor"
      },
      "pan": {
        "label": "pan",
        "sub": "0 = sol"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "sol taraf",
        "tag": "ses"
      }
    },
    "edges": {},
    "groups": {
      "chain": "Strudel'in sırası"
    },
    "steps": [
      {
        "title": "Üç efekt, akla geldiği sırayla yazılmış",
        "text": [
          "Mara basını üç <b>efektle</b> biçimlendiriyor: <code>.pan(0)</code> onu sol hoparlöre gönderir, <code>.lpf(800)</code> vızıltıyı alır, <code>.gain(.8)</code> onu biraz kısar.",
          "Önce pan'i yazdı. Ses önce pan'den mi geçer? Başka bir sıra farklı mı duyulurdu?"
        ],
        "metrics": [
          {
            "label": "Efekt",
            "value": "3"
          },
          {
            "label": "Yazılan sıra",
            "value": "pan, lpf, gain"
          }
        ],
        "flows": [
          "hangi sıra?"
        ]
      },
      {
        "title": "Strudel'in kendi sırası var",
        "text": [
          "Hayır. Strudel'in içinde efektler sabit bir sırada dizilidir, buna <b>sinyal zinciri</b> denir ve her ses onu soldan sağa yürür: önce gain, sonra lpf, sona doğru da pan.",
          "İstemediği efektler, distort gibi, atlanır."
        ],
        "metrics": [
          {
            "label": "Yazılan sıra",
            "value": "pan, lpf, gain"
          },
          {
            "label": "Çalınan sıra",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "bas",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Tersten yazılınca da aynı duyulur",
        "text": [
          "Ters sırayı deniyor: <code>.gain(.8).lpf(800).pan(0)</code>. İki satır da aynı zincire, aynı yerden girer.",
          "İki sürüm kulağa <b>birebir aynıdır</b>. Efektleri en rahat okunan sırayla yazabilir."
        ],
        "takeaway": "Efektleri yazdığın sıra sesi değiştirmez.",
        "metrics": [
          {
            "label": "Sürüm 1",
            "value": "gain, lpf, pan"
          },
          {
            "label": "Sürüm 2",
            "value": "gain, lpf, pan"
          }
        ],
        "flows": [
          "pan, lpf, gain",
          "gain, lpf, pan"
        ]
      },
      {
        "title": "Neden: her çağrı yalnızca bir değer doldurur",
        "text": [
          "<code>.lpf(800)</code> o anda hiçbir şeyi filtrelemez. Notanın üstüne tek bir <b>ayar</b> yazar: cutoff = 800. <code>.gain(.8)</code> gain = 0,8 yazar ve böyle devam eder.",
          "Tek bir karttaki üç ayar, hangi sırayla yazılırsa yazılsın aynı karttır. Zincir kartı sonra, kendi sırasıyla okur."
        ],
        "metrics": [
          {
            "label": "Notadaki ayar",
            "value": "3"
          },
          {
            "label": "Efekt başına yer",
            "value": "1"
          }
        ],
        "flows": [
          "3 değer",
          "3 değer",
          "cutoff 800"
        ]
      },
      {
        "title": "Tuzak: ikinci lpf birincinin yerine geçer",
        "text": [
          "Mara filtrelemek, distort etmek, sonra yine filtrelemek istiyor: <code>.lpf(200).distort(3).lpf(2000)</code>. Ama notada cutoff için yalnızca <b>tek bir yer</b> var.",
          "2000, 200'ün üstüne yazılır. Zincir bir kez, 2000 Hz'de filtreler, sonra distort eder. Her efekt pattern başına bir kez çalışır."
        ],
        "takeaway": "Efektleri ve değerlerini sen seçersin. Sırayı Strudel sabitler ve her efekt bir kez sayılır.",
        "subs": {
          "ca": "lpf 200, distort 3, lpf 2000",
          "card": "{ cutoff: 2000, distort: 3 }",
          "lpf": "2000 Hz",
          "dist": "3",
          "gain": "kullanılmıyor",
          "pan": "kullanılmıyor",
          "out": "tek filtre"
        },
        "metrics": [
          {
            "label": ".lpf(200)",
            "value": "üstüne yazıldı"
          },
          {
            "label": "Uygulanan filtre",
            "value": "1, 2 değil"
          }
        ],
        "flows": [
          "200, 2000",
          "cutoff 2000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "s(\"hh*8\").pan(1).gain(.5) ile s(\"hh*8\").gain(.5).pan(1) kulağa farklı mıdır?",
        "options": [
          "Hayır: Strudel ikisinde de gain'i pan'den önce uygular",
          "Evet: ilki sesi kısmadan önce pan yapar",
          "Evet: yalnızca en son yazılan efekt uygulanır"
        ],
        "why": "Her çağrı olayın üstüne yalnızca bir değer kaydeder. Sinyal zinciri sonra kendi sabit sırasıyla çalışır; orada gain, pan'den önce gelir."
      },
      {
        "q": "Mara s(\"bd*4\").gain(.5).gain(1) yazıyor. Kick ne kadar gür?",
        "options": [
          "Gain 1: ikinci değer birincinin yerine geçer",
          "Gain 0,5: ilk değer kazanır",
          "Gain 1,5: iki değer toplanır"
        ],
        "why": "Efekt başına tek bir yer vardır. Aynı efekti bir pattern'de iki kez çağırmak önceki değerin üstüne yazar."
      }
    ]
  },
  "delay-and-reverb-share-an-orbit": {
    "title": "Delay ve reverb ortak odalardır",
    "summary": "Mara melodisine büyük bir salon, davullarına küçük bir oda veriyor ve biri kaybediyor: reverb ve delay, aynı orbit'teki bütün pattern'ler arasında paylaşılır.",
    "nodes": {
      "mel": {
        "label": "Melodi",
        "sub": ".room(.8).roomsize(8)",
        "tag": "pattern"
      },
      "drums": {
        "label": "Davullar",
        "sub": ".room(.2).roomsize(1)",
        "tag": "pattern"
      },
      "rev1": {
        "label": "Reverb",
        "sub": "boyut 8: büyük bir salon",
        "tag": "efekt"
      },
      "del1": {
        "label": "Delay",
        "sub": "yankılar",
        "tag": "efekt"
      },
      "rev2": {
        "label": "Reverb",
        "sub": "boyut 1: küçük bir oda",
        "tag": "efekt"
      },
      "del2": {
        "label": "Delay",
        "sub": "kullanıma açık",
        "tag": "efekt"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "melodi salonda",
        "tag": "ses"
      }
    },
    "edges": {},
    "groups": {
      "o1": "orbit 1 (varsayılan)",
      "o2": "orbit 2"
    },
    "steps": [
      {
        "title": "Melodi için büyük bir salon",
        "text": [
          "Mara piyano melodisinin havada süzülmesini istiyor. <code>.room(.8)</code> onu bir <b>reverb</b>'e, yani bir odanın sesine gönderir, <code>.roomsize(8)</code> ise o odayı büyük bir salon yapar.",
          "<code>.delay(.5)</code> onu bir de delay'e gönderir; delay onu yankılar halinde tekrarlar."
        ],
        "metrics": [
          {
            "label": "room",
            "value": "0.8"
          },
          {
            "label": "roomsize",
            "value": "8"
          },
          {
            "label": "delay",
            "value": "0.5"
          }
        ],
        "flows": [
          "gönder .8",
          "gönder .5",
          "salon",
          "yankılar"
        ]
      },
      {
        "title": "Pattern'in dışında yaşarlar",
        "text": [
          "Bir filtre tek bir pattern'e aittir. Reverb ve delay öyle değil: Strudel her birinden bir taneyi <b>orbit</b> denen bir kutuda tutar ve her pattern orbit 1'de başlar.",
          "Bir pattern yalnızca kendinden ne kadarını içeri göndereceğine karar verir: reverb'e 0,8, delay'e 0,5."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Üstündeki pattern",
            "value": "1"
          }
        ],
        "flows": [
          "gönder .8",
          "gönder .5"
        ]
      },
      {
        "title": "Davullar aynı odaya giriyor",
        "text": [
          "Davullar için Mara tersini istiyor: küçük, sıkı bir odadan bir tutam. <code>.room(.2).roomsize(1)</code> yazıyor.",
          "Davullar da orbit 1'de. Sesleri ve boyut 1 istekleri, melodinin kullandığı <b>aynı reverb</b>'e gider."
        ],
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "1 reverb + 1 delay"
          },
          {
            "label": "Üstündeki pattern",
            "value": "2"
          }
        ],
        "flows": [
          "boyut 8",
          "boyut 1"
        ]
      },
      {
        "title": "Tuzak: tek oda iki boyutta olamaz",
        "text": [
          "Ne kadar gönderileceği her pattern'in kendi seçimidir. Odanın boyutu öyle değil: tek bir reverb'in <b>tek bir boyutu</b> vardır.",
          "Melodi 8 istiyor, davullar 1 istiyor. İkisi birden alamaz ve sonuç öngörülemez: salon çökebilir ya da davullar içinde boğulabilir."
        ],
        "subs": {
          "rev1": "boyut 8 mi, boyut 1 mi?",
          "out": "biri kaybeder"
        },
        "metrics": [
          {
            "label": "İstenen boyutlar",
            "value": "8 ve 1"
          },
          {
            "label": "Reverb",
            "value": "1"
          }
        ],
        "flows": [
          "boyut 8",
          "boyut 1",
          "?"
        ]
      },
      {
        "title": ".orbit(2): kendilerine ait bir oda",
        "text": [
          "Mara davullara <code>.orbit(2)</code> ekliyor. Bu onları, <b>kendi reverb'i ve delay'i</b> olan ikinci bir orbit'e taşır.",
          "Artık melodi orbit 1'de 8 boyutlu salonunu koruyor, davullar da orbit 2'de 1 boyutlu küçük odalarını alıyor."
        ],
        "takeaway": "Orbit başına bir reverb ve bir delay. Farklı ayarlara farklı orbit'ler gerekir.",
        "subs": {
          "rev1": "boyut 8: büyük bir salon",
          "out": "salon + sıkı davullar",
          "drums": "artık .orbit(2) ile"
        },
        "metrics": [
          {
            "label": "Orbit 1",
            "value": "melodi, boyut 8"
          },
          {
            "label": "Orbit 2",
            "value": "davullar, boyut 1"
          }
        ],
        "flows": [
          "boyut 8",
          "boyut 1",
          "salon",
          "küçük oda"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara $: ile üç pattern çalıyor ve hiçbirinde .orbit() yok. Üçü de .room() kullanıyor. Kaç reverb çalışıyor?",
        "options": [
          "Bir tane, üçü de onu paylaşır",
          "Üç tane, pattern başına bir tane",
          "O .orbit(1) ekleyene kadar hiç"
        ],
        "why": "Her pattern orbit 1'de başlar ve bir orbit'in tam olarak bir reverb'i ve bir delay'i vardır. Üç pattern de aynısına gönderir."
      },
      {
        "q": "Basında .delay(\".5:.25\"), hi-hat'lerinde .delay(\".5:.125\") var: iki farklı yankı süresi. Yankılar yanlış duyuluyor. Bunu ne düzeltir?",
        "options": [
          "İki pattern'den birine .orbit(2) eklemek",
          "İkisinin de delay düzeyini 1'e çıkarmak",
          ".delay() çağrısını diğer efektlerden önce yazmak"
        ],
        "why": "İki pattern de orbit 1'in tek delay'ini paylaşır ve bir delay'in tek bir yankı süresi vardır. Pattern'lerden birini başka bir orbit'e taşımak ona kendi delay'ini verir."
      }
    ]
  }
});
