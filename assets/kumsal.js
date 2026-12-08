// 🏖️ Kumsal Yarışı (08.12.2026): yukarıdan bakışlı kumsal yarışı; 3 rakip, 3 tur. Her turda bir soru; üç cevap yolun farklı yerlerine
// (farklı uzaklık ve şeritte) dağılmış renkli pullardır. Değilen ilk pul cevaptır: doğru → 4 sn turbo + 5 altın, yanlış → çarpma (yavaşlar, sarsılır).
// Altı pist, her biri bir konu; ilk üçe giren sonraki pisti açar. Yolda altın toplanır (kayıtta adı kabuk), altınla yeni renk açılır.
// Kod ve çizimler kendi yazımımız. Kayıt sadece cihazda: localStorage → kk-kumsal-v1 → { acik, yildiz: { pist: n }, sure: { pist: sn }, kabuk, renk, ses }
(function () {
  "use strict";
  var kok = document.getElementById("ks");
  if (!kok) return;
  var KAYIT = "kk-kumsal-v1", TUR = 3, YARI = 95, ARA = 10, VMAX = 231, DONUS = 2.7, KAPI = [0.6], CEVAP_F = [0.4, 0.58, 0.76], PUL = 32; // VMAX: 08.12.2026 kullanıcı: hepsi %30 yavaş (330 → 231)
  var AZ_HAREKET = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Sorular: cevaplar tam sayı, en çok 4 karakter ----
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function ebob(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function ekok(a, b) { return a / ebob(a, b) * b; }
  function us(n) { return String(n).split("").map(function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }).join(""); }
  function isaretli(b) { return b < 0 ? "− " + (-b) : "+ " + b; }
  function kx(k) { return (k === 1 ? "" : k) + "x"; }
  function kesir(a, b) { return '<span class="kesir"><span>' + a + '</span><span>' + b + '</span></span>'; }
  var EK = { 5: "'i", 10: "'u", 15: "'i", 20: "'si", 25: "'i", 30: "'u", 40: "'ı", 50: "'si", 60: "'ı", 75: "'i", 80: "'i", 90: "'ı" };
  function S(s, d, y) { return { s: s, d: d, y: y }; }
  function yuzdeSayi(p) { return ekok(100 / ebob(p, 100), 20) * rnd(1, 10); } // p yüzdesi tam sayı çıkan sayı
  var CIFT = [[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [9, 12], [10, 15], [12, 18], [4, 14], [6, 15], [8, 10], [12, 16], [14, 21], [4, 8], [5, 15], [10, 25], [15, 20]];
  var UCLU = [[2, 3, 4], [3, 4, 6], [2, 5, 6], [4, 6, 8], [2, 3, 5], [3, 5, 6], [2, 4, 5], [3, 6, 9]];
  var UCLU_B = [[12, 18, 24], [8, 12, 20], [6, 9, 15], [10, 20, 25], [12, 16, 20], [18, 24, 30], [14, 21, 28]];
  var KONU = {
    islem: [
      function () { var a = rnd(15, 89), b = rnd(7, 59), d = a + b; return S(a + " + " + b + " = ?", d, [d + 10, d - 10, d + 1, d - 1]); },
      function () { var a = rnd(40, 99), b = rnd(7, a - 12), d = a - b; return S(a + " − " + b + " = ?", d, [d + 10, d - 10, d + 1, d - 1]); },
      function () { var a = rnd(3, 12), b = rnd(3, 12), d = a * b; return S(a + " · " + b + " = ?", d, [d + a, d - b, d + 10, a + b]); },
      function () { var b = rnd(3, 12), q = rnd(3, 12); return S(b * q + " ÷ " + b + " = ?", q, [q + 1, q - 1, q + 2, b]); },
      function () { var a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = a + b * c; return S(a + " + " + b + " · " + c + " = ?", d, [(a + b) * c, d + 1, d - 1, a * b + c]); },
      function () { var a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = (a + b) * c; return S("(" + a + " + " + b + ") · " + c + " = ?", d, [a + b * c, d + c, d - c]); },
      function () { var a = rnd(3, 9), b = rnd(3, 9), c = rnd(2, 15), d = a * b - c; return S(a + " · " + b + " − " + c + " = ?", d, [d + 2, d - 2, d + 10, a * b + c]); },
      function () { var b = rnd(2, 9), q = rnd(2, 9), c = rnd(5, 40), d = c + q; return S(c + " + " + b * q + " ÷ " + b + " = ?", d, [Math.round((c + b * q) / b), d + 1, d - 1, d + b]); }
    ],
    ebob: [
      function () { var p = rs(CIFT), e = ekok(p[0], p[1]); return S("EKOK(" + p[0] + ", " + p[1] + ") = ?", e, [p[0] * p[1], ebob(p[0], p[1]), e * 2, e / 2]); },
      function () { var p = rs(CIFT), g = ebob(p[0], p[1]); return S("EBOB(" + p[0] + ", " + p[1] + ") = ?", g, [1, g * 2, ekok(p[0], p[1]), p[1] - p[0]]); },
      function () { var p = rs(CIFT), e = ekok(p[0], p[1]); return S(p[0] + " ve " + p[1] + " ile bölünebilen en küçük pozitif sayı?", e, [p[0] * p[1], ebob(p[0], p[1]), e * 2]); },
      function () { var p = rs(CIFT), g = ebob(p[0], p[1]); return S(p[0] + " ve " + p[1] + " sayılarını bölen en büyük sayı?", g, [1, g * 2, p[0], ekok(p[0], p[1])]); },
      function () { var t = rs(UCLU), e = ekok(ekok(t[0], t[1]), t[2]); return S("EKOK(" + t.join(", ") + ") = ?", e, [t[0] * t[1] * t[2], e * 2, e / 2, t[2] * 2]); },
      function () { var t = rs(UCLU_B), g = ebob(ebob(t[0], t[1]), t[2]); return S("EBOB(" + t.join(", ") + ") = ?", g, [1, g * 2, t[0] / 2, ebob(t[0], t[1])]); },
      function () { var a = rnd(4, 12), b = a + 1; return rs([S("EBOB(" + a + ", " + b + ") = ?", 1, [a, b, 2]), S("EKOK(" + a + ", " + b + ") = ?", a * b, [a + b, a * b / 2, a * b - 1])]); }
    ],
    yuzde: [
      function () { var p = rs([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90]), n = yuzdeSayi(p), v = n * p / 100; return S(n + " sayısının %" + p + EK[p] + " = ?", v, [v * 2, v + 10, n - v, v + 5]); },
      function () { var p = rs([10, 20, 25, 50]), n = yuzdeSayi(p), v = n * p / 100; return S(n + " sayısının %" + p + " fazlası = ?", n + v, [v, n - v, n + v + 10, n + p]); },
      function () { var p = rs([10, 20, 25, 50]), n = yuzdeSayi(p), v = n * p / 100; return S(n + " sayısının %" + p + " eksiği = ?", n - v, [v, n + v, n - p]); },
      function () { var p = rs([10, 20, 25, 50, 75]), n = yuzdeSayi(p), v = n * p / 100; return S("%" + p + EK[p] + " " + v + " olan sayı kaçtır?", n, [v * 2, n * 2, n - v, n + v]); },
      function () {
        for (var k = 0; k < 30; k++) {
          var b = rs([20, 25, 40, 50, 200]), p = rs([10, 20, 25, 40, 50, 60, 75, 80]), a = b * p / 100;
          if (a === Math.round(a)) return S(a + " sayısı " + b + " sayısının yüzde kaçıdır?", p, [100 - p, p + 10, a]);
        }
        return S("10 sayısı 50 sayısının yüzde kaçıdır?", 20, [10, 50, 5]);
      }
    ],
    us: [
      function () { var t = rs([2, 2, 3, 4, 5, 10]), u = t === 2 ? rnd(3, 7) : t === 3 ? rnd(2, 4) : rnd(2, 3), v = Math.pow(t, u); return S(t + us(u) + " = ?", v, [t * u, Math.pow(t, u - 1), v + t, Math.pow(u, t)]); },
      function () { var t = rnd(2, 4), u = t === 2 ? rnd(2, 5) : rs([2, 3]), v = Math.pow(-t, u); return rs([S("(−" + t + ")" + us(u) + " = ?", v, [-v, -t * u, t * u]), S("−" + t + us(u) + " = ?", -Math.pow(t, u), [Math.pow(t, u), -t * u, t * u])]); },
      function () { var a = rs([3, 7, 12, 125]); return rs([S(a + "⁰ = ?", 1, [0, a, -1]), S("(−" + a + ")⁰ = ?", 1, [0, -1, -a]), S("−" + a + "⁰ = ?", -1, [1, 0, -a])]); },
      function () {
        var t = rs([2, 3, 5, 7]), a = rnd(2, 6), b = rnd(2, 6);
        return rs([S(t + us(a) + " · " + t + us(b) + " = " + t + "ⁿ ise n = ?", a + b, [a * b, a + b + 1, Math.abs(a - b)]),
          S(t + us(a + b) + " ÷ " + t + us(b) + " = " + t + "ⁿ ise n = ?", a, [a + 2 * b, (a + b) * b, a + 1]),
          S("(" + t + us(a) + ")" + us(b) + " = " + t + "ⁿ ise n = ?", a * b, [a + b, a * b + 1, Math.pow(a, b)])]);
      },
      function () { var n = rnd(2, 15); return S("√" + n * n + " = ?", n, [n * n / 2, n + 1, n - 1, 2 * n]); },
      function () { var a = rs([2, 3, 5, 6, 7, 10, 11]); return S("√" + a + " · √" + a + " = ?", a, [a * a, 2 * a, a + 1]); },
      function () { var m = rs([2, 3, 5]), k = rnd(2, 6); return S("√" + k * k * m + " = a√" + m + " ise a = ?", k, [k * k, k * m, k + 1]); },
      function () { var p = rs([[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [2, 32], [6, 24]]), d = Math.round(Math.sqrt(p[0] * p[1])); return S("√" + p[0] + " · √" + p[1] + " = ?", d, [p[0] + p[1], d * 2, d + 1]); }
    ],
    denklem: [
      function () { var x = rnd(2, 30), a = rnd(3, 20); return rs([S("x + " + a + " = " + (x + a) + " ise x = ?", x, [x + 2 * a, x + 1, a]), S("x − " + a + " = " + x + " ise x = ?", x + a, [x - a, x, x + a + 1])]); },
      function () { var x = rnd(2, 12), a = rnd(2, 9); return rs([S(a + "x = " + a * x + " ise x = ?", x, [a * x - a, x + a, a * a * x]), S(kesir("x", a) + " = " + x + " ise x = ?", a * x, [x, a + x, a * x + a])]); },
      function () { var a = rnd(2, 6), x = rnd(-5, 9), b = rnd(-9, 9) || 4, c = a * x + b; return S(a + "x " + isaretli(b) + " = " + sy(c) + " ise x = ?", x, [-x, x + 1, x - 1, c - b]); },
      function () { var a = rnd(2, 5), x = rnd(-3, 8), b = rnd(1, 6), c = a * (x + b); return S(a + "(x + " + b + ") = " + sy(c) + " ise x = ?", x, [x + b, x - 1, -x, x + 2]); },
      function () { var x = rnd(-4, 9), c = rnd(1, 4), a = c + rnd(1, 4), b = rnd(-8, 8) || 3, d = (a - c) * x + b; return S(kx(a) + " " + isaretli(b) + " = " + kx(c) + (d ? " " + isaretli(d) : "") + " ise x = ?", x, [-x, x + 1, x - 1, d - b + 1]); }
    ]
  };
  var KONU_ADLARI = ["islem", "ebob", "yuzde", "us", "denklem"];
  function tamam(n) { return typeof n === "number" && isFinite(n) && Math.round(n) === n && sy(n).length <= 4; }
  function yeniSoru(konu) {
    for (var deneme = 0; deneme < 50; deneme++) {
      var q = rs(KONU[konu === "karisik" ? rs(KONU_ADLARI) : konu])();
      if (!tamam(q.d)) continue;
      var sec = [q.d], gor = {}; gor[q.d] = 1;
      q.y.slice().sort(function () { return Math.random() - 0.5; }).forEach(function (x) { if (sec.length < 3 && tamam(x) && !gor[x]) { gor[x] = 1; sec.push(x); } });
      for (var e = 1; sec.length < 3; e++) { var z = q.d + (e % 2 ? 1 : -1) * Math.ceil(e / 2) * (e > 2 ? 2 : 1); if (tamam(z) && !gor[z]) { gor[z] = 1; sec.push(z); } }
      sec.sort(function () { return Math.random() - 0.5; });
      q.sec = sec; q.dk = sec.indexOf(q.d);
      return q;
    }
  }

  // ---- Pistler, rakipler, renkler ----
  // Pist çizgisi: r(θ) = R · (1 + Σ a · sin(kθ + φ)), x ve y ayrı esnetilir (kendini kesmez).
  var PISTLER = [
    { id: "kabuk", ad: "Kabuk Koyu", ikon: "🐚", konu: "islem", konuAd: "Dört işlem", R: 1300, sx: 1.25, sy: 0.85, h: [[2, 0.12, 0.5], [3, 0.06, 1.3]], ai: 1.0, dp: 0.45, kum: "#f3e0b0", yol: "#c9a06a" },
    { id: "liman", ad: "Liman Yolu", ikon: "⚓", konu: "ebob", konuAd: "EKOK – EBOB", R: 1380, sx: 1.2, sy: 0.9, h: [[2, 0.1, 2.1], [3, 0.1, 0.4]], ai: 1.0, dp: 0.5, kum: "#f1dca6", yol: "#bf9663" },
    { id: "palmiye", ad: "Palmiye Sahili", ikon: "🌴", konu: "yuzde", konuAd: "Yüzde", R: 1450, sx: 1.3, sy: 0.85, h: [[2, 0.08, 1], [3, 0.12, 2.5], [4, 0.04, 0.2]], ai: 1.01, dp: 0.55, kum: "#f4e2b4", yol: "#c49a62" },
    { id: "fener", ad: "Fener Burnu", ikon: "🗼", konu: "us", konuAd: "Üslü ve köklü sayılar", R: 1450, sx: 1.15, sy: 1.0, h: [[3, 0.13, 0.7], [5, 0.035, 1.9]], ai: 1.01, dp: 0.6, kum: "#ecd6a0", yol: "#b78d5b" },
    { id: "lagun", ad: "Yengeç Lagünü", ikon: "🦀", konu: "denklem", konuAd: "Denklemler", R: 1520, sx: 1.25, sy: 0.9, h: [[2, 0.12, 2.6], [4, 0.07, 0.9], [5, 0.025, 0.3]], ai: 1.02, dp: 0.65, kum: "#efdaa4", yol: "#bb9160" },
    { id: "firtina", ad: "Fırtına Koyu", ikon: "⛈️", konu: "karisik", konuAd: "Bütün konular karışık", R: 1600, sx: 1.2, sy: 0.95, h: [[3, 0.12, 1.6], [4, 0.06, 0.2], [6, 0.02, 2.2]], ai: 1.02, dp: 0.7, kum: "#d9c594", yol: "#a88257", firtina: true }
  ];
  var RAKIP = [{ ad: "🐬 Yunus", renk: "#2f6fd6" }, { ad: "🐙 Ahtapot", renk: "#8a4fc9" }, { ad: "🦀 Yengeç", renk: "#e0612e" }];
  var RENKLER = [{ id: "sari", ad: "Sarı", r: "#f2c230", k: 0 }, { id: "kirmizi", ad: "Kırmızı", r: "#e04848", k: 40 }, { id: "turkuaz", ad: "Turkuaz", r: "#1fb5ad", k: 100 }, { id: "pembe", ad: "Pembe", r: "#ec6aa8", k: 200 }];
  var SERIT_RENK = ["#2f6fd6", "#e07a2e", "#8a4fc9"];

  // ---- Kayıt ----
  function oku() {
    var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; }
    k.acik = k.acik || 0; k.yildiz = k.yildiz || {}; k.sure = k.sure || {}; k.kabuk = k.kabuk || 0;
    if (!k.renk) k.renk = "sari"; if (k.ses === undefined) k.ses = true;
    return k;
  }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }
  var SAYILDI = {};
  function say(yol, b) { if (SAYILDI[yol]) return; SAYILDI[yol] = 1; if (window.KK_SAY) window.KK_SAY(yol, b); }
  function renkBul(id) { for (var i = 0; i < RENKLER.length; i++) if (RENKLER[i].id === id && K.kabuk >= RENKLER[i].k) return RENKLER[i].r; return RENKLER[0].r; }

  // ---- Ses (Web Audio; dosya yok) ----
  var ses = null;
  function ton(c, fr, bas, sure, tip, sid) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(fr, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(sid || 0.2, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    kabuk: function (c) { ton(c, 1760, 0, 0.07, "triangle", 0.08); ton(c, 2637, 0.04, 0.12, "sine", 0.06); },
    dogru: function (c) { ton(c, 784, 0, 0.16, "triangle", 0.22); ton(c, 1175, 0.09, 0.28, "triangle", 0.2); ton(c, 2349, 0.12, 0.2, "sine", 0.04); },
    yanlis: function (c) {
      var t0 = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(190, t0); o.frequency.exponentialRampToValueAtTime(55, t0 + 0.28);
      f.type = "lowpass"; f.frequency.setValueAtTime(900, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
      o.connect(f); f.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.35);
    },
    turbo: function (c) { var t0 = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(180, t0); o.frequency.exponentialRampToValueAtTime(720, t0 + 0.45); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5); o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.55); },
    bip: function (c) { ton(c, 660, 0, 0.18, "square", 0.07); },
    basla: function (c) { ton(c, 1320, 0, 0.4, "square", 0.08); },
    tur: function (c) { ton(c, 988, 0, 0.12, "triangle", 0.15); ton(c, 1319, 0.1, 0.2, "triangle", 0.15); },
    bitis: function (c) { [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); }); [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); }); }
  };
  var motor = null;
  function sesAc() { if (!K.ses) return; try { if (!ses) ses = new (window.AudioContext || window.webkitAudioContext)(); if (ses.state === "suspended") ses.resume(); } catch (e) {} }
  function motorAyar() { // motor uğultusu: hızla yükselir, turboda tizleşir
    if (!K.ses || !O || !ses) { motorDur(); return; }
    try {
      if (!motor) { var o = ses.createOscillator(), f = ses.createBiquadFilter(), g = ses.createGain(); o.type = "sawtooth"; f.type = "lowpass"; f.frequency.value = 600; g.gain.value = 0.0001; o.connect(f); f.connect(g); g.connect(ses.destination); o.start(); motor = { o: o, g: g }; }
      var t = ses.currentTime, akar = O.mod === "yaris" || O.mod === "sayim";
      motor.o.frequency.setTargetAtTime(52 + O.oy.v * 0.3 + (O.oy.turbo > 0 ? 45 : 0), t, 0.08);
      motor.g.gain.setTargetAtTime(akar ? 0.05 : 0.0001, t, 0.1);
    } catch (e) {}
  }
  function motorDur() { if (motor) { try { motor.g.gain.value = 0.0001; motor.o.stop(); } catch (e) {} motor = null; } }
  function cal(ad) {
    if (!K.ses) return;
    try { if (!ses) ses = new (window.AudioContext || window.webkitAudioContext)(); if (ses.state === "suspended") ses.resume(); SESLER[ad](ses); } catch (e) {}
  }
  function yildizYagmuru(metin) {
    if (!AZ_HAREKET) {
      var kat = document.createElement("div"); kat.className = "karsila-yildizlar"; kat.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 34; i++) {
        var y = document.createElement("span"); y.textContent = i % 3 ? "✦" : "⭐";
        y.style.left = (3 + Math.random() * 94) + "%"; y.style.top = (15 + Math.random() * 65) + "%";
        y.style.fontSize = (12 + Math.random() * 20) + "px"; y.style.animationDelay = (Math.random() * 0.7) + "s";
        y.style.setProperty("--dx", (Math.random() * 100 - 50) + "px"); kat.appendChild(y);
      }
      document.body.appendChild(kat); setTimeout(function () { kat.remove(); }, 2200);
    }
    var yazi = document.createElement("div"); yazi.className = "karsila-yazi"; yazi.setAttribute("role", "status"); yazi.textContent = metin;
    document.body.appendChild(yazi);
    setTimeout(function () { yazi.classList.add("gorun"); }, AZ_HAREKET ? 0 : 300);
    setTimeout(function () { yazi.classList.remove("gorun"); }, 3300);
    setTimeout(function () { yazi.remove(); }, 3900);
  }

  // ---- Pist kurulumu ----
  var pist = null;
  function tohumlu(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function pistKur(P, pi) {
    var n = 900, ham = [], i;
    for (i = 0; i < n; i++) {
      var t = i / n * 2 * Math.PI, r = 1;
      P.h.forEach(function (h) { r += h[1] * Math.sin(h[0] * t + h[2]); });
      ham.push([Math.cos(t) * P.R * P.sx * r, Math.sin(t) * P.R * P.sy * r]);
    }
    var top = 0, L = [0];
    for (i = 1; i <= n; i++) { var a = ham[i - 1], b = ham[i % n]; top += Math.hypot(b[0] - a[0], b[1] - a[1]); L.push(top); }
    var M = Math.round(top / ARA), p = [], j = 0;
    for (i = 0; i < M; i++) {
      var s = i * top / M; while (L[j + 1] < s) j++;
      var A = ham[j], B = ham[(j + 1) % n], u = (s - L[j]) / (L[j + 1] - L[j]);
      p.push({ x: A[0] + (B[0] - A[0]) * u, y: A[1] + (B[1] - A[1]) * u });
    }
    for (i = 0; i < M; i++) {
      var on = p[(i + 1) % M], ar = p[(i + M - 1) % M], tx = on.x - ar.x, ty = on.y - ar.y, l = Math.hypot(tx, ty);
      p[i].tx = tx / l; p[i].ty = ty / l; p[i].nx = ty / l; p[i].ny = -tx / l; p[i].a = Math.atan2(ty, tx);
    }
    for (i = 0; i < M; i++) { var d = Math.abs(aci(p[(i + 3) % M].a - p[(i + M - 3) % M].a)); p[i].r = d > 1e-4 ? 6 * ARA / d : 1e5; }
    var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    p.forEach(function (q) { minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y); });
    var yol = new Path2D(); p.forEach(function (q, k) { if (k) yol.lineTo(q.x, q.y); else yol.moveTo(q.x, q.y); }); yol.closePath();
    var R = { p: p, M: M, yol: yol, minX: minX, maxX: maxX, minY: minY, maxY: maxY, deniz: maxX + 330, susler: [], kabuklar: [], kapilar: KAPI.map(function (f) { return Math.round(f * M); }) };
    // süsler: palmiye, şemsiye, havlu, taş (yoldan uzakta, her pistte aynı yerde)
    var rn = tohumlu(9001 + pi * 77);
    for (var k = 0; k < 500 && R.susler.length < 190; k++) {
      var x = minX - 500 + rn() * (R.deniz - minX + 420), y = minY - 500 + rn() * (maxY - minY + 1000), yakin = false;
      for (i = 0; i < M; i += 3) if ((p[i].x - x) * (p[i].x - x) + (p[i].y - y) * (p[i].y - y) < (YARI + 70) * (YARI + 70)) { yakin = true; break; }
      if (!yakin) R.susler.push({ x: x, y: y, t: rn() < 0.45 ? 0 : rn() < 0.5 ? 1 : rn() < 0.6 ? 2 : 3, a: rn() * 6.28, s: 0.8 + rn() * 0.5, r: Math.floor(rn() * 4) });
    }
    // altınlar: cevap pullarından ve başlangıçtan uzakta küçük gruplar
    for (i = 40; i < M - 20; i += 26 + Math.floor(rn() * 16)) {
      if (CEVAP_F.some(function (f) { return Math.abs(f * M - i) < 16; })) continue;
      var lat = (rn() * 2 - 1) * (YARI - 22);
      for (var e = 0; e < 3; e++) { var q = p[(i + e * 3) % M]; R.kabuklar.push({ x: q.x + q.nx * lat, y: q.y + q.ny * lat, al: -1 }); }
    }
    return R;
  }
  function aci(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }
  function enYakin(c, genis) {
    var p = pist.p, M = pist.M, en = 1e18, ei = c.i, bas = genis ? 0 : c.i - 15, son = genis ? M : c.i + 35;
    for (var k = bas; k < son; k++) { var q = p[(k + M) % M], d = (q.x - c.x) * (q.x - c.x) + (q.y - c.y) * (q.y - c.y); if (d < en) { en = d; ei = (k + M) % M; } }
    return ei;
  }

  // ---- Arabalar ----
  function arabaYap(ad, renk, i, lat, ai, hiz, dp) {
    var q = pist.p[i];
    return { ad: ad, renk: renk, x: q.x + q.nx * lat, y: q.y + q.ny * lat, a: q.a, v: 0, i: i, tur: 0, kapi: 0, ai: ai, hiz: hiz, dp: dp, turbo: 0, yavas: 0, serit: lat, seritH: lat, seritZ: 1 + Math.random() * 2, bitti: 0, toz: 0 };
  }
  function ilerleme(c) { return c.tur * pist.M + c.i; }
  function kapiYeri(c) { return (Math.floor(c.kapi / KAPI.length) + 1) * pist.M + pist.kapilar[c.kapi % KAPI.length]; }
  function lateral(c) { var q = pist.p[c.i]; return (c.x - q.x) * q.nx + (c.y - q.y) * q.ny; }
  function aiKarar(c, dt) {
    var p = pist.p, M = pist.M;
    c.seritZ -= dt;
    if (c.seritZ <= 0 && !c.robot) { c.seritH = rs([-45, 0, 45]); c.seritZ = 2 + Math.random() * 3; }
    c.serit += (c.seritH - c.serit) * Math.min(1, dt * 1.6);
    var bak = 6 + Math.round(c.v * 0.22 / ARA), h = p[(c.i + bak) % M], tx = h.x + h.nx * c.serit, ty = h.y + h.ny * c.serit;
    var yon = Math.max(-1, Math.min(1, aci(Math.atan2(ty - c.y, tx - c.x) - c.a) * 4));
    var rmin = 1e9; for (var k = 2; k < 30; k += 3) rmin = Math.min(rmin, p[(c.i + k) % M].r);
    return { yon: yon, fren: c.v > rmin * DONUS * 0.92 };
  }
  function sur(c, dt, yon, fren, hizK) {
    var lat = lateral(c), disari = Math.abs(lat) > YARI;
    var vmax = VMAX * c.hiz * hizK * (c.turbo > 0 ? 1.45 : 1) * (c.yavas > 0 ? 0.45 : 1) * (disari ? 0.55 : 1);
    if (fren) c.v -= 520 * dt;
    else if (c.v < vmax) c.v = Math.min(vmax, c.v + (c.turbo > 0 ? 380 : 200) * dt);
    if (c.v > vmax) c.v = Math.max(vmax, c.v - (disari || c.yavas > 0 ? 560 : 300) * dt);
    if (c.v < 0) c.v = 0;
    c.a += DONUS * Math.min(1, c.v / 140) * yon * dt;
    c.x += Math.cos(c.a) * c.v * dt; c.y += Math.sin(c.a) * c.v * dt;
    var i0 = c.i; c.i = enYakin(c);
    if (i0 > pist.M * 0.75 && c.i < pist.M * 0.25) c.tur++;
    else if (i0 < pist.M * 0.25 && c.i > pist.M * 0.75) c.tur--;
    lat = lateral(c);
    var sinir = YARI + 120;
    if (Math.abs(lat) > sinir) { var q = pist.p[c.i], f = Math.abs(lat) - sinir, sg = lat > 0 ? 1 : -1; c.x -= q.nx * f * sg; c.y -= q.ny * f * sg; c.v *= 0.97; }
    if (c.turbo > 0) c.turbo -= dt;
    if (c.yavas > 0) c.yavas -= dt;
    return Math.abs(lat) > YARI;
  }

  // ---- Oyun ----
  var O = null, raf = 0, sonZ = 0, TUS = { sol: false, sag: false, fren: false };
  function yarisBasla(pi) {
    var P = PISTLER[pi];
    pist = pistKur(P, pi);
    var M = pist.M, slot = [[M - 6, 38], [M - 6, -38], [M - 14, 38], [M - 14, -38]];
    O = { P: P, pi: pi, mod: "sayim", sayim: 3.5, son: 4, t: 0, arabalar: [], dogru: 0, yanlis: 0, kabuk: 0, biten: 0, parca: [], bilgi: null, bilgiZ: 0, yagmur: [] };
    RAKIP.forEach(function (r, k) { O.arabalar.push(arabaYap(r.ad, r.renk, slot[k][0], slot[k][1], true, P.ai - k * 0.025, P.dp - k * 0.05)); });
    O.oy = arabaYap("Sen", renkBul(K.renk), slot[3][0], slot[3][1], false, 1, 0);
    O.oy.robot = !!window.KK_KUMSAL_ROBOT;
    O.arabalar.push(O.oy);
    O.camX = O.oy.x; O.camY = O.oy.y; O.camA = O.oy.a;
    O.sk = 0; O.sars = 0; O.soru = soruKur(0);
    say("olay/kumsal/basla-" + P.id, "Kumsal Yarışı");
    ekranOyun(); soruYaz();
    sonZ = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(kare);
  }
  function kare(t) {
    if (!O || O.mod === "bitti") return;
    var dt = Math.min(0.05, (t - sonZ) / 1000); sonZ = t;
    if (O.mod === "sayim" || O.mod === "yaris") guncelle(dt);
    motorAyar(); ciz();
    raf = requestAnimationFrame(kare);
  }
  function guncelle(dt) {
    if (O.mod === "sayim") {
      O.sayim -= dt; var s = Math.ceil(O.sayim - 0.5);
      if (s < O.son && s >= 1) { O.son = s; cal("bip"); }
      if (O.sayim <= 0.5) { O.mod = "yaris"; cal("basla"); }
      kamera(dt); return;
    }
    O.t += dt;
    var adim = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / adim, oy = O.oy;
    for (var s2 = 0; s2 < adim && O.mod === "yaris"; s2++) {
      O.arabalar.forEach(function (c) {
        var yon, fren, hizK = 1;
        if (c.ai || c.robot) {
          if (c.robot) robotSerit(c);
          var k = aiKarar(c, h); yon = k.yon; fren = k.fren;
          if (c.ai) { var d = (ilerleme(c) - ilerleme(oy)) / pist.M; hizK = 1 - Math.max(0, Math.min(0.5, d)) * 0.08 + Math.max(0, Math.min(0.5, -d)) * 0.1; }
        } else { yon = (TUS.sag ? 1 : 0) - (TUS.sol ? 1 : 0); fren = TUS.fren; }
        var disari = sur(c, h, yon, fren, hizK);
        if (disari && c.v > 90) c.toz += h;
        if (c.ai) kapiKontrol(c); else pulKontrol(c);
        if (c.tur > TUR && !c.bitti) { c.bitti = ++O.biten; if (c === oy) bitir(); }
      });
      carpisma();
    }
    // kabuklar
    pist.kabuklar.forEach(function (k) {
      if (k.al === oy.tur) return;
      if ((k.x - oy.x) * (k.x - oy.x) + (k.y - oy.y) * (k.y - oy.y) < 26 * 26) { k.al = oy.tur; O.kabuk++; cal("kabuk"); }
    });
    // tur sesi
    if (oy.tur !== O.sonTur) { if (O.sonTur && oy.tur > O.sonTur && oy.tur <= TUR) { cal("tur"); mesaj(oy.tur === TUR ? "🏁 Son tur!" : "Tur " + oy.tur + " / " + TUR); } O.sonTur = oy.tur; }
    if (O.sars > 0) O.sars -= dt;
    if (O.bilgiZ > 0) { O.bilgiZ -= dt; if (O.bilgiZ <= 0) { O.bilgi = null; soruYaz(); } }
    parcaGuncelle(dt);
    kamera(dt);
    hudYaz();
  }
  function kamera(dt) {
    var oy = O.oy, k = Math.min(1, dt * 5);
    O.camX = oy.x + Math.cos(oy.a) * 70; O.camY = oy.y + Math.sin(oy.a) * 70;
    O.camA += aci(oy.a - O.camA) * k;
  }
  function soruKur(k) { // k. soru (k + 1). turda: üç cevap pulu farklı uzaklıkta ve farklı şeritte
    var q = yeniSoru(O.P.konu), M = pist.M, yer = karistir([0, 1, 2]), lat = karistir([-58, 0, 58]);
    q.pul = q.sec.map(function (v, j) {
      var g = Math.round(CEVAP_F[yer[j]] * M), pp = pist.p[g];
      return { j: j, i: (k + 1) * M + g, x: pp.x + pp.nx * lat[j], y: pp.y + pp.ny * lat[j], lat: lat[j] };
    });
    q.son = Math.max.apply(null, q.pul.map(function (u) { return u.i; }));
    return q;
  }
  function karistir(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function robotSerit(c) { // deneme sürücüsü: sıradaki pul doğruysa (ya da istenirse yanlışsa) üstüne gider, değilse kaçar
    var q = O.soru, il = ilerleme(c); c.seritH = 0;
    if (!q) return;
    var m = window.KK_KUMSAL_ROBOT;
    if (q.rh === undefined) q.rh = m === "yanlis" || (m === "yarim" && Math.random() < 0.5) ? (q.dk + 1) % 3 : q.dk;
    var on = q.pul.filter(function (u) { return u.i > il - 2 && u.i - il < 60; }).sort(function (a, b) { return a.i - b.i; })[0];
    if (!on) return;
    c.seritH = on.j === q.rh ? on.lat : Math.max(-78, Math.min(78, on.lat >= 0 ? on.lat - 88 : on.lat + 88));
  }
  function kapiKontrol(c) { // rakipler: turda bir kez, pistin %60'ında şansa göre turbo ya da ıslak kum
    if (c.kapi >= TUR * KAPI.length || ilerleme(c) < kapiYeri(c)) return;
    c.kapi++;
    if (Math.random() < c.dp) c.turbo = 3; else c.yavas = 1.4;
  }
  function pulKontrol(c) { // değilen ilk pul cevaptır; hiçbirine değmeden geçilirse soru kaçar
    var q = O.soru; if (!q) return;
    var il = ilerleme(c), r2 = (PUL + 10) * (PUL + 10), sonuc = 0, u;
    for (var k = 0; k < 3; k++) { u = q.pul[k]; if (Math.abs(il - u.i) < 10 && (c.x - u.x) * (c.x - u.x) + (c.y - u.y) * (c.y - u.y) < r2) { sonuc = u.j === q.dk ? 1 : -1; break; } }
    if (!sonuc && il > q.son + 6) sonuc = 2;
    if (!sonuc) return;
    var dogrusu = "Doğrusu: <b>" + sy(q.d) + "</b> <small>(" + q.s + ")</small>";
    if (sonuc === 1) {
      O.dogru++; O.kabuk += 5; c.turbo = 4; c.yavas = 0; cal("dogru"); setTimeout(function () { cal("turbo"); }, 150);
      sicrat(u.x, u.y, 22, "#ffd23f"); O.bilgi = { ok: true, m: "✓ Doğru! 🚀 Turbo · +5 <i class=ks-altin></i>" };
    } else if (sonuc === -1) { // çarpma
      O.yanlis++; c.yavas = 2; c.turbo = 0; c.v *= 0.4; O.sars = 0.45; cal("yanlis");
      sicrat(u.x, u.y, 22, SERIT_RENK[u.j]); sicrat(c.x, c.y, 14, "rgba(214,190,140,.9)");
      O.bilgi = { ok: false, m: "💥 Yanlış! " + dogrusu };
    } else { O.yanlis++; cal("yanlis"); O.bilgi = { ok: false, m: "Cevaba değmedin. " + dogrusu }; }
    O.bilgiZ = 2;
    O.sk++; O.soru = O.sk < TUR ? soruKur(O.sk) : null;
    soruYaz();
  }
  function carpisma() {
    var l = O.arabalar;
    for (var i = 0; i < l.length; i++) for (var j = i + 1; j < l.length; j++) {
      var a = l[i], b = l[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d < 28 && d > 0.01) { var f = (28 - d) / 2, ux = dx / d, uy = dy / d; a.x -= ux * f; a.y -= uy * f; b.x += ux * f; b.y += uy * f; var arka = ilerleme(a) < ilerleme(b) ? a : b; arka.v *= 0.985; }
    }
  }
  function sira() { var oy = O.oy, n = 1; O.arabalar.forEach(function (c) { if (c !== oy && ((c.bitti && (!oy.bitti || c.bitti < oy.bitti)) || (!c.bitti && !oy.bitti && ilerleme(c) > ilerleme(oy)))) n++; }); return n; }
  function sicrat(x, y, n, renk) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, v = 40 + Math.random() * 120; O.parca.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0.6 + Math.random() * 0.4, r: 2 + Math.random() * 3, renk: renk }); } }
  function parcaGuncelle(dt) {
    O.arabalar.forEach(function (c) {
      if (c.toz > 0.03) { c.toz = 0; O.parca.push({ x: c.x - Math.cos(c.a) * 16, y: c.y - Math.sin(c.a) * 16, vx: -Math.cos(c.a) * 30 + (Math.random() - 0.5) * 40, vy: -Math.sin(c.a) * 30 + (Math.random() - 0.5) * 40, t: 0.7, r: 4 + Math.random() * 4, renk: "rgba(214,190,140,.7)" }); }
      if (c.turbo > 0 && Math.random() < 0.7) O.parca.push({ x: c.x - Math.cos(c.a) * 18, y: c.y - Math.sin(c.a) * 18, vx: -Math.cos(c.a) * 120, vy: -Math.sin(c.a) * 120, t: 0.25, r: 3 + Math.random() * 3, renk: Math.random() < 0.5 ? "#ffb020" : "#ff6a2a" });
    });
    O.parca = O.parca.filter(function (q) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.94; q.vy *= 0.94; return q.t > 0; });
    if (O.parca.length > 220) O.parca.splice(0, O.parca.length - 220);
  }
  var mesajZ = null;
  function mesaj(m) {
    var el = kok.querySelector(".rl-mesaj"); if (!el) return;
    el.innerHTML = m; el.classList.add("gorun");
    clearTimeout(mesajZ); mesajZ = setTimeout(function () { el.classList.remove("gorun"); }, 1600);
  }
  function sureYaz(s) { var m = Math.floor(s / 60), x = Math.floor(s % 60), o = Math.floor((s * 10) % 10); return m + ":" + (x < 10 ? "0" : "") + x + "," + o; }

  function bitir() {
    O.mod = "bitti"; cancelAnimationFrame(raf); TUS.sol = TUS.sag = TUS.fren = false; motorDur(); ciz();
    var yer = O.oy.bitti, P = O.P, yildiz = Math.max(0, 4 - yer), sure = Math.round(O.t * 10) / 10;
    var eskiY = K.yildiz[P.id] || 0, eskiS = K.sure[P.id], rekor = yer <= 3 && (!eskiS || sure < eskiS), acildi = false;
    if (yildiz > eskiY) K.yildiz[P.id] = yildiz;
    if (rekor) K.sure[P.id] = sure;
    var eskiKabuk = K.kabuk; K.kabuk += O.kabuk;
    if (yer <= 3 && O.pi + 1 < PISTLER.length && K.acik < O.pi + 1) { K.acik = O.pi + 1; acildi = true; }
    yaz();
    var yeniRenk = RENKLER.filter(function (r) { return r.k > eskiKabuk && r.k <= K.kabuk; })[0];
    cal(yer <= 3 ? "bitis" : "yanlis");
    if (yer === 1) setTimeout(function () { yildizYagmuru("🏆 Birinci oldun! Harikasın!"); }, 300);
    var el = kok.querySelector(".rl-soru"), sonraki = O.pi + 1 < PISTLER.length && K.acik >= O.pi + 1;
    el.innerHTML = '<div class="rl-soru-kutu ' + (yer <= 3 ? "benzin" : "bitti") + '"><div class="rl-soru-ust">' + ["", "🏆 Birinci oldun!", "🥈 İkinci oldun!", "🥉 Üçüncü oldun!", "🏁 Dördüncü oldun."][yer] + '</div>' +
      '<div class="ks-yildiz ks-buyuk">' + "★".repeat(yildiz) + "☆".repeat(3 - yildiz) + '</div>' +
      '<div class="rl-sonuc"><span>⏱ <b>' + sureYaz(sure) + '</b></span><span>✓ <b>' + O.dogru + ' / ' + (O.dogru + O.yanlis) + '</b></span><span><i class=ks-altin></i> <b>+' + O.kabuk + '</b></span></div>' +
      '<p>' + (acildi ? "🔓 Yeni pist açıldı: <b>" + PISTLER[O.pi + 1].ikon + " " + PISTLER[O.pi + 1].ad + "</b>!" : yer > 3 ? "Sonraki pist için ilk üçe girmelisin. Doğru cevaplar turbo verir!" : rekor && eskiS ? "⏱ Bu pistte yeni rekor!" : "") +
      (yeniRenk ? " 🎨 Yeni renk açıldı: <b>" + yeniRenk.ad + "</b>" : "") + '</p>' +
      '<div class="rl-dugmeler"><button type="button" class="btn birincil" data-yaris="' + O.pi + '">🔁 Tekrar</button>' +
      (sonraki ? '<button type="button" class="btn birincil" data-yaris="' + (O.pi + 1) + '">➡️ Sonraki pist</button>' : "") +
      '<button type="button" class="btn" data-pistler>🏖️ Pistler</button></div></div>';
    el.hidden = false; kok.querySelector(".rl-alan").classList.add("soruda");
    var b = el.querySelector(".btn"); if (b) b.focus({ preventScroll: true });
    say("olay/kumsal/bitti-" + P.id + "-" + yer, "Kumsal Yarışı bitti");
  }

  // ---- Ekranlar ----
  function soruYaz() {
    var el = kok.querySelector(".ks-soru"); if (!el) return;
    if (O.bilgi) { el.className = "ks-soru " + (O.bilgi.ok ? "dogru" : "yanlis"); el.innerHTML = '<span class="ks-soru-metin">' + O.bilgi.m + '</span>'; return; }
    var q = O.soru;
    if (!q) { el.className = "ks-soru"; el.innerHTML = '<span class="ks-soru-metin">🏁 Sorular bitti, bitiş çizgisine koş!</span>'; return; }
    el.className = "ks-soru";
    el.innerHTML = '<span class="ks-soru-metin">' + q.s + '</span><span class="ks-cipler">' + q.sec.map(function (v, k) { return '<span class="ks-cip ks-c' + k + '">' + sy(v) + '</span>'; }).join("") + '</span>';
  }
  function ekranOyun() {
    kok.innerHTML = '<div class="rl-hud ks-hud"><span class="ks-sira">🏁 4 / 4</span><span class="ks-tur">Tur 1 / ' + TUR + '</span><span class="ks-sure">⏱ 0:00,0</span><span class="ks-kabuk"><i class=ks-altin></i> 0</span>' +
      '<button type="button" class="rl-ikon" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button><button type="button" class="rl-ikon" data-pistler aria-label="Pistlere dön">🏖️</button></div>' +
      '<div class="ks-soru" aria-live="polite"></div>' +
      '<div class="rl-alan ks-alan"><canvas class="rl-tuval" aria-label="Yarış pisti"></canvas><div class="rl-mesaj" role="status"></div><div class="rl-soru" hidden></div>' +
      '<button type="button" class="rl-pedal ks-sol" data-pedal="sol" aria-label="Sola dön">◀</button>' +
      '<button type="button" class="rl-pedal ks-fren" data-pedal="fren" aria-label="Fren">■<small>Fren</small></button>' +
      '<button type="button" class="rl-pedal ks-sag" data-pedal="sag" aria-label="Sağa dön">▶</button></div>' +
      '<p class="rl-not">Araba kendisi gaza basar. Yön: ← → (ya da A, D) · Fren: ↓ ya da boşluk; telefonda alttaki düğmeler. ' +
      'Soru üstteki çubukta; üç cevap yolun farklı yerlerinde renkli pullardır. Doğru cevabın üstünden geç: 🚀 turbo ve +5 <i class=ks-altin></i>. Yanlış cevaba çarparsan yavaşlarsın; yanlışlardan kaç! İlk değdiğin pul cevabın sayılır. 3 tur sonunda ilk üçe girersen sonraki pist açılır.</p>';
    boyutla(); hudYaz();
    var ust = kok.getBoundingClientRect().top;
    if (ust < 0 || ust > 140) kok.scrollIntoView({ behavior: AZ_HAREKET ? "auto" : "smooth", block: "start" });
  }
  function hudYaz() {
    if (!O) return;
    var e = kok.querySelector(".ks-sira"); if (!e) return;
    e.textContent = "🏁 " + sira() + " / 4";
    kok.querySelector(".ks-tur").textContent = "Tur " + Math.max(1, Math.min(TUR, O.oy.tur)) + " / " + TUR;
    kok.querySelector(".ks-sure").textContent = "⏱ " + sureYaz(O.t);
    kok.querySelector(".ks-kabuk").innerHTML = "<i class=ks-altin></i> " + O.kabuk;
  }
  function pistlerCiz() {
    cancelAnimationFrame(raf); O = null; TUS.sol = TUS.sag = TUS.fren = false; motorDur();
    var toplam = 0; PISTLER.forEach(function (P) { toplam += K.yildiz[P.id] || 0; });
    kok.innerHTML = '<div class="rl-garaj-ust"><h2>🏖️ Pistler</h2><span class="rl-servet"><i class=ks-altin></i> ' + K.kabuk + '</span><span class="rl-rekor">★ ' + toplam + ' / ' + PISTLER.length * 3 + '</span>' +
      '<button type="button" class="rl-ikon" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button></div>' +
      '<div class="ks-pistler">' + PISTLER.map(function (P, i) {
        var acik = i <= K.acik, y = K.yildiz[P.id] || 0;
        return '<button type="button" class="ks-pist" data-yaris="' + i + '"' + (acik ? "" : " disabled") + '><span class="ks-pist-ikon">' + (acik ? P.ikon : "🔒") + '</span><b>' + (i + 1) + '. ' + P.ad + '</b>' +
          '<small>' + P.konuAd + '</small><span class="ks-yildiz">' + "★".repeat(y) + "☆".repeat(3 - y) + '</span>' +
          '<small>' + (acik ? (K.sure[P.id] ? "⏱ En iyi: " + sureYaz(K.sure[P.id]) : "Yarışa başla →") : "Önceki pistte ilk üçe gir") + '</small></button>';
      }).join("") + '</div>' +
      '<h3>Arabanın rengi</h3><div class="ks-renkler">' + RENKLER.map(function (r) {
        var acik = K.kabuk >= r.k;
        return '<button type="button" class="ks-renk' + (K.renk === r.id && acik ? " secili" : "") + '" data-renk="' + r.id + '"' + (acik ? "" : " disabled") + '><i style="background:' + r.r + '"></i>' + r.ad + (acik ? "" : " · <i class=ks-altin></i> " + r.k) + '</button>';
      }).join("") + '</div>' +
      '<p class="rl-not">Rakiplerin: ' + RAKIP.map(function (r) { return r.ad; }).join(", ") + '. Yoldaki altınları topla; altın biriktikçe yeni renkler açılır. Kayıt yok; ilerlemen sadece bu cihazda saklanır. ' +
      '<button type="button" class="rl-link" data-sifirla>↺ Baştan başla</button></p>';
  }

  // ---- Çizim ----
  var tuval = null, cx = null, W = 0, H = 0, SC = 1, DPR = 1;
  function boyutla() {
    tuval = kok.querySelector(".rl-tuval"); if (!tuval) return;
    cx = tuval.getContext("2d");
    var w = tuval.parentNode.clientWidth || 600, h = Math.round(w < 560 ? Math.min(540, w * 1.3) : Math.min(470, Math.max(300, w * 0.62)));
    DPR = window.devicePixelRatio || 1;
    W = w; H = h; tuval.style.width = w + "px"; tuval.style.height = h + "px"; tuval.width = w * DPR; tuval.height = h * DPR;
    SC = Math.max(0.6, Math.min(1.1, w / 560));
    if (O) ciz();
  }
  function scr(x, y) {
    var dx = x - O.camX, dy = y - O.camY, r = -O.camA - Math.PI / 2, cs = Math.cos(r), sn = Math.sin(r);
    return [W / 2 + (dx * cs - dy * sn) * SC, H * 0.56 + (dx * sn + dy * cs) * SC];
  }
  function kutu(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  function buggy(c, a) {
    c.save(); c.translate(a.x, a.y); c.rotate(a.a);
    if (a.yavas > 0) c.rotate(Math.sin(performance.now() / 40) * 0.12);
    c.fillStyle = "rgba(0,0,0,.2)"; kutu(c, -16, -9, 36, 24, 7); c.fill();
    c.fillStyle = "#222"; [[-10, -12], [-10, 12], [10, -12], [10, 12]].forEach(function (t) { kutu(c, t[0] - 6, t[1] - 3.5, 12, 7, 2); c.fill(); });
    c.fillStyle = a.renk; kutu(c, -16, -9, 33, 18, 6); c.fill();
    c.fillStyle = "rgba(0,0,0,.18)"; kutu(c, 7, -7, 10, 14, 4); c.fill();
    c.fillStyle = "rgba(255,255,255,.35)"; kutu(c, -14, -7, 6, 14, 3); c.fill();
    c.strokeStyle = "#333"; c.lineWidth = 2.5; c.strokeRect(-9, -7.5, 9, 15);
    c.fillStyle = "#fafafa"; c.beginPath(); c.arc(-3, 0, 4.8, 0, 7); c.fill();
    c.fillStyle = "#333"; c.beginPath(); c.arc(-1.5, 0, 4.8, -0.9, 0.9); c.fill();
    c.fillStyle = "#ffe28a"; c.fillRect(15, -7, 2.5, 3); c.fillRect(15, 4, 2.5, 3);
    c.restore();
  }
  function sus(c, s, z) {
    c.save(); c.translate(s.x, s.y); c.rotate(s.a); c.scale(s.s, s.s);
    if (s.t === 0) { // palmiye
      c.fillStyle = "rgba(0,0,0,.13)"; c.beginPath(); c.ellipse(14, 10, 34, 22, 0, 0, 7); c.fill();
      for (var i = 0; i < 7; i++) { c.save(); c.rotate(i * 0.9 + Math.sin(z + s.x) * 0.04); c.fillStyle = i % 2 ? "#3f9a3a" : "#56b347"; c.beginPath(); c.ellipse(18, 0, 20, 6.5, 0, 0, 7); c.fill(); c.restore(); }
      c.fillStyle = "#8a6438"; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill();
    } else if (s.t === 1) { // şemsiye
      var renk = [["#e04848", "#fff"], ["#2f6fd6", "#fff"], ["#f2c230", "#e07a2e"], ["#1fb5ad", "#fff"]][s.r];
      c.fillStyle = "rgba(0,0,0,.13)"; c.beginPath(); c.arc(8, 8, 24, 0, 7); c.fill();
      for (i = 0; i < 8; i++) { c.fillStyle = renk[i % 2]; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 24, i * 0.785, (i + 1) * 0.785); c.fill(); }
      c.fillStyle = "#555"; c.beginPath(); c.arc(0, 0, 2.5, 0, 7); c.fill();
    } else if (s.t === 2) { // havlu
      var hr = ["#e04848", "#2f6fd6", "#8a4fc9", "#1fb5ad"][s.r];
      c.fillStyle = "#fff"; c.fillRect(-11, -20, 22, 40); c.fillStyle = hr; for (i = 0; i < 4; i++) c.fillRect(-11, -20 + i * 10, 22, 5);
    } else { // taş
      c.fillStyle = "#9a948a"; c.beginPath(); c.ellipse(0, 0, 18, 12, 0, 0, 7); c.fill(); c.fillStyle = "#b5afa4"; c.beginPath(); c.ellipse(-4, -3, 9, 5, 0, 0, 7); c.fill();
    }
    c.restore();
  }
  function ciz() {
    if (!cx || !O) return;
    var c = cx, P = O.P, p = pist.p, M = pist.M, z = performance.now() / 1000, oy = O.oy;
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    c.fillStyle = P.kum; c.fillRect(0, 0, W, H);
    c.save();
    var sr = O.sars > 0 ? O.sars * 22 : 0;
    c.translate(W / 2 + (Math.random() - 0.5) * sr, H * 0.56 + (Math.random() - 0.5) * sr); c.scale(SC, SC); c.rotate(-O.camA - Math.PI / 2); c.translate(-O.camX, -O.camY);
    var gorus = (Math.hypot(W, H) / SC) * 0.75 + 60;
    function gorunur(x, y, pay) { return Math.abs(x - O.camX) < gorus + pay && Math.abs(y - O.camY) < gorus + pay; }
    // deniz
    var dx = pist.deniz, y0 = pist.minY - 3000, y1 = pist.maxY + 3000;
    c.fillStyle = "#3d9fd0"; c.fillRect(dx + 30, y0, 6000, y1 - y0);
    c.beginPath(); c.moveTo(dx + 6000, y0);
    for (var yy = y0; yy <= y1; yy += 60) c.lineTo(dx + Math.sin(yy / 90 + z * 1.4) * 14 + 10, yy);
    c.lineTo(dx + 6000, y1); c.closePath(); c.fillStyle = "#62b8de"; c.fill();
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 6; c.beginPath();
    for (yy = y0; yy <= y1; yy += 60) { var xx = dx + Math.sin(yy / 90 + z * 1.4) * 14 + 10; if (yy === y0) c.moveTo(xx, yy); else c.lineTo(xx, yy); }
    c.stroke();
    // yol: kenar şeridi (beyaz-kırmızı), yol, orta çizgi
    c.lineJoin = "round";
    c.strokeStyle = "#fff"; c.lineWidth = YARI * 2 + 18; c.stroke(pist.yol);
    c.setLineDash([30, 30]); c.strokeStyle = "#d64545"; c.stroke(pist.yol); c.setLineDash([]);
    c.strokeStyle = P.yol; c.lineWidth = YARI * 2; c.stroke(pist.yol);
    c.setLineDash([24, 30]); c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 3; c.stroke(pist.yol); c.setLineDash([]);
    // başlangıç çizgisi
    var q0 = p[0];
    c.save(); c.translate(q0.x, q0.y); c.rotate(q0.a);
    for (var r = 0; r < 2; r++) for (var k = 0; k < 10; k++) { c.fillStyle = (r + k) % 2 ? "#222" : "#fff"; c.fillRect(-8 + r * 8, -YARI + k * YARI / 5, 8, YARI / 5); }
    c.restore();
    // cevap pulları: yerde renkli daireler
    var pullar = O.soru ? O.soru.pul : [];
    pullar.forEach(function (u) {
      if (!gorunur(u.x, u.y, 60)) return;
      var nb = 1 + Math.sin(z * 5 + u.j) * 0.06;
      c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.arc(u.x + 4, u.y + 4, PUL * nb, 0, 7); c.fill();
      c.fillStyle = SERIT_RENK[u.j]; c.beginPath(); c.arc(u.x, u.y, PUL * nb, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 5; c.stroke();
    });
    // süsler
    pist.susler.forEach(function (s) { if (gorunur(s.x, s.y, 60)) sus(c, s, z); });
    // kabuklar
    pist.kabuklar.forEach(function (k) {
      if (k.al === oy.tur || !gorunur(k.x, k.y, 20)) return;
      var en = Math.abs(Math.cos(z * 3 + k.x * 0.01)) * 0.75 + 0.25; // dönen altın
      c.save(); c.translate(k.x, k.y); c.scale(en, 1);
      c.fillStyle = "#c98a00"; c.beginPath(); c.arc(1.5, 1.5, 11, 0, 7); c.fill();
      c.fillStyle = "#ffd21f"; c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill();
      c.strokeStyle = "#fff3a8"; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.stroke();
      c.restore();
    });
    // parçacıklar
    O.parca.forEach(function (q) { c.globalAlpha = Math.min(1, q.t * 2); c.fillStyle = q.renk; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 7); c.fill(); });
    c.globalAlpha = 1;
    // arabalar
    O.arabalar.forEach(function (a) { if (a !== oy) buggy(c, a); }); buggy(c, oy);
    c.restore();
    // ekran yazıları: pulların üstündeki cevaplar
    if (pullar.length) {
      var fs = Math.max(13, Math.min(20, PUL * SC * 0.75));
      c.font = "800 " + Math.round(fs) + "px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      pullar.forEach(function (u) {
        var P2 = scr(u.x, u.y);
        if (P2[0] < -40 || P2[0] > W + 40 || P2[1] < -30 || P2[1] > H + 30) return;
        var t = sy(O.soru.sec[u.j]), tw = Math.max(c.measureText(t).width + 12, fs * 1.8);
        c.fillStyle = SERIT_RENK[u.j]; kutu(c, P2[0] - tw / 2, P2[1] - fs * 0.75, tw, fs * 1.5, 6); c.fill();
        c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke();
        c.fillStyle = "#fff"; c.fillText(t, P2[0], P2[1] + 1);
      });
    }
    // rakip adları
    c.font = "700 11px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    O.arabalar.forEach(function (a) {
      if (a === oy) return; var P3 = scr(a.x, a.y); if (P3[0] < -30 || P3[0] > W + 30 || P3[1] < -30 || P3[1] > H + 30) return;
      var tw = c.measureText(a.ad).width + 10; c.fillStyle = "rgba(20,24,32,.6)"; kutu(c, P3[0] - tw / 2, P3[1] - 30, tw, 16, 8); c.fill(); c.fillStyle = "#fff"; c.fillText(a.ad, P3[0], P3[1] - 22);
    });
    // fırtına
    if (P.firtina) {
      c.fillStyle = "rgba(25,35,60,.2)"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(220,235,255,.45)"; c.lineWidth = 1.2; c.beginPath();
      for (var i = 0; i < 70; i++) { var rx = (i * 137.5 + z * 300 * (1 + i % 3)) % (W + 40) - 20, ry = (i * 89.3 + z * 900) % (H + 40) - 20; c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 14); }
      c.stroke();
    }
    miniHarita(c);
    if (O.mod === "sayim" || O.t < 0.8) {
      var n = O.mod === "sayim" ? Math.ceil(O.sayim - 0.5) : 0, yazi = n >= 1 ? String(n) : "Başla!";
      c.font = "900 " + Math.round(Math.min(W, H) * 0.22) + "px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.lineWidth = 8; c.strokeStyle = "rgba(20,24,32,.7)"; c.strokeText(yazi, W / 2, H * 0.38); c.fillStyle = n >= 1 ? "#fff" : "#ffd75e"; c.fillText(yazi, W / 2, H * 0.38);
    }
  }
  function miniHarita(c) {
    var b = Math.min(96, W * 0.24), gx = pist.maxX - pist.minX, gy = pist.maxY - pist.minY, k = b / Math.max(gx, gy), ox = 8, oy2 = 8;
    c.fillStyle = "rgba(255,255,255,.55)"; kutu(c, ox - 4, oy2 - 4, gx * k + 8, gy * k + 8, 8); c.fill();
    c.strokeStyle = "rgba(90,70,40,.8)"; c.lineWidth = 3; c.beginPath();
    for (var i = 0; i < pist.M; i += 6) { var q = pist.p[i], x = ox + (q.x - pist.minX) * k, y = oy2 + (q.y - pist.minY) * k; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.closePath(); c.stroke();
    O.arabalar.forEach(function (a) { if (a === O.oy) return; c.fillStyle = a.renk; c.beginPath(); c.arc(ox + (a.x - pist.minX) * k, oy2 + (a.y - pist.minY) * k, 3, 0, 7); c.fill(); });
    c.fillStyle = O.oy.renk; c.strokeStyle = "#222"; c.lineWidth = 1.5; c.beginPath(); c.arc(ox + (O.oy.x - pist.minX) * k, oy2 + (O.oy.y - pist.minY) * k, 4.5, 0, 7); c.fill(); c.stroke();
  }

  // ---- Kontroller ----
  var SOL = { ArrowLeft: 1, a: 1, A: 1 }, SAG = { ArrowRight: 1, d: 1, D: 1 }, FREN = { ArrowDown: 1, s: 1, S: 1, " ": 1 };
  document.addEventListener("keydown", function (e) {
    if (!O || (O.mod !== "yaris" && O.mod !== "sayim")) return;
    if (SOL[e.key]) { e.preventDefault(); TUS.sol = true; } else if (SAG[e.key]) { e.preventDefault(); TUS.sag = true; } else if (FREN[e.key]) { e.preventDefault(); TUS.fren = true; } else if (e.key === "ArrowUp") e.preventDefault();
  });
  document.addEventListener("keyup", function (e) { if (SOL[e.key]) TUS.sol = false; if (SAG[e.key]) TUS.sag = false; if (FREN[e.key]) TUS.fren = false; });
  kok.addEventListener("pointerdown", function (e) {
    var p = e.target.closest("[data-pedal]"); if (!p || !O) return;
    e.preventDefault(); TUS[p.getAttribute("data-pedal")] = true; p.classList.add("basili");
    try { p.setPointerCapture(e.pointerId); } catch (x) {}
    if (K.ses && !ses) { try { ses = new (window.AudioContext || window.webkitAudioContext)(); } catch (x) {} }
  });
  function birak(e) { var p = e.target.closest && e.target.closest("[data-pedal]"); if (!p) return; TUS[p.getAttribute("data-pedal")] = false; p.classList.remove("basili"); }
  kok.addEventListener("pointerup", birak); kok.addEventListener("pointercancel", birak); kok.addEventListener("lostpointercapture", birak);
  kok.addEventListener("contextmenu", function (e) { if (e.target.closest("[data-pedal]")) e.preventDefault(); });
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-yaris")) { sesAc(); yarisBasla(+b.getAttribute("data-yaris")); return; }
    if (b.hasAttribute("data-pistler")) { pistlerCiz(); kok.scrollIntoView({ block: "start" }); return; }
    if (b.hasAttribute("data-devam")) { sesAc(); devam(); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; if (K.ses) sesAc(); else motorDur(); return; }
    if (b.hasAttribute("data-renk")) { K.renk = b.getAttribute("data-renk"); yaz(); pistlerCiz(); return; }
    if (b.hasAttribute("data-sifirla")) {
      if (confirm("Bütün pistlerin, yıldızların, altınların ve renklerin silinsin mi?")) { try { localStorage.removeItem(KAYIT); } catch (x) {} K = oku(); pistlerCiz(); }
    }
  });
  function durdur() {
    if (!O || (O.mod !== "yaris" && O.mod !== "sayim")) return;
    O.eskiMod = O.mod; O.mod = "durdu"; TUS.sol = TUS.sag = TUS.fren = false; motorAyar();
    var el = kok.querySelector(".rl-soru");
    el.innerHTML = '<div class="rl-soru-kutu"><div class="rl-soru-ust">⏸ Durdu</div><button type="button" class="btn birincil" data-devam>▶ Devam et</button></div>';
    el.hidden = false; kok.querySelector(".rl-alan").classList.add("soruda");
  }
  function devam() {
    if (!O || O.mod !== "durdu") return;
    O.mod = O.eskiMod; kok.querySelector(".rl-soru").hidden = true; kok.querySelector(".rl-alan").classList.remove("soruda"); sonZ = performance.now();
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) durdur(); });
  window.addEventListener("resize", function () { if (O) boyutla(); });
  window.addEventListener("blur", function () { TUS.sol = TUS.sag = TUS.fren = false; });

  pistlerCiz();
  window.KK_KUMSAL = { KONU: KONU, yeniSoru: yeniSoru, PISTLER: PISTLER, pistKur: pistKur, K: K, durum: function () { return { O: O, pist: pist }; }, basla: yarisBasla, adim: function (dt) { if (O && (O.mod === "yaris" || O.mod === "sayim")) guncelle(dt); } };
})();
