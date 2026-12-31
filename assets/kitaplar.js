// 📘 Kitaplar sayfası (kitaplar.html). Veri: data/kitaplar.js (window.KK_KITAPLAR).
// Üst sekmeler Lise · Üniversite (06.12.2026); Lise'nin altında alt sekmeler TYT · AYT. Raf sekmeleri ( 05.12.2026 kullanıcı: Lise rafı TYT (Sayılar) ve AYT (Fonksiyonlar) diye ikiye ayrıldı; eski #lise ve #yks linkleri AYT'yi açar) → kitap → bölüm → ders akordiyonu.
// Ders açılınca konu anlatımı PDF'i (app.js → KK_renderPdf); altında "Şimdi ne yapmak istersin?":
// ✏️ Çalışma Soruları · ⚡ Hızlı Test · 🎥 Video · Sonraki ders. Bölümün sonunda tarama testleri.
// Linkler: kitaplar.html#tyt, #tyt/sayilar/1.1.1 (ders), #ayt/fonksiyonlar/1.1/test (bölüm testleri).
// Cihazda sadece son açılan raf hatırlanır (localStorage "kk-kitap-v1").
(function () {
  "use strict";
  var V = window.KK_KITAPLAR;
  var sekmeler = document.getElementById("kitap-sekmeler");
  var raflar = document.getElementById("kitap-raflar");
  window.KK_KITAP_ARAC = { pdfKutu: pdfKutu, esc: esc };  // altyapi.html de kullanır
  if (!V || !sekmeler || !raflar) return;

  var ANAHTAR = "kk-kitap-v1";
  function kayitOku() { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } }
  function kayitYaz(k) { try { localStorage.setItem(ANAHTAR, JSON.stringify(k)); } catch (e) {} }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function dosya(kitap, ad) { return V.taban + kitap.klasor + "/" + ad + ".pdf"; }
  function tire(no) { return no.replace(/\./g, "-"); }
  // Gizli çözümler (11.12.2026): kitapta gizle: true ise klasördeki gizle.json okunur (site-bol.py yazar).
  var gizleler = {};
  function pdfAc(el, kitap, ad) {
    var hata = '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>';
    if (!kitap.gizle) { window.KK_renderPdf(el, dosya(kitap, ad), hata); return; }
    if (!gizleler[kitap.id]) {
      gizleler[kitap.id] = fetch(V.taban + kitap.klasor + "/gizle.json?v=" + (kitap.gizle === true ? "" : kitap.gizle))
        .then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    }
    gizleler[kitap.id].then(function (g) { window.KK_renderPdf(el, dosya(kitap, ad), hata, { gizle: g[ad + ".pdf"] || [], calisma: /-calisma$/.test(ad) }); });
  }

  // 📖 Konu Anlatımı kitap gibi akar (25.12.2026 kullanıcı): kitap.akis varsa bütün fasikül tek PDF (tam.pdf), ders kendi
  // sayfalarını gösterir: anlatım → örnekler → çalışma soruları; bölümün son dersinde ardından tarama testleri. Ders bitince DURUR,
  // başlıkla ekrandaki ders hep aynı olsun; sonraki ders sondaki düğmeyle açılır.
  // Soru sayfalarının önündeki şerit, aynı soruları tek tek çözme sistemini (kitap-soru.js) açar. Harita: tam.json (site-bol.py).
  var akislar = {};
  function akisAc(el, raf, kitap, no, sonraki) {
    var kok = V.taban + kitap.klasor + "/tam", hata = '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>';
    if (!akislar[kitap.id]) akislar[kitap.id] = fetch(kok + ".json?v=" + kitap.akis).then(function (r) { if (!r.ok) throw 0; return r.json(); });
    akislar[kitap.id].then(function (h) {
      if (!el.isConnected) return;
      var ara = {}, adlar = {}, bolum = no.split(".").slice(0, 2).join("."), kok2 = raf.id + "/" + kitap.id;
      var bolumSonu = !sonraki || sonraki.no.indexOf(bolum + ".") !== 0;
      kitap.bolumler.forEach(function (b) { adlar[b.no] = b.ad; b.dersler.forEach(function (d) { adlar[d.no] = d.ad; }); });
      function yerAdi(y) {
        var p = y[2].split("-test-");
        return { anlatim: y[2] + " " + adlar[y[2]], calisma: y[2] + " Çalışma Soruları", tarama: p[0] + " Tarama Testi " + p[1], kuzey: "Kuzey Testi " + y[2], merak: "Meraklısına Matematik", cozumler: "Çözümler" }[y[1]];
      }
      var yerler = h.yer.filter(function (y) { return y[2] === no || (bolumSonu && y[1] === "tarama" && y[2].indexOf(bolum + "-") === 0); });
      var bas = yerler[0][0], son = Math.max.apply(null, yerler.map(function (y) { return y[3]; }));
      yerler.forEach(function (y) {
        if (y[1] === "anlatim" || y[1] === "cozumler") return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "akis-coz akis-" + y[1];
        b.innerHTML = "<span>✍️ <strong>" + esc(yerAdi(y)) + "</strong></span><span>Tek tek çöz, takılınca çözümü getir →</span>";
        b.onclick = function () { soruyaGit(kok2, y); };
        ara[y[0]] = b;
      });
      var bitis = document.createElement("div");
      bitis.className = "akis-bitis";
      bitis.innerHTML = "<p><strong>" + esc(no + " " + adlar[no]) + "</strong> bitti.</p><button type=\"button\" class=\"btn primary\">" + (sonraki ? "Sonraki ders: " + esc(sonraki.no + " " + sonraki.ad) : "Kuzey Testleri") + " →</button>";
      bitis.querySelector("button").onclick = function () { tamKapat(); if (!sonraki) raflar.querySelectorAll("details.kders[open]").forEach(function (x) { x.open = false; }); ac(kok2 + "/" + (sonraki ? sonraki.no : "kuzey")); };
      var pil = document.createElement("div");
      pil.className = "akis-yer";
      el.parentNode.appendChild(pil);
      window.KK_renderPdf(el, kok + ".pdf?v=" + kitap.akis, hata, { gizle: h.gizle, akis: {
        basla: bas, son: son, ara: ara, bitis: bitis,
        sayfaDegisti: function (s) {
          var y = yerler.filter(function (x) { return x[0] <= s; }).pop();
          pil.innerHTML = "<span>" + (y ? esc(yerAdi(y)) : esc(kitap.ad)) + "</span> " + (s - bas + 1) + " / " + (son - bas + 1);
        }
      } });
    }).catch(function () { delete akislar[kitap.id]; pdfAc(el, kitap, tire(no) + "-anlatim"); });
  }
  function tamKapat() {
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    document.documentElement.classList.remove("tam-ekranda");
  }
  function soruyaGit(kok, y) {
    var p = y[2].split("-test-"), son = Date.now() + 4000;
    var yol = kok + "/" + (y[1] === "tarama" ? p[0] + "/test" : y[1] === "calisma" ? y[2] : y[1]);
    tamKapat();
    var sec = y[1] === "calisma" ? "[data-tur=calisma]" : y[1] === "merak" ? "" : '[data-set="' + ((y[1] === "tarama" ? +p[1] : +y[2]) - 1) + '"]';
    raflar.querySelectorAll("details.kders[open]").forEach(function (x) { if (x.getAttribute("data-yol") !== yol) x.open = false; });
    ac(yol);
    (function dene() {
      var d = raflar.querySelector('details[data-yol="' + yol + '"]'), b = sec && d && d.querySelector(sec);
      if (b) { b.click(); d.scrollIntoView({ block: "start" }); }
      else if (sec && Date.now() < son) setTimeout(dene, 60);
    })();
  }

  // ⛶ Tam ekran (14.12.2026 kullanıcı): PDF alanının sağ üstünde düğme; tam ekranda sayfa rahat kaydırılır,
  // Esc ya da sağ üstteki ✕ ile normal görünüme dönülür. Tarayıcı izin verirse gerçek tam ekran da açılır.
  function pdfKutu(alan) {
    alan.innerHTML = '<div class="kitap-pdf-kap"><button type="button" class="tam-ac" aria-label="Tam ekran">⛶ Tam ekran</button>' +
      '<button type="button" class="tam-kapat" aria-label="Tam ekrandan çık" title="Çık (Esc)">✕</button><div class="pdf-view kitap-pdf"></div></div>';
    var kap = alan.firstChild, el = kap.querySelector(".pdf-view");
    function oranla(f) { var o = el.scrollTop / (el.scrollHeight || 1); f(); requestAnimationFrame(function () { el.scrollTop = o * el.scrollHeight; }); }
    function tusBas(e) { if (e.key === "Escape" && !document.fullscreenElement && !document.webkitFullscreenElement) kapat(); }
    function degisti() { if (!document.fullscreenElement && !document.webkitFullscreenElement) kapat(); }
    function ac() {
      if (kap.classList.contains("tam")) return;
      oranla(function () { kap.classList.add("tam"); document.documentElement.classList.add("tam-ekranda"); });
      document.addEventListener("keydown", tusBas);
      var iste = kap.requestFullscreen || kap.webkitRequestFullscreen;
      if (iste) {
        try {
          var s = iste.call(kap);
          setTimeout(function () {
            document.addEventListener("fullscreenchange", degisti);
            document.addEventListener("webkitfullscreenchange", degisti);
          }, 0);
          if (s && s.catch) s.catch(function () {});
        } catch (e) {}
      }
      el.focus({ preventScroll: true });
    }
    function kapat() {
      if (!kap.classList.contains("tam")) return;
      document.removeEventListener("keydown", tusBas);
      document.removeEventListener("fullscreenchange", degisti);
      document.removeEventListener("webkitfullscreenchange", degisti);
      if (document.fullscreenElement === kap && document.exitFullscreen) document.exitFullscreen().catch(function () {});
      else if (document.webkitFullscreenElement === kap && document.webkitExitFullscreen) document.webkitExitFullscreen();
      oranla(function () { kap.classList.remove("tam"); document.documentElement.classList.remove("tam-ekranda"); });
    }
    kap.querySelector(".tam-ac").onclick = ac;
    kap.querySelector(".tam-kapat").onclick = kapat;
    el.tabIndex = -1;
    return el;
  }

  var YAKINDA = {
    universite: "Calculus kitabı hazırlanıyor. Şimdilik Calculus derslerine <a href=\"dersler.html\">Dersler</a> sayfasından ulaşabilirsin."
  };

  // ---------- 🌍 Uluslararası Sınavlar (19.12.2026 kullanıcı) ----------
  // Üst sekme "Uluslararası Sınavlar"; altında her sınav bir raf (ESAT, TMUA, TARA, SAT, AP Calculus), sıra ve içerik
  // data/sinavlar.js'ten (KK_SINAVLAR) gelir. Orada { dosya } satırı = tek PDF kitap (kitap/sinavlar/<dosya>.pdf);
  // { raf } satırı = data/kitaplar.js'te chapter/section rafı (sinav: "<id>"); ap: true = Calculus kitabından AP dersleri.
  // Kitabı olmayan sınavda "Yakında" kutusu çıkar. Yeni kitap için yalnız data/sinavlar.js'e satır eklenir.
  var S = window.KK_SINAVLAR;
  function apTur(a, no) {
    if ((a.yok || []).indexOf(no) >= 0) return null;
    if ((a.bc || []).indexOf(no) >= 0) return "bc";
    if ((a.ab || []).indexOf(no) >= 0) return "ab";
    return a.varsayilan;
  }
  function apKitaplari() {
    var uni = V.raflar.filter(function (r) { return r.id === "universite"; })[0];
    var sonuc = [];
    (uni ? uni.kitaplar : []).forEach(function (kitap) {
      var a = (S.ap || {})[kitap.id];
      if (!a) return;
      var bolumler = [];
      kitap.bolumler.forEach(function (b) {
        var dersler = [];
        b.dersler.forEach(function (ders) {
          var t = apTur(a, ders.no);
          if (!t) return;
          var kopya = {};
          for (var x in ders) if (Object.prototype.hasOwnProperty.call(ders, x)) kopya[x] = ders[x];
          if (t === "bc") kopya.rozet = "bc";
          dersler.push(kopya);
        });
        if (dersler.length) bolumler.push({ no: b.no, ad: b.ad, hizliTest: b.hizliTest, dersler: dersler });
      });
      if (bolumler.length) sonuc.push({ id: kitap.id, ad: kitap.ad, klasor: kitap.klasor, gizle: kitap.gizle, hizliDosya: kitap.hizliDosya, bolumler: bolumler });
    });
    return sonuc;
  }
  if (S && S.sinavlar) {
    var uluRaflar = V.raflar.filter(function (r) { return r.ust === "uluslararasi"; });
    var yer = V.raflar.indexOf(uluRaflar[0]);
    var diger = V.raflar.filter(function (r) { return r.ust !== "uluslararasi"; });
    var sinavRaflari = S.sinavlar.map(function (sn) {
      var raf = uluRaflar.filter(function (r) { return r.sinav === sn.id; })[0] ||
        { id: sn.id, ust: "uluslararasi", ad: sn.ad, ikon: sn.ikon, kitaplar: [] };
      raf.sinavBilgi = sn;
      if (sn.ap) raf.kitaplar = apKitaplari();
      (sn.kitaplar || []).forEach(function (k) {
        if (k.raf && k.grup) (raf.grupBaslik = raf.grupBaslik || {})[k.grup] = k.ad + (k.bilgi ? " · " + k.bilgi : "");  // bir rafta iki kitap (TARA)
        else if (k.raf) raf.rafBaslik = k.ad + (k.bilgi ? " · " + k.bilgi : "");
        else if (k.dosya) raf.kitaplar.push({ id: k.dosya, ad: k.ad, bilgi: k.bilgi, pdf: S.taban + k.dosya + ".pdf" });
      });
      if (!raf.kitaplar.length) raf.yakinda = esc(sn.yakinda || "Bu sınavın kitabı hazırlanıyor.");
      return raf;
    });
    if (yer < 0) yer = diger.length;
    V.raflar = diger.slice(0, yer).concat(sinavRaflari, diger.slice(yer));
  }
  function sinavKutu(raf) {
    var sn = raf.sinavBilgi;
    return '<div class="sinav-bilgi raf-sinav-bilgi"><h2>' + sn.ikon + " " + esc(sn.ad) + " <small>" + esc(sn.uzun || "") + "</small></h2><p>" + esc(sn.bilgi || "") + "</p>" +
      (sn.ap ? '<p class="ap-anahtar">Calculus kitabımızdan yalnız AP\'de çıkan dersler. <span class="ap-rozet bc">BC</span> yazan dersler yalnız AP Calculus BC\'de var, öbürleri AB ve BC\'de.</p>' : "") +
      "</div>" + (raf.rafBaslik ? '<p class="raf-baslik">' + esc(raf.rafBaslik) + "</p>" : "");
  }

  // ---------- Üst sekmeler (Lise · Üniversite), alt sekmeler (TYT · AYT) ve raflar ----------
  var USTLER = V.ustler || {};
  function ustId(raf) { return raf.ust || raf.id; }
  var ustSira = [];
  V.raflar.forEach(function (raf) { if (ustSira.indexOf(ustId(raf)) < 0) ustSira.push(ustId(raf)); });

  // "Sen hangisisin?" (ana sayfa, kk-kitle-v1) seçimine göre o grup en başta durur ve her girişte açık gelir
  // (11.12.2026 kullanıcı): lise / sınav → Lise, üniversite → Üniversite. Seçim yoksa son açılan raf.
  var kitle = ""; try { kitle = localStorage.getItem("kk-kitle-v1") || ""; } catch (e) {}
  var kitleUst = { lise: "lise", sinav: "lise", uni: "universite" }[kitle];
  if (kitleUst && ustSira.indexOf(kitleUst) > 0) { ustSira.splice(ustSira.indexOf(kitleUst), 1); ustSira.unshift(kitleUst); }

  ustSira.forEach(function (u) {
    var ilk = V.raflar.filter(function (r) { return ustId(r) === u; })[0];
    var bilgi = USTLER[u] || { ad: ilk.kisa || ilk.ad, ikon: ilk.ikon };
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "ust-" + u;
    b.innerHTML = bilgi.ikon + " " + esc(bilgi.ad);
    b.addEventListener("click", function () {
      var son = (kayitOku().alt || {})[u];
      rafSec(son && rafVar(son) && ustId(rafBul(son)) === u ? son : ilk.id, true);
    });
    sekmeler.appendChild(b);
  });

  var altSekmeler = document.createElement("div");
  altSekmeler.className = "sekmeler alt-sekmeler";
  altSekmeler.setAttribute("role", "tablist");
  altSekmeler.setAttribute("aria-label", "Kitap rafları");
  sekmeler.parentNode.insertBefore(altSekmeler, raflar);

  V.raflar.forEach(function (raf, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "sekme-" + raf.id;
    b.setAttribute("aria-controls", "raf-" + raf.id);
    b.setAttribute("data-ust", ustId(raf));
    b.innerHTML = raf.ikon + " " + (raf.kisa ? '<span class="nav-uzun">' + esc(raf.ad) + '</span><span class="nav-kisa">' + esc(raf.kisa) + "</span>" : esc(raf.ad));
    b.addEventListener("click", function () { rafSec(raf.id, true); });
    if (raf.ust) altSekmeler.appendChild(b);

    var p = document.createElement("div");
    p.id = "raf-" + raf.id;
    p.setAttribute("role", "tabpanel");
    p.setAttribute("aria-labelledby", raf.ust ? b.id : "ust-" + raf.id);
    p.hidden = true;
    if (raf.deneme && window.KK_DENEME) {  // 📝 Denemeler (17.12.2026): assets/denemeler.js
      window.KK_DENEME.kur(p, { pdfKutu: pdfKutu, esc: esc, dersAc: ac });
    } else if (raf.provalar) {  // 📝 Üniversite: vize ve final provaları + dönem puanı (27.12.2026 kullanıcı: lisedeki Denemeler gibi ayrı düğme)
      p.innerHTML = provaKutu(raf.provalar) + '<a class="dn-altyapi-bag" href="altyapi.html" style="margin:0 0 22px"><strong>📐 Calculus\'a hazır mısın?</strong><span>Altyapı testleriyle hangi konuda takıldığını bul →</span></a>'; donemKur(p);
      p.querySelector(".dn-altyapi-bag").onclick = function () { try { localStorage.setItem("kk-kitle-v1", "uni"); localStorage.setItem("kk-altyapi-bolum", "calculus"); } catch (e) {} };  // Üniversite → Calculus testleri açık gelir
    } else if (!raf.kitaplar.length) {
      p.innerHTML = (raf.sinavBilgi ? sinavKutu(raf) : "") + (raf.sinavBilgi && raf.sinavBilgi.deneme ? '<a class="dn-altyapi-bag" href="sinavlar.html#' + esc(raf.id) + '"><strong>📝 ' + esc(raf.ad) + ' denemeleri</strong><span>Gerçek sınav düzeninde, süreli çöz →</span></a>' : "") + '<div class="kitap-yakinda"><strong>Yakında</strong><p>' + (raf.yakinda || YAKINDA[raf.id] || "Bu bölümün kitapları hazırlanıyor.") + "</p></div>";
    } else {
      if (raf.sinavBilgi) p.innerHTML = sinavKutu(raf);
      if (window.KK_KITAP_SORU && raf.kitaplar.some(function (k) { return k.sorular; })) p.appendChild(window.KK_KITAP_SORU.dikkatKutu(raf.id));  // 🎯 Dikkat puanı
      var sonGrup = "";
      raf.kitaplar.forEach(function (k) {
        if (k.grup && k.grup !== sonGrup) p.insertAdjacentHTML("beforeend", '<p class="raf-baslik">' + esc((raf.grupBaslik || {})[k.grup] || "") + "</p>");
        sonGrup = k.grup;
        p.appendChild(kitapCiz(raf, k));
      });
    }
    raflar.appendChild(p);
  });

  // 📝 Vize ve final provaları (27.12.2026): bitirilen provada ✓ (kk-prova-<id>, sayfanın kendi kaydı)
  function provaKutu(liste) {
    function bitti(id) { try { return !!(JSON.parse(localStorage.getItem("kk-prova-" + id)) || {}).bitti; } catch (e) { return false; } }
    return '<section class="provalar"><h2>📝 Vize ve Final Provaları</h2><p>Calculus 1 için gerçek sınav düzeninde, süreli provalar. Kâğıda çöz; sınav bitince adım adım puanlı çözümler açılır. Sorular İngilizce, çözüm açıklamaları Türkçe.</p>' +
      liste.map(function (g) {
        var s = "";
        for (var n = 1; n <= g.sayi; n++) { var id = g.id + "-" + n, b = bitti(id); s += '<a href="kitap/provalar/' + id + '.html" aria-label="' + esc(g.ad) + " Provası " + n + (b ? " (bitti)" : "") + '">' + n + (b ? " ✓" : "") + "</a>"; }
        return '<div class="prova-satir prova-' + g.id + '"><div><strong>' + esc(g.ad) + "</strong><span>" + esc(g.bilgi) + "</span>" + (g.not ? '<span class="prova-not">' + esc(g.not) + "</span>" : "") + '</div><div class="prova-no">' + s + "</div></div>";
      }).join("") + '<p class="prova-ipucu">Final ile Serili Final\'in dört sorusu aynıdır. Okulunda diziler ve seriler Calculus 1\'deyse Serili Final\'i seç.</p></section>';
  }

  // 🧮 Dönem puanı (27.12.2026 kullanıcı): puan + yüzde; final boşsa hedef için finalden gereken puan. Yalnız cihazda (kk-donem-v1).
  function donemKur(p) {
    var SATIR = [["1. vize", 30], ["2. vize", 30], ["Final", 40], ["Quiz / ödev", 0]], k;
    try { k = JSON.parse(localStorage.getItem("kk-donem-v1")); } catch (e) {}
    if (!k || !k.p || !k.y) k = { p: ["", "", "", ""], y: SATIR.map(function (s) { return String(s[1]); }), h: "60" };
    var d = document.createElement("section");
    d.className = "donem";
    d.innerHTML = "<h2>🧮 Dönem puanını hesapla</h2><p>Puanlarını 100 üzerinden yaz. Yüzdeleri kendi dersinin izlencesine göre değiştir.</p>" +
      '<div class="donem-hazir">' + [[30, 30, 40], [25, 25, 50], [40, 0, 60]].map(function (y) { return '<button type="button" data-y="' + y + ',0">' + y.filter(Boolean).join(" – ") + "</button>"; }).join("") + "</div>" +
      '<div class="donem-tablo"><span></span><b>Puan</b><b>Yüzde</b>' + SATIR.map(function (s, i) {
        return "<span>" + s[0] + '</span><input inputmode="decimal" autocomplete="off" data-t="p" data-i="' + i + '" aria-label="' + s[0] + ' puanı" placeholder="–"><input inputmode="decimal" autocomplete="off" data-t="y" data-i="' + i + '" aria-label="' + s[0] + ' yüzdesi">';
      }).join("") + '<span>Hedef dönem puanı</span><input inputmode="decimal" autocomplete="off" data-t="h" aria-label="Hedef dönem puanı"><span></span></div>' +
      '<p class="donem-sonuc" aria-live="polite"></p>';
    var gir = d.querySelectorAll("input"), son = d.querySelector(".donem-sonuc");
    function sayi(s) { s = String(s).trim().replace(",", "."); return s === "" ? null : /^\d+(\.\d+)?$/.test(s) && +s <= 100 ? +s : NaN; }
    function yazi(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }
    function doldur() { gir.forEach(function (g) { var t = g.dataset.t; g.value = t === "h" ? k.h : k[t][g.dataset.i]; }); }
    function hesap() {
      var P = k.p.map(sayi), Y = k.y.map(function (y) { return sayi(y) || (sayi(y) === null ? 0 : sayi(y)); }), h = sayi(k.h);
      if (P.concat(Y, [h]).some(function (x) { return x !== null && isNaN(x); })) { son.textContent = "Puanlar ve yüzdeler 0 ile 100 arasında olmalı."; return; }
      var top = Y[0] + Y[1] + Y[2] + Y[3];
      if (Math.abs(top - 100) > 0.01) { son.textContent = "Yüzdelerin toplamı 100 olmalı, şu an " + yazi(top) + "."; return; }
      var t = 0, eksik = [];
      SATIR.forEach(function (s, i) { if (!Y[i]) return; if (P[i] === null) eksik.push(i); else t += P[i] * Y[i] / 100; });
      if (!eksik.length) { son.innerHTML = "Dönem puanın: <strong>" + yazi(t) + "</strong> / 100"; return; }
      if (eksik.length === 1 && eksik[0] === 2 && h !== null) {
        var g = (h - t) / Y[2] * 100;
        son.innerHTML = g <= 0 ? "Şu ana kadarki puanların " + yazi(h) + " için yetiyor." : g > 100 ? yazi(h) + " için finalden 100 almak da yetmiyor. En çok <strong>" + yazi(t + Y[2]) + "</strong> olur." :
          "Dönem puanının " + yazi(h) + " olması için finalden en az <strong>" + yazi(Math.ceil(g * 10 - 1e-9) / 10) + "</strong> almalısın.";
        return;
      }
      son.textContent = "Hesap için eksik: " + eksik.map(function (i) { return SATIR[i][0]; }).join(", ") + ". Yalnız finali boş bırakırsan finalden kaç alman gerektiğini söyler.";
    }
    function kaydet() { try { localStorage.setItem("kk-donem-v1", JSON.stringify(k)); } catch (e) {} hesap(); }
    d.addEventListener("input", function (e) { var g = e.target, t = g.dataset.t; if (t === "h") k.h = g.value; else k[t][g.dataset.i] = g.value; kaydet(); });
    d.querySelector(".donem-hazir").onclick = function (e) { var y = e.target.getAttribute("data-y"); if (!y) return; k.y = y.split(","); doldur(); kaydet(); };
    doldur(); hesap(); p.appendChild(d);
  }

  function rafBul(id) { return V.raflar.filter(function (r) { return r.id === id; })[0]; }
  function rafVar(id) { return !!rafBul(id); }

  function rafSec(id, kaydet) {
    var u = ustId(rafBul(id));
    ustSira.forEach(function (x) { document.getElementById("ust-" + x).setAttribute("aria-selected", x === u ? "true" : "false"); });
    var altVar = false;
    V.raflar.forEach(function (raf) {
      var sb = document.getElementById("sekme-" + raf.id);  // üst sekmesi kendisi olan rafın alt sekmesi yok
      if (sb) { sb.setAttribute("aria-selected", raf.id === id ? "true" : "false"); sb.hidden = ustId(raf) !== u; }
      if (raf.ust && raf.ust === u) altVar = true;
      document.getElementById("raf-" + raf.id).hidden = raf.id !== id;
    });
    altSekmeler.hidden = !altVar;
    if (kaydet) {
      var k = kayitOku(); k.raf = id;
      if (rafBul(id).ust) { k.alt = k.alt || {}; k.alt[u] = id; }
      kayitYaz(k);
      history.replaceState(null, "", "#" + id);
    }
  }

  function kitapCiz(raf, kitap) {
    if (kitap.pdf) return pdfKitapCiz(raf, kitap);
    var dersSay = 0, testSay = 0;
    kitap.bolumler.forEach(function (b) { dersSay += b.dersler.length; testSay += b.testler || 0; });
    var d = document.createElement("details");
    d.className = "kitap";
    // 06.12.2026 kullanıcı: ilk girişte sadece kitap adları alt alta; tıklanan kitabın bölümleri açılır, öbürleri kapanır.
    d.setAttribute("data-yol", raf.id + "/" + kitap.id);
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      raflar.querySelectorAll("details.kitap[open]").forEach(function (x) { if (x !== d) x.open = false; });
    });
    d.innerHTML = '<summary><span class="kitap-ad">' + esc(kitap.ad) + '</span><span class="kitap-bilgi">' +
      (raf.duz ? dersSay + " section" : kitap.bolumler.length + " bölüm · " + dersSay + " ders" + (testSay ? " · " + testSay + " tarama testi" : "")) + "</span></summary>" +
      (kitap.aciklama ? '<p class="kitap-aciklama">' + esc(kitap.aciklama) + "</p>" : "");
    var tum = [];  // sıralı ders listesi ("Sonraki ders" için)
    kitap.bolumler.forEach(function (b) {
      b.dersler.forEach(function (ders) { if (b.hizliTest && kitap.hizliDosya) ders.konu = b.hizliTest; tum.push(ders); });
    });

    // duz (ESAT, 18.12.2026): section'lar bölüm akordiyonu olmadan doğrudan ders satırı olarak listelenir.
    if (raf.duz) {
      var dl = document.createElement("div");
      dl.className = "kders-liste";
      tum.forEach(function (ders, i) { dl.appendChild(dersCiz(raf, kitap, ders, tum[i + 1] || null)); });
      d.appendChild(dl);
      return d;
    }
    kitap.bolumler.forEach(function (b, bi) {
      var bd = document.createElement("details");
      bd.className = "kbolum";
      bd.setAttribute("data-yol", raf.id + "/" + kitap.id + "/" + b.no);
      bd.innerHTML = '<summary><span class="kbolum-no">Bölüm ' + (bi + 1) + '</span><span class="kbolum-ad">' + esc(b.no + " " + b.ad) +
        '</span><span class="kbolum-bilgi">' + b.dersler.length + " ders" + (b.testler ? " · " + b.testler + " test" : "") + "</span></summary>";
      var liste = document.createElement("div");
      liste.className = "kders-liste";
      b.dersler.forEach(function (ders) {
        liste.appendChild(dersCiz(raf, kitap, ders, tum[tum.indexOf(ders) + 1] || null));
      });
      if (b.testler) liste.appendChild(testCiz(raf, kitap, b));
      bd.appendChild(liste);
      d.appendChild(bd);
    });
    // Kuzey Testleri, Meraklısına Matematik, Çözemediğim Sorular (kitap-soru.js)
    if (kitap.sorular && window.KK_KITAP_SORU) window.KK_KITAP_SORU.satirlar(raf.id + "/" + kitap.id, kitap).forEach(function (x) { d.appendChild(x); });
    return d;
  }

  // Tek PDF kitap (Uluslararası Sınavlar, data/sinavlar.js → dosya): açılınca kitabın tamamı sayfa içinde okunur.
  function pdfKitapCiz(raf, kitap) {
    var d = document.createElement("details");
    d.className = "kitap";
    d.setAttribute("data-yol", raf.id + "/" + kitap.id);
    d.innerHTML = '<summary><span class="kitap-ad">' + esc(kitap.ad) + '</span><span class="kitap-bilgi">' + esc(kitap.bilgi || "") +
      '</span></summary><div class="kitap-tam-pdf"></div>';
    d.addEventListener("toggle", function () {
      var yer = d.querySelector(".kitap-tam-pdf");
      if (!d.open) { yer.innerHTML = ""; return; }
      raflar.querySelectorAll("details.kitap[open]").forEach(function (x) { if (x !== d) x.open = false; });
      window.KK_renderPdf(pdfKutu(yer), kitap.pdf, '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>');
      if (window.KK_SAY) window.KK_SAY("kitap/" + raf.id + "/" + kitap.id, "Kitap: " + kitap.ad);
    });
    return d;
  }

  // Zamanlanmış video: videoTarih gelmeden link verilmez (YouTube'da henüz gizli).
  function videoVar(ders) {
    return !!ders.video && !(ders.videoTarih && Date.now() < Date.parse(ders.videoTarih));
  }

  function dersCiz(raf, kitap, ders, sonraki) {
    var d = document.createElement("details");
    d.className = "kders";
    d.setAttribute("data-yol", raf.id + "/" + kitap.id + "/" + ders.no);
    d.innerHTML = '<summary><span class="kders-no">' + esc(ders.no) + '</span><span class="kders-ad">' + esc(ders.ad) +
      (ders.rozet ? ' <span class="ap-rozet ' + ders.rozet + '">' + ders.rozet.toUpperCase() + "</span>" : "") + "</span></summary>";
    var govde = document.createElement("div");
    govde.className = "kders-govde";
    d.appendChild(govde);
    var kur = false;

    var SEC = {
      anlatim: { ikon: "📖", ad: "Konu Anlatımı" },
      calisma: { ikon: "✏️", ad: "Çalışma Soruları" },
      test: { ikon: "⚡", ad: "Hızlı Test" },
      video: { ikon: "🎥", ad: "Video" }
    };

    function goster(tur) {
      govde.querySelectorAll(".kders-sekme button").forEach(function (b) {
        b.setAttribute("aria-selected", b.getAttribute("data-tur") === tur ? "true" : "false");
      });
      var alan = govde.querySelector(".kders-alan");
      var sonra = govde.querySelector(".kders-sonra");
      if (tur === "calisma" && ders.calisma === false) {
        alan.innerHTML = '<div class="kitap-kutu"><strong>✏️ Çalışma soruları yakında</strong><p>Bu dersin çalışma soruları hazırlanıyor. O zamana kadar konu anlatımındaki örnekleri kendin çözmeyi dene.</p></div>';
        sonra.innerHTML = sonraCiz(tur);
      } else if (tur === "calisma" && kitap.sorular === true && window.KK_KITAP_SORU) {  // sorular tek tek; sayfa hâli düğmeyle
        alan.innerHTML = '<div></div><button type="button" class="btn ksr-pdf">📄 Çalışma sayfasını PDF olarak gör</button>';
        window.KK_KITAP_SORU.kur(alan.firstChild, kitap.id, { setler: [ders.no] });
        alan.querySelector(".ksr-pdf").onclick = function () { pdfAc(pdfKutu(alan), kitap, tire(ders.no) + "-calisma"); };
        sonra.innerHTML = sonraCiz(tur);
      } else if (tur === "anlatim" && kitap.akis) {
        akisAc(pdfKutu(alan), raf, kitap, ders.no, sonraki);
        sonra.innerHTML = sonraCiz(tur);
      } else if (tur === "anlatim" || tur === "calisma") {
        pdfAc(pdfKutu(alan), kitap, tire(ders.no) + "-" + tur);
        sonra.innerHTML = sonraCiz(tur);
      } else if (tur === "test") {
        sonra.innerHTML = sonraCiz(tur);
        if (!ders.konu) {
          alan.innerHTML = '<div class="kitap-kutu"><strong>⚡ Hızlı test yakında</strong><p>Bu dersin doğru/yanlış ve 3 şıklı kısa soruları hazırlanıyor. O zamana kadar çalışma sorularını çözebilirsin.</p></div>';
        } else {
          hizliTest(alan, kitap, ders);
        }
      } else if (tur === "video") {
        alan.innerHTML = videoVar(ders)
          ? '<div class="kitap-kutu"><p>Bu dersin animasyonlu kısa videosu YouTube kanalımızda: <strong>5 Dakikada Matematik</strong></p><a class="btn primary" href="' + esc(ders.video) + '" target="_blank" rel="noopener">🎥 Videoyu izle</a></div>'
          : '<div class="kitap-kutu"><strong>🎥 Video yakında</strong><p>' + (ders.video ? "Bu dersin videosu çok yakında burada." : "Bu dersin videosu çekilince buraya eklenecek.") + "</p></div>";
        sonra.innerHTML = sonraCiz(tur);
      }
    }

    function sonraCiz(tur) {
      var baslik = tur === "anlatim" ? "Konu anlatımı bitti mi? Şimdi ne yapmak istersin?" : "Şimdi ne yapmak istersin?";
      var h = '<p class="kders-sonra-baslik">' + baslik + '</p><div class="kders-secenekler">';
      ["anlatim", "calisma", "test", "video"].forEach(function (t) {
        if (t === tur || (t === "calisma" && ders.calisma === "yok")) return;
        var yakinda = (t === "test" && !ders.konu) || (t === "video" && !videoVar(ders)) || (t === "calisma" && ders.calisma === false);
        var ad = t === "anlatim" ? "Konu anlatımına dön" : t === "calisma" ? "Çalışma sorularını çöz" : t === "test" ? "Hızlı test çöz" : "Videoyu izle";
        h += '<button type="button" class="kders-secenek' + (yakinda ? " yakinda" : "") + '" data-git="' + t + '">' +
          '<span class="ikon">' + SEC[t].ikon + "</span><span>" + ad + (yakinda ? "<small>yakında</small>" : "") + "</span></button>";
      });
      if (sonraki) {
        h += '<button type="button" class="kders-secenek sonraki" data-sonraki><span class="ikon">➡️</span><span>Sonraki ders<small>' + esc(sonraki.no + " " + sonraki.ad) + "</small></span></button>";
      }
      return h + "</div>";
    }

    d.addEventListener("toggle", function () {
      if (!d.open) { govde.innerHTML = ""; kur = false; return; }
      digerleriniKapat(d);
      if (!kur) {
        kur = true;
        var sek = '<div class="kders-sekme" role="tablist">';
        ["anlatim", "calisma", "test", "video"].forEach(function (t) {
          if (t === "calisma" && ders.calisma === "yok") return;  // sorusu olmayan section (TARA 15.1, 8.2)
          sek += '<button type="button" role="tab" data-tur="' + t + '">' + SEC[t].ikon + ' <span class="kders-sekme-ad">' + SEC[t].ad + "</span></button>";
        });
        govde.innerHTML = sek + '</div><div class="kders-alan"></div><div class="kders-sonra"></div>';
        govde.querySelectorAll(".kders-sekme button").forEach(function (b) {
          b.addEventListener("click", function () { goster(b.getAttribute("data-tur")); });
        });
        govde.querySelector(".kders-sonra").addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          if (b.hasAttribute("data-sonraki")) { ac(raf.id + "/" + kitap.id + "/" + sonraki.no); return; }
          goster(b.getAttribute("data-git"));
          d.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        goster("anlatim");
      }
      history.replaceState(null, "", "#" + d.getAttribute("data-yol").split("/")[0]);
    });
    return d;
  }

  function testCiz(raf, kitap, b) {
    var d = document.createElement("details");
    d.className = "kders ktest";
    d.setAttribute("data-yol", raf.id + "/" + kitap.id + "/" + b.no + "/test");
    d.innerHTML = '<summary><span class="kders-no">📝</span><span class="kders-ad">Bölüm Sonu Tarama Testleri<small>' +
      esc(b.no + " " + b.ad) + " · " + b.testler + " test · " + (kitap.sorular === true ? "soru soru çöz, takılınca çözümü getir" : "cevap anahtarı testin sonunda") + "</small></span></summary>";
    var govde = document.createElement("div");
    govde.className = "kders-govde";
    d.appendChild(govde);

    function goster(n) {
      govde.querySelectorAll(".kders-sekme button").forEach(function (x) {
        x.setAttribute("aria-selected", +x.getAttribute("data-n") === n ? "true" : "false");
      });
      var alan = govde.querySelector(".kders-alan");
      pdfAc(pdfKutu(alan), kitap, tire(b.no) + "-test-" + n);
    }

    d.addEventListener("toggle", function () {
      if (!d.open) { govde.innerHTML = ""; return; }
      digerleriniKapat(d);
      if (kitap.sorular === true && window.KK_KITAP_SORU) {
        var kumeler = [];
        for (var t = 1; t <= b.testler; t++) kumeler.push(b.no + "-test-" + t);
        window.KK_KITAP_SORU.kur(govde, kitap.id, { setler: kumeler });
        history.replaceState(null, "", "#" + d.getAttribute("data-yol").split("/")[0]);
        return;
      }
      var sek = '<div class="kders-sekme" role="tablist">';
      for (var n = 1; n <= b.testler; n++) sek += '<button type="button" role="tab" data-n="' + n + '">Test ' + n + "</button>";
      govde.innerHTML = sek + '</div><div class="kders-alan"></div>';
      govde.querySelectorAll(".kders-sekme button").forEach(function (x) {
        x.addEventListener("click", function () { goster(+x.getAttribute("data-n")); });
      });
      goster(1);
      history.replaceState(null, "", "#" + d.getAttribute("data-yol").split("/")[0]);
    });
    return d;
  }

  // ---------- ⚡ Hızlı Test ----------
  // Testler'in kodu (assets/oyun.js → KK_ARAC) ve soru dosyaları sadece ilk Hızlı Test açılınca yüklenir.
  // Turda o dersten 5 soru: 3 tane 3 şıklı + 2 Doğru/Yanlış (yoksa hepsi şıklı). Sıra Testler'deki gibi:
  // önce hiç görülmemiş, sonra kaçırılmış, en son çözülmüş sorular. Cevaplar Testler'in puanına işlenir (kk-oyun-v1).
  var HIZLI_SAYI = 5, HIZLI_DY = 2;
  var yuklenen = {};
  function betik(dosya) {
    if (yuklenen[dosya]) return yuklenen[dosya];
    var v = /\?v=[^"'&]*/.exec((document.querySelector('script[src*="assets/kitaplar.js"]') || {}).src || "");
    yuklenen[dosya] = new Promise(function (ok, hata) {
      var sc = document.createElement("script");
      sc.src = dosya + (v ? v[0] : ""); sc.onload = ok;
      sc.onerror = function () { delete yuklenen[dosya]; hata(); };
      document.body.appendChild(sc);
    });
    return yuklenen[dosya];
  }
  function oyunYukle(kitap) {
    // Sıra önemli: soru dosyaları oyun.js'ten önce (oyun.js açılırken onları okur).
    // yks-sorular.js her zaman önce (KK_YKS'yi kurar); kitabın kendi dosyası (ör. yks-fonksiyonlar.js) ona ekler — oyun.html ile aynı sıra.
    return betik("data/sorular.js").then(function () { return betik("data/yks-sorular.js"); })
      .then(function () {  // hizliDosya tek dosya ya da dizi (ör. Fonksiyonlar: yks-fonksiyonlar.js + yks-fonksiyon-grafikleri.js)
        return [].concat(kitap.hizliDosya).reduce(function (p, d) {
          return p.then(function () { return d === "data/yks-sorular.js" ? null : betik(d); });
        }, Promise.resolve());
      })
      // Konuları yuvarlak soru sayısına tamamlayan sorular: her kitaptan sonra yeniden çağrılır, konu başına bir kez ekler.
      .then(function () { return betik("data/yks-tamamlama.js"); })
      .then(function () { if (window.KK_TAMAMLA) window.KK_TAMAMLA(); })
      .then(function () { return betik("assets/oyun.js"); })
      .then(function () { if (!window.KK_ARAC || !window.KK_OYUN) throw new Error("yok"); });
  }
  function karistir(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function hizliSec(ders) {
    var A = window.KK_ARAC, O = window.KK_OYUN, Y = window.KK_YKS || {};
    var c = (A.oku().cevap) || {};
    var durum = function (q) { var x = c[A.anahtar(q)]; return !x ? 0 : x[0] === 0 ? 1 : 2; };  // 0 yeni, 1 kaçırılmış, 2 çözülmüş
    var sirala = function (l) { return karistir(l).sort(function (a, b) { return durum(a) - durum(b); }); };
    var konular = [].concat(ders.konu);  // bölümde bir konu ya da birkaç konu (ör. 1.6: irrasyonel, reel, tanımsız)
    // oyun.js ilk açılan kitabın dosyasıyla kurulur; sonradan yüklenen kitabın soruları KK_YKS'den alınır.
    var konuSoru = function (k) {
      if (O.sorular[k] && O.sorular[k].length) return O.sorular[k];
      return (O.sorular[k] = ((Y.sorular || {})[k] || []).map(function (q) { q.b = q.b || "yks"; q.k = k; return q; }));
    };
    var mc = sirala(konular.reduce(function (t, k) { return t.concat(konuSoru(k)); }, []).filter(function (q) { return q.ders === ders.no; }));
    var dy = sirala((Y.dogruYanlis || []).filter(function (q) { return konular.indexOf(q.k) >= 0 && q.ders === ders.no; }))
      .map(function (q) { return { s: q.s, c: q.d ? ["Doğru", "Yanlış"] : ["Yanlış", "Doğru"], a: q.n || "", dy: true, k: q.k }; });
    var nDy = Math.min(HIZLI_DY, dy.length), nMc = Math.min(HIZLI_SAYI - nDy, mc.length);
    nDy = Math.min(dy.length, HIZLI_SAYI - nMc);
    return karistir(mc.slice(0, nMc).concat(dy.slice(0, nDy)));
  }
  function hizliTest(alan, kitap, ders) {
    alan.innerHTML = '<div class="kitap-kutu"><p>⚡ Sorular yükleniyor…</p></div>';
    oyunYukle(kitap).then(function () {
      var A = window.KK_ARAC, tur = { sorular: hizliSec(ders), i: 0, dogru: 0 };
      if (!tur.sorular.length) {
        alan.innerHTML = '<div class="kitap-kutu"><strong>⚡ Hızlı test yakında</strong><p>Bu dersin soruları hazırlanıyor.</p></div>';
        return;
      }
      alan.innerHTML = '<div class="oyun-kart hizli-kart">' +
        '<div class="hizli-ust"><strong>⚡ Hızlı Test · ' + esc(ders.no) + '</strong><span class="hizli-sira"></span></div>' +
        '<div class="hizli-soru"><p class="oyun-metin"></p><div class="oyun-secenekler"></div>' +
        '<p class="oyun-aciklama" hidden></p><button type="button" class="btn primary hizli-sonraki" hidden></button></div>' +
        '<div class="hizli-sonuc" hidden></div></div>';
      var kart = alan.firstChild, $ = function (s) { return kart.querySelector(s); };
      function ciz() {
        var q = tur.sorular[tur.i];
        $(".hizli-sira").textContent = (tur.i + 1) + " / " + tur.sorular.length;
        $(".oyun-metin").innerHTML = (q.dy ? '<span class="hizli-dy">Doğru mu, yanlış mı?</span>' : "") + A.soruHtml(q);
        var sira = q.dy ? (q.c[0] === "Doğru" ? [0, 1] : [1, 0]) : karistir(q.c.map(function (m, i) { return i; }));
        $(".oyun-secenekler").className = "oyun-secenekler" + (q.dy ? " hizli-dy-secenek" : "");
        $(".oyun-secenekler").innerHTML = sira.map(function (i) {
          return '<button type="button" class="oyun-secenek" data-i="' + i + '">' + A.bicim(q.c[i]) + "</button>";
        }).join("");
        $(".oyun-aciklama").hidden = true; $(".hizli-sonraki").hidden = true;
      }
      $(".oyun-secenekler").addEventListener("click", function (e) {
        var b = e.target.closest("[data-i]");
        if (!b || b.disabled) return;
        var q = tur.sorular[tur.i], dogru = b.getAttribute("data-i") === "0";
        Array.prototype.forEach.call(this.querySelectorAll("button"), function (x) {
          x.disabled = true;
          if (x.getAttribute("data-i") === "0") x.classList.add("dogru");
        });
        if (!dogru) b.classList.add("yanlis");
        A.cal(dogru ? "dogru" : "yanlis");
        A.cevapYaz(q, dogru);
        if (dogru) tur.dogru++;
        var ac = $(".oyun-aciklama");
        ac.className = "oyun-aciklama " + (dogru ? "iyi" : "kotu");
        ac.innerHTML = (dogru ? "✓ Doğru! " : "✗ Doğrusu: " + A.bicim(q.c[0]) + ". ") + (q.a ? A.bicim(q.a) : "") + " " + A.hataLink(q, "Hızlı Test " + ders.no);
        ac.hidden = false;
        var s = $(".hizli-sonraki");
        s.textContent = tur.i + 1 < tur.sorular.length ? "Sonraki soru →" : "Sonucu gör →";
        s.hidden = false;
      });
      $(".hizli-sonraki").addEventListener("click", function () {
        tur.i++;
        if (tur.i < tur.sorular.length) { ciz(); kart.scrollIntoView({ block: "nearest" }); return; }
        var n = tur.sorular.length, d = tur.dogru;
        $(".hizli-soru").hidden = true;
        var son = $(".hizli-sonuc");
        son.innerHTML = '<p class="oyun-sonuc-puan"><strong>' + d + "</strong> / " + n + "</p><p>" +
          (d === n ? "Harika! Bu dersi anlamışsın. Çalışma sorularıyla pekiştir ya da sonraki derse geç."
            : d >= n - 2 ? "İyi gidiyorsun. Kaçırdığın soruların konusuna anlatımdan bir kez daha bak."
            : "Konu anlatımına bir kez daha dön; sonra hızlı testi yeniden çöz.") +
          '</p><div class="oyun-dugmeler"><button type="button" class="btn primary" data-yeniden>🔁 Yeni 5 soru</button>' +
          '<a class="btn" href="oyun.html#' + esc([].concat(ders.konu)[0]) + '">⚡ Hızlı Test sayfasında bu bölüm</a></div>' +
          '<p class="kitap-not">Bu sorular Hızlı Test sayfasında da var; puanın ortak. Orada da önce görmediğin ve çözemediğin sorular gelir.</p>';
        son.hidden = false;
        son.querySelector("[data-yeniden]").addEventListener("click", function () { hizliTest(alan, kitap, ders); });
        kart.scrollIntoView({ block: "nearest" });
      });
      A.sesBaglam();
      ciz();
    }).catch(function () {
      alan.innerHTML = '<div class="kitap-kutu"><strong>Sorular yüklenemedi.</strong><p>Sayfayı yenileyip yeniden dene.</p></div>';
    });
  }

  // Aynı anda tek ders açık kalsın (PDF görüntüleyici tek).
  function digerleriniKapat(acik) {
    raflar.querySelectorAll("details.kders[open]").forEach(function (x) { if (x !== acik) x.open = false; });
  }

  // Yol: "ayt/fonksiyonlar/1.1.1" ya da "tyt/sayilar/1.1/test"
  function ac(yol) {
    var p = yol.split("/");
    rafSec(p[0], false);
    if (rafBul(p[0]).deneme) return !!(window.KK_DENEME && window.KK_DENEME.ac(p[1]));
    var el = raflar.querySelector('details[data-yol="' + yol.replace(/"/g, "") + '"]');
    if (!el) return false;
    var kd = raflar.querySelector('details.kitap[data-yol="' + p.slice(0, 2).join("/") + '"]');
    if (kd) kd.open = true;
    if (p.length < 3) { setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 300); return true; }
    var bolumYol = p.length > 3 ? p.slice(0, 3).join("/") : p.slice(0, 2).join("/") + "/" + p[2].split(".").slice(0, 2).join(".");
    var bd = raflar.querySelector('details.kbolum[data-yol="' + bolumYol + '"]');
    if (bd) bd.open = true;
    el.open = true;
    setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 300);
    return true;
  }

  window.KK_KITAP_AC = ac;  // kitap-soru.js: çözümden derse, dersten soruya

  // PDF üzerinde sağ tık menüsü yok (kitap sadece sitede okunur).
  raflar.addEventListener("contextmenu", function (e) { if (e.target.closest(".kitap-pdf")) e.preventDefault(); });

  // Geri tusBasuyla dönülünce tarayıcı sayfayı açık haliyle getirebilir: kitapları yine kapat
  // (06.12.2026 kullanıcı: Kitaplar'a her girişte sadece kitap adları alt alta görünür).
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) raflar.querySelectorAll("details.kitap[open]").forEach(function (x) { x.open = false; });
  });

  // ---------- Açılış ----------
  var h = decodeURIComponent(location.hash.slice(1)).replace(/^(lise|yks)(?=\/|$)/, "ayt");  // eski linkler
  if (h && rafVar(h.split("/")[0])) {
    if (h.indexOf("/") < 0 || !ac(h)) rafSec(h.split("/")[0], false);
  } else {
    var son = kayitOku().raf;
    if (kitleUst && ustSira.indexOf(kitleUst) >= 0 && !(rafVar(son) && ustId(rafBul(son)) === kitleUst)) {
      var altSon = (kayitOku().alt || {})[kitleUst];
      son = altSon && rafVar(altSon) && ustId(rafBul(altSon)) === kitleUst ? altSon
        : V.raflar.filter(function (r) { return ustId(r) === kitleUst; })[0].id;
    }
    rafSec(rafVar(son) ? son : V.raflar[0].id, false);
  }
})();
