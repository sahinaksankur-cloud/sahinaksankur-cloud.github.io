/* Obur ile İngilizce (Kuzey Kampüs): kelime oyunu. uret.py ile üretilir; yeni*.js ve unite-01.py değiştirilir. */
(function () {
  "use strict";
  var kok = document.getElementById("oy"); if (!kok) return;
  var KAYIT = "kk-obur-kelime-1", H = 720, LH = 900, ARA = 620, KAPI = LH + 680, TAU = Math.PI * 2;
  var UNITE = [{"ad": "Animal Bodies", "tr": "Hayvanların vücudu"}, {"ad": "How Animals Live", "tr": "Hayvanlar nasıl yaşar"}, {"ad": "Things Change", "tr": "Katı, sıvı, gaz: her şey değişir"}, {"ad": "In the Kitchen", "tr": "Mutfakta: yiyecekler, karışımlar"}];
  var LV = [
    { ad: "Toprak Altı", k: "1/10'ler", D: 10, p: "1/10 1/10 2/10 2/10 3/10", z: "#8a5a3a", s: "🪨🥔🥕" },
    { ad: "Çimenlik", k: "1/5'ler", D: 5, p: "1/5 1/5 2/5 3/5", z: "#6dbb4f", s: "🌱🍀🌼" },
    { ad: "Çiçek Bahçesi", k: "1/12'ler", D: 12, p: "1/12 2/12 2/12 3/12 4/12 5/12", z: "#e58fb4", s: "🌷🌸🌻" },
    { ad: "Göl Kıyısı", k: "1/8'ler", D: 8, p: "1/8 1/8 2/8 3/8 4/8", z: "#4fb3d9", s: "🪷🌿💧" },
    { ad: "Orman", k: "1/6'ler", D: 6, p: "1/6 1/6 2/6 3/6", z: "#2f8a5b", s: "🌲🍄🌳" },
    { ad: "Kumsal", k: "onda birler ve beşte birler", D: 10, p: "1/10 2/10 1/5 2/5 1/2", z: "#e9b75c", s: "🌴🐚🌵" },
    { ad: "Kırmızı Kayalar", k: "sekizde birler ve dörtte birler", D: 8, p: "1/8 2/8 3/8 1/4 1/2", z: "#d0694a", s: "🪨🌵🔥" },
    { ad: "Karlı Dağ", k: "altıda birler ve üçte birler", D: 6, p: "1/6 2/6 1/3 1/2 2/3", z: "#a9cdea", s: "❄️🏔️⛄" },
    { ad: "Bulutlar", k: "on ikide birlerle karışık", D: 12, p: "1/12 1/6 1/4 1/3 5/12", z: "#8fa6ee", s: "☁️🌈☁️" },
    { ad: "Yıldızlar", k: "hepsi karışık", D: 12, p: "1/12 1/6 1/4 1/3 1/2 3/4", z: "#2c2a63", s: "⭐🪐🌙" }
  ];
  var RENK = ["#e4572e", "#f3a712", "#4caf50", "#2f7ed8", "#9b5de5", "#00a6a6", "#e0559a"];
  // ---- Kayıt ----
  var K = { ses: true, un: 1, u: {}, zor: {} }, Y; // u: ünite no → { acik, yildiz }
  try { var eski = JSON.parse(localStorage.getItem(KAYIT)); if (eski) for (var q0 in K) if (eski[q0] !== undefined) K[q0] = eski[q0]; if (eski && eski.yildiz) K.u[1] = { acik: eski.acik || 0, yildiz: eski.yildiz }; } catch (e) {} // ilk sürümde tek ünite vardı
  if (!UNITE[K.un - 1]) K.un = 1;
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }

  // ---- Ses ----
  var ac = null;
  function nota(f, bas, sure, tip, g, f2) {
    if (!K.ses) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + bas;
      o.type = tip || "triangle"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g || 0.18, t + 0.015); v.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(v); v.connect(ac.destination); o.start(t); o.stop(t + sure + 0.03);
    } catch (e) {}
  }
  var SES = {
    ye: function (o) { var f = 330 * Math.pow(2, o * 1.5); nota(260, 0, 0.07, "square", 0.06, 480); nota(f, 0.06, 0.16); nota(f * 1.25, 0.15, 0.2); },
    fazla: function () { nota(300, 0, 0.45, "sawtooth", 0.09, 110); nota(200, 0.12, 0.4, "triangle", 0.12, 90); },
    tam: function () { [523, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.09, 0.26, "triangle", 0.2); }); nota(1568, 0.4, 0.6, "sine", 0.1); },
    tirman: function (o, w) { var n = Math.max(2, Math.round(w / 12)); for (var i = 0; i < n; i++) nota(294 * Math.pow(2, o + i / 12), 0.3 + i * 0.07, 0.08, "sine", 0.09); },
    bolge: function (i) { var k = Math.pow(2, i / 12); [392, 494, 587, 784].forEach(function (f, j) { nota(f * k, j * 0.11, 0.22, "triangle", 0.16); nota(f * k / 2, j * 0.11, 0.25, "sine", 0.08); }); },
    hop: function () { nota(392, 0.1, 0.12, "square", 0.08); nota(784, 0.2, 0.3, "triangle", 0.2, 1568); },
    patla: function () { nota(900, 0, 0.3, "sine", 0.05, 1700); nota(140, 0.3, 0.3, "sawtooth", 0.1, 50); },
    son: function () { [523, 523, 523, 659, 784, 1047, 1319].forEach(function (f, i) { nota(f, i * 0.15, 0.32, "triangle", 0.2); }); }
  };

  // ---- Ekran ----
  kok.innerHTML =
    '<div class="oy-ust"><b id="oy-ad"></b><span id="oy-yildiz"></span><span class="oy-btns"><button type="button" data-is="tam">⛶ Tam ekran</button><button type="button" data-is="yol" aria-label="Bölgeler">🗺</button><button type="button" data-is="ses" aria-label="Sesi aç/kapat"></button></span></div>' +
    '<div class="oy-islem" id="oy-islem" aria-live="polite"></div>' +
    '<div class="oy-alan" id="oy-alan"><canvas id="oy-tuval" aria-label="Oyun alanı"></canvas><div class="oy-perde" id="oy-perde"></div></div>';
  function el(id) { return document.getElementById(id); }
  var tuval = el("oy-tuval"), cx = tuval.getContext("2d"), alan = el("oy-alan"), perde = el("oy-perde"), W = 600, O = 1, tam = false;
  function boyutla() {
    var w = alan.clientWidth || 360, h = alan.clientHeight || 480, d = window.devicePixelRatio || 1, eski = W;
    O = h / H; W = w / O; tuval.width = Math.round(w * d); tuval.height = Math.round(h * d); cx.setTransform(O * d, 0, 0, O * d, 0, 0);
    if (G && eski !== W) { G.x = Math.min(G.x, W - 40); G.iz = [];  }
    ciz();
  }
  function sik(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }

  // ---- İngilizce ses: cihazın kendi sesi ----
  function oku(m, yavas) {
    var s = window.speechSynthesis; if (!s || !K.ses) return;
    try { s.cancel(); var u = new SpeechSynthesisUtterance(m), l = s.getVoices().filter(function (v) { return v.lang.replace("_", "-") === "en-US"; }); u.lang = "en-US"; u.rate = yavas ? 0.65 : 0.85; var v = l.filter(function (v) { return /Samantha|Ava|Google US/.test(v.name); })[0] || l[0]; if (v) u.voice = v; s.speak(u); } catch (e) {}
  }
  function sesVar() { return K.ses && !!window.speechSynthesis; }

  // ---- Sorular ----
  var KEL = {}, VERI = [], BOLGE = null, BENZER = [], DEPO = window.KK_OKU = window.KK_OKU || {}, KOD = document.currentScript ? document.currentScript.src : "";
  function yukle(n, ol, hata) { // her ünitenin kelimesi ve resmi kendi dosyasında, gerekince iner
    if (DEPO[n]) { if (ol) ol(); return; }
    var s = document.createElement("script"); s.src = KOD.replace("obur-kelime.js", "obur-kelime-u" + (n < 10 ? "0" : "") + n + ".js"); s.onload = function () { if (ol && DEPO[n]) ol(); }; s.onerror = function () { s.remove(); if (hata) hata(); }; document.head.appendChild(s);
  }
  function unite(n) { K.un = n; Y = K.u[n] = K.u[n] || { acik: 0, yildiz: [] }; var d = DEPO[n]; VERI = d.k; BOLGE = d.b; BENZER = d.z; KEL = {}; [n - 1, n].forEach(function (m) { if (DEPO[m]) DEPO[m].k.forEach(function (k) { KEL[k.e] = k; }); }); }
  function uniteAc(n) { G = null; mesaj("Ünite yükleniyor…"); yukle(n, function () { unite(n); yaz(); yol(); if (n > 1) yukle(n - 1, function () { if (K.un === n) unite(n); }); }, function () { mesaj("Ünite yüklenemedi. İnternetini kontrol et, üniteye yeniden dokun."); }); }
  function ogrenilen(i) { return [].concat.apply([], BOLGE.slice(0, i + 1).map(function (b) { return b.ogren ? b.w : []; })); } // yalnız öğretilen kelime sorulur
  function karis(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = l[i]; l[i] = l[j]; l[j] = x; } return l; }
  function benzer(a, b, z) { return (z || BENZER).some(function (g) { return g.indexOf(a) >= 0 && g.indexOf(b) >= 0; }); }
  // Yeni kelimeler dörder dörder, kısalar önce: [ilk parça, ikinci parça]
  function parca4(b) { var l = b.w.slice().sort(function (x, y) { return x.length - y.length; }); return l.length > 5 ? [l.slice(0, 4), l.slice(4)] : [l]; }
  function resimS(w, grup, tur, hep, z, n) { // tur "resim": resmi gör, kelimeyi ye; "ses": duy, resmi ye; n: seçenek sayısı
    var l = [w]; karis(grup).concat(karis(hep || grup)).forEach(function (x) { if (l.length < (n || 4) && l.indexOf(x) < 0 && !l.some(function (y) { return benzer(x, y, z); })) l.push(x); });
    return { tur: tur, w: w, grup: grup, hep: hep, z: z, dizi: [w], h: l.map(function (x) { return tur === "ses" ? { yazi: x, resim: 1 } : { yazi: x }; }), yan: 0 };
  }
  function harfS(w, on) { // on: ilk harf hazır
    var d = w.split(""), ek = karis("abcdefghiklmnoprstuwy".split("").filter(function (c) { return d.indexOf(c) < 0; })).slice(0, on ? 1 : 2);
    return { tur: "harf", w: w, on: on, dizi: d, h: d.slice(on).concat(ek).map(function (c) { return { yazi: c }; }), yan: 0 };
  }
  function cumleS(c, yalin) { var d = c[0].replace(/[.?]$/, "").split(" "); return { tur: "cumle", c: c, dizi: d, fazla: !yalin, h: d.concat(yalin ? [] : [c[2]]).map(function (x) { return { yazi: x }; }), yan: 0 }; }
  function sorular(i) {
    var b = BOLGE[i], l = [], z, og = ogrenilen(i), once, hepsi = VERI.map(function (k) { return k.e; });
    if (b.tur === "resim") parca4(b).forEach(function (p, j, h) { var bil = (i ? ogrenilen(i - 1) : []).concat(h[0], j ? p : []); karis(p).forEach(function (w, m) { var q = resimS(w, p, "resim", bil, null, j ? 4 : 3); if (j && !m) q.kart = p; l.push(q); }); });
    else if (b.tur === "ses") l = karis(b.w.concat(karis(ogrenilen(i - 1)).slice(0, Math.max(0, 8 - b.w.length)))).map(function (w) { return resimS(w, b.w.indexOf(w) < 0 ? og : b.w, "ses", og, null, i < 4 ? 3 : 4); });
    else if (b.tur === "harf") l = karis(b.w).slice(0, 4).sort(function (x, y) { return x.length - y.length; }).map(function (w) { return harfS(w, i < 6 ? 1 : 0); });
    else if (b.tur === "cumle") l = karis(b.c).slice(0, 4).sort(function (x, y) { return x[0].split(" ").length - y[0].split(" ").length; }).map(function (c, j) { return cumleS(c, j < 2); });
    else { // karışık: önce en çok yanılınan kelimeler
      z = karis(hepsi).sort(function (a, c) { return (K.zor[c] || 0) - (K.zor[a] || 0); });
      l = [resimS(z[0], hepsi, "resim"), resimS(z[1], hepsi, "ses"), resimS(z[2], hepsi, "resim"), resimS(z[3], hepsi, "ses"), harfS(rs(BOLGE[6].w), 1), cumleS(rs(BOLGE[7].c)), resimS(z[4], hepsi, "resim"), cumleS(rs(BOLGE[8].c))];
      if ((once = DEPO[K.un - 1])) { var ok = once.k.map(function (k) { return k.e; }).filter(function (w) { return hepsi.indexOf(w) < 0; }), iki = karis(ok).sort(function (a, c) { return (K.zor[c] || 0) - (K.zor[a] || 0); }); l.splice(3, 0, resimS(iki[0], ok, "resim", ok, once.z)); l.splice(7, 0, resimS(iki[1], ok, "ses", ok, once.z)); }
    }
    return l;
  }

  // ---- Oyun ----
  var G = null, t = 0, parca = [], UST = 250, RES = {};
  function taban(i) { return i * (LH + ARA); }
  function faz() { return G.faz[G.f]; }
  function ilerleme() { return (G.f + G.s / faz().dizi.length) / G.faz.length; }
  function dogru(b) { return b.yazi === faz().dizi[G.s]; }
  function basla(i) {
    G = { i: i, f: 0, s: 0, b: [], hata: 0, x: W / 2, y: 600, iz: [], cam: taban(i), camT: taban(i), hedef: null, hasta: 0, hareket: 0, durum: "oyun", bek: 0, yon: 1, dal: 0, koru: 0.7, faz: sorular(i) }; G.s = faz().on || 0;
    perde.hidden = true; dagit(); panel(); mesaj(gorev()); if (faz().tur === "ses" || faz().tur === "harf") sesle(); else oku("Let's go!");
  }
  function sesle() { var f = faz(); if (f.tur === "ses" || f.tur === "harf") oku(f.w); }
  function gorev() {
    var f = faz();
    if (f.tur === "resim") return "Bu ne? <b>Kelimesini</b> ye!";
    if (f.tur === "ses") return sesVar() ? "👂 Dinle, oku. <b>Resmini</b> ye!" : "Oku. <b>Resmini</b> ye!";
    if (f.tur === "harf") return "<b>" + KEL[f.w].t + "</b>: sıradaki <b>harfi</b> ye!";
    return "Cümleyi kur: sıradaki <b>kelimeyi</b> ye!" + (f.fazla ? " Biri fazla." : "");
  }
  function olc(b) { cx.font = "700 24px Inter, system-ui, sans-serif"; b.g = b.resim ? 88 : Math.max(44, (cx.measureText(b.yazi).width || b.yazi.length * 13) + 24); b.h = b.resim ? 82 : 42; }
  function dagit() { // böcekler ekrana ızgara gibi dağılır, üst üste gelmez
    var l = karis(faz().h), en = 0; l = l.map(function (q) { var b = { yazi: q.yazi, resim: q.resim, a: Math.random() * TAU, renk: rs(RENK), don: 0, kac: 0, w: Math.random() * 9, dog: 0.25 }; olc(b); en = Math.max(en, b.g); return b; });
    var sut = Math.max(2, Math.min(l.length, Math.floor(W / (en + 24)))), sat = Math.ceil(l.length / sut), yer = [], k; for (k = 0; k < sut * sat; k++) yer.push(k); yer = karis(yer);
    l.forEach(function (b, i) { var c = yer[i] % sut, r = Math.floor(yer[i] / sut); b.x = sik((c + 0.5) * W / sut + (Math.random() - 0.5) * 16, b.g / 2 + 6, W - b.g / 2 - 6); b.y = UST + (r + 0.5) * (H - 40 - UST) / sat; });
    G.b = l; G.hedef = null; G.koru = 0.7;
  }
  function zorla(w, n) { if (!w) return; K.zor[w] = sik((K.zor[w] || 0) + n, 0, 5); if (!K.zor[w]) delete K.zor[w]; yaz(); }
  function ye(b) {
    var f = faz(), io = ilerleme(), k = KEL[b.yazi]; G.hedef = null;
    if (!dogru(b)) {
      G.hata++; f.yan++; G.hasta = 1.1; b.kac = 1.6; SES.fazla(); panel();
      if (!f.sonra && f.w) { f.sonra = 1; zorla(f.w, 2); if (f.tur !== "harf") { var y = resimS(f.w, f.grup, f.tur, f.hep, f.z, 3); y.sonra = 1; G.faz.splice(Math.min(G.f + 3, G.faz.length), 0, y); } }
      if (f.tur === "resim") { mesaj("🤢 <b>" + b.yazi + "</b>, " + k.t + " demek. " + (f.yan > 1 ? "Aradığın kelime <b>" + f.w[0] + "</b> ile başlıyor." : "Resme bir daha bak!")); oku(b.yazi); }
      else if (f.tur === "ses") { mesaj("🤢 O resim <b>" + b.yazi + "</b> (" + k.t + "). " + (f.yan > 1 ? "Aradığın: <b>" + KEL[f.w].t + "</b>" : "Bir daha dinle, yazısına bak!")); oku(f.w, 1); }
      else if (f.tur === "harf") { mesaj("🤢 Sıradaki harf <b>" + b.yazi + "</b> değil. " + (f.yan > 1 ? "Sıradaki: <b>" + f.dizi[G.s] + "</b>" : "Kelimeyi dinle!")); oku(f.w, 1); }
      else mesaj("🤢 Sıra <b>" + b.yazi + "</b> kelimesinde değil. " + (f.yan > 1 ? "Sıradaki: <b>" + f.dizi[G.s] + "</b>" : b.yazi === f.c[2] && f.c[3] ? f.c[3] : "Cümlenin Türkçesine bak!"));
      return false;
    }
    G.b.splice(G.b.indexOf(b), 1); G.s++; G.agiz = 0.3; patlat(b.x, b.y, b.renk, 12); SES.ye((G.s / f.dizi.length + G.f) / G.faz.length);
    if (G.s < f.dizi.length) { G.camT = Math.max(G.camT, taban(G.i) + LH * ilerleme()); if (f.tur === "cumle") oku(b.yazi); panel(); mesaj(gorev()); return true; }
    G.camT = Math.max(G.camT, taban(G.i) + LH * (G.f + 1) / G.faz.length); SES.tirman(io, 60);
    G.b.forEach(function (q) { patlat(q.x, q.y, q.renk, 5); }); G.b = [];
    if (f.w && !f.yan) zorla(f.w, -1);
    oku(f.w || f.c[0]); mesaj("✓ " + (f.w ? "<b>" + f.w + "</b>: " + KEL[f.w].t : "<b>" + f.c[0] + "</b> " + f.c[1]));
    if (G.f + 1 < G.faz.length) { G.durum = "ara"; G.bek = f.tur === "cumle" ? 2.8 : 1.7; panel(); return true; }
    SES.tam(); G.durum = "gecis"; G.bek = 3.4; G.camT = taban(G.i + 1);
    var y3 = 3; Y.yildiz[G.i] = Math.max(Y.yildiz[G.i] || 0, y3); Y.acik = Math.max(Y.acik, Math.min(G.i + 1, LV.length - 1)); yaz(); panel();
    el("oy-islem").innerHTML += " 🎉 " + "⭐".repeat(y3); for (var j = 0; j < 4; j++) patlat(W / 2 + (j - 1.5) * 90, 320, rs(RENK), 18);
    return true;
  }
  function devam() { perde.hidden = true; G.durum = "oyun"; dagit(); panel(); mesaj(gorev()); sesle(); }
  function mesaj(h) { el("oy-islem").innerHTML = h; }
  function panel() {
    kok.querySelector('[data-is="ses"]').textContent = K.ses ? "🔊" : "🔇";
    el("oy-ad").textContent = G ? (G.i + 1) + ". " + LV[G.i].ad + " · " + BOLGE[G.i].ad : "🐛 Obur ile İngilizce";
    el("oy-yildiz").textContent = G ? Math.min(G.f + 1, G.faz.length) + "/" + G.faz.length : "";
  }

  var basili = {}, YON = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  function adim(dt) {
    t += dt;
    parca = parca.filter(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; p.o -= dt * 1.1; return p.o > 0; });
    if (!G) return;
    var fark = G.camT - G.cam; G.cam += Math.abs(fark) < 0.5 ? fark : fark * Math.min(1, dt * (G.durum === "gecis" ? 2.2 : 3.5));
    G.hasta = Math.max(0, G.hasta - dt); G.agiz = Math.max(0, (G.agiz || 0) - dt); G.koru = Math.max(0, G.koru - dt);
    var dx = 0, dy = 0, hiz = 360, k;
    if (G.durum === "oyun") {
      for (k in basili) { dx += YON[k][0]; dy += YON[k][1]; }
      if (dx || dy) G.hedef = null;
      else if (G.hedef) {
        var hx = G.hedef.b ? G.hedef.b.x : G.hedef.x, hy = G.hedef.b ? G.hedef.b.y : G.hedef.y; dx = hx - G.x; dy = hy - G.y;
        if (!G.hedef.b && Math.hypot(dx, dy) < 8) { G.hedef = null; dx = dy = 0; }
      }
    } else if (G.durum !== "ara") { dx = W / 2 - G.x; dy = H * 0.6 - G.y; if (Math.hypot(dx, dy) < 8) dx = dy = 0; }
    var u = Math.hypot(dx, dy);
    if (u) { G.x = sik(G.x + dx / u * hiz * dt, 34, W - 34); G.y = sik(G.y + dy / u * hiz * dt, 215, H - 45); if (Math.abs(dx) > 4) G.yon = dx > 0 ? 1 : -1; G.hareket = 0.12; } else G.hareket = Math.max(0, G.hareket - dt);
    G.iz.unshift([G.x, G.y - G.cam]); G.iz.length = Math.min(G.iz.length, 90);
    if (G.durum === "ara") { G.bek -= dt; if (G.bek <= 0) { G.f++; G.s = faz().on || 0; if (faz().kart) { G.durum = "kart"; panel(); yeniKart(faz().kart); } else devam(); } return; }
    if (G.durum === "gecis") { G.bek -= dt; if (G.bek <= 0) { if (G.i + 1 < LV.length) { G.durum = "kart"; ogren(G.i + 1); } else bitti(); } return; }
    if (G.durum === "bitti") { G.bek -= dt; if (G.bek <= 0) { G.bek = 0.6; patlat(110 + Math.random() * (W - 150), 200 + Math.random() * 260, rs(RENK), 30); if (G.dal++ < 9) SES.patla(); } return; }
    if (G.durum !== "oyun") return;
    for (var i = G.b.length - 1; i >= 0; i--) {
      var b = G.b[i], yakin = Math.hypot(b.x - G.x, b.y - G.y), secili = G.hedef && G.hedef.b === b, v = 22; b.kac = Math.max(0, b.kac - dt); b.don -= dt; b.dog = Math.max(0, b.dog - dt);
      if (b.don <= 0) { b.don = 0.8 + Math.random() * 1.6; b.a += (Math.random() - 0.5) * 2.2; }
      if (b.kac || yakin < 90 && !secili && (!G.hareket || G.hedef)) { b.a = Math.atan2(b.y - G.y, b.x - G.x); v = 210; }
      b.x += Math.cos(b.a) * v * dt; b.y += Math.sin(b.a) * v * dt;
      if (yakin < 46 && !b.kac && !G.hasta && !G.koru && (secili || u && !G.hedef)) { ye(b); if (G.durum !== "oyun") return; break; }
    }
    for (var tur = 0; tur < 3; tur++) G.b.forEach(function (b, i) { // etiketler üst üste binmesin
      for (var j = 0; j < i; j++) { var c = G.b[j], ux = b.x - c.x, uy = b.y - c.y, ox = (b.g + c.g) / 2 + 8 - Math.abs(ux), oy = (b.h + c.h) / 2 + 46 - Math.abs(uy); if (ox <= 0 || oy <= 0) continue; if (ox < oy) { ox = Math.min(ox / 2, 90 * dt) * (ux < 0 ? -1 : 1); b.x += ox; c.x -= ox; } else { oy = Math.min(oy / 2, 90 * dt) * (uy < 0 ? -1 : 1); b.y += oy; c.y -= oy; } }
    });
    G.b.forEach(function (b) { var x = sik(b.x, b.g / 2 + 6, W - b.g / 2 - 6), y = sik(b.y, b.h + 180, H - 40); if (x !== b.x) b.a = Math.PI - b.a; if (y !== b.y) b.a = -b.a; b.x = x; b.y = y; });
  }
  function bitti() {
    G.durum = "bitti"; G.bek = 0.2; SES.son(); if (window.KK_SAY) window.KK_SAY("olay/oyun/obur-kelime-bitti", "Obur ile İngilizce bitti"); var y = topla();
    mesaj("🎂 Obur büyük pastaya ulaştı! Toplam yıldız: <b>" + y + "/" + LV.length * 3 + "</b>");
    setTimeout(function () { if (G && G.durum === "bitti") { perde.className = "oy-perde alt"; perdeAc('<div class="oy-kart"><b>🎂 Ünite ' + K.un + ' bitti!</b><span>' + VERI.length + " kelimeyi öğrendin. ⭐ " + y + "/" + LV.length * 3 + '</span>' + (UNITE[K.un] ? '<button type="button" class="ana" data-unite="' + (K.un + 1) + '">▶ Ünite ' + (K.un + 1) + "</button>" : "") + '<button type="button" data-is="yol">🗺 Bölgelere dön</button></div>'); } }, 3500);
  }
  function topla() { return Y.yildiz.reduce(function (a, b) { return a + (b || 0); }, 0); }
  function patlat(x, y, r, n) { for (var i = 0; i < n; i++) { var a = Math.random() * TAU, v = 60 + Math.random() * 190; parca.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: r, o: 1, b: 2 + Math.random() * 4 }); } }

  // ---- Çizim ----
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  LV.forEach(function (l) { l.c = rgb(l.z); });
  function bolge(a) { return sik(Math.floor((a - KAPI + LH + ARA) / (LH + ARA)), 0, LV.length - 1); }
  function zemin(a) { // kapıdan hemen önce sıradaki renge yumuşak geçiş
    var i = bolge(a), g = taban(i) + KAPI, o = i < LV.length - 1 ? sik((a - g + 160) / 160, 0, 1) : 0, n = LV[Math.min(i + 1, LV.length - 1)].c;
    return "rgb(" + LV[i].c.map(function (v, j) { return Math.round(v + (n[j] - v) * o); }).join() + ")";
  }
  function daire(x, y, r, f) { cx.fillStyle = f; cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill(); }
  function oval(x, y, a, b, f) { cx.fillStyle = f; cx.beginPath(); cx.ellipse(x, y, a, b, 0, 0, TAU); cx.fill(); }
  function kutu(x, y, w, h, r, f) { cx.fillStyle = f; cx.beginPath(); if (cx.roundRect) cx.roundRect(x, y, w, h, r); else cx.rect(x, y, w, h); cx.fill(); }
  function metin(s, x, y, p, f, hiza) { cx.fillStyle = f; cx.font = "700 " + p + "px Inter, system-ui, sans-serif"; cx.textAlign = hiza || "center"; cx.textBaseline = "middle"; cx.fillText(s, x, y); }
  function resimCiz(w, x, y, g, h) { var r = RES[w]; if (!r) { r = RES[w] = new Image(); r.src = KEL[w].r; } if (!r.complete || !r.naturalWidth) return; var o = Math.min(g / r.naturalWidth, h / r.naturalHeight); cx.drawImage(r, x - r.naturalWidth * o / 2, y - r.naturalHeight * o / 2, r.naturalWidth * o, r.naturalHeight * o); }
  function sigdir(s, x, y, p, f, g) { cx.font = "700 " + p + "px Inter, system-ui, sans-serif"; var w = cx.measureText(s).width; metin(s, x, y, w > g ? Math.floor(p * g / w) : p, f); }
  function golge(x, y, w, h, r, f) { cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 7; kutu(x, y, w, h, r, f); cx.restore(); }
  function bocek(b) {
    var x = b.x, y = b.y, i, k = Math.sin(t * 9 + b.w) * 3; cx.save(); if (b.dog) { var o = 1 - b.dog * 3; cx.translate(x, y); cx.scale(o, o); cx.translate(-x, -y); }
    if (G.hedef && G.hedef.b === b) { cx.strokeStyle = "rgba(255,255,255,.95)"; cx.lineWidth = 4; cx.setLineDash([9, 7]); cx.beginPath(); cx.arc(x, y + 10, 34, 0, TAU); cx.stroke(); cx.setLineDash([]); }
    if (G.durum === "oyun" && faz().yan > 1 && dogru(b)) { daire(x, y + 6, 44 + Math.sin(t * 6) * 4, "rgba(255,225,77,.55)"); } // ikinci yanlışta doğrusu parlar
    oval(x, y + 29, 20, 5, "rgba(0,0,0,.18)"); cx.strokeStyle = "#2b2430"; cx.lineWidth = 2.6; cx.lineCap = "round"; cx.beginPath();
    for (i = -1; i < 2; i++) { cx.moveTo(x - 13, y + 12 + i * 8); cx.lineTo(x - 25, y + 12 + i * 11 + k * (i || 1)); cx.moveTo(x + 13, y + 12 + i * 8); cx.lineTo(x + 25, y + 12 + i * 11 - k * (i || 1)); } cx.stroke();
    oval(x, y + 12, 17, 19, b.renk); oval(x - 6, y + 5, 5, 6, "rgba(255,255,255,.35)"); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(x, y + 30); cx.stroke(); daire(x, y - 6, 9, "#2b2430");
    golge(x - b.g / 2, y - 14 - b.h, b.g, b.h, 10, "#fff"); if (b.resim) resimCiz(b.yazi, x, y - 14 - b.h / 2, b.g - 10, b.h - 10); else metin(b.yazi, x, y - 13 - b.h / 2, 24, "#1d2433"); cx.restore();
  }
  function hoparlor(x, y, r) { daire(x, y, r, "#2f7ed8"); cx.fillStyle = "#fff"; cx.beginPath(); cx.moveTo(x - r * 0.5, y - r * 0.2); cx.lineTo(x - r * 0.25, y - r * 0.2); cx.lineTo(x + r * 0.05, y - r * 0.48); cx.lineTo(x + r * 0.05, y + r * 0.48); cx.lineTo(x - r * 0.25, y + r * 0.2); cx.lineTo(x - r * 0.5, y + r * 0.2); cx.fill(); cx.strokeStyle = "#fff"; cx.lineWidth = r * 0.1; cx.lineCap = "round"; [0.28, 0.5].forEach(function (q) { cx.beginPath(); cx.arc(x + r * 0.08, y, r * q, -0.8, 0.8); cx.stroke(); }); }
  function kartCiz() { // üstteki soru kartı
    var f = faz(), w = Math.min(W - 16, 440), x0 = (W - w) / 2, tamam = G.durum !== "oyun", i; if (G.durum === "bitti" || G.durum === "kart") return;
    golge(x0, 8, w, 152, 16, "#fffdf5");
    if (f.tur === "cumle") {
      sigdir(f.c[1], W / 2, 34, 21, "#5d6577", w - 24); var l = f.dizi.slice(0, tamam ? f.dizi.length : G.s).concat(tamam ? [] : ["__"]), s = l.join(" ") + (tamam || f.c[0].slice(-1) === "?" ? f.c[0].slice(-1) : "");
      cx.fillStyle = "#dfe4ee"; cx.fillRect(x0 + 16, 112, w - 32, 3); sigdir(s, W / 2, 88, 31, tamam ? "#15803d" : "#1d2433", w - 30);
      for (i = 0; i < f.dizi.length; i++) kutu(W / 2 + (i - f.dizi.length / 2) * 26 + 3, 130, 20, 10, 5, tamam || i < G.s ? "#15803d" : "#dfe4ee"); return;
    }
    var k = KEL[f.w], rx = x0 + 78, yx = x0 + 150 + (w - 160) / 2, yg = w - 170;
    if (f.tur === "ses" && !tamam) { hoparlor(rx, 84, 50 + Math.sin(t * 5) * 2); sigdir(f.w, yx, 74, 38, "#1d2433", yg); metin(sesVar() ? "Dokun, dinle" : "Doğru resmi ye", yx, 128, 17, "#5d6577"); return; }
    kutu(x0 + 10, 18, 136, 132, 12, "#fff"); resimCiz(f.w, rx, 84, 124, 120);
    if (f.tur === "harf") {
      var n = f.dizi.length, g = Math.min(34, yg / n); for (i = 0; i < n; i++) { var x = yx + (i - (n - 1) / 2) * g; kutu(x - g / 2 + 2, 86, g - 4, 4, 2, i === G.s && !tamam ? "#e4572e" : "#9aa3b5"); if (i < G.s || tamam) metin(f.dizi[i], x, 66, Math.min(34, g * 1.15), tamam ? "#15803d" : "#1d2433"); }
      sigdir(k.t, yx, 122, 20, "#5d6577", yg); return;
    }
    if (tamam) { sigdir(f.w, yx, 52, 36, "#15803d", yg); sigdir("[" + k.o + "]", yx, 90, 19, "#8a93a5", yg); sigdir(k.t, yx, 122, 21, "#5d6577", yg); } else { metin("?", yx, 72, 54, "#e4572e"); metin("What is it?", yx, 124, 19, "#5d6577"); }
  }
  function mideCiz() { // alttaki ilerleme: yenen her soru bir nokta
    var n = G.faz.length, g = Math.min(22, (W - 40) / n), i; for (i = 0; i < n; i++) daire(W / 2 + (i - (n - 1) / 2) * g, H - 13, i === G.f ? 7 : 5, i < G.f || G.durum === "gecis" ? "#ffe14d" : i === G.f ? "#fff" : "rgba(255,255,255,.4)");
  }
  function obur() {
    var n = 5 + Math.round(ilerleme() * 5), ana = G.hasta ? "#9ccb6b" : "#f08bb0", koyu = G.hasta ? "#7fb04f" : "#d96a95", i;
    var x = G.x + (G.hasta ? Math.sin(t * 40) * 3 : 0), y = G.y, son = [x, y], nok = [], ad = 17;
    for (i = 1; i < G.iz.length && nok.length < n; i++) { var p = [G.iz[i][0], G.iz[i][1] + G.cam]; if (Math.hypot(p[0] - son[0], p[1] - son[1]) >= ad) { nok.push(p); son = p; } }
    while (nok.length < n) { son = [son[0] + Math.sin(t * 3 + nok.length * 0.9) * 4, son[1] + ad]; nok.push(son); }
    for (i = n - 1; i >= 0; i--) { var r = 27 - i * 15 / n; daire(nok[i][0], nok[i][1], r, i % 2 ? koyu : ana); }
    daire(x, y, 32, ana); oval(x - 10, y - 16, 10, 6, "rgba(255,255,255,.3)");
    [-1, 1].forEach(function (s) { daire(x + s * 11 + G.yon * 3, y - 8, 9, "#fff"); daire(x + s * 11 + G.yon * 6, y - 9, 4.5, "#1d1420"); oval(x + s * 21, y + 7, 6, 4, "rgba(255,90,120,.45)"); });
    if (G.agiz) daire(x + G.yon * 3, y + 13, 10, "#7a1f3d");
    else { cx.strokeStyle = "#7a1f3d"; cx.lineWidth = 3.5; cx.beginPath(); if (G.hasta) cx.arc(x + G.yon * 3, y + 21, 8, Math.PI * 1.15, Math.PI * 1.85); else cx.arc(x + G.yon * 3, y + 8, 9, 0.2, Math.PI - 0.2); cx.stroke(); }
  }
  function pasta(x, y) {
    var kat = [[150, "#f7a8c4"], [112, "#fff3d6"], [74, "#b58cf0"]];
    oval(x, y, 190, 20, "#f4d27a"); kat.forEach(function (k, i) {
      var b = y - 62 * (i + 1); kutu(x - k[0], b, k[0] * 2, 62, 12, k[1]); cx.fillStyle = "#fff"; for (var j = 0; j < 7; j++) { var q = x - k[0] + k[0] * 2 * (j + 0.5) / 7; oval(q, b + 6, k[0] / 7 + 1, 13, "#fff"); daire(q, b + 42, 5, RENK[(i + j) % 7]); }
    });
    for (var j = -1; j < 2; j++) { kutu(x + j * 34 - 5, y - 228, 10, 42, 4, RENK[j + 3]); oval(x + j * 34, y - 238 + Math.sin(t * 12 + j) * 2, 6, 11, "#ffb703"); }
    metin("1", x, y - 92, 44, "#e4572e");
  }
  function ciz() {
    var cam = G ? G.cam : 60 + Math.sin(t * 0.25) * 40, g = cx.createLinearGradient(0, H, 0, 0), i, k;
    for (i = 0; i <= 12; i++) g.addColorStop(i / 12, zemin(cam + H * i / 12)); cx.fillStyle = g; cx.fillRect(0, 0, W + 1, H);
    for (k = Math.floor(cam / 74) - 1; k < (cam + H) / 74 + 1; k++) {
      var r = Math.abs(Math.sin(k * 127.1 + 3) * 43758.5) % 1, r2 = Math.abs(Math.sin(k * 311.7 + 7) * 12543.3) % 1, a = k * 74, z = Array.from(LV[bolge(a)].s.replace(/\ufe0f/g, ""));
      oval(90 + r2 * (W - 90), H - (a + 30 - cam), 46 + r * 50, 12 + r * 12, "rgba(255,255,255,.07)");
      cx.globalAlpha = 0.5; cx.font = 30 + r2 * 20 + "px serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = "#fff"; cx.fillText(z[Math.abs(k) % z.length] + (/[❄☁]/.test(z[Math.abs(k) % z.length]) ? "\ufe0f" : ""), 100 + r * (W - 130), H - (a - cam)); cx.globalAlpha = 1;
    }
    if (!G) return;
    var kp = H - (taban(G.i) + KAPI - cam); // bölge kapısı: renkli kemer
    [kp, kp + LH + ARA].forEach(function (y, j) {
      if (y < -260 || y > H + 60) return; var n = G.i + 1 - j; if (n < 1) return;
      ["#e4572e", "#f3a712", "#ffe14d", "#4caf50", "#2f7ed8", "#9b5de5"].forEach(function (c, q) { cx.strokeStyle = c; cx.lineWidth = 13; cx.beginPath(); cx.arc(W / 2 + 20, y, 200 - q * 13, Math.PI, 0); cx.stroke(); });
      metin(n < LV.length ? LV[n].ad : "Büyük Pasta", W / 2 + 20, y - 40, 24, "#fff");
    });
    if (G.i === LV.length - 1) pasta(W / 2 + 20, H - (taban(LV.length) + 420 - cam));
    G.b.forEach(bocek); obur();
    parca.forEach(function (p) { cx.globalAlpha = Math.max(0, p.o); daire(p.x, p.y, p.b, p.r); }); cx.globalAlpha = 1; mideCiz(); kartCiz();
  }

  // ---- Ekranlar ve tuşlar ----
  function perdeAc(h) { perde.innerHTML = h; perde.hidden = false; perde.scrollTop = 0; }
  function yol() {
    if (!BOLGE) { uniteAc(K.un); return; }
    G = null; basili = {}; panel(); mesaj("Bölgeni seç, Obur'la kelime kelime yukarı tırman!"); perde.className = "oy-perde";
    perdeAc('<div class="oy-kart"><div class="ok-unite">' + UNITE.map(function (u, i) { return '<button type="button" data-unite="' + (i + 1) + '" aria-pressed="' + (i + 1 === K.un) + '">Unit ' + (i + 1) + "</button>"; }).join("") + '</div><b>Unit ' + K.un + ": " + UNITE[K.un - 1].ad + "</b><span>" + UNITE[K.un - 1].tr + " · " + VERI.length + " kelime · ⭐ " + topla() + "/" + LV.length * 3 + '</span><small>Böceğe dokun, Obur yesin!</small><button type="button" class="ana" data-git="' + Y.acik + '">▶ ' + (Y.acik ? "Devam et" : "Başla") + '</button><div class="oy-bolge">' +
      LV.map(function (l, i) { return '<button type="button" data-git="' + i + '"' + (i > Y.acik ? " disabled" : "") + ' style="background:' + l.z + '"><b>' + (i > Y.acik ? "🔒" : i + 1) + "</b><small>" + BOLGE[i].ad + "</small><i>" + ("⭐".repeat(Y.yildiz[i] || 0) || "·") + "</i></button>"; }).join("") + "</div></div>");
  }
  function kartlar(l) { return '<div class="ok-izgara">' + l.map(function (w) { var k = KEL[w]; return '<button type="button" data-oku="' + w + '"><img alt="" src="' + k.r + '"><b lang="en"' + (w.length > 8 ? ' class="uzun"' : "") + ">" + w + "</b><small>" + k.o + "</small><span>" + k.t + "</span></button>"; }).join("") + "</div>"; }
  function yeniKart(l) { perde.className = "oy-perde"; mesaj("Yeni kelimeler geldi!"); perdeAc('<div class="oy-kart ok-genis"><b>👏 ' + l.length + " yeni kelime daha!</b><span>Dokun, dinle, söyle!</span>" + kartlar(l) + '<button type="button" class="ana" data-devam="1">▶ Hazırım</button></div>'); }
  function ogren(i) { // bölgeden önce: kelimeleri gör, dinle
    var b = BOLGE[i], h; perde.className = "oy-perde"; panel();
    if (b.ogren) h = kartlar(parca4(b)[0]);
    else h = b.kart || "";
    perdeAc('<div class="oy-kart ok-genis"><b>' + (i + 1) + ". " + LV[i].ad + ": " + b.ad + "</b><span>" + (b.ogren ? "Dokun, dinle, söyle!" : b.tur === "harf" ? (i < 6 ? "İlk harf hazır. Kalanları ye!" : "Şimdi bütün harfler sende!") : b.acik) + "</span>" + h + '<button type="button" class="ana" data-basla="' + i + '">▶ Hazırım</button></div>');
  }
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamYap(a) { tam = a; kok.classList.toggle("tam", a); document.documentElement.style.overflow = a ? "hidden" : ""; kok.querySelector('[data-is="tam"]').textContent = a ? "✕ Çık" : "⛶ Tam ekran"; boyutla(); }
  function tamDegis() {
    var f, s;
    if (tam) { if (tamEl()) { f = document.exitFullscreen || document.webkitExitFullscreen; s = f.call(document); } tamYap(false); }
    else { tamYap(true); f = kok.requestFullscreen || kok.webkitRequestFullscreen; if (f) try { s = f.call(kok); } catch (e) {} }
    if (s && s.catch) s.catch(function () {});
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (a) { document.addEventListener(a, function () { if (!tamEl() && tam) tamYap(false); }); });
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var is = b.getAttribute("data-is"); b.blur();
    if (b.hasAttribute("data-git")) { nota(440, 0, 0.1); ogren(+b.getAttribute("data-git")); }
    else if (b.hasAttribute("data-basla")) basla(+b.getAttribute("data-basla")); else if (b.hasAttribute("data-devam")) devam(); else if (b.hasAttribute("data-oku")) oku(b.getAttribute("data-oku")); else if (b.hasAttribute("data-unite")) { nota(520, 0, 0.1); uniteAc(+b.getAttribute("data-unite")); }
    else if (is === "tam") tamDegis(); else if (is === "yol") yol(); else if (is === "ses") { K.ses = !K.ses; yaz(); panel(); if (!K.ses && window.speechSynthesis) speechSynthesis.cancel(); if (G && G.durum === "oyun") mesaj(gorev()); }
  });
  var tut = false;
  function git(e, ilk) {
    if (!G || G.durum !== "oyun") return; var r = tuval.getBoundingClientRect(), x = (e.clientX - r.left) / O, y = (e.clientY - r.top) / O, en = null, m = 1e9; if (ilk && y < 165) { oku(faz().w || (faz().yan ? faz().c[0] : "")); return; }
    G.b.forEach(function (b) { var u = Math.hypot(b.x - x, b.y - b.h / 2 - y); if (u < m && !b.kac && Math.abs(b.x - x) < b.g / 2 + 10 && y > b.y - b.h - 26 && y < b.y + 40) { m = u; en = b; } });
    if (en) G.hedef = { b: en }; else if (ilk || !(G.hedef && G.hedef.b)) G.hedef = { x: sik(x, 34, W - 34), y: sik(y, 215, H - 45) };
  }
  tuval.addEventListener("pointerdown", function (e) { e.preventDefault(); tut = true; git(e, true); });
  tuval.addEventListener("pointermove", function (e) { if (tut) git(e, false); });
  ["pointerup", "pointercancel"].forEach(function (a) { window.addEventListener(a, function () { tut = false; }); });
  function tus(e) { return e.key.length === 1 ? e.key.toLowerCase() : e.key; }
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]") || (e.target.closest && e.target.closest("input, textarea, select"))) return;
    if (e.key === "Escape" && tam && !tamEl()) { tamYap(false); return; }
    var k = tus(e); if (G && G.durum === "oyun" && YON[k]) { e.preventDefault(); basili[k] = 1; }
  });
  document.addEventListener("keyup", function (e) { delete basili[tus(e)]; });
  window.addEventListener("blur", function () { basili = {}; });
  window.addEventListener("resize", boyutla); if (window.ResizeObserver) new ResizeObserver(boyutla).observe(alan);

  var son = 0;
  function dongu(n) { var dt = Math.min(0.05, (n - son) / 1000 || 0); son = n; adim(dt); ciz(); requestAnimationFrame(dongu); }
  boyutla(); yol(); requestAnimationFrame(dongu);
  window.KK_OK = { K: K, G: function () { return G; }, W: function () { return W; }, basla: basla, adim: adim, ciz: ciz, yol: yol, ogren: ogren, dogru: dogru, faz: faz, unite: unite, KEL: function () { return KEL; }, BOLGE: function () { return BOLGE; }, ogrenilen: ogrenilen, benzer: benzer, devam: devam };
})();
