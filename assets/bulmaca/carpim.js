// ✖️ Çarpım–Toplam: x² + bx + c için çarpımı c, toplamı b olan iki sayı. Turda 5 ifade.
(function () {
  "use strict";
  function isaret(n) { return n < 0 ? "− " + (-n) : "+ " + n; }
  function ifade(b, c0) {
    var s = "x²";
    if (b) s += " " + (b < 0 ? "− " : "+ ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x";
    if (c0) s += " " + isaret(c0);
    return s;
  }
  function sy(n) { return n < 0 ? "−" + (-n) : String(n); }
  function py(n) { return n < 0 ? "(" + sy(n) + ")" : String(n); }
  function carpan(m) { return m ? "(x " + isaret(m) + ")" : "x"; }
  function oku(v) { v = String(v).replace(/\s/g, "").replace(/[−–]/g, "-"); return /^-?\d+$/.test(v) ? +v : NaN; }

  KB.ekle("carpim", {
    baslat: function (govde, c) {
      var sorular = [], gor = {};
      while (sorular.length < 5) {
        var m, n;
        if (c.sv === "kolay") { m = c.tam(1, 9); n = c.tam(1, 9); }
        else if (c.sv === "orta") { m = c.tam(1, 9); n = -c.tam(1, 9); if (c.rnd() < 0.3) { m = -m; } }
        else { m = c.tam(-12, 12); n = c.tam(-12, 12); if (!m || !n || (m > 0 && n > 0)) continue; }
        if (m === -n && c.sv !== "zor") continue;
        var key = Math.min(m, n) + ":" + Math.max(m, n);
        if (gor[key]) continue;
        gor[key] = 1;
        sorular.push({ m: m, n: n, b: m + n, c: m * n });
      }
      var i = 0, hata = 0, ilk = 0, gos = 0;

      govde.innerHTML = '<div class="cs-ilerleme"></div><p class="tugla-problem cs-ifade"></p>' +
        '<div class="cs-x"><span class="cs-ust"></span><form class="cs-form"><span class="cs-kutu"><input type="text" inputmode="text" aria-label="Birinci sayı" autocomplete="off"><button type="button" class="cs-pm" data-pm="0" aria-label="İşaret değiştir">±</button></span>' +
        '<span class="cs-kutu"><input type="text" inputmode="text" aria-label="İkinci sayı" autocomplete="off"><button type="button" class="cs-pm" data-pm="1" aria-label="İşaret değiştir">±</button></span>' +
        '<button type="submit" class="btn primary">Kontrol et</button></form><span class="cs-alt"></span></div>' +
        '<p class="tugla-uyari" aria-live="polite"></p><ol class="tugla-defter"></ol>';
      var ilerEl = govde.querySelector(".cs-ilerleme"), ifEl = govde.querySelector(".cs-ifade"), ust = govde.querySelector(".cs-ust"), altEl = govde.querySelector(".cs-alt");
      var gir = govde.querySelectorAll(".cs-form input"), uy = govde.querySelector(".tugla-uyari"), defter = govde.querySelector(".tugla-defter");

      function sor() {
        var q = sorular[i]; hata = 0;
        ilerEl.innerHTML = sorular.map(function (_, j) { return '<i class="' + (j < i ? "tamam" : j === i ? "simdi" : "") + '"></i>'; }).join("");
        ifEl.innerHTML = "<b>" + ifade(q.b, q.c) + "</b> = (x + ?)(x + ?)";
        ust.innerHTML = "Çarpımı <b>" + sy(q.c) + "</b>";
        altEl.innerHTML = "Toplamı <b>" + sy(q.b) + "</b>";
        gir[0].value = ""; gir[1].value = "";
        uy.textContent = "";
        if (window.matchMedia("(hover: hover)").matches) gir[0].focus();
      }
      function yaz(q, g) {
        var li = document.createElement("li");
        li.innerHTML = (g ? "👀 " : "✓ ") + ifade(q.b, q.c) + " = <b>" + carpan(q.m) + carpan(q.n) + "</b> <small>(" + sy(q.m) + " · " + py(q.n) + " = " + sy(q.c) + ", " + sy(q.m) + " + " + py(q.n) + " = " + sy(q.b) + ")</small>";
        if (g) li.className = "gosterildi";
        defter.insertBefore(li, defter.firstChild);
      }
      function sonraki() {
        i++;
        if (i < sorular.length) { sor(); return; }
        ilerEl.innerHTML = sorular.map(function () { return '<i class="tamam"></i>'; }).join("");
        govde.querySelector(".cs-x").hidden = true; ifEl.hidden = true; uy.textContent = "";
        c.bitti({ tam: gos === 0, yildiz: ilk === sorular.length, not: ilk + " / " + sorular.length + " ifadeyi ilk denemede buldun." });
      }
      govde.addEventListener("click", function (e) {
        var pm = e.target.closest("[data-pm]");
        if (!pm) return;
        var inp = gir[+pm.getAttribute("data-pm")], v = inp.value.trim().replace(/[−–]/g, "-");
        inp.value = v.charAt(0) === "-" ? v.slice(1) : "-" + v;
        inp.focus();
      });
      govde.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = sorular[i], a = oku(gir[0].value), b = oku(gir[1].value);
        if (isNaN(a) || isNaN(b)) { uy.textContent = "İki kutuya da bir tam sayı yaz (eksi için ± düğmesi)."; return; }
        if (a * b === q.c && a + b === q.b) { if (!hata) ilk++; yaz(q); sonraki(); return; }
        hata++;
        if (hata < 2) {
          uy.textContent = a * b !== q.c && a + b !== q.b ? "Ne çarpım ne toplam tutuyor. Önce çarpımı " + q.c + " olan çiftleri düşün." :
            a * b !== q.c ? "Toplam tutuyor ama çarpım " + a * b + " çıktı; " + q.c + " olmalı." : "Çarpım tutuyor ama toplam " + (a + b) + " çıktı; " + q.b + " olmalı.";
        } else { gos++; yaz(q, true); sonraki(); }
      });
      sor();
    }
  });
})();
