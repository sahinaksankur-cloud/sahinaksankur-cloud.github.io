// 📝 Denemeler (Kitaplar → Lise → Denemeler; 17.12.2026). Kod: assets/denemeler.js
// Yeni deneme = PDF'leri ve sonuç dosyasını kitap/denemeler/ içine koy, aşağıya ekle, gerekiyorsa "haftanin"ı değiştir.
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
  var liste = [
    { id: "tyt-1", tur: "tyt", ad: "TYT Deneme 1", sure: 165, testler: TYT, bilgi: "120 soru · 165 dakika" },
    { id: "ayt-1", tur: "ayt", ad: "AYT Deneme 1", sure: 180, testler: AYT, bilgi: "80 soru · 180 dakika",
      alanlar: { say: ["Sayısal", "mat", "fen"], ea: ["Eşit Ağırlık", "mat", "edsos"], soz: ["Sözel", "edsos", "sosyal2"] } }
  ];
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
  return { taban: "/kitap/denemeler/", surum: "20261217", haftanin: ["tyt-1", "ayt-1"], liste: liste };
})();
