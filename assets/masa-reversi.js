// 🔄 Reversi (Masa Oyunları, 08.12.2026): 8×8, rakibin taşlarını arana alan onları çevirir. Hamlesi olmayan pas geçer.
// Bilgisayar: alfa-beta + kare ağırlıkları + hareket sayısı. masa.js sekme açılınca yükler.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var YON = [-9, -8, -7, -1, 1, 7, 8, 9];
  var AGIRLIK = [
    100, -20, 10, 5, 5, 10, -20, 100,
    -20, -50, -2, -2, -2, -2, -50, -20,
    10, -2, 1, 1, 1, 1, -2, 10,
    5, -2, 1, 0, 0, 1, -2, 5,
    5, -2, 1, 0, 0, 1, -2, 5,
    10, -2, 1, 1, 1, 1, -2, 10,
    -20, -50, -2, -2, -2, -2, -50, -20,
    100, -20, 10, 5, 5, 10, -20, 100];
  function cevir(b, i, r) {
    if (b[i]) return null;
    var L = [], f0 = i % 8;
    for (var k = 0; k < 8; k++) {
      var d = YON[k], j = i + d, ara = [], onceF = f0;
      while (j >= 0 && j < 64 && Math.abs((j % 8) - onceF) <= 1 && b[j] === 3 - r) { ara.push(j); onceF = j % 8; j += d; }
      if (ara.length && j >= 0 && j < 64 && Math.abs((j % 8) - onceF) <= 1 && b[j] === r) L = L.concat(ara);
    }
    return L.length ? L : null;
  }
  function hamleler(b, r) { var L = []; for (var i = 0; i < 64; i++) if (cevir(b, i, r)) L.push(i); return L; }
  function yap(b, i, r) { var n = b.slice(), c = cevir(b, i, r); n[i] = r; c.forEach(function (j) { n[j] = r; }); return n; }
  function say(b) { var s = [0, 0, 0]; b.forEach(function (x) { s[x]++; }); return s; }
  function deger(b, r) {
    var t = 0, s = say(b);
    if (!s[0] || (!hamleler(b, 1).length && !hamleler(b, 2).length)) return (s[r] - s[3 - r]) * 1000;
    for (var i = 0; i < 64; i++) if (b[i]) t += b[i] === r ? AGIRLIK[i] : -AGIRLIK[i];
    return t + (hamleler(b, r).length - hamleler(b, 3 - r).length) * 5;
  }
  function ara(b, r, d, al, be) {
    var L = hamleler(b, r);
    if (!d) return deger(b, r);
    if (!L.length) { if (!hamleler(b, 3 - r).length) return deger(b, r); return -ara(b, 3 - r, d - 1, -be, -al); }
    L.sort(function (x, y) { return AGIRLIK[y] - AGIRLIK[x]; });
    var en = -1e9;
    for (var k = 0; k < L.length; k++) {
      var v = -ara(yap(b, L[k], r), 3 - r, d - 1, -be, -al);
      if (v > en) en = v; if (en > al) al = en; if (al >= be) break;
    }
    return en;
  }
  function bilgisayar(b, r, sv) {
    var L = hamleler(b, r), d = sv === "kolay" ? 1 : sv === "orta" ? 3 : 5, gur = sv === "kolay" ? 40 : 0;
    var bos = say(b)[0]; if (sv === "zor" && bos <= 10) d = 10;
    var en = -1e9, eniyi = L[0];
    L.forEach(function (i) { var v = -ara(yap(b, i, r), 3 - r, d - 1, -1e9, 1e9) + Math.random() * gur; if (v > en) { en = v; eniyi = i; } });
    return eniyi;
  }

  M.oyunlar.reversi = function (kap) {
    var b, sira, son, mesgul, gecmis;
    var c = M.cerceve(kap, "reversi", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true },
                 { ad: "renk", liste: [["1", "⚫ Siyah (ilk)"], ["2", "⚪ Beyaz"]], vars: "1", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li>Siyah başlar. Taşını öyle bir yere koy ki rakibin bir ya da daha çok taşı, yeni taşınla eski bir taşın arasında kalsın (yatay, dikey ya da çapraz). Aradaki taşların hepsi senin rengine döner.</li>" +
        "<li>Oynayabileceğin yerler noktayla gösterilir. Hiç hamlen yoksa sıra rakibe geçer.</li>" +
        "<li>İkisi de oynayamayınca oyun biter; tahtada çok taşı olan kazanır.</li><li>İpucu: köşeler çok değerlidir, köşenin hemen yanı tehlikelidir.</li></ul>"
    }, basla);
    var tahta = M.el("div", "rv-tahta"), kareler = [];
    for (var i = 0; i < 64; i++) { var k = M.el("button", "rv-kare"); k.type = "button"; k.dataset.i = i; k.addEventListener("click", tikla); tahta.appendChild(k); kareler.push(k); }
    c.alan.appendChild(tahta);
    function benim() { return +(c.ayar.renk || 1); }
    function bilSira() { return c.bilMi() && sira !== benim(); }
    function basla() {
      b = []; for (var i = 0; i < 64; i++) b.push(0);
      b[27] = b[36] = 2; b[28] = b[35] = 1; sira = 1; son = -1; mesgul = false; gecmis = []; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/reversi-" + (c.bilMi() ? c.ayar.sv : "iki"), "Reversi başladı");
    }
    function ciz(degisen) {
      var L = c.bitti || mesgul || bilSira() ? [] : hamleler(b, sira);
      for (var i = 0; i < 64; i++) {
        var k = kareler[i];
        k.className = "rv-kare" + (L.indexOf(i) >= 0 ? " olur" : "") + (i === son ? " son" : "");
        k.innerHTML = b[i] ? "<i class='rv-tas " + (b[i] === 1 ? "s" : "b") + (degisen && degisen.indexOf(i) >= 0 ? " don" : "") + "'></i>" : "";
      }
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
    }
    function adi(r) { return r === 1 ? "Siyah ⚫" : "Beyaz ⚪"; }
    function siradaki(not) {
      var s = say(b), ek = " <small>· ⚫ " + s[1] + " – " + s[2] + " ⚪</small>";
      if (!hamleler(b, sira).length) {
        if (!hamleler(b, 3 - sira).length) {
          var kaz = s[1] > s[2] ? 1 : s[2] > s[1] ? 2 : 0, metin = "Oyun bitti: ⚫ " + s[1] + " – " + s[2] + " ⚪. ";
          if (c.bilMi()) c.sonuc(!kaz ? "ber" : kaz === benim() ? "sen" : "bil", metin + (!kaz ? "Berabere!" : kaz === benim() ? "🏆 Kazandın!" : "Bilgisayar kazandı."));
          else c.sonuc(null, metin + (kaz ? "🏆 " + adi(kaz) + " kazandı!" : "Berabere!"));
          ciz(); return;
        }
        not = (not ? not + " · " : "") + adi(sira) + " oynayamıyor, pas";
        sira = 3 - sira;
      }
      if (bilSira()) {
        c.durum((not ? not + " · " : "") + "Bilgisayar düşünüyor…" + ek); mesgul = true; ciz();
        M.sonra(function () { mesgul = false; oyna(bilgisayar(b, sira, c.ayar.sv)); }, 450);
      } else { c.durum((not ? not + " · " : "") + (c.bilMi() ? "Sıra sende (" + adi(sira) + ")" : "Sıra: " + adi(sira)) + ek); ciz(); }
    }
    function tikla(e) {
      var i = +e.currentTarget.dataset.i;
      if (c.bitti || mesgul || bilSira() || !cevir(b, i, sira)) return;
      gecmis.push({ b: b, sira: sira, son: son });
      oyna(i);
    }
    function oyna(i) {
      var deg = cevir(b, i, sira);
      b = yap(b, i, sira); son = i; M.ses(deg.length > 3 ? "al" : "tas");
      sira = 3 - sira;
      ciz(deg); siradaki();
    }
    function geriAl() {
      if (!gecmis.length) return;
      var g = gecmis.pop(); b = g.b; sira = g.sira; son = g.son; mesgul = false; c.bitti = false;
      ciz(); siradaki();
    }
    basla();
  };
})();
