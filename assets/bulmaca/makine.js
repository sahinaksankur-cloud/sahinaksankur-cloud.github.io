// ⚙️ Fonksiyon Makinesi: gizli kural; öğrenci sayı atar, çıkanlara bakıp kuralı bulur, sonra soruları cevaplar.
(function () {
  "use strict";
  function oku(v) { v = String(v).replace(/\s/g, "").replace(/[−–]/g, "-"); return /^-?\d+$/.test(v) ? +v : NaN; }
  function sayi(n) { return n < 0 ? "−" + (-n) : String(n); }
  function dogrusal(a, b) {
    var s = a === 1 ? "x" : a === -1 ? "−x" : sayi(a) + "x";
    if (b) s += b < 0 ? " − " + (-b) : " + " + b;
    return s;
  }

  KB.ekle("makine", {
    baslat: function (govde, c) {
      var tam = c.tam, K; // K: { f, yazi, ters: bool }
      if (c.sv === "kolay") {
        var t = c.rs(["topla", "cikar", "carp"]);
        if (t === "carp") { var a = tam(2, 5); K = { a: a, b: 0 }; }
        else { var b = tam(2, 9); K = { a: 1, b: t === "topla" ? b : -b }; }
      } else if (c.sv === "orta") {
        K = { a: tam(2, 5), b: tam(1, 9) * (c.rnd() < 0.5 ? 1 : -1) };
      } else {
        if (c.rnd() < 0.4) K = { kare: true, b: tam(-5, 5) };
        else K = { a: -tam(2, 4), b: tam(1, 9) * (c.rnd() < 0.5 ? 1 : -1) };
      }
      var f = K.kare ? function (x) { return x * x + K.b; } : function (x) { return K.a * x + K.b; };
      var yazi = "f(x) = " + (K.kare ? "x²" + (K.b ? (K.b < 0 ? " − " + (-K.b) : " + " + K.b) : "") : dogrusal(K.a, K.b));
      // Sorular: ileri (f(k)), orta ve zor doğrusal kuralda ters (hangi sayı atılınca y çıkar?)
      var sorular = [], k1 = tam(11, 20) * (c.sv === "zor" && c.rnd() < 0.5 ? -1 : 1);
      sorular.push({ s: "Makineye <b>" + sayi(k1) + "</b> atılırsa ne çıkar?", c: f(k1), x: k1 });
      if (c.sv !== "kolay") {
        if (K.kare) { var k2 = -tam(6, 9); sorular.push({ s: "Makineye <b>" + sayi(k2) + "</b> atılırsa ne çıkar?", c: f(k2), x: k2 }); }
        else { var x2 = tam(-9, 15); if (x2 === k1) x2++; sorular.push({ s: "Makineye hangi sayı atılınca <b>" + sayi(f(x2)) + "</b> çıkar?", c: x2, x: x2 }); }
      }
      var limit = c.sv === "zor" ? 3 : 2, atis = [], mod = "at", q = 0, yanlis = 0, bitti = false;

      govde.innerHTML = '<div class="makine"><div class="makine-govde"><span class="makine-giris">?</span><span class="makine-carki" aria-hidden="true">⚙️</span><span class="makine-cikis">?</span></div>' +
        '<form class="tugla-form makine-form"><label>Makineye sayı at: <input type="text" inputmode="text" aria-label="Atılan sayı" autocomplete="off"></label> <button type="submit" class="btn primary">At</button></form>' +
        '<table class="makine-tablo"><thead><tr><th>Atılan</th><th>Çıkan</th></tr></thead><tbody></tbody></table>' +
        '<div class="makine-soru"></div><p class="tugla-uyari" aria-live="polite"></p></div>';
      var giris = govde.querySelector(".makine-giris"), cikis = govde.querySelector(".makine-cikis"), cark = govde.querySelector(".makine-carki");
      var form = govde.querySelector(".makine-form"), inp = form.querySelector("input"), tablo = govde.querySelector(".makine-tablo tbody");
      var soruEl = govde.querySelector(".makine-soru"), uy = govde.querySelector(".tugla-uyari");

      function durum() {
        if (mod === "at") {
          soruEl.innerHTML = atis.length >= 2 ? '<button type="button" class="btn" data-buldum>💡 Kuralı buldum</button> <small>' + (atis.length <= limit ? "⭐ için en çok " + limit + " atış" : "") + "</small>" :
            "<small>En az iki sayı at" + (atis.length ? " (bir tane daha)" : "") + ". ⭐ için en çok " + limit + " atış.</small>";
        } else {
          var s = sorular[q];
          soruEl.innerHTML = '<p class="tugla-soru">' + (q + 1) + ". " + s.s + '</p><form class="tugla-form makine-cevap"><input type="text" inputmode="text" aria-label="Cevap" autocomplete="off"> <button type="submit" class="btn primary">Cevapla</button></form>';
          if (window.matchMedia("(hover: hover)").matches) soruEl.querySelector("input").focus();
        }
      }
      function at(x) {
        if (sorular.some(function (s) { return s.x === x || (K.kare && s.x === -x); })) { uy.textContent = "Bu sayıyı soruda soracağız; başka bir sayı dene."; return; }
        var y = f(x);
        atis.push(x);
        giris.textContent = sayi(x); cikis.textContent = "…";
        cark.classList.remove("don"); void cark.offsetWidth; cark.classList.add("don");
        setTimeout(function () { cikis.textContent = sayi(y); }, 450);
        var tr = document.createElement("tr");
        tr.innerHTML = "<td>" + sayi(x) + "</td><td>" + sayi(y) + "</td>";
        tablo.appendChild(tr);
        uy.textContent = "";
        inp.value = "";
        durum();
      }
      function cevap(v) {
        var s = sorular[q];
        if (v === s.c) {
          uy.textContent = "";
          q++;
          if (q < sorular.length) { durum(); return; }
          bitti = true;
          form.hidden = true;
          soruEl.innerHTML = '<p class="makine-kural">Kural: <b>' + yazi + "</b></p>";
          c.bitti({ tam: yanlis < 3, yildiz: atis.length <= limit && !yanlis, not: atis.length + " atış" + (yanlis ? ", " + yanlis + " yanlış cevap" : "") + "." });
          return;
        }
        yanlis++;
        if (yanlis >= 3) {
          bitti = true;
          form.hidden = true;
          soruEl.innerHTML = '<p class="makine-kural">Kural: <b>' + yazi + "</b> · Cevap: " + sayi(s.c) + "</p>";
          c.bitti({ tam: false });
          return;
        }
        mod = "at";
        uy.textContent = "Olmadı. Makineye birkaç sayı daha at, kuralı yeniden düşün.";
        durum();
      }
      govde.addEventListener("submit", function (e) {
        e.preventDefault();
        if (bitti) return;
        if (e.target === form) {
          var x = oku(inp.value);
          if (isNaN(x) || Math.abs(x) > 99) { uy.textContent = "−99 ile 99 arasında bir tam sayı yaz."; return; }
          if (mod !== "at") { mod = "at"; }
          at(x);
        } else {
          var v = oku(e.target.querySelector("input").value);
          if (isNaN(v)) { uy.textContent = "Bir tam sayı yaz (eksi için − işareti)."; return; }
          cevap(v);
        }
      });
      govde.addEventListener("click", function (e) {
        if (e.target.closest("[data-buldum]")) { mod = "soru"; durum(); }
      });
      durum();
    }
  });
})();
