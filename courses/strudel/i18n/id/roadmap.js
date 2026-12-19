// Bahasa Indonesia: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Kenalan dengan REPL",
      "phase": "Suara pertama",
      "intro": [
        "Strudel adalah alat musik yang kamu mainkan dengan mengetik. Ia berjalan di tab browser di strudel.cc: tulis satu baris, tekan Ctrl+Enter, dengarkan ia berulang; ubah barisnya, tekan lagi, dan musiknya berubah tanpa berhenti.",
        "• Ctrl+Enter memutar atau memperbarui. Ctrl+. menghentikan.",
        "• Contoh yang dipakai sepanjang kursus: Mara membangun satu track, baris demi baris, untuk set live 20 menit."
      ]
    },
    "step-1": {
      "title": "Siklus: jamnya",
      "phase": "Suara pertama",
      "intro": [
        "Strudel tidak menghitung ketukan, ia menghitung siklus. Semua yang ada di dalam tanda kutip dipadatkan ke satu siklus, jadi lebih banyak suara berarti suara lebih cepat, bukan loop lebih panjang.",
        "• Secara default satu siklus berlangsung 2 detik: satu birama 4/4 pada 120 BPM.",
        "• `setcpm` mengatur tempo dalam siklus per menit."
      ]
    },
    "step-2": {
      "title": "Kurung: waktu di dalam waktu",
      "phase": "Suara pertama",
      "intro": [
        "Tiga jenis kurung dan dua operator membentuk waktu di dalam satu siklus: kurung siku berbagi satu slot, `*` dan `/` mempercepat dan memperlambat, dan kurung sudut bergiliran, satu item per siklus."
      ]
    },
    "step-3": {
      "title": "Lapisan dan ritme",
      "phase": "Suara pertama",
      "intro": [
        "Sebuah beat adalah beberapa lapisan yang bermain bersamaan. Koma menumpuk lapisan di dalam satu string, `$:` memulai pattern terpisah yang bisa kamu bisukan sendiri, dan kurung biasa menyebar pukulan secara merata dengan algoritma Euclidean.",
        "• `bd(3,8)` berarti 3 pukulan disebar ke 8 langkah."
      ]
    },
    "step-4": {
      "title": "Sample",
      "phase": "Suara pertama",
      "intro": [
        "Sample adalah file audio pendek. Satu nama suara menunjuk ke satu folder berisi sample: pilih satu dengan nomor, ganti seluruh drum machine dengan `bank`, muat punyamu sendiri dari URL, dan potong rekaman panjang menjadi bagian-bagian yang bisa dimainkan."
      ]
    },
    "step-5": {
      "title": "Not",
      "phase": "Melodi",
      "intro": [
        "Suara bernada memakai `note`: sebuah huruf dengan oktaf, atau angka di mana 60 adalah C tengah dan setiap langkah adalah satu tuts piano. `@` memanjangkan not dan `!` mengulangnya."
      ]
    },
    "step-6": {
      "title": "Tangga nada dan akor",
      "phase": "Melodi",
      "intro": [
        "Tangga nada adalah sekumpulan not yang enak didengar bersama. Tulis melodi sebagai posisi di tangga nada dan tidak ada angka yang bisa salah; sebut nama akor dan biarkan Strudel memilih not mana yang dimainkan."
      ]
    },
    "step-7": {
      "title": "Synth",
      "phase": "Melodi",
      "intro": [
        "Synth membuat suara dari gelombang yang berulang, bukan dari rekaman. Bentuk gelombang menentukan seberapa terang suaranya, dan envelope membentuk seberapa keras setiap not dari awal sampai akhir."
      ]
    },
    "step-8": {
      "title": "Efek",
      "phase": "Bentuk suaranya",
      "intro": [
        "Efek mengubah suara setelah suara itu dibuat: filter membuang nada tinggi, delay mengulangnya, reverb menaruhnya di sebuah ruangan. Urutannya ditetapkan oleh Strudel, bukan oleh urutan kamu menulisnya.",
        "• Delay dan reverb dipakai bersama oleh semua pattern di orbit yang sama."
      ]
    },
    "step-9": {
      "title": "Sinyal",
      "phase": "Bentuk suaranya",
      "intro": [
        "Sinyal adalah nilai yang bergerak mulus seiring waktu, seperti tangan yang pelan-pelan memutar kenop. Pakai sinyal di mana pun angka bisa ditaruh: sine pada volume, ramp pada filter."
      ]
    },
    "step-10": {
      "title": "Trik waktu",
      "phase": "Ubah pattern",
      "intro": [
        "Fungsi pattern menerima satu pattern dan mengembalikan pattern yang sudah diubah: lebih cepat, terbalik, atau dengan salinan yang digeser di atasnya. Satu baris pendek mengubah loop polos menjadi sesuatu yang terus bergerak."
      ]
    },
    "step-11": {
      "title": "Peluang dan syarat",
      "phase": "Ubah pattern",
      "intro": [
        "Loop yang tidak pernah berubah jadi membosankan dalam semenit. Buang pukulan secara acak, ubah setiap siklus keempat, atau pertahankan notnya dan paksakan ritme baru padanya.",
        "• Keacakan di Strudel hanya bergantung pada waktu, jadi siklus yang sama selalu terdengar sama."
      ]
    },
    "step-12": {
      "title": "Di balik layar",
      "phase": "Main live",
      "intro": [
        "Pattern bukan daftar not. Ia sebuah fungsi: tanyakan satu rentang waktu padanya dan ia menjawab dengan event di dalamnya. Satu gagasan itu menjelaskan kenapa kamu bisa mengubah kode saat musik bermain."
      ]
    },
    "step-13": {
      "title": "Main live",
      "phase": "Main live",
      "intro": [
        "Set live adalah beberapa pattern yang kamu masukkan, ubah, dan keluarkan selagi orang mendengarkan. Lihat apa yang bermain, buat setiap perubahan tetap kecil, dan selalu tahu cara kembali ke hening."
      ]
    }
  }
});
