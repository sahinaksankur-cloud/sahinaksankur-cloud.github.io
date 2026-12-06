// Kuzey Kampüs – 📘 İkinci Dereceden Denklemler kitabının (Kitaplar → Lise → AYT → İkinci Dereceden Denklemler) Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ikinci.py
// yks-fonksiyonlar.js ile aynı düzen; window.KK_YKS'ye ekler. Konu = kitabın bölümü (yks-ikinci-1 = 3.1 …); her soruda ders = "3.n.k".
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-ikinci-1",
    "ad": "Denklem Nedir?",
    "ust": "📘 İkinci Dereceden Denklemler · 3.1",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/ikinci-derece/3.1",
    "baslik": "İkinci Dereceden Denklemler"
  },
  {
    "id": "yks-ikinci-2",
    "ad": "Çözüm Yolları",
    "ust": "📘 İkinci Dereceden Denklemler · 3.2",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/ikinci-derece/3.2"
  },
  {
    "id": "yks-ikinci-3",
    "ad": "Diskriminant",
    "ust": "📘 İkinci Dereceden Denklemler · 3.3",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/ikinci-derece/3.3"
  },
  {
    "id": "yks-ikinci-4",
    "ad": "Değişken Değiştirme",
    "ust": "📘 İkinci Dereceden Denklemler · 3.4",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/ikinci-derece/3.4"
  },
  {
    "id": "yks-ikinci-5",
    "ad": "Karmaşık Sayılar",
    "ust": "📘 İkinci Dereceden Denklemler · 3.5",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/ikinci-derece/3.5"
  },
  {
    "id": "yks-ikinci-6",
    "ad": "Kökler ile Katsayılar",
    "ust": "📘 İkinci Dereceden Denklemler · 3.6",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/ikinci-derece/3.6"
  }
];
  var sorular = {
  "yks-ikinci-1": [
    {
      "ders": "3.1.1",
      "s": "Aşağıdakilerden hangisi bir özdeşliktir?",
      "c": [
        "(x + 2)² = x² + 4x + 4",
        "x² = 4x",
        "x + 2 = 4"
      ],
      "a": "(x + 2)² açılınca x² + 4x + 4 olur: her x için doğru."
    },
    {
      "ders": "3.1.1",
      "s": "(m − 4)x² + 5x − 2 = 0 denklemi ikinci dereceden olduğuna göre m hangi değeri alamaz?",
      "c": [
        "4",
        "−4",
        "0"
      ],
      "a": "x²'nin katsayısı 0 olamaz: m − 4 ≠ 0 ⇒ m ≠ 4."
    },
    {
      "ders": "3.1.1",
      "s": "(m + 3)x² + (m − 1)x + 8 = 0 denklemi birinci dereceden olduğuna göre denklemin kökü kaçtır?",
      "c": [
        "2",
        "−2",
        "8"
      ],
      "a": "m + 3 = 0 ⇒ m = −3; −4x + 8 = 0 ⇒ x = 2."
    },
    {
      "ders": "3.1.1",
      "s": "x² + mx − 15 = 0 denkleminin bir kökü 3 olduğuna göre m kaçtır?",
      "c": [
        "2",
        "−2",
        "5"
      ],
      "a": "9 + 3m − 15 = 0 ⇒ 3m = 6 ⇒ m = 2."
    },
    {
      "ders": "3.1.1",
      "s": "2x − x² = 7 denklemi ax² + bx + c = 0 biçiminde a = 1 olacak şekilde yazılırsa c kaçtır?",
      "c": [
        "7",
        "−7",
        "−2"
      ],
      "a": "x² − 2x + 7 = 0 ⇒ c = 7."
    },
    {
      "ders": "3.1.1",
      "s": "Aşağıdakilerden hangisi x² − 7x + 12 = 0 denkleminin köküdür?",
      "c": [
        "4",
        "2",
        "−3"
      ],
      "a": "x = 4: 16 − 28 + 12 = 0 sağlar."
    },
    {
      "ders": "3.1.1",
      "s": "f(x) = x² − 5x + k olmak üzere f(x) = 0 denkleminin bir kökü 1 olduğuna göre k kaçtır?",
      "c": [
        "4",
        "−4",
        "6"
      ],
      "a": "f(1) = 1 − 5 + k = 0 ⇒ k = 4."
    },
    {
      "ders": "3.1.1",
      "s": "Aşağıdakilerden hangisi ikinci dereceden bir bilinmeyenli denklemdir?",
      "c": [
        "(x − 1)(x + 2) = 0",
        "(x + 3)² = x²",
        "x³ + x² = 0"
      ],
      "a": "Açılınca x² + x − 2 = 0: en büyük üs 2. (x + 3)² = x²'de x²'ler gider."
    },
    {
      "ders": "3.1.2",
      "s": "(x − 5)(x + 2) = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−2, 5}",
        "{−5, 2}",
        "{5}"
      ],
      "a": "x − 5 = 0 ⇒ 5; x + 2 = 0 ⇒ −2."
    },
    {
      "ders": "3.1.2",
      "s": "x(x − 3)(x + 7) = 0 denkleminin kökleri toplamı kaçtır?",
      "c": [
        "−4",
        "4",
        "10"
      ],
      "a": "Kökler 0, 3, −7: toplam −4."
    },
    {
      "ders": "3.1.2",
      "s": "x² = 6x denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{0, 6}",
        "{6}",
        "{−6, 6}"
      ],
      "a": "x² − 6x = 0 ⇒ x(x − 6) = 0. x'e bölünürse 0 kaybolur."
    },
    {
      "ders": "3.1.2",
      "s": "(x − 1)² = 25 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−4, 6}",
        "{6}",
        "{−6, 4}"
      ],
      "a": "x − 1 = 5 ⇒ 6; x − 1 = −5 ⇒ −4."
    },
    {
      "ders": "3.1.2",
      "s": "(x² − 16)(x + 4) = 0 denkleminin çözüm kümesi kaç elemanlıdır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "Kökler 4, −4, −4: Ç = {−4, 4}."
    },
    {
      "ders": "3.1.2",
      "s": "(x − a)(x + 5) = 0 denkleminin kökleri toplamı 3 olduğuna göre a kaçtır?",
      "c": [
        "8",
        "−2",
        "2"
      ],
      "a": "Kökler a ve −5: a − 5 = 3 ⇒ a = 8."
    },
    {
      "ders": "3.1.2",
      "s": "(x − 4)(x − m) = 0 denkleminin çözüm kümesi tek elemanlı olduğuna göre m kaçtır?",
      "c": [
        "4",
        "−4",
        "0"
      ],
      "a": "Kökler 4 ve m aynı olmalı: m = 4."
    },
    {
      "ders": "3.1.2",
      "s": "(3x − 1)(x + 2) = 0 denkleminin kökleri çarpımı kaçtır?",
      "c": [
        "−2/3",
        "2/3",
        "−2"
      ],
      "a": "Kökler 1/3 ve −2: çarpım −2/3."
    }
  ],
  "yks-ikinci-2": [
    {
      "ders": "3.2.1",
      "s": "x² − 5x + 6 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{2, 3}",
        "{−3, −2}",
        "{1, 6}"
      ],
      "a": "(x − 2)(x − 3) = 0: çarpımı 6, toplamı −5 olan sayılar −2 ve −3."
    },
    {
      "ders": "3.2.1",
      "s": "x² − 49 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−7, 7}",
        "{7}",
        "{−49, 49}"
      ],
      "a": "İki kare farkı: (x − 7)(x + 7) = 0."
    },
    {
      "ders": "3.2.1",
      "s": "x² + 2x − 15 = 0 denkleminin kökleri aşağıdakilerden hangisidir?",
      "c": [
        "−5 ve 3",
        "5 ve −3",
        "−15 ve 1"
      ],
      "a": "(x + 5)(x − 3) = 0."
    },
    {
      "ders": "3.2.1",
      "s": "2x² − 7x + 3 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{1/2, 3}",
        "{−3, −1/2}",
        "{1, 3}"
      ],
      "a": "(2x − 1)(x − 3) = 0 ⇒ x = 1/2 veya x = 3."
    },
    {
      "ders": "3.2.1",
      "s": "x² − 8x + 16 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{4}",
        "{−4, 4}",
        "{−4}"
      ],
      "a": "Tam kare: (x − 4)² = 0."
    },
    {
      "ders": "3.2.1",
      "s": "3x² + 12x = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−4, 0}",
        "{0, 4}",
        "{−4}"
      ],
      "a": "Ortak çarpan: 3x(x + 4) = 0."
    },
    {
      "ders": "3.2.1",
      "s": "x² − 3x − 10 = 0 denkleminin büyük kökü kaçtır?",
      "c": [
        "5",
        "2",
        "−2"
      ],
      "a": "(x − 5)(x + 2) = 0: kökler 5 ve −2."
    },
    {
      "ders": "3.2.1",
      "s": "x² + mx + 12 = 0 denklemi (x + 3)(x + 4) = 0 biçiminde yazılabildiğine göre m kaçtır?",
      "c": [
        "7",
        "12",
        "−7"
      ],
      "a": "(x + 3)(x + 4) = x² + 7x + 12."
    },
    {
      "ders": "3.2.2",
      "s": "x² + 6x + 5 = 0 denklemi tam kareye tamamlanırsa aşağıdakilerden hangisi elde edilir?",
      "c": [
        "(x + 3)² = 4",
        "(x + 6)² = 31",
        "(x + 3)² = 5"
      ],
      "a": "x² + 6x = −5; iki tarafa 3² = 9 eklenir: (x + 3)² = 4."
    },
    {
      "ders": "3.2.2",
      "s": "x² − 4x + 1 = 0 denklemi (x − 2)² = k biçiminde yazılırsa k kaçtır?",
      "c": [
        "3",
        "1",
        "5"
      ],
      "a": "x² − 4x = −1; 4 eklenir: (x − 2)² = 3."
    },
    {
      "ders": "3.2.2",
      "s": "x² − 2x − 1 = 0 denkleminin kökleri aşağıdakilerden hangisidir?",
      "c": [
        "1 − √2 ve 1 + √2",
        "−1 ve 1",
        "2 − √2 ve 2 + √2"
      ],
      "a": "(x − 1)² = 2 ⇒ x − 1 = ±√2."
    },
    {
      "ders": "3.2.2",
      "s": "2x² − 3x − 2 = 0 denkleminin diskriminantı (Δ = b² − 4ac) kaçtır?",
      "c": [
        "25",
        "7",
        "−7"
      ],
      "a": "Δ = 9 − 4 · 2 · (−2) = 9 + 16 = 25."
    },
    {
      "ders": "3.2.2",
      "s": "x² + 4x − 2 = 0 denkleminin kökleri aşağıdakilerden hangisidir?",
      "c": [
        "−2 − √6 ve −2 + √6",
        "2 − √6 ve 2 + √6",
        "−2 − √2 ve −2 + √2"
      ],
      "a": "Δ = 16 + 8 = 24; x = (−4 ± 2√6)/2 = −2 ± √6."
    },
    {
      "ders": "3.2.2",
      "s": "3x² − 5x + 1 = 0 denkleminin kökleri x = (5 ± √k)/6 biçiminde ise k kaçtır?",
      "c": [
        "13",
        "37",
        "19"
      ],
      "a": "Δ = 25 − 12 = 13."
    },
    {
      "ders": "3.2.2",
      "s": "x² + 10x = 39 denklemi tam kareye tamamlanırsa aşağıdakilerden hangisi elde edilir?",
      "c": [
        "(x + 5)² = 64",
        "(x + 10)² = 139",
        "(x + 5)² = 39"
      ],
      "a": "İki tarafa 5² = 25 eklenir: 39 + 25 = 64. (Harezmi'nin örneği)"
    },
    {
      "ders": "3.2.2",
      "s": "x² − 6x + 7 = 0 denkleminin küçük kökü kaçtır?",
      "c": [
        "3 − √2",
        "3 + √2",
        "−3 − √2"
      ],
      "a": "Δ = 36 − 28 = 8; x = (6 ± 2√2)/2 = 3 ± √2."
    }
  ],
  "yks-ikinci-3": [
    {
      "ders": "3.3.1",
      "s": "x² − 6x + 9 = 0 denklemi için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "Çakışık iki reel kök vardır.",
        "İki farklı reel kök vardır.",
        "Reel kök yoktur."
      ],
      "a": "Δ = 36 − 36 = 0."
    },
    {
      "ders": "3.3.1",
      "s": "x² + x + 3 = 0 denklemi için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "Reel kök yoktur.",
        "İki farklı reel kök vardır.",
        "Çakışık iki reel kök vardır."
      ],
      "a": "Δ = 1 − 12 = −11 < 0."
    },
    {
      "ders": "3.3.1",
      "s": "x² − 4x + m = 0 denkleminin çakışık iki kökü olduğuna göre m kaçtır?",
      "c": [
        "4",
        "−4",
        "16"
      ],
      "a": "Δ = 16 − 4m = 0 ⇒ m = 4."
    },
    {
      "ders": "3.3.1",
      "s": "x² + 2x + m = 0 denkleminin reel kökü olmadığına göre m için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "m > 1",
        "m < 1",
        "m > 4"
      ],
      "a": "Δ = 4 − 4m < 0 ⇒ m > 1."
    },
    {
      "ders": "3.3.1",
      "s": "mx² − 4x + 1 = 0 denkleminin iki farklı reel kökü olduğuna göre m'nin alabileceği en büyük tam sayı değeri kaçtır?",
      "c": [
        "3",
        "4",
        "0"
      ],
      "a": "Δ = 16 − 4m > 0 ⇒ m < 4 (m ≠ 0). En büyük tam sayı 3."
    },
    {
      "ders": "3.3.1",
      "s": "x² − 5x − 7 = 0 denklemi için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "İki farklı reel kök vardır.",
        "Reel kök yoktur.",
        "Çakışık iki reel kök vardır."
      ],
      "a": "a ile c ters işaretli: Δ = 25 + 28 > 0."
    },
    {
      "ders": "3.3.1",
      "s": "x² − 7x + 10 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre |x₁ − x₂| kaçtır?",
      "c": [
        "3",
        "7",
        "10"
      ],
      "a": "|x₁ − x₂| = √Δ / |a| = √9 / 1 = 3."
    },
    {
      "ders": "3.3.1",
      "s": "x² + (m − 2)x + 9 = 0 denkleminin çakışık iki kökü olduğuna göre m'nin alabileceği değerler hangileridir?",
      "c": [
        "−4 ve 8",
        "8",
        "−8 ve 4"
      ],
      "a": "Δ = (m − 2)² − 36 = 0 ⇒ m − 2 = ±6 ⇒ m = 8 veya m = −4."
    }
  ],
  "yks-ikinci-4": [
    {
      "ders": "3.4.1",
      "s": "x⁴ − 5x² + 4 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−2, −1, 1, 2}",
        "{1, 4}",
        "{−2, 2}"
      ],
      "a": "t = x²: t² − 5t + 4 = 0 ⇒ t = 1 veya t = 4 ⇒ x = ±1, ±2."
    },
    {
      "ders": "3.4.1",
      "s": "x⁴ − 3x² − 4 = 0 denkleminin reel sayılardaki çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−2, 2}",
        "{−2, −1, 1, 2}",
        "{4}"
      ],
      "a": "t = x²: t = 4 veya t = −1. t ≥ 0 olmalı: x² = 4 ⇒ x = ±2."
    },
    {
      "ders": "3.4.1",
      "s": "x⁴ + 3x² + 2 = 0 denkleminin kaç tane reel kökü vardır?",
      "c": [
        "0",
        "2",
        "4"
      ],
      "a": "t = x²: t = −1 veya t = −2; ikisi de negatif, x² negatif olamaz."
    },
    {
      "ders": "3.4.1",
      "s": "4<sup>x</sup> − 6 · 2<sup>x</sup> + 8 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{1, 2}",
        "{2, 4}",
        "{1}"
      ],
      "a": "t = 2ˣ (t > 0): t² − 6t + 8 = 0 ⇒ t = 2 veya 4 ⇒ x = 1 veya 2."
    },
    {
      "ders": "3.4.1",
      "s": "x − 5√x + 6 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{4, 9}",
        "{2, 3}",
        "{−3, −2}"
      ],
      "a": "t = √x (t ≥ 0): t² − 5t + 6 = 0 ⇒ t = 2 veya 3 ⇒ x = 4 veya 9."
    },
    {
      "ders": "3.4.1",
      "s": "x² − 5|x| + 6 = 0 denkleminin çözüm kümesi kaç elemanlıdır?",
      "c": [
        "4",
        "2",
        "3"
      ],
      "a": "t = |x|: t = 2 veya 3 ⇒ x = ±2, ±3."
    },
    {
      "ders": "3.4.1",
      "s": "(x² + x)² − 8(x² + x) + 12 = 0 denkleminde t = x² + x yazılırsa t'nin alabileceği değerler hangileridir?",
      "c": [
        "2 ve 6",
        "−2 ve −6",
        "3 ve 4"
      ],
      "a": "t² − 8t + 12 = 0 ⇒ (t − 2)(t − 6) = 0."
    },
    {
      "ders": "3.4.1",
      "s": "x² − |x| − 6 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−3, 3}",
        "{−2, 3}",
        "{−3, −2, 2, 3}"
      ],
      "a": "t = |x|: t = 3 veya t = −2. |x| negatif olamaz: x = ±3."
    }
  ],
  "yks-ikinci-5": [
    {
      "ders": "3.5.1",
      "s": "i² kaçtır?",
      "c": [
        "−1",
        "1",
        "i"
      ],
      "a": "i, karesi −1 olan sayıdır."
    },
    {
      "ders": "3.5.1",
      "s": "√−25 ifadesinin eşiti aşağıdakilerden hangisidir?",
      "c": [
        "5i",
        "−5",
        "−5i"
      ],
      "a": "√−25 = √25 · √−1 = 5i."
    },
    {
      "ders": "3.5.1",
      "s": "z = 3 − 4i karmaşık sayısının sanal kısmı kaçtır?",
      "c": [
        "−4",
        "4",
        "−4i"
      ],
      "a": "Sanal kısım i'nin katsayısıdır: −4."
    },
    {
      "ders": "3.5.1",
      "s": "z = 7i karmaşık sayısının gerçel kısmı kaçtır?",
      "c": [
        "0",
        "7",
        "1"
      ],
      "a": "7i = 0 + 7i: gerçel kısım 0."
    },
    {
      "ders": "3.5.1",
      "s": "a + 3i = 5 + bi olduğuna göre a + b kaçtır?",
      "c": [
        "8",
        "2",
        "5"
      ],
      "a": "Gerçel kısımlar eşit: a = 5; sanal kısımlar eşit: b = 3."
    },
    {
      "ders": "3.5.1",
      "s": "x² + 9 = 0 denkleminin karmaşık sayılardaki kökleri aşağıdakilerden hangisidir?",
      "c": [
        "−3i ve 3i",
        "−3 ve 3",
        "−9i ve 9i"
      ],
      "a": "x² = −9 ⇒ x = ±√−9 = ±3i."
    },
    {
      "ders": "3.5.1",
      "s": "x² − 2x + 5 = 0 denkleminin kökleri aşağıdakilerden hangisidir?",
      "c": [
        "1 − 2i ve 1 + 2i",
        "−1 − 2i ve −1 + 2i",
        "1 − 4i ve 1 + 4i"
      ],
      "a": "Δ = 4 − 20 = −16; x = (2 ± 4i)/2 = 1 ± 2i."
    },
    {
      "ders": "3.5.1",
      "s": "x² + 4x + 13 = 0 denkleminin köklerinden biri a + bi (b > 0) olduğuna göre a + b kaçtır?",
      "c": [
        "1",
        "5",
        "−5"
      ],
      "a": "Δ = 16 − 52 = −36; x = (−4 ± 6i)/2 = −2 ± 3i ⇒ a = −2, b = 3."
    }
  ],
  "yks-ikinci-6": [
    {
      "ders": "3.6.1",
      "s": "x² − 7x + 3 = 0 denkleminin kökler toplamı kaçtır?",
      "c": [
        "7",
        "−7",
        "3"
      ],
      "a": "x₁ + x₂ = −b/a = 7."
    },
    {
      "ders": "3.6.1",
      "s": "2x² + 5x − 6 = 0 denkleminin kökler çarpımı kaçtır?",
      "c": [
        "−3",
        "3",
        "−5/2"
      ],
      "a": "x₁ · x₂ = c/a = −6/2 = −3."
    },
    {
      "ders": "3.6.1",
      "s": "x² − 4x + 2 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre x₁² + x₂² kaçtır?",
      "c": [
        "12",
        "16",
        "8"
      ],
      "a": "(x₁ + x₂)² − 2x₁x₂ = 16 − 4 = 12."
    },
    {
      "ders": "3.6.1",
      "s": "x² − 6x + 4 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre 1/x₁ + 1/x₂ kaçtır?",
      "c": [
        "3/2",
        "2/3",
        "6"
      ],
      "a": "(x₁ + x₂)/(x₁x₂) = 6/4 = 3/2."
    },
    {
      "ders": "3.6.1",
      "s": "x² − 5x + 2 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre |x₁ − x₂| kaçtır?",
      "c": [
        "√17",
        "17",
        "√33"
      ],
      "a": "|x₁ − x₂| = √Δ / |a| = √(25 − 8) = √17."
    },
    {
      "ders": "3.6.1",
      "s": "x² + (m − 3)x − 5 = 0 denkleminin kökleri birbirinin ters işaretlisi (x₂ = −x₁) olduğuna göre m kaçtır?",
      "c": [
        "3",
        "−3",
        "5"
      ],
      "a": "x₁ + x₂ = 0 ⇒ −(m − 3) = 0 ⇒ m = 3."
    },
    {
      "ders": "3.6.1",
      "s": "x² − 9x + m = 0 denkleminin köklerinden biri diğerinin 2 katı olduğuna göre m kaçtır?",
      "c": [
        "18",
        "9",
        "27"
      ],
      "a": "x₁ + 2x₁ = 9 ⇒ x₁ = 3, x₂ = 6; m = x₁ · x₂ = 18."
    },
    {
      "ders": "3.6.1",
      "s": "x² − 3x − 1 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre x₁²x₂ + x₁x₂² kaçtır?",
      "c": [
        "−3",
        "3",
        "−9"
      ],
      "a": "x₁x₂(x₁ + x₂) = (−1) · 3 = −3."
    },
    {
      "ders": "3.6.2",
      "s": "Kökleri 2 ve 5 olan, baş katsayısı 1 olan ikinci dereceden denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − 7x + 10 = 0",
        "x² + 7x + 10 = 0",
        "x² − 7x − 10 = 0"
      ],
      "a": "x² − (toplam)x + (çarpım) = 0: toplam 7, çarpım 10."
    },
    {
      "ders": "3.6.2",
      "s": "Kökleri −3 ve 4 olan, baş katsayısı 1 olan denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − x − 12 = 0",
        "x² + x − 12 = 0",
        "x² − x + 12 = 0"
      ],
      "a": "Toplam 1, çarpım −12."
    },
    {
      "ders": "3.6.2",
      "s": "Kökler toplamı 6, kökler çarpımı −2 olan, baş katsayısı 1 olan denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − 6x − 2 = 0",
        "x² + 6x − 2 = 0",
        "x² − 6x + 2 = 0"
      ],
      "a": "x² − 6x + (−2) = 0."
    },
    {
      "ders": "3.6.2",
      "s": "Kökleri 1 − √3 ve 1 + √3 olan, baş katsayısı 1 olan denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − 2x − 2 = 0",
        "x² − 2x + 2 = 0",
        "x² + 2x − 2 = 0"
      ],
      "a": "Toplam 2, çarpım 1 − 3 = −2."
    },
    {
      "ders": "3.6.2",
      "s": "x² − 5x + 3 = 0 denkleminin köklerinin 1 fazlasını kök kabul eden, baş katsayısı 1 olan denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − 7x + 9 = 0",
        "x² − 6x + 4 = 0",
        "x² − 7x + 4 = 0"
      ],
      "a": "Toplam 5 + 2 = 7; çarpım x₁x₂ + (x₁ + x₂) + 1 = 3 + 5 + 1 = 9."
    },
    {
      "ders": "3.6.2",
      "s": "x² − 4x + 1 = 0 denkleminin köklerinin 2 katını kök kabul eden, baş katsayısı 1 olan denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − 8x + 4 = 0",
        "x² − 8x + 2 = 0",
        "x² − 4x + 4 = 0"
      ],
      "a": "Toplam 2 · 4 = 8; çarpım 4 · 1 = 4."
    },
    {
      "ders": "3.6.2",
      "s": "x² − 6x + 2 = 0 denkleminin köklerinin çarpmaya göre terslerini kök kabul eden denklem aşağıdakilerden hangisidir?",
      "c": [
        "2x² − 6x + 1 = 0",
        "x² − 6x + 2 = 0",
        "2x² + 6x + 1 = 0"
      ],
      "a": "Toplam (x₁ + x₂)/(x₁x₂) = 3, çarpım 1/2: x² − 3x + 1/2 = 0 ⇒ 2x² − 6x + 1 = 0."
    },
    {
      "ders": "3.6.2",
      "s": "Kökleri çakışık ve 3 olan, baş katsayısı 1 olan denklem aşağıdakilerden hangisidir?",
      "c": [
        "x² − 6x + 9 = 0",
        "x² − 9 = 0",
        "x² + 6x + 9 = 0"
      ],
      "a": "(x − 3)² = 0 ⇒ x² − 6x + 9 = 0."
    }
  ]
};
  var dy = {
  "yks-ikinci-1": [
    [
      "3.1.1",
      "2(x + 3) = 2x + 6 eşitliği bir denklemdir.",
      false,
      "Her x için doğrudur: özdeşliktir."
    ],
    [
      "3.1.1",
      "ax² + bx + c = 0'da a = 0 ve b ≠ 0 olursa denklem birinci dereceden olur.",
      true
    ],
    [
      "3.1.1",
      "x + 2 = x + 5 denkleminin çözüm kümesi boş kümedir.",
      true,
      "2 = 5 kalır; hiçbir x sağlamaz."
    ],
    [
      "3.1.1",
      "Bir sayı denklemin kökü ise x yerine yazıldığında eşitliği sağlar.",
      true
    ],
    [
      "3.1.1",
      "f(x) = x² − 1 eşitliği bir denklemdir.",
      false,
      "Bir kuraldır: fonksiyondur. f(x) = 0 yazınca denklem olur."
    ],
    [
      "3.1.2",
      "(x − 2)(x − 3) = 0 ise x = 2 veya x = 3'tür.",
      true
    ],
    [
      "3.1.2",
      "(x − 1)(x − 2) = 2 ise x − 1 = 2 veya x − 2 = 2'dir.",
      false,
      "Parçaları ayırma kuralı yalnız çarpım 0 iken geçerlidir."
    ],
    [
      "3.1.2",
      "x² = 4x denkleminde iki taraf x'e bölünürse bütün kökler bulunur.",
      false,
      "x = 0 kökü kaybolur: Ç = {0, 4}."
    ],
    [
      "3.1.2",
      "(x + 4)² = 0 denkleminin çözüm kümesi {−4}'tür.",
      true
    ],
    [
      "3.1.2",
      "x² = 9 denkleminin tek kökü 3'tür.",
      false,
      "x = 3 veya x = −3."
    ]
  ],
  "yks-ikinci-2": [
    [
      "3.2.1",
      "x² − 9 = 0 denklemi (x − 3)(x + 3) = 0 biçiminde yazılabilir.",
      true
    ],
    [
      "3.2.1",
      "x² + 5x + 6 = 0 denkleminin kökleri 2 ve 3'tür.",
      false,
      "(x + 2)(x + 3) = 0: kökler −2 ve −3."
    ],
    [
      "3.2.1",
      "x² + 4 = 0 denklemi iki kare farkı ile çarpanlarına ayrılır.",
      false,
      "x² + 4 bir fark değil, toplamdır; reel kökü yoktur."
    ],
    [
      "3.2.1",
      "x² − 10x + 25 = 0 denkleminin çözüm kümesi tek elemanlıdır.",
      true,
      "(x − 5)² = 0 ⇒ Ç = {5}."
    ],
    [
      "3.2.1",
      "x² − 7x = 0 denkleminin köklerinden biri 0'dır.",
      true
    ],
    [
      "3.2.2",
      "x² + 8x ifadesini tam kare yapmak için 16 eklenir.",
      true,
      "8'in yarısı 4, karesi 16: (x + 4)²."
    ],
    [
      "3.2.2",
      "Kök formülü yalnız çarpanlarına ayrılabilen denklemlerde kullanılır.",
      false,
      "Her ikinci dereceden denklemde kullanılır."
    ],
    [
      "3.2.2",
      "ax² + bx + c = 0 denkleminde Δ = b² − 4ac'dir.",
      true
    ],
    [
      "3.2.2",
      "x² = 2 denkleminin kökleri −√2 ve √2'dir.",
      true
    ],
    [
      "3.2.2",
      "Tam kareye tamamlarken x'in katsayısının karesi eklenir.",
      false,
      "x'in katsayısının yarısının karesi eklenir."
    ]
  ],
  "yks-ikinci-3": [
    [
      "3.3.1",
      "Δ > 0 ise denklemin iki farklı reel kökü vardır.",
      true
    ],
    [
      "3.3.1",
      "Δ = 0 ise denklemin reel kökü yoktur.",
      false,
      "Δ = 0 ise çakışık (eşit) iki reel kök vardır."
    ],
    [
      "3.3.1",
      "a ile c ters işaretli ise denklemin iki farklı reel kökü vardır.",
      true,
      "ac < 0 ⇒ Δ = b² − 4ac > 0."
    ],
    [
      "3.3.1",
      "Δ = 0 ise ax² + bx + c ifadesi a ile bir tam karenin çarpımıdır.",
      true
    ],
    [
      "3.3.1",
      "x² + 1 = 0 denkleminde Δ = 0'dır.",
      false,
      "Δ = 0 − 4 = −4 < 0."
    ]
  ],
  "yks-ikinci-4": [
    [
      "3.4.1",
      "t = x² yazılırsa t ≥ 0 olmalıdır.",
      true
    ],
    [
      "3.4.1",
      "t = 2<sup>x</sup> yazılırsa t negatif olabilir.",
      false,
      "2ˣ her zaman pozitiftir: t > 0."
    ],
    [
      "3.4.1",
      "x⁴ − 1 = 0 denkleminin reel kökleri −1 ve 1'dir.",
      true
    ],
    [
      "3.4.1",
      "t = √x yazılırsa bulunan negatif t değerleri atılır.",
      true
    ],
    [
      "3.4.1",
      "x⁴ + 4x² = 0 denkleminin dört farklı reel kökü vardır.",
      false,
      "x²(x² + 4) = 0: yalnız x = 0."
    ]
  ],
  "yks-ikinci-5": [
    [
      "3.5.1",
      "i² = −1'dir.",
      true
    ],
    [
      "3.5.1",
      "√−16 = −4'tür.",
      false,
      "√−16 = 4i."
    ],
    [
      "3.5.1",
      "2 + 5i sayısının sanal kısmı 5i'dir.",
      false,
      "Sanal kısım i'nin katsayısıdır: 5."
    ],
    [
      "3.5.1",
      "Δ < 0 olan ikinci dereceden bir denklemin reel kökü yoktur; kökleri karmaşık sayıdır.",
      true
    ],
    [
      "3.5.1",
      "Her reel sayı, sanal kısmı 0 olan bir karmaşık sayıdır.",
      true,
      "Örneğin 4 = 4 + 0i."
    ]
  ],
  "yks-ikinci-6": [
    [
      "3.6.1",
      "ax² + bx + c = 0 denkleminin kökler toplamı b/a'dır.",
      false,
      "Kökler toplamı −b/a'dır."
    ],
    [
      "3.6.1",
      "ax² + bx + c = 0 denkleminin kökler çarpımı c/a'dır.",
      true
    ],
    [
      "3.6.1",
      "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂'dir.",
      true
    ],
    [
      "3.6.1",
      "|x₁ − x₂| = √Δ / |a|'dır.",
      true
    ],
    [
      "3.6.1",
      "Kökleri birbirinin çarpmaya göre tersi olan denklemde c = a'dır.",
      true,
      "x₁ · x₂ = c/a = 1."
    ],
    [
      "3.6.2",
      "Kökleri x₁ ve x₂ olan bir denklem x² − (x₁ + x₂)x + x₁x₂ = 0 biçiminde yazılabilir.",
      true
    ],
    [
      "3.6.2",
      "Kökleri 1 ve 4 olan, baş katsayısı 1 olan denklem x² + 5x + 4 = 0'dır.",
      false,
      "Toplam 5, çarpım 4: x² − 5x + 4 = 0."
    ],
    [
      "3.6.2",
      "Kökleri 0 ve 3 olan denklemin sabit terimi 0'dır.",
      true,
      "Kökler çarpımı 0."
    ],
    [
      "3.6.2",
      "P(x) = 0 denkleminin kökleri x₁ ve x₂ ise P(x − 2) = 0 denkleminin kökleri x₁ + 2 ve x₂ + 2'dir.",
      true,
      "x − 2 = x₁ ⇒ x = x₁ + 2."
    ],
    [
      "3.6.2",
      "Kökler toplamı 5, çarpımı 6 olan, baş katsayısı 1 olan denklem x² + 5x + 6 = 0'dır.",
      false,
      "x² − 5x + 6 = 0."
    ]
  ]
};
  konular.forEach(function (k) {
    if (!Y.konular.some(function (x) { return x.id === k.id; })) Y.konular.push(k);
    Y.sorular[k.id] = sorular[k.id] || [];
    (dy[k.id] || []).forEach(function (r) {
      Y.dogruYanlis.push({ k: k.id, ders: r[0], s: r[1], d: r[2], n: r[3] || "" });
    });
  });
})();
