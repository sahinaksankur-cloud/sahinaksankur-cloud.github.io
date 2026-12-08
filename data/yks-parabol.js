// Kuzey Kampüs – 📘 Parabol kitabının Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-parabol-1",
    "ad": "Parabol Nedir?",
    "ust": "📘 Parabol · 4.1",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/parabol/4.1",
    "baslik": "Parabol"
  },
  {
    "id": "yks-parabol-2",
    "ad": "Parabolün Grafiği",
    "ust": "📘 Parabol · 4.2",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/parabol/4.2"
  },
  {
    "id": "yks-parabol-3",
    "ad": "Parabolün Denklemini Yazma",
    "ust": "📘 Parabol · 4.3",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/parabol/4.3"
  },
  {
    "id": "yks-parabol-4",
    "ad": "Parabol ve Doğru",
    "ust": "📘 Parabol · 4.4",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/parabol/4.4"
  },
  {
    "id": "yks-parabol-5",
    "ad": "En Büyük ve En Küçük Değer",
    "ust": "📘 Parabol · 4.5",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/parabol/4.5"
  }
];
  var sorular = {
  "yks-parabol-1": [
    {
      "ders": "4.1.1",
      "s": "y = ax² parabolü (3, 27) noktasından geçtiğine göre a kaçtır?",
      "c": [
        "3",
        "9",
        "1/3"
      ],
      "a": "27 = a · 3² = 9a ⇒ a = 3."
    },
    {
      "ders": "4.1.1",
      "s": "y = ax² parabolü (−2, −8) noktasından geçtiğine göre a kaçtır?",
      "c": [
        "−2",
        "2",
        "4"
      ],
      "a": "−8 = a · (−2)² = 4a ⇒ a = −2."
    },
    {
      "ders": "4.1.1",
      "s": "Aşağıdaki parabollerden hangisinin kolları aşağı doğrudur?",
      "c": [
        "y = −4x²",
        "y = 4x²",
        "y = 0,4x²"
      ],
      "a": "a < 0 ise kollar aşağı açılır: a = −4."
    },
    {
      "ders": "4.1.1",
      "s": "Aşağıdaki parabollerden hangisi en dardır?",
      "c": [
        "y = −6x²",
        "y = 5x²",
        "y = 2x²"
      ],
      "a": "|a| büyüdükçe parabol daralır: |−6| = 6 en büyük."
    },
    {
      "ders": "4.1.1",
      "s": "Aşağıdaki parabollerden hangisi en geniştir?",
      "c": [
        "y = −0,2x²",
        "y = 3x²",
        "y = −x²"
      ],
      "a": "|a| küçüldükçe parabol genişler: |−0,2| = 0,2 en küçük."
    },
    {
      "ders": "4.1.1",
      "s": "f(x) = ax² ve f(−3) = 18 olduğuna göre a kaçtır?",
      "c": [
        "2",
        "−2",
        "6"
      ],
      "a": "f(−3) = 9a = 18 ⇒ a = 2."
    },
    {
      "ders": "4.1.1",
      "s": "f(x) = ax² ve f(4) − f(2) = 24 olduğuna göre a kaçtır?",
      "c": [
        "2",
        "12",
        "3"
      ],
      "a": "16a − 4a = 12a = 24 ⇒ a = 2."
    },
    {
      "ders": "4.1.1",
      "s": "y = (m − 5)x² parabolünün kolları yukarı doğru olduğuna göre m hangi aralıktadır?",
      "c": [
        "m > 5",
        "m < 5",
        "m > −5"
      ],
      "a": "Kollar yukarı ⇒ m − 5 > 0 ⇒ m > 5."
    },
    {
      "ders": "4.1.1",
      "s": "y = 3x² parabolü üzerinde ordinatı 12 olan noktalar hangileridir?",
      "c": [
        "(−2, 12) ve (2, 12)",
        "(−4, 12) ve (4, 12)",
        "Yalnız (2, 12)"
      ],
      "a": "3x² = 12 ⇒ x² = 4 ⇒ x = −2 veya x = 2."
    },
    {
      "ders": "4.1.1",
      "s": "y = −2x² parabolünün tepe noktası hangisidir?",
      "c": [
        "(0, 0)",
        "(0, −2)",
        "(−2, 0)"
      ],
      "a": "y = ax² parabollerinin hepsinin tepe noktası orijindir."
    },
    {
      "ders": "4.1.1",
      "s": "y = ax² parabolü, y = 3x² parabolünün x eksenine göre simetriği olduğuna göre a kaçtır?",
      "c": [
        "−3",
        "3",
        "1/3"
      ],
      "a": "x eksenine göre simetrikte her y değeri ters işaretli olur: a = −3."
    },
    {
      "ders": "4.1.1",
      "s": "y = (k − 1)x² parabolünün kolları yukarı doğrudur ve parabol y = x² parabolünden daha dardır. Buna göre k hangi aralıktadır?",
      "c": [
        "k > 2",
        "k > 1",
        "k < 2"
      ],
      "a": "Kollar yukarı ve daha dar ⇒ k − 1 > 1 ⇒ k > 2."
    },
    {
      "ders": "4.1.1",
      "s": "y = ax² parabolünün simetri ekseni hangisidir?",
      "c": [
        "x = 0",
        "y = 0",
        "x = a"
      ],
      "a": "y = ax² parabolleri y eksenine göre simetriktir: x = 0."
    },
    {
      "ders": "4.1.1",
      "s": "y = (1/4)x² parabolü üzerinde ordinatı 4 olan iki nokta arasındaki uzaklık kaç birimdir?",
      "c": [
        "8",
        "4",
        "16"
      ],
      "a": "x²/4 = 4 ⇒ x² = 16 ⇒ x = −4, x = 4; uzaklık 8."
    },
    {
      "ders": "4.1.2",
      "s": "y = x² parabolü 5 birim sağa ötelenirse hangi parabol elde edilir?",
      "c": [
        "y = (x − 5)²",
        "y = (x + 5)²",
        "y = x² + 5"
      ],
      "a": "Sağa öteleme: x yerine x − 5 yazılır."
    },
    {
      "ders": "4.1.2",
      "s": "y = x² parabolü 3 birim yukarı ötelenirse hangi parabol elde edilir?",
      "c": [
        "y = x² + 3",
        "y = (x − 3)²",
        "y = x² − 3"
      ],
      "a": "Yukarı öteleme: parantezin dışına 3 eklenir."
    },
    {
      "ders": "4.1.2",
      "s": "y = (x + 6)² parabolünün tepe noktası hangisidir?",
      "c": [
        "(−6, 0)",
        "(6, 0)",
        "(0, 6)"
      ],
      "a": "Tepe parantezi sıfır yapan x'tedir: x + 6 = 0 ⇒ x = −6."
    },
    {
      "ders": "4.1.2",
      "s": "y = −x² − 4 parabolünün tepe noktası hangisidir?",
      "c": [
        "(0, −4)",
        "(−4, 0)",
        "(0, 4)"
      ],
      "a": "y = −x² 4 birim aşağı ötelenmiştir: T(0, −4)."
    },
    {
      "ders": "4.1.2",
      "s": "y = 3(x − 2)² − 7 parabolünün tepe noktası hangisidir?",
      "c": [
        "(2, −7)",
        "(−2, −7)",
        "(2, 7)"
      ],
      "a": "y = a(x − r)² + k ⇒ T(r, k) = (2, −7)."
    },
    {
      "ders": "4.1.2",
      "s": "y = −(x + 5)² + 2 parabolünün simetri ekseni hangisidir?",
      "c": [
        "x = −5",
        "x = 5",
        "x = 2"
      ],
      "a": "Tepe T(−5, 2); simetri ekseni x = r = −5."
    },
    {
      "ders": "4.1.2",
      "s": "y = x² parabolü 2 birim sola ve 5 birim aşağı ötelenirse hangi parabol elde edilir?",
      "c": [
        "y = (x + 2)² − 5",
        "y = (x − 2)² − 5",
        "y = (x + 5)² − 2"
      ],
      "a": "Sola: x yerine x + 2; aşağı: 5 çıkarılır."
    },
    {
      "ders": "4.1.2",
      "s": "y = −x² parabolü 4 birim sağa ve 1 birim yukarı ötelenirse hangi parabol elde edilir?",
      "c": [
        "y = −(x − 4)² + 1",
        "y = −(x + 4)² + 1",
        "y = −(x − 4)² − 1"
      ],
      "a": "Sağa: x yerine x − 4; yukarı: 1 eklenir."
    },
    {
      "ders": "4.1.2",
      "s": "y = a(x + 2)² − 1 parabolü (0, 7) noktasından geçtiğine göre a kaçtır?",
      "c": [
        "2",
        "7/4",
        "4"
      ],
      "a": "7 = a(0 + 2)² − 1 ⇒ 4a = 8 ⇒ a = 2."
    },
    {
      "ders": "4.1.2",
      "s": "y = (x − 3)² + 1 parabolü y = x² parabolünden hangi ötelemeyle elde edilir?",
      "c": [
        "3 birim sağa, 1 birim yukarı",
        "3 birim sola, 1 birim yukarı",
        "1 birim sağa, 3 birim yukarı"
      ],
      "a": "Tepe (0, 0)'dan T(3, 1)'e taşınır."
    },
    {
      "ders": "4.1.2",
      "s": "y = (x − 2)² + 5 parabolünü y = (x + 1)² + 3 parabolüne taşıyan öteleme hangisidir?",
      "c": [
        "3 birim sola, 2 birim aşağı",
        "3 birim sağa, 2 birim aşağı",
        "3 birim sola, 2 birim yukarı"
      ],
      "a": "T(2, 5) → T(−1, 3): x 3 azalır, y 2 azalır."
    },
    {
      "ders": "4.1.2",
      "s": "y = (x − m)² + 2m − 3 parabolünün tepe noktası y = x doğrusu üzerinde olduğuna göre m kaçtır?",
      "c": [
        "3",
        "−3",
        "1"
      ],
      "a": "T(m, 2m − 3); 2m − 3 = m ⇒ m = 3."
    },
    {
      "ders": "4.1.3",
      "s": "y = x² − 4x + 7 ifadesi tam kareye tamamlanırsa hangisi elde edilir?",
      "c": [
        "y = (x − 2)² + 3",
        "y = (x − 2)² + 7",
        "y = (x + 2)² + 3"
      ],
      "a": "x² − 4x + 4 − 4 + 7 = (x − 2)² + 3."
    },
    {
      "ders": "4.1.3",
      "s": "y = x² + 10x + 20 parabolünün tepe noktası hangisidir?",
      "c": [
        "(−5, −5)",
        "(5, −5)",
        "(−5, 20)"
      ],
      "a": "r = −10/2 = −5; f(−5) = 25 − 50 + 20 = −5."
    },
    {
      "ders": "4.1.3",
      "s": "y = 2x² − 12x + 5 parabolünün tepe noktası hangisidir?",
      "c": [
        "(3, −13)",
        "(6, 5)",
        "(−3, −13)"
      ],
      "a": "r = −(−12)/(2 · 2) = 3; f(3) = 18 − 36 + 5 = −13."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = −x² + 4x + 1 fonksiyonunun en büyük değeri kaçtır?",
      "c": [
        "5",
        "2",
        "1"
      ],
      "a": "r = 2; f(2) = −4 + 8 + 1 = 5."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = x² − 6x + 11 fonksiyonunun en küçük değeri kaçtır?",
      "c": [
        "2",
        "3",
        "11"
      ],
      "a": "r = 3; f(3) = 9 − 18 + 11 = 2."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = x² − 4x + m fonksiyonunun en küçük değeri 5 olduğuna göre m kaçtır?",
      "c": [
        "9",
        "1",
        "5"
      ],
      "a": "r = 2; f(2) = m − 4 = 5 ⇒ m = 9."
    },
    {
      "ders": "4.1.3",
      "s": "y = x² − (m − 1)x + 2 parabolünün simetri ekseni x = 2 doğrusu olduğuna göre m kaçtır?",
      "c": [
        "5",
        "3",
        "4"
      ],
      "a": "r = (m − 1)/2 = 2 ⇒ m = 5."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = x² + bx + c fonksiyonu için f(−2) = f(6) olduğuna göre parabolün simetri ekseni hangisidir?",
      "c": [
        "x = 2",
        "x = 4",
        "x = 8"
      ],
      "a": "Aynı değeri veren iki x'in tam ortası: (−2 + 6)/2 = 2."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = 3x² − 6x + 4 fonksiyonunun görüntü kümesi hangisidir?",
      "c": [
        "[1, ∞)",
        "(−∞, 1]",
        "[4, ∞)"
      ],
      "a": "r = 1; f(1) = 3 − 6 + 4 = 1; a > 0 olduğundan [1, ∞)."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = −2x² − 8x + 1 fonksiyonunun görüntü kümesi hangisidir?",
      "c": [
        "(−∞, 9]",
        "[9, ∞)",
        "(−∞, 1]"
      ],
      "a": "r = −2; f(−2) = −8 + 16 + 1 = 9; a < 0 olduğundan (−∞, 9]."
    },
    {
      "ders": "4.1.3",
      "s": "y = x² − 8x + m parabolünün tepe noktası x ekseni üzerinde olduğuna göre m kaçtır?",
      "c": [
        "16",
        "8",
        "4"
      ],
      "a": "r = 4; f(4) = 16 − 32 + m = 0 ⇒ m = 16."
    },
    {
      "ders": "4.1.3",
      "s": "f(x) = −x² + bx + 4 parabolünün simetri ekseni x = 3 doğrusu olduğuna göre b kaçtır?",
      "c": [
        "6",
        "−6",
        "3"
      ],
      "a": "r = −b/(2 · (−1)) = b/2 = 3 ⇒ b = 6."
    },
    {
      "ders": "4.1.3",
      "s": "y = x² + 8x + 3 ifadesi y = (x + p)² + q biçiminde yazılırsa q kaçtır?",
      "c": [
        "−13",
        "3",
        "19"
      ],
      "a": "x² + 8x + 16 − 16 + 3 = (x + 4)² − 13."
    }
  ],
  "yks-parabol-2": [
    {
      "ders": "4.2.1",
      "s": "y = 4x² − x − 9 parabolü y eksenini hangi noktada keser?",
      "c": [
        "(0, −9)",
        "(0, 4)",
        "(−9, 0)"
      ],
      "a": "x = 0 ⇒ y = c = −9."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² − 7x + 10 parabolünün x eksenini kestiği noktalar hangileridir?",
      "c": [
        "(2, 0) ve (5, 0)",
        "(−2, 0) ve (−5, 0)",
        "(0, 2) ve (0, 5)"
      ],
      "a": "(x − 2)(x − 5) = 0 ⇒ x = 2, x = 5."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² − 16 parabolü x eksenini hangi noktalarda keser?",
      "c": [
        "(−4, 0) ve (4, 0)",
        "(0, −16)",
        "Yalnız (4, 0)"
      ],
      "a": "x² = 16 ⇒ x = −4 veya x = 4."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² + 2x + m parabolü x eksenine teğet olduğuna göre m kaçtır?",
      "c": [
        "1",
        "−1",
        "4"
      ],
      "a": "Teğet ⇒ Δ = 4 − 4m = 0 ⇒ m = 1."
    },
    {
      "ders": "4.2.1",
      "s": "m > 0 olmak üzere y = x² + mx + 9 parabolü x eksenine teğet olduğuna göre m kaçtır?",
      "c": [
        "6",
        "3",
        "36"
      ],
      "a": "Δ = m² − 36 = 0 ve m > 0 ⇒ m = 6."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² − 6x + m parabolü x eksenini kesmediğine göre m hangi aralıktadır?",
      "c": [
        "m > 9",
        "m < 9",
        "m > 3"
      ],
      "a": "Kesmez ⇒ Δ = 36 − 4m < 0 ⇒ m > 9."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² + 2x + m − 1 parabolü x eksenini iki farklı noktada kestiğine göre m hangi aralıktadır?",
      "c": [
        "m < 2",
        "m > 2",
        "m < 1"
      ],
      "a": "Δ = 4 − 4(m − 1) = 8 − 4m > 0 ⇒ m < 2."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² − 5x + 6 parabolünün x eksenini kestiği iki nokta arasındaki uzaklık kaç birimdir?",
      "c": [
        "1",
        "5",
        "6"
      ],
      "a": "(x − 2)(x − 3) = 0 ⇒ 3 − 2 = 1."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² − 2x − 15 parabolünün eksenleri kestiği üç noktanın oluşturduğu üçgenin alanı kaç birimkaredir?",
      "c": [
        "60",
        "120",
        "30"
      ],
      "a": "Kökler −3 ve 5 ⇒ taban 8; yükseklik 15; alan 8 · 15/2 = 60."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² + x + 1 parabolü x eksenini kaç noktada keser?",
      "c": [
        "0",
        "1",
        "2"
      ],
      "a": "Δ = 1 − 4 = −3 < 0 ⇒ kesmez."
    },
    {
      "ders": "4.2.1",
      "s": "y = −x² + 6x − 9 parabolünün x ekseni ile kaç ortak noktası vardır?",
      "c": [
        "1",
        "2",
        "0"
      ],
      "a": "Δ = 36 − 36 = 0 ⇒ x eksenine teğettir."
    },
    {
      "ders": "4.2.1",
      "s": "Bir parabol x eksenini (−3, 0) ve (7, 0) noktalarında kesmektedir. Bu parabolün simetri ekseni hangisidir?",
      "c": [
        "x = 2",
        "x = 5",
        "x = 4"
      ],
      "a": "r = (−3 + 7)/2 = 2."
    },
    {
      "ders": "4.2.1",
      "s": "y = x² − 6x + m parabolünün x eksenini kestiği iki nokta arasındaki uzaklık 4 birim olduğuna göre m kaçtır?",
      "c": [
        "5",
        "8",
        "9"
      ],
      "a": "√(36 − 4m) = 4 ⇒ 36 − 4m = 16 ⇒ m = 5."
    },
    {
      "ders": "4.2.2",
      "s": "y = x² − 6x + 8 parabolü çizilirken bulunan (0, 8) noktasının simetri eksenine göre simetriği hangisidir?",
      "c": [
        "(6, 8)",
        "(−6, 8)",
        "(3, 8)"
      ],
      "a": "Simetri ekseni x = 3; 0'ın 3'e göre simetriği 6'dır."
    },
    {
      "ders": "4.2.2",
      "s": "y = −x² + 4x + 5 parabolü için hangisi doğrudur?",
      "c": [
        "Kollar aşağı, T(2, 9)",
        "Kollar yukarı, T(2, 9)",
        "Kollar aşağı, T(−2, 9)"
      ],
      "a": "a = −1 < 0; r = 2, f(2) = −4 + 8 + 5 = 9."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolünün kolları aşağı doğrudur ve parabol y eksenini x ekseninin altında kesmektedir. a ve c'nin işaretleri nedir?",
      "c": [
        "a < 0, c < 0",
        "a < 0, c > 0",
        "a > 0, c < 0"
      ],
      "a": "Kollar aşağı ⇒ a < 0; (0, c) x ekseninin altında ⇒ c < 0."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolünde a > 0'dır ve tepe noktası y ekseninin solundadır. b için hangisi doğrudur?",
      "c": [
        "b > 0",
        "b < 0",
        "b = 0"
      ],
      "a": "r < 0 ⇒ a ile b aynı işaretli ⇒ b > 0."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolünün kolları aşağı doğrudur ve tepe noktası y ekseninin sağındadır. b için hangisi doğrudur?",
      "c": [
        "b > 0",
        "b < 0",
        "b = 0"
      ],
      "a": "r > 0 ⇒ a ile b ters işaretli; a < 0 ⇒ b > 0."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolünün tepe noktası y ekseni üzerinde olduğuna göre hangisi kesinlikle doğrudur?",
      "c": [
        "b = 0",
        "c = 0",
        "a = 0"
      ],
      "a": "r = −b/2a = 0 ⇒ b = 0."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolü orijinden geçtiğine göre hangisi kesinlikle doğrudur?",
      "c": [
        "c = 0",
        "b = 0",
        "Δ < 0"
      ],
      "a": "(0, c) = (0, 0) ⇒ c = 0."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolü x eksenine teğet olduğuna göre Δ için hangisi doğrudur?",
      "c": [
        "Δ = 0",
        "Δ > 0",
        "Δ < 0"
      ],
      "a": "Teğet ⇒ çakışık iki kök ⇒ Δ = 0."
    },
    {
      "ders": "4.2.2",
      "s": "Tepe noktası T(2, 3) olan ve kolları aşağı doğru olan parabol x eksenini kaç noktada keser?",
      "c": [
        "2",
        "0",
        "1"
      ],
      "a": "Tepe x ekseninin üstünde, kollar aşağı ⇒ iki noktada keser."
    },
    {
      "ders": "4.2.2",
      "s": "Tepe noktası T(−1, −4) olan ve kolları yukarı doğru olan f parabolü için f(x) = k denkleminin iki farklı reel kökü olduğuna göre k hangi aralıktadır?",
      "c": [
        "k > −4",
        "k < −4",
        "k > −1"
      ],
      "a": "En küçük değer −4; y = k doğrusu −4'ün üstündeyse iki noktada keser."
    },
    {
      "ders": "4.2.2",
      "s": "f(x) = x² − 4x + 3 olmak üzere f(x) = −1 denkleminin kaç reel kökü vardır?",
      "c": [
        "1",
        "2",
        "0"
      ],
      "a": "T(2, −1): y = −1 doğrusu parabole yalnız tepede değer."
    },
    {
      "ders": "4.2.2",
      "s": "y = ax² + bx + c parabolünde a ile c ters işaretli olduğuna göre parabol x eksenini kaç noktada keser?",
      "c": [
        "2",
        "0",
        "1"
      ],
      "a": "a · c < 0 ⇒ Δ = b² − 4ac > 0 ⇒ iki noktada keser."
    },
    {
      "ders": "4.2.2",
      "s": "Kolları yukarı doğru olan bir parabolün tepe noktası x ekseninin üstündedir. Bu parabol için Δ'nın işareti nedir?",
      "c": [
        "Δ < 0",
        "Δ > 0",
        "Δ = 0"
      ],
      "a": "Parabol x eksenini kesmez ⇒ Δ < 0."
    },
    {
      "ders": "4.2.2",
      "s": "f(x) = x² + 2x − 3 olmak üzere f(x) = k denkleminin reel kökü olmadığına göre k hangi aralıktadır?",
      "c": [
        "k < −4",
        "k > −4",
        "k < −3"
      ],
      "a": "r = −1; f(−1) = 1 − 2 − 3 = −4 en küçük değer; k < −4."
    }
  ],
  "yks-parabol-3": [
    {
      "ders": "4.3.1",
      "s": "Tepe noktası T(2, −1) olan ve (0, 3) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = (x − 2)² − 1",
        "y = (x + 2)² − 1",
        "y = 2(x − 2)² − 1"
      ],
      "a": "3 = a(0 − 2)² − 1 ⇒ 4a = 4 ⇒ a = 1."
    },
    {
      "ders": "4.3.1",
      "s": "Tepe noktası T(−3, 2) olan ve (−2, 5) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = 3(x + 3)² + 2",
        "y = 3(x − 3)² + 2",
        "y = (x + 3)² + 2"
      ],
      "a": "5 = a(−2 + 3)² + 2 ⇒ a = 3."
    },
    {
      "ders": "4.3.1",
      "s": "Tepe noktası T(1, 4) olan ve (3, 0) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = −(x − 1)² + 4",
        "y = (x − 1)² + 4",
        "y = −(x + 1)² + 4"
      ],
      "a": "0 = a(3 − 1)² + 4 ⇒ 4a = −4 ⇒ a = −1."
    },
    {
      "ders": "4.3.1",
      "s": "x eksenini 2 ve 4'te kesen ve (0, 8) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = (x − 2)(x − 4)",
        "y = (x + 2)(x + 4)",
        "y = 8(x − 2)(x − 4)"
      ],
      "a": "8 = a(0 − 2)(0 − 4) = 8a ⇒ a = 1."
    },
    {
      "ders": "4.3.1",
      "s": "x eksenini −2 ve 1'de kesen ve (0, 4) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = −2(x + 2)(x − 1)",
        "y = 2(x + 2)(x − 1)",
        "y = −2(x − 2)(x + 1)"
      ],
      "a": "4 = a(0 + 2)(0 − 1) = −2a ⇒ a = −2."
    },
    {
      "ders": "4.3.1",
      "s": "y = a(x + 1)(x − 3) parabolü (1, 8) noktasından geçtiğine göre a kaçtır?",
      "c": [
        "−2",
        "2",
        "−4"
      ],
      "a": "8 = a(1 + 1)(1 − 3) = −4a ⇒ a = −2."
    },
    {
      "ders": "4.3.1",
      "s": "x eksenine (4, 0) noktasında teğet olan ve (2, 8) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = 2(x − 4)²",
        "y = 2(x + 4)²",
        "y = 8(x − 4)²"
      ],
      "a": "y = a(x − 4)²; 8 = a(2 − 4)² = 4a ⇒ a = 2."
    },
    {
      "ders": "4.3.1",
      "s": "x eksenine (−1, 0) noktasında teğet olan ve (0, −3) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = −3(x + 1)²",
        "y = 3(x + 1)²",
        "y = −3(x − 1)²"
      ],
      "a": "y = a(x + 1)²; −3 = a(0 + 1)² ⇒ a = −3."
    },
    {
      "ders": "4.3.1",
      "s": "(0, −3), (1, 0) ve (−1, −4) noktalarından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = x² + 2x − 3",
        "y = x² − 2x − 3",
        "y = 2x² + x − 3"
      ],
      "a": "c = −3; a + b = 3, a − b = −1 ⇒ a = 1, b = 2."
    },
    {
      "ders": "4.3.1",
      "s": "y = ax² + bx + c parabolü (0, −7) noktasından geçtiğine göre c kaçtır?",
      "c": [
        "−7",
        "7",
        "0"
      ],
      "a": "x = 0 ⇒ y = c = −7."
    },
    {
      "ders": "4.3.1",
      "s": "Tepe noktası T(0, 9) olan ve (3, 0) noktasından geçen parabolün denklemi hangisidir?",
      "c": [
        "y = −x² + 9",
        "y = x² + 9",
        "y = −x² + 3"
      ],
      "a": "y = ax² + 9; 0 = 9a + 9 ⇒ a = −1."
    },
    {
      "ders": "4.3.1",
      "s": "Tepe noktası T(2, 1) olan ve (4, 9) noktasından geçen y = f(x) parabolü için f(0) kaçtır?",
      "c": [
        "9",
        "1",
        "5"
      ],
      "a": "9 = 4a + 1 ⇒ a = 2; f(0) = 2 · 4 + 1 = 9."
    },
    {
      "ders": "4.3.1",
      "s": "x eksenini 1 ve 5'te kesen ve y eksenini (0, −5) noktasında kesen parabolün tepe noktası hangisidir?",
      "c": [
        "(3, 4)",
        "(3, −4)",
        "(−3, 4)"
      ],
      "a": "−5 = a(−1)(−5) ⇒ a = −1; r = 3, f(3) = −(2)(−2) = 4."
    },
    {
      "ders": "4.3.1",
      "s": "y = x² + bx + c parabolü x eksenine (−2, 0) noktasında teğet olduğuna göre c kaçtır?",
      "c": [
        "4",
        "−4",
        "2"
      ],
      "a": "y = (x + 2)² = x² + 4x + 4 ⇒ c = 4."
    },
    {
      "ders": "4.3.1",
      "s": "Grafiği x eksenini (−4, 0) ve (0, 0) noktalarında kesen ve tepe noktası (−2, −4) olan parabolün denklemi hangisidir?",
      "c": [
        "y = x² + 4x",
        "y = x² − 4x",
        "y = −x² − 4x"
      ],
      "a": "y = ax(x + 4); −4 = a(−2)(2) ⇒ a = 1."
    },
    {
      "ders": "4.3.1",
      "s": "Tepe noktası T(1, −8) olan ve (0, −6) noktasından geçen parabol x eksenini hangi apsisli noktalarda keser?",
      "c": [
        "−1 ve 3",
        "1 ve −3",
        "−1 ve 1"
      ],
      "a": "−6 = a − 8 ⇒ a = 2; 2(x − 1)² = 8 ⇒ x − 1 = ±2."
    },
    {
      "ders": "4.3.1",
      "s": "x eksenini 0 ve 6'da kesen ve tepe noktasının ordinatı 9 olan parabolün denklemi hangisidir?",
      "c": [
        "y = −x² + 6x",
        "y = x² − 6x",
        "y = −x² − 6x"
      ],
      "a": "y = ax(x − 6); tepe (3, 9): 9 = a · 3 · (−3) ⇒ a = −1."
    }
  ],
  "yks-parabol-4": [
    {
      "ders": "4.4.1",
      "s": "y = x² parabolü ile y = 2x + 3 doğrusunun kesişim noktaları hangileridir?",
      "c": [
        "(−1, 1) ve (3, 9)",
        "(1, 1) ve (−3, 9)",
        "(−1, 0) ve (3, 0)"
      ],
      "a": "x² − 2x − 3 = 0 ⇒ x = −1, x = 3; y = 2x + 3'te yerine yaz."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² + 4 parabolü ile y = 4x doğrusu kaç noktada kesişir?",
      "c": [
        "1",
        "2",
        "0"
      ],
      "a": "x² − 4x + 4 = 0, Δ = 0 ⇒ teğettir."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² − 3x parabolü ile y = x − 5 doğrusu kaç noktada kesişir?",
      "c": [
        "0",
        "2",
        "1"
      ],
      "a": "x² − 4x + 5 = 0, Δ = 16 − 20 < 0 ⇒ kesişmez."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² + 2 parabolü ile y = 3x doğrusu kaç noktada kesişir?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "x² − 3x + 2 = 0, Δ = 9 − 8 = 1 > 0."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² + m parabolü y = 4x doğrusuna teğet olduğuna göre m kaçtır?",
      "c": [
        "4",
        "16",
        "2"
      ],
      "a": "x² − 4x + m = 0; Δ = 16 − 4m = 0 ⇒ m = 4."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² − 2x + m parabolü ile y = 2x doğrusu kesişmediğine göre m hangi aralıktadır?",
      "c": [
        "m > 4",
        "m < 4",
        "m > 2"
      ],
      "a": "x² − 4x + m = 0; Δ = 16 − 4m < 0 ⇒ m > 4."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² + 2x + 3 parabolü ile y = n doğrusu iki farklı noktada kesiştiğine göre n hangi aralıktadır?",
      "c": [
        "n > 2",
        "n < 2",
        "n > 3"
      ],
      "a": "x² + 2x + 3 − n = 0; Δ = 4 − 4(3 − n) > 0 ⇒ n > 2."
    },
    {
      "ders": "4.4.1",
      "s": "m > 0 olmak üzere y = mx doğrusu y = x² + 9 parabolüne teğet olduğuna göre m kaçtır?",
      "c": [
        "6",
        "3",
        "9"
      ],
      "a": "x² − mx + 9 = 0; Δ = m² − 36 = 0 ⇒ m = 6."
    },
    {
      "ders": "4.4.1",
      "s": "y = x + n doğrusu y = x² + 3x parabolüne teğet olduğuna göre n kaçtır?",
      "c": [
        "−1",
        "1",
        "−2"
      ],
      "a": "x² + 2x − n = 0; Δ = 4 + 4n = 0 ⇒ n = −1."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² ve y = −x² + 18 parabollerinin kesişim noktaları hangileridir?",
      "c": [
        "(−3, 9) ve (3, 9)",
        "(−3, 0) ve (3, 0)",
        "(−9, 9) ve (9, 9)"
      ],
      "a": "2x² = 18 ⇒ x = ±3; y = x² = 9."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² − 1 ve y = −x² + 7 parabollerinin kesişim noktaları arasındaki uzaklık kaç birimdir?",
      "c": [
        "4",
        "2",
        "8"
      ],
      "a": "2x² = 8 ⇒ x = −2, x = 2; aynı yükseklikte, uzaklık 4."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² + 2x + 1 parabolü ile y = x + 3 doğrusunun ortak noktalarının apsisleri hangileridir?",
      "c": [
        "−2 ve 1",
        "2 ve −1",
        "−3 ve 1"
      ],
      "a": "x² + x − 2 = 0 ⇒ (x + 2)(x − 1) = 0."
    },
    {
      "ders": "4.4.1",
      "s": "y = 4x − 4 doğrusu y = x² parabolüne teğettir. Teğet noktası hangisidir?",
      "c": [
        "(2, 4)",
        "(2, 0)",
        "(−2, 4)"
      ],
      "a": "x² − 4x + 4 = 0 ⇒ x = 2; y = 4 · 2 − 4 = 4."
    },
    {
      "ders": "4.4.1",
      "s": "y = −x² + 4 parabolü y = k doğrusuna teğet olduğuna göre k kaçtır?",
      "c": [
        "4",
        "0",
        "−4"
      ],
      "a": "−x² + 4 − k = 0; Δ = 4(4 − k) = 0 ⇒ k = 4."
    },
    {
      "ders": "4.4.1",
      "s": "Eğimi 2 olan bir doğru y = x² parabolüne teğettir. Bu doğrunun denklemi hangisidir?",
      "c": [
        "y = 2x − 1",
        "y = 2x + 1",
        "y = 2x"
      ],
      "a": "x² − 2x − n = 0; Δ = 4 + 4n = 0 ⇒ n = −1."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² + 1 ve y = −x² + 2x + m parabolleri kesişmediğine göre m hangi aralıktadır?",
      "c": [
        "m < 1/2",
        "m > 1/2",
        "m < 1"
      ],
      "a": "2x² − 2x + 1 − m = 0; Δ = 4 − 8(1 − m) < 0 ⇒ m < 1/2."
    },
    {
      "ders": "4.4.1",
      "s": "y = x² − 4x + 7 parabolü ile y = 2x − 2 doğrusunun ortak noktası hangisidir?",
      "c": [
        "(3, 4)",
        "(3, 0)",
        "(−3, −8)"
      ],
      "a": "x² − 6x + 9 = 0 ⇒ x = 3; y = 2 · 3 − 2 = 4."
    }
  ],
  "yks-parabol-5": [
    {
      "ders": "4.5.1",
      "s": "Toplamları 16 olan iki sayının çarpımı en çok kaçtır?",
      "c": [
        "64",
        "8",
        "256"
      ],
      "a": "x(16 − x); r = 8 ⇒ 8 · 8 = 64."
    },
    {
      "ders": "4.5.1",
      "s": "Toplamları 12 olan iki sayının çarpımı en çok olduğunda sayılardan biri kaçtır?",
      "c": [
        "6",
        "36",
        "3"
      ],
      "a": "x(12 − x); r = 6: sayılar 6 ve 6."
    },
    {
      "ders": "4.5.1",
      "s": "Farkları 12 olan iki sayının çarpımı en az kaçtır?",
      "c": [
        "−36",
        "36",
        "−6"
      ],
      "a": "x(x + 12); r = −6 ⇒ (−6) · 6 = −36."
    },
    {
      "ders": "4.5.1",
      "s": "Çevresi 32 cm olan bir dikdörtgenin alanı en çok kaç cm² olur?",
      "c": [
        "64",
        "256",
        "60"
      ],
      "a": "Kenarlar x ve 16 − x; r = 8 ⇒ 8 · 8 = 64."
    },
    {
      "ders": "4.5.1",
      "s": "Çevresi 20 m olan bir dikdörtgen bahçenin alanı en çok olduğunda bir kenarı kaç m olur?",
      "c": [
        "5",
        "10",
        "25"
      ],
      "a": "x(10 − x); r = 5: bahçe kenarı 5 m olan karedir."
    },
    {
      "ders": "4.5.1",
      "s": "120 m uzunluğundaki çitle, bir kenarı duvar olan dikdörtgen bir bahçe çevrilecektir. Bahçenin alanı en çok kaç m² olur?",
      "c": [
        "1800",
        "3600",
        "900"
      ],
      "a": "A(x) = x(120 − 2x); r = 30 ⇒ 30 · 60 = 1800."
    },
    {
      "ders": "4.5.1",
      "s": "48 m uzunluğundaki çitle, bir kenarı duvar olan dikdörtgen bir bahçe çevrilecektir. Alanın en çok olması için duvara dik kenarlar kaç m olmalıdır?",
      "c": [
        "12",
        "24",
        "16"
      ],
      "a": "A(x) = x(48 − 2x) = −2x² + 48x; r = 48/4 = 12."
    },
    {
      "ders": "4.5.1",
      "s": "Yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + 10t + 15 metredir. Topun çıkabileceği en büyük yükseklik kaç metredir?",
      "c": [
        "20",
        "15",
        "25"
      ],
      "a": "r = 1; h(1) = −5 + 10 + 15 = 20."
    },
    {
      "ders": "4.5.1",
      "s": "Yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + 60t metredir. Top kaçıncı saniyede en yüksektedir?",
      "c": [
        "6",
        "12",
        "180"
      ],
      "a": "r = −60/(2 · (−5)) = 6."
    },
    {
      "ders": "4.5.1",
      "s": "Yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + 40t + 10 metredir. Topun çıkabileceği en büyük yükseklik kaç metredir?",
      "c": [
        "90",
        "4",
        "80"
      ],
      "a": "r = 4; h(4) = −80 + 160 + 10 = 90."
    },
    {
      "ders": "4.5.1",
      "s": "f(x) = x² − 12x + 40 fonksiyonunun en küçük değeri kaçtır?",
      "c": [
        "4",
        "40",
        "6"
      ],
      "a": "r = 6; f(6) = 36 − 72 + 40 = 4."
    },
    {
      "ders": "4.5.1",
      "s": "f(x) = −2x² + 8x + 3 fonksiyonunun en büyük değeri kaçtır?",
      "c": [
        "11",
        "3",
        "2"
      ],
      "a": "r = 2; f(2) = −8 + 16 + 3 = 11."
    },
    {
      "ders": "4.5.1",
      "s": "Bir ürün 30 TL'den satılınca günde 80 tane satılıyor. Fiyattaki her 1 TL'lik artış günlük satışı 2 tane azaltıyor. Gelirin en çok olması için fiyat kaç TL olmalıdır?",
      "c": [
        "35",
        "5",
        "40"
      ],
      "a": "G(x) = (30 + x)(80 − 2x) = −2x² + 20x + 2400; r = 5 ⇒ fiyat 35 TL."
    },
    {
      "ders": "4.5.1",
      "s": "Toplamları 10 olan iki sayıdan birinin karesi ile diğerinin 6 katının toplamı en az kaçtır?",
      "c": [
        "51",
        "60",
        "3"
      ],
      "a": "x² + 6(10 − x) = x² − 6x + 60; r = 3 ⇒ 9 − 18 + 60 = 51."
    },
    {
      "ders": "4.5.1",
      "s": "Dik kenarlarının uzunlukları toplamı 20 cm olan bir dik üçgenin alanı en çok kaç cm² olur?",
      "c": [
        "50",
        "100",
        "200"
      ],
      "a": "A(x) = x(20 − x)/2; r = 10 ⇒ 10 · 10/2 = 50."
    },
    {
      "ders": "4.5.1",
      "s": "f(x) = x² + 4x + k fonksiyonunun en küçük değeri 1 olduğuna göre k kaçtır?",
      "c": [
        "5",
        "1",
        "−3"
      ],
      "a": "r = −2; f(−2) = 4 − 8 + k = k − 4 = 1 ⇒ k = 5."
    },
    {
      "ders": "4.5.1",
      "s": "Bir sayı ile bu sayının 8 eksiğinin çarpımı en az kaçtır?",
      "c": [
        "−16",
        "16",
        "4"
      ],
      "a": "x(x − 8) = x² − 8x; r = 4 ⇒ 4 · (−4) = −16."
    },
    {
      "ders": "4.5.1",
      "s": "Bir konser biletinin fiyatı 40 TL iken 100 kişi bilet alıyor. Fiyattaki her 2 TL'lik indirim bilet alan kişi sayısını 10 artırıyor. Gelir en çok kaç TL olur?",
      "c": [
        "4500",
        "4000",
        "5"
      ],
      "a": "G(x) = (40 − 2x)(100 + 10x) = −20x² + 200x + 4000; r = 5 ⇒ 30 · 150 = 4500."
    }
  ]
};
  var dy = {
  "yks-parabol-1": [
    [
      "4.1.1",
      "y = −5x² parabolünün kolları aşağı doğrudur.",
      true
    ],
    [
      "4.1.1",
      "y = −3x² parabolü y = x² parabolünden daha geniştir.",
      false,
      "|−3| = 3 > 1 olduğundan daha dardır."
    ],
    [
      "4.1.1",
      "y = ax² biçimindeki parabollerin hepsinin tepe noktası orijindir.",
      true
    ],
    [
      "4.1.1",
      "y = 0,5x² parabolü y = x² parabolünden daha dardır.",
      false,
      "|a| = 0,5 < 1 olduğundan daha geniştir."
    ],
    [
      "4.1.1",
      "y = 4x² ve y = −4x² parabollerinin açıklıkları aynıdır.",
      true
    ],
    [
      "4.1.1",
      "a < 0 ise y = ax² parabolünün tepe noktası en alttaki noktasıdır.",
      false,
      "a < 0 ise kollar aşağı açılır; tepe en üstteki noktadır."
    ],
    [
      "4.1.1",
      "y = 2x² parabolü (−2, 8) noktasından geçer.",
      true
    ],
    [
      "4.1.2",
      "y = (x − 4)² parabolü, y = x² parabolünün 4 birim sola ötelenmesiyle elde edilir.",
      false,
      "4 birim sağa ötelenmesiyle elde edilir: tepe (4, 0)."
    ],
    [
      "4.1.2",
      "y = x² − 2 parabolünün tepe noktası (0, −2)'dir.",
      true
    ],
    [
      "4.1.2",
      "y = −(x + 1)² + 6 parabolünün tepe noktası (−1, 6)'dır.",
      true
    ],
    [
      "4.1.2",
      "Öteleme parabolün açıklığını değiştirir.",
      false,
      "a değişmediği için açıklık ve kolların yönü aynı kalır."
    ],
    [
      "4.1.2",
      "y = 2(x − 1)² + 3 parabolünün simetri ekseni x = 1 doğrusudur.",
      true
    ],
    [
      "4.1.2",
      "y = 3(x + 2)² − 1 parabolünün tepe noktası (2, −1)'dir.",
      false,
      "x + 2 = 0 ⇒ x = −2; tepe (−2, −1)'dir."
    ],
    [
      "4.1.2",
      "y = −x² + 3 parabolü, y = −x² parabolünün 3 birim yukarı ötelenmesidir.",
      true
    ],
    [
      "4.1.3",
      "y = x² − 2x + 5 parabolünün tepe noktası (1, 4)'tür.",
      true
    ],
    [
      "4.1.3",
      "y = ax² + bx + c parabolünün tepe noktasının apsisi r = b/2a'dır.",
      false,
      "Doğrusu r = −b/2a'dır."
    ],
    [
      "4.1.3",
      "a > 0 ise tepe noktasının ordinatı fonksiyonun en küçük değeridir.",
      true
    ],
    [
      "4.1.3",
      "f(1) = f(7) ise parabolün simetri ekseni x = 3 doğrusudur.",
      false,
      "Tam orta alınır: x = (1 + 7)/2 = 4."
    ],
    [
      "4.1.3",
      "f(x) = −x² + 6x fonksiyonunun en büyük değeri 9'dur.",
      true
    ],
    [
      "4.1.3",
      "x² + 6x ifadesini tam kareye tamamlamak için 9 eklenip çıkarılır.",
      true
    ],
    [
      "4.1.3",
      "f(x) = x² + 1 fonksiyonunun görüntü kümesi (−∞, 1]'dir.",
      false,
      "a > 0: en küçük değer 1, görüntü kümesi [1, ∞)."
    ]
  ],
  "yks-parabol-2": [
    [
      "4.2.1",
      "y = 2x² + 5x − 3 parabolü y eksenini (0, −3) noktasında keser.",
      true
    ],
    [
      "4.2.1",
      "Δ < 0 ise parabol x eksenini iki noktada keser.",
      false,
      "Δ < 0 ise reel kök yoktur; parabol x eksenini kesmez."
    ],
    [
      "4.2.1",
      "Δ = 0 ise parabol x eksenine tepe noktasında teğettir.",
      true
    ],
    [
      "4.2.1",
      "y = x² − 4x + 4 parabolü x eksenini iki farklı noktada keser.",
      false,
      "Δ = 16 − 16 = 0; x eksenine (2, 0)'da teğettir."
    ],
    [
      "4.2.1",
      "y = x² − 1 parabolü x eksenini (−1, 0) ve (1, 0) noktalarında keser.",
      true
    ],
    [
      "4.2.1",
      "Parabol x eksenini 2 ve 8'de kesiyorsa simetri ekseni x = 5 doğrusudur.",
      true
    ],
    [
      "4.2.1",
      "y = x² + 2x + 5 parabolü y eksenini (0, 2) noktasında keser.",
      false,
      "x = 0 ⇒ y = 5: (0, 5)."
    ],
    [
      "4.2.2",
      "Kolları yukarı doğru olan parabolde a > 0'dır.",
      true
    ],
    [
      "4.2.2",
      "Parabol y eksenini x ekseninin altında kesiyorsa c > 0'dır.",
      false,
      "(0, c) x ekseninin altındaysa c < 0'dır."
    ],
    [
      "4.2.2",
      "a > 0 ve tepe noktası y ekseninin sağında ise b < 0'dır.",
      true
    ],
    [
      "4.2.2",
      "Tepe noktası y ekseni üzerinde olan parabolde b = 0'dır.",
      true
    ],
    [
      "4.2.2",
      "Kolları yukarı doğru ve tepe noktası x ekseninin altında olan parabol x eksenini kesmez.",
      false,
      "Tepeden yukarı açıldığı için x eksenini iki noktada keser."
    ],
    [
      "4.2.2",
      "Grafik çizilirken y eksenini kestiği noktanın simetri eksenine göre simetriği de grafiğin üzerindedir.",
      true
    ],
    [
      "4.2.2",
      "Tepe noktası T(1, −2) olan ve kolları yukarı doğru olan f parabolü için f(x) = −5 denkleminin iki reel kökü vardır.",
      false,
      "En küçük değer −2; y = −5 doğrusu parabolü kesmez, reel kök yoktur."
    ]
  ],
  "yks-parabol-3": [
    [
      "4.3.1",
      "Tepe noktası T(r, k) verilen parabol için y = a(x − r)² + k kalıbı kullanılır.",
      true
    ],
    [
      "4.3.1",
      "x eksenini 2 ve 5'te kesen parabol y = a(x + 2)(x + 5) biçimindedir.",
      false,
      "Kökler 2 ve 5 olduğundan y = a(x − 2)(x − 5) yazılır."
    ],
    [
      "4.3.1",
      "x eksenine (r, 0) noktasında teğet olan parabol y = a(x − r)² biçimindedir.",
      true
    ],
    [
      "4.3.1",
      "y = ax² + bx + c parabolü (0, 6) noktasından geçiyorsa c = 6'dır.",
      true
    ],
    [
      "4.3.1",
      "Tepe noktası T(1, 2) olan ve (2, 5) noktasından geçen parabolde a = 3'tür.",
      true
    ],
    [
      "4.3.1",
      "x eksenine teğet olduğu nokta verilen parabolde tepe noktasının ordinatı ayrıca bulunmalıdır.",
      false,
      "Teğet noktası tepedir; tepe x ekseni üzerinde olduğundan k = 0'dır."
    ],
    [
      "4.3.1",
      "Tepe noktası T(0, −4) olan ve (2, 0) noktasından geçen parabol y = x² − 4'tür.",
      true
    ],
    [
      "4.3.1",
      "y = 2(x − 1)(x − 3) parabolü y eksenini (0, 3) noktasında keser.",
      false,
      "x = 0 ⇒ y = 2 · (−1) · (−3) = 6: (0, 6)."
    ]
  ],
  "yks-parabol-4": [
    [
      "4.4.1",
      "Parabol ile doğrunun ortak noktalarını bulmak için y'ler eşitlenir.",
      true
    ],
    [
      "4.4.1",
      "Eşitlenmiş denklemde Δ = 0 ise parabol ile doğru iki noktada kesişir.",
      false,
      "Δ = 0 ise teğettir; tek ortak nokta vardır."
    ],
    [
      "4.4.1",
      "Eşitlenmiş denklemde Δ < 0 ise parabol ile doğru kesişmez.",
      true
    ],
    [
      "4.4.1",
      "y = x² parabolü ile y = x doğrusu iki noktada kesişir.",
      true
    ],
    [
      "4.4.1",
      "Eşitlenmiş denklemin kökleri ortak noktaların y değerlerini verir.",
      false,
      "Kökler x'leri verir; y doğrunun denkleminden bulunur."
    ],
    [
      "4.4.1",
      "y = x² + 5 parabolü ile y = 1 doğrusu kesişmez.",
      true
    ],
    [
      "4.4.1",
      "İki parabolün kesişim noktaları da y'ler eşitlenerek bulunur.",
      true
    ],
    [
      "4.4.1",
      "y = x² − 2x + 2 parabolü ile y = 1 doğrusu iki noktada kesişir.",
      false,
      "x² − 2x + 1 = 0, Δ = 0: teğettir, ortak nokta (1, 1)."
    ]
  ],
  "yks-parabol-5": [
    [
      "4.5.1",
      "a < 0 ise f(x) = ax² + bx + c fonksiyonunun en büyük değeri f(r)'dir.",
      true
    ],
    [
      "4.5.1",
      "Toplamları 8 olan iki sayının çarpımı en çok 16'dır.",
      true
    ],
    [
      "4.5.1",
      "Farkları 2 olan iki sayının çarpımı en az 0'dır.",
      false,
      "x(x + 2); r = −1 ⇒ en az −1 (sayılar −1 ve 1)."
    ],
    [
      "4.5.1",
      "Çevresi sabit olan dikdörtgenlerden alanı en büyük olanı karedir.",
      true
    ],
    [
      "4.5.1",
      "h(t) = −5t² + 20t ise top en yüksek noktaya 4. saniyede çıkar.",
      false,
      "r = −20/(2 · (−5)) = 2: 2. saniyede çıkar; 4. saniyede yere düşer."
    ],
    [
      "4.5.1",
      "Tepe noktasının apsisi her problemde istenen cevaptır.",
      false,
      "r bazen yalnız değişkenin değeridir; soruda ne istendiğine bakılır."
    ],
    [
      "4.5.1",
      "Bir kenarı duvar olan dikdörtgen bahçede çit üç kenara harcanır.",
      true
    ],
    [
      "4.5.1",
      "f(x) = x² − 2x + 4 fonksiyonunun en küçük değeri 3'tür.",
      true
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
