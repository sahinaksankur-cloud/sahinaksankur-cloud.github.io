// 🧱 Kesir Kulesi (09.12.2026): düşen blokların genişliği, üstündeki sayının değeri kadardır.
// Alanın genişliği hedef sayıdır (kesirde 1, yüzdede %100 …). Satır tam dolunca toplam hedefe eşittir ve satır patlar.
// Gri (yabancı) bloklar toplanamaz: satırı tıkar; 🗑 ile atılırsa puan. 💥 hakkı istenen satırı siler.
// Kayıt sadece cihazda: localStorage → kk-kule-v1 → { kn, sv, ses, rekor: { "kesir-1": puan, … } }
(function () {
  "use strict";
  var kok = document.getElementById("ku");
  if (!kok) return;

  var KAYIT = "kk-kule-v1", SATIR = 14, HAK_EN_COK = 3;
  var AZ_HAREKET = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  function oku() { var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; } k.rekor = k.rekor || {}; if (!k.kn) k.kn = "kesir"; if (!k.sv) k.sv = 1; if (k.ses === undefined) k.ses = true; return k; }
  var K = oku();
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }
  function konu() { return KONULAR.filter(function (x) { return x.id === K.kn; })[0] || KONULAR[0]; }
  function seviye() { return konu().sv[(K.sv || 1) - 1]; }
  function rkey() { return K.kn + "-" + K.sv; }

  // ---- Ses ----
  var ses = null;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} // iPhone sessiz tuşunda da duyulsun
  function ton(c, fr, bas, sure, tip, sid) {
    var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + bas;
    o.type = tip || "sine"; o.frequency.setValueAtTime(fr, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(sid || 0.2, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + sure + 0.05);
  }
  var SESLER = {
    tik: function (c) { ton(c, 180, 0, 0.07, "square", 0.05); },
    patla: function (c) { [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.06, 0.2, "triangle", 0.18); }); },
    cop: function (c) { ton(c, 660, 0, 0.1, "triangle", 0.15); ton(c, 990, 0.07, 0.15, "triangle", 0.12); },
    yanlis: function (c) { ton(c, 200, 0, 0.18, "sawtooth", 0.12); ton(c, 140, 0.1, 0.22, "sawtooth", 0.1); },
    bomba: function (c) {
      var t0 = c.currentTime, n = Math.floor(c.sampleRate * 0.4), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = buf; f.type = "lowpass"; f.frequency.value = 700; g.gain.value = 0.7; s.connect(f); f.connect(g); g.connect(c.destination); s.start(t0);
    },
    rekor: function (c) { [523, 659, 784, 1047].forEach(function (fr, i) { ton(c, fr, i * 0.11, 0.3, "triangle", 0.22); }); [1047, 1319, 1568].forEach(function (fr) { ton(c, fr, 0.5, 0.9, "triangle", 0.12); }); },
    bitti: function (c) { [392, 330, 262].forEach(function (fr, i) { ton(c, fr, i * 0.2, 0.3, "triangle", 0.18); }); }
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
      document.body.appendChild(kat); setTimeout(function () { kat.remove(); }, 2200);
    }
    var yazi = document.createElement("div"); yazi.className = "karsila-yazi"; yazi.setAttribute("role", "status"); yazi.textContent = metin;
    document.body.appendChild(yazi);
    setTimeout(function () { yazi.classList.add("gorun"); }, AZ_HAREKET ? 0 : 300);
    setTimeout(function () { yazi.classList.remove("gorun"); }, 3300);
    setTimeout(function () { yazi.remove(); }, 3900);
  }
  var SAYILDI = {};
  function say(yol, b) { if (SAYILDI[yol]) return; SAYILDI[yol] = 1; if (window.KK_SAY) window.KK_SAY(yol, b); }

  // ---- Ekran ----
  kok.innerHTML =
    '<div class="ku-konu" role="group" aria-label="Konu">' + KONULAR.map(function (kn) { return '<button type="button" data-kn="' + kn.id + '"><span aria-hidden="true">' + kn.ikon + '</span> ' + kn.ad + '</button>'; }).join("") + '</div>' +
    '<div class="ku-ust"><div class="ku-sv" role="group" aria-label="Seviye">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-sv="' + n + '">' + n + '</button>'; }).join("") + '</div>' +
    '<button type="button" class="ku-ikon" data-dur aria-label="Duraklat">⏸</button><button type="button" class="ku-ikon" data-ses aria-label="Sesi aç/kapat"></button></div>' +
    '<div class="ku-svad" id="ku-svad"></div>' +
    '<div class="ku-durum"><span id="ku-puan"></span><span id="ku-satir"></span><span id="ku-hak"></span><span class="ku-sira">Sıradaki: <b id="ku-sira">–</b></span></div>' +
    '<div class="ku-alan" id="ku-alan"><canvas id="ku-tuval" aria-label="Oyun alanı"></canvas><div class="ku-perde" id="ku-perde"></div></div>' +
    '<div class="ku-mesaj" id="ku-mesaj" aria-live="polite"></div>' +
    '<div class="ku-tuslar" aria-label="Oyun düğmeleri">' +
    '<button type="button" data-is="sol" aria-label="Sola">◀</button><button type="button" data-is="asagi" aria-label="Aşağı">▼</button><button type="button" data-is="sag" aria-label="Sağa">▶</button>' +
    '<button type="button" data-is="indir" aria-label="Hemen indir">⏬</button><button type="button" data-is="cop" aria-label="Bloğu at">🗑</button><button type="button" data-is="patlat" aria-label="Satır patlat">💥</button></div>' +
    '<p class="ku-not">◀ ▶ blok kayar, ▼ hızlanır, boşluk ya da ↑ hemen indirir. <b>C</b> (🗑) düşen bloğu atar: gri (yabancı) bloğu atmak +30, işe yarar bloğu atmak −10 puan. ' +
    '<b>B</b> (💥) bir satırı patlatır: her 5 satırda bir hak (en çok ' + HAK_EN_COK + '). P duraklatır. Telefonda alanda parmağını sağa sola kaydır, aşağı çekince blok iner.</p>';

  var tuval = document.getElementById("ku-tuval"), cx = tuval.getContext("2d"), perde = document.getElementById("ku-perde"), alan = document.getElementById("ku-alan");
  var W = 0, RH = 0, CW = 0; // alan genişliği, satır yüksekliği, hücre genişliği (css px)
  function boyutla() {
    W = Math.floor(Math.min(alan.clientWidth || 360, 460)); RH = Math.floor(W / 12);
    var hpx = RH * SATIR, dpr = window.devicePixelRatio || 1;
    tuval.style.width = W + "px"; tuval.style.height = hpx + "px";
    tuval.width = W * dpr; tuval.height = hpx * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    CW = W / seviye().c;
    ciz();
  }

  // ---- Oyun ----
  var RENK = ["#e0564f", "#f08a24", "#e6b422", "#4caf50", "#20a39e", "#3d7dd8", "#7a5cc9", "#d1508f"];
  var G = null;
  function uret() {
    var lv = G.lv, top = 0, h = lv.havuz;
    var ag = h.map(function (b) { var a = b.tas ? 0.3 : (b.w * 2 > lv.c ? 0.35 : 1); top += a; return a; });
    var r = Math.random() * top, i = 0;
    while (i < h.length - 1 && r >= ag[i]) { r -= ag[i]; i++; }
    var b = h[i], renk = b.tas && !lv.gizli ? "#7d8592" : RENK[Math.floor(Math.random() * RENK.length)];
    if (renk === G.sonRenk) renk = RENK[(RENK.indexOf(renk) + 1) % RENK.length];
    G.sonRenk = renk;
    return { l: b.l, k: b.k, w: b.w, tas: b.tas, renk: renk };
  }
  function yeniOyun() {
    var lv = seviye();
    G = { lv: lv, c: lv.c, bl: [], dus: null, sira: null, puan: 0, satir: 0, hak: 1, hakSay: 0, seri: 0, durum: "oyun", acc: 0, efekt: [], sec: 0, temiz: null, kopma: false };
    G.sira = uret(); yeniBlok();
    CW = W / G.c;
    say("olay/kule/basla-" + K.kn + "-" + K.sv, "Kesir Kulesi");
    perde.hidden = true; durumYaz(); mesaj("");
  }
  function hiz() { return Math.max(170, 820 - 50 * Math.floor(G.satir / 5)); }
  function izgara() {
    var g = [], y, i;
    for (y = 0; y < SATIR; y++) { g.push([]); for (i = 0; i < G.c; i++) g[y].push(null); }
    G.bl.forEach(function (b) { for (i = 0; i < b.w; i++) g[b.y][b.x + i] = b; });
    return g;
  }
  function sigar(x, y, w, g) {
    if (x < 0 || x + w > G.c || y >= SATIR) return false;
    if (y < 0) return true;
    for (var i = 0; i < w; i++) if (g[y][x + i]) return false;
    return true;
  }
  function yeniBlok() {
    var b = G.sira; G.sira = uret();
    b.x = Math.floor((G.c - b.w) / 2); b.y = 0;
    G.dus = b; G.acc = 0;
    if (!sigar(b.x, b.y, b.w, izgara())) { G.dus = null; bitir(); return; }
    durumYaz();
  }
  function kay(dx) {
    if (!G || G.durum !== "oyun" || !G.dus) return false;
    var d = G.dus;
    if (sigar(d.x + dx, d.y, d.w, izgara())) { d.x += dx; return true; }
    return false;
  }
  function inYer(g) { var d = G.dus, y = d.y; while (sigar(d.x, y + 1, d.w, g)) y++; return y; }
  function asagi() {
    if (!G || G.durum !== "oyun" || !G.dus) return;
    var g = izgara();
    if (sigar(G.dus.x, G.dus.y + 1, G.dus.w, g)) { G.dus.y++; G.acc = 0; } else kilitle();
  }
  function indir() {
    if (!G || G.durum !== "oyun" || !G.dus) return;
    var y = inYer(izgara()); G.puan += 2 * (y - G.dus.y); G.dus.y = y; kilitle();
  }
  function kilitle() {
    var d = G.dus; G.dus = null;
    if (G.lv.gizli) d.acil = performance.now();
    G.bl.push(d); cal("tik");
    var g = izgara(), dolu = [];
    for (var y = 0; y < SATIR; y++) {
      var tam = true, tas = false;
      for (var i = 0; i < G.c; i++) { if (!g[y][i]) { tam = false; break; } if (g[y][i].tas) tas = true; }
      if (tam && !tas) dolu.push(y);
      else if (tam && tas && y === d.y) mesaj("Satır doldu ama gri blok toplanamaz! 💥 ile patlatabilirsin.");
    }
    if (!dolu.length) { G.seri = 0; yeniBlok(); return; }
    var n = dolu.length; G.seri++;
    var kazan = Math.round([0, 100, 300, 600, 1000][Math.min(4, n)] * (1 + (G.seri - 1) * 0.5));
    G.puan += kazan; G.satir += n; G.hakSay += n;
    while (G.hakSay >= 5) { G.hakSay -= 5; if (G.hak < HAK_EN_COK) { G.hak++; mesaj("💥 Patlatma hakkı kazandın!"); } }
    dolu.forEach(function (y) {
      var sira = G.bl.filter(function (b) { return b.y === y; }).sort(function (a, b) { return a.x - b.x; });
      var t = sira.map(function (b) { return b.l; }).join(" + ");
      if (t.length > 40 || G.lv.gizli) t = sira.map(function (b) { return b.k; }).join(" + ");
      G.efekt.push({ m: t + " = " + G.lv.h + " ✓", y: y, t0: performance.now() });
    });
    if (G.seri > 1) G.efekt.push({ m: "Seri ×" + G.seri + "!", y: Math.max(1, dolu[0] - 1), t0: performance.now(), buyuk: true });
    cal("patla");
    G.durum = "temiz"; G.temiz = { rows: dolu, t0: performance.now() };
    durumYaz();
    setTimeout(function () {
      if (!G || G.durum !== "temiz") return;
      satirSil(dolu); G.temiz = null; G.durum = "oyun"; yeniBlok();
    }, AZ_HAREKET ? 250 : 520);
  }
  function satirSil(rows) {
    G.bl = G.bl.filter(function (b) { return rows.indexOf(b.y) < 0; });
    G.bl.forEach(function (b) { b.y += rows.filter(function (r) { return r > b.y; }).length; });
  }
  function cop() {
    if (!G || G.durum !== "oyun" || !G.dus) return;
    var d = G.dus;
    if (d.tas) { G.puan += 30; cal("cop"); mesaj("👍 Doğru! " + d.l + (d.k !== d.l ? " = " + d.k : "") + ", " + G.lv.h + " ile toplanamaz. +30"); }
    else { G.puan = Math.max(0, G.puan - 10); cal("yanlis"); mesaj("Bu blok işe yarardı: " + d.l + (d.k !== d.l ? " = " + d.k : "") + ". −10"); }
    G.efekt.push({ m: "🗑", y: d.y, x: d.x + d.w / 2, t0: performance.now() });
    G.dus = null; yeniBlok();
  }
  function patlatBasla() {
    if (!G || G.durum !== "oyun") return;
    if (G.hak <= 0) { mesaj("Patlatma hakkın yok. Her 5 satırda bir hak kazanırsın."); return; }
    var en = SATIR - 1;
    for (var y = 0; y < SATIR; y++) if (G.bl.some(function (b) { return b.y === y; })) { en = y; break; }
    var tas = -1;
    G.bl.forEach(function (b) { if (b.tas && b.y > tas) tas = b.y; });
    var alt = SATIR - 1; while (alt > en && !G.bl.some(function (b) { return b.y === alt; })) alt--;
    G.sec = tas >= 0 ? tas : alt;
    G.durum = "patlat"; mesaj("💥 Hangi satır? Satıra dokun ya da ↑ ↓ ile seç, Enter ile patlat. Vazgeçmek için Esc.");
    durumYaz();
  }
  function patlatSec(y) {
    if (!G || G.durum !== "patlat") return;
    G.sec = Math.max(0, Math.min(SATIR - 1, y));
  }
  function patlatOnay() {
    if (!G || G.durum !== "patlat") return;
    var y = G.sec;
    G.hak--; satirSil([y]); cal("bomba");
    G.efekt.push({ m: "💥", y: y, t0: performance.now(), buyuk: true });
    G.durum = "oyun"; mesaj(""); durumYaz();
  }
  function patlatIptal() { if (G && G.durum === "patlat") { G.durum = "oyun"; mesaj(""); durumYaz(); } }
  function duraklat(evet) {
    if (!G || G.durum === "bitti") return;
    if (evet && (G.durum === "oyun" || G.durum === "patlat")) { G.onceki = G.durum; G.durum = "dur"; perdeAc('<div class="ku-sonuc"><b>Duraklatıldı</b><button type="button" class="btn birincil" data-devam>▶ Devam</button></div>'); }
    else if (!evet && G.durum === "dur") { G.durum = G.onceki || "oyun"; perde.hidden = true; son = performance.now(); }
    durumYaz();
  }
  function bitir() {
    G.durum = "bitti";
    var r = K.rekor[rkey()] || 0, yeni = G.puan > r && G.puan > 0;
    if (yeni) { K.rekor[rkey()] = G.puan; yaz(); }
    say("olay/kule/bitti-" + K.kn + "-" + K.sv, "Kesir Kulesi");
    cal(yeni ? "rekor" : "bitti");
    if (yeni && r > 0) yildizYagmuru("🏆 Yeni rekor: " + G.puan + " puan!");
    perdeAc('<div class="ku-sonuc"><b>Kule tepeye ulaştı!</b><span>' + G.puan + ' puan · ' + G.satir + ' satır</span>' +
      '<small>' + (yeni ? "🏆 Yeni rekor!" : "🏆 Rekor: " + r) + '</small><button type="button" class="btn birincil" data-basla>↻ Yeniden oyna</button></div>');
    durumYaz();
  }
  function perdeAc(html) { perde.innerHTML = html; perde.hidden = false; }
  var mesajZaman = null;
  function mesaj(m) {
    var el = document.getElementById("ku-mesaj"); el.textContent = m; clearTimeout(mesajZaman);
    if (m) mesajZaman = setTimeout(function () { if (!G || G.durum !== "patlat") el.textContent = ""; }, 4000);
  }
  function durumYaz() {
    var lv = seviye();
    document.getElementById("ku-puan").textContent = "Puan: " + (G ? G.puan : 0);
    document.getElementById("ku-satir").textContent = "Satır: " + (G ? G.satir : 0);
    document.getElementById("ku-hak").textContent = "💥 " + (G ? G.hak : 1);
    var s = document.getElementById("ku-sira");
    s.textContent = G && G.sira ? G.sira.l : "–";
    s.className = G && G.sira && G.sira.tas && !lv.gizli ? "tas" : "";
    document.getElementById("ku-svad").innerHTML = "<b>" + konu().ad + " " + K.sv + " · " + lv.ad + "</b> · Hedef: satır toplamı <b>" + lv.h + "</b> · 🏆 Rekor: " + (K.rekor[rkey()] || 0);
    kok.querySelector("[data-ses]").textContent = K.ses ? "🔊" : "🔇";
    kok.querySelector("[data-dur]").textContent = G && G.durum === "dur" ? "▶" : "⏸";
    kok.querySelectorAll("[data-kn]").forEach(function (b) { b.classList.toggle("secili", b.getAttribute("data-kn") === K.kn); });
    kok.querySelectorAll("[data-sv]").forEach(function (b) { b.classList.toggle("secili", +b.getAttribute("data-sv") === K.sv); b.title = konu().sv[+b.getAttribute("data-sv") - 1].ad; });
  }

  // ---- Çizim ----
  function yuvarlak(x, y, w, h, r) { cx.beginPath(); if (cx.roundRect) cx.roundRect(x, y, w, h, r); else cx.rect(x, y, w, h); }
  function yaziSigdir(t, x, y, maxW, px) {
    cx.font = "700 " + px + "px Inter, system-ui, sans-serif";
    var w = cx.measureText(t).width;
    while (w > maxW && px > 8) { px--; cx.font = "700 " + px + "px Inter, system-ui, sans-serif"; w = cx.measureText(t).width; }
    if (w > maxW) return false;
    cx.fillText(t, x, y); return true;
  }
  function etiket(t, k, x, y, w, h) {
    cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.textBaseline = "middle";
    var m = /^(\d+)\/(\d+)$/.exec(t), mx = x + w / 2, my = y + h / 2;
    if (m && h >= 22 && w >= 18) { // üst üste kesir
      var fs = Math.min(h * 0.38, 15);
      cx.font = "700 " + fs + "px Inter, system-ui, sans-serif";
      var gw = Math.max(cx.measureText(m[1]).width, cx.measureText(m[2]).width);
      if (gw <= w - 4) {
        cx.fillText(m[1], mx, my - h * 0.21); cx.fillText(m[2], mx, my + h * 0.25);
        cx.fillRect(mx - gw / 2 - 1, my, gw + 2, 1.5); return;
      }
    }
    if (!yaziSigdir(t, mx, my + 1, w - 6, Math.min(h * 0.5, 15)) && k !== t) yaziSigdir(k, mx, my + 1, w - 4, Math.min(h * 0.5, 15));
  }
  function blokCiz(b, x, y, w, alfa) {
    var h = RH;
    cx.globalAlpha = alfa == null ? 1 : alfa;
    yuvarlak(x + 1.5, y + 1.5, w - 3, h - 3, 6); cx.fillStyle = b.renk; cx.fill();
    cx.fillStyle = "rgba(0,0,0,.18)"; cx.fillRect(x + 3, y + h - 6, w - 6, 3);
    cx.fillStyle = "rgba(255,255,255,.22)"; cx.fillRect(x + 4, y + 3, w - 8, 2);
    if (b.tas && !G.lv.gizli) { // çatlak
      cx.strokeStyle = "rgba(0,0,0,.35)"; cx.lineWidth = 1.2; cx.beginPath();
      cx.moveTo(x + w * 0.2, y + 4); cx.lineTo(x + w * 0.3, y + h / 2); cx.lineTo(x + w * 0.22, y + h - 5); cx.stroke();
    }
    etiket(b.l, b.k, x, y, w, h);
    cx.globalAlpha = 1;
  }
  function etiketGen(b) { cx.font = "700 14px Inter, system-ui, sans-serif"; return Math.max(cx.measureText(b.l).width + 16, RH * 1.6); }
  function ciz() {
    if (!W) return;
    var hpx = RH * SATIR, now = performance.now(), c = G ? G.c : seviye().c, cw = W / c;
    cx.fillStyle = "#18202e"; cx.fillRect(0, 0, W, hpx);
    cx.fillStyle = "rgba(255,255,255,.045)";
    for (var i = 1; i < c; i++) cx.fillRect(Math.round(i * cw), 0, 1, hpx);
    cx.fillStyle = "rgba(255,255,255,.35)";
    for (i = 0; i <= c; i++) cx.fillRect(Math.min(W - 2, Math.round(i * cw)), hpx - 5, 2, 5);
    cx.fillStyle = "rgba(240,80,80,.5)"; cx.fillRect(0, RH, W, 1);
    if (!G) return;
    var g = izgara();
    G.bl.forEach(function (b) {
      var w = b.w * cw;
      if (b.acil) { var p = Math.min(1, (now - b.acil) / 260); if (p >= 1) b.acil = 0; else w = etiketGen(b) + (w - etiketGen(b)) * p; }
      blokCiz(b, b.x * cw, b.y * RH, w);
    });
    if (G.temiz) {
      var p = (now - G.temiz.t0) / 520;
      cx.fillStyle = "rgba(255,255,255," + (0.85 * (1 - Math.abs(Math.sin(p * Math.PI * 3)) * 0.5) * (1 - p)) + ")";
      G.temiz.rows.forEach(function (y) { cx.fillRect(0, y * RH, W, RH); });
    }
    var d = G.dus;
    if (d && (G.durum === "oyun" || G.durum === "dur")) {
      var gy = inYer(g);
      if (G.lv.gizli) {
        var tw = Math.min(etiketGen(d), W - d.x * cw);
        cx.strokeStyle = "rgba(255,255,255,.5)"; cx.setLineDash([4, 4]); cx.beginPath();
        cx.moveTo(d.x * cw + 1, d.y * RH + RH); cx.lineTo(d.x * cw + 1, gy * RH + RH); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = "rgba(255,255,255,.6)"; cx.beginPath(); cx.moveTo(d.x * cw, gy * RH + RH); cx.lineTo(d.x * cw + 8, gy * RH + RH); cx.lineTo(d.x * cw, gy * RH + RH - 8); cx.fill();
        blokCiz({ l: d.l, k: d.l, renk: d.renk }, d.x * cw, d.y * RH, tw);
        cx.strokeStyle = "rgba(255,255,255,.9)"; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(d.x * cw + 1, d.y * RH + 3); cx.lineTo(d.x * cw + 1, d.y * RH + RH - 3); cx.stroke();
      } else {
        if (gy > d.y) { yuvarlak(d.x * cw + 2, gy * RH + 2, d.w * cw - 4, RH - 4, 6); cx.strokeStyle = "rgba(255,255,255,.4)"; cx.lineWidth = 1.5; cx.setLineDash([5, 4]); cx.stroke(); cx.setLineDash([]); }
        blokCiz(d, d.x * cw, d.y * RH, d.w * cw);
      }
    }
    if (G.durum === "patlat") {
      var nab = 0.35 + 0.2 * Math.sin(now / 120);
      cx.fillStyle = "rgba(230,60,60," + nab + ")"; cx.fillRect(0, G.sec * RH, W, RH);
      cx.strokeStyle = "#ff6b6b"; cx.lineWidth = 2; cx.strokeRect(1, G.sec * RH + 1, W - 2, RH - 2);
    }
    G.efekt = G.efekt.filter(function (e) { return now - e.t0 < 1600; });
    G.efekt.forEach(function (e) {
      var p = (now - e.t0) / 1600, y = e.y * RH + RH / 2 - p * RH * 1.6;
      cx.globalAlpha = Math.min(1, (1 - p) * 2);
      cx.textAlign = "center"; cx.textBaseline = "middle";
      var px = e.buyuk ? Math.min(26, RH * 0.9) : Math.min(17, RH * 0.6);
      cx.font = "800 " + px + "px Inter, system-ui, sans-serif";
      while (cx.measureText(e.m).width > W - 16 && px > 9) { px--; cx.font = "800 " + px + "px Inter, system-ui, sans-serif"; }
      var x = e.x != null ? Math.max(20, Math.min(W - 20, e.x * cw)) : W / 2;
      cx.lineWidth = 4; cx.strokeStyle = "rgba(0,0,0,.6)"; cx.strokeText(e.m, x, y);
      cx.fillStyle = e.buyuk ? "#ffd54a" : "#b9f6ca"; cx.fillText(e.m, x, y);
      cx.globalAlpha = 1;
    });
  }
  var son = performance.now();
  function dongu(now) {
    var dt = Math.min(100, now - son); son = now;
    if (G && G.durum === "oyun" && G.dus) {
      G.acc += dt;
      if (G.acc >= hiz()) { G.acc = 0; asagi(); }
    }
    ciz();
    requestAnimationFrame(dongu);
  }

  // ---- Olaylar ----
  function eylem(ad) {
    if (ad === "sol") kay(-1); else if (ad === "sag") kay(1);
    else if (ad === "asagi") { if (G && G.durum === "oyun" && G.dus) { G.puan += 1; asagi(); durumYaz(); } }
    else if (ad === "indir") { indir(); durumYaz(); }
    else if (ad === "cop") cop();
    else if (ad === "patlat") { if (G && G.durum === "patlat") patlatOnay(); else patlatBasla(); }
  }
  function girisPerde() {
    var lv = seviye();
    perdeAc('<div class="ku-sonuc"><b>🧱 ' + konu().ad + ' ' + K.sv + ' · ' + lv.ad + '</b>' +
      '<span>Bloğun boyu, üstündeki sayı kadardır. Satırı tam doldur: toplam <b>' + lv.h + '</b> olunca satır patlar.</span>' +
      '<small>' + lv.i + '</small><button type="button" class="btn birincil" data-basla>▶ Başla</button></div>');
  }
  function ayarDegis() { G = null; boyutla(); durumYaz(); girisPerde(); mesaj(""); }
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-basla")) { yeniOyun(); return; }
    if (b.hasAttribute("data-devam")) { duraklat(false); return; }
    if (b.hasAttribute("data-dur")) { duraklat(!(G && G.durum === "dur")); return; }
    if (b.hasAttribute("data-ses")) { K.ses = !K.ses; yaz(); durumYaz(); return; }
    if (b.hasAttribute("data-kn")) { K.kn = b.getAttribute("data-kn"); K.sv = 1; yaz(); ayarDegis(); return; }
    if (b.hasAttribute("data-sv")) { K.sv = +b.getAttribute("data-sv"); yaz(); ayarDegis(); return; }
    if (b.hasAttribute("data-is")) eylem(b.getAttribute("data-is"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    if (!G || G.durum === "bitti") { if (e.key === "Enter" && !perde.hidden && perde.querySelector("[data-basla]")) { e.preventDefault(); yeniOyun(); } return; }
    var k = e.key;
    if (G.durum === "patlat") {
      if (k === "ArrowUp" || k === "w" || k === "W") patlatSec(G.sec - 1);
      else if (k === "ArrowDown" || k === "s" || k === "S") patlatSec(G.sec + 1);
      else if (k === "Enter" || k === " " || k === "b" || k === "B") patlatOnay();
      else if (k === "Escape") patlatIptal();
      else return;
      e.preventDefault(); return;
    }
    if (k === "p" || k === "P" || k === "Escape") { e.preventDefault(); duraklat(G.durum !== "dur"); return; }
    if (G.durum !== "oyun") return;
    var es = { ArrowLeft: "sol", a: "sol", A: "sol", ArrowRight: "sag", d: "sag", D: "sag", ArrowDown: "asagi", s: "asagi", S: "asagi", " ": "indir", ArrowUp: "indir", w: "indir", W: "indir", c: "cop", C: "cop", x: "cop", X: "cop", b: "patlat", B: "patlat" }[k];
    if (es) { e.preventDefault(); eylem(es); }
  });
  var dokun = null;
  tuval.addEventListener("pointerdown", function (e) {
    if (!G) return;
    var r = tuval.getBoundingClientRect();
    if (G.durum === "patlat") { patlatSec(Math.floor((e.clientY - r.top) / RH)); patlatOnay(); return; }
    if (G.durum !== "oyun" || !G.dus) return;
    dokun = { x: e.clientX, y: e.clientY, bx: G.dus.x, t: performance.now(), dus: G.dus };
    try { tuval.setPointerCapture(e.pointerId); } catch (er) {}
  });
  tuval.addEventListener("pointermove", function (e) {
    if (!dokun || !G || G.dus !== dokun.dus) return;
    var hedef = dokun.bx + Math.round((e.clientX - dokun.x) / (W / G.c));
    while (G.dus.x < hedef && kay(1)) {}
    while (G.dus.x > hedef && kay(-1)) {}
  });
  tuval.addEventListener("pointerup", function (e) {
    if (!dokun) return;
    var dy = e.clientY - dokun.y, dx = e.clientX - dokun.x, ayni = G && G.dus === dokun.dus;
    if (ayni && dy > 45 && dy > Math.abs(dx) * 1.5) { indir(); durumYaz(); }
    dokun = null;
  });
  tuval.addEventListener("pointercancel", function () { dokun = null; });
  document.addEventListener("visibilitychange", function () { if (document.hidden) duraklat(true); });
  window.addEventListener("kk-kart", function () { duraklat(true); });
  window.addEventListener("resize", boyutla);

  durumYaz(); boyutla(); girisPerde();
  requestAnimationFrame(dongu);
  window.KK_KULE = { KONULAR: KONULAR, K: K, G: function () { return G; }, ciz: ciz };
})();
