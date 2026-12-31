// Kuzey Kampüs – 📘 Eşitsizlikler kitabının Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-esit-1",
    "ad": "İşaret Tablosu",
    "ust": "📘 Eşitsizlikler · 5.1",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/esitsizlikler/5.1",
    "baslik": "Eşitsizlikler"
  },
  {
    "id": "yks-esit-2",
    "ad": "Özel Çarpanlar",
    "ust": "📘 Eşitsizlikler · 5.2",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/esitsizlikler/5.2"
  },
  {
    "id": "yks-esit-3",
    "ad": "Eşitsizlik Çözme",
    "ust": "📘 Eşitsizlikler · 5.3",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/esitsizlikler/5.3"
  },
  {
    "id": "yks-esit-4",
    "ad": "Uygulamalar",
    "ust": "📘 Eşitsizlikler · 5.4",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/esitsizlikler/5.4"
  }
];
  var sorular = {
  "yks-esit-1": [
    {
      "ders": "5.1.1",
      "s": "3x − 12 > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(4, ∞)",
        "[4, ∞)",
        "(−∞, 4)"
      ],
      "a": "Kök 4, en sağ +; > 0 sağ bölge, nokta boş."
    },
    {
      "ders": "5.1.1",
      "s": "10 − 2x ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 5]",
        "[5, ∞)",
        "(−∞, 5)"
      ],
      "a": "Kök 5, x'in katsayısı −2: en sağ −; ≥ 0 sol bölge, nokta dolu."
    },
    {
      "ders": "5.1.1",
      "s": "x + 7 ifadesinin kökü kaçtır?",
      "c": [
        "−7",
        "7",
        "0"
      ],
      "a": "x + 7 = 0 ⇒ x = −7."
    },
    {
      "ders": "5.1.1",
      "s": "4 − 2x ifadesinin işaret tablosunda en sağdaki bölgenin işareti hangisidir?",
      "c": [
        "−",
        "+",
        "Kökün solundakiyle aynı"
      ],
      "a": "En sağa x'in katsayısının (−2) işareti yazılır."
    },
    { "ders": "5.1.1", "s": "Aşağıdaki sayılardan hangisi 6 − x > 0 eşitsizliğini sağlar?", "c": ["5", "6", "8"], "a": "6 − 5 = 1 > 0" },
    { "ders": "5.1.1", "s": "−4x &lt; −8 eşitsizliğinde iki taraf −4'e bölünürse hangisi elde edilir?", "c": ["x > 2", "x &lt; 2", "x > −2"], "a": "Negatif sayıya bölünce yön değişir." },
    {
      "ders": "5.1.1",
      "s": "x − 1 ifadesinin pozitif olmadığı x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 1]",
        "(−∞, 1)",
        "[1, ∞)"
      ],
      "a": "Pozitif değil: x − 1 ≤ 0; 1 de dahil."
    },
    {
      "ders": "5.1.2",
      "s": "(x − 4)(x + 1) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, 4)",
        "[−1, 4]",
        "(−∞, −1) ∪ (4, ∞)"
      ],
      "a": "En sağ +; < 0 kökler arası, noktalar boş."
    },
    {
      "ders": "5.1.2",
      "s": "(x + 5)(x − 2) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −5] ∪ [2, ∞)",
        "[−5, 2]",
        "(−∞, −5) ∪ (2, ∞)"
      ],
      "a": "En sağ +; ≥ 0 dıştaki + bölgeler, noktalar dolu."
    },
    {
      "ders": "5.1.2",
      "s": "(x − 6)/(x + 2) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 6]",
        "[−2, 6]",
        "[−2, 6)"
      ],
      "a": "Pay kökü 6 dolu; payda kökü −2 hep boş."
    },
    {
      "ders": "5.1.2",
      "s": "(1 − x)(x + 4) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−4, 1)",
        "(−∞, −4) ∪ (1, ∞)",
        "[−4, 1]"
      ],
      "a": "Üstteki işaretler − ve +: en sağ −; + bölge ortada."
    },
    {
      "ders": "5.1.2",
      "s": "(5 − x)(x + 2) ifadesinin işaret tablosunda işaretler soldan sağa hangisidir?",
      "c": [
        "−, +, −",
        "+, −, +",
        "−, −, +"
      ],
      "a": "En sağ − · + = −; her kökte değişir."
    },
    { "ders": "5.1.2", "s": "(x − 2)/(x + 3) kesrinin paydasını 0 yapan x değeri kaçtır?", "c": ["−3", "3", "2"], "a": "x + 3 = 0 ise x = −3" },
    { "ders": "5.1.2", "s": "(x + 1)(x − 4) ifadesinin işaret tablosuna hangi kökler yazılır?", "c": ["−1 ve 4", "1 ve −4", "1 ve 4"], "a": "x + 1 = 0 ve x − 4 = 0 yapılır." },
    {
      "ders": "5.1.2",
      "s": "(x − 3)/(x − 7) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 3] ∪ (7, ∞)",
        "(−∞, 3] ∪ [7, ∞)",
        "[3, 7)"
      ],
      "a": "En sağ +; payda kökü 7 boş, pay kökü 3 dolu."
    },
    { "ders": "5.1.3", "s": "(x + 1)(x − 2)(x − 5) ifadesinin işaret tablosunda en sağdaki bölge + ise onun hemen solundaki bölgenin işareti hangisidir?", "c": ["−", "+", "0"], "a": "5 tek katlı köktür, işaret değişir." },
    { "ders": "5.1.3", "s": "x(x − 4)(x + 2) ifadesinin kökleri küçükten büyüğe hangisidir?", "c": ["−2, 0, 4", "−4, 0, 2", "−4, −2, 0"], "a": "x = 0, x − 4 = 0 ve x + 2 = 0 yapılır." },
    { "ders": "5.1.3", "s": "x > 6 iken (x + 3)(2 − x)(x − 6) çarpımındaki hangi çarpan negatiftir?", "c": ["2 − x", "x + 3", "x − 6"], "a": "x, 2'den büyükken 2 − x negatiftir." },
    { "ders": "5.1.3", "s": "(x² − 16)(x − 1) ifadesinin kaç farklı kökü vardır?", "c": ["3", "2", "1"], "a": "Kökler −4, 1 ve 4'tür." },
    { "ders": "5.1.3", "s": "((x − 1)(x + 3))/(x − 4) ≥ 0 eşitsizliğinin çözüm kümesine hangi sayı giremez?", "c": ["4", "1", "−3"], "a": "x = 4 paydayı 0 yapar." },
    { "ders": "5.1.3", "s": "Üç çarpanın üçü de negatifse çarpımın işareti nedir?", "c": ["Negatif", "Pozitif", "Belli olmaz"], "a": "Tek sayıda negatif çarpanın çarpımı negatiftir." },
    { "ders": "5.1.3", "s": "(x + 2)(x − 1)(x − 3)(x − 5) ifadesinin işaret tablosunda soldan sağa giderken işaret kaç kez değişir?", "c": ["4", "5", "3"], "a": "Dört tek katlı kökün her birinde işaret değişir." },
    {
      "ders": "5.1.1",
      "s": "2x + 10 ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −5]",
        "(−∞, −5)",
        "[−5, ∞)"
      ],
      "a": "Kök −5, en sağ +; ≤ 0 sol bölge, nokta dolu."
    },
    {
      "ders": "5.1.1",
      "s": "12 − 3x < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(4, ∞)",
        "(−∞, 4)",
        "[4, ∞)"
      ],
      "a": "Kök 4, x'in katsayısı −3: en sağ −; < 0 sağ bölge."
    },
    {
      "ders": "5.1.1",
      "s": "5x − 15 ≥ 0 eşitsizliğini sağlayan en küçük tam sayı kaçtır?",
      "c": [
        "3",
        "4",
        "2"
      ],
      "a": "Kök 3, en sağ +; ≥ 0: x ≥ 3."
    },
    {
      "ders": "5.1.1",
      "s": "−x + 2 ifadesinin işaret tablosunda kökün solundaki bölgenin işareti hangisidir?",
      "c": [
        "+",
        "−",
        "Kökün sağındakiyle aynı"
      ],
      "a": "En sağ − (katsayı −1); kökün solunda tersi: +."
    },
    { "ders": "5.1.1", "s": "x = 4, 8 − 2x ≥ 0 eşitsizliğini sağlar mı?", "c": ["Evet, 0 ≥ 0 doğrudur", "Hayır, 0 ≥ 0 yanlıştır", "Hayır, sol taraf negatiftir"], "a": "8 − 2 · 4 = 0 ve eşitlik dahildir." },
    {
      "ders": "5.1.2",
      "s": "(x + 4)/(x − 1) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −4) ∪ (1, ∞)",
        "(−4, 1)",
        "(−∞, −4] ∪ (1, ∞)"
      ],
      "a": "En sağ +; > 0 dıştaki bölgeler, noktalar boş."
    },
    {
      "ders": "5.1.2",
      "s": "(x − 7)(x − 2) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[2, 7]",
        "(2, 7)",
        "(−∞, 2] ∪ [7, ∞)"
      ],
      "a": "En sağ +; ≤ 0 kökler arası, noktalar dolu."
    },
    {
      "ders": "5.1.2",
      "s": "(3 − x)/(x + 5) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−5, 3]",
        "[−5, 3]",
        "(−∞, −5) ∪ [3, ∞)"
      ],
      "a": "En sağ − / + = −; + bölge ortada, payda kökü −5 boş."
    },
    { "ders": "5.1.2", "s": "x = 0 için (x + 6)(x − 1) çarpımının işareti nedir?", "c": ["Negatif", "Pozitif", "Sıfır"], "a": "6 · (−1) = −6" },
    { "ders": "5.1.3", "s": "Bir çarpımın işaretleri tabloda soldan sağa −, +, −, + çıkıyor. \"Çarpım &lt; 0\" için kaç bölge seçilir?", "c": ["2", "1", "4"], "a": "− yazan iki bölge seçilir." },
    { "ders": "5.1.3", "s": "x = 0, x(x + 5)(x − 2) &lt; 0 eşitsizliğini neden sağlamaz?", "c": ["Çarpım 0 olur", "Çarpım pozitif olur", "Çarpım tanımsız olur"], "a": "0 &lt; 0 yanlıştır." },
    { "ders": "5.1.3", "s": "(x² − 1)(x + 3) ifadesinde x² − 1 çarpanından hangi kökler gelir?", "c": ["−1 ve 1", "Yalnız 1", "0 ve 1"], "a": "x² = 1 ise x = −1 ya da x = 1" },
    { "ders": "5.1.3", "s": "x(x − 2)/(x + 4) ≤ 0 eşitsizliğinin işaret tablosuna pay ve paydadan toplam kaç kök yazılır?", "c": ["3", "2", "1"], "a": "Paydan 0 ve 2, paydadan −4 gelir." },
    { "ders": "5.1.3", "s": "(x + 2)(4 − x)(x − 1) çarpımında 4 − x yerine −(x − 4) yazılırsa hangisi elde edilir?", "c": ["−(x + 2)(x − 4)(x − 1)", "(x + 2)(x − 4)(x − 1)", "−(x + 2)(x + 4)(x − 1)"], "a": "Eksi işareti çarpımın başına alınır." }
  ],
  "yks-esit-2": [
    {
      "ders": "5.2.1",
      "s": "(x − 4)²(x + 1) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −1)",
        "(−1, 4)",
        "(−∞, −1) ∪ (4, ∞)"
      ],
      "a": "4 çift katlı: orada işaret değişmez; − yalnız −1'in solunda."
    },
    {
      "ders": "5.2.1",
      "s": "(x + 3)²(x − 2) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−3} ∪ [2, ∞)",
        "[2, ∞)",
        "(−∞, −3] ∪ [2, ∞)"
      ],
      "a": "−3'te ifade 0, 0 ≥ 0 doğru: tek nokta olarak girer."
    },
    {
      "ders": "5.2.1",
      "s": "(x − 1)²(x − 6) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 6]",
        "[1, 6]",
        "(−∞, 6) − {1}"
      ],
      "a": "1 çift katlı, ≤ var: dahil; en sağ +, 6'nın solu −."
    },
    {
      "ders": "5.2.1",
      "s": "(x + 2)³(x − 3) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 3)",
        "(−∞, 3) − {−2}",
        "(−∞, −2) ∪ (3, ∞)"
      ],
      "a": "Kuvvet tek: (x + 2)³, x + 2 gibi davranır."
    },
    {
      "ders": "5.2.1",
      "s": "(x − 5)² > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "ℝ − {5}",
        "ℝ",
        "(5, ∞)"
      ],
      "a": "Kare hep +; yalnız x = 5'te 0 olur, o çıkarılır."
    },
    {
      "ders": "5.2.1",
      "s": "(x + 4)² ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−4}",
        "∅",
        "ℝ"
      ],
      "a": "Kare negatif olamaz; yalnız x = −4'te 0 olur."
    },
    { "ders": "5.2.1", "s": "(x − 3)²(x + 1)(x − 5) ifadesinin işareti hangi kökte değişmez?", "c": ["3", "−1", "5"], "a": "(x − 3)² çift kuvvetlidir, işaret değiştirmez." },
    {
      "ders": "5.2.2",
      "s": "(x − 5)(x² + 1) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 5)",
        "(5, ∞)",
        "(−1, 5)"
      ],
      "a": "x² + 1 hep +: silinir, x − 5 < 0 kalır."
    },
    {
      "ders": "5.2.2",
      "s": "3<sup>x</sup>(x + 2)(x − 4) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −2] ∪ [4, ∞)",
        "[−2, 4]",
        "(−∞, −2) ∪ (4, ∞)"
      ],
      "a": "3<sup>x</sup> hep +: silinir; kalan tabloda + bölgeler, noktalar dolu."
    },
    {
      "ders": "5.2.2",
      "s": "(x + 1)/(−x² − 5) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −1)",
        "(−1, ∞)",
        "(−∞, −1]"
      ],
      "a": "−x² − 5 hep −: silinince yön döner, x + 1 < 0."
    },
    {
      "ders": "5.2.2",
      "s": "Aşağıdaki ifadelerden hangisinin kökü yoktur?",
      "c": [
        "x² + 9",
        "x² − 9",
        "x² − 9x"
      ],
      "a": "x² + 9 en az 9'dur, hiç 0 olmaz."
    },
    {
      "ders": "5.2.2",
      "s": "x² + 2x + 5 ifadesi için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "Her x için pozitiftir.",
        "Her x için negatiftir.",
        "İki farklı kökü vardır."
      ],
      "a": "Δ = 4 − 20 < 0 ve a > 0: hep +."
    },
    { "ders": "5.2.2", "s": "x² + x + 4 ifadesinin reel kökü yoktur. (x² + x + 4)(x − 3)(x + 1) ifadesinin işaret tablosuna hangi kökler yazılır?", "c": ["−1 ve 3", "−3 ve 1", "−1, 3 ve 4"], "a": "Kökler yalnız x − 3 ve x + 1 çarpanlarından gelir." },
    {
      "ders": "5.2.2",
      "s": "(x − 2)(−x² − 1) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 2]",
        "[2, ∞)",
        "(−∞, 2)"
      ],
      "a": "−x² − 1 hep −: silinince yön döner, x − 2 ≤ 0."
    },
    {
      "ders": "5.2.3",
      "s": "|x − 3|(x + 2) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −2)",
        "(−2, 3)",
        "(−∞, 3) − {−2}"
      ],
      "a": "|x − 3| hep + (3'te 0): x + 2 < 0 kalır."
    },
    {
      "ders": "5.2.3",
      "s": "|x + 1|(x − 4) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 4]",
        "[−1, 4]",
        "(−∞, 4] − {−1}"
      ],
      "a": "−1 çift katlı kök gibi; ≤ var, tek nokta olarak da dahil."
    },
    {
      "ders": "5.2.3",
      "s": "|x − 2|(x + 3) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−3, ∞) − {2}",
        "(−3, ∞)",
        "(−3, 2)"
      ],
      "a": "> var: |x − 2|'nin 0 olduğu x = 2 çıkarılır."
    },
    {
      "ders": "5.2.3",
      "s": "|x| − 5 ifadesinin kökleri aşağıdakilerden hangisidir?",
      "c": [
        "−5 ve 5",
        "Yalnız 5",
        "Kökü yoktur."
      ],
      "a": "|x| = 5 ⇒ x = −5 ya da x = 5."
    },
    { "ders": "5.2.3", "s": "|x| &lt; 3 ne demektir?", "c": ["x'in 0'a uzaklığı 3'ten küçüktür", "x'in 3'e uzaklığı 0'dan küçüktür", "x, 3'ten küçük herhangi bir sayıdır"], "a": "|x|, x'in 0'a uzaklığıdır." },
    { "ders": "5.2.3", "s": "(|x − 1| − 2)/(x − 5) ≤ 0 eşitsizliğinin çözüm kümesine hangi sayı giremez?", "c": ["5", "3", "−1"], "a": "x = 5 paydayı 0 yapar." },
    { "ders": "5.2.3", "s": "x ≠ 4 iken |x − 4| çarpanının işareti nedir?", "c": ["Pozitif", "Negatif", "x'e göre değişir"], "a": "Farklı iki sayı arasındaki uzaklık pozitiftir." },
    {
      "ders": "5.2.3",
      "s": "(x − 6)/|x + 2| ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[6, ∞)",
        "{−2} ∪ [6, ∞)",
        "(−2, 6]"
      ],
      "a": "Payda |x + 2| hep + (−2'de tanımsız): x − 6 ≥ 0."
    },
    {
      "ders": "5.2.1",
      "s": "(x − 2)⁴(x + 5) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−5, ∞) − {2}",
        "(−5, ∞)",
        "(−5, 2)"
      ],
      "a": "2 çift katlı: işaret değişmez ama orada ifade 0, çıkarılır."
    },
    {
      "ders": "5.2.1",
      "s": "x²(x − 3) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 3]",
        "[0, 3]",
        "(−∞, 3] − {0}"
      ],
      "a": "0 çift katlı, ≤ var: dahil; 3'ün solu −."
    },
    {
      "ders": "5.2.1",
      "s": "(x + 1)²(4 − x) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 4]",
        "[−1, 4]",
        "{−1} ∪ [4, ∞)"
      ],
      "a": "En sağ + · − = −; −1'de değişmez: 4'ün solu hep +."
    },
    {
      "ders": "5.2.1",
      "s": "(x − 6)² ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "ℝ",
        "ℝ − {6}",
        "[6, ∞)"
      ],
      "a": "Kare hiç negatif olmaz; 0 da ≥ 0'ı sağlar."
    },
    {
      "ders": "5.2.1",
      "s": "(x − 1)⁵(x + 2) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−2, 1]",
        "(−∞, 1]",
        "(−∞, −2] ∪ [1, ∞)"
      ],
      "a": "Kuvvet tek: (x − 1)⁵, x − 1 gibi davranır."
    },
    {
      "ders": "5.2.2",
      "s": "(x + 3)(x² + 7) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−3, ∞)",
        "(−3, ∞)",
        "(−∞, −3]"
      ],
      "a": "x² + 7 hep +: silinir, x + 3 ≥ 0."
    },
    { "ders": "5.2.2", "s": "5<sup>x</sup> her zaman pozitiftir. Buna göre 5<sup>x</sup>(x − 1)(x − 4) &lt; 0 eşitsizliği hangisine denktir?", "c": ["(x − 1)(x − 4) &lt; 0", "(x − 1)(x − 4) > 0", "(x + 1)(x + 4) &lt; 0"], "a": "Pozitif çarpan silinince yön değişmez." },
    {
      "ders": "5.2.2",
      "s": "(x − 4)/(x² + 2) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 4]",
        "(−∞, 4)",
        "[4, ∞)"
      ],
      "a": "Payda x² + 2 hep +: silinir, x − 4 ≤ 0."
    },
    {
      "ders": "5.2.2",
      "s": "Aşağıdaki ifadelerden hangisi her x için negatiftir?",
      "c": [
        "−x² − 1",
        "x² − 1",
        "−x²"
      ],
      "a": "−x² − 1 en çok −1; −x² ise x = 0'da 0 olur."
    },
    {
      "ders": "5.2.2",
      "s": "(−x² − 3)(x + 6) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−6, ∞)",
        "(−∞, −6)",
        "[−6, ∞)"
      ],
      "a": "−x² − 3 hep −: silinince yön döner, x + 6 > 0."
    },
    {
      "ders": "5.2.3",
      "s": "|x + 2|(x − 1) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−2} ∪ [1, ∞)",
        "[1, ∞)",
        "[−2, ∞)"
      ],
      "a": "x = −2'de ifade 0 (dahil); başka yerde x − 1 ≥ 0."
    },
    { "ders": "5.2.3", "s": "x = 0 için |x| − 1 ifadesinin değeri kaçtır?", "c": ["−1", "1", "0"], "a": "|0| − 1 = −1" },
    {
      "ders": "5.2.3",
      "s": "|x − 5|/(x + 1) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, ∞) − {5}",
        "(−1, ∞)",
        "(−∞, −1)"
      ],
      "a": "5'te pay 0, çıkarılır; payda kökü −1 boş."
    },
    {
      "ders": "5.2.3",
      "s": "|x − 3| − 4 ifadesinin kökleri aşağıdakilerden hangisidir?",
      "c": [
        "−1 ve 7",
        "Yalnız 7",
        "−7 ve 1"
      ],
      "a": "x − 3 = 4 ya da x − 3 = −4."
    }
  ],
  "yks-esit-3": [
    { "ders": "5.3.1", "s": "x² − 2x − 8 &lt; 0 eşitsizliğini çözmek için ilk adım hangisi olabilir?", "c": ["Sol tarafı çarpanlarına ayırmak", "İki tarafı x'e bölmek", "x² ile 8'in karekökünü almak"], "a": "Çarpanlardan kökler bulunur, sonra tablo yapılır." },
    {
      "ders": "5.3.1",
      "s": "x² − 25 ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −5] ∪ [5, ∞)",
        "[5, ∞)",
        "[−5, 5]"
      ],
      "a": "(x − 5)(x + 5) ≥ 0; köklerin dışı +, noktalar dolu."
    },
    { "ders": "5.3.1", "s": "−x² + 3x + 4 > 0 eşitsizliğinin iki tarafı −1 ile çarpılırsa hangisi elde edilir?", "c": ["x² − 3x − 4 &lt; 0", "x² − 3x − 4 > 0", "x² + 3x + 4 &lt; 0"], "a": "Bütün işaretler ve eşitsizliğin yönü değişir." },
    {
      "ders": "5.3.1",
      "s": "x² + 2x + 6 < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "∅",
        "ℝ",
        "ℝ − {−1}"
      ],
      "a": "Δ = 4 − 24 < 0, a > 0: ifade hep +."
    },
    {
      "ders": "5.3.1",
      "s": "x² − 8x + 16 > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "ℝ − {4}",
        "ℝ",
        "(4, ∞)"
      ],
      "a": "(x − 4)² > 0: çift katlı kök 4 dışında hep +."
    },
    { "ders": "5.3.1", "s": "x² + bx + c ifadesi her x için pozitif olduğuna göre Δ için hangisi doğrudur?", "c": ["Δ &lt; 0", "Δ = 0", "Δ > 0"], "a": "Kök yoktur, parabol eksene değmez." },
    {
      "ders": "5.3.1",
      "s": "x² − 5x ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[0, 5]",
        "(−∞, 0] ∪ [5, ∞)",
        "(0, 5)"
      ],
      "a": "x(x − 5) ≤ 0; kökler arası −, noktalar dolu."
    },
    {
      "ders": "5.3.1",
      "s": "x² + 4x + 4 ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{−2}",
        "∅",
        "ℝ − {−2}"
      ],
      "a": "(x + 2)² ≤ 0: kare yalnız x = −2'de 0 olur."
    },
    { "ders": "5.3.2", "s": "4/(x − 1) ≤ 1 eşitsizliğini çözmek için ilk adımda hangisi yazılır?", "c": ["4/(x − 1) − 1 ≤ 0", "4/(x − 1) + 1 ≤ 0", "4 ≤ x − 1"], "a": "Önce bir taraf 0 yapılır." },
    { "ders": "5.3.2", "s": "3 sayısı, paydası x − 2 olan bir kesir olarak nasıl yazılır? (x ≠ 2)", "c": ["3(x − 2)/(x − 2)", "3/(x − 2)", "(x − 2)/3"], "a": "Pay ve payda aynı ifadeyle çarpılır." },
    { "ders": "5.3.2", "s": "x³ − 4x > 0 eşitsizliğinde sol taraf x parantezine alınırsa hangisi elde edilir?", "c": ["x(x² − 4) > 0", "x(x² + 4) > 0", "x²(x − 4) > 0"], "a": "x³ = x · x² ve 4x = x · 4" },
    { "ders": "5.3.2", "s": "1/x &lt; 1/(x − 2) eşitsizliğinde x hangi değerleri alamaz?", "c": ["0 ve 2", "Yalnız 0", "0 ve −2"], "a": "Bu değerler paydaları 0 yapar." },
    { "ders": "5.3.2", "s": "Aşağıdaki sayılardan hangisi (x + 2)/(x − 3) ≥ 2 eşitsizliğini sağlar?", "c": ["4", "3", "−2"], "a": "x = 4 için 6/1 = 6 ≥ 2" },
    { "ders": "5.3.2", "s": "x = 0, x⁴ &lt; 9x² eşitsizliğini sağlar mı?", "c": ["Hayır, 0 &lt; 0 yanlıştır", "Evet, 0 &lt; 9 doğrudur", "Evet, 0 &lt; 0 doğrudur"], "a": "x = 0 için iki taraf da 0 olur." },
    { "ders": "5.3.3", "s": "İki eşitsizliğin çözümleri (2, ∞) ve (1, 6) aralıklarıdır. İkisini birlikte sağlayan x değerleri hangisidir?", "c": ["(2, 6)", "(1, 6)", "(1, ∞)"], "a": "Ortak bölge 2 ile 6 arasıdır." },
    { "ders": "5.3.3", "s": "x + 1 ≥ 0 ve x² − 4 > 0 sisteminin tablosuna hangi kökler yazılır?", "c": ["−2, −1 ve 2", "−1 ve 2", "−2, 1 ve 2"], "a": "x + 1'in kökü −1, x² − 4'ün kökleri −2 ve 2'dir." },
    { "ders": "5.3.3", "s": "x = 4, \"x &lt; 4 ve x² − x − 2 ≥ 0\" sisteminin neden çözümü değildir?", "c": ["Birinci eşitsizliği sağlamaz", "Yalnız ikinci eşitsizliği sağlamaz", "İki eşitsizliği de sağlamaz"], "a": "4 &lt; 4 yanlıştır." },
    { "ders": "5.3.3", "s": "3 ≤ x² − 2x &lt; 8 eşitsizliği hangi iki eşitsizliğe ayrılır?", "c": ["3 ≤ x² − 2x ve x² − 2x &lt; 8", "3 ≤ x² − 2x veya x² − 2x &lt; 8", "3 ≤ x² ve −2x &lt; 8"], "a": "Ortadaki ifade iki sınırı birlikte sağlar." },
    { "ders": "5.3.3", "s": "x² − 4x ifadesi x = 5 için 5 olur. x = 5, 0 &lt; x² − 4x ≤ 5 eşitsizliğini sağlar mı?", "c": ["Evet, 5 ≤ 5 doğrudur", "Hayır, 5 ≤ 5 yanlıştır", "Hayır, 0 &lt; 5 yanlıştır"], "a": "0 &lt; 5 ve 5 ≤ 5 doğrudur." },
    { "ders": "5.3.3", "s": "1 ≤ (x − 2)² ≤ 9 ise x'in 2'ye uzaklığı hangi sayılar arasındadır? (Sınırlar dahil)", "c": ["1 ile 3", "1 ile 9", "0 ile 3"], "a": "Karekök alınır: 1 ≤ |x − 2| ≤ 3" },
    { "ders": "5.3.3", "s": "1/(x − 2) > 0 eşitsizliği hangisine denktir?", "c": ["x > 2", "x &lt; 2", "x ≥ 2"], "a": "Pay pozitif olduğundan payda da pozitif olmalıdır." },
    { "ders": "5.3.1", "s": "x² + x − 12 ifadesinin kökleri −4 ve 3'tür. İfade hangi x değeri için negatiftir?", "c": ["0", "5", "−6"], "a": "Kollar yukarıdır, ifade kökler arasında negatiftir." },
    {
      "ders": "5.3.1",
      "s": "−x² + 9 < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −3) ∪ (3, ∞)",
        "(−3, 3)",
        "(−∞, −3)"
      ],
      "a": "a < 0: köklerin dışı −."
    },
    {
      "ders": "5.3.1",
      "s": "x² − 6x + 10 > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "ℝ",
        "∅",
        "ℝ − {3}"
      ],
      "a": "Δ = 36 − 40 < 0, a > 0: hep +."
    },
    {
      "ders": "5.3.1",
      "s": "x² − 10x + 25 < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "∅",
        "ℝ − {5}",
        "{5}"
      ],
      "a": "(x − 5)² < 0: kare negatif olamaz."
    },
    { "ders": "5.3.2", "s": "x + 1 > 0 biliniyor. 6/(x + 1) ≥ 2 eşitsizliğinin iki tarafı x + 1 ile çarpılırsa hangisi elde edilir?", "c": ["6 ≥ 2(x + 1)", "6 ≤ 2(x + 1)", "6 ≥ 2 + (x + 1)"], "a": "Pozitif ifadeyle çarpınca yön değişmez." },
    { "ders": "5.3.2", "s": "(x − 1)/(x + 2) − 2 ifadesi tek kesir yapılırken paya ne yazılır? (Payda x + 2)", "c": ["(x − 1) − 2(x + 2)", "(x − 1) − 2", "(x − 1) + 2(x + 2)"], "a": "2, x + 2 ile genişletilir." },
    { "ders": "5.3.2", "s": "x³ − 9x = x(x − 3)(x + 3) olduğuna göre işaret tablosuna hangi kökler yazılır?", "c": ["−3, 0 ve 3", "−3 ve 3", "0 ve 3"], "a": "Her çarpan 0'a eşitlenir." },
    { "ders": "5.3.2", "s": "Negatif bir x sayısı 3/x > 1 eşitsizliğini neden sağlamaz?", "c": ["3/x negatif olur", "3/x tanımsız olur", "3/x tam 1 olur"], "a": "Pozitif bölü negatif, negatiftir." },
    { "ders": "5.3.2", "s": "x ≠ 0 iken x⁴ ≥ 4x² eşitsizliğinin iki tarafı x²'ye bölünürse yön neden değişmez?", "c": ["x² pozitiftir", "x² negatiftir", "x pozitiftir"], "a": "Pozitif sayıya bölünce yön aynı kalır." },
    { "ders": "5.3.2", "s": "(2x − 1)/(x − 3) − 1 ≤ 0 eşitsizliğinde sol taraf tek kesir yapılınca pay 2x − 1 − (x − 3) olur. Bu pay hangisine eşittir?", "c": ["x + 2", "x − 4", "3x − 4"], "a": "Parantez açılınca −3, +3 olur." },
    { "ders": "5.3.3", "s": "Bir sistemde ikinci eşitsizliğin çözümü, birincinin çözümünün tamamen içinde kalıyor. Sistemin çözümü hangisidir?", "c": ["İkincinin çözümü", "Birincinin çözümü", "Boş küme"], "a": "Ortak bölge içteki aralıktır." },
    { "ders": "5.3.3", "s": "x ≤ 1 ve −3 &lt; x &lt; 3 sistemini aşağıdaki sınır değerlerinden hangisi sağlar?", "c": ["1", "−3", "3"], "a": "Yalnız 1'de eşitlik vardır ve 1, −3 ile 3 arasındadır." },
    { "ders": "5.3.3", "s": "x = −3, 4 &lt; x² &lt; 25 eşitsizliğini sağlar mı?", "c": ["Evet, x² = 9 olur", "Hayır, x² = −9 olur", "Hayır, x² = 6 olur"], "a": "(−3)² = 9, 4 ile 25 arasındadır." },
    { "ders": "5.3.3", "s": "A = x² − 3x ve −2 ≤ A &lt; 4 olduğuna göre A hangi değeri alamaz?", "c": ["4", "−2", "0"], "a": "A &lt; 4 olduğundan 4 dahil değildir." },
    { "ders": "5.3.3", "s": "x² − 1 > 0 ve (x − 4)/(x + 2) ≤ 0 sisteminin çözümüne aşağıdakilerden hangisi girer?", "c": ["4", "1", "−2"], "a": "4 için 15 > 0 ve 0 ≤ 0 doğrudur." }
  ],
  "yks-esit-4": [
    {
      "ders": "5.4.1",
      "s": "f(x) = √((x + 2)(x − 4)) fonksiyonunun tanım kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −2] ∪ [4, ∞)",
        "[−2, 4]",
        "(−∞, −2) ∪ (4, ∞)"
      ],
      "a": "Kök içi ≥ 0: + bölgeler, noktalar dolu."
    },
    { "ders": "5.4.1", "s": "√(x − 2)/(x − 6) ifadesinin reel sayı olması için hangi şartlar gerekir?", "c": ["x ≥ 2 ve x ≠ 6", "x > 2 ve x ≠ 6", "x ≥ 2 ve x > 6"], "a": "Kökün içi negatif, payda 0 olamaz." },
    { "ders": "5.4.1", "s": "√(x + 1) pozitif iken √(x + 1)/(x − 3) &lt; 0 olması için hangisi gerekir?", "c": ["x − 3 &lt; 0", "x − 3 > 0", "x − 3 = 0"], "a": "Pay pozitifse payda negatif olmalıdır." },
    { "ders": "5.4.1", "s": "x = 5 için √(x − 5)/(x − 8) ifadesinin değeri nedir?", "c": ["0", "−1/3", "Tanımsız"], "a": "Pay √0 = 0, payda −3 olur." },
    { "ders": "5.4.1", "s": "x > −2 iken (x − 3)/√(x + 2) kesrinin işaretini hangisi belirler?", "c": ["x − 3", "x + 2", "√(x + 2)"], "a": "Paydadaki kök hep pozitiftir." },
    {
      "ders": "5.4.1",
      "s": "1/√(x − 4) ifadesinin reel sayı olması için x'e konan şart hangisidir?",
      "c": [
        "x > 4",
        "x ≥ 4",
        "x ≠ 4"
      ],
      "a": "Kök paydada: içi negatif de 0 da olamaz."
    },
    { "ders": "5.4.1", "s": "√(x − 2) · (x − 7) çarpımını 0 yapan x değerleri hangileridir?", "c": ["2 ve 7", "Yalnız 7", "−2 ve 7"], "a": "x = 2'de kök, x = 7'de x − 7 sıfır olur." },
    { "ders": "5.4.1", "s": "f(x) = √((x − 1)/(x + 3)) fonksiyonunun tanım kümesini bulmak için hangi eşitsizlik çözülür?", "c": ["(x − 1)/(x + 3) ≥ 0", "(x − 1)/(x + 3) > 0", "(x − 1)/(x + 3) ≤ 0"], "a": "Karekökün içi 0 ya da pozitif olmalıdır." },
    {
      "ders": "5.4.2",
      "s": "Kolları yukarı olan y = f(x) parabolü x eksenini yalnız −2 ve 5'te kesmektedir. f(x) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 5)",
        "(−∞, −2) ∪ (5, ∞)",
        "[−2, 5]"
      ],
      "a": "Kökler arasında grafik eksenin altında."
    },
    { "ders": "5.4.2", "s": "y = f(x) grafiği x eksenini −1, 2 ve 4'te kesiyor. Bu sayılar f(x) ≥ 0 eşitsizliğinin çözüm kümesine girer mi?", "c": ["Evet, f(x) = 0 olur", "Hayır, f(x) = 0 olur", "Hayır, f(x) negatif olur"], "a": "0 ≥ 0 doğrudur." },
    { "ders": "5.4.2", "s": "x &lt; 0 ve f(x) > 0 olan yerde x · f(x) çarpımının işareti nedir?", "c": ["Negatif", "Pozitif", "Sıfır"], "a": "Ters işaretli iki sayının çarpımı negatiftir." },
    {
      "ders": "5.4.2",
      "s": "y = f(x) ve y = g(x) grafikleri yalnız x = −2 ve x = 3'te kesişiyor; bu iki değer arasında f'nin grafiği g'ninkinin altında kalıyor. f(x) ≤ g(x) eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−2, 3]",
        "(−2, 3)",
        "(−∞, −2] ∪ [3, ∞)"
      ],
      "a": "f altta: −2 ile 3 arası; ≤ ise kesişme noktaları dahil."
    },
    { "ders": "5.4.2", "s": "x = 5'te f'nin grafiği x ekseninin altındadır. f(5)/6 kesrinin işareti nedir?", "c": ["Negatif", "Pozitif", "Belli olmaz"], "a": "f(5) &lt; 0 ve 6 > 0'dır." },
    { "ders": "5.4.2", "s": "f(x) = x² ve g(x) = 2x + 3 olduğuna göre f(x) &lt; g(x) eşitsizliği hangisine denktir?", "c": ["x² − 2x − 3 &lt; 0", "x² − 2x − 3 > 0", "x² + 2x + 3 &lt; 0"], "a": "2x + 3 sol tarafa işaret değiştirerek geçer." },
    {
      "ders": "5.4.3",
      "s": "x² + 3x + m − 4 = 0 denkleminin kökleri zıt işaretli olduğuna göre m için hangisi doğrudur?",
      "c": [
        "m < 4",
        "m > 4",
        "m < −4"
      ],
      "a": "Çarpım c/a = m − 4 < 0."
    },
    {
      "ders": "5.4.3",
      "s": "(m − 3)x² + x − 5 = 0 denkleminin kökleri zıt işaretli olduğuna göre m için hangisi doğrudur?",
      "c": [
        "m > 3",
        "m < 3",
        "m > 5"
      ],
      "a": "Çarpım −5/(m − 3) < 0 ⇒ m − 3 > 0."
    },
    { "ders": "5.4.3", "s": "x² − 6x + m = 0 denkleminin iki reel kökü varsa köklerinin toplamı kaçtır?", "c": ["6", "−6", "m"], "a": "−b/a = −(−6)/1 = 6" },
    { "ders": "5.4.3", "s": "x² + 6x + m − 1 = 0 denkleminin iki reel kökü varsa köklerinin çarpımı hangisidir?", "c": ["m − 1", "1 − m", "−6"], "a": "c/a = (m − 1)/1" },
    {
      "ders": "5.4.3",
      "s": "İkinci dereceden bir denklemin kökler çarpımı negatif ise kökler için hangisi doğrudur?",
      "c": [
        "Zıt işaretlidir.",
        "İkisi de negatiftir.",
        "İkisi de pozitiftir."
      ],
      "a": "Çarpım negatif ⇔ biri pozitif, biri negatif."
    },
    { "ders": "5.4.3", "s": "Aşağıdaki denklemlerden hangisinin kökleri zıt işaretlidir?", "c": ["x² + 4x − 1 = 0", "x² − 4x + 1 = 0", "x² + 4x + 1 = 0"], "a": "Kökler çarpımı c/a = −1 negatiftir." },
    {
      "ders": "5.4.1",
      "s": "f(x) = √(9 − x²) fonksiyonunun tanım kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−3, 3]",
        "(−∞, −3] ∪ [3, ∞)",
        "(−3, 3)"
      ],
      "a": "9 − x² ≥ 0; a < 0: kökler arası +, noktalar dolu."
    },
    { "ders": "5.4.1", "s": "x = −4, √(x + 4) · (x − 1) > 0 eşitsizliğini neden sağlamaz?", "c": ["Çarpım 0 olur", "Kökün içi negatif olur", "Payda 0 olur"], "a": "√0 = 0 ve 0 > 0 yanlıştır." },
    { "ders": "5.4.1", "s": "√(6 − x) ifadesi hangi x değeri için reel sayı değildir?", "c": ["7", "6", "−10"], "a": "x = 7 için kökün içi −1 olur." },
    { "ders": "5.4.1", "s": "x = 4 için √(x − 3)/(x − 9) ifadesinin işareti nedir?", "c": ["Negatif", "Pozitif", "Sıfır"], "a": "√1/(−5) = −1/5" },
    {
      "ders": "5.4.2",
      "s": "Kolları aşağı olan y = f(x) parabolü x eksenini yalnız −3 ve 1'de kesmektedir. f(x) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−3, 1)",
        "(−∞, −3) ∪ (1, ∞)",
        "[−3, 1]"
      ],
      "a": "Kollar aşağı: kökler arasında eksenin üstü."
    },
    {
      "ders": "5.4.2",
      "s": "y = f(x) doğrusu x eksenini −2'de kesiyor; −2'nin sağında eksenin üstünde kalıyor. f(x) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −2]",
        "[−2, ∞)",
        "(−∞, −2)"
      ],
      "a": "−2'nin solunda eksenin altı; ≤ ise −2 dahil."
    },
    {
      "ders": "5.4.2",
      "s": "Kolları yukarı olan y = f(x) parabolü x eksenine yalnız 2'de değmektedir. f(x) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "ℝ − {2}",
        "ℝ",
        "(2, ∞)"
      ],
      "a": "Eksene teğet: 2'de f = 0, başka her yerde üstte."
    },
    { "ders": "5.4.2", "s": "Kolları yukarı olan y = f(x) parabolü x eksenini −1 ve 4'te kesiyor. f(0)'ın işareti nedir?", "c": ["Negatif", "Pozitif", "Sıfır"], "a": "0, köklerin arasındadır. Parabol orada eksenin altındadır." },
    {
      "ders": "5.4.2",
      "s": "y = f(x) ve y = g(x) grafikleri yalnız x = 0 ve x = 4'te kesişiyor; bu iki değer arasında f'nin grafiği g'ninkinin üstünde kalıyor. f(x) > g(x) eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "3",
        "5",
        "4"
      ],
      "a": "0 < x < 4: 1, 2, 3."
    },
    { "ders": "5.4.2", "s": "f(x) = x² − 4 ve g(x) = 3x grafiklerinin kesiştiği x değerleri hangi denklemle bulunur?", "c": ["x² − 4 = 3x", "x² − 4 = 0", "x² − 4 + 3x = 0"], "a": "Kesişimde f(x) = g(x) olur." },
    {
      "ders": "5.4.3",
      "s": "x² − 5x + m + 1 = 0 denkleminin kökleri zıt işaretli olduğuna göre m için hangisi doğrudur?",
      "c": [
        "m < −1",
        "m > −1",
        "m < 1"
      ],
      "a": "Çarpım m + 1 < 0."
    },
    {
      "ders": "5.4.3",
      "s": "(2 − m)x² + 3x + 4 = 0 denkleminin kökleri zıt işaretli olduğuna göre m için hangisi doğrudur?",
      "c": [
        "m > 2",
        "m < 2",
        "m > −2"
      ],
      "a": "Çarpım 4/(2 − m) < 0 ⇒ 2 − m < 0."
    },
    { "ders": "5.4.3", "s": "İkinci dereceden bir denklemin iki farklı pozitif kökü varsa Δ için hangisi doğrudur?", "c": ["Δ > 0", "Δ = 0", "Δ &lt; 0"], "a": "Kökler reel ve farklı ise Δ pozitiftir." },
    { "ders": "5.4.3", "s": "Kökleri −2 ve −6 olan denklemde kökler toplamı ile kökler çarpımının işaretleri sırasıyla hangisidir?", "c": ["−, +", "−, −", "+, +"], "a": "Toplam −8, çarpım 12'dir." },
    {
      "ders": "5.4.3",
      "s": "x² + 2x − 7 = 0 denkleminin kökleri için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "Zıt işaretlidir.",
        "İkisi de negatiftir.",
        "İkisi de pozitiftir."
      ],
      "a": "Çarpım −7 < 0."
    },
    {
      "ders": "5.4.3",
      "s": "x² − 7x + 10 = 0 denkleminin kökleri için aşağıdakilerden hangisi doğrudur?",
      "c": [
        "İkisi de pozitiftir.",
        "İkisi de negatiftir.",
        "Zıt işaretlidir."
      ],
      "a": "Δ = 9 > 0, çarpım 10 > 0, toplam 7 > 0."
    }
  ]
};
  var dy = {
  "yks-esit-1": [
    [
      "5.1.1",
      "2x − 6 < 0 eşitsizliğinin çözüm kümesi (−∞, 3)'tür.",
      true
    ],
    [
      "5.1.1",
      "−3x < 9 ise x < −3'tür.",
      false,
      "Negatif sayıya bölünce yön döner: x > −3."
    ],
    [
      "5.1.1",
      "ax + b ifadesinde kökün sağındaki bölgeye a'nın işareti yazılır.",
      true
    ],
    [
      "5.1.2",
      "Bir eşitsizliğin iki tarafı x − 1 ile çarpılabilir.",
      false,
      "x − 1'in işareti bilinmez; yönün dönüp dönmeyeceği belli olmaz."
    ],
    [
      "5.1.2",
      "(x − 1)/(x + 2) ≤ 0 eşitsizliğinde x = −2 çözüm kümesine girer.",
      false,
      "Paydanın kökü hep boş nokta: x = −2'de kesir tanımsız."
    ],
    [
      "5.1.2",
      "(x − 2)(x + 3) < 0 eşitsizliğinin çözüm kümesi (−3, 2)'dir.",
      true
    ],
    [
      "5.1.3",
      "(x + 1)(x − 2)(x − 4) ifadesinin işareti her kökte değişir.",
      true
    ],
    [
      "5.1.3",
      "İşaret tablosunda en sağdaki bölge her zaman + olur.",
      false,
      "En sağ = üstteki işaretlerin çarpımı; (2 − x)(x + 1)'de en sağ −."
    ],
    [
      "5.1.3",
      "x(x − 3) < 0 eşitsizliğinin çözüm kümesi (0, 3)'tür.",
      true
    ],
    [
      "5.1.1",
      "Sınır dahil değilse sayı doğrusunda nokta boş çizilir.",
      true
    ],
    [
      "5.1.1",
      "x + 3 ≥ 0 eşitsizliğinin çözüm kümesi (−3, ∞)'dur.",
      false,
      "≥ var: −3 dahil, Ç.K. = [−3, ∞)."
    ],
    [
      "5.1.1",
      "5 − x ifadesi 5'in solunda pozitiftir.",
      true
    ],
    [
      "5.1.1",
      "2x − 4 ifadesinin kökü −2'dir.",
      false,
      "2x − 4 = 0 ⇒ x = 2."
    ],
    [
      "5.1.2",
      "Aynı işaretli iki çarpanın çarpımı pozitiftir.",
      true
    ],
    [
      "5.1.2",
      "(x − 3)(x + 2) ≥ 0 eşitsizliğinde −2 ve 3 çözüm kümesine girer.",
      true
    ],
    [
      "5.1.2",
      "(3 − x)(x + 1) ifadesinin işaret tablosunda en sağdaki bölge + olur.",
      false,
      "Üstteki işaretler − ve +: en sağ −."
    ],
    [
      "5.1.2",
      "(x + 4)/(x − 2) ≥ 0 eşitsizliğinin çözüm kümesi (−∞, −4] ∪ [2, ∞)'dur.",
      false,
      "Payda kökü 2 boş: (−∞, −4] ∪ (2, ∞)."
    ],
    [
      "5.1.3",
      "x(x − 5) ifadesinde x de bir çarpandır ve kökü 0'dır.",
      true
    ],
    [
      "5.1.3",
      "(x + 2)(x − 1)(x − 4)(x − 6) ifadesinin işaret tablosunda beş bölge vardır.",
      true
    ],
    [
      "5.1.3",
      "(x² − 9)(x − 1) ifadesinde x² − 9, tabloya yazılmadan önce (x − 3)(x + 3) diye ayrılır.",
      true
    ],
    [
      "5.1.3",
      "(x − 1)(x − 2)(x − 3) < 0 eşitsizliğinin çözüm kümesi (1, 2) ∪ (3, ∞)'dur.",
      false,
      "En sağ +: < 0 için (−∞, 1) ∪ (2, 3)."
    ]
  ],
  "yks-esit-2": [
    [
      "5.2.1",
      "(x − 2)² ifadesinin işareti 2'nin iki yanında aynıdır.",
      true
    ],
    [
      "5.2.1",
      "(x + 1)³ ifadesi −1'de işaret değiştirmez.",
      false,
      "Kuvvet tek: işaret değişir, x + 1 gibi davranır."
    ],
    [
      "5.2.1",
      "(x − 3)² < 0 eşitsizliğinin çözüm kümesi boş kümedir.",
      true
    ],
    [
      "5.2.1",
      "(x + 2)²(x − 1) ≥ 0 eşitsizliğinin çözüm kümesi [1, ∞)'dur.",
      false,
      "x = −2'de ifade 0: Ç.K. = {−2} ∪ [1, ∞)."
    ],
    [
      "5.2.2",
      "2<sup>x</sup> ifadesi bazı x değerleri için negatif olur.",
      false,
      "Üslü ifade hep pozitiftir; 2<sup>−3</sup> = 1/8 bile pozitif."
    ],
    [
      "5.2.2",
      "Eşitsizlikte −x² − 2 çarpanı silinince yön döner.",
      true
    ],
    [
      "5.2.2",
      "x² − 4 ifadesinin kökü yoktur.",
      false,
      "x² − 4 = (x − 2)(x + 2): kökleri −2 ve 2."
    ],
    [
      "5.2.3",
      "|x + 5| ifadesi −5'te işaret değiştirmez.",
      true
    ],
    [
      "5.2.3",
      "|x| − 2 ifadesi hiçbir x için negatif olmaz.",
      false,
      "x = 0'da −2'dir; kökler −2 ve 2, arası −."
    ],
    [
      "5.2.3",
      "|x − 1|(x + 3) ≤ 0 eşitsizliğinde x = 1 çözüme girer.",
      true
    ],
    [
      "5.2.1",
      "(x − 4)⁴ ifadesi 4'te işaret değiştirir.",
      false,
      "Kuvvet çift: işaret değişmez."
    ],
    [
      "5.2.1",
      "(x + 1)²(x − 2) < 0 eşitsizliğinin çözüm kümesi (−∞, 2) − {−1}'dir.",
      true
    ],
    [
      "5.2.1",
      "Çift kuvvetli çarpanın üstüne her zaman + yazılır.",
      true
    ],
    [
      "5.2.2",
      "x² + 1 çarpanı silinince eşitsizliğin yönü değişmez.",
      true
    ],
    [
      "5.2.2",
      "Δ < 0 ve a > 0 olan ax² + bx + c her x için pozitiftir.",
      true
    ],
    [
      "5.2.2",
      "Kökü olmayan bir çarpan paydadaysa tabloya boş nokta konur.",
      false,
      "Hiç 0 olmadığı için tabloya nokta koymaz."
    ],
    [
      "5.2.2",
      "x² + x + 7 ifadesinin işaretini bulmak için x = 0 yazmak yeter.",
      true
    ],
    [
      "5.2.3",
      "Mutlak değer hiçbir zaman negatif olmaz.",
      true
    ],
    [
      "5.2.3",
      "|x − 3| ifadesinin kökü yoktur.",
      false,
      "x = 3'te 0 olur; kök 3'tür, çift katlı kök gibi davranır."
    ],
    [
      "5.2.3",
      "|x − 4|(x + 1) > 0 eşitsizliğinde x = 4 çözüme girmez.",
      true
    ],
    [
      "5.2.3",
      "|x| − 3 ifadesi −3 ile 3 arasında pozitiftir.",
      false,
      "Arası negatiftir: x = 0'da −3."
    ]
  ],
  "yks-esit-3": [
    [
      "5.3.1",
      "İki kökü olan ax² + bx + c (a > 0) ifadesi kökler arasında negatiftir.",
      true
    ],
    [
      "5.3.1",
      "x² > 16 ise x > 4'tür.",
      false,
      "x = −5 de sağlar: Ç.K. = (−∞, −4) ∪ (4, ∞)."
    ],
    [
      "5.3.1",
      "Δ < 0 ve a < 0 ise ax² + bx + c her x için negatiftir.",
      true
    ],
    [
      "5.3.1",
      "x² + x + 1 > 0 eşitsizliğinin çözüm kümesi ℝ'dir.",
      true
    ],
    [
      "5.3.2",
      "Kesirli eşitsizlikte içler dışlar çarpımı yapılabilir.",
      false,
      "Paydaların işareti bilinmez; bir taraf 0 yapılır, tek kesir kurulur."
    ],
    [
      "5.3.2",
      "x³ > x eşitsizliğinde iki taraf x'e bölünerek x² > 1 yazılabilir.",
      false,
      "x'in işareti bilinmez; x³ − x > 0 yazılıp çarpanlara ayrılır."
    ],
    [
      "5.3.2",
      "2/(x − 1) ≤ 1 eşitsizliğinde x = 1 çözüme girmez.",
      true
    ],
    [
      "5.3.3",
      "'ve' ile bağlı eşitsizliklerde çözümlerin ortak bölgesi alınır.",
      true
    ],
    [
      "5.3.3",
      "2 < x² < 9 eşitsizliğinde iki parçanın çözümleri birleştirilir.",
      false,
      "İki eşitsizlik birlikte sağlanmalı: ortak bölge (kesişim) alınır."
    ],
    [
      "5.3.3",
      "'veya' ile bağlı iki eşitsizliğin çözüm kümesi, çözümlerin birleşimidir.",
      true
    ],
    [
      "5.3.1",
      "x² − 4x + 4 ≥ 0 eşitsizliğinin çözüm kümesi ℝ'dir.",
      true
    ],
    [
      "5.3.1",
      "x² + 2x + 2 < 0 eşitsizliğinin çözüm kümesi ℝ'dir.",
      false,
      "Δ < 0, a > 0: ifade hep +; Ç.K. = ∅."
    ],
    [
      "5.3.1",
      "ax² + bx + c'nin işareti, parabolün x ekseninin üstünde ya da altında olmasından okunur.",
      true
    ],
    [
      "5.3.2",
      "Kesirli eşitsizlikte önce bir taraf 0 yapılır.",
      true
    ],
    [
      "5.3.2",
      "x⁵ > x³ eşitsizliğinde iki taraf x³'e bölünebilir.",
      false,
      "x³'ün işareti bilinmez; x³(x² − 1) > 0 yazılır."
    ],
    [
      "5.3.2",
      "1/x > 2 eşitsizliği (1 − 2x)/x > 0 biçiminde yazılabilir.",
      true
    ],
    ["5.3.2", "x = 1, x³ &lt; 4x eşitsizliğini sağlar.", true],
    [
      "5.3.3",
      "Çift taraflı eşitsizlik iki ayrı eşitsizliğe ayrılarak çözülür.",
      true
    ],
    [
      "5.3.3",
      "Sistem tablosunda çözüm, bütün satırlarda taralı olan bölgedir.",
      true
    ],
    [
      "5.3.3",
      "x > 2 ve x < 1 eşitsizliklerini birlikte sağlayan x vardır.",
      false,
      "Ortak bölge yoktur: Ç.K. = ∅."
    ],
    [
      "5.3.3",
      "4 ≤ (x − 1)² ≤ 9 eşitsizliği 2 ≤ |x − 1| ≤ 3 biçiminde yazılabilir.",
      true
    ]
  ],
  "yks-esit-4": [
    [
      "5.4.1",
      "√(−9) bir reel sayıdır.",
      false,
      "Karekökün içi negatif olamaz."
    ],
    [
      "5.4.1",
      "∛(−8) = −2'dir.",
      true
    ],
    [
      "5.4.1",
      "√A paydadaysa A > 0 olmalıdır.",
      true
    ],
    [
      "5.4.1",
      "√(x − 1)/(x − 3) ≤ 0 eşitsizliğinin çözüm kümesi (−∞, 3)'tür.",
      false,
      "x < 1'de kök tanımsız: Ç.K. = [1, 3)."
    ],
    [
      "5.4.2",
      "f(x) > 0 eşitsizliği, grafiğin x ekseninin üstünde kaldığı x değerleriyle sağlanır.",
      true
    ],
    [
      "5.4.2",
      "Grafikten x · f(x) > 0 çözmek için f'nin formülünü bulmak gerekir.",
      false,
      "Kökleri ve hangi bölgede üstte/altta olduğunu okumak yeter."
    ],
    [
      "5.4.2",
      "f(x) ≤ g(x), f'nin grafiğinin g'ninkinin altında kaldığı ya da onunla kesiştiği x'lerde sağlanır.",
      true
    ],
    [
      "5.4.3",
      "Kökleri zıt işaretli denklemde Δ'ya ayrıca bakmak gerekir.",
      false,
      "c/a < 0 ise Δ kendiliğinden pozitiftir."
    ],
    [
      "5.4.3",
      "Kökler çarpımı pozitif ise iki kök de pozitiftir.",
      false,
      "Kökler aynı işaretlidir; ikisi de negatif olabilir, toplama bakılır."
    ],
    [
      "5.4.3",
      "İki farklı negatif kök için Δ > 0, c/a > 0 ve −b/a < 0 olmalıdır.",
      true
    ],
    [
      "5.4.1",
      "√A hiçbir zaman negatif olmaz.",
      true
    ],
    [
      "5.4.1",
      "∛A reel sayı ise A ≥ 0 olmalıdır.",
      false,
      "Tek dereceli kökte böyle bir şart yoktur."
    ],
    [
      "5.4.1",
      "√(x − 4)/(x − 9) ≥ 0 eşitsizliğinde x = 4 çözüme girer.",
      true
    ],
    [
      "5.4.2",
      "Grafiğin x eksenini kestiği yerler f'nin kökleridir.",
      true
    ],
    [
      "5.4.2",
      "f(x) < 0 ise grafikteki nokta x ekseninin üstündedir.",
      false,
      "f(x) < 0 ise nokta eksenin altındadır."
    ],
    [
      "5.4.2",
      "f(x)/(x + 1) ≥ 0 sorusunda x = −1 her zaman boş noktadır.",
      true
    ],
    [
      "5.4.2",
      "İki grafiğin kesiştiği noktalar f(x) ≤ g(x) eşitsizliğinin çözüm kümesine girmez.",
      false,
      "Kesişmede f = g; ≤ var, dahildir."
    ],
    [
      "5.4.3",
      "Kökler çarpımı c/a, kökler toplamı −b/a'dır.",
      true
    ],
    [
      "5.4.3",
      "İki farklı pozitif kök için −b/a > 0 olmalıdır.",
      true
    ],
    [
      "5.4.3",
      "Kökler çarpımı 0 ise köklerden biri pozitiftir.",
      false,
      "Çarpım 0 ise köklerden biri 0'dır; 0 ne pozitif ne negatiftir."
    ],
    [
      "5.4.3",
      "Zıt işaretli kökler için yalnız c/a < 0 şartı yeter.",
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
