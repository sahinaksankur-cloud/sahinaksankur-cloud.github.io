// 📘 Kitaplar sayfasının veri dosyası (kitaplar.html, assets/kitaplar.js).
// Yeni kitap = bu dosyaya ekleme; sayfa koduna dokunulmaz.
// PDF'ler bu depoda: kitap/ → https://kuzeykampuscalculus.com/kitap/
// Dosya adları kendiliğinden çıkar: <taban><klasor>/<ders no, noktalar tire>-anlatim.pdf | -calisma.pdf,
// bölüm testi: <klasor>/<bölüm no>-test-<n>.pdf  (ör. lise/fonksiyonlar/1-1-1-anlatim.pdf, 1-1-test-2.pdf)
// Ders alanları: video = YouTube linki (boşsa "yakında"); videoTarih = zamanlanmış yayın anı (o ana kadar "yakında", sonra düğme kendiliğinden açılır); calisma: false = dersin çalışma soruları yok ("yakında").
// ⚡ Hızlı Test: kitapta hizliDosya (soru dosyası), bölümde hizliTest (Testler'deki konu id ya da birkaç konu id dizisi); sorular dersin no'suyla (ders alanı) seçilir.
// Bölümde hizliTest yoksa o bölümün derslerinde Hızlı Test "yakında" görünür.
// ust: üst sekme (06.12.2026: üstte Lise · Üniversite; Lise'nin altında TYT · AYT alt sekmeleri). ust yoksa raf kendi başına üst sekmedir.
// 🌍 Uluslararası Sınavlar (19.12.2026): alt sekmeler (ESAT, TMUA, TARA, SAT, AP Calculus) data/sinavlar.js'ten kendiliğinden kurulur.
// Yeni uluslararası kitap = data/sinavlar.js'te o sınavın kitaplar listesine bir satır; buraya dokunulmaz.
// Yalnız chapter/section olarak bölünmüş kitap (ESAT M1 gibi) burada raf olarak durur: rafta sinav: "<sınav id>".
window.KK_KITAPLAR = {
  taban: "/kitap/",
  ustler: { lise: { ad: "Lise", ikon: "🏫" }, uluslararasi: { ad: "Uluslararası Sınavlar", ikon: "🌍" } },
  raflar: [
    {
      id: "tyt", ust: "lise", ad: "TYT · Temel Matematik", kisa: "TYT", ikon: "📗",
      kitaplar: [
        {
          id: "sayilar", ad: "Fasikül 1 – Sayılar", klasor: "lise/sayilar", sorular: true, akis: "20261225c", hizliDosya: "data/yks-sorular.js", gizle: "20261211",
          bolumler: [
            { no: "1.1", ad: "Rakamlar", testler: 1, hizliTest: "yks-rakam", dersler: [
              { no: "1.1.1", ad: "Rakamlar", video: "https://youtu.be/3qP5yqLdKC0", videoTarih: "2026-12-18T12:00:00+03:00" }
            ] },
            { no: "1.2", ad: "Doğal Sayılar", testler: 3, hizliTest: "yks-dogal", dersler: [
              { no: "1.2.1", ad: "Doğal Sayılar", video: "https://youtu.be/t4622EBTkTQ", videoTarih: "2026-12-19T12:00:00+03:00" }
            ] },
            { no: "1.3", ad: "Tam Sayılar", testler: 2, hizliTest: "yks-tam", dersler: [
              { no: "1.3.1", ad: "Tam Sayılar ve Sayı Doğrusu", video: "https://youtu.be/YbouRbZ9iz8", videoTarih: "2026-12-20T12:00:00+03:00" },
              { no: "1.3.2", ad: "Tam Sayılarda Dört İşlem", video: "https://youtu.be/sumoueKB4N4", videoTarih: "2026-12-21T12:00:00+03:00" }
            ] },
            { no: "1.4", ad: "Rasyonel Sayılar", testler: 3, hizliTest: ["yks-rasyonel", "yks-kesir"], dersler: [
              { no: "1.4.1", ad: "Kesir Nedir?", video: "https://youtu.be/nJd2nH2wv9I", videoTarih: "2026-12-22T12:00:00+03:00" },
              { no: "1.4.2", ad: "Kesir Türleri ve Karşılaştırma" },
              { no: "1.4.3", ad: "Kesirlerde Dört İşlem" }
            ] },
            { no: "1.5", ad: "Ondalık Sayılar", testler: 2, hizliTest: "yks-ondalik", dersler: [
              { no: "1.5.1", ad: "Ondalık Sayılar Nedir?" },
              { no: "1.5.2", ad: "Ondalık Sayılarda Dört İşlem" },
              { no: "1.5.3", ad: "Devirli Ondalık Sayılar" }
            ] },
            { no: "1.6", ad: "Reel Sayılar", testler: 2, hizliTest: ["yks-irrasyonel", "yks-reel", "yks-tanimsiz"], dersler: [
              { no: "1.6.1", ad: "İrrasyonel Sayılar" },
              { no: "1.6.2", ad: "Reel Sayılar" },
              { no: "1.6.3", ad: "Tanımsız İfadeler" }
            ] }
          ]
        },
        {
          id: "temel-kavramlar", ad: "Fasikül 2 – Temel Kavramlar", klasor: "lise/temel-kavramlar", hizliDosya: "data/yks-tyt-ek.js",
          bolumler: [
            { no: "2.1", ad: "Tek ve Çift Sayılar", testler: 1, hizliTest: "yks-tekcift", dersler: [
              { no: "2.1.1", ad: "Tek ve Çift Sayılar" }
            ] },
            { no: "2.2", ad: "Pozitif ve Negatif Sayılar", testler: 1, hizliTest: "yks-pozneg", dersler: [
              { no: "2.2.1", ad: "Pozitif ve Negatif Sayılar" }
            ] },
            { no: "2.3", ad: "İşlem Yeteneği", testler: 1, hizliTest: "yks-islem", dersler: [
              { no: "2.3.1", ad: "İşlem Yeteneği" }
            ] },
            { no: "2.4", ad: "Ardışık Sayılar", testler: 2, hizliTest: "yks-ardisik", dersler: [
              { no: "2.4.1", ad: "Ardışık Sayılar ve Terim Sayısı" },
              { no: "2.4.2", ad: "Ardışık Sayıların Toplamı" }
            ] },
            { no: "2.5", ad: "Asal Sayılar", testler: 1, hizliTest: "yks-asal", dersler: [
              { no: "2.5.1", ad: "Asal Sayılar" }
            ] },
            { no: "2.6", ad: "Faktöriyel", testler: 1, hizliTest: "yks-faktoriyel", dersler: [
              { no: "2.6.1", ad: "Faktöriyel" }
            ] },
            { no: "2.7", ad: "Sayı Basamakları", testler: 1, hizliTest: "yks-basamak", dersler: [
              { no: "2.7.1", ad: "Sayı Basamakları" }
            ] }
          ]
        }
        ,{
          id: "bolme-bolunebilme", ad: "Fasikül 3 – Bölme ve Bölünebilme", klasor: "lise/bolme-bolunebilme", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "3.1", ad: "Bölme", testler: 1, hizliTest: "yks-bolme", dersler: [
              { no: "3.1.1", ad: "Bölme" }
            ] },
            { no: "3.2", ad: "Bölünebilme", testler: 1, hizliTest: "yks-bolunebilme", dersler: [
              { no: "3.2.1", ad: "Bölünebilme" }
            ] }
          ]
        }
        ,{
          id: "ebob-ekok", ad: "Fasikül 4 – EBOB – EKOK", klasor: "lise/ebob-ekok", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "4.1", ad: "EBOB", testler: 1, hizliTest: "yks-ebob", dersler: [
              { no: "4.1.1", ad: "Ortak Bölenler ve EBOB" },
              { no: "4.1.2", ad: "Bölen Sayısı ve EBOB'u Verilen Sayılar" },
              { no: "4.1.3", ad: "EBOB Problemleri" }
            ] },
            { no: "4.2", ad: "EKOK", testler: 1, hizliTest: "yks-ebob", dersler: [
              { no: "4.2.1", ad: "Ortak Katlar ve EKOK" },
              { no: "4.2.2", ad: "Kalanlı Bölmede EKOK" },
              { no: "4.2.3", ad: "EKOK Problemleri" }
            ] }
          ]
        }
        ,{
          id: "uslu-sayilar", ad: "Fasikül 5 – Üslü Sayılar", klasor: "lise/uslu-sayilar", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "5.1", ad: "Üslü Sayılar ve Kuralları", testler: 1, hizliTest: "yks-uslu", dersler: [
              { no: "5.1.1", ad: "Üs Kavramı" },
              { no: "5.1.2", ad: "Çarpma ve Bölme" },
              { no: "5.1.3", ad: "Toplama ve Ortak Çarpan" }
            ] },
            { no: "5.2", ad: "Üslü Denklemler ve Karşılaştırma", testler: 1, hizliTest: "yks-uslu", dersler: [
              { no: "5.2.1", ad: "Üslü Denklemler" },
              { no: "5.2.2", ad: "Sıralama" },
              { no: "5.2.3", ad: "Bilimsel Gösterim ve Basamak Sayısı" }
            ] }
          ]
        }
        ,{
          id: "koklu-sayilar", ad: "Fasikül 6 – Köklü Sayılar", klasor: "lise/koklu-sayilar", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "6.1", ad: "Kökün Tanımı ve Üslü Sayılarla İlişkisi", testler: 1, hizliTest: "yks-koklu", dersler: [
              { no: "6.1.1", ad: "Karekökün Tanımı" },
              { no: "6.1.2", ad: "Kök ve Üs" },
              { no: "6.1.3", ad: "Kök Dışına Çıkarma, Çarpma ve Bölme" }
            ] },
            { no: "6.2", ad: "Köklü İfadelerde İşlemler ve Karşılaştırma", testler: 1, hizliTest: "yks-koklu", dersler: [
              { no: "6.2.1", ad: "Toplama, Çıkarma ve Paydayı Rasyonel Yapma" },
              { no: "6.2.2", ad: "Sıralama ve Yaklaşık Değer" },
              { no: "6.2.3", ad: "İç İçe Kökler" }
            ] }
          ]
        }
        ,{
          id: "birinci-derece", ad: "Fasikül 7 – Birinci Dereceden Denklemler", klasor: "lise/birinci-derece", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "7.1", ad: "Bir Bilinmeyenli Denklemler", testler: 1, hizliTest: "yks-denklem", dersler: [
              { no: "7.1.1", ad: "Denklem Ne Anlatır?" },
              { no: "7.1.2", ad: "Denklem Çözme" },
              { no: "7.1.3", ad: "Özel Durumlar" }
            ] },
            { no: "7.2", ad: "İki Bilinmeyenli Denklemler", testler: 1, hizliTest: "yks-denklem", dersler: [
              { no: "7.2.1", ad: "İki Bilinmeyen, İki Denklem" },
              { no: "7.2.2", ad: "Yok Etme Yöntemi" },
              { no: "7.2.3", ad: "İfadenin Değerini Bulma ve Özel Durumlar" }
            ] }
          ]
        }
        ,{
          id: "basit-esitsizlikler", ad: "Fasikül 8 – Basit Eşitsizlikler", klasor: "lise/basit-esitsizlikler", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "8.1", ad: "Eşitsizlik ve Sayı Doğrusu", testler: 1, hizliTest: "yks-esitsizlik", dersler: [
              { no: "8.1.1", ad: "Eşitsizlik Ne Anlatır?" },
              { no: "8.1.2", ad: "Arasında Olma ve Olmama" }
            ] },
            { no: "8.2", ad: "Eşitsizlik Çözme", testler: 1, hizliTest: "yks-esitsizlik", dersler: [
              { no: "8.2.1", ad: "Ekleme, Çıkarma ve Pozitif Sayıyla Çarpma" },
              { no: "8.2.2", ad: "Negatif Sayıyla Çarpma ve Bölme" },
              { no: "8.2.3", ad: "Çift Taraflı Eşitsizlikler ve Aralıklarla İşlemler" }
            ] }
          ]
        }
        ,
        {
          id: "mutlak-deger", ad: "Fasikül 9 – Mutlak Değer", klasor: "lise/mutlak-deger", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "9.1", ad: "Mutlak Değerin Anlamı", testler: 1, hizliTest: "yks-mutlak", dersler: [
              { no: "9.1.1", ad: "Mutlak Değer Nedir?" },
              { no: "9.1.2", ad: "İki Nokta Arası Uzaklık" },
              { no: "9.1.3", ad: "Mutlak Değerin Dışına Çıkma" }
            ] },
            { no: "9.2", ad: "Mutlak Değerli Denklem ve Eşitsizlikler", testler: 1, hizliTest: "yks-mutlak", dersler: [
              { no: "9.2.1", ad: "Mutlak Değerli Denklemler" },
              { no: "9.2.2", ad: "Mutlak Değerli Eşitsizlikler" },
              { no: "9.2.3", ad: "İki Mutlak Değerin Toplamı ve Farkı" }
            ] }
          ]
        },
        {
          id: "carpanlara-ayirma", ad: "Fasikül 10 – Çarpanlara Ayırma", klasor: "lise/carpanlara-ayirma", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "10.1", ad: "Ortak Çarpan ve Özdeşlikler", testler: 1, hizliTest: "yks-carpan", dersler: [
              { no: "10.1.1", ad: "Ortak Çarpan ve Gruplandırma" },
              { no: "10.1.2", ad: "Tam Kare ve İki Kare Farkı" },
              { no: "10.1.3", ad: "Küp Özdeşlikleri" }
            ] },
            { no: "10.2", ad: "Üç Terimliler ve Uygulamalar", testler: 1, hizliTest: "yks-carpan", dersler: [
              { no: "10.2.1", ad: "x² + bx + c" },
              { no: "10.2.2", ad: "ax² + bx + c ve Değişken Değiştirme" },
              { no: "10.2.3", ad: "Sadeleştirme ve İfadenin Değeri" }
            ] }
          ]
        },
        {
          id: "oran-oranti", ad: "Fasikül 11 – Oran – Orantı", klasor: "lise/oran-oranti", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "11.1", ad: "Oran ve Orantı", testler: 1, hizliTest: "yks-oran", dersler: [
              { no: "11.1.1", ad: "Oran ve Orantı" },
              { no: "11.1.2", ad: "Orantı Sabiti" }
            ] },
            { no: "11.2", ad: "Orantı Türleri", testler: 1, hizliTest: "yks-oran", dersler: [
              { no: "11.2.1", ad: "Doğru Orantı" },
              { no: "11.2.2", ad: "Ters Orantı" },
              { no: "11.2.3", ad: "Bileşik Orantı" }
            ] }
          ]
        },
        {
          id: "problemler", ad: "Fasikül 12 – Problemler", klasor: "lise/problemler", hizliDosya: "data/yks-tyt-ek.js",
          bolumler: [
            { no: "12.1", ad: "Denklem Kurma", testler: 1, hizliTest: "yks-denklemkurma", dersler: [
              { no: "12.1.1", ad: "Denklem Kurma" }
            ] },
            { no: "12.2", ad: "Sayı Problemleri", testler: 1, hizliTest: "yks-sayiprob", dersler: [
              { no: "12.2.1", ad: "Sayı Problemleri" }
            ] },
            { no: "12.3", ad: "Kesir Problemleri", testler: 1, hizliTest: "yks-kesirprob", dersler: [
              { no: "12.3.1", ad: "Kesir Problemleri" }
            ] },
            { no: "12.4", ad: "Yaş Problemleri", testler: 1, hizliTest: "yks-yasprob", dersler: [
              { no: "12.4.1", ad: "Yaş Problemleri" }
            ] },
            { no: "12.5", ad: "İşçi Problemleri", testler: 1, hizliTest: "yks-isciprob", dersler: [
              { no: "12.5.1", ad: "İşçi Problemleri" }
            ] },
            { no: "12.6", ad: "Havuz Problemleri", testler: 1, hizliTest: "yks-havuzprob", dersler: [
              { no: "12.6.1", ad: "Havuz Problemleri" }
            ] },
            { no: "12.7", ad: "Yüzde Problemleri", testler: 1, hizliTest: "yks-yuzdeprob", dersler: [
              { no: "12.7.1", ad: "Yüzde Problemleri" }
            ] },
            { no: "12.8", ad: "Kâr – Zarar Problemleri", testler: 1, hizliTest: "yks-karzarar", dersler: [
              { no: "12.8.1", ad: "Kâr – Zarar Problemleri" }
            ] },
            { no: "12.9", ad: "Karışım Problemleri", testler: 1, hizliTest: "yks-karisim", dersler: [
              { no: "12.9.1", ad: "Karışım Problemleri" }
            ] },
            { no: "12.10", ad: "Faiz Problemleri", testler: 1, hizliTest: "yks-faiz", dersler: [
              { no: "12.10.1", ad: "Faiz Problemleri" }
            ] },
            { no: "12.11", ad: "Hareket Problemleri", testler: 2, hizliTest: "yks-hareket", dersler: [
              { no: "12.11.1", ad: "Tek Aracın Hareketi" },
              { no: "12.11.2", ad: "İki Araç ve Tren" }
            ] },
            { no: "12.12", ad: "Grafik Problemleri", testler: 4, hizliTest: "yks-grafikprob", dersler: [
              { no: "12.12.1", ad: "Sütun ve Çizgi Grafikleri" },
              { no: "12.12.2", ad: "Daire Grafiği ve Dönüştürme" },
              { no: "12.12.3", ad: "Hareket Grafikleri" },
              { no: "12.12.4", ad: "Havuz ve Para Grafikleri" }
            ] }
          ]
        },
        {
          id: "mantik", ad: "Fasikül 13 – Mantık", klasor: "lise/mantik", hizliDosya: "data/yks-tyt-ek.js",
          bolumler: [
            { no: "13.1", ad: "Önermeler", testler: 1, hizliTest: "yks-mantik-1", dersler: [
              { no: "13.1.1", ad: "Önerme ve Değili" },
              { no: "13.1.2", ad: "Bağlaçlar" },
              { no: "13.1.3", ad: "Koşullu Önermeler" }
            ] },
            { no: "13.2", ad: "Kurallar ve Niceleyiciler", testler: 1, hizliTest: "yks-mantik-2", dersler: [
              { no: "13.2.1", ad: "Doğruluk Tablosu, Totoloji, Çelişki" },
              { no: "13.2.2", ad: "Mantık Kuralları" },
              { no: "13.2.3", ad: "Açık Önerme ve Niceleyiciler" }
            ] }
          ]
        },
        {
          id: "kumeler", ad: "Fasikül 14 – Kümeler", klasor: "lise/kumeler", hizliDosya: "data/yks-tyt-ek.js",
          bolumler: [
            { no: "14.1", ad: "Kümelerde Temel Kavramlar", testler: 1, hizliTest: "yks-kume-1", dersler: [
              { no: "14.1.1", ad: "Küme ve Gösterimi" },
              { no: "14.1.2", ad: "Alt Küme" }
            ] },
            { no: "14.2", ad: "Kümelerde İşlemler", testler: 2, hizliTest: "yks-kume-2", dersler: [
              { no: "14.2.1", ad: "Birleşim ve Kesişim" },
              { no: "14.2.2", ad: "Fark ve Tümleyen" },
              { no: "14.2.3", ad: "Küme Problemleri 1" },
              { no: "14.2.4", ad: "Küme Problemleri 2" }
            ] }
          ]
        }
      ]
    },
    {
      id: "ayt", ust: "lise", ad: "AYT · İleri Matematik", kisa: "AYT", ikon: "📘",
      kitaplar: [
        {
          id: "fonksiyonlar", ad: "Fasikül 1 – Fonksiyonlar", klasor: "lise/fonksiyonlar", hizliDosya: ["data/yks-fonksiyonlar.js", "data/yks-fonksiyon-grafikleri.js"],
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
            { no: "1.5", ad: "Fonksiyon Grafikleri", testler: 7, hizliTest: "yks-fonk-5", dersler: [
              { no: "1.5.1", ad: "Grafik Çizmenin Temelleri" },
              { no: "1.5.2", ad: "Temel Grafikler" },
              { no: "1.5.3", ad: "Öteleme" },
              { no: "1.5.4", ad: "Yansıma" },
              { no: "1.5.5", ad: "Mutlak Değerli Fonksiyonların Grafikleri" },
              { no: "1.5.6", ad: "Grafik Okuma ve Yorumlama" },
              { no: "1.5.7", ad: "Grafikte Ters Fonksiyon ve Bileşke" }
            ] }
          ]
        },
        {
          id: "polinomlar", ad: "Fasikül 2 – Polinomlar", klasor: "lise/polinomlar", hizliDosya: "data/yks-polinomlar.js",
          bolumler: [
            { no: "2.1", ad: "Polinom Kavramı", testler: 2, hizliTest: "yks-polinom-1", dersler: [
              { no: "2.1.1", ad: "Polinom Nedir?" },
              { no: "2.1.2", ad: "Polinom Bir Fonksiyondur" },
              { no: "2.1.3", ad: "Polinomda Değer Bulma" }
            ] },
            { no: "2.2", ad: "Sabit Terim ve Katsayılar Toplamı", testler: 2, hizliTest: "yks-polinom-2", dersler: [
              { no: "2.2.1", ad: "Sabit Terim" },
              { no: "2.2.2", ad: "Katsayılar Toplamı" },
              { no: "2.2.3", ad: "Çift ve Tek Dereceli Terimlerin Katsayıları Toplamı" }
            ] },
            { no: "2.3", ad: "Polinom Eşitliği", testler: 1, hizliTest: "yks-polinom-3", dersler: [
              { no: "2.3.1", ad: "Polinom Eşitliği" }
            ] },
            { no: "2.4", ad: "Polinomlarda İşlemler", testler: 2, hizliTest: "yks-polinom-4", dersler: [
              { no: "2.4.1", ad: "Toplama, Çıkarma ve Çarpma" },
              { no: "2.4.2", ad: "Polinomlarda Bölme" },
              { no: "2.4.3", ad: "Bölme Eşitliği" }
            ] },
            { no: "2.5", ad: "Kalan Teoremi", testler: 2, hizliTest: "yks-polinom-5", dersler: [
              { no: "2.5.1", ad: "Birinci Dereceden İfadelerle Bölmede Kalan" },
              { no: "2.5.2", ad: "P(ax + b) Polinomunun Bölümünden Kalan" },
              { no: "2.5.3", ad: "Yüksek Dereceden İfadelerle Bölmede Kalan" }
            ] },
            { no: "2.6", ad: "Çarpanlar ve Kökler", testler: 2, hizliTest: "yks-polinom-6", dersler: [
              { no: "2.6.1", ad: "Çarpan Teoremi ve Kökler" },
              { no: "2.6.2", ad: "Kökler ile Katsayılar Arasındaki İlişki" }
            ] }
          ]
        },
        {
          id: "ikinci-derece", ad: "Fasikül 3 – İkinci Dereceden Denklemler", klasor: "lise/ikinci-derece", hizliDosya: "data/yks-ikinci-derece.js",
          bolumler: [
            { no: "3.1", ad: "Denklem Nedir?", testler: 2, hizliTest: "yks-ikinci-1", dersler: [
              { no: "3.1.1", ad: "Denklem, Özdeşlik ve Fonksiyon" },
              { no: "3.1.2", ad: "Çarpımı Sıfır Olan Denklemler" }
            ] },
            { no: "3.2", ad: "Çözüm Yolları", testler: 2, hizliTest: "yks-ikinci-2", dersler: [
              { no: "3.2.1", ad: "Çarpanlara Ayırarak Çözme" },
              { no: "3.2.2", ad: "Tam Kareye Tamamlama ve Kök Formülü" }
            ] },
            { no: "3.3", ad: "Diskriminant", testler: 1, hizliTest: "yks-ikinci-3", dersler: [
              { no: "3.3.1", ad: "Diskriminant" }
            ] },
            { no: "3.4", ad: "Değişken Değiştirme", testler: 1, hizliTest: "yks-ikinci-4", dersler: [
              { no: "3.4.1", ad: "Değişken Değiştirme" }
            ] },
            { no: "3.5", ad: "Karmaşık Sayılar", testler: 1, hizliTest: "yks-ikinci-5", dersler: [
              { no: "3.5.1", ad: "Karmaşık Sayılar" }
            ] },
            { no: "3.6", ad: "Kökler ile Katsayılar", testler: 2, hizliTest: "yks-ikinci-6", dersler: [
              { no: "3.6.1", ad: "Kökler Toplamı ve Çarpımı" },
              { no: "3.6.2", ad: "Kökleri Verilen Denklemi Kurma" }
            ] }
          ]
        },
        {
          id: "parabol", ad: "Fasikül 4 – Parabol", klasor: "lise/parabol", hizliDosya: "data/yks-parabol.js",
          bolumler: [
            { no: "4.1", ad: "Parabol Nedir?", testler: 2, hizliTest: "yks-parabol-1", dersler: [
              { no: "4.1.1", ad: "y = ax² Grafikleri" },
              { no: "4.1.2", ad: "Parabolde Öteleme" },
              { no: "4.1.3", ad: "Tepe Noktası ve Tam Kareye Tamamlama" }
            ] },
            { no: "4.2", ad: "Parabolün Grafiği", testler: 2, hizliTest: "yks-parabol-2", dersler: [
              { no: "4.2.1", ad: "Eksenleri Kestiği Noktalar" },
              { no: "4.2.2", ad: "Grafik Çizme ve Okuma" }
            ] },
            { no: "4.3", ad: "Parabolün Denklemini Yazma", testler: 1, hizliTest: "yks-parabol-3", dersler: [
              { no: "4.3.1", ad: "Parabolün Denklemini Yazma" }
            ] },
            { no: "4.4", ad: "Parabol ve Doğru", testler: 1, hizliTest: "yks-parabol-4", dersler: [
              { no: "4.4.1", ad: "Parabol ile Doğrunun Durumu" }
            ] },
            { no: "4.5", ad: "En Büyük ve En Küçük Değer", testler: 1, hizliTest: "yks-parabol-5", dersler: [
              { no: "4.5.1", ad: "En Büyük ve En Küçük Değer Problemleri" }
            ] }
          ]
        },
        {
          id: "esitsizlikler", ad: "Fasikül 5 – Eşitsizlikler", klasor: "lise/esitsizlikler", hizliDosya: "data/yks-esitsizlikler.js",
          bolumler: [
            { no: "5.1", ad: "İşaret Tablosu", testler: 1, hizliTest: "yks-esit-1", dersler: [
              { no: "5.1.1", ad: "Hatırlayalım ve Tek Çarpan" },
              { no: "5.1.2", ad: "Çarpım ve Bölüm" },
              { no: "5.1.3", ad: "Daha Çok Çarpan" }
            ] },
            { no: "5.2", ad: "Özel Çarpanlar", testler: 1, hizliTest: "yks-esit-2", dersler: [
              { no: "5.2.1", ad: "Çift ve Tek Katlı Kökler" },
              { no: "5.2.2", ad: "Kökü Olmayan Çarpanlar" },
              { no: "5.2.3", ad: "Mutlak Değerli Çarpanlar" }
            ] },
            { no: "5.3", ad: "Eşitsizlik Çözme", testler: 1, hizliTest: "yks-esit-3", dersler: [
              { no: "5.3.1", ad: "İkinci Dereceden Eşitsizlikler" },
              { no: "5.3.2", ad: "Kesirli Eşitsizlikler" },
              { no: "5.3.3", ad: "Eşitsizlik Sistemleri" }
            ] },
            { no: "5.4", ad: "Uygulamalar", testler: 1, hizliTest: "yks-esit-4", dersler: [
              { no: "5.4.1", ad: "Köklü İfadeler" },
              { no: "5.4.2", ad: "Grafikten Eşitsizlik" },
              { no: "5.4.3", ad: "Köklerin İşareti" }
            ] }
          ]
        },
        {
          id: "trigonometri", ad: "Fasikül 6 – Trigonometri", klasor: "lise/trigonometri", hizliDosya: "data/yks-trigonometri.js",
          bolumler: [
            { no: "6.1", ad: "Açı ve Birim Çember", testler: 1, hizliTest: "yks-trig-1", dersler: [
              { no: "6.1.1", ad: "Açı Ölçü Birimleri ve Yönlü Açı" },
              { no: "6.1.2", ad: "Birim Çember" },
              { no: "6.1.3", ad: "Esas Ölçü" }
            ] },
            { no: "6.2", ad: "Trigonometrik Fonksiyonlar", testler: 1, hizliTest: "yks-trig-2", dersler: [
              { no: "6.2.1", ad: "Sinüs Fonksiyonu" },
              { no: "6.2.2", ad: "Kosinüs Fonksiyonu" },
              { no: "6.2.3", ad: "Tanjant Fonksiyonu" },
              { no: "6.2.4", ad: "Kotanjant Fonksiyonu" }
            ] },
            { no: "6.3", ad: "Dik Üçgen ve Özel Açılar", testler: 1, hizliTest: "yks-trig-3", dersler: [
              { no: "6.3.1", ad: "Dar Açıların Oranları ve Özel Açılar" },
              { no: "6.3.2", ad: "Dik Üçgen Soruları" },
              { no: "6.3.3", ad: "Eksenler Üzerindeki Noktalar" }
            ] },
            { no: "6.4", ad: "Büyük Açılar ve İndirgeme", testler: 1, hizliTest: "yks-trig-4", dersler: [
              { no: "6.4.1", ad: "Büyük Açıların Değerleri" },
              { no: "6.4.2", ad: "İndirgeme Bağıntıları" }
            ] },
            { no: "6.5", ad: "Üçgende Trigonometri", testler: 1, hizliTest: "yks-trig-5", dersler: [
              { no: "6.5.1", ad: "Kosinüs ve Sinüs Teoremleri" }
            ] },
            { no: "6.6", ad: "Trigonometrik Özdeşlikler", testler: 1, hizliTest: "yks-trig-6", dersler: [
              { no: "6.6.1", ad: "Trigonometrik Özdeşlikler" }
            ] },
            { no: "6.7", ad: "Periyot", testler: 1, hizliTest: "yks-trig-7", dersler: [
              { no: "6.7.1", ad: "Periyot" }
            ] },
            { no: "6.8", ad: "Grafikler", testler: 1, hizliTest: "yks-trig-8", dersler: [
              { no: "6.8.1", ad: "Sinüs ve Kosinüs Grafikleri" },
              { no: "6.8.2", ad: "Tanjant ve Kotanjant Grafikleri" }
            ] },
            { no: "6.9", ad: "Ters Trigonometrik Fonksiyonlar", testler: 1, hizliTest: "yks-trig-9", dersler: [
              { no: "6.9.1", ad: "arcsin, arccos ve arctan" }
            ] },
            { no: "6.10", ad: "Toplam ve Fark Formülleri", testler: 1, hizliTest: "yks-trig-10", dersler: [
              { no: "6.10.1", ad: "Toplam ve Fark Formülleri" }
            ] },
            { no: "6.11", ad: "İki Kat ve Yarım Açı", testler: 1, hizliTest: "yks-trig-11", dersler: [
              { no: "6.11.1", ad: "İki Kat ve Yarım Açı Formülleri" }
            ] },
            { no: "6.12", ad: "Trigonometrik Denklemler", testler: 1, hizliTest: "yks-trig-12", dersler: [
              { no: "6.12.1", ad: "sin x = a ve cos x = a" },
              { no: "6.12.2", ad: "tan x = a, cot x = a ve Karışık Denklemler" }
            ] }
          ]
        },
        {
          id: "logaritma", ad: "Fasikül 7 – Üstel ve Logaritmik Fonksiyonlar", klasor: "lise/logaritma",
          bolumler: [
            { no: "7.1", ad: "Üstel Fonksiyon", testler: 1, dersler: [
              { no: "7.1.1", ad: "Üstel Fonksiyon" },
              { no: "7.1.2", ad: "Üstel Fonksiyonun Grafiği" }
            ] },
            { no: "7.2", ad: "Logaritma Fonksiyonu", testler: 2, dersler: [
              { no: "7.2.1", ad: "Logaritma Nedir?" },
              { no: "7.2.2", ad: "Tanım Aralığı" },
              { no: "7.2.3", ad: "Onluk ve Doğal Logaritma" }
            ] },
            { no: "7.3", ad: "Logaritma Grafikleri", testler: 1, dersler: [
              { no: "7.3.1", ad: "Logaritma Grafikleri" }
            ] },
            { no: "7.4", ad: "Logaritmanın Özellikleri", testler: 2, dersler: [
              { no: "7.4.1", ad: "Logaritmanın Özellikleri" },
              { no: "7.4.2", ad: "Taban Değiştirme" },
              { no: "7.4.3", ad: "Basamak Sayısı" }
            ] },
            { no: "7.5", ad: "Denklemler ve Eşitsizlikler", testler: 2, dersler: [
              { no: "7.5.1", ad: "Üstel Denklemler" },
              { no: "7.5.2", ad: "Logaritmik Denklemler" },
              { no: "7.5.3", ad: "Eşitsizlikler" }
            ] }
          ]
        },
        {
          id: "diziler", ad: "Fasikül 8 – Diziler", klasor: "lise/diziler",
          bolumler: [
            { no: "8.1", ad: "Dizi Kavramı", testler: 1, dersler: [
              { no: "8.1.1", ad: "Dizi Nedir?" },
              { no: "8.1.2", ad: "Dizinin Terimleri" }
            ] },
            { no: "8.2", ad: "Dizi Türleri", testler: 2, dersler: [
              { no: "8.2.1", ad: "Sabit ve Monoton Diziler" },
              { no: "8.2.2", ad: "Örüntüler ve Fibonacci" },
              { no: "8.2.3", ad: "Aritmetik Dizi" },
              { no: "8.2.4", ad: "Geometrik Dizi" }
            ] },
            { no: "8.3", ad: "Toplamlar", testler: 2, dersler: [
              { no: "8.3.1", ad: "Kısmi Toplamlar" },
              { no: "8.3.2", ad: "Aritmetik Dizide Toplam" },
              { no: "8.3.3", ad: "Geometrik Dizide Toplam" },
              { no: "8.3.4", ad: "Toplam Sembolü" }
            ] }
          ]
        },
        {
          id: "sayma-olasilik", ad: "Fasikül 9 – Sayma ve Olasılık", klasor: "lise/sayma-olasilik",
          bolumler: [
            { no: "9.1", ad: "Saymanın Temel İlkesi", testler: 2, dersler: [
              { no: "9.1.1", ad: "Çarpma ve Toplama" },
              { no: "9.1.2", ad: "Şehirler Arası Yollar" },
              { no: "9.1.3", ad: "Her Biri İçin Seçenek" },
              { no: "9.1.4", ad: "Sıraya Dizme" },
              { no: "9.1.5", ad: "Rakamlarla Sayı Yazma" },
              { no: "9.1.6", ad: "Sayı Yazmada Zor Sorular" }
            ] },
            { no: "9.2", ad: "Permütasyon ve Sıralama Problemleri", testler: 2, dersler: [
              { no: "9.2.1", ad: "Permütasyon Nedir?" },
              { no: "9.2.2", ad: "Yan Yana Olanlar" },
              { no: "9.2.3", ad: "Yan Yana Olmayanlar" },
              { no: "9.2.4", ad: "Belirli Yer ve Sıra" },
              { no: "9.2.5", ad: "Özdeş Nesneler" },
              { no: "9.2.6", ad: "En Kısa Yol ve Boyama" },
              { no: "9.2.7", ad: "Fonksiyon Sayısı" }
            ] },
            { no: "9.3", ad: "Kombinasyon", testler: 2, dersler: [
              { no: "9.3.1", ad: "Kombinasyon Nedir?" },
              { no: "9.3.2", ad: "Eleman Var mı, Yok mu?" },
              { no: "9.3.3", ad: "Seçme Problemleri" },
              { no: "9.3.4", ad: "Seç ve Sırala" },
              { no: "9.3.5", ad: "Özdeş Nesneleri Dağıtma" },
              { no: "9.3.6", ad: "Doğru ve Üçgen Sayısı" },
              { no: "9.3.7", ad: "Dörtgen Sayısı" }
            ] },
            { no: "9.4", ad: "Binom Açılımı", testler: 1, dersler: [
              { no: "9.4.1", ad: "Pascal Üçgeni" },
              { no: "9.4.2", ad: "Binom Açılımı" }
            ] },
            { no: "9.5", ad: "Olasılık", testler: 3, dersler: [
              { no: "9.5.1", ad: "Olasılık Nedir?" },
              { no: "9.5.2", ad: "Zar ve Kart" },
              { no: "9.5.3", ad: "Olasılıkları Çarp" },
              { no: "9.5.4", ad: "Torbadan Çekme" },
              { no: "9.5.5", ad: "Tümleyen" },
              { no: "9.5.6", ad: "Ayrık ve Bağımsız Olaylar" },
              { no: "9.5.7", ad: "Koşullu Olasılık" },
              { no: "9.5.8", ad: "Tekrarlı Deneyler" },
              { no: "9.5.9", ad: "Şekillerle Olasılık" }
            ] }
          ]
        }
      ]
    },
    {
      id: "denemeler", ust: "lise", ad: "Denemeler", ikon: "📝", deneme: true,  // içerik: data/denemeler.js + assets/denemeler.js (17.12.2026)
      kitaplar: []
    },
    {
      id: "universite", ad: "Üniversite (Calculus)", kisa: "Üniversite", ikon: "🎓",
      kitaplar: [
        {
          id: "calculus-1", ad: "Chapter 1 – Functions", klasor: "universite/calculus-1",
          bolumler: [
            { no: "1.1", ad: "Functions and Their Graphs", dersler: [
              { no: "1.1.1", ad: "What Is a Function?" },
              { no: "1.1.2", ad: "Domain and Range" },
              { no: "1.1.3", ad: "Evaluating Functions" },
              { no: "1.1.4", ad: "Graphs of Functions" },
              { no: "1.1.5", ad: "The Vertical Line Test" },
              { no: "1.1.6", ad: "Piecewise-Defined Functions" },
              { no: "1.1.7", ad: "The Absolute Value Function" },
              { no: "1.1.8", ad: "Greatest and Least Integer Functions" },
              { no: "1.1.9", ad: "Increasing and Decreasing Functions" },
              { no: "1.1.10", ad: "Even and Odd Functions" },
              { no: "1.1.11", ad: "Linear Functions" },
              { no: "1.1.12", ad: "Power Functions" },
              { no: "1.1.13", ad: "Polynomial Functions" },
              { no: "1.1.14", ad: "Rational Functions" },
              { no: "1.1.15", ad: "Algebraic and Transcendental Functions" }
            ] },
            { no: "1.2", ad: "Combining Functions; Shifting and Scaling Graphs", dersler: [
              { no: "1.2.1", ad: "Sums, Differences, Products, Quotients" },
              { no: "1.2.2", ad: "Composite Functions" },
              { no: "1.2.3", ad: "Domain of a Composite Function" },
              { no: "1.2.4", ad: "Vertical Shifts" },
              { no: "1.2.5", ad: "Horizontal Shifts" },
              { no: "1.2.6", ad: "Vertical and Horizontal Scaling" },
              { no: "1.2.7", ad: "Reflections" },
              { no: "1.2.8", ad: "Combining Transformations" }
            ] },
            { no: "1.3", ad: "Trigonometric Functions", dersler: [
              { no: "1.3.1", ad: "What Is an Angle?" },
              { no: "1.3.2", ad: "Degrees and Radians" },
              { no: "1.3.3", ad: "The Unit Circle" },
              { no: "1.3.4", ad: "Sine and Cosine" },
              { no: "1.3.5", ad: "Tangent and Cotangent" },
              { no: "1.3.6", ad: "Secant and Cosecant" },
              { no: "1.3.7", ad: "Special Angles" },
              { no: "1.3.8", ad: "Periodicity and Graphs" },
              { no: "1.3.9", ad: "Trigonometric Identities" },
              { no: "1.3.10", ad: "The Law of Cosines" },
              { no: "1.3.11", ad: "Transformations of Trigonometric Graphs" }
            ] },
            { no: "1.4", ad: "Inverse Functions", dersler: [
              { no: "1.4.1", ad: "One-to-One Functions" },
              { no: "1.4.2", ad: "What Is an Inverse Function?" },
              { no: "1.4.3", ad: "Finding the Inverse" },
              { no: "1.4.4", ad: "Graphs of f and f⁻¹" }
            ] }
          ]
        },
        {
          id: "calculus-2", ad: "Chapter 2 – Limits and Continuity", klasor: "universite/calculus-2",
          bolumler: [
            { no: "2.1", ad: "Fundamentals of Change", dersler: [
              { no: "2.1.1", ad: "Rates of Change", video: "https://youtu.be/f6aSFtAhwoY" },
              { no: "2.1.2", ad: "Secant Lines", video: "https://youtu.be/-3nGJvp7M2o", videoTarih: "2026-12-19T15:00:00+03:00" },
              { no: "2.1.3", ad: "Tangent Lines", video: "https://youtu.be/flagDbltyuM", videoTarih: "2026-12-19T18:00:00+03:00" }
            ] },
            { no: "2.2", ad: "Introduction to Limits", dersler: [
              { no: "2.2.1", ad: "What Is a Limit?", video: "https://youtu.be/ZcJ4FhNgXj4", videoTarih: "2026-12-20T10:00:00+03:00" },
              { no: "2.2.2", ad: "Finding Limits from Graphs", video: "https://youtu.be/y6UlsFcoJsg", videoTarih: "2026-12-20T15:00:00+03:00" },
              { no: "2.2.3", ad: "One-Sided Limits", video: "https://youtu.be/vBO-M_A5czY", videoTarih: "2026-12-20T20:00:00+03:00" }
            ] },
            { no: "2.3", ad: "Evaluating Limits", dersler: [
              { no: "2.3.1", ad: "Limit Laws", video: "https://youtu.be/m1qUiZ4t1CE", videoTarih: "2026-12-21T10:00:00+03:00" },
              { no: "2.3.2", ad: "Direct Substitution", video: "https://youtu.be/ky0JQFYrHT8", videoTarih: "2026-12-21T15:00:00+03:00" },
              { no: "2.3.3", ad: "Understanding 0⁺ and 0⁻", video: "https://youtu.be/nkj6RH8BKwM", videoTarih: "2026-12-21T20:00:00+03:00" },
              { no: "2.3.4", ad: "(Nonzero Number)/0 Limits", video: "https://youtu.be/re_dJ5n2NYo", videoTarih: "2026-12-22T10:00:00+03:00" },
              { no: "2.3.5", ad: "Evaluating 0/0 Limits", video: "https://youtu.be/l24uPzRS4Mc", videoTarih: "2026-12-22T15:00:00+03:00" },
              { no: "2.3.6", ad: "Evaluating ∞ − ∞ Limits", video: "https://youtu.be/v8ImNPTkjuI", videoTarih: "2026-12-22T20:00:00+03:00" },
              { no: "2.3.7", ad: "Evaluating Limits of Absolute Value Functions", calisma: false, video: "https://youtu.be/UmVtYpBIvJY", videoTarih: "2026-12-23T10:00:00+03:00" },
              { no: "2.3.8", ad: "Limits of Piecewise Functions", video: "https://youtu.be/Ed6afeIADms", videoTarih: "2026-12-23T15:00:00+03:00" },
              { no: "2.3.9", ad: "The Squeeze Theorem", calisma: false, video: "https://youtu.be/Fm5AiY875B8", videoTarih: "2026-12-23T20:00:00+03:00" }
            ] },
            { no: "2.4", ad: "Continuity", dersler: [
              { no: "2.4.1", ad: "Continuity at a Point", video: "https://youtu.be/d6IfYaBEO4w", videoTarih: "2026-12-24T10:00:00+03:00" },
              { no: "2.4.2", ad: "Continuity on an Interval" },
              { no: "2.4.3", ad: "Types of Discontinuities" },
              { no: "2.4.4", ad: "Intermediate Value Theorem" }
            ] },
            { no: "2.5", ad: "Limits at Infinity and Asymptotes", dersler: [
              { no: "2.5.1", ad: "Limits at Infinity" },
              { no: "2.5.2", ad: "Vertical Asymptotes" },
              { no: "2.5.3", ad: "Horizontal Asymptotes" },
              { no: "2.5.4", ad: "Oblique Asymptotes" }
            ] }
          ]
        },
        {
          id: "calculus-3", ad: "Chapter 3 – Derivatives", klasor: "universite/calculus-3",
          bolumler: [
            { no: "3.1", ad: "Tangent Lines and the Derivative at a Point", dersler: [
              { no: "3.1.1", ad: "The Derivative at a Point" },
              { no: "3.1.2", ad: "Tangent and Normal Lines" },
              { no: "3.1.3", ad: "Computing Derivatives from the Definition" }
            ] },
            { no: "3.2", ad: "Differentiability", dersler: [
              { no: "3.2.1", ad: "One-Sided Derivatives" },
              { no: "3.2.2", ad: "When Does f′(a) Fail to Exist?" },
              { no: "3.2.3", ad: "Differentiability and Continuity" }
            ] },
            { no: "3.3", ad: "Differentiation Rules", dersler: [
              { no: "3.3.1", ad: "Power Rule" },
              { no: "3.3.2", ad: "Derivatives of Polynomial Functions" },
              { no: "3.3.3", ad: "Product and Quotient Rules" },
              { no: "3.3.4", ad: "Second and Higher Order Derivatives" },
              { no: "3.3.5", ad: "Straight-Line Motion" }
            ] },
            { no: "3.4", ad: "Derivatives of Trigonometric Functions", dersler: [
              { no: "3.4.1", ad: "Derivatives of Trigonometric Functions" },
              { no: "3.4.2", ad: "Higher-Order Derivatives of Trigonometric Functions" }
            ] },
            { no: "3.5", ad: "Chain Rule", dersler: [
              { no: "3.5.1", ad: "The Chain Rule: Change of Variable" },
              { no: "3.5.2", ad: "Chain Rule with Trigonometric Functions" },
              { no: "3.5.3", ad: "Chain Rule with Product and Quotient Rules" },
              { no: "3.5.4", ad: "Repeated Application of the Chain Rule" }
            ] },
            { no: "3.6", ad: "Implicit Differentiation", dersler: [
              { no: "3.6.1", ad: "What is Implicit Differentiation?" },
              { no: "3.6.2", ad: "Implicit Differentiation with Product and Chain Rules" },
              { no: "3.6.3", ad: "Second Derivatives by Implicit Differentiation" },
              { no: "3.6.4", ad: "Tangent and Normal Lines" }
            ] },
            { no: "3.7", ad: "Derivatives of Inverse Functions", dersler: [
              { no: "3.7.1", ad: "The Derivative of an Inverse Function" },
              { no: "3.7.2", ad: "Finding Derivatives of Inverse Functions" },
              { no: "3.7.3", ad: "Derivatives of Inverse Trigonometric Functions" }
            ] },
            { no: "3.8", ad: "Derivatives of Logarithmic Functions", dersler: [
              { no: "3.8.1", ad: "Derivative of the Natural Logarithm" },
              { no: "3.8.2", ad: "Derivatives of Logarithms with Other Bases" }
            ] },
            { no: "3.9", ad: "Derivatives of Exponential Functions", dersler: [
              { no: "3.9.1", ad: "The Derivative of eˣ" },
              { no: "3.9.2", ad: "The Derivative of aˣ" },
              { no: "3.9.3", ad: "Logarithmic Differentiation" }
            ] },
            { no: "3.10", ad: "Related Rates", dersler: [
              { no: "3.10.1", ad: "Introduction to Related Rates" },
              { no: "3.10.2", ad: "Related Rates in Geometry" },
              { no: "3.10.3", ad: "Related Rates with Moving Objects" },
              { no: "3.10.4", ad: "Related Rates with Angles" }
            ] }
          ]
        },
        {
          id: "calculus-4", ad: "Chapter 4 – Applications of Derivatives", klasor: "universite/calculus-4",
          bolumler: [
            { no: "4.1", ad: "Extreme Values of Functions", dersler: [
              { no: "4.1.1", ad: "Absolute Extreme Values" },
              { no: "4.1.2", ad: "Local Extreme Values and Critical Points" },
              { no: "4.1.3", ad: "Finding Absolute Extrema on a Closed Interval" }
            ] },
            { no: "4.2", ad: "The Mean Value Theorem", dersler: [
              { no: "4.2.1", ad: "Rolle's Theorem" },
              { no: "4.2.2", ad: "The Mean Value Theorem" },
              { no: "4.2.3", ad: "Mathematical Consequences of the MVT" }
            ] },
            { no: "4.3", ad: "Monotonic Functions and the First Derivative Test", dersler: [
              { no: "4.3.1", ad: "Monotonic Functions" },
              { no: "4.3.2", ad: "Increasing and Decreasing Functions" },
              { no: "4.3.3", ad: "First Derivative Test" }
            ] },
            { no: "4.4", ad: "Concavity and Curve Sketching", dersler: [
              { no: "4.4.1", ad: "Concavity" },
              { no: "4.4.2", ad: "Points of Inflection" },
              { no: "4.4.3", ad: "Second Derivative Test" },
              { no: "4.4.4", ad: "Curve Sketching: Polynomials" },
              { no: "4.4.5", ad: "Curve Sketching: Rational Functions" },
              { no: "4.4.6", ad: "Curve Sketching: Other Functions" }
            ] },
            { no: "4.5", ad: "Indeterminate Forms and L'Hôpital's Rule", dersler: [
              { no: "4.5.1", ad: "L'Hôpital's Rule: The Form 0/0" },
              { no: "4.5.2", ad: "The Form ∞/∞" },
              { no: "4.5.3", ad: "The Forms 0 · ∞ and ∞ − ∞" },
              { no: "4.5.4", ad: "Indeterminate Powers" }
            ] },
            { no: "4.6", ad: "Applied Optimization", dersler: [
              { no: "4.6.1", ad: "Optimization Strategy" },
              { no: "4.6.2", ad: "Fences and Rectangles" },
              { no: "4.6.3", ad: "Inscribed Shapes" },
              { no: "4.6.4", ad: "Boxes and Cans" },
              { no: "4.6.5", ad: "Distance and Slope" },
              { no: "4.6.6", ad: "Physical Applications" },
              { no: "4.6.7", ad: "Business Applications" }
            ] },
            { no: "4.7", ad: "Newton's Method", dersler: [
              { no: "4.7.1", ad: "Newton's Method" },
              { no: "4.7.2", ad: "When Newton's Method Fails" }
            ] },
            { no: "4.8", ad: "Antiderivatives", dersler: [
              { no: "4.8.1", ad: "What Is an Antiderivative?" },
              { no: "4.8.2", ad: "Antiderivative Rules" },
              { no: "4.8.3", ad: "Indefinite Integrals" },
              { no: "4.8.4", ad: "Initial Value Problems" }
            ] }
          ]
        },
        {
          id: "calculus-5", ad: "Chapter 5 – Integrals", klasor: "universite/calculus-5",
          bolumler: [
            { no: "5.1", ad: "Area and Estimating with Finite Sums", dersler: [
              { no: "5.1.1", ad: "Area Under a Curve" },
              { no: "5.1.2", ad: "Distance and Average Value" }
            ] },
            { no: "5.2", ad: "Sigma Notation and Limits of Finite Sums", dersler: [
              { no: "5.2.1", ad: "Sigma Notation" },
              { no: "5.2.2", ad: "Limits of Finite Sums" },
              { no: "5.2.3", ad: "Riemann Sums" }
            ] },
            { no: "5.3", ad: "The Definite Integral", dersler: [
              { no: "5.3.1", ad: "The Definite Integral" },
              { no: "5.3.2", ad: "Properties of Definite Integrals" },
              { no: "5.3.3", ad: "Average Value of a Function" }
            ] },
            { no: "5.4", ad: "The Fundamental Theorem of Calculus", dersler: [
              { no: "5.4.1", ad: "Fundamental Theorem, Part 1" },
              { no: "5.4.2", ad: "Fundamental Theorem, Part 2" },
              { no: "5.4.3", ad: "Net Change" },
              { no: "5.4.4", ad: "Total Area" }
            ] },
            { no: "5.5", ad: "Indefinite Integrals and the Substitution Method", dersler: [
              { no: "5.5.1", ad: "The Substitution Method" },
              { no: "5.5.2", ad: "Substitution with Trigonometric Functions" },
              { no: "5.5.3", ad: "Exponential and Logarithmic Integrals" }
            ] },
            { no: "5.6", ad: "Definite Integral Substitutions and the Area Between Curves", dersler: [
              { no: "5.6.1", ad: "Substitution in Definite Integrals" },
              { no: "5.6.2", ad: "Area Between Curves" },
              { no: "5.6.3", ad: "Integrating with Respect to y" }
            ] }
          ]
        },
        {
          id: "calculus-6", ad: "Chapter 6 – Applications of Definite Integrals", klasor: "universite/calculus-6",
          bolumler: [
            { no: "6.1", ad: "Volumes Using Cross-Sections", dersler: [
              { no: "6.1.1", ad: "Volumes by Slicing" },
              { no: "6.1.2", ad: "The Disk Method" },
              { no: "6.1.3", ad: "The Washer Method" },
              { no: "6.1.4", ad: "Revolving About Other Lines" }
            ] },
            { no: "6.2", ad: "Volumes Using Cylindrical Shells", dersler: [
              { no: "6.2.1", ad: "The Shell Method" },
              { no: "6.2.2", ad: "Washers or Shells?" }
            ] },
            { no: "6.3", ad: "Arc Length", dersler: [
              { no: "6.3.1", ad: "Arc Length" },
              { no: "6.3.2", ad: "The Arc Length Function" }
            ] },
            { no: "6.4", ad: "Areas of Surfaces of Revolution", dersler: [
              { no: "6.4.1", ad: "Surface Area" }
            ] },
            { no: "6.5", ad: "Work and Fluid Forces", dersler: [
              { no: "6.5.1", ad: "Work Done by a Variable Force" },
              { no: "6.5.2", ad: "Lifting and Pumping" },
              { no: "6.5.3", ad: "Fluid Force" }
            ] },
            { no: "6.6", ad: "Moments and Centers of Mass", dersler: [
              { no: "6.6.1", ad: "Center of Mass on a Line" },
              { no: "6.6.2", ad: "Center of Mass of a Plate" },
              { no: "6.6.3", ad: "Centroids and Pappus’s Theorems" }
            ] }
          ]
        },
        {
          id: "calculus-7", ad: "Chapter 7 – Transcendental Functions", klasor: "universite/calculus-7",
          bolumler: [
            { no: "7.1", ad: "The Logarithm Defined as an Integral", dersler: [
              { no: "7.1.1", ad: "ln x as an Area" },
              { no: "7.1.2", ad: "From ln x to eˣ" },
              { no: "7.1.3", ad: "The Integrals of sec x and csc x" }
            ] },
            { no: "7.2", ad: "Exponential Change and Separable Equations", dersler: [
              { no: "7.2.1", ad: "Separable Differential Equations" },
              { no: "7.2.2", ad: "Growth and Decay" },
              { no: "7.2.3", ad: "Newton’s Law of Cooling" }
            ] },
            { no: "7.3", ad: "Inverse Trigonometric Functions", dersler: [
              { no: "7.3.1", ad: "The Inverse Trigonometric Functions" },
              { no: "7.3.2", ad: "Evaluating with Triangles" },
              { no: "7.3.3", ad: "Integrals with Inverse Trigonometric Functions" },
              { no: "7.3.4", ad: "Long Division and Completing the Square" }
            ] },
            { no: "7.4", ad: "Hyperbolic Functions", dersler: [
              { no: "7.4.1", ad: "What Are sinh x and cosh x?" },
              { no: "7.4.2", ad: "Derivatives and Integrals of Hyperbolic Functions" },
              { no: "7.4.3", ad: "Inverse Hyperbolic Functions" }
            ] },
            { no: "7.5", ad: "Relative Rates of Growth", dersler: [
              { no: "7.5.1", ad: "Comparing Growth Rates" },
              { no: "7.5.2", ad: "Little-oh and Big-oh" }
            ] }
          ]
        },
        {
          id: "calculus-8", ad: "Chapter 8 – Techniques of Integration", klasor: "universite/calculus-8",
          bolumler: [
            { no: "8.1", ad: "Integration by Parts", dersler: [
              { no: "8.1.1", ad: "Integration by Parts: The Formula" },
              { no: "8.1.2", ad: "Repeated Parts and the Tabular Method" },
              { no: "8.1.3", ad: "Reduction Formulas" }
            ] },
            { no: "8.2", ad: "Trigonometric Integrals", dersler: [
              { no: "8.2.1", ad: "Powers of sin x and cos x" },
              { no: "8.2.2", ad: "Powers of tan x and sec x" },
              { no: "8.2.3", ad: "Products of Sines and Cosines" }
            ] },
            { no: "8.3", ad: "Trigonometric Substitution", dersler: [
              { no: "8.3.1", ad: "The Form √(a² − x²)" },
              { no: "8.3.2", ad: "The Form √(a² + x²)" },
              { no: "8.3.3", ad: "The Form √(x² − a²)" }
            ] },
            { no: "8.4", ad: "Partial Fractions", dersler: [
              { no: "8.4.1", ad: "Partial Fractions: Distinct Linear Factors" },
              { no: "8.4.2", ad: "Partial Fractions: Repeated Linear Factors" },
              { no: "8.4.3", ad: "Partial Fractions: Irreducible Quadratic Factors" }
            ] },
            { no: "8.5", ad: "Choosing a Method", dersler: [
              { no: "8.5.1", ad: "Which Method?" },
              { no: "8.5.2", ad: "Integral Tables" }
            ] },
            { no: "8.6", ad: "Numerical Integration", dersler: [
              { no: "8.6.1", ad: "The Trapezoidal Rule" },
              { no: "8.6.2", ad: "Simpson’s Rule" },
              { no: "8.6.3", ad: "Error Estimates" }
            ] },
            { no: "8.7", ad: "Improper Integrals", dersler: [
              { no: "8.7.1", ad: "Improper Integrals: Infinite Limits" },
              { no: "8.7.2", ad: "Improper Integrals: Infinite Discontinuities" },
              { no: "8.7.3", ad: "Improper Integrals: Comparison Tests" }
            ] },
            { no: "8.8", ad: "Probability", dersler: [
              { no: "8.8.1", ad: "Probability Density Functions" },
              { no: "8.8.2", ad: "Mean, Variance, and the Normal Distribution" }
            ] }
          ]
        },
        {
          id: "calculus-9", ad: "Chapter 9 – First-Order Differential Equations", klasor: "universite/calculus-9",
          bolumler: [
            { no: "9.1", ad: "Solutions, Slope Fields, and Euler's Method", dersler: [
              { no: "9.1.1", ad: "Differential Equations and Their Solutions" },
              { no: "9.1.2", ad: "Slope Fields" },
              { no: "9.1.3", ad: "Euler's Method" }
            ] },
            { no: "9.2", ad: "First-Order Linear Equations", dersler: [
              { no: "9.2.1", ad: "The Integrating Factor" },
              { no: "9.2.2", ad: "RL Circuits" }
            ] },
            { no: "9.3", ad: "Applications", dersler: [
              { no: "9.3.1", ad: "Motion with Resistance" },
              { no: "9.3.2", ad: "Orthogonal Trajectories" },
              { no: "9.3.3", ad: "Mixture Problems" }
            ] },
            { no: "9.4", ad: "Graphical Solutions of Autonomous Equations", dersler: [
              { no: "9.4.1", ad: "Equilibria and Phase Lines" },
              { no: "9.4.2", ad: "Cooling and Falling Bodies" },
              { no: "9.4.3", ad: "Logistic Population Growth" }
            ] },
            { no: "9.5", ad: "Systems of Equations and Phase Planes", dersler: [
              { no: "9.5.1", ad: "Phase Planes" },
              { no: "9.5.2", ad: "Competing Species" }
            ] }
          ]
        },
        {
          id: "calculus-10", ad: "Chapter 10 – Infinite Sequences and Series", klasor: "universite/calculus-10",
          bolumler: [
            { no: "10.1", ad: "Sequences", dersler: [
              { no: "10.1.1", ad: "Definition and Notation" },
              { no: "10.1.2", ad: "Arithmetic Sequences" },
              { no: "10.1.3", ad: "Geometric Sequences" },
              { no: "10.1.4", ad: "Limits of Sequences" },
              { no: "10.1.5", ad: "Bounded Monotonic Sequences" }
            ] },
            { no: "10.2", ad: "Infinite Series", dersler: [
              { no: "10.2.1", ad: "Sigma Notation" },
              { no: "10.2.2", ad: "Partial Sums" },
              { no: "10.2.3", ad: "Sum of an Arithmetic Sequence" },
              { no: "10.2.4", ad: "Sum of a Geometric Sequence" },
              { no: "10.2.5", ad: "Infinite Series" },
              { no: "10.2.6", ad: "Geometric Series" },
              { no: "10.2.7", ad: "nth-Term Test" },
              { no: "10.2.8", ad: "Telescoping Series" }
            ] },
            { no: "10.3", ad: "The Integral Test", dersler: [
              { no: "10.3.1", ad: "The Harmonic Series" },
              { no: "10.3.2", ad: "The Integral Test" },
              { no: "10.3.3", ad: "p-Series" },
              { no: "10.3.4", ad: "Remainder Estimates" }
            ] },
            { no: "10.4", ad: "Comparison Tests", dersler: [
              { no: "10.4.1", ad: "Direct Comparison Test" },
              { no: "10.4.2", ad: "Limit Comparison Test" },
              { no: "10.4.3", ad: "Choosing a Comparison Series" }
            ] },
            { no: "10.5", ad: "Absolute Convergence; The Ratio and Root Tests", dersler: [
              { no: "10.5.1", ad: "Ratio Test" },
              { no: "10.5.2", ad: "Root Test" },
              { no: "10.5.3", ad: "Absolute Convergence" }
            ] },
            { no: "10.6", ad: "Alternating Series and Conditional Convergence", dersler: [
              { no: "10.6.1", ad: "Alternating Series Test" },
              { no: "10.6.2", ad: "Conditional Convergence" },
              { no: "10.6.3", ad: "Alternating Series Error Bound" },
              { no: "10.6.4", ad: "Rearranging Series" }
            ] },
            { no: "10.7", ad: "Power Series", dersler: [
              { no: "10.7.1", ad: "What Is a Power Series?" },
              { no: "10.7.2", ad: "Radius of Convergence" },
              { no: "10.7.3", ad: "Interval of Convergence" },
              { no: "10.7.4", ad: "Substitution and Multiplication" },
              { no: "10.7.5", ad: "Term-by-Term Differentiation and Integration" }
            ] },
            { no: "10.8", ad: "Taylor and Maclaurin Series", dersler: [
              { no: "10.8.1", ad: "From Tangent Line to Polynomial" },
              { no: "10.8.2", ad: "Maclaurin Polynomials" },
              { no: "10.8.3", ad: "Maclaurin Series" },
              { no: "10.8.4", ad: "Common Maclaurin Series" },
              { no: "10.8.5", ad: "Taylor Polynomials" },
              { no: "10.8.6", ad: "Taylor Series" }
            ] },
            { no: "10.9", ad: "Convergence of Taylor Series", dersler: [
              { no: "10.9.1", ad: "Taylor’s Remainder" },
              { no: "10.9.2", ad: "Lagrange Error Bound" },
              { no: "10.9.3", ad: "When Does a Taylor Series Equal f?" }
            ] },
            { no: "10.10", ad: "Applications of Taylor Series", dersler: [
              { no: "10.10.1", ad: "The Binomial Series" },
              { no: "10.10.2", ad: "Integrals with Series" },
              { no: "10.10.3", ad: "Limits with Series" },
              { no: "10.10.4", ad: "Euler’s Identity" }
            ] }
          ]
        },
        {
          id: "calculus-11", ad: "Chapter 11 – Parametric Equations and Polar Coordinates", klasor: "universite/calculus-11",
          bolumler: [
            { no: "11.1", ad: "Parametrizations of Plane Curves", dersler: [
              { no: "11.1.1", ad: "Why Parametrize?" },
              { no: "11.1.2", ad: "Plotting, Direction, Initial and Terminal Points" },
              { no: "11.1.3", ad: "Eliminating the Parameter" },
              { no: "11.1.4", ad: "Parametrizing Lines, Circles and Ellipses" }
            ] },
            { no: "11.2", ad: "Calculus with Parametric Curves", dersler: [
              { no: "11.2.1", ad: "Slope and Tangent Lines" },
              { no: "11.2.2", ad: "Horizontal and Vertical Tangents" },
              { no: "11.2.3", ad: "The Second Derivative" },
              { no: "11.2.4", ad: "Area with Respect to x" },
              { no: "11.2.5", ad: "Area with Respect to y" },
              { no: "11.2.6", ad: "Arc Length" },
              { no: "11.2.7", ad: "Surface Area About the x-Axis" },
              { no: "11.2.8", ad: "Surface Area About the y-Axis" }
            ] },
            { no: "11.3", ad: "Polar Coordinates", dersler: [
              { no: "11.3.1", ad: "What Are Polar Coordinates?" },
              { no: "11.3.2", ad: "Negative r and Many Names for One Point" },
              { no: "11.3.3", ad: "Converting Points" },
              { no: "11.3.4", ad: "Graphing Equations and Inequalities" },
              { no: "11.3.5", ad: "Polar to Cartesian Equations" },
              { no: "11.3.6", ad: "Cartesian to Polar Equations" }
            ] },
            { no: "11.4", ad: "Graphing Polar Equations", dersler: [
              { no: "11.4.1", ad: "Plotting from a Table" },
              { no: "11.4.2", ad: "From the r–θ Graph to the Polar Graph" },
              { no: "11.4.3", ad: "When r Is Negative" },
              { no: "11.4.4", ad: "Retracing the Same Curve" },
              { no: "11.4.5", ad: "Crossing Itself and the Pole" },
              { no: "11.4.6", ad: "Symmetry Tests" },
              { no: "11.4.7", ad: "Lines and Circles" },
              { no: "11.4.8", ad: "Cardioids and Limaçons" },
              { no: "11.4.9", ad: "Rose Curves" },
              { no: "11.4.10", ad: "Lemniscates" },
              { no: "11.4.11", ad: "Slopes of Polar Curves" }
            ] },
            { no: "11.5", ad: "Areas and Lengths in Polar Coordinates", dersler: [
              { no: "11.5.1", ad: "The Polar Area Formula" },
              { no: "11.5.2", ad: "Area of One Petal or Loop" },
              { no: "11.5.3", ad: "Area of an Inner Loop" },
              { no: "11.5.4", ad: "Finding Intersection Points" },
              { no: "11.5.5", ad: "Area Between Two Curves" },
              { no: "11.5.6", ad: "Area Shared by Two Curves" },
              { no: "11.5.7", ad: "Length of a Polar Curve" }
            ] },
            { no: "11.6", ad: "Conic Sections", dersler: [
              { no: "11.6.1", ad: "What Are Conic Sections?" },
              { no: "11.6.2", ad: "Focus, Directrix and Other Terms" },
              { no: "11.6.3", ad: "Circles" },
              { no: "11.6.4", ad: "Parabolas" },
              { no: "11.6.5", ad: "Ellipses" },
              { no: "11.6.6", ad: "Hyperbolas" },
              { no: "11.6.7", ad: "Asymptotes of Hyperbolas" },
              { no: "11.6.8", ad: "Shifted Conics" }
            ] },
            { no: "11.7", ad: "Conics in Polar Coordinates", dersler: [
              { no: "11.7.1", ad: "Eccentricity" },
              { no: "11.7.2", ad: "Polar Equations of Circles" },
              { no: "11.7.3", ad: "Polar Equation of a Parabola" },
              { no: "11.7.4", ad: "Polar Equation of an Ellipse" },
              { no: "11.7.5", ad: "Polar Equation of a Hyperbola" },
              { no: "11.7.6", ad: "Reading a Polar Conic" }
            ] }
          ]
        },
        {
          id: "calculus-12", ad: "Chapter 12 – Vectors and the Geometry of Space", klasor: "universite/calculus-12",
          bolumler: [
            { no: "12.1", ad: "Three-Dimensional Coordinate Systems", dersler: [
              { no: "12.1.1", ad: "The 3D Coordinate System" },
              { no: "12.1.2", ad: "Distance and Spheres in Space" }
            ] },
            { no: "12.2", ad: "Vectors", dersler: [
              { no: "12.2.1", ad: "Component Form and Length" },
              { no: "12.2.2", ad: "Vector Algebra Operations" },
              { no: "12.2.3", ad: "Unit Vectors" },
              { no: "12.2.4", ad: "Applications: Velocity and Force" }
            ] },
            { no: "12.3", ad: "The Dot Product", dersler: [
              { no: "12.3.1", ad: "Dot Product and the Angle Between Vectors" },
              { no: "12.3.2", ad: "Vector Projections" },
              { no: "12.3.3", ad: "Work" }
            ] },
            { no: "12.4", ad: "The Cross Product", dersler: [
              { no: "12.4.1", ad: "The Cross Product" },
              { no: "12.4.2", ad: "Calculating the Cross Product as a Determinant" },
              { no: "12.4.3", ad: "Area and Torque" },
              { no: "12.4.4", ad: "The Triple Scalar Product" }
            ] },
            { no: "12.5", ad: "Lines and Planes in Space", dersler: [
              { no: "12.5.1", ad: "Lines and Line Segments in Space" },
              { no: "12.5.2", ad: "Distance from a Point to a Line" },
              { no: "12.5.3", ad: "Equations for a Plane" },
              { no: "12.5.4", ad: "Lines of Intersection" },
              { no: "12.5.5", ad: "Distance to a Plane and Angles Between Planes" }
            ] },
            { no: "12.6", ad: "Cylinders and Quadric Surfaces", dersler: [
              { no: "12.6.1", ad: "Cylinders" },
              { no: "12.6.2", ad: "Quadric Surfaces" },
              { no: "12.6.3", ad: "Identifying Quadric Surfaces" }
            ] }
          ]
        },
        {
          id: "calculus-13", ad: "Chapter 13 – Vector-Valued Functions and Motion in Space", klasor: "universite/calculus-13",
          bolumler: [
            { no: "13.1", ad: "Curves in Space and Their Tangents", dersler: [
              { no: "13.1.1", ad: "Space Curves" },
              { no: "13.1.2", ad: "Velocity and Acceleration" },
              { no: "13.1.3", ad: "Differentiation Rules" }
            ] },
            { no: "13.2", ad: "Integrals of Vector Functions; Projectile Motion", dersler: [
              { no: "13.2.1", ad: "Vector Integrals" },
              { no: "13.2.2", ad: "Projectile Motion" },
              { no: "13.2.3", ad: "Height, Flight Time, Range" },
              { no: "13.2.4", ad: "Wind and Launch Height" }
            ] },
            { no: "13.3", ad: "Arc Length in Space", dersler: [
              { no: "13.3.1", ad: "Arc Length" },
              { no: "13.3.2", ad: "Unit Tangent Vector" }
            ] },
            { no: "13.4", ad: "Curvature and Normal Vectors of a Curve", dersler: [
              { no: "13.4.1", ad: "Curvature" },
              { no: "13.4.2", ad: "Unit Normal Vector" },
              { no: "13.4.3", ad: "Circle of Curvature" }
            ] },
            { no: "13.5", ad: "Tangential and Normal Components of Acceleration", dersler: [
              { no: "13.5.1", ad: "The TNB Frame" },
              { no: "13.5.2", ad: "Acceleration Components" },
              { no: "13.5.3", ad: "Torsion" },
              { no: "13.5.4", ad: "Computing κ and τ" }
            ] },
            { no: "13.6", ad: "Velocity and Acceleration in Polar Coordinates", dersler: [
              { no: "13.6.1", ad: "Polar Motion" },
              { no: "13.6.2", ad: "Kepler's Laws" }
            ] }
          ]
        },
        {
          id: "calculus-14", ad: "Chapter 14 – Partial Derivatives", klasor: "universite/calculus-14",
          bolumler: [
            { no: "14.1", ad: "Functions of Several Variables", dersler: [
              { no: "14.1.1", ad: "Domain and Range" },
              { no: "14.1.2", ad: "Graphs and Level Curves" },
              { no: "14.1.3", ad: "Level Surfaces" }
            ] },
            { no: "14.2", ad: "Limits and Continuity in Higher Dimensions", dersler: [
              { no: "14.2.1", ad: "Limits in Two Variables" },
              { no: "14.2.2", ad: "The Two-Path Test" },
              { no: "14.2.3", ad: "Continuity" }
            ] },
            { no: "14.3", ad: "Partial Derivatives", dersler: [
              { no: "14.3.1", ad: "What Is a Partial Derivative?" },
              { no: "14.3.2", ad: "Calculating Partial Derivatives" },
              { no: "14.3.3", ad: "Second-Order Partials" },
              { no: "14.3.4", ad: "Differentiability" }
            ] },
            { no: "14.4", ad: "The Chain Rule", dersler: [
              { no: "14.4.1", ad: "Chain Rule Along a Path" },
              { no: "14.4.2", ad: "Chain Rule on Surfaces" },
              { no: "14.4.3", ad: "Implicit Differentiation" }
            ] },
            { no: "14.5", ad: "Directional Derivatives and Gradient Vectors", dersler: [
              { no: "14.5.1", ad: "Directional Derivatives" },
              { no: "14.5.2", ad: "The Gradient Vector" },
              { no: "14.5.3", ad: "Gradients and Level Curves" }
            ] },
            { no: "14.6", ad: "Tangent Planes and Differentials", dersler: [
              { no: "14.6.1", ad: "Tangent Planes and Normal Lines" },
              { no: "14.6.2", ad: "Linearization" },
              { no: "14.6.3", ad: "Differentials" }
            ] },
            { no: "14.7", ad: "Extreme Values and Saddle Points", dersler: [
              { no: "14.7.1", ad: "Critical Points" },
              { no: "14.7.2", ad: "The Second Derivative Test" },
              { no: "14.7.3", ad: "Absolute Extrema" }
            ] },
            { no: "14.8", ad: "Lagrange Multipliers", dersler: [
              { no: "14.8.1", ad: "Constrained Extrema" },
              { no: "14.8.2", ad: "Lagrange Multipliers" },
              { no: "14.8.3", ad: "Two Constraints" }
            ] },
            { no: "14.9", ad: "Taylor's Formula for Two Variables", dersler: [
              { no: "14.9.1", ad: "Taylor's Formula" }
            ] },
            { no: "14.10", ad: "Partial Derivatives with Constrained Variables", dersler: [
              { no: "14.10.1", ad: "Constrained Variables" }
            ] }
          ]
        },
        {
          id: "calculus-15", ad: "Chapter 15 – Multiple Integrals", klasor: "universite/calculus-15",
          bolumler: [
            { no: "15.1", ad: "Double and Iterated Integrals over Rectangles", dersler: [
              { no: "15.1.1", ad: "Double Integrals as Volumes" },
              { no: "15.1.2", ad: "Fubini's Theorem" }
            ] },
            { no: "15.2", ad: "Double Integrals over General Regions", dersler: [
              { no: "15.2.1", ad: "Volumes over General Regions" },
              { no: "15.2.2", ad: "Finding Limits of Integration" },
              { no: "15.2.3", ad: "Reversing the Order" }
            ] },
            { no: "15.3", ad: "Area by Double Integration", dersler: [
              { no: "15.3.1", ad: "Area of a Plane Region" },
              { no: "15.3.2", ad: "Average Value" }
            ] },
            { no: "15.4", ad: "Double Integrals in Polar Form", dersler: [
              { no: "15.4.1", ad: "Polar Double Integrals" },
              { no: "15.4.2", ad: "From Cartesian to Polar" }
            ] },
            { no: "15.5", ad: "Triple Integrals in Rectangular Coordinates", dersler: [
              { no: "15.5.1", ad: "Triple Integrals and Volume" },
              { no: "15.5.2", ad: "Finding Limits in Space" },
              { no: "15.5.3", ad: "Average Value in Space" }
            ] },
            { no: "15.6", ad: "Applications", dersler: [
              { no: "15.6.1", ad: "Mass and Center of Mass" },
              { no: "15.6.2", ad: "Moments of Inertia" },
              { no: "15.6.3", ad: "Probability and Expected Value" }
            ] },
            { no: "15.7", ad: "Triple Integrals in Cylindrical and Spherical Coordinates", dersler: [
              { no: "15.7.1", ad: "Cylindrical Coordinates" },
              { no: "15.7.2", ad: "Spherical Coordinates" },
              { no: "15.7.3", ad: "Integrating in Spherical Coordinates" }
            ] },
            { no: "15.8", ad: "Substitutions in Multiple Integrals", dersler: [
              { no: "15.8.1", ad: "The Jacobian" },
              { no: "15.8.2", ad: "Substitutions in Double Integrals" },
              { no: "15.8.3", ad: "Substitutions in Triple Integrals" }
            ] }
          ]
        },
        {
          id: "calculus-16", ad: "Chapter 16 – Integrals and Vector Fields", klasor: "universite/calculus-16",
          bolumler: [
            { no: "16.1", ad: "Line Integrals of Scalar Functions", dersler: [
              { no: "16.1.1", ad: "Line Integrals" },
              { no: "16.1.2", ad: "Mass and Moments on Curves" }
            ] },
            { no: "16.2", ad: "Vector Fields and Line Integrals: Work, Circulation, and Flux", dersler: [
              { no: "16.2.1", ad: "Vector Fields" },
              { no: "16.2.2", ad: "Work Along a Curve" },
              { no: "16.2.3", ad: "Circulation and Flux" }
            ] },
            { no: "16.3", ad: "Path Independence, Conservative Fields, and Potential Functions", dersler: [
              { no: "16.3.1", ad: "Conservative Fields" },
              { no: "16.3.2", ad: "Finding Potentials" },
              { no: "16.3.3", ad: "Exact Differential Forms" }
            ] },
            { no: "16.4", ad: "Green's Theorem in the Plane", dersler: [
              { no: "16.4.1", ad: "Circulation Density and Divergence" },
              { no: "16.4.2", ad: "Green's Theorem" },
              { no: "16.4.3", ad: "Using Green's Theorem" }
            ] },
            { no: "16.5", ad: "Surfaces and Area", dersler: [
              { no: "16.5.1", ad: "Parametrized Surfaces" },
              { no: "16.5.2", ad: "Surface Area" },
              { no: "16.5.3", ad: "Implicit Surfaces" }
            ] },
            { no: "16.6", ad: "Surface Integrals", dersler: [
              { no: "16.6.1", ad: "Surface Integrals" },
              { no: "16.6.2", ad: "Flux Across a Surface" },
              { no: "16.6.3", ad: "Mass of Thin Shells" }
            ] },
            { no: "16.7", ad: "Stokes' Theorem", dersler: [
              { no: "16.7.1", ad: "The Curl" },
              { no: "16.7.2", ad: "Stokes' Theorem" },
              { no: "16.7.3", ad: "Curl and Conservative Fields" }
            ] },
            { no: "16.8", ad: "The Divergence Theorem and a Unified Theory", dersler: [
              { no: "16.8.1", ad: "Divergence in Space" },
              { no: "16.8.2", ad: "The Divergence Theorem" },
              { no: "16.8.3", ad: "Gauss's Law and a Unified Theory" }
            ] }
          ]
        },
        {
          id: "calculus-17", ad: "Chapter 17 – Second-Order Differential Equations", klasor: "universite/calculus-17",
          bolumler: [
            { no: "17.1", ad: "Second-Order Linear Equations", dersler: [
              { no: "17.1.1", ad: "Linear Equations and Their Solutions" },
              { no: "17.1.2", ad: "The Characteristic Equation" },
              { no: "17.1.3", ad: "Complex Roots" }
            ] },
            { no: "17.2", ad: "Nonhomogeneous Linear Equations", dersler: [
              { no: "17.2.1", ad: "Undetermined Coefficients" },
              { no: "17.2.2", ad: "When the Guess Fails" },
              { no: "17.2.3", ad: "Variation of Parameters" }
            ] },
            { no: "17.3", ad: "Applications", dersler: [
              { no: "17.3.1", ad: "Vibrating Springs" },
              { no: "17.3.2", ad: "Damped and Forced Vibrations" },
              { no: "17.3.3", ad: "Electric Circuits" }
            ] },
            { no: "17.4", ad: "Euler Equations", dersler: [
              { no: "17.4.1", ad: "Euler Equations" }
            ] },
            { no: "17.5", ad: "Power-Series Solutions", dersler: [
              { no: "17.5.1", ad: "Power-Series Solutions" }
            ] }
          ]
        }
      ]
    },
    {
      // 18.12.2026 kullanıcı: ESAT (English) Mathematics 1, Calculus gibi chapter chapter, section section.
      // Kaynak gizli depoda kitaplar/ozel-dersler/esat-en/site-bol.py. duz: section doğrudan ders olarak listelenir.
      id: "esat-m1", ust: "uluslararasi", sinav: "esat", ad: "ESAT", ikon: "⚙️", duz: true,
      kitaplar: [
        {
          id: "esat-1", ad: "Chapter 1 – Number and Operations", klasor: "esat/m1-ch1",
          bolumler: [
            { no: "1.1", ad: "Ordering and the Four Operations", dersler: [{ no: "1.1", ad: "Ordering and the Four Operations" }] },
            { no: "1.2", ad: "Order of Operations and Cancelling", dersler: [{ no: "1.2", ad: "Order of Operations and Cancelling" }] },
            { no: "1.3", ad: "Prime Factors, HCF and LCM", dersler: [{ no: "1.3", ad: "Prime Factors, HCF and LCM" }] },
            { no: "1.4", ad: "Squares, Cubes and Roots", dersler: [{ no: "1.4", ad: "Squares, Cubes and Roots" }] }
          ]
        },
        {
          id: "esat-2", ad: "Chapter 2 – Indices, Surds and Standard Form", klasor: "esat/m1-ch2",
          bolumler: [
            { no: "2.1", ad: "Indices and Their Laws", dersler: [{ no: "2.1", ad: "Indices and Their Laws" }] },
            { no: "2.2", ad: "Index Equations and Comparing Powers", dersler: [{ no: "2.2", ad: "Index Equations and Comparing Powers" }] },
            { no: "2.3", ad: "Roots and Their Link with Indices", dersler: [{ no: "2.3", ad: "Roots and Their Link with Indices" }] },
            { no: "2.4", ad: "Calculating with Surds", dersler: [{ no: "2.4", ad: "Calculating with Surds" }] },
            { no: "2.5", ad: "Standard Form", dersler: [{ no: "2.5", ad: "Standard Form" }] },
            { no: "2.6", ad: "Exact Calculations with π", dersler: [{ no: "2.6", ad: "Exact Calculations with π" }] }
          ]
        },
        {
          id: "esat-3", ad: "Chapter 3 – Fractions, Decimals and Percentages", klasor: "esat/m1-ch3",
          bolumler: [
            { no: "3.1", ad: "Fractions", dersler: [{ no: "3.1", ad: "Fractions" }] },
            { no: "3.2", ad: "Fractions, Decimals and Percentages", dersler: [{ no: "3.2", ad: "Fractions, Decimals and Percentages" }] },
            { no: "3.3", ad: "Recurring Decimals", dersler: [{ no: "3.3", ad: "Recurring Decimals" }] },
            { no: "3.4", ad: "One Quantity as a Part of Another", dersler: [{ no: "3.4", ad: "One Quantity as a Part of Another" }] },
            { no: "3.5", ad: "Percentages and Multipliers", dersler: [{ no: "3.5", ad: "Percentages and Multipliers" }] },
            { no: "3.6", ad: "Going Backwards and Simple Interest", dersler: [{ no: "3.6", ad: "Going Backwards and Simple Interest" }] }
          ]
        },
        {
          id: "esat-4", ad: "Chapter 4 – Accuracy, Bounds and Estimation", klasor: "esat/m1-ch4",
          bolumler: [
            { no: "4.1", ad: "Rounding", dersler: [{ no: "4.1", ad: "Rounding" }] },
            { no: "4.2", ad: "Error Intervals", dersler: [{ no: "4.2", ad: "Error Intervals" }] },
            { no: "4.3", ad: "Calculating with Bounds", dersler: [{ no: "4.3", ad: "Calculating with Bounds" }] },
            { no: "4.4", ad: "Estimation", dersler: [{ no: "4.4", ad: "Estimation" }] }
          ]
        },
        {
          id: "esat-5", ad: "Chapter 5 – Ratio and Proportion", klasor: "esat/m1-ch5",
          bolumler: [
            { no: "5.1", ad: "What Is a Ratio?", dersler: [{ no: "5.1", ad: "What Is a Ratio?" }] },
            { no: "5.2", ad: "Proportion", dersler: [{ no: "5.2", ad: "Proportion" }] },
            { no: "5.3", ad: "Sharing in a Ratio", dersler: [{ no: "5.3", ad: "Sharing in a Ratio" }] },
            { no: "5.4", ad: "Scales and Maps", dersler: [{ no: "5.4", ad: "Scales and Maps" }] },
            { no: "5.5", ad: "Mixtures and Concentration", dersler: [{ no: "5.5", ad: "Mixtures and Concentration" }] }
          ]
        },
        {
          id: "esat-6", ad: "Chapter 6 – Direct and Inverse Proportion", klasor: "esat/m1-ch6",
          bolumler: [
            { no: "6.1", ad: "Direct Proportion", dersler: [{ no: "6.1", ad: "Direct Proportion" }] },
            { no: "6.2", ad: "Inverse Proportion", dersler: [{ no: "6.2", ad: "Inverse Proportion" }] },
            { no: "6.3", ad: "Proportional to a Square, a Cube or a Root", dersler: [{ no: "6.3", ad: "Proportional to a Square, a Cube or a Root" }] },
            { no: "6.4", ad: "Lengths, Areas and Volumes", dersler: [{ no: "6.4", ad: "Lengths, Areas and Volumes" }] }
          ]
        },
        {
          id: "esat-7", ad: "Chapter 7 – Units and Compound Units", klasor: "esat/m1-ch7",
          bolumler: [
            { no: "7.1", ad: "Units of Measurement", dersler: [{ no: "7.1", ad: "Units of Measurement" }] },
            { no: "7.2", ad: "Units of Area and Volume", dersler: [{ no: "7.2", ad: "Units of Area and Volume" }] },
            { no: "7.3", ad: "Speed", dersler: [{ no: "7.3", ad: "Speed" }] },
            { no: "7.4", ad: "Density, Pressure and Other Compound Units", dersler: [{ no: "7.4", ad: "Density, Pressure and Other Compound Units" }] }
          ]
        },
        {
          id: "esat-8", ad: "Chapter 8 – Growth and Decay", klasor: "esat/m1-ch8",
          bolumler: [
            { no: "8.1", ad: "From Simple to Compound Interest", dersler: [{ no: "8.1", ad: "From Simple to Compound Interest" }] },
            { no: "8.2", ad: "Exponential Growth and Decay", dersler: [{ no: "8.2", ad: "Exponential Growth and Decay" }] },
            { no: "8.3", ad: "Doubling and Halving", dersler: [{ no: "8.3", ad: "Doubling and Halving" }] },
            { no: "8.4", ad: "Iteration", dersler: [{ no: "8.4", ad: "Iteration" }] }
          ]
        },
        {
          id: "esat-9", ad: "Chapter 9 – Algebraic Expressions", klasor: "esat/m1-ch9",
          bolumler: [
            { no: "9.1", ad: "Writing with Letters", dersler: [{ no: "9.1", ad: "Writing with Letters" }] },
            { no: "9.2", ad: "Expanding Brackets", dersler: [{ no: "9.2", ad: "Expanding Brackets" }] },
            { no: "9.3", ad: "Factorising", dersler: [{ no: "9.3", ad: "Factorising" }] },
            { no: "9.4", ad: "Algebraic Fractions", dersler: [{ no: "9.4", ad: "Algebraic Fractions" }] },
            { no: "9.5", ad: "Formulae and Identities", dersler: [{ no: "9.5", ad: "Formulae and Identities" }] }
          ]
        },
        {
          id: "esat-10", ad: "Chapter 10 – Equations and Inequalities", klasor: "esat/m1-ch10",
          bolumler: [
            { no: "10.1", ad: "Equations and Their Solutions", dersler: [{ no: "10.1", ad: "Equations and Their Solutions" }] },
            { no: "10.2", ad: "Forming Equations from Problems", dersler: [{ no: "10.2", ad: "Forming Equations from Problems" }] },
            { no: "10.3", ad: "Quadratic Equations", dersler: [{ no: "10.3", ad: "Quadratic Equations" }] },
            { no: "10.4", ad: "Simultaneous Equations", dersler: [{ no: "10.4", ad: "Simultaneous Equations" }] },
            { no: "10.5", ad: "Inequalities", dersler: [{ no: "10.5", ad: "Inequalities" }] }
          ]
        },
        {
          id: "esat-11", ad: "Chapter 11 – Lines and Graphs", klasor: "esat/m1-ch11",
          bolumler: [
            { no: "11.1", ad: "The Coordinate Plane", dersler: [{ no: "11.1", ad: "The Coordinate Plane" }] },
            { no: "11.2", ad: "Equations of Straight Lines", dersler: [{ no: "11.2", ad: "Equations of Straight Lines" }] },
            { no: "11.3", ad: "Parabolas", dersler: [{ no: "11.3", ad: "Parabolas" }] },
            { no: "11.4", ad: "Recognising Standard Graphs", dersler: [{ no: "11.4", ad: "Recognising Standard Graphs" }] },
            { no: "11.5", ad: "Interpreting Graphs", dersler: [{ no: "11.5", ad: "Interpreting Graphs" }] }
          ]
        },
        {
          id: "esat-12", ad: "Chapter 12 – Sequences", klasor: "esat/m1-ch12",
          bolumler: [
            { no: "12.1", ad: "What Is a Sequence?", dersler: [{ no: "12.1", ad: "What Is a Sequence?" }] },
            { no: "12.2", ad: "Patterns and Special Sequences", dersler: [{ no: "12.2", ad: "Patterns and Special Sequences" }] },
            { no: "12.3", ad: "Linear (Arithmetic) Sequences", dersler: [{ no: "12.3", ad: "Linear (Arithmetic) Sequences" }] },
            { no: "12.4", ad: "Quadratic Sequences", dersler: [{ no: "12.4", ad: "Quadratic Sequences" }] }
          ]
        }
      ]
    }
  ]
};
