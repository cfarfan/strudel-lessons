// Türkçe: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "REPL ile tanış",
      "phase": "İlk sesler",
      "intro": [
        "Strudel, yazarak çaldığın bir müzik aletidir. strudel.cc adresinde, bir tarayıcı sekmesinde çalışır: bir satır yaz, Ctrl+Enter'a bas, loop olarak dinle; satırı değiştir, yine bas, müzik durmadan değişir.",
        "• Ctrl+Enter çalar ya da günceller. Ctrl+. durdurur.",
        "• Kurs boyunca örnek: Mara, 20 dakikalık bir canlı set için satır satır tek bir parça kuruyor."
      ]
    },
    "step-1": {
      "title": "Döngüler: saat",
      "phase": "İlk sesler",
      "intro": [
        "Strudel vuruşları saymaz, döngüleri sayar. Tırnakların içindeki her şey tek bir döngüye sıkıştırılır; yani daha çok ses daha hızlı ses demektir, daha uzun bir loop değil.",
        "• Varsayılan olarak bir döngü 2 saniye sürer: 120 BPM'de 4/4'lük bir ölçü.",
        "• `setcpm` tempoyu dakikadaki döngü sayısı olarak ayarlar."
      ]
    },
    "step-2": {
      "title": "Parantezler: zamanın içinde zaman",
      "phase": "İlk sesler",
      "intro": [
        "Üç çeşit parantez ve iki operatör döngünün içindeki zamanı biçimlendirir: köşeli parantezler tek bir dilimi paylaşır, `*` ve `/` hızlandırır ve yavaşlatır, açılı parantezler sırayla çalar, her döngüde bir öğe."
      ]
    },
    "step-3": {
      "title": "Katmanlar ve ritimler",
      "phase": "İlk sesler",
      "intro": [
        "Bir beat, aynı anda çalan birkaç sıradır. Virgül sıraları tek bir metnin içinde üst üste koyar, `$:` tek başına susturabileceğin ayrı bir pattern başlatır, yuvarlak parantezler de vuruşları Öklid algoritmasıyla eşit aralıklarla dağıtır.",
        "• `bd(3,8)`, 8 adıma dağıtılmış 3 vuruş demektir."
      ]
    },
    "step-4": {
      "title": "Sample'lar",
      "phase": "İlk sesler",
      "intro": [
        "Sample kısa bir ses dosyasıdır. Bir ses adı, bunlarla dolu bir klasörü gösterir: numarayla birini seç, `bank` ile bütün davul makinesini değiştir, bir URL'den kendi sample'larını yükle ve uzun bir kaydı çalınabilir parçalara böl."
      ]
    },
    "step-5": {
      "title": "Notalar",
      "phase": "Melodi",
      "intro": [
        "Perdesi olan sesler bir `note` alır: oktavıyla birlikte bir harf ya da bir sayı; 60 orta Do'dur ve her adım bir piyano tuşudur. `@` bir notayı uzatır, `!` onu tekrarlar."
      ]
    },
    "step-6": {
      "title": "Gamlar ve akorlar",
      "phase": "Melodi",
      "intro": [
        "Gam, birlikte iyi duyulan bir nota kümesidir. Melodileri gamdaki konumlar olarak yaz, hiçbir sayı yanlış olamaz; bir akorun adını ver, hangi notaların çalacağını Strudel seçsin."
      ]
    },
    "step-7": {
      "title": "Synth'ler",
      "phase": "Melodi",
      "intro": [
        "Synth, sesi bir kayıttan değil, tekrar eden bir dalgadan üretir. Dalganın şekli sesin ne kadar parlak olduğunu belirler, bir zarf da her notanın baştan sona ne kadar gür olduğunu biçimlendirir."
      ]
    },
    "step-8": {
      "title": "Efektler",
      "phase": "Sesi biçimlendir",
      "intro": [
        "Efektler bir sesi üretildikten sonra değiştirir: filtre tizleri alır, delay sesi tekrarlar, reverb onu bir odaya koyar. Sıralarını Strudel belirler, senin yazdığın sıra değil.",
        "• Delay ve reverb, aynı orbit'teki bütün pattern'ler arasında paylaşılır."
      ]
    },
    "step-9": {
      "title": "Sinyaller",
      "phase": "Sesi biçimlendir",
      "intro": [
        "Sinyal, zaman içinde yumuşakça değişen bir değerdir; bir düğmeyi yavaşça çeviren bir el gibi. Sayı yazılan her yerde bir sinyal kullanabilirsin: ses düzeyinde bir sinüs, filtrede bir rampa."
      ]
    },
    "step-10": {
      "title": "Zaman numaraları",
      "phase": "Pattern'leri dönüştür",
      "intro": [
        "Pattern fonksiyonları bir pattern alır ve değişmiş bir pattern geri verir: daha hızlı, tersten ya da üstüne kaydırılmış bir kopyayla. Kısa bir satır, düz bir loop'u hep hareket eden bir şeye çevirir."
      ]
    },
    "step-11": {
      "title": "Şans ve koşullar",
      "phase": "Pattern'leri dönüştür",
      "intro": [
        "Hiç değişmeyen bir loop bir dakikada sıkıcı olur. Vuruşları rastgele düşür, her dördüncü döngüde değiştir ya da notaları tutup onlara yeni bir ritim dayat.",
        "• Strudel'de rastgelelik yalnızca zamana bağlıdır, bu yüzden aynı döngü her zaman aynı duyulur."
      ]
    },
    "step-12": {
      "title": "Kaputun altında",
      "phase": "Canlı çal",
      "intro": [
        "Pattern bir nota listesi değildir. Bir fonksiyondur: ona bir zaman aralığını sor, o da içindeki olaylarla cevap versin. Müzik çalarken kodu neden değiştirebildiğini bu tek fikir açıklar."
      ]
    },
    "step-13": {
      "title": "Canlı çalmak",
      "phase": "Canlı çal",
      "intro": [
        "Canlı set, insanlar dinlerken içeri aldığın, değiştirdiğin ve çıkardığın birkaç pattern'dir. Neyin çaldığını gör, her değişikliği küçük tut ve sessizliğe nasıl döneceğini hep bil."
      ]
    }
  }
}
);
