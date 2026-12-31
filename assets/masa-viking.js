// 🛡️ Viking Satrancı (Masa Oyunları, 08.12.2026): 9×9 tafl oyunu. Kral köşeye kaçarsa savunanlar, kral dört yandan kuşatılırsa
// saldıranlar kazanır. Taşlar kale gibi gider; iki taş arasına alınan taş düşer. Bilgisayar: alfa-beta + kral kaçış puanı.
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var N = 9, TAHT = 40, KOSE = [0, 8, 72, 80];
  var DIK = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  function kose(i) { return i === 0 || i === 8 || i === 72 || i === 80; }
  function yan(p) { return p === 1 ? 1 : p ? 2 : 0; } // 1 saldıran, 2 savunan (asker + kral)
  function baslangic() {
    var b = []; for (var i = 0; i < 81; i++) b.push(0);
    [3, 4, 5, 13, 27, 36, 45, 37, 35, 44, 53, 43, 75, 76, 77, 67].forEach(function (i) { b[i] = 1; });
    [22, 31, 49, 58, 38, 39, 41, 42].forEach(function (i) { b[i] = 2; });
    b[TAHT] = 3;
    return { b: b, s: 1, y: 0 };
  }
  function hamleler(st) {
    var b = st.b, L = [];
    for (var i = 0; i < 81; i++) {
      if (yan(b[i]) !== st.s) continue;
      var kral = b[i] === 3, r = Math.floor(i / N), f = i % N;
      for (var k = 0; k < 4; k++) {
        var rr = r + DIK[k][0], ff = f + DIK[k][1];
        while (rr >= 0 && rr < N && ff >= 0 && ff < N) {
          var t = rr * N + ff;
          if (b[t]) break;
          if (t === TAHT && !kral) break; // taht üstünden geçilmez
          if (!kose(t) || kral) L.push({ f: i, t: t });
          rr += DIK[k][0]; ff += DIK[k][1];
        }
      }
    }
    return L;
  }
  function dusman(b, i, s) { return yan(b[i]) === 3 - s; }
  function dost(b, i, s) { return yan(b[i]) === s || kose(i) || (i === TAHT && !b[TAHT]); }
  function yap(st, m) {
    var b = st.b.slice(), s = st.s, alinan = 0;
    b[m.t] = b[m.f]; b[m.f] = 0;
    var r = Math.floor(m.t / N), f = m.t % N;
    for (var k = 0; k < 4; k++) {
      var r1 = r + DIK[k][0], f1 = f + DIK[k][1], r2 = r1 + DIK[k][0], f2 = f1 + DIK[k][1];
      if (r2 < 0 || r2 >= N || f2 < 0 || f2 >= N) continue;
      var n = r1 * N + f1, o = r2 * N + f2;
      if (dusman(b, n, s) && b[n] !== 3 && dost(b, o, s)) { b[n] = 0; alinan++; }
    }
    return { b: b, s: 3 - s, y: alinan ? 0 : st.y + 1, al: alinan };
  }
  function kralYeri(b) { for (var i = 0; i < 81; i++) if (b[i] === 3) return i; return -1; }
  function kralKusatildi(b) {
    var k = kralYeri(b); if (k < 0) return true;
    var r = Math.floor(k / N), f = k % N;
    for (var d = 0; d < 4; d++) {
      var rr = r + DIK[d][0], ff = f + DIK[d][1];
      if (rr < 0 || rr >= N || ff < 0 || ff >= N) return false;
      var n = rr * N + ff;
      if (b[n] !== 1 && n !== TAHT) return false;
    }
    return true;
  }
  // Oyun bitti mi? 1: saldıran kazandı, 2: savunan kazandı, 0: sürüyor
  function bitti(st) {
    var k = kralYeri(st.b);
    if (kose(k)) return 2;
    if (kralKusatildi(st.b)) return 1;
    if (!hamleler(st).length) return 3 - st.s;
    return 0;
  }
  function kacis(b) {
    // kralın tek hamlede ulaşabileceği köşe sayısı
    var k = kralYeri(b), r = Math.floor(k / N), f = k % N, n = 0;
    for (var d = 0; d < 4; d++) {
      var rr = r + DIK[d][0], ff = f + DIK[d][1];
      while (rr >= 0 && rr < N && ff >= 0 && ff < N && !b[rr * N + ff] && rr * N + ff !== TAHT) { if (kose(rr * N + ff)) n++; rr += DIK[d][0]; ff += DIK[d][1]; }
    }
    return n;
  }
  function deger(st) { // saldıran açısından
    var b = st.b, t = 0, k = kralYeri(b);
    for (var i = 0; i < 81; i++) { if (b[i] === 1) t += 10; else if (b[i] === 2) t -= 16; }
    var r = Math.floor(k / N), f = k % N;
    var kc = kacis(b); t -= kc * (st.s === 2 ? 900 : 150);
    t += Math.min(r, N - 1 - r) * 3 + Math.min(f, N - 1 - f) * 3; // kral kenara yaklaştıkça savunana iyi
    for (var d = 0; d < 4; d++) { var rr = r + DIK[d][0], ff = f + DIK[d][1]; if (rr >= 0 && rr < N && ff >= 0 && ff < N && b[rr * N + ff] === 1) t += 25; }
    // köşe çevresini tutan saldıranlar
    [1, 9, 7, 17, 63, 73, 71, 79].forEach(function (i) { if (b[i] === 1) t += 6; });
    return t;
  }
  var dugum = 0;
  function ara(st, d, al, be, ply) {
    var son = bitti(st);
    if (son) return (son === st.s ? 1 : -1) * (100000 - ply);
    if (st.y >= 150) return 0;
    if (!d || ++dugum > 150000) return deger(st) * (st.s === 1 ? 1 : -1);
    var L = hamleler(st), kral = kralYeri(st.b);
    L.forEach(function (m) { m.o = (st.b[m.f] === 3 ? 5 : 0) + (kose(m.t) ? 1000 : 0) + (Math.abs((m.t % N) - (kral % N)) + Math.abs(Math.floor(m.t / N) - Math.floor(kral / N)) <= 2 ? 3 : 0); });
    L.sort(function (x, y) { return y.o - x.o; });
    var en = -1e9;
    for (var i = 0; i < L.length; i++) {
      var v = -ara(yap(st, L[i]), d - 1, -be, -al, ply + 1);
      if (v > en) en = v; if (en > al) al = en; if (al >= be) break;
    }
    return en;
  }
  function bilgisayar(st, sv) {
    var L = hamleler(st), d = sv === "kolay" ? 1 : sv === "orta" ? 2 : 3, en = -1e9, eniyi = [];
    dugum = 0;
    L.forEach(function (m) {
      var v = -ara(yap(st, m), d - 1, -1e9, 1e9, 1) + (sv === "kolay" ? Math.random() * 30 : Math.random() * 2);
      if (v > en) { en = v; eniyi = [m]; } else if (v === en) eniyi.push(m);
    });
    return eniyi[0];
  }

  M.oyunlar.viking = function (kap) {
    var st, secili, hedef, son, mesgul, gecmis;
    var c = M.cerceve(kap, "viking", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true },
                 { ad: "renk", liste: [["2", "👑 Kral tarafı"], ["1", "⚔️ Saldıran"]], vars: "2", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li>Ortada <b>kral</b> ve 8 savunucu, kenarlarda 16 saldıran var. Saldıranlar başlar.</li>" +
        "<li>Bütün taşlar kale gibi gider: düz çizgide istediği kadar, üstünden atlamadan. Ortadaki <b>taht</b> ve dört <b>köşe</b> yalnız kralındır.</li>" +
        "<li>Rakip taşını iki taşının arasına alırsan (karşılıklı iki yandan) o taş düşer. Köşeler ve boş taht da alma için 'senin taşın' sayılır. Kral da almaya katılır.</li>" +
        "<li><b>Kral bir köşeye ulaşırsa</b> kral tarafı kazanır. <b>Kral dört yandan</b> saldıranlarla (ya da tahtın yanındaysa taht + üç saldıranla) kuşatılırsa saldıranlar kazanır. Kenardaki kral yakalanamaz.</li>" +
        "<li>Hamlesi kalmayan kaybeder; 150 hamle boyunca taş alınmazsa berabere.</li></ul>"
    }, basla);
    var tahta = M.el("div", "vk-tahta"), kareler = [];
    for (var i = 0; i < 81; i++) {
      var k = M.el("button", "vk-kare" + (i === TAHT ? " taht" : kose(i) ? " kose" : "")); k.type = "button"; k.dataset.i = i;
      k.addEventListener("click", tikla); tahta.appendChild(k); kareler.push(k);
    }
    c.alan.appendChild(tahta);
    function benim() { return +(c.ayar.renk || 2); }
    function bilSira() { return c.bilMi() && st.s !== benim(); }
    function basla() {
      st = baslangic(); secili = -1; hedef = []; son = null; mesgul = false; gecmis = []; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/viking-" + (c.bilMi() ? c.ayar.sv : "iki"), "Viking Satrancı başladı");
    }
    function ciz() {
      for (var i = 0; i < 81; i++) {
        var p = st.b[i], k = kareler[i];
        k.classList.toggle("secili", i === secili);
        k.classList.toggle("hedef", hedef.indexOf(i) >= 0);
        k.classList.toggle("son", !!son && (i === son.f || i === son.t));
        k.innerHTML = p === 1 ? "<i class='vk-tas s'></i>" : p === 2 ? "<i class='vk-tas d'></i>" : p === 3 ? "<i class='vk-tas d kral'>👑</i>" : "";
      }
      if (c.geriB) c.geriB.disabled = !gecmis.length || mesgul;
    }
    function adi(s) { return s === 1 ? "⚔️ Saldıranlar" : "👑 Kral tarafı"; }
    function siradaki(not) {
      var b = bitti(st);
      if (b) {
        var neden = kose(kralYeri(st.b)) ? "Kral köşeye kaçtı!" : kralKusatildi(st.b) ? "Kral kuşatıldı!" : adi(st.s) + " oynayamıyor.";
        if (c.bilMi()) c.sonuc(b === benim() ? "sen" : "bil", neden + (b === benim() ? " 🏆 Kazandın!" : " Bilgisayar kazandı."));
        else c.sonuc(null, neden + " 🏆 " + adi(b) + " kazandı!");
        ciz(); return;
      }
      if (st.y >= 150) { c.sonuc(c.bilMi() ? "ber" : null, "150 hamledir taş alınmadı: berabere."); ciz(); return; }
      var uyar = kacis(st.b) ? " <b>· Kralın köşeye yolu açık!</b>" : "";
      if (bilSira()) {
        c.durum((not ? not + " · " : "") + "Bilgisayar düşünüyor…"); mesgul = true; ciz();
        M.sonra(function () { mesgul = false; oyna(bilgisayar(st, c.ayar.sv)); }, 400);
      } else { c.durum((not ? not + " · " : "") + (c.bilMi() ? "Sıra sende (" + adi(st.s) + ")" : "Sıra: " + adi(st.s)) + uyar); ciz(); }
    }
    function tikla(e) {
      if (c.bitti || mesgul || bilSira()) return;
      var i = +e.currentTarget.dataset.i;
      if (secili >= 0 && hedef.indexOf(i) >= 0) { gecmis.push(st); oyna({ f: secili, t: i }); return; }
      if (yan(st.b[i]) === st.s) {
        secili = secili === i ? -1 : i;
        hedef = secili < 0 ? [] : hamleler(st).filter(function (m) { return m.f === i; }).map(function (m) { return m.t; });
        M.ses("tik");
      } else { secili = -1; hedef = []; }
      ciz();
    }
    function oyna(m) {
      var kim = c.bilMi() ? (st.s === benim() ? "Sen" : "Bilgisayar") : adi(st.s);
      st = yap(st, m); son = m; secili = -1; hedef = [];
      M.ses(st.al ? "al" : "tas");
      siradaki(st.al ? kim + " " + st.al + " taş aldı" : "");
    }
    function geriAl() {
      if (!gecmis.length) return;
      st = gecmis.pop(); secili = -1; hedef = []; son = null; mesgul = false; c.bitti = false;
      siradaki();
    }
    basla();
  };
})();
