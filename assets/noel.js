/* Geçici yılbaşı karşılaması (sesli): ana sayfaya ilk gelişte bir kez açılır; 15 Ocak 2027 sonunda kendiliğinden biter.
   Sonra bu dosya ve index.html'deki satırı silinir. Resim ve ses dosyası yok: canvas + Web Audio. Ezgi: Jingle Bells (1857, kamu malı). */
(function () {
  if (new Date() >= new Date(2027, 0, 16)) return;
  var c, W, H, S, evler, yildiz, bulut, kar, tane, i, GECIS = 9.2, ARA = 0.4, DUS = 1.5, SON = 19.6;
  function kutuCiz(r, x, y, w, h) { c.fillStyle = r; c.fillRect(x, y, w, h); }
  function daire(r, x, y, a, b) { c.fillStyle = r; c.beginPath(); c.ellipse(x, y, a, b || a, 0, 0, 7); c.fill(); }
  function cizgi(r, k, n) { c.strokeStyle = r; c.lineWidth = k; c.beginPath(); c.moveTo(n[0], n[1]); for (var i = 2; i < n.length; i += 2) c.lineTo(n[i], n[i + 1]); c.stroke(); }
  function sekil(r, n) { c.fillStyle = r; c.beginPath(); c.moveTo(n[0], n[1]); for (var i = 2; i < n.length; i += 2) c.lineTo(n[i], n[i + 1]); c.fill(); }

  function oyuncak(tur, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(Math.sin(a * 5) * 0.35); c.scale(S, S);
    if (tur === 0) { kutuCiz("#e8b93c", -7, -7, 14, 14); kutuCiz("#c8323c", -1.5, -7, 3, 14); kutuCiz("#c8323c", -7, -1.5, 14, 3); daire("#c8323c", -3, -9, 3, 2); daire("#c8323c", 3, -9, 3, 2); }
    else if (tur === 1) { daire("#b57a45", -5, -8, 2.6); daire("#b57a45", 5, -8, 2.6); daire("#b57a45", 0, 4, 6); daire("#c98d56", 0, -4, 6); daire("#222", -2, -5, 1); daire("#222", 2, -5, 1); daire("#f0d3ae", 0, -2, 2.2, 1.7); }
    else if (tur === 2) { kutuCiz("#4aa3e0", -8, -2, 16, 6); kutuCiz("#7cc4f2", -4, -7, 8, 5); daire("#222", -4, 5, 2.6); daire("#222", 4, 5, 2.6); }
    else if (tur === 3) { daire("#f4f4f4", 0, 0, 7.5); c.fillStyle = "#e0484f"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 7.5, 0, 1.57); c.moveTo(0, 0); c.arc(0, 0, 7.5, 3.14, 4.71); c.fill(); }
    else { kutuCiz("#d8443e", -7, -5, 14, 11); kutuCiz("#f3d36b", -7, -6, 14, 2.5); kutuCiz("#f3d36b", -7, 4, 14, 2.5); cizgi("#eee", 1.6, [-8, -11, 0, -6, 8, -11]); }
    c.restore();
  }
  function ev(e, isik) {
    var u = S, tepe = e.z - e.h - 30 * u;
    kutuCiz("#7d4a40", e.bx - 11 * u, e.by, 22 * u, 40 * u);
    kutuCiz("#f3f7ff", e.bx - 13 * u, e.by - 3 * u, 26 * u, 5 * u);
    sekil("#e9f0fb", [e.x - 6 * u, e.z - e.h, e.x + e.g / 2, tepe, e.x + e.g + 6 * u, e.z - e.h]);
    kutuCiz(e.r, e.x, e.z - e.h, e.g, e.h);
    kutuCiz("#3b2a26", e.x + e.g / 2 - 7 * u, e.z - 23 * u, 14 * u, 23 * u);
    [0.12, 0.7].forEach(function (k) {
      var x = e.x + e.g * k, y = e.z - e.h + 8 * u;
      if (isik > 0) { c.globalAlpha = isik * 0.35; daire("#ffd873", x + 8 * u, y + 7 * u, 17 * u); c.globalAlpha = 1; }
      kutuCiz(isik > 0 ? "#fff0b0" : "#f0c060", x, y, 16 * u, 14 * u); cizgi(e.r, 1.5, [x + 8 * u, y, x + 8 * u, y + 14 * u]);
    });
  }
  function geyik(x, y, a, ilk) {
    c.save(); c.translate(x, y); c.lineCap = "round";
    [-9, -6, 7, 10].forEach(function (b, i) { var s = Math.sin(a * 11 + i * 1.7) * 6; cizgi("#7a4b2a", 2.4, [b, 4, b + s * 0.5, 10, b + s, 16]); });
    daire("#9a6238", 0, 0, 13, 6.5); daire("#f3e6d6", -13, -3, 3);
    cizgi("#9a6238", 6, [10, -2, 16, -12]); daire("#a86d40", 19, -14, 6.5, 4.2);
    cizgi("#d9b98c", 1.6, [15, -17, 11, -27, 7, -30]); cizgi("#d9b98c", 1.6, [12, -23, 16, -29]);
    cizgi("#d9b98c", 1.6, [18, -18, 20, -28, 17, -32]); cizgi("#d9b98c", 1.6, [20, -25, 25, -30]);
    daire("#1b1b1b", 20, -15.5, 1);
    if (ilk) { c.globalAlpha = 0.35; daire("#ff5a4e", 25, -13, 6); c.globalAlpha = 1; }
    daire(ilk ? "#ff3b30" : "#3a2418", 25, -13, 2.2); cizgi("#c8323c", 2, [7, -5, 7, 6]);
    c.restore();
  }
  function kizak(x, y, yon, a, egim) {
    c.save(); c.translate(x, y); c.rotate(egim); c.scale(S * yon, S);
    for (var i = 1; i < 9; i++) { c.globalAlpha = 0.75 - i * 0.08; daire(i % 2 ? "#ffe9a0" : "#ffffff", -34 - i * 9, 6 + Math.sin(a * 6 + i * 1.9) * 6, 2.3 - i * 0.18); }
    c.globalAlpha = 1; cizgi("#c79a4a", 1.3, [16, -6, 58, -5, 96, -6]);
    daire("#8a5a34", -22, -14, 13, 14); daire("#e0484f", -28, -26, 4); daire("#4aa3e0", -18, -28, 4); 
    daire("#c8232c", 2, -13, 11, 13); kutuCiz("#222", -9, -9, 22, 3.5);
    cizgi("#c8232c", 6, [6, -17, 17, -9 + Math.sin(a * 7) * 2]); daire("#fff", 18, -8 + Math.sin(a * 7) * 2, 3);
    daire("#f3c7a4", 5, -29, 7); daire("#fff", 7, -23, 7.5, 6); daire("#fff", 9, -27, 4, 2); daire("#1b1b1b", 8, -31, 1); daire("#e88f7a", 12, -29, 1.9);
    sekil("#c8232c", [-3, -33, 12, -34, 2, -46, -10, -40]); daire("#fff", -10, -39, 3); cizgi("#fff", 4, [-3, -33, 12, -34]);
    c.fillStyle = "#b3121d"; c.beginPath(); c.moveTo(-36, -16); c.quadraticCurveTo(-34, 6, -20, 7); c.lineTo(18, 7); c.quadraticCurveTo(30, 5, 28, -12); c.quadraticCurveTo(20, -4, 8, -5); c.lineTo(-22, -5); c.quadraticCurveTo(-28, -8, -36, -16); c.fill();
    c.strokeStyle = "#e8b93c"; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-34, 14); c.lineTo(24, 14); c.quadraticCurveTo(38, 13, 34, 3); c.stroke(); cizgi("#e8b93c", 2, [-18, 7, -18, 14]); cizgi("#e8b93c", 2, [14, 7, 14, 14]);
    geyik(58, -3, a, false); geyik(96, -5, a + 0.4, true);
    c.restore();
  }
  function yolY(x) { return H * 0.3 + Math.sin(x / W * 8 + 0.6) * H * 0.045; }
  function boy(cv) {
    W = innerWidth; H = innerHeight; S = Math.max(0.8, Math.min(1.7, W / 1050, H / 560));
    var d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * d; cv.height = H * d; c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    var n = W < 560 ? 3 : W < 1000 ? 5 : 7, renk = ["#8c4a3c", "#4b6a88", "#7a6a3e", "#5d5480", "#3f7265", "#8a5668", "#4f6f4a"];
    evler = []; yildiz = []; bulut = [];
    for (i = 0; i < n; i++) {
      var g = 84 * S, h = (38 + (i * 7) % 15) * S, x = W * (i + 0.5) / n - g / 2, z = H - 34 * S;
      var ev1 = { x: x, g: g, h: h, z: z, r: renk[i], bx: x + g * 0.74, by: z - h - 40 * S, gec: i % 2 }, pay = 150 * S, hiz = (W + 2 * pay) / GECIS;
      ev1.birak = ev1.gec * (GECIS + ARA) + ((ev1.gec ? W - ev1.bx : ev1.bx) + pay + 24 * S) / hiz;
      evler.push(ev1);
    }
    for (i = 0; i < W * H / 6500; i++) yildiz.push([Math.random() * W, Math.random() * H * 0.7, 0.5 + Math.random() * 1.1, i]);
    kar = []; tane = document.createElement("canvas"); tane.width = tane.height = 32;
    var tc = tane.getContext("2d"), tg = tc.createRadialGradient(16, 16, 0, 16, 16, 16);
    tg.addColorStop(0, "rgba(255,255,255,1)"); tg.addColorStop(0.45, "rgba(255,255,255,.92)"); tg.addColorStop(1, "rgba(255,255,255,0)"); tc.fillStyle = tg; tc.fillRect(0, 0, 32, 32);
    for (i = 0; i < Math.min(260, W * H / 4600); i++) {
      var q = Math.random, u = Math.pow(q(), 1.9);
      kar.push({ u: u, x: q(), y: q(), f: q(), r: (0.7 + u * 4.6) * (0.75 + q() * 0.5), v: (16 + u * 85) * (0.7 + q() * 0.6), h: 0.4 + q() * 1.3, s: (5 + u * 26) * (0.5 + q()), a: 0.35 + u * 0.4 + q() * 0.2 });
    }
    for (i = 0; i < 9; i++) bulut.push({ x: (i * 0.37 % 1) * W * 1.2, y: H * (i < 5 ? 0.09 + i * 0.07 : 0.37 + (i % 2) * 0.05), k: S * (0.8 + (i % 3) * 0.35), on: i > 4, v: 5 + i % 4 * 3 });
  }
  /* Kar: u = yakınlık (0 uzak, küçük, yavaş, soluk; 1 yakın, büyük, hızlı). Her tane yere varınca başka yerden yeniden başlar. */
  function karCiz(t, alt, ust) {
    kar.forEach(function (k) {
      if (k.u < alt || k.u >= ust) return;
      var boy = H + 60, yol = k.y * boy + t * k.v, tur = Math.floor(yol / boy), y = yol - tur * boy - 30;
      var x = ((k.x + tur * 0.381 * (1 + k.f)) % 1) * (W + 80) - 40 + Math.sin(t * k.h + k.f * 6.3) * k.s + Math.sin(t * k.h * 0.43 + k.f * 17) * k.s * 0.7;
      c.globalAlpha = k.a; c.drawImage(tane, x - k.r * 1.5, y - k.r * 1.5, k.r * 3, k.r * 3);
    });
    c.globalAlpha = 1;
  }
  function bulutCiz(b, t) {
    var x = (b.x + t * b.v) % (W * 1.2) - W * 0.1, k = b.k, r = b.on ? "#e4ecfa" : "#465f95", g = b.on ? "#bccbe8" : "#3b5287";
    [[-44, 8, 26, 15], [-16, 10, 34, 17], [18, 10, 32, 16], [46, 9, 24, 13]].forEach(function (p) { daire(g, x + p[0] * k, b.y + p[1] * k, p[2] * k, p[3] * k); });
    [[-40, 2, 24, 14], [-14, -8, 28, 22], [16, -4, 26, 19], [42, 3, 22, 13]].forEach(function (p) { daire(r, x + p[0] * k, b.y + p[1] * k, p[2] * k, p[3] * k); });
  }
  function buz(t) {
    function serit(renk, kalin, kay) { c.strokeStyle = renk; c.lineWidth = kalin; c.beginPath(); for (var x = -20; x <= W + 20; x += 12) c.lineTo(x, yolY(x) + 20 * S + kay); c.stroke(); }
    c.save(); c.lineCap = "round"; serit("rgba(150,205,255,.18)", 30 * S, 4 * S); serit("#8fc4ea", 13 * S, 3 * S); serit("#d5efff", 7 * S, 0); 
    c.setLineDash([26 * S, 60 * S]); c.lineDashOffset = -t * 30; serit("#ffffff", 2 * S, -1 * S); c.restore();
  }
  function ciz(t, kapak) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#081230"); g.addColorStop(1, "#31508c"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    yildiz.forEach(function (s) { c.globalAlpha = 0.4 + 0.55 * Math.abs(Math.sin(t * 0.9 + s[3])); daire("#fff", s[0], s[1], s[2]); }); c.globalAlpha = 1;
    var ax = W * 0.84, ay = H * 0.12, r = 24 * S;
    c.fillStyle = "#fdf3cf"; c.beginPath(); c.arc(ax, ay, r, -1.57, 1.57); c.ellipse(ax, ay, r * 0.45, r, 0, 1.57, -1.57, true); c.fill();
    bulut.forEach(function (b) { if (!b.on) bulutCiz(b, t); });
    karCiz(t, 0, 0.55);
    buz(t);
    evler.forEach(function (e, i) {
      var tb = t - e.birak, y0 = yolY(e.bx) + 16 * S, u = tb / DUS;
      if (!kapak && tb > 0 && u < 1) oyuncak(i % 5, e.bx, y0 + (e.by + 14 * S - y0) * (0.25 * u + 0.75 * u * u), tb);
      ev(e, !kapak && u >= 1 ? 1 : 0);
    });
    c.fillStyle = "#f3f7ff"; c.beginPath(); c.moveTo(0, H); for (var x = 0; x <= W + 20; x += 20) c.lineTo(x, H - 34 * S + Math.sin(x / 70) * 5); c.lineTo(W + 20, H); c.fill();
    var gec = t < GECIS + ARA ? 0 : 1, an = t - gec * (GECIS + ARA), pay = 150 * S, yon = gec ? -1 : 1, yx = kapak ? W / 2 - 30 * S : gec ? W + pay - an * (W + 2 * pay) / GECIS : an * (W + 2 * pay) / GECIS - pay;
    kizak(yx, yolY(yx) + 4 * S, yon, t, Math.atan((yolY(yx + 40) - yolY(yx - 40)) / 80));
    bulut.forEach(function (b) { if (b.on) bulutCiz(b, t); });
    karCiz(t, 0.55, 1.01);
  }

  /* ---- Sesler: ezgi, kızak çanları, rüzgâr, oyuncağın düşüşü ve bacaya girişi ---- */
  function sesKur(k, t0) {
    var ana = k.createGain(), sik = k.createDynamicsCompressor(); ana.gain.value = 0.75; ana.connect(sik); sik.connect(k.destination);
    var gur = k.createBuffer(1, k.sampleRate * 2, k.sampleRate), v = gur.getChannelData(0); for (var i = 0; i < v.length; i++) v[i] = Math.random() * 2 - 1;
    function ton(f, z, sure, guc, tur, f2) {
      var o = k.createOscillator(), a = k.createGain(); o.type = tur || "sine"; o.frequency.setValueAtTime(f, z); if (f2) o.frequency.exponentialRampToValueAtTime(f2, z + sure);
      a.gain.setValueAtTime(0.0001, z); a.gain.exponentialRampToValueAtTime(guc, z + 0.012); a.gain.exponentialRampToValueAtTime(0.0001, z + sure);
      o.connect(a); a.connect(ana); o.start(z); o.stop(z + sure + 0.02);
    }
    function can(f, z, guc, sure) { ton(f, z, sure, guc); ton(f * 2, z, sure * 0.7, guc * 0.4); ton(f * 3.01, z, sure * 0.35, guc * 0.18); }
    function hisirti(z, sure, guc, frek, tur, q) {
      var b = k.createBufferSource(), s = k.createBiquadFilter(), a = k.createGain(); b.buffer = gur; b.loop = true; s.type = tur; s.frequency.value = frek; s.Q.value = q || 1;
      a.gain.setValueAtTime(guc, z); a.gain.exponentialRampToValueAtTime(0.0001, z + sure); b.connect(s); s.connect(a); a.connect(ana); b.start(z, (z * 7) % 1.5); b.stop(z + sure); return { s: s, a: a };
    }
    var N = { G: 392, C: 523.25, D: 587.33, E: 659.25, F: 698.46, H: 783.99 }, vur = 0.3, z = t0;
    ("E1 E1 E2 E1 E1 E2 E1 H1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 H2 " +
     "E1 E1 E2 E1 E1 E2 E1 H1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 H1 H1 F1 D1 C4").split(" ").forEach(function (n) {
      var u = parseFloat(n.slice(1)); can(N[n[0]], z, 0.2, Math.max(0.5, u * vur * 1.6)); z += u * vur;
    });
    "C C C C F C D G C C C C F C G C".split(" ").forEach(function (b, j) {
      var f = { C: 130.8, F: 174.6, D: 146.8, G: 196 }[b]; ton(f, t0 + j * 4 * vur, 0.55, 0.13, "triangle"); ton(f * 1.5, t0 + (j * 4 + 2) * vur, 0.5, 0.09, "triangle");
    });
    for (i = 0; i < 128; i++) { var g = i % 2 ? 0.035 : 0.075, y = t0 + i * vur / 2; hisirti(y, 0.09, g, 7200, "highpass"); ton(4300 + (i % 3) * 260, y, 0.11, g * 0.35); }
    [0, 1].forEach(function (p) {
      var w = hisirti(t0 + p * (GECIS + ARA), GECIS, 0.05, 500, "bandpass", 0.8), b = t0 + p * (GECIS + ARA);
      w.a.gain.cancelScheduledValues(b); w.a.gain.setValueAtTime(0.001, b); w.a.gain.linearRampToValueAtTime(0.13, b + GECIS / 2); w.a.gain.linearRampToValueAtTime(0.001, b + GECIS);
      w.s.frequency.setValueAtTime(350, b); w.s.frequency.linearRampToValueAtTime(1100, b + GECIS / 2); w.s.frequency.linearRampToValueAtTime(350, b + GECIS);
    });
    evler.forEach(function (e, j) {
      var b = t0 + e.birak, d = b + DUS; ton(1500, b, DUS * 0.9, 0.05, "sine", 420);
      ton(150, d, 0.22, 0.32, "sine", 60); [1046.5, 1318.5, 1568].forEach(function (f, m) { can(f * (j % 2 ? 1 : 0.75 + 0.25), d + 0.06 + m * 0.07, 0.09, 0.6); });
    });
    [523.25, 659.25, 784, 1046.5].forEach(function (f, m) { can(f, t0 + SON - 0.1 + m * 0.09, 0.14, 2.2); });
    return ana;
  }

  function ac() {
    var ov = document.createElement("div"), kare = 0, t = 0, son = 0, durum = "kapak", k = null, t0 = 0, ana = null, bitti = 0, eskiTasma = document.documentElement.style.overflow;
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Yılbaşı karşılaması");
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:#0b1636;color:#fff;overflow:hidden;font-family:inherit";
    var dg = "font:inherit;cursor:pointer;border-radius:999px;";
    ov.innerHTML = '<canvas style="display:block;width:100%;height:100%" aria-hidden="true"></canvas>' +
      '<div data-orta style="position:absolute;left:16px;right:16px;top:50%;text-align:center;text-shadow:0 2px 10px #06102b"><div data-yazi style="font-family:var(--serif);font-weight:700;font-size:clamp(1.7rem,5vw,3rem);line-height:1.2;margin-bottom:18px">Noel Baba yolda!</div>' +
      '<button type="button" data-basla style="' + dg + 'border:0;background:#c8232c;color:#fff;font-weight:700;font-size:1.15rem;padding:14px 28px;box-shadow:0 6px 24px rgba(0,0,0,.4)">🔔 Sesli izle</button></div>' +
      '<div style="position:absolute;top:14px;right:14px;display:flex;gap:8px"><button type="button" data-ses hidden aria-label="Sesi kapat" style="' + dg + 'border:0;background:rgba(10,20,50,.6);color:#fff;padding:9px 14px">🔊</button>' +
      '<button type="button" data-gec style="' + dg + 'border:0;background:rgba(10,20,50,.6);color:#fff;padding:9px 16px">Siteye geç ✕</button></div>';
    document.body.appendChild(ov); document.documentElement.style.overflow = "hidden";
    try { localStorage.setItem("kk-noel-2027", "1"); } catch (e) {}
    var cv = ov.firstChild, orta = ov.querySelector("[data-orta]"), yazi = ov.querySelector("[data-yazi]"), basla = ov.querySelector("[data-basla]"), ses = ov.querySelector("[data-ses]");
    function kapat() { cancelAnimationFrame(kare); removeEventListener("resize", boyut); removeEventListener("keydown", tus); document.removeEventListener("visibilitychange", gizli); if (k) k.close(); ov.remove(); document.documentElement.style.overflow = eskiTasma; }
    function tus(e) { if (e.key === "Escape") kapat(); }
    function boyut() { boy(cv); ciz(t, durum === "kapak"); }
    function gizli() { if (k) document.hidden ? k.suspend() : k.resume(); }
    function dongu(z) {
      var dt = Math.min(0.05, (z - son) / 1000 || 0); son = z;
      if (durum === "oyna" && k && k.state === "running" && k.currentTime > t0) t = Math.max(t, k.currentTime - t0); else t += dt;
      ciz(t, durum === "kapak");
      if (durum === "oyna" && t >= SON) { durum = "son"; bitti = t; yazi.textContent = "Mutlu yıllar! Hoş geldin 2027"; basla.textContent = "Siteye geç"; orta.hidden = false; basla.focus(); }
      if (durum === "son" && t - bitti > 7) return kapat();
      kare = requestAnimationFrame(dongu);
    }
    basla.onclick = function () {
      if (durum === "son") return kapat();
      var A = window.AudioContext || window.webkitAudioContext;
      try { k = new A(); k.resume(); t0 = k.currentTime + 0.15; ana = sesKur(k, t0); ses.hidden = false; } catch (e) { k = null; }
      durum = "oyna"; t = 0; orta.hidden = true;
    };
    ses.onclick = function () { var kis = ana.gain.value > 0.01; ana.gain.value = kis ? 0 : 0.75; ses.textContent = kis ? "🔇" : "🔊"; ses.setAttribute("aria-label", kis ? "Sesi aç" : "Sesi kapat"); };
    ov.querySelector("[data-gec]").onclick = kapat;
    addEventListener("resize", boyut); addEventListener("keydown", tus); document.addEventListener("visibilitychange", gizli);
    boyut(); basla.focus({ preventScroll: true }); kare = requestAnimationFrame(dongu);
  }

  var satir = document.getElementById("yeni-yil");
  if (satir) { var b = document.createElement("button"); b.type = "button"; b.textContent = "🎅 Noel Baba'yı izle"; b.style.cssText = "font:inherit;font-weight:600;border:0;background:none;color:var(--accent);cursor:pointer;padding:0 4px;text-decoration:underline"; b.onclick = ac; satir.append(" ", b); }
  var gordu = false; try { gordu = !!localStorage.getItem("kk-noel-2027"); } catch (e) { gordu = true; }
  if (!gordu && !matchMedia("(prefers-reduced-motion: reduce)").matches) ac();
})();
