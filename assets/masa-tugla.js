// 🧱 Tuğla Yolu (Masa Oyunları): 7×7, iki kişi ya da bilgisayara karşı (Kolay, Orta, Zor), 4 renkten ikisi. Sırada bir iş: yürü, tuğla dik (7) ya da çekiçle tuğla kır (1).
// Tuğla iki kare boyunda, dikenin de yolunu keser; iki oyuncunun da yolu açık kalmalı. Karşı kenara ilk varan kazanır.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var N = 7, TUGLA = 7, C = 88, G = 20, P = C + G, X0 = 22, Y0 = 46, BW = N * C + (N - 1) * G, KAL = G + 8;
  var RENK = { mavi: ["Mavi", "#1d5fbf", "#123f82", "#5b93e6"], kirmizi: ["Kırmızı", "#c62839", "#861523", "#ec6f7c"], sari: ["Sarı", "#f2b41b", "#8a5b00", "#ffd96b"], mor: ["Mor", "#7a3fb5", "#4a1f78", "#ae7fdd"] };
  var YON = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // ---- Kurallar ---- d: tuğlalar [{t:"H"|"V", r, c, o}]; H r/r+1 satırları arasında c ve c+1'i, V c/c+1 sütunları arasında r ve r+1'i keser
  function var1(d, t, r, c) { return d.some(function (x) { return x.t === t && x.r === r && x.c === c; }); }
  function icinde(r, c) { return r >= 0 && r < N && c >= 0 && c < N; }
  function acik(d, r, c, y) {
    var r2 = r + y[0], c2 = c + y[1], u;
    if (!icinde(r2, c2)) return false;
    if (y[0]) { u = Math.min(r, r2); return !var1(d, "H", u, c) && !var1(d, "H", u, c - 1); }
    u = Math.min(c, c2); return !var1(d, "V", r, u) && !var1(d, "V", r - 1, u);
  }
  function hedefSatir(o) { return o === 0 ? 0 : N - 1; }
  function yolVar(d, p, o) {
    var k = [p], g = {}; g[p] = 1;
    for (var i = 0; i < k.length; i++) {
      if (k[i][0] === hedefSatir(o)) return true;
      YON.forEach(function (y) { var n = [k[i][0] + y[0], k[i][1] + y[1]]; if (!g[n] && acik(d, k[i][0], k[i][1], y)) { g[n] = 1; k.push(n); } });
    }
    return false;
  }
  function adimlar(d, p, q) {   // p: yürüyen, q: rakip
    var L = [];
    YON.forEach(function (y) {
      if (!acik(d, p[0], p[1], y)) return;
      var n = [p[0] + y[0], p[1] + y[1]];
      if (n[0] !== q[0] || n[1] !== q[1]) { L.push(n); return; }
      if (acik(d, n[0], n[1], y)) { L.push([n[0] + y[0], n[1] + y[1]]); return; }
      YON.forEach(function (z) { if (!!z[0] !== !!y[0] && acik(d, n[0], n[1], z)) L.push([n[0] + z[0], n[1] + z[1]]); });
    });
    return L;
  }
  function neden(d, piyon, w) {   // dikilemiyorsa sebebi, dikilebiliyorsa ""
    var yan = w.t === "H" ? [0, 1] : [1, 0];
    if (var1(d, w.t, w.r, w.c) || var1(d, w.t, w.r + yan[0], w.c + yan[1]) || var1(d, w.t, w.r - yan[0], w.c - yan[1]) || var1(d, w.t === "H" ? "V" : "H", w.r, w.c)) return "Burada başka tuğla var.";
    var y = d.concat([w]);
    return yolVar(y, piyon[0], 0) && yolVar(y, piyon[1], 1) ? "" : "Bu tuğla bir oyuncunun yolunu tamamen kapatıyor.";
  }

  // ---- Bilgisayar ---- kareler 0..48, tuğlalar H/V dizisinde r*7+c; puan: rakibin kalan yolu − benim kalan yolum
  var YK = [-N, N, -1, 1], kuyruk = new Int8Array(49);
  function gec(T, a, y) {   // a karesinden y yönüne açık mı, varılan kare ya da -1
    var r = a / N | 0, k = a % N;
    if (y < 2) { if (y ? r === N - 1 : !r) return -1; var h = (y ? r : r - 1) * N + k; return T.H[h] || (k && T.H[h - 1]) ? -1 : a + YK[y]; }
    if (y === 3 ? k === N - 1 : !k) return -1; var v = r * N + (y === 3 ? k : k - 1); return T.V[v] || (r && T.V[v - N]) ? -1 : a + YK[y];
  }
  function uzaklik(T, o) {   // bütün karelerin o oyuncusunun hedefine uzaklığı
    var D = new Int8Array(49).fill(-1), i, n = 0, y, b;
    for (i = 0; i < N; i++) { b = (o ? N - 1 : 0) * N + i; D[b] = 0; kuyruk[n++] = b; }
    for (i = 0; i < n; i++) for (y = 0; y < 4; y++) { b = gec(T, kuyruk[i], y); if (b >= 0 && D[b] < 0) { D[b] = D[kuyruk[i]] + 1; kuyruk[n++] = b; } }
    return D;
  }
  function kareler(T, o) {
    var L = [], a = T.p[o], q = T.p[1 - o], y, z, b, e;
    for (y = 0; y < 4; y++) {
      b = gec(T, a, y); if (b < 0) continue; if (b !== q) { L.push(b); continue; }
      e = gec(T, q, y); if (e >= 0) { L.push(e); continue; }
      for (z = 0; z < 4; z++) if ((z < 2) !== (y < 2)) { e = gec(T, q, z); if (e >= 0) L.push(e); }
    }
    return L;
  }
  function bos(T, t, i) { return !T.H[i] && !T.V[i] && (t === "H" ? !(i % N && T.H[i - 1]) && !T.H[i + 1] : !(i >= N && T.V[i - N]) && !T.V[i + N]); }
  function puan(T, o) {
    var a = uzaklik(T, o)[T.p[o]], b = uzaklik(T, 1 - o)[T.p[1 - o]];
    return a < 0 || b < 0 ? null : !a ? 500 : !b ? -500 : b - a + 0.3 * (T.k[o] - T.k[1 - o]) + 1.3 * (T.c[o] - T.c[1 - o]);
  }
  function uygula(T, o, m) { if (m.t === "Y") { m.e = T.p[o]; T.p[o] = m.i; } else if (m.kir) { T[m.t][m.i] = 0; T.c[o]--; } else { T[m.t][m.i] = 1; T.k[o]--; } }
  function geri(T, o, m) { if (m.t === "Y") T.p[o] = m.e; else if (m.kir) { T[m.t][m.i] = 1; T.c[o]++; } else { T[m.t][m.i] = 0; T.k[o]++; } }
  function hamleler(T, o) {   // yürüyüşler, rakibin en kısa yolunu kesen tuğlalar, yolumu kısaltan çekiç; iyiden kötüye
    var L = kareler(T, o).map(function (b) { return { t: "Y", i: b }; }), D, a, y, b, i, g = {};
    function duvarEkle(t, r, k) { var j = r * N + k; if (r >= 0 && k >= 0 && r < N - 1 && k < N - 1 && !g[t + j] && bos(T, t, j)) { g[t + j] = 1; L.push({ t: t, i: j }); } }
    if (T.k[o]) {
      D = uzaklik(T, 1 - o); a = T.p[1 - o];
      while (D[a] > 0) {
        for (y = 0; y < 4; y++) { b = gec(T, a, y); if (b >= 0 && D[b] === D[a] - 1) break; }
        var r = a / N | 0, k = a % N; if (y < 2) { duvarEkle("H", y ? r : r - 1, k); duvarEkle("H", y ? r : r - 1, k - 1); } else { duvarEkle("V", r, y === 3 ? k : k - 1); duvarEkle("V", r - 1, y === 3 ? k : k - 1); }
        a = b;
      }
    }
    if (T.c[o]) for (i = 0; i < 42; i++) { if (T.H[i]) L.push({ t: "H", i: i, kir: 1 }); if (T.V[i]) L.push({ t: "V", i: i, kir: 1 }); }
    L = L.filter(function (m) { uygula(T, o, m); m.v = puan(T, o); geri(T, o, m); return m.v !== null; });
    return L.sort(function (x, z) { return z.v - x.v; });
  }
  function ara(T, o, der, alfa, beta, son) {
    if (Date.now() > son) throw 0;
    var L = hamleler(T, o), en = -1e9, i, v;
    for (i = 0; i < L.length && i < 12; i++) {
      if (L[i].v === 500) return 500 + der;
      if (der > 1) { uygula(T, o, L[i]); try { v = -ara(T, 1 - o, der - 1, -beta, -alfa, son); } finally { geri(T, o, L[i]); } } else v = L[i].v;
      if (v > en) en = v; if (v > alfa) alfa = v; if (alfa >= beta) break;
    }
    return en;
  }
  function dusun(S, sv, sure) {   // → { is: "yuru", r, c } | { is: "dik" | "kir", w: {t, r, c} }
    var o = S.sira, T = { H: new Int8Array(56), V: new Int8Array(56), p: S.p.map(function (x) { return x[0] * N + x[1]; }), k: S.kalan.slice(), c: S.cekic.slice() }, L, m, y, der, son;
    S.d.forEach(function (w) { T[w.t][w.r * N + w.c] = 1; });
    L = hamleler(T, o); y = L.filter(function (x) { return x.t === "Y"; }); m = L[0];
    if (sv === "kolay") { var w = L.filter(function (x) { return x.t !== "Y" && !x.kir; }); if (m.v !== 500 && y.length) m = w.length && Math.random() < 0.22 ? w[Math.floor(Math.random() * Math.min(5, w.length))] : Math.random() < 0.25 ? y[Math.floor(Math.random() * y.length)] : y[0]; }
    else if (m.v !== 500) {
      L.forEach(function (x) { x.s = x.v + Math.random() * (sv === "orta" ? 1.2 : 0.05); }); L.sort(function (a, b) { return b.s - a.s; }); m = L[0];
      if (sv === "zor") {
        L = L.slice(0, 24); son = Date.now() + (sure || 600);
        try {
          for (der = 1; der < 7; der++) {
            var en = null, alfa = -1e9;
            L.forEach(function (x) { uygula(T, o, x); var v; try { v = -ara(T, 1 - o, der, -1e9, -alfa, son); } finally { geri(T, o, x); } if (v > alfa) { alfa = v; en = x; } });
            m = en; L = [en].concat(L.filter(function (x) { return x !== en; })); if (Math.abs(alfa) > 400) break;
          }
        } catch (e) { if (e !== 0) throw e; }
      }
    }
    return m.t === "Y" ? { is: "yuru", r: m.i / N | 0, c: m.i % N } : { is: m.kir ? "kir" : "dik", w: { t: m.t, r: m.i / N | 0, c: m.i % N } };
  }
  M.tugla = { adimlar: adimlar, neden: neden, yolVar: yolVar, dusun: dusun };

  // ---- Çizim ----
  function tuglaCiz(x, y, w, h, renk) {
    var R = RENK[renk], yat = w > h, L = yat ? w : h, T = yat ? h : w, u = Math.max(2, Math.round(L / 49)), sat = (T - 6) / 2, b = (L - 4) / u;
    var s = "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='4' fill='" + R[2] + "'/>";
    for (var k = 0; k < 2; k++) {
      var kes = [0]; for (var i = 0; i < (k ? u : u - 1); i++) kes.push(b * (i + (k ? 0.5 : 1))); kes.push(L - 4);
      for (var j = 0; j < kes.length - 1; j++) {
        var a = 3 + kes[j], q = 2 + k * (sat + 2), e = kes[j + 1] - kes[j] - 2;
        s += "<rect x='" + (x + (yat ? a : q)) + "' y='" + (y + (yat ? q : a)) + "' width='" + (yat ? e : sat) + "' height='" + (yat ? sat : e) + "' rx='2' fill='" + ((j + k) % 3 ? R[1] : R[3]) + "'/>";
      }
    }
    return s;
  }
  function yer(w) { return w.t === "H" ? [X0 + w.c * P, Y0 + w.r * P + C - 4, 2 * C + G, KAL] : [X0 + w.c * P + C - 4, Y0 + w.r * P, KAL, 2 * C + G]; }
  function duvar(w, renk, cls) {
    var y = yer(w);
    return "<g class='" + (cls || "") + "'><rect x='" + (y[0] + 3) + "' y='" + (y[1] + 6) + "' width='" + y[2] + "' height='" + y[3] + "' rx='4' opacity='.28'/>" + tuglaCiz(y[0], y[1], y[2], y[3], renk) + "</g>";
  }
  function cerceveCiz(w, renk) { var y = yer(w); return "<rect class='ty-kesik' x='" + (y[0] - 5) + "' y='" + (y[1] - 5) + "' width='" + (y[2] + 10) + "' height='" + (y[3] + 10) + "' rx='9' fill='none' stroke='" + renk + "' stroke-width='5' stroke-dasharray='11 7'/>"; }
  function piyonCiz(renk) {
    var R = RENK[renk], g = "ty-g-" + renk;
    return "<defs><linearGradient id='" + g + "'><stop offset='0' stop-color='" + R[3] + "'/><stop offset='.5' stop-color='" + R[1] + "'/><stop offset='1' stop-color='" + R[2] + "'/></linearGradient></defs>" +
      "<ellipse cx='3' cy='31' rx='29' ry='9' opacity='.28'/><g stroke='" + R[2] + "' stroke-width='3' stroke-linejoin='round'><path d='M-27 27C-27 14-13 14-11-6H11C13 14 27 14 27 27C27 36-27 36-27 27Z' fill='url(#" + g + ")'/>" +
      "<rect x='-15' y='-11' width='30' height='8' rx='4' fill='" + R[1] + "'/><circle cy='-23' r='15' fill='url(#" + g + ")'/></g><ellipse cx='-5' cy='-28' rx='5' ry='3.5' fill='#fff' opacity='.7'/>";
  }
  function piyonResim(renk) { return "<svg viewBox='-32 -42 66 84' aria-hidden='true'>" + piyonCiz(renk) + "</svg>"; }
  var CEKIC = "<svg viewBox='-32 -34 64 72' aria-hidden='true'><g transform='rotate(35)' stroke-width='2.5'><rect x='-5' y='-12' width='10' height='46' rx='4' fill='#b9793a' stroke='#5c3510'/><rect x='-21' y='-27' width='42' height='20' rx='4' fill='#c9d0db' stroke='#4a5160'/></g></svg>";

  M.oyunlar.tugla = function (kap) {
    var S, kip, aday, yeni, gecmis, basladi = false, ilk = 0, sonB = null, eski = M.K.mod.tugla;
    if (eski && !eski.sv) eski.mod = "bil";   // bilgisayar gelmeden önceki kayıt
   // S: { p: [[r,c],[r,c]], d, kalan, cekic, sira }; oyuncu 0 altta, 1 üstte
    var c = M.cerceve(kap, "tugla", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true }], geriAl: geriAl,
      kurallar: "<ul><li>İki kişi ya da bilgisayara karşı oynanır. Karşı kenara (kendi rengindeki şeride) <b>ilk varan kazanır</b>.</li>" +
        "<li>Sırası gelen <b>tek bir iş</b> yapar: bir kare yürür, bir tuğla diker ya da çekicini kullanır.</li>" +
        "<li><b>👣 Yürü:</b> İleri, geri ya da yana bir kare. Çapraz yok.</li>" +
        "<li><b>🧱 Tuğla:</b> Herkesin " + TUGLA + " tuğlası var. Tuğla iki kare boyundadır ve <b>dikenin de yolunu keser</b>. Dokununca soluk görünür, bir daha dokununca döner, “Dik” deyince yerine oturur.</li>" +
        "<li><b>🔨 Çekiç:</b> İstediğin bir tuğlayı kırarsın. Oyun boyunca <b>tek hakkın</b> var.</li>" +
        "<li>Kimsenin yolu tamamen kapatılamaz, oyun böyle bir tuğlayı diktirmez.</li>" +
        "<li>Rakip tam önündeyse üstünden atlarsın. Arkasında tuğla ya da tahtanın kenarı varsa yanına geçersin.</li></ul>"
    }, sec);
    var A = c.ayar; if (!RENK[A.r0]) A.r0 = "mavi"; if (!RENK[A.r1] || A.r1 === A.r0) A.r1 = A.r0 === "kirmizi" ? "mavi" : "kirmizi";
    function renk(o) { return A["r" + o]; }
    function ad(o) { return RENK[renk(o)][0]; }
    function bilde() { return c.bilMi() && S.sira === 1; }   // bilgisayar hep üstte

    // ---- Renk seçimi ----
    function sec() {
      basladi = false; c.bitti = false; gecmis = []; c.geriB.disabled = true; var bil = c.bilMi(); c.durum(bil ? "Rengini seç" : "Renklerinizi seçin");
      c.alan.innerHTML = "<div class='ty-sec'>" + [1, 0].map(function (o) {
        return "<h3>" + (bil ? (o ? "🤖 Bilgisayar" : "Sen") : o ? "Üstteki oyuncu" : "Alttaki oyuncu") + "</h3><div>" + Object.keys(RENK).map(function (k) {
          return "<button type='button' data-o='" + o + "' data-r='" + k + "' aria-pressed='" + (renk(o) === k) + "'" + (renk(1 - o) === k ? " disabled" : "") + ">" + piyonResim(k) + RENK[k][0] + "</button>";
        }).join("") + "</div>";
      }).join("") + "<button type='button' class='btn primary' data-basla>Oyuna başla</button></div>";
    }
    function basla() {
      S = { p: [[N - 1, 3], [0, 3]], d: [], kalan: [TUGLA, TUGLA], cekic: [1, 1], sira: ilk }; ilk = 1 - ilk;
      kip = "yuru"; aday = null; sonB = null; yeni = false; gecmis = []; basladi = true; c.bitti = false;
      var i, j, h = "<div class='ty-tepsi' data-o='1'></div><svg class='ty-tahta' viewBox='0 0 780 " + (BW + 2 * Y0) + "' role='group' aria-label='Tuğla Yolu tahtası'><rect x='2.5' y='2.5' width='775' height='" + (BW + 2 * Y0 - 5) + "' rx='22' fill='#a98a5c' stroke='#6f5530' stroke-width='5'/>";
      [0, 1].forEach(function (o) {
        var y = o ? Y0 + BW + 8 : 7;
        h += "<rect x='" + X0 + "' y='" + y + "' width='" + BW + "' height='31' rx='7' fill='" + RENK[renk(o)][1] + "'/><text x='390' y='" + (y + 24) + "' fill='" + (renk(o) === "sari" ? "#2b1c00" : "#fff") + "'>" + ad(o).toLocaleUpperCase("tr") + " BURAYA VARMALI</text>";
      });
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) h += "<rect x='" + (X0 + j * P) + "' y='" + (Y0 + i * P + 3) + "' width='" + C + "' height='" + C + "' rx='10' fill='#7d6238'/><rect x='" + (X0 + j * P) + "' y='" + (Y0 + i * P) + "' width='" + C + "' height='" + C + "' rx='10' fill='" + ((i + j) % 2 ? "#f6ecd6" : "#efe2c6") + "'/>";
      h += "<g class='ty-nokta'></g><g class='ty-duvar'></g>" + [0, 1].map(function (o) { return "<g class='ty-piyon' data-o='" + o + "'><g transform='scale(1.12)'>" + piyonCiz(renk(o)) + "</g></g>"; }).join("") + "<g class='ty-aday'></g></svg><div class='ty-tepsi' data-o='0'></div><div class='ty-is'></div>";
      c.alan.innerHTML = h; ciz();
      M.say("olay/masa/tugla-" + (c.bilMi() ? A.sv : "iki"), "Tuğla Yolu başladı"); bilSira();
    }
    function bul(s) { return c.alan.querySelector(s); }
    function dugme(is, yazi, ek) { return "<button type='button' data-is='" + is + "'" + (ek || "") + ">" + yazi + "</button>"; }
    function ciz() {
      var o = S.sira, R = RENK[renk(o)], sebep = kip === "tugla" && aday ? neden(S.d, S.p, aday) : "";
      c.alan.style.setProperty("--ty", R[1]); c.alan.style.setProperty("--ty-y", renk(o) === "sari" ? "#2b1c00" : "#fff");
      [0, 1].forEach(function (k) {
        var t = bul(".ty-tepsi[data-o='" + k + "']"), b = "", RR = RENK[renk(k)];
        t.style.background = RR[2]; t.classList.toggle("sira", !c.bitti && o === k);
        for (var i = 0; i < TUGLA; i++) b += "<svg viewBox='0 0 50 24' aria-hidden='true'>" + (i < S.kalan[k] ? tuglaCiz(0, 0, 50, 24, renk(k)) + "<rect x='1.5' y='1.5' width='47' height='21' rx='4' fill='none' stroke='#fff' stroke-width='3'/>" : "<rect x='1.5' y='1.5' width='47' height='21' rx='4' fill='none' stroke='#fff' stroke-width='2' stroke-dasharray='5 5' opacity='.5'/>") + "</svg>";
        t.innerHTML = piyonResim(renk(k)) + "<span><b>" + (c.bilMi() ? (k ? "🤖 Bilgisayar" : "Sen") : RR[0]) + "</b><small>" + (c.bitti ? (S.p[k][0] === hedefSatir(k) ? "Kazandı 🏆" : "") : o === k ? (bilde() ? "Düşünüyor…" : "Sıra sende") : "Bekliyor") + "</small></span><span class='ty-kalan' role='img' aria-label='" + S.kalan[k] + " tuğla kaldı'>" + b + "</span><span class='ty-cekic" + (S.cekic[k] ? "" : " yok") + "' role='img' aria-label='" + (S.cekic[k] ? "Çekiç duruyor" : "Çekiç kullanıldı") + "'>" + CEKIC + "</span>";
        var p = S.p[k]; bul(".ty-piyon[data-o='" + k + "']").style.transform = "translate(" + (X0 + p[1] * P + C / 2) + "px," + (Y0 + p[0] * P + C / 2) + "px)";
      });
      bul(".ty-nokta").innerHTML = c.bitti || kip !== "yuru" || bilde() ? "" : adimlar(S.d, S.p[o], S.p[1 - o]).map(function (n) {
        return "<g role='button' tabindex='0' aria-label='" + (n[0] + 1) + ". satır " + (n[1] + 1) + ". sütuna yürü' data-r='" + n[0] + "' data-c='" + n[1] + "'><rect x='" + (X0 + n[1] * P) + "' y='" + (Y0 + n[0] * P) + "' width='" + C + "' height='" + C + "' rx='10' fill='" + R[1] + "' fill-opacity='.14'/><circle cx='" + (X0 + n[1] * P + C / 2) + "' cy='" + (Y0 + n[0] * P + C / 2) + "' r='18' fill='" + R[1] + "' opacity='.55'/></g>";
      }).join("");
      bul(".ty-duvar").innerHTML = S.d.map(function (w, i) { return duvar(w, renk(w.o), yeni && i === S.d.length - 1 ? "ty-yeni" : ""); }).join(""); yeni = false;
      bul(".ty-duvar").setAttribute("class", "ty-duvar" + (kip === "cekic" ? " kirilir" : ""));
      bul(".ty-aday").innerHTML = !aday ? (sonB ? cerceveCiz(sonB, "#fff") : "") : kip === "tugla" ? duvar(aday, renk(o), "ty-soluk") + cerceveCiz(aday, sebep ? "#e02020" : R[2]) : cerceveCiz(aday, "#e02020");
      c.geriB.disabled = !aday && !gecmis.some(function (g) { return !c.bilMi() || !JSON.parse(g).sira; });
      if (c.bitti) { bul(".ty-is").innerHTML = ""; return; }
      if (bilde()) { c.durum("🤖 Bilgisayar düşünüyor…"); bul(".ty-is").innerHTML = "<p>Bilgisayar oynuyor, sonra sıra sende.</p>"; return; }
      c.durum(c.bilMi() ? "Sıra sende" : "Sıra: " + ad(o));
      var not = kip === "yuru" ? "Noktalı karelerden birine dokun." : kip === "tugla" ? (sebep ? "⛔ " + sebep : aday ? "Tuğlaya bir daha dokun: döner." : "İki kare arasına dokun, tuğla soluk görünür.") : aday ? "Bu tuğla kırılacak." : "Kıracağın tuğlaya dokun.";
      function bas(k) { return " aria-pressed='" + (kip === k) + "'"; }
      bul(".ty-is").innerHTML = "<div>" + dugme("yuru", "👣 Yürü", bas("yuru")) + dugme("tugla", "🧱 Tuğla", bas("tugla") + (S.kalan[o] ? "" : " disabled")) + dugme("cekic", "🔨 Çekiç", bas("cekic") + (S.cekic[o] && S.d.length ? "" : " disabled")) + "</div><p aria-live='polite'>" + not + "</p>" +
        (kip === "yuru" ? "" : "<div>" + (kip === "tugla" ? dugme("dondur", "↻ Döndür", aday ? "" : " disabled") + dugme("dik", "✓ Dik", " class='ty-tamam'" + (aday && !sebep ? "" : " disabled")) : dugme("kir", "🔨 Kır", " class='ty-tamam'" + (aday ? "" : " disabled"))) + "</div>");
    }

    // ---- Hamleler ----
    function sakla() { gecmis.push(JSON.stringify(S)); }
    function sonrakine(sesi) { M.ses(sesi); S.sira = 1 - S.sira; kip = "yuru"; aday = null; ciz(); bilSira(); }
    function yuru(r, k) {
      var o = S.sira;
      if (!adimlar(S.d, S.p[o], S.p[1 - o]).some(function (n) { return n[0] === r && n[1] === k; })) return;
      sakla(); S.p[o] = [r, k]; sonB = null;
      if (r === hedefSatir(o)) { aday = null; if (c.bilMi()) c.sonuc(o ? "bil" : "sen", o ? "🤖 Bilgisayar kazandı. Bir daha dene!" : "🏆 Kazandın!"); else c.sonuc(null, "🏆 " + ad(o) + " kazandı!"); ciz(); return; }
      sonrakine("tas");
    }
    function dik() {
      if (!aday || !S.kalan[S.sira] || neden(S.d, S.p, aday)) return;
      sakla(); sonB = bilde() ? aday : null; S.d.push({ t: aday.t, r: aday.r, c: aday.c, o: S.sira }); S.kalan[S.sira]--; yeni = true; sonrakine("tugla");
    }
    function kir() {
      if (!aday || !S.cekic[S.sira]) return;
      sakla(); sonB = null; S.d = S.d.filter(function (w) { return w.t !== aday.t || w.r !== aday.r || w.c !== aday.c; }); S.cekic[S.sira]--; sonrakine("kir");
    }
    function dondur() { if (aday) aday = { t: aday.t === "H" ? "V" : "H", r: aday.r, c: aday.c }; M.ses("tik"); ciz(); }
    function geriAl() {
      if (aday) { aday = null; ciz(); return; }
      if (!gecmis.length) return;
      do S = JSON.parse(gecmis.pop()); while (bilde() && gecmis.length);
      kip = "yuru"; sonB = null; c.bitti = false; ciz(); bilSira();
    }
    function bilSira() {   // kısa bekler; kıracağı tuğlayı önce gösterir
      if (c.bitti || !bilde()) return;
      M.sonra(function () {
        var h = dusun(S, A.sv);
        if (h.is === "yuru") { yuru(h.r, h.c); return; }
        aday = h.w; if (h.is === "dik") { dik(); return; }
        kip = "cekic"; ciz(); M.sonra(kir, 800);
      }, 700);
    }
    function sinir(x) { return Math.max(0, Math.min(N - 2, x)); }
    function ustunde(w, x, y, pay) { var k = yer(w); return x >= k[0] - pay && x <= k[0] + k[2] + pay && y >= k[1] - pay && y <= k[1] + k[3] + pay; }
    function tahtaya(e) {
      var g = e.target.closest(".ty-nokta [data-r]");
      if (g) { yuru(+g.dataset.r, +g.dataset.c); return; }
      var svg = bul(".ty-tahta"), k = svg.getBoundingClientRect(), x = (e.clientX - k.left) * 780 / k.width, y = (e.clientY - k.top) * 780 / k.width;
      if (kip === "cekic") {
        var L = S.d.filter(function (w) { return ustunde(w, x, y, 22); }).sort(function (a, b) { return uzak(a) - uzak(b); });
        aday = L[0] || null; if (aday) M.ses("tik"); ciz(); return;
      }
      if (kip === "yuru" || !S.kalan[S.sira]) return;
      if (aday && ustunde(aday, x, y, 14)) { dondur(); return; }
      // En yakın aralık: yatay mı dikey mi, sonra tuğlanın ortası dokunulan yere en yakın olacak biçimde
      var ax = (x - X0 - C - G / 2) / P, ay = (y - Y0 - C - G / 2) / P, dx = Math.abs(ax - sinir(Math.round(ax))), dy = Math.abs(ay - sinir(Math.round(ay)));
      aday = { t: dy <= dx ? "H" : "V", r: sinir(Math.round(ay)), c: sinir(Math.round(ax)) }; M.ses("tik"); ciz();
      function uzak(w) { var q = yer(w); return Math.max(q[0] - x, x - q[0] - q[2], q[1] - y, y - q[1] - q[3]); }
    }
    c.alan.addEventListener("click", function (e) {
      if (!basladi) {
        var s = e.target.closest("[data-r]"); if (e.target.closest("[data-basla]")) { M.ses("tik"); basla(); return; }
        if (s && !s.disabled) { A["r" + s.dataset.o] = s.dataset.r; M.yaz(); M.ses("tik"); sec(); bul("[data-o='" + s.dataset.o + "'][data-r='" + s.dataset.r + "']").focus({ preventScroll: true }); }
        return;
      }
      if (c.bitti || bilde()) return;
      var b = e.target.closest("button");
      if (!b) { if (e.target.closest(".ty-tahta")) tahtaya(e); return; }
      if (b.disabled) return;
      var is = b.dataset.is;
      if (is === "dik") dik(); else if (is === "kir") kir(); else if (is === "dondur") dondur(); else if (is) { kip = is; aday = null; M.ses("tik"); ciz(); }
    });
    c.alan.addEventListener("keydown", function (e) {
      var g = e.target.closest && e.target.closest(".ty-nokta [data-r]");
      if (g && !bilde() && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); yuru(+g.dataset.r, +g.dataset.c); }
    });
    sec();
  };
})();
