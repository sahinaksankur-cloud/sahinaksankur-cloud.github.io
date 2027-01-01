/* 🏔️ Matematik Yolu, lise (lise-yolu): Mutlak Değer, 8 bölüm. 1–4 kişi ya da bilgisayara karşı; her soru 3 adım. kur.py üretir, elle düzeltme yapma. */
(function () {
  "use strict";
  var kutu = document.getElementById("my"); if (!kutu) return;
  var ZIRVE = 20, ARA = 24, BOY = 590, UST = 78;
  var KONU = [["icten", "İçten dışa", "#274690"], ["merkez", "Merkezden uzaklık", "#1f5673"], ["disina", "Dışına çıkma", "#56358a"], ["katsayi", "Kat sayı varsa", "#7a3b1d"], ["sagda", "Sağda x varsa", "#8a2740"], ["az", "Uzaklık az", "#1d5c45"], ["cok", "Uzaklık çok", "#4a5320"], ["iki", "İki uzaklığın toplamı", "#3b3f6b"]];
  var ORN = ["|3 − |−10||", "|x − 2| = 6", "|a − b| + |a|", "|2x − 3| = 9", "|x − 2| = 2x − 1", "|x − 1| ≤ 4", "|x + 2| > 3", "|x − 4| + |x − 9|"];
  var ANLATIM = ["Mutlak değer, sayının 0'a uzaklığıdır. İç içe çizgiler varsa en içtekinden başla, dışarı doğru ilerle.", "|x − a|, x'in a'ya uzaklığıdır. Merkezden aynı uzaklıkta iki nokta vardır: biri solda, biri sağda.", "Çizgileri kaldırmadan önce tek soru sor: içerisi pozitif mi, negatif mi? Negatifse önüne eksi gelerek çıkar.", "İçerideki ifadeyi tek bir sayı gibi düşün. Önce o sayıyı, sonra x'i bul.", "Sağ taraf bir uzaklığa eşit, yani eksi olamaz. Bulduğun her x'i denklemde dene.", "Uzaklık azsa x merkeze yakındır: iki sınırın arasında kalır.", "Uzaklık çoksa x merkezden uzaktır: ya sağ sınırın ötesinde ya sol sınırın ötesinde.", "İki mutlak değerin toplamı, x'in iki noktaya uzaklıkları toplamıdır. x'i gezdir, toplamın nerede en az olduğuna bak."], GEC = 2;
  var BOLGE = ["Kamp", "Orman Sınırı", "Kayalıklar", "Buzul", "Zirve"];
  var RENK = ["#d62839", "#1769d1", "#12805c", "#7a3fb5", "#c2410c", "#c2257a"], RENK_AD = ["Kırmızı", "Mavi", "Yeşil", "Mor", "Turuncu", "Pembe"];

  // ---- Araçlar ----
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-ly-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem("kk-ly-" + k); else localStorage.setItem("kk-ly-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function ara(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rast(d) { return d[ara(0, d.length - 1)]; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = ara(0, i), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/lise-yolu/" + y, "Matematik Yolu, lise"); }
  var yavas = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Bir adım: soru, doğru şık, yanlış şıklar [şık, neden yanlış] (ilk iki farklısı alınır), ipucu. Şık yazı ya da {c: çizim}.
  function adim(s, dogru, yanlis, ipucu) {
    var o = [[dogru, ""]], g = [JSON.stringify(dogru)];
    yanlis.forEach(function (y) { var j = JSON.stringify(y[0]); if (o.length < 3 && g.indexOf(j) < 0) { o.push(y); g.push(j); } });
    karistir(o); return { s: s, o: o.map(function (x) { return x[0]; }), n: o.map(function (x) { return x[1]; }), d: o.map(function (x) { return JSON.stringify(x[0]); }).indexOf(g[0]), i: ipucu };
  }

  // ---- Ses ----
  var A = Object.assign({ n: 1, bil: 2, ses: true, zor: 3, sure: 0, konu: KONU.map(function () { return 1; }), sev: KONU.map(function () { return 0; }), gor: KONU.map(function () { return -1; }), kisi: [0, 1, 2, 3].map(function (i) { return { ad: "", renk: i, sekil: i }; }) }, oku("ayar", {}));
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
    say: function () { nota(980, 0, 0.07, "square", 0.07); },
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
  // ---- Dağcılar: baş merkezi (0,0) ----
  function yuz(ten, ek1) { return D(0, 1, 12, ten, C(KY, 1.5)) + D(-4.3, 2, 1.7, KY) + D(4.3, 2, 1.7, KY) + P("M-3.500 7Q0 9.500 3.500 7", "none", C(KY, 1.4)) + (ek1 || ""); }
  function kask(r) { return P("M-13.500-1Q-13-14 0-14.500Q13-14 13.500-1Q0-5-13.500-1Z", r, C(KY, 1.5)) + P("M0-14V-4M-7-12.500V-3.500M7-12.500V-3.500", "none", 'stroke="#fff" stroke-width="1.2" opacity=".55"') + K(-3.5, -9, 7, 5.5, "#ffe9a0", 2, C(KY, 1.2)); }
  var DAGCI = [
    ["Kasklı", function (r) { return yuz("#f2c9a0") + kask(r); }],
    ["Bereli", function (r) { return yuz("#e0a878") + P("M-13-2Q-13-15 0-15Q13-15 13-2Z", r, C(KY, 1.5)) + K(-14, -5, 28, 6, "#fff", 3, C(KY, 1.4)) + D(0, -17, 3.6, "#fff", C(KY, 1.3)); }],
    ["Gözlüklü", function (r) { return yuz("#f5d6b4") + kask(r) + K(-10, -2, 20, 7.5, "#ff9b3d", 3.5, C(KY, 1.6)) + P("M-7 3.500L-4-0.500M1 3.500L4-0.500", "none", C("#fff", 1.3)); }],
    ["Sakallı", function (r) { return yuz("#edbd92", P("M-12 2Q-10 15 0 16Q10 15 12 2Q7 6 0 5Q-7 6-12 2Z", "#6b4023", C(KY, 1.3)) + P("M-3 9Q0 11 3 9", "none", C("#fff", 1.5))) + kask(r); }],
    ["Örgülü", function (r) { return P("M-12 2Q-17 9-14 17M12 2Q17 9 14 17", "none", C("#3a2416", 5)) + yuz("#d79a68") + kask(r); }],
    ["Kapüşonlu", function (r) { return P("M0-17Q17-15 15 4Q13 14 0 15Q-13 14-15 4Q-17-15 0-17Z", r, C(KY, 1.5)) + D(0, 1, 11.5, "#fff3dd") + G("scale(.84) translate(0 1)", yuz("#9c6a44") + P("M-11-3Q0-15 11-3Q0-8-11-3Z", "#22160e")); }]
  ];
  function piyon(p) {   // taban (0,0)
    var r = RENK[p.renk];
    return E(0, 2, 15, 4.5, "#000", 'opacity=".35"') + K(-13, -17, 9, 15, "#39435a", 3, C(KY, 1.3)) + P("M-7-1V-7M7-1V-7", "none", C("#1b2233", 6)) + P("M-9-5L-8-16Q0-20 8-16L9-5Q0-1-9-5Z", r, C("#fff", 1.6)) + P("M-7-14L6-5", "none", C("#ffd54a", 2)) + P("M8-13L14-9", "none", C(r, 4.5)) + P("M14-15L17 2M10-15.500Q15-19 19-14", "none", C("#c9d2e3", 2)) + G("translate(0 -28)", DAGCI[p.sekil][1](r));
  }
  function piyonSvg(p) { return '<svg viewBox="-20 -58 40 66" aria-hidden="true">' + piyon(p) + "</svg>"; }

  // Yol: 0 en altta, 20 zirvede
  function tas(b) { return { x: 180 + (b === ZIRVE ? 0 : 104 * Math.sin(b * 0.78 + 0.3)), y: BOY - 42 - b * ARA }; }
  function yer(i, b) {   // aynı basamaktakiler yan yana, yalnız olan ortada
    var l = []; O.kisi.forEach(function (p, j) { if (j === i || p.adim === b) l.push(j); }); var t = tas(b);
    return { x: t.x + (l.indexOf(i) - (l.length - 1) / 2) * 25, y: t.y + 2 };
  }
  function cam(x, y, b, f, kar) { return K(x - b * 0.06, y - b * 0.2, b * 0.12, b * 0.2, "#6b4423") + [0, 1, 2].map(function (i) { var w = b * (0.4 - i * 0.09), t = y - b * (0.16 + i * 0.25); return P("M" + (x - w) + " " + t + "Q" + x + " " + (t + 5) + " " + (x + w) + " " + t + "L" + x + " " + (t - b * 0.36) + "Z", f) + (kar ? P("M" + (x - w * 0.45) + " " + (t - b * 0.2) + "L" + x + " " + (t - b * 0.36) + "L" + (x + w * 0.45) + " " + (t - b * 0.2) + "Q" + x + " " + (t - b * 0.13) + " " + (x - w * 0.45) + " " + (t - b * 0.2) + "Z", "#fff") : ""); }).join(""); }
  function cadir(x, y, b, r) { return G("translate(" + x + " " + y + ") scale(" + b + ")", E(0, 1, 30, 5, "#000", 'opacity=".3"') + P("M-26 0L0-32L26 0Z", r, C("#101a33", 1.6)) + P("M0-32L-7 0H7Z", "#ffd777") + P("M0-32L26 0H7Z", "#000", 'opacity=".18"')); }
  function kaya(x, y, b, f) { return P("M" + (x - b) + " " + y + "l" + b * 0.35 + " " + -b * 0.7 + "l" + b * 0.6 + " " + -b * 0.15 + "l" + b * 0.75 + " " + b * 0.85 + "Z", f) + P("M" + (x - b * 0.65) + " " + (y - b * 0.7) + "l" + b * 0.6 + " " + -b * 0.15 + "l" + -b * 0.1 + " " + b * 0.5 + "Z", "#fff", 'opacity=".14"'); }
  var ZEMIN = (function () {
    var t = '<defs><linearGradient id="ly-gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d22"/><stop offset=".55" stop-color="#1b2c5c"/><stop offset="1" stop-color="#41558c"/></linearGradient><linearGradient id="ly-dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6eefb"/><stop offset=".2" stop-color="#a9bbdd"/><stop offset=".42" stop-color="#5f739f"/><stop offset=".75" stop-color="#37496f"/><stop offset="1" stop-color="#22325a"/></linearGradient></defs>';
    t += K(0, -UST, 360, BOY + UST, "url(#ly-gok)");
    for (var i = 0; i < 46; i++) t += D((i * 137.5 + 17) % 360, -UST + 6 + (i * i * 31 + i * 53) % 290, i % 7 ? 0.9 : 1.9, "#fff", 'opacity="' + (0.45 + (i % 5) * 0.12) + '"');
    t += P("M-10-20Q70-66 150-30T370-44V-22Q260 6 160-6T-10 6Z", "#4fd6a8", 'opacity=".16"') + P("M-10-2Q90-40 190-12T370-20V-8Q250 18 150 8T-10 18Z", "#7fb6ff", 'opacity=".14"');
    t += D(304, -34, 17, "#fdf3c8") + D(297, -39, 14.5, "#0b1330");
    t += P("M0 250L54 176L96 226L140 150L200 232L262 142L318 214L360 168V590H0Z", "#2c3f74") + P("M140 150L124 178L138 172L146 184L158 174ZM262 142L244 168L258 163L268 174L280 165Z", "#dfe8f8");
    // asıl dağ
    t += P("M150 58L212 56L246 78L284 88L304 124L312 168L334 262L346 280L372 420V590H-12V430L18 296L36 282L56 178L74 158L96 104L124 88Z", "url(#ly-dag)");
    t += P("M212 56L246 78L284 88L304 124L312 168L334 262L346 280L372 420V590H250L232 430L246 300L214 200L222 130Z", "#0f1b3d", 'opacity=".24"');
    t += P("M56 178L74 158L96 104L116 128L104 170L92 164L78 200ZM284 88L304 124L312 168L300 186L292 160L280 170L272 120Z", "#fff", 'opacity=".6"');
    t += P("M52 262l26 10l20-7M250 254l28 8l22-9M118 214l30 7l26-9M196 176l24 6", "none", C("#3f78b8", 3)) + P("M52 265l26 10l20-7M250 257l28 8l22-9M118 217l30 7l26-9M196 179l24 6", "none", C("#d9ecff", 1.4));
    [[46, 372, 22], [318, 352, 24], [70, 340, 15], [292, 388, 16], [40, 318, 13], [330, 316, 14]].forEach(function (k) { t += kaya(k[0], k[1], k[2], "#26365e"); });
    t += P("M0 478Q70 452 170 470T360 462V590H0Z", "#1d3d43") + [[20, 486, 52], [50, 476, 40], [342, 476, 56], [310, 486, 42], [78, 492, 34], [286, 470, 32], [334, 510, 36], [22, 522, 36]].map(function (c) { return cam(c[0], c[1], c[2], "#123138", 0); }).join("");
    t += P("M0 544Q110 524 220 542T360 534V590H0Z", "#16302f") + cadir(44, 570, 0.95, "#e0662e") + cadir(322, 568, 0.8, "#2f8fb8") + D(92, 574, 15, "#ffb03a", 'opacity=".22"') + P("M85 577L99 573M85 573L99 577", "none", C("#6b4423", 3)) + P("M92 560Q99 568 92 575Q85 568 92 560Z", "#ffb03a");
    var d = ""; for (var b = 0; b <= ZIRVE * 6; b++) { var q; if (b > (ZIRVE - 1) * 6) { var u = (b - (ZIRVE - 1) * 6) / 6, s = tas(ZIRVE - 1), e = tas(ZIRVE); q = { x: s.x + (e.x - s.x) * u, y: s.y + (e.y - s.y) * u }; } else q = tas(b / 6); d += (b ? "L" : "M") + q.x.toFixed(1) + " " + q.y.toFixed(1); }
    t += P(d, "none", C("#0d1733", 12) + ' opacity=".45"') + P(d, "none", C("#ffe3a3", 3.2) + ' stroke-dasharray="1 7"');
    for (b = 0; b < ZIRVE; b++) { var n = tas(b); t += D(n.x, n.y, b % 5 ? 9 : 11, b % 5 ? "#f3f6fd" : "#ffd54a", C("#1a2850", 2)) + T(n.x, n.y + 3.8, 10.5, "#1a2850", b || "•", 'font-weight="700"'); }
    var z = tas(ZIRVE); t += '<g class="my-hale">' + D(z.x, z.y - 36, 52, "#ffe9a0", 'opacity=".12"') + "</g>" + E(z.x, z.y + 3, 58, 11, "#fff", C("#9db4d6", 2)) + P("M" + (z.x + 42) + " " + z.y + "v-74", "none", C("#e9eefb", 3.5)) + P("M" + (z.x + 43) + " " + (z.y - 73) + "q16-8 30 0t28-1l-7 12l7 12q-14 7-28 1t-30 0Z", "#e23b4e", C("#7d1322", 1.4)) + T(z.x + 70, z.y - 57, 11, "#fff", "ZİRVE", 'font-weight="700"');
    BOLGE.forEach(function (a, i) { if (i > 3) return; var yy = [520, 446, 328, 216][i], sag = i % 2; t += K(sag ? 262 : 6, yy - 13, 92, 19, "#070d22", 9, 'opacity=".72"') + T(sag ? 308 : 52, yy + 1, 11.5, "#fff", a); });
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

  // ---- Sayı doğrusu: çizim verisi düz veridir (kayda girer) ----
  // {a, b: uçlar; t: çentik aralığı (0: çentiksiz); n: [[x, yazı, renk, tür]] tür 0 dolu, 1 boş, 2 çarpılı, 3 merkez; y: [[x1, x2, yazı, renk]] uzaklık; r: [[x1, x2, sol kapalı, sağ kapalı]] taralı, null: sonsuz; u: üstteki yazı}
  var MAVI = "#1d5fbf", KIR = "#c2283a", YES = "#14804a", GRI = "#5d6577", MOR = "#6d3aa8";
  function dogruCiz(v, W, H) {
    var x0 = 24, x1 = W - 24, Y = H - 40, X = function (x) { return x0 + (x - v.a) / (v.b - v.a) * (x1 - x0); }, s = "";
    if (v.u) s += T(W / 2, 24, 18, "#1d1f24", esc(v.u));
    (v.r || []).forEach(function (r) {
      var p = r[0] === null ? x0 - 12 : X(r[0]), q = r[1] === null ? x1 + 12 : X(r[1]);
      s += K(p, Y - 13, q - p, 26, "#f2b41b", 0, 'opacity=".45"') + P("M" + p + " " + Y + "H" + q, "none", 'stroke="#c77f00" stroke-width="5"');
    });
    s += P("M" + (x0 - 14) + " " + Y + "H" + (x1 + 14), "none", C("#39435a", 2.4)) + P("M" + (x0 - 20) + " " + Y + "l9-5v10ZM" + (x1 + 20) + " " + Y + "l-9-5v10Z", "#39435a");
    if (v.t) for (var i = Math.ceil(v.a / v.t) * v.t; i <= v.b; i += v.t) s += P("M" + X(i).toFixed(1) + " " + (Y - 5) + "v10", "none", C("#39435a", 1.5));
    (v.y || []).forEach(function (y) {
      var p = X(y[0]), q = X(y[1]), o = (p + q) / 2, h = Math.min(46, 20 + Math.abs(q - p) * 0.16) * (y[4] || 1);
      s += P("M" + p.toFixed(1) + " " + (Y - 11) + "Q" + o.toFixed(1) + " " + (Y - 11 - h * 1.5).toFixed(1) + " " + q.toFixed(1) + " " + (Y - 11), "none", C(y[3], 2.6)) + P("M" + (q + (q > p ? 1 : -1)).toFixed(1) + " " + (Y - 9) + "l" + (q > p ? "-9-3l6-6Z" : "9-3l-6-6Z"), y[3]) +
        T(o, Y - 17 - h * 0.75, 16, y[3], esc(y[2]), 'font-weight="700"');
    });
    (v.r || []).forEach(function (r) { [[0, 2], [1, 3]].forEach(function (j) { if (r[j[0]] !== null) s += D(X(r[j[0]]), Y, 6.5, r[j[1]] ? "#8a4b00" : "#fff", C("#8a4b00", 2.6)); }); });
    (v.n || []).forEach(function (n) {
      var x = X(n[0]), f = n[2] || GRI;
      if (n[3] === 2) s += P("M" + (x - 7) + " " + (Y - 7) + "l14 14M" + (x + 7) + " " + (Y - 7) + "l-14 14", "none", C(KIR, 4));
      else if (n[3] === 3) s += P("M" + x + " " + (Y - 9) + "l9 9l-9 9l-9-9Z", f, C("#fff", 1.5));
      else if (n[3] !== 4) s += D(x, Y, 7, n[3] === 1 ? "#fff" : f, C(f, 2.6));
      s += T(x, Y + 29, 16, f, esc(n[1]), 'font-weight="700"');
    });
    return s;
  }
  function sahne(q, s) { var v = q.v[Math.min(s, q.v.length - 1)]; return svg(360, 138, dogruCiz(v, 360, 138), "Sayı doğrusu: " + (v.n || []).map(function (n) { return n[1]; }).join(", ")); }

  // ---- Yazım ----
  function m(x) { return x < 0 ? "−" + -x : String(x); }
  function ek(n, l) { n = Math.abs(n); return m0(n) + "'" + l[n && n % 10 === 0 ? { 10: 10, 20: 2 }[n] || 0 : n % 10]; }
  function m0(n) { return String(n); }
  function im(x) { return x < 0 ? "−" : ""; }
  function ye(x) { return im(x) + ek(x, { 0: "a", 1: "e", 2: "ye", 3: "e", 4: "e", 5: "e", 6: "ya", 7: "ye", 8: "e", 9: "a", 10: "a" }); }
  function den(x) { return im(x) + ek(x, { 0: "dan", 1: "den", 2: "den", 3: "ten", 4: "ten", 5: "ten", 6: "dan", 7: "den", 8: "den", 9: "dan", 10: "dan" }); }
  function yi(x) { return im(x) + ek(x, { 0: "ı", 1: "i", 2: "yi", 3: "ü", 4: "ü", 5: "i", 6: "yı", 7: "yi", 8: "i", 9: "u", 10: "u" }); }
  function art(x) { return x < 0 ? " − " + -x : " + " + x; }       // + 3 / − 3
  function ic(a) { return "x" + art(-a); }                          // x − a
  function buyuk(s) { return '<span class="ly-ifade">' + esc(s) + "</span>"; }
  function kume(l) { return "{" + l.slice().sort(function (a, b) { return a - b; }).map(m).join(", ") + "}"; }
  function sec(a, b, haric) { var x; do x = ara(a, b); while (haric && haric.indexOf(x) >= 0); return x; }
  function aralik(l) { var a = Math.min.apply(0, l), b = Math.max.apply(0, l), p = Math.max(1, Math.round((b - a) * 0.12)); return { a: a - p, b: b + p, t: b - a + 2 * p > 26 ? 5 : 1 }; }
  function ciz1(r, o) { return Object.assign({ a: r.a, b: r.b, t: r.t }, o); }
  function veya(a, b) { return a + " veya " + b; }

  // ---- 8 bölüm: {k, b: soru, v: [4 çizim], a: 3 adım, l: son cümle, d: denetim verisi} ----
  function icten() {
    if (ara(0, 2)) {   // |a − |−b||
      var a = ara(2, 8), b = ara(a + 2, 14), f = a - b, r = aralik([-b, 0, a, f]);
      return { b: buyuk("|" + a + " − |" + m(-b) + "|| = ?"), d: { t: 0, a: a, b: b },
        v: [ciz1(r, { n: [[0, "0"], [-b, m(-b), MAVI]], y: [[0, -b, "?", MAVI]] }), ciz1(r, { n: [[0, "0"], [-b, m(-b), MAVI]], y: [[0, -b, b + " birim", MAVI]] }), ciz1(r, { n: [[0, "0"], [f, m(f), KIR]], y: [[0, f, "?", KIR]] }), ciz1(r, { n: [[0, "0"], [f, m(f), KIR]], y: [[0, f, -f + " birim", KIR]] })],
        a: [adim("En içten başla: |" + m(-b) + "| kaçtır?", m(b), [[m(-b), "Uzaklık eksi olmaz."], [m(f), "Acele ettin: önce yalnız içteki mutlak değer."]], m(-b) + " sayısının 0'a uzaklığı kaç birim?"),
          adim("Şimdi içerisi " + a + " − " + b + " oldu. Kaç eder?", m(f), [[m(-f), "Sıra önemli: " + den(a) + " " + b + " çıkıyor."], [m(a + b), "Aradaki çıkarma işareti duruyor."]], den(a) + " " + b + " geri git, 0'ın solunda durursun."),
          adim("Son olarak |" + m(f) + "| kaçtır?", m(-f), [[m(f), "Uzaklık eksi olmaz."], [m(a + b), "İçerisi " + m(f) + " çıkmıştı, onun uzaklığını al."]], m(f) + " sayısının 0'a uzaklığını say.")],
        l: "|" + a + " − |" + m(-b) + "|| = " + -f };
    }
    var p = ara(4, 12), q = ara(1, 6), w = q + ara(2, 7), e = w - q, arti = ara(0, 1), son = arti ? p + e : p - e, R = aralik([-p, 0, -e, 2]);
    if (p === e || son < 0) return icten();
    return { b: buyuk("|" + m(-p) + "|" + (arti ? " + " : " − ") + "|" + q + " − " + w + "| = ?"), d: { t: 1, p: p, q: q, w: w, s: arti ? 1 : -1 },
      v: [ciz1(R, { n: [[0, "0"], [-p, m(-p), MAVI]], y: [[0, -p, "?", MAVI]] }), ciz1(R, { n: [[0, "0"], [-p, m(-p), MAVI]], y: [[0, -p, p + " birim", MAVI]] }), ciz1(R, { n: [[0, "0"], [-e, m(-e), KIR]], y: [[0, -e, e + " birim", KIR]] }), ciz1(R, { u: p + (arti ? " + " : " − ") + e + " = " + son, n: [[0, "0"], [-e, m(-e), KIR], [-p, m(-p), MAVI]] })],
      a: [adim("|" + m(-p) + "| kaçtır?", m(p), [[m(-p), "Uzaklık eksi olmaz."], ["0", "0, başlangıç noktası. " + m(-p) + " ondan uzakta."]], m(-p) + " sayısının 0'a uzaklığı kaç birim?"),
        adim("|" + q + " − " + w + "| kaçtır?", m(e), [[m(-e), "Bu, içerideki işlemin sonucu. Bir de uzaklığını al."], [m(q + w), "İçeride çıkarma var, toplama değil."]], "Önce " + q + " − " + w + " = " + m(-e) + ", sonra 0'a uzaklığı."),
        adim("Sonuç kaçtır?", m(son), [[m(arti ? p - e : p + e), "Ortadaki işarete bir daha bak."], [m(arti ? e - p : -p - e), p + " ve " + yi(e) + " kullan, ikisi de uzaklık."], [m(-son), "Ortadaki işarete bir daha bak."]], p + (arti ? " + " : " − ") + e)],
      l: "Sonuç " + p + (arti ? " + " : " − ") + e + " = " + son };
  }
  function merkez() {
    var c = sec(-7, 7, [0]), k = sec(2, 8, [Math.abs(c)]), A1 = c - k, B1 = c + k, r = aralik([A1, B1, 0]), soz = !ara(0, 2), e = "|" + ic(c) + "| = " + k;
    var n0 = [[c, m(c), MAVI, 3]], y = [[c, A1, k + " br", KIR], [c, B1, k + " br", KIR]];
    return { b: soz ? "x'in " + ye(c) + " uzaklığı " + k + " birimdir. x hangi sayılar olabilir?" : buyuk(e) + " ise x kaçtır?", d: { c: c, k: k },
      v: [ciz1(r, { n: soz ? n0 : [[0, "0"]] }), ciz1(r, { n: n0, y: [[c, A1, "?", KIR], [c, B1, "?", KIR]] }), ciz1(r, { n: n0, y: y }), ciz1(r, { n: n0.concat([[A1, m(A1), KIR], [B1, m(B1), KIR]]), y: y })],
      a: [soz ? adim("Bu cümlenin eşitliği hangisi?", e, [["|" + ic(-c) + "| = " + k, "Bu, x'in " + ye(-c) + " uzaklığıdır."], ["|" + ic(k) + "| = " + m(Math.abs(c)), "Merkez ile uzaklık yer değiştirmiş."]], "|x − a|, x'in a'ya uzaklığıdır. Burada merkez " + m(c) + ".") :
          adim("Bu eşitlik ne söylüyor?", "x'in " + ye(c) + " uzaklığı " + k + " birim", [["x'in " + ye(-c) + " uzaklığı " + k + " birim", ic(c) + (c < 0 ? " = x − (" + m(c) + ")" : "") + ": merkez " + m(c) + "."], ["x'in " + ye(k) + " uzaklığı " + Math.abs(c) + " birim", "Merkez ile uzaklık yer değiştirmiş."]], "|x − a|, x'in a'ya uzaklığıdır."),
        adim("O hâlde " + ic(c) + " kaç olabilir?", veya(m(k), m(-k)), [["yalnız " + m(k), "0'dan " + k + " birim uzakta solda da bir sayı var."], ["yalnız " + m(-k), "0'dan " + k + " birim uzakta sağda da bir sayı var."]], "0'a uzaklığı " + k + " birim olan iki sayı var."),
        adim("x hangi sayılar?", kume([A1, B1]), [[kume([-c - k, -c + k]), "Merkezi yanlış tarafa koymuşsun: merkez " + m(c) + "."], [kume([B1]), "Merkezin solundaki sayıyı unuttun."]], "Merkez " + m(c) + ". Oradan " + k + " birim sola, " + k + " birim sağa git.")],
      l: "x = " + m(A1) + " veya x = " + m(B1) };
  }
  // Harfli ifadeler: {harf: kat sayı}
  function lin(o) { var s = ""; ["a", "b"].map(function (h) { return [h, o[h] || 0]; }).filter(function (t) { return t[1]; }).sort(function (x, y) { return (y[1] > 0) - (x[1] > 0); }).forEach(function (t) { var k = Math.abs(t[1]); s += (s ? (t[1] < 0 ? " − " : " + ") : t[1] < 0 ? "−" : "") + (k > 1 ? k : "") + t[0]; }); return s || "0"; }
  function topl(p, q, s) { return { a: (p.a || 0) + s * (q.a || 0), b: (p.b || 0) + s * (q.b || 0) }; }
  function eksi(p) { return topl({}, p, -1); }
  function disina() {
    var D0 = rast([["a < 0 < b", { a: -2, b: 3 }], ["a < b < 0", { a: -4, b: -1.5 }], ["0 < a < b", { a: 1.5, b: 4 }]]), yr = D0[1], h = rast(["a", "b"]), s = rast([1, -1]), ters = ara(0, 1);
    var P1 = ters ? { b: 1, a: -1 } : { a: 1, b: -1 }, Q = {}; Q[h] = 1;
    var pa = ters ? "b − a" : "a − b", P2 = ters ? P1 : eksi(P1), neg = yr[h] < 0, Q2 = neg ? eksi(Q) : Q, son = topl(P2, Q2, s), is = s > 0 ? " + " : " − ";
    var r = { a: Math.min(-1, yr.a) - 1, b: Math.max(1, yr.b) + 1, t: 0 }, n = [[0, "0"], [yr.a, "a", MAVI], [yr.b, "b", MAVI]], y1 = [yr.a, yr.b, "b − a", KIR], y2 = [0, yr[h], lin(Q2), MOR, 0.45];
    return { b: esc(D0[0]) + " olduğuna göre<br>" + buyuk("|" + pa + "|" + is + "|" + h + "|") + " neye eşittir?", d: { yr: yr, p: P1, q: Q, s: s, son: son },
      v: [ciz1(r, { n: n }), ciz1(r, { n: n, y: [y1] }), ciz1(r, { n: n, y: [y2] }), ciz1(r, { u: "(" + lin(P2) + ")" + is + "(" + lin(Q2) + ") = " + lin(son), n: n })],
      a: [adim("|" + pa + "| nasıl açılır?", "b − a", [["a − b", "b sağda, a solda: a − b negatif. Uzaklık eksi olmaz."], ["a + b", "İçerideki çıkarma toplamaya dönmez."]], "İki sayı arasındaki uzaklık: sağdakinden soldakini çıkar."),
        adim("|" + h + "| nasıl açılır?", lin(Q2), [[lin(eksi(Q2)), neg ? h + " negatif, olduğu gibi çıkarsa uzaklık eksi olur." : h + " pozitif, önüne eksi gelirse uzaklık eksi olur."], ["Bilinemez", "Sıralamaya bak: " + h + ", 0'ın " + (neg ? "solunda" : "sağında") + "."]], neg ? h + " negatif. Dışarı −" + h + " diye çıkar, bu pozitif bir sayıdır." : h + " pozitif. Olduğu gibi çıkar."),
        adim("Toparla: (" + lin(P2) + ")" + is + "(" + lin(Q2) + ")", lin(son), [[lin(topl(P2, Q2, -s)), "Ortadaki işarete bir daha bak."], [lin(topl(eksi(P2), Q2, s)), "İlk uzaklık b − a olarak açılmıştı."], [lin(eksi(son)), "İşaretlerin hepsi ters dönmüş."]], "Parantezleri aç, aynı harfleri birleştir.")],
      l: "Sonuç " + lin(son) };
  }
  function katsayi() {
    var c, x1, x2, t; do { c = ara(2, 4); x1 = ara(-5, 7); x2 = ara(-6, 6); t = c * (x1 + x2); } while (x1 <= x2 || t % 2 || !t || !x1 || !x2);
    var e = t / 2, k = c * (x1 - x2) / 2, i = c + "x" + art(-e), r = aralik([-k, k]), R = aralik([x1, x2, 0]), carp = ara(0, 1), son = carp ? x1 * x2 : x1 + x2;
    var y = [[0, -k, k + " br", KIR], [0, k, k + " br", KIR]];
    return { b: buyuk("|" + i + "| = " + k) + " denklemini sağlayan x değerlerinin " + (carp ? "çarpımı" : "toplamı") + " kaçtır?", d: { c: c, e: e, k: k, carp: carp },
      v: [ciz1(r, { n: [[0, "0"]], y: [[0, -k, "?", KIR], [0, k, "?", KIR]] }), ciz1(r, { u: i + " burada ya da burada", n: [[0, "0"], [-k, m(-k), KIR], [k, m(k), KIR]], y: y }), ciz1(R, { u: "x değerleri", n: [[0, "0"], [x2, m(x2), YES], [x1, m(x1), YES]] }), ciz1(R, { u: carp ? "(" + m(x1) + ") · (" + m(x2) + ") = " + m(son) : "(" + m(x1) + ") + (" + m(x2) + ") = " + m(son), n: [[0, "0"], [x2, m(x2), YES], [x1, m(x1), YES]] })],
      a: [adim("İçeriyi tek bir sayı gibi düşün. Hangisi doğru?", veya(i + " = " + k, i + " = " + m(-k)), [["yalnız " + i + " = " + k, "0'a uzaklığı " + k + " olan solda da bir sayı var."], [veya(c + "x = " + k, c + "x = " + m(-k)), "0'a uzaklığı verilen sayı " + c + "x değil, " + i + "."]], i + " sayısının 0'a uzaklığı " + k + " birim."),
        adim("İki denklemi çöz. x kaç?", veya("x = " + m(x1), "x = " + m(x2)), [[veya("x = " + m(c * x1), "x = " + m(c * x2)), "Son adımda " + ye(c) + " bölmeyi unuttun."], [veya("x = " + m(-x1), "x = " + m(-x2)), "Karşıya geçen sayının işaretine bak."], [veya("x = " + m(x1), "x = " + m(-x1)), "Her denklemi ayrı çöz, ikincisi ilkinin ters işaretlisi değil."]], "Önce " + c + "x'i yalnız bırak, sonra " + ye(c) + " böl."),
        adim(carp ? "x değerlerinin çarpımı?" : "x değerlerinin toplamı?", m(son), [[m(-son), "İşaretlere dikkat et."], [m(carp ? x1 + x2 : x1 * x2), carp ? "Toplam değil, çarpım soruluyor." : "Çarpım değil, toplam soruluyor."], [m(x1 - x2), "Bu iki sayı arasındaki uzaklık."], [m(son + 1), "Bir daha hesapla."]], "x = " + m(x1) + " ve x = " + m(x2))],
      l: (carp ? "Çarpım " : "Toplam ") + m(son) };
  }
  var SAGDA = (function () {   // |x − c| = px + q: iki adaydan tam biri sağlar
    var l = []; [2, 3].forEach(function (p) { for (var c = -6; c <= 6; c++) for (var q = -9; q <= 9; q++) { var a = (c + q) / (1 - p), b = (c - q) / (1 + p); if (!c || !q || !a || !b || a % 1 || b % 1 || a === b || a === -b || Math.abs(a) > 9 || Math.abs(b) > 9) continue; var ia = p * a + q >= 0, ib = p * b + q >= 0; if (ia !== ib && a !== c && b !== c) l.push([p, c, q, a, b, ia ? a : b, ia ? b : a]); } }); return l;
  })();
  function sagda() {
    var z = rast(SAGDA), p = z[0], c = z[1], q = z[2], a = z[3], b = z[4], iyi = z[5], kotu = z[6], sg = p + "x" + art(q), u = Math.abs(kotu - c), v = p * kotu + q, r = aralik([a, b, c]), M = [c, m(c), MAVI, 3];
    return { b: buyuk("|" + ic(c) + "| = " + sg) + " denkleminin çözüm kümesi nedir?", d: { p: p, c: c, q: q },
      v: [ciz1(r, { n: [M] }), ciz1(r, { u: "İki aday bulduk", n: [M, [a, m(a), GRI, 1], [b, m(b), GRI, 1]] }), ciz1(r, { u: "x = " + m(kotu) + " atılır", n: [M, [iyi, m(iyi), GRI, 1], [kotu, m(kotu), KIR, 2]] }), ciz1(r, { u: "x = " + m(iyi) + " için iki taraf da " + Math.abs(iyi - c), n: [M, [iyi, m(iyi), YES], [kotu, m(kotu), KIR, 2]], y: [[c, iyi, Math.abs(iyi - c) + " br", YES]] })],
      a: [adim("İki durumu çöz:<br>" + esc(ic(c) + " = " + sg) + "<br>" + esc(ic(c) + " = −(" + sg + ")"), veya("x = " + m(a), "x = " + m(b)), [[veya("x = " + m(-a), "x = " + m(b)), "İlk denklemde işaret kaymış."], [veya("x = " + m(a), "x = " + m(-b)), "İkinci denklemde eksiyi paranteze dağıt."]], "x'leri bir tarafa, sayıları öbür tarafa topla."),
        adim("x = " + yi(kotu) + " denklemde dene. Sol taraf = sağ taraf mı?", u + " = " + m(v) + " olmaz, atılır", [[u + " = " + -v + " olur, kalır", "Sağ tarafı yeniden hesapla: " + p + " · (" + m(kotu) + ")" + art(q) + " = " + m(v) + "."], [m(-u) + " = " + m(v) + " olur, kalır", "Sol taraf bir uzaklık, eksi olamaz."]], "Sol taraf uzaklık: |" + m(kotu) + art(-c) + "| = " + u + ". Sağ taraf: " + m(v) + "."),
        adim("Çözüm kümesi hangisi?", kume([iyi]), [[kume([a, b]), "x = " + m(kotu) + " denklemi sağlamamıştı."], [kume([kotu]), "Atılan değeri yazmışsın."]], "Yalnız denklemi sağlayan değer kalır.")],
      l: "Çözüm kümesi " + kume([iyi]) };
  }
  function az() {
    var c = sec(-6, 6, [0]), k = sec(2, 6, [Math.abs(c)]), es = ara(0, 1), o = es ? " ≤ " : " < ", A1 = c - k, B1 = c + k, r = aralik([A1, B1, -c + k > B1 ? B1 : A1]), n = es ? 2 * k + 1 : 2 * k - 1, M = [c, m(c), MAVI, 3], tx = k + " br";
    return { b: buyuk("|" + ic(c) + "|" + o + k) + " eşitsizliğini kaç tam sayı sağlar?", d: { c: c, k: k, es: es },
      v: [ciz1(r, { n: [M] }), ciz1(r, { n: [M], y: [[c, A1, tx, KIR], [c, B1, tx, KIR]] }), ciz1(r, { n: [M, [A1, m(A1), "#8a4b00", 4], [B1, m(B1), "#8a4b00", 4]], r: [[A1, B1, es, es]] }), ciz1(r, { u: n + " tam sayı", n: [[A1, m(A1), "#8a4b00", 4], [B1, m(B1), "#8a4b00", 4]].concat(Array.apply(0, Array(n)).map(function (_, i) { return [(es ? A1 : A1 + 1) + i, "", YES]; })), r: [[A1, B1, es, es]] })],
      a: [adim(ic(c) + " sayısının 0'a uzaklığı " + k + (es ? " birimden çok değil." : " birimden az.") + " Hangisi doğru?", m(-k) + o + ic(c) + o + k, [[ic(c) + o + k, "Solda da sınır var: " + den(-k) + " öteye geçemez."], [veya(ic(c) + (es ? " ≥ " : " > ") + k, ic(c) + (es ? " ≤ " : " < ") + m(-k)), "Bu, uzaklığın çok olduğu yer."]], "Uzaklık az: " + m(-k) + " ile " + k + " arasında."),
        adim("x hangi aralıkta?", m(A1) + o + "x" + o + m(B1), [[m(-k - c) + o + "x" + o + m(k - c), "Merkez " + m(c) + ". İşaret ters gitmiş."], [m(-k) + o + "x" + o + m(B1), "Üç tarafa da aynı işlemi yap."]], c > 0 ? "Üç tarafa da " + c + " ekle." : "Üç taraftan da " + -c + " çıkar."),
        adim("Bu aralıkta kaç tam sayı var?", m(n), [[m(2 * k), es ? "Uçlar arası fark bu. Baştaki sayıyı da say." : "Uçlar dahil değil, bir daha say."], [m(es ? 2 * k - 1 : 2 * k + 1), es ? "Uçlar da dahil." : "Uçlar dahil değil."]], es ? "Uçları da sayarak " + den(A1) + " " + ye(B1) + " kadar say." : "Uçları saymadan " + den(A1 + 1) + " " + ye(B1 - 1) + " kadar say.")],
      l: n + " tam sayı sağlar" };
  }
  function cok() {
    var c = sec(-6, 6, [0]), k = sec(2, 5, [Math.abs(c)]), es = ara(0, 1), B = es ? " ≥ " : " > ", S = es ? " ≤ " : " < ", A1 = c - k, B1 = c + k, r = aralik([A1 - 2, B1 + 2]), M = [c, m(c), MAVI, 3], uc = [[A1, m(A1), "#8a4b00", 4], [B1, m(B1), "#8a4b00", 4]];
    function w(rr) { return { c: ciz1(r, { n: uc, r: rr }) }; }
    return { b: buyuk("|" + ic(c) + "|" + B + k) + " eşitsizliğini hangi x'ler sağlar?", d: { c: c, k: k, es: es },
      v: [ciz1(r, { n: [M] }), ciz1(r, { n: [M], y: [[c, A1, k + " br", KIR], [c, B1, k + " br", KIR]] }), ciz1(r, { n: [M].concat(uc), y: [[c, A1, k + " br", KIR], [c, B1, k + " br", KIR]] }), ciz1(r, { n: uc, r: [[null, A1, 0, es], [B1, null, es, 0]] })],
      a: [adim(ic(c) + " sayısının 0'a uzaklığı " + k + (es ? " birimden az değil." : " birimden çok.") + " Hangisi doğru?", veya(ic(c) + B + k, ic(c) + S + m(-k)), [[m(-k) + S + ic(c) + S + k, "Bu, uzaklığın az olduğu yer."], [veya(ic(c) + B + k, ic(c) + B + m(-k)), "Solda uzaklaşmak için " + den(-k) + " daha sola gitmeli."]], "Uzaklık çok: ya sağda " + den(k) + " öteye ya solda " + den(-k) + " öteye."),
        adim("x hangi bölgelerde?", veya("x" + B + m(B1), "x" + S + m(A1)), [[m(A1) + S + "x" + S + m(B1), "Bu, merkeze yakın olan bölge."], [veya("x" + B + m(k - c), "x" + S + m(-k - c)), "Merkez " + m(c) + ". İşaret ters gitmiş."]], "Merkez " + m(c) + ". " + k + " birim sağa ve sola git, oradan dışarı bak."),
        adim("Hangi çizim doğru?", w([[null, A1, 0, es], [B1, null, es, 0]]), [[w([[A1, B1, es, es]]), "Ortası merkeze yakın. Uzak olan yer dışarıda."], [w([[null, A1, 0, 1 - es], [B1, null, 1 - es, 0]]), es ? "Uçlar dahil: noktaların içi dolu olmalı." : "Uçlar dahil değil: noktaların içi boş olmalı."]], es ? "Dışarısı taralı, uçlar dahil: dolu nokta." : "Dışarısı taralı, uçlar dahil değil: boş nokta.")],
      l: veya("x" + B + m(B1), "x" + S + m(A1)) };
  }
  function ikiUzak() {
    var p = sec(-7, 6, [0]), s = sec(p + 2, p + 9, [0, -p]), f = s - p, r = aralik([p, s, 0]), n = [[p, m(p), MAVI], [s, m(s), MOR]], o = p + f * 0.4, R = ciz1(r, {});
    R.a -= 2; R.b += 2;
    return { b: buyuk("|" + ic(p) + "| + |" + ic(s) + "|") + " toplamı en az kaçtır?", d: { p: p, s: s },
      v: [ciz1(R, { n: [[s + 2, "x", KIR]] }), ciz1(R, { n: n.concat([[s + 2, "x", KIR]]), y: [[s + 2, p, "", MAVI], [s + 2, s, "", MOR]] }), ciz1(R, { n: n.concat([[o, "x", KIR]]), y: [[o, p, "", MAVI], [o, s, "", MOR]] }), ciz1(R, { n: n, y: [[p, s, f + " birim", YES]] })],
      a: [adim("Bu toplam neyi gösterir?", "x'in " + ye(p) + " ve " + ye(s) + " uzaklıkları toplamı", [["x'in " + ye(-p) + " ve " + ye(-s) + " uzaklıkları toplamı", "|x − a|, x'in a'ya uzaklığıdır. İşaretlere bak."], [m(p) + " ile " + yi(s) + " toplayıp 0'a uzaklığını almak", "İfadede x var: x yer değiştirdikçe toplam değişir."]], "|x − a|, x'in a'ya uzaklığıdır. Burada iki tane var."),
        adim("x nerede olursa toplam en az olur?", m(p) + " ile " + m(s) + " arasında", [[den(p) + " küçükken", "O zaman iki sayıya da yürürsün, yolun bir kısmı iki kez sayılır."], [den(s) + " büyükken", "O zaman iki sayıya da yürürsün, yolun bir kısmı iki kez sayılır."]], "İki uzaklığın üst üste binmediği yeri ara."),
        adim("Toplam en az kaçtır?", m(f), [[m(Math.abs(p + s)), m(p) + " ile " + m(s) + " arasındaki uzaklığı bul."], ["0", "x aynı anda iki sayının da üstünde olamaz."], [m(f + 2), "Bir daha say: " + den(p) + " " + ye(s) + " kaç birim?"]], "x aradayken iki uzaklık birleşir: " + den(p) + " " + ye(s) + " kadar.")],
      l: "En az " + f };
  }
  function uret(k) { var q = [icten, merkez, disina, katsayi, sagda, az, cok, ikiUzak][k](); q.k = k; return q; }

  // ---- Oyun ----
  var O = null, bekle = 0, bitirSor = false, bastanSor = false, tam = false;
  function basla() {
    O = { kisi: A.kisi.slice(0, A.n).map(function (p, i) { return { ad: (p.ad || "").trim() || (A.n === 1 ? DAGCI[p.sekil][0] : (i + 1) + ". oyuncu"), renk: p.renk, sekil: p.sekil, adim: 0, ilk: 0, top: 0 }; }), kim: ara(0, A.n - 1), tur: 1, sira: 0, deste: [], zor: A.zor, sure: A.sure, konu: A.konu.slice(), q: null, durum: "sira", son: null };
    if (A.n === 1 && A.bil) { var k = O.kisi[0]; O.kisi.push({ ad: "Bilgisayar", bil: A.bil, renk: k.renk === 1 ? 4 : 1, sekil: (k.sekil + 1) % DAGCI.length, adim: 0, ilk: 0, top: 0 }); }
    O.durum = turKonu() ? "ornek" : "sira"; say(A.n === 1 && A.bil ? "bilgisayar" : A.n + "-kisi");
  }
  function turKonu() {   // herkes turda aynı bölümden soru çözer
    O.iyi = 0;
    if (O.zor === 3) { var b = 0; while (b < 7 && A.sev[b] >= GEC) b++; O.tk = A.sev[7] >= GEC ? ara(0, 7) : b; if (A.gor[O.tk] < 0) { ornekAc(); return true; } return false; }
    if (!O.deste.length) { O.deste = karistir([0, 1, 2, 3, 4, 5, 6, 7].filter(function (k) { return O.konu[k]; })); if (O.deste.length > 1 && O.deste[O.deste.length - 1] === O.tk) O.deste.reverse(); }
    O.tk = O.deste.pop(); return false;
  }
  function soruUret() { var q, n = 0; do q = uret(O.tk); while (q.b === O.sonB && n++ < 9); O.sonB = q.b; return q; }
  function ornekAc() { O.q = uret(O.tk); O.ad = 0; O.durum = "ornek"; }
  function ornekBitti() { A.gor[O.tk] = 0; yaz("ayar", A); O.q = null; O.durum = "sira"; if (O.kisi.length === 1) soruAc(); }
  // Tur sonu: oyuncuların en az yarısı 3 adımın 2'sini ilk denemede bildiyse bölüme bir yıldız; 2 yıldızda sonraki bölüm
  function turSonu() { if (O.zor !== 3) return; var n = O.kisi.filter(function (p) { return !p.bil; }).length; if (O.iyi * 2 >= n && A.sev[O.tk] < GEC) { A.sev[O.tk]++; yaz("ayar", A); } }
  function bolge(b) { return b > 16 ? 4 : b > 12 ? 3 : b > 7 ? 2 : b > 3 ? 1 : 0; }
  var VARIS = ["", "Orman sınırını geçtin! 🌲", "Kayalıklara vardın! 🧗", "Buzula çıktın! ❄️", "Son tırmanış başladı! 🌌"], SURPRIZ = ["🔥", "🌲 🦉 🌲 🍃", "🪨 🦅 🧗 ⛏️", "❄️ 🧊 ❄️ 💨", "⭐ 🌟 🌠 ✨"];
  function kala(p) { var n = ZIRVE - p.adim; return n > 0 && n < 6 ? '<p class="my-az">🚩 Zirveye yalnız ' + n + " basamak kaldı!</p>" : ""; }
  function soruAc() { O.q = soruUret(); O.ad = 0; O.kacan = 0; O.yan = []; O.nd = ""; O.ok = null; O.durum = "soru"; sureKur(); cal(O.kisi[O.kim].adim > 14 ? "kalp" : "tik"); }
  function cevap(x) {
    var q = O.q.a[O.ad]; if (bekle || O.yan.indexOf(x) >= 0) return;
    if (x !== q.d) { O.yan.push(x); O.nd = q.n[x]; bitis = 0; cal("yanlis"); return ciz(); }
    var p = O.kisi[O.kim], ilk = !O.yan.length; p.top++; if (ilk) { p.ilk++; O.kacan++; }
    O.ok = x; cal("dogru", Math.min(ZIRVE, p.adim + O.kacan));
    bekle = 1; bitis = 0; O.ad++; ciz(); var benim = O;
    setTimeout(function () {
      bekle = 0; if (O !== benim) return; O.ok = null; O.yan = []; O.nd = "";
      if (O.ad < 3) { sureKur(); return ciz(); }
      var n = O.kacan === 3 ? 4 : O.kacan, eski = p.adim; p.adim = Math.min(ZIRVE, eski + n); if (O.kacan > 1) O.iyi = (O.iyi || 0) + 1; O.son = { n: p.adim - eski, tam: O.kacan === 3, eski: eski, l: O.q.l, b: bolge(p.adim) > bolge(eski) ? bolge(p.adim) : 0 }; O.durum = "sonuc"; O.q = null;
      ciz(); basaDon(); yurut(O.kim, eski, p.adim);
    }, O.ad === 3 ? 1700 : 1300);
  }
  // 🤖 Bilgisayar: sorusunu kendi çözer, her adımı seviyesine göre bilir ya da bilemez
  var robotZ = 0;
  function robot() {
    clearTimeout(robotZ); if (!O || O.durum !== "sira" || !O.kisi[O.kim].bil) return; var benim = O;
    robotZ = setTimeout(function () {
      if (O !== benim || O.durum !== "sira") return;
      var p = O.kisi[O.kim], q = soruUret(), n = 0, eski = p.adim; for (var i = 0; i < 3; i++) if (Math.random() < [0, 0.45, 0.68, 0.9][p.bil]) n++;
      p.top += 3; p.ilk += n; p.adim = Math.min(ZIRVE, eski + (n === 3 ? 4 : n)); O.son = { n: p.adim - eski, tam: n === 3, eski: eski, l: q.l, b: 0 }; O.durum = "sonuc";
      ciz(); yurut(O.kim, eski, p.adim);
    }, 1700);
  }
  function siradaki() {
    O.sira++; O.kim = (O.kim + 1) % O.kisi.length; O.durum = "sira"; O.son = null;
    if (O.sira >= O.kisi.length) { O.sira = 0; O.tur++; turSonu(); if (O.kisi.some(function (p) { return p.adim >= ZIRVE; })) { O.durum = "bitti"; if (O.kisi.some(function (p) { return p.adim >= ZIRVE && !p.bil; })) { cal("zirve"); setTimeout(function () { senlik(12); }, 60); } return; } if (turKonu()) return; }
    if (O.kisi.length === 1) soruAc();
  }
  function yurut(i, a, b) {
    var h = hiz(a), son = O.son; if (b > a) cal("yuru", a, b - a);
    setTimeout(function () { if (!O || O.son !== son) return; if (b >= ZIRVE) { if (!O.kisi[i].bil) { cal("zirve"); senlik(6); } } else if (son.b) { cal("bolge", son.b); surpriz(i, b, son.b); } }, (b - a) * h + 120);
    var g = kutu.querySelector('[data-p="' + i + '"]'); if (!g || !g.animate || yavas || b <= a) return;
    var k = [], n = (b - a) * 8; for (var j = 0; j <= n; j++) { var u = a + j / 8, c = Math.floor(u), f = u - c, p = yer(i, c), q = yer(i, Math.min(b, c + 1)); k.push({ transform: "translate(" + (p.x + (q.x - p.x) * f) + "px," + (p.y + (q.y - p.y) * f - 15 * Math.sin(Math.PI * f)) + "px)" }); }
    g.animate(k, { duration: (b - a) * h, easing: "linear" });
  }

  // ⏱ Süreli yarış: her adımın süresi ayrı; dolarsa o adım basamak kazandırmaz ama soru sürer
  var bitis = 0, sonSn = 0;
  function sureKur() { bitis = O.sure ? Date.now() + O.sure * 1000 : 0; sonSn = 99; }
  setInterval(function () {
    if (!bitis || !O || O.durum !== "soru" || bekle) return; var k = Math.max(0, bitis - Date.now()), sn = Math.ceil(k / 1000), c = kutu.querySelector(".ly-sure");
    if (c) { c.firstChild.style.width = k / O.sure / 10 + "%"; c.lastChild.textContent = sn; c.classList.toggle("son", sn <= 5); }
    if (sn <= 5 && sn > 0 && sn < sonSn) { sonSn = sn; cal("say"); }
    if (!k) { bitis = 0; O.yan.push(-1); O.nd = "Süre doldu. Bu adım basamak kazandırmaz ama çözüme devam."; cal("yanlis"); ciz(); }
  }, 100);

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
  function yildizlar(i) { return "★★".slice(0, A.sev[i]) + "☆☆".slice(0, GEC - A.sev[i]); }
  function ayar() {
    var s = "", kayit = oku("oyun", null);
    for (var i = 0; i < A.n; i++) { var p = A.kisi[i]; s += '<div class="my-kisi" style="--r:' + RENK[p.renk] + '"><span>' + piyonSvg(p) + '</span><input id="my-ad' + i + '" maxlength="12" autocomplete="off" aria-label="' + (i + 1) + '. oyuncunun adı" placeholder="' + (i + 1) + '. oyuncu" value="' + esc(p.ad) + '">' + dugme("renk", "Renk", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun rengi, şu an " + RENK_AD[p.renk] + '"') + dugme("sekil", "Dağcı", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun dağcısı, şu an " + DAGCI[p.sekil][0] + '"') + "</div>"; }
    return '<div class="ky-ayar">' + (kayit ? dugme("surdur", "Yarım kalan oyuna devam et", "ky-basla") : "") +
      '<div><h2>Kaç kişi oynuyor?</h2><div class="ky-sec my-dort">' + [1, 2, 3, 4].map(function (n) { return dugme("n", n, "", ' data-n="' + n + '" aria-pressed="' + (A.n === n) + '"'); }).join("") + "</div>" + (A.n === 1 ? '<div class="ky-sec my-dort">' + ["Tek başına", "🤖 Kolay", "🤖 Orta", "🤖 Zor"].map(function (z, i) { return dugme("bil", z, "", ' data-n="' + i + '" aria-pressed="' + (A.bil === i) + '"'); }).join("") + '</div><p class="my-not">' + (A.bil ? "Bilgisayarla sırayla soru çözer, zirveye yarışırsın." : "İstersen bilgisayarla da yarışabilirsin.") + "</p>" : "") + "</div>" +
      "<div><h2>Adını yaz, dağcını seç</h2>" + s + "</div>" +
      '<div><h2>Mutlak Değer: 8 bölüm</h2><div class="ky-sec my-ikili">' + [[3, "📖 Adım adım"], [2, "🎯 Bölüm seç"]].map(function (z) { return dugme("zor", z[1], "", ' data-n="' + z[0] + '" aria-pressed="' + (A.zor === z[0]) + '"'); }).join("") + '</div><p class="my-not">' + (A.zor === 3 ? "Bölümler sırayla gelir. Her bölüm çözülmüş bir örnekle açılır, iki başarılı turda sonraki bölüme geçilir." : "Çalışmak istediğin bölümlere dokun, sorular onlardan karışık gelir.") + '</p><div class="ly-bolum">' + KONU.map(function (k, i) {
        var ic1 = "<b>" + (i + 1) + "</b><span>" + k[1] + "<small>" + esc(ORN[i]) + "</small></span><i>" + yildizlar(i) + "</i>";
        return A.zor === 3 ? "<div>" + ic1 + "</div>" : dugme("konu", ic1, "", ' data-n="' + i + '" aria-pressed="' + !!A.konu[i] + '"'); }).join("") + "</div>" + (A.zor === 3 && A.sev.some(Boolean) ? dugme("bastan", bastanSor ? "Emin misin? Bölümler 1'den başlasın" : "Bölümleri baştan başlat", "ky-az") : "") + "</div>" +
      '<div><h2>Süre</h2><div class="ky-sec my-dort">' + [[0, "Süresiz"], [60, "60 sn"], [30, "30 sn"]].map(function (z) { return dugme("sure", z[1], "", ' data-n="' + z[0] + '" aria-pressed="' + (A.sure === z[0]) + '"'); }).join("") + "</div>" + (A.sure ? '<p class="my-not">Her adım için ' + A.sure + " saniyen var.</p>" : "") + "</div>" +
      dugme("basla", "Tırmanışa başla", "ky-basla") + '<p class="my-not">Her soru 3 adım. İlk denemede bildiğin her adım 1 basamak, üçünü de bilirsen 1 basamak daha çıkarsın.</p></div>';
  }
  function alt() { return '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç", "ky-az") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Oyunu bitir", "ky-az") + "</div>"; }
  function soru() {
    var p = O.kisi[O.kim], q = O.q, no = bekle ? O.ad - 1 : O.ad, a = q.a[no], yan = O.yan.length && !bekle, res = a.o.some(function (o) { return o.c; }), uzun = a.o.some(function (o) { return typeof o === "string" && o.length > 9; }) || res;
    var ser = ""; for (var i = 0; i < 4; i++) ser += '<i class="' + (i < (O.kacan === 3 ? 4 : O.kacan) ? "d" : "") + (i === 3 ? " ek" : "") + '">' + (i === 3 ? "★" : "") + "</i>";
    return '<div class="ky-sahne my-sahne my-soru" style="--renk:' + KONU[q.k][2] + '"><div class="my-ust"><span class="my-kucuk">' + piyonSvg(p) + "</span><span>" + kim(p) + "<small>" + (q.k + 1) + ". " + KONU[q.k][1] + " · Adım " + (no + 1) + "/3</small></span>" + '<span class="my-serit" aria-label="Bu soruda ' + O.kacan + ' basamak kazandın">' + ser + '</span></div>' + (bitis ? '<div class="ly-sure"><span></span><b>' + O.sure + "</b></div>" : "") + '<div class="my-kart"><h2>' + q.b + "</h2>" + sahne(q, O.ad) +
      '<p class="my-adim" aria-live="polite"><span>' + (bekle && O.ad === 3 ? "🎉 " + esc(q.l) : bag(a.s)) + '</span></p><div class="my-sik' + (res ? " resim" : "") + (uzun ? " uzun" : "") + '">' + a.o.map(function (o, x) { var y = O.yan.indexOf(x) >= 0 && !(bekle && O.ok === x); return dugme("cevap", sik(o), bekle && O.ok === x ? "dogru" : y ? "yanlis" : "", ' data-n="' + x + '"' + (y || bekle ? " disabled" : "")); }).join("") + "</div>" +
      '<p class="my-ipucu" aria-live="polite">' + (yan ? (O.nd ? "<b>" + esc(O.nd) + "</b><br>" : "") + "💡 " + esc(a.i) : bekle ? (O.yan.length ? "Şimdi oldu!" : "Doğru! Bir basamak kazandın.") : "") + "</p></div>" + alt() + "</div>";
  }
  function bolumAd() { return "Bölüm " + (O.tk + 1) + "/8" + (O.zor === 3 ? " " + yildizlar(O.tk) : ""); }
  // Yalnız gösterim: matematik işaretleri satır sonunda kopmasın
  function bag(s) { return s.replace(/ ([−+=<>≤≥·]|&#60;|&#62;) /g, "\u00a0$1\u00a0"); }
  function sik(o) { return o.c ? svg(300, 84, dogruCiz(o.c, 300, 84), "Taralı sayı doğrusu") : bag(esc(o)); }
  function ornek() {   // 📖 yeni bölüm: bir örnek adım adım birlikte çözülür
    var q = O.q, a = O.ad ? q.a[O.ad - 1] : null, c = a && a.o[a.d];
    return '<div class="ky-sahne my-sahne my-soru my-ornek" style="--renk:' + KONU[q.k][2] + '"><div class="my-ust"><span class="my-kitap">📖</span><span><b>' + KONU[O.tk][1] + "</b><small>" + bolumAd() + '</small></span></div><div class="my-kart"><h2>' + q.b + "</h2>" + sahne(q, O.ad) +
      '<p class="my-adim" aria-live="polite"><span>' + (a ? bag(a.s) : ANLATIM[O.tk]) + "</span></p>" + (a ? '<div class="my-cevap' + (c.c ? " resim" : "") + '">' + sik(c) + '</div><p class="my-ipucu">💡 ' + esc(a.i) + (O.ad === 3 ? "<br><b>" + esc(q.l) + "</b>" : "") + "</p>" : "") + "</div>" + dugme("ileri", O.ad === 3 ? "Anladım, soruya geç!" : O.ad ? "Sonraki adım" : "Birlikte çözelim", "ky-basla") + (O.ad < 3 ? dugme("atla", "Örneği geç", "ky-az") : dugme("yeniornek", "Bir örnek daha", "ky-az")) + "</div>";
  }
  function oyun() {
    if (O.durum === "ornek") return ornek();
    var p = O.kisi[O.kim], u, s = O.son;
    if (O.durum === "soru") return soru();
    if (O.durum === "sira" && p.bil) u = "<h2>🤖 " + kim(p) + " çözüyor…</h2><p>" + KONU[O.tk][1] + " sorusunu düşünüyor.</p></div>";
    else if (O.durum === "sira") u = "<h2>Sıra: " + kim(p) + "</h2><p>" + KONU[O.tk][1] + " sorusu geliyor." + "<br>" + bolumAd() + "</p>" + kala(p) + "</div>" + dugme("soru", "Soruyu aç", "ky-basla") + (1 ? dugme("ornek", "📖 Önce örneğe bak", "ky-az") : "");
    else { var son = O.kisi[(O.kim + 1) % O.kisi.length], sonT = O.sira === O.kisi.length - 1 && O.kisi.some(function (x) { return x.adim >= ZIRVE; }); u = "<h2>" + (p.bil ? (p.adim >= ZIRVE ? "Bilgisayar zirveye ulaştı! 🚩" : s.tam ? "🤖 Hepsini bildi!" : s.n ? "🤖 Bilgisayar çıkıyor" : "🤖 Bu sefer bilemedi") : p.adim >= ZIRVE ? "Zirveye ulaştın! 🚩" : s.b ? VARIS[s.b] : s.tam ? "Hepsi doğru! 🌟" : s.n ? "Güzel, çıkıyorsun! 👏" : "Bir dahaki sefere! 💪") + "</h2><p>" + kim(p) + " " + (s.n ? s.n + " basamak çıktı" : "yerinde kaldı") + ". " + esc(s.l) + ".</p>" + kala(p) + "</div>" + dugme("devam", sonT ? "Sonucu gör" : O.kisi.length > 1 ? "Sıradaki: " + esc(son.ad) : "Sonraki soru", "ky-basla"); }
    return '<div class="ky-sahne my-sahne"><div class="ky-sonuc" aria-live="polite">' + u + yol(O.durum === "sira" ? O.kim : -1) + alt() + "</div>";
  }
  function bitti() {
    var en = Math.max.apply(0, O.kisi.map(function (p) { return p.adim; })), b = O.kisi.filter(function (p) { return p.adim === en; }), z = en >= ZIRVE;
    return '<div class="ky-sahne my-sahne"><div class="ky-sonuc" aria-live="polite"><h2>' + (!z ? "Oyun yarıda bitti" : "🏆 " + b.map(kim).join(" ve ") + (b.length > 1 ? " birlikte zirvede!" : " zirvede!")) + "</h2></div>" + yol(-1) + '<div class="ky-liste">' + O.kisi.slice().sort(function (a, c) { return c.adim - a.adim; }).map(function (p) { return "<div><b>" + esc(p.ad) + "</b><span>" + p.adim + ". basamak · " + p.top + " adımın " + p.ilk + " tanesi ilk denemede</span></div>"; }).join("") + "</div>" + dugme("basla", "Bir daha oyna", "ky-basla") + dugme("ayar", "Oyuncuları ve bölümleri değiştir", "ky-az") + "</div>";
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
    n: function (b) { A.n = +b.dataset.n; }, bil: function (b) { A.bil = +b.dataset.n; }, renk: function (b) { degis(+b.dataset.i, "renk", RENK.length); }, sekil: function (b) { degis(+b.dataset.i, "sekil", DAGCI.length); },
    konu: function (b) { var i = +b.dataset.n; A.konu[i] = A.konu[i] ? 0 : 1; if (!A.konu.some(Boolean)) A.konu[i] = 1; }, zor: function (b) { A.zor = +b.dataset.n; }, sure: function (b) { A.sure = +b.dataset.n; },
    basla: function () { basla(); if (O.kisi.length === 1) { O.kim = 0; } cal("dogru", 5); }, surdur: function () { O = oku("oyun", null); if (O && O.durum === "soru") sureKur(); },
    ileri: function () { if (O.ad < 3) { O.ad++; cal("dogru", O.ad * 2); } else ornekBitti(); }, atla: ornekBitti, yeniornek: ornekAc, ornek: ornekAc, bastan: function () { if (bastanSor) { A.sev = KONU.map(function () { return 0; }); A.gor = KONU.map(function () { return -1; }); } bastanSor = !bastanSor; }, ayar: function () { O = null; },
    soru: soruAc, devam: siradaki, ses: function () { A.ses = !A.ses; }, bitir: function () { if (bitirSor) { O.durum = "bitti"; bitirSor = false; } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return; var is = b.dataset.is;
    if (is === "tam") return tamDegis();
    if (is === "cevap") return cevap(+b.dataset.n);
    if (bekle && is !== "ses") return;
    if (is !== "bitir") bitirSor = false; if (is !== "bastan") bastanSor = false;
    IS[is](b); yaz("ayar", A); if (/^(n|bil|renk|sekil|konu|zor|sure)$/.test(is)) cal("tik"); ciz();
    if (/^(basla|surdur|soru|devam|ayar|atla|ornek|yeniornek|ileri)$/.test(is) || (is === "bitir" && O.durum === "bitti")) basaDon();
    else { var y = kutu.querySelector('[data-is="' + is + '"]' + (b.dataset.i ? '[data-i="' + b.dataset.i + '"]' : b.dataset.n ? '[data-n="' + b.dataset.n + '"]' : "")); if (y) y.focus({ preventScroll: true }); }
  });
  kutu.addEventListener("input", function (e) { var m = /^my-ad(\d)$/.exec(e.target.id); if (m) { A.kisi[+m[1]].ad = e.target.value; yaz("ayar", A); } });
  window.KK_LY = { A: A, O: function () { return O; }, uret: uret, sahne: sahne, sik: sik };
  ciz();
})();
