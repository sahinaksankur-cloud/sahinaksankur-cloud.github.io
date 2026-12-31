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
    { "ders": "4.1.1", "s": "y = ax² parabolü (1, 3) noktasından geçtiğine göre a kaçtır?", "c": ["3", "1/3", "−3"], "a": "x = 1 iken y = a olur." },
    { "ders": "4.1.1", "s": "y = ax² parabolü (−2, −8) noktasından geçiyor. Kolları için hangisi doğrudur?", "c": ["Aşağı doğrudur", "Yukarı doğrudur", "Yönü bulunamaz"], "a": "Tepe noktası orijindedir, parabolde x ekseninin altında bir nokta varsa a &lt; 0'dır." },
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
    { "ders": "4.1.1", "s": "f(x) = ax² ve f(−3) = 18 olduğuna göre f(3) kaçtır?", "c": ["18", "−18", "6"], "a": "Parabol y eksenine göre simetriktir, f(3) = f(−3) olur." },
    { "ders": "4.1.1", "s": "y = ax² parabolünde (a ≠ 0) sıfırdan farklı bir x, 2 katına çıkarılırsa y kaç katına çıkar?", "c": ["4", "2", "8"], "a": "(2x)² = 4x²" },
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
    { "ders": "4.1.1", "s": "y = 3x² parabolü üzerinde ordinatı 12 olan bir nokta (2, 12)'dir. Ordinatı 12 olan öbür nokta hangisidir?", "c": ["(−2, 12)", "(2, −12)", "(−4, 12)"], "a": "Simetri ekseni y eksenidir, apsis işaret değiştirir." },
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
    { "ders": "4.1.1", "s": "y = ax² parabolünde (a ≠ 0) ordinatları eşit iki noktadan her biri y eksenine 4 birim uzaktadır. İki nokta arası kaç birimdir?", "c": ["8", "4", "16"], "a": "Noktalar y ekseninin iki yanındadır: 4 + 4 = 8" },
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
    { "ders": "4.1.2", "s": "y = a(x + 2)² − 1 parabolünde x = −2 yazılırsa y kaçtır?", "c": ["−1", "−2", "1"], "a": "Parantez 0 olur, geriye −1 kalır." },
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
    { "ders": "4.1.2", "s": "Bir parabol ötelenince tepe noktası (2, 5)'ten (−1, 5)'e geliyor. Hangi öteleme yapılmıştır?", "c": ["3 birim sola", "3 birim sağa", "3 birim aşağı"], "a": "Apsis 2'den −1'e iner, ordinat değişmez." },
    { "ders": "4.1.2", "s": "y = (x − m)² + 4 parabolünün tepe noktasının apsisi 3 olduğuna göre m kaçtır?", "c": ["3", "−3", "4"], "a": "Tepe noktası (m, 4)'tür." },
    { "ders": "4.1.3", "s": "y = x² − 4x + 4 + 3 ifadesinde x² − 4x + 4 yerine hangisi yazılır?", "c": ["(x − 2)²", "(x + 2)²", "(x − 4)²"], "a": "x² − 4x + 4 = (x − 2)²" },
    { "ders": "4.1.3", "s": "Bir parabolün denklemi ve tepe noktasının apsisi −5 biliniyor. Tepe noktasının ordinatı nasıl bulunur?", "c": ["Denklemde x = −5 yazılır", "Denklemde y = −5 yazılır", "Denklemde x = 0 yazılır"], "a": "Ordinat, fonksiyonun x = −5'teki değeridir." },
    { "ders": "4.1.3", "s": "y = 2x² − 12x + 5 parabolünün tepe noktasının apsisi r = −b/2a ile hesaplanırsa hangisi yazılır?", "c": ["12/4", "−12/4", "12/2"], "a": "b = −12 olduğundan −b = 12, 2a = 4 olur." },
    { "ders": "4.1.3", "s": "Kolları aşağı doğru olan f parabolünün tepe noktası (2, 5)'tir. f fonksiyonunun en büyük değeri kaçtır?", "c": ["5", "2", "7"], "a": "En büyük değer tepe noktasının ordinatıdır." },
    { "ders": "4.1.3", "s": "f(x) = (x − 3)² + 2 fonksiyonunun en küçük değeri kaçtır?", "c": ["2", "3", "11"], "a": "Kare en az 0 olur, geriye 2 kalır." },
    { "ders": "4.1.3", "s": "f(x) = x² − 4x + m fonksiyonunda m, 1 artırılırsa en küçük değer nasıl değişir?", "c": ["1 artar", "1 azalır", "Değişmez"], "a": "Parabol 1 birim yukarı ötelenir." },
    { "ders": "4.1.3", "s": "y = x² + 2 parabolünün simetri ekseni hangisidir?", "c": ["x = 0", "x = 2", "x = −2"], "a": "b = 0 olduğundan simetri ekseni y eksenidir." },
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
    { "ders": "4.1.3", "s": "Kolları yukarı doğru olan f parabolünün en küçük değeri 1'dir. Görüntü kümesi hangisidir?", "c": ["[1, ∞)", "(−∞, 1]", "(1, ∞)"], "a": "Fonksiyon 1 değerini de, daha büyük her değeri de alır." },
    { "ders": "4.1.3", "s": "Tepe noktası (−2, 9) olan ve kolları aşağı doğru olan parabolün görüntü kümesi hangisidir?", "c": ["(−∞, 9]", "[9, ∞)", "(−∞, −2]"], "a": "En büyük değer 9'dur, y değerleri 9'dan aşağıdadır." },
    { "ders": "4.1.3", "s": "Tepe noktası x ekseni üzerinde olan bir parabolde tepe noktasının ordinatı kaçtır?", "c": ["0", "1", "−1"], "a": "x ekseni üzerindeki her noktanın ordinatı 0'dır." },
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
    { "ders": "4.1.3", "s": "y = x² + 8x + 3 ifadesi y = (x + 4)² − 16 + 3 biçiminde yazılıyor. Tepe noktasının ordinatı kaçtır?", "c": ["−13", "3", "−19"], "a": "−16 + 3 = −13" }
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
    { "ders": "4.2.1", "s": "x² − 7x + 10 = 0 denkleminin kökleri 2 ve 5'tir. y = x² − 7x + 10 parabolü x eksenini hangi noktalarda keser?", "c": ["(2, 0) ve (5, 0)", "(0, 2) ve (0, 5)", "(−2, 0) ve (−5, 0)"], "a": "Kökler, x eksenini kestiği noktaların apsisleridir." },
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
    { "ders": "4.2.1", "s": "y = (x + 1)² parabolü x eksenine hangi noktada teğettir?", "c": ["(−1, 0)", "(1, 0)", "(0, 1)"], "a": "x = −1 iken y = 0 olur." },
    { "ders": "4.2.1", "s": "Aşağıdaki parabollerden hangisi x eksenine teğettir?", "c": ["y = (x + 3)²", "y = x² + 3", "y = x² − 3"], "a": "Tam karede tepe noktasının ordinatı 0'dır." },
    { "ders": "4.2.1", "s": "y = x² + 4 parabolü neden x eksenini kesmez?", "c": ["x² + 4 hiç 0 olmaz", "Kolları aşağı doğrudur", "Tepe noktası orijindir"], "a": "x² ≥ 0 olduğundan y en az 4'tür." },
    { "ders": "4.2.1", "s": "y = ax² + bx + c parabolü x eksenini iki farklı noktada kesiyorsa hangisi doğrudur?", "c": ["Δ > 0", "Δ = 0", "Δ &lt; 0"], "a": "İki farklı kesim noktası, iki farklı reel kök demektir." },
    { "ders": "4.2.1", "s": "Bir parabol x eksenini (−1, 0) ve (4, 0) noktalarında kesiyor. Bu iki nokta arasındaki uzaklık kaç birimdir?", "c": ["5", "3", "4"], "a": "4 − (−1) = 5" },
    { "ders": "4.2.1", "s": "Bir parabol x eksenini A ve B'de, y eksenini C(0, −15)'te kesiyor. ABC üçgeninde AB kenarına ait yükseklik kaç birimdir?", "c": ["15", "−15", "30"], "a": "C'nin x eksenine uzaklığı 15 birimdir." },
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
    { "ders": "4.2.1", "s": "Simetri ekseni x = 3 olan parabol x eksenini (1, 0) noktasında kesiyor. Öbür kesim noktası hangisidir?", "c": ["(5, 0)", "(−1, 0)", "(4, 0)"], "a": "1, 3'ün 2 birim solundadır, öbürü 2 birim sağındadır." },
    { "ders": "4.2.2", "s": "Bir parabolün y eksenini kestiği noktayı bulmak için ne yapılır?", "c": ["x yerine 0 yazılır", "y yerine 0 yazılır", "Δ hesaplanır"], "a": "y ekseni üzerindeki her noktanın apsisi 0'dır." },
    { "ders": "4.2.2", "s": "y = −x² + 4x + 5 parabolünün kollarının yönü ve y eksenini kestiği nokta hangisidir?", "c": ["Aşağı, (0, 5)", "Yukarı, (0, 5)", "Aşağı, (0, 4)"], "a": "a = −1 &lt; 0 ve c = 5" },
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
    { "ders": "4.2.2", "s": "Tepe noktası (2, −1) olan f parabolü için f(x) = −1 denkleminin kaç farklı reel kökü vardır?", "c": ["1", "2", "0"], "a": "y = −1 doğrusu parabole yalnız tepe noktasında değer." },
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
    { "ders": "4.2.2", "s": "Kolları yukarı doğru olan f parabolünün tepe noktasının ordinatı −4'tür. f(x) = k denkleminin reel kökü yoksa k hangisi olabilir?", "c": ["−5", "−4", "0"], "a": "Fonksiyon −4'ten küçük değer almaz." }
  ],
  "yks-parabol-3": [
    { "ders": "4.3.1", "s": "Tepe noktası T(2, −1) ve baş katsayısı 1 olan parabolün denklemi hangisidir?", "c": ["y = (x − 2)² − 1", "y = (x + 2)² − 1", "y = (x − 2)² + 1"], "a": "y = a(x − r)² + k kalıbında a = 1, r = 2, k = −1" },
    { "ders": "4.3.1", "s": "Tepe noktası T(−3, 2) olan parabol y = a(…)² + 2 biçiminde yazılıyor. Parantezin içine ne gelir?", "c": ["x + 3", "x − 3", "x + 2"], "a": "x − (−3) = x + 3" },
    { "ders": "4.3.1", "s": "Tepe noktası T(1, 4) olan parabol (3, 0) noktasından geçiyor. Baş katsayı a için hangisi doğrudur?", "c": ["a &lt; 0", "a > 0", "a = 4"], "a": "Parabol tepe noktasından aşağı iner, kolları aşağı doğrudur." },
    { "ders": "4.3.1", "s": "x eksenini 2 ve 4'te kesen ve baş katsayısı 3 olan parabolün denklemi hangisidir?", "c": ["y = 3(x − 2)(x − 4)", "y = 3(x + 2)(x + 4)", "y = (x − 2)(x − 4) + 3"], "a": "y = a(x − x₁)(x − x₂) kalıbında a = 3" },
    { "ders": "4.3.1", "s": "y = a(x + 2)(x − 1) parabolünde a'yı bulmak için hangi noktanın bilinmesi işe yarar?", "c": ["(0, 4)", "(−2, 0)", "(1, 0)"], "a": "x eksenini kestiği noktalar 0 = 0 verir, a bulunmaz." },
    { "ders": "4.3.1", "s": "y = a(x + 1)(x − 3) parabolü (1, 8) noktasından geçiyor. a'yı bulmak için ne yazılır?", "c": ["x = 1 ve y = 8", "x = 8 ve y = 1", "x = 0 ve y = 8"], "a": "Noktanın ilk sayısı x, ikinci sayısı y'dir." },
    { "ders": "4.3.1", "s": "x eksenine (4, 0) noktasında teğet olan ve baş katsayısı 2 olan parabolün denklemi hangisidir?", "c": ["y = 2(x − 4)²", "y = 2(x + 4)²", "y = 2x² − 4"], "a": "Teğet parabolde y = a(x − r)² kalıbı kullanılır." },
    { "ders": "4.3.1", "s": "x eksenine (−1, 0) noktasında teğet olan parabolün tepe noktası hangisidir?", "c": ["(−1, 0)", "(0, −1)", "(1, 0)"], "a": "Parabol x eksenine tepe noktasında teğet olur." },
    { "ders": "4.3.1", "s": "Bir parabolün üç noktası biliniyor, tepe noktası ve kökleri bilinmiyor. Denklemi yazmaya hangi kalıpla başlanır?", "c": ["y = ax² + bx + c", "y = a(x − r)² + k", "y = a(x − x₁)(x − x₂)"], "a": "Üç nokta yerine yazılınca a, b ve c bulunur." },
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
    { "ders": "4.3.1", "s": "Tepe noktası T(0, 9) olan parabolün denklemi hangi biçimdedir? (a ≠ 0)", "c": ["y = ax² + 9", "y = a(x − 9)²", "y = ax² + 9x"], "a": "r = 0 ve k = 9 yazılır." },
    { "ders": "4.3.1", "s": "Tepe noktası bilinen bir parabolün denklemini yazmak için ayrıca hangisi yeterlidir?", "c": ["Üzerindeki başka bir nokta", "Simetri ekseni", "Tepe noktasının ordinatı"], "a": "Başka bir nokta yerine yazılınca a bulunur." },
    { "ders": "4.3.1", "s": "y = a(x − 1)(x − 5) parabolünün (a ≠ 0) tepe noktasının apsisi kaçtır?", "c": ["3", "6", "−3"], "a": "Apsis, 1 ile 5'in tam ortasıdır." },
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
    { "ders": "4.3.1", "s": "Baş katsayısı 1 olan parabol x eksenini orijinde ve (−4, 0) noktasında kesiyor. Denklemi hangisidir?", "c": ["y = x(x + 4)", "y = x(x − 4)", "y = (x + 4)²"], "a": "Kökler 0 ve −4'tür." },
    { "ders": "4.3.1", "s": "Tepe noktası T(1, −8) olan parabol için bir öğrenci y = a(x − 1)² + 8 yazıyor. Doğrusu hangisidir?", "c": ["y = a(x − 1)² − 8", "y = a(x + 1)² + 8", "y = a(x − 8)² + 1"], "a": "Sona tepe noktasının ordinatı kendi işaretiyle yazılır." },
    { "ders": "4.3.1", "s": "x eksenini 0 ve 6'da kesen bütün parabollerde hangisi aynıdır?", "c": ["Simetri ekseni", "Tepe noktası", "Kolların yönü"], "a": "Hepsinin simetri ekseni x = 3'tür, a ise değişebilir." }
  ],
  "yks-parabol-4": [
    { "ders": "4.4.1", "s": "y = x² parabolü ile y = 2x + 3 doğrusunun ortak noktaları için hangi denklem çözülür?", "c": ["x² = 2x + 3", "2x + 3 = 0", "x² + 2x + 3 = 0"], "a": "Ortak noktada iki y değeri eşittir." },
    { "ders": "4.4.1", "s": "Bir parabol ile bir doğrunun ortak denklemi (x − 2)² = 0 oluyor. Kaç ortak nokta vardır?", "c": ["1", "2", "0"], "a": "Tek kök x = 2'dir, doğru parabole teğettir." },
    { "ders": "4.4.1", "s": "y = −x² parabolü ile y = 5 doğrusu kaç noktada kesişir?", "c": ["0", "1", "2"], "a": "−x² hiçbir zaman pozitif olmaz." },
    { "ders": "4.4.1", "s": "Bir parabol ile bir doğrunun ortak denkleminde Δ = 1 bulunuyor. Kaç noktada kesişirler?", "c": ["2", "1", "0"], "a": "Δ > 0 ise iki farklı ortak nokta vardır." },
    { "ders": "4.4.1", "s": "y = x² parabolüne orijinde teğet olan doğru hangisidir?", "c": ["y = 0", "y = x", "y = 1"], "a": "x ekseni parabole tepe noktasında değer." },
    { "ders": "4.4.1", "s": "Aşağıdaki doğrulardan hangisi y = x² parabolünü kesmez?", "c": ["y = −2", "y = 2", "y = x"], "a": "x² negatif olamaz." },
    { "ders": "4.4.1", "s": "Kolları yukarı doğru olan bir parabolün en küçük değeri 2'dir. y = n doğrusu bu parabolü iki noktada kesiyorsa n hangisi olabilir?", "c": ["5", "2", "1"], "a": "Doğru, tepe noktasının üstünden geçmelidir." },
    { "ders": "4.4.1", "s": "y = 6x doğrusu y = x² + 9 parabolüne teğettir. Simetriden dolayı hangi doğru da teğettir?", "c": ["y = −6x", "y = 3x", "y = 9x"], "a": "Parabol y eksenine göre simetriktir, eğim işaret değiştirir." },
    { "ders": "4.4.1", "s": "Bir parabol ile bir doğrunun ortak denkleminde Δ = 4 + 4n bulunuyor. Doğru parabole teğet ise n kaçtır?", "c": ["−1", "1", "0"], "a": "Teğetlikte Δ = 0 olur: 4 + 4n = 0" },
    { "ders": "4.4.1", "s": "y = x² ile y = −x² + 18 parabolleri x = 3'te kesişiyor. Bu noktanın ordinatı kaçtır?", "c": ["9", "18", "6"], "a": "y = 3² = 9" },
    { "ders": "4.4.1", "s": "İki parabol (−2, 3) ve (2, 3) noktalarında kesişiyor. Bu noktalar arasındaki uzaklık kaç birimdir?", "c": ["4", "2", "3"], "a": "Ordinatlar eşittir, uzaklık 2 − (−2) = 4'tür." },
    { "ders": "4.4.1", "s": "Bir parabol ile bir doğrunun ortak denklemi (x + 2)(x − 1) = 0 oluyor. Ortak noktaların apsisleri hangileridir?", "c": ["−2 ve 1", "2 ve −1", "2 ve 1"], "a": "Çarpanları 0 yapan değerler −2 ve 1'dir." },
    { "ders": "4.4.1", "s": "y = 4x − 4 doğrusu y = x² parabolüne x = 2'de teğettir. Teğet noktası hangisidir?", "c": ["(2, 4)", "(2, 0)", "(4, 2)"], "a": "Ordinat 2² = 4'tür." },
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
    { "ders": "4.4.1", "s": "x = 3 doğrusu y = x² parabolünü kaç noktada keser?", "c": ["1", "2", "0"], "a": "x = 3 için tek bir y değeri vardır." },
    { "ders": "4.4.1", "s": "y = x² + 1 ile y = −x² parabollerinin kaç ortak noktası vardır?", "c": ["0", "1", "2"], "a": "Birincide y en az 1, ikincide y en çok 0'dır." },
    { "ders": "4.4.1", "s": "(3, 4) noktası bir parabol ile bir doğrunun ortak noktasıdır. Hangisi kesinlikle doğrudur?", "c": ["Nokta iki denklemi de sağlar", "Doğru parabole teğettir", "Nokta parabolün tepe noktasıdır"], "a": "Ortak nokta iki grafiğin de üzerindedir." }
  ],
  "yks-parabol-5": [
    { "ders": "4.5.1", "s": "Toplamları 16 olan iki sayıdan biri x ise çarpımları hangi fonksiyondur?", "c": ["f(x) = x(16 − x)", "f(x) = x(x − 16)", "f(x) = x(x + 16)"], "a": "Öbür sayı 16 − x'tir." },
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
    { "ders": "4.5.1", "s": "Farkları 12 olan iki sayının çarpımı, sayılar −6 ve 6 iken en azdır. En küçük çarpım kaçtır?", "c": ["−36", "36", "0"], "a": "(−6) · 6 = −36" },
    { "ders": "4.5.1", "s": "Çevresi 32 cm olan dikdörtgenlerden alanı en büyük olanı, kenarı 8 cm olan karedir. En büyük alan kaç cm²'dir?", "c": ["64", "32", "16"], "a": "8 · 8 = 64" },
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
    { "ders": "4.5.1", "s": "Bir kenarı duvar olan dikdörtgen bahçenin alanı A(x) = x(120 − 2x) m²'dir ve x = 30 iken en büyüktür. En büyük alan hangi işlemle bulunur?", "c": ["30 · 60", "30 · 120", "30 · 90"], "a": "120 − 2 · 30 = 60" },
    { "ders": "4.5.1", "s": "48 m çitle, bir kenarı duvar olan dikdörtgen bir bahçe çevriliyor. Duvara dik kenarlar x metre ise duvara paralel kenar kaç metredir?", "c": ["48 − 2x", "48 − x", "24 − x"], "a": "Duvara dik iki kenara 2x metre çit gider." },
    { "ders": "4.5.1", "s": "Bir topun t saniye sonraki yüksekliği h(t) = −5t² + 10t + 15 metredir. Top kaç metre yükseklikten atılmıştır?", "c": ["15", "10", "0"], "a": "Atıldığı an t = 0'dır, h(0) = 15" },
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
    { "ders": "4.5.1", "s": "Yüksekliği h(t) olan top en yüksek noktaya 4. saniyede çıkıyor. En büyük yükseklik hangisidir?", "c": ["h(4)", "h(0)", "h(8)"], "a": "En büyük yükseklik, fonksiyonun t = 4'teki değeridir." },
    { "ders": "4.5.1", "s": "f(x) = (x − 6)² + 4 fonksiyonu en küçük değerini hangi x için alır?", "c": ["6", "4", "−6"], "a": "Kare, x = 6 iken 0 olur." },
    { "ders": "4.5.1", "s": "f(x) = −2x² + 8x + 3 fonksiyonunun neden en büyük değeri vardır?", "c": ["Kolları aşağı doğrudur", "Sabit terimi pozitiftir", "x'in katsayısı pozitiftir"], "a": "a = −2 &lt; 0 olduğundan tepe noktası en üsttedir." },
    { "ders": "4.5.1", "s": "Günde 80 tane satılan bir ürünün fiyatındaki her 1 TL'lik artış satışı 2 tane azaltıyor. Fiyat x TL artarsa günde kaç tane satılır?", "c": ["80 − 2x", "80 − x", "80 + 2x"], "a": "x TL artış, satışı 2x azaltır." },
    { "ders": "4.5.1", "s": "Bir toplam f(x) = x² − 6x + 60 ile veriliyor. Bu parabolün tepe noktası T(3, 51) ise toplam en az kaçtır?", "c": ["51", "3", "60"], "a": "En küçük değer tepe noktasının ordinatıdır." },
    { "ders": "4.5.1", "s": "Dik kenarlarının toplamı 20 cm olan bir dik üçgenin alanı en çok olduğunda dik kenarlar kaç cm'dir?", "c": ["10 ve 10", "5 ve 15", "8 ve 12"], "a": "Toplam sabitken çarpım, sayılar eşit iken en büyüktür." },
    { "ders": "4.5.1", "s": "f(x) = (x + 2)² + k fonksiyonunun en küçük değeri 1 olduğuna göre k kaçtır?", "c": ["1", "−2", "−1"], "a": "Kare en az 0 olur, en küçük değer k'dir." },
    { "ders": "4.5.1", "s": "f(x) = x(x − 8) parabolünün kökleri 0 ve 8'dir. f, en küçük değerini hangi x için alır?", "c": ["4", "8", "0"], "a": "Tepe noktasının apsisi köklerin tam ortasıdır." },
    { "ders": "4.5.1", "s": "Konser bileti 40 TL'den 38 TL'ye inince bilet alan kişi sayısı 100'den 110'a çıkıyor. Yeni gelir hangi işlemle bulunur?", "c": ["38 · 110", "40 · 110", "38 · 100"], "a": "Gelir = yeni fiyat · yeni kişi sayısı" }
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
    ["4.1.3", "Parabolün tepe noktası, simetri ekseni üzerindedir.", true],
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
    ["4.1.3", "Reel sayılarda tanımlı f(x) = −x² + 6x fonksiyonunun en küçük değeri vardır.", false, "Kolları aşağı doğrudur, en küçük değeri yoktur."],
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
    ["4.4.1", "y = (x − 1)² + 1 parabolü ile y = 1 doğrusu iki noktada kesişir.", false, "Doğru tepe noktasından geçer: teğettir, ortak nokta (1, 1)'dir."]
  ],
  "yks-parabol-5": [
    [
      "4.5.1",
      "a < 0 ise f(x) = ax² + bx + c fonksiyonunun en büyük değeri f(r)'dir.",
      true
    ],
    ["4.5.1", "Toplamları 8 olan iki sayının çarpımı en çok olduğunda bu sayılar birbirine eşittir.", true],
    ["4.5.1", "Farkları 2 olan iki sayının çarpımı negatif olamaz.", false, "−1 ile 1'in farkı 2, çarpımı −1'dir: negatif olabilir."],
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
    ["4.5.1", "Reel sayılarda tanımlı f(x) = x² − 2x + 4 fonksiyonunun en büyük değeri yoktur.", true]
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
