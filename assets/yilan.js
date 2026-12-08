// 🐍 Sayı Yılanı (08.12.2026): üstte soru, alanda üç sayı; yılanı doğru cevabın üstünden geçir.
// Doğru sayı: yılan uzar, yeni soru. Yanlış sayı: duvara toslar, bir can gider. Kendini ısırırsa da can gider.
// Kenarlardan çıkan yılan karşı taraftan girer. Kayıt sadece cihazda: localStorage → kk-yilan-v1 → { sv, ses, rekor: { kolay, orta, zor } }
(function () {
  "use strict";
  var kok = document.getElementById("yl");
  if (!kok) return;

  var KAYIT = "kk-yilan-v1", N = 12, CAN = 3;
  var HIZ = { kolay: 270, orta: 220, zor: 180 }, HIZ_EN_AZ = 115;
  var SV_AD = { kolay: "Kolay", orta: "Orta", zor: "Zor" };
  var AZ_HAREKET = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function oku() { var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; } k.rekor = k.rekor || {}; if (!k.sv) k.sv = "kolay"; if (k.ses === undefined) k.ses = true; return k; }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }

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

  // ---- Ses (Hızlı Test'tekiyle aynı doğru / yanlış; Web Audio, dosya yok) ----
  var ses = null;
  function ton(c, fr, bas, sure, tip, sid) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(fr, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(sid || 0.2, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    dogru: function (c) { ton(c, 784, 0, 0.16, "triangle", 0.22); ton(c, 1175, 0.09, 0.28, "triangle", 0.2); ton(c, 2349, 0.12, 0.2, "sine", 0.04); },
    yanlis: function (c) {
      var t0 = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(190, t0); o.frequency.exponentialRampToValueAtTime(55, t0 + 0.28);
      f.type = "lowpass"; f.frequency.setValueAtTime(900, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
      o.connect(f); f.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.35);
      var n = Math.floor(c.sampleRate * 0.09), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      var src = c.createBufferSource(), f2 = c.createBiquadFilter(), g2 = c.createGain();
      src.buffer = buf; f2.type = "lowpass"; f2.frequency.value = 600; g2.gain.value = 0.6;
      src.connect(f2); f2.connect(g2); g2.connect(c.destination); src.start(t0);
    },
    rekor: function (c) {
      [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); });
      [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); });
    },
    bitti: function (c) { [392, 330, 262].forEach(function (fr, i) { ton(c, fr, i * 0.2, 0.3, "triangle", 0.18); }); }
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

  // ---- Ekran ----
  kok.innerHTML =
    '<div class="yl-ust"><div class="yl-seviye" role="group" aria-label="Seviye">' +
    ["kolay", "orta", "zor"].map(function (s) { return '<button type="button" data-sv="' + s + '">' + SV_AD[s] + '</button>'; }).join("") +
    '</div><button type="button" class="yl-ikon-btn" data-dur aria-label="Duraklat">⏸</button><button type="button" class="yl-ikon-btn" data-ses aria-label="Sesi aç/kapat"></button></div>' +
    '<div class="yl-durum"><span id="yl-can"></span><span id="yl-puan"></span><span id="yl-rekor"></span></div>' +
    '<div class="yl-soru" id="yl-soru">Yılanı doğru cevabın üstünden geçir!</div>' +
    '<div class="yl-alan" id="yl-alan"><canvas id="yl-tuval" aria-label="Oyun alanı"></canvas><div class="yl-perde" id="yl-perde"></div></div>' +
    '<div class="yl-oklar" aria-label="Yön düğmeleri">' +
    '<button type="button" data-yon="0,-1" aria-label="Yukarı">▲</button><button type="button" data-yon="-1,0" aria-label="Sola">◀</button>' +
    '<button type="button" data-yon="1,0" aria-label="Sağa">▶</button><button type="button" data-yon="0,1" aria-label="Aşağı">▼</button></div>' +
    '<p class="yl-not">Ok tuşları ya da W A S D (bilgisayar), parmakla kaydırma ya da ok düğmeleri (telefon). Boşluk tuşu duraklatır. Kenardan çıkan yılan karşı taraftan girer. Yanlış sayı duvardır: toslarsan bir can gider; kendini ısırırsan da. ' + CAN + ' can biter, oyun biter.</p>';

  var tuval = document.getElementById("yl-tuval"), cx = tuval.getContext("2d"), perde = document.getElementById("yl-perde"), alan = document.getElementById("yl-alan");
  var H = 0; // hücre boyu (css px)
  function boyutla() {
    var w = Math.min(alan.clientWidth || 360, 432);
    H = Math.floor(w / N); var px = H * N, dpr = window.devicePixelRatio || 1;
    tuval.style.width = px + "px"; tuval.style.height = px + "px";
    tuval.width = px * dpr; tuval.height = px * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ciz();
  }

  // ---- Oyun durumu ----
  var G = null, zaman = null;
  function yeniOyun() {
    G = { yilan: [[5, 6], [4, 6], [3, 6]], yon: [1, 0], kuyruk: [], buyu: 0, can: CAN, puan: 0, q: null, sayilar: [], durdu: false, bitti: false, bekle: false, duvar: null, parla: null };
    soruKoy();
    if (!G.basladi) say("olay/yilan/" + K.sv, "Sayı Yılanı");
  }
  function bos(x, y) {
    if (G.yilan.some(function (p) { return p[0] === x && p[1] === y; })) return false;
    return !G.sayilar.some(function (s) { return s.x === x && s.y === y; });
  }
  function uzak(x, y) { // yılanın başından ve önünden uzak (sarma dahil)
    var h = G.yilan[0], dx = Math.min(Math.abs(x - h[0]), N - Math.abs(x - h[0])), dy = Math.min(Math.abs(y - h[1]), N - Math.abs(y - h[1]));
    if (dx + dy < 4) return false;
    for (var i = 1; i <= 4; i++) if ((h[0] + G.yon[0] * i + N) % N === x && (h[1] + G.yon[1] * i + N) % N === y) return false;
    return true;
  }
  function soruKoy() {
    G.q = yeniSoru(); G.sayilar = [];
    G.q.sec.forEach(function (v, i) {
      for (var d = 0; d < 500; d++) {
        var x = rnd(0, N - 1), y = rnd(0, N - 1);
        if (bos(x, y) && (d > 300 || uzak(x, y)) && !G.sayilar.some(function (s) { return Math.abs(s.x - x) + Math.abs(s.y - y) < 2; })) { G.sayilar.push({ x: x, y: y, v: v, dogru: i === 0 }); break; }
      }
    });
    document.getElementById("yl-soru").textContent = G.q.s;
    durumYaz();
  }
  function durumYaz() {
    document.getElementById("yl-can").textContent = G ? "❤️".repeat(Math.max(0, G.can)) + "🖤".repeat(CAN - Math.max(0, G.can)) : "";
    document.getElementById("yl-puan").textContent = "✓ Doğru: " + (G ? G.puan : 0);
    var r = K.rekor[K.sv]; document.getElementById("yl-rekor").textContent = "🏆 " + SV_AD[K.sv] + " rekoru: " + (r || 0);
    kok.querySelector("[data-ses]").textContent = K.ses ? "🔊" : "🔇";
    kok.querySelectorAll("[data-sv]").forEach(function (b) { b.classList.toggle("secili", b.getAttribute("data-sv") === K.sv); });
    kok.querySelector("[data-dur]").textContent = G && G.durdu ? "▶" : "⏸";
  }
  function hiz() { return Math.max(HIZ_EN_AZ, HIZ[K.sv] - 15 * Math.floor(G.puan / 5)); }
  function dongu() { clearTimeout(zaman); if (G && !G.durdu && !G.bitti && G.basladi) zaman = setTimeout(adim, G.bekle ? 1300 : hiz()); }

  function adim() {
    if (!G || G.durdu || G.bitti) return;
    if (G.bekle) { G.bekle = false; G.duvar = null; G.parla = null; soruKoy(); ciz(); dongu(); return; }
    if (G.kuyruk.length) { var y2 = G.kuyruk.shift(); if (y2[0] !== -G.yon[0] || y2[1] !== -G.yon[1]) G.yon = y2; }
    var h = G.yilan[0], nx = (h[0] + G.yon[0] + N) % N, ny = (h[1] + G.yon[1] + N) % N;
    var s = G.sayilar.filter(function (t) { return t.x === nx && t.y === ny; })[0];
    if (s && !s.dogru) { // duvara tosla
      G.can--; G.duvar = s; G.parla = G.sayilar.filter(function (t) { return t.dogru; })[0];
      cal("yanlis"); sars();
      mesaj("💥 Duvara tosladın! Doğrusu: " + sy(G.q.d));
      durumYaz(); ciz();
      if (G.can <= 0) { setTimeout(oyunBitti, 1200); G.bitti = true; return; }
      G.bekle = true; dongu(); return;
    }
    var isir = -1;
    for (var i = 0; i < G.yilan.length - (G.buyu ? 0 : 1); i++) if (G.yilan[i][0] === nx && G.yilan[i][1] === ny) { isir = i; break; }
    G.yilan.unshift([nx, ny]);
    if (G.buyu) G.buyu--; else G.yilan.pop();
    if (isir >= 0) {
      G.yilan = G.yilan.slice(0, Math.max(3, isir + 1)); G.can--;
      cal("yanlis"); sars(); mesaj("😖 Kendini ısırdın! Bir can gitti.");
      durumYaz();
      if (G.can <= 0) { ciz(); G.bitti = true; setTimeout(oyunBitti, 1000); return; }
    }
    if (s && s.dogru) {
      G.puan++; G.buyu += 2; cal("dogru");
      mesaj("✓ Doğru! " + G.q.s.replace("?", sy(G.q.d)), true);
      soruKoy();
    }
    ciz(); dongu();
  }
  var mesajZ = null;
  function mesaj(m, iyi) {
    var el = document.getElementById("yl-soru");
    el.innerHTML = '<span class="' + (iyi ? "yl-iyi" : "yl-kotu") + '">' + m + "</span>";
    clearTimeout(mesajZ);
    mesajZ = setTimeout(function () { if (G && G.q && !G.bitti) el.textContent = G.q.s; }, iyi ? 900 : 1300);
  }
  function sars() { if (AZ_HAREKET) return; alan.classList.remove("sars"); void alan.offsetWidth; alan.classList.add("sars"); }

  function oyunBitti() {
    clearTimeout(zaman);
    var eski = K.rekor[K.sv] || 0, yeni = G.puan > eski;
    if (yeni) { K.rekor[K.sv] = G.puan; yaz(); }
    durumYaz();
    perdeAc('<div class="yl-sonuc"><b>' + (yeni ? "🏆 Yeni rekor!" : "Oyun bitti") + '</b><span>' + G.puan + ' doğru cevap · ' + SV_AD[K.sv] + '</span>' +
      (!yeni && eski ? '<small>Rekorun: ' + eski + '</small>' : '') +
      '<button type="button" class="btn birincil" data-basla>🔁 Yeniden oyna</button></div>');
    if (yeni && G.puan >= 3) { cal("rekor"); yildizYagmuru("🏆 Yeni rekor: " + G.puan + " doğru! Harikasın!"); } else cal("bitti");
    say("olay/yilan/bitti-" + K.sv, "Sayı Yılanı bitti");
  }
  function perdeAc(html) { perde.innerHTML = html; perde.hidden = false; }
  function baslat() {
    yeniOyun(); G.basladi = true; perde.hidden = true;
    document.getElementById("yl-soru").textContent = G.q.s;
    ciz(); dongu();
    var ust = kok.getBoundingClientRect().top;
    if (ust < 0 || ust > 120) kok.scrollIntoView({ behavior: AZ_HAREKET ? "auto" : "smooth", block: "start" });
  }
  function duraklat(d) {
    if (!G || !G.basladi || G.bitti) return;
    G.durdu = d; durumYaz();
    if (d) { clearTimeout(zaman); perdeAc('<div class="yl-sonuc"><b>⏸ Durdu</b><button type="button" class="btn birincil" data-devam>▶ Devam et</button></div>'); }
    else { perde.hidden = true; dongu(); }
  }
  function yonVer(dx, dy) {
    if (!G || !G.basladi || G.bitti) return;
    if (G.durdu) duraklat(false);
    var son = G.kuyruk.length ? G.kuyruk[G.kuyruk.length - 1] : G.yon;
    if ((dx === son[0] && dy === son[1]) || (dx === -son[0] && dy === -son[1])) return;
    if (G.kuyruk.length < 2) G.kuyruk.push([dx, dy]);
  }
  var SAYILDI = {};
  function say(yol, b) { if (SAYILDI[yol]) return; SAYILDI[yol] = 1; if (window.KK_SAY) window.KK_SAY(yol, b); }

  // ---- Çizim ----
  function renk(ad, yedek) { var v = getComputedStyle(document.documentElement).getPropertyValue(ad).trim(); return v || yedek; }
  function kutu(x, y, r) { cx.beginPath(); if (cx.roundRect) cx.roundRect(x * H + 2, y * H + 2, H - 4, H - 4, r); else cx.rect(x * H + 2, y * H + 2, H - 4, H - 4); }
  function ciz() {
    if (!H) return;
    var px = H * N, koyu = renk("--surface", "#fff").toLowerCase() !== "#ffffff";
    cx.fillStyle = koyu ? "#1a2a20" : "#eef6e9"; cx.fillRect(0, 0, px, px);
    cx.fillStyle = koyu ? "#1f3326" : "#e2efdb";
    for (var a = 0; a < N; a++) for (var b = 0; b < N; b++) if ((a + b) % 2) cx.fillRect(a * H, b * H, H, H);
    if (!G) return;
    // sayılar
    G.sayilar.forEach(function (s) {
      var duvar = G.duvar === s, parla = G.parla === s;
      if (duvar) { // tuğla duvar
        cx.fillStyle = "#b5512e"; cx.fillRect(s.x * H, s.y * H, H, H);
        cx.strokeStyle = "#f3d9c8"; cx.lineWidth = 1.5;
        for (var r = 1; r < 3; r++) { cx.beginPath(); cx.moveTo(s.x * H, s.y * H + r * H / 3); cx.lineTo(s.x * H + H, s.y * H + r * H / 3); cx.stroke(); }
        for (r = 0; r < 3; r++) { var o = r % 2 ? H / 2 : H / 4; cx.beginPath(); cx.moveTo(s.x * H + o, s.y * H + r * H / 3); cx.lineTo(s.x * H + o, s.y * H + (r + 1) * H / 3); cx.stroke(); if (r % 2 === 0) { cx.beginPath(); cx.moveTo(s.x * H + o + H / 2, s.y * H + r * H / 3); cx.lineTo(s.x * H + o + H / 2, s.y * H + (r + 1) * H / 3); cx.stroke(); } }
      } else {
        kutu(s.x, s.y, 6);
        cx.fillStyle = parla ? "#2e9d5b" : koyu ? "#f5c542" : "#ffd75e"; cx.fill();
        cx.strokeStyle = parla ? "#1e6b3a" : "#b8860b"; cx.lineWidth = 1.5; cx.stroke();
      }
      var t = sy(s.v), fs = Math.min(H * 0.55, (H - 6) / (0.62 * t.length));
      cx.font = "700 " + fs + "px Inter, system-ui, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
      cx.fillStyle = duvar || parla ? "#fff" : "#3d2a00";
      cx.fillText(t, s.x * H + H / 2, s.y * H + H / 2 + 1);
    });
    // yılan
    var L = G.yilan.length;
    G.yilan.forEach(function (p, i) {
      var k = 1 - i / Math.max(L, 8) * 0.45;
      cx.fillStyle = "rgb(" + Math.round(40 * k) + "," + Math.round(150 * k + 30) + "," + Math.round(70 * k) + ")";
      kutu(p[0], p[1], i ? 5 : 8); cx.fill();
    });
    var h = G.yilan[0], ox = h[0] * H + H / 2, oy = h[1] * H + H / 2, d = G.yon, gz = H * 0.18;
    [1, -1].forEach(function (s) {
      var ex = ox + d[0] * H * 0.15 + (-d[1]) * s * gz, ey = oy + d[1] * H * 0.15 + d[0] * s * gz;
      cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(ex, ey, H * 0.11, 0, 7); cx.fill();
      cx.fillStyle = "#111"; cx.beginPath(); cx.arc(ex + d[0] * 1.5, ey + d[1] * 1.5, H * 0.055, 0, 7); cx.fill();
    });
  }

  // ---- Olaylar ----
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-basla")) { baslat(); return; }
    if (b.hasAttribute("data-devam")) { duraklat(false); return; }
    if (b.hasAttribute("data-dur")) { duraklat(!(G && G.durdu)); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); durumYaz(); return; }
    if (b.hasAttribute("data-sv")) {
      K.sv = b.getAttribute("data-sv"); yaz(); clearTimeout(zaman); G = null; durumYaz(); girisPerde(); ciz();
      document.getElementById("yl-soru").textContent = "Yılanı doğru cevabın üstünden geçir!"; return;
    }
    if (b.hasAttribute("data-yon")) { var p = b.getAttribute("data-yon").split(","); yonVer(+p[0], +p[1]); }
  });
  var TUS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] };
  document.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    if (!G || !G.basladi || G.bitti) { if ((e.key === "Enter" || e.key === " ") && !perde.hidden && perde.querySelector("[data-basla]")) { e.preventDefault(); baslat(); } return; }
    if (e.key === " " || e.key === "p" || e.key === "P") { e.preventDefault(); duraklat(!G.durdu); return; }
    var y = TUS[e.key]; if (y) { e.preventDefault(); yonVer(y[0], y[1]); }
  });
  var dokun = null;
  alan.addEventListener("touchstart", function (e) { if (G && G.basladi && !G.bitti) dokun = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  alan.addEventListener("touchmove", function (e) {
    if (!dokun) return;
    e.preventDefault();
    var dx = e.touches[0].clientX - dokun[0], dy = e.touches[0].clientY - dokun[1];
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
    if (Math.abs(dx) > Math.abs(dy)) yonVer(dx > 0 ? 1 : -1, 0); else yonVer(0, dy > 0 ? 1 : -1);
    dokun = [e.touches[0].clientX, e.touches[0].clientY];
  }, { passive: false });
  alan.addEventListener("touchend", function () { dokun = null; });
  document.addEventListener("visibilitychange", function () { if (document.hidden) duraklat(true); });
  window.addEventListener("resize", boyutla);

  function girisPerde() {
    perdeAc('<div class="yl-sonuc"><b>🐍 Sayı Yılanı · ' + SV_AD[K.sv] + '</b><span>Üstteki sorunun cevabını bul, yılanı o sayının üstünden geçir.</span>' +
      '<button type="button" class="btn birincil" data-basla>▶ Başla</button></div>');
  }
  durumYaz(); boyutla(); girisPerde();
  window.KK_YILAN = { KOLAY: KOLAY, ORTA: ORTA, ZOR: ZOR, yeniSoru: yeniSoru, K: K, G: function () { return G; } };
})();
