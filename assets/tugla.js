// 🧱 Tuğla Duvarı: işçi problemleri p (tuğla) yöntemiyle. 1/x yok.
// Akış: duvar kaç p (sürelerin EKOK'u ⭐) → her işçi saatte kaç p → … → kaç saat. Sonra duvar saat saat örülür.
// Kayıt sadece cihazda: localStorage → kk-bulmaca-v1 → tugla: { kolay, orta, zor }, tuglaYildiz: n.
(function () {
  "use strict";
  var KAYIT = "kk-bulmaca-v1";
  var kok = document.getElementById("tugla-oyun");
  if (!kok) return;
  var el = function (id) { return document.getElementById(id); };
  var problemEl = el("tugla-problem"), defterEl = el("tugla-defter"), adimEl = el("tugla-adim");
  var duvarEl = el("tugla-duvar"), bilgiEl = el("tugla-bilgi"), sonEl = el("tugla-son"), sayacEl = el("tugla-sayac");

  var ADLAR = ["Ali", "Ayşe", "Cem", "Elif", "Mert", "Zeynep", "Ece", "Emre", "Deniz", "Selin"];
  var KESIR_PAY = { 1: "birini", 2: "ikisini", 3: "üçünü", 4: "dördünü" };
  var KESIR_PAYDA = { 3: "üçte", 4: "dörtte", 5: "beşte", 6: "altıda" };

  function ebob(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function ekok(a, b) { return a / ebob(a, b) * b; }
  function ekokL(l) { return l.reduce(ekok); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }
  function karistir(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function kayitOku() { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } }
  function kayitYaz(k) { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }
  function kesirAd(a, b) { return b === 2 ? "yarısını" : KESIR_PAYDA[b] + " " + KESIR_PAY[a]; }

  // Birlikte çalışınca tam saat çıkan süre çiftleri ve üçlüleri (EKOK ≤ 36).
  var CIFTLER = [], UCLULER = [];
  (function () {
    for (var a = 2; a <= 30; a++) for (var b = a + 1; b <= 60; b++) {
      var L = ekok(a, b);
      if (L <= 36 && L % (L / a + L / b) === 0) CIFTLER.push([a, b]);
    }
    for (var x = 2; x <= 20; x++) for (var y = x + 1; y <= 30; y++) for (var z = y + 1; z <= 60; z++) {
      var M = ekokL([x, y, z]);
      if (M <= 36 && M % (M / x + M / y + M / z) === 0) UCLULER.push([x, y, z]);
    }
  })();

  function isciler(sureler) {
    var adlar = karistir(ADLAR.slice());
    return sureler.map(function (T, i) { return { ad: adlar[i], T: T }; });
  }
  function hiz(W, i) { return W / i.T; }

  // Her senaryo: metin, sureler (EKOK için), adimlar(W) → [{s, c, birim, a}], fazlar(W) → [{saat, isci: [i]}], hedef(W)
  var SENARYO = {
    kesir: function () {
      var T = rs([4, 6, 8, 9, 10, 12, 15, 16, 18, 20]);
      var bl = [2, 3, 4, 5, 6].filter(function (b) { return T % b === 0 && b < T; });
      var b = rs(bl), al = [];
      for (var x = 1; x < b; x++) if (ebob(x, b) === 1 && KESIR_PAY[x]) al.push(x);
      var a = rs(al), I = isciler([T]), A = I[0], ad = kesirAd(a, b);
      return {
        isci: I, sureler: [T],
        metin: A.ad + " bir duvarı tek başına <b>" + T + " saatte</b> örüyor. Duvarın <b>" + ad + "</b> kaç saatte örer?",
        adimlar: function (W) {
          return [
            { s: A.ad + " saatte kaç p örer?", c: W / T, birim: "p", a: W + "p ÷ " + T + " saat = " + W / T + "p" },
            { s: "Duvarın " + ad + " kaç p eder?", c: W * a / b, birim: "p", a: W + "p ÷ " + b + (a > 1 ? " × " + a : "") + " = " + W * a / b + "p" },
            { s: "Bunu kaç saatte örer?", c: T * a / b, birim: "saat", a: W * a / b + "p ÷ " + W / T + "p = " + T * a / b + " saat" }
          ];
        },
        fazlar: function () { return [{ saat: T * a / b, isci: [0] }]; }
      };
    },
    kalan: function () {
      var T = rs([4, 5, 6, 8, 9, 10, 12]), h = 1 + Math.floor(Math.random() * (T - 2)), I = isciler([T]), A = I[0];
      return {
        isci: I, sureler: [T],
        metin: A.ad + " bir duvarı tek başına <b>" + T + " saatte</b> örüyor. <b>" + h + " saat</b> çalıştı. Kalan duvarı kaç saatte bitirir?",
        adimlar: function (W) {
          var r = W / T;
          return [
            { s: A.ad + " saatte kaç p örer?", c: r, birim: "p", a: W + "p ÷ " + T + " = " + r + "p" },
            { s: h + " saatte kaç p ördü?", c: h * r, birim: "p", a: h + " × " + r + "p = " + h * r + "p" },
            { s: "Kaç p kaldı?", c: W - h * r, birim: "p", a: W + "p − " + h * r + "p = " + (W - h * r) + "p" },
            { s: "Kalanı kaç saatte bitirir?", c: T - h, birim: "saat", a: (W - h * r) + "p ÷ " + r + "p = " + (T - h) + " saat" }
          ];
        },
        fazlar: function () { return [{ saat: h, isci: [0], soluk: true }, { saat: T - h, isci: [0] }]; }
      };
    },
    birlikte: function () {
      var p = karistir(rs(CIFTLER).slice()), I = isciler(p), A = I[0], B = I[1], L = ekokL(p);
      var t = L / (L / p[0] + L / p[1]);
      return {
        isci: I, sureler: p,
        metin: A.ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + B.ad + " <b>" + p[1] + " saatte</b> örüyor. İkisi birlikte duvarı kaç saatte örer?",
        adimlar: function (W) {
          var a = W / p[0], b = W / p[1];
          return [
            { s: A.ad + " saatte kaç p örer?", c: a, birim: "p", a: W + "p ÷ " + p[0] + " = " + a + "p" },
            { s: B.ad + " saatte kaç p örer?", c: b, birim: "p", a: W + "p ÷ " + p[1] + " = " + b + "p" },
            { s: "İkisi birlikte saatte kaç p örer?", c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
            { s: "Duvar kaç saatte biter?", c: t, birim: "saat", a: W + "p ÷ " + (a + b) + "p = " + t + " saat" }
          ];
        },
        fazlar: function () { return [{ saat: t, isci: [0, 1] }]; }
      };
    },
    biri: function () {
      // A tek başına a saatte; A ve B birlikte t saatte; B tek başına kaç saatte?
      var p = karistir(rs(CIFTLER).slice()), L = ekokL(p), t = L / (L / p[0] + L / p[1]);
      var I = isciler(p), A = I[0], B = I[1], s = [p[0], t];
      return {
        isci: I, sureler: s,
        metin: A.ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b> örüyor. " + A.ad + " ile " + B.ad + " birlikte aynı duvarı <b>" + t + " saatte</b> örüyor. " + B.ad + " tek başına kaç saatte örer?",
        adimlar: function (W) {
          var a = W / p[0], ab = W / t;
          return [
            { s: A.ad + " saatte kaç p örer?", c: a, birim: "p", a: W + "p ÷ " + p[0] + " = " + a + "p" },
            { s: "İkisi birlikte saatte kaç p örer?", c: ab, birim: "p", a: W + "p ÷ " + t + " = " + ab + "p" },
            { s: B.ad + " saatte kaç p örer?", c: ab - a, birim: "p", a: ab + "p − " + a + "p = " + (ab - a) + "p" },
            { s: B.ad + " tek başına kaç saatte örer?", c: p[1], birim: "saat", a: W + "p ÷ " + (ab - a) + "p = " + p[1] + " saat" }
          ];
        },
        fazlar: function () { return [{ saat: p[1], isci: [1] }]; }
      };
    },
    katilir: function () {
      for (var d = 0; d < 100; d++) {
        var p = karistir(rs(CIFTLER).slice()), L = ekokL(p), ra = L / p[0], rb = L / p[1], hl = [];
        for (var h = 1; h < p[0]; h++) { var k = L - h * ra; if (k > 0 && k % (ra + rb) === 0) hl.push(h); }
        if (!hl.length) continue;
        var h2 = rs(hl), t = (L - h2 * ra) / (ra + rb), I = isciler(p), A = I[0], B = I[1];
        return (function (h, t) {
          return {
            isci: I, sureler: p,
            metin: A.ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + B.ad + " <b>" + p[1] + " saatte</b> örüyor. " + A.ad + " <b>" + h + " saat</b> tek başına çalışıyor, sonra " + B.ad + " de katılıyor. Kalan duvarı birlikte kaç saatte bitirirler?",
            adimlar: function (W) {
              var a = W / p[0], b = W / p[1];
              return [
                { s: A.ad + " saatte kaç p örer?", c: a, birim: "p", a: W + "p ÷ " + p[0] + " = " + a + "p" },
                { s: B.ad + " saatte kaç p örer?", c: b, birim: "p", a: W + "p ÷ " + p[1] + " = " + b + "p" },
                { s: A.ad + " " + h + " saatte kaç p ördü?", c: h * a, birim: "p", a: h + " × " + a + "p = " + h * a + "p" },
                { s: "Kaç p kaldı?", c: W - h * a, birim: "p", a: W + "p − " + h * a + "p = " + (W - h * a) + "p" },
                { s: "İkisi birlikte saatte kaç p örer?", c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
                { s: "Kalanı kaç saatte bitirirler?", c: t, birim: "saat", a: (W - h * a) + "p ÷ " + (a + b) + "p = " + t + " saat" }
              ];
            },
            fazlar: function () { return [{ saat: h, isci: [0], soluk: true }, { saat: t, isci: [0, 1] }]; }
          };
        })(h2, t);
      }
      return SENARYO.birlikte();
    },
    ayrilir: function () {
      for (var d = 0; d < 100; d++) {
        var p = karistir(rs(CIFTLER).slice()), L = ekokL(p), ra = L / p[0], rb = L / p[1], hl = [];
        for (var h = 1; h * (ra + rb) < L; h++) { var k = L - h * (ra + rb); if (k % ra === 0) hl.push(h); }
        if (!hl.length) continue;
        var h2 = rs(hl), t = (L - h2 * (ra + rb)) / ra, I = isciler(p), A = I[0], B = I[1];
        return (function (h, t) {
          return {
            isci: I, sureler: p,
            metin: A.ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + B.ad + " <b>" + p[1] + " saatte</b> örüyor. İkisi birlikte başlıyor; <b>" + h + " saat</b> sonra " + B.ad + " ayrılıyor. Kalan duvarı " + A.ad + " kaç saatte bitirir?",
            adimlar: function (W) {
              var a = W / p[0], b = W / p[1];
              return [
                { s: A.ad + " saatte kaç p örer?", c: a, birim: "p", a: W + "p ÷ " + p[0] + " = " + a + "p" },
                { s: B.ad + " saatte kaç p örer?", c: b, birim: "p", a: W + "p ÷ " + p[1] + " = " + b + "p" },
                { s: "İkisi birlikte saatte kaç p örer?", c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
                { s: h + " saatte birlikte kaç p ördüler?", c: h * (a + b), birim: "p", a: h + " × " + (a + b) + "p = " + h * (a + b) + "p" },
                { s: "Kaç p kaldı?", c: W - h * (a + b), birim: "p", a: W + "p − " + h * (a + b) + "p = " + (W - h * (a + b)) + "p" },
                { s: A.ad + " kalanı kaç saatte bitirir?", c: t, birim: "saat", a: (W - h * (a + b)) + "p ÷ " + a + "p = " + t + " saat" }
              ];
            },
            fazlar: function () { return [{ saat: h, isci: [0, 1], soluk: true }, { saat: t, isci: [0] }]; }
          };
        })(h2, t);
      }
      return SENARYO.birlikte();
    },
    uclu: function () {
      var p = karistir(rs(UCLULER).slice()), L = ekokL(p), I = isciler(p);
      var t = L / (L / p[0] + L / p[1] + L / p[2]);
      return {
        isci: I, sureler: p,
        metin: I[0].ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + I[1].ad + " <b>" + p[1] + " saatte</b>, " + I[2].ad + " <b>" + p[2] + " saatte</b> örüyor. Üçü birlikte duvarı kaç saatte örer?",
        adimlar: function (W) {
          var r = p.map(function (T) { return W / T; }), top = r[0] + r[1] + r[2];
          return I.map(function (x, i) {
            return { s: x.ad + " saatte kaç p örer?", c: r[i], birim: "p", a: W + "p ÷ " + p[i] + " = " + r[i] + "p" };
          }).concat([
            { s: "Üçü birlikte saatte kaç p örer?", c: top, birim: "p", a: r.join("p + ") + "p = " + top + "p" },
            { s: "Duvar kaç saatte biter?", c: t, birim: "saat", a: W + "p ÷ " + top + "p = " + t + " saat" }
          ]);
        },
        fazlar: function () { return [{ saat: t, isci: [0, 1, 2] }]; }
      };
    }
  };
  var SEVIYE = {
    kolay: { ad: "Kolay", tur: ["kesir", "kalan"] },
    orta: { ad: "Orta", tur: ["birlikte", "birlikte", "biri"] },
    zor: { ad: "Zor", tur: ["katilir", "ayrilir", "uclu"] }
  };

  var oyun = null, animZ = null;

  function basla(sv) {
    clearInterval(animZ);
    var P = SENARYO[rs(SEVIYE[sv].tur)]();
    oyun = { sv: sv, P: P, L: ekokL(P.sureler), W: 0, adim: -1, adimlar: [], hata: 0, gosterildi: 0, yildiz: false, bitti: false };
    document.querySelectorAll("[data-tugla-seviye]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-tugla-seviye") === sv ? "true" : "false");
    });
    problemEl.innerHTML = P.metin;
    defterEl.innerHTML = "";
    sonEl.hidden = true;
    bilgiEl.innerHTML = "";
    duvarEl.innerHTML = "";
    duvarEl.hidden = true;
    duvarSor();
  }

  function sureYazi() { return oyun.P.sureler.join(" ve "); }

  function duvarSor() {
    var L = oyun.L, s = oyun.P.sureler;
    var secenek = [L];
    if (2 * L <= 120) secenek.push(2 * L);
    var adaylar = [s.reduce(function (a, b) { return a + b; }), L + s[0], L - 1, L + 2, Math.round(L * 1.5)];
    for (var i = 0; i < adaylar.length; i++) {
      var d = adaylar[i];
      if (d > 1 && secenek.indexOf(d) < 0 && s.some(function (T) { return d % T; })) { secenek.push(d); break; }
    }
    karistir(secenek);
    adimEl.innerHTML = '<p class="tugla-soru"><b>1.</b> Duvar kaç tuğla (p) olsun? <small>Süre' + (s.length > 1 ? "lerin (" + sureYazi() + ") hepsine" : "ye (" + s[0] + ")") + ' tam bölünsün.</small></p>' +
      '<div class="tugla-secenek">' + secenek.map(function (v) {
        return '<button type="button" class="btn" data-tugla-w="' + v + '">' + v + "p</button>";
      }).join("") + '</div><p class="tugla-uyari" id="tugla-uyari" aria-live="polite"></p>';
  }

  function duvarSec(W) {
    var s = oyun.P.sureler, uy = el("tugla-uyari");
    var bolmeyen = s.filter(function (T) { return W % T; });
    if (bolmeyen.length) {
      uy.textContent = W + "p, " + bolmeyen[0] + " saate tam bölünmüyor: saatte tam sayı tuğla çıkmaz. Başka bir sayı seç.";
      oyun.hata++;
      return;
    }
    oyun.W = W;
    oyun.yildiz = W === oyun.L;
    defterSatir("Duvar <b>" + W + "p</b>" + (oyun.yildiz ? " ⭐ <small>(" + (s.length > 1 ? sureYazi() + " sayılarının EKOK'u" : "süreye eşit") + ")</small>" : " <small>(olur; en küçüğü " + oyun.L + "p olurdu)</small>"));
    oyun.adimlar = oyun.P.adimlar(W);
    oyun.adim = 0;
    duvarCiz(0, []);
    duvarEl.hidden = false;
    adimSor();
  }

  function defterSatir(h, gosterildi) {
    var li = document.createElement("li");
    li.innerHTML = (gosterildi ? "👀 " : "✓ ") + h;
    if (gosterildi) li.className = "gosterildi";
    defterEl.appendChild(li);
  }

  function adimSor() {
    var a = oyun.adimlar[oyun.adim];
    oyun.hata = 0;
    adimEl.innerHTML = '<p class="tugla-soru"><b>' + (oyun.adim + 2) + ".</b> " + a.s + "</p>" +
      '<form class="tugla-form" id="tugla-form"><input id="tugla-girdi" type="number" inputmode="numeric" min="0" step="1" aria-label="Cevap" autocomplete="off"> <span>' + a.birim +
      '</span> <button type="submit" class="btn primary">Kontrol et</button></form><p class="tugla-uyari" id="tugla-uyari" aria-live="polite"></p>';
    var g = el("tugla-girdi");
    if (window.matchMedia("(hover: hover)").matches) g.focus();
  }

  function cevapla() {
    var a = oyun.adimlar[oyun.adim], g = el("tugla-girdi"), uy = el("tugla-uyari");
    if (g.value === "") return;
    if (+g.value === a.c) {
      defterSatir(a.s.replace(/\?$/, "") + ": <b>" + a.a + "</b>");
      ilerle();
    } else {
      oyun.hata++;
      g.classList.add("yanlis");
      setTimeout(function () { g.classList.remove("yanlis"); }, 500);
      if (oyun.hata < 2) {
        uy.textContent = "Olmadı, bir daha dene.";
        g.select();
      } else {
        oyun.gosterildi++;
        defterSatir(a.s.replace(/\?$/, "") + ": <b>" + a.a + "</b>", true);
        ilerle();
      }
    }
  }

  function ilerle() {
    oyun.adim++;
    if (oyun.adim < oyun.adimlar.length) { adimSor(); return; }
    adimEl.innerHTML = "";
    canlandir();
  }

  // Duvar: W tuğla; dolu[i] = işçi no (ya da -1), soluk: önceki aşama
  function duvarCiz(n, dolu) {
    var W = oyun.W, h = "";
    var sutun = W <= 12 ? W : W <= 36 ? 12 : W <= 72 ? 18 : 24;
    duvarEl.style.setProperty("--sutun", sutun);
    for (var i = 0; i < W; i++) {
      var d = dolu[i];
      h += '<span class="tugla' + (d ? " i" + d.i + (d.soluk ? " soluk" : "") : "") + '"></span>';
    }
    duvarEl.innerHTML = h;
    var isci = oyun.P.isci;
    bilgiEl.innerHTML = isci.map(function (x, i) { return '<span><i class="tugla i' + i + '"></i> ' + x.ad + "</span>"; }).join("") +
      (n ? '<span class="tugla-saat">⏱ ' + n + " saat</span>" : "");
  }

  function canlandir() {
    var P = oyun.P, W = oyun.W, fazlar = P.fazlar(W), dolu = [], sira = 0, saat = 0, adimlar = [], fazSaat = [];
    fazlar.forEach(function (f) { for (var s = 0; s < f.saat; s++) adimlar.push(f); });
    var azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function birSaat() {
      var f = adimlar[saat];
      f.isci.forEach(function (i) {
        var r = W / P.isci[i].T;
        for (var k = 0; k < r && sira < W; k++) dolu[sira++] = { i: i, soluk: !!f.soluk };
      });
      saat++;
      var fi = fazlar.indexOf(f);
      fazSaat[fi] = (fazSaat[fi] || 0) + 1;
      duvarCiz(fazSaat.join(" + "), dolu);
    }
    if (azalt) { while (saat < adimlar.length) birSaat(); bitir(saat); return; }
    animZ = setInterval(function () {
      if (saat >= adimlar.length) { clearInterval(animZ); bitir(saat); return; }
      birSaat();
    }, Math.max(250, Math.min(700, 4200 / adimlar.length)));
  }

  function bitir() {
    oyun.bitti = true;
    var k = kayitOku();
    k.tugla = k.tugla || {};
    if (!oyun.gosterildi) {
      k.tugla[oyun.sv] = (k.tugla[oyun.sv] || 0) + 1;
      if (oyun.yildiz) k.tuglaYildiz = (k.tuglaYildiz || 0) + 1;
    }
    kayitYaz(k);
    var son = oyun.adimlar[oyun.adimlar.length - 1];
    sonEl.innerHTML = "<span>" + (oyun.gosterildi
      ? "Cevap: <b>" + son.c + " saat</b>. " + oyun.gosterildi + " adımı birlikte gördük; yeni bir problemle tekrar dene. "
      : "🎉 <b>Doğru: " + son.c + " saat!</b>" + (oyun.yildiz ? " ⭐ EKOK'u seçtin." : "")) + "</span>";
    sonEl.hidden = false;
    sayacGoster();
    if (!oyun.gosterildi && window.KK_SAY) window.KK_SAY("olay/bulmaca/tugla-" + oyun.sv, "Tuğla Duvarı çözüldü: " + SEVIYE[oyun.sv].ad);
  }

  function sayacGoster() {
    var k = kayitOku(), t = k.tugla || {}, top = (t.kolay || 0) + (t.orta || 0) + (t.zor || 0);
    sayacEl.textContent = top ? "🧱 Çözdüğün problem: " + top + " (Kolay " + (t.kolay || 0) + " · Orta " + (t.orta || 0) + " · Zor " + (t.zor || 0) + ")" +
      (k.tuglaYildiz ? " · ⭐ " + k.tuglaYildiz : "") : "";
  }

  kok.addEventListener("click", function (e) {
    var sv = e.target.closest("[data-tugla-seviye]");
    if (sv) basla(sv.getAttribute("data-tugla-seviye"));
    var w = e.target.closest("[data-tugla-w]");
    if (w && oyun && !oyun.W) duvarSec(+w.getAttribute("data-tugla-w"));
    if (e.target.closest("[data-tugla-yeni]")) basla(oyun ? oyun.sv : "kolay");
  });
  kok.addEventListener("submit", function (e) {
    if (e.target.id === "tugla-form") { e.preventDefault(); cevapla(); }
  });

  sayacGoster();
  basla("kolay");
})();
