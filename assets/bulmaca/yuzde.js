// 💯 Yüzde Blokları: yüzde ve kâr–zarar, formülsüz; sayı (maliyet) 100x alınır.
(function () {
  "use strict";
  var EK = { 5: "i", 10: "u", 15: "i", 20: "si", 25: "i", 30: "u", 40: "ı", 50: "si", 60: "ı", 75: "i", 100: "ü", 150: "si", 300: "ü" };
  function si(p) { return "%" + p + "'" + (EK[p] || "i"); }
  function fark(p) { return p >= 0 ? "%" + p + " fazlası" : "%" + (-p) + " eksiği"; }

  KB.ekle("yuzde", {
    baslat: function (govde, c) {
      var rs = c.rs;
      // Her senaryo: metin, adimlar [{ s, c, birim, a, bar }], bar: { ad, v } (x cinsinden) doğru cevapta eklenir
      var S = {
        fazla: function () {
          var p = rs([10, 20, 25, 30, 40, 50, 60]) * (c.rnd() < 0.5 ? 1 : -1), x = c.tam(2, 9), N = (100 + p) * x;
          return {
            metin: "Bir sayının <b>" + fark(p) + "</b> " + N + " ediyor. Bu sayı kaçtır?",
            bar0: { ad: "Sayı", v: 100 },
            adimlar: [
              { s: "Sayıyı 100x alalım. " + fark(p) + " kaç x olur?", c: 100 + p, birim: "x", a: "100x " + (p > 0 ? "+ " : "− ") + Math.abs(p) + "x = " + (100 + p) + "x", bar: { ad: fark(p).replace("sı", "").replace("ği", "k"), v: 100 + p } },
              { s: (100 + p) + "x = " + N + " ise x kaçtır?", c: x, birim: "", a: N + " ÷ " + (100 + p) + " = " + x },
              { s: "Sayı (100x) kaçtır?", c: 100 * x, birim: "", a: "100 · " + x + " = " + 100 * x }
            ]
          };
        },
        yuzdesi: function () {
          var p = rs([5, 10, 15, 20, 25, 30, 40, 60, 75]), x = c.tam(2, 9), N = p * x;
          return {
            metin: "Bir sayının <b>" + si(p) + "</b> " + N + " ediyor. Bu sayının tamamı kaçtır?",
            bar0: { ad: "Sayı", v: 100 },
            adimlar: [
              { s: "Sayıyı 100x alalım. " + si(p) + " kaç x olur?", c: p, birim: "x", a: "100x'in " + si(p) + " = " + p + "x", bar: { ad: "%" + p, v: p } },
              { s: p + "x = " + N + " ise x kaçtır?", c: x, birim: "", a: N + " ÷ " + p + " = " + x },
              { s: "Sayı (100x) kaçtır?", c: 100 * x, birim: "", a: "100 · " + x + " = " + 100 * x }
            ]
          };
        },
        ardArda: function () {
          for (var d = 0; d < 200; d++) {
            var p = rs([10, 20, 25, 30, 40, 50]), q = rs([10, 20, 25, 30, 40, 50]), artiOnce = c.rnd() < 0.5;
            var a1 = artiOnce ? 100 + p : 100 - p, son = a1 * (artiOnce ? 100 - q : 100 + q) / 100;
            if (son !== Math.round(son) || son === 100) continue;
            return (function (p, q, artiOnce, a1, son) {
              var y1 = artiOnce ? "%" + p + " artırılıyor" : "%" + p + " azaltılıyor", y2 = artiOnce ? "%" + q + " azaltılıyor" : "%" + q + " artırılıyor";
              return {
                metin: "Bir sayı önce <b>" + y1 + "</b>, sonra yeni sayı <b>" + y2 + "</b>. Son sayı ilk sayıdan yüzde kaç farklıdır?",
                bar0: { ad: "İlk sayı", v: 100 },
                adimlar: [
                  { s: "İlk sayı 100x olsun. Birinci değişimden sonra kaç x olur?", c: a1, birim: "x", a: "100x → " + a1 + "x", bar: { ad: "1. değişim", v: a1 } },
                  { s: a1 + "x'in " + si(q) + " kaç x?", c: a1 * q / 100, birim: "x", a: a1 + " · " + q + "/100 = " + a1 * q / 100 + "x" },
                  { s: "Son sayı kaç x olur?", c: son, birim: "x", a: a1 + "x " + (artiOnce ? "− " : "+ ") + a1 * q / 100 + "x = " + son + "x", bar: { ad: "Son sayı", v: son } },
                  { s: "Son sayı ilk sayıdan yüzde kaç " + (son > 100 ? "fazla" : "az") + "?", c: Math.abs(son - 100), birim: "%", a: "100x'ten " + son + "x'e: %" + Math.abs(son - 100) + " " + (son > 100 ? "artış" : "azalış") }
                ]
              };
            })(p, q, artiOnce, a1, son);
          }
        },
        geriDon: function () {
          var p = rs([25, 100, 150, 300]), x = c.tam(2, 6), N = (100 + p) * x, g = 100 * p / (100 + p);
          return {
            metin: "Bir sayı <b>%" + p + " artırılınca</b> " + N + " oluyor. Yeni sayıyı ilk hâline döndürmek için yüzde kaç azaltmak gerekir?",
            bar0: { ad: "İlk sayı", v: 100 },
            adimlar: [
              { s: "İlk sayı 100x olsun. Artınca kaç x olur?", c: 100 + p, birim: "x", a: "100x + " + p + "x = " + (100 + p) + "x", bar: { ad: "Yeni sayı", v: 100 + p } },
              { s: "Geri dönmek için kaç x azalmalı?", c: p, birim: "x", a: (100 + p) + "x − 100x = " + p + "x" },
              { s: p + "x, " + (100 + p) + "x'in yüzde kaçıdır?", c: g, birim: "%", a: p + "/" + (100 + p) + " = " + g + "/100 → %" + g }
            ]
          };
        },
        maliyet: function () {
          var p = rs([10, 20, 25, 30, 40, 50]) * (c.rnd() < 0.7 ? 1 : -1), x = c.tam(2, 9), N = (100 + p) * x;
          var kz = p > 0 ? "%" + p + " kârla" : "%" + (-p) + " zararla";
          return {
            metin: "Bir mal <b>" + kz + "</b> " + N + " TL'ye satılıyor. Malın maliyeti kaç TL'dir?",
            bar0: { ad: "Maliyet", v: 100 },
            adimlar: [
              { s: "Maliyeti 100x alalım. Satış fiyatı kaç x olur?", c: 100 + p, birim: "x", a: "100x " + (p > 0 ? "+ " : "− ") + Math.abs(p) + "x = " + (100 + p) + "x", bar: { ad: "Satış", v: 100 + p } },
              { s: (100 + p) + "x = " + N + " ise x kaçtır?", c: x, birim: "", a: N + " ÷ " + (100 + p) + " = " + x },
              { s: "Maliyet (100x) kaç TL?", c: 100 * x, birim: "TL", a: "100 · " + x + " = " + 100 * x + " TL" }
            ]
          };
        },
        etiket: function () {
          var l = [];
          [10, 20, 25, 40, 50].forEach(function (d) {
            for (var k = 0; k <= 60; k += 5) { var e = 100 * (100 + k) / (100 - d); if (e === Math.round(e) && e > 100 && e <= 250) l.push([d, k, e]); }
          });
          var t = rs(l), d = t[0], k = t[1], e = t[2];
          return {
            metin: "Bir mağaza etiket fiyatı üzerinden <b>%" + d + " indirim</b> yapınca yine <b>" + (k ? "%" + k + " kâr" : "maliyetine") + "</b> " + (k ? "ediyor" : "satıyor") + ". Etiket fiyatı maliyetin yüzde kaç fazlasıdır?",
            bar0: { ad: "Maliyet", v: 100 },
            adimlar: [
              { s: "Maliyet 100x olsun. Satış fiyatı kaç x?", c: 100 + k, birim: "x", a: "100x + " + k + "x = " + (100 + k) + "x", bar: { ad: "Satış", v: 100 + k } },
              { s: "Etiket 100y olsun. İndirimli fiyat kaç y?", c: 100 - d, birim: "y", a: "100y − " + d + "y = " + (100 - d) + "y" },
              { s: (100 - d) + "y = " + (100 + k) + "x ise etiket (100y) kaç x?", c: e, birim: "x", a: "y = " + (100 + k) + "x ÷ " + (100 - d) + " → 100y = " + e + "x", bar: { ad: "Etiket", v: e } },
              { s: "Etiket maliyetin yüzde kaç fazlası?", c: e - 100, birim: "%", a: e + "x − 100x = " + (e - 100) + "x → %" + (e - 100) }
            ]
          };
        }
      };
      var SEV = { kolay: ["fazla", "yuzdesi"], orta: ["ardArda", "geriDon", "fazla"], zor: ["maliyet", "etiket", "ardArda"] };
      var P = S[rs(SEV[c.sv])]();
      var adim = 0, hata = 0, gos = 0, bars = [P.bar0];

      govde.innerHTML = '<p class="tugla-problem">' + P.metin + '</p><div class="yuzde-bar"></div><ol class="tugla-defter"></ol><div class="tugla-adim"></div>';
      var barEl = govde.querySelector(".yuzde-bar"), defter = govde.querySelector(".tugla-defter"), adimEl = govde.querySelector(".tugla-adim");

      function barCiz() {
        var mx = Math.max.apply(null, bars.map(function (b) { return b.v; }));
        barEl.innerHTML = bars.map(function (b, i) {
          var tam = Math.floor(b.v / 10), kalan = b.v % 10, h = "";
          for (var k = 0; k < tam; k++) h += '<i class="' + (k >= 10 ? "fazla" : "") + '"></i>';
          if (kalan) h += '<i class="yarim" style="--k:' + kalan / 10 + '"></i>';
          return '<div class="yb-satir' + (i === bars.length - 1 && i ? " yeni" : "") + '"><span class="yb-ad">' + b.ad + '</span><span class="yb-bloklar" style="--mx:' + Math.ceil(mx / 10) + '">' + h + '</span><b>' + b.v + "x</b></div>";
        }).join("") + '<p class="yb-not">Her blok 10x</p>';
      }
      function satir(h, g) { var li = document.createElement("li"); li.innerHTML = (g ? "👀 " : "✓ ") + h; if (g) li.className = "gosterildi"; defter.appendChild(li); }
      function sor() {
        var a = P.adimlar[adim]; hata = 0;
        adimEl.innerHTML = '<p class="tugla-soru"><b>' + (adim + 1) + ".</b> " + a.s + '</p><form class="tugla-form"><input type="number" inputmode="numeric" step="1" aria-label="Cevap" autocomplete="off"> <span>' + a.birim +
          '</span> <button type="submit" class="btn primary">Kontrol et</button></form><p class="tugla-uyari" aria-live="polite"></p>';
        if (window.matchMedia("(hover: hover)").matches) adimEl.querySelector("input").focus();
      }
      function ilerle(a, g) {
        satir(a.s.replace(/\?$/, "") + ": <b>" + a.a + "</b>", g);
        if (a.bar) { bars.push(a.bar); barCiz(); }
        adim++;
        if (adim < P.adimlar.length) sor();
        else { adimEl.innerHTML = ""; c.bitti({ tam: gos === 0, yildiz: gos === 0 && !P.hataVar, not: gos ? gos + " adımı birlikte gördük." : "" }); }
      }
      govde.addEventListener("submit", function (e) {
        e.preventDefault();
        var a = P.adimlar[adim], g = adimEl.querySelector("input"), uy = adimEl.querySelector(".tugla-uyari");
        if (g.value === "") return;
        if (+g.value === a.c) { ilerle(a); return; }
        hata++; P.hataVar = true;
        g.classList.add("yanlis"); setTimeout(function () { g.classList.remove("yanlis"); }, 500);
        if (hata < 2) { uy.textContent = "Olmadı, bir daha dene."; g.select(); } else { gos++; ilerle(a, true); }
      });
      barCiz(); sor();
    }
  });
})();
