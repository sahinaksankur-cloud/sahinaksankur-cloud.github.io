// Kuzey Kampüs – 📘 Fonksiyonlar kitabının (Kitaplar → Lise → Fonksiyonlar) Hızlı Test soruları.
// yks-sorular.js'ten AYRI dosya (aynı anda çalışan oturumlar çakışmasın diye); window.KK_YKS'ye ekler.
// Konu = kitabın bölümü (yks-fonk-1 = 1.1 …); her soruda ders = kitaptaki ders ("1.1.1").
// Testler'de YKS → Konu Testi'nde "Fonksiyonlar" başlığıyla görünür; Kitaplar sayfasında dersin ⚡ Hızlı Test'i
// ders alanına göre o dersin sorularını alır (assets/kitaplar.js). Sorular sadece kitaptaki o dersin anlatımından yazılır.
// Soru biçimi YKS ile aynı: { ders, s, c: ["DOĞRU", "yanlış", "yanlış"], a, g? }; ilk şık doğru (oyunda karıştırılır).
// Doğru/Yanlış aşağıda [ders, ifade, doğru mu, yanlışsa doğrusu] diye yazılır, oyunun biçimine ({ k, ders, s, d, n }) çevrilir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];

  var konular = [
    { id: "yks-fonk-1", ad: "Fonksiyonlara Giriş", ust: "Fonksiyonlar · 1.1", sinav: "AYT", sinif: 10, baslik: "Fonksiyonlar", kitap: "lise/fonksiyonlar/1.1" },
    { id: "yks-fonk-2", ad: "Fonksiyonlarda Temel Özellikler", ust: "Fonksiyonlar · 1.2", sinav: "AYT", sinif: 10, kitap: "lise/fonksiyonlar/1.2" }
    // Bölüm 3–5 soruları yazılınca buraya eklenir (yks-fonk-2 … yks-fonk-5).
  ];

  var sorular = {
    "yks-fonk-1": [
      // ── 1.1.1 Fonksiyon Kavramı ve Tanımı ──
      { ders: "1.1.1", s: "f : A → B gösteriminde A kümesine ne ad verilir?", c: ["Tanım kümesi", "Değer kümesi", "Fonksiyonun adı"], a: "f : A → B'de A tanım kümesi, B değer kümesi, f fonksiyonun adıdır." },
      { ders: "1.1.1", s: "f : A → B gösteriminde B kümesine ne ad verilir?", c: ["Değer kümesi", "Tanım kümesi", "Fonksiyonun kuralı"], a: "Eşlemenin gittiği küme B, değer kümesidir." },
      { ders: "1.1.1", s: "f(x) = 2x + 3 gösteriminde fonksiyonun kuralı hangisidir?", c: ["2x + 3", "f", "x"], a: "x bağımsız değişken, f fonksiyonun adı, 2x + 3 kuralıdır." },
      { ders: "1.1.1", s: "f(x) = 3x − 1 olduğuna göre f(2) kaçtır?", c: ["5", "7", "4"], a: "f(2) = 3 · 2 − 1 = 5" },
      { ders: "1.1.1", s: "f(x) = x² + 1 olduğuna göre f(−2) kaçtır?", c: ["5", "−3", "3"], a: "f(−2) = (−2)² + 1 = 4 + 1 = 5" },
      { ders: "1.1.1", s: "f(x) = 4x − 2 olduğuna göre 3'ün görüntüsü kaçtır?", c: ["10", "14", "3"], a: "3'ün görüntüsü f(3)'tür: 4 · 3 − 2 = 10" },
      { ders: "1.1.1", s: "f(x) = 2x + 1 makinesinden 9 çıktısı alınıyor. Makineye verilen girdi kaçtır?", c: ["4", "19", "5"], a: "2x + 1 = 9 ⇒ 2x = 8 ⇒ x = 4" },
      { ders: "1.1.1", s: "f(x) = 5x + 2 makinesine 0 girdisi verilirse çıktı kaçtır?", c: ["2", "0", "7"], a: "f(0) = 5 · 0 + 2 = 2" },

      // ── 1.1.2 Fonksiyon Olma Şartları ──
      { ders: "1.1.2", s: "A'dan B'ye bir bağıntının fonksiyon olması için A'daki her eleman için hangisi doğrudur?", c: ["Yalnız bir görüntüsü olmalıdır", "En az iki görüntüsü olmalıdır", "Görüntüsü olmayabilir"], a: "İki şart: her elemanın bir görüntüsü olmalı ve bu görüntü tek olmalı." },
      { ders: "1.1.2", s: "A = {1, 2, 3}, B = {a, b} olmak üzere hangi eşleme A'dan B'ye bir fonksiyondur?", c: ["f(1) = a, f(2) = b, f(3) = b", "f(1) = a, f(2) = b", "f(1) = a, f(1) = b, f(2) = a, f(3) = b"], a: "İlkinde her elemanın tek görüntüsü var. İkincide 3'ün görüntüsü yok, üçüncüde 1'in iki görüntüsü var." },
      { ders: "1.1.2", s: "A = {1, 2}, B = {x, y, z} olmak üzere f(1) = x, f(2) = x eşlemesi için hangisi doğrudur?", c: ["Fonksiyondur", "Fonksiyon değildir; 1 ile 2 aynı elemana gidiyor", "Fonksiyon değildir; y ile z boşta kalıyor"], a: "Farklı elemanların aynı elemana gitmesi ve B'de boşta eleman kalması sorun değildir." },
      { ders: "1.1.2", s: "A = {1, 2, 3}, B = {a, b, c} olmak üzere f(1) = a, f(2) = c eşlemesi neden fonksiyon değildir?", c: ["3'ün görüntüsü yok", "b boşta kalıyor", "1 ile 2 farklı elemanlara gidiyor"], a: "A'nın her elemanının bir görüntüsü olmalıdır; 3 eşlenmemiş." },
      { ders: "1.1.2", s: "A = {1, 2}, B = {a, b} olmak üzere f(1) = a, f(1) = b, f(2) = b eşlemesi neden fonksiyon değildir?", c: ["1'in iki görüntüsü var", "2'nin görüntüsü yok", "b iki kez kullanılmış"], a: "Bir elemanın yalnız bir görüntüsü olabilir; 1 hem a'ya hem b'ye gidiyor." },
      { ders: "1.1.2", s: "Aşağıdaki kurallardan hangisi bir fonksiyondur?", c: ["Her öğrenciyi okul numarasına eşleyen kural", "Her öğrenciyi aldığı derslere eşleyen kural", "Her insanı kardeşine eşleyen kural"], a: "Her öğrencinin tek bir okul numarası vardır. Bir öğrenci birden çok ders alır; kardeşi olmayan ya da iki kardeşi olan insanlar vardır." },
      { ders: "1.1.2", s: "A = {1, 2, 3}, B = {2, 3, 4} olmak üzere f(x) = x + 1 kuralı için hangisi doğrudur?", c: ["Fonksiyondur", "Fonksiyon değildir; 3'ün görüntüsü B'de yok", "Fonksiyon değildir; 1'in görüntüsü B'de yok"], a: "f(1) = 2, f(2) = 3, f(3) = 4; görüntülerin hepsi B'de." },
      { ders: "1.1.2", s: "A = {0, 1, 2}, B = {1, 2, 3} olmak üzere f(x) = x + 2 kuralı için hangisi doğrudur?", c: ["Fonksiyon değildir; 2'nin görüntüsü B'de yok", "Fonksiyondur", "Fonksiyon değildir; 0'ın görüntüsü B'de yok"], a: "f(0) = 2, f(1) = 3 ama f(2) = 4; 4, B'nin elemanı değil." },

      // ── 1.1.3 Tanım, Değer ve Görüntü Kümeleri ──
      { ders: "1.1.3", s: "f : A → B fonksiyonunun görüntü kümesi nasıl gösterilir?", c: ["f(A)", "B", "A"], a: "A tanım kümesi, B değer kümesi, f(A) görüntü kümesidir." },
      { ders: "1.1.3", s: "f : A → B fonksiyonunda hangisi her zaman doğrudur?", c: ["f(A) ⊆ B", "B ⊆ f(A)", "f(A) = A"], a: "Görüntülerin hepsi değer kümesinin içindedir: f(A) ⊆ B." },
      { ders: "1.1.3", s: "A = {1, 2, 3} ve f(x) = x + 1 olduğuna göre f(A) hangisidir?", c: ["{2, 3, 4}", "{1, 2, 3}", "{2, 4, 6}"], a: "f(1) = 2, f(2) = 3, f(3) = 4" },
      { ders: "1.1.3", s: "A = {−1, 0, 1} ve f(x) = x² olduğuna göre f(A) hangisidir?", c: ["{0, 1}", "{1, 0, 1}", "{−1, 0, 1}"], a: "Görüntüler 1, 0, 1. Kümede aynı eleman bir kez yazılır: {0, 1}." },
      { ders: "1.1.3", s: "A = {−2, −1, 1, 2} ve f(x) = x² olduğuna göre görüntü kümesi kaç elemanlıdır?", c: ["2", "4", "3"], a: "Görüntüler 4, 1, 1, 4 ⇒ f(A) = {1, 4}" },
      { ders: "1.1.3", s: "A = {1, 2, 3}, B = {a, b, c, d} ve f(1) = a, f(2) = b, f(3) = a olduğuna göre f(A) hangisidir?", c: ["{a, b}", "{a, b, c, d}", "{a, b, a}"], a: "Okların gittiği elemanlar a ve b; a bir kez yazılır." },
      { ders: "1.1.3", s: "A = {1, 2}, B = {a, b, c} ve f(1) = b, f(2) = b olduğuna göre B − f(A) hangisidir?", c: ["{a, c}", "{b}", "{a, b, c}"], a: "f(A) = {b}; B'de olup görüntü olmayanlar a ve c." },
      { ders: "1.1.3", s: "f : A → ℝ, f(x) = x + 2 ve f(A) = {3, 5} olduğuna göre A kümesi hangisidir?", c: ["{1, 3}", "{5, 7}", "{3, 5}"], a: "x + 2 = 3 ⇒ x = 1;  x + 2 = 5 ⇒ x = 3" },

      // ── 1.1.4 Grafikten Fonksiyon Belirleme ──
      { ders: "1.1.4", s: "Bir grafiğin fonksiyon grafiği olup olmadığını anlamak için hangi test kullanılır?", c: ["Düşey doğru testi", "Yatay doğru testi", "Orijin testi"], a: "y eksenine paralel (düşey) doğrular çizilir; her biri grafiği en çok bir noktada kesmeli." },
      { ders: "1.1.4", s: "Bir düşey doğru bir grafiği iki noktada kesiyorsa ne söylenir?", c: ["Grafik fonksiyon grafiği değildir", "Grafik fonksiyon grafiğidir", "Grafik yatay bir doğrudur"], a: "Aynı x değerine iki y değeri karşılık gelir; bir elemanın iki görüntüsü olamaz." },
      { ders: "1.1.4", s: "Grafiği verilen bağıntı bir fonksiyon grafiği midir?", c: ["Evet; her düşey doğru grafiği tek noktada keser", "Hayır; bazı düşey doğrular grafiği iki noktada keser", "Hayır; grafik x eksenini iki noktada keser"], a: "Parabolü her düşey doğru tek noktada keser. x eksenini iki noktada kesmesi düşey doğru testini bozmaz.",
        g: { x: [-3, 3], y: [-3, 4], p: [{ f: "x*x-3", a: -2.6, b: 2.6 }] } },
      { ders: "1.1.4", s: "Grafiği verilen çember bir fonksiyon grafiği midir?", c: ["Hayır; x = 0 doğrusu çemberi iki noktada keser", "Evet; çember kapalı bir eğridir", "Evet; her x için bir y değeri vardır"], a: "x = 0 doğrusu çemberi (0, 3) ve (0, −3) noktalarında keser; 0'ın iki görüntüsü olur.",
        g: { x: [-6.5, 6.5], y: [-4, 4], p: [{ f: "Math.sqrt(Math.max(0, 9-x*x))", a: -3, b: 3, n: 120 }, { f: "-Math.sqrt(Math.max(0, 9-x*x))", a: -3, b: 3, n: 120 }] } },
      { ders: "1.1.4", s: "Grafiği verilen yatay doğru bir fonksiyon grafiği midir?", c: ["Evet; her x için tek y değeri vardır", "Hayır; x eksenine paraleldir", "Hayır; y değeri hiç değişmez"], a: "Her düşey doğru yatay doğruyu tek noktada keser. Her x'in görüntüsü −1'dir.",
        g: { x: [-3, 3], y: [-3, 2], p: [{ f: "-1", a: -3, b: 3 }] } },
      { ders: "1.1.4", s: "Grafiği verilen f fonksiyonuna göre f(2) kaçtır?", c: ["3", "2", "4"], a: "x = 2'ye karşılık gelen nokta (2, 3)'tür.",
        g: { x: [-1, 5], y: [-1, 6], p: [{ f: "x+1", a: 0, b: 4 }], dolu: [[0, 1], [4, 5]] } },
      { ders: "1.1.4", s: "Grafiği verilen f fonksiyonuna göre f(1) kaçtır? (● dahil, ○ dahil değil)", c: ["1", "3", "Hem 1 hem 3"], a: "(1, 3) boş nokta, grafiğe dahil değil. x = 1'in tek görüntüsü 1'dir.",
        g: { x: [-2, 4], y: [-1, 4], p: [{ f: "x+2", a: -1, b: 1 }, { f: "x", a: 1, b: 3 }], bos: [[1, 3]], dolu: [[-1, 1], [1, 1], [3, 3]] } },
      { ders: "1.1.4", s: "Grafiği verilen f fonksiyonu için f(a) = 2 eşitliğini sağlayan kaç farklı a değeri vardır?", c: ["2", "1", "0"], a: "y = 2 doğrusu grafiği x = −2 ve x = 2'de keser.",
        g: { x: [-3, 3], y: [-3, 4], p: [{ f: "x*x-2", a: -2.4, b: 2.4 }] } }
    ],

    "yks-fonk-2": [
      // ── 1.2.1 Fonksiyonlarda Değer Bulma ──
      { ders: "1.2.1", s: "f(x) = 2x + 5 olduğuna göre f(x − 1) hangisidir?", c: ["2x + 3", "2x + 4", "x + 4"], a: "Kutuya x − 1 yazılır: 2(x − 1) + 5 = 2x − 2 + 5 = 2x + 3" },
      { ders: "1.2.1", s: "f(x) = x² − 3x olduğuna göre f(−1) kaçtır?", c: ["4", "−2", "2"], a: "Bütün kutulara −1, parantezle: (−1)² − 3 · (−1) = 1 + 3 = 4" },
      { ders: "1.2.1", s: "f(a) = b eşitliğinde a'ya ne ad verilir?", c: ["Ön görüntü", "Görüntü", "Değer kümesi"], a: "Makineye giren a ön görüntü, çıkan b görüntüdür." },
      { ders: "1.2.1", s: "f(x) = 3x − 4 olduğuna göre 11'in ön görüntüsü kaçtır?", c: ["5", "29", "7"], a: "3x − 4 = 11 ⇒ 3x = 15 ⇒ x = 5. Yani f(5) = 11." },
      { ders: "1.2.1", s: "f(x + 1) = 4x − 3 olduğuna göre f(3) kaçtır?", c: ["5", "9", "1"], a: "Ön görüntüler eşit: x + 1 = 3 ⇒ x = 2. f(3) = 4 · 2 − 3 = 5" },
      { ders: "1.2.1", s: "f(2x) = 6x + 1 olduğuna göre f(8) kaçtır?", c: ["25", "49", "13"], a: "Ön görüntüler eşit: 2x = 8 ⇒ x = 4. f(8) = 6 · 4 + 1 = 25" },
      { ders: "1.2.1", s: "f(2 − x) = x + 6 olduğuna göre f(5) kaçtır?", c: ["3", "11", "9"], a: "Ön görüntüler eşit: 2 − x = 5 ⇒ x = −3. f(5) = −3 + 6 = 3" },
      { ders: "1.2.1", s: "f(x + 2) = 2x + 1 olduğuna göre f(x) hangisidir?", c: ["2x − 3", "2x + 5", "2x − 1"], a: "x + 2 = t ⇒ x = t − 2. f(t) = 2(t − 2) + 1 = 2t − 3, yani f(x) = 2x − 3" },

      // ── 1.2.2 Tanım ve Görüntü Kümesi Bulma ──
      { ders: "1.2.2", s: "f(x) = x³ − 2x + 7 fonksiyonunun tanım kümesi hangisidir?", c: ["ℝ", "ℝ − {0}", "[0, +∞)"], a: "Polinom fonksiyon: payda ya da kök yok, x yerine her sayı yazılabilir." },
      { ders: "1.2.2", s: "f(x) = (x + 3)/(x − 5) fonksiyonunun tanım kümesi hangisidir?", c: ["ℝ − {5}", "ℝ − {−3}", "ℝ − {−3, 5}"], a: "Payda sıfır olamaz: x − 5 ≠ 0 ⇒ x ≠ 5. Payın sıfır olması sorun değildir." },
      { ders: "1.2.2", s: "f(x) = √(x − 4) fonksiyonunun tanım kümesi hangisidir?", c: ["[4, +∞)", "(4, +∞)", "ℝ − {4}"], a: "Kökün içi negatif olamaz: x − 4 ≥ 0 ⇒ x ≥ 4 (4 dahil, √0 = 0)." },
      { ders: "1.2.2", s: "f(x) = ∛(x − 1) fonksiyonunun tanım kümesi hangisidir?", c: ["ℝ", "[1, +∞)", "ℝ − {1}"], a: "Küp kökün içi negatif olabilir; x yerine her sayı yazılabilir." },
      { ders: "1.2.2", s: "A = {0, 1, 2, 3} ve f : A → ℝ, f(x) = 2x − 1 olduğuna göre f(A) hangisidir?", c: ["{−1, 1, 3, 5}", "{1, 3, 5}", "{0, 1, 2, 3}"], a: "Elemanlar tek tek kutuya konur: −1, 1, 3, 5." },
      { ders: "1.2.2", s: "f(x) = x² + 1 fonksiyonunun görüntü kümesi hangisidir?", c: ["[1, +∞)", "ℝ", "(1, +∞)"], a: "x² ≥ 0 ⇒ x² + 1 ≥ 1. En küçük sonuç x = 0 için 1'dir." },
      { ders: "1.2.2", s: "f(x) = √(x − 2) + 3 fonksiyonunun görüntü kümesi hangisidir?", c: ["[3, +∞)", "[2, +∞)", "(3, +∞)"], a: "√(x − 2) ≥ 0 ⇒ √(x − 2) + 3 ≥ 3. En küçük sonuç x = 2 için 3'tür." },
      { ders: "1.2.2", s: "f(x) = 7 sabit fonksiyonunun görüntü kümesi hangisidir?", c: ["{7}", "ℝ", "[7, +∞)"], a: "Sabit fonksiyondan hep aynı sonuç çıkar: görüntü kümesi {7}." }
    ]
  };

  // Doğru / Yanlış: [ders, ifade, doğru mu, yanlışsa doğrusu]
  var dy = {
    "yks-fonk-1": [
      ["1.1.1", "f(x) ifadesi, x'in f altındaki görüntüsü diye okunur.", true],
      ["1.1.1", "Bir fonksiyon makinesi aynı girdi için iki farklı çıktı verebilir.", false, "Aynı girdi her zaman aynı çıktıyı verir."],
      ["1.1.1", "g(t) = 3t − 4 bir fonksiyon gösterimi olamaz; fonksiyonun değişkeni x olmalıdır.", false, "Değişkenin adı önemli değildir; g(t) de bir fonksiyondur."],
      ["1.1.1", "f(x) = x² ise f(3) ile f(−3) birbirine eşittir.", true],
      ["1.1.1", "f(x) = 2x + 5 ise f(0) = 0'dır.", false, "f(0) = 2 · 0 + 5 = 5"],
      ["1.1.2", "Bir fonksiyonda B kümesinde eşlenmeyen elemanlar bulunabilir.", true],
      ["1.1.2", "Bir fonksiyonda A'daki iki farklı eleman B'deki aynı elemana eşlenemez.", false, "Eşlenebilir; yasak olan bir elemanın iki görüntüsünün olmasıdır."],
      ["1.1.2", "A'dan B'ye bir fonksiyonda A kümesinde eşlenmeden kalan eleman olabilir.", false, "A'nın her elemanının bir görüntüsü olmalıdır."],
      ["1.1.2", "A'nın bütün elemanlarını B'deki aynı elemana eşleyen bağıntı bir fonksiyondur.", true],
      ["1.1.2", "Bir gruptaki her insanı kardeşine eşleyen kural bir fonksiyondur.", false, "Kardeşi olmayanın görüntüsü yok, iki kardeşi olanın iki görüntüsü var."],
      ["1.1.3", "Görüntü kümesi, değer kümesinin alt kümesidir.", true],
      ["1.1.3", "Bir fonksiyonun görüntü kümesi ile değer kümesi her zaman eşittir.", false, "f(A) ⊆ B'dir; değer kümesinde hiçbir elemanın görüntüsü olmayan elemanlar olabilir."],
      ["1.1.3", "Görüntü kümesinin eleman sayısı, tanım kümesinin eleman sayısından fazla olabilir.", false, "Her elemanın tek görüntüsü vardır; görüntü kümesi en çok tanım kümesi kadar elemanlıdır."],
      ["1.1.3", "A = {−1, 1} ve f(x) = x² ise görüntü kümesi {1}'dir.", true],
      ["1.1.3", "f : A → B fonksiyonunda A kümesine değer kümesi denir.", false, "A tanım kümesi, B değer kümesidir."],
      ["1.1.4", "Yatay bir doğru bir fonksiyon grafiğidir.", true],
      ["1.1.4", "x = 2 gibi düşey bir doğru bir fonksiyon grafiğidir.", false, "x = 2'ye sonsuz çok y değeri karşılık gelir; fonksiyon grafiği değildir."],
      ["1.1.4", "Grafikte boş nokta (○) grafiğe dahildir.", false, "Boş nokta dahil değildir; dolu nokta (●) dahildir."],
      ["1.1.4", "Bir çember fonksiyon grafiği değildir.", true],
      ["1.1.4", "Düşey doğru testinde y eksenine paralel doğrular çizilir.", true]
    ],

    "yks-fonk-2": [
      ["1.2.1", "f(x) = x² − 3x kuralındaki bütün x'lerin yerine aynı girdi yazılır.", true],
      ["1.2.1", "f(a) = b eşitliğinde b'ye ön görüntü denir.", false, "a ön görüntü, b görüntüdür."],
      ["1.2.1", "f(x) = x² ise f(−3) = −9'dur.", false, "Negatif girdi parantezle yazılır: (−3)² = 9"],
      ["1.2.1", "f(x + 3) = 2x verildiğinde f(5)'i bulmak için önce x + 3 = 5 yazılır.", true],
      ["1.2.1", "f(x) = 4x + 1 ise f(x + 1) = 4x + 2'dir.", false, "f(x + 1) = 4(x + 1) + 1 = 4x + 5"],
      ["1.2.2", "Polinom fonksiyonların tanım kümesi ℝ'dir.", true],
      ["1.2.2", "f(x) = 1/x fonksiyonunun tanım kümesinde 0 vardır.", false, "Payda sıfır olamaz; tanım kümesi ℝ − {0}."],
      ["1.2.2", "Küp kökün içi negatif olabilir.", true],
      ["1.2.2", "f(x) = 3x + 1 fonksiyonunun görüntü kümesi ℝ'dir.", true],
      ["1.2.2", "f(x) = x² − 2 fonksiyonunun görüntü kümesi [0, +∞)'dur.", false, "x² ≥ 0 ⇒ x² − 2 ≥ −2; görüntü kümesi [−2, +∞)."]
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
