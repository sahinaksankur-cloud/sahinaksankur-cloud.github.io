// ⚖️ Terazi: birinci dereceden denklem, terazi dengesiyle. Bir x kutusuna ya da 1'lik ağırlığa dokununca
// iki kefeden de birer tane çıkar; bir kefede sadece x'ler, öbüründe sadece ağırlıklar kalınca kefeler bölünür.
(function () {
  "use strict";
  function ifade(x, b) {
    if (!x && !b) return "0";
    var s = x ? (x === 1 ? "x" : x + "x") : "";
    if (b) s += (s ? " + " : "") + b;
    return s;
  }

  KB.ekle("terazi", {
    baslat: function (govde, c) {
      var X, k; // k: [sol x, sol 1, sağ x, sağ 1]
      if (c.sv === "kolay") { X = c.tam(1, 8); var b = c.tam(1, 6); k = [1, b, 0, b + X]; }
      else if (c.sv === "orta") { X = c.tam(1, 5); var a = c.tam(2, 4), b2 = c.tam(0, 5); k = [a, b2, 0, b2 + a * X]; }
      else {
        X = c.tam(1, 4); var a3 = c.tam(2, 5), c3 = c.tam(1, a3 - 1), b3 = c.tam(0, 6);
        k = [a3, b3, c3, b3 + (a3 - c3) * X];
        if (k[3] > 20) { k[1] = 0; k[3] = (a3 - c3) * X; }
      }
      if (c.sv !== "kolay" && c.rnd() < 0.5) k = [k[2], k[3], k[0], k[1]];
      var hamle = 0, hata = 0, bitti = false;

      govde.innerHTML = '<div class="terazi"><div class="terazi-kol"><div class="kefe sol"></div><div class="kefe sag"></div></div><div class="terazi-ayak"></div></div>' +
        '<p class="terazi-denklem" aria-live="polite"></p><div class="terazi-alt"></div><p class="tugla-uyari" aria-live="polite"></p>';
      var kol = govde.querySelector(".terazi-kol"), sol = govde.querySelector(".kefe.sol"), sag = govde.querySelector(".kefe.sag");
      var denk = govde.querySelector(".terazi-denklem"), alt = govde.querySelector(".terazi-alt"), uy = govde.querySelector(".tugla-uyari");

      function kefe(x, b) {
        var h = "";
        for (var i = 0; i < x; i++) h += '<button type="button" class="t-x" data-t="x" aria-label="x kutusu">x</button>';
        for (var j = 0; j < b; j++) h += '<button type="button" class="t-1" data-t="1" aria-label="1 ağırlık">1</button>';
        return h || '<span class="t-bos">boş</span>';
      }
      function bolunur() {
        // Bir kefede sadece x (n > 0), öbüründe sadece ağırlık
        if (k[0] && !k[1] && !k[2]) return { n: k[0], m: k[3] };
        if (k[2] && !k[3] && !k[0]) return { n: k[2], m: k[1] };
        return null;
      }
      function ciz() {
        sol.innerHTML = kefe(k[0], k[1]);
        sag.innerHTML = kefe(k[2], k[3]);
        denk.textContent = ifade(k[0], k[1]) + " = " + ifade(k[2], k[3]);
        var bl = bolunur();
        if (bl && bl.n === 1) { bitir(); return; }
        alt.innerHTML = bl ? '<button type="button" class="btn primary" data-bol>İki kefeyi ' + KB.ye(bl.n) + " böl</button>" : '<small>İpucu: aynı şeyi iki kefeden de çıkar.</small>';
      }
      function salla(yon) {
        kol.classList.remove("egil-sol", "egil-sag");
        void kol.offsetWidth;
        kol.classList.add(yon);
        setTimeout(function () { kol.classList.remove(yon); }, 900);
      }
      function bitir() {
        bitti = true;
        alt.innerHTML = '<p class="terazi-sonuc">x = <b>' + X + "</b> 🎉</p>";
        c.bitti({ tam: true, yildiz: hata === 0, not: hamle + " hamle" + (hata ? " · " + hata + " kez dengeyi bozdun" : " · denge hiç bozulmadı") });
      }
      govde.addEventListener("click", function (e) {
        if (bitti) return;
        var t = e.target.closest("[data-t]");
        if (t) {
          var tur = t.getAttribute("data-t"), solda = !!t.closest(".kefe.sol");
          var i = tur === "x" ? 0 : 1, j = i + 2; // sol indeks, sağ indeks
          if (k[i] > 0 && k[j] > 0) {
            k[i]--; k[j]--; hamle++; uy.textContent = ""; ciz();
          } else {
            hata++;
            salla(solda ? "egil-sag" : "egil-sol");
            uy.textContent = "Terazi bozuldu! Öbür kefede " + (tur === "x" ? "x kutusu" : "1'lik ağırlık") + " yok. Bir kefeden ne çıkarırsan öbüründen de aynısını çıkar.";
          }
          return;
        }
        if (e.target.closest("[data-bol]")) {
          var bl = bolunur();
          hamle++;
          if (k[0]) { k[0] = 1; k[3] = bl.m / bl.n; } else { k[2] = 1; k[1] = bl.m / bl.n; }
          uy.textContent = "";
          ciz();
        }
      });
      ciz();
    }
  });
})();
