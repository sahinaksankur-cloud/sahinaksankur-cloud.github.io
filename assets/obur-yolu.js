/* Obur'un Yolu: kesirleri yiyerek 0'dan 1'e tırmanma oyunu (Kuzey Kampüs). Çizim ve ses kodla. */
(function () {
  "use strict";
  var kok = document.getElementById("oy"); if (!kok) return;
  var KAYIT = "kk-obur-yolu", U = 120, H = 720, LH = 900, ARA = 620, KAPI = LH + 680, TAU = Math.PI * 2;
  // p: böcek kesirleri (tekrar = daha sık), D: ortak payda, z: zemin rengi, s: süsler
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
  LV.forEach(function (l) { l.h = l.p.split(" ").map(function (t) { var a = t.split("/"); return { pay: +a[0], payda: +a[1], w: a[0] * U / a[1] }; }); });
  function oku() { var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; } k.acik = k.acik || 0; k.yildiz = k.yildiz || []; if (k.ses === undefined) k.ses = true; return k; }
  var K = oku();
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
    if (G && eski !== W) { G.x = Math.min(G.x, W - 40); G.iz = []; G.b.forEach(function (b) { b.x = sik(b.x, 110, W - 40); }); }
    ciz();
  }
  function sik(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }

  // ---- Oyun ----
  var G = null, t = 0, parca = [];
  function taban(i) { return i * (LH + ARA); }
  function kesirYaz(w, D) { return w * D / U + "/" + D; }
  function kalan() { return U - G.s; }
  function basla(i) {
    G = { i: i, s: 0, ye: [], b: [], hata: 0, x: W / 2, y: 470, iz: [], cam: taban(i), camT: taban(i), hedef: null, hasta: 0, hareket: 0, durum: "oyun", bek: 0, yon: 1, dal: 0 };
    perde.hidden = true; doldur(true); panel();
    mesaj("Böcekleri ye, mideyi <b>tam 1</b> yap. Hepsini yeme!");
  }
  // Ekranda her zaman en az iki sığan böcek olur; sayı azalınca en az bir tane de fazla gelen gelir.
  function secim() {
    var h = LV[G.i].h, R = kalan(), sigan = h.filter(function (q) { return q.w <= R; }), buyuk = h.filter(function (q) { return q.w > R; });
    var n = G.b.filter(function (b) { return b.w <= R; }).length;
    if (n < 2) return rs(sigan);
    if (buyuk.length && G.b.length - n < 2) return rs(buyuk);
    return rs(h);
  }
  function ekle(ilk) {
    var q = secim(), x, y, dene = 0;
    do {
      x = 120 + Math.random() * Math.max(40, W - 170); y = G.cam + (ilk ? 90 + Math.random() * (H - 230) : H + 30 + Math.random() * 60); dene++;
    } while (dene < 25 && ((ilk && Math.hypot(x - G.x, H - (y - G.cam) - G.y) < 130) || G.b.some(function (b) { return Math.hypot(b.x - x, b.y - y) < 95; })));
    G.b.push({ pay: q.pay, payda: q.payda, w: q.w, x: x, y: y, a: Math.random() * TAU, dus: ilk ? 0 : 1, renk: rs(RENK), don: 0, kac: 0 });
  }
  function doldur(ilk) {
    var n = Math.round(sik(W / 95, 5, 10)); while (G.b.length < n) ekle(ilk);
    for (var g = 0; g < 4 && G.b.filter(function (b) { return b.w <= kalan(); }).length < 2; g++) ekle(ilk);
  }
  function ye(b) {
    var l = LV[G.i], once = G.s; G.hedef = null;
    if (b.w > kalan()) {
      G.hata++; G.hasta = 1.1; b.kac = 1.6; SES.fazla(); panel();
      mesaj("🤢 " + b.pay + "/" + b.payda + " fazla geldi! " + kesirYaz(once, l.D) + " + " + kesirYaz(b.w, l.D) + " = <b>" + kesirYaz(once + b.w, l.D) + "</b>, 1'i geçti. <b>" + kesirYaz(kalan(), l.D) + "</b> ya da daha azını ara."); return false;
    }
    G.b.splice(G.b.indexOf(b), 1); G.s += b.w; if (G.ye.length && G.ye[G.ye.length - 1].renk === b.renk) b.renk = RENK[(RENK.indexOf(b.renk) + 1) % RENK.length]; G.ye.push(b); G.camT = taban(G.i) + LH * G.s / U; G.agiz = 0.3;
    patlat(b.x, H - (b.y - G.cam), b.renk, 12); SES.ye(G.s / U); if (G.s < U) SES.tirman(once / U, b.w); panel();
    if (G.s === U) {
      SES.tam(); G.durum = "gecis"; G.bek = 2.6; G.b.forEach(function (q) { patlat(q.x, H - (q.y - G.cam), q.renk, 5); }); G.b = [];
      G.camT = taban(G.i + 1); var y = G.hata === 0 ? 3 : G.hata < 3 ? 2 : 1; K.yildiz[G.i] = Math.max(K.yildiz[G.i] || 0, y); K.acik = Math.max(K.acik, Math.min(G.i + 1, LV.length - 1)); yaz();
      mesaj(islem() + " = <b>1</b> 🎉 " + "⭐".repeat(y)); for (var k = 0; k < 4; k++) patlat(W / 2 + (k - 1.5) * 90, 260, rs(RENK), 18);
    } else mesaj(islem() + (G.ye.length > 1 || l.D !== b.payda ? " = <b>" + kesirYaz(G.s, l.D) + "</b>" : ""));
    return true;
  }
  function islem() { return G.ye.map(function (b) { return b.pay + "/" + b.payda; }).join(" + "); }
  function mesaj(h) { el("oy-islem").innerHTML = h; }
  function panel() {
    kok.querySelector('[data-is="ses"]').textContent = K.ses ? "🔊" : "🔇";
    el("oy-ad").textContent = G ? (G.i + 1) + ". " + LV[G.i].ad + " · " + LV[G.i].k : "🐛 Obur'un Yolu";
    el("oy-yildiz").textContent = G ? (G.hata === 0 ? "⭐⭐⭐" : G.hata < 3 ? "⭐⭐" : "⭐") : "";
  }
  function patlat(x, y, r, n) { for (var i = 0; i < n; i++) { var a = Math.random() * TAU, v = 60 + Math.random() * 190; parca.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: r, o: 1, b: 2 + Math.random() * 4 }); } }

  var basili = {}, YON = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  function adim(dt) {
    t += dt;
    parca = parca.filter(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; p.o -= dt * 1.1; return p.o > 0; });
    if (!G) return;
    var fark = G.camT - G.cam; G.cam += Math.abs(fark) < 0.5 ? fark : fark * Math.min(1, dt * (G.durum === "oyun" ? 4.5 : 2.2));
    G.hasta = Math.max(0, G.hasta - dt); G.agiz = Math.max(0, (G.agiz || 0) - dt);
    var dx = 0, dy = 0, hiz = 340, k;
    if (G.durum === "oyun") {
      for (k in basili) { dx += YON[k][0]; dy += YON[k][1]; }
      if (dx || dy) G.hedef = null;
      else if (G.hedef) {
        var hx = G.hedef.b ? G.hedef.b.x : G.hedef.x, hy = G.hedef.b ? H - (G.hedef.b.y - G.cam) : G.hedef.y; dx = hx - G.x; dy = hy - G.y;
        if (!G.hedef.b && Math.hypot(dx, dy) < 8) { G.hedef = null; dx = dy = 0; }
      }
    } else { dx = W / 2 - G.x; dy = H * 0.5 - G.y; if (Math.hypot(dx, dy) < 8) dx = dy = 0; }
    var u = Math.hypot(dx, dy);
    if (u) { G.x = sik(G.x + dx / u * hiz * dt, 96, W - 30); G.y = sik(G.y + dy / u * hiz * dt, 50, H - 45); if (Math.abs(dx) > 4) G.yon = dx > 0 ? 1 : -1; G.hareket = 0.12; } else G.hareket = Math.max(0, G.hareket - dt);
    G.iz.unshift([G.x, G.y - G.cam]); // gövde yolu dünyaya bağlı: tırmanınca aşağı uzar
    G.iz.length = Math.min(G.iz.length, 90);
    if (G.durum === "gecis") { G.bek -= dt; if (G.bek <= 0) { if (G.i + 1 < LV.length) basla2(); else bitti(); } return; }
    if (G.durum === "bitti") { G.bek -= dt; if (G.bek <= 0) { G.bek = 0.6; patlat(110 + Math.random() * (W - 150), 80 + Math.random() * 260, rs(RENK), 30); if (G.dal++ < 9) SES.patla(); } return; }
    var oa = H - G.y + G.cam, kayiyor = Math.abs(fark) > 25;
    for (var i = G.b.length - 1; i >= 0; i--) {
      var b = G.b[i], yakin = Math.hypot(b.x - G.x, b.y - oa); b.kac = Math.max(0, b.kac - dt); b.don -= dt;
      if (b.don <= 0) { b.don = 0.8 + Math.random() * 1.6; b.a += (Math.random() - 0.5) * 2.2; }
      var v = b.dus ? 120 : 34, secili = G.hedef && G.hedef.b === b;
      if (b.dus) { b.a = -Math.PI / 2; if (b.y < G.cam + H - 90 - (i % 4) * 70) { b.dus = 0; b.a = Math.random() * TAU; } }
      else if (b.kac || (yakin < 95 && !secili && (!G.hareket || G.hedef || kayiyor))) { b.a = Math.atan2(b.y - oa, b.x - G.x); v = 210; }
      b.x += Math.cos(b.a) * v * dt; b.y += Math.sin(b.a) * v * dt;
      if (b.x < 110 || b.x > W - 36) { b.x = sik(b.x, 110, W - 36); b.a = Math.PI - b.a; }
      if (!b.dus && b.y > G.cam + H - 75) { b.y = G.cam + H - 75; b.a = -Math.abs(b.a); }
      if (b.y < G.cam + 45 && !kayiyor) { b.y = G.cam + 45; b.a = Math.PI / 2; }
      if (b.y < G.cam - 50) { if (secili) G.hedef = null; G.b.splice(i, 1); continue; }
      if (yakin < 46 && !b.dus && !b.kac && !G.hasta && !kayiyor && G.hareket && (!G.hedef || secili)) { ye(b); if (G.durum !== "oyun") return; break; }
    }
    if (!kayiyor) doldur(false);
  }
  function basla2() { var x = G.x, y = G.y, iz = G.iz; basla(G.i + 1); G.x = x; G.y = y; G.iz = iz; SES.bolge(G.i); mesaj("Yeni bölge: <b>" + LV[G.i].ad + "</b>! Şimdi " + LV[G.i].k + "."); }
  function bitti() {
    G.durum = "bitti"; G.bek = 0.2; G.camT = taban(LV.length); SES.son(); if (window.KK_SAY) window.KK_SAY("olay/oyun/obur-yolu-bitti", "Obur'un Yolu bitti");
    var y = K.yildiz.reduce(function (a, b) { return a + (b || 0); }, 0);
    mesaj("🎂 Obur büyük pastaya ulaştı! Toplam yıldız: <b>" + y + "/" + LV.length * 3 + "</b>");
    setTimeout(function () { if (G && G.durum === "bitti") { perde.className = "oy-perde alt"; perdeAc('<div class="oy-kart"><b>🎂 Yolun sonu: Büyük Pasta!</b><span>' + LV.length + " bölgede mideyi tam 1 yaptın. ⭐ " + y + "/" + LV.length * 3 + '</span><button type="button" data-is="yol">🗺 Bölgelere dön</button></div>'); } }, 3500);
  }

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
  function kesir(b, x, y) { // alt alta kesir kartı
    var g = b.payda > 9 ? 42 : 34; cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 6; kutu(x - g / 2, y - 27, g, 54, 9, "#fff"); cx.restore();
    metin(b.pay, x, y - 13, 23, "#1d2433"); metin(b.payda, x, y + 15, 23, "#1d2433"); cx.fillStyle = b.renk; cx.fillRect(x - g / 2 + 6, y - 1.5, g - 12, 3);
  }
  function bocek(b) {
    var x = b.x, y = H - (b.y - G.cam), i, k = Math.sin(t * 9 + b.w) * 3, sec = G.hedef && G.hedef.b === b;
    if (sec) { cx.strokeStyle = "rgba(255,255,255,.9)"; cx.lineWidth = 4; cx.setLineDash([9, 7]); cx.beginPath(); cx.arc(x, y - 14, 52, 0, TAU); cx.stroke(); cx.setLineDash([]); }
    oval(x, y + 29, 20, 5, "rgba(0,0,0,.18)"); cx.strokeStyle = "#2b2430"; cx.lineWidth = 2.6; cx.lineCap = "round"; cx.beginPath();
    for (i = -1; i < 2; i++) { cx.moveTo(x - 13, y + 12 + i * 8); cx.lineTo(x - 25, y + 12 + i * 11 + k * (i || 1)); cx.moveTo(x + 13, y + 12 + i * 8); cx.lineTo(x + 25, y + 12 + i * 11 - k * (i || 1)); } cx.stroke();
    oval(x, y + 12, 17, 19, b.renk); oval(x - 6, y + 5, 5, 6, "rgba(255,255,255,.35)"); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(x, y + 30); cx.stroke();
    daire(x, y - 6, 9, "#2b2430"); kesir(b, x, y - 40);
  }
  function obur() {
    var n = 5 + Math.round(G.s / U * 5), ana = G.hasta ? "#9ccb6b" : "#f08bb0", koyu = G.hasta ? "#7fb04f" : "#d96a95", i;
    var x = G.x + (G.hasta ? Math.sin(t * 40) * 3 : 0), y = G.y, son = [x, y], nok = [], ad = 17;
    for (i = 1; i < G.iz.length && nok.length < n; i++) { var p = [G.iz[i][0], G.iz[i][1] + G.cam]; if (Math.hypot(p[0] - son[0], p[1] - son[1]) >= ad) { nok.push(p); son = p; } }
    while (nok.length < n) { son = [son[0] + Math.sin(t * 3 + nok.length * 0.9) * 4, son[1] + ad]; nok.push(son); }
    for (i = n - 1; i >= 0; i--) { var r = 27 - i * 15 / n; daire(nok[i][0], nok[i][1], r, i % 2 ? koyu : ana); }
    daire(x, y, 32, ana); oval(x - 10, y - 16, 10, 6, "rgba(255,255,255,.3)");
    [-1, 1].forEach(function (s) { daire(x + s * 11 + G.yon * 3, y - 8, 9, "#fff"); daire(x + s * 11 + G.yon * 6, y - 9, 4.5, "#1d1420"); oval(x + s * 21, y + 7, 6, 4, "rgba(255,90,120,.45)"); });
    if (G.agiz) daire(x + G.yon * 3, y + 13, 10, "#7a1f3d");
    else { cx.strokeStyle = "#7a1f3d"; cx.lineWidth = 3.5; cx.beginPath(); if (G.hasta) cx.arc(x + G.yon * 3, y + 21, 8, Math.PI * 1.15, Math.PI * 1.85); else cx.arc(x + G.yon * 3, y + 8, 9, 0.2, Math.PI - 0.2); cx.stroke(); }
  }
  function cubuk() { // sayı doğrusu: dipte 0, tepede 1
    var l = LV[G.i], x = 20, g = 40, ust = 96, h = H - ust - 46, y = ust + h, i;
    kutu(x - 8, ust - 46, g + 30, h + 84, 18, "rgba(15,18,35,.55)"); kutu(x, ust, g, h, 8, "rgba(255,255,255,.22)");
    G.ye.forEach(function (b) { var b0 = h * b.w / U; y -= b0; kutu(x, y + 1, g, b0 - 2, 6, b.renk); if (b0 > 28) metin(b.pay + "/" + b.payda, x + g / 2, y + b0 / 2, 15, "#fff"); });
    cx.strokeStyle = "rgba(255,255,255,.85)"; cx.lineWidth = 2; cx.beginPath(); for (i = 0; i <= l.D; i++) { cx.moveTo(x + g, ust + h * i / l.D); cx.lineTo(x + g + (i % l.D ? 8 : 14), ust + h * i / l.D); } cx.stroke();
    metin("1", x + g / 2 + 3, ust - 24, 30, "#ffd54a"); metin("0", x + g / 2 + 3, ust + h + 21, 22, "#fff");
    daire(x + g + 9, y, 10, "#f08bb0"); daire(x + g + 7, y - 2, 2.2, "#1d1420"); daire(x + g + 13, y - 2, 2.2, "#1d1420");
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
    parca.forEach(function (p) { cx.globalAlpha = Math.max(0, p.o); daire(p.x, p.y, p.b, p.r); }); cx.globalAlpha = 1; cubuk();
  }

  // ---- Ekranlar ve tuşlar ----
  function perdeAc(h) { perde.innerHTML = h; perde.hidden = false; }
  function yol() {
    G = null; basili = {}; panel(); mesaj("Mideni tam 1 yap, bir üst bölgeye çık!"); perde.className = "oy-perde";
    perdeAc('<div class="oy-kart"><b>Obur tırmanıyor!</b><span>Ne kadar yerse o kadar yukarı çıkar: 2/10 yiyince yolun 2/10\'u kadar. Tam <b>1</b> olunca yeni bölgeye geçer.</span><small>Böceğe dokun ya da ok tuşlarını kullan. Süre yok.</small><button type="button" class="ana" data-git="' + K.acik + '">▶ ' + (K.acik ? "Devam et" : "Başla") + '</button><div class="oy-bolge">' +
      LV.map(function (l, i) { return '<button type="button" data-git="' + i + '"' + (i > K.acik ? " disabled" : "") + ' style="background:' + l.z + '"><b>' + (i > K.acik ? "🔒" : i + 1) + "</b><small>" + l.ad + "</small><i>" + ("⭐".repeat(K.yildiz[i] || 0) || "·") + "</i></button>"; }).join("") + "</div></div>");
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
    if (b.hasAttribute("data-git")) { nota(440, 0, 0.1); basla(+b.getAttribute("data-git")); }
    else if (is === "tam") tamDegis(); else if (is === "yol") yol(); else if (is === "ses") { K.ses = !K.ses; yaz(); panel(); }
  });
  var tut = false;
  function git(e, ilk) {
    if (!G || G.durum !== "oyun") return; var r = tuval.getBoundingClientRect(), x = (e.clientX - r.left) / O, y = (e.clientY - r.top) / O, en = null, m = 62;
    G.b.forEach(function (b) { var u = Math.hypot(b.x - x, H - (b.y - G.cam) - 14 - y); if (u < m && !b.kac) { m = u; en = b; } });
    if (en) G.hedef = { b: en }; else if (ilk || !(G.hedef && G.hedef.b)) G.hedef = { x: sik(x, 96, W - 30), y: sik(y, 50, H - 45) };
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
  window.KK_OY = { LV: LV, U: U, G: function () { return G; }, K: K, basla: basla, adim: adim, ciz: ciz, yol: yol };
})();
