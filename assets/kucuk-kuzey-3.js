/* Küçük Kuzey – Yıldız Adası (taslak-kucuk-kuzey/1c, 3c); kucuk-kuzey.js gerekince yükler */
window.KK_KZ3 = function (A) {
  "use strict"; var EK = A.EK, BOLGE = [], GOREV = [], rnd = A.rnd, rs = A.rs, karis = A.karis, SER = A.SER, topla = A.topla, kutu = A.kutu, buz = A.buz, adim = A.adim, adimS = A.adimS, islem = A.islem, ekle = A.ekle, st = A.st, saatSvg = A.saatSvg, pizzaSvg = A.pizzaSvg, elips = A.elips, kare = A.kare, yazi = A.yazi, yildizYol = A.yildizYol, P = A.P, EL = A.EL, svgKuzey = A.svgKuzey, kuleSvg = A.kuleSvg, arada = A.arada, yerBul = A.yerBul;

  // ==== 3. ada: Yıldız Adası (büyük sayılar, çarpma-bölme, saat-para-kesir karışık, çok adımlı problemler). Hata hakkı yok. ====
  // Sınır (01.01.2027, kullanıcı: küçült): sayılar 100'ü geçmez, sorular en çok 3 adım.
  BOLGE.push(
    { ad: "Kuyruklu Yıldız", islem: "Toplama, çıkarma", isaret: "±", renk: "#2b7cc4", gok: ["#0c1440", "#3a5fa8"], dag: ["#22377a", "#2f4b92"], yer: "#4d5f9a", ust: "#dbe8ff", su: "#18285f", gece: true },
    { ad: "Halkalı Gezegen", islem: "Çarpma ve bölme", isaret: "×", renk: "#c9822a", gok: ["#2a1244", "#9a4f6b"], dag: ["#4b2560", "#6b3768"], yer: "#a4673f", ust: "#ffe1b0", su: "#3a1c50", gece: true },
    { ad: "Ay Bahçesi", islem: "Saat, para, kesir", isaret: "☾", renk: "#2f9a84", gok: ["#07283a", "#3c8c8c"], dag: ["#14485a", "#1f6068"], yer: "#8f97a8", ust: "#f2f5fb", su: "#0d3346", gece: true },
    { ad: "Gözlemevi Yolu", islem: "Karışık problemler", isaret: "?", renk: "#8a4bc0", gok: ["#120a30", "#5a3a92"], dag: ["#2a1c5c", "#3d2b78"], yer: "#5a4b86", ust: "#e9dcff", su: "#1c1244", gece: true }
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
    [function () { var g = rnd(2, 4), s = rs([5, 10]), t = g * s, k = t + rnd(1, 4) * 10; return kutu("Kitap " + k + " sayfa. Kuzey " + g + " gün, her gün " + s + " sayfa okudu. Kaç sayfa kaldı?", [islem(g, "×", s, [t - s, t + s], g + " kez " + s + "."), islem(k, "−", t, [k - t + 10, k - t - 10], "Okunanları çıkar.")]); },
      function () { var b = rnd(2, 4), k = rnd(3, 6), t = b * k, y = rnd(2, t - 2); return kutu("Rokette " + b + " bölme, her bölmede " + k + " koltuk var. " + y + " yolcu bindi. Kaç koltuk boş?", [islem(b, "×", k, [t - k, t + k, b + k], "Önce bütün koltuklar."), islem(t, "−", y, [t - y + 1, t - y - 1], "Dolu koltukları çıkar.")]); }],
    [function () { var n = rs([3, 4]), q = rnd(3, 6), d = rnd(2, n - 1), t = n * q; return kutu(t + " yıldız " + n + " kavanoza eşit kondu. " + d + " kavanozda kaç yıldız var?", [islem(t, "÷", n, [q + 1, q - 1], "Önce bir kavanoz."), islem(d, "×", q, [d * q + q, d + q], d + " tane " + q + ".")]); },
      function () { var a = rnd(6, 20); return kutu("Kuzey dün " + a + " adım, bugün dünün 2 katı adım attı. İki günde kaç adım attı?", [islem(a, "×", 2, [a + 2, 2 * a - 2, 2 * a + 10], "Önce bugünü bul."), islem(a, "+", 2 * a, [2 * a, 3 * a + 10, 3 * a - 1], "Dün ve bugünü topla.")]); }],
    [function () { var a = rnd(2, 3), x = rs([15, 25]), y = rs([5, 10]), s = a * x, c = s + y; return kutu(a + " bilet " + x + "'er lira, 1 simit " + y + " lira. 100 lira verdin. Para üstü kaç lira?", [islem(a, "×", x, [s + x, s - 10], "Önce biletler."), islem(s, "+", y, [c + 10, s - y], "Simidi de ekle."), islem(100, "−", c, [110 - c, 100 - s], "Verdiğinden harcananı çıkar.")]); },
      function () { var e, f, k; do { e = rnd(12, 30); f = rnd(3, 9); } while (e % 10 >= f); k = e - f; return kutu("Ece'nin " + e + " pulu var. Can'ın pulu ondan " + f + " eksik. İkisinin toplam kaç pulu var?", [islem(e, "−", f, [k + 10, e + f], "Önce Can'ın pulları."), islem(e, "+", k, [e + k + 10, e + k - 10, e + f], "İkisini topla.")]); },
      function () { var k = rs([2, 3, 4]), q = rnd(3, 6), f = rnd(2, 4); return kutu(k * q + " çocuk " + SER[k] + " kişilik takımlara ayrıldı. Her takıma " + f + " fener verildi. Kaç fener gerekti?", [islem(k * q, "÷", k, [q + 1, q - 1, k], "Önce kaç takım var?"), islem(q, "×", f, [q * f + f, q * f - f, q + f], q + " takım, her birine " + f + ".")]); }]
  ];
  GOREV.push(
    function (z) { // toplama, çıkarma (100'e kadar)
      var n = rnd(3, 5), a, t, b, e, x, y, r, l;
      if (z === 0) { a = rnd(1, 4) * 10 + rnd(1, 9); t = ytop(a, 10, 1, n, 0, "Her yıldız 10 değerinde. " + a + " sayısını " + (a + 10 * n) + " yap, sonra kapıya git!"); b = dizi("Her adımda 10 ekle!", adimla(rnd(11, 45), function (v) { return v + 10; }), [1, 2], function (v) { return v + " + 10"; });
        do { x = rnd(14, 38); y = rnd(12, 29); } while (x % 10 + y % 10 < 11); r = x + y; e = kutu(x + " + " + y, [islem(x % 10, "+", y % 10, [x % 10 + y % 10 - 10], "Birlikleri topla.", "Birlikler: "), islem(x, "+", y, [r - 10, r + 10], "Elde 1 onluğu da ekle.")]); }
      else if (z === 1) { a = rnd(2, 10) * 5; t = ytop(a, 5, 1, n, 0, "Her yıldız 5 değerinde. " + a + " sayısını " + (a + 5 * n) + " yap, sonra kapıya git!"); b = dizi("Her adımda 5 çıkar!", adimla(rnd(30, 60), function (v) { return v - 5; }), [1, 2], function (v) { return v + " − 5"; });
        do { x = rnd(31, 62); y = rnd(12, 28); } while (x % 10 >= y % 10 || x - y < 10); r = x - y; e = kutu(x + " − " + y, [islem(x % 10 + 10, "−", y % 10, [y % 10 - x % 10, x % 10 + 11 - y % 10], "1 onluk bozulunca 10 birlik gelir.", "1 onluk boz: "), islem(x, "−", y, [r + 10, r - 10], "1 onluk bozmuştun, 1 eksildi.")]); }
      else { a = rnd(6, 9) * 10; t = ytop(a, 10, -1, n, 0, "Roketin yakıtı " + a + ". Her yıldız 10 yakıt harcatır. Yakıt " + (a - 10 * n) + " olunca kapıya git!"); b = dizi("Her adımda 20 ekle!", adimla(rnd(1, 19), function (v) { return v + 20; }), [1, 2, 10], function (v) { return v + " + 20"; });
        x = rnd(11, 25); y = rnd(5, 15); var v = rnd(3, 9); r = x + y; e = kutu("Gökte " + x + " beyaz, " + y + " mavi yıldız vardı. " + v + " tanesi kaydı. Kaç yıldız kaldı?", [islem(x, "+", y, [r - 10, r + 10], "Önce hepsi."), islem(r, "−", v, [r - v + 10, r - v - 1], "Kayanları çıkar.")]); }
      l = [t, b, e];
      if (z === 1) { x = rnd(20, 40); y = rnd(5, 15); r = x - y; l.push(kutu("Bir gezegende " + x + ", öbüründe " + y + " krater var. Fark kaç?", [islem(x, "−", y, [r + 10, r - 1, x + y], "Büyükten küçüğü çıkar.")])); }
      if (z === 2) { y = rnd(4, 15); x = y + rnd(5, 20); r = x - y; l.push(kutu("Hangi sayıya " + y + " eklersek " + x + " olur?", [islem(x, "−", y, [r + 10, r + 1, x + y], "Geri git: " + x + " sayısından " + y + " çıkar.")])); }
      return l;
    },
    function (z) { // çarpma ve bölme
      var n = rnd(3, 5), k = rs([[2, 5], [10, 20], [3, 4]][z]), t, b, e, x, y, l, o, u;
      t = ytop(0, k, 1, n, 0, "Her yıldız " + k + " eder. Toplam " + n * k + " olunca kapıya git!");
      if (z === 0) { x = rs([2, 3, 4, 5]); y = rnd(2, 5); b = dizi(x * y + " sayısından başla, " + SER[x] + " say!", adimla(x * y, function (v) { return v + x; }), [1], function (v) { return v + " + " + x; }); }
      else if (z === 1) { b = dizi("Her adımda 2 katını al!", adimla(rs([2, 3, 5]), function (v) { return 2 * v; }), [1, 3], function (v) { return "2 × " + v; }); }
      else { b = dizi("Her adımda yarısını al!", adimla(rs([2, 3, 5]), function (v) { return 2 * v; }).reverse(), [1, 3], function (v) { return v + " ÷ 2"; }); }
      if (z !== 1) { do { x = z ? rnd(21, 34) : rnd(12, 19); } while (x % 10 < 1); y = z ? rs([2, 3]) : rnd(2, 4); u = x % 10; o = x - u; e = kutu(x + " × " + y, [islem(o, "×", y, [o * y / 10, o * y + 10], "Onlukları " + y + " kez topla."), islem(u, "×", y, [u * y + y, u + y], "Şimdi birlikler."), islem(o * y, "+", u * y, [x * y + 10, x * y - 10], "İki parçayı topla.")]); }
      else { x = rs([2, 3, 4, 5]); y = rnd(3, 6); e = kutu(x * y + " ÷ " + x, [islem(x * y, "÷", x, [y + 1, y - 1, x], x + " × ? = " + x * y)]); }
      l = [t, b, e];
      if (z === 1) { x = rnd(2, 5); y = rs([5, 6, 10]); l.push(kutu("Gezegenin " + x + " halkası var, her halkada " + y + " taş dönüyor. Kaç taş var?", [islem(x, "×", y, [x * y - y, x * y + y, x + y], x + " tane " + y + ".")])); }
      if (z === 2) { x = rs([3, 4, 5]); y = rnd(3, 5); var kl = rnd(1, x - 1), s = x * y + kl; l.push(kutu(s + " yıldızı " + x + " kavanoza eşit paylaştır. Kaç tane artar?", [adim("Her kavanoza kaç yıldız düşer?", y, [y + 1, y - 1, x], x + " × ? sayısı " + s + " sayısını geçmesin."), islem(x, "×", y, [x * y + x, x * y - x, x + y], "Dağıtılanları bul."), islem(s, "−", x * y, [0, x, y], "Kalan, bölenden küçük olmalı.")])); }
      return l;
    },
    function (z) { // saat, para, kesir
      var t, b, e, l, n = rnd(2, 4), a, x, y, q, m;
      if (z === 0) { a = rnd(1, 9) * 60 + rs([0, 15, 30]); t = topla({ tur: "dakika", bas: a, birim: 15, yon: 1, hedef: n, yaz: st, resim: saatSvg, baslik: st(a) + " → " + st(a + 15 * n), anlat: "Saat " + st(a) + ". Ay treni saat " + st(a + 15 * n) + " olunca kalkıyor. Her kum saati 15 dakika. Tam vaktine getir!" }); }
      else if (z === 1) { a = 100 - 10 * n; t = topla({ tur: "para", bas: a, birim: 10, yon: 1, hedef: n, yaz: function (v) { return v + " lira"; }, resim: function (v) { return '<span class="kz-bp">' + v + " ₺</span>"; }, baslik: a + " → 100 lira", anlat: "Oyuncak roket " + a + " lira. Kasaya 100 lira verdin. Para üstünü 10'ar 10'ar say, 100 olunca kapıya git!" }); }
      else { q = rs([6, 8]); a = rnd(n + 1, q - 1); t = topla({ tur: "dilim", bas: a, birim: 1, yon: -1, hedef: n, yaz: function (v) { return v + "/" + q; }, resim: function (v) { return pizzaSvg(v, q); }, baslik: a + "/" + q + " → " + (a - n) + "/" + q, anlat: "Ay pizzasının " + a + "/" + q + " kadarı duruyor. Aldığın her dilim 1/" + q + " azaltır. Geriye " + (a - n) + "/" + q + " kalınca kapıya git!" }); }
      if (z === 0) { x = rs([5, 10]); b = dizi("Cebinden her adımda " + x + " lira harca!", adimla(rnd(10, 15) * 5, function (v) { return v - x; }), [1, 2], function (v) { return v + " − " + x; }); }
      else { var ad = z === 1 ? -10 : 20, s0 = rnd(3, 10) * 60 + rs([0, 30]), d = adimla(s0, function (v) { return v + ad; }), dy = d.map(st); var yy = function (p, w) { var i = dy.indexOf(w); return st(d[i] + rs([15, 5, -5])); };
        b = buz(st(s0) + " saatinden başla, 20 dakika ilerle!", dy, [yy, yy, yy], function (o) { return o === null ? "İlk saat " + dy[0] + "." : o + " + 20 dakika = " + dy[dy.indexOf(o) + 1]; });
        if (z === 1) { b.baslik = st(s0) + " saatinden başla, 10 dakika geri git!"; b.ipucu = function (o) { return o === null ? "İlk saat " + dy[0] + "." : o + " − 10 dakika = " + dy[dy.indexOf(o) + 1]; }; } }
      if (z === 0) { q = rs([2, 3, 4]); x = rs([5, 10]); m = q * x; e = kutu(m + " liran var, 1/" + q + " kadarını harcadın. Kaç liran kaldı?", [islem(m, "÷", q, [x + 1, x - 1, x + 5], q + " eşit parçaya böl.", "1/" + q + " kadarı: "), islem(m, "−", x, [m - x + 5, m + x, q], "Harcadığını çıkar.")]); }
      else if (z === 1) { a = rnd(6, 10) * 60 + rs([0, 10, 15, 20]); x = rs([10, 15, 20, 30]); e = kutu("Roket saat " + st(a) + " olunca kalktı, 1 saat " + x + " dakika uçtu. Kaçta indi?", [adimS(st(a) + " + 1 saat = ?", st(a + 60), [st(a + 120), st(a + 10), st(a)], "Saat 1 artar, dakika değişmez."), ekle(a + 60, x)]); }
      else { a = rnd(6, 9) * 60; x = rs([10, 15, 20]); y = rs([5, 25, 30]); e = kutu("Gözlem " + st(a - x) + " ile " + st(a + y) + " arasında sürdü. Kaç dakika sürdü?", [adim(st(a - x) + " → " + st(a) + " kaç dakika?", x, [60 - x, x + 10, x + 5], "Tam saate kaç dakika var?"), adim(st(a) + " → " + st(a + y) + " kaç dakika?", y, [y + 10, y + 5, 60 - y], "Tam saatten sonra kaç dakika geçti?"), islem(x, "+", y, [x + y - 5, x + y + 10], "İki parçayı topla.")]); }
      l = [t, b, e];
      if (z === 1) { x = rnd(2, 5); l.push(kutu("Ay üssünde " + x + " hafta kaldık. 1 hafta 7 gün. Kaç gün kaldık?", [islem(x, "×", 7, [x * 7 - 7, x * 7 + 7, x + 7], x + " kez 7.")])); }
      if (z === 2) { x = rnd(2, 4); y = rs([5, 10, 15, 20]); m = x * y < 50 ? 50 : 100; l.push(kutu("Tanesi " + y + " lira olan maketten " + x + " tane aldın, " + m + " lira verdin. Para üstü kaç lira?", [islem(x, "×", y, [x * y + y, x * y - y, x + y], x + " tane " + y + "."), islem(m, "−", x * y, [m - x * y + 10, m - y], "Verdiğinden harcananı çıkar.")])); }
      return l;
    },
    function (z) { // karışık problemler
      var n = rnd(2, 4), x = rnd(2, 4), y, t, b, s;
      if (z === 0) { y = rs([5, 10]); s = x * y; t = ytop(s, 10, 1, n, x + " × " + y + " + " + 10 * n, x + " sandıkta " + SER[y] + " yıldız vardı, hepsi sende. Topladığın her yıldız 10 değerinde. Üstüne " + 10 * n + " ekle!"); var k = rnd(1, 3); b = dizi("Eklenen sayı her adımda 1 artıyor: +" + k + ", +" + (k + 1) + ", +" + (k + 2) + "…", adimla(rnd(2, 10), function (v, i) { return v + k + i; }), [1, 2], function (v, i) { return v + " + " + (k + i); }); }
      else if (z === 1) { x = rnd(5, 8); s = x * 10; t = ytop(s, 10, -1, n, x + " × 10 − " + 10 * n, x + " tüpte 10'ar yakıt vardı, hepsi depoda. Her yıldız 10 yakıt harcatır. " + 10 * n + " yakıt harca!"); b = dizi("Sırayla 10 ekle, 5 çıkar!", adimla(rnd(6, 30), function (v, i) { return i % 2 ? v - 5 : v + 10; }), [1, 2], function (v, i) { return v + (i % 2 ? " − 5" : " + 10"); }); }
      else { x = rs([2, 3]); y = rnd(5, 9); t = ytop(y, 5, 1, n, x * y + " ÷ " + x + " + " + 5 * n, x * y + " yıldızı " + x + " arkadaş paylaştı, payın sende. Topladığın her yıldız 5 değerinde. Üstüne " + 5 * n + " ekle!"); b = dizi("2 katını al, 1 ekle!", adimla(rnd(1, 4), function (v) { return 2 * v + 1; }), [1, 2], function (v) { return "2 × " + v + " + 1"; }); }
      var o = karis(OYKU[z]), l = [t, b, o[0]()]; if (z) { l.push(OYKU[z === 2 ? rs([1, 2]) : rs([0, 1])][rnd(0, 1)]()); } return l;
    }
  );

  // ==== Yıldız Adası çizimleri: yıldız, süsler, gökyüzü, harita, araçlar, yıldız merdiveni sahnesi ====
  EK.esya = function (c, g, x, y) { yildizYol(c, x, y, 24); c.lineJoin = "round"; c.fillStyle = g.yon < 0 ? "#9fd8ff" : "#ffd23f"; c.strokeStyle = g.yon < 0 ? "#2f7fb5" : "#d98a12"; c.lineWidth = 4; c.stroke(); c.fill(); yazi(c, (g.yon < 0 ? "−" : "+") + g.birim, x, y + 2, 14, "#2a1c00", "rgba(255,255,255,.75)"); };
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
