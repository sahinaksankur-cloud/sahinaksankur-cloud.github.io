// Kuzey Kampüs – 📘 Üstel ve Logaritmik Fonksiyonlar kitabının Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-log-1",
    "ad": "Üstel Fonksiyon",
    "ust": "📘 Logaritma · 7.1",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/logaritma/7.1",
    "baslik": "Üstel ve Logaritmik Fonksiyonlar"
  },
  {
    "id": "yks-log-2",
    "ad": "Logaritma Fonksiyonu",
    "ust": "📘 Logaritma · 7.2",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/logaritma/7.2"
  },
  {
    "id": "yks-log-3",
    "ad": "Logaritma Grafikleri",
    "ust": "📘 Logaritma · 7.3",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/logaritma/7.3"
  },
  {
    "id": "yks-log-4",
    "ad": "Logaritmanın Özellikleri",
    "ust": "📘 Logaritma · 7.4",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/logaritma/7.4"
  },
  {
    "id": "yks-log-5",
    "ad": "Denklemler ve Eşitsizlikler",
    "ust": "📘 Logaritma · 7.5",
    "sinav": "AYT",
    "sinif": 12,
    "kitap": "ayt/logaritma/7.5"
  }
];
  var sorular = {
  "yks-log-1": [
    {
      "ders": "7.1.1",
      "s": "Aşağıdakilerden hangisi üstel fonksiyondur?",
      "c": [
        "3<sup>x</sup>",
        "x<sup>3</sup>",
        "3x"
      ],
      "a": "Üstel fonksiyonda taban sabit, üs değişkendir."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = 5<sup>x</sup> olduğuna göre f(0) kaçtır?",
      "c": [
        "1",
        "0",
        "5"
      ],
      "a": "5<sup>0</sup> = 1."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = 2<sup>x</sup> olduğuna göre f(−3) kaçtır?",
      "c": [
        "1/8",
        "−8",
        "−6"
      ],
      "a": "2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = 3<sup>x</sup> makinesinin çıktısı 81 ise girdi kaçtır?",
      "c": [
        "4",
        "27",
        "3"
      ],
      "a": "3<sup>4</sup> = 81."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = 9<sup>x</sup> olduğuna göre f(1/2) kaçtır?",
      "c": [
        "3",
        "9/2",
        "18"
      ],
      "a": "9<sup>1/2</sup> = √9 = 3."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = a<sup>x</sup> üstel fonksiyon ve f(2) = 49 olduğuna göre a kaçtır?",
      "c": [
        "7",
        "−7",
        "49"
      ],
      "a": "a<sup>2</sup> = 49 ve taban pozitif olmalı: a = 7."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = (k − 5)<sup>x</sup> üstel fonksiyon ise k aşağıdakilerden hangisi olamaz?",
      "c": [
        "6",
        "7",
        "8"
      ],
      "a": "k = 6 için taban 1 olur; taban 1 olamaz."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = (m − 3)<sup>x</sup> üstel fonksiyon ise m hangi şartları sağlar?",
      "c": [
        "m > 3 ve m ≠ 4",
        "m > 3",
        "m ≠ 3"
      ],
      "a": "Taban pozitif olmalı ve 1 olmamalı: m − 3 > 0 ve m − 3 ≠ 1."
    },
    {
      "ders": "7.1.1",
      "s": "f(x) = 1<sup>x</sup> neden üstel fonksiyon değildir?",
      "c": [
        "Her girdiye 1 verir",
        "Negatif değer alır",
        "x = 0'da tanımsızdır"
      ],
      "a": "1<sup>x</sup> hep 1'dir; bu sabit fonksiyondur."
    },
    {
      "ders": "7.1.1",
      "s": "Her saat ikiye bölünen 1 bakteriden 5 saat sonra kaç bakteri olur?",
      "c": [
        "32",
        "10",
        "25"
      ],
      "a": "Her saat 2 ile çarpılır: 2<sup>5</sup> = 32."
    },
    {
      "ders": "7.1.1",
      "s": "a<sup>x</sup> = 5 olduğuna göre a<sup>x + 1</sup> aşağıdakilerden hangisidir?",
      "c": [
        "5a",
        "a + 5",
        "6"
      ],
      "a": "a<sup>x + 1</sup> = a<sup>x</sup> · a = 5a."
    },
    {
      "ders": "7.1.2",
      "s": "y = 7<sup>x</sup> grafiği y eksenini hangi noktada keser?",
      "c": [
        "(0, 1)",
        "(0, 7)",
        "(1, 0)"
      ],
      "a": "7<sup>0</sup> = 1 olduğu için (0, 1)."
    },
    {
      "ders": "7.1.2",
      "s": "Aşağıdakilerden hangisi azalan fonksiyondur?",
      "c": [
        "(1/3)<sup>x</sup>",
        "3<sup>x</sup>",
        "(3/2)<sup>x</sup>"
      ],
      "a": "Taban 0 ile 1 arasındaysa üstel fonksiyon azalandır."
    },
    {
      "ders": "7.1.2",
      "s": "y = 2<sup>x</sup> grafiğinin yatay asimptotu hangisidir?",
      "c": [
        "y = 0",
        "y = 1",
        "y = 2"
      ],
      "a": "Grafik x eksenine yaklaşır ama değmez."
    },
    {
      "ders": "7.1.2",
      "s": "5<sup>−x</sup> fonksiyonu a<sup>x</sup> biçiminde yazılırsa a kaçtır?",
      "c": [
        "1/5",
        "5",
        "−5"
      ],
      "a": "5<sup>−x</sup> = (1/5)<sup>x</sup>: azalan."
    },
    {
      "ders": "7.1.2",
      "s": "y = 2<sup>x − 3</sup> grafiği, y = 2<sup>x</sup> grafiğinin nasıl kaydırılmasıyla elde edilir?",
      "c": [
        "3 birim sağa",
        "3 birim sola",
        "3 birim aşağı"
      ],
      "a": "Üssü 0 yapan x: x − 3 = 0, x = 3. Grafik sağa kayar."
    },
    {
      "ders": "7.1.2",
      "s": "y = 2<sup>x</sup> + 4 grafiğinin yatay asimptotu hangisidir?",
      "c": [
        "y = 4",
        "y = 0",
        "x = 4"
      ],
      "a": "Grafik 4 birim yukarı kayar, asimptot da kayar."
    },
    {
      "ders": "7.1.2",
      "s": "y = 3<sup>x + 2</sup> grafiğinin yatay asimptotu hangisidir?",
      "c": [
        "y = 0",
        "y = 2",
        "y = −2"
      ],
      "a": "Sağa sola kaydırma yatay asimptotu değiştirmez."
    },
    {
      "ders": "7.1.2",
      "s": "y = 2<sup>x</sup> − 5 fonksiyonunun değer kümesi hangisidir?",
      "c": [
        "(−5, ∞)",
        "(0, ∞)",
        "(5, ∞)"
      ],
      "a": "2<sup>x</sup> > 0 olduğundan 2<sup>x</sup> − 5 > −5."
    },
    {
      "ders": "7.1.2",
      "s": "y = −2<sup>x</sup> grafiği, y = 2<sup>x</sup> grafiğinin neye göre yansımasıdır?",
      "c": [
        "x eksenine",
        "y eksenine",
        "y = x doğrusuna"
      ],
      "a": "Her çıktının işareti değişir: x eksenine göre yansır."
    },
    {
      "ders": "7.1.2",
      "s": "2<sup>x</sup> ile (1/2)<sup>x</sup> grafikleri neye göre simetriktir?",
      "c": [
        "y eksenine",
        "x eksenine",
        "y = x doğrusuna"
      ],
      "a": "(1/2)<sup>x</sup> = 2<sup>−x</sup>: x'in işareti değişir."
    },
    {
      "ders": "7.1.2",
      "s": "y = a<sup>x</sup> grafiği (3, 8) noktasından geçiyor. a kaçtır?",
      "c": [
        "2",
        "8/3",
        "5"
      ],
      "a": "a<sup>3</sup> = 8, a = 2."
    }
  ],
  "yks-log-2": [
    {
      "ders": "7.2.1",
      "s": "log<sub>2</sub> 16 neyi sorar?",
      "c": [
        "2'nin kaçıncı kuvveti 16",
        "16'nın 2'ye bölümü",
        "2 ile 16'nın çarpımı"
      ],
      "a": "2<sup>4</sup> = 16 olduğu için cevap 4'tür."
    },
    {
      "ders": "7.2.1",
      "s": "5<sup>x</sup> = 7 olduğuna göre x kaçtır?",
      "c": [
        "log<sub>5</sub> 7",
        "log<sub>7</sub> 5",
        "7/5"
      ],
      "a": "Taban aynı kalır, sonuç logaritmanın içine geçer."
    },
    {
      "ders": "7.2.1",
      "s": "log<sub>3</sub> x = 4 eşitliğinin üstel yazılışı hangisidir?",
      "c": [
        "3<sup>4</sup> = x",
        "4<sup>3</sup> = x",
        "x<sup>3</sup> = 4"
      ],
      "a": "Taban 3, üs 4, sonuç x."
    },
    {
      "ders": "7.2.1",
      "s": "log<sub>5</sub> 125 kaçtır?",
      "c": [
        "3",
        "25",
        "5"
      ],
      "a": "5<sup>3</sup> = 125."
    },
    {
      "ders": "7.2.1",
      "s": "log<sub>2</sub> (1/8) kaçtır?",
      "c": [
        "−3",
        "3",
        "1/3"
      ],
      "a": "2<sup>−3</sup> = 1/8."
    },
    {
      "ders": "7.2.1",
      "s": "log<sub>9</sub> 3 kaçtır?",
      "c": [
        "1/2",
        "2",
        "3"
      ],
      "a": "9<sup>1/2</sup> = √9 = 3."
    },
    {
      "ders": "7.2.1",
      "s": "log<sub>4</sub> x = 2 olduğuna göre x kaçtır?",
      "c": [
        "16",
        "8",
        "2"
      ],
      "a": "x = 4<sup>2</sup> = 16."
    },
    {
      "ders": "7.2.1",
      "s": "log<sub>6</sub> x = −1 olduğuna göre x kaçtır?",
      "c": [
        "1/6",
        "−6",
        "6"
      ],
      "a": "x = 6<sup>−1</sup> = 1/6."
    },
    {
      "ders": "7.2.1",
      "s": "f(x) = 5<sup>x</sup> fonksiyonunun tersi hangisidir?",
      "c": [
        "log<sub>5</sub> x",
        "5<sup>−x</sup>",
        "x<sup>5</sup>"
      ],
      "a": "Üstel fonksiyonun tersi, aynı tabanda logaritmadır."
    },
    { "ders": "7.2.1", "s": "f(x) = 2<sup>x</sup> grafiği (3, 8) noktasından geçer. f<sup>−1</sup>(x) = log<sub>2</sub> x grafiği hangi noktadan geçer?", "c": ["(8, 3)", "(3, 8)", "(−3, 8)"], "a": "Ters fonksiyonda apsis ile ordinat yer değiştirir." },
    {
      "ders": "7.2.1",
      "s": "f(x) = log<sub>2</sub> x olduğuna göre f<sup>−1</sup>(5) kaçtır?",
      "c": [
        "32",
        "25",
        "10"
      ],
      "a": "f<sup>−1</sup>(x) = 2<sup>x</sup>: 2<sup>5</sup> = 32."
    },
    {
      "ders": "7.2.2",
      "s": "Aşağıdakilerden hangisi tanımlıdır?",
      "c": [
        "log<sub>2</sub> (1/4)",
        "log<sub>1</sub> 4",
        "log<sub>2</sub> (−4)"
      ],
      "a": "Logaritmanın içi pozitif olmalı. 1/4 pozitiftir."
    },
    {
      "ders": "7.2.2",
      "s": "log<sub>a</sub> b ifadesinde a için şart hangisidir?",
      "c": [
        "a > 0 ve a ≠ 1",
        "a > 0",
        "a ≠ 0 ve a ≠ 1"
      ],
      "a": "Taban pozitif olmalı ve 1 olmamalı."
    },
    {
      "ders": "7.2.2",
      "s": "f(x) = log<sub>2</sub> (x − 5) fonksiyonunun en geniş tanım aralığı hangisidir?",
      "c": [
        "(5, ∞)",
        "[5, ∞)",
        "(−5, ∞)"
      ],
      "a": "x − 5 > 0 olmalı; 5 dahil değildir."
    },
    {
      "ders": "7.2.2",
      "s": "f(x) = log<sub>3</sub> (4 − x) fonksiyonunun en geniş tanım aralığı hangisidir?",
      "c": [
        "(−∞, 4)",
        "(4, ∞)",
        "(−∞, 4]"
      ],
      "a": "4 − x > 0, x &lt; 4."
    },
    {
      "ders": "7.2.2",
      "s": "log<sub>x</sub> 7 ifadesinin tanımlı olması için x'in şartı nedir?",
      "c": [
        "x > 0 ve x ≠ 1",
        "x > 7",
        "x > 0"
      ],
      "a": "x tabandadır: pozitif ve 1'den farklı olmalı."
    },
    {
      "ders": "7.2.2",
      "s": "log<sub>x − 2</sub> 5 tanımlı olduğuna göre x aşağıdakilerden hangisi olamaz?",
      "c": [
        "3",
        "4",
        "5"
      ],
      "a": "x = 3 için taban 1 olur."
    },
    {
      "ders": "7.2.2",
      "s": "log<sub>5</sub> (x + 1) tanımlı olduğuna göre x en küçük hangi tam sayı olabilir?",
      "c": [
        "0",
        "−1",
        "1"
      ],
      "a": "x + 1 > 0, x > −1. En küçük tam sayı 0'dır."
    },
    {
      "ders": "7.2.2",
      "s": "log<sub>2</sub> √(x − 7) ifadesinin tanımlı olması için hangi şart gerekir?",
      "c": [
        "x − 7 > 0",
        "x − 7 ≥ 0",
        "x ≠ 7"
      ],
      "a": "Kök 0 olursa logaritmanın içi 0 olur; bu yüzden eşitlik alınmaz."
    },
    {
      "ders": "7.2.2",
      "s": "log<sub>2</sub> (x · (x − 3)) ifadesi x'in hangi değerinde tanımlıdır?",
      "c": [
        "4",
        "2",
        "3"
      ],
      "a": "x = 4 için iç 4 · 1 = 4 > 0. x = 2 için iç negatif, x = 3 için 0'dır."
    },
    { "ders": "7.2.2", "s": "log<sub>2</sub> (x − 1) + log<sub>3</sub> (6 − x) ifadesinin tanımlı olması için hangi iki koşul birlikte gerekir?", "c": ["x > 1 ve x &lt; 6", "x > 1 ve x > 6", "x &lt; 1 ve x &lt; 6"], "a": "İki logaritmanın da içi pozitif olmalıdır." },
    {
      "ders": "7.2.3",
      "s": "log 1000 kaçtır?",
      "c": [
        "3",
        "100",
        "4"
      ],
      "a": "1000 = 10<sup>3</sup>."
    },
    {
      "ders": "7.2.3",
      "s": "log 0,01 kaçtır?",
      "c": [
        "−2",
        "2",
        "0,1"
      ],
      "a": "0,01 = 10<sup>−2</sup>."
    },
    {
      "ders": "7.2.3",
      "s": "Tabanı yazılmayan log x ifadesinde taban kaçtır?",
      "c": [
        "10",
        "1",
        "e"
      ],
      "a": "log x, onluk logaritmadır."
    },
    {
      "ders": "7.2.3",
      "s": "ln x ifadesinde taban kaçtır?",
      "c": [
        "e",
        "10",
        "2"
      ],
      "a": "ln, tabanı e olan doğal logaritmadır."
    },
    {
      "ders": "7.2.3",
      "s": "ln e<sup>5</sup> kaçtır?",
      "c": [
        "5",
        "e<sup>5</sup>",
        "5e"
      ],
      "a": "ln, e'nin üssünü verir."
    },
    {
      "ders": "7.2.3",
      "s": "ln √e kaçtır?",
      "c": [
        "1/2",
        "2",
        "e/2"
      ],
      "a": "√e = e<sup>1/2</sup>."
    },
    {
      "ders": "7.2.3",
      "s": "log 1 + ln 1 toplamı kaçtır?",
      "c": [
        "0",
        "1",
        "2"
      ],
      "a": "Her tabanda 1'in logaritması 0'dır."
    },
    {
      "ders": "7.2.3",
      "s": "log 10 + ln e toplamı kaçtır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "İkisi de 1'dir."
    },
    {
      "ders": "7.2.3",
      "s": "ln (1/e) kaçtır?",
      "c": [
        "−1",
        "1",
        "0"
      ],
      "a": "1/e = e<sup>−1</sup>."
    },
    {
      "ders": "7.2.3",
      "s": "log x = 2 olduğuna göre x kaçtır?",
      "c": [
        "100",
        "20",
        "1024"
      ],
      "a": "x = 10<sup>2</sup> = 100."
    },
    {
      "ders": "7.2.3",
      "s": "log x = −1 olduğuna göre x kaçtır?",
      "c": [
        "1/10",
        "−10",
        "10"
      ],
      "a": "x = 10<sup>−1</sup> = 1/10."
    }
  ],
  "yks-log-3": [
    {
      "ders": "7.3.1",
      "s": "(3, 8) noktası y = 2<sup>x</sup> grafiğindedir. y = log<sub>2</sub> x grafiğindeki karşılığı hangisidir?",
      "c": [
        "(8, 3)",
        "(3, −8)",
        "(−3, 8)"
      ],
      "a": "Girdi ile çıktı yer değiştirir."
    },
    {
      "ders": "7.3.1",
      "s": "y = 5<sup>x</sup> ile y = log<sub>5</sub> x grafikleri neye göre simetriktir?",
      "c": [
        "y = x doğrusuna",
        "x eksenine",
        "y eksenine"
      ],
      "a": "İki fonksiyon birbirinin tersidir."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>3</sub> x grafiği x eksenini hangi noktada keser?",
      "c": [
        "(1, 0)",
        "(3, 0)",
        "(0, 1)"
      ],
      "a": "log<sub>3</sub> 1 = 0."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>7</sub> x grafiği aşağıdaki noktaların hangisinden geçer?",
      "c": [
        "(7, 1)",
        "(1, 7)",
        "(0, 7)"
      ],
      "a": "log<sub>7</sub> 7 = 1."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>a</sub> x grafiği (16, 2) noktasından geçiyor. a kaçtır?",
      "c": [
        "4",
        "8",
        "2"
      ],
      "a": "a<sup>2</sup> = 16, a = 4."
    },
    {
      "ders": "7.3.1",
      "s": "Hangi fonksiyon azalandır?",
      "c": [
        "log<sub>1/2</sub> x",
        "log<sub>2</sub> x",
        "log<sub>5</sub> x"
      ],
      "a": "Taban 0 ile 1 arasındaysa logaritma azalandır."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>2</sub> (x − 4) grafiğinin düşey asimptotu hangisidir?",
      "c": [
        "x = 4",
        "x = −4",
        "x = 0"
      ],
      "a": "İç 0 olunca: x − 4 = 0."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>3</sub> (x + 2) grafiği, y = log<sub>3</sub> x grafiğinin nasıl kaydırılmasıyla elde edilir?",
      "c": [
        "2 birim sola",
        "2 birim sağa",
        "2 birim yukarı"
      ],
      "a": "x + 2 = 0, x = −2: asimptot sola gider."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>2</sub> x + 1 grafiğinin düşey asimptotu hangisidir?",
      "c": [
        "x = 0",
        "x = 1",
        "x = −1"
      ],
      "a": "Yukarı kaydırma düşey asimptotu değiştirmez."
    },
    {
      "ders": "7.3.1",
      "s": "y = −log<sub>2</sub> x grafiği, y = log<sub>2</sub> x grafiğinin neye göre yansımasıdır?",
      "c": [
        "x eksenine",
        "y eksenine",
        "y = x doğrusuna"
      ],
      "a": "Her y değeri işaret değiştirir."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>2</sub> (−x) fonksiyonunun tanım kümesi hangisidir?",
      "c": [
        "(−∞, 0)",
        "(0, ∞)",
        "ℝ"
      ],
      "a": "−x > 0 olmalı: x &lt; 0."
    },
    {
      "ders": "7.3.1",
      "s": "y = log<sub>2</sub> x fonksiyonunun değer kümesi hangisidir?",
      "c": [
        "ℝ",
        "(0, ∞)",
        "(1, ∞)"
      ],
      "a": "2'nin üssü her gerçek sayı olabilir."
    }
  ],
  "yks-log-4": [
    { "ders": "7.4.1", "s": "log<sub>6</sub> 4 + log<sub>6</sub> 9 toplamı hangi tek logaritmaya eşittir?", "c": ["log<sub>6</sub> 36", "log<sub>6</sub> 13", "log<sub>12</sub> 36"], "a": "Tabanlar aynıysa toplamda içler çarpılır." },
    { "ders": "7.4.1", "s": "Tabanları aynı iki logaritma çıkarılırken tek logaritmanın içine ne yazılır?", "c": ["İçlerin bölümü", "İçlerin farkı", "İçlerin çarpımı"], "a": "log<sub>a</sub> x − log<sub>a</sub> y = log<sub>a</sub> (x/y)" },
    {
      "ders": "7.4.1",
      "s": "log<sub>3</sub> 7<sup>2</sup> aşağıdakilerden hangisine eşittir?",
      "c": [
        "2 · log<sub>3</sub> 7",
        "(log<sub>3</sub> 7)<sup>2</sup>",
        "log<sub>3</sub> 14"
      ],
      "a": "İçteki üs öne çarpan olarak iner."
    },
    {
      "ders": "7.4.1",
      "s": "log<sub>4</sub> 8 kaçtır?",
      "c": [
        "3/2",
        "2",
        "2/3"
      ],
      "a": "4 = 2<sup>2</sup>, 8 = 2<sup>3</sup>: 3/2."
    },
    {
      "ders": "7.4.1",
      "s": "log<sub>25</sub> 5 kaçtır?",
      "c": [
        "1/2",
        "2",
        "5"
      ],
      "a": "25 = 5<sup>2</sup>; tabandaki üs paydaya iner."
    },
    {
      "ders": "7.4.1",
      "s": "5<sup>log<sub>5</sub> 9</sup> kaçtır?",
      "c": [
        "9",
        "45",
        "5"
      ],
      "a": "Taban aynıysa ikisi birbirini götürür."
    },
    { "ders": "7.4.1", "s": "2<sup>log<sub>2</sup> 3 + 1</sub> ifadesi hangisine eşittir?", "c": ["2<sup>log<sub>2</sup> 3</sub> · 2", "2<sup>log<sub>2</sup> 3</sub> + 2", "2<sup>log<sub>2</sup> 3</sub> + 1"], "a": "Üsteki toplama, tabanları aynı iki kuvvetin çarpımıdır." },
    { "ders": "7.4.1", "s": "3<sup>2 · log<sub>3</sup> 5</sub> ifadesi hangisine eşittir?", "c": ["5²", "2 · 5", "3²"], "a": "2 · log<sub>3</sub> 5 = log<sub>3</sub> 5² olduğundan sonuç 5²'dir." },
    {
      "ders": "7.4.1",
      "s": "log 2 = a ve log 3 = b olduğuna göre log 6 hangisidir?",
      "c": [
        "a + b",
        "a · b",
        "a − b"
      ],
      "a": "6 = 2 · 3; çarpım toplama döner."
    },
    {
      "ders": "7.4.1",
      "s": "log 2 = a olduğuna göre log 8 hangisidir?",
      "c": [
        "3a",
        "a<sup>3</sup>",
        "a + 3"
      ],
      "a": "8 = 2<sup>3</sup>; üs öne iner."
    },
    {
      "ders": "7.4.1",
      "s": "log 3 = b olduğuna göre log 30 hangisidir?",
      "c": [
        "b + 1",
        "10b",
        "b + 10"
      ],
      "a": "30 = 3 · 10 ve log 10 = 1."
    },
    {
      "ders": "7.4.1",
      "s": "log<sub>5</sub> a = 4 ve log<sub>5</sub> b = 1 olduğuna göre log<sub>5</sub> (a/b) kaçtır?",
      "c": [
        "3",
        "4",
        "5"
      ],
      "a": "Bölüm farka döner: 4 − 1 = 3."
    },
    {
      "ders": "7.4.2",
      "s": "log<sub>5</sub> 7 aşağıdakilerden hangisine eşittir?",
      "c": [
        "log 7/log 5",
        "log 5/log 7",
        "log 7 − log 5"
      ],
      "a": "İçin logaritması paya, tabanın logaritması paydaya yazılır."
    },
    {
      "ders": "7.4.2",
      "s": "log<sub>2</sub> 3 = a olduğuna göre log<sub>3</sub> 2 kaçtır?",
      "c": [
        "1/a",
        "−a",
        "a/2"
      ],
      "a": "Taban ile iç yer değişince logaritma ters çevrilir."
    },
    { "ders": "7.4.2", "s": "log<sub>2</sub> 3 · log<sub>3</sub> 8 çarpımı hangi tek logaritmaya eşittir?", "c": ["log<sub>2</sub> 8", "log<sub>2</sub> 24", "log<sub>6</sub> 24"], "a": "Ortadaki 3'ler gider: log<sub>2</sub> 3 · log<sub>3</sub> 8 = log<sub>2</sub> 8" },
    {
      "ders": "7.4.2",
      "s": "log<sub>5</sub> 7 = 1/a olduğuna göre log<sub>7</sub> 5 kaçtır?",
      "c": [
        "a",
        "1/a",
        "−a"
      ],
      "a": "Taban ile iç yer değişince sonuç çarpmaya göre ters çevrilir."
    },
    {
      "ders": "7.4.2",
      "s": "1/log<sub>4</sub> 2 kaçtır?",
      "c": [
        "2",
        "1/2",
        "4"
      ],
      "a": "Ters çevrilir: log<sub>2</sub> 4 = 2."
    },
    {
      "ders": "7.4.2",
      "s": "log 2 = a olduğuna göre log 5 hangisidir?",
      "c": [
        "1 − a",
        "a + 1",
        "10 − a"
      ],
      "a": "log 2 + log 5 = log 10 = 1."
    },
    { "ders": "7.4.2", "s": "1/log<sub>3</sub> 6 hangisine eşittir?", "c": ["log<sub>6</sub> 3", "log<sub>3</sub> (1/6)", "−log<sub>3</sub> 6"], "a": "Taban ile iç yer değiştirince değer çarpmaya göre tersine döner." },
    {
      "ders": "7.4.2",
      "s": "log 16/log 2 kaçtır?",
      "c": [
        "4",
        "8",
        "log 8"
      ],
      "a": "Taban değiştirme: log<sub>2</sub> 16 = 4."
    },
    {
      "ders": "7.4.2",
      "s": "ln 9/ln 3 kaçtır?",
      "c": [
        "2",
        "3",
        "ln 3"
      ],
      "a": "log<sub>3</sub> 9 = 2."
    },
    { "ders": "7.4.2", "s": "(log 4/log 3) · (log 5/log 4) çarpımında hangisi sadeleşir?", "c": ["log 4", "log 3", "log 5"], "a": "log 4 bir payda, bir paydada vardır." },
    {
      "ders": "7.4.2",
      "s": "log 7/log 2 ifadesi hangi tabanda tek logaritmadır?",
      "c": [
        "2",
        "7",
        "10"
      ],
      "a": "log 7/log 2 = log<sub>2</sub> 7."
    },
    {
      "ders": "7.4.3",
      "s": "log 45 hangi iki ardışık tam sayı arasındadır?",
      "c": [
        "1 ile 2",
        "4 ile 5",
        "0 ile 1"
      ],
      "a": "10 &lt; 45 &lt; 100."
    },
    {
      "ders": "7.4.3",
      "s": "log 345 hangi iki ardışık tam sayı arasındadır?",
      "c": [
        "2 ile 3",
        "3 ile 4",
        "1 ile 2"
      ],
      "a": "100 &lt; 345 &lt; 1000."
    },
    {
      "ders": "7.4.3",
      "s": "log 0,05 hangi iki ardışık tam sayı arasındadır?",
      "c": [
        "−2 ile −1",
        "−1 ile 0",
        "1 ile 2"
      ],
      "a": "0,01 &lt; 0,05 &lt; 0,1."
    },
    {
      "ders": "7.4.3",
      "s": "log<sub>2</sub> 9 hangi iki ardışık tam sayı arasındadır?",
      "c": [
        "3 ile 4",
        "4 ile 5",
        "2 ile 3"
      ],
      "a": "2<sup>3</sup> = 8 &lt; 9 &lt; 16 = 2<sup>4</sup>."
    },
    {
      "ders": "7.4.3",
      "s": "log A = 4,7 olduğuna göre A doğal sayısı kaç basamaklıdır?",
      "c": [
        "5",
        "4",
        "47"
      ],
      "a": "Tam kısma 1 eklenir: 4 + 1 = 5."
    },
    {
      "ders": "7.4.3",
      "s": "10<sup>9</sup> sayısı kaç basamaklıdır?",
      "c": [
        "10",
        "9",
        "90"
      ],
      "a": "1'in yanında 9 sıfır vardır: 10 basamak."
    },
    {
      "ders": "7.4.3",
      "s": "A, 7 basamaklı bir doğal sayıdır. log A'nın tam kısmı kaçtır?",
      "c": [
        "6",
        "7",
        "8"
      ],
      "a": "Basamak sayısının 1 eksiğidir."
    },
    {
      "ders": "7.4.3",
      "s": "log 2 ≈ 0,3 olduğuna göre log 2<sup>10</sup> yaklaşık kaçtır?",
      "c": [
        "3",
        "0,3",
        "10,3"
      ],
      "a": "10 · 0,3 = 3."
    },
    {
      "ders": "7.4.3",
      "s": "Aşağıdakilerden hangisi en büyüktür?",
      "c": [
        "log<sub>2</sub> 9",
        "log<sub>3</sub> 9",
        "log<sub>9</sub> 9"
      ],
      "a": "Birincisi 3'ten büyüktür; öbürleri 2 ve 1'dir."
    },
    {
      "ders": "7.4.3",
      "s": "Aşağıdakilerden hangisi log<sub>3</sub> 5'ten büyüktür?",
      "c": [
        "log<sub>3</sub> 7",
        "log<sub>3</sub> 4",
        "log<sub>3</sub> 2"
      ],
      "a": "Taban 1'den büyük: içi büyük olan büyüktür."
    },
    {
      "ders": "7.4.3",
      "s": "log<sub>5</sub> 30 sayısının tam kısmı kaçtır?",
      "c": [
        "2",
        "3",
        "6"
      ],
      "a": "5<sup>2</sup> = 25 &lt; 30 &lt; 125 = 5<sup>3</sup>."
    }
  ],
  "yks-log-5": [
    {
      "ders": "7.5.1",
      "s": "3<sup>x</sup> = 81 olduğuna göre x kaçtır?",
      "c": [
        "4",
        "27",
        "3"
      ],
      "a": "81 = 3<sup>4</sup>; tabanlar aynı, üsler eşit."
    },
    { "ders": "7.5.1", "s": "2<sup>x + 1</sup> = 8 denkleminde 8 yerine 2³ yazılınca hangi eşitlik elde edilir?", "c": ["x + 1 = 3", "x + 1 = 8", "x + 1 = 2"], "a": "Tabanlar eşitse üsler de eşittir." },
    {
      "ders": "7.5.1",
      "s": "9<sup>x</sup> = 27 denkleminde ortak tabana geçilince hangi eşitlik elde edilir?",
      "c": [
        "2x = 3",
        "x = 3",
        "3x = 2"
      ],
      "a": "3<sup>2x</sup> = 3<sup>3</sup>."
    },
    {
      "ders": "7.5.1",
      "s": "(1/2)<sup>x</sup> = 16 olduğuna göre x kaçtır?",
      "c": [
        "−4",
        "4",
        "8"
      ],
      "a": "2<sup>−x</sup> = 2<sup>4</sup>, x = −4."
    },
    {
      "ders": "7.5.1",
      "s": "2<sup>x</sup> = 7 olduğuna göre x kaçtır?",
      "c": [
        "log<sub>2</sub> 7",
        "log<sub>7</sub> 2",
        "7/2"
      ],
      "a": "2'nin kaçıncı kuvveti 7'dir: log<sub>2</sub> 7."
    },
    {
      "ders": "7.5.1",
      "s": "5<sup>x − 3</sup> = 7<sup>x − 3</sup> olduğuna göre x kaçtır?",
      "c": [
        "3",
        "0",
        "1"
      ],
      "a": "Tabanlar farklı, üsler aynı: üs 0 olmalı."
    },
    {
      "ders": "7.5.1",
      "s": "2<sup>x</sup> = t olduğuna göre 4<sup>x</sup> hangisidir?",
      "c": [
        "t<sup>2</sup>",
        "2t",
        "t + 2"
      ],
      "a": "4<sup>x</sup> = (2<sup>2</sup>)<sup>x</sup> = (2<sup>x</sup>)<sup>2</sup>."
    },
    {
      "ders": "7.5.1",
      "s": "2<sup>x</sup> = t olduğuna göre 2<sup>x + 3</sup> hangisidir?",
      "c": [
        "8t",
        "t + 8",
        "3t"
      ],
      "a": "2<sup>x + 3</sup> = 2<sup>x</sup> · 2<sup>3</sup>."
    },
    {
      "ders": "7.5.1",
      "s": "3<sup>x</sup> = t dönüşümüyle t = 3 ve t = −1 bulunuyor. Buna göre x kaçtır?",
      "c": [
        "1",
        "1 ya da −1",
        "3"
      ],
      "a": "3<sup>x</sup> negatif olamaz, t = −1 atılır. 3<sup>x</sup> = 3, x = 1."
    },
    {
      "ders": "7.5.1",
      "s": "10<sup>x</sup> = 6 olduğuna göre x hangisidir?",
      "c": [
        "log 6",
        "log<sub>6</sub> 10",
        "6/10"
      ],
      "a": "10'un kaçıncı kuvveti 6'dır: log 6."
    },
    {
      "ders": "7.5.1",
      "s": "4<sup>x</sup> − 3 · 2<sup>x</sup> + 2 = 0 denkleminde hangi değişken değiştirme yapılır?",
      "c": [
        "2<sup>x</sup> = t",
        "4x = t",
        "x<sup>2</sup> = t"
      ],
      "a": "4<sup>x</sup> = (2<sup>x</sup>)<sup>2</sup> olduğundan denklem t<sup>2</sup> − 3t + 2 = 0 olur."
    },
    { "ders": "7.5.2", "s": "log<sub>2</sub> (x − 1) = 3 denkleminin üstel yazılışı hangisidir?", "c": ["x − 1 = 2³", "x − 1 = 3²", "x − 1 = 2 · 3"], "a": "Taban 2, üs 3, sonuç logaritmanın içidir." },
    { "ders": "7.5.2", "s": "log<sub>5</sub> (2x + 1) = log<sub>5</sub> 11 denkleminde bir öğrenci 2x + 1 = 5<sup>11</sup> yazıyor. Doğrusu hangisidir?", "c": ["2x + 1 = 11", "2x + 1 = 55", "2x + 1 = 5"], "a": "Tabanları aynı iki logaritma eşitse içleri eşittir." },
    {
      "ders": "7.5.2",
      "s": "log<sub>x</sub> 16 = 2 olduğuna göre x kaçtır?",
      "c": [
        "4",
        "4 ya da −4",
        "8"
      ],
      "a": "x<sup>2</sup> = 16; taban negatif olamaz, x = 4."
    },
    {
      "ders": "7.5.2",
      "s": "log x + log (x − 3) = 1 denkleminden x = 5 ve x = −2 çıkıyor. Hangi kök atılır?",
      "c": [
        "−2",
        "5",
        "İkisi de"
      ],
      "a": "x > 3 olmalı; x = −2 için logaritma tanımsızdır."
    },
    {
      "ders": "7.5.2",
      "s": "log<sub>3</sub> x + log<sub>3</sub> (x + 2) ifadesinin tek logaritma olarak yazılışı hangisidir? (x > 0)",
      "c": [
        "log<sub>3</sub> (x<sup>2</sup> + 2x)",
        "log<sub>3</sub> (2x + 2)",
        "log<sub>3</sub> (x<sup>2</sup> + 2)"
      ],
      "a": "Toplam çarpıma döner: x · (x + 2)."
    },
    { "ders": "7.5.2", "s": "log<sub>2</sub> (log<sub>3</sub> x) = 1 olduğuna göre log<sub>3</sub> x kaçtır?", "c": ["2", "1", "3"], "a": "Dıştaki logaritmanın içi 2¹ = 2 olur." },
    {
      "ders": "7.5.2",
      "s": "log<sub>2</sub> x = t dönüşümüyle t = −1 bulunuyor. Buna göre x kaçtır?",
      "c": [
        "1/2",
        "Kök atılır",
        "−2"
      ],
      "a": "Logaritma negatif olabilir: x = 2<sup>−1</sup> = 1/2."
    },
    {
      "ders": "7.5.2",
      "s": "log<sub>2</sub> x = t olduğuna göre log<sub>2</sub> x<sup>2</sup> hangisidir? (x > 0)",
      "c": [
        "2t",
        "t<sup>2</sup>",
        "t + 2"
      ],
      "a": "Üs öne iner: 2 · log<sub>2</sub> x."
    },
    {
      "ders": "7.5.2",
      "s": "Başta 100 bakteri var, sayı her 3 saatte 2 katına çıkıyor. t saat sonraki sayı hangisidir?",
      "c": [
        "100 · 2<sup>t/3</sup>",
        "100 · 2<sup>3t</sup>",
        "100 · 3<sup>t/2</sup>"
      ],
      "a": "t saatte t/3 kez ikiye katlanır."
    },
    { "ders": "7.5.2", "s": "Yarı ömrü 6 gün olan 80 gram maddeden 6 gün sonra kaç gram kalır?", "c": ["40", "74", "20"], "a": "Bir yarı ömürde madde yarıya iner." },
    {
      "ders": "7.5.2",
      "s": "Büyüklüğü 7 olan depremin genliği, büyüklüğü 5 olanınkinin kaç katıdır?",
      "c": [
        "100",
        "2",
        "20"
      ],
      "a": "Büyüklük farkı 2: 10<sup>2</sup> = 100."
    },
    {
      "ders": "7.5.2",
      "s": "ln x = 0 olduğuna göre x kaçtır?",
      "c": [
        "1",
        "0",
        "e"
      ],
      "a": "x = e<sup>0</sup> = 1."
    },
    {
      "ders": "7.5.3",
      "s": "2<sup>x</sup> > 16 eşitsizliğinin çözümü hangisidir?",
      "c": [
        "x > 4",
        "x &lt; 4",
        "x > 8"
      ],
      "a": "Taban 2 > 1: yön korunur."
    },
    {
      "ders": "7.5.3",
      "s": "(1/2)<sup>x</sup> &lt; 1/8 eşitsizliğinin çözümü hangisidir?",
      "c": [
        "x > 3",
        "x &lt; 3",
        "x > 4"
      ],
      "a": "1/8 = (1/2)<sup>3</sup>; taban 1'den küçük, yön döner."
    },
    {
      "ders": "7.5.3",
      "s": "Taban 0 ile 1 arasındaysa eşitsizlikte üslere geçilirken ne olur?",
      "c": [
        "Yön döner",
        "Yön korunur",
        "Eşitlik olur"
      ],
      "a": "Fonksiyon azalandır: büyük girdi küçük çıktı verir."
    },
    {
      "ders": "7.5.3",
      "s": "log<sub>2</sub> x > 3 eşitsizliğinin çözümü hangisidir?",
      "c": [
        "x > 8",
        "x > 6",
        "x &lt; 8"
      ],
      "a": "2 > 1, yön korunur: x > 2<sup>3</sup>."
    },
    {
      "ders": "7.5.3",
      "s": "log<sub>3</sub> x &lt; 2 eşitsizliğinin çözüm kümesi hangisidir?",
      "c": [
        "(0, 9)",
        "(−∞, 9)",
        "(9, ∞)"
      ],
      "a": "x > 0 şartı ile x &lt; 9'un ortağı alınır."
    },
    {
      "ders": "7.5.3",
      "s": "log<sub>1/2</sub> x > 1 eşitsizliğinin çözüm kümesi hangisidir?",
      "c": [
        "(0, 1/2)",
        "(1/2, ∞)",
        "(−∞, 1/2)"
      ],
      "a": "Yön döner: x &lt; 1/2. Şart: x > 0."
    },
    {
      "ders": "7.5.3",
      "s": "log<sub>2</sub> (x − 1) &lt; 3 eşitsizliği için önce hangi şart yazılır?",
      "c": [
        "x > 1",
        "x > 0",
        "x &lt; 1"
      ],
      "a": "Logaritmanın içi pozitif olmalı: x − 1 > 0."
    },
    {
      "ders": "7.5.3",
      "s": "2<sup>x</sup> > −3 eşitsizliğinin çözüm kümesi hangisidir?",
      "c": [
        "ℝ",
        "∅",
        "(0, ∞)"
      ],
      "a": "2<sup>x</sup> her x için pozitiftir."
    },
    {
      "ders": "7.5.3",
      "s": "5<sup>x</sup> &lt; 0 eşitsizliğinin çözüm kümesi hangisidir?",
      "c": [
        "∅",
        "ℝ",
        "(−∞, 0)"
      ],
      "a": "5<sup>x</sup> hiçbir zaman negatif olmaz."
    },
    { "ders": "7.5.3", "s": "Hangi x değeri log<sub>5</sub> x ≤ 1 eşitsizliğini sağlar?", "c": ["4", "0", "6"], "a": "x pozitif olmalı ve 5'i geçmemelidir." },
    {
      "ders": "7.5.3",
      "s": "3<sup>x</sup> ≤ 9 eşitsizliğini sağlayan en büyük tam sayı kaçtır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "3<sup>x</sup> ≤ 3<sup>2</sup>, x ≤ 2."
    }
  ]
};
  var dy = {
  "yks-log-1": [
    [
      "7.1.1",
      "(−2)<sup>x</sup> üstel fonksiyondur.",
      false,
      "doğrusu: Taban negatif olamaz."
    ],
    [
      "7.1.1",
      "(0,4)<sup>x</sup> üstel fonksiyondur.",
      true
    ],
    [
      "7.1.1",
      "Üstel fonksiyonun çıktısı hiçbir zaman 0 olmaz.",
      true
    ],
    [
      "7.1.1",
      "x<sup>4</sup> bir üstel fonksiyondur.",
      false,
      "doğrusu: Taban değişken, üs sabit; üstel değildir."
    ],
    [
      "7.1.2",
      "a > 1 ise a<sup>x</sup> artan fonksiyondur.",
      true
    ],
    [
      "7.1.2",
      "y = 2<sup>x</sup> grafiği x eksenini (1, 0) noktasında keser.",
      false,
      "doğrusu: x eksenine hiç değmez."
    ],
    [
      "7.1.2",
      "y = 5<sup>x</sup> grafiği (1, 5) noktasından geçer.",
      true
    ],
    [
      "7.1.2",
      "(2/3)<sup>−x</sup> fonksiyonu azalandır.",
      false,
      "doğrusu: (2/3)<sup>−x</sup> = (3/2)<sup>x</sup>, artandır."
    ]
  ],
  "yks-log-2": [
    [
      "7.2.1",
      "log<sub>2</sub> 8 = 4'tür.",
      false,
      "doğrusu: 2<sup>3</sup> = 8 olduğundan 3'tür."
    ],
    [
      "7.2.1",
      "log<sub>7</sub> 7 = 1'dir.",
      true
    ],
    [
      "7.2.1",
      "2<sup>x</sup> = 5 denklemini sağlayan bir x sayısı vardır.",
      true
    ],
    [
      "7.2.1",
      "log<sub>3</sub> 9 ile log<sub>9</sub> 3 birbirine eşittir.",
      false,
      "doğrusu: log<sub>3</sub> 9 = 2, log<sub>9</sub> 3 = 1/2."
    ],
    [
      "7.2.2",
      "log<sub>1</sub> 5 tanımsızdır.",
      true
    ],
    [
      "7.2.2",
      "log<sub>2</sub> 0 = 0'dır.",
      false,
      "doğrusu: 2'nin hiçbir kuvveti 0 olmaz; tanımsızdır."
    ],
    [
      "7.2.2",
      "Logaritmanın değeri negatif olabilir.",
      true
    ],
    [
      "7.2.2",
      "log<sub>−2</sub> 4 = 2'dir.",
      false,
      "doğrusu: Taban negatif olamaz; tanımsızdır."
    ],
    [
      "7.2.3",
      "ln e = 0'dır.",
      false,
      "doğrusu: ln e = 1; sıfır olan ln 1'dir."
    ],
    [
      "7.2.3",
      "log 10 000 = 4'tür.",
      true
    ],
    [
      "7.2.3",
      "e yaklaşık 2,7'dir.",
      true
    ],
    [
      "7.2.3",
      "log 0,001 = 3'tür.",
      false,
      "doğrusu: 0,001 = 10<sup>−3</sup>, değer −3'tür."
    ]
  ],
  "yks-log-3": [
    [
      "7.3.1",
      "y = log<sub>2</sub> x grafiği y eksenini (0, 1) noktasında keser.",
      false,
      "doğrusu: y eksenine değmez; düşey asimptotudur."
    ],
    [
      "7.3.1",
      "−log<sub>2</sub> x ile log<sub>1/2</sub> x aynı fonksiyondur.",
      true
    ],
    [
      "7.3.1",
      "y = log<sub>2</sub> (x − 1) grafiği x eksenini (2, 0) noktasında keser.",
      true
    ],
    [
      "7.3.1",
      "a > 1 ise log<sub>a</sub> x azalandır.",
      false,
      "doğrusu: a > 1 ise artandır."
    ]
  ],
  "yks-log-4": [
    [
      "7.4.1",
      "log<sub>2</sub> (8 + 8) = 3 + 3'tür.",
      false,
      "doğrusu: log<sub>2</sub> 16 = 4; toplam böyle ayrılmaz."
    ],
    [
      "7.4.1",
      "log<sub>2</sub> (8 · 4) = 3 + 2'dir.",
      true
    ],
    [
      "7.4.1",
      "log<sub>2</sub> 5 + log<sub>2</sub> 3 = log<sub>2</sub> 15'tir.",
      true
    ],
    [
      "7.4.1",
      "(log<sub>2</sub> 8)<sup>2</sup> ile log<sub>2</sub> 8<sup>2</sup> birbirine eşittir.",
      false,
      "doğrusu: Birincisi 9, ikincisi 6'dır."
    ],
    [
      "7.4.2",
      "log 8/log 2 ile log (8/2) birbirine eşittir.",
      false,
      "doğrusu: Birincisi 3, ikincisi log 4'tür."
    ],
    [
      "7.4.2",
      "log<sub>3</sub> 5 = ln 5/ln 3'tür.",
      true
    ],
    [
      "7.4.2",
      "Logaritmalar tanımlıysa log<sub>a</sub> b · log<sub>b</sub> c = log<sub>a</sub> c'dir.",
      true
    ],
    [
      "7.4.2",
      "log<sub>2</sub> 7 ile log<sub>7</sub> 2 birbirine eşittir.",
      false,
      "doğrusu: Çarpımları 1'dir; biri öbürünün tersidir."
    ],
    [
      "7.4.3",
      "1000 ile 10 000 arasındaki bir tam sayı 4 basamaklıdır.",
      true
    ],
    [
      "7.4.3",
      "log 7, 0 ile 1 arasındadır.",
      true
    ],
    [
      "7.4.3",
      "log<sub>1/2</sub> 3 &lt; log<sub>1/2</sub> 5'tir.",
      false,
      "doğrusu: Taban 1'den küçük; içi büyük olan küçüktür."
    ],
    [
      "7.4.3",
      "log<sub>2</sub> 7, log<sub>2</sub> 6'dan büyüktür.",
      true
    ]
  ],
  "yks-log-5": [
    [
      "7.5.1",
      "2<sup>x</sup> = −4 denkleminin çözümü x = −2'dir.",
      false,
      "doğrusu: 2<sup>x</sup> hiçbir zaman negatif olmaz; çözüm yoktur."
    ],
    [
      "7.5.1",
      "5<sup>x</sup> = 1 denkleminin çözümü x = 0'dır.",
      true
    ],
    [
      "7.5.1",
      "3<sup>x</sup> = −5 denkleminin gerçek sayı çözümü yoktur.",
      true
    ],
    [
      "7.5.1",
      "2<sup>x</sup> = 2<sup>5</sup> ise x = 5'tir.",
      true
    ],
    [
      "7.5.2",
      "Logaritmik denklemde bulunan kök, tanım şartıyla karşılaştırılır.",
      true
    ],
    [
      "7.5.2",
      "Büyüklüğü 6 olan depremin genliği, 3 olanınkinin 2 katıdır.",
      false,
      "doğrusu: 10<sup>3</sup> = 1000 katıdır."
    ],
    [
      "7.5.2",
      "log<sub>3</sub> x = −1 denkleminin çözümü x = 1/3'tür.",
      true
    ],
    [
      "7.5.2",
      "log<sub>2</sub> x = t alındığında negatif t değerleri atılır.",
      false,
      "doğrusu: t her gerçek sayı olabilir; şart x > 0'dır."
    ],
    [
      "7.5.3",
      "(1/3)<sup>x</sup> > (1/3)<sup>5</sup> ise x > 5'tir.",
      false,
      "doğrusu: Taban 1'den küçük, yön döner: x &lt; 5."
    ],
    [
      "7.5.3",
      "x = 0, log<sub>3</sub> (x + 1) &lt; 2 eşitsizliğini sağlar.",
      true
    ],
    [
      "7.5.3",
      "Taban 1'den büyükse logaritmalı eşitsizlikte yön korunur.",
      true
    ],
    [
      "7.5.3",
      "7<sup>x</sup> + 1 > 0 her gerçek x için doğrudur.",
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
