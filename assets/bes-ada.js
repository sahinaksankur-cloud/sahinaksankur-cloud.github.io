// 🐦 Küçük Kuzey: Kuş Adası (01.01.2027). Kod, çizim ve sesler kendi yazımımız. Kaynak: taslak-kus-adasi/, kur.sh birleştirir.
// Yalnız tek basamaklılar + kule (2'şer, 5'er, 10'ar) + en sonda onu geçme. Can, süre yok. Kapı yalnız doğru cevapla açılır.
(function () {
  "use strict";
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function karis(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = rnd(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function dizi(a, b, d) { var l = []; for (; a <= b; a += d || 1) l.push(a); return l; }

  // ---- Sorular: m metin, g resim grupları, d doğru, s şıklar, ip(yanlış) ipucu, coz çözüm, kolay() daha kolay benzeri ----
  function soru(o, y) {
    var l = [o.d]; karis(y).concat([o.d + 1, o.d - 1, o.d + 2, o.d + 3]).forEach(function (x) { if (l.length < 3 && x >= 0 && l.indexOf(x) < 0) l.push(x); });
    o.s = karis(l); return o;
  }
  var NAD = ["kartopu", "kozalak", "deniz yıldızı", "portakal", "ay taşı"], N_ = NAD[0]; // adada toplanan nesne
  function sTop(a, b) {
    var t = a + b, on = a < 10 && t > 10, say = dizi(a + 1, t).join(", ");
    return soru({ tur: "top", m: a + " + " + b + " kaç eder?", g: [a, b], d: t, coz: on ? a + " + " + (10 - a) + " = 10. Geriye " + (t - 10) + " kaldı: 10 + " + (t - 10) + " = " + t + "." : "Önce " + a + ", sonra say: " + say + ". " + a + " + " + b + " = " + t + ".",
      ip: function (w) { return w === a ? w + " tane baştan vardı. Topladıklarını da ekle." : w === b ? w + " tane topladın. Baştakileri de ekle." : w === t - 1 ? "1 eksik saydın. Tek tek say." : w === t + 1 ? "1 fazla saydın. Tek tek say." : on ? "Önce 10'a tamamla: " + a + " + " + (10 - a) + "." : "Önce " + a + ", sonra " + b + " tane daha say."; },
      kolay: function () { return sTop(rnd(2, Math.max(2, Math.min(5, a - 1))), rnd(1, 2)); } }, [a, t - 1, t + 1]);
  }
  function sCik(a, b) {
    var d = a - b;
    return soru({ tur: "cik", m: a + " − " + b + " kaç eder?", g: [a], x: b, d: d, coz: a + " taneden " + b + " tanesi gitti. Kalanları say: " + a + " − " + b + " = " + d + ".",
      ip: function (w) { return w === b ? w + " tanesi gitti. Biz kalanları sayıyoruz." : w === a + b ? "Azaldı, çoğalmadı. Kalanları say." : w === a ? "Bu baştaki sayı. Gidenleri çıkar." : w === d - 1 ? "1 eksik saydın. Kalanları bir daha say." : w === d + 1 ? "1 fazla saydın. Gidenleri sayma." : "Üstü çizili olmayanları say."; },
      kolay: function () { var x = rnd(3, 5); return sCik(x, rnd(1, 2)); } }, [b, d + 1, d - 1]);
  }
  function sKule(n, k) {
    var t = n * k, say = dizi(k, t, k).join(", ");
    return soru({ tur: "kule", m: n + " kule, her birinde " + k + ". Hepsi kaç?", g: dizi(1, n).map(function () { return k; }), d: t, coz: n > 5 && k > 5 ? "5 kule " + 5 * k + ", " + (n - 5) + " kule " + (n - 5) * k + " eder. " + 5 * k + " + " + (n - 5) * k + " = " + t + "." : "Kule kule say: " + say + ".",
      ip: function (w) { return w === n + k ? n + " kule sayısı, " + k + " bir kuledeki sayı. Kule kule say: " + k + ", " + 2 * k + "…" : w === t - k ? "Bir kule eksik saydın." : w === t + k ? "Bir kule fazla saydın." : "Kule kule say: " + k + ", " + 2 * k + "…"; },
      kolay: function () { return sKule(rnd(2, 3), k > 5 ? 5 : 2); } }, [n + k, t - k, t + k]);
  }

  // ---- Görevler ----
  function gTopla(a, b, e) { return { tip: "topla", a: a, b: b, esya: e || "kar", sr: sTop(a, b), kart: b + " " + N_ + " daha topla!" }; }
  function gVer(a, b) { return { tip: "ver", a: a, b: b, sr: sCik(a, b), kart: b + " kuşa birer elma ver!" }; }
  function gKedi(a, b) { return { tip: "kedi", a: a, b: b, sr: sCik(a, b), kart: "Pıtpıt geldi! Bak, kaç tane kalacak?" }; }
  function gKule(n, k) { return { tip: "kule", n: n, k: k, sr: sKule(n, k), kart: n + " kule yap! Her kuleye " + k + " tane koy." }; }
  // Taşıma: Kuzey yığından taşır, kirpi (ya da ada hayvanı) her getirdiğinden bir kule diker. l: her seferde kaç tane
  function sTasi(l) {
    var t = l.reduce(function (a, x) { return a + x; }, 0), n = l.length, k = l[0], es = l.every(function (x) { return x === k; }), ara = 0, say = l.map(function (x) { return ara += x; }).join(", ");
    return soru({ tur: "kule", m: es ? n + " kule, her birinde " + k + ". Hepsi kaç?" : l.join(" + ") + " kaç eder?", g: l.slice(), d: t, coz: "Kule kule say: " + say + ".", ip: function (w) { return w === n ? "Bu kule sayısı. Topları say." : w < t ? "Eksik saydın. Kule kule say: " + l[0] + ", " + (l[0] + l[1]) + "…" : "Fazla saydın. Kule kule say: " + l[0] + ", " + (l[0] + l[1]) + "…"; },
      kolay: function () { return sTasi(Math.random() < 0.5 ? [2, 2] : [2, 1]); } }, [t - 1, t + k, n]);
  }
  function kac(k) { return { 2: "İkişer", 3: "Üçer", 4: "Dörder", 5: "Beşer" }[k]; }
  function gTasi(l, kim) { var t = l.reduce(function (a, x) { return a + x; }, 0), es = l.every(function (x) { return x === l[0]; }); return { tip: "tasi", l: l, i: 0, sirt: 0, kim: kim || "Kirpi", sr: sTasi(l), kart: es ? "Bana " + t + " " + N_ + " getir! " + kac(l[0]) + " taşı." : "Bana önce " + l[0] + ", sonra " + l.filter(function (x) { return x !== l[0]; })[0] + " " + N_ + " getir!" }; }
  function cift(x, y, tmin, tmax) { var a, b; do { a = rnd(x, 9); b = rnd(y, 9); } while (a + b < tmin || a + b > tmax); return [a, b]; }
  function T2(x, y, p, q) { var c = cift(x, y, p, q); return c; }
  // Her parça: [mekân, görev]; mekân: acik, tunel, ev
  var BOLUM = [
    { ad: "Kartopu Kıyısı", im: "☃️", plan: function () { var c = T2(2, 2, 4, 5), d = T2(2, 2, 6, 7); return [["acik", null], ["acik", gTopla(c[0], c[1])], ["acik", gTopla(d[0], Math.min(4, d[1]))]]; } },
    { ad: "Serçe Yolu", im: "🐦", plan: function () { var c = T2(3, 2, 7, 10), a = rnd(5, 7); return [["acik", gTopla(c[0], Math.min(5, c[1]))], ["tunel", gVer(a, rnd(2, 3))], ["acik", gTopla(rnd(5, 6), rnd(3, 4))]]; } },
    { ad: "Pıtpıt'ın Tüneli", im: "🕳️", plan: function () { var a = rnd(6, 8), b = rnd(8, 10); return [["tunel", gKedi(a, rnd(2, 3))], ["tunel", gVer(b, rnd(3, 4))], ["acik", gKedi(rnd(8, 10), rnd(4, 6))]]; } },
    { ad: "Kirpinin Evi", im: "🦔", plan: function () { return [["acik", gKule(2, 2)], ["ev", gTasi([2, 3])], ["ev", gTasi([2, 2, 2])]]; } },
    { ad: "Kule Tepesi", im: "🏔️", plan: function () { return [["acik", gKule(3, 5)], ["tunel", gTopla(rnd(4, 6), rnd(3, 4))], ["acik", gKule(rnd(3, 5), 10)]]; } },
    { ad: "Büyük Yuva", im: "🪺", plan: function () { var b = rnd(3, 5); return [["tunel", gTopla(9, rnd(2, 4))], ["acik", gTopla(8, b)], ["ev", gTopla(7, rnd(4, 5))]]; } }
  ];

  // ---- Bölüm üretimi ----
  var T = 32, SATIR = 13, G = 1750, ZIPLA = -640, HIZ = 158;
  function bolumKur(b) {
    N_ = NAD[Math.floor(b / 6)]; var cols = [], L = { b: b, buz: {}, yildiz: [], esya: [], gorev: [], sahne: [], taban: [] }, h = 9;
    function kol(y) { var q = []; for (var r = 0; r < SATIR; r++) q.push(r >= y ? "#" : " "); cols.push(q); return q; }
    function duz(n) { while (n-- > 0) kol(h); }
    function yld(c, r) { L.yildiz.push({ x: c * T + 16, y: r * T + 16, al: false }); }
    var ARA = [
      function () { var c = cols.length; duz(6); yld(c + 3, h - 3); },
      function () { duz(3); if (b % 6 > 0) { kol(99); kol(99); } else duz(2); yld(cols.length - 1, h - 3); duz(3); },
      function () { duz(2); h += h > 8 ? -1 : 1; duz(4); yld(cols.length - 2, h - 2); },
      function () { var c = cols.length; duz(7); cols[c + 2][h - 2] = cols[c + 3][h - 2] = cols[c + 4][h - 2] = "="; yld(c + 3, h - 4); },
      function () { var c = cols.length; duz(6); cols[c + 2][h] = "Y"; yld(c + 2, h - 5); }
    ];
    duz(7); L.bas = { x: 2 * T, y: h * T - 28 };
    var ar = karis([0, 1, 2, 3, 4]), son = null;
    BOLUM[b].plan().forEach(function (p) {
      var bas = cols.length, g = p[1], i, c0;
      if (p[0] !== "acik") duz(2);
      if (p[0] === "ev") ARA[3](); else ARA[ar.length ? ar.pop() : 0](); /* evde zemin düz kalır */ if (p[0] === "acik" && ar.length) ARA[ar.pop()]();
      if (g) {
        duz(3); c0 = cols.length; g.no = L.gorev.length; g.bas0 = (c0 - 1) * T; g.acik = g.goruldu = g.tamam = false; g.hata = g.yan = 0; g.adet = 0; g.say_ = 0; g.t = 0; L.gorev.push(g);
        if (g.tip === "topla") { var de = g.deger || dizi(1, g.b + 2).map(function () { return 1; }); duz(de.length * 3 + 3); for (i = 0; i < de.length; i++) L.esya.push({ g: g, tip: "top", k: de[i], x: (c0 + 1 + i * 3) * T + 16, y: (h - 3) * T + 10, al: false, i: i }); g.kx = (cols.length - 2) * T; }
        if (g.tip === "ver") { var ve = g.deger || dizi(1, g.b).map(function () { return 1; }); duz(ve.length * 3 + 2); for (i = 0; i < ve.length; i++) L.esya.push({ g: g, tip: "kus", k: ve[i], x: (c0 + 2 + i * 3) * T, y: h * T - 12, al: false, i: i }); }
        if (g.tip === "kedi") { duz(12); g.px = (c0 + 3) * T; }
        if (g.tip === "kule") { g.taban = []; for (i = 0; i < g.n; i++) { var tek = i === 0 && g.k < 6, m = tek ? g.k : 1, j; for (j = 0; j < m; j++) { L.esya.push({ g: g, tip: tek ? "top" : "demet", k: tek ? 1 : g.k, kl: i, x: cols.length * T + 24, y: h * T - 14, al: false, i: j }); duz(tek ? 1 : 2); } duz(1); g.taban.push({ x: cols.length * T + 16, y: h * T, n: 0 }); duz(3); } g.sirt = 0; }
        if (g.tip === "paylas") { g.taban = []; duz(2); for (i = 0; i < g.n; i++) { g.taban.push({ x: cols.length * T + 16, y: h * T, n: 0 }); duz(4); } g.sirt = g.a; }
        if (g.tip === "tasi") { var mk = Math.max.apply(0, g.l); for (i = 0; i < mk; i++) { L.esya.push({ g: g, tip: "top", k: 1, x: cols.length * T + 16, y: h * T - 14, al: i >= g.l[0], i: i }); duz(1); } duz(2); g.px = cols.length * T + 16; duz(2); g.taban = g.l.map(function (x, j) { return { x: g.px + 52 + j * 40, y: h * T, n: 0, k: x }; }); duz(Math.ceil((g.l.length * 40 + 30) / T)); }
        if (g.tip === "soru") { duz(5); g.px = (cols.length - 2) * T; }
        if (g.tip === "buz") { g.once = null; g.hh = h; g.taslar.forEach(function (q) { q.g = g; q.c = cols.length; q.r = h; q.basti = q.kirik = false; for (var j = 0; j < 2; j++) { kol(99)[h] = "i"; L.buz[cols.length - 1] = q; } }); g.son = cols.length * T; duz(3); } else {
        g.duvar = cols.length; g.hh = h; kol(h); for (i = 0; i < h; i++) cols[g.duvar][i] = "K"; duz(3); }
      }
      if (p[0] !== "acik") duz(2);
      if (son && son.tip === p[0]) son.c1 = cols.length; else L.sahne.push(son = { tip: p[0], c0: bas, c1: cols.length, h: h });
      son.h = Math.min(son.h, h);
    });
    duz(4); L.bitis = (cols.length - 1) * T; L.bitisY = h * T; duz(8); kol(0);
    L.g = cols; L.w = cols.length; return L;
  }

  // ---- Oyun ----
  var O = null, L = null, TUS = { sol: false, sag: false, zipla: false }, paten = false;
  function bos() {} var UI = { ses: bos, bilgi: bos, kart: bos, soru: bos, bar: bos, bitti: bos, parca: bos, saka: bos };
  function tusSil() { TUS.sol = TUS.sag = TUS.zipla = false; }
  function basla(b) { L = bolumKur(b); tusSil(); O = { b: b, mod: "oyun", t: 0, yildiz: 0, carp: 0, camX: 0, parca: [], iz: [], cp: { x: L.bas.x, y: L.bas.y }, oy: { x: L.bas.x, y: L.bas.y, w: 22, h: 28, vx: 0, vy: 0, yon: 1, yerde: false, duvar: 0, koyot: 0, tampon: 0, eskiZ: false, mutlu: 0 } }; }
  function simdi() { for (var i = 0; i < L.gorev.length; i++) if (!L.gorev[i].acik) return L.gorev[i]; return null; }
  function kati(c, r) { if (c < 0 || c >= L.w) return true; return r >= 0 && r < SATIR && L.g[c][r] !== " "; }
  function tasi(o, dx, dy) {
    var c, r, c0, c1, r0, r1; o.duvar = 0; o.x += dx;
    c0 = Math.floor(o.x / T); c1 = Math.floor((o.x + o.w - 0.01) / T); r0 = Math.floor(o.y / T); r1 = Math.floor((o.y + o.h - 0.01) / T);
    for (r = r0; r <= r1; r++) { if (dx > 0 && kati(c1, r)) { o.x = c1 * T - o.w; o.vx = 0; o.duvar = 1; break; } if (dx < 0 && kati(c0, r)) { o.x = (c0 + 1) * T; o.vx = 0; o.duvar = -1; break; } }
    o.y += dy; o.yerde = false; c0 = Math.floor(o.x / T); c1 = Math.floor((o.x + o.w - 0.01) / T); r0 = Math.floor(o.y / T); r1 = Math.floor((o.y + o.h - 0.01) / T);
    for (c = c0; c <= c1; c++) { if (dy > 0 && kati(c, r1)) { o.y = r1 * T - o.h; o.vy = 0; o.yerde = true; break; } if (dy < 0 && kati(c, r0)) { o.y = (r0 + 1) * T; o.vy = 0; break; } }
  }
  function eksik(g) { // görev bitti mi? bitmediyse ne eksik
    if (g.tip === "topla") return g.adet < g.b ? (g.bir ? g.b + " " + g.bir + " lazım, " + g.adet + " topladın." : g.b + " tane lazım, " + g.adet + " topladın.") + " Biraz daha!" : "";
    if (g.tip === "soru") return ""; if (g.tip === "tasi") return g.i < g.l.length ? g.kim + " daha bekliyor, geri dön!" : "";
    if (g.tip === "paylas") return g.sirt >= g.n ? "Elinde daha " + g.sirt + " tane var. Sepetlerin üstünde zıpla!" : "";
    if (g.tip === "ver") return g.adet < g.b ? "Bekleyen daha var! " + (g.b - g.adet) + " tane daha vereceksin." : "";
    if (g.tip === "kedi") return g.t < 1 ? "Dur, Pıtpıt daha oynuyor!" : "";
    for (var i = 0; i < g.n; i++) if (g.taban[i].n < g.k) return (i + 1) + ". kule daha bitmedi, geri dön!"; return "";
  }
  // Kalanlarla tutar tamamlanamıyorsa (ör. 35 dakika toplandı, yalnız 10'luk kaldı) hepsi yerine döner
  function tutmaz(g) {
    if (g.tip !== "topla" || g.adet >= g.b) return false; var k = { 0: 1 }; k[0] = 1;
    L.esya.forEach(function (e) { if (e.g === g && !e.al) Object.keys(k).forEach(function (t) { k[+t + e.k] = 1; }); }); if (k[g.b - g.adet]) return false;
    L.esya.forEach(function (e) { if (e.g === g) e.al = false; }); g.adet = g.say_ = 0; O.carp = 1.6; UI.ses("tok"); UI.bar(); UI.bilgi("Kalanlarla tam " + g.b + " olmuyor. Hepsi yerine döndü, başka türlü dene!", false); return true;
  }
  function kapiya(g) {
    if (O.carp > 0) return; O.carp = 1;
    if (g.tip === "topla" && g.adet > g.b) { // fazlası yerine döner, emeği silinmez
      var f = g.adet - g.b, l = L.esya.filter(function (e) { return e.g === g && e.al; }).sort(function (a, b) { return b.s - a.s; }); while (g.adet > g.b) { var ge = l.shift(); ge.al = false; g.adet -= ge.k; }
      g.hata++; UI.ses("yanlis"); UI.bar(); if (tutmaz(g)) return; UI.bilgi(f + (g.bir ? " " + g.bir : " tane") + " fazla topladın! " + g.b + " lazım. Fazlası yerine döndü, şimdi " + g.adet + " var.", false); O.carp = 1.6; return;
    }
    if (tutmaz(g)) return; var e = eksik(g); if (e) { UI.ses("tok"); UI.bilgi(e, false); return; }
    if (g.tip === "paylas" && g.taban.some(function (t) { return t.n !== g.taban[0].n; })) { g.taban.forEach(function (t) { t.n = 0; }); g.sirt = g.a; g.hata++; UI.ses("yanlis"); UI.bar(); UI.bilgi("Sepetler eşit olmadı. Hepsi sana geri döndü, yeniden paylaştır!", false); return; }
    g.tamam = true; O.mod = "soru"; O.oy.vx = 0; tusSil(); UI.bar(); UI.soru(g);
  }
  // Cevap: "dogru" → kapı açılır; "ipucu" → aynı soru; "cozum" → çözüm + daha kolay yeni soru
  function cevap(g, v) {
    var q = g.sr; if (v === q.d) { if (q.sonra) { g.sr = q.sonra; g.yan = 0; return { ne: "sonra", m: q.coz }; } ac(g); return { ne: "dogru" }; }
    g.hata++; g.yan++; UI.ses("yanlis"); if (g.yan < 2) return { ne: "ipucu", m: q.ip(v) };
    g.yan = 0; if (q.merak) { ac(g); return { ne: "merak", m: q.coz, eski: q }; } var y, n = 0; do { y = q.kolay(); } while (y.m === q.m && n++ < 20); y.sonra = q.sonra; g.sr = y; return { ne: "cozum", m: q.coz, eski: q };
  }
  function ac(g) {
    g.acik = true; O.mod = "oyun"; O.oy.mutlu = 1.4; UI.ses("kapi"); g.acT = O.t;
    if (g.duvar) for (var r = 0; r < g.hh; r++) { L.g[g.duvar][r] = " "; UI.parca(g.duvar * T + 16, r * T + 16, "#fff3c4", 3); }
    if (g.tip === "kule") { O.mod = "seyir"; O.seyir = g; O.seyirS = O.t + 1.9 + g.n * 0.45; } UI.bar(); UI.saka(g);
  }
  function guncelle(dt) {
    if (O && O.mod === "seyir") { O.t += dt; if (O.t > O.seyirS) O.mod = "oyun"; return; } // kuleler devrilirken izlenir
    if (O && O.mod === "haber") { O.t += dt; O.hab += dt / (simdi().tip === "tasi" || simdi().tip === "soru" ? 0.5 : 1.5); if (O.hab >= 1) { O.mod = "kart"; UI.kart(simdi()); } return; } // kuş haberi getirir
    if (!O || O.mod !== "oyun") return;
    var n = Math.max(1, Math.ceil(dt * 120)), h = dt / n, oy = O.oy, s, g; O.t += dt; g = simdi();
    var kay = paten && !(g && g.goruldu), hiz = HIZ * (kay ? 1.3 : 1); // paten yalnız görev dışında kaydırır
    if (TUS.zipla && !oy.eskiZ) oy.tampon = 0.14; if (!TUS.zipla && oy.vy < -300 && !oy.yayda) oy.vy = -300; oy.eskiZ = TUS.zipla;
    for (s = 0; s < n; s++) {
      var yon = (TUS.sag ? 1 : 0) - (TUS.sol ? 1 : 0), f = (oy.yerde ? (kay ? 260 : 1500) : 500) * h;
      if (yon) { oy.vx += yon * (oy.yerde ? 1300 : 950) * h; oy.yon = yon; } else oy.vx = Math.abs(oy.vx) <= f ? 0 : oy.vx - Math.sign(oy.vx) * f;
      oy.vx = Math.max(-hiz, Math.min(hiz, oy.vx)); oy.koyot = oy.yerde ? 0.12 : oy.koyot - h; oy.tampon -= h;
      if (oy.tampon > 0 && oy.koyot > 0) { oy.vy = ZIPLA; oy.koyot = oy.tampon = 0; oy.yerde = false; UI.ses("zipla"); }
      oy.vy = Math.min(700, oy.vy + G * h); if (oy.vy > 0) oy.yayda = false; var hv = !oy.yerde && oy.hava > 0.15; oy.hava = oy.yerde ? 0 : (oy.hava || 0) + h; tasi(oy, oy.vx * h, oy.vy * h); if (hv && oy.yerde) kondu();
      if (oy.yerde) { var c = Math.floor((oy.x + oy.w / 2) / T), r = Math.floor((oy.y + oy.h + 2) / T);
        if (kati(c, r) && r < SATIR) { if (L.g[c][r] === "Y") { oy.vy = -840; oy.yerde = false; oy.yayda = true; oy.koyot = 0; UI.ses("yay"); } else if (L.g[c][r] === "i") buzaBas(); else if (c > 0 && c < L.w - 1 && L.g[c][r] === "#" && L.g[c - 1][r] === "#" && L.g[c + 1][r] === "#") O.cp = { x: c * T + 5, y: r * T - 30 }; } }
      if (oy.y > SATIR * T + 40) { oy.x = O.cp.x; oy.y = O.cp.y; oy.vx = oy.vy = 0; UI.ses("su"); }
      g = simdi();
      if (g && !g.goruldu && oy.x > g.bas0 && oy.yerde) { g.goruldu = true; oy.vx = 0; O.mod = "haber"; O.hab = 0; tusSil(); UI.bar(); UI.ses(g.tip === "tasi" || g.tip === "soru" ? "al" : "cik", 4); return; }
      if (g && g.tip === "buz" && oy.x > g.son && oy.yerde) { ac(g); g = simdi(); }
      if (g && g.duvar && oy.duvar === 1 && oy.x + oy.w >= g.duvar * T - 1) { kapiya(g); if (O.mod !== "oyun") return; }
      if (!g && oy.x > L.bitis) { O.mod = "bitti"; tusSil(); UI.bitti(); return; }
    }
    O.carp -= dt; if (oy.mutlu > 0) oy.mutlu -= dt;
    var son = O.iz[O.iz.length - 1], mx = oy.x + oy.w / 2, my = oy.y + oy.h / 2; if (!son || Math.abs(son.x - mx) + Math.abs(son.y - (oy.y + oy.h)) > 3) { O.iz.push({ x: mx, y: oy.y + oy.h, yon: oy.yon }); if (O.iz.length > 60) O.iz.shift(); }
    L.yildiz.forEach(function (y) { if (!y.al && Math.abs(y.x - mx) < 24 && Math.abs(y.y - my) < 28) { y.al = true; O.yildiz++; UI.ses("yildiz"); UI.parca(y.x, y.y, "#ffe58a", 6); UI.bar(); } });
    g = simdi(); if (!g || !g.goruldu) return;
    if (g.tip === "kedi" && g.t < 1) g.t = Math.min(1, g.t + dt / (0.9 + g.b * 0.45));
    L.esya.forEach(function (e) {
      if (e.g !== g || e.al || Math.abs(e.x - mx) > 20 || Math.abs(e.y - my) > 30) return;
      if (g.tip === "topla" && O.carp > 1) return; // geri dönen top hemen yeniden alınmasın
      if (g.tip === "tasi") { if (g.i < g.l.length && g.sirt < g.l[g.i]) { e.al = true; g.sirt++; UI.ses("al", g.sirt); UI.parca(e.x, e.y, "#fff", 6); } return; }
      if (e.tip === "demet" && g.sirt) return; e.al = true; e.s = ++g.say_; var on = g.tip !== "kule" && g.a > 10 && e.k === 1, es = g.a + (g.tip === "ver" ? -1 : 1) * g.adet; g.adet += g.tip === "kule" ? 1 : e.k; if (g.tip === "kule") g.sirt += e.k;
      if (on && g.tip === "topla" && (es + 1) % 10 === 0) { UI.ses("hop"); UI.bilgi("Hop! 10 birlik 1 onluk oldu.", true); } else if (on && g.tip === "ver" && es % 10 === 0) { UI.ses("hop"); UI.bilgi("Birlik kalmadı: 1 onluk bozuldu, 10 birlik oldu.", true); } else UI.ses("al", g.say_); UI.parca(e.x, e.y, "#fff", 8); UI.bar();
    });
    if (g.tip === "tasi" && g.sirt && g.sirt === g.l[g.i] && mx > g.px - 34) { // teslim: kule dikilir, yığın yenilenir
      g.taban[g.i].n = g.sirt; g.taban[g.i].t = O.t; g.sirt = 0; g.i++; UI.ses("hop"); UI.parca(g.taban[g.i - 1].x, g.taban[g.i - 1].y - 40, "#ffd75e", 12);
      L.esya.forEach(function (e) { if (e.g === g) e.al = g.i >= g.l.length || e.i >= g.l[g.i]; });
    }
    if (g.tip === "kule" && g.sirt) g.taban.forEach(function (t, i) {
      if (!g.sirt || t.n >= g.k || Math.abs(t.x - mx) > 20 || (i && g.taban[i - 1].n < g.k)) return;
      t.n += g.sirt; g.sirt = 0; if (t.n >= g.k) { UI.ses("hop"); UI.parca(t.x, t.y - 40, "#ffd75e", 12); UI.bilgi(t.n * (i + 1) + "!", true); } else { UI.ses("tok"); UI.bilgi("Bu kulede " + t.n + " top var, " + g.k + " olmalı.", false); } UI.bar();
    });
  }
  // Paylaştırma: sepetin üstüne her konuşta 1 tane düşer
  function kondu() {
    var g = simdi(), mx = O.oy.x + 11; if (!g || g.tip !== "paylas" || !g.goruldu || !g.sirt) return;
    g.taban.forEach(function (t) { if (Math.abs(t.x - mx) > 30 || !g.sirt) return; t.n++; g.sirt--; UI.ses("al", t.n); UI.parca(t.x, t.y - 30, "#fff", 5); UI.bar(); });
  }
  // Sayı taşları: yanlış taş çatlar; ikinci yanlışta yolun başından
  function buzaBas() {
    var oy = O.oy, q = L.buz[Math.floor((oy.x + 11) / T)], g; if (!q || q.kirik) return; g = q.g;
    if (q.ok) { if (!q.basti) { q.basti = true; g.once = q.n; UI.ses("al", g.taslar.indexOf(q) % 9); UI.bar(); } O.cp = { x: q.c * T + 20, y: q.r * T - 30 }; return; }
    q.kirik = true; g.hata++; g.yan++; L.g[q.c][q.r] = L.g[q.c + 1][q.r] = " "; UI.ses("yanlis"); UI.parca(q.c * T + 32, q.r * T, "#e8f6ff", 12);
    var ip = g.ip(g.once); if (g.yan < 2) { UI.bilgi("Çat! " + ip, false); return; }
    g.yan = 0; g.once = null; g.taslar.forEach(function (b) { b.basti = b.kirik = false; L.g[b.c][b.r] = L.g[b.c + 1][b.r] = "i"; });
    O.cp = { x: g.taslar[0].c * T - 44, y: q.r * T - 30 }; oy.x = O.cp.x; oy.y = O.cp.y; oy.vx = oy.vy = 0; UI.bar(); UI.bilgi("Yolun başından bir daha! " + ip, false);
  }

  // ==== Orman, Deniz, Çarşı, Uzay (01.01.2027). Her durakta tek yenilik; program sınırı: MEB 1-3. sınıf ====
  function bir(n) { return n % 10; } function onl(n) { return Math.floor(n / 10) * 10; }
  function ss(h, m) { return h + "." + (m < 10 ? "0" : "") + m; }
  function sSec(o, y) { o.s = karis([o.d].concat(y.filter(function (x, i) { return x !== o.d && y.indexOf(x) === i; }).slice(0, 2))); return o; } // yazılı şıklar
  function sTop2(a, b) {
    var t = a + b, e = bir(a) + bir(b) > 9, yuz = a > 99;
    return soru({ tur: "blok", m: a + " + " + b + " kaç eder?", blok: [a, b], d: t,
      coz: yuz ? "Yüzlükler: " + (Math.floor(a / 100) * 100) + " + " + (Math.floor(b / 100) * 100) + " = " + (Math.floor(a / 100) + Math.floor(b / 100)) * 100 + ". Onluklar: " + onl(a % 100) + " + " + onl(b % 100) + " = " + (onl(a % 100) + onl(b % 100)) + ". Hepsi " + t + "." : "Birlikler: " + bir(a) + " + " + bir(b) + " = " + (bir(a) + bir(b)) + (e ? ". 10 birlik 1 onluk olur, elde 1" : "") + ". Onluklar: " + onl(a) + " + " + onl(b) + (e ? " + 10" : "") + " = " + (onl(t)) + ". Sonuç " + t + ".",
      ip: function (w) { return e && w === t - 10 ? "Eldeki 1 onluğu unuttun!" : w === t - 10 || w === t + 10 || w === t - 100 || w === t + 100 ? (yuz ? "Yüzlükleri ve onlukları ayrı ayrı topla." : "Onlukları bir daha topla.") : yuz ? "Yüzlükleri ve onlukları ayrı ayrı topla." : "Birlikleri bir daha topla: " + bir(a) + " + " + bir(b) + "."; },
      kolay: function () { return sTop2(rnd(1, 2) * 10 + rnd(1, 4), rnd(2, 5)); } }, yuz ? [t - 100, t + 10, t - 10] : e ? [t - 10, t + 1] : [t - 10, t + 10, t + 1]);
  }
  function sCik2(a, b) {
    var t = a - b, e = bir(a) < bir(b), ters = onl(a) - onl(b) + Math.abs(bir(a) - bir(b));
    return soru({ tur: "blok", m: a + " − " + b + " kaç eder?", blok: [a], d: t, coz: (e ? bir(a) + " birlikten " + bir(b) + " çıkmaz. 1 onluk boz: " + (10 + bir(a)) + " − " + bir(b) + " = " + (10 + bir(a) - bir(b)) + ". Onluklar: " + (onl(a) - 10) + " − " + onl(b) + " = " + (onl(a) - 10 - onl(b)) : "Birlikler: " + bir(a) + " − " + bir(b) + " = " + (bir(a) - bir(b)) + ". Onluklar: " + onl(a) + " − " + onl(b) + " = " + (onl(a) - onl(b))) + ". Sonuç " + t + ".",
      ip: function (w) { return e && w === ters ? bir(a) + " birlikten " + bir(b) + " çıkmaz. Önce 1 onluk boz." : w === t + 10 ? (e ? "1 onluk bozmuştun, onluklar 1 azaldı." : "Onlukları bir daha çıkar.") : "Önce birlikleri, sonra onlukları çıkar."; },
      kolay: function () { var x = rnd(1, 2) * 10 + rnd(5, 9); return sCik2(x, rnd(2, 4)); } }, e ? [ters, t + 10, t - 1] : [t + 10, t - 1]);
  }
  function sBol(a, n) { // a nesne, n sepet; artarsa ikinci soru
    var k = Math.floor(a / n), ar = a % n, y = { tur: "sepet", m: "Bir sepette kaç tane var?", sepet: [a, n], d: k, coz: n + " sepette " + k + " tane: " + n + " × " + k + " = " + n * k + (ar ? ", " + ar + " tane arttı." : "."),
      ip: function (w) { return w === n ? n + ", sepet sayısı. Bir sepetin içini say." : w === a - n ? "Çıkarma değil, paylaştırma. Bir sepetin içini say." : "Yalnız bir sepetin içini say."; }, kolay: function () { return sBol(2 * rnd(2, 4), 2); } };
    y = soru(y, [n, k + 1, k - 1]); if (ar) y.sonra = soru({ tur: "sepet", m: a + " ÷ " + n + " = " + k + ". Kaç tane arttı?", sepet: [a, n], d: ar, coz: n + " × " + k + " = " + n * k + ". " + a + " − " + n * k + " = " + ar + " tane arttı.", ip: function () { return "Sepetlerin dışında kalanları say."; }, kolay: function () { var z = sBol(2 * rnd(2, 4) + 1, 2); return z.sonra; } }, [k, 0, ar + 1]); return y;
  }
  function sSaat(h, m) {
    return sSec({ tur: "saat", m: "Saat kaç?", saat: [h, m], d: ss(h, m), coz: "Kısa kol saati, uzun kol dakikayı gösterir. " + (m === 0 ? "Uzun kol 12'de: tam." : m === 30 ? "Uzun kol 6'da: yarım, yani 30 dakika." : "Uzun kolda 5'er say: " + m + " dakika.") + " Saat " + ss(h, m) + ".",
      ip: function (w) { return /^\d+\.(00|30)$/.test(w) && m % 30 === 0 && w.split(".")[0] === String(h) ? "Uzun kola bir daha bak." : "Önce kısa kola bak: o, saati gösterir."; }, kolay: function () { return sSaat(rnd(1, 11), 0); } }, m % 30 ? [ss(m / 5, (h * 5) % 60), ss(h % 12 + 1, m), ss(h, m > 10 ? m - 5 : m + 5)] : [ss(h, 30 - m), ss(h % 12 + 1, m)]);
  }
  function sIleri(h, b) { return sSec({ tur: "saat", m: b + " dakika geçti. Şimdi saat kaç?", saat: [h, b], d: ss(h, b), coz: "Uzun kol 5'er 5'er " + b + " dakikaya geldi. Saat " + ss(h, b) + ".", ip: function (w) { return w.split(".")[0] === String(h) ? "Dakikaları 5'er 5'er say." : "1 saat daha dolmadı, saat " + h + " duruyor."; }, kolay: function () { return sIleri(rnd(1, 11), rs([15, 30])); } }, [ss(h + 1, b), ss(h, b > 5 ? b - 5 : b + 5)]); }
  function sParaT(l) { var t = l.reduce(function (a, x) { return a + x; }, 0); return soru({ tur: "para", m: "Hepsi kaç lira?", para: l, d: t, coz: l.join(" + ") + " = " + t + " lira.", ip: function () { return "Büyük paradan başlayarak topla."; }, kolay: function () { return sParaT([10, rs([5, 10])]); } }, [t - 5, t + 5, l.length]); }
  function sUstu(f, v) { var t = v - f; return soru({ tur: "ustu", m: "Fiyat " + f + " lira. " + v + " lira verdin. Para üstü kaç?", ustu: [f, v], d: t, coz: f + " liradan " + v + " liraya kadar say: " + t + " lira. " + v + " − " + f + " = " + t + ".", ip: function (w) { return w === f ? "Bu fiyat. Geri alacağın parayı bul." : w === t + 10 ? "10 lira fazla. Fiyattan başlayıp yukarı say." : "Fiyattan başlayıp verdiğin paraya kadar say."; }, kolay: function () { return sUstu(rs([5, 15]), 20); } }, [f, t + 10, t + 5]); }
  function sYarim(q) { var ad = { 1: "Bütün", 2: "Yarım", 4: "Çeyrek" }; return sSec({ tur: "pizza", m: "Ne kadarı boyalı?", pizza: [1, q], d: ad[q], coz: q === 2 ? "2 eş parçanın biri: yarım." : q === 4 ? "4 eş parçanın biri: çeyrek." : "Hepsi boyalı: bütün.", ip: function () { return "Kaç eş parça var, kaçı boyalı? Say."; }, kolay: function () { return sYarim(q === 2 ? 1 : 2); } }, karis(["Bütün", "Yarım", "Çeyrek"])); }
  function sKesir(p, q) { return sSec({ tur: "pizza", m: "Kaçta kaçı boyalı?", pizza: [p, q], d: p + "/" + q, coz: q + " eş dilimin " + p + " tanesi boyalı: " + p + "/" + q + ".", ip: function (w) { return w === q + "/" + p ? "Ters yazdın: alta bütün dilimlerin sayısı gelir." : w === p + "/" + (q - p) ? "Alta boyanmayanlar değil, bütün dilimler yazılır." : "Üstte boyalı dilimler, altta bütün dilimler."; }, kolay: function () { return sKesir(1, rs([2, 4])); } }, q - p === p || q - p === 1 ? [q + "/" + p, p + "/" + (q + 1)] : [q + "/" + p, p + "/" + (q - p)]); }
  function sMerak() { return sSec({ tur: "merak", merak: 1, m: "Hangi parlak parça daha büyük?", d: "1/2", coz: "2 eş parçanın biri 6, 3 eş parçanın biri 4 portakal. Parça sayısı artınca her parça küçülür.", ip: function () { return "Parlayan parçalardaki portakalları say."; } }, ["1/3", "Eşit"]); }
  // Kısa problemler: isim eki uydurmamak için cümleler sabit
  function sPr(m, d, coz, y, ip, sonra, ks) { var o = soru({ tur: "yazi", m: m, d: d, coz: coz, ip: function () { return ip; }, kolay: ks }, y); o.sonra = sonra; return o; }
  function pTek(b) { // tek adımlı
    var a, c; if (b < 12) { a = rnd(11, 18); c = rnd(3, 6); if (Math.random() < 0.5) return sPr("Pıtpıt'ın " + a + " kozalağı vardı. " + c + " tanesini verdi. Kaç kozalak kaldı?", a - c, a + " − " + c + " = " + (a - c) + ".", [a + c, a - c + 1], "Verince azalır mı, çoğalır mı?", null, function () { return sCik(rnd(6, 9), rnd(2, 4)); }); return sPr("Kirpide " + a + ", Pıtpıt'ta " + c + " elma var. Toplam kaç elma?", a + c, a + " + " + c + " = " + (a + c) + ".", [a - c, a + c - 1], "İki grubu bir araya getiriyoruz.", null, function () { return sTop(rnd(4, 6), rnd(2, 3)); }); }
    a = rnd(3, 5); c = rnd(6, 8); return sPr("Bir sandıkta " + c + " portakal var. " + a + " sandıkta kaç tane?", a * c, a + " tane " + c + ": " + a + " × " + c + " = " + a * c + ".", [a + c, a * c - c, a * c + c], "Her sandıkta aynı sayıda var. Sandık sandık say.", null, function () { return sKule(2, 5); });
  }
  function pIki() { // iki adımlı, küçük sayı
    var n = rnd(3, 5), k = rnd(3, 6), t = n * k, e = rnd(2, 5), art = Math.random() < 0.5, s = art ? t + e : t - e;
    return sPr(n + " kutu, her birinde " + k + " taş. " + n + " × " + k + " kaç eder?", t, n + " kutu, her birinde " + k + ": " + t + ".", [n + k, t - k, t + k], "Kutu kutu say: " + k + ", " + 2 * k + "…", sPr(e + (art ? " taş daha geldi. " : " taşı verdin. ") + t + (art ? " + " : " − ") + e + " kaç eder?", s, t + (art ? " + " : " − ") + e + " = " + s + ".", [art ? t - e : t + e, s + 1], art ? "Yerdekileri de ekle." : "Verilenleri çıkar.", null, function () { return art ? sTop(rnd(5, 8), rnd(2, 4)) : sCik(rnd(7, 10), rnd(2, 4)); }), function () { return sKule(3, 2); });
  }

  function dg(t, o, et, eo) { var l = [], i; for (i = 0; i < t + et; i++) l.push(10); for (i = 0; i < o + eo; i++) l.push(1); return karis(l); }
  function gTop2(a, b) { return { tip: "topla", a: a, b: b, buyuk: 1, deger: a > 99 ? karis([100, 100].slice(0, Math.floor(b / 100)).concat([100], dizi(1, bir(Math.floor(b / 10)) + 1).map(function () { return 10; }))) : dg(Math.floor(b / 10), bir(b), 1, 1), sr: sTop2(a, b), kart: b + " " + N_ + " daha topla!" }; }
  function gVer2(a, b) { return { tip: "ver", a: a, b: b, buyuk: 1, deger: dizi(1, Math.floor(b / 10)).map(function () { return 10; }).concat(dizi(1, bir(b)).map(function () { return 1; })).reverse(), sr: sCik2(a, b), kart: "Arkadaşlara " + b + " tane ver!" }; }
  function gPay(a, n) { return { tip: "paylas", a: a, n: n, sr: sBol(a, n), kart: n + " sepete eşit paylaştır! Sepetin üstünde zıpla." }; }
  function gSoru(sr, kim) { return { tip: "soru", sr: sr, kart: (kim || "Arkadaşın") + " soru soruyor!" }; }
  function gSay(bas, ad, yon) {
    var l = [], n = 0, yer = karis([0, 1, 2, 3]).slice(0, 2), i, v; for (i = 0; i < 6; i++) { v = bas + (yon || 1) * ad * i; l.push({ n: v, ok: true }); if (i < 5 && yer.indexOf(i) >= 0 && n++ < 2) l.push({ n: v + (yon || 1) * ad + (ad > 2 ? rs([-1, 1]) * (ad > 9 ? 5 : 1) : 1), ok: false }); }
    return { tip: "buz", taslar: l, kart: (yon < 0 ? "Geriye " : "") + { 2: "2'şer", 3: "3'er", 4: "4'er", 5: "5'er", 6: "6'şar", 10: "10'ar", 100: "100'er" }[ad] + " say! Yanlış taşın üstünden atla.", ip: function (o) { return o === null ? "İlk sayı " + bas + "." : o + (yon < 0 ? " − " : " + ") + ad + " = " + (o + (yon || 1) * ad) + "."; } };
  }
  function gPara(b, d) { return { tip: "topla", a: 0, b: b, bir: "lira", para: 1, deger: karis(d), sr: null, kart: "Tam " + b + " lira topla!" }; }
  function gUstu(f, v, d) { return { tip: "topla", a: f, b: v - f, bir: "lira", para: 1, deger: karis(d), sr: sUstu(f, v), kart: f + " liran var. " + v + " lira yap!" }; }
  function gDak(h, b) { var l = [], k = b; while (k >= 10 && l.length < 3) { l.push(10); k -= 10; } while (k > 0) { l.push(5); k -= 5; } return { tip: "topla", a: 0, b: b, bir: "dakika", saat: h, deger: karis(l.concat(b % 10 ? [5, 10] : [10, 10])), sr: sIleri(h, b), kart: "Saati " + b + " dakika ilerlet!" }; }
  function paraG(l, ek) { var t = l.reduce(function (a, x) { return a + x; }, 0), g = gPara(t, l.concat(ek)); g.sr = sParaT(l); return g; }
  function esiz() { var a = rnd(2, 5) * 10 + rnd(1, 5), b = rnd(1, 3) * 10 + rnd(1, 4); return gTop2(a, b); }
  function eldeli() { var x = rnd(6, 9), y = rnd(11 - x, 5); return gTop2(rnd(1, 4) * 10 + x, rnd(1, 2) * 10 + y); }
  function bozmasiz() { var x = rnd(4, 8); return gVer2(rnd(3, 6) * 10 + x, rnd(1, 2) * 10 + rnd(1, Math.min(4, x - 1))); }
  function bozmali() { var x = rnd(1, 3); return gVer2(rnd(3, 6) * 10 + x, rnd(1, 2) * 10 + rnd(x + 1, x + 3)); }
  function par(l) { return function () { return l.map(function (p) { return [p[0], p[1]()]; }); }; }
  var A_ = "acik", T_ = "tunel", E_ = "ev";
  [
    // 2. ORMAN
    { ad: "Orman Girişi", im: "🌲", plan: par([[A_, function () { return gSay(2, 2); }], [A_, function () { return gTop2(rnd(1, 2) * 10 + rnd(1, 5), 10 + rnd(1, 4)); }], [T_, function () { return gTopla(rnd(5, 7), rnd(4, 5)); }]]) },
    { ad: "Kozalak Patikası", im: "🌰", plan: par([[A_, esiz], [T_, function () { return gKedi(10, rnd(3, 6)); }], [A_, bozmasiz]]) },
    { ad: "Pıtpıt'ın Kulübesi", im: "🐈", plan: par([[A_, function () { return gPay(rnd(3, 4) * 2, 2); }], [E_, function () { return gPay(rs([6, 9, 12]), 3); }], [E_, function () { return gSoru(pTek(6), "Pıtpıt"); }]]) },
    { ad: "Kule Ağaçları", im: "🌳", plan: par([[A_, function () { return gSay(5, 5); }], [A_, function () { return gKule(rnd(3, 5), 5); }], [T_, function () { return gTasi(rs([[2, 2, 2, 2], [3, 3, 3], [2, 2, 2, 2, 2]])); }]]) },
    { ad: "Baykuş Saati", im: "🦉", plan: par([[A_, function () { return gSoru(sSaat(rnd(1, 11), 0), "Kirpi"); }], [E_, function () { return gSoru(sSaat(rnd(1, 11), 30), "Kirpi"); }], [A_, function () { return gSay(10, 10); }]]) },
    { ad: "Büyük Meşe", im: "🍂", plan: par([[T_, esiz], [A_, function () { return gKule(rnd(3, 5), 10); }], [E_, function () { return gPay(rs([8, 10, 12]), 2); }]]) },
    // 3. DENİZ
    { ad: "Kabuk Plajı", im: "🐚", plan: par([[A_, eldeli], [A_, function () { return gSay(3, 3); }], [T_, eldeli]]) },
    { ad: "Cam Tünel", im: "🐠", plan: par([[A_, function () { return gKule(rnd(3, 4), 3); }], [T_, function () { return gTasi([3, 3, 3, 3, 3], "Yengeç"); }], [T_, eldeli]]) },
    { ad: "Mercan Bahçesi", im: "🪸", plan: par([[A_, bozmasiz], [T_, bozmali], [A_, bozmali]]) },
    { ad: "Yengecin Evi", im: "🦀", plan: par([[A_, function () { return gSay(4, 4); }], [E_, function () { return gKule(rnd(3, 4), 4); }], [E_, function () { return gPay(rs([9, 12]), 3); }]]) },
    { ad: "Batık Gemi", im: "⚓", plan: par([[A_, function () { return paraG(rs([[10, 10, 5], [20, 5, 5], [20, 10, 5]]), [5, 10]); }], [T_, function () { return gSoru(sSaat(rnd(1, 11), rs([15, 45])), "Yengeç"); }], [A_, eldeli]]) },
    { ad: "Fener Kayası", im: "🌊", plan: par([[T_, bozmali], [A_, function () { return gTasi([2, 2, 2, 3, 3, 3], "Yengeç"); }], [A_, eldeli]]) },
    // 4. ÇARŞI
    { ad: "Çarşı Kapısı", im: "🏮", plan: par([[A_, function () { return gSay(6, 6); }], [A_, function () { return gKule(rnd(3, 5), 6); }], [T_, function () { return paraG(rs([[20, 20, 5], [50, 10, 5], [20, 10, 10, 5]]), [5, 10]); }]]) },
    { ad: "Fırın", im: "🥐", plan: par([[A_, function () { return gSoru(sYarim(2), "Fırıncı"); }], [E_, function () { return gSoru(sYarim(4), "Fırıncı"); }], [E_, function () { return gSoru(sKesir(1, rs([3, 5, 6, 8])), "Fırıncı"); }]]) },
    { ad: "Saatçi", im: "🕰️", plan: par([[A_, function () { return gSay(5, 5); }], [E_, function () { return gDak(rnd(1, 10), rs([20, 25, 35, 40])); }], [A_, function () { return gSoru(sSaat(rnd(1, 11), rs([5, 10, 20])), "Salyangoz"); }]]) },
    { ad: "Oyuncakçı", im: "🧸", plan: par([[A_, function () { var f = rs([5, 10]); return gUstu(20 - f, 20, [5, 5, 5, 10]); }], [E_, function () { return gUstu(rs([30, 35, 25]), 50, [5, 5, 10, 10, 10]); }], [A_, function () { return gUstu(rs([60, 70, 75, 65]), 100, [5, 5, 10, 10, 20, 20]); }]]) },
    { ad: "Büyük Kuleler", im: "🗼", plan: par([[A_, function () { return gKule(rnd(3, 4), 9); }], [T_, function () { return gKule(rnd(3, 4), 8); }], [A_, function () { return gKule(4, 7); }]]) },
    { ad: "Fener Alayı", im: "🎏", plan: par([[A_, function () { return gSoru(pTek(18), "Salyangoz"); }], [T_, function () { var q = rs([5, 6, 8]); return gSoru(sKesir(rnd(2, 3), q), "Fırıncı"); }], [A_, function () { return gSoru(sMerak(), "Salyangoz"); }]]) },
    // 5. UZAY
    { ad: "Roket Rampası", im: "🚀", plan: par([[A_, function () { return gSay(100, 100); }], [T_, function () { return gTop2(rnd(1, 4) * 100 + rnd(1, 4) * 10, 100 + rnd(1, 4) * 10); }], [A_, eldeli]]) },
    { ad: "Ay Yüzü", im: "🌙", plan: par([[A_, function () { return gPay(rs([7, 9]), 2); }], [T_, function () { return gPay(rs([10, 11, 13]), 3); }], [A_, bozmali]]) },
    { ad: "Uzay İstasyonu", im: "🛰️", plan: par([[T_, function () { return gKule(rnd(3, 5), 6); }], [E_, function () { return gSoru(pIki(), "Robot"); }], [E_, function () { return gDak(rnd(1, 10), rs([30, 35, 40])); }]]) },
    { ad: "Halkalı Gezegen", im: "🪐", plan: par([[A_, function () { return gTop2(rnd(2, 5) * 100 + rnd(1, 5) * 10, 200 + rnd(1, 3) * 10); }], [T_, function () { return gPay(rs([9, 13, 14]), 4); }], [A_, function () { return gSoru(pIki(), "Robot"); }]]) },
    { ad: "Yıldız Yağmuru", im: "☄️", plan: par([[A_, function () { return gUstu(rs([45, 55, 65]), 100, [5, 5, 10, 10, 20, 20, 10]); }], [T_, function () { return gSoru(sKesir(rnd(2, 3), rs([6, 8])), "Robot"); }], [A_, function () { return gKule(rnd(3, 5), 9); }]]) },
    { ad: "Gökyüzü Şenliği", im: "🎆", plan: par([[T_, eldeli], [A_, function () { return gSoru(pIki(), "Robot"); }], [E_, function () { return gKule(rnd(4, 5), 8); }]]) }
  ].forEach(function (q) { BOLUM.push(q); });

  // ---- Çizim ----
  var kok = document.getElementById("kka"); if (!kok) return;
  var tv = null, cx = null, W = 0, H = 0, SC = 1, DPR = 1, sonZ = 0;
  var AZ = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HAYVAN = ["serce", "serce", "kedi", "kirpi", "serce", "serce", "yer", "yer", "kedi", "yer", "", "yer"].concat(["yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer", "yer"]); // bölümde yanımızda olan
  function kq(s) { return kok.querySelector(s); }
  function kare(c, x, y, w, h, r, f) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill(); } }
  function el(c, x, y, a, b, f) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 6.3); c.fillStyle = f; c.fill(); }
  function cizgi(c, p, r, k) { c.strokeStyle = r; c.lineWidth = k; c.lineCap = c.lineJoin = "round"; c.stroke(new Path2D(p)); }
  function dolu(c, p, f) { c.fillStyle = f; c.fill(new Path2D(p)); }
  function yazi(c, t, x, y, b, f, k) { c.font = "800 " + b + "px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; if (k) { c.lineWidth = b / 4; c.lineJoin = "round"; c.strokeStyle = k; c.strokeText(t, x, y); } c.fillStyle = f; c.fillText(t, x, y); }
  function yildizC(c, x, y, r) { c.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = "#ffd23f"; c.fill(); c.strokeStyle = "#e39a12"; c.lineWidth = 1.5; c.stroke(); }
  function top(c, x, y, r) { var a = adaNo(); if (a) return serit(c, x, y, r, a); el(c, x, y, r, r, "#9fc4de"); el(c, x - 1, y - 1, r - 1, r - 1, "#fff"); el(c, x + r * 0.25, y + r * 0.35, r * 0.4, r * 0.3, "rgba(150,190,220,.35)"); }
  function var_(e) { return K.giy.indexOf(e) >= 0; }

  function kuzey(c, x, y, yon, kos, m, hava, z, don) { // x,y: ayak ortası
    var s = kos ? Math.sin(z * 17) : 0, at = var_("atki") ? "#3f8fd6" : "#e2383f";
    c.save(); c.translate(x, y); c.scale(yon < 0 ? -1 : 1, 1); if (don) c.scale(Math.cos(don * 6.28 * 2), 1); c.rotate(kos ? s * 0.07 : 0);
    cizgi(c, "M-7-17Q-17-" + (15 - s * 3) + " " + (kos ? -24 : -19) + " " + (hava ? -21 : -4), at, 6); if (var_("atki")) cizgi(c, "M-14-15l-3 3M-18-9l-3 2", "#ffe27a", 3);
    [[-6, s], [6, -s]].forEach(function (a) { var ay = -1 - Math.max(0, a[1]) * 4; if (var_("cizme")) { kare(c, a[0] - 5, ay - 6, 11, 8, 3, "#8a4fd0"); el(c, a[0] + 3, ay - 3, 1.6, 1.6, Math.sin(z * 8 + a[0]) > 0 ? "#ffe14d" : "#7dffb0"); } else el(c, a[0], ay, 6, 3.2, "#f6a02c"); if (var_("paten")) { cizgi(c, "M" + (a[0] - 6) + " " + (ay + 3) + "h12l2-2", "#8fa6b8", 2); } });
    if (var_("pelerin")) dolu(c, "M-6-20Q-22-10-" + (20 + (kos ? 6 : 0)) + "-1L-4-3Z", "#7a52c0"); if (var_("canta")) { el(c, -13, -13, 8, 6, "#ff8f6b"); dolu(c, "M-19-13l-7-5v10z", "#e06a48"); el(c, -9, -14, 1.3, 1.3, "#1d2433"); }
    el(c, 0, -13, 14, 13.5, "#3b4a68"); el(c, 2.5, -11, 9.5, 10.5, "#fff"); el(c, 0, -28, 12, 11, "#3b4a68"); el(c, 3.5, -27, 8.5, 8, "#fff");
    c.save(); c.translate(-9, -17); c.rotate(m || hava ? 2.2 + Math.sin(z * 22) * 0.3 : 0.35 + s * 0.4); el(c, 0, 7, 3.6, 8, "#2f3c56"); c.restore();
    cizgi(c, "M-9-18Q1-14 11-18", at, 6); if (var_("atki")) cizgi(c, "M-4-18v4M4-18v4", "#ffe27a", 3);
    if (m) cizgi(c, "M-1.3-28a2.3 2.3 0 0 1 4.6 0M5.7-28a2.3 2.3 0 0 1 4.6 0", "#1d2433", 1.8); else { el(c, 1, -29, 2, 2.6, "#1d2433"); el(c, 8, -29, 2, 2.6, "#1d2433"); el(c, 1.7, -30, 0.8, 0.9, "#fff"); el(c, 8.7, -30, 0.8, 0.9, "#fff"); }
    el(c, -2, -25, 2.2, 1.4, "rgba(255,120,130,.55)"); dolu(c, "M3-27L13-24.5 3-22.5Z", "#f6a02c");
    if (var_("kask")) { c.beginPath(); c.arc(1, -28, 17, 0, 6.3); c.fillStyle = "rgba(190,230,255,.35)"; c.fill(); c.strokeStyle = "#dfe8f2"; c.lineWidth = 3; c.stroke(); cizgi(c, "M-9-36q4-6 10-6", "rgba(255,255,255,.9)", 2.5); } else if (var_("tac")) dolu(c, "M-10-37L-11-49-4-43 1-51 6-43 13-49 12-37Z", "#ffcf3f"); else if (var_("bere")) { dolu(c, "M-12-31Q-11-44 1-43Q12-42 12-31Z", "#2fa56b"); kare(c, -13, -34, 26, 6, 3, "#fff"); el(c, 0, -45, 4, 4, "#ffe27a"); } else cizgi(c, "M-1-38Q-3-44 2-44", "#3b4a68", 2.4);
    c.restore();
  }
  function kedi(c, x, y, yon, poz, z, buyuk) { // Pıtpıt: sarı, bir kulağı kıvrık, kuyruğu soru işareti, tek patisi beyaz
    var s = poz === "kos" ? Math.sin(z * 18) : 0, uyu = poz === "uyu", k = buyuk || 1, sr = "#f7c531", ko = "#dd9c1c";
    c.save(); c.translate(x, y); c.scale((yon < 0 ? -1 : 1) * k, k);
    if (uyu) { el(c, 0, -7, 15, 8, sr); cizgi(c, "M-12-4Q0 3 12-3", ko, 4); el(c, 9, -9, 8, 7, sr); dolu(c, "M4-13L5-20 10-15Z", sr); dolu(c, "M11-15L17-18 15-11Z", ko); cizgi(c, "M7-9q2 2 4 0M13-9q1.500 1.500 3 0", "#4a3210", 1.4); var u = (z * 0.6) % 1; c.globalAlpha = 1 - u; yazi(c, "z", 16 + u * 6, -20 - u * 14, 9 + u * 5, "#5b6b86"); c.globalAlpha = 1; c.restore(); return; }
    cizgi(c, "M-12-10Q-20-12-19-22Q-18-31-12-29Q-8-26-12-22", ko, 4); el(c, -12, -17, 1.8, 1.8, ko);
    [[-9, s], [-4, -s], [5, s], [10, -s]].forEach(function (a, i) { cizgi(c, "M" + a[0] + "-7L" + (a[0] + a[1] * 4) + "-1.500", i === 3 ? "#fff" : i % 2 ? sr : ko, 4.600); });
    el(c, 0, -11, 13, 8, sr); cizgi(c, "M-6-18v5M-1-19v5M4-18v4", ko, 2.200); el(c, 1, -7, 7, 3.500, "#fff3c9");
    c.save(); c.translate(11, -20 + (poz === "otur" ? Math.sin(z * 2) * 0.6 : 0)); el(c, 0, 0, 10, 9, sr); dolu(c, "M-9-4L-8-16-1-8Z", sr); dolu(c, "M-7-7L-6.500-13-3-8Z", "#ffb3a0"); dolu(c, "M2-8L9-14 12-6 6-7Z", ko); cizgi(c, "M-2-8v3M1-8.500v3", ko, 1.800);
    el(c, 4, 3, 5, 3.600, "#fff3c9"); el(c, -1, -1, 2, 2.800, "#33250f"); el(c, 7, -1, 2, 2.800, "#33250f"); el(c, -0.400, -2, 0.700, 0.900, "#fff"); el(c, 7.600, -2, 0.700, 0.900, "#fff"); el(c, 4, 1.500, 1.500, 1, "#e0718a"); cizgi(c, "M4 2.500q-2 2-3.500 .5M4 2.500q2 2 3.500 .5", "#7a4b1c", 1); cizgi(c, "M-3 3l-8-1M-3 5l-7 2M10 3l6-1M10 5l6 2", "rgba(122,75,28,.5)", 0.800); c.restore(); c.restore();
  }
  function kirpi(c, x, y, yon, z, k) {
    c.save(); c.translate(x, y); c.scale((yon < 0 ? -1 : 1) * (k || 1), k || 1); var p = "M-17-3", i; for (i = 0; i <= 11; i++) { var a = Math.PI - i * 0.245, r = i % 2 ? 15 : 21; p += "L" + (-2 + Math.cos(a) * r).toFixed(1) + " " + (-5 - Math.sin(a) * r).toFixed(1); } dolu(c, p + "L10-2Z", "#7b563b"); el(c, -3, -9, 12, 8, "#956b4a");
    dolu(c, "M4-17Q14-16 20-7Q16-1 2-2Z", "#f0cfa4"); el(c, 20, -8, 2.400, 2.200, "#3b2a1c"); el(c, 11, -11, 1.800, 2.300, "#2b1d12"); el(c, 11.500, -11.800, 0.600, 0.700, "#fff"); el(c, 9, -7, 2, 1.300, "rgba(240,120,110,.5)"); cizgi(c, "M13-5q2 1.500 4 0", "#7a4b2c", 1.100); el(c, -7, -1, 4, 2, "#d9ae7c"); el(c, 5, -1, 4, 2, "#d9ae7c"); dolu(c, "M-4-24L0-30 4-24 9-29 8-21-3-19Z", "#e2486b"); c.restore();
  }
  function serce(c, x, y, yon, uc, z, k) { // tombul serçe, kakülü var
    var s = uc ? Math.sin(z * 26) : 0; c.save(); c.translate(x, y); c.scale((yon < 0 ? -1 : 1) * (k || 1), k || 1); dolu(c, "M-9-9L-20-12-18-5-8-5Z", "#7d5636"); el(c, 0, -10, 12, 10.500, "#a9754a"); el(c, 3, -7, 8, 7, "#f6e3c5"); el(c, 5, -13, 7, 6, "#a9754a"); el(c, 8, -10.500, 4, 3.200, "#fff3e0"); cizgi(c, "M3-19q-2-5 1-6M6-19q0-4 3-5", "#7d5636", 2);
    c.save(); c.translate(-4, -11); c.rotate(uc ? s * 0.9 : 0.15); el(c, -3, 2, 8, 4.500, "#7d5636"); c.restore(); el(c, 7.500, -14, 1.700, 2.100, "#2b1d12"); el(c, 8, -14.700, 0.600, 0.700, "#fff"); dolu(c, "M11-13L17-11 11-9Z", "#f0a02c"); if (!uc) cizgi(c, "M-2 0v-2M3 0v-2", "#d98a24", 1.800); c.restore();
  }
  function fare(c, x, y, yon, z, dil) { c.save(); c.translate(x, y); c.scale(yon < 0 ? -1 : 1, 1); cizgi(c, "M-9-4q-8 2-12-4", "#c98f9a", 1.800); el(c, 0, -5, 10, 5.500, "#9aa4b4"); el(c, 2, -12, 4, 4, "#b9c1ce"); el(c, 2, -12, 2.300, 2.300, "#f0b3bd"); el(c, 7, -6, 1.300, 1.500, "#1d2433"); el(c, 11, -4, 1.500, 1.300, "#e0718a"); if (dil) el(c, -11, -3, 3, 1.600, "#ff5f7a"); el(c, -4, -0.500 - Math.abs(Math.sin(z * 24)) * 2, 2.500, 1.500, "#c98f9a"); el(c, 5, -0.500 - Math.abs(Math.cos(z * 24)) * 2, 2.500, 1.500, "#c98f9a"); c.restore(); }
  function bocek(c, x, y, z) { el(c, x, y, 9, 9, "rgba(255,240,130,.35)"); c.save(); c.translate(x, y); c.scale(1, Math.abs(Math.sin(z * 20)) * 0.7 + 0.3); el(c, -4, -2, 4.500, 3, "rgba(255,255,255,.9)"); el(c, 4, -2, 4.500, 3, "rgba(255,255,255,.9)"); c.restore(); el(c, x, y, 2.200, 4, "#5a7d2a"); el(c, x, y + 3, 2, 2, "#fff27a"); }

  // Sıcak oda: ev bölümleri ve Kuzey'in evi aynı çizimi kullanır
  function oda(c, x, y, w, h, z, bizim) {
    var i, n = Math.max(1, Math.floor(w / 330)), ad = w / n; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = bizim ? "#f3d9b4" : "#eccb98"; c.fillRect(x, y, w, h); for (i = 0; i < w / 44; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.22)" : "rgba(190,120,60,.08)"; c.fillRect(x + i * 44, y, 44, h); }
    c.fillStyle = "#b9824f"; c.fillRect(x, y + h - 44, w, 44); c.fillStyle = "#9c6a3c"; c.fillRect(x, y + h - 48, w, 5); c.fillStyle = "#8a5a32"; c.fillRect(x, y, w, 10);
    for (i = 0; i < n; i++) { var X = x + i * ad, Y = y + h;
      el(c, X + 88, Y - 40, 110, 80, "rgba(255,170,60,.18)"); kare(c, X + 42, Y - 104, 92, 104, 8, "#a8583c"); kare(c, X + 34, Y - 112, 108, 13, 5, "#7c3f2a"); c.beginPath(); c.arc(X + 88, Y - 40, 29, Math.PI, 0); c.lineTo(X + 117, Y); c.lineTo(X + 59, Y); c.fillStyle = "#3a1f16"; c.fill(); [[0, 34, "#ff8a2b"], [-11, 22, "#ffb13d"], [10, 24, "#ffb13d"], [0, 17, "#ffe88a"]].forEach(function (a, j) { var b = a[1] + Math.sin(z * 9 + j * 2) * 4; dolu(c, "M" + (X + 88 + a[0] - 9) + " " + (Y - 4) + "q0-" + b * 0.6 + " 9-" + b + "q9 " + b * 0.4 + " 9 " + b + "z", a[2]); });
      kare(c, X + 176, Y - 150, 84, 74, 8, "#8a5a32"); kare(c, X + 182, Y - 144, 72, 62, 5, "#8fd0f2"); el(c, X + 236, Y - 128, 9, 9, "#fff3b8"); el(c, X + 206, Y - 92, 18, 8, "#eaf6fd"); c.fillStyle = "#8a5a32"; c.fillRect(X + 216, Y - 146, 4, 66); c.fillRect(X + 180, Y - 115, 76, 4); dolu(c, "M" + (X + 172) + " " + (Y - 154) + "h26q-4 44-26 60z", "#e2674f"); dolu(c, "M" + (X + 264) + " " + (Y - 154) + "h-26q4 44 26 60z", "#e2674f"); }
    c.restore();
  }
  function kule(c, x, y, k, n, z) { // en çok 5 top bir kat; 10'luk iki sütun
    var r = k > 5 ? 9 : 11, sut = k > 5 ? 2 : 1, kat = k / sut, i; kare(c, x - 20, y - 5, 40, 7, 3, "#c6e3f5");
    for (i = 0; i < k; i++) { var X = x + (sut === 2 ? (i % 2 ? 9 : -9) : 0), Y = y - 6 - r - Math.floor(i / sut) * (r * 1.8); if (i < n) top(c, X, Y, r); else { c.setLineDash([3, 3]); c.beginPath(); c.arc(X, Y, r - 1, 0, 6.3); c.strokeStyle = "rgba(60,110,150,.55)"; c.lineWidth = 1.500; c.stroke(); c.setLineDash([]); } } return y - 14 - kat * r * 1.8;
  }
  function demet(c, x, y, k) { var i; for (i = 0; i < Math.min(k, 6); i++) top(c, x - 9 + (i % 3) * 9, y + 3 - Math.floor(i / 3) * 9, 7); yazi(c, String(k), x, y - 20, 15, "#1d4f7c", "#fff"); }

  function boyutla() {
    if (!tv) return; var p = tv.parentNode, w = p.clientWidth || 340, h = kok.classList.contains("tam") ? p.clientHeight : Math.round(w < 560 ? Math.min(450, w * 1.15) : Math.min(480, w * 0.56));
    DPR = Math.min(2, window.devicePixelRatio || 1); W = w; H = h; tv.width = w * DPR; tv.height = h * DPR; tv.style.width = w + "px"; tv.style.height = h + "px"; SC = H / (SATIR * T); if (W / SC < 10.5 * T) SC = W / (10.5 * T);
  }
  function gokCiz(c, gw, gh, yk, x0, z) {
    var i, k, hx, g = c.createLinearGradient(0, 0, 0, gh); var TE = ADA[adaNo()], ge = TE.gece || K.tur > 1; g.addColorStop(0, ge && !TE.gece ? "#22306b" : TE.gok[0]); g.addColorStop(1, ge && !TE.gece ? "#8f7fb8" : TE.gok[1]); c.fillStyle = g; c.fillRect(0, 0, gw, gh); if (ge) { for (i = 0; i < 46; i++) { c.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(z + i)); el(c, (i * 97.3) % gw, (i * 53.7) % (gh * 0.6), 1.4, 1.4, "#fff"); } c.globalAlpha = 1; } if (TE.gece) { el(c, gw - 70, 66, 30, 30, "#f0a86b"); el(c, gw - 78, 58, 8, 5, "#ffd0a0"); c.beginPath(); c.ellipse(gw - 70, 66, 50, 11, -0.35, 0, 6.3); c.strokeStyle = "#ffe2b0"; c.lineWidth = 4; c.stroke(); } else el(c, gw - 60, 50, 24, 24, ge ? "#f4f1e2" : "#fff0a8");
    if (!TE.gece) for (i = 0; i < 4; i++) { hx = ((i * 190 - x0 * 0.12 + z * 5) % (gw + 200) + gw + 200) % (gw + 200) - 100; el(c, hx, 50 + i % 2 * 42, 30, 11, "rgba(255,255,255,.8)"); el(c, hx + 8, 41 + i % 2 * 42, 16, 11, "rgba(255,255,255,.8)"); }
    for (k = 0; k < 2; k++) { c.fillStyle = TE.dag[k ? 1 : 0]; c.beginPath(); c.moveTo(0, gh); for (hx = 0; hx <= gw + 16; hx += 16) c.lineTo(hx, yk + (k ? 275 : 235) - Math.abs(Math.sin((hx + x0 * (0.2 + k * 0.18)) / (k ? 88 : 150))) * (k ? 46 : 80)); c.lineTo(gw, gh); c.fill(); }
    if (!TE.gece) for (i = 0; i < 3; i++) { hx = ((i * 230 + z * 26 - x0 * 0.3) % (gw + 120) + gw + 120) % (gw + 120) - 60; cizgi(c, "M" + hx + " " + (92 + i * 20) + "q6-" + (7 + Math.sin(z * 8 + i) * 4) + " 12 0q6-" + (7 + Math.sin(z * 8 + i) * 4) + " 12 0", "#6b5a7a", 2); }
  }
  function ciz() {
    if (!cx || !L) return; var c = cx, z = performance.now() / 1000, oy = O.oy, gw = W / SC, gh = H / SC, yk = gh - SATIR * T, g = simdi(), i, col, r;
    var hedef = Math.max(0, Math.min(L.w * T - gw, oy.x + 11 - gw * 0.42)); if (g && g.tip === "kedi" && g.goruldu && g.t < 1) hedef = Math.max(0, g.px - gw * 0.25);
    if (O.mod === "seyir") { var sj = Math.max(0, Math.min(O.seyir.n - 1, (O.t - O.seyir.acT - 0.8) / 0.45)); hedef = Math.max(0, O.seyir.taban[Math.round(sj)].x - gw * 0.45); } O.camX += (hedef - O.camX) * (Math.abs(hedef - O.camX) > gw ? 1 : 0.14); var x0 = O.camX;
    c.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0); gokCiz(c, gw, gh, yk, x0, z); var TM = ADA[adaNo()]; c.fillStyle = TM.su; c.fillRect(0, yk + 11.3 * T, gw, gh); c.translate(-x0, yk);
    L.sahne.forEach(function (s) { if (s.tip === "acik") return; var X = s.c0 * T, w = (s.c1 - s.c0) * T; if (X > x0 + gw || X + w < x0) return;
      if (s.tip === "ev") { oda(c, X, -yk, w, yk + L.g[s.c0].indexOf("#") * T, z); dolu(c, "M" + (X - 26) + " " + (1.2 * T) + "L" + (X + 10) + " " + (-yk - 30) + "V" + 1.2 * T + "Z", "#c0533c"); }
      else { c.fillStyle = TM.tun[0]; c.fillRect(X, -yk, w, yk + 14 * T); if (adaNo() === 2) for (i = 0; i < w / 120; i++) { var fx_ = X + ((i * 120 + z * (14 + i % 3 * 8)) % w), fy_ = 130 + (i * 47) % 90; el(c, fx_, fy_, 11, 6, ["#ffc24a", "#ff8f6b", "#b9f0c0"][i % 3]); dolu(c, "M" + (fx_ - 9) + " " + fy_ + "l-9-6v12z", ["#ffc24a", "#ff8f6b", "#b9f0c0"][i % 3]); el(c, fx_ + 6, fy_ - 1, 1.3, 1.3, "#12202e"); } for (i = 0; i < w / 60; i++) el(c, X + 30 + i * 60, 90 + (i * 53) % 130, 16, 9, "rgba(0,0,0,.14)"); for (i = 0; i < w / 190; i++) { var lx = X + 70 + i * 190; if (lx > X + w - 20) break; el(c, lx, 92, 62, 62, "rgba(255,200,90,.16)"); el(c, lx, 92, 32, 32, "rgba(255,210,110,.25)"); cizgi(c, "M" + lx + " 40V80", "#2d2232", 2.500); kare(c, lx - 8, 80, 16, 22, 5, "#ffcf5c"); kare(c, lx - 10, 78, 20, 4, 2, "#2d2232"); }
        c.fillStyle = TM.tun[1]; c.beginPath(); c.moveTo(X, -yk); for (i = 0; i <= w; i += 16) c.lineTo(X + i, 38 + Math.abs(Math.sin(i / 31)) * 12); c.lineTo(X + w, -yk); c.fill(); } });
    var cA = Math.max(0, Math.floor(x0 / T) - 1), cB = Math.min(L.w - 2, Math.ceil((x0 + gw) / T)), sh = function (q) { for (var j = 0; j < L.sahne.length; j++) if (q >= L.sahne[j].c0 && q < L.sahne[j].c1) return L.sahne[j].tip; return "acik"; };
    for (col = cA; col <= cB; col++) { var us = L.g[col].indexOf("#"); if (us > 0 && col % 6 === 3 && L.g[col][us - 1] === " " && sh(col) === "acik") { var X1 = col * T + 16, Y1 = us * T; if (adaNo()) dekorA(c, adaNo(), X1, Y1, col % 12 === 3 ? 0 : 1); else if (col % 12 === 3) { kare(c, X1 - 4, Y1 - 58, 8, 58, 3, "#8a5a32"); el(c, X1, Y1 - 66, 27, 22, "#4caf62"); el(c, X1 - 12, Y1 - 58, 16, 13, "#5fc274"); kare(c, X1 - 9, Y1 - 46, 18, 17, 4, "#e2a24f"); el(c, X1, Y1 - 38, 4, 4, "#3a2413"); } else { cizgi(c, "M" + X1 + " " + Y1 + "v-14", "#3f9a55", 2.500); [0, 1, 2, 3, 4].forEach(function (a) { el(c, X1 + Math.cos(a * 1.256) * 5, Y1 - 17 + Math.sin(a * 1.256) * 5, 3.600, 3.600, col % 4 ? "#ff8fb0" : "#ffb648"); }); el(c, X1, Y1 - 17, 3, 3, "#fff3b0"); } } }
    var bx = L.bitis + 50, by = L.bitisY; kare(c, bx - 40, by - 62, 80, 62, 5, "#f0cf9a"); dolu(c, "M" + (bx - 52) + " " + (by - 58) + "L" + bx + " " + (by - 104) + "L" + (bx + 52) + " " + (by - 58) + "Z", "#d8563f"); kare(c, bx - 12, by - 40, 24, 40, 10, "#8a4f2a"); kare(c, bx - 33, by - 46, 15, 15, 3, "#ffe27a"); kare(c, bx + 18, by - 46, 15, 15, 3, "#ffe27a"); for (i = 0; i < 3; i++) el(c, bx + 28 + Math.sin(z + i) * 4, by - 104 - i * 14 - (z * 8) % 14, 5 + i * 2, 4 + i * 2, "rgba(255,255,255,.7)");
    for (col = cA; col <= cB; col++) { var m = sh(col), yr = m === "ev" ? ["#a06c3e", "#d79a5c"] : m === "tunel" ? [TM.tun[2], TM.tun[3]] : TM.yer; for (r = 0; r < SATIR + 4; r++) { var t = r < SATIR ? L.g[col][r] : L.g[col][SATIR - 1] === "#" ? "#" : " ", x = col * T, y = r * T; if (t === " " || t === "i") continue;
      if (t === "#" || t === "Y") { c.fillStyle = yr[0]; c.fillRect(x, y, T + 0.6, T + 0.6); if (r > 0 && r < SATIR && L.g[col][r - 1] !== "#") kare(c, x - 1, y - 2, T + 2, 10, 4, yr[1]); if (t === "Y") { el(c, x + 16, y - 1, 21, 8, "#ff9ec2"); el(c, x + 16, y - 4, 18, 6, "#ffc6dc"); } }
      else if (t === "=") { kare(c, x - 0.500, y + 3, T + 1, 13, 5, "#c98f55"); c.fillStyle = "#e7b27c"; c.fillRect(x, y + 3, T, 4); }
      else if (t === "K") { c.fillStyle = "#c98f55"; c.fillRect(x + 3, y, T - 6, T + 0.500); c.fillStyle = "#dca86e"; c.fillRect(x + 8, y, 5, T + 0.500); } } }
    L.gorev.forEach(function (q) { gorevCiz(c, q, g, z, x0, gw); });
    L.yildiz.forEach(function (y) { if (!y.al && y.x > x0 - 20 && y.x < x0 + gw + 20) yildizC(c, y.x, y.y + Math.sin(z * 3 + y.x) * 2, 10); });
    L.esya.forEach(function (e) { if (e.x < x0 - 40 || e.x > x0 + gw + 40) return; if (e.tip === "kus") { var yy = e.y + 12; el(c, e.x, yy - 2, 18, 7, "#8b5e34"); var zp = yy - 3 - (e.al ? Math.abs(Math.sin(z * 6 + e.i)) * 4 : 0); if (adaNo() === 1) kirpi(c, e.x, zp, e.i % 2 ? -1 : 1, z, 0.8); else hayvan(c, adaNo(), e.x, zp, e.i % 2 ? -1 : 1, false, z, 0.8); if (e.al) yazi(c, "♥", e.x, yy - 38, 15, "#e2486b", "#fff"); else { kare(c, e.x - 15, yy - 58, 30, 21, 9, "#fff"); if (adaNo()) yazi(c, String(e.k), e.x, yy - 47, 15, "#1d2433"); else el(c, e.x, yy - 47, 6, 6, "#e0483f"); } return; }
      if (e.al || e.g.acik) return; if (e.g !== g) c.globalAlpha = 0.35; var Y = e.y + (e.tip === "top" && e.g.tip === "topla" ? Math.sin(z * 2.400 + e.i) * 2.500 : 0); esyaN(c, e, Y); c.globalAlpha = 1; });
    hayvanCiz(c, g, z); var kos = oy.yerde && Math.abs(oy.vx) > 15; kuzey(c, oy.x + 11, oy.y + oy.h, oy.yon, kos, oy.mutlu > 0, !oy.yerde, z, O.don > 0 ? O.don : 0);
    if (g && g.tip === "kule" && g.sirt) { if (g.sirt >= g.k && g.k > 2 && (g.taban[0].n || g.k > 5)) demet(c, oy.x + 11, oy.y - 22, g.sirt); else for (i = 0; i < g.sirt; i++) top(c, oy.x + 11, oy.y - 20 - i * 15, 9); }
    if (g && g.tip === "paylas" && g.goruldu && g.sirt) { top(c, oy.x + 11, oy.y - 20, 9); yazi(c, String(g.sirt), oy.x + 11, oy.y - 40, 16, "#1d2433", "#fff"); }
    if (g && g.tip === "ver" && g.goruldu) { kare(c, oy.x - 5, oy.y - 42, 32, 21, 8, "#fff"); if (adaNo()) top(c, oy.x + 2, oy.y - 31, 5); else el(c, oy.x + 3, oy.y - 31, 5, 5, "#e0483f"); yazi(c, String(g.a - g.adet), oy.x + 17, oy.y - 31, 14, "#1d2433"); }
    if (g && (O.mod === "haber" || O.mod === "kart")) haberCiz(c, g, z, x0, gw, -yk);
    if (g && g.tip === "tasi") for (i = 0; i < g.sirt; i++) top(c, oy.x + 11, oy.y - 18 - i * 14, 9);
    if (g && !g.goruldu && g === L.gorev[0] && O.mod === "oyun") balon(c, ["Sağa koş! →"], oy.x + 11, oy.y - 4, Math.min(oy.y - 24, oy.y + 30 - 4.5 * T), x0, gw, -yk);
    if (g && g.goruldu && O.mod === "oyun") { var bl = balonYaz(g), yuk = g.tip === "tasi" ? g.sirt * 14 : g.tip === "kule" ? (g.sirt && !(g.sirt >= g.k && g.k > 2) ? g.sirt * 15 : g.sirt ? 50 : 0) : g.tip === "paylas" || g.tip === "ver" ? 34 : 0; if (bl) balon(c, bl, oy.x + 11, oy.y - 4 - yuk, Math.min(oy.y - 24 - yuk, g.hh * T - (g.tip === "buz" ? 2.6 : 4.5) * T), x0, gw, -yk); }
    O.parca = O.parca.filter(function (p) { p.t -= 0.016; p.x += p.vx * 0.016; p.y += p.vy * 0.016; p.vy += 8; if (p.t <= 0) return false; c.globalAlpha = Math.min(1, p.t * 2.500); el(c, p.x, p.y, p.r, p.r, p.f); c.globalAlpha = 1; return true; });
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
  function balonYaz(g) { // şu an yapılacak tek iş
    var t;
    if (g.tip === "topla") { if (g.adet === g.b) return ["Kapıya git! →"]; if (g.para && g.a) return [(g.a + g.b) + " lira yap!", "Şimdi " + (g.a + g.adet)]; return [g.b + (g.para ? " lira topla!" : g.saat !== undefined ? " dakika ilerlet!" : g.a ? " tane daha topla!" : " tane topla!"), g.adet + " / " + g.b]; }
    if (g.tip === "ver") return g.adet === g.b ? ["Kapıya git! →"] : [g.b + " tane ver!", g.adet + " / " + g.b];
    if (g.tip === "paylas") return [g.n + " sepete eşit paylaştır!", "Elinde " + g.sirt];
    if (g.tip === "kule") { t = g.taban.filter(function (q) { return q.n >= g.k; }).length; return [g.n + " kule yap!", "Her kulede " + g.k + " · " + t + " / " + g.n]; }
    if (g.tip === "tasi") return g.i >= g.l.length ? ["Kapıya git! →"] : g.sirt === g.l[g.i] ? [(g.kim === "Kirpi" ? "Kirpiye" : "Yengece") + " götür! →"] : [(g.i ? "← " : "") + g.l[g.i] + (g.i ? " tane daha al!" : " tane al!"), g.sirt + " / " + g.l[g.i]];
    if (g.tip === "buz") { t = g.taslar.filter(function (q) { return q.ok; }).map(function (q) { return q.n; }); var i = g.once === null ? -1 : t.indexOf(g.once); return [(i < 0 ? "Başla: " + t[0] : t.slice(Math.max(0, i - 1), i + 1).join(", ") + (i < t.length - 1 ? ", ?" : " ✓"))]; }
    return null;
  }
  // Haber: kuş balonla gelir ya da yukarıdan paraşütlü mektup atar. t: 0–1
  function haberCiz(c, g, z, x0, gw, ust) {
    if (g.tip === "tasi" || g.tip === "soru") return; var t = Math.min(1, O.hab || 0), px = O.oy.x + 11, py = O.oy.y, k = 1 - Math.pow(1 - t, 2), x, y;
    function mektup(x, y) { kare(c, x - 13, y - 9, 26, 18, 3, "#fff"); c.strokeStyle = "#8a5a32"; c.lineWidth = 2; c.stroke(); cizgi(c, "M" + (x - 12) + " " + (y - 8) + "l12 9 12-9", "#8a5a32", 1.8); el(c, x, y + 2, 3, 3, "#e2383f"); }
    if (g.no % 2) { x = x0 + gw + 40 - (gw + 90) * t; serce(c, x, ust + 62 + Math.sin(z * 4) * 6, -1, true, z, 1.1); if (t > 0.35) { var u = Math.min(1, (t - 0.35) / 0.6), my = ust + 76 + (py - 22 - ust - 76) * u, mx = px + 34 * (1 - u) + Math.sin(u * 9) * 8; c.beginPath(); c.arc(mx, my - 24, 19, Math.PI, 0); c.fillStyle = "#ff8f6b"; c.fill(); cizgi(c, "M" + (mx - 18) + " " + (my - 24) + "L" + mx + " " + (my - 6) + "L" + (mx + 18) + " " + (my - 24), "#7c4a22", 1.5); mektup(mx, my); } else mektup(x - 4, ust + 74 + Math.sin(z * 4) * 6); }
    else { x = x0 + gw + 50 + (px + 52 - x0 - gw - 50) * k; y = ust + 90 + (py - 20 - ust - 90) * k + Math.sin(z * 3) * 4; cizgi(c, "M" + (x - 2) + " " + (y - 20) + "Q" + (x + 5) + " " + (y - 40) + " " + x + " " + (y - 62), "#7c4a22", 1.6); el(c, x, y - 84, 19, 23, "#e8455a"); el(c, x - 6, y - 92, 5, 7, "rgba(255,255,255,.55)"); dolu(c, "M" + (x - 4) + " " + (y - 59) + "h8l-4-5z", "#e8455a"); serce(c, x, y, -1, true, z, 1.05); mektup(x - 20, y + 2); }
  }
  function gorevCiz(c, q, g, z, x0, gw) {
    var i, x, y = q.hh * T, akt = q === g && q.goruldu; if ((q.duvar * T || q.son) < x0 - 500 || q.bas0 > x0 + gw + 60) return;
    yeniGorev(c, q, g, z); if (!q.acik && q.duvar) { el(c, q.duvar * T + 16, y - 60, 15, 15, akt ? "#ffcf3f" : "#a8b6c4"); yazi(c, "?", q.duvar * T + 16, y - 59, 19, "#3d2a00"); }
    if (q.tip === "topla" && !q.buyuk && !q.para && !q.saat) { // kızak: 10 yuvalı; baştakiler mavi halkalı
      x = q.kx - 36; cizgi(c, "M" + (x - 42) + " " + (y - 3) + "H" + (x + 46) + "q10 0 10-10", "#8a4f2a", 4); kare(c, x - 44, y - 14, 88, 8, 4, "#c07a42"); var n = q.a + (q.acik ? q.b : q.adet); for (i = 0; i < Math.max(10, n); i++) { var X = x - 32 + (i % 5) * 16, Y = y - 22 - Math.floor(i / 5) * 16; if (i < n) { top(c, X, Y, 8); if (i < q.a) { c.beginPath(); c.arc(X, Y, 8, 0, 6.300); c.strokeStyle = "#3f8fd6"; c.lineWidth = 1.800; c.stroke(); } } else { c.beginPath(); c.arc(X, Y, 7, 0, 6.300); c.strokeStyle = "rgba(60,90,120,.3)"; c.lineWidth = 1.200; c.stroke(); } } }
    if (q.tip === "kule") q.taban.forEach(function (t, j) { var d = q.acik ? Math.max(0, O.t - q.acT - 0.8 - j * 0.45) : 0; if (!d) { var us = kule(c, t.x, t.y, q.k, t.n, z); if (t.n >= q.k) yazi(c, String(q.k * (j + 1)), t.x, us - 8, 17, "#1d4f7c", "#fff"); return; }
      if (d < 1.400) { for (i = 0; i < q.k; i++) { var vx = 50 + (i * 37) % 60, yy = Math.min(t.y - 8, t.y - 14 - i * (q.k > 5 ? 8 : 18) - 60 * d + 330 * d * d); c.globalAlpha = Math.max(0, 1 - d / 1.400); top(c, t.x + vx * d, yy, 9); } yazi(c, String(q.k * (j + 1)), t.x, t.y - 60 - d * 30, 24, "#e2674f", "#fff"); c.globalAlpha = 1; } });
    if (q.tip === "tasi") { var sonT = q.i ? q.taban[q.i - 1] : null, dik = sonT && O.t - sonT.t < 0.7; q.taban.forEach(function (t, j) { if (!t.n) { kare(c, t.x - 17, y - 5, 34, 7, 3, "rgba(198,227,245,.75)"); return; } var p = Math.min(1, (O.t - t.t) / 0.5); kare(c, t.x - 17, y - 5, 34, 7, 3, "#c6e3f5"); for (i = 0; i < t.n; i++) if (p * t.n > i) top(c, t.x, y - 16 - i * 19, 11); if (p >= 1) yazi(c, String(t.n), t.x, y - 20 - t.n * 19, 17, "#1d4f7c", "#fff"); });
      var hx = dik ? q.px + (sonT.x - 30 - q.px) * Math.sin(Math.min(1, (O.t - sonT.t) / 0.7) * 3.14) : q.px, hy = y - (dik ? Math.abs(Math.sin(z * 12)) * 8 : 0); if (q.kim === "Kirpi") kirpi(c, hx, hy, dik ? 1 : -1, z, 1.2); else hayvan(c, adaNo(), hx, hy, dik ? 1 : -1, dik, z, 1.1); }
    if (q.tip === "kedi" && !q.acik) { var git = q.goruldu ? Math.floor(q.t * (q.b + 0.300)) : 0, kes = q.goruldu ? q.t * (q.b + 0.300) - git : 0; for (i = 0; i < q.a; i++) { var ters = q.a - 1 - i, X2 = q.px + i * 24; if (ters < git) continue; if (ters === git && git < q.b && q.goruldu) X2 += kes * 220; c.globalAlpha = 1; top(c, X2, y - 11, 11); }
      if (q.goruldu && git < q.b && q.t < 1) kedi(c, q.px + (q.a - 1 - git) * 24 + kes * 220 - 26, y, 1, "kos", z); else if (!q.goruldu) kedi(c, q.px + q.a * 24 + 16, y, -1, "otur", z); else kedi(c, q.px + q.a * 24 + 20, y, -1, "uyu", z); }
  }
  // Yol arkadaşı: serçe uçar, kirpi evinde bekler, Pıtpıt kendi tünelinde. Soru sırasında uslu durur; şaka yalnız kapı açılınca.
  function hayvanCiz(c, g, z) {
    var oy = O.oy, x = oy.x + 11, y = oy.y + oy.h, h = HAYVAN[L.b], iz = O.iz[Math.max(0, O.iz.length - 12)] || { x: x - 30, y: y, yon: 1 }, s = O.saka, t = s ? (O.t - s.t) / s.sure : 2;
    if (h === "serce" && !(s && t < 1 && s.ad === "konar")) { var hx = x - oy.yon * 34, hy = y - 44 + Math.sin(z * 3) * 5; O.sx = O.sx === undefined ? hx : O.sx + (hx - O.sx) * 0.060; O.sy = O.sy === undefined ? hy : O.sy + (hy - O.sy) * 0.080; serce(c, O.sx, O.sy, oy.yon, true, z, 0.800); }
    if (h === "yer") { var ix = O.iz.length > 11 ? iz.x : x - 34, yr2 = Math.abs(oy.vx) > 15; if (adaNo() === 4) { O.sx = O.sx === undefined ? x - 34 : O.sx + (x - oy.yon * 36 - O.sx) * 0.06; hayvan(c, 4, O.sx, y - 20, oy.yon, true, z, 0.8); } else if (!(s && t < 1 && s.kim)) hayvan(c, adaNo(), ix, iz.y, iz.yon, yr2, z, 0.85); }
    if (h === "kirpi" && !L.gorev.some(function (q) { return q.tip === "tasi"; })) L.sahne.forEach(function (q) { if (q.tip === "ev") { var X = (q.c0 + 6) * T; kirpi(c, X, L.g[q.c0 + 6].indexOf("#") * T, x < X ? -1 : 1, z, 1.200); if (Math.abs(x - X) < 110) { kare(c, X - 46, 5.700 * T, 92, 24, 10, "#fff"); yazi(c, "Hoş geldin!", X, 5.700 * T + 12.500, 13, "#3b2a1c"); } } });
    if (!s || t >= 1) return; var zem = s.y;
    if (s.ad === "konar") { serce(c, x, oy.y - 8, oy.yon, t < 0.120 || t > 0.900, z, 0.900); if (t > 0.300 && t < 0.800) yazi(c, "♪", x + 20, oy.y - 34 - Math.sin(z * 6) * 4, 16, "#e2674f", "#fff"); }
    if (s.ad === "takla") { var tx = s.x - 30 + t * 130, ty = zem - Math.abs(Math.sin(t * 9.4)) * 40; c.save(); c.translate(tx, ty - 12); c.rotate(t * 18.8); hayvan(c, adaNo(), 0, 12, 1, true, z, 0.9); c.restore(); }
    if (s.ad === "basa") { hayvan(c, adaNo(), x, oy.y - 8 - Math.abs(Math.sin(z * 5)) * 3, oy.yon, false, z, 0.8); yazi(c, "♪", x + 22, oy.y - 40 - Math.sin(z * 6) * 4, 16, "#e2674f", "#fff"); }
    if (s.ad === "sapka") { kedi(c, x, oy.y - 9, oy.yon, "uyu", z, 0.900); }
    if (s.ad === "atki") { O.don = t < 0.450 ? t / 0.450 : 0; kedi(c, s.x - 40 - t * 40, zem, t < 0.450 ? 1 : -1, t < 0.450 ? "otur" : "kos", z); }
    if (s.ad === "bocek") { var bx = s.x + 30 + t * 260; bocek(c, bx + 34, zem - 46 + Math.sin(z * 7) * 12, z); kedi(c, bx - 20, zem - Math.abs(Math.sin(z * 8)) * 16, 1, "kos", z); }
    if (s.ad === "fare") { var fx = s.x - 60 + t * 420; fare(c, fx + 62, zem, 1, z, t > 0.500); kedi(c, fx, zem, 1, "kos", z); }
    if (s.ad === "yumak") { var yx = s.x + t * 260, yr = 8 + t * 20; top(c, yx + 24, zem - yr, yr); kedi(c, yx - 8, zem, 1, "kos", z); }
  }

  // ==== Ada renkleri, nesneler ve öbür hayvanlar ====
  var ADA = [
    { ad: "Kuş Adası", im: "🐦", gok: ["#8ed3f4", "#fff6df"], dag: ["#c3e8c6", "#9ed8a0"], su: "#56b4dc", yer: ["#a9754a", "#6cc56f"], tun: ["#4a3a4f", "#33273a", "#5c4660", "#8b6f8f"], son: "Bütün serçeler yuvasında!", yol: "Kuş sürüsüyle Orman Adası'na!" },
    { ad: "Orman Adası", im: "🌲", gok: ["#a8dfc4", "#fdf6d8"], dag: ["#8fcba0", "#62ad7c"], su: "#4aa3b5", yer: ["#7c5638", "#4fa65a"], tun: ["#3f4a36", "#2b3526", "#564a34", "#7d8f55"], son: "Sincapların kışlığı hazır!", yol: "Yaprak sandalla Deniz Adası'na!" },
    { ad: "Deniz Adası", im: "🌊", gok: ["#6fc6ee", "#e9fbff"], dag: ["#a7e0ea", "#7bcbdc"], su: "#2f8fc4", yer: ["#e0bd80", "#f7e3ae"], tun: ["#1f6f9f", "#14507a", "#2a6b8f", "#8fd6e8"], son: "Mercan bahçesi ışıl ışıl!", yol: "Balonla Çarşı Adası'na!" },
    { ad: "Çarşı Adası", im: "🏮", gok: ["#f7b98a", "#fff0cf"], dag: ["#eac08f", "#d99f78"], su: "#5a9ec0", yer: ["#9c6b52", "#d9a877"], tun: ["#5a3340", "#3f2230", "#6e4450", "#c98a78"], son: "Fener alayı başladı!", yol: "Roketle Uzay Adası'na!" },
    { ad: "Uzay Adası", im: "🚀", gok: ["#141b45", "#4b3f86"], dag: ["#35397a", "#2a2d63"], su: "#10153a", yer: ["#5a5f8c", "#b9bfe6"], tun: ["#26304f", "#161d38", "#3c486e", "#8fb0e0"], gece: 1, son: "Gözlemevi uyandı!", yol: "" }
  ];
  function adaNo() { return Math.floor(O ? O.b / 6 : 0); }
  function serit(c, x, y, r, tur) { // toplanan nesneler
    if (tur === 1) { el(c, x, y, r * 0.8, r, "#8a5a32"); for (var i = -1; i < 2; i++) cizgi(c, "M" + (x - r * 0.65) + " " + (y + i * r * 0.5) + "q" + r * 0.65 + " " + r * 0.45 + " " + r * 1.3 + " 0", "#c08a52", r * 0.16); cizgi(c, "M" + x + " " + (y - r) + "v-" + r * 0.35, "#4f8f4a", r * 0.22); return; }
    if (tur === 2) { c.beginPath(); for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.55 : r * 1.1; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.lineJoin = "round"; c.fillStyle = c.strokeStyle = "#ff8f6b"; c.lineWidth = r * 0.3; c.stroke(); c.fill(); el(c, x - r * 0.2, y - r * 0.05, r * 0.11, r * 0.14, "#5a2316"); el(c, x + r * 0.2, y - r * 0.05, r * 0.11, r * 0.14, "#5a2316"); return; }
    if (tur === 3) { el(c, x, y, r, r, "#e07a1c"); el(c, x - r * 0.1, y - r * 0.1, r * 0.86, r * 0.86, "#ff9f3a"); el(c, x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.17, "rgba(255,255,255,.6)"); el(c, x + r * 0.3, y - r * 0.95, r * 0.38, r * 0.18, "#4caf62"); return; }
    c.beginPath(); [[0, -1.05], [0.9, -0.4], [0.75, 0.65], [0, 1], [-0.75, 0.65], [-0.9, -0.4]].forEach(function (p) { c.lineTo(x + p[0] * r, y + p[1] * r); }); c.closePath(); c.fillStyle = "#b9a6ff"; c.fill(); dolu(c, "M" + x + " " + (y - r * 1.05) + "L" + (x + r * 0.9) + " " + (y - r * 0.4) + "L" + x + " " + (y - r * 0.1) + "L" + (x - r * 0.9) + " " + (y - r * 0.4) + "Z", "#e4dbff"); dolu(c, "M" + x + " " + (y - r * 0.1) + "L" + (x + r * 0.9) + " " + (y - r * 0.4) + "L" + (x + r * 0.75) + " " + (y + r * 0.65) + "L" + x + " " + (y + r) + "Z", "#8f78e6");
  }
  function yengec(c, x, y, yon, kos, z, k) { var s = kos ? Math.sin(z * 20) * 3 : 0, i; c.save(); c.translate(x, y); c.scale(k || 1, k || 1); for (i = 0; i < 3; i++) { cizgi(c, "M" + (-8 - i * 2) + " -6L" + (-15 - i * 2) + " " + (-1 + (i % 2 ? s : -s) * 0.4), "#c9402f", 2.6); cizgi(c, "M" + (8 + i * 2) + " -6L" + (15 + i * 2) + " " + (-1 + (i % 2 ? -s : s) * 0.4), "#c9402f", 2.6); } [-1, 1].forEach(function (a) { cizgi(c, "M" + a * 12 + " -11Q" + a * 21 + " -12 " + a * 20 + " -19", "#c9402f", 3); c.beginPath(); c.arc(a * 20, -23 + Math.sin(z * 5 + a) * 1.5, 6, a > 0 ? -0.9 : -1.4, a > 0 ? 4.5 : 4); c.lineTo(a * 20, -23); c.fillStyle = "#f0614a"; c.fill(); cizgi(c, "M" + a * 5 + " -15v-7", "#c9402f", 2); el(c, a * 5, -24, 3.6, 3.8, "#fff"); el(c, a * 5 + yon, -24, 1.7, 2.1, "#2b1d12"); }); el(c, 0, -10, 15, 9.5, "#f0614a"); el(c, 0, -7, 9, 5, "#ffc2a6"); cizgi(c, "M-4-9q4 4 8 0", "#8a2a1c", 1.5); c.restore(); }
  function salyangoz(c, x, y, yon, kos, z, k) { var s = kos ? Math.sin(z * 9) * 2 : 0; c.save(); c.translate(x, y); c.scale((yon < 0 ? -1 : 1) * (k || 1), k || 1); cizgi(c, "M" + (-18 - s) + " -2H12Q21-3 20-14", "#f2c48d", 8); el(c, 20, -17, 6.5, 6.5, "#f2c48d"); cizgi(c, "M18-22l-2-8M22-22l3-8", "#d79f63", 2); el(c, 16, -30, 2.4, 2.4, "#2b1d12"); el(c, 25, -30, 2.4, 2.4, "#2b1d12"); cizgi(c, "M20-14q2 1.500 4 0", "#7a4b2c", 1.2); el(c, -3, -17, 14, 14, "#c0533c"); el(c, -3, -17, 10.5, 10.5, "#fff6dd"); cizgi(c, "M-3-17v-7M-3-17l" + (Math.cos(z) * 6).toFixed(1) + " " + (Math.sin(z) * 6).toFixed(1), "#3b2a1c", 1.8); cizgi(c, "M-17-17h-5M-22-20v6", "#d9a441", 2.4); c.restore(); }
  function robot(c, x, y, yon, kos, z, k) { c.save(); c.translate(x, y - 4 + Math.sin(z * 4) * 2); c.scale((yon < 0 ? -1 : 1) * (k || 1), k || 1); dolu(c, "M-6-4L0 " + (4 + Math.sin(z * 30) * 2) + "L6-4Z", "#7fe3ff"); kare(c, -11, -19, 22, 16, 7, "#8fd6c4"); kare(c, -13, -35, 26, 18, 8, "#c9f2e6"); kare(c, -9, -32, 19, 11, 5, "#17334a"); el(c, -3, -27, 2, 2.6, "#9dffd8"); el(c, 5, -27, 2, 2.6, "#9dffd8"); cizgi(c, "M0-35v-6", "#6fb3a2", 2); el(c, 0, -43, 3, 3, Math.sin(z * 5) > 0 ? "#ffd23f" : "#ff8fb0"); el(c, 0, -11, 3.5, 3.5, "#ff8fb0"); cizgi(c, "M-11-13l-5 " + (4 + Math.sin(z * 6) * 3) + "M11-13l5 " + (4 - Math.sin(z * 6) * 3), "#6fb3a2", 3); c.restore(); }
  // Ada hayvanı: 0 serçe, 1 kedi, 2 yengeç, 3 salyangoz, 4 robot; npc 1 kirpi
  function hayvan(c, a, x, y, yon, kos, z, k) { if (a === 0) serce(c, x, y, yon, kos, z, k); else if (a === 1) kedi(c, x, y, yon, kos ? "kos" : "otur", z, k); else [yengec, salyangoz, robot][a - 2](c, x, y, yon, kos, z, k); }
  function saatC(c, x, y, r, h, m) { el(c, x, y, r + 4, r + 4, "#7c3f2a"); el(c, x, y, r, r, "#fffdf2"); for (var i = 1; i < 13; i++) yazi(c, String(i), x + Math.sin(i * 0.5236) * r * 0.78, y - Math.cos(i * 0.5236) * r * 0.78, r * 0.25, "#3b2a1c"); var a = (h % 12 + m / 60) * 0.5236, b = m * 0.10472; cizgi(c, "M" + x + " " + y + "L" + (x + Math.sin(a) * r * 0.42) + " " + (y - Math.cos(a) * r * 0.42), "#e2383f", r * 0.11); cizgi(c, "M" + x + " " + y + "L" + (x + Math.sin(b) * r * 0.66) + " " + (y - Math.cos(b) * r * 0.66), "#1d4f7c", r * 0.07); el(c, x, y, r * 0.08, r * 0.08, "#1d2433"); }
  function para(c, x, y, n) { var b = n >= 50 ? "#c98be0" : n >= 20 ? "#7fc98f" : n >= 10 ? "#f0a860" : "#8fc0ea"; kare(c, x - 19, y - 12, 38, 24, 5, "#fff"); kare(c, x - 17, y - 10, 34, 20, 4, b); el(c, x, y, 9, 9, "rgba(255,255,255,.75)"); yazi(c, String(n), x, y + 0.5, 13, "#1d2433"); }
  function kum(c, x, y, n) { kare(c, x - 10, y - 14, 20, 4, 2, "#7c3f2a"); kare(c, x - 10, y + 10, 20, 4, 2, "#7c3f2a"); dolu(c, "M" + (x - 8) + " " + (y - 10) + "h16l-7 10 7 10h-16l7-10z", "#dff3ff"); dolu(c, "M" + (x - 6) + " " + (y + 10) + "h12l-6-7z", "#f0b23d"); yazi(c, n + " dk", x, y - 24, 13, "#1d2433", "#fff"); }
  // Görev nesnesi: para, kum saati, paket ya da tek nesne
  function esyaN(c, e, Y) { if (e.g.para) para(c, e.x, Y, e.k); else if (e.g.saat) kum(c, e.x, Y, e.k); else if (e.k > 1) demet(c, e.x, Y, e.k); else top(c, e.x, Y, 12); }

  function yeniGorev(c, q, g, z) { // paylaştırma, soru, sayı taşları, büyük sayılı kızak
    var i, y = q.hh * T, akt = q === g && q.goruldu, a = adaNo();
    if (q.tip === "paylas") q.taban.forEach(function (t) { dolu(c, "M" + (t.x - 24) + " " + (y - 20) + "h48l-7 20h-34z", "#3f8fd6"); cizgi(c, "M" + (t.x - 24) + " " + (y - 20) + "h48l-7 20h-34z", "#1d4f7c", 3); for (i = 0; i < t.n; i++) top(c, t.x - 15 + (i % 4) * 10, y - 27 - Math.floor(i / 4) * 10, 6.5); if (t.n) yazi(c, String(t.n), t.x, y - 9, 15, "#fff", "#1d4f7c"); });
    if (q.tip === "soru") { if (a === 1 && /Kirpi/.test(q.kart)) kirpi(c, q.px, y, -1, z, 1.15); else if (!(a === 1 && HAYVAN[O.b] === "kedi" && !akt)) hayvan(c, a, q.px, y, -1, false, z, 1.05); if (!q.acik) { kare(c, q.px - 15, y - 76, 30, 25, 9, "#fff"); yazi(c, "?", q.px, y - 63, 18, "#d8563f"); } }
    if (q.tip === "buz") q.taslar.forEach(function (t) { var X = t.c * T, Y = t.r * T; if (t.kirik) return; kare(c, X + 2, Y, 2 * T - 4, 26, 8, t.basti ? "#8fe3b0" : a > 3 ? "#dcd6ff" : "#eef3f6"); c.strokeStyle = t.basti ? "#2e9d5b" : "#8a9aa8"; c.lineWidth = 2; c.stroke(); yazi(c, String(t.n), X + T, Y + 14, 18, "#12304a"); });
    if (q.tip === "topla" && (q.buyuk || q.para || q.saat)) { var x = q.kx - 34, v = q.a + (q.acik ? q.b : q.adet); if (q.saat) { saatC(c, x, y - 52, 36, q.saat, v); cizgi(c, "M" + x + " " + (y - 12) + "v10", "#7c3f2a", 6); return; } kare(c, x - 44, y - 62, 88, 44, 10, "#fffaf0"); c.strokeStyle = "#8a4f2a"; c.lineWidth = 3; c.stroke(); yazi(c, v + (q.para ? " ₺" : ""), x, y - 39, 25, "#3b2a1c"); cizgi(c, "M" + (x - 30) + " " + (y - 18) + "v14M" + (x + 30) + " " + (y - 18) + "v14", "#8a4f2a", 4); }
  }
  // Ada dekoru: n 0 ağaç boyu, 1 küçük süs
  function dekorA(c, a, x, y, n) {
    if (a === 1) { if (n) { cizgi(c, "M" + x + " " + y + "v-9", "#f2e6cf", 6); el(c, x, y - 11, 11, 7, "#e2483f"); el(c, x - 4, y - 13, 2, 1.6, "#fff"); el(c, x + 4, y - 11, 2, 1.6, "#fff"); } else { kare(c, x - 5, y - 26, 10, 26, 3, "#7a5233"); [0, 1, 2].forEach(function (i) { dolu(c, "M" + (x - 30 + i * 6) + " " + (y - 18 - i * 22) + "L" + x + " " + (y - 58 - i * 21) + "L" + (x + 30 - i * 6) + " " + (y - 18 - i * 22) + "Z", ["#2f7d53", "#379160", "#42a56f"][i]); }); } }
    if (a === 2) { if (n) { c.beginPath(); c.arc(x, y, 9, Math.PI, 0); c.fillStyle = "#ffc2b0"; c.fill(); cizgi(c, "M" + x + " " + y + "v-8M" + x + " " + y + "l-5-6M" + x + " " + y + "l5-6", "#e0897a", 1.3); } else { cizgi(c, "M" + x + " " + y + "q-8-34 4-62", "#a97142", 8); [-2, -1, 0, 1, 2].forEach(function (i) { cizgi(c, "M" + (x + 4) + " " + (y - 62) + "q" + i * 14 + " -12 " + i * 20 + " " + (4 + Math.abs(i) * 5), "#3f9a55", 6); }); } }
    if (a === 3) { if (n) { cizgi(c, "M" + x + " " + y + "v-44", "#5a3340", 4); kare(c, x - 9, y - 62, 18, 22, 8, "#e8563f"); el(c, x, y - 51, 5, 7, "#ffe27a"); } else { kare(c, x - 30, y - 30, 60, 30, 3, "#b9774a"); [0, 1, 2, 3].forEach(function (i) { kare(c, x - 34 + i * 17, y - 62, 17, 18, 4, i % 2 ? "#fff" : "#e2674f"); }); cizgi(c, "M" + (x - 30) + " " + (y - 46) + "v18M" + (x + 30) + " " + (y - 46) + "v18", "#7c4a22", 4); [-16, 0, 16].forEach(function (d) { serit(c, x + d, y - 36, 7, 3); }); } }
    if (a === 4) { if (n) { el(c, x, y + 1, 16, 5, "#484d78"); el(c, x, y - 1, 10, 3, "#353a62"); } else { cizgi(c, "M" + x + " " + y + "v-30", "#8f78e6", 6); el(c, x, y - 40, 17, 15, "#b9a6ff"); el(c, x - 5, y - 44, 4, 4, "#e4dbff"); el(c, x + 6, y - 36, 3, 3, "#e4dbff"); } }
  }

  // ---- Kayıt, ses, okuma ----
  var K; try { K = JSON.parse(localStorage.getItem("kk-kus-adasi")) || {}; } catch (e) { K = {}; }
  K.bit = K.bit || {}; K.y = K.y || 0; K.al = K.al || []; K.giy = K.giy || []; if (K.ses === undefined) K.ses = true; K.tur = K.tur || 1;
  function yaz() { try { localStorage.setItem("kk-kus-adasi", JSON.stringify(K)); } catch (e) {} }
  var A = null; try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  function ton(f, b, s, v, son) { var o = A.createOscillator(), g = A.createGain(), t = A.currentTime + b; o.type = "triangle"; o.frequency.setValueAtTime(f, t); if (son) o.frequency.exponentialRampToValueAtTime(son, t + s); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.15, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + s); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + s + 0.05); }
  var PEN = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
  function sira(l, d, s) { l.forEach(function (f, i) { ton(f, i * d, s, 0.17); }); }
  var SES = { zipla: function () { ton(300, 0, 0.13, 0.08, 560); }, yay: function () { ton(220, 0, 0.3, 0.16, 900); }, yildiz: function () { sira([1319, 1760], 0.06, 0.14); }, al: function (n) { ton(PEN[Math.min(9, n)], 0, 0.2, 0.2); }, hop: function () { sira([523, 784, 1047], 0.07, 0.22); }, su: function () { ton(520, 0, 0.3, 0.12, 160); }, tok: function () { ton(170, 0, 0.1, 0.14); }, yanlis: function () { sira([330, 294], 0.14, 0.2); }, kapi: function () { sira([392, 523, 659, 784], 0.08, 0.25); }, bitis: function () { sira([523, 659, 784, 1047, 784, 1047], 0.12, 0.3); }, gum: function () { ton(130, 0, 0.35, 0.3, 50); }, miyav: function () { ton(620, 0, 0.16, 0.14, 980); ton(980, 0.15, 0.32, 0.14, 520); }, cik: function () { sira([2100, 2500, 2100], 0.09, 0.08); } };
  function cal(ad, n) { if (!K.ses) return; try { if (!A) A = new (window.AudioContext || window.webkitAudioContext)(); if (A.state === "suspended") A.resume(); SES[ad](n || 0); } catch (e) {} }
  function oku(t) { try { var s = window.speechSynthesis; if (!s) return; s.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g, " ").replace(/−/g, " eksi ").replace(/\+/g, " artı ").replace(/=/g, " eşittir ")); u.lang = "tr-TR"; u.rate = 0.9; var v = s.getVoices().filter(function (q) { return /^tr/i.test(q.lang); })[0]; if (v) u.voice = v; s.speak(u); } catch (e) {} }

  // ---- Dükkân ----
  var ESYA = [
    { k: "bere", ad: "Yeşil bere", f: 6, t: "giy", yer: "bas" }, { k: "atki", ad: "Çizgili atkı", f: 9, t: "giy" }, { k: "cizme", ad: "Işıklı çizme", f: 14, t: "giy", yer: "ayak" }, { k: "paten", ad: "Buz pateni", f: 20, t: "giy", yer: "ayak", not: "Görev dışında kaydırır!" },
    { k: "hali", ad: "Yuvarlak halı", f: 6, t: "ev" }, { k: "minder", ad: "Kedi minderi", f: 8, t: "ev", not: "Pıtpıt ziyarete gelir!" }, { k: "lamba", ad: "Yıldız lamba", f: 10, t: "ev" }, { k: "cicek", ad: "Ayçiçeği", f: 7, t: "ev" },
    { k: "canta", ad: "Balık çanta", f: 16, t: "giy" }, { k: "pelerin", ad: "Mor pelerin", f: 24, t: "giy" }, { k: "tac", ad: "Altın taç", f: 30, t: "giy", yer: "bas" }, { k: "kask", ad: "Uzay başlığı", f: 36, t: "giy", yer: "bas" },
    { k: "akvaryum", ad: "Akvaryum", f: 18, t: "ev" }, { k: "teleskop", ad: "Teleskop", f: 28, t: "ev" }
  ];
  function esyaC(c, k, x, y, z) {
    if (k === "hali") { el(c, x, y, 74, 13, "#d8563f"); el(c, x, y, 58, 10, "#ffe2a8"); el(c, x, y, 40, 7, "#3f8fd6"); }
    if (k === "akvaryum") { kare(c, x - 24, y - 12, 48, 12, 3, "#8a5a32"); kare(c, x - 22, y - 48, 44, 36, 6, "#9fdcf2"); [["#ff8f6b", -6, 0], ["#ffc24a", 6, 1.6]].forEach(function (b) { var X = x + b[1] + Math.sin(z + b[2]) * 9, Y = y - 32 + b[2] * 5; el(c, X, Y, 6, 3.6, b[0]); dolu(c, "M" + (X - 5) + " " + Y + "l-5-4v8z", b[0]); }); cizgi(c, "M" + (x - 14) + " " + (y - 13) + "q-4-8 0-14M" + (x + 15) + " " + (y - 13) + "q4-9 0-17", "#3f9a55", 2.5); }
    if (k === "teleskop") { cizgi(c, "M" + x + " " + (y - 36) + "L" + (x - 15) + " " + y + "M" + x + " " + (y - 36) + "L" + (x + 15) + " " + y + "M" + x + " " + (y - 36) + "V" + y, "#7c4a22", 3.5); cizgi(c, "M" + (x - 18) + " " + (y - 28) + "L" + (x + 20) + " " + (y - 52), "#3f8fd6", 12); cizgi(c, "M" + (x + 16) + " " + (y - 50) + "l7-4", "#ffcf3f", 15); }
    if (k === "minder") { el(c, x, y, 30, 9, "#7a52c0"); el(c, x, y - 4, 27, 7, "#a98be0"); el(c, x, y - 4, 18, 4, "#c9b5f0"); }
    if (k === "lamba") { kare(c, x - 2, y - 74, 4, 74, 2, "#8a5a32"); el(c, x, y, 14, 4, "#8a5a32"); el(c, x, y - 82, 34, 34, "rgba(255,220,110," + (0.25 + Math.sin(z * 2) * 0.06) + ")"); yildizC(c, x, y - 82, 17); }
    if (k === "cicek") { cizgi(c, "M" + x + " " + (y - 16) + "v-34", "#3f9a55", 4); el(c, x + 9, y - 32, 9, 4, "#4caf62"); for (var i = 0; i < 10; i++) el(c, x + Math.cos(i * 0.628) * 12, y - 56 + Math.sin(i * 0.628) * 12, 5, 5, "#ffc72e"); el(c, x, y - 56, 9, 9, "#7c4a22"); dolu(c, "M" + (x - 14) + " " + (y - 20) + "h28l-4 20h-20z", "#c8643c"); }
  }
  function esyaResim(k) { var t = document.createElement("canvas"), c = t.getContext("2d"), es = K.giy; t.width = t.height = 168; c.scale(2, 2); if (k === "hali" || k === "minder") { c.translate(42, 50); c.scale(k === "hali" ? 0.5 : 1.1, k === "hali" ? 0.9 : 1.1); esyaC(c, k, 0, 0, 1); } else if (k === "lamba" || k === "cicek" || k === "akvaryum" || k === "teleskop") { c.translate(42, 78); c.scale(0.72, 0.72); esyaC(c, k, 0, 0, 1); } else { K.giy = [k]; c.translate(40, 76); c.scale(1.45, 1.45); kuzey(c, 0, 0, 1, false, false, false, 1, 0); K.giy = es; } return t.toDataURL(); }

  // ---- Sayfalar ----
  var evT = null, evC = null, ekran = "ev";
  function kavanoz(n) { var d = Math.min(1, n / 40), s = "", i; for (i = 0; i < Math.min(18, n); i++) s += '<text x="' + (8 + (i % 4) * 6 + (Math.floor(i / 4) % 2) * 2) + '" y="' + (45 - Math.floor(i / 4) * 7) + '" font-size="9">⭐</text>'; return '<svg viewBox="0 0 46 54" width="40" height="47" aria-hidden="true"><rect x="6" y="9" width="34" height="42" rx="8" fill="#dff3ff" stroke="#7db4d6" stroke-width="2"/>' + s + '<rect x="9" y="3" width="28" height="7" rx="3" fill="#c98f55"/></svg>'; }
  function ust(ek) { return '<div class="ka-ust"><span class="ka-kav" title="Yıldız kavanozu">' + kavanoz(K.y) + "<b>" + K.y + "</b></span>" + (ek || "") + '<span class="ka-bos"></span><button data-is="ses" aria-label="Ses">' + (K.ses ? "🔊" : "🔇") + '</button><button data-is="tam" aria-label="Tam ekran">⛶</button></div>'; }
  function koy(h) { tv = null; kok.innerHTML = h; }
  function ev() {
    ekran = "ev"; L = null; koy(ust() + '<div class="ka-sahne"><canvas class="ka-ev" aria-label="Kuzey\'in evi"></canvas><div class="ka-evad">🏠 Kuzey\'in Evi</div></div><div class="ka-alt"><button class="ana" data-is="harita">🗺️ Yola çık</button><button data-is="dukkan">🛍️ Dükkân</button></div>');
    evT = kq(".ka-ev"); evC = evT.getContext("2d"); evBoy(); evT.onclick = function () { if (K.al.indexOf("minder") >= 0) { cal("miyav"); evM = performance.now(); } else cal("cik"); };
  }
  var evM = 0;
  function evBoy() { if (!evT) return; var p = evT.parentNode, w = p.clientWidth || 340, h = kok.classList.contains("tam") ? p.clientHeight : Math.round(Math.min(430, w * 0.78)); DPR = Math.min(2, window.devicePixelRatio || 1); evT.width = w * DPR; evT.height = h * DPR; evT.style.width = w + "px"; evT.style.height = h + "px"; }
  function evCiz() {
    var c = evC, h = evT.height, s = h / 260, w = evT.width / s, z = performance.now() / 1000, v = function (k) { return K.al.indexOf(k) >= 0; }, o = w / 2; c.setTransform(s, 0, 0, s, 0, 0); oda(c, 0, 0, w, 260, z, true);
    if (v("hali")) esyaC(c, "hali", o, 240, z); if (v("lamba")) esyaC(c, "lamba", w - 26, 226, z); if (v("cicek")) esyaC(c, "cicek", 18, 224, z); if (v("akvaryum")) esyaC(c, "akvaryum", Math.min(w - 74, 288), 222, z); if (v("teleskop")) esyaC(c, "teleskop", w > 400 ? w - 130 : 176, 224, z);
    var d = (performance.now() - evM) / 1000; c.save(); c.translate(o - 8, 244); c.scale(1.9, 1.9); kuzey(c, 0, 0, 1, false, d < 1.5, false, z, 0); c.restore();
    if (v("minder")) { esyaC(c, "minder", o + 88, 246, z); kedi(c, o + 88, 242 - (d < 0.9 ? Math.abs(Math.sin(d * 7)) * 22 : 0), -1, d < 4 ? "otur" : "uyu", z, 1.35); if (d < 1.6) { kare(c, o + 66, 168, 50, 22, 9, "#fff"); yazi(c, d < 1.6 ? "Miyav!" : "", o + 91, 179.5, 12, "#3b2a1c"); } }
  }
  var bakAda = 0, KONUM = [[70, 300], [205, 284], [286, 222], [176, 196], [72, 138], [190, 74]];
  function bitti(a) { for (var i = 0; i < 6; i++) if (!K.bit[a * 6 + i]) return false; return true; }
  function acikAda(a) { return a === 0 || K.hep || K.tur > 1 || bitti(a - 1) || K.bit[a * 6]; }
  function harita(a) {
    ekran = "harita"; L = null; if (a === undefined) { for (a = 0; a < 4 && bitti(a); a++); if (K.tur > 1 && bitti(4)) a = 4; } bakAda = a; var n = 0, i, h = "", T_ = ADA[a], ac = acikAda(a), son = 0; for (i = 0; i < 6; i++) if (K.bit[a * 6 + i]) { n++; son = Math.min(5, i + 1); }
    for (i = 0; i < 6; i++) { var b = a * 6 + i, q = ac && (i === 0 || K.bit[b - 1] || K.bit[b] || K.hep), p = KONUM[i]; h += '<g ' + (q ? 'data-bolum="' + b + '" tabindex="0" role="button" class="ka-dur"' : 'class="ka-kilit"') + ' aria-label="' + BOLUM[b].ad + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="25" fill="' + (K.bit[b] ? "#8fe3b0" : q ? "#ffd75e" : "#d8dfe4") + '" stroke="#fff" stroke-width="4"/><text x="' + p[0] + '" y="' + (p[1] + 8) + '" font-size="23" text-anchor="middle">' + (q ? BOLUM[b].im : "🔒") + '</text><text x="' + p[0] + '" y="' + (p[1] + 42) + '" font-size="13.500" font-weight="800" text-anchor="middle" fill="#173a2a" stroke="#fffdf2" stroke-width="3.500" paint-order="stroke">' + BOLUM[b].ad + "</text></g>"; }
    var SU = ["#8fd6f2", "#7cc9d6", "#5bb6e2", "#8cc6dc", "#232a5c"][a], YE = ["#a6dca0", "#7fc48a", "#f4dfa4", "#efc493", "#a3a6d8"][a], KI = ["#f4e3b2", "#d9c892", "#fff3cf", "#d99f78", "#7377b0"][a], SS = [["🌳", "🌼"], ["🌲", "🍄"], ["🌴", "🐚"], ["🏮", "🎏"], ["🪨", "✨"]][a];
    koy(ust('<button data-is="ev">🏠 Ev</button>') + '<div class="ka-ada"><button data-ada="' + (a - 1) + '"' + (a ? "" : " disabled") + ' aria-label="Önceki ada">◀</button><b>' + T_.im + " " + T_.ad + "<small>" + (K.tur > 1 ? "🌙 2. tur · " : "") + n + '/6 bölüm</small></b><button data-ada="' + (a + 1) + '"' + (a < 4 ? "" : " disabled") + ' aria-label="Sonraki ada">▶</button></div><div class="ka-harita"><svg viewBox="0 0 360 356" role="group" aria-label="' + T_.ad + ' haritası"><rect width="360" height="356" fill="' + SU + '"/><path d="M28 322Q-6 240 26 158Q20 60 130 34Q252 4 320 92Q358 190 334 274Q300 350 180 346Q70 356 28 322Z" fill="' + KI + '"/><path d="M42 306Q14 236 42 164Q40 76 136 50Q246 24 304 104Q340 190 318 262Q284 330 180 328Q84 338 42 306Z" fill="' + YE + '"/><path d="M' + KONUM.map(function (p) { return p.join(" "); }).join("L") + '" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 15"/><text x="96" y="232" font-size="26">' + SS[0] + '</text><text x="262" y="140" font-size="26">' + SS[0] + '</text><text x="116" y="96" font-size="22">' + SS[1] + '</text><text x="250" y="316" font-size="20">' + SS[1] + "</text>" + h + (ac ? '<text x="' + (KONUM[son][0] + 24) + '" y="' + (KONUM[son][1] - 12) + '" font-size="28" class="ka-pen">🐧</text>' : "") + "</svg></div>" + (ac ? "" : '<p class="ka-ip">🔒 Önce ' + ADA[a - 1].ad + '\'nı bitir.</p><div class="ka-alt"><button data-is="hepsi">👨‍👩‍👦 Veli: bütün adaları aç</button></div>'));
  }
  // ---- Yolculuk: ada bitince öbür adaya; son adada geçit töreni ----
  var YL = null;
  function yolculuk(a) { ekran = "yol"; L = null; YL = { a: a, t: performance.now(), p: [] }; koy('<div class="ka-sahne"><canvas class="ka-tv" aria-label="Yolculuk"></canvas><div class="ka-evad">' + (a < 4 ? ADA[a].yol : "🎉 Büyük geçit töreni!") + '</div></div><div class="ka-alt"><button class="ana" data-is="yolson">' + (a < 4 ? "Haydi yeni adaya!" : "🌙 İkinci tur, gece oldu!") + "</button></div>"); tv = kq(".ka-tv"); cx = tv.getContext("2d"); boyutla(); cal("bitis"); }
  function yolCiz() {
    var c = cx, t = (performance.now() - YL.t) / 1000, z = t, a = YL.a, gw = W / SC, gh = H / SC, i, yer = gh - 90, p = Math.min(1, t / 6), e = p * p * (3 - 2 * p); O = O || { b: 0 }; O.b = Math.min(29, a * 6); c.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0); gokCiz(c, gw, gh, gh - 416, e * 260, z);
    function ada(n, x, y) { var q = ADA[n]; el(c, x, y + 16, 92, 24, n > 3 ? "#484d78" : "#e8d29c"); el(c, x, y + 8, 78, 22, q.yer[1]); O.b = n * 6; if (n) { dekorA(c, n, x - 36, y + 4, 0); dekorA(c, n, x + 38, y + 6, 0); dekorA(c, n, x, y + 10, 1); } else { kare(c, x - 34, y - 46, 8, 50, 3, "#8a5a32"); el(c, x - 30, y - 56, 25, 21, "#4caf62"); } O.b = Math.min(29, a * 6); }
    if (a < 4) {
      c.fillStyle = a === 3 ? "#2a2d63" : ADA[a].su; c.fillRect(0, yer + 10, gw, 120); c.fillStyle = "rgba(255,255,255,.35)"; for (i = 0; i < gw / 46 + 1; i++) c.fillRect(i * 46 - (z * 20) % 46, yer + 24 + (i % 3) * 18, 22, 2);
      ada(a, 70 - e * 260, yer); var hx = gw + 220 - e * 300, hy = a === 3 ? yer - 130 : yer; c.globalAlpha = Math.min(1, t / 2); ada(a + 1, hx, hy); c.globalAlpha = 1;
      var x = gw * (0.22 + e * 0.30), hop = e < 1 ? 0 : Math.abs(Math.sin(z * 5)) * 8, y = [yer - 100, yer + 20, yer - 110, yer - 60 - e * 70][a] + Math.sin(z * 2.2) * 6;
      if (a === 0) { for (i = 0; i < 4; i++) { var sx = x - 48 + i * 32, sy = y - 78 - (i % 2) * 16; cizgi(c, "M" + sx + " " + sy + "L" + (x - 12 + i * 8) + " " + y, "#8a5a32", 1.5); serce(c, sx, sy, 1, true, z + i * 0.2, 1); } kare(c, x - 26, y, 52, 20, 8, "#c98f55"); }
      if (a === 1) { dolu(c, "M" + (x - 54) + " " + y + "Q" + x + " " + (y + 34) + " " + (x + 62) + " " + (y - 10) + "Q" + x + " " + (y + 4) + " " + (x - 54) + " " + y + "Z", "#4caf62"); cizgi(c, "M" + (x - 50) + " " + (y + 1) + "Q" + x + " " + (y + 18) + " " + (x + 58) + " " + (y - 8), "#2f7d53", 2.5); kedi(c, x + 28, y + 4, 1, "otur", z, 1); }
      if (a === 2) { el(c, x, y - 92, 46, 52, "#e8563f"); el(c, x, y - 92, 20, 52, "#ffcf5c"); cizgi(c, "M" + (x - 30) + " " + (y - 54) + "L" + (x - 20) + " " + y + "M" + (x + 30) + " " + (y - 54) + "L" + (x + 20) + " " + y, "#7c4a22", 2); yengec(c, x + 10, y - 4, 1, false, z, 0.7); }
      if (a === 3) { dolu(c, "M" + (x - 20) + " " + (y + 24) + "L" + x + " " + (y + 56 + Math.sin(z * 30) * 10) + "L" + (x + 20) + " " + (y + 24) + "Z", "#ffb13d"); dolu(c, "M" + (x - 26) + " " + (y + 26) + "Q" + (x - 32) + " " + (y - 50) + " " + x + " " + (y - 92) + "Q" + (x + 32) + " " + (y - 50) + " " + (x + 26) + " " + (y + 26) + "Z", "#f4f6fb"); dolu(c, "M" + (x - 18) + " " + (y - 62) + "Q" + (x - 9) + " " + (y - 82) + " " + x + " " + (y - 92) + "Q" + (x + 9) + " " + (y - 82) + " " + (x + 18) + " " + (y - 62) + "Z", "#e2483f"); dolu(c, "M" + (x - 26) + " " + (y - 4) + "l-20 34h22zM" + (x + 26) + " " + (y - 4) + "l20 34h-22z", "#e2483f"); el(c, x, y - 28, 20, 20, "#8fd0f2"); }
      kuzey(c, a === 1 ? x - 10 : a === 2 ? x - 10 : x, (a === 3 ? y - 12 : a === 1 ? y + 6 : y + 2) - hop, 1, false, p === 1, false, z, 0); if (a === 0) kare(c, x - 26, y - hop * 0, 52, 20, 8, "#c98f55"); if (a === 2) kare(c, x - 24, y - 8, 48, 24, 6, "#c98f55");
    } else {
      c.fillStyle = "#5a5f8c"; c.fillRect(0, yer + 10, gw, 120); c.fillStyle = "#b9bfe6"; c.fillRect(0, yer + 8, gw, 8);
      var sirada = [function (x, y) { kuzey(c, x, y, 1, true, true, false, z, 0); }, function (x, y) { kedi(c, x, y, 1, "kos", z, 1.1); }, function (x, y) { fare(c, x, y, 1, z, true); }, function (x, y) { kirpi(c, x, y, 1, z, 1); }, function (x, y) { serce(c, x, y - 34, 1, true, z, 1); }, function (x, y) { yengec(c, x, y, 1, true, z, 1); }, function (x, y) { salyangoz(c, x, y, 1, true, z, 1); }, function (x, y) { robot(c, x, y, 1, true, z, 1); }];
      sirada.forEach(function (f, j) { var x = ((z * 46 - j * 56) % (gw + 470) + gw + 470) % (gw + 470) - 30; f(x, yer + 10 - Math.abs(Math.sin(z * 6 + j)) * 6); });
      if (Math.random() < 0.05) { var fx = rnd(30, Math.floor(gw) - 30), fy = rnd(40, 170), rk = rs(["#ffd23f", "#ff8fb0", "#8fe3b0", "#8fc0ff"]); for (i = 0; i < (AZ ? 6 : 22); i++) YL.p.push({ x: fx, y: fy, vx: Math.cos(i * 0.286) * 90, vy: Math.sin(i * 0.286) * 90, t: 1.1, f: rk }); cal("gum"); }
      YL.p = YL.p.filter(function (q) { q.t -= 0.016; q.x += q.vx * 0.016; q.y += q.vy * 0.016; q.vy += 1.2; if (q.t <= 0) return false; c.globalAlpha = Math.min(1, q.t); el(c, q.x, q.y, 2.6, 2.6, q.f); c.globalAlpha = 1; return true; });
    }
  }
  function dukkan() {
    ekran = "dukkan"; L = null; var hd = ESYA.filter(function (e) { return e.k === K.hedef && K.al.indexOf(e.k) < 0; })[0];
    koy(ust('<button data-is="ev">🏠 Ev</button>') + (hd ? '<div class="ka-hedef">🎯 Hedefin: <b>' + hd.ad + "</b>" + (K.y >= hd.f ? " Artık alabilirsin!" : " " + (hd.f - K.y) + " yıldız kaldı.") + "</div>" : '<div class="ka-hedef">🛍️ Yıldızlarınla bir şey seç. Yetmezse hedefin olur.</div>') + '<div class="ka-raf">' + ESYA.map(function (e) {
      var v = K.al.indexOf(e.k) >= 0, g = K.giy.indexOf(e.k) >= 0; return '<button data-esya="' + e.k + '" class="' + (v ? "var" : K.y >= e.f ? "yeter" : "") + '"><img src="' + esyaResim(e.k) + '" alt=""><b>' + e.ad + "</b><small>" + (e.not || "&nbsp;") + "</small><span>" + (v ? e.t === "ev" ? "✓ Evinde" : g ? "✓ Üstünde" : "Giy" : "⭐ " + e.f) + "</span></button>"; }).join("") + "</div>");
  }
  function esyaBas(k) {
    var e = ESYA.filter(function (q) { return q.k === k; })[0], i;
    if (K.al.indexOf(k) < 0) { if (K.y < e.f) { K.hedef = k; cal("tok"); } else { K.y -= e.f; K.al.push(k); cal("hop"); if (e.t === "giy") giy(e); } } else if (e.t === "giy") { i = K.giy.indexOf(k); if (i >= 0) K.giy.splice(i, 1); else giy(e); cal("al", 3); }
    yaz(); dukkan();
  }
  function giy(e) { if (e.yer) K.giy = K.giy.filter(function (k) { return !ESYA.some(function (q) { return q.k === k && q.yer === e.yer; }); }); K.giy.push(e.k); }

  // ---- Bölüm ekranı ----
  var bT = 0, GUL = ["GÜM!", "Kuleler devrildi!"];
  var SAKA_ = [["takla", "basa", "takla"], ["basa", "takla", "basa"]], SAKA = [["konar"], ["konar", "konar", "fare"], ["sapka", "yumak", "atki"], ["", "", "bocek"], ["konar", "konar", "yumak"], ["konar", "fare", "atki"], ["sapka", "bocek", "yumak"], ["yumak", "sapka", "atki"], ["atki", "sapka", "fare"], ["bocek", "yumak", "sapka"], ["sapka", "bocek", "atki"], ["fare", "yumak", "sapka"]];
  function oyna(b) {
    if (window.innerHeight <= 480 && !kok.classList.contains("tam")) { kok.classList.add("tam"); document.documentElement.classList.add("ka-kilitli"); setTimeout(boy, 60); } // yan çevrilmiş telefon
    ekran = "oyun"; paten = K.giy.indexOf("paten") >= 0; basla(b);
    koy('<div class="ka-ust"><button data-is="harita" aria-label="Haritaya dön">✕</button><b class="ka-gor"></b><span class="ka-bos"></span><span class="ka-yil"></span><button data-is="ses" aria-label="Ses">' + (K.ses ? "🔊" : "🔇") + '</button><button data-is="tam" aria-label="Tam ekran">⛶</button></div><div class="ka-sahne"><canvas class="ka-tv" aria-label="Oyun"></canvas><div class="ka-bilgi" role="status" hidden></div><div class="ka-tus"><button data-tus="sol" aria-label="Sol">◀</button><button data-tus="sag" aria-label="Sağ">▶</button><span class="ka-bos"></span><button data-tus="zipla" aria-label="Zıpla">▲</button></div><div class="ka-per" hidden></div></div>');
    tv = kq(".ka-tv"); cx = tv.getContext("2d"); boyutla(); UI.bar(); bilgi("◀ ▶ ile yürü, ▲ ile zıpla!", true);
  }
  function bilgi(m, ok) { var e = kq(".ka-bilgi"); if (!e) return; e.textContent = m; e.className = "ka-bilgi " + (ok ? "iyi" : "dik"); e.hidden = false; clearTimeout(bT); bT = setTimeout(function () { e.hidden = true; }, Math.max(2200, m.length * 75)); }
  function perde(h) { var p = kq(".ka-per"); p.innerHTML = h ? '<div class="ka-kart">' + h + "</div>" : ""; p.hidden = !h; if (h) { var d = p.querySelector("button.ana"); if (d) d.focus({ preventScroll: true }); kq(".ka-bilgi").hidden = true; } }
  function dinle(t) { return '<button class="ka-din" data-oku="' + t.replace(/"/g, "") + '" aria-label="Dinle">🔈</button>'; }
  function topSvg(q, grupla) { // soru resmi: toplamada iki renk, çıkarmada gidenler çizili, kulede kule kule
    var o = "", x = 8, yk = 0, r = 8; if (q.tur === "kule") { var ta = 0, k = q.g[0], r2 = k > 5 ? 5 : 7; q.g.forEach(function (n, j) { for (var i = 0; i < n; i++) { var su = n > 5 ? 2 : 1; o += '<circle cx="' + (x + 8 + (su > 1 ? (i % 2) * 11 : 0)) + '" cy="' + (78 - Math.floor(i / su) * r2 * 2.05) + '" r="' + r2 + '" fill="#fff" stroke="#3f8fd6" stroke-width="1.800"/>'; } if (grupla) o += '<text x="' + (x + 12) + '" y="98" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">' + (ta += n) + "</text>"; x += 40; }); return '<svg class="ka-rs" viewBox="0 0 ' + x + ' 102" style="max-width:' + x * 1.5 + 'px">' + o + "</svg>"; }
    var no = 0, say = 0; q.g.forEach(function (n, j) { for (var i = 0; i < n; i++, no++) { var X = 14 + (no % 10) * 22, Y = 16 + Math.floor(no / 10) * 24, git = q.x && i >= n - q.x; o += '<circle cx="' + X + '" cy="' + Y + '" r="9" fill="' + (git ? "#e3e8ec" : j ? "#ffd9a0" : "#fff") + '" stroke="' + (git ? "#a9b4bd" : j ? "#e0862a" : "#3f8fd6") + '" stroke-width="2"/>'; if (git) o += '<path d="M' + (X - 8) + " " + (Y + 8) + "L" + (X + 8) + " " + (Y - 8) + '" stroke="#d64545" stroke-width="2"/>'; else if (grupla) o += '<text x="' + X + '" y="' + (Y + 4) + '" font-size="10.500" font-weight="800" text-anchor="middle" fill="#1d2433">' + ++say + "</text>"; } });
    return '<svg class="ka-rs" viewBox="0 0 228 ' + (8 + Math.ceil(no / 10) * 24) + '">' + o + "</svg>";
  }
  // Ada sorularının resimleri
  function resim(q, gr) {
    if (q.g) return topSvg(q, gr); var t, c, i; if (q.tur === "yazi" || q.tur === "ustu") return "";
    t = document.createElement("canvas"); c = t.getContext("2d"); function bas(w, h) { t.width = w * 3; t.height = h * 3; c.scale(3, 3); } function son(ad) { return '<img class="ka-rs" style="max-width:' + t.width / 3 * 1.15 + 'px" alt="' + ad + '" src="' + t.toDataURL() + '">'; }
    if (q.tur === "saat") { bas(150, 132); saatC(c, 75, 66, 58, q.saat[0], q.m === "Saat kaç?" || gr ? q.saat[1] : 0); return son("Saat resmi"); }
    if (q.tur === "para") { bas(q.para.length * 46 + 6, 34); q.para.forEach(function (n, j) { para(c, 26 + j * 46, 17, n); }); return son("Paralar"); }
    if (q.tur === "pizza") { bas(130, 120); var n = q.pizza[1], d = 6.2832 / n; el(c, 65, 60, 54, 54, "#c98f55"); for (i = 0; i < n; i++) { c.beginPath(); c.moveTo(65, 60); c.arc(65, 60, 48, -1.5708 + i * d, -1.5708 + (i + 1) * d); c.closePath(); c.fillStyle = i < q.pizza[0] ? "#e8563f" : "#ffe9b8"; c.fill(); c.strokeStyle = "#8a5a32"; c.lineWidth = 2; if (n > 1) c.stroke(); } return son(n + " eş dilimli pizza"); }
    if (q.tur === "merak") { bas(300, 96); [[2, 12], [3, 56]].forEach(function (s) { for (i = 0; i < 12; i++) { var b = 12 / s[0], g = Math.floor(i / b), X = 46 + i * 18 + g * 12; if (i % b === 0) kare(c, X - 10, s[1] - 2, b * 18 + 2, 32, 8, g ? "#f1ead8" : "#ffd75e"); serit(c, X, s[1] + 14, 7, 3); } yazi(c, "1/" + s[0], 17, s[1] + 14, 17, "#1d2433"); }); return son("12 portakal 2 ve 3 eş parçaya ayrılmış"); }
    if (q.tur === "sepet") { var a = q.sepet[0], m = q.sepet[1], k = Math.floor(a / m), ar = a % m, o = adaNo(); bas(m * 58 + (ar ? 24 + ar * 16 : 0) + 8, 62); for (i = 0; i < m; i++) { dolu(c, "M" + (6 + i * 58) + " 38h50l-6 20h-38z", "#c98f55"); for (var j = 0; j < k; j++) (o ? serit : top)(c, 15 + i * 58 + (j % 4) * 11, 32 - Math.floor(j / 4) * 12, 6, o); } for (i = 0; i < ar; i++) (o ? serit : top)(c, m * 58 + 24 + i * 16, 50, 7, o); return son(m + " sepet"); }
    if (q.tur === "blok") { var x = 6, renk = ["#3f8fd6", "#e0862a"]; bas(q.blok.reduce(function (t, n) { return t + Math.floor(n / 100) * 42 + Math.floor(n % 100 / 10) * 11 + (n % 10 ? 24 : 0) + 16; }, 0) + 4, 56); q.blok.forEach(function (n, s) { var f = renk[s], u; for (i = 0; i < Math.floor(n / 100); i++, x += 42) { kare(c, x, 10, 38, 38, 4, f); yazi(c, "100", x + 19, 29, 13, "#fff"); } for (i = 0; i < Math.floor(n % 100 / 10); i++, x += 11) { kare(c, x, 4, 8, 50, 2.5, f); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1; for (u = 1; u < 10; u++) { c.beginPath(); c.moveTo(x, 4 + u * 5); c.lineTo(x + 8, 4 + u * 5); c.stroke(); } } for (i = 0; i < n % 10; i++) el(c, x + 6 + (i % 2) * 11, 49 - Math.floor(i / 2) * 10.5, 4.4, 4.4, f); x += (n % 10 ? 24 : 0) + 16; }); return son("Onluk ve birlikler"); }
    return "";
  }
  function soruAc(g, ip, bitik, on_) { var q = g.sr; perde("<h3>" + q.m + dinle(q.m) + "</h3>" + (on_ ? '<p class="ka-on">✓ ' + on_ + "</p>" : "") + resim(q, !!ip) + '<p class="ka-ipu" role="status">' + (ip ? "💡 " + ip : "") + '</p><div class="ka-sik">' + q.s.map(function (v) { return '<button class="' + (String(v).length > 3 ? "kucuk" : "") + '" data-cev="' + v + '"' + (v === bitik ? " disabled" : "") + ">" + v + "</button>"; }).join("") + "</div>"); }
  UI.ses = cal; UI.bilgi = bilgi;
  UI.parca = function (x, y, f, n) { if (AZ) n = Math.min(n, 2); for (var i = 0; i < n; i++) O.parca.push({ x: x, y: y, vx: rnd(-90, 90), vy: rnd(-170, -30), t: 0.7, r: rnd(2, 4), f: f }); };
  UI.bar = function () { var e = kq(".ka-gor"), g = simdi(), m = BOLUM[O.b].ad; if (!e) return; if (g) m += " · " + (L.gorev.indexOf(g) + 1) + " / " + L.gorev.length; e.textContent = m; kq(".ka-yil").textContent = "⭐ " + O.yildiz; };
  UI.kart = function (g) { if (g.tip === "kedi") cal("miyav"); perde('<p class="ka-kim">' + (g.tip === "tasi" ? (g.kim === "Kirpi" ? "🦔 " : "🦀 ") + g.kim + " yardım istiyor:" : g.tip === "soru" ? "❓" : g.no % 2 ? "💌 Gökten mektup düştü:" : "🎈 Kuş haber getirdi:") + "</p><h3>" + g.kart + dinle(g.kart) + '</h3><button class="ana" data-is="devam">Haydi!</button>'); };
  UI.soru = function (g) { soruAc(g); };
  UI.saka = function (g) { var sl = SAKA[O.b] || (O.b % 7 === 3 ? ["takla", "fare", "basa"] : SAKA_[O.b % 2]), ad = sl[g.no % sl.length], oy = O.oy; if (g.tip === "kule") { bilgi(GUL[g.no % 2] + " Hepsi " + g.n * g.k + "!", true); for (var i = 0; i < g.n; i++) setTimeout(function (n) { cal("gum"); }, 800 + i * 450, i); } else bilgi(g.tip === "buz" ? "Sayı yolunu geçtin!" : / kaç eder\?$/.test(g.sr.m) ? "Doğru! " + g.sr.m.replace(" kaç eder?", " = " + g.sr.d) : "Doğru! Cevap: " + g.sr.d + (g.sr.para || g.sr.ustu ? " lira" : ""), true); if (!ad) return; O.saka = { ad: ad, kim: ad === "takla" || ad === "basa" || (HAYVAN[O.b] === "yer" && adaNo() === 1), t: O.t + (g.tip === "kule" ? 1.9 + g.n * 0.45 : 0.2), x: oy.x + 11, y: oy.y + oy.h, sure: ad === "sapka" ? 5 : ad === "konar" || ad === "basa" ? 3.5 : 2.8 }; cal(ad === "konar" ? "cik" : ad === "takla" || ad === "basa" ? "yay" : "miyav"); };
  UI.bitti = function () {
    var ilk = !K.bit[O.b], k = ilk ? L.gorev.length * 2 + O.yildiz : 1; K.y += k; K.bit[O.b] = 1; yaz(); cal("bitis"); if (window.KK_SAY) window.KK_SAY("olay/bes-ada/bitti-" + (O.b + 1), "Küçük Kuzey: Beş Ada"); var a = adaNo(), tum = ilk && bitti(a);
    perde("<h3>" + (tum ? "🎉 " + ADA[a].ad + " tamam!" : "🏡 Bölüm bitti!") + '</h3><p class="ka-kazan">' + kavanoz(K.y) + " <b>+" + k + " ⭐</b></p>" + (tum ? "<p>" + ADA[a].son + " Çok iyi yardım ettin.</p>" : ilk ? "" : "<p>Bu bölümü daha önce bitirmiştin: 1 yıldız.</p>") + '<div class="ka-alt">' + (tum ? '<button class="ana" data-is="yol">' + (a < 4 ? "⛵ Yolculuk" : "🎆 Şenlik") + "</button>" : O.b % 6 < 5 ? '<button class="ana" data-bolum="' + (O.b + 1) + '">Sonraki ▶</button>' : '<button class="ana" data-is="harita">🗺️ Harita</button>') + '<button data-is="dukkan">🛍️ Dükkân</button><button data-is="ev">🏠 Ev</button></div>');
  };

  // ---- Olaylar ----
  kok.addEventListener("click", function (o) {
    var b = o.target.closest("[data-is],[data-bolum],[data-esya],[data-cev],[data-oku],[data-ada]"); if (!b) return; var i = b.getAttribute("data-is"), d;
    if ((d = b.getAttribute("data-oku")) !== null) return oku(d); if ((d = b.getAttribute("data-ada")) !== null) return harita(+d); if ((d = b.getAttribute("data-bolum")) !== null) return oyna(+d); if ((d = b.getAttribute("data-esya")) !== null) return esyaBas(d);
    if ((d = b.getAttribute("data-cev")) !== null) { var g = simdi(), dv = g.sr.s.filter(function (x) { return String(x) === d; })[0], r = cevap(g, dv); if (r.ne === "sonra") { cal("hop"); soruAc(g, "", undefined, r.m); } else if (r.ne === "dogru") { perde(""); try { speechSynthesis.cancel(); } catch (e) {} } else if (r.ne === "ipucu") soruAc(g, r.m, dv); else { perde("<h3>Birlikte bakalım</h3>" + resim(r.eski, true) + '<p class="ka-coz">' + r.m + dinle(r.m) + '</p><button class="ana" data-is="' + (r.ne === "merak" ? "tamamdir\">Anladım!" : "kolay\">Şimdi ben deneyeyim!") + "</button>"); } return; }
    if (i === "ev") ev(); else if (i === "tamamdir") perde(""); else if (i === "hepsi") { K.hep = 1; yaz(); harita(bakAda); } else if (i === "yol") yolculuk(adaNo()); else if (i === "yolson") { if (YL.a < 4) harita(YL.a + 1); else { K.tur++; K.bit = {}; yaz(); harita(0); } } else if (i === "harita") harita(); else if (i === "dukkan") dukkan(); else if (i === "devam") { perde(""); O.mod = "oyun"; } else if (i === "kolay") soruAc(simdi());
    else if (i === "ses") { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; } else if (i === "tam") tam();
  });
  kok.addEventListener("keydown", function (o) { if ((o.key === "Enter" || o.key === " ") && o.target.getAttribute && o.target.tagName === "g") { o.preventDefault(); oyna(+o.target.getAttribute("data-bolum")); } });
  function tam() { var a = !kok.classList.contains("tam"); kok.classList.toggle("tam", a); document.documentElement.classList.toggle("ka-kilitli", a); try { if (a && kok.requestFullscreen) kok.requestFullscreen().catch(function () {}); else if (!a && document.fullscreenElement) document.exitFullscreen(); } catch (e) {} setTimeout(boy, 60); setTimeout(boy, 400); }
  function boy() { if (ekran === "oyun" || ekran === "yol") boyutla(); else if (ekran === "ev") evBoy(); }
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && kok.classList.contains("tam")) { kok.classList.remove("tam"); document.documentElement.classList.remove("ka-kilitli"); } boy(); });
  window.addEventListener("resize", boy);
  var KEY = { ArrowLeft: "sol", a: "sol", ArrowRight: "sag", d: "sag", ArrowUp: "zipla", w: "zipla", " ": "zipla" };
  document.addEventListener("keydown", function (o) { if (o.key === "Escape" && kok.classList.contains("tam") && !document.fullscreenElement) return tam(); if (ekran !== "oyun" || !O || O.mod !== "oyun") return; var k = KEY[o.key]; if (k) { TUS[k] = true; o.preventDefault(); } });
  document.addEventListener("keyup", function (o) { var k = KEY[o.key]; if (k) TUS[k] = false; });
  ["pointerdown", "pointerup", "pointercancel", "pointerleave"].forEach(function (t, j) { kok.addEventListener(t, function (o) { var b = o.target.closest && o.target.closest("[data-tus]"); if (!b) return; o.preventDefault(); TUS[b.getAttribute("data-tus")] = j === 0 && O && O.mod === "oyun"; b.classList.toggle("bas", j === 0); }, true); });
  kok.addEventListener("contextmenu", function (o) { if (o.target.closest("[data-tus]")) o.preventDefault(); }); window.addEventListener("blur", tusSil);
  function dongu(t) { var dt = Math.min(0.05, (t - sonZ) / 1000); sonZ = t; if (ekran === "oyun" && tv) { guncelle(dt); if (tv) ciz(); } else if (ekran === "ev" && evT) evCiz(); else if (ekran === "yol" && tv) yolCiz(); requestAnimationFrame(dongu); }
  ev(); requestAnimationFrame(dongu);
})();
