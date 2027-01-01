// 🖼 Oyun kutularının resimleri (28.12.2026 kullanıcı: Masa Oyunları'ndaki resimli kare kutular Aile, Kutu ve Matematik Oyunları'nda da olsun).
// 120×90 SVG, kodla çizilir. Sayfada <a class="mo-kutu" data-resim="kule" …> yeter; bulmaca.js kartları KK_RESIM(id) ile alır.
(function () {
  "use strict";
  function kare(x, y, w, h, renk, ek) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function top(x, y, r, renk, ek) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function oval(x, y, a, b, renk, ek) { return "<ellipse cx='" + x + "' cy='" + y + "' rx='" + a + "' ry='" + b + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function sekil(d, renk, ek) { return "<path d='" + d + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function cizgi(d, renk, kalin, ek) { return "<path d='" + d + "' fill='none' stroke='" + renk + "' stroke-width='" + kalin + "' stroke-linecap='round' stroke-linejoin='round' " + (ek || "") + "/>"; }
  function yazi(x, y, boy, renk, t, ek) { return "<text x='" + x + "' y='" + y + "' font-size='" + boy + "' font-weight='800' fill='" + renk + "' text-anchor='middle' font-family='sans-serif' " + (ek || "") + ">" + t + "</text>"; }
  function zemin(renk) { return kare(0, 0, 120, 90, renk); }
  // Bir insan başı ve omzu: x, baş ortası y, boy r
  function kisi(x, y, r, giysi, sac, agiz) {
    return sekil("M" + (x - r * 1.5) + " 90V" + (y + r * 2.1) + "q0 " + (-r) + " " + r + " " + (-r) + "h" + r + "q" + r + " 0 " + r + " " + r + "V90Z", giysi) +
      top(x, y, r, "#f2c49b") + sekil("M" + (x - r) + " " + y + "a" + r + " " + r + " 0 0 1 " + 2 * r + " 0q" + (-r) + " " + (-r * 0.7) + " " + (-2 * r) + " 0Z", sac) +
      top(x - r * 0.35, y + r * 0.15, r * 0.12, "#2b1c14") + top(x + r * 0.35, y + r * 0.15, r * 0.12, "#2b1c14") +
      (agiz ? oval(x, y + r * 0.58, r * 0.26, r * 0.22, "#8c2f2a") : cizgi("M" + (x - r * 0.35) + " " + (y + r * 0.5) + "q" + r * 0.35 + " " + r * 0.35 + " " + r * 0.7 + " 0", "#2b1c14", 1));
  }
  function balon(x, y, w, h, renk, kuyruk) { return kare(x, y, w, h, renk, "rx='7'") + sekil("M" + kuyruk + " " + (y + h - 1) + "l3 9l8 -9Z", renk); }
  function harfler(kelime, x, y, b, dolu, renk) {
    return kelime.split("").map(function (h, i) {
      var a = dolu.indexOf(i) >= 0;
      return kare(x + i * (b + 2), y, b, b, a ? "#fff" : renk, "rx='3' stroke='#fff' stroke-width='1.2'") + (a ? yazi(x + i * (b + 2) + b / 2, y + b * 0.77, b * 0.76, "#26365c", h) : "");
    }).join("");
  }
  function blok(x, y, w, h, renk, t, b) { return kare(x, y, w, h, renk, "rx='3.5'") + kare(x, y, w, h * 0.25, "#fff", "rx='2' opacity='.28'") + (t ? yazi(x + w / 2, y + h * 0.74, b || 12, "#fff", t) : ""); }
  function kafes(renk, cizgiR, sag, alt, ic, sR) {   // 3×3 kafes; sağda satır, altta sütun ipuçları
    var t = zemin(renk) + kare(16, 6, 60, 60, "#fff", "rx='3'") + cizgi("M36 6V66M56 6V66M16 26H76M16 46H76", cizgiR, 1.4);
    ic.forEach(function (n) { t += yazi(26 + n[0] * 20, 21 + n[1] * 20, n[3] || 13, n[4] || "#26365c", n[2]); });
    sag.forEach(function (s, i) { t += kare(82, 8.5 + i * 20, 28, 15, sR, "rx='4'") + yazi(96, 20 + i * 20, 10.5, "#26365c", s); });
    alt.forEach(function (s, i) { t += kare(17.5 + i * 20, 70, 17, 14, "#fff", "rx='4' opacity='.92'") + yazi(26 + i * 20, 80.5, 9.5, "#26365c", s); });
    return t;
  }
  function us(a, b) { return a + "<tspan dy='-4' font-size='8'>" + b + "</tspan>"; }
  function pasta(cx, cy, r, renkler, bosluk) {
    return renkler.map(function (c, i) {
      var a = Math.PI / 3 * i - Math.PI / 2, b = a + Math.PI / 3, o = (a + b) / 2, x = cx + Math.cos(o) * bosluk, y = cy + Math.sin(o) * bosluk;
      return sekil("M" + x.toFixed(1) + " " + y.toFixed(1) + "L" + (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1) + "A" + r + " " + r + " 0 0 1 " + (x + r * Math.cos(b)).toFixed(1) + " " + (y + r * Math.sin(b)).toFixed(1) + "Z", c, "stroke='#fff' stroke-width='1.5' stroke-linejoin='round'");
    }).join("");
  }
  function araba(x, y, renk) {
    return sekil("M" + x + " " + y + "v-7q0 -3 4 -3l5 -7h13l6 7q6 0 6 4v6Z", renk) + sekil("M" + (x + 7) + " " + (y - 10) + "l3.5 -5h4.500v5ZM" + (x + 17) + " " + (y - 10) + "v-5h4l4 5Z", "#d9f0ff") +
      [9, 26].map(function (d) { return top(x + d, y, 4.2, "#1f2430") + top(x + d, y, 1.7, "#cfd6e2"); }).join("");
  }

  var RESIM = {
    // ---- Aile ----
    bambam: function () {
      var t = zemin("#7a1f3d") + sekil("M60 2L68 22L90 8L84 30L112 30L90 46L112 66L84 64L88 88L66 74L50 90L46 70L18 80L32 58L6 48L32 38L16 14L44 24Z", "#ff9f1c") + sekil("M60 16L66 30L82 22L78 36L98 40L82 50L94 64L76 62L74 78L60 68L46 78L44 62L26 64L38 50L22 40L42 36L38 22L54 30Z", "#ffd54a");
      t += top(58, 52, 21, "#23252f") + oval(50, 43, 6, 4, "#fff", "opacity='.35' transform='rotate(-35 50 43)'") + kare(66, 28, 11, 8, "#3b3e4d", "rx='2' transform='rotate(38 71 32)'") + cizgi("M74 28Q80 16 90 20", "#c9a26b", 2.6);
      t += sekil("M92 10l2 7l7 -2l-5 5l5 5l-7 -1l-2 7l-2 -7l-7 1l5 -5l-5 -5l7 2Z", "#fff3b0") + top(51, 52, 2.6, "#fff") + top(65, 52, 2.6, "#fff") + top(51.5, 52.5, 1.2, "#23252f") + top(65.5, 52.5, 1.2, "#23252f");
      return t + oval(58, 61, 4, 3.2, "#e0483e");
    },
    bil: function () {
      var t = zemin("#1f5fa8") + sekil("M0 0H34L10 90H0ZM120 0H86L110 90H120Z", "#2f78c8");
      t += harfler("KALEM", 17, 9, 15.6, [0, 2, 3], "#174a85");
      t += sekil("M43 41a17 14 0 0 1 34 0v10a17 14 0 0 1 -34 0Z", "#d4dbe6") + cizgi("M44 41H76M44 47H76M52 30V62M60 28V65M68 30V62", "#8a96a8", 1.4) + kare(42, 49, 36, 5, "#f2c230", "rx='2.5'");
      return t + kare(57, 65, 6, 14, "#33405a") + kare(44, 78, 32, 6, "#33405a", "rx='3'") + top(22, 62, 9, "#f2c230") + yazi(22, 66.5, 13, "#174a85", "?") + top(98, 62, 9, "#e0564a") + yazi(98, 66.5, 13, "#fff", "!");
    },
    anlat: function () {
      var t = zemin("#5b3aa6") + kisi(34, 50, 15, "#f2a81d", "#3a2417", false);
      t += kare(24, 53, 20, 9, "#fff", "rx='3' transform='rotate(-5 34 57)'") + cizgi("M29 55l10 5M39 55l-10 5", "#e0483e", 2);
      t += "<g transform='rotate(6 86 45)'>" + kare(63, 10, 46, 68, "#fff", "rx='6'") + kare(63, 10, 46, 18, "#2f8fd6", "rx='6'") + kare(63, 20, 46, 8, "#2f8fd6") + yazi(86, 23.5, 11, "#fff", "DENİZ");
      ["mavi", "plaj", "su"].forEach(function (k, i) { t += yazi(90, 41 + i * 14, 9.5, "#7a2430", k) + top(71.5, 38 + i * 14, 4, "#e0483e") + cizgi("M69.8 " + (36.3 + i * 14) + "l3.4 3.400m0 -3.400l-3.4 3.4", "#fff", 1.2); });
      return t + "</g>";
    },
    evet: function () {
      var t = zemin("#5b2a8c") + sekil("M42 90L54 30H66L78 90Z", "#f3e3bf") + sekil("M46 30L43 12L53 20L60 6L67 20L77 12L74 30Z", "#ffd54a");
      t += balon(5, 34, 42, 22, "#1c8a53", 30) + yazi(26, 49.5, 12, "#fff", "EVET") + balon(72, 34, 44, 22, "#d62839", 84) + yazi(94, 49.5, 11.5, "#fff", "HAYIR");
      t += cizgi("M8 57L44 33M75 57L113 33", "#fff", 3.4);
      return t + sekil("M50 86Q50 80 55 78L57 71H63L65 78Q70 80 70 86Z", "#1769d1", "stroke='#fff' stroke-width='1.2'") + top(60, 64, 8.5, "#1769d1", "stroke='#fff' stroke-width='1.5'");
    },
    kelime: function () {
      var t = zemin("#b5333f") + sekil("M60 0H120V90H60Z", "#1f4e8c");
      t += kisi(26, 58, 12, "#f2c230", "#3a2417", true) + kisi(94, 58, 12, "#4caf6a", "#8a3f1d", false);
      return t + balon(5, 9, 48, 25, "#fff", 24) + cizgi("M12 17H46M12 24H36", "#b9a7ab", 3) + balon(66, 9, 49, 25, "#ffe9a8", 84) + yazi(90.5, 26, 13, "#1f4e8c", "ELMA") + kare(58.5, 0, 3, 90, "#fff");
    },
    kap: function () {
      function kart(x, y, d, renk, ic) { return "<g transform='rotate(" + d + " " + (x + 19) + " " + (y + 25) + ")'>" + kare(x, y, 38, 50, "#fff", "rx='6' stroke='" + renk + "' stroke-width='4.5'") + ic + "</g>"; }
      var t = zemin("#3c2a78") + kart(13, 13, -9, "#22b8cf", yazi(32, 44, 17, "#26365c", "√49")) + kart(69, 13, 9, "#ff7b7b", yazi(88, 44, 17, "#26365c", "|−7|"));
      return t + kare(35, 65, 50, 21, "#a3170f", "rx='10.5'") + kare(35, 62, 50, 21, "#f04438", "rx='10.5'") + yazi(60, 77.5, 14, "#fff", "KAP!") + cizgi("M60 6V14M50 9l3 6M70 9l-3 6", "#ffd54a", 2.6);
    },
    dilim: function () {
      return zemin("#26365c") + pasta(50, 46, 32, ["#2f6fd1", "#d6409f", "#f2c230", "#8a5a2e", "#3fa865", "#f0803c"], 2.5) + top(50, 46, 7, "#fff") +
        "<g transform='rotate(14 98 66)'>" + kare(85, 53, 27, 27, "#fff", "rx='5'") + [[92, 60], [105, 60], [98.5, 66.5], [92, 73], [105, 73]].map(function (n) { return top(n[0], n[1], 2.4, "#c0392b"); }).join("") + "</g>";
    },
    masa: function () {
      var t = kare(0, 0, 60, 90, "#b58863") + sekil("M0 0h30v30H0ZM30 30h30v30H30ZM0 60h30v30H0Z", "#f0d9b5") + yazi(30, 64, 52, "#1b1b1f", "♞\uFE0E") + kare(60, 0, 60, 90, "#dcb068") + cizgi("M75 0V90M90 0V90M105 0V90M60 15H120M60 30H120M60 45H120M60 60H120M60 75H120", "#7a5424", 1.2);
      [[75, 30, 0], [90, 30, 1], [90, 45, 0], [105, 45, 1], [75, 60, 1], [90, 60, 0], [105, 30, 1], [75, 45, 0]].forEach(function (n) { t += top(n[0], n[1], 6.8, n[2] ? "#fff" : "#1b1b1f", "stroke='#1b1b1f' stroke-width='.8'"); });
      return t + kare(58.5, 0, 3, 90, "#26365c");
    },
    // ---- Kutu ----
    kervan: function () {
      var t = zemin("#f6a04d") + kare(0, 0, 120, 26, "#ee7752") + top(92, 28, 13, "#fff0c2") + sekil("M0 60Q30 42 62 56T120 50V90H0Z", "#e0b06a");
      t += sekil("M6 58V38H12V34q5 -8 10 0V38H40V34q5 -8 10 0V38H56V58Z", "#a8623a") + sekil("M26 58V49q5 -7 10 0V58Z", "#5a2f1a") + top(17, 28, 1.5, "#ffd54a") + top(45, 28, 1.5, "#ffd54a");
      t += sekil("M0 72Q40 60 120 70V90H0Z", "#c98d45");
      t += cizgi("M67 60V80M73 60V80M89 60V80M95 60V80", "#8a5426", 3.4) + sekil("M62 58Q62 46 72 47Q80 30 89 47Q98 48 99 55L104 55Q106 46 104 38Q103 31 109 31H115Q118 32 117 35L111 37Q113 50 108 60Q104 65 98 64H67Q62 64 62 58Z", "#a96b35") + sekil("M70 46Q80 30 90 46V59H70Z", "#c0392b") + cizgi("M70 53H90", "#ffd54a", 2.4) + cizgi("M62 56q-4 4 -3 9", "#8a5426", 2) + top(110.5, 34, 0.9, "#1f1208");
      return t + kare(12, 72, 11, 11, "#f2c230", "rx='2'") + kare(25, 72, 11, 11, "#e0564a", "rx='2'") + kare(18, 60.5, 11, 11, "#fff", "rx='2' stroke='#d8cbb5'");
    },
    kivilcim: function () {
      var t = zemin("#34152f");
      [["#4c9a55", -30], ["#3b82c4", -10], ["#7d4fc0", 10], ["#d9532c", 30]].forEach(function (k) {
        t += "<g transform='rotate(" + k[1] + " 60 104)'>" + kare(43, 14, 34, 52, "#fbf3e0", "rx='5' stroke='" + k[0] + "' stroke-width='4'") + kare(45, 16, 30, 13, k[0], "rx='2'") + "</g>";
      });
      return t + sekil("M60 30Q63 49 82 52Q63 55 60 74Q57 55 38 52Q57 49 60 30Z", "#ffb52e", "stroke='#5c1c14' stroke-width='3' stroke-linejoin='round'");
    },
    maden: function () {
      var t = zemin("#8ecdf0") + sekil("M0 62L26 18L46 48L70 10L96 46L108 32L120 50V90H0Z", "#6f7f92") + sekil("M26 18L18 32L25 29L30 34L35 31ZM70 10L60 26L68 23L73 29L82 27Z", "#fff") + sekil("M0 66Q60 52 120 66V90H0Z", "#5d9a4f");
      t += sekil("M36 84V62Q36 42 58 42T80 62V84Z", "#7a5230") + sekil("M42 84V63Q42 48 58 48T74 63V84Z", "#221a18") + cizgi("M36 84V60M80 84V60M35 56H81", "#a87243", 5);
      t += sekil("M46 68H72L68 82H50Z", "#59616f") + sekil("M49 68l4 -8h7l3 4l5 -3l3 7Z", "#62d0ee") + cizgi("M53 60l3 8l4 -8M63 64l2 4", "#fff", 0.9) + top(53, 84, 3.6, "#23252f") + top(65, 84, 3.6, "#23252f");
      return t + "<g transform='rotate(38 100 68)'>" + kare(98, 52, 4, 32, "#a87243", "rx='2'") + sekil("M84 58Q100 44 116 58Q100 51 84 58Z", "#4a5260") + "</g>";
    },
    penguen: function () {
      var t = zemin("#8fd3f5") + "<g fill='#fff' opacity='.85'><ellipse cx='22' cy='18' rx='13' ry='5'/><ellipse cx='30' cy='14' rx='9' ry='5'/><ellipse cx='98' cy='14' rx='12' ry='4.5'/></g>" + sekil("M0 70Q24 44 52 66T120 56V90H0Z", "#6fb56a");
      t += kare(0, 76, 46, 14, "#7a5230") + kare(0, 73, 46, 6, "#4caf50") + kare(74, 76, 46, 14, "#7a5230") + kare(74, 73, 46, 6, "#4caf50");
      t += kare(88, 28, 20, 20, "#f2c230", "rx='4' stroke='#b98500' stroke-width='1.8'") + yazi(98, 43, 14, "#7a5600", "?");
      t += "<g transform='rotate(8 54 46)'>" + sekil("M36 48l-11 -8q-2 5 6 15ZM72 46l11 -9q3 5 -5 15Z", "#1f2a44") + oval(54, 46, 19, 24, "#1f2a44") + oval(54, 51, 13, 17, "#fff") + oval(48.5, 35, 6, 6.5, "#fff") + oval(59.5, 35, 6, 6.5, "#fff") + top(50, 35, 2, "#1f2a44") + top(58.5, 35, 2, "#1f2a44") + sekil("M49.5 39h9l-4.5 6Z", "#f29a1d") + sekil("M37 46Q54 56 71 46V51Q54 61 37 51Z", "#e0332b") + sekil("M62 52l8 13l-7 1l-5 -11Z", "#c0261f") + oval(46, 70, 6, 3, "#f29a1d") + oval(62, 70, 6, 3, "#f29a1d") + "</g>";
      return t + sekil("M16 50l2.6 5.600l6 .7l-4.5 4.100l1.2 6l-5.3 -3l-5.3 3l1.2 -6l-4.5 -4.100l6 -.7Z", "#ffd54a", "stroke='#c98f00' stroke-width='.8'");
    },
    // ---- Matematik ----
    wordpath: function () {
      var t = zemin("#27306e") + top(98, 16, 8, "#fdf3c8") + top(14, 14, 1.6, "#ffe9a0") + top(32, 24, 1.4, "#ffe9a0") + top(78, 10, 1.6, "#ffe9a0") + sekil("M0 90V66Q34 54 62 62T120 56V90Z", "#8fd06b");
      t += sekil("M36 62V32H44V38H54V24H66V38H76V32H84V62Z", "#fbeed3", "stroke='#4a2f6b' stroke-width='2'") + sekil("M33 32L40 16L47 32ZM51 24L60 6L69 24ZM73 32L80 16L87 32Z", "#d6407f", "stroke='#4a2f6b' stroke-width='1.5'") + sekil("M54 62V52A6 6 0 0 1 66 52V62Z", "#8a4b22");
      [["A", 20, 72], ["B", 50, 76], ["C", 82, 70]].forEach(function (h) { t += top(h[1], h[2], 11, "#ffd54a", "stroke='#b9811b' stroke-width='2'") + '<text x="' + h[1] + '" y="' + (h[2] + 5) + '" font-size="14" font-weight="800" fill="#4a2f00" text-anchor="middle" font-family="sans-serif">' + h[0] + "</text>"; });
      return t;
    },
    oburkelime: function () {
      var t = zemin("#8ccdf0") + sekil("M0 62H120V90H0Z", "#6fc061");
      [["A", 26, "#e4572e"], ["B", 60, "#2f7ed8"], ["C", 94, "#8e44ad"]].forEach(function (h) { t += top(h[1], 42, 8, h[2]) + sekil("M" + (h[1] - 12) + " 8h24v24h-24Z", "#fff") + '<text x="' + h[1] + '" y="27" font-size="19" font-weight="800" fill="#1d2433" text-anchor="middle" font-family="sans-serif">' + h[0] + "</text>"; });
      t += top(36, 80, 8, "#d96a95") + top(46, 78, 10, "#f08bb0") + top(60, 69, 15, "#f08bb0");
      return t + top(55, 65, 4.4, "#fff") + top(66, 65, 4.4, "#fff") + top(56, 64, 2.2, "#1d1420") + top(67, 64, 2.2, "#1d1420") + cizgi("M55 74Q60 79 66 74", "#7a1f3d", 2);
    },
    besada: function () {
      var t = zemin("#8ed3f4") + top(104, 14, 8, "#fff0a8") + sekil("M0 64Q30 36 62 58T120 50V90H0Z", "#a8dca6") + kare(0, 72, 120, 18, "#a9754a") + kare(0, 69, 120, 6, "#6cc56f");
      [[78, 2], [100, 3]].forEach(function (k) { for (var i = 0; i < k[1]; i++) t += top(k[0], 62 - i * 13, 7, "#fff", "stroke='#9fc4de' stroke-width='1.5'"); });
      t += cizgi("M37 54Q26 56 23 66", "#e2383f", 6) + oval(42, 71, 6, 3, "#f6a02c") + oval(55, 71, 6, 3, "#f6a02c") + oval(48, 59, 14, 13, "#3b4a68") + oval(51, 61, 9.5, 10, "#fff") + oval(48, 43, 12.5, 11.5, "#3b4a68") + oval(52, 44, 9, 8.5, "#fff") + cizgi("M38 54Q49 59 60 53", "#e2383f", 6);
      return t + top(49.5, 42, 2.2, "#1d2433") + top(57, 42, 2.2, "#1d2433") + sekil("M52 45L62 47.5L52 50Z", "#f6a02c") + cizgi("M47 32Q45 26 50 26", "#3b4a68", 2.4);
    },
    kucukkuzey: function () {
      var t = zemin("#7fc8ee") + sekil("M0 62Q30 34 62 56T120 48V90H0Z", "#b9dcf0") + top(103, 15, 8, "#fff3b8");
      t += kare(88, 24, 9, 30, "#fff") + kare(88, 33, 9, 7, "#e2383f") + kare(87, 16, 11, 9, "#ffe27a") + sekil("M85 17L92.500 8L100 17Z", "#e2383f") + sekil("M74 66Q84 50 92 51T112 66Z", "#f3f8ff");
      t += kare(0, 72, 120, 18, "#e9d3a0") + kare(0, 69, 120, 6, "#fff6dc") + kare(10, 18, 22, 17, "#ffc940", "rx='5' stroke='#b97a12' stroke-width='1.8'") + yazi(21, 31, 12, "#33230a", "12") + top(76, 42, 6.5, "#fff", "stroke='#9fc4de'");
      t += cizgi("M39 55Q28 56 25 66", "#e2383f", 6) + oval(44, 71, 6, 3, "#f6a02c") + oval(57, 71, 6, 3, "#f6a02c") + oval(50, 59, 14, 13, "#3b4a68") + oval(53, 61, 9.5, 10, "#fff") + oval(50, 43, 12.500, 11.500, "#3b4a68") + oval(54, 44, 9, 8.500, "#fff") + cizgi("M40 54Q51 59 62 53", "#e2383f", 6);
      return t + top(51.500, 42, 2.2, "#1d2433") + top(59, 42, 2.2, "#1d2433") + sekil("M54 45L64 47.500L54 50Z", "#f6a02c") + cizgi("M49 32Q47 26 52 26", "#3b4a68", 2.4);
    },
    kelimeadasi: function () {
      var t = zemin("#9fd6f2") + sekil("M0 60Q34 44 66 58T120 52V90H0Z", "#9fd08a") + kare(0, 72, 120, 18, "#8a5a3c") + kare(0, 69, 120, 6, "#f5fbff");
      [["c", 66, "#e4572e"], ["a", 84, "#2f7ed8"], ["t", 102, "#8e44ad"]].forEach(function (h, i) { t += kare(h[1] - 8, 12 + (i % 2) * 5, 16, 16, "#fff", "rx='4' stroke='" + h[2] + "' stroke-width='2'") + yazi(h[1], 24 + (i % 2) * 5, 13, h[2], h[0]); });
      t += kare(72, 60, 32, 10, "#cfe8f7", "rx='3'") + kare(74, 36, 28, 25, "#fff", "rx='4' stroke='#7fb4d6' stroke-width='2'") + sekil("M80 47L81 39L86 43H90L95 39L96 47Z", "#f0a040") + top(88, 50, 8, "#f0a040") + top(85, 49, 1.3, "#1d2433") + top(91, 49, 1.3, "#1d2433") + cizgi("M86 53Q88 55 90 53", "#1d2433", 1);
      t += cizgi("M21 55Q10 56 7 66", "#e2383f", 6) + oval(26, 71, 6, 3, "#f6a02c") + oval(39, 71, 6, 3, "#f6a02c") + oval(32, 59, 14, 13, "#3b4a68") + oval(35, 61, 9.5, 10, "#fff") + oval(32, 43, 12.5, 11.5, "#3b4a68") + oval(36, 44, 9, 8.5, "#fff") + cizgi("M22 54Q33 59 44 53", "#e2383f", 6);
      return t + top(33.5, 42, 2.2, "#1d2433") + top(41, 42, 2.2, "#1d2433") + sekil("M36 45L46 47.5L36 50Z", "#f6a02c");
    },
    oburyolu: function () {
      var t = zemin("#8fd06b") + sekil("M0 0H120V34H0Z", "#e58fb4");
      ["#e4572e", "#f3a712", "#ffe14d", "#4caf50", "#2f7ed8"].forEach(function (c, i) { var r = 46 - i * 5; t += cizgi("M" + (66 - r) + " 52A" + r + " " + r + " 0 0 1 " + (66 + r) + " 52", c, 5); });
      t += sekil("M6 10H18V82H6Z", "#fff") + sekil("M6 58H18V82H6Z", "#2f7ed8") + sekil("M6 36H18V57H6Z", "#f3a712");
      t += top(62, 86, 9, "#d96a95") + top(64, 76, 11, "#f08bb0") + top(66, 62, 15, "#f08bb0");
      return t + top(61, 58, 4.4, "#fff") + top(72, 58, 4.4, "#fff") + top(62, 57, 2.2, "#1d1420") + top(73, 57, 2.2, "#1d1420") + cizgi("M61 67Q66 72 72 67", "#7a1f3d", 2);
    },
    liseyolu: function () {
      var t = zemin("#16244f") + top(20, 16, 1.2, "#fff") + top(38, 9, 1, "#fff") + top(104, 24, 1.3, "#fff") + top(112, 9, 1, "#fff") + top(12, 36, 1, "#fff");
      t += sekil("M0 90V66L26 44L46 62L60 52V90Z", "#2c3f74") + sekil("M22 90L50 40L58 36L70 14H82L94 34L100 40L120 78V90Z", "#8ea3cf") + sekil("M76 14H82L94 34L100 40L120 78V90H92L84 50Z", "#5f739f") + sekil("M50 40L58 36L70 14H82L90 27L80 36L72 29L64 42Z", "#fff");
      t += cizgi("M34 84Q96 80 92 66T62 50T84 30T77 17", "#ffe3a3", 2.6) + cizgi("M77 15V2", "#fff", 2) + sekil("M78 2H94L90 6.500L94 11H78Z", "#e23b4e");
      return t + sekil("M17 86Q17 75 22 73H36Q41 75 41 86Z", "#1769d1", "stroke='#fff' stroke-width='1.5'") + top(29, 64, 9, "#f2c9a0", "stroke='#2b2140' stroke-width='1.3'") + sekil("M18.500 62Q19 52 29 51.500Q39 52 39.500 62Q29 58 18.500 62Z", "#1769d1", "stroke='#2b2140' stroke-width='1.3'") + top(25.8, 65, 1.3, "#2b2140") + top(32.2, 65, 1.3, "#2b2140");
    },
    matyolu: function () {
      var t = zemin("#8ccdf0") + sekil("M0 90V58Q30 44 62 56T120 50V90Z", "#8fd06b") + sekil("M52 62L88 12L120 58V66Z", "#5b6fb5") + sekil("M88 12L76 29L84 26L90 31L97 25Z", "#fff");
      t += cizgi("M18 84C60 84 78 74 54 66S60 48 78 42S84 28 88 16", "#8a6a3c", 11) + cizgi("M18 84C60 84 78 74 54 66S60 48 78 42S84 28 88 16", "#f3dfb4", 8);
      t += cizgi("M88 14V2", "#5b3a1a", 2) + sekil("M89 2H104L100 6.500L104 11H89Z", "#d62839");
      t += top(24, 26, 17, "#fff", "stroke='#c9822f' stroke-width='3'") + sekil("M24 26V10A16 16 0 0 1 39.200 21Z", "#ffcf4d", "stroke='#c9822f' stroke-width='1.5'") + cizgi("M24 26L33.400 39M24 26L14.600 39M24 26L8.800 21", "#c9b9a0", 1.6);
      t += sekil("M20 84Q20 76 26 74L28 66H38L40 74Q46 76 46 84Z", "#d62839", "stroke='#fff' stroke-width='1.5'") + sekil("M21 52L22 41L30 46H36L44 41L45 52Q43 63 33 67Q23 63 21 52Z", "#f08a3c", "stroke='#2b2140' stroke-width='1.5'");
      return t + top(28.5, 53, 1.9, "#2b2140") + top(37.5, 53, 1.9, "#2b2140") + top(33, 61, 1.9, "#2b2140");
    },
    kule: function () {
      var t = zemin("#33236b") + kare(12, 0, 96, 90, "#281b57");
      t += blok(36, 9, 48, 19, "#8a5be0", "1/2", 13) + cizgi("M44 33v5M60 33v7M76 33v5", "#b9a4ee", 2.2);
      t += blok(12, 48, 24, 20, "#d9921a", "1/4", 12) + blok(84, 48, 24, 20, "#3fa865", "1/4", 12) + kare(36, 48, 48, 20, "none", "stroke='#cbb9ff' stroke-width='1.6' stroke-dasharray='4 3' rx='3.5'");
      return t + blok(12, 69, 32, 20, "#e0564a", "1/3", 12) + blok(44, 69, 32, 20, "#2f8fd6", "1/3", 12) + blok(76, 69, 32, 20, "#d6409f", "1/3", 12);
    },
    obur: function () {
      var t = zemin("#7a4a28") + kare(0, 0, 120, 12, "#8ecdf0") + kare(0, 11, 120, 6, "#5d9a4f") + cizgi("M-6 62H40Q52 62 52 50V46Q52 38 62 38H128", "#3d2212", 24);
      [[8, 62, 7], [18, 62.5, 8], [29, 62, 9], [40, 60, 9.6], [48.5, 52, 10.2]].forEach(function (n, i) { t += top(n[0], n[1], n[2], i % 2 ? "#f58ab4" : "#ee6fa1"); });
      t += top(60, 41, 12.5, "#f58ab4") + top(58, 36, 3.7, "#fff") + top(66, 36, 3.7, "#fff") + top(59.2, 36.5, 1.7, "#2b1c14") + top(67.2, 36.5, 1.7, "#2b1c14") + sekil("M56 44Q64 43 71 42Q70 51 63 51Q57 50 56 44Z", "#8c2347");
      function bocek(x, y, renk, s) { return cizgi("M" + (x - 5) + " " + (y + 5) + "l-3 5M" + x + " " + (y + 6) + "v5M" + (x + 5) + " " + (y + 5) + "l3 5", "#1f1208", 1.5) + oval(x, y, 11, 8, renk) + top(x - 11, y, 3.5, "#2b1c14") + yazi(x + 1, y + 3.7, 10, "#fff", s); }
      t += bocek(93, 37, "#2f8fd6", "1/2") + "<g fill='#9a6238'><circle cx='20' cy='32' r='4'/><circle cx='100' cy='66' r='5'/><circle cx='76' cy='80' r='3.5'/><circle cx='36' cy='82' r='3'/></g>";
      return t + bocek(82, 67, "#3fa865", "¼");
    },
    ekok: function () { return kafes("#1d7a5f", "#9cc7b8", [12,8,12], [4,2,2], [[0, 0, "4"], [1, 0, "6"], [1, 1, "2"], [2, 1, "4"], [0, 2, "12"], [2, 2, "?", 14, "#e0663a"]], "#ffe08a"); },
    us: function () {
      var t = kafes("#23408f", "#a9b8e6", ["", "", ""], ["", "", ""], [[0, 0, us("2", "3")], [1, 0, us("2", "2")], [2, 1, us("2", "4")], [1, 1, "4"], [0, 2, "2"], [2, 2, "8"]], "#9fd0ff");
      ["6", "7", "8"].forEach(function (u, i) { t += yazi(96, 21 + i * 20, 11, "#26365c", us("2", u)); });
      ["6", "7", "8"].forEach(function (u, i) { t += "<text x='" + (26 + i * 20) + "' y='82' font-size='10' font-weight='800' fill='#26365c' text-anchor='middle' font-family='sans-serif'>2<tspan dy='-3.5' font-size='7'>" + u + "</tspan></text>"; });
      return t;
    },
    kalan: function () {
      var t = zemin("#8c3b1f") + "<g transform='rotate(-4 60 30)'>" + ["7", "3", "5"].map(function (n, i) { return kare(18 + i * 21, 12, 19, 26, "#fff", "rx='4'") + yazi(27.5 + i * 21, 32, 19, "#26365c", n); }).join("") + "</g>" + yazi(95, 33, 19, "#ffd98a", ": 9");
      for (var i = 0; i < 9; i++) t += top(17 + i * 8, 58, 3.3, "#f2c230");
      t += cizgi("M12 66V68H86V66", "#ffd98a", 1.6);
      for (i = 0; i < 6; i++) t += top(17 + i * 8, 78, 3.3, "#fff");
      return t + top(97, 69, 14, "#e0483e", "stroke='#fff' stroke-width='2.5'") + yazi(97, 75.5, 18, "#fff", "6");
    },
    tugla: function () {
      var t = zemin("#a9d8f0") + kare(0, 80, 120, 10, "#7f8b62");
      for (var y = 0; y < 5; y++) for (var x = 0; x < 5; x++) {
        var X = 6 + x * 17 - (y % 2 ? 8.5 : 0), g = 16, s = 78 - (y + 1) * 11;
        if (y % 2 && x === 0) { X = 6; g = 7.5; }
        if (y === 4 && x > 1 || y === 3 && x > 3) continue;
        t += kare(X, s, g, 10, (x + y) % 3 ? "#c9542e" : "#b0441f", "rx='1.5'");
      }
      t += kisi(103, 45, 9, "#f2a81d", "#3a2417", false) + sekil("M93 43a10 9.5 0 0 1 20 0h3v2.500H90V43Z", "#ffd21f") + cizgi("M92 66L80 52", "#f2a81d", 5) + top(80, 51, 3.2, "#f2c49b") + kare(68, 38, 17, 10, "#e06a3f", "rx='1.5'");
      return t + yazi(76.5, 46, 8.5, "#fff", "p");
    },
    havuz: function () {
      var t = zemin("#ffe3b3") + kare(12, 34, 96, 50, "#e8eef5", "rx='5'") + kare(17, 38, 86, 42, "#bfe6f7") + sekil("M17 56q7.2 -5 14.3 0t14.3 0t14.3 0t14.3 0t14.3 0t14.5 0V80H17Z", "#2f9bd6") + sekil("M17 66q7.2 -4 14.3 0t14.3 0t14.3 0t14.3 0t14.3 0t14.5 0V80H17Z", "#1f7fb8");
      function musluk(x, k) { return cizgi("M" + (x - 14 * k) + " 14H" + x + "Q" + (x + 6 * k) + " 14 " + (x + 6 * k) + " 22", "#8793a3", 7, "stroke-linecap='butt'") + cizgi("M" + (x - 5 * k) + " 12V5M" + (x - 11 * k) + " 5H" + (x + 1 * k), "#c0392b", 3) + kare(x + 6 * k - 2.5, 25, 5, 31, "#5fc0ea", "rx='2.5'"); }
      return t + musluk(30, 1) + musluk(90, -1) + kare(103, 70, 13, 7, "#8793a3") + sekil("M116 73q3 4 3 8a3 3 0 0 1 -6 0q0 -4 3 -8Z", "#2f9bd6");
    },
    yol: function () {
      var t = zemin("#9ad7f2") + top(98, 16, 8, "#ffe27a") + sekil("M0 50Q28 28 58 46T120 40V90H0Z", "#6fb56a") + kare(0, 54, 120, 28, "#4a5160") + cizgi("M4 68H116", "#fff", 2.2, "stroke-dasharray='9 7' stroke-linecap='butt'");
      t += araba(6, 64, "#e0483e") + "<g transform='translate(120 0) scale(-1 1)'>" + araba(6, 79, "#f2c230") + "</g>";
      return t + cizgi("M48 59H64M60 55.500l4.5 3.500l-4.5 3.5", "#fff", 2) + cizgi("M72 75H56M60 71.500l-4.5 3.500l4.5 3.5", "#fff", 2) + kare(47, 17, 26, 17, "#1f6fbf", "rx='3'") + yazi(60, 29.5, 10, "#fff", "km") + kare(59, 34, 2, 14, "#7c8794");
    },
    yuzde: function () {
      var t = zemin("#0f6b74");
      for (var y = 0; y < 5; y++) for (var x = 0; x < 5; x++) { var n = (4 - y) * 5 + x; t += kare(10 + x * 12, 16 + y * 12, 10.5, 10.5, n < 10 ? "#ffd54a" : "#2e8f99", "rx='2'"); }
      return t + yazi(94, 41, 21, "#fff", "%40") + cizgi("M80 50H108", "#7fd0d8", 2) + yazi(94, 70, 17, "#ffd54a", "100x");
    },
    terazi: function () {
      var t = zemin("#3f2c78") + kare(57.5, 22, 5, 54, "#e9c46a") + kare(38, 76, 44, 7, "#e9c46a", "rx='3'") + kare(18, 21, 84, 4.5, "#f2d58a", "rx='2'") + top(60, 21, 6, "#e9c46a") + cizgi("M26 24L12 58M26 24L40 58M94 24L80 58M94 24L108 58", "#cbbdf0", 1.4);
      t += blok(13, 42, 13, 14, "#e0564a", "x", 11) + blok(27, 42, 13, 14, "#e0564a", "x", 11) + [[82, 46], [94, 46], [88, 35.5]].map(function (n) { return blok(n[0], n[1], 10.5, 10, "#2f8fd6", "2", 8.5); }).join("");
      return t + sekil("M8 57H44Q40 69 26 69T8 57ZM76 57H112Q108 69 94 69T76 57Z", "#f2d58a");
    },
    carpim: function () {
      var t = zemin("#a3264f") + cizgi("M60 26L34 58M60 26L86 58", "#f4a9c0", 3.5);
      t += kare(19, 8, 82, 24, "#fff", "rx='8'") + "<text x='60' y='25' font-size='14' font-weight='800' fill='#a3264f' text-anchor='middle' font-family='sans-serif'>x<tspan dy='-5' font-size='9'>2</tspan><tspan dy='5'> + 5x + 6</tspan></text>";
      return t + top(32, 64, 17, "#ffd54a") + yazi(32, 71.5, 21, "#7a1a3a", "2") + top(88, 64, 17, "#7fd0f5") + yazi(88, 71.5, 21, "#17405c", "3") + yazi(60, 60, 15, "#fff", "×") + yazi(60, 78, 17, "#fff", "+");
    },
    uzaklik: function () {
      var t = zemin("#e9f1fb") + cizgi("M6 58H114M10 54l-4 4l4 4M110 54l4 4l-4 4", "#26365c", 2.4);
      for (var i = -3; i <= 3; i++) t += cizgi("M" + (60 + i * 15) + " 54V62", "#26365c", 2) + yazi(60 + i * 15, 77, 10, "#26365c", i < 0 ? "−" + -i : i);
      t += cizgi("M58 48Q37 22 17 47", "#e0483e", 3) + cizgi("M62 48Q83 22 103 47", "#2f8fd6", 3) + top(15, 58, 5.5, "#e0483e", "stroke='#fff' stroke-width='1.5'") + top(105, 58, 5.5, "#2f8fd6", "stroke='#fff' stroke-width='1.5'") + top(60, 58, 4, "#26365c");
      return t + yazi(60, 22, 17, "#26365c", "|x| = 3");
    },
    makine: function () {
      function cark(x, y, r, renk) { var t = ""; for (var i = 0; i < 8; i++) t += kare(x - r * 0.2, y - r * 1.3, r * 0.4, r * 0.6, renk, "transform='rotate(" + i * 45 + " " + x + " " + y + ")'"); return t + top(x, y, r, renk) + top(x, y, r * 0.38, "#26365c"); }
      var t = zemin("#ffd9a0") + kare(0, 78, 120, 12, "#c98d45") + sekil("M36 8H70L60 26H46Z", "#7c8aa0") + kare(26, 26, 62, 50, "#3b6fb5", "rx='8'") + kare(26, 26, 62, 9, "#5a8fd6", "rx='4.5'");
      t += kare(33, 40, 27, 28, "#26365c", "rx='5'") + cark(42, 50, 6, "#f2c230") + cark(52, 60, 5, "#e0564a") + yazi(74, 60, 21, "#fff", "f", "font-style='italic'") + kare(86, 54, 16, 13, "#7c8aa0", "rx='2'");
      return t + top(22, 13, 9.5, "#e0483e") + yazi(22, 18, 13, "#fff", "3") + cizgi("M33 11q5 -4 9 -1", "#a3170f", 2) + top(108, 68, 9.5, "#3fa865") + yazi(108, 73, 13, "#fff", "7") + top(68, 41, 2.2, "#7dff9a") + top(76, 41, 2.2, "#ffd54a");
    },
    // ---- Sudoku ----
    sudoku: function () {
      var t = zemin("#c9d8f0") + kare(20, 5, 80, 80, "#fff") + cizgi("M40 5V85M80 5V85M20 25H100M20 65H100", "#a9b9d6", 1.2) + cizgi("M60 5V85M20 45H100M20 5H100V85H20Z", "#26365c", 2.6);
      [[0, 0, 1], [2, 0, 3], [1, 1, 4], [3, 1, 2], [0, 2, 4], [2, 2, 1], [1, 3, 3], [3, 3, 4]].forEach(function (n) { t += yazi(30 + n[0] * 20, 20.5 + n[1] * 20, 15, "#1f4e8c", n[2]); });
      return t + kare(62, 47, 17, 17, "#ffe08a") + yazi(70, 60.5, 15, "#e0663a", 1);
    },
    ksudoku: function () {
      var t = zemin("#33236b") + kare(20, 5, 80, 80, "#efeaff") + cizgi("M40 5V85M80 5V85M20 25H100M20 65H100", "#b9a9e6", 1.2) + cizgi("M60 5V85M20 45H100M20 5H100V85H20Z", "#5b3aa6", 2.6);
      [[0, 0, "√9", 12], [2, 0, "2²", 13], [1, 1, "8÷4", 9.5], [3, 1, "4−1", 9.5], [0, 2, "|−2|", 8.5], [2, 2, "3", 15], [1, 3, "5−1", 9.5], [3, 3, "2", 15]].forEach(function (n) { t += yazi(30 + n[0] * 20, 19.5 + n[1] * 20, n[3], n[2].length > 1 ? "#5b3aa6" : "#e0663a", n[2]); });
      return t;
    }
  };
  window.KK_RESIM = function (id) { return RESIM[id] ? '<svg viewBox="0 0 120 90" aria-hidden="true">' + RESIM[id]() + "</svg>" : ""; };
  document.querySelectorAll("[data-resim]").forEach(function (a) { a.insertAdjacentHTML("afterbegin", window.KK_RESIM(a.getAttribute("data-resim"))); });
})();
