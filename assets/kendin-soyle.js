// 🇹🇷→🇬🇧 Kendin Söyle (konusma.html, "Kendin Söyle" sekmesi): ekranda Türkçe cümle; öğrenci İngilizcesini kendisi kurup söyler.
// Tarayıcının konuşma tanıması (assets/konus.js → KK_KONUS) söyleneni kabul edilen İngilizce hâllerle karşılaştırır; en iyi eşleşen hâlde
// doğru kelimeler yeşil görünür, eksikler boş (_____) kalır (cevap ele verilmez). 💡 İpucu her basışta bir kelime açar; 3 denemeden sonra
// 👀 Cevabı göster çıkar. Cümle %100 olunca yeşil; 10 cümlenin hepsi yeşil olunca sonraki seviye açılır. Mikrofon yoksa (Firefox, Mac Safari)
// yazarak cevaplanır, aynı karşılaştırma.
// Veri (data/kendin-soyle.js, seçilince yüklenir): window.KK_KENDIN = { seviyeler: [{ b, tr, kalip, c: [[Türkçe, ana İngilizce, başka doğru hâller…]] }] }
// Kayıt sadece cihazda: kk-kendin-v1 = { hiz, seri: { son, n }, acik, bitti: { i: tarih }, yesil: { i: [cümle no] } }
// Olaylar: olay/konusma/kendin-<n>, olay/konusma/kendin-bitti-<n>. Adres: konusma.html#kendin (sekme), #kendin-5 (seviye, açıksa).
(function () {
  "use strict";
  var K = window.KK_KONUS;
  if (!K || !document.getElementById("ks-giris")) return;
  var DIL = "en-US", DEPO = "kk-kendin-v1", DOSYA = "data/kendin-soyle.js";
  var SURUM = (function () { var s = document.currentScript && document.currentScript.src.match(/[?&]v=([^&]+)/); return s ? s[1] : "1"; })();
  function $(id) { return document.getElementById(id); }
  function el(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi != null) e.textContent = yazi; return e; }
  function say(yol, baslik) { if (window.KK_SAY) window.KK_SAY(yol, baslik); }
  function oku() { try { return JSON.parse(localStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  var ayar = oku();
  ayar.seri = ayar.seri || { son: "", n: 0 }; ayar.bitti = ayar.bitti || {}; ayar.yesil = ayar.yesil || {};
  if (ayar.acik == null) ayar.acik = 0;
  function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(ayar)); } catch (e) { /* özel pencere */ } }
  function gun(fark) { var t = new Date(Date.now() + (fark || 0) * 864e5); return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
  function seriIsle() { var b = gun(0); if (ayar.seri.son === b) return; ayar.seri.n = ayar.seri.son === gun(-1) ? ayar.seri.n + 1 : 1; ayar.seri.son = b; }
  function seriSayi() { return ayar.seri.son === gun(0) || ayar.seri.son === gun(-1) ? ayar.seri.n : 0; }
  function veri() { return window.KK_KENDIN; }

  var ses = null;
  function ton(fr, bas, sure, tip, guc) {
    try {
      ses = ses || new (window.AudioContext || window.webkitAudioContext)();
      var o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime + bas;
      o.type = tip || "sine"; o.frequency.value = fr;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(g); g.connect(ses.destination); o.start(t); o.stop(t + sure + 0.05);
    } catch (e) { /* sessiz */ }
  }
  function dogruSes() { ton(660, 0, 0.15, "triangle"); ton(990, 0.1, 0.25, "triangle"); }
  function bitisSes() { [523, 659, 784, 1047, 1319].forEach(function (f, i) { ton(f, i * 0.11, 0.32, "triangle", 0.18); }); }

  var bekleyen = null;
  function yukle(bitince) {
    if (veri()) { bitince(); return; }
    if (bekleyen) { bekleyen.push(bitince); return; }
    bekleyen = [bitince];
    var sc = document.createElement("script");
    sc.src = DOSYA + "?v=" + SURUM;
    sc.onload = function () { var l = bekleyen || []; bekleyen = null; l.forEach(function (f) { f(); }); };
    sc.onerror = function () { bekleyen = null; $("ks-harita").textContent = "Cümleler yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile."; };
    document.head.appendChild(sc);
  }

  // ---- Giriş: özet + 50 karelik harita ----
  function giris() {
    $("ks-harita").textContent = "Yükleniyor…"; $("ks-ozet").textContent = "";
    yukle(haritaCiz);
  }
  function haritaCiz() {
    var sv = veri().seviyeler, n = sv.length;
    if (ayar.acik > n - 1) ayar.acik = n - 1;
    var bitenSayi = Object.keys(ayar.bitti).length, hepsi = bitenSayi >= n, bugun = ayar.acik;
    var oz = $("ks-ozet"); oz.textContent = "";
    var ana = el("button", "btn primary oy-bugun"); ana.type = "button";
    ana.textContent = hepsi ? "🏆 Hepsini bitirdin! Tekrar için bir seviye seç" : "▶ Bugünkü seviye: " + (bugun + 1) + " · " + sv[bugun].tr;
    if (hepsi) ana.disabled = true; else ana.addEventListener("click", function () { seviyeAc(bugun); });
    oz.appendChild(ana);
    var s = seriSayi();
    oz.appendChild(el("p", "oy-seri", (s ? "🔥 " + s + " gün art arda çalıştın · " : "") + bitenSayi + " / " + n + " seviye bitti"));
    var h = $("ks-harita"); h.textContent = "";
    sv.forEach(function (o, i) {
      var b = el("button", "oy-kare"); b.type = "button";
      var bitti = !!ayar.bitti[i], acik = i <= ayar.acik, y = (ayar.yesil[i] || []).length;
      b.appendChild(el("span", "oy-kare-no", bitti ? "✓" : acik ? String(i + 1) : "🔒"));
      b.classList.add(bitti ? "oy-bitti" : acik ? "oy-acik" : "oy-kilitli");
      if (i === bugun && !bitti) b.classList.add("oy-simdiki");
      if (!bitti && acik && y) b.appendChild(el("span", "oy-kare-ilerleme", y + "/" + o.c.length));
      b.title = "Seviye " + (i + 1) + " · " + o.tr + (bitti ? " · bitti" : acik ? "" : " · önceki seviyeyi bitirince açılır");
      b.setAttribute("aria-label", b.title);
      if (acik || bitti) b.addEventListener("click", function () { seviyeAc(i); }); else b.disabled = true;
      h.appendChild(b);
    });
  }

  // ---- Seviye ekranı ----
  // L: { i, o, yesil: { no: true }, cur, deneme, ipucu (açık kelime sayısı), goster (cevap açıldı), calisiyor, tekrar }
  var L = null, bekle = null;
  function seviyeAc(i) {
    if (!veri()) { yukle(function () { seviyeAc(i); }); return; }
    var o = veri().seviyeler[i];
    if (!o || i > ayar.acik && !ayar.bitti[i]) return;
    var y = {};
    if (!ayar.bitti[i]) (ayar.yesil[i] || []).forEach(function (j) { y[j] = true; });
    L = { i: i, o: o, yesil: y, cur: 0, calisiyor: false, tekrar: !!ayar.bitti[i] };
    say("konusma/kendin-" + (i + 1), "Kendin Söyle " + (i + 1));
    $("kn-giris").hidden = true; $("kn-oyna").hidden = true; $("oy-oyna").hidden = true; $("ks-oyna").hidden = false;
    $("ks-baslik").textContent = "Seviye " + (i + 1) + " · " + o.tr;
    $("ks-alt").textContent = o.b + " · " + o.c.length + " cümle";
    $("ks-kalip").textContent = "🧩 " + o.kalip;
    $("ks-yaz").hidden = K.var;
    history.replaceState(null, "", "#kendin-" + (i + 1));
    var j = siradaki(0);
    cumleAc(j < 0 ? 0 : j);
    window.scrollTo(0, 0);
  }
  function kapat() {
    dur(); L = null;
    $("ks-oyna").hidden = true; $("kn-giris").hidden = false;
    if (location.hash) history.replaceState(null, "", location.pathname);
    giris();
  }
  function dur() { clearTimeout(bekle); K.sus(); K.durdur(); if (L) L.calisiyor = false; }
  function yesilSayi() { return Object.keys(L.yesil).length; }
  function siradaki(bas) {
    var n = L.o.c.length;
    for (var k = 0; k < n; k++) { var j = (bas + k) % n; if (!L.yesil[j]) return j; }
    return -1;
  }
  function noktalarCiz() {
    var d = $("ks-noktalar"); d.textContent = "";
    L.o.c.forEach(function (c, i) {
      var b = el("button", "ks-nokta" + (L.yesil[i] ? " yesil" : "") + (i === L.cur ? " simdi" : ""), String(i + 1)); b.type = "button";
      b.setAttribute("aria-label", (i + 1) + ". cümle" + (L.yesil[i] ? " · doğru" : ""));
      b.addEventListener("click", function () { dur(); cumleAc(i); });
      d.appendChild(b);
    });
    var n = L.o.c.length, y = yesilSayi();
    $("ks-ilerleme-cubuk").style.width = Math.round(y / n * 100) + "%";
    $("ks-ilerleme-yazi").textContent = (L.tekrar ? "🔁 Tekrar · " : "") + y + " / " + n + " cümle doğru";
  }
  function cumleAc(i) {
    L.cur = i; L.deneme = 0; L.ipucu = 0; L.goster = !!L.yesil[i];
    var c = L.o.c[i];
    $("ks-no").textContent = (i + 1) + " / " + L.o.c.length;
    $("ks-tr").textContent = c[0];
    $("ks-duydum").textContent = "";
    $("ks-yaz-kutu").value = "";
    if (L.yesil[i]) cevapYaz(kelimeler(c[1]).map(function (w) { return { w: w, ok: true }; }), true);
    else cevapBos();
    noktalarCiz();
    durum(L.yesil[i] ? "tamam-bekle" : "bekle");
  }
  function kelimeler(s) { return String(s).split(/\s+/).filter(Boolean); }
  // Cevap satırı: doğru (ok) kelimeler görünür, diğerleri boşluk çizgisi; ac: hepsi görünür
  function cevapYaz(x, ac) {
    var p = $("ks-cevap"); p.textContent = "";
    x.forEach(function (y, j) {
      if (j) p.appendChild(document.createTextNode(" "));
      if (y.ok || ac) p.appendChild(el("span", y.ok ? "kn-ok" : "kn-hata", y.w));
      else p.appendChild(el("span", "ks-bos", y.w.replace(/[A-Za-z0-9']/g, "_")));
    });
  }
  function cevapBos() {
    var x = kelimeler(L.o.c[L.cur][1]);
    cevapYaz(x.map(function (w, j) { return { w: w, ok: false, ipucu: j < L.ipucu }; }).map(function (y) { return y.ipucu ? { w: y.w, ok: true } : y; }));
    if (L.ipucu) Array.prototype.forEach.call($("ks-cevap").querySelectorAll(".kn-ok"), function (s) { s.className = "ks-ipucu-kelime"; });
  }

  function durum(tur, yazi) {
    $("ks-durum").className = "kn-durum " + (tur === "tamam-bekle" ? "tamam" : tur);
    var g = {}, son = L.o.c.length - yesilSayi();
    if (tur === "bekle") {
      yazi = yazi || (K.var ? "Türkçe cümlenin İngilizcesini kur ve 🎤 Söyle'ye basıp sesli söyle." : "🎤 Bu tarayıcı konuşmayı tanımıyor (Chrome'da sesli çalışır). Şimdilik İngilizcesini yazarak cevapla; sonra sesli de söyle.");
      g.soyle = K.var; g.ipucu = true; g.sonraki = son > 1 || L.yesil[L.cur] && son > 0;
    } else if (tur === "tamam-bekle") {
      yazi = yazi || "✓ Bu cümleyi doğru söyledin.";
      g.dinle = true; g.soyle = K.var; g.sonraki = son > 0;
    } else if (tur === "dinliyor") g.dur = true;
    else if (tur === "sonuc") { g.soyle = K.var; g.ipucu = !L.goster; g.goster = !L.goster && L.deneme >= 3; g.dinle = L.goster; g.sonraki = son > 1; }
    else if (tur === "dokun") { g.soyle = true; }
    else if (tur === "bitti") { g.ileri = L.i + 1 < veri().seviyeler.length; g.harita = true; }
    $("ks-durum-yazi").textContent = yazi || "";
    [["soyle", "ks-soyle"], ["ipucu", "ks-ipucu"], ["goster", "ks-goster"], ["dinle", "ks-dinle"], ["sonraki", "ks-sonraki"], ["dur", "ks-durdur"], ["ileri", "ks-ileri"], ["harita", "ks-harita-don"]]
      .forEach(function (p) { $(p[1]).hidden = !g[p[0]]; });
    $("ks-soyle").textContent = L.deneme || L.yesil[L.cur] ? "🎤 Bir daha söyle" : "🎤 Söyle";
  }

  // Söylenen/yazılan metni bütün kabul edilen hâllerle karşılaştır; en iyi eşleşmeyi döndür
  function degerlendir(metinler) {
    var c = L.o.c[L.cur], enIyi = null, oran = -1, hedefNo = 1;
    for (var h = 1; h < c.length; h++) {
      metinler.forEach(function (m) {
        var x = K.cumleKarsilastir(c[h], m, DIL);
        var o = x.filter(function (y) { return y.ok; }).length / x.length;
        if (o > oran + 1e-9) { oran = o; enIyi = x; hedefNo = h; }
      });
    }
    return { x: enIyi, oran: oran, hedef: hedefNo };
  }
  function sonucIsle(metinler) {
    var c = L.o.c[L.cur], i = L.cur;
    var r = degerlendir(metinler);
    L.deneme++;
    $("ks-duydum").textContent = (K.var && $("ks-yaz").hidden ? "Duyduğum: " : "Yazdığın: ") + "“" + metinler[0] + "”";
    var yuzde = Math.round(r.oran * 100);
    if (yuzde === 100) {
      L.yesil[i] = true; L.goster = true;
      cevapYaz(r.x, true);
      seriIsle();
      if (!L.tekrar) ayar.yesil[L.i] = Object.keys(L.yesil).map(Number);
      kaydet();
      dogruSes();
      noktalarCiz();
      var ek = r.hedef !== 1 ? " Böyle de söylenir: " + c[1] : "";
      if (siradaki(i + 1) < 0) { seviyeBitti(ek); return; }
      durum("tamam", "✓ Harika, doğru!" + ek);
      L.calisiyor = true;
      // Doğru cümleyi bir kez dinlet, sonra sıradakine geç
      K.oku(c[r.hedef], DIL, 0.9, function () {
        if (!L || !L.calisiyor || L.cur !== i) return;
        bekle = setTimeout(function () { if (L && L.cur === i) { L.calisiyor = false; cumleAc(siradaki(i + 1)); } }, ek ? 2200 : 900);
      });
    } else {
      if (L.goster) cevapYaz(r.x, true); else cevapYaz(r.x, false);
      var kac = r.x.filter(function (y) { return !y.ok; }).length;
      durum("sonuc", "%" + yuzde + " doğru. " + (L.goster ? "Kırmızı kelimelere dikkat edip bir daha söyle." :
        (kac === 1 ? "Bir kelime eksik ya da yanlış" : kac + " kelime eksik ya da yanlış") + "; boşlukları düşün ve bir daha dene." +
        (L.deneme >= 3 ? " Takıldıysan cevabı görebilirsin." : "")));
    }
  }
  function dinle(elle) {
    if (!L) return;
    dur();
    L.calisiyor = true;
    var i = L.cur;
    durum("dinliyor", "🎤 Dinliyorum… İngilizcesini şimdi söyle.");
    K.dinle(DIL, function (r) {
      if (!L || !L.calisiyor || L.cur !== i) return;
      L.calisiyor = false;
      if (!r.ok) {
        if (r.hata === "izin" && elle !== true) { durum("dokun", "🎤 Söylemek için düğmeye dokun."); return; }
        if (r.hata === "izin" || r.hata === "servis" || r.hata === "yok") { K.var = false; $("ks-yaz").hidden = false; durum("bekle", K.hataYazi(r) + " Şimdilik yazarak cevaplayabilirsin."); return; }
        durum(L.deneme ? "sonuc" : "bekle", K.hataYazi(r));
        return;
      }
      sonucIsle(r.metinler);
    });
  }
  function seviyeBitti(ek) {
    L.calisiyor = false;
    var ilk = !ayar.bitti[L.i];
    if (ilk) {
      ayar.bitti[L.i] = gun(0);
      delete ayar.yesil[L.i];
      ayar.acik = Math.max(ayar.acik, L.i + 1);
      say("konusma/kendin-bitti-" + (L.i + 1), "Kendin Söyle bitti " + (L.i + 1));
    }
    kaydet();
    bitisSes();
    var son = L.i + 1 >= veri().seviyeler.length;
    durum("bitti", "🎉 Seviye " + (L.i + 1) + " tamam! 10 cümlenin hepsini doğru kurdun." + (ek || "") +
      (son ? " 🏆 Son seviyeydi, tebrikler!" : ilk ? " Seviye " + (L.i + 2) + " açıldı." : ""));
  }

  $("ks-soyle").addEventListener("click", function () { dinle(true); });
  $("ks-ipucu").addEventListener("click", function () {
    if (!L || L.goster) return;
    var n = kelimeler(L.o.c[L.cur][1]).length;
    L.ipucu = Math.min(L.ipucu + 1, Math.max(n - 1, 1));
    cevapBos();
    durum(L.deneme ? "sonuc" : "bekle", "💡 İlk " + L.ipucu + " kelime açıldı. Cümlenin tamamını söyle.");
  });
  $("ks-goster").addEventListener("click", function () {
    if (!L) return;
    L.goster = true;
    var c = L.o.c[L.cur];
    cevapYaz(kelimeler(c[1]).map(function (w) { return { w: w, ok: true }; }), true);
    durum("sonuc", "Cevap: dinle ve şimdi kendin söyle. Yeşil olması için cümlenin tamamı doğru olmalı.");
    K.oku(c[1], DIL, 0.8);
  });
  $("ks-dinle").addEventListener("click", function () { if (L) K.oku(L.o.c[L.cur][1], DIL, 0.75); });
  $("ks-sonraki").addEventListener("click", function () {
    if (!L) return;
    var j = siradaki(L.cur + 1);
    if (j < 0) return;
    dur(); cumleAc(j);
  });
  $("ks-durdur").addEventListener("click", function () { if (L) { dur(); durum(L.deneme ? "sonuc" : "bekle"); } });
  $("ks-ileri").addEventListener("click", function () { if (L) { var i = L.i + 1; dur(); seviyeAc(i); } });
  $("ks-harita-don").addEventListener("click", kapat);
  $("ks-geri").addEventListener("click", function (e) { e.preventDefault(); kapat(); });
  $("ks-yaz").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("ks-yaz-kutu").value.trim();
    if (!L || !v || L.yesil[L.cur]) return;
    sonucIsle([v]);
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden && L && L.calisiyor) { dur(); durum(L.deneme ? "sonuc" : "bekle"); } });

  window.KK_KS = { giris: giris };
  if (!$("ks-giris").hidden) giris();
  // Adres: konusma.html#kendin, #kendin-5
  var h = (location.hash || "").match(/^#kendin(?:-(\d+))?$/);
  if (h && window.KK_KN_SEKME) {
    window.KK_KN_SEKME("kendin");
    if (h[1]) yukle(function () { seviyeAc(+h[1] - 1); }); else history.replaceState(null, "", location.pathname);
  }
})();
