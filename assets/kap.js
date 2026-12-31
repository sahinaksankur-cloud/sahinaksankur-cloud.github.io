// 🖐 Eşini Kap (28.12.2026, kullanıcı tasarladı): çark bir konu seçer; her oyuncunun kendi renginde çerçeveli tek kartı vardır, kartlar sırayla açılır.
// İki kart eş olunca yalnız o iki kartın sahibi yarışır, ilk basan alır; kartı eş olmayan basarsa yanlıştır.
// Eli kazanan o konunun dilimini alır, altı dilimi ilk toplayan kazanır. Kartlar data/kap.js (değerler hesapla denetlendi).
// Kart türü: Matematik (data/kap.js), İngilizce (data/kap-ing.js, #ingilizce) ya da Karışık (#karisik: Matematik ve İngilizce havuzları + data/kap-tur.js + assets/kap-cizim.js).
// Kayıt sadece cihazda: localStorage → kk-kap-v1 → { tur, n, sv, tempo, bil, otur, ses, adlar }
(function () {
  "use strict";
  var kok = document.getElementById("kap"), DERS = { mat: window.KAP_VERI, ing: window.KAP_ING };
  if (!kok || !DERS.mat) return;
  var RENK = ["#2f55c8", "#d0278f", "#e23b32", "#f0b400", "#1f9d57", "#f07a1a"];
  var OYR = ["#22b8cf", "#ff7b7b", "#a98bfa", "#a3dc3c"], BILR = "#b4bcc6";
  // Tuşlar soldan sağa oyuncu sırasıyla aynı (kart, düğme ve tuş alt alta gelsin)
  var TUSLAR = { 2: "AL", 3: "AGL", 4: "AFJL" };
  var TEMPO = { rahat: 5200, normal: 3600, hizli: 2400 }, BIL = { kolay: [4500, 8000, .05], orta: [2600, 5200, .025], zor: [1400, 3200, .008] };
  var dokunmatik = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  var A = { tur: "mat", n: 1, sv: "orta", tempo: "normal", bil: "kolay", otur: dokunmatik ? "karsi" : "yan", ses: true, adlar: ["", "", "", ""] };
  try { var k0 = JSON.parse(localStorage.getItem("kk-kap-v1")) || {}; Object.keys(A).forEach(function (x) { if (k0[x] !== undefined) A[x] = k0[x]; }); if (!Array.isArray(A.adlar)) A.adlar = ["", "", "", ""]; } catch (e) {}
  if (!DERS[A.tur] && A.tur !== "kar") A.tur = "mat";
  if (!DERS.mat[A.sv]) A.sv = "orta";
  function adresten() { var h = location.hash.slice(1); if (h === "ingilizce" && DERS.ing) A.tur = "ing"; else if (h === "karisik" && window.KAP_CIZIM) A.tur = "kar"; else if (h === "matematik") A.tur = "mat"; }
  adresten();
  function sakla() { try { localStorage.setItem("kk-kap-v1", JSON.stringify(A)); } catch (e) {} }
  function say(y, b) { if (window.KK_SAY) window.KK_SAY("olay/kap/" + y, b || "Eşini Kap"); }
  function temizAd(x) { return String(x || "").replace(/[<>&"'`]/g, "").slice(0, 14); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function ara(a, b) { return a + Math.random() * (b - a); }

  // ---- Ses ----
  var ac = null, EZGI = { tik: [[700, 0, .04, .1]], cevir: [[330, 0, .06, .14]], kap: [[523, 0, .12, .25], [784, .1, .25, .25]], yanlis: [[220, 0, .18, .25], [165, .15, .3, .25]], kacti: [[392, 0, .15, .18], [330, .14, .22, .18]], son: [[523, 0, .2, .25], [659, .15, .2, .25], [784, .3, .2, .25], [1047, .45, .6, .28]] };
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  function cal(ad) {
    if (!A.ses) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
      EZGI[ad].forEach(function (n) {
        var t = ac.currentTime + n[1], o = ac.createOscillator(), g = ac.createGain();
        o.type = "triangle"; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(n[3], t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + n[2] + .02);
      });
    } catch (e) {}
  }

  // ---- Matematik yazımı ----
  function grup(s, i) { for (var d = 0, j = i; j < s.length; j++) { if (s[j] === "{") d++; if (s[j] === "}" && !--d) return [s.slice(i + 1, j), j + 1]; } return [s.slice(i + 1), s.length]; }
  function pasta(a, b) {
    var t = "", f = function (k) { var r = (k / b) * 2 * Math.PI - Math.PI / 2; return (20 + 18 * Math.cos(r)).toFixed(2) + " " + (20 + 18 * Math.sin(r)).toFixed(2); };
    if (b === 1) t = "<circle cx='20' cy='20' r='18' fill='#2f8fd6'/>";
    else for (var k = 0; k < b; k++) t += "<path d='M20 20L" + f(k) + "A18 18 0 0 1 " + f(k + 1) + "Z' fill='" + (k < a ? "#2f8fd6" : "#fff") + "' stroke='#1d2b45' stroke-width='1.4'/>";
    return "<svg class='kp-pasta' viewBox='0 0 40 40' role='img' aria-label='" + a + "/" + b + " boyalı daire'>" + t + "<circle cx='20' cy='20' r='18' fill='none' stroke='#1d2b45' stroke-width='1.6'/></svg>";
  }
  function mat(s) {
    var o = "", i = 0, g, m;
    while (i < s.length) {
      var c = s[i];
      if (c === "^" && s[i + 1] === "{") { g = grup(s, i + 1); o += "<sup>" + mat(g[0]) + "</sup>"; i = g[1]; continue; }
      if (c === "_" && s[i + 1] === "{") { g = grup(s, i + 1); o += "<sub>" + mat(g[0]) + "</sub>"; i = g[1]; continue; }
      if (c === "P" && s[i + 1] === "{") { g = grup(s, i + 1); m = g[0].split("/"); o += pasta(+m[0], +m[1]); i = g[1]; continue; }
      if (c === "√" || c === "∛") {
        if (s[i + 1] === "{") g = grup(s, i + 1); else { m = s.slice(i + 1).match(/^(\d+|[a-z])/); g = [m[0], i + 1 + m[0].length]; }
        o += "<span class='kp-kok'>" + (c === "∛" ? "<i>3</i>" : "") + "<span><svg viewBox='0 0 10 20' preserveAspectRatio='none' aria-hidden='true'><path d='M.5 12.5L2.6 11L5.6 19L9.8 .6'/></svg><span class='gorunmez'>√</span>" + mat(g[0]) + "</span></span>"; i = g[1]; continue;
      }
      if (c === "{") {
        g = grup(s, i); var d = 0, y = -1;
        for (var j = 0; j < g[0].length; j++) { if (g[0][j] === "{") d++; if (g[0][j] === "}") d--; if (g[0][j] === "/" && !d) { y = j; break; } }
        o += y < 0 ? mat(g[0]) : "<span class='kp-kesir'><span>" + mat(g[0].slice(0, y)) + "</span><span>" + mat(g[0].slice(y + 1)) + "</span></span>";
        i = g[1]; continue;
      }
      if (c === "¦") { o += "<br>"; i++; continue; }
      o += (c === "x" || c === "e" || c === "f") ? "<em>" + c + "</em>" : c === "<" ? "&lt;" : c; i++;
    }
    return o;
  }
  function sade(s) { return s.replace(/[{}^_\\]/g, ""); }
  // Kart ile değerini yan yana yazar: √49 = 7 · 2x = 6 → x = 3 · 2, 5, 8, ? → 11
  function esit(k, tur) {
    if (tur === "trk") return k.y + (k.a.tuzak ? "" : " = " + k.a.T[1 - k.t].ad);
    if (tur === "sekil" || tur === "simetri" || tur === "geo") return cizTek(k);
    if (k.a.T[0].ad) return ingTek(k, tur);
    if (tur === "x") return mat(k.y) + " → <em>x</em> = " + mat(k.d);
    if (tur === "dizi") return mat(k.y) + " → " + mat(k.d);
    var y = k.y.split("¦"), r = y[1] ? mat(y[0]) + " ise " + mat(y[1]) : mat(y[0]);
    return y[0] === k.d ? r : r + " = " + mat(k.d);
  }
  // Aile = { d: anahtar, T: taraflar }. Taraf = birbirinin yerine geçen yüzler; eş hep başka taraftan gelir (hot ile 🥵 aynı taraf, cold öbür taraf).
  Object.keys(DERS.mat).forEach(function (sv) {
    DERS.mat[sv].forEach(function (k) {
      k.L = k.aile.map(function (a) { var i = a.indexOf(": "); return { d: a.slice(0, i), T: a.slice(i + 2).split("; ").map(function (y) { return { y: [y] }; }) }; });
    });
  });
  if (DERS.ing) Object.keys(DERS.ing).forEach(function (sv) {
    DERS.ing[sv].forEach(function (k) {
      k.ing = true;
      k.L = k.satir.trim().split("\n").map(function (l) {
        var P = l.split("|").map(function (x) { return x.trim(); }), a = { d: l, tr: k.tur === "esa" ? P.shift() : "" };
        a.T = P.map(function (x) { var q = x.split("="); return { y: q[0].split("~"), ad: q[0].split("~")[0], tr: q[1] || "" }; });
        if (!a.tr) a.tr = k.tur === "tr" ? P[1] : a.T[0].tr;
        return a;
      });
    });
  });
  // İngilizce eşin açıklaması: çift + Türkçesi
  function ingEs(k1, k2, tur) {
    if (k1.t > k2.t) { var x = k1; k1 = k2; k2 = x; }
    var a = k1.a, y1 = k1.y, y2 = k2.y, ek = "", ok = tur === "zit" ? " ↔ " : tur === "gecmis" ? " → " : " = ";
    if (tur === "trk") return "<span class='kp-esit'>" + y1 + " = " + y2 + "</span>";
    if (tur === "zit") { y1 = y1 === a.T[0].ad ? y1 : y1 + " " + a.T[0].ad; y2 = y2 === a.T[1].ad ? y2 : y2 + " " + a.T[1].ad; ek = a.T[0].tr + ok + a.T[1].tr; }
    else if (tur === "gecmis") { y1 = y1 === a.T[0].ad ? y1 : y1 + " " + a.T[0].ad; ek = a.tr; }
    else if (tur === "tr") ek = k1.t === 0 ? (k2.t === 1 ? "" : a.tr) : a.T[0].ad;
    else ek = k1.t === 0 || tur === "esa" ? a.tr : a.T[0].ad + " (" + a.tr + ")";
    return "<span class='kp-esit'>" + y1 + ok + y2 + "</span>" + (ek ? "<span class='kp-esit kp-tr'>" + ek + "</span>" : "");
  }
  // ---- Karışık: altı dilim. Matematik ve İngilizce diliminde her elde o dersin rastgele bir konusu gelir (havuz) ----
  if (window.KAP_TUR && window.KAP_CIZIM && DERS.ing) {
    DERS.kar = {};
    Object.keys(DERS.mat).forEach(function (sv) {
      var F = window.KAP_TUR[sv].trim().split("\n").map(function (l) { var P = l.split("|").map(function (x) { return x.trim(); }); return { d: l, tuzak: P.length < 2, T: P.map(function (x) { return { y: [x], ad: x }; }) }; });
      DERS.kar[sv] = [{ ad: "Matematik", havuz: DERS.mat[sv] }, { ad: "İngilizce", havuz: DERS.ing[sv] }, { ad: "Türkçe", tur: "trk", soz: true, L: F }].concat(window.KAP_CIZIM[sv]);
    });
  }
  function T() { return O.alt || O.K[O.konu]; } // elde oynanan konu
  function cizTek(k) { return "<span class='kp-mini'>" + k.y + "</span>" + (k.a.deger && k.y !== k.a.deger ? (k.a.tuzak ? " " : " = ") + (/[a-z]/i.test(k.a.deger) ? k.a.deger : mat(k.a.deger)) : ""); }
  function cizEs(k1, k2, tur) {
    if (tur === "geo" && (k1.y === k1.a.deger || k2.y === k1.a.deger)) return "<span class='kp-esit'>" + cizTek(k1.y === k1.a.deger ? k2 : k1) + "</span>";
    if (tur === "geo") return "<span class='kp-esit'>" + cizTek(k1) + "</span><span class='kp-esit'>" + cizTek(k2) + "</span>";
    return "<span class='kp-esit'>" + cizTek(k1) + " = " + cizTek(k2) + "</span><span class='kp-esit kp-tr'>" + (tur === "sekil" ? "aynı desen, rengi farklı" : "aynı şeklin döndürülmüşü") + "</span>";
  }
  function ingTek(k, tur) { // tek kartın anlamı (eş yokken gösterilir)
    var a = k.a, w = a.T[0].ad;
    if (tur === "zit") return k.y + ": " + (k.y === a.T[k.t].ad ? "" : a.T[k.t].ad + ", ") + a.T[k.t].tr;
    if (tur === "esa") return k.y + ": " + a.tr;
    if (tur === "gecmis") return k.y + ": " + (k.y === w ? "" : w + ", ") + a.tr;
    if (tur === "tr") return k.t === 0 ? k.y + ": " + a.tr : k.y + ": " + w;
    return k.y + ": " + (k.t === 0 ? "" : w + ", ") + a.tr;
  }

  // ---- Zamanlayıcılar (mola verince durur) ----
  var Z = [], O = null, mola = false;
  function sonra(fn, ms) { var z = { fn: fn, ms: ms }; z.kur = function () { z.id = setTimeout(function () { Z = Z.filter(function (q) { return q !== z; }); fn(); }, z.ms); }; Z.push(z); if (!mola) z.kur(); }
  function temizle() { Z.forEach(function (z) { clearTimeout(z.id); }); Z = []; }

  // ---- Giriş ekranı ----
  function secim(ad, baslik, l) {
    return "<div class='kp-sec'><b>" + baslik + "</b><div>" + l.map(function (x) { return "<button type='button' data-ad='" + ad + "' data-d='" + x[0] + "' aria-pressed='" + (String(A[ad]) === String(x[0])) + "'>" + x[1] + "</button>"; }).join("") + "</div></div>";
  }
  function adlar() {
    return "<div class='kp-sec'><b>Oyuncular</b><div class='kp-adlar'>" + OYR.slice(0, +A.n).map(function (c, i) {
      return "<label style='--r:" + c + "'><span aria-hidden='true'>" + (i + 1) + "</span><input type='text' maxlength='14' autocomplete='off' data-oy='" + i + "' value='" + temizAd(A.adlar[i]) + "' placeholder='" + (i + 1) + ". oyuncu' aria-label='" + (i + 1) + ". oyuncunun adı'></label>";
    }).join("") + "</div></div>";
  }
  function giris() {
    O = null; temizle(); mola = false; document.body.classList.remove("kp-acik");
    kok.className = "kp card";
    if (!DERS[A.tur]) A.tur = "mat"; var V = DERS[A.tur];
    kok.innerHTML = (DERS.ing ? secim("tur", "Kartlar", (DERS.kar ? [["kar", "🎨 Karışık"]] : []).concat([["mat", "🧮 Matematik"], ["ing", "🔤 İngilizce"]])) : "") + secim("n", "Kaç kişi?", [[1, "🤖 Tek (bilgisayara karşı)"], [2, "2 kişi"], [3, "3 kişi"], [4, "4 kişi"]]) + (+A.n > 1 ? adlar() : "") +
      secim("sv", "Seviye", [["kolay", "Kolay"], ["orta", "Orta"], ["ileri", "İleri"]]) +
      "<div class='kp-konular'>" + V[A.sv].map(function (k, i) { return "<span style='background:" + RENK[i] + "'>" + k.ad + "</span>"; }).join("") + "</div>" +
      (+A.n === 1 ? secim("bil", "Bilgisayar", [["kolay", "Yavaş"], ["orta", "Orta"], ["zor", "Hızlı"]]) : secim("otur", "Nasıl oturuyorsunuz?", [["karsi", "Karşılıklı"], ["yan", "Yan yana"]])) +
      secim("tempo", "Kartların hızı", [["rahat", "Rahat"], ["normal", "Normal"], ["hizli", "Hızlı"]]) +
      "<button type='button' class='btn primary kp-basla' data-is='basla'>🎡 Oyunu başlat</button>";
  }

  // ---- Oyun ----
  function basla() {
    var n = +A.n, tek = n === 1;
    O = { n: tek ? 2 : n, tek: tek, konu: -1, masa: [], ceza: [], disk: [], kacan: [], durum: "cark", acan: -1, el: 0, aci: 0, not: "", K: DERS[A.tur][A.sv] };
    O.ad = tek ? ["Sen", "Bilgisayar"] : [1, 2, 3, 4].slice(0, n).map(function (x) { return temizAd(A.adlar[x - 1]).trim() || x + ". oyuncu"; });
    for (var i = 0; i < O.n; i++) O.disk.push([0, 0, 0, 0, 0, 0]);
    O.not = "Çarkı çevir, konu belli olsun!";
    document.body.classList.add("kp-acik");
    ciz(); say("basla-" + (A.tur === "mat" ? "" : A.tur + "-") + A.sv + "-" + (tek ? "tek" : n), "Eşini Kap başladı");
    if (document.activeElement) document.activeElement.blur();
  }
  function konular() { var L = []; for (var i = 0; i < 6; i++) if (O.disk.some(function (d) { return !d[i]; })) L.push(i); return L; }
  function herkes() { return O.disk.map(function (d, i) { return i; }); }
  function canli(p) { return !O.ceza[p]; }
  function renk(p) { return O.tek && p === 1 ? BILR : OYR[p]; }
  function oy(p) { return "<b class='kp-oy' style='--r:" + renk(p) + "'>" + O.ad[p] + "</b>"; }
  function tus(p) { return O.tek ? "Boşluk" : TUSLAR[O.n][p]; }

  function diskSvg(d, boy) {
    var t = ""; for (var i = 0; i < 6; i++) {
      var a = (i / 6) * 2 * Math.PI - Math.PI / 2, b = ((i + 1) / 6) * 2 * Math.PI - Math.PI / 2, f = function (r) { return (50 + 44 * Math.cos(r)).toFixed(1) + " " + (50 + 44 * Math.sin(r)).toFixed(1); };
      t += "<path d='M50 50L" + f(a) + "A44 44 0 0 1 " + f(b) + "Z' fill='" + (d[i] ? RENK[i] : "rgba(255,255,255,.14)") + "' stroke='#fff' stroke-width='3' stroke-linejoin='round'/>";
    }
    return "<svg class='kp-disk' viewBox='0 0 100 100' style='width:" + boy + "px' role='img' aria-label='" + d.filter(Boolean).length + " dilim'>" + t + "</svg>";
  }
  function cark() {
    var L = konular(), n = L.length, t = "";
    L.forEach(function (k, i) {
      var a = (i / n) * 360, w = 360 / n, f = function (g) { var r = (g - 90) * Math.PI / 180; return (100 + 92 * Math.cos(r)).toFixed(2) + " " + (100 + 92 * Math.sin(r)).toFixed(2); };
      t += n === 1 ? "<circle cx='100' cy='100' r='92' fill='" + RENK[k] + "'/>" : "<path d='M100 100L" + f(a) + "A92 92 0 " + (w > 180 ? 1 : 0) + " 1 " + f(a + w) + "Z' fill='" + RENK[k] + "' stroke='#fff' stroke-width='2.5'/>";
      var s = O.K[k].ad.split(" "), m = Math.ceil(s.length / 2), S = s.length > 1 ? [s.slice(0, m).join(" "), s.slice(m).join(" ")] : s;
      t += "<g transform='rotate(" + (a + w / 2) + " 100 100)'>" + S.map(function (x, j) { return "<text x='100' y='" + (S.length > 1 ? 30 + j * 12 : 35) + "'>" + x + "</text>"; }).join("") + "</g>";
    });
    return "<div class='kp-cark'><svg viewBox='0 0 200 200' aria-hidden='true'><circle cx='100' cy='100' r='99' fill='#ffd54a'/><g class='kp-don' style='transform:rotate(" + O.aci + "deg)'>" + t + "</g><circle cx='100' cy='100' r='17' fill='#fff' stroke='#ffd54a' stroke-width='5'/>" +
      "<path d='M100 24L88 0H112Z' fill='#fff' stroke='#1d2b45' stroke-width='2.5' stroke-linejoin='round'/></svg>" + (O.durum === "cark" ? "<button type='button' data-is='cevir'>Çevir!</button>" : "") + "</div>";
  }
  function kart(k, i) {
    var es = O.goster && O.goster.indexOf(i) >= 0;
    if (T().ciz && k.y[0] === "<") return "<div class='kp-kart cizim" + (O.yeni === i ? " yeni" : "") + (es ? " es" : O.goster ? " soluk" : "") + "'>" + k.y + "</div>";
    if (T().ing || T().soz || (T().ciz && /[a-zçğıöşü]{2}/i.test(k.y))) {
      var harf = /[a-zçğıöşü]/i.test(k.y), kel = Math.max.apply(null, k.y.split(" ").map(function (w) { return w.length; }));
      return "<div class='kp-kart " + (!harf ? "emoji" : "soz" + (k.y.length > 18 ? " metin" : kel > 11 ? " enuzun" : kel > 8 ? " uzunca" : "")) + (O.yeni === i ? " yeni" : "") + (es ? " es" : O.goster ? " soluk" : "") + "'><div>" + k.y + "</div></div>";
    }
    var u = sade(k.y.split("¦")[0]).length; es = O.goster && O.goster.indexOf(i) >= 0;
    return "<div class='kp-kart" + (u > 16 ? " cok" : u > 9 ? " uzun" : "") + (O.yeni === i ? " yeni" : "") + (es ? " es" : O.goster ? " soluk" : "") + "'><div>" + mat(k.y) + "</div></div>";
  }
  // Oyuncunun kartı: üstünde adı, çevresinde rengi; bu tarafta oturuyorsa kartına da basabilir
  function sahip(p, basar) {
    var acan = O.acan === p && O.durum === "oyun";
    return "<div class='kp-sahip" + (acan ? " acan" : "") + (O.ceza[p] ? " cezali" : "") + (basar && !(O.tek && p === 1) ? " basar" : "") + "' data-p='" + p + "' style='--r:" + renk(p) + "'><b>" + (O.tek && p === 1 ? "🤖 " : "") + O.ad[p] + (acan ? " <i>açtı</i>" : "") + "</b>" + kart(O.masa[p], p) + "</div>";
  }
  function dugmeler(L) {
    return "<div class='kp-dugmeler'>" + L.map(function (p) {
      if (O.tek && p === 1) return "<div class='kp-bil'>" + diskSvg(O.disk[1], 54) + "<b>🤖 Bilgisayar</b></div>";
      var oyun = O.durum === "oyun", kapali = !oyun || O.ceza[p];
      return "<button type='button' class='kp-kap' data-p='" + p + "' style='--r:" + OYR[p] + "'" + (kapali ? " aria-disabled='true'" : "") + ">" + diskSvg(O.disk[p], 54) + "<span><b>" + (oyun ? O.ceza[p] ? "Yanlış bastın" : "KAP!" : O.ad[p]) + "</b><small>" + (oyun ? O.ad[p] : O.disk[p].filter(Boolean).length + " / 6 dilim") + "</small></span>" + (dokunmatik ? "" : "<kbd>" + tus(p) + "</kbd>") + "</button>";
    }).join("") + "</div>";
  }
  // Karşılıklı 3–4 kişide iki sıra: üstte karşıdakilerin, altta (kendi düğmesinin hemen üstünde) bu taraftakilerin kartı
  function masaCiz(L, ters) {
    var D = herkes().filter(function (p) { return L.indexOf(p) < 0; }); if (ters) D.reverse();
    var f = function (P, b) { return P.map(function (p) { return sahip(p, b); }).join(""); };
    if (D.length && O.n > 2) return "<div class='kp-masa iki'><div>" + f(D) + "</div><div>" + f(L, true) + "</div></div>";
    return "<div class='kp-masa n" + O.n + "'>" + f(L, true) + f(D) + "</div>";
  }
  var IPUCU = { esa: "Aynı anlama gelen kartı ara", zit: "Zıt anlamlı kartı ara", resim: "Kelime ile resmi eştir", gecmis: "Fiil ile geçmiş hâli eştir", tr: "Aynı şeyi anlatan kartı ara", tanim: "Kelime ile tanımı eştir", trk: "Aynı anlama gelen kartı ara", sekil: "Deseni aynı olan kartı ara, renge aldanma", simetri: "Döndürünce aynı olan kartı ara, aynadakine aldanma", geo: "Aynı şekli ya da aynı değeri gösteren kartı ara" };
  function yarim(L, ters) {
    var k = O.konu >= 0 ? T() : null, ic;
    if (O.durum === "oyun" || O.durum === "kacti") {
      ic = "<p class='kp-ipucu' style='--k:" + RENK[O.konu] + "'><b>" + (O.alt ? O.K[O.konu].ad + ": " : "") + k.ad + "</b> " + (O.not || (IPUCU[k.tur] ? IPUCU[k.tur] : k.tur === "x" ? "x değeri aynı olan kartı ara" : k.tur === "dizi" ? "Sıradaki sayısı aynı olan kartı ara" : "Değeri aynı olan kartı ara")) + "</p>" + masaCiz(L, ters);
    } else ic = "<div class='kp-not' aria-live='" + (ters ? "off" : "polite") + "'>" + O.not + "</div>";
    return "<div class='kp-yarim" + (ters ? " ters" : "") + "'>" + ic + dugmeler(L) + "</div>";
  }
  function ciz() {
    var h = herkes(), karsi = !O.tek && A.otur === "karsi";
    var ust = karsi ? yarim(O.n === 2 ? [1] : O.n === 3 ? [2] : [3, 2], true) : "", alt = yarim(karsi ? (O.n === 2 ? [0] : [0, 1]) : h, false);
    var orta = O.durum === "cark" || O.durum === "donuyor" ? cark() : "";
    kok.className = "kp oyunda" + (karsi ? " karsi" : "") + (orta ? " carkli" : "");
    kok.innerHTML = "<button type='button' class='kp-mola' data-is='mola' aria-label='Mola'>⏸</button>" + ust + "<div class='kp-orta'>" + orta + "</div>" + alt;
    O.yeni = -1;
  }

  function cevir() {
    if (O.durum !== "cark") return;
    var L = konular(), n = L.length, i = Math.floor(Math.random() * n), w = 360 / n;
    O.konu = L[i]; O.alt = O.K[O.konu].havuz ? rs(O.K[O.konu].havuz) : null; O.durum = "donuyor"; O.not = "Dönüyor…"; ciz();
    var hedef = 360 - (i * w + w * ara(.2, .8)), yeni = O.aci - (O.aci % 360) + 360 * 4 + hedef, g = kok.querySelector(".kp-don");
    O.aci = yeni; g.getBoundingClientRect(); g.style.transform = "rotate(" + yeni + "deg)";
    for (var t = 0; t < 12; t++) sonra(function () { cal("tik"); }, 2600 * (1 - Math.pow(1 - t / 12, .55)));
    sonra(function () { O.not = "<b class='kp-konu' style='background:" + RENK[O.konu] + "'>" + O.K[O.konu].ad + (O.alt ? ": " + O.alt.ad : "") + "</b> Hazır ol!"; cal("kap"); kok.querySelectorAll(".kp-not").forEach(function (e) { e.innerHTML = O.not; }); sonra(elBasla, 1500); }, 2800);
  }

  // ---- Bir el: kartlar sırayla değişir, araya bir eş gelir ----
  function aileSec(yok) {
    var k = T(), L = k.L, tz = O.masa.some(function (x) { return x.a.tuzak; }), U = L.filter(function (a) { return yok.indexOf(a.d) < 0 && !(a.tuzak && tz); });
    if (k.ciz && yok.length && Math.random() < { kolay: .4, orta: .65, ileri: .8 }[A.sv]) { // şaşırtmaca: aynı gruptan (bir noktası eksik desen, aynadaki şekil)
      var gr = rs(O.masa).a.g, S = U.filter(function (a) { return a.g === gr; }); if (S.length) return rs(S);
    }
    if ((k.ing || k.soz) && yok.length && Math.random() < .6) { // şaşırtmaca: masadakilere yakın satırdan (elmanın yanına armut)
      var Y = O.masa.map(function (k) { return L.indexOf(k.a); }), Q = U.filter(function (a) { var i = L.indexOf(a); return Y.some(function (j) { return Math.abs(i - j) <= 4; }); });
      if (Q.length) return rs(Q);
    }
    return rs(U);
  }
  function yuz(a, yok) { // ailenin bir yüzü; yok = kullanılmayacak taraflar
    var t; do t = Math.floor(Math.random() * a.T.length); while (yok && yok.indexOf(t) >= 0);
    return { a: a, d: a.d, t: t, y: rs(a.T[t].y) };
  }
  function elBasla() {
    O.durum = "oyun"; O.ceza = []; O.masa = []; O.es = null; O.goster = null; O.not = ""; O.el++; O.acan = -1; O.sira = Math.floor(Math.random() * O.n);
    for (var i = 0; i < O.n; i++) { O.masa.push(yuz(aileSec(O.masa.map(function (k) { return k.d; })))); }
    O.kala = 1 + Math.floor(Math.random() * 5);
    ciz(); sonra(degis, TEMPO[A.tempo] + 1200);
  }
  function degis() {
    if (O.durum !== "oyun") return;
    var s = O.sira, diger = O.masa.filter(function (k, i) { return i !== s; }), yeni, B = BIL[A.bil];
    do O.sira = (O.sira + 1) % O.n; while (!canli(O.sira));
    O.not = ""; O.acan = s;
    // Eş, kartı açılan ile bekleyen başka bir oyuncu arasında olur; dilimi eksik olanlar öne alınır ki oyun uzamasın
    var eksik = function (i) { return !O.disk[i][O.konu]; }, H = herkes().filter(function (i) { return i !== s && canli(i) && !O.masa[i].a.tuzak; }), E = H.filter(eksik);
    O.kala--;
    if (O.kala <= 0 && O.kala > -4 && !eksik(s) && herkes().filter(function (i) { return canli(i) && eksik(i); }).length > 1 && Math.random() < .6) H = [];
    if (O.kala <= 0 && H.length) {
      var h = rs(E.length ? E : H);
      yeni = yuz(O.masa[h].a, [O.masa[h].t]);
      O.es = [h, s];
      if (O.tek) sonra(function () { kap(1); }, ara(B[0], B[1]));
      sonra(kacti, O.tek ? 12000 : 9000 + TEMPO[A.tempo]);
    } else {
      yeni = yuz(aileSec(diger.map(function (k) { return k.d; }).concat(O.masa[s].d)));
      if (O.tek && Math.random() < B[2]) sonra(function () { kap(1); }, 900);
      sonra(degis, TEMPO[A.tempo]);
    }
    O.masa[s] = yeni; O.yeni = s; cal("cevir"); ciz();
  }
  function ikili() { var t = T().tur; if (T().ciz) return cizEs(O.masa[O.es[0]], O.masa[O.es[1]], t); if (T().ing || T().soz) return ingEs(O.masa[O.es[0]], O.masa[O.es[1]], t); return "<span class='kp-esit'>" + esit(O.masa[O.es[0]], t) + "</span><span class='kp-esit'>" + esit(O.masa[O.es[1]], t) + "</span>"; }
  function yaz(tip) { O.kacan.push({ tip: tip, konu: O.konu, ic: tip === "yanlis" ? O.masa.map(function (k) { return "<span class='kp-esit'>" + esit(k, T().tur) + "</span>"; }).join("") : ikili() }); }
  function kacti() {
    yaz("kacti"); temizle(); cal("kacti");
    O.durum = "kacti"; O.goster = O.es; O.not = "Kaçtı! Eş olanlar bunlardı."; ciz();
    sonra(function () { O.durum = "oyun"; O.goster = null; O.es = null; O.not = ""; O.kala = 2 + Math.floor(Math.random() * 4); esBoz(); ciz(); sonra(degis, TEMPO[A.tempo]); }, 3500);
  }
  function esBoz() { // eşlerden birini başka değere çevir
    var g = {}; O.masa.forEach(function (k, i) { if (g[k.d]) { O.masa[i] = yuz(aileSec(O.masa.map(function (x) { return x.d; }))); O.yeni = O.acan = i; } g[O.masa[i].d] = 1; });
  }
  function kap(p) {
    if (!O || mola || O.durum !== "oyun" || O.ceza[p]) return;
    if (O.es && O.es.indexOf(p) >= 0) {
      if (O.tek && p === 1) yaz("kacti");
      cal("kap"); elBitti(p, "", (O.tek ? "" : "<span class='kp-kimin'>Eş kartlar: " + oy(O.es[0]) + " " + oy(O.es[1]) + "</span>") + ikili()); return;
    }
    O.ceza[p] = true; cal("yanlis");
    if (O.es) { yaz("baska"); O.not = oy(p) + " yanlış bastı, bu eli bekliyor."; ciz(); return; } // masada eş olduğu söylenmez, ipucu olur
    if (!(O.tek && p === 1)) yaz("yanlis");
    var kalan = herkes().filter(canli);
    var hepsi = O.masa.map(function (k) { return "<span class='kp-esit'>" + esit(k, T().tur) + "</span>"; }).join("");
    if (kalan.length === 1) { elBitti(kalan[0], (O.tek && p === 0 ? "Eş yoktu, yanlış bastın. " : oy(p) + " yanlış bastı, eş yoktu. "), hepsi); return; }
    if (!canli(O.sira)) do O.sira = (O.sira + 1) % O.n; while (!canli(O.sira));
    O.not = oy(p) + " yanlış bastı, bu eli bekliyor."; ciz();
  }
  function elBitti(p, once, ic) {
    temizle();
    var yeni = !O.disk[p][O.konu], sen = O.tek && p === 0;
    O.disk[p][O.konu] = 1;
    var kn = "<b class='kp-konu' style='background:" + RENK[O.konu] + "'>" + O.K[O.konu].ad + "</b>";
    O.not = "<p>" + once + "<strong>" + (sen ? (yeni ? "Dilimi kaptın! 🎉" : "Eli kazandın, dilimi korudun! 🛡️") : oy(p) + (yeni ? " dilimi kaptı!" : " eli kazandı, bu dilim onda zaten vardı.")) + "</strong> " + kn + "</p><div class='kp-esler'>" + ic + "</div>";
    if (O.disk[p].every(Boolean)) { bitti(p); return; }
    O.durum = "cark"; O.bitis = Date.now(); ciz();
  }
  function bitti(p) {
    O.durum = "bitti"; cal("son");
    say("bitti-" + (O.tek ? (p ? "kaybetti" : "kazandi") : O.n + "kisi"), "Eşini Kap bitti");
    var gor = {}, L = O.kacan.filter(function (k) { if (gor[k.ic]) return false; return gor[k.ic] = 1; }).slice(-12);
    document.body.classList.remove("kp-acik"); kok.className = "kp card";
    kok.innerHTML = "<div class='kp-son'>" + diskSvg(O.disk[p], 120) + "<h2>" + (O.tek ? (p ? "Bilgisayar diski tamamladı" : "🏆 Diski tamamladın!") : "🏆 " + O.ad[p] + " diski tamamladı!") + "</h2><p>" + O.el + " el oynandı.</p><div class='kp-son-diskler'>" + O.disk.map(function (d, i) { return "<span>" + diskSvg(d, 56) + oy(i) + "</span>"; }).join("") + "</div>" +
      "<div class='kp-alt'><button type='button' class='btn primary' data-is='basla'>🔄 Yeniden oyna</button><button type='button' class='btn' data-is='giris'>Ayarlar</button></div></div>" +
      (L.length ? "<h3>📌 Kaçırdıkların</h3><ul class='kp-kacan'>" + L.map(function (k) { return "<li><b class='kp-konu' style='background:" + RENK[k.konu] + "'>" + O.K[k.konu].ad + "</b>" + (k.tip === "yanlis" ? "<small>Burada eş yoktu:</small>" : k.tip === "baska" ? "<small>Eş başka iki karttaydı:</small>" : "") + "<div class='kp-esler'>" + k.ic + "</div></li>"; }).join("") + "</ul>" : "<p class='kp-temiz'>Hiç eş kaçmadı. 👏</p>");
    kok.scrollIntoView();
  }
  function molaAc() {
    if (!O || mola || O.durum === "bitti") return;
    mola = true; Z.forEach(function (z) { clearTimeout(z.id); });
    var d = document.createElement("div"); d.className = "kp-perde";
    d.innerHTML = "<div><h2>⏸ Mola</h2><button type='button' class='btn primary' data-is='devam'>Devam et</button><button type='button' class='btn' data-is='ses'>" + (A.ses ? "🔊 Ses açık" : "🔇 Ses kapalı") + "</button><button type='button' class='btn' data-is='giris'>Oyunu bitir</button></div>";
    kok.appendChild(d);
  }
  function devam() { mola = false; var p = kok.querySelector(".kp-perde"); if (p) p.remove(); Z.forEach(function (z) { z.kur(); }); }

  // ---- Dokunma ve tuşlar ----
  kok.addEventListener("pointerdown", function (e) { var b = e.target.closest(".kp-kap, .kp-sahip.basar"); if (b) { e.preventDefault(); kap(+b.dataset.p); } });
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("kp-kap")) { if (e.detail === 0) kap(+b.dataset.p); return; }
    if (b.dataset.ad) { A[b.dataset.ad] = b.dataset.ad === "n" ? +b.dataset.d : b.dataset.d; sakla(); giris(); return; }
    var is = b.dataset.is;
    if (is === "basla") basla(); else if (is === "cevir") cevir(); else if (is === "mola") molaAc(); else if (is === "devam") devam(); else if (is === "giris") giris();
    else if (is === "ses") { A.ses = !A.ses; sakla(); b.textContent = A.ses ? "🔊 Ses açık" : "🔇 Ses kapalı"; }
  });
  kok.addEventListener("input", function (e) { var i = e.target.dataset.oy; if (i !== undefined) { A.adlar[+i] = temizAd(e.target.value); sakla(); } });
  document.addEventListener("keydown", function (e) {
    if (!O || O.durum === "bitti" || e.repeat) return;
    if (e.code === "Escape") { if (mola) devam(); else molaAc(); return; }
    if (mola) return;
    if (O.durum === "cark" && (e.code === "Space" || e.code === "Enter")) { e.preventDefault(); if (Date.now() - (O.bitis || 0) > 900) cevir(); return; }
    if (O.tek) { if (e.code === "Space") { e.preventDefault(); kap(0); } return; }
    for (var i = 0; i < O.n; i++) if (e.code === "Key" + TUSLAR[O.n][i]) kap(i);
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) molaAc(); });

  window.KAP_TEST = { mat: mat, durum: function () { return O; }, kap: kap };
  window.addEventListener("hashchange", function () { if (!O || O.durum === "bitti") { adresten(); giris(); } });
  giris();
})();
