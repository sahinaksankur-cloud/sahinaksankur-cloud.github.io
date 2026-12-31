// 🗣 Konuşma Köşesi (konusma.html): İngilizce diyaloglar ve hikâyeler; dinle, tekrar et, sesli oku.
// Veri data/konusma-en.js (window.KK_KONUSMA), ses ve tanıma assets/konus.js (window.KK_KONUS).
// Akış: cümle tarayıcının sesiyle okunur; öğrencinin cümlesinde 🎤 açılır, söylenen kelime kelime karşılaştırılır (yeşil / kırmızı).
// Tam doğruysa kendiliğinden sonraki cümle; değilse "Bir daha dene", "Dinle", "Devam". Tanıma yoksa (Firefox) dinle + kendin tekrar et.
// Kayıt sadece cihazda: kk-konusma-v1 = { sekme, sv, hiz, tr, dinle, rol: { id: 0|1 }, en: { id: en iyi yüzde } }.
// Olaylar: olay/konusma/<id>, olay/konusma/bitti-<id>.
(function () {
  "use strict";
  var V = window.KK_KONUSMA, K = window.KK_KONUS;
  if (!V || !K) return;
  var DIL = "en-US", DEPO = "kk-konusma-v1";
  var HIZ = { yavas: 0.7, normal: 0.9, hizli: 1.05 };
  function $(id) { return document.getElementById(id); }
  function oku() { try { return JSON.parse(localStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  function yaz(v) { try { localStorage.setItem(DEPO, JSON.stringify(v)); } catch (e) { /* özel pencere */ } }
  function say(yol, baslik) { if (window.KK_SAY) window.KK_SAY(yol, baslik); }
  function el(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi != null) e.textContent = yazi; return e; }
  var ayar = oku();
  if (!HIZ[ayar.hiz]) ayar.hiz = "normal";
  if (ayar.tr == null) ayar.tr = true;
  if (ayar.dinle == null) ayar.dinle = true;
  ayar.rol = ayar.rol || {}; ayar.en = ayar.en || {};
  function kaydet() { yaz(ayar); }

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
  function bitisSes() { [523, 659, 784, 1047].forEach(function (f, i) { ton(f, i * 0.11, 0.3, "triangle", 0.18); }); }

  // ---- Giriş: sekme, seviye, liste ----
  // 13.12.2026 kullanıcı: beceri adları. sekme: "kendin" (🗣 Speaking), "diyalog" (💬 Conversation), "yol" (📖 Reading Aloud:
  // Okuma Yolu + altında kısa hikâyeler). Eski "hikaye" sekmesi Reading Aloud'a katıldı. İlk açılışta Speaking.
  var sekme = ayar.sekme === "diyalog" || ayar.sekme === "yol" ? ayar.sekme : ayar.sekme === "hikaye" ? "yol" : "kendin";
  var hs = (location.hash || "").slice(1);
  if (hs === "diyalog" || hs === "kendin" || hs === "yol" || hs === "hikaye") { sekme = hs === "hikaye" ? "yol" : hs; if (hs !== "kendin" && hs !== "yol") history.replaceState(null, "", location.pathname); }
  var sv = V.seviyeler.some(function (s) { return s.id === ayar.sv; }) ? ayar.sv : "a1";
  function liste() { return (sekme === "diyalog" ? V.diyaloglar : V.hikayeler)[sv] || []; }
  function girisCiz() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-kn-sekme]"), function (b) {
      b.setAttribute("aria-selected", String(b.getAttribute("data-kn-sekme") === sekme));
    });
    var yol = sekme === "yol", ks = sekme === "kendin";
    $("kn-seviyeler").hidden = yol || ks; $("kn-sv-yazi").hidden = yol || ks; $("kn-liste").hidden = yol || ks;
    $("oy-giris").hidden = !yol; $("ks-giris").hidden = !ks; $("kn-hikayeler").hidden = !yol;
    if (yol) {
      var hl = $("kn-hikaye-liste"); hl.textContent = "";
      V.seviyeler.forEach(function (s) { (V.hikayeler[s.id] || []).forEach(function (o) { hl.appendChild(ogeDugme(o)); }); });
      if (window.KK_YOL) window.KK_YOL.giris();
      return;
    }
    if (ks) { if (window.KK_KS) window.KK_KS.giris(); return; }
    var sd = $("kn-seviyeler"); sd.textContent = "";
    V.seviyeler.forEach(function (s) {
      var dolu = ((sekme === "diyalog" ? V.diyaloglar : V.hikayeler)[s.id] || []).length;
      var b = el("button", "btn kn-sv", s.ad.split(" · ")[0]);
      b.type = "button"; b.title = s.ad + (dolu ? "" : " · yakında");
      b.setAttribute("aria-pressed", String(s.id === sv));
      if (!dolu) b.classList.add("kn-yakinda");
      b.addEventListener("click", function () { sv = s.id; ayar.sv = sv; kaydet(); girisCiz(); });
      sd.appendChild(b);
    });
    var s = V.seviyeler.filter(function (x) { return x.id === sv; })[0];
    $("kn-sv-yazi").textContent = s.ad + " · " + s.aciklama;
    var l = $("kn-liste"); l.textContent = "";
    var ogeler = liste();
    if (!ogeler.length) { l.appendChild(el("p", "kn-bos", "Bu seviyenin " + (sekme === "diyalog" ? "konuşmaları" : "hikâyeleri") + " yakında geliyor. Şimdilik A1'i dene!")); return; }
    ogeler.forEach(function (o) { l.appendChild(ogeDugme(o)); });
  }
  function ogeDugme(o) {
      var a = el("button", "kn-oge"); a.type = "button";
      a.appendChild(el("span", "kn-oge-ikon", o.ikon));
      var m = el("span", "kn-oge-yazi");
      var ad = el("strong", "", o.ad); ad.setAttribute("lang", "en"); m.appendChild(ad);
      var n = (o.satirlar || o.cumleler).length;
      m.appendChild(el("small", "", o.tr + " · " + n + " cümle" + (o.kisiler ? " · " + o.kisiler.join(" ve ") : "")));
      a.appendChild(m);
      var enIyi = ayar.en[o.id];
      a.appendChild(el("span", "kn-oge-puan" + (enIyi === 100 ? " tam" : ""), enIyi != null ? (enIyi === 100 ? "✓ %100" : "%" + enIyi) : "Başla →"));
      a.addEventListener("click", function () { ac(o); });
      return a;
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-kn-sekme]"), function (b) {
    b.addEventListener("click", function () { sekme = b.getAttribute("data-kn-sekme"); ayar.sekme = sekme; kaydet(); girisCiz(); });
  });

  // ---- Oynatıcı ----
  // d: { oge, hikaye, satirlar: [{ k, en, tr }], rol (-1 = sadece dinle), i, calisiyor, sonuc: { satır no: en iyi oran },
  //      kelime: toplam okunan kelime (hikâyede hız), sure: ms }
  var d = null, bekle = null;
  function ac(o) {
    var hikaye = !o.satirlar;
    d = {
      oge: o, hikaye: hikaye,
      satirlar: hikaye ? o.cumleler.map(function (c) { return { k: 0, en: c[0], tr: c[1] }; }) : o.satirlar.map(function (c) { return { k: c[0], en: c[1], tr: c[2] }; }),
      rol: hikaye ? 0 : (ayar.rol[o.id] != null ? ayar.rol[o.id] : 1), i: -1, calisiyor: false, sonuc: {}, kelime: 0, sure: 0
    };
    say("konusma/" + o.id, "Speaking & Pronunciation: " + o.ad);
    $("kn-giris").hidden = true; $("kn-oyna").hidden = false;
    $("kn-baslik").textContent = o.ikon + " " + o.ad;
    $("kn-alt").textContent = o.tr;
    ayarCiz();
    satirlarCiz();
    durum("bekle");
    location.hash = o.id;
    window.scrollTo(0, 0);
  }
  function kapat() {
    dur();
    d = null;
    $("kn-oyna").hidden = true; $("oy-oyna").hidden = true; $("ks-oyna").hidden = true; $("kn-giris").hidden = false;
    if (location.hash) history.replaceState(null, "", location.pathname);
    girisCiz();
  }
  function dur() {
    clearTimeout(bekle); K.sus(); K.durdur();
    if (d) d.calisiyor = false;
  }
  function ayarCiz() {
    var r = $("kn-rol"); r.textContent = "";
    r.hidden = d.hikaye;
    if (!d.hikaye) {
      r.appendChild(el("span", "kn-etiket", "Senin rolün:"));
      d.oge.kisiler.forEach(function (k, i) {
        var b = el("button", "btn", k + (d.oge.kisilerTr[i] !== k ? " (" + d.oge.kisilerTr[i] + ")" : "")); b.type = "button";
        b.setAttribute("aria-pressed", String(d.rol === i));
        b.addEventListener("click", function () { dur(); d.rol = i; ayar.rol[d.oge.id] = i; kaydet(); d.i = -1; d.sonuc = {}; ayarCiz(); satirlarCiz(); durum("bekle"); });
        r.appendChild(b);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-kn-hiz]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-kn-hiz") === ayar.hiz));
    });
    $("kn-tr").setAttribute("aria-pressed", String(ayar.tr));
    $("kn-tr").textContent = ayar.tr ? "🇹🇷 Türkçesi: Açık" : "🇹🇷 Türkçesi: Kapalı";
    $("kn-once").setAttribute("aria-pressed", String(ayar.dinle));
    $("kn-once").textContent = ayar.dinle ? "🔈 Önce dinle: Açık" : "🔈 Önce dinle: Kapalı";
    $("kn-oyna").classList.toggle("tr-gizli", !ayar.tr);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-kn-hiz]"), function (b) {
    b.addEventListener("click", function () { ayar.hiz = b.getAttribute("data-kn-hiz"); kaydet(); ayarCiz(); });
  });
  $("kn-tr").addEventListener("click", function () { ayar.tr = !ayar.tr; kaydet(); ayarCiz(); });
  $("kn-once").addEventListener("click", function () { ayar.dinle = !ayar.dinle; kaydet(); ayarCiz(); });

  function senin(s) { return d.rol >= 0 && s.k === d.rol; }
  function satirlarCiz() {
    var l = $("kn-satirlar"); l.textContent = "";
    l.classList.toggle("hikaye", d.hikaye);
    d.satirlar.forEach(function (s, i) {
      var r = el("div", "kn-satir k" + s.k + (senin(s) ? " sen" : "")); r.id = "kn-s" + i;
      if (!d.hikaye) r.appendChild(el("span", "kn-kim", senin(s) ? "🎤 Sen · " + d.oge.kisiler[s.k] : d.oge.kisiler[s.k]));
      var en = el("span", "kn-en"); en.setAttribute("lang", "en"); en.textContent = s.en;
      var tik = el("button", "kn-dinle-tek", "🔈"); tik.type = "button"; tik.title = "Bu cümleyi dinle"; tik.setAttribute("aria-label", "Bu cümleyi dinle");
      tik.addEventListener("click", function () { if (d && !d.calisiyor) K.oku(s.en, DIL, HIZ[ayar.hiz], null, s.k === 1); });
      var ust = el("span", "kn-en-satir"); ust.appendChild(en); ust.appendChild(tik);
      r.appendChild(ust);
      r.appendChild(el("span", "kn-tr", s.tr));
      l.appendChild(r);
    });
  }
  function isaretle(i) {
    Array.prototype.forEach.call(document.querySelectorAll(".kn-satir"), function (r, j) {
      r.classList.toggle("simdi", j === i);
      r.classList.toggle("gecti", j < i);
    });
    var r = $("kn-s" + i);
    if (r) {
      var b = r.getBoundingClientRect();
      if (b.top < 80 || b.bottom > window.innerHeight - 160) r.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
  function kelimeleriBoya(i, sonuc) {
    var en = document.querySelector("#kn-s" + i + " .kn-en"); en.textContent = "";
    sonuc.forEach(function (x, j) {
      if (j) en.appendChild(document.createTextNode(" "));
      en.appendChild(el("span", x.ok ? "kn-ok" : "kn-hata", x.w));
    });
  }

  // Durum kutusu (alttaki yapışkan şerit): yazı + düğmeler
  function durum(tur, yazi) {
    var k = $("kn-durum"), y = $("kn-durum-yazi");
    k.className = "kn-durum " + tur;
    y.textContent = yazi || "";
    var g = { basla: false, bir: false, dinle: false, devam: false, dur: false, hepsi: false };
    if (tur === "bekle") {
      y.textContent = d.hikaye ? "Önce hikâyeyi dinleyebilir ya da hemen okumaya başlayabilirsin."
        : "Rolünü seç ve başla. Öbür kişinin cümlelerini tarayıcı okur, seninkileri sen söylersin.";
      g.basla = true; g.hepsi = true;
    } else if (tur === "okuyor" || tur === "dinliyor") g.dur = true;
    else if (tur === "sonuc") { g.bir = K.var; g.dinle = true; g.devam = true; }
    else if (tur === "kendin") { g.dinle = true; g.devam = true; }
    else if (tur === "dokun") { g.soyle = true; g.dinle = true; g.devam = true; }
    $("kn-basla").hidden = !g.basla;
    $("kn-basla").textContent = d.hikaye ? "📖 Okumaya başla" : "▶ Başla";
    $("kn-hepsi").hidden = !g.hepsi;
    $("kn-hepsi").textContent = d.hikaye ? "🔈 Önce hikâyeyi dinle" : "🔈 Hepsini dinle";
    $("kn-bir").hidden = !g.bir;
    $("kn-dinle").hidden = !g.dinle;
    $("kn-devam").hidden = !g.devam;
    $("kn-durdur").hidden = !g.dur;
    $("kn-soyle").hidden = !g.soyle;
  }

  function basla(sadeceDinle) {
    dur();
    d.i = -1; d.sonuc = {}; d.kelime = 0; d.sure = 0;
    d.dinleModu = !!sadeceDinle;
    satirlarCiz();
    d.calisiyor = true;
    ileri();
  }
  function ileri() {
    if (!d || !d.calisiyor) return;
    d.i++;
    if (d.i >= d.satirlar.length) { bitir(); return; }
    var s = d.satirlar[d.i];
    isaretle(d.i);
    if (d.dinleModu || !senin(s)) {
      durum("okuyor", d.dinleModu ? "🔈 Dinle…" : "🔈 " + d.oge.kisiler[s.k] + " konuşuyor…");
      K.oku(s.en, DIL, HIZ[ayar.hiz], function () { if (d && d.calisiyor) bekle = setTimeout(ileri, 450); }, s.k === 1);
      return;
    }
    if (ayar.dinle) {
      durum("okuyor", "🔈 Önce dinle…");
      K.oku(s.en, DIL, HIZ[ayar.hiz], function () { if (d && d.calisiyor) bekle = setTimeout(soyle, 250); }, s.k === 1);
    } else soyle();
  }
  // elle: öğrenci düğmeye dokunarak başlattı (Safari dokunmadan mikrofonu açmayabilir; o zaman "🎤 Söylemek için dokun" çıkar)
  function soyle(elle) {
    if (!d || !d.calisiyor) return;
    var i = d.i, s = d.satirlar[i];
    isaretle(i);
    if (!K.var) { durum("kendin", "🗣 Şimdi sen yüksek sesle tekrar et, sonra Devam'a bas."); return; }
    durum("dinliyor", "🎤 Seni dinliyorum… Cümleyi şimdi söyle.");
    K.dinle(DIL, function (r) {
      if (!d || !d.calisiyor || d.i !== i) return;
      if (!r.ok) {
        if (r.hata === "izin" && elle !== true) { durum("dokun", "🎤 Sıra sende! Söylemek için düğmeye dokun."); return; }
        if (r.hata === "izin" || r.hata === "servis" || r.hata === "yok") { K.var = false; durum("kendin", K.hataYazi(r) + " Şimdilik cümleyi kendin tekrar et, sonra Devam'a bas."); return; }
        durum("sonuc", K.hataYazi(r));
        return;
      }
      // olasılıklardan en çok kelimesi tutanı al
      var enIyi = null, oran = -1;
      r.metinler.forEach(function (m) {
        var x = K.cumleKarsilastir(s.en, m, DIL);
        serbestUygula(x);
        var o = x.filter(function (y) { return y.ok; }).length / x.length;
        if (o > oran) { oran = o; enIyi = x; }
      });
      kelimeleriBoya(i, enIyi);
      var yuzde = Math.round(oran * 100);
      d.sonuc[i] = Math.max(d.sonuc[i] || 0, yuzde);
      if (d.hikaye && r.sure > 600) { d.kelime += enIyi.length; d.sure += r.sure; }
      if (yuzde === 100) {
        dogruSes();
        durum("tamam", "✓ Mükemmel! Bütün kelimeler doğru.");
        bekle = setTimeout(ileri, 1100);
      } else {
        var kac = enIyi.filter(function (y) { return !y.ok; }).length;
        durum("sonuc", "%" + yuzde + " doğru. Kırmızı " + (kac === 1 ? "kelimeye" : kac + " kelimeye") + " dikkat et: dinle ve bir daha dene.");
      }
    });
  }
  function serbestUygula(x) {
    var sb = (d.oge.serbest || []).map(function (w) { return K.sade(w, DIL); });
    x.forEach(function (y) { if (!y.ok && sb.indexOf(K.sade(y.w, DIL)) >= 0) y.ok = true; });
  }
  function bitir() {
    d.calisiyor = false;
    isaretle(d.satirlar.length);
    if (d.dinleModu) { durum("bekle"); return; }
    var benim = d.satirlar.map(function (s, i) { return senin(s) ? i : -1; }).filter(function (i) { return i >= 0; });
    var olculen = benim.filter(function (i) { return d.sonuc[i] != null; });
    say("konusma/bitti-" + d.oge.id, "Speaking & Pronunciation bitti: " + d.oge.ad);
    bitisSes();
    if (!olculen.length) { durum("bitti", "🎉 Bitti! Bir daha dene ya da öbür rolü oyna."); sonDugmeler(); return; }
    var ort = Math.round(olculen.reduce(function (t, i) { return t + d.sonuc[i]; }, 0) / benim.length);
    var tam = olculen.filter(function (i) { return d.sonuc[i] === 100; }).length;
    ayar.en[d.oge.id] = Math.max(ayar.en[d.oge.id] || 0, ort); kaydet();
    var y = "🎉 Bitti! " + benim.length + " cümleden " + tam + " tanesini tam doğru söyledin · ortalama %" + ort + ".";
    if (d.hikaye && d.sure > 0) y += " Okuma hızın yaklaşık dakikada " + Math.round(d.kelime / (d.sure / 60000)) + " kelime.";
    durum("bitti", y);
    sonDugmeler();
  }
  function sonDugmeler() {
    $("kn-basla").hidden = false; $("kn-basla").textContent = "🔁 Baştan";
    $("kn-hepsi").hidden = true;
    if (!d.hikaye) { $("kn-hepsi").hidden = false; $("kn-hepsi").textContent = "🎭 Öbür rolü oyna"; d.oburRol = true; }
  }

  $("kn-basla").addEventListener("click", function () { if (d) { d.oburRol = false; basla(false); } });
  $("kn-hepsi").addEventListener("click", function () {
    if (!d) return;
    if (d.oburRol) { d.oburRol = false; d.rol = 1 - d.rol; ayar.rol[d.oge.id] = d.rol; kaydet(); ayarCiz(); basla(false); return; }
    basla(true);
  });
  $("kn-bir").addEventListener("click", function () { if (d) { d.calisiyor = true; soyle(true); } });
  $("kn-soyle").addEventListener("click", function () { if (d) { d.calisiyor = true; soyle(true); } });
  $("kn-dinle").addEventListener("click", function () {
    if (!d || d.i < 0) return;
    var s = d.satirlar[d.i];
    K.oku(s.en, DIL, Math.min(HIZ[ayar.hiz], 0.75), null, s.k === 1);
  });
  $("kn-devam").addEventListener("click", function () { if (d) { K.sus(); d.calisiyor = true; ileri(); } });
  $("kn-durdur").addEventListener("click", function () { if (!d) return; dur(); durum("sonuc", "Durdu. İstersen bu cümleyi bir daha dene ya da devam et."); if (!K.var) durum("kendin", "Durdu."); });
  $("kn-geri").addEventListener("click", function (e) { e.preventDefault(); kapat(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && d && d.calisiyor) { dur(); durum("sonuc", "Durdu. Devam etmek için bir düğmeye bas."); } });

  window.KK_KN_SEKME = function (s) { sekme = s; ayar.sekme = s; kaydet(); girisCiz(); };
  if (!K.var) $("kn-mik-yok").hidden = false;
  if (!K.okuVar) $("kn-ses-yok").hidden = false;
  girisCiz();
  // Adres: konusma.html#a1-kafe doğrudan açar
  var h = decodeURIComponent((location.hash || "").slice(1));
  if (h) {
    ["diyaloglar", "hikayeler"].forEach(function (t) {
      Object.keys(V[t]).forEach(function (s) {
        V[t][s].forEach(function (o) { if (o.id === h) { sekme = t === "diyaloglar" ? "diyalog" : "yol"; sv = s; girisCiz(); ac(o); } });
      });
    });
  }
})();
