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
    {
      "ders": "5.1.1",
      "s": "6 − x > 0 eşitsizliğini sağlayan kaç tane pozitif tam sayı vardır?",
      "c": [
        "5",
        "6",
        "4"
      ],
      "a": "x < 6: 1, 2, 3, 4, 5."
    },
    {
      "ders": "5.1.1",
      "s": "−4x + 8 < 0 eşitsizliğini sağlayan en küçük tam sayı kaçtır?",
      "c": [
        "3",
        "2",
        "1"
      ],
      "a": "Kök 2, en sağ −; < 0 sağ bölge: x > 2."
    },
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
    {
      "ders": "5.1.2",
      "s": "(x − 2)/(x + 3) < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "4",
        "5",
        "6"
      ],
      "a": "−3 < x < 2: −2, −1, 0, 1."
    },
    {
      "ders": "5.1.2",
      "s": "(x + 1)(x − 4) ≤ 0 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?",
      "c": [
        "9",
        "10",
        "5"
      ],
      "a": "[−1, 4]: −1 + 0 + 1 + 2 + 3 + 4 = 9."
    },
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
    {
      "ders": "5.1.3",
      "s": "(x + 1)(x − 2)(x − 5) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −1) ∪ (2, 5)",
        "(−1, 2) ∪ (5, ∞)",
        "(2, 5)"
      ],
      "a": "Kökler −1, 2, 5; en sağ +; − bölgeler."
    },
    {
      "ders": "5.1.3",
      "s": "x(x − 4)(x + 2) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−2, 0] ∪ [4, ∞)",
        "(−∞, −2] ∪ [0, 4]",
        "[−2, 0] ∪ (4, ∞)"
      ],
      "a": "Kökler −2, 0, 4; en sağ +; + bölgeler, noktalar dolu."
    },
    {
      "ders": "5.1.3",
      "s": "(x + 3)(2 − x)(x − 6) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −3) ∪ (2, 6)",
        "(−3, 2) ∪ (6, ∞)",
        "(2, 6)"
      ],
      "a": "En sağ + · − · + = −; sağdan sola −, +, −, +."
    },
    {
      "ders": "5.1.3",
      "s": "(x² − 16)(x − 1) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −4] ∪ [1, 4]",
        "[−4, 1] ∪ [4, ∞)",
        "(−∞, 4]"
      ],
      "a": "(x − 4)(x + 4)(x − 1); kökler −4, 1, 4; en sağ +."
    },
    {
      "ders": "5.1.3",
      "s": "((x − 1)(x + 3))/(x − 4) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−3, 1] ∪ (4, ∞)",
        "[−3, 1] ∪ [4, ∞)",
        "(−∞, −3] ∪ [1, 4)"
      ],
      "a": "En sağ +; payda kökü 4 boş."
    },
    {
      "ders": "5.1.3",
      "s": "(x + 4)(x − 1)(x − 3) < 0 eşitsizliğini sağlayan kaç tane pozitif tam sayı vardır?",
      "c": [
        "1",
        "2",
        "3"
      ],
      "a": "Ç.K. = (−∞, −4) ∪ (1, 3): yalnız 2."
    },
    {
      "ders": "5.1.3",
      "s": "(x + 2)(x − 1)(x − 3)(x − 5) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 1) ∪ (3, 5)",
        "(−∞, −2) ∪ (1, 3) ∪ (5, ∞)",
        "(−2, 5)"
      ],
      "a": "Dört kök, en sağ +; sağdan sola +, −, +, −, +."
    },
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
    {
      "ders": "5.1.1",
      "s": "8 − 2x ≥ 0 eşitsizliğini sağlayan kaç tane doğal sayı vardır?",
      "c": [
        "5",
        "4",
        "3"
      ],
      "a": "x ≤ 4: 0, 1, 2, 3, 4."
    },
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
    {
      "ders": "5.1.2",
      "s": "(x + 6)(x − 1) < 0 eşitsizliğini sağlayan en büyük tam sayı kaçtır?",
      "c": [
        "0",
        "1",
        "−1"
      ],
      "a": "−6 < x < 1: 1 dahil değil, en büyük 0."
    },
    {
      "ders": "5.1.3",
      "s": "(x − 1)(x − 3)(x − 6) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[1, 3] ∪ [6, ∞)",
        "(−∞, 1] ∪ [3, 6]",
        "[1, 3] ∪ (6, ∞)"
      ],
      "a": "Kökler 1, 3, 6; en sağ +; + bölgeler, noktalar dolu."
    },
    {
      "ders": "5.1.3",
      "s": "x(x + 5)(x − 2) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −5) ∪ (0, 2)",
        "(−5, 0) ∪ (2, ∞)",
        "(0, 2)"
      ],
      "a": "Kökler −5, 0, 2; en sağ +; − bölgeler."
    },
    {
      "ders": "5.1.3",
      "s": "(x² − 1)(x + 3) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−3, −1) ∪ (1, ∞)",
        "(−∞, −3) ∪ (−1, 1)",
        "(1, ∞)"
      ],
      "a": "(x − 1)(x + 1)(x + 3); kökler −3, −1, 1; en sağ +."
    },
    {
      "ders": "5.1.3",
      "s": "x(x − 2)/(x + 4) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −4) ∪ [0, 2]",
        "(−∞, −4] ∪ [0, 2]",
        "(−4, 0] ∪ [2, ∞)"
      ],
      "a": "Kökler −4 (payda, boş), 0, 2; en sağ +."
    },
    {
      "ders": "5.1.3",
      "s": "(x + 2)(4 − x)(x − 1) ≥ 0 eşitsizliğini sağlayan kaç tane pozitif tam sayı vardır?",
      "c": [
        "4",
        "3",
        "2"
      ],
      "a": "En sağ −; Ç.K. = (−∞, −2] ∪ [1, 4]: 1, 2, 3, 4."
    }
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
    {
      "ders": "5.2.1",
      "s": "(x − 3)²(x + 1)(x − 5) < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "4",
        "5",
        "3"
      ],
      "a": "Ç.K. = (−1, 5) − {3}: 0, 1, 2, 4."
    },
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
    {
      "ders": "5.2.2",
      "s": "(x² + x + 4)(x − 3)(x + 1) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−1, 3]",
        "(−1, 3)",
        "(−∞, −1] ∪ [3, ∞)"
      ],
      "a": "Δ = 1 − 16 < 0: x² + x + 4 hep +, silinir."
    },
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
    {
      "ders": "5.2.3",
      "s": "(|x| − 3)(x − 6) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −3) ∪ (3, 6)",
        "(−3, 3) ∪ (6, ∞)",
        "(3, 6)"
      ],
      "a": "Kökler −3, 3, 6; en sağ +, her kökte değişir."
    },
    {
      "ders": "5.2.3",
      "s": "(|x − 1| − 2)/(x − 5) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −1] ∪ [3, 5)",
        "[−1, 3] ∪ (5, ∞)",
        "(−∞, −1] ∪ [3, 5]"
      ],
      "a": "|x − 1| = 2 ⇒ −1, 3 (dolu); payda kökü 5 boş; en sağ +."
    },
    {
      "ders": "5.2.3",
      "s": "|x − 4|(x + 1)(x − 7) < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "6",
        "7",
        "5"
      ],
      "a": "Ç.K. = (−1, 7) − {4}: 0, 1, 2, 3, 5, 6."
    },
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
    {
      "ders": "5.2.2",
      "s": "5<sup>x</sup>(x − 1)(x − 4) < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "2",
        "4",
        "3"
      ],
      "a": "5<sup>x</sup> silinir; 1 < x < 4: 2 ve 3."
    },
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
    {
      "ders": "5.2.3",
      "s": "(|x| − 1)(x + 4) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −4] ∪ [−1, 1]",
        "[−4, −1] ∪ [1, ∞)",
        "[−1, 1]"
      ],
      "a": "Kökler −4, −1, 1; en sağ +, her kökte değişir."
    },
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
    {
      "ders": "5.3.1",
      "s": "x² − 2x − 8 < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 4)",
        "(−∞, −2) ∪ (4, ∞)",
        "[−2, 4]"
      ],
      "a": "(x − 4)(x + 2) < 0; a > 0: kökler arası −."
    },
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
    {
      "ders": "5.3.1",
      "s": "−x² + 3x + 4 > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, 4)",
        "(−∞, −1) ∪ (4, ∞)",
        "(−4, 1)"
      ],
      "a": "−(x − 4)(x + 1); a < 0: kökler arası +."
    },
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
    {
      "ders": "5.3.1",
      "s": "x² − 2x + m > 0 eşitsizliği her x için sağlandığına göre m'nin alabileceği en küçük tam sayı değeri kaçtır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "a > 0 ve Δ = 4 − 4m < 0 ⇒ m > 1."
    },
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
    {
      "ders": "5.3.2",
      "s": "4/(x − 1) ≤ 1 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 1) ∪ [5, ∞)",
        "[5, ∞)",
        "(1, 5]"
      ],
      "a": "(5 − x)/(x − 1) ≤ 0; en sağ −, payda kökü 1 boş."
    },
    {
      "ders": "5.3.2",
      "s": "x/(x − 2) > 3 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(2, 3)",
        "(−∞, 3)",
        "(−∞, 2) ∪ (3, ∞)"
      ],
      "a": "(6 − 2x)/(x − 2) > 0; içler dışlar yapılmaz."
    },
    {
      "ders": "5.3.2",
      "s": "x³ > 4x eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 0) ∪ (2, ∞)",
        "(2, ∞)",
        "(−∞, −2) ∪ (0, 2)"
      ],
      "a": "x'e bölünmez: x(x − 2)(x + 2) > 0."
    },
    {
      "ders": "5.3.2",
      "s": "1/x < 1/(x − 2) eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 0) ∪ (2, ∞)",
        "(0, 2)",
        "ℝ − {0, 2}"
      ],
      "a": "Bir taraf 0: −2/(x(x − 2)) < 0; pay hep −."
    },
    {
      "ders": "5.3.2",
      "s": "(x + 2)/(x − 3) ≥ 2 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "5",
        "6",
        "4"
      ],
      "a": "(8 − x)/(x − 3) ≥ 0 ⇒ (3, 8]: 4, 5, 6, 7, 8."
    },
    {
      "ders": "5.3.2",
      "s": "x⁴ < 9x² eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−3, 3) − {0}",
        "(−3, 3)",
        "(0, 3)"
      ],
      "a": "x²(x − 3)(x + 3) < 0; 0 çift katlı, orada ifade 0."
    },
    {
      "ders": "5.3.3",
      "s": "x − 2 > 0 ve (x − 1)(x − 6) < 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(2, 6)",
        "(1, 6)",
        "(1, ∞)"
      ],
      "a": "x > 2 ile (1, 6)'nın ortak bölgesi."
    },
    {
      "ders": "5.3.3",
      "s": "x + 1 ≥ 0 ve x² − 4 > 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(2, ∞)",
        "(−∞, −2) ∪ (2, ∞)",
        "[−1, 2)"
      ],
      "a": "x ≥ −1 ile (−∞, −2) ∪ (2, ∞)'un ortak bölgesi."
    },
    {
      "ders": "5.3.3",
      "s": "x < 4 ve x² − x − 2 ≥ 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −1] ∪ [2, 4)",
        "[−1, 2]",
        "(−∞, −1] ∪ [2, 4]"
      ],
      "a": "(x − 2)(x + 1) ≥ 0 çözümü ile x < 4'ün ortak bölgesi."
    },
    {
      "ders": "5.3.3",
      "s": "3 ≤ x² − 2x < 8 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, −1] ∪ [3, 4)",
        "(−2, 4)",
        "[−1, 3]"
      ],
      "a": "(x − 3)(x + 1) ≥ 0 ve (x − 4)(x + 2) < 0: ortak bölge."
    },
    {
      "ders": "5.3.3",
      "s": "0 < x² − 4x ≤ 5 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "2",
        "6",
        "4"
      ],
      "a": "(−∞, 0) ∪ (4, ∞) ile [−1, 5]'in ortağı: −1 ve 5."
    },
    {
      "ders": "5.3.3",
      "s": "1 ≤ (x − 2)² ≤ 9 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−1, 1] ∪ [3, 5]",
        "[3, 5]",
        "[−1, 5]"
      ],
      "a": "1 ≤ |x − 2| ≤ 3: x − 2 iki parçada."
    },
    {
      "ders": "5.3.3",
      "s": "1/(x − 2) > 0 ve x² − 16 < 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(2, 4)",
        "(−4, 4)",
        "(2, ∞)"
      ],
      "a": "x > 2 ile (−4, 4)'ün ortak bölgesi."
    },
    {
      "ders": "5.3.1",
      "s": "x² + x − 12 ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −4] ∪ [3, ∞)",
        "[−4, 3]",
        "(−∞, −3] ∪ [4, ∞)"
      ],
      "a": "(x + 4)(x − 3) ≥ 0; köklerin dışı +."
    },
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
    {
      "ders": "5.3.2",
      "s": "6/(x + 1) ≥ 2 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, 2]",
        "(−∞, 2]",
        "[−1, 2]"
      ],
      "a": "(4 − 2x)/(x + 1) ≥ 0; payda kökü −1 boş."
    },
    {
      "ders": "5.3.2",
      "s": "(x − 1)/(x + 2) < 2 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −5) ∪ (−2, ∞)",
        "(−5, ∞)",
        "(−5, −2)"
      ],
      "a": "(−x − 5)/(x + 2) < 0; en sağ −."
    },
    {
      "ders": "5.3.2",
      "s": "x³ ≤ 9x eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −3] ∪ [0, 3]",
        "(−∞, 3]",
        "[−3, 0] ∪ [3, ∞)"
      ],
      "a": "x(x − 3)(x + 3) ≤ 0; x'e bölünmez."
    },
    {
      "ders": "5.3.2",
      "s": "3/x > 1 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(0, 3)",
        "(−∞, 3)",
        "(3, ∞)"
      ],
      "a": "(3 − x)/x > 0; en sağ −."
    },
    {
      "ders": "5.3.2",
      "s": "x⁴ ≥ 4x² eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −2] ∪ {0} ∪ [2, ∞)",
        "(−∞, −2] ∪ [2, ∞)",
        "[−2, 2]"
      ],
      "a": "x²(x − 2)(x + 2) ≥ 0; 0 çift katlı, orada ifade 0."
    },
    {
      "ders": "5.3.2",
      "s": "(2x − 1)/(x − 3) ≤ 1 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "5",
        "6",
        "4"
      ],
      "a": "(x + 2)/(x − 3) ≤ 0 ⇒ [−2, 3): −2, −1, 0, 1, 2."
    },
    {
      "ders": "5.3.3",
      "s": "x + 3 > 0 ve x² − 3x ≤ 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "[0, 3]",
        "(−3, 3]",
        "(−3, 0]"
      ],
      "a": "x > −3 ile [0, 3]'ün ortak bölgesi."
    },
    {
      "ders": "5.3.3",
      "s": "x − 1 ≤ 0 ve x² − 9 < 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(−3, 1]",
        "(−3, 3)",
        "[1, 3)"
      ],
      "a": "x ≤ 1 ile (−3, 3)'ün ortak bölgesi."
    },
    {
      "ders": "5.3.3",
      "s": "4 < x² < 25 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−5, −2) ∪ (2, 5)",
        "(2, 5)",
        "(−5, 5)"
      ],
      "a": "x² > 4 ve x² < 25 birlikte: iki parça."
    },
    {
      "ders": "5.3.3",
      "s": "−2 ≤ x² − 3x < 4 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "4",
        "5",
        "3"
      ],
      "a": "(x − 1)(x − 2) ≥ 0 ve (x − 4)(x + 1) < 0: 0, 1, 2, 3."
    },
    {
      "ders": "5.3.3",
      "s": "x² − 1 > 0 ve (x − 4)/(x + 2) ≤ 0 eşitsizliklerini birlikte sağlayan x değerleri aşağıdakilerden hangisidir?",
      "c": [
        "(−2, −1) ∪ (1, 4]",
        "(−2, 4]",
        "(1, 4]"
      ],
      "a": "(−∞, −1) ∪ (1, ∞) ile (−2, 4]'ün ortak bölgesi."
    }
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
    {
      "ders": "5.4.1",
      "s": "√(x − 2)/(x − 6) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[2, 6)",
        "(−∞, 6)",
        "(2, 6)"
      ],
      "a": "x ≥ 2; x = 2'de kesir 0; x > 2'de x − 6 < 0."
    },
    {
      "ders": "5.4.1",
      "s": "√(x + 1)/(x − 3) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, 3)",
        "[−1, 3)",
        "(−∞, 3)"
      ],
      "a": "x = −1'de kesir 0, < 0 değil; x > −1'de x < 3."
    },
    {
      "ders": "5.4.1",
      "s": "√(x − 5)/(x − 8) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "{5} ∪ (8, ∞)",
        "(8, ∞)",
        "[5, ∞)"
      ],
      "a": "x = 5'te kesir 0 (dahil); x > 5'te x − 8 > 0."
    },
    {
      "ders": "5.4.1",
      "s": "(x − 3)/√(x + 2) ≤ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−2, 3]",
        "[−2, 3]",
        "(−∞, 3]"
      ],
      "a": "Paydada kök: x > −2; payda +, x − 3 ≤ 0."
    },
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
    {
      "ders": "5.4.1",
      "s": "√(x − 2) · (x − 7) ≤ 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "6",
        "5",
        "7"
      ],
      "a": "x ≥ 2; x = 2 dahil; x ≤ 7: 2, 3, …, 7."
    },
    {
      "ders": "5.4.1",
      "s": "f(x) = √((x − 1)/(x + 3)) fonksiyonunun tanım kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −3) ∪ [1, ∞)",
        "(−∞, −3] ∪ [1, ∞)",
        "(−3, 1]"
      ],
      "a": "Kök içi ≥ 0; payda kökü −3 hep boş."
    },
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
    {
      "ders": "5.4.2",
      "s": "y = f(x) grafiği x eksenini yalnız −1, 2 ve 4'te kesmekte; 4'ün sağında eksenin üstünde ve her kesim noktasında eksenin öbür yanına geçmektedir. f(x) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−1, 2] ∪ [4, ∞)",
        "(−∞, −1] ∪ [2, 4]",
        "(−1, 2) ∪ (4, ∞)"
      ],
      "a": "Sağdan sola +, −, +, −; ≥ 0 ise kesim noktaları dahil."
    },
    {
      "ders": "5.4.2",
      "s": "Kolları yukarı olan y = f(x) parabolü x eksenini yalnız 1 ve 3'te kesmektedir. x · f(x) < 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, 0) ∪ (1, 3)",
        "(1, 3)",
        "(0, 1) ∪ (3, ∞)"
      ],
      "a": "Kökler 0, 1, 3; satırları sütun sütun çarp."
    },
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
    {
      "ders": "5.4.2",
      "s": "y = f(x) doğrusu x eksenini 3'te kesiyor; 3'ün solunda eksenin üstünde kalıyor. f(x)/(x + 1) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, 3]",
        "[−1, 3]",
        "(−∞, −1) ∪ [3, ∞)"
      ],
      "a": "f: solda +, sağda −; payda kökü −1 boş."
    },
    {
      "ders": "5.4.2",
      "s": "f(x) = x² ve g(x) = 2x + 3 olduğuna göre f(x) < g(x) eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−1, 3)",
        "(−∞, −1) ∪ (3, ∞)",
        "[−1, 3]"
      ],
      "a": "x² − 2x − 3 < 0 ⇒ (x − 3)(x + 1) < 0."
    },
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
    {
      "ders": "5.4.3",
      "s": "x² − 6x + m = 0 denkleminin iki farklı pozitif kökü olduğuna göre m'nin alabileceği kaç tane tam sayı değeri vardır?",
      "c": [
        "8",
        "9",
        "7"
      ],
      "a": "Δ: m < 9; çarpım: m > 0; toplam 6 > 0 ⇒ 1, 2, …, 8."
    },
    {
      "ders": "5.4.3",
      "s": "x² + 6x + m − 1 = 0 denkleminin iki farklı negatif kökü olduğuna göre m hangi aralıktadır?",
      "c": [
        "1 < m < 10",
        "m < 10",
        "m > 1"
      ],
      "a": "Δ: m < 10; çarpım: m > 1; toplam −6 < 0."
    },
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
    {
      "ders": "5.4.3",
      "s": "x² − 2x + m + 3 = 0 denkleminin kökleri zıt işaretli olduğuna göre m'nin alabileceği en büyük tam sayı değeri kaçtır?",
      "c": [
        "−4",
        "−3",
        "−2"
      ],
      "a": "Çarpım m + 3 < 0 ⇒ m < −3."
    },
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
    {
      "ders": "5.4.1",
      "s": "√(x + 4) · (x − 1) > 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(1, ∞)",
        "(−∞, −4) ∪ (1, ∞)",
        "[−4, 1)"
      ],
      "a": "x ≥ −4; x = −4'te çarpım 0; kök + iken x − 1 > 0."
    },
    {
      "ders": "5.4.1",
      "s": "x/√(6 − x) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[0, 6)",
        "[0, 6]",
        "[0, ∞)"
      ],
      "a": "Paydada kök: x < 6; payda + ⇒ x ≥ 0."
    },
    {
      "ders": "5.4.1",
      "s": "√(x − 3)/(x − 9) < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?",
      "c": [
        "5",
        "6",
        "7"
      ],
      "a": "x = 3'te 0, < 0 değil; 3 < x < 9: 4, 5, 6, 7, 8."
    },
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
    {
      "ders": "5.4.2",
      "s": "Kolları yukarı olan y = f(x) parabolü x eksenini yalnız −1 ve 4'te kesmektedir. (x − 2) · f(x) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "[−1, 2] ∪ [4, ∞)",
        "(−∞, −1] ∪ [2, 4]",
        "[−1, 4]"
      ],
      "a": "Kökler −1, 2, 4; satırları sütun sütun çarp."
    },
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
    {
      "ders": "5.4.2",
      "s": "f(x) = x² − 4 ve g(x) = 3x olduğuna göre f(x) ≥ g(x) eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "c": [
        "(−∞, −1] ∪ [4, ∞)",
        "[−1, 4]",
        "(−∞, −1) ∪ (4, ∞)"
      ],
      "a": "x² − 3x − 4 ≥ 0 ⇒ (x − 4)(x + 1) ≥ 0."
    },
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
    {
      "ders": "5.4.3",
      "s": "x² − 4x + m − 2 = 0 denkleminin iki farklı pozitif kökü olduğuna göre m hangi aralıktadır?",
      "c": [
        "2 < m < 6",
        "m < 6",
        "m > 2"
      ],
      "a": "Δ = 24 − 4m > 0; çarpım m − 2 > 0; toplam 4 > 0."
    },
    {
      "ders": "5.4.3",
      "s": "x² + 8x + m = 0 denkleminin iki farklı negatif kökü olduğuna göre m'nin alabileceği kaç tane tam sayı değeri vardır?",
      "c": [
        "15",
        "16",
        "14"
      ],
      "a": "Δ: m < 16; çarpım: m > 0; toplam −8 < 0 ⇒ 1, …, 15."
    },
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
    [
      "5.3.2",
      "x³ < 4x eşitsizliğinin çözüm kümesi (−2, 2)'dir.",
      false,
      "x(x − 2)(x + 2) < 0: (−∞, −2) ∪ (0, 2)."
    ],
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
