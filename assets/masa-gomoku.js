// 🖐️ Gomoku (Masa Oyunları, 08.12.2026): 15×15 tahtada sırayla taş koy, yan yana beş (ya da daha çok) dizen kazanır.
// Bilgisayar: her boş noktaya saldırı + savunma puanı (açık/kapalı dörtlü, üçlü …), Zor'da rakibin cevabına da bakar.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var N = 15, YON = [[0, 1], [1, 0], [1, 1], [1, -1]];

  function uzunluk(b, i, r, d) {
    // i noktasına r konursa d yönündeki dizinin uzunluğu ve açık uç sayısı
    var y = Math.floor(i / N), x = i % N, n = 1, acik = 0;
    for (var s = -1; s <= 1; s += 2) {
      var yy = y + s * d[0], xx = x + s * d[1];
      while (yy >= 0 && yy < N && xx >= 0 && xx < N && b[yy * N + xx] === r) { n++; yy += s * d[0]; xx += s * d[1]; }
      if (yy >= 0 && yy < N && xx >= 0 && xx < N && !b[yy * N + xx]) acik++;
    }
    return [n, acik];
  }
  function bes(b, i, r) { for (var k = 0; k < 4; k++) if (uzunluk(b, i, r, YON[k])[0] >= 5) return true; return false; }
  function besCizgi(b, i) {
    var r = b[i], y = Math.floor(i / N), x = i % N;
    for (var k = 0; k < 4; k++) {
      var d = YON[k], L = [i];
      for (var s = -1; s <= 1; s += 2) { var yy = y + s * d[0], xx = x + s * d[1]; while (yy >= 0 && yy < N && xx >= 0 && xx < N && b[yy * N + xx] === r) { L.push(yy * N + xx); yy += s * d[0]; xx += s * d[1]; } }
      if (L.length >= 5) return L;
    }
    return null;
  }
  var PUAN = function (n, acik) {
    if (n >= 5) return 100000;
    if (!acik) return 0;
    if (n === 4) return acik === 2 ? 20000 : 2500;
    if (n === 3) return acik === 2 ? 2000 : 200;
    if (n === 2) return acik === 2 ? 120 : 20;
    return acik === 2 ? 6 : 1;
  };
  function noktaPuan(b, i, r) {
    var t = 0, dort = 0, uc = 0;
    for (var k = 0; k < 4; k++) {
      var u = uzunluk(b, i, r, YON[k]), p = PUAN(u[0], u[1]); t += p;
      if (u[0] === 4 && u[1]) dort++; if (u[0] === 3 && u[1] === 2) uc++;
    }
    if (dort >= 2 || (dort && uc)) t += 15000; // çatal
    else if (uc >= 2) t += 6000;
    return t;
  }
  function adaylar(b) {
    var L = [], var1 = false;
    for (var i = 0; i < N * N; i++) {
      if (b[i]) { var1 = true; continue; }
      var y = Math.floor(i / N), x = i % N, yakin = false;
      for (var dy = -2; dy <= 2 && !yakin; dy++) for (var dx = -2; dx <= 2; dx++) {
        var yy = y + dy, xx = x + dx; if (yy >= 0 && yy < N && xx >= 0 && xx < N && b[yy * N + xx]) { yakin = true; break; }
      }
      if (yakin) L.push(i);
    }
    return var1 ? L : [Math.floor(N * N / 2)];
  }
  function sirali(b, r) {
    return adaylar(b).map(function (i) { return { i: i, p: noktaPuan(b, i, r) * 1.1 + noktaPuan(b, i, 3 - r) }; })
      .sort(function (a, c) { return c.p - a.p; });
  }
  function bilgisayar(b, r, sv) {
    var L = sirali(b, r);
    if (sv === "kolay") { var ilk = L.slice(0, 6); if (L[0].p < 20000 && Math.random() < 0.5) return ilk[Math.floor(Math.random() * ilk.length)].i; return L[0].i; }
    if (sv === "orta") return L[Math.random() < 0.15 && L[1] && L[0].p < 2000 ? 1 : 0].i;
    // Zor: ilk 8 aday için rakibin en iyi cevabını da hesaba kat
    if (L[0].p >= 20000) return L[0].i;
    var en = -1e12, eniyi = L[0].i;
    L.slice(0, 8).forEach(function (a) {
      var n = b.slice(); n[a.i] = r;
      if (bes(n, a.i, r)) { en = 1e12; eniyi = a.i; return; }
      var R = sirali(n, 3 - r)[0], kendi = sirali(n, r)[0];
      var v = noktaPuan(b, a.i, r) - R.p * 0.9 + (kendi ? kendi.p * 0.3 : 0);
      if (v > en) { en = v; eniyi = a.i; }
    });
    return eniyi;
  }

  M.oyunlar.gomoku = function (kap) {
    var b, sira, son, mesgul, gecmis, cizgi;
    var c = M.cerceve(kap, "gomoku", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true },
                 { ad: "renk", liste: [["1", "⚫ Siyah (ilk)"], ["2", "⚪ Beyaz"]], vars: "1", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li>Siyah başlar; sırayla çizgilerin kesiştiği boş noktalara taş konur.</li>" +
        "<li>Yatay, dikey ya da çapraz <b>yan yana beş</b> taşı ilk dizen kazanır.</li>" +
        "<li>İpucu: iki ucu açık dörtlü durdurulamaz. Aynı anda iki tehdit (çatal) kurmaya çalış, rakibin açık üçlüsünü hemen kapat.</li></ul>"
    }, basla);
    var tuval = document.createElement("canvas"); tuval.className = "go-tuval";
    c.alan.appendChild(tuval);
    var cx = tuval.getContext("2d"), boy = 0, adim = 0, ken = 0;
    function benim() { return +(c.ayar.renk || 1); }
    function bilSira() { return c.bilMi() && sira !== benim(); }
    function basla() {
      b = []; for (var i = 0; i < N * N; i++) b.push(0);
      sira = 1; son = -1; mesgul = false; gecmis = []; cizgi = null; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/gomoku-" + (c.bilMi() ? c.ayar.sv : "iki"), "Gomoku başladı");
    }
    function ciz() {
      var w = Math.min(c.alan.clientWidth || 360, 480), dpr = 2 * (window.devicePixelRatio || 1);   // tam ekranda büyütülünce de keskin
      if (w !== boy) { boy = w; tuval.style.width = tuval.style.height = w + "px"; tuval.width = tuval.height = w * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); adim = w / (N + 0.4); ken = adim * 0.7; }
      cx.fillStyle = "#e2bf7d"; cx.fillRect(0, 0, boy, boy);
      cx.strokeStyle = "#6b4c22"; cx.lineWidth = 1;
      for (var k = 0; k < N; k++) {
        cx.beginPath(); cx.moveTo(ken, ken + k * adim); cx.lineTo(ken + (N - 1) * adim, ken + k * adim); cx.stroke();
        cx.beginPath(); cx.moveTo(ken + k * adim, ken); cx.lineTo(ken + k * adim, ken + (N - 1) * adim); cx.stroke();
      }
      [48, 56, 112, 168, 176].forEach(function (i) { cx.fillStyle = "#6b4c22"; cx.beginPath(); cx.arc(ken + (i % N) * adim, ken + Math.floor(i / N) * adim, adim * 0.1, 0, 7); cx.fill(); });
      for (var i = 0; i < N * N; i++) {
        if (!b[i]) continue;
        var x = ken + (i % N) * adim, y = ken + Math.floor(i / N) * adim, r = adim * 0.45;
        var g = cx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
        if (b[i] === 1) { g.addColorStop(0, "#666"); g.addColorStop(1, "#111"); } else { g.addColorStop(0, "#fff"); g.addColorStop(1, "#ccc"); }
        cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill();
        if (i === son) { cx.fillStyle = "#e53935"; cx.beginPath(); cx.arc(x, y, r * 0.25, 0, 7); cx.fill(); }
      }
      if (cizgi) {
        cizgi.sort(function (p, q) { return p - q; });
        var a = cizgi[0], z = cizgi[cizgi.length - 1];
        cx.strokeStyle = "#e53935"; cx.lineWidth = 4; cx.beginPath();
        cx.moveTo(ken + (a % N) * adim, ken + Math.floor(a / N) * adim); cx.lineTo(ken + (z % N) * adim, ken + Math.floor(z / N) * adim); cx.stroke(); cx.lineWidth = 1;
      }
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
    }
    function adi(r) { return r === 1 ? "Siyah ⚫" : "Beyaz ⚪"; }
    function siradaki() {
      if (c.bitti) return;
      if (bilSira()) {
        c.durum("Bilgisayar düşünüyor…"); mesgul = true; ciz();
        M.sonra(function () { mesgul = false; oyna(bilgisayar(b, sira, c.ayar.sv)); }, 350);
      } else c.durum(c.bilMi() ? "Sıra sende (" + adi(sira) + ")" : "Sıra: " + adi(sira));
    }
    tuval.addEventListener("click", function (e) {
      if (c.bitti || mesgul || bilSira()) return;
      var r = tuval.getBoundingClientRect(), o = boy / r.width, x = Math.round(((e.clientX - r.left) * o - ken) / adim), y = Math.round(((e.clientY - r.top) * o - ken) / adim);
      if (x < 0 || y < 0 || x >= N || y >= N || b[y * N + x]) return;
      gecmis.push({ b: b.slice(), sira: sira, son: son });
      oyna(y * N + x);
    });
    function oyna(i) {
      b[i] = sira; son = i; M.ses("tas");
      cizgi = besCizgi(b, i);
      if (cizgi) {
        ciz();
        if (c.bilMi()) c.sonuc(sira === benim() ? "sen" : "bil", sira === benim() ? "🏆 Beşi dizdin, kazandın!" : "Bilgisayar beşi dizdi.");
        else c.sonuc(null, "🏆 " + adi(sira) + " beşi dizdi, kazandı!");
        return;
      }
      if (b.indexOf(0) < 0) { c.sonuc(c.bilMi() ? "ber" : null, "Tahta doldu: berabere."); ciz(); return; }
      sira = 3 - sira; ciz(); siradaki();
    }
    function geriAl() {
      if (!gecmis.length) return;
      var g = gecmis.pop(); b = g.b; sira = g.sira; son = g.son; cizgi = null; mesgul = false; c.bitti = false;
      ciz(); siradaki();
    }
    window.addEventListener("resize", function () { if (tuval.isConnected) { boy = 0; ciz(); } });
    basla();
  };
})();
