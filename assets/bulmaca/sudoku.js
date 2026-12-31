// 🔢 Sudoku (sudoku) ve 🐧 Kuzey'in Sudokusu (ksudoku) — 08.12.2026.
// Kolay 4×4, Orta 6×6, Zor 9×9. Bulmacalar her seferinde üretilir ve tek çözümlüdür (çözücü en çok 2 çözüm sayar).
// Kuzey'in Sudokusu iki modlu: 🧮 Hesaplı (verilen rakamlar işlem olarak yazılır) ve ➕ Kafes (kafeslerin toplamı / çarpımı verilir).
// 🐧 Kuzey'e sor: rakamı söylemez, çözme yolunu gösterir (yanlış rakam, tek boş kafes, tek aday, tek yer).
// Kayıt: kk-sudoku-v1 → { mod: "hesap" | "kafes" }
(function () {
  "use strict";
  var BOY = { kolay: { n: 4, br: 2, bc: 2 }, orta: { n: 6, br: 2, bc: 3 }, zor: { n: 9, br: 3, bc: 3 } };
  var HEDEF = { sudoku: { kolay: 6, orta: 13, zor: 28 }, hesap: { kolay: 7, orta: 15, zor: 32 } };
  var KAYIT = "kk-sudoku-v1";
  function ayarOku() { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } }
  function ayarYaz(a) { try { localStorage.setItem(KAYIT, JSON.stringify(a)); } catch (e) {} }

  // ---- Stil (sadece oyun açılınca eklenir) ----
  function stil() {
    if (document.getElementById("sd-stil")) return;
    var s = document.createElement("style");
    s.id = "sd-stil";
    s.textContent =
      ".sd-alan{display:flex;flex-direction:column;align-items:center;gap:12px}" +
      ".sd-mod{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.sd-mod .btn[aria-pressed=true]{background:var(--accent);color:var(--accent-text);border-color:var(--accent)}" +
      ".sd-bilgi{min-height:1.5em;margin:0;text-align:center;font-size:1.05rem;color:var(--text)}.sd-bilgi small{color:var(--muted);font-size:.85rem}" +
      ".sd-tahta{--n:4;--h:clamp(56px,18vw,72px);display:grid;grid-template-columns:repeat(var(--n),var(--h));border:2.5px solid var(--text);border-radius:6px;overflow:hidden;background:var(--surface);user-select:none}" +
      ".sd-h{position:relative;width:var(--h);height:var(--h);border:0;border-right:1px solid var(--border);border-bottom:1px solid var(--border);background:var(--surface);color:var(--accent);font:inherit;font-size:calc(var(--h)*.5);font-weight:600;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1}" +
      ".sd-h.sd-kr{border-right:2.5px solid var(--text)}.sd-h.sd-kb{border-bottom:2.5px solid var(--text)}.sd-h.sd-sr{border-right:0}.sd-h.sd-sb{border-bottom:0}" +
      ".sd-h.sd-ver{color:var(--text);font-weight:700}.sd-h.sd-islem{color:var(--text);font-size:calc(var(--h)*.23);font-weight:700;line-height:1.05;padding:2px;text-align:center;word-break:break-all;background:var(--accent-soft);letter-spacing:-.02em}" +
      ".sd-h.sd-islem sup{font-size:.7em}.sd-h.sd-komsu{background:var(--surface-2)}.sd-h.sd-ayni{background:var(--accent-soft)}.sd-h.sd-sec{box-shadow:inset 0 0 0 3px var(--accent)}" +
      ".sd-h.sd-cak{color:#d64545}.sd-h.sd-vurgu{background:rgba(255,193,7,.32)}.sd-h.sd-hedef{box-shadow:inset 0 0 0 3px #e0a000}" +
      ".sd-not{display:grid;width:100%;height:100%;padding:2px;font-size:calc(var(--h)*.2);font-weight:600;color:var(--muted)}.sd-not span{display:flex;align-items:center;justify-content:center}" +
      ".sd-k{position:absolute;inset:-1px;pointer-events:none;border:0 dashed var(--muted)}.sd-k.ku{border-top-width:1.5px;top:3px}.sd-k.kr{border-right-width:1.5px;right:3px}.sd-k.kd{border-bottom-width:1.5px;bottom:3px}.sd-k.kl{border-left-width:1.5px;left:3px}" +
      ".sd-t{position:absolute;top:2px;left:4px;font-size:calc(var(--h)*.2);font-weight:700;color:var(--text);background:var(--surface);padding:0 2px;line-height:1.1;pointer-events:none}.sd-t.sd-cak{color:#d64545}.sd-t.sd-tamam{color:#2e9d5b}" +
      ".sd-palet{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:460px}.sd-sayi{min-width:44px;height:44px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:inherit;font-size:1.2rem;font-weight:700;cursor:pointer}.sd-sayi:hover{border-color:var(--accent);color:var(--accent)}.sd-sayi.sd-bitti{opacity:.35}" +
      ".sd-alt .btn[aria-pressed=true]{background:var(--accent-soft);border-color:var(--accent)}" +
      ".sd-kuzey{display:flex;align-items:flex-end;gap:8px;max-width:460px}.sd-kuzey svg{flex:0 0 44px;width:44px;height:52px}.sd-balon{background:var(--accent-soft);color:var(--text);border-radius:14px 14px 14px 4px;padding:10px 14px;font-size:.95rem;line-height:1.4}" +
      ".sd-tahta.sd-bitti .sd-h{animation:bulmaca-zipla .6s ease}@media (prefers-reduced-motion:reduce){.sd-tahta.sd-bitti .sd-h{animation:none}}" +
      "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sd-h.sd-cak,:root:not([data-theme=light]) .sd-t.sd-cak{color:#ff8a80}:root:not([data-theme=light]) .sd-t.sd-tamam{color:#6fcf97}}";
    document.head.appendChild(s);
  }
  var PENGUEN = '<svg viewBox="0 0 44 52" aria-hidden="true"><ellipse cx="22" cy="31" rx="16" ry="19" fill="#1d2430"/><ellipse cx="22" cy="35" rx="10" ry="14" fill="#fff"/>' +
    '<circle cx="16" cy="18" r="3.2" fill="#fff"/><circle cx="28" cy="18" r="3.2" fill="#fff"/><circle cx="16.8" cy="18.5" r="1.6" fill="#1d2430"/><circle cx="27.2" cy="18.5" r="1.6" fill="#1d2430"/>' +
    '<path d="M18 23 L26 23 L22 28 Z" fill="#f2a33a"/><rect x="9" y="27" width="26" height="4.5" rx="2" fill="#d64545"/><rect x="27" y="29" width="5" height="10" rx="2" fill="#d64545"/>' +
    '<ellipse cx="15" cy="50" rx="5" ry="2.2" fill="#f2a33a"/><ellipse cx="29" cy="50" rx="5" ry="2.2" fill="#f2a33a"/></svg>';

  // ---- Izgara yardımcıları ----
  function geo(B) {
    var n = B.n, satir = [], sutun = [], blok = [], birim = [];
    for (var j = 0; j < n * n; j++) {
      var r = Math.floor(j / n), k = j % n;
      satir.push(r); sutun.push(k); blok.push(Math.floor(r / B.br) * (n / B.bc) + Math.floor(k / B.bc));
    }
    for (var i = 0; i < n; i++) {
      var a = [], b = [], c = [];
      for (var j2 = 0; j2 < n * n; j2++) { if (satir[j2] === i) a.push(j2); if (sutun[j2] === i) b.push(j2); if (blok[j2] === i) c.push(j2); }
      birim.push({ tur: "satır", no: i, h: a }, { tur: "sütun", no: i, h: b }, { tur: "bölge", no: i, h: c });
    }
    var kom = [];
    for (var j3 = 0; j3 < n * n; j3++) {
      var l = [];
      for (var x = 0; x < n * n; x++) if (x !== j3 && (satir[x] === satir[j3] || sutun[x] === sutun[j3] || blok[x] === blok[j3])) l.push(x);
      kom.push(l);
    }
    return { n: n, B: B, satir: satir, sutun: sutun, blok: blok, birim: birim, kom: kom };
  }
  function cozumUret(G, c) {
    var B = G.B, n = G.n, nb = n / B.br, ns = n / B.bc;
    function sira(grup, ic) { // grup sayısı × grup içi: grupları ve grup içini karıştır
      var gl = c.karistir(Array.from({ length: grup }, function (_, i) { return i; })), out = [];
      gl.forEach(function (g) { c.karistir(Array.from({ length: ic }, function (_, i) { return g * ic + i; })).forEach(function (x) { out.push(x); }); });
      return out;
    }
    var rs = sira(nb, B.br), ks = sira(ns, B.bc), rk = c.karistir(Array.from({ length: n }, function (_, i) { return i + 1; }));
    var cz = [];
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) {
      var R = rs[r], K = ks[k];
      cz.push(rk[(B.bc * (R % B.br) + Math.floor(R / B.br) + K) % n]);
    }
    return cz;
  }

  // ---- Çözücü: en çok `lim` çözüm sayar; kafes (toplam / çarpım, kafeste rakam tekrarsız) destekli ----
  function say(G, verilen, kafesler, lim, adimSiniri) {
    var n = G.n, N = n * n, TUM = (1 << (n + 1)) - 2;
    var g = verilen.slice(), rm = new Array(n).fill(0), cm = new Array(n).fill(0), bm = new Array(n).fill(0);
    var kOf = new Array(N).fill(-1), K = (kafesler || []).map(function (k, i) { k.h.forEach(function (j) { kOf[j] = i; }); return { op: k.op, t: k.t, h: k.h, m: 0, s: k.op === "×" ? 1 : 0, bos: k.h.length }; });
    for (var j = 0; j < N; j++) if (g[j]) { var b = 1 << g[j]; if ((rm[G.satir[j]] | cm[G.sutun[j]] | bm[G.blok[j]]) & b) return 0; koy(j, g[j]); }
    for (var i = 0; i < K.length; i++) if (!uygun(K[i])) return 0;
    var bulunan = 0, adim = 0;
    function koy(j, v) { var b = 1 << v; rm[G.satir[j]] |= b; cm[G.sutun[j]] |= b; bm[G.blok[j]] |= b; var q = K[kOf[j]]; if (q) { q.m |= b; q.s = q.op === "×" ? q.s * v : q.s + v; q.bos--; } }
    function kal(j, v) { var b = ~(1 << v); rm[G.satir[j]] &= b; cm[G.sutun[j]] &= b; bm[G.blok[j]] &= b; var q = K[kOf[j]]; if (q) { q.m &= b; q.s = q.op === "×" ? q.s / v : q.s - v; q.bos++; } }
    function uygun(q) {
      if (q.op === "×") { if (q.t % q.s) return false; var r = q.t / q.s; return q.bos ? r <= Math.pow(n, q.bos) : r === 1; }
      var kalan = q.t - q.s;
      if (!q.bos) return kalan === 0;
      var lo = 0, hi = 0, a = 0, v;
      for (v = 1; v <= n && a < q.bos; v++) if (!(q.m & (1 << v))) { lo += v; a++; }
      for (a = 0, v = n; v >= 1 && a < q.bos; v--) if (!(q.m & (1 << v))) { hi += v; a++; }
      return kalan >= lo && kalan <= hi;
    }
    function aday(j) {
      var m = TUM & ~(rm[G.satir[j]] | cm[G.sutun[j]] | bm[G.blok[j]]), q = K[kOf[j]];
      if (q) { m &= ~q.m; if (q.bos === 1) { var r = q.op === "×" ? q.t / q.s : q.t - q.s; m &= (r >= 1 && r <= n && r === Math.floor(r)) ? 1 << r : 0; } }
      return m;
    }
    function bit(m) { var c = 0; while (m) { m &= m - 1; c++; } return c; }
    function ara() {
      if (++adim > adimSiniri) { bulunan = lim; return; }
      var en = -1, enM = 0, enC = 99;
      for (var j = 0; j < N; j++) if (!g[j]) { var m = aday(j), c = bit(m); if (c < enC) { enC = c; en = j; enM = m; if (c < 2) break; } }
      if (en < 0) { bulunan++; return; }
      for (var v = 1; v <= n && bulunan < lim; v++) if (enM & (1 << v)) {
        g[en] = v; koy(en, v);
        if (!K[kOf[en]] || uygun(K[kOf[en]])) ara();
        kal(en, v); g[en] = 0;
      }
    }
    ara();
    return bulunan;
  }
  function tekMi(G, verilen, kafesler) { return say(G, verilen, kafesler, 2, 400000) === 1; }

  // Verilenleri hedef sayıya kadar azalt (tek çözüm korunarak)
  function azalt(G, cz, hedef, c) {
    var v = cz.slice(), sira = c.karistir(Array.from({ length: cz.length }, function (_, i) { return i; })), adet = cz.length;
    for (var i = 0; i < sira.length && adet > hedef; i++) {
      var j = sira[i], eski = v[j];
      v[j] = 0;
      if (tekMi(G, v)) adet--; else v[j] = eski;
    }
    return v;
  }

  // ---- Kafesler: komşu hücrelerden, rakamları farklı gruplar ----
  function kafesUret(G, cz, c, sv) {
    var n = G.n, N = n * n, kOf = new Array(N).fill(-1), list = [], enBuyuk = sv === "zor" ? 4 : 3;
    var sira = c.karistir(Array.from({ length: N }, function (_, i) { return i; }));
    function komsu(j) { var r = G.satir[j], k = G.sutun[j], l = []; if (r) l.push(j - n); if (r < n - 1) l.push(j + n); if (k) l.push(j - 1); if (k < n - 1) l.push(j + 1); return l; }
    sira.forEach(function (j0) {
      if (kOf[j0] >= 0) return;
      var boy = c.rnd() < 0.15 ? 1 : c.tam(2, enBuyuk), h = [j0], deg = {};
      deg[cz[j0]] = 1; kOf[j0] = list.length;
      while (h.length < boy) {
        var ad = [];
        h.forEach(function (x) { komsu(x).forEach(function (y) { if (kOf[y] < 0 && !deg[cz[y]] && ad.indexOf(y) < 0) ad.push(y); }); });
        if (!ad.length) break;
        var y = c.rs(ad); h.push(y); deg[cz[y]] = 1; kOf[y] = list.length;
      }
      list.push({ h: h.sort(function (a, b) { return a - b; }) });
    });
    // Tek hücreli kafeslerden yan yana olanları birleştirme: tek hücre "verilen" gibi davranır, az olsun
    list.forEach(function (k) {
      var deg = k.h.map(function (j) { return cz[j]; });
      var carp = sv === "zor" && k.h.length >= 2 && c.rnd() < 0.3;
      k.op = carp ? "×" : "+";
      k.t = carp ? deg.reduce(function (a, b) { return a * b; }, 1) : deg.reduce(function (a, b) { return a + b; }, 0);
    });
    return list;
  }

  // ---- Hesaplı: rakamı işlem olarak yaz. Her biri { k: kutuda kısa, u: uzun açıklama } ya da null ----
  function sup(x) { return "<sup>" + x + "</sup>"; }
  function bolenler(d) { var l = []; for (var i = 2; i < d; i++) if (d % i === 0) l.push(i); return l; }
  var URET = {
    topla: function (d, c) { if (d < 2) return null; var a = c.tam(1, d - 1); return a + "+" + (d - a); },
    cikar: function (d, c) { var b = c.tam(1, 6); return (d + b) + "−" + b; },
    bol: function (d, c) { var m = c.tam(2, 5); return (d * m) + "÷" + m; },
    carp: function (d, c) { var l = bolenler(d); if (!l.length) return null; var a = c.rs(l); return a + "×" + (d / a); },
    kok: function (d) { return d > 1 ? "√" + d * d : null; },
    kare: function (d) { return [4, 9].indexOf(d) >= 0 ? (d === 4 ? "2" : "3") + sup(2) : d === 8 ? "2" + sup(3) : d === 1 ? "5" + sup(0) : null; },
    mutlak: function (d) { return "|−" + d + "|"; },
    kareEksi: function (d, c) { var a = c.tam(2, 4); return a * a > d ? a + sup(2) + "−" + (a * a - d) : null; },
    ebob: function (d, c) { if (d < 2) return null; var p = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]][c.tam(0, 4)]; return "EBOB(" + d * p[0] + "," + d * p[1] + ")"; },
    ekok: function (d, c) { var l = []; for (var a = 2; a < d; a++) for (var b = a + 1; b <= d; b++) if (d % a === 0 && d % b === 0 && KB.ekok(a, b) === d && b < d) l.push([a, b]); bolenler(d).forEach(function (a) { if (KB.ekok(a, d) === d && d > 3) l.push([a, d]); }); if (!l.length) return null; var s = c.rs(l); return "EKOK(" + s[0] + "," + s[1] + ")"; },
    usBol: function (d, c) { var e = { 1: 0, 2: 1, 4: 2, 8: 3 }[d]; if (e === undefined) return null; var b = c.tam(1, 3); return "2" + sup(e + b) + "÷2" + sup(b); },
    denklem: function (d, c) { var a = c.tam(2, 4), b = c.tam(1, 9), eksi = c.rnd() < 0.5; return a + "x" + (eksi ? "−" : "+") + b + "=" + String(eksi ? a * d - b : a * d + b).replace("-", "−"); },
    yuzde: function (d, c) { var p = c.rs([10, 20, 25, 50]), N = d * 100 / p; return "%" + p + "·" + N; },
    negKare: function (d, c) { var a = c.tam(2, 3); return a * a > d ? "(−" + a + ")" + sup(2) + "−" + (a * a - d) : null; }
  };
  var ISLEM = {
    kolay: ["topla", "cikar", "bol", "carp", "topla", "cikar"],
    orta: ["kok", "kare", "mutlak", "kareEksi", "ebob", "bol", "carp", "cikar"],
    zor: ["kok", "usBol", "ekok", "ebob", "denklem", "denklem", "yuzde", "negKare", "kareEksi", "kare"]
  };
  function islemYaz(d, sv, c) {
    for (var t = 0; t < 20; t++) { var f = URET[c.rs(ISLEM[sv])](d, c); if (f) return f; }
    return URET.cikar(d, c);
  }

  function oyun(tur) {
    return {
      baslat: function (govde, c) {
        stil();
        var B = BOY[c.sv], G = geo(B), n = G.n, N = n * n;
        var ayar = ayarOku(), mod = tur === "sudoku" ? "sudoku" : (c.gunluk ? (c.rnd() < 0.5 ? "hesap" : "kafes") : (ayar.mod === "kafes" ? "kafes" : "hesap"));
        var cz = cozumUret(G, c), verilen, kafesler = null, islem = {};
        if (mod === "kafes") {
          kafesler = kafesUret(G, cz, c, c.sv);
          verilen = new Array(N).fill(0);
          for (var dn = 0; dn < N && !tekMi(G, verilen, kafesler); dn++) {
            // Bir çözüm daha var: iki çözümün ayrıldığı bir kutuyu ver (rastgele boş kutu yeterli ve hızlı)
            var bos = []; verilen.forEach(function (v, j) { if (!v) bos.push(j); });
            var j = c.rs(bos); verilen[j] = cz[j];
          }
          // Gereksiz verilenleri geri al
          c.karistir(verilen.map(function (v, j) { return v ? j : -1; }).filter(function (j) { return j >= 0; })).forEach(function (j) {
            var e = verilen[j]; verilen[j] = 0; if (!tekMi(G, verilen, kafesler)) verilen[j] = e;
          });
        } else {
          verilen = azalt(G, cz, HEDEF[mod === "hesap" ? "hesap" : "sudoku"][c.sv], c);
          if (mod === "hesap") verilen.forEach(function (v, j) { if (v) islem[j] = islemYaz(v, c.sv, c); });
        }
        var deger = verilen.slice(), notlar = new Array(N).fill(0), gecmis = [];
        var secili = -1, notMod = false, bitti = false, sorSay = 0, vurgu = [], hedef = -1;
        var kOf = new Array(N).fill(-1);
        if (kafesler) kafesler.forEach(function (k, i) { k.h.forEach(function (j) { kOf[j] = i; }); });

        govde.innerHTML = '<div class="sd-alan">' +
          (tur === "ksudoku" && !c.gunluk ? '<div class="sd-mod" role="group" aria-label="Mod"><button type="button" class="btn" data-mod="hesap" aria-pressed="' + (mod === "hesap") + '">🧮 Hesaplı</button><button type="button" class="btn" data-mod="kafes" aria-pressed="' + (mod === "kafes") + '">➕ Kafes</button></div>' : "") +
          '<p class="sd-bilgi"></p><div class="sd-tahta"></div><div class="sd-palet" aria-label="Rakamlar"></div>' +
          '<div class="bulmaca-alt sd-alt"><button type="button" class="btn" data-not aria-pressed="false">✏️ Not</button><button type="button" class="btn" data-geri>↶ Geri al</button>' +
          '<button type="button" class="btn" data-sor>🐧 Kuzey\'e sor</button><button type="button" class="btn" data-temizle>↺ Temizle</button></div>' +
          '<div class="sd-kuzey" hidden>' + PENGUEN + '<div class="sd-balon" aria-live="polite"></div></div>' +
          '<p class="bulmaca-durum" aria-live="polite"></p></div>';
        var tahta = govde.querySelector(".sd-tahta"), palet = govde.querySelector(".sd-palet"), bilgi = govde.querySelector(".sd-bilgi");
        var kuzey = govde.querySelector(".sd-kuzey"), balon = govde.querySelector(".sd-balon"), durum = govde.querySelector(".bulmaca-durum");
        tahta.style.setProperty("--n", n);
        tahta.style.setProperty("--h", n === 4 ? "clamp(56px,18vw,72px)" : n === 6 ? "clamp(44px,13.5vw,60px)" : "clamp(32px,9.6vw,50px)");

        function cakisma(j) {
          var v = deger[j];
          if (!v) return false;
          for (var i = 0; i < G.kom[j].length; i++) if (deger[G.kom[j][i]] === v) return true;
          var q = kafesler && kafesler[kOf[j]];
          if (q) for (var t = 0; t < q.h.length; t++) if (q.h[t] !== j && deger[q.h[t]] === v) return true;
          return false;
        }
        function kafesDurum(q) {
          var dolu = q.h.every(function (j) { return deger[j]; }), s = q.op === "×" ? 1 : 0;
          q.h.forEach(function (j) { if (deger[j]) s = q.op === "×" ? s * deger[j] : s + deger[j]; });
          if (dolu) return s === q.t ? "tamam" : "cak";
          return q.op === "+" && s >= q.t ? "cak" : q.op === "×" && q.t % s ? "cak" : "";
        }
        function ciz() {
          var h = "", sv = secili >= 0 ? deger[secili] : 0;
          for (var j = 0; j < N; j++) {
            var r = G.satir[j], k = G.sutun[j], cls = "sd-h";
            if (k === n - 1) cls += " sd-sr"; else if ((k + 1) % B.bc === 0) cls += " sd-kr";
            if (r === n - 1) cls += " sd-sb"; else if ((r + 1) % B.br === 0) cls += " sd-kb";
            if (verilen[j]) cls += islem[j] ? " sd-islem" : " sd-ver";
            if (j === secili) cls += " sd-sec";
            else if (sv && deger[j] === sv && !islem[j]) cls += " sd-ayni";
            else if (secili >= 0 && G.kom[secili].indexOf(j) >= 0) cls += " sd-komsu";
            if (vurgu.indexOf(j) >= 0) cls += " sd-vurgu";
            if (j === hedef) cls += " sd-hedef";
            if (!verilen[j] && cakisma(j)) cls += " sd-cak";
            var ic;
            if (islem[j]) ic = islem[j];
            else if (deger[j]) ic = String(deger[j]);
            else if (notlar[j]) {
              ic = '<span class="sd-not" style="grid-template-columns:repeat(' + B.bc + ',1fr)">';
              for (var v = 1; v <= n; v++) ic += "<span>" + (notlar[j] & (1 << v) ? v : "") + "</span>";
              ic += "</span>";
            } else ic = "";
            if (kafesler) {
              var q = kafesler[kOf[j]], kn = "sd-k";
              if (r === 0 || kOf[j - n] !== kOf[j]) kn += " ku";
              if (k === n - 1 || kOf[j + 1] !== kOf[j]) kn += " kr";
              if (r === n - 1 || kOf[j + n] !== kOf[j]) kn += " kd";
              if (k === 0 || kOf[j - 1] !== kOf[j]) kn += " kl";
              ic += '<span class="' + kn + '"></span>';
              if (q.h[0] === j) ic += '<span class="sd-t sd-' + kafesDurum(q) + '">' + q.t + (q.op === "×" ? "×" : (q.h.length > 1 ? "+" : "")) + "</span>";
            }
            h += '<button type="button" class="' + cls + '" data-j="' + j + '" aria-label="Satır ' + (r + 1) + ", sütun " + (k + 1) + (deger[j] && !islem[j] ? ", " + deger[j] : islem[j] ? ", işlem" : ", boş") + '">' + ic + "</button>";
          }
          tahta.innerHTML = h;
          // Palet: her rakamdan n tane yerleşmişse soluk
          var sayac = {}; deger.forEach(function (v) { if (v) sayac[v] = (sayac[v] || 0) + 1; });
          palet.querySelectorAll(".sd-sayi[data-v]").forEach(function (b) { var v = +b.getAttribute("data-v"); b.classList.toggle("sd-bitti", v > 0 && sayac[v] >= n); });
          bilgiYaz();
          kontrol();
        }
        function bilgiYaz() {
          if (mod === "hesap") {
            bilgi.innerHTML = secili >= 0 && islem[secili] ? "Bu kutudaki rakam: <b>" + islem[secili].replace("x", "<i>x</i>") + (islem[secili].indexOf("=") >= 0 ? "</b> <small>(x kaç?)</small>" : " = ?</b>") : "<small>Mavi zeminli kutular işlemdir: sonucu, o kutunun rakamıdır.</small>";
          } else if (mod === "kafes") {
            var q = secili >= 0 && kafesler[kOf[secili]];
            bilgi.innerHTML = q ? (q.h.length === 1 ? "Tek kutulu kafes: rakam <b>" + q.t + "</b>" : "Bu kafes: " + q.h.length + " farklı rakam, " + (q.op === "×" ? "çarpımı" : "toplamı") + " <b>" + q.t + "</b>") : "<small>Kesik çizgili kafeslerdeki rakamların " + (c.sv === "zor" ? "toplamı (+) ya da çarpımı (×)" : "toplamı") + " köşede yazıyor.</small>";
          } else bilgi.innerHTML = "";
        }
        function kontrol() {
          if (bitti) return;
          for (var j = 0; j < N; j++) if (deger[j] !== cz[j]) {
            var dolu = deger.every(function (v) { return v; });
            durum.textContent = dolu ? "Bir yerde yanlış var: kırmızı rakamlara bak ya da Kuzey'e sor." : "";
            return;
          }
          bitti = true;
          durum.textContent = "";
          kuzeyDe(sorSay ? "Bravo! Birlikte çözdük. 🎉" : "Hiç sormadan çözdün, harikasın! ⭐");
          tahta.classList.add("sd-bitti");
          c.bitti({ tam: true, yildiz: sorSay === 0, not: sorSay ? "🐧 Kuzey'e " + sorSay + " kez sordun." : "" });
        }
        function kuzeyDe(m) { kuzey.hidden = false; balon.innerHTML = m; }

        function yaz(v) {
          if (bitti || secili < 0 || verilen[secili]) return;
          if (notMod && v) {
            if (deger[secili]) return;
            gecmis.push([secili, deger[secili], notlar[secili]]);
            notlar[secili] ^= 1 << v;
          } else {
            if (deger[secili] === v && !(v === 0 && notlar[secili])) return;
            gecmis.push([secili, deger[secili], notlar[secili]]);
            deger[secili] = v;
            if (!v) notlar[secili] = 0;
            if (v) G.kom[secili].forEach(function (x) { notlar[x] &= ~(1 << v); }); // komşulardaki notu sil
          }
          vurgu = []; hedef = -1;
          ciz();
        }
        palet.innerHTML = Array.from({ length: n }, function (_, i) { return '<button type="button" class="sd-sayi" data-v="' + (i + 1) + '">' + (i + 1) + "</button>"; }).join("") +
          '<button type="button" class="sd-sayi" data-v="0" aria-label="Kutuyu sil">⌫</button>';

        // ---- 🐧 Kuzey'e sor: bir sonraki mantıklı adımı göster ----
        function adaylar(j) {
          var m = 0;
          for (var v = 1; v <= n; v++) m |= 1 << v;
          G.kom[j].forEach(function (x) { if (deger[x]) m &= ~(1 << deger[x]); });
          var q = kafesler && kafesler[kOf[j]];
          if (q) q.h.forEach(function (x) { if (x !== j && deger[x]) m &= ~(1 << deger[x]); });
          return m;
        }
        function liste(m) { var l = []; for (var v = 1; v <= n; v++) if (m & (1 << v)) l.push(v); return l; }
        var BIRIM_AD = { "satır": "bu satırda", "sütun": "bu sütunda", "bölge": "bu bölgede" }, BIRIM_YON = { "satır": "satıra", "sütun": "sütuna", "bölge": "kalın çizgili bölgeye" };
        function sor() {
          if (bitti) return;
          sorSay++;
          vurgu = []; hedef = -1;
          // 1) Yanlış rakam
          for (var j = 0; j < N; j++) if (deger[j] && deger[j] !== cz[j]) {
            hedef = j; secili = j;
            kuzeyDe(cakisma(j) ? "Bu kutudaki <b>" + deger[j] + "</b>, aynı satırda, sütunda ya da bölgede bir daha var. Ona bir daha bak!" :
              "Turuncu çerçeveli kutudaki <b>" + deger[j] + "</b> doğru değil. Şimdilik çakışmıyor ama ileride sorun çıkaracak; sil ve yeniden düşün.");
            ciz(); return;
          }
          // 2) Kafeste tek boş kutu
          if (kafesler) for (var i = 0; i < kafesler.length; i++) {
            var q = kafesler[i], bos = q.h.filter(function (x) { return !deger[x]; });
            if (bos.length === 1 && q.h.length > 1) {
              var dolu = q.h.filter(function (x) { return deger[x]; }).map(function (x) { return deger[x]; });
              vurgu = q.h.slice(); hedef = bos[0]; secili = bos[0];
              kuzeyDe(q.op === "×" ? "Bu kafeste tek boş kutu kaldı. Çarpım <b>" + q.t + "</b>, dolu olanların çarpımı " + dolu.join(" · ") + ". Boş kutu <b>" + q.t + " ÷ " + dolu.reduce(function (a, b) { return a * b; }, 1) + "</b> olmalı."
                : "Bu kafeste tek boş kutu kaldı. Toplam <b>" + q.t + "</b>, dolu olanlar " + dolu.join(" + ") + ". Boş kutu <b>" + q.t + " − " + dolu.reduce(function (a, b) { return a + b; }, 0) + "</b> olmalı.");
              ciz(); return;
            }
          }
          // 3) Tek aday: kutuya başka rakam sığmıyor
          var bosl = []; for (var j2 = 0; j2 < N; j2++) if (!deger[j2]) bosl.push(j2);
          bosl = c.karistir(bosl.slice());
          for (var a = 0; a < bosl.length; a++) {
            var m = adaylar(bosl[a]), l = liste(m);
            if (l.length === 1) {
              var gorulen = []; for (var v = 1; v <= n; v++) if (v !== l[0]) gorulen.push(v);
              hedef = bosl[a]; secili = bosl[a]; vurgu = G.kom[bosl[a]].filter(function (x) { return deger[x]; });
              kuzeyDe("Turuncu kutuya bak. Satırında, sütununda ve bölgesinde " + gorulen.join(", ") + (kafesler ? " (ya da kafesinde)" : "") + " var. Geriye <b>tek bir rakam</b> kalıyor. Hangisi?");
              ciz(); return;
            }
          }
          // 4) Tek yer: bir birimde bir rakam tek kutuya sığıyor
          var birimler = c.karistir(G.birim.slice());
          for (var b = 0; b < birimler.length; b++) {
            var U = birimler[b], var_ = {};
            U.h.forEach(function (x) { if (deger[x]) var_[deger[x]] = 1; });
            for (var d = 1; d <= n; d++) {
              if (var_[d]) continue;
              var yer = U.h.filter(function (x) { return !deger[x] && (adaylar(x) & (1 << d)); });
              if (yer.length === 1) {
                vurgu = U.h.slice(); secili = -1;
                kuzeyDe("Sarı " + BIRIM_YON[U.tur] + " bak: <b>" + d + "</b> " + BIRIM_AD[U.tur] + " nereye gelebilir? Öbür boş kutuların satırında, sütununda ya da bölgesinde zaten " + d + " var; <b>tek bir yer</b> kalıyor.");
                ciz(); return;
              }
            }
          }
          // 5) Kafes ya da zor durum: not almayı öner
          if (kafesler) {
            var enK = null;
            kafesler.forEach(function (q) { var bs = q.h.filter(function (x) { return !deger[x]; }).length; if (bs >= 2 && (!enK || q.h.length < enK.h.length)) enK = q; });
            if (enK) {
              vurgu = enK.h.slice(); secili = -1;
              kuzeyDe("Sarı kafese bak: " + enK.h.length + " farklı rakamın " + (enK.op === "×" ? "çarpımı" : "toplamı") + " <b>" + enK.t + "</b>. Hangi rakamlar olabilir? Olasılıkları ✏️ Not ile kutulara yaz, sonra satır ve sütunlarla ele.");
              ciz(); return;
            }
          }
          kuzeyDe("Burası zor bir yer! ✏️ Not'u aç, boş kutulara olabilecek rakamları yaz. Sonra iki adaylı kutulara bak: birini seçince ne oluyor?");
          ciz();
        }

        govde.addEventListener("click", function (e) {
          var h = e.target.closest(".sd-h");
          if (h) { secili = +h.getAttribute("data-j"); ciz(); return; }
          var p = e.target.closest(".sd-sayi");
          if (p) { yaz(+p.getAttribute("data-v")); return; }
          var md = e.target.closest("[data-mod]");
          if (md) {
            var a = ayarOku(); a.mod = md.getAttribute("data-mod"); ayarYaz(a);
            if (a.mod !== mod) { var y = document.getElementById("oyun-yeni"); if (y) y.click(); }
            return;
          }
          if (e.target.closest("[data-not]")) { notMod = !notMod; e.target.closest("[data-not]").setAttribute("aria-pressed", notMod); return; }
          if (e.target.closest("[data-geri]") && !bitti) {
            var g = gecmis.pop(); if (!g) return;
            deger[g[0]] = g[1]; notlar[g[0]] = g[2]; secili = g[0]; vurgu = []; hedef = -1; ciz(); return;
          }
          if (e.target.closest("[data-sor]")) { sor(); return; }
          if (e.target.closest("[data-temizle]") && !bitti) {
            gecmis = []; deger = verilen.slice(); notlar = notlar.map(function () { return 0; }); vurgu = []; hedef = -1; ciz();
          }
        });
        function tus(e) {
          if (bitti || e.metaKey || e.ctrlKey || e.altKey) return;
          var tag = (e.target.tagName || "").toLowerCase();
          if (tag === "input" || tag === "textarea" || tag === "select") return;
          var yon = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key];
          if (yon !== undefined) {
            e.preventDefault();
            var y = secili < 0 ? 0 : secili + yon;
            if (y >= 0 && y < N && !(Math.abs(yon) === 1 && Math.floor(y / n) !== Math.floor(secili / n))) { secili = y; ciz(); }
            return;
          }
          if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") { e.preventDefault(); yaz(0); return; }
          if (e.key === "n" || e.key === "N") { notMod = !notMod; govde.querySelector("[data-not]").setAttribute("aria-pressed", notMod); return; }
          if (/^[1-9]$/.test(e.key) && +e.key <= n) { e.preventDefault(); yaz(+e.key); }
        }
        document.addEventListener("keydown", tus);
        for (var j0 = 0; j0 < N; j0++) if (!verilen[j0]) { secili = j0; break; }
        ciz();
        return { dur: function () { document.removeEventListener("keydown", tus); } };
      }
    };
  }
  KB.ekle("sudoku", oyun("sudoku"));
  KB.ekle("ksudoku", oyun("ksudoku"));
  // Deneme için: üretici ve çözücü
  window.KK_SUDOKU = { geo: geo, BOY: BOY, cozumUret: cozumUret, say: say, azalt: azalt, kafesUret: kafesUret, islemYaz: islemYaz, URET: URET };
})();
