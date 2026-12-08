// Kuzey Kampüs – TYT kitaplarının sonradan eklenen Hızlı Test konuları (2.2 Pozitif–Negatif, 12.12 Grafik Problemleri, Mantık, Kümeler). Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-pozneg",
    "ad": "Pozitif ve Negatif Sayılar",
    "ust": "Temel Kavramlar",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/temel-kavramlar/2.2",
    "sonra": "yks-tekcift"
  },
  {
    "id": "yks-grafikprob",
    "ad": "Grafik Problemleri",
    "ust": "Problemler",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/problemler/12.12",
    "sonra": "@tyt"
  },
  {
    "id": "yks-mantik-1",
    "ad": "Önermeler",
    "ust": "📗 Mantık · 13.1",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/mantik/13.1",
    "baslik": "Mantık",
    "sonra": "@tyt"
  },
  {
    "id": "yks-mantik-2",
    "ad": "Kurallar ve Niceleyiciler",
    "ust": "📗 Mantık · 13.2",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/mantik/13.2",
    "sonra": "@tyt"
  },
  {
    "id": "yks-kume-1",
    "ad": "Kümelerde Temel Kavramlar",
    "ust": "📗 Kümeler · 14.1",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/kumeler/14.1",
    "baslik": "Kümeler",
    "sonra": "@tyt"
  },
  {
    "id": "yks-kume-2",
    "ad": "Kümelerde İşlemler",
    "ust": "📗 Kümeler · 14.2",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/kumeler/14.2",
    "sonra": "@tyt"
  }
];
  var sorular = {
  "yks-pozneg": [
    {
      "ders": "2.2.1",
      "s": "Negatif olmayan en küçük tam sayı kaçtır?",
      "c": [
        "0",
        "1",
        "−1"
      ],
      "a": "Negatif olmayan: x ≥ 0; 0 dahildir."
    },
    {
      "ders": "2.2.1",
      "s": "Negatif olan en büyük tam sayı kaçtır?",
      "c": [
        "−1",
        "0",
        "1"
      ],
      "a": "0 negatif değildir; 0'a en yakın negatif tam sayı −1'dir."
    },
    {
      "ders": "2.2.1",
      "s": "a = −7 olduğuna göre −a kaçtır?",
      "c": [
        "7",
        "−7",
        "0"
      ],
      "a": "−1 ile çarpmak yönü değiştirir: −(−7) = 7."
    },
    {
      "ders": "2.2.1",
      "s": "a > 0 ve b < 0 olduğuna göre a : b ifadesinin işareti nedir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Belli değil"
      ],
      "a": "(+) : (−) = (−)"
    },
    {
      "ders": "2.2.1",
      "s": "a > 0 ve b < 0 olduğuna göre a + b ifadesinin işareti nedir?",
      "c": [
        "Belli değil",
        "Pozitif",
        "Negatif"
      ],
      "a": "Farklı işaretli toplamda 0'a uzak olan kazanır; hangisi uzak bilinmiyor."
    },
    {
      "ders": "2.2.1",
      "s": "a < 0 olduğuna göre a³ ifadesinin işareti nedir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Belli değil"
      ],
      "a": "Tek kuvvet işareti korur."
    },
    {
      "ders": "2.2.1",
      "s": "a = −4 olduğuna göre a² kaçtır?",
      "c": [
        "16",
        "−16",
        "−8"
      ],
      "a": "(−4) · (−4) = 16; çift kuvvet işareti siler."
    },
    {
      "ders": "2.2.1",
      "s": "a = −5 olduğuna göre a³ kaçtır?",
      "c": [
        "−125",
        "125",
        "−15"
      ],
      "a": "(−5) · (−5) · (−5) = −125; tek kuvvet işareti korur."
    },
    {
      "ders": "2.2.1",
      "s": "a < b < 0 olduğuna göre a · b ifadesinin işareti nedir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Belli değil"
      ],
      "a": "(−) · (−) = (+)"
    },
    {
      "ders": "2.2.1",
      "s": "a < 0 < b olduğuna göre a · b² ifadesinin işareti nedir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "b² > 0 olduğundan (−) · (+) = (−)."
    },
    {
      "ders": "2.2.1",
      "s": "a · b = 0 ve a = 3 olduğuna göre b kaçtır?",
      "c": [
        "0",
        "3",
        "−3"
      ],
      "a": "Çarpım 0 ise çarpanlardan biri 0'dır; a ≠ 0 olduğundan b = 0."
    },
    {
      "ders": "2.2.1",
      "s": "a · b < 0 ve a = −2 olduğuna göre b'nin işareti nedir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "Çarpım negatifse işaretler farklıdır; a negatif, b pozitif."
    },
    {
      "ders": "2.2.1",
      "s": "a² · b > 0 olduğuna göre b'nin işareti nedir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Belli değil"
      ],
      "a": "a² > 0 olmalı; çarpım pozitif olduğundan b > 0."
    },
    {
      "ders": "2.2.1",
      "s": "a² · b ≤ 0 ve b = 7 olduğuna göre a kaçtır?",
      "c": [
        "0",
        "7",
        "−7"
      ],
      "a": "a² · 7 ≤ 0 için a² = 0 olmalı."
    },
    {
      "ders": "2.2.1",
      "s": "a · b > 0 ve b · c < 0 olduğuna göre a · c ifadesinin işareti nedir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Belli değil"
      ],
      "a": "a, b ile aynı; c, b'ye zıt. O hâlde a, c'ye zıttır."
    },
    {
      "ders": "2.2.1",
      "s": "a · b > 0 ve a + b > 0 olduğuna göre b'nin işareti nedir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Belli değil"
      ],
      "a": "Aynı işaretli ve toplam pozitif: ikisi de pozitif."
    },
    {
      "ders": "2.2.1",
      "s": "a < b < c olduğuna göre (b − a) · (c − b) ifadesinin işareti nedir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "Büyük − küçük > 0: (+) · (+) = (+)."
    },
    {
      "ders": "2.2.1",
      "s": "a < b < c olduğuna göre (a − b) · (c − a) ifadesinin işareti nedir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "a − b < 0, c − a > 0: (−) · (+) = (−)."
    },
    {
      "ders": "2.2.1",
      "s": "Her biri −5 ile 7 arasında (ikisi dahil) olan 8 tam sayının toplamı pozitiftir. Sayılar aynı olabilir. Bu sayılardan en fazla kaçı negatiftir?",
      "c": [
        "6",
        "7",
        "5"
      ],
      "a": "Negatifler −1, pozitifler 7 seçilir: 6 · (−1) + 2 · 7 = 8 > 0; 7 negatifte toplam 0."
    },
    {
      "ders": "2.2.1",
      "s": "−a > 0 olduğuna göre a³ ifadesinin işareti nedir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "−a > 0 ise a < 0; tek kuvvet işareti korur."
    }
  ],
  "yks-grafikprob": [
    {
      "ders": "12.12.1",
      "s": "Bir sütun grafiğinde dikey eksende bir aralık 10 birimdir. Bir sütunun ucu 0'dan sonraki 4. çizgidedir. Bu sütun kaç birimi gösterir?",
      "c": [
        "40",
        "4",
        "14"
      ],
      "a": "4 aralık · 10 = 40."
    },
    {
      "ders": "12.12.1",
      "s": "Bir sütun grafiğinde Pazartesi 30, Salı 90 kitap satıldığı görülüyor. Salı satışı Pazartesi'nin kaç katıdır?",
      "c": [
        "3",
        "60",
        "1/3"
      ],
      "a": "90 : 30 = 3."
    },
    {
      "ders": "12.12.1",
      "s": "Bir sütun grafiğinde dört günün satışları 20, 35, 25 ve 40'tır. Dört günde toplam kaç satış yapılmıştır?",
      "c": [
        "120",
        "100",
        "125"
      ],
      "a": "20 + 35 + 25 + 40 = 120."
    },
    {
      "ders": "12.12.1",
      "s": "Bir sütun grafiğinde elma 24 kg, armut 16 kg, muz 20 kg, kiraz 20 kg satıldığı görülüyor. Satılan meyvenin yüzde kaçı elmadır?",
      "c": [
        "%30",
        "%24",
        "%20"
      ],
      "a": "Toplam 80; 24/80 = %30."
    },
    {
      "ders": "12.12.1",
      "s": "Bir sütun grafiğinde beş günün satışları 40, 50, 30, 60 ve 70 kitaptır. Günlük ortalama satış kaçtır?",
      "c": [
        "50",
        "250",
        "60"
      ],
      "a": "Toplam 250; 250 : 5 = 50."
    },
    {
      "ders": "12.12.1",
      "s": "Bir sütun grafiğinde dört günün ortalaması 45'tir. Üç günün sütunları 40, 50 ve 30'dur. Dördüncü gün kaçtır?",
      "c": [
        "60",
        "45",
        "15"
      ],
      "a": "Toplam 4 · 45 = 180; 180 − 120 = 60."
    },
    {
      "ders": "12.12.1",
      "s": "Çift sütun grafiğinde bir sınıfta kız sütunu 14, erkek sütunu 18'dir. Sınıfta kaç öğrenci vardır?",
      "c": [
        "32",
        "4",
        "18"
      ],
      "a": "14 + 18 = 32."
    },
    {
      "ders": "12.12.1",
      "s": "Çift sütun grafiğinde üç ayda A mağazası 20, 30, 40; B mağazası 25, 25, 30 ürün satmıştır. Üç ayda A, B'den kaç ürün fazla satmıştır?",
      "c": [
        "10",
        "5",
        "170"
      ],
      "a": "A: 90, B: 80; 90 − 80 = 10."
    },
    {
      "ders": "12.12.1",
      "s": "Çizgi grafiğinde bir dükkânın kazancı Ocak'ta 40, Şubat'ta 50 bin TL'dir. Kazanç yüzde kaç artmıştır?",
      "c": [
        "%25",
        "%20",
        "%10"
      ],
      "a": "Artış 10; eski değere böl: 10/40 = %25."
    },
    {
      "ders": "12.12.1",
      "s": "Çizgi grafiğinde bir ilçenin nüfusu 50 binden 40 bine düşmüştür. Nüfus yüzde kaç azalmıştır?",
      "c": [
        "%20",
        "%25",
        "%10"
      ],
      "a": "Azalış 10; eski değere böl: 10/50 = %20."
    },
    {
      "ders": "12.12.1",
      "s": "Çizgi grafiğinde çizgi Mart ile Nisan arasında yataydır. Bu iki ay arasında ne olmuştur?",
      "c": [
        "Değişim yok",
        "Artış",
        "Azalış"
      ],
      "a": "Yatay çizgi değişim olmadığını gösterir."
    },
    {
      "ders": "12.12.1",
      "s": "İki çizgili bir grafikte A ve B ürünlerinin fiyat çizgileri Nisan'da kesişiyor. Nisan için ne söylenebilir?",
      "c": [
        "A ile B'nin fiyatı eşittir",
        "A, B'den pahalıdır",
        "İki fiyat da 0'dır"
      ],
      "a": "Kesişme noktası eşitliktir."
    },
    {
      "ders": "12.12.1",
      "s": "İki çizgili bir grafikte Mayıs'ta A'nın fiyatı 35 TL, B'nin fiyatı 20 TL'dir. Mayıs'ta iki fiyat arasındaki fark kaç TL'dir?",
      "c": [
        "15",
        "55",
        "20"
      ],
      "a": "Dikey uzaklık: 35 − 20 = 15."
    },
    {
      "ders": "12.12.1",
      "s": "Çizgi grafiğinde net sayıları 1. denemede 30, 2. denemede 40, 3. denemede 35'tir. Hangi iki deneme arasında artış vardır?",
      "c": [
        "1. ile 2. deneme",
        "2. ile 3. deneme",
        "Hiçbiri"
      ],
      "a": "30'dan 40'a çıkış artıştır; 40'tan 35'e iniş azalıştır."
    },
    {
      "ders": "12.12.1",
      "s": "Çizgi grafiğinde kazanç Nisan'da 40 bin TL'dir; Mayıs'ta Nisan'a göre %25 artmıştır. Mayıs kazancı kaç bin TL'dir?",
      "c": [
        "50",
        "65",
        "10"
      ],
      "a": "40 · 125/100 = 50."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde bütün daire kaç dereceye karşılık gelir?",
      "c": [
        "360°",
        "180°",
        "100°"
      ],
      "a": "Bütün daire 360°, yani tamamıdır."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde 90°'lik dilim toplamın yüzde kaçıdır?",
      "c": [
        "%25",
        "%90",
        "%50"
      ],
      "a": "90/360 = 1/4 = %25."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde 72°'lik dilim toplamın yüzde kaçıdır?",
      "c": [
        "%20",
        "%72",
        "%36"
      ],
      "a": "72/360 · 100 = %20."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde %10'luk dilimin merkez açısı kaç derecedir?",
      "c": [
        "36°",
        "10°",
        "3,6°"
      ],
      "a": "%1 = 3,6° olduğundan %10 = 36°."
    },
    {
      "ders": "12.12.2",
      "s": "60 öğrencinin gösterildiği bir daire grafiğinde 1 öğrenci kaç derecelik açıya karşılık gelir?",
      "c": [
        "6°",
        "60°",
        "3,6°"
      ],
      "a": "360 : 60 = 6°."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde bir ailenin 2400 TL'lik harcaması gösteriliyor. Gıda dilimi 120° ise gıdaya kaç TL harcanır?",
      "c": [
        "800",
        "1200",
        "120"
      ],
      "a": "2400 · 120/360 = 800."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde %30'luk dilimin merkez açısı kaç derecedir?",
      "c": [
        "108°",
        "30°",
        "120°"
      ],
      "a": "360 · 30/100 = 108°."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde elma dilimi 60° ve 20 kg'dır. Toplam kaç kg meyve vardır?",
      "c": [
        "120",
        "80",
        "360"
      ],
      "a": "360 = 6 · 60; toplam 6 · 20 = 120."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde dilimlerin açıları 90°, 120°, x ve 2x'tir. 2x diliminin açısı kaç derecedir?",
      "c": [
        "100°",
        "50°",
        "150°"
      ],
      "a": "3x = 360 − 210 = 150, x = 50; 2x = 100°."
    },
    {
      "ders": "12.12.2",
      "s": "Sütun grafiğinde değerler 15, 25 ve 20'dir. Bu veriler daire grafiğinde gösterilirse 25'lik sütunun dilimi kaç derece olur?",
      "c": [
        "150°",
        "25°",
        "100°"
      ],
      "a": "Toplam 60; 1 birim 6°; 25 · 6 = 150°."
    },
    {
      "ders": "12.12.2",
      "s": "540 kişilik bir anketin daire grafiğinde A dilimi 100°'dir. A diliminde kaç kişi vardır?",
      "c": [
        "150",
        "100",
        "360"
      ],
      "a": "540 · 100/360 = 150."
    },
    {
      "ders": "12.12.2",
      "s": "Sütun grafiğinde değerler 40, 80 ve 120'dir. Bu veriler daire grafiğinde gösterilirse en küçük dilimin açısı kaç derece olur?",
      "c": [
        "60°",
        "40°",
        "90°"
      ],
      "a": "Toplam 240; 1 birim 1,5°; 40 · 1,5 = 60°."
    },
    {
      "ders": "12.12.2",
      "s": "Daire grafiğinde 180°'lik dilim toplamın ne kadarıdır?",
      "c": [
        "Yarısı",
        "Dörtte biri",
        "Tamamı"
      ],
      "a": "180/360 = 1/2."
    },
    {
      "ders": "12.12.2",
      "s": "480 kişilik bir anketin daire grafiğinde A dilimi 150°, B dilimi 90°'dir. A'daki kişi sayısı B'dekinden kaç fazladır?",
      "c": [
        "80",
        "60",
        "120"
      ],
      "a": "A: 200, B: 120; fark 80."
    },
    {
      "ders": "12.12.3",
      "s": "Yol–zaman grafiğinde bir araç 3 saatte 180 km yol almıştır. Aracın hızı kaç km/sa'tir?",
      "c": [
        "60",
        "540",
        "120"
      ],
      "a": "180 : 3 = 60."
    },
    {
      "ders": "12.12.3",
      "s": "Yol–zaman grafiğinde çizgi 2. ile 4. saat arasında yataydır. Araç bu sürede ne yapmıştır?",
      "c": [
        "Durmuştur",
        "Sabit hızla gitmiştir",
        "Geri dönmüştür"
      ],
      "a": "Yatay çizgi: yol değişmiyor, araç duruyor."
    },
    {
      "ders": "12.12.3",
      "s": "Yol–zaman grafiğinde 1. saatte 50 km, 3. saatte 210 km okunuyor. Bu bölümde aracın hızı kaç km/sa'tir?",
      "c": [
        "80",
        "70",
        "105"
      ],
      "a": "Yol farkı 160, zaman farkı 2: 160 : 2 = 80."
    },
    {
      "ders": "12.12.3",
      "s": "A'ya uzaklık–zaman grafiğinde çizgi aşağı iniyor. Bu ne anlama gelir?",
      "c": [
        "Araç A'ya geri dönüyor",
        "Araç yavaşlıyor",
        "Araç duruyor"
      ],
      "a": "Uzaklık azalıyor: araç A'ya dönüyor; hız diklikten bulunur."
    },
    {
      "ders": "12.12.3",
      "s": "A'ya uzaklık–zaman grafiğinde araç 0–2. saatte 100 km uzaklaşıyor, 2–7. saatte A'ya geri dönüyor. Dönüş hızı kaç km/sa'tir?",
      "c": [
        "20",
        "50",
        "25"
      ],
      "a": "100 km, 5 saat: 100 : 5 = 20."
    },
    {
      "ders": "12.12.3",
      "s": "A'ya uzaklık grafiğinde araç 0–2. saatte 90 km uzaklaşıyor, 2–3. saatte duruyor, 3–5. saatte A'ya dönüyor. Ortalama hızı kaç km/sa'tir?",
      "c": [
        "36",
        "45",
        "18"
      ],
      "a": "Toplam yol 180, toplam zaman 5 (mola dahil): 36."
    },
    {
      "ders": "12.12.3",
      "s": "Yol–zaman grafiğinin iki bölümünden hangisinde araç daha hızlıdır?",
      "c": [
        "Çizginin daha dik olduğu bölümde",
        "Çizginin daha yatık olduğu bölümde",
        "İki bölümde de aynı"
      ],
      "a": "Daha dik çizgi daha hızlı araç demektir."
    },
    {
      "ders": "12.12.3",
      "s": "Yol–zaman grafiğine göre bir araç saatte 70 km gitmektedir. Aynı hızla 4 saatte kaç km yol alır?",
      "c": [
        "280",
        "74",
        "210"
      ],
      "a": "70 · 4 = 280."
    },
    {
      "ders": "12.12.3",
      "s": "A ile B arası 400 km'dir. A'dan ve B'den aynı anda birbirine doğru 80 ve 120 km/sa hızla çıkan araçların çizgileri kaçıncı saatte kesişir?",
      "c": [
        "2",
        "5",
        "10"
      ],
      "a": "Her saat 80 + 120 = 200 km kapanır: 400 : 200 = 2."
    },
    {
      "ders": "12.12.3",
      "s": "A'ya uzaklık–zaman grafiğinde iki aracın çizgilerinin kesiştiği an için ne söylenebilir?",
      "c": [
        "İki araç aynı yerdedir",
        "İki aracın hızı eşittir",
        "İki araç durmuştur"
      ],
      "a": "Kesişme = karşılaşma (ya da yetişme): aynı yer."
    },
    {
      "ders": "12.12.3",
      "s": "A'dan 50 km/sa hızla bir araç çıkıyor; 1 saat sonra aynı yöne 75 km/sa hızla ikinci araç çıkıyor. İkinci araç birinciye başlangıçtan kaç saat sonra yetişir?",
      "c": [
        "3",
        "2",
        "4"
      ],
      "a": "Ara 50 km, her saat 25 km kapanır: 2 saat; 1 + 2 = 3."
    },
    {
      "ders": "12.12.3",
      "s": "A'dan aynı anda aynı yöne 70 ve 50 km/sa hızla çıkan iki araç arasında 4. saatte kaç km vardır?",
      "c": [
        "80",
        "20",
        "480"
      ],
      "a": "280 − 200 = 80."
    },
    {
      "ders": "12.12.3",
      "s": "A ile B arası 300 km'dir. 1. aracın çizgisi A'dan 6 saatte B'ye, 2. aracın çizgisi B'den 3 saatte A'ya iniyor. Araçlar A'dan kaç km uzakta karşılaşır?",
      "c": [
        "100",
        "200",
        "150"
      ],
      "a": "Hızlar 50 ve 100; 300 : 150 = 2 saat; 50 · 2 = 100."
    },
    {
      "ders": "12.12.4",
      "s": "Havuz grafiğinde boş havuzdaki su 4 saatte 320 litreye çıkıyor. Musluk saatte kaç litre akıtır?",
      "c": [
        "80",
        "1280",
        "40"
      ],
      "a": "320 : 4 = 80."
    },
    {
      "ders": "12.12.4",
      "s": "Grafiğe göre bir musluk saatte 90 litre akıtıyor. 720 litrelik boş havuz kaç saatte dolar?",
      "c": [
        "8",
        "6",
        "10"
      ],
      "a": "720 : 90 = 8."
    },
    {
      "ders": "12.12.4",
      "s": "Havuz grafiğinde su çizgisi aşağı iniyor. Bu ne anlama gelir?",
      "c": [
        "Havuz boşalıyor",
        "Havuz doluyor",
        "Su miktarı değişmiyor"
      ],
      "a": "İnen çizgi boşalmadır."
    },
    {
      "ders": "12.12.4",
      "s": "Havuz grafiğinde çizgi 3. saatten sonra dikleşiyor. Bu ne anlama gelir?",
      "c": [
        "Yeni bir musluk açılmıştır",
        "Havuz boşalmaya başlamıştır",
        "Musluk kapanmıştır"
      ],
      "a": "Daha dik çizgi daha hızlı dolma demektir."
    },
    {
      "ders": "12.12.4",
      "s": "Havuz grafiğinde su 0–3. saatte 0'dan 120 litreye, 3–5. saatte 320 litreye çıkıyor. 3. saatte açılan ikinci musluk saatte kaç litre akıtır?",
      "c": [
        "60",
        "100",
        "40"
      ],
      "a": "Birinci 120 : 3 = 40; birlikte 200 : 2 = 100; ikinci 100 − 40 = 60."
    },
    {
      "ders": "12.12.4",
      "s": "Grafikte 800 litrelik dolu havuzdaki su 2 saatte 600 litreye iniyor. Aynı hızla havuz başlangıçtan kaç saat sonra tamamen boşalır?",
      "c": [
        "8",
        "6",
        "4"
      ],
      "a": "Saatte 100 L boşalır; 800 : 100 = 8."
    },
    {
      "ders": "12.12.4",
      "s": "Havuz grafiğinde çizgi 2. ile 3. saat arasında yataydır. Bu sürede ne olmuştur?",
      "c": [
        "Su miktarı değişmemiştir",
        "Havuz dolmuştur",
        "Havuz boşalmıştır"
      ],
      "a": "Yatay çizgi: su miktarı değişmiyor."
    },
    {
      "ders": "12.12.4",
      "s": "Taksi ücreti doğrusu dikey ekseni 30 TL'de kesiyor ve km başına 12 TL artıyor. 5 km için kaç TL ödenir?",
      "c": [
        "90",
        "60",
        "42"
      ],
      "a": "30 + 12 · 5 = 90."
    },
    {
      "ders": "12.12.4",
      "s": "Ücret doğrusu dikey ekseni 40 TL'de kesiyor, 10 km'de 140 TL gösteriyor. Km başına ücret kaç TL'dir?",
      "c": [
        "10",
        "14",
        "18"
      ],
      "a": "(140 − 40) : 10 = 10."
    },
    {
      "ders": "12.12.4",
      "s": "A tarifesi 60 + 15 · km, B tarifesi 30 + 20 · km TL'dir. İki tarifenin çizgileri kaç km'de kesişir?",
      "c": [
        "6",
        "5",
        "3"
      ],
      "a": "60 + 15x = 30 + 20x ⇒ x = 6."
    },
    {
      "ders": "12.12.4",
      "s": "Maliyet 300 + 5 · adet, gelir 15 · adet TL'dir. Kaç adette ne kâr ne zarar edilir?",
      "c": [
        "30",
        "20",
        "60"
      ],
      "a": "300 + 5x = 15x ⇒ x = 30."
    },
    {
      "ders": "12.12.4",
      "s": "Maliyet 300 + 5 · adet, gelir 15 · adet TL'dir. 50 adet satılınca kâr kaç TL'dir?",
      "c": [
        "200",
        "750",
        "500"
      ],
      "a": "Gelir 750, maliyet 550; kâr 200."
    },
    {
      "ders": "12.12.4",
      "s": "Grafikte 20 üründe gelir 300 TL, maliyet 360 TL'dir. 20 ürün satılınca durum nedir?",
      "c": [
        "60 TL zarar",
        "60 TL kâr",
        "300 TL kâr"
      ],
      "a": "Gelir maliyetin altında: 360 − 300 = 60 TL zarar."
    },
    {
      "ders": "12.12.4",
      "s": "Maliyet çizgisi dikey ekseni 250 TL'de kesiyor. Hiç ürün satılmazsa zarar kaç TL olur?",
      "c": [
        "250",
        "0",
        "Belli değil"
      ],
      "a": "Gelir 0, maliyet 250: 250 TL zarar."
    }
  ],
  "yks-mantik-1": [
    {
      "ders": "13.1.1",
      "s": "Aşağıdakilerden hangisi bir önermedir?",
      "c": [
        "12 bir tek sayıdır.",
        "Pencereyi aç.",
        "Bu şarkı çok güzel."
      ],
      "a": "Yanlış olsa da doğruluk değeri kesin; diğerleri emir ve kişisel görüş."
    },
    {
      "ders": "13.1.1",
      "s": "p: “2⁵ = 32” önermesinin doğruluk değeri kaçtır?",
      "c": [
        "1",
        "0",
        "Önerme değildir"
      ],
      "a": "2 · 2 · 2 · 2 · 2 = 32 olduğu için p ≡ 1."
    },
    {
      "ders": "13.1.1",
      "s": "“9 > 4” önermesinin değili hangisidir?",
      "c": [
        "9 ≤ 4",
        "9 < 4",
        "4 > 9"
      ],
      "a": "> işaretinin tam karşıtı ≤ olur."
    },
    {
      "ders": "13.1.1",
      "s": "“a ≠ b” önermesinin değili hangisidir?",
      "c": [
        "a = b",
        "a > b",
        "a < b"
      ],
      "a": "≠ işaretinin karşıtı = olur."
    },
    {
      "ders": "13.1.1",
      "s": "p′ ≡ 1 olduğuna göre p önermesinin doğruluk değeri kaçtır?",
      "c": [
        "0",
        "1",
        "Belirlenemez"
      ],
      "a": "Değili doğru olan önerme yanlıştır."
    },
    {
      "ders": "13.1.1",
      "s": "p ≡ 0 olduğuna göre ((p′)′)′ önermesinin doğruluk değeri kaçtır?",
      "c": [
        "1",
        "0",
        "Belirlenemez"
      ],
      "a": "((p′)′)′ ≡ p′ ≡ 1."
    },
    {
      "ders": "13.1.1",
      "s": "Doğruluk değerleri aynı olan iki önermeye ne denir?",
      "c": [
        "Denk önermeler",
        "Bileşik önermeler",
        "Koşullu önermeler"
      ],
      "a": "Doğruluk değerleri aynıysa p ≡ q yazılır."
    },
    {
      "ders": "13.1.2",
      "s": "p ≡ 0, q ≡ 1 olduğuna göre p′ ∧ q önermesinin doğruluk değeri kaçtır?",
      "c": [
        "1",
        "0",
        "Belirlenemez"
      ],
      "a": "p′ ≡ 1 olduğu için 1 ∧ 1 ≡ 1."
    },
    {
      "ders": "13.1.2",
      "s": "p ≡ 1, q ≡ 1 olduğuna göre hangisinin doğruluk değeri 0'dır?",
      "c": [
        "p ⊻ q",
        "p ∨ q",
        "p ∧ q"
      ],
      "a": "⊻ değerler aynıyken 0 olur."
    },
    {
      "ders": "13.1.2",
      "s": "p ∨ q ≡ 0 olduğuna göre p ve q'nun doğruluk değerleri sırasıyla nedir?",
      "c": [
        "0, 0",
        "1, 1",
        "1, 0"
      ],
      "a": "∨ yalnız ikisi de 0 iken 0 olur."
    },
    {
      "ders": "13.1.2",
      "s": "p ⊻ 1 önermesinin denki hangisidir?",
      "c": [
        "p′",
        "p",
        "1"
      ],
      "a": "Kısa kural: p ⊻ 1 ≡ p′."
    },
    {
      "ders": "13.1.2",
      "s": "r ∨ r′ önermesinin denki hangisidir?",
      "c": [
        "1",
        "0",
        "r"
      ],
      "a": "r ile r′ den biri mutlaka doğrudur."
    },
    {
      "ders": "13.1.2",
      "s": "p ≡ 1, q ≡ 0, r ≡ 1 olduğuna göre (p ⊻ q) ∧ r′ önermesinin doğruluk değeri kaçtır?",
      "c": [
        "0",
        "1",
        "Belirlenemez"
      ],
      "a": "p ⊻ q ≡ 1, r′ ≡ 0; 1 ∧ 0 ≡ 0."
    },
    {
      "ders": "13.1.2",
      "s": "p ∧ q ≡ 1 olduğuna göre p ⊻ q önermesinin doğruluk değeri kaçtır?",
      "c": [
        "0",
        "1",
        "Belirlenemez"
      ],
      "a": "p ≡ q ≡ 1; değerler aynı olduğu için 1 ⊻ 1 ≡ 0."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇒ q önermesi hangi durumda yanlıştır?",
      "c": [
        "p ≡ 1, q ≡ 0",
        "p ≡ 0, q ≡ 1",
        "p ≡ 0, q ≡ 0"
      ],
      "a": "Koşullu önerme yalnız 1 ⇒ 0 durumunda yanlıştır."
    },
    {
      "ders": "13.1.3",
      "s": "p ≡ 0 olduğuna göre p ⇒ q önermesinin doğruluk değeri kaçtır?",
      "c": [
        "1",
        "0",
        "q'ya bağlıdır"
      ],
      "a": "0 ⇒ q ≡ 1: koşul yoksa söz bozulmaz."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇒ q önermesinin karşıtı hangisidir?",
      "c": [
        "q ⇒ p",
        "p′ ⇒ q′",
        "q′ ⇒ p′"
      ],
      "a": "Karşıt: yerler değiştirilir."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇒ q önermesinin tersi hangisidir?",
      "c": [
        "p′ ⇒ q′",
        "q ⇒ p",
        "q′ ⇒ p′"
      ],
      "a": "Ters: ikisinin de değili alınır."
    },
    {
      "ders": "13.1.3",
      "s": "q ⇒ p′ önermesinin karşıt tersi hangisidir?",
      "c": [
        "p ⇒ q′",
        "p′ ⇒ q",
        "q′ ⇒ p"
      ],
      "a": "Yer değiştir: p′ ⇒ q; değil al: p ⇒ q′."
    },
    {
      "ders": "13.1.3",
      "s": "p ≡ 0, q ≡ 0 olduğuna göre hangisinin doğruluk değeri 1'dir?",
      "c": [
        "p ⇔ q",
        "p ⊻ q",
        "p ∨ q"
      ],
      "a": "⇔ değerler aynıyken 1 olur."
    },
    {
      "ders": "13.1.3",
      "s": "p′ ⇒ q ≡ 0 olduğuna göre p ve q'nun doğruluk değerleri sırasıyla nedir?",
      "c": [
        "0, 0",
        "1, 0",
        "0, 1"
      ],
      "a": "p′ ≡ 1, q ≡ 0; p′ ≡ 1 ise p ≡ 0."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇒ q önermesinin denki hangisidir?",
      "c": [
        "p′ ∨ q",
        "p ∨ q′",
        "p′ ∧ q"
      ],
      "a": "Önemli denklik: p ⇒ q ≡ p′ ∨ q."
    },
    {
      "ders": "13.1.3",
      "s": "“Bir sayı 4'e bölünüyorsa çifttir.” önermesinin karşıt tersi hangisidir?",
      "c": [
        "Bir sayı çift değilse 4'e bölünmez.",
        "Bir sayı çiftse 4'e bölünür.",
        "Bir sayı 4'e bölünmüyorsa çift değildir."
      ],
      "a": "Karşıt ters: yer değiştir ve iki tarafın değilini al."
    },
    {
      "ders": "13.1.1",
      "s": "Aşağıdakilerden hangisi önerme değildir?",
      "c": [
        "Ne güzel bir gün!",
        "5 + 5 = 11",
        "Ankara bir şehirdir."
      ],
      "a": "Ünlem cümlesi hüküm bildirmez; 5 + 5 = 11 yanlış ama önermedir."
    },
    {
      "ders": "13.1.1",
      "s": "p: “√49 = 7”, q: “3 > 8” önermeleri için hangisi doğrudur?",
      "c": [
        "p ≡ 1, q ≡ 0",
        "p ≡ 0, q ≡ 1",
        "p ≡ q ≡ 1"
      ],
      "a": "√49 = 7 doğru, 3 > 8 yanlış."
    },
    {
      "ders": "13.1.1",
      "s": "“12 ≤ 20” önermesinin değili hangisidir?",
      "c": [
        "12 > 20",
        "12 ≥ 20",
        "12 < 20"
      ],
      "a": "≤ işaretinin tam karşıtı > olur."
    },
    {
      "ders": "13.1.1",
      "s": "“0 < −5” önermesinin değili ve değilin doğruluk değeri hangisidir?",
      "c": [
        "0 ≥ −5, 1",
        "0 > −5, 1",
        "0 ≥ −5, 0"
      ],
      "a": "< karşıtı ≥; 0 ≥ −5 doğrudur."
    },
    {
      "ders": "13.1.1",
      "s": "“15, 5'in katıdır.” önermesinin değili hangisidir?",
      "c": [
        "15, 5'in katı değildir.",
        "5, 15'in katıdır.",
        "15, 3'ün katıdır."
      ],
      "a": "Değil, hükmü tersine çevirir."
    },
    {
      "ders": "13.1.2",
      "s": "p ≡ 0, q ≡ 1 olduğuna göre hangisinin doğruluk değeri 1'dir?",
      "c": [
        "p ⊻ q",
        "p ∧ q",
        "p ∨ q′"
      ],
      "a": "Değerler farklı: 0 ⊻ 1 ≡ 1."
    },
    {
      "ders": "13.1.2",
      "s": "p ∧ 0 önermesinin denki hangisidir?",
      "c": [
        "0",
        "p",
        "1"
      ],
      "a": "∧ bağlacında bir 0 yeter."
    },
    {
      "ders": "13.1.2",
      "s": "p ⊻ p′ önermesinin denki hangisidir?",
      "c": [
        "1",
        "0",
        "p"
      ],
      "a": "p ile p′ in değerleri hep farklıdır."
    },
    {
      "ders": "13.1.2",
      "s": "p ≡ 1, q ≡ 0, r ≡ 0 olduğuna göre hangisinin doğruluk değeri 0'dır?",
      "c": [
        "(p ∧ q) ∨ r",
        "p ∨ (q ∧ r)",
        "(p ⊻ q) ∨ r"
      ],
      "a": "p ∧ q ≡ 0 ve r ≡ 0; 0 ∨ 0 ≡ 0."
    },
    {
      "ders": "13.1.2",
      "s": "p′ ∨ q ≡ 0 olduğuna göre p ve q'nun doğruluk değerleri sırasıyla nedir?",
      "c": [
        "1, 0",
        "0, 1",
        "0, 0"
      ],
      "a": "∨ ile 0: p′ ≡ 0, q ≡ 0; p′ ≡ 0 ise p ≡ 1."
    },
    {
      "ders": "13.1.2",
      "s": "“3 bir tek sayıdır ve 3 bir asal sayıdır.” önermesinin doğruluk değeri kaçtır?",
      "c": [
        "1",
        "0",
        "Önerme değildir"
      ],
      "a": "İki önerme de doğru: 1 ∧ 1 ≡ 1."
    },
    {
      "ders": "13.1.3",
      "s": "p ≡ 1 olduğuna göre p ⇒ q önermesinin denki hangisidir?",
      "c": [
        "q",
        "1",
        "q′"
      ],
      "a": "1 ⇒ q: sonuç neyse o."
    },
    {
      "ders": "13.1.3",
      "s": "q ≡ 1 olduğuna göre hangisinin doğruluk değeri p'den bağımsız olarak her zaman 1'dir?",
      "c": [
        "p ⇒ q",
        "q ⇒ p",
        "p ⇔ q"
      ],
      "a": "Sonuç geldiyse söz bozulmaz: p ⇒ 1 ≡ 1."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇒ q önermesinde p'ye ne denir?",
      "c": [
        "Hipotez",
        "Hüküm",
        "Karşıt"
      ],
      "a": "p hipotez (koşul), q hüküm (sonuç)."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇔ q önermesine denk olan hangisidir?",
      "c": [
        "(p ⇒ q) ∧ (q ⇒ p)",
        "(p ⇒ q) ∨ (q ⇒ p)",
        "p ⊻ q"
      ],
      "a": "İki yönlü: hem p ⇒ q hem q ⇒ p."
    },
    {
      "ders": "13.1.3",
      "s": "p ⇒ (q ∨ r) ≡ 0 olduğuna göre p, q ve r'nin doğruluk değerleri sırasıyla nedir?",
      "c": [
        "1, 0, 0",
        "0, 1, 1",
        "1, 1, 0"
      ],
      "a": "Hipotez 1, hüküm q ∨ r ≡ 0: q ≡ r ≡ 0."
    }
  ],
  "yks-mantik-2": [
    {
      "ders": "13.2.1",
      "s": "p, q, r, s ve t önermeleriyle kurulan bir doğruluk tablosu kaç satırdır?",
      "c": [
        "32",
        "10",
        "25"
      ],
      "a": "5 önerme için 2⁵ = 32 satır."
    },
    {
      "ders": "13.2.1",
      "s": "Bir bileşik önermenin doğruluk tablosu 8 satırsa kaç farklı önerme vardır?",
      "c": [
        "3",
        "4",
        "8"
      ],
      "a": "2³ = 8."
    },
    {
      "ders": "13.2.1",
      "s": "Aşağıdakilerden hangisi totolojidir?",
      "c": [
        "p ∨ p′",
        "p ∧ p′",
        "p ⊻ p"
      ],
      "a": "p ∨ p′ her durumda 1'dir."
    },
    {
      "ders": "13.2.1",
      "s": "Aşağıdakilerden hangisi çelişkidir?",
      "c": [
        "q ∧ q′",
        "q ⇒ q",
        "q ∨ q′"
      ],
      "a": "q ∧ q′ her durumda 0'dır."
    },
    {
      "ders": "13.2.1",
      "s": "p ⊻ p önermesi için hangisi doğrudur?",
      "c": [
        "Çelişkidir.",
        "Totolojidir.",
        "Ne totoloji ne çelişkidir."
      ],
      "a": "Değerler hep aynı olduğundan p ⊻ p ≡ 0."
    },
    {
      "ders": "13.2.1",
      "s": "(p ∧ q) ⇒ q önermesi için hangisi doğrudur?",
      "c": [
        "Totolojidir.",
        "Çelişkidir.",
        "Ne totoloji ne çelişkidir."
      ],
      "a": "Hüküm q ≡ 0 iken hipotez p ∧ q de 0 olur; yanlış yapılamaz."
    },
    {
      "ders": "13.2.1",
      "s": "p ⊻ q önermesine denk olan hangisidir?",
      "c": [
        "(p ⇔ q)′",
        "p ⇔ q",
        "p ∨ q"
      ],
      "a": "⊻ farklılığı, ⇔ aynılığı sorar: p ⊻ q ≡ (p ⇔ q)′."
    },
    {
      "ders": "13.2.1",
      "s": "(p ∨ q) ⇒ p önermesini yanlış yapan değerler hangisidir?",
      "c": [
        "p ≡ 0, q ≡ 1",
        "p ≡ 1, q ≡ 0",
        "p ≡ 0, q ≡ 0"
      ],
      "a": "Hüküm p ≡ 0, hipotez p ∨ q ≡ 1 için q ≡ 1."
    },
    {
      "ders": "13.2.2",
      "s": "(p ∨ q)′ önermesinin denki hangisidir?",
      "c": [
        "p′ ∧ q′",
        "p′ ∨ q′",
        "p ∧ q"
      ],
      "a": "De Morgan: değil içeri girer, ∨ ∧ olur."
    },
    {
      "ders": "13.2.2",
      "s": "(p ⇒ q)′ önermesine denk olan hangisidir?",
      "c": [
        "p ∧ q′",
        "p′ ∧ q",
        "p′ ⇒ q′"
      ],
      "a": "Koşullunun değili: (p ⇒ q)′ ≡ p ∧ q′."
    },
    {
      "ders": "13.2.2",
      "s": "p ∧ (p ∨ q) önermesinin en sade hâli hangisidir?",
      "c": [
        "p",
        "p ∧ q",
        "q"
      ],
      "a": "Yutma: p, q'yu yutar."
    },
    {
      "ders": "13.2.2",
      "s": "p ∧ (q ∨ r) önermesinin dağılma ile yazılışı hangisidir?",
      "c": [
        "(p ∧ q) ∨ (p ∧ r)",
        "(p ∨ q) ∧ (p ∨ r)",
        "(p ∧ q) ∧ (p ∧ r)"
      ],
      "a": "p, bağlacıyla birlikte parantezin içindeki her önermeye dağıtılır."
    },
    {
      "ders": "13.2.2",
      "s": "Hangi bağlaçta değişme özelliği yoktur?",
      "c": [
        "⇒",
        "∧",
        "⊻"
      ],
      "a": "p ⇒ q ile q ⇒ p denk değildir."
    },
    {
      "ders": "13.2.2",
      "s": "(p′ ∧ q)′ önermesinin denki hangisidir?",
      "c": [
        "p ∨ q′",
        "p′ ∨ q",
        "p ∧ q′"
      ],
      "a": "De Morgan: (p′)′ ∨ q′ ≡ p ∨ q′."
    },
    {
      "ders": "13.2.2",
      "s": "(p ∨ q′) ∧ q önermesinin en sade hâli hangisidir?",
      "c": [
        "p ∧ q",
        "q",
        "p"
      ],
      "a": "Dağılma: (p ∧ q) ∨ (q′ ∧ q) ≡ (p ∧ q) ∨ 0."
    },
    {
      "ders": "13.2.2",
      "s": "“Ali koştu ve terledi.” önermesinin değili hangisidir?",
      "c": [
        "Ali koşmadı veya terlemedi.",
        "Ali koşmadı ve terlemedi.",
        "Ali koştu veya terlemedi."
      ],
      "a": "De Morgan: (p ∧ q)′ ≡ p′ ∨ q′."
    },
    {
      "ders": "13.2.3",
      "s": "E = {1, 2, 3, 4, 5} ve p(x): “x + 1 > 4” olduğuna göre doğruluk kümesi hangisidir?",
      "c": [
        "{4, 5}",
        "{3, 4, 5}",
        "{5}"
      ],
      "a": "x > 3 olan elemanlar 4 ve 5."
    },
    {
      "ders": "13.2.3",
      "s": "∃x ∈ ℕ, x + 7 = 3 önermesinin doğruluk değeri kaçtır?",
      "c": [
        "0",
        "1",
        "Belirlenemez"
      ],
      "a": "x = −4 bir doğal sayı değildir."
    },
    {
      "ders": "13.2.3",
      "s": "Aşağıdakilerden hangisinin doğruluk değeri 1'dir?",
      "c": [
        "∀x ∈ ℕ, x + 3 > 2",
        "∃x ∈ ℕ, x + 9 = 4",
        "∀x ∈ ℤ, x > −10"
      ],
      "a": "En küçük doğal sayı 0 için bile 3 > 2; −11 ikinci ∀'yi çürütür."
    },
    {
      "ders": "13.2.3",
      "s": "“Her öğrenci ödevini yaptı.” önermesinin değili hangisidir?",
      "c": [
        "Bazı öğrenciler ödevini yapmadı.",
        "Hiçbir öğrenci ödevini yapmadı.",
        "Bazı öğrenciler ödevini yaptı."
      ],
      "a": "∀ ↔ ∃ değişir ve hükmün değili alınır."
    },
    {
      "ders": "13.2.3",
      "s": "∃x ∈ ℤ, x < 4 önermesinin değili hangisidir?",
      "c": [
        "∀x ∈ ℤ, x ≥ 4",
        "∃x ∈ ℤ, x ≥ 4",
        "∀x ∈ ℤ, x > 4"
      ],
      "a": "∃ → ∀ ve < → ≥."
    },
    {
      "ders": "13.2.3",
      "s": "∀ işareti nasıl okunur?",
      "c": [
        "Her, bütün",
        "Bazı, en az bir",
        "Değil"
      ],
      "a": "∃ ise “bazı, en az bir” diye okunur."
    },
    {
      "ders": "13.2.3",
      "s": "E = {1, 2, 3, 4, 5, 6}, p(x): “x tektir”, q(x): “x > 2” olduğuna göre p(x) ∧ q(x) açık önermesinin doğruluk kümesi hangisidir?",
      "c": [
        "{3, 5}",
        "{1, 3, 5}",
        "{3, 4, 5, 6}"
      ],
      "a": "İkisini de sağlayanlar: tek ve 2'den büyük."
    },
    {
      "ders": "13.2.3",
      "s": "E = {0, 1, 2, 3, 4, 5} ve p(x): “3x − 1 > 8” olduğuna göre doğruluk kümesi hangisidir?",
      "c": [
        "{4, 5}",
        "{3, 4, 5}",
        "{5}"
      ],
      "a": "3x > 9, x > 3."
    },
    {
      "ders": "13.2.1",
      "s": "Aşağıdakilerden hangisi ne totoloji ne çelişkidir?",
      "c": [
        "p ∧ q",
        "p ∨ p′",
        "p ∧ p′"
      ],
      "a": "p ∧ q bazı satırlarda 1, bazılarında 0."
    },
    {
      "ders": "13.2.1",
      "s": "p, q ve r ile kurulan doğruluk tablosunda p sütununda kaç tane 1 bulunur?",
      "c": [
        "4",
        "3",
        "8"
      ],
      "a": "8 satırın ilk sütununun yarısı 1'dir."
    },
    {
      "ders": "13.2.1",
      "s": "q′ ⇒ p′ önermesine denk olan hangisidir?",
      "c": [
        "p ⇒ q",
        "q ⇒ p",
        "p′ ⇒ q′"
      ],
      "a": "Karşıt ters, önermeye denktir."
    },
    {
      "ders": "13.2.1",
      "s": "Denk iki önermenin arasına ⇔ konunca oluşan önerme nedir?",
      "c": [
        "Totoloji",
        "Çelişki",
        "Açık önerme"
      ],
      "a": "İki taraf her satırda aynı değeri alır."
    },
    {
      "ders": "13.2.1",
      "s": "q ∧ (p ∧ q′) önermesi için hangisi doğrudur?",
      "c": [
        "Çelişkidir.",
        "Totolojidir.",
        "Ne totoloji ne çelişkidir."
      ],
      "a": "İçinde q ∧ q′ ≡ 0 vardır."
    },
    {
      "ders": "13.2.2",
      "s": "(p ∨ q) ∧ (p ∨ r) önermesinin denki hangisidir?",
      "c": [
        "p ∨ (q ∧ r)",
        "p ∧ (q ∨ r)",
        "p ∨ q ∨ r"
      ],
      "a": "Ortak p dışarı alınır (dağılma)."
    },
    {
      "ders": "13.2.2",
      "s": "p′ ∨ (p′ ∧ q) önermesinin en sade hâli hangisidir?",
      "c": [
        "p′",
        "p′ ∧ q",
        "q"
      ],
      "a": "Yutma: p′, q'yu yutar."
    },
    {
      "ders": "13.2.2",
      "s": "(p ∨ q)′ ∨ p önermesinin en sade hâli hangisidir?",
      "c": [
        "p ∨ q′",
        "1",
        "p′ ∧ q′"
      ],
      "a": "(p′ ∧ q′) ∨ p ≡ (p′ ∨ p) ∧ (q′ ∨ p) ≡ p ∨ q′."
    },
    {
      "ders": "13.2.2",
      "s": "(p ∨ q) ∧ (p ∨ q′) önermesinin en sade hâli hangisidir?",
      "c": [
        "p",
        "q",
        "1"
      ],
      "a": "p ∨ (q ∧ q′) ≡ p ∨ 0 ≡ p."
    },
    {
      "ders": "13.2.2",
      "s": "(p′ ⇒ q)′ önermesinin denki hangisidir?",
      "c": [
        "p′ ∧ q′",
        "p ∧ q′",
        "p′ ∨ q′"
      ],
      "a": "Koşullunun değili: hipotez ∧ hükmün değili."
    },
    {
      "ders": "13.2.3",
      "s": "E = {1, 2, 3, 4, 5, 6, 7, 8} ve p(x): “x, 3'ün katıdır.” olduğuna göre doğruluk kümesi hangisidir?",
      "c": [
        "{3, 6}",
        "{3, 6, 9}",
        "{1, 3, 6}"
      ],
      "a": "E içinde 3'ün katları 3 ve 6."
    },
    {
      "ders": "13.2.3",
      "s": "Aşağıdakilerden hangisinin doğruluk değeri 0'dır?",
      "c": [
        "∃x ∈ ℤ, x² = 5",
        "∃x ∈ ℤ, x² = 4",
        "∀x ∈ ℕ, x ≥ 0"
      ],
      "a": "Karesi 5 olan tam sayı yoktur."
    },
    {
      "ders": "13.2.3",
      "s": "∀x ∈ ℤ, x + 2 ≠ 0 önermesinin değili hangisidir?",
      "c": [
        "∃x ∈ ℤ, x + 2 = 0",
        "∀x ∈ ℤ, x + 2 = 0",
        "∃x ∈ ℤ, x + 2 ≠ 0"
      ],
      "a": "∀ → ∃ ve ≠ → =."
    },
    {
      "ders": "13.2.3",
      "s": "“Bazı sayılar çifttir.” önermesinin değili hangisidir?",
      "c": [
        "Hiçbir sayı çift değildir.",
        "Bazı sayılar çift değildir.",
        "Bütün sayılar çifttir."
      ],
      "a": "Bazı … dır → Hiçbir … değildir."
    },
    {
      "ders": "13.2.3",
      "s": "∃ işareti nasıl okunur?",
      "c": [
        "Bazı, en az bir",
        "Her, bütün",
        "Ancak ve ancak"
      ],
      "a": "∀ ise “her, bütün” diye okunur."
    },
    {
      "ders": "13.2.3",
      "s": "∀x ∈ ℕ, x > 0 önermesini çürüten karşı örnek hangisidir?",
      "c": [
        "x = 0",
        "x = 1",
        "x = −1"
      ],
      "a": "0 bir doğal sayıdır ve 0 > 0 yanlıştır; −1 doğal sayı değil."
    }
  ],
  "yks-kume-1": [
    {
      "ders": "14.1.1",
      "s": "Aşağıdakilerden hangisi bir küme belirtir?",
      "c": [
        "Haftanın günleri",
        "Güzel şehirler",
        "Zeki öğrenciler"
      ],
      "a": "Haftanın günlerini herkes aynı sayar."
    },
    {
      "ders": "14.1.1",
      "s": "Aşağıdakilerden hangisi bir küme belirtmez?",
      "c": [
        "Kalabalık iller",
        "10'dan küçük doğal sayılar",
        "Türkiye'nin komşu ülkeleri"
      ],
      "a": "“Kalabalık” kişiye göre değişir."
    },
    {
      "ders": "14.1.1",
      "s": "A = {x | 2 ≤ x < 6, x ∈ ℕ} kümesinin eleman sayısı kaçtır?",
      "c": [
        "4",
        "5",
        "3"
      ],
      "a": "A = {2, 3, 4, 5}."
    },
    {
      "ders": "14.1.1",
      "s": "A = {3, 6, 9, …, 30} kümesinin eleman sayısı kaçtır?",
      "c": [
        "10",
        "9",
        "27"
      ],
      "a": "(30 − 3) ÷ 3 + 1 = 10."
    },
    {
      "ders": "14.1.1",
      "s": "KALEM kelimesinin harflerinden oluşan kümenin eleman sayısı kaçtır?",
      "c": [
        "5",
        "4",
        "6"
      ],
      "a": "{K, A, L, E, M}."
    },
    {
      "ders": "14.1.1",
      "s": "Aşağıdakilerden hangisi boş kümedir?",
      "c": [
        "2 ile 3 arasındaki tam sayılar",
        "{0}",
        "{∅}"
      ],
      "a": "2 ile 3 arasında tam sayı yoktur."
    },
    {
      "ders": "14.1.1",
      "s": "s({∅}) kaçtır?",
      "c": [
        "1",
        "0",
        "2"
      ],
      "a": "Kümenin bir elemanı var: ∅."
    },
    {
      "ders": "14.1.1",
      "s": "A = {a, {b, c}} kümesinin eleman sayısı kaçtır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "Elemanlar a ve {b, c}."
    },
    {
      "ders": "14.1.1",
      "s": "A = {x | −1 ≤ x ≤ 2, x ∈ ℤ} kümesinin eleman sayısı kaçtır?",
      "c": [
        "4",
        "3",
        "2"
      ],
      "a": "A = {−1, 0, 1, 2}."
    },
    {
      "ders": "14.1.1",
      "s": "{1, 2} ve {a, b} kümeleri için hangisi doğrudur?",
      "c": [
        "Denktir, eşit değildir.",
        "Eşittir.",
        "Ne eşit ne denktir."
      ],
      "a": "Eleman sayıları aynı, elemanları farklı."
    },
    {
      "ders": "14.1.1",
      "s": "Aşağıdakilerden hangisi sonsuz bir kümedir?",
      "c": [
        "Tek doğal sayılar",
        "{1, 2, 3, …, 500}",
        "∅"
      ],
      "a": "Tek doğal sayılar sayılarak bitirilemez."
    },
    {
      "ders": "14.1.2",
      "s": "4 elemanlı bir kümenin alt küme sayısı kaçtır?",
      "c": [
        "16",
        "8",
        "15"
      ],
      "a": "2⁴ = 16."
    },
    {
      "ders": "14.1.2",
      "s": "5 elemanlı bir kümenin öz alt küme sayısı kaçtır?",
      "c": [
        "31",
        "32",
        "25"
      ],
      "a": "2⁵ − 1 = 31."
    },
    {
      "ders": "14.1.2",
      "s": "Alt küme sayısı 64 olan kümenin eleman sayısı kaçtır?",
      "c": [
        "6",
        "8",
        "32"
      ],
      "a": "2⁶ = 64."
    },
    {
      "ders": "14.1.2",
      "s": "Öz alt küme sayısı 15 olan kümenin eleman sayısı kaçtır?",
      "c": [
        "4",
        "5",
        "3"
      ],
      "a": "2ⁿ − 1 = 15, 2ⁿ = 16."
    },
    {
      "ders": "14.1.2",
      "s": "C(6, 2) kaçtır?",
      "c": [
        "15",
        "12",
        "30"
      ],
      "a": "(6 · 5) ÷ (2 · 1) = 15."
    },
    {
      "ders": "14.1.2",
      "s": "C(8, 6) kaçtır?",
      "c": [
        "28",
        "56",
        "48"
      ],
      "a": "C(8, 6) = C(8, 2) = (8 · 7) ÷ 2 = 28."
    },
    {
      "ders": "14.1.2",
      "s": "5 elemanlı bir kümenin 3 elemanlı alt küme sayısı kaçtır?",
      "c": [
        "10",
        "15",
        "8"
      ],
      "a": "C(5, 3) = 10."
    },
    {
      "ders": "14.1.2",
      "s": "A = {1, 2, 3} için hangisi doğrudur?",
      "c": [
        "{1} ⊂ A",
        "{1} ∈ A",
        "1 ⊂ A"
      ],
      "a": "Kümenin yanına ⊂, elemanın yanına ∈ gelir."
    },
    {
      "ders": "14.1.2",
      "s": "{a, b, c, d, e} kümesinin alt kümelerinin kaçında a bulunur?",
      "c": [
        "16",
        "32",
        "8"
      ],
      "a": "Kalan 4 eleman için 2⁴ = 16."
    },
    {
      "ders": "14.1.2",
      "s": "{1, 2, 3, 4, 5, 6, 7} kümesinin alt kümelerinin kaçında 1 ve 2 bulunur?",
      "c": [
        "32",
        "64",
        "16"
      ],
      "a": "Kalan 5 eleman için 2⁵ = 32."
    },
    {
      "ders": "14.1.2",
      "s": "{a, b, c, d, e, f} kümesinin 3 elemanlı alt kümelerinin kaçında a bulunur?",
      "c": [
        "10",
        "20",
        "15"
      ],
      "a": "a kutuda; 5 elemandan 2: C(5, 2) = 10."
    },
    {
      "ders": "14.1.2",
      "s": "5 elemanlı bir kümenin en çok 1 elemanlı alt küme sayısı kaçtır?",
      "c": [
        "6",
        "5",
        "1"
      ],
      "a": "C(5, 0) + C(5, 1) = 1 + 5 = 6."
    },
    {
      "ders": "14.1.1",
      "s": "A = {7, 8, 9, …, 40} kümesinin eleman sayısı kaçtır?",
      "c": [
        "34",
        "33",
        "40"
      ],
      "a": "(40 − 7) ÷ 1 + 1 = 34."
    },
    {
      "ders": "14.1.1",
      "s": "“a ∉ A” ifadesi nasıl okunur?",
      "c": [
        "a, A kümesinin elemanı değildir.",
        "a, A kümesinin alt kümesidir.",
        "A, a'nın elemanıdır."
      ],
      "a": "∉: elemanı değildir."
    }
  ],
  "yks-kume-2": [
    {
      "ders": "14.2.1",
      "s": "A = {1, 2, 3}, B = {3, 4} olduğuna göre A ∪ B kümesi hangisidir?",
      "c": [
        "{1, 2, 3, 4}",
        "{3}",
        "{1, 2, 4}"
      ],
      "a": "En az birinde olanlar; 3 bir kez yazılır."
    },
    {
      "ders": "14.2.1",
      "s": "A = {a, b, c}, B = {b, c, d} olduğuna göre A ∩ B kümesi hangisidir?",
      "c": [
        "{b, c}",
        "{a, d}",
        "{a, b, c, d}"
      ],
      "a": "İki kümede birden olanlar."
    },
    {
      "ders": "14.2.1",
      "s": "s(A) = 8, s(B) = 6, s(A ∩ B) = 2 olduğuna göre s(A ∪ B) kaçtır?",
      "c": [
        "12",
        "14",
        "10"
      ],
      "a": "8 + 6 − 2 = 12."
    },
    {
      "ders": "14.2.1",
      "s": "s(A ∪ B) = 15, s(A) = 9, s(B) = 10 olduğuna göre s(A ∩ B) kaçtır?",
      "c": [
        "4",
        "6",
        "5"
      ],
      "a": "9 + 10 − 15 = 4."
    },
    {
      "ders": "14.2.1",
      "s": "A ⊂ B olduğuna göre A ∩ B neye eşittir?",
      "c": [
        "A",
        "B",
        "∅"
      ],
      "a": "Küçük küme büyüğün içinde: A ∩ B = A."
    },
    {
      "ders": "14.2.1",
      "s": "A ∪ E neye eşittir?",
      "c": [
        "E",
        "A",
        "∅"
      ],
      "a": "Evrensel küme her kümeyi içine alır."
    },
    {
      "ders": "14.2.1",
      "s": "A ile B ayrık kümeler, s(A) = 4, s(B) = 5 olduğuna göre s(A ∪ B) kaçtır?",
      "c": [
        "9",
        "1",
        "20"
      ],
      "a": "Ortak eleman yok: 4 + 5 = 9."
    },
    {
      "ders": "14.2.1",
      "s": "Ortak elemanı olmayan iki kümeye ne denir?",
      "c": [
        "Ayrık kümeler",
        "Denk kümeler",
        "Eşit kümeler"
      ],
      "a": "Ayrık kümelerde A ∩ B = ∅."
    },
    {
      "ders": "14.2.2",
      "s": "A = {1, 2, 3, 4}, B = {3, 4, 5} olduğuna göre A \\ B kümesi hangisidir?",
      "c": [
        "{1, 2}",
        "{5}",
        "{3, 4}"
      ],
      "a": "A'da olup B'de olmayanlar."
    },
    {
      "ders": "14.2.2",
      "s": "A = {1, 2, 3, 4}, B = {3, 4, 5} olduğuna göre B \\ A kümesi hangisidir?",
      "c": [
        "{5}",
        "{1, 2}",
        "{1, 2, 5}"
      ],
      "a": "B'de olup A'da olmayanlar."
    },
    {
      "ders": "14.2.2",
      "s": "s(A) = 10, s(A ∩ B) = 4 olduğuna göre s(A \\ B) kaçtır?",
      "c": [
        "6",
        "14",
        "4"
      ],
      "a": "10 − 4 = 6."
    },
    {
      "ders": "14.2.2",
      "s": "E = {1, 2, 3, 4, 5}, A = {1, 2} olduğuna göre A′ kümesi hangisidir?",
      "c": [
        "{3, 4, 5}",
        "{1, 2}",
        "∅"
      ],
      "a": "E'de olup A'da olmayanlar."
    },
    {
      "ders": "14.2.2",
      "s": "s(E) = 20, s(A) = 7 olduğuna göre s(A′) kaçtır?",
      "c": [
        "13",
        "27",
        "7"
      ],
      "a": "20 − 7 = 13."
    },
    {
      "ders": "14.2.2",
      "s": "(A ∪ B)′ ifadesi neye eşittir?",
      "c": [
        "A′ ∩ B′",
        "A′ ∪ B′",
        "A ∩ B"
      ],
      "a": "De Morgan: ∪ ∩ olur, her kümeye ′."
    },
    {
      "ders": "14.2.2",
      "s": "A ∩ A′ neye eşittir?",
      "c": [
        "∅",
        "E",
        "A"
      ],
      "a": "Bir eleman hem A'da hem dışında olamaz."
    },
    {
      "ders": "14.2.2",
      "s": "A \\ B hangisine eşittir?",
      "c": [
        "A ∩ B′",
        "A′ ∩ B",
        "A ∪ B′"
      ],
      "a": "A'da olup B'de olmamak: A ve B′."
    },
    {
      "ders": "14.2.3",
      "s": "İngilizce bilen 15, Almanca bilen 10, ikisini de bilen 4 kişidir. Yalnız İngilizce bilen kaç kişidir?",
      "c": [
        "11",
        "15",
        "6"
      ],
      "a": "15 − 4 = 11."
    },
    {
      "ders": "14.2.3",
      "s": "30 kişilik bir sınıfta A dilini bilen 14, B dilini bilen 12, ikisini de bilen 5 kişidir. Hiçbirini bilmeyen kaç kişidir?",
      "c": [
        "9",
        "4",
        "21"
      ],
      "a": "İçeride 14 + 12 − 5 = 21; 30 − 21 = 9."
    },
    {
      "ders": "14.2.3",
      "s": "A dilini bilen 12, B dilini bilen 9, en az birini bilen 17 kişidir. İkisini de bilen kaç kişidir?",
      "c": [
        "4",
        "5",
        "3"
      ],
      "a": "12 + 9 − 17 = 4."
    },
    {
      "ders": "14.2.3",
      "s": "İngilizce bilen 20, Fransızca bilen 11, ikisini de bilen 6 kişidir. Yalnız bir dil bilen kaç kişidir?",
      "c": [
        "19",
        "25",
        "31"
      ],
      "a": "14 + 5 = 19."
    },
    {
      "ders": "14.2.3",
      "s": "En az bir dil bilen 25 kişiden 5'i iki dili, 12'si yalnız A dilini biliyor. Yalnız B dilini bilen kaç kişidir?",
      "c": [
        "8",
        "13",
        "20"
      ],
      "a": "25 − 12 − 5 = 8."
    },
    {
      "ders": "14.2.3",
      "s": "40 kişilik bir sınıfta futbol oynayan 28, basketbol oynayan 20 kişidir. İkisini de oynayan en az kaç kişidir?",
      "c": [
        "8",
        "20",
        "12"
      ],
      "a": "28 + 20 − 40 = 8."
    },
    {
      "ders": "14.2.3",
      "s": "40 kişilik bir sınıfta futbol oynayan 28, basketbol oynayan 20 kişidir. İkisini de oynayan en çok kaç kişidir?",
      "c": [
        "20",
        "28",
        "8"
      ],
      "a": "Ortak en çok küçük kümenin eleman sayısıdır."
    },
    {
      "ders": "14.2.3",
      "s": "Öğrencilerin %60'ı A dilini, %50'si B dilini, %30'u ikisini de biliyor. Hiçbirini bilmeyenler yüzde kaçtır?",
      "c": [
        "20",
        "10",
        "30"
      ],
      "a": "60 + 50 − 30 = 80; 100 − 80 = 20."
    },
    {
      "ders": "14.2.4",
      "s": "Üç kümeli Venn şemasında kaç bölge vardır?",
      "c": [
        "8",
        "7",
        "6"
      ],
      "a": "7 bölge daireler içinde, 1 bölge dışarıda."
    },
    {
      "ders": "14.2.4",
      "s": "Üç kümede birden 2, A ∩ B'de 6 eleman vardır. Yalnız A ve B'de olan kaç eleman vardır?",
      "c": [
        "4",
        "6",
        "8"
      ],
      "a": "6 − 2 = 4; ortayı çıkar."
    },
    {
      "ders": "14.2.4",
      "s": "s(A) = 9, s(B) = 8, s(C) = 7, s(A ∩ B) = 3, s(A ∩ C) = 2, s(B ∩ C) = 4, s(A ∩ B ∩ C) = 1 olduğuna göre s(A ∪ B ∪ C) kaçtır?",
      "c": [
        "16",
        "15",
        "24"
      ],
      "a": "9 + 8 + 7 − 3 − 2 − 4 + 1 = 16."
    },
    {
      "ders": "14.2.4",
      "s": "Yalnız iki kümede 5, üç kümede birden 2 eleman vardır. En az iki kümede kaç eleman vardır?",
      "c": [
        "7",
        "5",
        "3"
      ],
      "a": "En az iki = yalnız iki + üçü."
    },
    {
      "ders": "14.2.4",
      "s": "Yalnız bir kulübe giden 20, yalnız iki kulübe giden 6, üçüne giden 2, hiçbirine gitmeyen 4 kişidir. Toplam kaç kişi vardır?",
      "c": [
        "32",
        "28",
        "30"
      ],
      "a": "Her kişi tek bölgede: 20 + 6 + 2 + 4."
    },
    {
      "ders": "14.2.4",
      "s": "Üç kümeli şemada doldurma sırası hangisidir?",
      "c": [
        "Orta → ikililer → yalnızlar → dışarı",
        "Dışarı → yalnızlar → orta",
        "Yalnızlar → orta → dışarı"
      ],
      "a": "İçten dışa doldurulur."
    },
    {
      "ders": "14.2.4",
      "s": "s(A) = 15; A'ya ait yalnız iki kümedeki bölgelerde 3 ve 4, ortada 2 eleman vardır. Yalnız A'da kaç eleman vardır?",
      "c": [
        "6",
        "8",
        "10"
      ],
      "a": "15 − 3 − 4 − 2 = 6."
    },
    {
      "ders": "14.2.4",
      "s": "Herkesin en az birini bildiği 30 kişilik grupta s(A) + s(B) + s(C) = 40, ikili kesişimlerin toplamı 13'tür. Üçünü de bilen kaç kişidir?",
      "c": [
        "3",
        "13",
        "10"
      ],
      "a": "30 = 40 − 13 + x, x = 3."
    },
    {
      "ders": "14.2.1",
      "s": "A = {7, 9}, B = {8, 10} olduğuna göre A ∩ B kümesi hangisidir?",
      "c": [
        "∅",
        "{7, 8, 9, 10}",
        "{7}"
      ],
      "a": "Ortak eleman yok; kümeler ayrık."
    },
    {
      "ders": "14.2.1",
      "s": "s(A) = 2 · s(B), s(A ∩ B) = 5, s(A ∪ B) = 25 olduğuna göre s(B) kaçtır?",
      "c": [
        "10",
        "20",
        "15"
      ],
      "a": "25 = 2k + k − 5, k = 10."
    },
    {
      "ders": "14.2.1",
      "s": "A ⊂ B, s(A) = 6, s(B) = 10 olduğuna göre s(A ∪ B) kaçtır?",
      "c": [
        "10",
        "16",
        "6"
      ],
      "a": "A ⊂ B ise A ∪ B = B."
    },
    {
      "ders": "14.2.1",
      "s": "A ∩ E neye eşittir?",
      "c": [
        "A",
        "E",
        "∅"
      ],
      "a": "A'nın her elemanı E'de var."
    },
    {
      "ders": "14.2.1",
      "s": "A = {a, b}, B = {b, c} olduğuna göre s(A ∪ B) kaçtır?",
      "c": [
        "3",
        "4",
        "1"
      ],
      "a": "A ∪ B = {a, b, c}."
    },
    {
      "ders": "14.2.2",
      "s": "s(B) = 12, s(A ∩ B) = 5 olduğuna göre s(B \\ A) kaçtır?",
      "c": [
        "7",
        "17",
        "5"
      ],
      "a": "12 − 5 = 7."
    },
    {
      "ders": "14.2.2",
      "s": "E = {1, 2, 3, 4, 5, 6}, B = {2, 4, 6} olduğuna göre B′ kümesi hangisidir?",
      "c": [
        "{1, 3, 5}",
        "{2, 4, 6}",
        "{1, 2, 3, 4, 5, 6}"
      ],
      "a": "E'de olup B'de olmayanlar."
    },
    {
      "ders": "14.2.2",
      "s": "s(E) = 30, s(A ∪ B) = 21 olduğuna göre s(A′ ∩ B′) kaçtır?",
      "c": [
        "9",
        "21",
        "51"
      ],
      "a": "A′ ∩ B′ = (A ∪ B)′; 30 − 21 = 9."
    },
    {
      "ders": "14.2.2",
      "s": "(A′ ∩ B)′ ifadesi neye eşittir?",
      "c": [
        "A ∪ B′",
        "A′ ∪ B",
        "A ∩ B′"
      ],
      "a": "De Morgan: (A′)′ ∪ B′ = A ∪ B′."
    },
    {
      "ders": "14.2.2",
      "s": "s(A \\ B) = 5, s(B \\ A) = 3, s(A ∩ B) = 2 olduğuna göre s(A ∪ B) kaçtır?",
      "c": [
        "10",
        "8",
        "12"
      ],
      "a": "Üç parçanın toplamı: 5 + 3 + 2."
    },
    {
      "ders": "14.2.3",
      "s": "25 kişilik bir sınıfta resim yapan 12, müzik yapan 9, ikisini de yapan 3 kişidir. Hiçbirini yapmayan kaç kişidir?",
      "c": [
        "7",
        "4",
        "10"
      ],
      "a": "İçeride 12 + 9 − 3 = 18; 25 − 18 = 7."
    },
    {
      "ders": "14.2.3",
      "s": "Çay sevenlerin sayısı kahve sevenlerin 2 katıdır. İkisini de seven 5, en az birini seven 28 kişidir. Kahve seven kaç kişidir?",
      "c": [
        "11",
        "22",
        "9"
      ],
      "a": "28 = 2k + k − 5, k = 11."
    },
    {
      "ders": "14.2.3",
      "s": "50 kişilik bir grupta hiç spor yapmayan 10, yalnız yüzme yapan 18, yalnız koşu yapan 14 kişidir. İkisini de yapan kaç kişidir?",
      "c": [
        "8",
        "22",
        "32"
      ],
      "a": "18 + x + 14 + 10 = 50."
    },
    {
      "ders": "14.2.3",
      "s": "35 kişilik bir sınıfta İngilizce bilen 20, Almanca bilen 14, ikisini de bilen 8 kişidir. En çok birini bilen kaç kişidir?",
      "c": [
        "27",
        "18",
        "9"
      ],
      "a": "Ortak dışındaki her yer: 35 − 8 = 27."
    },
    {
      "ders": "14.2.3",
      "s": "30 kişilik bir sınıfta A kitabını okuyan 16, B kitabını okuyan 21 kişidir. İkisini de okuyan en az kaç kişidir?",
      "c": [
        "7",
        "16",
        "5"
      ],
      "a": "16 + 21 − 30 = 7."
    },
    {
      "ders": "14.2.4",
      "s": "s(A) = 11, s(B) = 12, s(C) = 8, s(A ∩ B) = 4, s(A ∩ C) = 3, s(B ∩ C) = 5, s(A ∩ B ∩ C) = 2 olduğuna göre s(A ∪ B ∪ C) kaçtır?",
      "c": [
        "21",
        "19",
        "17"
      ],
      "a": "31 − 12 + 2 = 21."
    },
    {
      "ders": "14.2.4",
      "s": "Üç kümede birden 3, A ∩ C'de 8 eleman vardır. Yalnız A ve C'de olan kaç eleman vardır?",
      "c": [
        "5",
        "8",
        "11"
      ],
      "a": "8 − 3 = 5."
    },
    {
      "ders": "14.2.4",
      "s": "Yalnız bir dili bilen 15, yalnız iki dili bilen 6, üç dili bilen 4 kişidir. En az bir dil bilen kaç kişidir?",
      "c": [
        "25",
        "21",
        "19"
      ],
      "a": "15 + 6 + 4 = 25."
    },
    {
      "ders": "14.2.4",
      "s": "Kitap okuyan 18 kişiden 6'sı kitap ve dergi, 5'i kitap ve gazete okuyor; 3'ü üçünü de okuyor. Yalnız kitap okuyan kaç kişidir?",
      "c": [
        "10",
        "7",
        "4"
      ],
      "a": "İkililer 3 ve 2; 18 − 3 − 2 − 3 = 10."
    },
    {
      "ders": "14.2.4",
      "s": "Üç kümeli şemada “yalnız iki kümede” bulunan kaç bölge vardır?",
      "c": [
        "3",
        "2",
        "4"
      ],
      "a": "A ∩ B, A ∩ C, B ∩ C'nin ortası dışındaki parçaları."
    }
  ]
};
  var dy = {
  "yks-pozneg": [
    [
      "2.2.1",
      "0 pozitif bir sayıdır.",
      false,
      "0 ne pozitif ne negatiftir."
    ],
    [
      "2.2.1",
      "Pozitif olmayan en büyük tam sayı −1'dir.",
      false,
      "Pozitif olmayan en büyük tam sayı 0'dır."
    ],
    [
      "2.2.1",
      "a < 0 ise −a pozitiftir.",
      true
    ],
    [
      "2.2.1",
      "Her x reel sayısı için x² > 0'dır.",
      false,
      "x² ≥ 0'dır; x = 0 iken x² = 0."
    ],
    [
      "2.2.1",
      "a < 0 ise a³ < 0'dır.",
      true
    ],
    [
      "2.2.1",
      "a · b > 0 ise a ile b aynı işaretlidir.",
      true
    ],
    [
      "2.2.1",
      "a² · b ≤ 0 ise b ≤ 0 kesinlikle doğrudur.",
      false,
      "a = 0 iken b pozitif de olabilir: 0² · 5 = 0."
    ],
    [
      "2.2.1",
      "Farklı işaretli iki sayının toplamında 0'a daha uzak olanın işareti kazanır.",
      true
    ],
    [
      "2.2.1",
      "a · b = 0 ise a ile b'nin ikisi de 0'dır.",
      false,
      "a = 0 ya da b = 0'dır; biri 0 olması yeter."
    ],
    [
      "2.2.1",
      "a : b yazılmışsa b ≠ 0'dır.",
      true
    ],
    [
      "2.2.1",
      "−a her zaman negatiftir.",
      false,
      "a < 0 ise −a > 0'dır: a = −3 ise −a = 3."
    ]
  ],
  "yks-grafikprob": [
    [
      "12.12.1",
      "Sütun grafiğinde önce dikey eksendeki ölçek okunur.",
      true
    ],
    [
      "12.12.1",
      "Değişim yüzdesi, değişim yeni değere bölünerek bulunur.",
      false,
      "Değişim eski (önceki) değere bölünür."
    ],
    [
      "12.12.1",
      "Çizgi grafiğinde yatay çizgi değişim olmadığını gösterir.",
      true
    ],
    [
      "12.12.1",
      "İki çizgi grafiğinin kesiştiği yerde iki değer eşittir.",
      true
    ],
    [
      "12.12.1",
      "Çift sütun grafiğinde lejanta bakmaya gerek yoktur.",
      false,
      "Önce lejanta bakılır; her renk ayrı şeyi gösterir."
    ],
    [
      "12.12.1",
      "Çizgi grafiğinde çizgi aşağı iniyorsa değer artıyordur.",
      false,
      "Çizgi iniyorsa değer azalıyordur."
    ],
    [
      "12.12.1",
      "Bir değer 20'den 30'a çıkarsa artış %50'dir.",
      true
    ],
    [
      "12.12.2",
      "Daire grafiğinde dilimlerin açıları toplamı 360°'dir.",
      true
    ],
    [
      "12.12.2",
      "Daire grafiğinde %1'lik dilim 3,6°'dir.",
      true
    ],
    [
      "12.12.2",
      "Daire grafiğinde %50'lik dilim 90°'dir.",
      false,
      "%50'lik dilim 180°'dir (yarım daire)."
    ],
    [
      "12.12.2",
      "Dilimdeki miktar = toplam · açı/360 ile bulunur.",
      true
    ],
    [
      "12.12.2",
      "Sütundan daireye geçerken önce sütunların toplamı bulunur.",
      true
    ],
    [
      "12.12.2",
      "Toplam 90 kişi ise 1 kişi 3°'lik açıya karşılık gelir.",
      false,
      "360 : 90 = 4°'dir."
    ],
    [
      "12.12.2",
      "Aynı daire grafiğinde 120°'lik dilim, 60°'lik dilimin 2 katı kadar kişi gösterir.",
      true
    ],
    [
      "12.12.3",
      "Yol–zaman grafiğinde daha dik çizgi daha hızlı aracı gösterir.",
      true
    ],
    [
      "12.12.3",
      "Yol–zaman grafiğinde yatay çizgi aracın durduğunu gösterir.",
      true
    ],
    [
      "12.12.3",
      "Uzaklık grafiğinde inen çizgi aracın yavaşladığını gösterir.",
      false,
      "İnen çizgi aracın geri döndüğünü gösterir; hız diklikten bulunur."
    ],
    [
      "12.12.3",
      "Ortalama hız hesabında mola süresi toplam zamana katılmaz.",
      false,
      "Mola da toplam süreye girer."
    ],
    [
      "12.12.3",
      "Hız, yol farkının zaman farkına bölümüdür.",
      true
    ],
    [
      "12.12.3",
      "A'ya uzaklık grafiğinde iki çizginin kesiştiği anda araçlar aynı yerdedir.",
      true
    ],
    [
      "12.12.3",
      "Birbirine doğru giden iki araç arasındaki yol her saat hızların farkı kadar kapanır.",
      false,
      "Hızların toplamı kadar kapanır."
    ],
    [
      "12.12.3",
      "Aynı anda iki çizgi arasındaki dikey uzaklık, araçların arasındaki yoldur.",
      true
    ],
    [
      "12.12.4",
      "Havuz grafiğinde daha dik çizgi daha hızlı dolmayı gösterir.",
      true
    ],
    [
      "12.12.4",
      "Havuz grafiğinde inen çizgi havuzun boşaldığını gösterir.",
      true
    ],
    [
      "12.12.4",
      "Ücret doğrusunun dikey ekseni kestiği değer km başına ücrettir.",
      false,
      "Bu değer sabit (açılış) ücrettir; km başına ücret dikliktir."
    ],
    [
      "12.12.4",
      "Kâr, gelir ile maliyet arasındaki farktır.",
      true
    ],
    [
      "12.12.4",
      "Gelir çizgisi maliyet çizgisinin altındaysa kâr edilir.",
      false,
      "Gelir altta ise zarar edilir."
    ],
    [
      "12.12.4",
      "Gelir ve maliyet çizgilerinin kesiştiği yerde ne kâr ne zarar vardır.",
      true
    ],
    [
      "12.12.4",
      "İki musluk birlikte saatte 150 L, birinci musluk 60 L akıtıyorsa ikinci musluk saatte 90 L akıtır.",
      true
    ],
    [
      "12.12.4",
      "İki tarife çizgisinin kesiştiği miktarda iki ücret eşittir.",
      true
    ]
  ],
  "yks-mantik-1": [
    [
      "13.1.1",
      "Yanlış olan bir ifade önerme olamaz.",
      false,
      "doğrusu: Yanlış olduğu kesin olan ifade de önermedir."
    ],
    [
      "13.1.1",
      "“a < b” önermesinin değili “a > b” önermesidir.",
      false,
      "doğrusu: değili a ≥ b'dir."
    ],
    [
      "13.1.1",
      "Her p önermesi için (p′)′ ≡ p'dir.",
      true
    ],
    [
      "13.1.1",
      "“Saat kaç?” ifadesi bir önermedir.",
      false,
      "doğrusu: Soru cümlesi önerme değildir."
    ],
    [
      "13.1.2",
      "p ∧ q önermesi yalnız iki önerme de doğruyken doğrudur.",
      true
    ],
    [
      "13.1.2",
      "p ≡ 1 ve q ≡ 1 ise p ⊻ q ≡ 1'dir.",
      false,
      "doğrusu: Değerler aynı olduğu için p ⊻ q ≡ 0."
    ],
    [
      "13.1.2",
      "p ∨ 0 ≡ p'dir.",
      true
    ],
    [
      "13.1.2",
      "İki önermeyle kurulan doğruluk tablosu 4 satırdır.",
      true
    ],
    [
      "13.1.3",
      "0 ⇒ 0 ≡ 1'dir.",
      true
    ],
    [
      "13.1.3",
      "p ⇒ q önermesi karşıtı olan q ⇒ p önermesine denktir.",
      false,
      "doğrusu: Denk olan karşıt terstir: q′ ⇒ p′."
    ],
    [
      "13.1.3",
      "p ⇔ q önermesi iki önermenin değeri aynıyken doğrudur.",
      true
    ],
    [
      "13.1.3",
      "p ⇒ q ≡ 1 verilirse p ve q'nun değerleri tek türlü bulunur.",
      false,
      "doğrusu: Üç ihtimal vardır; bilgi veren durum p ⇒ q ≡ 0'dır."
    ],
    [
      "13.1.1",
      "“Bu film çok güzel.” ifadesi bir önermedir.",
      false,
      "doğrusu: Kişiye göre değiştiği için önerme değildir."
    ],
    [
      "13.1.1",
      "Bir önerme yanlışsa değili doğrudur.",
      true
    ],
    [
      "13.1.1",
      "“5 ≥ 2” önermesinin değili “5 < 2” önermesidir.",
      true
    ],
    [
      "13.1.1",
      "“2 + 3 = 6” ifadesi bir önermedir.",
      true
    ],
    [
      "13.1.2",
      "p ∨ q önermesi en az biri doğruysa doğrudur.",
      true
    ],
    [
      "13.1.2",
      "p ⊻ p ≡ p'dir.",
      false,
      "doğrusu: p ⊻ p ≡ 0."
    ],
    [
      "13.1.2",
      "p ∧ p′ ≡ 0'dır.",
      true
    ],
    [
      "13.1.3",
      "p ⇒ 1 ≡ 1'dir.",
      true
    ],
    [
      "13.1.3",
      "p ⇒ q önermesinin tersi p′ ⇒ q′ önermesidir.",
      true
    ],
    [
      "13.1.3",
      "p ⇒ 0 ≡ p'dir.",
      false,
      "doğrusu: p ⇒ 0 ≡ p′."
    ],
    [
      "13.1.3",
      "p ⊻ q ≡ (p ⇔ q)′'dür.",
      true
    ]
  ],
  "yks-mantik-2": [
    [
      "13.2.1",
      "4 farklı önermeyle kurulan doğruluk tablosu 8 satırdır.",
      false,
      "doğrusu: 2⁴ = 16 satırdır."
    ],
    [
      "13.2.1",
      "Bütün durumlarda 0 olan bileşik önermeye çelişki denir.",
      true
    ],
    [
      "13.2.1",
      "Son sütununda birkaç satırı 1 olan önerme totolojidir.",
      false,
      "doğrusu: Totoloji için son sütunun hepsi 1 olmalıdır."
    ],
    [
      "13.2.1",
      "p ⇒ p bir totolojidir.",
      true
    ],
    [
      "13.2.2",
      "(p ∧ q)′ ≡ p′ ∧ q′'dür.",
      false,
      "doğrusu: (p ∧ q)′ ≡ p′ ∨ q′; bağlaç da değişir."
    ],
    [
      "13.2.2",
      "p ∨ (p ∧ q) ≡ p'dir.",
      true
    ],
    [
      "13.2.2",
      "∨ bağlacında değişme özelliği vardır.",
      true
    ],
    [
      "13.2.3",
      "∀ önermesini çürütmek için tek bir karşı örnek yeter.",
      true
    ],
    [
      "13.2.3",
      "“Her çocuk dondurma sever.” önermesinin değili “Hiçbir çocuk dondurma sevmez.” önermesidir.",
      false,
      "doğrusu: Değili “Bazı çocuklar dondurma sevmez.” olur."
    ],
    [
      "13.2.3",
      "Açık önermenin doğruluk değeri, değişkenin aldığı değere göre değişir.",
      true
    ],
    [
      "13.2.1",
      "Totoloji olan önermenin tablosunda son sütunun hepsi 1'dir.",
      true
    ],
    [
      "13.2.1",
      "p ∨ q bir totolojidir.",
      false,
      "doğrusu: p ≡ q ≡ 0 iken 0 olur; ne totoloji ne çelişki."
    ],
    [
      "13.2.1",
      "Doğruluk tablosunda son önerme sütunu bir 1 bir 0 diye gider.",
      true
    ],
    [
      "13.2.1",
      "Son sütunları aynı olan iki bileşik önerme denktir.",
      true
    ],
    [
      "13.2.2",
      "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)'dir.",
      true
    ],
    [
      "13.2.2",
      "(p ⇒ q)′ ≡ p′ ⇒ q′'dür.",
      false,
      "doğrusu: (p ⇒ q)′ ≡ p ∧ q′."
    ],
    [
      "13.2.2",
      "⇔ bağlacında değişme özelliği vardır.",
      true
    ],
    [
      "13.2.2",
      "(p ∨ q)′ ≡ p′ ∨ q′'dür.",
      false,
      "doğrusu: (p ∨ q)′ ≡ p′ ∧ q′."
    ],
    [
      "13.2.2",
      "p ∧ (p ∨ q) ≡ p ∧ q'dur.",
      false,
      "doğrusu: Yutma ile p ∧ (p ∨ q) ≡ p."
    ],
    [
      "13.2.3",
      "∃ önermesini doğrulamak için tek bir örnek yeter.",
      true
    ],
    [
      "13.2.3",
      "(∃x, p(x))′ ≡ ∀x, p′(x)'tir.",
      true
    ],
    [
      "13.2.3",
      "Niceleyicili önermenin değili alınırken yalnız niceleyici değişir.",
      false,
      "doğrusu: Niceleyici değişir ve hükmün de değili alınır."
    ],
    [
      "13.2.3",
      "∀x ∈ ℤ, x² > 0 önermesi doğrudur.",
      false,
      "doğrusu: x = 0 için 0 > 0 yanlış; önerme yanlıştır."
    ],
    [
      "13.2.3",
      "Açık önermeyi doğru yapan değerlerin kümesine doğruluk kümesi denir.",
      true
    ]
  ],
  "yks-kume-1": [
    [
      "14.1.1",
      "{1, 2, 2, 3} kümesinin eleman sayısı 4'tür.",
      false,
      "doğrusu: Aynı eleman bir kez sayılır; 3'tür."
    ],
    [
      "14.1.1",
      "{1, 2, 3} = {3, 1, 2} eşitliği doğrudur.",
      true
    ],
    [
      "14.1.1",
      "{0} boş kümedir.",
      false,
      "doğrusu: Elemanı 0 olan bir elemanlı kümedir."
    ],
    [
      "14.1.1",
      "Eşit kümeler denktir.",
      true
    ],
    [
      "14.1.1",
      "Çift doğal sayılar kümesi sonlu bir kümedir.",
      false,
      "doğrusu: Sonsuz bir kümedir."
    ],
    [
      "14.1.1",
      "s({0, ∅}) = 1'dir.",
      false,
      "doğrusu: Elemanlar 0 ve ∅; s = 2."
    ],
    [
      "14.1.2",
      "Boş küme her kümenin alt kümesidir.",
      true
    ],
    [
      "14.1.2",
      "Her küme kendisinin öz alt kümesidir.",
      false,
      "doğrusu: Öz alt kümelere kümenin kendisi girmez."
    ],
    [
      "14.1.2",
      "C(7, 7) = 1'dir.",
      true
    ],
    [
      "14.1.2",
      "3 elemanlı bir kümenin 8 öz alt kümesi vardır.",
      false,
      "doğrusu: 2³ − 1 = 7 öz alt kümesi vardır."
    ],
    [
      "14.1.2",
      "Boş kümenin alt küme sayısı 1'dir.",
      true
    ],
    [
      "14.1.2",
      "1 ⊂ {1, 2} yazımı doğrudur.",
      false,
      "doğrusu: 1 bir elemandır: 1 ∈ {1, 2}."
    ],
    [
      "14.1.2",
      "Konuşulan her küme evrensel kümenin alt kümesidir.",
      true
    ],
    [
      "14.1.1",
      "Boş küme ∅ ya da { } ile gösterilir.",
      true
    ],
    [
      "14.1.1",
      "{∅} boş kümedir.",
      false,
      "doğrusu: Bir elemanı (∅) vardır."
    ]
  ],
  "yks-kume-2": [
    [
      "14.2.1",
      "A ∩ ∅ = ∅'dir.",
      true
    ],
    [
      "14.2.1",
      "Birleşimde ortak elemanlar iki kez yazılır.",
      false,
      "doğrusu: Ortak elemanlar bir kez yazılır."
    ],
    [
      "14.2.1",
      "x ∈ A ∪ B, “x ∈ A veya x ∈ B” demektir.",
      true
    ],
    [
      "14.2.1",
      "A ∪ ∅ = ∅'dir.",
      false,
      "doğrusu: A ∪ ∅ = A."
    ],
    [
      "14.2.1",
      "A ∩ B = B ∩ A'dır.",
      true
    ],
    [
      "14.2.2",
      "A \\ B ile B \\ A her zaman eşittir.",
      false,
      "doğrusu: Fark işleminde sıra önemlidir."
    ],
    [
      "14.2.2",
      "(A′)′ = A'dır.",
      true
    ],
    [
      "14.2.2",
      "A ∪ A′ = E'dir.",
      true
    ],
    [
      "14.2.2",
      "E′ = E'dir.",
      false,
      "doğrusu: E′ = ∅."
    ],
    [
      "14.2.2",
      "(A ∩ B)′ = A′ ∪ B′'dür.",
      true
    ],
    [
      "14.2.3",
      "“İngilizce bilen 20 kişi” sayısı, yalnız İngilizce bilenlerin sayısıdır.",
      false,
      "doğrusu: 20, dairenin tamamıdır; ikisini bilenler de içindedir."
    ],
    [
      "14.2.3",
      "Küme problemlerinde şemaya önce ortak bölge yazılır.",
      true
    ],
    [
      "14.2.3",
      "“En az birini bilen” iki dairenin birleşimidir.",
      true
    ],
    [
      "14.2.3",
      "“En çok birini bilen” hiçbirini bilmeyenleri de içerir.",
      true
    ],
    [
      "14.2.3",
      "Ortak bölge büyüdükçe birleşim de büyür.",
      false,
      "doğrusu: Ortak bölge büyüdükçe birleşim küçülür."
    ],
    [
      "14.2.4",
      "“A ve B oynayan 4 kişi” sayısı üçünü oynayanları da içine alır.",
      true
    ],
    [
      "14.2.4",
      "Üç kümenin birleşim kuralında s(A ∩ B ∩ C) çıkarılır.",
      false,
      "doğrusu: s(A ∩ B ∩ C) eklenir."
    ],
    [
      "14.2.4",
      "“En az iki” = yalnız iki + üçü.",
      true
    ],
    [
      "14.2.4",
      "Üç kümeli şemada her eleman tek bir bölgeye yazılır.",
      true
    ],
    [
      "14.2.4",
      "s(A) + s(B) + s(C) toplamında ortadaki bölge 3 kez sayılır.",
      true
    ],
    [
      "14.2.1",
      "A ∪ A = A'dır.",
      true
    ],
    [
      "14.2.1",
      "A ⊂ B ise A ∪ B = A'dır.",
      false,
      "doğrusu: A ⊂ B ise A ∪ B = B."
    ],
    [
      "14.2.2",
      "∅′ = E'dir.",
      true
    ],
    [
      "14.2.2",
      "A \\ E = A'dır.",
      false,
      "doğrusu: A \\ E = ∅."
    ],
    [
      "14.2.3",
      "Yalnız birini bilenler iki “yalnız” bölgenin toplamıdır.",
      true
    ],
    [
      "14.2.3",
      "İkisini de oynayanların en çok değeri büyük kümenin eleman sayısıdır.",
      false,
      "doğrusu: Ortak en çok küçük kümenin eleman sayısıdır."
    ],
    [
      "14.2.4",
      "“Hiçbirinde” bölgesi dairelerin dışında, dikdörtgenin içindedir.",
      true
    ],
    [
      "14.2.4",
      "Üç kümeli şemada yalnız bir kümede bulunan 2 bölge vardır.",
      false,
      "doğrusu: Yalnız bir kümede bulunan 3 bölge vardır."
    ]
  ]
};
  konular.forEach(function (k) {
    if (!Y.konular.some(function (x) { return x.id === k.id; })) {
      var i = -1;
      if (k.sonra === "@tyt") Y.konular.forEach(function (x, j) { if (x.sinav === "TYT") i = j; });
      else if (k.sonra) Y.konular.forEach(function (x, j) { if (x.id === k.sonra) i = j; });
      if (i < 0) Y.konular.push(k); else Y.konular.splice(i + 1, 0, k);
    }
    Y.sorular[k.id] = sorular[k.id] || [];
    (dy[k.id] || []).forEach(function (r) {
      Y.dogruYanlis.push({ k: k.id, ders: r[0], s: r[1], d: r[2], n: r[3] || "" });
    });
  });
})();
