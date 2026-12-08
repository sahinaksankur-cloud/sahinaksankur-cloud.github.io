// ♞ Satranç (Masa Oyunları, 08.12.2026): bütün kurallar (rok, geçerken alma, terfi, şah, mat, pat, 50 hamle, yetersiz taş).
// Bilgisayar: alfa-beta arama + taş değerleri ve basit konum puanı. masa.js sekme açılınca yükler.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;

  // Tahta: 64 kare, 0 = a8 (sol üst), 63 = h1. Büyük harf beyaz, küçük harf siyah, "" boş.
  var DEGER = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
  var YON = {
    N: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]],
    B: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
    R: [[1, 0], [-1, 0], [0, 1], [0, -1]]
  };
  YON.Q = YON.K = YON.B.concat(YON.R);
  var SEKIL = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
  function renk(p) { return !p ? "" : p === p.toUpperCase() ? "w" : "b"; }
  function ic(r, f) { return r >= 0 && r < 8 && f >= 0 && f < 8; }

  function baslangic() {
    var b = [], ust = "rnbqkbnr";
    for (var i = 0; i < 64; i++) b.push("");
    for (var f = 0; f < 8; f++) { b[f] = ust[f]; b[8 + f] = "p"; b[48 + f] = "P"; b[56 + f] = ust[f].toUpperCase(); }
    return { b: b, s: "w", cs: "KQkq", ep: -1, y: 0 };
  }

  // sq karesi "kim" rengi tarafından tehdit ediliyor mu?
  function tehdit(b, sq, kim) {
    var r = sq >> 3, f = sq & 7, i, d, p;
    var pr = kim === "w" ? r + 1 : r - 1, piyon = kim === "w" ? "P" : "p";
    if (ic(pr, f - 1) && b[pr * 8 + f - 1] === piyon) return true;
    if (ic(pr, f + 1) && b[pr * 8 + f + 1] === piyon) return true;
    var at = kim === "w" ? "N" : "n", sah = kim === "w" ? "K" : "k";
    for (i = 0; i < 8; i++) {
      d = YON.N[i]; if (ic(r + d[0], f + d[1]) && b[(r + d[0]) * 8 + f + d[1]] === at) return true;
      d = YON.K[i]; if (ic(r + d[0], f + d[1]) && b[(r + d[0]) * 8 + f + d[1]] === sah) return true;
    }
    var fil = kim === "w" ? "B" : "b", kale = kim === "w" ? "R" : "r", vezir = kim === "w" ? "Q" : "q";
    for (i = 0; i < 8; i++) {
      d = YON.Q[i]; var capraz = i < 4, rr = r + d[0], ff = f + d[1];
      while (ic(rr, ff)) {
        p = b[rr * 8 + ff];
        if (p) { if (p === vezir || (capraz ? p === fil : p === kale)) return true; break; }
        rr += d[0]; ff += d[1];
      }
    }
    return false;
  }
  function sahKare(b, s) { var k = s === "w" ? "K" : "k"; for (var i = 0; i < 64; i++) if (b[i] === k) return i; return -1; }
  function sahta(st) { return tehdit(st.b, sahKare(st.b, st.s), st.s === "w" ? "b" : "w"); }

  function sozde(st) {
    var L = [], b = st.b, s = st.s, rakip = s === "w" ? "b" : "w";
    for (var sq = 0; sq < 64; sq++) {
      var p = b[sq]; if (!p || renk(p) !== s) continue;
      var P = p.toUpperCase(), r = sq >> 3, f = sq & 7, i, d, t;
      if (P === "P") {
        var yon = s === "w" ? -1 : 1, r1 = r + yon, son = s === "w" ? 0 : 7, ilk = s === "w" ? 6 : 1;
        if (ic(r1, f) && !b[r1 * 8 + f]) {
          ekle(L, sq, r1 * 8 + f, r1 === son);
          if (r === ilk && !b[(r + 2 * yon) * 8 + f]) L.push({ f: sq, t: (r + 2 * yon) * 8 + f });
        }
        for (i = -1; i <= 1; i += 2) {
          if (!ic(r1, f + i)) continue;
          t = r1 * 8 + f + i;
          if (b[t] && renk(b[t]) === rakip) ekle(L, sq, t, r1 === son);
          else if (t === st.ep) L.push({ f: sq, t: t, k: "ep" });
        }
      } else if (P === "N" || P === "K") {
        for (i = 0; i < 8; i++) {
          d = YON[P][i]; if (!ic(r + d[0], f + d[1])) continue;
          t = (r + d[0]) * 8 + f + d[1];
          if (!b[t] || renk(b[t]) === rakip) L.push({ f: sq, t: t });
        }
        if (P === "K") {
          var ev = s === "w" ? 60 : 4, kk = s === "w" ? "K" : "k", kq = s === "w" ? "Q" : "q", kale = s === "w" ? "R" : "r";
          if (sq === ev && !tehdit(b, ev, rakip)) {
            if (st.cs.indexOf(kk) >= 0 && !b[ev + 1] && !b[ev + 2] && b[ev + 3] === kale && !tehdit(b, ev + 1, rakip) && !tehdit(b, ev + 2, rakip)) L.push({ f: sq, t: ev + 2, k: "rok" });
            if (st.cs.indexOf(kq) >= 0 && !b[ev - 1] && !b[ev - 2] && !b[ev - 3] && b[ev - 4] === kale && !tehdit(b, ev - 1, rakip) && !tehdit(b, ev - 2, rakip)) L.push({ f: sq, t: ev - 2, k: "rok" });
          }
        }
      } else {
        var dl = YON[P];
        for (i = 0; i < dl.length; i++) {
          d = dl[i]; var rr = r + d[0], ff = f + d[1];
          while (ic(rr, ff)) {
            t = rr * 8 + ff;
            if (!b[t]) L.push({ f: sq, t: t });
            else { if (renk(b[t]) === rakip) L.push({ f: sq, t: t }); break; }
            rr += d[0]; ff += d[1];
          }
        }
      }
    }
    return L;
  }
  function ekle(L, f, t, terfi) {
    if (terfi) { ["Q", "R", "B", "N"].forEach(function (p) { L.push({ f: f, t: t, p: p }); }); }
    else L.push({ f: f, t: t });
  }

  function yap(st, m) {
    var b = st.b.slice(), p = b[m.f], alinan = b[m.t], s = st.s;
    b[m.t] = p; b[m.f] = "";
    if (m.k === "ep") { b[m.t + (s === "w" ? 8 : -8)] = ""; alinan = s === "w" ? "p" : "P"; }
    if (m.k === "rok") {
      if (m.t === 62) { b[61] = b[63]; b[63] = ""; } else if (m.t === 58) { b[59] = b[56]; b[56] = ""; }
      else if (m.t === 6) { b[5] = b[7]; b[7] = ""; } else if (m.t === 2) { b[3] = b[0]; b[0] = ""; }
    }
    if (m.p) b[m.t] = s === "w" ? m.p : m.p.toLowerCase();
    var cs = st.cs;
    if (p === "K") cs = cs.replace("K", "").replace("Q", "");
    if (p === "k") cs = cs.replace("k", "").replace("q", "");
    if (m.f === 63 || m.t === 63) cs = cs.replace("K", "");
    if (m.f === 56 || m.t === 56) cs = cs.replace("Q", "");
    if (m.f === 7 || m.t === 7) cs = cs.replace("k", "");
    if (m.f === 0 || m.t === 0) cs = cs.replace("q", "");
    var ep = (p === "P" || p === "p") && Math.abs(m.t - m.f) === 16 ? (m.f + m.t) / 2 : -1;
    return { b: b, s: s === "w" ? "b" : "w", cs: cs, ep: ep, y: alinan || p === "P" || p === "p" ? 0 : st.y + 1, al: alinan };
  }
  function yasal(st) {
    return sozde(st).filter(function (m) { var n = yap(st, m); return !tehdit(n.b, sahKare(n.b, st.s), n.s); });
  }
  function yetersiz(b) {
    var kalan = [];
    for (var i = 0; i < 64; i++) if (b[i] && b[i].toUpperCase() !== "K") { var P = b[i].toUpperCase(); if (P === "P" || P === "R" || P === "Q") return false; kalan.push(P); }
    return kalan.length <= 1;
  }

  // ---- Değerlendirme (beyaz açısından) ----
  function konum(P, sq, beyaz) {
    var r = sq >> 3, f = sq & 7, ileri = beyaz ? 6 - r : r - 1, merkez = 3.5 - Math.abs(f - 3.5) + 3.5 - Math.abs(r - 3.5);
    if (P === "P") return ileri * 8 + (f >= 2 && f <= 5 ? ileri * 3 : 0);
    if (P === "N") return merkez * 6 - 14;
    if (P === "B") return merkez * 4 - 6;
    if (P === "Q") return merkez * 1.5;
    if (P === "R") return (beyaz ? r === 1 : r === 6) ? 12 : 0;
    if (P === "K") return (beyaz ? r === 7 : r === 0) ? (f <= 2 || f >= 6 ? 18 : 0) : -20;
    return 0;
  }
  function puan(b) {
    var t = 0;
    for (var i = 0; i < 64; i++) {
      var p = b[i]; if (!p) continue;
      var P = p.toUpperCase(), w = p === P, v = DEGER[P] + konum(P, i, w);
      t += w ? v : -v;
    }
    return t;
  }
  function sirala(st, L) {
    L.forEach(function (m) { var a = st.b[m.t]; m.o = (a ? DEGER[a.toUpperCase()] * 10 - DEGER[st.b[m.f].toUpperCase()] / 10 : 0) + (m.p ? 800 : 0); });
    L.sort(function (a, b) { return b.o - a.o; });
    return L;
  }
  var dugum = 0, DUGUM_SINIR = 180000;
  function sakin(st, al, be, d) {
    dugum++;
    var v = puan(st.b) * (st.s === "w" ? 1 : -1);
    if (v >= be) return v;
    if (v > al) al = v;
    if (d <= 0 || dugum > DUGUM_SINIR) return v;
    var L = sirala(st, sozde(st).filter(function (m) { return st.b[m.t] || m.k === "ep"; }));
    for (var i = 0; i < L.length; i++) {
      var n = yap(st, L[i]);
      if (tehdit(n.b, sahKare(n.b, st.s), n.s)) continue;
      var s = -sakin(n, -be, -al, d - 1);
      if (s >= be) return s;
      if (s > al) al = s;
    }
    return al;
  }
  function ara(st, d, al, be, ply, gurultu) {
    dugum++;
    if (d <= 0) return gurultu ? puan(st.b) * (st.s === "w" ? 1 : -1) : sakin(st, al, be, 4);
    var L = sirala(st, yasal(st));
    if (!L.length) return sahta(st) ? -100000 + ply : 0;
    if (st.y >= 100) return 0;
    var en = -1e9;
    for (var i = 0; i < L.length; i++) {
      var v = -ara(yap(st, L[i]), d - 1, -be, -al, ply + 1, gurultu);
      if (v > en) en = v;
      if (en > al) al = en;
      if (al >= be) break;
    }
    return en;
  }
  function bilgisayar(st, sv) {
    var d = sv === "kolay" ? 1 : sv === "orta" ? 2 : 4, gur = sv === "kolay" ? 90 : sv === "orta" ? 25 : 0;
    var L = sirala(st, yasal(st)), en = -1e9, eniyi = L[0];
    dugum = 0;
    for (var i = 0; i < L.length; i++) {
      var v = -ara(yap(st, L[i]), d - 1, -1e9, -en + gur, 1, sv === "kolay") + (gur ? Math.random() * gur : 0);
      if (v > en) { en = v; eniyi = L[i]; }
    }
    return eniyi;
  }
  if (window.location && /[?&]test=1/.test(location.search)) window.KK_SATRANC = { baslangic: baslangic, yasal: yasal, yap: yap, sahta: sahta };

  // ---- Arayüz ----
  M.oyunlar.satranc = function (kap) {
    var st, secili = -1, hedefler = [], son = null, gecmis = [], mesgul = false, terfiBekle = null;
    var c = M.cerceve(kap, "satranc", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true },
                 { ad: "renk", liste: [["w", "♔ Beyaz"], ["b", "♚ Siyah"]], vars: "w", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li>Taşına dokun, gidebileceği kareler noktayla gösterilir; kareye dokun.</li>" +
        "<li>Rok: şahını iki kare kaleye doğru götür. Geçerken alma ve piyon terfisi (vezir, kale, fil, at) de var.</li>" +
        "<li>Şahı tehdit altında kalan ve kurtaramayan kaybeder (<b>mat</b>). Sırası gelen hiçbir yasal hamle yapamıyor ama şahı tehdit altında değilse <b>pat</b>: berabere.</li>" +
        "<li>Yalnızca şahlar (ya da şah + tek fil/at) kalırsa, ya da 50 hamle boyunca taş alınmaz ve piyon oynanmazsa berabere.</li>" +
        "<li>↩️ Geri al son hamleni geri alır.</li></ul>"
    }, basla);
    var tahta = M.el("div", "st-tahta"), kareler = [];
    for (var i = 0; i < 64; i++) { var k = M.el("button", "st-kare"); k.type = "button"; k.addEventListener("click", tikla); tahta.appendChild(k); kareler.push(k); }
    var terfi = M.el("div", "st-terfi"); terfi.hidden = true;
    c.alan.appendChild(tahta); c.alan.appendChild(terfi);

    function benim() { return c.ayar.renk || "w"; }
    function bilSira() { return c.bilMi() && st.s !== benim(); }
    function basla() {
      st = baslangic(); secili = -1; hedefler = []; son = null; gecmis = []; mesgul = false; terfiBekle = null; terfi.hidden = true; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/satranc-" + (c.bilMi() ? c.ayar.sv : "iki"), "Satranç başladı");
    }
    function ciz() {
      var ters = c.bilMi() && benim() === "b", sahSq = sahta(st) ? sahKare(st.b, st.s) : -1;
      for (var g = 0; g < 64; g++) {
        var sq = ters ? 63 - g : g, k = kareler[g], p = st.b[sq], r = sq >> 3, f = sq & 7;
        k.dataset.sq = sq;
        k.className = "st-kare " + ((r + f) % 2 ? "koyu" : "acik") +
          (sq === secili ? " secili" : "") + (son && (sq === son.f || sq === son.t) ? " son" : "") +
          (hedefler.indexOf(sq) >= 0 ? (p ? " hedef al" : " hedef") : "") + (sq === sahSq ? " sah" : "");
        var h = p ? "<span class='st-tas " + (renk(p) === "w" ? "beyaz" : "siyah") + "'>" + SEKIL[p.toUpperCase()] + "︎</span>" : "";
        var satirSon = ters ? f === 7 : f === 0, altSatir = ters ? r === 0 : r === 7;
        if (satirSon) h += "<i class='st-r'>" + (8 - r) + "</i>";
        if (altSatir) h += "<i class='st-f'>" + "abcdefgh"[f] + "</i>";
        k.innerHTML = h;
      }
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
    }
    function siradaki() {
      var L = yasal(st), kim = st.s === "w" ? "Beyaz" : "Siyah";
      if (!L.length) {
        if (sahta(st)) {
          var kazanan = st.s === "w" ? "b" : "w";
          c.sonuc(c.bilMi() ? (kazanan === benim() ? "sen" : "bil") : null, "♚ Şah mat! " + (kazanan === "w" ? "Beyaz" : "Siyah") + " kazandı." + (c.bilMi() ? (kazanan === benim() ? " 🏆" : "") : " 🏆"));
        } else c.sonuc(c.bilMi() ? "ber" : null, "Pat: berabere.");
        ciz(); return;
      }
      if (yetersiz(st.b)) { c.sonuc(c.bilMi() ? "ber" : null, "Mat edecek taş kalmadı: berabere."); ciz(); return; }
      if (st.y >= 100) { c.sonuc(c.bilMi() ? "ber" : null, "50 hamle kuralı: berabere."); ciz(); return; }
      var sah = sahta(st) ? "<b>Şah!</b> " : "";
      if (bilSira()) {
        c.durum(sah + "Bilgisayar düşünüyor…"); mesgul = true; ciz();
        M.sonra(function () { var m = bilgisayar(st, c.ayar.sv); mesgul = false; oyna(m); }, 350);
      } else c.durum(sah + (c.bilMi() ? "Sıra sende (" + (benim() === "w" ? "beyaz" : "siyah") + ")" : "Sıra: " + kim));
    }
    function tikla(e) {
      if (c.bitti || mesgul || terfiBekle || bilSira()) return;
      var sq = +e.currentTarget.dataset.sq, p = st.b[sq];
      if (secili >= 0 && hedefler.indexOf(sq) >= 0) {
        var adaylar = yasal(st).filter(function (m) { return m.f === secili && m.t === sq; });
        if (adaylar.length > 1) { terfiSor(adaylar); return; }
        gecmis.push(st); oyna(adaylar[0]); return;
      }
      if (p && renk(p) === st.s) {
        secili = sq === secili ? -1 : sq;
        hedefler = secili < 0 ? [] : yasal(st).filter(function (m) { return m.f === sq; }).map(function (m) { return m.t; });
        M.ses("tik");
      } else { secili = -1; hedefler = []; }
      ciz();
    }
    function terfiSor(adaylar) {
      terfiBekle = adaylar; terfi.innerHTML = "<span>Piyon ne olsun?</span>";
      ["Q", "R", "B", "N"].forEach(function (P) {
        var b = M.el("button", "st-tas " + (st.s === "w" ? "beyaz" : "siyah"), SEKIL[P] + "︎"); b.type = "button";
        b.addEventListener("click", function () {
          var m = terfiBekle.filter(function (x) { return x.p === P; })[0];
          terfiBekle = null; terfi.hidden = true; gecmis.push(st); oyna(m);
        });
        terfi.appendChild(b);
      });
      terfi.hidden = false;
    }
    function oyna(m) {
      var n = yap(st, m);
      M.ses(n.al ? "al" : "tas");
      st = n; son = m; secili = -1; hedefler = [];
      ciz(); siradaki();
    }
    function geriAl() {
      if (!gecmis.length || mesgul) return;
      st = gecmis.pop(); son = null; secili = -1; hedefler = []; c.bitti = false; terfiBekle = null; terfi.hidden = true;
      ciz(); siradaki();
    }
    basla();
  };
})();
