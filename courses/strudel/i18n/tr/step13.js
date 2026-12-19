// Türkçe: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.lessons, {
  "see-what-is-playing": {
    "title": "Duyduğunu gör",
    "summary": "Üç pattern aynı anda çalıyor ve biri sert duyuluyor. Mara hangi satırın hangi sesi çıkardığını görmek için vurgulamayı, bir pianoroll'u, bir scope'u ve renkleri kullanıyor.",
    "nodes": {
      "drums": {
        "label": "Davullar",
        "sub": "s(\"bd*4, [~ cp]*2\")"
      },
      "bass": {
        "label": "Bas",
        "sub": "note(\"c2 c3 eb2 g2\")"
      },
      "mel": {
        "label": "Melodi",
        "sub": "n(\"0 2 4 7\")"
      },
      "b0": {
        "label": "c2"
      },
      "b1": {
        "label": "c3"
      },
      "b2": {
        "label": "eb2"
      },
      "b3": {
        "label": "g2"
      },
      "m0": {
        "label": "0"
      },
      "m1": {
        "label": "2"
      },
      "m2": {
        "label": "4"
      },
      "m3": {
        "label": "7"
      },
      "scope": {
        "label": "Scope",
        "sub": "basın dalga biçimi",
        "tag": "çizim"
      },
      "roll": {
        "label": "Pianoroll",
        "sub": "melodi notaları",
        "tag": "çizim"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "miks",
        "tag": "ses"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Üç satır, tek bir karışık ses",
        "text": [
          "Mara'nın davulları, bası ve melodisi çalıyor. Mikste bir şey sert duyuluyor, hoparlörler ise ona üç pattern'i tek bir ses olarak veriyor.",
          "Sahnede suçlu satırı bulmak için saniyeleri var. Strudel <b>görsel geri bildirimle</b> yardım eder: her pattern'in şu an ne yaptığını ekranda görmenin yolları."
        ],
        "metrics": [
          {
            "label": "Çalan pattern",
            "value": "3"
          },
          {
            "label": "Sert olan",
            "value": "?"
          }
        ],
        "flows": [
          "davullar",
          "bas",
          "melodi"
        ]
      },
      {
        "title": "Editör, çalan şeyi ışıklandırır",
        "text": [
          "İlk araç hep açıktır. Bir pattern çalarken editör, tırnak içindeki her metnin o anda çalan parçasını çerçeveler. Buna <b>vurgulama</b> denir.",
          "Döngünün yarım saniyesinde çerçeve basta <code>c3</code>'ün, melodide <code>2</code>'nin üstündedir. Müzikle aynı zamanlamada sıçrayarak ilerler."
        ],
        "metrics": [
          {
            "label": "Döngüdeki zaman",
            "value": "0,5 sn"
          },
          {
            "label": "Bas çalar",
            "value": "c3"
          },
          {
            "label": "Melodi çalar",
            "value": "2 = eb"
          }
        ]
      },
      {
        "title": "._pianoroll() notaları çizer",
        "text": [
          "Mara melodiye <code>._pianoroll()</code> ekliyor. Kodda o pattern'in hemen altında küçük bir çizim belirir: zaman soldan sağa akar, daha tiz notalar daha yukarıda durur. O resim bir <b>pianoroll</b>'dur.",
          "Alt çizgi \"buraya, kodun içine çiz\" demektir. O olmadan <code>.pianoroll()</code> sayfanın arka planına çizer."
        ]
      },
      {
        "title": "._scope() ses dalgasını çizer",
        "text": [
          "Basa <code>._scope()</code> ekliyor. <b>Scope</b>, o tek pattern'in dalga biçimini gösterir: hoparlörlere giden sesin gerçek şekli.",
          "Sawtooth bas bir sıra keskin diş çizer. Pianoroll hangi notaların çaldığını söyler. Scope nasıl duyulduklarını söyler."
        ]
      },
      {
        "title": ".color() pattern'leri birbirinden ayırır",
        "text": [
          "Üç pattern olunca çerçeveler ve çizimler birbirine benzer. Basta <code>.color(\"cyan\")</code> ve melodide <code>.color(\"magenta\")</code>, her pattern'e vurguları ve çizimi için kendi <b>rengini</b> verir.",
          "<code>.color()</code>'ı çizim çağrısından önce yaz ki çizim onu alsın."
        ],
        "subs": {
          "scope": "bas: cyan",
          "roll": "melodi: magenta"
        },
        "metrics": [
          {
            "label": "Bas",
            "value": "cyan"
          },
          {
            "label": "Melodi",
            "value": "magenta"
          }
        ]
      },
      {
        "title": "Bulundu: bas",
        "text": [
          "Şimdi Mara sert sesi dinliyor ve izliyor. Melodinin pianoroll'u olağan dışı bir şey göstermiyor. Basın scope'u her notada uzun, keskin dişler gösteriyor. Melodi ve davullar suçsuz.",
          "O tek satırda <code>.lpf(3000)</code> içindeki sayıyı 800'e indirip Ctrl+Enter'a basıyor. Sahnedekiler buna <b>ekranı okumak</b> der."
        ],
        "takeaway": "Vurgular ne zamanı, pianoroll hangi notaları, scope sesi, renkler kimin olduğunu gösterir.",
        "subs": {
          "bass": "fazla parlak",
          "out": "düzeldi"
        },
        "metrics": [
          {
            "label": "Sert olan",
            "value": "bas"
          },
          {
            "label": "Çözüm",
            "value": "1 düzenleme"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara yalnızca bas pattern'inin notalarını, kodda o pattern'in hemen altına çizilmiş olarak görmek istiyor. Ona ne ekler?",
        "options": [
          "._pianoroll()",
          ".pianoroll()",
          "._scope()",
          ".color(\"cyan\")"
        ],
        "why": "Pianoroll notaları çizer. Alt çizgili sürüm kodun içine, bağlı olduğu pattern'in altına çizer. Alt çizgi olmadan çizim sayfanın arka planına gider."
      },
      {
        "q": "Miksteki bir clap fazla gür ve dört pattern çalıyor. Müziği değiştirmeden hangi satırdan geldiğini bulmanın en hızlı yolu nedir?",
        "options": [
          "Clap her çaldığında kodun hangi kısmının ışıklandığını izlemek",
          "Ctrl+. basıp pattern'leri tek tek çalmak",
          "Her pattern'e ._scope() ekleyip şekilleri karşılaştırmak",
          "Clap kaybolana kadar satır silmek"
        ],
        "why": "Editör, mini-notasyonun şu anda çalan parçasını vurgular. Hep açıktır, ek kod gerektirmez ve müziği kesmez."
      }
    ]
  },
  "a-live-set-in-small-moves": {
    "title": "Canlı set, teker teker yapılan küçük hamlelerdir",
    "summary": "Mara 20 dakikalık setini üç satır kod ve bir avuç ufak düzenlemeyle çalıyor: bir partiyi içeri al, bir filtreyi aç, bir partiyi sustur ve durdur. Her Ctrl+Enter'da tek değişiklik, her hatayı geri almayı kolaylaştırır.",
    "nodes": {
      "mara": {
        "label": "Mara",
        "sub": "tek düzenleme"
      },
      "editor": {
        "label": "Kod editörü",
        "sub": "3 satır kod",
        "tag": "REPL"
      },
      "drums": {
        "label": "Davullar",
        "sub": "_$: susturuldu"
      },
      "bass": {
        "label": "Bas",
        "sub": "_$: susturuldu"
      },
      "mel": {
        "label": "Melodi",
        "sub": "$: piyano, Do minör"
      },
      "out": {
        "label": "Hoparlörler",
        "sub": "salon",
        "tag": "ses"
      },
      "undo": {
        "label": "Kötü mü duyuluyor?",
        "sub": "Ctrl+Z, sonra Ctrl+Enter: son sürüm geri gelir"
      },
      "recap": {
        "label": "Artık şunları yapabilirsin",
        "sub": "pattern yaz · ses ve nota seç · efektlerle biçimlendir · dönüştür · hepsini canlı değiştir"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Bütün set tek ekrana sığar",
        "text": [
          "Bu akşamın 20 dakikası üç satır: davullar, bas ve melodi, hepsi Do minörde. Mara sahnede yeni müzik yazmıyor. Zaten orada olanı yönlendiriyor.",
          "Davullar ve bas <code>_$:</code> ile susturulmuş, yalnızca piyano melodisi çalarken başlıyor. Planı küçük düzenlemelerden oluşan bir liste; her biri bir <b>hamle</b>."
        ],
        "metrics": [
          {
            "label": "Set süresi",
            "value": "0:00"
          },
          {
            "label": "Çalan parti",
            "value": "3'te 1"
          }
        ],
        "flows": [
          null,
          "melodi"
        ]
      },
      {
        "title": "Hamle 1: davulları içeri al",
        "text": [
          "2. dakikada tek bir karakteri, davul satırının başındaki alt çizgiyi silip Ctrl+Enter'a basıyor.",
          "Yaklaşık 0,15 sn içinde kick, clap ve hi-hat, melodiyle aynı zamanlamada katılır. <code>_$:</code>'i <code>$:</code> yapmak bir <b>unmute</b>'tur, yani sesi geri açmak: olabilecek en küçük hamle."
        ],
        "subs": {
          "drums": "$: TR-909 seti"
        },
        "metrics": [
          {
            "label": "Set süresi",
            "value": "2:00"
          },
          {
            "label": "Çalan parti",
            "value": "3'te 2"
          }
        ],
        "flows": [
          "_ sil",
          null,
          "davullar"
        ]
      },
      {
        "title": "Hamle 2: bası ekle",
        "text": [
          "5. dakikada aynısını ikinci satırda yapıyor. Sawtooth bas 800 Hz'de bir low-pass filtrenin altından girer, bu yüzden karanlık ve yuvarlak duyulur.",
          "Artık üç parti de çalıyor. Bir partinin üstündeki başka bir parti bir <b>katmandır</b> ve bir set, onları tek tek ekleyerek büyür."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 800"
        },
        "metrics": [
          {
            "label": "Set süresi",
            "value": "5:00"
          },
          {
            "label": "Çalan parti",
            "value": "3'te 3"
          }
        ],
        "flows": [
          "_ sil",
          null,
          "bas"
        ]
      },
      {
        "title": "Hamle 3: filtreyi aç",
        "text": [
          "9. dakikada salona daha çok enerji lazım. Tek bir sayıyı değiştiriyor: <code>.lpf(800)</code>, <code>.lpf(2000)</code> oluyor.",
          "Yeni parti yok, yeni nota yok. Bas yalnızca parlaklaşır ve herkes yükselişi hisseder. Çalan bir pattern'in tek bir değerini değiştirmek bir <b>ince ayardır</b>."
        ],
        "subs": {
          "bass": "$: sawtooth, lpf 2000"
        },
        "metrics": [
          {
            "label": "Set süresi",
            "value": "9:00"
          },
          {
            "label": "Bas filtresi",
            "value": "2000 Hz"
          }
        ],
        "flows": [
          "800 → 2000",
          null,
          "daha parlak"
        ]
      },
      {
        "title": "Hamle 4: bir partiyi sustur",
        "text": [
          "13. dakikada alt çizgiyi davulların başına geri yazıyor. Beat düşer, bas ve melodi tek başına süzülür.",
          "Bu sakin bölüm bir <b>breakdown</b>'dır. Bir partiyi çıkarmak, eklemek kadar güçlü bir hamledir ve satır editörde kalır, geri dönmeye hazır."
        ],
        "subs": {
          "drums": "_$: susturuldu"
        },
        "metrics": [
          {
            "label": "Set süresi",
            "value": "13:00"
          },
          {
            "label": "Çalan parti",
            "value": "3'te 2"
          }
        ],
        "flows": [
          "_ yaz",
          null,
          null,
          null
        ]
      },
      {
        "title": "Hamle 5: her Ctrl+Enter'da tek değişiklik",
        "text": [
          "16. dakikada melodide <code>C4:major</code>'ı deniyor. Hemen çatışıyor: melodide artık bir e var, bas satırında ise bir eb.",
          "Tek değişikliği bu olduğu için çözüm ortada: Ctrl+Z, Ctrl+Enter ve eski sürüm geri gelir. Bu alışkanlık onun <b>güvenlik ağıdır</b>."
        ],
        "takeaway": "Tek değişiklik, Ctrl+Enter, dinle. O zaman bir hata hep tek bir Ctrl+Z uzaktadır.",
        "subs": {
          "mel": "C4:major? geri al"
        },
        "metrics": [
          {
            "label": "Set süresi",
            "value": "16:00"
          },
          {
            "label": "Geri alınacak değişiklik",
            "value": "1"
          }
        ],
        "flows": [
          "Ctrl+Z",
          "Ctrl+Enter"
        ]
      },
      {
        "title": "Ctrl+. ve set bu kadar",
        "text": [
          "20. dakikada Ctrl+. basıyor ve salon sessizleşiyor. Üç satır, beş hamle, yirmi dakika.",
          "Kullandığı her şeyi biliyorsun: pattern'ler ve döngüler, sample'lar, notalar, synth'ler, efektler, pattern fonksiyonları ve hepsini canlı değiştirmene izin veren bir zamanlayıcı. İşte bu <b>live coding</b>. strudel.cc'yi aç ve çal."
        ],
        "takeaway": "Canlı set, kısa bir metin ve geri alınabilir birkaç küçük hamledir.",
        "subs": {
          "mel": "$: piyano, Do minör",
          "out": "sessizlik"
        },
        "metrics": [
          {
            "label": "Set süresi",
            "value": "20:00"
          },
          {
            "label": "Kod satırı",
            "value": "3"
          },
          {
            "label": "Hamle",
            "value": "5"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mara davul pattern'ini, bas notalarını ve melodinin gamını değiştiriyor, sonra bir kez Ctrl+Enter'a basıyor. Kötü duyuluyor. Sorunu nedir?",
        "options": [
          "Üç değişiklikten hangisinin buna yol açtığını bilemez",
          "Strudel her Ctrl+Enter'da yalnızca ilk değişikliği uygular",
          "Aynı anda üç değişiklik zamanlayıcıya zaman kaybettirir",
          "Ctrl+Enter'dan sonra Ctrl+Z artık çalışmaz"
        ],
        "why": "Üç değişiklik birlikte devreye girer, yani neden herhangi biri olabilir. Her Ctrl+Enter'da tek değişiklik yaparsan şüpheli hep son düzenlemedir ve tek bir geri alma onu düzeltir."
      },
      {
        "q": "Basın sonraki 8 saniye boyunca susmasını, sonra tam olduğu gibi geri gelmesini istiyor. En küçük hamle nedir?",
        "options": [
          "$: işaretinin başına _ yazıp Ctrl+Enter'a basmak, sonra _ işaretini silmek",
          "Bas satırını silip sonra yeniden yazmak",
          "Ctrl+. basıp ardından Ctrl+Enter'a basmak",
          "Notalarını tek tek susa çevirmek"
        ],
        "why": "_$: tek bir pattern'i susturur ve kodunu yerinde bırakır. Alt çizgiyi silmek onu değişmeden geri getirir. Ctrl+. bütün partileri durdururdu."
      }
    ]
  }
});
