// 🐧 Kuzey'in Macerası (08.12.2026): platform oyunu. Penguen Kuzey koşar, zıplar, yıldız toplar, canavarların üstüne zıplar.
// Yolu kapatan kapının önünde üç kutu: soru üstteki çubukta, doğru cevabın kutusuna alttan vurunca kapı açılır; yanlışta bir can gider
// ve doğru kutu parlar. Beş dünya × 3 bölüm; her dünyanın 3. bölümünde dev (3 doğru cevapla yenilir). Bölümler tohumlu üretilir (her seferinde aynı).
// Kod ve çizimler kendi yazımımız. Kayıt sadece cihazda: localStorage → kk-penguen-v1 → { acik, yildiz: { "d-b": n }, ses }
(function () {
  "use strict";
  var kok = document.getElementById("pg");
  if (!kok) return;
  var KAYIT = "kk-penguen-v1", T = 32, SATIR = 14, G = 2000, ZIPLA = -680, HIZ = 200;
  var AZ_HAREKET = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Sorular: cevap sayı ya da kesir ([pay, payda]); kutuda en çok 5 karakter ----
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function ebob(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function sade(n, d) { var g = ebob(n, d); return [n / g, d / g]; }
  function isaretli(b) { return b < 0 ? "− " + (-b) : "+ " + b; }
  function lin(a, b) { return (a === 1 ? "" : a === -1 ? "−" : sy(a)) + "x" + (b ? " " + isaretli(b) : ""); }
  function kesir(a, b) { return '<span class="kesir"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function asal(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function S(s, d, y, secim) { return { s: s, d: d, y: y, secim: secim }; }
  var BOL_EK = { 2: "'ye", 3: "'e", 4: "'e", 5: "'e", 6: "'ya", 9: "'a", 10: "'a" };
  var PAY_EK = { 1: "'i", 2: "'si", 3: "'ü", 4: "'ü", 5: "'i", 6: "'sı", 7: "'si" };
  function bunlardan(n, kosul, a, b) { var l = [], d = 0; while (l.length < n && d++ < 300) { var x = rnd(a, b); if (kosul(x) && l.indexOf(x) < 0) l.push(x); } return l; }
  var KONU = {
    sayilar: [
      function () { var p = rs(bunlardan(1, asal, 11, 97)); return S("Hangisi asal sayıdır?", p, bunlardan(3, function (x) { return x % 2 && !asal(x) && x !== 1; }, 9, 99), true); },
      function () { var b = rs([2, 3, 4, 5, 6, 9, 10]), d = b * rnd(4, 25); return S("Hangisi " + b + BOL_EK[b] + " tam bölünür?", d, bunlardan(3, function (x) { return x % b; }, 20, 199), true); },
      function () { var c = Math.random() < 0.5; return S("Hangisi " + (c ? "çift" : "tek") + " sayıdır?", rs(bunlardan(1, function (x) { return (x % 2 === 0) === c; }, 21, 199)), bunlardan(3, function (x) { return (x % 2 === 0) !== c; }, 21, 199), true); },
      function () { var a = rs([1, 10, 20, 30, 40, 50]), b = a === 1 ? 10 : a + 10, n = 0; for (var x = a + 1; x < b; x++) if (asal(x)) n++; return S(a + " ile " + b + " arasında kaç asal sayı vardır?", n, [n + 1, n - 1, n + 2]); },
      function () { var n = rs([12, 18, 20, 28, 30, 42, 45, 50, 63, 66, 70, 75, 77, 91, 98]), en = 0, ku = 0; for (var p = 2; p <= n; p++) if (n % p === 0 && asal(p)) { en = p; if (!ku) ku = p; } return S(n + " sayısının en büyük asal böleni kaçtır?", en, [ku, n / 2, en + 2]); },
      function () { var a = rnd(20, 99), b = rnd(3, 9), k = a % b; return S(a + " sayısının " + b + " ile bölümünden kalan kaçtır?", k, [(k + 1) % b, Math.floor(a / b), (k + b - 1) % b]); },
      function () { var a = rnd(1, 8), x = rnd(1, 9), y = (18 - (x + a) % 9) % 9; return S("Üç basamaklı " + x + "a" + y + " sayısı 9" + BOL_EK[9] + " tam bölünüyorsa a kaçtır?", a, [a + 1, 9 - a, (a + 3) % 9 || 9]); }
    ],
    kesir: [
      function () { var b = rnd(5, 12), a = rnd(1, b - 2), c = rnd(1, b - a - 1); return S(kesir(a, b) + " + " + kesir(c, b) + " = ?", sade(a + c, b), [[a + c, 2 * b], [a * c, b], [a + c + 1, b]]); },
      function () { var p = rs([[2, 4], [2, 3], [3, 6], [4, 8], [2, 6], [3, 4], [2, 5]]), x = p[0], y = p[1]; return S(kesir(1, x) + " + " + kesir(1, y) + " = ?", sade(x + y, x * y), [[2, x + y], [1, x + y], [2, x * y]]); },
      function () { var a = rnd(1, 4), b = rnd(a + 1, 7), c = rnd(1, 4), d = rnd(c + 1, 7); return S(kesir(a, b) + " · " + kesir(c, d) + " = ?", sade(a * c, b * d), [[a + c, b + d], [a * d, b * c], [a * c + 1, b * d]]); },
      function () { var b = rs([3, 4, 5, 6, 8]), a = rnd(1, b - 1); while (ebob(a, b) > 1) a = rnd(1, b - 1); var n = b * rnd(2, 9), v = n * a / b; return S(n + " sayısının " + kesir(a, b) + PAY_EK[a] + " kaçtır?", v, [n / b, v + a, n - v]); },
      function () {
        var l = [], d = 0;
        while (l.length < 3 && d++ < 100) { var q = rnd(2, 9), p = rnd(1, q - 1), v = p / q; if (!l.some(function (z) { return Math.abs(z[0] / z[1] - v) < 1e-9; })) l.push([p, q]); }
        l.sort(function (u, w) { return w[0] / w[1] - u[0] / u[1]; });
        return S("Hangisi en büyüktür?", l[0], l.slice(1), true);
      },
      function () { var k = rnd(2, 6); return S("Hangi kesir 0,5'e eşittir?", [k, 2 * k], [[k, 2 * k + 1], [k + 1, 2 * k], [k - 1, 2 * k]], true); },
      function () { var o = rs([["0,5", 1, 2], ["0,25", 1, 4], ["0,75", 3, 4], ["0,2", 1, 5], ["0,4", 2, 5], ["0,6", 3, 5], ["0,8", 4, 5]]); return S(o[0] + " hangi kesre eşittir?", [o[1], o[2]], [[o[1] + 1, o[2]], [o[1], o[2] + 1], [o[2], o[1] + o[2]]]); },
      function () { var b = rnd(3, 9), a = rnd(1, b - 1), k = rnd(2, 6), r = sade(a, b); return S(kesir(a * k, b * k) + " kesrinin en sade hâli hangisidir?", r, [[r[0] + 1, r[1]], [r[0], r[1] + 1], [r[0] * 2, r[1] + 1]]); }
    ],
    oran: [
      function () { var q = rnd(3, 8), p = rnd(1, q - 1), k = rnd(2, 6); if (ebob(p, q) > 1) p = 1; var a = p * k, b = q * k; return S(kesir("a", "b") + " = " + kesir(p, q) + " ve a + b = " + (a + b) + " ise a kaçtır?", a, [b, a + k, p * q]); },
      function () { var q = rnd(3, 8), p = rnd(1, q - 1), k = rnd(2, 6); if (ebob(p, q) > 1) p = 1; var a = p * k, b = q * k; return S("a : b = " + p + " : " + q + " ve b − a = " + (b - a) + " ise a + b kaçtır?", a + b, [b - a, a + b + k, b]); },
      function () { var x1 = rnd(2, 6), k = rnd(2, 6), x2 = rnd(2, 9); if (x2 === x1) x2++; return S("x ile y doğru orantılı. x = " + x1 + " iken y = " + x1 * k + " ise x = " + x2 + " iken y kaçtır?", x2 * k, [x1 * k * x1 / x2, x2 + k, x1 * k + x2]); },
      function () { var P = rs([12, 24, 36, 48, 60]), bol = []; for (var i = 2; i < P; i++) if (P % i === 0) bol.push(i); var x1 = rs(bol), x2 = rs(bol); if (x1 === x2) x2 = bol[(bol.indexOf(x1) + 1) % bol.length]; return S("x ile y ters orantılı. x = " + x1 + " iken y = " + P / x1 + " ise x = " + x2 + " iken y kaçtır?", P / x2, [P / x1 * x2 / x1, P / x1 + x2, x2]); },
      function () { var P = rs([12, 18, 24, 30, 36, 48]), bol = []; for (var i = 2; i <= 12; i++) if (P % i === 0) bol.push(i); var n = rs(bol), m = rs(bol); if (m === n) m = bol[(bol.indexOf(n) + 1) % bol.length]; return S(n + " işçi bir işi " + P / n + " günde bitiriyor. Aynı hızda çalışan " + m + " işçi bu işi kaç günde bitirir?", P / m, [P / n * m / n, P / n + m - n, m]); },
      function () { var a = rnd(2, 6), f = rnd(2, 9), b = rnd(3, 12); if (b === a) b++; return S(a + " kalem " + a * f + " TL ise aynı kalemlerden " + b + " tanesi kaç TL'dir?", b * f, [a * f + b, b * a, b * f + f]); },
      function () { var k = rs([2, 3, 4, 5, 10, 20, 25]), c = rnd(3, 12); return S("Bir haritada 1 cm, " + k + " km'dir. Haritada " + c + " cm olan yol kaç km'dir?", c * k, [c + k, c * k / 10, c * k + k]); }
    ],
    mutlak: [
      function () { var a = rnd(2, 12), b = rnd(2, 12); return S("|−" + a + "| + |" + b + "| = ?", a + b, [b - a, -a - b, a * b]); },
      function () { var a = rnd(1, 9), b = a + rnd(2, 12); return S("|" + a + " − " + b + "| = ?", b - a, [a - b, a + b, b - a + 1]); },
      function () { var a = rnd(1, 6), b = rnd(2, 8), buyuk = Math.random() < 0.5; return S("|x − " + a + "| = " + b + " denkleminin " + (buyuk ? "büyük" : "küçük") + " kökü kaçtır?", buyuk ? a + b : a - b, buyuk ? [a - b, b, b - a] : [a + b, -b, b - a]); },
      function () { var n = rnd(2, 6); return S("|x| < " + n + " eşitsizliğini sağlayan kaç tam sayı vardır?", 2 * n - 1, [2 * n + 1, n, 2 * n]); },
      function () { var a = rnd(-3, 4), n = rnd(1, 5); return S("|x" + (a ? " " + isaretli(-a) : "") + "| ≤ " + n + " eşitsizliğini sağlayan kaç tam sayı vardır?", 2 * n + 1, [2 * n, 2 * n - 1, n]); },
      function () { var a = rnd(2, 9), b = a + rnd(2, 9); return S("x + " + a + " < " + b + " eşitsizliğini sağlayan en büyük tam sayı kaçtır?", b - a - 1, [b - a, b + a, b - a + 1]); },
      function () { var a = rnd(2, 5), c = rnd(1, 9), x0 = rnd(2, 8), d = a * x0 - c; return S(a + "x − " + c + " ≥ " + d + " eşitsizliğini sağlayan en küçük tam sayı kaçtır?", x0, [x0 + 1, x0 - 1, d]); },
      function () { var a = rnd(2, 5), k = rnd(2, 6); return S("−" + a + "x > " + a * k + " ise x'in alabileceği en büyük tam sayı kaçtır?", -k - 1, [-k, k, k + 1]); },
      function () { var n = rnd(3, 9); return rs([S("|x| = " + n + " denkleminin kaç çözümü vardır?", 2, [1, 0, n]), S("|x| = −" + n + " denkleminin kaç çözümü vardır?", 0, [1, 2, n])]); },
      function () { var a = rnd(-4, 0), b = rnd(1, 5); return S(sy(a) + " < x ≤ " + b + " eşitsizliğini sağlayan kaç tam sayı vardır?", b - a, [b - a + 1, b - a - 1, b]); }
    ],
    fonk: [
      function () { var a = rs([2, 3, 4, -2, -3]), b = rnd(-6, 6), k = rnd(-3, 5); return S("f(x) = " + lin(a, b) + " ise f(" + sy(k) + ") kaçtır?", a * k + b, [a * k - b, -(a * k + b), a + k + b]); },
      function () { var b = rnd(-5, 5), k = rnd(-4, 4) || 3; return S("f(x) = x²" + (b ? " " + isaretli(b) : "") + " ise f(" + sy(k) + ") kaçtır?", k * k + b, [-k * k + b, 2 * k + b, k * k - b]); },
      function () { var a = rnd(2, 5), b = rnd(-6, 6), t = rnd(-3, 6), c = a * t + b; return S("f(x) = " + lin(a, b) + " ve f(m) = " + sy(c) + " ise m kaçtır?", t, [a * c + b, t + 1, -t]); },
      function () { var a = rnd(2, 4), b = rnd(-5, 5), c = rnd(-4, 4) || 2, k = rnd(-2, 5); return S("f(x) = " + lin(a, b) + ", g(x) = x " + isaretli(c) + " ise f(g(" + sy(k) + ")) kaçtır?", a * (k + c) + b, [a * k + b + c, a * (k + c) - b, a * k + c]); },
      function () { var a = rnd(2, 5), b = rnd(-6, 6), t = rnd(-3, 6), c = a * t + b; return S("f(x) = " + lin(a, b) + " ise f<sup>−1</sup>(" + sy(c) + ") kaçtır?", t, [a * c + b, -t, t + 1]); },
      function () { var a = rnd(2, 4), b = rnd(1, 7), h = rnd(1, 3), k = rnd(h + 1, h + 5); return S("f(x + " + h + ") = " + lin(a, b) + " ise f(" + k + ") kaçtır?", a * (k - h) + b, [a * k + b, a * (k + h) + b, a * (k - h) - b]); }
    ]
  };
  function cevap(x) { return Array.isArray(x) ? { t: x[0] + "/" + x[1], v: x[0] / x[1], n: x[1] > 0 && x[0] > 0 && x[0] === Math.round(x[0]) && x[1] === Math.round(x[1]) } : { t: sy(x), v: x, n: typeof x === "number" && isFinite(x) && x === Math.round(x) }; }
  function yeniSoru(konu) {
    for (var deneme = 0; deneme < 60; deneme++) {
      var q = rs(KONU[konu])(), d = cevap(q.d);
      if (!d.n || d.t.length > 5) continue;
      var sec = [d];
      q.y.slice().sort(function () { return Math.random() - 0.5; }).forEach(function (x) {
        var c = cevap(x);
        if (sec.length < 3 && c.n && c.t.length <= 5 && !sec.some(function (s) { return Math.abs(s.v - c.v) < 1e-9 || s.t === c.t; })) sec.push(c);
      });
      if (sec.length < 3 && q.secim) continue; // seçmeli sorularda uydurma şık olmaz
      for (var e = 1; sec.length < 3 && typeof q.d === "number"; e++) { var z = cevap(q.d + (e % 2 ? 1 : -1) * Math.ceil(e / 2)); if (z.t.length <= 5 && !sec.some(function (s) { return s.v === z.v; })) sec.push(z); }
      if (sec.length < 3) continue;
      sec.sort(function () { return Math.random() - 0.5; });
      q.sec = sec; q.dk = sec.indexOf(d); q.dt = d.t;
      return q;
    }
  }

  // ---- Dünyalar ----
  var DUNYA = [
    { ad: "Sayı Ormanı", ikon: "🌲", konu: "sayilar", konuAd: "Asal sayılar, bölünebilme, tek–çift", gok: ["#8fd0f5", "#e3f4fd"], tepe: "#9fd18a", zemin: "#8a5a33", cim: "#4caf50", dusman: "#b0532c", dev: "Bölen Dev" },
    { ad: "Kesir Pastanesi", ikon: "🍰", konu: "kesir", konuAd: "Kesirler", gok: ["#f8c9dc", "#fff0f6"], tepe: "#f3a6c3", zemin: "#b07a54", cim: "#fff3f8", dusman: "#8a4fc9", dev: "Kesir Ejderi" },
    { ad: "Oran Kalesi", ikon: "🏰", konu: "oran", konuAd: "Oran ve orantı", gok: ["#a9bfd8", "#e8eef5"], tepe: "#9aa7b5", zemin: "#6f6a64", cim: "#a39d94", dusman: "#3d6fa8", dev: "Oran Golemi" },
    { ad: "Uzaklık Vadisi", ikon: "🌙", konu: "mutlak", konuAd: "Mutlak değer ve eşitsizlikler", gok: ["#2a2f5a", "#5a5f9a"], tepe: "#3c4177", zemin: "#4a3d6a", cim: "#7d6bc4", dusman: "#e0a52e", dev: "Uzaklık Hayaleti", gece: true },
    { ad: "Fonksiyon Yanardağı", ikon: "🌋", konu: "fonk", konuAd: "Fonksiyonlar", gok: ["#f3a27a", "#ffe0c8"], tepe: "#a45a3a", zemin: "#5a3226", cim: "#e0612e", dusman: "#2a2a2a", dev: "Fonksiyon Kralı" }
  ];

  // ---- Kayıt ----
  function oku() {
    var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; }
    k.acik = k.acik || 0; k.yildiz = k.yildiz || {}; if (k.ses === undefined) k.ses = true;
    return k;
  }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }
  var SAYILDI = {};
  function say(yol, b) { if (SAYILDI[yol]) return; SAYILDI[yol] = 1; if (window.KK_SAY) window.KK_SAY(yol, b); }

  // ---- Ses (Web Audio; dosya yok) ----
  var ses = null;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} // iPhone sessiz tuşunda da duyulsun
  function ton(c, fr, bas, sure, tip, sid, son) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(fr, t0); if (son) o.frequency.exponentialRampToValueAtTime(son, t0 + sure);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(sid || 0.2, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    zipla: function (c) { ton(c, 330, 0, 0.14, "square", 0.04, 660); },
    yildiz: function (c) { ton(c, 1568, 0, 0.06, "square", 0.035); ton(c, 2349, 0.04, 0.12, "triangle", 0.07); },
    ezme: function (c) { ton(c, 520, 0, 0.12, "square", 0.08, 140); },
    tok: function (c) { ton(c, 160, 0, 0.08, "square", 0.08); },
    dogru: function (c) { ton(c, 784, 0, 0.16, "triangle", 0.22); ton(c, 1175, 0.09, 0.28, "triangle", 0.2); ton(c, 2349, 0.12, 0.2, "sine", 0.04); },
    yanlis: function (c) { ton(c, 190, 0, 0.3, "sawtooth", 0.18, 55); },
    acilma: function (c) { for (var i = 0; i < 5; i++) ton(c, 400 + i * 120, i * 0.05, 0.1, "triangle", 0.08); },
    acik: function (c) { ton(c, 300, 0, 0.35, "sawtooth", 0.12, 80); },
    bitis: function (c) { [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); }); [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); }); }
  };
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

  // ---- Bölüm üretimi (tohumlu: aynı bölüm her seferinde aynı) ----
  function tohumlu(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function bolumKur(d, b) {
    var rn = tohumlu(4242 + d * 97 + b * 13), cols = [], h = 10;
    var L = { yildizlar: [], dusmanlar: [], kapilar: [], kutu: {}, bayrak: 0, dev: null };
    function kolon(hh) { var k = []; for (var r = 0; r < SATIR; r++) k.push(r >= hh ? "#" : " "); cols.push(k); return k; }
    function duz(n) { for (var i = 0; i < n; i++) kolon(h); }
    function yildiz(c, r) { L.yildizlar.push({ x: c * T + T / 2, y: r * T + T / 2, al: false }); }
    function sec(l) { return l[Math.floor(rn() * l.length)]; }
    var SEG = {
      duz: function () { duz(3 + Math.floor(rn() * 3)); },
      yildizli: function () { var c0 = cols.length; duz(6); for (var i = 1; i < 5; i++) yildiz(c0 + i, h - 2 - (i === 2 || i === 3 ? 1 : 0)); },
      cukur: function () { duz(2); var n = 2 + (b > 0 && rn() < 0.5 ? 1 : 0), c0 = cols.length; for (var i = 0; i < n; i++) kolon(SATIR + 1); yildiz(c0 + n / 2 - 0.5, h - 3); duz(2); },
      basamak: function () { duz(2); var y = h; while (y === h) y = Math.max(6, Math.min(11, h + sec([-2, -1, 1, 2, 3]))); h = y; duz(3); },
      platform: function () { duz(2); var c0 = cols.length; for (var i = 0; i < 5; i++) { var k = kolon(SATIR + 1); if (i >= 1 && i <= 3) k[h - 2] = "="; } yildiz(c0 + 2, h - 3); duz(2); },
      yuksek: function () { var c0 = cols.length; duz(7); for (var i = 2; i <= 4; i++) { cols[c0 + i][h - 3] = "="; yildiz(c0 + i, h - 4); } },
      dusman: function () { var c0 = cols.length; duz(8); L.dusmanlar.push({ x: (c0 + 5) * T, y: h * T - 20, w: 24, h: 20, vx: -55, olu: 0 }); }
    };
    function kapi(dev) {
      var c0 = cols.length, n = dev ? 21 : 13, g = { kutular: [], duvar: [], acik: false, dev: dev, q: null, ipucu: false, sil: 0 };
      duz(n);
      (dev ? [4, 9, 14] : [2, 5, 8]).forEach(function (x, k) { cols[c0 + x][h - 4] = "B"; var kt = { c: c0 + x, r: h - 4, k: k, durum: 0, zip: 0, g: g }; g.kutular.push(kt); L.kutu[(c0 + x) + "," + (h - 4)] = kt; });
      var dx = dev ? 19 : 11;
      for (var r = 0; r < h; r++) { cols[c0 + dx][r] = "K"; g.duvar.push([c0 + dx, r]); }
      g.bas = (c0 + 1) * T; g.cp = { x: (c0 + dx + 1.5) * T, y: h * T - 28 };
      if (dev) L.dev = { x: (c0 + 13) * T, y: h * T - 60, w: 56, h: 60, vx: -55, can: 3, x0: (c0 + 1) * T, x1: (c0 + dx) * T, dev: true, olu: 0, vur: 0 };
      L.kapilar.push(g);
    }
    duz(7); L.bas = { x: 2 * T, y: h * T - 28 };
    var havuz = ["duz", "yildizli", "cukur", "basamak", "platform", "yuksek", "dusman"];
    if (d >= 2) havuz.push("dusman"); if (b >= 1) havuz.push("cukur", "platform");
    var kapiSay = b === 2 ? 2 : 3;
    for (var gi = 0; gi < kapiSay; gi++) {
      var adet = 3 + b + Math.floor(rn() * 2);
      for (var s = 0; s < adet; s++) SEG[sec(havuz)]();
      duz(1); kapi(false);
    }
    if (b === 2) { SEG.yildizli(); duz(1); kapi(true); } else { SEG[sec(havuz)](); SEG.yildizli(); }
    duz(3); var bc = cols.length; duz(7); L.bayrak = (bc + 2) * T + T / 2; L.bayrakY = h * T; kolon(0);
    L.g = cols; L.w = cols.length;
    return L;
  }

  // ---- Oyun ----
  var O = null, L = null, raf = 0, sonZ = 0, TUS = { sol: false, sag: false, zipla: false };
  function bolumBasla(d, b) {
    L = bolumKur(d, b);
    var D = DUNYA[d];
    O = { d: d, b: b, D: D, mod: "oyun", t: 0, kalp: 3, yildiz: 0, dogru: 0, yanlis: 0, cp: { x: L.bas.x, y: L.bas.y }, parca: [], bilgi: null, bilgiZ: 0, camX: 0,
      oy: { x: L.bas.x, y: L.bas.y, w: 20, h: 28, vx: 0, vy: 0, yerde: false, yon: 1, koyot: 0, tampon: 0, koruma: 0, eskiZ: false } };
    L.kapilar.forEach(function (g) { g.q = null; });
    soruHazirla();
    say("olay/penguen/basla-" + (d + 1) + "-" + (b + 1), "Kuzey'in Macerası");
    ekranOyun(); soruYaz();
    sonZ = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(kare);
  }
  function simdikiKapi() { for (var i = 0; i < L.kapilar.length; i++) if (!L.kapilar[i].acik) return L.kapilar[i]; return null; }
  function soruHazirla() { var g = simdikiKapi(); if (g && !g.q) { g.q = yeniSoru(O.D.konu); g.ipucu = false; g.kutular.forEach(function (k) { k.durum = 0; }); } }
  function kare(t) {
    if (!O || O.mod === "bitti") return;
    var dt = Math.min(0.05, (t - sonZ) / 1000); sonZ = t;
    if (O.mod === "oyun") guncelle(dt);
    ciz();
    raf = requestAnimationFrame(kare);
  }
  function kati(c, r) {
    if (c < 0 || c >= L.w) return true;
    if (r < 0 || r >= SATIR) return false;
    var t = L.g[c][r]; return t === "#" || t === "=" || t === "B" || t === "K";
  }
  function tasi(o, dx, dy) { // eksen eksen kutu–karo çarpışması; tavana çarpan karo döner
    var vurdu = null, c0, c1, r0, r1, r, c;
    o.x += dx;
    c0 = Math.floor(o.x / T); c1 = Math.floor((o.x + o.w - 0.01) / T); r0 = Math.floor(o.y / T); r1 = Math.floor((o.y + o.h - 0.01) / T);
    if (dx > 0) { for (r = r0; r <= r1; r++) if (kati(c1, r)) { o.x = c1 * T - o.w; o.vx = 0; o.duvar = 1; break; } }
    else if (dx < 0) { for (r = r0; r <= r1; r++) if (kati(c0, r)) { o.x = (c0 + 1) * T; o.vx = 0; o.duvar = -1; break; } }
    o.y += dy; o.yerde = false;
    c0 = Math.floor(o.x / T); c1 = Math.floor((o.x + o.w - 0.01) / T); r0 = Math.floor(o.y / T); r1 = Math.floor((o.y + o.h - 0.01) / T);
    if (dy > 0) { for (c = c0; c <= c1; c++) if (kati(c, r1)) { o.y = r1 * T - o.h; o.vy = 0; o.yerde = true; break; } }
    else if (dy < 0) {
      var orta = Math.floor((o.x + o.w / 2) / T), en = null;
      for (c = c0; c <= c1; c++) if (kati(c, r0)) { if (!en || c === orta) en = [c, r0]; }
      if (en) { o.y = (r0 + 1) * T; o.vy = 0; vurdu = en; }
    }
    return vurdu;
  }
  function guncelle(dt) {
    O.t += dt;
    var adim = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / adim, oy = O.oy;
    if (TUS.zipla && !oy.eskiZ) oy.tampon = 0.12;
    if (!TUS.zipla && oy.vy < -260) oy.vy = -260; // erken bırakınca alçak zıplama
    oy.eskiZ = TUS.zipla;
    for (var s = 0; s < adim && O.mod === "oyun"; s++) {
      var yon = (TUS.sag ? 1 : 0) - (TUS.sol ? 1 : 0), iv = oy.yerde ? 1700 : 1100;
      if (yon) { oy.vx += yon * iv * h; oy.yon = yon; } else { var sur = (oy.yerde ? 1500 : 400) * h; oy.vx = Math.abs(oy.vx) <= sur ? 0 : oy.vx - Math.sign(oy.vx) * sur; }
      oy.vx = Math.max(-HIZ, Math.min(HIZ, oy.vx));
      oy.koyot = oy.yerde ? 0.1 : oy.koyot - h; oy.tampon -= h;
      if (oy.tampon > 0 && oy.koyot > 0) { oy.vy = ZIPLA; oy.koyot = 0; oy.tampon = 0; cal("zipla"); }
      oy.vy = Math.min(760, oy.vy + G * h);
      var v = tasi(oy, oy.vx * h, oy.vy * h);
      if (v) kafaVurdu(v[0], v[1]);
      if (oy.koruma > 0) oy.koruma -= h;
      dusmanlar(h);
      if (oy.y > SATIR * T + 60) { hasar(true); continue; }
      if (oy.x + oy.w > L.bayrak) { bitir(); return; }
    }
    L.yildizlar.forEach(function (y) { if (!y.al && Math.abs(y.x - oy.x - oy.w / 2) < 18 && Math.abs(y.y - oy.y - oy.h / 2) < 22) { y.al = true; O.yildiz++; cal("yildiz"); parcala(y.x, y.y, "#ffd75e", 6); } });
    L.kapilar.forEach(function (g) { if (g.sil > 0) { g.sil -= dt; } g.kutular.forEach(function (k) { if (k.zip > 0) k.zip -= dt; }); });
    if (O.bilgiZ > 0) { O.bilgiZ -= dt; if (O.bilgiZ <= 0) { O.bilgi = null; if (O.yeniDevSoru) { O.yeniDevSoru = false; var g = simdikiKapi(); if (g) { g.q = null; soruHazirla(); } } soruYaz(); } }
    O.parca = O.parca.filter(function (q) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 600 * dt; return q.t > 0; });
    var gw = W / SC; O.camX = Math.max(0, Math.min(L.w * T - gw, oy.x + oy.w / 2 - gw * 0.42));
    hudYaz();
  }
  function dusmanlar(h) {
    var oy = O.oy, l = L.dusmanlar.concat(L.dev && !L.dev.olu ? [L.dev] : []);
    l.forEach(function (e) {
      if (e.olu) return;
      if (e.dev) {
        if (e.vur > 0) e.vur -= h; else e.x += e.vx * h;
        if (e.x < e.x0) { e.x = e.x0; e.vx = Math.abs(e.vx); } if (e.x + e.w > e.x1) { e.x = e.x1 - e.w; e.vx = -Math.abs(e.vx); }
      } else {
        e.vy = Math.min(760, (e.vy || 0) + G * h); e.duvar = 0;
        tasi(e, e.vx * h, e.vy * h);
        var on = e.vx > 0 ? Math.floor((e.x + e.w + 2) / T) : Math.floor((e.x - 2) / T), alt = Math.floor((e.y + e.h + 4) / T);
        if (e.duvar || (e.yerde && !kati(on, alt))) e.vx = -e.vx;
        if (e.y > SATIR * T + 60) e.olu = 1;
      }
      if (oy.x < e.x + e.w && oy.x + oy.w > e.x && oy.y < e.y + e.h && oy.y + oy.h > e.y) {
        if (oy.vy > 0 && oy.y + oy.h - e.y < 16) {
          oy.vy = TUS.zipla ? ZIPLA * 0.9 : -420;
          if (!e.dev) { e.olu = 1; cal("ezme"); parcala(e.x + e.w / 2, e.y + e.h / 2, O.D.dusman, 8); } else cal("tok");
        } else if (oy.koruma <= 0) { oy.vx = (oy.x < e.x ? -1 : 1) * 230; oy.vy = -300; if (e.dev) e.vx = (oy.x < e.x ? 1 : -1) * Math.abs(e.vx); hasar(false); }
      }
    });
  }
  function hasar(dustu) {
    var oy = O.oy;
    if (!dustu && oy.koruma > 0) return;
    O.kalp--; cal("acik"); oy.koruma = 1.4;
    if (O.kalp <= 0) { yenildi(); return; }
    if (dustu) { oy.x = O.cp.x; oy.y = O.cp.y; oy.vx = oy.vy = 0; mesaj("💧 Düştün! Kalan can: " + O.kalp); }
  }
  function kafaVurdu(c, r) {
    var k = L.kutu[c + "," + r]; if (!k) return;
    var g = k.g, oy = O.oy;
    k.zip = 0.15;
    if (g !== simdikiKapi() || !g.q || k.durum === 2 || k.durum === 1 || O.bilgiZ > 0 && g.dev) { cal("tok"); return; }
    if (k.k === g.q.dk) {
      cal("dogru"); if (!g.ipucu) O.dogru++;
      parcala(c * T + T / 2, r * T, "#ffd75e", 10);
      if (g.dev && L.dev && !L.dev.olu) {
        L.dev.can--; L.dev.vur = 1.2;
        if (L.dev.can > 0) { k.durum = 1; O.bilgi = { ok: true, m: "✓ Doğru! " + O.D.dev + " sarsıldı! (" + L.dev.can + " can kaldı)" }; O.bilgiZ = 1.4; O.yeniDevSoru = true; soruYaz(); return; }
        L.dev.olu = 1; parcala(L.dev.x + 28, L.dev.y + 30, O.D.dusman, 24); O.bilgi = { ok: true, m: "🏆 " + O.D.dev + " yenildi!" }; O.bilgiZ = 1.6;
      } else { O.bilgi = { ok: true, m: "✓ Doğru! Kapı açıldı." }; O.bilgiZ = 1.3; }
      k.durum = 1; g.acik = true; g.sil = 0.5;
      g.duvar.forEach(function (p) { L.g[p[0]][p[1]] = " "; if (p[1] % 2 === 0) parcala(p[0] * T + T / 2, p[1] * T + T / 2, "#8a6a4a", 2); });
      O.cp = { x: g.cp.x, y: g.cp.y };
      setTimeout(function () { cal("acilma"); }, 200);
      soruHazirla(); soruYaz();
    } else {
      O.yanlis++; k.durum = 2;
      O.bilgi = { ok: false, m: "✗ Doğrusu: <b>" + g.q.dt + "</b> <small>(" + g.q.s + ")</small>" + (g.dev ? "" : " · Parlayan kutuya vur!") }; O.bilgiZ = g.dev ? 2.2 : 2.6;
      if (g.dev) O.yeniDevSoru = true; else g.ipucu = true;
      cal("yanlis"); soruYaz();
      setTimeout(function () { if (O && O.mod === "oyun") hasar(false); }, 250);
    }
  }
  function parcala(x, y, renk, n) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, v = 60 + Math.random() * 160; O.parca.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, t: 0.5 + Math.random() * 0.4, r: 2 + Math.random() * 3, renk: renk }); } }
  var mesajZ = null;
  function mesaj(m) {
    var el = kok.querySelector(".rl-mesaj"); if (!el) return;
    el.innerHTML = m; el.classList.add("gorun");
    clearTimeout(mesajZ); mesajZ = setTimeout(function () { el.classList.remove("gorun"); }, 1600);
  }
  function anahtar() { return O.d + "-" + O.b; }
  function bitir() {
    O.mod = "bitti"; cancelAnimationFrame(raf); TUS.sol = TUS.sag = TUS.zipla = false; ciz();
    var top = L.yildizlar.length, oran = top ? O.yildiz / top : 1, yil = oran >= 0.9 ? 3 : oran >= 0.6 ? 2 : 1, sira = O.d * 3 + O.b, acildi = false;
    if (yil > (K.yildiz[anahtar()] || 0)) K.yildiz[anahtar()] = yil;
    if (sira + 1 < DUNYA.length * 3 && K.acik < sira + 1) { K.acik = sira + 1; acildi = true; }
    yaz(); cal("bitis");
    var son = sira + 1 >= DUNYA.length * 3, dunyaBitti = O.b === 2;
    if (dunyaBitti) setTimeout(function () { yildizYagmuru(son ? "👑 Beş dünyayı da kurtardın! Harikasın!" : "🏆 " + O.D.ad + " kurtarıldı!"); }, 300);
    var sonraki = son ? null : [Math.floor((sira + 1) / 3), (sira + 1) % 3];
    sonucGoster('<div class="rl-soru-kutu benzin"><div class="rl-soru-ust">🏁 Bölüm bitti!</div><div class="ks-yildiz ks-buyuk">' + "★".repeat(yil) + "☆".repeat(3 - yil) + '</div>' +
      '<div class="rl-sonuc"><span>⭐ <b>' + O.yildiz + ' / ' + top + '</b></span><span>✓ <b>' + O.dogru + ' / ' + (O.dogru + O.yanlis) + '</b></span><span>❤️ <b>' + O.kalp + '</b></span></div>' +
      '<p>' + (acildi && sonraki ? "🔓 Yeni bölüm açıldı: <b>" + DUNYA[sonraki[0]].ikon + " " + (sonraki[0] + 1) + "-" + (sonraki[1] + 1) + "</b>" : son ? "👑 Bütün dünyalar bitti!" : "") + (yil < 3 ? " Bütün ★ için yıldızların en az %90'ını topla." : "") + '</p>' +
      '<div class="rl-dugmeler"><button type="button" class="btn birincil" data-bolum="' + sira + '">🔁 Tekrar</button>' +
      (sonraki ? '<button type="button" class="btn birincil" data-bolum="' + (sira + 1) + '">➡️ Sonraki bölüm</button>' : "") + '<button type="button" class="btn" data-harita>🗺️ Harita</button></div></div>');
    say("olay/penguen/bitti-" + (O.d + 1) + "-" + (O.b + 1), "Kuzey'in Macerası bitti");
  }
  function yenildi() {
    O.mod = "bitti"; cancelAnimationFrame(raf); TUS.sol = TUS.sag = TUS.zipla = false; ciz();
    cal("yanlis");
    sonucGoster('<div class="rl-soru-kutu bitti"><div class="rl-soru-ust">💔 Canların bitti</div><p>Yeniden dene; yanlış kutuya vurunca doğru kutu parlar, onu iyi hatırla!</p>' +
      '<div class="rl-dugmeler"><button type="button" class="btn birincil" data-bolum="' + (O.d * 3 + O.b) + '">🔁 Yeniden dene</button><button type="button" class="btn" data-harita>🗺️ Harita</button></div></div>');
    say("olay/penguen/yenildi", "Kuzey'in Macerası yenildi");
  }
  function sonucGoster(html) {
    var el = kok.querySelector(".rl-soru"); el.innerHTML = html; el.hidden = false; kok.querySelector(".rl-alan").classList.add("soruda");
    var b = el.querySelector(".btn"); if (b) b.focus({ preventScroll: true });
  }

  // ---- Ekranlar ----
  function soruYaz() {
    var el = kok.querySelector(".ks-soru"); if (!el) return;
    if (O.bilgi) { el.className = "ks-soru " + (O.bilgi.ok ? "dogru" : "yanlis"); el.innerHTML = '<span class="ks-soru-metin">' + O.bilgi.m + '</span>'; return; }
    var g = simdikiKapi();
    el.className = "ks-soru";
    el.innerHTML = g ? '<span class="ks-soru-metin">' + (g.dev ? "👾 <b>" + O.D.dev + ":</b> " : "❓ ") + g.q.s + '</span><small class="pg-ipucu">' + (g.ipucu ? "✨ Parlayan kutuya alttan vur!" : "Doğru cevabın kutusuna alttan vur!") + '</small>'
      : '<span class="ks-soru-metin">🏁 Bütün kapılar açık: bayrağa koş!</span>';
  }
  function ekranOyun() {
    kok.innerHTML = '<div class="rl-hud ks-hud"><span class="ks-sira">' + O.D.ikon + " " + (O.d + 1) + "-" + (O.b + 1) + '</span><span class="pg-kalp"></span><span class="pg-yildiz ks-sure"></span>' +
      '<button type="button" class="rl-ikon" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button><button type="button" class="rl-ikon" data-harita aria-label="Haritaya dön">🗺️</button></div>' +
      '<div class="ks-soru" aria-live="polite"></div>' +
      '<div class="rl-alan ks-alan pg-alan"><canvas class="rl-tuval" aria-label="Oyun alanı"></canvas><div class="rl-mesaj" role="status"></div><div class="rl-soru" hidden></div>' +
      '<button type="button" class="rl-pedal ks-sol" data-pedal="sol" aria-label="Sola">◀</button>' +
      '<button type="button" class="rl-pedal pg-sag" data-pedal="sag" aria-label="Sağa">▶</button>' +
      '<button type="button" class="rl-pedal pg-zipla" data-pedal="zipla" aria-label="Zıpla">▲<small>Zıpla</small></button></div>' +
      '<p class="rl-not">Yürü: ← → (ya da A, D) · Zıpla: ↑, W ya da boşluk (uzun basarsan daha yükseğe); telefonda alttaki düğmeler. Canavarların üstüne zıpla. ' +
      'Kapının önündeki kutulardan doğru cevabınkine alttan vur; yanlış kutu bir can götürür. Çukura düşersen son açtığın kapıdan devam edersin. Yıldızların en az %90\'ı ★★★ getirir.</p>';
    boyutla(); hudYaz();
    var ust = kok.getBoundingClientRect().top;
    if (ust < 0 || ust > 140) kok.scrollIntoView({ behavior: AZ_HAREKET ? "auto" : "smooth", block: "start" });
  }
  function hudYaz() {
    if (!O) return;
    var e = kok.querySelector(".pg-kalp"); if (!e) return;
    e.textContent = "❤️".repeat(Math.max(0, O.kalp)) + "🤍".repeat(Math.max(0, 3 - O.kalp));
    kok.querySelector(".pg-yildiz").textContent = "⭐ " + O.yildiz + " / " + L.yildizlar.length;
  }
  function haritaCiz() {
    cancelAnimationFrame(raf); O = null; TUS.sol = TUS.sag = TUS.zipla = false;
    var toplam = 0; Object.keys(K.yildiz).forEach(function (k) { toplam += K.yildiz[k]; });
    kok.innerHTML = '<div class="rl-garaj-ust"><h2>🗺️ Harita</h2><span class="rl-servet">★ ' + toplam + ' / ' + DUNYA.length * 9 + '</span>' +
      '<button type="button" class="rl-ikon" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button></div>' +
      DUNYA.map(function (D, d) {
        return '<div class="pg-dunya"><h3>' + D.ikon + " " + (d + 1) + ". " + D.ad + ' <small>' + D.konuAd + '</small></h3><div class="ks-pistler pg-bolumler">' + [0, 1, 2].map(function (b) {
          var i = d * 3 + b, acik = i <= K.acik, y = K.yildiz[d + "-" + b] || 0;
          return '<button type="button" class="ks-pist" data-bolum="' + i + '"' + (acik ? "" : " disabled") + '><b>' + (acik ? "" : "🔒 ") + (d + 1) + "-" + (b + 1) + (b === 2 ? " · 👾 " + D.dev : "") + '</b>' +
            '<span class="ks-yildiz">' + "★".repeat(y) + "☆".repeat(3 - y) + '</span></button>';
        }).join("") + '</div></div>';
      }).join("") +
      '<p class="rl-not">Bir bölümü bitirince sonraki açılır. Kayıt yok; ilerlemen sadece bu cihazda saklanır. <button type="button" class="rl-link" data-sifirla>↺ Baştan başla</button></p>';
  }

  // ---- Çizim ----
  var tuval = null, cx = null, W = 0, H = 0, SC = 1, DPR = 1;
  function boyutla() {
    tuval = kok.querySelector(".rl-tuval"); if (!tuval) return;
    cx = tuval.getContext("2d");
    var w = tuval.parentNode.clientWidth || 600, h = Math.round(w < 560 ? Math.min(460, w * 1.05) : Math.min(448, Math.max(300, w * 0.56)));
    DPR = window.devicePixelRatio || 1;
    W = w; H = h; tuval.style.width = w + "px"; tuval.style.height = h + "px"; tuval.width = w * DPR; tuval.height = h * DPR;
    SC = H / (SATIR * T);
    if (O) ciz();
  }
  function kutu(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  function yildizSekli(c, x, y, r) { c.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); }
  function penguen(c, o, z) {
    if (o.koruma > 0 && Math.floor(z * 12) % 2) return;
    c.save(); c.translate(o.x + o.w / 2, o.y + o.h); c.scale(o.yon, 1);
    var ad = o.yerde && Math.abs(o.vx) > 20 ? Math.sin(z * 18) : 0;
    c.fillStyle = "#f29a2e"; c.beginPath(); c.ellipse(-4 + ad * 2.5, -1.5, 5, 2.5, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(5 - ad * 2.5, -1.5, 5, 2.5, 0, 0, 7); c.fill();
    c.fillStyle = "#1f2a38"; c.beginPath(); c.ellipse(0, -14, 11, 14, 0, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.ellipse(2.5, -12, 7, 10, 0, 0, 7); c.fill();
    c.fillStyle = "#1f2a38"; c.save(); c.translate(-8, -15); c.rotate(o.yerde ? 0.25 + ad * 0.25 : -1.1); c.beginPath(); c.ellipse(0, 5, 3, 8, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = "#d64545"; c.fillRect(-9, -21, 18, 3.5); c.fillRect(-9, -21, 4, 9);
    c.fillStyle = "#fff"; c.beginPath(); c.arc(4, -24, 3.3, 0, 7); c.fill(); c.fillStyle = "#111"; c.beginPath(); c.arc(5, -24, 1.7, 0, 7); c.fill();
    c.fillStyle = "#f29a2e"; c.beginPath(); c.moveTo(8, -23); c.lineTo(14, -21); c.lineTo(8, -19); c.closePath(); c.fill();
    c.restore();
  }
  function canavar(c, e, renk, z) {
    if (e.olu) return;
    var ad = Math.sin(z * 10 + e.x * 0.1);
    c.save(); c.translate(e.x + e.w / 2, e.y + e.h);
    if (e.dev) {
      var sars = e.vur > 0 ? Math.sin(z * 60) * 3 : 0; c.translate(sars, 0);
      c.fillStyle = "rgba(0,0,0,.15)"; c.beginPath(); c.ellipse(0, 0, 30, 5, 0, 0, 7); c.fill();
      c.fillStyle = e.vur > 0 ? "#fff" : renk; c.beginPath(); c.ellipse(0, -30, 28, 30, 0, 0, 7); c.fill();
      c.fillStyle = "#f5f0e0"; [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(s * 12, -54); c.lineTo(s * 22, -70); c.lineTo(s * 20, -50); c.closePath(); c.fill(); });
      c.fillStyle = "#fff"; c.beginPath(); c.arc(-9, -36, 7, 0, 7); c.arc(9, -36, 7, 0, 7); c.fill();
      c.fillStyle = "#111"; var bx = e.vx > 0 ? 2 : -2; c.beginPath(); c.arc(-9 + bx, -35, 3.5, 0, 7); c.arc(9 + bx, -35, 3.5, 0, 7); c.fill();
      c.strokeStyle = "#111"; c.lineWidth = 3; c.beginPath(); c.moveTo(-15, -46); c.lineTo(-4, -42); c.moveTo(15, -46); c.lineTo(4, -42); c.stroke();
      c.fillStyle = "#fff"; c.beginPath(); c.moveTo(-12, -20); for (var i = 0; i <= 6; i++) c.lineTo(-12 + i * 4, i % 2 ? -14 : -20); c.closePath(); c.fill();
      for (i = 0; i < 3; i++) { c.font = "14px system-ui, sans-serif"; c.textAlign = "center"; c.fillText(i < e.can ? "❤️" : "🖤", -18 + i * 18, -76); }
    } else {
      c.fillStyle = renk; c.beginPath(); c.ellipse(0, -10, 12, 10, 0, Math.PI, 0); c.lineTo(12, -3); c.lineTo(-12, -3); c.fill();
      c.fillStyle = "#222"; c.fillRect(-10 + ad * 2, -4, 7, 4); c.fillRect(3 - ad * 2, -4, 7, 4);
      c.fillStyle = "#fff"; c.beginPath(); c.arc(-4, -12, 3.2, 0, 7); c.arc(4, -12, 3.2, 0, 7); c.fill();
      c.fillStyle = "#111"; var gx = e.vx > 0 ? 1 : -1; c.beginPath(); c.arc(-4 + gx, -12, 1.6, 0, 7); c.arc(4 + gx, -12, 1.6, 0, 7); c.fill();
    }
    c.restore();
  }
  function ciz() {
    if (!cx || !O) return;
    var c = cx, D = O.D, z = performance.now() / 1000, gw = W / SC, x0 = O.camX, g0 = simdikiKapi();
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    var gk = c.createLinearGradient(0, 0, 0, H); gk.addColorStop(0, D.gok[0]); gk.addColorStop(1, D.gok[1]); c.fillStyle = gk; c.fillRect(0, 0, W, H);
    if (D.gece) { c.fillStyle = "#fffbe0"; c.beginPath(); c.arc(W * 0.8, H * 0.18, 18, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,.7)"; for (var i = 0; i < 30; i++) c.fillRect((i * 97.3 - x0 * SC * 0.05) % W + (i * 97.3 - x0 * SC * 0.05 < 0 ? W : 0), (i * 41.7) % (H * 0.5), 2, 2); }
    else { c.fillStyle = "rgba(255,255,255,.85)"; for (i = 0; i < 5; i++) { var bx = ((i * 260 - x0 * 0.2) % (gw + 200) + gw + 200) % (gw + 200) - 100; c.beginPath(); c.ellipse(bx * SC, (40 + (i % 3) * 30) * SC, 46 * SC, 14 * SC, 0, 0, 7); c.fill(); } }
    c.fillStyle = D.tepe; c.beginPath(); c.moveTo(0, H);
    for (var px = 0; px <= W + 8; px += 8) { var ux = (px / SC + x0 * 0.4) / 90; c.lineTo(px, H * 0.55 + (Math.sin(ux) * 24 + Math.sin(ux * 0.37 + 1) * 34) * SC); }
    c.lineTo(W, H); c.fill();
    c.save(); c.scale(SC, SC); c.translate(-x0, 0);
    var cA = Math.max(0, Math.floor(x0 / T) - 1), cB = Math.min(L.w - 1, Math.ceil((x0 + gw) / T) + 1);
    for (var col = cA; col <= cB; col++) for (var r = 0; r < SATIR; r++) {
      var t = L.g[col][r], x = col * T, y = r * T; if (t === " ") continue;
      if (t === "#") { c.fillStyle = D.zemin; c.fillRect(x, y, T + 0.5, T + 0.5); if (r === 0 || L.g[col][r - 1] !== "#") { c.fillStyle = D.cim; c.fillRect(x, y, T + 0.5, 8); c.fillRect(x + 4, y + 8, 6, 3); c.fillRect(x + 20, y + 8, 5, 4); } else if ((col * 7 + r * 3) % 5 === 0) { c.fillStyle = "rgba(0,0,0,.12)"; c.fillRect(x + 8, y + 12, 5, 4); } }
      else if (t === "=") { c.fillStyle = "#a86f3c"; c.fillRect(x, y, T, 12); c.fillStyle = "#7a4e28"; c.fillRect(x, y + 12, T, 3); c.fillRect(x + 15, y, 2, 12); }
      else if (t === "K") {
        var gg = L.kapilar.filter(function (q) { return q.duvar.some(function (p) { return p[0] === col && p[1] === r; }); })[0];
        c.fillStyle = gg && gg.dev ? "#5a2a4a" : "#6b4a2a"; c.fillRect(x, y, T, T + 0.5); c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(x + 6, y, 4, T); c.fillRect(x + 22, y, 4, T);
        if (r === Math.floor((L.g[col].indexOf("#") - 1))) { c.font = "18px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("🔒", x + T / 2, y + T / 2); }
      } else if (t === "B") {
        var k = L.kutu[col + "," + r], zy = k && k.zip > 0 ? -Math.sin(k.zip / 0.15 * Math.PI) * 6 : 0, ak = k && k.g === g0;
        var parla = ak && k.g.ipucu && k.k === k.g.q.dk;
        c.fillStyle = k.durum === 1 ? "#ffd75e" : k.durum === 2 ? "#9a9a9a" : ak ? "#f2b632" : "#c9a86a";
        kutu(c, x + 1, y + 1 + zy, T - 2, T - 2, 5); c.fill();
        c.strokeStyle = parla ? (Math.floor(z * 6) % 2 ? "#2e9d5b" : "#fff") : "#8a5a00"; c.lineWidth = parla ? 4 : 2; c.stroke();
        c.fillStyle = "#7a4e00"; c.font = "800 18px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        c.fillText(k.durum === 1 ? "✓" : k.durum === 2 ? "✗" : "?", x + T / 2, y + T / 2 + 1 + zy);
      }
    }
    // bayrak
    var fx = L.bayrak, fy = L.bayrakY;
    c.fillStyle = "#ddd"; c.fillRect(fx - 2, fy - 7 * T, 4, 7 * T); c.fillStyle = "#ffd75e"; c.beginPath(); c.arc(fx, fy - 7 * T, 5, 0, 7); c.fill();
    c.fillStyle = "#d64545"; c.beginPath(); c.moveTo(fx + 2, fy - 7 * T + 6); c.quadraticCurveTo(fx + 22, fy - 7 * T + 10 + Math.sin(z * 5) * 4, fx + 42, fy - 7 * T + 18); c.lineTo(fx + 2, fy - 7 * T + 32); c.closePath(); c.fill();
    // yıldızlar
    L.yildizlar.forEach(function (s) { if (s.al || s.x < x0 - 20 || s.x > x0 + gw + 20) return; c.fillStyle = "#ffd75e"; c.strokeStyle = "#c99200"; c.lineWidth = 1.5; yildizSekli(c, s.x, s.y + Math.sin(z * 3 + s.x) * 2, 9); c.fill(); c.stroke(); });
    L.dusmanlar.forEach(function (e) { if (e.x > x0 - 40 && e.x < x0 + gw + 40) canavar(c, e, D.dusman, z); });
    if (L.dev) canavar(c, L.dev, D.dusman, z);
    penguen(c, O.oy, z);
    O.parca.forEach(function (q) { c.globalAlpha = Math.min(1, q.t * 2); c.fillStyle = q.renk; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 7); c.fill(); });
    c.globalAlpha = 1;
    c.restore();
    // şimdiki kapının cevap baloncukları
    if (g0 && g0.q) {
      var fs = Math.max(13, Math.min(18, 17 * SC + 3));
      c.font = "800 " + Math.round(fs) + "px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      g0.kutular.forEach(function (k) {
        var sx = (k.c * T + T / 2 - x0) * SC, syy = k.r * T * SC - fs * 0.95; if (sx < -40 || sx > W + 40) return;
        var tx = g0.q.sec[k.k].t, tw = Math.max(c.measureText(tx).width + 12, fs * 1.8), parla = g0.ipucu && k.k === g0.q.dk;
        c.fillStyle = k.durum === 2 ? "rgba(120,120,120,.85)" : parla ? "#2e9d5b" : "rgba(20,24,32,.82)"; kutu(c, sx - tw / 2, syy - fs * 0.72, tw, fs * 1.44, 7); c.fill();
        c.fillStyle = "#fff"; c.fillText(tx, sx, syy + 1);
      });
    }
  }

  // ---- Kontroller ----
  var SOL = { ArrowLeft: 1, a: 1, A: 1 }, SAG = { ArrowRight: 1, d: 1, D: 1 }, ZIP = { ArrowUp: 1, w: 1, W: 1, " ": 1 };
  document.addEventListener("keydown", function (e) {
    if (!O || O.mod !== "oyun") return;
    if (SOL[e.key]) { e.preventDefault(); TUS.sol = true; } else if (SAG[e.key]) { e.preventDefault(); TUS.sag = true; } else if (ZIP[e.key]) { e.preventDefault(); TUS.zipla = true; } else if (e.key === "ArrowDown") e.preventDefault();
  });
  document.addEventListener("keyup", function (e) { if (SOL[e.key]) TUS.sol = false; if (SAG[e.key]) TUS.sag = false; if (ZIP[e.key]) TUS.zipla = false; });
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
    if (b.hasAttribute("data-bolum")) { var i = +b.getAttribute("data-bolum"); bolumBasla(Math.floor(i / 3), i % 3); return; }
    if (b.hasAttribute("data-harita")) { haritaCiz(); kok.scrollIntoView({ block: "start" }); return; }
    if (b.hasAttribute("data-devam")) { devam(); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; return; }
    if (b.hasAttribute("data-sifirla")) {
      if (confirm("Bütün bölümlerin ve yıldızların silinsin mi?")) { try { localStorage.removeItem(KAYIT); } catch (x) {} K = oku(); haritaCiz(); }
    }
  });
  function durdur() {
    if (!O || O.mod !== "oyun") return;
    O.mod = "durdu"; TUS.sol = TUS.sag = TUS.zipla = false;
    sonucGoster('<div class="rl-soru-kutu"><div class="rl-soru-ust">⏸ Durdu</div><button type="button" class="btn birincil" data-devam>▶ Devam et</button></div>');
  }
  function devam() {
    if (!O || O.mod !== "durdu") return;
    O.mod = "oyun"; kok.querySelector(".rl-soru").hidden = true; kok.querySelector(".rl-alan").classList.remove("soruda"); sonZ = performance.now();
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) durdur(); });
  window.addEventListener("kk-kart", function () { durdur(); });
  window.addEventListener("resize", function () { if (O) boyutla(); });
  window.addEventListener("blur", function () { TUS.sol = TUS.sag = TUS.zipla = false; });

  haritaCiz();
  window.KK_PENGUEN = { KONU: KONU, yeniSoru: yeniSoru, DUNYA: DUNYA, bolumKur: bolumKur, K: K, TUS: TUS, durum: function () { return { O: O, L: L }; }, basla: bolumBasla, adim: function (dt) { if (O && O.mod === "oyun") guncelle(dt); } };
})();
