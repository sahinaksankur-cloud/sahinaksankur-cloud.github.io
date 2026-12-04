// 📘 Kitaplar sayfasının veri dosyası (kitaplar.html, assets/kitaplar.js).
// Yeni kitap = bu dosyaya ekleme; sayfa koduna dokunulmaz.
// PDF'ler bu depoda: kitap/ → https://kuzeykampuscalculus.com/kitap/
// Dosya adları kendiliğinden çıkar: <taban><klasor>/<ders no, noktalar tire>-anlatim.pdf | -calisma.pdf,
// bölüm testi: <klasor>/<bölüm no>-test-<n>.pdf  (ör. lise/fonksiyonlar/1-1-1-anlatim.pdf, 1-1-test-2.pdf)
// Ders alanları: video = YouTube linki (boşsa "yakında").
// ⚡ Hızlı Test: kitapta hizliDosya (soru dosyası), bölümde hizliTest (Testler'deki konu id); sorular dersin no'suyla (ders alanı) seçilir.
// Bölümde hizliTest yoksa o bölümün derslerinde Hızlı Test "yakında" görünür.
window.KK_KITAPLAR = {
  taban: "/kitap/",
  raflar: [
    {
      id: "lise", ad: "Lise", ikon: "🏫",
      kitaplar: [
        {
          id: "fonksiyonlar", ad: "Fonksiyonlar", klasor: "lise/fonksiyonlar", hizliDosya: "data/yks-fonksiyonlar.js",
          bolumler: [
            { no: "1.1", ad: "Fonksiyonlara Giriş", testler: 2, hizliTest: "yks-fonk-1", dersler: [
              { no: "1.1.1", ad: "Fonksiyon Kavramı ve Tanımı" },
              { no: "1.1.2", ad: "Fonksiyon Olma Şartları" },
              { no: "1.1.3", ad: "Tanım, Değer ve Görüntü Kümeleri" },
              { no: "1.1.4", ad: "Grafikten Fonksiyon Belirleme" }
            ] },
            { no: "1.2", ad: "Fonksiyonlarda Temel Özellikler", testler: 2, hizliTest: "yks-fonk-2", dersler: [
              { no: "1.2.1", ad: "Fonksiyonlarda Değer Bulma" },
              { no: "1.2.2", ad: "Tanım ve Görüntü Kümesi Bulma" }
            ] },
            { no: "1.3", ad: "Fonksiyon Türleri", testler: 3, hizliTest: "yks-fonk-3", dersler: [
              { no: "1.3.1", ad: "Birebir Fonksiyon" },
              { no: "1.3.2", ad: "Örten ve İçine Fonksiyon" },
              { no: "1.3.3", ad: "Birim Fonksiyon" },
              { no: "1.3.4", ad: "Sabit Fonksiyon" },
              { no: "1.3.5", ad: "Doğrusal Fonksiyon" },
              { no: "1.3.6", ad: "Parçalı Fonksiyon" },
              { no: "1.3.7", ad: "Mutlak Değer Fonksiyonu" },
              { no: "1.3.8", ad: "Tek ve Çift Fonksiyonlar" }
            ] },
            { no: "1.4", ad: "Fonksiyonlarda İşlemler", testler: 2, hizliTest: "yks-fonk-4", dersler: [
              { no: "1.4.1", ad: "Fonksiyonlarda Dört İşlem" },
              { no: "1.4.2", ad: "Bileşke Fonksiyon" },
              { no: "1.4.3", ad: "Ters Fonksiyon" }
            ] },
            { no: "1.5", ad: "Fonksiyon Grafikleri", testler: 7, dersler: [
              { no: "1.5.1", ad: "Grafik Çizmenin Temelleri" },
              { no: "1.5.2", ad: "Temel Grafikler" },
              { no: "1.5.3", ad: "Öteleme" },
              { no: "1.5.4", ad: "Yansıma" },
              { no: "1.5.5", ad: "Mutlak Değerli Fonksiyonların Grafikleri" },
              { no: "1.5.6", ad: "Grafik Okuma ve Yorumlama" },
              { no: "1.5.7", ad: "Grafikte Ters Fonksiyon ve Bileşke" }
            ] }
          ]
        }
      ]
    },
    { id: "yks", ad: "YKS", ikon: "📘", kitaplar: [] },
    { id: "universite", ad: "Üniversite (Calculus)", kisa: "Üniversite", ikon: "🎓", kitaplar: [] }
  ]
};
