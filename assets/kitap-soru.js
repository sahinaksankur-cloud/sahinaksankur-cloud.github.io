// 📝 Kitap soruları: Çözümü getir + Çözdüm / Çözemedim (25.12.2026 kullanıcı fikri). İlk kitap Sayılar.
// Veri: data/kitap-soru/<kitap>.js (küme listesi) + data/kitap-soru/<kitap>/<küme>.json (çizimler) + glif.json (ortak harfler);
// hepsini proje deposundaki kitaplar/turkce/site-soru/uret.py yazar. kitaplar.js → kitap.sorular: true olan kitapta çalışır ("kuzey": yalnız Kuzey Testleri ve Meraklısına).
// Kayıt yalnız cihazda: localStorage "kk-kitap-soru-v1" → { "sayilar/1.3.2/4": 1 çözdü | 0 çözemedi }.
// Kurallar: çözüme bakınca öğrenci Çözdüm / Çözemedim seçer; seçmeden geçerse "çözemedim" kalır (önceden çözülmüşse çözülmüş kalır). "Çözdüm" deyince doğru cevap (şıksız
// soruda çözüm) gösterilir; öğrencinin cevabı farklıysa "çözemedim"e çevirir. Çözülen soru tekrar listesinden çıkar.
// 🎯 Dikkat puanı (27.12.2026 kullanıcı): şıklı soruda öğrenci şıkkı işaretler. Hiç açılmamış soruda İLK işaret doğruysa 1 puan; yanlış
// puan kırmaz ama sonradan düzeltilen soru puan getirmez; önce ipucuna / çözüme bakılan ya da "Çözemedim" denen soru sayılmaz.
// 28.12.2026 kullanıcı: amaç şık sallamayı önlemek, hız değil doğru cevap. Öğrenci kendi alışılmış hâliyle karşılaştırılır (YouTube'un "son 10 video"su gibi):
// son 10 soru ↔ önceki 50, bugün ↔ önceki 7 gün, bu hafta ↔ önceki 7 gün. 1 puana kadar fark "aynı". Düşüş turuncu, moral bozan yazı yok.
// Kayıt "kk-dikkat-v1" → { "sayilar/1.1-test-1/3": [1 | 0, gün no] }; yazılış sırası = işaretleme sırası.
// ⏳ Kum saati ve acele ölçümü (28.12.2026 kullanıcı): çalışma, tarama ve Kuzey sorularında 3 dakikalık, rakamsız kum saati; bitince bir şey olmaz. Denemelerde ve
// Meraklısına'da yok. Öğrenci gizleyebilir ("kk-kum-saati-v1"), ölçüm sürer ve bu açıklamada yazar. 1 dakikadan kısa süren İLK cevap "acele"; hızlı ama doğruya bir şey denmez.
// Kayıt "kk-acele-v1" → { soru: [1 doğru | 0 yanlış, saniye] }; yalnız cihazda. Sayfa gizliyken süre işlemez.
(function () {
  "use strict";
  var DEPO = "kk-kitap-soru-v1", IPUCU = "kk-kitap-soru-ipucu-v1";
  var SURUM = ((document.currentScript && document.currentScript.src) || "").split("?")[1] || "";
  function al(ad) { try { return JSON.parse(localStorage.getItem(ad)) || {}; } catch (e) { return {}; } }
  function koy(ad, v) { try { localStorage.setItem(ad, JSON.stringify(v)); } catch (e) {} }
  function oku() { return al(DEPO); }
  function yaz(id, d) { var k = oku(); k[id] = d; koy(DEPO, k); document.dispatchEvent(new Event("kk-soru-kayit")); }
  function dar() { return window.matchMedia("(max-width: 640px)").matches; }

  // ---------- Dikkat puanı ----------
  var DIKKAT = "kk-dikkat-v1", ENAZ = 20, SON = 10, ESIK = 1;
  var ACELE = "kk-acele-v1", KUM = "kk-kum-saati-v1", KUM_SN = 180, ACELE_SN = 60;
  var SAKIN = ["Bu 3 dakika senin, acele etme.", "Sakin ol. Hızlı cevap değil, doğru cevap önemli.", "Dikkatini topla, soruyu sonuna kadar oku.", "Acele etme, önce ne sorulduğunu bul."], KUM_BITTI = "İstediğin kadar düşünebilirsin.";
  // Süre: soru ekrandayken ve sayfa görünürken işler; her soru ekranının (kok) saati ayrıdır, aynı anda birkaç ekran açık olabilir
  var sure = {}, aktif = {};  // sure: biriken saniye, aktif: { soru: başlangıç anı | 0 (sayfa gizli) }
  function gecen(id) { return (sure[id] || 0) + (aktif[id] ? (Date.now() - aktif[id]) / 1000 : 0); }
  function saatDur(kok) { var id = kok.dataset.saat; if (id) { sure[id] = gecen(id); delete aktif[id]; delete kok.dataset.saat; } }
  function saatBasla(kok, id) { if (kok.dataset.saat === id) return; saatDur(kok); kok.dataset.saat = id; aktif[id] = document.hidden ? 0 : Date.now(); }
  document.addEventListener("visibilitychange", function () {
    Object.keys(aktif).forEach(function (id) { sure[id] = gecen(id); aktif[id] = document.hidden ? 0 : Date.now(); });
    if (!document.hidden) document.querySelectorAll("[data-saat] .kum").forEach(function (k) { k.style.setProperty("--gecen", -gecen(k.closest("[data-saat]").dataset.saat) + "s"); });
  });
  function aceleHesap(raf) {  // son 10 ilk cevap: kaçı acele, kaçı acele + yanlış; bir önceki 10 ile
    var k = al(ACELE), l = Object.keys(k).filter(function (id) { return Array.isArray(k[id]) && rafi(id.split("/")[0]) === raf; }).map(function (id) { return k[id]; });
    function say(x) { var h = x.filter(function (c) { return c[1] < ACELE_SN; }), y = h.filter(function (c) { return !c[0]; }).length, s = x.length - h.length, dogru = x.filter(function (c) { return c[0]; }).length;
      return { n: x.length, acele: h.length, yanlis: y, dogru: dogru, sakin: s, sakinYanlis: x.length - dogru - y }; }
    var a = say(l.slice(-SON)), b = say(l.slice(-2 * SON, -SON));
    // zarar: en az 3 acele yanlış, acelelerin en az yarısı yanlış ve (3 sakin cevap varsa) sakin çözdüklerinden daha çok yanlış
    a.zarar = a.yanlis >= 3 && a.yanlis * 2 >= a.acele && (a.sakin < 3 || a.yanlis / a.acele > a.sakinYanlis / a.sakin);
    a.duzeldi = b.n === SON && b.yanlis >= 3 && a.yanlis <= 1 && a.acele < b.acele && a.dogru > b.dogru;
    return a;
  }
  function aceleYazi(a) {
    var ek = ["", "i", "si", "ü", "ü", "i", "sı", "si", "i", "u", "u"];
    return "Acele etmen seni hataya yönlendiriyor ve öğrenme aşamasında sana zarar veriyor. Son sorularında acele ettiğin " + a.acele + " sorunun " + (a.yanlis === a.acele ? "hepsi" : a.yanlis + "’" + ek[a.yanlis]) + " yanlış.";
  }
  function aceleKaydet(kitap, id, ok) {  // ilk cevap; gösterilecek uyarı döner
    var k = al(ACELE), sn = Math.round(gecen(id)); if (k[id]) return "";
    k[id] = [ok ? 1 : 0, sn]; koy(ACELE, k);
    if (ok || sn >= ACELE_SN) return "";
    var a = aceleHesap(rafi(kitap));
    return a.zarar ? aceleYazi(a) : "Bu cevap biraz acele oldu. Dikkatini topla, soruyu bir daha oku.";
  }
  function kumHtml(id, yer) {
    if (al(KUM).kapali) return '<p class="kum-ac"><button type="button" data-is="kum">⏳ Kum saatini göster</button></p>';
    var s = gecen(id), bitti = s >= KUM_SN;
    return '<div class="kum' + (bitti ? " bitti" : "") + '" style="--gecen:' + -s.toFixed(1) + 's;--sure:' + KUM_SN + 's"><svg viewBox="0 0 24 32" aria-hidden="true">' +
      '<defs><clipPath id="kum-ust"><path d="M5 4h14c0 6-4 8.500-6.600 12h-.8C9 12.500 5 10 5 4z"/></clipPath><clipPath id="kum-alt"><path d="M11.600 16h.8C15 19.500 19 22 19 28H5c0-6 4-8.500 6.600-12z"/></clipPath></defs>' +
      '<g clip-path="url(#kum-ust)"><rect class="kum-u" x="4" y="6" width="16" height="10"/></g><g clip-path="url(#kum-alt)"><rect class="kum-a" x="4" y="19" width="16" height="9"/></g><path class="kum-ip" d="M12 15v12"/>' +
      '<path class="kum-cam" d="M5 3.500c0 6.500 4.200 8.500 6.200 12.500C9.200 20 5 22 5 28.500M19 3.500c0 6.500-4.200 8.500-6.200 12.500C14.800 20 19 22 19 28.500M3.500 3h17M3.500 29h17"/></svg>' +
      "<span>" + (bitti ? KUM_BITTI : SAKIN[yer % SAKIN.length]) + '</span><button type="button" data-is="kum" aria-label="Kum saatini gizle">Gizle</button></div>';
  }
  function gunNo() { return Math.floor((Date.now() + 108e5) / 864e5); }  // Türkiye günü
  function rafi(kitap) { var a = ""; window.KK_KITAPLAR.raflar.forEach(function (r) { (r.kitaplar || []).forEach(function (x) { if (x.id === kitap) a = r.id; }); }); return a; }
  function on(x) { return String(x).replace(".", ","); }
  function notu(l) { return l.length ? Math.round(100 * l.reduce(function (a, x) { return a + x[0]; }, 0) / l.length) / 10 : null; }  // 10 üzerinden
  function olcu(yeni, eski, enaz) {  // hal: 1 yükseliyor | 0 aynı | -1 düşüyor | null yeterli soru yok
    var a = yeni.length >= enaz ? notu(yeni) : null, b = eski.length >= enaz ? notu(eski) : null, f = a === null || b === null ? null : Math.round(10 * (a - b)) / 10;
    return { not: a, once: b, hal: f === null ? null : f > ESIK ? 1 : f < -ESIK ? -1 : 0 };
  }
  function dikkatHesap(raf) {
    var k = al(DIKKAT), g = gunNo(), l = [];
    Object.keys(k).forEach(function (id) { if (Array.isArray(k[id]) && rafi(id.split("/")[0]) === raf) l.push([k[id][0] ? 1 : 0, g - k[id][1]]); });
    function gun(a, b) { return l.filter(function (x) { return x[1] >= a && x[1] <= b; }); }
    var son = l.slice(-SON);
    return { n: l.length, p: l.filter(function (x) { return x[0]; }).length, son: son.length, dogru: son.filter(function (x) { return x[0]; }).length,
      anlik: olcu(son, l.slice(0, -SON).slice(-50), SON), bugun: olcu(gun(0, 0), gun(1, 7), SON), hafta: olcu(gun(0, 6), gun(7, 13), ENAZ) };
  }
  function isaretCiz(hal, vurgu) {  // YouTube Studio tarzı küçük yuvarlak
    if (hal === null) return '<i class="dk-yok" role="img" aria-label="henüz belli değil">–</i>';
    var ad = hal > 0 ? "yükseliyor" : hal < 0 ? "düşüyor" : "aynı";
    return '<svg class="dk-isaret ' + (hal < 0 ? "dus" : "iyi") + (vurgu ? " yeni" : "") + '" viewBox="0 0 20 20" role="img" aria-label="' + ad + '">' +
      (hal ? '<circle cx="10" cy="10" r="9.5" fill="currentColor"/><path class="dk-ic" d="' + (hal > 0 ? "M10 14.5V6M6.2 9.6 10 5.8l3.8 3.8" : "M10 5.5V14M6.2 10.4 10 14.2l3.8-3.8") + '"/>'
        : '<circle cx="10" cy="10" r="8.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6.2 10.3l2.6 2.6 5-5.4" stroke="currentColor"/>') + "</svg>";
  }
  function sonYazi(h) { return h.son < SON ? "Son " + h.son + " soru: " + h.dogru + " doğru" : "Son " + SON + " soru: " + h.dogru + " / " + SON; }
  function dikkatHtml(raf, acik, vurgu) {
    var h = dikkatHesap(raf), a = h.anlik, acl = aceleHesap(raf);
    function kucuk(ad, o) { return "<span>" + ad + " " + (o.not === null ? "" : "<b>" + on(o.not) + "</b> ") + isaretCiz(o.hal) + "</span>"; }
    return '<details class="dikkat"' + (acik ? " open" : "") + '><summary><span class="dk-ad">🎯 ' + raf.toLocaleUpperCase("tr") + " Dikkat Puanı <small>Hız değil, doğru cevap</small></span>" +
      '<span class="dk-son">' + (h.n ? "<strong>" + sonYazi(h) + "</strong> " + (a.hal === null ? "" : isaretCiz(a.hal, vurgu)) + "<small>" + (a.hal === null ? "Karşılaştırma " + 2 * SON + " soruda başlar" : "ortalaman " + on(a.once)) + "</small>" : "<small>Şıklı bir soru işaretleyince başlar</small>") + "</span>" +
      (h.n ? '<span class="dk-alt">' + kucuk("Bugün", h.bugun) + kucuk("Bu hafta", h.hafta) + "<span>Toplam " + h.p + " puan</span></span>" : "") +
      (acl.zarar ? "<em>" + aceleYazi(acl) + "</em>" : acl.duzeldi ? '<em class="iyi">Artık daha sakin çözüyorsun, doğruların da arttı.</em>' : a.hal < 0 ? "<em>Son sorularda zorlandın. Yavaşla, soruyu sonuna kadar oku.</em>" : "") + "</summary>" +
      "<p><strong>Dikkat puanı hızını ölçmez.</strong> Burada yarış yok. Amaç, soruyu sonuna kadar okuyup doğru cevabı ilk seferde bulman. Emin değilsen şık sallama, “Çözemedim” de: notun düşmez, soru sonra yine karşına gelir.</p>" +
      '<p class="dk-anlam"><span>' + isaretCiz(1) + " yükseliyorsun</span> <span>" + isaretCiz(0) + " düzenini koruyorsun</span> <span>" + isaretCiz(-1) + " biraz yavaşla</span></p>" +
      "<p>Yalnız kendinle karşılaştırılırsın: son " + SON + " sorun önceki sorularının ortalamasıyla, bugün önceki 7 günle, bu hafta geçen haftayla. İşaret için bugün en az " + SON + ", haftalarda en az " + ENAZ + " soru gerekir; " + ESIK + " puana kadar fark aynı sayılır.</p>" +
      "<p>İlk işaretin doğruysa 1 puan alırsın, yanlış puanını düşürmez. Önce ipucuna ya da çözüme bakarsan soru sayılmaz. 1 dakikadan kısa süren cevap acele sayılır; bu, puanını değiştirmez, yalnız acele etmenin sana yarayıp yaramadığını gösterir. Bunun için süre, kum saatini gizlesen de ölçülür. Kayıtların yalnız bu cihazda durur.</p></details>";
  }
  function dikkatKutu(raf) {  // Kitaplar'da rafın üstünde
    var d = document.createElement("div");
    function ciz() { var x = d.querySelector("details"); d.innerHTML = dikkatHtml(raf, x && x.open); }
    ciz(); document.addEventListener("kk-soru-kayit", ciz);
    return d;
  }

  // ---------- Veri ----------
  var bekleyen = {}, cizim = {};
  function json(yol) { return fetch(yol + (SURUM ? "?" + SURUM : "")).then(function (r) { if (!r.ok) throw new Error(yol); return r.json(); }); }
  function yukle(kitap) {  // küme listesi + ortak harfler, kitap başına bir kez
    if (!bekleyen[kitap]) {
      bekleyen[kitap] = Promise.all([
        (window.KK_SORULAR || {})[kitap] ? null : new Promise(function (ok, no) {
          var s = document.createElement("script"); s.src = "data/kitap-soru/" + kitap + ".js" + (SURUM ? "?" + SURUM : "");
          s.onload = ok; s.onerror = no; document.head.appendChild(s);
        }),
        json("data/kitap-soru/" + kitap + "/glif.json").then(function (g) {
          var k = document.createElement("div"); k.className = "ksr-glif"; k.setAttribute("aria-hidden", "true");
          k.innerHTML = "<svg><defs>" + Object.keys(g).map(function (a) { return '<symbol id="' + a + '" overflow="visible"><path d="' + g[a] + '"/></symbol>'; }).join("") + "</defs></svg>";
          document.body.appendChild(k);
        })
      ]);
      bekleyen[kitap].catch(function () { delete bekleyen[kitap]; });
    }
    return bekleyen[kitap];
  }
  function kumeYukle(kitap, id) {
    var a = kitap + "/" + id;
    return cizim[a] ? Promise.resolve() : json("data/kitap-soru/" + a + ".json").then(function (v) { cizim[a] = v; });
  }
  function sorulari(kitap, set) {
    var l = [];
    for (var i = 1; i <= set.n; i++) l.push({ id: kitap + "/" + set.id + "/" + i, set: set, no: i, cevap: set.cevap ? set.cevap[i - 1] : "" });
    return l;
  }
  function butun(kitap) { return [].concat.apply([], window.KK_SORULAR[kitap].setler.map(function (s) { return sorulari(kitap, s); })); }
  function cozemedikleri(kitap) { var k = oku(); return butun(kitap).filter(function (s) { return k[s.id] === 0; }); }
  function sayCozemedi(kitap) { var k = oku(), n = 0; Object.keys(k).forEach(function (a) { if (k[a] === 0 && a.indexOf(kitap + "/") === 0) n++; }); return n; }
  function kumeAd(s) {
    if (s.tur === "calisma") return s.id + " Çalışma Soruları";
    if (s.tur === "tarama") return s.id.split("-")[0] + " Tarama Testi " + s.id.split("-")[2];
    if (s.tur === "kuzey") return "Kuzey Testi " + s.id.split("-")[1];
    return "Meraklısına Matematik";
  }
  // Kartın üst bandı kitap sayfasındaki bant: renk ve yazı CSS (.ksr-<tema>), kutup bantları assets/kitap-bant/*.svg
  function bant(kitap, s) {
    var k, no = s.id.split("-")[0], tema = s.tur, ust, alt;
    window.KK_KITAPLAR.raflar.forEach(function (r) { (r.kitaplar || []).forEach(function (x) { if (x.id === kitap) k = x; }); });
    var ad = k.ad.replace(/^Fasikül \d+ – /, "");
    if (s.tur === "calisma") { ust = "Çalışma Soruları"; k.bolumler.forEach(function (b) { b.dersler.forEach(function (d) { if (d.no === no) alt = d.no + " " + d.ad; }); }); }
    else if (s.tur === "tarama") k.bolumler.forEach(function (b, i) { if (b.no === no) { ust = "Bölüm " + (i + 1) + " – " + b.ad + " Tarama Testi"; alt = "TEST " + s.id.split("-")[2]; } });
    else if (s.tur === "kuzey") { var n = +s.id.split("-")[1]; ust = "Kuzey Testi " + n; alt = ad + " · " + s.ad; tema += "-" + "abc"[(n - 1) % 3]; }
    else { ust = "Meraklısına Matematik"; alt = ad; }
    return { tema: tema, html: '<div class="ksr-bant"><strong>' + ust.toLocaleUpperCase("tr") + "</strong><span>" + (alt || "") + "</span></div>" };
  }

  // ---------- Düğme açıklamaları (fareyle ya da klavyeyle gelince) ----------
  // Sürekli gelmesin: 3 kez kullanılan düğmenin yazısı çıkmaz; "Bir daha gösterme" hepsini kapatır, "?" geri açar.
  var ACIKLAMA = {
    cozdum: "Soruyu çözdüysen buna bas. Doğru cevabı görürsün, soru çözüldü diye işaretlenir.",
    cozemedim: "Çözemediysen buna bas. Soru tekrar listene girer, sonra yine karşına gelir.",
    cozum: "Çözüm sorunun altında açılır. İnceledikten sonra Çözdüm ya da Çözemedim'i seçersin.",
    baktim1: "Senin çözümün de doğruysa buna bas. Soru çözüldü diye işaretlenir.",
    baktim0: "Çözemediysen ya da hatan varsa buna bas. Soru tekrar listene girer, sonra yine karşına gelir."
  };
  // İpucu (25.12.2026 kullanıcı): ipucu alınan soru çözemedim diye işaretlenir ve bu önceden söylenir; ipucusuz çözülünce listeden çıkar.
  var IPUCU_NOT = "İpucu alırsan soru çözemedim olarak işaretlenir, sonra tekrar denersin.";
  var ADLAR = { cozdum: "✓ Çözdüm", cozemedim: "✗ Çözemedim", cozum: "Çözümü getir" };
  var balon, sayac;
  function balonKapat() { clearTimeout(sayac); if (balon) { var b = balon.dugme; balon.remove(); balon = null; b.removeAttribute("aria-describedby"); } }
  function balonAc(b) {
    var a = al(IPUCU), is = b.dataset.is;
    if (a.kapali || (a[is] || 0) >= 3) return;
    balonKapat();
    balon = document.createElement("div"); balon.className = "ksr-balon"; balon.dugme = b;
    balon.innerHTML = '<span id="ksr-balon-yazi" role="tooltip">' + ACIKLAMA[is] + '</span><button type="button">Bir daha gösterme</button>';
    (b.closest(".ksr.tam") || document.body).appendChild(balon);
    b.setAttribute("aria-describedby", "ksr-balon-yazi");
    var r = b.getBoundingClientRect(), g = balon.offsetWidth, y = balon.offsetHeight;
    balon.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - g - 8, r.left + r.width / 2 - g / 2)) + "px";
    balon.style.top = (r.top - y - 8 > 80 ? r.top - y - 8 : r.bottom + 8) + "px";
    balon.querySelector("button").onclick = function () { var k = al(IPUCU); k.kapali = 1; koy(IPUCU, k); balonKapat(); };
    balon.onmouseenter = function () { clearTimeout(sayac); };
    balon.onmouseleave = kapatGec;
  }
  function kapatGec() { clearTimeout(sayac); sayac = setTimeout(balonKapat, 250); }  // fare balona geçebilsin
  function balonBagla(kok) {
    kok.addEventListener("pointerover", function (e) {
      var b = e.pointerType === "mouse" && e.target.closest("[data-aciklama]"); if (!b) return;
      clearTimeout(sayac); if (balon && balon.dugme === b) return;
      sayac = setTimeout(function () { if (b.isConnected) balonAc(b); }, 500);
    });
    kok.addEventListener("pointerout", function (e) { if (e.target.closest("[data-aciklama]")) kapatGec(); });
    kok.addEventListener("focusin", function (e) { var b = e.target.closest("[data-aciklama]"); if (b && b.matches(":focus-visible")) balonAc(b); });
    kok.addEventListener("focusout", kapatGec);
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") balonKapat(); });
  window.addEventListener("scroll", balonKapat, { passive: true, capture: true });

  // ⛶ Tam ekran (30.12.2026 kullanıcı): sınıf soru ekranının kendisinde (kok) durur, soru değişince kapanmaz. ✕ ya da Esc ile çıkılır;
  // tarayıcı izin verirse gerçek tam ekran da açılır (iPhone'da yalnız sayfayı kaplar).
  function tamEleman() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamAc(kok) {
    if (kok.classList.contains("tam")) return;
    kok.classList.add("tam"); document.documentElement.classList.add("tam-ekranda"); kok.scrollTop = 0;
    var iste = kok.requestFullscreen || kok.webkitRequestFullscreen;
    if (iste) try { var s = iste.call(kok); if (s && s.catch) s.catch(function () {}); } catch (e) {}
  }
  function tamKapat(kok) {
    if (!kok || !kok.classList.contains("tam")) return;
    kok.classList.remove("tam"); document.documentElement.classList.remove("tam-ekranda");
    if (tamEleman() === kok) { var s = (document.exitFullscreen || document.webkitExitFullscreen).call(document); if (s && s.catch) s.catch(function () {}); }
    var u = kok.querySelector(".ksr-noktalar, .ksr-ozet"); if (u) u.scrollIntoView({ block: "start" });
  }
  function tamDegisti() { if (!tamEleman()) tamKapat(document.querySelector(".ksr.tam")); }
  document.addEventListener("fullscreenchange", tamDegisti);
  document.addEventListener("webkitfullscreenchange", tamDegisti);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !tamEleman()) tamKapat(document.querySelector(".ksr.tam")); });

  // ---------- Soru ekranı ----------
  // Derse dönüş (29.12.2026 kullanıcı): çözümün altında "Takıldıysan: ders"; ders açılınca altta "Soruma dön". Eşleme: set.ders (uret.py, ders-donus.typ).
  function dersAdi(kitap, no) {
    var a = "";
    window.KK_KITAPLAR.raflar.forEach(function (r) { (r.kitaplar || []).forEach(function (k) { if (k.id === kitap) k.bolumler.forEach(function (b) { b.dersler.forEach(function (d) { if (d.no === no) a = d.ad; }); }); }); });
    return a;
  }
  function dersSatiri(kitap, s) {
    var l = window.KK_KITAP_AC && s.set.ders ? s.set.ders[s.no - 1].filter(function (n) { return dersAdi(kitap, n); }) : [];
    return l.length ? '<p class="ksr-ders"><span>Takıldıysan:</span>' + l.map(function (n) { return '<button type="button" data-ders="' + n + '">' + n + " " + dersAdi(kitap, n) + " →</button>"; }).join("") + "</p>" : "";
  }
  function donusKaldir() { var e = document.querySelector(".ksr-don"); if (e) e.remove(); }
  function derseGit(kitap, no, yazi, geri) {
    donusKaldir(); tamKapat(document.querySelector(".ksr.tam"));
    if (!window.KK_KITAP_AC(rafi(kitap) + "/" + kitap + "/" + no)) return;
    var d = document.querySelector('details.kders[data-yol="' + rafi(kitap) + "/" + kitap + "/" + no + '"]'), b = document.createElement("div");
    b.className = "ksr-don";
    b.innerHTML = '<button type="button" class="btn primary">← Soruma dön<small>' + yazi + '</small></button><button type="button" class="ksr-don-kapat" aria-label="Dönüş düğmesini kapat">✕</button>';
    b.firstChild.onclick = function () { donusKaldir(); d.open = false; geri(); };
    b.lastChild.onclick = donusKaldir;
    document.body.appendChild(b);
    d.addEventListener("toggle", function kapandi() { if (!d.open) { d.removeEventListener("toggle", kapandi); if (b.isConnected) b.remove(); } });
  }

  // secim: { setler: ["1.3.2"] } ya da { tekrar: true } (kitaptaki bütün çözülemeyenler)
  function kur(kok, kitap, secim) {
    kok.classList.add("ksr");
    kok.innerHTML = '<p class="ksr-not">Sorular açılıyor…</p>';
    yukle(kitap).then(function () { baslat(kok, kitap, secim); }).catch(function () { hata(kok); });
  }
  function hata(kok) { kok.innerHTML = "<p>Sorular açılamadı. İnternetini kontrol edip sayfayı yenile.</p>"; }

  function baslat(kok, kitap, secim) {
    var setler = window.KK_SORULAR[kitap].setler.filter(function (s) { return (secim.setler || []).indexOf(s.id) >= 0; });
    var kuyruk = [], yer = 0, tekrar = false, set = setler[0], asama = "soru", ipucu = 0, ipuclu = false, yardim = false, isaret = "", kazandi = false, sayildi = false, vurgu = false, neden = "", acele = "", tasi = "", haber = "";  // acele: şıklı sorunun uyarısı; tasi → haber: şıksız soruda "Hayır" deyince sonraki ekranda çıkan uyarı; asama: soru | kontrol | cozum (kendi baktı, seçecek) | yanlis (cevabı tutmadı) | dogru (doğru şıkkı işaretledi)

    function setAc(s) {
      set = s; tekrar = false; kuyruk = sorulari(kitap, s);
      var k = oku(), ilk = kuyruk.findIndex(function (q) { return k[q.id] === undefined; });
      git(ilk < 0 ? kuyruk.length : ilk);
    }
    function tekrarAc() { tekrar = true; kuyruk = cozemedikleri(kitap); git(0); }
    function git(i, kaydir) { yer = i; haber = tasi; tasi = acele = ""; asama = "soru"; ipucu = 0; ipuclu = false; isaret = neden = ""; kazandi = sayildi = yardim = false; ciz(kaydir); }

    function resim(l, ad) {
      return '<div class="ksr-cizim" role="img" aria-label="' + ad + '">' + l[dar() ? 1 : 0] + "</div>";  // [bilgisayar, telefon]
    }
    function dugme(is, sinif, yazi) {
      return '<button type="button" class="btn ' + sinif + '" data-is="' + is + '"' + (ACIKLAMA[is] ? " data-aciklama" : "") + ">" + yazi + "</button>";
    }

    function ciz(kaydir) {
      balonKapat();
      var s = kuyruk[yer];
      if (s && !cizim[kitap + "/" + s.set.id]) {
        kumeYukle(kitap, s.set.id).then(function () { ciz(kaydir); }).catch(function () { hata(kok); });
        return;
      }
      var k = oku(), kalan = cozemedikleri(kitap).length, h = "";
      if (setler.length > 1) h += '<div class="ksr-testler">' + setler.map(function (t, i) {
        var c = sorulari(kitap, t).filter(function (q) { return k[q.id] === 1; }).length;
        return '<button type="button" data-set="' + i + '" aria-pressed="' + (!tekrar && t === set) + '"><strong>Test ' + t.id.split("-").pop() + "</strong>" +
          (t.ad ? "<small>" + t.ad + "</small>" : "") + "<span>" + c + " / " + t.n + " çözüldü</span></button>";
      }).join("") + "</div>";
      if (setler.length) h += tekrar && setler.length === 1 ? '<button type="button" class="ksr-tekrar" data-is="don">← ' + kumeAd(set) + "</button>"
        : '<button type="button" class="ksr-tekrar" data-is="tekrar" aria-pressed="' + tekrar + '"' + (kalan ? "" : " disabled") + ">🔁 Çözemediğim soruları getir <b>" + kalan + "</b></button>";

      var haberP = haber ? '<p class="dk-hizli dk-haber" role="status">' + haber + "</p>" : "";
      if (!s) { saatDur(kok); h += haberP + ozet(k, kalan); }
      else {
        var d = k[s.id], q = cizim[kitap + "/" + s.set.id][s.no - 1], sikli = !!s.cevap;
        var kumlu = s.set.tur !== "merak";
        if (asama === "soru" && kumlu) saatBasla(kok, s.id); else saatDur(kok);
        if (sikli) h += dikkatHtml(rafi(kitap), !!kok.querySelector(".dikkat[open]"), vurgu);
        h += '<div class="ksr-noktalar">' + kuyruk.map(function (x, i) {
          var r = k[x.id];
          return '<button type="button" data-git="' + i + '" class="' + (r === 1 ? "iyi" : r === 0 ? "kotu" : "") + '"' + (i === yer ? ' aria-current="true"' : "") +
            ' aria-label="Soru ' + (i + 1) + (r === 1 ? ", çözdün" : r === 0 ? ", çözemedin" : "") + '">' + (i + 1) + "</button>";
        }).join("") + '<button type="button" class="ksr-tam-ac" data-is="tam">⛶ Tam ekran</button></div>';
        h += haberP + (asama === "soru" && kumlu ? kumHtml(s.id, yer) : "");
        var b = bant(kitap, s.set);
        h += '<div class="ksr-kart ksr-' + b.tema + '">' + b.html + '<div class="ksr-sayfa"><div class="ksr-soruluk"><span class="ksr-num">' + s.no + "</span>" + resim(q.s, kumeAd(s.set) + ", soru " + s.no) + "</div>";
        if (asama === "soru" || asama === "kontrol") for (var i = 0; i < ipucu; i++) h += '<div class="ksr-ipucu"><p class="ksr-no">' + (q.i[0].length > 1 ? i + 1 + ". ipucu" : "💡 İpucu") + "</p>" + resim(q.i.map(function (v) { return v[i]; }), i + 1 + ". ipucu") + "</div>";
        if (asama === "cozum" || asama === "yanlis" || (asama === "dogru" && yardim) || (asama === "kontrol" && !sikli)) h += '<div class="ksr-cozum"><p class="ksr-no">Çözüm</p>' + resim(q.c, "Çözüm" + (sikli ? ". Cevap: " + s.cevap : "")) +
          (s.set.tur === "tarama" ? '<p class="ksr-cevap">Cevap: ' + s.cevap + "</p>" : "") + dersSatiri(kitap, s) + "</div>";
        h += '</div><p class="ksr-alt"><span>' + kumeAd(s.set) + " · Soru " + s.no + "</span>" +
          (d === 1 ? '<span class="iyi">✓ çözdün</span>' : d === 0 ? '<span class="kotu">✗ çözemedin</span>' : "") + "</p></div>";
        var dh = sayildi && dikkatHesap(rafi(kitap)), anlik = dh ? '<p class="dikkat dk-anlik">🎯 ' + sonYazi(dh) + " " + (dh.anlik.hal === null ? "" : isaretCiz(dh.anlik.hal, vurgu)) + "</p>" : "";
        var sonraki = yer + 1 < kuyruk.length ? "Sonraki soru →" : "Bitir →";
        if (asama === "soru") {
          if (q.i && ipucu < q.i[0].length) h += '<div class="ksr-dugmeler">' + dugme("ipucu", "ksr-getir", "💡 " + (q.i[0].length > 1 ? ipucu + 1 + ". ipucunu göster" : "İpucu göster")) + "</div>" +
            (ipucu ? "" : '<p class="ksr-not ksr-ipucu-not">' + (d === 1 ? "Bu soruyu daha önce çözdün; ipucu alsan da işaretin değişmez." : IPUCU_NOT) + "</p>");
          if (ipuclu) h += '<p class="ksr-not ksr-ipucu-not" role="status">💡 İpucu aldın, soru çözemedim olarak işaretlendi. Şimdi çözmeyi dene; soru tekrar listende seni bekler.</p>';
          if (sikli) h += '<div class="ksr-siklar" role="group" aria-label="Cevabını işaretle"><span>Cevabın:</span>' + "ABCDE".split("").map(function (x) { return '<button type="button" data-sik="' + x + '">' + x + "</button>"; }).join("") + "</div>" + (d === undefined ? '<p class="ksr-not">Emin değilsen şık sallama, “Çözemedim” de; dikkat notun düşmez.</p>' : "");
          h += '<div class="ksr-dugmeler">' + (sikli ? "" : dugme("cozdum", "ksr-iyi", ADLAR.cozdum)) + dugme("cozemedim", "ksr-kotu", ADLAR.cozemedim) + dugme("cozum", "ksr-getir", ADLAR.cozum) +
            '<button type="button" class="ksr-soru" data-is="yardim" aria-expanded="' + yardim + '" aria-label="Düğmeler ne işe yarar?">?</button></div>';
          if (yardim) h += '<div class="ksr-yardim">' + (q.i ? "<p><strong>💡 İpucu:</strong> Çözüme bakmadan yol gösterir. " + IPUCU_NOT + "</p>" : "") + (sikli ? "<p><strong>A B C D E:</strong> Çözdükten sonra cevabını işaretle; doğru olup olmadığını hemen görürsün. İlk işaretin doğruysa 1 dikkat puanı alırsın.</p>" : "") + Object.keys(ADLAR).filter(function (a) { return !sikli || a !== "cozdum"; }).map(function (a) { return "<p><strong>" + ADLAR[a] + ":</strong> " + ACIKLAMA[a] + "</p>"; }).join("") +
            "<p>Kayıtların yalnız bu cihazda durur.</p>" +
            '<label class="ksr-fare"><input type="checkbox" data-fare' + (al(IPUCU).kapali ? "" : " checked") + "> Fareyle gelince açıklama çıksın</label></div>";
        } else if (asama === "kontrol") h += '<div class="ksr-kontrol" role="status"><p>' + (sikli ? "Doğru cevap: <strong>" + s.cevap + "</strong> " : "") + "Senin cevabın da bu mu?</p>" + (ipuclu ? '<p class="ksr-not">İpucu aldığın için soru tekrar listende kalır. İpucusuz çözünce listeden çıkar.</p>' : "") +
          '<div class="ksr-dugmeler">' + dugme("dogru", "ksr-iyi", "Evet, " + sonraki.toLocaleLowerCase("tr")) + dugme("yanlis", "ksr-kotu", sikli ? "Hayır, çözümü getir" : "Hayır, " + sonraki.toLocaleLowerCase("tr")) + "</div></div>";
        else if (asama === "dogru") h += '<div class="ksr-kontrol" role="status"><p><strong>✓ Doğru!</strong> Cevap ' + s.cevap + "." + (kazandi ? " +1 dikkat puanı" : "") + "</p>" + anlik +
          (kazandi ? "" : '<p class="ksr-not">' + (ipuclu ? "İpucu aldığın için soru tekrar listende kalır. İpucusuz çözünce listeden çıkar." : neden) + "</p>") +
          '<div class="ksr-dugmeler">' + dugme("ileri", "primary", sonraki) + (yardim ? "" : dugme("goster", "ksr-getir", "Çözümü gör")) + "</div></div>";
        else if (asama === "yanlis" && isaret) h += '<div class="ksr-kontrol" role="status"><p>✗ Senin işaretin <strong>' + isaret + "</strong> · Doğru cevap <strong>" + s.cevap + "</strong></p>" + anlik + (acele ? '<p class="dk-hizli">' + acele + "</p>" : "") + '<p class="ksr-not">Çözümü incele; soru tekrar listende seni bekler.</p><div class="ksr-dugmeler">' + dugme("ileri", "primary", sonraki) + "</div></div>";
        else if (asama === "cozum" && ipuclu) h += '<div class="ksr-kontrol" role="status"><p>Çözümü incele. İpucu aldığın için soru tekrar listende kalır; sonra ipucusuz dene.</p><div class="ksr-dugmeler">' + dugme("ileri", "primary", sonraki) + "</div></div>";
        else if (asama === "cozum") h += '<div class="ksr-kontrol" role="status"><p>Çözümü incele. Sen de doğru çözmüş müydün?</p><div class="ksr-dugmeler">' +
          dugme("baktim1", "ksr-iyi", ADLAR.cozdum) + dugme("baktim0", "ksr-kotu", ADLAR.cozemedim) + '</div><p class="ksr-not">Seçmeden geçersen soru ' + (d === 1 ? "çözdün" : "çözemedin") + ' diye kalır.</p></div>';
        else h += '<div class="ksr-dugmeler">' + dugme("ileri", "primary", sonraki) + "</div>";
      }
      kok.innerHTML = '<button type="button" class="ksr-tam-kapat" data-is="tam" aria-label="Tam ekrandan çık" title="Çık (Esc)">✕</button>' + h; vurgu = false;
      if (kaydir) { var ust = kok.querySelector(".ksr-noktalar, .ksr-ozet"); if (ust) ust.scrollIntoView({ block: "start" }); }
    }

    function ozet(k, kalan) {
      var iyi = kuyruk.filter(function (s) { return k[s.id] === 1; }).length, i = setler.indexOf(set);
      var h = '<div class="ksr-ozet">';
      if (tekrar && !kuyruk.length) h += "<h3>Tekrar edecek soru yok</h3><p>Çözemediğin ya da çözümüne baktığın sorular burada toplanır.</p>";
      else if (tekrar) h += "<h3>" + (kalan ? "Tekrar bitti" : "Hepsini çözdün 🎉") + "</h3><p>" + kuyruk.length + " sorudan " + iyi + " tanesini bu kez çözdün.</p>";
      else h += "<h3>" + kumeAd(set) + " bitti</h3><p>" + kuyruk.length + " sorudan <strong>" + iyi + "</strong> tanesini çözdün.</p>";
      h += '<div class="ksr-dugmeler">';
      if (kalan) h += dugme("tekrar", "ksr-getir", "🔁 Çözemediğim soruları getir");
      if (!tekrar) {
        h += dugme("bastan", "", "Soruları yeniden gör");
        if (i + 1 < setler.length) h += dugme("sonrakitest", "primary", "Test " + (i + 2) + " →");
      }
      return h + "</div></div>";
    }

    kok.onclick = function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.set) return setAc(setler[+b.dataset.set]);
      if (b.dataset.git) return git(+b.dataset.git);
      if (b.dataset.ders) {
        var don = yer, bu = kuyruk[yer];
        return derseGit(kitap, b.dataset.ders, kumeAd(bu.set) + ", soru " + bu.no, function () {
          if (!kok.isConnected || !kok.querySelector(".ksr-noktalar, .ksr-ozet")) { window.KK_KITAP_AC(rafi(kitap) + "/" + kitap + "/" + (bu.set.tur === "merak" ? "merak" : "kuzey")); return; }
          git(don, true);
        });
      }
      var s = kuyruk[yer], is = b.dataset.is;
      if (b.dataset.sik) {
        isaret = b.dataset.sik; var ok = isaret === s.cevap, eski = oku()[s.id], dk = al(DIKKAT);
        kazandi = sayildi = yardim = false; haber = acele = "";
        if (eski === undefined && !dk[s.id]) {
          var r = rafi(kitap), once = dikkatHesap(r).anlik.hal;
          dk[s.id] = [ok ? 1 : 0, gunNo()]; koy(DIKKAT, dk); kazandi = ok; sayildi = true;
          vurgu = dikkatHesap(r).anlik.hal !== once; acele = aceleKaydet(kitap, s.id, ok);
        } else neden = dk[s.id] ? "Dikkat puanı yalnız ilk işarette gelir; bu soruyu daha önce işaretlemiştin." : eski === 1 ? "Bu soruyu daha önce çözmüştün, dikkat puanına girmez."
          : "Bu soruda önce “Çözemedim” dedin, ipucu aldın ya da çözüme baktın; bu yüzden dikkat puanına girmez. Artık çözdün, tekrar listenden çıktı.";
        yaz(s.id, ok && !ipuclu ? 1 : 0); asama = ok ? "dogru" : "yanlis"; ciz(); kok.querySelector(ok ? ".ksr-kontrol" : ".ksr-cozum").scrollIntoView({ block: "nearest" }); return;
      }
      if (ACIKLAMA[is]) { var a = al(IPUCU); a[is] = (a[is] || 0) + 1; koy(IPUCU, a); }
      switch (is) {
        case "tam": return kok.classList.contains("tam") ? tamKapat(kok) : tamAc(kok);
        case "kum": koy(KUM, al(KUM).kapali ? {} : { kapali: 1 }); return ciz();
        case "tekrar": return tekrarAc();
        case "don": return setAc(set);
        case "bastan": return git(0);
        case "sonrakitest": return setAc(setler[setler.indexOf(set) + 1]);
        case "yardim": yardim = !yardim; return ciz();
        case "ipucu": ipucu++; if (oku()[s.id] !== 1) { yaz(s.id, 0); ipuclu = true; } return ciz();
        case "goster": yardim = true; return ciz();
        case "cozdum": asama = "kontrol"; return ciz();
        case "dogru": if (oku()[s.id] === undefined && s.set.tur !== "merak") aceleKaydet(kitap, s.id, 1); yaz(s.id, ipuclu ? 0 : 1); return git(yer + 1, true);
        case "cozemedim": yaz(s.id, 0); return git(yer + 1, true);
        case "yanlis": if (oku()[s.id] === undefined && s.set.tur !== "merak") tasi = aceleKaydet(kitap, s.id, 0).replace(/^Bu cevap/, "Önceki cevabın").replace("bir daha oku", "sonuna kadar oku"); yaz(s.id, 0); if (!s.cevap) return git(yer + 1, true); asama = "yanlis"; return ciz();
        case "cozum": if (oku()[s.id] !== 1) yaz(s.id, 0); asama = "cozum"; return ciz();
        case "baktim1": yaz(s.id, 1); return git(yer + 1, true);
        case "baktim0": yaz(s.id, 0); return git(yer + 1, true);
        case "ileri": return git(yer + 1, true);
      }
    };
    kok.onchange = function (e) {
      if (!e.target.matches("[data-fare]")) return;
      koy(IPUCU, e.target.checked ? {} : { kapali: 1 });  // yeniden açılınca kullanım sayıları da sıfırlanır
    };
    if (!kok.dataset.bagli) { kok.dataset.bagli = "1"; balonBagla(kok);
      kok.addEventListener("animationend", function (e) { if (e.target.classList.contains("kum-a")) { var x = e.target.closest(".kum"); x.classList.add("bitti"); x.querySelector("span").textContent = KUM_BITTI; } });
    }
    if (secim.tekrar) tekrarAc(); else setAc(set);
  }

  // ---------- Kitaplar sayfasında fasikülün sonundaki satırlar ----------
  function satirlar(yol, kitap) {
    return [
      { ek: "kuzey", ikon: "🧭", ad: "Kuzey Testleri", bilgi: "yeni nesil sorular", tur: "kuzey" },
      { ek: "merak", ikon: "✨", ad: "Meraklısına Matematik", bilgi: "zor sorular", tur: "merak" },
      { ek: "tekrar", ikon: "🔁", ad: "Çözemediğim Sorular", tekrar: true }
    ].map(function (x) {
      var d = document.createElement("details");
      d.className = "kbolum ksr-satir"; d.setAttribute("data-yol", yol + "/" + x.ek);
      d.innerHTML = '<summary><span class="kbolum-no">' + x.ikon + '</span><span class="kbolum-ad">' + x.ad + '</span><span class="kbolum-bilgi">' + (x.bilgi || "") + "</span></summary><div></div>";
      if (x.tekrar) {
        var yazi = function () { var n = sayCozemedi(kitap.id); d.querySelector(".kbolum-bilgi").textContent = n ? n + " soru" : "şimdilik yok"; };
        yazi(); document.addEventListener("kk-soru-kayit", yazi);
      }
      d.addEventListener("toggle", function () {
        var kok = d.querySelector("div");
        if (!d.open) { tamKapat(kok); saatDur(kok); kok.innerHTML = ""; return; }
        yukle(kitap.id).then(function () {
          function basla() { kur(kok, kitap.id, x.tekrar ? { tekrar: true } : { setler: window.KK_SORULAR[kitap.id].setler.filter(function (s) { return s.tur === x.tur; }).map(function (s) { return s.id; }) }); }
          if (x.tekrar || !kitap.kapak) { basla(); return; }
          // Kapak testin ilk sayfası (29.12.2026 kullanıcı); düğmeye ya da kapağa dokununca sorular gelir
          kok.innerHTML = '<button type="button" class="ksr-kapak" aria-label="' + x.ad + ': sorulara geç" style="display:block;width:100%;max-width:900px;margin:0 auto;padding:0;border:0;background:none;cursor:pointer"><img src="' + window.KK_KITAPLAR.taban + kitap.klasor + "/" + x.ek + "-kapak.jpg?v=" + kitap.kapak + '" alt="" width="1157" height="1638" style="display:block;width:100%;height:auto;border-radius:12px"></button><p style="text-align:center;margin:14px 0"><button type="button" class="btn primary">Sorulara geç →</button></p>';
          kok.querySelectorAll("button").forEach(function (b) { b.onclick = basla; });
        }).catch(function () { hata(kok); });
      });
      return d;
    });
  }
  window.KK_KITAP_SORU = { kur: kur, satirlar: satirlar, dikkatKutu: dikkatKutu };
})();
