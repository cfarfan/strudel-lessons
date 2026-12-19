// Türkçe: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "play-change-stop": {
    "title": "Yaz, çal, değiştir, durdur",
    "summary": "Mara canlı setinden önce strudel.cc'yi açıyor ve bütün enstrümanı iki kısayolla öğreniyor: Ctrl+Enter kodu çalar ya da günceller, Ctrl+. durdurur.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "20 dakikalık set çalıyor"
      },
      "editor": {
        "label": "Kod editörü",
        "sub": "strudel.cc, tarayıcı sekmesinde",
        "tag": "REPL"
      },
      "pattern": {
        "label": "Pattern",
        "sub": "her döngüde bd, sonra sd"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "loop, sesli olarak",
        "tag": "ses"
      },
      "keys": {
        "label": "İki kısayol",
        "sub": "Ctrl+Enter: çal ya da güncelle · Ctrl+. : durdur"
      }
    },
    "edges": {
      "m-e": "yazar",
      "e-p": "Ctrl+Enter",
      "p-o": "tekrarlar"
    },
    "steps": [
      {
        "title": "Yazarak çaldığın bir enstrüman",
        "text": [
          "Mara bu akşam 20 dakikalık bir set çalıyor ve enstrümanı bir tarayıcı sekmesi: strudel.cc adresindeki <b>Strudel</b>. Kurulacak bir şey yok.",
          "Tek bir satır yazıyor: <code>s(\"bd sd\")</code>. <code>bd</code> bir kick, <code>sd</code> bir snare. Henüz hiçbir şey duyulmuyor."
        ],
        "metrics": [
          {
            "label": "Kurulacak",
            "value": "hiçbir şey"
          },
          {
            "label": "Set",
            "value": "20 dk"
          }
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Ctrl+Enter: metin bir pattern olur",
        "text": [
          "Ctrl+Enter'a basıyor. Strudel satırı okuyor ve ondan bir <b>pattern</b> kuruyor: bir kick, sonra bir snare, tekrar tekrar.",
          "Metin yalnızca bir tariftir. Çalan şey pattern'dir."
        ],
        "flows": [
          "s(\"bd sd\")"
        ]
      },
      {
        "title": "Pattern kendi kendine tekrarlar",
        "text": [
          "Hoparlörler kick, snare, kick, snare çalıyor. Pattern'in bir kez baştan sona çalınması bir <b>döngü</b>dür ve 2 saniye sürer.",
          "Mara'nın elleri serbest: o değiştirene ya da durdurana kadar loop devam eder."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Döngü başına ses",
            "value": "2"
          }
        ],
        "flows": [
          "bd",
          "sd"
        ]
      },
      {
        "title": "Çalarken metni değiştir",
        "text": [
          "Satırı <code>s(\"bd sd cp hh\")</code> olarak düzenliyor, bir clap ve bir hi-hat ekliyor, sonra yine Ctrl+Enter'a basıyor.",
          "Müzik durup yeniden başlamıyor. Yeni pattern, eskisiyle aynı zamanlamada, neredeyse anında devralıyor. İşte bu <b>live coding</b>."
        ],
        "takeaway": "Düzenle, Ctrl+Enter, dinle. Loop'un hiç durması gerekmez.",
        "subs": {
          "pattern": "her döngüde bd, sd, cp, hh"
        },
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Döngü başına ses",
            "value": "4"
          }
        ],
        "flows": [
          "yeni satır",
          "bd sd cp hh"
        ]
      },
      {
        "title": "Ctrl+. kapatma düğmesidir",
        "text": [
          "Her şeyi durdurmak için <b>Ctrl+.</b> (Ctrl ve nokta tuşu) basıyor. Anında sessizlik.",
          "Bütün enstrüman bu kadar: yaz, duymak için Ctrl+Enter, durdurmak için Ctrl+. Bu kurstaki geri kalan her şey ne yazacağınla ilgili."
        ],
        "takeaway": "Ctrl+Enter çalar ya da günceller. Ctrl+. durdurur.",
        "subs": {
          "out": "sessizlik"
        }
      }
    ],
    "quiz": [
      {
        "q": "Mara'nın loop'u çalıyor. Editörde \"bd sd\" yerine \"bd sd hh\" yazıyor ve bekliyor. Ne duyar?",
        "options": [
          "Ctrl+Enter'a basana kadar eski loop'u, hiç değişmeden",
          "Yeni loop'u, çünkü Strudel metni o yazarken okur",
          "Sessizlik, çünkü düzenlemek sesi durdurur",
          "Eski ve yeni loop'u üst üste"
        ],
        "why": "Metin yalnızca bir tariftir. Strudel ondan yeni bir pattern'i sen Ctrl+Enter'a basınca kurar, daha önce değil."
      },
      {
        "q": "Setin ortasında bir pattern kötü duyuluyor ve Mara hemen şimdi sessizlik istiyor. Neye basar?",
        "options": [
          "Ctrl+.",
          "Ctrl+Enter",
          "Escape",
          "Ctrl+Z"
        ],
        "why": "Ctrl+. bütün sesi durdurur. Ctrl+Enter kodu yeniden çalardı."
      }
    ]
  },
  "anatomy-of-a-line": {
    "title": "Bir satır nelerden oluşur",
    "summary": "Mara davul satırını parçalarına ayırıyor: bir fonksiyon adı, tırnak içinde bir ritim ve her sese bir ayar ekleyen zincirlenmiş bir metot.",
    "nodes": {
      "fn": {
        "label": "s( … )",
        "sub": "bir fonksiyon adı",
        "tag": "fonksiyon"
      },
      "str": {
        "label": "\"bd hh sd hh\"",
        "sub": "çift tırnak içinde metin",
        "tag": "pattern"
      },
      "quotes": {
        "label": "İki çeşit tırnak",
        "sub": "\"çift\": bir pattern · 'tek': düz metin"
      },
      "c1": {
        "label": "bd",
        "sub": "s: bd"
      },
      "c2": {
        "label": "hh",
        "sub": "s: hh"
      },
      "c3": {
        "label": "sd",
        "sub": "s: sd"
      },
      "c4": {
        "label": "hh",
        "sub": "s: hh"
      },
      "bank": {
        "label": ".bank(\"RolandTR909\")",
        "sub": "zincirlenmiş bir metot",
        "tag": "fonksiyon"
      }
    },
    "edges": {
      "f-s": "okur"
    },
    "steps": [
      {
        "title": "Bir satır, üç parça",
        "text": [
          "Mara'nın davul satırı <code>s(\"bd hh sd hh\").bank(\"RolandTR909\")</code>. Tek bir uzun kelime gibi görünür ama üç parçası vardır.",
          "Bir ad, tırnak içinde bir metin ve noktayla başlayan ikinci bir ad. <b>Strudel kodunun</b> neredeyse her satırı bu biçimdedir."
        ],
        "metrics": [
          {
            "label": "Parça",
            "value": "3"
          }
        ]
      },
      {
        "title": "s bir fonksiyondur",
        "text": [
          "<code>s</code>, sound (ses) kelimesinin kısaltmasıdır. Bir <b>fonksiyondur</b>: yuvarlak parantezlerinin içindekini alıp onunla tek bir iş yapan, adı olan bir araç.",
          "<code>s</code> fonksiyonunun işi hangi seslerin çalacağını seçmektir."
        ],
        "flows": [
          "hangi sesler?"
        ]
      },
      {
        "title": "Tırnakların içinde küçük bir ritim dili var",
        "text": [
          "Çift tırnak içindeki metin <b>mini-notasyondur</b>, ritim için küçük bir dil. Boşlukla ayrılmış dört ad, art arda çalan dört ses olur.",
          "2 saniyelik tek bir döngüyü paylaşırlar, yani her sese 0,5 sn düşer. Her biri tek bir ayar taşır: adını."
        ],
        "metrics": [
          {
            "label": "Ses",
            "value": "4"
          },
          {
            "label": "Her biri",
            "value": "0,5 sn"
          },
          {
            "label": "Ses başına ayar",
            "value": "1"
          }
        ],
        "flows": [
          "bd",
          "hh",
          "sd",
          "hh"
        ]
      },
      {
        "title": "Nokta bir ayar daha ekler",
        "text": [
          "Nokta, ikinci bir fonksiyonu birincinin arkasına yapıştırır. Buna <b>zincirleme</b> denir. <code>.bank(\"RolandTR909\")</code>, pattern'deki her sese bir ayar ekler: davul makinesi.",
          "Ritim aynı kalır: yine dört ses, her biri 0,5 sn. Artık her ses iki ayar taşır."
        ],
        "takeaway": "İlk fonksiyon ritmi belirler. Ondan sonraki her .metot() her sese bir ayar ekler.",
        "subs": {
          "c1": "s: bd, bank: RolandTR909",
          "c2": "s: hh, bank: RolandTR909",
          "c3": "s: sd, bank: RolandTR909",
          "c4": "s: hh, bank: RolandTR909"
        },
        "metrics": [
          {
            "label": "Ses",
            "value": "4"
          },
          {
            "label": "Her biri",
            "value": "0,5 sn"
          },
          {
            "label": "Ses başına ayar",
            "value": "2"
          }
        ],
        "flows": [
          "bank",
          null,
          null,
          null
        ]
      },
      {
        "title": "Çift tırnak mı, tek tırnak mı",
        "text": [
          "Bir ayrıntı yeni başlayanları yanıltır. Çift tırnak içindeki metin pattern olarak okunur. Tek tırnak içindeki metin <b>düz bir string</b>dir: Strudel onu olduğu gibi alır, içinde ritim aramaz.",
          "Yani <code>s('bd hh sd hh')</code> uzun, tuhaf adlı tek bir ses ister ve hiçbir şey çalmaz."
        ],
        "takeaway": "Fonksiyon, çift tırnak içinde pattern, sonra zincirlenmiş metotlar. Her Strudel satırını bu sırayla oku."
      }
    ],
    "quiz": [
      {
        "q": "Mara s(\"bd sd\").gain(0.5) yazıyor. Bir döngüde kaç ses çalar ve .gain(0.5) ne yapar?",
        "options": [
          "2 ses; her biri gain 0,5 ayarını alır",
          "3 ses: bd, sd ve gain'in ürettiği üçüncü bir ses",
          "2 ses, ama yalnızca sonuncusu, sd, gain 0,5 alır",
          "1 ses, çünkü gain, s'nin ürettiğinin yerine geçer"
        ],
        "why": "Kaç ses olacağına ilk fonksiyon ve pattern'i karar verir. Zincirlenmiş bir metot her birine bir ayar ekler."
      },
      {
        "q": "Bir arkadaşın tek tırnakla s('bd hh') yazıyor ve hiçbir şey duymuyor. Neden?",
        "options": [
          "Tek tırnak düz metin üretir; Strudel \"bd hh\" adlı tek bir ses arar ve onu ikiye bölmez",
          "Tek tırnak, Ctrl+Enter'a iki kez basana kadar pattern'i susturur",
          "Bir pattern'in çalması için en az dört ses gerekir",
          "s fonksiyonu yalnızca .bank() ile birlikte çalışır"
        ],
        "why": "Yalnızca çift tırnaklı metin mini-notasyon olarak okunur. Tek tırnaklı metin değişmeden aktarılır."
      }
    ]
  }
});
