// Türkçe: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "note-names-and-numbers": {
    "title": "Harfler ve sayılar aynı tuşları adlandırır",
    "summary": "Mara'ya bir bas satırı lazım, o yüzden Strudel'de bir piyano tuşunu adlandırmanın iki yolunu öğreniyor: oktavıyla birlikte bir harf ya da bir sayı; +1 bir sonraki tuş, +12 bir oktav yukarısıdır.",
    "nodes": {
      "editor": {
        "label": "Kod editörü",
        "sub": "note(\"c3 eb3 g3\")",
        "tag": "REPL"
      },
      "n1": {
        "label": "c3",
        "sub": "0,67 sn"
      },
      "n2": {
        "label": "eb3",
        "sub": "0,67 sn"
      },
      "n3": {
        "label": "g3",
        "sub": "0,67 sn"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "üç perde",
        "tag": "ses"
      },
      "a3": {
        "label": "a3",
        "sub": "57 · 220 Hz"
      },
      "a4": {
        "label": "a4",
        "sub": "69 · 440 Hz"
      },
      "a5": {
        "label": "a5",
        "sub": "81 · 880 Hz"
      },
      "b1": {
        "label": "c2",
        "sub": "36"
      },
      "b2": {
        "label": "c3",
        "sub": "48"
      },
      "b3": {
        "label": "eb2",
        "sub": "39"
      },
      "b4": {
        "label": "g2",
        "sub": "43"
      },
      "rule": {
        "label": "Bir notayı okumak",
        "sub": "harf, sonra b (bemol) ya da # (diyez), sonra oktav"
      }
    },
    "edges": {
      "a-a": "+12",
      "a-b": "+12"
    },
    "groups": {
      "cyc": "bir döngü = 2 sn"
    },
    "steps": [
      {
        "title": "Bir bas satırına perde gerekir",
        "text": [
          "Mara'nın davulları çalıyor. Şimdi bir bas satırı istiyor, ama <code>bd</code> gibi bir davul adının seçilecek bir perdesi yok.",
          "<code>note(\"c3 eb3 g3\")</code> üç <b>nota</b> çalar: her biri piyanonun bir tuşudur. Üç nota 2 sn'lik döngüyü paylaşır, yani her biri yaklaşık 0,67 sn sürer."
        ],
        "metrics": [
          {
            "label": "Döngü başına nota",
            "value": "3"
          },
          {
            "label": "Her nota",
            "value": "0,67 sn"
          }
        ],
        "flows": [
          "c3 eb3 g3",
          "perde"
        ]
      },
      {
        "title": "Bir harf, sonra bir oktav",
        "text": [
          "Bir nota adı, a'dan g'ye bir harf ve ardından bir sayıdır: <b>oktav</b>, yani piyanoda ne kadar yukarıda olduğu. <code>c3</code>, 3. oktavdaki c'dir (do).",
          "Harften sonraki <code>b</code> bemol demektir, bir tuş aşağısı: <code>eb3</code> mi bemoldür. <code>#</code> ise diyez demektir, bir tuş yukarısı."
        ],
        "subs": {
          "n1": "do",
          "n2": "mi bemol",
          "n3": "sol"
        },
        "metrics": [
          {
            "label": "Oktav",
            "value": "3"
          },
          {
            "label": "eb",
            "value": "mi bemol"
          }
        ]
      },
      {
        "title": "Her tuşun bir de numarası var",
        "text": [
          "Aynı tuşların <b>MIDI numarası</b> denen numaraları vardır: c3 48'dir, eb3 51'dir, g3 55'tir. <code>note(\"48 51 55\")</code> tam olarak aynı üç notayı çalar.",
          "1 eklemek, siyah tuşlar dahil, bir sonraki piyano tuşuna geçer. c3'ten eb3'e 3 tuş vardır: 48 + 3 = 51."
        ],
        "takeaway": "Harfler ya da sayılar: aynı tuşlar için iki ad.",
        "subs": {
          "editor": "note(\"48 51 55\")",
          "n1": "48",
          "n2": "51",
          "n3": "55",
          "rule": "sayı + 1 = sonraki piyano tuşu, siyah tuşlar dahil"
        },
        "metrics": [
          {
            "label": "c3",
            "value": "48"
          },
          {
            "label": "eb3",
            "value": "48 + 3 = 51"
          },
          {
            "label": "g3",
            "value": "48 + 7 = 55"
          }
        ],
        "flows": [
          "48 51 55"
        ]
      },
      {
        "title": "+12 bir oktavdır: frekansın iki katı",
        "text": [
          "12 eklersen aynı harfe, bir oktav yukarıya varırsın. a3 notası 57 numaradır, a4 69, a5 81.",
          "Her nota, Hz (saniyedeki titreşim sayısı) ile sayılan bir <b>frekansı</b> olan bir titreşimdir. Bir oktav yukarısı onu ikiye katlar: 220 Hz, 440 Hz, 880 Hz."
        ],
        "subs": {
          "rule": "+12 = bir oktav yukarı = frekansın iki katı"
        },
        "metrics": [
          {
            "label": "a3",
            "value": "220 Hz"
          },
          {
            "label": "a4",
            "value": "440 Hz"
          },
          {
            "label": "a5",
            "value": "880 Hz"
          }
        ]
      },
      {
        "title": "Oktav yazılmadıysa 3. oktav demektir",
        "text": [
          "Mara tembellik edip <code>note(\"c eb g\")</code> yazıyor, oktavsız. Öncekiyle aynı duyuluyor.",
          "Tek başına bir harf <b>varsayılan oktavı</b> alır, o da 3'tür. Yani <code>c</code>, c3'tür, 48 numara. Oktavı yalnızca başka bir oktav istediğinde yazar."
        ],
        "subs": {
          "editor": "note(\"c eb g\")",
          "n1": "c = c3",
          "n2": "eb = eb3",
          "n3": "g = g3",
          "rule": "oktav yazılmadıysa = 3. oktav"
        },
        "flows": [
          "c eb g"
        ]
      },
      {
        "title": "Mara'nın bas satırı",
        "text": [
          "Bas aşağılarda yaşar, o yüzden Mara <code>note(\"c2 c3 eb2 g2\")</code> yazıyor. Dört nota, her biri 0,5 sn.",
          "İlk ikisi aynı harftir, aralarında bir oktav vardır: c2 36'dır, c3 48'dir, 12'lik bir sıçrama. Satıra zıplayan havasını bu <b>oktav sıçraması</b> verir."
        ],
        "takeaway": "Harf + oktav ya da bir sayı. +1 sonraki tuş, +12 bir oktav yukarısıdır.",
        "subs": {
          "editor": "note(\"c2 c3 eb2 g2\")",
          "out": "pes bir bas satırı",
          "rule": "c2 = 36, c3 = 48: aynı harf, arada 12 tuş"
        },
        "metrics": [
          {
            "label": "Döngü başına nota",
            "value": "4"
          },
          {
            "label": "Her nota",
            "value": "0,5 sn"
          }
        ],
        "flows": [
          "c2 c3 eb2 g2",
          "bas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir arkadaşı Mara'ya note(\"60 64 67\") satırını gönderiyor. Hangi harfler aynı üç notayı çalar?",
        "options": [
          "c4 e4 g4",
          "c3 e3 g3",
          "c5 e5 g5",
          "c4 eb4 g4"
        ],
        "why": "c3 48'dir ve +12 bir oktav yukarısıdır, yani 60, c4'tür. 64, c4'ün 4 tuş üstündedir (e4), 67 ise 7 tuş üstündedir (g4)."
      },
      {
        "q": "a3 notası 220 Hz'de titreşir. Bir oktav aşağıdaki a2'nin frekansı nedir?",
        "options": [
          "110 Hz",
          "208 Hz",
          "219 Hz",
          "440 Hz"
        ],
        "why": "Bir oktav yukarısı frekansı ikiye katlar, yani bir oktav aşağısı yarıya indirir: 220 / 2 = 110 Hz."
      }
    ]
  },
  "at-stretches-bang-repeats": {
    "title": "@ bir notayı uzatır, ! onu tekrarlar",
    "summary": "Mara kısa bir mi bemolden önce tek bir uzun c istiyor. Birbirine benzeyen üç karakter, @, ! ve *, aynı iki notadan ona üç farklı ritim verir.",
    "nodes": {
      "p0": {
        "label": "\"c eb\"",
        "sub": "eşit paylar",
        "tag": "pattern"
      },
      "z1": {
        "label": "c",
        "sub": "1 sn"
      },
      "z2": {
        "label": "eb",
        "sub": "1 sn"
      },
      "pa": {
        "label": "\"c@3 eb\"",
        "sub": "@ uzatır",
        "tag": "pattern"
      },
      "a1": {
        "label": "c",
        "sub": "1,5 sn"
      },
      "a2": {
        "label": "eb",
        "sub": "0,5 sn"
      },
      "pb": {
        "label": "\"c!3 eb\"",
        "sub": "! tekrarlar",
        "tag": "pattern"
      },
      "b1": {
        "label": "c",
        "sub": "0,5 sn"
      },
      "b2": {
        "label": "c",
        "sub": "0,5 sn"
      },
      "b3": {
        "label": "c",
        "sub": "0,5 sn"
      },
      "b4": {
        "label": "eb",
        "sub": "0,5 sn"
      },
      "pc": {
        "label": "\"c*3 eb\"",
        "sub": "* hızlandırır",
        "tag": "pattern"
      },
      "c1": {
        "label": "c",
        "sub": "0,33 sn"
      },
      "c2": {
        "label": "c",
        "sub": "0,33 sn"
      },
      "c3": {
        "label": "c",
        "sub": "0,33 sn"
      },
      "c4": {
        "label": "eb",
        "sub": "1 sn"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "İki nota, her biri bir saniye",
        "text": [
          "Mara iki notalı bir figür deniyor: <code>note(\"c eb\")</code>. Yan yana notalar 2 sn'lik döngüden <b>eşit pay</b> alır, yani c 1 sn, eb 1 sn sürer.",
          "O başka bir şey istiyor: uzun bir c, sonra en sonda kısa bir eb."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "c",
            "value": "1 sn"
          },
          {
            "label": "eb",
            "value": "1 sn"
          }
        ],
        "flows": [
          "c eb"
        ]
      },
      {
        "title": "@ uzatır: tek bir uzun nota",
        "text": [
          "<code>c@3</code>, c'ye 3'lük bir <b>ağırlık</b> verir: düz bir notanın 3 katı yer kaplar. Döngüde artık 0,5 sn'lik 3 + 1 = 4 pay var.",
          "c bunların 3'ünü alır ve bir kez, 1,5 sn boyunca duyulur. eb son 0,5 sn'yi alır."
        ],
        "takeaway": "@ tek bir notayı uzatır. Nota yine bir kez vurulur.",
        "metrics": [
          {
            "label": "Pay",
            "value": "3 + 1 = 4"
          },
          {
            "label": "c",
            "value": "3 × 0,5 = 1,5 sn"
          },
          {
            "label": "eb",
            "value": "0,5 sn"
          }
        ],
        "flows": [
          "c@3"
        ]
      },
      {
        "title": "! tekrarlar: aynı nota yeniden",
        "text": [
          "Tek bir karakteri değiştir: <code>c!3</code>. <b>!</b> notayı 3 kez yazar, yani <code>\"c!3 eb\"</code>, <code>\"c c c eb\"</code> ile aynıdır.",
          "Döngüde yine 0,5 sn'lik aynı 4 pay var, ama artık c tutulmak yerine üç kez vurulur."
        ],
        "metrics": [
          {
            "label": "Duyulan nota",
            "value": "4"
          },
          {
            "label": "Her biri",
            "value": "0,5 sn"
          }
        ],
        "flows": [
          "c c c"
        ]
      },
      {
        "title": "* dilimin içinde hızlandırır",
        "text": [
          "<code>*</code> işaretini zaten biliyorsun. <code>\"c*3 eb\"</code> içinde 1 sn'lik yalnızca iki dilim var ve c <b>kendi diliminin içinde</b> 3 kez çalar: her biri 1 / 3 = 0,33 sn.",
          "Yani üç c hızlıdır, eb ise tam bir saniyesini korur."
        ],
        "metrics": [
          {
            "label": "Dilim",
            "value": "2 × 1 sn"
          },
          {
            "label": "Her c",
            "value": "0,33 sn"
          },
          {
            "label": "eb",
            "value": "1 sn"
          }
        ],
        "flows": [
          "c*3"
        ]
      },
      {
        "title": "Tek karakter, üç ritim",
        "text": [
          "Üç sırayı yukarıdan aşağı oku. Notalar aynı, c ve eb, yalnızca tek bir karakter değişti.",
          "<code>@</code> ve <code>!</code> komşulardan yer alır. <code>*</code> asla almaz: yalnızca kendi dilimini daha hızlı doldurur. Mara en üst sıradaki <b>uzun c</b>'yi tutuyor."
        ],
        "takeaway": "@ tek bir notayı uzatır. ! onu yeni dilimlerde tekrarlar. * onu kendi diliminin içinde tekrarlar.",
        "metrics": [
          {
            "label": "c@3",
            "value": "1 uzun c"
          },
          {
            "label": "c!3",
            "value": "0,5 sn'lik 3 c"
          },
          {
            "label": "c*3",
            "value": "0,33 sn'lik 3 c"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara note(\"g@2 c eb\") yazıyor. 2 sn'lik bir döngüde g ne kadar duyulur?",
        "options": [
          "1 sn",
          "0,67 sn",
          "0,5 sn",
          "2 sn"
        ],
        "why": "Ağırlıkların toplamı 2 + 1 + 1 = 4, yani 0,5 sn'lik 4 pay. g'nin ağırlığı 2'dir, yani 2 × 0,5 = 1 sn sürer."
      },
      {
        "q": "s(\"hh!4 sd\") 2 sn'lik bir döngüde ne çalar?",
        "options": [
          "Her biri 0,4 sn'lik beş vuruş: dört hi-hat, sonra bir snare",
          "İlk saniyede dört hızlı hi-hat, sonra 1 sn'lik bir snare",
          "1,6 sn süren tek bir hi-hat, sonra 0,4 sn'lik bir snare"
        ],
        "why": "! sesi yeni dilimlerde tekrarlar: hh hh hh hh sd beş eşit dilimdir ve 2 sn / 5 = 0,4 sn. Döngünün yarısında dört hızlı vuruş hh*4 olurdu."
      }
    ]
  }
});
