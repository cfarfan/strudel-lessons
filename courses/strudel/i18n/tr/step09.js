// Türkçe: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "a-signal-is-a-moving-knob": {
    "title": "Sinyal, kendi kendine dönen bir düğmedir",
    "summary": "Mara'nın sekiz hi-hat'inin hepsi aynı ses düzeyinde vuruyor. Tek bir kelime, saw, ses düğmesini onun yerine çevirir: her vuruş düğmeyi başladığı anda okur.",
    "nodes": {
      "pat": {
        "label": "Hi-hat'ler",
        "sub": "s(\"hh*8\").gain(.5)",
        "tag": "pattern"
      },
      "sig": {
        "label": "Sinyal",
        "sub": "saw: her 2 sn'de 0 → 1",
        "tag": "sinyal"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "8 eşit vuruş",
        "tag": "ses"
      },
      "h0": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0 sn"
      },
      "h1": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,25 sn"
      },
      "h2": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,5 sn"
      },
      "h3": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "0,75 sn"
      },
      "h4": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1 sn"
      },
      "h5": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,25 sn"
      },
      "h6": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,5 sn"
      },
      "h7": {
        "label": "hh",
        "sub": "gain 0,5",
        "tag": "1,75 sn"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "bir döngü = 2 sn · her vuruş başlangıç zamanıyla"
    },
    "steps": [
      {
        "title": "Sekiz vuruş, hepsi aynı",
        "text": [
          "Mara'nın hi-hat'leri döngü başına 8 kez çalıyor, her 0,25 sn'de bir. <code>.gain(.5)</code> ile her vuruşun ses düzeyi aynı. Makine gibi duyuluyor.",
          "Kısıktan güre doğru büyümelerini istiyor. 8 sayı yazmak işe yarardı, ama daha kısa bir yol var: <b>hareket eden bir değer</b>."
        ],
        "metrics": [
          {
            "label": "Döngü başına vuruş",
            "value": "8"
          },
          {
            "label": "Gain",
            "value": "her seferinde 0,5"
          }
        ],
        "flows": [
          "hh"
        ]
      },
      {
        "title": "saw: 0'dan 1'e bir rampa",
        "text": [
          "Strudel'de <b>sinyal</b> denen hazır hareketli değerler vardır. Bunlardan biri <code>saw</code>'dır: bir döngü boyunca 0'dan 1'e düzenli tırmanır, 0'a geri düşer ve yeniden tırmanır.",
          "Görünmez bir elin her 2 sn'de eşit hızla çevirdiği bir ses düğmesi düşün. Tırnağı yoktur: bir addır, mini-notasyon değil."
        ],
        "metrics": [
          {
            "label": "0 sn'de",
            "value": "0"
          },
          {
            "label": "1 sn'de",
            "value": "0,5"
          },
          {
            "label": "2 sn'den hemen önce",
            "value": "neredeyse 1"
          }
        ]
      },
      {
        "title": "Her vuruş düğmeyi başlarken okur",
        "text": [
          "Mara <code>.gain(saw)</code> yazıyor. Bir sinyal kendi başına ne ses ne de vuruş üretir. Her hi-hat onu bir kez, vuruşun başladığı anda <b>okur</b>.",
          "İlk vuruş 0 sn'de başlar ve 0 okur. Beşincisi 1 sn'de, rampanın yarısında başlar: 0,5. Sonuncusu 1,75 sn'de başlar: 0,875."
        ],
        "takeaway": "Bir sinyalin olayı yoktur. Her olay onu kendi başlangıç anında okur.",
        "subs": {
          "pat": "s(\"hh*8\").gain(saw)",
          "h0": "0",
          "h1": "0,125",
          "h2": "0,25",
          "h3": "0,375",
          "h4": "0,5",
          "h5": "0,625",
          "h6": "0,75",
          "h7": "0,875"
        },
        "metrics": [
          {
            "label": "Vuruş 1",
            "value": "0"
          },
          {
            "label": "Vuruş 5",
            "value": "0,5"
          },
          {
            "label": "Vuruş 8",
            "value": "0,875"
          }
        ]
      },
      {
        "title": "Kısıktan güre, her döngüde",
        "text": [
          "Hi-hat'ler artık kabarıyor: her vuruş bir öncekinden 0,125 daha gür ve 2 sn sonra rampa yeniden başlıyor. Gain'i 0 olan ilk vuruş sessiz.",
          "Hiçbir vuruş 1'e ulaşmaz, çünkü hiçbir vuruş rampanın en sonunda başlamaz. Bu kabarış, tek kelimeyle yazılmış bir <b>crescendo</b>'dur."
        ],
        "subs": {
          "out": "kısıktan güre"
        },
        "metrics": [
          {
            "label": "Vuruşlar arası adım",
            "value": "1 / 8 = 0,125"
          },
          {
            "label": "En gür vuruş",
            "value": "0,875"
          }
        ],
        "flows": [
          "kısık",
          "gür"
        ]
      },
      {
        "title": "Başka sinyaller, başka hareketler",
        "text": [
          "Tek bir kelimeyi değiştir, düğme başka türlü hareket eder. <code>sine</code> yukarı aşağı süzülür: 8 okuması 0,5'te başlar, üçüncü vuruşta 1'de tepe yapar, yedincide 0'a dokunur.",
          "<code>tri</code> düz çizgilerle çıkıp iner, <code>square</code> 0 ile 1 arasında sıçrar, <code>perlin</code> ise rastgele ama yumuşakça dolaşır. Her biri farklı bir hareket <b>şeklidir</b>."
        ],
        "takeaway": "Sayının gittiği her yere sinyal de gidebilir: o zaman sayı zaman içinde hareket eder.",
        "subs": {
          "pat": "s(\"hh*8\").gain(sine)",
          "sig": "sine: yukarı, aşağı, yukarı",
          "out": "yumuşak bir dalga",
          "h0": "0,5",
          "h1": "0,85",
          "h2": "1",
          "h3": "0,85",
          "h4": "0,5",
          "h5": "0,15",
          "h6": "0",
          "h7": "0,15"
        },
        "metrics": [
          {
            "label": "vuruş 1'de sine",
            "value": "0,5"
          },
          {
            "label": "vuruş 3'te",
            "value": "1"
          },
          {
            "label": "vuruş 7'de",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "s(\"hh*4\").gain(saw) içindeki dört vuruş hangi gain değerlerini alır?",
        "options": [
          "0; 0,25; 0,5; 0,75",
          "0,25; 0,5; 0,75; 1",
          "0; 0,33; 0,67; 1",
          "0,5; 0,5; 0,5; 0,5"
        ],
        "why": "Her vuruş rampayı kendi başlangıcında okur: döngünün 0, 1/4, 2/4 ve 3/4'ünde. Hiçbir vuruş sonda başlamaz, yani hiçbiri 1 okumaz."
      },
      {
        "q": "sine döngünün başında 0,5, çeyreğinde 1, yarısında 0,5 ve dörtte üçünde 0'dır. s(\"hh*4\").gain(sine) içinde hangi vuruş sessizdir?",
        "options": [
          "Dördüncü",
          "Birinci",
          "Üçüncü",
          "Hiçbiri"
        ],
        "why": "Dört vuruş döngünün 0, 1/4, 1/2 ve 3/4'ünde başlar ve 0,5; 1; 0,5 ve 0 okur. Gain 0 sessizliktir, yani dördüncü vuruş duyulmaz."
      }
    ]
  },
  "range-and-slow-aim-the-signal": {
    "title": "range ne kadar uzağa, slow ne kadar süre",
    "summary": "Mara bas filtresine bir sine koyuyor ve hiçbir şey duymuyor. İki küçük fonksiyon sinyali hedefe yöneltir: range ona işe yarar sayılar verir, slow tek bir süpürmeyi 8 saniyeye yayar.",
    "nodes": {
      "sig": {
        "label": "sine",
        "sub": "2 sn'de 0 ile 1 arası",
        "tag": "sinyal"
      },
      "range": {
        "label": ".range(400, 2000)",
        "sub": "0 → 400, 1 → 2000",
        "tag": "fonksiyon"
      },
      "slow": {
        "label": ".slow(4)",
        "sub": "4× yavaş",
        "tag": "fonksiyon"
      },
      "lpf": {
        "label": "Bas filtresi",
        "sub": "cutoff: 0 ile 1 Hz arası",
        "tag": "efekt"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "sessizlik",
        "tag": "ses"
      },
      "q0": {
        "label": "başlangıç",
        "sub": "0 sn · 1200 Hz"
      },
      "q1": {
        "label": "1/4",
        "sub": "0,5 sn · 2000 Hz"
      },
      "q2": {
        "label": "1/2",
        "sub": "1 sn · 1200 Hz"
      },
      "q3": {
        "label": "3/4",
        "sub": "1,5 sn · 400 Hz"
      }
    },
    "edges": {},
    "groups": {
      "sweep": "sine'ın tek bir süpürmesi, dört anda okunmuş"
    },
    "steps": [
      {
        "title": "Tuzak: sine'ı doğrudan filtreye vermek",
        "text": [
          "Mara bas filtresinin kendi kendine açılıp kapanmasını istiyor, o yüzden <code>.lpf(sine)</code> yazıyor. Bas susuyor.",
          "Bir sinyal 0 ile 1 arasında hareket eder. Cutoff olarak bu 0 ile 1 Hz arası demektir ve neredeyse hiçbir şey o kadar pes değildir. Düğme dönüyor, ama yanlış sayı <b>aralığında</b>."
        ],
        "metrics": [
          {
            "label": "Sinyal",
            "value": "0 ile 1 arası"
          },
          {
            "label": "Cutoff",
            "value": "0 ile 1 Hz arası"
          },
          {
            "label": "Duyulan",
            "value": "hiçbir şey"
          }
        ],
        "flows": [
          "0 … 1",
          "hiçbir şey"
        ]
      },
      {
        "title": "range: düğme ne kadar yol alır",
        "text": [
          "<code>.range(400, 2000)</code> sinyali <b>yeniden ölçekler</b>: 0, 400 olur; 1 de 2000 olur. Ortası, yani 0,5, yolun yarısına düşer: 400 + 0,5 × 1600 = 1200.",
          "Artık cutoff 400 Hz (karanlık) ile 2000 Hz (parlak) arasında hareket ediyor ve bas geri geldi."
        ],
        "takeaway": "range(alt, üst), 0–1 aralığını efektin ihtiyaç duyduğu sayılara çevirir.",
        "subs": {
          "lpf": "400 ile 2000 Hz arası",
          "out": "karanlık ↔ parlak"
        },
        "metrics": [
          {
            "label": "0",
            "value": "400 Hz"
          },
          {
            "label": "0,5",
            "value": "1200 Hz"
          },
          {
            "label": "1",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "0,5",
          "1200 Hz",
          "bas"
        ]
      },
      {
        "title": "Döngü başına bir süpürme fazla hızlı",
        "text": [
          "Bir sine, döngü başına bir tam çıkış ve iniş yapar. 4 bas notasının her biri onu kendi başlangıcında okur: 1200, 2000, 1200, sonra 400 Hz.",
          "Bütün <b>süpürme</b>, parlağa çıkıp karanlığa dönüş, 2 sn'de biter. Sinirli bir titreme gibi duyulur, Mara ise yavaş bir yükseliş istiyor."
        ],
        "metrics": [
          {
            "label": "Bir süpürme",
            "value": "1 döngü = 2 sn"
          },
          {
            "label": "Süpürme başına nota",
            "value": "4"
          }
        ]
      },
      {
        "title": "slow: bir süpürme ne kadar sürer",
        "text": [
          "<code>.slow(4)</code> sinyali <b>uzatır</b>: bir süpürme artık 4 döngü, yani 8 sn sürer. Herhangi bir pattern'i yavaşlatan aynı fonksiyondur.",
          "2000 Hz'lik tepe 2 sn'de, en karanlık nokta 6 sn'de gelir. Bütün süpürme boyunca 16 bas notasının her biri düğmeyi okur, yani filtre 16 küçük adımla hareket eder."
        ],
        "subs": {
          "q0": "0 sn · 1200 Hz",
          "q1": "2 sn · 2000 Hz",
          "q2": "4 sn · 1200 Hz",
          "q3": "6 sn · 400 Hz"
        },
        "metrics": [
          {
            "label": "Bir süpürme",
            "value": "4 döngü = 8 sn"
          },
          {
            "label": "Süpürme başına nota",
            "value": "4 × 4 = 16"
          }
        ],
        "flows": [
          null,
          "yavaşça"
        ]
      },
      {
        "title": "Filtre kendi kendine nefes alır",
        "text": [
          "Bas artık her 8 sn'de, eller değmeden açılıp yeniden kapanıyor. 20 dakikalık bir set boyunca çalışırsa bu, Mara'nın hiç çalmak zorunda olmadığı 150 süpürme eder.",
          "Her sinyal aynı şekilde yöneltilebilir: bir şekil seç, ne kadar uzağa gideceğini <code>range</code> ile, ne kadar süreceğini <code>slow</code> ile ayarla. Eller değmeden olan bu harekete <b>modülasyon</b> denir."
        ],
        "takeaway": "sinyal.range(alt, üst).slow(döngü): ne hareket eder, ne kadar uzağa, ne kadar süre.",
        "subs": {
          "out": "nefes alan bas"
        },
        "metrics": [
          {
            "label": "Ne kadar uzağa",
            "value": "400–2000 Hz"
          },
          {
            "label": "Ne kadar süre",
            "value": "8 sn"
          },
          {
            "label": "20 dk'da süpürme",
            "value": "150"
          }
        ],
        "flows": [
          "0 … 1",
          null,
          "8 sn boyunca",
          "bas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara hi-hat'lerine .gain(sine.range(.4, .8)) yazıyor. Sine'ın 0,5'te olduğu bir anda gain kaçtır?",
        "options": [
          "0,6",
          "0,5",
          "0,4",
          "1,2"
        ],
        "why": "range, 0'ı alt sayıya, 1'i üst sayıya eşler. 0,4 ile 0,8'in tam ortası 0,4 + 0,5 × 0,4 = 0,6'dır."
      },
      {
        "q": "Hi-hat'ler hoparlörler arasında gezinsin diye .pan(sine.slow(8)) ekliyor. Bir döngü 2 sn sürüyor. Bir tam gidiş dönüş ne kadar sürer?",
        "options": [
          "16 sn",
          "8 sn",
          "4 sn",
          "2 sn"
        ],
        "why": "slow(8) sinyalin bir periyodunu 8 döngüye yayar ve 8 × 2 sn = 16 sn eder. Burada range gerekmez: pan zaten 0 ile 1 arası bekler."
      }
    ]
  }
});
