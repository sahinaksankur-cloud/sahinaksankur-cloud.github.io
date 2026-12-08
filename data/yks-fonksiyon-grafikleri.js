// Kuzey Kampüs – Fonksiyonlar kitabı 1.5 Fonksiyon Grafikleri Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-fonk-5",
    "ad": "Fonksiyon Grafikleri",
    "ust": "📘 Kitaptan · 1.5",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/fonksiyonlar/1.5",
    "sonra": "yks-fonk-4"
  }
];
  var sorular = {
  "yks-fonk-5": [
    {
      "ders": "1.5.1",
      "s": "f(x) = 3x − 9 fonksiyonunun grafiği y eksenini hangi noktada keser?",
      "c": [
        "(0, −9)",
        "(3, 0)",
        "(0, 9)"
      ],
      "a": "y ekseni için x = 0 yazılır: f(0) = −9."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = 2x − 8 fonksiyonunun grafiği için x ekseni üzerindeki kesişim noktası hangisidir?",
      "c": [
        "(4, 0)",
        "(0, −8)",
        "(−4, 0)"
      ],
      "a": "x ekseni için f(x) = 0: 2x − 8 = 0 ⇒ x = 4."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = 4x − 12 fonksiyonunun grafiğinin x eksenini kestiği nokta hangisidir?",
      "c": [
        "(3, 0)",
        "(0, −12)",
        "(−3, 0)"
      ],
      "a": "4x − 12 = 0 ⇒ x = 3; nokta (3, 0)."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = x² − 9 fonksiyonunun grafiği y eksenini hangi noktada keser?",
      "c": [
        "(0, −9)",
        "(0, 9)",
        "(3, 0)"
      ],
      "a": "f(0) = 0² − 9 = −9; nokta (0, −9)."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = x² − 6x + 8 fonksiyonunun grafiği x eksenini hangi noktalarda keser?",
      "c": [
        "(2, 0) ve (4, 0)",
        "(−2, 0) ve (−4, 0)",
        "(0, 8)"
      ],
      "a": "(x − 2)(x − 4) = 0 ⇒ x = 2 veya x = 4."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = (x − 1)(x + 5) fonksiyonunun grafiği x eksenini hangi noktalarda keser?",
      "c": [
        "(1, 0) ve (−5, 0)",
        "(−1, 0) ve (5, 0)",
        "(0, −5)"
      ],
      "a": "Her çarpan 0 yapılır: x = 1 veya x = −5."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = x² + 3 fonksiyonunun grafiği x eksenini kaç noktada keser?",
      "c": [
        "Hiç kesmez",
        "1 noktada",
        "2 noktada"
      ],
      "a": "x² + 3 = 0 ⇒ x² = −3; gerçek kök yok."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = x² − 4 fonksiyonunun grafiği x eksenini kaç noktada keser?",
      "c": [
        "2 noktada",
        "1 noktada",
        "Hiç kesmez"
      ],
      "a": "x² − 4 = 0 ⇒ x = −2 veya x = 2."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = 5 − x fonksiyonu için tablo yapılıyor. x = −1 sütununa yazılacak f(x) değeri kaçtır?",
      "c": [
        "6",
        "4",
        "−6"
      ],
      "a": "f(−1) = 5 − (−1) = 6"
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = x² − 2x fonksiyonu için tabloda x = −1 sütununa hangi değer yazılır?",
      "c": [
        "3",
        "−1",
        "1"
      ],
      "a": "f(−1) = (−1)² − 2 · (−1) = 1 + 2 = 3"
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = −x + 4 fonksiyonunun grafiği aşağıdaki noktalardan hangisinden geçer?",
      "c": [
        "(1, 3)",
        "(1, 5)",
        "(−1, 3)"
      ],
      "a": "f(1) = −1 + 4 = 3; nokta (1, 3)."
    },
    {
      "ders": "1.5.1",
      "s": "Bir grafiğin y eksenini kestiği noktayı bulmak için ne yapılır?",
      "c": [
        "x = 0 yazılıp f(0) hesaplanır",
        "f(x) = 0 denklemi çözülür",
        "x = 1 yazılıp f(1) hesaplanır"
      ],
      "a": "y ekseni üzerindeki her noktanın apsisi 0'dır."
    },
    {
      "ders": "1.5.1",
      "s": "Bir grafiğin x eksenini kestiği noktaları bulmak için ne yapılır?",
      "c": [
        "f(x) = 0 denklemi çözülür",
        "x = 0 yazılıp f(0) hesaplanır",
        "f(x) = 1 denklemi çözülür"
      ],
      "a": "x ekseni üzerindeki her noktanın ordinatı 0'dır."
    },
    {
      "ders": "1.5.1",
      "s": "Bir fonksiyonun grafiği y eksenini en fazla kaç noktada keser?",
      "c": [
        "1",
        "2",
        "Sınırsız sayıda"
      ],
      "a": "Bir x değerine (x = 0) tek bir f(0) karşılık gelir."
    },
    {
      "ders": "1.5.1",
      "s": "f(x) = 2x + a fonksiyonunun grafiği y eksenini (0, 4) noktasında kesiyor. a kaçtır?",
      "c": [
        "4",
        "−4",
        "2"
      ],
      "a": "f(0) = a = 4"
    },
    {
      "ders": "1.5.2",
      "s": "Aşağıdaki noktalardan hangisi y = x² grafiği üzerindedir?",
      "c": [
        "(−3, 9)",
        "(−3, −9)",
        "(3, 6)"
      ],
      "a": "(−3)² = 9; negatif sayının karesi pozitiftir."
    },
    {
      "ders": "1.5.2",
      "s": "y = x³ grafiği (−1, a) noktasından geçiyor. a kaçtır?",
      "c": [
        "−1",
        "1",
        "−3"
      ],
      "a": "a = (−1)³ = −1"
    },
    {
      "ders": "1.5.2",
      "s": "y = x³ grafiği (−2, a) ve (3, b) noktalarından geçiyor. a + b kaçtır?",
      "c": [
        "19",
        "35",
        "−35"
      ],
      "a": "a = −8, b = 27; a + b = 19."
    },
    {
      "ders": "1.5.2",
      "s": "(4, 16) noktası y = x² grafiği üzerindedir. Simetriyi kullanarak grafikte apsisi −4 olan noktayı bulunuz.",
      "c": [
        "(−4, 16)",
        "(−4, −16)",
        "(4, −16)"
      ],
      "a": "y eksenine göre simetri: x'in işareti değişir, y aynı kalır."
    },
    {
      "ders": "1.5.2",
      "s": "(4, 64) noktası y = x³ grafiği üzerindedir. Simetriyi kullanarak grafikte apsisi −4 olan noktayı bulunuz.",
      "c": [
        "(−4, −64)",
        "(−4, 64)",
        "(4, −64)"
      ],
      "a": "Orijine göre simetri: x'in de y'nin de işareti değişir."
    },
    {
      "ders": "1.5.2",
      "s": "y = x² grafiğinin tepe noktası hangisidir?",
      "c": [
        "(0, 0)",
        "(1, 1)",
        "(0, 1)"
      ],
      "a": "Parabolün en alt noktası (0, 0)'dır."
    },
    {
      "ders": "1.5.2",
      "s": "y = x² grafiği neye göre simetriktir?",
      "c": [
        "y eksenine göre",
        "x eksenine göre",
        "Orijine göre"
      ],
      "a": "f(−x) = f(x); çift fonksiyondur."
    },
    {
      "ders": "1.5.2",
      "s": "y = x³ grafiği neye göre simetriktir?",
      "c": [
        "Orijine göre",
        "y eksenine göre",
        "x eksenine göre"
      ],
      "a": "f(−x) = −f(x); tek fonksiyondur."
    },
    {
      "ders": "1.5.2",
      "s": "y = x² fonksiyonunun görüntü kümesi hangisidir?",
      "c": [
        "[0, ∞)",
        "ℝ",
        "(−∞, 0]"
      ],
      "a": "x² hiçbir zaman negatif olmaz."
    },
    {
      "ders": "1.5.2",
      "s": "x = 0,5 için x, x² ve x³ arasındaki doğru sıralama hangisidir?",
      "c": [
        "x³ < x² < x",
        "x < x² < x³",
        "x² < x < x³"
      ],
      "a": "0,125 < 0,25 < 0,5; 0 ile 1 arasında kuvvet arttıkça sayı küçülür."
    },
    {
      "ders": "1.5.2",
      "s": "x = 3 için x, x² ve x³ arasındaki doğru sıralama hangisidir?",
      "c": [
        "x < x² < x³",
        "x³ < x² < x",
        "x² < x < x³"
      ],
      "a": "3 < 9 < 27; 1'den büyük sayının kuvveti arttıkça sayı büyür."
    },
    {
      "ders": "1.5.2",
      "s": "y = x, y = x² ve y = x³ grafiklerinin üçü de aşağıdaki noktalardan hangisinden geçer?",
      "c": [
        "(1, 1)",
        "(−1, 1)",
        "(1, 2)"
      ],
      "a": "1¹ = 1² = 1³ = 1; (−1)³ = −1 olduğundan (−1, 1) x³'te yoktur."
    },
    {
      "ders": "1.5.2",
      "s": "y = x² grafiği üzerinde ordinatı 9 olan noktalar hangileridir?",
      "c": [
        "(−3, 9) ve (3, 9)",
        "Yalnız (3, 9)",
        "(9, 81)"
      ],
      "a": "x² = 9 ⇒ x = −3 veya x = 3."
    },
    {
      "ders": "1.5.2",
      "s": "y = x³ grafiği üzerinde ordinatı 8 olan nokta hangisidir?",
      "c": [
        "(2, 8)",
        "(−2, 8)",
        "(2, 8) ve (−2, 8)"
      ],
      "a": "x³ = 8 ⇒ x = 2; (−2)³ = −8 olur."
    },
    {
      "ders": "1.5.2",
      "s": "y = x² grafiği (a, 25) noktasından geçiyor ve a < 0'dır. a kaçtır?",
      "c": [
        "−5",
        "5",
        "−25"
      ],
      "a": "a² = 25 ve a < 0 ⇒ a = −5."
    },
    {
      "ders": "1.5.2",
      "s": "y = x doğrusu hangi bölgelerden geçer?",
      "c": [
        "I. ve III. bölgeler",
        "I. ve II. bölgeler",
        "II. ve IV. bölgeler"
      ],
      "a": "Apsis ve ordinat eşit: ikisi de pozitif ya da ikisi de negatif."
    },
    {
      "ders": "1.5.3",
      "s": "y = x² + 6 grafiği, y = x² grafiğinin nasıl ötelenmesiyle elde edilir?",
      "c": [
        "6 birim yukarı",
        "6 birim aşağı",
        "6 birim sağa"
      ],
      "a": "f(x) + k: k birim yukarı."
    },
    {
      "ders": "1.5.3",
      "s": "y = (x − 5)² grafiği, y = x² grafiğinin nasıl ötelenmesiyle elde edilir?",
      "c": [
        "5 birim sağa",
        "5 birim sola",
        "5 birim yukarı"
      ],
      "a": "f(x − a): a birim sağa; yön işaretin tersi."
    },
    {
      "ders": "1.5.3",
      "s": "y = (x + 4)² grafiği, y = x² grafiğinin nasıl ötelenmesiyle elde edilir?",
      "c": [
        "4 birim sola",
        "4 birim sağa",
        "4 birim aşağı"
      ],
      "a": "f(x + a): a birim sola."
    },
    {
      "ders": "1.5.3",
      "s": "y = (x − 3)² + 2 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(3, 2)",
        "(−3, 2)",
        "(2, 3)"
      ],
      "a": "y = (x − a)² + k ⇒ tepe (a, k)."
    },
    {
      "ders": "1.5.3",
      "s": "y = (x + 1)² − 5 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(−1, −5)",
        "(1, −5)",
        "(−1, 5)"
      ],
      "a": "x + 1: 1 birim sola; − 5: 5 birim aşağı."
    },
    {
      "ders": "1.5.3",
      "s": "y = x² − 7 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(0, −7)",
        "(−7, 0)",
        "(7, 0)"
      ],
      "a": "Yalnız düşey öteleme: (0, 0) → (0, −7)."
    },
    {
      "ders": "1.5.3",
      "s": "y = x² grafiği 2 birim sağa ve 3 birim yukarı ötelenirse yeni grafiğin denklemi ne olur?",
      "c": [
        "y = (x − 2)² + 3",
        "y = (x + 2)² + 3",
        "y = (x − 3)² + 2"
      ],
      "a": "Sağa 2: x − 2. Yukarı 3: + 3."
    },
    {
      "ders": "1.5.3",
      "s": "y = x³ grafiği 4 birim sola ve 1 birim aşağı ötelenirse yeni grafiğin denklemi ne olur?",
      "c": [
        "y = (x + 4)³ − 1",
        "y = (x − 4)³ − 1",
        "y = (x + 1)³ − 4"
      ],
      "a": "Sola 4: x + 4. Aşağı 1: − 1."
    },
    {
      "ders": "1.5.3",
      "s": "f fonksiyonunun grafiği (1, 4) noktasından geçiyor. y = f(x − 3) + 1 grafiği hangi noktadan geçer?",
      "c": [
        "(4, 5)",
        "(−2, 5)",
        "(4, 3)"
      ],
      "a": "Sağa 3, yukarı 1: (1, 4) → (4, 5)."
    },
    {
      "ders": "1.5.3",
      "s": "f fonksiyonunun grafiği (2, −1) noktasından geçiyor. y = f(x + 2) − 3 grafiği hangi noktadan geçer?",
      "c": [
        "(0, −4)",
        "(4, −4)",
        "(0, 2)"
      ],
      "a": "Sola 2, aşağı 3: (2, −1) → (0, −4)."
    },
    {
      "ders": "1.5.3",
      "s": "y = x² grafiği ötelenerek elde edilen bir parabolün tepe noktası (2, −3)'tür. Parabolün denklemi hangisidir?",
      "c": [
        "y = (x − 2)² − 3",
        "y = (x + 2)² − 3",
        "y = (x − 2)² + 3"
      ],
      "a": "Tepe (a, k) ⇒ y = (x − a)² + k."
    },
    {
      "ders": "1.5.3",
      "s": "y = (x − 1)³ + 4 grafiğinde, y = x³ grafiğinin (0, 0) noktası hangi noktaya gelir?",
      "c": [
        "(1, 4)",
        "(−1, 4)",
        "(4, 1)"
      ],
      "a": "(0, 0) → (a, k) = (1, 4)."
    },
    {
      "ders": "1.5.3",
      "s": "y = x³ grafiğindeki (1, 1) noktası, y = (x + 2)³ − 1 grafiğinde hangi noktaya gelir?",
      "c": [
        "(−1, 0)",
        "(3, 0)",
        "(−1, 2)"
      ],
      "a": "Sola 2, aşağı 1: (1 − 2, 1 − 1) = (−1, 0)."
    },
    {
      "ders": "1.5.3",
      "s": "y = x² grafiği ötelenerek elde edilen ve tepe noktası (−2, 1) olan parabol y eksenini hangi noktada keser?",
      "c": [
        "(0, 5)",
        "(0, 1)",
        "(0, 3)"
      ],
      "a": "y = (x + 2)² + 1; x = 0 ⇒ 4 + 1 = 5."
    },
    {
      "ders": "1.5.3",
      "s": "y = f(x) + k grafiğinde (k > 0), f'nin grafiğindeki (a, b) noktası hangi noktaya gelir?",
      "c": [
        "(a, b + k)",
        "(a + k, b)",
        "(a, b − k)"
      ],
      "a": "Düşey ötelemede yalnız y değeri k artar."
    },
    {
      "ders": "1.5.4",
      "s": "f fonksiyonunun grafiği (3, 5) noktasından geçiyor. y = −f(x) grafiği hangi noktadan geçer?",
      "c": [
        "(3, −5)",
        "(−3, 5)",
        "(−3, −5)"
      ],
      "a": "Eksi dışarıda: (a, b) → (a, −b)."
    },
    {
      "ders": "1.5.4",
      "s": "f fonksiyonunun grafiği (3, 5) noktasından geçiyor. y = f(−x) grafiği hangi noktadan geçer?",
      "c": [
        "(−3, 5)",
        "(3, −5)",
        "(−3, −5)"
      ],
      "a": "Eksi içeride: (a, b) → (−a, b)."
    },
    {
      "ders": "1.5.4",
      "s": "y = −x² grafiği, y = x² grafiğinin neye göre yansımasıdır?",
      "c": [
        "x eksenine göre",
        "y eksenine göre",
        "y = x doğrusuna göre"
      ],
      "a": "y = −f(x): her y değerinin işareti değişir."
    },
    {
      "ders": "1.5.4",
      "s": "f(x) = (x − 4)² olduğuna göre y = f(−x) grafiğinin denklemi hangisidir?",
      "c": [
        "y = (x + 4)²",
        "y = (x − 4)²",
        "y = −(x − 4)²"
      ],
      "a": "(−x − 4)² = (x + 4)²; kare alınınca eksi gider."
    },
    {
      "ders": "1.5.4",
      "s": "f(x) = x² − 9 olduğuna göre y = −f(x) grafiğinin denklemi hangisidir?",
      "c": [
        "y = −x² + 9",
        "y = −x² − 9",
        "y = x² + 9"
      ],
      "a": "−(x² − 9) = −x² + 9; eksi dağıtılır."
    },
    {
      "ders": "1.5.4",
      "s": "y = −(x − 3)² + 2 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(3, 2)",
        "(−3, 2)",
        "(3, −2)"
      ],
      "a": "Sağa 3, yansıma (tepe yerinde), yukarı 2."
    },
    {
      "ders": "1.5.4",
      "s": "y = −(x + 2)² − 1 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(−2, −1)",
        "(2, −1)",
        "(−2, 1)"
      ],
      "a": "Sola 2, yansıma, aşağı 1: (−2, −1)."
    },
    {
      "ders": "1.5.4",
      "s": "Kolları aşağı bakan ve tepe noktası (1, 5) olan parabol y = x² grafiğinden elde edilmiştir. Denklemi hangisidir?",
      "c": [
        "y = −(x − 1)² + 5",
        "y = −(x + 1)² + 5",
        "y = (x − 1)² + 5"
      ],
      "a": "Kollar aşağı ve tepe (a, k) ⇒ y = −(x − a)² + k."
    },
    {
      "ders": "1.5.4",
      "s": "f fonksiyonunun grafiği (2, 3) noktasından geçiyor. y = −f(x − 1) + 2 grafiği hangi noktadan geçer?",
      "c": [
        "(3, −1)",
        "(3, 5)",
        "(1, −1)"
      ],
      "a": "Sağa 1: (3, 3); yansıma: (3, −3); yukarı 2: (3, −1)."
    },
    {
      "ders": "1.5.4",
      "s": "Aşağıdakilerden hangisinin grafiği y eksenine göre yansıtılınca hiç değişmez?",
      "c": [
        "y = x²",
        "y = x³",
        "y = (x − 1)²"
      ],
      "a": "y = x² çift fonksiyondur: f(−x) = f(x)."
    },
    {
      "ders": "1.5.4",
      "s": "y = x³ grafiği 1 birim sağa ötelenip x eksenine göre yansıtılıyor, sonra 2 birim aşağı öteleniyor. Yeni denklem hangisidir?",
      "c": [
        "y = −(x − 1)³ − 2",
        "y = −(x + 1)³ − 2",
        "y = −(x − 1)³ + 2"
      ],
      "a": "Sağa 1: x − 1; yansıma: başa eksi; aşağı 2: − 2."
    },
    {
      "ders": "1.5.4",
      "s": "f(x) = (x − 2)² + 3 olduğuna göre y = f(−x) grafiğinin tepe noktası hangisidir?",
      "c": [
        "(−2, 3)",
        "(2, −3)",
        "(2, 3)"
      ],
      "a": "y eksenine göre yansıma: (2, 3) → (−2, 3)."
    },
    {
      "ders": "1.5.4",
      "s": "f'nin grafiği x eksenini (4, 0) noktasında kesiyor. y = −f(x) grafiğinde bu nokta nereye gelir?",
      "c": [
        "(4, 0)",
        "(−4, 0)",
        "(0, 4)"
      ],
      "a": "x ekseni üzerindeki noktalar x eksenine göre yansımada yerinde kalır."
    },
    {
      "ders": "1.5.4",
      "s": "y = −f(x − a) + k grafiği adım adım elde edilirken ilk yapılan hangisidir?",
      "c": [
        "Parantezin içine göre yatay öteleme",
        "Sondaki sayıya göre düşey öteleme",
        "Baştaki eksiye göre yansıma"
      ],
      "a": "Önce parantezin içi, sonra eksi, en son sondaki sayı."
    },
    {
      "ders": "1.5.4",
      "s": "y = x³ grafiğindeki (2, 8) noktası, x eksenine göre yansımayla y = −x³ grafiğinde hangi noktaya gelir?",
      "c": [
        "(2, −8)",
        "(−2, −8)",
        "(8, 2)"
      ],
      "a": "x eksenine göre: (a, b) → (a, −b)."
    },
    {
      "ders": "1.5.5",
      "s": "y = |x − 4| + 2 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(4, 2)",
        "(−4, 2)",
        "(2, 4)"
      ],
      "a": "y = |x − a| + b ⇒ tepe (a, b)."
    },
    {
      "ders": "1.5.5",
      "s": "y = |x + 5| − 3 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(−5, −3)",
        "(5, −3)",
        "(−5, 3)"
      ],
      "a": "|x + 5|: 5 birim sola; − 3: 3 birim aşağı."
    },
    {
      "ders": "1.5.5",
      "s": "y = −|x − 2| + 6 grafiğinin tepe noktası hangisidir?",
      "c": [
        "(2, 6)",
        "(−2, 6)",
        "(2, −6)"
      ],
      "a": "Başta eksi olsa da tepe (a, b) = (2, 6); kollar aşağı bakar."
    },
    {
      "ders": "1.5.5",
      "s": "y = −|x − 2| + 3 grafiği x eksenini hangi noktalarda keser?",
      "c": [
        "(−1, 0) ve (5, 0)",
        "(−5, 0) ve (1, 0)",
        "(2, 0) ve (3, 0)"
      ],
      "a": "|x − 2| = 3 ⇒ x = 5 ya da x = −1."
    },
    {
      "ders": "1.5.5",
      "s": "y = |x + 2| − 1 grafiği y eksenini hangi noktada keser?",
      "c": [
        "(0, 1)",
        "(0, −1)",
        "(0, 3)"
      ],
      "a": "x = 0: |0 + 2| − 1 = 1."
    },
    {
      "ders": "1.5.5",
      "s": "y = |x² − 16| grafiği y eksenini hangi noktada keser?",
      "c": [
        "(0, 16)",
        "(0, −16)",
        "(4, 0)"
      ],
      "a": "x = 0: |0 − 16| = 16; tepe (0, −16) yukarı katlanır."
    },
    {
      "ders": "1.5.5",
      "s": "y = |3x − 9| grafiğinin tepe noktası hangisidir?",
      "c": [
        "(3, 0)",
        "(0, 9)",
        "(−3, 0)"
      ],
      "a": "Doğru katlanınca V olur; tepe 3x − 9 = 0 ⇒ x = 3."
    },
    {
      "ders": "1.5.5",
      "s": "y = |2x + 6| grafiği y eksenini hangi noktada keser?",
      "c": [
        "(0, 6)",
        "(0, −6)",
        "(−3, 0)"
      ],
      "a": "x = 0: |6| = 6."
    },
    {
      "ders": "1.5.5",
      "s": "f(x) = x² − 6x olduğuna göre y = f(|x|) grafiğinin en alçak noktaları hangileridir?",
      "c": [
        "(3, −9) ve (−3, −9)",
        "Yalnız (3, −9)",
        "(3, 9) ve (−3, 9)"
      ],
      "a": "Sağ yarıda tepe f(3) = 9 − 18 = −9; sola kopyalanır."
    },
    {
      "ders": "1.5.5",
      "s": "f fonksiyonunun grafiği (4, −2) noktasından geçiyor. y = f(|x|) grafiği x = −4'te hangi noktadan geçer?",
      "c": [
        "(−4, −2)",
        "(−4, 2)",
        "(4, 2)"
      ],
      "a": "f(|−4|) = f(4) = −2."
    },
    {
      "ders": "1.5.5",
      "s": "f fonksiyonunun grafiği (1, −5) noktasından geçiyor. y = |f(x)| grafiği hangi noktadan geçer?",
      "c": [
        "(1, 5)",
        "(1, −5)",
        "(−1, 5)"
      ],
      "a": "x ekseninin altındaki nokta yukarı katlanır: |−5| = 5."
    },
    {
      "ders": "1.5.5",
      "s": "y = |f(x)| grafiği için aşağıdakilerden hangisi her zaman doğrudur?",
      "c": [
        "x ekseninin altına inmez",
        "y eksenine göre simetriktir",
        "Sağ yarısı sola kopyalanır"
      ],
      "a": "|f(x)| hiçbir zaman negatif olmaz."
    },
    {
      "ders": "1.5.5",
      "s": "y = f(|x|) grafiği çizilirken f'nin grafiğine ne yapılır?",
      "c": [
        "Sağ yarı sola kopyalanır",
        "Alttaki parçalar yukarı katlanır",
        "Sol yarı sağa kopyalanır"
      ],
      "a": "Mutlak değer yalnız x'in üzerindeyse kopyalanır."
    },
    {
      "ders": "1.5.5",
      "s": "f(x) = x − 3 olduğuna göre y = f(|x|) grafiğinin tepe noktası hangisidir?",
      "c": [
        "(0, −3)",
        "(3, 0)",
        "(0, 3)"
      ],
      "a": "y = |x| − 3: V, 3 birim aşağı; tepe (0, −3)."
    },
    {
      "ders": "1.5.5",
      "s": "f(x) = x − 3 olduğuna göre y = |f(x)| grafiğinin tepe noktası hangisidir?",
      "c": [
        "(3, 0)",
        "(0, −3)",
        "(−3, 0)"
      ],
      "a": "y = |x − 3|: tepe, doğrunun x eksenini kestiği yer."
    },
    {
      "ders": "1.5.6",
      "s": "y = f(x) grafiği (3, −1) noktasından geçiyor. f(3) kaçtır?",
      "c": [
        "−1",
        "3",
        "−3"
      ],
      "a": "Nokta (x, f(x)) biçimindedir; yükseklik f(3)'tür."
    },
    {
      "ders": "1.5.6",
      "s": "Bir f grafiği x = 0'da (0, −4) noktasından geçiyor ve x eksenini x = −2 ile x = 3'te kesiyor. f(0) kaçtır?",
      "c": [
        "−4",
        "−2",
        "3"
      ],
      "a": "f(0) y ekseninden okunur; −2 ve 3 köklerdir."
    },
    {
      "ders": "1.5.6",
      "s": "f'nin grafiği soldan sağa x = −3'teki dolu daireden x = 4'teki boş daireye uzanıyor. Tanım kümesi hangisidir?",
      "c": [
        "[−3, 4)",
        "(−3, 4]",
        "[−3, 4]"
      ],
      "a": "Dolu daire uç dahil [ ; boş daire dahil değil )."
    },
    {
      "ders": "1.5.6",
      "s": "f'nin grafiğinde en alt nokta y = −2'de, en üst nokta y = 5'te ve ikisi de grafikte. Görüntü kümesi hangisidir?",
      "c": [
        "[−2, 5]",
        "(−2, 5)",
        "[−2, 5)"
      ],
      "a": "Görüntü kümesi grafiğin y eksenine izdüşümüdür."
    },
    {
      "ders": "1.5.6",
      "s": "f'nin grafiği x eksenini x = −1, x = 2 ve x = 6'da kesiyor. f'nin kökleri toplamı kaçtır?",
      "c": [
        "7",
        "9",
        "5"
      ],
      "a": "−1 + 2 + 6 = 7"
    },
    {
      "ders": "1.5.6",
      "s": "f'nin grafiği y eksenini (0, 3)'te, x eksenini x = −2 ve x = 4'te kesiyor. f(0) ile köklerin toplamı kaçtır?",
      "c": [
        "5",
        "2",
        "9"
      ],
      "a": "3 + (−2) + 4 = 5"
    },
    {
      "ders": "1.5.6",
      "s": "y = 1 doğrusu f'nin grafiğini x = −2, x = 1 ve x = 4'te kesiyor; x = 4'teki nokta boş daire. f(x) = 1 denkleminin kaç çözümü vardır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "Boş daire grafikte değildir; çözüm sayılmaz."
    },
    {
      "ders": "1.5.6",
      "s": "f(x) − 3 = 0 denkleminin çözüm sayısı, hangi doğrunun f'nin grafiğini kestiği nokta sayısına eşittir?",
      "c": [
        "y = 3",
        "y = −3",
        "x = 3"
      ],
      "a": "f(x) − 3 = 0 ⇒ f(x) = 3; y = 3 yatay doğrusu çizilir."
    },
    {
      "ders": "1.5.6",
      "s": "f'nin kökleri −4 ve 1'dir ve grafik bu ikisi arasında x ekseninin altındadır. f(x) < 0 eşitsizliğini sağlayan x değerleri hangileridir?",
      "c": [
        "−4 < x < 1",
        "x < −4",
        "−4 ≤ x ≤ 1"
      ],
      "a": "x ekseninin altı; kökler (f = 0) dahil değil."
    },
    {
      "ders": "1.5.6",
      "s": "f'nin grafiği −2 < x < 3 aralığında soldan sağa yükseliyor. f bu aralıkta nasıldır?",
      "c": [
        "Artandır",
        "Azalandır",
        "Sabittir"
      ],
      "a": "Soldan sağa yükselen grafik artandır."
    },
    {
      "ders": "1.5.6",
      "s": "f'nin grafiği (1, 4) ve (4, 2) noktalarından geçiyor. f(f(1)) kaçtır?",
      "c": [
        "2",
        "4",
        "1"
      ],
      "a": "Önce f(1) = 4, sonra f(4) = 2."
    },
    {
      "ders": "1.5.6",
      "s": "f ve g grafikleri (−1, 2) ve (3, 6) noktalarında kesişiyor. f(x) = g(x) denkleminin çözümleri hangileridir?",
      "c": [
        "x = −1 ve x = 3",
        "x = 2 ve x = 6",
        "x = −1 ve x = 6"
      ],
      "a": "Çözümler kesişim noktalarının x'leridir."
    },
    {
      "ders": "1.5.6",
      "s": "f(x) = x + 6 ve g(x) = x² grafikleri x = −2 ve x = 3'te kesişiyor; arada doğru parabolün üstünde. f(x) > g(x) sağlayan x değerleri hangileridir?",
      "c": [
        "−2 < x < 3",
        "x < −2 ya da x > 3",
        "−3 < x < 2"
      ],
      "a": "f'nin grafiği g'ninkinden yukarıda olduğu x'ler."
    },
    {
      "ders": "1.5.6",
      "s": "f(x) = b eşitliğini sağlayan x'leri grafikte bulmak için hangi doğru çizilir?",
      "c": [
        "y = b yatay doğrusu",
        "x = b dikey doğrusu",
        "y = x doğrusu"
      ],
      "a": "Yatay doğrunun grafiği kestiği noktaların x'leri okunur."
    },
    {
      "ders": "1.5.6",
      "s": "Bir fonksiyonun tanım kümesi, grafiğinin hangi eksene izdüşümüdür?",
      "c": [
        "x eksenine",
        "y eksenine",
        "Her iki eksene"
      ],
      "a": "Grafik soldan sağa nereden nereye uzanıyor: x ekseni."
    },
    {
      "ders": "1.5.7",
      "s": "f'nin grafiği (2, 7) noktasından geçiyor. f<sup>−1</sup>(7) kaçtır?",
      "c": [
        "2",
        "7",
        "−2"
      ],
      "a": "f(2) = 7 ⇔ f<sup>−1</sup>(7) = 2."
    },
    {
      "ders": "1.5.7",
      "s": "f'nin grafiği (−3, 1) noktasından geçiyor. f<sup>−1</sup> fonksiyonunun grafiği hangi noktadan geçer?",
      "c": [
        "(1, −3)",
        "(−3, 1)",
        "(3, −1)"
      ],
      "a": "(a, b) f'de ⇔ (b, a) f<sup>−1</sup>'de."
    },
    {
      "ders": "1.5.7",
      "s": "Bir f fonksiyonunun grafiği ile f<sup>−1</sup> grafiği arasında hangi doğruya göre simetri vardır?",
      "c": [
        "y = x",
        "y ekseni",
        "x ekseni"
      ],
      "a": "Her (a, b) noktası (b, a) olur; x ile y yer değiştirir."
    },
    {
      "ders": "1.5.7",
      "s": "Grafikte f<sup>−1</sup>(b) değeri nasıl bulunur?",
      "c": [
        "y ekseninde b'den yatay gidilir, x okunur",
        "x ekseninde b'den dikey gidilir, y okunur",
        "x ekseninde b'den dikey gidilir, x okunur"
      ],
      "a": "b y ekseninde bulunur; cevap x ekseninden okunur."
    },
    {
      "ders": "1.5.7",
      "s": "f birebir olduğuna göre f<sup>−1</sup>(f(5)) kaçtır?",
      "c": [
        "5",
        "−5",
        "1"
      ],
      "a": "f ile f<sup>−1</sup> birbirini götürür."
    },
    {
      "ders": "1.5.7",
      "s": "f'nin grafiği (1, 3) ve (3, −2) noktalarından geçiyor. f(f(1)) kaçtır?",
      "c": [
        "−2",
        "3",
        "1"
      ],
      "a": "İçten dışa: f(1) = 3, f(3) = −2."
    },
    {
      "ders": "1.5.7",
      "s": "g'nin grafiği (2, 4), f'nin grafiği (4, −1) noktasından geçiyor. (f ∘ g)(2) kaçtır?",
      "c": [
        "−1",
        "4",
        "2"
      ],
      "a": "Önce g: g(2) = 4; sonra f(4) = −1."
    },
    {
      "ders": "1.5.7",
      "s": "Aşağıdaki fonksiyonlardan hangisinin ℝ'de ters fonksiyonu vardır?",
      "c": [
        "y = x³",
        "y = x²",
        "y = |x|"
      ],
      "a": "Her yatay doğru y = x³'ü en fazla bir noktada keser."
    },
    {
      "ders": "1.5.7",
      "s": "y = 3 yatay doğrusu f'nin grafiğini iki noktada kesiyor. Buna göre hangisi doğrudur?",
      "c": [
        "f birebir değildir, tersi yoktur",
        "f birebirdir, tersi vardır",
        "f bir fonksiyon değildir"
      ],
      "a": "Yatay doğru testi: iki kesişim birebirliği bozar."
    },
    {
      "ders": "1.5.7",
      "s": "f(x) = 3x − 4 olduğuna göre f ile f<sup>−1</sup> grafikleri hangi noktada kesişir?",
      "c": [
        "(2, 2)",
        "(0, −4)",
        "(−2, −2)"
      ],
      "a": "Kesişim y = x üzerinde: 3x − 4 = x ⇒ x = 2."
    },
    {
      "ders": "1.5.7",
      "s": "f birebir ve 6 görüntü kümesinde olduğuna göre f(f<sup>−1</sup>(6)) + f<sup>−1</sup>(f(−2)) kaçtır?",
      "c": [
        "4",
        "8",
        "−4"
      ],
      "a": "f(f<sup>−1</sup>(6)) = 6, f<sup>−1</sup>(f(−2)) = −2; toplam 4."
    },
    {
      "ders": "1.5.7",
      "s": "f'nin grafiği (0, 5) ve (5, −1) noktalarından geçiyor. f(f(0)) kaçtır?",
      "c": [
        "−1",
        "5",
        "0"
      ],
      "a": "f(0) = 5 (y ekseninden), f(5) = −1."
    },
    {
      "ders": "1.5.7",
      "s": "f'nin grafiği (4, 1) noktasından geçiyor. f(4) + f<sup>−1</sup>(1) kaçtır?",
      "c": [
        "5",
        "2",
        "8"
      ],
      "a": "f(4) = 1 ve f<sup>−1</sup>(1) = 4; toplam 5."
    },
    {
      "ders": "1.5.7",
      "s": "Düşey doğru testi bir grafik hakkında neyi söyler?",
      "c": [
        "Fonksiyon olup olmadığını",
        "Tersinin olup olmadığını",
        "Artan olup olmadığını"
      ],
      "a": "Tersinin varlığını yatay doğru testi söyler."
    },
    {
      "ders": "1.5.7",
      "s": "f'nin grafiği y = x doğrusu üzerindeki (−2, −2) noktasından geçiyor. f<sup>−1</sup>(−2) kaçtır?",
      "c": [
        "−2",
        "2",
        "0"
      ],
      "a": "y = x üzerindeki nokta yer değiştirince aynı kalır."
    }
  ]
};
  var dy = {
  "yks-fonk-5": [
    [
      "1.5.1",
      "Bir fonksiyonun grafiği (x, f(x)) noktalarından oluşur.",
      true
    ],
    [
      "1.5.1",
      "y ekseni üzerindeki her noktanın apsisi 0'dır.",
      true
    ],
    [
      "1.5.1",
      "x ekseni üzerindeki her noktanın apsisi 0'dır.",
      false,
      "x ekseni üzerindeki noktaların ordinatı 0'dır."
    ],
    [
      "1.5.1",
      "Bir fonksiyonun grafiği y eksenini iki farklı noktada kesebilir.",
      false,
      "y eksenini en fazla bir noktada keser."
    ],
    [
      "1.5.1",
      "Bir fonksiyonun grafiği x eksenini hiç kesmeyebilir.",
      true
    ],
    [
      "1.5.1",
      "f(x) = x² + 5 fonksiyonunun grafiği x eksenini kesmez.",
      true
    ],
    [
      "1.5.1",
      "f(x) = 2x − 4 fonksiyonunun grafiği x eksenini (0, −4) noktasında keser.",
      false,
      "x eksenini (2, 0)'da keser; (0, −4) y ekseni noktasıdır."
    ],
    [
      "1.5.1",
      "Bir doğrunun grafiğini çizmek için iki nokta yeter.",
      true
    ],
    [
      "1.5.1",
      "Değer tablosundaki her sütun bir (x, f(x)) noktasıdır.",
      true
    ],
    [
      "1.5.2",
      "y = x² grafiği x ekseninin altına inmez.",
      true
    ],
    [
      "1.5.2",
      "y = x³ fonksiyonu her yerde artandır.",
      true
    ],
    [
      "1.5.2",
      "y = x² fonksiyonu birebirdir.",
      false,
      "Birebir değildir: −2 ve 2 aynı değere (4) gider."
    ],
    [
      "1.5.2",
      "y = x³ grafiği y eksenine göre simetriktir.",
      false,
      "Orijine göre simetriktir: f(−x) = −f(x)."
    ],
    [
      "1.5.2",
      "y = x doğrusu üzerindeki her noktanın apsisi ile ordinatı eşittir.",
      true
    ],
    [
      "1.5.2",
      "0 < x < 1 için x² < x'tir.",
      true
    ],
    [
      "1.5.2",
      "x > 1 için x³ < x²'dir.",
      false,
      "x > 1 için x < x² < x³ olur."
    ],
    [
      "1.5.2",
      "y = x² çift fonksiyondur.",
      true
    ],
    [
      "1.5.2",
      "y = x³ grafiği (−1, 1) noktasından geçer.",
      false,
      "(−1)³ = −1; grafik (−1, −1)'den geçer."
    ],
    [
      "1.5.3",
      "k > 0 için y = f(x) − k grafiği, y = f(x) grafiğinin k birim aşağı ötelenmişidir.",
      true
    ],
    [
      "1.5.3",
      "y = (x + 3)² grafiği, y = x² grafiğinin 3 birim sağa ötelenmişidir.",
      false,
      "3 birim sola ötelenmişidir; yön işaretin tersidir."
    ],
    [
      "1.5.3",
      "Öteleme grafiğin şeklini değiştirir.",
      false,
      "Öteleme grafiği şeklini bozmadan kaydırır."
    ],
    [
      "1.5.3",
      "y = f(x − a) grafiğinde (p, q) noktası (p + a, q) noktasına gelir.",
      true
    ],
    [
      "1.5.3",
      "y = (x − a)² + k parabolünün tepe noktası (a, k)'dir.",
      true
    ],
    [
      "1.5.3",
      "Düşey ötelemede noktaların x değerleri değişmez.",
      true
    ],
    [
      "1.5.3",
      "y = (x − 4)² − 1 grafiğinin tepe noktası (−4, −1)'dir.",
      false,
      "Tepe noktası (4, −1)'dir."
    ],
    [
      "1.5.3",
      "y = x² + 2 grafiği, y = x² grafiğinin 2 birim sola ötelenmişidir.",
      false,
      "2 birim yukarı ötelenmişidir."
    ],
    [
      "1.5.4",
      "y = −f(x) grafiği, y = f(x) grafiğinin x eksenine göre yansımasıdır.",
      true
    ],
    [
      "1.5.4",
      "y = f(−x) grafiği, y = f(x) grafiğinin x eksenine göre yansımasıdır.",
      false,
      "Eksi parantezin içinde: y eksenine göre yansımadır."
    ],
    [
      "1.5.4",
      "Yansımada grafiğin şekli bozulmaz, yalnızca yönü değişir.",
      true
    ],
    [
      "1.5.4",
      "Çift fonksiyonun grafiği y eksenine göre yansıtılınca değişmez.",
      true
    ],
    [
      "1.5.4",
      "Tek fonksiyonda x eksenine ve y eksenine göre yansımalar aynı grafiği verir.",
      true
    ],
    [
      "1.5.4",
      "y = −x² grafiğinin kolları yukarı bakar.",
      false,
      "Kolları aşağı bakar."
    ],
    [
      "1.5.4",
      "y = −f(x) yansımasında x ekseni üzerindeki noktalar yer değiştirir.",
      false,
      "x ekseni üzerindeki noktalar yerinde kalır (−0 = 0)."
    ],
    [
      "1.5.4",
      "y = −(x − a)² + k grafiği elde edilirken önce baştaki eksi uygulanır.",
      false,
      "Önce parantezin içi (yatay öteleme), sonra eksi, en son sondaki sayı."
    ],
    [
      "1.5.5",
      "|x| hiçbir zaman negatif olmaz.",
      true
    ],
    [
      "1.5.5",
      "y = |x| grafiği V biçimindedir ve y eksenine göre simetriktir.",
      true
    ],
    [
      "1.5.5",
      "y = |x − a| + b grafiğinin tepe noktası (−a, b)'dir.",
      false,
      "Tepe noktası (a, b)'dir."
    ],
    [
      "1.5.5",
      "y = |f(x)| grafiğinde f'nin x ekseninin üstündeki kısmı aynen kalır.",
      true
    ],
    [
      "1.5.5",
      "y = f(|x|) grafiği her zaman y eksenine göre simetriktir.",
      true
    ],
    [
      "1.5.5",
      "y = f(|x|) grafiğinde x ekseninin altındaki parçalar yukarı katlanır.",
      false,
      "Katlama |f(x)| içindir; f(|x|)'te sağ yarı sola kopyalanır."
    ],
    [
      "1.5.5",
      "y = |f(x)| grafiği x ekseninin altına inebilir.",
      false,
      "|f(x)| ≥ 0 olduğu için hiç inmez."
    ],
    [
      "1.5.5",
      "y = −|x − a| + b grafiğinin kolları aşağı bakar.",
      true
    ],
    [
      "1.5.6",
      "Görüntü kümesi, grafiğin y eksenine izdüşümüdür.",
      true
    ],
    [
      "1.5.6",
      "Grafikteki boş daire, o noktanın grafiğe dahil olduğunu gösterir.",
      false,
      "Boş daire: nokta grafikte değil; dolu daire: grafikte."
    ],
    [
      "1.5.6",
      "Artan ve azalan aralıklar y değerleriyle yazılır.",
      false,
      "Aralıklar her zaman x değerleriyle yazılır."
    ],
    [
      "1.5.6",
      "f(x) = k denkleminin çözüm sayısı, y = k doğrusunun grafiği kestiği nokta sayısıdır.",
      true
    ],
    [
      "1.5.6",
      "Grafiğin x ekseninin üstünde kalan kısmında f(x) > 0'dır.",
      true
    ],
    [
      "1.5.6",
      "f(0) değeri grafiğin x eksenini kestiği noktadan okunur.",
      false,
      "f(0) y ekseninden okunur; x eksenindeki noktalar köklerdir."
    ],
    [
      "1.5.6",
      "f(x) = g(x) denkleminin çözümleri, iki grafiğin kesiştiği noktaların x'leridir.",
      true
    ],
    [
      "1.5.6",
      "Soldan sağa yürürken grafik alçalıyorsa fonksiyon azalandır.",
      true
    ],
    [
      "1.5.7",
      "f(a) = b ise f<sup>−1</sup>(b) = a'dır.",
      true
    ],
    [
      "1.5.7",
      "f<sup>−1</sup>(b) bulunurken b, x ekseninde aranır.",
      false,
      "b y ekseninde bulunur; cevap x ekseninden okunur."
    ],
    [
      "1.5.7",
      "Her yatay doğru grafiği en fazla bir noktada keserse f birebirdir.",
      true
    ],
    [
      "1.5.7",
      "ℝ'den ℝ'ye y = x² fonksiyonunun ters fonksiyonu vardır.",
      false,
      "Yatay doğrular grafiği iki noktada keser; birebir değildir."
    ],
    [
      "1.5.7",
      "f ile f<sup>−1</sup> grafikleri y = x doğrusuna göre simetriktir.",
      true
    ],
    [
      "1.5.7",
      "(a, b) noktası f'nin grafiğindeyse (−a, −b) noktası f<sup>−1</sup>'in grafiğindedir.",
      false,
      "(b, a) noktası f<sup>−1</sup>'in grafiğindedir."
    ],
    [
      "1.5.7",
      "(f ∘ g)(a) grafikten bulunurken önce f'nin grafiği okunur.",
      false,
      "Önce içteki g'nin grafiğinden g(a), sonra f okunur."
    ],
    [
      "1.5.7",
      "b görüntü kümesinde ise f(f<sup>−1</sup>(b)) = b'dir.",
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
