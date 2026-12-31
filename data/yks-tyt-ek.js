// Kuzey Kampüs – TYT kitaplarının sonradan eklenen Hızlı Test konuları (2.2 Pozitif–Negatif, 12.9 Karışım, 12.10 Faiz, 12.11 Hareket, 12.12 Grafik Problemleri, Mantık, Kümeler). Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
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
    "id": "yks-karisim",
    "ad": "Karışım Problemleri",
    "ust": "Problemler",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/problemler/12.9",
    "sonra": "yks-karzarar"
  },
  {
    "id": "yks-faiz",
    "ad": "Faiz Problemleri",
    "ust": "Problemler",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/problemler/12.10",
    "sonra": "yks-karisim"
  },
  {
    "id": "yks-hareket",
    "ad": "Hareket Problemleri",
    "ust": "Problemler",
    "sinav": "TYT",
    "sinif": 9,
    "kitap": "tyt/problemler/12.11",
    "sonra": "yks-faiz"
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
    { "ders": "2.2.1", "s": "8 tam sayının toplamı pozitiftir. Hangisi kesinlikle doğrudur?", "c": ["En az biri pozitiftir", "Hepsi pozitiftir", "Hiçbiri negatif değildir"], "a": "Hiç pozitif sayı olmasaydı toplam pozitif olamazdı." },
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
  "yks-karisim": [
    {
      "ders": "12.9.1",
      "s": "Karışım kabı çizerken kabın üstüne ne yazılır?",
      "c": [
        "Karışımın yüzdesi",
        "Tuz miktarı",
        "Toplam miktar"
      ],
      "a": "Kabın üstü yüzde, içi tuz, altı toplam miktardır."
    },
    {
      "ders": "12.9.1",
      "s": "Karışım kabı çizerken kabın içine ne yazılır?",
      "c": [
        "Tuz (madde) miktarı",
        "Karışımın yüzdesi",
        "Su miktarı"
      ],
      "a": "İçte madde vardır: iç = alt · üst / 100."
    },
    {
      "ders": "12.9.1",
      "s": "%20'lik 300 gram tuzlu suda kaç gram tuz vardır?",
      "c": [
        "60",
        "20",
        "240"
      ],
      "a": "300 · 20/100 = 60 gram. 240 gram, suyun miktarıdır."
    },
    {
      "ders": "12.9.1",
      "s": "%10'luk 450 gram tuzlu suda kaç gram tuz vardır?",
      "c": [
        "45",
        "10",
        "405"
      ],
      "a": "450 · 10/100 = 45 gram."
    },
    {
      "ders": "12.9.1",
      "s": "200 gram tuzlu suyun 30 gramı tuzdur. Karışım yüzde kaç tuzludur?",
      "c": [
        "%15",
        "%30",
        "%20"
      ],
      "a": "30/200 = 15/100: %15."
    },
    { "ders": "12.9.1", "s": "80 gram tuzlu suyun 20 gramı tuzdur. Kaç gramı sudur?", "c": ["60", "20", "100"], "a": "80 − 20 = 60" },
    { "ders": "12.9.1", "s": "50 gram şeker ile 150 gram su karıştırılıyor. Kabın altına kaç gram yazılır?", "c": ["200", "100", "150"], "a": "Kabın altına toplam yazılır: 50 + 150 = 200." },
    {
      "ders": "12.9.1",
      "s": "Tuzlu suya su eklenince kabın neresi değişmez?",
      "c": [
        "İçi (tuz)",
        "Altı (toplam)",
        "Üstü (yüzde)"
      ],
      "a": "Su eklemek tuzu değiştirmez. Alt artar, yüzde azalır."
    },
    {
      "ders": "12.9.1",
      "s": "Tuzlu sudan su buharlaşırsa karışımın tuz yüzdesi nasıl değişir?",
      "c": [
        "Artar",
        "Azalır",
        "Değişmez"
      ],
      "a": "Tuz aynı kalır, toplam azalır; bu yüzden yüzde artar."
    },
    { "ders": "12.9.1", "s": "%20'lik tuzlu suya saf su ekleniyor. Yeni karışımın tuz yüzdesi hangisi olabilir?", "c": ["%15", "%20", "%25"], "a": "Tuz aynı kalıp toplam arttığı için yüzde azalır." },
    { "ders": "12.9.1", "s": "150 gram tuzlu sudan 50 gram su buharlaşıyor. Kapta kaç gram tuzlu su kalır?", "c": ["100", "50", "200"], "a": "150 − 50 = 100" },
    {
      "ders": "12.9.1",
      "s": "Tuzlu suya tuz eklenince kabın hangi yerleri tuz kadar artar?",
      "c": [
        "İçi ve altı",
        "Yalnız içi",
        "Yalnız altı"
      ],
      "a": "Eklenen tuz karışımın da parçasıdır: iç de alt da artar."
    },
    { "ders": "12.9.1", "s": "İçinde 10 gram tuz olan tuzlu suya 10 gram tuz daha ekleniyor. Karışımda kaç gram tuz olur?", "c": ["20", "10", "100"], "a": "10 + 10 = 20" },
    {
      "ders": "12.9.1",
      "s": "180 gram tuzlu suya 20 gram tuz ekleniyor. Yeni kabın altına kaç gram yazılır?",
      "c": [
        "200",
        "180",
        "160"
      ],
      "a": "Eklenen tuz toplama da katılır: 180 + 20 = 200 gram."
    },
    {
      "ders": "12.9.1",
      "s": "İki tuzlu su karıştırılıyor. Yeni kabın içine ne yazılır?",
      "c": [
        "Tuzların toplamı",
        "Yüzdelerin toplamı",
        "Yüzdelerin ortalaması"
      ],
      "a": "İçler toplanır, altlar toplanır. Yüzdeler toplanmaz."
    },
    { "ders": "12.9.1", "s": "İçinde 15 gram tuz olan tuzlu su ile içinde 25 gram tuz olan tuzlu su karıştırılıyor. Yeni karışımda kaç gram tuz vardır?", "c": ["40", "10", "20"], "a": "15 + 25 = 40" },
    {
      "ders": "12.9.1",
      "s": "%20'lik 100 gram ile %40'lık 100 gram tuzlu su karıştırılıyor. Yeni karışım yüzde kaç tuzludur?",
      "c": [
        "%30",
        "%60",
        "%40"
      ],
      "a": "İç 20 + 40 = 60, alt 200: 60/200 = %30."
    },
    { "ders": "12.9.1", "s": "%20'lik 300 gram ile %40'lık 100 gram tuzlu su karıştırılıyor. Yeni yüzde için hangisi doğrudur?", "c": ["%20'ye daha yakındır", "%40'a daha yakındır", "Tam ortada, %30'dur"], "a": "Miktarı çok olan karışım sonucu kendine çeker." },
    {
      "ders": "12.9.1",
      "s": "Kilo fiyatları farklı iki çay karıştırılıyor. Karışım kabının üstüne ne yazılır?",
      "c": [
        "Kilo fiyatı",
        "Toplam para",
        "Toplam kilo"
      ],
      "a": "Fiyatlı karışımda üst kilo fiyatı, iç toplam para, alt toplam kilodur."
    },
    { "ders": "12.9.1", "s": "Kilosu 10 TL ve 20 TL olan iki pirinç eşit miktarda karıştırılıyor. Karışımın kilosu kaç TL'dir?", "c": ["15", "30", "10"], "a": "Miktarlar eşitse fiyat tam ortadadır." },
    {
      "ders": "12.9.1",
      "s": "%40'lık 100 gram tuzlu suyun 50 gramı dökülüyor. Kapta kalan yüzde kaç tuzludur?",
      "c": [
        "%40",
        "%20",
        "%80"
      ],
      "a": "Dökülen de kalan da %40'lıktır; dökünce yüzde değişmez."
    },
    { "ders": "12.9.1", "s": "İçinde 60 gram tuz olan tuzlu suyun yarısı dökülüyor. Kapta kaç gram tuz kalır?", "c": ["30", "60", "15"], "a": "Suyun yarısıyla birlikte tuzun da yarısı gider." },
    {
      "ders": "12.9.1",
      "s": "%20'lik 100 gram tuzlu suya x gram su eklenince karışım %10'luk oluyor. Hangi denklem kurulur?",
      "c": [
        "(100 + x) · 10/100 = 20",
        "100 · 10/100 = 20 + x",
        "(100 + x) · 20/100 = 10"
      ],
      "a": "Tuz 20 gram kalır, alt 100 + x olur: iç = alt · üst / 100."
    }
  ],
  "yks-faiz": [
    {
      "ders": "12.10.1",
      "s": "Faiz kasası çizerken kasanın içine ne yazılır?",
      "c": [
        "Ana para",
        "Faiz oranı",
        "Süre"
      ],
      "a": "Kasanın üstü yıllık oran, içi ana para, altı süredir."
    },
    {
      "ders": "12.10.1",
      "s": "Basit faizde her yıl eklenen faiz nasıldır?",
      "c": [
        "Hep aynıdır",
        "Her yıl büyür",
        "Her yıl küçülür"
      ],
      "a": "Basit faizde her yıl aynı dilim eklenir."
    },
    {
      "ders": "12.10.1",
      "s": "1000 TL, yıllık %20 basit faizle yatırılıyor. 1 yıllık faiz dilimi kaç TL'dir?",
      "c": [
        "200",
        "20",
        "1200"
      ],
      "a": "1000 · 20/100 = 200 TL. 1200 TL, bankadaki paradır."
    },
    {
      "ders": "12.10.1",
      "s": "600 TL, yıllık %10 basit faizle yatırılıyor. 1 yıllık faiz dilimi kaç TL'dir?",
      "c": [
        "60",
        "6",
        "660"
      ],
      "a": "600 · 10/100 = 60 TL."
    },
    {
      "ders": "12.10.1",
      "s": "Basit faizde 1 yıllık dilim 80 TL ise 4 yılın faizi kaç TL'dir?",
      "c": [
        "320",
        "84",
        "20"
      ],
      "a": "4 yılda 4 dilim: 4 · 80 = 320 TL."
    },
    { "ders": "12.10.1", "s": "“Yıllık %10 faiz” ne demektir?", "c": ["100 TL, 1 yılda 10 TL faiz getirir", "100 TL, 10 yılda 1 TL faiz getirir", "10 TL, 1 yılda 100 TL faiz getirir"], "a": "%10, her 100 TL için 10 TL demektir." },
    {
      "ders": "12.10.1",
      "s": "Bankaya yatırılan 2000 TL, 300 TL faiz getiriyor. Bankada kaç TL olur?",
      "c": [
        "2300",
        "300",
        "1700"
      ],
      "a": "Bankadaki para = ana para + faiz."
    },
    { "ders": "12.10.1", "s": "Bankaya yatırılan 400 TL, 1 yıl sonra 500 TL oluyor. Kaç TL faiz alınmıştır?", "c": ["100", "500", "900"], "a": "500 − 400 = 100" },
    {
      "ders": "12.10.1",
      "s": "1 yıllık faiz dilimi biliniyor. 1 ayın faizi için dilim kaça bölünür?",
      "c": [
        "12",
        "30",
        "360"
      ],
      "a": "Bir yılda 12 ay vardır."
    },
    {
      "ders": "12.10.1",
      "s": "1 yıllık faiz dilimi biliniyor. 1 günün faizi için dilim kaça bölünür?",
      "c": [
        "360",
        "12",
        "30"
      ],
      "a": "Faiz hesabında bir yıl 360 gün alınır."
    },
    {
      "ders": "12.10.1",
      "s": "1 yıllık faiz dilimi 120 TL ise basit faizle 1 ayda kaç TL faiz alınır?",
      "c": [
        "10",
        "12",
        "120"
      ],
      "a": "120/12 = 10 TL."
    },
    {
      "ders": "12.10.1",
      "s": "1 yıllık faiz dilimi 240 TL ise basit faizle 6 ayda kaç TL faiz alınır?",
      "c": [
        "120",
        "40",
        "1440"
      ],
      "a": "6 ay yarım yıldır: dilimin yarısı 120 TL."
    },
    { "ders": "12.10.1", "s": "Bir paranın 1 günlük basit faizi 3 TL'dir. 10 günde kaç TL faiz alınır?", "c": ["30", "13", "300"], "a": "3 · 10 = 30" },
    {
      "ders": "12.10.1",
      "s": "Aylık %2 basit faiz, yıllık yüzde kaç faiz demektir?",
      "c": [
        "%24",
        "%12",
        "%2"
      ],
      "a": "12 ay var: 12 · 2 = 24."
    },
    {
      "ders": "12.10.1",
      "s": "Basit faizle 3 yılda 450 TL faiz alınıyor. 1 yıllık dilim kaç TL'dir?",
      "c": [
        "150",
        "450",
        "1350"
      ],
      "a": "Önce dilim bulunur: 450/3 = 150 TL."
    },
    {
      "ders": "12.10.1",
      "s": "Yıllık %10 faizle 1 yılda 70 TL faiz getiren ana para kaç TL'dir?",
      "c": [
        "700",
        "77",
        "7"
      ],
      "a": "A · 10/100 = 70, A = 700 TL."
    },
    {
      "ders": "12.10.1",
      "s": "500 TL, 1 yılda 100 TL faiz getiriyor. Yıllık faiz oranı kaçtır?",
      "c": [
        "%20",
        "%100",
        "%5"
      ],
      "a": "100/500 = 20/100: %20."
    },
    {
      "ders": "12.10.1",
      "s": "1 yıllık dilim 50 TL ise basit faizle kaç yılda 250 TL faiz alınır?",
      "c": [
        "5",
        "2",
        "10"
      ],
      "a": "250'nin içinde 5 tane 50 vardır: 5 yıl."
    },
    {
      "ders": "12.10.1",
      "s": "Ana para 100 TL olsun. Para 2 katına çıkınca faiz kaç TL olur?",
      "c": [
        "100",
        "200",
        "50"
      ],
      "a": "Bankada 200 TL olur; bunun 100'ü ana para, 100'ü faizdir."
    },
    {
      "ders": "12.10.1",
      "s": "Ana para 100 TL olsun. Para 3 katına çıkınca faiz kaç TL olur?",
      "c": [
        "200",
        "300",
        "100"
      ],
      "a": "Bankada 300 TL olur; ana para çıkınca faiz 200 TL kalır."
    },
    {
      "ders": "12.10.1",
      "s": "Yıllık %50 basit faizle yatırılan para kaç yılda 2 katına çıkar?",
      "c": [
        "2",
        "4",
        "1"
      ],
      "a": "Ana para 100, dilim 50. Faiz 100 olmalı: 2 yıl."
    },
    {
      "ders": "12.10.1",
      "s": "1 yıllık faiz dilimleri 120 TL ve 80 TL olan iki kasadan 1 yılda toplam kaç TL faiz alınır?",
      "c": [
        "200",
        "40",
        "100"
      ],
      "a": "Her kasanın dilimi ayrı bulunur, sonra toplanır."
    },
    {
      "ders": "12.10.1",
      "s": "Bileşik faizde ikinci yılın faizi hangi para üzerinden bulunur?",
      "c": [
        "Birinci yılın sonundaki para",
        "Baştaki ana para",
        "Birinci yılın faizi"
      ],
      "a": "Bileşik faizde her yıl o anki paranın faizi alınır."
    },
    {
      "ders": "12.10.1",
      "s": "1000 TL, yıllık %10 bileşik faizle ilk yılın sonunda 1100 TL oluyor. İkinci yılın faizi kaç TL'dir?",
      "c": [
        "110",
        "100",
        "121"
      ],
      "a": "1100 TL'nin %10'u 110 TL'dir."
    },
    {
      "ders": "12.10.1",
      "s": "Yıllık %10 bileşik faizde para her yıl kaçla çarpılır?",
      "c": [
        "110/100",
        "10/100",
        "90/100"
      ],
      "a": "%10 fazlası, 110/100'üdür."
    }
  ],
  "yks-hareket": [
    {
      "ders": "12.11.1",
      "s": "Bir aracın hızının 70 km/sa olması ne demektir?",
      "c": [
        "1 saatte 70 km yol alır",
        "70 saatte 1 km yol alır",
        "1 dakikada 70 km yol alır"
      ],
      "a": "Hız, 1 saatte alınan yoldur."
    },
    {
      "ders": "12.11.1",
      "s": "Saatte 70 km hızla giden bir araba 2 saatte kaç km yol alır?",
      "c": [
        "140",
        "72",
        "35"
      ],
      "a": "yol = hız · zaman = 70 · 2 = 140 km."
    },
    {
      "ders": "12.11.1",
      "s": "240 km'lik yolu 3 saatte giden bir arabanın hızı kaç km/sa'tir?",
      "c": [
        "80",
        "60",
        "720"
      ],
      "a": "hız = yol/zaman = 240/3 = 80 km/sa."
    },
    {
      "ders": "12.11.1",
      "s": "150 km'lik yol 50 km/sa hızla kaç saatte gidilir?",
      "c": [
        "3",
        "2",
        "5"
      ],
      "a": "zaman = yol/hız = 150/50 = 3 saat."
    },
    {
      "ders": "12.11.1",
      "s": "20 dakika kaç saattir?",
      "c": [
        "1/3",
        "1/2",
        "1/5"
      ],
      "a": "20/60 = 1/3 saat."
    },
    {
      "ders": "12.11.1",
      "s": "1 saat 30 dakika, saat olarak nasıl yazılır?",
      "c": [
        "1,5",
        "1,3",
        "1,03"
      ],
      "a": "30 dakika yarım saattir: 1 + 0,5 = 1,5."
    },
    {
      "ders": "12.11.1",
      "s": "80 km/sa hızla giden bir araba 15 dakikada kaç km yol alır?",
      "c": [
        "20",
        "40",
        "1200"
      ],
      "a": "15 dakika 1/4 saattir: 80 · 1/4 = 20 km."
    },
    {
      "ders": "12.11.1",
      "s": "km/sa ile verilen hız m/sn'ye nasıl çevrilir?",
      "c": [
        "3,6'ya bölünür",
        "3,6 ile çarpılır",
        "60'a bölünür"
      ],
      "a": "1 km 1000 m, 1 saat 3600 saniyedir: 3,6'ya bölünür."
    },
    {
      "ders": "12.11.1",
      "s": "18 km/sa hız kaç m/sn'dir?",
      "c": [
        "5",
        "6",
        "18"
      ],
      "a": "18/3,6 = 5 m/sn."
    },
    {
      "ders": "12.11.1",
      "s": "30 m/sn hız kaç km/sa'tir?",
      "c": [
        "108",
        "90",
        "180"
      ],
      "a": "m/sn'den km/sa'e geçerken 3,6 ile çarpılır: 30 · 3,6 = 108."
    },
    {
      "ders": "12.11.1",
      "s": "Yol aynı kalıp hız 2 katına çıkarsa süre ne olur?",
      "c": [
        "Yarıya iner",
        "2 katına çıkar",
        "Değişmez"
      ],
      "a": "Yol aynıysa hız ile süre ters orantılıdır."
    },
    {
      "ders": "12.11.1",
      "s": "Aynı yolda gidiş hızı 60 km/sa, dönüş hızı 30 km/sa'tir. Gidiş süresinin dönüş süresine oranı kaçtır?",
      "c": [
        "1/2",
        "2",
        "1"
      ],
      "a": "Hızlar 2 : 1 ise süreler ters: 1 : 2."
    },
    {
      "ders": "12.11.1",
      "s": "Aynı yolu giden iki aracın hızlarının oranı 4 : 5 ise sürelerinin oranı nedir?",
      "c": [
        "5 : 4",
        "4 : 5",
        "1 : 1"
      ],
      "a": "Yol aynıysa hız ile süre ters orantılıdır."
    },
    {
      "ders": "12.11.1",
      "s": "A ile B arası 100 km'dir. A'dan B'ye gidip dönen araç toplam kaç km yol alır?",
      "c": [
        "200",
        "100",
        "50"
      ],
      "a": "Yol iki kez alınır: 2 · 100 = 200 km."
    },
    {
      "ders": "12.11.1",
      "s": "Ortalama hız nasıl bulunur?",
      "c": [
        "Toplam yol toplam zamana bölünür",
        "Hızlar toplanıp 2'ye bölünür",
        "Toplam zaman toplam yola bölünür"
      ],
      "a": "ortalama hız = toplam yol/toplam zaman."
    },
    { "ders": "12.11.1", "s": "Bir araba önce 100 km, sonra 200 km gidiyor. Ortalama hızı bulurken hangi yol kullanılır?", "c": ["300 km", "150 km", "200 km"], "a": "Ortalama hızda toplam yol kullanılır." },
    { "ders": "12.11.1", "s": "Bir araba yolun ilk yarısını 1 saatte, ikinci yarısını 3 saatte gidiyor. Hangi yarıda daha hızlıdır?", "c": ["İlk yarıda", "İkinci yarıda", "İkisinde de aynı"], "a": "Aynı yolu daha kısa sürede gitmiştir." },
    { "ders": "12.11.1", "s": "Bir araç yolda 4 saat gidiyor, 1 saat de mola veriyor. Yolculuk kaç saat sürer?", "c": ["5", "4", "3"], "a": "Mola da yolculuk süresine eklenir: 4 + 1 = 5." },
    { "ders": "12.11.1", "s": "Sabit hızla zamanında varacak olan bir araç yolda mola veriyor. Yine zamanında varmak için kalan yolda ne yapmalıdır?", "c": ["Hızını artırmalı", "Hızını azaltmalı", "Aynı hızla gitmeli"], "a": "Aynı yol için daha az süre kalmıştır." },
    {
      "ders": "12.11.1",
      "s": "Bir yol V hızıyla 3 saatte, V + 20 hızıyla 2 saatte gidiliyor. Hangi denklem kurulur?",
      "c": [
        "3V = 2(V + 20)",
        "2V = 3(V + 20)",
        "3V = 2V + 20"
      ],
      "a": "Yol aynı: hız · zaman çarpımları eşitlenir."
    },
    {
      "ders": "12.11.1",
      "s": "Bir araç yavaş giderse 2 saat geç, hızlı giderse 1 saat erken varıyor. İki süre arasındaki fark kaç saattir?",
      "c": [
        "3",
        "1",
        "2"
      ],
      "a": "Geç ve erken süreler toplanır: 2 + 1 = 3 saat."
    },
    {
      "ders": "12.11.2",
      "s": "50 km/sa ve 40 km/sa hızla birbirine doğru giden iki aracın arası her saat kaç km kapanır?",
      "c": [
        "90",
        "10",
        "45"
      ],
      "a": "İkisi de aradaki yolu yer: 50 + 40 = 90 km."
    },
    { "ders": "12.11.2", "s": "Birbirine doğru giden iki aracın arası 200 km'dir ve her saat 100 km kapanıyor. Kaç saat sonra karşılaşırlar?", "c": ["2", "1", "4"], "a": "200 : 100 = 2" },
    {
      "ders": "12.11.2",
      "s": "Aralarında 300 km olan iki araç birbirine doğru aynı anda çıkıp 3 saat sonra karşılaşıyor. Hızlarının toplamı kaç km/sa'tir?",
      "c": [
        "100",
        "900",
        "50"
      ],
      "a": "Her saat kapanan yol: 300/3 = 100 km."
    },
    {
      "ders": "12.11.2",
      "s": "Aralarında 360 km olan iki araç 70 km/sa ve 50 km/sa hızla aynı anda birbirine doğru çıkıyor. t saat sonra karşılaşırlarsa hangi denklem doğrudur?",
      "c": [
        "70t + 50t = 360",
        "70t − 50t = 360",
        "70t = 50t + 360"
      ],
      "a": "İki aracın aldığı yolların toplamı aradaki yoldur."
    },
    { "ders": "12.11.2", "s": "Aynı noktadan zıt yönlere 40 km/sa ve 60 km/sa hızla giden iki aracın arası her saat kaç km açılır?", "c": ["100", "20", "60"], "a": "40 + 60 = 100" },
    {
      "ders": "12.11.2",
      "s": "Aynı yönde giden iki aracın hızları 80 km/sa ve 60 km/sa'tir. Hızlı olan arkadaysa ara her saat kaç km kapanır?",
      "c": [
        "20",
        "140",
        "70"
      ],
      "a": "Aynı yönde hız farkı kadar kapanır: 80 − 60 = 20 km."
    },
    { "ders": "12.11.2", "s": "Aynı yönde giden iki araçtan arkadaki, öndekine hangi durumda yetişir?", "c": ["Arkadaki daha hızlıysa", "Öndeki daha hızlıysa", "Hızları eşitse"], "a": "Ara ancak arkadaki daha hızlıysa kapanır." },
    {
      "ders": "12.11.2",
      "s": "40 km/sa hızla giden bir araçtan 2 saat sonra, aynı yerden aynı yöne ikinci araç çıkıyor. İkinci araç çıktığında ara kaç km'dir?",
      "c": [
        "80",
        "40",
        "20"
      ],
      "a": "İlk araç 2 saatte 40 · 2 = 80 km gitmiştir."
    },
    {
      "ders": "12.11.2",
      "s": "Dairesel pistte aynı noktadan aynı yöne çıkan iki koşucu ilk kez yan yana geldiğinde hızlı olan kaç tur fazla atmıştır?",
      "c": [
        "1",
        "2",
        "Yarım"
      ],
      "a": "Hızlı olan, yavaşa bir tur fark atınca yan yana gelirler."
    },
    {
      "ders": "12.11.2",
      "s": "Dairesel pistte aynı noktadan zıt yönlere çıkan iki koşucu ilk karşılaştığında toplam kaç tur koşmuştur?",
      "c": [
        "1",
        "2",
        "Yarım"
      ],
      "a": "Zıt yönde ikisinin yolu birlikte bir turu tamamlar."
    },
    { "ders": "12.11.2", "s": "Çevresi 600 m olan pistte 60 m/dk hızla yürüyen biri bir turu kaç dakikada tamamlar?", "c": ["10", "6", "60"], "a": "600 : 60 = 10" },
    { "ders": "12.11.2", "s": "Dairesel pistte iki koşucu aynı noktadan aynı anda, aynı yöne ve aynı hızla çıkıyor. Ne olur?", "c": ["Hep yan yana koşarlar", "Hiç yan yana gelmezler", "Biri öbürüne tur bindirir"], "a": "Hız farkı 0 olduğundan aralarında mesafe oluşmaz." },
    {
      "ders": "12.11.2",
      "s": "Dairesel pistte zıt yönlere çıkan iki koşucu ilk kez 4 dakika sonra karşılaşıyor. Üçüncü karşılaşma kaçıncı dakikada olur?",
      "c": [
        "12",
        "7",
        "8"
      ],
      "a": "Her karşılaşma için birlikte bir tur gerekir: 3 · 4 = 12."
    },
    {
      "ders": "12.11.2",
      "s": "İki araç A'dan B'ye aynı anda çıkıyor; hızlı olan B'ye varıp hemen dönüyor. Karşılaştıklarında aldıkları yolların toplamı, A ile B arasındaki uzaklığın kaç katıdır?",
      "c": [
        "2",
        "1",
        "3"
      ],
      "a": "Birlikte yolu bir gidiş, bir dönüş kadar tamamlarlar: 2 kat."
    },
    {
      "ders": "12.11.2",
      "s": "Ali 50 m koştuğu sürede Can 40 m koşuyor. Hızlar değişmezse Ali 100 m koşunca Can kaç metre koşar?",
      "c": [
        "80",
        "90",
        "60"
      ],
      "a": "Süre aynıysa yollar hızlarla orantılıdır: Ali'nin yolu 2 katına çıkınca Can'ınki de çıkar."
    },
    {
      "ders": "12.11.2",
      "s": "Boyu 100 m olan tren, 400 m'lik tüneli tamamen geçerken kaç metre yol alır?",
      "c": [
        "500",
        "400",
        "300"
      ],
      "a": "Arka uç da çıkmalıdır: tünel + tren = 400 + 100."
    },
    {
      "ders": "12.11.2",
      "s": "Boyu 150 m olan tren bir direğin önünden tamamen geçerken kaç metre yol alır?",
      "c": [
        "150",
        "300",
        "75"
      ],
      "a": "Direğin boyu yoktur; yol yalnız trenin boyudur."
    },
    { "ders": "12.11.2", "s": "Bir trenin köprüyü tamamen geçmesi için 500 m yol alması gerekiyor. Hızı 25 m/sn ise geçiş kaç saniye sürer?", "c": ["20", "25", "50"], "a": "500 : 25 = 20" },
    {
      "ders": "12.11.2",
      "s": "Boyu 200 m olan tren 900 m'lik tünelden geçiyor. Tamamen tünelin içindeyken kaç metre yol alır?",
      "c": [
        "700",
        "1100",
        "900"
      ],
      "a": "tünel − tren = 900 − 200 = 700 m."
    },
    {
      "ders": "12.11.2",
      "s": "Durgun suda 10 km/sa hızla giden kayık, 3 km/sa'lik akıntı yönünde kaç km/sa hızla gider?",
      "c": [
        "13",
        "7",
        "30"
      ],
      "a": "Akıntı kayığı iter: 10 + 3 = 13 km/sa."
    },
    {
      "ders": "12.11.2",
      "s": "Durgun suda 14 km/sa hızla giden kayık, 4 km/sa'lik akıntıya karşı kaç km/sa hızla gider?",
      "c": [
        "10",
        "18",
        "14"
      ],
      "a": "Akıntı kayığı geri çeker: 14 − 4 = 10 km/sa."
    },
    { "ders": "12.11.2", "s": "Bir kayık, durgun sudaki hızından daha hızlı gidiyor. Kayık nasıl gidiyordur?", "c": ["Akıntı yönünde", "Akıntıya karşı", "Akıntısız suda"], "a": "Akıntı, kendi yönünde gidenin hızını artırır." },
    { "ders": "12.11.2", "s": "Durgun suda hızı 17 km/sa olan kayık, akıntı yönünde 20 km/sa hızla gidiyor. Akıntının hızı kaç km/sa'tir?", "c": ["3", "17", "37"], "a": "20 − 17 = 3" },
    {
      "ders": "12.11.2",
      "s": "Hızı 400 km/sa olan uçağa rüzgâr önden 40 km/sa hızla esiyor. Uçak kaç km/sa hızla gider?",
      "c": [
        "360",
        "440",
        "400"
      ],
      "a": "Önden esen rüzgâr yavaşlatır: 400 − 40 = 360 km/sa."
    },
    {
      "ders": "12.11.2",
      "s": "1 m/sn hızla giden bantta kişi aynı yönde, banda göre 2 m/sn hızla yürüyor. Yere göre hızı kaç m/sn'dir?",
      "c": [
        "3",
        "1",
        "2"
      ],
      "a": "Bant kişiyi de taşır: 1 + 2 = 3 m/sn."
    },
    { "ders": "12.11.2", "s": "1 m/sn hızla giden bandın tersine, banda göre 3 m/sn hızla yürüyen kişinin yere göre hızı kaç m/sn'dir?", "c": ["2", "3", "4"], "a": "Ters yönde hızlar çıkarılır: 3 − 1 = 2." }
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
    { "ders": "12.12.1", "s": "Bir sütun grafiğinde elma 24 kg, armut 16 kg, muz 20 kg satılmıştır. En uzun sütun hangisinindir?", "c": ["Elma", "Armut", "Muz"], "a": "En büyük değerin sütunu en uzundur." },
    { "ders": "12.12.1", "s": "Bir sütun grafiğindeki beş günün toplam satışı 250 kitaptır. Günlük ortalama satış kaçtır?", "c": ["50", "25", "245"], "a": "250 : 5 = 50" },
    { "ders": "12.12.1", "s": "Bir sütun grafiğinde günlük ortalama 45, cuma sütunu 60'tır. Cuma satışı ortalamanın kaç üstündedir?", "c": ["15", "45", "105"], "a": "60 − 45 = 15" },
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
    { "ders": "12.12.1", "s": "Çift sütun grafiği en çok ne için uygundur?", "c": ["İki grubu yan yana karşılaştırmak", "Bir bütünün dilimlerini göstermek", "Tek bir sayıyı göstermek"], "a": "Her başlıkta iki grubun sütunu yan yana durur." },
    { "ders": "12.12.1", "s": "Çizgi grafiğinde bir dükkânın kazancı Ocak'ta 40, Şubat'ta 50 bin TL'dir. Kazanç kaç bin TL artmıştır?", "c": ["10", "25", "90"], "a": "50 − 40 = 10" },
    { "ders": "12.12.1", "s": "Çizgi grafiğinde bir ilçenin nüfusu 50 binden 40 bine düşüyor. Azalma yüzdesi için 10 bin hangi sayıya bölünür?", "c": ["50 bin", "40 bin", "90 bin"], "a": "Yüzde değişim eski değere göre hesaplanır." },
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
    { "ders": "12.12.2", "s": "Daire grafiğinde bir dilim dışındaki bütün dilimlerin açıları toplamı 300°'dir. Bu dilimin açısı kaç derecedir?", "c": ["60°", "100°", "300°"], "a": "360 − 300 = 60" },
    { "ders": "12.12.2", "s": "Sütun grafiğinde değerler 15, 25 ve 20'dir. Aynı veriler daire grafiğinde gösterilirse en büyük dilim hangi değerindir?", "c": ["25", "20", "15"], "a": "Değer büyüdükçe dilimin açısı da büyür." },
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
    { "ders": "12.12.2", "s": "40 ve 80 değerleri aynı daire grafiğinde gösteriliyor. 80'in diliminin açısı, 40'ınkinin kaç katıdır?", "c": ["2", "4", "40"], "a": "Açılar değerlerle orantılıdır: 80 : 40 = 2." },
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
    { "ders": "12.12.2", "s": "Bir anketin daire grafiğinde 1° iki kişiyi gösteriyor. 60°'lik dilimde kaç kişi vardır?", "c": ["120", "30", "62"], "a": "60 · 2 = 120" },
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
    { "ders": "12.12.3", "s": "Yol–zaman grafiğinde 1. saatte 50 km, 3. saatte 210 km okunuyor. Araç bu iki an arasında kaç km yol almıştır?", "c": ["160", "210", "260"], "a": "210 − 50 = 160" },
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
    { "ders": "12.12.3", "s": "A'ya uzaklık–zaman grafiğinde araç A'dan 90 km uzaklaşıp A'ya geri dönüyor. Toplam kaç km yol almıştır?", "c": ["180", "90", "0"], "a": "Gidiş ve dönüş: 2 · 90 = 180." },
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
    { "ders": "12.12.3", "s": "Saat 09.00'da yola çıkan iki aracın uzaklık çizgileri 2. saatte kesişiyor. Araçlar saat kaçta yan yanadır?", "c": ["11.00", "10.00", "09.20"], "a": "Çıkıştan 2 saat sonra: 9 + 2 = 11." },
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
    { "ders": "12.12.3", "s": "İkinci araç, birinciden 1 saat sonra yola çıkıyor. Yol–zaman grafiğinde ikinci aracın çizgisi hangi andan yükselmeye başlar?", "c": ["1. saatten", "0. saatten", "2. saatten"], "a": "Araç 1. saate kadar yola çıkmamıştır." },
    { "ders": "12.12.3", "s": "Aynı yöne giden iki araçtan biri 4. saatte 280 km'de, öbürü 200 km'de görünüyor. Aralarında kaç km vardır?", "c": ["80", "240", "480"], "a": "280 − 200 = 80" },
    { "ders": "12.12.3", "s": "A'ya uzaklık–zaman grafiğinde bir aracın çizgisi 0. saatte 300 km'den başlıyor. Bu ne anlama gelir?", "c": ["Araç A'dan 300 km uzakta yola çıkmıştır", "Araç saatte 300 km hızla gitmektedir", "Araç 300 km yol alıp durmuştur"], "a": "Dikey eksen A'ya uzaklığı gösterir." },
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
    { "ders": "12.12.4", "s": "Havuz grafiğine göre ikinci musluk 3. saatte açılıp 5. saatte kapanıyor. İkinci musluk kaç saat açık kalmıştır?", "c": ["2", "3", "8"], "a": "5 − 3 = 2" },
    { "ders": "12.12.4", "s": "Boşalan bir havuzun su–zaman grafiğinde çizgi zaman eksenine 8. saatte değiyor. Bu ne anlama gelir?", "c": ["Havuz 8. saatte tamamen boşalmıştır", "Havuz 8. saatte tamamen dolmuştur", "Musluk 8. saatte açılmıştır"], "a": "Zaman ekseninde su miktarı 0'dır." },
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
    { "ders": "12.12.4", "s": "Bir takside açılış ücreti 30 TL, km başına ücret 12 TL'dir. Ücret doğrusu dikey ekseni kaç TL'de keser?", "c": ["30", "12", "0"], "a": "Yol 0 km iken yalnız açılış ücreti ödenir." },
    { "ders": "12.12.4", "s": "İki taksi tarifesi aynı grafikte çizilmiş. Km başına ücreti fazla olan tarifenin doğrusu nasıldır?", "c": ["Daha diktir", "Daha yatıktır", "Yatay eksene paraleldir"], "a": "Her km'de ücret daha çok artar." },
    { "ders": "12.12.4", "s": "İki taksi tarifesinin çizgileri 6 km'de kesişiyor. Birinci tarifede 6 km 150 TL ise ikinci tarifede 6 km kaç TL'dir?", "c": ["150", "75", "300"], "a": "Kesişme noktasında iki ücret eşittir." },
    { "ders": "12.12.4", "s": "Grafikte 30 ürün için gelir de maliyet de 450 TL'dir. 30 ürün satılınca kâr kaç TL'dir?", "c": ["0", "450", "900"], "a": "Gelir maliyete eşitse ne kâr ne zarar vardır." },
    { "ders": "12.12.4", "s": "Grafikte 50 üründe gelir 750 TL, maliyet 550 TL'dir. 50 ürün satılınca kâr kaç TL'dir?", "c": ["200", "750", "1300"], "a": "750 − 550 = 200" },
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
    { "ders": "13.1.2", "s": "p ≡ 1, q ≡ 0 olduğuna göre p ⊻ q önermesinin doğruluk değeri kaçtır?", "c": ["1", "0", "Belirlenemez"], "a": "⊻ bağlacı, değerler farklıyken 1 olur." },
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
    { "ders": "13.1.3", "s": "p ≡ 1 ve (q ∨ r) ≡ 0 olduğuna göre p ⇒ (q ∨ r) önermesinin doğruluk değeri kaçtır?", "c": ["0", "1", "Belirlenemez"], "a": "1 ⇒ 0 yanlıştır." }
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
    { "ders": "13.2.1", "s": "Bir totolojinin değili nedir?", "c": ["Çelişki", "Totoloji", "Açık önerme"], "a": "Hep 1 olan önermenin değili hep 0 olur." },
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
    { "ders": "13.2.2", "s": "q ∧ q önermesinin en sade hâli hangisidir?", "c": ["q", "1", "0"], "a": "Aynı önermeyi “ve” ile iki kez yazmak sonucu değiştirmez." },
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
    { "ders": "13.2.3", "s": "E = {1, 2, 3, 4, 5, 6} ve p(x): “x tektir” olduğuna göre doğruluk kümesi hangisidir?", "c": ["{1, 3, 5}", "{2, 4, 6}", "{3, 5}"], "a": "E'nin tek olan elemanları alınır." },
    { "ders": "13.2.3", "s": "p(x): “x > 3” açık önermesini hangi sayı doğru yapar?", "c": ["5", "3", "1"], "a": "5 > 3 doğrudur, 3 > 3 ise yanlıştır." },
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
    { "ders": "13.2.1", "s": "Bir bileşik önermenin doğruluk tablosunda son sütun 1, 0, 1, 1'dir. Bu önerme için hangisi doğrudur?", "c": ["Ne totoloji ne çelişkidir", "Totolojidir", "Çelişkidir"], "a": "Son sütunda hem 1 hem 0 vardır." },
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
    { "ders": "13.2.2", "s": "De Morgan kuralında parantezin değili alınınca ∨ bağlacı neye dönüşür?", "c": ["∧", "⇒", "∨ olarak kalır"], "a": "“veya” bağlacı “ve” olur." },
    { "ders": "13.2.2", "s": "p ∧ 1 önermesinin en sade hâli hangisidir?", "c": ["p", "1", "0"], "a": "“ve” bağlacında 1 sonucu değiştirmez." },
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
    { "ders": "14.1.1", "s": "{1, 2} ve {a, b} kümeleri neden eşit değildir?", "c": ["Elemanları farklıdır", "Eleman sayıları farklıdır", "Yazılış sıraları farklıdır"], "a": "Eşit kümelerin bütün elemanları aynıdır." },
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
    { "ders": "14.1.2", "s": "6 elemanlı bir kümenin 1 elemanlı alt küme sayısı kaçtır?", "c": ["6", "1", "12"], "a": "Her eleman tek başına bir alt küme oluşturur." },
    { "ders": "14.1.2", "s": "8 elemanlı bir kümenin 8 elemanlı alt küme sayısı kaçtır?", "c": ["1", "8", "0"], "a": "Yalnız kümenin kendisi 8 elemanlıdır." },
    { "ders": "14.1.2", "s": "Boş kümenin kaç öz alt kümesi vardır?", "c": ["0", "1", "2"], "a": "Tek alt kümesi kendisidir, o da öz alt küme sayılmaz." },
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
    { "ders": "14.1.2", "s": "Hangisi {a, b, c, d, e, f} kümesinin alt kümesi değildir?", "c": ["{a, g}", "{a, f}", "∅"], "a": "g bu kümenin elemanı değildir." },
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
    { "ders": "14.2.3", "s": "A dilini bilenlerle B dilini bilenlerin sayısı toplanıyor, ikisini de bilenlerin sayısı bir kez çıkarılıyor. Ne bulunur?", "c": ["En az bir dil bilenler", "Yalnız bir dil bilenler", "Hiçbir dil bilmeyenler"], "a": "s(A) + s(B) − s(A ∩ B) = s(A ∪ B)" },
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
    { "ders": "14.2.3", "s": "Yalnız İngilizce bilen 14, yalnız Fransızca bilen 5 kişidir. Yalnız bir dil bilen kaç kişidir?", "c": ["19", "14", "9"], "a": "14 + 5 = 19" },
    { "ders": "14.2.3", "s": "İki kümeli Venn şemasında “B dilini bilenler” hangi bölgelerden oluşur?", "c": ["Yalnız B ile ortak bölgeden", "Yalnız B bölgesinden", "Ortak bölge ile dışarıdan"], "a": "İki dili de bilenler B dilini de bilir." },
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
    { "ders": "14.2.3", "s": "Öğrencilerin %80'i A ya da B dilinden en az birini biliyor. İkisini de bilmeyenler yüzde kaçtır?", "c": ["20", "80", "40"], "a": "100 − 80 = 20" },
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
    { "ders": "14.2.4", "s": "Üç kümenin birleşim formülünde ikili kesişimler neden çıkarılır?", "c": ["Fazladan sayıldıkları için", "Boş küme oldukları için", "Birleşime ait olmadıkları için"], "a": "Ortak elemanlar her kümede yeniden sayılır." },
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
    { "ders": "14.2.4", "s": "Üç dili bilenler A, B ve C kümeleridir. “Üç dili de bilenler” hangi kümedir?", "c": ["A ∩ B ∩ C", "A ∪ B ∪ C", "(A ∩ B) ∪ C"], "a": "Üç kümede birden bulunanlar üçlü kesişimdedir." },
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
    { "ders": "14.2.1", "s": "s(A) ile s(B) toplanınca A ∩ B kümesindeki her eleman kaç kez sayılmış olur?", "c": ["2", "1", "3"], "a": "Bir kez A'da, bir kez B'de sayılır." },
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
    { "ders": "14.2.3", "s": "Resim yapanlar R, müzik yapanlar M kümesidir. “Resim yapıp müzik yapmayanlar” hangi kümedir?", "c": ["R \\ M", "R ∩ M", "M \\ R"], "a": "R'de olup M'de olmayanlar R \\ M kümesindedir." },
    { "ders": "14.2.3", "s": "Çay sevenlerin sayısı, kahve sevenlerin 2 katıdır. Kahve sevenler x kişiyse çay sevenler kaç kişidir?", "c": ["2x", "x + 2", "3x"], "a": "2 katı, 2 ile çarpmak demektir." },
    { "ders": "14.2.3", "s": "Yüzme ya da koşudan en az birini yapan 40 kişiden 32'si yalnız bir spor yapıyor. İkisini de yapan kaç kişidir?", "c": ["8", "32", "72"], "a": "40 − 32 = 8" },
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
    { "ders": "14.2.4", "s": "Hiçbir ikisinin ortak elemanı olmayan üç kümenin eleman sayıları 4, 3 ve 2'dir. Birleşimleri kaç elemanlıdır?", "c": ["9", "4", "24"], "a": "Ortak eleman yoksa sayılar toplanır: 4 + 3 + 2 = 9." },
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
    { "ders": "14.2.4", "s": "Kitap, dergi ve gazete okuma anketinde “yalnız kitap okuyan” biri için hangisi doğrudur?", "c": ["Dergi de gazete de okumaz", "Dergi okur, gazete okumaz", "Üçünü de okur"], "a": "“Yalnız” sözü öbür ikisini dışarıda bırakır." },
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
  "yks-karisim": [
    [
      "12.9.1",
      "Tuzlu suya su eklenince karışımın tuz yüzdesi azalır.",
      true
    ],
    [
      "12.9.1",
      "Tuzlu sudan su buharlaşınca kaptaki tuz da azalır.",
      false,
      "doğrusu: Tuz buharlaşmaz; yalnız kabın altı azalır."
    ],
    [
      "12.9.1",
      "Tuzlu suya tuz eklenince kabın yalnız içi artar.",
      false,
      "doğrusu: İçi de altı da artar."
    ],
    [
      "12.9.1",
      "%20'lik ve %40'lık iki tuzlu su karıştırılırsa sonuç her zaman %30'luk olur.",
      false,
      "doğrusu: Yalnız miktarlar eşitse %30 olur."
    ],
    [
      "12.9.1",
      "Eşit miktarda %10'luk ve %50'lik tuzlu su karıştırılırsa karışım %30'luk olur.",
      true
    ],
    [
      "12.9.1",
      "Bir karışımın bir kısmı dökülünce kalanın yüzdesi değişmez.",
      true
    ],
    [
      "12.9.1",
      "25 gram tuz ile 100 gram su karıştırılırsa %25'lik tuzlu su elde edilir.",
      false,
      "doğrusu: Alt 125 gramdır: 25/125 = %20."
    ]
  ],
  "yks-faiz": [
    [
      "12.10.1",
      "Faiz ile bankadaki para aynı şeydir.",
      false,
      "doğrusu: Bankadaki para = ana para + faiz."
    ],
    [
      "12.10.1",
      "Basit faizde 3 ayın faizi, 1 yıllık dilimin üçte biridir.",
      false,
      "doğrusu: 3 ay = 3/12 = 1/4 yıl; dilimin dörtte biridir."
    ],
    [
      "12.10.1",
      "Basit faizde 8 ayın faizi, 1 yıllık dilimin üçte ikisidir.",
      true
    ],
    [
      "12.10.1",
      "Para 2 katına çıktığında faiz, ana paraya eşittir.",
      true
    ],
    ["12.10.1", "Bileşik faizde kazanılan faiz de ana paraya eklenir.", true],
    [
      "12.10.1",
      "Bileşik faizde ikinci yılın faizi, birinci yılın faizinden büyüktür.",
      true
    ]
  ],
  "yks-hareket": [
    [
      "12.11.1",
      "45 dakika 0,45 saattir.",
      false,
      "doğrusu: 45/60 = 3/4 = 0,75 saat."
    ],
    [
      "12.11.1",
      "90 km/sa hız 25 m/sn'ye eşittir.",
      true
    ],
    [
      "12.11.1",
      "Aynı yolu daha hızlı giden araç daha kısa sürede varır.",
      true
    ],
    [
      "12.11.1",
      "Yarısı 60, yarısı 30 km/sa hızla gidilen bir yolda ortalama hız 45 km/sa'tir.",
      false,
      "doğrusu: Yolu 120 km al: 1 + 2 = 3 saat, 120/3 = 40 km/sa."
    ],
    [
      "12.11.1",
      "Mola süresi, yolculuğun toplam süresine eklenir.",
      true
    ],
    [
      "12.11.1",
      "Yarım saat erken varmakla yarım saat geç varmak arasında yarım saat fark vardır.",
      false,
      "doğrusu: 1/2 + 1/2 = 1 saat fark vardır."
    ],
    [
      "12.11.2",
      "Birbirine doğru giden iki aracın arası her saat hızlarının toplamı kadar kapanır.",
      true
    ],
    [
      "12.11.2",
      "Aynı yönde yetişme sorusunda araçların hızları toplanır.",
      false,
      "doğrusu: Aynı yönde hızların farkı alınır."
    ],
    [
      "12.11.2",
      "Aynı anda yola çıkan iki araç karşılaşana kadar eşit süre yol alır.",
      true
    ],
    [
      "12.11.2",
      "Aynı noktadan zıt yönlere giden iki aracın arası her saat hızlarının farkı kadar açılır.",
      false,
      "doğrusu: Zıt yönde hızların toplamı kadar açılır."
    ],
    [
      "12.11.2",
      "Tren bir köprüyü tamamen geçerken yalnız köprünün boyu kadar yol alır.",
      false,
      "doğrusu: Köprü + tren kadar yol alır."
    ],
    [
      "12.11.2",
      "Hızları farklı iki koşucu dairesel pistte aynı noktadan zıt yönlere çıkarsa, aynı yöne çıktıkları duruma göre daha geç karşılaşır.",
      false,
      "doğrusu: Zıt yönde hızlar toplanır, daha erken karşılaşırlar."
    ],
    [
      "12.11.2",
      "Akıntıya karşı giden kayığın hızından akıntının hızı çıkarılır.",
      true
    ],
    [
      "12.11.2",
      "Rüzgâr arkadan eserse uçağın hızına rüzgârın hızı eklenir.",
      true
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
    ["14.1.1", "Eşit kümelerin eleman sayıları da eşittir.", true],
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
    ["14.1.2", "{1, 2, 3} kümesi, {1, 2} kümesinin alt kümesidir.", false, "{1, 2} kümesi, {1, 2, 3} kümesinin alt kümesidir."],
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
