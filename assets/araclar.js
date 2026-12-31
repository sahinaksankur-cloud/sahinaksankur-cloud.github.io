// 🧰 Araçlar (27.12.2026 kullanıcı fikri): hesap makinesi, grafik çizici, Calculus araçları, birim çember, formül kartları.
// Yalnız düğmeye basınca iner (app.js → aracDugmesi) ya da hesap-makinesi.html açar. Hesap: arac-motor.js.
// Desmos'un kodu, adı, tasarımı kullanılmaz (kullanıcı kararı); yalnız AP notunda düz bağlantı var.
// Kayıt yalnız cihazda: "kk-arac-v1" → { bilim, derece, f: [3 ifade], kutup: [3 ifade], par: [x, y], sinirR, sinirT: [alt, üst], aci: "150", kart: { a: alan, k: kitle }, konu: { tyt: … } }.
(function () {
  "use strict";
  var M = window.KK_MOTOR, DEPO = "kk-arac-v1", RENK = ["--ar-1", "--ar-2", "--ar-3"];
  var ayar = { bilim: false, derece: false, f: ["", "", ""], aci: "30", kutup: ["2sin 3θ", "", ""], par: ["3cos t", "2sin t"], sinirR: ["0", "2π"], sinirT: ["0", "2π"] };
  try { var e = JSON.parse(localStorage.getItem(DEPO)); if (e) { ayar.bilim = !!e.bilim; ayar.derece = !!e.derece; if (e.f && e.f.length === 3) ayar.f = e.f.map(String); if (e.aci) ayar.aci = String(e.aci); if (e.kart && /^(tyt|ayt|calc)$/.test(e.kart.a)) ayar.kart = e.kart; if (e.konu) ayar.konu = e.konu; if (e.uzay) ayar.uzay = e.uzay; [["kutup", 3], ["par", 2], ["sinirR", 2], ["sinirT", 2]].forEach(function (a) { var v = e[a[0]]; if (v && v.length === a[1]) ayar[a[0]] = v.map(String); }); } } catch (x) {}
  function sakla() { try { localStorage.setItem(DEPO, JSON.stringify(ayar)); } catch (x) {} }
  function el(ad, sinif, ic) { var d = document.createElement(ad); if (sinif) d.className = sinif; if (ic !== undefined) d.innerHTML = ic; if (ad === "button") d.type = "button"; return d; }
  function kacis(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sayi(s) { var v; try { v = M.derle(s); } catch (x) { return NaN; } return v.sabit ? v(0) : NaN; }
  function ekle(k, s) {  // imlecin olduğu yere yaz; ▮ imleç yeri
    var a = k.selectionStart, b = k.selectionEnd, y = s.indexOf("▮"), t = s.replace("▮", "");
    k.value = k.value.slice(0, a) + t + k.value.slice(b); a += y < 0 ? t.length : y; k.setSelectionRange(a, a); k.scrollLeft = 1e5;
  }

  function piYaz(v) {  // 5π/6 gibi; tam çıkmıyorsa ondalık
    if (Math.abs(v) < 1e-9) return "0";
    for (var l = [1, 2, 3, 4, 6, 12], i = 0; i < l.length; i++) { var n = v / Math.PI * l[i], m = Math.round(n); if (m && Math.abs(n - m) < 1e-6) return (m < 0 ? "−" : "") + (Math.abs(m) === 1 ? "" : Math.abs(m)) + "π" + (l[i] > 1 ? "/" + l[i] : ""); }
    return M.yaz(v, 4);
  }

  // ---------- Hesap makinesi ----------
  var BASIT = ["C", "⌫", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", ",", "√", "="];
  var BILIM = [["sin", "sin(▮)"], ["cos", "cos(▮)"], ["tan", "tan(▮)"], ["ln", "ln(▮)"], ["log", "log(▮)"],
    ["sin⁻¹", "arcsin(▮)"], ["cos⁻¹", "arccos(▮)"], ["tan⁻¹", "arctan(▮)"], ["eˣ", "e^"], ["10ˣ", "10^"],
    ["x²", "^2"], ["xʸ", "^"], ["∛", "∛"], ["|x|", "|▮|"], ["n!", "!"], ["(", "("], [")", ")"], ["π", "π"], ["e", "e"], ["Ans", "ans", "Son sonuç"]];
  function hesap(kok) {
    kok.classList.add("ar-hesap");
    kok.innerHTML = '<div class="ar-ust"><button type="button" class="ar-hap" data-bilim></button><button type="button" class="ar-hap" data-derece></button></div>' +
      '<div class="ar-ekran"><div class="ar-gecmis" aria-label="Önceki işlemler"></div><input type="text" class="ar-giris" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="İşlem"><output class="ar-sonuc" aria-live="polite"></output><button type="button" class="ar-bag ar-cgor" data-cember hidden>Çemberde gör →</button></div>' +
      '<div class="ar-bilim"></div><div class="ar-tuslar"></div>';
    var g = kok.querySelector(".ar-giris"), s = kok.querySelector(".ar-sonuc"), gc = kok.querySelector(".ar-gecmis"), cg = kok.querySelector(".ar-cgor"), ans = 0, bitti = false;
    if (window.matchMedia("(pointer: coarse)").matches) g.setAttribute("inputmode", "none");
    var ADI = { "C": "Temizle", "⌫": "Sil", "%": "Yüzde", "÷": "Böl", "×": "Çarp", "−": "Çıkar", "+": "Topla", "√": "Karekök", "=": "Eşittir", ",": "Virgül" };
    kok.querySelector(".ar-tuslar").innerHTML = BASIT.map(function (t) { return '<button type="button" data-t="' + t + '" class="' + (/[\d,]/.test(t) ? "" : t === "=" ? "ar-esit" : "ar-islem") + '"' + (ADI[t] ? ' aria-label="' + ADI[t] + '"' : "") + ">" + t + "</button>"; }).join("");
    kok.querySelector(".ar-bilim").innerHTML = BILIM.map(function (b) { return '<button type="button" data-t="' + b[1] + '"' + (b[2] ? ' title="' + b[2] + '" aria-label="' + b[2] + '"' : "") + ">" + b[0] + "</button>"; }).join("");
    function gorunum() {
      kok.classList.toggle("bilim", ayar.bilim);
      var b = kok.querySelector("[data-bilim]"), d = kok.querySelector("[data-derece]");
      b.textContent = "Bilimsel"; b.setAttribute("aria-pressed", ayar.bilim);
      d.hidden = !ayar.bilim; d.textContent = ayar.derece ? "Açı: derece" : "Açı: radyan"; d.title = "Açı birimini değiştir";
    }
    function hesapla(son) {
      var t = g.value.trim(), v, y; s.classList.remove("ar-hata"); cg.hidden = true;
      if (!t) { s.textContent = ""; return; }
      try {
        var f = M.derle(t, { derece: ayar.bilim && ayar.derece, ans: ans }); if (!f.sabit) throw { mesaj: "Burada x kullanılmaz; grafik çiziciyi dene" };
        v = f(0); y = M.yaz(v);
        // Tek bir sin/cos/tan/cot ise aynı açı birim çemberde açılabilir
        var m = /^(?:sin|cos|tan|cot|tg|ctg)\s*(?:\(([^()]+)\)?|([^()+*\/×÷]+))$/i.exec(t), u = m && (m[1] || m[2]).trim();
        if (u && !/[!%]|ans/.test(u)) { u = ayar.bilim && ayar.derece ? (/π|pi/i.test(u) ? "" : u) : /π|pi/i.test(u) ? u : u + " rad"; if (u && !isNaN(aciOku(u))) { cg.dataset.cember = u; cg.hidden = false; } }
      } catch (x) { if (son) { s.textContent = x.mesaj || "Yazımı anlayamadım"; s.classList.add("ar-hata"); } else s.textContent = ""; return; }
      if (!son) { s.textContent = /^[\d.,\s]+$/.test(t) ? "" : "= " + y; return; }
      s.textContent = "= " + y; if (y === "tanımsız") return;
      var r = el("button", "", kacis(t) + " <b>= " + y + "</b>"); r.dataset.geri = t; r.title = "Bu işlemi yeniden yaz"; gc.appendChild(r); while (gc.children.length > 20) gc.firstChild.remove(); gc.scrollTop = 1e6;
      ans = v; bitti = true;
    }
    function bas(t) {
      if (t === "=") return hesapla(true);
      if (t === "C") { g.value = ""; bitti = false; return hesapla(); }
      if (t === "⌫") { var a = g.selectionStart, b = g.selectionEnd; if (a === b && a) a--; g.value = g.value.slice(0, a) + g.value.slice(b); g.setSelectionRange(a, a); bitti = false; return hesapla(); }
      if (bitti) { g.value = /^[+−×÷%^!]/.test(t) ? "ans" : ""; bitti = false; }
      ekle(g, t); hesapla();
    }
    kok.addEventListener("click", function (o) {
      var b = o.target.closest("button"); if (!b) return;
      if (b.dataset.cember) { ayar.aci = b.dataset.cember; sakla(); if (document.getElementById("ar-sekmeler")) location.hash = "cember"; else ac("cember"); return; }
      if (b.dataset.t) bas(b.dataset.t);
      else if (b.dataset.geri) { g.value = b.dataset.geri; bitti = false; hesapla(); }
      else if ("bilim" in b.dataset) { ayar.bilim = !ayar.bilim; sakla(); gorunum(); hesapla(); }
      else if ("derece" in b.dataset) { ayar.derece = !ayar.derece; sakla(); gorunum(); hesapla(); }
      if (!window.matchMedia("(pointer: coarse)").matches && !b.closest(".ar-ust")) g.focus();
    });
    g.addEventListener("keydown", function (o) {
      if (o.key === "Enter" || o.key === "=") { o.preventDefault(); hesapla(true); }
      else if (bitti && o.key.length === 1 && !o.metaKey && !o.ctrlKey) { g.value = /[+\-*\/%^!]/.test(o.key) ? "ans" : ""; bitti = false; }
    });
    g.addEventListener("input", function () { bitti = false; hesapla(); });
    gorunum(); return { odak: function () { if (!window.matchMedia("(pointer: coarse)").matches) g.focus(); } };
  }

  // ---------- Grafik ----------
  var ORNEK = [["sin x", "sin x"], ["x²−4", "x^2-4"], ["|x|", "|x|"], ["eˣ", "e^x"], ["ln x", "ln x"], ["1/x", "1/x"]];
  var SIMGE = [["x²", "^2"], ["xʸ", "^"], ["√", "√(▮)"], ["|x|", "|▮|"], ["π", "π"], ["sin", "sin(▮)"], ["cos", "cos(▮)"], ["tan", "tan(▮)"], ["ln", "ln(▮)"], ["eˣ", "e^"]];
  // Kutupsal ve parametrik hazır eğriler (29.12.2026 kullanıcı, Chapter 11): [ad, r | x, alt, üst] / [ad, x, y, alt, üst]
  var HAZIR = {
    r: [["Rose, 3 yaprak", "2sin 3θ"], ["Rose, 4 yaprak", "2cos 2θ"], ["Cardioid", "1 - cos θ"], ["Limaçon, iç ilmekli", "1 + 2cos θ"], ["Limaçon, çukurlu", "3/2 + cos θ"], ["Lemniscate", "r² = 4cos 2θ"], ["Çember", "2sin θ"], ["Doğru", "2sec θ"], ["Spiral", "θ/2", "0", "4π"]],
    t: [["Elips", "3cos t", "2sin t"], ["Çember", "2cos t", "2sin t"], ["Parabol", "t", "t^2", "-2", "2"], ["Doğru parçası", "-2 + 4t", "3 - 2t", "0", "1"], ["Cycloid", "t - sin t", "1 - cos t", "0", "4π"], ["Astroid", "2cos^3 t", "2sin^3 t"], ["Lissajous", "2sin 2t", "2sin 3t"]]
  };
  var SES = window.SpeechRecognition || window.webkitSpeechRecognition;  // yoksa düğme hiç çıkmaz
  function grafik(kok, calc) {
    kok.classList.add("ar-grafik");
    kok.innerHTML = '<div class="ar-sekme" role="group" aria-label="Grafik türü">' + [["y", "y = f(x)"], ["r", "Kutupsal<i>: r = f(θ)</i>"], ["t", "Parametrik<i>: x(t), y(t)</i>"]].map(function (a) { return '<button type="button" data-tur="' + a[0] + '" aria-pressed="' + (a[0] === "y") + '">' + a[1] + "</button>"; }).join("") + '<button type="button" data-uzay>3B<i>: yüzeyler</i></button></div>' +
      '<div class="ar-simge ar-hazir" role="group" aria-label="Hazır eğriler" hidden></div><div class="ar-fonk">' + [0, 1, 2].map(function (i) {
      return '<label class="ar-f" style="--r:var(' + RENK[i] + ')"><span>y =</span><input type="text" data-f="' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + (i + 1) + '. fonksiyon" placeholder="' + (i ? "" : "sin x") + '"><small role="status"></small></label>';
    }).join("") + '<button type="button" class="ar-bag" data-yeni>+ Fonksiyon ekle</button>' + (SES ? '<button type="button" class="ar-bag ar-ses" data-ses aria-pressed="false">🎤 Fonksiyonu söyle</button><p class="ar-not ar-ses-not" role="status"></p>' : "") + "</div>" +
      '<div class="ar-simge"><button type="button" data-ek="θ" hidden>θ</button>' + SIMGE.map(function (b) { return '<button type="button" data-ek="' + b[1] + '">' + b[0] + "</button>"; }).join("") + "</div>" +
      (calc ? '<div class="ar-sekme ar-ctur" role="group" aria-label="Calculus araçları"><button type="button" data-c="kok">Kökler</button><button type="button" data-c="kesisim">Kesişim</button><button type="button" data-c="turev">Türev</button><button type="button" data-c="integral">İntegral</button></div><div class="ar-calc"></div>' : "") +
      '<div class="ar-tuval"><canvas tabindex="0" role="img" aria-label="Grafik"></canvas><div class="ar-bos">Bir fonksiyon yaz ya da birini seç:<div>' + ORNEK.map(function (b) { return '<button type="button" data-or="' + b[1] + '">' + b[0] + "</button>"; }).join("") + "</div></div>" +
      '<div class="ar-yakin"><button type="button" data-z="0.6" aria-label="Yakınlaştır">+</button><button type="button" data-z="1.6667" aria-label="Uzaklaştır">−</button><button type="button" data-z="0" aria-label="Başa dön" title="Başa dön">⌂</button></div><output class="ar-iz"></output></div>' +
      '<div class="ar-surgu" hidden><div><button type="button" class="ar-hap" data-oyna>▶ Çiz</button><input type="range" min="0" max="240" value="240" aria-label="Eğri üzerinde ilerle"></div><p class="ar-nokta" role="status"></p><p><label><span data-harf>θ</span>: <input data-u="0"></label><label>… <input data-u="1"></label></p></div>' +
      '<details class="ar-pencere"><summary>Eksen aralığı</summary><div><label>x: <input data-p="0" inputmode="text"></label><label>… <input data-p="1"></label><label>y: <input data-p="2"></label><label>… <input data-p="3"></label></div></details>' +
      (calc ? '<p class="ar-not">AP sınavındaki hesap makinesi Desmos’tur. Sınavdan önce onunla da çalış: <a href="https://www.desmos.com/calculator" target="_blank" rel="noopener">desmos.com</a></p>' : "");
    var tuval = kok.querySelector("canvas"), c = tuval.getContext("2d"), kutu = kok.querySelector(".ar-tuval"), iz = kok.querySelector(".ar-iz");
    var giris = [].slice.call(kok.querySelectorAll("[data-f]")), f = [null, null, null], son = giris[0], W = 0, H = 0, istek = 0;
    var o = { x: 0, y: 0, k: 40 }, oran = 1, imlec = null;  // merkez, 1 birim = k piksel; oran: y ölçeği / x ölçeği
    var is = null, sec = 0, nokta = 1, sinir = ["0", "1"], noktalar = [], alan = null, teget = null;

    var tur = "y", son1 = 240, oyun = 0;  // tur: y | r (kutupsal) | t (parametrik); son1: sürgü (0–240)
    function X(x) { return W / 2 + (x - o.x) * o.k; } function Y(y) { return H / 2 - (y - o.y) * o.k * oran; }
    function xx(p) { return o.x + (p - W / 2) / o.k; } function yy(p) { return o.y - (p - H / 2) / (o.k * oran); }
    function r(ad) { return getComputedStyle(kok).getPropertyValue(ad).trim(); }
    function adim(k) { var h = 44 / k, u = Math.pow(10, Math.floor(Math.log10(h))), m = h / u; return u * (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1); }
    function trigli() { return f.some(function (g) { return g && g.trig; }); }
    function eksenYazi(v, pi) {
      if (!pi) return M.yaz(v, 6);
      var n = Math.round(v / (Math.PI / 6)), p = 6; [2, 3].forEach(function (q) { while (n % q === 0 && p % q === 0) { n /= q; p /= q; } });
      return (n < 0 ? "−" : "") + (Math.abs(n) === 1 ? "" : Math.abs(n)) + "π" + (p > 1 ? "/" + p : "");
    }
    function piAdim(k) { return [Math.PI / 6, Math.PI / 3, Math.PI / 2, Math.PI, 2 * Math.PI, 4 * Math.PI].filter(function (a) { return a * k >= 46; })[0]; }

    function ciz() {
      istek = 0; if (!W) return;
      var d = window.devicePixelRatio || 1; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
      c.font = "12px Inter, system-ui, sans-serif"; c.lineWidth = 1;
      var pi = tur === "y" && trigli() && piAdim(o.k) && o.k > 8, ax = pi && tur === "y" ? piAdim(o.k) : adim(o.k), ay = adim(o.k * oran), i, p, v;
      var yaziY = Math.min(Math.max(Y(0), 0), H - 18), yaziX = Math.min(Math.max(X(0), 30), W - 4), soluk = r("--muted"), cizgi = r("--border");
      c.strokeStyle = cizgi; c.beginPath(); if (tur === "r") kutupAg(ay); else {
      for (i = Math.ceil(xx(0) / ax); (v = i * ax) <= xx(W); i++) { p = Math.round(X(v)) + .5; c.moveTo(p, 0); c.lineTo(p, H); }
      for (i = Math.ceil(yy(H) / ay); (v = i * ay) <= yy(0); i++) { p = Math.round(Y(v)) + .5; c.moveTo(0, p); c.lineTo(W, p); } }
      c.stroke();
      c.strokeStyle = soluk; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, Y(0)); c.lineTo(W, Y(0)); c.moveTo(X(0), 0); c.lineTo(X(0), H); c.stroke();
      if (alan) boya();
      if (tur === "y") f.forEach(function (g, i) { if (g) egri(g, r(RENK[i])); }); else yollar().forEach(yolCiz);
      if (teget) { c.strokeStyle = r("--ar-t"); c.lineWidth = 2; c.beginPath(); c.moveTo(0, Y(teget.y + teget.m * (xx(0) - teget.x))); c.lineTo(W, Y(teget.y + teget.m * (xx(W) - teget.x))); c.stroke(); }
      function yazi(t, x, y, h) { c.textAlign = h; c.lineWidth = 4; c.strokeStyle = r("--surface"); c.strokeText(t, x, y); c.fillText(t, x, y); }
      c.fillStyle = soluk; c.textBaseline = "top";
      for (i = Math.ceil(xx(0) / ax); (v = i * ax) <= xx(W); i++) if (i) yazi(eksenYazi(v, pi), Math.min(Math.max(X(v), 12), W - 12), yaziY + 4, "center");
      c.textBaseline = "middle";
      for (i = Math.ceil(yy(H) / ay); (v = i * ay) <= yy(0); i++) if (i && Y(v) > 8 && Y(v) < H - 8) yazi(M.yaz(v, 6), yaziX - 5, Y(v), "right");
      noktalar.forEach(function (n) { c.fillStyle = r("--surface"); c.strokeStyle = r("--ar-t"); c.lineWidth = 3; c.beginPath(); c.arc(X(n[0]), Y(n[1]), n[2] || 5, 0, 7); c.fill(); c.stroke(); });
      if (tur !== "y") gezen(yazi);
      if (imlec) { c.fillStyle = r(RENK[imlec.i]); c.beginPath(); c.arc(X(imlec.x), Y(imlec.y), 5, 0, 7); c.fill(); }
    }
    // Kutupsal ve parametrik (Chapter 11). Eğri = { n: t → [x, y], i: renk sırası }; sürgüye kadar koyu, kalanı soluk.
    function aralik() { return (tur === "r" ? ayar.sinirR : ayar.sinirT).map(sayi); }
    function simdi() { var a = aralik(); return a[0] + (a[1] - a[0]) * son1 / 240; }
    function kutup(R, t) { return [R * Math.cos(t), R * Math.sin(t)]; }
    function yollar() {
      if (tur === "t") return f[0] && f[1] ? [{ i: 0, n: function (t) { return [f[0](t), f[1](t)]; } }] : [];
      var l = [];
      f.forEach(function (g, i) {
        if (!g) return;
        l.push({ i: i, aci: g.aci, n: function (t) { return kutup(g(t), t); } });
        if (g.kare) l.push({ i: i, n: function (t) { return kutup(-g(t), t); } });  // r² = … : r = −√ dalı
      });
      return l;
    }
    function kutupAg(h) {
      var x = X(0), y = Y(0), ic = x > 0 && x < W && y > 0 && y < H, uz = Math.hypot(Math.max(x, W - x), Math.max(y, H - y));
      var enaz = ic ? 0 : Math.hypot(Math.max(0, -x, x - W), Math.max(0, -y, y - H)), a, R;
      for (a = Math.max(1, Math.floor(enaz / o.k / h)); (R = a * h * o.k) <= uz; a++) { c.moveTo(x + R, y); c.arc(x, y, R, 0, 2 * Math.PI); }
      for (a = 0; a < 12; a++) { c.moveTo(x, y); c.lineTo(x + uz * Math.cos(a * Math.PI / 6), y - uz * Math.sin(a * Math.PI / 6)); }
    }
    function gorunen(n) { return isFinite(n[0]) && isFinite(n[1]); }
    function yolCiz(e) {
      var a = aralik(), renk = r(RENK[e.i]); c.strokeStyle = renk; c.lineWidth = 2.5; c.lineJoin = "round";
      if (e.aci !== undefined) {  // θ = sabit: kutuptan geçen doğru
        var u = (W + H) * 2 / o.k + Math.hypot(o.x, o.y), p = kutup(u, e.aci); c.beginPath(); c.moveTo(X(-p[0]), Y(-p[1])); c.lineTo(X(p[0]), Y(p[1])); c.stroke(); return;
      }
      if (son1 < 240) { c.globalAlpha = .22; yol(e.n, a[0], a[1]); c.globalAlpha = 1; }
      if (son1) yol(e.n, a[0], simdi());
    }
    function yol(n, a, b) {
      var N = Math.min(12000, Math.max(1200, Math.ceil((b - a) * 200))), SN = 20 * (W + H), on = null, ot = a, i;
      function nok(t) { var q = n(t); return gorunen(q) ? [Math.max(-SN, Math.min(SN, X(q[0]))), Math.max(-SN, Math.min(SN, Y(q[1])))] : null; }
      function ara(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
      function kopuk(t, p, u, q) {
        var ilk = ara(p, q); if (ilk < 24) return false;
        for (var j = 0; j < 24; j++) { var m = (t + u) / 2, s = nok(m); if (!s) return true; if (ara(p, s) > ara(s, q)) { u = m; q = s; } else { t = m; p = s; } }
        return ara(p, q) > ilk * .3;
      }
      function uc(iyi, kotu) { for (var j = 0; j < 40; j++) { var m = (iyi + kotu) / 2; if (nok(m)) iyi = m; else kotu = m; } return nok(iyi); }
      c.beginPath();
      for (i = 0; i <= N; i++) {
        var t = a + (b - a) * i / N, q = nok(t), w;
        if (!q) { if (on) { w = uc(ot, t); c.lineTo(w[0], w[1]); } }
        else {
          if (!on) { w = i ? uc(t, ot) : q; c.moveTo(w[0], w[1]); c.lineTo(q[0], q[1]); }
          else if (kopuk(ot, on, t, q)) c.moveTo(q[0], q[1]); else c.lineTo(q[0], q[1]);
        }
        on = q; ot = t;
      }
      c.stroke();
    }
    function gezen(yazi) {  // sürgüdeki nokta; kutupsalda θ ışını, parametrikte yön oku ile başlangıç ve bitiş
      var t = simdi(), l = yollar(), x0 = X(0), y0 = Y(0), R, i, q;
      if (tur === "r") {
        R = Math.min(W, H) / 2 - 13; c.fillStyle = r("--muted"); c.textBaseline = "middle";
        for (i = 1; i < 12; i++) if (i % 3) { q = [x0 + R * Math.cos(i * Math.PI / 6), y0 - R * Math.sin(i * Math.PI / 6)]; if (q[0] > 14 && q[0] < W - 14 && q[1] > 8 && q[1] < H - 8 && !(q[0] > W - 126 && q[1] < 48)) yazi(piYaz(i * Math.PI / 6), q[0], q[1], "center"); }
        if (son1 < 240) { c.strokeStyle = r("--ar-t"); c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + (W + H) * Math.cos(t), y0 - (W + H) * Math.sin(t)); c.stroke(); c.setLineDash([]); }
      } else if (l[0]) {
        var a = aralik(), p = l[0].n(a[0]), s = l[0].n(a[1]); c.fillStyle = r("--muted"); c.textBaseline = "bottom";
        if (gorunen(p) && gorunen(s)) {
          var ayni = Math.hypot(p[0] - s[0], p[1] - s[1]) * o.k < 3;
          [[p, ayni ? "başlangıç = bitiş" : "başlangıç"], ayni ? null : [s, "bitiş"]].forEach(function (z) { if (!z) return; var gx = X(z[0][0]), gy = Y(z[0][1]); c.fillStyle = r(RENK[0]); c.beginPath(); c.arc(gx, gy, 3.5, 0, 7); c.fill(); c.fillStyle = r("--muted"); yazi(z[1], Math.max(52, Math.min(W - 52, gx)), gy - 9, "center"); });
        }
      }
      if (son1 < 240) l.forEach(function (e) {
        if (e.aci !== undefined) return; q = e.n(t); if (!gorunen(q)) return; var gx = X(q[0]), gy = Y(q[1]); c.fillStyle = c.strokeStyle = r(RENK[e.i]);
        if (tur === "r") { c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(gx, gy); c.stroke(); }
        else {
          var h = (aralik()[1] - aralik()[0]) * 1e-4, v = e.n(t + h), b = Math.atan2(-(v[1] - q[1]), v[0] - q[0]);
          if (gorunen(v) && (v[0] !== q[0] || v[1] !== q[1])) { c.beginPath(); c.moveTo(gx + 17 * Math.cos(b), gy + 17 * Math.sin(b)); c.lineTo(gx + 9 * Math.cos(b + 2), gy + 9 * Math.sin(b + 2)); c.lineTo(gx + 9 * Math.cos(b - 2), gy + 9 * Math.sin(b - 2)); c.fill(); }
        }
        c.beginPath(); c.arc(gx, gy, 5.5, 0, 7); c.fill(); c.strokeStyle = r("--surface"); c.lineWidth = 1.5; c.stroke();
      });
    }
    var srg = kok.querySelector(".ar-surgu"), cubuk = srg.querySelector("[type=range]"), snr = [].slice.call(srg.querySelectorAll("[data-u]"));
    function noktaYaz() {
      if (tur === "y") return; cubuk.value = son1;
      var t = simdi(), l = [], neg = false, h = tur === "r" ? "θ" : "t"; function s(v) { return M.yaz(Math.abs(v) < 1e-12 ? 0 : v, 4); }
      if (tur === "t") { if (f[0] && f[1]) l.push("x = <b>" + s(f[0](t)) + "</b> &nbsp; y = <b>" + s(f[1](t)) + "</b>"); }
      else f.forEach(function (g, i) {
        if (!g || g.aci !== undefined) return; var R = g(t), q = kutup(R, t); if (R < -1e-12) neg = true;
        l.push('<span style="color:var(' + RENK[i] + ')">r = <b>' + (g.kare && R > 1e-12 ? "±" : "") + s(R) + "</b></span>" + (isFinite(R) && !g.kare ? " &nbsp; <span class=\"ar-xy\">(x ; y) = (" + s(q[0]) + " ; " + s(q[1]) + ")</span>" : ""));
      });
      var pili = /π|pi/i.test((tur === "r" ? ayar.sinirR : ayar.sinirT).join("")) || tur === "r";
      srg.querySelector(".ar-nokta").innerHTML = h + " = <b>" + (pili ? piYaz(t) : M.yaz(t, 4)) + "</b>" + (tur === "r" ? " (" + M.yaz(t * 180 / Math.PI, 4) + "°)" : "") + " &nbsp; " + l.join("<br>") + (neg ? '<br><span class="ar-not">r negatif: nokta, ışının ters tarafında.</span>' : "");
    }
    function dur() { cancelAnimationFrame(oyun); oyun = 0; srg.querySelector("[data-oyna]").textContent = "▶ Çiz"; }
    function oyna() {
      if (oyun) return dur(); if (son1 >= 240) son1 = 0;
      var bas = performance.now() - son1 / 240 * 9000; srg.querySelector("[data-oyna]").textContent = "⏸ Durdur";
      oyun = requestAnimationFrame(function adim1(z) { son1 = Math.max(0, Math.min(240, (z - bas) / 9000 * 240)); noktaYaz(); yenile(); if (son1 < 240) oyun = requestAnimationFrame(adim1); else dur(); });
    }
    cubuk.addEventListener("input", function () { dur(); son1 = +cubuk.value; noktaYaz(); yenile(); });
    snr.forEach(function (g) {
      g.oninput = function () {
        var v = snr.map(function (q) { return sayi(q.value); }), kotu = v.some(function (a) { return !isFinite(a); }) || v[0] >= v[1]; snr.forEach(function (q) { q.classList.toggle("ar-kotu", kotu); });
        if (kotu) return; ayar[tur === "r" ? "sinirR" : "sinirT"] = snr.map(function (q) { return q.value; }); sakla(); noktaYaz(); yenile();
      };
    });
    function sigdir() {  // eğriyi çerçeveye oturt; sonsuza giden kollar ölçüyü bozmasın
      var a = aralik(), l = [], i; yollar().forEach(function (e) { if (e.aci === undefined) for (i = 0; i <= 600; i++) { var q = e.n(a[0] + (a[1] - a[0]) * i / 600); if (gorunen(q)) l.push(q); } });
      o = { x: 0, y: 0, k: Math.max(W, 260) / 12 }; oran = 1; if (!l.length) return;
      var b = l.map(function (q) { return Math.hypot(q[0], q[1]); }).sort(function (x, y) { return x - y; }), enb = b[b.length - 1], orta = b[Math.floor(b.length / 2)]; if (enb > 12 * orta && orta) enb = 3 * orta;
      if (!enb) return;
      if (tur === "r") { o.k = .37 * Math.min(W, H) / enb; return; }
      l = l.filter(function (q) { return Math.hypot(q[0], q[1]) <= enb * 1.0001; }); var xs = l.map(function (q) { return q[0]; }).concat(0), ys = l.map(function (q) { return q[1]; }).concat(0);
      var x1 = Math.min.apply(0, xs), x2 = Math.max.apply(0, xs), y1 = Math.min.apply(0, ys), y2 = Math.max.apply(0, ys);
      o = { x: (x1 + x2) / 2, y: (y1 + y2) / 2, k: Math.min(W * .78 / (x2 - x1 || 1e-9), (H - 46) * .74 / (y2 - y1 || 1e-9)) }; o.y += 23 / o.k;  // üstte düğmelere yer
    }
    function turSec(a) {
      dur(); tur = a; son1 = 240; imlec = null; iz.textContent = ""; noktalar = []; alan = teget = null; son = giris[0];
      kok.querySelectorAll("[data-tur]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.tur === a); });
      var hz = kok.querySelector(".ar-hazir"); hz.hidden = a === "y"; hz.innerHTML = (HAZIR[a] || []).map(function (h, i) { return '<button type="button" data-hz="' + i + '">' + h[0] + "</button>"; }).join("");
      srg.hidden = a === "y"; kok.querySelector(".ar-pencere").hidden = a !== "y"; kok.querySelector('[data-ek="θ"]').hidden = a !== "r";
      kok.querySelectorAll("[data-ses], .ar-ses-not").forEach(function (b) { b.hidden = a !== "y"; }); if (dinle) dinle.abort();
      if (calc) kok.querySelectorAll(".ar-ctur, .ar-calc").forEach(function (b) { b.hidden = a !== "y"; });
      srg.querySelector("[data-harf]").textContent = a === "r" ? "θ" : "t"; if (a !== "y") snr.forEach(function (g, i) { g.value = ayar[a === "r" ? "sinirR" : "sinirT"][i]; g.classList.remove("ar-kotu"); });
      kok.querySelector("[data-yeni]").textContent = a === "r" ? "+ Eğri ekle" : "+ Fonksiyon ekle"; satirlar.n = 1; doldur(); basa();
    }
    function hazirAc(h) {
      dur(); son1 = 240; var s = tur === "r" ? 2 : 3, k = tur === "r" ? "sinirR" : "sinirT"; ayar[k] = [h[s] || "0", h[s + 1] || "2π"]; snr.forEach(function (g, i) { g.value = ayar[k][i]; g.classList.remove("ar-kotu"); });
      if (tur === "r") ayar.kutup = [h[1], "", ""]; else ayar.par = [h[1], h[2]]; satirlar.n = 1; doldur(); basa();
    }
    function egri(g, renk) {
      c.strokeStyle = renk; c.lineWidth = 2.5; c.lineJoin = "round"; c.beginPath();
      var ox = null, oy = NaN, p, x, y, kalem = false, SN = 20 * H + 2000;
      function kirp(v) { return Math.max(-SN, Math.min(SN, v)); }
      function kopuk(a, ya, b, yb) {  // sıçrama yarılandıkça küçülmüyorsa grafik kopuktur
        var ilk = Math.abs(yb - ya); if (ilk < 24) return false;
        for (var i = 0; i < 24; i++) { var m = (a + b) / 2, ym = Y(g(m)); if (!isFinite(ym)) return true; if (Math.abs(ym - ya) > Math.abs(yb - ym)) { b = m; yb = ym; } else { a = m; ya = ym; } }
        return Math.abs(yb - ya) > ilk * 0.3;
      }
      for (p = -1; p <= W + 1; p += 0.5) {
        x = xx(p); y = Y(g(x));
        if (!isFinite(y)) {
          if (kalem && isFinite(oy)) { var u = uc(ox, x); c.lineTo(X(u), kirp(Y(g(u)))); }
          kalem = false;
        } else {
          if (!kalem) { if (ox !== null && !isFinite(oy) && isNaN(oy)) { var w = uc(x, ox); c.moveTo(X(w), kirp(Y(g(w)))); c.lineTo(p, kirp(y)); } else c.moveTo(p, kirp(y)); }
          else if (kopuk(ox, oy, x, y)) c.moveTo(p, kirp(y)); else c.lineTo(p, kirp(y));
          kalem = true;
        }
        ox = x; oy = y;
      }
      c.stroke();
      function uc(iyi, kotu) { for (var i = 0; i < 40; i++) { var m = (iyi + kotu) / 2; if (isFinite(g(m))) iyi = m; else kotu = m; } return iyi; }
    }
    function boya() {
      var g = alan.g, a = X(alan.a), b = X(alan.b), p, y; if (a > b) { p = a; a = b; b = p; }
      a = Math.max(a, 0); b = Math.min(b, W);
      ["--ar-art", "--ar-eks"].forEach(function (renk, eksi) {
        c.fillStyle = r(renk); c.beginPath(); c.moveTo(a, Y(0));
        for (p = a; ; p = Math.min(p + 0.5, b)) { y = M.duzgun(g, xx(p)); c.lineTo(p, Y(isFinite(y) ? (eksi ? Math.min(y, 0) : Math.max(y, 0)) : 0)); if (p >= b) break; }
        c.lineTo(b, Y(0)); c.fill();
      });
      c.strokeStyle = r("--ar-t"); c.setLineDash([5, 4]); c.lineWidth = 1.5; c.beginPath(); [alan.a, alan.b].forEach(function (x) { c.moveTo(X(x), 0); c.lineTo(X(x), H); }); c.stroke(); c.setLineDash([]);
    }
    function yenile() { if (!istek) istek = requestAnimationFrame(ciz); }
    function degisti() { pencereYaz(); if (is === "kok" || is === "kesisim") { clearTimeout(degisti.s); degisti.s = setTimeout(calcHesap, 120); } yenile(); }

    // Fonksiyon satırları
    function oku(i) {
      var t = giris[i].value.trim(), m = giris[i].parentNode.querySelector("small"); m.textContent = "";
      f[i] = null; if (i < ifade().length) ifade()[i] = giris[i].value; sakla();
      if (t) try { f[i] = tur === "r" ? kutupOku(t) : M.derle(t, tur === "t" ? { degisken: "t" } : null); } catch (x) { m.textContent = x.mesaj || "Yazımı anlayamadım"; }
      kok.querySelector(".ar-bos").hidden = tur !== "y" || giris.some(function (g) { return g.value.trim(); }); imlec = null; iz.textContent = "";
      if (tur === "r") giris[i].parentNode.querySelector("span").textContent = f[i] && (f[i].kare || f[i].aci !== undefined) ? "" : "r =";
      if (calc && tur === "y") calcCiz(); noktaYaz(); yenile();
    }
    function ifade() { return tur === "y" ? ayar.f : tur === "r" ? ayar.kutup : ayar.par; }
    function kutupOku(t) {  // r = …, r² = …, θ = sabit
      var m = /^\s*(θ|theta|teta)\s*=(.*)$/i.exec(t), g, h;
      if (m) { h = sayi(m[2]); if (!isFinite(h)) throw { mesaj: "θ = π/4 gibi bir sayı yaz" }; g = function () { return NaN; }; g.aci = h; return g; }
      m = /^\s*r\s*(?:²|\^\s*2)\s*=(.*)$/i.exec(t); h = M.derle(m ? m[1] : t, { degisken: "θ" }); if (!m) return h;
      g = function (x) { var v = h(x); return Math.abs(v) < 1e-14 ? 0 : Math.sqrt(v); }; g.kare = true; return g;
    }
    function doldur() {
      var l = ifade(), ad = tur === "y" ? ["y =", "y =", "y ="] : tur === "r" ? ["r =", "r =", "r ="] : ["x =", "y =", ""], or = tur === "y" ? "sin x" : tur === "r" ? "2sin 3θ" : "";
      giris.forEach(function (g, i) { g.value = l[i] || ""; g.placeholder = i ? "" : or; g.parentNode.querySelector("span").textContent = ad[i]; g.parentNode.style.setProperty("--r", "var(" + RENK[tur === "t" ? 0 : i] + ")"); });
      satirlar(); [0, 1, 2].forEach(oku);
    }
    function satirlar() {
      if (tur === "t") { giris.forEach(function (g, i) { g.parentNode.hidden = i > 1; }); kok.querySelector("[data-yeni]").hidden = true; return; }
      var acik = Math.max(1, giris.reduce(function (n, g, i) { return g.value.trim() ? i + 1 : n; }, 0), satirlar.n || 1); satirlar.n = acik;
      giris.forEach(function (g, i) { g.parentNode.hidden = i >= acik; }); kok.querySelector("[data-yeni]").hidden = acik > 2;
    }
    satirlar.n = 1;
    giris.forEach(function (g, i) { g.onfocus = function () { son = g; }; g.oninput = function () { oku(i); }; });

    // Pencere
    var pen = [].slice.call(kok.querySelectorAll("[data-p]"));
    function pencereYaz() { if (pen.indexOf(document.activeElement) >= 0) return;[xx(0), xx(W), yy(H), yy(0)].forEach(function (v, i) { pen[i].value = M.yaz(v, 4).replace("−", "-"); }); }
    pen.forEach(function (p) {
      p.onchange = function () {
        var v = pen.map(function (q) { return sayi(q.value); }); if (v.some(isNaN) || v[0] >= v[1] || v[2] >= v[3]) { p.classList.add("ar-kotu"); return; }
        pen.forEach(function (q) { q.classList.remove("ar-kotu"); });
        o.k = W / (v[1] - v[0]); oran = H / (v[3] - v[2]) / o.k; o.x = (v[0] + v[1]) / 2; o.y = (v[2] + v[3]) / 2; p.blur(); degisti();
      };
    });
    function yakinlas(z, px, py) {
      var x = xx(px), y = yy(py), k = Math.min(1e7, Math.max(1e-4, o.k / z)); o.k = k; o.x = x - (px - W / 2) / k; o.y = y + (py - H / 2) / (k * oran); degisti();
    }
    function basa() { o = { x: 0, y: 0, k: Math.max(W, 260) / 12 }; oran = 1; if (tur !== "y") sigdir(); degisti(); }

    // Dokunma: sürükle, iki parmakla yakınlaştır; türevde noktayı sürükle
    var el2 = {}, surukle = false;
    tuval.addEventListener("pointerdown", function (e) {
      tuval.setPointerCapture(e.pointerId); el2[e.pointerId] = [e.offsetX, e.offsetY];
      surukle = tur === "y" && is === "turev" && f[sec] && Object.keys(el2).length === 1 && Math.abs(e.offsetX - X(nokta)) < 26 && (!isFinite(f[sec](nokta)) || Math.abs(e.offsetY - Y(f[sec](nokta))) < 34);
    });
    tuval.addEventListener("pointermove", function (e) {
      var n = Object.keys(el2), es = el2[e.pointerId], y = [e.offsetX, e.offsetY];
      if (!es) { if (e.pointerType === "mouse") izle(y); return; }
      if (surukle) { nokta = yuvarla(xx(y[0])); calcHesap(); var g = kok.querySelector("[data-x0]"); if (g) g.value = M.yaz(nokta, 6).replace("−", "-"); }
      else if (n.length === 2) {
        var b = el2[n[0] === String(e.pointerId) ? n[1] : n[0]], u = Math.hypot(es[0] - b[0], es[1] - b[1]), v = Math.hypot(y[0] - b[0], y[1] - b[1]);
        el2[e.pointerId] = y; if (u > 10 && v > 10) yakinlas(u / v, (y[0] + b[0]) / 2, (y[1] + b[1]) / 2); return;
      } else { o.x -= (y[0] - es[0]) / o.k; o.y += (y[1] - es[1]) / (o.k * oran); degisti(); }
      el2[e.pointerId] = y;
    });
    ["pointerup", "pointercancel"].forEach(function (a) { tuval.addEventListener(a, function (e) { if (e.pointerType !== "mouse" && Object.keys(el2).length === 1 && !surukle) izle([e.offsetX, e.offsetY]); delete el2[e.pointerId]; surukle = false; }); });
    tuval.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { imlec = null; iz.textContent = ""; yenile(); } });
    tuval.addEventListener("wheel", function (e) { e.preventDefault(); yakinlas(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.006), e.offsetX, e.offsetY); }, { passive: false });
    tuval.addEventListener("keydown", function (e) {
      var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (k) { e.preventDefault(); if (tur === "y" && is === "turev" && k[0]) { nokta = yuvarla(nokta + k[0] * 10 / o.k); calcCiz(); } else { o.x += k[0] * 40 / o.k; o.y += k[1] * 40 / (o.k * oran); degisti(); } }
      if (e.key === "+" || e.key === "-") yakinlas(e.key === "+" ? 0.8 : 1.25, W / 2, H / 2);
    });
    function yuvarla(x) { var a = Math.pow(10, Math.floor(Math.log10(4 / o.k))), y = Math.round(x / a) * a; return Math.abs(y - Math.round(y)) < 5 / o.k ? Math.round(y) : +y.toPrecision(10); }
    function izle(p) {
      if (tur !== "y") return;
      var x = yuvarla(xx(p[0])), en = null; f.forEach(function (g, i) { if (!g) return; var y = g(x), u = Math.abs(Y(y) - p[1]); if (isFinite(y) && u < 30 && (!en || u < en.u)) en = { i: i, x: x, y: y, u: u }; });
      imlec = en; iz.textContent = en ? "(" + M.yaz(en.x, 6) + " ; " + M.yaz(en.y, 6) + ")" : ""; yenile();
    }

    // Calculus
    var pano = kok.querySelector(".ar-calc");
    function dolu() { return [0, 1, 2].filter(function (i) { return f[i]; }); }
    function secici() { var l = dolu(); return l.length < 2 ? "" : '<select data-sec aria-label="Fonksiyon">' + l.map(function (i) { return '<option value="' + i + '"' + (i === sec ? " selected" : "") + ">y = " + kacis(giris[i].value) + "</option>"; }).join("") + "</select> "; }
    function calcCiz() {
      if (!calc) return;
      kok.querySelectorAll("[data-c]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.c === is); });
      if (!f[sec]) sec = dolu()[0] || 0;
      var h = "";
      if (is === "turev") h = secici() + '<label>x = <input data-x0 value="' + M.yaz(nokta, 6).replace("−", "-") + '"></label><p class="ar-cevap" role="status"></p><p class="ar-not">Noktayı grafikte sürükle, teğet birlikte döner.</p>';
      else if (is === "integral") h = secici() + '<label>Alt sınır <input data-s="0" value="' + kacis(sinir[0]) + '"></label><label>Üst sınır <input data-s="1" value="' + kacis(sinir[1]) + '"></label><p class="ar-cevap" role="status"></p>';
      else if (is === "kok") h = secici() + '<p class="ar-cevap" role="status"></p>';
      else if (is) h = '<p class="ar-cevap" role="status"></p>';
      pano.innerHTML = h; calcHesap();
    }
    function calcHesap() {
      if (!calc || !is || tur !== "y") return;
      noktalar = []; alan = teget = null; var g = f[sec], t = "", cv = pano.querySelector(".ar-cevap"); if (!cv) return;
      function liste(l) { return l.slice(0, 12).join(" &nbsp; ") + (l.length > 12 ? " … (" + l.length + " tane)" : ""); }
      var EK = '<span class="ar-not">Yalnız ekranda görünen aralığa bakılır.</span>';
      if (!g) t = "Önce yukarıya bir fonksiyon yaz.";
      else if (is === "kok") {
        var k = M.kokler(g, xx(0), xx(W));
        if (k.hep) t = "Fonksiyon bu aralıkta hep 0."; else { noktalar = k.l.map(function (x) { return [x, 0]; }); t = (k.l.length ? liste(k.l.map(function (x) { return "x = <b>" + M.yaz(x, 7) + "</b>"; })) : "Bu aralıkta kök yok.") + EK; }
      } else if (is === "kesisim") {
        var d = dolu(), l = [];
        if (d.length < 2) t = "Kesişim için iki fonksiyon gerekir. “Fonksiyon ekle”ye bas."; else {
          var ayni = false;
          d.forEach(function (a, i) { d.slice(i + 1).forEach(function (b) { var q = M.kokler(function (x) { return f[a](x) - f[b](x); }, xx(0), xx(W)); if (q.hep) ayni = true; q.l.forEach(function (x) { l.push([x, f[a](x)]); }); }); });
          l.sort(function (a, b) { return a[0] - b[0]; }); noktalar = l; t = (ayni ? "İki grafik bu aralıkta üst üste. " : "") + (l.length ? liste(l.map(function (n) { return "<b>(" + M.yaz(n[0], 7) + " ; " + M.yaz(n[1], 7) + ")</b>"; })) : ayni ? "" : "Bu aralıkta kesişim yok.") + EK;
        }
      } else if (is === "turev") {
        var y = g(nokta), v = M.turev(g, nokta); if (isFinite(y)) noktalar = [[nokta, y, 7]];
        if (v.yok) t = kacis(v.yok);
        else {
          teget = { x: nokta, y: y, m: v.v }; var n = y - v.v * nokta; if (Math.abs(n) < 1e-9) n = 0;
          var mx = v.v === 0 ? "" : (v.v === 1 ? "" : v.v === -1 ? "−" : M.yaz(v.v, 6)) + "x", nn = n === 0 && mx ? "" : mx ? (n < 0 ? " − " : " + ") + M.yaz(Math.abs(n), 6) : M.yaz(n, 6);
          t = "f′(" + M.yaz(nokta, 6) + ") = <b>" + M.yaz(v.v, 7) + "</b><br>Teğet: y = " + mx + nn;
        }
      } else {
        var a = sayi(sinir[0]), b = sayi(sinir[1]);
        if (isNaN(a) || isNaN(b)) t = "Sınırlara sayı yaz (örnek: 0, 2, π/2)."; else {
          var q = M.integral(g, a, b); if (q.yok) t = kacis(q.yok); else {
            alan = { g: g, a: a, b: b }; t = '∫<span class="ar-int"><span>' + kacis(sinir[1]) + "</span><span>" + kacis(sinir[0]) + "</span></span> f(x) dx = <b>" + M.yaz(q.v, 8) + "</b>";
            var m = M.integral(function (x) { return Math.abs(g(x)); }, a, b); if (!m.yok && Math.abs(m.v - Math.abs(q.v)) > 1e-6 * Math.max(1, m.v)) t += "<br>Boyalı alanların toplamı: <b>" + M.yaz(m.v, 8) + "</b>";
          }
        }
      }
      cv.innerHTML = t; yenile();
    }
    if (pano) {
      pano.addEventListener("input", function (e) {
        var t = e.target;
        if (t.dataset.s) { sinir[+t.dataset.s] = t.value; calcHesap(); }
        else if ("x0" in t.dataset) { var v = sayi(t.value); if (!isNaN(v)) { nokta = v; calcHesap(); } }
        else if ("sec" in t.dataset) { sec = +t.value; calcHesap(); }
      });
    }
    kok.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var d = b.dataset;
      if ("uzay" in d) { if (kok.closest(".ar-panel")) ac("uzay"); else location.hash = "uzay"; }
      else if (d.tur) { if (d.tur !== tur) turSec(d.tur); }
      else if (d.hz) hazirAc(HAZIR[tur][+d.hz]);
      else if ("oyna" in d) oyna();
      else if ("ses" in d) sesle();
      else if (d.ek) { ekle(son, d.ek); son.focus(); oku(+son.dataset.f); }
      else if (d.or) { giris[0].value = d.or; oku(0); }
      else if ("yeni" in d) { satirlar.n++; satirlar(); giris[satirlar.n - 1].focus(); }
      else if (d.z !== undefined) { if (+d.z) yakinlas(+d.z, W / 2, H / 2); else basa(); }
      else if (d.c) { is = is === d.c ? null : d.c; noktalar = []; alan = teget = null; calcCiz(); yenile(); }
    });
    // 🎤 "sinüs x", "x kare eksi dört" → fonksiyon satırı. Sesi tarayıcının kendi hizmeti yazıya çevirir.
    // Yalnız düğmeye basınca açılır; 5 sn ses gelmezse, konuşma bitince ya da en geç 12 sn sonra kapanır. Kendiliğinden yeniden açılmaz (kullanıcı, 27.12.2026).
    var dinle = null, sure = 0, enson = 0, basis = 0;
    function gizli() { if (document.hidden && dinle) dinle.abort(); }
    document.addEventListener("visibilitychange", gizli);
    function sesle() {
      var b = kok.querySelector("[data-ses]"), n = kok.querySelector(".ar-ses-not"), hedef = giris.indexOf(son);
      if (Date.now() - basis < 500) return; basis = Date.now();  // çift dokunma tek basış sayılır
      if (dinle) { dinle.abort(); n.textContent = ""; return; }
      function bitti() { clearTimeout(sure); clearTimeout(enson); dinle = null; b.setAttribute("aria-pressed", "false"); b.textContent = "🎤 Fonksiyonu söyle"; }
      function sus() { if (dinle) { dinle.abort(); n.textContent = "Ses gelmedi, mikrofonu kapattım. Yeniden söylemek için düğmeye bas."; } bitti(); }
      dinle = new SES(); dinle.lang = "tr-TR"; dinle.continuous = false;
      dinle.onspeechstart = function () { clearTimeout(sure); }; dinle.interimResults = false; dinle.maxAlternatives = 5;
      dinle.onresult = function (e) {
        var l = [].slice.call(e.results[0]), t = null; l.some(function (a) { var y = M.sozden(a.transcript); try { M.derle(y); t = y; return true; } catch (x) { return false; } });
        if (t === null) { n.textContent = "“" + l[0].transcript + "” duydum ama fonksiyona çeviremedim. Yeniden söyle ya da yaz."; return; }
        n.textContent = "“" + l[0].transcript + "” duydum."; giris[hedef].value = t; oku(hedef);
      };
      dinle.onerror = function (e) { if (e.error === "aborted") return; n.textContent = e.error === "not-allowed" ? "Mikrofona izin verilmedi. Fonksiyonu yazabilirsin." : e.error === "no-speech" ? "Ses duymadım, yeniden dene." : "Bu tarayıcıda ses tanıma çalışmadı. Fonksiyonu yazabilirsin."; };
      dinle.onend = bitti; n.textContent = "Dinliyorum… Örnek: “sinüs x” ya da “x kare eksi dört”. Sesini tarayıcının kendi hizmeti yazıya çevirir."; b.setAttribute("aria-pressed", "true"); b.textContent = "⏹ Durdur";
      sure = setTimeout(sus, 5000); enson = setTimeout(sus, 12000);
      try { dinle.start(); } catch (x) { bitti(); }
    }
    function boy() {
      var g = kutu.clientWidth, y = kutu.clientHeight, d = window.devicePixelRatio || 1; if (!g || !y || (g === W && y === H)) return;
      var ilk = !W; if (!ilk) o.k *= g / W; W = g; H = y; tuval.width = g * d; tuval.height = y * d; if (ilk) basa(); else degisti();
    }
    var goz = new ResizeObserver(boy); goz.observe(kutu);
    var koyu = window.matchMedia("(prefers-color-scheme: dark)"); koyu.addEventListener("change", yenile);
    if (calc) is = "kok"; doldur(); boy();
    return { odak: function () { if (!window.matchMedia("(pointer: coarse)").matches) giris[0].focus(); }, kapat: function () { dur(); document.removeEventListener("visibilitychange", gizli); clearTimeout(sure); clearTimeout(enson); if (dinle) dinle.abort(); goz.disconnect(); koyu.removeEventListener("change", yenile); } };
  }

  // ---------- Birim çember (27.12.2026 kullanıcı tarifi) ----------
  // Açı sürüklenmez, YAZILIR. cos x ekseninde, sin y ekseninde, tan x = 1, cot y = 1 doğrusu üzerinde görünür.
  var KOK = { 0: "0", 30: "1/2", 45: "√2/2", 60: "√3/2", 90: "1" }, TKOK = { 0: "0", 30: "√3/3", 45: "1", 60: "√3" };
  function aciOku(s) {  // "150", "150°" → derece; içinde π ya da "rad" varsa radyan
    var t = String(s).trim().toLowerCase(), rad = /π|pi|rad/.test(t), v = sayi(t.replace(/rad(yan)?|derece|°/g, "").trim());
    if (!isFinite(v)) return NaN; v = rad ? v * 180 / Math.PI : v; if (Math.abs(v) > 36000) return NaN;
    return Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v;
  }
  function trig(d) {  // değerler + özel açılarda köklü yazılış; tanımsız = null
    var m = ((d % 360) + 360) % 360, r = m * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), o = {};
    if (m % 90 === 0) { s = Math.round(s); c = Math.round(c); }
    o.sin = s; o.cos = c; o.tan = c === 0 ? null : s / c; o.cot = s === 0 ? null : c / s;
    var q = m % 180, a = q > 90 ? 180 - q : q, ozel = a in KOK;
    function y(v, k) { return v === null ? "tanımsız" : ozel ? (k === "0" ? "0" : (v < 0 ? "−" : "") + k) : "≈ " + M.yaz(v, 4); }
    o.y = { sin: y(s, KOK[a]), cos: y(c, KOK[90 - a]), tan: y(o.tan, TKOK[a]), cot: y(o.cot, TKOK[90 - a]) }; o.m = m; return o;
  }
  function radYaz(d) {
    if (d === 0) return "0"; if (d % 1) return M.yaz(d * Math.PI / 180, 4) + " radyan";
    var n = Math.abs(d), p = 180, a = n, b = p; while (b) { var t = a % b; a = b; b = t; } n /= a; p /= a;
    return (d < 0 ? "−" : "") + (n === 1 ? "" : n) + "π" + (p > 1 ? "/" + p : "");
  }
  function cember(kok) {
    kok.classList.add("ar-cmb");
    kok.innerHTML = '<label class="ar-f" style="--r:var(--accent)"><span>Açı =</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="150 ya da 5π/6"><small role="status"></small></label>' +
      '<div class="ar-sekme" role="group" aria-label="Hazır açılar">' + [0, 30, 45, 60, 90, 120, 135, 150, 180, 270].map(function (a) { return '<button type="button" data-aci="' + a + '">' + a + "°</button>"; }).join("") + '<button type="button" data-pi>π</button></div>' +
      '<div class="ar-cmb-cizim"></div><div class="ar-deger" aria-live="polite"></div><p class="ar-cmb-soz"></p><p class="ar-not">150 yazarsan derece, 5π/6 yazarsan radyan sayılır.</p>';
    var g = kok.querySelector("input"), h = kok.querySelector("small"), kutu = kok.querySelector(".ar-cmb-cizim"), dg = kok.querySelector(".ar-deger"), sz = kok.querySelector(".ar-cmb-soz"), d = 30;
    var R = { cos: "--ar-1", sin: "--ar-3", tan: "--ar-2", cot: "--ar-t" };
    function ciz() {
      var W = kutu.clientWidth, H = kutu.clientHeight, t = trig(d), S = 6.2; if (!W || !H) return;
      var tv = t.tan !== null && Math.abs(t.tan) <= S, cv = t.cot !== null && Math.abs(t.cot) <= S, ty = tv ? t.tan : 0, cx = cv ? t.cot : 0;
      var x0 = Math.min(-1.2, cx - .15), x1 = Math.max(1.2, cx + .15), y0 = Math.min(-1.2, ty - .15), y1 = Math.max(1.2, ty + .15);
      var sol = 12, sag = 84, ust = 28, alt = 14, k = Math.min((W - sol - sag) / (x1 - x0), (H - ust - alt) / (y1 - y0));
      var ox = sol + (W - sol - sag - k * (x1 - x0)) / 2 - x0 * k, oy = ust + (H - ust - alt - k * (y1 - y0)) / 2 + y1 * k, p = [];
      function X(x) { return +(ox + x * k).toFixed(2); } function Y(y) { return +(oy - y * k).toFixed(2); }
      function cizgi(a, b, c, e, renk, w, ek) { p.push('<line x1="' + X(a) + '" y1="' + Y(b) + '" x2="' + X(c) + '" y2="' + Y(e) + '" style="stroke:var(' + renk + ')" stroke-width="' + w + '"' + (ek || "") + "/>"); }
      function yazi(x, y, s, renk, yer, ek) { p.push('<text x="' + x + '" y="' + y + '" text-anchor="' + (yer || "start") + '" style="fill:var(' + renk + ')"' + (ek || "") + ">" + s + "</text>"); }
      function nokta(x, y, renk) { p.push('<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5" style="fill:var(' + renk + ');stroke:var(--surface)" stroke-width="2"/>'); }
      var kes = ' stroke-dasharray="5 4"', B = ' class="ar-b"', sx = (W - ox) / k, dx = -ox / k, sy = oy / k, dy = (oy - H) / k;
      cizgi(dx, 0, sx, 0, "--muted", 1); cizgi(0, dy, 0, sy, "--muted", 1);
      cizgi(1, dy, 1, sy, "--ar-2", 1.2, ' opacity=".6"'); cizgi(dx, 1, sx, 1, "--ar-t", 1.2, ' opacity=".6"');
      yazi(X(1) + 5, H - 5, "x = 1", "--ar-2"); yazi(4, Y(1) - 5, "y = 1", "--ar-t");
      p.push('<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="' + k + '" fill="none" style="stroke:var(--text)" stroke-width="1.6"/>');
      // Işın: açının yönü düz, geriye uzantısı kesik çizgi
      var c = t.cos, s = t.sin, u = 1.12; if (tv && c > 0) u = Math.max(u, 1 / c); if (cv && s > 0) u = Math.max(u, 1 / s);
      if (t.tan === null || t.cot === null || (!tv && c > 0) || (!cv && s > 0)) u = 9;
      var z = 0; if (tv && c < 0) z = Math.max(z, -1 / c); if (cv && s < 0) z = Math.max(z, -1 / s); if ((!tv && c < 0) || (!cv && s < 0)) z = 9;
      cizgi(0, 0, c * u, s * u, "--text", 1.8); if (z) cizgi(0, 0, -c * z, -s * z, "--text", 1.4, kes);
      cizgi(c, s, c, 0, "--ar-3", 1.3, kes); cizgi(c, s, 0, s, "--ar-1", 1.3, kes);
      // Açı yayı (kalan açı; tam turlar aşağıda yazıyla)
      if (t.m) { var q = Math.min(.24 * k, 30), e = t.m * Math.PI / 180; p.push('<path d="M' + (X(0) + q) + " " + Y(0) + " A" + q + " " + q + " 0 " + (t.m > 180 ? 1 : 0) + " 0 " + (X(0) + q * Math.cos(e)).toFixed(2) + " " + (Y(0) - q * Math.sin(e)).toFixed(2) + '" fill="none" style="stroke:var(--accent)" stroke-width="2.5"/>'); }
      cizgi(0, 0, c, 0, "--ar-1", 5, ' stroke-linecap="round"'); cizgi(0, 0, 0, s, "--ar-3", 5, ' stroke-linecap="round"');
      if (tv) cizgi(1, 0, 1, ty, "--ar-2", 5, ' stroke-linecap="round"'); if (cv) cizgi(0, 1, cx, 1, "--ar-t", 5, ' stroke-linecap="round"');
      nokta(c, s, "--text"); nokta(c, 0, "--ar-1"); nokta(0, s, "--ar-3"); if (tv) nokta(1, ty, "--ar-2"); if (cv) nokta(cx, 1, "--ar-t");
      yazi(X(c / 2), Y(0) + (s < 0 ? -9 : 17), "cos", "--ar-1", "middle", B); yazi(X(0) + (c < 0 ? 9 : -9), Y(s / 2) + 4, "sin", "--ar-3", c < 0 ? "start" : "end", B);
      if (tv) yazi(X(1) + 10, Y(ty) + (Math.abs(ty - 1) < .12 ? 17 : ty === 0 ? -7 : 5), "tan = " + t.y.tan.replace("≈ ", ""), "--ar-2", "start", B);
      else if (t.tan !== null) yazi(X(1) + 8, t.tan > 0 ? 16 : H - 22, "tan " + (t.tan > 0 ? "↑" : "↓"), "--ar-2", "start", B);
      if (cv) yazi(X(cx), Y(1) - 11, "cot = " + t.y.cot.replace("≈ ", ""), "--ar-t", X(cx) < 50 ? "start" : "middle", B);
      else if (t.cot !== null) yazi(t.cot > 0 ? W - 6 : 50, Y(1) - 11, t.cot > 0 ? "cot →" : "← cot", "--ar-t", t.cot > 0 ? "end" : "start", B);
      kutu.innerHTML = '<svg width="' + W + '" height="' + H + '" role="img" aria-label="Birim çemberde ' + M.yaz(d, 6) + ' derece">' + p.join("") + "</svg>";
    }
    function yenile() {
      var t = trig(d), ad = M.yaz(d, 6) + "°", tur = (d - t.m) / 360, sinir = t.m % 90 === 0, l = [];
      dg.innerHTML = ["sin", "cos", "tan", "cot"].map(function (a) { return '<div style="--r:var(' + R[a] + ')"><span>' + a + "</span><b>" + t.y[a] + "</b></div>"; }).join("");
      l.push("<b>" + ad + " = " + radYaz(d) + "</b> · " + (sinir ? "eksen üzerinde" : (Math.floor(t.m / 90) + 1) + ". bölge"));
      if (tur) l.push(ad + ", " + M.yaz(t.m, 6) + "° ile aynı yerdedir: " + M.yaz(t.m, 6) + "° " + (tur > 0 ? "+ " : "− ") + Math.abs(tur) + " tam tur.");
      if (t.tan === null) l.push("tan tanımsız: ışın x = 1 doğrusuna paralel, onu hiç kesmez.");
      else if (t.cot === null) l.push("cot tanımsız: ışın y = 1 doğrusuna paralel, onu hiç kesmez.");
      else if (t.cos < 0 && t.sin < 0) l.push("Işın geriye uzatılır; x = 1 ve y = 1 doğrularını artı tarafta keser. tan ve cot artıdır.");
      else if (t.cos < 0) l.push("Işın x = 1 doğrusuna doğru geriye uzatılır ve onu eksenin altında keser. tan bu yüzden eksidir.");
      else if (t.sin < 0) l.push("Işın y = 1 doğrusuna doğru geriye uzatılır ve onu eksenin solunda keser. cot bu yüzden eksidir.");
      sz.innerHTML = l.join("<br>");
      [].forEach.call(kok.querySelectorAll("[data-aci]"), function (b) { b.setAttribute("aria-pressed", +b.dataset.aci === d); }); ciz();
    }
    function oku() {
      if (!g.value.trim()) { h.textContent = ""; return; }
      var v = aciOku(g.value); if (isNaN(v)) { h.textContent = "Açıyı 150, −45 ya da π/3 gibi yaz"; return; }
      h.textContent = ""; d = v; ayar.aci = g.value; sakla(); yenile();
    }
    g.addEventListener("input", oku);
    kok.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if ("pi" in b.dataset) { ekle(g, "π"); g.focus(); } else g.value = b.dataset.aci; oku(); });
    var goz = new ResizeObserver(ciz); goz.observe(kutu);
    g.value = isNaN(aciOku(ayar.aci)) ? "30" : ayar.aci; oku();
    return { odak: function () { if (!window.matchMedia("(pointer: coarse)").matches) { g.focus(); g.select(); } }, kapat: function () { goz.disconnect(); } };
  }

  // ---------- Formül ve teorem kartları (27.12.2026 kullanıcı: kısa hatırlatma) ----------
  // Veri data/kartlar.js yalnız araç açılınca iner. Alan öğrenciye yeniden sorulmaz: kk-kitle-v1 (+ kk-kitle-alt).
  var ALAN = { tyt: "TYT", ayt: "AYT", calc: "Calculus" }, BURASI = (document.currentScript && document.currentScript.src) || "assets/araclar.js", SURUM = BURASI.split("?")[1] || "", kartSoz = null;
  function depo(a) { try { return localStorage.getItem(a) || ""; } catch (x) { return ""; } }
  function sade(s) { return String(s).toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f’']/g, "").replace(/ı/g, "i"); }
  function kartYukle() {
    if (!kartSoz) kartSoz = window.KK_KART ? Promise.resolve() : new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "data/kartlar.js" + (SURUM ? "?" + SURUM : ""); s.onload = ok; s.onerror = function () { kartSoz = null; no(); }; document.head.appendChild(s); });
    return kartSoz;
  }
  function mat(s) {  // {pay//payda} ^{} _{} √{} ∛{} → HTML
    var i = 0;
    function grup() { var b = 1, a = ++i; while (i < s.length && b) { if (s[i] === "{") b++; else if (s[i] === "}") b--; i++; } return s.slice(a, i - 1); }
    function bol(g) { for (var j = 0, b = 0; j < g.length; j++) { if (g[j] === "{") b++; else if (g[j] === "}") b--; else if (!b && g[j] === "/" && g[j + 1] === "/") return [g.slice(0, j), g.slice(j + 2)]; } return null; }
    var h = "";
    while (i < s.length) {
      var c = s[i], n = s[i + 1];
      if (c === "{") { var g = grup(), k = bol(g); h += k ? '<span class="kesir"><span>' + mat(k[0]) + "</span><span>" + mat(k[1]) + "</span></span>" : mat(g); }
      else if (/[∫Σ∮∬∭]/.test(c) && n === "_") {
        i += 2; var alt = grup(), ust = ""; if (s[i] === "^" && s[i + 1] === "{") { i++; ust = grup(); }
        h += '<span class="ar-im">' + c + "</span>" + (ust ? '<span class="ar-int"><span>' + mat(ust) + "</span><span>" + mat(alt) + "</span></span>" : "<sub>" + mat(alt) + "</sub>");
      } else if ((c === "^" || c === "_") && n === "{") { i++; var e = c === "^" ? "sup" : "sub"; h += "<" + e + ">" + mat(grup()) + "</" + e + ">"; }
      else if ((c === "√" || c === "∛") && n === "{") { i++; h += (c === "∛" ? '<sup class="ar-der">3</sup>' : "") + '<span class="ar-kok"><svg viewBox="0 0 10 20" preserveAspectRatio="none" role="img" aria-label="karekök"><path d="M.5 12L2.500 11L5.500 19L9.900 .6"/></svg><span>' + mat(grup()) + "</span></span>"; }
      else { h += kacis(c); i++; }
    }
    return h;
  }
  function kartOku(alan) {
    var l = [], konu = "", k = null;
    window.KK_KART[alan].split("\n").forEach(function (s) {
      if (!s) return;
      if (s.slice(0, 3) === "## ") { konu = s.slice(3); return; }
      if (s.slice(0, 2) === "* ") { var p = s.slice(2).split("|").map(function (x) { return x.trim(); }); k = { alan: alan, konu: konu, ad: p[0], ders: p[1], ciz: p[2], ara: sade([p[0], p[3], konu].join(" ")), s: [] }; l.push(k); return; }
      k.s.push(s);
    });
    return l;
  }
  function kartAlani() {  // önce sayfa, sonra bu araçtaki son seçim, sonra "Sen hangisisin?"
    var a = location.pathname + location.search + location.hash, kt = depo("kk-kitle-v1");
    if (/liste=calc|#universite|#ap\b/.test(a)) return "calc";
    if (/liste=yks-ayt|#ayt/.test(a)) return "ayt";
    if (/liste=yks-tyt|#tyt/.test(a)) return "tyt";
    if (ayar.kart && ayar.kart.k === kt) return ayar.kart.a;
    if (kt === "uni" || (kt === "sinav" && depo("kk-kitle-alt") === "uluslararasi")) return "calc";
    return kt === "lise" || kt === "sinav" ? "tyt" : "";
  }
  function kartlar(kok) {
    kok.classList.add("ar-krt"); kok.innerHTML = '<p class="ar-not">Kartlar açılıyor…</p>';
    var alan = kartAlani(), konu = "", ic = null, hepsi = {};
    function kart(k) {
      var no = 0, on = k.alan === "calc" ? "universite/calculus-" + k.ders.split(".")[0] : k.alan + "/" + window.KK_KART_KITAP[k.alan][k.ders.split(".")[0] - 1];
      return '<article class="ar-k"><h3>' + kacis(k.ad) + '</h3><div class="ar-k-ic"><div>' + k.s.map(function (s) {
        var t = s.slice(0, 2), y = mat(s.slice(2));
        return t === "+ " ? '<p class="ar-k-m"><b>' + (++no) + ".</b><span>" + y + "</span></p>" : t === "> " ? '<p class="ar-k-s"><b>Sonuç:</b> ' + y + "</p>" : t === "! " ? '<p class="ar-k-d"><b>Dikkat:</b> ' + y + "</p>" : "<p>" + mat(s).replace(/ {2}(\([^]*\))$/, ' <span class="ar-k-k">$1</span>') + "</p>";
      }).join("") + "</div>" + (k.ciz ? '<svg class="ar-k-c" viewBox="0 0 160 116" aria-hidden="true">' + window.KK_KART_CIZIM[k.ciz] + "</svg>" : "") + "</div>" +
        (k.ders ? '<a href="kitaplar.html#' + on + "/" + k.ders + '">Dersine git →</a>' : "") + "</article>";
    }
    function liste() {
      var q = sade(ic.g.value).split(/\s+/).filter(Boolean), l, bas = "";
      if (q.length) ic.s.selectedIndex = -1; else ic.s.value = konu;
      function bul(a) { return hepsi[a].filter(function (k) { return q.every(function (w) { return k.ara.indexOf(w) >= 0; }); }); }
      if (q.length) {
        l = bul(alan);
        if (!l.length) Object.keys(ALAN).some(function (a) { l = bul(a); if (l.length) bas = ALAN[a] + " kartlarında bulundu:"; return l.length; });
        if (!l.length) bas = "Bu kelimeyle kart bulunamadı. Daha kısa bir kelime dene.";
      } else l = hepsi[alan].filter(function (k) { return k.konu === konu; });
      ic.l.innerHTML = (bas ? '<p class="ar-not">' + bas + "</p>" : "") + l.map(kart).join(""); ic.l.scrollTop = 0;
    }
    function sor() {
      kok.innerHTML = '<p><strong>Hangi kartları istersin?</strong></p><div class="ar-sekme">' + Object.keys(ALAN).map(function (a) { return '<button type="button" data-alan="' + a + '">' + ALAN[a] + "</button>"; }).join("") + "</div>";
    }
    function sec(a, elle) {
      alan = a; if (elle) { ayar.kart = { a: a, k: depo("kk-kitle-v1") }; sakla(); }
      var kn = []; hepsi[a].forEach(function (k) { if (kn.indexOf(k.konu) < 0) kn.push(k.konu); });
      var es = ayar.konu && ayar.konu[a]; konu = kn.indexOf(es) >= 0 ? es : kn[0];
      var gor = a === "calc" ? ["calc"] : ["tyt", "ayt"], ob = a === "calc" ? ["tyt", "TYT / AYT kartları →"] : ["calc", "Calculus kartları →"];
      kok.innerHTML = '<div class="ar-sekme ar-krt-ust">' + gor.map(function (x) { return '<button type="button" data-alan="' + x + '" aria-pressed="' + (x === a) + '">' + ALAN[x] + "</button>"; }).join("") + '<button type="button" class="ar-bag" data-alan="' + ob[0] + '">' + ob[1] + "</button></div>" +
        '<div class="ar-krt-sec"><select aria-label="Konu">' + kn.map(function (x) { return "<option" + (x === konu ? " selected" : "") + ">" + kacis(x) + "</option>"; }).join("") + '</select><input type="search" placeholder="Ara: ' + (a === "calc" ? "Rolle, IVT" : a === "ayt" ? "kök formülü" : "koni, EBOB") + '" aria-label="Kart ara" autocomplete="off"></div><div class="ar-krt-l" tabindex="-1"></div>';
      ic = { s: kok.querySelector("select"), g: kok.querySelector("input"), l: kok.querySelector(".ar-krt-l") };
      ic.s.onchange = function () { konu = ic.s.value; ic.g.value = ""; (ayar.konu = ayar.konu || {})[alan] = konu; sakla(); liste(); };
      ic.g.oninput = liste; liste();
    }
    kok.addEventListener("click", function (e) { var b = e.target.closest("[data-alan]"); if (b) sec(b.dataset.alan, true); else if ((b = e.target.closest(".ar-k a")) && /kitaplar\.html$/.test(location.pathname)) { e.preventDefault(); location.hash = b.hash; location.reload(); } });
    kartYukle().then(function () { Object.keys(ALAN).forEach(function (a) { hepsi[a] = kartOku(a); }); if (alan) sec(alan); else sor(); }).catch(function () { kok.innerHTML = "<p>Kartlar açılamadı. İnternetini kontrol edip yeniden dene.</p>"; });
    return { odak: function () {} };
  }

  // ---------- 3 boyutlu çizim (arac-3b.js, yalnız açılınca iner) ----------
  function uzay(kok) {
    var ic = null, bitti = false; kok.innerHTML = "<p>Açılıyor…</p>";
    function basla() { if (!bitti) ic = window.KK_3B(kok, { ayar: ayar, sakla: sakla, ekle: ekle, sayi: sayi, piYaz: piYaz }); }
    if (window.KK_3B) basla(); else { var s = document.createElement("script"); s.src = BURASI.replace(/araclar\.js/, "arac-3b.js"); s.onload = basla; s.onerror = function () { kok.innerHTML = "<p>Çizim açılamadı. İnternetini kontrol edip yeniden dene.</p>"; }; document.head.appendChild(s); }
    return { odak: function () {}, kapat: function () { bitti = true; if (ic) ic.kapat(); } };
  }

  // ---------- Menü ve pencere ----------
  var ARAC = {
    hesap: { ikon: "🧮", ad: "Hesap Makinesi", not: "Basit ve bilimsel", kur: hesap },
    grafik: { ikon: "📈", ad: "Grafik Çizici", not: "Fonksiyon, kutupsal ve parametrik eğri", kur: function (k) { return grafik(k, false); } },
    calculus: { ikon: "∫", ad: "Calculus Araçları", not: "Kök, kesişim, türev, integral", kur: function (k) { return grafik(k, true); } },
    uzay: { ikon: "🧊", ad: "3 Boyutlu Çizim", not: "Yüzeyler, kesitler, uzay eğrileri", kur: uzay },
    cember: { ikon: "◯", ad: "Birim Çember", not: "Açıyı yaz; sin, cos, tan, cot gör", kur: cember },
    kart: { ikon: "🗂", ad: "Formül ve Teorem Kartları", not: "Bu formül neydi? Kısa hatırlatma", kur: kartlar }
  };
  var acik = null, menuEl = null, dugme = null;
  function menuKapat(odak) { if (!menuEl) return; menuEl.remove(); menuEl = null; if (dugme) { dugme.setAttribute("aria-expanded", "false"); if (odak) dugme.focus(); } }
  function menu(b) {
    dugme = b; if (menuEl) return menuKapat();
    menuEl = el("div", "ar-menu", Object.keys(ARAC).map(function (a) { return '<button type="button" data-a="' + a + '"><span aria-hidden="true">' + ARAC[a].ikon + "</span><span><strong>" + ARAC[a].ad + "</strong><small>" + ARAC[a].not + "</small></span></button>"; }).join(""));
    menuEl.onclick = function (e) { var x = e.target.closest("button"); if (x) { menuKapat(); ac(x.dataset.a); } };
    document.body.appendChild(menuEl); b.setAttribute("aria-expanded", "true"); menuEl.querySelector("button").focus({ preventScroll: true });
  }
  document.addEventListener("pointerdown", function (e) { if (menuEl && !menuEl.contains(e.target) && !(dugme && dugme.contains(e.target))) menuKapat(); });
  document.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; if (menuEl) menuKapat(true); else if (acik && acik.p.contains(document.activeElement)) kapat(); });
  function kapat() { if (!acik) return; if (acik.i.kapat) acik.i.kapat(); acik.p.remove(); acik = null; if (dugme) dugme.focus({ preventScroll: true }); }
  function ac(a) {
    if (acik) { var es = acik.p.style.cssText; if (acik.i.kapat) acik.i.kapat(); acik.p.remove(); }
    var p = el("section", "ar-panel ar-" + a, '<header><strong><span aria-hidden="true">' + ARAC[a].ikon + "</span> " + ARAC[a].ad + '</strong><button type="button" class="ar-kapat" aria-label="Kapat">✕</button></header><div class="ar-govde"></div>');
    p.setAttribute("aria-label", ARAC[a].ad); document.body.appendChild(p);
    if (es) p.style.cssText = es.replace(/(width|height):[^;]*;?/g, "");
    acik = { p: p, i: ARAC[a].kur(p.querySelector(".ar-govde")) };
    var b = p.querySelector("header"), t = null; p.querySelector(".ar-kapat").onclick = kapat;
    b.onpointerdown = function (e) { if (e.target.closest("button") || window.innerWidth <= 640) return; var r = p.getBoundingClientRect(); t = [e.clientX - r.left, e.clientY - r.top]; b.setPointerCapture(e.pointerId); };
    b.onpointermove = function (e) { if (!t) return; p.style.left = Math.max(60 - p.offsetWidth, Math.min(window.innerWidth - 60, e.clientX - t[0])) + "px"; p.style.top = Math.max(0, Math.min(window.innerHeight - 44, e.clientY - t[1])) + "px"; p.style.right = p.style.bottom = "auto"; };
    b.onpointerup = b.onpointercancel = function () { t = null; };
    acik.i.odak();
  }
  window.KK_ARAC = { menu: menu, ac: ac, kapat: kapat, kur: function (a, kok) { return ARAC[a].kur(kok); } };
})();
