// Kuzey Kampüs – 📘 Polinomlar kitabının (Kitaplar → Lise → AYT → Polinomlar) Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir.py
// yks-fonksiyonlar.js ile aynı düzen; window.KK_YKS'ye ekler. Konu = kitabın bölümü (yks-polinom-1 = 2.1 …); her soruda ders = "2.n.k".
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-polinom-1",
    "ad": "Polinom Kavramı",
    "ust": "📘 Polinomlar · 2.1",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/polinomlar/2.1",
    "baslik": "Polinomlar"
  },
  {
    "id": "yks-polinom-2",
    "ad": "Sabit Terim ve Katsayılar Toplamı",
    "ust": "📘 Polinomlar · 2.2",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/polinomlar/2.2"
  },
  {
    "id": "yks-polinom-3",
    "ad": "Polinom Eşitliği",
    "ust": "📘 Polinomlar · 2.3",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/polinomlar/2.3"
  },
  {
    "id": "yks-polinom-4",
    "ad": "Polinomlarda İşlemler",
    "ust": "📘 Polinomlar · 2.4",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/polinomlar/2.4"
  },
  {
    "id": "yks-polinom-5",
    "ad": "Kalan Teoremi",
    "ust": "📘 Polinomlar · 2.5",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/polinomlar/2.5"
  },
  {
    "id": "yks-polinom-6",
    "ad": "Çarpanlar ve Kökler",
    "ust": "📘 Polinomlar · 2.6",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/polinomlar/2.6"
  }
];
  var sorular = {
  "yks-polinom-1": [
    {
      "ders": "2.1.1",
      "s": "Aşağıdakilerden hangisi bir polinomdur?",
      "c": [
        "x⁴ − 3x + 2",
        "x² + 1/x",
        "√x − 5"
      ],
      "a": "x⁴ − 3x + 2'de üsler 4, 1, 0: hepsi doğal sayı. 1/x = x⁻¹ ve √x'te üs doğal sayı değil."
    },
    {
      "ders": "2.1.1",
      "s": "P(x) = 5x² − x⁴ + 3x − 1 polinomunun derecesi kaçtır?",
      "c": [
        "4",
        "2",
        "5"
      ],
      "a": "x'in en büyük üssü 4 (−x⁴ terimi)."
    },
    {
      "ders": "2.1.1",
      "s": "P(x) = 2x − 6x³ + x² + 4 polinomunun baş katsayısı kaçtır?",
      "c": [
        "−6",
        "2",
        "6"
      ],
      "a": "Sıralı: −6x³ + x² + 2x + 4; en büyük dereceli terimin katsayısı −6."
    },
    {
      "ders": "2.1.1",
      "s": "P(x) = x³ − 7x² + x polinomunun sabit terimi kaçtır?",
      "c": [
        "0",
        "1",
        "−7"
      ],
      "a": "x bulunmayan terim yok; sabit terim 0'dır."
    },
    {
      "ders": "2.1.1",
      "s": "P(x) = 4x² − x + 9 polinomunda birinci dereceden terimin katsayısı kaçtır?",
      "c": [
        "−1",
        "1",
        "4"
      ],
      "a": "Birinci dereceden terim −x; katsayısı işaretiyle −1."
    },
    {
      "ders": "2.1.1",
      "s": "P(x) = −3 polinomunun derecesi kaçtır?",
      "c": [
        "0",
        "−3",
        "Tanımsız"
      ],
      "a": "−3 = −3x⁰: sabit polinom, derecesi 0. Tanımsız olan sıfır polinomunun derecesidir."
    },
    {
      "ders": "2.1.1",
      "s": "x<sup>n − 5</sup> + 2 ifadesi bir polinom olduğuna göre n'nin alabileceği en küçük tam sayı değeri kaçtır?",
      "c": [
        "5",
        "0",
        "−5"
      ],
      "a": "Üs doğal sayı olmalı: n − 5 ≥ 0 ⇒ n ≥ 5"
    },
    {
      "ders": "2.1.1",
      "s": "P(x) = (a − 2)x³ + 4x² − 1 polinomu ikinci dereceden olduğuna göre a kaçtır?",
      "c": [
        "2",
        "−2",
        "4"
      ],
      "a": "x³'lü terim olmamalı: a − 2 = 0 ⇒ a = 2"
    },
    {
      "ders": "2.1.2",
      "s": "Bir polinom fonksiyonunun tanım kümesi hangisidir?",
      "c": [
        "ℝ",
        "ℝ − {0}",
        "[0, ∞)"
      ],
      "a": "Payda yok, kök yok: x yerine her gerçek sayı yazılır."
    },
    {
      "ders": "2.1.2",
      "s": "Aşağıdakilerden hangisi bir polinom fonksiyonudur?",
      "c": [
        "f(x) = x/5 + 2x³",
        "f(x) = 5/x + 2",
        "f(x) = |x| + 2"
      ],
      "a": "x/5 = (1/5)x; üsler 1 ve 3. 5/x'te üs −1, |x| ise polinom değildir."
    },
    {
      "ders": "2.1.2",
      "s": "Aşağıdakilerden hangisi bir polinom fonksiyonu değildir?",
      "c": [
        "f(x) = √x + 1",
        "f(x) = √2 · x + 1",
        "f(x) = −4"
      ],
      "a": "√x = x üssü 1/2: üs kesirli. √2 yalnız katsayıdır."
    },
    {
      "ders": "2.1.2",
      "s": "P(x) = 3x − 5 polinomu hangi tür fonksiyondur?",
      "c": [
        "Doğrusal fonksiyon",
        "Sabit fonksiyon",
        "Birim fonksiyon"
      ],
      "a": "ax + b (a ≠ 0) biçiminde, birinci dereceden: doğrusal fonksiyon."
    },
    {
      "ders": "2.1.2",
      "s": "P(x) = 9 polinomunun derecesi ve fonksiyon türü hangisidir?",
      "c": [
        "0; sabit fonksiyon",
        "1; doğrusal fonksiyon",
        "9; sabit fonksiyon"
      ],
      "a": "9 = 9x⁰: derece 0, her girdinin çıktısı 9."
    },
    {
      "ders": "2.1.2",
      "s": "f(x) = (m − 4)x² + 2x + 1 bir doğrusal fonksiyon olduğuna göre m kaçtır?",
      "c": [
        "4",
        "−4",
        "2"
      ],
      "a": "x²'li terim olmamalı: m − 4 = 0 ⇒ m = 4"
    },
    {
      "ders": "2.1.2",
      "s": "f(x) = (a + 3)x + 5 bir sabit fonksiyon olduğuna göre f(2) kaçtır?",
      "c": [
        "5",
        "−1",
        "17"
      ],
      "a": "a + 3 = 0 ⇒ f(x) = 5; her girdinin çıktısı 5."
    },
    {
      "ders": "2.1.2",
      "s": "f(x) = 1/(x − 4) fonksiyonunun tanım kümesi hangisidir?",
      "c": [
        "ℝ − {4}",
        "ℝ",
        "ℝ − {−4}"
      ],
      "a": "Payda sıfır olamaz: x − 4 ≠ 0 ⇒ x ≠ 4. Polinom olmadığı için tanım kümesi ℝ değildir."
    },
    {
      "ders": "2.1.3",
      "s": "P(x) = x² − 3x + 4 olduğuna göre P(2) kaçtır?",
      "c": [
        "2",
        "14",
        "4"
      ],
      "a": "P(2) = 4 − 6 + 4 = 2"
    },
    {
      "ders": "2.1.3",
      "s": "P(x) = x³ + 2x − 1 olduğuna göre P(−1) kaçtır?",
      "c": [
        "−4",
        "−2",
        "2"
      ],
      "a": "P(−1) = (−1)³ + 2 · (−1) − 1 = −1 − 2 − 1 = −4"
    },
    {
      "ders": "2.1.3",
      "s": "P(x) = 2x² + x olduğuna göre P(a) hangisidir?",
      "c": [
        "2a² + a",
        "4a² + 2a",
        "a² + a"
      ],
      "a": "Bütün kutulara a yazılır: 2 · a² + a"
    },
    {
      "ders": "2.1.3",
      "s": "P(x) = x² + 1 olduğuna göre P(x − 1) hangisidir?",
      "c": [
        "x² − 2x + 2",
        "x²",
        "x² + 2"
      ],
      "a": "(x − 1)² + 1 = x² − 2x + 1 + 1 = x² − 2x + 2"
    },
    {
      "ders": "2.1.3",
      "s": "P(x + 2) = 3x − 1 olduğuna göre P(5) kaçtır?",
      "c": [
        "8",
        "14",
        "5"
      ],
      "a": "Ön görüntüler eşit: x + 2 = 5 ⇒ x = 3; P(5) = 9 − 1 = 8"
    },
    {
      "ders": "2.1.3",
      "s": "P(2x) = x² + 3 olduğuna göre P(6) kaçtır?",
      "c": [
        "12",
        "39",
        "7"
      ],
      "a": "2x = 6 ⇒ x = 3; P(6) = 9 + 3 = 12"
    },
    {
      "ders": "2.1.3",
      "s": "P(x) = x² + ax + 1 ve P(1) = 5 olduğuna göre a kaçtır?",
      "c": [
        "3",
        "4",
        "5"
      ],
      "a": "P(1) = 1 + a + 1 = 5 ⇒ a = 3"
    },
    {
      "ders": "2.1.3",
      "s": "P(x + 1) = 2x + 7 olduğuna göre P(x) hangisidir?",
      "c": [
        "2x + 5",
        "2x + 9",
        "2x + 8"
      ],
      "a": "x + 1 = t ⇒ x = t − 1; P(t) = 2(t − 1) + 7 = 2t + 5"
    }
  ],
  "yks-polinom-2": [
    {
      "ders": "2.2.1",
      "s": "Bir P(x) polinomunun sabit terimi hangisine eşittir?",
      "c": [
        "P(0)",
        "P(1)",
        "P(−1)"
      ],
      "a": "x = 0 yazınca x'li bütün terimler sıfırlanır; geriye sabit terim kalır."
    },
    {
      "ders": "2.2.1",
      "s": "P(x) = (x − 3)(x + 4) polinomunun sabit terimi kaçtır?",
      "c": [
        "−12",
        "1",
        "12"
      ],
      "a": "P(0) = (−3) · 4 = −12"
    },
    {
      "ders": "2.2.1",
      "s": "P(x) = (2x − 1)⁵ polinomunun sabit terimi kaçtır?",
      "c": [
        "−1",
        "1",
        "32"
      ],
      "a": "P(0) = (−1)⁵ = −1"
    },
    {
      "ders": "2.2.1",
      "s": "P(3x + 2) polinomunun sabit terimi hangisidir?",
      "c": [
        "P(2)",
        "P(0)",
        "P(5)"
      ],
      "a": "x = 0 yazınca kutunun içi 3 · 0 + 2 = 2 olur."
    },
    {
      "ders": "2.2.1",
      "s": "P(x − 4) polinomunun sabit terimi hangisidir?",
      "c": [
        "P(−4)",
        "P(4)",
        "P(0)"
      ],
      "a": "x = 0 yazınca kutunun içi 0 − 4 = −4 olur."
    },
    {
      "ders": "2.2.1",
      "s": "P(x + 2) = x² + 3x + 5 olduğuna göre P(x) polinomunun sabit terimi kaçtır?",
      "c": [
        "3",
        "5",
        "15"
      ],
      "a": "Kutunun içi 0: x + 2 = 0 ⇒ x = −2; P(0) = 4 − 6 + 5 = 3"
    },
    {
      "ders": "2.2.1",
      "s": "P(x) = (x² + 2)(x − 3) + 4 polinomunun sabit terimi kaçtır?",
      "c": [
        "−2",
        "4",
        "10"
      ],
      "a": "P(0) = 2 · (−3) + 4 = −2"
    },
    {
      "ders": "2.2.1",
      "s": "P(x − 1) = x³ + 2x − 4 olduğuna göre P(x) polinomunun sabit terimi kaçtır?",
      "c": [
        "−1",
        "−4",
        "−7"
      ],
      "a": "Kutunun içi 0: x − 1 = 0 ⇒ x = 1; P(0) = 1 + 2 − 4 = −1"
    },
    {
      "ders": "2.2.2",
      "s": "Bir P(x) polinomunun katsayılar toplamı hangisine eşittir?",
      "c": [
        "P(1)",
        "P(0)",
        "P(−1)"
      ],
      "a": "x = 1 yazınca her terim kendi katsayısına döner."
    },
    {
      "ders": "2.2.2",
      "s": "P(x) = 3x³ − 5x² + x + 4 polinomunun katsayılar toplamı kaçtır?",
      "c": [
        "3",
        "4",
        "13"
      ],
      "a": "P(1) = 3 − 5 + 1 + 4 = 3"
    },
    {
      "ders": "2.2.2",
      "s": "P(x) = (x + 1)⁴ polinomunun katsayılar toplamı kaçtır?",
      "c": [
        "16",
        "1",
        "8"
      ],
      "a": "P(1) = 2⁴ = 16"
    },
    {
      "ders": "2.2.2",
      "s": "P(x) = (2x − 3)⁹ polinomunun katsayılar toplamı kaçtır?",
      "c": [
        "−1",
        "1",
        "9"
      ],
      "a": "P(1) = (2 − 3)⁹ = (−1)⁹ = −1"
    },
    {
      "ders": "2.2.2",
      "s": "P(2x − 1) polinomunun katsayılar toplamı hangisidir?",
      "c": [
        "P(1)",
        "P(−1)",
        "P(0)"
      ],
      "a": "x = 1 yazınca kutunun içi 2 · 1 − 1 = 1 olur."
    },
    {
      "ders": "2.2.2",
      "s": "P(x + 3) polinomunun katsayılar toplamı hangisidir?",
      "c": [
        "P(4)",
        "P(1)",
        "P(3)"
      ],
      "a": "x = 1 yazınca kutunun içi 1 + 3 = 4 olur."
    },
    {
      "ders": "2.2.2",
      "s": "P(x − 2) = x² + x + 1 olduğuna göre P(x) polinomunun katsayılar toplamı kaçtır?",
      "c": [
        "13",
        "3",
        "7"
      ],
      "a": "Kutunun içi 1: x − 2 = 1 ⇒ x = 3; P(1) = 9 + 3 + 1 = 13"
    },
    {
      "ders": "2.2.2",
      "s": "P(x) = 2x³ − x² + 3x + 6 polinomunun sabit terim hariç katsayılar toplamı kaçtır?",
      "c": [
        "4",
        "10",
        "6"
      ],
      "a": "P(1) − P(0) = 10 − 6 = 4"
    },
    {
      "ders": "2.2.3",
      "s": "Polinomda x yerine −1 yazınca hangi terimlerin işareti değişir?",
      "c": [
        "Tek dereceli terimlerin",
        "Çift dereceli terimlerin",
        "Yalnız sabit terimin"
      ],
      "a": "(−1)'in tek kuvvetleri −1, çift kuvvetleri 1'dir."
    },
    {
      "ders": "2.2.3",
      "s": "P(x) = x³ + 2x² − x + 4 olduğuna göre P(−1) kaçtır?",
      "c": [
        "6",
        "4",
        "8"
      ],
      "a": "P(−1) = −1 + 2 + 1 + 4 = 6"
    },
    {
      "ders": "2.2.3",
      "s": "Sabit terim hangi terimlerin katsayıları toplamına katılır?",
      "c": [
        "Çift dereceli terimlerin",
        "Tek dereceli terimlerin",
        "Hiçbirine; ayrı tutulur"
      ],
      "a": "Sabit terimin derecesi 0'dır; 0 çift sayıdır."
    },
    {
      "ders": "2.2.3",
      "s": "P(1) = 10 ve P(−1) = 4 olduğuna göre çift dereceli terimlerin katsayıları toplamı kaçtır?",
      "c": [
        "7",
        "3",
        "14"
      ],
      "a": "P(1) + P(−1) = 2Ç ⇒ 14 = 2Ç ⇒ Ç = 7"
    },
    {
      "ders": "2.2.3",
      "s": "P(1) = 8 ve P(−1) = 2 olduğuna göre tek dereceli terimlerin katsayıları toplamı kaçtır?",
      "c": [
        "3",
        "5",
        "6"
      ],
      "a": "P(1) − P(−1) = 2T ⇒ 6 = 2T ⇒ T = 3"
    },
    {
      "ders": "2.2.3",
      "s": "P(x) = 2x⁴ − 3x³ + x² + 7x − 1 polinomunun tek dereceli terimlerinin katsayıları toplamı kaçtır?",
      "c": [
        "4",
        "2",
        "10"
      ],
      "a": "Tek dereceli terimler −3x³ ve 7x: −3 + 7 = 4"
    },
    {
      "ders": "2.2.3",
      "s": "P(3x + 1) polinomunda x yerine −1 yazılınca P'nin hangi değeri bulunur?",
      "c": [
        "P(−2)",
        "P(−4)",
        "P(4)"
      ],
      "a": "3 · (−1) + 1 = −2"
    },
    {
      "ders": "2.2.3",
      "s": "P(x) = (x + 1)³ polinomunun çift dereceli terimlerinin katsayıları toplamı kaçtır?",
      "c": [
        "4",
        "8",
        "0"
      ],
      "a": "P(1) = 8, P(−1) = 0 ⇒ Ç = (8 + 0)/2 = 4"
    }
  ],
  "yks-polinom-3": [
    {
      "ders": "2.3.1",
      "s": "ax² + bx + c = 5x² − 2x + 9 eşitliği her x için doğru olduğuna göre b kaçtır?",
      "c": [
        "−2",
        "2",
        "5"
      ],
      "a": "x'li terimlerin katsayıları eşleşir: b = −2"
    },
    {
      "ders": "2.3.1",
      "s": "ax² + bx + c = 3x² + 8 eşitliği her x için doğru olduğuna göre b kaçtır?",
      "c": [
        "0",
        "8",
        "3"
      ],
      "a": "Sağ tarafta x'li terim yok; katsayısı 0'dır: b = 0"
    },
    {
      "ders": "2.3.1",
      "s": "(a − 3)x² + 4x + 1 = 4x + 1 eşitliği her x için doğru olduğuna göre a kaçtır?",
      "c": [
        "3",
        "0",
        "−3"
      ],
      "a": "Sağda x² yok: a − 3 = 0 ⇒ a = 3"
    },
    {
      "ders": "2.3.1",
      "s": "(b + 2)x + c = 6x − 5 eşitliği her x için doğru olduğuna göre b + c kaçtır?",
      "c": [
        "−1",
        "9",
        "1"
      ],
      "a": "b + 2 = 6 ⇒ b = 4; c = −5; b + c = −1"
    },
    {
      "ders": "2.3.1",
      "s": "a(x − 3) + b(x + 1) = 4x + 8 eşitliğinde b'yi bulmak için x yerine hangi sayı yazılmalıdır?",
      "c": [
        "3",
        "−1",
        "0"
      ],
      "a": "x = 3 yazılınca a'lı parantez 0 olur: 4b = 20"
    },
    {
      "ders": "2.3.1",
      "s": "a(x − 2) + b(x + 2) = 4x + 4 eşitliği her x için doğru olduğuna göre b kaçtır?",
      "c": [
        "3",
        "12",
        "2"
      ],
      "a": "x = 2 yazılır: 4b = 12 ⇒ b = 3"
    },
    {
      "ders": "2.3.1",
      "s": "x³ − 6 = x³ + mx² + nx − 6 eşitliği her x için doğru olduğuna göre m + n kaçtır?",
      "c": [
        "0",
        "−6",
        "1"
      ],
      "a": "Solda x² ve x terimleri yok: m = 0, n = 0"
    },
    {
      "ders": "2.3.1",
      "s": "(a + b)x + a − b = 6x + 2 eşitliği her x için doğru olduğuna göre a kaçtır?",
      "c": [
        "4",
        "2",
        "3"
      ],
      "a": "a + b = 6 ve a − b = 2; toplanırsa 2a = 8 ⇒ a = 4"
    }
  ],
  "yks-polinom-4": [
    {
      "ders": "2.4.1",
      "s": "P(x) = x² + 2x − 3 ve Q(x) = 3x² − x + 1 olduğuna göre P(x) + Q(x) nedir?",
      "c": [
        "4x² + x − 2",
        "4x² + 3x − 2",
        "4x² + x − 4"
      ],
      "a": "Benzer terimler toplanır: 4x², 2x − x = x, −3 + 1 = −2"
    },
    {
      "ders": "2.4.1",
      "s": "P(x) = 2x² + 5x − 1 ve Q(x) = x² + 3x − 4 olduğuna göre P(x) − Q(x) nedir?",
      "c": [
        "x² + 2x + 3",
        "x² + 2x − 5",
        "x² + 8x + 3"
      ],
      "a": "Eksi bütün terimlere dağılır: 2x² + 5x − 1 − x² − 3x + 4"
    },
    {
      "ders": "2.4.1",
      "s": "4x² + 3x² toplamı nedir?",
      "c": [
        "7x²",
        "7x⁴",
        "12x²"
      ],
      "a": "Katsayılar toplanır, x'in kuvveti aynı kalır."
    },
    {
      "ders": "2.4.1",
      "s": "3x · (x² − 2) çarpımı nedir?",
      "c": [
        "3x³ − 6x",
        "3x³ − 2",
        "3x² − 6x"
      ],
      "a": "3x her terimle çarpılır: 3x · x² = 3x³, 3x · (−2) = −6x"
    },
    {
      "ders": "2.4.1",
      "s": "(x + 2)(x − 5) çarpımında x'li terimin katsayısı kaçtır?",
      "c": [
        "−3",
        "−10",
        "7"
      ],
      "a": "x · (−5) + 2 · x = −5x + 2x = −3x"
    },
    {
      "ders": "2.4.1",
      "s": "der[P(x)] = 4 ve der[Q(x)] = 3 olduğuna göre der[P(x) · Q(x)] kaçtır?",
      "c": [
        "7",
        "12",
        "4"
      ],
      "a": "Çarpımda dereceler toplanır: 4 + 3 = 7"
    },
    {
      "ders": "2.4.1",
      "s": "der[P(x)] = 5 ve der[Q(x)] = 2 olduğuna göre der[P(x) − Q(x)] kaçtır?",
      "c": [
        "5",
        "3",
        "7"
      ],
      "a": "Dereceler farklı: sonuç büyük olanın derecesindedir."
    },
    {
      "ders": "2.4.1",
      "s": "der[P(x)] = 3 olduğuna göre der[P(x²)] kaçtır?",
      "c": [
        "6",
        "5",
        "9"
      ],
      "a": "x yerine x² gelince kuvvet iki katına çıkar: 2 · 3 = 6"
    },
    {
      "ders": "2.4.2",
      "s": "(x² + 7x + 3) polinomu (x + 2) ile bölünürken bölüme yazılan ilk terim nedir?",
      "c": [
        "x",
        "x²",
        "7x"
      ],
      "a": "Baş terimler bölünür: x² ÷ x = x"
    },
    {
      "ders": "2.4.2",
      "s": "(6x³ − x + 4) polinomunun (2x − 1) ile bölümünde bölümün ilk terimi nedir?",
      "c": [
        "3x²",
        "3x³",
        "6x²"
      ],
      "a": "6x³ ÷ 2x = 3x²"
    },
    {
      "ders": "2.4.2",
      "s": "(x³ + 4x² − 2) polinomunun (x² + 1) ile bölümünde bölümün ilk terimi nedir?",
      "c": [
        "x",
        "x²",
        "4x"
      ],
      "a": "x³ ÷ x² = x"
    },
    {
      "ders": "2.4.2",
      "s": "Bölen (x² + 3) olan bir bölmede kalanın derecesi en çok kaçtır?",
      "c": [
        "1",
        "2",
        "0"
      ],
      "a": "Kalanın derecesi bölenin derecesinden (2) küçük olmalı."
    },
    {
      "ders": "2.4.2",
      "s": "Bölen (x − 4) olan bir bölmede kalan için hangisi doğrudur?",
      "c": [
        "Sabit bir sayıdır",
        "Birinci dereceden olabilir",
        "Her zaman 0'dır"
      ],
      "a": "Bölen birinci dereceden; kalanın derecesi 1'den küçük, yani sabit."
    },
    {
      "ders": "2.4.2",
      "s": "(x³ − 5x + 2) polinomu bölmeye hazırlanırken nasıl yazılır?",
      "c": [
        "x³ + 0x² − 5x + 2",
        "x³ − 5x² + 0x + 2",
        "x³ − 5x² + 2"
      ],
      "a": "Eksik x²'li terim 0 katsayıyla yazılır, diğerleri yerinde kalır."
    },
    {
      "ders": "2.4.2",
      "s": "(x² + 5x + 7) ÷ (x + 2) bölmesinde bölüme x yazıldıktan sonra x · (x + 2) çarpımı alt alta nasıl yazılır?",
      "c": [
        "−x² − 2x",
        "x² + 2x",
        "−x² + 2x"
      ],
      "a": "Çarpım x² + 2x; işaretleri değiştirilerek yazılır."
    },
    {
      "ders": "2.4.2",
      "s": "Polinom bölmesinde hangi durumda işlem bitirilir?",
      "c": [
        "Kalanın derecesi bölenin derecesinden küçük olunca",
        "Kalanın derecesi bölenin derecesine eşit olunca",
        "Bölümün derecesi bölenin derecesine eşit olunca"
      ],
      "a": "Kalanın derecesi bölenden küçükse durulur; değilse sürdürülür."
    },
    {
      "ders": "2.4.3",
      "s": "der[P(x)] = 5 ve der[Q(x)] = 2 ise P(x)'in Q(x) ile bölümünden elde edilen bölümün derecesi kaçtır?",
      "c": [
        "3",
        "7",
        "10"
      ],
      "a": "der[B(x)] = der[P(x)] − der[Q(x)] = 5 − 2 = 3"
    },
    {
      "ders": "2.4.3",
      "s": "Bölen 3. dereceden ise kalanın derecesi en çok kaçtır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "der[K(x)] < der[Q(x)] = 3"
    },
    {
      "ders": "2.4.3",
      "s": "P(x)'in (x − 1) ile bölümünden bölüm (x + 3), kalan 2 ise P(x) nedir?",
      "c": [
        "x² + 2x − 1",
        "x² + 2x − 3",
        "x² − 2x − 1"
      ],
      "a": "P(x) = (x − 1)(x + 3) + 2 = x² + 2x − 3 + 2"
    },
    {
      "ders": "2.4.3",
      "s": "Bölünen P(x), bölen Q(x), bölüm B(x), kalan K(x) ise bölme eşitliği hangisidir?",
      "c": [
        "P(x) = Q(x) · B(x) + K(x)",
        "P(x) = Q(x) · K(x) + B(x)",
        "Q(x) = P(x) · B(x) + K(x)"
      ],
      "a": "Bölünen = bölen · bölüm + kalan"
    },
    {
      "ders": "2.4.3",
      "s": "P(x), Q(x)'e tam bölünüyorsa kalan nedir?",
      "c": [
        "0",
        "1",
        "Q(x)"
      ],
      "a": "Tam bölünme: P(x) = Q(x) · B(x), kalan 0."
    },
    {
      "ders": "2.4.3",
      "s": "7. dereceden bir polinom Q(x)'e bölündüğünde bölüm 4. dereceden ise der[Q(x)] kaçtır?",
      "c": [
        "3",
        "11",
        "4"
      ],
      "a": "7 = der[Q(x)] + 4 ⇒ der[Q(x)] = 3"
    },
    {
      "ders": "2.4.3",
      "s": "P(x) = (x − 2)(x² + 1) + 5 olduğuna göre P(x)'in (x − 2) ile bölümünden kalan nedir?",
      "c": [
        "5",
        "x² + 1",
        "0"
      ],
      "a": "Bölme eşitliğinde bölen x − 2, bölüm x² + 1, kalan 5."
    },
    {
      "ders": "2.4.3",
      "s": "x² + ax + b polinomunun (x + 1) ile bölümünden bölüm (x + 2), kalan 3 ise b kaçtır?",
      "c": [
        "5",
        "2",
        "3"
      ],
      "a": "(x + 1)(x + 2) + 3 = x² + 3x + 5 ⇒ b = 5"
    }
  ],
  "yks-polinom-5": [
    {
      "ders": "2.5.1",
      "s": "P(x) = x² + 3x − 2 polinomunun x − 1 ile bölümünden kalan kaçtır?",
      "c": [
        "2",
        "−4",
        "−2"
      ],
      "a": "x − 1 = 0 ⇒ x = 1: P(1) = 1 + 3 − 2 = 2"
    },
    {
      "ders": "2.5.1",
      "s": "P(x) polinomunun x + 3 ile bölümünden kalan hangisine eşittir?",
      "c": [
        "P(−3)",
        "P(3)",
        "P(0)"
      ],
      "a": "x + 3 = 0 ⇒ x = −3; kalan P(−3)'tür."
    },
    {
      "ders": "2.5.1",
      "s": "P(x) polinomunun 3x − 2 ile bölümünden kalan hangisine eşittir?",
      "c": [
        "P(2/3)",
        "P(−2/3)",
        "P(3/2)"
      ],
      "a": "3x − 2 = 0 ⇒ x = 2/3; kalan P(2/3)'tür."
    },
    {
      "ders": "2.5.1",
      "s": "P(x) = 2x³ − x + 4 polinomunun x + 1 ile bölümünden kalan kaçtır?",
      "c": [
        "3",
        "5",
        "1"
      ],
      "a": "x = −1: P(−1) = −2 + 1 + 4 = 3"
    },
    {
      "ders": "2.5.1",
      "s": "Bir polinomun x − 5 ile bölümünden kalan için hangisi doğrudur?",
      "c": [
        "Sabit bir sayıdır",
        "Birinci dereceden bir polinomdur",
        "Her zaman 5'tir"
      ],
      "a": "Bölen birinci dereceden olduğu için kalanın derecesi 0'dır: kalan sabit bir sayıdır."
    },
    {
      "ders": "2.5.1",
      "s": "P(x) = x² + kx + 1 polinomunun x − 2 ile bölümünden kalan 9 olduğuna göre k kaçtır?",
      "c": [
        "2",
        "4",
        "−2"
      ],
      "a": "P(2) = 9: 4 + 2k + 1 = 9 ⇒ 2k = 4 ⇒ k = 2"
    },
    {
      "ders": "2.5.1",
      "s": "P(x) = x³ − mx + 6 polinomu x − 2 ile tam bölünebildiğine göre m kaçtır?",
      "c": [
        "7",
        "−7",
        "3"
      ],
      "a": "P(2) = 0: 8 − 2m + 6 = 0 ⇒ m = 7"
    },
    {
      "ders": "2.5.1",
      "s": "P(x) = 4x² + 2x − 1 polinomunun 2x + 1 ile bölümünden kalan kaçtır?",
      "c": [
        "−1",
        "1",
        "−2"
      ],
      "a": "x = −1/2: 4 · 1/4 − 1 − 1 = −1"
    },
    {
      "ders": "2.5.2",
      "s": "P(x + 4) polinomunun x − 1 ile bölümünden kalan hangisine eşittir?",
      "c": [
        "P(5)",
        "P(1)",
        "P(3)"
      ],
      "a": "x = 1 bölünene yazılır: P(1 + 4) = P(5)"
    },
    {
      "ders": "2.5.2",
      "s": "P(2x − 1) polinomunun x − 3 ile bölümünden kalan hangisine eşittir?",
      "c": [
        "P(5)",
        "P(3)",
        "P(2)"
      ],
      "a": "x = 3 bölünene yazılır: P(2 · 3 − 1) = P(5)"
    },
    {
      "ders": "2.5.2",
      "s": "P(x²) polinomunun x + 2 ile bölümünden kalan hangisine eşittir?",
      "c": [
        "P(4)",
        "P(−4)",
        "P(−2)"
      ],
      "a": "x = −2 yazılır: P((−2)²) = P(4)"
    },
    {
      "ders": "2.5.2",
      "s": "P(x) = x² + 1 olduğuna göre P(x − 2) polinomunun x − 5 ile bölümünden kalan kaçtır?",
      "c": [
        "10",
        "26",
        "5"
      ],
      "a": "x = 5: P(5 − 2) = P(3) = 9 + 1 = 10"
    },
    {
      "ders": "2.5.2",
      "s": "P(2) = 6 olduğuna göre x · P(x) ifadesinin x − 2 ile bölümünden kalan kaçtır?",
      "c": [
        "12",
        "6",
        "8"
      ],
      "a": "x = 2 her yere yazılır: 2 · P(2) = 2 · 6 = 12"
    },
    {
      "ders": "2.5.2",
      "s": "P(x) polinomunun x − 3 ile bölümünden kalan 4 olduğuna göre P(x + 1) polinomunun x − 2 ile bölümünden kalan kaçtır?",
      "c": [
        "4",
        "3",
        "5"
      ],
      "a": "P(3) = 4. x = 2: P(2 + 1) = P(3) = 4"
    },
    {
      "ders": "2.5.2",
      "s": "P(x) polinomunun x − 1 ile bölümünden kalan 3 olduğuna göre (x + 4) · P(x) − 1 ifadesinin x − 1 ile bölümünden kalan kaçtır?",
      "c": [
        "14",
        "15",
        "11"
      ],
      "a": "P(1) = 3. x = 1: (1 + 4) · 3 − 1 = 14"
    },
    {
      "ders": "2.5.2",
      "s": "P(3x) polinomunun x − 1 ile bölümünden kalan 5 olduğuna göre P(x) polinomunun x − 3 ile bölümünden kalan kaçtır?",
      "c": [
        "5",
        "15",
        "5/3"
      ],
      "a": "x = 1: P(3 · 1) = P(3) = 5; P(x)'in x − 3 ile kalanı da P(3) = 5"
    },
    {
      "ders": "2.5.3",
      "s": "Bir polinomun x² − 9 ile bölümünden kalanın derecesi en çok kaçtır?",
      "c": [
        "1",
        "2",
        "0"
      ],
      "a": "Kalanın derecesi bölenin derecesinden (2) küçüktür: en çok 1."
    },
    {
      "ders": "2.5.3",
      "s": "Bir polinomun x³ + 2x ile bölümünden kalan en genel hâliyle nasıl yazılır?",
      "c": [
        "ax² + bx + c",
        "ax + b",
        "ax³ + bx² + cx + d"
      ],
      "a": "Bölen 3. dereceden; kalan en çok 2. derecedendir."
    },
    {
      "ders": "2.5.3",
      "s": "P(x)'in x² − 3 ile bölümünden kalan bulunurken x³ terimi yerine ne yazılır?",
      "c": [
        "3x",
        "3",
        "9x"
      ],
      "a": "x² = 3 ⇒ x³ = x² · x = 3x"
    },
    {
      "ders": "2.5.3",
      "s": "P(x)'in x² − 2 ile bölümünden kalan bulunurken x⁴ terimi yerine ne yazılır?",
      "c": [
        "4",
        "2",
        "4x"
      ],
      "a": "x² = 2 ⇒ x⁴ = x² · x² = 2 · 2 = 4"
    },
    {
      "ders": "2.5.3",
      "s": "x⁴ − 2x³ + 5x² + 3x − 1 polinomunun x² ile bölümünden kalan nedir?",
      "c": [
        "3x − 1",
        "5x² + 3x − 1",
        "−1"
      ],
      "a": "x² = 0: x² ve daha büyük üslü terimler sıfırlanır; 3x − 1 kalır."
    },
    {
      "ders": "2.5.3",
      "s": "P(x)'in x² − 1 ile bölümünden kalan ax + b olduğuna göre P(1) neye eşittir?",
      "c": [
        "a + b",
        "−a + b",
        "b"
      ],
      "a": "x = 1 yazılınca bölümlü kısım gider: P(1) = a + b"
    },
    {
      "ders": "2.5.3",
      "s": "P(x)'in x² + 1 ile bölümünden kalan bulunurken x² yerine hangisi yazılır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "x² + 1 = 0 ⇒ x² = −1"
    },
    {
      "ders": "2.5.3",
      "s": "P(x) = x³ + x polinomunun x² − 4 ile bölümünden kalan nedir?",
      "c": [
        "5x",
        "x + 4",
        "4x"
      ],
      "a": "x² = 4 ⇒ x³ = 4x; 4x + x = 5x"
    }
  ],
  "yks-polinom-6": [
    {
      "ders": "2.6.1",
      "s": "P(3) = 0 olduğuna göre hangisi P(x)'in bir çarpanıdır?",
      "c": [
        "x − 3",
        "x + 3",
        "3x"
      ],
      "a": "Çarpan teoremi: P(a) = 0 ⇔ x − a bir çarpandır."
    },
    {
      "ders": "2.6.1",
      "s": "x + 4, P(x)'in bir çarpanı olduğuna göre hangisi P(x)'in bir köküdür?",
      "c": [
        "−4",
        "4",
        "1/4"
      ],
      "a": "x + 4 = 0 ⇒ x = −4"
    },
    {
      "ders": "2.6.1",
      "s": "2x − 5 çarpanının kökü kaçtır?",
      "c": [
        "5/2",
        "−5/2",
        "2/5"
      ],
      "a": "2x − 5 = 0 ⇒ x = 5/2"
    },
    {
      "ders": "2.6.1",
      "s": "P(x) = x² − 5x + 6 polinomunun çarpanı hangisidir?",
      "c": [
        "x − 2",
        "x + 2",
        "x + 3"
      ],
      "a": "P(2) = 4 − 10 + 6 = 0; x − 2 bir çarpandır."
    },
    {
      "ders": "2.6.1",
      "s": "P(x) = x² + ax − 8 polinomunun bir çarpanı x − 2 olduğuna göre a kaçtır?",
      "c": [
        "2",
        "−2",
        "4"
      ],
      "a": "P(2) = 0: 4 + 2a − 8 = 0 ⇒ a = 2"
    },
    {
      "ders": "2.6.1",
      "s": "Kökleri 1 ve −3, baş katsayısı 2 olan ikinci dereceden polinom hangisidir?",
      "c": [
        "2(x − 1)(x + 3)",
        "2(x + 1)(x − 3)",
        "(x − 1)(x + 3)"
      ],
      "a": "Çarpanlar x − 1 ve x + 3; önüne baş katsayı 2 yazılır."
    },
    {
      "ders": "2.6.1",
      "s": "P(x) = (x − 4)² · (x + 1) polinomunda 4 sayısı için hangisi doğrudur?",
      "c": [
        "İki katlı köktür",
        "Tek katlı köktür",
        "Kök değildir"
      ],
      "a": "x − 4 çarpanı iki kez var: 4 iki katlı köktür."
    },
    {
      "ders": "2.6.1",
      "s": "Baş katsayısı 1, kökleri −1, 2 ve 3 olan üçüncü dereceden P(x) için P(0) kaçtır?",
      "c": [
        "6",
        "−6",
        "0"
      ],
      "a": "P(x) = (x + 1)(x − 2)(x − 3) ⇒ P(0) = 1 · (−2) · (−3) = 6"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = x² − 7x + 10 polinomunun kökler toplamı kaçtır?",
      "c": [
        "7",
        "−7",
        "10"
      ],
      "a": "x₁ + x₂ = −b/a = −(−7)/1 = 7"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = 3x² − 9x + 6 polinomunun kökler çarpımı kaçtır?",
      "c": [
        "2",
        "6",
        "3"
      ],
      "a": "x₁ · x₂ = c/a = 6/3 = 2"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = x² − 9 polinomunun kökler toplamı kaçtır?",
      "c": [
        "0",
        "9",
        "−9"
      ],
      "a": "b = 0 ⇒ x₁ + x₂ = −0/1 = 0"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = 2x² + 5x polinomunun kökler çarpımı kaçtır?",
      "c": [
        "0",
        "5/2",
        "−5/2"
      ],
      "a": "c = 0 ⇒ x₁ · x₂ = 0/2 = 0"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = x³ − 4x² + x + 6 polinomunun kökler toplamı kaçtır?",
      "c": [
        "4",
        "−4",
        "6"
      ],
      "a": "x₁ + x₂ + x₃ = −b/a = −(−4)/1 = 4"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = x³ − 2x² − 5x + 6 polinomunun kökler çarpımı kaçtır?",
      "c": [
        "−6",
        "6",
        "−5"
      ],
      "a": "x₁ · x₂ · x₃ = −d/a = −6/1 = −6"
    },
    {
      "ders": "2.6.2",
      "s": "P(x) = 2x³ + 4x² − 6x + 1 polinomunun köklerinin ikişerli çarpımlarının toplamı kaçtır?",
      "c": [
        "−3",
        "3",
        "−6"
      ],
      "a": "x₁x₂ + x₁x₃ + x₂x₃ = c/a = −6/2 = −3"
    },
    {
      "ders": "2.6.2",
      "s": "Üçüncü dereceden P(x) polinomunun kökler toplamı 9 olduğuna göre P(x − 2) polinomunun kökler toplamı kaçtır?",
      "c": [
        "15",
        "11",
        "3"
      ],
      "a": "Her kök 2 artar: 9 + 3 · 2 = 15"
    }
  ]
};
  var dy = {
  "yks-polinom-1": [
    [
      "2.1.1",
      "Sıfır polinomunun derecesi 0'dır.",
      false,
      "Sıfır polinomunun derecesi tanımsızdır; derecesi 0 olan sabit polinomdur."
    ],
    [
      "2.1.1",
      "√3 · x² − x ifadesi bir polinomdur.",
      true
    ],
    [
      "2.1.1",
      "Baş katsayı, polinomda ilk yazılan terimin katsayısıdır.",
      false,
      "Baş katsayı, derecesi en büyük terimin katsayısıdır."
    ],
    [
      "2.1.1",
      "P(x) = x⁵ + 2x polinomunun sabit terimi 0'dır.",
      true
    ],
    [
      "2.1.1",
      "x² + x⁻¹ ifadesi bir polinomdur.",
      false,
      "x⁻¹'de üs negatif; ifade polinom değildir."
    ],
    [
      "2.1.2",
      "Her polinom bir fonksiyondur.",
      true
    ],
    [
      "2.1.2",
      "Her fonksiyon bir polinomdur.",
      false,
      "Örneğin f(x) = 1/x bir fonksiyondur ama polinom değildir."
    ],
    [
      "2.1.2",
      "f(x) = |x| bir polinom fonksiyonudur.",
      false,
      "|x|, x'in kuvvetleriyle tek bir kural olarak yazılamaz; polinom değildir."
    ],
    [
      "2.1.2",
      "P(x) = x birim fonksiyonudur ve derecesi 1'dir.",
      true
    ],
    [
      "2.1.2",
      "Sıfır polinomu P(x) = 0 bir sabit fonksiyondur.",
      true
    ],
    [
      "2.1.3",
      "P(x) = x² ise P(−3) = 9'dur.",
      true
    ],
    [
      "2.1.3",
      "P(2x + 1) = x² verilmişse P(5)'i bulmak için sağ taraftaki x yerine 5 yazılır.",
      false,
      "Önce ön görüntüler eşitlenir: 2x + 1 = 5 ⇒ x = 2; P(5) = 4"
    ],
    [
      "2.1.3",
      "P(x) = 3x − 2 ise P(0) = −2'dir.",
      true
    ],
    [
      "2.1.3",
      "P(x) = x² + x ise P(x + 1) = x² + x + 1'dir.",
      false,
      "(x + 1)² + (x + 1) = x² + 3x + 2"
    ],
    [
      "2.1.3",
      "Polinomun kalıbında bütün kutulara aynı girdi yazılır.",
      true
    ]
  ],
  "yks-polinom-2": [
    [
      "2.2.1",
      "P(x) = 5x³ − 2x + 8 polinomunda P(0) = 8'dir.",
      true
    ],
    [
      "2.2.1",
      "P(2x + 3) polinomunun sabit terimi P(0)'dır.",
      false,
      "x = 0 yazınca kutunun içi 3 olur; sabit terim P(3)'tür."
    ],
    [
      "2.2.1",
      "P(x² + 1) polinomunun sabit terimi P(1)'dir.",
      true
    ],
    [
      "2.2.1",
      "Bir polinomun sabit terimini bulmak için x yerine 1 yazılır.",
      false,
      "x yerine 0 yazılır; x'li bütün terimler sıfırlanır."
    ],
    [
      "2.2.1",
      "P(x) = (x + 2)³ polinomunun sabit terimi 8'dir.",
      true
    ],
    [
      "2.2.2",
      "Sabit terim de katsayılar toplamına girer.",
      true
    ],
    [
      "2.2.2",
      "P(x) = (x − 1)⁵ polinomunun katsayılar toplamı 0'dır.",
      true
    ],
    [
      "2.2.2",
      "P(3x − 1) polinomunun katsayılar toplamı P(1)'dir.",
      false,
      "x = 1 yazınca kutunun içi 3 · 1 − 1 = 2 olur; katsayılar toplamı P(2)'dir."
    ],
    [
      "2.2.2",
      "Sabit terim hariç katsayılar toplamı P(1) + P(0) ile bulunur.",
      false,
      "Sabit terim çıkarılır: P(1) − P(0)"
    ],
    [
      "2.2.2",
      "P(x) = x⁴ − 2x + 7 polinomunun katsayılar toplamı 6'dır.",
      true
    ],
    [
      "2.2.3",
      "(−1)'in çift kuvvetleri 1'e eşittir.",
      true
    ],
    [
      "2.2.3",
      "x yerine −1 yazınca çift dereceli terimlerin işareti değişir.",
      false,
      "Tek dereceli terimlerin işareti değişir; çift dereceliler aynen kalır."
    ],
    [
      "2.2.3",
      "P(1) + P(−1), çift dereceli terimlerin katsayıları toplamının 2 katıdır.",
      true
    ],
    [
      "2.2.3",
      "Sabit terim, tek dereceli terimlerle birlikte sayılır.",
      false,
      "Sabit terimin derecesi 0'dır; 0 çift olduğu için çift dereceli terimlerle sayılır."
    ],
    [
      "2.2.3",
      "P(x) = x³ + x polinomunda P(−1) = −2'dir.",
      true
    ]
  ],
  "yks-polinom-3": [
    [
      "2.3.1",
      "İki polinom eşitse aynı dereceli terimlerinin katsayıları birbirine eşittir.",
      true
    ],
    [
      "2.3.1",
      "ax² + bx + c = 7 eşitliği her x için doğruysa a = 0 ve b = 0'dır.",
      true
    ],
    [
      "2.3.1",
      "P(x) = x³ + 2 polinomunda x'li terimin katsayısı 1'dir.",
      false,
      "x'li terim yoktur; katsayısı 0'dır."
    ],
    [
      "2.3.1",
      "a(x − 1) + b(x + 4) = 3x + 7 eşitliğinde a'yı bulmak için x = 1 yazılır.",
      false,
      "x = 1 yazılınca a yok olur; a için x = −4 yazılır."
    ],
    [
      "2.3.1",
      "Eşitlik her x için doğruysa x yerine istenen herhangi bir sayı yazılabilir.",
      true
    ]
  ],
  "yks-polinom-4": [
    [
      "2.4.1",
      "3x² ile 5x toplanınca 8x³ olur.",
      false,
      "Benzer terim değiller; toplam 3x² + 5x olarak kalır."
    ],
    [
      "2.4.1",
      "der[P(x) · Q(x)] = der[P(x)] + der[Q(x)]'tir.",
      true
    ],
    [
      "2.4.1",
      "Dereceleri eşit iki polinomun toplamının derecesi her zaman bu derecedir.",
      false,
      "Baş terimler birbirini götürebilir; derece düşebilir."
    ],
    [
      "2.4.1",
      "der[P(x)] = 4 ise der[P(3x + 1)] = 4'tür.",
      true
    ],
    [
      "2.4.1",
      "P(x) − Q(x) yazılırken önündeki eksi, Q(x)'in yalnız ilk teriminin işaretini değiştirir.",
      false,
      "Eksi, Q(x)'in bütün terimlerinin işaretini değiştirir."
    ],
    [
      "2.4.2",
      "Bölen ikinci dereceden ise kalan en çok birinci dereceden olabilir.",
      true
    ],
    [
      "2.4.2",
      "Bölmede çarpım, işaretleri değiştirilerek alt alta yazılır ve toplanır.",
      true
    ],
    [
      "2.4.2",
      "(x³ + 1) polinomu bölünürken eksik terimler yazılmadan bölmeye başlanır.",
      false,
      "Eksik terimler 0 katsayıyla yazılır: x³ + 0x² + 0x + 1."
    ],
    [
      "2.4.2",
      "(2x² + 3x − 1) polinomunun (x + 1) ile bölümünde bölümün ilk terimi x'tir.",
      false,
      "2x² ÷ x = 2x; ilk terim 2x'tir."
    ],
    [
      "2.4.2",
      "Bölen (x − 3) ise kalan sabit bir sayıdır.",
      true
    ],
    [
      "2.4.3",
      "Bölme eşitliğinde der[K(x)] < der[Q(x)]'tir.",
      true
    ],
    [
      "2.4.3",
      "der[P(x)] = 6 ve der[Q(x)] = 2 ise bölümün derecesi 3'tür.",
      false,
      "Dereceler çıkarılır: 6 − 2 = 4."
    ],
    [
      "2.4.3",
      "Kalan 0 ise P(x) = Q(x) · B(x) olur ve P(x), Q(x)'e tam bölünür.",
      true
    ],
    [
      "2.4.3",
      "Bölümün derecesi, bölünenin ve bölenin derecelerinin toplamıdır.",
      false,
      "Toplamı değil, farkıdır: der[P(x)] − der[Q(x)]."
    ],
    [
      "2.4.3",
      "Bölen 4. dereceden ise kalan en çok 3. dereceden olabilir.",
      true
    ]
  ],
  "yks-polinom-5": [
    [
      "2.5.1",
      "P(x)'in x − 4 ile bölümünden kalan P(4)'tür.",
      true
    ],
    [
      "2.5.1",
      "P(x)'in x + 2 ile bölümünden kalan P(2)'dir.",
      false,
      "x + 2 = 0 ⇒ x = −2; kalan P(−2)'dir."
    ],
    [
      "2.5.1",
      "Birinci dereceden bir ifadeyle bölmede kalan her zaman sabit bir sayıdır.",
      true
    ],
    [
      "2.5.1",
      "P(x) = x² − 4 polinomunun x − 2 ile bölümünden kalan 0'dır.",
      true
    ],
    [
      "2.5.1",
      "P(x)'in 2x − 6 ile bölümünden kalan P(6)'dır.",
      false,
      "2x − 6 = 0 ⇒ x = 3; kalan P(3)'tür."
    ],
    [
      "2.5.2",
      "P(3x + 1) polinomunun x − 2 ile bölümünden kalan P(7)'dir.",
      true
    ],
    [
      "2.5.2",
      "P(x − 1) polinomunun x + 1 ile bölümünden kalan P(0)'dır.",
      false,
      "x = −1 yazılır: P(−1 − 1) = P(−2)."
    ],
    [
      "2.5.2",
      "P(x)'in x − 4 ile bölümünden kalan 2 ise P(x + 2)'nin x − 2 ile bölümünden kalan da 2'dir.",
      true
    ],
    [
      "2.5.2",
      "P(2) = 3 ise x² · P(x) ifadesinin x − 2 ile bölümünden kalan 3'tür.",
      false,
      "x gördüğümüz her yere 2 yazılır: 2² · 3 = 12."
    ],
    [
      "2.5.2",
      "P(x²) polinomunun x − 3 ile bölümünden kalan P(9)'dur.",
      true
    ],
    [
      "2.5.3",
      "Bölen 2. dereceden ise kalan en çok 1. derecedendir.",
      true
    ],
    [
      "2.5.3",
      "Bir polinomun x² + 5 ile bölümünden kalan 3x² olabilir.",
      false,
      "Kalanın derecesi bölenin derecesinden (2) küçük olmalıdır."
    ],
    [
      "2.5.3",
      "x² − 4 ile bölmede kalanı bulmak için x = 2 ve x = −2 değerleri kullanılır.",
      true
    ],
    [
      "2.5.3",
      "x² − 5 ile bölmede x⁴ yerine 25 yazılır.",
      true
    ],
    [
      "2.5.3",
      "P(x)'in x³ ile bölümünden kalan, P(x)'in yalnız sabit terimidir.",
      false,
      "Kalan, derecesi 3'ten küçük terimlerin (x², x ve sabit terim) toplamıdır."
    ]
  ],
  "yks-polinom-6": [
    [
      "2.6.1",
      "P(a) = 0 ise x − a, P(x)'in bir çarpanıdır.",
      true
    ],
    [
      "2.6.1",
      "x + 5, P(x)'in bir çarpanı ise P(5) = 0'dır.",
      false,
      "x + 5 = 0 ⇒ x = −5; P(−5) = 0'dır."
    ],
    [
      "2.6.1",
      "Kökler, P(x)'in grafiğinin x eksenini kestiği noktaların apsisleridir.",
      true
    ],
    [
      "2.6.1",
      "P(x) = (x − 3)² · (x + 2) polinomunun kökleri 3, 3 ve −2 diye sayılır.",
      true
    ],
    [
      "2.6.1",
      "Kökleri 0 ve 4 olan ikinci dereceden polinomun çarpımlı biçimi a · x · (x + 4)'tür.",
      false,
      "Çarpanlar x − 0 ve x − 4'tür: a · x · (x − 4)."
    ],
    [
      "2.6.2",
      "ax² + bx + c polinomunun kökler toplamı −b/a'dır.",
      true
    ],
    [
      "2.6.2",
      "x² + 3x − 10 polinomunun kökler çarpımı 10'dur.",
      false,
      "Kökler çarpımı c/a = −10/1 = −10'dur."
    ],
    [
      "2.6.2",
      "ax³ + bx² + cx + d polinomunun kökler çarpımı d/a'dır.",
      false,
      "Kökler çarpımı −d/a'dır; üç eksinin çarpımı işareti değiştirir."
    ],
    [
      "2.6.2",
      "P(x)'in kökleri x₁, x₂, x₃ ise P(x − 1)'in kökleri x₁ + 1, x₂ + 1, x₃ + 1'dir.",
      true
    ],
    [
      "2.6.2",
      "Kökler toplamı 6 olan üçüncü dereceden P(x) için P(2x)'in kökler toplamı 12'dir.",
      false,
      "Kökler yarıya iner: 6/2 = 3."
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
