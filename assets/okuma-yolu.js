// 📈 Günlük Okuma Yolu (konusma.html, "Okuma Yolu" sekmesi): her gün bir seviye; metin cümle cümle sesli okunur,
// tarayıcının konuşma tanıması (assets/konus.js → KK_KONUS) karşılaştırır; her cümle %100 doğru okununca yeşil olur,
// bütün cümleler yeşil olunca sonraki seviye açılır. Yollar: 📖 Hikâyeler ve Masallar (data/okuma-genel.js), 📐 Matematik (data/okuma-mat.js).
// Veri: window.KK_OKUMA[yol] = { seviyeler: [{ b, tr, yeni: [[kelime, anlam]], c: [[İngilizce, Türkçe, matematik yazılışı?]], serbest? }] }
// Kayıt sadece cihazda: kk-okuma-v1 = { sec, hiz, tr, seri: { son, n }, y: { yol: { acik: açık son seviye (0'dan), bitti: { i: tarih }, yesil: { i: [cümle no] } } } }
// Olaylar: olay/konusma/yol-<yol>-<n>, olay/konusma/yol-bitti-<yol>-<n>. Adres: konusma.html#yol-mat-5 o seviyeyi açar (açıksa).
(function () {
  "use strict";
  var K = window.KK_KONUS;
  if (!K || !document.getElementById("oy-giris")) return;
  var DIL = "en-US", DEPO = "kk-okuma-v1";
  var HIZ = { yavas: 0.7, normal: 0.9, hizli: 1.05 };
  var YOLLAR = [
    { id: "genel", ikon: "📖", ad: "Hikâyeler ve Masallar", aciklama: "Kısa hikâyelerle başlar; Ezop masalları, Nasreddin Hoca ve klasik masallarla devam eder. Metinler her gün biraz uzar.", dosya: "data/okuma-genel.js" },
    { id: "mat", ikon: "📐", ad: "Matematik", aciklama: "Matematiği İngilizce sesli okumayı öğren: sayılardan fonksiyonlara, limitten türeve ve integrale. Her ifadenin üstünde matematik yazılışı var.", dosya: "data/okuma-mat.js" }
  ];
  var SURUM = (function () { var s = document.currentScript && document.currentScript.src.match(/[?&]v=([^&]+)/); return s ? s[1] : "1"; })();
  function $(id) { return document.getElementById(id); }
  function el(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi != null) e.textContent = yazi; return e; }
  function say(yol, baslik) { if (window.KK_SAY) window.KK_SAY(yol, baslik); }
  function oku() { try { return JSON.parse(localStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  var ayar = oku();
  if (!HIZ[ayar.hiz]) ayar.hiz = "normal";
  if (ayar.tr == null) ayar.tr = true;
  ayar.y = ayar.y || {}; ayar.seri = ayar.seri || { son: "", n: 0 };
  if (!YOLLAR.some(function (y) { return y.id === ayar.sec; })) ayar.sec = "genel";
  function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(ayar)); } catch (e) { /* özel pencere */ } }
  function kayit(yol) { var k = ayar.y[yol] = ayar.y[yol] || {}; if (k.acik == null) k.acik = 0; k.bitti = k.bitti || {}; k.yesil = k.yesil || {}; return k; }
  function gun(fark) { var t = new Date(Date.now() + (fark || 0) * 864e5); return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
  function seriIsle() {
    var b = gun(0);
    if (ayar.seri.son === b) return;
    ayar.seri.n = ayar.seri.son === gun(-1) ? ayar.seri.n + 1 : 1;
    ayar.seri.son = b;
  }
  function seriSayi() { return ayar.seri.son === gun(0) || ayar.seri.son === gun(-1) ? ayar.seri.n : 0; }
  function yolBul(id) { return YOLLAR.filter(function (y) { return y.id === id; })[0]; }
  function veri(id) { return window.KK_OKUMA && window.KK_OKUMA[id]; }

  // ---- Sesler (Web Audio, dosya yok) ----
  var ses = null;
  function ton(fr, bas, sure, tip, guc) {
    try {
      ses = ses || new (window.AudioContext || window.webkitAudioContext)();
      var o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime + bas;
      o.type = tip || "sine"; o.frequency.value = fr;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(g); g.connect(ses.destination); o.start(t); o.stop(t + sure + 0.05);
    } catch (e) { /* ses yoksa sessiz devam */ }
  }
  function dogruSes() { ton(660, 0, 0.15, "triangle"); ton(990, 0.1, 0.25, "triangle"); }
  function bitisSes() { [523, 659, 784, 1047, 1319].forEach(function (f, i) { ton(f, i * 0.11, 0.32, "triangle", 0.18); }); }

  // ---- Veri yükleme (yol seçilince) ----
  var yukleniyor = {};
  function yukle(id, bitince) {
    if (veri(id)) { bitince(); return; }
    (yukleniyor[id] = yukleniyor[id] || []).push(bitince);
    if (yukleniyor[id].length > 1) return;
    var sc = document.createElement("script");
    sc.src = yolBul(id).dosya + "?v=" + SURUM;
    sc.onload = function () { var l = yukleniyor[id] || []; yukleniyor[id] = null; l.forEach(function (f) { f(); }); };
    sc.onerror = function () { yukleniyor[id] = null; $("oy-harita").textContent = "Metinler yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile."; };
    document.head.appendChild(sc);
  }

  // ---- Giriş: yol seçimi, özet, harita ----
  function giris() {
    var yd = $("oy-yollar"); yd.textContent = "";
    YOLLAR.forEach(function (y) {
      var k = kayit(y.id), n = Object.keys(k.bitti).length;
      var b = el("button", "oy-yol"); b.type = "button";
      b.setAttribute("aria-pressed", String(y.id === ayar.sec));
      b.appendChild(el("span", "oy-yol-ikon", y.ikon));
      var m = el("span", "oy-yol-yazi");
      m.appendChild(el("strong", "", y.ad));
      m.appendChild(el("small", "", n ? n + " / 50 seviye bitti" : "50 seviye"));
      b.appendChild(m);
      b.addEventListener("click", function () { ayar.sec = y.id; kaydet(); giris(); });
      yd.appendChild(b);
    });
    var y = yolBul(ayar.sec);
    $("oy-yol-aciklama").textContent = y.aciklama;
    $("oy-harita").textContent = "Yükleniyor…";
    $("oy-ozet").textContent = "";
    yukle(y.id, function () { if (ayar.sec === y.id) haritaCiz(y); });
  }
  function haritaCiz(y) {
    var V = veri(y.id), k = kayit(y.id), sv = V.seviyeler, n = sv.length;
    if (k.acik > n - 1) k.acik = n - 1;
    var oz = $("oy-ozet"); oz.textContent = "";
    var bugun = Math.min(k.acik, n - 1);
    var hepsi = Object.keys(k.bitti).length >= n;
    var ana = el("button", "btn primary oy-bugun"); ana.type = "button";
    ana.textContent = hepsi ? "🏆 Bütün yolu bitirdin! Tekrar için bir seviye seç" : "▶ Bugünkü seviye: " + (bugun + 1) + " · " + sv[bugun].b;
    if (!hepsi) ana.addEventListener("click", function () { seviyeAc(y.id, bugun); });
    else ana.disabled = true;
    oz.appendChild(ana);
    var s = seriSayi();
    oz.appendChild(el("p", "oy-seri", (s ? "🔥 " + s + " gün art arda çalıştın · " : "") + Object.keys(k.bitti).length + " / " + n + " seviye bitti"));
    var h = $("oy-harita"); h.textContent = "";
    sv.forEach(function (o, i) {
      var b = el("button", "oy-kare"); b.type = "button";
      var bitti = !!k.bitti[i], acik = i <= k.acik, yesil = (k.yesil[i] || []).length;
      b.appendChild(el("span", "oy-kare-no", bitti ? "✓" : acik ? String(i + 1) : "🔒"));
      if (bitti) b.classList.add("oy-bitti");
      else if (acik) b.classList.add("oy-acik");
      else b.classList.add("oy-kilitli");
      if (i === bugun && !bitti) b.classList.add("oy-simdiki");
      if (!bitti && acik && yesil) b.appendChild(el("span", "oy-kare-ilerleme", yesil + "/" + o.c.length));
      b.title = "Seviye " + (i + 1) + " · " + o.b + (bitti ? " · bitti" : acik ? "" : " · önceki seviyeyi bitirince açılır");
      b.setAttribute("aria-label", b.title);
      if (acik || bitti) b.addEventListener("click", function () { seviyeAc(y.id, i); });
      else b.disabled = true;
      h.appendChild(b);
    });
  }

  // ---- Seviye ekranı ----
  // L: { yol, i, o (seviye), yesil: { cümle no: true }, cur, calisiyor, tekrar (biten seviyeyi yeniden okuma) }
  var L = null, bekle = null;
  function seviyeAc(yol, i) {
    var V = veri(yol);
    if (!V) { yukle(yol, function () { seviyeAc(yol, i); }); return; }
    var k = kayit(yol), o = V.seviyeler[i];
    if (!o || i > k.acik && !k.bitti[i]) return;
    var y = {};
    (k.yesil[i] || []).forEach(function (j) { y[j] = true; });
    L = { yol: yol, i: i, o: o, yesil: k.bitti[i] ? {} : y, cur: 0, calisiyor: false, tekrar: !!k.bitti[i] };
    say("konusma/yol-" + yol + "-" + (i + 1), "Okuma Yolu: " + yolBul(yol).ad + " " + (i + 1));
    $("kn-giris").hidden = true; $("kn-oyna").hidden = true; $("oy-oyna").hidden = false;
    $("oy-baslik").textContent = "Seviye " + (i + 1) + " · " + o.b;
    $("oy-alt").textContent = yolBul(yol).ikon + " " + yolBul(yol).ad + " · " + o.tr + " · " + o.c.length + " cümle";
    yeniCiz(); ayarCiz(); satirlarCiz();
    durum("bekle");
    history.replaceState(null, "", "#yol-" + yol + "-" + (i + 1));
    window.scrollTo(0, 0);
  }
  function kapat() {
    dur();
    L = null;
    $("oy-oyna").hidden = true; $("kn-giris").hidden = false;
    if (location.hash) history.replaceState(null, "", location.pathname);
    giris();
  }
  function dur() { clearTimeout(bekle); K.sus(); K.durdur(); if (L) L.calisiyor = false; }
  function yeniCiz() {
    var d = $("oy-yeni"); d.textContent = "";
    if (!L.o.yeni || !L.o.yeni.length) { d.hidden = true; return; }
    d.hidden = false;
    d.appendChild(el("span", "oy-yeni-baslik", "🆕 Yeni kelimeler (dokun, dinle):"));
    L.o.yeni.forEach(function (w) {
      var b = el("button", "oy-yeni-kelime"); b.type = "button";
      var e = el("strong", "", w[0]); e.setAttribute("lang", "en"); b.appendChild(e);
      b.appendChild(el("small", "", w[1]));
      b.addEventListener("click", function () { K.oku(w[0], DIL, 0.75); });
      d.appendChild(b);
    });
  }
  function ayarCiz() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-oy-hiz]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-oy-hiz") === ayar.hiz));
    });
    $("oy-tr").setAttribute("aria-pressed", String(ayar.tr));
    $("oy-tr").textContent = ayar.tr ? "🇹🇷 Türkçesi: Açık" : "🇹🇷 Türkçesi: Kapalı";
    $("oy-oyna").classList.toggle("tr-gizli", !ayar.tr);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-oy-hiz]"), function (b) {
    b.addEventListener("click", function () { ayar.hiz = b.getAttribute("data-oy-hiz"); kaydet(); ayarCiz(); });
  });
  $("oy-tr").addEventListener("click", function () { ayar.tr = !ayar.tr; kaydet(); ayarCiz(); });

  function satirlarCiz() {
    var l = $("oy-satirlar"); l.textContent = "";
    L.o.c.forEach(function (c, i) {
      var r = el("div", "kn-satir oy-satir" + (L.yesil[i] ? " yesil" : "")); r.id = "oy-s" + i;
      if (c[2]) { var m = el("div", "oy-mat"); m.innerHTML = c[2]; r.appendChild(m); }
      var en = el("span", "kn-en"); en.setAttribute("lang", "en"); en.textContent = c[0];
      if (L.yesil[i]) en.classList.add("kn-ok");
      var tik = el("button", "kn-dinle-tek", "🔈"); tik.type = "button"; tik.title = "Bu cümleyi dinle"; tik.setAttribute("aria-label", "Bu cümleyi dinle");
      tik.addEventListener("click", function (e) { e.stopPropagation(); if (L && !L.calisiyor) K.oku(c[0], DIL, HIZ[ayar.hiz]); });
      var ust = el("span", "kn-en-satir"); ust.appendChild(en); ust.appendChild(tik);
      r.appendChild(ust);
      r.appendChild(el("span", "kn-tr", c[1]));
      r.title = "Bu cümleyi okumak için dokun";
      r.addEventListener("click", function () { if (!L) return; dur(); L.calisiyor = true; L.cur = i; dinleCumle(i, true); });
      l.appendChild(r);
    });
    ilerlemeYaz();
  }
  function yesilSayi() { return Object.keys(L.yesil).length; }
  function ilerlemeYaz() {
    var n = L.o.c.length, y = yesilSayi();
    $("oy-ilerleme-cubuk").style.width = Math.round(y / n * 100) + "%";
    $("oy-ilerleme-yazi").textContent = (L.tekrar ? "🔁 Tekrar okuma · " : "") + y + " / " + n + " cümle yeşil";
  }
  function isaretle(i) {
    Array.prototype.forEach.call(document.querySelectorAll(".oy-satir"), function (r, j) { r.classList.toggle("simdi", j === i); });
    var r = $("oy-s" + i);
    if (r) {
      var b = r.getBoundingClientRect();
      if (b.top < 80 || b.bottom > window.innerHeight - 170) r.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
  function boya(i, sonuc) {
    var en = document.querySelector("#oy-s" + i + " .kn-en"); en.textContent = ""; en.classList.remove("kn-ok");
    sonuc.forEach(function (x, j) {
      if (j) en.appendChild(document.createTextNode(" "));
      en.appendChild(el("span", x.ok ? "kn-ok" : "kn-hata", x.w));
    });
  }
  function siradaki(bas) {
    var n = L.o.c.length;
    for (var k = 0; k < n; k++) { var j = (bas + k) % n; if (!L.yesil[j]) return j; }
    return -1;
  }

  function durum(tur, yazi) {
    var k = $("oy-durum");
    k.className = "kn-durum " + tur;
    $("oy-durum-yazi").textContent = yazi || "";
    var g = {};
    if (tur === "bekle") {
      var kalan = L.o.c.length - yesilSayi();
      $("oy-durum-yazi").textContent = L.tekrar ? "Bu seviyeyi bitirdin. İstersen yeniden oku; diksiyonun her seferinde daha iyi olur."
        : kalan === L.o.c.length ? "Önce metni dinleyebilir, sonra cümle cümle sesli okuyabilirsin. Her cümle %100 doğru olunca yeşil olur."
          : "Kaldığın yerden devam et: " + kalan + " cümle kaldı.";
      g.basla = true; g.hepsi = true;
    } else if (tur === "okuyor" || tur === "dinliyor") g.dur = true;
    else if (tur === "sonuc") { g.bir = K.var; g.dinle = true; g.sonraki = L.o.c.length - yesilSayi() > 1; }
    else if (tur === "mikyok") { g.dinle = true; g.sonraki = true; }
    else if (tur === "dokun") { g.soyle = true; g.dinle = true; }
    else if (tur === "bitti") { g.ileri = L.i + 1 < veri(L.yol).seviyeler.length; g.harita = true; }
    $("oy-basla").hidden = !g.basla;
    $("oy-basla").textContent = L.tekrar && !yesilSayi() ? "🔁 Yeniden oku" : yesilSayi() ? "🎤 Okumaya devam et" : "🎤 Okumaya başla";
    $("oy-hepsi").hidden = !g.hepsi;
    $("oy-bir").hidden = !g.bir;
    $("oy-dinle").hidden = !g.dinle;
    $("oy-sonraki").hidden = !g.sonraki;
    $("oy-durdur").hidden = !g.dur;
    $("oy-soyle").hidden = !g.soyle;
    $("oy-ileri").hidden = !g.ileri;
    $("oy-harita-don").hidden = !g.harita;
  }

  function basla() {
    dur();
    var j = siradaki(0);
    if (j < 0) { L.yesil = {}; L.tekrar = true; satirlarCiz(); j = 0; }
    L.calisiyor = true; L.cur = j;
    dinleCumle(j);
  }
  function hepsiniDinle() {
    dur();
    L.calisiyor = true;
    var i = 0;
    (function sira() {
      if (!L || !L.calisiyor) return;
      if (i >= L.o.c.length) { L.calisiyor = false; isaretle(-1); durum("bekle"); return; }
      isaretle(i);
      durum("okuyor", "🔈 Dinle… (" + (i + 1) + " / " + L.o.c.length + ")");
      K.oku(L.o.c[i][0], DIL, HIZ[ayar.hiz], function () { i++; if (L && L.calisiyor) bekle = setTimeout(sira, 350); });
    })();
  }
  // elle: öğrenci dokunarak başlattı (Safari dokunmadan mikrofonu açmayabilir)
  function dinleCumle(i, elle) {
    if (!L || !L.calisiyor) return;
    var c = L.o.c[i];
    isaretle(i);
    if (!K.var) { durum("mikyok", "🎤 Bu tarayıcı konuşmayı tanıyamıyor; seviyeyi geçmek için mikrofonla okuman gerekiyor (Chrome önerilir). Şimdilik dinleyip sesli tekrar edebilirsin."); return; }
    durum("dinliyor", "🎤 Dinliyorum… " + (i + 1) + ". cümleyi şimdi oku.");
    K.dinle(DIL, function (r) {
      if (!L || !L.calisiyor || L.cur !== i) return;
      if (!r.ok) {
        if (r.hata === "izin" && elle !== true) { durum("dokun", "🎤 Okumak için düğmeye dokun."); return; }
        if (r.hata === "izin" || r.hata === "servis" || r.hata === "yok") { K.var = false; durum("mikyok", K.hataYazi(r)); return; }
        durum("sonuc", K.hataYazi(r));
        return;
      }
      var enIyi = null, oran = -1;
      var sb = (L.o.serbest || []).map(function (w) { return K.sade(w, DIL); });
      r.metinler.forEach(function (m) {
        var x = K.cumleKarsilastir(c[0], m, DIL);
        x.forEach(function (y) { if (!y.ok && sb.indexOf(K.sade(y.w, DIL)) >= 0) y.ok = true; });
        var o = x.filter(function (y) { return y.ok; }).length / x.length;
        if (o > oran) { oran = o; enIyi = x; }
      });
      boya(i, enIyi);
      var yuzde = Math.round(oran * 100);
      if (yuzde === 100) {
        L.yesil[i] = true;
        $("oy-s" + i).classList.add("yesil");
        seriIsle();
        if (!L.tekrar) { kayit(L.yol).yesil[L.i] = Object.keys(L.yesil).map(Number); }
        kaydet();
        ilerlemeYaz();
        dogruSes();
        var j = siradaki(i + 1);
        if (j < 0) { seviyeBitti(); return; }
        durum("tamam", "✓ Mükemmel! Sıradaki cümle…");
        bekle = setTimeout(function () { if (L && L.calisiyor) { L.cur = j; dinleCumle(j); } }, 1000);
      } else {
        var kac = enIyi.filter(function (y) { return !y.ok; }).length;
        durum("sonuc", "%" + yuzde + " doğru. Kırmızı " + (kac === 1 ? "kelimeyi" : kac + " kelimeyi") + " dinle ve cümleyi bir daha oku. Yeşil olması için hepsi doğru olmalı.");
      }
    });
  }
  function seviyeBitti() {
    L.calisiyor = false;
    isaretle(-1);
    var k = kayit(L.yol), ilk = !k.bitti[L.i];
    if (ilk) {
      k.bitti[L.i] = gun(0);
      delete k.yesil[L.i];
      k.acik = Math.max(k.acik, L.i + 1);
      say("konusma/yol-bitti-" + L.yol + "-" + (L.i + 1), "Okuma Yolu bitti: " + yolBul(L.yol).ad + " " + (L.i + 1));
    }
    kaydet();
    bitisSes();
    var son = L.i + 1 >= veri(L.yol).seviyeler.length;
    durum("bitti", "🎉 Seviye " + (L.i + 1) + " tamam! Bütün cümleleri %100 doğru okudun." +
      (son ? " 🏆 Bu yolun son seviyesiydi, tebrikler!" : ilk ? " Seviye " + (L.i + 2) + " açıldı; yarın onunla devam et ya da hemen başla." : ""));
  }

  $("oy-basla").addEventListener("click", function () { if (L) basla(); });
  $("oy-hepsi").addEventListener("click", function () { if (L) hepsiniDinle(); });
  $("oy-bir").addEventListener("click", function () { if (L) { L.calisiyor = true; dinleCumle(L.cur, true); } });
  $("oy-soyle").addEventListener("click", function () { if (L) { L.calisiyor = true; dinleCumle(L.cur, true); } });
  $("oy-dinle").addEventListener("click", function () { if (L) K.oku(L.o.c[L.cur][0], DIL, Math.min(HIZ[ayar.hiz], 0.72)); });
  $("oy-sonraki").addEventListener("click", function () {
    if (!L) return;
    var j = siradaki(L.cur + 1);
    if (j < 0) return;
    dur(); L.calisiyor = true; L.cur = j; dinleCumle(j, true);
  });
  $("oy-durdur").addEventListener("click", function () { if (L) { dur(); durum("bekle"); } });
  $("oy-ileri").addEventListener("click", function () { if (L) { var y = L.yol, i = L.i + 1; dur(); seviyeAc(y, i); } });
  $("oy-harita-don").addEventListener("click", kapat);
  $("oy-geri").addEventListener("click", function (e) { e.preventDefault(); kapat(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && L && L.calisiyor) { dur(); durum("bekle"); } });

  window.KK_YOL = { giris: giris };
  if (!$("oy-giris").hidden) giris();
  // Adres: konusma.html#yol-mat-5
  if (location.hash === "#yol" && window.KK_KN_SEKME) { window.KK_KN_SEKME("yol"); history.replaceState(null, "", location.pathname); }
  var h = (location.hash || "").match(/^#yol-([a-z]+)-(\d+)$/);
  if (h && yolBul(h[1])) {
    if (window.KK_KN_SEKME) window.KK_KN_SEKME("yol");
    ayar.sec = h[1]; kaydet();
    yukle(h[1], function () { seviyeAc(h[1], +h[2] - 1); });
  }
})();
