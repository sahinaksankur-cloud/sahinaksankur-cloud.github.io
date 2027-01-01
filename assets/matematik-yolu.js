/* 🧮 Matematik Yolu (matematik-yolu.html): 3. sınıf, 1–4 kişi. Her soru 3 adım; ilk denemede bilinen adım 1 basamak, üçü de bilinirse +1. Zirve 20. basamak.
   Konular MEB 3. sınıf programından: eldeli toplama, para, kesir (birim kesir, pay–payda), saat. Çizimler SVG, sesler Web Audio; dosya yok. */
(function () {
  "use strict";
  var kutu = document.getElementById("my"); if (!kutu) return;
  var ZIRVE = 20, ARA = 24, BOY = 590, UST = 78;   // UST: sarayın sığdığı ek gökyüzü
  var KONU = [["toplama", "Eldeli toplama", "#1d5fbf"], ["para", "Para", "#15803d"], ["kesir", "Kesirler", "#c2410c"], ["saat", "Saatler", "#7a3fb5"]];
  var BOLGE = ["Çiçek Bahçesi", "Mavi Göl", "Çam Ormanı", "Karlı Tepe", "Yıldız Zirvesi"];
  var RENK = ["#d62839", "#1769d1", "#12805c", "#7a3fb5", "#c2410c", "#c2257a"], RENK_AD = ["Kırmızı", "Mavi", "Yeşil", "Mor", "Turuncu", "Pembe"];

  // ---- Araçlar ----
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-my-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem("kk-my-" + k); else localStorage.setItem("kk-my-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function ara(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rast(d) { return d[ara(0, d.length - 1)]; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = ara(0, i), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  function iki(n) { return (n < 10 ? "0" : "") + n; }
  function st(h, m) { return ((h + 11) % 12 + 1) + "." + iki(m); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/matematik-yolu/" + y, "Matematik Yolu"); }
  var yavas = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Bir adım: soru, doğru şık, yanlış şık adayları (ilk iki farklısı alınır), ipucu. Şık yazı ya da {c: çizim} olur.
  function adim(s, dogru, yanlis, ipucu) {
    var o = [dogru], g = [JSON.stringify(dogru)];
    yanlis.forEach(function (y) { var j = JSON.stringify(y); if (o.length < 3 && g.indexOf(j) < 0) { o.push(y); g.push(j); } });
    karistir(o); return { s: s, o: o, d: o.map(function (x) { return JSON.stringify(x); }).indexOf(g[0]), i: ipucu };
  }

  // ---- Ses ----
  var A = Object.assign({ n: 2, bil: 0, ses: true, zor: 0, konu: [1, 1, 1, 1], kisi: [0, 1, 2, 3].map(function (i) { return { ad: "", renk: i, sekil: i }; }) }, oku("ayar", {}));
  var ac = null, GAM = [0, 2, 4, 7, 9];
  function nota(f, bas, sure, tip, guc, f2) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain();
    o.type = tip || "triangle"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc || 0.28, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + sure + 0.02);
  }
  function perde(b) { return 220 * Math.pow(2, (GAM[b % 5] + 12 * Math.floor(b / 5)) / 12 * 0.75); }   // yukarı çıktıkça incelir
  function hiz(b) { return 430 - Math.min(b, 17) * 10; }   // bir basamağın süresi (ms)
  var SES = {
    tik: function () { nota(640, 0, 0.06, "triangle", 0.2, 480); },
    dogru: function (b) { nota(perde(b), 0, 0.3); nota(perde(b) * 1.5, 0.1, 0.35, "triangle", 0.22); },
    yanlis: function () { nota(300, 0, 0.18, "sine", 0.25, 240); nota(240, 0.17, 0.25, "sine", 0.22, 200); },
    bozdur: function () { [0, 1, 2, 3, 4].forEach(function (i) { nota(1500 + i * 130, i * 0.06, 0.07, "square", 0.06); }); nota(1320, 0.36, 0.5, "triangle", 0.25); },
    yuru: function (b, n) {   // yükseldikçe hızlanır, üstüne ikinci ses ve davul biner
      var h = hiz(b) / 1000; for (var i = 1; i <= n; i++) { var t = (i - 1) * h, k = b + i; nota(170, t, 0.08, "triangle", 0.4, 90); nota(perde(k), t + 0.03, h * 0.86); if (k > 8) nota(perde(k) * 1.5, t + 0.06, h * 0.8, "sine", 0.14); if (k > 14) { nota(95, t, 0.16, "sine", 0.5, 48); nota(95, t + h / 2, 0.12, "sine", 0.35, 48); } }
    },
    bolge: function (k) { [0, 2, 4, 7].forEach(function (a, i) { nota(perde(k * 4 + a), i * 0.09, 0.3, "triangle", 0.24); }); nota(perde(k * 4 + 9), 0.38, 0.7, "sine", 0.22); },
    kalp: function () { [0, 0.22, 0.75, 0.97].forEach(function (t, i) { nota(i % 2 ? 62 : 78, t, 0.18, "sine", 0.55, 42); }); },
    fisek: function () { nota(500, 0, 0.5, "sine", 0.06, 1700); },
    patla: function () {
      var n = ac.sampleRate * 0.9, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), o = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      for (var i = 0; i < n; i++) { var u = i / n; d[i] = (Math.random() * 2 - 1) * (Math.pow(1 - u, 5) + (u > 0.25 && Math.random() < 0.012 ? (1 - u) * 1.6 : 0)); }
      f.type = "lowpass"; f.frequency.value = 1500 + Math.random() * 1500; g.gain.value = 0.32; o.buffer = b; o.connect(f); f.connect(g); g.connect(ac.destination); o.start(); nota(110, 0, 0.35, "sine", 0.35, 45);
    },
    zirve: function () { [392, 523, 659, 784, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.15, 0.34); nota(f / 2, i * 0.15, 0.3, "sine", 0.2); }); [1047, 1319, 1568].forEach(function (f) { nota(f, 1.15, 1.3, "triangle", 0.14); }); }
  };
  function cal(ad, a, b) { if (!A.ses) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SES[ad](a, b); } catch (e) {} }

  // ---- Çizim ----
  function P(d, f, k) { return '<path d="' + d + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function D(x, y, r, f, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function E(x, y, a, b, f, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function K(x, y, w, h, f, r, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function T(x, y, b, f, s, k) { return '<text x="' + x + '" y="' + y + '" font-size="' + b + '" fill="' + f + '" text-anchor="middle" font-weight="700" ' + (k || "") + ">" + s + "</text>"; }
  function G(t, s, k) { return '<g transform="' + t + '" ' + (k || "") + ">" + s + "</g>"; }
  function C(r, w) { return 'stroke="' + r + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"'; }
  function svg(w, h, s, ad) { return '<svg viewBox="0 0 ' + w + " " + h + '" ' + (ad ? 'role="img" aria-label="' + esc(ad) + '"' : 'aria-hidden="true"') + ">" + s + "</svg>"; }
  var KY = "#2b2140";
  function goz(x1, x2, y) { return D(x1, y, 2.6, KY) + D(x2, y, 2.6, KY) + D(x1 + 0.9, y - 0.9, 0.9, "#fff") + D(x2 + 0.9, y - 0.9, 0.9, "#fff"); }
  // Hayvan başları: merkez (0,0), yarıçap ~16
  var HAYVAN = [
    ["Tilki", P("M-15-4L-14-19L-5-13ZM15-4L14-19L5-13Z", "#e8702a", C(KY, 1.6)) + P("M-12-8L-12-15L-7-12ZM12-8L12-15L7-12Z", "#3b2130") + P("M-16-4Q-14-14 0-14Q14-14 16-4Q12 10 0 15Q-12 10-16-4Z", "#f08a3c", C(KY, 1.6)) + P("M-15-2Q-7 0-4 6Q-2 12 0 14Q2 12 4 6Q7 0 15-2Q11 9 0 14Q-11 9-15-2Z", "#fff6e8") + goz(-6, 6, -2) + E(0, 8, 2.8, 2, KY)],
    ["Penguen", D(0, 0, 16, "#2f4a7a", C(KY, 1.6)) + P("M0-7Q-5-12-10-7Q-14 0-9 8Q-5 13 0 13Q5 13 9 8Q14 0 10-7Q5-12 0-7Z", "#fff") + goz(-5, 5, -2) + P("M-5 3Q0 0 5 3Q2 8 0 8Q-2 8-5 3Z", "#f6a623", C(KY, 1.2)) + E(-9, 4, 2.4, 1.6, "#f7a8b8") + E(9, 4, 2.4, 1.6, "#f7a8b8")],
    ["Kedi", P("M-15-2L-14-18L-4-13ZM15-2L14-18L4-13Z", "#8a8fa3", C(KY, 1.6)) + P("M-12-7L-12-14L-7-12ZM12-7L12-14L7-12Z", "#f7a8b8") + E(0, 1, 16, 14, "#a7adc0", C(KY, 1.6)) + P("M-3-13L-2-7M0-13V-6M3-13L2-7", "none", C("#747a90", 2)) + E(0, 6, 7, 5, "#fff") + goz(-7, 7, -1) + P("M-2 4H2L0 6.500Z", "#e8708a") + P("M0 6.500Q-3 10-5 8M0 6.500Q3 10 5 8M-11 5L-18 3M-11 7L-18 8M11 5L18 3M11 7L18 8", "none", C(KY, 1.2))],
    ["Baykuş", P("M-14-8L-15-18L-5-14ZM14-8L15-18L5-14Z", "#8a5a34", C(KY, 1.6)) + E(0, 0, 16, 15, "#a9713f", C(KY, 1.6)) + P("M-9 9Q0 4 9 9Q5 15 0 15Q-5 15-9 9Z", "#f2dcb8") + D(-6, -2, 6.5, "#fff6df", C(KY, 1.2)) + D(6, -2, 6.5, "#fff6df", C(KY, 1.2)) + goz(-6, 6, -2) + P("M-2.500 3H2.500L0 8Z", "#f6a623", C(KY, 1))],
    ["Tavşan", E(-6, -17, 4, 10, "#f4eef6", C(KY, 1.6) + ' transform="rotate(-10 -6 -17)"') + E(6, -17, 4, 10, "#f4eef6", C(KY, 1.6) + ' transform="rotate(10 6 -17)"') + E(-6, -17, 1.8, 7, "#f7a8b8", 'transform="rotate(-10 -6 -17)"') + E(6, -17, 1.8, 7, "#f7a8b8", 'transform="rotate(10 6 -17)"') + E(0, 1, 15, 13.5, "#f9f5fb", C(KY, 1.6)) + goz(-6, 6, -1) + P("M-2 3H2L0 5.500Z", "#e8708a") + P("M0 5.500V8M-2.500 8H2.500V12H-2.500Z", "#fff", C(KY, 1.1)) + E(-10, 5, 2.6, 1.7, "#f7c3d0") + E(10, 5, 2.6, 1.7, "#f7c3d0")],
    ["Panda", D(-12, -12, 5.5, KY) + D(12, -12, 5.5, KY) + E(0, 0, 16, 14.5, "#fff", C(KY, 1.6)) + E(-6.5, -1, 5, 5.8, KY, 'transform="rotate(25 -6.5 -1)"') + E(6.5, -1, 5, 5.8, KY, 'transform="rotate(-25 6.5 -1)"') + D(-6, -1.5, 2, "#fff") + D(6, -1.5, 2, "#fff") + E(0, 6, 2.6, 1.8, KY) + P("M-4 9Q0 12 4 9", "none", C(KY, 1.3))]
  ];
  function piyon(p) {   // taban (0,0)
    var r = RENK[p.renk];
    return E(0, 2, 15, 4.5, "#000", 'opacity=".25"') + P("M-13 1Q-13-6-7-8L-5-16H5L7-8Q13-6 13 1Q0 6-13 1Z", r, C("#fff", 1.8)) + P("M-9-15Q0-10 9-15L8-11Q0-7-8-11Z", "#ffd54a") + G("translate(0 -28)", HAYVAN[p.sekil][1]);
  }
  function piyonSvg(p) { return '<svg viewBox="-20 -58 40 66" aria-hidden="true">' + piyon(p) + "</svg>"; }

  // Yol: 0 en altta, 20 zirvede
  function tas(b) { return { x: 180 + (b === ZIRVE ? 0 : 104 * Math.sin(b * 0.78 + 0.3)), y: BOY - 42 - b * ARA }; }
  function yer(i, b) {   // aynı basamaktakiler yan yana, yalnız olan ortada
    var l = []; O.kisi.forEach(function (p, j) { if (j === i || p.adim === b) l.push(j); }); var t = tas(b);
    return { x: t.x + (l.indexOf(i) - (l.length - 1) / 2) * 25, y: t.y + 2 };
  }
  function cam(x, y, b, f, kar) { return K(x - b * 0.06, y - b * 0.2, b * 0.12, b * 0.2, "#6b4423") + [0, 1, 2].map(function (i) { var w = b * (0.4 - i * 0.09), t = y - b * (0.16 + i * 0.25); return P("M" + (x - w) + " " + t + "Q" + x + " " + (t + 5) + " " + (x + w) + " " + t + "L" + x + " " + (t - b * 0.36) + "Z", f) + (kar ? P("M" + (x - w * 0.45) + " " + (t - b * 0.2) + "L" + x + " " + (t - b * 0.36) + "L" + (x + w * 0.45) + " " + (t - b * 0.2) + "Q" + x + " " + (t - b * 0.13) + " " + (x - w * 0.45) + " " + (t - b * 0.2) + "Z", "#fff") : ""); }).join(""); }
  function cicek(x, y, f) { return P("M" + x + " " + y + "v12", "none", C("#3f7d36", 2)) + [0, 72, 144, 216, 288].map(function (a) { a = a * Math.PI / 180; return D((x + 4.2 * Math.sin(a)).toFixed(1), (y - 4.2 * Math.cos(a)).toFixed(1), 3.3, f); }).join("") + D(x, y, 2.6, "#ffd54a"); }
  function yildiz(x, y, r, f) { var d = ""; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + (x + q * Math.sin(a)).toFixed(1) + " " + (y - q * Math.cos(a)).toFixed(1); } return P(d + "Z", f); }
  function saray(x, y) {   // taban ortası (0,0), yükseklik ~130
    var A1 = C("#4a2f6b", 2), duvar = "#fbeed3", golge = "#e9d3ab", cati = "#d6407f", isik = "#ffd54a";
    function kule(a, g, b, c) {   // gövde, mazgal, sivri çatı, pencere, flama
      var u = -b, o = a + g / 2;
      return K(a, u, g, b, duvar, 0, A1) + K(a + g * 0.66, u + 1, g * 0.34 - 1, b - 1, golge) + K(a - 3, u - 6, g + 6, 8, duvar, 2, A1) +
        P("M" + (a - 5) + " " + (u - 6) + "Q" + (o - 2) + " " + (u - 16) + " " + o + " " + (u - 6 - c) + "Q" + (o + 2) + " " + (u - 16) + " " + (a + g + 5) + " " + (u - 6) + "Z", cati, A1) +
        P("M" + o + " " + (u - 6 - c) + "v-11", "none", C("#4a2f6b", 1.8)) + P("M" + o + " " + (u - 17 - c) + "l13 3.5l-13 4Z", isik, C("#8a5a00", 1)) +
        P("M" + (o - 3.5) + " " + (u + 19) + "v-7a3.5 3.5 0 0 1 7 0v7Z", isik, C("#8a5a00", 1.3));
    }
    var m = ""; for (var i = 0; i < 7; i++) m += K(-47 + i * 14.2, -48, 8.5, 8, duvar, 1, A1);
    return G("translate(" + x + " " + y + ")", '<g class="my-hale">' + D(0, -60, 74, "#ffe9a0", 'opacity=".13"') + D(0, -60, 54, "#ffe9a0", 'opacity=".13"') + "</g>" +
      kule(-40, 17, 66, 24) + kule(23, 17, 66, 24) + kule(-14, 28, 82, 34) + m + K(-50, -41, 100, 41, duvar, 0, A1) + K(-49, -8, 98, 7, golge) +
      kule(-72, 24, 50, 27) + kule(48, 24, 50, 27) +
      P("M-13 0V-17A13 13 0 0 1 13-17V0Z", "#8a4b22", A1) + P("M0 0V-30M-13-14H13", "none", C("#5b2f14", 1.5)) + D(-3, -8, 1.3, isik) + D(3, -8, 1.3, isik) +
      P("M-34-14v-9a4 4 0 0 1 8 0v9ZM26-14v-9a4 4 0 0 1 8 0v9Z", isik, C("#8a5a00", 1.3)));
  }
  var ZEMIN = (function () {
    var t = K(0, -UST, 360, BOY + UST, "#1d2355"), y = function (s) { return BOY - s * 118; };
    [[18, 24], [52, 66], [94, 20], [300, 30], [338, 74], [264, 58], [24, 104], [330, 16], [40, -40], [78, -14], [20, -8], [318, -44], [286, -14], [344, -20], [100, -58], [262, -62]].forEach(function (p, i) { t += yildiz(p[0], p[1], i % 3 ? 3 : 6, "#ffe9a0"); });
    t += D(312, 62, 19, "#fdf3c8") + D(304, 56, 16, "#1d2355");
    t += P("M0 150L50 92L92 132L180 46L262 124L312 86L360 138V260H0Z", "#4a5aa0") + P("M180 46L150 76L166 72L180 84L194 72L212 78ZM50 92L34 110L50 106L66 108ZM312 86L296 100L312 98L328 102Z", "#fff");
    t += P("M0 136Q60 112 130 134T270 128T360 136V300H0Z", "#dcebfa") + P("M0 176Q90 150 190 178T360 166V300H0Z", "#f4f9ff") + cam(30, 196, 46, "#3c7d76", 1) + cam(326, 190, 52, "#3c7d76", 1) + cam(66, 226, 38, "#3c7d76", 1);
    t += G("translate(-66 -6)", D(300, 224, 11, "#fff", C("#9db4cf", 1.5)) + D(300, 208, 8, "#fff", C("#9db4cf", 1.5)) + P("M300 208l8 2l-8 1Z", "#f08a3c") + D(297, 206, 1, KY) + D(302, 206, 1, KY) + P("M293 214Q300 218 307 214", "none", C("#d62839", 3)));
    t += P("M0 " + (y(3) + 6) + "Q80 " + (y(3) - 18) + " 170 " + y(3) + "T360 " + (y(3) - 6) + "V480H0Z", "#2f7d4f") + cam(24, 300, 58, "#1f5f3a") + cam(60, 322, 44, "#276b43") + cam(338, 296, 60, "#1f5f3a") + cam(300, 330, 46, "#276b43");
    t += P("M0 " + (y(2) + 4) + "Q90 " + (y(2) - 16) + " 190 " + (y(2) + 2) + "T360 " + (y(2) - 4) + "V590H0Z", "#58b7e6") + P("M20 384h34M60 402h26M286 388h36M310 410h30M18 438h30M300 444h40", "none", C("#c9ecfb", 3.5)) + G("translate(-16 2)", P("M28 418Q44 432 64 418L58 430H34Z", "#d9532c", C("#7a2a12", 1.5)) + P("M45 416V392L62 412Z", "#fff")) + E(322, 426, 12, 6, "#3c9a55") + D(326, 423, 3.5, "#f7a8d0");
    t += P("M0 " + (y(1) + 2) + "Q80 " + (y(1) - 20) + " 180 " + y(1) + "T360 " + (y(1) - 8) + "V590H0Z", "#8fd06b") + P("M0 540Q120 520 220 540T360 530V590H0Z", "#7bc25a");
    [[22, 496, "#f76c8f"], [50, 526, "#a56be0"], [334, 492, "#a56be0"], [310, 522, "#f76c8f"], [340, 556, "#fff"], [290, 564, "#ff9b3d"]].forEach(function (c) { t += cicek(c[0], c[1], c[2]); });
    var d = ""; for (var b = 0; b <= ZIRVE * 6; b++) { var q = tas(Math.min(b / 6, ZIRVE - 0.001)); if (b === ZIRVE * 6) q = tas(ZIRVE); if (b > (ZIRVE - 1) * 6) { var u = (b - (ZIRVE - 1) * 6) / 6, s = tas(ZIRVE - 1), e = tas(ZIRVE); q = { x: s.x + (e.x - s.x) * u, y: s.y + (e.y - s.y) * u }; } d += (b ? "L" : "M") + q.x.toFixed(1) + " " + q.y.toFixed(1); }
    t += P(d, "none", C("#8a6a3c", 27)) + P(d, "none", C("#f3dfb4", 21));
    for (b = 0; b < ZIRVE; b++) { var m = tas(b); t += E(m.x, m.y, 12.5, 9, b % 4 ? "#fffaf0" : "#ffd54a", C("#b9975b", 1.8)) + T(m.x, m.y + 4, 11, "#5b4420", b || "•"); }
    var z = tas(ZIRVE); t += saray(z.x, z.y - 4) + E(z.x, z.y + 1, 88, 16, "#ffd54a", C("#8a5a00", 2.5)) + T(z.x, z.y + 4.5, 12, "#5b3a00", "ZİRVE");
    BOLGE.forEach(function (a, i) { var yy = [574, 462, 344, 228, 112][i], sag = i % 2; if (i < 4) t += K(sag ? 246 : 8, yy - 13, 106, 19, "#2b2140", 9, 'opacity=".72"') + T(sag ? 299 : 61, yy + 1, 11.5, "#fff", a); });
    return t;
  })();
  function yol(yaya) {
    var t = ZEMIN;
    O.kisi.map(function (p, i) { return i; }).sort(function (a, b) { return O.kisi[b].adim - O.kisi[a].adim || (a === O.kim) - (b === O.kim); }).forEach(function (i) {
      var p = O.kisi[i], q = yer(i, p.adim);
      t += '<g class="my-p" data-p="' + i + '" transform="translate(' + q.x.toFixed(1) + " " + q.y.toFixed(1) + ')"><g class="' + (yaya === i ? "my-zipla" : "") + '">' + piyon(p) + "</g></g>";
    });
    return '<svg class="my-yol' + (O.kisi.some(function (p) { return p.adim >= 15; }) ? " yakin" : "") + '" viewBox="0 ' + -UST + " 360 " + (BOY + UST) + '" role="img" aria-label="' + esc(O.kisi.map(function (p) { return p.ad + " " + p.adim + ". basamakta"; }).join(", ")) + '">' + t + "</svg>";
  }

  // ---- Para ----
  var PR = { 5: ["#8a6fb8", "#ece4f8"], 10: ["#c8453b", "#fbe3df"], 20: ["#2f8a4d", "#dff3e4"], 50: ["#e07b1f", "#fdecd6"], 100: ["#2878c0", "#dcedfa"], 200: ["#c03d86", "#fbe0ef"] };
  function kagit(v, x, y, s) {   // kendi oyun paramız, 60×32
    var r = PR[v]; return G("translate(" + x + " " + y + ") scale(" + (s || 1) + ")", K(0, 0, 60, 32, r[1], 4, C(r[0], 2.5)) + D(30, 16, 11, r[0], 'opacity=".2"') + P("M4 26Q12 18 20 26M40 6Q48 14 56 6", "none", C(r[0], 1.6)) + T(30, 22, 17, r[0], v) + T(9, 11, 7, r[0], v) + T(51, 28, 7, r[0], v));
  }
  function maden(v, x, y, s) { var k = v === 50; return G("translate(" + x + " " + y + ") scale(" + (s || 1) + ")", D(14, 14, 13, k ? "#e3b04b" : "#c9d0da", C(k ? "#8a6210" : "#6d7886", 2)) + D(14, 14, 9.5, k ? "#f6d27a" : "#eef1f5") + T(14, k ? 15 : 17, k ? 10 : 12, "#3d3320", v) + T(14, k ? 21.5 : 22.5, 5, "#3d3320", k ? "kuruş" : "lira")); }
  function paralar(l, x0, y0, gen, s) {   // satırlara dizer
    var x = x0, y = y0, t = ""; l.forEach(function (v) { var m = v === 1 || v === "k", w = (m ? 30 : 64) * s; if (x + w > x0 + gen + 1) { x = x0; y += 36 * s; } t += m ? maden(v === "k" ? 50 : 1, x, y + 2 * s, s) : kagit(v, x, y, s); x += w; }); return t;
  }
  function bozuk(m) { var l = []; [100, 50, 20, 10, 5, 1].forEach(function (v) { while (m >= v) { l.push(v); m -= v; } }); return l; }

  // ---- Eşyalar: 64×64 ----
  var ESYA = [
    ["top", D(32, 34, 25, "#fff", C(KY, 2.5)) + P("M32 9A25 25 0 0 1 57 34Q42 34 32 34ZM7 34A25 25 0 0 0 32 59Q32 46 32 34Z", "#e8455a") + P("M32 9A25 25 0 0 0 7 34Q20 34 32 34ZM57 34A25 25 0 0 1 32 59Q32 46 32 34Z", "#3b82c4") + D(32, 34, 5, "#ffd54a") + E(22, 20, 6, 3.5, "#fff", 'opacity=".6" transform="rotate(-35 22 20)"')],
    ["kitap", P("M8 12Q20 6 32 14Q44 6 56 12V54Q44 48 32 56Q20 48 8 54Z", "#2f8a4d", C(KY, 2.5)) + P("M12 14Q22 10 31 17V51Q22 45 12 49ZM52 14Q42 10 33 17V51Q42 45 52 49Z", "#fffaf0") + P("M16 22Q22 20 27 23M16 29Q22 27 27 30M16 36Q22 34 27 37M37 23Q42 20 48 22M37 30Q42 27 48 29", "none", C("#b9a98a", 2))],
    ["uçurtma", P("M32 4L54 26L32 52L10 26Z", "#ffd54a", C(KY, 2.5)) + P("M32 4L54 26H32ZM10 26H32V52Z", "#f0653c") + P("M32 52Q24 56 32 60T30 64", "none", C(KY, 2)) + P("M26 56l-6-3v6ZM35 61l7-2l-4 5Z", "#3b82c4")],
    ["ayıcık", D(18, 14, 7, "#a9713f", C(KY, 2)) + D(46, 14, 7, "#a9713f", C(KY, 2)) + E(32, 48, 17, 14, "#a9713f", C(KY, 2)) + D(32, 23, 16, "#bd8450", C(KY, 2)) + E(32, 29, 7, 5.5, "#f2dcb8") + D(26, 21, 2, KY) + D(38, 21, 2, KY) + E(32, 27, 2.5, 1.8, KY) + E(32, 50, 9, 8, "#f2dcb8") + P("M24 38L32 42L40 38V46L32 42L24 46Z", "#e8455a")],
    ["çanta", P("M22 16Q22 5 32 5Q42 5 42 16", "none", C(KY, 4)) + P("M10 26Q10 13 24 13H40Q54 13 54 26V54Q54 59 48 59H16Q10 59 10 54Z", "#7a4fc0", C(KY, 2.5)) + P("M10 30H54", "none", C("#ffd54a", 3)) + K(18, 37, 28, 16, "#9a72dd", 4, C(KY, 2)) + D(32, 45, 3, "#ffd54a")],
    ["robot", P("M32 10V3", "none", C(KY, 2.5)) + D(32, 4, 3.5, "#e8455a") + K(16, 10, 32, 22, "#8fd0ee", 6, C(KY, 2.5)) + D(25, 20, 4, "#fff", C(KY, 1.5)) + D(39, 20, 4, "#fff", C(KY, 1.5)) + D(25, 20, 1.8, KY) + D(39, 20, 1.8, KY) + P("M26 27H38", "none", C(KY, 2)) + K(14, 35, 36, 21, "#4f9fd0", 5, C(KY, 2.5)) + D(26, 45, 3, "#ffd54a") + D(38, 45, 3, "#7bd13f") + P("M10 38V50M54 38V50M24 57V62M40 57V62", "none", C(KY, 4))]
  ];
  function esya(i, x, y, s, fiyat) { return G("translate(" + x + " " + y + ") scale(" + s + ")", ESYA[i][1]) + (fiyat ? G("translate(" + (x + 32 * s) + " " + (y + 64 * s + 4) + ")", P("M-34 0H34V21H-34L-41 10.500Z", "#fff3c4", C("#a8741a", 2)) + T(1, 15.5, 14, "#5b3a00", fiyat + " lira")) : ""); }

  // ---- Kesir: pizza, pasta, çikolata ----
  function dilim(cx, cy, r, i, n, dis) { var a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, o = (a + b) / 2; cx += dis * Math.sin(o); cy -= dis * Math.cos(o); return "M" + cx.toFixed(1) + " " + cy.toFixed(1) + "L" + (cx + r * Math.sin(a)).toFixed(1) + " " + (cy - r * Math.cos(a)).toFixed(1) + "A" + r + " " + r + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + (cx + r * Math.sin(b)).toFixed(1) + " " + (cy - r * Math.cos(b)).toFixed(1) + "Z"; }
  function kesirCiz(tur, k, n, cx, cy, r) {
    var t = "", i, s;
    if (tur === 2) {   // çikolata: 2 satır ya da tek sıra
      var sat = n > 4 && n % 2 === 0 ? 2 : 1, sut = n / sat, w = Math.min(r * 2.3 / sut, r * 0.95), h = sat === 2 ? w * 0.95 : Math.min(w * 1.5, r * 1.2), x0 = cx - w * sut / 2, y0 = cy - h * sat / 2;
      t += K(x0 - 4, y0 - 4, w * sut + 8, h * sat + 8, "#fff", 7, C("#b9a98a", 2));
      for (i = 0; i < n; i++) { s = i < k; var x = x0 + (i % sut) * w, y = y0 + Math.floor(i / sut) * h; t += K(x + 1.5, y + 1.5, w - 3, h - 3, s ? "#8a4b22" : "#efe6d8", 4, C(s ? "#4a2410" : "#b9a98a", 2)) + (s ? K(x + w * 0.2, y + h * 0.2, w * 0.6, h * 0.6, "#a9622f", 3) : ""); }
      return t;
    }
    t += E(cx, cy + r * 0.1, r * 1.18, r * 1.14, "#d5dbe6");
    t += D(cx, cy, r * 1.14, "#f7f9fc", C("#b6bfce", 2));
    for (i = 0; i < n; i++) {
      s = i < k; var dis = s && n > 1 ? r * 0.07 : 0, o = (i + 0.5) * 2 * Math.PI / n, q = function (u, v) { var a = o + v * Math.PI / n; return [(cx + (dis + r * u) * Math.sin(a)).toFixed(1), (cy - (dis + r * u) * Math.cos(a)).toFixed(1)]; };
      t += P(dilim(cx, cy, r, i, n, dis), s ? (tur ? "#d9619b" : "#c9822f") : "#ece7dd", C(s ? (tur ? "#7d2352" : "#7a4310") : "#b3a994", 2));
      if (s) {
        t += P(dilim(cx, cy, r * 0.84, i, n, dis), tur ? "#f7a8cc" : "#ffcf4d");
        if (tur) { var c = q(0.62, 0); t += D(c[0], c[1], r * 0.1, "#e8263c", C("#8c1226", 1.5)) + P("M" + c[0] + " " + (c[1] - r * 0.1) + "q2-6 7-7", "none", C("#3f7d36", 1.8)); }
        else { [[0.6, n < 5 ? -0.45 : 0], [n < 5 ? 0.62 : 0.34, n < 5 ? 0.42 : 0], [0.32, 0]].slice(0, n < 5 ? 3 : 2).forEach(function (m) { var c = q(m[0], m[1]); t += D(c[0], c[1], r * 0.1, "#d8432f", C("#9a2416", 1.3)); }); var y1 = q(0.7, 0.12); if (n < 7) t += E(y1[0], y1[1], r * 0.07, r * 0.035, "#3f9a45", 'transform="rotate(30 ' + y1[0] + " " + y1[1] + ')"'); }
      }
    }
    return t;
  }
  function kesir(p, q) { return '<span class="my-kesir"><i>' + p + "</i><i>" + q + "</i></span>"; }

  // ---- Saat ----
  function saatCiz(cx, cy, r, h, m, g) {   // g: 1 akrep, 2 yelkovan, 3 ikisi
    var t = D(cx, cy + 2, r * 1.1, "#000", 'opacity=".15"') + D(cx, cy, r * 1.08, "#5b3aa0") + D(cx, cy, r * 0.96, "#fffdf6", C("#3a2270", 1.5)), i;
    for (i = 0; i < 60; i++) { var a = i * Math.PI / 30, u = i % 5 ? 0.9 : 0.86; if (r > 40 || i % 5 === 0) t += P("M" + (cx + r * u * Math.sin(a)).toFixed(1) + " " + (cy - r * u * Math.cos(a)).toFixed(1) + "L" + (cx + r * 0.93 * Math.sin(a)).toFixed(1) + " " + (cy - r * 0.93 * Math.cos(a)).toFixed(1), "none", C("#6b5f8c", i % 5 ? 1 : 2.2)); }
    function kol(d, b, w, f) { d *= Math.PI / 180; return P("M" + (cx - r * 0.1 * Math.sin(d)).toFixed(1) + " " + (cy + r * 0.1 * Math.cos(d)).toFixed(1) + "L" + (cx + r * b * Math.sin(d)).toFixed(1) + " " + (cy - r * b * Math.cos(d)).toFixed(1), "none", C(f, w)); }
    if (g & 1) t += kol((h % 12) * 30 + m / 2, 0.44, r * 0.1, "#d62839");
    if (g & 2) t += kol(m * 6, 0.8, r * 0.06, "#1769d1");
    for (i = 1; i <= 12; i++) t += T((cx + r * 0.71 * Math.sin(i * Math.PI / 6)).toFixed(1), (cy - r * 0.71 * Math.cos(i * Math.PI / 6) + r * 0.075).toFixed(1), (r * 0.21).toFixed(1), KY, i, 'stroke="#fffdf6" stroke-width="' + (r * 0.05).toFixed(1) + '" paint-order="stroke"');
    return t + D(cx, cy, r * 0.07, "#ffd54a", C(KY, 1.5));
  }
  function dijital(x, y, yazi) { return K(x - 42, y - 20, 84, 36, "#1f2a44", 8, C("#8a93a8", 2.5)) + T(x, y + 7, 23, "#8df0b0", yazi); }

  // ---- Sorular: {k: konu, b: başlık, v: çizim verisi, a: 3 adım, l: son cümle} ----
  function yz(n) { return n > 9 ? (n % 10) + " yaz, elde 1" : n + " yaz, elde yok"; }
  function toplamaS(zor) {
    var a, b, r, o1, o2, t1, t2;
    do { a = zor ? ara(105, 689) : ara(14, 79); b = zor ? ara(105, 689) : ara(14, 79); o1 = a % 10; o2 = b % 10; t1 = Math.floor(a / 10) % 10; t2 = Math.floor(b / 10) % 10; r = a + b; } while (o1 + o2 < 10 || r > (zor ? 999 : 99) || !o1 || !o2);
    var bir = o1 + o2, on = t1 + t2 + 1, eldesiz = zor ? (Math.floor(a / 100) + Math.floor(b / 100)) * 100 + (t1 + t2) % 10 * 10 + bir % 10 : (t1 + t2) * 10 + bir % 10, q;
    if (!zor) q = [
      adim("Önce birlikler: <b>" + o1 + " + " + o2 + "</b> kaç eder?", String(bir), [String(bir - 1), String(bir + 1), String(bir + 2)], "Büyük sayıdan başla, öbürünü üstüne say."),
      adim(bir + " birlik var. 10 tanesiyle <b>1 onluk</b> yaparsak ne olur?", "1 onluk, " + bir % 10 + " birlik", [bir % 10 + " onluk, 1 birlik", "1 onluk, " + bir + " birlik", "10 onluk, 1 birlik", "2 onluk, 1 birlik"], "10 birlik, 1 onluk eder. Geriye kalan birlikleri say."),
      adim("Onluklar: " + t1 + " + " + t2 + ", bir de elde 1 var. <b>Sonuç kaç?</b>", String(r), [String(eldesiz), String((t1 + t2) + "" + bir), String(r + 10)], "Birliklerden yaptığın 1 onluğu da eklemeyi unutma.")];
    else q = [
      adim("Birlikler: <b>" + o1 + " + " + o2 + " = " + bir + "</b>. Ne yazarız?", yz(bir), [bir + " yaz, elde yok", "1 yaz, elde " + bir % 10, "2 yaz, elde 1", "0 yaz, elde 2"], "Bir haneye tek rakam yazılır. On tane birlik, bir onluk eder."),
      adim("Onluklar: " + t1 + " + " + t2 + ", bir de elde 1. Ne yazarız?", yz(on), [yz(on - 1), on > 9 ? on + " yaz, elde yok" : on + " yaz, elde 1", yz(on + 1)], "Birliklerden gelen eldeyi de ekle."),
      adim("Yüzlükler: " + Math.floor(a / 100) + " + " + Math.floor(b / 100) + (on > 9 ? ", bir de elde 1" : "") + ". <b>Sonuç kaç?</b>", String(r), [String(eldesiz), String(on > 9 ? r - 100 : r + 100), String(r - 10), String(r + 10)], on > 9 ? "Onluklardan gelen eldeyi unutma." : "Onluklardan elde gelmedi, yalnız yüzlükleri topla.")];
    return { k: 0, b: a + " + " + b + " = ?", v: { a: a, b: b, zor: zor }, a: q, l: a + " + " + b + " = " + r };
  }
  function paraS(zor, tur) {
    if (tur === 0) {   // para üstünü sayarak ver
      var v = zor ? 200 : 100, p; do { p = zor ? ara(112, 188) : ara(33, 88); } while (p % 10 === 0 || p % 10 === 5);
      var n = Math.ceil(p / 10) * 10, x = n - p, y = v - n, u = v - p, e = ara(0, 5);
      return { k: 1, b: "Bu " + ESYA[e][0] + " " + p + " lira. Müşteri " + v + " lira verdi.", v: { t: 0, e: e, p: p, n: n, v: v }, l: "Para üstü " + u + " lira", a: [
        adim(p + " liraya kaç lira eklersek <b>" + n + " lira</b> olur?", x + " lira", [(10 - x) + " lira", (x + 1) + " lira", (x + 2) + " lira"], "Birer birer say: " + (p + 1) + ", " + (p + 2) + (x > 2 ? "…" : "") + " " + n + " olana kadar."),
        adim(n + " liraya kaç lira eklersek <b>" + v + " lira</b> olur?", y + " lira", [(y + 10) + " lira", (y > 10 ? y - 10 : y + 20) + " lira"], "Onar onar say."),
        adim("<b>Para üstü</b> kaç lira?", u + " lira", [(u + 10) + " lira", y + " lira", (u - 1) + " lira"], "Eklediğin iki parayı topla: " + x + " + " + y + ".")] };
    }
    if (tur === 1) {   // kumbara
      var k = []; for (var i = 0; i < 3; i++) k.push(rast([10, 20, 50, 5, 10, 20])); if (zor) k[0] = 100; k.sort(function (a, b) { return b - a; });
      var t = k.reduce(function (a, b) { return a + b; }, 0), c = ara(2, 4), m = c + 1;
      return { k: 1, b: "Kumbarada kaç lira birikmiş?", v: { t: 1, k: k, c: c }, l: "Kumbarada " + (t + m) + " lira var", a: [
        adim("Önce <b>kâğıt paralar</b>: toplam kaç lira?", t + " lira", [(t + 10) + " lira", (t - 5) + " lira", (t - 10) + " lira"], "En büyük paradan başla, sırayla ekle."),
        adim("Şimdi <b>madenî paralar</b>: toplam kaç lira?", m + " lira", [(c + 2) + " lira", c + " lira"], "İki tane 50 kuruş, 1 lira eder."),
        adim("<b>Hepsi</b> kaç lira?", (t + m) + " lira", [(t + m + 10) + " lira", (t + m - 1) + " lira"], "Kâğıt paralarla madenî paraları topla: " + t + " + " + m + ".")] };
    }
    var a, b, h, V = zor ? 200 : 100, r;   // iki eşya al
    do { a = zor ? ara(45, 129) : ara(15, 68); b = zor ? ara(45, 129) : ara(15, 68); h = a + b; r = V - h; } while (a % 10 + b % 10 < 10 || r < 4 || r > 48 || bozuk(r).length > 5);
    var e1 = ara(0, 5), e2 = (e1 + ara(1, 5)) % 6, top = Math.floor(a / 10) + Math.floor(b / 10);
    return { k: 1, b: "Bir " + ESYA[e1][0] + " ve bir " + ESYA[e2][0] + " aldık, " + V + " lira verdik.", v: { t: 2, e: [e1, e2], f: [a, b], v: V, r: r }, l: "Para üstü " + r + " lira", a: [
      adim("İkisi birlikte <b>kaç lira</b>?", h + " lira", [(h - 10) + " lira", (h + 10) + " lira"], "Önce birlikleri topla. 10 birlik 1 onluk eder, eldeyi unutma."),
      adim(V + " lira verdik. <b>Para üstü</b> kaç lira?", r + " lira", [(r + 10) + " lira", (r > 10 ? r - 10 : r + 1) + " lira"], h + " liradan başla, " + V + " lira olana kadar say."),
      adim("Para üstünü <b>hangi paralarla</b> veririz?", { p: bozuk(r) }, [{ p: bozuk(r + 10) }, { p: bozuk(r > 11 ? r - 5 : r + 1) }, { p: bozuk(r + 5) }], "Her şıktaki paraları topla, " + r + " lira olanı bul.")] };
  }
  var YEMEK = [["Pizza", "pizza"], ["Pasta", "pasta"], ["Çikolata", "çikolata"]];
  function kesirS(zor, tur) {
    var y = ara(0, 2), n = ara(3, 8), k;
    if (!zor && tur === 1) {   // yarım, çeyrek
      return { k: 2, b: YEMEK[y = ara(0, 1)][0] + ": yarım mı, çeyrek mi?", v: { t: 1, y: y }, l: "Bir bütün 2 yarım, 4 çeyrek eder", a: [
        adim("Hangisi <b>yarım</b>?", { k: [y, 1, 2] }, [{ k: [y, 1, 4] }, { k: [y, 1, 3] }], "Yarım için bütün 2 eş parçaya bölünür."),
        adim("<b>Çeyrek</b> hangi kesirle yazılır?", { f: [1, 4] }, [{ f: [1, 2] }, { f: [4, 1] }], "Çeyrekte bütün 4 eş parçaya bölünür, 1 parça alınır."),
        adim("Bir bütün <b>kaç çeyrek</b> eder?", "4 çeyrek", ["2 çeyrek", "3 çeyrek"], "4 eş parçanın her biri bir çeyrektir.")] };
    }
    if (!zor) return { k: 2, b: YEMEK[y][0] + "nın bir dilimi seçildi.".replace("dilimi", y === 2 ? "parçası" : "dilimi"), v: { t: 0, y: y, k: 1, n: n }, l: n + " eş parçanın 1'i: " + 1 + "/" + n, a: [
      adim("Bütün, <b>kaç eş parçaya</b> ayrılmış?", n + " parça", [(n - 1) + " parça", (n + 1) + " parça"], "Seçilen parçayı da say."),
      adim("Seçilen parçayı <b>hangi kesir</b> gösterir?", { f: [1, n] }, [{ f: [1, n - 1] }, { f: [n, 1] }], "Alta bütün parça sayısı, üste seçilen parça sayısı yazılır."),
      adim(kesir(1, n) + " başka hangi şekilde var?", { k: [(y + 1) % 3, 1, n] }, [{ k: [(y + 1) % 3, 1, n - 1] }, { k: [(y + 1) % 3, n > 3 ? 2 : 1, n > 3 ? n : 5] }], n + " eş parçaya ayrılmış ve 1 parçası seçilmiş şekli ara.")] };
    do { n = ara(4, 8); k = ara(2, n - 1); } while (k * 2 === n);
    return { k: 2, b: YEMEK[y][0] + "nın renkli parçalarına bak.", v: { t: 0, y: y, k: k, n: n }, l: n + " eş parçanın " + k + " tanesi: " + k + "/" + n, a: [
      adim("<b>Payda</b>: bütün, kaç eş parçaya ayrılmış?", String(n), [String(n - k), String(n - 1), String(n + 1)], "Renkli, renksiz bütün parçaları say."),
      adim("<b>Pay</b>: kaç parça seçilmiş?", String(k), [String(n - k), String(k + 1), String(k - 1)], "Yalnız renkli parçaları say."),
      adim("Renkli kısmı <b>hangi kesir</b> gösterir?", { f: [k, n] }, [{ f: [k, n - k] }, { f: [n, k] }], "Pay üste, payda alta yazılır.")] };
  }
  var GEZI = [["Uçak", "Kalkış saati", "Uçuş", "Uçak saat kaçta indi?"], ["Otobüs", "Kalkış saati", "Yolculuk", "Otobüs saat kaçta vardı?"], ["Gemi", "Kalkış saati", "Yolculuk", "Gemi saat kaçta vardı?"]];
  function saatS(zor, tur) {
    var h = ara(1, 12), m, s = function (x) { return (x + 11) % 12 + 1; };
    if (tur === 0) {   // saati oku
      do { m = ara(1, 11) * 5; } while (m / 5 === h || (!zor && m % 15));
      var no = m / 5;
      return { k: 3, b: "Saat kaç? Adım adım okuyalım.", v: { t: 0, h: h, m: m }, l: "Saat " + st(h, m), a: [
        adim("Kısa kol <b>akrep</b> en son hangi sayıyı geçti?", String(h), [String(s(h + 1)), String(no), String(s(h - 1))], "Akrep iki sayının arasındaysa, geride bıraktığını söyle."),
        adim("Uzun kol <b>yelkovan</b> kaç dakikayı gösteriyor?", m + " dakika", [no + " dakika", (m > 50 ? m - 5 : m + 5) + " dakika", (m > 10 ? m - 10 : m + 10) + " dakika"], "12'den başla, her sayıda 5 dakika say: 5, 10, 15…"),
        adim("Dijital saatte <b>nasıl yazılır</b>?", st(h, m), [st(h + 1, m), st(no, h % 12 * 5)], "Önce saat, sonra dakika yazılır.")] };
    }
    if (tur === 1) {   // saati kur
      do { m = ara(1, 11) * 5; } while (m / 5 === h || m / 5 === s(h + 1) || (!zor && m % 15));
      no = m / 5;
      return { k: 3, b: "Saati " + st(h, m) + " yapalım.", v: { t: 1, h: h, m: m }, l: "Saat " + st(h, m), a: [
        adim(m + " dakika için <b>yelkovan</b> hangi sayıya gelir?", String(no), [String(s(no + 1)), String(s(no - 1)), String(s(no + 2))], "12'den başla, her sayıda 5 dakika say."),
        adim("<b>Akrep</b> nerede durur?", h + " ile " + s(h + 1) + " arasında", [s(h - 1) + " ile " + h + " arasında", s(h + 1) + " ile " + s(h + 2) + " arasında"], "Saat " + h + " oldu, " + s(h + 1) + " daha olmadı."),
        adim("Hangi saat <b>" + st(h, m) + "</b> gösteriyor?", { s: [h, m] }, [{ s: [no, h % 12 * 5] }, { s: [s(h + 2), m] }], "Kısa kırmızı kol akrep, uzun mavi kol yelkovan.")] };
    }
    var g = ara(0, 2), d, kal; h = ara(7, 10);   // yolculuk
    do { m = zor ? ara(6, 11) * 5 : rast([0, 0, 10, 15, 30]); kal = ara(2, 10) * 5; } while (zor ? m + kal <= 60 || m + kal > 95 : m + kal > 55);
    d = 60 + kal; var bit = m + kal, H = h + 1 + (bit >= 60 ? 1 : 0), M = bit % 60;
    return { k: 3, b: GEZI[g][1] + " " + st(h, m) + ". " + GEZI[g][2] + " " + d + " dakika sürdü. " + GEZI[g][3], v: { t: 2, g: g, h: h, m: m, H: H, M: M }, l: "Varış saati " + st(H, M), a: [
      adim("<b>" + d + " dakika</b> ne kadar eder?", "1 saat " + kal + " dakika", ["2 saat " + kal + " dakika", "1 saat " + (kal > 10 ? kal - 10 : kal + 10) + " dakika"], "1 saat 60 dakikadır. " + d + " dakikadan 60 dakikayı ayır."),
      adim("Önce 1 saat ekle: " + st(h, m) + " saatinden <b>1 saat sonra</b>?", st(h + 1, m), [st(h + 2, m), st(h, m + 10 > 59 ? m - 10 : m + 10)], "Yalnız saat 1 artar, dakika değişmez."),
      adim("Şimdi <b>" + kal + " dakika</b> daha ekle. " + GEZI[g][3], st(H, M), zor ? [(h + 1) + "." + bit, st(h + 1, M), st(H, M > 50 ? M - 5 : M + 5)] : [st(H + 1, M), st(H, M > 50 ? M - 10 : M + 10)], zor ? "Dakikalar 60 olunca saat 1 artar, kalan dakikalar yazılır." : "Saat aynı kalır, dakikaları topla.")] };
  }
  function uret(konu, zor, tur) { return [toplamaS, paraS, kesirS, saatS][konu](zor, konu === 2 && zor ? 0 : tur); }

  // ---- Sahneler: s = çözülen adım sayısı (0–3) ----
  function sahne(q, s) {
    var v = q.v, t = "", i, w = 360, h = 190;
    if (q.k === 0) {
      var hane = v.zor ? 3 : 2, cw = hane === 3 ? 78 : 116, a = iki3(v.a), b = iki3(v.b), bozuldu = v.zor ? s >= 1 : s >= 2, bozuldu2 = v.zor && s >= 2 && a[1] + b[1] + 1 > 9;
      h = 212;
      for (i = 0; i < hane; i++) { var bas = i * (cw + 4) + 2, r = hane === 3 ? i : i + 1; t += K(bas, 2, cw, 208, ["#dcedfa", "#fbe3df", "#eef1f5"][r], 12, C(["#2878c0", "#c8453b", "#8894a5"][r], 2.5)) + T(bas + cw / 2, 21, 14, ["#1b5a94", "#9a2e26", "#4c5868"][r], ["Yüzlük", "Onluk", "Birlik"][r]); }
      var bx = (hane - 1) * (cw + 4) + 2, ox = (hane - 2) * (cw + 4) + 2, bir = a[2] + b[2], sut = hane === 3 ? 3 : 4, ar = hane === 3 ? 24 : 27;
      for (i = 0; i < bir; i++) { if (bozuldu && i < 10) continue; var ix = bozuldu ? i - 10 : i; t += G("translate(" + (bx + (cw - sut * ar) / 2 + (ix % sut) * ar) + " " + (30 + Math.floor(ix / sut) * (hane === 3 ? 29 : 34)) + ")", maden(1, 0, 0, hane === 3 ? 0.8 : 0.93) + (!bozuldu && i < 10 && (v.zor || s >= 1) ? D(hane === 3 ? 11.2 : 13, hane === 3 ? 11.2 : 13, hane === 3 ? 12.500 : 14.5, "none", C("#f2a100", 3)) : "")); }
      var on = a[1] + b[1] + (bozuldu ? 1 : 0), os = hane === 3 ? 0.56 : 0.82, oh = hane === 3 ? 20 : 29;
      if (on > 10) { os = 0.56; oh = 18.5; }
      for (i = 0; i < on; i++) { if (bozuldu2 && i >= 10) continue; var yeni = bozuldu && i === on - 1; if (bozuldu2) continue; t += G("translate(" + (ox + (cw - 60 * os * (cw > 100 || on > 9 || hane === 3 ? 2 : 1) - 4) / 2 + (i % 2) * (60 * os + 4)) + " " + (30 + Math.floor(i / 2) * oh) + ")", '<g class="' + (yeni && (v.zor ? s === 1 : s === 2) ? "my-pop" : "") + '">' + kagit(10, 0, 0, os) + (yeni ? K(-1, -1, 60 * os + 2, 32 * os + 2, "none", 4, C("#f2a100", 3)) : "") + "</g>"); }
      if (bozuldu2) for (i = 0; i < on - 10; i++) t += kagit(10, ox + (cw - 60 * os * 2 - 4) / 2 + (i % 2) * (60 * os + 4), 30 + Math.floor(i / 2) * 20, os);
      if (v.zor) { var yuz = a[0] + b[0] + (bozuldu2 ? 1 : 0); for (i = 0; i < yuz; i++) t += G("translate(" + (2 + (cw - 60 * 0.56 * 2 - 4) / 2 + (i % 2) * (60 * 0.56 + 4)) + " " + (30 + Math.floor(i / 2) * 22) + ")", '<g class="' + (bozuldu2 && i === yuz - 1 && s === 2 ? "my-pop" : "") + '">' + kagit(100, 0, 0, 0.56) + (bozuldu2 && i === yuz - 1 ? K(-1, -1, 35.6, 20, "none", 4, C("#f2a100", 3)) : "") + "</g>"); }
      // alt alta işlem
      var x0 = 254, sonuc = iki3(v.a + v.b), xs = v.zor ? [288, 314, 340] : [0, 300, 332];
      t += K(x0, 2, 104, 208, "#fffdf6", 12, C("#c9b98a", 2.5)) + P("M" + (x0 + 10) + " 56H" + (x0 + 94) + "M" + (x0 + 10) + " 100H" + (x0 + 94) + "M" + (x0 + 10) + " 184H" + (x0 + 94), "none", C("#dbe6f2", 1.5));
      for (i = v.zor ? 0 : 1; i < 3; i++) t += T(xs[i], 88, 33, "#1d5fbf", a[i]) + T(xs[i], 128, 33, "#c2410c", b[i]);
      t += T(270, 127, 28, KY, "+") + P("M262 140H350", "none", C(KY, 3.5));
      if (bozuldu) t += D(xs[1], 42, 12, "#ffd54a") + T(xs[1], 48, 17, "#5b3a00", "1");
      if (bozuldu2) t += D(xs[0], 42, 12, "#ffd54a") + T(xs[0], 48, 17, "#5b3a00", "1");
      if (bozuldu) t += T(xs[2], 176, 33, "#15803d", sonuc[2]);
      if (v.zor ? s >= 2 : s >= 3) t += T(xs[1], 176, 33, "#15803d", sonuc[1]);
      if (v.zor && s >= 3) t += T(xs[0], 176, 33, "#15803d", sonuc[0]);
      return svg(w, h, t, v.a + " artı " + v.b + " alt alta ve para olarak");
    }
    if (q.k === 1) {
      var raf = K(0, 0, 360, 190, "#fff2d8", 14) + P("M0 14Q0 0 14 0H346Q360 0 360 14V20H0Z", "#c8453b") + [0, 2, 4, 6, 8].map(function (i) { return P("M" + i * 40 + " 16H" + (i * 40 + 40) + "Q" + (i * 40 + 40) + " 34 " + (i * 40 + 20) + " 34Q" + i * 40 + " 34 " + i * 40 + " 16Z", "#c8453b") + P("M" + (i * 40 + 40) + " 16H" + Math.min(360, i * 40 + 80) + "Q" + (i * 40 + 80) + " 34 " + (i * 40 + 60) + " 34Q" + (i * 40 + 40) + " 34 " + (i * 40 + 40) + " 16Z", i < 8 ? "#fff" : "none"); }).join("");
      if (v.t === 0) {
        t = raf + esya(v.e, 46, 38, 0.86, v.p) + T(262, 56, 13, "#5b3a00", "Müşterinin verdiği") + kagit(v.v, 214, 64, 1.6);
        t += P("M30 168H330", "none", C("#8a6a3c", 4)); var nx = [44, v.v - v.n > 0 ? 130 : 300, 316];
        if (s >= 1) t += P("M44 160Q87 128 130 160", "none", C("#1d5fbf", 3.5)) + T(87, 141, 14, "#1d5fbf", "+" + (v.n - v.p));
        if (s >= 2) t += P("M130 160Q223 118 316 160", "none", C("#15803d", 3.5)) + T(238, 136, 14, "#15803d", "+" + (v.v - v.n));
        [v.p, v.n, v.v].forEach(function (x, i) { t += D(nx[i], 168, 6, ["#c2410c", "#1d5fbf", "#15803d"][i], C("#fff", 2)) + T(nx[i], 188, 14, KY, x); });
      } else if (v.t === 1) {
        t = K(0, 0, 360, 190, "#e4f4ff", 14) + K(0, 152, 360, 38, "#b9835a", 0);
        t += E(70, 150, 52, 8, "#000", 'opacity=".15"') + P("M30 132V150H44V138H92V150H106V130Z", "#e8749a", C(KY, 2.5)) + E(68, 106, 48, 36, "#f79ab8", C(KY, 2.5)) + P("M34 82L32 62L52 74Z", "#f79ab8", C(KY, 2.5)) + E(26, 110, 10, 12, "#fbc0d2", C(KY, 2.5)) + D(23, 108, 1.8, KY) + D(23, 114, 1.8, KY) + D(44, 96, 3.4, KY) + D(45, 95, 1.2, "#fff") + P("M112 96Q126 92 122 104Q116 112 126 112", "none", C(KY, 2.5)) + P("M60 74H86", "none", C(KY, 5)) + G("translate(59 36)", maden(1, 0, 0, 1));
        t += paralar(v.k, 146, 30, 210, 1.06) + paralar(Array(v.c).fill(1).concat(["k", "k"]), 142, 102, 216, 1.15);
        if (s >= 1) t += K(284, 66, 72, 23, "#1d5fbf", 11) + T(320, 82, 14, "#fff", toplam(v.k) + " lira");
        if (s >= 2) t += K(284, 142, 72, 23, "#15803d", 11) + T(320, 158, 14, "#fff", v.c + 1 + " lira");
      } else {
        t = raf + esya(v.e[0], 24, 42, 0.95, v.f[0]) + esya(v.e[1], 122, 42, 0.95, v.f[1]) + T(106, 82, 26, KY, "+") + T(284, 56, 13, "#5b3a00", "Verdiğimiz") + kagit(v.v, 236, 64, 1.6);
        t += K(20, 146, 320, 38, "#fffdf6", 10, C("#c9b98a", 2)) + T(112, 171, 17, "#1d5fbf", "Toplam: " + (s >= 1 ? v.f[0] + v.f[1] + " lira" : "?")) + T(254, 171, 17, "#15803d", "Para üstü: " + (s >= 2 ? v.r + " lira" : "?"));
      }
      return svg(360, 192, t, q.b);
    }
    if (q.k === 2) {
      t = K(0, 0, 360, 190, "#fff6e6", 14) + P("M0 150H360V176Q360 190 346 190H14Q0 190 0 176Z", "#e9c79a") + P("M0 150H360", "none", C("#c99a5e", 3));
      if (v.t === 1) { t += kesirCiz(v.y, 1, 2, 92, 92, 62) + kesirCiz(v.y, 1, 4, 268, 92, 62); if (s >= 1) t += K(52, 162, 80, 23, "#1d5fbf", 11) + T(92, 178, 14, "#fff", "yarım"); if (s >= 2) t += K(228, 162, 80, 23, "#15803d", 11) + T(268, 178, 14, "#fff", "çeyrek"); if (s < 1) t += T(180, 180, 14, "#5b3a00", "Parçaları karşılaştır"); }
      else {
        t += kesirCiz(v.y, v.k, v.n, 128, 94, 76);
        var pay = v.k > 1 ? s >= 3 : s >= 2, pd = s >= 1;
        t += K(252, 30, 84, 118, "#fffdf6", 14, C("#c9b98a", 2.5)) + T(294, 78, 40, "#c2410c", pay ? v.k : "?") + P("M268 90H320", "none", C(KY, 4.5)) + T(294, 132, 40, "#1d5fbf", pd ? v.n : "?");
      }
      return svg(360, 192, t, q.b);
    }
    if (v.t < 2) {
      t = K(0, 0, 360, 200, "#ece6fb", 14) + P("M20 24h26M314 176h26M24 172h16M322 22h18", "none", C("#cbbdf0", 5));
      t += saatCiz(118, 100, 84, v.h, v.m, v.t === 0 ? 3 : (s >= 1 ? 2 : 0) | (s >= 3 ? 1 : 0));
      t += dijital(282, 62, v.t === 1 ? st(v.h, v.m) : (s >= 1 ? v.h : "?") + "." + (s >= 3 ? iki(v.m) : "??"));
      t += P("M240 112h22", "none", C("#d62839", 8)) + T(302, 117, 14, KY, "akrep") + P("M232 142h34", "none", C("#1769d1", 5)) + T(308, 147, 14, KY, "yelkovan");
      return svg(360, 200, t, v.t === 0 ? "Kolları olan saat" : q.b);
    }
    var su = v.g === 2, kara = v.g === 1, xs2 = [66, 66, 150, 250][s] || 66, now = s < 2 ? [v.h, v.m] : s === 2 ? [v.h + 1, v.m] : [v.H, v.M];
    t = K(0, 0, 360, 200, "#bfe6fa", 14) + D(330, 26, 15, "#ffd54a") + [[40, 34], [176, 22]].map(function (c) { return E(c[0], c[1], 24, 8, "#fff") + E(c[0] + 8, c[1] - 6, 13, 9, "#fff"); }).join("");
    t += su ? P("M0 130Q30 122 60 130T120 130T180 130T240 130T300 130T360 130V186Q360 200 346 200H14Q0 200 0 186Z", "#3b8fd0") + P("M20 160h40M110 176h50M210 158h36M290 178h40", "none", C("#8fc8ee", 4)) : P("M0 140Q90 118 190 138T360 130V186Q360 200 346 200H14Q0 200 0 186Z", "#8fd06b") + (kara ? P("M0 150H360V184H0Z", "#59606e") + P("M8 167H352", "none", C("#fff", 3) + ' stroke-dasharray="16 14"') : P("M0 168H110V176H0ZM250 168H360V176H250Z", "#7d8796"));
    var arac = su ? P("M-44 6H44L32 28H-32Z", "#c8453b", C(KY, 2.5)) + K(-26, -12, 48, 18, "#fff", 3, C(KY, 2.5)) + K(-4, -30, 14, 18, "#f2b41b", 2, C(KY, 2.5)) + D(-16, -3, 3.5, "#8fd0ee", C(KY, 1.5)) + D(-2, -3, 3.5, "#8fd0ee", C(KY, 1.5)) + D(12, -3, 3.5, "#8fd0ee", C(KY, 1.5)) :
      kara ? K(-46, -26, 92, 42, "#f2b41b", 9, C(KY, 2.5)) + [-38, -18, 2].map(function (x) { return K(x, -19, 16, 14, "#dff3fc", 3, C(KY, 2)); }).join("") + K(25, -19, 16, 28, "#dff3fc", 3, C(KY, 2)) + P("M-46 3H22", "none", C("#c8453b", 4)) + [-24, 24].map(function (x) { return D(x, 17, 9, KY) + D(x, 17, 4, "#c9d0da"); }).join("") :
      P("M-40-6L-52-28H-38L-22-8Z", "#1769d1", C(KY, 2.5)) + P("M-46-4Q-30-14 20-12Q46-10 50 2Q44 12 20 12H-22Q-42 10-46-4Z", "#fff", C(KY, 2.5)) + P("M30-10Q44-8 47-1H32Z", "#8fd0ee", C(KY, 2)) + [-16, -4, 8, 20].map(function (x) { return D(x, -3, 2.8, "#8fd0ee", C(KY, 1.3)); }).join("") + P("M-8 4H14L-12 28H-22Z", "#1769d1", C(KY, 2.5));
    t += P("M66 " + (su ? 128 : kara ? 0 : 148) + (kara ? "" : su ? "H290" : "Q180 40 294 148"), "none", C("#fff", 3) + ' stroke-dasharray="3 9"');
    var ay = su ? 124 : kara ? 148 : s === 2 ? 104 : s >= 3 ? 148 : 146, ax = [60, 60, 160, 296][s], ac2 = su || kara ? 0 : s === 2 ? -6 : 0;
    t += '<g class="my-arac" style="transform:translate(' + ax + "px," + ay + "px) rotate(" + ac2 + 'deg)">' + arac + "</g>";
    t += saatCiz(su ? 196 : kara ? 252 : 180, su ? 54 : 64, su ? 44 : 46, now[0], now[1], 3) + (su || kara ? dijital(su ? 92 : 148, su ? 62 : 72, st(now[0], now[1])) : dijital(75, 82, st(now[0], now[1])));
    return svg(360, 200, t, GEZI[v.g][0] + ", saat " + st(now[0], now[1]));
  }
  function iki3(n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }
  function toplam(l) { return l.reduce(function (a, b) { return a + b; }, 0); }
  function sik(o) {
    if (o.f) return kesir(o.f[0], o.f[1]);
    if (o.k) return svg(120, 100, kesirCiz(o.k[0], o.k[1], o.k[2], 60, 48, 40), o.k[2] + " eş parçanın " + o.k[1] + " tanesi renkli");
    if (o.s) return svg(120, 120, saatCiz(60, 59, 52, o.s[0], o.s[1], 3), "Akrep ve yelkovanı olan saat");
    if (o.p) return svg(132, 78, paralar(o.p, 3, 3, 130, 1), o.p.join(" artı ") + " lira");
    return esc(o);
  }

  // ---- Oyun ----
  var O = null, bekle = 0, bitirSor = false, tam = false;
  function basla() {
    O = { kisi: A.kisi.slice(0, A.n).map(function (p, i) { return { ad: (p.ad || "").trim() || (A.n === 1 ? HAYVAN[p.sekil][0] : (i + 1) + ". oyuncu"), renk: p.renk, sekil: p.sekil, adim: 0, ilk: 0, top: 0 }; }), kim: ara(0, A.n - 1), tur: 1, sira: 0, deste: [], zor: A.zor, konu: A.konu.slice(), q: null, durum: "sira", son: null };
    if (A.n === 1 && A.bil) { var k = O.kisi[0]; O.kisi.push({ ad: "Bilgisayar", bil: A.bil, renk: k.renk === 1 ? 4 : 1, sekil: (k.sekil + 1) % HAYVAN.length, adim: 0, ilk: 0, top: 0 }); }
    turKonu(); say(A.n === 1 && A.bil ? "bilgisayar" : A.n + "-kisi");
  }
  function turKonu() {   // herkes turda aynı konudan, aynı türden soru çözer: yarış adil olur
    if (!O.deste.length) O.deste = karistir([0, 1, 2, 3].filter(function (k) { return O.konu[k]; }));
    O.tk = O.deste.pop(); O.say = O.say || [0, 0, 0, 0]; O.tt = (O.say[O.tk]++ + O.tk) % (O.tk === 2 ? 2 : 3); O.tz = O.zor === 2 ? O.say[O.tk] % 2 === 0 ? 1 : 0 : O.zor;
  }
  function bolge(b) { return b > 16 ? 4 : b > 12 ? 3 : b > 7 ? 2 : b > 3 ? 1 : 0; }
  var VARIS = ["", "Mavi Göl'e vardın! ⛵", "Çam Ormanı'na girdin! 🌲", "Karlı Tepe'ye çıktın! ☃️", "Yıldızlara ulaştın! 🌠"], SURPRIZ = ["🦋", "🐟 🐬 🐠 💧", "🦋 🐿️ 🍄 🦉", "❄️ ⛄ ❄️ 🐧", "⭐ 🌟 🌠 ✨"];
  function kala(p) { var n = ZIRVE - p.adim; return n > 0 && n < 6 ? '<p class="my-az">🏰 Saraya yalnız ' + n + " basamak kaldı!</p>" : ""; }
  function soruAc() { O.q = uret(O.tk, O.tz, O.tt); O.ad = 0; O.kacan = 0; O.yan = []; O.ok = null; O.durum = "soru"; cal(O.kisi[O.kim].adim > 14 ? "kalp" : "tik"); }
  function cevap(x) {
    var q = O.q.a[O.ad]; if (bekle || O.yan.indexOf(x) >= 0) return;
    if (x !== q.d) { O.yan.push(x); cal("yanlis"); return ciz(); }
    var p = O.kisi[O.kim], ilk = !O.yan.length; p.top++; if (ilk) { p.ilk++; O.kacan++; }
    O.ok = x; cal("dogru", Math.min(ZIRVE, p.adim + O.kacan)); if (O.q.k === 0 && O.ad < 2 && (O.tz || O.ad === 1)) setTimeout(function () { cal("bozdur"); }, 350);
    bekle = 1; O.ad++; ciz(); var benim = O;
    setTimeout(function () {
      bekle = 0; if (O !== benim) return; O.ok = null; O.yan = [];
      if (O.ad < 3) return ciz();
      var n = O.kacan === 3 ? 4 : O.kacan, eski = p.adim; p.adim = Math.min(ZIRVE, eski + n); O.son = { n: p.adim - eski, tam: O.kacan === 3, eski: eski, l: O.q.l, b: bolge(p.adim) > bolge(eski) ? bolge(p.adim) : 0 }; O.durum = "sonuc"; O.q = null;
      ciz(); basaDon(); yurut(O.kim, eski, p.adim);
    }, O.ad === 3 ? 1700 : 1300);
  }
  // 🤖 Bilgisayar: sorusunu kendi çözer, her adımı seviyesine göre bilir ya da bilemez
  var robotZ = 0;
  function robot() {
    clearTimeout(robotZ); if (!O || O.durum !== "sira" || !O.kisi[O.kim].bil) return; var benim = O;
    robotZ = setTimeout(function () {
      if (O !== benim || O.durum !== "sira") return;
      var p = O.kisi[O.kim], q = uret(O.tk, O.tz, O.tt), n = 0, eski = p.adim; for (var i = 0; i < 3; i++) if (Math.random() < [0, 0.45, 0.68, 0.9][p.bil]) n++;
      p.top += 3; p.ilk += n; p.adim = Math.min(ZIRVE, eski + (n === 3 ? 4 : n)); O.son = { n: p.adim - eski, tam: n === 3, eski: eski, l: q.l, b: 0 }; O.durum = "sonuc";
      ciz(); yurut(O.kim, eski, p.adim);
    }, 1700);
  }
  function siradaki() {
    O.sira++; O.kim = (O.kim + 1) % O.kisi.length; O.durum = "sira"; O.son = null;
    if (O.sira >= O.kisi.length) { O.sira = 0; O.tur++; if (O.kisi.some(function (p) { return p.adim >= ZIRVE; })) { O.durum = "bitti"; if (O.kisi.some(function (p) { return p.adim >= ZIRVE && !p.bil; })) { cal("zirve"); setTimeout(function () { senlik(12); }, 60); } return; } turKonu(); }
    if (O.kisi.length === 1) soruAc();
  }
  function yurut(i, a, b) {
    var h = hiz(a), son = O.son; if (b > a) cal("yuru", a, b - a);
    setTimeout(function () { if (!O || O.son !== son) return; if (b >= ZIRVE) { if (!O.kisi[i].bil) { cal("zirve"); senlik(6); } } else if (son.b) { cal("bolge", son.b); surpriz(i, b, son.b); } }, (b - a) * h + 120);
    var g = kutu.querySelector('[data-p="' + i + '"]'); if (!g || !g.animate || yavas || b <= a) return;
    var k = [], n = (b - a) * 8; for (var j = 0; j <= n; j++) { var u = a + j / 8, c = Math.floor(u), f = u - c, p = yer(i, c), q = yer(i, Math.min(b, c + 1)); k.push({ transform: "translate(" + (p.x + (q.x - p.x) * f) + "px," + (p.y + (q.y - p.y) * f - 15 * Math.sin(Math.PI * f)) + "px)" }); }
    g.animate(k, { duration: (b - a) * h, easing: "linear" });
  }

  // Yeni bölgeye girince piyonun çevresinden küçük sürprizler saçılır
  function surpriz(i, b, k) {
    var s = kutu.querySelector(".my-yol"), q = yer(i, b), l = SURPRIZ[k].split(" "); if (!s || yavas) return;
    for (var n = 0; n < 16; n++) {
      var t = document.createElementNS("http://www.w3.org/2000/svg", "text"), a = n * Math.PI / 8, u = 46 + (n % 3) * 26; t.textContent = l[n % l.length]; t.setAttribute("font-size", 15 + (n % 3) * 5); t.setAttribute("text-anchor", "middle"); s.appendChild(t);
      if (t.animate) t.animate([{ transform: "translate(" + q.x + "px," + (q.y - 25) + "px) scale(.2)", opacity: 0 }, { transform: "translate(" + (q.x + u * Math.cos(a)) + "px," + (q.y - 30 + u * Math.sin(a)) + "px) scale(1.2)", opacity: 1, offset: 0.35 }, { transform: "translate(" + (q.x + u * 1.25 * Math.cos(a)) + "px," + (q.y - 10 + u * 1.25 * Math.sin(a)) + "px) scale(.9)", opacity: 0 }], { duration: 1900 + (n % 4) * 200, easing: "ease-out", fill: "both" });
    }
  }
  // 🎆 Havai fişek: bütün ekranın üstünde, dokunmayı engellemez; ekran yenilenince kendiliğinden biter
  function senlik(adet) {
    if (yavas) return; var c = document.createElement("canvas"), x = c.getContext("2d"), W = innerWidth, H = innerHeight, R = Math.min(2, window.devicePixelRatio || 1), t0 = 0, son = 0, f = [], p = [], atilan = 0;
    c.className = "my-fisek"; c.width = W * R; c.height = H * R; x.scale(R, R); kutu.appendChild(c);
    function iz(a, b, u, v, renk, k) { x.strokeStyle = renk; x.lineWidth = k; x.beginPath(); x.moveTo(a, b); x.lineTo(u, v + 0.1); x.stroke(); }
    x.lineCap = "round"; requestAnimationFrame(function kare(t) {
      if (!c.isConnected) return; if (!t0) { t0 = t; son = t; } var d = Math.min(0.05, (t - son) / 1000); son = t;
      if (atilan < adet && t - t0 > atilan * 480) { atilan++; f.push({ x: W * (0.15 + Math.random() * 0.7), y: H, v: H * (0.95 + Math.random() * 0.25), h: H * (0.14 + Math.random() * 0.34), r: ara(0, 359) }); cal("fisek"); }
      x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.16)"; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "lighter";
      f = f.filter(function (a) {
        iz(a.x, a.y, a.x, a.y -= a.v * d, "#ffe9a0", 4); if (a.y > a.h) return true;
        var tur = ara(0, 2), B = Math.min(W, H) * (0.42 + Math.random() * 0.25); cal("patla");
        for (var i = 0; i < 90; i++) { var u = i * Math.PI / 45, k = tur === 1 ? 1 : tur === 2 ? 0.55 + 0.45 * Math.abs(Math.sin(u * 2.5)) : 0.3 + Math.random() * 0.7; p.push({ x: a.x, y: a.y, a: B * k * Math.cos(u), b: B * k * Math.sin(u), o: 1, s: 0.55 + Math.random() * 0.35, r: a.r + (i % 3 ? 0 : 50) }); } return false;
      });
      p = p.filter(function (a) { var ex = a.x, ey = a.y; a.x += a.a * d; a.y += a.b * d; a.a *= 1 - 1.5 * d; a.b = a.b * (1 - 1.5 * d) + 75 * d; a.o -= a.s * d; if (a.o <= 0) return false; iz(ex, ey, a.x, a.y, "hsla(" + a.r + ",100%," + (55 + a.o * 20) + "%," + a.o + ")", 4.5); return true; });
      if (atilan < adet || f.length || p.length) requestAnimationFrame(kare); else c.remove();
    });
  }

  // ---- Ekranlar ----
  function dugme(is, yazi, sinif, ek) { return '<button type="button" class="' + (sinif || "") + '" data-is="' + is + '"' + (ek || "") + ">" + yazi + "</button>"; }
  function kim(p) { return '<b class="my-ad" style="background:' + RENK[p.renk] + '">' + esc(p.ad) + "</b>"; }
  function simge(k) { return [svg(64, 48, maden(1, 2, 12, 1) + maden(1, 12, 4, 1) + P("M40 17h10M45 12v10", "none", C("#1d5fbf", 4)) + maden(1, 30, 22, 0.8) + maden(1, 42, 22, 0.8)), svg(64, 48, kagit(20, 2, 3, 0.8) + kagit(50, 12, 18, 0.8)), svg(64, 48, kesirCiz(0, 1, 5, 32, 24, 19)), svg(64, 48, saatCiz(32, 24, 21, 10, 10, 3))][k]; }
  function ayar() {
    var s = "", kayit = oku("oyun", null);
    for (var i = 0; i < A.n; i++) { var p = A.kisi[i]; s += '<div class="my-kisi" style="--r:' + RENK[p.renk] + '"><span>' + piyonSvg(p) + '</span><input id="my-ad' + i + '" maxlength="12" autocomplete="off" aria-label="' + (i + 1) + '. oyuncunun adı" placeholder="' + (i + 1) + '. oyuncu" value="' + esc(p.ad) + '">' + dugme("renk", "Renk", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun rengi, şu an " + RENK_AD[p.renk] + '"') + dugme("sekil", "Hayvan", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun hayvanı, şu an " + HAYVAN[p.sekil][0] + '"') + "</div>"; }
    return '<div class="ky-ayar">' + (kayit ? dugme("surdur", "Yarım kalan oyuna devam et", "ky-basla") : "") +
      '<div><h2>Kaç kişi oynuyor?</h2><div class="ky-sec my-dort">' + [1, 2, 3, 4].map(function (n) { return dugme("n", n, "", ' data-n="' + n + '" aria-pressed="' + (A.n === n) + '"'); }).join("") + "</div>" + (A.n === 1 ? '<div class="ky-sec my-dort">' + ["Tek başına", "🤖 Kolay", "🤖 Orta", "🤖 Zor"].map(function (z, i) { return dugme("bil", z, "", ' data-n="' + i + '" aria-pressed="' + (A.bil === i) + '"'); }).join("") + '</div><p class="my-not">' + (A.bil ? "Bilgisayarla sırayla soru çözer, saraya yarışırsın." : "İstersen bilgisayarla da yarışabilirsin.") + "</p>" : "") + "</div>" +
      "<div><h2>Adını yaz, piyonunu seç</h2>" + s + "</div>" +
      '<div><h2>Hangi konular sorulsun?</h2><div class="my-konular">' + KONU.map(function (k, i) { return dugme("konu", simge(i) + "<span>" + k[1] + "</span>", "", ' data-n="' + i + '" aria-pressed="' + !!A.konu[i] + '"'); }).join("") + "</div></div>" +
      '<div><h2>Sorular nasıl olsun?</h2><div class="ky-sec">' + ["Kolay", "Zor", "Karışık"].map(function (z, i) { return dugme("zor", z, "", ' data-n="' + i + '" aria-pressed="' + (A.zor === i) + '"'); }).join("") + "</div><p class=\"my-not\">" + ["İki basamaklı toplama, birim kesirler, çeyrek saatler.", "Üç basamaklı toplama, pay ve payda, 5'er dakikalı saatler.", "Bir kolay, bir zor."][A.zor] + "</p></div>" +
      dugme("basla", "Yola çık!", "ky-basla") + '<p class="my-not">Her soru 3 adım. İlk denemede bildiğin her adım 1 basamak, üçünü de bilirsen 1 basamak daha çıkarsın.</p></div>';
  }
  function alt() { return '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç", "ky-az") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Oyunu bitir", "ky-az") + "</div>"; }
  function soru() {
    var p = O.kisi[O.kim], q = O.q, no = bekle ? O.ad - 1 : O.ad, a = q.a[no], yan = O.yan.length && !bekle, res = a.o.some(function (o) { return o.k || o.s || o.p; }), uzun = !res && a.o.some(function (o) { return typeof o === "string" && o.length > 9; });
    var ser = ""; for (var i = 0; i < 4; i++) ser += '<i class="' + (i < (O.kacan === 3 ? 4 : O.kacan) ? "d" : "") + (i === 3 ? " ek" : "") + '">' + (i === 3 ? "★" : "") + "</i>";
    return '<div class="ky-sahne my-sahne my-soru" style="--renk:' + KONU[q.k][2] + '"><div class="my-ust"><span class="my-kucuk">' + piyonSvg(p) + "</span><span>" + kim(p) + "<small>" + KONU[q.k][1] + " · Adım " + (no + 1) + "/3</small></span>" + '<span class="my-serit" aria-label="Bu soruda ' + O.kacan + ' basamak kazandın">' + ser + '</span></div><div class="my-kart"><h2>' + q.b + "</h2>" + sahne(q, O.ad) +
      '<p class="my-adim" aria-live="polite"><span>' + (bekle && O.ad === 3 ? "🎉 " + esc(q.l) : a.s) + '</span></p><div class="my-sik' + (res ? " resim" : uzun ? " uzun" : "") + '">' + a.o.map(function (o, x) { var y = O.yan.indexOf(x) >= 0 && !(bekle && O.ok === x); return dugme("cevap", sik(o), bekle && O.ok === x ? "dogru" : y ? "yanlis" : "", ' data-n="' + x + '"' + (y || bekle ? " disabled" : "")); }).join("") + "</div>" +
      '<p class="my-ipucu" aria-live="polite">' + (yan ? "💡 " + esc(a.i) : bekle ? (O.yan.length ? "Şimdi oldu!" : "Doğru! Bir basamak kazandın.") : "") + "</p></div>" + alt() + "</div>";
  }
  function oyun() {
    var p = O.kisi[O.kim], u, s = O.son;
    if (O.durum === "soru") return soru();
    if (O.durum === "sira" && p.bil) u = "<h2>🤖 " + kim(p) + " çözüyor…</h2><p>" + KONU[O.tk][1] + " sorusunu düşünüyor.</p></div>";
    else if (O.durum === "sira") u = "<h2>Sıra: " + kim(p) + "</h2><p>" + KONU[O.tk][1] + " sorusu geliyor.</p>" + kala(p) + "</div>" + dugme("soru", "Soruyu aç", "ky-basla");
    else { var son = O.kisi[(O.kim + 1) % O.kisi.length], sonT = O.sira === O.kisi.length - 1 && O.kisi.some(function (x) { return x.adim >= ZIRVE; }); u = "<h2>" + (p.bil ? (p.adim >= ZIRVE ? "Bilgisayar saraya ulaştı! 🏰" : s.tam ? "🤖 Hepsini bildi!" : s.n ? "🤖 Bilgisayar çıkıyor" : "🤖 Bu sefer bilemedi") : p.adim >= ZIRVE ? "Saraya ulaştın! 🏰" : s.b ? VARIS[s.b] : s.tam ? "Hepsi doğru! 🌟" : s.n ? "Güzel, çıkıyorsun! 👏" : "Bir dahaki sefere! 💪") + "</h2><p>" + kim(p) + " " + (s.n ? s.n + " basamak çıktı" : "yerinde kaldı") + ". " + esc(s.l) + ".</p>" + kala(p) + "</div>" + dugme("devam", sonT ? "Sonucu gör" : O.kisi.length > 1 ? "Sıradaki: " + esc(son.ad) : "Sonraki soru", "ky-basla"); }
    return '<div class="ky-sahne my-sahne"><div class="ky-sonuc" aria-live="polite">' + u + yol(O.durum === "sira" ? O.kim : -1) + alt() + "</div>";
  }
  function bitti() {
    var en = Math.max.apply(0, O.kisi.map(function (p) { return p.adim; })), b = O.kisi.filter(function (p) { return p.adim === en; }), z = en >= ZIRVE;
    return '<div class="ky-sahne my-sahne"><div class="ky-sonuc" aria-live="polite"><h2>' + (!z ? "Oyun yarıda bitti" : "🏆 " + b.map(kim).join(" ve ") + (b.length > 1 ? " birlikte zirvede!" : " zirvede!")) + "</h2></div>" + yol(-1) + '<div class="ky-liste">' + O.kisi.slice().sort(function (a, c) { return c.adim - a.adim; }).map(function (p) { return "<div><b>" + esc(p.ad) + "</b><span>" + p.adim + ". basamak · " + p.top + " adımın " + p.ilk + " tanesi ilk denemede</span></div>"; }).join("") + "</div>" + dugme("basla", "Bir daha oyna", "ky-basla") + dugme("ayar", "Oyuncuları ve konuları değiştir", "ky-az") + "</div>";
  }
  function ciz() { kutu.innerHTML = '<div class="my-tamb">' + dugme("tam", tam ? "✕ Tam ekrandan çık" : "⛶ Tam ekran") + "</div>" + (!O ? ayar() : O.durum === "bitti" ? bitti() : oyun()); if (O && !bekle) yaz("oyun", O.durum === "bitti" ? null : O); robot(); }
  function basaDon() { if (tam) kutu.scrollTop = 0; else kutu.scrollIntoView(); }
  function degis(i, k, n) { var v = A.kisi[i][k], dolu = A.kisi.filter(function (_, j) { return j !== i; }).map(function (p) { return p[k]; }); do { v = (v + 1) % n; } while (dolu.indexOf(v) >= 0); A.kisi[i][k] = v; }
  // ⛶ Tam ekran: kutu bütün ekranı kaplar; tarayıcı gerçek tam ekranı vermezse (iPhone) sayfayı örter. Esc ya da aynı düğmeyle çıkılır.
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamYap(a) {
    tam = a; kutu.classList.toggle("tam", a); document.documentElement.classList.toggle("tam-ekranda", a);
    var b = kutu.querySelector('[data-is="tam"]'); if (b) b.textContent = a ? "✕ Tam ekrandan çık" : "⛶ Tam ekran";
    if (!a) kutu.scrollIntoView();
  }
  function tamDegis() {
    var f, s; if (tam) { if (tamEl()) { f = document.exitFullscreen || document.webkitExitFullscreen; s = f.call(document); } tamYap(false); }
    else { tamYap(true); f = kutu.requestFullscreen || kutu.webkitRequestFullscreen; if (f) try { s = f.call(kutu); } catch (e) {} }
    if (s && s.catch) s.catch(function () {});
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (t) { document.addEventListener(t, function () { if (!tamEl() && tam) tamYap(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && tam && !tamEl() && !document.querySelector("dialog[open]")) tamYap(false); });
  var IS = {
    n: function (b) { A.n = +b.dataset.n; }, bil: function (b) { A.bil = +b.dataset.n; }, renk: function (b) { degis(+b.dataset.i, "renk", RENK.length); }, sekil: function (b) { degis(+b.dataset.i, "sekil", HAYVAN.length); },
    konu: function (b) { var i = +b.dataset.n; A.konu[i] = A.konu[i] ? 0 : 1; if (!A.konu.some(Boolean)) A.konu[i] = 1; }, zor: function (b) { A.zor = +b.dataset.n; },
    basla: function () { basla(); if (O.kisi.length === 1) { O.kim = 0; } cal("dogru", 5); }, surdur: function () { O = oku("oyun", null); }, ayar: function () { O = null; },
    soru: soruAc, devam: siradaki, ses: function () { A.ses = !A.ses; }, bitir: function () { if (bitirSor) { O.durum = "bitti"; bitirSor = false; } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return; var is = b.dataset.is;
    if (is === "tam") return tamDegis();
    if (is === "cevap") return cevap(+b.dataset.n);
    if (bekle && is !== "ses") return;
    if (is !== "bitir") bitirSor = false;
    IS[is](b); yaz("ayar", A); if (/^(n|bil|renk|sekil|konu|zor)$/.test(is)) cal("tik"); ciz();
    if (/^(basla|surdur|soru|devam|ayar)$/.test(is) || (is === "bitir" && O.durum === "bitti")) basaDon();
    else { var y = kutu.querySelector('[data-is="' + is + '"]' + (b.dataset.i ? '[data-i="' + b.dataset.i + '"]' : b.dataset.n ? '[data-n="' + b.dataset.n + '"]' : "")); if (y) y.focus({ preventScroll: true }); }
  });
  kutu.addEventListener("input", function (e) { var m = /^my-ad(\d)$/.exec(e.target.id); if (m) { A.kisi[+m[1]].ad = e.target.value; yaz("ayar", A); } });
  window.KK_MY = { uret: uret, sahne: sahne, sik: sik };
  ciz();
})();
