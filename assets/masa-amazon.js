// 🏹 Amazonlar (Masa Oyunları, 08.12.2026): 8×8, ikişer renk 4'er amazon. Hamle: amazon vezir gibi gider, sonra yeni yerinden
// vezir gibi ok atar; ok düşen kare kapanır. Hamlesi kalmayan kaybeder. Bilgisayar: alan hesabı (kim nereye önce varır).
(function () {
  "use strict";
  var M = window.KK_MASA;
  if (!M) return;
  var N = 8, YON = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  function isin(b, i, bos) {
    // i'den vezir gibi ulaşılan boş kareler (bos: o an boş sayılacak kare)
    var L = [], r = Math.floor(i / N), f = i % N;
    for (var k = 0; k < 8; k++) {
      var rr = r + YON[k][0], ff = f + YON[k][1];
      while (rr >= 0 && rr < N && ff >= 0 && ff < N) { var t = rr * N + ff; if (b[t] && t !== bos) break; L.push(t); rr += YON[k][0]; ff += YON[k][1]; }
    }
    return L;
  }
  function amazonlar(b, r) { var L = []; for (var i = 0; i < 64; i++) if (b[i] === r) L.push(i); return L; }
  function hamleVar(b, r) { return amazonlar(b, r).some(function (i) { return isin(b, i).length > 0; }); }
  function uzaklik(b, r) {
    var d = []; for (var i = 0; i < 64; i++) d.push(99);
    var kuyruk = amazonlar(b, r); kuyruk.forEach(function (i) { d[i] = 0; });
    for (var q = 0; q < kuyruk.length; q++) { var x = kuyruk[q]; isin(b, x).forEach(function (t) { if (d[t] > d[x] + 1) { d[t] = d[x] + 1; kuyruk.push(t); } }); }
    return d;
  }
  function deger(b, r) {
    var a = uzaklik(b, r), o = uzaklik(b, 3 - r), t = 0;
    for (var i = 0; i < 64; i++) {
      if (b[i]) continue;
      if (a[i] < o[i]) t += a[i] === 99 ? 0 : 1; else if (o[i] < a[i]) t -= 1; else if (a[i] < 99) t += 0.15;
    }
    var hr = 0, ho = 0;
    amazonlar(b, r).forEach(function (i) { var n = isin(b, i).length; hr += Math.min(n, 6); if (!n) t -= 4; });
    amazonlar(b, 3 - r).forEach(function (i) { var n = isin(b, i).length; ho += Math.min(n, 6); if (!n) t += 4; });
    return t + (hr - ho) * 0.25;
  }
  function bilgisayar(b, r, sv) {
    var aday = [];
    amazonlar(b, r).forEach(function (f) {
      isin(b, f).forEach(function (t) {
        var n = b.slice(); n[f] = 0; n[t] = r;
        isin(n, t).forEach(function (a) { aday.push([f, t, a]); });
      });
    });
    if (sv === "kolay" && Math.random() < 0.35) return aday[Math.floor(Math.random() * aday.length)];
    var puanli = aday.map(function (m) {
      var n = b.slice(); n[m[0]] = 0; n[m[1]] = r; n[m[2]] = 3;
      var v = hamleVar(n, 3 - r) ? deger(n, r) : 1000;
      return { m: m, v: v + Math.random() * (sv === "kolay" ? 6 : sv === "orta" ? 1.5 : 0.1) };
    }).sort(function (x, y) { return y.v - x.v; });
    if (sv !== "zor" || aday.length > 900) return puanli[0].m;
    // Zor: en iyi 6 aday için rakibin en iyi cevabına da bak
    var en = -1e9, eniyi = puanli[0].m;
    puanli.slice(0, 6).forEach(function (p) {
      var n = b.slice(); n[p.m[0]] = 0; n[p.m[1]] = r; n[p.m[2]] = 3;
      if (!hamleVar(n, 3 - r)) { if (1e6 > en) { en = 1e6; eniyi = p.m; } return; }
      var rakipEn = -1e9;
      amazonlar(n, 3 - r).forEach(function (f) {
        isin(n, f).forEach(function (t) {
          var n2 = n.slice(); n2[f] = 0; n2[t] = 3 - r;
          isin(n2, t).forEach(function (a) { if (Math.random() < 0.35) { var n3 = n2.slice(); n3[a] = 3; var v = deger(n3, 3 - r); if (v > rakipEn) rakipEn = v; } });
        });
      });
      if (-rakipEn > en) { en = -rakipEn; eniyi = p.m; }
    });
    return eniyi;
  }

  M.oyunlar.amazon = function (kap) {
    var b, sira, secili, tasindi, hedef, son, mesgul, gecmis;
    var c = M.cerceve(kap, "amazon", {
      secimler: [{ ad: "sv", liste: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]], vars: "kolay", bil: true },
                 { ad: "renk", liste: [["1", "⚪ Beyaz (ilk)"], ["2", "⚫ Siyah"]], vars: "1", bil: true }],
      geriAl: geriAl,
      kurallar: "<ul><li>Her hamle iki adım: önce bir <b>amazonunu</b> satrançtaki vezir gibi (düz ya da çapraz, istediği kadar, üstünden atlamadan) götür, sonra aynı amazonla yeni yerinden yine vezir gibi bir <b>ok</b> at.</li>" +
        "<li>Ok düşen kare 🔥 yanar ve oyunun sonuna kadar kapalı kalır; kimse oraya gidemez, üstünden geçemez.</li>" +
        "<li>Sırası geldiğinde hiçbir amazonunu oynatamayan <b>kaybeder</b>. Yani amacın: kendine geniş bir alan ayırmak, rakibi küçük alanlara kapatmak (Go gibi).</li></ul>"
    }, basla);
    var tahta = M.el("div", "am-tahta"), kareler = [];
    for (var i = 0; i < 64; i++) { var k = M.el("button", "am-kare " + ((Math.floor(i / N) + i) % 2 ? "koyu" : "acik")); k.type = "button"; k.dataset.i = i; k.addEventListener("click", tikla); tahta.appendChild(k); kareler.push(k); }
    c.alan.appendChild(tahta);
    function benim() { return +(c.ayar.renk || 1); }
    function bilSira() { return c.bilMi() && sira !== benim(); }
    function basla() {
      b = []; for (var i = 0; i < 64; i++) b.push(0);
      [40, 58, 61, 47].forEach(function (i) { b[i] = 1; }); [16, 2, 5, 23].forEach(function (i) { b[i] = 2; });
      sira = 1; secili = -1; tasindi = null; hedef = []; son = null; mesgul = false; gecmis = []; c.bitti = false;
      ciz(); siradaki();
      M.say("olay/masa/amazon-" + (c.bilMi() ? c.ayar.sv : "iki"), "Amazonlar başladı");
    }
    function ciz() {
      for (var i = 0; i < 64; i++) {
        var p = b[i], k = kareler[i];
        k.classList.toggle("secili", i === secili || (tasindi && i === tasindi.t));
        k.classList.toggle("hedef", hedef.indexOf(i) >= 0);
        k.classList.toggle("okhedef", !!tasindi && hedef.indexOf(i) >= 0);
        k.classList.toggle("son", !!son && (i === son[0] || i === son[1] || i === son[2]));
        k.innerHTML = p === 1 ? "<span class='st-tas beyaz'>♛︎</span>" : p === 2 ? "<span class='st-tas siyah'>♛︎</span>" : p === 3 ? "<span class='am-ok'>🔥</span>" : "";
      }
      if (c.geriB) c.geriB.disabled = !(gecmis.length || tasindi) || mesgul;
    }
    function adi(r) { return r === 1 ? "Beyaz ⚪" : "Siyah ⚫"; }
    function siradaki() {
      if (!hamleVar(b, sira)) {
        var kaz = 3 - sira;
        if (c.bilMi()) c.sonuc(kaz === benim() ? "sen" : "bil", kaz === benim() ? "🏆 Rakibin hareket edemiyor, kazandın!" : "Hareket edemiyorsun: bilgisayar kazandı.");
        else c.sonuc(null, adi(sira) + " hareket edemiyor. 🏆 " + adi(kaz) + " kazandı!");
        ciz(); return;
      }
      if (bilSira()) {
        c.durum("Bilgisayar düşünüyor…"); mesgul = true; ciz();
        M.sonra(function () { var m = bilgisayar(b, sira, c.ayar.sv); mesgul = false; oyna(m); }, 300);
      } else { c.durum((c.bilMi() ? "Sıra sende (" + adi(sira) + ")" : "Sıra: " + adi(sira)) + ": amazonunu seç ve götür"); ciz(); }
    }
    function tikla(e) {
      if (c.bitti || mesgul || bilSira()) return;
      var i = +e.currentTarget.dataset.i;
      if (tasindi) {
        if (hedef.indexOf(i) < 0) return;
        gecmis.push({ b: tasindi.eski, sira: sira, son: son });
        var m = [tasindi.f, tasindi.t, i]; b = tasindi.eski; tasindi = null;
        oyna(m); return;
      }
      if (secili >= 0 && hedef.indexOf(i) >= 0) {
        var eski = b; b = b.slice(); b[i] = b[secili]; b[secili] = 0;
        tasindi = { f: secili, t: i, eski: eski }; secili = -1; hedef = isin(b, i);
        M.ses("tas"); c.durum("Şimdi okunu at: 🔥 yakmak istediğin kareye dokun (↩️ ile vazgeç)"); ciz(); return;
      }
      if (b[i] === sira) { secili = secili === i ? -1 : i; hedef = secili < 0 ? [] : isin(b, i); M.ses("tik"); }
      else { secili = -1; hedef = []; }
      ciz();
    }
    function oyna(m) {
      b = b.slice(); b[m[1]] = b[m[0]]; b[m[0]] = 0; b[m[2]] = 3;
      son = m; secili = -1; hedef = []; M.ses("al");
      sira = 3 - sira; ciz(); siradaki();
    }
    function geriAl() {
      if (tasindi) { b = tasindi.eski; tasindi = null; hedef = []; ciz(); siradaki(); return; }
      if (!gecmis.length) return;
      var g = gecmis.pop(); b = g.b; sira = g.sira; son = g.son; secili = -1; hedef = []; mesgul = false; c.bitti = false;
      ciz(); siradaki();
    }
    basla();
  };
})();
