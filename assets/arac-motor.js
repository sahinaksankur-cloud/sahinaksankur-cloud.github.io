// 🧮 Araçların hesap motoru (27.12.2026): yazılan ifadeyi okur, sayıya ve grafiğe çevirir. eval yoktur; bütün kod bizimdir.
// KK_MOTOR.derle("sin 2x + x^2") → f(x). Hata: {mesaj}. Ondalık virgül de nokta da olur.
(function () {
  "use strict";
  var FN = {
    sin: 1, cos: 1, tan: 1, cot: 1, sec: 1, csc: 1, arcsin: 1, arccos: 1, arctan: 1, arccot: 1, ln: 1, log: 1, sqrt: 1, cbrt: 1, abs: 1, exp: 1, sgn: 1
  };
  var ES = { tg: "tan", ctg: "cot", cotg: "cot", cosec: "csc", asin: "arcsin", acos: "arccos", atan: "arctan", karekök: "sqrt", karekok: "sqrt", kök: "sqrt", kok: "sqrt", "√": "sqrt", "∛": "cbrt", mutlak: "abs" };
  var ADLAR = Object.keys(FN).concat(Object.keys(ES), ["pi", "π", "ans", "x", "e"]).sort(function (a, b) { return b.length - a.length; });
  var UST = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function hata(m) { throw { mesaj: m }; }

  // deg: "uzay" → x, y, z ayrı ayrı değişken, fonksiyon f([x, y, z]) olur. "θ" (kutupsal) ya da "t" (parametrik) verilirse değişken odur, x yazılmaz; ağaçta yine {d: "x"} olur.
  var HARF = { "θ": ["θ", "theta", "teta", "t"], t: ["t"], uzay: ["x", "y", "z"] };
  function parcala(s, deg) {
    var harf = HARF[deg] || [], adlar = deg ? harf.concat(ADLAR).sort(function (a, b) { return b.length - a.length; }) : ADLAR;
    s = s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/[−–—]/g, "-").replace(/[×·∙]/g, "*").replace(/[÷:]/g, "/").replace(/\*\*/g, "^")
      .replace(deg === "uzay" ? /^$/ : deg ? /^\s*[rxy]\s*(\(\s*(θ|theta|teta|t)\s*\))?\s*=/ : /^\s*(y|f\s*\(\s*x\s*\))\s*=/, "")
      .replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (m) { return "^(" + m.replace("⁻", "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return UST.indexOf(c); }) + ")"; });
    var t = [], i = 0;
    while (i < s.length) {
      var c = s[i], m;
      if (/\s/.test(c)) { i++; continue; }
      if ((m = /^(\d+([.,]\d*)?|[.,]\d+)/.exec(s.slice(i)))) { t.push({ n: parseFloat(m[0].replace(",", ".")) }); i += m[0].length; continue; }
      if ("+-*/^()|!%".indexOf(c) >= 0) { t.push({ i: c }); i++; continue; }
      var ad = adlar.filter(function (a) { return s.substr(i, a.length) === a; })[0];
      if (!ad) hata(c === "=" ? "Eşittir işareti olmadan yaz" : "“" + c + "” işaretini tanımadım");
      if (deg && deg !== "uzay" && ad === "x") hata("Burada x yerine " + deg + " yaz");
      i += ad.length; ad = harf.indexOf(ad) >= 0 ? (deg === "uzay" ? ad : "x") : ES[ad] || ad;
      if (ad === "log" && (m = /^_?\(?(\d+)\)?(?=\s*[(xyztθ])/.exec(s.slice(i))) && (s[i] === "_" || s[i] !== "(")) { t.push({ f: "log", taban: +m[1] }); i += m[0].length; continue; }
      t.push(FN[ad] ? { f: ad } : { d: ad === "pi" ? "π" : ad });
    }
    return t;
  }

  // Ağaç: sayı {n}, değişken {d}, işlem {o, a, b}, fonksiyon {f, a, taban}
  function agac(s, deg) {
    var t = parcala(s, deg), p = 0, mutlak = 0;
    if (!t.length) hata("Boş");
    function bak(i) { return t[p] && t[p].i === i; }
    function toplam() {
      var a = carpim();
      while (bak("+") || bak("-")) { var o = t[p++].i, b = carpim(); a = b.o === "%" ? { o: "*", a: a, b: { o: o, a: { n: 1 }, b: b } } : { o: o, a: a, b: b }; }
      return a;
    }
    function baslar(q) { return q && (q.n !== undefined || q.d || q.f || q.i === "(" || (q.i === "|" && !mutlak)); }
    function carpim() {
      var a = isaretli();
      for (;;) {
        if (bak("*") || bak("/")) { var o = t[p++].i; a = { o: o, a: a, b: isaretli() }; }
        else if (baslar(t[p])) { if (t[p].n !== undefined && t[p - 1].n !== undefined) hata("İki sayı yan yana kaldı"); a = { o: "*", a: a, b: us() }; }
        else return a;
      }
    }
    function isaretli() { if (bak("-")) { p++; return { o: "neg", a: isaretli() }; } if (bak("+")) { p++; return isaretli(); } return us(); }
    function us() {
      var a = son();
      if (bak("^")) { p++; return { o: "^", a: a, b: isaretli() }; }
      return a;
    }
    function son() { var a = atom(); while (bak("!") || bak("%")) a = { o: t[p++].i, a: a }; return a; }
    function atom() {
      var q = t[p++];
      if (!q) hata("İfade yarım kaldı");
      if (q.n !== undefined || q.d) return q;
      if (q.i === "(") { var es = mutlak; mutlak = 0; var a = toplam(); mutlak = es; if (!bak(")")) hata("Parantez kapanmamış"); p++; return a; }
      if (q.i === "|") { mutlak++; var m = toplam(); if (!bak("|")) hata("Mutlak değer çizgisi kapanmamış"); p++; mutlak--; return { f: "abs", a: m }; }
      if (q.f) return fonk(q);
      return hata(q.i === ")" ? "Fazladan parantez var" : "“" + q.i.replace("*", "×").replace("/", "÷") + "” işaretinden önce sayı yok");
    }
    function fonk(q) {
      var kuvvet = null, r;
      if (bak("^")) { p++; kuvvet = bak("-") ? isaretli() : son(); }  // sin^2 x, sin^-1 x
      if (!t[p]) hata("“" + q.f.replace("sqrt", "√") + "” içine ne yazılacak?");
      if (q.f === "sqrt" || q.f === "cbrt" || bak("(")) r = bak("-") ? isaretli() : atom();
      else if (bak("-")) { p++; r = { o: "neg", a: arg() }; }
      else r = arg();
      if (kuvvet && kuvvet.o === "neg" && kuvvet.a.n === 1) {
        if (!FN["arc" + q.f]) hata("Bu fonksiyonun tersini tanımıyorum");
        return { f: "arc" + q.f, a: r };
      }
      r = { f: q.f, a: r, taban: q.taban };
      return kuvvet ? { o: "^", a: r, b: kuvvet } : r;
    }
    function arg() {  // sin 2x → sin(2x); sin x cos x → sin(x)·cos(x)
      var a = us();
      while (t[p] && (t[p].n !== undefined || t[p].d)) a = { o: "*", a: a, b: us() };
      if (bak("/") && t[p - 1].d === "π" && t[p + 1] && t[p + 1].n !== undefined) { p++; a = { o: "/", a: a, b: us() }; }  // sin π/6
      return a;
    }
    var a = toplam();
    if (p < t.length) hata(t[p].i === ")" ? "Fazladan parantez var" : "Yazımı anlayamadım");
    return a;
  }

  function sabitMi(a) { return !a || (!/^[xyz]$/.test(a.d) && (!a.a || sabitMi(a.a)) && (!a.b || sabitMi(a.b))); }
  function faktoriyel(n) { if (n < 0 || n !== Math.floor(n) || n > 170) return NaN; for (var r = 1, i = 2; i <= n; i++) r *= i; return r; }
  function kuvvet(a, b) {  // negatif sayının tek dereceli kökü gerçektir: (−8)^(1/3) = −2
    if (a < 0 && b !== Math.floor(b)) {
      for (var q = 3; q < 16; q += 2) { var p = b * q; if (Math.abs(p - Math.round(p)) < 1e-12) return (Math.round(p) % 2 ? -1 : 1) * Math.pow(-a, b); }
      return NaN;
    }
    if (a === 0 && b === 0) return NaN;
    return Math.pow(a, b);
  }
  // Sinüs ve kosinüs özel açılarda tam çıksın (sin π = 0)
  function sn(x) { var r = Math.sin(x); return Math.abs(r) < 4e-16 * Math.max(1, Math.abs(x)) ? 0 : r; }
  function cs(x) { var r = Math.cos(x); return Math.abs(r) < 4e-16 * Math.max(1, Math.abs(x)) ? 0 : r; }
  function bol(a, b) { return a / b; }
  var IC = {
    sin: sn, cos: cs, tan: function (x) { return bol(sn(x), cs(x)); }, cot: function (x) { return bol(cs(x), sn(x)); },
    sec: function (x) { return 1 / cs(x); }, csc: function (x) { return 1 / sn(x); },
    arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, arccot: function (x) { return Math.PI / 2 - Math.atan(x); },
    ln: function (x) { return x < 0 ? NaN : Math.log(x); }, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, exp: Math.exp, sgn: Math.sign
  };
  function cevir(a, s) {  // ağaç → f(x)
    if (a.n !== undefined) return function () { return a.n; };
    if (a.d && s.degisken === "uzay" && /^[xyz]$/.test(a.d)) return (function (i) { return function (p) { return p[i]; }; })("xyz".indexOf(a.d));
    if (a.d) return a.d === "x" ? function (x) { return x; } : (function (v) { return function () { return v; }; })(a.d === "π" ? Math.PI : a.d === "e" ? Math.E : +s.ans || 0);
    var f = cevir(a.a, s), g = a.b && cevir(a.b, s);
    if (a.f) {
      if (a.f === "log") return function (x) { var v = f(x); return v < 0 ? NaN : a.taban ? Math.log(v) / Math.log(a.taban) : Math.log10(v); };
      var h = IC[a.f], K = Math.PI / 180;
      if (s.derece && /^(sin|cos|tan|cot|sec|csc)$/.test(a.f)) return function (x) { return h(f(x) * K); };
      if (s.derece && /^arc/.test(a.f)) return function (x) { return h(f(x)) / K; };
      return function (x) { return h(f(x)); };
    }
    switch (a.o) {
      case "+": return function (x) { return f(x) + g(x); };
      case "-": return function (x) { return f(x) - g(x); };
      case "*": return function (x) { return f(x) * g(x); };
      case "/": return function (x) { return f(x) / g(x); };
      case "^": if (a.b.n === 2) return function (x) { var v = f(x); return v * v; }; return function (x) { return kuvvet(f(x), g(x)); };
      case "neg": return function (x) { return -f(x); };
      case "%": return function (x) { return f(x) / 100; };
      case "!": return function (x) { return faktoriyel(f(x)); };
    }
  }
  function derle(s, secenek) {
    var a = agac(s, secenek && secenek.degisken), f = cevir(a, secenek || {});
    f.sabit = sabitMi(a); f.trig = /sin|cos|tan|tg|cot|sec/i.test(s) && !/arc|\^-1/.test(s);
    return f;
  }
  function yaz(v, basamak) {  // 12 anlamlı basamak, ondalık virgül
    if (typeof v !== "number" || isNaN(v) || !isFinite(v)) return "tanımsız";
    if (v === 0) return "0";
    var m = Math.abs(v), t = (m >= 1e13 || m < 1e-7) ? v.toExponential((basamak || 12) - 4).replace(/\.?0+e/, "e") : String(+v.toPrecision(basamak || 12));
    if (/e/.test(t)) { var k = t.split("e"); t = k[0] + " × 10" + String(+k[1]).split("").map(function (c) { return c === "-" ? "⁻" : UST[c]; }).join(""); }
    return t.replace(".", ",").replace("-", "−");
  }

  // ---------- Calculus ----------
  function ikiye(f, a, b) {  // işaret değişen aralıkta kök; asimptotsa null
    var fa = f(a), i, m, fm, ilk = Math.max(Math.abs(fa), Math.abs(f(b)));
    for (i = 0; i < 200 && b - a > 0; i++) { m = (a + b) / 2; if (m === a || m === b) break; fm = f(m); if (fm === 0) return m; if (isNaN(fm)) return null; if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; }
    return Math.max(Math.abs(f(a)), Math.abs(f(b))) <= ilk && Math.abs(f(b) - f(a)) < 1e-6 * Math.max(1, ilk) ? (a + b) / 2 : null;
  }
  function kokler(f, a, b) {
    var N = 2400, d = (b - a) / N, r = [], x, y, i, l = [], sifir = 0;
    for (i = 0; i <= N; i++) { x = a + i * d; y = f(x); l.push([x, y]); if (y === 0) sifir++; }
    if (sifir > N / 8) return { hep: true, l: [] };
    function ekle(k) { if (k === null) return; var t = Math.round(k * 1e9) / 1e9; if (Math.abs(f(t)) <= Math.abs(f(k)) + 1e-13) k = t; if (Math.abs(k) < 1e-11) k = 0; if (k < a - d || k > b + d) return; if (!r.some(function (q) { return Math.abs(q - k) < d * 0.01; })) r.push(k); }
    for (i = 0; i <= N; i++) {
      var o = l[i - 1], n = l[i], s = l[i + 1];
      if (n[1] === 0) { ekle(n[0]); continue; }
      if (o && isFinite(o[1]) && isFinite(n[1]) && o[1] * n[1] < 0) ekle(ikiye(f, o[0], n[0]));
      // eksene değip dönen kök: |f| yerel en küçük
      if (o && s && Math.abs(n[1]) <= Math.abs(o[1]) && Math.abs(n[1]) <= Math.abs(s[1]) && o[1] * n[1] > 0 && s[1] * n[1] > 0) {
        var p = o[0], q = s[0], j; for (j = 0; j < 90; j++) { var u = p + (q - p) * 0.382, v = p + (q - p) * 0.618; if (Math.abs(f(u)) < Math.abs(f(v))) q = v; else p = u; }
        var m = (p + q) / 2, t = Math.round(m * 1e6) / 1e6; if (Math.abs(f(t)) <= Math.abs(f(m))) m = t;
        if (Math.abs(f(m)) < 1e-10 * Math.max(1, Math.abs(o[1]) / (d * d))) ekle(m);
      }
      // tanım kümesinin ucundaki kök: √x
      if (o && isNaN(o[1]) !== isNaN(n[1])) {
        var g = isNaN(n[1]) ? o[0] : n[0], w = isNaN(n[1]) ? n[0] : o[0]; for (j = 0; j < 80; j++) { var z = (g + w) / 2; if (isNaN(f(z))) w = z; else g = z; }
        var yv = Math.round(g * 1e9) / 1e9; if (Math.abs(f(yv)) < 1e-9) ekle(yv); else if (Math.abs(f(g)) < 1e-7) ekle(g);
      }
    }
    return { l: r.sort(function (x, y) { return x - y; }) };
  }
  function duzgun(f, x) {  // kaldırılabilir boşlukta (sin x / x, x = 0) yakın değer
    var y = f(x); if (!isNaN(y)) return y;
    var h = 1e-6 * Math.max(1, Math.abs(x)), s = f(x - h), t = f(x + h);
    return Math.abs(s - t) < 1e-4 * Math.max(1, Math.abs(s)) ? (s + t) / 2 : NaN;
  }
  function turev(f, x) {  // {v} | {yok: neden}
    var y = f(x); if (!isFinite(y)) return { yok: "Fonksiyon bu noktada tanımsız." };
    var h = 1e-3 * Math.max(1, Math.abs(x));
    function yan(h, s) { return s * (-3 * y + 4 * f(x + s * h) - f(x + 2 * s * h)) / (2 * h); }
    var k = h / 100, sol = yan(k, -1), sag = yan(k, 1);
    if (isNaN(sol) || isNaN(sag)) return { yok: "Fonksiyon bu noktanın bir yanında tanımsız." };
    var o1 = (f(x + k) - y) / k, o2 = (f(x + k / 1e4) - y) / (k / 1e4), o3 = (y - f(x - k / 1e4)) / (k / 1e4), o4 = (y - f(x - k)) / k;
    if (Math.abs(o2) > 3 * Math.abs(o1) + 1e3 || Math.abs(o3) > 3 * Math.abs(o4) + 1e3)
      return { yok: o2 * o3 > 0 && Math.abs(f(x + k / 1e4) - y) < 1 && Math.abs(y - f(x - k / 1e4)) < 1 ? "Teğet dik, türev yok." : "Türev yok." };
    if (Math.abs(sol - sag) > 1e-3 * Math.max(1, Math.abs(sol), Math.abs(sag))) return { yok: "Türev yok: soldaki eğim " + yaz(sol, 5) + ", sağdaki eğim " + yaz(sag, 5) + "." };
    function m(h) { return (f(x + h) - f(x - h)) / (2 * h); }
    var a = m(h), b = m(h / 2), c = m(h / 4), v = (4 * c - b) / 3, u = (4 * b - a) / 3; v = v + (v - u) / 15;
    if (!isFinite(v)) v = (sol + sag) / 2;
    var kk = m(h / 1e5); if (Math.abs(kk - v) > 1e-5 * Math.max(1, Math.abs(v))) return { v: Math.round(kk * 1e6) / 1e6 };  // ikinci türevi kırık nokta (x|x|)
    var t = Math.round(v * 1e9) / 1e9; return { v: Math.abs(t - v) < 2e-11 * Math.max(1, Math.abs(v)) || Math.abs(v) < 1e-10 ? t : v };
  }
  var GX = [0.9914553711208126, 0.9491079123427585, 0.8648644233597691, 0.7415311855993945, 0.5860872354676911, 0.4058451513773972, 0.2077849550078985, 0],
    GK = [0.0229353220105292, 0.0630920926299786, 0.1047900103222502, 0.1406532597155259, 0.1690047266392679, 0.1903505780647854, 0.2044329400752989, 0.2094821410847278],
    GG = [0.1294849661688697, 0.2797053914892767, 0.3818300505051189, 0.4179591836734694];
  function integral(f, a, b) {  // {v} | {yok: neden}
    if (a === b) return { v: 0 };
    if (a > b) { var t = integral(f, b, a); return t.yok ? t : { v: -t.v }; }
    var YOK = { yok: "Fonksiyon bu aralığın bir yerinde tanımsız ya da sonsuza gidiyor." }, i, x;
    for (i = 0; i <= 400; i++) { x = a + (b - a) * i / 400; if (!isFinite(i % 400 ? duzgun(f, x) : (isNaN(f(x)) ? f(x + (i ? -1 : 1) * 1e-7 * (b - a)) : f(x)))) return YOK; }
    function parca(a, b) {
      var c = (a + b) / 2, h = (b - a) / 2, y = duzgun(f, c), k = GK[7] * y, g = GG[3] * y;
      for (var i = 0; i < 7; i++) { var s = duzgun(f, c - h * GX[i]) + duzgun(f, c + h * GX[i]); k += GK[i] * s; if (i % 2) g += GG[(i - 1) / 2] * s; }
      return { a: a, b: b, v: k * h, e: Math.abs((k - g) * h) };
    }
    var l = []; for (i = 0; i < 8; i++) l.push(parca(a + (b - a) * i / 8, a + (b - a) * (i + 1) / 8));
    for (var n = 0; n < 1500; n++) {
      var top = 0, e = 0, ek = 0; for (i = 0; i < l.length; i++) { top += l[i].v; e += l[i].e; if (l[i].e > l[ek].e) ek = i; }
      if (!isFinite(top)) return YOK;
      if (e < 1e-11 * Math.max(1, Math.abs(top))) break;
      var q = l[ek], c = (q.a + q.b) / 2; if (q.b - q.a < 1e-13 * Math.max(1, b - a)) break;
      l.splice(ek, 1, parca(q.a, c), parca(c, q.b));
    }
    if (e > 1e-6 * Math.max(1, Math.abs(top))) return YOK;
    var yv = Math.round(top * 1e10) / 1e10; return { v: Math.abs(yv - top) < 1e-12 * Math.max(1, Math.abs(top)) || Math.abs(top) < 1e-11 ? yv : top };
  }
  // Söylenen fonksiyon → yazı: "sinüs x artı x kare" → "sin x + x^2"
  function sozden(s) {
    var SAYI = { "sıfır": 0, bir: 1, iki: 2, "üç": 3, "dört": 4, "beş": 5, "altı": 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10 };
    s = " " + s.toLocaleLowerCase("tr").replace(/[.?!]+$/, "").replace(/['’](in|ın|un|ün|nin|nın|e|a|ye|ya|i|ı)(?![a-zçğıöşü])/g, "") + " ";
    function d(a, b) { s = s.replace(new RegExp("([^a-zçğıöşü])(?:" + a + ")(?![a-zçğıöşü])", "g"), "$1" + b); }
    d("eks|iks|ix|ex", "x"); d("y eşittir|ye eşittir|f x eşittir|fonksiyonu|fonksiyonunun|grafiği|grafiğini|çiz|göster", " ");
    Object.keys(SAYI).forEach(function (k) { d(k, SAYI[k]); });
    d("parantez aç|aç parantez", "("); d("parantez kapa|parantez kapat|kapa parantez|kapat parantez", ")"); d("buçuk", "+0,5");
    d("ark ?sinüs|arc ?sinüs|arksinüs", "arcsin"); d("ark ?kosinüs|arc ?kosinüs|arkkosinüs", "arccos"); d("ark ?tanjant|arc ?tanjant|arktanjant", "arctan");
    d("sinüs|sinus", "sin"); d("kosinüs|cosinüs|kosinus", "cos"); d("kotanjant|cotanjant", "cot"); d("tanjant", "tan"); d("sekant", "sec"); d("kosekant", "csc");
    d("doğal logaritma|elen|el en|len", "ln"); d("logaritma", "log"); d("küp ?kök|küpkök", "∛"); d("kare ?kök|karekök|kök", "√"); d("mutlak değer|mutlak", "abs"); d("pi sayısı|pi", "π");
    d("artı", "+"); d("eksi", "-"); d("çarpı|kere", "*"); d("bölü", "/"); d("üssü|üzeri|üstü", "^");
    d("karesi|kare", "^2"); d("küpü|küp", "^3");
    s = s.replace(/\s+/g, " ").replace(/ (?=\^)/g, "").replace(/(\^) /g, "$1").trim();
    return s;
  }
  window.KK_MOTOR = { sozden: sozden, derle: derle, yaz: yaz, kokler: kokler, turev: turev, integral: integral, duzgun: duzgun };
})();
