// ⚔️ Matematik Macerası (küçük sürüm, 08.12.2026): Sayı Ormanı'nda 4 canavar + Kuzey Ejderhası.
// Savaş: 3 şıklı soru; doğru cevap canavara vurur (7 sn içinde ⚡ hızlı vuruş ×1,5), yanlış cevapta canavar vurur.
// Kayıt sadece cihazda: localStorage → kk-macera-v1 → { kah, sv, xp, iksir, yildiz: { id: 1–3 }, acik, tur, ses }
(function () {
  "use strict";
  var KAYIT = "kk-macera-v1";
  var kok = document.getElementById("mc");
  if (!kok) return;
  var AZ_HAREKET = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HIZLI_MS = 7000, IKSIR_CAN = 40, IKSIR_EN_COK = 3;

  // ---- Yardımcılar ----
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function karistir(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function ebob(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function ekok(a, b) { return a / ebob(a, b) * b; }
  function tamMi(x) { return typeof x === "number" && isFinite(x) && x === Math.round(x); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // Soru: s metin (HTML), dogru, yanlış adayları, a açıklama. Yanlışlar doğrudan ve birbirinden farklı olur.
  function soru(s, dogru, adaylar, a) {
    var c = [dogru], gor = {};
    gor[String(dogru)] = 1;
    karistir(adaylar).forEach(function (x) {
      if (c.length >= 3 || x === null || x === undefined) return;
      if (typeof x === "number" && !tamMi(x)) return;
      if (gor[String(x)]) return;
      gor[String(x)] = 1; c.push(x);
    });
    for (var e = 1; c.length < 3 && typeof dogru === "number"; e++) {
      var y = dogru + (e % 2 ? 1 : -1) * Math.ceil(e / 2);
      if (!gor[String(y)]) { gor[String(y)] = 1; c.push(y); }
    }
    return { s: s, dogru: dogru, secenek: karistir(c), a: a };
  }
  function goster(x) { return typeof x === "number" ? sy(x) : x; }

  function katlar(a, L) {
    var n = L / a, l = [];
    if (n <= 6) { for (var i = 1; i <= n; i++) l.push(a * i); return l.join(", "); }
    return a + ", " + 2 * a + ", " + 3 * a + ", …, " + L;
  }
  function bolenler(a) { var l = []; for (var i = 1; i <= a; i++) if (a % i === 0) l.push(i); return l.join(", "); }

  // ---- Soru üreticileri (zor: 2. tur ve ejderha) ----
  var EK = { 5: "'i", 10: "'u", 15: "'i", 20: "'si", 25: "'i", 30: "'u", 40: "'ı", 50: "'si", 60: "'ı", 75: "'i" };
  var KONU = {
    ekok: function (zor) {
      var hav = zor ? [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24] : [2, 3, 4, 5, 6, 8, 9, 10, 12];
      var a = rs(hav), b;
      do { b = rs(hav); } while (b === a);
      if (a > b) { var t = a; a = b; b = t; }
      var G = ebob(a, b), L = ekok(a, b), tip = rnd(0, 3);
      var aK = "Katlarını yaz: " + a + " → " + katlar(a, L) + "; " + b + " → " + katlar(b, L) + ". İlk ortak kat " + L + ".";
      var aB = "Bölenlerini yaz: " + a + " → " + bolenler(a) + "; " + b + " → " + bolenler(b) + ". Ortak olanların en büyüğü " + G + ".";
      if (tip === 0) return soru("EKOK(" + a + ", " + b + ") kaçtır?", L, [a * b, G, b, 2 * L], aK);
      if (tip === 1) return soru("EBOB(" + a + ", " + b + ") kaçtır?", G, [L, a, 1, 2 * G, b - a], aB);
      if (tip === 2) return soru(a + " ve " + b + " sayılarının ikisine de bölünen en küçük pozitif tam sayı kaçtır?", L, [a * b, G, b, 2 * L], "Bu, EKOK(" + a + ", " + b + "). " + aK);
      return soru(a + " ve " + b + " sayılarının ikisini de bölen en büyük tam sayı kaçtır?", G, [L, a, 1, 2 * G, b - a], "Bu, EBOB(" + a + ", " + b + "). " + aB);
    },
    yuzde: function (zor) {
      var P = zor ? [5, 10, 15, 20, 25, 30, 40, 50, 60, 75] : [10, 20, 25, 50];
      var N = zor ? [20, 40, 60, 80, 120, 140, 160, 200, 240, 300, 400, 500] : [20, 40, 60, 80, 100, 120, 200, 300, 400];
      var p, n;
      do { p = rs(P); n = rs(N); } while ((n * p) % 100 !== 0 || n * p / 100 === p);
      var v = n * p / 100, tip = rnd(0, 2);
      if (tip === 0) return soru(n + " sayısının %" + p + EK[p] + " kaçtır?", v, [n - v, 2 * v, n * p / 10, v + 10, p],
        "%" + p + " = " + p + "/100. " + n + " · " + p + "/100 = " + v + ".");
      if (tip === 1) return soru(n + " sayısının %" + p + " fazlası kaçtır?", n + v, [n - v, v, n + p, n + 2 * v],
        "%" + p + " fazlası: " + n + " · " + (100 + p) + "/100 = " + (n + v) + ".");
      return soru("Fiyatı " + n + " TL olan bir ürüne %" + p + " indirim yapılıyor. Yeni fiyatı kaç TL olur?", n - v, [n + v, v, n - p, n - 2 * v],
        "%" + p + " indirim: " + n + " · " + (100 - p) + "/100 = " + (n - v) + " TL.");
    },
    denklem: function (zor) {
      var x;
      do { x = zor ? rnd(-6, 9) : rnd(1, 9); } while (x === 0);
      var tip = rnd(0, zor ? 3 : 2), a, b, c;
      if (tip === 0) {
        b = rnd(2, 15); c = x + b;
        return soru("x + " + b + " = " + sy(c) + " ise x kaçtır?", x, [c + b, x + 1, x - 1, -x],
          "İki taraftan " + b + " çıkar: x = " + sy(c) + " − " + b + " = " + sy(x) + ".");
      }
      if (tip === 1) {
        a = rnd(2, 9); c = a * x;
        return soru(a + "x = " + sy(c) + " ise x kaçtır?", x, [c - a, x + 1, -x, x - 1],
          "İki tarafı " + a + " ile böl: x = " + sy(c) + " ÷ " + a + " = " + sy(x) + ".");
      }
      if (tip === 2) {
        a = rnd(2, 6); b = rnd(1, 12);
        var arti = Math.random() < 0.5;
        c = arti ? a * x + b : a * x - b;
        var ilk = arti ? "İki taraftan " + b + " çıkar" : "İki tarafa " + b + " ekle";
        return soru(a + "x " + (arti ? "+" : "−") + " " + b + " = " + sy(c) + " ise x kaçtır?", x,
          [arti ? (c + b) / a : (c - b) / a, x + 1, x - 1, -x, arti ? c - b : c + b],
          ilk + ": " + a + "x = " + sy(a * x) + ". Sonra " + a + " ile böl: x = " + sy(x) + ".");
      }
      a = rnd(2, 5); b = rnd(1, 6); c = a * (x + b);
      return soru(a + "(x + " + b + ") = " + sy(c) + " ise x kaçtır?", x, [c / a, c - b, x + 1, (c - b) / a, x + 2 * b],
        "İki tarafı " + a + " ile böl: x + " + b + " = " + sy(c / a) + ". Sonra " + b + " çıkar: x = " + sy(x) + ".");
    },
    mutlak: function (zor) {
      var tip = rnd(0, 3), a, b;
      function icDis(a) { return a > 0 ? "|x − " + a + "|" : "|x + " + (-a) + "|"; }
      function cift(u, v) { var l = [u, v].sort(function (p, q) { return p - q; }); return sy(l[0]) + " ve " + sy(l[1]); }
      if (tip === 0) {
        var p = zor ? rnd(-6, 8) : rnd(1, 8), q = p + rnd(2, 8);
        if (q <= 0) q = rnd(1, 4);
        var ic = p - q;
        return soru("|" + sy(p) + " − " + q + "| kaçtır?", Math.abs(ic), [ic, p + q, -(p + q), Math.abs(p) + q],
          "Önce içini hesapla: " + sy(p) + " − " + q + " = " + sy(ic) + ". Bu sayının 0'a uzaklığı " + Math.abs(ic) + ".");
      }
      if (tip === 1) {
        a = rnd(1, 6) * (zor && Math.random() < 0.5 ? -1 : 1); b = rnd(2, 7);
        return soru(icDis(a) + " = " + b + " denkleminin çözümleri hangileridir?", cift(a - b, a + b), [cift(-a - b, -a + b), cift(-b, b)],
          "x ile " + sy(a) + " arasındaki uzaklık " + b + ": x = " + sy(a) + " − " + b + " = " + sy(a - b) + " ya da x = " + sy(a) + " + " + b + " = " + sy(a + b) + ".");
      }
      if (tip === 2) {
        b = rnd(2, zor ? 7 : 5);
        return soru("|x| &lt; " + b + " eşitsizliğini sağlayan kaç tam sayı vardır?", 2 * b - 1, [2 * b + 1, 2 * b, b],
          "Sıfıra uzaklığı " + b + " birimden az olan tam sayılar: " + sy(-(b - 1)) + ", …, 0, …, " + (b - 1) + ". Toplam " + (2 * b - 1) + " tane.");
      }
      a = rnd(1, 6) * (zor && Math.random() < 0.5 ? -1 : 1); b = rnd(1, zor ? 6 : 4);
      return soru(icDis(a) + " ≤ " + b + " eşitsizliğini sağlayan kaç tam sayı vardır?", 2 * b + 1, [2 * b, 2 * b - 1, b + 1],
        "x ile " + sy(a) + " arasındaki uzaklık en çok " + b + ": " + sy(a - b) + ", …, " + sy(a + b) + ". Toplam " + (2 * b + 1) + " tane.");
    }
  };
  var KONU_AD = ["ekok", "yuzde", "denklem", "mutlak"];

  // ---- Canavarlar ----
  var CANAVAR = [
    { id: "yarasa", ad: "EKOK Yarasası", ni: "EKOK Yarasası'nı", ikon: "🦇", konu: "ekok", kad: "EKOK – EBOB", can: 80, vur: 15, xp: 30 },
    { id: "kurt", ad: "Yüzde Kurdu", ni: "Yüzde Kurdu'nu", ikon: "🐺", konu: "yuzde", kad: "Yüzde", can: 90, vur: 18, xp: 35 },
    { id: "dev", ad: "Denklem Devi", ni: "Denklem Devi'ni", ikon: "👹", konu: "denklem", kad: "Denklemler", can: 100, vur: 20, xp: 40 },
    { id: "hayalet", ad: "Mutlak Değer Hayaleti", ni: "Mutlak Değer Hayaleti'ni", ikon: "👻", konu: "mutlak", kad: "Mutlak Değer", can: 100, vur: 20, xp: 45 },
    { id: "ejder", ad: "Kuzey Ejderhası", ni: "Kuzey Ejderhası'nı", ikon: "🐉", konu: "karisik", kad: "Hepsi karışık", can: 180, vur: 25, xp: 100, boss: true }
  ];
  var KAHRAMAN = [["🧙", "Büyücü"], ["🧝", "Okçu"], ["🥷", "Ninja"], ["🦸", "Kahraman"]];

  // ---- Kayıt ----
  function oku() {
    var k;
    try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; }
    k.sv = k.sv || 1; k.xp = k.xp || 0; k.iksir = k.iksir === undefined ? 1 : k.iksir;
    k.yildiz = k.yildiz || {}; k.acik = k.acik || 0; k.tur = k.tur || 0;
    if (k.ses === undefined) k.ses = true;
    return k;
  }
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }
  var K = oku();

  function maxCan() { return 100 + 10 * (K.sv - 1); }
  function guc() { return 20 + 4 * (K.sv - 1); }
  function gerekXp() { return 60 + 20 * (K.sv - 1); }
  function dusCan(c) { return Math.round(c.can * (1 + 0.25 * K.tur)); }
  function dusVur(c) { return c.vur + 3 * K.tur; }

  // ---- Ses (Web Audio, dosya yok) ----
  // Doğru/yanlış/kutlama sesleri Hızlı Test'tekilerle aynı (oyun.js → SESLER).
  var ses = null;
  function ton(c, frekans, bas, sure, tip, siddet) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(frekans, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(siddet || 0.2, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    // Doğru cevap: kısa, neşeli yükselen iki nota ve hafif bir parıltı (Hızlı Test ile aynı)
    dogru: function (c) { ton(c, 784, 0, 0.16, "triangle", 0.22); ton(c, 1175, 0.09, 0.28, "triangle", 0.2); ton(c, 2349, 0.12, 0.2, "sine", 0.04); },
    // ⚡ Hızlı vuruş: doğru sesi + parıltı
    hizli: function (c) { SESLER.dogru(c); for (var i = 0; i < 4; i++) ton(c, 1800 + i * 400, 0.2 + i * 0.06, 0.1, "sine", 0.06); },
    // Yanlış cevap: alçalan, boğuk bir "küt" ve kısa bir gürültü darbesi (Hızlı Test ile aynı)
    yanlis: function (c) {
      var t0 = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(190, t0); o.frequency.exponentialRampToValueAtTime(55, t0 + 0.28);
      f.type = "lowpass"; f.frequency.setValueAtTime(900, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
      o.connect(f); f.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.35);
      var n = Math.floor(c.sampleRate * 0.09), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      var src = c.createBufferSource(), f2 = c.createBiquadFilter(), g2 = c.createGain();
      src.buffer = buf; f2.type = "lowpass"; f2.frequency.value = 600; g2.gain.value = 0.6;
      src.connect(f2); f2.connect(g2); g2.connect(c.destination); src.start(t0);
    },
    iksir: function (c) { ton(c, 600, 0, 0.12, "triangle", 0.18); ton(c, 900, 0.08, 0.18, "triangle", 0.16); ton(c, 1350, 0.16, 0.22, "sine", 0.08); },
    // Zafer: Hızlı Test'teki kutlama melodisi
    zafer: function (c) {
      [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); });
      [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); });
      for (var i = 0; i < 8; i++) ton(c, 2000 + Math.random() * 2000, 0.7 + i * 0.12, 0.12, "sine", 0.05);
    },
    yenilgi: function (c) { [392, 330, 262].forEach(function (fr, i) { ton(c, fr, i * 0.2, 0.3, "triangle", 0.18); }); }
  };
  function cal(ad) {
    if (!K.ses || !SESLER[ad]) return;
    try {
      if (!ses) ses = new (window.AudioContext || window.webkitAudioContext)();
      if (ses.state === "suspended") ses.resume();
      SESLER[ad](ses);
    } catch (e) { /* ses çalmazsa oyun devam eder */ }
  }

  // Zaferde ana sayfadaki karşılama gibi uçuşan yıldızlar ve üstte kısa yazı (style.css → .karsila-yildizlar, .karsila-yazi)
  function yildizYagmuru(metin, buyuk) {
    if (!AZ_HAREKET) {
      var kat = document.createElement("div");
      kat.className = "karsila-yildizlar";
      kat.setAttribute("aria-hidden", "true");
      var adet = buyuk ? 45 : 28;
      for (var i = 0; i < adet; i++) {
        var y = document.createElement("span");
        y.textContent = i % 3 ? "✦" : "⭐";
        y.style.left = (3 + Math.random() * 94) + "%";
        y.style.top = (15 + Math.random() * 65) + "%";
        y.style.fontSize = (12 + Math.random() * (buyuk ? 22 : 16)) + "px";
        y.style.animationDelay = (Math.random() * (buyuk ? 0.9 : 0.5)) + "s";
        y.style.setProperty("--dx", (Math.random() * 100 - 50) + "px");
        kat.appendChild(y);
      }
      document.body.appendChild(kat);
      setTimeout(function () { kat.remove(); }, buyuk ? 2400 : 1900);
    }
    var eski = document.querySelector(".karsila-yazi.mc-yazi");
    if (eski) eski.remove();
    var yazi = document.createElement("div");
    yazi.className = "karsila-yazi mc-yazi";
    yazi.setAttribute("role", "status");
    yazi.textContent = metin;
    document.body.appendChild(yazi);
    var bas = AZ_HAREKET ? 0 : 300;
    setTimeout(function () { yazi.classList.add("gorun"); }, bas);
    setTimeout(function () { yazi.classList.remove("gorun"); }, bas + 3000);
    setTimeout(function () { yazi.remove(); }, bas + 3600);
  }

  function say(yol, baslik) { if (window.KK_SAY) window.KK_SAY(yol, baslik); }

  // ---- Ekranlar ----
  var S = null; // savaş durumu
  var zaman = [];
  function temizle() { zaman.forEach(clearTimeout); zaman = []; }
  function sonra(f, ms) { zaman.push(setTimeout(f, ms)); }

  function durumHtml() {
    var oran = Math.min(100, Math.round(100 * K.xp / gerekXp()));
    return '<div class="mc-durum">' +
      '<span class="mc-kah-ikon" aria-hidden="true">' + K.kah + '</span>' +
      '<div class="mc-durum-bilgi"><div><b>Seviye ' + K.sv + '</b> · ❤️ ' + maxCan() + ' · ⚔️ ' + guc() + ' · 🧪 ' + K.iksir + '</div>' +
      '<div class="mc-xp" title="Deneyim"><i style="width:' + oran + '%"></i></div><small>XP ' + K.xp + ' / ' + gerekXp() + '</small></div>' +
      '<button type="button" class="mc-ses" data-ses aria-label="Sesi aç/kapat">' + (K.ses ? "🔊" : "🔇") + '</button></div>';
  }

  function secimCiz() {
    temizle(); S = null;
    kok.innerHTML = '<h2 class="mc-baslik">Kahramanını seç</h2><p class="mc-hikaye">Sayı Ormanı\'na canavarlar dadandı. Onları sadece matematik yenebilir! Doğru cevap canavara vurur; 7 saniyede cevap verirsen ⚡ hızlı vuruş olur. Yanlış cevapta canavar sana vurur.</p>' +
      '<div class="mc-kahramanlar">' + KAHRAMAN.map(function (h) {
        return '<button type="button" class="mc-kah-sec" data-kah="' + h[0] + '"><span>' + h[0] + '</span>' + h[1] + '</button>';
      }).join("") + '</div>';
  }

  function yildizHtml(n) { var s = ""; for (var i = 1; i <= 3; i++) s += i <= n ? "★" : "☆"; return '<span class="mc-yildiz" aria-label="' + n + ' yıldız">' + s + '</span>'; }

  function haritaCiz(not) {
    temizle(); S = null;
    var ust = K.tur > 0 ? '<p class="mc-zafer-not">🏆 Ormanı ' + K.tur + ' kez kurtardın! Canavarlar daha güçlü döndü (Güç ' + (K.tur + 1) + '), sorular zorlaştı.</p>' : "";
    kok.innerHTML = durumHtml() + (not ? '<p class="mc-bildirim">' + not + '</p>' : "") +
      '<div class="mc-harita"><h2 class="mc-baslik">🌲 Sayı Ormanı</h2>' + ust +
      '<ol class="mc-yol">' + CANAVAR.map(function (c, i) {
        var kilit = i > K.acik && K.tur === 0;
        return '<li><button type="button" class="mc-dugum' + (c.boss ? " boss" : "") + (kilit ? " kilit" : "") + '" data-dovus="' + i + '"' + (kilit ? " disabled" : "") + '>' +
          '<span class="mc-dugum-ikon" aria-hidden="true">' + (kilit ? "🔒" : c.ikon) + '</span>' +
          '<span class="mc-dugum-yazi"><b>' + c.ad + '</b><small>' + c.kad + ' · ❤️ ' + dusCan(c) + '</small></span>' +
          (K.yildiz[c.id] ? yildizHtml(K.yildiz[c.id]) : (kilit ? "" : '<span class="mc-dovus-yaz">Savaş →</span>')) +
          '</button></li>';
      }).join("") + '</ol></div>' +
      '<p class="mc-alt-not">Her zaferde XP ve 🧪 iksir kazanırsın (en çok ' + IKSIR_EN_COK + '); seviye atlayınca canın ve gücün artar. Hatasız zafer ★★★. ' +
      '<button type="button" class="mc-link" data-sifirla>↺ Baştan başla</button></p>';
  }

  function savasBasla(i) {
    temizle();
    var c = CANAVAR[i];
    S = { i: i, c: c, dcan: dusCan(c), dmax: dusCan(c), kcan: maxCan(), yanlis: 0, kilit: true, q: null, t0: 0 };
    kok.innerHTML = durumHtml() +
      '<div class="mc-arena">' +
        '<div class="mc-taraf mc-kah"><div class="mc-ikon" id="mc-kah">' + K.kah + '</div><div class="mc-can"><i id="mc-kcan"></i></div><small id="mc-kcan-y"></small></div>' +
        '<div class="mc-vs">⚔️</div>' +
        '<div class="mc-taraf mc-dus"><div class="mc-ikon" id="mc-dus">' + c.ikon + '</div><div class="mc-can dus"><i id="mc-dcan"></i></div><small id="mc-dcan-y"></small></div>' +
      '</div>' +
      '<p class="mc-dus-ad">' + c.ad + ' <small>· ' + c.kad + '</small></p>' +
      '<div class="mc-hiz" title="⚡ Hızlı vuruş süresi"><i id="mc-hiz"></i></div>' +
      '<p class="mc-soru" id="mc-soru"></p>' +
      '<div class="mc-secenekler" id="mc-sec"></div>' +
      '<div class="mc-not" id="mc-not"></div>' +
      '<div class="mc-savas-alt"><button type="button" class="btn" data-iksir></button><button type="button" class="btn" data-kac>🏃 Kaç</button></div>';
    canlar();
    sonra(yeniSoru, 300);
  }

  function canlar() {
    if (!S) return;
    var kc = document.getElementById("mc-kcan"), dc = document.getElementById("mc-dcan");
    kc.style.width = Math.max(0, 100 * S.kcan / maxCan()) + "%";
    kc.className = S.kcan <= maxCan() * 0.3 ? "az" : "";
    dc.style.width = Math.max(0, 100 * S.dcan / S.dmax) + "%";
    document.getElementById("mc-kcan-y").textContent = "❤️ " + Math.max(0, S.kcan) + " / " + maxCan();
    document.getElementById("mc-dcan-y").textContent = "❤️ " + Math.max(0, S.dcan) + " / " + S.dmax;
    var ib = kok.querySelector("[data-iksir]");
    if (ib) { ib.textContent = "🧪 İksir (" + K.iksir + ")"; ib.disabled = K.iksir < 1 || S.kcan >= maxCan() || S.kcan <= 0; }
  }

  function yeniSoru() {
    if (!S) return;
    var konu = S.c.konu === "karisik" ? rs(KONU_AD) : S.c.konu;
    S.q = KONU[konu](S.c.boss || K.tur > 0);
    document.getElementById("mc-soru").innerHTML = S.q.s;
    document.getElementById("mc-not").innerHTML = "";
    document.getElementById("mc-sec").innerHTML = S.q.secenek.map(function (x, j) {
      return '<button type="button" class="mc-secenek" data-cevap="' + j + '"><span class="mc-harf">' + "ABC"[j] + '</span>' + goster(x) + '</button>';
    }).join("");
    var hiz = document.getElementById("mc-hiz");
    hiz.style.transition = "none"; hiz.style.width = "100%";
    void hiz.offsetWidth;
    hiz.style.transition = "width " + HIZLI_MS + "ms linear"; hiz.style.width = "0%";
    S.t0 = Date.now(); S.kilit = false;
  }

  function sars(id) {
    var el = document.getElementById(id);
    if (!el || AZ_HAREKET) return;
    el.classList.remove("sars"); void el.offsetWidth; el.classList.add("sars");
  }
  function hasarYaz(id, metin, sinif) {
    var el = document.getElementById(id);
    if (!el) return;
    var s = document.createElement("span");
    s.className = "mc-hasar " + (sinif || ""); s.textContent = metin;
    el.parentNode.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1100);
  }

  function cevapla(j) {
    if (!S || S.kilit) return;
    S.kilit = true;
    var dt = Date.now() - S.t0, sec = S.q.secenek[j], dogru = sec === S.q.dogru;
    var hiz = document.getElementById("mc-hiz");
    hiz.style.transition = "none"; hiz.style.width = getComputedStyle(hiz).width;
    var dug = kok.querySelectorAll(".mc-secenek");
    dug.forEach(function (b, n) {
      b.disabled = true;
      if (S.q.secenek[n] === S.q.dogru) b.classList.add("dogru");
      else if (n === j) b.classList.add("yanlis");
    });
    var not = document.getElementById("mc-not");
    if (dogru) {
      var hizli = dt <= HIZLI_MS, h = Math.round(guc() * (hizli ? 1.5 : 1));
      S.dcan -= h;
      hasarYaz("mc-dus", "−" + h, hizli ? "hizli" : "");
      sars("mc-dus"); cal(hizli ? "hizli" : "dogru");
      not.innerHTML = '<p class="mc-iyi">✓ Doğru! ' + (hizli ? "⚡ Hızlı vuruş: " : "Vuruş: ") + h + '</p>';
      canlar();
      if (S.dcan <= 0) sonra(zafer, 900); else sonra(yeniSoru, 1000);
    } else {
      var v = dusVur(S.c);
      S.kcan -= v; S.yanlis++;
      hasarYaz("mc-kah", "−" + v);
      sars("mc-kah"); cal("yanlis");
      canlar();
      not.innerHTML = '<p class="mc-kotu">✗ ' + S.c.ad + ' vurdu: −' + v + '. Doğrusu: <b>' + goster(S.q.dogru) + '</b></p>' +
        '<p class="mc-aciklama">' + S.q.a + '</p>' +
        '<button type="button" class="btn mc-devam" data-devam>' + (S.kcan <= 0 ? "Devam" : "Sonraki soru →") + '</button>';
      var d = not.querySelector("[data-devam]");
      if (d) d.focus({ preventScroll: true });
    }
  }

  function devam() {
    if (!S) return;
    if (S.kcan <= 0) yenilgi(); else yeniSoru();
  }

  function iksirIc() {
    if (!S || K.iksir < 1 || S.kcan >= maxCan() || S.kcan <= 0) return;
    K.iksir--; yaz();
    var once = S.kcan;
    S.kcan = Math.min(maxCan(), S.kcan + IKSIR_CAN);
    hasarYaz("mc-kah", "+" + (S.kcan - once), "iyi");
    cal("iksir");
    canlar();
    var d = kok.querySelector(".mc-durum"); if (d) d.outerHTML = durumHtml();
  }

  function zafer() {
    var c = S.c, y = S.yanlis === 0 ? 3 : S.yanlis <= 2 ? 2 : 1;
    var xp = Math.round(c.xp * (1 + 0.5 * K.tur));
    var eskiY = K.yildiz[c.id] || 0;
    K.yildiz[c.id] = Math.max(eskiY, y);
    var iksirKazan = K.iksir < IKSIR_EN_COK;
    if (iksirKazan) K.iksir++;
    K.xp += xp;
    var atla = 0;
    while (K.xp >= gerekXp()) { K.xp -= gerekXp(); K.sv++; atla++; }
    if (!c.boss && S.i === K.acik) K.acik++;
    var bossNot = "";
    if (c.boss) { K.tur++; K.acik = CANAVAR.length - 1; bossNot = '<p class="mc-buyuk">🏆 Sayı Ormanı\'nı kurtardın!</p><p>Ama canavarlar daha güçlü dönecek: şimdi Güç ' + (K.tur + 1) + ' başlıyor, sorular zorlaşıyor.</p>'; }
    yaz();
    say("olay/macera/" + c.id, "Macera: " + c.ad);
    if (c.boss) say("olay/macera/kurtardi", "Macera: orman kurtarıldı");
    cal("zafer");
    yildizYagmuru(c.boss ? "🏆 Sayı Ormanı'nı kurtardın! Harikasın!" : (y === 3 ? "⭐ Hatasız zafer! " : "🎉 Zafer! ") + c.ni + " yendin!", c.boss || y === 3);
    var i = S.i; S = null;
    var sonraki = !c.boss && i + 1 < CANAVAR.length ? '<button type="button" class="btn birincil" data-dovus="' + (i + 1) + '">➡️ Sıradaki: ' + CANAVAR[i + 1].ad + '</button>' : "";
    kok.innerHTML = durumHtml() + '<div class="mc-sonuc">' +
      '<div class="mc-sonuc-ikon">🎉</div><p class="mc-buyuk">' + c.ni + ' yendin!</p>' + yildizHtml(y) +
      '<p>+' + xp + ' XP' + (iksirKazan ? ' · +1 🧪' : '') + (y === 3 ? ' · Hatasız zafer!' : ' · Hatasız yenersen ★★★') + '</p>' +
      (atla ? '<p class="mc-seviye">⬆️ Seviye ' + K.sv + '! Canın ' + maxCan() + ', gücün ' + guc() + ' oldu.</p>' : '') + bossNot +
      '<div class="mc-sonuc-dugme">' + sonraki + '<button type="button" class="btn" data-dovus="' + i + '">🔁 Tekrar savaş</button><button type="button" class="btn" data-harita>🗺 Haritaya dön</button></div></div>';
  }

  function yenilgi() {
    var i = S.i, c = S.c; S = null;
    cal("yenilgi");
    say("olay/macera/yenilgi", "Macera: yenilgi");
    kok.innerHTML = durumHtml() + '<div class="mc-sonuc">' +
      '<div class="mc-sonuc-ikon">😵</div><p class="mc-buyuk">Bu sefer ' + c.ad + ' kazandı.</p>' +
      '<p>Canın doldu, XP\'n duruyor. Açıklamaları oku, tekrar dene!' + (K.iksir ? ' Savaşta 🧪 iksir içmeyi unutma.' : '') + '</p>' +
      '<div class="mc-sonuc-dugme"><button type="button" class="btn birincil" data-dovus="' + i + '">🔁 Tekrar dene</button><button type="button" class="btn" data-harita>🗺 Haritaya dön</button></div></div>';
  }

  // ---- Olaylar ----
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || !kok.contains(b)) return;
    if (b.hasAttribute("data-kah")) { K.kah = b.getAttribute("data-kah"); yaz(); haritaCiz("Hoş geldin " + K.kah + "! İlk canavar mağaranın ağzında bekliyor."); return; }
    if (b.hasAttribute("data-dovus")) { savasBasla(+b.getAttribute("data-dovus")); kok.scrollIntoView({ block: "start", behavior: AZ_HAREKET ? "auto" : "smooth" }); return; }
    if (b.hasAttribute("data-cevap")) { cevapla(+b.getAttribute("data-cevap")); return; }
    if (b.hasAttribute("data-devam")) { devam(); return; }
    if (b.hasAttribute("data-iksir")) { iksirIc(); return; }
    if (b.hasAttribute("data-kac")) { haritaCiz("🏃 Kaçtın. Hazır olunca geri dön!"); return; }
    if (b.hasAttribute("data-harita")) { haritaCiz(); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); b.textContent = K.ses ? "🔊" : "🔇"; return; }
    if (b.hasAttribute("data-sifirla")) {
      if (confirm("Bütün ilerlemen (seviye, yıldızlar, iksirler) silinsin mi?")) {
        var ses0 = K.ses; try { localStorage.removeItem(KAYIT); } catch (er) {}
        K = oku(); K.ses = ses0; secimCiz();
      }
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!S || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target && e.target.tagName;
    if (t === "INPUT" || t === "TEXTAREA") return;
    var n = { "1": 0, "2": 1, "3": 2, a: 0, b: 1, c: 2, A: 0, B: 1, C: 2 }[e.key];
    if (n !== undefined && !S.kilit) { e.preventDefault(); cevapla(n); }
    else if (e.key === "Enter" && kok.querySelector("[data-devam]") && document.activeElement !== kok.querySelector("[data-devam]")) { e.preventDefault(); devam(); }
  });

  // Test için (sayfada görünmez): üreticiler
  window.KK_MACERA = { KONU: KONU, CANAVAR: CANAVAR };

  if (K.kah) haritaCiz(); else secimCiz();
})();
