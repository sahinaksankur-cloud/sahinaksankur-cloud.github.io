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
  ustler: { lise: { ad: "Lise", ikon: "🏫" }, universite: { ad: "Üniversite", ikon: "🎓" }, uluslararasi: { ad: "Uluslararası Sınavlar", ikon: "🌍" } },
  raflar: [
    {
      id: "tyt", ust: "lise", ad: "TYT · Temel Matematik", kisa: "TYT", ikon: "📗",
      kitaplar: [
        {
          id: "sayilar", ad: "Fasikül 1 – Sayılar", klasor: "lise/sayilar", sorular: true, akis: "20261230", hizliDosya: "data/yks-sorular.js", gizle: "20261230", kapak: "20261230",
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
          id: "temel-kavramlar", ad: "Fasikül 2 – Temel Kavramlar", klasor: "lise/temel-kavramlar", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-tyt-ek.js",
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
          id: "bolme-bolunebilme", ad: "Fasikül 3 – Bölme ve Bölünebilme", klasor: "lise/bolme-bolunebilme", sorular: "kuzey", gizle: "20261230", kapak: "20261229", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "3.1", ad: "Bölme", testler: 1, hizliTest: "yks-bolme", dersler: [
              { no: "3.1.1", ad: "Bölme" }
            ] },
            { no: "3.2", ad: "Bölünebilme", testler: 2, hizliTest: "yks-bolunebilme", dersler: [
              { no: "3.2.1", ad: "Bölünebilme" }
            ] }
          ]
        }
        ,{
          id: "ebob-ekok", ad: "Fasikül 4 – EBOB – EKOK", klasor: "lise/ebob-ekok", sorular: "kuzey", gizle: "20261230", kapak: "20261229", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "4.1", ad: "EBOB", testler: 2, hizliTest: "yks-ebob", dersler: [
              { no: "4.1.1", ad: "Ortak Bölenler ve EBOB" },
              { no: "4.1.2", ad: "Bölen Sayısı ve EBOB'u Verilen Sayılar" },
              { no: "4.1.3", ad: "EBOB Problemleri" }
            ] },
            { no: "4.2", ad: "EKOK", testler: 2, hizliTest: "yks-ebob", dersler: [
              { no: "4.2.1", ad: "Ortak Katlar ve EKOK" },
              { no: "4.2.2", ad: "Kalanlı Bölmede EKOK" },
              { no: "4.2.3", ad: "EKOK Problemleri" }
            ] }
          ]
        }
        ,{
          id: "uslu-sayilar", ad: "Fasikül 5 – Üslü Sayılar", klasor: "lise/uslu-sayilar", sorular: "kuzey", gizle: "20261230", kapak: "20261229", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "5.1", ad: "Üslü Sayılar ve Kuralları", testler: 2, hizliTest: "yks-uslu", dersler: [
              { no: "5.1.1", ad: "Üs Kavramı" },
              { no: "5.1.2", ad: "Çarpma ve Bölme" },
              { no: "5.1.3", ad: "Toplama ve Ortak Çarpan" }
            ] },
            { no: "5.2", ad: "Üslü Denklemler ve Karşılaştırma", testler: 2, hizliTest: "yks-uslu", dersler: [
              { no: "5.2.1", ad: "Üslü Denklemler" },
              { no: "5.2.2", ad: "Sıralama" },
              { no: "5.2.3", ad: "Bilimsel Gösterim ve Basamak Sayısı" }
            ] }
          ]
        }
        ,{
          id: "koklu-sayilar", ad: "Fasikül 6 – Köklü Sayılar", klasor: "lise/koklu-sayilar", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "6.1", ad: "Kökün Tanımı ve Üslü Sayılarla İlişkisi", testler: 2, hizliTest: "yks-koklu", dersler: [
              { no: "6.1.1", ad: "Karekökün Tanımı" },
              { no: "6.1.2", ad: "Kök ve Üs" },
              { no: "6.1.3", ad: "Kök Dışına Çıkarma, Çarpma ve Bölme" }
            ] },
            { no: "6.2", ad: "Köklü İfadelerde İşlemler ve Karşılaştırma", testler: 2, hizliTest: "yks-koklu", dersler: [
              { no: "6.2.1", ad: "Toplama, Çıkarma ve Paydayı Rasyonel Yapma" },
              { no: "6.2.2", ad: "Sıralama ve Yaklaşık Değer" },
              { no: "6.2.3", ad: "İç İçe Kökler" }
            ] }
          ]
        }
        ,{
          id: "birinci-derece", ad: "Fasikül 7 – Birinci Dereceden Denklemler", klasor: "lise/birinci-derece", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "7.1", ad: "Bir Bilinmeyenli Denklemler", testler: 2, hizliTest: "yks-denklem", dersler: [
              { no: "7.1.1", ad: "Denklem Ne Anlatır?" },
              { no: "7.1.2", ad: "Denklem Çözme" },
              { no: "7.1.3", ad: "Özel Durumlar" }
            ] },
            { no: "7.2", ad: "İki Bilinmeyenli Denklemler", testler: 2, hizliTest: "yks-denklem", dersler: [
              { no: "7.2.1", ad: "İki Bilinmeyen, İki Denklem" },
              { no: "7.2.2", ad: "Yok Etme Yöntemi" },
              { no: "7.2.3", ad: "İfadenin Değerini Bulma ve Özel Durumlar" }
            ] }
          ]
        }
        ,{
          id: "basit-esitsizlikler", ad: "Fasikül 8 – Basit Eşitsizlikler", klasor: "lise/basit-esitsizlikler", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "8.1", ad: "Eşitsizlik ve Sayı Doğrusu", testler: 1, hizliTest: "yks-esitsizlik", dersler: [
              { no: "8.1.1", ad: "Eşitsizlik Ne Anlatır?" },
              { no: "8.1.2", ad: "Arasında Olma ve Olmama" }
            ] },
            { no: "8.2", ad: "Eşitsizlik Çözme", testler: 2, hizliTest: "yks-esitsizlik", dersler: [
              { no: "8.2.1", ad: "Ekleme, Çıkarma ve Pozitif Sayıyla Çarpma" },
              { no: "8.2.2", ad: "Negatif Sayıyla Çarpma ve Bölme" },
              { no: "8.2.3", ad: "Çift Taraflı Eşitsizlikler ve Aralıklarla İşlemler" }
            ] }
          ]
        }
        ,
        {
          id: "mutlak-deger", ad: "Fasikül 9 – Mutlak Değer", klasor: "lise/mutlak-deger", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "9.1", ad: "Mutlak Değerin Anlamı", testler: 2, hizliTest: "yks-mutlak", dersler: [
              { no: "9.1.1", ad: "Mutlak Değer Nedir?" },
              { no: "9.1.2", ad: "İki Nokta Arası Uzaklık" },
              { no: "9.1.3", ad: "Mutlak Değerin Dışına Çıkma" }
            ] },
            { no: "9.2", ad: "Mutlak Değerli Denklem ve Eşitsizlikler", testler: 2, hizliTest: "yks-mutlak", dersler: [
              { no: "9.2.1", ad: "Mutlak Değerli Denklemler" },
              { no: "9.2.2", ad: "Mutlak Değerli Eşitsizlikler" },
              { no: "9.2.3", ad: "İki Mutlak Değerin Toplamı ve Farkı" }
            ] }
          ]
        },
        {
          id: "carpanlara-ayirma", ad: "Fasikül 10 – Çarpanlara Ayırma", klasor: "lise/carpanlara-ayirma", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "10.1", ad: "Ortak Çarpan ve Özdeşlikler", testler: 2, hizliTest: "yks-carpan", dersler: [
              { no: "10.1.1", ad: "Ortak Çarpan ve Gruplandırma" },
              { no: "10.1.2", ad: "Tam Kare ve İki Kare Farkı" },
              { no: "10.1.3", ad: "Küp Özdeşlikleri" }
            ] },
            { no: "10.2", ad: "Üç Terimliler ve Uygulamalar", testler: 2, hizliTest: "yks-carpan", dersler: [
              { no: "10.2.1", ad: "x² + bx + c" },
              { no: "10.2.2", ad: "ax² + bx + c ve Değişken Değiştirme" },
              { no: "10.2.3", ad: "Sadeleştirme ve İfadenin Değeri" }
            ] }
          ]
        },
        {
          id: "oran-oranti", ad: "Fasikül 11 – Oran – Orantı", klasor: "lise/oran-oranti", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-sorular.js",
          bolumler: [
            { no: "11.1", ad: "Oran ve Orantı", testler: 1, hizliTest: "yks-oran", dersler: [
              { no: "11.1.1", ad: "Oran ve Orantı" },
              { no: "11.1.2", ad: "Orantı Sabiti" }
            ] },
            { no: "11.2", ad: "Orantı Türleri", testler: 2, hizliTest: "yks-oran", dersler: [
              { no: "11.2.1", ad: "Doğru Orantı" },
              { no: "11.2.2", ad: "Ters Orantı" },
              { no: "11.2.3", ad: "Bileşik Orantı" }
            ] }
          ]
        },
        {
          id: "problemler", ad: "Fasikül 12 – Problemler", klasor: "lise/problemler", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-tyt-ek.js",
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
            { no: "12.12", ad: "Grafik Problemleri", testler: 5, hizliTest: "yks-grafikprob", dersler: [
              { no: "12.12.1", ad: "Sütun ve Çizgi Grafikleri" },
              { no: "12.12.2", ad: "Daire Grafiği ve Dönüştürme" },
              { no: "12.12.3", ad: "Hareket Grafikleri" },
              { no: "12.12.4", ad: "Havuz ve Para Grafikleri" }
            ] }
          ]
        },
        {
          id: "mantik", ad: "Fasikül 13 – Mantık", klasor: "lise/mantik", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-tyt-ek.js",
          bolumler: [
            { no: "13.1", ad: "Önermeler", testler: 2, hizliTest: "yks-mantik-1", dersler: [
              { no: "13.1.1", ad: "Önerme ve Değili" },
              { no: "13.1.2", ad: "Bağlaçlar" },
              { no: "13.1.3", ad: "Koşullu Önermeler" }
            ] },
            { no: "13.2", ad: "Kurallar ve Niceleyiciler", testler: 2, hizliTest: "yks-mantik-2", dersler: [
              { no: "13.2.1", ad: "Doğruluk Tablosu, Totoloji, Çelişki" },
              { no: "13.2.2", ad: "Mantık Kuralları" },
              { no: "13.2.3", ad: "Açık Önerme ve Niceleyiciler" }
            ] }
          ]
        },
        {
          id: "kumeler", ad: "Fasikül 14 – Kümeler", klasor: "lise/kumeler", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-tyt-ek.js",
          bolumler: [
            { no: "14.1", ad: "Kümelerde Temel Kavramlar", testler: 2, hizliTest: "yks-kume-1", dersler: [
              { no: "14.1.1", ad: "Küme ve Gösterimi" },
              { no: "14.1.2", ad: "Alt Küme" }
            ] },
            { no: "14.2", ad: "Kümelerde İşlemler", testler: 3, hizliTest: "yks-kume-2", dersler: [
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
          id: "fonksiyonlar", ad: "Fasikül 1 – Fonksiyonlar", klasor: "lise/fonksiyonlar", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: ["data/yks-fonksiyonlar.js", "data/yks-fonksiyon-grafikleri.js"],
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
          id: "polinomlar", ad: "Fasikül 2 – Polinomlar", klasor: "lise/polinomlar", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-polinomlar.js",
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
              { no: "2.5.2", ad: "P(ax + b) Polinomunun Bölümünden Kalan" }
            ] },
            { no: "2.6", ad: "Çarpanlar ve Kökler", testler: 2, hizliTest: "yks-polinom-6", dersler: [
              { no: "2.6.1", ad: "Çarpan Teoremi ve Kökler" },
              { no: "2.6.2", ad: "Kökler ile Katsayılar Arasındaki İlişki" }
            ] }
          ]
        },
        {
          id: "ikinci-derece", ad: "Fasikül 3 – İkinci Dereceden Denklemler", klasor: "lise/ikinci-derece", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-ikinci-derece.js",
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
            { no: "3.4", ad: "Değişken Değiştirme", testler: 2, hizliTest: "yks-ikinci-4", dersler: [
              { no: "3.4.1", ad: "Değişken Değiştirme" }
            ] },
            { no: "3.5", ad: "Karmaşık Sayılar", testler: 1, hizliTest: "yks-ikinci-5", dersler: [
              { no: "3.5.1", ad: "Karmaşık Sayılar" }
            ] },
            { no: "3.6", ad: "Kökler ile Katsayılar", testler: 3, hizliTest: "yks-ikinci-6", dersler: [
              { no: "3.6.1", ad: "Kökler Toplamı ve Çarpımı" },
              { no: "3.6.2", ad: "Kökleri Verilen Denklemi Kurma" }
            ] }
          ]
        },
        {
          id: "parabol", ad: "Fasikül 4 – Parabol", klasor: "lise/parabol", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-parabol.js",
          bolumler: [
            { no: "4.1", ad: "Parabol Nedir?", testler: 2, hizliTest: "yks-parabol-1", dersler: [
              { no: "4.1.1", ad: "y = ax² Grafikleri" },
              { no: "4.1.2", ad: "Parabolde Öteleme" },
              { no: "4.1.3", ad: "Tepe Noktası ve Tam Kareye Tamamlama" }
            ] },
            { no: "4.2", ad: "Parabolün Grafiği", testler: 3, hizliTest: "yks-parabol-2", dersler: [
              { no: "4.2.1", ad: "Eksenleri Kestiği Noktalar" },
              { no: "4.2.2", ad: "Grafik Çizme ve Okuma" }
            ] },
            { no: "4.3", ad: "Parabolün Denklemini Yazma", testler: 1, hizliTest: "yks-parabol-3", dersler: [
              { no: "4.3.1", ad: "Parabolün Denklemini Yazma" }
            ] },
            { no: "4.4", ad: "Parabol ve Doğru", testler: 2, hizliTest: "yks-parabol-4", dersler: [
              { no: "4.4.1", ad: "Parabol ile Doğrunun Durumu" }
            ] },
            { no: "4.5", ad: "En Büyük ve En Küçük Değer", testler: 2, hizliTest: "yks-parabol-5", dersler: [
              { no: "4.5.1", ad: "En Büyük ve En Küçük Değer Problemleri" }
            ] }
          ]
        },
        {
          id: "esitsizlikler", ad: "Fasikül 5 – Eşitsizlikler", klasor: "lise/esitsizlikler", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-esitsizlikler.js",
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
            { no: "5.3", ad: "Eşitsizlik Çözme", testler: 2, hizliTest: "yks-esit-3", dersler: [
              { no: "5.3.1", ad: "İkinci Dereceden Eşitsizlikler" },
              { no: "5.3.2", ad: "Kesirli Eşitsizlikler" },
              { no: "5.3.3", ad: "Eşitsizlik Sistemleri" }
            ] },
            { no: "5.4", ad: "Uygulamalar", testler: 2, hizliTest: "yks-esit-4", dersler: [
              { no: "5.4.1", ad: "Köklü İfadeler" },
              { no: "5.4.2", ad: "Grafikten Eşitsizlik" },
              { no: "5.4.3", ad: "Köklerin İşareti" }
            ] }
          ]
        },
        {
          id: "trigonometri", ad: "Fasikül 6 – Trigonometri", klasor: "lise/trigonometri", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-trigonometri.js",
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
            { no: "6.5", ad: "Üçgende Trigonometri", testler: 2, hizliTest: "yks-trig-5", dersler: [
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
            { no: "6.12", ad: "Trigonometrik Denklemler", testler: 2, hizliTest: "yks-trig-12", dersler: [
              { no: "6.12.1", ad: "sin x = a ve cos x = a" },
              { no: "6.12.2", ad: "tan x = a, cot x = a ve Karışık Denklemler" }
            ] }
          ]
        },
        {
          id: "logaritma", ad: "Fasikül 7 – Üstel ve Logaritmik Fonksiyonlar", klasor: "lise/logaritma", hizliDosya: "data/yks-logaritma.js", sorular: "kuzey", gizle: "20261230", kapak: "20261230",
          bolumler: [
            { no: "7.1", ad: "Üstel Fonksiyon", testler: 1, hizliTest: "yks-log-1", dersler: [
              { no: "7.1.1", ad: "Üstel Fonksiyon" },
              { no: "7.1.2", ad: "Üstel Fonksiyonun Grafiği" }
            ] },
            { no: "7.2", ad: "Logaritma Fonksiyonu", testler: 2, hizliTest: "yks-log-2", dersler: [
              { no: "7.2.1", ad: "Logaritma Nedir?" },
              { no: "7.2.2", ad: "Tanım Aralığı" },
              { no: "7.2.3", ad: "Onluk ve Doğal Logaritma" }
            ] },
            { no: "7.3", ad: "Logaritma Grafikleri", testler: 1, hizliTest: "yks-log-3", dersler: [
              { no: "7.3.1", ad: "Logaritma Grafikleri" }
            ] },
            { no: "7.4", ad: "Logaritmanın Özellikleri", testler: 3, hizliTest: "yks-log-4", dersler: [
              { no: "7.4.1", ad: "Logaritmanın Özellikleri" },
              { no: "7.4.2", ad: "Taban Değiştirme" },
              { no: "7.4.3", ad: "Basamak Sayısı" }
            ] },
            { no: "7.5", ad: "Denklemler ve Eşitsizlikler", testler: 3, hizliTest: "yks-log-5", dersler: [
              { no: "7.5.1", ad: "Üstel Denklemler" },
              { no: "7.5.2", ad: "Logaritmik Denklemler" },
              { no: "7.5.3", ad: "Eşitsizlikler" }
            ] }
          ]
        },
        {
          id: "diziler", ad: "Fasikül 8 – Diziler", klasor: "lise/diziler", sorular: "kuzey", gizle: "20261230", kapak: "20261230", hizliDosya: "data/yks-diziler.js",
          bolumler: [
            { no: "8.1", ad: "Dizi Kavramı", testler: 1, hizliTest: "yks-dizi-1", dersler: [
              { no: "8.1.1", ad: "Dizi Nedir?" },
              { no: "8.1.2", ad: "Dizinin Terimleri" }
            ] },
            { no: "8.2", ad: "Dizi Türleri", testler: 2, hizliTest: "yks-dizi-2", dersler: [
              { no: "8.2.1", ad: "Sabit ve Monoton Diziler" },
              { no: "8.2.2", ad: "Örüntüler ve Fibonacci" },
              { no: "8.2.3", ad: "Aritmetik Dizi" },
              { no: "8.2.4", ad: "Geometrik Dizi" }
            ] },
            { no: "8.3", ad: "Toplamlar", testler: 2, hizliTest: "yks-dizi-3", dersler: [
              { no: "8.3.1", ad: "Kısmi Toplamlar" },
              { no: "8.3.2", ad: "Aritmetik Dizide Toplam" },
              { no: "8.3.3", ad: "Geometrik Dizide Toplam" },
              { no: "8.3.4", ad: "Toplam Sembolü" }
            ] }
          ]
        },
        {
          id: "sayma-olasilik", ad: "Fasikül 9 – Sayma ve Olasılık", klasor: "lise/sayma-olasilik", sorular: "kuzey", gizle: "20261231", kapak: "20261230", hizliDosya: "data/yks-sayma-olasilik.js",
          bolumler: [
            { no: "9.1", ad: "Saymanın Temel İlkesi", testler: 2, hizliTest: "yks-say-1", dersler: [
              { no: "9.1.1", ad: "Çarpma ve Toplama" },
              { no: "9.1.2", ad: "Şehirler Arası Yollar" },
              { no: "9.1.3", ad: "Her Biri İçin Seçenek" },
              { no: "9.1.4", ad: "Sıraya Dizme" },
              { no: "9.1.5", ad: "Rakamlarla Sayı Yazma" },
              { no: "9.1.6", ad: "Sayı Yazmada Zor Sorular" }
            ] },
            { no: "9.2", ad: "Permütasyon ve Sıralama Problemleri", testler: 2, hizliTest: "yks-say-2", dersler: [
              { no: "9.2.1", ad: "Permütasyon Nedir?" },
              { no: "9.2.2", ad: "Yan Yana Olanlar" },
              { no: "9.2.3", ad: "Yan Yana Olmayanlar" },
              { no: "9.2.4", ad: "Belirli Yer ve Sıra" },
              { no: "9.2.5", ad: "Özdeş Nesneler" },
              { no: "9.2.6", ad: "En Kısa Yol ve Boyama" },
              { no: "9.2.7", ad: "Fonksiyon Sayısı" }
            ] },
            { no: "9.3", ad: "Kombinasyon", testler: 2, hizliTest: "yks-say-3", dersler: [
              { no: "9.3.1", ad: "Kombinasyon Nedir?" },
              { no: "9.3.2", ad: "Eleman Var mı, Yok mu?" },
              { no: "9.3.3", ad: "Seçme Problemleri" },
              { no: "9.3.4", ad: "Seç ve Sırala" },
              { no: "9.3.5", ad: "Özdeş Nesneleri Dağıtma" },
              { no: "9.3.6", ad: "Doğru ve Üçgen Sayısı" },
              { no: "9.3.7", ad: "Dörtgen Sayısı" }
            ] },
            { no: "9.4", ad: "Binom Açılımı", testler: 1, hizliTest: "yks-say-4", dersler: [
              { no: "9.4.1", ad: "Pascal Üçgeni" },
              { no: "9.4.2", ad: "Binom Açılımı" }
            ] },
            { no: "9.5", ad: "Olasılık", testler: 3, hizliTest: "yks-say-5", dersler: [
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
      id: "universite", ust: "universite", ad: "Calculus Kitapları", kisa: "Kitaplar", ikon: "📘",
      kitaplar: [
        {
          id: "calculus-1", ad: "Chapter 1 – Functions", klasor: "universite/calculus-1", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "1.1", ad: "Functions and Their Graphs", hizliTest: "calc-1", dersler: [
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
            { no: "1.2", ad: "Combining Functions; Shifting and Scaling Graphs", hizliTest: "calc-1", dersler: [
              { no: "1.2.1", ad: "Sums, Differences, Products, Quotients" },
              { no: "1.2.2", ad: "Composite Functions" },
              { no: "1.2.3", ad: "Domain of a Composite Function" },
              { no: "1.2.4", ad: "Vertical Shifts" },
              { no: "1.2.5", ad: "Horizontal Shifts" },
              { no: "1.2.6", ad: "Vertical and Horizontal Scaling" },
              { no: "1.2.7", ad: "Reflections" },
              { no: "1.2.8", ad: "Combining Transformations" }
            ] },
            { no: "1.3", ad: "Trigonometric Functions", hizliTest: "calc-1", dersler: [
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
            { no: "1.4", ad: "Inverse Functions", hizliTest: "calc-1", dersler: [
              { no: "1.4.1", ad: "One-to-One Functions" },
              { no: "1.4.2", ad: "What Is an Inverse Function?" },
              { no: "1.4.3", ad: "Finding the Inverse" },
              { no: "1.4.4", ad: "Graphs of f and f⁻¹" }
            ] }
          ]
        },
        {
          id: "calculus-2", ad: "Chapter 2 – Limits and Continuity", klasor: "universite/calculus-2", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "2.1", ad: "Fundamentals of Change", hizliTest: "calc-2", dersler: [
              { no: "2.1.1", ad: "Rates of Change", video: "https://youtu.be/f6aSFtAhwoY" },
              { no: "2.1.2", ad: "Secant Lines", video: "https://youtu.be/-3nGJvp7M2o", videoTarih: "2026-12-19T15:00:00+03:00" },
              { no: "2.1.3", ad: "Tangent Lines", video: "https://youtu.be/flagDbltyuM", videoTarih: "2026-12-19T18:00:00+03:00" }
            ] },
            { no: "2.2", ad: "Introduction to Limits", hizliTest: "calc-2", dersler: [
              { no: "2.2.1", ad: "What Is a Limit?", video: "https://youtu.be/ZcJ4FhNgXj4", videoTarih: "2026-12-20T10:00:00+03:00" },
              { no: "2.2.2", ad: "Finding Limits from Graphs", video: "https://youtu.be/y6UlsFcoJsg", videoTarih: "2026-12-20T15:00:00+03:00" },
              { no: "2.2.3", ad: "One-Sided Limits", video: "https://youtu.be/vBO-M_A5czY", videoTarih: "2026-12-20T20:00:00+03:00" }
            ] },
            { no: "2.3", ad: "Evaluating Limits", hizliTest: "calc-2", dersler: [
              { no: "2.3.1", ad: "Limit Laws", video: "https://youtu.be/m1qUiZ4t1CE", videoTarih: "2026-12-21T10:00:00+03:00" },
              { no: "2.3.2", ad: "Direct Substitution", video: "https://youtu.be/ky0JQFYrHT8", videoTarih: "2026-12-21T15:00:00+03:00" },
              { no: "2.3.3", ad: "Understanding 0⁺ and 0⁻", video: "https://youtu.be/nkj6RH8BKwM", videoTarih: "2026-12-21T20:00:00+03:00" },
              { no: "2.3.4", ad: "(Nonzero Number)/0 Limits", video: "https://youtu.be/re_dJ5n2NYo", videoTarih: "2026-12-22T10:00:00+03:00" },
              { no: "2.3.5", ad: "Evaluating 0/0 Limits", video: "https://youtu.be/l24uPzRS4Mc", videoTarih: "2026-12-22T15:00:00+03:00" },
              { no: "2.3.6", ad: "Evaluating ∞ − ∞ Limits", video: "https://youtu.be/v8ImNPTkjuI", videoTarih: "2026-12-22T20:00:00+03:00" },
              { no: "2.3.7", ad: "Evaluating Limits of Absolute Value Functions", video: "https://youtu.be/UmVtYpBIvJY", videoTarih: "2026-12-23T10:00:00+03:00" },
              { no: "2.3.8", ad: "Limits of Piecewise Functions", video: "https://youtu.be/Ed6afeIADms", videoTarih: "2026-12-23T15:00:00+03:00" },
              { no: "2.3.9", ad: "The Squeeze Theorem", video: "https://youtu.be/Fm5AiY875B8", videoTarih: "2026-12-23T20:00:00+03:00" },
              { no: "2.3.10", ad: "The Precise Definition of a Limit" }
            ] },
            { no: "2.4", ad: "Continuity", hizliTest: "calc-2", dersler: [
              { no: "2.4.1", ad: "Continuity at a Point", video: "https://youtu.be/d6IfYaBEO4w", videoTarih: "2026-12-24T10:00:00+03:00" },
              { no: "2.4.2", ad: "Continuity on an Interval" },
              { no: "2.4.3", ad: "Types of Discontinuities" },
              { no: "2.4.4", ad: "Intermediate Value Theorem" }
            ] },
            { no: "2.5", ad: "Limits at Infinity and Asymptotes", hizliTest: "calc-2", dersler: [
              { no: "2.5.1", ad: "Limits at Infinity" },
              { no: "2.5.2", ad: "Vertical Asymptotes" },
              { no: "2.5.3", ad: "Horizontal Asymptotes" },
              { no: "2.5.4", ad: "Oblique Asymptotes" }
            ] }
          ]
        },
        {
          id: "calculus-3", ad: "Chapter 3 – Derivatives", klasor: "universite/calculus-3", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "3.1", ad: "Tangent Lines and the Derivative at a Point", hizliTest: "calc-3", dersler: [
              { no: "3.1.1", ad: "The Derivative at a Point" },
              { no: "3.1.2", ad: "Tangent and Normal Lines" },
              { no: "3.1.3", ad: "Computing Derivatives from the Definition" }
            ] },
            { no: "3.2", ad: "Differentiability", hizliTest: "calc-3", dersler: [
              { no: "3.2.1", ad: "One-Sided Derivatives" },
              { no: "3.2.2", ad: "When Does f′(a) Fail to Exist?" },
              { no: "3.2.3", ad: "Differentiability and Continuity" }
            ] },
            { no: "3.3", ad: "Differentiation Rules", hizliTest: "calc-3", dersler: [
              { no: "3.3.1", ad: "Power Rule" },
              { no: "3.3.2", ad: "Derivatives of Polynomial Functions" },
              { no: "3.3.3", ad: "Product and Quotient Rules" },
              { no: "3.3.4", ad: "Second and Higher Order Derivatives" },
              { no: "3.3.5", ad: "Straight-Line Motion" },
              { no: "3.3.6", ad: "Motion from Graphs and Tables" },
              { no: "3.3.7", ad: "Rates of Change in Applications" }
            ] },
            { no: "3.4", ad: "Derivatives of Trigonometric Functions", hizliTest: "calc-3", dersler: [
              { no: "3.4.1", ad: "Derivatives of Trigonometric Functions" },
              { no: "3.4.2", ad: "Higher-Order Derivatives of Trigonometric Functions" }
            ] },
            { no: "3.5", ad: "Chain Rule", hizliTest: "calc-3", dersler: [
              { no: "3.5.1", ad: "The Chain Rule: Change of Variable" },
              { no: "3.5.2", ad: "Chain Rule with Trigonometric Functions" },
              { no: "3.5.3", ad: "Chain Rule with Product and Quotient Rules" },
              { no: "3.5.4", ad: "Repeated Application of the Chain Rule" }
            ] },
            { no: "3.6", ad: "Implicit Differentiation", hizliTest: "calc-3", dersler: [
              { no: "3.6.1", ad: "What is Implicit Differentiation?" },
              { no: "3.6.2", ad: "Implicit Differentiation with Product and Chain Rules" },
              { no: "3.6.3", ad: "Second Derivatives by Implicit Differentiation" },
              { no: "3.6.4", ad: "Tangent and Normal Lines" }
            ] },
            { no: "3.7", ad: "Derivatives of Inverse Functions", hizliTest: "calc-3", dersler: [
              { no: "3.7.1", ad: "The Derivative of an Inverse Function" },
              { no: "3.7.2", ad: "Finding Derivatives of Inverse Functions" },
              { no: "3.7.3", ad: "Derivatives of Inverse Trigonometric Functions" }
            ] },
            { no: "3.8", ad: "Derivatives of Logarithmic Functions", hizliTest: "calc-3", dersler: [
              { no: "3.8.1", ad: "Derivative of the Natural Logarithm" },
              { no: "3.8.2", ad: "Derivatives of Logarithms with Other Bases" }
            ] },
            { no: "3.9", ad: "Derivatives of Exponential Functions", hizliTest: "calc-3", dersler: [
              { no: "3.9.1", ad: "The Derivative of eˣ" },
              { no: "3.9.2", ad: "The Derivative of aˣ" },
              { no: "3.9.3", ad: "Logarithmic Differentiation" },
              { no: "3.9.4", ad: "Exponential Growth and Decay" }
            ] },
            { no: "3.10", ad: "Related Rates", hizliTest: "calc-3", dersler: [
              { no: "3.10.1", ad: "Introduction to Related Rates" },
              { no: "3.10.2", ad: "Related Rates in Geometry" },
              { no: "3.10.3", ad: "Related Rates with Moving Objects" },
              { no: "3.10.4", ad: "Related Rates with Angles" }
            ] },
            { no: "3.11", ad: "Linearization and Differentials", hizliTest: "calc-3", dersler: [
              { no: "3.11.1", ad: "Linearization" },
              { no: "3.11.2", ad: "Differentials" }
            ] }
          ]
        },
        {
          id: "calculus-4", ad: "Chapter 4 – Applications of Derivatives", klasor: "universite/calculus-4", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "4.1", ad: "Extreme Values of Functions", hizliTest: "calc-4", dersler: [
              { no: "4.1.1", ad: "Absolute Extreme Values" },
              { no: "4.1.2", ad: "Local Extreme Values and Critical Points" },
              { no: "4.1.3", ad: "Finding Absolute Extrema on a Closed Interval" }
            ] },
            { no: "4.2", ad: "The Mean Value Theorem", hizliTest: "calc-4", dersler: [
              { no: "4.2.1", ad: "Rolle's Theorem" },
              { no: "4.2.2", ad: "The Mean Value Theorem" },
              { no: "4.2.3", ad: "Mathematical Consequences of the MVT" }
            ] },
            { no: "4.3", ad: "Monotonic Functions and the First Derivative Test", hizliTest: "calc-4", dersler: [
              { no: "4.3.1", ad: "Monotonic Functions" },
              { no: "4.3.2", ad: "Increasing and Decreasing Functions" },
              { no: "4.3.3", ad: "First Derivative Test" }
            ] },
            { no: "4.4", ad: "Concavity and Curve Sketching", hizliTest: "calc-4", dersler: [
              { no: "4.4.1", ad: "Concavity" },
              { no: "4.4.2", ad: "Points of Inflection" },
              { no: "4.4.3", ad: "Second Derivative Test" },
              { no: "4.4.4", ad: "Curve Sketching: Polynomials" },
              { no: "4.4.5", ad: "Curve Sketching: Rational Functions" },
              { no: "4.4.6", ad: "Curve Sketching: Other Functions" }
            ] },
            { no: "4.5", ad: "Indeterminate Forms and L'Hôpital's Rule", hizliTest: "calc-4", dersler: [
              { no: "4.5.1", ad: "L'Hôpital's Rule: The Form 0/0" },
              { no: "4.5.2", ad: "The Form ∞/∞" },
              { no: "4.5.3", ad: "The Forms 0 · ∞ and ∞ − ∞" },
              { no: "4.5.4", ad: "Indeterminate Powers" }
            ] },
            { no: "4.6", ad: "Applied Optimization", hizliTest: "calc-4", dersler: [
              { no: "4.6.1", ad: "Optimization Strategy" },
              { no: "4.6.2", ad: "Fences and Rectangles" },
              { no: "4.6.3", ad: "Inscribed Shapes" },
              { no: "4.6.4", ad: "Boxes and Cans" },
              { no: "4.6.5", ad: "Distance and Slope" },
              { no: "4.6.6", ad: "Physical Applications" },
              { no: "4.6.7", ad: "Business Applications" }
            ] },
            { no: "4.7", ad: "Newton's Method", hizliTest: "calc-4", dersler: [
              { no: "4.7.1", ad: "Newton's Method" },
              { no: "4.7.2", ad: "When Newton's Method Fails" }
            ] },
            { no: "4.8", ad: "Antiderivatives", hizliTest: "calc-4", dersler: [
              { no: "4.8.1", ad: "What Is an Antiderivative?" },
              { no: "4.8.2", ad: "Antiderivative Rules" },
              { no: "4.8.3", ad: "Indefinite Integrals" },
              { no: "4.8.4", ad: "Initial Value Problems" }
            ] }
          ]
        },
        {
          id: "calculus-5", ad: "Chapter 5 – Integrals", klasor: "universite/calculus-5", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "5.1", ad: "Area and Estimating with Finite Sums", hizliTest: "calc-5", dersler: [
              { no: "5.1.1", ad: "Area Under a Curve" },
              { no: "5.1.2", ad: "Distance and Average Value" }
            ] },
            { no: "5.2", ad: "Sigma Notation and Limits of Finite Sums", hizliTest: "calc-5", dersler: [
              { no: "5.2.1", ad: "Sigma Notation" },
              { no: "5.2.2", ad: "Limits of Finite Sums" },
              { no: "5.2.3", ad: "Riemann Sums" }
            ] },
            { no: "5.3", ad: "The Definite Integral", hizliTest: "calc-5", dersler: [
              { no: "5.3.1", ad: "The Definite Integral" },
              { no: "5.3.2", ad: "Properties of Definite Integrals" },
              { no: "5.3.3", ad: "Average Value of a Function" }
            ] },
            { no: "5.4", ad: "The Fundamental Theorem of Calculus", hizliTest: "calc-5", dersler: [
              { no: "5.4.1", ad: "Fundamental Theorem, Part 1" },
              { no: "5.4.2", ad: "Fundamental Theorem, Part 2" },
              { no: "5.4.3", ad: "Net Change" },
              { no: "5.4.4", ad: "Total Area" }
            ] },
            { no: "5.5", ad: "Indefinite Integrals and the Substitution Method", hizliTest: "calc-5", dersler: [
              { no: "5.5.1", ad: "The Substitution Method" },
              { no: "5.5.2", ad: "Substitution with Trigonometric Functions" },
              { no: "5.5.3", ad: "Exponential and Logarithmic Integrals" }
            ] },
            { no: "5.6", ad: "Definite Integral Substitutions and the Area Between Curves", hizliTest: "calc-5", dersler: [
              { no: "5.6.1", ad: "Substitution in Definite Integrals" },
              { no: "5.6.2", ad: "Area Between Curves" },
              { no: "5.6.3", ad: "Integrating with Respect to y" }
            ] }
          ]
        },
        {
          id: "calculus-6", ad: "Chapter 6 – Applications of Definite Integrals", klasor: "universite/calculus-6", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "6.1", ad: "Volumes Using Cross-Sections", hizliTest: "calc-6", dersler: [
              { no: "6.1.1", ad: "Volumes by Slicing" },
              { no: "6.1.2", ad: "The Disk Method" },
              { no: "6.1.3", ad: "The Washer Method" },
              { no: "6.1.4", ad: "Revolving About Other Lines" }
            ] },
            { no: "6.2", ad: "Volumes Using Cylindrical Shells", hizliTest: "calc-6", dersler: [
              { no: "6.2.1", ad: "The Shell Method" },
              { no: "6.2.2", ad: "Washers or Shells?" }
            ] },
            { no: "6.3", ad: "Arc Length", hizliTest: "calc-6", dersler: [
              { no: "6.3.1", ad: "Arc Length" },
              { no: "6.3.2", ad: "The Arc Length Function" }
            ] },
            { no: "6.4", ad: "Areas of Surfaces of Revolution", hizliTest: "calc-6", dersler: [
              { no: "6.4.1", ad: "Surface Area" }
            ] },
            { no: "6.5", ad: "Work and Fluid Forces", hizliTest: "calc-6", dersler: [
              { no: "6.5.1", ad: "Work Done by a Variable Force" },
              { no: "6.5.2", ad: "Lifting and Pumping" },
              { no: "6.5.3", ad: "Fluid Force" }
            ] },
            { no: "6.6", ad: "Moments and Centers of Mass", hizliTest: "calc-6", dersler: [
              { no: "6.6.1", ad: "Center of Mass on a Line" },
              { no: "6.6.2", ad: "Center of Mass of a Plate" },
              { no: "6.6.3", ad: "Centroids and Pappus’s Theorems" }
            ] }
          ]
        },
        {
          id: "calculus-7", ad: "Chapter 7 – Transcendental Functions", klasor: "universite/calculus-7", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "7.1", ad: "The Logarithm Defined as an Integral", hizliTest: "calc-7", dersler: [
              { no: "7.1.1", ad: "ln x as an Area" },
              { no: "7.1.2", ad: "From ln x to eˣ" },
              { no: "7.1.3", ad: "The Integrals of sec x and csc x" }
            ] },
            { no: "7.2", ad: "Exponential Change and Separable Equations", hizliTest: "calc-7", dersler: [
              { no: "7.2.1", ad: "Separable Differential Equations" },
              { no: "7.2.2", ad: "Growth and Decay" },
              { no: "7.2.3", ad: "Newton’s Law of Cooling" }
            ] },
            { no: "7.3", ad: "Inverse Trigonometric Functions", hizliTest: "calc-7", dersler: [
              { no: "7.3.1", ad: "The Inverse Trigonometric Functions" },
              { no: "7.3.2", ad: "Evaluating with Triangles" },
              { no: "7.3.3", ad: "Integrals with Inverse Trigonometric Functions" },
              { no: "7.3.4", ad: "Long Division and Completing the Square" }
            ] },
            { no: "7.4", ad: "Hyperbolic Functions", hizliTest: "calc-7", dersler: [
              { no: "7.4.1", ad: "What Are sinh x and cosh x?" },
              { no: "7.4.2", ad: "Derivatives and Integrals of Hyperbolic Functions" },
              { no: "7.4.3", ad: "Inverse Hyperbolic Functions" }
            ] },
            { no: "7.5", ad: "Relative Rates of Growth", hizliTest: "calc-7", dersler: [
              { no: "7.5.1", ad: "Comparing Growth Rates" },
              { no: "7.5.2", ad: "Little-oh and Big-oh" }
            ] }
          ]
        },
        {
          id: "calculus-8", ad: "Chapter 8 – Techniques of Integration", klasor: "universite/calculus-8", hizliDosya: "data/calculus-hizli.js", gizle: "20261231",
          bolumler: [
            { no: "8.1", ad: "Integration by Parts", hizliTest: "calc-8", dersler: [
              { no: "8.1.1", ad: "Integration by Parts: The Formula" },
              { no: "8.1.2", ad: "Repeated Parts and the Tabular Method" },
              { no: "8.1.3", ad: "Reduction Formulas" }
            ] },
            { no: "8.2", ad: "Trigonometric Integrals", hizliTest: "calc-8", dersler: [
              { no: "8.2.1", ad: "Powers of sin x and cos x" },
              { no: "8.2.2", ad: "Powers of tan x and sec x" },
              { no: "8.2.3", ad: "Products of Sines and Cosines" }
            ] },
            { no: "8.3", ad: "Trigonometric Substitution", hizliTest: "calc-8", dersler: [
              { no: "8.3.1", ad: "The Form √(a² − x²)" },
              { no: "8.3.2", ad: "The Form √(a² + x²)" },
              { no: "8.3.3", ad: "The Form √(x² − a²)" }
            ] },
            { no: "8.4", ad: "Partial Fractions", hizliTest: "calc-8", dersler: [
              { no: "8.4.1", ad: "Partial Fractions: Distinct Linear Factors" },
              { no: "8.4.2", ad: "Partial Fractions: Repeated Linear Factors" },
              { no: "8.4.3", ad: "Partial Fractions: Irreducible Quadratic Factors" }
            ] },
            { no: "8.5", ad: "Choosing a Method", hizliTest: "calc-8", dersler: [
              { no: "8.5.1", ad: "Which Method?" },
              { no: "8.5.2", ad: "Integral Tables" }
            ] },
            { no: "8.6", ad: "Numerical Integration", hizliTest: "calc-8", dersler: [
              { no: "8.6.1", ad: "The Trapezoidal Rule" },
              { no: "8.6.2", ad: "Simpson’s Rule" },
              { no: "8.6.3", ad: "Error Estimates" }
            ] },
            { no: "8.7", ad: "Improper Integrals", hizliTest: "calc-8", dersler: [
              { no: "8.7.1", ad: "Improper Integrals: Infinite Limits" },
              { no: "8.7.2", ad: "Improper Integrals: Infinite Discontinuities" },
              { no: "8.7.3", ad: "Improper Integrals: Comparison Tests" }
            ] },
            { no: "8.8", ad: "Probability", hizliTest: "calc-8", dersler: [
              { no: "8.8.1", ad: "Probability Density Functions" },
              { no: "8.8.2", ad: "Mean, Variance, and the Normal Distribution" }
            ] }
          ]
        },
        {
          id: "calculus-9", ad: "Chapter 9 – First-Order Differential Equations", klasor: "universite/calculus-9", gizle: "20261231",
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
          id: "calculus-10", ad: "Chapter 10 – Infinite Sequences and Series", klasor: "universite/calculus-10", gizle: "20261231",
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
          id: "calculus-11", ad: "Chapter 11 – Parametric Equations and Polar Coordinates", klasor: "universite/calculus-11", gizle: "20261231",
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
          id: "calculus-12", ad: "Chapter 12 – Vectors and the Geometry of Space", klasor: "universite/calculus-12", gizle: "20261231",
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
          id: "calculus-13", ad: "Chapter 13 – Vector-Valued Functions and Motion in Space", klasor: "universite/calculus-13", gizle: "20261231",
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
          id: "calculus-14", ad: "Chapter 14 – Partial Derivatives", klasor: "universite/calculus-14", gizle: "20261231",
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
          id: "calculus-15", ad: "Chapter 15 – Multiple Integrals", klasor: "universite/calculus-15", gizle: "20261231",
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
          id: "calculus-16", ad: "Chapter 16 – Integrals and Vector Fields", klasor: "universite/calculus-16", gizle: "20261231",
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
          id: "calculus-17", ad: "Chapter 17 – Second-Order Differential Equations", klasor: "universite/calculus-17", gizle: "20261231",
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
    },
    {
      // 27.12.2026 kullanıcı: TARA da SAT gibi bölündü. Tek rafta iki kitap: grup "ps" / "ct" (başlıkları data/sinavlar.js'ten).
      // calisma: "yok" = o section'da soru yok, düğmesi çıkmaz. Kaynak gizli depoda kitaplar/ozel-dersler/tara/site-bol.py.
      id: "tara", ust: "uluslararasi", sinav: "tara", ad: "TARA", ikon: "🧠", duz: true,
      kitaplar: [
        {
          id: "tara-ps-1", grup: "ps", ad: "Chapter 1 – Sayılar ve Hızlı Hesap", klasor: "tara/ps-ch1",
          bolumler: [
            { no: "1.1", ad: "Dört İşlem ve Kafadan Hesap", dersler: [{ no: "1.1", ad: "Dört İşlem ve Kafadan Hesap" }] },
            { no: "1.2", ad: "Basamak Değeri", dersler: [{ no: "1.2", ad: "Basamak Değeri" }] },
            { no: "1.3", ad: "Basit Kesirler", dersler: [{ no: "1.3", ad: "Basit Kesirler" }] },
            { no: "1.4", ad: "Tahmin ve Şık Eleme", dersler: [{ no: "1.4", ad: "Tahmin ve Şık Eleme" }] }
          ]
        },
        {
          id: "tara-ps-2", grup: "ps", ad: "Chapter 2 – Yüzde", klasor: "tara/ps-ch2",
          bolumler: [
            { no: "2.1", ad: "Yüzde Kavramı", dersler: [{ no: "2.1", ad: "Yüzde Kavramı" }] },
            { no: "2.2", ad: "İndirim ve Artış", dersler: [{ no: "2.2", ad: "İndirim ve Artış" }] },
            { no: "2.3", ad: "Ardışık Yüzde Değişimi", dersler: [{ no: "2.3", ad: "Ardışık Yüzde Değişimi" }] }
          ]
        },
        {
          id: "tara-ps-3", grup: "ps", ad: "Chapter 3 – Ortalama", klasor: "tara/ps-ch3",
          bolumler: [
            { no: "3.1", ad: "Ortalama Hesabı", dersler: [{ no: "3.1", ad: "Ortalama Hesabı" }] },
            { no: "3.2", ad: "Eksik Değer", dersler: [{ no: "3.2", ad: "Eksik Değer" }] },
            { no: "3.3", ad: "Grupları Birleştirme", dersler: [{ no: "3.3", ad: "Grupları Birleştirme" }] }
          ]
        },
        {
          id: "tara-ps-4", grup: "ps", ad: "Chapter 4 – Zaman, Takvim ve Para", klasor: "tara/ps-ch4",
          bolumler: [
            { no: "4.1", ad: "Saat ve Süre", dersler: [{ no: "4.1", ad: "Saat ve Süre" }] },
            { no: "4.2", ad: "Takvim", dersler: [{ no: "4.2", ad: "Takvim" }] },
            { no: "4.3", ad: "Para ve Fiyat Karşılaştırma", dersler: [{ no: "4.3", ad: "Para ve Fiyat Karşılaştırma" }] }
          ]
        },
        {
          id: "tara-ps-5", grup: "ps", ad: "Chapter 5 – Ölçüler, Alan ve Hacim", klasor: "tara/ps-ch5",
          bolumler: [
            { no: "5.1", ad: "Birim Çevirme", dersler: [{ no: "5.1", ad: "Birim Çevirme" }] },
            { no: "5.2", ad: "Çevre ve Alan", dersler: [{ no: "5.2", ad: "Çevre ve Alan" }] },
            { no: "5.3", ad: "Hacim", dersler: [{ no: "5.3", ad: "Hacim" }] }
          ]
        },
        {
          id: "tara-ps-6", grup: "ps", ad: "Chapter 6 – Tablo ve Grafik Okuma", klasor: "tara/ps-ch6",
          bolumler: [
            { no: "6.1", ad: "Tablo Okuma", dersler: [{ no: "6.1", ad: "Tablo Okuma" }] },
            { no: "6.2", ad: "Grafik Okuma", dersler: [{ no: "6.2", ad: "Grafik Okuma" }] },
            { no: "6.3", ad: "Birden Çok Kaynak", dersler: [{ no: "6.3", ad: "Birden Çok Kaynak" }] }
          ]
        },
        {
          id: "tara-ps-7", grup: "ps", ad: "Chapter 7 – Gereken Bilgiyi Seçme", klasor: "tara/ps-ch7",
          bolumler: [
            { no: "7.1", ad: "Gereksiz Bilgi", dersler: [{ no: "7.1", ad: "Gereksiz Bilgi" }] },
            { no: "7.2", ad: "Dikkat Dağıtıcı Bilgi", dersler: [{ no: "7.2", ad: "Dikkat Dağıtıcı Bilgi" }] },
            { no: "7.3", ad: "Adım Adım Ayıklama", dersler: [{ no: "7.3", ad: "Adım Adım Ayıklama" }] }
          ]
        },
        {
          id: "tara-ps-8", grup: "ps", ad: "Chapter 8 – Yöntem Bulma", klasor: "tara/ps-ch8",
          bolumler: [
            { no: "8.1", ad: "Sistemli Liste", dersler: [{ no: "8.1", ad: "Sistemli Liste" }] },
            { no: "8.2", ad: "Tablo Kurma", dersler: [{ no: "8.2", ad: "Tablo Kurma" }] },
            { no: "8.3", ad: "Geriye Doğru Çalışma", dersler: [{ no: "8.3", ad: "Geriye Doğru Çalışma" }] },
            { no: "8.4", ad: "Şıkları Deneme", dersler: [{ no: "8.4", ad: "Şıkları Deneme" }] }
          ]
        },
        {
          id: "tara-ps-9", grup: "ps", ad: "Chapter 9 – Benzerlik Bulma", klasor: "tara/ps-ch9",
          bolumler: [
            { no: "9.1", ad: "Aynı Bilgi, Farklı Gösterim", dersler: [{ no: "9.1", ad: "Aynı Bilgi, Farklı Gösterim" }] },
            { no: "9.2", ad: "Tablo–Grafik Eşleştirme", dersler: [{ no: "9.2", ad: "Tablo–Grafik Eşleştirme" }] },
            { no: "9.3", ad: "Aynı Yapıdaki Problem", dersler: [{ no: "9.3", ad: "Aynı Yapıdaki Problem" }] }
          ]
        },
        {
          id: "tara-ps-10", grup: "ps", ad: "Chapter 10 – En Az ve En Çok", klasor: "tara/ps-ch10",
          bolumler: [
            { no: "10.1", ad: "En Kötü Durum", dersler: [{ no: "10.1", ad: "En Kötü Durum" }] },
            { no: "10.2", ad: "Koşullu En İyi Seçim", dersler: [{ no: "10.2", ad: "Koşullu En İyi Seçim" }] }
          ]
        },
        {
          id: "tara-ps-11", grup: "ps", ad: "Chapter 11 – Mantık ve Yerleştirme", klasor: "tara/ps-ch11",
          bolumler: [
            { no: "11.1", ad: "Sıralama", dersler: [{ no: "11.1", ad: "Sıralama" }] },
            { no: "11.2", ad: "Yerleştirme ve Koşul Tabloları", dersler: [{ no: "11.2", ad: "Yerleştirme ve Koşul Tabloları" }] }
          ]
        },
        {
          id: "tara-ps-12", grup: "ps", ad: "Chapter 12 – Uzamsal Düşünme", klasor: "tara/ps-ch12",
          bolumler: [
            { no: "12.1", ad: "Küp Açınımı", dersler: [{ no: "12.1", ad: "Küp Açınımı" }] },
            { no: "12.2", ad: "Döndürme ve Yansıma", dersler: [{ no: "12.2", ad: "Döndürme ve Yansıma" }] },
            { no: "12.3", ad: "Farklı Yönlerden Görünüş", dersler: [{ no: "12.3", ad: "Farklı Yönlerden Görünüş" }] },
            { no: "12.4", ad: "Katlama ve Kesme", dersler: [{ no: "12.4", ad: "Katlama ve Kesme" }] }
          ]
        },
        {
          id: "tara-ps-13", grup: "ps", ad: "Chapter 13 – Saatler, Tarifeler ve Programlar", klasor: "tara/ps-ch13",
          bolumler: [
            { no: "13.1", ad: "Tarife Okuma", dersler: [{ no: "13.1", ad: "Tarife Okuma" }] },
            { no: "13.2", ad: "Program Planlama", dersler: [{ no: "13.2", ad: "Program Planlama" }] }
          ]
        },
        {
          id: "tara-ps-14", grup: "ps", ad: "Chapter 14 – Süre Yönetimi", klasor: "tara/ps-ch14",
          bolumler: [
            { no: "14.1", ad: "Soru Başına Süre", dersler: [{ no: "14.1", ad: "Soru Başına Süre" }] },
            { no: "14.2", ad: "Atlama ve Geri Dönme", dersler: [{ no: "14.2", ad: "Atlama ve Geri Dönme" }] }
          ]
        },
        {
          id: "tara-ps-15", grup: "ps", ad: "Chapter 15 – Deneme Sınavları", klasor: "tara/ps-ch15",
          bolumler: [
            { no: "15.1", ad: "Resmi Örnek Testler", dersler: [{ no: "15.1", ad: "Resmi Örnek Testler", calisma: "yok" }] },
            { no: "15.2", ad: "Karma Denemeler", dersler: [{ no: "15.2", ad: "Karma Denemeler" }] }
          ]
        },
        {
          id: "tara-ct-0", grup: "ct", ad: "Chapter 0 – Argümanın Yapısı", klasor: "tara/ct-ch0",
          bolumler: [
            { no: "0.1", ad: "Gerekçe ve Sonuç", dersler: [{ no: "0.1", ad: "Gerekçe ve Sonuç" }] },
            { no: "0.2", ad: "İşaret Sözcükleri", dersler: [{ no: "0.2", ad: "İşaret Sözcükleri" }] },
            { no: "0.3", ad: "Varsayım", dersler: [{ no: "0.3", ad: "Varsayım" }] },
            { no: "0.4", ad: "Argüman Olan ve Olmayan Metin", dersler: [{ no: "0.4", ad: "Argüman Olan ve Olmayan Metin" }] },
            { no: "0.5", ad: "Argümanın Diğer Parçaları", dersler: [{ no: "0.5", ad: "Argümanın Diğer Parçaları" }] }
          ]
        },
        {
          id: "tara-ct-1", grup: "ct", ad: "Chapter 1 – Ana Sonucu Bulma", klasor: "tara/ct-ch1",
          bolumler: [
            { no: "1.1", ad: "Ana Sonuç ve Ara Sonuç", dersler: [{ no: "1.1", ad: "Ana Sonuç ve Ara Sonuç" }] },
            { no: "1.2", ad: "“Therefore” Testi", dersler: [{ no: "1.2", ad: "“Therefore” Testi" }] },
            { no: "1.3", ad: "Şık Tuzakları", dersler: [{ no: "1.3", ad: "Şık Tuzakları" }] }
          ]
        },
        {
          id: "tara-ct-2", grup: "ct", ad: "Chapter 2 – Sonuç Çıkarma", klasor: "tara/ct-ch2",
          bolumler: [
            { no: "2.1", ad: "Kesin Çıkan ve Olası", dersler: [{ no: "2.1", ad: "Kesin Çıkan ve Olası" }] },
            { no: "2.2", ad: "Niceleyiciler", dersler: [{ no: "2.2", ad: "Niceleyiciler" }] },
            { no: "2.3", ad: "Koşul İfadeleri", dersler: [{ no: "2.3", ad: "Koşul İfadeleri" }] },
            { no: "2.4", ad: "Şık Tuzakları", dersler: [{ no: "2.4", ad: "Şık Tuzakları" }] }
          ]
        },
        {
          id: "tara-ct-3", grup: "ct", ad: "Chapter 3 – Varsayımı Bulma", klasor: "tara/ct-ch3",
          bolumler: [
            { no: "3.1", ad: "Varsayım Nedir, Ne Değildir?", dersler: [{ no: "3.1", ad: "Varsayım Nedir, Ne Değildir?" }] },
            { no: "3.2", ad: "Boşluğu Bulma", dersler: [{ no: "3.2", ad: "Boşluğu Bulma" }] },
            { no: "3.3", ad: "Olumsuzlama Testi", dersler: [{ no: "3.3", ad: "Olumsuzlama Testi" }] },
            { no: "3.4", ad: "Şık Tuzakları", dersler: [{ no: "3.4", ad: "Şık Tuzakları" }] }
          ]
        },
        {
          id: "tara-ct-4", grup: "ct", ad: "Chapter 4 – Ek Bilginin Etkisi", klasor: "tara/ct-ch4",
          bolumler: [
            { no: "4.1", ad: "Güçlendirme", dersler: [{ no: "4.1", ad: "Güçlendirme" }] },
            { no: "4.2", ad: "Zayıflatma", dersler: [{ no: "4.2", ad: "Zayıflatma" }] },
            { no: "4.3", ad: "Başka Açıklama", dersler: [{ no: "4.3", ad: "Başka Açıklama" }] },
            { no: "4.4", ad: "Şık Tuzakları", dersler: [{ no: "4.4", ad: "Şık Tuzakları" }] }
          ]
        },
        {
          id: "tara-ct-5", grup: "ct", ad: "Chapter 5 – Akıl Yürütme Hatası", klasor: "tara/ct-ch5",
          bolumler: [
            { no: "5.1", ad: "Neden–Sonuç Hataları", dersler: [{ no: "5.1", ad: "Neden–Sonuç Hataları" }] },
            { no: "5.2", ad: "Gerek ve Yeter Karışıklığı", dersler: [{ no: "5.2", ad: "Gerek ve Yeter Karışıklığı" }] },
            { no: "5.3", ad: "Genelleme Hataları", dersler: [{ no: "5.3", ad: "Genelleme Hataları" }] },
            { no: "5.4", ad: "Yanlış Seçenek ve Döngü", dersler: [{ no: "5.4", ad: "Yanlış Seçenek ve Döngü" }] },
            { no: "5.5", ad: "Kişiye ve Otoriteye Dayanma", dersler: [{ no: "5.5", ad: "Kişiye ve Otoriteye Dayanma" }] },
            { no: "5.6", ad: "Sayısal Hatalar", dersler: [{ no: "5.6", ad: "Sayısal Hatalar" }] }
          ]
        },
        {
          id: "tara-ct-6", grup: "ct", ad: "Chapter 6 – Argüman Eşleştirme", klasor: "tara/ct-ch6",
          bolumler: [
            { no: "6.1", ad: "Argümanın İskeleti", dersler: [{ no: "6.1", ad: "Argümanın İskeleti" }] },
            { no: "6.2", ad: "Geçerli Kalıplar", dersler: [{ no: "6.2", ad: "Geçerli Kalıplar" }] },
            { no: "6.3", ad: "Geçersiz Kalıplar", dersler: [{ no: "6.3", ad: "Geçersiz Kalıplar" }] },
            { no: "6.4", ad: "Şık Tuzakları", dersler: [{ no: "6.4", ad: "Şık Tuzakları" }] }
          ]
        },
        {
          id: "tara-ct-7", grup: "ct", ad: "Chapter 7 – İlke Uygulama", klasor: "tara/ct-ch7",
          bolumler: [
            { no: "7.1", ad: "İlkeyi Bulma", dersler: [{ no: "7.1", ad: "İlkeyi Bulma" }] },
            { no: "7.2", ad: "İlkeyi Yeni Duruma Taşıma", dersler: [{ no: "7.2", ad: "İlkeyi Yeni Duruma Taşıma" }] },
            { no: "7.3", ad: "Şık Tuzakları", dersler: [{ no: "7.3", ad: "Şık Tuzakları" }] }
          ]
        },
        {
          id: "tara-ct-8", grup: "ct", ad: "Chapter 8 – Sınav Stratejisi ve Denemeler", klasor: "tara/ct-ch8",
          bolumler: [
            { no: "8.1", ad: "Okuma Stratejisi", dersler: [{ no: "8.1", ad: "Okuma Stratejisi" }] },
            { no: "8.2", ad: "Süre Yönetimi", dersler: [{ no: "8.2", ad: "Süre Yönetimi", calisma: "yok" }] },
            { no: "8.3", ad: "Karma Denemeler", dersler: [{ no: "8.3", ad: "Karma Denemeler" }] }
          ]
        }
      ]
    },
    {
      // 27.12.2026 kullanıcı: SAT Math da ESAT gibi chapter chapter, section section. Kaynak gizli depoda kitaplar/ozel-dersler/sat/site-bol.py.
      id: "sat", ust: "uluslararasi", sinav: "sat", ad: "SAT", ikon: "🇺🇸", duz: true,
      kitaplar: [
        {
          id: "sat-1", ad: "Chapter 1 – Integers and Divisibility", klasor: "sat/ch1",
          bolumler: [
            { no: "1.1", ad: "Types of numbers", dersler: [{ no: "1.1", ad: "Types of numbers" }] },
            { no: "1.2", ad: "Factors, multiples and divisibility", dersler: [{ no: "1.2", ad: "Factors, multiples and divisibility" }] },
            { no: "1.3", ad: "Prime numbers", dersler: [{ no: "1.3", ad: "Prime numbers" }] },
            { no: "1.4", ad: "Prime number problems", dersler: [{ no: "1.4", ad: "Prime number problems" }] }
          ]
        },
        {
          id: "sat-2", ad: "Chapter 2 – Fractions", klasor: "sat/ch2",
          bolumler: [
            { no: "2.1", ad: "What a fraction means", dersler: [{ no: "2.1", ad: "What a fraction means" }] },
            { no: "2.2", ad: "Adding and subtracting", dersler: [{ no: "2.2", ad: "Adding and subtracting" }] },
            { no: "2.3", ad: "Multiplying and dividing", dersler: [{ no: "2.3", ad: "Multiplying and dividing" }] },
            { no: "2.4", ad: "Simplifying and comparing", dersler: [{ no: "2.4", ad: "Simplifying and comparing" }] }
          ]
        },
        {
          id: "sat-3", ad: "Chapter 3 – Decimals and Percents", klasor: "sat/ch3",
          bolumler: [
            { no: "3.1", ad: "Decimals", dersler: [{ no: "3.1", ad: "Decimals" }] },
            { no: "3.2", ad: "Operations with decimals", dersler: [{ no: "3.2", ad: "Operations with decimals" }] },
            { no: "3.3", ad: "Conversions", dersler: [{ no: "3.3", ad: "Conversions" }] },
            { no: "3.4", ad: "Percent calculations", dersler: [{ no: "3.4", ad: "Percent calculations" }] }
          ]
        },
        {
          id: "sat-4", ad: "Chapter 4 – Exponents and Roots", klasor: "sat/ch4",
          bolumler: [
            { no: "4.1", ad: "Laws of exponents", dersler: [{ no: "4.1", ad: "Laws of exponents" }] },
            { no: "4.2", ad: "Zero and negative exponents", dersler: [{ no: "4.2", ad: "Zero and negative exponents" }] },
            { no: "4.3", ad: "Square roots and cube roots", dersler: [{ no: "4.3", ad: "Square roots and cube roots" }] },
            { no: "4.4", ad: "Fractional exponents", dersler: [{ no: "4.4", ad: "Fractional exponents" }] }
          ]
        },
        {
          id: "sat-5", ad: "Chapter 5 – Word Problems and Laws of Arithmetic", klasor: "sat/ch5",
          bolumler: [
            { no: "5.1", ad: "Turning words into equations", dersler: [{ no: "5.1", ad: "Turning words into equations" }] },
            { no: "5.2", ad: "Order of operations", dersler: [{ no: "5.2", ad: "Order of operations" }] },
            { no: "5.3", ad: "Laws of arithmetic", dersler: [{ no: "5.3", ad: "Laws of arithmetic" }] }
          ]
        },
        {
          id: "sat-6", ad: "Chapter 6 – Simplifying Expressions and Conversions", klasor: "sat/ch6",
          bolumler: [
            { no: "6.1", ad: "Simplifying expressions", dersler: [{ no: "6.1", ad: "Simplifying expressions" }] },
            { no: "6.2", ad: "Unit conversions", dersler: [{ no: "6.2", ad: "Unit conversions" }] }
          ]
        },
        {
          id: "sat-7", ad: "Chapter 7 – Linear Equations", klasor: "sat/ch7",
          bolumler: [
            { no: "7.1", ad: "Building and interpreting equations", dersler: [{ no: "7.1", ad: "Building and interpreting equations" }] },
            { no: "7.2", ad: "Solving with the laws of equality", dersler: [{ no: "7.2", ad: "Solving with the laws of equality" }] },
            { no: "7.3", ad: "Number of solutions", dersler: [{ no: "7.3", ad: "Number of solutions" }] }
          ]
        },
        {
          id: "sat-8", ad: "Chapter 8 – Analyzing Linear Graphs", klasor: "sat/ch8",
          bolumler: [
            { no: "8.1", ad: "Slope and y-intercept", dersler: [{ no: "8.1", ad: "Slope and y-intercept" }] },
            { no: "8.2", ad: "Forms of a line", dersler: [{ no: "8.2", ad: "Forms of a line" }] },
            { no: "8.3", ad: "Parallel and perpendicular lines", dersler: [{ no: "8.3", ad: "Parallel and perpendicular lines" }] },
            { no: "8.4", ad: "Linear models", dersler: [{ no: "8.4", ad: "Linear models" }] }
          ]
        },
        {
          id: "sat-9", ad: "Chapter 9 – Inequalities and Absolute Values", klasor: "sat/ch9",
          bolumler: [
            { no: "9.1", ad: "Concepts", dersler: [{ no: "9.1", ad: "Concepts" }] },
            { no: "9.2", ad: "Solving inequalities", dersler: [{ no: "9.2", ad: "Solving inequalities" }] },
            { no: "9.3", ad: "Absolute value equations and inequalities", dersler: [{ no: "9.3", ad: "Absolute value equations and inequalities" }] },
            { no: "9.4", ad: "Graphing inequalities", dersler: [{ no: "9.4", ad: "Graphing inequalities" }] }
          ]
        },
        {
          id: "sat-10", ad: "Chapter 10 – Linear Systems", klasor: "sat/ch10",
          bolumler: [
            { no: "10.1", ad: "Building and interpreting systems", dersler: [{ no: "10.1", ad: "Building and interpreting systems" }] },
            { no: "10.2", ad: "Substitution", dersler: [{ no: "10.2", ad: "Substitution" }] },
            { no: "10.3", ad: "Elimination", dersler: [{ no: "10.3", ad: "Elimination" }] },
            { no: "10.4", ad: "Number of solutions", dersler: [{ no: "10.4", ad: "Number of solutions" }] }
          ]
        },
        {
          id: "sat-11", ad: "Chapter 11 – Averages and Data Spread", klasor: "sat/ch11",
          bolumler: [
            { no: "11.1", ad: "Mean", dersler: [{ no: "11.1", ad: "Mean" }] },
            { no: "11.2", ad: "Median and mode", dersler: [{ no: "11.2", ad: "Median and mode" }] },
            { no: "11.3", ad: "Spread", dersler: [{ no: "11.3", ad: "Spread" }] },
            { no: "11.4", ad: "Data displays", dersler: [{ no: "11.4", ad: "Data displays" }] }
          ]
        },
        {
          id: "sat-12", ad: "Chapter 12 – Variation and Rates", klasor: "sat/ch12",
          bolumler: [
            { no: "12.1", ad: "Direct variation", dersler: [{ no: "12.1", ad: "Direct variation" }] },
            { no: "12.2", ad: "Inverse variation", dersler: [{ no: "12.2", ad: "Inverse variation" }] },
            { no: "12.3", ad: "Rate problems", dersler: [{ no: "12.3", ad: "Rate problems" }] }
          ]
        },
        {
          id: "sat-13", ad: "Chapter 13 – Ratios, Percentages and Scaling", klasor: "sat/ch13",
          bolumler: [
            { no: "13.1", ad: "Ratios", dersler: [{ no: "13.1", ad: "Ratios" }] },
            { no: "13.2", ad: "Percentages", dersler: [{ no: "13.2", ad: "Percentages" }] },
            { no: "13.3", ad: "Percent change", dersler: [{ no: "13.3", ad: "Percent change" }] },
            { no: "13.4", ad: "Proportions and scaling", dersler: [{ no: "13.4", ad: "Proportions and scaling" }] }
          ]
        },
        {
          id: "sat-14", ad: "Chapter 14 – Tables and Probability", klasor: "sat/ch14",
          bolumler: [
            { no: "14.1", ad: "Basic probability", dersler: [{ no: "14.1", ad: "Basic probability" }] },
            { no: "14.2", ad: "Two-way tables and Venn diagrams", dersler: [{ no: "14.2", ad: "Two-way tables and Venn diagrams" }] },
            { no: "14.3", ad: "Conditional probability", dersler: [{ no: "14.3", ad: "Conditional probability" }] },
            { no: "14.4", ad: "Analyzing relationships with tables", dersler: [{ no: "14.4", ad: "Analyzing relationships with tables" }] }
          ]
        },
        {
          id: "sat-15", ad: "Chapter 15 – Scatterplots and Graphs", klasor: "sat/ch15",
          bolumler: [
            { no: "15.1", ad: "Scatterplots", dersler: [{ no: "15.1", ad: "Scatterplots" }] },
            { no: "15.2", ad: "Nonlinear relationships", dersler: [{ no: "15.2", ad: "Nonlinear relationships" }] },
            { no: "15.3", ad: "Drawing inferences from graphs", dersler: [{ no: "15.3", ad: "Drawing inferences from graphs" }] },
            { no: "15.4", ad: "Pie graphs", dersler: [{ no: "15.4", ad: "Pie graphs" }] }
          ]
        },
        {
          id: "sat-16", ad: "Chapter 16 – Inference and Statistical Claims", klasor: "sat/ch16",
          bolumler: [
            { no: "16.1", ad: "Populations and samples", dersler: [{ no: "16.1", ad: "Populations and samples" }] },
            { no: "16.2", ad: "Margin of error", dersler: [{ no: "16.2", ad: "Margin of error" }] },
            { no: "16.3", ad: "Observational studies and experiments", dersler: [{ no: "16.3", ad: "Observational studies and experiments" }] }
          ]
        },
        {
          id: "sat-17", ad: "Chapter 17 – Functions", klasor: "sat/ch17",
          bolumler: [
            { no: "17.1", ad: "What a function is", dersler: [{ no: "17.1", ad: "What a function is" }] },
            { no: "17.2", ad: "Representing functions", dersler: [{ no: "17.2", ad: "Representing functions" }] },
            { no: "17.3", ad: "Composition", dersler: [{ no: "17.3", ad: "Composition" }] },
            { no: "17.4", ad: "Transformations", dersler: [{ no: "17.4", ad: "Transformations" }] }
          ]
        },
        {
          id: "sat-18", ad: "Chapter 18 – Quadratics", klasor: "sat/ch18",
          bolumler: [
            { no: "18.1", ad: "Factoring", dersler: [{ no: "18.1", ad: "Factoring" }] },
            { no: "18.2", ad: "Solving quadratic equations", dersler: [{ no: "18.2", ad: "Solving quadratic equations" }] },
            { no: "18.3", ad: "The discriminant", dersler: [{ no: "18.3", ad: "The discriminant" }] }
          ]
        },
        {
          id: "sat-19", ad: "Chapter 19 – Graphs of Quadratic Equations", klasor: "sat/ch19",
          bolumler: [
            { no: "19.1", ad: "Features of a parabola", dersler: [{ no: "19.1", ad: "Features of a parabola" }] },
            { no: "19.2", ad: "Forms of a quadratic", dersler: [{ no: "19.2", ad: "Forms of a quadratic" }] },
            { no: "19.3", ad: "Reading information from the graph", dersler: [{ no: "19.3", ad: "Reading information from the graph" }] }
          ]
        },
        {
          id: "sat-20", ad: "Chapter 20 – Higher Order Equations and Systems", klasor: "sat/ch20",
          bolumler: [
            { no: "20.1", ad: "Polynomial equations", dersler: [{ no: "20.1", ad: "Polynomial equations" }] },
            { no: "20.2", ad: "Zeros and factors", dersler: [{ no: "20.2", ad: "Zeros and factors" }] },
            { no: "20.3", ad: "Linear–quadratic systems", dersler: [{ no: "20.3", ad: "Linear–quadratic systems" }] }
          ]
        },
        {
          id: "sat-21", ad: "Chapter 21 – Exponentials and Radicals", klasor: "sat/ch21",
          bolumler: [
            { no: "21.1", ad: "Laws of exponents", dersler: [{ no: "21.1", ad: "Laws of exponents" }] },
            { no: "21.2", ad: "Laws of radicals", dersler: [{ no: "21.2", ad: "Laws of radicals" }] },
            { no: "21.3", ad: "Exponential and radical equations", dersler: [{ no: "21.3", ad: "Exponential and radical equations" }] },
            { no: "21.4", ad: "Exponential growth and decay", dersler: [{ no: "21.4", ad: "Exponential growth and decay" }] }
          ]
        },
        {
          id: "sat-22", ad: "Chapter 22 – Rational Expressions", klasor: "sat/ch22",
          bolumler: [
            { no: "22.1", ad: "Rational expressions", dersler: [{ no: "22.1", ad: "Rational expressions" }] },
            { no: "22.2", ad: "Simplifying and operations", dersler: [{ no: "22.2", ad: "Simplifying and operations" }] },
            { no: "22.3", ad: "Rational equations", dersler: [{ no: "22.3", ad: "Rational equations" }] }
          ]
        },
        {
          id: "sat-23", ad: "Chapter 23 – Angles and Triangles", klasor: "sat/ch23",
          bolumler: [
            { no: "23.1", ad: "Angles and parallel lines", dersler: [{ no: "23.1", ad: "Angles and parallel lines" }] },
            { no: "23.2", ad: "Triangles", dersler: [{ no: "23.2", ad: "Triangles" }] }
          ]
        },
        {
          id: "sat-24", ad: "Chapter 24 – The xy-Plane and the Pythagorean Theorem", klasor: "sat/ch24",
          bolumler: [
            { no: "24.1", ad: "Distance and midpoint", dersler: [{ no: "24.1", ad: "Distance and midpoint" }] },
            { no: "24.2", ad: "The Pythagorean theorem", dersler: [{ no: "24.2", ad: "The Pythagorean theorem" }] },
            { no: "24.3", ad: "Special right triangles", dersler: [{ no: "24.3", ad: "Special right triangles" }] }
          ]
        },
        {
          id: "sat-25", ad: "Chapter 25 – Circles", klasor: "sat/ch25",
          bolumler: [
            { no: "25.1", ad: "Parts of a circle", dersler: [{ no: "25.1", ad: "Parts of a circle" }] },
            { no: "25.2", ad: "Radians, chords, arcs and sectors", dersler: [{ no: "25.2", ad: "Radians, chords, arcs and sectors" }] },
            { no: "25.3", ad: "Equation of a circle", dersler: [{ no: "25.3", ad: "Equation of a circle" }] }
          ]
        },
        {
          id: "sat-26", ad: "Chapter 26 – Areas, Volumes and Similarity", klasor: "sat/ch26",
          bolumler: [
            { no: "26.1", ad: "Area and volume", dersler: [{ no: "26.1", ad: "Area and volume" }] },
            { no: "26.2", ad: "Similarity", dersler: [{ no: "26.2", ad: "Similarity" }] }
          ]
        },
        {
          id: "sat-27", ad: "Chapter 27 – Trigonometry", klasor: "sat/ch27",
          bolumler: [
            { no: "27.1", ad: "Basic trigonometric ratios", dersler: [{ no: "27.1", ad: "Basic trigonometric ratios" }] },
            { no: "27.2", ad: "The Pythagorean identity", dersler: [{ no: "27.2", ad: "The Pythagorean identity" }] },
            { no: "27.3", ad: "Cofunction identities", dersler: [{ no: "27.3", ad: "Cofunction identities" }] }
          ]
        },
        {
          id: "sat-28", ad: "Chapter 28 – Imaginary and Complex Numbers", klasor: "sat/ch28",
          bolumler: [
            { no: "28.1", ad: "i and complex numbers", dersler: [{ no: "28.1", ad: "i and complex numbers" }] },
            { no: "28.2", ad: "Operations", dersler: [{ no: "28.2", ad: "Operations" }] }
          ]
        },
        {
          id: "sat-29", ad: "Chapter 29 – Test Strategy and Practice", klasor: "sat/ch29",
          bolumler: [
            { no: "29.1", ad: "Test format", dersler: [{ no: "29.1", ad: "Test format" }] },
            { no: "29.2", ad: "Student-produced responses (SPR)", dersler: [{ no: "29.2", ad: "Student-produced responses (SPR)" }] },
            { no: "29.3", ad: "Practice test", dersler: [{ no: "29.3", ad: "Practice test" }] }
          ]
        }
      ]
    },
    {
      id: "provalar", ust: "universite", ad: "Denemeler", ikon: "📝",
      // 📝 Vize ve final provaları (27.12.2026): sayfalar kitap/provalar/<id>-<n>.html (+ .pdf, -cozumlu.pdf); üretici proje deposunda kitaplar/universite-provalar/
      provalar: [
        { id: "vize1", ad: "1. Vize", bilgi: "Limit, süreklilik, türev · 100 dakika", sayi: 5 },
        { id: "vize2", ad: "2. Vize", bilgi: "Türev uygulamaları, integral · 100 dakika", sayi: 5 },
        { id: "final", ad: "Final", bilgi: "Limit, türev, integral ve uygulamaları · 120 dakika", not: "Diziler ve seriler dahil değil.", sayi: 5 },
        { id: "finals", ad: "Serili Final", bilgi: "Boğaziçi gibi okullar için · 120 dakika", not: "Diziler ve seriler dahil.", sayi: 5 }
      ],
      kitaplar: []
    }
  ]
};
