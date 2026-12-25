// 📝 Kitap soruları: Çözümü getir + Çözdüm / Çözemedim (25.12.2026 kullanıcı fikri). İlk kitap Sayılar.
// Veri: data/kitap-soru/<kitap>.js (küme listesi) + data/kitap-soru/<kitap>/<küme>.json (çizimler) + glif.json (ortak harfler);
// hepsini proje deposundaki kitaplar/turkce/site-soru/uret.py yazar. kitaplar.js → kitap.sorular: true olan kitapta çalışır.
// Kayıt yalnız cihazda: localStorage "kk-kitap-soru-v1" → { "sayilar/1.3.2/4": 1 çözdü | 0 çözemedi }.
// Kurallar: çözüme bakınca öğrenci Çözdüm / Çözemedim seçer; seçmeden geçerse "çözemedim" kalır (önceden çözülmüşse çözülmüş kalır). "Çözdüm" deyince doğru cevap (şıksız
// soruda çözüm) gösterilir; öğrencinin cevabı farklıysa "çözemedim"e çevirir. Çözülen soru tekrar listesinden çıkar.
(function () {
  "use strict";
  var DEPO = "kk-kitap-soru-v1", IPUCU = "kk-kitap-soru-ipucu-v1";
  var SURUM = ((document.currentScript && document.currentScript.src) || "").split("?")[1] || "";
  function al(ad) { try { return JSON.parse(localStorage.getItem(ad)) || {}; } catch (e) { return {}; } }
  function koy(ad, v) { try { localStorage.setItem(ad, JSON.stringify(v)); } catch (e) {} }
  function oku() { return al(DEPO); }
  function yaz(id, d) { var k = oku(); k[id] = d; koy(DEPO, k); document.dispatchEvent(new Event("kk-soru-kayit")); }
  function dar() { return window.matchMedia("(max-width: 640px)").matches; }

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
    var ad = k.ad.split(" – ").pop();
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
    document.body.appendChild(balon);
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
  window.addEventListener("scroll", balonKapat, { passive: true });

  // ---------- Soru ekranı ----------
  // secim: { setler: ["1.3.2"] } ya da { tekrar: true } (kitaptaki bütün çözülemeyenler)
  function kur(kok, kitap, secim) {
    kok.classList.add("ksr");
    kok.innerHTML = '<p class="ksr-not">Sorular açılıyor…</p>';
    yukle(kitap).then(function () { baslat(kok, kitap, secim); }).catch(function () { hata(kok); });
  }
  function hata(kok) { kok.innerHTML = "<p>Sorular açılamadı. İnternetini kontrol edip sayfayı yenile.</p>"; }

  function baslat(kok, kitap, secim) {
    var setler = window.KK_SORULAR[kitap].setler.filter(function (s) { return (secim.setler || []).indexOf(s.id) >= 0; });
    var kuyruk = [], yer = 0, tekrar = false, set = setler[0], asama = "soru", ipucu = 0, ipuclu = false, yardim = false;  // asama: soru | kontrol | cozum (kendi baktı, seçecek) | yanlis (cevabı tutmadı)

    function setAc(s) {
      set = s; tekrar = false; kuyruk = sorulari(kitap, s);
      var k = oku(), ilk = kuyruk.findIndex(function (q) { return k[q.id] === undefined; });
      git(ilk < 0 ? kuyruk.length : ilk);
    }
    function tekrarAc() { tekrar = true; kuyruk = cozemedikleri(kitap); git(0); }
    function git(i, kaydir) { yer = i; asama = "soru"; ipucu = 0; ipuclu = false; ciz(kaydir); }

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

      if (!s) h += ozet(k, kalan);
      else {
        var d = k[s.id], q = cizim[kitap + "/" + s.set.id][s.no - 1], sikli = !!s.cevap;
        h += '<div class="ksr-noktalar">' + kuyruk.map(function (x, i) {
          var r = k[x.id];
          return '<button type="button" data-git="' + i + '" class="' + (r === 1 ? "iyi" : r === 0 ? "kotu" : "") + '"' + (i === yer ? ' aria-current="true"' : "") +
            ' aria-label="Soru ' + (i + 1) + (r === 1 ? ", çözdün" : r === 0 ? ", çözemedin" : "") + '">' + (i + 1) + "</button>";
        }).join("") + "</div>";
        var b = bant(kitap, s.set);
        h += '<div class="ksr-kart ksr-' + b.tema + '">' + b.html + '<div class="ksr-sayfa"><div class="ksr-soruluk"><span class="ksr-num">' + s.no + "</span>" + resim(q.s, kumeAd(s.set) + ", soru " + s.no) + "</div>";
        if (asama === "soru" || asama === "kontrol") for (var i = 0; i < ipucu; i++) h += '<div class="ksr-ipucu"><p class="ksr-no">' + (q.i[0].length > 1 ? i + 1 + ". ipucu" : "💡 İpucu") + "</p>" + resim(q.i.map(function (v) { return v[i]; }), i + 1 + ". ipucu") + "</div>";
        if (asama === "cozum" || asama === "yanlis" || (asama === "kontrol" && !sikli)) h += '<div class="ksr-cozum"><p class="ksr-no">Çözüm</p>' + resim(q.c, "Çözüm" + (sikli ? ". Cevap: " + s.cevap : "")) +
          (s.set.tur === "tarama" ? '<p class="ksr-cevap">Cevap: ' + s.cevap + "</p>" : "") + "</div>";
        h += '</div><p class="ksr-alt"><span>' + kumeAd(s.set) + " · Soru " + s.no + "</span>" +
          (d === 1 ? '<span class="iyi">✓ çözdün</span>' : d === 0 ? '<span class="kotu">✗ çözemedin</span>' : "") + "</p></div>";
        var sonraki = yer + 1 < kuyruk.length ? "Sonraki soru →" : "Bitir →";
        if (asama === "soru") {
          if (q.i && ipucu < q.i[0].length) h += '<div class="ksr-dugmeler">' + dugme("ipucu", "ksr-getir", "💡 " + (q.i[0].length > 1 ? ipucu + 1 + ". ipucunu göster" : "İpucu göster")) + "</div>" +
            (ipucu ? "" : '<p class="ksr-not ksr-ipucu-not">' + (d === 1 ? "Bu soruyu daha önce çözdün; ipucu alsan da işaretin değişmez." : IPUCU_NOT) + "</p>");
          if (ipuclu) h += '<p class="ksr-not ksr-ipucu-not" role="status">💡 İpucu aldın, soru çözemedim olarak işaretlendi. Şimdi çözmeyi dene; soru tekrar listende seni bekler.</p>';
          h += '<div class="ksr-dugmeler">' + dugme("cozdum", "ksr-iyi", ADLAR.cozdum) + dugme("cozemedim", "ksr-kotu", ADLAR.cozemedim) + dugme("cozum", "ksr-getir", ADLAR.cozum) +
            '<button type="button" class="ksr-soru" data-is="yardim" aria-expanded="' + yardim + '" aria-label="Düğmeler ne işe yarar?">?</button></div>';
          if (yardim) h += '<div class="ksr-yardim">' + (q.i ? "<p><strong>💡 İpucu:</strong> Çözüme bakmadan yol gösterir. " + IPUCU_NOT + "</p>" : "") + Object.keys(ADLAR).map(function (a) { return "<p><strong>" + ADLAR[a] + ":</strong> " + ACIKLAMA[a] + "</p>"; }).join("") +
            "<p>Kayıtların yalnız bu cihazda durur.</p>" +
            '<label class="ksr-fare"><input type="checkbox" data-fare' + (al(IPUCU).kapali ? "" : " checked") + "> Fareyle gelince açıklama çıksın</label></div>";
        } else if (asama === "kontrol") h += '<div class="ksr-kontrol" role="status"><p>' + (sikli ? "Doğru cevap: <strong>" + s.cevap + "</strong> " : "") + "Senin cevabın da bu mu?</p>" + (ipuclu ? '<p class="ksr-not">İpucu aldığın için soru tekrar listende kalır. İpucusuz çözünce listeden çıkar.</p>' : "") +
          '<div class="ksr-dugmeler">' + dugme("dogru", "ksr-iyi", "Evet, " + sonraki.toLocaleLowerCase("tr")) + dugme("yanlis", "ksr-kotu", sikli ? "Hayır, çözümü getir" : "Hayır, " + sonraki.toLocaleLowerCase("tr")) + "</div></div>";
        else if (asama === "cozum" && ipuclu) h += '<div class="ksr-kontrol" role="status"><p>Çözümü incele. İpucu aldığın için soru tekrar listende kalır; sonra ipucusuz dene.</p><div class="ksr-dugmeler">' + dugme("ileri", "primary", sonraki) + "</div></div>";
        else if (asama === "cozum") h += '<div class="ksr-kontrol" role="status"><p>Çözümü incele. Sen de doğru çözmüş müydün?</p><div class="ksr-dugmeler">' +
          dugme("baktim1", "ksr-iyi", ADLAR.cozdum) + dugme("baktim0", "ksr-kotu", ADLAR.cozemedim) + '</div><p class="ksr-not">Seçmeden geçersen soru ' + (d === 1 ? "çözdün" : "çözemedin") + ' diye kalır.</p></div>';
        else h += '<div class="ksr-dugmeler">' + dugme("ileri", "primary", sonraki) + "</div>";
      }
      kok.innerHTML = h;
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
      var s = kuyruk[yer], is = b.dataset.is;
      if (ACIKLAMA[is]) { var a = al(IPUCU); a[is] = (a[is] || 0) + 1; koy(IPUCU, a); }
      switch (is) {
        case "tekrar": return tekrarAc();
        case "don": return setAc(set);
        case "bastan": return git(0);
        case "sonrakitest": return setAc(setler[setler.indexOf(set) + 1]);
        case "yardim": yardim = !yardim; return ciz();
        case "ipucu": ipucu++; if (oku()[s.id] !== 1) { yaz(s.id, 0); ipuclu = true; } return ciz();
        case "cozdum": asama = "kontrol"; return ciz();
        case "dogru": yaz(s.id, ipuclu ? 0 : 1); return git(yer + 1, true);
        case "cozemedim": yaz(s.id, 0); return git(yer + 1, true);
        case "yanlis": yaz(s.id, 0); if (!s.cevap) return git(yer + 1, true); asama = "yanlis"; return ciz();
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
    if (!kok.dataset.bagli) { kok.dataset.bagli = "1"; balonBagla(kok); }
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
        if (!d.open) { kok.innerHTML = ""; return; }
        yukle(kitap.id).then(function () {
          kur(kok, kitap.id, x.tekrar ? { tekrar: true } : { setler: window.KK_SORULAR[kitap.id].setler.filter(function (s) { return s.tur === x.tur; }).map(function (s) { return s.id; }) });
        }).catch(function () { hata(kok); });
      });
      return d;
    });
  }
  window.KK_KITAP_SORU = { kur: kur, satirlar: satirlar };
})();
