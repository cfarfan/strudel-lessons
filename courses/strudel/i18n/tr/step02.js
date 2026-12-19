// Türkçe: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "square-brackets-share-a-slot": {
    "title": "Köşeli parantezler tek bir dilimi paylaşır",
    "summary": "Mara kick ile snare arasında hızlı hi-hat'ler istiyor. Köşeli parantezler, başka hiçbir şeyi kaydırmadan birkaç sesi tek bir dilime sığdırır.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "hızlı hat'ler istiyor"
      },
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "s1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,167 sn"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,167 sn"
      },
      "h4c": {
        "label": "hh",
        "sub": "0,167 sn"
      },
      "nest": {
        "label": "Parantez içinde parantez olabilir",
        "sub": "\"bd [hh [hh hh]]\": bd 1 sn · hh 0,5 sn · hh 0,25 sn · hh 0,25 sn"
      }
    },
    "edges": {
      "m-p": "yazar"
    },
    "groups": {
      "cyc": "bir döngü = 2 sn",
      "g2": "bir dilim = 0,5 sn",
      "g4": "bir dilim = 0,5 sn"
    },
    "steps": [
      {
        "title": "0,5 sn'lik dört dilim",
        "text": [
          "Mara'nın davul satırı <code>s(\"bd hh sd hh\")</code> dört öğeli, bu yüzden 2 sn'lik döngü 0,5 sn'lik dört eşit dilime bölünür.",
          "İlk <code>hh</code>'nin olduğu yerde iki hızlı hi-hat istiyor. Bir <code>hh</code> daha yazarsa beş öğe olur ve <b>her dilim</b> 0,4 sn'ye küçülür. Snare yerinden oynar."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Her dilim",
            "value": "0,5 sn"
          }
        ]
      },
      {
        "title": "Parantezler onu tek dilimde tutar",
        "text": [
          "İki hat'i <b>köşeli parantez</b> içine alıyor: <code>[hh hh]</code>. Parantezler tek bir öğe sayılır, yani hâlâ 0,5 sn'lik dört dilim var.",
          "İki hat o tek dilimi paylaşır: her biri 0,25 sn."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd hh\""
        },
        "metrics": [
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Dilim 2",
            "value": "0,5 sn"
          },
          {
            "label": "İçindeki her hat",
            "value": "0,25 sn"
          }
        ],
        "flows": [
          "[hh hh]"
        ]
      },
      {
        "title": "Bir dilimde üç tane de olur",
        "text": [
          "Son dilime <code>[hh hh hh]</code> yazıyor. Parantezlerin içindeki şey bir <b>alt dizidir</b>: döngüyle aynı kurala uyan küçük bir dizi.",
          "Süresi eşit bölünür: 0,5 sn ÷ 3 ≈ hat başına 0,167 sn."
        ],
        "subs": {
          "pat": "\"bd [hh hh] sd [hh hh hh]\""
        },
        "metrics": [
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Dilim 4",
            "value": "0,5 sn"
          },
          {
            "label": "İçindeki her hat",
            "value": "≈ 0,167 sn"
          }
        ],
        "flows": [
          "[hh hh hh]"
        ]
      },
      {
        "title": "Kick ve snare yerinden oynamadı",
        "text": [
          "Döngüde artık yedi ses var, ama kick yine 0 sn'de, snare de 1 sn'de başlıyor.",
          "Parantezler zamanı yalnızca kendi dilimlerinin <b>içinde</b> değiştirir. Çevrelerindeki ritim sabit kalır."
        ],
        "takeaway": "[a b] = bir sesin süresinde birkaç ses. Parantezlerin dışındaki hiçbir şey kaymaz.",
        "subs": {
          "s1": "0 sn'de başlar",
          "s3": "1 sn'de başlar"
        },
        "metrics": [
          {
            "label": "Döngü başına ses",
            "value": "7"
          },
          {
            "label": "bd başlangıcı",
            "value": "0 sn"
          },
          {
            "label": "sd başlangıcı",
            "value": "1 sn"
          }
        ]
      },
      {
        "title": "Parantez içinde parantez",
        "text": [
          "Parantezler <b>iç içe</b> girebilir: bir dilimin içinde bir dilim, onun içinde bir dilim. <code>\"bd [hh [hh hh]]\"</code> içinde 1 sn'lik iki dilim var.",
          "İkincisi 0,5 sn ve 0,5 sn olarak ikiye bölünür, içteki parantezler de kendi payını yine ikiye böler: her biri 0,25 sn."
        ],
        "takeaway": "Her seviyedeki öğeleri say ve o seviyenin süresini eşit böl.",
        "metrics": [
          {
            "label": "Dış dilim",
            "value": "1 sn"
          },
          {
            "label": "Onun içinde",
            "value": "0,5 sn"
          },
          {
            "label": "Onun da içinde",
            "value": "0,25 sn"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Varsayılan tempoda (döngü = 2 sn), s(\"bd [sd sd sd sd]\") içindeki her snare ne kadar sürer?",
        "options": [
          "0,25 sn: parantezler 1 sn'lik tek bir dilimdir, dört snare onu paylaşır",
          "0,4 sn: beş ses 2 sn'lik döngüyü paylaşır",
          "0,5 sn: dört snare 2 sn'lik döngüyü paylaşır",
          "1 sn: her snare parantez diliminin tamamını alır"
        ],
        "why": "En üst seviyede iki öğe var, bd ve parantezler, yani her biri 1 sn alır. Dört snare o 1 sn'yi eşit böler."
      },
      {
        "q": "Mara s(\"[bd sd] hh\") çalıyor. Hi-hat ne zaman başlar?",
        "options": [
          "Döngünün 1. saniyesinde",
          "Döngünün 0,67. saniyesinde",
          "Döngünün 1,33. saniyesinde",
          "Döngünün 0,5. saniyesinde"
        ],
        "why": "En üst seviyede iki öğe var, yani her dilim 1 sn. Parantezler ilk saniyeyi doldurur, hh ikinci dilimle başlar."
      }
    ]
  },
  "star-speeds-slash-slows": {
    "title": "Yıldız hızlandırır, eğik çizgi yavaşlatır",
    "summary": "Mara tempoya dokunmadan * ile hi-hat'lerini ikiye katlıyor ve / ile dört notalı bir bas satırını 8 saniyeye yayıyor.",
    "nodes": {
      "s1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "h2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "h2a": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "h2b": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "s3": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "h4": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "h4a": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "h4b": {
        "label": "hh",
        "sub": "0,25 sn"
      },
      "grp": {
        "label": "\"[bd sd]*2\", \"bd sd bd sd\" gibi çalar",
        "sub": "bütün grup döngüde iki kez çalar: ses başına 0,5 sn"
      },
      "n1": {
        "label": "c2",
        "sub": "döngü 1 · 2 sn"
      },
      "n2": {
        "label": "c3",
        "sub": "döngü 2 · 2 sn"
      },
      "n3": {
        "label": "eb2",
        "sub": "döngü 3 · 2 sn"
      },
      "n4": {
        "label": "g2",
        "sub": "döngü 4 · 2 sn"
      }
    },
    "edges": {},
    "groups": {
      "cyc": "davullar · bir döngü = 2 sn",
      "four": "bas · dört döngü = 8 sn"
    },
    "steps": [
      {
        "title": "Dört dilim var, Mara daha çok hat istiyor",
        "text": [
          "Mara'nın davul satırı <code>s(\"bd hh sd hh\")</code>, 0,5 sn'lik dört dilimden oluşuyor. Her hi-hat'in iki kez vurmasını istiyor.",
          "İki işaret, setin temposunu değiştirmeden tek bir öğenin hızını değiştirir. Bunlar <b>hız operatörleridir</b>: <code>*</code> ve <code>/</code>."
        ],
        "metrics": [
          {
            "label": "Bir döngü",
            "value": "2 sn"
          },
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Her dilim",
            "value": "0,5 sn"
          }
        ]
      },
      {
        "title": "hh*2: iki kat hızlı, aynı dilim",
        "text": [
          "<code>hh*2</code> yazıyor. <b>Yıldız</b> \"çarpı\" demektir: bu öğeyi 2 kat hızlı çal. Öğe kendi 0,5 sn'lik diliminde kalır, yani oraya 0,25 sn'lik iki hat sığar.",
          "Kick ve snare yerinden oynamaz. <code>hh*2</code>, <code>[hh hh]</code> ile aynı duyulur, daha az yazarsın."
        ],
        "metrics": [
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "hh*2 dilimi",
            "value": "0,5 sn"
          },
          {
            "label": "Her hat",
            "value": "0,25 sn"
          }
        ]
      },
      {
        "title": "Parantezden sonraki yıldız grubu tekrarlar",
        "text": [
          "Yıldız, köşeli parantez içindeki bir <b>grupta</b> da çalışır. <code>\"[bd sd]*2\"</code> bütün grubu kendi diliminde iki kez çalar.",
          "Döngüde tek başınaysa bd sd bd sd çalar: 0,5 sn'lik dört ses."
        ],
        "metrics": [
          {
            "label": "Grup",
            "value": "bd sd"
          },
          {
            "label": "Döngüde kaç kez",
            "value": "2"
          },
          {
            "label": "Her ses",
            "value": "0,5 sn"
          }
        ]
      },
      {
        "title": "Eğik çizgi bir grubu döngülere yayar",
        "text": [
          "Bas için Mara tersini istiyor: yavaş. <code>[c2 c3 eb2 g2]</code> tek başına bir döngüye sığardı, nota başına 0,5 sn.",
          "<b>Eğik çizgi</b> hızı böler. <code>/4</code> ile grup 4 döngü sürer, yani 8 sn. Her döngü 2 sn uzunluğunda tek bir nota çalar."
        ],
        "takeaway": "Bir pattern, eğik çizgi sayesinde bir döngüden uzun olur.",
        "metrics": [
          {
            "label": "/4 olmadan",
            "value": "nota başına 0,5 sn"
          },
          {
            "label": "/4 ile",
            "value": "nota başına 2 sn"
          },
          {
            "label": "Bas loop'u",
            "value": "8 sn"
          }
        ]
      },
      {
        "title": "İki hız, tek saat",
        "text": [
          "İki satır birlikte çalıyor. Davullar her 2 sn'de tekrarlar. Basın başa dönmesi 8 sn sürer, yani dört davul loop'u.",
          "Saat hiç değişmedi. <code>*</code> ve <code>/</code>, bağlı oldukları öğenin <b>yerel hızını</b> değiştirir, başka hiçbir şeyi değil."
        ],
        "takeaway": "x*2: kendi diliminde iki kat hızlı. [x y]/4: dört kat yavaş, 4 döngüye yayılmış.",
        "metrics": [
          {
            "label": "Davul loop'u",
            "value": "2 sn"
          },
          {
            "label": "Bas loop'u",
            "value": "8 sn"
          },
          {
            "label": "Tempo",
            "value": "değişmedi"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Varsayılan tempoda (döngü = 2 sn), s(\"hh*4 sd\") içindeki her hi-hat ne kadar sürer?",
        "options": [
          "0,25 sn: dilim 1 sn'dir ve içinde dört hat vardır",
          "0,5 sn: dört hat 2 sn'lik döngüyü paylaşır",
          "0,4 sn: beş ses 2 sn'lik döngüyü paylaşır",
          "1 sn: her hat dilimin tamamını alır"
        ],
        "why": "İki öğe var, yani her dilim 1 sn. Yıldız hh'yi kendi diliminin içinde dört kez çalar: 1 sn ÷ 4 = 0,25 sn."
      },
      {
        "q": "Mara note(\"[c2 g2]/2\") çalıyor. c2 ne kadar sürer ve pattern ne kadar sonra tekrarlar?",
        "options": [
          "c2 2 sn sürer, pattern her 4 sn'de tekrarlar",
          "c2 1 sn sürer, pattern her 2 sn'de tekrarlar",
          "c2 0,5 sn sürer, pattern her 1 sn'de tekrarlar",
          "c2 4 sn sürer, pattern her 8 sn'de tekrarlar"
        ],
        "why": "Grup bir döngüyü doldururdu (nota başına 1 sn). /2 onu iki kat yavaşlatır: 2 sn'lik döngü başına bir nota, ikisi için 4 sn."
      }
    ]
  },
  "angle-brackets-take-turns": {
    "title": "Açılı parantezler sırayla çalar",
    "summary": "Mara bir ölçüde snare, sonrakinde clap istiyor. Açılı parantezler her döngüde tek bir öğe çalar; böylece loop uzar, ritim hızını korur.",
    "nodes": {
      "pat": {
        "label": "Pattern",
        "sub": "\"bd hh sd hh\""
      },
      "r1c1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "r1c2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "r1c3": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "r1c4": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "r2c1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "r2c2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "r2c3": {
        "label": "cp",
        "sub": "0,5 sn"
      },
      "r2c4": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "r3c1": {
        "label": "bd",
        "sub": "0,5 sn"
      },
      "r3c2": {
        "label": "hh",
        "sub": "0,5 sn"
      },
      "r3c3": {
        "label": "sd",
        "sub": "0,5 sn"
      },
      "r3c4": {
        "label": "hh",
        "sub": "0,5 sn"
      }
    },
    "edges": {},
    "groups": {
      "g1": "döngü 1 · 0–2 sn",
      "g2": "döngü 2 · 2–4 sn",
      "g3": "döngü 3 · 4–6 sn"
    },
    "steps": [
      {
        "title": "Her döngü aynı",
        "text": [
          "Mara'nın davul satırı <code>s(\"bd hh sd hh\")</code> her döngüde aynı dört sesi çalıyor. Üçüncü dilimin değişmesini istiyor: bir döngüde snare, sonrakinde clap (<code>cp</code>).",
          "<code>cp</code>'yi beşinci öğe olarak yazmak bunu yapmaz. Her döngüye beş ses sıkıştırır. Ona <b>zaman içinde çeşitleme</b> gerekiyor."
        ],
        "metrics": [
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Her dilim",
            "value": "0,5 sn"
          },
          {
            "label": "Tekrar süresi",
            "value": "2 sn"
          }
        ]
      },
      {
        "title": "Açılı parantezler: bir dilim, birkaç aday",
        "text": [
          "<code>\"bd hh &lt;sd cp&gt; hh\"</code> yazıyor. <b>Açılı parantezler</b> tek bir öğe sayılır, yani hâlâ 0,5 sn'lik dört dilim var.",
          "İçlerinden her döngüde yalnızca bir öğe çalar. Döngü 1'de bu ilk öğedir: <code>sd</code>."
        ],
        "subs": {
          "pat": "\"bd hh <sd cp> hh\""
        },
        "metrics": [
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Her dilim",
            "value": "0,5 sn"
          },
          {
            "label": "Döngü 1 çalar",
            "value": "sd"
          }
        ],
        "callout": "döngü 1 sd'yi seçer"
      },
      {
        "title": "Döngü 2 clap'i çalar",
        "text": [
          "İki saniye sonra döngü yeniden başlar ve açılı parantezler ikinci öğelerine geçer: <code>cp</code>.",
          "Öğeler <b>sırayla çalar</b>, her döngüde biri. Kick ve hat'ler eskisi gibi, her dilim de hâlâ 0,5 sn."
        ],
        "metrics": [
          {
            "label": "Dilim",
            "value": "4"
          },
          {
            "label": "Her dilim",
            "value": "0,5 sn"
          },
          {
            "label": "Döngü 2 çalar",
            "value": "cp"
          }
        ],
        "flows": [
          "sıradaki"
        ]
      },
      {
        "title": "Döngü 3 listeye baştan başlar",
        "text": [
          "Listede yalnızca iki öğe var, bu yüzden döngü 3'te <b>başa sarar</b> ve ilk öğeye döner: snare geri geldi.",
          "Tek numaralı döngüler sd çalar, çift numaralılar cp. Tam loop artık 2 döngü uzunluğunda, yani 4 sn."
        ],
        "takeaway": "&lt;a b&gt; bir döngüde a'yı, sonrakinde b'yi çalar, sonra baştan başlar.",
        "metrics": [
          {
            "label": "Döngü 3 çalar",
            "value": "sd"
          },
          {
            "label": "Tekrar süresi",
            "value": "2 döngü = 4 sn"
          }
        ],
        "flows": [
          "sıradaki"
        ]
      },
      {
        "title": "Daha uzun loop, aynı hız",
        "text": [
          "Sütunları karşılaştır. Kick, hat'ler ve üçüncü dilim her döngüde aynı anlarda başlıyor. <b>Tempo</b> hiç değişmedi.",
          "<code>&lt;sd cp oh&gt;</code> gibi üçüncü bir öğe de hiçbir şeyi hızlandırmazdı. Loop 3 döngü uzunluğunda olurdu, 6 sn."
        ],
        "takeaway": "Köşeli parantezler sesleri hızlandırır. Açılı parantezler loop'u uzatır.",
        "subs": {
          "r1c1": "0 sn'de başlar",
          "r2c1": "2 sn'de başlar",
          "r3c1": "4 sn'de başlar"
        },
        "metrics": [
          {
            "label": "Her dilim",
            "value": "0,5 sn"
          },
          {
            "label": "<sd cp>",
            "value": "4 sn loop"
          },
          {
            "label": "<sd cp oh>",
            "value": "6 sn loop"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara s(\"hh <bd sd cp>\") çalıyor. Döngü 4 hangi sesleri çalar?",
        "options": [
          "hh, sonra bd: üç öğeli liste baştan başlar",
          "hh, sonra cp: son öğe çalmaya devam eder",
          "Yalnızca hh: liste bitti",
          "hh, bd, sd ve cp, hepsi tek döngüde"
        ],
        "why": "Açılı parantezler her döngüde bir öğe çalar ve başa sarar. Döngü 1, 2, 3 bd, sd, cp çalar, yani döngü 4 yine bd'dir."
      },
      {
        "q": "s(\"bd <sd cp>\") satırını s(\"bd <sd cp oh rim>\") yapıyor. Her sesin uzunluğuna ne olur?",
        "options": [
          "Hiçbir şey: her biri hâlâ 1 sn. Yalnızca tam loop uzar, 4 sn'den 8 sn'ye",
          "Her ses kısalır, çünkü beş ses döngüyü paylaşır",
          "Döngü 8 sn'ye uzar, bu yüzden her ses uzar",
          "bd 1 sn kalır, diğer dört ses ikinci yarıyı paylaşır, her biri 0,25 sn"
        ],
        "why": "Açılı parantezler, içinde ne olursa olsun tek bir öğedir. İki öğe, 1 sn'lik iki dilim demektir; aday eklemek loop'a yalnızca döngü ekler."
      }
    ]
  }
});
