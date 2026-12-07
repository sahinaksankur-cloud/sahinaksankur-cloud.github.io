// 🔢 Kafes oyunları: EKOK–EBOB Kafesi (ekok), Üs Kafesi (us), Kalan Kafesi (kalan).
// n×n kutu; satırın sağında ve sütunun altında birer ipucu. Bulmaca rastgele üretilir; ipuçlarına uyan her doldurma doğrudur.
(function () {
  "use strict";
  var ebob = KB.ebob, ekok = KB.ekok;
  function topla(l) { return l.reduce(function (a, b) { return a + b; }, 0); }
  function sayi(l) { return l.reduce(function (a, b) { return a * 10 + b; }, 0); }
  var EK = { 3: "3'e", 4: "4'e", 5: "5'e", 9: "9'a" };

  var MOD = {
    ekok: {
      seviye: {
        kolay: { n: 3, havuz: [2, 3, 4, 6, 8, 9, 12], verilen: 4 },
        orta: { n: 3, havuz: [2, 3, 4, 5, 6, 8, 9, 10, 12], verilen: 2 },
        zor: { n: 4, havuz: [2, 3, 4, 5, 6, 8, 9, 10, 12], verilen: 4 }
      },
      palet: function (S) { return [1].concat(S.havuz); },
      satir: function (l) { return l.reduce(ekok); },
      sutun: function (l) { return l.reduce(ebob); },
      satirAd: function () { return "EKOK"; }, sutunAd: function () { return "EBOB"; },
      uygun: function (sat) { return Math.max.apply(null, sat) <= 120; },
      puan: function (sat, sut) { return sut.filter(function (b) { return b > 1; }).length * 2 + (new Set(sat).size === sat.length ? 1 : 0); },
      hucre: function (v) { return String(v); },
      ipucu: function (v) { return String(v); }
    },
    us: {
      seviye: {
        kolay: { n: 3, havuz: [0, 1, 2, 3], verilen: 3, baz: 0 },
        orta: { n: 3, havuz: [0, 1, 2, 3, 4], verilen: 2, baz: 0.35 },
        zor: { n: 4, havuz: [0, 1, 2, 3, 4], verilen: 5, baz: 0.6 }
      },
      palet: function (S) { return S.havuz; },
      satir: topla, sutun: topla,
      satirAd: function () { return "ÇARPIM"; }, sutunAd: function () { return "ÇARPIM"; },
      uygun: function () { return true; },
      puan: function (sat, sut) { return new Set(sat.concat(sut)).size; },
      hucre: function (k) { return "2<sup>" + k + "</sup>"; },
      // İpucunun yazılışı üretimde seçilir (4 ya da 8 tabanı); değer hep 2'nin üssüdür.
      bicim: function (s, S, c) {
        if (s === 0) return S.baz ? "1" : "2<sup>0</sup>";
        if (S.baz && c.rnd() < S.baz) {
          if (s % 3 === 0 && c.rnd() < 0.5) return "8<sup>" + s / 3 + "</sup>";
          if (s % 2 === 0) return "4<sup>" + s / 2 + "</sup>";
          if (s % 3 === 0) return "8<sup>" + s / 3 + "</sup>";
        }
        return "2<sup>" + s + "</sup>";
      }
    },
    kalan: {
      seviye: {
        kolay: { n: 3, havuz: [1, 2, 3, 4, 5, 6, 7, 8, 9], verilen: 4, ms: 9, mk: 5 },
        orta: { n: 3, havuz: [1, 2, 3, 4, 5, 6, 7, 8, 9], verilen: 3, ms: 3, mk: 4 },
        zor: { n: 3, havuz: [1, 2, 3, 4, 5, 6, 7, 8, 9], verilen: 2, ms: 9, mk: 4 }
      },
      palet: function (S) { return S.havuz; },
      satir: function (l, S) { return sayi(l) % S.ms; },
      sutun: function (l, S) { return sayi(l) % S.mk; },
      satirAd: function (S) { return EK[S.ms] + " KALAN"; }, sutunAd: function (S) { return EK[S.mk] + " KALAN"; },
      uygun: function () { return true; },
      puan: function (sat, sut) { return new Set(sat).size + new Set(sut).size; },
      hucre: function (v) { return String(v); },
      ipucu: function (v) { return String(v); }
    }
  };

  function oyun(modAd) {
    return {
      baslat: function (govde, c) {
        var M = MOD[modAd], S = M.seviye[c.sv], n = S.n;
        var o = uret();
        var deger = o.cozum.map(function (v, j) { return o.verilen[j] ? v : null; });
        var secili = -1, bitti = false, ipucuSay = 0, son = { j: -1, t: 0 };

        govde.innerHTML = '<div class="bulmaca-alan"><div class="ekok-tahta"></div><div class="ekok-palet" aria-label="Sayılar"></div>' +
          '<div class="bulmaca-alt"><button type="button" class="btn" data-k-ipucu>💡 İpucu</button><button type="button" class="btn" data-k-temizle>↺ Temizle</button></div>' +
          '<p class="bulmaca-durum" aria-live="polite"></p></div>';
        var tahta = govde.querySelector(".ekok-tahta"), palet = govde.querySelector(".ekok-palet"), durum = govde.querySelector(".bulmaca-durum");

        function uret() {
          var en = null, enPuan = -1;
          for (var d = 0; d < 300; d++) {
            var cz = [];
            for (var i = 0; i < n * n; i++) cz.push(c.rs(S.havuz));
            var sat = [], sut = [];
            for (var r = 0; r < n; r++) sat.push(M.satir(cz.slice(r * n, r * n + n), S));
            for (var k = 0; k < n; k++) { var col = []; for (var r2 = 0; r2 < n; r2++) col.push(cz[r2 * n + k]); sut.push(M.sutun(col, S)); }
            if (!M.uygun(sat, sut)) continue;
            var p = M.puan(sat, sut) + c.rnd();
            if (p > enPuan) { enPuan = p; en = { cozum: cz, satir: sat, sutun: sut }; }
          }
          var idx = []; for (var j = 0; j < n * n; j++) idx.push(j);
          c.karistir(idx);
          var verilen = {}, rs = [], ks = [], adet = 0;
          idx.forEach(function (j) {
            var r = Math.floor(j / n), k = j % n;
            if (adet >= S.verilen || (rs[r] || 0) >= n - 1 || (ks[k] || 0) >= n - 1) return;
            verilen[j] = true; adet++; rs[r] = (rs[r] || 0) + 1; ks[k] = (ks[k] || 0) + 1;
          });
          en.verilen = verilen;
          var bic = M.bicim ? function (s) { return M.bicim(s, S, c); } : M.ipucu;
          en.satirY = en.satir.map(bic);
          en.sutunY = en.sutun.map(bic);
          return en;
        }
        function satirL(r) { return deger.slice(r * n, r * n + n); }
        function sutunL(k) { var l = []; for (var r = 0; r < n; r++) l.push(deger[r * n + k]); return l; }
        function dur(l, f, hedef) { if (l.indexOf(null) >= 0) return ""; return f(l, S) === hedef ? "tamam" : "hata"; }

        function ciz() {
          var h = "";
          tahta.style.setProperty("--n", n);
          for (var r = 0; r < n; r++) {
            for (var k = 0; k < n; k++) {
              var j = r * n + k, v = deger[j];
              h += '<button type="button" class="ekok-hucre' + (o.verilen[j] ? " verilen" : "") + (j === secili ? " secili" : "") + '" data-j="' + j +
                '" aria-label="Satır ' + (r + 1) + ", sütun " + (k + 1) + '"' + (o.verilen[j] ? " disabled" : "") + ">" + (v === null ? "" : M.hucre(v)) + "</button>";
            }
            var sd = dur(satirL(r), M.satir, o.satir[r]);
            h += '<div class="ekok-ipucu satir ' + sd + '"><small>' + M.satirAd(S) + "</small>" + o.satirY[r] + (sd === "tamam" ? " ✓" : "") + "</div>";
          }
          for (var k2 = 0; k2 < n; k2++) {
            var cd = dur(sutunL(k2), M.sutun, o.sutun[k2]);
            h += '<div class="ekok-ipucu sutun ' + cd + '"><small>' + M.sutunAd(S) + "</small>" + o.sutunY[k2] + (cd === "tamam" ? " ✓" : "") + "</div>";
          }
          tahta.innerHTML = h + "<div></div>";
          kontrol();
        }
        function kontrol() {
          if (bitti) return;
          var hata = 0;
          for (var i = 0; i < n; i++) {
            if (dur(satirL(i), M.satir, o.satir[i]) === "hata") hata++;
            if (dur(sutunL(i), M.sutun, o.sutun[i]) === "hata") hata++;
          }
          if (deger.indexOf(null) < 0 && !hata) {
            bitti = true;
            durum.textContent = "";
            tahta.classList.add("bitti");
            c.bitti({ tam: ipucuSay <= 1, yildiz: ipucuSay === 0, not: ipucuSay ? ipucuSay + " ipucu kullandın." : "" });
          } else durum.textContent = hata ? "Kırmızı ipucu tutmuyor: o satırı ya da sütunu yeniden düşün." : "";
        }
        palet.innerHTML = M.palet(S).map(function (v) {
          return '<button type="button" class="ekok-sayi" data-v="' + v + '">' + M.hucre(v) + "</button>";
        }).join("") + '<button type="button" class="ekok-sayi sil" data-v="" aria-label="Kutuyu sil">⌫</button>';

        function yaz(v) {
          if (bitti || secili < 0 || o.verilen[secili]) return;
          deger[secili] = v;
          ciz();
        }
        govde.addEventListener("click", function (e) {
          var b = e.target.closest(".ekok-hucre");
          if (b && !bitti) { secili = +b.getAttribute("data-j"); ciz(); return; }
          var p = e.target.closest(".ekok-sayi");
          if (p) { var a = p.getAttribute("data-v"); yaz(a === "" ? null : +a); return; }
          if (e.target.closest("[data-k-ipucu]") && !bitti) {
            var aday = [];
            deger.forEach(function (v, j) { if (!o.verilen[j] && v !== o.cozum[j]) aday.push(j); });
            if (!aday.length) return;
            var j = aday.indexOf(secili) >= 0 ? secili : c.rs(aday);
            deger[j] = o.cozum[j]; o.verilen[j] = true; ipucuSay++;
            var kalan = aday.filter(function (x) { return x !== j; });
            secili = kalan.length ? kalan[0] : -1;
            ciz();
          }
          if (e.target.closest("[data-k-temizle]") && !bitti) {
            deger = deger.map(function (v, j) { return o.verilen[j] ? v : null; });
            ciz();
          }
        });
        function tus(e) {
          if (bitti || e.metaKey || e.ctrlKey || e.altKey) return;
          var tag = (e.target.tagName || "").toLowerCase();
          if (tag === "input" || tag === "textarea" || tag === "select") return;
          var j = secili, yon = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key];
          if (yon !== undefined) {
            e.preventDefault();
            var y = j < 0 ? 0 : j + yon;
            if (y >= 0 && y < n * n && !(Math.abs(yon) === 1 && Math.floor(y / n) !== Math.floor(j / n))) { secili = y; ciz(); }
            return;
          }
          if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); yaz(null); return; }
          if (/^[0-9]$/.test(e.key) && j >= 0) {
            var d = +e.key, pl = M.palet(S);
            if (son.j === j && Date.now() - son.t < 900 && deger[j] === 1 && pl.indexOf(10 + d) >= 0) d = 10 + d;
            if (pl.indexOf(d) >= 0) { yaz(d); son = { j: j, t: Date.now() }; }
          }
        }
        document.addEventListener("keydown", tus);
        for (var j0 = 0; j0 < n * n; j0++) if (!o.verilen[j0]) { secili = j0; break; }
        ciz();
        return { dur: function () { document.removeEventListener("keydown", tus); } };
      }
    };
  }
  KB.ekle("ekok", oyun("ekok"));
  KB.ekle("us", oyun("us"));
  KB.ekle("kalan", oyun("kalan"));
})();
