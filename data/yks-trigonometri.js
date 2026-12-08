// Kuzey Kampüs – 📘 Trigonometri kitabının Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-trig-1",
    "ad": "Açı ve Birim Çember",
    "ust": "📘 Trigonometri · 6.1",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.1",
    "baslik": "Trigonometri"
  },
  {
    "id": "yks-trig-2",
    "ad": "Trigonometrik Fonksiyonlar",
    "ust": "📘 Trigonometri · 6.2",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.2"
  },
  {
    "id": "yks-trig-3",
    "ad": "Dik Üçgen ve Özel Açılar",
    "ust": "📘 Trigonometri · 6.3",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.3"
  },
  {
    "id": "yks-trig-4",
    "ad": "Büyük Açılar ve İndirgeme",
    "ust": "📘 Trigonometri · 6.4",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.4"
  },
  {
    "id": "yks-trig-5",
    "ad": "Üçgende Trigonometri",
    "ust": "📘 Trigonometri · 6.5",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.5"
  },
  {
    "id": "yks-trig-6",
    "ad": "Trigonometrik Özdeşlikler",
    "ust": "📘 Trigonometri · 6.6",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.6"
  },
  {
    "id": "yks-trig-7",
    "ad": "Periyot",
    "ust": "📘 Trigonometri · 6.7",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.7"
  },
  {
    "id": "yks-trig-8",
    "ad": "Grafikler",
    "ust": "📘 Trigonometri · 6.8",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.8"
  },
  {
    "id": "yks-trig-9",
    "ad": "Ters Trigonometrik Fonksiyonlar",
    "ust": "📘 Trigonometri · 6.9",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.9"
  },
  {
    "id": "yks-trig-10",
    "ad": "Toplam ve Fark Formülleri",
    "ust": "📘 Trigonometri · 6.10",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.10"
  },
  {
    "id": "yks-trig-11",
    "ad": "İki Kat ve Yarım Açı",
    "ust": "📘 Trigonometri · 6.11",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.11"
  },
  {
    "id": "yks-trig-12",
    "ad": "Trigonometrik Denklemler",
    "ust": "📘 Trigonometri · 6.12",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/trigonometri/6.12"
  }
];
  var sorular = {
  "yks-trig-1": [
    {
      "ders": "6.1.1",
      "s": "120°'lik açının ölçüsü kaç radyandır?",
      "c": [
        "2π/3",
        "3π/4",
        "π/3"
      ],
      "a": "120/180 = R/π ⇒ R = 2π/3."
    },
    {
      "ders": "6.1.1",
      "s": "45°'lik açının ölçüsü kaç radyandır?",
      "c": [
        "π/4",
        "π/2",
        "π/3"
      ],
      "a": "45, 180'in dörtte biri: π/4."
    },
    {
      "ders": "6.1.1",
      "s": "5π/6 radyanlık açının ölçüsü kaç derecedir?",
      "c": [
        "150°",
        "120°",
        "135°"
      ],
      "a": "π yerine 180° yaz: 5 · 180° / 6 = 150°."
    },
    {
      "ders": "6.1.1",
      "s": "4π/3 radyanlık açının ölçüsü kaç derecedir?",
      "c": [
        "240°",
        "220°",
        "270°"
      ],
      "a": "4 · 180° / 3 = 240°."
    },
    {
      "ders": "6.1.1",
      "s": "π/9 radyanlık açının ölçüsü kaç derecedir?",
      "c": [
        "20°",
        "9°",
        "30°"
      ],
      "a": "180° / 9 = 20°."
    },
    {
      "ders": "6.1.1",
      "s": "270°'lik açının ölçüsü kaç radyandır?",
      "c": [
        "3π/2",
        "2π/3",
        "3π/4"
      ],
      "a": "270/180 = 3/2: 3π/2."
    },
    {
      "ders": "6.1.1",
      "s": "3π/5 radyanlık açının ölçüsü kaç derecedir?",
      "c": [
        "108°",
        "120°",
        "100°"
      ],
      "a": "3 · 180° / 5 = 108°."
    },
    {
      "ders": "6.1.1",
      "s": "210°'lik açının ölçüsü kaç radyandır?",
      "c": [
        "7π/6",
        "5π/6",
        "7π/4"
      ],
      "a": "210/180 = 7/6: 7π/6."
    },
    {
      "ders": "6.1.1",
      "s": "Tam açı kaç radyandır?",
      "c": [
        "2π",
        "π",
        "4π"
      ],
      "a": "Çevreye yarıçap 2π kez sığar: tam açı 2π radyan."
    },
    {
      "ders": "6.1.1",
      "s": "1 radyan yaklaşık kaç derecedir?",
      "c": [
        "57,3°",
        "1°",
        "3,14°"
      ],
      "a": "1 radyan = 180°/π ≈ 180°/3,14 ≈ 57,3°."
    },
    {
      "ders": "6.1.1",
      "s": "1° kaç dakikadır?",
      "c": [
        "60′",
        "100′",
        "360′"
      ],
      "a": "1° = 60′ (dakika)."
    },
    {
      "ders": "6.1.1",
      "s": "15° 40′ + 20° 35′ işleminin sonucu kaçtır?",
      "c": [
        "36° 15′",
        "35° 15′",
        "36° 75′"
      ],
      "a": "35° 75′; 75′ = 1° 15′ olduğundan 36° 15′."
    },
    {
      "ders": "6.1.1",
      "s": "50° − 20° 30′ işleminin sonucu kaçtır?",
      "c": [
        "29° 30′",
        "30° 30′",
        "29° 70′"
      ],
      "a": "50° = 49° 60′; 49° 60′ − 20° 30′ = 29° 30′."
    },
    {
      "ders": "6.1.1",
      "s": "m(AÔB) = 65° olduğuna göre m(BÔA) kaç derecedir?",
      "c": [
        "−65°",
        "65°",
        "115°"
      ],
      "a": "Kenarlar yer değiştirince dönüş yönü değişir: −65°."
    },
    {
      "ders": "6.1.1",
      "s": "Saat yönünün tersine dönülerek ölçülen açının yönü nedir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Yönsüz"
      ],
      "a": "Saat yönünün tersi pozitif yöndür."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çemberin merkezi ve yarıçapı nedir?",
      "c": [
        "Merkez orijin, yarıçap 1",
        "Merkez orijin, yarıçap 2",
        "Merkez (1, 0), yarıçap 1"
      ],
      "a": "Merkezi orijin, yarıçapı 1 birim olan çembere birim çember denir."
    },
    {
      "ders": "6.1.2",
      "s": "Aşağıdaki noktalardan hangisi birim çemberin üzerindedir?",
      "c": [
        "(3/5, 4/5)",
        "(1/2, 1/2)",
        "(2/3, 1/3)"
      ],
      "a": "9/25 + 16/25 = 1; ötekilerde x² + y² ≠ 1."
    },
    {
      "ders": "6.1.2",
      "s": "Hangi nokta birim çemberin üzerinde bulunur?",
      "c": [
        "(−5/13, 12/13)",
        "(5/13, 8/13)",
        "(−1/3, 2/3)"
      ],
      "a": "25/169 + 144/169 = 1."
    },
    {
      "ders": "6.1.2",
      "s": "P(−0,6; k) noktası birim çemberin üzerinde ve 2. bölgede ise k kaçtır?",
      "c": [
        "0,8",
        "−0,8",
        "0,4"
      ],
      "a": "k² = 1 − 0,36 = 0,64; 2. bölgede ordinat pozitif."
    },
    {
      "ders": "6.1.2",
      "s": "P(k, −1/2) noktası birim çemberin üzerinde ve 4. bölgede ise k kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "1/2"
      ],
      "a": "k² = 1 − 1/4 = 3/4; 4. bölgede apsis pozitif."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çemberin 4. bölgesindeki bir noktanın apsisi 0,8'dir. Bu noktanın ordinatı kaçtır?",
      "c": [
        "−0,6",
        "0,6",
        "−0,2"
      ],
      "a": "y² = 1 − 0,64 = 0,36; 4. bölgede y < 0."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çember üzerinde 90°'lik açıya karşılık gelen nokta hangisidir?",
      "c": [
        "(0, 1)",
        "(1, 0)",
        "(0, −1)"
      ],
      "a": "y ekseninin pozitif yarısı 90°'dir: (0, 1)."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çember üzerinde 180°'lik açıya karşılık gelen nokta hangisidir?",
      "c": [
        "(−1, 0)",
        "(0, −1)",
        "(1, 0)"
      ],
      "a": "x ekseninin negatif yarısı 180°'dir: (−1, 0)."
    },
    {
      "ders": "6.1.2",
      "s": "Apsisi negatif, ordinatı pozitif olan nokta hangi bölgededir?",
      "c": [
        "2. bölge",
        "3. bölge",
        "4. bölge"
      ],
      "a": "2. bölgede x < 0, y > 0."
    },
    {
      "ders": "6.1.2",
      "s": "3. bölgedeki bir noktanın apsis ve ordinatının işaretleri nedir?",
      "c": [
        "x < 0, y < 0",
        "x > 0, y < 0",
        "x < 0, y > 0"
      ],
      "a": "3. bölgede iki koordinat da negatiftir."
    },
    {
      "ders": "6.1.2",
      "s": "P(a, b) birim çemberin üzerinde ise a² + b² kaçtır?",
      "c": [
        "1",
        "0",
        "2"
      ],
      "a": "Birim çemberin üstündeki her noktada x² + y² = 1."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çember üzerinde apsisi 0 olan noktalar hangileridir?",
      "c": [
        "(0, 1) ve (0, −1)",
        "(1, 0) ve (−1, 0)",
        "Yalnız (0, 1)"
      ],
      "a": "x = 0 ise y² = 1, y = ±1."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çember üzerindeki bir noktanın ordinatı en çok kaç olabilir?",
      "c": [
        "1",
        "2",
        "π"
      ],
      "a": "−1 ≤ y ≤ 1; en yüksek nokta (0, 1)."
    },
    {
      "ders": "6.1.2",
      "s": "Birim çemberde açılar hangi noktadan başlayarak ölçülür?",
      "c": [
        "A(1, 0)",
        "B(0, 1)",
        "O(0, 0)"
      ],
      "a": "Başlangıç kenarı x ekseninin pozitif yarısıdır; açılar A(1, 0)'dan ölçülür."
    },
    {
      "ders": "6.1.3",
      "s": "750°'lik açının esas ölçüsü kaç derecedir?",
      "c": [
        "30°",
        "390°",
        "330°"
      ],
      "a": "750° = 2 · 360° + 30°."
    },
    {
      "ders": "6.1.3",
      "s": "1500°'lik açının esas ölçüsü kaç derecedir?",
      "c": [
        "60°",
        "300°",
        "140°"
      ],
      "a": "1500° = 4 · 360° + 60°."
    },
    {
      "ders": "6.1.3",
      "s": "−60°'lik açının esas ölçüsü kaç derecedir?",
      "c": [
        "300°",
        "60°",
        "240°"
      ],
      "a": "−60° + 360° = 300°."
    },
    {
      "ders": "6.1.3",
      "s": "−420°'lik açının esas ölçüsü kaç derecedir?",
      "c": [
        "300°",
        "60°",
        "120°"
      ],
      "a": "−420° + 2 · 360° = 300°."
    },
    {
      "ders": "6.1.3",
      "s": "−800°'lik açının esas ölçüsü kaç derecedir?",
      "c": [
        "280°",
        "80°",
        "100°"
      ],
      "a": "−800° + 3 · 360° = 280°."
    },
    {
      "ders": "6.1.3",
      "s": "1110°'lik açının esas ölçüsü kaç derecedir?",
      "c": [
        "30°",
        "300°",
        "210°"
      ],
      "a": "1110° = 3 · 360° + 30°."
    },
    {
      "ders": "6.1.3",
      "s": "13π/6 radyanlık açının esas ölçüsü kaç radyandır?",
      "c": [
        "π/6",
        "11π/6",
        "7π/6"
      ],
      "a": "2π = 12π/6; 13 − 12 = 1."
    },
    {
      "ders": "6.1.3",
      "s": "−π/4 radyanlık açının esas ölçüsü kaç radyandır?",
      "c": [
        "7π/4",
        "π/4",
        "3π/4"
      ],
      "a": "−π/4 + 2π = 7π/4."
    },
    {
      "ders": "6.1.3",
      "s": "19π/3 radyanlık açının esas ölçüsü kaç radyandır?",
      "c": [
        "π/3",
        "2π/3",
        "5π/3"
      ],
      "a": "2π = 6π/3; 19 − 18 = 1."
    },
    {
      "ders": "6.1.3",
      "s": "−7π/2 radyanlık açının esas ölçüsü kaç radyandır?",
      "c": [
        "π/2",
        "3π/2",
        "π"
      ],
      "a": "−7π/2 + 4π = π/2."
    },
    {
      "ders": "6.1.3",
      "s": "40° + 13 · 180° ölçülü açının esas ölçüsü kaç derecedir?",
      "c": [
        "220°",
        "40°",
        "140°"
      ],
      "a": "13 tek: 12 · 180° tam tur atılır, 40° + 180° = 220°."
    },
    {
      "ders": "6.1.3",
      "s": "100° + 8 · 180° ölçülü açının esas ölçüsü kaç derecedir?",
      "c": [
        "100°",
        "280°",
        "80°"
      ],
      "a": "8 çift: 8 · 180° = 4 tam tur, atılır."
    },
    {
      "ders": "6.1.3",
      "s": "π/7 + 9π radyanlık açının esas ölçüsü kaç radyandır?",
      "c": [
        "8π/7",
        "π/7",
        "6π/7"
      ],
      "a": "9π = 8π + π; π/7 + π = 8π/7."
    },
    {
      "ders": "6.1.3",
      "s": "Aşağıdaki açılardan hangisinin esas ölçüsü 45°'dir?",
      "c": [
        "405°",
        "−45°",
        "225°"
      ],
      "a": "405° = 360° + 45°; −45°'nin esas ölçüsü 315°, 225° ise 45° + 180°."
    }
  ],
  "yks-trig-2": [
    {
      "ders": "6.2.1",
      "s": "sin 170° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "170° 2. bölgede; sin için üst yarı (1. ve 2. bölge) pozitif."
    },
    {
      "ders": "6.2.1",
      "s": "sin 250° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "250° 3. bölgede; sin için üst yarı (1. ve 2. bölge) pozitif."
    },
    {
      "ders": "6.2.1",
      "s": "sin(−40°) pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "−40° + 360° = 320°: 320° 4. bölgede; sin için üst yarı (1. ve 2. bölge) pozitif."
    },
    {
      "ders": "6.2.2",
      "s": "cos 100° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "100° 2. bölgede; cos için sağ yarı (1. ve 4. bölge) pozitif."
    },
    {
      "ders": "6.2.2",
      "s": "cos 320° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "320° 4. bölgede; cos için sağ yarı (1. ve 4. bölge) pozitif."
    },
    {
      "ders": "6.2.2",
      "s": "cos(−130°) pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "−130° + 360° = 230°: 230° 3. bölgede; cos için sağ yarı (1. ve 4. bölge) pozitif."
    },
    {
      "ders": "6.2.3",
      "s": "tan 160° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "160° 2. bölgede; tan için 1. ve 3. bölge pozitif."
    },
    {
      "ders": "6.2.3",
      "s": "tan 230° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "230° 3. bölgede; tan için 1. ve 3. bölge pozitif."
    },
    {
      "ders": "6.2.3",
      "s": "tan(−20°) pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "−20° + 360° = 340°: 340° 4. bölgede; tan için 1. ve 3. bölge pozitif."
    },
    {
      "ders": "6.2.4",
      "s": "cot 110° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "110° 2. bölgede; cot için 1. ve 3. bölge pozitif."
    },
    {
      "ders": "6.2.4",
      "s": "cot 250° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "250° 3. bölgede; cot için 1. ve 3. bölge pozitif."
    },
    {
      "ders": "6.2.4",
      "s": "cot(−60°) pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "−60° + 360° = 300°: 300° 4. bölgede; cot için 1. ve 3. bölge pozitif."
    },
    {
      "ders": "6.2.1",
      "s": "3 sin x + 2 ifadesinin en büyük değeri kaçtır?",
      "c": [
        "5",
        "3",
        "1"
      ],
      "a": "sin x = 1 iken 3 + 2 = 5."
    },
    {
      "ders": "6.2.1",
      "s": "2 sin x − 1 ifadesinin en küçük değeri kaçtır?",
      "c": [
        "−3",
        "−1",
        "1"
      ],
      "a": "sin x = −1 iken −2 − 1 = −3."
    },
    {
      "ders": "6.2.1",
      "s": "5 − 2 sin x ifadesinin en küçük değeri kaçtır?",
      "c": [
        "3",
        "5",
        "7"
      ],
      "a": "sin x = 1 iken 5 − 2 = 3."
    },
    {
      "ders": "6.2.1",
      "s": "sin²x + 4 ifadesinin en küçük değeri kaçtır?",
      "c": [
        "4",
        "3",
        "5"
      ],
      "a": "0 ≤ sin²x ≤ 1; en küçük değer 0 + 4 = 4."
    },
    {
      "ders": "6.2.1",
      "s": "−3 sin x ifadesinin en büyük değeri kaçtır?",
      "c": [
        "3",
        "−3",
        "1"
      ],
      "a": "Negatifle çarpınca yön değişir: −3 ≤ −3 sin x ≤ 3."
    },
    {
      "ders": "6.2.1",
      "s": "4 sin x ifadesi kaç farklı tam sayı değeri alabilir?",
      "c": [
        "9",
        "8",
        "4"
      ],
      "a": "−4 ≤ 4 sin x ≤ 4: −4'ten 4'e 9 tam sayı."
    },
    {
      "ders": "6.2.1",
      "s": "sin 70° aşağıdakilerden hangisine eşittir?",
      "c": [
        "sin 110°",
        "sin 250°",
        "sin 20°"
      ],
      "a": "Kelebek: 70° ile 180° − 70° = 110° aynı yükseklikte."
    },
    {
      "ders": "6.2.1",
      "s": "sin 200° hangi ifadeye eşittir?",
      "c": [
        "−sin 20°",
        "sin 20°",
        "−cos 20°"
      ],
      "a": "200° = 180° + 20°, alt kanat: −sin 20°."
    },
    {
      "ders": "6.2.1",
      "s": "Sinüsün pozitif olduğu bölgeler hangileridir?",
      "c": [
        "1. ve 2. bölge",
        "1. ve 4. bölge",
        "2. ve 3. bölge"
      ],
      "a": "Sinüs ordinattır; x ekseninin üstünde pozitiftir."
    },
    {
      "ders": "6.2.1",
      "s": "sin 40°, sin 80° ve sin 140° değerlerinden en büyüğü hangisidir?",
      "c": [
        "sin 80°",
        "sin 140°",
        "sin 40°"
      ],
      "a": "sin 140° = sin 40°; 1. bölgede açı büyüdükçe sinüs artar."
    },
    {
      "ders": "6.2.1",
      "s": "sin 90° + sin 270° işleminin sonucu kaçtır?",
      "c": [
        "0",
        "2",
        "−2"
      ],
      "a": "1 + (−1) = 0."
    },
    {
      "ders": "6.2.2",
      "s": "Kosinüsün negatif olduğu bölgeler hangileridir?",
      "c": [
        "2. ve 3. bölge",
        "3. ve 4. bölge",
        "1. ve 4. bölge"
      ],
      "a": "Kosinüs apsistir; y ekseninin solunda negatiftir."
    },
    {
      "ders": "6.2.2",
      "s": "2 cos x + 3 ifadesinin en küçük değeri kaçtır?",
      "c": [
        "1",
        "3",
        "5"
      ],
      "a": "cos x = −1 iken −2 + 3 = 1."
    },
    {
      "ders": "6.2.2",
      "s": "4 − 3 cos x ifadesinin en büyük değeri kaçtır?",
      "c": [
        "7",
        "1",
        "4"
      ],
      "a": "cos x = −1 iken 4 + 3 = 7."
    },
    {
      "ders": "6.2.2",
      "s": "cos²x − 1 ifadesinin en büyük değeri kaçtır?",
      "c": [
        "0",
        "−1",
        "1"
      ],
      "a": "0 ≤ cos²x ≤ 1; en büyük 1 − 1 = 0."
    },
    {
      "ders": "6.2.2",
      "s": "3 cos x ifadesi kaç farklı tam sayı değeri alabilir?",
      "c": [
        "7",
        "6",
        "3"
      ],
      "a": "−3 ≤ 3 cos x ≤ 3: 7 tam sayı."
    },
    {
      "ders": "6.2.2",
      "s": "cos 40° aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos 320°",
        "cos 140°",
        "cos 80°"
      ],
      "a": "Papyon: 40° ile 360° − 40° = 320° aynı apsiste."
    },
    {
      "ders": "6.2.2",
      "s": "cos 170° hangi ifadeye eşittir?",
      "c": [
        "−cos 10°",
        "cos 10°",
        "−sin 10°"
      ],
      "a": "170° = 180° − 10°, sol kanat: −cos 10°."
    },
    {
      "ders": "6.2.2",
      "s": "cos²α + sin²α toplamı kaçtır?",
      "c": [
        "1",
        "0",
        "2"
      ],
      "a": "P(cos α, sin α) birim çemberde: x² + y² = 1."
    },
    {
      "ders": "6.2.2",
      "s": "cos 20°, cos 50° ve cos 80° değerlerinden en büyüğü hangisidir?",
      "c": [
        "cos 20°",
        "cos 80°",
        "cos 50°"
      ],
      "a": "1. bölgede açı büyüdükçe kosinüs azalır."
    },
    {
      "ders": "6.2.2",
      "s": "α açısının birim çemberdeki noktası hangisidir?",
      "c": [
        "(cos α, sin α)",
        "(sin α, cos α)",
        "(tan α, 1)"
      ],
      "a": "Apsis cos α, ordinat sin α."
    },
    {
      "ders": "6.2.2",
      "s": "cos 0° + cos 180° işleminin sonucu kaçtır?",
      "c": [
        "0",
        "2",
        "−2"
      ],
      "a": "1 + (−1) = 0."
    },
    {
      "ders": "6.2.3",
      "s": "Tanjant ekseni hangi doğrudur?",
      "c": [
        "x = 1",
        "y = 1",
        "y = x"
      ],
      "a": "x = 1 doğrusu çembere A(1, 0)'da dokunur; tanjant burada okunur."
    },
    {
      "ders": "6.2.3",
      "s": "tan α hangi orana eşittir?",
      "c": [
        "sin α / cos α",
        "cos α / sin α",
        "1 / sin α"
      ],
      "a": "Benzer üçgenlerden tan α / 1 = sin α / cos α."
    },
    {
      "ders": "6.2.3",
      "s": "0° ≤ α < 360° iken tanjantın tanımsız olduğu açılar hangileridir?",
      "c": [
        "90° ve 270°",
        "0° ve 180°",
        "45° ve 225°"
      ],
      "a": "Bu açılarda cos α = 0, bitiş kenarı x = 1'e paraleldir."
    },
    {
      "ders": "6.2.3",
      "s": "tan 200° aşağıdakilerden hangisine eşittir?",
      "c": [
        "tan 20°",
        "tan 160°",
        "tan 70°"
      ],
      "a": "tan(180° + α) = tan α."
    },
    {
      "ders": "6.2.3",
      "s": "Tanjantın pozitif olduğu bölgeler hangileridir?",
      "c": [
        "1. ve 3. bölge",
        "1. ve 2. bölge",
        "2. ve 4. bölge"
      ],
      "a": "sin ve cos aynı işaretli olduğunda bölüm pozitiftir."
    },
    {
      "ders": "6.2.3",
      "s": "tan 10°, tan 50° ve tan 80° değerlerinden en büyüğü hangisidir?",
      "c": [
        "tan 80°",
        "tan 10°",
        "tan 50°"
      ],
      "a": "Bölge içinde açı büyüdükçe tanjant artar."
    },
    {
      "ders": "6.2.3",
      "s": "tan 100° ve tan 170° değerlerinden hangisi büyüktür?",
      "c": [
        "tan 170°",
        "tan 100°",
        "İkisi eşittir"
      ],
      "a": "2. bölgede açı büyüdükçe tanjant artar."
    },
    {
      "ders": "6.2.3",
      "s": "tan 180° − tan 360° işleminin sonucu kaçtır?",
      "c": [
        "0",
        "1",
        "Tanımsız"
      ],
      "a": "tan 180° = 0, tan 360° = 0."
    },
    {
      "ders": "6.2.3",
      "s": "Tanjant fonksiyonu hangi değerleri alabilir?",
      "c": [
        "Bütün reel sayıları",
        "Yalnız −1 ile 1 arasını",
        "Yalnız pozitif sayıları"
      ],
      "a": "Tanjant ekseni iki yönde sonsuza uzanır."
    },
    {
      "ders": "6.2.3",
      "s": "sin α < 0 ve tan α > 0 ise α'nın bitiş kenarı hangi bölgededir?",
      "c": [
        "3. bölge",
        "4. bölge",
        "2. bölge"
      ],
      "a": "sin −: 3. ve 4. bölge; tan +: 1. ve 3. bölge; ortak 3. bölge."
    },
    {
      "ders": "6.2.4",
      "s": "Kotanjant ekseni hangi doğrudur?",
      "c": [
        "y = 1",
        "x = 1",
        "y = −1"
      ],
      "a": "y = 1 doğrusu çembere B(0, 1)'de dokunur; kotanjant burada okunur."
    },
    {
      "ders": "6.2.4",
      "s": "cot α hangi orana eşittir?",
      "c": [
        "cos α / sin α",
        "sin α / cos α",
        "1 / cos α"
      ],
      "a": "Benzer üçgenlerden cot α / 1 = cos α / sin α."
    },
    {
      "ders": "6.2.4",
      "s": "0° ≤ α < 360° iken kotanjantın tanımsız olduğu açılar hangileridir?",
      "c": [
        "0° ve 180°",
        "90° ve 270°",
        "45° ve 135°"
      ],
      "a": "Bu açılarda sin α = 0, bitiş kenarı y = 1'e paraleldir."
    },
    {
      "ders": "6.2.4",
      "s": "tan 40° · cot 40° çarpımı kaçtır?",
      "c": [
        "1",
        "0",
        "−1"
      ],
      "a": "tan α · cot α = 1."
    },
    {
      "ders": "6.2.4",
      "s": "cot 220° aşağıdakilerden hangisine eşittir?",
      "c": [
        "cot 40°",
        "cot 140°",
        "cot 50°"
      ],
      "a": "cot(180° + α) = cot α."
    },
    {
      "ders": "6.2.4",
      "s": "cot 20°, cot 45° ve cot 70° değerlerinden en büyüğü hangisidir?",
      "c": [
        "cot 20°",
        "cot 70°",
        "cot 45°"
      ],
      "a": "1. bölgede açı büyüdükçe kotanjant azalır."
    },
    {
      "ders": "6.2.4",
      "s": "1. bölgede açı büyüdükçe kotanjant nasıl değişir?",
      "c": [
        "Azalır",
        "Artar",
        "Değişmez"
      ],
      "a": "K noktası y = 1 doğrusunda sola kayar."
    },
    {
      "ders": "6.2.4",
      "s": "cot 90° · cot 270° + 1 işleminin sonucu kaçtır?",
      "c": [
        "1",
        "0",
        "Tanımsız"
      ],
      "a": "cot 90° = cot 270° = 0; 0 + 1 = 1."
    },
    {
      "ders": "6.2.4",
      "s": "tan α = 4 ise cot α kaçtır?",
      "c": [
        "1/4",
        "4",
        "−4"
      ],
      "a": "tan α · cot α = 1."
    },
    {
      "ders": "6.2.4",
      "s": "cot α < 0 ve cos α > 0 ise α'nın bitiş kenarı hangi bölgededir?",
      "c": [
        "4. bölge",
        "2. bölge",
        "3. bölge"
      ],
      "a": "cot −: 2. ve 4. bölge; cos +: 1. ve 4. bölge; ortak 4. bölge."
    },
    {
      "ders": "6.2.4",
      "s": "cot 120° ve cot 150° değerlerinden hangisi büyüktür?",
      "c": [
        "cot 120°",
        "cot 150°",
        "İkisi eşittir"
      ],
      "a": "Bölge içinde açı büyüdükçe kotanjant azalır."
    }
  ],
  "yks-trig-3": [
    {
      "ders": "6.3.1",
      "s": "sin 0° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "0° açısının noktası (1, 0): sin 0° = ordinat = 0."
    },
    {
      "ders": "6.3.1",
      "s": "cos 0° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "0° açısının noktası (1, 0): cos 0° = apsis = 1."
    },
    {
      "ders": "6.3.1",
      "s": "tan 0° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "0° açısının noktası (1, 0): tan 0° = 0/1 = 0."
    },
    {
      "ders": "6.3.1",
      "s": "cot 0° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "0° açısının noktası (1, 0): cot 0° = 1/0, tanımsız."
    },
    {
      "ders": "6.3.1",
      "s": "sec 0° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "0° açısının noktası (1, 0): sec 0° = 1/1 = 1."
    },
    {
      "ders": "6.3.1",
      "s": "cosec 0° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "0° açısının noktası (1, 0): cosec 0° = 1/0, tanımsız."
    },
    {
      "ders": "6.3.1",
      "s": "sin 30° kaçtır?",
      "c": [
        "1/2",
        "√3/2",
        "2"
      ],
      "a": "30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; sin = karşı / hipotenüs = 1/2."
    },
    {
      "ders": "6.3.1",
      "s": "cos 30° kaçtır?",
      "c": [
        "√3/2",
        "1/2",
        "2√3/3"
      ],
      "a": "30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; cos = komşu / hipotenüs = √3/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan 30° kaçtır?",
      "c": [
        "√3/3",
        "√3",
        "1"
      ],
      "a": "30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; tan = karşı / komşu = 1/√3 = √3/3."
    },
    {
      "ders": "6.3.1",
      "s": "cot 30° kaçtır?",
      "c": [
        "√3",
        "√3/3",
        "1"
      ],
      "a": "30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; cot = komşu / karşı = √3."
    },
    {
      "ders": "6.3.1",
      "s": "sec 30° kaçtır?",
      "c": [
        "2√3/3",
        "2",
        "√3/2"
      ],
      "a": "sec 30° = 1 / cos 30° = 1 / (√3/2) = 2√3/3."
    },
    {
      "ders": "6.3.1",
      "s": "cosec 30° kaçtır?",
      "c": [
        "2",
        "2√3/3",
        "1/2"
      ],
      "a": "cosec 30° = 1 / sin 30° = 1 / (1/2) = 2."
    },
    {
      "ders": "6.3.1",
      "s": "sin 45° kaçtır?",
      "c": [
        "√2/2",
        "√2",
        "1"
      ],
      "a": "45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; sin = karşı / hipotenüs = 1/√2 = √2/2."
    },
    {
      "ders": "6.3.1",
      "s": "cos 45° kaçtır?",
      "c": [
        "√2/2",
        "√2",
        "1"
      ],
      "a": "45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; cos = komşu / hipotenüs = 1/√2 = √2/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan 45° kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; tan = karşı / komşu = 1."
    },
    {
      "ders": "6.3.1",
      "s": "cot 45° kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; cot = komşu / karşı = 1."
    },
    {
      "ders": "6.3.1",
      "s": "sec 45° kaçtır?",
      "c": [
        "√2",
        "√2/2",
        "1"
      ],
      "a": "sec 45° = 1 / cos 45° = 1 / (√2/2) = √2."
    },
    {
      "ders": "6.3.1",
      "s": "cosec 45° kaçtır?",
      "c": [
        "√2",
        "√2/2",
        "1"
      ],
      "a": "cosec 45° = 1 / sin 45° = 1 / (√2/2) = √2."
    },
    {
      "ders": "6.3.1",
      "s": "sin 60° kaçtır?",
      "c": [
        "√3/2",
        "1/2",
        "2√3/3"
      ],
      "a": "30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; sin = karşı / hipotenüs = √3/2."
    },
    {
      "ders": "6.3.1",
      "s": "cos 60° kaçtır?",
      "c": [
        "1/2",
        "√3/2",
        "2"
      ],
      "a": "30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; cos = komşu / hipotenüs = 1/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan 60° kaçtır?",
      "c": [
        "√3",
        "√3/3",
        "1"
      ],
      "a": "30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; tan = karşı / komşu = √3."
    },
    {
      "ders": "6.3.1",
      "s": "cot 60° kaçtır?",
      "c": [
        "√3/3",
        "√3",
        "1"
      ],
      "a": "30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; cot = komşu / karşı = 1/√3 = √3/3."
    },
    {
      "ders": "6.3.1",
      "s": "sec 60° kaçtır?",
      "c": [
        "2",
        "2√3/3",
        "1/2"
      ],
      "a": "sec 60° = 1 / cos 60° = 1 / (1/2) = 2."
    },
    {
      "ders": "6.3.1",
      "s": "cosec 60° kaçtır?",
      "c": [
        "2√3/3",
        "2",
        "√3/2"
      ],
      "a": "cosec 60° = 1 / sin 60° = 1 / (√3/2) = 2√3/3."
    },
    {
      "ders": "6.3.1",
      "s": "sin 90° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "90° açısının noktası (0, 1): sin 90° = ordinat = 1."
    },
    {
      "ders": "6.3.1",
      "s": "cos 90° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "90° açısının noktası (0, 1): cos 90° = apsis = 0."
    },
    {
      "ders": "6.3.1",
      "s": "tan 90° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "90° açısının noktası (0, 1): tan 90° = 1/0, tanımsız."
    },
    {
      "ders": "6.3.1",
      "s": "cot 90° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "90° açısının noktası (0, 1): cot 90° = 0/1 = 0."
    },
    {
      "ders": "6.3.1",
      "s": "sec 90° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "90° açısının noktası (0, 1): sec 90° = 1/0, tanımsız."
    },
    {
      "ders": "6.3.1",
      "s": "cosec 90° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "90° açısının noktası (0, 1): cosec 90° = 1/1 = 1."
    },
    {
      "ders": "6.3.1",
      "s": "sin π/6 kaçtır?",
      "c": [
        "1/2",
        "√3/2",
        "2"
      ],
      "a": "π/6 = 30°; 30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; sin = karşı / hipotenüs = 1/2."
    },
    {
      "ders": "6.3.1",
      "s": "cos π/6 kaçtır?",
      "c": [
        "√3/2",
        "1/2",
        "2√3/3"
      ],
      "a": "π/6 = 30°; 30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; cos = komşu / hipotenüs = √3/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan π/6 kaçtır?",
      "c": [
        "√3/3",
        "√3",
        "1"
      ],
      "a": "π/6 = 30°; 30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; tan = karşı / komşu = 1/√3 = √3/3."
    },
    {
      "ders": "6.3.1",
      "s": "cot π/6 kaçtır?",
      "c": [
        "√3",
        "√3/3",
        "1"
      ],
      "a": "π/6 = 30°; 30°–60°–90° üçgeninde 30°'nin karşısı 1, komşusu √3, hipotenüs 2; cot = komşu / karşı = √3."
    },
    {
      "ders": "6.3.1",
      "s": "sec π/6 kaçtır?",
      "c": [
        "2√3/3",
        "2",
        "√3/2"
      ],
      "a": "π/6 = 30°; sec 30° = 1 / cos 30° = 1 / (√3/2) = 2√3/3."
    },
    {
      "ders": "6.3.1",
      "s": "cosec π/6 kaçtır?",
      "c": [
        "2",
        "2√3/3",
        "1/2"
      ],
      "a": "π/6 = 30°; cosec 30° = 1 / sin 30° = 1 / (1/2) = 2."
    },
    {
      "ders": "6.3.1",
      "s": "sin π/4 kaçtır?",
      "c": [
        "√2/2",
        "√2",
        "1"
      ],
      "a": "π/4 = 45°; 45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; sin = karşı / hipotenüs = 1/√2 = √2/2."
    },
    {
      "ders": "6.3.1",
      "s": "cos π/4 kaçtır?",
      "c": [
        "√2/2",
        "√2",
        "1"
      ],
      "a": "π/4 = 45°; 45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; cos = komşu / hipotenüs = 1/√2 = √2/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan π/4 kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "π/4 = 45°; 45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; tan = karşı / komşu = 1."
    },
    {
      "ders": "6.3.1",
      "s": "cot π/4 kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "π/4 = 45°; 45°–45°–90° üçgeninde dik kenarlar 1, hipotenüs √2; cot = komşu / karşı = 1."
    },
    {
      "ders": "6.3.1",
      "s": "sec π/4 kaçtır?",
      "c": [
        "√2",
        "√2/2",
        "1"
      ],
      "a": "π/4 = 45°; sec 45° = 1 / cos 45° = 1 / (√2/2) = √2."
    },
    {
      "ders": "6.3.1",
      "s": "cosec π/4 kaçtır?",
      "c": [
        "√2",
        "√2/2",
        "1"
      ],
      "a": "π/4 = 45°; cosec 45° = 1 / sin 45° = 1 / (√2/2) = √2."
    },
    {
      "ders": "6.3.1",
      "s": "sin π/3 kaçtır?",
      "c": [
        "√3/2",
        "1/2",
        "2√3/3"
      ],
      "a": "π/3 = 60°; 30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; sin = karşı / hipotenüs = √3/2."
    },
    {
      "ders": "6.3.1",
      "s": "cos π/3 kaçtır?",
      "c": [
        "1/2",
        "√3/2",
        "2"
      ],
      "a": "π/3 = 60°; 30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; cos = komşu / hipotenüs = 1/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan π/3 kaçtır?",
      "c": [
        "√3",
        "√3/3",
        "1"
      ],
      "a": "π/3 = 60°; 30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; tan = karşı / komşu = √3."
    },
    {
      "ders": "6.3.1",
      "s": "cot π/3 kaçtır?",
      "c": [
        "√3/3",
        "√3",
        "1"
      ],
      "a": "π/3 = 60°; 30°–60°–90° üçgeninde 60°'nin karşısı √3, komşusu 1, hipotenüs 2; cot = komşu / karşı = 1/√3 = √3/3."
    },
    {
      "ders": "6.3.1",
      "s": "sec π/3 kaçtır?",
      "c": [
        "2",
        "2√3/3",
        "1/2"
      ],
      "a": "π/3 = 60°; sec 60° = 1 / cos 60° = 1 / (1/2) = 2."
    },
    {
      "ders": "6.3.1",
      "s": "cosec π/3 kaçtır?",
      "c": [
        "2√3/3",
        "2",
        "√3/2"
      ],
      "a": "π/3 = 60°; cosec 60° = 1 / sin 60° = 1 / (√3/2) = 2√3/3."
    },
    {
      "ders": "6.3.1",
      "s": "sin 20° hangi ifadeye eşittir?",
      "c": [
        "cos 70°",
        "cos 20°",
        "−cos 70°"
      ],
      "a": "20° ile 70° tümlerdir: sin 20° = cos 70°."
    },
    {
      "ders": "6.3.1",
      "s": "tan 35° hangi ifadeye eşittir?",
      "c": [
        "cot 55°",
        "cot 35°",
        "−cot 55°"
      ],
      "a": "35° + 55° = 90°: tümler açılarda tan α = cot(90° − α)."
    },
    {
      "ders": "6.3.1",
      "s": "sec 25° hangi ifadeye eşittir?",
      "c": [
        "cosec 65°",
        "sec 65°",
        "−cosec 65°"
      ],
      "a": "sec 25° = 1/cos 25° = 1/sin 65° = cosec 65°."
    },
    {
      "ders": "6.3.1",
      "s": "tan 35° · tan 55° çarpımı kaçtır?",
      "c": [
        "1",
        "0",
        "2"
      ],
      "a": "tan 55° = cot 35°, tan 35° · cot 35° = 1."
    },
    {
      "ders": "6.3.1",
      "s": "2 · sin 30° + cos 60° işleminin sonucu kaçtır?",
      "c": [
        "3/2",
        "1",
        "2"
      ],
      "a": "2 · 1/2 + 1/2 = 3/2."
    },
    {
      "ders": "6.3.1",
      "s": "tan 45° + cot 45° işleminin sonucu kaçtır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "tan 45° = cot 45° = 1; 1 + 1 = 2."
    },
    {
      "ders": "6.3.1",
      "s": "sin 60° · cos 30° çarpımı kaçtır?",
      "c": [
        "3/4",
        "√3/2",
        "1/2"
      ],
      "a": "√3/2 · √3/2 = 3/4."
    },
    {
      "ders": "6.3.1",
      "s": "tan 60° · tan 30° çarpımı kaçtır?",
      "c": [
        "1",
        "3",
        "√3"
      ],
      "a": "√3 · √3/3 = 3/3 = 1."
    },
    {
      "ders": "6.3.1",
      "s": "sec 60° + cosec 60° işleminin sonucu kaçtır?",
      "c": [
        "2 + 2√3/3",
        "2 + √3/2",
        "1/2 + √3/2"
      ],
      "a": "sec 60° = 1/(1/2) = 2, cosec 60° = 1/(√3/2) = 2√3/3."
    },
    {
      "ders": "6.3.1",
      "s": "sin 45° · cosec 45° çarpımı kaçtır?",
      "c": [
        "1",
        "√2",
        "1/2"
      ],
      "a": "cosec 45° = 1/sin 45° olduğundan çarpım 1'dir."
    },
    {
      "ders": "6.3.1",
      "s": "ABC dik üçgeninde m(B) = 90°, |AB| = 5, |BC| = 12, |AC| = 13 ve m(C) = α ise sec α kaçtır?",
      "c": [
        "13/12",
        "13/5",
        "12/13"
      ],
      "a": "α'nın komşusu 12, hipotenüs 13: sec α = 1/cos α = 13/12."
    },
    {
      "ders": "6.3.1",
      "s": "ABC dik üçgeninde m(B) = 90°, |AB| = 5, |BC| = 12, |AC| = 13 ve m(C) = α ise cosec α kaçtır?",
      "c": [
        "13/5",
        "13/12",
        "5/13"
      ],
      "a": "α'nın karşısı 5, hipotenüs 13: cosec α = 1/sin α = 13/5."
    },
    {
      "ders": "6.3.1",
      "s": "ABC dik üçgeninde m(C) = 90°, |AC| = 8, |BC| = 15, |AB| = 17 ve m(A) = α ise cot α kaçtır?",
      "c": [
        "8/15",
        "15/8",
        "8/17"
      ],
      "a": "A'nın komşusu |AC| = 8, karşısı |BC| = 15: cot α = komşu / karşı = 8/15."
    },
    {
      "ders": "6.3.2",
      "s": "0° < α < 90° ve sin α = 3/5 ise cos α kaçtır?",
      "c": [
        "4/5",
        "3/4",
        "5/3"
      ],
      "a": "Karşı 3, hipotenüs 5 ⇒ komşu 4; cos α = 4/5."
    },
    {
      "ders": "6.3.2",
      "s": "0° < α < 90° ve cos α = 12/13 ise tan α kaçtır?",
      "c": [
        "5/12",
        "12/5",
        "5/13"
      ],
      "a": "Komşu 12, hipotenüs 13 ⇒ karşı 5; tan α = 5/12."
    },
    {
      "ders": "6.3.2",
      "s": "0° < α < 90° ve tan α = 8/15 ise sin α kaçtır?",
      "c": [
        "8/17",
        "15/17",
        "8/15"
      ],
      "a": "Karşı 8, komşu 15 ⇒ hipotenüs 17."
    },
    {
      "ders": "6.3.2",
      "s": "0° < α < 90° ve cot α = 24/7 ise cos α kaçtır?",
      "c": [
        "24/25",
        "7/25",
        "7/24"
      ],
      "a": "Komşu 24, karşı 7 ⇒ hipotenüs 25."
    },
    {
      "ders": "6.3.2",
      "s": "0° < α < 90° ve sin α = 1/3 ise tan α kaçtır?",
      "c": [
        "√2/4",
        "2√2",
        "1/3"
      ],
      "a": "Karşı 1, hipotenüs 3 ⇒ komşu √8 = 2√2; tan α = 1/(2√2) = √2/4."
    },
    {
      "ders": "6.3.2",
      "s": "0° < α < 90° ve cos α = 3/5 ise sec α kaçtır?",
      "c": [
        "5/3",
        "3/5",
        "4/3"
      ],
      "a": "sec α = 1/cos α = 5/3."
    },
    {
      "ders": "6.3.2",
      "s": "Hipotenüsü 12 olan bir dik üçgenin dar açılarından biri 30°'dir. Bu açının karşısındaki dik kenar kaçtır?",
      "c": [
        "6",
        "6√3",
        "12√3"
      ],
      "a": "Karşı = 12 · sin 30° = 6."
    },
    {
      "ders": "6.3.2",
      "s": "Hipotenüsü 20 olan bir dik üçgenin dar açılarından biri 60°'dir. Bu açının komşu dik kenarı kaçtır?",
      "c": [
        "10",
        "10√3",
        "20√3"
      ],
      "a": "Komşu = 20 · cos 60° = 10."
    },
    {
      "ders": "6.3.2",
      "s": "Boyu 8 m olan bir merdiven yerle 30°'lik açı yaparak duvara yaslanmıştır. Üst ucu yerden kaç metre yüksektedir?",
      "c": [
        "4",
        "4√3",
        "8√3"
      ],
      "a": "h = 8 · sin 30° = 4."
    },
    {
      "ders": "6.3.2",
      "s": "Güneş ışınları yerle 45°'lik açı yaparken düşey bir direğin gölgesi 5 m'dir. Direğin boyu kaç metredir?",
      "c": [
        "5",
        "5√2",
        "5√3"
      ],
      "a": "h = gölge · tan 45° = 5."
    },
    {
      "ders": "6.3.2",
      "s": "Güneş ışınları yerle 30°'lik açı yaparken boyu 3 m olan düşey bir direğin gölgesi kaç metredir?",
      "c": [
        "3√3",
        "√3",
        "3"
      ],
      "a": "tan 30° = 3 / gölge ⇒ gölge = 3 / (√3/3) = 3√3."
    },
    {
      "ders": "6.3.2",
      "s": "Birim kareli zeminde bir doğru 3 kare sağa, 4 kare yukarı gidiyor. Doğrunun yatayla yaptığı α açısı için tan α kaçtır?",
      "c": [
        "4/3",
        "3/4",
        "4/5"
      ],
      "a": "Düşey 4 karşı, yatay 3 komşu: tan α = 4/3."
    },
    {
      "ders": "6.3.2",
      "s": "ABC dik üçgeninde m(C) = 90°, |AB| = 10 ve sin A = 4/5 ise |BC| kaçtır?",
      "c": [
        "8",
        "6",
        "12,5"
      ],
      "a": "A'nın karşısı |BC| = 10 · 4/5 = 8."
    },
    {
      "ders": "6.3.2",
      "s": "ABC dik üçgeninde m(B) = 90°, |AB| = 6 ve |BC| = 8 ise cot C kaçtır?",
      "c": [
        "4/3",
        "3/4",
        "3/5"
      ],
      "a": "C'nin komşusu |BC| = 8, karşısı |AB| = 6: cot C = 8/6 = 4/3."
    },
    {
      "ders": "6.3.2",
      "s": "0° < 2α < 90° ve tan 2α = 3/4 ise tan α kaçtır?",
      "c": [
        "1/3",
        "3/8",
        "3/4"
      ],
      "a": "Kenarlar 3, 4, 5; komşuyu 5 uzat: tan α = 3 / (4 + 5) = 1/3."
    },
    {
      "ders": "6.3.3",
      "s": "sin 3π/2 kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "3π/2 = 270°, noktası (0, −1): ordinat −1."
    },
    {
      "ders": "6.3.3",
      "s": "cos π kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "π = 180°, noktası (−1, 0): apsis −1."
    },
    {
      "ders": "6.3.3",
      "s": "tan 2π kaçtır?",
      "c": [
        "0",
        "1",
        "Tanımsız"
      ],
      "a": "2π = 360°, noktası (1, 0): tan = 0/1 = 0."
    },
    {
      "ders": "6.3.3",
      "s": "cot π/2 kaçtır?",
      "c": [
        "0",
        "1",
        "Tanımsız"
      ],
      "a": "π/2 = 90°, noktası (0, 1): cot = 0/1 = 0."
    },
    {
      "ders": "6.3.3",
      "s": "cot π kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "−1"
      ],
      "a": "π = 180°, noktası (−1, 0): cot = −1/0, tanımsız."
    },
    {
      "ders": "6.3.3",
      "s": "tan 3π/2 kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "−1"
      ],
      "a": "3π/2 = 270°, noktası (0, −1): tan = −1/0, tanımsız."
    },
    {
      "ders": "6.3.3",
      "s": "sin(−90°) kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "−90° + 360° = 270°: sin 270° = −1."
    },
    {
      "ders": "6.3.3",
      "s": "cos 450° kaçtır?",
      "c": [
        "0",
        "1",
        "−1"
      ],
      "a": "450° = 360° + 90°: cos 90° = 0."
    },
    {
      "ders": "6.3.3",
      "s": "cos 720° kaçtır?",
      "c": [
        "1",
        "0",
        "−1"
      ],
      "a": "720° = 2 · 360°: cos 0° = 1."
    },
    {
      "ders": "6.3.3",
      "s": "sin 90° + cos 0° işleminin sonucu kaçtır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "1 + 1 = 2."
    },
    {
      "ders": "6.3.3",
      "s": "cos 180° − sin 270° işleminin sonucu kaçtır?",
      "c": [
        "0",
        "−2",
        "2"
      ],
      "a": "−1 − (−1) = 0."
    },
    {
      "ders": "6.3.3",
      "s": "2 · sin 270° + cos 360° işleminin sonucu kaçtır?",
      "c": [
        "−1",
        "3",
        "1"
      ],
      "a": "2 · (−1) + 1 = −1."
    },
    {
      "ders": "6.3.3",
      "s": "sin π/2 · cos 2π işleminin sonucu kaçtır?",
      "c": [
        "1",
        "0",
        "−1"
      ],
      "a": "1 · 1 = 1."
    },
    {
      "ders": "6.3.3",
      "s": "sec π kaçtır?",
      "c": [
        "−1",
        "1",
        "Tanımsız"
      ],
      "a": "sec π = 1 / cos 180° = 1/(−1) = −1."
    },
    {
      "ders": "6.3.3",
      "s": "cosec 3π/2 kaçtır?",
      "c": [
        "−1",
        "1",
        "Tanımsız"
      ],
      "a": "cosec 270° = 1 / sin 270° = 1/(−1) = −1."
    },
    {
      "ders": "6.3.3",
      "s": "−180°'lik açının birim çemberdeki noktası hangisidir?",
      "c": [
        "(−1, 0)",
        "(1, 0)",
        "(0, −1)"
      ],
      "a": "−180° + 360° = 180°: (−1, 0)."
    },
    {
      "ders": "6.3.3",
      "s": "−270°'lik açının birim çemberdeki noktası hangisidir?",
      "c": [
        "(0, 1)",
        "(0, −1)",
        "(−1, 0)"
      ],
      "a": "−270° + 360° = 90°: (0, 1)."
    },
    {
      "ders": "6.3.3",
      "s": "f(x) = cos x + sin 2x olduğuna göre f(π/2) kaçtır?",
      "c": [
        "0",
        "1",
        "2"
      ],
      "a": "cos π/2 + sin π = 0 + 0 = 0."
    }
  ],
  "yks-trig-4": [
    {
      "ders": "6.4.1",
      "s": "sin 120° kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "−1/2"
      ],
      "a": "120° = 180° − 60°, 2. bölgede sin +: sin 120° = sin 60° = √3/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 120° kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "√3/2"
      ],
      "a": "120° = 180° − 60°, 2. bölgede cos −: cos 120° = −cos 60° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 120° kaçtır?",
      "c": [
        "−√3",
        "√3",
        "−√3/3"
      ],
      "a": "120° = 180° − 60°, 2. bölgede tan −: tan 120° = −tan 60° = −√3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 120° kaçtır?",
      "c": [
        "−√3/3",
        "√3/3",
        "−√3"
      ],
      "a": "120° = 180° − 60°, 2. bölgede cot −: cot 120° = −cot 60° = −√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 120° kaçtır?",
      "c": [
        "−2",
        "2",
        "2√3/3"
      ],
      "a": "cos 120° = −1/2 olduğundan sec 120° = 1 / cos 120° = −2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 120° kaçtır?",
      "c": [
        "2√3/3",
        "−2√3/3",
        "−2"
      ],
      "a": "sin 120° = √3/2 olduğundan cosec 120° = 1 / sin 120° = 2√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sin 135° kaçtır?",
      "c": [
        "√2/2",
        "−√2/2",
        "1"
      ],
      "a": "135° = 180° − 45°, 2. bölgede sin +: sin 135° = sin 45° = √2/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 135° kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "135° = 180° − 45°, 2. bölgede cos −: cos 135° = −cos 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 135° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "135° = 180° − 45°, 2. bölgede tan −: tan 135° = −tan 45° = −1."
    },
    {
      "ders": "6.4.1",
      "s": "cot 135° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "135° = 180° − 45°, 2. bölgede cot −: cot 135° = −cot 45° = −1."
    },
    {
      "ders": "6.4.1",
      "s": "sec 135° kaçtır?",
      "c": [
        "−√2",
        "√2",
        "1"
      ],
      "a": "cos 135° = −√2/2 olduğundan sec 135° = 1 / cos 135° = −√2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 135° kaçtır?",
      "c": [
        "√2",
        "−√2",
        "1"
      ],
      "a": "sin 135° = √2/2 olduğundan cosec 135° = 1 / sin 135° = √2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 150° kaçtır?",
      "c": [
        "1/2",
        "−1/2",
        "−√3/2"
      ],
      "a": "150° = 180° − 30°, 2. bölgede sin +: sin 150° = sin 30° = 1/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 150° kaçtır?",
      "c": [
        "−√3/2",
        "√3/2",
        "1/2"
      ],
      "a": "150° = 180° − 30°, 2. bölgede cos −: cos 150° = −cos 30° = −√3/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 150° kaçtır?",
      "c": [
        "−√3/3",
        "√3/3",
        "−√3"
      ],
      "a": "150° = 180° − 30°, 2. bölgede tan −: tan 150° = −tan 30° = −√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 150° kaçtır?",
      "c": [
        "−√3",
        "√3",
        "−√3/3"
      ],
      "a": "150° = 180° − 30°, 2. bölgede cot −: cot 150° = −cot 30° = −√3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 150° kaçtır?",
      "c": [
        "−2√3/3",
        "2√3/3",
        "2"
      ],
      "a": "cos 150° = −√3/2 olduğundan sec 150° = 1 / cos 150° = −2√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 150° kaçtır?",
      "c": [
        "2",
        "−2",
        "−2√3/3"
      ],
      "a": "sin 150° = 1/2 olduğundan cosec 150° = 1 / sin 150° = 2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 180° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "180° açısının noktası (−1, 0): sin 180° = ordinat = 0."
    },
    {
      "ders": "6.4.1",
      "s": "cos 180° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "180° açısının noktası (−1, 0): cos 180° = apsis = −1."
    },
    {
      "ders": "6.4.1",
      "s": "tan 180° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "180° açısının noktası (−1, 0): tan 180° = 0/(−1) = 0."
    },
    {
      "ders": "6.4.1",
      "s": "cot 180° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "180° açısının noktası (−1, 0): cot 180° = −1/0, tanımsız."
    },
    {
      "ders": "6.4.1",
      "s": "sec 180° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "180° açısının noktası (−1, 0): sec 180° = 1/(−1) = −1."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 180° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "180° açısının noktası (−1, 0): cosec 180° = 1/0, tanımsız."
    },
    {
      "ders": "6.4.1",
      "s": "sin 210° kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "−√3/2"
      ],
      "a": "210° = 180° + 30°, 3. bölgede sin −: sin 210° = −sin 30° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 210° kaçtır?",
      "c": [
        "−√3/2",
        "√3/2",
        "−1/2"
      ],
      "a": "210° = 180° + 30°, 3. bölgede cos −: cos 210° = −cos 30° = −√3/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 210° kaçtır?",
      "c": [
        "√3/3",
        "−√3/3",
        "√3"
      ],
      "a": "210° = 180° + 30°, 3. bölgede tan +: tan 210° = tan 30° = √3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 210° kaçtır?",
      "c": [
        "√3",
        "−√3",
        "√3/3"
      ],
      "a": "210° = 180° + 30°, 3. bölgede cot +: cot 210° = cot 30° = √3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 210° kaçtır?",
      "c": [
        "−2√3/3",
        "2√3/3",
        "−2"
      ],
      "a": "cos 210° = −√3/2 olduğundan sec 210° = 1 / cos 210° = −2√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 210° kaçtır?",
      "c": [
        "−2",
        "2",
        "−2√3/3"
      ],
      "a": "sin 210° = −1/2 olduğundan cosec 210° = 1 / sin 210° = −2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 225° kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "225° = 180° + 45°, 3. bölgede sin −: sin 225° = −sin 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 225° kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "225° = 180° + 45°, 3. bölgede cos −: cos 225° = −cos 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 225° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "225° = 180° + 45°, 3. bölgede tan +: tan 225° = tan 45° = 1."
    },
    {
      "ders": "6.4.1",
      "s": "cot 225° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "225° = 180° + 45°, 3. bölgede cot +: cot 225° = cot 45° = 1."
    },
    {
      "ders": "6.4.1",
      "s": "sec 225° kaçtır?",
      "c": [
        "−√2",
        "√2",
        "1"
      ],
      "a": "cos 225° = −√2/2 olduğundan sec 225° = 1 / cos 225° = −√2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 225° kaçtır?",
      "c": [
        "−√2",
        "√2",
        "1"
      ],
      "a": "sin 225° = −√2/2 olduğundan cosec 225° = 1 / sin 225° = −√2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 240° kaçtır?",
      "c": [
        "−√3/2",
        "√3/2",
        "−1/2"
      ],
      "a": "240° = 180° + 60°, 3. bölgede sin −: sin 240° = −sin 60° = −√3/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 240° kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "−√3/2"
      ],
      "a": "240° = 180° + 60°, 3. bölgede cos −: cos 240° = −cos 60° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 240° kaçtır?",
      "c": [
        "√3",
        "−√3",
        "√3/3"
      ],
      "a": "240° = 180° + 60°, 3. bölgede tan +: tan 240° = tan 60° = √3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 240° kaçtır?",
      "c": [
        "√3/3",
        "−√3/3",
        "√3"
      ],
      "a": "240° = 180° + 60°, 3. bölgede cot +: cot 240° = cot 60° = √3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 240° kaçtır?",
      "c": [
        "−2",
        "2",
        "−2√3/3"
      ],
      "a": "cos 240° = −1/2 olduğundan sec 240° = 1 / cos 240° = −2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 240° kaçtır?",
      "c": [
        "−2√3/3",
        "2√3/3",
        "−2"
      ],
      "a": "sin 240° = −√3/2 olduğundan cosec 240° = 1 / sin 240° = −2√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sin 270° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "270° açısının noktası (0, −1): sin 270° = ordinat = −1."
    },
    {
      "ders": "6.4.1",
      "s": "cos 270° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "270° açısının noktası (0, −1): cos 270° = apsis = 0."
    },
    {
      "ders": "6.4.1",
      "s": "tan 270° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "270° açısının noktası (0, −1): tan 270° = −1/0, tanımsız."
    },
    {
      "ders": "6.4.1",
      "s": "cot 270° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "270° açısının noktası (0, −1): cot 270° = 0/(−1) = 0."
    },
    {
      "ders": "6.4.1",
      "s": "sec 270° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "270° açısının noktası (0, −1): sec 270° = 1/0, tanımsız."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 270° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "270° açısının noktası (0, −1): cosec 270° = 1/(−1) = −1."
    },
    {
      "ders": "6.4.1",
      "s": "sin 300° kaçtır?",
      "c": [
        "−√3/2",
        "√3/2",
        "1/2"
      ],
      "a": "300° = 360° − 60°, 4. bölgede sin −: sin 300° = −sin 60° = −√3/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 300° kaçtır?",
      "c": [
        "1/2",
        "−1/2",
        "−√3/2"
      ],
      "a": "300° = 360° − 60°, 4. bölgede cos +: cos 300° = cos 60° = 1/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 300° kaçtır?",
      "c": [
        "−√3",
        "√3",
        "−√3/3"
      ],
      "a": "300° = 360° − 60°, 4. bölgede tan −: tan 300° = −tan 60° = −√3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 300° kaçtır?",
      "c": [
        "−√3/3",
        "√3/3",
        "−√3"
      ],
      "a": "300° = 360° − 60°, 4. bölgede cot −: cot 300° = −cot 60° = −√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 300° kaçtır?",
      "c": [
        "2",
        "−2",
        "−2√3/3"
      ],
      "a": "cos 300° = 1/2 olduğundan sec 300° = 1 / cos 300° = 2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 300° kaçtır?",
      "c": [
        "−2√3/3",
        "2√3/3",
        "2"
      ],
      "a": "sin 300° = −√3/2 olduğundan cosec 300° = 1 / sin 300° = −2√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sin 315° kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "315° = 360° − 45°, 4. bölgede sin −: sin 315° = −sin 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 315° kaçtır?",
      "c": [
        "√2/2",
        "−√2/2",
        "1"
      ],
      "a": "315° = 360° − 45°, 4. bölgede cos +: cos 315° = cos 45° = √2/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 315° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "315° = 360° − 45°, 4. bölgede tan −: tan 315° = −tan 45° = −1."
    },
    {
      "ders": "6.4.1",
      "s": "cot 315° kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "315° = 360° − 45°, 4. bölgede cot −: cot 315° = −cot 45° = −1."
    },
    {
      "ders": "6.4.1",
      "s": "sec 315° kaçtır?",
      "c": [
        "√2",
        "−√2",
        "1"
      ],
      "a": "cos 315° = √2/2 olduğundan sec 315° = 1 / cos 315° = √2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 315° kaçtır?",
      "c": [
        "−√2",
        "√2",
        "1"
      ],
      "a": "sin 315° = −√2/2 olduğundan cosec 315° = 1 / sin 315° = −√2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 330° kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "√3/2"
      ],
      "a": "330° = 360° − 30°, 4. bölgede sin −: sin 330° = −sin 30° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 330° kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "−1/2"
      ],
      "a": "330° = 360° − 30°, 4. bölgede cos +: cos 330° = cos 30° = √3/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 330° kaçtır?",
      "c": [
        "−√3/3",
        "√3/3",
        "−√3"
      ],
      "a": "330° = 360° − 30°, 4. bölgede tan −: tan 330° = −tan 30° = −√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 330° kaçtır?",
      "c": [
        "−√3",
        "√3",
        "−√3/3"
      ],
      "a": "330° = 360° − 30°, 4. bölgede cot −: cot 330° = −cot 30° = −√3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 330° kaçtır?",
      "c": [
        "2√3/3",
        "−2√3/3",
        "−2"
      ],
      "a": "cos 330° = √3/2 olduğundan sec 330° = 1 / cos 330° = 2√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 330° kaçtır?",
      "c": [
        "−2",
        "2",
        "2√3/3"
      ],
      "a": "sin 330° = −1/2 olduğundan cosec 330° = 1 / sin 330° = −2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 360° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "360° açısının noktası (1, 0): sin 360° = ordinat = 0."
    },
    {
      "ders": "6.4.1",
      "s": "cos 360° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "360° açısının noktası (1, 0): cos 360° = apsis = 1."
    },
    {
      "ders": "6.4.1",
      "s": "tan 360° kaçtır?",
      "c": [
        "0",
        "Tanımsız",
        "1"
      ],
      "a": "360° açısının noktası (1, 0): tan 360° = 0/1 = 0."
    },
    {
      "ders": "6.4.1",
      "s": "cot 360° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "360° açısının noktası (1, 0): cot 360° = 1/0, tanımsız."
    },
    {
      "ders": "6.4.1",
      "s": "sec 360° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "360° açısının noktası (1, 0): sec 360° = 1/1 = 1."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 360° kaçtır?",
      "c": [
        "Tanımsız",
        "0",
        "1"
      ],
      "a": "360° açısının noktası (1, 0): cosec 360° = 1/0, tanımsız."
    },
    {
      "ders": "6.4.1",
      "s": "sin(−30°) kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "√3/2"
      ],
      "a": "Esas ölçü −30° + 360° = 330°; 330° = 360° − 30°, 4. bölgede sin −: sin 330° = −sin 30° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos(−120°) kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "−√3/2"
      ],
      "a": "Esas ölçü −120° + 360° = 240°; 240° = 180° + 60°, 3. bölgede cos −: cos 240° = −cos 60° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan(−45°) kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "Esas ölçü −45° + 360° = 315°; 315° = 360° − 45°, 4. bölgede tan −: tan 315° = −tan 45° = −1."
    },
    {
      "ders": "6.4.1",
      "s": "cot(−60°) kaçtır?",
      "c": [
        "−√3/3",
        "√3/3",
        "−√3"
      ],
      "a": "Esas ölçü −60° + 360° = 300°; 300° = 360° − 60°, 4. bölgede cot −: cot 300° = −cot 60° = −√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "sec(−60°) kaçtır?",
      "c": [
        "2",
        "−2",
        "−2√3/3"
      ],
      "a": "Esas ölçü −60° + 360° = 300°; cos 300° = 1/2 olduğundan sec 300° = 1 / cos 300° = 2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec(−30°) kaçtır?",
      "c": [
        "−2",
        "2",
        "2√3/3"
      ],
      "a": "Esas ölçü −30° + 360° = 330°; sin 330° = −1/2 olduğundan cosec 330° = 1 / sin 330° = −2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 390° kaçtır?",
      "c": [
        "1/2",
        "−1/2",
        "√3/2"
      ],
      "a": "Esas ölçü 390° − 360° = 30°; sin 30° = 1/2 (özel açı)."
    },
    {
      "ders": "6.4.1",
      "s": "cos 420° kaçtır?",
      "c": [
        "1/2",
        "−1/2",
        "√3/2"
      ],
      "a": "Esas ölçü 420° − 360° = 60°; cos 60° = 1/2 (özel açı)."
    },
    {
      "ders": "6.4.1",
      "s": "tan 405° kaçtır?",
      "c": [
        "1",
        "−1",
        "0"
      ],
      "a": "Esas ölçü 405° − 360° = 45°; tan 45° = 1 (özel açı)."
    },
    {
      "ders": "6.4.1",
      "s": "sin 480° kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "−1/2"
      ],
      "a": "Esas ölçü 480° − 360° = 120°; 120° = 180° − 60°, 2. bölgede sin +: sin 120° = sin 60° = √3/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 495° kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "Esas ölçü 495° − 360° = 135°; 135° = 180° − 45°, 2. bölgede cos −: cos 135° = −cos 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "cot 570° kaçtır?",
      "c": [
        "√3",
        "−√3",
        "√3/3"
      ],
      "a": "Esas ölçü 570° − 360° = 210°; 210° = 180° + 30°, 3. bölgede cot +: cot 210° = cot 30° = √3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 660° kaçtır?",
      "c": [
        "2",
        "−2",
        "−2√3/3"
      ],
      "a": "Esas ölçü 660° − 360° = 300°; cos 300° = 1/2 olduğundan sec 300° = 1 / cos 300° = 2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 750° kaçtır?",
      "c": [
        "2",
        "−2",
        "2√3/3"
      ],
      "a": "Esas ölçü 750° − 720° = 30°; sin 30° = 1/2 olduğundan cosec 30° = 1 / sin 30° = 2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 1140° kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "1/2"
      ],
      "a": "Esas ölçü 1140° − 1080° = 60°; sin 60° = √3/2 (özel açı)."
    },
    {
      "ders": "6.4.1",
      "s": "cos(−390°) kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "−1/2"
      ],
      "a": "Esas ölçü −390° + 720° = 330°; 330° = 360° − 30°, 4. bölgede cos +: cos 330° = cos 30° = √3/2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 2π/3 kaçtır?",
      "c": [
        "√3/2",
        "−√3/2",
        "−1/2"
      ],
      "a": "2π/3 = 120°; 120° = 180° − 60°, 2. bölgede sin +: sin 120° = sin 60° = √3/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 3π/4 kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "3π/4 = 135°; 135° = 180° − 45°, 2. bölgede cos −: cos 135° = −cos 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 5π/6 kaçtır?",
      "c": [
        "−√3/3",
        "√3/3",
        "−√3"
      ],
      "a": "5π/6 = 150°; 150° = 180° − 30°, 2. bölgede tan −: tan 150° = −tan 30° = −√3/3."
    },
    {
      "ders": "6.4.1",
      "s": "cot 7π/6 kaçtır?",
      "c": [
        "√3",
        "−√3",
        "√3/3"
      ],
      "a": "7π/6 = 210°; 210° = 180° + 30°, 3. bölgede cot +: cot 210° = cot 30° = √3."
    },
    {
      "ders": "6.4.1",
      "s": "sin 5π/4 kaçtır?",
      "c": [
        "−√2/2",
        "√2/2",
        "1"
      ],
      "a": "5π/4 = 225°; 225° = 180° + 45°, 3. bölgede sin −: sin 225° = −sin 45° = −√2/2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 4π/3 kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "−√3/2"
      ],
      "a": "4π/3 = 240°; 240° = 180° + 60°, 3. bölgede cos −: cos 240° = −cos 60° = −1/2."
    },
    {
      "ders": "6.4.1",
      "s": "tan 5π/3 kaçtır?",
      "c": [
        "−√3",
        "√3",
        "−√3/3"
      ],
      "a": "5π/3 = 300°; 300° = 360° − 60°, 4. bölgede tan −: tan 300° = −tan 60° = −√3."
    },
    {
      "ders": "6.4.1",
      "s": "sec 7π/4 kaçtır?",
      "c": [
        "√2",
        "−√2",
        "1"
      ],
      "a": "7π/4 = 315°; cos 315° = √2/2 olduğundan sec 315° = 1 / cos 315° = √2."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 11π/6 kaçtır?",
      "c": [
        "−2",
        "2",
        "2√3/3"
      ],
      "a": "11π/6 = 330°; sin 330° = −1/2 olduğundan cosec 330° = 1 / sin 330° = −2."
    },
    {
      "ders": "6.4.1",
      "s": "cos 5π/6 kaçtır?",
      "c": [
        "−√3/2",
        "√3/2",
        "1/2"
      ],
      "a": "5π/6 = 150°; 150° = 180° − 30°, 2. bölgede cos −: cos 150° = −cos 30° = −√3/2."
    },
    {
      "ders": "6.4.1",
      "s": "sin 200° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "200° 3. bölgededir; orada sin negatif."
    },
    {
      "ders": "6.4.1",
      "s": "cos 110° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "110° 2. bölgededir; orada cos negatif."
    },
    {
      "ders": "6.4.1",
      "s": "tan 290° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "290° 4. bölgededir; orada tan negatif."
    },
    {
      "ders": "6.4.1",
      "s": "cot 140° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "140° 2. bölgededir; orada cot negatif."
    },
    {
      "ders": "6.4.1",
      "s": "sec 100° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "100° 2. bölgededir; orada cos negatif, sec de öyle."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 260° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "260° 3. bölgededir; orada sin negatif, cosec de öyle."
    },
    {
      "ders": "6.4.1",
      "s": "sec 300° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "300° 4. bölgededir; orada cos pozitif, sec de öyle."
    },
    {
      "ders": "6.4.1",
      "s": "cosec 170° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "170° 2. bölgededir; orada sin pozitif, cosec de öyle."
    },
    {
      "ders": "6.4.1",
      "s": "sin(−200°) pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "Esas ölçü 160°; 160° 2. bölgededir; orada sin pozitif."
    },
    {
      "ders": "6.4.1",
      "s": "cos 500° pozitif midir, negatif midir?",
      "c": [
        "Negatif",
        "Pozitif",
        "Sıfır"
      ],
      "a": "Esas ölçü 140°; 140° 2. bölgededir; orada cos negatif."
    },
    {
      "ders": "6.4.1",
      "s": "tan(−100°) pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "Esas ölçü 260°; 260° 3. bölgededir; orada tan pozitif."
    },
    {
      "ders": "6.4.1",
      "s": "cot 400° pozitif midir, negatif midir?",
      "c": [
        "Pozitif",
        "Negatif",
        "Sıfır"
      ],
      "a": "Esas ölçü 40°; 40° 1. bölgededir; orada cot pozitif."
    },
    {
      "ders": "6.4.2",
      "s": "sin(90° − x) neye eşittir?",
      "c": [
        "cos x",
        "−cos x",
        "sin x"
      ],
      "a": "90° ile yazıldı, ad değişir; 1. bölgede sin +: sonuç cos x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(90° − x) neye eşittir?",
      "c": [
        "sin x",
        "−sin x",
        "cos x"
      ],
      "a": "90° ile yazıldı, ad değişir; 1. bölgede cos +: sonuç sin x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(90° − x) neye eşittir?",
      "c": [
        "cot x",
        "−cot x",
        "tan x"
      ],
      "a": "90° ile yazıldı, ad değişir; 1. bölgede tan +: sonuç cot x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(90° − x) neye eşittir?",
      "c": [
        "tan x",
        "−tan x",
        "cot x"
      ],
      "a": "90° ile yazıldı, ad değişir; 1. bölgede cot +: sonuç tan x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(90° + x) neye eşittir?",
      "c": [
        "cos x",
        "−cos x",
        "sin x"
      ],
      "a": "90° ile yazıldı, ad değişir; 2. bölgede sin +: sonuç cos x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(90° + x) neye eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "−cos x"
      ],
      "a": "90° ile yazıldı, ad değişir; 2. bölgede cos −: sonuç −sin x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(90° + x) neye eşittir?",
      "c": [
        "−cot x",
        "cot x",
        "−tan x"
      ],
      "a": "90° ile yazıldı, ad değişir; 2. bölgede tan −: sonuç −cot x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(90° + x) neye eşittir?",
      "c": [
        "−tan x",
        "tan x",
        "−cot x"
      ],
      "a": "90° ile yazıldı, ad değişir; 2. bölgede cot −: sonuç −tan x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(180° − x) neye eşittir?",
      "c": [
        "sin x",
        "−sin x",
        "cos x"
      ],
      "a": "180° ile yazıldı, ad aynı; 2. bölgede sin +: sonuç sin x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(180° − x) neye eşittir?",
      "c": [
        "−cos x",
        "cos x",
        "−sin x"
      ],
      "a": "180° ile yazıldı, ad aynı; 2. bölgede cos −: sonuç −cos x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(180° − x) neye eşittir?",
      "c": [
        "−tan x",
        "tan x",
        "−cot x"
      ],
      "a": "180° ile yazıldı, ad aynı; 2. bölgede tan −: sonuç −tan x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(180° − x) neye eşittir?",
      "c": [
        "−cot x",
        "cot x",
        "−tan x"
      ],
      "a": "180° ile yazıldı, ad aynı; 2. bölgede cot −: sonuç −cot x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(180° + x) neye eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "−cos x"
      ],
      "a": "180° ile yazıldı, ad aynı; 3. bölgede sin −: sonuç −sin x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(180° + x) neye eşittir?",
      "c": [
        "−cos x",
        "cos x",
        "−sin x"
      ],
      "a": "180° ile yazıldı, ad aynı; 3. bölgede cos −: sonuç −cos x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(180° + x) neye eşittir?",
      "c": [
        "tan x",
        "−tan x",
        "cot x"
      ],
      "a": "180° ile yazıldı, ad aynı; 3. bölgede tan +: sonuç tan x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(180° + x) neye eşittir?",
      "c": [
        "cot x",
        "−cot x",
        "tan x"
      ],
      "a": "180° ile yazıldı, ad aynı; 3. bölgede cot +: sonuç cot x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(270° − x) neye eşittir?",
      "c": [
        "−cos x",
        "cos x",
        "−sin x"
      ],
      "a": "270° ile yazıldı, ad değişir; 3. bölgede sin −: sonuç −cos x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(270° − x) neye eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "−cos x"
      ],
      "a": "270° ile yazıldı, ad değişir; 3. bölgede cos −: sonuç −sin x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(270° − x) neye eşittir?",
      "c": [
        "cot x",
        "−cot x",
        "tan x"
      ],
      "a": "270° ile yazıldı, ad değişir; 3. bölgede tan +: sonuç cot x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(270° − x) neye eşittir?",
      "c": [
        "tan x",
        "−tan x",
        "cot x"
      ],
      "a": "270° ile yazıldı, ad değişir; 3. bölgede cot +: sonuç tan x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(270° + x) neye eşittir?",
      "c": [
        "−cos x",
        "cos x",
        "−sin x"
      ],
      "a": "270° ile yazıldı, ad değişir; 4. bölgede sin −: sonuç −cos x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(270° + x) neye eşittir?",
      "c": [
        "sin x",
        "−sin x",
        "cos x"
      ],
      "a": "270° ile yazıldı, ad değişir; 4. bölgede cos +: sonuç sin x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(270° + x) neye eşittir?",
      "c": [
        "−cot x",
        "cot x",
        "−tan x"
      ],
      "a": "270° ile yazıldı, ad değişir; 4. bölgede tan −: sonuç −cot x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(270° + x) neye eşittir?",
      "c": [
        "−tan x",
        "tan x",
        "−cot x"
      ],
      "a": "270° ile yazıldı, ad değişir; 4. bölgede cot −: sonuç −tan x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(360° − x) neye eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "−cos x"
      ],
      "a": "360° ile yazıldı, ad aynı; 4. bölgede sin −: sonuç −sin x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(360° − x) neye eşittir?",
      "c": [
        "cos x",
        "−cos x",
        "sin x"
      ],
      "a": "360° ile yazıldı, ad aynı; 4. bölgede cos +: sonuç cos x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(360° − x) neye eşittir?",
      "c": [
        "−tan x",
        "tan x",
        "−cot x"
      ],
      "a": "360° ile yazıldı, ad aynı; 4. bölgede tan −: sonuç −tan x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(360° − x) neye eşittir?",
      "c": [
        "−cot x",
        "cot x",
        "−tan x"
      ],
      "a": "360° ile yazıldı, ad aynı; 4. bölgede cot −: sonuç −cot x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(−x) neye eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "−cos x"
      ],
      "a": "−x'in noktası, x'in noktasının x eksenine göre simetriği: işaret değişir; sin(−x) = −sin x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(−x) neye eşittir?",
      "c": [
        "cos x",
        "−cos x",
        "sin x"
      ],
      "a": "−x'in noktası, x'in noktasının x eksenine göre simetriği: apsis aynı kalır; cos(−x) = cos x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(−x) neye eşittir?",
      "c": [
        "−tan x",
        "tan x",
        "−cot x"
      ],
      "a": "−x'in noktası, x'in noktasının x eksenine göre simetriği: işaret değişir; tan(−x) = −tan x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(−x) neye eşittir?",
      "c": [
        "−cot x",
        "cot x",
        "−tan x"
      ],
      "a": "−x'in noktası, x'in noktasının x eksenine göre simetriği: işaret değişir; cot(−x) = −cot x."
    },
    {
      "ders": "6.4.2",
      "s": "sec(90° − x) neye eşittir?",
      "c": [
        "cosec x",
        "−cosec x",
        "sec x"
      ],
      "a": "90° ile yazıldı, ad değişir; 1. bölgede sec + (sec, cos ile aynı işaretli): sonuç cosec x."
    },
    {
      "ders": "6.4.2",
      "s": "cosec(90° − x) neye eşittir?",
      "c": [
        "sec x",
        "−sec x",
        "cosec x"
      ],
      "a": "90° ile yazıldı, ad değişir; 1. bölgede cosec + (cosec, sin ile aynı işaretli): sonuç sec x."
    },
    {
      "ders": "6.4.2",
      "s": "sec(90° + x) neye eşittir?",
      "c": [
        "−cosec x",
        "cosec x",
        "−sec x"
      ],
      "a": "90° ile yazıldı, ad değişir; 2. bölgede sec − (sec, cos ile aynı işaretli): sonuç −cosec x."
    },
    {
      "ders": "6.4.2",
      "s": "cosec(90° + x) neye eşittir?",
      "c": [
        "sec x",
        "−sec x",
        "cosec x"
      ],
      "a": "90° ile yazıldı, ad değişir; 2. bölgede cosec + (cosec, sin ile aynı işaretli): sonuç sec x."
    },
    {
      "ders": "6.4.2",
      "s": "sec(180° − x) neye eşittir?",
      "c": [
        "−sec x",
        "sec x",
        "−cosec x"
      ],
      "a": "180° ile yazıldı, ad aynı; 2. bölgede sec − (sec, cos ile aynı işaretli): sonuç −sec x."
    },
    {
      "ders": "6.4.2",
      "s": "cosec(180° − x) neye eşittir?",
      "c": [
        "cosec x",
        "−cosec x",
        "sec x"
      ],
      "a": "180° ile yazıldı, ad aynı; 2. bölgede cosec + (cosec, sin ile aynı işaretli): sonuç cosec x."
    },
    {
      "ders": "6.4.2",
      "s": "sec(180° + x) neye eşittir?",
      "c": [
        "−sec x",
        "sec x",
        "−cosec x"
      ],
      "a": "180° ile yazıldı, ad aynı; 3. bölgede sec − (sec, cos ile aynı işaretli): sonuç −sec x."
    },
    {
      "ders": "6.4.2",
      "s": "cosec(180° + x) neye eşittir?",
      "c": [
        "−cosec x",
        "cosec x",
        "−sec x"
      ],
      "a": "180° ile yazıldı, ad aynı; 3. bölgede cosec − (cosec, sin ile aynı işaretli): sonuç −cosec x."
    },
    {
      "ders": "6.4.2",
      "s": "sec(360° − x) neye eşittir?",
      "c": [
        "sec x",
        "−sec x",
        "cosec x"
      ],
      "a": "360° ile yazıldı, ad aynı; 4. bölgede sec + (sec, cos ile aynı işaretli): sonuç sec x."
    },
    {
      "ders": "6.4.2",
      "s": "cosec(360° − x) neye eşittir?",
      "c": [
        "−cosec x",
        "cosec x",
        "−sec x"
      ],
      "a": "360° ile yazıldı, ad aynı; 4. bölgede cosec − (cosec, sin ile aynı işaretli): sonuç −cosec x."
    },
    {
      "ders": "6.4.2",
      "s": "sec(−x) neye eşittir?",
      "c": [
        "sec x",
        "−sec x",
        "cosec x"
      ],
      "a": "−x'in noktası, x'in noktasının x eksenine göre simetriği: apsis aynı kalır; sec(−x) = sec x."
    },
    {
      "ders": "6.4.2",
      "s": "cosec(−x) neye eşittir?",
      "c": [
        "−cosec x",
        "cosec x",
        "−sec x"
      ],
      "a": "−x'in noktası, x'in noktasının x eksenine göre simetriği: işaret değişir; cosec(−x) = −cosec x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(π − x) neye eşittir?",
      "c": [
        "sin x",
        "−sin x",
        "cos x"
      ],
      "a": "π = 180°; 180° ile yazıldı, ad aynı; 2. bölgede sin +: sonuç sin x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(π + x) neye eşittir?",
      "c": [
        "−cos x",
        "cos x",
        "−sin x"
      ],
      "a": "π = 180°; 180° ile yazıldı, ad aynı; 3. bölgede cos −: sonuç −cos x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(π/2 + x) neye eşittir?",
      "c": [
        "−cot x",
        "cot x",
        "−tan x"
      ],
      "a": "π/2 = 90°; 90° ile yazıldı, ad değişir; 2. bölgede tan −: sonuç −cot x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(3π/2 − x) neye eşittir?",
      "c": [
        "tan x",
        "−tan x",
        "cot x"
      ],
      "a": "3π/2 = 270°; 270° ile yazıldı, ad değişir; 3. bölgede cot +: sonuç tan x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(3π/2 + x) neye eşittir?",
      "c": [
        "−cos x",
        "cos x",
        "−sin x"
      ],
      "a": "3π/2 = 270°; 270° ile yazıldı, ad değişir; 4. bölgede sin −: sonuç −cos x."
    },
    {
      "ders": "6.4.2",
      "s": "cos(2π − x) neye eşittir?",
      "c": [
        "cos x",
        "−cos x",
        "sin x"
      ],
      "a": "2π = 360°; 360° ile yazıldı, ad aynı; 4. bölgede cos +: sonuç cos x."
    },
    {
      "ders": "6.4.2",
      "s": "sin(π/2 − x) neye eşittir?",
      "c": [
        "cos x",
        "−cos x",
        "sin x"
      ],
      "a": "π/2 = 90°; 90° ile yazıldı, ad değişir; 1. bölgede sin +: sonuç cos x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(π − x) neye eşittir?",
      "c": [
        "−tan x",
        "tan x",
        "−cot x"
      ],
      "a": "π = 180°; 180° ile yazıldı, ad aynı; 2. bölgede tan −: sonuç −tan x."
    },
    {
      "ders": "6.4.2",
      "s": "cos 160° neye eşittir?",
      "c": [
        "−cos 20°",
        "cos 20°",
        "−sin 20°"
      ],
      "a": "160° = 180° − 20°; 2. bölgede cos −: cos 160° = −cos 20°."
    },
    {
      "ders": "6.4.2",
      "s": "sin 130° neye eşittir?",
      "c": [
        "sin 50°",
        "−sin 50°",
        "cos 50°"
      ],
      "a": "130° = 180° − 50°; 2. bölgede sin +: sin 130° = sin 50°."
    },
    {
      "ders": "6.4.2",
      "s": "tan 170° neye eşittir?",
      "c": [
        "−tan 10°",
        "tan 10°",
        "−cot 10°"
      ],
      "a": "170° = 180° − 10°; 2. bölgede tan −: tan 170° = −tan 10°."
    },
    {
      "ders": "6.4.2",
      "s": "cot 200° neye eşittir?",
      "c": [
        "cot 20°",
        "−cot 20°",
        "tan 20°"
      ],
      "a": "200° = 180° + 20°; 3. bölgede cot +: cot 200° = cot 20°."
    },
    {
      "ders": "6.4.2",
      "s": "sin 250° neye eşittir?",
      "c": [
        "−sin 70°",
        "sin 70°",
        "−sin 20°"
      ],
      "a": "250° = 180° + 70°; 3. bölgede sin −: sin 250° = −sin 70°."
    },
    {
      "ders": "6.4.2",
      "s": "cos 290° neye eşittir?",
      "c": [
        "cos 70°",
        "−cos 70°",
        "sin 70°"
      ],
      "a": "290° = 360° − 70°; 4. bölgede cos +: cos 290° = cos 70°."
    },
    {
      "ders": "6.4.2",
      "s": "tan 310° neye eşittir?",
      "c": [
        "−tan 50°",
        "tan 50°",
        "−tan 40°"
      ],
      "a": "310° = 360° − 50°; 4. bölgede tan −: tan 310° = −tan 50°."
    },
    {
      "ders": "6.4.2",
      "s": "sin 340° neye eşittir?",
      "c": [
        "−sin 20°",
        "sin 20°",
        "−cos 20°"
      ],
      "a": "340° = 360° − 20°; 4. bölgede sin −: sin 340° = −sin 20°."
    },
    {
      "ders": "6.4.2",
      "s": "cos 100° neye eşittir?",
      "c": [
        "−cos 80°",
        "cos 80°",
        "−cos 10°"
      ],
      "a": "100° = 180° − 80°; 2. bölgede cos −: cos 100° = −cos 80°."
    },
    {
      "ders": "6.4.2",
      "s": "cot 110° neye eşittir?",
      "c": [
        "−cot 70°",
        "cot 70°",
        "−tan 70°"
      ],
      "a": "110° = 180° − 70°; 2. bölgede cot −: cot 110° = −cot 70°."
    },
    {
      "ders": "6.4.2",
      "s": "sin(−50°) neye eşittir?",
      "c": [
        "−sin 50°",
        "sin 50°",
        "−cos 50°"
      ],
      "a": "sin(−x) = −sin x: sin(−50°) = −sin 50°."
    },
    {
      "ders": "6.4.2",
      "s": "cos(−200°) neye eşittir?",
      "c": [
        "−cos 20°",
        "cos 20°",
        "−sin 20°"
      ],
      "a": "cos(−200°) = cos 200° = cos(180° + 20°); 3. bölgede cos −: cos(−200°) = −cos 20°."
    },
    {
      "ders": "6.4.2",
      "s": "sec 140° neye eşittir?",
      "c": [
        "−sec 40°",
        "sec 40°",
        "−cosec 40°"
      ],
      "a": "sec 140° = 1/cos 140° = 1/(−cos 40°) = −sec 40°."
    },
    {
      "ders": "6.4.2",
      "s": "cos 260° neye eşittir?",
      "c": [
        "−cos 80°",
        "cos 80°",
        "−sin 80°"
      ],
      "a": "260° = 180° + 80°; 3. bölgede cos −: cos 260° = −cos 80°."
    },
    {
      "ders": "6.4.2",
      "s": "tan 225° + tan 45° işleminin sonucu kaçtır?",
      "c": [
        "2",
        "0",
        "−2"
      ],
      "a": "tan 225° = tan(180° + 45°) = tan 45° = 1; 1 + 1 = 2."
    },
    {
      "ders": "6.4.2",
      "s": "sin 50° hangi ifadeye eşittir?",
      "c": [
        "cos 40°",
        "−cos 40°",
        "cos 50°"
      ],
      "a": "50° ile 40° tümler: sin 50° = cos(90° − 50°) = cos 40°."
    },
    {
      "ders": "6.4.2",
      "s": "tan 25° hangi ifadeye eşittir?",
      "c": [
        "cot 65°",
        "cot 25°",
        "−cot 65°"
      ],
      "a": "Tümler açılar: tan 25° = cot(90° − 25°) = cot 65°."
    },
    {
      "ders": "6.4.2",
      "s": "cos 35° hangi ifadeye eşittir?",
      "c": [
        "sin 55°",
        "sin 35°",
        "−sin 55°"
      ],
      "a": "Tümler açılar: cos 35° = sin(90° − 35°) = sin 55°."
    },
    {
      "ders": "6.4.2",
      "s": "cot 80° hangi ifadeye eşittir?",
      "c": [
        "tan 10°",
        "tan 80°",
        "−tan 10°"
      ],
      "a": "Tümler açılar: cot 80° = tan(90° − 80°) = tan 10°."
    },
    {
      "ders": "6.4.2",
      "s": "cosec 70° hangi ifadeye eşittir?",
      "c": [
        "sec 20°",
        "cosec 20°",
        "−sec 20°"
      ],
      "a": "cosec 70° = 1/sin 70° = 1/cos 20° = sec 20°."
    },
    {
      "ders": "6.4.2",
      "s": "cos 72° hangi ifadeye eşittir?",
      "c": [
        "sin 18°",
        "sin 72°",
        "−sin 18°"
      ],
      "a": "Tümler açılar: cos 72° = sin(90° − 72°) = sin 18°."
    },
    {
      "ders": "6.4.2",
      "s": "sin(180° − x) + sin(180° + x) ifadesinin eşiti nedir?",
      "c": [
        "0",
        "2 sin x",
        "−2 sin x"
      ],
      "a": "sin x + (−sin x) = 0."
    },
    {
      "ders": "6.4.2",
      "s": "cos(90° + x) + sin(180° + x) ifadesinin eşiti nedir?",
      "c": [
        "−2 sin x",
        "0",
        "2 sin x"
      ],
      "a": "cos(90° + x) = −sin x, sin(180° + x) = −sin x."
    },
    {
      "ders": "6.4.2",
      "s": "tan(90° − x) · tan x ifadesinin eşiti nedir?",
      "c": [
        "1",
        "tan² x",
        "−1"
      ],
      "a": "tan(90° − x) = cot x; cot x · tan x = 1."
    },
    {
      "ders": "6.4.2",
      "s": "sin 160° − sin 20° ifadesinin eşiti nedir?",
      "c": [
        "0",
        "2 sin 20°",
        "−2 sin 20°"
      ],
      "a": "sin 160° = sin(180° − 20°) = sin 20°."
    },
    {
      "ders": "6.4.2",
      "s": "cos 10° + cos 170° ifadesinin eşiti nedir?",
      "c": [
        "0",
        "2 cos 10°",
        "−2 cos 10°"
      ],
      "a": "cos 170° = cos(180° − 10°) = −cos 10°."
    },
    {
      "ders": "6.4.2",
      "s": "cos(360° − x) − cos(−x) ifadesinin eşiti nedir?",
      "c": [
        "0",
        "2 cos x",
        "−2 cos x"
      ],
      "a": "cos(360° − x) = cos x ve cos(−x) = cos x."
    },
    {
      "ders": "6.4.2",
      "s": "cot(180° + x) + cot(180° − x) ifadesinin eşiti nedir?",
      "c": [
        "0",
        "2 cot x",
        "−2 cot x"
      ],
      "a": "cot(180° + x) = cot x, cot(180° − x) = −cot x."
    }
  ],
  "yks-trig-5": [
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde b = 3, c = 5 ve m(A) = 60° ise a² kaçtır?",
      "c": [
        "19",
        "34",
        "49"
      ],
      "a": "a² = 9 + 25 − 2 · 3 · 5 · 1/2 = 19."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde b = 2, c = 4 ve m(A) = 120° ise a² kaçtır?",
      "c": [
        "28",
        "12",
        "20"
      ],
      "a": "cos 120° = −1/2 olduğundan a² = 4 + 16 + 8 = 28."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde a = 4, c = 6 ve m(B) = 90° ise b² kaçtır?",
      "c": [
        "52",
        "20",
        "100"
      ],
      "a": "cos 90° = 0: b² = 16 + 36 = 52 (Pisagor)."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde |AB| = 3, |AC| = 5 ve |BC| = 7 ise m(A) kaç derecedir?",
      "c": [
        "120°",
        "60°",
        "150°"
      ],
      "a": "cos A = (9 + 25 − 49)/30 = −1/2, A = 120°."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde |AB| = 5, |AC| = 8 ve |BC| = 7 ise m(A) kaç derecedir?",
      "c": [
        "60°",
        "120°",
        "30°"
      ],
      "a": "cos A = (25 + 64 − 49)/80 = 1/2, A = 60°."
    },
    {
      "ders": "6.5.1",
      "s": "Kenarları 4, 5 ve 6 olan üçgende en büyük açının kosinüsü kaçtır?",
      "c": [
        "1/8",
        "−1/8",
        "3/4"
      ],
      "a": "En büyük açı 6'nın karşısında: (16 + 25 − 36)/40 = 1/8."
    },
    {
      "ders": "6.5.1",
      "s": "Kenarları 3, 5 ve 7 olan üçgenin en büyük açısı için hangisi doğrudur?",
      "c": [
        "Geniş açıdır",
        "Dar açıdır",
        "Dik açıdır"
      ],
      "a": "9 + 25 − 49 < 0 olduğundan 7'nin karşısındaki açı geniştir."
    },
    {
      "ders": "6.5.1",
      "s": "Kenarları 5, 12 ve 13 olan üçgenin en büyük açısı için hangisi doğrudur?",
      "c": [
        "Dik açıdır",
        "Geniş açıdır",
        "Dar açıdır"
      ],
      "a": "25 + 144 − 169 = 0 olduğundan açı 90°'dir."
    },
    {
      "ders": "6.5.1",
      "s": "Kenarları 4, 6 ve 7 olan üçgenin en büyük açısı için hangisi doğrudur?",
      "c": [
        "Dar açıdır",
        "Geniş açıdır",
        "Dik açıdır"
      ],
      "a": "16 + 36 − 49 = 3 > 0 olduğundan açı dardır."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(A) = 30° ve a = 5 ise çevrel çemberin yarıçapı R kaçtır?",
      "c": [
        "5",
        "10",
        "5/2"
      ],
      "a": "a / sin A = 5 : 1/2 = 10 = 2R, R = 5."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(A) = 45° ve a = 6 ise çevrel çemberin yarıçapı R kaçtır?",
      "c": [
        "3√2",
        "6√2",
        "3"
      ],
      "a": "2R = 6 : (√2/2) = 6√2, R = 3√2."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(C) = 150° ve c = 4 ise çevrel çemberin yarıçapı R kaçtır?",
      "c": [
        "4",
        "8",
        "2"
      ],
      "a": "sin 150° = 1/2: 2R = 4 : 1/2 = 8, R = 4."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(A) = 60° ve a = 3√3 ise çevrel çemberin yarıçapı R kaçtır?",
      "c": [
        "3",
        "6",
        "3√3/2"
      ],
      "a": "2R = 3√3 : (√3/2) = 6, R = 3."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(A) = 30°, m(B) = 45° ve a = 4 ise b kaçtır?",
      "c": [
        "4√2",
        "2√2",
        "8"
      ],
      "a": "Sinüs teoremi: b = 4 · sin 45° / sin 30° = 4√2."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(A) = 60°, m(B) = 45° ve b = 2√2 ise a kaçtır?",
      "c": [
        "2√3",
        "√6",
        "3"
      ],
      "a": "a = 2√2 · sin 60° / sin 45° = 2√3."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(A) = 30° ve m(B) = 90° ise a/b oranı kaçtır?",
      "c": [
        "1/2",
        "2",
        "√3/2"
      ],
      "a": "a : b = sin 30° : sin 90° = 1/2 : 1."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(B) = 60°, |AB| = 4 ve |BC| = 5 ise |AC|² kaçtır?",
      "c": [
        "21",
        "41",
        "61"
      ],
      "a": "|AC|² = 16 + 25 − 2 · 4 · 5 · 1/2 = 21."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(B) = 120°, |AB| = 6 ve |BC| = 4 ise |AC|² kaçtır?",
      "c": [
        "76",
        "28",
        "52"
      ],
      "a": "cos 120° = −1/2: |AC|² = 36 + 16 + 24 = 76."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(B) = 135°, |AB| = √2 ve |BC| = 3 ise |AC|² kaçtır?",
      "c": [
        "17",
        "5",
        "11"
      ],
      "a": "Dıştaki 45°-45°-90° üçgeni: |BH| = |AH| = 1, |HC| = 4; 1 + 16 = 17."
    },
    {
      "ders": "6.5.1",
      "s": "Hipotenüsü 10 olan dik üçgende 30°'lik açının komşu dik kenarı kaçtır?",
      "c": [
        "5√3",
        "5",
        "5√2"
      ],
      "a": "Komşu = 10 · cos 30° = 5√3."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde m(B) = 150°. A'dan [CB]'nin uzantısına dikme inilince B'deki dış açı kaç derece olur?",
      "c": [
        "30°",
        "60°",
        "120°"
      ],
      "a": "Dış açı 180° − 150° = 30°'dir."
    },
    {
      "ders": "6.5.1",
      "s": "Kosinüs teoremine göre a² aşağıdakilerden hangisine eşittir?",
      "c": [
        "b² + c² − 2bc · cos A",
        "b² + c² + 2bc · cos A",
        "b² + c² − 2bc · sin A"
      ],
      "a": "Açı, a kenarının karşısındaki A açısıdır; düzeltme terimi −2bc · cos A."
    },
    {
      "ders": "6.5.1",
      "s": "Sinüs teoremine göre a / sin A oranı aşağıdakilerden hangisine eşittir?",
      "c": [
        "2R",
        "R",
        "a · sin A"
      ],
      "a": "a / sin A = b / sin B = c / sin C = 2R (R: çevrel çemberin yarıçapı)."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde b² = a² + c² − ac ise m(B) kaç derecedir?",
      "c": [
        "60°",
        "30°",
        "120°"
      ],
      "a": "2ac · cos B = ac, cos B = 1/2, B = 60°."
    },
    {
      "ders": "6.5.1",
      "s": "ABC üçgeninde b² = a² + c² + √2 · ac ise m(B) kaç derecedir?",
      "c": [
        "135°",
        "45°",
        "150°"
      ],
      "a": "2ac · cos B = −√2 · ac, cos B = −√2/2, B = 135°."
    }
  ],
  "yks-trig-6": [
    {
      "ders": "6.6.1",
      "s": "1 + tan²x aşağıdakilerden hangisine eşittir?",
      "c": [
        "1/cos²x",
        "1/sin²x",
        "cos²x"
      ],
      "a": "sin²x + cos²x = 1'in iki yanı cos²x'e bölünür: 1 + tan²x = 1/cos²x."
    },
    {
      "ders": "6.6.1",
      "s": "1 + cot²x aşağıdakilerden hangisine eşittir?",
      "c": [
        "cosec²x",
        "sec²x",
        "sin²x"
      ],
      "a": "İki yan sin²x'e bölünür: 1 + cot²x = 1/sin²x = cosec²x."
    },
    {
      "ders": "6.6.1",
      "s": "1 − sin²x aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos²x",
        "sin²x",
        "1 + cos²x"
      ],
      "a": "sin²x + cos²x = 1 ⇒ 1 − sin²x = cos²x."
    },
    {
      "ders": "6.6.1",
      "s": "tan x · cot x çarpımı kaçtır?",
      "c": [
        "1",
        "0",
        "tan²x"
      ],
      "a": "cot x = 1/tan x olduğundan çarpım 1'dir."
    },
    {
      "ders": "6.6.1",
      "s": "sec x aşağıdakilerden hangisine eşittir?",
      "c": [
        "1/cos x",
        "1/sin x",
        "cos x/sin x"
      ],
      "a": "sec x, kosinüsün çarpmaya göre tersidir."
    },
    {
      "ders": "6.6.1",
      "s": "cosec x aşağıdakilerden hangisine eşittir?",
      "c": [
        "1/sin x",
        "1/cos x",
        "sin x/cos x"
      ],
      "a": "cosec x, sinüsün çarpmaya göre tersidir."
    },
    {
      "ders": "6.6.1",
      "s": "tan x · cos x ifadesinin en sade hâli nedir?",
      "c": [
        "sin x",
        "cos x",
        "tan x"
      ],
      "a": "(sin x/cos x) · cos x = sin x."
    },
    {
      "ders": "6.6.1",
      "s": "sin x · cot x ifadesinin en sade hâli nedir?",
      "c": [
        "cos x",
        "sin x",
        "tan x"
      ],
      "a": "sin x · (cos x/sin x) = cos x."
    },
    {
      "ders": "6.6.1",
      "s": "1/cos²x − tan²x ifadesinin en sade hâli nedir?",
      "c": [
        "1",
        "0",
        "sin²x"
      ],
      "a": "(1 − sin²x)/cos²x = cos²x/cos²x = 1."
    },
    {
      "ders": "6.6.1",
      "s": "1/sin²x − 1 ifadesinin en sade hâli nedir?",
      "c": [
        "cot²x",
        "tan²x",
        "cos²x"
      ],
      "a": "1 + cot²x = 1/sin²x olduğundan sonuç cot²x."
    },
    {
      "ders": "6.6.1",
      "s": "sin x = 5/13 ve x 2. bölgede ise cos x kaçtır?",
      "c": [
        "−12/13",
        "12/13",
        "−5/12"
      ],
      "a": "cos²x = 144/169; 2. bölgede apsis negatif."
    },
    {
      "ders": "6.6.1",
      "s": "cos x = 3/5 ve x 4. bölgede ise sin x kaçtır?",
      "c": [
        "−4/5",
        "4/5",
        "−3/4"
      ],
      "a": "sin²x = 16/25; 4. bölgede ordinat negatif."
    },
    {
      "ders": "6.6.1",
      "s": "sin x = 8/17 ve x 1. bölgede ise tan x kaçtır?",
      "c": [
        "8/15",
        "15/8",
        "8/17"
      ],
      "a": "cos x = 15/17, tan x = (8/17)/(15/17) = 8/15."
    },
    {
      "ders": "6.6.1",
      "s": "cos x = −1/2 ve x 3. bölgede ise tan x kaçtır?",
      "c": [
        "√3",
        "−√3",
        "√3/3"
      ],
      "a": "sin x = −√3/2; tan x = (−√3/2)/(−1/2) = √3."
    },
    {
      "ders": "6.6.1",
      "s": "sin x = 1/2 ve cos x = √3/2 ise cot x kaçtır?",
      "c": [
        "√3",
        "√3/3",
        "2"
      ],
      "a": "cot x = cos x/sin x = (√3/2)/(1/2) = √3."
    },
    {
      "ders": "6.6.1",
      "s": "sin x + cos x = 1/2 ise sin x · cos x kaçtır?",
      "c": [
        "−3/8",
        "3/8",
        "−3/4"
      ],
      "a": "Kare al: 1 + 2 sin x cos x = 1/4 ⇒ sin x cos x = −3/8."
    },
    {
      "ders": "6.6.1",
      "s": "sin x + cos x = √2 ise sin x · cos x kaçtır?",
      "c": [
        "1/2",
        "−1/2",
        "1"
      ],
      "a": "1 + 2 sin x cos x = 2 ⇒ sin x cos x = 1/2."
    },
    {
      "ders": "6.6.1",
      "s": "sin x − cos x = 1/3 ise sin x · cos x kaçtır?",
      "c": [
        "4/9",
        "−4/9",
        "8/9"
      ],
      "a": "Kare al: 1 − 2 sin x cos x = 1/9 ⇒ sin x cos x = 4/9."
    },
    {
      "ders": "6.6.1",
      "s": "tan x + cot x = 3 ise tan²x + cot²x kaçtır?",
      "c": [
        "7",
        "9",
        "11"
      ],
      "a": "a² + b² = (a + b)² − 2ab ve tan x · cot x = 1: 9 − 2 = 7."
    },
    {
      "ders": "6.6.1",
      "s": "sin 20° aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos 70°",
        "cos 20°",
        "sin 70°"
      ],
      "a": "20° + 70° = 90°: tümler açılarda sin x = cos y."
    },
    {
      "ders": "6.6.1",
      "s": "tan 25° · tan 65° çarpımı kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "Tümler açılar: tan 65° = cot 25°, çarpım 1."
    },
    {
      "ders": "6.6.1",
      "s": "sin²x/(1 − cos x) ifadesinin en sade hâli nedir?",
      "c": [
        "1 + cos x",
        "1 − cos x",
        "cos x"
      ],
      "a": "sin²x = (1 − cos x)(1 + cos x); 1 − cos x sadeleşir."
    },
    {
      "ders": "6.6.1",
      "s": "cos⁴x − sin⁴x ifadesinin en sade hâli nedir?",
      "c": [
        "cos²x − sin²x",
        "sin²x − cos²x",
        "1"
      ],
      "a": "İki kare farkı: (cos²x − sin²x)(cos²x + sin²x) = cos²x − sin²x."
    },
    {
      "ders": "6.6.1",
      "s": "sec²x − tan²x ifadesinin değeri kaçtır?",
      "c": [
        "1",
        "0",
        "−1"
      ],
      "a": "1 + tan²x = sec²x olduğundan fark 1'dir."
    },
    {
      "ders": "6.6.1",
      "s": "x 3. bölgede ise √(1 − cos²x) ifadesi neye eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "cos x"
      ],
      "a": "√(sin²x) = |sin x|; 3. bölgede sin x < 0 olduğundan −sin x."
    }
  ],
  "yks-trig-7": [
    {
      "ders": "6.7.1",
      "s": "y = sin x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "2π",
        "π",
        "π/2"
      ],
      "a": "Bir tam tur (2π) sonra değerler yeniden başlar."
    },
    {
      "ders": "6.7.1",
      "s": "y = tan x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "2π",
        "π/2"
      ],
      "a": "tan(x + π) = tan x: yarım tur yeter."
    },
    {
      "ders": "6.7.1",
      "s": "y = sin 3x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "2π/3",
        "6π",
        "π/3"
      ],
      "a": "T = 2π/|k| = 2π/3."
    },
    {
      "ders": "6.7.1",
      "s": "y = cos(x/2) fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "4π",
        "π",
        "2π"
      ],
      "a": "k = 1/2: T = 2π : 1/2 = 4π."
    },
    {
      "ders": "6.7.1",
      "s": "y = tan 4x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π/4",
        "π/2",
        "4π"
      ],
      "a": "Tanjantta T = π/|k| = π/4."
    },
    {
      "ders": "6.7.1",
      "s": "y = cot(x/3) fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "3π",
        "π/3",
        "6π"
      ],
      "a": "T = π : 1/3 = 3π."
    },
    {
      "ders": "6.7.1",
      "s": "y = 5 sin(2x + 1) − 7 fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "2π",
        "π/2"
      ],
      "a": "a, b, c periyodu değiştirmez: T = 2π/2 = π."
    },
    {
      "ders": "6.7.1",
      "s": "y = 3 cos(−4x) fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π/2",
        "−π/2",
        "8π"
      ],
      "a": "k negatifse |k| alınır: T = 2π/4 = π/2."
    },
    {
      "ders": "6.7.1",
      "s": "y = sin²x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "2π",
        "π/2"
      ],
      "a": "Çift kuvvette işaret kaybolur, yarım tur yeter."
    },
    {
      "ders": "6.7.1",
      "s": "y = cos³x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "2π",
        "π",
        "2π/3"
      ],
      "a": "Tek kuvvette işaret kalır: tam tur gerekir."
    },
    {
      "ders": "6.7.1",
      "s": "y = tan²x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "π/2",
        "2π"
      ],
      "a": "Tanjantta kuvvet periyodu değiştirmez: π."
    },
    {
      "ders": "6.7.1",
      "s": "y = |cos x| fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "2π",
        "π/2"
      ],
      "a": "Mutlak değerde işaret kaybolur: π."
    },
    {
      "ders": "6.7.1",
      "s": "y = sin²4x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π/4",
        "π/2",
        "π/8"
      ],
      "a": "Çift kuvvet: π/|k| = π/4."
    },
    {
      "ders": "6.7.1",
      "s": "y = cos⁵2x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "π/2",
        "π/5"
      ],
      "a": "Tek kuvvet: 2π/2 = π."
    },
    {
      "ders": "6.7.1",
      "s": "f(x) = sin 2x + cos 3x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "2π",
        "π",
        "6π"
      ],
      "a": "EKOK(π, 2π/3) = 2π."
    },
    {
      "ders": "6.7.1",
      "s": "f(x) = tan 2x + sin 4x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π/2",
        "π",
        "π/4"
      ],
      "a": "İki periyot da π/2; EKOK π/2."
    },
    {
      "ders": "6.7.1",
      "s": "f(x) = sin 4x + cos 6x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "π",
        "π/6",
        "2π"
      ],
      "a": "EKOK(π/2, π/3) = EKOK(1, 1)/EBOB(2, 3) · π = π."
    },
    {
      "ders": "6.7.1",
      "s": "f(x) = sin(x/2) + cos(x/3) fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "12π",
        "24π",
        "2π"
      ],
      "a": "Periyotlar 4π ve 6π; EKOK 12π."
    },
    {
      "ders": "6.7.1",
      "s": "f(x) = sin³x + cos 2x fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "2π",
        "π",
        "6π"
      ],
      "a": "EKOK(2π, π) = 2π."
    },
    {
      "ders": "6.7.1",
      "s": "y = cos(πx) fonksiyonunun esas periyodu kaçtır?",
      "c": [
        "2",
        "2π",
        "1"
      ],
      "a": "k = π: T = 2π/π = 2."
    },
    {
      "ders": "6.7.1",
      "s": "sin(x + 4π) aşağıdakilerden hangisine eşittir?",
      "c": [
        "sin x",
        "−sin x",
        "cos x"
      ],
      "a": "4π iki tam turdur; atılır."
    },
    {
      "ders": "6.7.1",
      "s": "tan(x + 3π) aşağıdakilerden hangisine eşittir?",
      "c": [
        "tan x",
        "−tan x",
        "cot x"
      ],
      "a": "Tanjantta yarım turlar (π) atılır."
    },
    {
      "ders": "6.7.1",
      "s": "sin(x + π) aşağıdakilerden hangisine eşittir?",
      "c": [
        "−sin x",
        "sin x",
        "cos x"
      ],
      "a": "x ile x + π ters noktalardır; ordinat işaret değiştirir."
    },
    {
      "ders": "6.7.1",
      "s": "Yılın 1. günü Pazartesi ise 45. günü haftanın hangi günüdür?",
      "c": [
        "Çarşamba",
        "Salı",
        "Perşembe"
      ],
      "a": "45 = 6 · 7 + 3; kalan 3 → Çarşamba."
    },
    {
      "ders": "6.7.1",
      "s": "Yılın 1. günü Pazartesi ise 77. günü haftanın hangi günüdür?",
      "c": [
        "Pazar",
        "Pazartesi",
        "Cumartesi"
      ],
      "a": "77 = 11 · 7; kalan 0 → Pazar."
    },
    {
      "ders": "6.7.1",
      "s": "π/4 ve π/6 periyotlarının EKOK'u kaçtır?",
      "c": [
        "π/2",
        "π/12",
        "π/24"
      ],
      "a": "EKOK(1, 1)/EBOB(4, 6) · π = π/2."
    }
  ],
  "yks-trig-8": [
    {
      "ders": "6.8.1",
      "s": "y = 4 sin x fonksiyonunun en büyük değeri kaçtır?",
      "c": [
        "4",
        "1",
        "−4"
      ],
      "a": "sin x en çok 1: 4 · 1 = 4."
    },
    {
      "ders": "6.8.1",
      "s": "y = 3 cos x − 2 fonksiyonunun değer kümesi nedir?",
      "c": [
        "[−5, 1]",
        "[−3, 3]",
        "[−1, 5]"
      ],
      "a": "−3 ≤ 3 cos x ≤ 3; 2 çıkarınca [−5, 1]."
    },
    {
      "ders": "6.8.1",
      "s": "y = 2 sin x + 3 fonksiyonunun en küçük değeri kaçtır?",
      "c": [
        "1",
        "−1",
        "5"
      ],
      "a": "2 · (−1) + 3 = 1."
    },
    {
      "ders": "6.8.1",
      "s": "f(x) = 5 − 2 cos x fonksiyonunun en büyük değeri kaçtır?",
      "c": [
        "7",
        "3",
        "5"
      ],
      "a": "cos x = −1 iken 5 + 2 = 7."
    },
    {
      "ders": "6.8.1",
      "s": "y = −3 sin x fonksiyonunun genliği kaçtır?",
      "c": [
        "3",
        "−3",
        "1"
      ],
      "a": "Genlik |a| = 3."
    },
    {
      "ders": "6.8.1",
      "s": "y = sin(x − π/4) grafiği, y = sin x grafiğinden nasıl elde edilir?",
      "c": [
        "π/4 sağa ötelenerek",
        "π/4 sola ötelenerek",
        "π/4 yukarı ötelenerek"
      ],
      "a": "Yeni başlangıç x − π/4 = 0, x = π/4: sağa kayar."
    },
    {
      "ders": "6.8.1",
      "s": "y = cos(x + π/3) grafiği, y = cos x grafiğinden nasıl elde edilir?",
      "c": [
        "π/3 sola ötelenerek",
        "π/3 sağa ötelenerek",
        "π/3 aşağı ötelenerek"
      ],
      "a": "b > 0 ise sola ötelenir."
    },
    {
      "ders": "6.8.1",
      "s": "y = sin x − 1 grafiği, y = sin x grafiğinden nasıl elde edilir?",
      "c": [
        "1 birim aşağı ötelenerek",
        "1 birim yukarı ötelenerek",
        "1 birim sağa ötelenerek"
      ],
      "a": "c < 0 ise aşağı ötelenir."
    },
    {
      "ders": "6.8.1",
      "s": "[0, 2π] aralığında sin x'in en büyük değerini aldığı x kaçtır?",
      "c": [
        "π/2",
        "3π/2",
        "π"
      ],
      "a": "Sinüsün tepesi π/2'de, değeri 1."
    },
    {
      "ders": "6.8.1",
      "s": "[0, 2π] aralığında cos x'in en küçük değerini aldığı x kaçtır?",
      "c": [
        "π",
        "0",
        "3π/2"
      ],
      "a": "Kosinüsün çukuru π'de, değeri −1."
    },
    {
      "ders": "6.8.1",
      "s": "cos x aşağıdakilerden hangisine eşittir?",
      "c": [
        "sin(x + π/2)",
        "sin(x − π/2)",
        "sin(x + π)"
      ],
      "a": "Kosinüs grafiği, sinüs grafiğinin π/2 sola kaymışıdır."
    },
    {
      "ders": "6.8.1",
      "s": "y = sin x grafiği neye göre simetriktir?",
      "c": [
        "Orijine",
        "y eksenine",
        "x eksenine"
      ],
      "a": "sin(−x) = −sin x: orijine göre simetrik."
    },
    {
      "ders": "6.8.1",
      "s": "y = cos x grafiği neye göre simetriktir?",
      "c": [
        "y eksenine",
        "Orijine",
        "x eksenine"
      ],
      "a": "cos(−x) = cos x: y eksenine göre simetrik."
    },
    {
      "ders": "6.8.1",
      "s": "Tepe değeri 3, çukur değeri −3 ve periyodu π olan y = a · sin kx (a, k > 0) fonksiyonu hangisidir?",
      "c": [
        "y = 3 sin 2x",
        "y = 3 sin(x/2)",
        "y = 2 sin 3x"
      ],
      "a": "Genlik 3 ⇒ a = 3; 2π/k = π ⇒ k = 2."
    },
    {
      "ders": "6.8.1",
      "s": "y = sin x eğrisi ile y = −1/2 doğrusu [0, 2π] aralığında kaç noktada kesişir?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "7π/6 ve 11π/6: iki kesişim."
    },
    {
      "ders": "6.8.1",
      "s": "cos x = 1/4 denkleminin [0, 2π] aralığında kaç kökü vardır?",
      "c": [
        "2",
        "1",
        "4"
      ],
      "a": "Bir tam dalgada y = 1/4 doğrusu eğriyi iki kez keser."
    },
    {
      "ders": "6.8.1",
      "s": "[0, 2π] aralığında sin x < 0 olan aralık hangisidir?",
      "c": [
        "(π, 2π)",
        "(0, π)",
        "(π/2, 3π/2)"
      ],
      "a": "Sinüs π ile 2π arasında x ekseninin altındadır."
    },
    {
      "ders": "6.8.1",
      "s": "y = 2 cos 4x fonksiyonunun periyodu kaçtır?",
      "c": [
        "π/2",
        "2π",
        "π/4"
      ],
      "a": "T = 2π/4 = π/2; genlik periyodu değiştirmez."
    },
    {
      "ders": "6.8.1",
      "s": "y = sin(x − π/6) fonksiyonunun en büyük değerini aldığı en küçük pozitif x kaçtır?",
      "c": [
        "2π/3",
        "π/3",
        "π/2"
      ],
      "a": "x − π/6 = π/2 ⇒ x = 2π/3."
    },
    {
      "ders": "6.8.1",
      "s": "y = sin x fonksiyonunun tepe noktalarının apsisleri hangisidir?",
      "c": [
        "x = π/2 + 2kπ",
        "x = kπ",
        "x = 3π/2 + 2kπ"
      ],
      "a": "Tepe π/2'de; her 2π'de tekrar eder."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan x fonksiyonunun tanım kümesi nedir?",
      "c": [
        "ℝ − {π/2 + kπ}",
        "ℝ − {kπ}",
        "ℝ"
      ],
      "a": "cos x = 0 olan yerlerde tanjant tanımsızdır."
    },
    {
      "ders": "6.8.2",
      "s": "y = cot x fonksiyonunun tanım kümesi nedir?",
      "c": [
        "ℝ − {kπ}",
        "ℝ − {π/2 + kπ}",
        "[−1, 1]"
      ],
      "a": "sin x = 0 olan x = kπ'lerde kotanjant tanımsızdır."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan x fonksiyonunun değer kümesi nedir?",
      "c": [
        "ℝ",
        "[−1, 1]",
        "ℝ − {0}"
      ],
      "a": "x = 1 doğrusundaki ordinat her gerçek sayıyı alır."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan x fonksiyonunun sıfırları hangisidir?",
      "c": [
        "x = kπ",
        "x = π/2 + kπ",
        "x = π/4 + kπ"
      ],
      "a": "sin x = 0 olan yerlerde tan x = 0."
    },
    {
      "ders": "6.8.2",
      "s": "y = cot x fonksiyonunun sıfırları hangisidir?",
      "c": [
        "x = π/2 + kπ",
        "x = kπ",
        "x = π + 2kπ"
      ],
      "a": "cos x = 0 olan yerlerde cot x = 0."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan 2x fonksiyonunun periyodu kaçtır?",
      "c": [
        "π/2",
        "π",
        "2π"
      ],
      "a": "T = π/|k| = π/2."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan(x/2) fonksiyonunun periyodu kaçtır?",
      "c": [
        "2π",
        "π/2",
        "4π"
      ],
      "a": "T = π : 1/2 = 2π."
    },
    {
      "ders": "6.8.2",
      "s": "y = cot 3x fonksiyonunun periyodu kaçtır?",
      "c": [
        "π/3",
        "2π/3",
        "3π"
      ],
      "a": "T = π/3."
    },
    {
      "ders": "6.8.2",
      "s": "y = 3 tan 4x + 1 fonksiyonunun periyodu kaçtır?",
      "c": [
        "π/4",
        "π/2",
        "4π"
      ],
      "a": "a ve c periyodu değiştirmez: π/4."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan 2x fonksiyonunun asimptotları hangisidir?",
      "c": [
        "x = π/4 + nπ/2",
        "x = π/2 + nπ",
        "x = π/4 + nπ"
      ],
      "a": "2x = π/2 + nπ ⇒ x = π/4 + nπ/2."
    },
    {
      "ders": "6.8.2",
      "s": "y = cot 2x fonksiyonunun asimptotları hangisidir?",
      "c": [
        "x = nπ/2",
        "x = nπ",
        "x = π/4 + nπ/2"
      ],
      "a": "2x = nπ ⇒ x = nπ/2."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan(x − π/4) fonksiyonunun asimptotları hangisidir?",
      "c": [
        "x = 3π/4 + nπ",
        "x = π/4 + nπ",
        "x = π/2 + nπ"
      ],
      "a": "x − π/4 = π/2 + nπ ⇒ x = 3π/4 + nπ."
    },
    {
      "ders": "6.8.2",
      "s": "y = tan x fonksiyonu (−π/2, π/2) aralığında nasıldır?",
      "c": [
        "Artandır",
        "Azalandır",
        "Sabittir"
      ],
      "a": "Tanjant her parçada artandır."
    },
    {
      "ders": "6.8.2",
      "s": "y = cot x fonksiyonu (0, π) aralığında nasıldır?",
      "c": [
        "Azalandır",
        "Artandır",
        "Sabittir"
      ],
      "a": "x arttıkça kesim noktası sola kayar: azalan."
    },
    {
      "ders": "6.8.2",
      "s": "[0, 2π] aralığında cot x'in tanımsız olduğu x'ler hangileridir?",
      "c": [
        "0, π ve 2π",
        "π/2 ve 3π/2",
        "Yalnız π"
      ],
      "a": "sin x = 0 olan yerler: 0, π, 2π."
    },
    {
      "ders": "6.8.2",
      "s": "tan x = −1 denkleminin [0, 2π) aralığındaki kökleri hangileridir?",
      "c": [
        "3π/4 ve 7π/4",
        "π/4 ve 5π/4",
        "3π/4 ve 5π/4"
      ],
      "a": "2. ve 4. bölgede tan x = −1."
    },
    {
      "ders": "6.8.2",
      "s": "y = cot x fonksiyonunun değer kümesi nedir?",
      "c": [
        "ℝ",
        "[−1, 1]",
        "ℝ − {0}"
      ],
      "a": "Kotanjant her gerçek değeri alır (0 dahil, x = π/2'de)."
    }
  ],
  "yks-trig-9": [
    {
      "ders": "6.9.1",
      "s": "arcsin(√3/2) kaçtır?",
      "c": [
        "π/3",
        "2π/3",
        "π/6"
      ],
      "a": "Sinüsü √3/2 olan açılardan sağ yarıda yalnız π/3 vardır."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin(1/2) kaçtır?",
      "c": [
        "π/6",
        "5π/6",
        "π/3"
      ],
      "a": "30° ile 150°'den yalnız 30° sağ yarıdadır."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin(−1/2) kaçtır?",
      "c": [
        "−π/6",
        "7π/6",
        "−π/3"
      ],
      "a": "arcsin(−x) = −arcsin x = −π/6."
    },
    {
      "ders": "6.9.1",
      "s": "arccos(1/2) kaçtır?",
      "c": [
        "π/3",
        "−π/3",
        "π/6"
      ],
      "a": "Üst yarıda apsisi 1/2 olan açı π/3."
    },
    {
      "ders": "6.9.1",
      "s": "arccos(−√2/2) kaçtır?",
      "c": [
        "3π/4",
        "−π/4",
        "5π/4"
      ],
      "a": "arccos(−x) = π − arccos x = π − π/4."
    },
    {
      "ders": "6.9.1",
      "s": "arccos(−√3/2) kaçtır?",
      "c": [
        "5π/6",
        "−π/6",
        "7π/6"
      ],
      "a": "π − π/6 = 5π/6 (üst yarı)."
    },
    {
      "ders": "6.9.1",
      "s": "arctan 1 kaçtır?",
      "c": [
        "π/4",
        "5π/4",
        "π/2"
      ],
      "a": "tan(π/4) = 1 ve π/4 sağ yarıdadır."
    },
    {
      "ders": "6.9.1",
      "s": "arctan(−√3) kaçtır?",
      "c": [
        "−π/3",
        "2π/3",
        "−π/6"
      ],
      "a": "arctan(−x) = −arctan x = −π/3."
    },
    {
      "ders": "6.9.1",
      "s": "arctan(√3/3) kaçtır?",
      "c": [
        "π/6",
        "π/3",
        "7π/6"
      ],
      "a": "tan(π/6) = √3/3."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin 1 kaçtır?",
      "c": [
        "π/2",
        "0",
        "π"
      ],
      "a": "Sağ yarıda ordinatı 1 olan nokta (0, 1): π/2."
    },
    {
      "ders": "6.9.1",
      "s": "arccos 0 kaçtır?",
      "c": [
        "π/2",
        "0",
        "π"
      ],
      "a": "Üst yarıda apsisi 0 olan açı π/2."
    },
    {
      "ders": "6.9.1",
      "s": "arccos(−1) kaçtır?",
      "c": [
        "π",
        "0",
        "−π/2"
      ],
      "a": "Apsisi −1 olan nokta (−1, 0): π."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin(−√2/2) kaçtır?",
      "c": [
        "−π/4",
        "3π/4",
        "7π/4"
      ],
      "a": "−arcsin(√2/2) = −π/4."
    },
    {
      "ders": "6.9.1",
      "s": "arctan 0 kaçtır?",
      "c": [
        "0",
        "π",
        "π/2"
      ],
      "a": "(−π/2, π/2) içinde tanjantı 0 olan açı 0."
    },
    {
      "ders": "6.9.1",
      "s": "sin(arcsin(2/5)) kaçtır?",
      "c": [
        "2/5",
        "5/2",
        "3/5"
      ],
      "a": "sin(arcsin x) = x (−1 ≤ x ≤ 1)."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin(sin(2π/3)) kaçtır?",
      "c": [
        "π/3",
        "2π/3",
        "−π/3"
      ],
      "a": "sin(2π/3) = √3/2; sağ yarıdaki açı π/3."
    },
    {
      "ders": "6.9.1",
      "s": "arccos(cos(−π/3)) kaçtır?",
      "c": [
        "π/3",
        "−π/3",
        "2π/3"
      ],
      "a": "cos(−π/3) = 1/2; üst yarıdaki açı π/3."
    },
    {
      "ders": "6.9.1",
      "s": "cos(arcsin(5/13)) kaçtır?",
      "c": [
        "12/13",
        "5/12",
        "−12/13"
      ],
      "a": "Karşı 5, hipotenüs 13 ⇒ komşu 12; açı dar."
    },
    {
      "ders": "6.9.1",
      "s": "tan(arccos(3/5)) kaçtır?",
      "c": [
        "4/3",
        "3/4",
        "3/5"
      ],
      "a": "Komşu 3, hipotenüs 5 ⇒ karşı 4; tan = 4/3."
    },
    {
      "ders": "6.9.1",
      "s": "sin(arctan(3/4)) kaçtır?",
      "c": [
        "3/5",
        "4/5",
        "3/4"
      ],
      "a": "Karşı 3, komşu 4 ⇒ hipotenüs 5."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin(1/2) + arccos(1/2) toplamı kaçtır?",
      "c": [
        "π/2",
        "π",
        "π/3"
      ],
      "a": "π/6 + π/3 = π/2."
    },
    {
      "ders": "6.9.1",
      "s": "arcsin(sin(π/5)) kaçtır?",
      "c": [
        "π/5",
        "4π/5",
        "−π/5"
      ],
      "a": "π/5 izinli aralıkta (sağ yarıda) olduğundan kendisidir."
    },
    {
      "ders": "6.9.1",
      "s": "y = arcsin x fonksiyonunun tanım kümesi nedir?",
      "c": [
        "[−1, 1]",
        "ℝ",
        "[−π/2, π/2]"
      ],
      "a": "Sinüs değerleri −1 ile 1 arasındadır."
    },
    {
      "ders": "6.9.1",
      "s": "y = arccos x fonksiyonunun aldığı açılar hangi aralıktadır?",
      "c": [
        "[0, π]",
        "[−π/2, π/2]",
        "[−1, 1]"
      ],
      "a": "arccos: üst yarı, 0'dan π'ye."
    },
    {
      "ders": "6.9.1",
      "s": "y = arctan x fonksiyonunun aldığı açılar hangi aralıktadır?",
      "c": [
        "(−π/2, π/2)",
        "[0, π]",
        "[−π/2, π/2]"
      ],
      "a": "Sağ yarı, uçlar hariç: tan(π/2) tanımsız."
    },
    {
      "ders": "6.9.1",
      "s": "sin⁻¹x gösterimi neyi ifade eder?",
      "c": [
        "arcsin x",
        "1/sin x",
        "−sin x"
      ],
      "a": "Buradaki −1 üs değil, ters fonksiyon işaretidir."
    }
  ],
  "yks-trig-10": [
    {
      "ders": "6.10.1",
      "s": "sin 75° kaçtır?",
      "c": [
        "(√6 + √2)/4",
        "(√6 − √2)/4",
        "(√2 + √3)/2"
      ],
      "a": "sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°."
    },
    {
      "ders": "6.10.1",
      "s": "cos 75° kaçtır?",
      "c": [
        "(√6 − √2)/4",
        "(√6 + √2)/4",
        "(√2 − √6)/4"
      ],
      "a": "cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30°."
    },
    {
      "ders": "6.10.1",
      "s": "sin 15° kaçtır?",
      "c": [
        "(√6 − √2)/4",
        "(√6 + √2)/4",
        "(√2 − √6)/4"
      ],
      "a": "sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30°."
    },
    {
      "ders": "6.10.1",
      "s": "cos 15° değeri aşağıdakilerden hangisidir?",
      "c": [
        "(√6 + √2)/4",
        "(√6 − √2)/4",
        "(√3 + 1)/2"
      ],
      "a": "cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30°."
    },
    {
      "ders": "6.10.1",
      "s": "sin 105° kaçtır?",
      "c": [
        "(√6 + √2)/4",
        "(√2 − √6)/4",
        "(√6 − √2)/4"
      ],
      "a": "sin(60° + 45°) = √6/4 + √2/4."
    },
    {
      "ders": "6.10.1",
      "s": "cos 105° değeri aşağıdakilerden hangisidir?",
      "c": [
        "(√2 − √6)/4",
        "(√6 − √2)/4",
        "(√6 + √2)/4"
      ],
      "a": "cos(60° + 45°) = √2/4 − √6/4."
    },
    {
      "ders": "6.10.1",
      "s": "tan 75° kaçtır?",
      "c": [
        "2 + √3",
        "2 − √3",
        "−2 − √3"
      ],
      "a": "tan(45° + 30°) = (1 + √3/3)/(1 − √3/3) = 2 + √3."
    },
    {
      "ders": "6.10.1",
      "s": "tan 15° kaçtır?",
      "c": [
        "2 − √3",
        "2 + √3",
        "√3 − 1"
      ],
      "a": "tan(45° − 30°) = (1 − √3/3)/(1 + √3/3) = 2 − √3."
    },
    {
      "ders": "6.10.1",
      "s": "tan 105° değeri aşağıdakilerden hangisidir?",
      "c": [
        "−2 − √3",
        "2 + √3",
        "−2 + √3"
      ],
      "a": "tan(60° + 45°) = (√3 + 1)/(1 − √3) = −2 − √3."
    },
    {
      "ders": "6.10.1",
      "s": "sin 165° kaçtır?",
      "c": [
        "(√6 − √2)/4",
        "(√6 + √2)/4",
        "(√2 − √6)/4"
      ],
      "a": "sin(120° + 45°) = (√3/2)(√2/2) + (−1/2)(√2/2)."
    },
    {
      "ders": "6.10.1",
      "s": "cos 165° kaçtır?",
      "c": [
        "−(√6 + √2)/4",
        "(√6 + √2)/4",
        "(√2 − √6)/4"
      ],
      "a": "cos(120° + 45°) = (−1/2)(√2/2) − (√3/2)(√2/2)."
    },
    {
      "ders": "6.10.1",
      "s": "cos(π/12) kaçtır?",
      "c": [
        "(√6 + √2)/4",
        "(√6 − √2)/4",
        "√3/2"
      ],
      "a": "π/12 = 15° = 45° − 30°."
    },
    {
      "ders": "6.10.1",
      "s": "sin(7π/12) kaçtır?",
      "c": [
        "(√6 + √2)/4",
        "(√6 − √2)/4",
        "(√2 − √6)/4"
      ],
      "a": "7π/12 = 105° = 60° + 45°."
    },
    {
      "ders": "6.10.1",
      "s": "sin(a + b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "sin a · cos b + cos a · sin b",
        "sin a · cos b − cos a · sin b",
        "sin a + sin b"
      ],
      "a": "Sinüste karışık çarpımlar toplanır."
    },
    {
      "ders": "6.10.1",
      "s": "cos(a + b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos a · cos b − sin a · sin b",
        "cos a · cos b + sin a · sin b",
        "cos a + cos b"
      ],
      "a": "Kosinüste aynı adlar çarpılır, araya eksi gelir."
    },
    {
      "ders": "6.10.1",
      "s": "cos(a − b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos a · cos b + sin a · sin b",
        "cos a · cos b − sin a · sin b",
        "cos a − cos b"
      ],
      "a": "b yerine −b: kosinüste farkta işaret +."
    },
    {
      "ders": "6.10.1",
      "s": "sin(a − b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "sin a · cos b − cos a · sin b",
        "sin a · cos b + cos a · sin b",
        "cos a · sin b − sin a · cos b"
      ],
      "a": "b yerine −b: sinüste ortadaki işaret −."
    },
    {
      "ders": "6.10.1",
      "s": "tan(a + b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "(tan a + tan b)/(1 − tan a · tan b)",
        "(tan a + tan b)/(1 + tan a · tan b)",
        "tan a + tan b"
      ],
      "a": "sin(a + b)/cos(a + b), pay ve payda cos a · cos b'ye bölünür."
    },
    {
      "ders": "6.10.1",
      "s": "tan(a − b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "(tan a − tan b)/(1 + tan a · tan b)",
        "(tan a − tan b)/(1 − tan a · tan b)",
        "(tan a + tan b)/(1 + tan a · tan b)"
      ],
      "a": "Farkta pay −, payda +."
    },
    {
      "ders": "6.10.1",
      "s": "sin 50° · cos 10° + cos 50° · sin 10° ifadesinin değeri kaçtır?",
      "c": [
        "√3/2",
        "1/2",
        "√2/2"
      ],
      "a": "sin(50° + 10°) = sin 60°."
    },
    {
      "ders": "6.10.1",
      "s": "cos 80° · cos 20° + sin 80° · sin 20° ifadesinin değeri kaçtır?",
      "c": [
        "1/2",
        "√3/2",
        "−1/2"
      ],
      "a": "cos(80° − 20°) = cos 60°."
    },
    {
      "ders": "6.10.1",
      "s": "sin 70° · cos 25° − cos 70° · sin 25° ifadesinin değeri kaçtır?",
      "c": [
        "√2/2",
        "√3/2",
        "1/2"
      ],
      "a": "sin(70° − 25°) = sin 45°."
    },
    {
      "ders": "6.10.1",
      "s": "cos 100° · cos 20° − sin 100° · sin 20° ifadesinin değeri kaçtır?",
      "c": [
        "−1/2",
        "1/2",
        "−√3/2"
      ],
      "a": "cos(100° + 20°) = cos 120°."
    },
    {
      "ders": "6.10.1",
      "s": "(tan 70° − tan 10°)/(1 + tan 70° · tan 10°) ifadesinin değeri kaçtır?",
      "c": [
        "√3",
        "√3/3",
        "1"
      ],
      "a": "tan(70° − 10°) = tan 60°."
    },
    {
      "ders": "6.10.1",
      "s": "tan a = 1/2 ve tan b = 1/3 ise tan(a + b) kaçtır?",
      "c": [
        "1",
        "5/6",
        "−1"
      ],
      "a": "(1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1."
    },
    {
      "ders": "6.10.1",
      "s": "tan a = 4 ve tan b = 3 ise tan(a − b) kaçtır?",
      "c": [
        "1/13",
        "−1/11",
        "−7/11"
      ],
      "a": "(4 − 3)/(1 + 12) = 1/13."
    },
    {
      "ders": "6.10.1",
      "s": "x ve y dar açılar; sin x = 3/5 ve sin y = 5/13 ise sin(x + y) kaçtır?",
      "c": [
        "56/65",
        "16/65",
        "33/65"
      ],
      "a": "cos x = 4/5, cos y = 12/13: 36/65 + 20/65."
    },
    {
      "ders": "6.10.1",
      "s": "x ve y dar açılar; cos x = 4/5 ve cos y = 12/13 ise cos(x − y) kaçtır?",
      "c": [
        "63/65",
        "33/65",
        "56/65"
      ],
      "a": "sin x = 3/5, sin y = 5/13: 48/65 + 15/65."
    },
    {
      "ders": "6.10.1",
      "s": "cos(−b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos b",
        "−cos b",
        "sin b"
      ],
      "a": "b ve −b noktalarının apsisleri aynıdır."
    },
    {
      "ders": "6.10.1",
      "s": "sin(−b) aşağıdakilerden hangisine eşittir?",
      "c": [
        "−sin b",
        "sin b",
        "−cos b"
      ],
      "a": "b ve −b noktalarının ordinatları zıttır."
    }
  ],
  "yks-trig-11": [
    {
      "ders": "6.11.1",
      "s": "sin 2a aşağıdakilerden hangisine eşittir?",
      "c": [
        "2 sin a · cos a",
        "2 sin a",
        "cos²a − sin²a"
      ],
      "a": "sin(a + a) = sin a cos a + cos a sin a."
    },
    {
      "ders": "6.11.1",
      "s": "cos 2a aşağıdakilerden hangisine eşittir?",
      "c": [
        "cos²a − sin²a",
        "2 sin a · cos a",
        "1 − 2cos²a"
      ],
      "a": "cos(a + a) = cos a cos a − sin a sin a."
    },
    {
      "ders": "6.11.1",
      "s": "Yalnız cos a kullanılarak cos 2a nasıl yazılır?",
      "c": [
        "2cos²a − 1",
        "1 − 2cos²a",
        "2 cos a − 1"
      ],
      "a": "sin²a = 1 − cos²a yerine konur."
    },
    {
      "ders": "6.11.1",
      "s": "Yalnız sin a kullanılarak cos 2a nasıl yazılır?",
      "c": [
        "1 − 2sin²a",
        "2sin²a − 1",
        "1 − sin²a"
      ],
      "a": "cos²a = 1 − sin²a yerine konur."
    },
    {
      "ders": "6.11.1",
      "s": "tan 2a aşağıdakilerden hangisine eşittir?",
      "c": [
        "2 tan a/(1 − tan²a)",
        "2 tan a/(1 + tan²a)",
        "2 tan a"
      ],
      "a": "tan(a + a) formülünde b yerine a."
    },
    {
      "ders": "6.11.1",
      "s": "sin 4x aşağıdakilerden hangisine eşittir?",
      "c": [
        "2 sin 2x · cos 2x",
        "4 sin x · cos x",
        "2 sin 4x · cos 4x"
      ],
      "a": "4x, 2x'in iki katıdır."
    },
    {
      "ders": "6.11.1",
      "s": "2 sin 15° · cos 15° ifadesinin değeri kaçtır?",
      "c": [
        "1/2",
        "√3/2",
        "1/4"
      ],
      "a": "2 sin a cos a = sin 2a: sin 30°."
    },
    {
      "ders": "6.11.1",
      "s": "sin 22,5° · cos 22,5° çarpımı kaçtır?",
      "c": [
        "√2/4",
        "√2/2",
        "1/2"
      ],
      "a": "Yarısı sin 45° / 2 = √2/4."
    },
    {
      "ders": "6.11.1",
      "s": "cos²22,5° − sin²22,5° ifadesinin değeri kaçtır?",
      "c": [
        "√2/2",
        "1/2",
        "1"
      ],
      "a": "cos 2a = cos²a − sin²a: cos 45°."
    },
    {
      "ders": "6.11.1",
      "s": "2cos²15° − 1 ifadesinin değeri kaçtır?",
      "c": [
        "√3/2",
        "1/2",
        "√3/4"
      ],
      "a": "2cos²a − 1 = cos 2a: cos 30°."
    },
    {
      "ders": "6.11.1",
      "s": "1 − 2sin²75° ifadesinin değeri kaçtır?",
      "c": [
        "−√3/2",
        "√3/2",
        "−1/2"
      ],
      "a": "1 − 2sin²a = cos 2a: cos 150° = −√3/2."
    },
    {
      "ders": "6.11.1",
      "s": "2 tan 22,5°/(1 − tan²22,5°) ifadesinin değeri kaçtır?",
      "c": [
        "1",
        "√3",
        "1/2"
      ],
      "a": "tan 2a formülü: tan 45° = 1."
    },
    {
      "ders": "6.11.1",
      "s": "2 tan 15°/(1 − tan²15°) ifadesinin değeri kaçtır?",
      "c": [
        "√3/3",
        "√3",
        "1"
      ],
      "a": "tan 30° = √3/3."
    },
    {
      "ders": "6.11.1",
      "s": "sin 120° · cos 120° çarpımı kaçtır?",
      "c": [
        "−√3/4",
        "√3/4",
        "−√3/2"
      ],
      "a": "(1/2) · sin 240° = (1/2) · (−√3/2)."
    },
    {
      "ders": "6.11.1",
      "s": "8 sin 15° · cos 15° · cos 30° ifadesinin değeri kaçtır?",
      "c": [
        "√3",
        "√3/2",
        "2√3"
      ],
      "a": "4 sin 30° cos 30° = 2 sin 60° = √3."
    },
    {
      "ders": "6.11.1",
      "s": "a dar açı ve sin a = 4/5 ise sin 2a kaçtır?",
      "c": [
        "24/25",
        "8/5",
        "−7/25"
      ],
      "a": "cos a = 3/5: 2 · 4/5 · 3/5 = 24/25."
    },
    {
      "ders": "6.11.1",
      "s": "cos a = 1/3 ise cos 2a kaçtır?",
      "c": [
        "−7/9",
        "7/9",
        "−1/3"
      ],
      "a": "Yalnız cos verildi: 2 · 1/9 − 1 = −7/9."
    },
    {
      "ders": "6.11.1",
      "s": "sin a = 1/3 ise cos 2a kaçtır?",
      "c": [
        "7/9",
        "−7/9",
        "2/3"
      ],
      "a": "Yalnız sin verildi: 1 − 2 · 1/9 = 7/9."
    },
    {
      "ders": "6.11.1",
      "s": "tan a = 3 ise tan 2a kaçtır?",
      "c": [
        "−3/4",
        "3/4",
        "6"
      ],
      "a": "2 · 3/(1 − 9) = 6/(−8) = −3/4."
    },
    {
      "ders": "6.11.1",
      "s": "a dar açı ve tan a = 1/2 ise sin 2a kaçtır?",
      "c": [
        "4/5",
        "3/5",
        "1"
      ],
      "a": "Dik üçgen 1, 2, √5: 2 · (1/√5)(2/√5) = 4/5."
    },
    {
      "ders": "6.11.1",
      "s": "sin 10° = m ise cos 20°'nin m türünden eşiti nedir?",
      "c": [
        "1 − 2m²",
        "2m² − 1",
        "1 − m²"
      ],
      "a": "Yalnız sin verildi: cos 20° = 1 − 2sin²10°."
    },
    {
      "ders": "6.11.1",
      "s": "cos²15° kaçtır?",
      "c": [
        "(2 + √3)/4",
        "(2 − √3)/4",
        "(1 + √3)/2"
      ],
      "a": "cos²(a/2) = (1 + cos a)/2: (1 + √3/2)/2."
    },
    {
      "ders": "6.11.1",
      "s": "cos²(π/8) kaçtır?",
      "c": [
        "(2 + √2)/4",
        "(2 − √2)/4",
        "√2/2"
      ],
      "a": "(1 + cos(π/4))/2 = (2 + √2)/4."
    },
    {
      "ders": "6.11.1",
      "s": "(1 + cos 2x)/sin 2x ifadesinin en sade hâli nedir?",
      "c": [
        "cot x",
        "tan x",
        "1"
      ],
      "a": "2cos²x/(2 sin x cos x) = cos x/sin x."
    },
    {
      "ders": "6.11.1",
      "s": "(1 − cos 2x)/(1 + cos 2x) ifadesinin en sade hâli nedir?",
      "c": [
        "tan²x",
        "cot²x",
        "tan x"
      ],
      "a": "2sin²x/2cos²x = tan²x."
    },
    {
      "ders": "6.11.1",
      "s": "sin 2x/sin x ifadesinin en sade hâli nedir?",
      "c": [
        "2 cos x",
        "2 sin x",
        "cos x"
      ],
      "a": "2 sin x cos x / sin x = 2 cos x."
    },
    {
      "ders": "6.11.1",
      "s": "cos 2x/(cos x + sin x) ifadesinin en sade hâli nedir?",
      "c": [
        "cos x − sin x",
        "cos x + sin x",
        "1"
      ],
      "a": "cos²x − sin²x = (cos x − sin x)(cos x + sin x)."
    },
    {
      "ders": "6.11.1",
      "s": "1 − cos 2x aşağıdakilerden hangisine eşittir?",
      "c": [
        "2sin²x",
        "sin²x",
        "2cos²x"
      ],
      "a": "cos 2x = 1 − 2sin²x ⇒ 1 − cos 2x = 2sin²x."
    },
    {
      "ders": "6.11.1",
      "s": "1 + cos a aşağıdakilerden hangisine eşittir?",
      "c": [
        "2cos²(a/2)",
        "2sin²(a/2)",
        "cos²(a/2)"
      ],
      "a": "cos a = 2cos²(a/2) − 1 ⇒ 1 + cos a = 2cos²(a/2)."
    }
  ],
  "yks-trig-12": [
    {
      "ders": "6.12.1",
      "s": "sin x = 1/2 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/6 + 2kπ ya da x = 5π/6 + 2kπ",
        "x = ±π/6 + 2kπ",
        "x = π/6 + kπ"
      ],
      "a": "sin x = sin α ⇒ x = α + 2kπ ya da π − α + 2kπ."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = 1/2 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = ±π/3 + 2kπ",
        "x = π/3 + 2kπ ya da x = 2π/3 + 2kπ",
        "x = π/3 + kπ"
      ],
      "a": "cos x = cos α ⇒ x = ±α + 2kπ."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = −√2/2 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = 5π/4 + 2kπ ya da x = 7π/4 + 2kπ",
        "x = ±3π/4 + 2kπ",
        "x = π/4 + 2kπ ya da x = 3π/4 + 2kπ"
      ],
      "a": "Ordinatı −√2/2 olan noktalar 3. ve 4. bölgede: 5π/4 ve 7π/4."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = −1/2 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = ±2π/3 + 2kπ",
        "x = ±π/3 + 2kπ",
        "x = 2π/3 + kπ"
      ],
      "a": "cos(2π/3) = −1/2; papyon: ±α + 2kπ."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = 1 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/2 + 2kπ",
        "x = kπ",
        "x = π/2 + kπ"
      ],
      "a": "Ordinatı 1 olan tek nokta (0, 1)."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = 0 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/2 + kπ",
        "x = kπ",
        "x = 2kπ"
      ],
      "a": "Apsisi 0 olan noktalar (0, 1) ve (0, −1)."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = 0 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = kπ",
        "x = π/2 + kπ",
        "x = 2kπ"
      ],
      "a": "Ordinatı 0 olan noktalar (1, 0) ve (−1, 0)."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = −1 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π + 2kπ",
        "x = 2kπ",
        "x = π/2 + kπ"
      ],
      "a": "Apsisi −1 olan tek nokta (−1, 0)."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = 3/2 denkleminin çözümü nedir?",
      "c": [
        "Çözümü yoktur",
        "x = π/2 + 2kπ",
        "x = kπ"
      ],
      "a": "−1 ≤ sin x ≤ 1; 3/2 > 1."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = √3/2 denkleminin [0, 2π) aralığındaki kökleri hangileridir?",
      "c": [
        "π/6 ve 11π/6",
        "π/6 ve 5π/6",
        "π/3 ve 5π/3"
      ],
      "a": "±π/6 + 2kπ: k = 0 ve k = 1 için π/6, 11π/6."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = −1/2 denkleminin [0, 2π) aralığındaki kökleri hangileridir?",
      "c": [
        "7π/6 ve 11π/6",
        "5π/6 ve 7π/6",
        "π/6 ve 5π/6"
      ],
      "a": "Ordinat negatif: 3. ve 4. bölge."
    },
    {
      "ders": "6.12.1",
      "s": "2 sin x − √3 = 0 denkleminin [0°, 360°) aralığındaki kökleri hangileridir?",
      "c": [
        "60° ve 120°",
        "30° ve 150°",
        "60° ve 300°"
      ],
      "a": "sin x = √3/2: 60° ve 180° − 60°."
    },
    {
      "ders": "6.12.1",
      "s": "2 cos x + √2 = 0 denkleminin [0°, 360°) aralığındaki kökleri hangileridir?",
      "c": [
        "135° ve 225°",
        "45° ve 315°",
        "135° ve 315°"
      ],
      "a": "cos x = −√2/2: ±135° + k · 360°."
    },
    {
      "ders": "6.12.1",
      "s": "sin 2x = √3/2 denkleminin [0°, 360°) aralığında kaç kökü vardır?",
      "c": [
        "4",
        "2",
        "8"
      ],
      "a": "x = 30° + k · 180° ya da 60° + k · 180°: 30°, 60°, 210°, 240°."
    },
    {
      "ders": "6.12.1",
      "s": "cos 2x = 1/2 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = ±30° + k · 180°",
        "x = ±30° + k · 360°",
        "x = ±60° + k · 180°"
      ],
      "a": "2x = ±60° + k · 360°; her terim 2'ye bölünür."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = 1/2 denkleminin [0, 4π) aralığında kaç kökü vardır?",
      "c": [
        "4",
        "2",
        "3"
      ],
      "a": "Her tam turda 2 kök; iki tur: 4."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = 1/3 denkleminin [0, 2π] aralığında kaç kökü vardır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "x = 1/3 doğrusu çemberi iki noktada keser."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = sin α denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = α + 2kπ ya da x = π − α + 2kπ",
        "x = ±α + 2kπ",
        "x = α + kπ"
      ],
      "a": "Kelebek: aynı ordinatlı iki nokta α ve π − α."
    },
    {
      "ders": "6.12.1",
      "s": "cos x = cos α denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = ±α + 2kπ",
        "x = α + 2kπ ya da x = π − α + 2kπ",
        "x = α + kπ"
      ],
      "a": "Papyon: aynı apsisli iki nokta α ve −α."
    },
    {
      "ders": "6.12.1",
      "s": "sin x = 1/2 denkleminin [0, 2π) aralığındaki köklerinin toplamı kaçtır?",
      "c": [
        "π",
        "2π",
        "π/3"
      ],
      "a": "π/6 + 5π/6 = π."
    },
    {
      "ders": "6.12.1",
      "s": "cos(x − 20°) = 1/2 denkleminin [0°, 360°) aralığındaki kökleri hangileridir?",
      "c": [
        "80° ve 320°",
        "40° ve 80°",
        "80° ve 300°"
      ],
      "a": "x − 20° = ±60° + k · 360° ⇒ x = 80° ya da x = −40° + 360° = 320°."
    },
    {
      "ders": "6.12.2",
      "s": "tan x = √3/3 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/6 + kπ",
        "x = π/6 + 2kπ",
        "x = π/3 + kπ"
      ],
      "a": "tan(π/6) = √3/3; tanjantta kπ eklenir."
    },
    {
      "ders": "6.12.2",
      "s": "tan x = −1 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = 3π/4 + kπ",
        "x = π/4 + kπ",
        "x = 3π/4 + 2kπ"
      ],
      "a": "tan(3π/4) = −1; periyot π."
    },
    {
      "ders": "6.12.2",
      "s": "cot x = 1 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/4 + kπ",
        "x = π/4 + 2kπ",
        "x = 3π/4 + kπ"
      ],
      "a": "cot(π/4) = 1; cot x = cot α ⇒ x = α + kπ."
    },
    {
      "ders": "6.12.2",
      "s": "cot x = √3 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/6 + kπ",
        "x = π/3 + kπ",
        "x = π/6 + 2kπ"
      ],
      "a": "cot(π/6) = √3."
    },
    {
      "ders": "6.12.2",
      "s": "cot x = −√3/3 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = 2π/3 + kπ",
        "x = π/3 + kπ",
        "x = 5π/6 + kπ"
      ],
      "a": "cot(2π/3) = (−1/2)/(√3/2) = −√3/3."
    },
    {
      "ders": "6.12.2",
      "s": "tan x = tan α denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = α + kπ",
        "x = α + 2kπ",
        "x = ±α + 2kπ"
      ],
      "a": "x ile x + π'nin tanjantı aynıdır: yarım tur eklenir."
    },
    {
      "ders": "6.12.2",
      "s": "tan x = −√3 denkleminin [0, 2π) aralığındaki kökleri hangileridir?",
      "c": [
        "2π/3 ve 5π/3",
        "π/3 ve 4π/3",
        "2π/3 ve 4π/3"
      ],
      "a": "2π/3 + kπ: k = 0, 1."
    },
    {
      "ders": "6.12.2",
      "s": "sin x = cos x denkleminin [0, 2π) aralığındaki kökleri hangileridir?",
      "c": [
        "π/4 ve 5π/4",
        "π/4 ve 3π/4",
        "π/4 ve 7π/4"
      ],
      "a": "cos x'e böl: tan x = 1 ⇒ x = π/4 + kπ."
    },
    {
      "ders": "6.12.2",
      "s": "sin x = √3 · cos x denkleminin [0°, 180°) aralığındaki kökü kaç derecedir?",
      "c": [
        "60°",
        "30°",
        "120°"
      ],
      "a": "tan x = √3 ⇒ x = 60°."
    },
    {
      "ders": "6.12.2",
      "s": "sin x · (2 cos x − 1) = 0 denkleminin [0, 2π) aralığında kaç kökü vardır?",
      "c": [
        "4",
        "2",
        "3"
      ],
      "a": "sin x = 0: 0, π; cos x = 1/2: π/3, 5π/3."
    },
    {
      "ders": "6.12.2",
      "s": "2cos²x + cos x − 1 = 0 denkleminin [0, 2π) aralığında kaç kökü vardır?",
      "c": [
        "3",
        "2",
        "4"
      ],
      "a": "(2t − 1)(t + 1) = 0: cos x = 1/2 (2 kök) ya da cos x = −1 (1 kök)."
    },
    {
      "ders": "6.12.2",
      "s": "sin²x = 1/4 denkleminin [0, 2π) aralığında kaç kökü vardır?",
      "c": [
        "4",
        "2",
        "1"
      ],
      "a": "sin x = 1/2 ya da sin x = −1/2: her birinden 2 kök."
    },
    {
      "ders": "6.12.2",
      "s": "sin 2x = √3 · sin x denkleminin [0, π] aralığında kaç kökü vardır?",
      "c": [
        "3",
        "1",
        "2"
      ],
      "a": "sin x · (2 cos x − √3) = 0: 0, π ve π/6."
    },
    {
      "ders": "6.12.2",
      "s": "tan 2x = 1 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/8 + kπ/2",
        "x = π/8 + kπ",
        "x = π/4 + kπ"
      ],
      "a": "2x = π/4 + kπ; her terim 2'ye bölünür."
    },
    {
      "ders": "6.12.2",
      "s": "tan x = 2 denkleminin [0, 2π) aralığında kaç kökü vardır?",
      "c": [
        "2",
        "1",
        "4"
      ],
      "a": "Periyot π: her yarım turda bir kök."
    },
    {
      "ders": "6.12.2",
      "s": "cot x = 0 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = π/2 + kπ",
        "x = kπ",
        "x = π/2 + 2kπ"
      ],
      "a": "cos x = 0 olan yerler (sin x ≠ 0)."
    },
    {
      "ders": "6.12.2",
      "s": "tan(x − π/6) = 1 denkleminin genel çözümü hangisidir? (k ∈ ℤ)",
      "c": [
        "x = 5π/12 + kπ",
        "x = π/12 + kπ",
        "x = 5π/12 + 2kπ"
      ],
      "a": "x − π/6 = π/4 + kπ ⇒ x = 5π/12 + kπ."
    },
    {
      "ders": "6.12.2",
      "s": "sin x · cos x = sin x denkleminin [0, 2π) aralığında kaç kökü vardır?",
      "c": [
        "2",
        "1",
        "3"
      ],
      "a": "sin x (cos x − 1) = 0: 0 ve π."
    }
  ]
};
  var dy = {
  "yks-trig-1": [
    [
      "6.1.1",
      "π radyanlık açı 180°'dir.",
      true
    ],
    [
      "6.1.1",
      "1° = 60″'dir.",
      false,
      "doğrusu: 1° = 60′ (dakika), 1′ = 60″ (saniye)."
    ],
    [
      "6.1.1",
      "m(AÔB) = 40° ise m(BÔA) = −40°'dir.",
      true
    ],
    [
      "6.1.1",
      "Saat yönünde ölçülen açılar pozitif yönlüdür.",
      false,
      "doğrusu: saat yönü negatif yön, saat yönünün tersi pozitif yöndür."
    ],
    [
      "6.1.1",
      "π/6 radyanlık açı 30°'dir.",
      true
    ],
    [
      "6.1.1",
      "1 radyanlık açı 1°'den küçüktür.",
      false,
      "doğrusu: 1 radyan ≈ 57,3°, 1°'den çok büyüktür."
    ],
    [
      "6.1.1",
      "3π/4 radyanlık açı 135°'dir.",
      true
    ],
    [
      "6.1.1",
      "π = 180 yazılabilir.",
      false,
      "doğrusu: π ≈ 3,14 bir sayıdır; π radyanlık açı 180°'dir."
    ],
    [
      "6.1.2",
      "Birim çemberin yarıçapı 1 birimdir.",
      true
    ],
    [
      "6.1.2",
      "(1/2, 1/2) noktası birim çemberin üzerindedir.",
      false,
      "doğrusu: 1/4 + 1/4 = 1/2 ≠ 1, üzerinde değildir."
    ],
    [
      "6.1.2",
      "Birim çemberde açılar A(1, 0) noktasından ölçülür.",
      true
    ],
    [
      "6.1.2",
      "4. bölgedeki noktaların apsisi negatiftir.",
      false,
      "doğrusu: 4. bölgede apsis pozitif, ordinat negatiftir."
    ],
    [
      "6.1.2",
      "Birim çember üzerindeki her noktanın apsisi −1 ile 1 arasındadır.",
      true
    ],
    [
      "6.1.2",
      "(0,6; 0,8) noktası birim çemberin üzerindedir.",
      true
    ],
    [
      "6.1.2",
      "2. bölgedeki noktaların ordinatı negatiftir.",
      false,
      "doğrusu: 2. bölgede ordinat pozitiftir."
    ],
    [
      "6.1.3",
      "Esas ölçü 0° ile 360° arasındadır (0° dahil, 360° hariç).",
      true
    ],
    [
      "6.1.3",
      "−30°'lik açının esas ölçüsü 30°'dir.",
      false,
      "doğrusu: −30° + 360° = 330°."
    ],
    [
      "6.1.3",
      "390° ile 30°'lik açıların bitiş kenarları aynıdır.",
      true
    ],
    [
      "6.1.3",
      "210° ile 30°'lik açıların bitiş kenarları aynıdır.",
      false,
      "doğrusu: 210° = 30° + 180°; yarım tur farklıdır."
    ],
    [
      "6.1.3",
      "17π radyanlık açının esas ölçüsü π'dir.",
      true
    ],
    [
      "6.1.3",
      "800°'lik açının esas ölçüsü 80°'dir.",
      true
    ],
    [
      "6.1.3",
      "−π/3 radyanlık açının esas ölçüsü π/3'tür.",
      false,
      "doğrusu: −π/3 + 2π = 5π/3."
    ],
    [
      "6.1.3",
      "20π radyanlık açının esas ölçüsü 0'dır.",
      true
    ]
  ],
  "yks-trig-2": [
    [
      "6.2.1",
      "Sinüs, birim çemberdeki noktanın ordinatıdır.",
      true
    ],
    [
      "6.2.1",
      "sin 200° > 0'dır.",
      false,
      "doğrusu: 200° 3. bölgede, sin 200° < 0."
    ],
    [
      "6.2.1",
      "sin 50° = sin 130°'dir.",
      true
    ],
    [
      "6.2.1",
      "sin²x'in en küçük değeri −1'dir.",
      false,
      "doğrusu: kare negatif olamaz; en küçük değer 0'dır."
    ],
    [
      "6.2.1",
      "1. bölgede açı büyüdükçe sinüs artar.",
      true
    ],
    [
      "6.2.1",
      "Her α için sin 2α = 2 sin α'dır.",
      false,
      "doğrusu: sin bir fonksiyondur; α = 90° için sin 180° = 0, 2 sin 90° = 2."
    ],
    [
      "6.2.1",
      "sin 300° negatiftir.",
      true
    ],
    [
      "6.2.2",
      "Kosinüs, birim çemberdeki noktanın apsisidir.",
      true
    ],
    [
      "6.2.2",
      "cos 120° > 0'dır.",
      false,
      "doğrusu: 120° 2. bölgede, cos 120° < 0."
    ],
    [
      "6.2.2",
      "cos 30° = cos 330°'dir.",
      true
    ],
    [
      "6.2.2",
      "1. bölgede açı büyüdükçe kosinüs artar.",
      false,
      "doğrusu: 1. bölgede kosinüs 1'den 0'a azalır."
    ],
    [
      "6.2.2",
      "Her α için −1 ≤ cos α ≤ 1'dir.",
      true
    ],
    [
      "6.2.2",
      "cos 150° = cos 210°'dir.",
      true
    ],
    [
      "6.2.2",
      "cos 250° pozitiftir.",
      false,
      "doğrusu: 250° 3. bölgede, kosinüs negatiftir."
    ],
    [
      "6.2.3",
      "tan(180° + α) = tan α'dır.",
      true
    ],
    [
      "6.2.3",
      "tan 90° = 0'dır.",
      false,
      "doğrusu: tan 90° = 1/0, tanımsızdır."
    ],
    [
      "6.2.3",
      "2. bölgede tanjant negatiftir.",
      true
    ],
    [
      "6.2.3",
      "Tanjantın en büyük değeri 1'dir.",
      false,
      "doğrusu: tanjant her reel değeri alır; en büyük değeri yoktur."
    ],
    [
      "6.2.3",
      "Her bölgede açı büyüdükçe tanjant artar.",
      true
    ],
    [
      "6.2.3",
      "tan 300° pozitiftir.",
      false,
      "doğrusu: 300° 4. bölgede, tan 300° < 0."
    ],
    [
      "6.2.3",
      "1. bölgede tan α > sin α'dır.",
      true
    ],
    [
      "6.2.4",
      "cot(180° + α) = cot α'dır.",
      true
    ],
    [
      "6.2.4",
      "cot 0° = 0'dır.",
      false,
      "doğrusu: cot 0° = 1/0, tanımsızdır."
    ],
    [
      "6.2.4",
      "tan α · cot α = 1 bağıntısı α = 90° için de kullanılır.",
      false,
      "doğrusu: 90°'de tan tanımsızdır, çarpım yoktur."
    ],
    [
      "6.2.4",
      "Kotanjantın işareti her bölgede tanjantınkiyle aynıdır.",
      true
    ],
    [
      "6.2.4",
      "cot 90° = 0'dır.",
      true
    ],
    [
      "6.2.4",
      "3. bölgede kotanjant negatiftir.",
      false,
      "doğrusu: 3. bölgede cot α > 0."
    ],
    [
      "6.2.4",
      "Her bölgede açı büyüdükçe kotanjant azalır.",
      true
    ]
  ],
  "yks-trig-3": [
    [
      "6.3.1",
      "sin 30° = 1/2.",
      true
    ],
    [
      "6.3.1",
      "cos 45° = √2/2.",
      true
    ],
    [
      "6.3.1",
      "tan 60° = √3.",
      true
    ],
    [
      "6.3.1",
      "cot 30° = √3.",
      true
    ],
    [
      "6.3.1",
      "sec 60° = 2.",
      true
    ],
    [
      "6.3.1",
      "cosec 30° = 2.",
      true
    ],
    [
      "6.3.1",
      "sec 0° = 1.",
      true
    ],
    [
      "6.3.1",
      "cosec 90° = 1.",
      true
    ],
    [
      "6.3.1",
      "tan 90° tanımsızdır.",
      true
    ],
    [
      "6.3.1",
      "sin 30° = cos 60°.",
      true
    ],
    [
      "6.3.1",
      "tan 30° = cot 60°.",
      true
    ],
    [
      "6.3.1",
      "cos 60° = √3/2.",
      false,
      "doğrusu: cos 60° = 1/2."
    ],
    [
      "6.3.1",
      "tan 30° = √3.",
      false,
      "doğrusu: tan 30° = √3/3."
    ],
    [
      "6.3.1",
      "sin 45° = 1/2.",
      false,
      "doğrusu: sin 45° = √2/2."
    ],
    [
      "6.3.1",
      "cot 60° = √3.",
      false,
      "doğrusu: cot 60° = √3/3."
    ],
    [
      "6.3.1",
      "sec 30° = 2.",
      false,
      "doğrusu: sec 30° = 2√3/3."
    ],
    [
      "6.3.1",
      "cosec 45° = √2/2.",
      false,
      "doğrusu: cosec 45° = √2."
    ],
    [
      "6.3.1",
      "cot 0° = 0.",
      false,
      "doğrusu: cot 0° tanımsızdır."
    ],
    [
      "6.3.1",
      "sec 90° = 0.",
      false,
      "doğrusu: sec 90° tanımsızdır."
    ],
    [
      "6.3.1",
      "cos 0° = 0.",
      false,
      "doğrusu: cos 0° = 1."
    ],
    [
      "6.3.1",
      "sin π/3 = 1/2.",
      false,
      "doğrusu: sin π/3 = √3/2."
    ],
    [
      "6.3.1",
      "cosec 0° tanımsızdır.",
      true
    ],
    [
      "6.3.2",
      "0° < α < 90° ve sin α = 5/13 ise cos α = 12/13'tür.",
      true
    ],
    [
      "6.3.2",
      "Hipotenüs k ise α'nın karşısındaki dik kenar k · cos α'dır.",
      false,
      "doğrusu: karşı dik kenar k · sin α, komşu dik kenar k · cos α'dır."
    ],
    [
      "6.3.2",
      "8, 15 ve 17 bir dik üçgenin kenar uzunlukları olabilir.",
      true
    ],
    [
      "6.3.2",
      "0° < α < 90° ve tan α = 3/4 ise sin α = 3/4'tür.",
      false,
      "doğrusu: hipotenüs 5 olur, sin α = 3/5."
    ],
    [
      "6.3.2",
      "Güneş ışınları yerle α açısı yapıyorsa direğin boyu, gölge · tan α'dır.",
      true
    ],
    [
      "6.3.2",
      "6, 8 ve 10 bir dik üçgenin kenar uzunluklarıdır.",
      true
    ],
    [
      "6.3.2",
      "sin α = 5/13 verildiğinde oranları bulmak için kenarların gerçek uzunluğunu bilmek gerekir.",
      false,
      "doğrusu: kenarlar 5k ve 13k olsa da oranlarda k sadeleşir."
    ],
    [
      "6.3.3",
      "tan 270° tanımsızdır.",
      true
    ],
    [
      "6.3.3",
      "cot 180° = 0.",
      false,
      "doğrusu: cot 180° tanımsızdır."
    ],
    [
      "6.3.3",
      "sin 270° = −1.",
      true
    ],
    [
      "6.3.3",
      "cos 90° = 1.",
      false,
      "doğrusu: cos 90° = 0."
    ],
    [
      "6.3.3",
      "cot 270° = 0.",
      true
    ],
    [
      "6.3.3",
      "tan 0° tanımsızdır.",
      false,
      "doğrusu: tan 0° = 0."
    ],
    [
      "6.3.3",
      "−90°'lik açının esas ölçüsü 270°'dir.",
      true
    ]
  ],
  "yks-trig-4": [
    [
      "6.4.1",
      "sin 150° = 1/2.",
      true
    ],
    [
      "6.4.1",
      "cos 240° = −1/2.",
      true
    ],
    [
      "6.4.1",
      "tan 315° = −1.",
      true
    ],
    [
      "6.4.1",
      "cot 210° = √3.",
      true
    ],
    [
      "6.4.1",
      "sec 120° = −2.",
      true
    ],
    [
      "6.4.1",
      "cosec 330° = −2.",
      true
    ],
    [
      "6.4.1",
      "tan 135° = −1.",
      true
    ],
    [
      "6.4.1",
      "sec 180° = −1.",
      true
    ],
    [
      "6.4.1",
      "sin 210° = 1/2.",
      false,
      "doğrusu: sin 210° = −1/2."
    ],
    [
      "6.4.1",
      "cos 150° = √3/2.",
      false,
      "doğrusu: cos 150° = −√3/2."
    ],
    [
      "6.4.1",
      "tan 120° = √3.",
      false,
      "doğrusu: tan 120° = −√3."
    ],
    [
      "6.4.1",
      "cot 300° = √3/3.",
      false,
      "doğrusu: cot 300° = −√3/3."
    ],
    [
      "6.4.1",
      "sec 225° = √2.",
      false,
      "doğrusu: sec 225° = −√2."
    ],
    [
      "6.4.1",
      "cosec 240° = 2√3/3.",
      false,
      "doğrusu: cosec 240° = −2√3/3."
    ],
    [
      "6.4.1",
      "cos 135° = √2/2.",
      false,
      "doğrusu: cos 135° = −√2/2."
    ],
    [
      "6.4.1",
      "tan 240° = −√3.",
      false,
      "doğrusu: tan 240° = √3."
    ],
    [
      "6.4.1",
      "cot 270° tanımsızdır.",
      false,
      "doğrusu: cot 270° = 0."
    ],
    [
      "6.4.1",
      "sin 200° negatiftir.",
      true
    ],
    [
      "6.4.1",
      "cos 300° pozitiftir.",
      true
    ],
    [
      "6.4.1",
      "tan 100° pozitiftir.",
      false,
      "doğrusu: 100° 2. bölgede, tan 100° negatiftir."
    ],
    [
      "6.4.1",
      "cosec 190° pozitiftir.",
      false,
      "doğrusu: 190° 3. bölgede, cosec 190° negatiftir."
    ],
    [
      "6.4.2",
      "sin(180° − x) = sin x.",
      true
    ],
    [
      "6.4.2",
      "cos(180° + x) = −cos x.",
      true
    ],
    [
      "6.4.2",
      "tan(90° − x) = cot x.",
      true
    ],
    [
      "6.4.2",
      "cos(270° + x) = sin x.",
      true
    ],
    [
      "6.4.2",
      "sin(−x) = −sin x.",
      true
    ],
    [
      "6.4.2",
      "cot(180° + x) = cot x.",
      true
    ],
    [
      "6.4.2",
      "cos 160° = −cos 20°.",
      true
    ],
    [
      "6.4.2",
      "sin 50° = cos 40°.",
      true
    ],
    [
      "6.4.2",
      "tan(270° − x) = cot x.",
      true
    ],
    [
      "6.4.2",
      "cos(360° − x) = cos x.",
      true
    ],
    [
      "6.4.2",
      "cos(90° + x) = sin x.",
      false,
      "doğrusu: cos(90° + x) = −sin x."
    ],
    [
      "6.4.2",
      "sin(180° + x) = sin x.",
      false,
      "doğrusu: sin(180° + x) = −sin x."
    ],
    [
      "6.4.2",
      "cos(−x) = −cos x.",
      false,
      "doğrusu: cos(−x) = cos x."
    ],
    [
      "6.4.2",
      "tan(180° − x) = tan x.",
      false,
      "doğrusu: tan(180° − x) = −tan x."
    ],
    [
      "6.4.2",
      "sin(270° − x) = cos x.",
      false,
      "doğrusu: sin(270° − x) = −cos x."
    ],
    [
      "6.4.2",
      "cot(90° + x) = tan x.",
      false,
      "doğrusu: cot(90° + x) = −tan x."
    ],
    [
      "6.4.2",
      "sin 140° = −sin 40°.",
      false,
      "doğrusu: sin 140° = sin 40°."
    ],
    [
      "6.4.2",
      "tan 200° = −tan 20°.",
      false,
      "doğrusu: tan 200° = tan 20°."
    ],
    [
      "6.4.2",
      "cos 100° = sin 10°.",
      false,
      "doğrusu: cos 100° = −sin 10°."
    ],
    [
      "6.4.2",
      "sin(90° + x) = −cos x.",
      false,
      "doğrusu: sin(90° + x) = cos x."
    ],
    [
      "6.4.2",
      "sec(180° − x) = −sec x.",
      true
    ],
    [
      "6.4.2",
      "cosec(−x) = cosec x.",
      false,
      "doğrusu: cosec(−x) = −cosec x."
    ]
  ],
  "yks-trig-5": [
    [
      "6.5.1",
      "A = 90° ise kosinüs teoremi Pisagor bağıntısına dönüşür.",
      true
    ],
    [
      "6.5.1",
      "a² > b² + c² ise A açısı dar açıdır.",
      false,
      "doğrusu: a² > b² + c² ise cos A < 0, A geniş açıdır."
    ],
    [
      "6.5.1",
      "Kosinüs teoreminde a² yazılan formüldeki açı, a kenarının karşısındaki A açısıdır.",
      true
    ],
    [
      "6.5.1",
      "Sinüs teoremindeki R, üçgenin iç teğet çemberinin yarıçapıdır.",
      false,
      "doğrusu: R, çevrel çemberin yarıçapıdır."
    ],
    [
      "6.5.1",
      "Bir üçgende büyük kenarın karşısında büyük sinüs vardır.",
      true
    ],
    [
      "6.5.1",
      "Kenarları 2, 3 ve 4 olan üçgenin en büyük açısı geniştir.",
      true
    ],
    [
      "6.5.1",
      "Kenarları 7, 24 ve 25 olan üçgen bir dik üçgendir.",
      true
    ],
    [
      "6.5.1",
      "Bir üçgende cos A < 0 ise A dar açıdır.",
      false,
      "doğrusu: cos A < 0 ise A geniş açıdır."
    ],
    [
      "6.5.1",
      "m(A) = 30° ve a = 6 olan üçgenin çevrel çemberinin çapı 12'dir.",
      true
    ],
    [
      "6.5.1",
      "m(B) = 120° iken A'dan [BC]'ye inen dikmenin ayağı [BC] kenarının üstüne düşer.",
      false,
      "doğrusu: B geniş açı olduğundan dikmenin ayağı [CB]'nin uzantısına düşer."
    ],
    [
      "6.5.1",
      "b = 3, c = 4 ve m(A) = 90° olan üçgende a = 5'tir.",
      true
    ],
    [
      "6.5.1",
      "Bir üçgende geniş açı varsa en büyük kenarın karşısındadır.",
      true
    ]
  ],
  "yks-trig-6": [
    [
      "6.6.1",
      "sin²x + cos²x = 1 eşitliği her x için doğrudur.",
      true
    ],
    [
      "6.6.1",
      "tan x = cos x / sin x'tir.",
      false,
      "doğrusu: tan x = sin x / cos x; cos x / sin x = cot x."
    ],
    [
      "6.6.1",
      "1 + tan²x = sec²x'tir.",
      true
    ],
    [
      "6.6.1",
      "1 + cot²x = sec²x'tir.",
      false,
      "doğrusu: 1 + cot²x = cosec²x."
    ],
    [
      "6.6.1",
      "√(1 − cos²x) her zaman sin x'e eşittir.",
      false,
      "doğrusu: √(1 − cos²x) = |sin x|; sin x < 0 ise −sin x olur."
    ],
    [
      "6.6.1",
      "x + y = 90° ise sin x = cos y'dir.",
      true
    ],
    [
      "6.6.1",
      "cosec x = 1/sin x'tir.",
      true
    ],
    [
      "6.6.1",
      "(sin x + cos x)² = 1'dir.",
      false,
      "doğrusu: (sin x + cos x)² = 1 + 2 sin x · cos x."
    ],
    [
      "6.6.1",
      "tan x · cot x = 1'dir.",
      true
    ],
    [
      "6.6.1",
      "2x = 6 eşitliği bir özdeşliktir.",
      false,
      "doğrusu: yalnız x = 3 için doğrudur; özdeşlik her değer için doğru olmalı."
    ],
    [
      "6.6.1",
      "1/cos²x − tan²x = 1'dir.",
      true
    ]
  ],
  "yks-trig-7": [
    [
      "6.7.1",
      "sin x ve cos x fonksiyonlarının esas periyodu 2π'dir.",
      true
    ],
    [
      "6.7.1",
      "tan x fonksiyonunun esas periyodu 2π'dir.",
      false,
      "doğrusu: tan x'in esas periyodu π'dir."
    ],
    [
      "6.7.1",
      "y = sin(x/3) fonksiyonunun esas periyodu 2π/3'tür.",
      false,
      "doğrusu: k = 1/3, T = 2π : 1/3 = 6π."
    ],
    [
      "6.7.1",
      "a · sin(kx + b) + c fonksiyonunun periyodunu yalnız k belirler.",
      true
    ],
    [
      "6.7.1",
      "y = sin²x fonksiyonunun esas periyodu π'dir.",
      true
    ],
    [
      "6.7.1",
      "y = sin³x fonksiyonunun esas periyodu π'dir.",
      false,
      "doğrusu: tek kuvvette işaret kalır; esas periyot 2π."
    ],
    [
      "6.7.1",
      "y = |sin x| fonksiyonunun esas periyodu π'dir.",
      true
    ],
    [
      "6.7.1",
      "İki periyodik fonksiyonun toplamının periyodu, periyotlarının EKOK'udur.",
      true
    ],
    [
      "6.7.1",
      "y = tan³x fonksiyonunun esas periyodu π'dir.",
      true
    ],
    [
      "6.7.1",
      "y = cos 5x + 3 fonksiyonunda + 3 periyodu değiştirir.",
      false,
      "doğrusu: c periyodu değiştirmez; periyot 2π/5."
    ],
    [
      "6.7.1",
      "sin²x + cos²x ifadesi sabit bir fonksiyondur.",
      true
    ]
  ],
  "yks-trig-8": [
    [
      "6.8.1",
      "y = sin x fonksiyonunun değer kümesi [−1, 1]'dir.",
      true
    ],
    [
      "6.8.1",
      "y = cos x grafiği x = 0'da tepe noktasından başlar.",
      true
    ],
    [
      "6.8.1",
      "y = sin(x − π/3) grafiği, y = sin x grafiğinin π/3 sola kaymışıdır.",
      false,
      "doğrusu: x − π/3 = 0 ⇒ x = π/3; grafik π/3 sağa kayar."
    ],
    [
      "6.8.1",
      "y = −2 sin x fonksiyonunun genliği −2'dir.",
      false,
      "doğrusu: genlik |a| = 2'dir."
    ],
    [
      "6.8.1",
      "y = sin x + c fonksiyonunda c > 0 ise grafik yukarı ötelenir.",
      true
    ],
    [
      "6.8.1",
      "y = sin 2x grafiğinin [0, 2π] aralığında iki tam dalgası vardır.",
      true
    ],
    [
      "6.8.1",
      "y = cos x fonksiyonunun sıfırları x = kπ'dir.",
      false,
      "doğrusu: cos x'in sıfırları x = π/2 + kπ'dir."
    ],
    [
      "6.8.1",
      "y = 3 sin x − 1 fonksiyonunun değer kümesi [−4, 2]'dir.",
      true
    ],
    [
      "6.8.1",
      "sin(−x) = sin x eşitliği her x için doğrudur.",
      false,
      "doğrusu: sin(−x) = −sin x; grafik orijine göre simetrik."
    ],
    [
      "6.8.2",
      "tan x, x = π/2 için tanımsızdır.",
      true
    ],
    [
      "6.8.2",
      "y = tan x grafiği her parçada azalandır.",
      false,
      "doğrusu: tanjant her parçada artandır."
    ],
    [
      "6.8.2",
      "y = cot x fonksiyonunun asimptotları x = kπ doğrularıdır.",
      true
    ],
    [
      "6.8.2",
      "y = tan x fonksiyonunun değer kümesi [−1, 1]'dir.",
      false,
      "doğrusu: tanjantın değer kümesi ℝ'dir."
    ],
    [
      "6.8.2",
      "y = a · tan(kx + b) + c fonksiyonunun periyodu π/|k|'dir.",
      true
    ],
    [
      "6.8.2",
      "y = cot x fonksiyonunun esas periyodu 2π'dir.",
      false,
      "doğrusu: kotanjantın esas periyodu π'dir."
    ],
    [
      "6.8.2",
      "y = 5 tan x fonksiyonunun değer kümesi ℝ'dir.",
      true
    ],
    [
      "6.8.2",
      "tan x, birim çemberde y = 1 doğrusu üzerinde okunur.",
      false,
      "doğrusu: tan x, x = 1 doğrusunda okunur; y = 1 doğrusunda cot x okunur."
    ],
    [
      "6.8.2",
      "y = tan x fonksiyonunun sıfırları x = kπ'dir.",
      true
    ]
  ],
  "yks-trig-9": [
    [
      "6.9.1",
      "arcsin(1/2) = π/6'dır.",
      true
    ],
    [
      "6.9.1",
      "sin⁻¹x = 1/sin x'tir.",
      false,
      "doğrusu: sin⁻¹x = arcsin x bir açıdır; 1/sin x = cosec x."
    ],
    [
      "6.9.1",
      "arccos x'in değeri her zaman 0 ile π arasındadır.",
      true
    ],
    [
      "6.9.1",
      "arcsin(sin x) her x için x'e eşittir.",
      false,
      "doğrusu: yalnız −π/2 ≤ x ≤ π/2 iken x'e eşittir."
    ],
    [
      "6.9.1",
      "arctan x her gerçek x için tanımlıdır.",
      true
    ],
    [
      "6.9.1",
      "arcsin 2 tanımlıdır.",
      false,
      "doğrusu: arcsin'in tanım kümesi [−1, 1]; arcsin 2 tanımsız."
    ],
    [
      "6.9.1",
      "arcsin(−x) = −arcsin x'tir.",
      true
    ],
    [
      "6.9.1",
      "arccos(−x) = −arccos x'tir.",
      false,
      "doğrusu: arccos(−x) = π − arccos x."
    ],
    [
      "6.9.1",
      "Sinüs fonksiyonu bütün gerçek sayılarda bire birdir.",
      false,
      "doğrusu: bire bir değildir (sin 30° = sin 150°); tanım aralığı daraltılır."
    ],
    [
      "6.9.1",
      "arccos(−1/2) = 2π/3'tür.",
      true
    ],
    [
      "6.9.1",
      "tan(arctan 5) = 5'tir.",
      true
    ]
  ],
  "yks-trig-10": [
    [
      "6.10.1",
      "sin(a + b) = sin a + sin b'dir.",
      false,
      "doğrusu: sin(a + b) = sin a · cos b + cos a · sin b."
    ],
    [
      "6.10.1",
      "cos(a + b) açılımında iki terimin arasındaki işaret eksidir.",
      true
    ],
    [
      "6.10.1",
      "sin(a − b) = sin a · cos b + cos a · sin b'dir.",
      false,
      "doğrusu: sin(a − b) = sin a · cos b − cos a · sin b."
    ],
    [
      "6.10.1",
      "cos(a − b) = cos a · cos b + sin a · sin b'dir.",
      true
    ],
    [
      "6.10.1",
      "sin 75° = (√6 + √2)/4'tür.",
      true
    ],
    [
      "6.10.1",
      "cos 15° = (√6 − √2)/4'tür.",
      false,
      "doğrusu: cos 15° = (√6 + √2)/4; (√6 − √2)/4 = sin 15°."
    ],
    [
      "6.10.1",
      "tan 105° = −2 − √3'tür.",
      true
    ],
    [
      "6.10.1",
      "cos(−b) = −cos b'dir.",
      false,
      "doğrusu: cos(−b) = cos b."
    ],
    [
      "6.10.1",
      "tan a · tan b = 1 ise tan(a + b) tanımsızdır.",
      true
    ],
    [
      "6.10.1",
      "sin 35° · cos 25° + cos 35° · sin 25° = √3/2'dir.",
      true
    ],
    [
      "6.10.1",
      "sin 15° = cos 75°'dir.",
      true
    ]
  ],
  "yks-trig-11": [
    [
      "6.11.1",
      "sin 2a = 2 sin a'dır.",
      false,
      "doğrusu: sin 2a = 2 sin a · cos a."
    ],
    [
      "6.11.1",
      "cos 2a = 1 − 2sin²a'dır.",
      true
    ],
    [
      "6.11.1",
      "cos 2a = 2cos²a − 1'dir.",
      true
    ],
    [
      "6.11.1",
      "tan 2a = 2 tan a/(1 + tan²a)'dır.",
      false,
      "doğrusu: tan 2a = 2 tan a/(1 − tan²a)."
    ],
    [
      "6.11.1",
      "1 − cos 2x = sin²x'tir.",
      false,
      "doğrusu: 1 − cos 2x = 2sin²x; 1 − cos²x = sin²x."
    ],
    [
      "6.11.1",
      "1 + cos a = 2cos²(a/2)'dir.",
      true
    ],
    [
      "6.11.1",
      "2 sin 75° · cos 75° = 1/2'dir.",
      true
    ],
    [
      "6.11.1",
      "cos²15° − sin²15° = 1/2'dir.",
      false,
      "doğrusu: cos²15° − sin²15° = cos 30° = √3/2."
    ],
    [
      "6.11.1",
      "sin²(a/2) = (1 − cos a)/2'dir.",
      true
    ],
    [
      "6.11.1",
      "sin 4x = 2 sin 2x · cos 2x'tir.",
      true
    ],
    [
      "6.11.1",
      "sin 3a = 3 sin a − 4sin³a'dır.",
      true
    ]
  ],
  "yks-trig-12": [
    [
      "6.12.1",
      "sin x = 2 denkleminin çözümü yoktur.",
      true
    ],
    [
      "6.12.1",
      "cos x = cos α ise x = ±α + 2kπ'dir (k ∈ ℤ).",
      true
    ],
    [
      "6.12.1",
      "sin x = sin α ise x = ±α + 2kπ'dir (k ∈ ℤ).",
      false,
      "doğrusu: x = α + 2kπ ya da x = π − α + 2kπ."
    ],
    [
      "6.12.1",
      "sin x = 0 denkleminin genel çözümü x = kπ'dir.",
      true
    ],
    [
      "6.12.1",
      "cos x = 0 denkleminin genel çözümü x = kπ'dir.",
      false,
      "doğrusu: cos x = 0 ⇒ x = π/2 + kπ."
    ],
    [
      "6.12.1",
      "2x = 30° + k · 360° ise x = 15° + k · 360°'dir.",
      false,
      "doğrusu: k · 360° de 2'ye bölünür; x = 15° + k · 180°."
    ],
    [
      "6.12.1",
      "sin x = 1/2 denkleminin [0, 2π] aralığında 2 kökü vardır.",
      true
    ],
    [
      "6.12.1",
      "cos x = −1 denkleminin genel çözümü x = π + 2kπ'dir.",
      true
    ],
    [
      "6.12.1",
      "2π/3, cos x = 1/2 denkleminin bir köküdür.",
      false,
      "doğrusu: cos(2π/3) = −1/2; kökler x = ±π/3 + 2kπ."
    ],
    [
      "6.12.2",
      "tan x = tan α ise x = α + kπ'dir (k ∈ ℤ).",
      true
    ],
    [
      "6.12.2",
      "tan x = a denkleminin her gerçek a için çözümü vardır.",
      true
    ],
    [
      "6.12.2",
      "cot x = cot α ise x = α + 2kπ'dir (k ∈ ℤ).",
      false,
      "doğrusu: kotanjantın periyodu π; x = α + kπ."
    ],
    [
      "6.12.2",
      "sin x = cos x denklemi, iki taraf cos x'e bölünerek tan x = 1'e indirilir.",
      true
    ],
    [
      "6.12.2",
      "sin x · cos x = sin x denkleminde iki taraf sin x'e bölünürse hiç kök kaybolmaz.",
      false,
      "doğrusu: sin x = 0 kökleri kaybolur; sin x ortak çarpan parantezine alınır."
    ],
    [
      "6.12.2",
      "tan x = 1 denkleminin [0, 2π) aralığında 2 kökü vardır.",
      true
    ],
    [
      "6.12.2",
      "2sin²x − sin x − 1 = 0 denkleminde sin x = t yazılarak ikinci dereceden denklem çözülür.",
      true
    ],
    [
      "6.12.2",
      "tan x = √3 denkleminin genel çözümü x = π/3 + 2kπ'dir.",
      false,
      "doğrusu: x = π/3 + kπ (tanjantta yarım tur)."
    ],
    [
      "6.12.2",
      "tan x = a denkleminde x = π/2 + kπ değerleri kök olamaz.",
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
