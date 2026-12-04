// 📘 Kitaplar sayfası (kitaplar.html). Veri: data/kitaplar.js (window.KK_KITAPLAR).
// Raf sekmeleri (Lise · YKS · Üniversite) → kitap → bölüm → ders akordiyonu.
// Ders açılınca konu anlatımı PDF'i (app.js → KK_renderPdf); altında "Şimdi ne yapmak istersin?":
// ✏️ Çalışma Soruları · ⚡ Hızlı Test · 🎥 Video · Sonraki ders. Bölümün sonunda tarama testleri.
// Linkler: kitaplar.html#lise, #lise/fonksiyonlar/1.1.1 (ders), #lise/fonksiyonlar/1.1/test (bölüm testleri).
// Cihazda sadece son açılan raf hatırlanır (localStorage "kk-kitap-v1").
(function () {
  "use strict";
  var V = window.KK_KITAPLAR;
  var sekmeler = document.getElementById("kitap-sekmeler");
  var raflar = document.getElementById("kitap-raflar");
  if (!V || !sekmeler || !raflar) return;

  var ANAHTAR = "kk-kitap-v1";
  function kayitOku() { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } }
  function kayitYaz(k) { try { localStorage.setItem(ANAHTAR, JSON.stringify(k)); } catch (e) {} }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function dosya(kitap, ad) { return V.taban + kitap.klasor + "/" + ad + ".pdf"; }
  function tire(no) { return no.replace(/\./g, "-"); }

  var YAKINDA = {
    yks: "YKS kitapları hazırlanıyor. Şimdilik YKS sorularını <a href=\"oyun.html#yks\">Testler</a> sayfasında çözebilirsin.",
    universite: "Calculus kitabı hazırlanıyor. Şimdilik Calculus derslerine <a href=\"dersler.html\">Dersler</a> sayfasından ulaşabilirsin."
  };

  // ---------- Sekmeler ve raflar ----------
  V.raflar.forEach(function (raf, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "sekme-" + raf.id;
    b.setAttribute("aria-controls", "raf-" + raf.id);
    b.innerHTML = raf.ikon + " " + (raf.kisa ? '<span class="nav-uzun">' + esc(raf.ad) + '</span><span class="nav-kisa">' + esc(raf.kisa) + "</span>" : esc(raf.ad));
    b.addEventListener("click", function () { rafSec(raf.id, true); });
    sekmeler.appendChild(b);

    var p = document.createElement("div");
    p.id = "raf-" + raf.id;
    p.setAttribute("role", "tabpanel");
    p.setAttribute("aria-labelledby", b.id);
    p.hidden = true;
    if (!raf.kitaplar.length) {
      p.innerHTML = '<div class="kitap-yakinda"><strong>Yakında</strong><p>' + (YAKINDA[raf.id] || "Bu bölümün kitapları hazırlanıyor.") + "</p></div>";
    } else {
      raf.kitaplar.forEach(function (k) { p.appendChild(kitapCiz(raf, k)); });
    }
    raflar.appendChild(p);
  });

  function rafSec(id, kaydet) {
    V.raflar.forEach(function (raf) {
      document.getElementById("sekme-" + raf.id).setAttribute("aria-selected", raf.id === id ? "true" : "false");
      document.getElementById("raf-" + raf.id).hidden = raf.id !== id;
    });
    if (kaydet) {
      var k = kayitOku(); k.raf = id; kayitYaz(k);
      history.replaceState(null, "", "#" + id);
    }
  }

  // ---------- Kitap → bölüm → ders ----------
  function kitapCiz(raf, kitap) {
    var dersSay = 0, testSay = 0;
    kitap.bolumler.forEach(function (b) { dersSay += b.dersler.length; testSay += b.testler || 0; });
    var d = document.createElement("details");
    d.className = "kitap";
    d.open = true;
    d.innerHTML = '<summary><span class="kitap-ad">' + esc(kitap.ad) + '</span><span class="kitap-bilgi">' +
      kitap.bolumler.length + " bölüm · " + dersSay + " ders · " + testSay + " tarama testi</span></summary>" +
      (kitap.aciklama ? '<p class="kitap-aciklama">' + esc(kitap.aciklama) + "</p>" : "");
    var tum = [];  // sıralı ders listesi ("Sonraki ders" için)
    kitap.bolumler.forEach(function (b) { b.dersler.forEach(function (ders) { tum.push(ders); }); });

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
    return d;
  }

  function dersCiz(raf, kitap, ders, sonraki) {
    var d = document.createElement("details");
    d.className = "kders";
    d.setAttribute("data-yol", raf.id + "/" + kitap.id + "/" + ders.no);
    d.innerHTML = '<summary><span class="kders-no">' + esc(ders.no) + '</span><span class="kders-ad">' + esc(ders.ad) + "</span></summary>";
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
      if (tur === "anlatim" || tur === "calisma") {
        alan.innerHTML = '<div class="pdf-view kitap-pdf"></div>';
        var url = dosya(kitap, tire(ders.no) + "-" + tur);
        window.KK_renderPdf(alan.firstChild, url, '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>');
        sonra.innerHTML = sonraCiz(tur);
      } else if (tur === "test") {
        alan.innerHTML = ders.test
          ? '<div class="kitap-kutu"><p>Bu dersin hızlı testi Testler sayfasında: doğru/yanlış ve 3 şıklı kısa sorular.</p><a class="btn primary" href="' + esc(ders.test) + '">⚡ Hızlı teste git</a></div>'
          : '<div class="kitap-kutu"><strong>⚡ Hızlı test yakında</strong><p>Bu dersin doğru/yanlış ve 3 şıklı kısa soruları hazırlanıyor. O zamana kadar çalışma sorularını çözebilirsin.</p></div>';
        sonra.innerHTML = sonraCiz(tur);
      } else if (tur === "video") {
        alan.innerHTML = ders.video
          ? '<div class="kitap-kutu"><p>Bu dersin videosu YouTube kanalımızda.</p><a class="btn primary" href="' + esc(ders.video) + '" target="_blank" rel="noopener">🎥 Videoyu izle</a></div>'
          : '<div class="kitap-kutu"><strong>🎥 Video yakında</strong><p>Bu dersin videosu çekilince buraya eklenecek.</p></div>';
        sonra.innerHTML = sonraCiz(tur);
      }
    }

    function sonraCiz(tur) {
      var baslik = tur === "anlatim" ? "Konu anlatımı bitti mi? Şimdi ne yapmak istersin?" : "Şimdi ne yapmak istersin?";
      var h = '<p class="kders-sonra-baslik">' + baslik + '</p><div class="kders-secenekler">';
      ["anlatim", "calisma", "test", "video"].forEach(function (t) {
        if (t === tur) return;
        var yakinda = (t === "test" && !ders.test) || (t === "video" && !ders.video);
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
      history.replaceState(null, "", "#" + d.getAttribute("data-yol"));
    });
    return d;
  }

  function testCiz(raf, kitap, b) {
    var d = document.createElement("details");
    d.className = "kders ktest";
    d.setAttribute("data-yol", raf.id + "/" + kitap.id + "/" + b.no + "/test");
    d.innerHTML = '<summary><span class="kders-no">📝</span><span class="kders-ad">Bölüm Sonu Tarama Testleri<small>' +
      esc(b.no + " " + b.ad) + " · " + b.testler + " test · cevap anahtarı testin sonunda</small></span></summary>";
    var govde = document.createElement("div");
    govde.className = "kders-govde";
    d.appendChild(govde);

    function goster(n) {
      govde.querySelectorAll(".kders-sekme button").forEach(function (x) {
        x.setAttribute("aria-selected", +x.getAttribute("data-n") === n ? "true" : "false");
      });
      var alan = govde.querySelector(".kders-alan");
      alan.innerHTML = '<div class="pdf-view kitap-pdf"></div>';
      window.KK_renderPdf(alan.firstChild, dosya(kitap, tire(b.no) + "-test-" + n), '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>');
    }

    d.addEventListener("toggle", function () {
      if (!d.open) { govde.innerHTML = ""; return; }
      digerleriniKapat(d);
      var sek = '<div class="kders-sekme" role="tablist">';
      for (var n = 1; n <= b.testler; n++) sek += '<button type="button" role="tab" data-n="' + n + '">Test ' + n + "</button>";
      govde.innerHTML = sek + '</div><div class="kders-alan"></div>';
      govde.querySelectorAll(".kders-sekme button").forEach(function (x) {
        x.addEventListener("click", function () { goster(+x.getAttribute("data-n")); });
      });
      goster(1);
      history.replaceState(null, "", "#" + d.getAttribute("data-yol"));
    });
    return d;
  }

  // Aynı anda tek ders açık kalsın (PDF görüntüleyici tek).
  function digerleriniKapat(acik) {
    raflar.querySelectorAll("details.kders[open]").forEach(function (x) { if (x !== acik) x.open = false; });
  }

  // Yol: "lise/fonksiyonlar/1.1.1" ya da "lise/fonksiyonlar/1.1/test"
  function ac(yol) {
    var p = yol.split("/");
    rafSec(p[0], false);
    var el = raflar.querySelector('details[data-yol="' + yol.replace(/"/g, "") + '"]');
    if (!el) return false;
    var bolumYol = p.length > 3 ? p.slice(0, 3).join("/") : p.slice(0, 2).join("/") + "/" + p[2].split(".").slice(0, 2).join(".");
    var bd = raflar.querySelector('details.kbolum[data-yol="' + bolumYol + '"]');
    if (bd) bd.open = true;
    el.open = true;
    setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 300);
    return true;
  }

  // PDF üzerinde sağ tık menüsü yok (kitap sadece sitede okunur).
  raflar.addEventListener("contextmenu", function (e) { if (e.target.closest(".kitap-pdf")) e.preventDefault(); });

  // ---------- Açılış ----------
  var h = decodeURIComponent(location.hash.slice(1));
  var rafVar = function (id) { return V.raflar.some(function (r) { return r.id === id; }); };
  if (h && rafVar(h.split("/")[0])) {
    if (h.indexOf("/") < 0 || !ac(h)) rafSec(h.split("/")[0], false);
  } else {
    var son = kayitOku().raf;
    rafSec(rafVar(son) ? son : V.raflar[0].id, false);
  }
})();
