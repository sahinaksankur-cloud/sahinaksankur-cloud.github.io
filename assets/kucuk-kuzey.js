// 🐧 Küçük Kuzey – Sayı Adası (01.01.2027): 3. sınıf için koşmalı, zıplamalı matematik oyunu. Kod, çizim ve sesler kendi yazımımız.
// 4 bölge (toplama, çıkarma, çarpma, bölme) × 3 bölüm; her bölüm haritada bir adım, tepede Kuzey Feneri. Can ve süre yok.
// Kaynak: taslak-kucuk-kuzey/ (1-gorev, 2-motor, 3-cizim, 4-harita); kur.sh birleştirir, bu dosya elle düzeltilmez.
(function () {
  "use strict";
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function karis(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = rnd(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  var SER = { 2: "2'şer", 3: "3'er", 4: "4'er", 5: "5'er", 6: "6'şar", 7: "7'şer", 8: "8'er", 9: "9'ar", 10: "10'ar", 100: "100'er" };
  var YE = { 2: "2'ye", 3: "3'e", 4: "4'e", 5: "5'e", 6: "6'ya", 7: "7'ye", 8: "8'e", 9: "9'a", 10: "10'a" };

  // ---- Görevler ----
  // Şıklar: doğru + gerçek hatalar; yetmezse yakın sayılar
  function adim(s, d, y, ipucu) {
    var l = [d], ek = [d + 1, d - 1, d + 10, d + 2, d + 3];
    karis(y).concat(ek).forEach(function (x) { if (l.length < 3 && x >= 0 && x === Math.round(x) && l.indexOf(x) < 0) l.push(x); });
    l = karis(l); return { s: s, d: d, sec: l, dk: l.indexOf(d), ipucu: ipucu };
  }
  function kutu(baslik, adimlar, anlat) { return { tip: "kutu", baslik: baslik, adimlar: adimlar, anlat: anlat || "Doğru sayının kutusuna alttan vur!" }; }
  function topla(o) { o.tip = "topla"; return o; }
  // Buz yolu: doğru sayılar sağlam, yanlışlar ince buz. Yanlışlar yan yana gelmez, ilk ve son buz hep doğru.
  function buz(soru, dogru, yanlis, ipucu) {
    var l = [], yer = karis([0, 1, 2, 3]).slice(0, yanlis.length).sort(), k = 0;
    dogru.forEach(function (n, i) { l.push({ n: n, ok: true }); if (i < dogru.length - 1 && yer.indexOf(i) >= 0) l.push({ n: yanlis[k++](n, dogru[i + 1]), ok: false }); });
    return { tip: "buz", baslik: soru, buzlar: l, ipucu: ipucu, anlat: "Doğru buzlara bas, ince buzun üstünden atla!" };
  }
  function say(bas, ad, yon, soru) {
    var l = [], kay = ad === 100 || ad === 50 || ad === 20 ? 10 : ad === 25 ? 5 : ad === 2 ? 1 : rs([1, 2]), i;
    for (i = 0; i < 5; i++) l.push(bas + yon * ad * i);
    function y(a, b) { return b + rs([-1, 1]) * kay; }
    return buz(soru, l, [y, y, y], function (once) { return once === null ? "İlk sayı " + bas + "." : once + (yon > 0 ? " + " : " − ") + ad + " = " + (once + yon * ad); });
  }
  function topAdim(a, b) { // birlikler, sonra sonuç
    var ba = a % 10, bb = b % 10, t = a + b;
    return [adim("Önce birlikler: " + ba + " + " + bb + " = ?", ba + bb, [ba + bb - 10, ba + bb - 1], ba + "'in üstüne " + bb + " say.".replace("'in", "")),
      adim(a + " + " + b + " = ?", t, [t - 10, t + 10], "10 birlik 1 onluk eder. Elde 1'i onluklara eklemeyi unutma.")];
  }
  function cikAdim(a, b) {
    var ba = a % 10, bb = b % 10, t = a - b;
    return [adim(ba + " birlikten " + bb + " çıkmaz. 1 onluk boz: " + (ba + 10) + " − " + bb + " = ?", ba + 10 - bb, [bb - ba, ba + 11 - bb], "1 onluk bozulunca 10 birlik gelir: " + (ba + 10) + " birlik oldu."),
      adim(a + " − " + b + " = ?", t, [t + 10, Math.floor(a / 10) * 10 - Math.floor(b / 10) * 10 + bb - ba], "Onluklardan 1 tanesini bozmuştun, 1 eksildi.")];
  }
  function eldeli(a1, a2, b1, b2) { var x, y; do { x = rnd(a1, a2); y = rnd(b1, b2); } while (x % 10 + y % 10 < 11 || x % 10 === 0 || y % 10 === 0); return [x, y]; }
  function bozmali(a1, a2, b1, b2) { var x, y; do { x = rnd(a1, a2); y = rnd(b1, b2); } while (x % 10 >= y % 10 || x - y < 11); return [x, y]; }
  var KAT = [[2, 5, 10], [3, 4], [6, 7, 8, 9]];

  var BOLGE = [
    { ad: "Kartopu Kumsalı", islem: "Toplama", isaret: "+", renk: "#2f7fb5", gok: ["#7fc8ee", "#e6f6ff"], dag: ["#b9dcf0", "#98c7e2"], yer: "#e9d3a0", ust: "#fff6dc", su: "#3f9fd0" },
    { ad: "Yavru Ormanı", islem: "Çıkarma", isaret: "−", renk: "#2e8b57", gok: ["#a8dcc4", "#f4fbe9"], dag: ["#8cc7a4", "#6caf8a"], yer: "#8a6a4c", ust: "#f4fbff", su: "#4a9fb0" },
    { ad: "Kristal Göl", islem: "Çarpma", isaret: "×", renk: "#7a52c0", gok: ["#8f86dc", "#f6cfe0"], dag: ["#a99be0", "#8b7ccc"], yer: "#6a78b4", ust: "#d9ecff", su: "#4b62b8" },
    { ad: "Fok Zirvesi", islem: "Bölme", isaret: "÷", renk: "#c2563c", gok: ["#1c2a56", "#55639f"], dag: ["#33437c", "#46589a"], yer: "#56618c", ust: "#eef4ff", su: "#2a3f7c", gece: true }
  ];
  var GOREV = [
    function (z) { // toplama
      var p, t;
      if (z === 0) { p = [rnd(6, 9), rnd(3, 6)]; while (p[0] + p[1] < 11) p = [rnd(6, 9), rnd(3, 6)]; }
      else if (z === 1) { p = [rnd(1, 4) * 10 + rnd(6, 9), rnd(3, 6)]; while (p[0] % 10 + p[1] < 11) p[1]++; }
      else { p = [rnd(6, 9), rnd(3, 6)]; while (p[0] + p[1] < 11) p[1]++; p = [p[0] * 10, p[1] * 10]; }
      var br = z === 2 ? 10 : 1;
      t = topla({ tur: z === 2 ? "top10" : "kar", bas: p[0], birim: br, yon: 1, hedef: p[1] / br, baslik: p[0] + " + " + p[1], anlat: z === 2 ? "Kızakta " + p[0] + " kartopu var. Her büyük topta 10 kartopu saklı. " + p[1] + " tane daha topla, sonra kapıya git!" : "Kızakta " + p[0] + " kartopu var. " + p[1] + " tane daha topla, sonra kapıya git!", son: z === 2 ? "10 onluk 1 yüzlük oldu!" : "10 birlik 1 onluk oldu!" });
      var b = z === 2 ? say(rnd(1, 3) * 100 + rnd(1, 9) * 10, 100, 1, "100'er 100'er say!") : z ? say(rnd(2, 9) * 5, 5, 1, "5'er 5'er say!") : say(rnd(11, 39), 10, 1, "10'ar 10'ar say!");
      var e = z === 2 ? eldeli(125, 480, 115, 390) : z ? eldeli(25, 68, 15, 59) : eldeli(14, 48, 13, 39), k;
      if (z === 2) {
        while (Math.floor(e[0] / 10) % 10 + Math.floor(e[1] / 10) % 10 > 8) e = eldeli(125, 480, 115, 390);
        var o1 = Math.floor(e[0] / 10) % 10, o2 = Math.floor(e[1] / 10) % 10, s = e[0] + e[1];
        k = kutu(e[0] + " + " + e[1], [adim("Önce birlikler: " + e[0] % 10 + " + " + e[1] % 10 + " = ?", e[0] % 10 + e[1] % 10, [e[0] % 10 + e[1] % 10 - 10], "Parmaklarınla üstüne say."),
          adim("Onluklar: elde 1 + " + o1 + " + " + o2 + " = ?", 1 + o1 + o2, [o1 + o2, 2 + o1 + o2], "Birliklerden gelen 1 onluğu da ekle."),
          adim(e[0] + " + " + e[1] + " = ?", s, [s - 10, s + 100, s + 10], "Yüzlük, onluk ve birlikleri yan yana yaz.")]);
      } else k = kutu(e[0] + " + " + e[1], topAdim(e[0], e[1]));
      var l = [t, b, k];
      if (z) { var q = eldeli(z === 2 ? 115 : 16, z === 2 ? 390 : 58, 14, 38), m = rs([["Kuzey sabah ", " kartopu yaptı, akşam ", " tane daha yaptı. Kaç kartopu oldu?"], ["Kumsalda ", " beyaz, ", " mavi deniz kabuğu var. Hepsi kaç tane?"], ["Kuzey dün ", " adım, bugün ", " adım yürüdü. Toplam kaç adım?"]]), u = q[0] + q[1]; l.push(kutu(m[0] + q[0] + m[1] + q[1] + m[2], [adim(q[0] + " + " + q[1] + " = ?", u, [u - 10, u + 10, q[0] - q[1]], "Birliklerden gelen eldeyi unutma.")])); }
      return l;
    },
    function (z) { // çıkarma
      var a, b, br = z === 2 ? 10 : 1, o;
      o = z === 1 ? rnd(2, 5) * 10 : 10; a = o + rnd(1, 4); b = a % 10 + rnd(2, 4);
      a *= br; b *= br;
      var t = topla({ tur: "yavru", bas: a, birim: br, yon: -1, hedef: b / br, baslik: a + " − " + b, anlat: "Sepette " + a + " balık var. Yavrulara " + (z === 2 ? "10'ar balık vererek toplam " : "birer birer ") + b + " balık dağıt, sonra kapıya git!", son: z === 2 ? "1 yüzlük bozuldu, 10 onluk oldu!" : "1 onluk bozuldu, 10 birlik oldu!" });
      var c = z === 2 ? say(rnd(6, 9) * 100 + rnd(1, 9) * 10, 100, -1, "Geriye 100'er say!") : z ? say(rnd(9, 18) * 5, 5, -1, "Geriye 5'er say!") : say(rnd(61, 98), 10, -1, "Geriye 10'ar say!");
      var e = z === 2 ? bozmali(340, 890, 112, 290) : z ? bozmali(51, 95, 16, 49) : bozmali(31, 62, 13, 29), k;
      if (z === 2) {
        while (Math.floor(e[0] / 10) % 10 - 1 < Math.floor(e[1] / 10) % 10) e = bozmali(340, 890, 112, 290);
        var o1 = Math.floor(e[0] / 10) % 10, o2 = Math.floor(e[1] / 10) % 10, s = e[0] - e[1];
        k = kutu(e[0] + " − " + e[1], [cikAdim(e[0], e[1])[0], adim("1 onluk bozuldu, " + (o1 - 1) + " onluk kaldı: " + (o1 - 1) + " − " + o2 + " = ?", o1 - 1 - o2, [o1 - o2, o1 - o2 + 1], "Bozduğun onluk artık yok."), adim(e[0] + " − " + e[1] + " = ?", s, [s + 10, s + 100, s - 10], "Yüzlük, onluk ve birlikleri yan yana yaz.")]);
      } else k = kutu(e[0] + " − " + e[1], cikAdim(e[0], e[1]));
      var l = [t, c, k];
      if (z) { var q = z === 2 ? bozmali(210, 480, 14, 48) : bozmali(41, 92, 14, 38), m = rs([["Ormanda ", " yavru vardı, ", " tanesi yuvasına gitti. Kaç yavru kaldı?"], ["Sepette ", " balık vardı, Kuzey ", " tanesini dağıttı. Kaç balık kaldı?"], ["Yol ", " metre. Kuzey ", " metre yürüdü. Kaç metre kaldı?"]]), u = q[0] - q[1]; l.push(kutu(m[0] + q[0] + m[1] + q[1] + m[2], [adim(q[0] + " − " + q[1] + " = ?", u, [u + 10, q[0] + q[1]], "Birlik yetmezse 1 onluk boz.")])); }
      return l;
    },
    function (z) { // çarpma: n × k = n tane k
      var k = rs(KAT[z]), n = rnd(3, 6), v = n * k;
      var t = topla({ tur: "kristal", bas: 0, birim: k, yon: 1, hedef: n, baslik: n + " × " + k, anlat: n + " × " + k + " demek, " + n + " tane " + k + " demek. Her kutuda " + k + " kristal var: " + n + " kutu topla, sonra kapıya git!" });
      var k2 = rs(KAT[z].filter(function (x) { return x !== k; })), b = say(k2, k2, 1, SER[k2] + " " + SER[k2] + " say!"), e;
      if (z < 2) { var a = rnd(3, 9), c = rs(KAT[z]), s = a * c; e = kutu(a + " × " + c, [adim((a - 1) + " × " + c + " = ?", s - c, [s, s - c - 1, a - 1 + c], (a - 1) + " tane " + c + ": " + SER[c] + " say."), adim("Bir tane daha " + c + " ekle: " + a + " × " + c + " = ?", s, [s - c, s + c, a + c], (s - c) + " + " + c + " kaç eder?")]); }
      else { var f = rnd(6, 9), g = rnd(6, 9), h = f * g; e = kutu(f + " × " + g, [adim("Önce 5 tane " + g + ": 5 × " + g + " = ?", 5 * g, [5 * g - 5, 5 * g + 5], "5'er 5'er, " + g + " kez say."), adim("Kalan " + (f - 5) + " tane " + g + ": " + (f - 5) + " × " + g + " = ?", (f - 5) * g, [(f - 4) * g, f - 5 + g], g + " sayısını " + (f - 5) + " kez topla."), adim(5 * g + " + " + (f - 5) * g + " = ?  İşte " + f + " × " + g + "!", h, [h - g, h + g, h - 10], "İki parçayı topla.")]); }
      var l = [t, b, e];
      if (z) { var x = rnd(3, 8), y = rs(KAT[z]), m = rs([[" kızak var, her kızakta ", " yavru oturuyor. Kaç yavru var?"], [" kovanın her birinde ", " balık var. Hepsi kaç balık?"], [" çadırın her birinde ", " fener yanıyor. Kaç fener var?"]]); l.push(kutu(x + m[0] + y + m[1], [adim(x + " × " + y + " = ?", x * y, [x + y, x * y - y, x * y + y], x + " tane " + y + " topla.")])); }
      return l;
    },
    function (z) { // bölme: her foka k balık
      var k = rs(z ? [3, 4, 5, 6] : [2, 5, 3]), n = rnd(3, 6), kal = z === 2 ? rnd(1, k - 1) : 0, a = n * k + kal;
      var t = topla({ tur: "fok", bas: a, birim: k, yon: -1, hedef: n, baslik: a + " ÷ " + k, anlat: "Kovada " + a + " balık var. Her fok " + k + " balık yer. Balık yetmeyene kadar fokları doyur, sonra kapıya git!" });
      var ad = [adim(a + " ÷ " + k + ": kaç fok doydu?", n, [k, n + 1, n - 1], "Doyan fokları say: " + k + " × ? = " + n * k)];
      if (kal) ad.push(adim("Kovada kaç balık arttı? Kalan kaç?", kal, [k, n, 0], n + " × " + k + " = " + n * k + ". " + a + " sayısına kaç kalıyor?"));
      var e = kutu(a + " ÷ " + k, ad), d = rs(z === 2 ? [4, 6] : z ? [3, 4] : [2, 5, 10]), x = rnd(2, 4), dl = [], i;
      for (i = 0; i < 5; i++) { dl.push(d * x); x += rnd(1, 2); }
      function y1(p) { return p + rnd(1, d - 1); }
      var b = buz(YE[d] + " kalansız bölünen sayılara bas!", dl, [y1, y1, y1], function (o, w) { return w + " ÷ " + d + " = " + Math.floor(w / d) + ", kalan " + w % d + ". Kalanlı, ince buz!"; });
      var l = [t, e, b];
      if (z) { var u = rnd(4, 9), v = rs(z === 2 ? [6, 7, 8] : [3, 4, 5]), r = z === 2 ? rnd(1, v - 1) : 0, s = u * v + r, m = rs([[" balığı ", " fok eşit paylaşıyor. Her foka kaç balık düşer?"], [" yıldızı ", " çadıra eşit asıyoruz. Her çadıra kaç yıldız düşer?"]]);
        var w = [adim(s + " ÷ " + v + " = ?", u, [u + 1, u - 1, v], v + " × ? = " + u * v)]; if (r) w.push(adim("Peki kaç tane arttı?", r, [0, v, u], v + " × " + u + " = " + u * v + ". " + s + " sayısına kaç kalıyor?"));
        l.push(kutu(s + m[0] + v + m[1], w)); }
      return l;
    }
  ];

  // ==== 2. ada: Kule Adası (saat, para, kesir, problem). Hata hakkı yok: ilk yanlışta görev yeni sayılarla baştan. ====
  var EK = { cev: function (w) { return w + " = " + EK.kel[w].tr; } }; // Yıldız Adası'nın ekleri (kucuk-kuzey-3.js doldurur)
  function st(m) { m = (m % 720 + 720) % 720; return (Math.floor(m / 60) || 12) + "." + ("0" + m % 60).slice(-2); }
  function saatSvg(m) {
    var s = '<svg class="kz-saat" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#7a4b2a" stroke-width="5"/>', i, a;
    for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; s += '<text x="' + (50 + 35.5 * Math.sin(a)).toFixed(1) + '" y="' + (54.5 - 35.5 * Math.cos(a)).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d2433">' + i + "</text>"; }
    return s + '<path d="M50 50V29" stroke="#c0392b" stroke-width="6" stroke-linecap="round" transform="rotate(' + m % 720 / 2 + ' 50 50)"/><path d="M50 50V17" stroke="#1f5fa8" stroke-width="3.6" stroke-linecap="round" transform="rotate(' + m % 60 * 6 + ' 50 50)"/><circle cx="50" cy="50" r="4" fill="#1d2433"/></svg>';
  }
  function pizzaSvg(p, q) {
    var s = '<svg class="kz-saat" viewBox="0 0 100 100" aria-hidden="true">', i, a, b;
    for (i = 0; i < q; i++) { a = i * 2 * Math.PI / q; b = (i + 1) * 2 * Math.PI / q; s += '<path d="M50 50L' + (50 + 46 * Math.sin(a)).toFixed(1) + " " + (50 - 46 * Math.cos(a)).toFixed(1) + "A46 46 0 0 1 " + (50 + 46 * Math.sin(b)).toFixed(1) + " " + (50 - 46 * Math.cos(b)).toFixed(1) + 'Z" fill="' + (i < p ? "#f28a3c" : "#fff3dc") + '" stroke="#7a4b2a" stroke-width="3" stroke-linejoin="round"/>'; }
    return s + "</svg>";
  }
  // Şıkları verilen adım: ilk iki farklı çeldirici alınır
  function adimS(s, d, y, ipucu, res) { var l = [d]; y.forEach(function (x) { if (l.length < 3 && l.indexOf(x) < 0) l.push(x); }); l = karis(l); return { s: s, d: d, sec: l, dk: l.indexOf(d), ipucu: ipucu, res: res }; }
  function islem(a, o, b, y, ipucu, once) { var d = o === "+" ? a + b : o === "−" ? a - b : o === "×" ? a * b : a / b; return adim((once || "") + a + " " + o + " " + b + " = ?", d, y || [], ipucu); }
  function saatOku(m) { var h = Math.floor(m / 60) || 12, d = m % 60; return adimS("Saat kaç?", st(m), karis([st((Math.round(d / 5) || 12) * 60 + h % 12 * 5), st(m + 60)]).concat(st(m + 30), st(m + 120)), "Kısa kırmızı akrep saati, uzun mavi yelkovan dakikayı gösterir.", saatSvg(m)); }
  function ekle(m, k) { var yan = m % 60 + k >= 60 ? (Math.floor(m / 60) || 12) + "." + (m % 60 + k) : st(m + k + 10); return adimS(st(m) + " + " + k + " dakika = ?", st(m + k), [yan, st(m + k + 60), st(m + k - 5)], m % 60 + k >= 60 ? "60 dakika 1 saat eder, saat 1 artar." : "Dakikaları topla: " + m % 60 + " + " + k + "."); }

  BOLGE.push(
    { ad: "Saat Limanı", islem: "Saatler", isaret: "🕒", renk: "#c8642b", gok: ["#f3a97f", "#ffeccb"], dag: ["#e8b596", "#cf9480"], yer: "#8c7d93", ust: "#e9e0ef", su: "#4a86b5" },
    { ad: "Renkli Pazar", islem: "Para", isaret: "₺", renk: "#1f8a86", gok: ["#7fd0cd", "#effbf0"], dag: ["#a2ddd2", "#7cc4b9"], yer: "#b98a5a", ust: "#ffe9b8", su: "#3f9fb0" },
    { ad: "Pasta Tepesi", islem: "Kesirler", isaret: "½", renk: "#c24a86", gok: ["#f7b3cf", "#fff2e4"], dag: ["#f0a5c4", "#dd86ae"], yer: "#9c6644", ust: "#fff5f9", su: "#7fb6dd" },
    { ad: "Dişli Meydan", islem: "Problemler", isaret: "?", renk: "#5b4bb0", gok: ["#211a47", "#6a4b96"], dag: ["#3b2f6e", "#4f3f88"], yer: "#5d5878", ust: "#d9cff5", su: "#2e2a66", gece: true }
  );
  var MAL = ["Defter", "Top", "Kitap", "Şapka", "Oyuncak", "Boya kutusu", "Atkı"];
  GOREV.push(
    function (z) { // saat
      var h = rnd(1, 10) * 60, n = rnd(3, 5), br = z === 1 ? 10 : 5, a = h + (z === 2 ? rs([45, 50]) : z ? rs([0, 10]) : rs([0, 15, 30])), b;
      if (z === 2) n = rnd(4, 6); b = a + n * br;
      var t = topla({ tur: "dakika", bas: a, birim: br, yon: 1, hedef: n, yaz: st, resim: saatSvg, baslik: st(a) + " → " + st(b), anlat: "Saat " + st(a) + ". Vapurun kalkış saati " + st(b) + ". Her kum saati " + br + " dakika ilerletir. Tam vaktine getir, sonra kapıya git!" });
      var ad = [30, 15, 20][z], h2 = rnd(1, 9) * 60, l = [], i; for (i = 1; i < 6; i++) l.push(st(h2 + i * ad));
      function y(p, q) { return /\.00$/.test(q) ? p.split(".")[0] + ".60" : q.replace(/\d$/, "5") === q ? q.replace(/5$/, "0") : q.replace(/0$/, "5"); }
      var bz = buz(st(h2) + " saatinden başla, " + ad + " dakika ilerle!", l, [y, y, y], function (once) { var k = once === null ? 0 : l.indexOf(once) + 1; return st(h2 + k * ad) + " + " + ad + " dakika = " + st(h2 + (k + 1) * ad); });
      var m = rnd(1, 11) * 60 + (z ? rnd(1, 11) * 5 : rs([0, 15, 30, 45])), e;
      if (z < 2) { var k = z ? rs([10, 15, 20]) : 30; if (m % 60 + k > 60) m -= 30; e = kutu("Saate bak!", [saatOku(m), ekle(m, k)]); }
      else { var s = rs([70, 75, 80, 90, 100, 105, 110]), k0 = rnd(7, 10) * 60; e = kutu("Uçağın kalkış saati " + st(k0) + ". Yol " + s + " dakika. Uçak kaçta iner?", [adim(s + " dakika = 1 saat + kaç dakika?", s - 60, [s - 50, s - 70], "1 saat 60 dakikadır: " + s + " − 60."), adimS(st(k0) + " + 1 saat = ?", st(k0 + 60), [st(k0 + 120), st(k0 + 10), st(k0)], "Saat 1 artar, dakika değişmez."), ekle(k0 + 60, s - 60)]); }
      var r = [t, bz, e];
      if (z) { var u = z === 2 ? rs([35, 40, 45, 50]) : rs([20, 25, 30]), g = rnd(1, 8) * 60 + (z === 2 ? 30 : rs([5, 15, 30])); r.push(kutu(rs(["Film ", "Maç ", "Masal saati ", "Kurabiyeler fırında "]) + u + " dakika sürüyor. Başlangıç saati " + st(g) + ". Kaçta biter?", [ekle(g, u)])); }
      return r;
    },
    function (z) { // para
      var br = [5, 10, 20][z], n = rnd(3, 6), ver = z ? 200 : 100, a = ver - n * br, m = rs(MAL);
      var t = topla({ tur: "para", bas: a, birim: br, yon: 1, hedef: n, yaz: function (v) { return v + " lira"; }, resim: function (v) { return '<span class="kz-bp">' + v + " ₺</span>"; }, baslik: a + " → " + ver + " lira", anlat: m + " " + a + " lira. Kasaya " + ver + " lira verdin. Para üstünü sayarak bul: her para " + br + " lira. " + ver + " olunca kapıya git!" });
      var ad = [20, 50, 25][z], b = say(z === 1 ? 50 : rs([1, 2]) * ad, ad, 1, ad + (z === 2 ? "'er " : "'şer ") + ad + (z === 2 ? "'er" : "'şer") + " say!");
      var e, p, q, k, s;
      if (z < 2) { do { p = rnd(3, z ? 20 : 11) * 5; q = rnd(3, z ? 15 : 9) * 5; } while (p + q >= ver || p === q || (p + q) % 10 === 0 && p % 10 === 0); s = p + q; k = karis(MAL); e = kutu(k[0] + " " + p + " lira, " + k[1].toLocaleLowerCase("tr") + " " + q + " lira. " + ver + " lira verdin. Para üstü kaç lira?", [islem(p, "+", q, [s - 10, s + 10], "Önce iki fiyatı topla."), islem(ver, "−", s, [ver - s + 10, ver - p, ver - s - 10], "Verdiğin paradan toplamı çıkar.")]); }
      else { k = rnd(2, 5); p = rs([15, 25, 35]); s = k * p; e = kutu("Tanesi " + p + " lira olan kalemden " + k + " tane aldın, 200 lira verdin. Para üstü kaç lira?", [islem(k, "×", p, [s - p, s + p, k + p], k + " tane " + p + " topla."), islem(200, "−", s, [210 - s, 300 - s, 190 - s], "Önce onlukları, sonra birlikleri düşün.")]); }
      var r = [t, b, e];
      if (z) { var x = rnd(3, 8), y = rs(z === 2 ? [15, 20, 25] : [10, 20, 30]); r.push(kutu("Kuzey kumbaraya her hafta " + y + " lira atıyor. " + x + " haftada kaç lira birikir?", [islem(x, "×", y, [x * y - y, x * y + y, x + y], x + " kez " + y + " topla.")])); }
      return r;
    },
    function (z) { // kesir
      var q = rs(z ? [8, 10] : [6, 8]), h = z === 2 ? q : q - rnd(1, 2), n = rnd(z ? 4 : 3, Math.min(5, h - 1)), a = h - n;
      function ky(v) { return v === q ? "1 bütün" : v + "/" + q; }
      var t = topla({ tur: "dilim", bas: a, birim: 1, yon: 1, hedef: n, yaz: ky, resim: function (v) { return pizzaSvg(v, q) + (v > q ? "+" + (v - q) + " dilim" : ""); }, baslik: a + "/" + q + " → " + ky(h), anlat: "Pizza " + q + " eş dilimli, tepside " + a + "/" + q + " kadarı var. Her dilim 1/" + q + ". Tepsiyi " + ky(h) + " yap, sonra kapıya git!" });
      var q2 = rs([6, 7, 8, 9]), s0 = rnd(1, q2 - 5 || 1), l = [], i; for (i = 0; i < 5; i++) l.push(s0 + i + "/" + q2);
      function y(p, w) { var pa = +w.split("/")[0]; return rs([pa + "/" + (q2 + 1), pa + "/" + (q2 - 1)]); }
      var b = buz("İlk buz " + l[0] + ", her adımda 1/" + q2 + " ekle!", l, [y, y, y], function (once) { return once === null ? "İlk buz " + l[0] + "." : once + " sonrası " + l[l.indexOf(once) + 1] + ". Dilimler aynı, payda hep " + q2 + "."; });
      var pd = rs([3, 4, 5, 6, 8]), p = rnd(1, pd - 1), rs_ = pizzaSvg(p, pd), e, k, c; while (2 * p === pd) { p = rnd(1, pd - 1); rs_ = pizzaSvg(p, pd); }
      if (!z) e = kutu("Pizzaya bak!", [adim("Kaç eş dilim var?", pd, [p, pd - p], "Boyalı, boyasız hepsini say.")]), e.adimlar[0].res = rs_, e.adimlar.push(adimS("Boyalı kısım kaçta kaç?", p + "/" + pd, karis([pd + "/" + p, p + "/" + (pd - p)]).concat((pd - p) + "/" + pd, p + "/" + (pd + 1)), "Üste boyalı dilimler, alta bütün dilimler yazılır.", rs_));
      else { k = rs(z === 2 ? [4, 5, 6] : [3, 4, 5]); c = rnd(2, z === 2 ? 9 : 6); var f = rnd(2, k - 1), bd = "Sepette " + k * c + " elma var. " + f + "/" + k + " kadarı kaç elma?";
        e = kutu(bd, [islem(k * c, "÷", k, [c + 1, c - 1, k], k + " eşit parçaya böl.", "Önce 1/" + k + ": "), islem(f, "×", c, [f * c + c, f + c, c], "1/" + k + " kadarı " + c + " elma, ondan " + f + " tane al.", f + "/" + k + " kadarı: ")]);
        if (z === 2) { var u = karis([2, 3, 4, 5, 6, 8, 10]).slice(0, 3), kc = Math.min.apply(null, u); e.adimlar.unshift(adimS("En büyük dilim hangisi?", "1/" + kc, u.map(function (x) { return "1/" + x; }), "Pizza az parçaya bölünürse dilim büyük olur.")); e.baslik = "Önce dilimler! Sonra: " + bd; } }
      var r = [t, b, e];
      if (z) { k = rs([3, 4, 5, 6, 8]); c = rnd(3, 9); r.push(kutu(k * c + rs([" misketin", " balonun", " kalemin"]) + " 1/" + k + " kadarı mavi. Kaç tanesi mavi?", [islem(k * c, "÷", k, [c + 1, k, c - 1], k + " × ? = " + k * c)])); }
      return r;
    },
    function (z) { // problemler: iki işlem
      var n = rnd(2, 5), k = rnd(3, 6), m = rnd(3, 6), t, a;
      if (z === 0) t = { tur: "kar", yon: 1, bas: n * k, hedef: m, baslik: n + " × " + k + " + " + m, anlat: n + " kutuda " + SER[k] + " kartopu vardı, hepsi kızakta. Üstüne " + m + " tane daha topla!", son: "10 birlik 1 onluk oldu!" };
      else if (z === 1) { while (n * k < m + 4) n++; t = { tur: "yavru", yon: -1, bas: n * k, hedef: m, baslik: n + " × " + k + " − " + m, anlat: n + " sepette " + SER[k] + " balık vardı, hepsi sende. Yavrulara " + m + " balık dağıt!", son: "1 onluk bozuldu, 10 birlik oldu!" }; }
      else { a = rnd(6, 9); t = { tur: "kar", yon: 1, bas: a, hedef: m, baslik: a * k + " ÷ " + k + " + " + m, anlat: a * k + " kartopunu " + k + " çocuk eşit paylaştı, seninkiler kızakta. Üstüne " + m + " tane daha topla!", son: "10 birlik 1 onluk oldu!" }; }
      t.birim = 1; t = topla(t);
      var ad = z === 2 ? rs([9, 11, 12]) : z ? rnd(5, 8) : rnd(3, 6), b0 = z === 1 ? rnd(52, 90) : rnd(4, 20), b = say(b0, ad, z === 1 ? -1 : 1, "Kural: her adımda " + ad + (z === 1 ? " çıkar!" : " ekle!"));
      var S = [function () { var x = rnd(15, 48), y = rnd(14, 39), w = rnd(6, 14), s = x + y; return kutu("Otobüste " + x + " yolcu vardı. " + y + " kişi bindi, " + w + " kişi indi. Kaç yolcu oldu?", [islem(x, "+", y, [s - 10, s + 10], "Önce binenleri ekle."), islem(s, "−", w, [s - w + 10, s + w], "Sonra inenleri çıkar.")]); },
        function () { var x = rnd(3, 7), y = rnd(3, 9), w = rnd(6, 19), s = x * y; return kutu(x + " tabakta " + SER[y] + " kurabiye var. Anne " + w + " tane daha getirdi. Kaç kurabiye oldu?", [islem(x, "×", y, [s - y, s + y, x + y], x + " tane " + y + " topla."), islem(s, "+", w, [s + w - 10, s + w + 10, s - w], "Yeni gelenleri ekle.")]); },
        function () { var x = rnd(4, 9), y = rnd(5, 9), w = rnd(6, 17), s = x * y; return kutu(x + " kutuda " + SER[y] + " kalem var. " + w + " kalem dağıtıldı. Kaç kalem kaldı?", [islem(x, "×", y, [s - y, s + y, x + y], "Önce hepsini bul."), islem(s, "−", w, [s - w + 10, s + w], "Dağıtılanları çıkar.")]); },
        function () { var y = rnd(3, 6), c = rnd(4, 9), s = y * c, x; do { x = rnd(5, s - 5); } while (x % 10 === 0); return kutu("Kuzey " + x + ", arkadaşı " + (s - x) + " deniz kabuğu topladı. Hepsini " + y + " kavanoza eşit koydular. Her kavanozda kaç kabuk var?", [islem(x, "+", s - x, [s + 10, s - 10], "Önce hepsi kaç kabuk?"), islem(s, "÷", y, [c + 1, c - 1, y], y + " × ? = " + s)]); },
        function () { var x = rnd(3, 6), f = rs([5, 10, 15, 20]), y = rnd(2, x + 3); if (y === x) y++; return kutu(x + " defter " + x * f + " lira. Aynı defterden " + y + " tane kaç lira?", [islem(x * f, "÷", x, [f + 5, f - 5 || 1, x], "Önce 1 defterin fiyatını bul."), islem(y, "×", f, [y * f + f, y * f - f, y + f], y + " tane " + f + " lira.")]); },
        function () { var x = rnd(3, 7), y = rnd(4, 9), u = rnd(2, 6), v = rnd(3, 9), s = x * y, w = u * v; return kutu(x + " masada " + SER[y] + ", " + u + " masada " + SER[v] + " çocuk oturuyor. Hepsi kaç çocuk?", [islem(x, "×", y, [s - y, s + y], "Önce ilk masalar."), islem(u, "×", v, [w - v, w + v], "Şimdi öbür masalar."), islem(s, "+", w, [s + w - 10, s + w + 10], "İki sonucu topla.")]); }];
      var r = [t, b, S[z * 2 + 1]()]; if (!z) r[2] = S[rnd(0, 1)](); else r.push(S[z * 2]()); return r;
    }
  );

  // ---- Bölüm üretimi ----
  var T = 32, SATIR = 13, G = 1750, ZIPLA = -640, HIZ = 168;
  var ARA = {
    duz: function (k) { k.duz(4); },
    yildizli: function (k) { var c = k.w(); k.duz(5); for (var i = 1; i < 4; i++) k.yildiz(c + i, k.h - (i === 2 ? 3 : 2)); },
    cukur: function (k) { k.duz(3); var c = k.w(); k.kolon(99); k.kolon(99); k.yildiz(c + 0.5, k.h - 3); k.duz(3); },
    basamak: function (k) { k.duz(3); k.h += k.h > 8 ? -1 : 1; /* 9'dan aşağı inmez: telefonda düğmeler buzdaki sayıyı örtmesin */ k.duz(3); },
    raf: function (k) { var c = k.w(); k.duz(6); for (var i = 2; i < 5; i++) { k.cols[c + i][k.h - 3] = "="; k.yildiz(c + i, k.h - 4); } },
    yay: function (k) { var c = k.w(); k.duz(5); k.cols[c + 2][k.h] = "Y"; for (var i = 0; i < 3; i++) k.yildiz(c + 2, k.h - 4 - i); }
  };
  function bolumKur(b, z) {
    var cols = [], L = { b: b, z: z, sert: b > 3 && b < 12, kel: b > 11 ? EK.sec(b - 11, z).w : null, yildizlar: [], esya: [], kutu: {}, buz: {}, gorev: [] };
    var k = { h: 9, cols: cols, w: function () { return cols.length; },
      kolon: function (h) { var q = []; for (var r = 0; r < SATIR; r++) q.push(r >= h ? "#" : " "); cols.push(q); return q; },
      duz: function (n) { for (var i = 0; i < n; i++) k.kolon(k.h); },
      yildiz: function (c, r) { L.yildizlar.push({ x: c * T + 16, y: r * T + 16, al: false }); } };
    function duvar(g) { var c = cols.length; k.kolon(k.h); for (var r = 0; r < k.h; r++) cols[c][r] = "K"; g.duvar = c; g.hh = k.h; k.duz(3); }
    k.duz(7); L.bas = { x: 2 * T, y: k.h * T - 28 };
    var ara = [], n = 0;
    GOREV[b](z).forEach(function (t) {
      for (var s = 0; s < 2 + (z > 0 ? 1 : 0); s++) { if (!ara.length) ara = karis(["yildizli", "cukur", "basamak", "raf", "yay"]); ARA[ara.pop()](k); }
      k.duz(3);
      var g = t, c0 = cols.length, i; g.no = n++; g.bas0 = (c0 - 1) * T; g.acik = false; g.hata = 0; g.goruldu = false; L.gorev.push(g);
      if (g.tip === "topla") {
        g.adet = 0; var m = g.hedef + 2; k.duz(m * 4);
        for (i = 0; i < m; i++) L.esya.push({ g: g, x: (c0 + 1 + i * 4) * T + 16, y: (k.h - 3) * T + 8, al: false, i: i });
        duvar(g);
      } else if (g.tip === "heykel") {
        g.adet = 0; g.yanlis = 0; k.duz(32); for (i = 0; i < 6; i++) L.esya.push({ g: g, x: (c0 + 3 + i * 5) * T + 16, y: k.h * T - 22, al: false, i: i }); heykelDiz(g); duvar(g);
      } else if (g.tip === "harf") {
        g.adet = 0; g.yanlis = 0; k.duz(g.harfler.length * 4 + 2); g.harfler.forEach(function (h, j) { L.esya.push({ g: g, h: h, x: (c0 + 2 + j * 4) * T + 16, y: (k.h - 3) * T + 8, al: false, i: j }); }); duvar(g);
      } else if (g.tip === "kutu") {
        g.ad = 0; k.duz(12); g.kutular = []; var kw = g.kw = g.kw || 2, kj;
        for (i = 0; i < 3; i++) { var kt = { g: g, k: i, c: c0 + 4 - kw + i * 3, r: k.h - 4, zip: 0, yan: false }; g.kutular.push(kt); for (kj = 0; kj < kw; kj++) { cols[kt.c + kj][kt.r] = "B"; L.kutu[(kt.c + kj) + "," + kt.r] = kt; } }
        duvar(g);
      } else {
        k.duz(1); g.once = null;
        g.buzlar.forEach(function (q) { q.g = g; q.c = cols.length; q.r = k.h; q.basti = false; q.kirik = false; for (var j = 0; j < 2; j++) { var s2 = k.kolon(99); s2[k.h] = "i"; L.buz[cols.length - 1] = q; } });
        g.son = cols.length * T; k.duz(3);
      }
    });
    ARA.yildizli(k); k.duz(4); L.bitis = (cols.length - 1) * T; L.bitisY = k.h * T; k.duz(8); k.kolon(0);
    L.g = cols; L.w = cols.length; return L;
    function heykelDiz(g) { g.diz = function () { // üç doğru, üç yanlış heykel; her baştan başlayışta yerleri değişir
      var l = karis([g.kel, g.kel, g.kel].concat(g.yanlis3)), i = 0; L.esya.forEach(function (e) { if (e.g === g) { e.kel = l[i++]; e.ok = e.kel === g.kel; e.al = false; } }); }; g.diz(); }
  }
  // Kelime Adası: heykele ya da harfe değince. İkinci yanlışta görev baştan başlar, Kuzey yolun başına döner.
  function kelimeAl(g, e) {
    var yn;
    if (g.tip === "heykel") {
      e.al = true; if (e.ok) { g.adet++; UI.ses("al", g.adet * 2); UI.parca(e.x, e.y, "#ffd75e", 10); UI.de(g.kel); if (g.adet === 3) ac(g, "Harika! " + EK.cev(g.kel)); else UI.bar(); return; }
      UI.de(e.kel); yn = "Bu " + e.kel + ", yani " + EK.kel[e.kel].tr + ". Biz " + g.kel + " arıyoruz!";
    } else {
      if (O.carp > 0) return; var ist = g.kel[g.adet];
      if (e.h === ist) { e.al = true; g.adet++; UI.ses("al", g.adet); UI.parca(e.x, e.y, "#ffd75e", 8); if (g.adet === g.kel.length) { UI.de(g.kel); ac(g, "Yazdın! " + EK.cev(g.kel)); } else UI.bar(); return; }
      O.carp = 1; yn = "Sıradaki harf " + ist + ". Kelimemiz: " + g.kel;
    }
    g.hata++; g.yanlis++; UI.ses("yanlis"); O.oy.vx = 0;
    if (g.yanlis < 2) { UI.bilgi(yn, false); return; }
    g.yanlis = 0; g.adet = 0; if (g.diz) g.diz(); else L.esya.forEach(function (q) { if (q.g === g) q.al = false; });
    O.cp = { x: g.bas0 + 4, y: g.hh * T - 30 }; O.oy.x = O.cp.x; O.oy.y = O.cp.y; O.oy.vy = 0; UI.bar(); UI.bilgi("İki yanlış oldu, baştan başlıyoruz. " + yn, false);
  }

  // ---- Oyun ----
  var O = null, L = null, TUS = { sol: false, sag: false, zipla: false };
  // UI: ekran tarafı doldurur; denetim programı boş bırakır
  var UI = { ses: function () {}, bilgi: function () {}, kart: function () {}, tekrar: function () {}, olmadi: function () {}, bar: function () {}, bitti: function () {}, parca: function () {}, de: function () {} };
  function basla(b, z) {
    L = bolumKur(b, z); TUS.sol = TUS.sag = TUS.zipla = false;
    O = { b: b, z: z, mod: "oyun", t: 0, yildiz: 0, cp: { x: L.bas.x, y: L.bas.y }, camX: 0, parca: [], carp: 0,
      oy: { x: L.bas.x, y: L.bas.y, w: 22, h: 28, vx: 0, vy: 0, yerde: false, duvar: 0, yon: 1, koyot: 0, tampon: 0, eskiZ: false, mutlu: 0 } };
  }
  function simdi() { for (var i = 0; i < L.gorev.length; i++) if (!L.gorev[i].acik) return L.gorev[i]; return null; }
  function deger(g) { return g.bas + g.yon * g.birim * g.adet; }
  function kati(c, r) { if (c < 0 || c >= L.w) return true; if (r < 0 || r >= SATIR) return false; return L.g[c][r] !== " "; }
  function tasi(o, dx, dy) {
    var v = null, c0, c1, r0, r1, c, r; o.duvar = 0; o.x += dx;
    c0 = Math.floor(o.x / T); c1 = Math.floor((o.x + o.w - 0.01) / T); r0 = Math.floor(o.y / T); r1 = Math.floor((o.y + o.h - 0.01) / T);
    for (r = r0; r <= r1; r++) { if (dx > 0 && kati(c1, r)) { o.x = c1 * T - o.w; o.vx = 0; o.duvar = 1; break; } if (dx < 0 && kati(c0, r)) { o.x = (c0 + 1) * T; o.vx = 0; o.duvar = -1; break; } }
    o.y += dy; o.yerde = false;
    c0 = Math.floor(o.x / T); c1 = Math.floor((o.x + o.w - 0.01) / T); r0 = Math.floor(o.y / T); r1 = Math.floor((o.y + o.h - 0.01) / T);
    var orta = Math.floor((o.x + o.w / 2) / T);
    for (c = c0; c <= c1; c++) { if (dy > 0 && kati(c, r1)) { o.y = r1 * T - o.h; o.vy = 0; o.yerde = true; break; } if (dy < 0 && kati(c, r0) && (!v || c === orta)) v = [c, r0]; }
    if (v) { o.y = (v[1] + 1) * T; o.vy = 0; }
    return v;
  }
  function ac(g, m) {
    g.acik = true; O.oy.mutlu = 1.2; UI.ses("kapi");
    if (g.duvar) for (var r = 0; r < g.hh; r++) { L.g[g.duvar][r] = " "; UI.parca(g.duvar * T + 16, r * T + 16, "#dff1ff", 3); }
    UI.bilgi(m, true); UI.bar();
  }
  function kapiyaVur(g) {
    if (O.carp > 0) return; O.carp = 1;
    if (g.kel) { UI.ses("tok"); UI.de(g.kel); UI.bilgi(g.tip === "heykel" ? (3 - g.adet) + " tane " + g.kel + " heykeli daha var, geri dön!" : "Kelime bitmedi. Sıradaki harf: " + g.kel[g.adet], false); return; }
    var f = g.hedef - g.adet, v = deger(g), ist = g.bas + g.yon * g.birim * g.hedef;
    if (g.tur === "fok") {
      if (f > 0) { UI.ses("tok"); UI.bilgi("Kovada " + v + " balık var. " + (f === 1 ? "Bir fok daha doyar!" : "Daha doyacak fok var!"), false); return; }
      ac(g, v ? "Balıklar bitti, " + v + " tane arttı!" : "Bütün balıklar paylaşıldı!"); return;
    }
    if (f > 0 && g.yaz) { UI.ses("tok"); UI.bilgi("Daha bitmedi! Şimdi " + g.yaz(v) + ".", false); return; }
    if (f < 0 && (g.yaz || L.sert)) { // Kule ve Yıldız Adası: fazla alırsa doğru yol gösterilir, yeni sayılarla baştan
      var yol = [], y, n = 0; g.hata++; for (y = 0; y <= g.hedef; y++) yol.push((g.yaz || String)(g.bas + g.yon * g.birim * y));
      do { y = GOREV[L.b](L.z)[g.no]; } while ((y.hedef !== g.hedef || y.baslik === g.baslik) && n++ < 60);
      if (y.hedef === g.hedef && y.baslik !== g.baslik) ["bas", "birim", "baslik", "anlat", "yaz", "resim", "son"].forEach(function (k) { g[k] = y[k]; });
      g.adet = 0; L.esya.forEach(function (e) { if (e.g === g) e.al = false; }); UI.ses("yanlis"); UI.bar(); O.mod = "kart"; O.oy.vx = 0; TUS.sol = TUS.sag = TUS.zipla = false;
      UI.olmadi("Fazla oldu! Doğrusu " + g.hedef + " taneydi:<br><b>" + yol.join(" → ") + "</b>", g); return;
    }
    if (f > 0) { g.hata++; UI.ses("tok"); UI.bilgi("Henüz olmadı: " + (g.yon > 0 ? "kızakta " + v + " var. " : "sepette " + v + " balık var. ") + (g.tur === "kristal" ? f + " kutu daha topla." : f * g.birim + " tane daha " + (g.yon > 0 ? "topla." : "dağıt.")), false); return; }
    if (f < 0) { // fazla: kapı açılmaz, baştan sayılır (01.01.2027, kullanıcı)
      g.hata++; g.adet = 0; L.esya.forEach(function (e) { if (e.g === g) e.al = false; }); UI.ses("yanlis"); UI.bar();
      UI.bilgi((g.tur === "kristal" ? -f + " kutu" : -f * g.birim + " tane") + " fazla" + (g.yon > 0 ? " topladın" : " verdin") + ". Kapı açılmadı, geri dön ve baştan say: " + g.baslik, false); return;
    }
    ac(g, "Tam isabet! " + (g.yaz ? g.yaz(ist) : g.baslik + " = " + ist));
  }
  function cevapli(a) { return a.cev ? a.cev : a.res ? a.s + " " + a.d : a.s.indexOf("= ?") > 0 ? a.s.replace("= ?", "= " + a.d) : a.s + " " + a.d; }
  // Kutuda iki yanlış: kapı açılmaz; çözüm gösterilir, aynı türden yeni soru baştan başlar (01.01.2027, kullanıcı)
  function yeniSoru(g) {
    var eski = { baslik: g.baslik, adimlar: g.adimlar }, y, n = 0;
    do { y = GOREV[L.b](L.z)[g.no]; } while (String(y.adimlar.map(cevapli)) === String(eski.adimlar.map(cevapli)) && n++ < 20);
    g.baslik = y.baslik; g.adimlar = y.adimlar; g.ad = 0; g.bul = []; g.yanlis = 0; g.kutular.forEach(function (q) { q.yan = false; });
    O.mod = "kart"; O.oy.vx = 0; TUS.sol = TUS.sag = TUS.zipla = false; UI.bar(); UI.tekrar(eski, g);
  }
  function kafaVurdu(c, r) {
    var k = L.kutu[c + "," + r]; if (!k) { UI.ses("tok"); return; }
    k.zip = 0.16; var g = k.g; if (g !== simdi() || k.yan) { UI.ses("tok"); return; }
    var a = g.adimlar[g.ad];
    if (k.k !== a.dk) { k.yan = true; g.hata++; g.yanlis = (g.yanlis || 0) + 1; UI.ses("yanlis"); if (g.yanlis >= (L.sert ? 1 : 2)) { yeniSoru(g); return; } if (a.de) UI.de(a.sec[k.k]); UI.bilgi(typeof a.ipucu === "function" ? a.ipucu(a.sec[k.k]) : a.ipucu, false); return; }
    UI.ses("dogru"); UI.parca((k.c + g.kw / 2) * T, k.r * T, "#ffd75e", 12); O.oy.mutlu = 0.8; if (a.de) UI.de(a.de);
    g.kutular.forEach(function (q) { q.yan = false; });
    var ok = cevapli(a); (g.bul = g.bul || []).push(a.d);
    if (g.ad < g.adimlar.length - 1) { g.ad++; UI.bilgi("Doğru! " + ok, true); UI.bar(); if (g.hedef) UI.de(g.adimlar[g.ad].de, 1200); } else ac(g, "Doğru! " + ok);
  }
  function buzaBas() {
    var oy = O.oy, c = Math.floor((oy.x + oy.w / 2) / T), q = L.buz[c]; if (!q || Math.abs(oy.y + oy.h - q.r * T) > 2 || q.kirik) return;
    if (q.ok) { if (!q.basti) { q.basti = true; q.g.once = q.n; UI.ses("buz", q.c % 24); UI.bar(); } O.cp = { x: q.c * T + 20, y: q.r * T - 30 }; return; }
    q.kirik = true; q.g.hata++; L.g[q.c][q.r] = L.g[q.c + 1][q.r] = " "; UI.ses("catla"); UI.parca(q.c * T + 32, q.r * T + 8, "#e8f6ff", 14);
    var g = q.g, ip = g.ipucu(g.once, q.n); g.yanlis = (g.yanlis || 0) + 1;
    if (g.yanlis < 2 && !L.sert) { UI.bilgi("Çat! " + ip, false); return; }
    g.yanlis = 0; g.once = null; // ikinci yanlış: buzlar yenilenir, yolun başına dönülür
    if (L.sert) { var yb = GOREV[L.b](L.z)[g.no]; g.baslik = yb.baslik; g.ipucu = yb.ipucu; g.buzlar.forEach(function (b, k) { b.n = yb.buzlar[k].n; b.ok = yb.buzlar[k].ok; }); }
    g.buzlar.forEach(function (b) { b.basti = b.kirik = false; L.g[b.c][b.r] = L.g[b.c + 1][b.r] = "i"; });
    O.cp = { x: g.buzlar[0].c * T - 44, y: q.r * T - 30 }; oy.x = O.cp.x; oy.y = O.cp.y; oy.vx = oy.vy = 0; UI.bar(); UI.bilgi((L.sert ? "Yanlış buz! Başa döndün, sayılar değişti. Doğrusu: " : "İki yanlış oldu, yolun başına döndün. ") + ip, false);
  }
  function guncelle(dt) {
    if (!O || O.mod !== "oyun") return;
    var n = Math.max(1, Math.ceil(dt * 120)), h = dt / n, oy = O.oy; O.t += dt;
    if (TUS.zipla && !oy.eskiZ) oy.tampon = 0.14; if (!TUS.zipla && oy.vy < -300 && !oy.yayda) oy.vy = -300; oy.eskiZ = TUS.zipla;
    for (var s = 0; s < n; s++) {
      var yon = (TUS.sag ? 1 : 0) - (TUS.sol ? 1 : 0);
      if (yon) { oy.vx += yon * (oy.yerde ? 1300 : 950) * h; oy.yon = yon; } else { var f = (oy.yerde ? 1500 : 500) * h; oy.vx = Math.abs(oy.vx) <= f ? 0 : oy.vx - Math.sign(oy.vx) * f; }
      oy.vx = Math.max(-HIZ, Math.min(HIZ, oy.vx)); oy.koyot = oy.yerde ? 0.12 : oy.koyot - h; oy.tampon -= h;
      if (oy.tampon > 0 && oy.koyot > 0) { oy.vy = ZIPLA; oy.koyot = oy.tampon = 0; oy.yerde = false; UI.ses("zipla"); }
      oy.vy = Math.min(700, oy.vy + G * h); if (oy.vy > 0) oy.yayda = false;
      var v = tasi(oy, oy.vx * h, oy.vy * h); if (v) kafaVurdu(v[0], v[1]);
      if (oy.yerde) {
        var c = Math.floor((oy.x + oy.w / 2) / T), r = Math.floor((oy.y + oy.h + 2) / T);
        if (kati(c, r) && r < SATIR) { var t = L.g[c][r]; if (t === "Y") { oy.vy = -860; oy.yerde = false; oy.yayda = true; oy.koyot = 0; UI.ses("yay"); } else if (t === "i") buzaBas(); else if (t === "#" && c > 0 && c < L.w - 1 && L.g[c - 1][r] === "#" && L.g[c + 1][r] === "#") O.cp = { x: c * T + 5, y: r * T - 30 }; }
      }
      var g = simdi();
      if (g) {
        if (!g.goruldu && oy.x > g.bas0 && oy.yerde) { g.goruldu = true; oy.vx = 0; O.mod = "kart"; TUS.sol = TUS.sag = TUS.zipla = false; UI.bar(); UI.kart(g); return; }
        if ((g.tip === "topla" || g.kel) && oy.duvar === 1 && oy.x + oy.w >= g.duvar * T - 1) kapiyaVur(g);
        if (g.tip === "buz" && oy.x > g.son && oy.yerde) ac(g, "Buz yolunu geçtin!");
      }
      if (oy.y > SATIR * T + 40) { oy.x = O.cp.x; oy.y = O.cp.y; oy.vx = oy.vy = 0; UI.ses("su"); }
      if (oy.x > L.bitis && !g) { O.mod = "bitti"; TUS.sol = TUS.sag = TUS.zipla = false; UI.bitti(); return; }
    }
    O.carp -= dt; if (oy.mutlu > 0) oy.mutlu -= dt;
    var mx = oy.x + oy.w / 2, my = oy.y + oy.h / 2;
    L.yildizlar.forEach(function (y) { if (!y.al && Math.abs(y.x - mx) < 22 && Math.abs(y.y - my) < 26) { y.al = true; O.yildiz++; UI.ses("yildiz"); UI.parca(y.x, y.y, "#ffe58a", 5); } });
    var g2 = simdi();
    if (g2 && g2.tip === "topla" && g2.goruldu) L.esya.forEach(function (e) {
      if (e.g !== g2 || e.al || Math.abs(e.x - mx) > 19 || Math.abs(e.y - my) > 28) return;
      if (g2.yon < 0 && deger(g2) < g2.birim) { if (O.carp <= 0) { O.carp = 1; UI.ses("tok"); UI.bilgi("Balık yetmiyor, kapıya git!", false); } return; }
      var o1 = Math.floor(deger(g2) / g2.birim / 10); e.al = true; g2.adet++; var o2 = Math.floor(deger(g2) / g2.birim / 10);
      UI.parca(e.x, e.y, "#fff", 8);
      if (g2.son && o1 !== o2 && !(g2.yon < 0 && deger(g2) % (10 * g2.birim) === 0)) { UI.ses("hop"); UI.bilgi("Hop! " + g2.son, true); } else UI.ses("al", g2.adet);
      UI.bar();
    });
    if (g2 && g2.kel && g2.goruldu) { var de = L.esya.filter(function (e) { return e.g === g2 && !e.al && Math.abs(e.x - mx) < 20 && Math.abs(e.y - my) < (g2.tip === "heykel" ? 36 : 28); })[0]; if (de) kelimeAl(g2, de); }
    L.gorev.forEach(function (q) { if (q.kutular) q.kutular.forEach(function (k) { if (k.zip > 0) k.zip -= dt; }); });
  }
  function hataSay() { return L.gorev.reduce(function (a, g) { return a + g.hata; }, 0); }

  // ---- Çizim (tuval) ----
  var kok = document.getElementById("kkz"), tuval = null, cx = null, W = 0, H = 0, SC = 1, DPR = 1, sonZ = 0, raf = 0;
  if (!kok) return;
  var AZ = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function kq(s) { return kok.querySelector(s); }
  function kare(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  function elips(c, x, y, a, b, f) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 6.3); c.fillStyle = f; c.fill(); }
  function yildizYol(c, x, y, r) { c.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }
  function yazi(c, t, x, y, b, f, k) { c.font = "800 " + b + "px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; if (k) { c.lineWidth = b / 4; c.lineJoin = "round"; c.strokeStyle = k; c.strokeText(t, x, y); } c.fillStyle = f; c.fillText(t, x, y); }
  function boyutla() {
    if (!tuval) return; var p = tuval.parentNode, w = p.clientWidth || 340, h = kok.classList.contains("tam") ? p.clientHeight : Math.round(w < 560 ? Math.min(440, w * 1.12) : Math.min(470, w * 0.56));
    DPR = Math.min(2, window.devicePixelRatio || 1); W = w; H = h; tuval.width = w * DPR; tuval.height = h * DPR; tuval.style.width = w + "px"; tuval.style.height = h + "px"; SC = H / (SATIR * T);
    if (W / SC < 10.5 * T) SC = W / (10.5 * T); // dar ekranda üç kutu da görünsün
  }
  function kuzey(c, o, z) { // yavru penguen: tombul, atkısı uzun
    var kos = o.yerde && Math.abs(o.vx) > 15, s = kos ? Math.sin(z * 17) : 0, m = o.mutlu > 0;
    c.save(); c.translate(o.x + o.w / 2, o.y + o.h); if (o.yon < 0) c.scale(-1, 1); if (o.yerde && !kos) c.scale(1 + Math.sin(z * 3) * 0.02, 1 - Math.sin(z * 3) * 0.02); c.rotate(kos ? s * 0.07 : 0);
    c.strokeStyle = "#e2383f"; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(-7, -17); c.quadraticCurveTo(-17, -15 + s * 3, -19 - (kos ? 5 : 0), o.yerde ? -4 : -21); c.stroke();
    elips(c, -6, -1 + Math.max(0, s) * -4, 6, 3.2, "#f6a02c"); elips(c, 6, -1 + Math.max(0, -s) * -4, 6, 3.2, "#f6a02c");
    elips(c, 0, -13, 14, 13.5, "#3b4a68"); elips(c, 2.5, -11, 9.5, 10.5, "#fff");
    elips(c, 0, -28, 12, 11, "#3b4a68"); elips(c, 3.5, -27, 8.5, 8, "#fff");
    c.save(); c.translate(-9, -17); c.rotate(m || !o.yerde ? 2.2 + Math.sin(z * 22) * 0.3 : 0.35 + s * 0.4); elips(c, 0, 7, 3.6, 8, "#2f3c56"); c.restore();
    c.strokeStyle = "#e2383f"; c.lineWidth = 6; c.beginPath(); c.moveTo(-9, -18); c.quadraticCurveTo(1, -14, 11, -18); c.stroke();
    if (m) { c.strokeStyle = "#1d2433"; c.lineWidth = 1.8; c.beginPath(); c.arc(1, -28, 2.3, Math.PI, 0); c.moveTo(10.3, -28); c.arc(8, -28, 2.3, Math.PI, 0); c.stroke(); } else { elips(c, 1, -29, 2, 2.6, "#1d2433"); elips(c, 8, -29, 2, 2.6, "#1d2433"); elips(c, 1.7, -30, 0.8, 0.9, "#fff"); elips(c, 8.7, -30, 0.8, 0.9, "#fff"); }
    elips(c, -2, -25, 2.2, 1.4, "rgba(255,120,130,.55)");
    c.fillStyle = "#f6a02c"; c.beginPath(); c.moveTo(3, -27); c.lineTo(13, -24.5); c.lineTo(3, -22.5); c.closePath(); c.fill();
    c.strokeStyle = "#3b4a68"; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-1, -38); c.quadraticCurveTo(-3, -44, 2, -44); c.stroke();
    c.restore();
  }
  function esyaCiz(c, e, z) {
    if (e.g.kel) { (e.g.tip === "heykel" ? EK.heykel : EK.harf)(c, e, z); return; }
    var g = e.g, x = e.x, y = e.y + Math.sin(z * 2.4 + e.i) * 2.5;
    if (g.tur === "yavru") { // yuvada yavru kuş
      c.save(); c.translate(x, e.y); elips(c, 0, 11, 18, 7, "#8b5e34"); elips(c, 0, 8, 15, 4, "#6b4526"); var ag = e.al ? 0 : 3 + Math.sin(z * 9 + e.i) * 2; elips(c, 0, -1, 11, 11, "#ffd95a"); elips(c, -4, -4, 1.8, 2.2, "#33250f"); elips(c, 4, -4, 1.8, 2.2, "#33250f");
      c.fillStyle = "#f08a24"; c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.lineTo(0, 3 + ag); c.closePath(); c.fill(); if (e.al) yazi(c, "♥", 0, -20, 15, "#e2486b", "#fff"); else if (g.birim > 1) yazi(c, "10", 0, -21, 15, "#1d2433", "#fff"); c.restore(); return; }
    if (g.tur === "fok") { c.save(); c.translate(x, e.y); elips(c, 0, 13, 21, 5, "#dfeeff"); elips(c, -3, 3, 17, 11, "#8fa3c4"); c.beginPath(); c.moveTo(-17, 5); c.lineTo(-27, -4); c.lineTo(-25, 8); c.closePath(); c.fillStyle = "#7d92b6"; c.fill(); elips(c, 9, -6, 10, 10, "#9fb2d1"); elips(c, 14, -3, 6, 5, "#c5d3ea"); elips(c, 7, -9, 1.8, 2.3, "#1d2433"); elips(c, 15, -9, 1.8, 2.3, "#1d2433"); elips(c, 14, -5, 2.4, 1.7, "#1d2433"); if (e.al) yazi(c, "♥", 6, -25, 15, "#ff6f8d", "#fff"); else { kare(c, -7, -35, 30, 18, 9); c.fillStyle = "#fff"; c.fill(); balik(c, 2, -26, 0.6); yazi(c, String(g.birim), 15, -25.5, 13, "#1d2433"); } c.restore(); return; }
    if (e.al) return;
    if (g.resim) { (g.tur === "yildiz" ? EK.esya : esyaKule)(c, g, x, y); return; }
    if (g.tur === "kar") { elips(c, x, y, 12, 12, "#9fc4de"); elips(c, x - 1, y - 1, 11, 11, "#fff"); elips(c, x + 3, y + 4, 5, 4, "rgba(150,190,220,.35)"); return; }
    if (g.tur === "top10") { elips(c, x, y, 17, 17, "#8fb8d6"); elips(c, x - 1, y - 1, 16, 16, "#fff"); yazi(c, "10", x, y, 16, "#2f6f9f"); return; }
    kare(c, x - 18, y - 16, 36, 32, 8); c.fillStyle = "#efe6ff"; c.fill(); c.strokeStyle = "#8a63d2"; c.lineWidth = 2.5; c.stroke(); // kristal kutusu
    [-9, 0, 9].forEach(function (d, i) { c.fillStyle = ["#b28cf0", "#f08cc4", "#7fb8f5"][i]; c.beginPath(); c.moveTo(x + d, y - 22); c.lineTo(x + d + 5, y - 15); c.lineTo(x + d - 5, y - 15); c.closePath(); c.fill(); });
    yazi(c, String(g.birim), x, y + 1, 19, "#4b2a8c");
  }
  function balik(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); elips(c, 0, 0, 10, 6, "#5aa9e0"); c.fillStyle = "#3f8cc4"; c.beginPath(); c.moveTo(-8, 0); c.lineTo(-16, -6); c.lineTo(-16, 6); c.closePath(); c.fill(); elips(c, 5, -1, 1.4, 1.6, "#12202e"); c.restore(); }
  function dekor(c, b, x, y, n) { // zemin süsleri
    if (b > 3) { (b > 11 ? EK.dekorK : b > 7 ? EK.dekor : dekorKule)(c, b, x, y, n); return; }
    if (b === 0) { if (n % 2) { c.fillStyle = "#f2a7a0"; c.beginPath(); c.arc(x, y, 7, Math.PI, 0); c.fill(); c.strokeStyle = "#d9827a"; c.lineWidth = 1.2; [-3, 0, 3].forEach(function (d) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + d * 1.5, y - 6); c.stroke(); }); } else { c.fillStyle = "#c98b55"; c.fillRect(x - 2, y - 26, 4, 26); kare(c, x - 15, y - 34, 30, 12, 4); c.fillStyle = "#e7b27c"; c.fill(); } }
    else if (b === 1) { c.fillStyle = "#7a5233"; c.fillRect(x - 3, y - 10, 6, 10); [0, 1, 2].forEach(function (i) { c.fillStyle = ["#2f7d53", "#379160", "#42a56f"][i]; c.beginPath(); c.moveTo(x - 20 + i * 4, y - 8 - i * 14); c.lineTo(x, y - 34 - i * 13); c.lineTo(x + 20 - i * 4, y - 8 - i * 14); c.closePath(); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(x - 6, y - 26 - i * 13); c.lineTo(x, y - 34 - i * 13); c.lineTo(x + 6, y - 26 - i * 13); c.closePath(); c.fill(); }); }
    else if (b === 2) [[-9, 16, "#b28cf0"], [0, 28, "#d9b8ff"], [9, 19, "#8cb4f5"]].forEach(function (q) { c.fillStyle = q[2]; c.beginPath(); c.moveTo(x + q[0] - 6, y); c.lineTo(x + q[0] - 3, y - q[1]); c.lineTo(x + q[0] + 2, y - q[1] - 5); c.lineTo(x + q[0] + 6, y); c.closePath(); c.fill(); });
    else { elips(c, x, y - 9, 12, 10, "#fff"); elips(c, x, y - 25, 9, 9, "#fff"); elips(c, x - 3, y - 27, 1.3, 1.5, "#222"); elips(c, x + 3, y - 27, 1.3, 1.5, "#222"); c.fillStyle = "#f08a24"; c.beginPath(); c.moveTo(x, y - 25); c.lineTo(x + 9, y - 23); c.lineTo(x, y - 22); c.closePath(); c.fill(); c.fillStyle = "#c2563c"; c.fillRect(x - 9, y - 35, 18, 4); c.fillRect(x - 5, y - 43, 10, 9); }
  }
  // Konuşma balonu: penguenle yürür, tek adım yazar. alt: balonun alt kenarı
  function balon(c, l, px, bas, alt, x0, gw, ust) {
    var en = Math.min(270, gw - 44), s = [], w = 0, h = 14, X, Y; c.textAlign = "center"; c.textBaseline = "middle";
    l.forEach(function (q, i) { var b = i ? 17 : 25, d = ""; c.font = "800 " + b + "px Inter, system-ui, sans-serif"; String(q).split(" ").forEach(function (k) { var y = d ? d + " " + k : k; if (d && c.measureText(y).width > en) { s.push([d, b, i]); d = k; } else d = y; }); s.push([d, b, i]); });
    s.forEach(function (q) { c.font = "800 " + q[1] + "px Inter, system-ui, sans-serif"; w = Math.max(w, c.measureText(q[0]).width); h += q[1] * 1.24; }); w += 30;
    X = Math.max(x0 + 7, Math.min(x0 + gw - w - 7, px - w / 2)); Y = Math.max(ust + 7, alt - h);
    O.balY = O.balY === undefined || Math.abs(O.balY - Y) > 160 ? Y : O.balY + (Y - O.balY) * 0.16; Y = O.balY;
    var k = Math.max(X + 24, Math.min(X + w - 24, px)), ty = Math.min(bas - 5, Y + h + 34); c.fillStyle = "#fff"; c.strokeStyle = "#1d2433"; c.lineWidth = 3; c.lineJoin = "round";
    c.beginPath(); if (c.roundRect) c.roundRect(X, Y, w, h, 15); else c.rect(X, Y, w, h); c.fill(); c.stroke();
    if (ty > Y + h + 5) { c.beginPath(); c.moveTo(k - 10, Y + h - 1); c.lineTo(k + (px - k) * 0.5, ty); c.lineTo(k + 10, Y + h - 1); c.fill(); c.stroke(); c.fillRect(k - 11, Y + h - 5, 22, 5); }
    var y = Y + 7; s.forEach(function (q) { y += q[1] * 0.62; c.font = "800 " + q[1] + "px Inter, system-ui, sans-serif"; c.fillStyle = q[2] ? "#146c43" : "#1d2433"; c.fillText(q[0], X + w / 2, y); y += q[1] * 0.62; });
  }
  function degerYaz(g) { return (g.yon < 0 ? "−" : "+") + (g.tur === "dilim" ? "1/" + g.baslik.split(" → ")[0].split("/")[1] : g.birim + (g.tur === "dakika" ? " dakika" : "")); }
  function balonYaz(g) { // şu an yapılacak tek iş
    var n, v;
    if (g.tip === "kutu") { if (g.kw > 2) return g.hedef ? [g.adimlar[g.ad].de] : null; return [g.adimlar[g.ad].s.replace(/ ([+−×÷=]) /g, "\u00a0$1\u00a0")].concat((g.bul || []).length ? ["✓ " + g.bul.join("   ✓ ")] : []); }
    if (g.tip === "heykel") return [g.kel, "♥".repeat(g.adet) + "♡".repeat(3 - g.adet)];
    if (g.tip === "buz") return [g.baslik, g.once === null ? "Başla: " + g.buzlar[0].n : "Son: " + g.once];
    if (g.tip !== "topla") return null;
    if (g.tur === "fok") return ["Her foka " + g.birim + " balık!", "Kovada " + (g.bas - g.adet * g.birim) + " balık"];
    if (g.yaz) { v = g.yaz(g.bas + g.yon * g.birim * g.adet); n = g.yaz(g.bas + g.yon * g.birim * g.hedef); // hedef, şimdi, her parçanın değeri
      return [g.baslik.indexOf("→") < 0 ? g.birim * g.hedef + (g.yon < 0 ? " azalt!" : " daha ekle!") : g.tur === "dakika" ? "Saati " + n + " yap!" : n + (g.yon < 0 ? " kalana kadar topla!" : " olana kadar topla!"), "Şimdi " + v, { dakika: "Her kum saati ", para: "Her para ", dilim: "Her dilim ", yildiz: "Her yıldız " }[g.tur] + degerYaz(g)]; }
    n = g.tur === "kristal" ? g.hedef : g.hedef * g.birim; v = g.tur === "kristal" ? g.adet : g.adet * g.birim; if (v === n) return ["Kapıya git! →"];
    return [n + (g.tur === "kristal" ? " kutu topla!" : g.yon < 0 ? " balık ver!" : " tane daha topla!"), v + " / " + n];
  }
  function ciz() {
    if (!cx || !L) return;
    var c = cx, B = BOLGE[L.b], z = performance.now() / 1000, oy = O.oy, gw = W / SC, gh = H / SC, hx, i;
    var hedef = Math.max(0, Math.min(L.w * T - gw, oy.x + oy.w / 2 - gw * 0.42)), g = simdi();
    if (g && g.tip === "kutu" && g.goruldu) { var o0 = g.kutular[0].c * T, o1 = (g.kutular[2].c + g.kw) * T; hedef = Math.max(Math.min(hedef, o0 - 14), o1 + 14 - gw); }
    O.camX += (hedef - O.camX) * (Math.abs(hedef - O.camX) > gw ? 1 : 0.14); var x0 = O.camX, yk = gh - SATIR * T;
    c.setTransform(DPR, 0, 0, DPR, 0, 0); var gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, B.gok[0]); gr.addColorStop(1, B.gok[1]); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.scale(SC, SC);
    if (B.gece) { for (i = 0; i < 40; i++) { c.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(z + i)); elips(c, (i * 97.3) % gw, (i * 53.7) % (gh * 0.55), 1.3, 1.3, "#fff"); } c.globalAlpha = 1; for (i = 0; i < 3; i++) { c.strokeStyle = ["rgba(90,240,180,.28)", "rgba(120,200,255,.22)", "rgba(200,130,255,.2)"][i]; c.lineWidth = 26; c.beginPath(); for (hx = -20; hx <= gw + 20; hx += 20) c.lineTo(hx, 62 + i * 24 + Math.sin(hx / 70 + z * 0.5 + i) * 16); c.stroke(); } if (L.b > 7) EK.gok(c, L.b, gw, z); }
    else { elips(c, gw - 62, 52, 24, 24, L.b === 2 ? "#ffe3b0" : "#fff3b8"); for (i = 0; i < 4; i++) { hx = ((i * 190 - x0 * 0.12 + z * 5) % (gw + 200) + gw + 200) % (gw + 200) - 100; elips(c, hx, 50 + i % 2 * 42, 30, 11, "rgba(255,255,255,.75)"); elips(c, hx + 8, 41 + i % 2 * 42, 16, 11, "rgba(255,255,255,.75)"); } }
    [0, 1].forEach(function (k) { c.fillStyle = B.dag[k]; c.beginPath(); c.moveTo(0, gh); var of = x0 * (0.2 + k * 0.18); for (hx = 0; hx <= gw + 16; hx += 16) { var u = (hx + of) / (k ? 88 : 150); c.lineTo(hx, yk + (k ? 285 : 245) - Math.abs(Math.sin(u)) * (k ? 52 : 100) - Math.sin(u * 2.3) * 12); } c.lineTo(gw, gh); c.fill(); });
    c.fillStyle = B.su; c.fillRect(0, yk + 11.3 * T, gw, gh); c.fillStyle = "rgba(255,255,255,.3)"; for (i = 0; i < gw / 40 + 1; i++) c.fillRect((i * 40 - x0 % 40), yk + 11.45 * T + Math.sin(z * 2 + i) * 2, 18, 2);
    c.translate(-x0, yk);
    var cA = Math.max(0, Math.floor(x0 / T) - 1), cB = Math.min(L.w - 2, Math.ceil((x0 + gw) / T)), col, r;
    for (col = cA; col <= cB; col++) { var us = L.g[col].indexOf("#"); if (us > 0 && col % 7 === 3 && L.g[col][us - 1] === " " && L.g[col - 1][us] === "#" && L.g[col + 1][us] === "#") dekor(c, L.b, col * T + 16, us * T + 1, col); }
    // bitiş: sıcak çadır ve bayrak
    var bx = L.bitis + 46, by = L.bitisY; c.fillStyle = "#e8563f"; c.beginPath(); c.moveTo(bx - 42, by); c.lineTo(bx, by - 74); c.lineTo(bx + 42, by); c.closePath(); c.fill(); c.fillStyle = "#ffcf5c"; c.beginPath(); c.moveTo(bx - 15, by); c.lineTo(bx, by - 42); c.lineTo(bx + 15, by); c.closePath(); c.fill(); c.strokeStyle = "#7a5233"; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, by - 72); c.lineTo(bx, by - 98); c.stroke(); c.fillStyle = B.renk; c.beginPath(); c.moveTo(bx + 1, by - 98); c.lineTo(bx + 24, by - 91 + Math.sin(z * 5) * 2); c.lineTo(bx + 1, by - 83); c.fill();
    for (col = cA; col <= cB; col++) for (r = 0; r < SATIR + 4; r++) {
      var t = r < SATIR ? L.g[col][r] : L.g[col][SATIR - 1] === "#" ? "#" : " ", x = col * T, y = r * T; if (t === " " || t === "B") continue;
      if (t === "#" || t === "Y") { c.fillStyle = B.yer; c.fillRect(x, y, T + 0.6, T + 0.6); if ((col * 7 + r * 5) % 6 === 0) elips(c, x + 18, y + 20, 4, 2.5, "rgba(0,0,0,.1)"); if (r > 0 && L.g[col][r - 1] !== "#" && r < SATIR) { c.fillStyle = B.ust; kare(c, x - 1, y - 3, T + 2, 11, 4); c.fill(); elips(c, x + 9, y + 8, 8, 4, B.ust); elips(c, x + 24, y + 7, 7, 3, B.ust); }
        if (t === "Y") { elips(c, x + 16, y - 1, 21, 8, "#ff9ec2"); elips(c, x + 16, y - 4, 18, 6, "#ffc6dc"); yazi(c, "▲", x + 16, y - 4, 9, "#e0568a"); } }
      else if (t === "=") { kare(c, x - 0.5, y + 3, T + 1, 15, 5); c.fillStyle = "#bfe3f7"; c.fill(); c.fillStyle = "#fff"; c.fillRect(x, y + 1, T, 5); }
      else if (t === "K") { c.fillStyle = "#cfeafb"; c.fillRect(x + 2, y, T - 4, T); c.fillStyle = "#eef9ff"; c.fillRect(x + 6, y + 2, 5, T - 4); c.strokeStyle = "#8fc4e2"; c.lineWidth = 1.5; c.strokeRect(x + 2, y + 0.5, T - 4, T - 1); }
    }
    L.gorev.forEach(function (q) { if (q.duvar && !q.acik && q.duvar >= cA && q.duvar <= cB + 1) { var dx = q.duvar * T + 16, dy = q.hh * T - 60; elips(c, dx, dy, 15, 15, q === g && q.goruldu ? "#ffcf3f" : "#9db4c6"); yazi(c, B.isaret, dx, dy + 1, 19, "#3d2a00"); } });
    Object.keys(L.buz).forEach(function (k) { var q = L.buz[k]; if (+k !== q.c || q.c < cA - 1 || q.c > cB + 1) return; var X = q.c * T, Y = q.r * T;
      if (q.kirik) { c.globalAlpha = 0.7; c.fillStyle = "#e3f4ff"; [[6, 8, 12], [26, 16, 15], [46, 9, 12]].forEach(function (p) { c.save(); c.translate(X + p[0], 11.4 * T + Math.sin(z * 2 + p[0]) * 2); c.rotate(p[0]); c.fillRect(-p[2] / 2, -4, p[2], 7); c.restore(); }); c.globalAlpha = 1; return; }
      kare(c, X + 1.5, Y, 2 * T - 3, 27, 7); c.fillStyle = q.basti ? "#8fe3b0" : "#d8f0ff"; c.fill(); c.strokeStyle = q.basti ? "#2e9d5b" : "#7db9dc"; c.lineWidth = 2; c.stroke(); c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(X + 8, Y + 3, 2 * T - 20, 3); yazi(c, String(q.n), X + T, Y + 15.5, 18, "#12304a"); });
    L.yildizlar.forEach(function (y) { if (y.al || y.x < x0 - 20 || y.x > x0 + gw + 20) return; yildizYol(c, y.x, y.y + Math.sin(z * 3 + y.x) * 2, 9); c.fillStyle = "#ffd23f"; c.fill(); c.strokeStyle = "#e39a12"; c.lineWidth = 1.5; c.stroke(); });
    L.esya.forEach(function (e) { if (e.x < x0 - 40 || e.x > x0 + gw + 40 || (e.g.acik && !(e.al && e.g.yon < 0))) return; if (e.g !== g && !e.al) c.globalAlpha = 0.35; esyaCiz(c, e, z); c.globalAlpha = 1; });
    L.gorev.forEach(function (q) { if (q.tip !== "kutu" || q.kutular[2].c < cA - 2 || q.kutular[0].c > cB + 2) return; q.kutular.forEach(function (k) {
      var X = k.c * T, Y = k.r * T - (k.zip > 0 ? Math.sin(k.zip / 0.16 * Math.PI) * 8 : 0), son = q.acik, d = q.adimlar[q.ad], bos = q !== g || !q.goruldu;
      var kn = q.kw * T, ko = X + kn / 2, kt = String(d.sec[k.k]); if (d.rsm && !bos) EK.hedefCiz(c, kt, ko, Y, son && k.k === d.dk);
      kare(c, X + 1, Y + 1, kn - 2, T - 1, 9); c.fillStyle = son ? (k.k === d.dk ? "#8fe3b0" : "#d5dde5") : k.yan ? "#c3cbd4" : bos ? "#f3d48a" : "#ffc940"; c.fill(); c.lineWidth = 2.5; c.strokeStyle = son || k.yan ? "#8b98a6" : "#b97a12"; c.stroke();
      if (bos && !son) yazi(c, "?", ko, Y + 17, 19, "#7a5208"); else { yazi(c, d.rsm ? son && k.k === d.dk ? "✓" : "▲" : kt, ko, Y + 17, q.kw > 2 ? Math.min(20, 150 / kt.length) : 21, k.yan ? "#7d8792" : "#33230a"); if (k.yan) { c.strokeStyle = "#d64545"; c.lineWidth = 3; c.beginPath(); c.moveTo(X + 14, Y + 17); c.lineTo(X + kn - 14, Y + 17); c.stroke(); } } }); });
    kuzey(c, oy, z);
    if (g && g.goruldu && O.mod === "oyun") { var bl = balonYaz(g); if (bl) balon(c, bl, oy.x + oy.w / 2, g.tip === "kutu" ? g.kutular[0].r * T - (g.hedef ? 78 : 1) : oy.y - 4, g.tip === "kutu" ? g.kutular[0].r * T - (g.hedef ? 84 : 14) : g.tip === "buz" ? oy.y - 24 : Math.min(oy.y - 24, (g.hh ? g.hh * T : oy.y + 30) - 4.5 * T), x0, gw, -yk); else O.balY = undefined; }
    O.parca = O.parca.filter(function (p) { p.t -= 0.016; p.x += p.vx * 0.016; p.y += p.vy * 0.016; p.vy += 8; if (p.t <= 0) return false; c.globalAlpha = Math.min(1, p.t * 2.5); elips(c, p.x, p.y, p.r, p.r, p.f); c.globalAlpha = 1; return true; });
    if ((L.b > 0 && L.b < 4) || L.b === 13 || L.b === 14) { c.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0); c.fillStyle = "rgba(255,255,255,.8)"; for (i = 0; i < (AZ ? 0 : 22); i++) c.fillRect(((i * 71 + Math.sin(z + i) * 14 - x0 * 0.5) % gw + gw) % gw, (i * 43 + z * (22 + i % 5 * 7)) % gh, 2.4, 2.4); }
  }
  function dongu(t) { if (!O || !tuval) return; var dt = Math.min(0.05, (t - sonZ) / 1000); sonZ = t; if (!window.KK_KART) guncelle(dt); if (tuval) { ciz(); raf = requestAnimationFrame(dongu); } }

  // ---- Kayıt ve ses ----
  var K; try { K = JSON.parse(localStorage.getItem("kk-kucuk-kuzey")) || {}; } catch (e) { K = {}; } K.y = K.y || {}; if (K.ses === undefined) K.ses = true;
  function yaz() { try { localStorage.setItem("kk-kucuk-kuzey", JSON.stringify(K)); } catch (e) {} }
  var ac_ = null; try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  function ton(f, b, s, tip, v, son) { var o = ac_.createOscillator(), g = ac_.createGain(), t = ac_.currentTime + b; o.type = tip || "sine"; o.frequency.setValueAtTime(f, t); if (son) o.frequency.exponentialRampToValueAtTime(son, t + s); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.15, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + s); o.connect(g); g.connect(ac_.destination); o.start(t); o.stop(t + s + 0.05); }
  function gurultu(b, s, v, f) { var n = Math.floor(ac_.sampleRate * s), bf = ac_.createBuffer(1, n, ac_.sampleRate), d = bf.getChannelData(0), i; for (i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); var k = ac_.createBufferSource(), q = ac_.createBiquadFilter(), g = ac_.createGain(); k.buffer = bf; q.type = "bandpass"; q.frequency.value = f; g.gain.value = v; k.connect(q); q.connect(g); g.connect(ac_.destination); k.start(ac_.currentTime + b); }
  var PEN = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
  var SES = {
    zipla: function () { ton(300, 0, 0.13, "triangle", 0.09, 560); }, yay: function () { ton(220, 0, 0.3, "triangle", 0.16, 900); }, yildiz: function () { ton(1319, 0, 0.09, "triangle", 0.08); ton(1760, 0.06, 0.14, "triangle", 0.08); },
    al: function (n) { ton(PEN[Math.min(9, n)], 0, 0.2, "triangle", 0.2); }, hop: function () { [523, 784, 1047, 1568].forEach(function (f, i) { ton(f, i * 0.07, 0.22, "triangle", 0.2); }); },
    buz: function (n) { ton(PEN[n % 8 + 1], 0, 0.28, "sine", 0.2); ton(PEN[n % 8 + 1] * 2, 0, 0.12, "sine", 0.05); }, catla: function () { gurultu(0, 0.12, 0.7, 2600); gurultu(0.09, 0.2, 0.5, 1400); }, su: function () { gurultu(0, 0.3, 0.45, 700); ton(520, 0.05, 0.2, "sine", 0.08, 200); },
    tok: function () { ton(170, 0, 0.1, "triangle", 0.14); }, yanlis: function () { ton(330, 0, 0.16, "triangle", 0.14); ton(262, 0.14, 0.22, "triangle", 0.14); }, dogru: function () { ton(784, 0, 0.15, "triangle", 0.2); ton(1175, 0.1, 0.28, "triangle", 0.2); },
    kapi: function () { [392, 523, 659, 784].forEach(function (f, i) { ton(f, 0.12 + i * 0.08, 0.25, "triangle", 0.16); }); }, bitis: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { ton(f, i * 0.12, 0.3, "triangle", 0.2); }); },
    can: function () { [0, 0.75, 1.5].forEach(function (b) { ton(392, b, 1.3, "sine", 0.22); ton(784, b, 0.9, "sine", 0.1); ton(1175, b, 0.5, "sine", 0.05); }); },
    adim: function (n) { ton(PEN[n % 10], 0, 0.13, "triangle", 0.14); }, arac: function () { ton(196, 0, 1.6, "triangle", 0.1, 587); ton(294, 0.3, 1.5, "sine", 0.08, 880); }, patla: function () { gurultu(0, 0.35, 0.35, 900); ton(rs(PEN), 0.02, 0.4, "sine", 0.1); },
    fener: function () { [392, 494, 587, 784, 988, 1175, 1568].forEach(function (f, i) { ton(f, i * 0.16, 0.7, "triangle", 0.17); }); [784, 988, 1175].forEach(function (f) { ton(f, 1.3, 1.6, "sine", 0.12); }); }
  };
  function cal(ad, n) { if (!K.ses) return; try { if (!ac_) ac_ = new (window.AudioContext || window.webkitAudioContext)(); if (ac_.state === "suspended") ac_.resume(); SES[ad](n || 0); } catch (e) {} }

  // ==== Kule Adası çizimleri: kum saati, para, pizza dilimi, süsler, harita, araçlar, fener sahnesi ====
  function esyaKule(c, g, x, y) {
    if (g.tur === "dakika") { kare(c, x - 13, y - 18, 26, 5, 2); c.fillStyle = "#8a5a2b"; c.fill(); kare(c, x - 13, y + 13, 26, 5, 2); c.fill(); c.fillStyle = "#e6f6ff"; c.beginPath(); c.moveTo(x - 10, y - 13); c.lineTo(x + 10, y - 13); c.lineTo(x + 2, y); c.lineTo(x + 10, y + 13); c.lineTo(x - 10, y + 13); c.lineTo(x - 2, y); c.closePath(); c.fill(); c.fillStyle = "#f2b544"; c.beginPath(); c.moveTo(x - 9, y + 13); c.lineTo(x + 9, y + 13); c.lineTo(x, y + 4); c.closePath(); c.fill(); yazi(c, "+" + g.birim, x, y - 29, 17, "#1d2433", "#fff"); return; }
    if (g.tur === "para") { var r = { 5: "#c98a4b", 10: "#d8655f", 20: "#4d9f6b", 50: "#d98a2b" }[g.birim]; kare(c, x - 20, y - 13, 40, 26, 5); c.fillStyle = r; c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); elips(c, x, y, 13, 10.5, "#fff8e6"); yazi(c, String(g.birim), x, y + 1, 15, "#33230a"); return; }
    var q = +g.baslik.split("/")[1].split(" ")[0], a = Math.PI / q; c.save(); c.translate(x, y + 14); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 32, -Math.PI / 2 - a, -Math.PI / 2 + a); c.closePath(); c.fillStyle = "#f28a3c"; c.fill(); c.strokeStyle = "#8a4b1f"; c.lineWidth = 3.5; c.lineJoin = "round"; c.stroke(); elips(c, 0, -19, 3.4, 3.4, "#c0392b"); c.restore(); yazi(c, "1/" + q, x, y - 29, 15, "#1d2433", "#fff");
  }
  function disli(c, x, y, r, a, f) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = f; for (var i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillRect(-r * 0.2, -r * 1.25, r * 0.4, r * 0.5); } elips(c, 0, 0, r, r, f); elips(c, 0, 0, r * 0.4, r * 0.4, "#332a5c"); c.restore(); }
  function dekorKule(c, b, x, y, n) {
    if (b === 4) { if (n % 2) { c.fillStyle = "#4b4458"; c.fillRect(x - 2.5, y - 48, 5, 48); elips(c, x, y - 52, 9, 10, "#ffe49a"); c.fillStyle = "#4b4458"; c.fillRect(x - 10, y - 64, 20, 4); } else { kare(c, x - 15, y - 24, 30, 24, 3); c.fillStyle = "#b5793f"; c.fill(); c.strokeStyle = "#7d4f26"; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(x - 15, y - 12); c.lineTo(x + 15, y - 12); c.stroke(); } }
    else if (b === 5) { c.fillStyle = "#7a5233"; c.fillRect(x - 19, y - 40, 3, 40); c.fillRect(x + 16, y - 40, 3, 40); c.fillStyle = "#c98a4b"; c.fillRect(x - 21, y - 16, 42, 16); [-2, -1, 0, 1, 2].forEach(function (i) { c.fillStyle = i % 2 ? "#fff" : ["#e2486b", "#2f9f8f", "#f0a020"][n % 3]; c.fillRect(x + i * 9 - 4.5, y - 50, 9, 13); elips(c, x + i * 9, y - 37, 4.5, 4, c.fillStyle); }); elips(c, x - 9, y - 19, 5, 5, "#e2483f"); elips(c, x + 1, y - 19, 5, 5, "#f6a02c"); elips(c, x + 11, y - 19, 5, 5, "#6db33f"); }
    else if (b === 6) { c.fillStyle = "#e0a15a"; c.beginPath(); c.moveTo(x - 13, y - 17); c.lineTo(x + 13, y - 17); c.lineTo(x + 9, y); c.lineTo(x - 9, y); c.closePath(); c.fill(); elips(c, x, y - 19, 17, 8, "#ff9ec2"); elips(c, x, y - 27, 12, 7, "#ffb9d4"); elips(c, x, y - 34, 7, 5, "#ffd3e4"); elips(c, x, y - 41, 4.5, 4.5, "#d8263c"); }
    else { disli(c, x - 8, y - 16, 14, AZ ? 0 : performance.now() / 1600, "#b9a3ea"); disli(c, x + 16, y - 9, 8, AZ ? 0 : -performance.now() / 900, "#e8b04b"); }
  }

  function dis(x, y, r, f, s) { return '<g transform="translate(' + x + " " + y + ')"><g class="kz-don' + (s ? " ters" : "") + '"><circle r="' + r + '" fill="none" stroke="' + f + '" stroke-width="' + r * 0.5 + '" stroke-dasharray="' + (r * Math.PI / 8).toFixed(2) + '"/><circle r="' + r * 0.92 + '" fill="' + f + '"/><circle r="' + r * 0.35 + '" fill="#4f4484"/></g></g>'; }
  function tente(x, y, f, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + '<rect x="-15" y="-15" width="30" height="15" fill="#a9683a"/>' + P("M-19-15L-13-30H13L19-15Z", f) + P("M-6-15L-4-30H4L6-15Z", "#fff") + "</g>"; }
  function kuleSvg(x, y, calis) { // saat kulesi, tabanı (x,y)
    return '<g transform="translate(' + x + " " + y + ')">' + P("M-17 0L-14-72H14L17 0Z", "#f4ead8") + P("M-17-70H17V-62H-17ZM-16-22H16V-16H-16Z", "#c8642b") + P("M-19-72L0-100 19-72Z", "#5b4bb0") + '<path d="M0-100v-11" stroke="#7a5233" stroke-width="2"/>' + P("M1-111l12 4-12 4z", "#ffc940") + P("M-5 0V-9a5 5 0 0 1 10 0V0Z", "#7a4b2a") + '<circle cy="-43" r="14" fill="' + (calis ? "#fff6c8" : "#cfd3e6") + '" stroke="#7a4b2a" stroke-width="3"/><path d="M0-43V-53" stroke="#1d2433" stroke-width="2.4" stroke-linecap="round" class="' + (calis ? "kz-yel" : "") + '"/><path d="M0-43H7" stroke="#c0392b" stroke-width="2.8" stroke-linecap="round"/></g>';
  }
  function manzaraKule(n) {
    var s = '<rect y="520" width="360" height="90" fill="#4a7fb8"/>' + [[16, 594], [110, 602], [240, 596], [318, 578]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + 'q8-5 16 0t16 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>'; }).join("");
    s += '<g opacity=".5" class="kz-sis">' + P("M272 150Q302 190 338 150Z", "#6a5a9c") + EL(305, 150, 36, 8, "#8f80c4") + P("M297 144V126a9 9 0 0 1 18 0V144Z", "#b7aae0") + EL(290, 163, 34, 8, "#e9dcf7") + EL(322, 156, 26, 7, "#e9dcf7") + '<text x="306" y="114" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">' + (K.gecti > 1 ? "★" : "?") + '</text></g>';
    s += P("M42 372L128 214Q134 190 146 184H194Q208 190 214 214L282 372Z", "#7565a8") + P("M128 214Q134 190 146 184H194Q208 190 214 214L219 226Q170 244 122 226Z", "#d9cff5") + dis(232, 322, 17, "#e8b04b") + dis(208, 350, 11, "#b9a3ea", 1) + dis(62, 352, 13, "#b9a3ea", 1) + dis(104, 250, 8, "#e8b04b");
    s += P("M78 384V430Q210 470 324 430V392Z", "#9c5a6e") + EL(201, 386, 124, 30, "#fff0f6") + P("M77 388Q201 448 325 388V402q-9 16-18 4-10 18-22 6-12 18-26 6-12 16-26 4-14 16-28 2-14 14-28-2-14 12-26-6-12 8-24-8-14 4-27-16Z", "#ffb3cf") + [[104, 372], [176, 366], [252, 366], [300, 374]].map(function (p) { return EL(p[0], p[1], 6, 6, "#d8263c") + '<path d="M' + p[0] + " " + (p[1] - 5) + 'q2-8 8-10" stroke="#4d8a3c" stroke-width="2" fill="none"/>'; }).join("");
    s += P("M26 478V500Q160 552 276 508V468Z", "#7a5638") + EL(150, 474, 126, 30, "#ffe9b8") + tente(108, 462, "#e2486b", 0.9) + tente(186, 460, "#2f9f8f", 0.9) + tente(252, 480, "#f0a020", 0.8) + tente(108, 506, "#5b8fd0", 0.8) + tente(184, 508, "#e2486b", 0.75);
    s += P("M14 552Q180 636 346 552Z", "#776a82") + EL(180, 552, 168, 32, "#dcd1e6") + P("M30 556q12-16 30-8l-4 14q-16 4-26-6z", "#b5483a") + P("M42 548V522l16 20z", "#fff") + '<path d="M176 536v-20" stroke="#4b4458" stroke-width="3"/>' + EL(176, 513, 5, 6, "#ffe49a") + '<path d="M258 538v-20" stroke="#4b4458" stroke-width="3"/>' + EL(258, 515, 5, 6, "#ffe49a");
    return s + (n === 4 ? '<circle cx="170" cy="141" r="66" fill="url(#kzi)" class="kz-par"/>' : "") + kuleSvg(170, 184, n === 4);
  }
  function aracKule(i) {
    if (i === 2) return '<g><path d="M-16-46L0-62 16-46" stroke="#555" stroke-width="2" fill="none"/><rect x="-27" y="-44" width="54" height="42" rx="7" fill="#1f8a86"/><rect x="-22" y="-38" width="44" height="18" rx="3" fill="#e6fbff"/><rect x="-27" y="-14" width="54" height="4" fill="#ffc940"/>' + EL(-15, 0, 6, 6, "#33304a") + EL(15, 0, 6, 6, "#33304a") + "</g>";
    if (i === 5) return "<g>" + EL(0, 5, 31, 11, "#a8683a") + EL(0, 2, 31, 11, "#d99a5b") + [[-18, 1], [-7, 7], [6, 0], [17, 5], [-4, -4]].map(function (p) { return EL(p[0], p[1], 3, 2, "#5a3218"); }).join("") + P("M-31 2Q-56-12-50 8-42 14-29 8Z", "#fff", ' opacity=".85" class="kz-kanat"') + P("M31 2Q56-12 50 8 42 14 29 8Z", "#fff", ' opacity=".85" class="kz-kanat"') + "</g>";
    return '<g><path d="M0-90V-44" stroke="#555" stroke-width="2.5"/><rect x="-21" y="-46" width="42" height="49" rx="6" fill="#5b4bb0"/><rect x="-15" y="-40" width="30" height="36" rx="3" fill="#efeaff"/>' + dis(-21, 2, 8, "#e8b04b") + dis(21, 2, 8, "#e8b04b", 1) + "</g>";
  }

  // ---- Fener sahnesi: fenere yaklaş, tırman, ışığı yak, sis açılsın, taş yol çıksın, karşıya geç ----
  var TAS = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return [147 + i * 17.5, 522 - i * 7]; });
  var ADIM = [[0.4, 120, 506], [1, 50, 462], [1.6, 110, 422], [2.2, 50, 382], [2.8, 110, 342], [3.4, 50, 302], [4, 108, 262], [9, 108, 262], [9.9, 120, 506]].concat(TAS.map(function (p, i) { return [10.3 + i * 0.4, p[0], p[1]]; }), [[13.2, 276, 472], [14.2, 276, 472]]);
  function sahneSvg() {
    var s = '<svg class="kz-harita" viewBox="0 0 360 610" role="img" aria-label="Kuzey feneri yakıyor, Kule Adası ortaya çıkıyor"><defs><linearGradient id="kzs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1638"/><stop offset=".72" stop-color="#4a4f93"/></linearGradient><linearGradient id="kzh" x1="0" x2="1"><stop offset="0" stop-color="#fff3a8" stop-opacity=".9"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></linearGradient><radialGradient id="kzi"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd95a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="610" fill="url(#kzs)"/>', i;
    for (i = 0; i < 44; i++) s += '<circle cx="' + (i * 83 % 356) + '" cy="' + (i * 61 % 400) + '" r="' + (0.8 + i % 3 * 0.5) + '" fill="#fff" opacity="' + (0.4 + i % 4 * 0.15) + '"/>';
    s += '<g class="kz-isik" data-s="kuz">' + ["#5af0b4", "#78c8ff", "#c882ff"].map(function (r, k) { return '<path d="M-20 ' + (74 + k * 26) + "Q60 " + (20 + k * 28) + " 150 " + (66 + k * 24) + "T380 " + (40 + k * 28) + '" stroke="' + r + '" stroke-width="24" fill="none" opacity=".34"/>'; }).join("") + "</g>";
    s += '<rect y="440" width="360" height="170" fill="#27508f"/>';
    var ada = P("M232 476Q262 428 300 418 334 426 362 478Z", "#7565a8") + EL(298, 476, 66, 11, "#dcd1e6") + '<g transform="translate(304 424) scale(.9)">' + kuleSvg(0, 0, true) + "</g>" + tente(262, 470, "#e2486b", 0.75) + tente(336, 472, "#2f9f8f", 0.75) + EL(282, 446, 15, 7, "#ffb3cf") + EL(282, 440, 4, 4, "#d8263c");
    s += '<g data-s="golge" opacity=".55">' + P("M232 476Q262 428 300 418 334 426 362 478Z", "#1b2a5c") + P("M289 424V360L304 334 319 360V424Z", "#1b2a5c") + '</g><g data-s="ada" opacity="0">' + ada + "</g>";
    s += '<g data-s="sis">' + [[250, 446, 50], [320, 430, 56], [286, 402, 48], [330, 384, 42], [270, 472, 62], [344, 466, 44], [296, 356, 40]].map(function (p, i) { return '<g data-b="' + i + '">' + EL(p[0], p[1], p[2], p[2] * 0.36, "#c6cfe8", ' opacity=".8"') + "</g>"; }).join("") + "</g>";
    s += '<g data-s="huzme" opacity="0">' + P("M0 0L400-58V58Z", "url(#kzh)") + "</g>";
    s += TAS.map(function (p, i) { return '<g data-t="' + i + '" opacity="0">' + EL(p[0], p[1] + 4, 11 - i * 0.5, 5, "#12305c") + EL(p[0], p[1], 11 - i * 0.5, 5, "#e9f4ff") + "</g>"; }).join("");
    s += P("M8 560Q20 506 52 496H116Q140 502 152 560Z", "#53608f") + EL(84, 502, 50, 12, "#f3f8ff") + P("M52 500L60 250H100L108 500Z", "#fff") + P("M54 440H106L107 474H53ZM56.500 360H103.500L104.500 394H55.500ZM59 282H101L102 314H58Z", "#e2383f") + '<circle cx="80" cy="230" r="62" fill="url(#kzi)" data-s="lamba" opacity="0"/><rect x="60" y="212" width="40" height="38" rx="5" fill="#8894b4" data-s="cam"/>' + P("M50 214L80 180 110 214Z", "#e2383f") + '<rect x="48" y="248" width="76" height="6" rx="3" fill="#42507c"/>';
    for (i = 1; i < 7; i++) s += '<rect x="' + (ADIM[i][1] - 17) + '" y="' + (ADIM[i][2] + 1) + '" width="34" height="7" rx="3.500" fill="' + (i < 6 ? "#b5783f" : "#42507c") + '"/>';
    return s + '<path d="M-10 590q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V620H-10Z" fill="#1d4079"/><g data-s="kuzey">' + svgKuzey() + '</g><g id="kzf"></g></svg>';
  }
  function arada(t, a, b) { var u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); }
  function yerBul(A, t, zip) { // zıplayarak giden yol: [saniye, x, y] listesi
    var i, p = A[0], r = A[0]; for (i = 1; i < A.length; i++) if (t >= A[i - 1][0]) { p = A[i - 1]; r = A[i]; }
    var u = Math.max(0, Math.min(1, (t - p[0]) / (r[0] - p[0] || 1))); return [p[1] + (r[1] - p[1]) * u, p[2] + (r[2] - p[2]) * u - (p[1] === r[1] ? 0 : Math.sin(u * Math.PI) * zip)];
  }
  function sahneKare(t) { // t saniyedeki görüntü
    function q(a) { return kok.querySelector('[data-s="' + a + '"]'); }
    var yr = yerBul(ADIM, t, t < 9 ? 46 : t < 9.9 ? 60 : 17), x = yr[0], y = yr[1], k = 1.25 - 0.5 * arada(t, 10, 13.2);
    q("kuzey").setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + k.toFixed(2) + ")");
    var yan = t >= 4.4; q("cam").setAttribute("fill", yan ? "#ffe27a" : "#8894b4"); q("lamba").setAttribute("opacity", arada(t, 4.3, 4.9)); q("kuz").style.opacity = arada(t, 4.6, 7); q("kuz").style.animation = "none";
    q("huzme").setAttribute("opacity", arada(t, 4.4, 4.9) * 0.85); q("huzme").setAttribute("transform", "translate(80 231) rotate(" + (-165 + 207 * arada(t, 4.6, 7)).toFixed(1) + ")");
    q("ada").setAttribute("opacity", arada(t, 6.5, 8)); var sis = arada(t, 6.3, 8.4);
    kok.querySelectorAll("[data-b]").forEach(function (g, i) { g.setAttribute("transform", "translate(" + ((i % 2 ? 1 : -1) * 130 * sis + Math.sin(t + i) * 4).toFixed(1) + " " + (-20 * sis).toFixed(1) + ")"); g.setAttribute("opacity", 1 - sis); });
    kok.querySelectorAll("[data-t]").forEach(function (g, i) { var v = arada(t, 7.9 + i * 0.2, 8.4 + i * 0.2); g.setAttribute("opacity", v); g.setAttribute("transform", "translate(0 " + (22 * (1 - v)).toFixed(1) + ")"); });
  }
  var ADAD = ["Sayı Adası", "Kule Adası", "Yıldız Adası", "Kelime Adası"], ADAS = ["🏝️", "🕰️", "🔭", "🐴"];
  // Yıldız Adası ayrı dosyada (kucuk-kuzey-3.js): gerekince yüklenir
  var SRC = (document.currentScript || {}).src || "", yuk = null;
  function yukle(ok) {
    function kur() { if (!BOLGE[8]) window.KK_KZ3({ EK: EK, BOLGE: BOLGE, GOREV: GOREV, rnd: rnd, rs: rs, karis: karis, SER: SER, topla: topla, kutu: kutu, buz: buz, adim: adim, adimS: adimS, islem: islem, ekle: ekle, st: st, saatSvg: saatSvg, pizzaSvg: pizzaSvg, elips: elips, kare: kare, yazi: yazi, yildizYol: yildizYol, P: P, EL: EL, svgKuzey: svgKuzey, kuleSvg: kuleSvg, arada: arada, yerBul: yerBul }); if (ok) ok(); }
    if (BOLGE[8] || window.KK_KZ3) { kur(); return; }
    if (!yuk) yuk = new Promise(function (t, r) { var e = document.createElement("script"); e.src = SRC.replace("kucuk-kuzey.js", "kucuk-kuzey-3.js"); e.onload = t; e.onerror = function () { yuk = null; e.remove(); r(); }; document.head.appendChild(e); });
    yuk.then(kur, function () { var s = kq(".kz-soz"); if (ok && s) s.textContent = "Yıldız Adası yüklenemedi. İnternetine bakıp yeniden dene."; });
  }
  // Kelime Adası: önce kucuk-kuzey-k.js, sonra gereken ünite dosyaları (kelime ve resim) iner
  var IND = {};
  function indir(ad) { return IND[ad] = IND[ad] || new Promise(function (t, r) { var e = document.createElement("script"); e.src = SRC.replace("kucuk-kuzey.js", ad); e.onload = t; e.onerror = function () { delete IND[ad]; e.remove(); r(); }; document.head.appendChild(e); }); }
  function yukleK(u, ok) {
    var l = []; if (!window.KK_KZK) l.push("kucuk-kuzey-k.js"); [u - 1, u].forEach(function (n) { if (n > 0 && !(window.KK_OKU && window.KK_OKU[n])) l.push("obur-kelime-u0" + n + ".js"); });
    function kur() { if (!BOLGE[12]) window.KK_KZK({ EK: EK, BOLGE: BOLGE, GOREV: GOREV, rnd: rnd, rs: rs, karis: karis, elips: elips, kare: kare, yazi: yazi, P: P, EL: EL, cam: cam }); ok(); }
    if (!l.length) { kur(); return; } var no = yurur;
    Promise.all(l.map(indir)).then(function () { if (no === yurur) kur(); }, function () { var s = kq(".kz-soz"); if (s) s.textContent = "Kelimeler yüklenemedi. İnternetine bakıp yeniden dene."; });
  }
  // Kelimeyi cihazın İngilizce sesiyle okur
  function oku(w, bek) {
    var s = window.speechSynthesis; if (!s || !K.ses || !w) return;
    setTimeout(function () { try { s.cancel(); var u = new SpeechSynthesisUtterance(w), l = s.getVoices().filter(function (v) { return v.lang.replace("_", "-") === "en-US"; }), v = l.filter(function (q) { return /Samantha|Ava|Google US/.test(q.name); })[0] || l[0]; u.lang = "en-US"; u.rate = 0.8; if (v) u.voice = v; s.speak(u); } catch (e) {} }, bek || 0);
  }
  function sahne(a) { // a: açılan ada (1 fener, 2 yıldız merdiveni)
    if (a === 2 && !BOLGE[8]) { var ny = yurur; yukle(function () { if (ny === yurur) sahne(2); }); return; }
    O = null; L = null; tuval = null; cancelAnimationFrame(raf); var no = ++yurur;
    var S = a === 2 ? EK.sahne : { svg: sahneSvg, kare: sahneKare, adim: ADIM, son: 14.2, ses: function (i) { if (i !== 7) return i > 8 ? ["buz", i - 8] : ["adim", i]; },
      soz: [[0, "Hop, hop, yukarı!"], [4.4, "Işık yandı! Bakalım denizde ne var?", "fener"], [6.8, "Aa, sisin içinden bir ada çıkıyor!", "hop"], [8.2, "Denizden taşlar yükseliyor: yeni yol açıldı!", "buz"], [10, "Haydi karşıya!"]] }, hx = a === 2 ? 170 : 190, hy = 150, btn = '<button type="button" class="' + (AZ ? "kz-buyuk" : "kz-ince") + '" data-is="karsi" data-ada="' + a + '">' + (AZ ? ADAD[a] + "'na geç →" : "Geç →") + "</button>";
    kok.innerHTML = ust('<b class="kz-bas">' + (a === 2 ? "🕰️ Saat Kulesi" : "🔦 Kuzey Feneri") + "</b>") + '<div class="kz-hk"><div class="kz-sh">' + haritaSvg(12, a - 1) + '</div><div class="kz-yan"><p class="kz-soz" role="status">' + (a === 2 ? "Saat kulesi çalmaya başlıyor…" : "Kuzey fenere çıkıyor…") + "</p>" + btn + "</div></div>";
    var kap = kq(".kz-sh"), svg = kap.querySelector("svg"), soz = kq(".kz-soz"), t0 = performance.now(), iki = false, son = 0, no2 = -1;
    if (AZ) { kap.innerHTML = S.svg(); S.kare(S.son); soz.innerHTML = "<b>Yeni bir ada göründü: " + ADAD[a] + "!</b>"; return; }
    requestAnimationFrame(function kr(n) {
      if (no !== yurur || !kap.isConnected) return; var t = (n - t0) / 1000, i;
      if (t < 2.6) { var e = arada(t, 0.2, 2.5), w = 360 - 285 * e, h = w * 610 / 360; svg.setAttribute("viewBox", (180 + (hx - 180) * e - w / 2).toFixed(1) + " " + (305 + (hy - 305) * e - h / 2).toFixed(1) + " " + w.toFixed(1) + " " + h.toFixed(1)); kap.style.opacity = 1 - arada(t, 2.1, 2.6); requestAnimationFrame(kr); return; }
      if (!iki) { iki = true; kap.innerHTML = S.svg(); } t -= 2.6; kap.style.opacity = t < 1 ? arada(t, 0, 0.4) : 1 - arada(t, S.son - 0.5, S.son); S.kare(Math.min(t, S.son));
      for (i = 1; i < S.adim.length - 1; i++) if (t >= S.adim[i][0] && i > son) { son = i; var c = S.ses(i); if (c) cal(c[0], c[1]); }
      for (i = 0; i < S.soz.length; i++) if (t >= S.soz[i][0] && i > no2) { no2 = i; soz.textContent = S.soz[i][1]; if (S.soz[i][2]) cal(S.soz[i][2]); }
      if (t < S.son + 0.1) requestAnimationFrame(kr); else karsi(a);
    });
  }
  function karsi(a) { K.gecti = Math.max(K.gecti || 0, a); K.ada = a; K.kon = 0; yaz(); harita(); var s = kq(".kz-soz"); s.innerHTML = "<b>" + ADAD[a] + "'na hoş geldin!</b> " + (a === 2 ? "Sayılar büyüdü, sorular karıştı. Hata hakkı yine yok!" : "Burada hata hakkı yok: yanılırsan o görev yeni sayılarla baştan başlar."); cal("bitis"); }

  // ---- Ada haritası (SVG): 12 durak, tepede Kuzey Feneri ----
  var DURAK = [[64, 548], [142, 560], [226, 548], [292, 484], [214, 474], [134, 462], [72, 396], [150, 392], [226, 378], [272, 312], [204, 284], [158, 236], [190, 178]], ADA = 0, DUR3 = [[60, 562], [132, 574], [206, 562], [300, 494], [232, 480], [160, 490], [64, 406], [134, 396], [204, 406], [296, 332], [240, 284], [196, 238], [134, 182]], DUR4 = [[104, 554], [172, 566], [240, 554], [254, 486], [178, 476], [104, 484], [112, 396], [184, 406], [256, 394], [212, 328], [148, 322], [104, 252], [134, 186]], DUR2 = DURAK.map(function (p) { return [360 - p[0], p[1]]; });
  function dur(i) { return [DURAK, DUR2, DUR3, DUR4][ADA][i]; }
  var ARAC = { 2: "Teleferik", 5: "Balon", 8: "Dev kartal" };
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || "") + "/>"; }
  function EL(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || "") + "/>"; }
  function svgKuzey() { return '<g class="kz-k">' + EL(0, 1, 11, 3, "rgba(0,0,0,.22)") + P("M-7-14Q-17-12-18-3", "none", ' stroke="#e2383f" stroke-width="5" stroke-linecap="round"') + EL(-5, -1, 5, 2.6, "#f6a02c") + EL(5, -1, 5, 2.6, "#f6a02c") + EL(0, -10, 11, 11, "#3b4a68") + EL(2, -8.5, 7.5, 8.5, "#fff") + EL(0, -22, 9.5, 9, "#3b4a68") + EL(2.5, -21, 6.8, 6.5, "#fff") + P("M-8-14Q1-10 9-14", "none", ' stroke="#e2383f" stroke-width="5" stroke-linecap="round"') + EL(0.5, -23, 1.6, 2, "#1d2433") + EL(6, -23, 1.6, 2, "#1d2433") + P("M2-21L10-19 2-17.5Z", "#f6a02c") + "</g>"; }
  function svgArac(i) {
    if (ADA) return ADA > 2 ? EK.aracK(i) : ADA > 1 ? EK.arac(i) : aracKule(i);
    if (i === 2) return '<g><path d="M0-62V-40" stroke="#555" stroke-width="2.5"/><rect x="-20" y="-42" width="40" height="44" rx="9" fill="#e8563f"/><rect x="-15" y="-36" width="30" height="20" rx="4" fill="#dff3ff"/></g>';
    if (i === 5) return "<g>" + P("M0-104C-34-104-38-66-12-44H12C38-66 34-104 0-104Z", "#8a63d2") + P("M0-104C-13-104-13-66-5-44H5C13-66 13-104 0-104Z", "#ffd23f") + '<path d="M-11-44-9-14M11-44 9-14" stroke="#7a5233" stroke-width="1.5"/></g><rect x="-13" y="-14" width="26" height="15" rx="4" fill="#b5783f"/>';
    return '<g transform="translate(0 4)">' + P("M-6 0Q-44-34-62-12-36-10-10 10Z", "#8a6a4c", ' class="kz-kanat"') + P("M6 0Q44-34 62-12 36-10 10 10Z", "#8a6a4c", ' class="kz-kanat"') + EL(0, 4, 22, 9, "#a8845f") + EL(23, -2, 8, 7, "#fff") + P("M29-4 39 0 29 3Z", "#f6a02c") + EL(25, -4, 1.4, 1.6, "#222") + "</g>";
  }
  function cam(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + P("M-3 0h6v-6h-6z", "#7a5233") + P("M-13-5L0-24 13-5Z", "#2f7d53") + P("M-10-15L0-32 10-15Z", "#3b9865") + P("M-5-24L0-32 5-24Z", "#fff") + "</g>"; }
  function yolD(a, b) { var p = dur(a), q = dur(b), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 + (b % 3 ? 7 : 0); return "M" + p[0] + " " + p[1] + "Q" + mx + " " + my + " " + q[0] + " " + q[1]; }
  function yildiz(b, z) { return K.y[b + "-" + z] || 0; }
  function bolgeTam(b) { return yildiz(b, 0) && yildiz(b, 1) && yildiz(b, 2); }
  function fener(a) { return [0, 1, 2, 3].filter(function (b) { return bolgeTam(b + 4 * a); }).length; }
  function adaAcik(a) { return !a || a === 3 || (K.gecti || 0) >= a || fener(a - 1) === 4; }
  function haritaSvg(konum, ada) {
    ADA = ada;
    var s = '<svg class="kz-harita" viewBox="0 0 360 610" role="img" aria-label="' + ADAD[ada] + ' haritası"><defs><linearGradient id="kzg" x1="0" y1="0" x2="0" y2="1">' + (ada === 3 ? ["#5fb4ea", "#a8dcf7", "#e6f6fb", "#cfeefb"] : ada === 2 ? ["#070b26", "#1f2460", "#4a3a8c", "#8a5aa0"] : ada ? ["#241a4d", "#8a4f92", "#f49a7e", "#ffdba6"] : ["#141f4a", "#5b6cb4", "#f3b9a8", "#fde3b6"]).map(function (r, k) { return '<stop offset="' + [0, 0.38, 0.68, 0.86][k] + '" stop-color="' + r + '"/>'; }).join("") + '</linearGradient><radialGradient id="kzi"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd95a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="610" fill="url(#kzg)"/>', i, n = fener(ada);
    for (i = ada > 2 ? 34 : 0; i < 34; i++) s += '<circle cx="' + (i * 83 % 356) + '" cy="' + (i * 47 % 190) + '" r="' + (0.8 + i % 3 * 0.4) + '" fill="#fff" opacity="' + (0.4 + i % 4 * 0.15) + '"/>';
    if (ada) s += (ada > 2 ? EK.manzaraK : ada > 1 ? EK.manzara : manzaraKule)(n); else {
    s += '<g class="kz-isik' + (n === 4 ? " yandi" : "") + '">' + ["#5af0b4", "#78c8ff", "#c882ff"].map(function (r, k) { return '<path d="M-20 ' + (74 + k * 22) + "Q60 " + (20 + k * 24) + " 150 " + (66 + k * 20) + "T380 " + (40 + k * 24) + '" stroke="' + r + '" stroke-width="20" fill="none" opacity=".34"/>'; }).join("") + "</g>";
    s += '<rect y="520" width="360" height="90" fill="#3f9fd0"/>' + [[20, 592], [120, 600], [250, 594], [320, 575]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + 'q8-5 16 0t16 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>'; }).join("");
    // dağ, göl, orman, kumsal (arkadan öne)
    s += P("M78 372L146 214Q152 190 166 184H214Q226 190 232 214L318 372Z", "#6d7fb4") + P("M146 214Q152 190 166 184H214Q226 190 232 214L244 236 222 226 204 244 184 222 164 242 136 237Z", "#f3f8ff") + P("M250 372L232 300 318 372Z", "#5c6da1") + P("M240 306Q272 288 300 318L318 352Q270 330 240 306Z", "#dfe9ff", ' opacity=".55"');
    s += P("M36 392V430Q150 470 282 424V376Z", "#55639c") + EL(159, 386, 124, 30, "#cfe4fb") + EL(150, 386, 92, 18, "#a9cdf2") + P("M262 372l5-18 6 18zM272 376l5-13 6 13zM44 388l5-17 6 17z", "#b28cf0");
    s += P("M84 468V508Q200 552 334 500V478Z", "#6d5138") + EL(210, 474, 126, 30, "#e9f6ee") + cam(104, 470, 0.9) + cam(174, 456, 0.9) + cam(252, 462, 1) + cam(326, 482, 0.85) + cam(250, 502, 0.8);
    s += P("M14 552Q180 636 346 552Z", "#c9a765") + EL(180, 552, 168, 32, "#f4e2b4") + P("M288 556q12-16 30-8l-4 14q-16 4-26-6z", "#a9683a") + '<path d="M302 548V524" stroke="#7a5233" stroke-width="2.5"/>' + P("M304 526l18 9-18 7z", "#fff");
    // fener
    s += (n === 4 ? '<circle cx="190" cy="121" r="70" fill="url(#kzi)" class="kz-par"/>' : "") + P("M178 184L182 132H198L202 184Z", "#fff") + P("M179 170h22l1 9h-24zM181 148h18l1 9h-20z", "#e2383f") + '<rect x="179" y="114" width="22" height="18" rx="3" fill="' + (n ? "#ffe27a" : "#8894b4") + '"/>' + P("M175 115L190 100 205 115Z", "#e2383f");
    }
    for (i = 0; i < 4; i++) s += '<circle cx="' + ((ada > 2 ? 184 : dur(12)[0]) - 18 + i * 12) + '" cy="194" r="4" fill="' + (bolgeTam(i + 4 * ada) ? "#ffd23f" : "#8894b4") + '" stroke="#fff" stroke-width="1.2"/>';
    for (i = 0; i < 12; i++) s += '<path d="' + yolD(i, i + 1) + '" fill="none" stroke="' + (yildiz(Math.floor(i / 3) + 4 * ada, i % 3) ? "#ffb52e" : "#fff") + '" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/>';
    for (i = 0; i < 12; i++) { var b = Math.floor(i / 3) + 4 * ada, z = i % 3, y = yildiz(b, z), acik = !z || yildiz(b, z - 1), d = dur(i);
      s += '<g class="kz-durak' + (acik ? " acik" : "") + '" data-durak="' + (i + 12 * ada) + '"' + (acik ? ' role="button" tabindex="0" aria-label="' + BOLGE[b].islem + ", bölüm " + (z + 1) + ", " + y + ' yıldız"' : "") + ' transform="translate(' + d[0] + " " + d[1] + ')"><circle r="24" fill="transparent"/>' + EL(0, 3, 17, 15, "rgba(0,0,0,.25)") + '<circle r="16" fill="' + (acik ? BOLGE[b].renk : "#9aa5b5") + '" stroke="#fff" stroke-width="3"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">' + (acik ? z ? z + 1 : BOLGE[b].isaret : "🔒") + "</text>" + (y ? '<text y="29" text-anchor="middle" font-size="11" fill="#ffd23f" stroke="#5a3a00" stroke-width="2.5" paint-order="stroke">' + "★★★".slice(0, y) + "</text>" : "") + "</g>"; }
    var k = dur(konum); return s + '<g id="kzp" transform="translate(' + k[0] + " " + (k[1] - 13) + ')"><g id="kza"></g>' + svgKuzey() + '</g><g id="kzf"></g></svg>';
  }
  var yurur = 0;
  function yuru(a, b, bitti) { // a durağından b durağına
    var p = kq("#kzp"), ar = kq("#kza"), A = dur(a), B = dur(b), ozel = b === a + 1 && ARAC[a], sure = AZ ? 300 : ozel ? 3000 : 1500, t0 = performance.now(), adm = -1, no = ++yurur;
    if (!p) return; if (ozel && !AZ) { ar.innerHTML = svgArac(a); cal("arac"); }
    (function kr(t) {
      if (no !== yurur || !p.isConnected) return; var u = Math.max(0, Math.min(1, (t - t0) / sure)), e = ozel ? u * u * (3 - 2 * u) : u, x = A[0] + (B[0] - A[0]) * e, y = A[1] + (B[1] - A[1]) * e - 13;
      if (ozel) y -= Math.sin(u * Math.PI) * 22; else { var q = u * 5; y -= Math.abs(Math.sin(q * Math.PI)) * 13; if (Math.floor(q) !== adm && u < 1) { adm = Math.floor(q); cal("adim", a + adm); } }
      p.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      if (u < 1) requestAnimationFrame(kr); else { ar.innerHTML = ""; if (bitti) bitti(); }
    })(t0);
  }
  function fisek(n) {
    var f = kq("#kzf"); if (!f || AZ) return; for (var i = 0; i < n; i++) setTimeout(function () {
      if (!f.isConnected) return; var x = rnd(40, 320), y = rnd(40, 170), r = rs(["#ffd23f", "#ff7eb0", "#7fe0ff", "#9dff9d", "#c9a0ff"]), g = document.createElementNS("http://www.w3.org/2000/svg", "g"), s = ""; for (var j = 0; j < 14; j++) { var a = j * Math.PI / 7; s += '<circle r="3.2" fill="' + r + '" style="--x:' + Math.round(Math.cos(a) * 44) + "px;--y:" + Math.round(Math.sin(a) * 44) + 'px"/>'; }
      g.setAttribute("transform", "translate(" + x + " " + y + ")"); g.setAttribute("class", "kz-fis"); g.innerHTML = s; f.appendChild(g); cal("patla"); setTimeout(function () { g.remove(); }, 1200); }, i * 380);
  }

  // ---- Ekranlar ----
  function tamYazi() { return tam ? "✕ Çık" : "⛶<span> Tam ekran</span>"; }
  function ust(orta) { return '<div class="kz-ust">' + orta + '<button type="button" class="kz-dg" data-is="ses" aria-label="Ses">' + (K.ses ? "🔊" : "🔇") + '</button><button type="button" class="kz-dg" data-is="tam" aria-label="Tam ekran">' + tamYazi() + "</button></div>"; }
  function harita(git) { // git: [eski, yeni] yolculuk
    O = null; L = null; tuval = null; cancelAnimationFrame(raf); yurur++; var ada = adaAcik(K.ada) ? K.ada || 0 : 0;
    if (ada === 3 && !BOLGE[12]) { kok.innerHTML = ust("") + '<p class="kz-soz" role="status">Kelime Adası geliyor…</p><button type="button" class="kz-gecis" data-is="ada" data-ada="0">← 🏝️ Sayı Adası</button>'; yukleK(0, function () { harita(git); }); return; }
    if (ada === 2 && !BOLGE[8]) { var ny = yurur; if (!kq(".kz-soz")) kok.innerHTML = ust("") + '<p class="kz-soz" role="status">Yıldız Adası geliyor…</p><button type="button" class="kz-gecis" data-is="ada" data-ada="0">← 🏝️ Sayı Adası</button>'; yukle(function () { if (ny === yurur) harita(git); }); return; }
    if (ada && ada < 3 && fener(1) > 1) yukle(); EK.gor = K.gor = K.gor || {};
    var kon = git ? git[0] : K.kon === undefined ? 0 : K.kon, t = 0, i; for (i = 0; i < 12; i++) t += yildiz(Math.floor(i / 3) + 4 * ada, i % 3);
    kok.innerHTML = ust('<b class="kz-bas">' + ADAS[ada] + " " + ADAD[ada] + '</b><span class="kz-top">★ ' + t + " / 36</span>") + '<div class="kz-hk">' + haritaSvg(kon, ada) + '<div class="kz-yan"><p class="kz-soz" role="status">' + (t ? "Kaldığın yerden devam et ya da bir durağa dokun!" : ada === 3 ? "Hangi ünitedesin? Bir bölge seç, oradan başla!" : ada === 2 ? "Gözlemevini açalım! Hata hakkı yok: yanılan, yeni sayılarla baştan." : ada ? "Saat kulesini çalıştıralım! Burada hata hakkı yok: yanılan, yeni sayılarla baştan." : "Fenere çıkalım! Bir bölge seç, istediğinden başla.") + '</p><div class="kz-blg">' + BOLGE.slice(4 * ada, 4 * ada + 4).map(function (b, i) { i += 4 * ada; var y = yildiz(i, 0) + yildiz(i, 1) + yildiz(i, 2), z = !yildiz(i, 0) ? 0 : !yildiz(i, 1) ? 1 : !yildiz(i, 2) ? 2 : 0; return '<button type="button" data-durak="' + (i * 3 + z) + '" style="--r:' + b.renk + '"><i>' + b.isaret + "</i><span><b>" + b.islem + "</b><small>" + (b.en || b.ad) + " · ★ " + y + "/9</small></span></button>"; }).reverse().join("") + '</div>' + (ada < 2 ? '<button type="button" class="kz-gecis' + (adaAcik(ada + 1) ? " acik" : "") + '" data-is="' + (!adaAcik(ada + 1) ? "kilit" : (K.gecti || 0) > ada ? "ada" : "sahne") + '" data-ada="' + (ada + 1) + '">' + (adaAcik(ada + 1) ? ADAS[ada + 1] + " " + ADAD[ada + 1] + "'na geç →" : "🔒 Yeni ada: önce dört bölgeyi bitir") + "</button>" : "") + (ada ? '<button type="button" class="kz-gecis" data-is="ada" data-ada="' + (ada === 3 ? 0 : ada - 1) + '">← ' + ADAS[ada === 3 ? 0 : ada - 1] + " " + ADAD[ada === 3 ? 0 : ada - 1] + "</button>" : "") + (ada < 3 ? '<button type="button" class="kz-gecis acik" data-is="ada" data-ada="3">🐴 Kelime Adası (İngilizce)</button>' : "") + "</div></div>";
    if (git) setTimeout(function () {
      var soz = kq(".kz-soz"); if (!soz) return; if (ARAC[git[0]] && git[1] === git[0] + 1) soz.textContent = (ada === 3 ? { 2: "Kızak geldi, ormana gidiyoruz!", 5: "Uçan kettle, yani su ısıtıcısı! Buhar Vadisi'ne!", 8: "Uçan bowl, yani kâse! Mutfak Köyü'ne!" } : ada === 2 ? { 2: "Kuyruklu yıldıza tutun, Halkalı Gezegen'e!", 5: "Roket kalkıyor, Ay Bahçesi'ne!", 8: "Ay kayığı bizi gözlemevi yoluna götürüyor!" } : ada ? { 2: "Tramvay geldi, pazara gidiyoruz!", 5: "Uçan kurabiyeye bin, Pasta Tepesi'ne!", 8: "Dişli asansör bizi yukarı çıkarıyor!" } : { 2: "Teleferik geldi, ormana çıkıyoruz!", 5: "Balona bin, göle uçuyoruz!", 8: "Dev kartal bizi zirveye taşıyor!" })[git[0]];
      yuru(git[0], git[1], function () {
        K.kon = git[1]; yaz();
        if (git[1] === 12) { var n = fener(ada), nr = yurur; if (ada === 3) { if (n === 4) { soz.innerHTML = "<b>Kelime Kütüphanesi açıldı!</b> Bütün kelimeler seni selamlıyor: Hello! 🎉"; cal("fener"); fisek(16); } else { soz.textContent = "Kütüphanenin " + n + " ışığı yandı. Dört bölge de bitince büyük kitap açılacak!"; cal("bitis"); } } else if (ada === 2) { if (n === 4) { soz.innerHTML = "<b>Gözlemevi açıldı!</b> Gökte yeni bir takımyıldız var: Küçük Kuzey! 🎉"; cal("fener"); fisek(16); } else { soz.textContent = "Gözlemevinin " + n + " ışığı yandı. Öbür bölgeler de bitince kubbe açılacak!"; cal("bitis"); } } else if (ada) { if (n === 4) { soz.innerHTML = "<b>Saat kulesi çalıştı!</b> Dan dan dan! Bütün ada seni alkışlıyor! 🎉"; cal("can"); fisek(12); yukle(); if ((K.gecti || 0) < 2) setTimeout(function () { if (nr === yurur && soz.isConnected) sahne(2); }, 5200); } else { soz.textContent = "Kulenin " + n + " ışığı yandı. Öbür bölgeler de bitince saat çalışacak!"; cal("bitis"); } } else if (n === 4) { if (!K.gecti) setTimeout(function () { if (nr === yurur && soz.isConnected) sahne(1); }, 4200); soz.innerHTML = "<b>Kuzey Feneri yandı!</b> Bütün adayı sen aydınlattın! 🎉"; cal("fener"); fisek(12); } else { soz.textContent = "Fenerin " + n + " ışığı yandı. Öbür bölgeleri de bitirince fener parlayacak!"; cal("bitis"); } }
        else if (git[1] % 3 === 0) { soz.textContent = BOLGE[git[1] / 3 + 4 * ada].ad + "! " + (ada === 3 ? "Burada " + BOLGE[git[1] / 3 + 12].islem + " kelimeleri var." : "Burada " + BOLGE[git[1] / 3 + 4 * ada].islem.toLocaleLowerCase("tr") + " var."); cal("bitis"); } else soz.textContent = "Yeni durak açıldı, hadi devam!";
        if (git[1] < 12) { var y = kq(".kz-yan"), d = document.createElement("button"); d.type = "button"; d.className = "kz-buyuk"; d.setAttribute("data-durak", git[1] + 12 * ada); d.textContent = "Devam et →"; y.insertBefore(d, kq(".kz-blg")); }
      });
    }, 500);
  }
  function ayniBuyuk(n, t) { return '<span class="kz-b' + t + '">' + n + "</span>"; }
  function resim(g) { // görevin canlı resmi
    if (g.tip !== "topla") return ""; var v = deger(g), s = "", i, n; if (g.resim) return g.resim(v) + "<b>" + g.yaz(v) + "</b>";
    if (g.tur === "kristal") { for (i = 0; i < g.hedef + 2; i++) if (i < g.adet) s += ayniBuyuk(g.birim, "k"); return (s || "<em>Daha kutu yok</em>") + (g.adet ? "<b>= " + v + "</b>" : ""); }
    if (g.tur === "fok") return ayniBuyuk("🐟 " + v, "f") + "<b>" + g.adet + " fok doydu</b>";
    n = v / g.birim; for (i = 0; i < Math.floor(n / 10); i++) s += ayniBuyuk(g.birim * 10, "o"); s += '<span class="kz-on">'; for (i = 0; i < 10; i++) s += "<i" + (i < n % 10 ? ' class="d"' : "") + ">" + (g.birim > 1 && i < n % 10 ? g.birim : "") + "</i>"; return s + "</span><b>= " + v + "</b>";
  }
  var bilgiZ = null;
  UI.ses = cal; UI.de = oku;
  function sor(g) { return g && (g.kel || (g.kw > 2 && g.hedef ? g.adimlar[g.ad].de : "")); } // görevde okunacak kelime (resimden kelime bulurken okunmaz)
  UI.parca = function (x, y, f, n) { if (AZ || !O) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, v = 40 + Math.random() * 130; O.parca.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, t: 0.4 + Math.random() * 0.4, r: 1.5 + Math.random() * 3, f: f }); } };
  UI.bilgi = function (m, ok) { var e = kq(".kz-bilgi"); if (!e) return; e.textContent = m; e.className = "kz-bilgi gor" + (ok ? " ok" : ""); clearTimeout(bilgiZ); bilgiZ = setTimeout(function () { e.className = "kz-bilgi"; }, ok ? 2600 : m.length > 70 ? 7000 : 4200); };
  UI.bar = function () {
    var e = kq(".kz-gorev"), g = simdi(); if (!e) return; e.style.setProperty("--r", BOLGE[L.b].renk); e.classList.remove("kz-yatay");
    if (!g) e.innerHTML = "<strong>Görevler bitti! Çadıra koş ⛺</strong>"; else if (!g.goruldu) e.innerHTML = "<strong>Görev " + (g.no + 1) + " / " + L.gorev.length + "</strong><span>Sağa doğru koş →</span>";
    else if (g.kel || (g.kw > 2)) { var a = g.adimlar && g.adimlar[g.ad], w = sor(g), i = 0;
      e.innerHTML = (w ? '<button type="button" class="kz-de" data-is="de" aria-label="Yeniden dinle">🔊</button>' : "") + (g.tip === "harf" ? EK.img(g.kel) + '<strong class="kz-hrf">' + g.kel.split("").map(function (h) { return "<i" + (i++ < g.adet ? ' class="d">' + h : ">_") + "</i>"; }).join("") + "</strong>" : g.tip === "heykel" ? "<strong>" + g.kel + "</strong><span>" + "♥".repeat(g.adet) + "♡".repeat(3 - g.adet) + "</span>" : w ? "<strong>" + w + "</strong>" : a.res + "<strong>Hangi kelime?</strong><span>" + (g.ad + 1) + "/" + g.adimlar.length + "</span>"); e.classList.add("kz-yatay"); return; }
    else { var n_ = g.tip === "kutu" ? g.adimlar.length : 0; // işlem penguenin balonunda; burada yalnız yer, hikâye ve resim
      e.innerHTML = '<span class="kz-oyku">' + (g.tip === "kutu" && g.baslik.length > 13 ? g.baslik : "Görev " + (g.no + 1) + " / " + L.gorev.length) + (n_ > 1 ? " &nbsp;" + "●".repeat(g.ad) + "○".repeat(n_ - g.ad) : "") + "</span>" + (g.tip === "topla" ? '<span class="kz-res">' + resim(g) + "</span>" : n_ && g.adimlar[g.ad].res ? '<span class="kz-res">' + g.adimlar[g.ad].res + "</span>" : ""); }
  };
  function perde(h) { var p = kq(".kz-perde"); p.innerHTML = '<div class="kz-kart" style="--r:' + BOLGE[L.b].renk + '">' + h + "</div>"; p.hidden = false; var b = p.querySelector(".kz-buyuk"); setTimeout(function () { b.focus({ preventScroll: true }); }, 250); }
  function kartAd(g) { var p = g.tip === "topla" ? g.baslik.split(" → ") : []; return p.length === 2 ? "Şimdi " + p[0] + " · Hedef " + p[1] : g.baslik; }
  UI.olmadi = function (m, g) { kq(".kz-bilgi").className = "kz-bilgi"; perde("<p>" + m + '</p><small>Yeni soru</small><strong class="uzun">' + kartAd(g) + "</strong><p>" + g.anlat + '</p><button type="button" class="kz-buyuk" data-is="hazir">Yeniden deneyeceğim!</button>'); };
  UI.kart = function (g) { cal("dogru"); if (g.kel) oku(g.kel, 350); perde("<small>Görev " + (g.no + 1) + " / " + L.gorev.length + '</small><strong class="' + (kartAd(g).length > 16 ? "uzun" : "") + '">' + kartAd(g) + "</strong>" + (g.kel ? '<div class="kz-kel">' + EK.img(g.kel) + "<span><b>" + EK.kel[g.kel].tr + "</b><small>okunuşu: " + EK.kel[g.kel].o + '</small></span><button type="button" class="kz-de" data-is="de" aria-label="Dinle">🔊</button></div>' : "") + "<p>" + (g.tip === "kutu" && !(g.kw > 2) ? (g.adimlar.length > 1 ? g.adimlar.length + " küçük adımda yapalım. " : "") + "Balonu oku, doğru kutuya alttan vur!" : g.anlat) + "</p>" + '<button type="button" class="kz-buyuk" data-is="hazir">Hazırım!</button>'); };
  UI.tekrar = function (e, g) { kq(".kz-bilgi").className = "kz-bilgi"; perde('<small>' + (L.sert ? "Bu sefer olmadı" : "İki yanlış oldu") + ', birlikte bakalım</small><strong class="uzun">' + e.baslik + '</strong><ul class="kz-coz">' + e.adimlar.map(function (a) { return "<li>" + (a.rsm ? EK.img(a.d) : a.res || "") + cevapli(a) + "</li>"; }).join("") + '</ul><p>' + (g.adimlar[0].res || g.hedef ? "Şimdi yeni soru geliyor." : "Şimdi yeni soru: <b>" + g.baslik + "</b>") + '</p><button type="button" class="kz-buyuk" data-is="hazir">Yeniden deneyeceğim!</button>'); };
  UI.bitti = function () {
    var h = hataSay(), y = h === 0 ? 3 : h < 3 ? 2 : 1, a = L.b + "-" + L.z, i = L.b * 3 + L.z; if (y > (K.y[a] || 0)) K.y[a] = y; K.ada = Math.floor(L.b / 4); K.kon = i % 12; yaz(); cal("bitis");
    if (window.KK_SAY) window.KK_SAY("olay/kucuk-kuzey/bitti-" + (i + 1), "Küçük Kuzey");
    perde('<small>' + BOLGE[L.b].islem + " · Bölüm " + (L.z + 1) + '</small><strong class="kz-y3">' + "★★★".slice(0, y) + "<s>" + "★★★".slice(y) + "</s></strong><p>" + ["", "Başardın! Bir daha oynarsan yıldızın artar.", "Çok iyi! Az kaldı, üç yıldız yakın.", "Hepsini ilk seferde bildin! 🎉"][y] + "<br>Topladığın yıldız: " + O.yildiz + '</p><button type="button" class="kz-buyuk" data-is="yol">Haritada ilerle →</button><button type="button" class="kz-ince" data-is="tekrar">Bir daha oyna</button>');
  };
  function oyna(i) {
    if (i > 35 && !(BOLGE[12] && [Math.floor(i / 3) - 12, Math.floor(i / 3) - 11].every(function (n) { return n < 1 || (window.KK_OKU && window.KK_OKU[n]); }))) { yurur++; if (!kq(".kz-soz")) harita(); var so = kq(".kz-soz"); if (so) so.textContent = "Kelimeler geliyor…"; yukleK(Math.floor(i / 3) - 11, function () { oyna(i); }); return; }
    yurur++; EK.gor = K.gor = K.gor || {}; basla(Math.floor(i / 3), i % 3); K.ada = Math.floor(i / 12); K.kon = i % 12; yaz();
    kok.innerHTML = ust('<button type="button" class="kz-dg" data-is="harita">🏝️ Harita</button><b class="kz-bas">' + BOLGE[L.b].islem + " · " + (L.z + 1) + "</b>") + '<div class="kz-gorev" role="status"></div><div class="kz-alan"><canvas aria-label="Küçük Kuzey oyun alanı"></canvas><div class="kz-bilgi" role="status"></div><button type="button" class="kz-pd sol" data-pd="sol" aria-label="Sola yürü">◀</button><button type="button" class="kz-pd sag" data-pd="sag" aria-label="Sağa yürü">▶</button><button type="button" class="kz-pd zip" data-pd="zipla">⬆<small>Zıpla</small></button><div class="kz-perde" hidden></div></div>';
    tuval = kq("canvas"); cx = tuval.getContext("2d"); boyutla(); UI.bar(); if (window.KK_SAY) window.KK_SAY("olay/kucuk-kuzey/basla-" + (i + 1), "Küçük Kuzey");
    if (L.kel) { O.mod = "kart"; EK.onYukle(L.kel); L.kel.forEach(function (w) { K.gor[w] = (K.gor[w] || 0) + 1; }); yaz(); // bölümün kelimeleri: dokun, dinle
      perde('<small>Dokun, dinle, söyle!</small><div class="kz-izg">' + L.kel.map(function (w) { return '<button type="button" data-is="de" data-w="' + w + '">' + EK.img(w) + "<b>" + w + "</b><i>" + EK.kel[w].o + "</i><span>" + EK.kel[w].tr + "</span></button>"; }).join("") + '</div><button type="button" class="kz-buyuk" data-is="hazir">Hazırım!</button>'); }
    if (!tam) kok.scrollIntoView({ block: "start" }); sonZ = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(dongu);
  }

  // ---- Tam ekran ve kontroller ----
  var tam = false;
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamYap(a) { tam = a; kok.classList.toggle("tam", a); document.documentElement.classList.toggle("kz-kilit", a); var b = kq("[data-is=tam]"); if (b) b.innerHTML = tamYazi(); boyutla(); setTimeout(boyutla, 250); }
  function tamDegis() { var f, s; if (tam) { if (tamEl()) { f = document.exitFullscreen || document.webkitExitFullscreen; f.call(document); } tamYap(false); } else { tamYap(true); f = kok.requestFullscreen || kok.webkitRequestFullscreen; if (f) try { s = f.call(kok); if (s && s.catch) s.catch(function () {}); } catch (e) {} } }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (t) { document.addEventListener(t, function () { if (!tamEl() && tam) tamYap(false); else boyutla(); }); });
  window.addEventListener("resize", boyutla);
  function birakHepsi() { TUS.sol = TUS.sag = TUS.zipla = false; kok.querySelectorAll(".kz-pd").forEach(function (b) { b.classList.remove("bas"); }); }
  window.addEventListener("blur", birakHepsi);
  var TU = { ArrowLeft: "sol", a: "sol", A: "sol", ArrowRight: "sag", d: "sag", D: "sag", ArrowUp: "zipla", w: "zipla", W: "zipla", " ": "zipla" };
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && tam && !tamEl()) { tamYap(false); return; }
    var d = e.target.closest && e.target.closest("g[data-durak]"); if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); oyna(+d.getAttribute("data-durak")); return; }
    if (!O || O.mod !== "oyun" || !TU[e.key] || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA/.test(e.target.tagName) || document.querySelector("dialog[open]")) return; e.preventDefault(); TUS[TU[e.key]] = true;
  });
  document.addEventListener("keyup", function (e) { if (TU[e.key]) TUS[TU[e.key]] = false; });
  kok.addEventListener("pointerdown", function (e) { var p = e.target.closest("[data-pd]"); if (!p) return; e.preventDefault(); try { p.setPointerCapture(e.pointerId); } catch (x) {} if (O && O.mod === "oyun") TUS[p.getAttribute("data-pd")] = true; p.classList.add("bas"); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) { kok.addEventListener(t, function (e) { var p = e.target.closest && e.target.closest("[data-pd]"); if (p) { TUS[p.getAttribute("data-pd")] = false; p.classList.remove("bas"); } }); });
  kok.addEventListener("contextmenu", function (e) { if (e.target.closest(".kz-alan")) e.preventDefault(); });
  kok.addEventListener("click", function (e) {
    var d = e.target.closest("[data-durak]"), b = e.target.closest("[data-is]"), i; if (d) { if (d.tagName === "g" && !d.classList.contains("acik")) { cal("tok"); kq(".kz-soz").textContent = "Bu durak kilitli. Önce bir öncekini bitir!"; return; } oyna(+d.getAttribute("data-durak")); return; }
    if (!b) return; var is = b.getAttribute("data-is");
    if (is === "de") { oku(b.getAttribute("data-w") || sor(simdi())); if (O.mod === "oyun") b.blur(); } else if (is === "ses") { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; cal("yildiz"); b.blur(); } else if (is === "tam") { tamDegis(); b.blur(); } else if (is === "harita") harita();
    else if (is === "hazir") { kq(".kz-perde").hidden = true; birakHepsi(); O.mod = "oyun"; if (document.activeElement) document.activeElement.blur(); UI.bar(); if (simdi() && simdi().goruldu && simdi().hedef && simdi().kw > 2) oku(sor(simdi())); } else if (is === "tekrar") oyna(L.b * 3 + L.z); else if (is === "yol") { i = (L.b * 3 + L.z) % 12; harita([i, i + 1]); }
    else if (is === "sahne") sahne(+b.getAttribute("data-ada")); else if (is === "karsi") karsi(+b.getAttribute("data-ada")); else if (is === "ada") { i = +b.getAttribute("data-ada"); K.kon = i < K.ada && K.ada < 3 ? 12 : 0; if (i === 3 || K.ada === 3) while (K.kon < 12 && yildiz(Math.floor(K.kon / 3) + 4 * i, K.kon % 3)) K.kon++; K.ada = i; yaz(); harita(); } else if (is === "kilit") { cal("tok"); kq(".kz-soz").textContent = K.ada ? "Dört bölgeyi bitir, saat kulesi çalınca yeni yol açılacak!" : "Dört bölgeyi bitir, feneri yak: ışık yeni adayı bulacak!"; }
  });
  window.KK_KZ = { G: function () { return { O: O, L: L, K: K }; }, oyna: oyna, harita: harita, simdi: simdi, TUS: TUS, guncelle: guncelle, hataSay: hataSay, kati: kati, ciz: ciz, sahne: sahne, sahneKare: sahneKare };
  if (location.hash === "#kule") sahne(1); else if (location.hash === "#yildiz") sahne(2); else { if (location.hash === "#kelime") { K.ada = 3; K.kon = 0; } harita(); } // veli yeni adaları hemen görebilsin
})();
