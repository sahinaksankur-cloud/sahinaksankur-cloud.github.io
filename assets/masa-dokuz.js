// 🔳 Dokuz Taş (Masa Oyunları, 08.12.2026): 24 nokta. Önce 9'ar taş konur, sonra komşu noktaya kaydırılır, 3 taş kalınca uçulur.
// Üçlü (dizi) kuran rakibin bir taşını alır. Taşı 2'ye inen ya da hamlesi kalmayan kaybeder. Bilgisayar: alfa-beta.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var NOKTA = [[0, 0], [3, 0], [6, 0], [1, 1], [3, 1], [5, 1], [2, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [1, 5], [3, 5], [5, 5], [0, 6], [3, 6], [6, 6]];
  var KOMSU = [[1, 9], [0, 2, 4], [1, 14], [4, 10], [1, 3, 5, 7], [4, 13], [7, 11], [4, 6, 8], [7, 12], [0, 10, 21], [3, 9, 11, 18], [6, 10, 15], [8, 13, 17], [5, 12, 14, 20], [2, 13, 23], [11, 16], [15, 17, 19], [12, 16], [10, 19], [16, 18, 20, 22], [13, 19], [9, 22], [19, 21, 23], [14, 22]];
  var DIZI = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20], [21, 22, 23], [0, 9, 21], [3, 10, 18], [6, 11, 15], [1, 4, 7], [16, 19, 22], [8, 12, 17], [5, 13, 20], [2, 14, 23]];
  var NOKTA_DIZI = []; for (var q = 0; q < 24; q++) NOKTA_DIZI.push(DIZI.filter(function (d) { return d.indexOf(q) >= 0; }));

  function dizide(b, i) { var r = b[i]; return NOKTA_DIZI[i].some(function (d) { return b[d[0]] === r && b[d[1]] === r && b[d[2]] === r; }); }
  function sayi(b, r) { var n = 0; for (var i = 0; i < 24; i++) if (b[i] === r) n++; return n; }
  // Durum: { b, el: [_, siyahElde, beyazElde], s: sıra }
  function alinabilir(b, r) {
    var rakip = 3 - r, L = [], hepsi = [];
    for (var i = 0; i < 24; i++) if (b[i] === rakip) { hepsi.push(i); if (!dizide(b, i)) L.push(i); }
    return L.length ? L : hepsi;
  }
  // Hamle: { f: kaynak (-1 = elden koyma), t: hedef, a: alınan (-1 yok) }
  function hamleler(st) {
    var b = st.b, r = st.s, L = [], kaynak = [];
    if (st.el[r] > 0) { for (var i = 0; i < 24; i++) if (!b[i]) kaynak.push([-1, i]); }
    else {
      var uc = sayi(b, r) === 3;
      for (var f = 0; f < 24; f++) if (b[f] === r) {
        if (uc) { for (var t = 0; t < 24; t++) if (!b[t]) kaynak.push([f, t]); }
        else KOMSU[f].forEach(function (t) { if (!b[t]) kaynak.push([f, t]); });
      }
    }
    kaynak.forEach(function (k) {
      var n = b.slice(); if (k[0] >= 0) n[k[0]] = 0; n[k[1]] = r;
      if (dizide(n, k[1])) alinabilir(n, r).forEach(function (a) { L.push({ f: k[0], t: k[1], a: a }); });
      else L.push({ f: k[0], t: k[1], a: -1 });
    });
    return L;
  }
  function yap(st, m) {
    var b = st.b.slice(), r = st.s, el = st.el.slice();
    if (m.f >= 0) b[m.f] = 0; else el[r]--;
    b[m.t] = r; if (m.a >= 0) b[m.a] = 0;
    return { b: b, el: el, s: 3 - r, y: m.a >= 0 ? 0 : (st.y || 0) + 1 };
  }
  function kaybetti(st) { var r = st.s; return (st.el[r] === 0 && sayi(st.b, r) < 3) || !hamleler(st).length; }
  function deger(st, r) {
    var b = st.b, t = (sayi(b, r) + st.el[r] - sayi(b, 3 - r) - st.el[3 - r]) * 100;
    DIZI.forEach(function (d) {
      var a = 0, o = 0; d.forEach(function (i) { if (b[i] === r) a++; else if (b[i] === 3 - r) o++; });
      if (a === 3) t += 8; else if (o === 3) t -= 8; else if (a === 2 && !o) t += 6; else if (o === 2 && !a) t -= 6;
    });
    var m = 0; for (var i = 0; i < 24; i++) if (b[i]) KOMSU[i].forEach(function (k) { if (!b[k]) m += b[i] === r ? 1 : -1; });
    return t + m;
  }
  var dugum = 0;
  function ara(st, d, al, be, ply) {
    if (kaybetti(st)) return -10000 + ply;
    if (++dugum > 250000) d = 0;
    if (st.y >= 60) return 0;
    if (!d) return deger(st, st.s);
    var L = hamleler(st);
    L.sort(function (x, y) { return (y.a >= 0) - (x.a >= 0); });
    var en = -1e9;
    for (var i = 0; i < L.length; i++) {
      var v = -ara(yap(st, L[i]), d - 1, -be, -al, ply + 1);
      if (v > en) en = v; if (en > al) al = en; if (al >= be) break;
    }
    return en;
  }
  function bilgisayar(st, sv) {
    var L = hamleler(st), d = sv === "kolay" ? 1 : sv === "orta" ? 3 : 5;
    if (sv === "zor" && L.length > 60) d = 4;
    if (st.el[st.s] > 0) d = Math.min(d, sv === "zor" ? 3 : 2);
    dugum = 0;
    var en = -1e9, eniyi = [];
    L.forEach(function (m) {
      var v = -ara(yap(st, m), d - 1, -1e9, 1e9, 1) + (sv === "kolay" ? Math.random() * 120 : 0);
      if (v > en) { en = v; eniyi = [m]; } else if (v === en) eniyi.push(m);
    });
    return eniyi[Math.floor(Math.random() * eniyi.length)];
  }

  M.oyunlar.dokuz = function (kap) {
    var st, secili, bekleyen, mesgul, gecmis, son;
    var c = M.cerceve(kap, "dokuz", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true },
                 { ad: "renk", liste: [["1", "⚫ İlk ben"], ["2", "⚪ İkinci"]], vars: "1", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li><b>1. Koyma:</b> Sırayla 9'ar taş boş noktalara konur.</li><li><b>2. Kaydırma:</b> Taşlar bitince, bir taşını çizgi boyunca komşu boş noktaya kaydırırsın.</li>" +
        "<li><b>3. Uçma:</b> 3 taşın kalınca istediğin boş noktaya uçabilirsin.</li>" +
        "<li>Bir çizgi üstünde <b>üç taşını dizersen</b> (üçlü) rakibin bir taşını alırsın. Üçlüdeki taşlar alınamaz (rakibin bütün taşları üçlüdeyse alınabilir).</li>" +
        "<li>Taşı 2'ye inen ya da kaydıracak yeri kalmayan kaybeder. 60 hamle boyunca taş alınmazsa berabere.</li></ul>"
    }, basla);
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "-0.6 -0.6 7.2 7.2"); svg.setAttribute("class", "dt-tahta");
    var h = "";
    [[0, 6], [1, 5], [2, 4]].forEach(function (k) { h += "<rect x='" + k[0] + "' y='" + k[0] + "' width='" + (k[1] - k[0]) + "' height='" + (k[1] - k[0]) + "' class='dt-cizgi'/>"; });
    h += "<path d='M3 0V2M3 4V6M0 3H2M4 3H6' class='dt-cizgi'/>";
    NOKTA.forEach(function (p, i) { h += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='0.12' class='dt-nokta'/><circle cx='" + p[0] + "' cy='" + p[1] + "' r='0.36' class='dt-tas' data-i='" + i + "'/>"; });
    svg.innerHTML = h;
    var eller = M.el("div", "dt-el");
    c.alan.appendChild(eller); c.alan.appendChild(svg);
    var taslar = svg.querySelectorAll(".dt-tas");
    svg.addEventListener("click", function (e) { var t = e.target.closest(".dt-tas"); if (t) tikla(+t.getAttribute("data-i")); });

    function benim() { return +(c.ayar.renk || 1); }
    function bilSira() { return c.bilMi() && st.s !== benim(); }
    function basla() {
      var b = []; for (var i = 0; i < 24; i++) b.push(0);
      st = { b: b, el: [0, 9, 9], s: 1, y: 0 }; secili = -1; bekleyen = null; mesgul = false; gecmis = []; son = null; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/dokuz-" + (c.bilMi() ? c.ayar.sv : "iki"), "Dokuz Taş başladı");
    }
    function ciz() {
      var L = c.bitti || mesgul || bilSira() ? [] : hamleler(st), olur = {};
      if (bekleyen) bekleyen.forEach(function (m) { olur[m.a] = "al"; });
      else if (secili >= 0) L.forEach(function (m) { if (m.f === secili) olur[m.t] = "git"; });
      else L.forEach(function (m) { if (m.f < 0) olur[m.t] = "git"; else olur[m.f] = "sec"; });
      for (var i = 0; i < 24; i++) {
        var r = (bekleyen && bekleyen.ara) ? bekleyen.ara.b[i] : st.b[i];
        taslar[i].setAttribute("class", "dt-tas" + (r === 1 ? " s" : r === 2 ? " b" : "") + (olur[i] ? " " + olur[i] : "") + (i === secili ? " secili" : "") +
          (son && (i === son.t || i === son.f) ? " son" : "") + (r && dizide(bekleyen && bekleyen.ara ? bekleyen.ara.b : st.b, i) ? " dizi" : ""));
      }
      var ad1 = c.bilMi() ? (benim() === 1 ? "Sen" : "Bilgisayar") : "⚫", ad2 = c.bilMi() ? (benim() === 2 ? "Sen" : "Bilgisayar") : "⚪";
      eller.innerHTML = "<span>⚫ " + ad1 + ": elde " + st.el[1] + ", tahtada " + sayi(st.b, 1) + "</span><span>⚪ " + ad2 + ": elde " + st.el[2] + ", tahtada " + sayi(st.b, 2) + "</span>";
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
    }
    function adi(r) { return r === 1 ? "⚫" : "⚪"; }
    function asama() { return st.el[st.s] > 0 ? "taş koy" : sayi(st.b, st.s) === 3 ? "uç (istediğin yere)" : "taş kaydır"; }
    function siradaki(not) {
      if (kaybetti(st)) {
        var kaz = 3 - st.s, neden = st.el[st.s] === 0 && sayi(st.b, st.s) < 3 ? "2 taşı kaldı" : "hamlesi kalmadı";
        if (c.bilMi()) c.sonuc(kaz === benim() ? "sen" : "bil", kaz === benim() ? "🏆 Kazandın! Rakibin " + neden + "." : "Bilgisayar kazandı: " + neden + ".");
        else c.sonuc(null, "🏆 " + adi(kaz) + " kazandı! " + adi(st.s) + " oyuncunun " + neden + ".");
        ciz(); return;
      }
      if (st.y >= 60) { c.sonuc(c.bilMi() ? "ber" : null, "60 hamledir taş alınmadı: berabere."); ciz(); return; }
      if (bilSira()) {
        c.durum((not ? not + " · " : "") + "Bilgisayar düşünüyor…"); mesgul = true; ciz();
        M.sonra(function () { mesgul = false; oyna(bilgisayar(st, c.ayar.sv)); }, 450);
      } else { c.durum((not ? not + " · " : "") + (c.bilMi() ? "Sıra sende: " : "Sıra " + adi(st.s) + ": ") + asama()); ciz(); }
    }
    function tikla(i) {
      if (c.bitti || mesgul || bilSira()) return;
      var L = hamleler(st);
      if (bekleyen) {
        var m = bekleyen.filter(function (x) { return x.a === i; })[0];
        if (m) { bekleyen = null; gecmis.push(st); oyna(m); }
        return;
      }
      if (st.b[i] === st.s && st.el[st.s] === 0) { secili = secili === i ? -1 : i; M.ses("tik"); ciz(); return; }
      var f = st.el[st.s] > 0 ? -1 : secili;
      var uy = L.filter(function (m) { return m.f === f && m.t === i; });
      if (!uy.length) return;
      if (uy[0].a < 0) { gecmis.push(st); oyna(uy[0]); return; }
      var ara = { b: st.b.slice() }; if (f >= 0) ara.b[f] = 0; ara.b[i] = st.s;
      bekleyen = uy; bekleyen.ara = ara; secili = -1;
      M.ses("al"); c.durum("🎉 Üçlü kurdun! Rakibin almak istediğin taşına dokun."); ciz();
    }
    function oyna(m) {
      var kim = c.bilMi() ? (st.s === benim() ? "Sen" : "Bilgisayar") : adi(st.s);
      st = yap(st, m); son = m; secili = -1;
      M.ses(m.a >= 0 ? "al" : "tas");
      siradaki(m.a >= 0 ? kim + " üçlü kurup bir taş aldı" : "");
    }
    function geriAl() {
      if (!gecmis.length) return;
      st = gecmis.pop(); secili = -1; bekleyen = null; son = null; mesgul = false; c.bitti = false;
      siradaki();
    }
    basla();
  };
})();
