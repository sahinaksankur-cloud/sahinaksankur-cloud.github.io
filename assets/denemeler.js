// 📝 Denemeler (17.12.2026). Veri: data/denemeler.js. kitaplar.js "Denemeler" rafını buraya kurdurur (KK_DENEME.kur).
// Akış: Başla → soru kitapçığı + optik form → Denemeyi bitir → net, yaklaşık puan, tekrar edilecek konular ve çözümler.
// Çözümler kilitli: soruların en az yarısı işaretlenince ya da sınav süresi dolunca deneme bitirilebilir. Üyelik yok; kilit iyi niyete dayanır.
// Her şey cihazda (localStorage "kk-deneme-v1"): { <id>: { bas, alan, din, c: { test: "AB--…" }, bitti, d: {h, k}, once } }.
(function () {
  "use strict";
  var V = window.KK_DENEMELER;
  if (!V) return;
  var ANAHTAR = "kk-deneme-v1", HARF = "ABCDE";
  var kok, pdfKutu, esc, dersAc, saat = 0;

  function oku() { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } }
  function kayit(id) { return oku()[id] || {}; }
  function yaz(id, k) { var t = oku(); t[id] = k; try { localStorage.setItem(ANAHTAR, JSON.stringify(t)); } catch (e) {} }
  function say(yol, ad) { if (window.KK_SAY) window.KK_SAY("olay/deneme/" + yol, ad); }
  function bul(id) { return V.liste.filter(function (d) { return d.id === id; })[0]; }
  function sayi(x, b) { return x.toLocaleString("tr-TR", { maximumFractionDigits: b === undefined ? 2 : b }); }
  function ustBoy() { var u = document.querySelector(".topbar"); return u ? u.offsetHeight : 60; }
  function yukari() { window.scrollTo(0, kok.getBoundingClientRect().top + window.pageYOffset - ustBoy() - 14); }

  // Öğrencinin sorumlu olduğu testler (AYT'de alanına göre)
  function testler(d, k) {
    if (!d.alanlar) return d.testler;
    return d.alanlar[k.alan].slice(1).map(function (t) { return d.testler.filter(function (x) { return x.id === t; })[0]; });
  }
  // Din dersi alan ek felsefeyi, almayan din sorularını çözmez.
  function dersler(t, k) {
    var atla = t.din ? (k.din === false ? t.din : t.ek) : null;
    return t.dersler.filter(function (x) { return !atla || x[1] !== atla[0]; });
  }
  function harf(k, t, n) { return ((k.c || {})[t] || "").charAt(n - 1).replace("-", "").trim(); }
  function isaretle(k, t, n, h) {
    var a = ((k.c = k.c || {})[t] || "").split("");
    while (a.length < n) a.push("-");
    a[n - 1] = h || "-"; k.c[t] = a.join("");
  }
  function sayim(d, k) {
    var top = 0, dolu = 0;
    testler(d, k).forEach(function (t) { dersler(t, k).forEach(function (x) { for (var n = x[1]; n <= x[2]; n++) { top++; if (harf(k, t.id, n)) dolu++; } }); });
    return { top: top, dolu: dolu };
  }
  function kalan(d, k) { return k.bas + d.sure * 60000 - Date.now(); }

  // ---------- Sonuç ----------
  function hesapla(d, k, s) {
    var r = { d: 0, y: 0, b: 0, testler: [], konular: [], puan: 0 }, kn = {};
    testler(d, k).forEach(function (t) {
      var tt = { ad: t.ad, d: 0, y: 0, b: 0, dersler: [] };
      dersler(t, k).forEach(function (x) {
        var z = { ad: x[0], d: 0, y: 0, b: 0 };
        for (var n = x[1]; n <= x[2]; n++) {
          var h = harf(k, t.id, n), e = !h ? "b" : h === s[t.id].h.charAt(n - 1) ? "d" : "y", ad = s[t.id].k[n - 1];
          z[e]++;
          var kk = kn[t.id + "|" + ad];
          if (!kk) r.konular.push(kk = kn[t.id + "|" + ad] = { ad: ad, ders: x[0], top: 0, kacan: [] });
          kk.top++; if (e !== "d") kk.kacan.push(n);
        }
        z.net = z.d - z.y / 4;
        if (x[3]) r.puan += 4 * x[3] * z.net / (x[2] - x[1] + 1);
        tt.d += z.d; tt.y += z.y; tt.b += z.b; tt.dersler.push(z);
      });
      tt.net = tt.d - tt.y / 4;
      if (t.agirlik) r.puan += 4 * t.agirlik * tt.net / t.soru;
      r.d += tt.d; r.y += tt.y; r.b += tt.b; r.testler.push(tt);
    });
    r.net = r.d - r.y / 4; r.top = r.d + r.y + r.b;
    r.konular = r.konular.filter(function (x) { return x.kacan.length; }).sort(function (a, b) { return b.kacan.length - a.kacan.length || b.kacan.length / b.top - a.kacan.length / a.top; });
    return r;
  }
  function tytPuani(r) { return Math.max(100, Math.min(500, 100 + r.puan)); }
  function sonTyt() {  // sitede bitirilen son TYT'nin yaklaşık puanı (AYT puanı için)
    var t = oku(), en = null;
    V.liste.forEach(function (d) { var k = t[d.id]; if (d.tur === "tyt" && k && k.bitti && k.d && (!en || k.bitti > en.k.bitti)) en = { d: d, k: k }; });
    return en ? Math.round(tytPuani(hesapla(en.d, en.k, en.k.d))) : "";
  }

  // ---------- Liste ----------
  function kart(d, buyuk) {
    var k = kayit(d.id), durum = k.bitti ? "✓ Bitti" : k.bas ? "Devam et" : "Başla", net = "";
    if (k.bitti && k.d) net = sayi(hesapla(d, k, k.d).net) + " net";
    return '<button type="button" class="dn-kart' + (buyuk ? " buyuk" : "") + (k.bitti ? " bitti" : "") + '" data-ac="' + d.id + '">' +
      (buyuk ? '<span class="dn-etiket">Haftanın ' + d.tur.toUpperCase() + " denemesi</span>" : '<span class="dn-no">' + d.no + "</span>") +
      '<span class="dn-ad">' + esc(d.konu || d.ad) + "<small>" + d.bilgi + (net ? " · " + net : "") + '</small></span><span class="dn-durum">' + durum + "</span></button>";
  }
  function listele() {
    clearInterval(saat);
    kok.innerHTML = '<p class="dn-giris">Soruları çöz, cevaplarını optik forma işaretle. Denemeyi bitirince netini, yanlışlarını ve çözümleri görürsün.</p>' +
      '<div class="dn-hafta">' + V.haftanin.map(function (id) { return kart(bul(id), true); }).join("") + "</div>" +
      '<h2 class="dn-baslik">TYT Matematik konu taramaları</h2>' +
      '<p class="dn-aciklama">Sırayla çöz: her taramada yeni bir konu eklenir, önceki konular da yeniden sorulur.</p>' +
      '<div class="dn-liste">' + V.liste.filter(function (d) { return d.tur === "tarama"; }).map(function (d) { return kart(d); }).join("") + "</div>";
    history.replaceState(null, "", "#denemeler");
  }

  // ---------- Deneme sayfası ----------
  function ust(d) {
    return '<button type="button" class="btn dn-geri" data-geri>← Bütün denemeler</button><h2 class="dn-sayfa-ad">' + esc(d.ad) +
      "<small>" + (d.konu ? esc(d.konu) + " · " : "") + d.bilgi + "</small></h2>";
  }
  function ac(id) {
    var d = bul(id);
    clearInterval(saat);
    if (!d) { listele(); return false; }
    var k = kayit(id);
    history.replaceState(null, "", "#denemeler/" + id);
    if (k.bitti && k.d) sonuc(d, k); else if (k.bas) coz(d, k); else giris(d, k);
    yukari();
    return true;
  }

  function secenek(ad, deger, yazi, secili) {
    return '<label class="dn-sec"><input type="radio" name="' + ad + '" value="' + deger + '"' + (secili ? " checked" : "") + "> " + yazi + "</label>";
  }
  function giris(d, k) {
    var dinVar = d.testler.some(function (t) { return t.din; });
    kok.innerHTML = ust(d) + '<form class="dn-kutu dn-basla">' +
      (d.alanlar ? "<fieldset><legend>Alanın hangisi?</legend>" + Object.keys(d.alanlar).map(function (a) { return secenek("alan", a, d.alanlar[a][0], false); }).join("") + "</fieldset>" : "") +
      (dinVar ? '<fieldset class="dn-din"' + (d.alanlar ? " hidden" : "") + "><legend>Din Kültürü dersi alıyor musun?</legend>" + secenek("din", "1", "Evet", true) + secenek("din", "0", "Hayır, yerine ek felsefe sorularını çözeceğim", false) + "</fieldset>" : "") +
      "<ol><li>Soru kitapçığını ekranda çöz ya da yazdır.</li><li>Cevaplarını optik forma işaretle. İşaretlerin bu cihazda saklanır.</li>" +
      "<li>Denemeyi bitir: netin ve <strong>çözümler</strong> açılır.</li></ol>" +
      '<p class="dn-kilit">🔒 Çözümler, denemeyi bitirince açılır.</p>' +
      '<button type="submit" class="btn primary big">▶ Süreyi başlat</button><p class="dn-hata" role="alert" hidden></p></form>';
    var f = kok.querySelector("form");
    f.addEventListener("change", function () {
      if (d.alanlar && f.alan.value) f.querySelector(".dn-din").hidden = !d.alanlar[f.alan.value].slice(1).some(function (t) { return d.testler.filter(function (x) { return x.id === t; })[0].din; });
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (d.alanlar && !f.alan.value) { var h = f.querySelector(".dn-hata"); h.textContent = "Önce alanını seç."; h.hidden = false; return; }
      var y = { bas: Date.now(), c: {} };
      if (d.alanlar) y.alan = f.alan.value;
      if (dinVar) y.din = f.din.value === "1";
      if (k.once) y.once = k.once;
      yaz(d.id, y); say("basla-" + d.id, d.ad + " başladı"); ac(d.id);
    });
  }

  function dosya(d, ek) { return V.taban + d.id + ek + "?v=" + V.surum; }
  function pdfGoster(alan, url) { window.KK_renderPdf(pdfKutu(alan), url, '<div class="pdf-loading">PDF açılamadı. Sayfayı yenilemeyi dene.</div>'); }

  // Optik form. s verilirse (deneme bitince) doğru/yanlış boyanır, değiştirilemez.
  function optik(d, k, s) {
    var ts = testler(d, k);
    return (ts.length > 1 ? '<div class="kders-sekme dn-test-sekme">' + ts.map(function (t, i) { return '<button type="button" data-test="' + i + '" aria-selected="' + (i === 0) + '">' + esc(t.ad) + "</button>"; }).join("") + "</div>" : "") +
      ts.map(function (t, i) {
        return '<div class="dn-test" data-i="' + i + '"' + (i ? " hidden" : "") + ">" + dersler(t, k).map(function (x) {
          var h = t.dersler.length > 1 ? "<h4>" + esc(x[0]) + "</h4>" : "";
          for (var n = x[1]; n <= x[2]; n++) {
            var v = harf(k, t.id, n), dg = s && s[t.id].h.charAt(n - 1);
            h += '<div class="dn-satir' + (s ? (!v ? " bos" : v === dg ? " iyi" : " kotu") : "") + '" role="group" aria-label="' + esc(t.ad) + " " + n + '. soru"><b>' + n + "</b>" +
              HARF.split("").map(function (c) {
                return '<button type="button" data-t="' + t.id + '" data-n="' + n + '" data-h="' + c + '" aria-pressed="' + (v === c) + '"' + (s ? " disabled" : "") + (dg === c ? ' class="dogru"' : "") + ">" + c + "</button>";
              }).join("") + "</div>";
          }
          return h;
        }).join("") + "</div>";
      }).join("");
  }
  function sekmeBagla(el) {
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-test]");
      if (!b) return;
      el.querySelectorAll("[data-test]").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      el.querySelectorAll(".dn-test").forEach(function (x) { x.hidden = x.getAttribute("data-i") !== b.getAttribute("data-test"); });
      el.scrollTop = 0;
    });
  }
  // Telefonda kitapçık ile form aynı anda sığmaz: üstteki iki düğmeyle geçilir.
  function gecis(sol, sag) {
    return '<div class="kders-sekme dn-gecis"><button type="button" data-yan="sol" aria-selected="true">' + sol + '</button><button type="button" data-yan="sag" aria-selected="false">' + sag + "</button></div>";
  }
  function gecisBagla() {
    var iki = kok.querySelector(".dn-iki"), yer = 0;  // kitapçıkta kalınan yer: gizlenen kutu bazı tarayıcılarda başa döner
    kok.querySelector(".dn-gecis").addEventListener("click", function (e) {
      var b = e.target.closest("[data-yan]");
      if (!b) return;
      this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      var pdf = iki.querySelector(".pdf-view");
      if (iki.getAttribute("data-acik") === "sol") yer = pdf.scrollTop;
      iki.setAttribute("data-acik", b.getAttribute("data-yan"));
      if (b.getAttribute("data-yan") === "sol") pdf.scrollTop = yer;
    });
  }

  function coz(d, k) {
    kok.innerHTML = ust(d) + '<div class="dn-serit"><span class="dn-saat"></span><span class="dn-sayi"></span><button type="button" class="btn primary" data-bitir>Denemeyi bitir</button></div>' +
      '<div class="dn-onay" role="alert" hidden></div>' + gecis("📄 Sorular", "✏️ Optik form") +
      '<div class="dn-iki" data-acik="sol"><div class="dn-sol"><div class="dn-pdf"></div><p class="dn-alt"><a class="btn" href="' + dosya(d, ".pdf") + '" download="' + esc(d.ad) + '.pdf">⬇ Yazdırmak için indir</a><span class="dn-kilit">🔒 Çözümler, denemeyi bitirince açılır.</span></p></div>' +
      '<div class="dn-optik">' + optik(d, k) + "</div></div>";
    kok.querySelector(".dn-serit").style.top = ustBoy() + "px";
    pdfGoster(kok.querySelector(".dn-pdf"), dosya(d, ".pdf"));
    var of = kok.querySelector(".dn-optik"), onay = kok.querySelector(".dn-onay");
    function guncelle() {
      var s = sayim(d, k), kl = kalan(d, k), dk = Math.ceil(kl / 60000);
      kok.querySelector(".dn-sayi").textContent = s.dolu + " / " + s.top + " işaretli";
      kok.querySelector(".dn-saat").innerHTML = kl > 0 ? "⏱ <span>Kalan süre: </span>" + (dk >= 60 ? Math.floor(dk / 60) + " sa " : "") + dk % 60 + " dk" : "⏱ Süre doldu";
    }
    guncelle();
    saat = setInterval(function () { if (!kok.querySelector(".dn-saat")) { clearInterval(saat); return; } guncelle(); }, 15000);
    sekmeBagla(of); gecisBagla();
    of.addEventListener("click", function (e) {
      var b = e.target.closest("[data-h]");
      if (!b) return;
      var sec = b.getAttribute("aria-pressed") !== "true";
      b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", sec ? "true" : "false");
      isaretle(k, b.getAttribute("data-t"), +b.getAttribute("data-n"), sec ? b.getAttribute("data-h") : "");
      yaz(d.id, k); onay.hidden = true; guncelle();
    });
    kok.querySelector("[data-bitir]").addEventListener("click", function () {
      var s = sayim(d, k), yari = Math.ceil(s.top / 2);
      onay.hidden = false;
      if (s.dolu < yari && kalan(d, k) > 0) {
        onay.innerHTML = "<p>Çözümlerin açılması için en az <strong>" + yari + " soru</strong> işaretle ya da sınav süresinin dolmasını bekle. Şu an " + s.dolu + " soru işaretli.</p>";
        return;
      }
      onay.innerHTML = "<p><strong>Emin misin?</strong> Bitirince cevapların değişmez, çözümler açılır." + (s.dolu < s.top ? " " + (s.top - s.dolu) + " soru boş." : "") +
        '</p><button type="button" class="btn primary" data-evet>Evet, bitir</button> <button type="button" class="btn" data-hayir>Çözmeye devam et</button>';
      onay.querySelector("[data-hayir]").onclick = function () { onay.hidden = true; };
      onay.querySelector("[data-evet]").onclick = function () {
        this.disabled = true;
        fetch(dosya(d, "-sonuc.json")).then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (j) {
          k.d = j; k.bitti = Date.now(); yaz(d.id, k); say("bitti-" + d.id, d.ad + " bitti"); ac(d.id);
        }).catch(function () { onay.innerHTML = "<p>Sonuç yüklenemedi. İnternetini kontrol edip yeniden dene; cevapların duruyor.</p>"; });
      };
    });
  }

  // Konu adı kitaptaki bir bölümle aynıysa o bölümün ilk dersine bağlantı
  function kitapYolu(konu) {
    var ara = konu.toLocaleLowerCase("tr"), yol = "";
    (window.KK_KITAPLAR.raflar || []).forEach(function (r) {
      if (r.id !== "tyt") return;
      r.kitaplar.forEach(function (kt) { kt.bolumler.forEach(function (b) { if (!yol && b.ad.toLocaleLowerCase("tr") === ara && b.dersler[0]) yol = r.id + "/" + kt.id + "/" + b.dersler[0].no; }); });
    });
    return yol;
  }
  function satir(x, sinif) { return "<tr" + (sinif ? ' class="' + sinif + '"' : "") + "><th>" + esc(x.ad) + "</th><td>" + x.d + "</td><td>" + x.y + "</td><td>" + x.b + "</td><td>" + sayi(x.net) + "</td></tr>"; }

  function sonuc(d, k) {
    var r = hesapla(d, k, k.d), puan = "";
    if (d.tur === "tarama") puan = '<div class="dn-puan"><strong>' + sayi(Math.max(0, r.net) / r.top * 100, 0) + "</strong><span>100 üzerinden puan</span></div>";
    if (d.tur === "tyt") puan = '<div class="dn-puan"><strong>' + sayi(tytPuani(r), 0) + "</strong><span>yaklaşık TYT puanı</span></div>";
    if (d.tur === "ayt") puan = '<div class="dn-puan"><strong class="dn-ayt">–</strong><span>yaklaşık ' + d.alanlar[k.alan][0].toLocaleLowerCase("tr") + " puanı</span></div>";
    kok.innerHTML = ust(d) + '<div class="dn-kutu dn-sonuc"><div class="dn-ozet"><div class="dn-puan"><strong>' + sayi(r.net) + "</strong><span>net (" + r.top + " soruda)</span></div>" + puan + "</div>" +
      (k.once ? '<p class="dn-not">Önceki çözümünde netin ' + sayi(k.once) + " idi.</p>" : "") +
      (d.tur === "ayt" ? '<label class="dn-tyt">TYT puanın (100–500): <input type="number" min="100" max="500" inputmode="decimal" value="' + sonTyt() + '"></label><p class="dn-not">AYT puanına TYT de katılır; TYT puanını yazınca hesaplanır.</p>' : "") +
      '<table class="dn-tablo"><thead><tr><th>Ders</th><th>Doğru</th><th>Yanlış</th><th>Boş</th><th>Net</th></tr></thead><tbody>' +
      r.testler.map(function (t) { return (r.testler.length > 1 ? satir(t, "test") : "") + (t.dersler.length > 1 ? t.dersler.map(function (x) { return satir(x); }).join("") : r.testler.length > 1 ? "" : satir(t)); }).join("") +
      (r.testler.length > 1 ? satir({ ad: "Toplam", d: r.d, y: r.y, b: r.b, net: r.net }, "toplam") : "") + "</tbody></table>" +
      '<p class="dn-not">4 yanlış 1 doğruyu götürür.' + (d.tur !== "tarama" ? " Puan yaklaşıktır: ÖSYM'nin hesabı her yıl adayların ortalamasına göre değişir. Diploma puanı eklenmemiştir." : "") + "</p></div>" +
      (r.konular.length ? '<div class="dn-kutu"><h3>Şu konulara tekrar bak</h3><ul class="dn-konular">' + r.konular.map(function (x, i) {
        var y = d.tur === "tarama" ? kitapYolu(x.ad) : "";
        return "<li" + (i >= 8 ? ' class="fazla" hidden' : "") + "><span><strong>" + esc(x.ad) + "</strong>" + (x.ders !== x.ad && r.testler.length > 1 ? " · " + esc(x.ders) : "") + "<small>" + x.kacan.map(function (n) { return n + "."; }).join(" ") + " soru</small></span>" +
          (y ? '<button type="button" class="btn" data-ders="' + y + '">📖 Konuya git</button>' : "") + "</li>";
      }).join("") + "</ul>" + (r.konular.length > 8 ? '<button type="button" class="btn" data-hepsi>Hepsini göster (' + r.konular.length + ")</button>" : "") + "</div>"
        : '<div class="dn-kutu"><h3>🎉 Hepsi doğru!</h3></div>') +
      '<h3 class="dn-baslik">Çözümler ve cevapların</h3>' + gecis("🔓 Çözümler", "✏️ Cevapların") +
      '<div class="dn-iki" data-acik="sol"><div class="dn-sol"><div class="dn-pdf"></div></div><div class="dn-optik"><p class="dn-not">Yeşil halka doğru cevaptır.</p>' + optik(d, k, k.d) + "</div></div>" +
      '<p class="dn-alt"><button type="button" class="btn" data-yeniden>🔁 Yeniden çöz</button></p>';
    pdfGoster(kok.querySelector(".dn-pdf"), dosya(d, "-cozumlu.pdf"));
    sekmeBagla(kok.querySelector(".dn-optik")); gecisBagla();
    var g = kok.querySelector(".dn-tyt input");
    if (g) {
      var ciz = function () { var t = +g.value; kok.querySelector(".dn-ayt").textContent = t >= 100 && t <= 500 ? sayi(Math.max(100, Math.min(500, 100 + 0.4 * (t - 100) + r.puan)), 0) : "–"; };
      g.addEventListener("input", ciz); ciz();
    }
    var hp = kok.querySelector("[data-hepsi]");
    if (hp) hp.onclick = function () { kok.querySelectorAll(".dn-konular .fazla").forEach(function (x) { x.hidden = false; }); hp.remove(); };
    kok.querySelectorAll("[data-ders]").forEach(function (b) { b.onclick = function () { dersAc(b.getAttribute("data-ders")); }; });
    var yn = kok.querySelector("[data-yeniden]"), emin = false;
    yn.onclick = function () {
      if (!emin) { emin = true; yn.textContent = "Cevapların silinecek. Yeniden başlamak için bir daha dokun"; return; }
      yaz(d.id, { once: r.net }); ac(d.id);
    };
  }

  window.KK_DENEME = {
    kur: function (el, arac) {
      kok = el; pdfKutu = arac.pdfKutu; esc = arac.esc; dersAc = arac.dersAc;
      kok.classList.add("denemeler");
      kok.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ac]");
        if (b) ac(b.getAttribute("data-ac"));
        else if (e.target.closest("[data-geri]")) { listele(); yukari(); }
      });
      var h = location.hash; listele(); history.replaceState(null, "", h || location.pathname + location.search);
    },
    ac: ac
  };
})();
