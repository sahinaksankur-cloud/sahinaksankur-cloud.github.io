// 🚢 Amiral Battı (Masa Oyunları, 28.12.2026): 10×10 deniz, 5 gemi (5-4-3-3-2), gemiler birbirine değmez. Vuran bir daha atar.
// Gemiler, deniz ve patlamalar SVG ile kodda çizilir. Bilgisayar yalnız kendi atışlarının sonucunu bilir, gemilere bakmaz.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var N = 10, B = 40, K = 26, HARF = "ABCDEFGHIJ";
  var FILO = [["ucak", 5, "Uçak gemisi"], ["zirhli", 4, "Zırhlı"], ["kruvazor", 3, "Kruvazör"], ["denizalti", 3, "Denizaltı"], ["hucum", 2, "Hücumbot"]];
  // atış tahtası: 0 bilinmiyor, 1 karavana, 2 isabet, 3 battı, 4 batan geminin çevresi (boş olduğu belli)

  // ---- Kurallar ----
  function kareler(g) { var L = []; for (var k = 0; k < g.n; k++) L.push(g.d ? (g.y + k) * N + g.x : g.y * N + g.x + k); return L; }
  function icinde(g) { return g.x >= 0 && g.y >= 0 && g.x + (g.d ? 1 : g.n) <= N && g.y + (g.d ? g.n : 1) <= N; }
  function degiyor(a, b) {
    return a.x <= b.x + (b.d ? 1 : b.n) && b.x <= a.x + (a.d ? 1 : a.n) && a.y <= b.y + (b.d ? b.n : 1) && b.y <= a.y + (a.d ? a.n : 1);
  }
  function uygun(filo, g) { return icinde(g) && !filo.some(function (o) { return o !== g && o.tip !== g.tip && degiyor(o, g); }); }
  function karistir() {
    for (;;) {
      var F = [], dene = 0;
      while (F.length < 5 && dene++ < 300) {
        var t = FILO[F.length], g = { tip: t[0], n: t[1], ad: t[2], d: Math.random() < .5 ? 1 : 0, x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N), can: t[1] };
        if (uygun(F, g)) F.push(g);
      }
      if (F.length === 5) return F;
    }
  }
  function cevre(g) {
    var L = [], w = g.d ? 1 : g.n, h = g.d ? g.n : 1;
    for (var y = g.y - 1; y <= g.y + h; y++) for (var x = g.x - 1; x <= g.x + w; x++) if (x >= 0 && y >= 0 && x < N && y < N) L.push(y * N + x);
    return L;
  }
  // hedef = { filo, atis }; dönen: "su" | "isabet" | "batti"
  function ates(hedef, i) {
    var g = hedef.filo.filter(function (s) { return kareler(s).indexOf(i) >= 0; })[0];
    if (!g) { hedef.atis[i] = 1; return "su"; }
    hedef.atis[i] = 2;
    if (--g.can) return "isabet";
    cevre(g).forEach(function (j) { if (!hedef.atis[j]) hedef.atis[j] = 4; });
    kareler(g).forEach(function (j) { hedef.atis[j] = 3; });
    return "batti";
  }

  // ---- Bilgisayar: a = kendi atış tahtası, kalan = batmamış gemi boyları ----
  function rasgele(L) { return L[Math.floor(Math.random() * L.length)]; }
  function komsular(i) { var x = i % N, L = []; if (x) L.push(i - 1); if (x < N - 1) L.push(i + 1); if (i >= N) L.push(i - N); if (i < N * N - N) L.push(i + N); return L; }
  function bilgisayar(a, kalan, sv) {
    var bos = [], yara = [];
    a.forEach(function (v, i) { if (!v) bos.push(i); else if (v === 2) yara.push(i); });
    if (sv === "kolay" || (sv === "orta" && !yara.length)) {
      if (yara.length && Math.random() < .75) {
        var y1 = [].concat.apply([], yara.map(komsular)).filter(function (j) { return !a[j]; });
        if (y1.length) return rasgele(y1);
      }
      return rasgele(bos);
    }
    // Her geminin sığabileceği bütün yerleri say; en çok yere denk gelen kareye at
    var p = []; for (var i = 0; i < N * N; i++) p.push(0);
    kalan.forEach(function (n) {
      for (var d = 0; d < 2; d++) for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var g = { x: x, y: y, d: d, n: n }; if (!icinde(g)) continue;
        var L = kareler(g), v = 0;
        if (L.some(function (j) { if (a[j] === 2) v++; return a[j] && a[j] !== 2; })) continue;
        if (yara.length && !v) continue;
        v = Math.pow(50, v);
        L.forEach(function (j) { if (!a[j]) p[j] += v; });
      }
    });
    var en = Math.max.apply(null, p);
    return en > 0 ? rasgele(bos.filter(function (j) { return p[j] === en; })) : rasgele(bos);
  }

  // ---- Çizimler (gemiler sağa bakar; 1 kare = 40) ----
  function yol(d, renk, ek) { return "<path d='" + d + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function kutu(x, y, w, h, renk, r, ek) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='" + (r || 0) + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function daire(x, y, r, renk, ek) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function top2(x, y, yon) { // iki namlulu taret
    return kutu(yon > 0 ? x + 4 : x - 19, y - 4, 15, 2.4, "#39434f", 1) + kutu(yon > 0 ? x + 4 : x - 19, y + 1.6, 15, 2.4, "#39434f", 1) + daire(x, y, 7, "#6d7a88", "stroke='#333d48' stroke-width='1.2'") + daire(x - 1.5, y - 2, 2.6, "#a9b6c2");
  }
  function ucak(x, y) {
    return "<g transform='translate(" + x + " " + y + ")'>" + yol("M10 0L3 -1.8L-1 -7.500H-4L-2 -1.800L-7 -1.300L-9 -3.800H-10.500L-9.5 0L-10.5 3.800H-9L-7 1.300L-2 1.800L-4 7.500H-1L3 1.800Z", "#e9eef3", "stroke='#4a5663' stroke-width='.7'") + daire(4, 0, 1.2, "#2f7fc4") + "</g>";
  }
  function govdeYol(tip, L) {
    if (tip === "ucak") return "M5 9L18 5H" + (L - 40) + "L" + (L - 12) + " 11L" + (L - 4) + " 20L" + (L - 12) + " 30L" + (L - 30) + " 34H62L52 36H12L5 31Z";
    if (tip === "denizalti") return "M9 20Q12 10 34 10H" + (L - 26) + "Q" + (L - 5) + " 11 " + (L - 4) + " 20Q" + (L - 5) + " 29 " + (L - 26) + " 30H34Q12 30 9 20Z";
    return "M7 11Q4 20 7 29L" + (L * .62) + " 32Q" + (L - 16) + " 30 " + (L - 3) + " 20Q" + (L - 16) + " 10 " + (L * .62) + " 8Z";
  }
  function gemi(tip, n, batik) {
    var L = n * B, g = govdeYol(tip, L), t = yol(g, "#02162b", "opacity='.35' transform='translate(2 4)'") + yol(g, "none", "stroke='#fff' stroke-opacity='.35' stroke-width='5'");
    if (tip === "ucak") {
      t += yol(g, "url(#ab-guverte)", "stroke='#252d36' stroke-width='1.5'");
      t += "<path d='M12 26L" + (L - 16) + " 17' stroke='#f4f6f8' stroke-width='1.6' stroke-dasharray='9 6'/><path d='M14 31.500L" + (L - 34) + " 28.500M14 20.500L" + (L - 22) + " 10.5' stroke='#f2c230' stroke-width='1'/>";
      t += kutu(96, 6, 32, 8, "#8b98a5", 2, "stroke='#333d48'") + kutu(104, 7.5, 12, 5, "#c3ccd5", 1.5) + daire(122, 10, 2, "#39434f") + ucak(38, 14) + ucak(66, 13) + ucak(148, 26) + "<text x='176' y='24' font-size='10' font-weight='700' fill='#f4f6f8' text-anchor='middle' font-family='sans-serif'>12</text>";
    } else if (tip === "zirhli") {
      t += yol(g, "url(#ab-celik)", "stroke='#2b343e' stroke-width='1.5'") + yol("M13 14Q11 20 13 26L96 28Q128 26 144 20Q128 14 96 12Z", "#b58d5c", "stroke='#7d5d36' stroke-width='.8'");
      t += "<path d='M16 18H138M16 22H138' stroke='#94703f' stroke-width='.6'/>" + kutu(56, 11, 34, 18, "#9aa7b4", 4, "stroke='#333d48'") + kutu(68, 14, 16, 12, "#cbd4dc", 3) + daire(63, 20, 3.4, "#2a323b") + kutu(80, 16, 3, 8, "#2f7fc4", 1) + top2(30, 20, -1) + top2(99, 20, 1) + top2(119, 20, 1);
    } else if (tip === "kruvazor") {
      t += yol(g, "url(#ab-celik)", "stroke='#2b343e' stroke-width='1.5'") + yol("M12 14Q10 20 12 26L70 28Q94 26 108 20Q94 14 70 12Z", "#7f8d9a");
      t += daire(24, 20, 7.5, "#4c5965", "stroke='#f4f6f8' stroke-width='1'") + "<path d='M21.5 16.500V23.500M26.5 16.500V23.500M21.5 20H26.5' stroke='#f4f6f8' stroke-width='1.3'/>" + kutu(40, 12, 30, 16, "#a9b5c0", 4, "stroke='#333d48'") + daire(47, 20, 3.6, "#c0392b", "stroke='#2a323b' stroke-width='1.6'") + kutu(56, 14.5, 11, 11, "#dbe2e8", 2.5) + kutu(63.5, 16, 2.6, 8, "#2f7fc4", 1) + top2(83, 20, 1);
    } else if (tip === "denizalti") {
      t += yol("M4 11L13 15V25L4 29Z", "#1d3a38") + kutu(82, 5, 9, 30, "#24504c", 3) + yol(g, "url(#ab-alti)", "stroke='#102624' stroke-width='1.5'") + "<path d='M22 14.500H98' stroke='#9fd0c6' stroke-opacity='.55' stroke-width='2' stroke-linecap='round'/>";
      t += "<ellipse cx='62' cy='20' rx='15' ry='6.5' fill='#2f625c' stroke='#102624'/><ellipse cx='64' cy='19' rx='9' ry='3.5' fill='#5d9a90'/>" + daire(70, 20, 1.8, "#f2c230") + daire(34, 20, 3, "none", "stroke='#17403b' stroke-width='1.3'") + daire(92, 20, 3, "none", "stroke='#17403b' stroke-width='1.3'");
    } else {
      t += yol(g, "#f0f3f6", "stroke='#2b343e' stroke-width='1.5'") + yol("M12 14Q10 20 12 26L46 28Q61 26 70 20Q61 14 46 12Z", "#c0392b") + yol("M14 16Q13 20 14 24L45 25.500Q56 24 63 20Q56 16 45 14.500Z", "#e8d3ae");
      t += kutu(25, 13.5, 17, 13, "#f7f9fb", 3.5, "stroke='#39434f'") + kutu(36, 15, 4, 10, "#2f7fc4", 1.5) + daire(18.5, 20, 2.6, "#39434f") + daire(50, 20, 3.4, "#6d7a88", "stroke='#333d48'") + kutu(52, 19, 9, 2, "#39434f", 1);
    }
    if (batik) t += yol(g, "#160b08", "opacity='.62'");
    return t;
  }
  function yerlesik(g, ek, batik) {
    return "<g " + (ek || "") + " transform='" + (g.d ? "translate(" + (g.x + 1) * B + " " + g.y * B + ") rotate(90)" : "translate(" + g.x * B + " " + g.y * B + ")") + "'>" + gemi(g.tip, g.n, batik) + "</g>";
  }
  var ALEV = "M0 13C-10 13 -13 4 -9 -3C-8 1 -5 2 -5 -1C-6 -8 -1 -11 1 -17C3 -11 11 -7 11 2C11 9 7 13 0 13Z";
  function isaret(v, i, yeni) {
    var t = "";
    if (v === 1) t = (yeni ? daire(0, 0, 15, "none", "class='ab-halka' stroke='#fff' stroke-width='2'") : "") + daire(0, 0, 10, "none", "stroke='#fff' stroke-opacity='.45' stroke-width='1.5'") + daire(0, 0, 5, "#fff", "stroke='#b9d7ea' stroke-width='1.2'");
    else if (v === 4) t = daire(0, 0, 2.6, "#fff", "opacity='.45'");
    else if (v >= 2) t = (yeni ? daire(0, 0, 18, "url(#ab-patlama)", "class='ab-patla'") : "") + daire(0, 1, 14, "#1a0d08", "opacity='.45'") + "<g class='ab-alev'>" + yol(ALEV, "#ff5a1f") + yol(ALEV, "#ffb52e", "transform='translate(0 4) scale(.66)'") + yol(ALEV, "#fff3b0", "transform='translate(0 7) scale(.34)'") + "</g>";
    return t && "<g transform='translate(" + ((i % N) * B + B / 2) + " " + (Math.floor(i / N) * B + B / 2) + ")'>" + t + "</g>";
  }
  var TANIM = "<svg width='0' height='0' style='position:absolute' aria-hidden='true'><defs>" +
    "<linearGradient id='ab-deniz' x1='0' y1='0' x2='.6' y2='1'><stop offset='0' stop-color='#2a93c9'/><stop offset='.55' stop-color='#176a9f'/><stop offset='1' stop-color='#0d4675'/></linearGradient>" +
    "<linearGradient id='ab-celik' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#b4c0cb'/><stop offset='1' stop-color='#5d6b79'/></linearGradient>" +
    "<linearGradient id='ab-guverte' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#6b7885'/><stop offset='1' stop-color='#434e5a'/></linearGradient>" +
    "<linearGradient id='ab-alti' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#4f8a82'/><stop offset='1' stop-color='#1d423e'/></linearGradient>" +
    "<radialGradient id='ab-patlama'><stop offset='0' stop-color='#fffbe0'/><stop offset='.45' stop-color='#ffb52e'/><stop offset='1' stop-color='#ff3d00' stop-opacity='0'/></radialGradient>" +
    "<pattern id='ab-dalga' width='80' height='48' patternUnits='userSpaceOnUse'><path d='M4 14q8 -7 16 0t16 0M46 36q7 -6 14 0t14 0' fill='none' stroke='#fff' stroke-opacity='.17' stroke-width='2' stroke-linecap='round'/></pattern></defs></svg>";
  var CIZGILER = (function () { var d = ""; for (var k = 0; k <= N; k++) d += "M" + k * B + " 0V400M0 " + k * B + "H400"; return "<path d='" + d + "' stroke='#fff' stroke-opacity='.28' fill='none'/>"; })();
  // o: { filo: görünen gemiler, hepsi: oyun bitti mi, atis, son, kucuk }
  function deniz(o) {
    var t = "", ust = "";
    if (!o.kucuk) for (var k = 0; k < N; k++) t += "<text x='" + (K + k * B + 20) + "' y='18'>" + HARF[k] + "</text><text x='12' y='" + (K + k * B + 25) + "'>" + (k + 1) + "</text>";
    (o.filo || []).forEach(function (g, j) {
      var batik = !g.can;
      ust += yerlesik(g, "class='ab-gemi" + (o.kotu === j ? " kotu" : "") + (o.soluk && !batik ? " soluk" : "") + "' data-g='" + j + "'", batik);
    });
    if (o.atis) o.atis.forEach(function (v, i) { if (v) ust += isaret(v, i, i === o.son); });
    return "<svg class='ab-deniz' viewBox='" + (o.kucuk ? "26 26 400 400" : "0 0 428 428") + "'>" + "<g class='ab-yazi'>" + t + "</g><svg x='26' y='26' width='400' height='400' viewBox='0 0 400 400'>" +
      "<rect width='400' height='400' fill='url(#ab-deniz)'/><rect class='ab-dalga' x='-80' width='560' height='400' fill='url(#ab-dalga)'/>" + CIZGILER + "<rect class='ab-nisan' width='40' height='40' visibility='hidden'/>" + ust + "</svg></svg>";
  }
  function kare(svg, e) { // ekrandaki nokta → kare
    var r = svg.getBoundingClientRect(), o = 428 / r.width, x = Math.floor(((e.clientX - r.left) * o - K) / B), y = Math.floor(((e.clientY - r.top) * o - K) / B);
    return { x: x, y: y, ic: x >= 0 && y >= 0 && x < N && y < N };
  }
  function kareAd(i) { return HARF[i % N] + (Math.floor(i / N) + 1); }

  M.oyunlar.amiral = function (kap) {
    var O, sira, mesgul;
    var c = M.cerceve(kap, "amiral", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true }],
      kurallar: "<ul><li>Önce filonu diz: gemiyi <b>sürükleyip</b> taşı, <b>dokunup</b> döndür. Gemiler birbirine değemez, köşeden bile.</li>" +
        "<li>Sonra rakibin denizinde bir kareye dokun, ateş et. Her karenin adı var: C sütunu, 5. satır = <b>C5</b>.</li>" +
        "<li><b>Vuran bir daha atar</b>, suya atan sırayı verir. Gemi batınca çevresi kendiliğinden noktalanır, oralar boştur.</li>" +
        "<li>Beş gemiyi önce batıran kazanır.</li>" +
        "<li>İpucu: en küçük gemi 2 kare. Satranç tahtası gibi birer kare atlayarak atarsan hiçbir gemi kaçamaz.</li></ul>"
    }, basla);
    c.alan.insertAdjacentHTML("beforebegin", TANIM);
    function iki() { return !c.bilMi(); }
    function ad(p) { return iki() ? (p + 1) + ". oyuncu" : p ? "Bilgisayar" : "Sen"; }
    function basla() {
      O = [0, 1].map(function () { var a = []; for (var i = 0; i < N * N; i++) a.push(0); return { filo: karistir(), atis: a, son: -1 }; });
      sira = 0; mesgul = false; c.bitti = false;
      diz(0);
      M.say("olay/masa/amiral-" + (c.bilMi() ? c.ayar.sv : "iki"), "Amiral Battı başladı");
    }
    // İki kişi: ekran el değiştirirken denizler gizlenir
    function devret(p, metin, bitince) {
      c.durum(metin || "");
      c.alan.innerHTML = "<div class='ab-devret'><span aria-hidden='true'>🤝</span><h3>Sıra " + (p + 1) + ". oyuncuda</h3><p>Cihazı ona ver. Öbür oyuncu ekrana bakmasın!</p><button type='button' class='btn primary'>Hazırım, göster</button></div>";
      c.alan.querySelector("button").addEventListener("click", function () { M.ses("tik"); bitince(); });
    }

    // ---- 1. Filoyu dizme ----
    function diz(p) {
      var F = O[p].filo, tut = null;
      c.durum((iki() ? ad(p) + ": filonu diz" : "Filonu diz") + " <small>sürükle: taşı · dokun: döndür</small>");
      c.alan.innerHTML = "<div class='ab-diz'></div><div class='ab-dugme'><button type='button' class='btn'>🎲 Karıştır</button><button type='button' class='btn primary'>⚓ Filom hazır</button></div>";
      var yer = c.alan.firstChild, b = c.alan.querySelectorAll("button");
      function ciz() { yer.innerHTML = deniz({ filo: F, kotu: tut && !uygun(F, F[tut.j]) ? tut.j : -1 }); }
      ciz();
      yer.addEventListener("pointerdown", function (e) {
        var k = kare(yer.firstChild, e), j = -1;
        F.forEach(function (g, n) { if (k.ic && kareler(g).indexOf(k.y * N + k.x) >= 0) j = n; });
        if (j < 0) return;
        e.preventDefault(); try { yer.setPointerCapture(e.pointerId); } catch (h) {}
        tut = { j: j, dx: k.x - F[j].x, dy: k.y - F[j].y, x: F[j].x, y: F[j].y, oynadi: false };
      });
      yer.addEventListener("pointermove", function (e) {
        if (!tut) return;
        var k = kare(yer.firstChild, e), g = F[tut.j];
        var x = Math.max(0, Math.min(N - (g.d ? 1 : g.n), k.x - tut.dx)), y = Math.max(0, Math.min(N - (g.d ? g.n : 1), k.y - tut.dy));
        if (x === g.x && y === g.y) return;
        g.x = x; g.y = y; tut.oynadi = true; ciz();
      });
      function birak(e) {
        if (!tut) return;
        var g = F[tut.j], T = tut; tut = null;
        if (T.oynadi) { if (!uygun(F, g)) { g.x = T.x; g.y = T.y; M.ses("ber"); } else M.ses("tas"); }
        else if (e.type === "pointerup") {
          // Döndür: sığan en yakın yer
          var en = null, u = 99;
          for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
            var a = { tip: g.tip, n: g.n, d: 1 - g.d, x: x, y: y }, m = Math.abs(x - g.x - T.dx + (a.d ? 0 : T.dy)) + Math.abs(y - g.y - T.dy + (a.d ? T.dx : 0));
            if (m < u && uygun(F, a)) { u = m; en = a; }
          }
          if (en && u <= 3) { g.d = en.d; g.x = en.x; g.y = en.y; M.ses("tas"); }
          else { M.ses("ber"); c.durum("Orada dönecek yer yok <small>önce gemiyi açığa sürükle</small>"); }
        }
        ciz();
      }
      yer.addEventListener("pointerup", birak); yer.addEventListener("pointercancel", birak);
      b[0].addEventListener("click", function () { F = O[p].filo = karistir(); M.ses("tas"); ciz(); });
      b[1].addEventListener("click", function () {
        M.ses("tik");
        if (!iki()) savas();
        else if (p === 0) devret(1, "", function () { diz(1); });
        else devret(0, "Savaş başlıyor!", savas);
      });
    }

    // ---- 2. Savaş: üstte rakibin denizi, altta kendi filon ----
    function ciz() {
      var ben = iki() ? sira : 0, R = O[1 - ben], S = O[ben], son = c.bitti;
      var kalan = R.filo.map(function (g) { return "<svg class='" + (g.can ? "" : "batti") + "' viewBox='0 0 " + g.n * B + " 40' style='width:" + g.n * 20 + "%' role='img' aria-label='" + g.ad + (g.can ? "" : ", battı") + "'>" + gemi(g.tip, g.n, !g.can) + "</svg>"; }).join("");
      c.alan.innerHTML = "<div class='ab-hedef" + (sira === ben && !son && !mesgul ? " acik" : "") + "'>" + deniz({ filo: son ? R.filo : R.filo.filter(function (g) { return !g.can; }), soluk: son, atis: R.atis, son: R.son }) + "</div>" +
        "<div class='ab-alt'><div><b>Senin filon</b>" + deniz({ filo: S.filo, atis: S.atis, son: S.son, kucuk: true }) + "</div><div class='ab-kalan'><b>Rakip gemiler</b>" + kalan + "</div></div>";
      O[0].son = O[1].son = -1;
      var h = c.alan.firstChild, svg = h.firstChild, nisan = svg.querySelector(".ab-nisan");
      h.addEventListener("pointermove", function (e) {
        var k = kare(svg, e), g = k.ic && e.pointerType === "mouse" && !mesgul && !c.bitti && !R.atis[k.y * N + k.x];
        nisan.setAttribute("visibility", g ? "visible" : "hidden");
        if (g) { nisan.setAttribute("x", k.x * B); nisan.setAttribute("y", k.y * B); }
      });
      h.addEventListener("click", function (e) {
        var k = kare(svg, e), i = k.y * N + k.x;
        if (!k.ic || mesgul || c.bitti || sira !== ben || R.atis[i]) return;
        at(i);
      });
    }
    function savas() { mesgul = false; ciz(); c.durum((iki() ? ad(sira) + ", ateş et!" : "Ateş et!") + " <small>rakibin denizinde bir kareye dokun</small>"); }
    function at(i) {
      var R = O[1 - sira], s = ates(R, i), bil = !iki() && sira === 1, kim = bil ? "Bilgisayar " : "";
      R.son = i;
      M.ses(s === "su" ? "su" : s === "batti" ? "batti" : "patla");
      if (R.filo.every(function (g) { return !g.can; })) {
        c.bitti = true; ciz();
        var n = R.atis.filter(function (v) { return v && v !== 4; }).length, k = " <small>" + n + " atışta</small>";
        M.sonra(function () {
          if (bil) c.sonuc("bil", "Bilgisayar bütün filonu batırdı." + k);
          else if (iki()) c.sonuc(null, "🏆 " + ad(sira) + " bütün filoyu batırdı!" + k);
          else c.sonuc("sen", "🏆 Bütün filoyu batırdın, amiral!" + k);
        }, 700);
        return;
      }
      var g = s === "batti" && R.filo.filter(function (f) { return kareler(f).indexOf(i) >= 0; })[0];
      var not = kim + kareAd(i) + ": " + (s === "su" ? "karavana" : s === "isabet" ? (bil ? "vurdu!" : "vurdun!") : g.ad + " battı!");
      if (s !== "su") {
        mesgul = bil; ciz();
        c.durum("💥 " + not + (bil ? "" : " <small>bir daha at</small>"), bil ? "kotu" : "iyi");
        if (bil) dusun(1100);
        return;
      }
      mesgul = true; ciz(); c.durum("💦 " + not);
      if (iki()) { M.sonra(function () { sira = 1 - sira; devret(sira, "", savas); }, 1500); return; }
      sira = 1 - sira;
      if (sira === 1) dusun(1100);
      else { mesgul = false; c.alan.firstChild.classList.add("acik"); c.durum("💦 " + not + " <small>sıra sende, ateş et</small>"); }
    }
    function dusun(ms) {
      M.sonra(function () {
        at(bilgisayar(O[0].atis, O[0].filo.filter(function (g) { return g.can; }).map(function (g) { return g.n; }), c.ayar.sv));
      }, ms);
    }
    basla();
  };
  M.oyunlar.amiral.test = { karistir: karistir, uygun: uygun, ates: ates, bilgisayar: bilgisayar, kareler: kareler };
})();
