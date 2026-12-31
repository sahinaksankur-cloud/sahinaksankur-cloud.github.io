// Kuzey Kampüs – 📘 Diziler kitabının Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-dizi-1",
    "ad": "Dizi Kavramı",
    "ust": "📘 Diziler · 8.1",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/diziler/8.1",
    "baslik": "Diziler"
  },
  {
    "id": "yks-dizi-2",
    "ad": "Dizi Türleri",
    "ust": "📘 Diziler · 8.2",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/diziler/8.2"
  },
  {
    "id": "yks-dizi-3",
    "ad": "Toplamlar",
    "ust": "📘 Diziler · 8.3",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/diziler/8.3"
  }
];
  var sorular = {
  "yks-dizi-1": [
    {
      "ders": "8.1.1",
      "s": "Dizinin tanım kümesi hangisidir?",
      "c": [
        "Pozitif tam sayılar",
        "Gerçek sayılar",
        "Tüm tam sayılar"
      ],
      "a": "Dizide sıra 1'den başlar: 1, 2, 3, …"
    },
    {
      "ders": "8.1.1",
      "s": "a<sub>n</sub> = 3n + 5 dizisinin ilk terimi kaçtır?",
      "c": [
        "8",
        "5",
        "3"
      ],
      "a": "n = 1: 3 · 1 + 5 = 8."
    },
    {
      "ders": "8.1.1",
      "s": "Aşağıdakilerden hangisi bir dizide bulunabilir?",
      "c": [
        "a<sub>7</sub>",
        "a<sub>0</sub>",
        "a<sub>−1</sub>"
      ],
      "a": "Sıra numarası pozitif tam sayı olmalı."
    },
    {
      "ders": "8.1.1",
      "s": "a<sub>n</sub> gösteriminde n neyi anlatır?",
      "c": [
        "Terimin sırasını",
        "Terimin değerini",
        "Terim sayısını"
      ],
      "a": "Alttaki n indistir: terimin sıra numarası."
    },
    {
      "ders": "8.1.1",
      "s": "Bir dizinin grafiği nasıl görünür?",
      "c": [
        "Ayrık noktalar",
        "Kesintisiz çizgi",
        "Kapalı eğri"
      ],
      "a": "1. ile 2. terim arasında başka terim yoktur."
    },
    {
      "ders": "8.1.1",
      "s": "a<sub>n</sub> = (n + 4)/(n − 3) neden dizi belirtmez?",
      "c": [
        "n = 3'te payda 0 olur",
        "n = −4'te pay 0 olur",
        "Kesirli olduğu için"
      ],
      "a": "n = 3 pozitif tam sayıdır ve terimi tanımsız yapar."
    },
    {
      "ders": "8.1.1",
      "s": "Aşağıdakilerden hangisi dizi belirtir?",
      "c": [
        "1/(n + 2)",
        "1/(n − 2)",
        "1/(n − 5)"
      ],
      "a": "n + 2 hiçbir pozitif tam sayı için 0 olmaz."
    },
    {
      "ders": "8.1.1",
      "s": "a<sub>n</sub> = √(n − 2) neden dizi belirtmez?",
      "c": [
        "n = 1'de kök içi negatif",
        "n = 2'de kök içi 0",
        "Köklü olduğu için"
      ],
      "a": "n = 1 için √(−1) gerçek sayı değildir. Kök içi 0 olabilir."
    },
    {
      "ders": "8.1.1",
      "s": "a<sub>n</sub> = √(16 − n<sup>2</sup>) genel terimli sonlu dizi en çok kaç terimlidir?",
      "c": [
        "4",
        "16",
        "5"
      ],
      "a": "n<sup>2</sup> ≤ 16 olmalı: n = 1, 2, 3, 4."
    },
    {
      "ders": "8.1.1",
      "s": "(a<sub>n</sub>) = (1, 4, 9, …) dizisinin genel terimi hangisi olabilir?",
      "c": [
        "n<sup>2</sup>",
        "2n",
        "3n − 2"
      ],
      "a": "1<sup>2</sup>, 2<sup>2</sup>, 3<sup>2</sup>."
    },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub> = n<sup>2</sup> + 1 olduğuna göre a<sub>3</sub> kaçtır?",
      "c": [
        "10",
        "7",
        "9"
      ],
      "a": "3<sup>2</sup> + 1 = 10."
    },
    { "ders": "8.1.2", "s": "a<sub>n</sub> = 4n − 3 dizisinde 37'nin kaçıncı terim olduğunu bulmak için hangi denklem yazılır?", "c": ["4n − 3 = 37", "4 · 37 − 3 = n", "4n − 3 = n"], "a": "Genel terim 37'ye eşitlenir, n aranır." },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub> = 2n + 1 dizisinde aşağıdakilerden hangisi terim olamaz?",
      "c": [
        "8",
        "9",
        "15"
      ],
      "a": "2n + 1 hep tektir."
    },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub> = n − 7 dizisinin kaç terimi negatiftir?",
      "c": [
        "6",
        "7",
        "8"
      ],
      "a": "n &lt; 7: 1, 2, 3, 4, 5, 6."
    },
    { "ders": "8.1.2", "s": "a<sub>n</sub> = 6/n dizisinin hangi terimi tam sayı değildir?", "c": ["a<sub>4</sub>", "a<sub>2</sub>", "a<sub>3</sub>"], "a": "6/4 tam sayı değildir." },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub> = 3n − 1 olduğuna göre a<sub>n + 1</sub> hangisidir?",
      "c": [
        "3n + 2",
        "3n",
        "3n + 1"
      ],
      "a": "n yerine n + 1 yazılır: 3(n + 1) − 1 = 3n + 2."
    },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub> = 1 + 3 + 5 + … + (2n − 1) olduğuna göre a<sub>3</sub> kaçtır?",
      "c": [
        "9",
        "5",
        "6"
      ],
      "a": "Son terim 5'tir: 1 + 3 + 5 = 9."
    },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub>, n'nin rakamları toplamı ise a<sub>23</sub> kaçtır?",
      "c": [
        "5",
        "6",
        "23"
      ],
      "a": "2 + 3 = 5."
    },
    {
      "ders": "8.1.2",
      "s": "n tek ise a<sub>n</sub> = n<sup>2</sup>, n çift ise a<sub>n</sub> = n + 4 olduğuna göre a<sub>4</sub> kaçtır?",
      "c": [
        "8",
        "16",
        "20"
      ],
      "a": "4 çifttir: 4 + 4 = 8."
    },
    {
      "ders": "8.1.2",
      "s": "a<sub>n</sub> = n<sup>2</sup> − 6n + 11 dizisinin en küçük terimi hangisidir?",
      "c": [
        "a<sub>3</sub>",
        "a<sub>1</sub>",
        "a<sub>6</sub>"
      ],
      "a": "Tepe noktası n = 3'tedir."
    },
    {
      "ders": "8.1.2",
      "s": "b<sub>n</sub> = a<sub>n + 1</sub> ise b<sub>1</sub> aşağıdakilerden hangisidir?",
      "c": [
        "a<sub>2</sub>",
        "a<sub>1</sub>",
        "a<sub>0</sub>"
      ],
      "a": "n = 1 yazılınca a<sub>2</sub> olur."
    }
  ],
  "yks-dizi-2": [
    {
      "ders": "8.2.1",
      "s": "Aşağıdakilerden hangisi sabit dizidir?",
      "c": [
        "a<sub>n</sub> = 9",
        "a<sub>n</sub> = 9n",
        "a<sub>n</sub> = n + 9"
      ],
      "a": "Genel terimde n yoksa her terim aynıdır."
    },
    {
      "ders": "8.2.1",
      "s": "a<sub>n</sub> = (k − 2)n + 7 dizisi sabit olduğuna göre k kaçtır?",
      "c": [
        "2",
        "7",
        "0"
      ],
      "a": "n'nin katsayısı 0 olmalı: k = 2."
    },
    {
      "ders": "8.2.1",
      "s": "(6n + 9)/(2n + 3) dizisinin her terimi kaçtır?",
      "c": [
        "3",
        "9",
        "6"
      ],
      "a": "Pay, paydanın 3 katıdır."
    },
    {
      "ders": "8.2.1",
      "s": "a<sub>n</sub> = 4 − 2n dizisi nasıldır?",
      "c": [
        "Azalan",
        "Artan",
        "Sabit"
      ],
      "a": "Ardışık fark −2'dir."
    },
    {
      "ders": "8.2.1",
      "s": "a<sub>n + 1</sub> − a<sub>n</sub> her n için pozitifse dizi nasıldır?",
      "c": [
        "Artan",
        "Azalan",
        "Sabit"
      ],
      "a": "Her terim bir öncekinden büyüktür."
    },
    {
      "ders": "8.2.1",
      "s": "a<sub>n</sub> = (−1)<sup>n</sup> dizisi nasıldır?",
      "c": [
        "Monoton değildir",
        "Artandır",
        "Sabittir"
      ],
      "a": "−1, 1, −1, 1, … bir artar, bir azalır."
    },
    {
      "ders": "8.2.1",
      "s": "a<sub>n</sub> = 2 + 6/(n + 1) dizisi nasıldır?",
      "c": [
        "Azalan",
        "Artan",
        "Sabit"
      ],
      "a": "n büyüdükçe 6/(n + 1) küçülür."
    },
    {
      "ders": "8.2.1",
      "s": "İki dizinin eşit olması için ne gerekir?",
      "c": [
        "Her n için terimlerin eşit olması",
        "İlk terimlerin eşit olması",
        "İlk üç terimin eşit olması"
      ],
      "a": "Eşitlik bütün sıralarda sağlanmalıdır."
    },
    {
      "ders": "8.2.1",
      "s": "(p − 1)n<sup>2</sup> ile 3n<sup>2</sup> genel terimli diziler eşit olduğuna göre p kaçtır?",
      "c": [
        "4",
        "3",
        "2"
      ],
      "a": "p − 1 = 3."
    },
    {
      "ders": "8.2.1",
      "s": "a<sub>n</sub> = 3<sup>n</sup> dizisinde a<sub>n + 1</sub>/a<sub>n</sub> oranı kaçtır?",
      "c": [
        "3",
        "n",
        "1"
      ],
      "a": "3<sup>n + 1</sup>/3<sup>n</sup> = 3; 1'den büyük, dizi artandır."
    },
    {
      "ders": "8.2.2",
      "s": "1, 3, 6, 10, … üçgensel sayılarında sonraki terim kaçtır?",
      "c": [
        "15",
        "14",
        "13"
      ],
      "a": "2, 3, 4 eklendi; şimdi 5 eklenir."
    },
    {
      "ders": "8.2.2",
      "s": "Kare sayılar dizisinde 6. terim kaçtır?",
      "c": [
        "36",
        "12",
        "30"
      ],
      "a": "6<sup>2</sup> = 36."
    },
    {
      "ders": "8.2.2",
      "s": "1 + 3 + 5 + 7 toplamı kaçtır?",
      "c": [
        "16",
        "15",
        "12"
      ],
      "a": "İlk 4 tek sayının toplamı 4<sup>2</sup> = 16."
    },
    {
      "ders": "8.2.2",
      "s": "Fibonacci dizisinde her terim nasıl bulunur?",
      "c": [
        "Önceki iki terim toplanır",
        "Önceki terime 2 eklenir",
        "Önceki terim 2 ile çarpılır"
      ],
      "a": "1, 1, 2, 3, 5, 8, …"
    },
    {
      "ders": "8.2.2",
      "s": "1, 1, 2, 3, 5, 8, … dizisinde sonraki terim kaçtır?",
      "c": [
        "13",
        "11",
        "16"
      ],
      "a": "5 + 8 = 13."
    },
    {
      "ders": "8.2.2",
      "s": "a<sub>1</sub> = 1 ve a<sub>n + 1</sub> = 2a<sub>n</sub> + 1 olduğuna göre a<sub>2</sub> kaçtır?",
      "c": [
        "3",
        "2",
        "4"
      ],
      "a": "2 · 1 + 1 = 3."
    },
    {
      "ders": "8.2.2",
      "s": "a<sub>1</sub> = 3 ve a<sub>n + 1</sub> = a<sub>n</sub> + 2n olduğuna göre a<sub>2</sub> kaçtır?",
      "c": [
        "5",
        "7",
        "4"
      ],
      "a": "n = 1: 3 + 2 · 1 = 5."
    },
    {
      "ders": "8.2.2",
      "s": "Kibrit örüntüsü 4, 7, 10, … diye gidiyor. Her adımda kaç kibrit eklenir?",
      "c": [
        "3",
        "4",
        "7"
      ],
      "a": "7 − 4 = 3."
    },
    {
      "ders": "8.2.2",
      "s": "6 terimde bir tekrar eden dizide a<sub>25</sub> hangi terime eşittir?",
      "c": [
        "a<sub>1</sub>",
        "a<sub>4</sub>",
        "a<sub>6</sub>"
      ],
      "a": "25 = 6 · 4 + 1, kalan 1."
    },
    {
      "ders": "8.2.2",
      "s": "1. şekilden 10. şekle kaç adım atılır?",
      "c": [
        "9",
        "10",
        "11"
      ],
      "a": "İlk şekil zaten vardır: 10 − 1 = 9."
    },
    {
      "ders": "8.2.2",
      "s": "Üçgensel sayılarda n. terim hangisidir?",
      "c": [
        "n · (n + 1)/2",
        "n<sup>2</sup>",
        "2n − 1"
      ],
      "a": "İki eş üçgen bir dikdörtgen yapar; yarısı alınır."
    },
    {
      "ders": "8.2.3",
      "s": "3, 7, 11, 15, … aritmetik dizisinin ortak farkı kaçtır?",
      "c": [
        "4",
        "3",
        "7"
      ],
      "a": "7 − 3 = 4."
    },
    {
      "ders": "8.2.3",
      "s": "İlk terimi 5, ortak farkı 2 olan aritmetik dizinin 4. terimi kaçtır?",
      "c": [
        "11",
        "13",
        "10"
      ],
      "a": "4. terime 3 adım: 5 + 3 · 2 = 11."
    },
    {
      "ders": "8.2.3",
      "s": "a<sub>5</sub>'ten a<sub>11</sub>'e kaç ortak fark eklenir?",
      "c": [
        "6",
        "5",
        "11"
      ],
      "a": "11 − 5 = 6 adım."
    },
    {
      "ders": "8.2.3",
      "s": "a<sub>9</sub> − a<sub>4</sub> farkı kaç d'dir?",
      "c": [
        "5d",
        "4d",
        "13d"
      ],
      "a": "4. terimden 9. terime 5 adım."
    },
    {
      "ders": "8.2.3",
      "s": "Aritmetik dizide a<sub>10</sub> = 6 olduğuna göre a<sub>7</sub> + a<sub>13</sub> kaçtır?",
      "c": [
        "12",
        "6",
        "20"
      ],
      "a": "3 adım geri ve 3 adım ileri: 2 · 6 = 12."
    },
    {
      "ders": "8.2.3",
      "s": "Aritmetik dizide ardışık üç terimin toplamı 21 ise ortadaki terim kaçtır?",
      "c": [
        "7",
        "21",
        "3"
      ],
      "a": "3x = 21, x = 7."
    },
    {
      "ders": "8.2.3",
      "s": "3 ile 27 arasına 5 terim konunca aritmetik dizide kaç adım olur?",
      "c": [
        "6",
        "5",
        "7"
      ],
      "a": "7 terim vardır, aralarında 6 boşluk."
    },
    {
      "ders": "8.2.3",
      "s": "20, 17, 14, … dizisinin ortak farkı kaçtır?",
      "c": [
        "−3",
        "3",
        "17"
      ],
      "a": "17 − 20 = −3."
    },
    {
      "ders": "8.2.3",
      "s": "İlk sırada 12 sandalye var; her sırada bir öncekinden 3 fazla sandalye var. 3. sırada kaç sandalye vardır?",
      "c": [
        "18",
        "15",
        "21"
      ],
      "a": "12 + 2 · 3 = 18."
    },
    { "ders": "8.2.3", "s": "Aritmetik dizide a<sub>6</sub> = 20 ve a<sub>7</sub> = 17 ise ortak fark kaçtır?", "c": ["−3", "3", "37"], "a": "d = a<sub>7</sub> − a<sub>6</sub> = 17 − 20 = −3" },
    {
      "ders": "8.2.4",
      "s": "3, 6, 12, 24, … geometrik dizisinin ortak çarpanı kaçtır?",
      "c": [
        "2",
        "3",
        "6"
      ],
      "a": "6/3 = 2."
    },
    {
      "ders": "8.2.4",
      "s": "81, 27, 9, … dizisinin ortak çarpanı kaçtır?",
      "c": [
        "1/3",
        "3",
        "−54"
      ],
      "a": "27/81 = 1/3."
    },
    {
      "ders": "8.2.4",
      "s": "İlk terimi 2, ortak çarpanı 3 olan geometrik dizinin 3. terimi kaçtır?",
      "c": [
        "18",
        "11",
        "54"
      ],
      "a": "İki kez 3 ile çarpılır: 2 · 9 = 18."
    },
    {
      "ders": "8.2.4",
      "s": "a<sub>1</sub>'den a<sub>5</sub>'e kaç kez ortak çarpanla çarpılır?",
      "c": [
        "4",
        "5",
        "6"
      ],
      "a": "5 − 1 = 4 adım."
    },
    {
      "ders": "8.2.4",
      "s": "2, −6, 18, … dizisinde sonraki terim kaçtır?",
      "c": [
        "−54",
        "54",
        "−36"
      ],
      "a": "Ortak çarpan −3."
    },
    {
      "ders": "8.2.4",
      "s": "Pozitif terimli geometrik dizide a<sub>3</sub> · a<sub>9</sub> = 100 ise a<sub>6</sub> kaçtır?",
      "c": [
        "10",
        "50",
        "100"
      ],
      "a": "a<sub>6</sub>, ikisine eşit uzaklıktadır: a<sub>6</sub><sup>2</sup> = 100."
    },
    {
      "ders": "8.2.4",
      "s": "Geometrik dizide ardışık üç terimin çarpımı 27 ise ortadaki terim kaçtır?",
      "c": [
        "3",
        "9",
        "27"
      ],
      "a": "x<sup>3</sup> = 27, x = 3."
    },
    { "ders": "8.2.4", "s": "3 ile 24 arasına 2 terim konularak geometrik dizi yapılıyor. 3'ten 24'e kadar kaç kez ortak çarpanla çarpılır?", "c": ["3", "2", "4"], "a": "Dizi 4 terimli olur, arada 3 adım vardır." },
    {
      "ders": "8.2.4",
      "s": "Aşağıdakilerden hangisi geometrik dizinin terimi olamaz?",
      "c": [
        "0",
        "−5",
        "1/2"
      ],
      "a": "İlk terim ve ortak çarpan 0 olamaz."
    },
    {
      "ders": "8.2.4",
      "s": "Hem aritmetik hem geometrik olan üç ardışık terim için ne söylenir?",
      "c": [
        "Üçü de eşittir",
        "Üçü de 0'dır",
        "Üçü de farklıdır"
      ],
      "a": "Ortak fark 0 çıkar."
    },
    { "ders": "8.2.4", "s": "Pozitif terimli bir geometrik dizide r² = 9 bulundu. Ortak çarpan r kaçtır?", "c": ["3", "−3", "81"], "a": "Terimler pozitif olduğundan r = 3 alınır." }
  ],
  "yks-dizi-3": [
    {
      "ders": "8.3.1",
      "s": "S<sub>4</sub> neyi gösterir?",
      "c": [
        "İlk 4 terimin toplamını",
        "4. terimi",
        "4 · a<sub>1</sub>'i"
      ],
      "a": "S<sub>4</sub> = a<sub>1</sub> + a<sub>2</sub> + a<sub>3</sub> + a<sub>4</sub>."
    },
    {
      "ders": "8.3.1",
      "s": "S<sub>5</sub> − S<sub>4</sub> farkı neye eşittir?",
      "c": [
        "a<sub>5</sub>",
        "a<sub>4</sub>",
        "a<sub>1</sub>"
      ],
      "a": "İlk dört terim gider, a<sub>5</sub> kalır."
    },
    { "ders": "8.3.1", "s": "Bütün terimleri pozitif olan bir dizide S<sub>5</sub> ile S<sub>4</sub> için hangisi doğrudur?", "c": ["S<sub>5</sub> > S<sub>4</sub>", "S<sub>5</sub> &lt; S<sub>4</sub>", "S<sub>5</sub> = S<sub>4</sub>"], "a": "S<sub>5</sub>, S<sub>4</sub>'e pozitif a<sub>5</sub> eklenerek bulunur." },
    {
      "ders": "8.3.1",
      "s": "S<sub>n</sub> = n<sup>2</sup> + n olduğuna göre a<sub>1</sub> kaçtır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "a<sub>1</sub> = S<sub>1</sub> = 1 + 1 = 2."
    },
    { "ders": "8.3.1", "s": "S<sub>2</sub> = 4 ve S<sub>3</sub> = 9 olduğuna göre a<sub>3</sub> kaçtır?", "c": ["5", "13", "36"], "a": "a<sub>3</sub> = S<sub>3</sub> − S<sub>2</sub> = 9 − 4 = 5" },
    {
      "ders": "8.3.1",
      "s": "a<sub>8</sub> + a<sub>9</sub> toplamı hangisine eşittir?",
      "c": [
        "S<sub>9</sub> − S<sub>7</sub>",
        "S<sub>9</sub> − S<sub>8</sub>",
        "S<sub>9</sub> + S<sub>8</sub>"
      ],
      "a": "S<sub>9</sub>'dan ilk 7 terim çıkarılır."
    },
    {
      "ders": "8.3.1",
      "s": "S<sub>6</sub> = 20 ve a<sub>7</sub> = 5 olduğuna göre S<sub>7</sub> kaçtır?",
      "c": [
        "25",
        "15",
        "27"
      ],
      "a": "Bir terim eklenir."
    },
    { "ders": "8.3.1", "s": "(1 − 1/2) + (1/2 − 1/3) toplamında hangi iki sayı birbirini götürür?", "c": ["−1/2 ile +1/2", "1 ile −1/3", "−1/2 ile −1/3"], "a": "Ters işaretli iki sayının toplamı 0'dır." },
    { "ders": "8.3.1", "s": "Bir dizide a<sub>6</sub> = 0 ise hangisi kesin doğrudur?", "c": ["S<sub>6</sub> = S<sub>5</sub>", "S<sub>6</sub> = 0", "S<sub>5</sub> = 0"], "a": "S<sub>6</sub> = S<sub>5</sub> + a<sub>6</sub> = S<sub>5</sub> + 0" },
    {
      "ders": "8.3.1",
      "s": "n · n! hangi farka eşittir?",
      "c": [
        "(n + 1)! − n!",
        "n! − (n − 1)!",
        "(n + 1)! − 1"
      ],
      "a": "(n + 1) · n! − n!"
    },
    {
      "ders": "8.3.2",
      "s": "2 + 4 + 6 + 8 toplamının altına aynı toplam ters sırada yazılıyor. Her sütunun toplamı kaçtır?",
      "c": [
        "10",
        "8",
        "20"
      ],
      "a": "İlk + son = 2 + 8."
    },
    {
      "ders": "8.3.2",
      "s": "1 + 2 + 3 + … + 10 toplamı kaçtır?",
      "c": [
        "55",
        "50",
        "110"
      ],
      "a": "10 · (1 + 10)/2 = 55."
    },
    {
      "ders": "8.3.2",
      "s": "Aritmetik dizide ilk terim 3, son terim 17, terim sayısı 8 ise toplam kaçtır?",
      "c": [
        "80",
        "160",
        "20"
      ],
      "a": "8 · (3 + 17)/2 = 80."
    },
    {
      "ders": "8.3.2",
      "s": "5 terimli aritmetik dizide ortadaki terim 8 ise toplam kaçtır?",
      "c": [
        "40",
        "13",
        "80"
      ],
      "a": "5 · 8 = 40."
    },
    { "ders": "8.3.2", "s": "5, 9, 13, …, 25 dizisinde 5'ten 25'e 5 adımda gidiliyor. Bu dizide kaç terim vardır?", "c": ["6", "5", "4"], "a": "Terim sayısı, adım sayısından 1 fazladır." },
    {
      "ders": "8.3.2",
      "s": "S<sub>n</sub> = n · (a<sub>1</sub> + a<sub>n</sub>)/2 formülünde neden 2'ye bölünür?",
      "c": [
        "Toplam iki kez yazıldığı için",
        "İki terim olduğu için",
        "Ortak fark 2 olduğu için"
      ],
      "a": "Dizi bir de ters yazılıp eklenmişti."
    },
    {
      "ders": "8.3.2",
      "s": "Aritmetik dizide a<sub>4</sub> = 6 ise ilk 7 terimin toplamı kaçtır?",
      "c": [
        "42",
        "24",
        "28"
      ],
      "a": "a<sub>4</sub> ortadaki terimdir: 7 · 6."
    },
    {
      "ders": "8.3.2",
      "s": "4 + 7 + 10 + 13 toplamı kaçtır?",
      "c": [
        "34",
        "17",
        "68"
      ],
      "a": "4 · (4 + 13)/2 = 34."
    },
    {
      "ders": "8.3.2",
      "s": "Aritmetik dizide a<sub>1</sub> + a<sub>10</sub> = 21 ise a<sub>2</sub> + a<sub>9</sub> kaçtır?",
      "c": [
        "21",
        "19",
        "23"
      ],
      "a": "Biri d artar, öbürü d azalır."
    },
    {
      "ders": "8.3.2",
      "s": "Terim sayısı 9 olan aritmetik dizide ortadaki terim hangisidir?",
      "c": [
        "a<sub>5</sub>",
        "a<sub>4</sub>",
        "a<sub>9</sub>"
      ],
      "a": "Önünde 4, arkasında 4 terim vardır."
    },
    {
      "ders": "8.3.3",
      "s": "1 + 2 + 4 + 8 toplamı kaçtır?",
      "c": [
        "15",
        "16",
        "14"
      ],
      "a": "1 eklenince 16 olur: 16 − 1."
    },
    {
      "ders": "8.3.3",
      "s": "2 + 4 + 8 + 16 toplamı kaçtır?",
      "c": [
        "30",
        "32",
        "15"
      ],
      "a": "2S − S = 32 − 2 = 30."
    },
    {
      "ders": "8.3.3",
      "s": "S = 1 + 3 + 9 + 27 için hangi işlemle ortadaki terimler gider?",
      "c": [
        "3S − S",
        "2S − S",
        "S + 3S"
      ],
      "a": "Ortak çarpan 3'tür."
    },
    {
      "ders": "8.3.3",
      "s": "S = 1 + 2 + 4 + … + 64 olduğuna göre 2S − S hangisidir?",
      "c": [
        "128 − 1",
        "64 − 1",
        "128 + 1"
      ],
      "a": "2S'nin sonu 128, S'nin başı 1 kalır."
    },
    {
      "ders": "8.3.3",
      "s": "Ortadaki terimler gitsin diye rS, S'nin altına nasıl yazılır?",
      "c": [
        "Bir terim sağa kaydırılarak",
        "Hiç kaydırılmadan",
        "Ters sırada"
      ],
      "a": "Kaydırınca eşit terimler alt alta gelir."
    },
    {
      "ders": "8.3.3",
      "s": "İlk terimi 5, ortak çarpanı 1 olan geometrik dizide S<sub>6</sub> kaçtır?",
      "c": [
        "30",
        "5",
        "6"
      ],
      "a": "Bütün terimler 5: 6 · 5."
    },
    {
      "ders": "8.3.3",
      "s": "1 + x + x<sup>2</sup> toplamı aşağıdakilerden hangisine eşittir? (x ≠ 1)",
      "c": [
        "(x<sup>3</sup> − 1)/(x − 1)",
        "(x<sup>2</sup> − 1)/(x − 1)",
        "x<sup>3</sup> − 1"
      ],
      "a": "Son terimin bir sonraki kuvveti alınır."
    },
    {
      "ders": "8.3.3",
      "s": "3 + 6 + 12 toplamı 2S − S ile bulunurken hangi fark kalır?",
      "c": [
        "24 − 3",
        "12 − 3",
        "24 − 6"
      ],
      "a": "2S'nin sonu 24, S'nin başı 3."
    },
    {
      "ders": "8.3.3",
      "s": "1 + 3 + 9 toplamı kaçtır?",
      "c": [
        "13",
        "26",
        "27"
      ],
      "a": "(27 − 1)/2 = 13."
    },
    {
      "ders": "8.3.3",
      "s": "1/2 + 1/4 + 1/8 toplamı kaçtır?",
      "c": [
        "7/8",
        "1",
        "3/8"
      ],
      "a": "1 − 1/8 = 7/8."
    },
    {
      "ders": "8.3.4",
      "s": "Σ sembolü hangi işlemi anlatır?",
      "c": [
        "Toplama",
        "Çarpma",
        "Sıralama"
      ],
      "a": "Σ, toplam demektir."
    },
    { "ders": "8.3.4", "s": "k = 1'den 4'e kadar k² toplamı açık yazılırsa hangisi olur?", "c": ["1 + 4 + 9 + 16", "1 + 2 + 3 + 4", "2 + 4 + 6 + 8"], "a": "k yerine 1, 2, 3, 4 yazılıp kareleri alınır." },
    {
      "ders": "8.3.4",
      "s": "k = 1'den 6'ya kadar 2 toplamı kaçtır?",
      "c": [
        "12",
        "2",
        "21"
      ],
      "a": "k olmasa da 2, altı kez yazılır."
    },
    {
      "ders": "8.3.4",
      "s": "k = 3'ten 8'e kadar olan toplamda kaç terim vardır?",
      "c": [
        "6",
        "5",
        "8"
      ],
      "a": "8 − 3 + 1 = 6."
    },
    {
      "ders": "8.3.4",
      "s": "k = 1'den 5'e kadar (−1)<sup>k</sup> toplamı kaçtır?",
      "c": [
        "−1",
        "0",
        "1"
      ],
      "a": "−1 + 1 − 1 + 1 − 1 = −1."
    },
    {
      "ders": "8.3.4",
      "s": "2 + 4 + 6 + … + 40 toplamı, k = 1'den başlayan 2k terimleriyle yazılırsa üst sınır kaçtır?",
      "c": [
        "20",
        "40",
        "39"
      ],
      "a": "2k = 40, k = 20."
    },
    {
      "ders": "8.3.4",
      "s": "k = 1'den başlarsa 1, 4, 7, 10, … terimlerinin kuralı hangisidir?",
      "c": [
        "3k − 2",
        "3k + 1",
        "k + 3"
      ],
      "a": "k = 1 için 1, k = 2 için 4."
    },
    { "ders": "8.3.4", "s": "3 · 1 + 3 · 2 + 3 · 3 + 3 · 4 toplamı hangisine eşittir?", "c": ["3 · (1 + 2 + 3 + 4)", "3 + (1 + 2 + 3 + 4)", "12 · (1 + 2 + 3 + 4)"], "a": "Ortak çarpan 3 paranteze alınır." },
    { "ders": "8.3.4", "s": "k = 2'den 5'e kadar k² toplamında ilk toplanan sayı kaçtır?", "c": ["4", "1", "2"], "a": "k = 2 için 2² = 4" },
    { "ders": "8.3.4", "s": "5 + 10 + 15 + 20 toplamında k = 1, 2, 3, 4 için terimlerin kuralı hangisidir?", "c": ["5k", "k + 5", "5k + 5"], "a": "5 · 1, 5 · 2, 5 · 3, 5 · 4 yazılmıştır." },
    { "ders": "8.3.4", "s": "k = 1'den 9'a kadar 1/k − 1/(k + 1) toplamında yalnız ilk ve son sayı kalıyor. Toplam hangisidir?", "c": ["1 − 1/10", "1 − 1/9", "1 + 1/10"], "a": "İlk sayı 1/1, son sayı −1/10'dur." }
  ]
};
  var dy = {
  "yks-dizi-1": [
    [
      "8.1.1",
      "Her dizi bir fonksiyondur.",
      true
    ],
    [
      "8.1.1",
      "Bir dizinin 1,5. terimi bulunabilir.",
      false,
      "doğrusu: Sıra yalnız 1, 2, 3, … olur."
    ],
    [
      "8.1.1",
      "a<sub>n</sub> = ∛(n − 5) bir dizi belirtir.",
      true
    ],
    [
      "8.1.1",
      "1/(3n + 1) dizi belirtmez.",
      false,
      "doğrusu: 3n + 1 hiçbir pozitif n için 0 olmaz; dizidir."
    ],
    [
      "8.1.2",
      "a<sub>n + 1</sub> ile a<sub>n</sub> + 1 her zaman aynı şeydir.",
      false,
      "doğrusu: Birincisi sonraki terim, ikincisi terimin 1 fazlasıdır."
    ],
    ["8.1.2", "Bir dizide a<sub>n</sub> = k denkleminden n = 25/3 çıkarsa k bu dizinin bir terimidir.", false, "n sayma sayısı çıkmadığı için k dizinin terimi değildir."],
    [
      "8.1.2",
      "a<sub>n</sub> = 5n dizisinin 6. terimi 30'dur.",
      true
    ],
    [
      "8.1.2",
      "a<sub>n</sub> = n<sup>2</sup> − 2n dizisinde 15'in sırası aranırken n = 5 ve n = −3 bulunursa 15, 5. terimdir.",
      true
    ]
  ],
  "yks-dizi-2": [
    [
      "8.2.1",
      "Monoton dizi, artan ya da azalan dizidir.",
      true
    ],
    [
      "8.2.1",
      "n<sup>2</sup> − 8n dizisi baştan sona artandır.",
      false,
      "doğrusu: −7, −12, −15, −16, … önce azalır."
    ],
    [
      "8.2.1",
      "(−1)<sup>2n</sup> genel terimli dizi sabittir.",
      true
    ],
    [
      "8.2.1",
      "n<sup>2</sup> ile 3n − 2 dizilerinin ilk iki terimi eşit olduğundan diziler eşittir.",
      false,
      "doğrusu: Üçüncü terimler 9 ve 7'dir; eşit değiller."
    ],
    [
      "8.2.2",
      "6 terimde bir tekrar eden dizide a<sub>60</sub> = a<sub>6</sub>'dır.",
      true
    ],
    [
      "8.2.2",
      "İndirgeme bağıntısında ilk terim verilmese de dizi bellidir.",
      false,
      "doğrusu: İlk terim olmadan başlanamaz."
    ],
    [
      "8.2.2",
      "1 + 3 + 5 + … + (2n − 1) toplamı n<sup>2</sup>'dir.",
      true
    ],
    [
      "8.2.2",
      "Fibonacci dizisinde a<sub>7</sub> = a<sub>6</sub> + a<sub>1</sub>'dir.",
      false,
      "doğrusu: a<sub>7</sub> = a<sub>6</sub> + a<sub>5</sub>'tir."
    ],
    [
      "8.2.3",
      "5, 5, 5, 5, … ortak farkı 0 olan aritmetik dizidir.",
      true
    ],
    [
      "8.2.3",
      "a<sub>20</sub>, a<sub>1</sub>'e 20 ortak fark eklenerek bulunur.",
      false,
      "doğrusu: 19 adım vardır: a<sub>1</sub> + 19d."
    ],
    [
      "8.2.3",
      "Ortak farkı negatif olan aritmetik dizi azalandır.",
      true
    ],
    [
      "8.2.3",
      "1, 2, 4, 8 bir aritmetik dizinin ardışık terimleridir.",
      false,
      "doğrusu: Farklar 1, 2, 4; sabit değil."
    ],
    [
      "8.2.4",
      "5, 5, 5, … hem aritmetik hem geometrik dizidir.",
      true
    ],
    [
      "8.2.4",
      "Ortak çarpan negatifse terimlerin işareti sırayla değişir.",
      true
    ],
    [
      "8.2.4",
      "1, 4, 7, 10, … geometrik dizidir.",
      false,
      "doğrusu: Fark sabit (3); aritmetik dizidir."
    ],
    [
      "8.2.4",
      "Geometrik dizide a<sub>7</sub>, a<sub>4</sub>'ün r<sup>4</sup> katıdır.",
      false,
      "doğrusu: 3 adım vardır: r<sup>3</sup> katı."
    ]
  ],
  "yks-dizi-3": [
    [
      "8.3.1",
      "S<sub>1</sub> her zaman a<sub>1</sub>'e eşittir.",
      true
    ],
    [
      "8.3.1",
      "a<sub>n</sub> = S<sub>n</sub> − S<sub>n − 1</sub> eşitliği n = 1 için de kullanılır.",
      false,
      "doğrusu: S<sub>0</sub> yoktur; a<sub>1</sub> = S<sub>1</sub> alınır."
    ],
    [
      "8.3.1",
      "Bütün terimleri 2 olan dizide S<sub>n</sub> = 2n'dir.",
      true
    ],
    [
      "8.3.1",
      "S<sub>n</sub> = n<sup>2</sup> + 4n + 2 ise a<sub>1</sub> = 5'tir.",
      false,
      "doğrusu: a<sub>1</sub> = S<sub>1</sub> = 1 + 4 + 2 = 7."
    ],
    [
      "8.3.2",
      "Aritmetik dizide ilk ve son terime eşit uzaklıktaki terimlerin toplamı hep aynıdır.",
      true
    ],
    [
      "8.3.2",
      "1 + 2 + … + 20 toplamı 20 · 21'dir.",
      false,
      "doğrusu: 2'ye bölünür: 210."
    ],
    [
      "8.3.2",
      "Aritmetik dizi ters çevrilip kendisiyle toplanınca bütün sütunlar eşit olur.",
      true
    ],
    ["8.3.2", "Aritmetik dizide toplamı bulmak için ilk terimi, son terimi ve terim sayısını bilmek yeter.", true],
    [
      "8.3.3",
      "1 + 4 + 16 toplamı 21'dir.",
      true
    ],
    [
      "8.3.3",
      "1/2 + 1/4 + … + 1/2<sup>10</sup> toplamı 1'den büyüktür.",
      false,
      "doğrusu: 1 − 1/2<sup>10</sup>'dur; 1'den küçüktür."
    ],
    [
      "8.3.3",
      "S<sub>n</sub> = a<sub>1</sub> · (1 − r<sup>n</sup>)/(1 − r) formülü r = 1 için kullanılmaz.",
      true
    ],
    [
      "8.3.3",
      "1 + 3 + 9 + 27 toplamı 81 − 1'dir.",
      false,
      "doğrusu: 3S − S = 2S = 80; S = 40."
    ],
    [
      "8.3.4",
      "k yerine her yerde i yazılırsa toplam değişir.",
      false,
      "doğrusu: İndisin harfi önemli değildir."
    ],
    [
      "8.3.4",
      "Terim sayısı, üst sınır − alt sınır + 1'dir.",
      true
    ],
    ["8.3.4", "k = 1'den 4'e kadar (k + 1) toplamında ilk toplanan sayı 1'dir.", false, "k = 1 için k + 1 = 2'dir, ilk toplanan sayı 2'dir."],
    [
      "8.3.4",
      "1 + 4 + 7 + … + 64 toplamı 3k − 2 ile yazılırsa üst sınır 64 olur.",
      false,
      "doğrusu: 3k − 2 = 64, k = 22."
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
