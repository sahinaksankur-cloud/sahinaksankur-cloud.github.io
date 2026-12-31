// ⚫ Go 9×9 (Masa Oyunları, 08.12.2026): taş yakalama, intihar yasağı, ko (aynı dizilişe dönülmez), iki pas → alan sayımı, komi 6,5.
// Bilgisayar başlangıç düzeyinde (yakalama, kurtarma, atari, göz doldurmama kurallarıyla). masa.js sekme açılınca yükler.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var N = 9, KOMI = 6.5;

  function komsu(i) { var r = Math.floor(i / N), f = i % N, L = []; if (r > 0) L.push(i - N); if (r < N - 1) L.push(i + N); if (f > 0) L.push(i - 1); if (f < N - 1) L.push(i + 1); return L; }
  var KOMSU = []; for (var q = 0; q < N * N; q++) KOMSU.push(komsu(q));
  function grup(b, i) {
    var renk = b[i], gor = {}, yigin = [i], taslar = [], nefes = {}, n = 0;
    gor[i] = 1;
    while (yigin.length) {
      var x = yigin.pop(); taslar.push(x);
      KOMSU[x].forEach(function (y) {
        if (!b[y]) { if (!nefes[y]) { nefes[y] = 1; n++; } }
        else if (b[y] === renk && !gor[y]) { gor[y] = 1; yigin.push(y); }
      });
    }
    return { taslar: taslar, nefes: n, nefesler: nefes };
  }
  // Hamleyi dener: geçersizse null, geçerliyse { b, alinan }
  function dene(b, i, renk, gorulen) {
    if (b[i]) return null;
    var n = b.slice(), rakip = 3 - renk, alinan = 0;
    n[i] = renk;
    KOMSU[i].forEach(function (y) {
      if (n[y] === rakip) { var g = grup(n, y); if (!g.nefes) { g.taslar.forEach(function (t) { n[t] = 0; }); alinan += g.taslar.length; } }
    });
    if (!grup(n, i).nefes) return null; // intihar yasak
    if (gorulen && gorulen[n.join("")]) return null; // ko
    return { b: n, alinan: alinan };
  }
  function say(b) {
    var p = [0, 0, 0], gor = {};
    for (var i = 0; i < N * N; i++) {
      if (b[i]) { p[b[i]]++; continue; }
      if (gor[i]) continue;
      var yigin = [i], alan = 0, sinir = {};
      gor[i] = 1;
      while (yigin.length) {
        var x = yigin.pop(); alan++;
        KOMSU[x].forEach(function (y) { if (!b[y]) { if (!gor[y]) { gor[y] = 1; yigin.push(y); } } else sinir[b[y]] = 1; });
      }
      if (sinir[1] && !sinir[2]) p[1] += alan; else if (sinir[2] && !sinir[1]) p[2] += alan;
    }
    return { siyah: p[1], beyaz: p[2] + KOMI };
  }
  function gozMu(b, i, renk) {
    for (var k = 0; k < KOMSU[i].length; k++) if (b[KOMSU[i][k]] !== renk) return false;
    return true;
  }
  function bilgisayar(st, renk, rakipPas) {
    var b = st.b, rakip = 3 - renk, en = -1e9, eniyi = -1, taslarVar = b.some(function (x) { return x; });
    for (var i = 0; i < N * N; i++) {
      if (b[i] || gozMu(b, i, renk)) continue;
      var d = dene(b, i, renk, st.gor); if (!d) continue;
      var s = d.alinan * 12, g = grup(d.b, i);
      // kendi atarideki grubunu kurtar
      KOMSU[i].forEach(function (y) { if (b[y] === renk) { var eski = grup(b, y); if (eski.nefes === 1 && g.nefes >= 2) s += 9 * eski.taslar.length; } });
      // rakibi atariye sok
      KOMSU[i].forEach(function (y) { if (d.b[y] === rakip) { var rg = grup(d.b, y); if (rg.nefes === 1) s += 4 + rg.taslar.length; else if (rg.nefes === 2) s += 1; } });
      // kendini atariye sokma
      if (g.nefes === 1 && !d.alinan) s -= 10 * g.taslar.length;
      else if (g.nefes === 2) s -= 1.5;
      var r = Math.floor(i / N), f = i % N, kenar = Math.min(r, f, N - 1 - r, N - 1 - f);
      s += kenar === 0 ? -3 : kenar === 1 ? 0 : kenar === 2 ? 1.5 : 1;
      if (!taslarVar && i === 40) s += 3;
      var yakin = 0; KOMSU[i].forEach(function (y) { if (b[y]) yakin++; });
      s += yakin ? 0.8 : 0;
      s += Math.random() * 1.6;
      if (s > en) { en = s; eniyi = i; }
    }
    if (eniyi < 0) return -1;
    if (rakipPas && en < 4) return -1; // sen pas dediysen ve iyi hamle yoksa o da pas der
    if (en < -6) return -1;
    return eniyi;
  }

  M.oyunlar.go = function (kap) {
    var st, sira, pas, mesgul, gecmis, son;
    var pasB = M.el("button", "btn", "✋ Pas"); pasB.type = "button";
    var c = M.cerceve(kap, "go", {
      secimler: [{ ad: "renk", liste: [["1", "⚫ Siyah (ilk)"], ["2", "⚪ Beyaz"]], vars: "1", bil: true }],
      geriAl: geriAl, ekDugme: [pasB],
      kurallar: "<ul><li>Siyah başlar; sırayla çizgilerin kesiştiği boş noktalara taş konur. Taşlar yer değiştirmez.</li>" +
        "<li>Yan yana (yukarı, aşağı, sağ, sol) duran aynı renk taşlar bir gruptur. Grubun çevresindeki boş noktalar <b>nefes</b>idir. Rakip bütün nefesleri kapatırsa grup tahtadan alınır.</li>" +
        "<li>Kendi taşını nefessiz bırakan yere oynayamazsın (rakibi almıyorsa). Tahtayı bir önceki görüntüsüne döndüren hamle yasak (<b>ko</b>).</li>" +
        "<li>İki oyuncu art arda <b>pas</b> derse oyun biter. Puan = tahtadaki taşların + yalnız senin taşlarınla çevrili boş noktalar. Beyaza 6,5 puan (komi) eklenir.</li>" +
        "<li>Sayımda tahtadaki her taş canlı sayılır: bitirmeden önce ölü taşları yakala.</li><li>Bilgisayar yeni başlayanlar içindir.</li></ul>"
    }, basla);
    pasB.addEventListener("click", function () { if (!c.bitti && !mesgul && !bilSira()) oyna(-1); });
    var tuval = document.createElement("canvas"); tuval.className = "go-tuval";
    c.alan.appendChild(tuval);
    var cx = tuval.getContext("2d"), boy = 0, adim = 0, kenar = 0;

    function benim() { return +(c.ayar.renk || 1); }
    function bilSira() { return c.bilMi() && sira !== benim(); }
    function basla() {
      var b = []; for (var i = 0; i < N * N; i++) b.push(0);
      st = { b: b, gor: {}, esir: [0, 0, 0] }; st.gor[b.join("")] = 1;
      sira = 1; pas = 0; mesgul = false; gecmis = []; son = -1; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/go-" + (c.bilMi() ? "bil" : "iki"), "Go başladı");
    }
    function olcu() {
      var w = Math.min(c.alan.clientWidth || 360, 460), dpr = 2 * (window.devicePixelRatio || 1);   // tam ekranda büyütülünce de keskin
      if (w === boy) return;
      boy = w; tuval.style.width = w + "px"; tuval.style.height = w + "px";
      tuval.width = w * dpr; tuval.height = w * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      adim = w / (N + 0.6); kenar = adim * 0.8;
    }
    function nokta(i) { return [kenar + (i % N) * adim, kenar + Math.floor(i / N) * adim]; }
    function ciz() {
      olcu();
      cx.fillStyle = "#dcb36b"; cx.fillRect(0, 0, boy, boy);
      cx.strokeStyle = "#5a4020"; cx.lineWidth = 1;
      for (var k = 0; k < N; k++) {
        cx.beginPath(); cx.moveTo(kenar, kenar + k * adim); cx.lineTo(kenar + (N - 1) * adim, kenar + k * adim); cx.stroke();
        cx.beginPath(); cx.moveTo(kenar + k * adim, kenar); cx.lineTo(kenar + k * adim, kenar + (N - 1) * adim); cx.stroke();
      }
      [20, 24, 40, 56, 60].forEach(function (i) { var p = nokta(i); cx.fillStyle = "#5a4020"; cx.beginPath(); cx.arc(p[0], p[1], adim * 0.08, 0, 7); cx.fill(); });
      for (var i = 0; i < N * N; i++) {
        if (!st.b[i]) continue;
        var p = nokta(i), r = adim * 0.46;
        var g = cx.createRadialGradient(p[0] - r * 0.35, p[1] - r * 0.35, r * 0.1, p[0], p[1], r);
        if (st.b[i] === 1) { g.addColorStop(0, "#666"); g.addColorStop(1, "#111"); } else { g.addColorStop(0, "#fff"); g.addColorStop(1, "#cfcfcf"); }
        cx.fillStyle = g; cx.beginPath(); cx.arc(p[0], p[1], r, 0, 7); cx.fill();
        if (st.b[i] === 2) { cx.strokeStyle = "rgba(0,0,0,.35)"; cx.stroke(); }
        if (i === son) { cx.strokeStyle = st.b[i] === 1 ? "#fff" : "#111"; cx.lineWidth = 2; cx.beginPath(); cx.arc(p[0], p[1], r * 0.4, 0, 7); cx.stroke(); cx.lineWidth = 1; }
      }
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
      pasB.disabled = c.bitti || mesgul || bilSira();
    }
    function adi(r) { return r === 1 ? "Siyah ⚫" : "Beyaz ⚪"; }
    function siradaki(not) {
      if (c.bitti) return;
      var ek = "<small> · alınan taş: ⚫ " + st.esir[1] + " · ⚪ " + st.esir[2] + "</small>";
      if (bilSira()) {
        c.durum((not ? not + " · " : "") + "Bilgisayar düşünüyor…" + ek); mesgul = true; ciz();
        M.sonra(function () { mesgul = false; oyna(bilgisayar(st, sira, pas > 0)); }, 450);
      } else c.durum((not ? not + " · " : "") + (c.bilMi() ? "Sıra sende (" + adi(sira) + ")" : "Sıra: " + adi(sira)) + ek);
    }
    tuval.addEventListener("click", function (e) {
      if (c.bitti || mesgul || bilSira()) return;
      var r = tuval.getBoundingClientRect(), o = boy / r.width, x = (e.clientX - r.left) * o, y = (e.clientY - r.top) * o;
      var f = Math.round((x - kenar) / adim), s = Math.round((y - kenar) / adim);
      if (f < 0 || f >= N || s < 0 || s >= N) return;
      var i = s * N + f;
      if (st.b[i]) return;
      if (!dene(st.b, i, sira, st.gor)) { c.durum("Oraya oynanmaz (nefessiz kalır ya da ko). " + (c.bilMi() ? "Sıra sende." : "Sıra: " + adi(sira))); M.ses("ber"); return; }
      oyna(i);
    });
    function oyna(i) {
      if (!c.bilMi() || sira === benim()) gecmis.push({ st: st, sira: sira, pas: pas, son: son });
      var kim = c.bilMi() ? (sira === benim() ? "Sen" : "Bilgisayar") : adi(sira), not = "";
      if (i < 0) {
        pas++; not = kim + " pas dedi";
        if (pas >= 2) { bitir(); return; }
      } else {
        var d = dene(st.b, i, sira, st.gor);
        if (!d) return;
        var gor = Object.create(null); for (var k in st.gor) gor[k] = 1; gor[d.b.join("")] = 1;
        var esir = st.esir.slice(); esir[sira] += d.alinan;
        st = { b: d.b, gor: gor, esir: esir }; pas = 0; son = i;
        M.ses(d.alinan ? "al" : "tas");
        if (d.alinan) not = kim + " " + d.alinan + " taş aldı";
      }
      sira = 3 - sira;
      ciz(); siradaki(not);
    }
    function bitir() {
      var p = say(st.b), fark = p.siyah - p.beyaz, kazanan = fark > 0 ? 1 : 2;
      var metin = "Oyun bitti · ⚫ " + p.siyah + " – " + String(p.beyaz).replace(".", ",") + " ⚪ · ";
      if (c.bilMi()) c.sonuc(kazanan === benim() ? "sen" : "bil", metin + (kazanan === benim() ? "🏆 Kazandın!" : "Bilgisayar kazandı."));
      else c.sonuc(null, metin + "🏆 " + adi(kazanan) + " kazandı!");
      ciz();
    }
    function geriAl() {
      if (!gecmis.length) return;
      var g = gecmis.pop(); st = g.st; sira = g.sira; pas = g.pas; son = g.son; mesgul = false; c.bitti = false;
      ciz(); siradaki();
    }
    window.addEventListener("resize", function () { if (tuval.isConnected) { boy = 0; ciz(); } });
    basla();
  };
})();
