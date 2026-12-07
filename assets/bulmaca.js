// 🧩 Bulmacalar: EKOK–EBOB Kafesi
// Satırın sağında: satırdaki sayıların EKOK'u. Sütunun altında: sütundaki sayıların EBOB'u.
// Bulmaca her seferinde rastgele üretilir; ipuçlarına uyan her doldurma doğru sayılır.
// Kayıt sadece cihazda: localStorage → kk-bulmaca-v1 → { ekok: { kolay: n, orta: n, zor: n } }.
(function () {
  "use strict";
  var KAYIT = "kk-bulmaca-v1";
  var SEVIYELER = {
    kolay: { ad: "Kolay", n: 3, havuz: [2, 3, 4, 6, 8, 9, 12], verilen: 4 },
    orta: { ad: "Orta", n: 3, havuz: [2, 3, 4, 5, 6, 8, 9, 10, 12], verilen: 2 },
    zor: { ad: "Zor", n: 4, havuz: [2, 3, 4, 5, 6, 8, 9, 10, 12], verilen: 4 }
  };

  function ebob(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function ekok(a, b) { return a / ebob(a, b) * b; }
  function hepsi(l, f) { return l.reduce(f); }
  function rastgele(l) { return l[Math.floor(Math.random() * l.length)]; }

  function kayitOku() {
    try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; }
  }
  function kayitYaz(k) { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }

  var kok = document.getElementById("ekok-oyun");
  if (!kok) return;
  var tahtaEl = document.getElementById("ekok-tahta");
  var paletEl = document.getElementById("ekok-palet");
  var durumEl = document.getElementById("ekok-durum");
  var sureEl = document.getElementById("ekok-sure");
  var sayacEl = document.getElementById("ekok-sayac");
  var kutlamaEl = document.getElementById("ekok-kutlama");

  var oyun = null; // { sv, n, cozum, verilen, deger, satir, sutun, secili, bitti, bas }
  var sureZamanlayici = null;
  var sonYazma = { i: -1, t: 0 };

  function uret(sv) {
    var s = SEVIYELER[sv], n = s.n, en = null, enPuan = -1;
    // Birçok aday üretip en "bilgi veren"ini seç: sütun EBOB'u 1 olmasın, satır EKOK'u çok büyümesin.
    for (var d = 0; d < 300; d++) {
      var c = [];
      for (var i = 0; i < n * n; i++) c.push(rastgele(s.havuz));
      var satir = [], sutun = [], puan = 0, uygun = true;
      for (var r = 0; r < n; r++) {
        var e = hepsi(c.slice(r * n, r * n + n), ekok);
        if (e > 120) uygun = false;
        satir.push(e);
      }
      for (var k = 0; k < n; k++) {
        var col = [];
        for (var r2 = 0; r2 < n; r2++) col.push(c[r2 * n + k]);
        var b = hepsi(col, ebob);
        if (b > 1) puan += 2;
        sutun.push(b);
      }
      if (!uygun) continue;
      if (new Set(satir).size === n) puan += 1;
      if (new Set(c).size >= n + 1) puan += 1;
      puan += Math.random();
      if (puan > enPuan) { enPuan = puan; en = { cozum: c, satir: satir, sutun: sutun }; }
    }
    var idx = [];
    for (var j = 0; j < n * n; j++) idx.push(j);
    idx.sort(function () { return Math.random() - 0.5; });
    var verilen = {};
    // Verilen kutular: hiçbir satır ya da sütun baştan tamamen dolu olmasın.
    var satirSay = [], sutunSay = [], adet = 0;
    idx.forEach(function (j) {
      var r = Math.floor(j / n), k = j % n;
      if (adet >= s.verilen || (satirSay[r] || 0) >= n - 1 || (sutunSay[k] || 0) >= n - 1) return;
      verilen[j] = true; adet++;
      satirSay[r] = (satirSay[r] || 0) + 1; sutunSay[k] = (sutunSay[k] || 0) + 1;
    });
    return { sv: sv, n: n, cozum: en.cozum, satir: en.satir, sutun: en.sutun, verilen: verilen };
  }

  function basla(sv) {
    var u = uret(sv);
    oyun = u;
    oyun.deger = u.cozum.map(function (v, j) { return u.verilen[j] ? v : 0; });
    oyun.secili = -1;
    oyun.bitti = false;
    oyun.bas = Date.now();
    oyun.ipucu = 0;
    kutlamaEl.hidden = true;
    document.querySelectorAll("[data-ekok-seviye]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-ekok-seviye") === sv ? "true" : "false");
    });
    for (var j = 0; j < oyun.deger.length; j++) if (!oyun.verilen[j]) { oyun.secili = j; break; }
    ciz();
    paletCiz();
    sayacGoster();
    clearInterval(sureZamanlayici);
    sureZamanlayici = setInterval(sureGoster, 1000);
    sureGoster();
  }

  function sureYazi(ms) {
    var s = Math.floor(ms / 1000);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function sureGoster() {
    if (!oyun || oyun.bitti) return;
    sureEl.textContent = "⏱ " + sureYazi(Date.now() - oyun.bas);
  }

  function satirDurumu(r) {
    var n = oyun.n, l = oyun.deger.slice(r * n, r * n + n);
    if (l.indexOf(0) >= 0) return "";
    return hepsi(l, ekok) === oyun.satir[r] ? "tamam" : "hata";
  }
  function sutunDurumu(k) {
    var n = oyun.n, l = [];
    for (var r = 0; r < n; r++) l.push(oyun.deger[r * n + k]);
    if (l.indexOf(0) >= 0) return "";
    return hepsi(l, ebob) === oyun.sutun[k] ? "tamam" : "hata";
  }

  function ciz() {
    var n = oyun.n, h = "";
    tahtaEl.style.setProperty("--n", n);
    for (var r = 0; r < n; r++) {
      for (var k = 0; k < n; k++) {
        var j = r * n + k, v = oyun.deger[j];
        var sinif = "ekok-hucre" + (oyun.verilen[j] ? " verilen" : "") + (j === oyun.secili ? " secili" : "");
        h += '<button type="button" class="' + sinif + '" data-j="' + j + '" aria-label="Satır ' + (r + 1) + ', sütun ' + (k + 1) +
          (v ? ": " + v : ": boş") + '"' + (oyun.verilen[j] ? " disabled" : "") + ">" + (v || "") + "</button>";
      }
      var sd = satirDurumu(r);
      h += '<div class="ekok-ipucu satir ' + sd + '"><small>EKOK</small>' + oyun.satir[r] + (sd === "tamam" ? " ✓" : "") + "</div>";
    }
    for (var k2 = 0; k2 < n; k2++) {
      var cd = sutunDurumu(k2);
      h += '<div class="ekok-ipucu sutun ' + cd + '"><small>EBOB</small>' + oyun.sutun[k2] + (cd === "tamam" ? " ✓" : "") + "</div>";
    }
    h += "<div></div>";
    tahtaEl.innerHTML = h;
    bittiMi();
  }

  function paletCiz() {
    var l = [1].concat(SEVIYELER[oyun.sv].havuz);
    paletEl.innerHTML = l.map(function (v) {
      return '<button type="button" class="ekok-sayi" data-v="' + v + '">' + v + "</button>";
    }).join("") + '<button type="button" class="ekok-sayi sil" data-v="0" aria-label="Kutuyu sil">⌫</button>';
  }

  function yaz(v) {
    if (!oyun || oyun.bitti || oyun.secili < 0 || oyun.verilen[oyun.secili]) return;
    oyun.deger[oyun.secili] = v;
    ciz();
  }

  function bittiMi() {
    var n = oyun.n, eksik = oyun.deger.indexOf(0) >= 0, hataSay = 0;
    for (var i = 0; i < n; i++) {
      if (satirDurumu(i) === "hata") hataSay++;
      if (sutunDurumu(i) === "hata") hataSay++;
    }
    if (oyun.bitti) return;
    if (!eksik && hataSay === 0) {
      oyun.bitti = true;
      clearInterval(sureZamanlayici);
      var sure = sureYazi(Date.now() - oyun.bas);
      var k = kayitOku();
      k.ekok = k.ekok || {};
      k.ekok[oyun.sv] = (k.ekok[oyun.sv] || 0) + 1;
      kayitYaz(k);
      sayacGoster();
      durumEl.textContent = "";
      kutlamaEl.innerHTML = "🎉 <strong>Harika, çözdün!</strong> Süren: " + sure +
        (oyun.ipucu ? " · " + oyun.ipucu + " ipucu" : "") +
        ' <button type="button" class="btn primary" data-ekok-yeni>Yeni bulmaca</button>';
      kutlamaEl.hidden = false;
      tahtaEl.classList.add("bitti");
      setTimeout(function () { tahtaEl.classList.remove("bitti"); }, 900);
      if (window.KK_SAY) window.KK_SAY("olay/bulmaca/ekok-" + oyun.sv, "Bulmaca çözüldü: EKOK–EBOB " + SEVIYELER[oyun.sv].ad);
    } else if (hataSay) {
      durumEl.textContent = "Kırmızı ipucu tutmuyor: o satırı ya da sütunu yeniden düşün.";
    } else {
      durumEl.textContent = "";
    }
  }

  function ipucuVer() {
    if (!oyun || oyun.bitti) return;
    // Önce yanlış kutular (çözümle uyuşmayan ve ipucunu bozan), sonra boşlar; seçili kutu öncelikli.
    var aday = [];
    oyun.deger.forEach(function (v, j) { if (!oyun.verilen[j] && v !== oyun.cozum[j]) aday.push(j); });
    if (!aday.length) return;
    var j = aday.indexOf(oyun.secili) >= 0 ? oyun.secili : rastgele(aday);
    oyun.deger[j] = oyun.cozum[j];
    oyun.verilen[j] = true;
    oyun.ipucu++;
    var sonraki = aday.filter(function (x) { return x !== j; });
    oyun.secili = sonraki.length ? sonraki[0] : -1;
    ciz();
  }

  function sayacGoster() {
    var k = kayitOku().ekok || {};
    var t = (k.kolay || 0) + (k.orta || 0) + (k.zor || 0);
    sayacEl.textContent = t ? "🧩 Çözdüğün bulmaca: " + t + " (Kolay " + (k.kolay || 0) + " · Orta " + (k.orta || 0) + " · Zor " + (k.zor || 0) + ")" : "";
  }

  // Olaylar
  tahtaEl.addEventListener("click", function (e) {
    var b = e.target.closest(".ekok-hucre");
    if (!b || !oyun || oyun.bitti) return;
    oyun.secili = +b.getAttribute("data-j");
    ciz();
  });
  paletEl.addEventListener("click", function (e) {
    var b = e.target.closest(".ekok-sayi");
    if (b) yaz(+b.getAttribute("data-v"));
  });
  kok.addEventListener("click", function (e) {
    var sv = e.target.closest("[data-ekok-seviye]");
    if (sv) basla(sv.getAttribute("data-ekok-seviye"));
    if (e.target.closest("[data-ekok-yeni]")) basla(oyun ? oyun.sv : "kolay");
    if (e.target.closest("[data-ekok-ipucu]")) ipucuVer();
    if (e.target.closest("[data-ekok-temizle]") && oyun && !oyun.bitti) {
      oyun.deger = oyun.deger.map(function (v, j) { return oyun.verilen[j] ? v : 0; });
      ciz();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!oyun || oyun.bitti || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    var n = oyun.n, j = oyun.secili;
    var yon = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key];
    if (yon !== undefined) {
      e.preventDefault();
      var y = j < 0 ? 0 : j + yon;
      if (y >= 0 && y < n * n && !(Math.abs(yon) === 1 && Math.floor(y / n) !== Math.floor(j / n))) { oyun.secili = y; ciz(); }
      return;
    }
    if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); yaz(0); return; }
    if (/^[0-9]$/.test(e.key) && j >= 0) {
      var d = +e.key, havuz = [1].concat(SEVIYELER[oyun.sv].havuz);
      // "1" ardından "0" ya da "2" → 10 / 12
      if (sonYazma.i === j && Date.now() - sonYazma.t < 900 && oyun.deger[j] === 1 && havuz.indexOf(10 + d) >= 0) d = 10 + d;
      if (havuz.indexOf(d) >= 0) { yaz(d); sonYazma = { i: j, t: Date.now() }; }
    }
  });

  basla("kolay");
})();
