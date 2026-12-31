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
  var ayri = false;  // true: altyapi.html (yalnız altyapı testleri, adres #test-5); false: Kitaplar → Denemeler

  var sinav = "";    // "tmua": sinavlar.html'deki o sınavın denemeleri, adres #tmua/tmua-1 (26.12.2026)

  function oku() { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } }
  function kayit(id) { return oku()[id] || {}; }
  function yaz(id, k) { var t = oku(); t[id] = k; try { localStorage.setItem(ANAHTAR, JSON.stringify(t)); } catch (e) {} }
  function seviye(d) { return d.tur === "altyapi" || d.tur === "calculus" || d.tur === "ap" || d.tur === "ileri"; }  // altyapi.html'de açılan testler
  function say(yol, ad) { if (window.KK_SAY) window.KK_SAY("olay/deneme/" + yol, ad); }
  function bul(id) { return V.liste.filter(function (d) { return d.id === id; })[0]; }
  // ---------- Yayın takvimi (data/denemeler.js → takvim) ----------
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function gun(ms) { return new Date(ms).toISOString().slice(0, 10); }
  function bugun() { return gun(Date.now() + 3 * 3600000); }  // Türkiye günü (UTC+3)
  function gunYaz(g) { return +g.slice(8) + " " + AY[+g.slice(5, 7) - 1]; }
  // { d: "acik" | "yakinda" | "cekildi", son: "2027-01-03" (açık olduğu son gün; sıradaki yoksa boş) }; takvimde olmayan test için null
  function yayin(id) {
    var s = null, b = bugun();
    V.takvim.forEach(function (t) { t.yayin.forEach(function (y, i) {
      if (y[1].indexOf(id) < 0) return;
      var yeni = t.yayin[i + (t.ayniAnda || 1)], son = yeni ? gun(Date.parse(yeni[0]) + ((t.ek || 0) - 1) * 86400000) : "";
      s = { d: b < y[0] ? "yakinda" : son && b > son ? "cekildi" : "acik", son: son, bas: y[0] };
    }); });
    return s;
  }
  function acikOlanlar(raf) {  // en yenisi başta
    var l = [];
    V.takvim.forEach(function (t) { if (t.raf === raf) t.yayin.forEach(function (y) { l = y[1].filter(function (id) { return yayin(id).d === "acik"; }).concat(l); }); });
    return l;
  }
  // Çekilen denemeye yalnız başlamış ya da bitirmiş öğrenci girer (cevapları ve çözümleri kaybolmaz).
  function girilir(id) { var y = yayin(id), k = kayit(id); return !y || y.d === "acik" || (y.d === "cekildi" && !!k.bas); }
  function sayi(x, b) { return x.toLocaleString("tr-TR", { maximumFractionDigits: b === undefined ? 2 : b }); }
  function ustBoy() { var u = document.querySelector(".topbar"); return u ? u.offsetHeight : 60; }
  function yukari() { window.scrollTo(0, kok.getBoundingClientRect().top + window.pageYOffset - ustBoy() - 14); }

  // Öğrencinin sorumlu olduğu testler (AYT'de alanına göre)
  function testler(d, k) {
    if (d.sirali && !k.bitti) return [d.testler[k.b || 0]];  // sıralı sınavda yalnız açık bölüm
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
      tt.net = d.dogru ? tt.d : tt.d - tt.y / 4;
      if (t.agirlik) r.puan += 4 * t.agirlik * tt.net / t.soru;
      r.d += tt.d; r.y += tt.y; r.b += tt.b; r.testler.push(tt);
    });
    r.net = d.dogru ? r.d : r.d - r.y / 4; r.top = r.d + r.y + r.b;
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
    if (k.bitti && k.d) { var hs = hesapla(d, k, k.d); net = seviye(d) || d.dogru ? hs.d + " / " + hs.top + " doğru" : sayi(hs.net) + " net"; }
    var y = buyuk && yayin(d.id);
    return '<button type="button" class="dn-kart' + (buyuk ? " buyuk" : "") + (k.bitti ? " bitti" : "") + '" data-ac="' + d.id + '">' +
      (buyuk ? '<span class="dn-etiket">' + (y.son && y.son < gun(Date.now() + 3 * 3600000 + 3 * 86400000) ? "⏳ Son günler" : d.tur.toUpperCase() + " denemesi") + "</span>" : '<span class="dn-no">' + d.no + "</span>") +
      '<span class="dn-ad">' + esc(d.konu || d.ad) + "<small>" + d.bilgi + (net ? " · " + net : "") + (y && y.son ? " · Son gün: " + gunYaz(y.son) : "") + '</small></span><span class="dn-durum">' + durum + "</span></button>";
  }
  function grupListesi(tur, gruplar) {  // konu grupları: bitmemiş ilk grup açık gelir
    var acildi = false;
    return gruplar.map(function (g) {
      var ds = V.liste.filter(function (d) { return d.tur === tur && d.no >= g[1] && d.no <= g[2]; });
      var biten = ds.filter(function (d) { return kayit(d.id).bitti; }).length, acik = !acildi && biten < ds.length;
      if (acik) acildi = true;
      return '<details class="dn-grup"' + (acik ? " open" : "") + '><summary><span class="dn-ad">' + esc(g[0]) + "<small>Test " + g[1] + "–" + g[2] +
        (biten ? " · " + biten + " / " + ds.length + " bitti" : "") + '</small></span></summary><div class="dn-liste">' + ds.map(function (d) { return kart(d); }).join("") + "</div></details>";
    }).join("");
  }
  // Öğrenci türü: ana sayfadaki "Sen hangisisin?" seçimiyle aynı kayıt. Her türün kendi bölümleri var (20.12.2026, kullanıcı):
  // üniversitede temel (dört işlem) testleri hiç çıkmaz; lise ve sınavda TYT ile AYT ayrıdır; sınavda AP Calculus da var. İleride esat, tmua, tara bölümleri buraya eklenir.
  var KIM = {
    lise: { ad: "🏫 Lise", bolumler: ["altyapi", "ileri"] },
    sinav: { ad: "🎯 Sınava hazırlık", bolumler: ["altyapi", "ileri", "ap"], kutulu: ["Hangi sınava hazırlanıyorsun?", "Sınavını seç, o sınavın altyapı testleri aşağıda açılsın."] },
    uni: { ad: "🎓 Üniversite", bolumler: ["calculus"], kutulu: ["Üniversite derslerine hazır mısın?", "Dersini seç, o dersin altyapı testleri aşağıda açılsın."] }  // kutulu: önce kutular, tıklayınca testleri altta açılır
  };
  // Kutular: [bölüm (boşsa "Hazırlanıyor"), simge, sınav ya da ders, altyapısı]. Testleri yazılınca bölüm adı eklenir.
  var KUTULAR = { sinav: [
    ["altyapi", "📘", "TYT Altyapı Testleri", "Dört işlem, kesirler, denklemler, çarpanlara ayırma"],
    ["ileri", "📗", "AYT Altyapı Testleri", "Fonksiyonlar, parabol, trigonometri, logaritma"],
    ["ap", "📈", "AP Calculus Altyapı Testleri", "Fonksiyonlar, cebir, trigonometri, logaritma"],
    ["", "⚙️", "ESAT Altyapı Testleri", "Cebir, oran, geometri, grafikler"],
    ["", "📐", "TMUA Altyapı Testleri", "Cebir, fonksiyonlar, mantık ve ispat"],
    ["", "🧠", "TARA Altyapı Testleri", "Problem çözme, oran, tablo ve grafik okuma"],
    ["", "📝", "SAT Math Altyapı Testleri", "Doğrusal denklemler, fonksiyonlar, oran ve yüzde"]
  ], uni: [
    ["calculus", "📈", "Calculus", "Fonksiyonlar, cebir, trigonometri, logaritma"],
    ["", "🔢", "Lineer Cebir", "Denklem sistemleri, vektörler, doğru ve düzlem"],
    ["", "🌀", "Diferansiyel Denklemler", "Türev, integral, üstel fonksiyonlar"],
    ["", "🎲", "Olasılık ve İstatistik", "Kümeler, sayma, oran, grafik okuma"],
    ["", "🧩", "Ayrık Matematik", "Mantık, kümeler, sayma, bölünebilme"],
    ["", "💼", "İşletme ve İktisat Matematiği", "Yüzde, doğrusal denklemler, fonksiyonlar"]
  ] };
  // hizli: önce çözülecek testler [test no, neyi gösterir]; hazir: genel sınavda 8+ doğru / altı
  var ILERI = [[23, "Genel sınav: buradan başla"], [7, "Fonksiyonlar"], [22, "Trigonometri ve logaritma"]];
  var BOLUM = {
    altyapi: { sekme: "TYT", baslik: "TYT konularına hazır mısın?", metin: "Problem sorusunda kaybettiğin net, kesirden ya da denklemden gidiyor olabilir. Üç kısa testle yerini bul, oradan başla.",
      hizli: [[13, "Harfli ifadeler ve denklemler"], [22, "Kesirler ve rasyonel denklemler"], [30, "Çarpanlara ayırma"]],
      liste: "TYT altyapı testleri", yazi: "30 test, en temelden yukarı. İstersen 1. testten başlayıp sırayla git." },
    ileri: { sekme: "AYT", baslik: "AYT konularına hazır mısın?", metin: "AYT'de takılan yer çoğu zaman yeni konu değil, onun altındaki konudur. Önce genel sınavı çöz; yanlış yaptığın konu seni kendi testine götürür.", hizli: ILERI,
      liste: "AYT altyapı testleri", yazi: "Fonksiyonlar, denklemler, trigonometri ve logaritma: 22 konu testi ve bir genel sınav. Süre AYT temposunda.", hazir: ["AYT konuları için altyapın hazır.", "Önce"] },
    ap: { sekme: "AP Calculus", baslik: "AP Calculus sınavına hazır mısın?", metin: "AP Calculus, lisede gördüğün fonksiyon, trigonometri ve logaritma üzerine kurulur. Önce genel sınavı çöz; yanlış yaptığın konu seni kendi testine götürür.", hizli: ILERI,
      liste: "AP Calculus altyapı testleri", yazi: "Precalculus seviyesinde 22 konu testi ve bir genel sınav. Sorular Türkçedir.", hazir: ["AP Calculus'a başlamaya hazırsın.", "AP Calculus'tan önce"] },
    calculus: { sekme: "Calculus", baslik: "Calculus'a hazır mısın?", metin: "Calculus'ta takılan yer çoğu zaman limit ya da türev değil, ondan önceki konudur. Önce genel sınavı çöz; yanlış yaptığın konu seni kendi testine götürür.", hizli: ILERI,
      liste: "Calculus altyapı testleri", yazi: "Precalculus seviyesinde 22 konu testi ve bir genel sınav: fonksiyonlar, cebir, trigonometri ve logaritma.", hazir: ["Calculus'a başlamaya hazırsın.", "Calculus'tan önce"] }
  };
  function kim() { var k = ""; try { k = localStorage.getItem("kk-kitle-v1"); } catch (e) {} return KIM[k] ? k : "lise"; }
  function bolum() { var b = ""; try { b = localStorage.getItem("kk-altyapi-bolum"); } catch (e) {} var l = KIM[kim()].bolumler; return l.indexOf(b) >= 0 ? b : KIM[kim()].kutulu ? "" : l[0]; }
  function sec(k, b) { try { if (k) localStorage.setItem("kk-kitle-v1", k); if (b) localStorage.setItem("kk-altyapi-bolum", b); } catch (e) {} }
  function altyapiSayfasi() {
    var k = kim(), tur = bolum(), B = BOLUM[tur], K = KIM[k], l = K.bolumler;
    kok.innerHTML = '<div class="alt-kim" role="group" aria-label="Hangisisin?">' + Object.keys(KIM).map(function (x) {
        return '<button type="button" data-kim="' + x + '" aria-pressed="' + (x === k) + '">' + KIM[x].ad + "</button>"; }).join("") + "</div>" +
      (l.length > 1 && !K.kutulu ? '<div class="alt-bolum" role="group" aria-label="Hangi sınav?">' + l.map(function (x) {
        return '<button type="button" data-bolum="' + x + '" aria-pressed="' + (x === tur) + '">' + BOLUM[x].sekme + "</button>"; }).join("") + "</div>" : "") +
      (K.kutulu ? '<h2 class="dn-baslik alt-ders-baslik">' + esc(K.kutulu[0]) + '</h2><p class="dn-aciklama">' + esc(K.kutulu[1]) + '</p><div class="alt-dersler">' + KUTULAR[k].map(function (x) {
        return '<button type="button" ' + (x[0] ? 'data-bolum="' + x[0] + '" aria-expanded="' + (x[0] === tur) + '"' : "disabled") + '><span class="alt-simge" aria-hidden="true">' + x[1] + "</span><span><strong>" + esc(x[2]) + "</strong><small>" + esc(x[3]) + "</small><em>" + (x[0] ? x[0] === tur ? "Testler aşağıda ▾" : "Testleri aç" : "Hazırlanıyor") + "</em></span></button>"; }).join("") + "</div>" : "") +
      (!B ? "" : '<section class="dn-kutu alt-giris" id="alt-testler"><h2>' + esc(B.baslik) + "</h2><p>" + esc(B.metin) + '</p><div class="alt-hizli">' + B.hizli.map(function (h, i) {
        var d = bul(tur + "-" + h[0]), y = kayit(d.id), r = y.bitti && y.d ? hesapla(d, y, y.d) : null;
        return '<button type="button" data-ac="' + d.id + '"><b>' + (r ? "✓" : i + 1) + "</b><span><strong>" + esc(h[1]) + "</strong><small>" + (B.hazir && d.no === 23 ? "" : "Test " + d.no + " · ") + (r ? r.d + " / " + r.top + " doğru" : d.bilgi) + "</small></span></button>";
      }).join("") + "</div></section>" +
      '<ol class="alt-adim"><li><strong>Testi çöz</strong>Her test 10 soru. Kayıt yok.</li><li><strong>Sonucunu gör</strong>Yanlışların, konuları ve çözümleri hemen açılır.</li><li><strong>Raporunu iste</strong>Nereden başlaman gerektiğini Şahin Hoca yazar. Ücretsiz.</li></ol>' +
      '<h2 class="dn-baslik">' + esc(B.liste) + '</h2><p class="dn-aciklama">' + esc(B.yazi) + "</p>" + grupListesi(tur, tur === "altyapi" ? V.altyapiGruplari : V.ileriGruplari));
    history.replaceState(null, "", location.pathname + location.search);
  }
  // Takvimden çekilmiş ama öğrencinin başladığı ya da bitirdiği denemeler
  function eskiler() {
    var l = V.liste.filter(function (d) { var y = yayin(d.id); return y && y.d === "cekildi" && kayit(d.id).bas; });
    return l.length ? '<h2 class="dn-baslik">Önceki denemelerin</h2><p class="dn-aciklama">Bu denemeler yayından kalktı; başladıkların ve sonuçların burada duruyor.</p><div class="dn-liste">' +
      l.map(function (d) { return kart({ id: d.id, tur: d.tur, no: "📝", ad: d.ad, bilgi: d.bilgi, testler: d.testler, alanlar: d.alanlar, dogru: d.dogru }); }).join("") + "</div>" : "";
  }
  function listele() {
    clearInterval(saat);
    kok.classList.remove("dn-acik");
    if (ayri) { altyapiSayfasi(); return; }
    if (sinav) {
      kok.innerHTML = '<h2 class="dn-baslik">📝 ' + esc(sinav.toUpperCase()) + ' denemeleri</h2><p class="dn-aciklama">Gerçek sınavın düzeninde: önce 1. bölüm, bitirince 2. bölüm. Sorular İngilizce, çözümler Türkçedir.</p>' +
        '<div class="dn-liste">' + V.liste.filter(function (d) { return d.tur === sinav; }).map(function (d) { return kart(d); }).join("") + "</div>";
      history.replaceState(null, "", "#" + sinav);
      return;
    }
    kok.innerHTML = '<p class="dn-giris">Soruları çöz, cevaplarını optik forma işaretle. Denemeyi bitirince netini, yanlışlarını ve çözümleri görürsün.</p>' +
      '<div class="dn-hafta">' + acikOlanlar("deneme").map(function (id) { return kart(bul(id), true); }).join("") + "</div>" + eskiler() +
      '<a class="dn-altyapi-bag" href="altyapi.html"><strong>📐 Temelden mi başlamak istiyorsun?</strong><span>Altyapı seviye testleriyle nerede takıldığını bul →</span></a>' +
      '<h2 class="dn-baslik">TYT Matematik konu taramaları</h2>' +
      '<p class="dn-aciklama">Sırayla çöz: her taramada yeni bir konu eklenir, önceki konular da yeniden sorulur.</p>' +
      '<div class="dn-liste">' + V.liste.filter(function (d) { return d.tur === "tarama"; }).map(function (d) { return kart(d); }).join("") + "</div>";
    history.replaceState(null, "", "#denemeler");
  }

  // ---------- Deneme sayfası ----------
  function ust(d) {
    return '<button type="button" class="btn dn-geri" data-geri>' + (ayri ? "← Bütün seviyeler" : "← Bütün denemeler") + '</button><h2 class="dn-sayfa-ad">' + esc(d.ad) +
      "<small>" + (d.bolum ? d.bolum + " · " : "") + (d.konu ? esc(d.konu) + " · " : "") + d.bilgi + "</small></h2>";
  }
  function ac(id) {
    var d = bul(id);
    clearInterval(saat);
    if (d && (seviye(d) !== ayri || (d.sirali ? d.tur : "") !== sinav || !girilir(id))) d = null;
    if (!d) { listele(); return false; }
    var k = kayit(id);
    history.replaceState(null, "", ayri ? "#" + id.replace("altyapi", "test") : "#" + (sinav || "denemeler") + "/" + id);
    kok.classList.add("dn-acik");
    if (k.bitti && k.d) sonuc(d, k); else if (k.bas && d.sirali && kalan(d, k) <= 0) sureBitti(d, k); else if (k.bas) coz(d, k); else giris(d, k);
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
      (d.sirali ? "<ol><li><strong>1. bölüm:</strong> 20 soru, " + d.sure + " dakika.</li><li><strong>2. bölüm:</strong> 20 soru, " + d.sure + " dakika. 1. bölümü bitirince ya da süresi dolunca hemen başlar, mola yoktur.</li>" +
        "<li>2. bölüme geçince <strong>1. bölüme dönemezsin</strong>.</li><li>Hesap makinesi ve formül kâğıdı kullanılmaz. Yanlış cevap puan götürmez.</li><li>Cevaplarını yandaki forma işaretle. İşaretlerin bu cihazda saklanır.</li></ol>" :
      "<ol><li>Soru kitapçığını ekranda çöz ya da yazdır.</li><li>Cevaplarını optik forma işaretle. İşaretlerin bu cihazda saklanır.</li>" +
      "<li>" + (ayri ? "Testi bitir: doğru sayın" : "Denemeyi bitir: netin") + " ve <strong>çözümler</strong> açılır.</li></ol>") +
      '<p class="dn-kilit">🔒 Çözümler, bitirince açılır.</p>' +
      '<button type="submit" class="btn primary big">▶ ' + (d.sirali ? "1. bölümü başlat" : "Süreyi başlat") + '</button><p class="dn-hata" role="alert" hidden></p></form>';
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

  function dosya(d, ek) { return V.taban + (d.dosya || d.id) + ek + "?v=" + V.surum; }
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
              (d.harf || HARF).slice(0, t.sik ? +t.sik.charAt(n - 1) : 5).split("").map(function (c) {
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

  // Sıralı sınav (TMUA): 1. bölüm kapanır, 2. bölümün süresi hemen başlar; geri dönüş yok.
  function sonrakiBolum(d, k) { k.b = (k.b || 0) + 1; k.bas = Date.now(); yaz(d.id, k); say("bolum2-" + d.id, d.ad + " 2. bölüm"); ac(d.id); }
  function bitir(d, k, hata) {
    fetch(dosya(d, "-sonuc.json")).then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (j) {
      k.d = j; k.bitti = Date.now(); yaz(d.id, k); say("bitti-" + d.id, d.ad + " bitti"); ac(d.id);
    }).catch(hata);
  }
  // Süre öğrenci sayfada değilken dolduysa buraya gelinir
  function sureBitti(d, k) {
    var son = (k.b || 0) === d.testler.length - 1;
    kok.innerHTML = ust(d) + '<div class="dn-kutu dn-basla"><h3>⏱ ' + ((k.b || 0) + 1) + ". bölümün süresi doldu</h3><p>Cevapların kaydedildi, bu bölüme artık dönülmez.</p>" +
      '<button type="button" class="btn primary big">' + (son ? "Sonucumu göster" : "▶ 2. bölümü başlat") + '</button><p class="dn-hata" role="alert" hidden></p></div>';
    var b = kok.querySelector(".dn-basla button"), h = kok.querySelector(".dn-hata");
    b.onclick = function () {
      if (!son) { sonrakiBolum(d, k); return; }
      b.disabled = true;
      bitir(d, k, function () { b.disabled = false; h.textContent = "Sonuç yüklenemedi. İnternetini kontrol edip yeniden dene; cevapların duruyor."; h.hidden = false; });
    };
  }

  function coz(d, k) {
    var bl = k.b || 0, ilk = d.sirali && bl < d.testler.length - 1, kitapcik = d.sirali ? "-" + (bl + 1) + ".pdf" : ".pdf";
    kok.innerHTML = ust(d) + (d.sirali ? '<p class="dn-bolum"><strong>' + esc(d.testler[bl].ad) + "</strong>" + (ilk ? "" : " · 1. bölüm kapandı") + "</p>" : "") + '<div class="dn-serit"><span class="dn-saat"></span><span class="dn-sayi"></span><button type="button" class="btn primary" data-bitir>' + (ilk ? "1. bölümü" : ayri ? "Testi" : "Denemeyi") + ' bitir</button></div>' +
      '<div class="dn-onay" role="alert" hidden></div>' + gecis("📄 Sorular", "✏️ Optik form") +
      '<div class="dn-iki" data-acik="sol"><div class="dn-sol"><div class="dn-pdf"></div><p class="dn-alt"><a class="btn" href="' + dosya(d, kitapcik) + '" download="' + esc(d.ad) + (d.sirali ? " Paper " + (bl + 1) : "") + '.pdf">⬇ Yazdırmak için indir</a><span class="dn-kilit">🔒 Çözümler, bitirince açılır.</span></p></div>' +
      '<div class="dn-optik' + (d.harf ? " sekiz" : "") + '">' + optik(d, k) + "</div></div>";
    kok.querySelector(".dn-serit").style.top = ustBoy() + "px";
    pdfGoster(kok.querySelector(".dn-pdf"), dosya(d, kitapcik));
    var of = kok.querySelector(".dn-optik"), onay = kok.querySelector(".dn-onay");
    function guncelle() {
      var s = sayim(d, k), kl = kalan(d, k), dk = Math.ceil(kl / 60000);
      kok.querySelector(".dn-sayi").textContent = s.dolu + " / " + s.top + " işaretli";
      kok.querySelector(".dn-saat").innerHTML = kl > 0 ? "⏱ <span>Kalan süre: </span>" + (dk >= 60 ? Math.floor(dk / 60) + " sa " : "") + dk % 60 + " dk" : "⏱ Süre doldu";
    }
    guncelle();
    saat = setInterval(function () {
      if (!kok.isConnected || !kok.querySelector(".dn-saat")) { clearInterval(saat); return; }
      if (d.sirali && kalan(d, k) <= 0) {  // süre dolunca bölüm kendiliğinden kapanır
        clearInterval(saat);
        if (eskidi()) return;
        if (ilk && !document.hidden) sonrakiBolum(d, k); else ac(d.id);
        return;
      }
      guncelle();
    }, d.sirali ? 1000 : 15000);
    // Aynı deneme başka sekmede ilerlediyse eski ekran kaydın üstüne yazmasın
    function eskidi() { var y = kayit(d.id); if (!d.sirali || ((y.b || 0) === bl && y.bas === k.bas && !y.bitti)) return false; ac(d.id); return true; }
    sekmeBagla(of); gecisBagla();
    of.addEventListener("click", function (e) {
      var b = e.target.closest("[data-h]");
      if (!b || eskidi()) return;
      if (d.sirali && kalan(d, k) <= 0) { ac(d.id); return; }
      var sec = b.getAttribute("aria-pressed") !== "true";
      b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", sec ? "true" : "false");
      isaretle(k, b.getAttribute("data-t"), +b.getAttribute("data-n"), sec ? b.getAttribute("data-h") : "");
      yaz(d.id, k); onay.hidden = true; guncelle();
    });
    kok.querySelector("[data-bitir]").addEventListener("click", function () {
      if (eskidi()) return;
      var s = sayim(d, k), yari = Math.ceil(s.top / 2);
      onay.hidden = false;
      if (s.dolu < yari && kalan(d, k) > 0) {
        onay.innerHTML = "<p>" + (ilk ? "2. bölüme geçmek" : "Çözümlerin açılması") + " için en az <strong>" + yari + " soru</strong> işaretle ya da " + (d.sirali ? "bölüm" : "sınav") + " süresinin dolmasını bekle. Şu an " + s.dolu + " soru işaretli.</p>";
        return;
      }
      onay.innerHTML = "<p><strong>Emin misin?</strong> " + (ilk ? "2. bölüme geçince 1. bölüme dönemezsin; 2. bölümün süresi hemen başlar." : "Bitirince cevapların değişmez, çözümler açılır.") + (s.dolu < s.top ? " " + (s.top - s.dolu) + " soru boş." : "") +
        '</p><button type="button" class="btn primary" data-evet>' + (ilk ? "Evet, 2. bölüme geç" : "Evet, bitir") + '</button> <button type="button" class="btn" data-hayir>Çözmeye devam et</button>';
      onay.querySelector("[data-hayir]").onclick = function () { onay.hidden = true; };
      onay.querySelector("[data-evet]").onclick = function () {
        if (eskidi()) return;
        if (ilk) { sonrakiBolum(d, k); return; }
        this.disabled = true;
        bitir(d, k, function () { onay.innerHTML = "<p>Sonuç yüklenemedi. İnternetini kontrol edip yeniden dene; cevapların duruyor.</p>"; });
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
  function satir(x, sinif, netsiz) { return "<tr" + (sinif ? ' class="' + sinif + '"' : "") + "><th>" + esc(x.ad) + "</th><td>" + x.d + "</td><td>" + x.y + "</td><td>" + x.b + "</td>" + (netsiz ? "" : "<td>" + sayi(x.net) + "</td>") + "</tr>"; }

  // ---------- Altyapı raporu isteği ----------
  // Site hiçbir bilgiyi saklamaz ve göndermez: yalnız öğrencinin kendi WhatsApp'ında (numara yoksa e-postasında) hazır mesaj açılır.
  var bilgi = {};  // sayfa açık kaldıkça hatırlanır, cihaza yazılmaz
  function secimler(ad, bos, l) {
    return '<select name="' + ad + '" aria-label="' + bos + '" required><option value="">' + bos + "</option>" + l.map(function (x) { return "<option" + (bilgi[ad] === x ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select>";
  }
  var YAS = ["18 yaşından küçüğüm, velimin haberi var.", "18 yaşındayım ya da daha büyüğüm."];
  function raporFormu() {
    var wa = (window.KK_CONFIG || {}).raporWhatsapp, uni = kim() === "uni";
    return '<form class="dn-kutu dn-rapor" novalidate><h3>📩 Seviye raporunu iste</h3>' +
      "<p>Sonucuna ben bakayım: hangi konudan başlaman gerektiğini yazayım. <strong>Ücretsizdir.</strong></p>" +
      '<p class="dn-cumle">Adım <input name="ad" maxlength="40" autocomplete="given-name" placeholder="adın" aria-label="Adın" required value="' + esc(bilgi.ad || "") + '">. Sınıfım ' +
      secimler("sinif", "sınıfın", uni ? ["Hazırlık", "1. sınıf", "2. sınıf", "3. sınıf", "4. sınıf", "Mezun"] : ["8. sınıf", "9. sınıf", "10. sınıf", "11. sınıf", "12. sınıf", "Mezun", "Diğer"]) + (uni ? ", dersim " : ", alanım ") +
      secimler("alan", uni ? "dersin" : "alanın", uni ? ["Calculus 1", "Calculus 2", "Matematik 1", "Matematik 2", "Başka bir ders"] : ["Sayısal", "Eşit ağırlık", "Sözel", "Dil", "Henüz belli değil"]) +
      '. Hedefim <input name="hedef" class="uzun" maxlength="80" placeholder="istersen yaz" aria-label="Hedefin (isteğe bağlı)" value="' + esc(bilgi.hedef || "") + '">.</p>' +
      '<label class="dn-sec"><input type="checkbox" name="ders"' + (bilgi.ders ? " checked" : "") + "> Birebir ders hakkında da bilgi almak istiyorum (isteğe bağlı).</label>" +
      '<label class="dn-sec"><input type="checkbox" name="kvkk"' + (bilgi.kvkk ? " checked" : "") + '> <a href="kvkk.html" target="_blank" rel="noopener">Aydınlatma metnini</a> okudum.</label>' +
      '<div class="dn-yas" role="radiogroup" aria-label="Yaşın">' + YAS.map(function (y) {
        return '<label class="dn-sec"><input type="radio" name="yas" value="' + y + '"' + (bilgi.yas === y ? " checked" : "") + "> " + y + "</label>"; }).join("") + "</div>" +
      '<p class="dn-hata" role="alert" hidden></p><button type="submit" class="btn primary big' + (wa ? " dn-wa" : "") + '">' + (wa ? "WhatsApp'ta mesajı aç" : "E-postada mesajı aç") + "</button>" +
      '<p class="dn-not">Mesaj senin ' + (wa ? "WhatsApp'ında" : "e-posta uygulamanda") + " hazır açılır. Okur, istersen değiştirirsin; sen göndermeden bana ulaşmaz.</p>" +
      '<details class="dn-mesaj"><summary>Mesajda ne yazacak?</summary><pre></pre></details></form>';
  }
  function raporMesaji(d, r) {
    var t = oku(), diger = V.liste.filter(function (x) { return seviye(x) && x.id !== d.id && (t[x.id] || {}).bitti && t[x.id].d; }).map(function (x) {
      var h = hesapla(x, t[x.id], t[x.id].d); return (x.bolum ? x.bolum + " " : "Test ") + x.no + ": " + h.d + "/" + h.top;
    });
    return ["Merhaba Şahin Hocam, altyapı seviye raporumu istiyorum.", "", "Adım: " + (bilgi.ad || "…"), "Sınıfım: " + (kim() === "uni" ? "Üniversite, " : "") + (bilgi.sinif || "…"), (kim() === "uni" ? "Dersim: " : "Alanım: ") + (bilgi.alan || "…")]
      .concat(bilgi.hedef ? ["Hedefim: " + bilgi.hedef] : [], bilgi.yas ? [bilgi.yas] : [], ["", d.ad + " (" + (d.bolum ? d.bolum + " · " : "") + d.konu + "): " + r.d + " / " + r.top + " doğru, " + r.y + " yanlış, " + r.b + " boş"],
        r.konular.length ? ["Takıldığım konular:"].concat(r.konular.map(function (x) { return "- " + x.ad + " (" + x.kacan.join(", ") + ". soru)"; })) : ["Hepsi doğru."],
        diger.length ? ["", "Çözdüğüm diğer testler: " + diger.join(", ")] : [], bilgi.ders ? ["", "Birebir ders hakkında da bilgi almak istiyorum."] : []).join("\n");
  }
  function raporBagla(d, r) {
    var f = kok.querySelector(".dn-rapor"), C = window.KK_CONFIG || {}, hata = f.querySelector(".dn-hata");
    function al() {
      ["ad", "sinif", "alan", "hedef"].forEach(function (a) { bilgi[a] = f.elements[a].value.trim(); });
      bilgi.ders = f.elements.ders.checked; bilgi.kvkk = f.elements.kvkk.checked; bilgi.yas = f.elements.yas.value;
      f.querySelector("pre").textContent = raporMesaji(d, r);
    }
    al(); f.addEventListener("input", function () { al(); hata.hidden = true; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); al();
      var eksik = !bilgi.ad ? ["ad", "Adını yaz."] : !bilgi.sinif ? ["sinif", "Sınıfını seç."] : !bilgi.alan ? ["alan", kim() === "uni" ? "Dersini seç." : "Alanını seç. Emin değilsen “Henüz belli değil”i seçebilirsin."] : !bilgi.kvkk ? ["kvkk", "Aydınlatma metnini okuyup kutuyu işaretle."] : !bilgi.yas ? ["yas", "Yaşınla ilgili seçeneklerden birini işaretle. 18 yaşından küçüksen önce velinle konuş."] : null;
      if (eksik) { hata.textContent = eksik[1]; hata.hidden = false; (eksik[0] === "yas" ? f.elements.yas[0] : f.elements[eksik[0]]).focus(); return; }
      var m = encodeURIComponent(raporMesaji(d, r));
      say("rapor-" + d.id, d.ad + " raporu istendi");
      if (C.raporWhatsapp) window.open("https://wa.me/" + C.raporWhatsapp.replace(/\D/g, "") + "?text=" + m, "_blank", "noopener");
      else location.href = "mailto:" + C.iletisimEposta + "?subject=" + encodeURIComponent("Altyapı seviye raporu – " + d.ad) + "&body=" + m.replace(/%0A/g, "%0D%0A");
    });
  }

  function sonuc(d, k) {
    var r = hesapla(d, k, k.d), puan = "", alt = seviye(d), genel = seviye(d) && d.tur !== "altyapi" && d.no === 23;  // altyapı testinde net değil doğru sayısı öne çıkar
    if (d.tur === "tarama") puan = '<div class="dn-puan"><strong>' + sayi(Math.max(0, r.net) / r.top * 100, 0) + "</strong><span>100 üzerinden puan</span></div>";
    if (d.tur === "tyt") puan = '<div class="dn-puan"><strong>' + sayi(tytPuani(r), 0) + "</strong><span>yaklaşık TYT puanı</span></div>";
    if (d.tur === "ayt") puan = '<div class="dn-puan"><strong class="dn-ayt">–</strong><span>yaklaşık ' + d.alanlar[k.alan][0].toLocaleLowerCase("tr") + " puanı</span></div>";
    kok.innerHTML = ust(d) + '<div class="dn-kutu dn-sonuc"><div class="dn-ozet"><div class="dn-puan"><strong>' + (alt || d.dogru ? r.d + " / " + r.top : sayi(r.net)) + "</strong><span>" + (alt || d.dogru ? "doğru" : "net (" + r.top + " soruda)") + "</span></div>" + puan + "</div>" +
      (k.once && !alt ? '<p class="dn-not">Önceki çözümünde ' + (d.dogru ? "doğru sayın " : "netin ") + sayi(k.once) + " idi.</p>" : "") +
      (d.tur === "ayt" ? '<label class="dn-tyt">TYT puanın (100–500): <input type="number" min="100" max="500" inputmode="decimal" value="' + sonTyt() + '"></label><p class="dn-not">AYT puanına TYT de katılır; TYT puanını yazınca hesaplanır.</p>' : "") +
      (alt ? '<p class="dn-not">' + r.y + " yanlış · " + r.b + " boş</p>" + (genel ? '<p><strong>' + (r.d >= 8 ? BOLUM[d.tur].hazir[0] : BOLUM[d.tur].hazir[1] + " aşağıdaki konuları tamamla.") + "</strong> " + (r.d >= 8 ? r.konular.length ? "Yanlış yaptığın konuyu da kendi testiyle kapat." : "Bütün konular tamam." : "Her konunun yanında kendi testi var.") + "</p>" : "") : '<table class="dn-tablo"><thead><tr><th>Ders</th><th>Doğru</th><th>Yanlış</th><th>Boş</th>' + (d.dogru ? "" : "<th>Net</th>") + '</tr></thead><tbody>' +
      r.testler.map(function (t) { return (r.testler.length > 1 ? satir(t, "test", d.dogru) : "") + (t.dersler.length > 1 ? t.dersler.map(function (x) { return satir(x); }).join("") : r.testler.length > 1 ? "" : satir(t)); }).join("") +
      (r.testler.length > 1 ? satir({ ad: "Toplam", d: r.d, y: r.y, b: r.b, net: r.net }, "toplam", d.dogru) : "") + "</tbody></table>") +
      (alt ? "" : '<p class="dn-not">' + (d.dogru ? "Yanlış cevap puan götürmez. Gerçek sınavda sonuç 1,0–9,0 arası bir puana çevrilir; bu çevirme her sınavda değiştiği için burada yalnız doğru sayın yazar." : "4 yanlış 1 doğruyu götürür.") + (d.tur === "tyt" || d.tur === "ayt" ? " Puan yaklaşıktır: ÖSYM'nin hesabı her yıl adayların ortalamasına göre değişir. Diploma puanı eklenmemiştir." : "") + "</p>") + "</div>" +
      (r.konular.length ? '<div class="dn-kutu"><h3>Şu konulara tekrar bak</h3><ul class="dn-konular">' + r.konular.map(function (x, i) {
        var y = d.tur === "tarama" ? kitapYolu(x.ad) : "", at = alt && /\(Test (\d+)\)$/.exec(x.ad);  // genel tekrar: konunun kendi testine düğme
        return "<li" + (i >= 8 ? ' class="fazla" hidden' : "") + "><span><strong>" + esc(x.ad) + "</strong>" + (x.ders !== x.ad && r.testler.length > 1 ? " · " + esc(x.ders) : "") + "<small>" + x.kacan.map(function (n) { return n + "."; }).join(" ") + " soru</small></span>" +
          (y ? '<button type="button" class="btn" data-ders="' + y + '">📖 Konuya git</button>' : "") + (at && bul(d.tur + "-" + at[1]) ? '<button type="button" class="btn" data-ac="' + d.tur + "-" + at[1] + '">▶ Testi çöz</button>' : "") + "</li>";
      }).join("") + "</ul>" + (r.konular.length > 8 ? '<button type="button" class="btn" data-hepsi>Hepsini göster (' + r.konular.length + ")</button>" : "") + "</div>"
        : '<div class="dn-kutu"><h3>🎉 Hepsi doğru!</h3></div>') +
      (alt ? raporFormu() : "") +
      '<h3 class="dn-baslik">Çözümler ve cevapların</h3>' + gecis("🔓 Çözümler", "✏️ Cevapların") +
      '<div class="dn-iki" data-acik="sol"><div class="dn-sol"><div class="dn-pdf"></div></div><div class="dn-optik' + (d.harf ? " sekiz" : "") + '"><p class="dn-not">Yeşil halka doğru cevaptır.</p>' + optik(d, k, k.d) + "</div></div>" +
      (yayin(d.id) && yayin(d.id).d !== "acik" ? "" : '<p class="dn-alt"><button type="button" class="btn" data-yeniden>🔁 Yeniden çöz</button></p>');
    pdfGoster(kok.querySelector(".dn-pdf"), dosya(d, "-cozumlu.pdf"));
    sekmeBagla(kok.querySelector(".dn-optik")); gecisBagla();
    var g = kok.querySelector(".dn-tyt input");
    if (g) {
      var ciz = function () { var t = +g.value; kok.querySelector(".dn-ayt").textContent = t >= 100 && t <= 500 ? sayi(Math.max(100, Math.min(500, 100 + 0.4 * (t - 100) + r.puan)), 0) : "–"; };
      g.addEventListener("input", ciz); ciz();
    }
    if (alt) raporBagla(d, r);
    var hp = kok.querySelector("[data-hepsi]");
    if (hp) hp.onclick = function () { kok.querySelectorAll(".dn-konular .fazla").forEach(function (x) { x.hidden = false; }); hp.remove(); };
    kok.querySelectorAll("[data-ders]").forEach(function (b) { b.onclick = function () { dersAc(b.getAttribute("data-ders")); }; });
    var yn = kok.querySelector("[data-yeniden]"), emin = false;
    if (yn) yn.onclick = function () {
      if (!emin) { emin = true; yn.textContent = "Cevapların silinecek. Yeniden başlamak için bir daha dokun"; return; }
      yaz(d.id, { once: r.net }); ac(d.id);
    };
  }

  // altyapi.html: aynı kod, yalnız altyapı testleri
  document.addEventListener("DOMContentLoaded", function () {
    var el = document.getElementById("altyapi-testleri"), A = window.KK_KITAP_ARAC;
    if (!el || !A) return;
    window.KK_DENEME.kur(el, { ayri: true, pdfKutu: A.pdfKutu, esc: A.esc });
    function git() {  // #test-5 (TYT), #ileri-5 (AYT), #ap-5, #calculus-5; numarasız yazılırsa bölüm açılır
      var m = /^#(test|ileri|ap|calculus)(?:-(\d+))?$/.exec(location.hash); if (!m) return;
      var b = m[1] === "test" ? "altyapi" : m[1];
      sec(KIM[kim()].bolumler.indexOf(b) >= 0 ? "" : b === "calculus" ? "uni" : "sinav", b);
      if (m[2]) ac(b + "-" + m[2]); else listele();
    }
    git(); window.addEventListener("hashchange", git);
  });

  window.KK_DENEME = {
    kur: function (el, arac) {
      kok = el; ayri = !!arac.ayri; sinav = arac.sinav || ""; pdfKutu = arac.pdfKutu; esc = arac.esc; dersAc = arac.dersAc;
      kok.classList.add("denemeler");
      kok.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ac]");
        var s = e.target.closest("[data-kim]"), bl = e.target.closest("[data-bolum]");
        if (bl) { var kutu = bl.hasAttribute("aria-expanded"), kapa = bl.getAttribute("aria-expanded") === "true"; sec("", kapa ? "-" : bl.getAttribute("data-bolum")); say("altyapi-bolum-" + bl.getAttribute("data-bolum"), "Altyapı bölümü: " + bl.getAttribute("data-bolum")); listele(); var at = document.getElementById("alt-testler"); if (kutu && at) window.scrollTo(0, at.getBoundingClientRect().top + window.pageYOffset - ustBoy() - 14); return; }
        if (s) { sec(s.getAttribute("data-kim")); say("altyapi-" + s.getAttribute("data-kim"), "Altyapı sayfası: " + s.getAttribute("data-kim")); listele(); return; }
        if (b) ac(b.getAttribute("data-ac"));
        else if (e.target.closest("[data-geri]")) { listele(); yukari(); }
      });
      var h = location.hash; listele(); history.replaceState(null, "", h || location.pathname + location.search);
    },
    ac: ac
  };
})();
