// 📏 Mutlak Değer: |x − a| sayının a'ya uzaklığıdır. Sayı doğrusunda uyan tam sayıları işaretle. Turda 5 soru.
(function () {
  "use strict";
  function icerik(a) { return a === 0 ? "x" : a > 0 ? "x − " + a : "x + " + (-a); }
  var DEN = { 1: "den", 2: "den", 3: "ten", 4: "ten", 5: "ten", 6: "dan", 7: "den", 8: "den", 9: "dan" };
  function den(n) { return n + "'" + DEN[n]; }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function aralik(a, b) { var l = []; for (var i = a; i <= b; i++) l.push(i); return l; }

  KB.ekle("uzaklik", {
    baslat: function (govde, c) {
      var tam = c.tam, rs = c.rs;
      function esit(a, r) { return { s: "|" + icerik(a) + "| = " + sy(r), m: a, r: r, cevap: r < 0 ? [] : r === 0 ? [a] : [a - r, a + r], tur: "=" }; }
      function kucuk(a, r, esitMi) { return { s: "|" + icerik(a) + "| " + (esitMi ? "≤" : "<") + " " + r + " olan tam sayılar", m: a, r: r, cevap: aralik(a - r + (esitMi ? 0 : 1), a + r - (esitMi ? 0 : 1)), tur: "<" }; }
      function buyuk(a, r, esitMi, lo, hi) {
        return { s: "|" + icerik(a) + "| " + (esitMi ? "≥" : ">") + " " + r + " olan, " + sy(lo) + " ile " + hi + " arasındaki tam sayılar", m: a, r: r, lo: lo, hi: hi,
          cevap: aralik(lo, hi).filter(function (x) { var d = Math.abs(x - a); return esitMi ? d >= r : d > r; }), tur: ">" };
      }
      var uret = {
        kolay: [
          function () { return esit(0, tam(1, 8)); },
          function () { var r = tam(1, 8), q = esit(0, r); q.s = "Sıfıra uzaklığı " + r + " olan sayılar"; return q; },
          function () { return kucuk(0, tam(2, 4), c.rnd() < 0.5); }
        ],
        orta: [
          function () { var a = tam(-5, 5) || 2; return esit(a, tam(1, 4)); },
          function () { var a = tam(-4, 4) || -3; return esit(a, tam(1, 4)); },
          function () { var a = tam(-4, 4) || 3; return kucuk(a, tam(2, 3), c.rnd() < 0.5); },
          function () { var a = tam(-5, 5) || 1, r = tam(1, 4), q = esit(a, r); q.s = KB.ye(a) + " uzaklığı " + r + " olan sayılar"; return q; }
        ],
        zor: [
          function () { var a = tam(-4, 4) || 2; return kucuk(a, tam(2, 4), c.rnd() < 0.5); },
          function () { var a = tam(-3, 3), lo = -8, hi = 8; return buyuk(a, tam(3, 5), c.rnd() < 0.5, lo, hi); },
          function () { return esit(tam(-5, 5) || 4, -tam(1, 5)); },
          function () { return esit(tam(-6, 6) || -2, 0); },
          function () { var a = tam(-6, 6) || 5; return esit(a, tam(2, 5)); }
        ]
      };
      var sorular = [], gor = {};
      var turler = uret[c.sv].slice();
      while (sorular.length < 5) {
        var q = rs(turler)();
        if (gor[q.s] || (!q.cevap.length && gor.bos)) continue;
        if (!q.cevap.length) gor.bos = 1;
        if (q.cevap.some(function (x) { return x < -10 || x > 10; })) continue;
        gor[q.s] = 1;
        sorular.push(q);
      }
      var i = 0, hata = 0, ilk = 0, gos = 0, secili = {}, bitti = false;

      govde.innerHTML = '<div class="cs-ilerleme"></div><p class="tugla-problem uz-soru"></p><div class="uz-dogru-kap"><div class="uz-dogru"></div></div>' +
        '<div class="bulmaca-alt"><button type="button" class="btn primary" data-uz-kontrol>Kontrol et</button><button type="button" class="btn" data-uz-yok>Çözüm yok</button></div>' +
        '<p class="tugla-uyari" aria-live="polite"></p><ol class="tugla-defter"></ol>';
      var ilerEl = govde.querySelector(".cs-ilerleme"), soruEl = govde.querySelector(".uz-soru"), dogru = govde.querySelector(".uz-dogru"), kap = govde.querySelector(".uz-dogru-kap");
      var uy = govde.querySelector(".tugla-uyari"), defter = govde.querySelector(".tugla-defter");
      var lo, hi;

      function sor() {
        var q = sorular[i]; hata = 0; secili = {};
        ilerEl.innerHTML = sorular.map(function (_, j) { return '<i class="' + (j < i ? "tamam" : j === i ? "simdi" : "") + '"></i>'; }).join("");
        soruEl.innerHTML = "<b>" + q.s + "</b>" + (q.tur === "=" ? " hangileri?" : "");
        if (q.lo !== undefined) { lo = q.lo; hi = q.hi; }
        else {
          var l = q.cevap.concat([q.m]);
          lo = Math.max(-10, Math.min.apply(null, l) - 3); hi = Math.min(10, Math.max.apply(null, l) + 3);
          while (hi - lo < 12) { if (lo > -10) lo--; if (hi - lo < 12 && hi < 10) hi++; }
        }
        uy.textContent = "";
        ciz();
      }
      function ciz(goster) {
        var q = sorular[i], h = "";
        for (var x = lo; x <= hi; x++) {
          var sn = "uz-n" + (secili[x] ? " sec" : "") + (x === 0 ? " sifir" : "");
          if (goster) {
            var dogruMu = q.cevap.indexOf(x) >= 0;
            if (dogruMu && secili[x]) sn += " dogru"; else if (dogruMu) sn += " eksik"; else if (secili[x]) sn += " yanlis";
            if (x === q.m) sn += " merkez";
          }
          h += '<button type="button" class="' + sn + '" data-x="' + x + '"><span>' + (x < 0 ? "−" + (-x) : x) + "</span></button>";
        }
        dogru.innerHTML = h;
        dogru.style.setProperty("--adet", hi - lo + 1);
        var s0 = dogru.querySelector(".sifir");
        if (s0 && kap.scrollWidth > kap.clientWidth) kap.scrollLeft = s0.offsetLeft - kap.clientWidth / 2;
      }
      function aciklama(q) {
        var mz = q.m === 0 ? "0'a" : KB.ye(q.m);
        if (q.r < 0) return "Uzaklık negatif olamaz: çözüm yok.";
        if (q.tur === "=") return mz + " uzaklığı " + q.r + " olanlar: " + (q.cevap.length ? q.cevap.map(sy).join(" ve ") : "yok");
        if (q.tur === "<") return mz + " uzaklığı " + (q.s.indexOf("≤") >= 0 ? KB.ye(q.r) + " eşit ya da " + den(q.r) + " az" : den(q.r) + " az") + " olan tam sayılar: " + sy(q.cevap[0]) + " … " + sy(q.cevap[q.cevap.length - 1]);
        return mz + " uzaklığı " + (q.s.indexOf("≥") >= 0 ? KB.ye(q.r) + " eşit ya da " + den(q.r) + " fazla" : den(q.r) + " fazla") + " olanlar (" + q.cevap.length + " tam sayı)";
      }
      function dogruMu(bos) {
        var q = sorular[i], s = Object.keys(secili).filter(function (k) { return secili[k]; }).map(Number).sort(function (a, b) { return a - b; });
        if (bos) return q.cevap.length === 0;
        return s.length === q.cevap.length && q.cevap.every(function (x) { return secili[x]; });
      }
      function kontrol(bos) {
        if (bitti) return;
        var q = sorular[i];
        if (!bos && !Object.keys(secili).some(function (k) { return secili[k]; })) { uy.textContent = "Önce sayı doğrusunda sayılara dokun ya da \"Çözüm yok\" de."; return; }
        if (dogruMu(bos)) {
          if (!hata) ilk++;
          satir(q, false);
          ciz(true);
          ileri();
          return;
        }
        hata++;
        if (hata < 2) {
          uy.textContent = bos ? "Çözümü var! Uzaklığa göre düşün." : q.cevap.length === 0 ? "Bu soruda uyan sayı yok; uzaklık negatif olabilir mi?" : "Olmadı. " + (q.m ? KB.ye(q.m) : "0'a") + " olan uzaklıklara bak; bir daha dene.";
        } else {
          gos++;
          satir(q, true);
          ciz(true);
          ileri();
        }
      }
      function satir(q, g) {
        var li = document.createElement("li");
        li.innerHTML = (g ? "👀 " : "✓ ") + q.s + ": <b>" + (q.cevap.length ? (q.cevap.length > 6 ? q.cevap.length + " tam sayı" : "{" + q.cevap.map(sy).join(", ") + "}") : "çözüm yok") + "</b> <small>" + aciklama(q) + "</small>";
        if (g) li.className = "gosterildi";
        defter.insertBefore(li, defter.firstChild);
      }
      function ileri() {
        bitti = true;
        setTimeout(function () {
          bitti = false;
          i++;
          if (i < sorular.length) { sor(); return; }
          bitti = true;
          ilerEl.innerHTML = sorular.map(function () { return '<i class="tamam"></i>'; }).join("");
          govde.querySelector(".bulmaca-alt").hidden = true;
          soruEl.hidden = true; kap.hidden = true; uy.textContent = "";
          c.bitti({ tam: gos === 0, yildiz: ilk === sorular.length, not: ilk + " / " + sorular.length + " soruyu ilk denemede bildin." });
        }, 1300);
      }
      govde.addEventListener("click", function (e) {
        if (bitti) return;
        var n = e.target.closest("[data-x]");
        if (n) { var x = +n.getAttribute("data-x"); secili[x] = !secili[x]; uy.textContent = ""; ciz(); return; }
        if (e.target.closest("[data-uz-kontrol]")) kontrol(false);
        if (e.target.closest("[data-uz-yok]")) kontrol(true);
      });
      sor();
    }
  });
})();
