// 🎲 Masa Oyunları (08.12.2026): Mangala, XOX + Süper XOX, Nim bu dosyada; Satranç, Go, Reversi, Gomoku, Dokuz Taş, Viking,
// Amazonlar, Amiral Battı, Tuğla Yolu, Kıvılcım ayrı dosyada (masa-<id>.js), oyun açılınca yüklenir. Çizimler kodla, ses Web Audio; dosya yok.
// Kayıt sadece cihazda: localStorage → kk-masa-v1 → { ses, mod: { <oyun>: { mod, sv, ... } }, skor: { <oyun>: { s, b, e } } }
(function () {
  "use strict";
  var kok = document.getElementById("mo");
  if (!kok) return;

  var KAYIT = "kk-masa-v1";
  function oku() { var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; } k.skor = k.skor || {}; k.mod = k.mod || {}; if (k.ses === undefined) k.ses = true; return k; }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }

  // ---- Ses ----
  var ac = null;
  var NOTA = {
    tik: [[660, 0, .05]], tas: [[300, 0, .06]], al: [[520, 0, .07], [780, .07, .1]],
    kazan: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .3]],
    kaybet: [[392, 0, .15], [330, .15, .15], [262, .3, .3]], ber: [[440, 0, .15], [440, .2, .15]],
    tugla: [[150, 0, .12], [95, .02, .16]], kir: [[230, 0, .07], [120, .02, .14], [310, .16, .04], [200, .25, .05], [270, .35, .04], [160, .46, .06]],
    su: [[900, 0, .05]], patla: [[90, 0, .3]], batti: [[90, 0, .35], [140, .3, .2], [100, .5, .25], [70, .75, .4]]
  };
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} // iPhone sessiz tuşunda da duyulsun
  var GURULTU = { tugla: [650, .16, 1], kir: [1900, .7, .9], su: [1800, .35, .3], patla: [700, .6, .8], batti: [450, 1.1, .9] }; // süzgeç frekansı, süre, güç
  function gurultu(g, t) {
    var n = Math.floor(ac.sampleRate * g[1]), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    var s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
    s.buffer = b; f.type = "lowpass"; f.frequency.value = g[0]; v.gain.value = g[2];
    s.connect(f); f.connect(v); v.connect(ac.destination); s.start(t);
  }
  function ses(tip) {
    if (!K.ses || !NOTA[tip]) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var t = ac.currentTime;
      if (GURULTU[tip]) gurultu(GURULTU[tip], t);
      NOTA[tip].forEach(function (n) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = "triangle"; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]);
        g.gain.exponentialRampToValueAtTime(0.32, t + n[1] + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
        o.connect(g); g.connect(ac.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.03);
      });
    } catch (e) {}
  }
  function say(yol, b) { if (window.KK_SAY) window.KK_SAY(yol, b); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // Sekme değişince bekleyen bilgisayar hamleleri iptal olur
  var zamanlar = [];
  function sonra(fn, ms) { var id = setTimeout(function () { zamanlar = zamanlar.filter(function (z) { return z !== id; }); fn(); }, ms); zamanlar.push(id); return id; }
  function iptal() { zamanlar.forEach(clearTimeout); zamanlar = []; }

  // ---- Ortak çerçeve: mod (bilgisayar / iki kişi), seçimler, durum, skor, düğmeler, kurallar ----
  function cerceve(kap, id, ayar, yeni) {
    var A = K.mod[id] = K.mod[id] || {};
    if (!A.mod) A.mod = "bil"; if (ayar.yalnizIki) A.mod = "iki";
    (ayar.secimler || []).forEach(function (s) { if (!A[s.ad] || !s.liste.some(function (x) { return x[0] === A[s.ad]; })) A[s.ad] = s.vars; });
    var c = { ayar: A, bitti: false };
    var ust = el("div", "mo-ust");
    var secimler = (ayar.yalnizIki ? [] : [{ ad: "mod", liste: [["bil", "🤖 Bilgisayar"], ["iki", "👥 İki kişi"]] }]).concat(ayar.secimler || []);
    secimler.forEach(function (s) {
      var g = el("div", "mo-sec"); g.dataset.ad = s.ad; if (s.bil) g.dataset.bil = "1";
      s.liste.forEach(function (x) {
        var b = el("button", "", x[1]); b.type = "button"; b.dataset.d = x[0];
        b.addEventListener("click", function () { if (A[s.ad] === x[0]) return; A[s.ad] = x[0]; yaz(); goster(); ses("tik"); iptal(); yeni(); });
        g.appendChild(b);
      });
      ust.appendChild(g);
    });
    var durum = el("div", "mo-durum"), sira = el("span", "mo-sira"), skor = el("span", "mo-skor");
    durum.appendChild(sira); durum.appendChild(skor);
    var alan = el("div", "mo-alan " + "mo-" + id);
    var alt = el("div", "mo-alt");
    var yeniB = el("button", "btn primary", "🔄 Yeni oyun"); yeniB.type = "button";
    yeniB.addEventListener("click", function () { iptal(); ses("tik"); yeni(); });
    alt.appendChild(yeniB);
    if (ayar.geriAl) {
      var geriB = el("button", "btn", "↩️ Geri al"); geriB.type = "button";
      geriB.addEventListener("click", function () { iptal(); ayar.geriAl(); });
      alt.appendChild(geriB); c.geriB = geriB;
    }
    if (ayar.ekDugme) ayar.ekDugme.forEach(function (d) { alt.appendChild(d); });
    kap.appendChild(ust); kap.appendChild(durum); kap.appendChild(alan); kap.appendChild(alt);
    if (ayar.kurallar) { var k = el("details", "mo-kural"); k.innerHTML = "<summary>📖 Nasıl oynanır?</summary>" + ayar.kurallar; kap.appendChild(k); }
    if (ayar.ek) { var e = el("details", "mo-kural"); e.innerHTML = ayar.ek; kap.appendChild(e); }

    function goster() {
      ust.querySelectorAll(".mo-sec").forEach(function (g) {
        g.hidden = g.dataset.bil && A.mod !== "bil";
        g.querySelectorAll("button").forEach(function (b) { b.classList.toggle("secili", A[g.dataset.ad] === b.dataset.d); });
      });
      var S = K.skor[id];
      skor.textContent = A.mod === "bil" && S ? "Sen " + S.s + " – " + S.b + " Bilgisayar" + (S.e ? " · " + S.e + " berabere" : "") : "";
    }
    goster();
    c.alan = alan; c.alt = alt;
    c.durum = function (t, cls) { sira.innerHTML = t; sira.className = "mo-sira" + (cls ? " " + cls : ""); };
    // kazanan: "sen" | "bil" | "ber" | null (iki kişilik), metin: gösterilecek yazı
    c.sonuc = function (kazanan, metin) {
      c.bitti = true;
      c.durum(metin, kazanan === "bil" ? "kotu" : "iyi");
      if (A.mod === "bil") {
        var S = K.skor[id] = K.skor[id] || { s: 0, b: 0, e: 0 };
        if (kazanan === "sen") S.s++; else if (kazanan === "bil") S.b++; else S.e++;
        yaz(); goster();
        ses(kazanan === "sen" ? "kazan" : kazanan === "bil" ? "kaybet" : "ber");
        say("olay/masa/bitti-" + id + "-" + kazanan, "Masa Oyunları: " + id + " bitti");
      } else { ses("kazan"); say("olay/masa/bitti-" + id + "-iki", "Masa Oyunları: " + id + " bitti"); }
    };
    c.bilMi = function () { return A.mod === "bil"; };
    return c;
  }

  var M = window.KK_MASA = { oyunlar: {}, ses: ses, say: say, el: el, sonra: sonra, iptal: iptal, cerceve: cerceve, K: K, yaz: yaz };

  // =====================================================================
  // 🫘 MANGALA: 6 + 6 kuyu, 4'er taş, 2 hazine. Alt oyuncu 0–5 + hazine 6, üst oyuncu 7–12 + hazine 13.
  // Taşlar saat yönünün tersine dağıtılır; rakibin hazinesine taş konmaz.
  // =====================================================================
  function mgToplam(b, p) { var t = 0, i0 = p === 0 ? 0 : 7; for (var i = i0; i < i0 + 6; i++) t += b[i]; return t; }
  function mgHamle(b, p, i, adim) {
    b = b.slice();
    var n = b[i], rakipH = p === 0 ? 13 : 6, benH = p === 0 ? 6 : 13, j = i;
    function ileri() { j = (j + 1) % 14; if (j === rakipH) j = (j + 1) % 14; }
    b[i] = 0;
    if (n === 1) { ileri(); b[j]++; if (adim) adim.push([b.slice(), j]); }
    else { b[i] = 1; if (adim) adim.push([b.slice(), i]); n--; while (n > 0) { ileri(); b[j]++; n--; if (adim) adim.push([b.slice(), j]); } }
    var r = { ekstra: false, aldi: 0, son: j, bitti: false };
    var benim = p === 0 ? j <= 5 : j >= 7 && j <= 12;
    if (j === benH) r.ekstra = true;
    else if (benim) {
      if (b[j] === 1 && b[12 - j] > 0) { r.aldi = b[12 - j] + 1; b[benH] += r.aldi; b[12 - j] = 0; b[j] = 0; }
    } else if (b[j] % 2 === 0) { r.aldi = b[j]; b[benH] += b[j]; b[j] = 0; }
    var t0 = mgToplam(b, 0), t1 = mgToplam(b, 1);
    if (t0 === 0 || t1 === 0) {
      // Taşları ilk biten oyuncu, rakibinin kuyularındaki taşları da alır
      if (t0 === 0) { b[6] += t1; for (var k = 7; k < 13; k++) b[k] = 0; }
      else { b[13] += t0; for (var m = 0; m < 6; m++) b[m] = 0; }
      r.bitti = true;
    }
    r.b = b;
    return r;
  }
  function mgAra(b, p, d, al, be) {
    if (d === 0) return b[13] - b[6];
    var en = p === 1 ? -1e9 : 1e9, i0 = p === 0 ? 0 : 7, var1 = false;
    for (var i = i0; i < i0 + 6; i++) {
      if (!b[i]) continue; var1 = true;
      var r = mgHamle(b, p, i), v;
      if (r.bitti) v = (r.b[13] - r.b[6]) * 100;
      else v = mgAra(r.b, r.ekstra ? p : 1 - p, d - 1, al, be);
      if (p === 1) { if (v > en) en = v; if (en > al) al = en; } else { if (v < en) en = v; if (en < be) be = en; }
      if (al >= be) break;
    }
    return var1 ? en : b[13] - b[6];
  }
  function mgBilgisayar(b, sv) {
    var secenek = [];
    for (var i = 7; i < 13; i++) if (b[i]) secenek.push(i);
    if (sv === "kolay" && Math.random() < 0.5) return secenek[Math.floor(Math.random() * secenek.length)];
    var d = sv === "kolay" ? 1 : sv === "orta" ? 3 : 8, en = -1e9, eniyi = [];
    secenek.forEach(function (i) {
      var r = mgHamle(b, 1, i), v = r.bitti ? (r.b[13] - r.b[6]) * 100 : mgAra(r.b, r.ekstra ? 1 : 0, d - 1, -1e9, 1e9);
      if (v > en) { en = v; eniyi = [i]; } else if (v === en) eniyi.push(i);
    });
    return eniyi[Math.floor(Math.random() * eniyi.length)];
  }

  M.oyunlar.mangala = function (kap) {
    var b, sira, son, mesgul, gecmis;
    var c = cerceve(kap, "mangala", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "orta", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li>Her oyuncunun önünde 6 kuyu, sağında bir hazine var. Kuyularda 4'er taş.</li>" +
        "<li>Kendi kuyundan birini seç: taşları al, <b>ilkini aldığın kuyuya</b> bırak, kalanları sağa doğru birer birer dağıt (karşı tarafa da geçer). Kuyuda tek taş varsa yalnızca o taş yan kuyuya geçer.</li>" +
        "<li>Son taş <b>kendi hazinene</b> düşerse bir daha oynarsın.</li>" +
        "<li>Son taş rakibin kuyusundaki taşları <b>çift</b> yaparsa o kuyudaki bütün taşlar senin olur.</li>" +
        "<li>Son taş <b>kendi boş kuyuna</b> düşerse, o taşı ve karşısındaki kuyunun taşlarını alırsın.</li>" +
        "<li>Bir oyuncunun kuyuları boşalınca oyun biter; kuyularını ilk boşaltan, rakibin kuyularındaki taşları da alır. 48 taşın çoğunu toplayan kazanır.</li></ul>"
    }, basla);

    var tahta = M.el("div", "mg-tahta"), kuyular = [];
    for (var i = 0; i < 14; i++) {
      var k = M.el("button", i === 6 || i === 13 ? "mg-hazine" : "mg-kuyu");
      k.type = "button"; k.dataset.i = i;
      var sutun = i <= 5 ? i + 2 : i >= 7 && i <= 12 ? 14 - i : i === 6 ? 8 : 1;
      k.style.gridColumn = String(sutun);
      k.style.gridRow = i === 6 || i === 13 ? "1 / span 2" : i <= 5 ? "2" : "1";
      k.addEventListener("click", tikla);
      tahta.appendChild(k); kuyular.push(k);
    }
    c.alan.appendChild(tahta);
    var etiket = M.el("div", "mg-etiket");
    c.alan.appendChild(etiket);

    function basla() {
      b = [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]; sira = 0; son = -1; mesgul = false; gecmis = []; c.bitti = false;
      ciz(b); siradaki();
      M.say("olay/masa/mangala-" + (c.bilMi() ? c.ayar.sv : "iki"), "Mangala başladı");
    }
    function taslar(n) {
      var h = "", g = Math.min(n, 18);
      for (var t = 0; t < g; t++) h += "<i style='--r:" + ((t * 137) % 360) + "deg;--x:" + (((t * 37) % 60) - 30) + "%;--y:" + (((t * 53) % 60) - 30) + "%'></i>";
      return h;
    }
    function ciz(bb, vurgu) {
      for (var i = 0; i < 14; i++) {
        kuyular[i].innerHTML = "<span class='mg-taslar'>" + taslar(bb[i]) + "</span><b>" + bb[i] + "</b>";
        kuyular[i].classList.toggle("son", i === (vurgu != null ? vurgu : son));
        var oyn = !mesgul && !c.bitti && bb[i] > 0 && ((sira === 0 && i <= 5) || (sira === 1 && i >= 7 && i <= 12 && !c.bilMi()));
        kuyular[i].disabled = !oyn;
        kuyular[i].classList.toggle("oynar", oyn);
      }
      var bil = c.bilMi();
      etiket.innerHTML = "<span>⬆ " + (bil ? "Bilgisayar" : "2. oyuncu") + ": hazine solda</span><span>⬇ " + (bil ? "Sen" : "1. oyuncu") + ": hazine sağda</span>";
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
    }
    function siradaki(not) {
      if (c.bitti) return;
      var ad = c.bilMi() ? (sira === 0 ? "Sıra sende" : "Bilgisayar düşünüyor…") : (sira === 0 ? "Sıra: 1. oyuncu (alt)" : "Sıra: 2. oyuncu (üst)");
      c.durum((not ? not + " " : "") + ad);
      if (c.bilMi() && sira === 1) {
        mesgul = true; ciz(b);
        M.sonra(function () { oyna(mgBilgisayar(b, c.ayar.sv)); }, 650);
      }
    }
    function tikla(e) {
      var i = +e.currentTarget.dataset.i;
      if (mesgul || c.bitti || !b[i]) return;
      if (sira === 0 && i > 5) return;
      if (sira === 1 && (i < 7 || c.bilMi())) return;
      gecmis.push({ b: b.slice(), sira: sira });
      oyna(i);
    }
    function oyna(i) {
      mesgul = true;
      var adim = [], r = mgHamle(b, sira, i, adim), k = 0;
      function adimla() {
        if (k < adim.length) { ciz(adim[k][0], adim[k][1]); M.ses("tas"); k++; M.sonra(adimla, 140); return; }
        b = r.b; son = r.son; mesgul = false;
        var kim = c.bilMi() ? (sira === 0 ? "Sen" : "Bilgisayar") : (sira === 0 ? "1. oyuncu" : "2. oyuncu");
        var not = "";
        if (r.aldi) { M.ses("al"); not = "🎉 " + kim + " " + r.aldi + " taş aldı."; }
        if (r.bitti) {
          ciz(b);
          var s0 = b[6], s1 = b[13], sonuc = s0 > s1 ? "sen" : s1 > s0 ? "bil" : "ber";
          var metin = c.bilMi() ? (sonuc === "sen" ? "🏆 Kazandın! " : sonuc === "bil" ? "Bilgisayar kazandı. " : "Berabere! ") : (sonuc === "sen" ? "🏆 1. oyuncu kazandı! " : sonuc === "bil" ? "🏆 2. oyuncu kazandı! " : "Berabere! ");
          c.sonuc(c.bilMi() ? sonuc : null, metin + s0 + " – " + s1);
          return;
        }
        if (r.ekstra) not = "⭐ Son taş hazineye düştü: " + kim + " bir daha oynuyor.";
        else sira = 1 - sira;
        ciz(b); siradaki(not);
      }
      adimla();
    }
    function geriAl() {
      if (!gecmis.length) return;
      var g = gecmis.pop(); b = g.b; sira = g.sira; son = -1; mesgul = false; c.bitti = false;
      ciz(b); siradaki();
    }
    basla();
  };

  // =====================================================================
  // ❌ XOX ve Süper XOX
  // =====================================================================
  var CIZGI = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function kazananBul(t) {
    for (var i = 0; i < 8; i++) { var l = CIZGI[i], a = t[l[0]]; if ((a === "X" || a === "O") && a === t[l[1]] && a === t[l[2]]) return { k: a, l: l }; }
    return null;
  }
  function doluMu(t) { for (var i = 0; i < 9; i++) if (!t[i]) return false; return true; }
  function xMinimax(t, oyuncu, d) {
    var w = kazananBul(t);
    if (w) return w.k === "O" ? 10 - d : d - 10;
    if (doluMu(t)) return 0;
    var en = oyuncu === "O" ? -99 : 99;
    for (var i = 0; i < 9; i++) if (!t[i]) {
      t[i] = oyuncu; var v = xMinimax(t, oyuncu === "O" ? "X" : "O", d + 1); t[i] = "";
      en = oyuncu === "O" ? Math.max(en, v) : Math.min(en, v);
    }
    return en;
  }
  function xBilgisayar(t, sv) {
    var bos = []; for (var i = 0; i < 9; i++) if (!t[i]) bos.push(i);
    function anlik(o) { for (var j = 0; j < bos.length; j++) { t[bos[j]] = o; var w = kazananBul(t); t[bos[j]] = ""; if (w) return bos[j]; } return -1; }
    var oran = sv === "kolay" ? 0.25 : sv === "orta" ? 0.7 : 1;
    if (Math.random() > oran) { var a = anlik("O"); if (a >= 0 && sv !== "kolay") return a; return bos[Math.floor(Math.random() * bos.length)]; }
    var en = -99, eniyi = [];
    bos.forEach(function (i) { t[i] = "O"; var v = xMinimax(t, "X", 1); t[i] = ""; if (v > en) { en = v; eniyi = [i]; } else if (v === en) eniyi.push(i); });
    return eniyi[Math.floor(Math.random() * eniyi.length)];
  }

  // Süper XOX durumu: k[9][9] hücreler, s[9] küçük tahta sonucu ("X", "O", "=" ya da ""), h hedef tahta (-1: serbest)
  function sKopya(st) { return { k: st.k.map(function (x) { return x.slice(); }), s: st.s.slice(), h: st.h }; }
  function sHamleler(st) {
    var L = [];
    for (var B = 0; B < 9; B++) {
      if (st.s[B] || (st.h >= 0 && st.h !== B)) continue;
      for (var i = 0; i < 9; i++) if (!st.k[B][i]) L.push([B, i]);
    }
    return L;
  }
  function sYap(st, B, i, o) {
    var n = sKopya(st);
    n.k[B][i] = o;
    var w = kazananBul(n.k[B]);
    if (w) n.s[B] = o; else if (doluMu(n.k[B])) n.s[B] = "=";
    n.h = n.s[i] ? -1 : i;
    return n;
  }
  function sBuyuk(st) {
    var w = kazananBul(st.s); if (w) return w.k;
    for (var i = 0; i < 9; i++) if (!st.s[i]) return "";
    return "=";
  }
  var SATIR_P = [0, 1, 5, 100];
  function sDeger(st) {
    var t = 0, i, j;
    for (i = 0; i < 9; i++) {
      if (st.s[i] === "O") t += i === 4 ? 14 : 10;
      else if (st.s[i] === "X") t -= i === 4 ? 14 : 10;
      else if (!st.s[i]) {
        for (j = 0; j < 8; j++) {
          var l = CIZGI[j], o = 0, x = 0;
          for (var m = 0; m < 3; m++) { var h = st.k[i][l[m]]; if (h === "O") o++; else if (h === "X") x++; }
          if (!x && o) t += o === 2 ? 1.5 : 0.3; else if (!o && x) t -= x === 2 ? 1.5 : 0.3;
        }
      }
    }
    for (j = 0; j < 8; j++) {
      var L = CIZGI[j], oo = 0, xx = 0, ber = 0;
      for (var q = 0; q < 3; q++) { var s = st.s[L[q]]; if (s === "O") oo++; else if (s === "X") xx++; else if (s === "=") ber++; }
      if (ber) continue;
      if (!xx) t += SATIR_P[oo] * 3; else if (!oo) t -= SATIR_P[xx] * 3;
    }
    if (st.h === -1) t += 0; // serbest seçim sırası gelen oyuncuya avantaj; değerlendirmede nötr bırakıldı
    return t;
  }
  function sAra(st, o, d, al, be) {
    var w = sBuyuk(st);
    if (w === "O") return 10000 + d; if (w === "X") return -10000 - d; if (w === "=") return 0;
    if (d <= 0) return sDeger(st);
    var L = sHamleler(st);
    if (!L.length) return sDeger(st);
    var en = o === "O" ? -1e9 : 1e9;
    for (var i = 0; i < L.length; i++) {
      var v = sAra(sYap(st, L[i][0], L[i][1], o), o === "O" ? "X" : "O", d - (st.h === -1 && L.length > 20 ? 1.5 : 1), al, be);
      if (o === "O") { if (v > en) en = v; if (en > al) al = en; } else { if (v < en) en = v; if (en < be) be = en; }
      if (al >= be) break;
    }
    return en;
  }
  function sBilgisayar(st, sv) {
    var L = sHamleler(st);
    if (sv === "kolay" && Math.random() < 0.45) return L[Math.floor(Math.random() * L.length)];
    var d = sv === "kolay" ? 1 : sv === "orta" ? 3 : 5;
    if (st.h === -1) d = Math.max(1, d - 2);
    for (var r = L.length - 1; r > 0; r--) { var j = Math.floor(Math.random() * (r + 1)), x = L[r]; L[r] = L[j]; L[j] = x; }
    var en = -1e9, eniyi = L[0];
    L.forEach(function (m) { var v = sAra(sYap(st, m[0], m[1], "O"), "X", d - 1, en, 1e9); if (v > en) { en = v; eniyi = m; } });
    return eniyi;
  }

  M.oyunlar.xox = function (kap) {
    var c, t, st, sira, ilk = "X", mesgul;
    c = cerceve(kap, "xox", {
      secimler: [{ ad: "tur", liste: [["klasik", "3×3"], ["super", "Süper XOX"]], vars: "klasik" },
                 { ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "orta", bil: true }],
      kurallar: "<p><b>3×3:</b> Sırayla X ve O koyun. Yan yana, alt alta ya da çapraz üç tane dizen kazanır. Zor seviyede bilgisayar hiç yenilmez: en iyi sonuç beraberlik!</p>" +
        "<p><b>Süper XOX:</b> Büyük tahtada 9 küçük XOX var. Küçük bir tahtada hangi kareye oynarsan, rakibin <b>büyük tahtada o yerdeki</b> küçük tahtaya oynamak zorunda (sarı çerçeve). " +
        "Küçük tahtayı kazanan o tahtayı alır. Gönderildiğin tahta bitmişse istediğin yere oynarsın. Büyük tahtada üç küçük tahtayı dizen kazanır.</p>"
    }, basla);
    var alan = c.alan;

    function basla() {
      M.iptal(); mesgul = false; c.bitti = false;
      sira = ilk; ilk = ilk === "X" ? "O" : "X"; // sırayla bir oyunu X, bir oyunu O başlatır
      if (c.ayar.tur === "klasik") { t = ["", "", "", "", "", "", "", "", ""]; st = null; }
      else { st = { k: [], s: ["", "", "", "", "", "", "", "", ""], h: -1 }; for (var i = 0; i < 9; i++) st.k.push(["", "", "", "", "", "", "", "", ""]); }
      ciz(); siradaki();
      M.say("olay/masa/xox-" + c.ayar.tur + "-" + (c.bilMi() ? c.ayar.sv : "iki"), "XOX başladı");
    }
    function isaret(h) { return h === "X" ? "<span class='xo-x'>✕</span>" : h === "O" ? "<span class='xo-o'>◯</span>" : ""; }
    function hucre(B, i, deger, aktif, cizgi) {
      return "<button type='button' class='xo-h" + (cizgi ? " xo-cizgi" : "") + "' data-b='" + B + "' data-i='" + i + "'" + (aktif ? "" : " disabled") + ">" + isaret(deger) + "</button>";
    }
    function ciz() {
      var oynar = !c.bitti && !mesgul && !(c.bilMi() && sira === "O");
      var h = "";
      if (st === null) {
        var w = kazananBul(t);
        h = "<div class='xo-kucuk xo-tek'>";
        for (var i = 0; i < 9; i++) h += hucre(0, i, t[i], oynar && !t[i], w && w.l.indexOf(i) >= 0);
        h += "</div>";
      } else {
        var bw = kazananBul(st.s);
        h = "<div class='xo-buyuk'>";
        for (var B = 0; B < 9; B++) {
          var aktifB = !st.s[B] && (st.h === -1 || st.h === B);
          var cls = "xo-kucuk" + (aktifB && !c.bitti ? " hedef" : "") + (st.s[B] ? " bitti" : "") + (bw && bw.l.indexOf(B) >= 0 ? " xo-cizgi" : "");
          h += "<div class='" + cls + "'>";
          var kw = kazananBul(st.k[B]);
          for (var j = 0; j < 9; j++) h += hucre(B, j, st.k[B][j], oynar && aktifB && !st.k[B][j], kw && kw.l.indexOf(j) >= 0);
          if (st.s[B] === "X" || st.s[B] === "O") h += "<div class='xo-kaplama'>" + isaret(st.s[B]) + "</div>";
          h += "</div>";
        }
        h += "</div>";
      }
      alan.innerHTML = h;
    }
    alan.addEventListener("click", function (e) {
      var d = e.target.closest(".xo-h");
      if (!d || d.disabled) return;
      oyna(+d.dataset.b, +d.dataset.i);
    });
    function siradaki() {
      if (c.bitti) return;
      var ad = c.bilMi() ? (sira === "X" ? "Sıra sende (✕)" : "Bilgisayar düşünüyor… (◯)") : "Sıra: " + (sira === "X" ? "✕" : "◯");
      if (st && st.h === -1 && !(c.bilMi() && sira === "O")) ad += " · istediğin tahtaya oynayabilirsin";
      c.durum(ad);
      if (c.bilMi() && sira === "O") {
        mesgul = true; ciz();
        M.sonra(function () {
          mesgul = false;
          if (st === null) oyna(0, xBilgisayar(t, c.ayar.sv));
          else { var m = sBilgisayar(st, c.ayar.sv); oyna(m[0], m[1]); }
        }, 450);
      }
    }
    function oyna(B, i) {
      if (c.bitti) return;
      M.ses("tik");
      var son;
      if (st === null) { if (t[i]) return; t[i] = sira; var w = kazananBul(t); son = w ? w.k : doluMu(t) ? "=" : ""; }
      else { st = sYap(st, B, i, sira); son = sBuyuk(st); if (st.s[B] && !son) M.ses("al"); }
      if (son) {
        ciz();
        var bil = c.bilMi();
        if (son === "=") c.sonuc(bil ? "ber" : null, "Berabere!");
        else if (bil) c.sonuc(son === "X" ? "sen" : "bil", son === "X" ? "🏆 Kazandın!" : "Bilgisayar kazandı.");
        else c.sonuc(null, "🏆 " + (son === "X" ? "✕" : "◯") + " kazandı!");
        ciz();
        return;
      }
      sira = sira === "X" ? "O" : "X";
      ciz(); siradaki();
    }
    basla();
  };

  // =====================================================================
  // 🪙 NIM: yığınlardan sırayla taş al (tek yığından, en az 1). Son taşı alan kazanır.
  // =====================================================================
  M.oyunlar.nim = function (kap) {
    var c, y, sira, mesgul, isaretli = null;
    c = cerceve(kap, "nim", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true }],
      kurallar: "<ul><li>Sırası gelen, <b>tek bir sıradan</b> istediği kadar (en az 1) taş alır: almak istediğin ilk taşa dokun, o taş ve sağındakiler alınır.</li>" +
        "<li><b>Son taşı alan kazanır.</b></li><li>Her yeni oyunda taşlar ve kimin başlayacağı değişir.</li></ul>",
      ek: "<summary>🔍 Gizli formül (matematik!)</summary><p>Bu oyunun kesin bir kazanma yolu var. Her sıradaki taş sayısını <b>ikilik tabanda</b> yaz, basamakları <b>eldesiz</b> topla " +
        "(her sütunda 1'ler çiftse 0, tekse 1). Buna <b>Nim toplamı</b> denir (XOR).</p><p>Örnek: 3, 5, 6 → 011, 101, 110 → her sütunda iki tane 1 var → toplam <b>000</b>.</p>" +
        "<p>Sıra sana geldiğinde Nim toplamı <b>0 değilse</b>, öyle bir hamle var ki toplam 0 olur; hep böyle oynarsan kazanırsın. Toplam 0 iken sıra sendeyse, rakip hata yapmazsa kaybedersin. Zor seviyede bilgisayar bu formülle oynar!</p>"
    }, basla);
    var alan = c.alan, ilkSen = true;

    function basla() {
      M.iptal(); mesgul = false; c.bitti = false; isaretli = null;
      var n = c.bilMi() && c.ayar.sv === "kolay" ? 3 : 3 + Math.floor(Math.random() * 2);
      y = [];
      for (var i = 0; i < n; i++) y.push(1 + Math.floor(Math.random() * 7));
      if (n === 3 && c.bilMi() && c.ayar.sv === "kolay") y = [3, 4, 5];
      sira = ilkSen ? 0 : 1; ilkSen = !ilkSen;
      ciz(); siradaki();
      M.say("olay/masa/nim-" + (c.bilMi() ? c.ayar.sv : "iki"), "Nim başladı");
    }
    function ciz(vurgu) {
      var oynar = !c.bitti && !mesgul && !(c.bilMi() && sira === 1);
      var h = "<div class='nim-yiginlar'>";
      y.forEach(function (n, s) {
        h += "<div class='nim-sira'><span class='nim-no'>" + n + "</span>";
        for (var i = 0; i < 7; i++) {
          var var1 = i < n, al = vurgu && vurgu[0] === s && i >= vurgu[1];
          h += "<button type='button' class='nim-tas" + (var1 ? "" : " yok") + (al ? " gidiyor" : "") + "' data-s='" + s + "' data-i='" + i + "'" + (var1 && oynar ? "" : " disabled") + "></button>";
        }
        h += "</div>";
      });
      alan.innerHTML = h + "</div>";
    }
    alan.addEventListener("mouseover", function (e) {
      var d = e.target.closest(".nim-tas"); alan.querySelectorAll(".nim-tas.sec").forEach(function (x) { x.classList.remove("sec"); });
      if (!d || d.disabled) return;
      alan.querySelectorAll(".nim-tas[data-s='" + d.dataset.s + "']").forEach(function (x) { if (+x.dataset.i >= +d.dataset.i && !x.classList.contains("yok")) x.classList.add("sec"); });
    });
    alan.addEventListener("click", function (e) {
      var d = e.target.closest(".nim-tas");
      if (!d || d.disabled) return;
      al(+d.dataset.s, y[+d.dataset.s] - +d.dataset.i);
    });
    function kimAd(s) { return c.bilMi() ? (s === 0 ? "Sen" : "Bilgisayar") : (s === 0 ? "1. oyuncu" : "2. oyuncu"); }
    function siradaki(not) {
      if (c.bitti) return;
      var ad = c.bilMi() ? (sira === 0 ? "Sıra sende" : "Bilgisayar düşünüyor…") : "Sıra: " + kimAd(sira);
      c.durum((not ? not + " · " : "") + ad);
      if (c.bilMi() && sira === 1) {
        mesgul = true; ciz();
        M.sonra(function () { mesgul = false; var m = bilHamle(); al(m[0], m[1]); }, 700);
      }
    }
    function bilHamle() {
      var x = 0; y.forEach(function (n) { x ^= n; });
      var oran = c.ayar.sv === "kolay" ? 0.3 : c.ayar.sv === "orta" ? 0.75 : 1;
      if (x && Math.random() < oran) {
        for (var s = 0; s < y.length; s++) { var hedef = y[s] ^ x; if (hedef < y[s]) return [s, y[s] - hedef]; }
      }
      var dolu = []; y.forEach(function (n, s) { if (n) dolu.push(s); });
      var ss = dolu[Math.floor(Math.random() * dolu.length)];
      return [ss, 1 + Math.floor(Math.random() * Math.min(y[ss], x ? y[ss] : 2))];
    }
    function al(s, adet) {
      mesgul = true;
      ciz([s, y[s] - adet]); M.ses("al");
      M.sonra(function () {
        mesgul = false;
        y[s] -= adet;
        var not = kimAd(sira) + " " + adet + " taş aldı";
        if (y.every(function (n) { return n === 0; })) {
          ciz();
          if (c.bilMi()) c.sonuc(sira === 0 ? "sen" : "bil", sira === 0 ? "🏆 Son taşı aldın, kazandın!" : "Son taşı bilgisayar aldı.");
          else c.sonuc(null, "🏆 Son taşı " + kimAd(sira) + " aldı, kazandı!");
          return;
        }
        sira = 1 - sira;
        ciz(); siradaki(not);
      }, 380);
    }
    basla();
  };

  // =====================================================================
  // Oyun kutuları (28.12.2026 kullanıcı: resim + ad, satırda en çok iki kutu). Resimler 120×90 SVG, kodla çizilir.
  // =====================================================================
  function kare(x, y, w, h, renk, ek) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function top(x, y, r, renk, ek) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='" + renk + "' " + (ek || "") + "/>"; }
  function cizgi(d, renk, kalin, ek) { return "<path d='" + d + "' fill='none' stroke='" + renk + "' stroke-width='" + kalin + "' stroke-linecap='round' " + (ek || "") + "/>"; }
  function yazi(x, y, boy, renk, t, ek) { return "<text x='" + x + "' y='" + y + "' font-size='" + boy + "' fill='" + renk + "' text-anchor='middle' " + (ek || "") + ">" + t + "</text>"; }
  function izgara(b, x0, y0, renk) { var d = ""; for (var x = x0; x <= 120; x += b) d += "M" + x + " 0V90"; for (var y = y0; y <= 90; y += b) d += "M0 " + y + "H120"; return cizgi(d, renk, 1); }
  function dama(b, k1, k2) { var t = kare(0, 0, 120, 90, k1); for (var y = 0; y * b < 90; y++) for (var x = 0; x * b < 120; x++) if ((x + y) % 2) t += kare(x * b, y * b, b, b, k2); return t; }
  function taslar(l, b, x0, y0, r) { return l.map(function (t) { return top(x0 + t[0] * b, y0 + t[1] * b, r, t[2] ? "#fafafa" : "#1b1b1f", "stroke='" + (t[2] ? "#9a9a9a" : "#000") + "' stroke-width='.8'"); }).join(""); }
  var RESIM = {
    mangala: function () {
      var t = kare(0, 0, 120, 90, "#5d3a1c") + kare(6, 15, 108, 60, "#b97a40", "rx='16'"), R = ["#e0483e", "#3f8fd6", "#f2c230", "#4caf6a"];
      t += kare(11, 23, 13, 44, "#7c4a22", "rx='6.5'") + kare(96, 23, 13, 44, "#7c4a22", "rx='6.5'");
      for (var i = 0; i < 8; i++) {
        var x = 36 + (i % 4) * 16, y = i < 4 ? 32 : 58;
        t += top(x, y, 7.2, "#7c4a22");
        for (var k = 0; k < 1 + (i * 3) % 4; k++) t += top(x + (k % 2 ? 2.6 : -2.6), y + (k > 1 ? 2.6 : -2.6), 2.3, R[(i + k) % 4]);
      }
      [[17, 34], [18, 41], [16, 48], [103, 40], [102, 47], [103, 54], [101, 33]].forEach(function (n, j) { t += top(n[0], n[1], 2.6, R[j % 4]); });
      return t;
    },
    xox: function () {
      function X(x, y) { return cizgi("M" + (x - 7) + " " + (y - 7) + "l14 14m0 -14l-14 14", "#ff7a6b", 4.5); }
      function O(x, y) { return top(x, y, 7.5, "none", "stroke='#7cc4ff' stroke-width='4.5'"); }
      return kare(0, 0, 120, 90, "#26365c") + cizgi("M48 9V81M72 9V81M24 33H96M24 57H96", "#c9d4ee", 2.5) + X(36, 21) + O(60, 21) + X(60, 45) + O(36, 69) + O(84, 45) + X(84, 69) + cizgi("M27 12L93 78", "#ffd54a", 3, "opacity='.9'");
    },
    satranc: function () { return dama(30, "#f0d9b5", "#b58863") + yazi(45, 57, 34, "#1b1b1f", "♞\uFE0E") + yazi(75, 87, 30, "#fff", "♜\uFE0E", "stroke='#333' stroke-width='.9'") + yazi(105, 27, 30, "#1b1b1f", "♚\uFE0E") + yazi(15, 87, 30, "#fff", "♟\uFE0E", "stroke='#333' stroke-width='.9'"); },
    amiral: function () {
      var t = kare(0, 0, 120, 90, "#f7b267") + kare(0, 0, 120, 26, "#f4845f") + kare(0, 26, 120, 14, "#f79d65") + top(92, 50, 15, "#fff0c2") + "<g fill='#ffd9a8' opacity='.7'><rect x='8' y='16' width='26' height='4' rx='2'/><rect x='18' y='11' width='18' height='4' rx='2'/><rect x='70' y='21' width='24' height='4' rx='2'/></g>";
      t += kare(0, 56, 120, 34, "#1d7fb0") + "<path d='M12 53H108L99 68H20Z' fill='#4b5966'/><path d='M12 53H108L106.2 56H13.500Z' fill='#8d9ba8'/><path d='M17 63H102L99 68H20Z' fill='#b5382c'/>";
      t += "<path d='M42 53V42H74V53ZM48 42V34H66V42ZM54 34V27H62V34Z' fill='#71808e'/><path d='M50 36.500H64M45 46H71' stroke='#ffe9a8' stroke-width='2' stroke-dasharray='3 2.5'/>" + cizgi("M58 27V13M52 18H64", "#3c4854", 1.6) + "<path d='M58 13L69 16.500L58 20Z' fill='#e0483e'/>";
      t += "<path d='M78 53V47Q84 43 90 47V53ZM24 53V47Q30 43 36 47V53Z' fill='#5d6b79'/>" + cizgi("M88 47L104 42M26 47L10 42", "#3c4854", 2.6) + "<path d='M108 41l8 -5l-3 6l6 2l-7 2z' fill='#ffd54a'/>";
      return t + "<path d='M0 66q7.5 -6 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0V90H0Z' fill='#17689a'/><path d='M0 76q7.5 -6 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0V90H0Z' fill='#0f4f7d'/>";
    },
    go: function () { return kare(0, 0, 120, 90, "#dcb35c") + izgara(15, 15, 15, "#7a5a20") + taslar([[1, 1, 0], [2, 1, 1], [1, 2, 0], [2, 2, 0], [3, 2, 1], [3, 3, 0], [4, 1, 1], [4, 3, 1], [5, 3, 0], [2, 4, 1], [5, 1, 0]], 15, 15, 0, 7); },
    reversi: function () { return kare(0, 0, 120, 90, "#1f7a4d") + izgara(22.5, 15, 0, "#0f4d2f") + taslar([[0, 1, 0], [1, 1, 1], [2, 1, 1], [3, 1, 0], [1, 2, 0], [2, 2, 1], [2, 0, 0], [3, 2, 1], [1, 3, 0]], 22.5, 26.25, 11.25, 8.8); },
    gomoku: function () { return kare(0, 0, 120, 90, "#ecd9ad") + izgara(15, 15, 15, "#b39a62") + taslar([[1, 0, 0], [2, 1, 0], [3, 2, 0], [4, 3, 0], [5, 4, 0], [2, 2, 1], [3, 1, 1], [4, 2, 1], [3, 3, 1]], 15, 15, 15, 6.6) + cizgi("M30 15L90 75", "#e0483e", 2.5); },
    dokuz: function () {
      var t = kare(0, 0, 120, 90, "#3d4a5c") + cizgi("M24 9H96V81H24ZM36 21H84V69H36ZM48 33H72V57H48ZM60 9V33M60 57V81M24 45H48M72 45H96", "#d9e2ee", 2);
      [[24, 9], [60, 9], [96, 9]].forEach(function (n) { t += top(n[0], n[1], 6, "#ffd54a", "stroke='#8a6a00'"); });
      [[36, 45], [84, 69], [60, 57], [24, 81]].forEach(function (n) { t += top(n[0], n[1], 6, "#e0483e", "stroke='#7a1a14'"); });
      return t + top(84, 21, 6, "#ffd54a", "stroke='#8a6a00'");
    },
    viking: function () {
      var t = dama(15, "#cfae7c", "#c19c66") + kare(45, 30, 30, 30, "#8c5a2e", "rx='3'");
      [[52.5, 22.5], [67.5, 22.5], [37.5, 45], [82.5, 45], [52.5, 67.5], [67.5, 67.5]].forEach(function (n) { t += top(n[0], n[1], 6, "#f7f2e6", "stroke='#7d7463'"); });
      [[7.5, 37.5], [7.5, 52.5], [22.5, 45], [112.5, 37.5], [112.5, 52.5], [97.5, 45], [52.5, 7.5], [67.5, 7.5], [52.5, 82.5], [67.5, 82.5]].forEach(function (n) { t += top(n[0], n[1], 6, "#33261c", "stroke='#000'"); });
      return t + "<path d='M49 54L47 37L54.5 44L60 34L65.5 44L73 37L71 54Z' fill='#ffd54a' stroke='#7a5a00' stroke-width='1.2' stroke-linejoin='round'/>";
    },
    amazon: function () { return dama(30, "#dfe6d2", "#8fa876") + cizgi("M24 66L66 24", "#e0483e", 2.5, "stroke-dasharray='1 5'") + yazi(15, 87, 30, "#fff", "♛\uFE0E", "stroke='#333' stroke-width='.9'") + yazi(75, 26, 22, "#000", "🔥") + yazi(105, 57, 30, "#1b1b1f", "♛\uFE0E"); },
    nim: function () {
      var t = kare(0, 0, 120, 90, "#3b2f63");
      [1, 3, 5].forEach(function (n, s) { for (var i = 0; i < n; i++) { var x = 60 + (i - (n - 1) / 2) * 20, y = 19 + s * 26; t += top(x, y, 8.5, "#f2c230", "stroke='#9a7300' stroke-width='1.5'") + top(x, y, 5, "none", "stroke='#c89a10' stroke-width='1.2'"); } });
      return t;
    }
  };
  // Kıvılcım: dört kahramanın renginde kart yelpazesi, önde kıvılcımlı kart
  RESIM.kivilcim = function () {
    var h = "<rect width='120' height='90' fill='#34152f'/>";
    [["#4c9a55", -30], ["#3b82c4", -10], ["#7d4fc0", 10], ["#d9532c", 30]].forEach(function (k) {
      h += "<g transform='rotate(" + k[1] + " 60 104)'><rect x='43' y='14' width='34' height='52' rx='5' fill='#fbf3e0' stroke='" + k[0] + "' stroke-width='4'/><rect x='45' y='16' width='30' height='13' rx='2' fill='" + k[0] + "'/></g>";
    });
    return h + "<path d='M60 30Q63 49 82 52Q63 55 60 74Q57 55 38 52Q57 49 60 30Z' fill='#ffb52e' stroke='#5c1c14' stroke-width='3' stroke-linejoin='round'/>";
  };
  RESIM.tugla = function () {
    var s = "<rect width='120' height='90' fill='#a98a5c'/>", i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) s += "<rect x='" + (j * 25 - 1) + "' y='" + (i * 25 - 4) + "' width='20' height='20' rx='3' fill='#f3e8d0'/>";
    function tugla(x, y, r, k) { return "<g transform='translate(" + x + " " + y + ")'><rect width='47' height='9' rx='2' fill='" + k + "'/><path d='M2 1.5h13v2.6H2ZM17 1.5h13v2.6H17ZM32 1.5h13v2.6H32ZM2 5h6v2.6H2ZM10 5h13v2.6H10ZM25 5h13v2.6H25ZM40 5h5v2.6H40Z' fill='" + r + "'/></g>"; }
    function piyon(x, y, r, k) { return "<g transform='translate(" + x + " " + y + ") scale(.5)' fill='" + r + "' stroke='" + k + "' stroke-width='4'><path d='M-27 27C-27 14-13 14-11-6H11C13 14 27 14 27 27C27 36-27 36-27 27Z'/><circle cy='-20' r='16'/></g>"; }
    return s + tugla(24, 40, "#ec5a69", "#861523") + tugla(74, 15, "#4d8ae6", "#123f82") + piyon(34, 66, "#1d5fbf", "#123f82") + piyon(84, 40, "#c62839", "#861523");
  };
  var OYUNLAR = [["mangala", "Mangala"], ["xox", "XOX"], ["satranc", "Satranç"], ["amiral", "Amiral Battı"], ["tugla", "Tuğla Yolu"], ["kivilcim", "Kıvılcım"], ["go", "Go"], ["reversi", "Reversi"],
    ["gomoku", "Gomoku"], ["dokuz", "Dokuz Taş"], ["viking", "Viking"], ["amazon", "Amazonlar"], ["nim", "Nim"]];
  var surum = "";
  try { var src = (document.currentScript && document.currentScript.src) || ""; var q = src.indexOf("?"); if (q >= 0) surum = src.slice(q); } catch (e) {}
  var yuklenen = {};
  function yukle(id, bitince) {
    if (M.oyunlar[id]) return bitince();
    if (yuklenen[id]) return yuklenen[id].push(bitince);
    yuklenen[id] = [bitince];
    var s = document.createElement("script");
    s.src = "assets/masa-" + id + ".js" + surum;
    s.onload = function () { yuklenen[id].forEach(function (f) { f(); }); };
    s.onerror = function () { delete yuklenen[id]; govde.innerHTML = "<p class='mo-hata'>Oyun yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p>"; };
    document.head.appendChild(s);
  }

  // Önce kutular görünür; kutuya dokununca oyun açılır (#<id>), "Bütün oyunlar" ve tarayıcının geri tuşu kutulara döner.
  kok.innerHTML = "";
  var liste = el("nav", "mo-liste"), ust = el("div", "mo-bas"), govde = el("div", "mo-govde");
  liste.setAttribute("aria-label", "Masa oyunları");
  OYUNLAR.forEach(function (o) {
    var a = el("a", "mo-kutu", "<svg viewBox='0 0 120 90' aria-hidden='true'>" + RESIM[o[0]]() + "</svg><strong>" + o[1] + "</strong>");
    a.href = "#" + o[0]; liste.appendChild(a);
  });
  var geri = el("a", "oyun-geri", "← Oyunlar"); geri.href = "#";
  var baslik = el("h2", "mo-ad");
  var sesB = el("button", "mo-ses", K.ses ? "🔊" : "🔇"); sesB.type = "button"; sesB.title = "Ses"; sesB.setAttribute("aria-label", "Ses");
  sesB.addEventListener("click", function () { K.ses = !K.ses; yaz(); sesB.textContent = K.ses ? "🔊" : "🔇"; });
  // ⛶ Tam ekran (31.12.2026 kullanıcı): kutunun tamamı (kok) büyür, tahta (.mo-alan) kalan yere sığacak kadar ölçeklenir.
  // Tarayıcı gerçek tam ekranı vermezse sayfayı kaplar; Esc ya da aynı düğmeyle çıkılır. Telefonda düğme yok (style.css).
  var tamB = el("button", "mo-ses mo-tam"); tamB.type = "button";
  var izle = window.ResizeObserver ? new ResizeObserver(function () { sigdir(); }) : null;
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function sigdir() {
    var o = govde.querySelector(".mo-oyun"), a = o && o.querySelector(".mo-alan"); if (!a) return;
    a.style.transform = "";
    if (!kok.classList.contains("tam")) return;
    var g = o.clientWidth, y = o.clientHeight, yan = o.querySelector(".mo-alt");
    if (getComputedStyle(o).gridTemplateColumns.split(" ").length > 1) g -= yan.offsetWidth + 24;
    else y -= yan.offsetHeight + o.querySelector(".mo-ust").offsetHeight + o.querySelector(".mo-durum").offsetHeight + 36;
    if (a.offsetWidth && a.offsetHeight) a.style.transform = "scale(" + Math.min(g / a.offsetWidth, y / a.offsetHeight, 2.4) + ")";
  }
  function tamYap(ac2) {
    kok.classList.toggle("tam", ac2); document.documentElement.classList.toggle("tam-ekranda", ac2);
    tamB.textContent = ac2 ? "✕ Tam ekrandan çık" : "⛶ Tam ekran"; sigdir();
  }
  function tamKapat() { if (tamEl() === kok) { var s = (document.exitFullscreen || document.webkitExitFullscreen).call(document); if (s && s.catch) s.catch(function () {}); } tamYap(false); }
  tamB.addEventListener("click", function () {
    if (kok.classList.contains("tam")) return tamKapat();
    tamYap(true);
    var iste = kok.requestFullscreen || kok.webkitRequestFullscreen;
    if (iste) try { var s = iste.call(kok); if (s && s.catch) s.catch(function () {}); } catch (e) {}
  });
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (t) { document.addEventListener(t, function () { if (!tamEl() && kok.classList.contains("tam")) tamYap(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && kok.classList.contains("tam") && !tamEl() && !document.querySelector("dialog[open]")) tamKapat(); });
  window.addEventListener("resize", sigdir);
  tamYap(false);
  var sag = el("div", "mo-sag"); sag.appendChild(tamB); sag.appendChild(sesB);
  ust.appendChild(geri); ust.appendChild(baslik); ust.appendChild(sag);
  kok.appendChild(liste); kok.appendChild(ust); kok.appendChild(govde);

  var acik;
  function ac1(id, kaydir) {
    var o = OYUNLAR.filter(function (x) { return x[0] === id; })[0];
    id = o ? id : null;
    if (acik === id) return;
    acik = id; iptal(); govde.innerHTML = ""; if (izle) izle.disconnect();
    if (!o && kok.classList.contains("tam")) tamKapat();
    liste.hidden = !!o; ust.hidden = govde.hidden = !o;
    var duzen = document.getElementById("mo-duzen"); if (duzen) duzen.classList.toggle("oyunda", !!o);   // oyun açıkken fayda kartı gizli
    baslik.textContent = o ? o[1] : ""; baslik.dataset.id = id || "";
    if (kaydir) { if (o) kok.scrollIntoView(); else window.scrollTo(0, 0); }
    if (!o) return;
    govde.innerHTML = "<p class='mo-yukleniyor'>Yükleniyor…</p>";
    say("olay/masa/" + id, "Masa Oyunları: " + id);
    yukle(id, function () {
      if (acik !== id) return;
      govde.innerHTML = "";
      var kap = el("div", "mo-oyun"); govde.appendChild(kap);
      M.oyunlar[id](kap); sigdir(); kap.addEventListener("click", function () { setTimeout(sigdir, 0); }); var alan = kap.querySelector(".mo-alan"); if (izle && alan) izle.observe(alan);
    });
  }
  ac1(location.hash.slice(1));
  window.addEventListener("hashchange", function () { ac1(location.hash.slice(1), true); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && ac && ac.state === "running") ac.suspend(); });
})();
