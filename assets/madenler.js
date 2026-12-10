// ⛏️ Kuzey'in Madenleri (08.12.2026): strateji oyunu. Madenleri satın al, her el ürün üretsinler; ürünlerle 💎 elmas al; elmas madeni 3 elde 1 💎 verir.
// Hiçbir kutu oyununun kopyası değil: harita, kartlar, kurallar ve çizimler bizim. Resim/ses dosyası yok; harita SVG ile kodla çizilir.
// Oyuncular: 2–4; her koltuk insan (aynı cihazda sırayla) ya da bilgisayar (Kolay/Orta/Zor). Sunucu yok.
// Kayıt: kk-maden-v1 → { oyun (süren oyun), istat: { oyun, kazanma, enCok }, ayar: { kisi, koltuk, tur } }
(function () {
  "use strict";
  var KAYIT = "kk-maden-v1", kok = document.getElementById("mk");
  if (!kok) return;
  var URUN = ["odun", "tas", "tugla", "komur", "bakir"];
  var UAD = { odun: "Odun", tas: "Taş", tugla: "Tuğla", komur: "Kömür", bakir: "Bakır", elmas: "Elmas" };
  var RENKLER = ["#e5484d", "#3e8ed0", "#2f9e64", "#8e4ec6"], RENK_AD = ["Kırmızı", "Mavi", "Yeşil", "Mor"];
  var BOT_AD = ["Kunduz", "Kartal", "Tilki", "Baykuş"];
  // 10.12.2026 kullanıcı kararı: ürün madeni 3 farklı üründen alınır: birinden 3 (uc), ikisinden 2'şer (iki). Hiçbir maden kendi ürününü istemez.
  // Geliştirme: 2. seviye = kendi ürününden 4 + "iki" ürünlerinden 3'er; 3. seviye (Uzun) = kendi ürünü + üç bedel ürünü, 4'er.
  var MADEN = {
    odun: { ad: "Kereste Ormanı", uc: "tas", iki: ["tugla", "komur"] },
    tas: { ad: "Taş Ocağı", uc: "odun", iki: ["tugla", "komur"] },
    tugla: { ad: "Tuğla Ocağı", uc: "tas", iki: ["odun", "komur"] },
    komur: { ad: "Kömür Madeni", uc: "odun", iki: ["tas", "tugla"] },
    bakir: { ad: "Bakır Madeni", uc: "komur", iki: ["tas", "odun"] },
    elmas: { ad: "Elmas Madeni", bedel: { bakir: 3, tugla: 3, komur: 3, tas: 3 } }
  };
  URUN.forEach(function (t) { var M = MADEN[t], b = {}; b[M.uc] = 3; M.iki.forEach(function (k) { b[k] = 2; }); M.bedel = b; });
  // Oyun türü: maden fiyatları her türde aynı (10.12.2026); türler hedefte, elmas madeninin fiyatında ve Uzun'un 3. seviyesinde ayrılır
  var TURLER = {
    kisa: { ad: "Kısa", ikon: "⚡", hedef: 10, not: "ders arasına" },
    orta: { ad: "Orta", ikon: "⛰️", hedef: 15, not: "elmas madeni önemli" },
    uzun: { ad: "Uzun", ikon: "🏔️", hedef: 20, not: "madenler 3 seviye, elmas madeni pahalı", elmasMaden: { odun: 5, tas: 5, tugla: 5, komur: 5, bakir: 5 }, ust: 3, canta: 30 }
  };
  function bedel(t) { return (t === "elmas" && O && TURLER[O.tur].elmasMaden) || MADEN[t].bedel; }
  function ustSv() { return (O && TURLER[O.tur].ust) || 2; }
  function canta() { return (O && TURLER[O.tur].canta) || EL_SINIRI; }
  var YERLER = [
    ["elmas", 430, 105], ["elmas", 600, 88],
    ["odun", 90, 262], ["odun", 210, 305], ["odun", 115, 405], ["odun", 245, 450], ["odun", 100, 565],
    ["tas", 300, 222], ["tas", 760, 210], ["tas", 890, 238], ["tas", 362, 335], ["tas", 655, 300],
    ["tugla", 418, 455], ["tugla", 575, 418], ["tugla", 430, 585], ["tugla", 565, 560],
    ["komur", 700, 405], ["komur", 830, 362], ["komur", 935, 445], ["komur", 790, 500],
    ["bakir", 680, 575], ["bakir", 880, 585], ["bakir", 958, 325], ["bakir", 270, 575]
  ];
  // Elmas (10.12.2026 kullanıcı): 1 💎 = beş üründen birer tane; bir hamlede 2 💎 = beş üründen 3'er tane (her maden türü gerekir)
  var ELMAS_BEDEL = { odun: 1, tas: 1, tugla: 1, komur: 1, bakir: 1 }, ELMAS2_BEDEL = { odun: 3, tas: 3, tugla: 3, komur: 3, bakir: 3 }, ELMAS_EN_COK = 2;
  function elmasBedel(n) { return n === 2 ? ELMAS2_BEDEL : ELMAS_BEDEL; }
  var SURPRIZ_BEDEL = { komur: 1, bakir: 1 };
  var SURPRIZ = {
    bos: { ad: "Boş Kazı", ikon: "🕳️", y: "Kazdın ama bir şey çıkmadı. Bazen böyle olur!", adet: 6 },
    dondur: { ad: "Dondur", ikon: "❄️", y: "Bir rakip bir el hiçbir şey yapamaz, madenleri de üretmez.", adet: 3, hedef: true },
    ver: { ad: "Elmasını Ver", ikon: "🤲", y: "Bir rakibin 1 elmasını alırsın.", adet: 2, hedef: true },
    firtina: { ad: "Fırtına", ikon: "⛈️", y: "Bir rakibin bir madeni bir el üretmez.", adet: 3, hedef: true },
    kalkan: { ad: "Kalkan", ikon: "🛡️", y: "Sana gelen ilk cezayı durdurur. Elinde saklanır.", adet: 3 },
    bereket: { ad: "Bereket", ikon: "🍀", y: "Rastgele 3 ürün kazandın.", adet: 3 },
    elmas: { ad: "Elmas Damarı", ikon: "💎", y: "Kazarken bir elmas buldun: +1 💎", adet: 2 }
  };
  var EL_SINIRI = 15;

  // ---- Kayıt ----
  function oku() { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } }
  function yaz(k) { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }
  function say(yol, ad) { if (window.KK_SAY) window.KK_SAY(yol, ad); }
  function karistir(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---- Sesler (08.12.2026, kullanıcı: seçimde ufak ses, kuş sesleri) — dosya yok, Web Audio ile üretilir ----
  // Kayıt: kk-maden-v1 → ses: { efekt: true|false, kus: true|false }. Ses bağlamı ilk dokunuşta açılır (iPhone).
  var SES = (function () {
    var c = null, ana = null, kusZaman = null, ruzgar = null;
    function ayar() { var k = oku(); return k.ses || { efekt: true, kus: true }; }
    function ayarYaz(a) { var k = oku(); k.ses = a; yaz(k); }
    function ac() {
      if (!c) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; c = new AC(); ana = c.createGain(); ana.gain.value = 0.5; ana.connect(c.destination); try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} }
      if (c.state === "suspended") c.resume();
      return c;
    }
    function ton(f, f2, bas, sure, ses, tip, hedef) {
      var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + bas;
      o.type = tip || "sine"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(g); g.connect(hedef || ana); o.start(t); o.stop(t + sure + 0.05);
    }
    function gurultu(bas, sure, ses, frek) {
      var n = Math.floor(c.sampleRate * sure), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + bas;
      f.type = "bandpass"; f.frequency.value = frek; f.Q.value = 1.2; g.gain.value = ses;
      s.buffer = b; s.connect(f); f.connect(g); g.connect(ana); s.start(t);
    }
    var EFEKT = {
      tik: function () { ton(1400, 900, 0, 0.05, 0.12, "triangle"); },
      sec: function () { ton(660, 990, 0, 0.09, 0.14, "triangle"); },
      pazar: function () { ton(523, 0, 0, 0.12, 0.16, "triangle"); ton(784, 0, 0.09, 0.16, 0.16, "triangle"); },
      maden: function () { gurultu(0, 0.12, 0.5, 900); ton(180, 90, 0, 0.18, 0.25); ton(1320, 0, 0.06, 0.35, 0.08, "triangle"); gurultu(0.22, 0.1, 0.35, 1100); ton(1480, 0, 0.27, 0.3, 0.06, "triangle"); },
      gel: function () { [523, 659, 784].forEach(function (f, i) { ton(f, 0, i * 0.07, 0.18, 0.13, "triangle"); }); },
      elmas: function () { [1568, 2093, 2637, 3136].forEach(function (f, i) { ton(f, 0, i * 0.06, 0.4, 0.07); }); },
      kart: function () { gurultu(0, 0.25, 0.25, 2500); ton(440, 880, 0.05, 0.2, 0.08, "triangle"); },
      sira: function () { ton(880, 0, 0, 0.15, 0.08); ton(1175, 0, 0.1, 0.25, 0.08); },
      bitti: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { ton(f, 0, i * 0.13, 0.3, 0.14, "triangle"); }); }
    };
    function cal(ad) { if (!ayar().efekt || !ac()) return; try { EFEKT[ad](); } catch (e) {} }
    // Kuşlar: çok hafif rüzgâr + ara ara cıvıltı (cik cik, ıslık, hızlı ötüş), sağdan soldan
    function civilti() {
      if (document.hidden) return;
      var t0 = c.currentTime + Math.random() * 0.3, tur = Math.floor(Math.random() * 3), taban = 2500 + Math.random() * 1800;
      var n = tur === 0 ? 2 + Math.floor(Math.random() * 3) : tur === 1 ? 1 + Math.floor(Math.random() * 2) : 4 + Math.floor(Math.random() * 4);
      var pan = c.createStereoPanner ? c.createStereoPanner() : null, kg = c.createGain();
      kg.gain.value = 0.35; kg.connect(ana); if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; pan.connect(kg); }
      for (var k = 0; k < n; k++) {
        var o = c.createOscillator(), g = c.createGain(), b = t0 + k * (tur === 2 ? 0.07 : tur === 1 ? 0.5 : 0.16), d = tur === 1 ? 0.4 : tur === 2 ? 0.05 : 0.1;
        o.type = "sine";
        if (tur === 1) { o.frequency.setValueAtTime(taban * 0.8, b); o.frequency.linearRampToValueAtTime(taban * 1.25, b + d * 0.4); o.frequency.linearRampToValueAtTime(taban * 0.7, b + d); }
        else { o.frequency.setValueAtTime(taban * 1.3, b); o.frequency.exponentialRampToValueAtTime(taban * 0.75, b + d); }
        g.gain.setValueAtTime(0.0001, b); g.gain.exponentialRampToValueAtTime(0.09, b + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, b + d);
        o.connect(g); g.connect(pan || kg); o.start(b); o.stop(b + d + 0.05);
      }
    }
    function kusBasla() {
      if (kusZaman || !ayar().kus || !ac()) return;
      var n = Math.floor(c.sampleRate * 2), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), son = 0;
      for (var i = 0; i < n; i++) { son = (son + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = son * 3.5; }
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = b; s.loop = true; f.type = "lowpass"; f.frequency.value = 600; g.gain.value = 0.05;
      s.connect(f); f.connect(g); g.connect(ana); s.start(); ruzgar = s;
      civilti(); kusZaman = setInterval(function () { if (Math.random() < 0.45) civilti(); }, 1700);
    }
    function kusDur() { clearInterval(kusZaman); kusZaman = null; if (ruzgar) { try { ruzgar.stop(); } catch (e) {} ruzgar = null; } }
    document.addEventListener("visibilitychange", function () { if (!c) return; if (document.hidden) c.suspend(); else if (ayar().efekt || ayar().kus) c.resume(); });
    function dugmeler() { var a = ayar(); return '<button type="button" class="btn" data-ses-efekt aria-pressed="' + a.efekt + '">' + (a.efekt ? "🔊 Ses açık" : "🔇 Ses kapalı") + '</button> <button type="button" class="btn" data-ses-kus aria-pressed="' + a.kus + '">' + (a.kus ? "🐦 Kuşlar açık" : "🐦 Kuşlar kapalı") + "</button>"; }
    function degis(ne) { var a = ayar(); a[ne] = !a[ne]; ayarYaz(a); if (ne === "kus") { if (a.kus) kusBasla(); else kusDur(); } else if (a.efekt) cal("sec"); }
    return { cal: cal, kusBasla: kusBasla, kusDur: kusDur, dugmeler: dugmeler, degis: degis };
  })();

  // ---- Çizimler: ürün simgeleri (SVG sembolleri) ----
  var SEMBOL =
    '<symbol id="mk-odun" viewBox="0 0 40 40"><rect x="3" y="21" width="30" height="11" rx="5.5" fill="#9a5f2c"/><circle cx="32" cy="26.5" r="5.5" fill="#e6b47c" stroke="#9a5f2c" stroke-width="1.5"/><circle cx="32" cy="26.5" r="2.2" fill="none" stroke="#b9803f"/>' +
    '<rect x="7" y="9" width="28" height="11" rx="5.5" fill="#b06d33"/><circle cx="34" cy="14.5" r="5.5" fill="#f0c48e" stroke="#b06d33" stroke-width="1.5"/><circle cx="34" cy="14.5" r="2.2" fill="none" stroke="#c58d4c"/><path d="M11 13h14M8 25h16" stroke="#7d4a1f" stroke-width="1.2" stroke-linecap="round"/></symbol>' +
    '<symbol id="mk-tas" viewBox="0 0 40 40"><path d="M4 32 9 17 20 9l11 6 5 17z" fill="#9aa3ad" stroke="#5f6874" stroke-width="2" stroke-linejoin="round"/><path d="M9 17l9 4 2 11M20 9l-2 12 13-6" fill="none" stroke="#6f7884" stroke-width="1.4"/><path d="M12 15l6-4" stroke="#d3d9e0" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="mk-tugla" viewBox="0 0 40 40"><g stroke="#7f331a" stroke-width="1.5"><rect x="3" y="24" width="16" height="9" rx="1.5" fill="#c9583a"/><rect x="21" y="24" width="16" height="9" rx="1.5" fill="#d36a45"/><rect x="12" y="14" width="16" height="9" rx="1.5" fill="#bf4d30"/><rect x="16" y="4" width="13" height="9" rx="1.5" fill="#d36a45"/></g><path d="M6 27h8M24 27h9M15 17h9" stroke="#ec9a7a" stroke-width="1.4" stroke-linecap="round"/></symbol>' +
    '<symbol id="mk-komur" viewBox="0 0 40 40"><path d="M3 32 8 21l8-3 5 5 4-12 9 6 3 15z" fill="#262a31" stroke="#8a929c" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 22l4 2M25 13l3 5M30 20l3 3" stroke="#6b7480" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="28" r="1.6" fill="#8a929c"/></symbol>' +
    '<symbol id="mk-bakir" viewBox="0 0 40 40"><path d="M6 27c-2-9 4-17 14-18 10-1 15 6 14 14-1 8-8 11-16 10-6 0-11-2-12-6z" fill="#d9822b" stroke="#94501a" stroke-width="2"/><circle cx="15" cy="17" r="3" fill="#f6b46a"/><circle cx="25" cy="24" r="2.4" fill="#f6b46a"/><circle cx="12" cy="26" r="1.8" fill="#b4621f"/><path d="M22 13l5 1" stroke="#ffd6a3" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="mk-elmas" viewBox="0 0 40 40"><path d="M6 15l7-8h14l7 8-14 19z" fill="#5ad6f4" stroke="#1784a6" stroke-width="2" stroke-linejoin="round"/><path d="M6 15h28M13 7l3 8 4 19 4-19 3-8M16 15l4-8 4 8" fill="none" stroke="#1d9bc2" stroke-width="1.3"/><path d="M10 14l4-5" stroke="#d8f7ff" stroke-width="2" stroke-linecap="round"/></symbol>';
  function ik(t, cls) { return '<svg class="mk-ik ' + (cls || "") + '" viewBox="0 0 40 40" aria-hidden="true"><use href="#mk-' + t + '"/></svg>'; }
  function bedelYaz(b) {
    return '<span class="mk-bedel">' + Object.keys(b).map(function (t) { return '<span class="mk-cip" title="' + UAD[t] + '">' + ik(t) + "<b>" + b[t] + "</b></span>"; }).join("") + "</span>";
  }
  var KUZEY = '<svg class="mk-kuzey-svg" viewBox="0 0 44 52" aria-hidden="true"><ellipse cx="22" cy="31" rx="16" ry="19" fill="#1d2430" stroke="#c9d3e0" stroke-width="1.6"/><ellipse cx="22" cy="35" rx="10" ry="14" fill="#fff"/><circle cx="16" cy="18" r="3.2" fill="#fff"/><circle cx="28" cy="18" r="3.2" fill="#fff"/><circle cx="16.8" cy="18.5" r="1.6" fill="#1d2430"/><circle cx="27.2" cy="18.5" r="1.6" fill="#1d2430"/><path d="M18 23h8l-4 5z" fill="#f2a33a"/><rect x="9" y="27" width="26" height="4.5" rx="2" fill="#d64545"/><rect x="27" y="29" width="5" height="10" rx="2" fill="#d64545"/><path d="M12 9l10-6 10 6z" fill="#f2c94c" stroke="#b88a1e"/><circle cx="22" cy="7" r="2" fill="#fff8c4"/><ellipse cx="15" cy="50" rx="5" ry="2.2" fill="#f2a33a"/><ellipse cx="29" cy="50" rx="5" ry="2.2" fill="#f2a33a"/></svg>';

  // ---- Harita (sabit, tohumlu ağaçlar) ----
  function haritaZemin() {
    var t = 7, r = function () { t = (t * 9301 + 49297) % 233280; return t / 233280; };
    var h = '<defs><linearGradient id="mk-cayir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd27a"/><stop offset="1" stop-color="#6fae4e"/></linearGradient>' +
      '<linearGradient id="mk-gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc0ee"/><stop offset="1" stop-color="#d6eefb"/></linearGradient><linearGradient id="mk-dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7afba"/><stop offset="1" stop-color="#77808d"/></linearGradient>' +
      '<radialGradient id="mk-kil"><stop offset="0" stop-color="#d9a074"/><stop offset="1" stop-color="#d9a074" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="mk-tepe"><stop offset="0" stop-color="#5e8f3e"/><stop offset="1" stop-color="#5e8f3e" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1000" height="640" fill="url(#mk-cayir)"/><rect width="1000" height="235" fill="url(#mk-gok)"/>' +
      '<g fill="#fff" opacity=".85"><ellipse cx="150" cy="38" rx="46" ry="13"/><ellipse cx="185" cy="30" rx="30" ry="12"/><ellipse cx="770" cy="28" rx="52" ry="12"/><ellipse cx="805" cy="20" rx="28" ry="11"/></g>';
    // dağlar
    h += '<path d="M0 200 L70 90 L130 150 L210 40 L300 160 L360 70 L450 175 L520 30 L610 150 L680 60 L760 170 L840 55 L920 150 L1000 80 L1000 0 L0 0Z" fill="#c9d6e4"/>';
    h += '<path d="M0 240 L60 120 L120 190 L200 70 L290 200 L370 95 L440 205 L520 55 L620 190 L700 85 L770 205 L850 80 L930 185 L1000 110 L1000 250 Q500 290 0 240Z" fill="url(#mk-dag)"/>';
    [[200, 70], [370, 95], [520, 55], [700, 85], [850, 80]].forEach(function (p) {
      h += '<path d="M' + (p[0] - 24) + " " + (p[1] + 34) + " L" + p[0] + " " + p[1] + " L" + (p[0] + 24) + " " + (p[1] + 34) + " L" + (p[0] + 10) + " " + (p[1] + 28) + " L" + (p[0] - 4) + " " + (p[1] + 38) + 'Z" fill="#fff"/>';
    });
    // tepeler (kömür, bakır), kil
    h += '<ellipse cx="830" cy="460" rx="200" ry="150" fill="url(#mk-tepe)"/><ellipse cx="500" cy="500" rx="140" ry="130" fill="url(#mk-kil)"/>';
    // nehir
    h += '<path d="M515 200 C470 270 560 330 495 420 S525 560 500 640" fill="none" stroke="#3f97d6" stroke-width="30" stroke-linecap="round"/>' +
      '<path d="M515 200 C470 270 560 330 495 420 S525 560 500 640" fill="none" stroke="#7cc3f0" stroke-width="10" stroke-dasharray="18 26" stroke-linecap="round"/>';
    // köprü
    h += '<g transform="translate(497 358) rotate(-12)"><rect x="-34" y="-9" width="68" height="18" rx="3" fill="#a46a35" stroke="#6e4321" stroke-width="2"/><path d="M-26 -9v18M-12 -9v18M2 -9v18M16 -9v18" stroke="#6e4321" stroke-width="1.5"/></g>';
    // patika
    h += '<path d="M60 620 C200 520 330 420 470 370 M530 345 C640 320 760 330 990 300" fill="none" stroke="#d8c08a" stroke-width="7" stroke-dasharray="2 10" stroke-linecap="round" opacity=".9"/>';
    // orman: ağaçlar, maden yerlerinden uzak
    for (var i = 0; i < 70; i++) {
      var x = 20 + r() * 330, y = 230 + r() * 400, uzak = true;
      YERLER.forEach(function (p) { if (Math.hypot(p[1] - x, p[2] - y) < 52) uzak = false; });
      if (!uzak || Math.abs(x - 300 - (y - 230) * 0.2) < 10) continue;
      var s = 12 + r() * 9, g = ["#2f6b35", "#3d7f3f", "#2a5f30", "#46894a"][Math.floor(r() * 4)];
      h += '<g transform="translate(' + x.toFixed(0) + " " + y.toFixed(0) + ')"><rect x="-2" y="' + (s * 0.6).toFixed(0) + '" width="4" height="' + (s * 0.6).toFixed(0) + '" fill="#6b4423"/><path d="M0 ' + (-s).toFixed(0) + " L" + (s * 0.8).toFixed(0) + " " + (s * 0.7).toFixed(0) + " L" + (-s * 0.8).toFixed(0) + " " + (s * 0.7).toFixed(0) + 'Z" fill="' + g + '"/></g>';
    }
    // sağdaki kayalar ve çalılar
    for (var k = 0; k < 26; k++) {
      var x2 = 600 + r() * 390, y2 = 280 + r() * 350, uz = true;
      YERLER.forEach(function (p) { if (Math.hypot(p[1] - x2, p[2] - y2) < 50) uz = false; });
      if (!uz) continue;
      h += r() < 0.5 ? '<ellipse cx="' + x2.toFixed(0) + '" cy="' + y2.toFixed(0) + '" rx="9" ry="6" fill="#8e8f86"/>' : '<circle cx="' + x2.toFixed(0) + '" cy="' + y2.toFixed(0) + '" r="7" fill="#4f8a3a"/>';
    }
    return h;
  }
  var ZEMIN = null;

  // ---- Oyun durumu ----
  var O = null, bekle = null, secim = { pazar: [], yer: -1, kart: -1 }, perdeAcik = false;
  function yeniOyun(koltuklar, tur) {
    if (!TURLER[tur]) tur = "kisa";
    var hedef = TURLER[tur].hedef;
    var sd = [];
    Object.keys(SURPRIZ).forEach(function (k) { for (var a = 0; a < SURPRIZ[k].adet; a++) sd.push(k); });
    O = {
      v: 3, tur: tur, hedef: hedef, sira: 0, el: 1, son: false, bitti: false, gunluk: [],
      oyuncular: koltuklar.map(function (k, i) {
        return { ad: k.ad, renk: RENKLER[i], bot: k.bot || 0, u: { odun: 0, tas: 0, tugla: 0, komur: 0, bakir: 0 }, ek: 0, kalkan: 0, dondu: 0 };
      }),
      yerler: YERLER.map(function (y) { return { t: y[0], s: -1, sv: 1, f: 0 }; }),
      sdeste: karistir(sd)
    };
    // Başlangıçta kimsenin ürünü ve madeni yok (kullanıcı kararı)
    gunluk("⛏️ " + TURLER[tur].ad + " oyun başladı. Hedef: " + hedef + " 💎");
    var k = oku(); k.ayar = { kisi: koltuklar.length, koltuk: koltuklar, tur: tur }; yaz(k);
    say("olay/maden/basla-" + koltuklar.length, "Kuzey'in Madenleri başladı");
  }
  function elmas(p) { return p.ek; }
  function urunSay(p) { return URUN.reduce(function (a, t) { return a + p.u[t]; }, 0); }
  function yeter(p, b) { return Object.keys(b).every(function (t) { return p.u[t] >= b[t]; }); }
  function ode(p, b) { Object.keys(b).forEach(function (t) { p.u[t] -= b[t]; }); }
  function gelBedel(t, sv) {
    var M = MADEN[t], b = {};
    if ((sv || 1) >= 2) { b[t] = 4; b[M.uc] = 4; M.iki.forEach(function (k) { b[k] = 4; }); }
    else { b[t] = 4; M.iki.forEach(function (k) { b[k] = 3; }); }
    return b;
  }
  // Pazar (10.12.2026 kullanıcı): ya 3 farklı üründen birer tane ya da tek bir üründen 2 tane
  function pazarGecerli(l) { if (l.length === 2) return l[0] === l[1]; if (l.length === 3) return l[0] !== l[1] && l[1] !== l[2] && l[0] !== l[2]; return false; }
  function pazarDuzen(l) {
    if (pazarGecerli(l)) return l.slice();
    var o = []; l.forEach(function (t) { if (o.indexOf(t) < 0 && o.length < 3) o.push(t); });
    if (o.length === 1) return [o[0], o[0]];
    while (o.length < 3) { var x = rs(URUN); if (o.indexOf(x) < 0) o.push(x); }
    return o;
  }
  // Pazarda ürüne dokunma: tek seçili ürüne tekrar dokunmak 2 tane yapar; 2 tanelik ürüne dokunmak seçimi kaldırır
  function pazarDokun(l, t) {
    var cift = l.length === 2 && l[0] === l[1];
    if (cift) return l[0] === t ? [] : [l[0], t];
    var i = l.indexOf(t);
    if (i >= 0) return l.length === 1 ? [t, t] : l.filter(function (x) { return x !== t; });
    return l.length < 3 ? l.concat([t]) : [l[1], l[2], t];
  }
  function gunluk(m) { O.gunluk.unshift(m); if (O.gunluk.length > 40) O.gunluk.length = 40; }
  function kaydet() { var k = oku(); k.oyun = O && !O.bitti ? O : null; yaz(k); }
  function insanSayisi() { return O.oyuncular.filter(function (p) { return !p.bot; }).length; }
  function simdi() { return O.oyuncular[O.sira]; }

  // ---- Sıra akışı ----
  function turBasla() {
    var p = simdi();
    secim = { pazar: [], yer: -1, kart: -1 };
    O.oynadi = false;
    if (p.dondu) {
      p.dondu = 0;
      gunluk("❄️ " + p.ad + " dondu, bu eli geçti.");
      ciz(); kuzeyDe("❄️ <b>" + esc(p.ad) + "</b> bu el donmuş durumda. Sıra geçiyor.");
      bekle = setTimeout(turBitir, 1300);
      return;
    }
    // Üretim
    var kaz = {}, kazE = 0;
    O.yerler.forEach(function (y) {
      if (y.s !== O.sira) return;
      if (y.f) { y.f = 0; return; }
      if (y.t === "elmas") { y.k = (y.k || 0) + 1; if (y.k >= 3) { y.k = 0; p.ek += 1; kazE++; } } else { p.u[y.t] += y.sv; kaz[y.t] = (kaz[y.t] || 0) + y.sv; }
    });
    var uretim = Object.keys(kaz).map(function (t) { return kaz[t] + " " + UAD[t].toLowerCase(); }).concat(kazE ? [kazE + " 💎"] : []).join(", ");
    p.sonUretim = uretim;
    if (uretim) gunluk("⛏️ " + p.ad + " üretti: " + uretim);
    var atilan = { length: cantaBosalt(p) };
    if (elmas(p) >= O.hedef && !O.son) sonEl(p);
    kaydet();
    if (p.bot) { ciz(); kuzeyDe("🤖 <b>" + esc(p.ad) + "</b> düşünüyor…"); bekle = setTimeout(function () { botOyna(p); }, 900); return; }
    if (insanSayisi() > 1) { perdeAc(p, uretim, atilan.length); return; }
    ciz(); SES.cal("sira"); kuzeyDe(sirandaYazi(p, uretim, atilan.length));
  }
  function sirandaYazi(p, uretim, atilan) {
    return "Sıra sende" + (insanSayisi() > 1 ? ", <b>" + esc(p.ad) + "</b>" : "") + "! " + (uretim ? "Madenlerin üretti: <b>" + uretim + "</b>. " : "") +
      (atilan ? "Çantan doldu, " + atilan + " ürün bıraktın. " : "") + "Tek hamle seç: Pazar'dan 3 farklı ürün ya da aynı üründen 2, ya da haritadan maden, ya da Kuyumcu'dan elmas.";
  }
  function sonEl(p) { O.son = true; gunluk("🏁 " + p.ad + " " + O.hedef + " 💎'a ulaştı! Bu el son el."); }
  function hamleBitti(p, m) {
    gunluk(m);
    if (elmas(p) >= O.hedef && !O.son) sonEl(p);
    O.oynadi = true; // kayıttan dönüşte bu oyuncu aynı eli bir daha oynamasın
    secim = { pazar: [], yer: -1, kart: -1 };
    kaydet();
    ciz();
    bekle = setTimeout(turBitir, p.bot ? 1100 : 500);
  }
  function turBitir() {
    var n = O.oyuncular.length;
    O.sira = (O.sira + 1) % n;
    if (O.sira === 0) { O.el++; if (O.son) { bitir(); return; } }
    turBasla();
  }

  // ---- Hamleler (insan ve bilgisayar aynı işlevleri kullanır) ----
  function pazarAl(p, l) {
    l = pazarDuzen(l); l.forEach(function (t) { p.u[t]++; }); cantaBosalt(p); SES.cal("pazar");
    hamleBitti(p, "🛒 " + p.ad + " pazardan aldı: " + (l[0] === l[1] ? "2 " + UAD[l[0]].toLowerCase() : l.map(function (t) { return UAD[t].toLowerCase(); }).join(" + ")));
  }
  // Çanta sınırı her ürün gelişinde uygulanır (fazlası en çok olandan bırakılır)
  function cantaBosalt(p) {
    var atilan = 0;
    while (urunSay(p) > canta()) { var en = URUN.slice().sort(function (a, b) { return p.u[b] - p.u[a]; })[0]; p.u[en]--; atilan++; }
    if (atilan) gunluk("🎒 " + p.ad + " çantası doldu (en çok " + canta() + "), " + atilan + " ürün bıraktı.");
    return atilan;
  }
  function madenAl(p, j) {
    var y = O.yerler[j]; ode(p, bedel(y.t)); y.s = O.sira; SES.cal("maden");
    hamleBitti(p, (y.t === "elmas" ? "💎 " : "⛏️ ") + p.ad + " " + MADEN[y.t].ad + " satın aldı.");
  }
  function madenGel(p, j) { var y = O.yerler[j]; ode(p, gelBedel(y.t, y.sv)); y.sv++; SES.cal("gel"); hamleBitti(p, "⬆️ " + p.ad + " " + MADEN[y.t].ad + " geliştirdi (artık " + y.sv + " üretir)."); }
  function elmasAl(p, n) {
    ode(p, elmasBedel(n));
    p.ek += n; SES.cal("elmas");
    hamleBitti(p, "💎 " + p.ad + " " + n + " elmas aldı.");
  }
  function kacElmas(p) { return yeter(p, ELMAS2_BEDEL) ? 2 : yeter(p, ELMAS_BEDEL) ? 1 : 0; }
  function surprizCek(p, hedefSec) {
    ode(p, SURPRIZ_BEDEL); SES.cal("kart");
    if (!O.sdeste.length) { Object.keys(SURPRIZ).forEach(function (k) { for (var a = 0; a < SURPRIZ[k].adet; a++) O.sdeste.push(k); }); karistir(O.sdeste); }
    var k = O.sdeste.pop(), S = SURPRIZ[k];
    if (S.hedef) {
      var rakip = O.oyuncular.map(function (_, i) { return i; }).filter(function (i) { return i !== O.sira; });
      hedefSec(k, rakip, function (h) { surprizUygula(p, k, h); });
    } else surprizUygula(p, k, -1);
  }
  function surprizUygula(p, k, h) {
    var S = SURPRIZ[k], m = S.ikon + " " + p.ad + " sürpriz kart çekti: " + S.ad + ".";
    if (k === "kalkan") p.kalkan++;
    else if (k === "bereket") { var l = []; for (var i = 0; i < 3; i++) { var t = rs(URUN); p.u[t]++; l.push(UAD[t].toLowerCase()); } m += " (" + l.join(", ") + ")"; cantaBosalt(p); }
    else if (k === "elmas") p.ek++;
    else if (S.hedef) {
      var r = O.oyuncular[h];
      if (r.kalkan) { r.kalkan--; m += " Ama " + r.ad + " 🛡️ kalkanla korundu!"; }
      else if (k === "dondur") { r.dondu = 1; m += " " + r.ad + " bir el donacak."; }
      else if (k === "ver") {
        if (!r.ek) m += " " + r.ad + " oyuncusunun hiç elması yoktu, boşa gitti.";
        else { r.ek--; p.ek++; m += " " + r.ad + " 1 💎 verdi."; }
      } else if (k === "firtina") {
        var my = []; O.yerler.forEach(function (y, j) { if (y.s === h && !y.f) my.push(j); });
        if (!my.length) m += " " + r.ad + " madenleri zaten durmuştu.";
        else { var j = rs(my); O.yerler[j].f = 1; m += " " + r.ad + " oyuncusunun " + MADEN[O.yerler[j].t].ad + " bir el üretmeyecek."; }
      }
    }
    if (!p.bot) kartGoster(S, m);
    hamleBitti(p, m);
  }

  // ---- Bilgisayar (10.12.2026: yeni fiyatlara göre yeniden yazıldı; madenleri daha çok toplar) ----
  // Kolay/Orta/Zor bilgisayarın ne kadar iyi oynadığıdır. Hedef seçer (maden, elmas madeni ya da elmas), pazarda o hedefin eksiklerini alır.
  function uretimHizi(i) { var h = { odun: 0, tas: 0, tugla: 0, komur: 0, bakir: 0, elmas: 0 }; O.yerler.forEach(function (y) { if (y.s === i) h[y.t] += y.sv; }); return h; }
  function bosYer(t) { for (var j = 0; j < O.yerler.length; j++) if (O.yerler[j].t === t && O.yerler[j].s < 0) return j; return -1; }
  // Bir bedelin eksikleri: [[ürün, eksik], ...] çoktan aza
  function eksikler(p, b) { return Object.keys(b).map(function (t) { return [t, b[t] - p.u[t]]; }).filter(function (x) { return x[1] > 0; }).sort(function (a, c) { return c[1] - a[1]; }); }
  function topla(a, b) { var o = {}; [a, b].forEach(function (x) { if (x) Object.keys(x).forEach(function (t) { o[t] = (o[t] || 0) + x[t]; }); }); return o; }
  // Pazar seçimi: eksiklerden en çok işe yarayanı (3 farklı ya da 2 aynı)
  function pazarSec(p, eks, yedek) {
    var t1 = eks[0], fark = eks.length;
    if (t1 && t1[1] >= 2 && (fark === 1 || (fark === 2 && eks[1][1] === 1 && t1[1] >= 3))) return [t1[0], t1[0]];
    var l = eks.map(function (x) { return x[0]; });
    (yedek || []).forEach(function (t) { if (l.indexOf(t) < 0) l.push(t); });
    URUN.slice().sort(function (a, b) { return p.u[a] - p.u[b]; }).forEach(function (t) { if (l.indexOf(t) < 0) l.push(t); });
    return l.slice(0, 3);
  }
  function botOyna(p) {
    if (O.bitti || simdi() !== p) return;
    var z = p.bot, ben = O.sira, hiz = uretimHizi(ben), ust = ustSv();
    var madenSay = O.yerler.filter(function (y) { return y.s === ben; }).length;
    var tur = O.tur, elSon = tur === "uzun" ? 24 : tur === "orta" ? 18 : 14;
    var madenSon = tur === "uzun" ? 26 : tur === "orta" ? 20 : 16;     // bu elden sonra yeni maden için biriktirmez
    var madenSinir = z === 1 ? 4 : z === 2 ? 7 : 9;
    var kalan = O.hedef - elmas(p), n = kacElmas(p), dolu = urunSay(p) >= canta() - 3;
    var ELMAS_GIR = ELMAS_BEDEL;
    var sans = z === 1 ? 1 : z === 2 ? 0.5 : 0.2;   // kararlardaki rastgelelik (aynı oyuncular hep aynı oynamasın)
    // 1) Elmas madeni
    var be = bosYer("elmas");
    if (z > 1 && be >= 0 && yeter(p, bedel("elmas")) && O.el <= elSon && Math.random() < (z === 3 ? 0.9 : 0.5)) return madenAl(p, be);
    if (p.hm === undefined) p.hm = tur !== "kisa" && (z === 3 || (z === 2 && Math.random() < 0.4));   // Kısa oyunda elmas madeni için biriktirmek kaybettiriyor (denendi)
    var biriktir = p.hm && be >= 0 && O.el <= elSon && URUN.every(function (t) { return hiz[t]; });   // elmas madeni için ürün topluyor
    // 2) İki elmas: ürün birikince (2'li alım 9 ürün; boşa gitmesin diye çanta dolarken ya da sona yaklaşınca)
    var ikiAl = n === 2 && (dolu || kalan <= 2 || (Math.min.apply(null, URUN.map(function (t) { return hiz[t]; })) >= 2 && z > 1));
    if (ikiAl && (z > 1 || Math.random() < 0.6)) return elmasAl(p, 2);
    // 3) Büyüme: istenen maden (boş yeri olan türlerden üretimi en az olan; Orta/Zor önce elmas ürünleri)
    var istenen = URUN.filter(function (t) { return bosYer(t) >= 0; }).map(function (t) {
      return [t, hiz[t] - (z > 1 && ELMAS_GIR[t] ? 0.8 : 0) + Math.random() * sans];
    }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; });
    var eksikTur = istenen.length && hiz[istenen[0]] === 0;   // hiç üretmediği tür: elmas için beş ürün gerekir, geç de olsa alır
    var buyu = !biriktir && istenen.length && madenSay < madenSinir && ((O.el <= madenSon && kalan > 4) || eksikTur) && (z > 1 || Math.random() < 0.6);
    if (buyu) {
      // Orta/Zor istediği madeni alır; o yetmiyorsa hiç üretmediği bir türü (rastgele ilk yeten değil)
      var al = yeter(p, bedel(istenen[0])) ? istenen[0] : istenen.filter(function (t) { return yeter(p, bedel(t)) && (z === 1 || hiz[t] === 0); })[0];
      if (al) return madenAl(p, bosYer(al));
    }
    // 4) Geliştir (Orta/Zor; önce elmas ürünlerini veren madenler)
    if (z > 1 && Math.random() < (z === 3 ? 0.9 : 0.5)) {
      var gel = O.yerler.map(function (y, j) { return j; }).filter(function (j) { var y = O.yerler[j]; return y.s === ben && y.t !== "elmas" && y.sv < ust && yeter(p, gelBedel(y.t, y.sv)); })
        .sort(function (a, b) { return (ELMAS_GIR[O.yerler[b].t] || 0) - (ELMAS_GIR[O.yerler[a].t] || 0); });
      if (gel.length) return madenGel(p, gel[0]);
    }
    // 5) Tek elmas: büyürken her el elmas almaz (yoksa maden için hamle kalmaz); Kolay ara sıra unutur
    var tekAl = n >= 1 && ((!buyu && !biriktir) || dolu || (z === 1 ? Math.random() < 0.5 : Math.random() < 0.15));
    if (tekAl && (z > 1 || Math.random() < 0.75)) return elmasAl(p, 1);
    // 6) Sürpriz: önde giden rakibi yavaşlat
    var lider = -1, le = -1;
    O.oyuncular.forEach(function (r, i) { if (i !== ben && elmas(r) > le) { le = elmas(r); lider = i; } });
    if (z === 3 && le >= O.hedef - 3 && le >= elmas(p) && yeter(p, SURPRIZ_BEDEL) && Math.random() < 0.4) return surprizCek(p, function (k, l, f) { f(lider); });
    if (z < 3 && yeter(p, SURPRIZ_BEDEL) && p.u.komur + p.u.bakir >= 4 && Math.random() < 0.12) return surprizCek(p, function (k, l, f) { f(rs(l)); });
    // 7) Pazar: hedefin eksikleri
    var hedefB, gh;
    // geliştirilecek elmas ürünü madeni (en az üreten)
    function gelHedef() { var en = -1; O.yerler.forEach(function (y, j) { if (y.s === ben && ELMAS_GIR[y.t] && y.sv < ust && (en < 0 || hiz[y.t] < hiz[O.yerler[en].t])) en = j; }); return en; }
    if (biriktir) hedefB = bedel("elmas");
    else if (buyu) hedefB = bedel(istenen[0]);
    else if (z > 1 && (z === 3 || Math.random() < 0.5) && (gh = gelHedef()) >= 0) hedefB = gelBedel(O.yerler[gh].t, O.yerler[gh].sv);
    else hedefB = z > 1 && URUN.every(function (t) { return hiz[t] >= 2; }) ? ELMAS2_BEDEL : ELMAS_BEDEL;
    var eks = eksikler(p, hedefB);
    if (!eks.length) eks = eksikler(p, ELMAS2_BEDEL);
    if (z === 1 && Math.random() < 0.35) return pazarAl(p, [rs(URUN), rs(URUN), rs(URUN)]);
    pazarAl(p, pazarSec(p, eks, karistir(URUN.slice())));
  }

  // ---- Çizim ----
  function ciz() {
    if (!O) return;
    var p = simdi(), insanSira = !p.bot && !O.bitti && !perdeAcik;
    var h = '<div class="mk-ust">' + O.oyuncular.map(function (r, i) {
      var e = elmas(r);
      return '<div class="mk-oy' + (i === O.sira ? " sira" : "") + '" style="--r:' + r.renk + '"><div class="mk-oy-ad"><i></i>' + esc(r.ad) + (r.bot ? ' <small>🤖</small>' : "") + (r.kalkan ? ' <span title="Kalkan">🛡️' + (r.kalkan > 1 ? r.kalkan : "") + "</span>" : "") + (r.dondu ? " ❄️" : "") + "</div>" +
        '<div class="mk-oy-elmas">' + ik("elmas") + "<b>" + e + "</b><small>/" + O.hedef + '</small></div><div class="mk-cubuk"><span style="width:' + Math.min(100, e / O.hedef * 100) + '%"></span></div>' +
        '<div class="mk-oy-urun">' + URUN.map(function (t) { return '<span title="' + UAD[t] + '">' + ik(t) + r.u[t] + "</span>"; }).join("") + "</div></div>";
    }).join("") + "</div>";
    h += '<div class="mk-govde"><div class="mk-harita-kutu"><svg class="mk-harita" viewBox="0 0 1000 640" role="img" aria-label="Maden haritası">' + ZEMIN + O.yerler.map(function (y, j) {
      var X = YERLER[j][1], Y = YERLER[j][2], s = y.s >= 0 ? O.oyuncular[y.s] : null, R = y.t === "elmas" ? 40 : 32, sec = j === secim.yer;
      return '<g class="mk-yer' + (sec ? " sec" : "") + (y.s < 0 ? " bos" : "") + '" data-yer="' + j + '" transform="translate(' + X + " " + Y + ')" tabindex="0" role="button" aria-label="' + MADEN[y.t].ad + (s ? ", " + esc(s.ad) : ", boş") + '">' +
        (sec ? '<circle r="' + (R + 9) + '" fill="none" stroke="#fff" stroke-width="4" class="mk-nabiz"/>' : "") +
        '<circle r="' + R + '" fill="' + (s ? "#fffdf5" : "rgba(255,255,255,.72)") + '" stroke="' + (s ? s.renk : "#fff") + '" stroke-width="' + (s ? 6 : 3) + '"' + (s ? "" : ' stroke-dasharray="6 5"') + "/>" +
        '<use href="#mk-' + y.t + '" x="' + (-R * 0.62) + '" y="' + (-R * 0.7) + '" width="' + R * 1.24 + '" height="' + R * 1.24 + '"' + (s ? "" : ' opacity=".55"') + "/>" +
        (y.sv > 1 ? '<g transform="translate(' + (R * 0.62) + " " + (-R * 0.62) + ')"><circle r="11" fill="#f2c94c" stroke="#9c7a14" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="13" font-weight="700" fill="#5b4507">' + y.sv + '</text></g>' : "") +
        (y.t === "elmas" && y.s >= 0 ? '<g transform="translate(0 ' + (R + 14) + ')"><rect x="-26" y="-10" width="52" height="20" rx="10" fill="rgba(15,20,30,.75)"/>' + [0, 1, 2].map(function (n) { return '<circle cx="' + (n * 15 - 15) + '" cy="0" r="5" fill="' + (n < (y.k || 0) ? "#5ad6f4" : "none") + '" stroke="#5ad6f4" stroke-width="2"/>'; }).join("") + "</g>" : "") +
        (y.f ? '<text x="' + (-R * 0.7) + '" y="' + (-R * 0.4) + '" font-size="20">⛈️</text>' : "") +
        (s ? '<path d="M' + (R * 0.2) + " " + (R * 0.55) + "v" + (R * 0.62) + '" stroke="#5b3a1e" stroke-width="3"/><path d="M' + (R * 0.2) + " " + (R * 0.55) + "l" + (R * 0.62) + " 7 -" + (R * 0.62) + ' 7z" fill="' + s.renk + '"/>' : "") +
        "</g>";
    }).join("") + "</svg></div>";
    h += '<p class="mk-harita-ipucu">↔ Haritayı parmağınla kaydır</p>';
    // Yan panel
    h += '<div class="mk-yan">' + panel(p, insanSira) + "</div></div>";
    var ne = insanSira ? kacElmas(p) : 0;
    h += '<div class="mk-alt"><div class="mk-sant"><h3>💎 Kuyumcu <small>elmas al · sürpriz kart çek</small></h3><div class="mk-kartlar">' +
      '<div class="mk-kart mk-elmas-kart"><span class="mk-kart-sim">' + ik("elmas", "buyuk") + '</span>' +
      '<span class="mk-elmas-satir"><strong>1 Elmas</strong>' + bedelYaz(ELMAS_BEDEL) + '<button type="button" class="btn primary" data-elmas="1"' + (ne >= 1 ? "" : " disabled") + '>💎 1 al</button></span>' +
      '<span class="mk-elmas-satir"><strong>2 Elmas</strong>' + bedelYaz(ELMAS2_BEDEL) + '<button type="button" class="btn primary" data-elmas="2"' + (ne >= 2 ? "" : " disabled") + '>💎💎 2 al</button></span>' +
      '<small>Bir hamlede en çok ' + ELMAS_EN_COK + ' elmas</small></div>' +
      '<button type="button" class="mk-kart mk-surpriz' + (insanSira && yeter(p, SURPRIZ_BEDEL) ? " ok" : "") + '" data-surpriz' + (insanSira ? "" : " disabled") + '><span class="mk-kart-sim">❓</span><strong>Sürpriz Kart</strong><small>İyi de çıkabilir, boş da!</small>' + bedelYaz(SURPRIZ_BEDEL) + "</button></div></div>";
    h += '<div class="mk-gunluk"><h3>📜 Olanlar <small>' + O.el + '. el</small></h3><ol>' + O.gunluk.slice(0, 8).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ol></div></div>";
    oyunEl.innerHTML = h;
  }
  function panel(p, insanSira) {
    var h = '<div class="mk-kuzey">' + KUZEY + '<div class="mk-balon" aria-live="polite">' + (kuzeyMesaj || "") + "</div></div>";
    if (!insanSira) return h + benimElim(p);
    if (secim.yer >= 0) {
      var y = O.yerler[secim.yer], M = MADEN[y.t], s = y.s >= 0 ? O.oyuncular[y.s] : null;
      h += '<div class="mk-secim"><h3>' + ik(y.t) + " " + M.ad + "</h3>";
      h += "<p>" + (y.t === "elmas" ? "Her <b>3 elde 1 💎</b> üretir." + (y.s >= 0 ? " Şu an: " + (y.k || 0) + "/3." : "") : "Her el <b>" + y.sv + " " + UAD[y.t].toLowerCase() + "</b> üretir.") + (s ? " Sahibi: <b style=\"color:" + s.renk + '">' + esc(s.ad) + "</b>." : " Henüz kimsenin değil.") + "</p>";
      if (y.s < 0) h += "<p>Bedeli: " + bedelYaz(bedel(y.t)) + '</p><button type="button" class="btn primary" data-madenal' + (yeter(p, bedel(y.t)) ? "" : " disabled") + ">⛏️ Satın al</button>" + (yeter(p, bedel(y.t)) ? "" : '<p class="mk-not">Ürünün yetmiyor.</p>');
      else if (y.s === O.sira && y.sv < ustSv() && y.t !== "elmas") h += "<p>Geliştir, " + (y.sv + 1) + " üretsin: " + bedelYaz(gelBedel(y.t, y.sv)) + '</p><button type="button" class="btn primary" data-madengel' + (yeter(p, gelBedel(y.t, y.sv)) ? "" : " disabled") + ">⬆️ Geliştir</button>";
      h += ' <button type="button" class="btn" data-vazgec>Vazgeç</button></div>';
    } else {
      var sp = secim.pazar, iki = sp.length === 2 && sp[0] === sp[1];
      h += '<div class="mk-secim mk-pazar"><h3>🛒 Pazar <small>3 farklı ürün ya da aynı üründen 2</small></h3><div class="mk-pazar-l">' + URUN.map(function (t) {
        var n = sp.filter(function (x) { return x === t; }).length;
        return '<button type="button" class="mk-pz' + (n ? " sec" : "") + '" data-pazar="' + t + '">' + ik(t) + "<span>" + UAD[t] + "</span>" + (n ? "<b>×" + n + "</b>" : "") + "</button>";
      }).join("") + '</div><button type="button" class="btn primary" data-pazaral' + (pazarGecerli(sp) ? "" : " disabled") + ">Al" + (sp.length ? " (" + (iki ? "2 " + UAD[sp[0]] : sp.map(function (t) { return UAD[t]; }).join(" + ")) + ")" : "") + "</button>" + (sp.length ? ' <button type="button" class="btn" data-vazgec>Temizle</button>' : "") +
        '<p class="mk-not">' + (sp.length === 1 ? "Aynı ürüne bir daha dokunursan 2 tane alırsın; başka ürünler seçersen 3 farklı ürün." : sp.length === 2 && !iki ? "Bir ürün daha seç (3 farklı ürün)." : "Ya da haritadan bir madene dokun, Kuyumcu'dan elmas al.") + "</p></div>";
    }
    return h + benimElim(p);
  }
  function benimElim(p) {
    return '<div class="mk-elim"><h3 style="color:' + p.renk + '">' + esc(p.ad) + (p.bot ? " 🤖" : "") + ' <small>çanta ' + urunSay(p) + "/" + canta() + '</small></h3><div class="mk-elim-u">' + URUN.map(function (t) { return '<span>' + ik(t, "b") + "<b>" + p.u[t] + "</b><small>" + UAD[t] + "</small></span>"; }).join("") + "</div>" + "</div>";
  }
  var kuzeyMesaj = "";
  function kuzeyDe(m) { kuzeyMesaj = m; var b = oyunEl.querySelector(".mk-balon"); if (b) b.innerHTML = m; }
  function kartGoster(S, m) {
    var d = document.createElement("div");
    d.className = "mk-perde mk-kartgoster";
    d.innerHTML = '<div class="mk-perde-ic"><div class="mk-buyuk-kart"><span>' + S.ikon + "</span><strong>" + S.ad + "</strong><p>" + S.y + "</p></div><p>" + esc(m) + '</p><button type="button" class="btn primary">Tamam</button></div>';
    kok.appendChild(d);
    d.querySelector("button").onclick = function () { d.remove(); };
    setTimeout(function () { if (d.parentNode) d.remove(); }, 4500);
  }
  function hedefSor(k, liste, sonra) {
    var S = SURPRIZ[k], d = document.createElement("div");
    d.className = "mk-perde";
    d.innerHTML = '<div class="mk-perde-ic"><div class="mk-buyuk-kart"><span>' + S.ikon + "</span><strong>" + S.ad + "</strong><p>" + S.y + "</p></div><p>Kime?</p><div class=\"mk-hedefler\">" +
      liste.map(function (i) { var r = O.oyuncular[i]; return '<button type="button" class="btn" data-h="' + i + '" style="border-color:' + r.renk + ";color:" + r.renk + '">' + esc(r.ad) + " · " + elmas(r) + " 💎" + (r.kalkan ? " 🛡️" : "") + "</button>"; }).join("") + "</div></div>";
    kok.appendChild(d);
    d.addEventListener("click", function (e) { var b = e.target.closest("[data-h]"); if (b) { d.remove(); sonra(+b.getAttribute("data-h")); } });
  }
  function perdeAc(p, uretim, atilan) {
    perdeAcik = true; ciz();
    var d = document.createElement("div");
    d.className = "mk-perde mk-sira-perde";
    d.innerHTML = '<div class="mk-perde-ic" style="border-top:8px solid ' + p.renk + '">' + KUZEY + "<h2>Sıra <span style=\"color:" + p.renk + '">' + esc(p.ad) + "</span>'de</h2><p>Cihazı " + esc(p.ad) + " alsın. Öbürleri bakmasın! 🙈</p>" + '<button type="button" class="btn primary">Hazırım</button></div>';
    kok.appendChild(d);
    d.querySelector("button").onclick = function () { d.remove(); perdeAcik = false; ciz(); kuzeyDe(sirandaYazi(p, uretim, atilan)); };
  }

  function bitir() {
    O.bitti = true; clearTimeout(bekle); SES.cal("bitti");
    var sira = O.oyuncular.map(function (p, i) { return { p: p, i: i, e: elmas(p) }; }).sort(function (a, b) { return b.e - a.e || urunSay(b.p) - urunSay(a.p); });
    var kazanan = sira[0].p, insanKazandi = !kazanan.bot, k = oku();
    k.istat = k.istat || { oyun: 0, kazanma: 0, enCok: 0 };
    if (insanSayisi()) { k.istat.oyun++; if (insanKazandi) k.istat.kazanma++; }
    O.oyuncular.forEach(function (p) { if (!p.bot) k.istat.enCok = Math.max(k.istat.enCok, elmas(p)); });
    k.oyun = null; yaz(k);
    say("olay/maden/bitti-" + (insanKazandi ? "kazandi" : "kaybetti"), "Kuzey'in Madenleri bitti");
    ciz();
    var d = document.createElement("div");
    d.className = "mk-perde";
    d.innerHTML = '<div class="mk-perde-ic mk-son">' + KUZEY + "<h2>🏆 " + esc(kazanan.ad) + " kazandı!</h2><ol>" + sira.map(function (x, n) {
      return '<li style="color:' + x.p.renk + '"><b>' + (["🥇", "🥈", "🥉", "4."][n]) + " " + esc(x.p.ad) + "</b> " + x.e + " 💎</li>";
    }).join("") + "</ol><p>" + (insanSayisi() === 1 ? (insanKazandi ? "Harika strateji! 🎉" : "Bu sefer olmadı. Madenlerini erken kur, sonra elmasa git!") : "Tebrikler! 🎉") + "</p>" +
      '<p class="mk-not">Oyunların: ' + k.istat.oyun + " · Kazandığın: " + k.istat.kazanma + " · En çok: " + k.istat.enCok + ' 💎</p><button type="button" class="btn primary" data-tekrar>🔁 Tekrar oyna</button> <button type="button" class="btn" data-giris>Ayarlar</button></div>';
    kok.appendChild(d);
      }

  // ---- Giriş ekranı ----
  function giris() {
    clearTimeout(bekle); O = null;
    var k = oku();
    if (k.oyun && k.oyun.v !== 3) { k.oyun = null; yaz(k); }
    var a = k.ayar || { koltuk: [{ ad: "Kuzey" }, { ad: "Kartal", bot: 2 }, { ad: "Tilki", bot: 2 }] };
    a.koltuk.forEach(function (c) { if (c.ad === "Madenci") c.ad = "Kuzey"; });
    if (!TURLER[a.tur]) a.tur = "kisa";
    var kol = a.koltuk.slice();
    function satir(c, i) {
      return '<div class="mk-koltuk" style="--r:' + RENKLER[i] + '"><i></i><input type="text" maxlength="12" value="' + esc(c.ad) + '" data-ad="' + i + '" aria-label="' + RENK_AD[i] + ' oyuncunun adı">' +
        '<select data-tip="' + i + '" aria-label="' + RENK_AD[i] + ' oyuncu"><option value="0"' + (!c.bot ? " selected" : "") + '>👤 İnsan</option><option value="1"' + (c.bot === 1 ? " selected" : "") + '>🤖 Kolay</option><option value="2"' + (c.bot === 2 ? " selected" : "") + '>🤖 Orta</option><option value="3"' + (c.bot === 3 ? " selected" : "") + ">🤖 Zor</option></select>" +
        (i > 1 ? '<button type="button" class="btn" data-sil="' + i + '" aria-label="Oyuncuyu çıkar">✕</button>' : "<span></span>") + "</div>";
    }
    function ciz2() {
      var st = k.istat;
      kok.innerHTML = '<div class="mk-giris"><div class="mk-giris-sahne"><svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + ZEMIN + "</svg>" +
        '<div class="mk-giris-baslik">' + KUZEY + "<div><h2>Kuzey'in Madenleri</h2><p>Madenleri al, ürettir, elmas al. <b>" + TURLER[a.tur].hedef + " 💎</b> toplayan kazanır!</p></div></div></div>" +
        (k.oyun ? '<button type="button" class="btn primary mk-devam" data-devam>▶ Kaldığın oyuna devam et</button>' : "") +
        '<h3>Oyuncular <small>2–4 kişi · 👤 insanlar aynı cihazda sırayla oynar</small></h3><div class="mk-koltuklar">' + kol.map(satir).join("") + "</div>" +
        (kol.length < 4 ? '<button type="button" class="btn" data-ekle>+ Oyuncu ekle</button>' : "") +
        '<h3>Oyun türü</h3><div class="mk-hedef mk-tur">' + Object.keys(TURLER).map(function (n) { var T = TURLER[n]; return '<button type="button" class="btn' + (a.tur === n ? " primary" : "") + '" data-tur="' + n + '">' + T.ikon + " " + T.ad + " · " + T.hedef + " 💎<small>" + T.not + "</small></button>"; }).join("") + "</div>" +
        '<p><button type="button" class="btn primary mk-basla" data-basla>⛏️ Oyunu başlat</button> <button type="button" class="btn" data-kural>📖 Nasıl oynanır?</button></p>' +
        (st && st.oyun ? '<p class="mk-not">Oyunların: ' + st.oyun + " · Kazandığın: " + st.kazanma + " · En çok: " + st.enCok + " 💎</p>" : "") + "</div>";
    }
    ciz2();
    kok.onclick = function (e) {
      var t = e.target;
      if (t.closest("button")) { SES.cal(t.closest("[data-tur]") ? "sec" : "tik"); SES.kusBasla(); }
      if (t.closest("[data-ekle]") && kol.length < 4) { kol.push({ ad: BOT_AD[kol.length], bot: 2 }); a.koltuk = kol; ciz2(); }
      else if (t.closest("[data-sil]")) { kol.splice(+t.closest("[data-sil]").getAttribute("data-sil"), 1); a.koltuk = kol; ciz2(); }
      else if (t.closest("[data-tur]")) { a.tur = t.closest("[data-tur]").getAttribute("data-tur"); ciz2(); }
      else if (t.closest("[data-kural]")) kurallar();
      else if (t.closest("[data-devam]")) { O = k.oyun; oyunKur(); }
      else if (t.closest("[data-basla]")) {
        kol.forEach(function (c, i) { if (!String(c.ad).trim()) c.ad = c.bot ? BOT_AD[i] : "Oyuncu " + (i + 1); });
        yeniOyun(kol.map(function (c) { return { ad: String(c.ad).trim(), bot: c.bot || 0 }; }), a.tur);
        oyunKur();
      }
    };
    kok.oninput = function (e) { var i = e.target.getAttribute("data-ad"); if (i !== null) kol[+i].ad = e.target.value; };
    kok.onchange = function (e) { var i = e.target.getAttribute("data-tip"); if (i !== null) { kol[+i].bot = +e.target.value; if (kol[+i].bot && kol[+i].ad === "Kuzey") kol[+i].ad = BOT_AD[+i]; ciz2(); } };
  }
  function kurallar() {
    var d = document.createElement("div");
    d.className = "mk-perde";
    d.innerHTML = '<div class="mk-perde-ic mk-kural">' + KUZEY + "<h2>📖 Nasıl oynanır?</h2><ol>" +
      "<li><b>Amaç:</b> Hedefteki kadar 💎 elmas toplamak. Biri hedefe ulaşınca el tamamlanır, en çok 💎'ı olan kazanır.</li>" +
      "<li><b>Oyun türü:</b> Madenlerin fiyatı her türde aynıdır. ⚡ Kısa oyunda hedef " + TURLER.kisa.hedef + " 💎, ⛰️ Orta oyunda " + TURLER.orta.hedef + " 💎. 🏔️ Uzun oyunda hedef " + TURLER.uzun.hedef + " 💎, madenler 3. seviyeye kadar geliştirilir, elmas madeni her üründen 5'er tane ister, çanta 30 ürün alır.</li>" +
      "<li><b>Üretim:</b> Sıran gelince her madenin kendiliğinden ürün verir: " + ik("odun") + " orman, " + ik("tas") + " taş ocağı, " + ik("tugla") + " tuğla ocağı, " + ik("komur") + " kömür, " + ik("bakir") + " bakır.</li>" +
      "<li><b>Sıranda tek hamle yap:</b> 🛒 Pazar'dan 3 farklı üründen birer tane ya da tek bir üründen 2 tane al · ⛏️ boş bir madeni satın al · ⬆️ madenini geliştir · 💎 Kuyumcu'dan elmas al · ❓ sürpriz kart çek.</li>" +
      "<li><b>Maden fiyatı:</b> Her ürün madeni 3 farklı ürün ister: birinden 3, ikisinden 2'şer tane (fiyatı haritada madene dokununca görürsün). Elmas madeni pahalıdır ama her 3 elde 1 💎 verir.</li>" +
      "<li><b>Geliştirme:</b> 2. seviye (her el 2 ürün): madenin kendi ürününden 4, iki üründen 3'er tane. 3. seviye (yalnız Uzun oyunda, her el 3 ürün): 4 farklı üründen 4'er tane.</li>" +
      "<li><b>Elmas:</b> 1 💎 = beş üründen birer tane (odun, taş, tuğla, kömür, bakır). Bir hamlede 2 💎 = beş üründen 3'er tane.</li>" +
      "<li><b>Bir elde tek hamle:</b> Ürün aldıysan o el maden alamazsın, maden aldıysan ürün alamazsın. Planını buna göre yap!</li>" +
      "<li><b>Başlangıç:</b> Kimsenin ürünü ve madeni yok. İlk elde Pazar'dan ürün al, sonra ilk madenini kur.</li>" +
      "<li><b>Sürpriz kartlar</b> boş çıkabilir, ya da: ❄️ bir rakibi dondur, 🤲 rakibin bir elmasını al, ⛈️ rakibin madenini durdur, 🛡️ kalkan, 🍀 bereket, 💎 elmas damarı.</li>" +
      "<li><b>Çanta:</b> En çok " + EL_SINIRI + " ürün (Uzun oyunda 30) taşıyabilirsin, fazlası bırakılır. Ürünleri biriktirme, kullan!</li>" +
      "<li><b>İpucu:</b> Elmas için beş ürünün hepsi gerekir: her türden maden kurmaya çalış! Ürünün birikirse 2 elmas al, çantan taşmasın.</li></ol>" +
      '<button type="button" class="btn primary">Anladım</button></div>';
    kok.appendChild(d);
    d.querySelector("button").onclick = function () { d.remove(); };
  }

  // ---- Oyun ekranı ve dokunmalar ----
  var oyunEl;
  function oyunKur() {
    kok.innerHTML = '<div class="mk-oyun"></div><p class="mk-alt-dugme"><button type="button" class="btn" data-kural>📖 Kurallar</button> <button type="button" class="btn" data-cik>⏹ Oyundan çık</button> <span class="mk-ses">' + SES.dugmeler() + "</span></p>";
    oyunEl = kok.querySelector(".mk-oyun");
    kok.oninput = kok.onchange = null;
    kok.onclick = function (e) {
      var t = e.target;
      SES.kusBasla();
      if (t.closest("[data-ses-efekt]")) { SES.degis("efekt"); sesYenile(); return; }
      if (t.closest("[data-ses-kus]")) { SES.degis("kus"); sesYenile(); return; }
      if (t.closest("button,[data-yer]") && !t.closest("[data-pazaral],[data-madenal],[data-madengel],[data-elmas],[data-surpriz]")) SES.cal(t.closest("[data-yer],[data-pazar]") ? "sec" : "tik");
      if (t.closest("[data-kural]")) return kurallar();
      if (t.closest("[data-cik]")) { if (confirm("Oyundan çıkılsın mı? Oyun kaydedildi, sonra devam edebilirsin.")) { kaydet(); clearTimeout(bekle); perdeAcik = false; giris(); } return; }
      if (t.closest("[data-tekrar]")) { var k = oku(); yeniOyun(k.ayar.koltuk, k.ayar.tur); document.querySelectorAll(".mk-perde").forEach(function (x) { x.remove(); }); oyunKur(); return; }
      if (t.closest("[data-giris]")) { document.querySelectorAll(".mk-perde").forEach(function (x) { x.remove(); }); giris(); return; }
      if (!O || O.bitti || perdeAcik) return;
      var p = simdi();
      if (p.bot) return;
      var yer = t.closest("[data-yer]"), pz = t.closest("[data-pazar]"), el = t.closest("[data-elmas]");
      if (yer) { secim = { pazar: [], yer: +yer.getAttribute("data-yer"), kart: -1 }; ciz(); return; }
      if (el) { var n2 = +el.getAttribute("data-elmas"); if (kacElmas(p) >= n2) elmasAl(p, n2); return; }
      if (pz) { secim.pazar = pazarDokun(secim.pazar, pz.getAttribute("data-pazar")); ciz(); return; }
      if (t.closest("[data-vazgec]")) { secim = { pazar: [], yer: -1, kart: -1 }; ciz(); return; }
      if (t.closest("[data-pazaral]") && pazarGecerli(secim.pazar)) return pazarAl(p, secim.pazar);
      if (t.closest("[data-madenal]")) { var y = O.yerler[secim.yer]; if (y.s < 0 && yeter(p, bedel(y.t))) madenAl(p, secim.yer); return; }
      if (t.closest("[data-madengel]")) { var y2 = O.yerler[secim.yer]; if (y2.s === O.sira && y2.t !== "elmas" && y2.sv < ustSv() && yeter(p, gelBedel(y2.t, y2.sv))) madenGel(p, secim.yer); return; }
      if (t.closest("[data-surpriz]")) { if (yeter(p, SURPRIZ_BEDEL)) surprizCek(p, hedefSor); else kuzeyDe("Sürpriz kart için 1 kömür ve 1 bakır gerekiyor."); return; }
    };
    kok.onkeydown = function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-yer]")) { e.preventDefault(); e.target.closest("[data-yer]").dispatchEvent(new MouseEvent("click", { bubbles: true })); } };
    // Kaldığı yerden: sıra bilgisayardaysa oynasın
    perdeAcik = false;
    turBasla2();
  }
  function sesYenile() { var x = kok.querySelector(".mk-ses"); if (x) x.innerHTML = SES.dugmeler(); }
  function turBasla2() {
    // Kaydedilmiş oyuna dönüşte üretimi tekrar yapmadan sırayı sürdür
    if (O.devam && O.oynadi) { turBitir(); return; }
    if (O.devam) { var p = simdi(); ciz(); if (p.bot) bekle = setTimeout(function () { botOyna(p); }, 700); else if (insanSayisi() > 1) perdeAc(p, "", 0); else kuzeyDe(sirandaYazi(p, "", 0)); return; }
    O.devam = true;
    turBasla();
  }

  // ---- Stil ----
  var st = document.createElement("style");
  st.textContent =
    ".mk-gizli{position:absolute;width:0;height:0;overflow:hidden}.mk-ik{width:1.25em;height:1.25em;vertical-align:-.3em}.mk-ik.b{width:30px;height:30px}" +
    ".mk-bedel{display:inline-flex;flex-wrap:wrap;gap:3px;vertical-align:middle}.mk-cip{display:inline-flex;align-items:center;gap:1px;background:rgba(0,0,0,.06);border-radius:8px;padding:1px 5px 1px 2px;font-size:.85rem}" +
    ".mk-giris-sahne{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:1000/400}.mk-giris-sahne>svg{position:absolute;inset:0;width:100%;height:auto;transform:translateY(-12%)}" +
    ".mk-giris-baslik{position:absolute;left:4%;bottom:8%;right:4%;display:flex;gap:14px;align-items:flex-end;background:rgba(15,20,30,.72);color:#fff;padding:14px 18px;border-radius:14px}.mk-giris-baslik h2{margin:0;font-family:var(--serif);font-size:clamp(1.3rem,4vw,2rem)}.mk-giris-baslik p{margin:4px 0 0;color:#e8edf3}" +
    "@media(max-width:640px){.mk-giris-sahne{aspect-ratio:auto;min-height:210px}.mk-giris-sahne>svg{transform:none;width:100%;height:100%}.mk-giris-baslik{padding:10px 12px;gap:10px}.mk-giris-baslik p{font-size:.88rem}}.mk-kuzey-svg{width:48px;height:56px;flex:0 0 48px}.mk-giris h3{margin:20px 0 8px}.mk-giris h3 small{font-weight:400;color:var(--muted);font-size:.8rem}.mk-devam{margin-top:14px}" +
    ".mk-koltuklar{display:grid;gap:8px;margin-bottom:8px}.mk-koltuk{display:grid;grid-template-columns:14px 1fr auto 40px;gap:8px;align-items:center}.mk-koltuk i{width:14px;height:14px;border-radius:50%;background:var(--r)}" +
    ".mk-koltuk input,.mk-koltuk select{padding:9px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg);color:var(--text);font:inherit;min-width:0}.mk-tur{margin-bottom:16px}.mk-tur .btn{min-width:190px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left}.mk-tur small{font-weight:400;font-size:.78rem;opacity:.8}.mk-hedef{display:flex;gap:8px;flex-wrap:wrap}.mk-basla{font-size:1.05rem;padding:11px 20px}" +
    ".mk-ust{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:8px;margin-bottom:10px}.mk-oy{border:2px solid var(--border);border-radius:12px;padding:8px 10px;background:var(--surface)}.mk-oy.sira{border-color:var(--r);box-shadow:0 0 0 3px color-mix(in srgb,var(--r) 25%,transparent)}" +
    ".mk-oy-ad{font-weight:700;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden}.mk-oy-ad i{width:11px;height:11px;border-radius:50%;background:var(--r);flex:0 0 11px}.mk-oy-elmas{font-size:1.25rem;display:flex;align-items:center;gap:4px;margin-top:2px}.mk-oy-elmas small{color:var(--muted);font-size:.8rem}" +
    ".mk-cubuk{height:5px;background:var(--surface-2);border-radius:9px;overflow:hidden;margin:3px 0 5px}.mk-cubuk span{display:block;height:100%;background:linear-gradient(90deg,#5ad6f4,#1784a6)}.mk-oy-urun{display:flex;gap:6px;font-size:.82rem;flex-wrap:wrap}.mk-oy-urun span{display:inline-flex;align-items:center}" +
    ".mk-govde{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(250px,1fr);gap:12px}@media (max-width:820px){.mk-govde{grid-template-columns:1fr}}" +
    ".mk-harita-kutu{border-radius:14px;overflow:hidden;box-shadow:var(--shadow);line-height:0}.mk-harita{width:100%;height:auto;display:block}.mk-yer{cursor:pointer;transition:transform .15s}.mk-yer:hover>circle:not(.mk-nabiz),.mk-yer:focus>circle:not(.mk-nabiz){stroke-width:7}.mk-yer:focus{outline:none}" +
    "@media (max-width:640px){.mk-harita-kutu{overflow-x:auto;-webkit-overflow-scrolling:touch}.mk-harita{width:660px;max-width:none}.mk-oy{padding:6px 8px}.mk-oy-elmas{font-size:1.05rem}.mk-oy-urun{gap:3px;font-size:.75rem}.mk-harita-ipucu{display:block!important}}" +
    ".mk-harita-ipucu{display:none;font-size:.78rem;color:var(--muted);text-align:center;margin:4px 0 0;line-height:1.3}" +
    ".mk-nabiz{animation:mk-nabiz 1.2s infinite}@keyframes mk-nabiz{50%{opacity:.25}}" +
    ".mk-yan{display:flex;flex-direction:column;gap:10px}.mk-kuzey{display:flex;gap:8px;align-items:flex-end}.mk-balon{background:var(--accent-soft);border-radius:14px 14px 14px 4px;padding:10px 12px;font-size:.92rem;line-height:1.4;flex:1}" +
    ".mk-secim,.mk-elim{border:1px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface)}.mk-secim h3,.mk-elim h3,.mk-sant h3,.mk-gunluk h3{margin:0 0 6px;font-size:1rem}.mk-secim h3 small,.mk-elim h3 small,.mk-sant h3 small,.mk-gunluk h3 small{font-weight:400;color:var(--muted);font-size:.78rem}.mk-secim p{margin:6px 0}" +
    ".mk-pazar-l{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:8px}.mk-pz{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;font-size:.72rem;cursor:pointer}.mk-pz .mk-ik{width:30px;height:30px}.mk-pz.sec{border-color:var(--accent);background:var(--accent-soft)}.mk-pz b{position:absolute;top:2px;right:4px;font-size:.8rem;color:var(--accent)}" +
    ".mk-not{color:var(--muted);font-size:.82rem;margin:6px 0 0}.mk-elim-u{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center}.mk-elim-u span{display:flex;flex-direction:column;align-items:center;font-size:.72rem;color:var(--muted)}.mk-elim-u b{font-size:1.05rem;color:var(--text)}.mk-elim-k{margin-top:6px;font-size:1.3rem;letter-spacing:2px}" +
    ".mk-alt{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(250px,1fr);gap:12px;margin-top:12px}@media (max-width:820px){.mk-alt{grid-template-columns:1fr}}" +
    ".mk-kartlar{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}.mk-kart{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px 10px;border-radius:12px;border:2px solid transparent;color:#2a2116;font:inherit;cursor:pointer;background:linear-gradient(160deg,#fff7e6,#f3dfb8);box-shadow:0 2px 6px rgba(0,0,0,.15);text-align:center}" +
    ".mk-kart.t2{background:linear-gradient(160deg,#eef6ff,#c9ddf5)}.mk-kart.t3{background:linear-gradient(160deg,#f3ecff,#d6c5f3)}.mk-kart.t4{background:linear-gradient(160deg,#fff0f0,#f2c2c2)}.mk-kart.t5{background:linear-gradient(160deg,#fffbe0,#f2d36b)}" +
    ".mk-kart:disabled{cursor:default;opacity:.92}.mk-kart.ok{border-color:#2f9e64}.mk-kart.sec{border-color:#1f4e8c;transform:translateY(-3px)}.mk-kart strong{font-size:.86rem;line-height:1.15}.mk-kart-sim{font-size:2rem;line-height:1.1}.mk-kart-ust{position:absolute;top:4px;left:6px;display:flex;align-items:center;font-size:1rem}.mk-kart .mk-cip{background:rgba(255,255,255,.6);font-size:.78rem}" +
    ".mk-elmas-kart{cursor:default;background:linear-gradient(160deg,#e9fbff,#b9ebf7)}.mk-elmas-kart .mk-ik.buyuk{width:46px;height:46px}.mk-elmas-satir{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center}.mk-elmas-satir strong{min-width:4.5em}.mk-elmas-satir .btn{padding:6px 10px;font-size:.85rem}.mk-elmas-kart small{font-size:.7rem;color:#3b5560}.mk-kartlar{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))!important}" +
    ".mk-surpriz{background:linear-gradient(160deg,#2b3550,#121828);color:#fff}.mk-surpriz small{font-size:.7rem;color:#c8d2e6}.mk-surpriz .mk-cip{background:rgba(255,255,255,.15)}" +
    ".mk-gunluk ol{margin:0;padding-left:18px;font-size:.84rem;color:var(--muted);display:grid;gap:3px}.mk-gunluk li:first-child{color:var(--text);font-weight:600}.mk-alt-dugme{text-align:center;margin:14px 0 0}" +
    ".mk-perde{position:fixed;inset:0;background:rgba(10,14,22,.62);display:flex;align-items:center;justify-content:center;z-index:60;padding:16px}.mk-perde-ic{background:var(--surface);color:var(--text);border-radius:18px;padding:20px;max-width:440px;width:100%;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.35);max-height:90dvh;overflow:auto}" +
    ".mk-perde-ic h2{margin:6px 0;font-family:var(--serif)}.mk-buyuk-kart{background:linear-gradient(160deg,#2b3550,#121828);color:#fff;border-radius:14px;padding:16px;margin-bottom:10px}.mk-buyuk-kart span{font-size:3rem;display:block}.mk-buyuk-kart strong{font-size:1.2rem}.mk-buyuk-kart p{color:#d6deec;margin:6px 0 0}" +
    ".mk-hedefler{display:grid;gap:8px}.mk-hedefler .btn{border-width:2px;font-weight:700}.mk-son ol{text-align:left;font-size:1.05rem;display:grid;gap:4px}.mk-kural ol{text-align:left;display:grid;gap:8px;padding-left:20px}.mk-kartgoster{background:rgba(10,14,22,.4)}";
  document.head.appendChild(st);
  var sp = document.createElement("div");
  sp.className = "mk-gizli";
  sp.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + SEMBOL + "</svg>";
  document.body.insertBefore(sp, document.body.firstChild);
  ZEMIN = haritaZemin();
  window.KK_MADEN = { TURLER: TURLER, durum: function () { return O; }, botOyna: botOyna, MADEN: MADEN, yeniOyun: yeniOyun, elmas: elmas, basla: function (k, t) { yeniOyun(k, t); oyunKur(); }, gelBedel: gelBedel, pazarDokun: pazarDokun };
  giris();
})();
