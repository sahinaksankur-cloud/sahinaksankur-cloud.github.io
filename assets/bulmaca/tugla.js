// 🧱 Tuğla Duvarı (tugla), 💧 Havuz (havuz), 🚗 Yol (yol): p yöntemi, 1/x yok.
// Akış: iş kaç p (sürelerin EKOK'u ⭐) → her işçi/musluk/araç saatte kaç p → … → kaç saat. Sonra iş saat saat görünür.
(function () {
  "use strict";
  var ebob = KB.ebob, ekok = KB.ekok;
  function ekokL(l) { return l.reduce(ekok); }
  var KESIR_PAY = { 1: "birini", 2: "ikisini", 3: "üçünü", 4: "dördünü" };
  var KESIR_PAYDA = { 3: "üçte", 4: "dörtte", 5: "beşte", 6: "altıda" };
  var KESIR_YALIN = { 1: "biri", 2: "ikisi", 3: "üçü", 4: "dördü" };
  function kesirAd(a, b) { return b === 2 ? "yarısını" : KESIR_PAYDA[b] + " " + KESIR_PAY[a]; }
  function yonelme(ad) {
    var son = (ad.match(/[aeıioöuü](?=[^aeıioöuü]*$)/) || ["e"])[0], kalin = "aıou".indexOf(son) >= 0, unlu = /[aeıioöuü]$/.test(ad);
    return ad + "'" + (unlu ? "y" : "") + (kalin ? "a" : "e");
  }
  function kesirYalin(a, b) { return b === 2 ? "yarısı" : KESIR_PAYDA[b] + " " + KESIR_YALIN[a]; }

  // Süre çiftleri ve üçlüleri (EKOK ≤ 36): birlikte, net (dolduran − boşaltan), iki dolduran + bir boşaltan
  var CIFT = [], NET = [], UCLU = [], UCLU_B = [];
  (function () {
    for (var a = 2; a <= 30; a++) for (var b = a + 1; b <= 36; b++) {
      var L = ekok(a, b);
      if (L > 36) continue;
      if (L % (L / a + L / b) === 0) CIFT.push([a, b]);
      if (L % (L / a - L / b) === 0) NET.push([a, b]);
    }
    for (var x = 2; x <= 20; x++) for (var y = x + 1; y <= 30; y++) for (var z = y + 1; z <= 36; z++) {
      var M = ekokL([x, y, z]);
      if (M <= 36 && M % (M / x + M / y + M / z) === 0) UCLU.push([x, y, z]);
    }
    for (var x2 = 2; x2 <= 12; x2++) for (var y2 = x2; y2 <= 18; y2++) for (var z2 = 2; z2 <= 36; z2++) {
      var N = ekokL([x2, y2, z2]), net = N / x2 + N / y2 - N / z2;
      if (N <= 36 && z2 !== x2 && z2 !== y2 && net > 0 && N % net === 0 && N / net > 1) UCLU_B.push([x2, y2, z2]);
    }
  })();

  var INSAN = ["Ali", "Ayşe", "Cem", "Elif", "Mert", "Zeynep", "Ece", "Emre", "Deniz", "Selin"];
  var TEMA = {
    tugla: {
      Nesne: "Duvar", wSoru: "Duvar kaç tuğla (p) olsun?",
      tek: function (ad, T) { return ad + " bir duvarı tek başına <b>" + T + " saatte</b> örüyor."; },
      hiz: function (ad) { return ad + " saatte kaç p örer?"; },
      kesirSoru: function (ad, k) { return "Duvarın <b>" + k + "</b> kaç saatte örer?"; },
      kesirP: function (k) { return "Duvarın " + k + " kaç p eder?"; },
      sonSure: "Bunu kaç saatte örer?",
      calisti: function (h) { return "<b>" + h + " saat</b> çalıştı. Kalan duvarı kaç saatte bitirir?"; },
      yapti: function (h, ad) { return (ad ? ad + " " : "") + h + " saatte kaç p ördü?"; },
      yaptilar: function (h) { return h + " saatte birlikte kaç p ördüler?"; },
      kalanSure: "Kalanı kaç saatte bitirir?",
      birlikteHiz: "İkisi birlikte saatte kaç p örer?",
      biter: "Duvar kaç saatte biter?",
      gorsel: "yigin"
    },
    havuz: {
      Nesne: "Havuz", wSoru: "Havuz kaç p su alsın?",
      tek: function (ad, T) { return ad + " boş bir havuzu tek başına <b>" + T + " saatte</b> dolduruyor."; },
      hiz: function (ad, eksi) { return ad + " saatte kaç p " + (eksi ? "boşaltır?" : "doldurur?"); },
      kesirSoru: function (ad, k) { return "Havuzun <b>" + k + "</b> kaç saatte doldurur?"; },
      kesirP: function (k) { return "Havuzun " + k + " kaç p eder?"; },
      sonSure: "Bunu kaç saatte doldurur?",
      calisti: function (h) { return "Musluk <b>" + h + " saat</b> açık kaldı. Havuzun dolması için kaç saat daha açık kalmalı?"; },
      yapti: function (h, ad) { return (ad ? ad + " " : "") + h + " saatte kaç p doldurdu?"; },
      yaptilar: function (h) { return h + " saatte birlikte kaç p doldurdular?"; },
      kalanSure: "Kalanı kaç saatte doldurur?",
      birlikteHiz: "İki musluk birlikte saatte kaç p doldurur?",
      biter: "Havuz kaç saatte dolar?",
      gorsel: "yigin"
    },
    yol: {
      Nesne: "Yol", wSoru: "Yol kaç parça (p) olsun?",
      tek: function (ad, T) { return ad + " bir yolun tamamını <b>" + T + " saatte</b> gidiyor."; },
      hiz: function (ad) { return ad + " saatte kaç p gider?"; },
      kesirSoru: function (ad, k) { return "Yolun <b>" + k + "</b> kaç saatte gider?"; },
      kesirP: function (k) { return "Yolun " + k + " kaç p eder?"; },
      sonSure: "Bunu kaç saatte gider?",
      calisti: function (h) { return "<b>" + h + " saat</b> gitti. Kalan yolu kaç saatte gider?"; },
      yapti: function (h, ad) { return (ad ? ad + " " : "") + h + " saatte kaç p gitti?"; },
      yaptilar: function (h) { return h + " saatte birlikte kaç p yol aldılar?"; },
      kalanSure: "Kalan yolu kaç saatte gider?",
      birlikteHiz: "İkisi birlikte saatte kaç p yaklaşır?",
      biter: "Kaç saat sonra karşılaşırlar?",
      gorsel: "serit"
    }
  };

  function oyun(temaAd) {
    var TM = TEMA[temaAd];
    return {
      baslat: function (govde, c) {
        var rs = c.rs, karistir = c.karistir;
        function adlar(n) {
          if (temaAd === "havuz") return ["A musluğu", "B musluğu", "C musluğu"].slice(0, n);
          return karistir(INSAN.slice()).slice(0, n);
        }
        function kisi(sureler, eksi) {
          var a = adlar(sureler.length);
          return sureler.map(function (T, i) { return { ad: a[i], T: T, eksi: !!(eksi && eksi[i]) }; });
        }
        function hizAdim(W, I, i) { return { s: TM.hiz(I.ad, I.eksi), c: W / I.T, birim: "p", a: W + "p ÷ " + I.T + " = " + W / I.T + "p" }; }

        // ---- Senaryolar ----
        var S = {
          kesir: function () {
            var T = rs([4, 6, 8, 9, 10, 12, 15, 16, 18, 20]);
            var b = rs([2, 3, 4, 5, 6].filter(function (x) { return T % x === 0 && x < T; })), al = [];
            for (var x = 1; x < b; x++) if (ebob(x, b) === 1 && KESIR_PAY[x]) al.push(x);
            var a = rs(al), I = kisi([T]), k = kesirAd(a, b);
            return {
              isci: I, sureler: [T], metin: TM.tek(I[0].ad, T) + " " + TM.kesirSoru(I[0].ad, k),
              adimlar: function (W) {
                return [hizAdim(W, I[0]),
                  { s: TM.kesirP(k), c: W * a / b, birim: "p", a: W + "p ÷ " + b + (a > 1 ? " × " + a : "") + " = " + W * a / b + "p" },
                  { s: TM.sonSure, c: T * a / b, birim: "saat", a: W * a / b + "p ÷ " + W / T + "p = " + T * a / b + " saat" }];
              },
              fazlar: function () { return [{ saat: T * a / b, isci: [0] }]; }
            };
          },
          kalan: function () {
            var T = rs([4, 5, 6, 8, 9, 10, 12]), h = c.tam(1, T - 2), I = kisi([T]);
            return {
              isci: I, sureler: [T], metin: TM.tek(I[0].ad, T) + " " + TM.calisti(h),
              adimlar: function (W) {
                var r = W / T;
                return [hizAdim(W, I[0]),
                  { s: TM.yapti(h), c: h * r, birim: "p", a: h + " × " + r + "p = " + h * r + "p" },
                  { s: "Kaç p kaldı?", c: W - h * r, birim: "p", a: W + "p − " + h * r + "p = " + (W - h * r) + "p" },
                  { s: TM.kalanSure, c: T - h, birim: "saat", a: (W - h * r) + "p ÷ " + r + "p = " + (T - h) + " saat" }];
              },
              fazlar: function () { return [{ saat: h, isci: [0], soluk: true }, { saat: T - h, isci: [0] }]; }
            };
          },
          birlikte: function () {
            var p = karistir(rs(CIFT).slice()), I = kisi(p), L = ekokL(p), t = L / (L / p[0] + L / p[1]);
            var metin = temaAd === "havuz"
              ? I[0].ad + " boş bir havuzu <b>" + p[0] + " saatte</b>, " + I[1].ad + " <b>" + p[1] + " saatte</b> dolduruyor. İki musluk birlikte açılırsa havuz kaç saatte dolar?"
              : I[0].ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + I[1].ad + " <b>" + p[1] + " saatte</b> örüyor. İkisi birlikte duvarı kaç saatte örer?";
            return {
              isci: I, sureler: p, metin: metin,
              adimlar: function (W) {
                var a = W / p[0], b = W / p[1];
                return [hizAdim(W, I[0]), hizAdim(W, I[1]),
                  { s: TM.birlikteHiz, c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
                  { s: TM.biter, c: t, birim: "saat", a: W + "p ÷ " + (a + b) + "p = " + t + " saat" }];
              },
              fazlar: function () { return [{ saat: t, isci: [0, 1] }]; }
            };
          },
          biri: function () {
            var p = karistir(rs(CIFT).slice()), L = ekokL(p), t = L / (L / p[0] + L / p[1]), I = kisi(p);
            var A = I[0].ad, B = I[1].ad, metin;
            if (temaAd === "havuz") metin = A + " boş bir havuzu tek başına <b>" + p[0] + " saatte</b> dolduruyor. İki musluk birlikte aynı havuzu <b>" + t + " saatte</b> dolduruyor. " + B + " tek başına kaç saatte doldurur?";
            else if (temaAd === "yol") metin = A + " ile " + B + " aradaki yolun iki ucundan aynı anda birbirlerine doğru çıkıyor ve <b>" + t + " saat</b> sonra karşılaşıyorlar. " + A + " yolun tamamını <b>" + p[0] + " saatte</b> gidiyor. " + B + " yolun tamamını kaç saatte gider?";
            else metin = A + " bir duvarı tek başına <b>" + p[0] + " saatte</b> örüyor. " + A + " ile " + B + " birlikte aynı duvarı <b>" + t + " saatte</b> örüyor. " + B + " tek başına kaç saatte örer?";
            return {
              isci: I, sureler: [p[0], t], metin: metin, gorsel: temaAd === "yol" ? "karsi" : undefined,
              adimlar: function (W) {
                var a = W / p[0], ab = W / t;
                return [hizAdim(W, I[0]),
                  { s: TM.birlikteHiz, c: ab, birim: "p", a: W + "p ÷ " + t + " = " + ab + "p" },
                  { s: TM.hiz(B), c: ab - a, birim: "p", a: ab + "p − " + a + "p = " + (ab - a) + "p" },
                  { s: B + " tek başına kaç saatte " + (temaAd === "havuz" ? "doldurur?" : temaAd === "yol" ? "gider?" : "örer?"), c: p[1], birim: "saat", a: W + "p ÷ " + (ab - a) + "p = " + p[1] + " saat" }];
              },
              fazlar: function () { return temaAd === "yol" ? [{ saat: t, isci: [0, 1] }] : [{ saat: p[1], isci: [1] }]; }
            };
          },
          katilir: function () {
            for (var d = 0; d < 200; d++) {
              var p = karistir(rs(CIFT).slice()), L = ekokL(p), ra = L / p[0], rb = L / p[1], hl = [];
              for (var h = 1; h < p[0]; h++) { var k = L - h * ra; if (k > 0 && k % (ra + rb) === 0) hl.push(h); }
              if (!hl.length) continue;
              var hh = rs(hl);
              return katilirKur(p, hh, (L - hh * ra) / (ra + rb));
            }
            return S.birlikte();
          },
          ayrilir: function () {
            for (var d = 0; d < 200; d++) {
              var p = karistir(rs(CIFT).slice()), L = ekokL(p), ra = L / p[0], rb = L / p[1], hl = [];
              for (var h = 1; h * (ra + rb) < L; h++) { if ((L - h * (ra + rb)) % ra === 0) hl.push(h); }
              if (!hl.length) continue;
              var hh = rs(hl), t = (L - hh * (ra + rb)) / ra, I = kisi(p), A = I[0].ad, B = I[1].ad;
              return (function (h, t) {
                return {
                  isci: I, sureler: p,
                  metin: A + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + B + " <b>" + p[1] + " saatte</b> örüyor. İkisi birlikte başlıyor; <b>" + h + " saat</b> sonra " + B + " ayrılıyor. Kalan duvarı " + A + " kaç saatte bitirir?",
                  adimlar: function (W) {
                    var a = W / p[0], b = W / p[1];
                    return [hizAdim(W, I[0]), hizAdim(W, I[1]),
                      { s: TM.birlikteHiz, c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
                      { s: TM.yaptilar(h), c: h * (a + b), birim: "p", a: h + " × " + (a + b) + "p = " + h * (a + b) + "p" },
                      { s: "Kaç p kaldı?", c: W - h * (a + b), birim: "p", a: W + "p − " + h * (a + b) + "p = " + (W - h * (a + b)) + "p" },
                      { s: A + " kalanı kaç saatte bitirir?", c: t, birim: "saat", a: (W - h * (a + b)) + "p ÷ " + a + "p = " + t + " saat" }];
                  },
                  fazlar: function () { return [{ saat: h, isci: [0, 1], soluk: true }, { saat: t, isci: [0] }]; }
                };
              })(hh, t);
            }
            return S.birlikte();
          },
          uclu: function () {
            var p = karistir(rs(UCLU).slice()), L = ekokL(p), I = kisi(p), t = L / (L / p[0] + L / p[1] + L / p[2]);
            return {
              isci: I, sureler: p,
              metin: I[0].ad + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + I[1].ad + " <b>" + p[1] + " saatte</b>, " + I[2].ad + " <b>" + p[2] + " saatte</b> örüyor. Üçü birlikte duvarı kaç saatte örer?",
              adimlar: function (W) {
                var r = p.map(function (T) { return W / T; }), top = r[0] + r[1] + r[2];
                return I.map(function (x, i) { return hizAdim(W, x, i); }).concat([
                  { s: "Üçü birlikte saatte kaç p örer?", c: top, birim: "p", a: r.join("p + ") + "p = " + top + "p" },
                  { s: TM.biter, c: t, birim: "saat", a: W + "p ÷ " + top + "p = " + t + " saat" }]);
              },
              fazlar: function () { return [{ saat: t, isci: [0, 1, 2] }]; }
            };
          },
          // ---- Havuza özel ----
          bosaltan: function () {
            var p = rs(NET), L = ekokL(p), I = kisi(p, [false, true]), t = L / (L / p[0] - L / p[1]);
            return {
              isci: I, sureler: p,
              metin: "A musluğu boş bir havuzu <b>" + p[0] + " saatte</b> dolduruyor; B musluğu dolu havuzu <b>" + p[1] + " saatte</b> boşaltıyor. Havuz boşken iki musluk birlikte açılırsa havuz kaç saatte dolar?",
              adimlar: function (W) {
                var a = W / p[0], b = W / p[1];
                return [hizAdim(W, I[0]), hizAdim(W, I[1]),
                  { s: "İkisi açıkken havuz saatte kaç p dolar?", c: a - b, birim: "p", a: a + "p − " + b + "p = " + (a - b) + "p" },
                  { s: TM.biter, c: t, birim: "saat", a: W + "p ÷ " + (a - b) + "p = " + t + " saat" }];
              },
              fazlar: function () { return [{ saat: t, isci: [0, 1] }]; }
            };
          },
          dolu: function () {
            for (var d = 0; d < 300; d++) {
              var p = karistir(rs(CIFT).slice()), b = rs([2, 3, 4]), a = c.tam(1, b - 1);
              if (ebob(a, b) !== 1) continue;
              var L = ekokL(p.concat([b])), r = L / p[0] + L / p[1], kalan = L - L * a / b;
              if (L > 36 || kalan % r) continue;
              return (function (p, a, b, t) {
                var I = kisi(p), ky = kesirYalin(a, b);
                return {
                  isci: I, sureler: p, bolenler: p.concat([b]), payda: b,
                  metin: "Bir havuzun <b>" + ky + "</b> dolu. A musluğu boş havuzu <b>" + p[0] + " saatte</b>, B musluğu <b>" + p[1] + " saatte</b> dolduruyor. İki musluk birlikte açılırsa havuzun kalanı kaç saatte dolar?",
                  adimlar: function (W) {
                    var ra = W / p[0], rb = W / p[1], dolu = W * a / b;
                    return [
                      { s: "Havuzun " + ky + " kaç p eder?", c: dolu, birim: "p", a: W + "p ÷ " + b + (a > 1 ? " × " + a : "") + " = " + dolu + "p" },
                      { s: "Kaç p boş?", c: W - dolu, birim: "p", a: W + "p − " + dolu + "p = " + (W - dolu) + "p" },
                      hizAdim(W, I[0]), hizAdim(W, I[1]),
                      { s: TM.birlikteHiz, c: ra + rb, birim: "p", a: ra + "p + " + rb + "p = " + (ra + rb) + "p" },
                      { s: "Kalanı kaç saatte doldururlar?", c: t, birim: "saat", a: (W - dolu) + "p ÷ " + (ra + rb) + "p = " + t + " saat" }];
                  },
                  fazlar: function () { return [{ saat: t, isci: [0, 1] }]; },
                  baslangic: function (W) { return W * a / b; }
                };
              })(p, a, b, kalan / r);
            }
            return S.birlikte();
          },
          ucluB: function () {
            var p = rs(UCLU_B), L = ekokL(p), I = kisi(p, [false, false, true]), net = L / p[0] + L / p[1] - L / p[2], t = L / net;
            return {
              isci: I, sureler: p,
              metin: "A musluğu boş bir havuzu <b>" + p[0] + " saatte</b>, B musluğu <b>" + p[1] + " saatte</b> dolduruyor; C musluğu dolu havuzu <b>" + p[2] + " saatte</b> boşaltıyor. Havuz boşken üç musluk birlikte açılırsa havuz kaç saatte dolar?",
              adimlar: function (W) {
                var a = W / p[0], b = W / p[1], e = W / p[2];
                return [hizAdim(W, I[0]), hizAdim(W, I[1]), hizAdim(W, I[2]),
                  { s: "Üçü açıkken havuz saatte kaç p dolar?", c: a + b - e, birim: "p", a: a + "p + " + b + "p − " + e + "p = " + (a + b - e) + "p" },
                  { s: TM.biter, c: t, birim: "saat", a: W + "p ÷ " + (a + b - e) + "p = " + t + " saat" }];
              },
              fazlar: function () { return [{ saat: t, isci: [0, 1, 2] }]; }
            };
          },
          // ---- Yola özel ----
          karsi: function () {
            var p = karistir(rs(CIFT).slice()), I = kisi(p), L = ekokL(p), t = L / (L / p[0] + L / p[1]);
            return {
              isci: I, sureler: p, gorsel: "karsi",
              metin: "İki kent arasındaki yolun tamamını " + I[0].ad + " <b>" + p[0] + " saatte</b>, " + I[1].ad + " <b>" + p[1] + " saatte</b> gidiyor. İkisi iki kentten aynı anda birbirlerine doğru yola çıkıyor. Kaç saat sonra karşılaşırlar?",
              adimlar: function (W) {
                var a = W / p[0], b = W / p[1];
                return [hizAdim(W, I[0]), hizAdim(W, I[1]),
                  { s: TM.birlikteHiz, c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
                  { s: TM.biter, c: t, birim: "saat", a: W + "p ÷ " + (a + b) + "p = " + t + " saat" }];
              },
              fazlar: function () { return [{ saat: t, isci: [0, 1] }]; }
            };
          },
          gec: function () {
            var P = S.katilir();
            if (!P.h) return S.karsi();
            var I = P.isci, p = P.sureler, h = P.h, t = P.t;
            P.gorsel = "karsi";
            P.metin = "İki kent arasındaki yolun tamamını " + I[0].ad + " <b>" + p[0] + " saatte</b>, " + I[1].ad + " <b>" + p[1] + " saatte</b> gidiyor. " + I[0].ad + " yola çıktıktan <b>" + h + " saat</b> sonra " + I[1].ad + " de öbür kentten ona doğru çıkıyor. " + I[1].ad + " yola çıktıktan kaç saat sonra karşılaşırlar?";
            return P;
          },
          yetis: function () {
            for (var d = 0; d < 300; d++) {
              var p = rs(CIFT), L = ekokL(p), ra = L / p[1], rb = L / p[0], hl = []; // ra yavaş, rb hızlı
              for (var h = 1; h < p[1]; h++) { var on = h * ra; if (on % (rb - ra) === 0 && (h + on / (rb - ra)) * ra <= L) hl.push(h); }
              if (!hl.length) continue;
              var hh = rs(hl), tt = hh * ra / (rb - ra);
              return (function (h, t) {
                var nm = adlar(2), I = [{ ad: nm[0], T: p[1] }, { ad: nm[1], T: p[0] }], A = nm[0], B = nm[1];
                return {
                  isci: I, sureler: [p[1], p[0]], gorsel: "serit",
                  metin: "Bir yolun tamamını " + A + " <b>" + p[1] + " saatte</b>, " + B + " <b>" + p[0] + " saatte</b> gidiyor. " + A + " yola çıktıktan <b>" + h + " saat</b> sonra " + B + " de aynı yerden, aynı yöne çıkıyor. " + B + " kaç saatte " + yonelme(A) + " yetişir?",
                  adimlar: function (W) {
                    var a = W / p[1], b = W / p[0];
                    return [hizAdim(W, I[0]), hizAdim(W, I[1]),
                      { s: B + " çıktığında " + A + " kaç p öndedir?", c: h * a, birim: "p", a: h + " × " + a + "p = " + h * a + "p" },
                      { s: B + " her saat kaç p yaklaşır?", c: b - a, birim: "p", a: b + "p − " + a + "p = " + (b - a) + "p" },
                      { s: "Kaç saatte yetişir?", c: t, birim: "saat", a: h * a + "p ÷ " + (b - a) + "p = " + t + " saat" }];
                  },
                  fazlar: function () { return [{ saat: h, isci: [0], soluk: true }, { saat: t, isci: [0, 1] }]; }
                };
              })(hh, tt);
            }
            return S.karsi();
          }
        };
        function katilirKur(p, h, t) {
          var I = kisi(p), A = I[0].ad, B = I[1].ad, havuz = temaAd === "havuz";
          return {
            isci: I, sureler: p, h: h, t: t,
            metin: havuz
              ? "A musluğu boş bir havuzu <b>" + p[0] + " saatte</b>, B musluğu <b>" + p[1] + " saatte</b> dolduruyor. A musluğu <b>" + h + " saat</b> tek başına açık kalıyor, sonra B de açılıyor. Havuzun kalanı kaç saatte dolar?"
              : A + " bir duvarı tek başına <b>" + p[0] + " saatte</b>, " + B + " <b>" + p[1] + " saatte</b> örüyor. " + A + " <b>" + h + " saat</b> tek başına çalışıyor, sonra " + B + " de katılıyor. Kalan duvarı birlikte kaç saatte bitirirler?",
            adimlar: function (W) {
              var a = W / p[0], b = W / p[1];
              return [hizAdim(W, I[0]), hizAdim(W, I[1]),
                { s: TM.yapti(h, A), c: h * a, birim: "p", a: h + " × " + a + "p = " + h * a + "p" },
                { s: "Kaç p kaldı?", c: W - h * a, birim: "p", a: W + "p − " + h * a + "p = " + (W - h * a) + "p" },
                { s: TM.birlikteHiz, c: a + b, birim: "p", a: a + "p + " + b + "p = " + (a + b) + "p" },
                { s: temaAd === "yol" ? "Kaç saat sonra karşılaşırlar?" : havuz ? "Kalanı kaç saatte doldururlar?" : "Kalanı kaç saatte bitirirler?", c: t, birim: "saat", a: (W - h * a) + "p ÷ " + (a + b) + "p = " + t + " saat" }];
            },
            fazlar: function () { return [{ saat: h, isci: [0], soluk: true }, { saat: t, isci: [0, 1] }]; }
          };
        }

        var SEVIYE = {
          tugla: { kolay: ["kesir", "kalan"], orta: ["birlikte", "birlikte", "biri"], zor: ["katilir", "ayrilir", "uclu"] },
          havuz: { kolay: ["kesir", "kalan"], orta: ["birlikte", "bosaltan", "biri"], zor: ["dolu", "katilir", "ucluB"] },
          yol: { kolay: ["kesir", "kalan"], orta: ["karsi", "karsi", "biri"], zor: ["gec", "yetis"] }
        };

        // ---- Ekran ----
        govde.innerHTML = '<p class="tugla-problem"></p><ol class="tugla-defter" aria-label="Çözüm adımları"></ol><div class="tugla-adim"></div>' +
          '<div class="tugla-duvar tema-' + temaAd + '" hidden></div><div class="tugla-bilgi"></div>';
        var problemEl = govde.querySelector(".tugla-problem"), defterEl = govde.querySelector(".tugla-defter"), adimEl = govde.querySelector(".tugla-adim");
        var duvarEl = govde.querySelector(".tugla-duvar"), bilgiEl = govde.querySelector(".tugla-bilgi");

        var P = S[rs(SEVIYE[temaAd][c.sv])]();
        P.gorsel = P.gorsel || TM.gorsel;
        var bolen = P.bolenler || P.sureler;
        var oy = { L: ekokL(bolen), W: 0, adim: -1, adimlar: [], hata: 0, gosterildi: 0, yildiz: false };
        var animZ = null;
        problemEl.innerHTML = P.metin;

        function sureYazi() { return P.sureler.join(" ve "); }
        function wSor() {
          var L = oy.L, secenek = [L];
          if (2 * L <= 72) secenek.push(2 * L);
          var adaylar = [bolen.reduce(function (a, b) { return a + b; }), L + bolen[0], L - 1, L + 2, Math.round(L * 1.5)];
          for (var i = 0; i < adaylar.length; i++) {
            var d = adaylar[i];
            if (d > 1 && secenek.indexOf(d) < 0 && bolen.some(function (T) { return d % T; })) { secenek.push(d); break; }
          }
          karistir(secenek);
          var ipucu = P.payda ? "Sürelere (" + sureYazi() + ") ve kesrin paydasına (" + P.payda + ") tam bölünsün." :
            P.sureler.length > 1 ? "Sürelerin (" + sureYazi() + ") hepsine tam bölünsün." : "Süreye (" + P.sureler[0] + ") tam bölünsün.";
          adimEl.innerHTML = '<p class="tugla-soru"><b>1.</b> ' + TM.wSoru + " <small>" + ipucu + '</small></p><div class="tugla-secenek">' +
            secenek.map(function (v) { return '<button type="button" class="btn" data-w="' + v + '">' + v + "p</button>"; }).join("") +
            '</div><p class="tugla-uyari" aria-live="polite"></p>';
        }
        function wSec(W) {
          var uy = adimEl.querySelector(".tugla-uyari"), bm = bolen.filter(function (T) { return W % T; });
          if (bm.length) { uy.textContent = W + "p, " + KB.ye(bm[0]) + " tam bölünmüyor: saatte tam sayı p çıkmaz. Başka bir sayı seç."; return; }
          oy.W = W; oy.yildiz = W === oy.L;
          satir(TM.Nesne + " <b>" + W + "p</b>" + (oy.yildiz ? " ⭐ <small>(" + (bolen.length > 1 ? bolen.join(", ") + " sayılarının EKOK'u" : "süreye eşit") + ")</small>" : " <small>(olur; en küçüğü " + oy.L + "p olurdu)</small>"));
          oy.adimlar = P.adimlar(W); oy.adim = 0;
          duvarEl.hidden = false;
          gorselCiz(baslangicDurum(), "");
          adimSor();
        }
        function satir(h, gos) {
          var li = document.createElement("li");
          li.innerHTML = (gos ? "👀 " : "✓ ") + h;
          if (gos) li.className = "gosterildi";
          defterEl.appendChild(li);
        }
        function adimSor() {
          var a = oy.adimlar[oy.adim];
          oy.hata = 0;
          adimEl.innerHTML = '<p class="tugla-soru"><b>' + (oy.adim + 2) + ".</b> " + a.s + '</p><form class="tugla-form"><input type="number" inputmode="numeric" step="1" aria-label="Cevap" autocomplete="off"> <span>' + a.birim +
            '</span> <button type="submit" class="btn primary">Kontrol et</button></form><p class="tugla-uyari" aria-live="polite"></p>';
          if (window.matchMedia("(hover: hover)").matches) adimEl.querySelector("input").focus();
        }
        function cevapla() {
          var a = oy.adimlar[oy.adim], g = adimEl.querySelector("input"), uy = adimEl.querySelector(".tugla-uyari");
          if (g.value === "") return;
          if (+g.value === a.c) { satir(a.s.replace(/\?$/, "") + ": <b>" + a.a + "</b>"); ilerle(); return; }
          oy.hata++;
          g.classList.add("yanlis"); setTimeout(function () { g.classList.remove("yanlis"); }, 500);
          if (oy.hata < 2) { uy.textContent = "Olmadı, bir daha dene."; g.select(); }
          else { oy.gosterildi++; satir(a.s.replace(/\?$/, "") + ": <b>" + a.a + "</b>", true); ilerle(); }
        }
        function ilerle() {
          oy.adim++;
          if (oy.adim < oy.adimlar.length) { adimSor(); return; }
          adimEl.innerHTML = "";
          canlandir();
        }

        // ---- Görsel ----
        function baslangicDurum() {
          var W = oy.W, d = { yig: [], sol: 0, sag: 0, serit: P.isci.map(function () { return 0; }) };
          var b = P.baslangic ? P.baslangic(W) : 0;
          for (var i = 0; i < b; i++) d.yig.push({ i: -1 });
          return d;
        }
        function gorselCiz(d, saatYazi) {
          var W = oy.W, h = "", i;
          if (P.gorsel === "yigin") {
            var sutun = W <= 12 ? W : W <= 36 ? 12 : W <= 72 ? 18 : 24;
            duvarEl.className = "tugla-duvar tema-" + temaAd;
            duvarEl.style.setProperty("--sutun", sutun);
            for (i = 0; i < W; i++) { var x = d.yig[i]; h += '<span class="tugla' + (x ? (x.i < 0 ? " onceki" : " i" + x.i + (x.soluk ? " soluk" : "")) : "") + '"></span>'; }
          } else if (P.gorsel === "karsi") {
            duvarEl.className = "tugla-yol";
            for (i = 0; i < W; i++) h += '<span class="tugla' + (i < d.sol ? " i0" : i >= W - d.sag ? " i1" : "") + '"></span>';
          } else {
            duvarEl.className = "tugla-yol cok";
            h = P.isci.map(function (x, k) {
              var s = '<div class="serit">';
              for (var j = 0; j < W; j++) s += '<span class="tugla' + (j < d.serit[k] ? " i" + k : "") + '"></span>';
              return s + "</div>";
            }).join("");
          }
          duvarEl.innerHTML = h;
          bilgiEl.innerHTML = P.isci.map(function (x, k) { return '<span><i class="tugla i' + k + '"></i> ' + x.ad + (x.eksi ? " (boşaltır)" : "") + "</span>"; }).join("") +
            (P.baslangic ? '<span><i class="tugla onceki"></i> önceden dolu</span>' : "") +
            (saatYazi ? '<span class="tugla-saat">⏱ ' + saatYazi + " saat</span>" : "");
        }
        function canlandir() {
          var W = oy.W, fz = P.fazlar(W), d = baslangicDurum(), adim = [], fazSaat = [], s = 0;
          fz.forEach(function (f) { for (var k = 0; k < f.saat; k++) adim.push(f); });
          function birSaat() {
            var f = adim[s], fi = fz.indexOf(f);
            f.isci.forEach(function (i) {
              var r = W / P.isci[i].T, k;
              if (P.gorsel === "yigin") {
                if (!P.isci[i].eksi) for (k = 0; k < r; k++) d.yig.push({ i: i, soluk: !!f.soluk });
              } else if (P.gorsel === "karsi") { if (i === 0) d.sol += r; else d.sag += r; }
              else d.serit[i] += r;
            });
            // Boşaltan musluklar dolduranlardan sonra işlenir (saat sonundaki durum doğru olsun), sonra fazlası kırpılır.
            if (P.gorsel === "yigin") {
              f.isci.forEach(function (i) { if (P.isci[i].eksi) for (var k = 0; k < W / P.isci[i].T; k++) d.yig.pop(); });
              d.yig.length = Math.min(d.yig.length, W);
            }
            s++; fazSaat[fi] = (fazSaat[fi] || 0) + 1;
            gorselCiz(d, fazSaat.join(" + "));
          }
          var azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (azalt) { while (s < adim.length) birSaat(); son(); return; }
          animZ = setInterval(function () { if (s >= adim.length) { clearInterval(animZ); son(); return; } birSaat(); }, Math.max(250, Math.min(700, 4200 / adim.length)));
        }
        function son() {
          c.bitti({ tam: oy.gosterildi === 0, yildiz: oy.yildiz, not: oy.gosterildi ? oy.gosterildi + " adımı birlikte gördük." : (oy.yildiz ? "⭐ EKOK'u seçtin." : "") });
        }

        govde.addEventListener("click", function (e) {
          var w = e.target.closest("[data-w]");
          if (w && !oy.W) wSec(+w.getAttribute("data-w"));
        });
        govde.addEventListener("submit", function (e) { e.preventDefault(); cevapla(); });
        wSor();
        return { dur: function () { clearInterval(animZ); } };
      }
    };
  }
  KB.ekle("tugla", oyun("tugla"));
  KB.ekle("havuz", oyun("havuz"));
  KB.ekle("yol", oyun("yol"));
})();
