// 🌍 Uluslararası Sınavlar sayfasının verisi (sinavlar.html, assets/sinavlar.js). 18.12.2026 kullanıcı:
// "Sınava hazırlanıyorum" altında ulusal + uluslararası sınav dokümanları. Kitaplar ve
// (26.12.2026, kullanıcı) TMUA denemeleri: deneme: true. Öbür sınavların denemeleri henüz sitede yok.
// Kitap PDF'leri: kitap/sinavlar/<dosya>.pdf (kaynak gizli depoda kitaplar/ozel-dersler/, çıktı iCloud "Özel Dersler").
// 19.12.2026: Kitaplar sayfasındaki "Uluslararası Sınavlar" sekmesi de bu listeden kurulur (assets/kitaplar.js).
// YENİ KİTAP EKLEMEK: PDF'i kitap/sinavlar/<dosya>.pdf olarak koy (yalnız kullanıcının açık onayıyla), sonra o sınavın
// kitaplar listesine { dosya: "<dosya>", ad: "...", bilgi: "..." } satırını ekle. İki sayfada birden çıkar.
// Chapter/section olarak bölünmüş kitap: data/kitaplar.js'te raf (sinav: "<id>") + burada { raf: "<raf id>", ... }. Bir rafta iki kitap varsa ikisine de grup: "<ad>" (TARA).
// AP Calculus: ayrı konu kitabı yok; kitaplar listesindeki PDF'ler derslerin altında çıkar. Calculus kitabındaki (data/kitaplar.js → raf "universite") AP dersleri listelenir.
window.KK_SINAVLAR = {
  taban: "/kitap/sinavlar/",
  sinavlar: [
    {
      id: "esat", ad: "ESAT", ikon: "⚙️", uzun: "Engineering and Science Admissions Test",
      bilgi: "Mühendislik ve fen bölümlerine başvuranların girdiği giriş sınavı. Modüllerden oluşur ve Mathematics 1 herkes için zorunludur. Her modülde 40 dakikada 27 soru çözülür, hesap makinesi kullanılmaz.",
      kitaplar: [
        { raf: "esat-m1", ad: "ESAT – Mathematics 1 (English)", bilgi: "Chapter 1–12 · tamamen İngilizce · section section" }
      ]
    },
    {
      id: "tmua", ad: "TMUA", ikon: "➗", uzun: "Test of Mathematics for University Admission",
      bilgi: "Matematik, bilgisayar ve ekonomi bölümleri için matematik sınavı. İki kâğıttan oluşur, her birinde 75 dakikada 20 soru çözülür. 1. kâğıt matematik bilgisini, 2. kâğıt matematiksel akıl yürütmeyi ölçer.",
      deneme: true,  // data/denemeler.js'te tur: "tmua"
      kitaplar: [],
      yakinda: "TMUA kitabı hazırlanıyor. O zamana kadar ESAT kitaplarındaki cebir, fonksiyonlar, trigonometri ve diziler TMUA'nın 1. kâğıdında da işine yarar.",
      bak: "esat"
    },
    {
      id: "tara", ad: "TARA", ikon: "🧠", uzun: "Test of Academic Reasoning for Admissions",
      bilgi: "Akıl yürütme sınavı. Problem Solving, Critical Thinking ve bir yazma görevinden oluşur. Buradaki iki kitap ilk iki kısmı kapsar.",
      kitaplar: [
        { raf: "tara", grup: "ps", ad: "TARA – Problem Solving", bilgi: "Chapter 1–15 · Türkçe anlatım, İngilizce sorular" },
        { raf: "tara", grup: "ct", ad: "TARA – Critical Thinking", bilgi: "Chapter 0–8 · Türkçe anlatım, İngilizce sorular" }
      ]
    },
    {
      id: "sat", ad: "SAT", ikon: "🇺🇸", uzun: "SAT Math",
      bilgi: "ABD üniversitelerine başvuruda kullanılan sınav. Matematik kısmı 35'er dakikalık iki modülden oluşur, toplam 44 soru vardır ve hesap makinesi serbesttir.",
      kitaplar: [
        { raf: "sat", ad: "SAT – Math", bilgi: "Chapter 1–29 · İngilizce · section section" }
      ]
    },
    {
      id: "ap", ad: "AP Calculus", ikon: "📐", uzun: "AP Calculus AB · BC",
      bilgi: "College Board'un Calculus sınavları. AB limit, türev, integral ve diferansiyel denklemleri kapsar. BC bunların hepsine ek olarak parametrik denklemleri, polar koordinatları ve serileri de içerir. Aşağıdaki dersler Calculus kitabımızdan yalnız AP'de çıkan kısımlardır.",
      ap: true,
      kitaplar: [
        { dosya: "ap-graph-analysis", ad: "AP Calculus – Graph Analysis Questions", bilgi: "3 soru · AB ve BC · İngilizce · puanlamalı çözümler" }
      ]
    }
  ],
  // AP durumu: Calculus kitabındaki section kapaklarındaki etiketlerle aynı (gizli depo sablon/calc.typ → ap-disi, bolumler/10-ortak, 11-ortak).
  // varsayilan: o chapter'da etiketsiz dersin türü; "ab" = AB ve BC, "bc" = yalnız BC. yok: AP'de çıkmayan dersler.
  ap: {
    "calculus-2": { varsayilan: "ab", yok: ["2.5.4"] },
    "calculus-3": { varsayilan: "ab", yok: ["3.9.3"] },
    "calculus-4": { varsayilan: "ab", yok: ["4.5.3", "4.5.4", "4.7.1", "4.7.2"] },
    "calculus-5": { varsayilan: "ab" },
    "calculus-6": { varsayilan: "ab", bc: ["6.3.1", "6.3.2"],
      yok: ["6.2.1", "6.2.2", "6.4.1", "6.5.1", "6.5.2", "6.5.3", "6.6.1", "6.6.2", "6.6.3"] },
    "calculus-7": { varsayilan: "ab", yok: ["7.1.1", "7.1.2", "7.1.3", "7.4.1", "7.4.2", "7.4.3", "7.5.2"] },
    "calculus-8": { varsayilan: "bc", ab: ["8.6.1"],
      yok: ["8.1.3", "8.2.1", "8.2.2", "8.2.3", "8.3.1", "8.3.2", "8.3.3", "8.4.2", "8.4.3", "8.5.2",
        "8.6.2", "8.6.3", "8.7.3", "8.8.1", "8.8.2"] },
    "calculus-9": { varsayilan: "ab", bc: ["9.1.3", "9.4.3"],
      yok: ["9.2.1", "9.2.2", "9.3.2", "9.3.3", "9.4.1", "9.4.2", "9.5.1", "9.5.2"] },
    "calculus-10": { varsayilan: "bc", yok: ["10.1.5", "10.2.8", "10.3.4", "10.5.2", "10.6.4", "10.10.1", "10.10.4"] },
    "calculus-11": { varsayilan: "bc", yok: ["11.2.4", "11.2.5", "11.2.7", "11.2.8", "11.5.7",
      "11.6.1", "11.6.2", "11.6.3", "11.6.4", "11.6.5", "11.6.6", "11.6.7", "11.6.8",
      "11.7.1", "11.7.2", "11.7.3", "11.7.4", "11.7.5", "11.7.6"] }
  }
};
