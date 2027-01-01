/* Küçük Kuzey – Yıldız Adası (taslak-kucuk-kuzey/1c, 3c); kucuk-kuzey.js gerekince yükler */
window.KK_KZ3 = function (A) {
  "use strict"; var EK = A.EK, BOLGE = [], GOREV = [], rnd = A.rnd, rs = A.rs, karis = A.karis, SER = A.SER, topla = A.topla, kutu = A.kutu, buz = A.buz, adim = A.adim, adimS = A.adimS, islem = A.islem, ekle = A.ekle, st = A.st, saatSvg = A.saatSvg, pizzaSvg = A.pizzaSvg, elips = A.elips, kare = A.kare, yazi = A.yazi, yildizYol = A.yildizYol, P = A.P, EL = A.EL, svgKuzey = A.svgKuzey, kuleSvg = A.kuleSvg, arada = A.arada, yerBul = A.yerBul;

  // ==== 3. ada: Yıldız Adası (büyük sayılar, çarpma-bölme, saat-para-kesir karışık, çok adımlı problemler). Hata hakkı yok. ====
  // Sınır (MEB 3. sınıf): sonuçlar 999'u geçmez; en çok üç basamaklı × tek basamaklı, iki basamaklı ÷ tek basamaklı.
  BOLGE.push(
    { ad: "Kuyruklu Yıldız", islem: "Büyük sayılar", isaret: "±", renk: "#2b7cc4", gok: ["#0c1440", "#3a5fa8"], dag: ["#22377a", "#2f4b92"], yer: "#4d5f9a", ust: "#dbe8ff", su: "#18285f", gece: true },
    { ad: "Halkalı Gezegen", islem: "Çarpma ve bölme", isaret: "×", renk: "#c9822a", gok: ["#2a1244", "#9a4f6b"], dag: ["#4b2560", "#6b3768"], yer: "#a4673f", ust: "#ffe1b0", su: "#3a1c50", gece: true },
    { ad: "Ay Bahçesi", islem: "Saat, para, kesir", isaret: "☾", renk: "#2f9a84", gok: ["#07283a", "#3c8c8c"], dag: ["#14485a", "#1f6068"], yer: "#8f97a8", ust: "#f2f5fb", su: "#0d3346", gece: true },
    { ad: "Gözlemevi Yolu", islem: "Zor problemler", isaret: "?", renk: "#8a4bc0", gok: ["#120a30", "#5a3a92"], dag: ["#2a1c5c", "#3d2b78"], yer: "#5a4b86", ust: "#e9dcff", su: "#1c1244", gece: true }
  );
  function ytop(bas, br, yon, n, baslik, anlat) { return topla({ tur: "yildiz", bas: bas, birim: br, yon: yon, hedef: n, yaz: String, resim: function () { return '<span class="kz-ys">★</span>'; }, baslik: baslik || bas + " → " + (bas + yon * br * n), anlat: anlat }); }
  // l: doğru dizi, kay: yanlışların uzaklıkları, kural(a,i): "a … = b" açıklaması
  function dizi(soru, l, kay, kural) {
    function y(a, b) { var v, n = 0; do { v = b + rs(kay) * rs([-1, 1]); } while ((v <= 0 || v > 999 || l.indexOf(v) >= 0) && n++ < 30); return v; }
    return buz(soru, l, [y, y, y], function (once) { return once === null ? "İlk sayı " + l[0] + "." : kural(once, l.indexOf(once)) + " = " + l[l.indexOf(once) + 1]; });
  }
  function adimla(b, ad, n) { var l = [b]; while (l.length < (n || 5)) l.push(ad(l[l.length - 1], l.length - 1)); return l; }
  function rak(x, k) { return Math.floor(x / k) % 10; }
  var OYKU = [
    [function () { var g = rnd(3, 6), s = rs([20, 25, 30, 35]), t = g * s, k = t + rnd(4, 19) * 10; return kutu("Kitap " + k + " sayfa. Kuzey " + g + " gün, her gün " + s + " sayfa okudu. Kaç sayfa kaldı?", [islem(g, "×", s, [t - s, t + s], g + " kez " + s + "."), islem(k, "−", t, [k - t + 10, k - t - 10], "Okunanları çıkar.")]); },
      function () { var b = rnd(3, 6), k = rnd(12, 28), t = b * k, y = rnd(Math.floor(t / 3), t - 8); return kutu("Rokette " + b + " bölme, her bölmede " + k + " koltuk var. " + y + " yolcu bindi. Kaç koltuk boş?", [islem(b, "×", k, [t - k, t + 10, b + k], "Önce bütün koltuklar."), islem(t, "−", y, [t - y + 10, t + y], "Dolu koltukları çıkar.")]); }],
    [function () { var n = rs([3, 4, 6]), q = rnd(12, Math.floor(96 / n)), d = rnd(2, n - 1), t = n * q; return kutu(t + " yıldız " + n + " kavanoza eşit kondu. " + d + " kavanoz dolusu yıldız kaç tanedir?", [islem(t, "÷", n, [q + 1, q - 2, q + 10], "Önce bir kavanoz."), islem(d, "×", q, [d * q + q, d * q - 10, d + q], d + " tane " + q + ".")]); },
      function () { var a = rnd(26, 88), k = rs([2, 3]); return kutu("Kuzey dün " + a + " adım, bugün dünün " + k + " katı adım attı. İki günde kaç adım attı?", [islem(a, "×", k, [a + k, a * k - 10, a * k + 10], "Önce bugünü bul."), islem(a, "+", a * k, [a * k, a * k + a + 10, a * k + a - 10], "Dün ve bugünü topla.")]); }],
    [function () { var a = rnd(2, 4), x = rs([45, 55, 65, 85]), b = rnd(2, 4), y = rs([15, 25, 35]), s = a * x, t = b * y, c = s + t, v = Math.ceil((c + 5) / 100) * 100; return kutu(a + " bilet " + x + "'er lira, " + b + " simit " + y + "'er lira. " + v + " lira verdin. Para üstü kaç lira?", [islem(a, "×", x, [s + x, s - 10], "Önce biletler."), islem(b, "×", y, [t + y, t - 10], "Şimdi simitler."), islem(s, "+", t, [c + 10, c - 10, c + 100], "Hepsi kaç lira?"), islem(v, "−", c, [v - c + 10, v - c + 100, v - s], "Verdiğinden harcananı çıkar.")]); },
      function () { var e, f, k; do { e = rnd(125, 340); f = rnd(28, 96); } while (e % 10 >= f % 10); k = e - f; return kutu("Ece'nin " + e + " pulu var. Can'ın pulu ondan " + f + " eksik. İkisinin toplam kaç pulu var?", [islem(e, "−", f, [k + 10, e + f], "Önce Can'ın pulları."), islem(e, "+", k, [e + k + 10, e + k - 10, e + f], "İkisini topla.")]); },
      function () { var k = rs([4, 6, 8]), q = rnd(11, Math.floor(96 / k)), f = rnd(3, 7); return kutu(k * q + " çocuk " + SER[k] + " kişilik takımlara ayrıldı. Her takıma " + f + " fener verildi. Kaç fener gerekti?", [islem(k * q, "÷", k, [q + 1, q - 1, k], "Önce kaç takım var?"), islem(q, "×", f, [q * f + f, q * f - 10, q + f], q + " takım, her birine " + f + ".")]); }]
  ];
  GOREV.push(
    function (z) { // büyük sayılar
      var n = rnd(4, 6), a, t, b, e, x, y, r;
      if (z === 0) { a = rnd(1, 7) * 100 + rnd(7, 9) * 10 + rnd(0, 9); t = ytop(a, 10, 1, n, 0, "Her yıldız 10 değerinde. " + a + " sayısını " + (a + 10 * n) + " yap, sonra kapıya git!"); x = rnd(105, 320); b = dizi("Her adımda 30 ekle!", adimla(x, function (v) { return v + 30; }), [10, 20], function (v) { return v + " + 30"; }); }
      else if (z === 1) { a = rnd(1, 6) * 100 + rs([25, 50, 75]); t = ytop(a, 25, 1, n, 0, "Her yıldız 25 değerinde. " + a + " sayısını " + (a + 25 * n) + " yap, sonra kapıya git!"); x = rnd(440, 900); b = dizi("Her adımda 45 çıkar!", adimla(x, function (v) { return v - 45; }), [10, 1, 5], function (v) { return v + " − 45"; }); }
      else { a = rnd(12, 19) * 50; t = ytop(a, 50, -1, n, 0, "Roketin yakıtı " + a + ". Her yıldız 50 yakıt harcatır. Yakıt tam " + (a - 50 * n) + " olunca kapıya git!"); var ad = rs([115, 125, 135]); x = rnd(110, 390); b = dizi("Her adımda " + ad + " ekle!", adimla(x, function (v) { return v + ad; }), [10, 100, 20], function (v) { return v + " + " + ad; }); }
      if (z === 0) { do { x = rnd(126, 579); y = rnd(117, 389); } while (x % 10 + y % 10 < 11 || rak(x, 10) + rak(y, 10) < 10 || x + y > 980); r = x + y; var o = 1 + rak(x, 10) + rak(y, 10);
        e = kutu(x + " + " + y, [islem(x % 10, "+", y % 10, [x % 10 + y % 10 - 10], "Birlikleri topla.", "Birlikler: "), adim("Onluklar: elde 1 + " + rak(x, 10) + " + " + rak(y, 10) + " = ?", o, [o - 1, o - 10], "Elde 1 onluğu da ekle."), islem(x, "+", y, [r - 10, r - 100, r + 10], "Bu kez 1 yüzlük de elde var.")]); }
      else if (z === 1) { do { x = rnd(311, 960); y = rnd(125, 689); } while (x - y < 105 || x % 10 >= y % 10 || rak(x, 10) < 1 || rak(x, 10) - 1 >= rak(y, 10)); r = x - y; var p = rak(x, 10) + 9;
        e = kutu(x + " − " + y, [islem(x % 10 + 10, "−", y % 10, [y % 10 - x % 10, x % 10 + 11 - y % 10], "1 onluk bozulunca 10 birlik gelir.", "1 onluk boz: "), islem(p, "−", rak(y, 10), [p + 1 - rak(y, 10), Math.abs(p - 10 - rak(y, 10))], "1 onluk az, 1 yüzlük bozulunca 10 onluk çok.", "1 yüzlük boz, onluklar: "), islem(x, "−", y, [r + 100, r + 10, r + 110], "Bozduğun yüzlüğü unutma.")]); }
      else { x = rnd(215, 480); y = rnd(126, 390); var v = rnd(105, 290); r = x + y; e = kutu("Gökte " + x + " beyaz, " + y + " mavi yıldız vardı. " + v + " tanesi kaydı. Kaç yıldız kaldı?", [islem(x, "+", y, [r - 10, r + 10, r - 100], "Önce hepsi."), islem(r, "−", v, [r - v + 10, r - v + 100, r - v - 10], "Kayanları çıkar.")]); }
      var l = [t, b, e];
      if (z === 1) { do { x = rnd(310, 890); y = rnd(125, 480); } while (x - y < 60); r = x - y; l.push(kutu("Bir gezegende " + x + ", öbüründe " + y + " krater var. Fark kaç?", [islem(x, "−", y, [r + 10, r + 100, r - 10], "Büyükten küçüğü çıkar.")])); }
      if (z === 2) { y = rnd(115, 360); x = rnd(y + 130, 900); r = x - y; l.push(kutu("Hangi sayıya " + y + " eklersek " + x + " olur?", [islem(x, "−", y, [r + 10, r + 100, r - 10], "Geri git: " + x + " sayısından " + y + " çıkar.")])); }
      return l;
    },
    function (z) { // çarpma ve bölme
      var n = rnd(4, 6), k = rs([[11, 12, 15], [25, 30, 35, 40], [12, 14, 16, 18]][z]), t, b, e, x, y, l;
      t = z < 2 ? ytop(0, k, 1, n, 0, "Her yıldız " + k + " değerinde. " + n * k + " sayısının içinde kaç tane " + k + " var? O kadar topla!") : ytop((n + 2) * k, k, -1, n, 0, "Sandıkta " + (n + 2) * k + " yıldız tozu var. Her yıldız " + k + " toz götürür. Geriye " + 2 * k + " toz kalınca kapıya git!");
      if (z === 0) { x = rs([6, 7, 8, 9]); y = rnd(5, 9); b = dizi(x * y + " sayısından başla, " + SER[x] + " say!", adimla(x * y, function (v) { return v + x; }), [1, 2], function (v) { return v + " + " + x; }); }
      else if (z === 1) { b = dizi("Her adımda 2 katını al!", adimla(rs([3, 5, 6, 7, 9, 11, 12, 15]), function (v) { return 2 * v; }), [2, 10], function (v) { return "2 × " + v; }); }
      else { x = rs([3, 5, 6, 7, 9, 15, 20, 25]); b = dizi("Her adımda yarısını al!", adimla(x, function (v) { return 2 * v; }).reverse(), [2, 10, 5], function (v) { return v + " ÷ 2"; }); }
      if (z === 0) { do { x = rnd(13, 48); } while (x % 10 < 2); y = rnd(3, 6); var o = Math.floor(x / 10) * 10, u = x % 10; e = kutu(x + " × " + y, [islem(o, "×", y, [o * y / 10, o * y + 10], "Onlukları " + y + " kez topla."), islem(u, "×", y, [u * y + y, u + y], "Şimdi birlikler."), islem(o * y, "+", u * y, [o * y + u, x * y + 10, x * y - 10], "İki parçayı topla.")]); }
      else if (z === 1) { x = rs([3, 4, 5, 6]); y = rnd(12, Math.min(19, Math.floor(99 / x))); var d = y - 10; e = kutu(x * y + " ÷ " + x, [islem(10 * x, "÷", x, [x, 1], "10 tane " + x + " eder.", x * y + " = " + 10 * x + " + " + d * x + ".  "), islem(d * x, "÷", x, [d + 1, d - 1, x], x + " × ? = " + d * x), islem(10, "+", d, [10 * d, y + 10, d], "İki parçayı topla.")]); }
      else { x = rnd(112, 245); y = rs([2, 3, 4]); var g = x % 100; e = kutu(x + " × " + y, [islem(x - g, "×", y, [(x - g) * y / 10, (x - g) * y + 100], "Yüzlükler."), islem(g, "×", y, [g * y + 10, g * y - 10, g + y], "Kalan " + g + "."), islem((x - g) * y, "+", g * y, [x * y + 10, x * y - 10, x * y - 100], "İki parçayı topla.")]); }
      l = [t, b, e];
      if (z === 1) { x = rnd(4, 8); y = rnd(12, 24); l.push(kutu("Gezegenin " + x + " halkası var, her halkada " + y + " taş dönüyor. Kaç taş var?", [islem(x, "×", y, [x * y - y, x * y + 10, x + y], x + " tane " + y + ".")])); }
      if (z === 2) { x = rs([4, 5, 6, 7, 8]); y = rnd(8, Math.floor(90 / x)); var kl = rnd(1, x - 1), s = x * y + kl; l.push(kutu(s + " yıldızı " + x + " kavanoza eşit paylaştır. Kaç tane artar?", [adim("Her kavanoza kaç yıldız düşer?", y, [y + 1, y - 1, x], x + " × ? sayısı " + s + " sayısını geçmesin."), islem(x, "×", y, [x * y + x, x * y - x, x + y], "Dağıtılanları bul."), islem(s, "−", x * y, [0, x, y], "Kalan, bölenden küçük olmalı.")])); }
      return l;
    },
    function (z) { // saat, para, kesir
      var t, b, e, l, n = rnd(4, 6), a, x, y, q, m;
      if (z === 0) { a = rnd(1, 9) * 60 + rs([5, 10, 20, 25, 35, 40]); t = topla({ tur: "dakika", bas: a, birim: 15, yon: 1, hedef: n, yaz: st, resim: saatSvg, baslik: st(a) + " → " + st(a + 15 * n), anlat: "Saat " + st(a) + ". Ay treni saat " + st(a + 15 * n) + " olunca kalkıyor. Her kum saati 15 dakika. Tam vaktine getir!" }); }
      else if (z === 1) { y = 500; a = y - 50 * n; t = topla({ tur: "para", bas: a, birim: 50, yon: 1, hedef: n, yaz: function (v) { return v + " lira"; }, resim: function (v) { return '<span class="kz-bp">' + v + " ₺</span>"; }, baslik: a + " → " + y + " lira", anlat: "Teleskop " + a + " lira. Kasaya 500 lira verdin. Para üstünü 50'şer 50'şer say, 500 olunca kapıya git!" }); var a0 = rs([300, 400, 500]); if (a0 - 50 * n > 0) { t.bas = a0 - 50 * n; t.baslik = t.bas + " → " + a0 + " lira"; t.anlat = "Teleskop " + t.bas + " lira. Kasaya " + a0 + " lira verdin. Para üstünü 50'şer 50'şer say, " + a0 + " olunca kapıya git!"; } }
      else { q = rs([8, 9, 10]); a = rnd(n + 1, q - 1); t = topla({ tur: "dilim", bas: a, birim: 1, yon: -1, hedef: n, yaz: function (v) { return v + "/" + q; }, resim: function (v) { return pizzaSvg(v, q); }, baslik: a + "/" + q + " → " + (a - n) + "/" + q, anlat: "Ay pizzasının " + a + "/" + q + " kadarı duruyor. Aldığın her dilim 1/" + q + " azaltır. Geriye " + (a - n) + "/" + q + " kalınca kapıya git!" }); }
      if (z === 0) { x = rs([35, 45, 55]); b = dizi("Cebinden her adımda " + x + " lira harca!", adimla(rnd(50, 99) * 5, function (v) { return v - x; }), [10, 5], function (v) { return v + " − " + x; }); }
      else { var ad = z === 1 ? -25 : 35, s0 = rnd(3, 10) * 60 + rnd(0, 11) * 5, d = adimla(s0, function (v) { return v + ad; }), dy = d.map(st); var yy = function (p, w) { var i = dy.indexOf(w); return st(d[i] + rs([60, 10, -10])); };
        b = buz(st(s0) + " saatinden başla, 35 dakika ilerle!", dy, [yy, yy, yy], function (o) { return o === null ? "İlk saat " + dy[0] + "." : o + " + 35 dakika = " + dy[dy.indexOf(o) + 1]; });
        if (z === 1) { b.baslik = st(s0) + " saatinden başla, 25 dakika geri git!"; b.ipucu = function (o) { return o === null ? "İlk saat " + dy[0] + "." : o + " − 25 dakika = " + dy[dy.indexOf(o) + 1]; }; } }
      if (z === 0) { q = rs([3, 4, 5]); x = rnd(12, Math.floor(98 / q)); y = rnd(2, q - 1); m = q * x; e = kutu(m + " liran var, " + y + "/" + q + " kadarını harcadın. Kaç liran kaldı?", [islem(m, "÷", q, [x + 1, x - 1, x + 10], q + " eşit parçaya böl.", "1/" + q + " kadarı: "), islem(y, "×", x, [y * x + 10, y * x - 10, y + x], "Ondan " + y + " tane.", y + "/" + q + " kadarı: "), islem(m, "−", y * x, [m - y * x + 10, y * x, m - x], "Harcadığını çıkar.")]); }
      else if (z === 1) { a = rnd(6, 10) * 60 + rs([25, 35, 40, 45, 50]); x = rs([25, 30, 35, 40, 45]); e = kutu("Roket saat " + st(a) + " olunca kalktı, 1 saat " + x + " dakika uçtu. Kaçta indi?", [adimS(st(a) + " + 1 saat = ?", st(a + 60), [st(a + 120), st(a + 10), st(a)], "Saat 1 artar, dakika değişmez."), ekle(a + 60, x)]); }
      else { a = rnd(6, 9) * 60; x = rs([10, 15, 20, 25]); y = rs([70, 75, 80, 85, 95]); e = kutu("Gözlem " + st(a - x) + " ile " + st(a + y) + " arasında sürdü. Kaç dakika sürdü?", [adim(st(a - x) + " → " + st(a) + " kaç dakika?", x, [60 - x, x + 10, x + 5], "Tam saate kaç dakika var?"), adim(st(a) + " → " + st(a + y) + " kaç dakika?", y, [y - 60, y + 40, y + 60], "1 saat 60 dakikadır."), islem(x, "+", y, [x + y - 10, x + y + 10, y - x], "İki parçayı topla.")]); }
      l = [t, b, e];
      if (z === 1) { x = rnd(3, 9); y = rs([7, 24]); l.push(kutu(y === 24 ? "Ay gezisi " + x + " gün sürdü. 1 gün 24 saat. Kaç saat sürdü?" : "Ay üssünde " + x + " hafta kaldık. 1 hafta 7 gün. Kaç gün kaldık?", [islem(x, "×", y, [x * y - y, x * y + y, x + y], x + " kez " + y + ".")])); }
      if (z === 2) { x = rnd(2, 4); y = rnd(21, 48) * 5; m = Math.ceil((x * y + 5) / 100) * 100; l.push(kutu("Tanesi " + y + " lira olan maketten " + x + " tane aldın, " + m + " lira verdin. Para üstü kaç lira?", [islem(x, "×", y, [x * y + 10, x * y - 10, x * y - y], x + " tane " + y + "."), islem(m, "−", x * y, [m - x * y + 10, m - x * y + 100, m - y], "Verdiğinden harcananı çıkar.")])); }
      return l;
    },
    function (z) { // zor problemler
      var n = rnd(4, 6), x = rnd(3, 5), y, t, b, s;
      if (z === 0) { y = rs([15, 25, 35]); s = x * y; t = ytop(s, 10, 1, n, x + " × " + y + " + " + 10 * n, x + " sandıkta " + y + "'er yıldız vardı, hepsi sende. Topladığın her yıldız 10 değerinde. Üstüne " + 10 * n + " ekle!"); s = rnd(2, 20); var k = rnd(3, 6); b = dizi("Eklenen sayı her adımda 1 artıyor: +" + k + ", +" + (k + 1) + ", +" + (k + 2) + "…", adimla(s, function (v, i) { return v + k + i; }), [1, 2], function (v, i) { return v + " + " + (k + i); }); }
      else if (z === 1) { x = rnd(5, 8); y = 50; s = x * y; t = ytop(s, 20, -1, n, x + " × 50 − " + 20 * n, x + " tüpte 50'şer yakıt vardı, hepsi depoda. Her yıldız 20 yakıt harcatır. " + 20 * n + " yakıt harca!"); b = dizi("Sırayla 20 ekle, 5 çıkar!", adimla(rnd(21, 160), function (v, i) { return i % 2 ? v - 5 : v + 20; }), [10, 1, 2], function (v, i) { return v + (i % 2 ? " − 5" : " + 20"); }); }
      else { x = rs([3, 4, 6]); y = rnd(12, Math.floor(96 / x)); t = ytop(y, 15, 1, n, x * y + " ÷ " + x + " + " + 15 * n, x * y + " yıldızı " + x + " arkadaş paylaştı, payın sende. Topladığın her yıldız 15 değerinde. Üstüne " + 15 * n + " ekle!"); b = dizi("2 katını al, 1 ekle!", adimla(rnd(3, 12), function (v) { return 2 * v + 1; }), [1, 2, 10], function (v) { return "2 × " + v + " + 1"; }); }
      var o = karis(OYKU[z]), l = [t, b, o[0]()]; if (z) { l.push(OYKU[z === 2 ? rs([1, 2]) : rs([0, 1])][rnd(0, 1)]()); } return l;
    }
  );

  // ==== Yıldız Adası çizimleri: yıldız, süsler, gökyüzü, harita, araçlar, yıldız merdiveni sahnesi ====
  EK.esya = function (c, g, x, y) { yildizYol(c, x, y, 24); c.lineJoin = "round"; c.fillStyle = g.yon < 0 ? "#9fd8ff" : "#ffd23f"; c.strokeStyle = g.yon < 0 ? "#2f7fb5" : "#d98a12"; c.lineWidth = 4; c.stroke(); c.fill(); yazi(c, String(g.birim), x, y + 2, 15, "#2a1c00", "rgba(255,255,255,.75)"); };
  EK.dekor = function (c, b, x, y, n) {
    if (b === 8) { [[-10, 15, "#8fd0ff"], [0, 27, "#e2f4ff"], [10, 18, "#6fb0f0"]].forEach(function (q) { c.fillStyle = q[2]; c.beginPath(); c.moveTo(x + q[0] - 6, y); c.lineTo(x + q[0], y - q[1]); c.lineTo(x + q[0] + 6, y); c.closePath(); c.fill(); }); yildizYol(c, x, y - 36, 7); c.fillStyle = "#ffe27a"; c.fill(); }
    else if (b === 9) { c.fillStyle = "#6b4a2e"; c.fillRect(x - 2, y - 22, 4, 22); elips(c, x, y - 32, 12, 12, n % 2 ? "#e8b04b" : "#d86f6f"); c.strokeStyle = "#ffe9c0"; c.lineWidth = 3.5; c.beginPath(); c.ellipse(x, y - 32, 20, 5, -0.3, -0.35, 3.5); c.stroke(); }
    else if (b === 10) { if (n % 2) { elips(c, x, y + 1, 19, 5, "#b9c0cf"); elips(c, x, y + 2, 13, 3, "#98a0b2"); } else { c.strokeStyle = "#3fa37c"; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 6, y - 14, x, y - 24); c.stroke(); for (var i = 0; i < 5; i++) elips(c, x + Math.cos(i * 1.257) * 7, y - 28 + Math.sin(i * 1.257) * 7, 5, 5, "#b8f0dc"); elips(c, x, y - 28, 4, 4, "#ffe27a"); } }
    else { c.strokeStyle = "#3a2c62"; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x, y - 20); c.lineTo(x + 11, y); c.moveTo(x, y - 20); c.lineTo(x, y); c.stroke(); c.save(); c.translate(x, y - 25); c.rotate(-0.6); kare(c, -15, -5, 32, 11, 3); c.fillStyle = "#e8b04b"; c.fill(); kare(c, 15, -7, 6, 15, 2); c.fillStyle = "#fff0c8"; c.fill(); c.restore(); }
  };
  EK.gok = function (c, b, gw, z) { // gökteki büyük süs
    var x = gw - 66, y = 62; c.save();
    if (b === 8) { var gr = c.createLinearGradient(x, y, x - 120, y - 34); gr.addColorStop(0, "rgba(200,235,255,.8)"); gr.addColorStop(1, "rgba(200,235,255,0)"); c.fillStyle = gr; c.beginPath(); c.moveTo(x + 4, y + 13); c.lineTo(x - 130, y - 44); c.lineTo(x - 4, y - 13); c.closePath(); c.fill(); elips(c, x, y, 15, 15, "#eaf8ff"); }
    else if (b === 9) { elips(c, x, y, 30, 30, "#e8a04b"); elips(c, x - 8, y - 9, 11, 7, "rgba(255,230,180,.5)"); c.strokeStyle = "#ffe3b0"; c.lineWidth = 6; c.beginPath(); c.ellipse(x, y, 50, 12, -0.3, -0.45, 3.6); c.stroke(); }
    else if (b === 10) { c.beginPath(); c.arc(x, y, 30, 0.5, 5.2); c.quadraticCurveTo(x - 14, y + 2, x + 26, y + 15); c.closePath(); c.fillStyle = "#fff3c4"; c.fill(); }
    else { c.translate(x - 10, y); c.rotate(z * 0.05); for (var i = 0; i < 46; i++) { var r = 4 + i * 1, a = i * 0.42; elips(c, Math.cos(a) * r, Math.sin(a) * r * 0.7, 2.2, 2.2, i % 3 ? "rgba(225,190,255,.75)" : "#fff"); elips(c, -Math.cos(a) * r, -Math.sin(a) * r * 0.7, 2, 2, "rgba(150,200,255,.7)"); } }
    c.restore();
  };
  function yz(x, y, r, f) { var d = "", i; for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * q).toFixed(1) + " " + (y + Math.sin(a) * q).toFixed(1); } return P(d + "Z", f); }
  function kaya(x, y, r, h, u, a) { return P("M" + (x - r) + " " + y + "Q" + (x - r * 0.8) + " " + (y + h * 0.55) + " " + (x - r * 0.34) + " " + (y + h * 0.62) + "L" + (x - r * 0.05) + " " + (y + h) + "L" + (x + r * 0.3) + " " + (y + h * 0.66) + "Q" + (x + r * 0.84) + " " + (y + h * 0.5) + " " + (x + r) + " " + y + "Z", a) + EL(x, y, r, Math.max(5, r * 0.2), u); }
  function gezegen(x, y, r, f, h) { return EL(x, y, r, r, f) + EL(x - r * 0.3, y - r * 0.35, r * 0.34, r * 0.22, "#fff", ' opacity=".35"') + (h ? '<path d="M' + (x - r * 1.05) + " " + (y + r * 0.3) + "A" + r * 1.75 + " " + r * 0.45 + " -16 1 0 " + (x + r * 0.95) + " " + (y - r * 0.28) + '" stroke="' + h + '" stroke-width="' + r * 0.2 + '" fill="none" stroke-linecap="round"/>' : ""); }
  function gozSvg(x, y, acik) { // gözlemevi, tabanı (x,y)
    return '<g transform="translate(' + x + " " + y + ')">' + P("M-27 0V-24H27V0Z", "#f1ecff") + P("M-30-22A30 30 0 0 1 30-22Z", "#7a5fd0") + P(acik ? "M4-23V-52Q16-48 22-38L13-23Z" : "M2-23V-52Q7-51 11-49L8-23Z", acik ? "#ffe27a" : "#2a1c5c") + (acik ? '<g transform="translate(9 -32) rotate(-38)"><rect x="-8" y="-5" width="34" height="10" rx="2" fill="#e8b04b"/><rect x="24" y="-7" width="6" height="14" rx="2" fill="#fff0c8"/></g>' : "") + '<rect x="-31" y="-26" width="62" height="6" rx="3" fill="#5b459f"/>' + P("M-6 0V-10a6 6 0 0 1 12 0V0Z", "#5b459f") + '<rect x="-21" y="-16" width="8" height="8" rx="2" fill="#ffe27a"/><rect x="13" y="-16" width="8" height="8" rx="2" fill="#ffe27a"/></g>';
  }
  // Küçük Kuzey takımyıldızı: dört bölge bitince görünür
  var TY = [[290, 34], [306, 44], [318, 52], [306, 58], [316, 84], [304, 108], [278, 108], [264, 84], [274, 58], [276, 42]];
  function takim() { return '<g class="kz-par"><path d="M' + TY.map(function (p) { return p.join(" "); }).join("L") + 'Z" fill="rgba(160,200,255,.14)" stroke="#bfe0ff" stroke-width="1.6"/><path d="M274 60Q290 68 306 60M276 62l-16 14" stroke="#ff8d92" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + TY.map(function (p) { return yz(p[0], p[1], 5, "#fff6c0"); }).join("") + EL(296, 46, 1.8, 1.8, "#fff") + "</g>"; }
  EK.manzara = function (n) {
    var s = gezegen(52, 250, 27, "#e08a4b", "#ffe3b0") + gezegen(326, 212, 15, "#58a8a8") + P("M70 52a26 26 0 1 0 20 42a22 22 0 1 1-20-42Z", "#fff3c4") + '<path d="M196 30l-62-16 60 24z" fill="#cfeaff" opacity=".55"/>' + EL(197, 34, 5, 5, "#fff");
    [[250, 148], [24, 330], [338, 300], [330, 420], [30, 470]].forEach(function (p, i) { s += yz(p[0], p[1], 4 + i % 3, "#fff6c0"); });
    s += EL(60, 604, 120, 22, "#8f7cc4", ' opacity=".35"') + EL(290, 602, 120, 24, "#a78fd8", ' opacity=".35"');
    s += kaya(250, 334, 84, 50, "#d9c8fa", "#5a4491") + kaya(240, 286, 30, 26, "#d9c8fa", "#5a4491") + kaya(196, 240, 28, 24, "#d9c8fa", "#5a4491") + kaya(180, 178, 62, 36, "#e9dcff", "#6b53a8");
    s += kaya(134, 400, 104, 52, "#eef1f8", "#7f879b") + EL(104, 412, 11, 3.5, "#c3c9d8") + EL(170, 389, 9, 3, "#c3c9d8") + EL(212, 405, 7, 2.5, "#c3c9d8");
    s += kaya(230, 484, 108, 52, "#ffdda6", "#a8623a") + gezegen(266, 458, 8, "#d86f6f", "#fff0cc") + gezegen(192, 464, 7, "#58a8a8", "#fff0cc");
    s += kaya(134, 566, 118, 42, "#dcebff", "#49609f") + P("M96 556l6-18 6 18zM104 557l5-12 5 12z", "#8fd0ff") + P("M168 556l6-20 6 20z", "#9fdcff") + yz(174, 530, 5, "#ffe27a");
    return s + (n === 4 ? takim() : "") + gozSvg(180, 176, n === 4);
  };
  EK.arac = function (i) {
    if (i === 2) return "<g>" + P("M-6-12L-74 12-58-2-82-6Z", "#bfe6ff", ' opacity=".75"') + EL(0, 0, 25, 15, "#8fd0ff") + EL(0, -5, 18, 8, "#eaf8ff") + "</g>";
    if (i === 5) return "<g>" + P("M-7 12L0 34 7 12Z", "#ffb02e", ' class="kz-kanat"') + P("M-15 12L-25 20V0L-13-14ZM15 12L25 20V0L13-14Z", "#e2383f") + P("M0-66Q-20-44-16 12H16Q20-44 0-66Z", "#f3f5ff") + P("M0-66Q-9-56-13-42H13Q9-56 0-66Z", "#e2383f") + '<circle cy="-20" r="13" fill="#9fdcff" stroke="#5b6cb4" stroke-width="3"/></g>';
    return '<g><path d="M-34-26Q-28 16 6 14 38 10 36-28 26-2 2-2-22-4-34-26Z" fill="#fff3c4" stroke="#e8c04b" stroke-width="2"/>' + yz(-34, -32, 5, "#ffd23f") + yz(36, -34, 5, "#ffd23f") + "</g>";
  };

  // Saat kulesi çalar, yıldızlar merdiven olur, Kuzey yüzen adaya çıkar
  var BAS = [[150, 524], [206, 494], [256, 456], [290, 412], [258, 368], [204, 336], [156, 300], [166, 252], [212, 220]];
  var AD3 = [[0, 112, 560], [6.6, 112, 560]].concat(BAS.map(function (p, i) { return [7.1 + i * 0.46, p[0], p[1]]; }), [[11.3, 262, 200], [12.6, 262, 200]]);
  function sahne3Svg() {
    var s = '<svg class="kz-harita" viewBox="0 0 360 610" role="img" aria-label="Yıldızlardan merdiven oluyor, Kuzey Yıldız Adası\'na çıkıyor"><defs><linearGradient id="kzs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0f2e"/><stop offset=".8" stop-color="#5a4a98"/><stop offset="1" stop-color="#a8649a"/></linearGradient></defs><rect width="360" height="610" fill="url(#kzs)"/>', i;
    for (i = 0; i < 50; i++) s += '<circle cx="' + (i * 83 % 356) + '" cy="' + (i * 61 % 470) + '" r="' + (0.8 + i % 3 * 0.5) + '" fill="#fff" opacity="' + (0.4 + i % 4 * 0.15) + '"/>';
    s += gezegen(60, 120, 24, "#e08a4b", "#ffe3b0") + '<g data-s="ada3" opacity="0">' + kaya(288, 202, 64, 62, "#e9dcff", "#6b53a8") + gozSvg(296, 196, false) + yz(248, 190, 5, "#ffd23f") + yz(340, 192, 5, "#ffd23f") + "</g><g>" + [[250, 210, 52], [330, 200, 50], [292, 170, 46], [280, 246, 50], [320, 148, 38]].map(function (p, i) { return '<g data-b="' + i + '">' + EL(p[0], p[1], p[2], p[2] * 0.38, "#c9c3ec", ' opacity=".85"') + "</g>"; }).join("") + "</g>";
    s += P("M-10 610V566Q70 530 190 572L230 610Z", "#3d2f70") + EL(86, 566, 92, 13, "#cfc3ee");
    for (i = 0; i < 3; i++) s += '<circle data-h="' + i + '" cx="62" cy="494" fill="none" stroke="#ffe27a" stroke-width="3" opacity="0"/>';
    s += '<g transform="translate(62 564) scale(1.6)">' + kuleSvg(0, 0, true) + "</g>";
    s += BAS.map(function (p, i) { return '<g data-t="' + i + '" opacity="0">' + EL(0, 0, 21, 8, "#ffe27a", ' opacity=".3"') + yz(0, 0, 15, "#ffd23f") + "</g>"; }).join("");
    return s + '<g data-s="kuzey">' + svgKuzey() + '</g><g id="kzf"></g></svg>';
  }
  function sahne3Kare(t) {
    function q(a) { return document.querySelector('#kkz [data-s="' + a + '"]'); }
    var y = yerBul(AD3, t, 26), k = 1.25 - 0.4 * arada(t, 7, 11);
    q("kuzey").setAttribute("transform", "translate(" + y[0].toFixed(1) + " " + (y[1] - (t > 7 && t < 11 ? 4 : 0)).toFixed(1) + ") scale(" + k.toFixed(2) + ")");
    document.querySelectorAll("#kkz [data-h]").forEach(function (e, i) { var u = (t - 0.3 - i * 0.75) / 1.3; e.setAttribute("r", Math.max(0, u * 130).toFixed(1)); e.setAttribute("opacity", u > 0 && u < 1 ? 1 - u : 0); });
    document.querySelectorAll("#kkz [data-t]").forEach(function (e, i) { var p = BAS[i], v = arada(t, 2.6 + i * 0.25, 3.5 + i * 0.25); e.setAttribute("opacity", Math.min(1, v * 2)); e.setAttribute("transform", "translate(" + (p[0] + 150 * (1 - v)).toFixed(1) + " " + (p[1] - 330 * (1 - v)).toFixed(1) + ") rotate(" + (200 * (1 - v)).toFixed(0) + ")"); });
    var sis = arada(t, 5, 6.6); q("ada3").setAttribute("opacity", arada(t, 4.9, 6));
    document.querySelectorAll("#kkz [data-b]").forEach(function (g, i) { g.setAttribute("transform", "translate(" + ((i % 2 ? 1 : -1) * 120 * sis + Math.sin(t + i) * 4).toFixed(1) + " 0)"); g.setAttribute("opacity", 1 - sis); });
  }
  EK.sahne = { svg: sahne3Svg, kare: sahne3Kare, adim: AD3, son: 12.6, ses: function (i) { if (i > 1 && i < AD3.length - 1) return ["buz", i - 2]; },
    soz: [[0, "Dan dan dan! Kule çalıyor…", "can"], [2.6, "Yıldızlar kulenin sesine geldi!", "hop"], [5, "Bulutların arkasında bir ada var!", "fener"], [6.6, "Yıldız merdiveninden yukarı!"]] };
  BOLGE.forEach(function (q, i) { A.BOLGE[8 + i] = q; A.GOREV[8 + i] = GOREV[i]; });
};
