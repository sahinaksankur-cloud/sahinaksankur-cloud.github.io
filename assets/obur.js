// 🐛 Obur (09.12.2026): yeraltında kazarak ilerleyen aç canavar. Böceklerin üstünde sayı var; midesi tam hedef (1, %100 …) olunca doyar ve büyür.
// Hedefi geçerse midesi bulanır: bir can gider, böceklerin sayıları ve renkleri değişir. 5 kez doyunca katın bossu çıkar:
// kalkanındaki sayıyı hedefe tamamlayan miktar midedeyken ona çarpılırsa kalkan kırılır. Beş kat = beş konu (Kesir Kulesi'nin paketleri).
// Kayıt sadece cihazda: localStorage → kk-obur-v1 → { acik, yildiz: { 0: 3 }, puan: { 0: n }, ses }
(function () {
  "use strict";
  var kok = document.getElementById("ob");
  if (!kok) return;

  var KAYIT = "kk-obur-v1", COLS = 14, ROWS = 11, CAN = 3, DOY_HEDEF = 5;
  var AZ_HAREKET = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Konu paketleri Kesir Kulesi (assets/kule.js) ile aynıdır; orada değişirse burayı da güncelle.
  // ---- Konu paketleri: "etiket~kısa=genişlik|…", "!" ile başlayan yabancı (gri) bloktur ----
  function L(ad, c, h, b, i, gizli) { return { ad: ad, c: c, h: h, b: b, i: i, gizli: !!gizli }; }
  var KESIR3 = "1/2=6|1/3=4|2/3=8|1/4=3|3/4=9|1/6=2|5/6=10|1/12=1|5/12=5|7/12=7";
  var KESIR4 = "2/4~1/2=6|3/6~1/2=6|6/12~1/2=6|2/6~1/3=4|4/12~1/3=4|4/6~2/3=8|8/12~2/3=8|3/12~1/4=3|2/8~1/4=3|6/8~3/4=9|2/12~1/6=2|1/12=1|1/6=2|1/4=3|1/3=4";
  var ONDA4 = "0,5 − 0,25~0,25=5|0,1 · 3~0,3=6|0,2 · 2~0,4=8|1 − 0,95~0,05=1|0,6 ÷ 2~0,3=6|0,3 + 0,2~0,5=10|0,05 · 3~0,15=3|0,8 ÷ 4~0,2=4|1/2~0,5=10|1/4~0,25=5|1/5~0,2=4|1/10~0,1=2|0,50~0,5=10|0,1=2|0,05=1";
  var KOK4 = "√2 · √4~2√2=2|2√8~4√2=4|3√8~6√2=6|√50 − √8~3√2=3|√2 + √8~3√2=3|√6 · √3~3√2=3|√10 · √5~5√2=5|√2=1|√18~3√2=3|√32~4√2=4|!√6 · √2~2√3=2|!√3 + √3~2√3=2|!√27~3√3=3|!√45~3√5=3";
  var US4 = "4=1|8=2|16=4|32=8|4²~2⁴=4|2⁵=8|2³=2|2²=1|4³ ÷ 4~2⁴=4|8 · 2~2⁴=4|2⁴ · 2~2⁵=8|(2³)² ÷ 2²~2⁴=4";
  var KONULAR = [
    { id: "kesir", ad: "Kesir", ikon: "🍕", sv: [
      L("Yarım ve çeyrek", 4, "1", "1/2=2|1/4=1|3/4=3", "Dört çeyrek bir bütün eder."),
      L("Üçte ve altıda", 6, "1", "1/2=3|1/3=2|2/3=4|1/6=1|5/6=5", "1/3, iki tane 1/6 kadar yer kaplar."),
      L("Karışık", 12, "1", KESIR3, "Paydalar 2, 3, 4, 6, 12: hepsini on ikide olarak düşün."),
      L("Denk kesirler", 12, "1", KESIR4, "2/4 ile 1/2 aynı yeri kaplar. Önce sadeleştir."),
      L("Gizli genişlik", 12, "1", KESIR3 + "|" + KESIR4, "Bloklar aynı boyda düşer; yere inince gerçek boyuna açılır. Kafanda hesapla!", true)] },
    { id: "yuzde", ad: "Yüzde", ikon: "💯", sv: [
      L("Çeyrekler", 4, "%100", "%25=1|%50=2|%75=3", "Dört tane %25, %100 eder."),
      L("Onluklar", 10, "%100", "%10=1|%20=2|%30=3|%40=4|%50=5|%60=6|%70=7", "Satır on tane %10'dur."),
      L("Karışık", 20, "%100", "%5=1|%10=2|%15=3|%20=4|%25=5|%30=6|%35=7|%40=8|%45=9|%50=10|%60=12|%75=15", "En küçük parça %5: satır yirmi tane %5'tir."),
      L("Kesir ve ondalık", 20, "%100", "1/2~%50=10|1/4~%25=5|3/4~%75=15|1/5~%20=4|2/5~%40=8|1/10~%10=2|3/10~%30=6|1/20~%5=1|0,5~%50=10|0,25~%25=5|0,2~%20=4|0,1~%10=2|0,05~%5=1|0,15~%15=3|0,35~%35=7|%5=1|%15=3", "1/4 = 0,25 = %25. Her bloğu yüzdeye çevir."),
      L("Hesaplı, gizli", 20, "%100", "%50'nin yarısı~%25=5|%40'ın yarısı~%20=4|%20'nin yarısı~%10=2|%10'un yarısı~%5=1|%10'un 3 katı~%30=6|%5'in 3 katı~%15=3|%80'in %50'si~%40=8|%30'un %50'si~%15=3|%50'nin %20'si~%10=2|%20'nin 2 katı~%40=8|%60'ın yarısı~%30=6|%100'ün çeyreği~%25=5|%70'in yarısı~%35=7|%50'nin %10'u~%5=1", "Önce bloğun yüzdesini hesapla; boyu yere inince görünür.", true)] },
    { id: "ondalik", ad: "Ondalık", ikon: "🔟", sv: [
      L("Çeyrekler", 4, "1", "0,25=1|0,5=2|0,75=3", "Dört tane 0,25, 1 eder."),
      L("Onda birler", 10, "1", "0,1=1|0,2=2|0,3=3|0,4=4|0,5=5|0,6=6|0,7=7", "Satır on tane 0,1'dir."),
      L("Karışık", 20, "1", "0,05=1|0,1=2|0,15=3|0,2=4|0,25=5|0,3=6|0,35=7|0,4=8|0,45=9|0,5=10|0,6=12|0,75=15", "En küçük parça 0,05: satır yirmi tane 0,05'tir."),
      L("İşlemli", 20, "1", ONDA4, "Önce işlemi yap, sonra bloğu yerleştir."),
      L("İşlemli, gizli", 20, "1", ONDA4, "Bloklar aynı boyda düşer; yere inince gerçek boyuna açılır.", true)] },
    { id: "koklu", ad: "Köklü", ikon: "√", sv: [
      L("√2'nin katları", 6, "6√2", "√2=1|2√2=2|3√2=3|4√2=4", "2√2 + 3√2 = 5√2: katsayılar toplanır."),
      L("Kökü sadeleştir", 8, "8√2", "√2=1|√8~2√2=2|√18~3√2=3|√32~4√2=4|√50~5√2=5|2√2=2|3√2=3", "√8 = 2√2, √18 = 3√2: önce sadeleştir."),
      L("Yabancı kökler", 10, "10√2", "√2=1|√8~2√2=2|√18~3√2=3|√32~4√2=4|√50~5√2=5|√72~6√2=6|!√12~2√3=2|!2√3=2|!√27~3√3=3|!√20~2√5=2|!√3=1|!√9~3=2", "Gri bloklar √2'lerle toplanmaz, satırı tıkar: 🗑 ile at!"),
      L("İşlemli", 12, "12√2", KOK4, "√2 · √4 = √8 = 2√2. Yabancıları 🗑 ile at."),
      L("İşlemli, gizli", 12, "12√2", KOK4, "Bloklar aynı boyda ve aynı renkte düşer. Yabancıyı kendin bul!", true)] },
    { id: "uslu", ad: "Üslü", ikon: "x²", sv: [
      L("İkinin kuvvetleri", 8, "2⁴", "2=1|2²=2|2³=4", "2³ + 2³ = 2⁴: iki tane 2³ bir 2⁴ eder."),
      L("Sayı ve üs", 16, "2⁵", "2=1|2²=2|2³=4|2⁴=8|4=2|8=4|16=8|4²~2⁴=8", "4 = 2², 8 = 2³, 16 = 2⁴."),
      L("Üslü işlemler", 16, "2⁵", "2² · 2~2³=4|2³ · 2~2⁴=8|2⁵ ÷ 2²~2³=4|(2²)²~2⁴=8|2⁴ ÷ 2³~2=1|2 · 2~2²=2|2³ ÷ 2~2²=2|4 · 2~2³=4|2⁰ · 2~2=1", "Çarparken üsler toplanır, bölerken çıkarılır."),
      L("Büyük kule", 16, "2⁶", US4, "Hedef 2⁶ = 64, en küçük parça 4."),
      L("Büyük kule, gizli", 16, "2⁶", US4, "Bloklar aynı boyda düşer; yere inince gerçek boyuna açılır.", true)] }
  ];
  function coz(b) {
    return b.split("|").map(function (p) {
      var tas = p.charAt(0) === "!"; if (tas) p = p.slice(1);
      var e = p.lastIndexOf("="), s = p.slice(0, e), t = s.indexOf("~");
      return { l: t < 0 ? s : s.slice(0, t), k: t < 0 ? s : s.slice(t + 1), w: +p.slice(e + 1), tas: tas };
    });
  }
  KONULAR.forEach(function (kn) { kn.sv.forEach(function (lv) { lv.havuz = coz(lv.b); }); });

  // ---- Katlar ----
  var KATLAR = [
    { kn: "kesir", ad: "Toprak Katı", zemin: ["#8a5a36", "#74482a"], tunel: "#3a2416", boss: "Dev Solucan", bossA: "Dev Solucan'a", tip: "solucan", br: "#d9668f", sv: [0, 1, 2, 3, 3], bsv: 2 },
    { kn: "yuzde", ad: "Kil Katı", zemin: ["#b0623f", "#984f31"], tunel: "#40201a", boss: "Kıskaç Böceği", bossA: "Kıskaç Böceği'ne", tip: "kiskac", br: "#e0482c", sv: [0, 1, 2, 3, 3], bsv: 2 },
    { kn: "ondalik", ad: "Kum Taşı Katı", zemin: ["#c9a36b", "#b48d58"], tunel: "#4a3a24", boss: "Taş Kırkayak", bossA: "Taş Kırkayak'a", tip: "kirkayak", br: "#9a8670", sv: [0, 1, 2, 3, 3], bsv: 2 },
    { kn: "koklu", ad: "Kaya Katı", zemin: ["#6d6f78", "#5b5d67"], tunel: "#25262c", boss: "Kristal Örümcek", bossA: "Kristal Örümcek'e", tip: "orumcek", br: "#5fc8e0", sv: [0, 1, 2, 3, 3], bsv: 1 },
    { kn: "uslu", ad: "Kristal Mağara", zemin: ["#3e2f62", "#312553"], tunel: "#140f24", boss: "Lav Ejderi", bossA: "Lav Ejderi'ne", tip: "ejder", br: "#ff6a2a", sv: [0, 1, 2, 3, 3], bsv: 1, gizli: true }
  ];
  function konuBul(id) { return KONULAR.filter(function (k) { return k.id === id; })[0]; }
  KATLAR.forEach(function (k) { k.konu = konuBul(k.kn); });

  function oku() { var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; } k.yildiz = k.yildiz || {}; k.puan = k.puan || {}; if (!k.acik) k.acik = 0; if (k.ses === undefined) k.ses = true; return k; }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }

  // ---- Ses ----
  var ses = null;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} // iPhone sessiz tuşunda da duyulsun
  function ton(c, fr, bas, sure, tip, sid, fr2) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(fr, t0); if (fr2) o.frequency.exponentialRampToValueAtTime(fr2, t0 + sure);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(sid || 0.2, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    ham: function (c) { ton(c, 300, 0, 0.08, "square", 0.08, 520); ton(c, 620, 0.07, 0.08, "triangle", 0.1); },
    doy: function (c) { [523, 659, 784, 1047].forEach(function (f, i) { ton(c, f, i * 0.07, 0.2, "triangle", 0.18); }); },
    hazir: function (c) { ton(c, 880, 0, 0.12, "triangle", 0.15); ton(c, 1320, 0.1, 0.2, "triangle", 0.12); },
    bulanti: function (c) { ton(c, 330, 0, 0.5, "sawtooth", 0.1, 110); ton(c, 220, 0.15, 0.4, "triangle", 0.12, 90); },
    can: function (c) { ton(c, 200, 0, 0.18, "sawtooth", 0.14, 120); ton(c, 140, 0.12, 0.25, "sawtooth", 0.1, 80); },
    kalkan: function (c) {
      var t0 = c.currentTime, n = Math.floor(c.sampleRate * 0.3), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = buf; f.type = "highpass"; f.frequency.value = 1500; g.gain.value = 0.5; s.connect(f); f.connect(g); g.connect(c.destination); s.start(t0);
      ton(c, 1568, 0.05, 0.3, "triangle", 0.12);
    },
    zafer: function (c) { [523, 659, 784, 1047].forEach(function (f, i) { ton(c, f, i * 0.11, 0.3, "triangle", 0.22); }); [1047, 1319, 1568].forEach(function (f) { ton(c, f, 0.5, 0.9, "triangle", 0.12); }); },
    yenik: function (c) { [392, 330, 262].forEach(function (f, i) { ton(c, f, i * 0.2, 0.3, "triangle", 0.18); }); },
    boss: function (c) { ton(c, 110, 0, 0.6, "sawtooth", 0.15, 70); ton(c, 165, 0.2, 0.5, "sawtooth", 0.1, 90); }
  };
  function cal(ad) { if (!K.ses) return; try { if (!ses) ses = new (window.AudioContext || window.webkitAudioContext)(); if (ses.state === "suspended") ses.resume(); SESLER[ad](ses); } catch (e) {} }
  function yildizYagmuru(metin) {
    if (!AZ_HAREKET) {
      var kat = document.createElement("div"); kat.className = "karsila-yildizlar"; kat.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 34; i++) {
        var y = document.createElement("span"); y.textContent = i % 3 ? "✦" : "⭐";
        y.style.left = (3 + Math.random() * 94) + "%"; y.style.top = (15 + Math.random() * 65) + "%";
        y.style.fontSize = (12 + Math.random() * 20) + "px"; y.style.animationDelay = (Math.random() * 0.7) + "s";
        y.style.setProperty("--dx", (Math.random() * 100 - 50) + "px"); kat.appendChild(y);
      }
      (tam ? kok : document.body).appendChild(kat); setTimeout(function () { kat.remove(); }, 2200);
    }
    var yazi = document.createElement("div"); yazi.className = "karsila-yazi"; yazi.setAttribute("role", "status"); yazi.textContent = metin;
    (tam ? kok : document.body).appendChild(yazi);
    setTimeout(function () { yazi.classList.add("gorun"); }, AZ_HAREKET ? 0 : 300);
    setTimeout(function () { yazi.classList.remove("gorun"); }, 3300);
    setTimeout(function () { yazi.remove(); }, 3900);
  }
  var SAYILDI = {};
  function say(yol, b) { if (SAYILDI[yol]) return; SAYILDI[yol] = 1; if (window.KK_SAY) window.KK_SAY(yol, b); }

  // ---- Ekran ----
  kok.innerHTML =
    '<div class="ob-ust"><span id="ob-can"></span><span id="ob-kat"></span><span id="ob-doy"></span><span id="ob-puan"></span>' +
    '<span class="ob-btns"><button type="button" class="ob-ikon" data-tam>⛶ Tam ekran</button><button type="button" class="ob-ikon" data-dur aria-label="Duraklat">⏸</button><button type="button" class="ob-ikon" data-ses aria-label="Sesi aç/kapat"></button></span></div>' +
    '<div class="ob-mide" id="ob-mide"><div class="ob-mide-ust"><span id="ob-hedef"></span></div><div class="ob-cubuk" id="ob-cubuk"></div><div class="ob-yenen" id="ob-yenen"></div></div>' +
    '<div class="ob-alan" id="ob-alan"><canvas id="ob-tuval" aria-label="Oyun alanı"></canvas><div class="ob-perde" id="ob-perde"></div></div>' +
    '<div class="ob-mesaj" id="ob-mesaj" aria-live="polite"></div>' +
    '<div class="ob-oklar" aria-label="Yön düğmeleri">' +
    '<button type="button" data-yon="0,-1" aria-label="Yukarı">▲</button><button type="button" data-yon="-1,0" aria-label="Sola">◀</button>' +
    '<button type="button" data-yon="1,0" aria-label="Sağa">▶</button><button type="button" data-yon="0,1" aria-label="Aşağı">▼</button></div>' +
    '<p class="ob-not">Ok tuşlarına ya da W A S D\'ye <b>basılı tuttuğun sürece</b> Obur o yöne gider; bırakınca durur, bir kez basınca bir kare ilerler. P duraklatır. Telefonda düğmeye basılı tut ya da alanda parmağını bastırıp o yöne kaydır; parmağını kaldırınca durur. ' +
    'Toprağı kazarken yavaşlar, tünelde hızlıdır; gri taşlardan geçemez. Midesi <b>tam</b> hedef olunca doyar; fazla yerse midesi bulanır, bir can gider. Köstebeğe ve bossa değme!</p>';

  var tuval = document.getElementById("ob-tuval"), cx = tuval.getContext("2d"), perde = document.getElementById("ob-perde"), alan = document.getElementById("ob-alan");
  var S = 30, tam = false;
  function boyutla() {
    var w = alan.clientWidth || 360;
    S = Math.max(12, Math.floor(tam ? Math.min(w / COLS, alan.clientHeight / ROWS) : Math.min(w, 560) / COLS)); var dpr = window.devicePixelRatio || 1;
    tuval.style.width = S * COLS + "px"; tuval.style.height = S * ROWS + "px";
    tuval.width = S * COLS * dpr; tuval.height = S * ROWS * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ciz();
  }

  // ---- Yardımcılar ----
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  var RENK = ["#e0564f", "#f08a24", "#e6b422", "#4caf50", "#20a39e", "#3d7dd8", "#7a5cc9", "#d1508f"];
  function toplam(l) { return l.reduce(function (a, b) { return a + b.w; }, 0); }
  function ulasilir(T, l) { // alt küme toplamı T olabilir mi
    var dp = [true]; for (var i = 1; i <= T; i++) dp.push(false);
    l.forEach(function (b) { if (b.tas) return; for (var t = T; t >= b.w; t--) if (dp[t - b.w]) dp[t] = true; });
    return dp[T];
  }

  // ---- Oyun ----
  var G = null, SIMDI = 0;
  function an() { return SIMDI || performance.now(); }
  function kat() { return KATLAR[G.k]; }
  function havuzLv(i) { return kat().konu.sv[i]; }
  function gecilir(x, y) { return x >= 0 && x < COLS && y >= 1 && y < ROWS && G.h[y][x] !== 2; }
  function haritaKur() {
    var h = [], x, y;
    for (y = 0; y < ROWS; y++) { h.push([]); for (x = 0; x < COLS; x++) h[y].push(y === 0 ? 3 : (Math.random() < 0.1 && (x > 3 || y > 3) ? 2 : 0)); }
    h[1][1] = 1; h[1][2] = 1; h[2][1] = 1;
    // ulaşılamayan cepleri taşla kapat
    var gor = {}, kuyruk = [[1, 1]]; gor["1,1"] = 1;
    while (kuyruk.length) { var p = kuyruk.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var a = p[0] + d[0], b = p[1] + d[1]; if (a >= 0 && a < COLS && b >= 1 && b < ROWS && h[b][a] !== 2 && !gor[a + "," + b]) { gor[a + "," + b] = 1; kuyruk.push([a, b]); } }); }
    for (y = 1; y < ROWS; y++) for (x = 0; x < COLS; x++) if (h[y][x] !== 2 && !gor[x + "," + y]) h[y][x] = 2;
    var benek = [];
    for (y = 0; y < ROWS; y++) { benek.push([]); for (x = 0; x < COLS; x++) benek[y].push([Math.random(), Math.random(), Math.random(), Math.random()]); }
    return { h: h, benek: benek };
  }
  function katBasla(k) {
    var hk = haritaKur();
    G = { k: k, h: hk.h, benek: hk.benek, o: { x: 1, y: 1, dx: 0, dy: 0, rx: 1, ry: 1, iz: [[1, 1]], acc: 0, agiz: 0 },
      bocek: [], mide: [], can: CAN, doy: 0, puan: 0, faz: "yeme", lvI: 0, boss: null, kostebek: null, dokunulmaz: 0, bulanti: 0,
      durum: "oyun", efekt: [], hedefW: 0, sallan: 0 };
    G.lv = havuzLv(kat().sv[0]); G.hedefW = G.lv.c;
    if (k >= 1) G.kostebek = yerBul(6) ? (function (p) { return { x: p[0], y: p[1], dx: 1, dy: 0, acc: 0 }; })(yerBul(6)) : null;
    yeniGrup();
    say("olay/obur/basla-" + (k + 1), "Obur");
    perde.hidden = true; mesaj("Midesi tam " + G.lv.h + " olsun: toplamı " + G.lv.h + " eden böcekleri ye!"); panelYaz();
  }
  function dolu(x, y) {
    if (G.o.x === x && G.o.y === y) return true;
    if (G.bocek.some(function (b) { return b.x === x && b.y === y; })) return true;
    if (G.kostebek && G.kostebek.x === x && G.kostebek.y === y) return true;
    if (G.boss && x >= G.boss.x && x <= G.boss.x + 1 && y >= G.boss.y && y <= G.boss.y + 1) return true;
    return false;
  }
  function yerBul(uzak) {
    for (var d = 0; d < 400; d++) {
      var x = rnd(0, COLS - 1), y = rnd(1, ROWS - 1);
      if (!gecilir(x, y) || dolu(x, y)) continue;
      if (Math.abs(x - G.o.x) + Math.abs(y - G.o.y) < (d < 300 ? uzak : 2)) continue;
      return [x, y];
    }
    return null;
  }
  function bocekKoy(b) {
    var p = yerBul(4); if (!p) return;
    G.bocek.push({ l: b.l, k: b.k, w: b.w, tas: b.tas, x: p[0], y: p[1], rx: p[0], ry: p[1], renk: rs(RENK), acc: Math.random() * 600, faz: Math.random() * 6 });
  }
  function cozumUret(T, havuz) {
    var iyi = havuz.filter(function (b) { return !b.tas && b.w <= T; });
    for (var d = 0; d < 300; d++) {
      var k = T <= 2 ? rnd(1, T) : rnd(2, Math.min(4, T)), sec = [], s = 0;
      for (var i = 0; i < k - 1; i++) { var c = rs(iyi.filter(function (b) { return b.w < T - s; })); if (!c) break; sec.push(c); s += c.w; }
      var son = iyi.filter(function (b) { return b.w === T - s; });
      if (sec.length === k - 1 && son.length) { sec.push(rs(son)); return sec; }
    }
    return parcala(T, iyi);
  }
  function parcala(T, iyi) { // açgözlü: en büyükten başla
    var l = [], s = T, sirali = iyi.slice().sort(function (a, b) { return b.w - a.w; });
    while (s > 0) { var b = sirali.filter(function (x) { return x.w <= s; })[0]; if (!b) break; l.push(b); s -= b.w; }
    return l;
  }
  function yeniGrup() {
    G.bocek = [];
    var hv = G.lv.havuz, T = G.hedefW;
    cozumUret(T, hv).forEach(bocekKoy);
    var sas = hv.filter(function (b) { return !b.tas && b.w < G.lv.c; });
    for (var i = 0; i < 2; i++) bocekKoy(rs(sas));
    var tas = hv.filter(function (b) { return b.tas; });
    if (tas.length) bocekKoy(rs(tas));
  }
  function eksikTamamla() { // kalanı oluşturamıyorsa yeni böcek getir
    var R = G.hedefW - toplam(G.mide);
    if (R <= 0 || ulasilir(R, G.bocek)) return;
    var iyi = G.lv.havuz.filter(function (b) { return !b.tas; }), tam = iyi.filter(function (b) { return b.w === R; });
    (tam.length ? [rs(tam)] : parcala(R, iyi)).forEach(bocekKoy);
    mesaj("🐞 Yeni böcekler geldi.");
  }
  function ye(b) {
    G.bocek.splice(G.bocek.indexOf(b), 1);
    G.o.agiz = an();
    if (b.tas) {
      efekt("🤢 " + b.l + (b.k !== b.l ? " = " + b.k : "") + " toplanamaz!", G.o.x, G.o.y, "#ff8a80");
      mesaj("🤢 Zehirli böcek! " + b.l + (b.k !== b.l ? " = " + b.k : "") + ", " + G.lv.h + " ile toplanamaz.");
      hasar(true); eksikTamamla(); panelYaz(); return;
    }
    G.mide.push(b);
    var s = toplam(G.mide), T = G.hedefW;
    if (s > T) {
      cal("bulanti"); G.bulanti = an();
      efekt("🤢 Fazla!", G.o.x, G.o.y, "#b9f6ca");
      mesaj("🤢 Midesi bulandı! " + G.mide.map(function (m) { return m.l; }).join(" + ") + " hedefi geçti. Böcekler değişti.");
      G.mide = []; hasar(true);
      if (G.durum === "oyun") yeniGrup();
    } else if (s === T) {
      if (G.faz === "yeme") doy();
      else { cal("hazir"); mesaj("✅ Midesi hazır! Şimdi " + kat().bossA + " çarp, kalkanını kır!"); }
    } else { cal("ham"); eksikTamamla(); }
    panelYaz();
  }
  function denklem() {
    var t = G.mide.map(function (m) { return m.l; }).join(" + ");
    if (t.length > 34) t = G.mide.map(function (m) { return m.k; }).join(" + ");
    return t;
  }
  function doy() {
    efekt(denklem() + " = " + G.lv.h + " ✓", G.o.x, G.o.y, "#ffd54a", true);
    G.doy++; G.puan += 100 * (G.k + 1); G.mide = []; cal("doy");
    if (G.doy >= DOY_HEDEF) { bossBasla(); return; }
    G.lv = havuzLv(kat().sv[G.doy]); G.hedefW = G.lv.c;
    mesaj("😋 Doydu ve büyüdü! " + (DOY_HEDEF - G.doy) + " kez daha doyunca " + kat().boss + " gelecek.");
    yeniGrup();
  }
  function bossBasla() {
    G.faz = "boss"; G.lv = havuzLv(kat().bsv);
    var iyi = G.lv.havuz.filter(function (b) { return !b.tas && b.w < G.lv.c; }), kal = [];
    for (var i = 0; i < 3; i++) kal.push(rs(iyi));
    var p = [COLS - 3, ROWS - 3];
    if (Math.abs(p[0] - G.o.x) + Math.abs(p[1] - G.o.y) < 6) p = [1, ROWS - 3];
    G.boss = { x: p[0], y: p[1], rx: p[0], ry: p[1], kalkan: kal, acc: 0, bekle: an() + 1500, vur: 0 };
    for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) G.h[p[1] + b][p[0] + a] = 1;
    G.hedefW = G.lv.c - kal[0].w; cal("boss");
    mesaj("⚠️ " + kat().boss + " geldi! Kalkanında " + kal[0].l + " yazıyor. Kalkan + mide = " + G.lv.h + " olunca ona çarp!");
    yeniGrup(); panelYaz();
  }
  function bossTemas() {
    var B = G.boss, now = an();
    if (now < B.vur) return;
    B.vur = now + 900;
    var s = toplam(G.mide);
    if (s === G.hedefW && s > 0) {
      efekt(B.kalkan[0].l + " + " + denklem() + " = " + G.lv.h + " ✓", B.x + 0.5, B.y, "#ffd54a", true);
      B.kalkan.shift(); G.puan += 200 * (G.k + 1); G.mide = []; cal("kalkan"); G.sallan = now;
      B.bekle = now + 1400;
      if (!B.kalkan.length) { katBitti(); return; }
      G.hedefW = G.lv.c - B.kalkan[0].w;
      mesaj("🛡💥 Kalkan kırıldı! " + B.kalkan.length + " kalkan kaldı. Yeni kalkan: " + B.kalkan[0].l + ".");
      yeniGrup();
    } else {
      mesaj("Kalkan kırılmadı: kalkan (" + B.kalkan[0].l + ") + mide tam " + G.lv.h + " olmalı.");
      B.bekle = now + 1200; hasar();
    }
    panelYaz();
  }
  function hasar(zorla) {
    var now = an();
    if (!zorla && now < G.dokunulmaz) return;
    G.can--; G.dokunulmaz = now + 1600; G.sallan = now; cal("can");
    alan.classList.remove("sars"); void alan.offsetWidth; alan.classList.add("sars");
    if (G.can <= 0) yenildi();
    panelYaz();
  }
  function yenildi() {
    G.durum = "bitti"; cal("yenik");
    say("olay/obur/bitti-" + (G.k + 1) + "-yenildi", "Obur");
    perdeAc('<div class="ob-kart"><b>Obur yoruldu 😵</b><span>' + KATLAR[G.k].ad + ' · ' + G.puan + ' puan</span>' +
      '<button type="button" class="btn birincil" data-kat="' + G.k + '">↻ Bu katı yeniden oyna</button><button type="button" class="btn" data-harita>🗺 Katlar</button></div>');
  }
  function katBitti() {
    G.durum = "bitti"; G.boss = null;
    var y = Math.max(1, G.can), k = G.k;
    if ((K.yildiz[k] || 0) < y) K.yildiz[k] = y;
    if ((K.puan[k] || 0) < G.puan) K.puan[k] = G.puan;
    if (K.acik < k + 1 && k + 1 < KATLAR.length) K.acik = k + 1;
    yaz(); cal("zafer");
    say("olay/obur/bitti-" + (k + 1) + "-kazandi", "Obur");
    var son = k + 1 >= KATLAR.length;
    yildizYagmuru(son ? "👑 Obur yeraltının en dibine ulaştı!" : "🎉 " + KATLAR[k].boss + " yenildi!");
    perdeAc('<div class="ob-kart"><b>' + KATLAR[k].boss + ' yenildi!</b><span class="ob-yildiz">' + "★".repeat(y) + "☆".repeat(3 - y) + '</span><span>' + G.puan + ' puan</span>' +
      (son ? '<span>👑 Beş katı da geçtin! Obur yeraltının en dibine ulaştı.</span><button type="button" class="btn birincil" data-harita>🗺 Katlar</button>'
        : '<span>Obur bir alt kata iniyor: <b>' + KATLAR[k + 1].ad + '</b> (' + KATLAR[k + 1].konu.ad + ')</span><button type="button" class="btn birincil" data-giris="' + (k + 1) + '">⬇️ Aşağı in</button><button type="button" class="btn" data-harita>🗺 Katlar</button>') + '</div>');
  }

  // ---- Hareket ----
  function oburAdim() {
    var o = G.o;
    if (!o.dx && !o.dy) return;
    var nx = o.x + o.dx, ny = o.y + o.dy;
    if (!gecilir(nx, ny)) return;
    if (G.boss && nx >= G.boss.x && nx <= G.boss.x + 1 && ny >= G.boss.y && ny <= G.boss.y + 1) { bossTemas(); return; }
    o.x = nx; o.y = ny; G.h[ny][nx] = 1; o.bx = o.dx; o.by = o.dy;
    o.iz.unshift([nx, ny]); if (o.iz.length > 12) o.iz.pop();
    var b = G.bocek.filter(function (q) { return q.x === nx && q.y === ny; })[0];
    if (b) ye(b);
    if (G.kostebek && G.kostebek.x === nx && G.kostebek.y === ny) { mesaj("🦔 Köstebeğe çarptın!"); hasar(); }
  }
  function oburHiz() {
    var o = G.o, nx = o.x + o.dx, ny = o.y + o.dy;
    return gecilir(nx, ny) && G.h[ny][nx] === 0 ? 420 : 260;
  }
  var YON = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function bocekAdim(b) {
    var kacar = G.k >= 1 && Math.abs(b.x - G.o.x) + Math.abs(b.y - G.o.y) <= 3;
    if (!kacar && Math.random() < 0.5) return;
    var adaylar = YON.map(function (d) { return [b.x + d[0], b.y + d[1]]; }).filter(function (p) { return gecilir(p[0], p[1]) && !dolu(p[0], p[1]); });
    if (!adaylar.length) return;
    var p = kacar ? adaylar.sort(function (a, c) { return (Math.abs(c[0] - G.o.x) + Math.abs(c[1] - G.o.y)) - (Math.abs(a[0] - G.o.x) + Math.abs(a[1] - G.o.y)); })[0] : rs(adaylar);
    b.x = p[0]; b.y = p[1];
  }
  function kostebekAdim() {
    var m = G.kostebek;
    if (Math.random() < 0.2 || !gecilir(m.x + m.dx, m.y + m.dy) || G.bocek.some(function (b) { return b.x === m.x + m.dx && b.y === m.y + m.dy; })) {
      var d = rs(YON.filter(function (d) { return gecilir(m.x + d[0], m.y + d[1]); }) || [[0, 0]]); if (d) { m.dx = d[0]; m.dy = d[1]; }
    }
    var nx = m.x + m.dx, ny = m.y + m.dy;
    if (!gecilir(nx, ny) || G.bocek.some(function (b) { return b.x === nx && b.y === ny; })) return;
    if (G.boss && nx >= G.boss.x && nx <= G.boss.x + 1 && ny >= G.boss.y && ny <= G.boss.y + 1) return;
    m.x = nx; m.y = ny; G.h[ny][nx] = 1;
    if (m.x === G.o.x && m.y === G.o.y) { mesaj("🦔 Köstebek çarptı!"); hasar(); }
  }
  function bossAdim() {
    var B = G.boss, o = G.o, dx = o.x - (B.x + 0.5), dy = o.y - (B.y + 0.5), mx = 0, my = 0;
    if (Math.abs(dx) > Math.abs(dy)) mx = dx > 0 ? 1 : -1; else my = dy > 0 ? 1 : -1;
    var nx = Math.max(0, Math.min(COLS - 2, B.x + mx)), ny = Math.max(1, Math.min(ROWS - 2, B.y + my));
    if (nx === B.x && ny === B.y) return;
    B.x = nx; B.y = ny;
    for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) G.h[ny + b][nx + a] = 1;
    G.bocek.forEach(function (q) { if (q.x >= nx && q.x <= nx + 1 && q.y >= ny && q.y <= ny + 1) { var p = yerBul(3); if (p) { q.x = p[0]; q.y = p[1]; q.rx = p[0]; q.ry = p[1]; } } });
    if (o.x >= nx && o.x <= nx + 1 && o.y >= ny && o.y <= ny + 1) {
      bossTemas();
      if (G.durum === "oyun" && G.boss && o.x >= G.boss.x && o.x <= G.boss.x + 1 && o.y >= G.boss.y && o.y <= G.boss.y + 1) { var p2 = yerBul(5); if (p2) { o.x = p2[0]; o.y = p2[1]; o.rx = o.x; o.ry = o.y; o.iz = [[o.x, o.y]]; G.h[o.y][o.x] = 1; } }
    }
  }
  var son = performance.now();
  function dongu(now) {
    var dt = Math.min(100, now - son); son = now;
    mantik(dt, now);
    ciz(now);
    requestAnimationFrame(dongu);
  }
  function mantik(dt, now) {
    SIMDI = now;
    if (G && G.durum === "oyun") {
      var o = G.o;
      o.acc += dt;
      var h = oburHiz();
      if (o.acc >= h) { o.acc = 0; oburAdim(); }
      if (G.durum === "oyun") {
        var bh = G.k === 0 ? 1400 : 760 - 40 * G.k;
        G.bocek.slice().forEach(function (b) { b.acc += dt; if (b.acc >= bh) { b.acc = 0; bocekAdim(b); } });
        if (G.kostebek) { G.kostebek.acc += dt; if (G.kostebek.acc >= 430) { G.kostebek.acc = 0; kostebekAdim(); } }
        if (G.boss && now > G.boss.bekle) { G.boss.acc += dt; if (G.boss.acc >= Math.max(420, 900 - 90 * G.k)) { G.boss.acc = 0; bossAdim(); } }
      }
    }
  }

  // ---- Panel ----
  function perdeAc(h) { perde.innerHTML = h; perde.hidden = false; }
  var mesajZ = null;
  function mesaj(m) { var el = document.getElementById("ob-mesaj"); el.textContent = m; clearTimeout(mesajZ); if (m) mesajZ = setTimeout(function () { el.textContent = ""; }, 5000); }
  function efekt(m, x, y, renk, buyuk) { G.efekt.push({ m: m, x: x, y: y, renk: renk, buyuk: buyuk, t0: an() }); }
  function panelYaz() {
    kok.querySelector("[data-ses]").textContent = K.ses ? "🔊" : "🔇";
    kok.querySelector("[data-dur]").textContent = G && G.durum === "dur" ? "▶" : "⏸";
    var mide = document.getElementById("ob-mide");
    if (!G) { mide.hidden = true; ["ob-can", "ob-kat", "ob-doy", "ob-puan"].forEach(function (id) { document.getElementById(id).textContent = ""; }); return; }
    mide.hidden = false;
    var kt = kat();
    document.getElementById("ob-can").textContent = "❤️".repeat(Math.max(0, G.can)) + "🖤".repeat(CAN - Math.max(0, G.can));
    document.getElementById("ob-kat").textContent = "Kat " + (G.k + 1) + " · " + kt.konu.ad;
    document.getElementById("ob-doy").textContent = G.faz === "boss" ? "🛡 " + (G.boss ? G.boss.kalkan.length : 0) + " kalkan" : "😋 " + G.doy + "/" + DOY_HEDEF;
    document.getElementById("ob-puan").textContent = "Puan: " + G.puan;
    var s = toplam(G.mide), T = G.hedefW;
    document.getElementById("ob-hedef").innerHTML = G.faz === "boss" && G.boss
      ? "🛡 Kalkan <b>" + G.boss.kalkan[0].l + "</b> + mide = <b>" + G.lv.h + "</b>" + (s === T ? " · <b class=\"ob-hazir\">Hazır! Bossa çarp</b>" : "")
      : "Mide hedefi: <b>" + G.lv.h + "</b>";
    var cub = document.getElementById("ob-cubuk"), gizli = kt.gizli;
    cub.innerHTML = (G.faz === "boss" && G.boss ? '<span class="ob-kalkan" style="width:' + (G.boss.kalkan[0].w / G.lv.c * 100) + '%">🛡</span>' : "") +
      G.mide.map(function (m) { return '<span style="width:' + (m.w / G.lv.c * 100) + '%;background:' + (gizli ? "#8d7fb8" : m.renk) + '">' + (gizli ? "?" : m.l) + "</span>"; }).join("");
    cub.classList.toggle("gizli", !!gizli);
    document.getElementById("ob-yenen").textContent = G.mide.length ? "Midede: " + G.mide.map(function (m) { return m.l; }).join(" + ") + (gizli ? "  (toplamı kafanda tut!)" : "") : "Mide boş.";
  }

  // ---- Çizim ----
  function yuvarlak(x, y, w, h, r) { cx.beginPath(); if (cx.roundRect) cx.roundRect(x, y, w, h, r); else cx.rect(x, y, w, h); }
  function etiket(t, x, y, renk) {
    var fs = Math.max(10, Math.round(S * 0.4));
    cx.font = "700 " + fs + "px Inter, system-ui, sans-serif";
    var w = cx.measureText(t).width + 8, h = fs + 5;
    var lx = Math.max(1, Math.min(COLS * S - w - 1, x - w / 2));
    yuvarlak(lx, y - h, w, h, 5); cx.fillStyle = renk || "rgba(255,255,255,.93)"; cx.fill();
    cx.fillStyle = "#1d1d2b"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(t, lx + w / 2, y - h / 2 + 1);
  }
  function bocekCiz(b, t) {
    var px = b.rx * S + S / 2, py = b.ry * S + S / 2 + Math.sin(t / 200 + b.faz) * 1.2, r = S * 0.3;
    cx.strokeStyle = "#1b1209"; cx.lineWidth = 1.3;
    for (var i = -1; i <= 1; i++) { var ay = py + i * r * 0.45, kip = Math.sin(t / 90 + b.faz + i) * 2;
      cx.beginPath(); cx.moveTo(px - r * 0.5, ay); cx.lineTo(px - r * 1.05, ay + kip); cx.stroke();
      cx.beginPath(); cx.moveTo(px + r * 0.5, ay); cx.lineTo(px + r * 1.05, ay - kip); cx.stroke(); }
    cx.fillStyle = b.renk; cx.beginPath(); cx.ellipse(px, py + r * 0.15, r * 0.72, r * 0.9, 0, 0, 7); cx.fill();
    cx.strokeStyle = "rgba(0,0,0,.35)"; cx.beginPath(); cx.moveTo(px, py - r * 0.6); cx.lineTo(px, py + r); cx.stroke();
    cx.fillStyle = "#2a1d12"; cx.beginPath(); cx.arc(px, py - r * 0.75, r * 0.42, 0, 7); cx.fill();
    cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(px - r * 0.17, py - r * 0.82, r * 0.12, 0, 7); cx.arc(px + r * 0.17, py - r * 0.82, r * 0.12, 0, 7); cx.fill();
    etiket(b.l, px, py - r * 1.1);
  }
  function oburCiz(t) { // solucan: izden geçen boğumlu gövde, uca doğru incelir
    var o = G.o, boy = Math.min(10, 2 + G.doy * 1.4), r0 = S * (0.36 + 0.015 * G.doy);
    var yesil = t - G.bulanti < 1200, golge = t < G.dokunulmaz && Math.floor(t / 120) % 2;
    if (golge) cx.globalAlpha = 0.45;
    var yol = [[o.rx, o.ry]];
    for (var i = 1; i < o.iz.length; i++) yol.push(o.iz[i]);
    // yol boyunca eşit aralıklı noktalar
    var nok = [], adim = 0.2, kalan = boy, j;
    for (j = 0; j < yol.length - 1 && kalan > 0; j++) {
      var ax = yol[j][0], ay = yol[j][1], bx = yol[j + 1][0], by = yol[j + 1][1], u = Math.hypot(bx - ax, by - ay);
      if (u < 0.001) continue;
      for (var d = 0; d < u && kalan > 0; d += adim) { nok.push([ax + (bx - ax) * d / u, ay + (by - ay) * d / u]); kalan -= adim; }
    }
    if (!nok.length) nok.push(yol[0]);
    var son = yol[Math.min(j, yol.length - 1)];
    while (kalan > 0 && nok.length < boy / adim) { nok.push(son); kalan -= adim; }
    var renk1 = yesil ? "#8bc34a" : "#e57399", renk2 = yesil ? "#6f9e3a" : "#c9577e", n = nok.length;
    for (i = n - 1; i >= 1; i--) {
      var p = nok[i], kal = i / n, rr = r0 * (0.92 - 0.5 * kal) * (1 + 0.06 * Math.sin(t / 160 - i * 0.7));
      cx.fillStyle = Math.floor(i / 3) % 2 ? renk1 : renk2;
      cx.beginPath(); cx.arc(p[0] * S + S / 2, p[1] * S + S / 2, rr, 0, 7); cx.fill();
    }
    // kuşak (klitellum)
    if (n > 12) { var kp = nok[Math.floor(n * 0.3)]; cx.fillStyle = yesil ? "#558b2f" : "#b03a64"; cx.beginPath(); cx.arc(kp[0] * S + S / 2, kp[1] * S + S / 2, r0 * 0.8, 0, 7); cx.fill(); }
    // baş
    var hx = o.rx * S + S / 2, hy = o.ry * S + S / 2, bx2 = o.bx || 1, by2 = o.by || 0, aci = Math.atan2(by2, bx2);
    cx.fillStyle = yesil ? "#9ccc65" : "#f08aab"; cx.beginPath(); cx.arc(hx, hy, r0, 0, 7); cx.fill();
    cx.fillStyle = "rgba(255,255,255,.25)"; cx.beginPath(); cx.arc(hx - r0 * 0.3, hy - r0 * 0.35, r0 * 0.3, 0, 7); cx.fill();
    var ileri = [Math.cos(aci), Math.sin(aci)], yan = [-ileri[1], ileri[0]];
    [1, -1].forEach(function (s) {
      var ex = hx + ileri[0] * r0 * 0.25 + yan[0] * s * r0 * 0.38, ey = hy + ileri[1] * r0 * 0.25 + yan[1] * s * r0 * 0.38 - r0 * 0.15;
      cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(ex, ey, r0 * 0.26, 0, 7); cx.fill();
      cx.fillStyle = "#111"; cx.beginPath(); cx.arc(ex + ileri[0] * r0 * 0.09, ey + ileri[1] * r0 * 0.09, r0 * 0.13, 0, 7); cx.fill();
    });
    var acik = Math.max(0, 1 - (t - o.agiz) / 300);
    var mx = hx + ileri[0] * r0 * 0.7, my = hy + ileri[1] * r0 * 0.7 + r0 * 0.15;
    cx.fillStyle = "#5a1030"; cx.beginPath(); cx.ellipse(mx, my, r0 * (0.18 + 0.2 * acik), r0 * (0.1 + 0.25 * acik), aci, 0, 7); cx.fill();
    cx.globalAlpha = 1;
  }
  function kostebekCiz(t) {
    var m = G.kostebek, px = m.x * S + S / 2, py = m.y * S + S / 2, r = S * 0.36;
    cx.fillStyle = "#5d4037"; cx.beginPath(); cx.ellipse(px, py, r, r * 0.85, 0, 0, 7); cx.fill();
    cx.fillStyle = "#f48fb1"; cx.beginPath(); cx.arc(px + m.dx * r * 0.8, py + m.dy * r * 0.7, r * 0.22, 0, 7); cx.fill();
    cx.fillStyle = "#111"; cx.beginPath(); cx.arc(px - r * 0.3, py - r * 0.25, r * 0.08, 0, 7); cx.arc(px + r * 0.3, py - r * 0.25, r * 0.08, 0, 7); cx.fill();
    cx.fillStyle = "#d7ccc8"; cx.fillRect(px - r * 0.8, py + r * 0.5, r * 0.4, r * 0.25); cx.fillRect(px + r * 0.4, py + r * 0.5, r * 0.4, r * 0.25);
  }
  function bossCiz(t) {
    var B = G.boss, kt = kat(), px = B.rx * S + S, py = B.ry * S + S, r = S * 0.92, tip = kt.tip, i;
    var titre = t < B.bekle ? Math.sin(t / 40) * 2 : 0; px += titre;
    cx.strokeStyle = "#1b1209"; cx.lineWidth = 2.2; cx.fillStyle = kt.br;
    if (tip === "orumcek" || tip === "kirkayak") {
      var bacak = tip === "orumcek" ? 4 : 6;
      for (i = 0; i < bacak; i++) { var a = (i - (bacak - 1) / 2) * (tip === "orumcek" ? 0.5 : 0.32), k = Math.sin(t / 110 + i) * 3;
        cx.beginPath(); cx.moveTo(px - r * 0.4, py + a * r * 0.6); cx.quadraticCurveTo(px - r * 1.1, py + a * r - r * 0.4, px - r * 1.15, py + a * r * 1.2 + k); cx.stroke();
        cx.beginPath(); cx.moveTo(px + r * 0.4, py + a * r * 0.6); cx.quadraticCurveTo(px + r * 1.1, py + a * r - r * 0.4, px + r * 1.15, py + a * r * 1.2 - k); cx.stroke(); }
    }
    if (tip === "solucan") { for (i = 3; i >= 1; i--) { cx.beginPath(); cx.arc(px - i * r * 0.32, py + Math.sin(t / 200 + i) * 4 + i * r * 0.1, r * (0.75 - i * 0.08), 0, 7); cx.fill(); cx.stroke(); } }
    cx.beginPath(); cx.ellipse(px, py, r * 0.85, r * 0.75, 0, 0, 7); cx.fill(); cx.stroke();
    if (tip === "kiskac") { [1, -1].forEach(function (s) { var k = Math.sin(t / 150) * 0.3;
      cx.beginPath(); cx.arc(px + s * r * 0.95, py - r * 0.35, r * 0.32, s > 0 ? -1.2 - k : Math.PI - 1.9 + k, s > 0 ? 1.9 - k : Math.PI + 1.2 + k); cx.lineTo(px + s * r * 0.95, py - r * 0.35); cx.closePath(); cx.fill(); cx.stroke(); }); }
    if (tip === "ejder") { cx.fillStyle = "#ffcc33"; [1, -1].forEach(function (s) { cx.beginPath(); cx.moveTo(px + s * r * 0.35, py - r * 0.6); cx.lineTo(px + s * r * 0.6, py - r * 1.15); cx.lineTo(px + s * r * 0.62, py - r * 0.5); cx.closePath(); cx.fill(); }); }
    if (tip === "orumcek") { cx.fillStyle = "rgba(255,255,255,.5)"; cx.beginPath(); cx.moveTo(px, py - r * 0.6); cx.lineTo(px + r * 0.2, py - r * 0.2); cx.lineTo(px, py + r * 0.1); cx.lineTo(px - r * 0.2, py - r * 0.2); cx.fill(); }
    // gözler ve dişler
    [1, -1].forEach(function (s) {
      cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(px + s * r * 0.3, py - r * 0.2, r * 0.18, 0, 7); cx.fill();
      cx.fillStyle = "#c62828"; cx.beginPath(); cx.arc(px + s * r * 0.3 + (G.o.x * S - px) * 0.01, py - r * 0.2 + (G.o.y * S - py) * 0.01, r * 0.09, 0, 7); cx.fill();
      cx.strokeStyle = "#1b1209"; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(px + s * r * 0.1, py - r * 0.42); cx.lineTo(px + s * r * 0.5, py - r * 0.36); cx.stroke();
    });
    cx.fillStyle = "#2a0c0c"; yuvarlak(px - r * 0.38, py + r * 0.15, r * 0.76, r * 0.3, 6); cx.fill();
    cx.fillStyle = "#fff"; for (i = 0; i < 4; i++) { cx.beginPath(); cx.moveTo(px - r * 0.34 + i * r * 0.19, py + r * 0.15); cx.lineTo(px - r * 0.25 + i * r * 0.19, py + r * 0.3); cx.lineTo(px - r * 0.16 + i * r * 0.19, py + r * 0.15); cx.fill(); }
    // kalkan
    etiket("🛡 " + B.kalkan[0].l + "  (" + B.kalkan.length + ")", px, py - r * 0.95, "#ffe082");
  }
  function ciz(t) {
    if (!S) return;
    t = t || performance.now();
    var W = COLS * S, H = ROWS * S, x, y;
    cx.clearRect(0, 0, W, H);
    if (!G) { cx.fillStyle = "#5a3a22"; cx.fillRect(0, 0, W, H); return; }
    var kt = kat(), sx = t - G.sallan < 300 ? (Math.random() - 0.5) * 6 : 0;
    cx.save(); cx.translate(sx, 0);
    var gok = cx.createLinearGradient(0, 0, 0, S); gok.addColorStop(0, "#8fd3ff"); gok.addColorStop(1, "#cdeeff");
    cx.fillStyle = gok; cx.fillRect(0, 0, W, S);
    cx.fillStyle = "#4caf50"; cx.fillRect(0, S - 5, W, 5);
    for (x = 0; x < COLS; x++) { cx.fillStyle = "#388e3c"; cx.beginPath(); cx.moveTo(x * S + 4, S - 4); cx.lineTo(x * S + 8, S - 12); cx.lineTo(x * S + 11, S - 4); cx.fill(); }
    cx.font = Math.round(S * 0.5) + "px system-ui"; cx.textAlign = "left"; cx.textBaseline = "middle";
    cx.fillText("⛰️", W - S * 1.4, S * 0.45); cx.fillText("☀️", S * 0.3, S * 0.42);
    cx.fillStyle = "#1d2433"; cx.font = "700 " + Math.round(S * 0.42) + "px Inter, system-ui, sans-serif"; cx.textAlign = "center";
    cx.fillText("Kat " + (G.k + 1) + " · " + kt.ad, W / 2, S * 0.45);
    for (y = 1; y < ROWS; y++) for (x = 0; x < COLS; x++) {
      var h = G.h[y][x], X = x * S, Y = y * S, bn = G.benek[y][x];
      if (h === 1) { cx.fillStyle = kt.tunel; cx.fillRect(X, Y, S + 0.5, S + 0.5); continue; }
      cx.fillStyle = kt.zemin[0]; cx.fillRect(X, Y, S + 0.5, S + 0.5);
      cx.fillStyle = kt.zemin[1];
      cx.fillRect(X + bn[0] * (S - 5), Y + bn[1] * (S - 5), 4, 3); cx.fillRect(X + bn[2] * (S - 5), Y + bn[3] * (S - 5), 3, 3);
      if (h === 2) {
        cx.fillStyle = "#8d939c"; yuvarlak(X + 2, Y + 3, S - 4, S - 5, S * 0.3); cx.fill();
        cx.fillStyle = "#b0b6bf"; yuvarlak(X + 5, Y + 5, S * 0.45, S * 0.25, 4); cx.fill();
        cx.strokeStyle = "#5f656e"; cx.lineWidth = 1; yuvarlak(X + 2, Y + 3, S - 4, S - 5, S * 0.3); cx.stroke();
      }
    }
    if (kt.tip === "ejder" || kt.tip === "orumcek") { // kristaller
      for (y = 2; y < ROWS; y += 3) for (x = (y * 5) % 4; x < COLS; x += 4) if (G.h[y][x] === 0) { cx.fillStyle = kt.tip === "ejder" ? "rgba(190,140,255,.55)" : "rgba(120,220,240,.45)"; cx.beginPath(); cx.moveTo(x * S + S * 0.5, y * S + S * 0.2); cx.lineTo(x * S + S * 0.7, y * S + S * 0.6); cx.lineTo(x * S + S * 0.5, y * S + S * 0.85); cx.lineTo(x * S + S * 0.3, y * S + S * 0.6); cx.fill(); }
    }
    var k = Math.min(1, 16 / 70);
    G.o.rx += (G.o.x - G.o.rx) * 0.18; G.o.ry += (G.o.y - G.o.ry) * 0.18;
    G.bocek.forEach(function (b) { b.rx += (b.x - b.rx) * 0.25; b.ry += (b.y - b.ry) * 0.25; });
    if (G.boss) { G.boss.rx += (G.boss.x - G.boss.rx) * 0.2; G.boss.ry += (G.boss.y - G.boss.ry) * 0.2; }
    if (G.kostebek) kostebekCiz(t);
    oburCiz(t);
    G.bocek.forEach(function (b) { bocekCiz(b, t); });
    if (G.boss) bossCiz(t);
    G.efekt = G.efekt.filter(function (e) { return t - e.t0 < 1800; });
    G.efekt.forEach(function (e) {
      var p = (t - e.t0) / 1800, px = Math.max(60, Math.min(W - 60, e.x * S + S / 2)), py = Math.max(S * 1.6, e.y * S - p * S * 1.5);
      var fs = e.buyuk ? Math.min(22, S * 0.7) : Math.min(16, S * 0.5);
      cx.font = "800 " + fs + "px Inter, system-ui, sans-serif"; while (cx.measureText(e.m).width > W - 12 && fs > 9) { fs--; cx.font = "800 " + fs + "px Inter, system-ui, sans-serif"; }
      var w = cx.measureText(e.m).width; px = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, px));
      cx.globalAlpha = Math.min(1, (1 - p) * 2); cx.textAlign = "center"; cx.textBaseline = "middle";
      cx.lineWidth = 4; cx.strokeStyle = "rgba(0,0,0,.65)"; cx.strokeText(e.m, px, py); cx.fillStyle = e.renk; cx.fillText(e.m, px, py); cx.globalAlpha = 1;
    });
    cx.restore();
  }

  // ---- Ekranlar ----
  function harita() {
    G = null; panelYaz(); ciz();
    perdeAc('<div class="ob-kart ob-katlar"><b>🐛 Obur çok aç!</b><span>Yeraltında kaz, üstünde sayı yazan böcekleri ye. Midesi <b>tam</b> hedef olunca doyar ve büyür. Fazla yerse midesi bulanır!</span>' +
      KATLAR.map(function (kt, i) {
        var kilit = i > K.acik, y = K.yildiz[i] || 0;
        return '<button type="button" class="ob-katbtn" data-giris="' + i + '"' + (kilit ? " disabled" : "") + '><span>' + (kilit ? "🔒" : (i + 1)) + '</span><span><b>' + kt.ad + '</b><small>' + kt.konu.ad + " · Boss: " + kt.boss + '</small></span><span class="ob-yildiz">' + (y ? "★".repeat(y) + "☆".repeat(3 - y) : "") + '</span></button>';
      }).join("") + '</div>');
  }
  function giris(i) {
    var kt = KATLAR[i], lv = kt.konu.sv[kt.sv[0]];
    G = null; panelYaz(); ciz();
    perdeAc('<div class="ob-kart"><b>Kat ' + (i + 1) + ' · ' + kt.ad + '</b><span>Konu: <b>' + kt.konu.ad + '</b>. Obur\'un midesi tam <b>' + lv.h + '</b> olunca doyar. ' + DOY_HEDEF + ' kez doyunca <b>' + kt.boss + '</b> çıkar!</span>' +
      '<small>' + (i === 0 ? "Böcekler yavaş. Gri taşlardan geçilmez." : i === 3 ? "Dikkat: bazı böcekler zehirli (√2'lerle toplanmayan kökler). Köstebek ortalıkta!" : i === 4 ? "Son kat: mide çubuğunda sayı görünmez, toplamı kafanda tut!" : "Böcekler artık kaçıyor, köstebeğe değme!") + '</small>' +
      '<button type="button" class="btn birincil" data-kat="' + i + '">▶ Başla</button><button type="button" class="btn" data-harita>🗺 Katlar</button></div>');
  }
  function duraklat(evet) {
    if (!G || G.durum === "bitti") return;
    if (evet && G.durum === "oyun") { basili = []; G.o.dx = 0; G.o.dy = 0; G.durum = "dur"; perdeAc('<div class="ob-kart"><b>Duraklatıldı</b><button type="button" class="btn birincil" data-devam>▶ Devam</button><button type="button" class="btn" data-harita>🗺 Katlar</button></div>'); }
    else if (!evet && G.durum === "dur") { G.durum = "oyun"; perde.hidden = true; son = performance.now(); }
    panelYaz();
  }
  // Kontrol: yön basılı tutulduğu sürece gider, bırakınca durur; ilk basışta hemen bir kare.
  var basili = [];
  function yonVer(dx, dy) {
    if (!G || G.durum !== "oyun") return;
    var durdu = !G.o.dx && !G.o.dy;
    G.o.dx = dx; G.o.dy = dy;
    if ((dx || dy) && durdu) { G.o.acc = 0; oburAdim(); panelYaz(); }
  }
  function bas(id, d) { basili = basili.filter(function (b) { return b.id !== id; }); basili.push({ id: id, d: d }); yonVer(d[0], d[1]); }
  function birak(id) {
    basili = basili.filter(function (b) { return b.id !== id; });
    if (!G) return;
    if (basili.length) { var d = basili[basili.length - 1].d; G.o.dx = d[0]; G.o.dy = d[1]; } else { G.o.dx = 0; G.o.dy = 0; }
  }

  // ---- Tam ekran: gerçek tam ekran yoksa (iPhone) oyun sayfayı kaplar ----
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamYap(a) {
    tam = a; kok.classList.toggle("tam", a); document.documentElement.style.overflow = a ? "hidden" : "";
    kok.querySelector("[data-tam]").textContent = a ? "✕ Çık" : "⛶ Tam ekran";
    duraklat(true); boyutla();
  }
  function tamDegis() {
    var f, s;
    if (tam) { if (tamEl()) { f = document.exitFullscreen || document.webkitExitFullscreen; s = f.call(document); } tamYap(false); }
    else { tamYap(true); f = kok.requestFullscreen || kok.webkitRequestFullscreen; if (f) try { s = f.call(kok); } catch (e) {} }
    if (s && s.catch) s.catch(function () {});
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (t) { document.addEventListener(t, function () { if (!tamEl() && tam) tamYap(false); }); });

  // ---- Olaylar ----
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-kat")) { cal("ham"); katBasla(+b.getAttribute("data-kat")); return; }
    if (b.hasAttribute("data-giris")) { giris(+b.getAttribute("data-giris")); return; }
    if (b.hasAttribute("data-harita")) { harita(); return; }
    if (b.hasAttribute("data-devam")) { duraklat(false); return; }
    if (b.hasAttribute("data-dur")) { duraklat(!(G && G.durum === "dur")); return; }
    if (b.hasAttribute("data-tam")) { tamDegis(); b.blur(); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); panelYaz(); return; }
  });
  kok.querySelectorAll("[data-yon]").forEach(function (b) {
    var p = b.getAttribute("data-yon").split(","), id = "d" + p.join("");
    b.addEventListener("pointerdown", function (e) { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (er) {} bas(id, [+p[0], +p[1]]); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ad) { b.addEventListener(ad, function () { birak(id); }); });
    b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  });
  var TUS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] };
  document.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    if (e.key === "Escape" && tam && !tamEl() && !document.querySelector("dialog[open]")) { e.preventDefault(); tamYap(false); return; }
    if (!G || G.durum === "bitti") return;
    if (e.key === "p" || e.key === "P" || e.key === "Escape") { e.preventDefault(); duraklat(G.durum !== "dur"); return; }
    var y = TUS[e.key]; if (!y || G.durum !== "oyun") return;
    e.preventDefault(); if (e.repeat) return;
    bas("k" + y.join(""), y);
  });
  document.addEventListener("keyup", function (e) { var y = TUS[e.key]; if (y) birak("k" + y.join("")); });
  window.addEventListener("blur", function () { basili = []; if (G) { G.o.dx = 0; G.o.dy = 0; } });
  var dokun = null;
  tuval.addEventListener("pointerdown", function (e) { if (G && G.durum === "oyun") { e.preventDefault(); dokun = [e.clientX, e.clientY]; try { tuval.setPointerCapture(e.pointerId); } catch (er) {} } });
  tuval.addEventListener("pointermove", function (e) {
    if (!dokun) return;
    var dx = e.clientX - dokun[0], dy = e.clientY - dokun[1];
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    bas("t", Math.abs(dx) > Math.abs(dy) ? [dx > 0 ? 1 : -1, 0] : [0, dy > 0 ? 1 : -1]);
    dokun = [e.clientX, e.clientY];
  });
  function dokunBit() { if (dokun) { dokun = null; birak("t"); } }
  tuval.addEventListener("pointerup", dokunBit);
  tuval.addEventListener("pointercancel", dokunBit);
  document.addEventListener("visibilitychange", function () { if (document.hidden) duraklat(true); });
  window.addEventListener("kk-kart", function () { duraklat(true); });
  window.addEventListener("resize", boyutla);
  if (window.ResizeObserver) new ResizeObserver(function () { if (tam) boyutla(); }).observe(alan);

  boyutla(); panelYaz(); harita();
  requestAnimationFrame(dongu);
  window.KK_OBUR = { KATLAR: KATLAR, K: K, G: function () { return G; }, katBasla: katBasla, ciz: ciz, mantik: mantik, ulasilir: ulasilir, cozumUret: cozumUret };
})();
