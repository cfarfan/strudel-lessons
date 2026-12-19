// Türkçe: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "scale-degrees-cannot-be-wrong": {
    "title": "Gamda basamak say, hiçbir nota yanlış olmasın",
    "summary": "Mara melodisi için nota numaralarını tahmin ediyor ve biri basla çatışıyor. Onun yerine gamdaki konumları sayınca yazdığı her sayı tona uyar.",
    "nodes": {
      "nums": {
        "label": "Melodi",
        "sub": "note(\"60 62 64 67\")",
        "tag": "pattern"
      },
      "scale": {
        "label": ".scale(ad)",
        "sub": "ad: \"C4:minor\"",
        "tag": "fonksiyon"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "basın üstünde",
        "tag": "ses"
      },
      "k0": {
        "label": "0",
        "sub": "c4"
      },
      "k1": {
        "label": "1",
        "sub": "d4"
      },
      "k2": {
        "label": "2",
        "sub": "eb4"
      },
      "k3": {
        "label": "3",
        "sub": "f4"
      },
      "k4": {
        "label": "4",
        "sub": "g4"
      },
      "k5": {
        "label": "5",
        "sub": "ab4"
      },
      "k6": {
        "label": "6",
        "sub": "bb4"
      },
      "k7": {
        "label": "7",
        "sub": "c5"
      }
    },
    "edges": {},
    "groups": {
      "row": "gam, konum konum"
    },
    "steps": [
      {
        "title": "Tuzak: nota numaralarını tahmin etmek",
        "text": [
          "Mara basının üstüne bir melodi istiyor. Sayıları tahmin ediyor: <code>note(\"60 62 64 67\")</code>. Üç nota iyi, ama 64, e4'tür (mi), bası ise mi bemol çalıyor.",
          "İkisi birbirine sürtünüyor. Parçası Do minör <b>tonunda</b> ve mi, onun notalarından biri değil."
        ],
        "metrics": [
          {
            "label": "Tondaki nota",
            "value": "4'te 3"
          }
        ],
        "flows": [
          "60 62",
          "64 = e4"
        ],
        "callout": "e4, bastaki eb'ye karşı: çatışma"
      },
      {
        "title": "Gam, uyan notaların listesidir",
        "text": [
          "<b>Gam</b>, birlikte iyi duyulan kısa bir nota listesidir. Do minörde 7 nota var: c, d, mi bemol (eb), f, g, la bemol (ab), si bemol (bb). Onlardan sonra yine c gelir, bir oktav yukarıda.",
          "Strudel'de adını yazarsın: <code>.scale(\"C4:minor\")</code>. 4, listenin başladığı oktavdır."
        ],
        "metrics": [
          {
            "label": "Do minördeki nota",
            "value": "7"
          }
        ]
      },
      {
        "title": "n konumları sayar, 0'dan başlar",
        "text": [
          "Artık Mara piyano tuşları yerine konumlar yazıyor: <code>n(\"0 2 4 7\")</code>. Her sayı, 0'dan sayılan bir <b>gam konumudur</b>.",
          "Konum 0 c4'tür, 2 eb4'tür, 4 g4'tür, 7 de c5'tir. Dört nota, her biri 0,5 sn, hepsi tonda."
        ],
        "takeaway": "n bir konum seçer, scale onu tonun bir notasına çevirir.",
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 eb4 g4 c5"
        },
        "metrics": [
          {
            "label": "Konumlar",
            "value": "0 2 4 7"
          },
          {
            "label": "Notalar",
            "value": "c eb g c"
          },
          {
            "label": "Tondaki nota",
            "value": "4'te 4"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      },
      {
        "title": "Bir sayıyı değiştir: yine uyar",
        "text": [
          "4'ü 5 yapıyor: <code>n(\"0 2 5 7\")</code>. Üçüncü nota g4'ten ab4'e, listenin bir sonraki notasına geçer.",
          "Hangi sayıyı yazarsa yazsın gamın bir notasına düşer, yani <b>yanlış sayı yoktur</b>. Seyircinin önünde korkmadan doğaçlama yapabilir."
        ],
        "subs": {
          "nums": "n(\"0 2 5 7\")",
          "out": "c4 eb4 ab4 c5"
        },
        "metrics": [
          {
            "label": "Konumlar",
            "value": "0 2 5 7"
          },
          {
            "label": "Notalar",
            "value": "c eb ab c"
          },
          {
            "label": "Tondaki nota",
            "value": "4'te 4"
          }
        ],
        "flows": [
          "0 2 5 7"
        ]
      },
      {
        "title": "Gamı değiştir: bütün notalar peşinden gelir",
        "text": [
          "<code>\"0 2 4 7\"</code>'ye geri dönüyor. Şimdi yalnızca adı değiştiriyor: <code>.scale(\"C4:major\")</code>. Listenin üç notası değişir: e, a ve b bemollerini kaybeder.",
          "Aynı sayılar artık c, e, g, c verir. Bu değişim, <b>minör</b> (daha karanlık) ile majör (daha parlak) arasındaki farktır."
        ],
        "subs": {
          "nums": "n(\"0 2 4 7\")",
          "out": "c4 e4 g4 c5",
          "scale": "ad: \"C4:major\"",
          "k2": "e4",
          "k5": "a4",
          "k6": "b4"
        },
        "metrics": [
          {
            "label": "Konumlar",
            "value": "0 2 4 7"
          },
          {
            "label": "Do majörde",
            "value": "c e g c"
          }
        ],
        "flows": [
          "c e g c"
        ]
      },
      {
        "title": "Mara'nın melodisi, tonda",
        "text": [
          "Bası Do minörde, o yüzden Mara <code>\"C4:minor\"</code>'a dönüyor ve melodiyi bir piyano <b>sample</b>'ıyla çalmak için <code>.s(\"piano\")</code> ekliyor.",
          "Bundan sonra melodileri küçük sayılarla yazıyor, piyano tuşlarını gam seçiyor."
        ],
        "takeaway": "Konumları yaz, gamın adını bir kez ver, her nota tona uysun.",
        "subs": {
          "out": "piyano: c eb g c",
          "scale": "ad: \"C4:minor\"",
          "k2": "eb4",
          "k5": "ab4",
          "k6": "bb4"
        },
        "metrics": [
          {
            "label": "Notalar",
            "value": "c eb g c"
          },
          {
            "label": "Her nota",
            "value": "0,5 sn"
          }
        ],
        "flows": [
          "0 2 4 7",
          "c eb g c"
        ]
      }
    ],
    "quiz": [
      {
        "q": "n(\"0 1 2\").scale(\"C4:minor\") ne çalar?",
        "options": [
          "c4, d4, eb4",
          "c4, c#4, d4",
          "c4, d4, e4",
          "c4, eb4, g4"
        ],
        "why": "Sayılar, 0'dan sayılan gam konumlarıdır. Do minör c, d, mi bemol ile başlar, yani 0, 1, 2 konumları bu üç notadır."
      },
      {
        "q": "Yarın Mara, parçası La minörde olan bir arkadaşıyla çalıyor. Melodisi n(\"0 2 4 7\").scale(\"C4:minor\"). Uymasını sağlayan en küçük değişiklik nedir?",
        "options": [
          "Gam adını \"A4:minor\" yapıp sayıları tutmak",
          "Dört yeni sayı bulup \"C4:minor\"ı tutmak",
          "n(...) yerine note(...) yazıp gerisini tutmak"
        ],
        "why": "Sayılar yalnızca hangi konumların çalınacağını söyler. O konumların hangi notalar olduğuna gam karar verir, yani adını değiştirmek bütün notaları birden taşır."
      }
    ]
  },
  "chords-by-name": {
    "title": "Akorun adını ver, notaları Strudel bulsun",
    "summary": "Mara melodisinin altına piyano akorları istiyor. Her notayı elle yazmak işe yarar, ama iki akor adı ve bir fonksiyon ona aynı şeyi yumuşak geçişlerle verir.",
    "nodes": {
      "hand": {
        "label": "Elle",
        "sub": "note(\"[c3,eb3,g3]\")",
        "tag": "pattern"
      },
      "names": {
        "label": "Akor adları",
        "sub": "chord(\"<Cm7 Fm7>\")",
        "tag": "pattern"
      },
      "voi": {
        "label": ".voicing()",
        "sub": "adlar nota olur",
        "tag": "fonksiyon"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "aynı anda 3 nota",
        "tag": "ses"
      },
      "h3": {
        "label": "g3"
      },
      "h2": {
        "label": "eb3"
      },
      "h1": {
        "label": "c3"
      },
      "a4": {
        "label": "bb"
      },
      "a3": {
        "label": "g"
      },
      "a2": {
        "label": "eb"
      },
      "a1": {
        "label": "c"
      },
      "b4": {
        "label": "eb"
      },
      "b3": {
        "label": "c"
      },
      "b2": {
        "label": "ab"
      },
      "b1": {
        "label": "f"
      },
      "share": {
        "label": "Ortak notalar",
        "sub": "c ve eb iki akorda da var"
      }
    },
    "edges": {},
    "groups": {
      "g1": "döngü 1 · Cm7",
      "g2": "döngü 2 · Fm7"
    },
    "steps": [
      {
        "title": "Akor, aynı anda çalan birkaç notadır",
        "text": [
          "Mara melodisinin altına armoni istiyor. <b>Akor</b>, aynı anda çalınan birkaç notadır.",
          "Aracı zaten biliyor: virgül şeyleri paralel çalar. <code>note(\"[c3,eb3,g3]\")</code> üç notayı üst üste koyar ve üçü de 2 sn'lik döngünün tamamında birlikte duyulur."
        ],
        "metrics": [
          {
            "label": "Aynı anda nota",
            "value": "3"
          },
          {
            "label": "Süreleri",
            "value": "2 sn"
          }
        ],
        "flows": [
          "c3",
          "eb3"
        ]
      },
      {
        "title": "Akorların adları vardır",
        "text": [
          "Her notayı yazmak yavaşlatır. Müzisyenler onun yerine bir <b>akor adı</b> kullanır: bir kök harf ve bir tür. Cm7 şu demektir: c, mi bemol, g, si bemol. Fm7 ise f, la bemol, c, mi bemol.",
          "<code>chord(\"&lt;Cm7 Fm7&gt;\")</code> her döngüye bir akor adı verir: 2 sn Cm7, sonra 2 sn Fm7."
        ],
        "metrics": [
          {
            "label": "Cm7",
            "value": "c eb g bb"
          },
          {
            "label": "Fm7",
            "value": "f ab c eb"
          },
          {
            "label": "Loop",
            "value": "2 akor = 4 sn"
          }
        ]
      },
      {
        "title": ".voicing() adları notalara çevirir",
        "text": [
          "Bir ad henüz bir ses değildir. <code>.voicing()</code> her adı arar ve hoparlörlere gerçek notalar verir: klavyeye yayılmış Cm7 harfleri, sonra Fm7 harfleri.",
          "Mara iki kısa ad yazdı. Her notayı onun yerine <b>voicing fonksiyonu</b> seçti."
        ],
        "takeaway": "chord() akorun adını verir. voicing() notaları seçer.",
        "subs": {
          "out": "aynı anda tam bir akor"
        },
        "metrics": [
          {
            "label": "Yazılan",
            "value": "2 ad"
          },
          {
            "label": "Çalınan",
            "value": "2 tam akor"
          }
        ],
        "flows": [
          "Cm7",
          "c eb g bb"
        ]
      },
      {
        "title": "Notaları birbirine yakın tutar",
        "text": [
          "Aynı akor, pesten tize pek çok şekilde dizilebilir. Bu dizilişlerden birine <b>voicing</b> denir.",
          "<code>.voicing()</code> her akor için klavyenin aynı bölgesinde kalan bir diziliş seçer; elini neredeyse hiç oynatmayan bir piyanist gibi. Burada bu kolay: iki akorda da c ve mi bemol var."
        ],
        "metrics": [
          {
            "label": "Ortak notalar",
            "value": "c, eb"
          },
          {
            "label": "Sıçramalar",
            "value": "küçük"
          }
        ],
        "flows": [
          "Fm7",
          "yakın notalar"
        ]
      },
      {
        "title": "Mara'nın akorları",
        "text": [
          "<code>.s(\"piano\")</code> ekliyor ve akorlar parçaya katılıyor: bir döngü Cm7, sonraki döngü Fm7, her 4 sn'de dönüp duruyor.",
          "Başka bir <b>akor yürüyüşü</b> (bir akor dizisi) denemek için yalnızca açılı parantezlerin arasındaki adları değiştirir."
        ],
        "takeaway": "Akor adlarını yaz. Yakın notaları voicing() seçsin.",
        "subs": {
          "out": "piyano akorları"
        },
        "metrics": [
          {
            "label": "Her akor",
            "value": "2 sn"
          },
          {
            "label": "Loop",
            "value": "4 sn"
          }
        ],
        "flows": [
          "Cm7",
          "Fm7",
          "notalar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "note(\"[c3,e3,g3] [f3,a3,c4]\") 2 sn'lik bir döngüde ne çalar?",
        "options": [
          "Üçer notalı iki akor, her biri 1 sn",
          "Art arda altı nota, her biri 0,33 sn",
          "Altı notanın hepsi birlikte, 2 sn boyunca",
          "Döngü başına bir akor, yani loop 4 sn sürer"
        ],
        "why": "Virgüller notaları aynı ana üst üste koyar, iki parantez grubu da art arda iki dilimdir: 2 sn / 2 = akor başına 1 sn."
      },
      {
        "q": "Mara chord(\"<Cm7 Fm7 Gm7>\").voicing() yazıyor. .voicing() onun için ne yapar?",
        "options": [
          "Her adı notalara çevirir ve akorlar birbirine yakın kalacak şekilde dizer",
          "Her akorun notalarını art arda çalar",
          "Üç akorun da aynı döngüde duyulmasını sağlar"
        ],
        "why": "voicing() her akor adını arar ve notaları için klavyenin aynı bölgesinde bir diziliş seçer, böylece akorlar arasında az hareket gerekir. Açılı parantezler yine döngü başına bir akor verir."
      }
    ]
  }
});
