// 📝 Denemeler (Kitaplar → Lise → Denemeler; 17.12.2026). Kod: assets/denemeler.js
// Yeni deneme = PDF'leri ve sonuç dosyasını kitap/denemeler/ içine koy, "liste"ye ve "takvim"e ekle.
// Dosyalar: <id>.pdf (soru kitapçığı), <id>-cozumlu.pdf, <id>-sonuc.json ({ test: { h: "cevap harfleri", k: ["konu", …] } }).
// Cevap harfleri bu dosyaya YAZILMAZ: sonuç dosyası ve çözümlü PDF yalnız öğrenci "Denemeyi bitir" deyince yüklenir.
window.KK_DENEMELER = (function () {
  // ders: [ad, ilk soru, son soru, puan ağırlığı (%)]. Ağırlıklar ÖSYM kılavuzundaki yüzdelerdir.
  var TYT = [
    { id: "turkce", ad: "Türkçe", dersler: [["Türkçe", 1, 40, 33]] },
    { id: "sosyal", ad: "Sosyal Bilimler", din: [16, 20], ek: [21, 25],
      dersler: [["Tarih", 1, 5], ["Coğrafya", 6, 10], ["Felsefe", 11, 15], ["Din Kültürü", 16, 20], ["Felsefe (ek)", 21, 25]], agirlik: 17, soru: 20 },
    { id: "mat", ad: "Temel Matematik", dersler: [["Matematik", 1, 40, 33]] },
    { id: "fen", ad: "Fen Bilimleri", dersler: [["Fizik", 1, 7], ["Kimya", 8, 14], ["Biyoloji", 15, 20]], agirlik: 17, soru: 20 }
  ];
  var AYT = [
    { id: "mat", ad: "Matematik", dersler: [["Matematik", 1, 40, 30]] },
    { id: "fen", ad: "Fen Bilimleri", dersler: [["Fizik", 1, 14, 10], ["Kimya", 15, 27, 10], ["Biyoloji", 28, 40, 10]] },
    { id: "edsos", ad: "Edebiyat – Sosyal Bilimler-1", dersler: [["Türk Dili ve Edebiyatı", 1, 24, 18], ["Tarih-1", 25, 34, 7], ["Coğrafya-1", 35, 40, 5]] },
    { id: "sosyal2", ad: "Sosyal Bilimler-2", din: [35, 40], ek: [41, 46],
      dersler: [["Tarih-2", 1, 11, 8], ["Coğrafya-2", 12, 22, 8], ["Felsefe Grubu", 23, 34, 9], ["Din Kültürü", 35, 40, 5], ["Felsefe Grubu (ek)", 41, 46, 5]] }
  ];
  var liste = [];
  for (var dn = 1; dn <= 10; dn++) {
    liste.push({ id: "tyt-" + dn, tur: "tyt", ad: "TYT Deneme " + dn, sure: 165, testler: TYT, bilgi: "120 soru · 165 dakika" },
      { id: "ayt-" + dn, tur: "ayt", ad: "AYT Deneme " + dn, sure: 180, testler: AYT, bilgi: "80 soru · 180 dakika",
        alanlar: { say: ["Sayısal", "mat", "fen"], ea: ["Eşit Ağırlık", "mat", "edsos"], soz: ["Sözel", "edsos", "sosyal2"] } });
  }
  // 📅 Yayın takvimi (26.12.2026, kullanıcı): denemeler ayın 1'inde ve 15'inde değişir; yenisi gelince eskisi "ek" gün daha durur, sonra çekilir.
  // Değişim öğrencinin tarayıcısında, Türkiye saatiyle gece 00.00'da kendiliğinden olur; siteye dokunmak gerekmez.
  // yayin: [başlama günü, o gün açılan testler]. Son sıradaki, yenisi eklenene kadar durur. Haftalık quizler için ikinci bir takvim eklenir: tarihler 7 gün arayla,
  // ayniAnda: 3 (sitede üç quiz birden durur; dördüncüsü gelince ilki çekilir), ek: 0.
  var takvim = [{ raf: "deneme", ek: 3, yayin: [
    ["2026-12-17", ["tyt-1", "ayt-1"]], ["2027-01-01", ["tyt-2", "ayt-2"]], ["2027-01-15", ["tyt-3", "ayt-3"]], ["2027-02-01", ["tyt-4", "ayt-4"]],
    ["2027-02-15", ["tyt-5", "ayt-5"]], ["2027-03-01", ["tyt-6", "ayt-6"]], ["2027-03-15", ["tyt-7", "ayt-7"]], ["2027-04-01", ["tyt-8", "ayt-8"]],
    ["2027-04-15", ["tyt-9", "ayt-9"]], ["2027-05-01", ["tyt-10", "ayt-10"]]] }];
  // Taramaların yeni konusu. Her taramada önceki konular da sorulur.
  ["Sayılar", "Tek – çift sayılar, pozitif – negatif sayılar, işlem yeteneği", "Ardışık sayılar, asal sayılar, faktöriyel, sayı basamakları",
    "Bölme ve bölünebilme", "EBOB", "EKOK", "Üslü sayılar", "Köklü sayılar", "Birinci dereceden denklemler", "Basit eşitsizlikler", "Mutlak değer",
    "Çarpanlara ayırma", "Oran – orantı", "Denklem kurma, sayı, kesir ve yaş problemleri", "İşçi ve havuz problemleri",
    "Yüzde, kâr – zarar, karışım ve faiz problemleri", "Hareket ve grafik problemleri", "Mantık", "Kümeler", "Bütün konular (genel tekrar)"
  ].forEach(function (konu, i) {
    var n = i + 1, s = n === 20 ? 40 : 20, dk = n === 20 ? 75 : 40;
    liste.push({ id: "tarama-" + n, tur: "tarama", no: n, ad: "Konu Tarama " + n, konu: konu, sure: dk, bilgi: s + " soru · " + dk + " dakika",
      testler: [{ id: "mat", ad: "Matematik", dersler: [["Matematik", 1, s]] }] });
  });
  // 📐 Altyapı seviye testleri (20.12.2026): level level, her test 10 soru. Süre TYT temposu: 165 dk / 120 soru × 10 ≈ 14 dk.
  ["Toplama – çıkarma", "Çarpma – bölme ve işlem önceliği", "Çok basamaklı sayılarla çarpma – bölme",
    "Büyük sayılarla çarpma – bölme", "İşlem önceliği ve artı – eksi işaretleri",
    "Karışık işlemler ve iç içe parantez", "Genel tekrar: dört işlem",
    "Harfli ifadeler ve parantez açma", "Harfli ifadeler: karışık parantezler", "Sadeleştirme", "Basit denklemler", "Parantezli denklemler", "Genel tekrar: harfli ifadeler ve denklemler",
    "Rasyonel sayılar", "Rasyonel sayılar: merdivenli işlemler", "Ondalık sayılar", "Ondalık sayılar: karışık ve devirli", "Oran – orantı ve rasyonel denklemler",
    "Rasyonel denklemler: paydada bilinmeyen", "Rasyonel denklemler: payda eşitleme", "Rasyonel denklemler: karışık", "Genel tekrar: kesirler ve denklemler",
    "İki bilinmeyenli denklemler", "Basit eşitsizlikler", "Mutlak değer", "Üslü ifadeler", "Üslü denklemler", "Köklü ifadeler", "Köklü ifadeler: çarpma ve bölme",
    "Çarpanlara ayırma ve denklemler"].forEach(function (konu, i) {
    liste.push({ id: "altyapi-" + (i + 1), tur: "altyapi", no: i + 1, ad: "Altyapı Seviye Testi " + (i + 1), konu: konu, sure: 14, bilgi: "10 soru · 14 dakika",
      testler: [{ id: "mat", ad: "Matematik", dersler: [["Matematik", 1, 10]] }] });
  });
  // 📐 Matematik altyapı seviye testleri (20.12.2026): aynı 23 kitapçık üç bölümde durur (9, 10 ve 14'ün AYT nüshasında MEB dışı 4 soru değişik: -ayt), kâğıtta süre ve bölüm adı yazmaz; süre buradadır.
  // calculus ve ap: soru başına 2,5 dk = 25 dk · ileri (AYT altyapısı): AYT temposu, 180 dk / 80 soru × 10 ≈ 22 dk. Son test genel sınavdır.
  ["Fonksiyonlarda değer bulma", "Fonksiyonlarda işlemler ve fark oranı", "Bileşke fonksiyon", "Ters fonksiyon", "Tanım kümesi", "Grafik okuma", "Genel tekrar: fonksiyonlar",
    "Doğrunun eğimi ve denklemi", "Polinomlar", "Rasyonel ifadeler", "İkinci dereceden denklemler", "Parabol", "Eşitsizlikler ve işaret tablosu", "Genel tekrar: cebir ve grafikler",
    "Açılar ve dik üçgende trigonometri", "Birim çember ve trigonometrik değerler", "Trigonometrik özdeşlikler", "Toplam – fark ve iki kat açı", "Trigonometrik denklemler ve grafikler",
    "Üstel fonksiyon ve logaritma", "Logaritma kuralları ve denklemler", "Genel tekrar: trigonometri ve logaritma", "Genel sınav"].forEach(function (konu, i) {
    [["calculus", "Calculus", 25], ["ap", "AP Calculus", 25], ["ileri", "AYT", 22]].forEach(function (b) {
      liste.push({ id: b[0] + "-" + (i + 1), dosya: "matematik-" + (i + 1) + (b[0] === "ileri" && [9, 10, 14].indexOf(i + 1) >= 0 ? "-ayt" : ""), tur: b[0], bolum: b[1], no: i + 1, ad: "Matematik Altyapı Seviye Testi " + (i + 1), konu: konu, sure: b[2], bilgi: "10 soru · " + b[2] + " dakika",
        testler: [{ id: "mat", ad: "Matematik", dersler: [["Matematik", 1, 10]] }] });
    });
  });
  // 🌍 TMUA denemeleri (26.12.2026; sinavlar.html#tmua). sirali: bölümler sırayla açılır, her birinin kendi süresi (sure) var, 2. bölüme geçince
  // 1. bölüme dönülmez. dogru: yanlış cevap puan götürmez, net yok. sik: her sorunun şık sayısı (A–H). Bölüm PDF'leri <id>-1.pdf, <id>-2.pdf.
  // Dosyalar ve sik satırları gizli depoda kitaplar/ozel-dersler/tmua/site-uret.py ile üretilir.
  [["65566576657676676667", "55864688586685846888"],
    ["56565556656776766766", "56558865586585876868"],
    ["55555555567767666676", "55858665785568658688"],
    ["55755565755766666676", "85588858785584666688"],
    ["56555565557567676676", "55585886885688866888"]].forEach(function (s, i) {
    liste.push({ id: "tmua-" + (i + 1), tur: "tmua", no: i + 1, ad: "TMUA Deneme " + (i + 1), sure: 75, bilgi: "2 bölüm · 40 soru · 75 + 75 dakika", sirali: true, dogru: true, harf: "ABCDEFGH",
      testler: [{ id: "p1", ad: "1. bölüm · Paper 1", dersler: [["Paper 1", 1, 20]], sik: s[0] }, { id: "p2", ad: "2. bölüm · Paper 2", dersler: [["Paper 2", 1, 20]], sik: s[1] }] });
  });
  var ileriGruplari = [["Fonksiyonlar", 1, 7], ["Doğru, polinom, denklem ve parabol", 8, 14], ["Trigonometri", 15, 19], ["Logaritma ve genel tekrar", 20, 22]];
  // Listede testler bu başlıklar altında açılıp kapanır: [ad, ilk test, son test]
  var altyapiGruplari = [["Dört işlem", 1, 7], ["Harfli ifadeler ve denklemler", 8, 13], ["Kesirler, ondalık sayılar ve rasyonel denklemler", 14, 22],
    ["Denklem sistemleri, eşitsizlik ve mutlak değer", 23, 25], ["Üslü, köklü ifadeler ve çarpanlara ayırma", 26, 30]];
  return { altyapiGruplari: altyapiGruplari, ileriGruplari: ileriGruplari, taban: "/kitap/denemeler/", surum: "20261220", takvim: takvim, liste: liste };
})();
