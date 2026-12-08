// ⚔️ Matematik Macerası (büyük sürüm, 08.12.2026): beş bölge (Sayı Ormanı, Kesir Bataklığı, Üs Dağı, Problem Kalesi,
// Fonksiyon Yanardağı), her bölgede 4 canavar + son düşman; hikâye sahneleri, Karanlık Büyücü; karakter sınıfı güçleri;
// köylü görevleri ve özel eşyalar; altın, dükkân (kılıç, kalkan, iksir).
// Savaş: 3 şıklı soru; doğru cevap canavara vurur (7 sn içinde ⚡ hızlı vuruş ×1,5), yanlış cevapta canavar vurur.
// Kayıt sadece cihazda: localStorage → kk-macera-v1 →
//   { kah, sv, xp, iksir, altin, kilic, kalkan, yildiz: { canavar id: 1–3 }, b: { bölge id: { acik, tur } }, bs, ses,
//     esya: { id: 1 }, gv: { görev id: ilerleme }, gt: { görev id: 1 }, hg: { bölge id: 1 (giriş hikâyesi görüldü) } }
//   (küçük sürümün acik/tur alanları b.orman'a taşınır)
(function () {
  "use strict";
  var KAYIT = "kk-macera-v1";
  var kok = document.getElementById("mc");
  if (!kok) return;
  var AZ_HAREKET = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HIZLI_MS = 7000, IKSIR_CAN = 40, IKSIR_EN_COK = 3, IKSIR_FIYAT = 25;

  // ---- Yardımcılar ----
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function karistir(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function ebob(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function ekok(a, b) { return a / ebob(a, b) * b; }
  function tamMi(x) { return typeof x === "number" && isFinite(x) && x === Math.round(x); }

  // Seçenek: sayı, düz metin ya da { g: görünüş (HTML), v: değer anahtarı }. Aynı değerli iki seçenek olmaz.
  function anahtar(x) { return typeof x === "object" ? "o" + x.v : typeof x === "number" ? "n" + x : "s" + x; }
  function soru(s, dogru, adaylar, a, k) {
    var c = [dogru], gor = {};
    gor[anahtar(dogru)] = 1;
    karistir(adaylar).forEach(function (x) {
      if (c.length >= 3 || x === null || x === undefined) return;
      if (typeof x === "number" && !tamMi(x)) return;
      if (typeof x === "object" && x.gecersiz) return;
      if (gor[anahtar(x)]) return;
      gor[anahtar(x)] = 1; c.push(x);
    });
    for (var e = 1; c.length < 3 && typeof dogru === "number"; e++) {
      var y = dogru + (e % 2 ? 1 : -1) * Math.ceil(e / 2);
      if (!gor[anahtar(y)]) { gor[anahtar(y)] = 1; c.push(y); }
    }
    for (var e2 = 1; c.length < 3 && dogru && dogru.f && e2 < 20; e2++) { // kesir yedeği: payı kaydır
      var z = fo(dogru.f.p + (e2 % 2 ? 1 : -1) * Math.ceil(e2 / 2), dogru.f.q);
      if (z.f.p !== 0 && !gor[anahtar(z)]) { gor[anahtar(z)] = 1; c.push(z); }
    }
    return { s: s, dogru: dogru, secenek: karistir(c), a: a, k: k || {} };
  }
  function goster(x) { return typeof x === "number" ? sy(x) : typeof x === "object" ? x.g : x; }

  // Kesirler: her zaman sadeleştirilmiş tutulur, böylece aynı değer aynı anahtar olur.
  function kes(p, q) { if (q < 0) { p = -p; q = -q; } var g = ebob(p, q) || 1; return { p: p / g, q: q / g }; }
  function kH(p, q) { return '<span class="kesir"><span>' + p + '</span><span>' + q + '</span></span>'; }
  function fg(f) { return f.q === 1 ? sy(f.p) : (f.p < 0 ? "−" : "") + kH(Math.abs(f.p), f.q); }
  function fo(p, q) { if (!q) return { gecersiz: true }; var f = kes(p, q); return { g: fg(f), v: f.p + "/" + f.q, f: f }; }
  function isaretli(b) { return b < 0 ? "− " + (-b) : "+ " + b; }
  function lin(a, b) { // a·x + b, ör. "2x + 5", "−x − 3", "3x"
    var bas = a === 1 ? "x" : a === -1 ? "−x" : sy(a) + "x";
    return b === 0 ? bas : bas + " " + isaretli(b);
  }
  function us(t, n) { return t + "<sup>" + sy(n) + "</sup>"; }
  function kok2(c, m) { return (c === 1 ? "" : sy(c)) + "√" + m; }

  function katlar(a, L) {
    var n = L / a, l = [];
    if (n <= 6) { for (var i = 1; i <= n; i++) l.push(a * i); return l.join(", "); }
    return a + ", " + 2 * a + ", " + 3 * a + ", …, " + L;
  }
  function bolenler(a) { var l = []; for (var i = 1; i <= a; i++) if (a % i === 0) l.push(i); return l.join(", "); }
  function ondalik(h, basamak) { // h: 10^basamak katı tam sayı → "0,25"
    var b = Math.pow(10, basamak), t = Math.floor(h / b), k = String(h % b);
    while (k.length < basamak) k = "0" + k;
    k = k.replace(/0+$/, "");
    return k ? t + "," + k : String(t);
  }
  var ISIM = ["Ali", "Ece", "Can", "Elif", "Mert", "Zeynep", "Deniz", "Ayşe"];
  var ININ = { Ali: "Ali'nin", Ece: "Ece'nin", Can: "Can'ın", Elif: "Elif'in", Mert: "Mert'in", Zeynep: "Zeynep'in", Deniz: "Deniz'in", "Ayşe": "Ayşe'nin" };
  function ikiIsim() { var a = rs(ISIM), b; do { b = rs(ISIM); } while (b === a); return [a, b]; }

  // ---- Soru üreticileri: KONU[ad](zor) ----
  var EK = { 5: "'i", 10: "'u", 15: "'i", 20: "'si", 25: "'i", 30: "'u", 40: "'ı", 50: "'si", 60: "'ı", 75: "'i" };
  var PAYDA = { 3: "üçte", 4: "dörtte", 5: "beşte", 6: "altıda", 8: "sekizde", 10: "onda" };
  var PAY = { 1: "biri", 2: "ikisi", 3: "üçü", 4: "dördü", 5: "beşi", 7: "yedisi", 9: "dokuzu" };
  function basitKesir(D) { var q = rs(D), p; do { p = rnd(1, q - 1); } while (ebob(p, q) !== 1); return [p, q]; }

  var KONU = {
    // 🌲 Sayı Ormanı
    ekok: function (zor) {
      var hav = zor ? [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24] : [2, 3, 4, 5, 6, 8, 9, 10, 12];
      var a = rs(hav), b;
      do { b = rs(hav); } while (b === a);
      if (a > b) { var t = a; a = b; b = t; }
      var G = ebob(a, b), L = ekok(a, b), tip = rnd(0, 3), k = { t: tip, a: a, b: b };
      var aK = "Katlarını yaz: " + a + " → " + katlar(a, L) + "; " + b + " → " + katlar(b, L) + ". İlk ortak kat " + L + ".";
      var aB = "Bölenlerini yaz: " + a + " → " + bolenler(a) + "; " + b + " → " + bolenler(b) + ". Ortak olanların en büyüğü " + G + ".";
      if (tip === 0) return soru("EKOK(" + a + ", " + b + ") kaçtır?", L, [a * b, G, b, 2 * L], aK, k);
      if (tip === 1) return soru("EBOB(" + a + ", " + b + ") kaçtır?", G, [L, a, 1, 2 * G, b - a], aB, k);
      if (tip === 2) return soru(a + " ve " + b + " sayılarının ikisine de bölünen en küçük pozitif tam sayı kaçtır?", L, [a * b, G, b, 2 * L], "Bu, EKOK(" + a + ", " + b + "). " + aK, k);
      return soru(a + " ve " + b + " sayılarının ikisini de bölen en büyük tam sayı kaçtır?", G, [L, a, 1, 2 * G, b - a], "Bu, EBOB(" + a + ", " + b + "). " + aB, k);
    },
    yuzde: function (zor) {
      var P = zor ? [5, 10, 15, 20, 25, 30, 40, 50, 60, 75] : [10, 20, 25, 50];
      var N = zor ? [20, 40, 60, 80, 120, 140, 160, 200, 240, 300, 400, 500] : [20, 40, 60, 80, 100, 120, 200, 300, 400];
      var p, n;
      do { p = rs(P); n = rs(N); } while ((n * p) % 100 !== 0 || n * p / 100 === p);
      var v = n * p / 100, tip = rnd(0, 2), k = { t: tip, n: n, p: p };
      if (tip === 0) return soru(n + " sayısının %" + p + EK[p] + " kaçtır?", v, [n - v, 2 * v, n * p / 10, v + 10, p],
        "%" + p + " = " + p + "/100. " + n + " · " + p + "/100 = " + v + ".", k);
      if (tip === 1) return soru(n + " sayısının %" + p + " fazlası kaçtır?", n + v, [n - v, v, n + p, n + 2 * v],
        "%" + p + " fazlası: " + n + " · " + (100 + p) + "/100 = " + (n + v) + ".", k);
      return soru("Fiyatı " + n + " TL olan bir ürüne %" + p + " indirim yapılıyor. Yeni fiyatı kaç TL olur?", n - v, [n + v, v, n - p, n - 2 * v],
        "%" + p + " indirim: " + n + " · " + (100 - p) + "/100 = " + (n - v) + " TL.", k);
    },
    denklem: function (zor) {
      var x;
      do { x = zor ? rnd(-6, 9) : rnd(1, 9); } while (x === 0);
      var tip = rnd(0, zor ? 3 : 2), a, b, c;
      if (tip === 0) {
        b = rnd(2, 15); c = x + b;
        return soru("x + " + b + " = " + sy(c) + " ise x kaçtır?", x, [c + b, x + 1, x - 1, -x],
          "İki taraftan " + b + " çıkar: x = " + sy(c) + " − " + b + " = " + sy(x) + ".", { t: 0, a: 1, b: b, c: c });
      }
      if (tip === 1) {
        a = rnd(2, 9); c = a * x;
        return soru(a + "x = " + sy(c) + " ise x kaçtır?", x, [c - a, x + 1, -x, x - 1],
          "İki tarafı " + a + " ile böl: x = " + sy(c) + " ÷ " + a + " = " + sy(x) + ".", { t: 0, a: a, b: 0, c: c });
      }
      if (tip === 2) {
        a = rnd(2, 6); b = rnd(1, 12);
        var arti = Math.random() < 0.5;
        c = arti ? a * x + b : a * x - b;
        var ilk = arti ? "İki taraftan " + b + " çıkar" : "İki tarafa " + b + " ekle";
        return soru(a + "x " + (arti ? "+" : "−") + " " + b + " = " + sy(c) + " ise x kaçtır?", x,
          [arti ? (c + b) / a : (c - b) / a, x + 1, x - 1, -x, arti ? c - b : c + b],
          ilk + ": " + a + "x = " + sy(a * x) + ". Sonra " + a + " ile böl: x = " + sy(x) + ".", { t: 0, a: a, b: arti ? b : -b, c: c });
      }
      a = rnd(2, 5); b = rnd(1, 6); c = a * (x + b);
      return soru(a + "(x + " + b + ") = " + sy(c) + " ise x kaçtır?", x, [c / a, c - b, x + 1, (c - b) / a, x + 2 * b],
        "İki tarafı " + a + " ile böl: x + " + b + " = " + sy(c / a) + ". Sonra " + b + " çıkar: x = " + sy(x) + ".", { t: 0, a: a, b: a * b, c: c });
    },
    mutlak: function (zor) {
      var tip = rnd(0, 3), a, b;
      function icDis(a) { return a > 0 ? "|x − " + a + "|" : "|x + " + (-a) + "|"; }
      function cift(u, v) { var l = [u, v].sort(function (p, q) { return p - q; }); return sy(l[0]) + " ve " + sy(l[1]); }
      if (tip === 0) {
        var p = zor ? rnd(-6, 8) : rnd(1, 8), q = p + rnd(2, 8);
        if (q <= 0) q = rnd(1, 4);
        var ic = p - q;
        return soru("|" + sy(p) + " − " + q + "| kaçtır?", Math.abs(ic), [ic, p + q, -(p + q), Math.abs(p) + q],
          "Önce içini hesapla: " + sy(p) + " − " + q + " = " + sy(ic) + ". Bu sayının 0'a uzaklığı " + Math.abs(ic) + ".", { t: 0, p: p, q: q });
      }
      if (tip === 1) {
        a = rnd(1, 6) * (zor && Math.random() < 0.5 ? -1 : 1); b = rnd(2, 7);
        return soru(icDis(a) + " = " + b + " denkleminin çözümleri hangileridir?", cift(a - b, a + b), [cift(-a - b, -a + b), cift(-b, b)],
          "x ile " + sy(a) + " arasındaki uzaklık " + b + ": x = " + sy(a) + " − " + b + " = " + sy(a - b) + " ya da x = " + sy(a) + " + " + b + " = " + sy(a + b) + ".", { t: 1, a: a, b: b });
      }
      if (tip === 2) {
        b = rnd(2, zor ? 7 : 5);
        return soru("|x| &lt; " + b + " eşitsizliğini sağlayan kaç tam sayı vardır?", 2 * b - 1, [2 * b + 1, 2 * b, b],
          "Sıfıra uzaklığı " + b + " birimden az olan tam sayılar: " + sy(-(b - 1)) + ", …, 0, …, " + (b - 1) + ". Toplam " + (2 * b - 1) + " tane.", { t: 2, a: 0, b: b });
      }
      a = rnd(1, 6) * (zor && Math.random() < 0.5 ? -1 : 1); b = rnd(1, zor ? 6 : 4);
      return soru(icDis(a) + " ≤ " + b + " eşitsizliğini sağlayan kaç tam sayı vardır?", 2 * b + 1, [2 * b, 2 * b - 1, b + 1],
        "x ile " + sy(a) + " arasındaki uzaklık en çok " + b + ": " + sy(a - b) + ", …, " + sy(a + b) + ". Toplam " + (2 * b + 1) + " tane.", { t: 3, a: a, b: b });
    },

    // 🌾 Kesir Bataklığı
    sadeles: function (zor) {
      var pq = basitKesir(zor ? [3, 4, 5, 6, 7, 8, 9, 10, 12] : [2, 3, 4, 5, 6, 7, 9]), p = pq[0], q = pq[1], m = rnd(2, zor ? 7 : 5);
      return soru(kH(p * m, q * m) + " kesrinin en sade hâli hangisidir?", fo(p, q), [fo(p + 1, q), fo(p, q + 1), fo(q, p), fo(p * m, q)],
        "Pay ve paydayı " + m + " ile böl: " + kH(p * m, q * m) + " = " + kH(p, q) + ".", { t: "kesir", p: p * m, q: q * m });
    },
    ondalikKesir: function (zor) {
      var L = [[5, 10], [25, 100], [75, 100], [2, 10], [4, 10], [6, 10], [8, 10], [125, 1000], [375, 1000], [15, 100], [35, 100], [45, 100]];
      var s = rs(zor ? L : L.slice(0, 7)), n = s[0], d = s[1], bas = String(d).length - 1, dec = ondalik(n, bas);
      return soru(dec + " sayısının kesir olarak yazılışı hangisidir?", fo(n, d), [fo(n, 10), fo(1, n), fo(n, d * 10), fo(d, n)],
        dec + " = " + kH(n, d) + " = " + fg(kes(n, d)) + ".", { t: "kesir", p: n, q: d });
    },
    topla: function (zor) {
      var D = zor ? [2, 3, 4, 5, 6, 8, 10, 12] : [2, 3, 4, 5, 6], A, B;
      do { A = basitKesir(D); B = basitKesir(D); } while (A[1] === B[1] && !zor);
      var a = A[0], b = A[1], c = B[0], d = B[1], L = ekok(b, d), x = a * L / b, y = c * L / d, ans = fo(x + y, L);
      return soru(kH(a, b) + " + " + kH(c, d) + " işleminin sonucu kaçtır?", ans, [fo(a + c, b + d), fo(x + y + 1, L), fo(x + y - 1, L), fo(a + c, b * d)],
        "Paydaları " + L + " yap: " + kH(x, L) + " + " + kH(y, L) + " = " + kH(x + y, L) + (ans.v === (x + y) + "/" + L ? "" : " = " + ans.g) + ".", { t: "kesir", p: a * d + c * b, q: b * d });
    },
    cikar: function (zor) {
      var D = zor ? [2, 3, 4, 5, 6, 8, 10, 12] : [2, 3, 4, 5, 6], a, b, c, d;
      do {
        var A = basitKesir(D), B = basitKesir(D); a = A[0]; b = A[1]; c = B[0]; d = B[1];
        if (!zor && a * d < c * b) { var t1 = a, t2 = b; a = c; b = d; c = t1; d = t2; }
      } while (a * d === c * b);
      var L = ekok(b, d), x = a * L / b, y = c * L / d, ans = fo(x - y, L);
      return soru(kH(a, b) + " − " + kH(c, d) + " işleminin sonucu kaçtır?", ans, [fo(x - y + 1, L), fo(x - y - 1, L), fo(x + y, L), fo(y - x, L)],
        "Paydaları " + L + " yap: " + kH(x, L) + " − " + kH(y, L) + " = " + (x - y < 0 ? "−" + kH(y - x, L) : kH(x - y, L)) + (kes(x - y, L).q === L ? "" : " = " + ans.g) + ".", { t: "kesir", p: a * d - c * b, q: b * d });
    },
    carp: function (zor) {
      var D = zor ? [2, 3, 4, 5, 6, 7, 8, 9] : [2, 3, 4, 5, 6], A = basitKesir(D), B = basitKesir(D), a = A[0], b = A[1], c = B[0], d = B[1];
      if (zor && Math.random() < 0.4) a = a + b; // bileşik kesir
      var ans = fo(a * c, b * d);
      return soru(kH(a, b) + " · " + kH(c, d) + " işleminin sonucu kaçtır?", ans, [fo(a * d, b * c), fo(a + c, b + d), fo(a * c, b + d)],
        "Pay payla, payda paydayla çarpılır: " + kH(a + " · " + c, b + " · " + d) + " = " + kH(a * c, b * d) + (ans.v === (a * c) + "/" + (b * d) ? "" : " = " + ans.g) + ".", { t: "kesir", p: a * c, q: b * d });
    },
    bol: function (zor) {
      var D = zor ? [2, 3, 4, 5, 6, 7, 8, 9] : [2, 3, 4, 5, 6], A = basitKesir(D), B = basitKesir(D), a = A[0], b = A[1], c = B[0], d = B[1];
      var ans = fo(a * d, b * c);
      return soru(kH(a, b) + " ÷ " + kH(c, d) + " işleminin sonucu kaçtır?", ans, [fo(a * c, b * d), fo(b * c, a * d), fo(a * d, b * d)],
        "İkinci kesri ters çevirip çarp: " + kH(a, b) + " · " + kH(d, c) + " = " + kH(a * d, b * c) + (ans.v === (a * d) + "/" + (b * c) ? "" : " = " + ans.g) + ".", { t: "kesir", p: a * d, q: b * c });
    },
    sayininKesri: function (zor) {
      var q = rs(zor ? [2, 3, 4, 5, 6, 8, 10] : [2, 3, 4, 5]), p;
      do { p = rnd(1, q - 1); } while (ebob(p, q) !== 1);
      var N = q * rnd(2, zor ? 12 : 8), ans = N * p / q, ad = q === 2 ? "yarısı" : PAYDA[q] + " " + PAY[p];
      return soru(N + " sayısının " + ad + " kaçtır?", ans, [N / q === ans ? N / 2 : N / q, N * q / p, N - ans, ans + N / q],
        N + " ÷ " + q + " = " + N / q + (p > 1 ? "; bunun " + p + " katı: " + p + " · " + N / q + " = " + ans : "") + ".", { t: "sayi", n: N, p: p, q: q });
    },
    karsilastir: function (zor) {
      var D = zor ? [2, 3, 4, 5, 6, 8, 10] : [2, 3, 4, 6], l = [], gor = {};
      while (l.length < 3) { var f = basitKesir(D), key = f[0] / f[1]; if (!gor[key]) { gor[key] = 1; l.push(f); } }
      var buyuk = Math.random() < 0.5;
      var s = l.slice().sort(function (x, y) { return x[0] / x[1] - y[0] / y[1]; }), cvp = buyuk ? s[2] : s[0];
      var L = l.reduce(function (m, f) { return ekok(m, f[1]); }, 1);
      var op = l.map(function (f) { return fo(f[0], f[1]); }), dg = op[l.indexOf(cvp)];
      return soru("Hangisi en " + (buyuk ? "büyüktür" : "küçüktür") + "?", dg, op.filter(function (o) { return o !== dg; }),
        "Paydaları " + L + " yap: " + l.map(function (f) { return kH(f[0], f[1]) + " = " + kH(f[0] * L / f[1], L); }).join(", ") + ". En " + (buyuk ? "büyüğü " : "küçüğü ") + kH(cvp[0], cvp[1]) + ".",
        { t: "kars", l: l, buyuk: buyuk });
    },
    ondalikIslem: function (zor) {
      var X = 10 * rnd(1, 9), Y;
      do { Y = rnd(11, 99); } while (Y % 10 === 0);
      var cik = zor && Math.random() < 0.5;
      if (cik && X < Y) X += 100;
      var ans = cik ? X - Y : X + Y, yanlisH = cik ? Math.abs(X / 10 - Y) : X / 10 + Y;
      function o(h) { return { g: ondalik(h, 2), v: "d" + h, gecersiz: h <= 0 }; }
      return soru(ondalik(X, 2) + " " + (cik ? "−" : "+") + " " + ondalik(Y, 2) + " işleminin sonucu kaçtır?", o(ans), [o(yanlisH), o(ans + 10), o(ans - 10), o(ans + 100)],
        "Virgülleri alt alta yaz: " + ondalik(X, 2).replace(/,(\d)$/, ",$10") + " " + (cik ? "−" : "+") + " " + ondalik(Y, 2) + " = " + ondalik(ans, 2) + ".", { t: "ond", x: X, y: Y, cik: cik });
    },

    // ⛰️ Üs Dağı
    usCarp: function (zor) {
      var t = rs(zor ? ["2", "3", "7", "a", "x"] : ["2", "3", "5", "a"]), m = rnd(2, zor ? 9 : 6), n;
      do { n = rnd(2, zor ? 9 : 6); } while (m === 2 && n === 2);
      function o(e) { return { g: us(t, e), v: e }; }
      return soru(us(t, m) + " · " + us(t, n) + " işleminin sonucu hangisidir?", o(m + n), [o(m * n), o(Math.abs(m - n) || m + n + 2), o(m + n + 1)],
        "Tabanlar aynı; çarpımda üsler toplanır: " + m + " + " + n + " = " + (m + n) + ".", { t: "us", e: m + n });
    },
    usBol: function (zor) {
      var t = rs(zor ? ["2", "3", "7", "a", "x"] : ["2", "3", "5", "a"]), m = rnd(4, zor ? 12 : 9), n = rnd(2, m - 1);
      function o(e) { return { g: us(t, e), v: e }; }
      return soru(us(t, m) + " ÷ " + us(t, n) + " işleminin sonucu hangisidir?", o(m - n), [o(m + n), o(n - m), tamMi(m / n) ? o(m / n) : o(m * n)],
        "Tabanlar aynı; bölmede üsler çıkarılır: " + m + " − " + n + " = " + (m - n) + ".", { t: "us", e: m - n });
    },
    usUs: function (zor) {
      var t = rs(zor ? ["2", "3", "a", "x"] : ["2", "3", "a"]), m, n;
      do { m = rnd(2, zor ? 6 : 4); n = rnd(2, zor ? 5 : 4); } while (m === 2 && n === 2);
      function o(e) { return { g: us(t, e), v: e }; }
      return soru("(" + us(t, m) + ")<sup>" + n + "</sup> işleminin sonucu hangisidir?", o(m * n), [o(m + n), o(m * n + 1), o(m * n - 1), Math.pow(m, n) <= 99 ? o(Math.pow(m, n)) : o(m * n + 2)],
        "Üssün üssünde üsler çarpılır: " + m + " · " + n + " = " + (m * n) + ".", { t: "us", e: m * n });
    },
    negUs: function (zor) {
      var b, n;
      do { b = rs([2, 3, 4, 5, 10]); n = rnd(1, zor ? 3 : 2); } while (Math.pow(b, n) > 125);
      var P = Math.pow(b, n);
      return soru(b + "<sup>−" + n + "</sup> kaçtır?", fo(1, P), [fo(-P, 1), fo(-1, P), fo(P, 1), fo(1, b * n)],
        "Negatif üs ters çevirir, işaret değiştirmez: " + b + "<sup>−" + n + "</sup> = " + kH(1, us(b, n)) + " = " + kH(1, P) + ".", { t: "negus", b: b, n: n });
    },
    sifirUs: function (zor) {
      var b = rnd(2, 9), tip = rnd(0, zor ? 2 : 1);
      if (tip === 0) return soru("(−" + b + ")<sup>0</sup> kaçtır?", 1, [-1, 0, -b],
        "Sıfırdan farklı her sayının 0. kuvveti 1'dir: (−" + b + ")<sup>0</sup> = 1.", { t: "sifir", tip: 0, b: b });
      if (tip === 1) return soru("−" + b + "<sup>0</sup> kaçtır?", -1, [1, 0, -b],
        "Parantez yok; üs sadece " + b + " sayısına ait: −" + b + "<sup>0</sup> = −(" + b + "<sup>0</sup>) = −1.", { t: "sifir", tip: 1, b: b });
      return soru(b + "<sup>0</sup> − (−" + b + ")<sup>0</sup> kaçtır?", 0, [2, 1, -2],
        b + "<sup>0</sup> = 1 ve (−" + b + ")<sup>0</sup> = 1: 1 − 1 = 0.", { t: "sifir", tip: 2, b: b });
    },
    parantez: function (zor) {
      var b = rs([2, 3]), n = b === 2 ? rnd(2, 5) : rnd(2, 4), P = Math.pow(b, n), parli = Math.random() < 0.5;
      var ans = parli ? Math.pow(-b, n) : -P;
      return soru((parli ? "(−" + b + ")" : "−" + b) + "<sup>" + n + "</sup> kaçtır?", ans, [-ans, b * n, -b * n],
        parli ? "(−" + b + ") sayısı " + n + " kez çarpılır; üs " + (n % 2 ? "tek, sonuç negatif" : "çift, sonuç pozitif") + ": " + sy(ans) + "."
          : "Parantez yok; üs sadece " + b + " sayısına ait: −(" + us(b, n) + ") = −" + P + ".", { t: "par", b: b, n: n, parli: parli });
    },
    kokDisari: function (zor) {
      var m = rs([2, 3, 5, 6, 7]), k = rs(zor ? [2, 3, 4, 5, 6, 7, 10] : [2, 3, 4, 5]), n = k * k * m;
      function o(c) { return { g: kok2(c, m), v: c }; }
      return soru("√" + n + " ifadesinin en sade hâli hangisidir?", o(k), [o(k + 1), o(k - 1), o(k * k), o(2 * k)],
        n + " = " + k * k + " · " + m + " → √" + n + " = √" + k * k + " · √" + m + " = " + k + "√" + m + ".", { t: "kok", n: n, m: m });
    },
    kokKare: function (zor) {
      var a = rnd(2, zor ? 15 : 9);
      return soru("√((−" + a + ")<sup>2</sup>) kaçtır?", a, [-a, a * a, -a * a],
        "√(x<sup>2</sup>) = |x|: √((−" + a + ")<sup>2</sup>) = |−" + a + "| = " + a + ".", { t: "kokkare", a: a });
    },
    kokCarp: function (zor) {
      var P = [[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [2, 32], [6, 24], [7, 28], [5, 45], [2, 50], [3, 48], [6, 54]];
      var s = rs(zor ? P : P.slice(0, 7)), a = s[0], b = s[1], ans = Math.round(Math.sqrt(a * b));
      return soru("√" + a + " · √" + b + " işleminin sonucu kaçtır?", ans, [2 * ans, a * b, ans + 2, a + b],
        "√" + a + " · √" + b + " = √(" + a + " · " + b + ") = √" + a * b + " = " + ans + ".", { t: "kokcarp", a: a, b: b });
    },
    kokTopla: function (zor) {
      var m = rs([2, 3, 5, 6, 7]), p = rnd(2, 7), q;
      do { q = rnd(2, 7); } while (q === p);
      var cik = zor && Math.random() < 0.5;
      if (cik && p < q) { var t = p; p = q; q = t; }
      var c = cik ? p - q : p + q;
      function o(k) { return { g: kok2(k, m), v: k }; }
      return soru(kok2(p, m) + " " + (cik ? "−" : "+") + " " + kok2(q, m) + " işleminin sonucu hangisidir?", o(c), [o(p * q), { g: kok2(c, 2 * m), v: "x" }, o(c + 1)],
        "√" + m + " ortak: (" + p + " " + (cik ? "−" : "+") + " " + q + ")√" + m + " = " + kok2(c, m) + ". Kök içleri toplanmaz.", { t: "koktop", c: c });
    },

    // 🏰 Problem Kalesi (işçi ve havuzda p yöntemi: iş = sürelerin EKOK'u, 1/x yok)
    isci: function (zor) {
      var P = [[3, 6], [4, 12], [6, 12], [10, 15], [5, 20], [9, 18], [6, 30], [8, 24], [12, 24], [20, 30], [10, 40], [15, 30], [18, 36]];
      var s = rs(zor ? P : P.slice(0, 8)), a = s[0], b = s[1], L = ekok(a, b), x = L / a, y = L / b, t = L / (x + y), ad = ikiIsim();
      if (Math.random() < 0.5) { var tt = a; a = b; b = tt; tt = x; x = y; y = tt; }
      if (zor && Math.random() < 0.5) {
        var L2 = ekok(a, t), h = L2 / t - L2 / a;
        return soru(ad[0] + " bir işi " + a + " saatte bitiriyor. " + ad[0] + " ile " + ad[1] + " birlikte aynı işi " + t + " saatte bitiriyor. " + ad[1] + " bu işi tek başına kaç saatte bitirir?", b,
          [a - t, a + t, 2 * t, (a + t) / 2],
          "İş " + L2 + "p olsun (" + a + " ve " + t + " sayılarının EKOK'u). Birlikte saatte " + L2 / t + "p, " + ad[0] + " saatte " + L2 / a + "p; " + ad[1] + " saatte " + h + "p. " + L2 + " ÷ " + h + " = " + b + " saat.",
          { t: "isci2", a: a, bt: t });
      }
      return soru(ad[0] + " bir işi " + a + " saatte, " + ad[1] + " aynı işi " + b + " saatte bitiriyor. İkisi birlikte bu işi kaç saatte bitirir?", t,
        [(a + b) / 2, a + b, Math.abs(a - b), Math.min(a, b)],
        "İş " + L + "p olsun (sürelerin EKOK'u). " + ad[0] + " saatte " + x + "p, " + ad[1] + " saatte " + y + "p; birlikte saatte " + (x + y) + "p. " + L + " ÷ " + (x + y) + " = " + t + " saat.",
        { t: "isci", a: a, b: b });
    },
    havuz: function (zor) {
      if (!zor && Math.random() < 0.4) {
        var P1 = [[3, 6], [4, 12], [6, 12], [10, 15], [5, 20], [6, 30]], s1 = rs(P1), a1 = s1[0], b1 = s1[1], L1 = ekok(a1, b1), t1 = L1 / (L1 / a1 + L1 / b1);
        return soru("Boş bir havuzu birinci musluk " + a1 + " saatte, ikinci musluk " + b1 + " saatte dolduruyor. İkisi birlikte açılırsa havuz kaç saatte dolar?", t1,
          [(a1 + b1) / 2, a1 + b1, b1 - a1],
          "Havuz " + L1 + "p olsun (sürelerin EKOK'u). Birinci saatte " + L1 / a1 + "p, ikinci " + L1 / b1 + "p; birlikte saatte " + (L1 / a1 + L1 / b1) + "p. " + L1 + " ÷ " + (L1 / a1 + L1 / b1) + " = " + t1 + " saat.",
          { t: "isci", a: a1, b: b1 });
      }
      var P = [[2, 3], [3, 4], [3, 6], [4, 6], [4, 12], [6, 12], [5, 10], [2, 6], [6, 8], [4, 5], [6, 9], [8, 12], [10, 15]];
      var s = rs(zor ? P : P.slice(0, 8)), a = s[0], b = s[1], L = ekok(a, b), d = L / a - L / b, t = L / d;
      return soru("Bir musluk boş havuzu " + a + " saatte dolduruyor, alttaki delik dolu havuzu " + b + " saatte boşaltıyor. İkisi birlikte açılırsa boş havuz kaç saatte dolar?", t,
        [b - a, a + b, tamMi(a * b / (a + b)) ? a * b / (a + b) : 2 * b, a * b],
        "Havuz " + L + "p olsun (sürelerin EKOK'u). Musluk saatte " + L / a + "p doldurur, delik " + L / b + "p boşaltır; her saat " + d + "p dolar. " + L + " ÷ " + d + " = " + t + " saat.",
        { t: "havuz", a: a, b: b });
    },
    yas: function (zor) {
      var tip = rnd(0, zor ? 2 : 1), ad = rs(ISIM);
      if (tip === 0) {
        var a, k, t, f;
        do { a = rnd(4, 12); k = rnd(2, 4); t = rnd(2, 12); f = k * (a + t) - t; } while (f - a < 20 || f > 60);
        var ebeveyn = rs(["babası", "annesi"]);
        return soru(ad + " " + a + ", " + ebeveyn + " " + f + " yaşındadır. Kaç yıl sonra " + ebeveyn + (ebeveyn === "babası" ? "nın" : "nin") + " yaşı " + ININ[ad] + " yaşının " + k + " katı olur?", t,
          [t + 1, t - 1, (k - 1) * t + 1, t + 3],
          "t yıl sonra " + ad + " " + a + " + t, " + ebeveyn + " " + f + " + t yaşında: " + f + " + t = " + k + " · (" + a + " + t) → " + f + " − " + k * a + " = " + (k - 1 === 1 ? "t" : (k - 1) + "t") + " → t = " + t + ".",
          { t: "yas0", a: a, k: k, f: f });
      }
      if (tip === 1) {
        var n = rs([2, 3, 4]), S = rnd(10, 40), y = rnd(2, 9), say = { 2: "İki", 3: "Üç", 4: "Dört" }[n];
        return soru(say + " kardeşin bugünkü yaşları toplamı " + S + ". " + y + " yıl sonra yaşları toplamı kaç olur?", S + n * y,
          [S + y, S + (n + 1) * y, n === 2 ? S + 3 * y : S + 2 * y],
          "Her kardeş " + y + " yaş büyür: " + n + " · " + y + " = " + n * y + " eklenir. " + S + " + " + n * y + " = " + (S + n * y) + ".", { t: "yas1", n: n, S: S, y: y });
      }
      var a2 = rnd(5, 15), fark = rnd(3, 9), yil = rnd(5, 15), ab = ikiIsim();
      return soru(ab[0] + " " + a2 + ", " + ab[1] + " " + (a2 + fark) + " yaşındadır. " + yil + " yıl sonra yaşları farkı kaç olur?", fark,
        [fark + yil, fark + 2 * yil, yil],
        "Yaş farkı hiç değişmez: " + (a2 + fark) + " − " + a2 + " = " + fark + ".", { t: "yas2", fark: fark });
    },
    oran: function (zor) {
      var p, q;
      do { p = rnd(1, 5); q = rnd(1, 5); } while (p === q || ebob(p, q) !== 1);
      var k = rnd(2, zor ? 12 : 8), a = p * k, b = q * k, T = a + b;
      return soru(kH("a", "b") + " = " + kH(p, q) + " ve a + b = " + T + " ise a kaçtır?", a, [b, k, T / 2, a + k],
        "a = " + (p === 1 ? "" : p) + "k, b = " + (q === 1 ? "" : q) + "k: " + (p + q) + "k = " + T + " → k = " + k + ", a = " + p + " · " + k + " = " + a + ".", { t: "oran", p: p, q: q, T: T });
    },
    ters: function (zor) {
      var w1, d1, is, w2, deneme = 0;
      do { // 5 işçi 5 gün gibi durumlarda uygun w2 yok: o zaman w1 ve d1 de yeniden seçilir
        if (deneme++ % 20 === 0) { w1 = rnd(2, 6); d1 = rnd(4, 12); is = w1 * d1; }
        w2 = rnd(2, 12);
      } while (w2 === w1 || is % w2 !== 0 || is / w2 === d1);
      var ans = is / w2;
      return soru(w1 + " işçi bir işi " + d1 + " günde bitiriyor. Aynı hızda çalışan " + w2 + " işçi bu işi kaç günde bitirir?", ans,
        [d1 * w2 / w1, d1, ans + 1, d1 + w2 - w1],
        "İşçi sayısı ile süre ters orantılıdır: işçi " + (w2 > w1 ? "artınca süre azalır" : "azalınca süre artar") + ". İş " + w1 + " · " + d1 + " = " + is + " işçi-gün. " + is + " ÷ " + w2 + " = " + ans + " gün.", { t: "ters", w1: w1, d1: d1, w2: w2 });
    },
    dogruOr: function (zor) {
      var esya = rs(["kalem", "defter", "silgi", "kitap"]), n1 = rnd(2, 6), birim = rnd(3, zor ? 25 : 15), n2;
      do { n2 = rnd(2, 12); } while (n2 === n1);
      var T = n1 * birim, ans = n2 * birim;
      return soru(n1 + " " + esya + " " + T + " TL ise aynı " + { kalem: "kalemden", defter: "defterden", silgi: "silgiden", kitap: "kitaptan" }[esya] + " " + n2 + " tane kaç TL olur?", ans,
        [T * n1 / n2, T + n2, ans + birim, T * n2],
        "1 " + esya + " " + T + " ÷ " + n1 + " = " + birim + " TL. " + n2 + " " + esya + ": " + n2 + " · " + birim + " = " + ans + " TL.", { t: "dogru", n1: n1, T: T, n2: n2 });
    },

    // 🌋 Fonksiyon Yanardağı (doğrusal fonksiyonlar; zorda x² de var)
    fDeger: function (zor) {
      var k = rnd(zor ? -5 : -3, 5);
      if (zor && Math.random() < 0.4) {
        var b2 = rnd(-9, 9), v2 = k * k + b2;
        return soru("f(x) = x<sup>2</sup> " + isaretli(b2) + " ise f(" + sy(k) + ") kaçtır?", v2, [-k * k + b2, 2 * k + b2, k + b2],
          "x yerine " + sy(k) + " yaz: (" + sy(k) + ")<sup>2</sup> " + isaretli(b2) + " = " + k * k + " " + isaretli(b2) + " = " + sy(v2) + ". Negatif sayının karesi pozitiftir.", { t: "fkare", b: b2, k: k });
      }
      var a = rs([-3, -2, 2, 3, 4, 5]), b = rnd(-9, 9), v = a * k + b;
      return soru("f(x) = " + lin(a, b) + " ise f(" + sy(k) + ") kaçtır?", v, [a * k - b, a + k + b, a * (k + b), -v],
        "x yerine " + sy(k) + " yaz: " + sy(a) + " · (" + sy(k) + ") " + isaretli(b) + " = " + sy(a * k) + " " + isaretli(b) + " = " + sy(v) + ".", { t: "flin", a: a, b: b, k: k });
    },
    fDenk: function (zor) {
      var a = rs(zor ? [-3, -2, 2, 3, 4, 5] : [2, 3, 4, 5]), b = rnd(-9, 9), m = rnd(zor ? -6 : 1, 8), c = a * m + b;
      return soru("f(x) = " + lin(a, b) + " ve f(a) = " + sy(c) + " ise a kaçtır?", m, [a * c + b, m + 1, -m, c - b],
        "f(a) = " + lin(a, b).replace(/x/g, "a") + " = " + sy(c) + " → " + lin(a, 0).replace(/x/g, "a") + " = " + sy(c - b) + " → a = " + sy(m) + ".", { t: "fdenk", a: a, b: b, c: c });
    },
    fKaydir: function (zor) {
      var a = rs(zor ? [-3, -2, 2, 3, 4] : [2, 3, 4, 5]), b = rnd(-6, 6), h = rs(zor ? [-3, -2, -1, 1, 2, 3] : [1, 2, 3]);
      function o(p, q) { return { g: lin(p, q), v: p + "|" + q }; }
      var ic = "x " + (h > 0 ? "+ " + h : "− " + (-h));
      return soru("f(x) = " + lin(a, b) + " ise f(" + ic + ") hangisidir?", o(a, a * h + b), [o(a, b + h), o(a + h, b), o(a, a * h - b), o(a * h, b)],
        "x yerine (" + ic + ") yaz: " + sy(a) + "(" + ic + ") " + isaretli(b) + " = " + lin(a, a * h) + " " + isaretli(b) + " = " + lin(a, a * h + b) + ".", { t: "fkay", a: a, b: b, h: h });
    },
    bileske: function (zor) {
      var a = rs([2, 3, 4]), b = rnd(-5, 5), c = rs(zor ? [-2, 2, 3] : [2, 3]), d = rnd(-5, 5), k = rnd(zor ? -3 : 0, 4);
      var g = c * k + d, v = a * g + b, ters = c * (a * k + b) + d;
      return soru("f(x) = " + lin(a, b) + " ve g(x) = " + lin(c, d) + " ise (f ∘ g)(" + sy(k) + ") kaçtır?", v, [ters, (a * k + b) + g, (a * k + b) * g, g],
        "Önce içteki: g(" + sy(k) + ") = " + sy(g) + ". Sonra f(" + sy(g) + ") = " + a + " · (" + sy(g) + ") " + isaretli(b) + " = " + sy(v) + ".", { t: "bil", a: a, b: b, c: c, d: d, k: k });
    },
    tersF: function (zor) {
      var a = rs(zor ? [-3, -2, 2, 3, 4, 5] : [2, 3, 4, 5]), b = rnd(-9, 9), m = rnd(zor ? -5 : 0, 7), c = a * m + b;
      return soru("f(x) = " + lin(a, b) + " ise f<sup>−1</sup>(" + sy(c) + ") kaçtır?", m, [a * c + b, m + 1, -m, c],
        "f<sup>−1</sup>(" + sy(c) + ") = t demek f(t) = " + sy(c) + " demektir: " + lin(a, b).replace(/x/g, "t") + " = " + sy(c) + " → t = " + sy(m) + ".", { t: "ters", a: a, b: b, c: c });
    }
  };

  // ---- Bölgeler ve canavarlar ----
  var BOLGELER = [
    { id: "orman", ad: "Sayı Ormanı", ikon: "🌲", yon: "Sayı Ormanı'na", hikaye: "Ormana canavarlar dadandı. Her biri bir konunun bekçisi.",
      giris: "Sayı Ormanı'nın ağaçları EKOK ve EBOB ile büyür. Karanlık Büyücü'nün canavarları ağaçların arasına saklandı. Köylüler yardımını bekliyor; onlardan görev de alabilirsin.",
      cikis: "Kuzey Ejderhası yere düşerken pençesinden bir parşömen kaydı: \"Efendim Karanlık Büyücü, bataklıkta kesirleri parçalıyor…\" Yolun Kesir Bataklığı'na çıkıyor.",
      canavar: [
        { id: "yarasa", ad: "EKOK Yarasası", ni: "EKOK Yarasası'nı", ikon: "🦇", konu: ["ekok"], kad: "EKOK – EBOB", can: 80, vur: 15, xp: 30, altin: 15 },
        { id: "kurt", ad: "Yüzde Kurdu", ni: "Yüzde Kurdu'nu", ikon: "🐺", konu: ["yuzde"], kad: "Yüzde", can: 90, vur: 18, xp: 35, altin: 15 },
        { id: "dev", ad: "Denklem Devi", ni: "Denklem Devi'ni", ikon: "👹", konu: ["denklem"], kad: "Denklemler", can: 100, vur: 20, xp: 40, altin: 20 },
        { id: "hayalet", ad: "Mutlak Değer Hayaleti", ni: "Mutlak Değer Hayaleti'ni", ikon: "👻", konu: ["mutlak"], kad: "Mutlak Değer", can: 100, vur: 20, xp: 45, altin: 20 },
        { id: "ejder", ad: "Kuzey Ejderhası", ni: "Kuzey Ejderhası'nı", ikon: "🐉", kad: "Hepsi karışık", can: 180, vur: 25, xp: 100, altin: 50, boss: true }
      ] },
    { id: "bataklik", ad: "Kesir Bataklığı", ikon: "🌾", yon: "Kesir Bataklığı'na", hikaye: "Sisli bataklıkta kesirler parçalanmış. Onları yeniden bir araya getir!",
      giris: "Sisli bataklıkta bütün kesirler parçalanmış; balıkçılar ağlarını bile paylaşamıyor. Bataklık Timsahı, büyücünün en sadık bekçisi.",
      cikis: "Timsah sulara gömülünce sis dağıldı. Uzakta, zirvesi bulutlara değen Üs Dağı göründü. Büyücünün izleri oraya gidiyor.",
      canavar: [
        { id: "kurbaga", ad: "Sadeleştirme Kurbağası", ni: "Sadeleştirme Kurbağası'nı", ikon: "🐸", konu: ["sadeles", "ondalikKesir"], kad: "Sadeleştirme, ondalık sayılar", can: 130, vur: 22, xp: 50, altin: 25 },
        { id: "sivrisinek", ad: "Toplama Sivrisineği", ni: "Toplama Sivrisineği'ni", ikon: "🦟", konu: ["topla", "cikar"], kad: "Kesirlerde toplama, çıkarma", can: 140, vur: 23, xp: 55, altin: 25 },
        { id: "yilan", ad: "Çarpma Yılanı", ni: "Çarpma Yılanı'nı", ikon: "🐍", konu: ["carp", "bol"], kad: "Kesirlerde çarpma, bölme", can: 150, vur: 24, xp: 55, altin: 30 },
        { id: "salyangoz", ad: "Kesir Salyangozu", ni: "Kesir Salyangozu'nu", ikon: "🐌", konu: ["sayininKesri", "karsilastir", "ondalikIslem"], kad: "Sayının kesri, sıralama", can: 150, vur: 26, xp: 60, altin: 30 },
        { id: "timsah", ad: "Bataklık Timsahı", ni: "Bataklık Timsahı'nı", ikon: "🐊", kad: "Hepsi karışık", can: 260, vur: 30, xp: 140, altin: 70, boss: true }
      ] },
    { id: "dag", ad: "Üs Dağı", ikon: "⛰️", yon: "Üs Dağı'na", hikaye: "Dağın yamaçları kuvvetlerle, zirvesi köklerle dolu. Tırmanış başlıyor!",
      giris: "Üs Dağı'nda her şey katlanarak büyür. Madenciler köklerin derinine inemiyor; Dağ Kartalı bütün yolları kapatmış.",
      cikis: "Kartal kanatlarını kapatıp yere kondu: \"Büyücü, kalenin problemlerini kilitledi.\" Problem Kalesi'nin kapıları seni bekliyor.",
      canavar: [
        { id: "keci", ad: "Üs Keçisi", ni: "Üs Keçisi'ni", ikon: "🐐", konu: ["usCarp", "usBol", "usUs"], kad: "Üslü sayılarda işlemler", can: 170, vur: 26, xp: 65, altin: 35 },
        { id: "akrep", ad: "Negatif Üs Akrebi", ni: "Negatif Üs Akrebi'ni", ikon: "🦂", konu: ["negUs", "sifirUs", "parantez"], kad: "Negatif ve sıfır üs, parantez", can: 180, vur: 27, xp: 70, altin: 35 },
        { id: "ayi", ad: "Kök Ayısı", ni: "Kök Ayısı'nı", ikon: "🐻", konu: ["kokDisari", "kokKare"], kad: "Kök dışına çıkarma, √(x²)", can: 190, vur: 28, xp: 70, altin: 40 },
        { id: "koc", ad: "Kök Koçu", ni: "Kök Koçu'nu", ikon: "🐏", konu: ["kokCarp", "kokTopla"], kad: "Köklü sayılarda işlemler", can: 190, vur: 30, xp: 75, altin: 40 },
        { id: "kartal", ad: "Dağ Kartalı", ni: "Dağ Kartalı'nı", ikon: "🦅", kad: "Hepsi karışık", can: 320, vur: 35, xp: 180, altin: 90, boss: true }
      ] },
    { id: "kale", ad: "Problem Kalesi", ikon: "🏰", yon: "Problem Kalesi'ne", hikaye: "Kalenin kapıları ancak problemleri çözene açılır. Kale Lordu içeride bekliyor.",
      giris: "Kalenin her kapısı bir problemle kilitli. İşçiler duvarı bitiremiyor, havuzlar dolmuyor. Kale Lordu artık büyücüye hizmet ediyor.",
      cikis: "Kale Lordu diz çöktü: \"Büyücü, Fonksiyon Yanardağı'nda… Her sayıyı başka bir sayıya çeviriyor!\" Son yolculuk başlıyor.",
      canavar: [
        { id: "iskelet", ad: "İşçi İskeleti", ni: "İşçi İskeleti'ni", ikon: "💀", konu: ["isci"], kad: "İşçi problemleri (p yöntemi)", can: 210, vur: 30, xp: 80, altin: 45 },
        { id: "ahtapot", ad: "Havuz Ahtapotu", ni: "Havuz Ahtapotu'nu", ikon: "🐙", konu: ["havuz"], kad: "Havuz problemleri (p yöntemi)", can: 220, vur: 31, xp: 85, altin: 45 },
        { id: "zombi", ad: "Yaş Zombisi", ni: "Yaş Zombisi'ni", ikon: "🧟", konu: ["yas"], kad: "Yaş problemleri", can: 230, vur: 32, xp: 85, altin: 50 },
        { id: "orumcek", ad: "Oran Örümceği", ni: "Oran Örümceği'ni", ikon: "🕷️", konu: ["oran", "ters", "dogruOr"], kad: "Oran – orantı", can: 230, vur: 34, xp: 90, altin: 50 },
        { id: "lord", ad: "Kale Lordu", ni: "Kale Lordu'nu", ikon: "🧛", kad: "Hepsi karışık", can: 380, vur: 40, xp: 220, altin: 110, boss: true }
      ] },
    { id: "yanardag", ad: "Fonksiyon Yanardağı", ikon: "🌋", yon: "Fonksiyon Yanardağı'na", hikaye: "Yanardağın içinde Karanlık Büyücü bekliyor. Son savaş!",
      giris: "Yanardağın kalbinde Karanlık Büyücü, her sayıyı başka bir sayıya dönüştüren fonksiyonlar üretiyor. Lavların arasından geç, onu durdur!",
      cikis: "Karanlık Büyücü'nün asası kırıldı; sayılar yeniden yerine oturdu. Beş bölgenin köylüleri adını şarkılarla anıyor. Kuzey Diyarı kurtuldu!",
      canavar: [
        { id: "kertenkele", ad: "Değer Kertenkelesi", ni: "Değer Kertenkelesi'ni", ikon: "🦎", konu: ["fDeger"], kad: "Fonksiyonda değer bulma", can: 250, vur: 36, xp: 95, altin: 55 },
        { id: "domuz", ad: "Kaydırma Domuzu", ni: "Kaydırma Domuzu'nu", ikon: "🐗", konu: ["fKaydir", "fDenk"], kad: "f(x + 1), f(a) = c", can: 260, vur: 37, xp: 100, altin: 55 },
        { id: "boga", ad: "Bileşke Boğası", ni: "Bileşke Boğası'nı", ikon: "🐂", konu: ["bileske"], kad: "Bileşke fonksiyon", can: 270, vur: 38, xp: 100, altin: 60 },
        { id: "baykus", ad: "Ters Baykuş", ni: "Ters Baykuş'u", ikon: "🦉", konu: ["tersF"], kad: "Ters fonksiyon", can: 270, vur: 38, xp: 105, altin: 60 },
        { id: "buyucu", ad: "Karanlık Büyücü", ni: "Karanlık Büyücü'yü", ikon: "👿", kad: "Hepsi karışık", can: 460, vur: 46, xp: 300, altin: 150, boss: true }
      ] }
  ];
  BOLGELER.forEach(function (b) {
    var hepsi = [];
    b.canavar.forEach(function (c) { if (c.konu) hepsi = hepsi.concat(c.konu); });
    b.canavar.forEach(function (c) { if (c.boss) c.konu = hepsi; });
  });
  var KAHRAMAN = [
    ["🧙", "Büyücü", "🔮 Her savaşta bir kez yanlış bir şıkkı siler."],
    ["🧝", "Okçu", "🏹 ⚡ Hızlı vuruş süresi 10 saniye."],
    ["🥷", "Ninja", "💨 Her savaşta ilk yanlışta darbe almaz."],
    ["🦸", "Kahraman", "💪 30 can fazlası var."]
  ];
  function sinif() { for (var i = 0; i < KAHRAMAN.length; i++) if (KAHRAMAN[i][0] === K.kah) return KAHRAMAN[i]; return KAHRAMAN[0]; }
  var ESYA = {
    tuy: ["🪶", "Hız Tüyü", "⚡ hızlı vuruş süresi +2 sn"],
    yuzuk: ["💍", "Bilge Yüzüğü", "+15 can"],
    dis: ["🦷", "Ejder Dişi", "+5 güç"],
    pelerin: ["🧥", "Gölge Pelerini", "canavarın vuruşu −3"],
    asa: ["🪄", "Işık Asası", "⚡ hızlı vuruş ×1,75"]
  };
  // Köylü görevleri: konu (o konulardan n doğru), hizli (o bölgede n ⚡), hatasiz (o canavarı ★★★ yen)
  var GOREVLER = [
    { id: "o1", b: "orman", kim: "👵 Nine Ayşe", metin: "Torunum EKOK ile EBOB'u karıştırıyor. 5 EKOK – EBOB sorusunu doğru çöz.", tur: "konu", konu: ["ekok"], n: 5, odul: { altin: 30 } },
    { id: "o2", b: "orman", kim: "🧔 Oduncu Mert", metin: "Yüzde Kurdu koyun sürüsünü dağıttı. Onu hiç yanlış yapmadan yen (★★★).", tur: "hatasiz", c: "kurt", odul: { esya: "tuy" } },
    { id: "o3", b: "orman", kim: "🧒 Küçük Can", metin: "Ormanda 3 kez ⚡ hızlı vuruş yap, ben de izleyeyim!", tur: "hizli", n: 3, odul: { altin: 20, iksir: 1 } },
    { id: "b1", b: "bataklik", kim: "👩 Balıkçı Elif", metin: "Ağlarımı paylaşamıyorum. 6 kesir toplama ya da çıkarma sorusu çöz.", tur: "konu", konu: ["topla", "cikar"], n: 6, odul: { altin: 50 } },
    { id: "b2", b: "bataklik", kim: "👴 Bilge Dede", metin: "Kesir Salyangozu'nu hatasız yen (★★★); sana yüzüğümü vereyim.", tur: "hatasiz", c: "salyangoz", odul: { esya: "yuzuk" } },
    { id: "b3", b: "bataklik", kim: "🧒 Küçük Deniz", metin: "Bataklıkta 5 kez ⚡ hızlı vuruş yap.", tur: "hizli", n: 5, odul: { altin: 30, iksir: 1 } },
    { id: "d1", b: "dag", kim: "👩 Çoban Zeynep", metin: "Keçilerim üslerle kaçıyor. 6 üslü sayı sorusu çöz.", tur: "konu", konu: ["usCarp", "usBol", "usUs", "negUs", "sifirUs", "parantez"], n: 6, odul: { altin: 60 } },
    { id: "d2", b: "dag", kim: "🧔 Madenci Deniz", metin: "Kök Ayısı madeni kapattı. Onu hatasız yen (★★★).", tur: "hatasiz", c: "ayi", odul: { esya: "dis" } },
    { id: "d3", b: "dag", kim: "🧒 Küçük Ece", metin: "Dağda 6 kez ⚡ hızlı vuruş yap.", tur: "hizli", n: 6, odul: { altin: 40, iksir: 1 } },
    { id: "k1", b: "kale", kim: "💂 Muhafız Ali", metin: "Kale işçileri işi bitiremiyor. 5 işçi ya da havuz sorusu çöz.", tur: "konu", konu: ["isci", "havuz"], n: 5, odul: { altin: 70 } },
    { id: "k2", b: "kale", kim: "👸 Prenses Ece", metin: "Oran Örümceği ağını kuleme ördü. Onu hatasız yen (★★★).", tur: "hatasiz", c: "orumcek", odul: { esya: "pelerin" } },
    { id: "k3", b: "kale", kim: "🧒 Küçük Mert", metin: "Kalede 6 kez ⚡ hızlı vuruş yap.", tur: "hizli", n: 6, odul: { altin: 50, iksir: 1 } },
    { id: "y1", b: "yanardag", kim: "🧚 Peri Lale", metin: "Fonksiyonlar lavları büyütüyor. 6 fonksiyon sorusu çöz.", tur: "konu", konu: ["fDeger", "fDenk", "fKaydir", "bileske", "tersF"], n: 6, odul: { altin: 80 } },
    { id: "y2", b: "yanardag", kim: "👵 Nine Ayşe", metin: "Buraya kadar geldim! Bileşke Boğası'nı hatasız yen (★★★); sana asamı vereyim.", tur: "hatasiz", c: "boga", odul: { esya: "asa" } }
  ];
  var KILIC = [["🗡️", "Tahta Kılıç", 40], ["⚔️", "Demir Kılıç", 90], ["⚔️", "Çelik Kılıç", 160], ["✨", "Kuzey Kılıcı", 250]];
  var KALKAN = [["🛡️", "Tahta Kalkan", 35], ["🛡️", "Demir Kalkan", 80], ["🛡️", "Çelik Kalkan", 140], ["✨", "Kuzey Kalkanı", 220]];
  var KILIC_GUC = 5, KALKAN_KORUMA = 3;

  // ---- Kayıt ----
  function oku() {
    var k;
    try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; }
    k.sv = k.sv || 1; k.xp = k.xp || 0; k.iksir = k.iksir === undefined ? 1 : k.iksir;
    k.altin = k.altin || 0; k.kilic = k.kilic || 0; k.kalkan = k.kalkan || 0;
    k.yildiz = k.yildiz || {}; k.b = k.b || {}; k.bs = k.bs || 0;
    k.esya = k.esya || {}; k.gv = k.gv || {}; k.gt = k.gt || {}; k.hg = k.hg || {};
    if (k.acik !== undefined || k.tur !== undefined) { // küçük sürümden taşı
      k.b.orman = { acik: k.acik || 0, tur: k.tur || 0 };
      delete k.acik; delete k.tur;
    }
    BOLGELER.forEach(function (b) { k.b[b.id] = k.b[b.id] || { acik: 0, tur: 0 }; });
    if (k.ses === undefined) k.ses = true;
    if (!bolgeAcik(k, k.bs)) k.bs = 0;
    return k;
  }
  function bolgeAcik(k, i) { return i === 0 || (i > 0 && i < BOLGELER.length && k.b[BOLGELER[i - 1].id].tur > 0); }
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }
  var K = oku();

  function maxCan() { return 100 + 10 * (K.sv - 1) + (K.kah === "🦸" ? 30 : 0) + (K.esya.yuzuk ? 15 : 0); }
  function guc() { return 20 + 4 * (K.sv - 1) + KILIC_GUC * K.kilic + (K.esya.dis ? 5 : 0); }
  function hizliMs() { return (K.kah === "🧝" ? 10000 : 7000) + (K.esya.tuy ? 2000 : 0); }
  function hizliCarpan() { return K.esya.asa ? 1.75 : 1.5; }
  function koruma() { return KALKAN_KORUMA * K.kalkan + (K.esya.pelerin ? 3 : 0); }
  function gerekXp() { return 60 + 20 * (K.sv - 1); }
  function turu(bi) { return K.b[BOLGELER[bi].id].tur; }
  function dusCan(c, bi) { return Math.round(c.can * (1 + 0.25 * turu(bi))); }
  function dusVur(c, bi) { return Math.max(5, c.vur + 3 * turu(bi) - koruma()); }

  // ---- Ses (Web Audio, dosya yok) ----
  // Doğru/yanlış/kutlama sesleri Hızlı Test'tekilerle aynı (oyun.js → SESLER).
  var ses = null;
  function ton(c, frekans, bas, sure, tip, siddet) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(frekans, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(siddet || 0.2, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    dogru: function (c) { ton(c, 784, 0, 0.16, "triangle", 0.22); ton(c, 1175, 0.09, 0.28, "triangle", 0.2); ton(c, 2349, 0.12, 0.2, "sine", 0.04); },
    hizli: function (c) { SESLER.dogru(c); for (var i = 0; i < 4; i++) ton(c, 1800 + i * 400, 0.2 + i * 0.06, 0.1, "sine", 0.06); },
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
    iksir: function (c) { ton(c, 600, 0, 0.12, "triangle", 0.18); ton(c, 900, 0.08, 0.18, "triangle", 0.16); ton(c, 1350, 0.16, 0.22, "sine", 0.08); },
    altin: function (c) { ton(c, 1319, 0, 0.08, "square", 0.06); ton(c, 1760, 0.07, 0.18, "square", 0.06); },
    zafer: function (c) {
      [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); });
      [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); });
      for (var i = 0; i < 8; i++) ton(c, 2000 + Math.random() * 2000, 0.7 + i * 0.12, 0.12, "sine", 0.05);
    },
    yenilgi: function (c) { [392, 330, 262].forEach(function (fr, i) { ton(c, fr, i * 0.2, 0.3, "triangle", 0.18); }); }
  };
  function cal(ad) {
    if (!K.ses || !SESLER[ad]) return;
    try {
      if (!ses) ses = new (window.AudioContext || window.webkitAudioContext)();
      if (ses.state === "suspended") ses.resume();
      SESLER[ad](ses);
    } catch (e) { /* ses çalmazsa oyun devam eder */ }
  }

  // Zaferde ana sayfadaki karşılama gibi uçuşan yıldızlar ve üstte kısa yazı (style.css → .karsila-yildizlar, .karsila-yazi)
  function yildizYagmuru(metin, buyuk) {
    if (!AZ_HAREKET) {
      var kat = document.createElement("div");
      kat.className = "karsila-yildizlar";
      kat.setAttribute("aria-hidden", "true");
      var adet = buyuk ? 45 : 28;
      for (var i = 0; i < adet; i++) {
        var y = document.createElement("span");
        y.textContent = i % 3 ? "✦" : "⭐";
        y.style.left = (3 + Math.random() * 94) + "%";
        y.style.top = (15 + Math.random() * 65) + "%";
        y.style.fontSize = (12 + Math.random() * (buyuk ? 22 : 16)) + "px";
        y.style.animationDelay = (Math.random() * (buyuk ? 0.9 : 0.5)) + "s";
        y.style.setProperty("--dx", (Math.random() * 100 - 50) + "px");
        kat.appendChild(y);
      }
      document.body.appendChild(kat);
      setTimeout(function () { kat.remove(); }, buyuk ? 2400 : 1900);
    }
    var eski = document.querySelector(".karsila-yazi.mc-yazi");
    if (eski) eski.remove();
    var yazi = document.createElement("div");
    yazi.className = "karsila-yazi mc-yazi";
    yazi.setAttribute("role", "status");
    yazi.textContent = metin;
    document.body.appendChild(yazi);
    var bas = AZ_HAREKET ? 0 : 300;
    setTimeout(function () { yazi.classList.add("gorun"); }, bas);
    setTimeout(function () { yazi.classList.remove("gorun"); }, bas + 3000);
    setTimeout(function () { yazi.remove(); }, bas + 3600);
  }

  function say(yol, baslik) { if (window.KK_SAY) window.KK_SAY(yol, baslik); }

  // ---- Ekranlar ----
  var S = null; // savaş durumu
  var zaman = [];
  function temizle() { zaman.forEach(clearTimeout); zaman = []; }
  function sonra(f, ms) { zaman.push(setTimeout(f, ms)); }

  function durumHtml() {
    var oran = Math.min(100, Math.round(100 * K.xp / gerekXp()));
    return '<div class="mc-durum">' +
      '<span class="mc-kah-ikon" aria-hidden="true">' + K.kah + '</span>' +
      '<div class="mc-durum-bilgi"><div><b>Seviye ' + K.sv + '</b> · ❤️ ' + maxCan() + ' · ⚔️ ' + guc() + (koruma() ? ' · 🛡️ ' + koruma() : '') + ' · 🧪 ' + K.iksir + ' · 🪙 ' + K.altin + '</div>' +
      '<div class="mc-xp" title="Deneyim"><i style="width:' + oran + '%"></i></div><small>XP ' + K.xp + ' / ' + gerekXp() + '</small></div>' +
      '<button type="button" class="mc-ses" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button></div>';
  }

  function secimCiz(degistir) {
    temizle(); S = null;
    kok.innerHTML = '<h2 class="mc-baslik">' + (degistir ? "Kahramanını değiştir" : "Kahramanını seç") + '</h2>' +
      (degistir ? '<p class="mc-hikaye">Seviyen, altının, eşyaların ve bölgelerin aynen kalır; sadece kahramanın ve gücü değişir.</p>' :
      '<div class="mc-hikaye-kart b-orman"><div class="mc-hikaye-ikon" aria-hidden="true">📜</div><p>Kuzey Diyarı\'nda her şey sayılarla işlerdi. Bir gün <b>Karanlık Büyücü</b> sayıları karıştırdı ve beş bölgeye canavarlar saldı: Sayı Ormanı, Kesir Bataklığı, Üs Dağı, Problem Kalesi ve Fonksiyon Yanardağı. Diyarı ancak matematik bilen bir kahraman kurtarabilir: sen!</p></div>' +
      '<p class="mc-hikaye">Doğru cevap canavara vurur; çabuk cevap verirsen ⚡ hızlı vuruş olur. Yanlış cevapta canavar sana vurur. Her kahramanın bir gücü var:</p>') +
      '<div class="mc-kahramanlar">' + KAHRAMAN.map(function (h) {
        return '<button type="button" class="mc-kah-sec' + (degistir && h[0] === K.kah ? " secili" : "") + '" data-kah="' + h[0] + '"><span>' + h[0] + '</span><b>' + h[1] + '</b><small>' + h[2] + '</small></button>';
      }).join("") + '</div>' +
      (degistir ? '<div class="mc-sonuc-dugme"><button type="button" class="btn" data-harita>🗺 Haritaya dön</button></div>' : '');
  }

  function yildizHtml(n) { var s = ""; for (var i = 1; i <= 3; i++) s += i <= n ? "★" : "☆"; return '<span class="mc-yildiz" aria-label="' + n + ' yıldız">' + s + '</span>'; }
  function bolgeYildiz(b) { var t = 0; b.canavar.forEach(function (c) { t += K.yildiz[c.id] || 0; }); return t; }

  function odulYazi(o) {
    var l = [];
    if (o.altin) l.push("+" + o.altin + " 🪙");
    if (o.iksir) l.push("+" + o.iksir + " 🧪");
    if (o.esya) l.push(ESYA[o.esya][0] + " " + ESYA[o.esya][1] + " (" + ESYA[o.esya][2] + ")");
    return l.join(" · ");
  }
  function gorevlerHtml(B) {
    var l = GOREVLER.filter(function (g) { return g.b === B.id; });
    if (!l.length) return "";
    return '<div class="mc-gorevler"><h3>📜 Köylülerin görevleri</h3><ul>' + l.map(function (g) {
      var bitti = !!K.gt[g.id], n = g.n || 1, v = Math.min(n, K.gv[g.id] || 0);
      return '<li class="mc-gorev' + (bitti ? " bitti" : "") + '"><b>' + g.kim + '</b><span>' + g.metin + '</span>' +
        '<small>' + (bitti ? "✓ Tamamlandı · " : (n > 1 ? v + " / " + n + " · " : "")) + "Ödül: " + odulYazi(g.odul) + '</small>' +
        (!bitti && n > 1 ? '<div class="mc-gorev-cubuk"><i style="width:' + Math.round(100 * v / n) + '%"></i></div>' : '') + '</li>';
    }).join("") + '</ul></div>';
  }
  // Görev ilerlemesi: tur "dogru" (bilgi: konu, bolge, hizli) ya da "zafer" (bilgi: c, y). Biten görevlerin ödülü hemen verilir.
  function gorevIlerle(tur, bilgi) {
    var biten = [];
    GOREVLER.forEach(function (g) {
      if (K.gt[g.id]) return;
      var ok = (g.tur === "konu" && tur === "dogru" && g.konu.indexOf(bilgi.konu) >= 0) ||
        (g.tur === "hizli" && tur === "dogru" && bilgi.hizli && bilgi.bolge === g.b) ||
        (g.tur === "hatasiz" && tur === "zafer" && bilgi.c === g.c && bilgi.y === 3);
      if (!ok) return;
      K.gv[g.id] = (K.gv[g.id] || 0) + 1;
      if (K.gv[g.id] >= (g.n || 1)) {
        K.gt[g.id] = 1;
        var o = g.odul;
        if (o.altin) K.altin += o.altin;
        if (o.iksir) K.iksir = Math.min(IKSIR_EN_COK, K.iksir + o.iksir);
        if (o.esya) K.esya[o.esya] = 1;
        biten.push(g);
        say("olay/macera/gorev-" + g.id, "Macera: görev");
      }
    });
    yaz();
    return biten;
  }
  function gorevNot(biten) {
    return biten.map(function (g) { return '<p class="mc-gorev-not">📜 Görev tamamlandı: ' + g.kim + ' → ' + odulYazi(g.odul) + '</p>'; }).join("");
  }

  function hikayeCiz(bi) {
    temizle(); S = null;
    var B = BOLGELER[bi];
    kok.innerHTML = durumHtml() + '<div class="mc-hikaye-kart b-' + B.id + '"><div class="mc-hikaye-ikon" aria-hidden="true">📜</div>' +
      '<h2 class="mc-baslik">' + B.ikon + ' ' + B.ad + '</h2><p>' + B.giris + '</p>' +
      '<button type="button" class="btn birincil" data-hikaye="' + bi + '">Haritaya geç →</button></div>';
  }

  function haritaCiz(not) {
    temizle(); S = null;
    var bi = K.bs, B = BOLGELER[bi], D = K.b[B.id];
    if (!K.hg[B.id]) { hikayeCiz(bi); return; }
    var secici = '<div class="mc-bolgeler" role="group" aria-label="Bölgeler">' + BOLGELER.map(function (b, i) {
      var acik = bolgeAcik(K, i);
      return '<button type="button" class="mc-bolge-btn' + (i === bi ? " secili" : "") + '" data-bolge="' + i + '"' + (acik ? "" : " disabled") + '>' +
        '<span aria-hidden="true">' + (acik ? b.ikon : "🔒") + '</span> ' + b.ad + (acik ? ' <small>★ ' + bolgeYildiz(b) + '/' + 3 * b.canavar.length + '</small>' : '') + '</button>';
    }).join("") + '</div>';
    var ust = D.tur > 0 ? '<p class="mc-zafer-not">🏆 Burayı ' + D.tur + ' kez kurtardın! Canavarlar daha güçlü döndü (Güç ' + (D.tur + 1) + '), sorular zorlaştı.</p>' : '<p class="mc-zafer-not">' + B.hikaye + '</p>';
    kok.innerHTML = durumHtml() + (not ? '<p class="mc-bildirim">' + not + '</p>' : "") + secici +
      '<div class="mc-harita b-' + B.id + '"><div class="mc-harita-ust"><h2 class="mc-baslik">' + B.ikon + ' ' + B.ad + '</h2>' +
      '<button type="button" class="mc-dukkan-btn" data-dukkan>🛒 Dükkân · 🪙 ' + K.altin + '</button></div>' + ust +
      '<ol class="mc-yol">' + B.canavar.map(function (c, i) {
        var kilit = i > D.acik && D.tur === 0;
        return '<li><button type="button" class="mc-dugum' + (c.boss ? " boss" : "") + (kilit ? " kilit" : "") + '" data-dovus="' + bi + ':' + i + '"' + (kilit ? " disabled" : "") + '>' +
          '<span class="mc-dugum-ikon" aria-hidden="true">' + (kilit ? "🔒" : c.ikon) + '</span>' +
          '<span class="mc-dugum-yazi"><b>' + c.ad + '</b><small>' + c.kad + ' · ❤️ ' + dusCan(c, bi) + '</small></span>' +
          (K.yildiz[c.id] ? yildizHtml(K.yildiz[c.id]) : (kilit ? "" : '<span class="mc-dovus-yaz">Savaş →</span>')) +
          '</button></li>';
      }).join("") + '</ol></div>' + gorevlerHtml(B) +
      '<p class="mc-alt-not">' + K.kah + ' <b>' + sinif()[1] + '</b>: ' + sinif()[2] + ' Her zaferde XP, 🪙 altın ve 🧪 iksir kazanırsın (iksir en çok ' + IKSIR_EN_COK + '). Altınla dükkândan kılıç ve kalkan alırsın; köylülerin görevleri özel eşya verir. Bölgenin son düşmanını yenince sıradaki bölge açılır. Hatasız zafer ★★★. ' +
      '<button type="button" class="mc-link" data-kah-degistir>🔄 Kahramanı değiştir</button> · <button type="button" class="mc-link" data-sifirla>↺ Baştan başla</button></p>';
  }

  function dukkanCiz(not) {
    temizle(); S = null;
    function satir(liste, seviye, ne, etki, veri) {
      var sahip = seviye ? liste[seviye - 1][0] + " " + liste[seviye - 1][1] : "Yok";
      if (seviye >= liste.length) return '<li class="mc-urun"><span class="mc-urun-ikon">' + liste[seviye - 1][0] + '</span><span class="mc-urun-yazi"><b>' + liste[seviye - 1][1] + '</b><small>' + ne + ': en iyisi sende!</small></span><span class="mc-urun-tamam">✓</span></li>';
      var s = liste[seviye], yeter = K.altin >= s[2];
      return '<li class="mc-urun"><span class="mc-urun-ikon">' + s[0] + '</span><span class="mc-urun-yazi"><b>' + s[1] + '</b><small>' + etki + ' · Şu an: ' + sahip + '</small></span>' +
        '<button type="button" class="btn' + (yeter ? " birincil" : "") + '" data-al="' + veri + '"' + (yeter ? "" : " disabled") + '>🪙 ' + s[2] + '</button></li>';
    }
    var iksirOlur = K.altin >= IKSIR_FIYAT && K.iksir < IKSIR_EN_COK;
    kok.innerHTML = durumHtml() + (not ? '<p class="mc-bildirim">' + not + '</p>' : "") +
      '<div class="mc-dukkan"><h2 class="mc-baslik">🛒 Dükkân</h2><p class="mc-hikaye">Altının: <b>🪙 ' + K.altin + '</b>. Canavarları yendikçe altın kazanırsın.</p><ul class="mc-urunler">' +
      satir(KILIC, K.kilic, "Kılıç", "+" + KILIC_GUC + " güç", "kilic") +
      satir(KALKAN, K.kalkan, "Kalkan", "Canavarın vuruşu −" + KALKAN_KORUMA, "kalkan") +
      '<li class="mc-urun"><span class="mc-urun-ikon">🧪</span><span class="mc-urun-yazi"><b>İksir</b><small>Savaşta +' + IKSIR_CAN + ' can · Sende ' + K.iksir + ' / ' + IKSIR_EN_COK + '</small></span>' +
      '<button type="button" class="btn' + (iksirOlur ? " birincil" : "") + '" data-al="iksir"' + (iksirOlur ? "" : " disabled") + '>🪙 ' + IKSIR_FIYAT + '</button></li>' +
      '</ul>' + cantaHtml() + '<div class="mc-sonuc-dugme"><button type="button" class="btn" data-harita>🗺 Haritaya dön</button></div></div>';
  }
  function cantaHtml() {
    var l = Object.keys(ESYA).filter(function (e) { return K.esya[e]; });
    return '<h3 class="mc-canta-baslik">🎒 Çantan</h3>' + (l.length ? '<ul class="mc-canta">' + l.map(function (e) {
      return '<li><span>' + ESYA[e][0] + '</span><b>' + ESYA[e][1] + '</b><small>' + ESYA[e][2] + '</small></li>';
    }).join("") + '</ul>' : '<p class="mc-hikaye">Özel eşyalar dükkânda satılmaz; köylülerin görevlerini yaparak kazanılır.</p>');
  }

  function satinAl(ne) {
    var liste = ne === "kilic" ? KILIC : ne === "kalkan" ? KALKAN : null, not;
    if (liste) {
      var sv = K[ne];
      if (sv >= liste.length || K.altin < liste[sv][2]) return;
      K.altin -= liste[sv][2]; K[ne] = sv + 1;
      not = liste[sv][0] + " " + liste[sv][1] + " senin! " + (ne === "kilic" ? "Gücün " + guc() + " oldu." : "Canavarların vuruşu " + koruma() + " azaldı.");
      say("olay/macera/dukkan-" + ne, "Macera: dükkân");
    } else {
      if (K.altin < IKSIR_FIYAT || K.iksir >= IKSIR_EN_COK) return;
      K.altin -= IKSIR_FIYAT; K.iksir++;
      not = "🧪 İksir aldın.";
    }
    yaz(); cal("altin");
    dukkanCiz(not);
  }

  function savasBasla(bi, i) {
    temizle();
    var c = BOLGELER[bi].canavar[i];
    S = { bi: bi, i: i, c: c, dcan: dusCan(c, bi), dmax: dusCan(c, bi), kcan: maxCan(), yanlis: 0, kilit: true, q: null, t0: 0,
      buyu: K.kah === "🧙" ? 1 : 0, ninja: K.kah === "🥷" };
    kok.innerHTML = durumHtml() +
      '<div class="mc-arena b-' + BOLGELER[bi].id + '">' +
        '<div class="mc-taraf mc-kah"><div class="mc-ikon" id="mc-kah">' + K.kah + '</div><div class="mc-can"><i id="mc-kcan"></i></div><small id="mc-kcan-y"></small></div>' +
        '<div class="mc-vs">⚔️</div>' +
        '<div class="mc-taraf mc-dus"><div class="mc-ikon" id="mc-dus">' + c.ikon + '</div><div class="mc-can dus"><i id="mc-dcan"></i></div><small id="mc-dcan-y"></small></div>' +
      '</div>' +
      '<p class="mc-dus-ad">' + c.ad + ' <small>· ' + c.kad + '</small></p>' +
      '<div class="mc-hiz" title="⚡ Hızlı vuruş süresi"><i id="mc-hiz"></i></div>' +
      '<p class="mc-soru" id="mc-soru"></p>' +
      '<div class="mc-secenekler" id="mc-sec"></div>' +
      '<div class="mc-not" id="mc-not"></div>' +
      '<div class="mc-savas-alt">' + (S.buyu ? '<button type="button" class="btn" data-buyu>🔮 Büyü</button>' : '') +
      '<button type="button" class="btn" data-iksir></button><button type="button" class="btn" data-kac>🏃 Kaç</button></div>';
    canlar();
    sonra(yeniSoru, 300);
  }

  function canlar() {
    if (!S) return;
    var kc = document.getElementById("mc-kcan"), dc = document.getElementById("mc-dcan");
    kc.style.width = Math.max(0, 100 * S.kcan / maxCan()) + "%";
    kc.className = S.kcan <= maxCan() * 0.3 ? "az" : "";
    dc.style.width = Math.max(0, 100 * S.dcan / S.dmax) + "%";
    document.getElementById("mc-kcan-y").textContent = "❤️ " + Math.max(0, S.kcan) + " / " + maxCan();
    document.getElementById("mc-dcan-y").textContent = "❤️ " + Math.max(0, S.dcan) + " / " + S.dmax;
    var ib = kok.querySelector("[data-iksir]");
    if (ib) { ib.textContent = "🧪 İksir (" + K.iksir + ")"; ib.disabled = K.iksir < 1 || S.kcan >= maxCan() || S.kcan <= 0; }
  }

  function yeniSoru() {
    if (!S) return;
    var konu = rs(S.c.konu);
    S.konu = konu;
    S.q = KONU[konu](!!S.c.boss || turu(S.bi) > 0);
    document.getElementById("mc-soru").innerHTML = S.q.s;
    document.getElementById("mc-not").innerHTML = "";
    document.getElementById("mc-sec").innerHTML = S.q.secenek.map(function (x, j) {
      return '<button type="button" class="mc-secenek" data-cevap="' + j + '"><span class="mc-harf">' + "ABC"[j] + '</span><span class="mc-sec-yazi">' + goster(x) + '</span></button>';
    }).join("");
    var hiz = document.getElementById("mc-hiz");
    hiz.style.transition = "none"; hiz.style.width = "100%";
    void hiz.offsetWidth;
    hiz.style.transition = "width " + hizliMs() + "ms linear"; hiz.style.width = "0%";
    S.t0 = Date.now(); S.kilit = false;
    var bb = kok.querySelector("[data-buyu]");
    if (bb) bb.disabled = S.buyu < 1;
  }

  function sars(id) {
    var el = document.getElementById(id);
    if (!el || AZ_HAREKET) return;
    el.classList.remove("sars"); void el.offsetWidth; el.classList.add("sars");
  }
  function hasarYaz(id, metin, sinif) {
    var el = document.getElementById(id);
    if (!el) return;
    var s = document.createElement("span");
    s.className = "mc-hasar " + (sinif || ""); s.textContent = metin;
    el.parentNode.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1100);
  }

  function cevapla(j) {
    if (!S || S.kilit) return;
    S.kilit = true;
    var dt = Date.now() - S.t0, sec = S.q.secenek[j], dogru = sec === S.q.dogru;
    var hiz = document.getElementById("mc-hiz");
    hiz.style.transition = "none"; hiz.style.width = getComputedStyle(hiz).width;
    var dug = kok.querySelectorAll(".mc-secenek");
    dug.forEach(function (b, n) {
      b.disabled = true;
      if (S.q.secenek[n] === S.q.dogru) b.classList.add("dogru");
      else if (n === j) b.classList.add("yanlis");
    });
    var not = document.getElementById("mc-not");
    if (dogru) {
      var hizli = dt <= hizliMs(), h = Math.round(guc() * (hizli ? hizliCarpan() : 1));
      S.dcan -= h;
      hasarYaz("mc-dus", "−" + h, hizli ? "hizli" : "");
      sars("mc-dus"); cal(hizli ? "hizli" : "dogru");
      var biten = gorevIlerle("dogru", { konu: S.konu, bolge: BOLGELER[S.bi].id, hizli: hizli });
      not.innerHTML = '<p class="mc-iyi">✓ Doğru! ' + (hizli ? "⚡ Hızlı vuruş: " : "Vuruş: ") + h + '</p>' + gorevNot(biten);
      if (biten.length) { cal("altin"); var dd = kok.querySelector(".mc-durum"); if (dd) dd.outerHTML = durumHtml(); }
      S.gorevler = (S.gorevler || []).concat(biten);
      canlar();
      if (S.dcan <= 0) sonra(zafer, biten.length ? 1600 : 900); else sonra(yeniSoru, biten.length ? 1800 : 1000);
    } else {
      var v = dusVur(S.c, S.bi), kacis = S.ninja;
      if (kacis) { v = 0; S.ninja = false; }
      S.kcan -= v; S.yanlis++;
      hasarYaz("mc-kah", kacis ? "💨" : "−" + v);
      if (!kacis) sars("mc-kah");
      cal("yanlis");
      canlar();
      not.innerHTML = '<p class="mc-kotu">✗ ' + (kacis ? '💨 Gölge kaçışı! ' + S.c.ad + ' vurdu ama darbe sana değmedi.' : S.c.ad + ' vurdu: −' + v + '.') + ' Doğrusu: <b>' + goster(S.q.dogru) + '</b></p>' +
        '<p class="mc-aciklama">' + S.q.a + '</p>' +
        '<button type="button" class="btn mc-devam" data-devam>' + (S.kcan <= 0 ? "Devam" : "Sonraki soru →") + '</button>';
      var d = not.querySelector("[data-devam]");
      if (d) d.focus({ preventScroll: true });
    }
  }

  function buyuYap() {
    if (!S || S.kilit || S.buyu < 1) return;
    var adaylar = [];
    kok.querySelectorAll(".mc-secenek").forEach(function (b, n) { if (!b.disabled && S.q.secenek[n] !== S.q.dogru) adaylar.push(b); });
    if (!adaylar.length) return;
    var b = rs(adaylar);
    b.disabled = true; b.classList.add("silindi");
    S.buyu--;
    var bb = kok.querySelector("[data-buyu]"); if (bb) bb.disabled = true;
    cal("iksir");
  }

  function devam() {
    if (!S) return;
    if (S.kcan <= 0) yenilgi(); else yeniSoru();
  }

  function iksirIc() {
    if (!S || K.iksir < 1 || S.kcan >= maxCan() || S.kcan <= 0) return;
    K.iksir--; yaz();
    var once = S.kcan;
    S.kcan = Math.min(maxCan(), S.kcan + IKSIR_CAN);
    hasarYaz("mc-kah", "+" + (S.kcan - once), "iyi");
    cal("iksir");
    canlar();
    var d = kok.querySelector(".mc-durum"); if (d) d.outerHTML = durumHtml();
  }

  function zafer() {
    var c = S.c, bi = S.bi, i = S.i, B = BOLGELER[bi], D = K.b[B.id], tur = D.tur;
    var y = S.yanlis === 0 ? 3 : S.yanlis <= 2 ? 2 : 1;
    var xp = Math.round(c.xp * (1 + 0.5 * tur)), altin = Math.round(c.altin * (1 + 0.5 * tur));
    K.yildiz[c.id] = Math.max(K.yildiz[c.id] || 0, y);
    var iksirKazan = K.iksir < IKSIR_EN_COK;
    if (iksirKazan) K.iksir++;
    K.xp += xp; K.altin += altin;
    var atla = 0;
    while (K.xp >= gerekXp()) { K.xp -= gerekXp(); K.sv++; atla++; }
    if (!c.boss && i === D.acik) D.acik++;
    var biten = (S.gorevler || []).concat(gorevIlerle("zafer", { c: c.id, y: y }));
    var bossNot = "", yeniBolge = null, diyar = false, kurtar = B.ad + (B.id === "kale" ? "'ni" : "'nı");
    if (c.boss) {
      if (D.tur === 0 && bi + 1 < BOLGELER.length) yeniBolge = bi + 1;
      diyar = D.tur === 0 && bi === BOLGELER.length - 1;
      var ilkKez = D.tur === 0;
      D.tur++; D.acik = B.canavar.length - 1;
      bossNot = '<p class="mc-buyuk">🏆 ' + kurtar + ' kurtardın!</p>' +
        (ilkKez ? '<div class="mc-hikaye-kart kucuk b-' + B.id + '"><div class="mc-hikaye-ikon" aria-hidden="true">📜</div><p>' + B.cikis + '</p></div>' : '') +
        (yeniBolge !== null ? '<p class="mc-seviye">🗺 Yeni bölge açıldı: ' + BOLGELER[yeniBolge].ikon + ' ' + BOLGELER[yeniBolge].ad + '!</p>' : '') +
        (diyar ? '<p class="mc-seviye">👑 Beş bölgeyi de kurtardın ve Karanlık Büyücü\'yü yendin: Kuzey Diyarı artık güvende! Gerçek bir matematik kahramanısın.</p>' : '') +
        '<p>Buradaki canavarlar daha güçlü dönecek: şimdi Güç ' + (D.tur + 1) + ' başlıyor, sorular zorlaşıyor.</p>';
      if (yeniBolge !== null) K.bs = yeniBolge;
    }
    yaz();
    say("olay/macera/" + c.id, "Macera: " + c.ad);
    if (c.boss) say("olay/macera/kurtardi-" + B.id, "Macera: " + B.ad + " kurtarıldı");
    if (diyar) say("olay/macera/diyar", "Macera: Kuzey Diyarı kurtarıldı");
    cal("zafer");
    yildizYagmuru(diyar ? "👑 Kuzey Diyarı'nı kurtardın! Sen bir kahramansın!" : c.boss ? "🏆 " + kurtar + " kurtardın! Harikasın!" : (y === 3 ? "⭐ Hatasız zafer! " : "🎉 Zafer! ") + c.ni + " yendin!", c.boss || y === 3);
    S = null;
    var sonraki = !c.boss && i + 1 < B.canavar.length ? '<button type="button" class="btn birincil" data-dovus="' + bi + ':' + (i + 1) + '">➡️ Sıradaki: ' + B.canavar[i + 1].ad + '</button>' : "";
    if (yeniBolge !== null) sonraki = '<button type="button" class="btn birincil" data-git="' + yeniBolge + '">➡️ ' + BOLGELER[yeniBolge].yon + ' git</button>';
    kok.innerHTML = durumHtml() + '<div class="mc-sonuc">' +
      '<div class="mc-sonuc-ikon">🎉</div><p class="mc-buyuk">' + c.ni + ' yendin!</p>' + yildizHtml(y) +
      '<p>+' + xp + ' XP · +' + altin + ' 🪙' + (iksirKazan ? ' · +1 🧪' : '') + (y === 3 ? ' · Hatasız zafer!' : ' · Hatasız yenersen ★★★') + '</p>' +
      (atla ? '<p class="mc-seviye">⬆️ Seviye ' + K.sv + '! Canın ' + maxCan() + ', gücün ' + guc() + ' oldu.</p>' : '') + gorevNot(biten) + bossNot +
      '<div class="mc-sonuc-dugme">' + sonraki + '<button type="button" class="btn" data-dovus="' + bi + ':' + i + '">🔁 Tekrar savaş</button><button type="button" class="btn" data-dukkan>🛒 Dükkân</button><button type="button" class="btn" data-harita>🗺 Haritaya dön</button></div></div>';
  }

  function yenilgi() {
    var bi = S.bi, i = S.i, c = S.c; S = null;
    cal("yenilgi");
    say("olay/macera/yenilgi", "Macera: yenilgi");
    var oneri = K.iksir ? ' Savaşta 🧪 iksir içmeyi unutma.' : (K.altin >= IKSIR_FIYAT ? ' Dükkândan 🧪 iksir alabilirsin.' : '');
    kok.innerHTML = durumHtml() + '<div class="mc-sonuc">' +
      '<div class="mc-sonuc-ikon">😵</div><p class="mc-buyuk">Bu sefer ' + c.ad + ' kazandı.</p>' +
      '<p>Canın doldu, XP\'n ve altının duruyor. Açıklamaları oku, tekrar dene!' + oneri + '</p>' +
      '<div class="mc-sonuc-dugme"><button type="button" class="btn birincil" data-dovus="' + bi + ':' + i + '">🔁 Tekrar dene</button><button type="button" class="btn" data-dukkan>🛒 Dükkân</button><button type="button" class="btn" data-harita>🗺 Haritaya dön</button></div></div>';
  }

  function yukari() { kok.scrollIntoView({ block: "start", behavior: AZ_HAREKET ? "auto" : "smooth" }); }

  // ---- Olaylar ----
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || !kok.contains(b)) return;
    if (b.hasAttribute("data-kah")) {
      var ilk = !K.kah; K.kah = b.getAttribute("data-kah"); yaz();
      haritaCiz(ilk ? "Hoş geldin " + K.kah + " " + sinif()[1] + "! İlk canavar Sayı Ormanı'nda, mağaranın ağzında bekliyor." : K.kah + " " + sinif()[1] + " seçildi: " + sinif()[2]);
      return;
    }
    if (b.hasAttribute("data-kah-degistir")) { secimCiz(true); yukari(); return; }
    if (b.hasAttribute("data-hikaye")) { K.hg[BOLGELER[+b.getAttribute("data-hikaye")].id] = 1; yaz(); haritaCiz(); return; }
    if (b.hasAttribute("data-buyu")) { buyuYap(); return; }
    if (b.hasAttribute("data-dovus")) { var p = b.getAttribute("data-dovus").split(":"); savasBasla(+p[0], +p[1]); yukari(); return; }
    if (b.hasAttribute("data-cevap")) { cevapla(+b.getAttribute("data-cevap")); return; }
    if (b.hasAttribute("data-devam")) { devam(); return; }
    if (b.hasAttribute("data-iksir")) { iksirIc(); return; }
    if (b.hasAttribute("data-kac")) { haritaCiz("🏃 Kaçtın. Hazır olunca geri dön!"); return; }
    if (b.hasAttribute("data-harita")) { haritaCiz(); return; }
    if (b.hasAttribute("data-bolge")) { var n = +b.getAttribute("data-bolge"); if (bolgeAcik(K, n)) { K.bs = n; yaz(); haritaCiz(); } return; }
    if (b.hasAttribute("data-git")) { K.bs = +b.getAttribute("data-git"); yaz(); haritaCiz(); yukari(); return; }
    if (b.hasAttribute("data-dukkan")) { dukkanCiz(); yukari(); return; }
    if (b.hasAttribute("data-al")) { satinAl(b.getAttribute("data-al")); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; return; }
    if (b.hasAttribute("data-sifirla")) {
      if (confirm("Bütün ilerlemen (seviye, yıldızlar, altın, eşyalar, görevler, bölgeler) silinsin mi?")) {
        var ses0 = K.ses; try { localStorage.removeItem(KAYIT); } catch (er) {}
        K = oku(); K.ses = ses0; secimCiz();
      }
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!S || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target && e.target.tagName;
    if (t === "INPUT" || t === "TEXTAREA") return;
    var n = { "1": 0, "2": 1, "3": 2, a: 0, b: 1, c: 2, A: 0, B: 1, C: 2 }[e.key];
    if (n !== undefined && !S.kilit) { var sb = kok.querySelectorAll(".mc-secenek")[n]; if (sb && !sb.disabled) { e.preventDefault(); cevapla(n); } }
    else if (e.key === "Enter" && kok.querySelector("[data-devam]") && document.activeElement !== kok.querySelector("[data-devam]")) { e.preventDefault(); devam(); }
  });

  // Test için (sayfada görünmez): üreticiler ve bölgeler
  window.KK_MACERA = { KONU: KONU, BOLGELER: BOLGELER, GOREVLER: GOREVLER };

  if (K.kah) haritaCiz(); else secimCiz();
})();
