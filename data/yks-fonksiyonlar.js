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
    { id: "yks-fonk-2", ad: "Fonksiyonlarda Temel Özellikler", ust: "Fonksiyonlar · 1.2", sinav: "AYT", sinif: 10, kitap: "lise/fonksiyonlar/1.2" },
    { id: "yks-fonk-3", ad: "Fonksiyon Türleri", ust: "Fonksiyonlar · 1.3", sinav: "AYT", sinif: 10, kitap: "lise/fonksiyonlar/1.3" },
    { id: "yks-fonk-4", ad: "Fonksiyonlarda İşlemler", ust: "Fonksiyonlar · 1.4", sinav: "AYT", sinif: 10, kitap: "lise/fonksiyonlar/1.4" }
    // Bölüm 5 soruları yazılınca buraya eklenir (yks-fonk-5).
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
    ],

    "yks-fonk-3": [
      // ── 1.3.1 Birebir Fonksiyon ──
      { ders: "1.3.1", s: "Birebir fonksiyonda tanım kümesindeki farklı iki elemanın görüntüleri için hangisi doğrudur?", c: ["Farklıdır", "Aynı olabilir", "Her zaman aynıdır"], a: "Birebir fonksiyonda farklı elemanlar farklı elemanlara eşlenir." },
      { ders: "1.3.1", s: "Bir fonksiyonun birebir olup olmadığını grafikten anlamak için hangi test kullanılır?", c: ["Yatay doğru testi", "Düşey doğru testi", "Eksen kesim testi"], a: "Her yatay doğru grafiği en fazla bir noktada kesiyorsa fonksiyon birebirdir. (Düşey doğru testi fonksiyon olmayı sınar.)" },
      { ders: "1.3.1", s: "Tanım kümeleri ℝ olan fonksiyonlardan hangisi birebirdir?", c: ["f(x) = 4x − 1", "f(x) = x²", "f(x) = |x|"], a: "4x₁ − 1 = 4x₂ − 1 ⇒ x₁ = x₂. x² ve |x|'te ise f(−2) = f(2)." },
      { ders: "1.3.1", s: "f : ℝ → ℝ, f(x) = x² fonksiyonunun birebir olmadığını hangi eşitlik gösterir?", c: ["f(−3) = f(3)", "f(2) = 4", "f(0) = 0"], a: "−3 ≠ 3 olduğu hâlde ikisinin de görüntüsü 9." },
      { ders: "1.3.1", s: "A = {1, 2, 3} ve f = {(1, a), (2, b), (3, a)} fonksiyonu neden birebir değildir?", c: ["1 ve 3 aynı görüntüye gidiyor", "2'nin görüntüsü yok", "b'ye yalnız bir eleman gidiyor"], a: "f(1) = f(3) = a: farklı iki eleman aynı görüntüye gidiyor." },
      { ders: "1.3.1", s: "f : ℝ → ℝ, f(x) = (a − 5)x + 2 fonksiyonu birebir olduğuna göre a hangisi olamaz?", c: ["5", "0", "−5"], a: "a = 5 ise f(x) = 2 olur; bütün elemanlar 2'ye gider, birebir olmaz." },
      { ders: "1.3.1", s: "f : [a, +∞) → ℝ, f(x) = x² fonksiyonu birebir olduğuna göre a'nın alabileceği en küçük değer kaçtır?", c: ["0", "−1", "1"], a: "Tanım kümesinde negatif sayı olursa f(−1) = f(1) gibi eşitlikler çıkar. En küçük değer a = 0." },
      { ders: "1.3.1", s: "Grafiği verilen f fonksiyonu birebir midir?", c: ["Birebir değildir", "Birebirdir", "Fonksiyon değildir"], a: "y = 3 gibi bir yatay doğru grafiği iki noktada keser.",
        g: {x: [-3, 3], y: [-2, 4], p: [{f: "x*x-1", a: -2.2, b: 2.2}]} },

      // ── 1.3.2 Örten ve İçine Fonksiyon ──
      { ders: "1.3.2", s: "f : A → B fonksiyonunun örten olması için hangisi gerekir?", c: ["f(A) = B", "f(A) ⊂ B ve f(A) ≠ B", "A = B"], a: "Örten fonksiyonda görüntü kümesi değer kümesine eşittir." },
      { ders: "1.3.2", s: "Değer kümesinde görüntüsü olmayan en az bir eleman bulunan fonksiyona ne denir?", c: ["İçine fonksiyon", "Örten fonksiyon", "Birim fonksiyon"], a: "f(A) ⊂ B ve f(A) ≠ B ise f içinedir." },
      { ders: "1.3.2", s: "A = {1, 2, 3}, B = {a, b} ve f = {(1, a), (2, b), (3, b)} için f nasıl bir fonksiyondur?", c: ["Örten", "İçine", "Birebir"], a: "f(A) = {a, b} = B; boşta eleman yok. (2 ve 3 aynı görüntüye gittiği için birebir değil.)" },
      { ders: "1.3.2", s: "A = {1, 2, 3}, B = {4, 5, 6} ve f = {(1, 4), (2, 4), (3, 5)} için f nasıl bir fonksiyondur?", c: ["İçine", "Örten", "Birebir"], a: "6 hiçbir elemanın görüntüsü değil: f(A) = {4, 5} ≠ B." },
      { ders: "1.3.2", s: "f : ℝ → ℝ, f(x) = 3x + 1 fonksiyonu için hangisi doğrudur?", c: ["Örtendir", "İçinedir", "Fonksiyon değildir"], a: "Her y için 3x + 1 = y ⇒ x = (y − 1)/3 bulunur; her y bir elemanın görüntüsüdür." },
      { ders: "1.3.2", s: "f : ℝ → ℝ, f(x) = x² + 2 fonksiyonunda hangi sayı hiçbir elemanın görüntüsü değildir?", c: ["1", "2", "6"], a: "x² ≥ 0 ⇒ x² + 2 ≥ 2. 2 = f(0), 6 = f(2); 1 ise hiç çıkmaz." },
      { ders: "1.3.2", s: "f : ℝ → ℝ, f(x) = x² + 2 fonksiyonu için hangisi doğrudur?", c: ["İçinedir", "Örtendir", "Birebirdir"], a: "Görüntü kümesi [2, +∞) ≠ ℝ: içinedir. f(−1) = f(1) olduğu için birebir de değildir." },
      { ders: "1.3.2", s: "A = {−2, 0, 2} olmak üzere f : A → B, f(x) = x² örten olduğuna göre B hangisidir?", c: ["{0, 4}", "{−2, 0, 2}", "{0, 2, 4}"], a: "f(−2) = 4, f(0) = 0, f(2) = 4. Örtende B = f(A) = {0, 4}." },

      // ── 1.3.3 Birim Fonksiyon ──
      { ders: "1.3.3", s: "Birim fonksiyonun kuralı hangisidir?", c: ["f(x) = x", "f(x) = 1", "f(x) = 0"], a: "Birim fonksiyon her elemanı kendisine eşler." },
      { ders: "1.3.3", s: "f : ℝ → ℝ birim fonksiyonunun grafiği hangisidir?", c: ["y = x doğrusu", "y = 1 doğrusu", "x ekseni"], a: "f(x) = x: orijinden geçen, eğimi 1 olan doğru." },
      { ders: "1.3.3", s: "f birim fonksiyon olduğuna göre f(4) + f(−1) toplamı kaçtır?", c: ["3", "5", "−4"], a: "f(4) = 4, f(−1) = −1. 4 + (−1) = 3" },
      { ders: "1.3.3", s: "f birim fonksiyon ve f(2x − 1) = 7 olduğuna göre x kaçtır?", c: ["4", "13", "3"], a: "f(2x − 1) = 2x − 1 = 7 ⇒ 2x = 8 ⇒ x = 4" },
      { ders: "1.3.3", s: "f : ℝ → ℝ, f(x) = (a − 1)x + b birim fonksiyon olduğuna göre a + b kaçtır?", c: ["2", "1", "3"], a: "f(x) = x olmalı: a − 1 = 1 ⇒ a = 2 ve b = 0. a + b = 2" },
      { ders: "1.3.3", s: "f birim fonksiyon ve f(3a) = a + 8 olduğuna göre a kaçtır?", c: ["4", "2", "8"], a: "f(3a) = 3a. 3a = a + 8 ⇒ 2a = 8 ⇒ a = 4" },
      { ders: "1.3.3", s: "A = {1, 2, 3} olmak üzere f : A → A fonksiyonlarından hangisi birim fonksiyondur?", c: ["{(1, 1), (2, 2), (3, 3)}", "{(1, 2), (2, 3), (3, 1)}", "{(1, 1), (2, 1), (3, 1)}"], a: "Birim fonksiyonda her eleman kendisine gider." },
      { ders: "1.3.3", s: "Birim fonksiyon genellikle hangi harfle gösterilir?", c: ["I", "B", "S"], a: "Birim fonksiyon I(x) = x diye gösterilir." },

      // ── 1.3.4 Sabit Fonksiyon ──
      { ders: "1.3.4", s: "Aşağıdakilerden hangisi bir sabit fonksiyondur?", c: ["f(x) = −3", "f(x) = 3x", "f(x) = x − 3"], a: "Sabit fonksiyonda sonuç x'e bağlı değildir: f(x) = c." },
      { ders: "1.3.4", s: "f(x) = 6 sabit fonksiyonunun grafiği hangisidir?", c: ["x eksenine paralel bir doğru", "y eksenine paralel bir doğru", "Orijinden geçen bir doğru"], a: "f(x) = c'nin grafiği x eksenine paralel y = c doğrusudur." },
      { ders: "1.3.4", s: "f sabit fonksiyon ve f(1) = 4 olduğuna göre f(9) kaçtır?", c: ["4", "36", "9"], a: "Sabit fonksiyon her elemanı aynı sayıya götürür: f(x) = 4." },
      { ders: "1.3.4", s: "f sabit fonksiyon ve f(2) = −3 olduğuna göre f(0) + f(5) toplamı kaçtır?", c: ["−6", "−3", "0"], a: "f(x) = −3. f(0) + f(5) = −3 + (−3) = −6" },
      { ders: "1.3.4", s: "f : ℝ → ℝ, f(x) = (a − 4)x + 9 sabit fonksiyon olduğuna göre a kaçtır?", c: ["4", "9", "−4"], a: "Sonuç x'e bağlı olmamalı: a − 4 = 0 ⇒ a = 4" },
      { ders: "1.3.4", s: "f : ℝ → ℝ, f(x) = (b + 2)x + b sabit fonksiyon olduğuna göre f(x) hangisidir?", c: ["f(x) = −2", "f(x) = 2", "f(x) = 0"], a: "b + 2 = 0 ⇒ b = −2. f(x) = b = −2" },
      { ders: "1.3.4", s: "f sabit fonksiyon ve f(1) + f(2) = 10 olduğuna göre f(3) kaçtır?", c: ["5", "10", "15"], a: "f(x) = c olsun. c + c = 10 ⇒ c = 5" },
      { ders: "1.3.4", s: "A = {1, 2} ve B = {a, b, c} olmak üzere A'dan B'ye kaç tane sabit fonksiyon yazılabilir?", c: ["3", "2", "6"], a: "Bütün elemanlar B'deki tek bir elemana gider: a, b ya da c. Üç tane." },

      // ── 1.3.5 Doğrusal Fonksiyon ──
      { ders: "1.3.5", s: "f(x) = ax + b doğrusal fonksiyonunda a için hangisi doğrudur?", c: ["a ≠ 0", "a = 0", "a > 0"], a: "Doğrusal fonksiyonda a ≠ 0'dır; a = 0 olsaydı fonksiyon sabit olurdu." },
      { ders: "1.3.5", s: "f(x) = 6x − 5 fonksiyonunun eğimi kaçtır?", c: ["6", "−5", "5"], a: "f(x) = ax + b'de eğim a'dır." },
      { ders: "1.3.5", s: "f(x) = 2x − 8 fonksiyonunun grafiği y eksenini hangi noktada keser?", c: ["(0, −8)", "(4, 0)", "(0, 2)"], a: "x = 0 yazılır: f(0) = −8." },
      { ders: "1.3.5", s: "f(x) = 2x − 8 fonksiyonunun grafiği x eksenini hangi noktada keser?", c: ["(4, 0)", "(0, −8)", "(−4, 0)"], a: "f(x) = 0 yazılır: 2x − 8 = 0 ⇒ x = 4." },
      { ders: "1.3.5", s: "f(x) = −3x + 2 fonksiyonu için hangisi doğrudur?", c: ["Azalandır", "Artandır", "Sabittir"], a: "x'in katsayısı −3 < 0: azalan." },
      { ders: "1.3.5", s: "f(x) = (a + 1)x − 4 fonksiyonu artan olduğuna göre a için hangisi doğrudur?", c: ["a > −1", "a < −1", "a > 1"], a: "Artan için x'in katsayısı pozitif: a + 1 > 0 ⇒ a > −1" },
      { ders: "1.3.5", s: "Doğrusal f fonksiyonunda f(1) = 3 ve f(2) = 7 olduğuna göre eğim kaçtır?", c: ["4", "3", "7"], a: "x 1 artınca f(x) 4 artıyor: eğim 4." },
      { ders: "1.3.5", s: "Grafiği verilen doğrusal f fonksiyonunun eğimi kaçtır?", c: ["2", "1", "5"], a: "(0, 1)'den (2, 5)'e: x 2 artınca y 4 artıyor. Eğim 4/2 = 2",
        g: {x: [-2, 4], y: [-1, 6], p: [{f: "2*x+1", a: -1, b: 2.5}], dolu: [[0, 1], [2, 5]]} },

      // ── 1.3.6 Parçalı Fonksiyon ──
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>x + 2,</span><span>x &lt; 1</span><span>3x,</span><span>x ≥ 1</span></span></span> olduğuna göre f(4) kaçtır?", c: ["12", "6", "7"], a: "4 ≥ 1: ikinci satır. f(4) = 3 · 4 = 12" },
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>x² − 1,</span><span>x &lt; 0</span><span>2x + 3,</span><span>x ≥ 0</span></span></span> olduğuna göre f(−2) kaçtır?", c: ["3", "−1", "7"], a: "−2 < 0: ilk satır. f(−2) = (−2)² − 1 = 3" },
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>4x,</span><span>x &lt; 3</span><span>10,</span><span>x ≥ 3</span></span></span> olduğuna göre f(3) kaçtır?", c: ["10", "12", "22"], a: "Eşitlik (≥) ikinci satırda: f(3) = 10" },
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>1 − x,</span><span>x ≤ −1</span><span>2,</span><span>−1 &lt; x &lt; 1</span><span>x²,</span><span>1 ≤ x</span></span></span> olduğuna göre f(0) kaçtır?", c: ["2", "1", "0"], a: "−1 < 0 < 1: ikinci satır. f(0) = 2" },
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>x + 5,</span><span>x ≤ −1</span><span>x²,</span><span>x > −1</span></span></span> olduğuna göre f(−1) kaçtır?", c: ["4", "1", "5"], a: "Eşitlik (≤) ilk satırda: f(−1) = −1 + 5 = 4" },
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>x − 3,</span><span>x &lt; 0</span><span>2x,</span><span>x ≥ 0</span></span></span> olduğuna göre f(x) = 6 eşitliğini sağlayan x kaçtır?", c: ["3", "9", "Hem 3 hem 9"], a: "x − 3 = 6 ⇒ x = 9, ama 9 < 0 değil. 2x = 6 ⇒ x = 3, 3 ≥ 0 uygun." },
      { ders: "1.3.6", s: "Parçalı fonksiyonda f(a) bulunurken önce neye bakılır?", c: ["a'nın hangi aralıkta olduğuna", "En üstteki satıra", "En büyük ifadeye"], a: "a'nın ait olduğu aralığın satırındaki ifade kullanılır." },
      { ders: "1.3.6", s: "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>2x + 1,</span><span>x &lt; 2</span><span>x²,</span><span>x ≥ 2</span></span></span> olduğuna göre f(1) + f(3) kaçtır?", c: ["12", "10", "7"], a: "f(1) = 2 · 1 + 1 = 3, f(3) = 3² = 9. 3 + 9 = 12" },

      // ── 1.3.7 Mutlak Değer Fonksiyonu ──
      { ders: "1.3.7", s: "|−6| + |2| işleminin sonucu kaçtır?", c: ["8", "−4", "4"], a: "|−6| = 6, |2| = 2. 6 + 2 = 8" },
      { ders: "1.3.7", s: "|x| ifadesi sayı doğrusunda neyi gösterir?", c: ["x'in 0'a olan uzaklığını", "x'in işaretini", "x'in tersini"], a: "Mutlak değer, sayının 0'a olan uzaklığıdır." },
      { ders: "1.3.7", s: "x < 0 için |x| hangisine eşittir?", c: ["−x", "x", "0"], a: "x negatifken önüne eksi konur: |x| = −x (ve −x pozitiftir)." },
      { ders: "1.3.7", s: "f(x) = |x − 4| fonksiyonu parçalı yazılırken parçalar hangi x değerinde ayrılır?", c: ["4", "−4", "0"], a: "İçeriyi sıfır yapan değer: x − 4 = 0 ⇒ x = 4" },
      { ders: "1.3.7", s: "f(x) = |x − 4| için x < 4 iken f(x) hangisidir?", c: ["−x + 4", "x − 4", "x + 4"], a: "x < 4 ise x − 4 < 0: |x − 4| = −(x − 4) = −x + 4" },
      { ders: "1.3.7", s: "f(x) = |3x − 6| olduğuna göre f(0) kaçtır?", c: ["6", "−6", "0"], a: "f(0) = |−6| = 6" },
      { ders: "1.3.7", s: "x < 0 olmak üzere |x| + 3x ifadesinin eşiti hangisidir?", c: ["2x", "4x", "−4x"], a: "x < 0 ⇒ |x| = −x. −x + 3x = 2x" },
      { ders: "1.3.7", s: "x > 5 olmak üzere |x − 5| + 5 ifadesinin eşiti hangisidir?", c: ["x", "x − 10", "10 − x"], a: "x − 5 > 0 ⇒ |x − 5| = x − 5. x − 5 + 5 = x" },

      // ── 1.3.8 Tek ve Çift Fonksiyonlar ──
      { ders: "1.3.8", s: "Grafiği y eksenine göre simetrik olan fonksiyona ne denir?", c: ["Çift fonksiyon", "Tek fonksiyon", "Birim fonksiyon"], a: "y ekseni ayna gibidir: çift fonksiyon." },
      { ders: "1.3.8", s: "Grafiği orijine göre simetrik olan fonksiyona ne denir?", c: ["Tek fonksiyon", "Çift fonksiyon", "Sabit fonksiyon"], a: "Orijin etrafında yarım tur döndürülünce kendisiyle çakışan grafik: tek fonksiyon." },
      { ders: "1.3.8", s: "f çift fonksiyon olduğuna göre her x için hangisi doğrudur?", c: ["f(−x) = f(x)", "f(−x) = −f(x)", "f(x) = 0"], a: "Çift fonksiyonda f(−x) = f(x); tek fonksiyonda f(−x) = −f(x)." },
      { ders: "1.3.8", s: "f(x) = x<sup>4</sup> − 3x² fonksiyonu için hangisi doğrudur?", c: ["Çifttir", "Tektir", "Ne tek ne çifttir"], a: "f(−x) = x⁴ − 3x² = f(x). Çift kuvvette eksi kaybolur." },
      { ders: "1.3.8", s: "f(x) = 2x³ + x fonksiyonu için hangisi doğrudur?", c: ["Tektir", "Çifttir", "Ne tek ne çifttir"], a: "f(−x) = −2x³ − x = −f(x)" },
      { ders: "1.3.8", s: "f(x) = x² + 3x fonksiyonu için hangisi doğrudur?", c: ["Ne tek ne çifttir", "Tektir", "Çifttir"], a: "f(1) = 4, f(−1) = −2: ne eşit ne zıt işaretli." },
      { ders: "1.3.8", s: "f tek fonksiyon ve f(3) = 7 olduğuna göre f(−3) kaçtır?", c: ["−7", "7", "0"], a: "Tek fonksiyonda f(−3) = −f(3) = −7" },
      { ders: "1.3.8", s: "g çift fonksiyon ve g(−4) = −2 olduğuna göre g(4) kaçtır?", c: ["−2", "2", "4"], a: "Çift fonksiyonda g(4) = g(−4) = −2. Değer negatif olabilir." }
    ],

    "yks-fonk-4": [
      // ── 1.4.1 Fonksiyonlarda Dört İşlem ──
      { ders: "1.4.1", s: "f(x) = 3x + 2 ve g(x) = x − 4 olduğuna göre (f + g)(x) hangisidir?", c: ["4x − 2", "4x + 6", "2x + 6"], a: "(3x + 2) + (x − 4) = 4x − 2" },
      { ders: "1.4.1", s: "f(x) = 3x + 2 ve g(x) = x − 4 olduğuna göre (f − g)(x) hangisidir?", c: ["2x + 6", "2x − 2", "4x − 2"], a: "(3x + 2) − (x − 4) = 3x + 2 − x + 4 = 2x + 6" },
      { ders: "1.4.1", s: "f(x) = x + 1 ve g(x) = x − 1 olduğuna göre (f · g)(x) hangisidir?", c: ["x² − 1", "x² + 1", "2x"], a: "(x + 1)(x − 1) = x² − 1" },
      { ders: "1.4.1", s: "f(x) = 2x − 1 olduğuna göre (4f)(x) hangisidir?", c: ["8x − 4", "8x − 1", "4x − 1"], a: "Kural 4 ile çarpılır: 4 · (2x − 1) = 8x − 4" },
      { ders: "1.4.1", s: "f(x) = x² ve g(x) = 3x olduğuna göre (f + g)(2) kaçtır?", c: ["10", "12", "8"], a: "f(2) = 4, g(2) = 6. 4 + 6 = 10" },
      { ders: "1.4.1", s: "f(x) = x + 6 ve g(x) = x − 1 olduğuna göre f/g fonksiyonunun tanım kümesi hangisidir?", c: ["ℝ − {1}", "ℝ − {−6}", "ℝ"], a: "Payda sıfır olamaz: g(x) = 0 ⇒ x = 1 çıkarılır." },
      { ders: "1.4.1", s: "f = {(1, 2), (2, 5), (3, 1)} ve g = {(2, 3), (3, 4), (4, 6)} olduğuna göre f + g hangisidir?", c: ["{(2, 8), (3, 5)}", "{(1, 2), (2, 8), (3, 5), (4, 6)}", "{(2, 5), (3, 1)}"], a: "Yalnız ortak x'ler (2 ve 3) alınır: 5 + 3 = 8, 1 + 4 = 5." },
      { ders: "1.4.1", s: "f(x) = x² + 1 ve g(x) = x olduğuna göre (2f − g)(1) kaçtır?", c: ["3", "1", "5"], a: "f(1) = 2, g(1) = 1. 2 · 2 − 1 = 3" },

      // ── 1.4.2 Bileşke Fonksiyon ──
      { ders: "1.4.2", s: "(f ∘ g)(x) ifadesinde hangi fonksiyon önce çalışır?", c: ["g", "f", "İkisi aynı anda"], a: "(f ∘ g)(x) = f[g(x)]: önce içteki g, sonra f." },
      { ders: "1.4.2", s: "f(x) = 3x ve g(x) = x + 2 olduğuna göre (f ∘ g)(x) hangisidir?", c: ["3x + 6", "3x + 2", "4x + 2"], a: "f'de x yerine x + 2: 3(x + 2) = 3x + 6" },
      { ders: "1.4.2", s: "f(x) = 3x ve g(x) = x + 2 olduğuna göre (g ∘ f)(x) hangisidir?", c: ["3x + 2", "3x + 6", "x + 5"], a: "g'de x yerine 3x: 3x + 2" },
      { ders: "1.4.2", s: "f(x) = x² ve g(x) = x + 1 olduğuna göre (f ∘ g)(2) kaçtır?", c: ["9", "5", "4"], a: "Önce içteki: g(2) = 3. Sonra f(3) = 9" },
      { ders: "1.4.2", s: "f(x) = 2x − 1 ve g(x) = 7 olduğuna göre (f ∘ g)(10) kaçtır?", c: ["13", "19", "7"], a: "g sabit: f'ye hep 7 girer. f(7) = 13" },
      { ders: "1.4.2", s: "f(x) = 5 ve g(x) = x − 3 olduğuna göre (f ∘ g)(x) hangisidir?", c: ["5", "2", "x + 2"], a: "Son makine f sabit: sonuç hep 5." },
      { ders: "1.4.2", s: "f(x) = x + 4 olduğuna göre (f ∘ f)(x) hangisidir?", c: ["x + 8", "x² + 16", "2x + 4"], a: "f(x + 4) = (x + 4) + 4 = x + 8" },
      { ders: "1.4.2", s: "f(x) = 2x + 3 ve (f ∘ g)(x) = 4x + 1 olduğuna göre g(x) hangisidir?", c: ["2x − 1", "2x + 4", "4x − 2"], a: "2 · g(x) + 3 = 4x + 1 ⇒ 2 · g(x) = 4x − 2 ⇒ g(x) = 2x − 1" },

      // ── 1.4.3 Ters Fonksiyon ──
      { ders: "1.4.3", s: "f(a) = b olduğuna göre ters fonksiyon için hangisi doğrudur?", c: ["f<sup>−1</sup>(b) = a", "f<sup>−1</sup>(a) = b", "f<sup>−1</sup>(b) = b"], a: "Ters fonksiyon çıktıyı alır, girdiyi geri verir." },
      { ders: "1.4.3", s: "f = {(1, 3), (2, 5), (4, 6)} olduğuna göre f<sup>−1</sup> hangisidir?", c: ["{(3, 1), (5, 2), (6, 4)}", "{(1, 3), (2, 5), (4, 6)}", "{(3, 1), (2, 5), (6, 4)}"], a: "Her ikilinin yerleri değişir." },
      { ders: "1.4.3", s: "f(x) = x − 8 olduğuna göre f<sup>−1</sup>(x) hangisidir?", c: ["x + 8", "x − 8", "8 − x"], a: "8 çıkarmanın tersi 8 eklemek: x = y − 8 ⇒ y = x + 8" },
      { ders: "1.4.3", s: "f(x) = 4x + 1 olduğuna göre f<sup>−1</sup>(x) hangisidir?", c: ["(x − 1)/4", "(x + 1)/4", "4x − 1"], a: "x = 4y + 1 ⇒ 4y = x − 1 ⇒ y = (x − 1)/4" },
      { ders: "1.4.3", s: "f(x) = 2x − 5 olduğuna göre f<sup>−1</sup>(3) kaçtır?", c: ["4", "1", "8"], a: "f⁻¹(3) = a ⇒ f(a) = 3 ⇒ 2a − 5 = 3 ⇒ a = 4" },
      { ders: "1.4.3", s: "Bir fonksiyonun tersinin olması için hangisi gerekir?", c: ["Birebir ve örten olması", "Yalnız örten olması", "Sabit olması"], a: "Geri dönüş tek olmalı (birebir) ve her elemana dönülebilmeli (örten)." },
      { ders: "1.4.3", s: "f(x) = 7x − 2 olduğuna göre (f ∘ f<sup>−1</sup>)(9) kaçtır?", c: ["9", "61", "7"], a: "f ile f⁻¹ birbirini geri alır; sayı yerine döner." },
      { ders: "1.4.3", s: "f ile f<sup>−1</sup> fonksiyonlarının grafikleri hangi doğruya göre simetriktir?", c: ["y = x", "y = 0", "x = 0"], a: "(a, b) noktası f'de ise (b, a) noktası f⁻¹'dedir." }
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
    ],

    "yks-fonk-3": [
      ["1.3.1", "f(x<sub>1</sub>) = f(x<sub>2</sub>) ⇒ x<sub>1</sub> = x<sub>2</sub> koşulunu sağlayan fonksiyon birebirdir.", true],
      ["1.3.1", "f : ℝ → ℝ, f(x) = x³ fonksiyonu birebirdir.", true],
      ["1.3.1", "Birebir fonksiyonda değer kümesinde boşta eleman kalamaz.", false, "Kalabilir; önemli olan farklı elemanların görüntülerinin farklı olması."],
      ["1.3.1", "f : ℝ → ℝ, f(x) = |x| fonksiyonu birebirdir.", false, "f(−3) = f(3) = 3; birebir değildir."],
      ["1.3.1", "Bir yatay doğru grafiği iki noktada kesiyorsa fonksiyon birebir değildir.", true],
      ["1.3.2", "Görüntü kümesi değer kümesine eşit olan fonksiyon örtendir.", true],
      ["1.3.2", "Her fonksiyon ya örten ya da içinedir.", true],
      ["1.3.2", "Örten bir fonksiyonda değer kümesinde boşta eleman kalabilir.", false, "Örtende değer kümesindeki her elemanın en az bir karşılığı vardır."],
      ["1.3.2", "Örten bir fonksiyonda değer kümesindeki bir elemana iki farklı eleman gidebilir.", true],
      ["1.3.2", "f : ℝ → [5, +∞), f(x) = x² + 5 fonksiyonu içine fonksiyondur.", false, "Görüntü kümesi [5, +∞), değer kümesine eşit: örtendir."],
      ["1.3.3", "Birim fonksiyon her elemanı kendisine eşler.", true],
      ["1.3.3", "f : ℝ → ℝ birim fonksiyonunun grafiği orijinden geçer.", true],
      ["1.3.3", "f birim fonksiyon ise f(−5) = 5'tir.", false, "Birim fonksiyon her elemanı kendisine götürür: f(−5) = −5."],
      ["1.3.3", "f(x) = x + 1 bir birim fonksiyondur.", false, "Birim fonksiyonda sabit terim olmaz: f(x) = x."],
      ["1.3.3", "f : ℝ → ℝ birim fonksiyonunun grafiğinin eğimi 1'dir.", true],
      ["1.3.4", "Sabit fonksiyonda x'in değeri değişse de sonuç değişmez.", true],
      ["1.3.4", "f(x) = 0 bir sabit fonksiyondur.", true],
      ["1.3.4", "f(x) = c sabit fonksiyonunun grafiği y eksenine paraleldir.", false, "Grafik x eksenine paralel y = c doğrusudur."],
      ["1.3.4", "Sabit fonksiyonun değeri negatif olamaz.", false, "c herhangi bir gerçek sayı olabilir; ör. f(x) = −2."],
      ["1.3.4", "f : ℝ → ℝ, f(x) = 5 sabit fonksiyonu birebir değildir.", true],
      ["1.3.5", "Doğrusal fonksiyonun grafiği bir doğrudur.", true],
      ["1.3.5", "f(x) = 4 − x fonksiyonu artandır.", false, "x'in katsayısı −1 < 0; azalandır."],
      ["1.3.5", "f(x) = 5x + 3 fonksiyonunun grafiği y eksenini (0, 3) noktasında keser.", true],
      ["1.3.5", "f(x) = x² + 1 doğrusal bir fonksiyondur.", false, "Doğrusalda x'in en büyük kuvveti 1'dir; burada x² var."],
      ["1.3.5", "f(x) = ax + b fonksiyonunda a > 0 ise fonksiyon artandır.", true],
      ["1.3.6", "Parçalı fonksiyonda sınır noktasının hangi satıra ait olduğu ≤ ya da ≥ işaretinden anlaşılır.", true],
      ["1.3.6", "Parçalı fonksiyonun grafiğinde boş nokta, o noktanın parçaya ait olduğunu gösterir.", false, "Boş nokta ait olmadığını, dolu nokta ait olduğunu gösterir."],
      ["1.3.6", "<span class=\"parcali\"><span>f(x) =</span><span class=\"sus\">{</span><span class=\"satirlar\"><span>x,</span><span>x &lt; 0</span><span>5,</span><span>x ≥ 0</span></span></span> ise f(0) = 0'dır.", false, "0 ≥ 0 olduğu için ikinci satır: f(0) = 5"],
      ["1.3.6", "Parçalı fonksiyonun her aralığında farklı bir ifade kullanılabilir.", true],
      ["1.3.6", "f(x) = 6 denkleminden bulunan x, kullanılan satırın aralığında değilse çözüm sayılmaz.", true],
      ["1.3.7", "Her x için |x| ≥ 0'dır.", true],
      ["1.3.7", "|x| = x eşitliği her x için doğrudur.", false, "Yalnız x ≥ 0 iken doğru; x < 0 ise |x| = −x."],
      ["1.3.7", "x = −3 ise −x pozitif bir sayıdır.", true],
      ["1.3.7", "Her mutlak değer fonksiyonu parçalı fonksiyon olarak yazılabilir.", true],
      ["1.3.7", "f(x) = |x + 2| fonksiyonunda parçalar x = 2'de ayrılır.", false, "İçeriyi sıfır yapan değer: x + 2 = 0 ⇒ x = −2"],
      ["1.3.8", "f(x) = x² + 4 çift fonksiyondur.", true],
      ["1.3.8", "f(x) = x³ fonksiyonunun grafiği y eksenine göre simetriktir.", false, "x³ tektir; grafiği orijine göre simetriktir."],
      ["1.3.8", "Her fonksiyon ya tek ya da çifttir.", false, "f(x) = x² + x gibi ne tek ne çift fonksiyonlar vardır."],
      ["1.3.8", "Çift fonksiyonun değeri negatif olabilir.", true],
      ["1.3.8", "f(x) = |x| tek fonksiyondur.", false, "f(−x) = |−x| = |x| = f(x); çift fonksiyondur."]
    ],

    "yks-fonk-4": [
      ["1.4.1", "(f + g)(x) = f(x) + g(x) eşitliği her ortak x için doğrudur.", true],
      ["1.4.1", "(f − g)(x) ile (g − f)(x) her zaman eşittir.", false, "(f − g)(x) = −(g − f)(x); genelde farklıdır."],
      ["1.4.1", "f/g fonksiyonunun tanım kümesinde g(x) = 0 yapan x değerleri bulunmaz.", true],
      ["1.4.1", "f + g fonksiyonunun tanım kümesi, f ve g'nin tanım kümelerinin birleşimidir.", false, "Kesişimidir: x iki fonksiyonda da tanımlı olmalı."],
      ["1.4.1", "(3f)(x) = 3 · f(x) eşitliği doğrudur.", true],
      ["1.4.2", "(f ∘ g)(x) = f[g(x)] eşitliği doğrudur.", true],
      ["1.4.2", "f ∘ g ile g ∘ f her zaman aynı fonksiyondur.", false, "Genelde f ∘ g ≠ g ∘ f; sıra sonucu değiştirir."],
      ["1.4.2", "Bileşkede ilk makinenin çıktısı ikinci makinenin girdisi olur.", true],
      ["1.4.2", "h(x) = 5 ise her f için (h ∘ f)(x) = 5'tir.", true],
      ["1.4.2", "(f ∘ g)(3) bulunurken önce f(3) hesaplanır.", false, "Önce içteki g(3) bulunur, sonra f'ye girer."],
      ["1.4.3", "f<sup>−1</sup>(x) ile 1/f(x) aynı şeydir.", false, "f⁻¹ bir kesir değil, f'yi geri alan fonksiyondur."],
      ["1.4.3", "f : ℝ → ℝ, f(x) = x² fonksiyonunun tersi vardır.", false, "f(2) = f(−2) = 4; birebir değil, tersi yoktur."],
      ["1.4.3", "f'nin tanım kümesi, f<sup>−1</sup>'in değer kümesi olur.", true],
      ["1.4.3", "(f ∘ g)<sup>−1</sup> = g<sup>−1</sup> ∘ f<sup>−1</sup> eşitliği doğrudur.", true],
      ["1.4.3", "(f<sup>−1</sup> ∘ f)(x) = x eşitliği doğrudur.", true]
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
