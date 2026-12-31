/* 🙊 Evet Deme Hayır De (evet.html): sorulara "evet" ve "hayır" demeden cevap ver, piyonun tahta yürüsün. Kurallar site CLAUDE.md'de.
   Bütün çizimler SVG, bütün sesler Web Audio; resim ve ses dosyası yok. */
(function () {
  "use strict";
  var kutu = document.getElementById("ed");
  if (!kutu) return;
  var KACAMAK = 2, TAHT = 4;
  var YOL = [
    { id: "koy", ad: "Köy Meydanı", soru: 5, renk: "#2e7d43", acik: "#a9dba0", koyu: "#1f5c30", yazi: "#fff" },
    { id: "tilki", ad: "Tilki Ormanı", soru: 10, renk: "#b8500f", acik: "#f7b267", koyu: "#7c3406", yazi: "#fff" },
    { id: "saray", ad: "Saray Kapısı", soru: 10, renk: "#23407a", acik: "#7f9fd6", koyu: "#142a57", yazi: "#fff" },
    { id: "kral", ad: "Kral Yolu", soru: 15, renk: "#5b2a8c", acik: "#a67bd6", koyu: "#3a1761", yazi: "#ffe08a" },
    { id: "taht", ad: "Taht", soru: 0, renk: "#8a5a00", acik: "#ffd766", koyu: "#6b4300", yazi: "#fff" }
  ];
  var RENK = ["#d62839", "#1769d1", "#12805c", "#7a3fb5", "#c2410c", "#c2257a", "#0e7490", "#374151"];
  var RENK_AD = ["Kırmızı", "Mavi", "Yeşil", "Mor", "Turuncu", "Pembe", "Turkuaz", "Gri"];
  // Piyon silüetleri 40×40 kutuda, beyaz; "R" yerine piyonun rengi gelir
  var SEKIL = [
    ["At", '<path d="M11 35c0-9 6-11 6-17l-6 4-4-4 8-10 1-5 4 4c9 1 14 9 13 28z"/><circle cx="18" cy="13" r="1.8" fill="R"/>'],
    ["Kedi", '<path d="M6 5l8 5q6-2 12 0l8-5v16c0 9-6 14-14 14S6 30 6 21z"/><circle cx="14.5" cy="20" r="2.3" fill="R"/><circle cx="25.5" cy="20" r="2.3" fill="R"/><path d="M17.5 25h5l-2.5 3z" fill="R"/>'],
    ["Baykuş", '<path d="M7 5q6 4 13 3 7 1 13-3v18c0 8-6 13-13 13S7 31 7 23z"/><circle cx="14" cy="17" r="5" fill="R"/><circle cx="26" cy="17" r="5" fill="R"/><circle cx="14" cy="17" r="2"/><circle cx="26" cy="17" r="2"/><path d="M17.5 23h5L20 28z" fill="R"/>'],
    ["Ejderha", '<path d="M8 3l7 7h7l7-5-2 8 8 8c2 4-1 7-5 6l-7-1c0 4 3 6 5 9H9c-4-8-4-15 0-22z"/><path d="M4 14l5 2-3 3zM3 22l5 1-3 4z"/><circle cx="21" cy="16" r="2" fill="R"/><circle cx="31" cy="22" r="1.2" fill="R"/>'],
    ["Tavşan", '<path d="M12 16C7 2 13-1 17 13q3-1 6 0C27-1 33 2 28 16q4 4 4 9c0 7-5 11-12 11S8 32 8 25q0-5 4-9z"/><circle cx="15" cy="23" r="2.2" fill="R"/><circle cx="25" cy="23" r="2.2" fill="R"/><path d="M18 28h4l-2 2.5z" fill="R"/>'],
    ["Balık", '<path d="M3 20C9 9 22 9 29 18l8-7v18l-8-7C22 31 9 31 3 20z"/><circle cx="11" cy="18" r="2" fill="R"/><path d="M17 14q3 6 0 12" fill="none" stroke="R" stroke-width="2"/>']
  ];

  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-evet-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem("kk-evet-" + k); else localStorage.setItem("kk-evet-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/evet/" + y, "Evet Deme Hayır De"); }
  function rast(d) { return d[Math.floor(Math.random() * d.length)]; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  var yavas = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var A = Object.assign({ n: 3, ses: true, kisi: [0, 1, 2, 3].map(function (i) { return { ad: "", renk: i, sekil: i }; }) }, oku("ayar", {}));
  var O = null, onceki = null, bitirSor = false, donuyor = 0, sonBas = 0, ac = null;

  // ---- Ses ----
  function nota(f, bas, sure, tip, guc, f2) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain(), s = ac.createBiquadFilter();
    o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    s.type = "lowpass"; s.frequency.value = tip === "sawtooth" ? 1300 : 9000;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(s); s.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + sure + 0.02);
  }
  function dizi(d, ara, sure, guc) { d.forEach(function (f, i) { nota(f, i * ara, sure, "triangle", guc); }); }
  var SES = {
    basla: function () { dizi([523, 784], 0.13, 0.3, 0.3); },
    tik: function () { nota(900, 0, 0.05, "triangle", 0.25, 600); },
    secildi: function () { dizi([784, 1175], 0.1, 0.35, 0.3); },
    kart: function () { nota(300, 0, 0.16, "triangle", 0.3, 700); },
    kral: function () { [[392, 0], [392, 0.16], [392, 0.32], [523, 0.48], [659, 0.75], [784, 0.95]].forEach(function (n) { nota(n[0], n[1], 0.3, "sawtooth", 0.2); nota(n[0] / 2, n[1], 0.3, "triangle", 0.2); }); },
    soru: function () { nota(620, 0, 0.09, "triangle", 0.25, 820); },
    kacamak: function () { nota(520, 0, 0.16, "square", 0.12, 390); nota(390, 0.16, 0.22, "square", 0.12, 300); },
    dedi: function () { nota(150, 0, 0.55, "sawtooth", 0.4, 110); nota(158, 0, 0.55, "sawtooth", 0.3, 116); nota(330, 0.55, 0.5, "triangle", 0.25, 160); },
    demedi: function () { dizi([523, 659, 784, 1047], 0.08, 0.3, 0.28); },
    adim: function () { for (var i = 0; i < 5; i++) { nota(i % 2 ? 210 : 260, i * 0.2, 0.09, "triangle", 0.4, 110); } },
    kazandi: function () { dizi([523, 659, 784, 1047, 784, 1047], 0.13, 0.32, 0.28); [1047, 1319, 1568].forEach(function (f) { nota(f, 0.85, 1.3, "triangle", 0.15); }); }
  };
  function cal(ad) {
    if (!A.ses) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SES[ad](); } catch (e) {}
  }
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}

  // ---- Çizim ----
  function agac(x, y, b, c) { return '<path d="M' + x + " " + (y - b) + "l" + b * 0.34 + " " + b * 0.42 + "h" + -b * 0.12 + "l" + b * 0.2 + " " + b * 0.38 + "h" + -b * 0.84 + "l" + b * 0.2 + " " + -b * 0.38 + "h" + -b * 0.12 + 'z" fill="' + c + '"/><path d="M' + (x - b * 0.05) + " " + (y - b * 0.2) + "h" + b * 0.1 + "v" + b * 0.2 + "h" + -b * 0.1 + 'z" fill="' + c + '"/>'; }
  function ev(x, y, g, c, p) { return '<path d="M' + x + " " + y + "v" + -g * 0.55 + "l" + g / 2 + " " + -g * 0.45 + "l" + g / 2 + " " + g * 0.45 + "v" + g * 0.55 + 'z" fill="' + c + '"/><path d="M' + (x + g * 0.2) + " " + (y - g * 0.42) + "h" + g * 0.2 + "v" + g * 0.2 + "h" + -g * 0.2 + "zM" + (x + g * 0.58) + " " + (y - g * 0.4) + "h" + g * 0.22 + "v" + g * 0.4 + "h" + -g * 0.22 + 'z" fill="' + p + '"/>'; }
  function kule(x, y, g, h, c, p) { return '<path d="M' + x + " " + y + "v" + -h + "h" + g / 5 + "v5h" + g / 5 + "v-5h" + g / 5 + "v5h" + g / 5 + "v-5h" + g / 5 + "v" + h + 'z" fill="' + c + '"/><path d="M' + (x + g * 0.38) + " " + (y - h * 0.4) + "v-8q" + g * 0.12 + " -7 " + g * 0.24 + ' 0v8z" fill="' + p + '"/>'; }
  function tac(x, y, g, c) { return '<path d="M' + x + " " + y + "l" + -g * 0.08 + " " + -g * 0.6 + "l" + g * 0.3 + " " + g * 0.28 + "l" + g * 0.28 + " " + -g * 0.48 + "l" + g * 0.28 + " " + g * 0.48 + "l" + g * 0.3 + " " + -g * 0.28 + "l" + -g * 0.08 + " " + g * 0.6 + 'z" fill="' + c + '"/>'; }
  function tilki(x, y, c) { return '<g transform="translate(' + x + " " + y + ')"><path d="M4 0V-14Q4-24 14-24L16-34 22-28 28-34 30-22 38-17 29-14V0H24V-9H11V0Z" fill="' + c + '"/><path d="M5-8Q-12-2-13-18-8-10 4-17Z" fill="' + c + '"/><circle cx="27" cy="-21" r="1.5" fill="#ffe9c9"/></g>'; }
  function nobetci(x, y, c) { return '<g fill="' + c + '" transform="translate(' + x + " " + y + ')"><path d="M0 0V-20Q0-26 6-26H12Q18-26 18-20V0H11V-10H7V0Z"/><circle cx="9" cy="-32" r="5.5"/><path d="M3-33Q9-45 15-33Z"/><path d="M22 0V-44H24V0ZM20-43 23-53 26-43Z"/></g>'; }
  // Basamağın manzarası: solda (0–85) ve sağda (275–360) silüetler; y = zemin. Yolda da kart başlığında da aynı.
  function manzara(k, y) {
    var c = YOL[k].koyu, a = YOL[k].acik;
    if (k === 0) return ev(4, y, 36, c, a) + ev(44, y, 27, c, a) + agac(80, y, 32, c) + agac(286, y, 36, c) + ev(302, y, 30, c, a) + agac(345, y, 44, c);
    if (k === 1) return agac(14, y, 52, c) + agac(43, y, 40, c) + agac(71, y, 50, c) + tilki(292, y, c) + agac(346, y, 50, c);
    if (k === 2) return kule(2, y, 28, 50, c, a) + kule(30, y, 24, 32, c, a) + nobetci(58, y, c) + nobetci(278, y, c) + kule(306, y, 24, 32, c, a) + kule(330, y, 28, 50, c, a);
    var g = k === 3 ? "#ffd766" : "#8a5a00";
    return tac(12, y - 6, 34, g) + '<path d="M56 ' + y + "v-46h3v46zM59 " + (y - 46) + "h20l-6 8 6 8h-20z" + '" fill="' + g + '"/>' + tac(314, y - 6, 34, g) + '<path d="M301 ' + y + "v-46h3v46zM301 " + (y - 46) + "h-20l6 8-6 8h20z" + '" fill="' + g + '"/>';
  }
  function taht(x, y) { return '<g transform="translate(' + x + " " + y + ') scale(.7)"><path d="M-20 0V-46Q-20-60 0-66 20-60 20-46V0Z" fill="#7a1f3d"/><path d="M-20 0V-46Q-20-60 0-66 20-60 20-46V0" fill="none" stroke="#b27a00" stroke-width="4"/><path d="M-26 0V-22H-18V-14H18V-22H26V0Z" fill="#b27a00"/>' + tac(-9, -46, 18, "#ffd766") + "</g>"; }
  function sekil(s, r) { return SEKIL[s][1].replace(/"R"/g, '"' + r + '"'); }
  // Piyon: taban (0,0), yükseklik ~46
  function piyon(p) {
    var r = RENK[p.renk];
    return '<ellipse cx="0" cy="1" rx="17" ry="5" fill="#000" opacity=".22"/><path d="M-15 0Q-15-7-8-9L-6-18H6L8-9Q15-7 15 0Z" fill="' + r + '" stroke="#fff" stroke-width="1.5"/><circle cx="0" cy="-29" r="17" fill="' + r + '" stroke="#fff" stroke-width="2"/><g transform="translate(-12 -41) scale(.6)" fill="#fff">' + sekil(p.sekil, r) + "</g>";
  }
  function piyonSvg(p) { return '<svg viewBox="-20 -50 40 58" aria-hidden="true">' + piyon(p) + "</svg>"; }

  var H = 93;
  function yer(i, adim) { var n = O.kisi.length; return { x: 180 + (i - (n - 1) / 2) * 78, yx: 180 + (i - (n - 1) / 2) * 44, y: (TAHT - adim) * H + 73 }; }
  function yol() {
    var t = "";
    YOL.forEach(function (b, k) {
      var y = (TAHT - k) * H;
      t += '<rect y="' + y + '" width="360" height="' + (H + 1) + '" fill="' + b.acik + '"/>' + manzara(k, y + 51);
    });
    t += '<path d="M88 ' + H * 5 + "V" + H * 0.6 + "H272V" + H * 5 + 'Z" fill="#f3e3bf"/><path d="M88 ' + H * 5 + "V" + H * 0.6 + "M272 " + H * 5 + "V" + H * 0.6 + '" stroke="#b9975b" stroke-width="4"/>';
    YOL.forEach(function (b, k) {
      var y = (TAHT - k) * H;
      t += '<rect x="12" y="' + (y + 43) + '" width="336" height="47" rx="21" fill="#f3e3bf" stroke="' + b.renk + '" stroke-width="4"/>';
      if (k === TAHT) t += taht(180, y + 45);
      else t += '<rect x="106" y="' + (y + 1) + '" width="148" height="23" rx="13" fill="' + b.renk + '"/><text x="180" y="' + (y + 18) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + b.yazi + '">' + b.ad + "</text>";
    });
    O.kisi.forEach(function (p, i) {
      var q = yer(i, p.adim), s = i === O.kim && O.durum === "sira";
      t += '<g class="ed-p" data-p="' + i + '" transform="translate(' + q.x + " " + q.y + ')"><g class="' + (s ? "ed-zipla" : "") + '">' + piyon(p) + '</g><text y="13" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2b1c14">' + esc(p.ad.length > 10 ? p.ad.slice(0, 9) + "…" : p.ad) + "</text></g>";
    });
    return '<svg class="ed-yol" viewBox="0 0 360 ' + H * 5 + '" role="img" aria-label="' + esc(O.kisi.map(function (p) { return p.ad + ": " + YOL[p.adim].ad; }).join(", ")) + '">' + t + "</svg>";
  }
  // Piyon bir önceki basamaktan yenisine yürür (yolda daralır, meydanda açılır)
  function yurut(i, eski) {
    var g = kutu.querySelector('[data-p="' + i + '"]'); if (!g || !g.animate) return;
    cal("adim"); if (yavas) return;
    var a = yer(i, eski), b = yer(i, eski + 1), n = 10, k = [];
    for (var j = 0; j <= n; j++) {
      var u = j / n, w = Math.sin(Math.PI * u), x = a.x + (a.yx - a.x) * w, y = a.y + (b.y - a.y) * u - (j % 2 ? 7 : 0);
      k.push({ transform: "translate(" + x + "px," + y + "px)" });
    }
    g.animate(k, { duration: 1100, easing: "linear" });
  }

  // ---- Oyun ----
  function deste(id) {
    var hepsi = window.KK_EVET[id].split("\n"), c = oku("cikan", {})[id] || [];
    return karistir(hepsi.map(function (_, i) { return i; })).sort(function (x, y) { return c.indexOf(x) - c.indexOf(y); });
  }
  function kartCek() {
    var p = O.kisi[O.kim], id = YOL[Math.min(p.adim, 3)].id, d = O.deste[id];
    if (!d || !d.length) d = O.deste[id] = deste(id);
    // Kral Yolu'nda yanan, aynı gizli kelimeyle yeniden karşılaşmasın
    var j = 0;
    if (id === "kral") { j = d.findIndex(function (n) { return p.gizli.indexOf(gizliKelime(n)) < 0; }); if (j < 0) j = 0; }
    var n = d.splice(j, 1)[0], c = oku("cikan", {});
    c[id] = (c[id] || []).filter(function (x) { return x !== n; }).concat(n); yaz("cikan", c);
    if (id === "kral") p.gizli.push(gizliKelime(n));
    O.kart = { id: id, n: n, soru: 0, kac: 0 };
  }
  function gizliKelime(n) { return window.KK_EVET.kral.split("\n")[n].split(":")[0]; }
  function sorular() { var s = window.KK_EVET[O.kart.id].split("\n")[O.kart.n]; if (O.kart.id === "kral") s = s.slice(s.indexOf(":") + 1); return s.split("|"); }
  function basla() {
    yaz("ayar", A);
    O = { kim: 0, tur: 1, durum: "sira", son: null, oku: null, deste: {}, kart: null, sonuc: null, uzatma: null,
      kisi: A.kisi.slice(0, A.n).map(function (p, i) { return { ad: p.ad.trim() || (i + 1) + ". oyuncu", renk: p.renk, sekil: p.sekil, adim: 0, okudu: 0, gizli: [] }; }) };
    onceki = null; bitirSor = false; cal("basla"); say("basla-" + A.n);
  }
  // Okuyan rastgele, ama adil: az okuyanın şansı yüksek; aynı kişi üst üste en çok 2 kez (4 kişide hiç) okur.
  function okuyanSec() {
    var d = O.kisi.map(function (_, i) { return i; }).filter(function (i) { return i !== O.kim; });
    if (d.length > 1) { var az = d.filter(function (i) { return !(i === O.son && (d.length > 2 || O.ustUste >= 2)); }); d = az; }
    var en = Math.min.apply(null, d.map(function (i) { return O.kisi[i].okudu; })), torba = [];
    d.forEach(function (i) { for (var k = Math.max(1, 4 - 2 * (O.kisi[i].okudu - en)); k > 0; k--) torba.push(i); });
    var s = rast(torba);
    O.ustUste = s === O.son ? O.ustUste + 1 : 1; O.son = O.oku = s; O.kisi[s].okudu++;
  }
  function cark() {
    okuyanSec(); O.durum = "okuyan";
    if (O.kisi.length < 3 || yavas) { cal("secildi"); return; }
    donuyor = 14;
    var d = O.kisi.map(function (_, i) { return i; }).filter(function (i) { return i !== O.kim; }), kalan = donuyor;
    (function don() {
      if (!O || O.durum !== "okuyan") { donuyor = 0; return; }
      if (--kalan <= 0) { donuyor = 0; cal("secildi"); ciz(); return; }
      var e = document.getElementById("ed-cark"); if (e) e.textContent = O.kisi[d[(kalan + d.indexOf(O.oku)) % d.length]].ad;
      cal("tik"); setTimeout(don, 70 + (14 - kalan) * 16);
    })();
  }
  function kartAc() { if (!O.kart) kartCek(); O.durum = "kart"; cal(O.kart.id === "kral" ? "kral" : "kart"); }
  function bitir(oldu, neden) {
    onceki = JSON.stringify(O);
    var p = O.kisi[O.kim];
    O.sonuc = { oldu: oldu, neden: neden, eski: p.adim, gizli: O.kart.id === "kral" ? gizliKelime(O.kart.n) : null };
    if (O.uzatma) O.uzatma.gecen = O.uzatma.gecen.concat(oldu ? [O.kim] : []);
    else if (oldu) p.adim++;
    O.durum = "sonuc"; cal(oldu ? "demedi" : "dedi");
  }
  function siradaki() {
    O.kart = O.sonuc = null; onceki = null; O.durum = "sira"; O.oku = null;
    if (O.uzatma) {
      var u = O.uzatma, s = u.kim.indexOf(O.kim) + 1;
      if (s < u.kim.length) { O.kim = u.kim[s]; return; }
      if (u.gecen.length === 1) return kazan(u.gecen[0]);
      if (u.gecen.length) u.kim = u.gecen;
      u.gecen = []; O.kim = u.kim[0]; O.tur++; return;
    }
    var bitti = O.kisi.some(function (p) { return p.adim >= TAHT; }), i = O.kim + 1;
    // Biri tahta çıktıysa turun kalanında yalnız Kral Yolu'ndakiler (hâlâ yetişebilecekler) oynar
    while (i < O.kisi.length && bitti && O.kisi[i].adim < 3) i++;
    if (i < O.kisi.length) { O.kim = i; return; }
    if (bitti) {
      var k = O.kisi.map(function (_, j) { return j; }).filter(function (j) { return O.kisi[j].adim >= TAHT; });
      if (k.length === 1) return kazan(k[0]);
      O.uzatma = { kim: k, gecen: [] }; O.kim = k[0]; O.tur++; return;
    }
    O.kim = 0; O.tur++;
  }
  function kazan(i) { O.durum = "bitti"; O.kazanan = i; cal("kazandi"); say("bitti-" + O.kisi.length); }

  // ---- Ekranlar ----
  function dugme(is, yazi, sinif, ek) { return '<button type="button" class="' + (sinif || "") + '" data-is="' + is + '"' + (ek || "") + ">" + yazi + "</button>"; }
  function ayar() {
    var kayit = oku("oyun", null), s = "";
    for (var i = 0; i < A.n; i++) {
      var p = A.kisi[i];
      s += '<div class="ed-kisi" style="--r:' + RENK[p.renk] + '"><span class="ed-kim">' + piyonSvg(p) + '</span><input id="ed-ad' + i + '" maxlength="12" autocomplete="off" aria-label="' + (i + 1) + '. oyuncunun adı" placeholder="' + (i + 1) + '. oyuncu" value="' + esc(p.ad) + '">' +
        dugme("renk", "Renk", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun rengini değiştir, şu an " + RENK_AD[p.renk] + '"') + dugme("sekil", "Piyon", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun piyonunu değiştir, şu an " + SEKIL[p.sekil][0] + '"') + "</div>";
    }
    return '<div class="ky-ayar">' + (kayit ? dugme("surdur", "Yarım kalan oyuna devam et", "ky-basla") : "") +
      '<div><h2>Kaç kişi oynuyor?</h2><div class="ky-sec">' + [2, 3, 4].map(function (n) { return dugme("n", n, "", ' data-n="' + n + '" aria-pressed="' + (A.n === n) + '"'); }).join("") + "</div></div>" +
      "<div><h2>Adınızı yazın, piyonunuzu seçin</h2>" + s + "</div>" + dugme("basla", "Oyunu başlat", "ky-basla") +
      '<div class="ed-yasak"><p><b>Hep yasak:</b> evet, hayır, “hı hı” ve kafa sallamak.</p><p><b>Kaçamak kelimeler:</b> ' + "olabilir, belki, hmmm, bilmiyorum, sanırım, galiba, tabii, yok, aynen, yani. Bir kartta toplam 2 kez serbest, üçüncüde yanarsın. 3 saniye susmak da kaçamaktır.</p><p><b>👑 Kral Yolu:</b> bu on kelimeden biri gizlice tamamen yasaktır. Hangisi olduğunu yalnız kartı okuyan görür.</p></div></div>";
  }
  function alt() { return '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç", "ky-az") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Oyunu bitir", "ky-az") + "</div>"; }
  function basamak(p) { return O.uzatma ? 3 : p.adim; }
  function kim(p) { return '<b class="ed-ad" style="background:' + RENK[p.renk] + '">' + esc(p.ad) + "</b>"; }
  function kartEkran() {
    var k = O.kart, b = YOL.findIndex(function (y) { return y.id === k.id; }), Y = YOL[b], q = sorular(), s = q[k.soru], m = /^\[(.+?)\]\s*/.exec(s), son = k.soru === q.length - 1;
    if (m) s = s.slice(m[0].length);
    return '<div class="ed-kart" style="--b:' + Y.renk + ";--a:" + Y.acik + ";--y:" + Y.yazi + '"><div class="ed-manzara"><svg viewBox="0 0 360 60" aria-hidden="true">' + manzara(b, 60) + "</svg><h2>" + Y.ad + "</h2></div>" +
      (k.id === "kral" ? '<p class="ed-gizli">🤫 Gizli yasak: <b>' + gizliKelime(k.n) + "</b><small>Gülme, belli etme! Bir kez derse DEDİ'ye bas.</small></p>" : "") +
      '<div class="ed-nokta" aria-hidden="true">' + q.map(function (_, i) { return "<i" + (i <= k.soru ? ' class="d"' : "") + "></i>"; }).join("") + "</div>" +
      '<p class="ed-no">' + esc(O.kisi[O.kim].ad) + " cevaplıyor · Soru " + (k.soru + 1) + "/" + q.length + "</p>" +
      '<div class="ed-soru" aria-live="polite">' + (m ? "<small>" + esc(m[1]) + "</small>" : "") + "<p>" + esc(s) + "</p></div></div>" +
      (son ? dugme("demedi", "DEMEDİ ✓<small>Kart bitti, bir adım ilerler</small>", "ed-ileri ed-demedi") : dugme("soru", "Sonraki soru →", "ed-ileri")) +
      '<div class="ky-iki">' + dugme("kacamak", "KAÇAMAK<small>" + (k.kac < KACAMAK ? k.kac + "/" + KACAMAK + " kullandı" : "hakkı bitti, basarsan yanar") + "</small>", "ed-kacamak") + dugme("dedi", "DEDİ ✗<small>" + (k.id === "kral" ? "evet, hayır, gizli kelime" : "evet ya da hayır") + "</small>", "ed-dedi") + "</div>";
  }
  function oyun() {
    var p = O.kisi[O.kim], d = O.durum, o = O.oku == null ? null : O.kisi[O.oku], ust;
    if (d === "kart") return '<div class="ky-sahne ed-sahne ed-okuma">' + kartEkran() + "</div>";
    if (d === "sira") ust = "<h2>Sıra: " + kim(p) + "</h2><p>" + (O.uzatma ? "Eşitlik bozma: bir Kral Yolu kartı daha!" : YOL[p.adim].ad + " kartı, " + YOL[p.adim].soru + " soru" + (p.adim === 3 ? ". Bu kartta gizli bir kelime de yasak!" : "")) + "</p></div>" + dugme("cark", "Kartı kim okuyacak?", "ky-basla");
    else if (d === "okuyan") ust = donuyor ? '<h2>Kartı kim okuyacak?</h2><p class="ed-cark" id="ed-cark">…</p></div>' + dugme("kartac", "Seçiliyor…", "ky-basla", " disabled") :
      "<h2>Kartı " + kim(o) + " okuyacak!</h2><p>Telefonu " + esc(o.ad) + " alsın, " + esc(p.ad) + " ekranı görmesin.</p></div>" + dugme("kartac", "Telefon bende, kartı aç", "ky-basla");
    else {
      var s = O.sonuc, tahta = p.adim === TAHT && s.oldu && !O.uzatma;
      ust = "<h2>" + (s.oldu ? "DEMEDİ! " + (tahta ? "👑" : "👏") : "YANDI! 🔥") + "</h2><p>" + kim(p) + " " + (s.oldu ? (O.uzatma ? "bu kartı da atlattı." : tahta ? "tahta ulaştı!" : "bir adım ilerledi: " + YOL[p.adim].ad) : (s.neden === "kacamak" ? "üçüncü kaçamağı yaptı" : "yasak kelimeyi söyledi") + ", yerinde kaldı.") + "</p>" + (s.gizli ? '<p class="ed-acik">Gizli kelime: <b>' + s.gizli + "</b></p>" : "") + "</div>" + dugme("devam", "Tamam, devam", "ky-basla");
    }
    return '<div class="ky-sahne ed-sahne"><div class="ky-ust"><span>Tur ' + O.tur + "</span>" + (d === "sonuc" && onceki ? dugme("geri", "Yanlış basıldı, geri al", "ky-az") : "") + '</div><div class="ky-sonuc" aria-live="polite">' + ust + yol() + alt() + "</div>";
  }
  function sonuc() {
    var k = O.kazanan;
    return '<div class="ky-sahne ed-sahne"><div class="ky-sonuc" aria-live="polite"><h2>' + (k == null ? "Oyun yarıda bitti" : "👑 " + kim(O.kisi[k]) + " kral oldu!") + "</h2>" + (k == null ? "" : "<p>Ne evet dedi, ne hayır. Tebrikler!</p>") + "</div>" + yol() + dugme("basla", "Yeni kartlarla oyna", "ky-basla") + dugme("ayar", "Oyuncuları değiştir", "ky-az") + "</div>";
  }
  function ciz() {
    kutu.innerHTML = !O ? ayar() : O.durum === "bitti" ? sonuc() : oyun();
    if (O) yaz("oyun", O.durum !== "bitti" ? O : null);   // ayar ekranı yarım kalan oyunu silmez
  }
  function degis(i, k, n) {   // sıradaki boş renge ya da şekle geçer; oyundaki başkasınınkini almaz
    var v = A.kisi[i][k], dolu = A.kisi.filter(function (_, j) { return j !== i; }).map(function (p) { return p[k]; });
    do { v = (v + 1) % n; } while (dolu.indexOf(v) >= 0);
    A.kisi[i][k] = v; yaz("ayar", A);
  }
  var IS = {
    n: function (b) { A.n = +b.dataset.n; }, renk: function (b) { degis(+b.dataset.i, "renk", RENK.length); }, sekil: function (b) { degis(+b.dataset.i, "sekil", SEKIL.length); },
    basla: basla, cark: cark, kartac: kartAc, devam: siradaki,
    surdur: function () { O = oku("oyun", null); if (O && O.durum === "kart") { O.durum = "okuyan"; } },
    ayar: function () { O = null; },
    soru: function () { O.kart.soru++; cal("soru"); },
    kacamak: function () { if (++O.kart.kac > KACAMAK) bitir(false, "kacamak"); else cal("kacamak"); },
    dedi: function () { bitir(false, "dedi"); }, demedi: function () { bitir(true); },
    geri: function () { O = JSON.parse(onceki); if (O.kart.kac > KACAMAK) O.kart.kac = KACAMAK; },
    ses: function () { A.ses = !A.ses; yaz("ayar", A); },
    bitir: function () { if (bitirSor) { O.durum = "bitti"; O.kazanan = null; bitirSor = false; } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    var is = b.dataset.is, t = Date.now();
    // Çift dokunuş soru atlatmasın
    if (/^(soru|demedi|dedi|kacamak)$/.test(is)) { if (t - sonBas < 350) return; sonBas = t; }
    if (is !== "bitir") bitirSor = false;
    IS[is](b); ciz();
    if (O && O.durum === "sonuc" && O.sonuc.oldu && !O.uzatma && /demedi/.test(is)) yurut(O.kim, O.sonuc.eski);
    if (/^(basla|surdur|cark|kartac|dedi|demedi|kacamak|geri|devam|ayar)$/.test(is)) kutu.scrollIntoView();
    else { var y = kutu.querySelector('[data-is="' + is + '"]' + (b.dataset.i ? '[data-i="' + b.dataset.i + '"]' : b.dataset.n ? '[data-n="' + b.dataset.n + '"]' : "")); if (y) y.focus({ preventScroll: true }); }
  });
  kutu.addEventListener("input", function (e) { var m = /^ed-ad(\d)$/.exec(e.target.id); if (m) { A.kisi[+m[1]].ad = e.target.value; yaz("ayar", A); } });
  ciz();
})();
