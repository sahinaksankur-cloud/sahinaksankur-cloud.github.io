// 🚙 Matematik Rallisi (08.12.2026): iniş çıkışlı yolda gaz ve fren. Yolda sürekli altın (şıkır sesi), ❓ bonus tabelaları
// (doğru cevap: bir süre altın ×2 ya da +100 altın), ⛽ benzin istasyonları (bazıları soru sorar: doğru → depo dolu,
// peş peşe 1/2/3 yanlış → %80/%60/%40). Altınla 🔧 garajda geliştirme ve yeni araba. Fizik basit, kendi yazımımız.
// Kayıt sadece cihazda: localStorage → kk-ralli-v1 → { altin, araba, sahip: { id: 1 }, gel: { motor, susp, lastik, depo }, rekor, sv, ses }
(function () {
  "use strict";
  var kok = document.getElementById("rl");
  if (!kok) return;
  var KAYIT = "kk-ralli-v1";
  var AZ_HAREKET = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SV_AD = { kolay: "Kolay", orta: "Orta", zor: "Zor" };

  // ---- Sorular: cevaplar tam sayı, en çok 4 karakter ----
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function ebob(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function isaretli(b) { return b < 0 ? "− " + (-b) : "+ " + b; }
  var UST = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸" };
  var EK = { 10: "'u", 20: "'si", 25: "'i", 30: "'u", 40: "'ı", 50: "'si", 75: "'i", 15: "'i", 5: "'i", 60: "'ı" };
  function S(s, d, y) { return { s: s, d: d, y: y }; }
  var KOLAY = [
    function () { var a = rnd(2, 9), b = rnd(2, 9); return S(a + " · " + b + " = ?", a * b, [a * b + a, a * b - b, (a + 1) * (b + 1) - 1, a + b]); },
    function () { var b = rnd(2, 9), q = rnd(2, 9); return S(b * q + " ÷ " + b + " = ?", q, [q + 1, q - 1, b, q + 2]); },
    function () { var a = rnd(12, 59), b = rnd(6, 39); return S(a + " + " + b + " = ?", a + b, [a + b + 10, a + b - 10, a + b + 1, a + b - 1]); },
    function () { var a = rnd(30, 95), b = rnd(6, a - 10); return S(a + " − " + b + " = ?", a - b, [a - b + 10, a - b - 10, a - b + 1, a - b - 1]); },
    function () { var n = rnd(2, 12); return S(n + UST[2] + " = ?", n * n, [2 * n, n * n + n, n * n - 1, n + 2]); },
    function () { var n = rnd(2, 9), k = rnd(3, 9); return S(n + " sayısının " + k + " katı = ?", n * k, [n + k, n * (k + 1), n * k - 1]); }
  ];
  var CIFT = [[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [9, 12], [10, 15], [12, 18], [4, 14], [6, 15], [8, 10], [12, 16], [14, 21]];
  var ORTA = [
    function () { var p = rs(CIFT), a = p[0], b = p[1], e = a / ebob(a, b) * b; return S("EKOK(" + a + ", " + b + ") = ?", e, [a * b, e * 2, ebob(a, b), a + b]); },
    function () { var p = rs(CIFT), a = p[0], b = p[1], g = ebob(a, b); return S("EBOB(" + a + ", " + b + ") = ?", g, [1, g * 2, b - a, a / ebob(a, b) * b]); },
    function () { var t = rs([2, 2, 3, 4, 5]), u = t === 2 ? rnd(3, 8) : t === 3 ? rnd(2, 5) : t === 4 ? rnd(2, 4) : rnd(2, 3), v = Math.pow(t, u); return S(t + UST[u] + " = ?", v, [t * u, Math.pow(t, u - 1), v + t, Math.pow(u, t)]); },
    function () { var a = rnd(2, 9), b = rnd(2, 9); return rs([S("(−" + a + ") · " + b + " = ?", -a * b, [a * b, -a - b, -(a * b) + 1]), S("−" + a * b + " ÷ (−" + a + ") = ?", b, [-b, a, b + 1]), S("−" + a + " + " + (a + b) + " = ?", b, [-b, 2 * a + b, b + 1]), S("−" + a + " − " + b + " = ?", -a - b, [a + b, b - a, -a - b + 1])]); },
    function () { var p = rs([10, 20, 25, 50, 75, 40, 30]), birim = 100 / ebob(p, 100), n = birim * rnd(1, Math.floor(200 / birim)), v = n * p / 100; return S(n + " sayısının %" + p + EK[p] + " = ?", v, [v * 2, v + 10, n - v, v + 5]); },
    function () { var x = rnd(2, 20), a = rnd(3, 12); return rs([S("x + " + a + " = " + (x + a) + " ise x = ?", x, [x + 2 * a, x + 1, a]), S("x − " + a + " = " + x + " ise x = ?", x + a, [x - a, x, x + a + 1])]); }
  ];
  var ZOR = [
    function () { var a = rnd(2, 6), x = rnd(-5, 9), b = rnd(-9, 9) || 4, c = a * x + b; return S(a + "x " + isaretli(b) + " = " + sy(c) + " ise x = ?", x, [-x, x + 1, Math.round((c + b) / a) === x ? x - 1 : Math.round((c + b) / a), c - b]); },
    function () { var n = rnd(4, 15); return S("√" + n * n + " = ?", n, [n * n / 2 === Math.round(n * n / 2) ? n * n / 2 : n + 2, n + 1, n - 1, 2 * n]); },
    function () { var t = rnd(2, 4), u = t === 2 ? rnd(3, 5) : t === 3 ? rs([2, 3]) : 2, v = Math.pow(-t, u);
      return rs([S("(−" + t + ")" + UST[u] + " = ?", v, [-v, -t * u, t * u]), S("−" + t + UST[u] + " = ?", -Math.pow(t, u), [Math.pow(t, u), -t * u, t * u])]); },
    function () { var a = rs([2, 3, 4, -2, -3]), b = rnd(-6, 6), k = rnd(-4, 5), lin = (a === -1 ? "−" : sy(a)) + "x" + (b ? " " + isaretli(b) : ""), v = a * k + b;
      return S("f(x) = " + lin + " ise f(" + sy(k) + ") = ?", v, [a * k - b, -v, a + k + b, v + a]); },
    function () { var a = rnd(2, 12), b = rnd(2, 12); return rs([S("|−" + a + "| + |" + b + "| = ?", a + b, [b - a, -a - b, a * b]), S("|" + a + " − " + (a + b) + "| = ?", b, [-b, 2 * a + b, b + 1])]); },
    function () { var p = rs([5, 15, 25, 75, 60]), birim = 100 / ebob(p, 100), n = birim * rnd(2, Math.floor(300 / birim)), v = n * p / 100; return S(n + " sayısının %" + p + EK[p] + " = ?", v, [v * 2, v + 5, n - v, v + 10]); }
  ];
  function tamam(n) { return typeof n === "number" && isFinite(n) && Math.round(n) === n && sy(n).length <= 4; }
  function yeniSoru() {
    var liste = K.sv === "kolay" ? KOLAY : K.sv === "orta" ? ORTA.concat(KOLAY.slice(0, 2)) : ZOR.concat(ORTA.slice(0, 4));
    for (var deneme = 0; deneme < 50; deneme++) {
      var q = rs(liste)();
      if (!tamam(q.d)) continue;
      var sec = [q.d], gor = {}; gor[q.d] = 1;
      q.y.sort(function () { return Math.random() - 0.5; }).forEach(function (x) { if (sec.length < 3 && tamam(x) && !gor[x]) { gor[x] = 1; sec.push(x); } });
      for (var e = 1; sec.length < 3; e++) { var z = q.d + (e % 2 ? 1 : -1) * Math.ceil(e / 2) * (e > 2 ? 2 : 1); if (tamam(z) && !gor[z]) { gor[z] = 1; sec.push(z); } }
      q.sec = sec;
      return q;
    }
  }


  // Kısa Doğru / Yanlış ifadeleri (seviyeden bağımsız)
  var DY = [
    ["0 bir doğal sayıdır.", true], ["1 bir asal sayıdır.", false], ["En küçük asal sayı 2'dir.", true], ["Her asal sayı tektir.", false],
    ["9 bir asal sayıdır.", false], ["Ardışık iki tam sayıdan biri çifttir.", true], ["−5 sayısı −3 sayısından büyüktür.", false],
    ["2<sup>0</sup> = 1", true], ["5<sup>0</sup> = 0", false], ["(−2)<sup>2</sup> = 4", true], ["−2<sup>2</sup> = 4", false],
    ["√16 = 4", true], ["√9 = 3 ya da −3", false], ["|−7| = −7", false], ["|−7| = 7", true],
    ["x + x = x<sup>2</sup>", false], ["3x · 2 = 6x", true], ["x · x = x<sup>2</sup>", true], ["%50, yarısı demektir.", true],
    ["0,25 = %25", true], ["0,5 = %5", false], ["Bir sayının %100'ü kendisidir.", true], ["EBOB, EKOK'tan büyük olabilir.", false],
    ["İki sayının EKOK'u, iki sayıya da bölünür.", true], ["İki sayının EBOB'u, iki sayıyı da böler.", true], ["Her çift sayı 4'e bölünür.", false],
    ["Rakamları toplamı 3'e bölünen sayı 3'e bölünür.", true], ["Son rakamı 5 olan her sayı 5'e bölünür.", true], ["0'a bölme tanımsızdır.", true],
    ["Negatif iki sayının çarpımı negatiftir.", false], ["Bir çift sayı ile bir tek sayının toplamı tektir.", true], ["İki tek sayının toplamı tektir.", false]
  ];
  // Soru: tip "3" (3 şık), "2" (2 şık), "dy" (Doğru / Yanlış). Döner: { s (HTML), sec: [{ g, dogru }], tip }
  function karistir(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function soruUret(tip) {
    tip = tip || rs(["3", "3", "2", "dy"]);
    if (tip === "dy") {
      var dogru;
      if (Math.random() < 0.45) { var d = rs(DY); return { tip: tip, s: d[0], dogruMu: d[1], sec: [{ g: "✓ Doğru", dogru: d[1] }, { g: "✗ Yanlış", dogru: !d[1] }] }; }
      var q0 = yeniSoru(); dogru = Math.random() < 0.5;
      var deger = dogru ? q0.d : q0.sec[1 + Math.floor(Math.random() * 2)];
      return { tip: tip, s: q0.s.replace("= ?", "= " + sy(deger)), dogruMu: dogru, kaynak: q0, sec: [{ g: "✓ Doğru", dogru: dogru }, { g: "✗ Yanlış", dogru: !dogru }] };
    }
    var q = yeniSoru(), secs = q.sec.slice(0, tip === "2" ? 2 : 3).map(function (v, i) { return { g: sy(v), dogru: i === 0, v: v }; });
    return { tip: tip, s: q.s, d: q.d, sec: karistir(secs), kaynak: q };
  }

  // ---- Kayıt ----
  function oku() {
    var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; }
    k.altin = k.altin || 0; k.sahip = k.sahip || { tosbaga: 1 }; k.araba = k.sahip[k.araba] ? k.araba : "tosbaga";
    k.gel = k.gel || {}; ["motor", "susp", "lastik", "depo"].forEach(function (g) { k.gel[g] = k.gel[g] || 0; });
    k.rekor = k.rekor || 0; if (!k.sv) k.sv = "kolay"; if (k.ses === undefined) k.ses = true;
    return k;
  }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }
  var SAYILDI = {};
  function say(yol, b) { if (SAYILDI[yol]) return; SAYILDI[yol] = 1; if (window.KK_SAY) window.KK_SAY(yol, b); }

  // ---- Arabalar (kendi çizimimiz; ölçüler metre, gövde merkezine göre, y yukarı) ----
  var ARABALAR = [
    { id: "tosbaga", ad: "Tosbağa", fiyat: 0, renk: "#e0a52e", koyu: "#a8741a", yazi: "Yavaş ama dengeli; ilk araban.",
      motor: 12, vmax: 10, mu: 1.0, k: 260, c: 18, depo: 70, hava: 3.2, r: 0.42, tek: [[-1.05, -0.5], [1.05, -0.5]], bas: [-0.35, 1.05],
      govde: [[-1.5, -0.35], [1.5, -0.35], [1.55, 0.1], [0.7, 0.3], [0.35, 0.75], [-0.8, 0.75], [-1.25, 0.35], [-1.55, 0.1]], cam: [[0.25, 0.68], [0.55, 0.32], [-0.05, 0.32], [-0.05, 0.68]] },
    { id: "simsek", ad: "Şimşek", fiyat: 3000, renk: "#d64545", koyu: "#8f2a2a", yazi: "Hızlı ve alçak; düzlükte uçar, yokuşta dikkat.",
      motor: 17, vmax: 15, mu: 0.95, k: 300, c: 20, depo: 65, hava: 3.6, r: 0.4, tek: [[-1.2, -0.42], [1.2, -0.42]], bas: [-0.25, 0.8],
      govde: [[-1.7, -0.3], [1.75, -0.3], [1.8, -0.05], [0.9, 0.15], [0.4, 0.5], [-0.7, 0.5], [-1.4, 0.2], [-1.75, 0.15]], cam: [[0.3, 0.45], [0.7, 0.17], [-0.1, 0.17], [-0.1, 0.45]] },
    { id: "jip", ad: "Dağ Jipi", fiyat: 8000, renk: "#3f7a3a", koyu: "#27502a", yazi: "Büyük lastikler, güçlü motor; dağın adamı.",
      motor: 19, vmax: 12.5, mu: 1.35, k: 240, c: 18, depo: 85, hava: 3.4, r: 0.52, tek: [[-1.15, -0.6], [1.15, -0.6]], bas: [-0.3, 1.2],
      govde: [[-1.55, -0.4], [1.55, -0.4], [1.6, 0.25], [0.75, 0.35], [0.6, 0.9], [-1.3, 0.9], [-1.55, 0.6]], cam: [[0.5, 0.82], [0.62, 0.4], [0.0, 0.4], [0.0, 0.82]] },
    { id: "dev", ad: "Dev Teker", fiyat: 15000, renk: "#2f6fd6", koyu: "#1d4a94", yazi: "Kocaman tekerlekler her tepeyi aşar; ters dönmemeye bak!",
      motor: 23, vmax: 14, mu: 1.45, k: 220, c: 16, depo: 95, hava: 3.0, r: 0.78, tek: [[-1.35, -0.85], [1.35, -0.85]], bas: [-0.25, 1.15],
      govde: [[-1.6, -0.3], [1.65, -0.3], [1.7, 0.2], [0.8, 0.35], [0.55, 0.85], [-0.95, 0.85], [-1.4, 0.4], [-1.65, 0.2]], cam: [[0.45, 0.78], [0.65, 0.38], [-0.05, 0.38], [-0.05, 0.78]] }
  ];
  var ARABA = {}; ARABALAR.forEach(function (a) { ARABA[a.id] = a; });
  var GELISTIR = [
    { id: "motor", ad: "Motor", ikon: "⚙️", yazi: "Daha güçlü ve hızlı" },
    { id: "susp", ad: "Süspansiyon", ikon: "🌀", yazi: "Daha az zıplar, iyi iner" },
    { id: "lastik", ad: "Lastik", ikon: "🛞", yazi: "Yokuşta daha iyi tutunur" },
    { id: "depo", ad: "Depo", ikon: "⛽", yazi: "Daha çok benzin alır" }
  ];
  var GEL_FIYAT = [200, 500, 1000, 1800, 2800, 4000], GEL_EN = GEL_FIYAT.length;

  function ozellik() { // seçili araba + geliştirmeler
    var a = ARABA[K.araba], g = K.gel;
    return { a: a, motor: a.motor * (1 + 0.13 * g.motor), vmax: a.vmax * (1 + 0.07 * g.motor), mu: a.mu + 0.09 * g.lastik,
      k: a.k * (1 + 0.04 * g.susp), c: a.c * (1 + 0.14 * g.susp), depo: a.depo * (1 + 0.18 * g.depo), hava: a.hava * (1 + 0.04 * g.susp) };
  }

  // ---- Ses ----
  var ses = null;
  function ton(c, fr, bas, sure, tip, sid) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(fr, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(sid || 0.2, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    altin: function (c, n) { var f = 1 + Math.min(n, 14) * 0.045; ton(c, 1568 * f, 0, 0.06, "square", 0.035); ton(c, 2349 * f, 0.035, 0.11, "triangle", 0.07); ton(c, 3136 * f, 0.06, 0.08, "sine", 0.03); },
    buyuk: function (c) { [1319, 1568, 2093, 2637].forEach(function (fr, i) { ton(c, fr, i * 0.05, 0.12, "triangle", 0.09); ton(c, fr * 1.5, i * 0.05 + 0.02, 0.08, "square", 0.02); }); },
    dogru: function (c) { ton(c, 784, 0, 0.16, "triangle", 0.22); ton(c, 1175, 0.09, 0.28, "triangle", 0.2); ton(c, 2349, 0.12, 0.2, "sine", 0.04); },
    yanlis: function (c) {
      var t0 = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(190, t0); o.frequency.exponentialRampToValueAtTime(55, t0 + 0.28);
      f.type = "lowpass"; f.frequency.setValueAtTime(900, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
      o.connect(f); f.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.35);
    },
    benzin: function (c) { for (var i = 0; i < 6; i++) ton(c, 500 + i * 90, i * 0.06, 0.09, "triangle", 0.08); },
    carpma: function (c) { ton(c, 120, 0, 0.35, "sawtooth", 0.25); ton(c, 80, 0.05, 0.4, "square", 0.12); },
    rekor: function (c) { [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); }); [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); }); }
  };
  function cal(ad, n) {
    if (!K.ses) return;
    try { if (!ses) ses = new (window.AudioContext || window.webkitAudioContext)(); if (ses.state === "suspended") ses.resume(); SESLER[ad](ses, n || 0); } catch (e) {}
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

  // ---- Yol ----
  var Y = null; // { p1, p2, p3, ist: [{ x, soru, gecti }], tab: [{ x, gecti }], alt: [{ x, y, v, alindi }] }
  function yolKur() {
    Y = { p1: Math.random() * 6.28, p2: Math.random() * 6.28, p3: Math.random() * 6.28, ist: [], tab: [], alt: [] };
    var x = 200, ilk = true;
    while (x < 30000) { Y.ist.push({ x: x, soru: !ilk && Math.random() < 0.55 }); ilk = false; x += rnd(270, 370); }
    x = 120;
    while (x < 30000) { if (!Y.ist.some(function (s) { return Math.abs(s.x - x) < 45; })) Y.tab.push({ x: x }); x += rnd(240, 360); }
    x = 25;
    while (x < 30000) {
      var n = rnd(5, 9), bos = Y.ist.concat(Y.tab).some(function (s) { return Math.abs(s.x - x) < 20 || Math.abs(s.x - (x + n * 1.5)) < 20; });
      if (!bos) {
        var buyukMu = Math.random() < 0.08;
        for (var i = 0; i < n; i++) { var cx2 = x + i * 1.5; Y.alt.push({ x: cx2, y: zemin(cx2) + 1.1, v: buyukMu && i === Math.floor(n / 2) ? 25 : 1 }); }
      }
      x += n * 1.5 + rnd(22, 50);
    }
  }
  function duzluk(x) {
    var f = 1;
    for (var i = 0; i < Y.ist.length; i++) { var d = Math.abs(Y.ist[i].x - x); if (d < 35) { var t = d / 35; f = Math.min(f, t * t * (3 - 2 * t)); } if (Y.ist[i].x > x + 40) break; }
    return f;
  }
  function zemin(x) {
    if (x < 0) return zemin(0) - x * 2.5;
    var bas = Math.min(1, x / 45); bas = bas * bas;
    var A = (1 + Math.min(x / 350, 3.2)) * bas * duzluk(x), T = Math.min(1, x / 1200) * bas * duzluk(x);
    return A * (1.0 * Math.sin(0.08 * x + Y.p1) + 2.0 * Math.sin(0.031 * x + Y.p2) + 0.35 * Math.sin(0.19 * x + Y.p3) - 1.0 * Math.sin(Y.p1) - 2.0 * Math.sin(Y.p2) - 0.35 * Math.sin(Y.p3)) +
      T * 0.7 * Math.sin(0.33 * x + Y.p3) * Math.max(0, Math.sin(0.013 * x + Y.p1));
  }
  function egim(x) { return (zemin(x + 0.05) - zemin(x - 0.05)) / 0.1; }

  // ---- Fizik ----
  var A = null; // araba durumu
  var G = 15, DT = 1 / 240;
  function arabaKur() {
    var o = ozellik(), a = o.a;
    A = { o: o, x: 6, y: zemin(6) + a.r - a.tek[0][1] + 0.05, vx: 0, vy: 0, ang: 0, w: 0, teker: 0, yerde: false, benzin: o.depo, gaz: 0, fren: 0 };
  }
  function dunya(px, py) { var c = Math.cos(A.ang), s = Math.sin(A.ang); return [A.x + px * c - py * s, A.y + px * s + py * c]; }
  function temas(px, py, r, teker, F) {
    var P = dunya(px, py), gy = zemin(P[0]), sl = egim(P[0]), nl = Math.sqrt(1 + sl * sl);
    var nx = -sl / nl, ny = 1 / nl, tx = 1 / nl, ty = sl / nl;
    var d = (P[1] - gy) / nl, pen = r - d;
    if (pen <= 0) return false;
    var rx = P[0] - A.x, ry = P[1] - A.y, vx = A.vx - A.w * ry, vy = A.vy + A.w * rx;
    var vn = vx * nx + vy * ny, vt = vx * tx + vy * ty, o = A.o;
    var Fn = Math.max(0, o.k * pen * (teker ? 1 : 3) - o.c * vn), Ft = 0, lim = (teker ? o.mu : 0.6) * Fn;
    if (teker) {
      if (A.gaz) Ft = o.motor * 0.5 * Math.max(0, 1 - vt / o.vmax);
      else if (A.fren) Ft = vt > 0.4 ? -lim : -o.motor * 0.3 * Math.max(0, 1 + vt / (o.vmax * 0.35));
      else Ft = -vt * 0.08 * Fn;
      Ft = Math.max(-lim, Math.min(lim, Ft));
      F.yerde = true; F.vt = vt;
    } else Ft = Math.max(-lim, Math.min(lim, -vt * 25));
    var fx = Fn * nx + Ft * tx, fy = Fn * ny + Ft * ty;
    F.fx += fx; F.fy += fy; F.t += rx * fy - ry * fx;
    return true;
  }
  function fizikAdim() {
    var a = A.o.a, F = { fx: 0, fy: 0, t: 0, yerde: false, vt: 0 };
    a.tek.forEach(function (p) { temas(p[0], p[1], a.r, true, F); });
    a.govde.forEach(function (p) { temas(p[0], p[1], 0.04, false, F); });
    A.yerde = F.yerde;
    if (!F.yerde) A.w += (A.gaz ? 1 : A.fren ? -1 : 0) * A.o.hava * DT;
    A.vx += F.fx * DT; A.vy += (F.fy - G) * DT; A.w += F.t / 1.1 * DT;
    A.w *= 1 - 0.25 * DT;
    A.x += A.vx * DT; A.y += A.vy * DT; A.ang += A.w * DT;
    A.teker -= (F.yerde ? F.vt : (A.gaz ? 8 : 0)) / a.r * DT;
    var B = dunya(a.bas[0], a.bas[1]);
    if (B[1] - zemin(B[0]) < 0.22) return "kafa";
    return null;
  }

  // ---- Oyun ----
  var O = null, raf = null, sonZ = 0;
  function oyunBasla() {
    yolKur(); arabaKur();
    O = { mod: "yol", altin: 0, enX: A.x, kat2: 0, seri: 0, combo: 0, comboZ: 0, yanlisSeri: 0, durduZ: 0, mesajlar: [], bitti: false, kamX: A.x, kamY: A.y };
    say("olay/ralli/basla-" + K.sv, "Matematik Rallisi");
    ekranOyun();
    sonZ = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(kare);
  }
  function kare(t) {
    if (!O || O.bitti) return;
    var dt = Math.min(0.05, (t - sonZ) / 1000); sonZ = t;
    if (O.mod === "yol") guncelle(dt);
    ciz();
    raf = requestAnimationFrame(kare);
  }
  function guncelle(dt) {
    A.gaz = A.benzin > 0 && TUS.gaz ? 1 : 0; A.fren = TUS.fren ? 1 : 0;
    var n = Math.round(dt / DT);
    for (var i = 0; i < n; i++) { var s = fizikAdim(); if (s) { bitir(s); return; } }
    A.benzin = Math.max(0, A.benzin - (0.6 + 1.8 * A.gaz) * dt);
    if (O.kat2 > 0) O.kat2 = Math.max(0, O.kat2 - dt);
    if (O.comboZ > 0) { O.comboZ -= dt; if (O.comboZ <= 0) O.combo = 0; }
    O.enX = Math.max(O.enX, A.x);
    // altınlar
    var a = A.o.a, noktalar = [[A.x, A.y], dunya(a.tek[0][0], a.tek[0][1]), dunya(a.tek[1][0], a.tek[1][1]), dunya(a.bas[0], a.bas[1])];
    for (var j = 0; j < Y.alt.length; j++) {
      var c = Y.alt[j]; if (c.x < A.x - 5) continue; if (c.x > A.x + 5) break; if (c.alindi) continue;
      if (noktalar.some(function (p) { return (p[0] - c.x) * (p[0] - c.x) + (p[1] - c.y) * (p[1] - c.y) < 1.1; })) {
        c.alindi = true; var v = c.v * (O.kat2 > 0 ? 2 : 1); O.altin += v; O.combo++; O.comboZ = 1.2;
        cal(c.v > 1 ? "buyuk" : "altin", O.combo);
        if (c.v > 1) yazi("+" + v + " 🪙", c.x, c.y);
      }
    }
    // tabela ve istasyon
    Y.tab.forEach(function (s) { if (!s.gecti && A.x > s.x) { s.gecti = true; soruAc("bonus"); } });
    Y.ist.forEach(function (s) {
      if (!s.gecti && A.x > s.x) {
        s.gecti = true;
        if (s.soru) soruAc("benzin");
        else { A.benzin = A.o.depo; cal("benzin"); mesaj("⛽ Depo doldu!"); }
      }
    });
    // benzin bitti ve durdu
    if (A.benzin <= 0 && Math.abs(A.vx) < 0.3 && A.yerde) { O.durduZ += dt; if (O.durduZ > 1.5) bitir("benzin"); } else O.durduZ = 0;
    hudYaz();
  }
  var mesajZ = null;
  function mesaj(m) {
    var el = kok.querySelector(".rl-mesaj"); if (!el) return;
    el.innerHTML = m; el.classList.add("gorun");
    clearTimeout(mesajZ); mesajZ = setTimeout(function () { el.classList.remove("gorun"); }, 2000);
  }
  function yazi(m, x, y) { O.mesajlar.push({ m: m, x: x, y: y, t: 1.2 }); }

  // ---- Sorular (tabela ve istasyon) ----
  function soruAc(tur) {
    O.mod = "soru"; TUS.gaz = TUS.fren = false;
    var q = soruUret(), el = kok.querySelector(".rl-soru");
    O.soru = { q: q, tur: tur };
    var ust = tur === "bonus" ? "❓ Bonus sorusu" + (q.tip === "dy" ? " · Doğru mu, yanlış mı?" : "") : "⛽ Benzin istasyonu" + (q.tip === "dy" ? " · Doğru mu, yanlış mı?" : "") +
      (tur === "benzin" ? '<small>Doğru cevap depoyu doldurur' + (O.yanlisSeri ? " (şu an peş peşe " + O.yanlisSeri + " yanlış)" : "") + '.</small>' : "");
    el.innerHTML = '<div class="rl-soru-kutu ' + tur + '"><div class="rl-soru-ust">' + ust + '</div><div class="rl-soru-metin">' + q.s + (q.tip === "dy" ? "" : "") + '</div>' +
      '<div class="rl-secenekler s' + q.sec.length + '">' + q.sec.map(function (c, i) { return '<button type="button" class="rl-sec" data-sec="' + i + '"><kbd>' + (i + 1) + '</kbd>' + c.g + '</button>'; }).join("") + '</div><div class="rl-soru-not"></div></div>';
    el.hidden = false; kok.querySelector(".rl-alan").classList.add("soruda");
    var b = el.querySelector(".rl-sec"); if (b) b.focus({ preventScroll: true });
  }
  function cevapla(i) {
    if (!O || O.mod !== "soru" || O.soru.bitti) return;
    var S2 = O.soru, q = S2.q, c = q.sec[i], el = kok.querySelector(".rl-soru"), not = el.querySelector(".rl-soru-not"), m = "";
    S2.bitti = true;
    el.querySelectorAll(".rl-sec").forEach(function (b, n) { b.disabled = true; if (q.sec[n].dogru) b.classList.add("dogru"); else if (n === i) b.classList.add("yanlis"); });
    if (c.dogru) {
      cal("dogru");
      if (S2.tur === "bonus") {
        if (Math.random() < 0.5) { O.kat2 = 20; m = "✓ Doğru! <b>Altın ×2</b> · 20 saniye boyunca topladığın altın iki katı."; }
        else { O.altin += 100; m = "✓ Doğru! <b>+100 🪙</b>"; setTimeout(function () { cal("buyuk"); }, 250); }
      } else { O.yanlisSeri = 0; A.benzin = A.o.depo; m = "✓ Doğru! ⛽ <b>Depo tam doldu.</b>"; setTimeout(function () { cal("benzin"); }, 250); }
    } else {
      cal("yanlis");
      var dogrusu = q.tip === "dy" ? (q.dogruMu ? "Bu ifade doğruydu." : "Bu ifade yanlıştı.") + (q.kaynak ? " Doğrusu: " + q.kaynak.s.replace("= ?", "= " + sy(q.kaynak.d)) : "") : "Doğrusu: " + sy(q.d);
      if (S2.tur === "bonus") m = "✗ " + dogrusu + " Bonus kaçtı.";
      else {
        O.yanlisSeri = Math.min(3, O.yanlisSeri + 1);
        var yuzde = [100, 80, 60, 40][O.yanlisSeri];
        A.benzin = Math.max(A.benzin, A.o.depo * yuzde / 100);
        m = "✗ " + dogrusu + " ⛽ Depo <b>%" + yuzde + "</b> doldu" + (O.yanlisSeri > 1 ? " (peş peşe " + O.yanlisSeri + " yanlış)" : "") + ".";
      }
    }
    not.innerHTML = "<p>" + m + "</p>"; kok.querySelector(".rl-alan").classList.add("cevaplandi");
    not.insertAdjacentHTML("beforeend", '<button type="button" class="btn birincil rl-devam" data-devam>Devam →</button><small class="rl-devam-ipucu">ya da hemen gaza bas (→ / ↑ / ▶ Gaz), hız kaybetmezsin</small>');
    var dv = not.querySelector("[data-devam]"); if (dv) dv.focus({ preventScroll: true });
    hudYaz();
  }
  function devam() {
    if (!O || O.mod !== "soru") return;
    kok.querySelector(".rl-soru").hidden = true; kok.querySelector(".rl-alan").classList.remove("soruda", "cevaplandi"); O.mod = "yol"; O.soru = null; sonZ = performance.now();
  }

  function bitir(neden) {
    if (O.bitti) return;
    O.bitti = true; O.mod = "bitti"; cancelAnimationFrame(raf); ciz();
    var m = Math.floor(O.enX - 6), eski = K.rekor, yeni = m > eski && m > 0;
    K.altin += O.altin; if (yeni) K.rekor = m; yaz();
    cal(neden === "kafa" ? "carpma" : "yanlis");
    if (yeni && m >= 100) setTimeout(function () { cal("rekor"); yildizYagmuru("🏁 Yeni rekor: " + m + " m! Harikasın!"); }, 400);
    var el = kok.querySelector(".rl-soru");
    el.innerHTML = '<div class="rl-soru-kutu bitti"><div class="rl-soru-ust">' + (neden === "kafa" ? "💥 Araba ters döndü!" : "⛽ Benzin bitti!") + '</div>' +
      '<div class="rl-sonuc"><span>📏 <b>' + m + ' m</b></span><span>🪙 <b>+' + O.altin + '</b></span></div>' +
      '<p>' + (yeni ? "🏁 Yeni rekor!" : "Rekorun: " + eski + " m") + ' · Toplam altının: ' + K.altin + ' 🪙</p>' +
      '<div class="rl-dugmeler"><button type="button" class="btn birincil" data-basla>🔁 Yeniden</button><button type="button" class="btn" data-garaj>🔧 Garaj</button></div></div>';
    el.hidden = false; kok.querySelector(".rl-alan").classList.add("soruda");
    say("olay/ralli/bitti-" + (neden === "kafa" ? "devrildi" : "benzin"), "Ralli bitti");
  }

  // ---- Ekranlar ----
  function ekranOyun() {
    kok.innerHTML = '<div class="rl-hud"><div class="rl-benzin" title="Benzin"><span>⛽</span><div class="rl-bar"><i></i></div></div>' +
      '<span class="rl-altin">🪙 0</span><span class="rl-mesafe">📏 0 m</span><span class="rl-kat" hidden>×2</span>' +
      '<button type="button" class="rl-ikon" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button><button type="button" class="rl-ikon" data-garaj aria-label="Garaja dön">🔧</button></div>' +
      '<div class="rl-alan"><canvas class="rl-tuval" aria-label="Oyun alanı"></canvas><div class="rl-mesaj" role="status"></div><div class="rl-soru" hidden></div>' +
      '<button type="button" class="rl-pedal fren" data-pedal="fren" aria-label="Fren / geri">◀<small>Fren</small></button>' +
      '<button type="button" class="rl-pedal gaz" data-pedal="gaz" aria-label="Gaz">▶<small>Gaz</small></button></div>' +
      '<p class="rl-not">Gaz: → ya da ↑ · Fren / geri: ← ya da ↓ (telefonda alttaki düğmeler). Havadayken gaz arabayı geriye, fren öne yatırır. ' +
      '❓ tabelada doğru cevap bonus verir; ⛽ istasyonda doğru cevap depoyu doldurur. Araba ters dönerse ya da benzin biterse yolculuk biter.</p>';
    boyutla(); hudYaz();
    var ust = kok.getBoundingClientRect().top;
    if (ust < 0 || ust > 140) kok.scrollIntoView({ behavior: AZ_HAREKET ? "auto" : "smooth", block: "start" });
  }
  function hudYaz() {
    if (!O || !A) return;
    var b = kok.querySelector(".rl-bar i"); if (!b) return;
    var oran = A.benzin / A.o.depo;
    b.style.width = Math.round(oran * 100) + "%"; b.className = oran < 0.2 ? "az" : "";
    kok.querySelector(".rl-altin").textContent = "🪙 " + O.altin;
    var sonraki = Y.ist.filter(function (s) { return s.x > A.x; })[0];
    kok.querySelector(".rl-mesafe").textContent = "📏 " + Math.max(0, Math.floor(O.enX - 6)) + " m" + (sonraki ? " · ⛽ " + Math.ceil(sonraki.x - A.x) + " m" : "");
    var k2 = kok.querySelector(".rl-kat"); k2.hidden = !(O.kat2 > 0); if (O.kat2 > 0) k2.textContent = "×2 · " + Math.ceil(O.kat2) + " sn";
  }

  function garajCiz() {
    cancelAnimationFrame(raf); O = null; TUS.gaz = TUS.fren = false;
    var o = ozellik();
    kok.innerHTML = '<div class="rl-garaj-ust"><h2>🔧 Garaj</h2><span class="rl-servet">🪙 ' + K.altin + '</span><span class="rl-rekor">🏁 Rekor ' + K.rekor + ' m</span>' +
      '<button type="button" class="rl-ikon" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button></div>' +
      '<div class="rl-seviye" role="group" aria-label="Soru seviyesi"><span>Sorular:</span>' + ["kolay", "orta", "zor"].map(function (s) { return '<button type="button" data-sv="' + s + '" class="' + (K.sv === s ? "secili" : "") + '">' + SV_AD[s] + '</button>'; }).join("") + '</div>' +
      '<button type="button" class="btn birincil rl-basla" data-basla>🚙 Yola çık</button>' +
      '<h3>Arabalar</h3><div class="rl-arabalar">' + ARABALAR.map(function (a) {
        var var1 = K.sahip[a.id], secili = K.araba === a.id;
        return '<div class="rl-araba' + (secili ? " secili" : "") + '"><canvas data-onizle="' + a.id + '" width="160" height="90"></canvas><b>' + a.ad + '</b><small>' + a.yazi + '</small>' +
          (secili ? '<span class="rl-etiket">✓ Seçili</span>' : var1 ? '<button type="button" class="btn" data-araba="' + a.id + '">Seç</button>' :
            '<button type="button" class="btn" data-al="' + a.id + '"' + (K.altin < a.fiyat ? " disabled" : "") + '>Al · ' + a.fiyat + ' 🪙</button>') + '</div>';
      }).join("") + '</div>' +
      '<h3>Geliştirmeler <small>(bütün arabalarda geçerli)</small></h3><div class="rl-gelistir">' + GELISTIR.map(function (g) {
        var s = K.gel[g.id], f = GEL_FIYAT[s];
        return '<div class="rl-gel"><span class="rl-gel-ikon">' + g.ikon + '</span><div><b>' + g.ad + '</b><small>' + g.yazi + '</small><span class="rl-nokta">' + "●".repeat(s) + "○".repeat(GEL_EN - s) + '</span></div>' +
          (s >= GEL_EN ? '<span class="rl-etiket">En üst</span>' : '<button type="button" class="btn" data-gel="' + g.id + '"' + (K.altin < f ? " disabled" : "") + '>' + f + ' 🪙</button>') + '</div>';
      }).join("") + '</div>' +
      '<p class="rl-not">Altınlar yolda toplanır; ❓ bonus tabelalarında doğru cevap altını ×2 yapar ya da +100 verir. Kayıt yok; altının ve rekorun sadece bu cihazda saklanır. ' +
      '<button type="button" class="rl-link" data-sifirla>↺ Baştan başla</button></p>';
    kok.querySelectorAll("[data-onizle]").forEach(function (cv) {
      var c = cv.getContext("2d"), a = ARABA[cv.getAttribute("data-onizle")], dpr = window.devicePixelRatio || 1;
      cv.width = 160 * dpr; cv.height = 90 * dpr; cv.style.width = "160px"; cv.style.height = "90px";
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      arabaResmi(c, a, 80, 58, 26, 0, 0);
    });
  }

  // ---- Çizim ----
  var tuval = null, cx = null, W = 0, H = 0, PPM = 28;
  function boyutla() {
    tuval = kok.querySelector(".rl-tuval"); if (!tuval) return;
    cx = tuval.getContext("2d");
    var w = tuval.parentNode.clientWidth || 600, h = Math.round(w < 560 ? Math.min(430, w * 1.02) : Math.min(420, Math.max(250, w * 0.6))), dpr = window.devicePixelRatio || 1;
    W = w; H = h; tuval.style.width = w + "px"; tuval.style.height = h + "px"; tuval.width = w * dpr; tuval.height = h * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    PPM = Math.max(17, Math.min(34, w / 21));
    if (O) ciz();
  }
  function arabaResmi(c, a, sx, sy2, ppm, ang, tekerAci) {
    c.save(); c.translate(sx, sy2); c.rotate(-ang); c.scale(ppm, -ppm); c.lineJoin = "round";
    // sürücü
    c.fillStyle = "#f2c9a0"; c.beginPath(); c.arc(a.bas[0], a.bas[1], 0.24, 0, 7); c.fill();
    c.fillStyle = "#3a2a1a"; c.beginPath(); c.arc(a.bas[0], a.bas[1] + 0.06, 0.25, 0.15, Math.PI - 0.15); c.fill();
    c.fillStyle = "#f6f6f6"; c.beginPath(); c.arc(a.bas[0] + 0.12, a.bas[1] + 0.03, 0.05, 0, 7); c.fill();
    // gövde
    c.fillStyle = a.renk; c.strokeStyle = a.koyu; c.lineWidth = 0.07;
    c.beginPath(); a.govde.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(200,230,255,.85)"; c.beginPath(); a.cam.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill();
    c.fillStyle = "#ffe28a"; c.beginPath(); c.arc(a.govde[1][0] - 0.05, a.govde[1][1] + 0.22, 0.09, 0, 7); c.fill();
    // tekerlekler
    a.tek.forEach(function (p) {
      c.fillStyle = "#2a2a2a"; c.beginPath(); c.arc(p[0], p[1], a.r, 0, 7); c.fill();
      c.fillStyle = "#9aa0a8"; c.beginPath(); c.arc(p[0], p[1], a.r * 0.5, 0, 7); c.fill();
      c.strokeStyle = "#5d636b"; c.lineWidth = 0.06;
      for (var k = 0; k < 3; k++) { var q = tekerAci + k * 2.094; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(q) * a.r * 0.5, p[1] + Math.sin(q) * a.r * 0.5); c.stroke(); }
    });
    c.restore();
  }
  function ciz() {
    if (!cx || !A) return;
    var koyu = document.documentElement.getAttribute("data-theme") === "dark" || (document.documentElement.getAttribute("data-theme") !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    // kamera
    var hx = A.x + (A.vx > 0 ? Math.min(4, A.vx * 0.3) : 0);
    O.kamX += (hx - O.kamX) * 0.12; O.kamY += (A.y - O.kamY) * 0.08;
    var x0 = O.kamX - (W * 0.33) / PPM, y0 = O.kamY - (H * 0.45) / PPM;
    function SX(x) { return (x - x0) * PPM; } function SY(y) { return H - (y - y0) * PPM; }
    // gök
    var gk = cx.createLinearGradient(0, 0, 0, H);
    if (koyu) { gk.addColorStop(0, "#14213a"); gk.addColorStop(1, "#2a3a5a"); } else { gk.addColorStop(0, "#8cc8f0"); gk.addColorStop(1, "#dff1fb"); }
    cx.fillStyle = gk; cx.fillRect(0, 0, W, H);
    // uzak tepeler
    cx.fillStyle = koyu ? "#24324a" : "#b9dcc0";
    cx.beginPath(); cx.moveTo(0, H);
    for (var px = 0; px <= W; px += 8) { var ux = (px + x0 * PPM * 0.3) / 60; cx.lineTo(px, H * 0.55 + Math.sin(ux) * 22 + Math.sin(ux * 0.37 + 1) * 30); }
    cx.lineTo(W, H); cx.fill();
    // zemin
    cx.beginPath(); cx.moveTo(0, H);
    for (px = 0; px <= W + 4; px += 4) cx.lineTo(px, SY(zemin(x0 + px / PPM)));
    cx.lineTo(W, H); cx.closePath();
    cx.fillStyle = koyu ? "#5a4228" : "#9a6b3c"; cx.fill();
    cx.beginPath();
    for (px = 0; px <= W + 4; px += 4) { var yy = SY(zemin(x0 + px / PPM)); if (px) cx.lineTo(px, yy); else cx.moveTo(px, yy); }
    cx.strokeStyle = koyu ? "#3f8a3a" : "#5bb04a"; cx.lineWidth = Math.max(5, PPM * 0.3); cx.stroke();
    var x1 = x0 + W / PPM;
    // 100 m işaretleri
    for (var m = Math.ceil((x0 - 6) / 100) * 100; m + 6 < x1; m += 100) if (m > 0) {
      var mx = SX(m + 6), my = SY(zemin(m + 6));
      cx.fillStyle = "#fff"; cx.fillRect(mx - 1, my - 34, 3, 34); cx.fillStyle = "#e05a2e"; cx.fillRect(mx + 2, my - 34, 30, 14);
      cx.fillStyle = "#fff"; cx.font = "700 10px Inter, system-ui, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(m + "m", mx + 17, my - 27);
    }
    // istasyonlar
    Y.ist.forEach(function (s) {
      if (s.x < x0 - 10 || s.x > x1 + 10) return;
      var bx = SX(s.x), by = SY(zemin(s.x)), u = PPM;
      cx.fillStyle = koyu ? "#2c3442" : "#f3f3f3"; cx.fillRect(bx - 2.6 * u, by - 2.6 * u, 3.2 * u, 2.6 * u);
      cx.fillStyle = "#d64545"; cx.fillRect(bx - 2.9 * u, by - 3.1 * u, 3.8 * u, 0.6 * u);
      cx.fillStyle = "#e0a52e"; cx.fillRect(bx + 1.2 * u, by - 1.6 * u, 0.6 * u, 1.6 * u);
      cx.font = Math.round(u * 1.1) + "px system-ui, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
      cx.fillText("⛽", bx - 1.0 * u, by - 1.35 * u);
      if (s.soru && !s.gecti) { cx.fillStyle = "#fff"; cx.font = "700 " + Math.round(u * 0.42) + "px Inter, sans-serif"; cx.fillText("❓ SORU", bx - 1.0 * u, by - 2.8 * u); }
    });
    // tabelalar
    Y.tab.forEach(function (s) {
      if (s.x < x0 - 5 || s.x > x1 + 5) return;
      var bx = SX(s.x), by = SY(zemin(s.x)), u = PPM;
      cx.fillStyle = "#6b4a2a"; cx.fillRect(bx - 0.08 * u, by - 2.6 * u, 0.16 * u, 2.6 * u);
      cx.fillStyle = s.gecti ? "#bbb" : "#ffd75e"; cx.strokeStyle = "#8a5a00"; cx.lineWidth = 2;
      cx.beginPath(); if (cx.roundRect) cx.roundRect(bx - 1.1 * u, by - 3.6 * u, 2.2 * u, 1.1 * u, 6); else cx.rect(bx - 1.1 * u, by - 3.6 * u, 2.2 * u, 1.1 * u); cx.fill(); cx.stroke();
      cx.fillStyle = "#3d2a00"; cx.font = "800 " + Math.round(u * 0.42) + "px Inter, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
      cx.fillText("❓ BONUS", bx, by - 3.05 * u);
    });
    // altınlar
    var parla = O.kat2 > 0, zz = performance.now() / 300;
    for (var j = 0; j < Y.alt.length; j++) {
      var c = Y.alt[j]; if (c.x < x0 - 1) continue; if (c.x > x1 + 1) break; if (c.alindi) continue;
      var r = PPM * (c.v > 1 ? 0.5 : 0.3), gx = SX(c.x), gy = SY(c.y) + Math.sin(zz + c.x) * 2, gen = Math.abs(Math.cos(zz * 0.8 + c.x * 0.5)) * 0.6 + 0.4;
      if (parla) { cx.fillStyle = "rgba(255,215,94,.35)"; cx.beginPath(); cx.arc(gx, gy, r * 1.6, 0, 7); cx.fill(); }
      cx.fillStyle = "#f5c542"; cx.strokeStyle = "#b8860b"; cx.lineWidth = 2;
      cx.beginPath(); cx.ellipse(gx, gy, r * gen, r, 0, 0, 7); cx.fill(); cx.stroke();
      if (c.v > 1) { cx.fillStyle = "#7a5200"; cx.font = "800 " + Math.round(r * 0.9) + "px Inter, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(c.v, gx, gy + 1); }
      else { cx.fillStyle = "#fff6cf"; cx.beginPath(); cx.arc(gx - r * 0.3 * gen, gy - r * 0.3, r * 0.22, 0, 7); cx.fill(); }
    }
    // araba
    arabaResmi(cx, A.o.a, SX(A.x), SY(A.y), PPM, A.ang, A.teker);
    // uçan yazılar
    O.mesajlar = O.mesajlar.filter(function (t) { t.t -= 1 / 60; return t.t > 0; });
    O.mesajlar.forEach(function (t) {
      cx.globalAlpha = Math.min(1, t.t * 1.5); cx.fillStyle = "#fff"; cx.strokeStyle = "#7a5200"; cx.lineWidth = 3;
      cx.font = "800 18px Inter, sans-serif"; cx.textAlign = "center";
      var ty = SY(t.y) - (1.2 - t.t) * 40; cx.strokeText(t.m, SX(t.x), ty); cx.fillText(t.m, SX(t.x), ty); cx.globalAlpha = 1;
    });
  }

  // ---- Kontroller ----
  var TUS = { gaz: false, fren: false };
  var GAZ = { ArrowRight: 1, ArrowUp: 1, d: 1, D: 1, w: 1, W: 1 }, FREN = { ArrowLeft: 1, ArrowDown: 1, a: 1, A: 1, s: 1, S: 1 };
  document.addEventListener("keydown", function (e) {
    if (!O) return;
    if (O.mod === "soru") {
      // Cevaptan sonra gaz tuşu doğrudan devam ettirir ve gaza basılı başlar (hız kaybı yok, 08.12.2026 kullanıcı).
      if (O.soru.bitti) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); devam(); }
        else if (GAZ[e.key]) { e.preventDefault(); devam(); TUS.gaz = true; }
        return;
      }
      var n = { "1": 0, "2": 1, "3": 2 }[e.key];
      if (n !== undefined && n < O.soru.q.sec.length) { e.preventDefault(); cevapla(n); }
      return;
    }
    if (O.mod !== "yol") return;
    if (GAZ[e.key]) { e.preventDefault(); TUS.gaz = true; } else if (FREN[e.key]) { e.preventDefault(); TUS.fren = true; }
  });
  document.addEventListener("keyup", function (e) { if (GAZ[e.key]) TUS.gaz = false; if (FREN[e.key]) TUS.fren = false; });
  kok.addEventListener("pointerdown", function (e) {
    var p = e.target.closest("[data-pedal]"); if (!p || !O) return;
    if (O.mod === "soru" && O.soru && O.soru.bitti && p.getAttribute("data-pedal") === "gaz") devam();  // telefonda gaz düğmesi de devam ettirir
    if (O.mod !== "yol") return;
    e.preventDefault(); TUS[p.getAttribute("data-pedal")] = true; p.classList.add("basili");
    try { p.setPointerCapture(e.pointerId); } catch (x) {}
    if (K.ses && !ses) { try { ses = new (window.AudioContext || window.webkitAudioContext)(); } catch (x) {} }
  });
  function birak(e) { var p = e.target.closest && e.target.closest("[data-pedal]"); if (!p) return; TUS[p.getAttribute("data-pedal")] = false; p.classList.remove("basili"); }
  kok.addEventListener("pointerup", birak); kok.addEventListener("pointercancel", birak); kok.addEventListener("lostpointercapture", birak);
  kok.addEventListener("contextmenu", function (e) { if (e.target.closest("[data-pedal]")) e.preventDefault(); });
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-basla")) { oyunBasla(); return; }
    if (b.hasAttribute("data-garaj")) { if (O && !O.bitti && O.altin) { K.altin += O.altin; yaz(); } garajCiz(); kok.scrollIntoView({ block: "start" }); return; }
    if (b.hasAttribute("data-sec")) { cevapla(+b.getAttribute("data-sec")); return; }
    if (b.hasAttribute("data-devam")) { devam(); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; return; }
    if (b.hasAttribute("data-sv")) { K.sv = b.getAttribute("data-sv"); yaz(); garajCiz(); return; }
    if (b.hasAttribute("data-araba")) { K.araba = b.getAttribute("data-araba"); yaz(); garajCiz(); return; }
    if (b.hasAttribute("data-al")) {
      var a = ARABA[b.getAttribute("data-al")]; if (K.altin < a.fiyat) return;
      K.altin -= a.fiyat; K.sahip[a.id] = 1; K.araba = a.id; yaz(); cal("buyuk"); say("olay/ralli/araba-" + a.id, "Ralli araba"); garajCiz(); return;
    }
    if (b.hasAttribute("data-gel")) {
      var g = b.getAttribute("data-gel"), f = GEL_FIYAT[K.gel[g]]; if (K.gel[g] >= GEL_EN || K.altin < f) return;
      K.altin -= f; K.gel[g]++; yaz(); cal("altin", 6); garajCiz(); return;
    }
    if (b.hasAttribute("data-sifirla")) {
      if (confirm("Bütün altının, arabaların, geliştirmelerin ve rekorun silinsin mi?")) { try { localStorage.removeItem(KAYIT); } catch (x) {} K = oku(); garajCiz(); }
    }
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { TUS.gaz = TUS.fren = false; if (O && O.mod === "yol") { O.mod = "durdu"; kok.querySelector(".rl-soru").innerHTML = '<div class="rl-soru-kutu"><div class="rl-soru-ust">⏸ Durdu</div><button type="button" class="btn birincil" data-devam>▶ Devam et</button></div>'; kok.querySelector(".rl-soru").hidden = false; kok.querySelector(".rl-alan").classList.add("soruda"); } }
  });
  // "durdu" modundan devam
  var eskiDevam = devam;
  devam = function () { if (O && O.mod === "durdu") { O.mod = "soru"; } eskiDevam(); };
  window.addEventListener("resize", function () { if (O) boyutla(); });
  window.addEventListener("blur", function () { TUS.gaz = TUS.fren = false; });

  garajCiz();
  window.KK_RALLI = { yeniSoru: yeniSoru, soruUret: soruUret, K: K, TUS: TUS, durum: function () { return { O: O, A: A, Y: Y }; }, adim: function (dt) { if (O && O.mod === "yol") guncelle(dt); }, zemin: function (x) { return zemin(x); }, cevapla: function (i) { cevapla(i); }, devam: function () { devam(); } };
})();
