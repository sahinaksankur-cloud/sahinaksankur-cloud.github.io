// 🌍 Uluslararası Sınavlar (sinavlar.html). 18.12.2026 kullanıcı: "Sınava hazırlanıyorum" altında ESAT, TMUA, TARA, SAT, AP Calculus.
// Veri data/sinavlar.js (KK_SINAVLAR); AP sekmesi data/kitaplar.js'teki Calculus derslerini AP etiketine göre süzer.
// Kitap PDF'i KK_renderPdf ile sayfa içinde, sağ tık kapalı, indirme yok (Kitaplar sayfası gibi). Adres #esat, #tmua, #tara, #sat, #ap; deneme #tmua/tmua-1.
(function () {
  var V = window.KK_SINAVLAR, K = window.KK_KITAPLAR;
  var sekmeler = document.getElementById("sinav-sekmeler"), alan = document.getElementById("sinav-alan");
  if (!V || !sekmeler || !alan) return;
  var DEPO = "kk-sinav-v1";
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bul(id) { return V.sinavlar.filter(function (s) { return s.id === id; })[0]; }

  V.sinavlar.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("data-sinav", s.id);
    b.innerHTML = s.ikon + " " + esc(s.ad);
    b.addEventListener("click", function () { sec(s.id, true); });
    sekmeler.appendChild(b);
  });

  // ---------- PDF kutusu (kitaplar.js pdfKutu'nun sade hâli: tam ekran düğmesi) ----------
  function pdfKap(yer) {
    yer.innerHTML = '<div class="kitap-pdf-kap"><button type="button" class="tam-ac" aria-label="Tam ekran">⛶ Tam ekran</button>' +
      '<button type="button" class="tam-kapat" aria-label="Tam ekrandan çık" title="Çık (Esc)">✕</button><div class="pdf-view kitap-pdf"></div></div>';
    var kap = yer.firstChild, el = kap.querySelector(".pdf-view");
    function tus(e) { if (e.key === "Escape") kapat(); }
    function ac() { kap.classList.add("tam"); document.documentElement.classList.add("tam-ekranda"); document.addEventListener("keydown", tus); el.focus({ preventScroll: true }); }
    function kapat() { kap.classList.remove("tam"); document.documentElement.classList.remove("tam-ekranda"); document.removeEventListener("keydown", tus); }
    kap.querySelector(".tam-ac").onclick = ac;
    kap.querySelector(".tam-kapat").onclick = kapat;
    el.tabIndex = -1;
    el.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    return el;
  }
  function pdfKutu(yer, url) { window.KK_renderPdf(pdfKap(yer), url, '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>'); }

  // raf: "esat-m1" (18.12.2026): kitap Kitaplar sayfasında chapter/section olarak durur; burada içindekiler ve bağlantılar.
  function rafCiz(k) {
    var raf = K && K.raflar.filter(function (r) { return r.id === k.raf; })[0];
    var d = document.createElement("details");
    d.className = "kitap";
    var say = 0, html = "";
    (raf ? raf.kitaplar : []).filter(function (x) { return !k.grup || x.grup === k.grup; }).forEach(function (kt) {
      var li = [];
      kt.bolumler.forEach(function (b) {
        b.dersler.forEach(function (ders) {
          say++;
          li.push('<li><a href="kitaplar.html#' + esc(raf.id + "/" + kt.id + "/" + ders.no) + '"><span class="kders-no">' + esc(ders.no) + "</span> " + esc(ders.ad) + "</a></li>");
        });
      });
      html += '<div class="ap-bolum"><p class="ap-bolum-ad">' + esc(kt.ad) + "</p><ul>" + li.join("") + "</ul></div>";
    });
    d.innerHTML = '<summary><span class="kitap-ad">' + esc(k.ad) + '</span><span class="kitap-bilgi">' + esc(k.bilgi) + "</span></summary>" +
      '<p class="ap-toplam">' + say + " section. Section'a dokununca Kitaplar sayfasında açılır.</p>" + html;
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      alan.querySelectorAll("details.kitap[open]").forEach(function (x) { if (x !== d) x.open = false; });
      if (window.KK_SAY) window.KK_SAY("sinav/kitap-" + k.raf + (k.grup ? "-" + k.grup : ""), "Sınav kitabı: " + k.ad);
    });
    return d;
  }

  function kitapCiz(s, k) {
    if (k.raf) return rafCiz(k);
    var d = document.createElement("details");
    d.className = "kitap";
    d.innerHTML = '<summary><span class="kitap-ad">' + esc(k.ad) + '</span><span class="kitap-bilgi">' + esc(k.bilgi) + "</span></summary>" +
      '<div class="sinav-pdf"></div>';
    d.addEventListener("toggle", function () {
      var yer = d.querySelector(".sinav-pdf");
      if (!d.open) { yer.innerHTML = ""; return; }
      alan.querySelectorAll("details.kitap[open]").forEach(function (x) { if (x !== d) x.open = false; });
      if (window.KK_SAY) window.KK_SAY("sinav/kitap-" + k.dosya, "Sınav kitabı: " + k.ad);
      pdfKutu(yer, V.taban + k.dosya + ".pdf");
    });
    return d;
  }

  // ---------- AP Calculus: Calculus kitabından AP dersleri ----------
  function apTur(kitapId, no) {
    var a = V.ap[kitapId];
    if (!a) return null;
    if ((a.yok || []).indexOf(no) >= 0) return null;
    if ((a.bc || []).indexOf(no) >= 0) return "bc";
    if ((a.ab || []).indexOf(no) >= 0) return "ab";
    return a.varsayilan;
  }
  function apCiz(kok, sinav) {
    var raf = K && K.raflar.filter(function (r) { return r.id === "universite"; })[0];
    if (!raf) { kok.insertAdjacentHTML("beforeend", '<div class="kitap-yakinda"><p>Calculus dersleri yüklenemedi.</p></div>'); return; }
    var kayit = oku(), sinif = kayit.ap === "bc" ? "bc" : "ab";
    var ust = document.createElement("div");
    ust.className = "ap-secim";
    ust.innerHTML = '<span>Hangi sınava hazırlanıyorsun?</span>' +
      '<button type="button" data-ap="ab">AP Calculus AB</button><button type="button" data-ap="bc">AP Calculus BC</button>' +
      '<p class="ap-anahtar"><span class="ap-rozet ab">AB &amp; BC</span> iki sınavda da var · <span class="ap-rozet bc">BC</span> yalnız BC\'de</p>';
    kok.appendChild(ust);
    var liste = document.createElement("div");
    kok.appendChild(liste);

    function ciz() {
      ust.querySelectorAll("[data-ap]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ap") === sinif ? "true" : "false"); });
      var html = "", toplam = 0;
      raf.kitaplar.forEach(function (kitap) {
        if (!V.ap[kitap.id]) return;
        var bolumHtml = "", say = 0;
        kitap.bolumler.forEach(function (b) {
          var dersler = b.dersler.map(function (ders) { return { d: ders, t: apTur(kitap.id, ders.no) }; })
            .filter(function (x) { return x.t === "ab" || (x.t === "bc" && sinif === "bc"); });
          if (!dersler.length) return;
          say += dersler.length;
          bolumHtml += '<div class="ap-bolum"><p class="ap-bolum-ad">' + esc(b.no + " " + b.ad) + "</p><ul>" + dersler.map(function (x) {
            return '<li><a href="kitaplar.html#universite/' + esc(kitap.id) + "/" + esc(x.d.no) + '"><span class="kders-no">' + esc(x.d.no) +
              "</span> " + esc(x.d.ad) + (x.t === "bc" ? ' <span class="ap-rozet bc">BC</span>' : "") + "</a></li>";
          }).join("") + "</ul></div>";
        });
        if (!say) return;
        toplam += say;
        html += '<details class="kitap"><summary><span class="kitap-ad">' + esc(kitap.ad) + '</span><span class="kitap-bilgi">' + say +
          " AP dersi</span></summary>" + bolumHtml + "</details>";
      });
      liste.innerHTML = '<p class="ap-toplam">AP Calculus ' + sinif.toUpperCase() + " için " + toplam + " ders. Derse dokununca Kitaplar sayfasında açılır.</p>" + html +
        (V.apEksik ? '<div class="kitap-yakinda"><strong>Yakında</strong><p>' + esc(V.apEksik) + "</p></div>" : "");
    }
    ust.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ap]");
      if (!b) return;
      sinif = b.getAttribute("data-ap");
      var k = oku(); k.ap = sinif; yaz(k);
      if (window.KK_SAY) window.KK_SAY("sinav/ap-" + sinif, "AP Calculus " + sinif);
      ciz();
    });
    ciz();
  }

  function oku() { try { return JSON.parse(localStorage.getItem(DEPO)) || {}; } catch (e) { return {}; } }
  function yaz(k) { try { localStorage.setItem(DEPO, JSON.stringify(k)); } catch (e) {} }

  function sec(id, tik, deneme) {
    var s = bul(id) || V.sinavlar[0];
    sekmeler.querySelectorAll("[data-sinav]").forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-sinav") === s.id ? "true" : "false"); });
    alan.innerHTML = '<div class="sinav-bilgi"><h2>' + s.ikon + " " + esc(s.ad) + ' <small>' + esc(s.uzun) + "</small></h2><p>" + esc(s.bilgi) + "</p></div>";
    if (s.ap) {
      apCiz(alan, s);
      (s.kitaplar || []).forEach(function (k) { alan.appendChild(kitapCiz(s, k)); });  // derslerin altında ek PDF'ler (19.12.2026)
    }
    else {
      if (s.deneme && window.KK_DENEME) {  // 📝 bu sınavın denemeleri (26.12.2026): data/denemeler.js, tur = sınav id'si
        var dk = document.createElement("div");
        alan.appendChild(dk);
        window.KK_DENEME.kur(dk, { sinav: s.id, pdfKutu: pdfKap, esc: esc });
        if (deneme) window.KK_DENEME.ac(deneme);
      }
      (s.kitaplar || []).forEach(function (k) { alan.appendChild(kitapCiz(s, k)); });
      if (s.yakinda) {
        var b = s.bak && bul(s.bak);
        alan.insertAdjacentHTML("beforeend", '<div class="kitap-yakinda"><strong>Yakında</strong><p>' + esc(s.yakinda) + "</p>" +
          (b ? '<button type="button" class="btn" data-git="' + b.id + '">' + b.ikon + " " + esc(b.ad) + " kitaplarına git</button>" : "") + "</div>");
      }
      if (!s.deneme) alan.insertAdjacentHTML("beforeend", '<div class="kitap-yakinda"><strong>📝 Denemeler yakında</strong><p>Bu sınavın gerçek biçimindeki denemeleri hazırlanıyor.</p></div>');
    }
    var k = oku(); k.son = s.id; yaz(k);
    if (tik) {
      history.replaceState(null, "", "#" + s.id);
      if (window.KK_SAY) window.KK_SAY("sinav/" + s.id, "Sınav sekmesi: " + s.ad);
    }
  }
  alan.addEventListener("click", function (e) {
    var g = e.target.closest("[data-git]");
    if (g) { sec(g.getAttribute("data-git"), true); sekmeler.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  window.addEventListener("hashchange", function () { var p = location.hash.slice(1).split("/"); if (bul(p[0])) sec(p[0], false, p[1]); });

  var h = location.hash.slice(1).split("/");
  sec(bul(h[0]) ? h[0] : (oku().son || V.sinavlar[0].id), false, h[1]);
})();
