// 🧊 3 Boyutlu Çizim (29.12.2026 kullanıcı, Chapter 12–14): yazılan yüzeyi ve uzay eğrisini çizer, parmakla döner, düzlemle keser.
// Yalnız araç açılınca iner (araclar.js → uzay). Hazır kütüphane yoktur; çizim WebGL2, ifade okuma arac-motor.js (degisken: "uzay").
(function () {
  "use strict";
  var M = window.KK_MOTOR, PI = Math.PI;
  // [ad, denklem(ler), x–y sınırı, z alt, z üst]
  var YUZEY = [
    ["Ellipsoid", ["x²/4 + y²/9 + z² = 1"], 3.2, -1.6, 1.6], ["Paraboloid", ["z = x² + y²"], 2.05, 0, 4], ["Koni", ["z² = x² + y²"], 2.05, -2, 2],
    ["Hyperboloid, tek parça", ["x² + y² - z² = 1"], 2.3, -2, 2], ["Hyperboloid, iki parça", ["z² - x² - y² = 1"], 2.9, -3, 3], ["Eyer", ["z = y² - x²"], 1.6, -2.56, 2.56],
    ["Silindir", ["x² + y² = 4"], 2.2, -2.5, 2.5], ["Parabolik silindir", ["y = x²"], 2.2, -2, 2], ["Dalga", ["z = sin y"], 4, -1.5, 1.5], ["Küre", ["x² + y² + z² = 4"], 2.2, -2.2, 2.2],
    ["Düzlem", ["x + y + z = 2"], 3, -3, 3], ["Kesişen iki düzlem", ["x + y + z = 1", "x - 2y + 3z = 1"], 3, -3, 3]
  ];
  // [ad, x, y, z, alt, üst, üzerinde durduğu yüzey]
  var EGRI = [
    ["Helix", "2cos t", "2sin t", "t/2", "0", "4π", "x² + y² = 4"], ["Konide sarmal", "t cos t", "t sin t", "t", "0", "6π", "z² = x² + y²"], ["Doğru", "1 + t", "2 - t", "2t", "-1", "2", ""],
    ["t, t², t³", "t", "t^2", "t^3", "-1.5", "1.5", "y = x²"], ["Kürede eğri", "1 + cos t", "sin t", "2sin(t/2)", "0", "4π", "x² + y² + z² = 4"]
  ];
  var SIMGE = [["x²", "^2"], ["√", "√(▮)"], ["π", "π"], ["sin", "sin(▮)"], ["cos", "cos(▮)"], ["eˣ", "e^"], ["=", " = "]];

  // ---------- Denklem → F(p) = 0 ----------
  function oku(s) {
    var b = s.replace(/^\s*f\s*\(\s*x\s*[,;]\s*y\s*\)\s*=/i, "z =").split("="), U = { degisken: "uzay" }, f, g, a;
    if (b.length > 2) throw { mesaj: "Bir tane eşittir yaz" };
    if (b.length < 2) { f = M.derle(b[0], U); if (/z/i.test(b[0])) throw { mesaj: "Denklem yaz: … = … (örnek: x² + y² + z² = 4)" }; g = f; }  // yalnız "x² + y²" → z = x² + y²
    else { f = M.derle(b[0], U); g = M.derle(b[1], U); if (/^\s*z\s*$/i.test(b[1]) && !/z/i.test(b[0])) { a = f; f = g; g = a; b.reverse(); } }
    if (b.length < 2 || (/^\s*z\s*$/i.test(b[0]) && !/z/i.test(b[1]))) { a = function (p) { return p[2] - g(p); }; a.z = g; return a; }
    if (f.sabit && g.sabit) throw { mesaj: "Denklemde x, y ya da z yok" };
    return function (p) { return f(p) - g(p); };
  }

  // ---------- İkinci derece mi, hangi yüzey ya da konik? ----------
  function ozdeger(A) {  // Jacobi; simetrik n×n
    var n = A.length, V = A.map(function (r, i) { return r.map(function (_, j) { return i === j ? 1 : 0; }); }), i, j, k, tur; A = A.map(function (r) { return r.slice(); });
    for (tur = 0; tur < 30; tur++) for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
      if (Math.abs(A[i][j]) < 1e-15) continue;
      var h = .5 * Math.atan2(2 * A[i][j], A[i][i] - A[j][j]), c = Math.cos(h), s = Math.sin(h), x, y;
      for (k = 0; k < n; k++) { x = A[k][i]; y = A[k][j]; A[k][i] = c * x + s * y; A[k][j] = c * y - s * x; }
      for (k = 0; k < n; k++) { x = A[i][k]; y = A[j][k]; A[i][k] = c * x + s * y; A[j][k] = c * y - s * x; }
      for (k = 0; k < n; k++) { x = V[k][i]; y = V[k][j]; V[k][i] = c * x + s * y; V[k][j] = c * y - s * x; }
    }
    return { l: A.map(function (r, i) { return r[i]; }), v: V };
  }
  function cozumle(F, n) {
    function nk(o) { var p = []; for (var i = 0; i < n; i++) p.push(o[i] || 0); return p; }
    function e(i, a, j, b) { var p = nk({}); p[i] += a; if (j !== undefined) p[j] += b; return F(p); }
    var c = F(nk({})), A = [], b = [], i, j, en = Math.abs(c); if (!isFinite(c)) return null;
    for (i = 0; i < n; i++) { A.push([]); b.push((e(i, 1) - e(i, -1)) / 2); A[i][i] = (e(i, 1) + e(i, -1)) / 2 - c; }
    for (i = 0; i < n; i++) for (j = 0; j < i; j++) A[i][j] = A[j][i] = (e(i, 1, j, 1) - e(i, 1) - e(j, 1) + c) / 2;
    A.forEach(function (r) { r.forEach(function (v) { en = Math.max(en, Math.abs(v)); }); }); b.forEach(function (v) { en = Math.max(en, Math.abs(v)); });
    if (!isFinite(en) || !en) return null;
    for (var d = 1; d < 7; d++) {  // başka noktalarda da tutuyor mu
      var p = nk([1.37 * Math.sin(d * 2.1), 1.71 * Math.cos(d * 1.3), 1.13 * Math.sin(d * 3.7 + 1)]), t = c;
      for (i = 0; i < n; i++) { t += b[i] * p[i]; for (j = 0; j < n; j++) t += A[i][j] * p[i] * p[j]; }
      if (!(Math.abs(t - F(p)) < 1e-7 * en)) return null;
    }
    var o = ozdeger(A), l = o.l, bb = l.map(function (_, k) { return b.reduce(function (s, v, i) { return s + v * o.v[i][k]; }, 0); }), E = 1e-8 * en, q = -c, dolu = [], lin = 0, m = [];
    l.forEach(function (v, k) { if (Math.abs(v) > E) { q += bb[k] * bb[k] / 4 / v; dolu.push(v); m.push(-bb[k] / 2 / v); } else { lin = Math.max(lin, Math.abs(bb[k])); m.push(0); } });
    if (Math.abs(q) < 1e-7 * en) q = 0; lin = lin > E ? 1 : 0;
    var esit = dolu.every(function (v) { return Math.abs(v - dolu[0]) < 1e-6 * en; });
    return { l: dolu, q: q, lin: lin, esit: esit, art: dolu.filter(function (v) { return q ? v / q > 0 : v > 0; }).length, merkez: nk({}).map(function (_, i) { return m.reduce(function (s, v, k) { return s + v * o.v[i][k]; }, 0); }) };
  }
  function yuzeyAd(F) {
    var a = cozumle(F, 3); if (!a) return ""; var n = a.l.length, k = a.art, ters = k && k < n;
    if (!n) return a.lin ? "Plane (düzlem)" : "";
    if (n === 3) return a.q ? [BOS, "Hyperboloid of two sheets (iki parçalı hiperboloit)", "Hyperboloid of one sheet (tek parçalı hiperboloit)", a.esit ? "Sphere (küre)" : "Ellipsoid (elipsoit)"][k] : ters ? "Cone (koni)" : "Yalnız bir nokta";
    if (n === 2) {
      if (a.lin) return ters ? "Hyperbolic paraboloid (eyer)" : a.esit ? "Circular paraboloid (dairesel paraboloit)" : "Elliptic paraboloid (eliptik paraboloit)";
      return a.q ? [BOS, "Hyperbolic cylinder (hiperbolik silindir)", a.esit ? "Circular cylinder (dairesel silindir)" : "Elliptic cylinder (eliptik silindir)"][k] : ters ? "Kesişen iki düzlem" : "Yalnız bir doğru";
    }
    return a.lin ? "Parabolic cylinder (parabolik silindir)" : a.q ? (k ? "Paralel iki düzlem" : BOS) : "Plane (düzlem)";
  }
  var BOS = "Bu denklemi sağlayan nokta yok";
  function kesitAd(g) {
    var a = cozumle(g, 2); if (!a) return null; var n = a.l.length, k = a.art, ad;
    if (!n) ad = a.lin ? "doğru" : ""; else if (n === 2) ad = a.q ? ["", "hiperbol", a.esit ? "çember" : "elips"][k] : k === 1 ? "kesişen iki doğru" : "tek nokta";
    else ad = a.lin ? "parabol" : a.q ? (k ? "paralel iki doğru" : "") : "doğru";
    return { ad: ad, m: ad === "tek nokta" ? a.merkez : null };
  }

  // ---------- Yüzeyi üçgenlere böl ----------
  function ara(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function kok1(F, a, fa, b, fb) {  // a ile b arasında F = 0; sıçramaysa null
    var x = 0, y = 1, m, v, en = Math.max(Math.abs(fa), Math.abs(fb));
    for (var i = 0; i < 14; i++) { m = (x + y) / 2; v = F(ara(a, b, m)); if (!isFinite(v)) return null; if ((v >= 0) === (fa >= 0)) x = m; else y = m; }
    return Math.abs(v) > en * .3 && en > 1e-9 ? null : ara(a, b, (x + y) / 2);
  }
  function normal(F, p, h) {
    var n = [0, 1, 2].map(function (i) { var a = p.slice(), b = p.slice(); a[i] += h; b[i] -= h; var x = F(a), y = F(b), o; if (isFinite(x) && isFinite(y)) return (x - y) / 2; o = F(p); return isFinite(x) ? x - o : isFinite(y) ? o - y : 0; }), u = Math.hypot(n[0], n[1], n[2]);
    return u ? [n[0] / u, n[1] / u, n[2] / u] : [0, 0, 1];
  }
  var TET = [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]], KOSE = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  function ag(F, K, N) {  // K: {L, a, b}; sonuç: [x y z nx ny nz …]
    var out = [], e = 2 * K.L * 1e-4;
    function koy(p) { out.push(p[0], p[1], p[2]); var n = normal(F, p, e); out.push(n[0], n[1], n[2]); }
    if (F.z) {  // z = f(x, y): düz ağ; tanımsız ve kutu dışı kenar ikiye bölerek bulunur
      var g = F.z, n = N * 2, P = [], i, j;
      var nk = function (x, y) { var z = g([x, y, 0]); return { p: [x, y, z], v: z >= K.a - 1e-9 && z <= K.b + 1e-9 }; };
      for (i = 0; i <= n; i++) { P.push([]); for (j = 0; j <= n; j++) P[i].push(nk(-K.L + 2 * K.L * i / n, -K.L + 2 * K.L * j / n)); }
      var kes = function (ic, dis) { for (var a = ic, b = dis, k = 0; k < 14; k++) { var m = nk((a.p[0] + b.p[0]) / 2, (a.p[1] + b.p[1]) / 2); if (m.v) a = m; else b = m; } return a; };
      var uc = function (a, b, c) {
        var l = [a, b, c], y = []; if (!a.v && !b.v && !c.v) return;
        l.forEach(function (p, k) { var s = l[(k + 1) % 3]; if (p.v) y.push(p); if (p.v !== s.v) y.push(p.v ? kes(p, s) : kes(s, p)); });
        for (var k = 1; k + 1 < y.length; k++) { koy(y[0].p); koy(y[k].p); koy(y[k + 1].p); }
      };
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) { uc(P[i][j], P[i + 1][j], P[i + 1][j + 1]); uc(P[i][j], P[i + 1][j + 1], P[i][j + 1]); }
      return new Float32Array(out);
    }
    var S = N + 1, D = new Float64Array(S * S * S), h = 2 * K.L / N, hz = (K.b - K.a) / N, x, y, z, w = new Map(), KN = KOSE.map(function (k) { return (k[0] * S + k[1]) * S + k[2]; });
    function yer(x, y, z) { return [-K.L + x * h, -K.L + y * h, K.a + z * hz]; } function no(x, y, z) { return (x * S + y) * S + z; }
    for (x = 0; x < S; x++) for (y = 0; y < S; y++) for (z = 0; z < S; z++) D[no(x, y, z)] = F(yer(x, y, z));
    for (x = 0; x < N; x++) for (y = 0; y < N; y++) for (z = 0; z < N; z++) {
      var ilk = no(x, y, z), art = 0, bad = false, m8, dg; for (m8 = 0; m8 < 8; m8++) { dg = D[ilk + KN[m8]]; if (dg >= 0) art++; if (dg - dg !== 0) bad = true; }
      if (bad || !art || art === 8) continue; var c = KN.map(function (k) { return ilk + k; });
      TET.forEach(function (t) {
        var ic = [], ds = []; t.forEach(function (k) { (D[c[k]] >= 0 ? ic : ds).push(k); }); if (!ic.length || !ds.length) return;
        function u(a, b) {
          var i = c[a], j = c[b], an = i < j ? i * 2097152 + j : j * 2097152 + i, r = w.get(an);
          if (r === undefined) { r = kok1(F, yer(x + KOSE[a][0], y + KOSE[a][1], z + KOSE[a][2]), D[i], yer(x + KOSE[b][0], y + KOSE[b][1], z + KOSE[b][2]), D[j]); if (r) r = r.concat(normal(F, r, e)); w.set(an, r); } return r;
        }
        var q = ic.length === 1 ? ds.map(function (d) { return u(ic[0], d); }) : ds.length === 1 ? ic.map(function (d) { return u(d, ds[0]); }) : [u(ic[0], ds[0]), u(ic[0], ds[1]), u(ic[1], ds[1]), u(ic[1], ds[0])];
        if (q.indexOf(null) >= 0) return; for (var k = 1; k + 1 < q.length; k++) [q[0], q[k], q[k + 1]].forEach(function (p) { for (var m = 0; m < 6; m++) out.push(p[m]); });
      });
    }
    return new Float32Array(out);
  }
  function kesit(F, e, k, K) {  // e: eksen no; sonuç: 3B doğru parçaları [[p, q], …]
    var i1 = e === 0 ? 1 : 0, i2 = e === 2 ? 1 : 2, N = 90, s = [], P = [], i, j;
    for (i = 0; i <= N; i++) { P.push([]); for (j = 0; j <= N; j++) { var p = [0, 0, 0]; p[e] = k; p[i1] = -K.L + 2 * K.L * i / N; p[i2] = i2 === 2 ? K.a + (K.b - K.a) * j / N : -K.L + 2 * K.L * j / N; P[i].push([p, F(p)]); } }
    function uc(a, b, c) {
      if (!isFinite(a[1]) || !isFinite(b[1]) || !isFinite(c[1])) return; var r = [];
      [[a, b], [b, c], [c, a]].forEach(function (u) { if ((u[0][1] >= 0) !== (u[1][1] >= 0)) r.push(kok1(F, u[0][0], u[0][1], u[1][0], u[1][1])); }); if (r[0] && r[1]) s.push(r);
    }
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) { uc(P[i][j], P[i + 1][j], P[i + 1][j + 1]); uc(P[i][j], P[i + 1][j + 1], P[i][j + 1]); }
    return s;
  }

  // ---------- WebGL ----------
  var BAS = "#version 300 es\nprecision highp float;uniform mat3 R;uniform vec4 G;uniform vec3 O;vec4 iz(vec3 p){vec3 q=R*(p-O);return vec4(q.x*G.x,q.y*G.y,-q.z*G.z,1.);}";
  var YV = BAS + "in vec3 p;in vec3 n;out vec3 P;out vec3 Nn;void main(){P=p;Nn=R*n;gl_Position=iz(p);}";
  // Yüzeydeki ince çizgiler aralık çizgileri, koyu çizgiler koordinat düzlemlerindeki izlerdir (trace).
  var YF = "#version 300 es\nprecision highp float;in vec3 P;in vec3 Nn;uniform vec3 C,T;uniform float sf,px,ad;out vec4 o;" +
    "float cz(vec3 v,float w){vec3 f=fwidth(v);vec3 a=(1.-smoothstep(w-.6,w+.6,abs(v)/max(f,vec3(1e-9))))*step(vec3(.06*px),f);return max(a.x,max(a.y,a.z));}" +
    "void main(){vec3 n=normalize(Nn);float i=.64+.36*abs(dot(n,normalize(vec3(-.35,.55,.8))));if(n.z<0.)i*=.93;vec3 c=C*i;vec3 g=(fract(P/ad+.5)-.5)*ad;" +
    "vec3 f=fwidth(P);vec3 a=(1.-smoothstep(vec3(.2),vec3(1.1),abs(g)/max(f,vec3(1e-9))))*step(vec3(.06*px),f);float ince=max(a.x,max(a.y,a.z))*.22;float iz=cz(P,1.1);" +
    "c=mix(c,T,max(ince,iz*.9));o=vec4(c,mix(sf,1.,iz*.6));o.rgb*=o.a;}";
  var CV = BAS + "in vec3 p;in vec3 q;in vec2 u;uniform vec2 E;uniform float K;void main(){vec4 a=iz(p),b=iz(q);vec2 d=(b.xy-a.xy)*E;float l=length(d);d=l>1e-6?d/l:vec2(1,0);vec4 m=u.x>.5?b:a;m.xy+=(vec2(-d.y,d.x)*u.y+d*(u.x*2.-1.)*.35)*K/E;gl_Position=m;}";
  var DF = "#version 300 es\nprecision highp float;uniform vec4 C;out vec4 o;void main(){o=vec4(C.rgb*C.a,C.a);}";
  function renk(s) { var c = renk.c || (renk.c = document.createElement("canvas").getContext("2d")); c.fillStyle = "#000"; c.fillStyle = s; var h = c.fillStyle; return /^#/.test(h) ? [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }) : (h.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(function (v) { return v / 255; }); }

  window.KK_3B = function (kok, Y) {
    var ayar = Y.ayar, u0 = ayar.uzay, D = { y: YUZEY[3][1].concat("").slice(0, 2), k: [2.3, -2, 2], e: EGRI[0].slice(1, 4), s: EGRI[0].slice(4, 6), u: EGRI[0][6] };
    if (u0 && u0.y && u0.k && u0.e && u0.s && u0.y.length === 2 && u0.e.length === 3 && u0.s.length === 2 && u0.k.length === 3 && u0.k[0] > 0 && u0.k[1] < u0.k[2]) D = { y: u0.y.map(String), k: u0.k.map(Number), e: u0.e.map(String), s: u0.s.map(String), u: String(u0.u || "") }; ayar.uzay = D;
    function satir(ad, veri, r, etiket) { return '<label class="ar-f" style="--r:var(' + r + ')"' + (ad ? "" : ' data-tek') + ">" + (ad ? "<span>" + ad + "</span>" : "<span></span>") + '<input type="text" ' + veri + ' autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + etiket + '"><small role="status"></small></label>'; }
    kok.classList.add("ar-grafik", "ar-3b");
    kok.innerHTML = '<div class="ar-sekme" role="group" aria-label="Ne çizilsin"><button type="button" data-t="y">Yüzey</button><button type="button" data-t="e">Uzay eğrisi</button></div><div class="ar-simge ar-hazir" role="group" aria-label="Hazır çizimler"></div>' +
      '<div class="ar-fonk" data-b="y">' + satir("", 'data-y="0"', "--ar-1", "Yüzeyin denklemi") + satir("", 'data-y="1"', "--ar-3", "İkinci yüzeyin denklemi") + '<button type="button" class="ar-bag" data-yeni>+ Yüzey ekle</button></div>' +
      '<div class="ar-fonk ar-uclu" data-b="e">' + ["x =", "y =", "z ="].map(function (a, i) { return satir(a, 'data-e="' + i + '"', "--ar-2", a.slice(0, 1) + "(t)"); }).join("") + satir("", 'data-ey placeholder="Yüzey de ekle: x² + y² = 4"', "--ar-1", "Eğriyle birlikte çizilecek yüzey") + "</div>" +
      '<div class="ar-simge">' + SIMGE.map(function (b) { return '<button type="button" data-ek="' + b[1] + '">' + b[0] + "</button>"; }).join("") + "</div>" +
      '<div class="ar-tuval"><canvas tabindex="0" role="img" aria-label="3 boyutlu çizim; ok tuşlarıyla döner"></canvas><canvas class="ar-ust2" aria-hidden="true"></canvas><canvas class="ar-kucuk" aria-hidden="true" hidden></canvas>' +
      '<div class="ar-yakin"><button type="button" data-z="1.25" aria-label="Yakınlaştır">+</button><button type="button" data-z="0.8" aria-label="Uzaklaştır">−</button><button type="button" data-z="0" aria-label="Başa dön" title="Başa dön">⌂</button></div></div>' +
      '<p class="ar-ad" role="status"></p>' +
      '<div class="ar-surgu" data-b="y"><div class="ar-sekme" role="group" aria-label="Düzlemle kes"><span>Kes:</span><button type="button" data-kes="-1">Yok</button>' + ["x", "y", "z"].map(function (a, i) { return '<button type="button" data-kes="' + i + '">' + a + " = k</button>"; }).join("") + '<button type="button" data-say aria-pressed="false">Saydam</button></div><div data-kd hidden><input type="range" aria-label="Kesen düzlemin yeri"></div><p data-ky role="status"></p></div>' +
      '<div class="ar-surgu" data-b="e"><div><button type="button" class="ar-hap" data-oyna>▶ Çiz</button><input type="range" min="0" max="240" value="240" aria-label="Eğri üzerinde ilerle"></div><p class="ar-nokta" role="status"></p><p><label>t: <input data-u="0"></label><label>… <input data-u="1"></label></p></div>' +
      '<details class="ar-pencere" data-b="y"><summary>Çizim aralığı</summary><div><label>x ve y: ± <input data-p="0"></label><label>z: <input data-p="1"></label><label>… <input data-p="2"></label></div></details>';
    function q(s) { return kok.querySelector(s); } function qa(s) { return [].slice.call(kok.querySelectorAll(s)); }
    var kutu = q(".ar-tuval"), tuval = kutu.querySelector("canvas"), ust = q(".ar-ust2"), c2 = ust.getContext("2d"), kucuk = q(".ar-kucuk"), gl = tuval.getContext("webgl2", { antialias: true, alpha: true });
    if (!gl) { kok.innerHTML = "<p>Bu tarayıcı 3 boyutlu çizimi desteklemiyor. Tarayıcını güncelleyip yeniden dene.</p>"; return { kapat: function () {} }; }
    var tur = "y", K = { L: 2, a: -2, b: 2 }, az = .62, el = .36, yak = 1, W = 0, H = 0, istek = 0, F = [], kes = -1, kv = 0, say = false, son1 = 240, oyun = 0, eg = null, son = null, sc = 1, O = [0, 0, 0], R = null, saat = 0;
    var ky = q('[data-b="y"] [data-kd] input'), cubuk = q('[data-b="e"] [type="range"]'), snr = qa("[data-u]"), pen = qa("[data-p]"), bolum = qa("[data-b]");

    function prog(v, f) {
      var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (a) { var s = gl.createShader(a[0]); gl.shaderSource(s, a[1]); gl.compileShader(s); gl.attachShader(p, s); });
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "WebGL"); var u = {}; for (var i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { var a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); } return { p: p, u: u };
    }
    function tampon(pr, veri, alan) {  // alan: [[ad, boy], …]
      var v = gl.createVertexArray(), b = gl.createBuffer(), adim = alan.reduce(function (s, a) { return s + a[1]; }, 0), k = 0; gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, veri, gl.STATIC_DRAW);
      alan.forEach(function (a) { var l = gl.getAttribLocation(pr.p, a[0]); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, a[1], gl.FLOAT, false, adim * 4, k * 4); } k += a[1]; });
      return { v: v, b: b, n: veri.length / adim };
    }
    function sil(t) { if (t) { gl.deleteVertexArray(t.v); gl.deleteBuffer(t.b); } }
    var PY, PC, PD, A = [["p", 3], ["n", 3]], B = [["p", 3], ["q", 3], ["u", 2]], bYuz = [], bKes = null, bEks = null, bEg = null;
    function kurGl() { PY = prog(YV, YF); PC = prog(CV, DF); PD = prog(BAS + "in vec3 p;void main(){gl_Position=iz(p);}", DF); }
    kurGl();
    function cizgiler(l) { var v = new Float32Array(l.length * 48), i = 0; l.forEach(function (s) { [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]].forEach(function (u) { v.set([s[0][0], s[0][1], s[0][2], s[1][0], s[1][1], s[1][2], u[0], u[1]], i); i += 8; }); }); return tampon(PC, v, B); }

    // ---------- Hesap ----------
    function adim(b) { var u = Math.pow(10, Math.floor(Math.log10(b))), m = b / u; return u * (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1); }
    function eksen() { return [0, 1, 2].map(function (i) { var a = i < 2 ? -K.L : Math.min(K.a, 0), b = i < 2 ? K.L : Math.max(K.b, 0), p = (K.L * 2 + K.b - K.a) * .055; return [a - p, b + p * 1.8]; }); }
    function hesapla() {
      bYuz.forEach(sil); sil(bEks); sil(bEg); bEg = null;
      var N = window.matchMedia("(pointer: coarse)").matches ? 36 : 48; bYuz = F.map(function (f) { return f ? tampon(PY, ag(f, K, N), A) : null; });
      bEks = cizgiler(eksen().map(function (e, i) { var a = [0, 0, 0], b = [0, 0, 0]; a[i] = e[0]; b[i] = e[1]; return [a, b]; }));
      if (eg) bEg = cizgiler(eg.s);
      O = [0, 0, (Math.min(K.a, 0) + Math.max(K.b, 0)) / 2]; kesHesap();
    }
    function sonra() { clearTimeout(saat); saat = setTimeout(function () { hesapla(); yenile(); }, 160); }
    function kesHesap() {
      sil(bKes); bKes = null; kucuk.hidden = true; var y = q("[data-ky]"); y.textContent = ""; if (tur !== "y" || kes < 0) return;
      var s = [], ad = [], nk = null; F.forEach(function (f, i) {
        if (!f) return; var l = kesit(f, kes, kv, K), a = kesitAd(function (p) { return f(kes === 0 ? [kv, p[0], p[1]] : kes === 1 ? [p[0], kv, p[1]] : [p[0], p[1], kv]); }); s.push([l, i]);
        if (a && a.m) nk = a.m; ad.push(a && a.ad && (l.length || a.m) ? a.ad : l.length ? "" : "yok");
      });
      var hep = s.reduce(function (t, a) { return t.concat(a[0]); }, []); if (hep.length) bKes = cizgiler(hep);
      var e = ["x", "y", "z"][kes] + " = " + M.yaz(kv, 4);
      y.innerHTML = ad.length === 1 ? (ad[0] === "yok" ? e + " düzlemi yüzeyi burada kesmiyor." : e + " kesiti" + (ad[0] ? ": <b>" + ad[0] + "</b>" : " sol altta düz olarak görünüyor.")) : e + " kesiti sol altta düz olarak görünüyor.";
      kucukCiz(s, nk);
    }
    function css(a) { return getComputedStyle(kok).getPropertyValue(a).trim(); }
    function kucukCiz(s, nk) {
      kucuk.hidden = false; var g = kucuk.clientWidth, d = window.devicePixelRatio || 1, c = kucuk.getContext("2d"), a = kes === 0 ? 1 : 0, b = kes === 2 ? 1 : 2, y1 = b === 2 ? K.a : -K.L, y2 = b === 2 ? K.b : K.L, k = (g - 30) / Math.max(2 * K.L, y2 - y1), oy = (y1 + y2) / 2;
      kucuk.width = kucuk.height = g * d; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, g, g); function X(v) { return g / 2 + v * k; } function Yy(v) { return g / 2 - (v - oy) * k; }
      var ye = Math.max(8, Math.min(g - 8, Yy(0))); c.strokeStyle = c.fillStyle = css("--muted"); c.lineWidth = 1; c.beginPath(); c.moveTo(5, ye); c.lineTo(g - 5, ye); c.moveTo(X(0), 5); c.lineTo(X(0), g - 5); c.stroke();
      c.font = "italic 12px Georgia, serif"; c.fillText("xyz"[a], g - 13, ye - 5); c.fillText("xyz"[b], X(0) + 5, 14);
      s.forEach(function (l) { c.strokeStyle = css(l[1] ? "--ar-3" : "--ar-2"); c.lineWidth = 2; c.beginPath(); l[0].forEach(function (p) { c.moveTo(X(p[0][a]), Yy(p[0][b])); c.lineTo(X(p[1][a]), Yy(p[1][b])); }); c.stroke(); });
      if (nk) { c.fillStyle = css("--ar-2"); c.beginPath(); c.arc(X(nk[0]), Yy(nk[1]), 3.5, 0, 7); c.fill(); }
    }

    // ---------- Çizim ----------
    function bak() {  // z yukarı; x öne sola, y sağa
      var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el); R = [[-sa, ca, 0], [-ca * se, -sa * se, ce], [ca * ce, sa * ce, se]];
      var e = eksen(), g = 0, y = 0; [K.a, K.b].forEach(function (z) { g = Math.hypot(K.L, K.L); y = Math.max(y, Math.abs(z - O[2]) * .98 + g * .45); }); g = Math.max(g, e[1][1] * .95); y = Math.max(y, (Math.max(e[2][1] - O[2], O[2] - e[2][0])));
      sc = Math.min((W / 2 - 34) / g, (H / 2 - 30) / y) * yak;
    }
    function ekran(p) { var a = [p[0] - O[0], p[1] - O[1], p[2] - O[2]], x = R[0][0] * a[0] + R[0][1] * a[1], y = R[1][0] * a[0] + R[1][1] * a[1] + R[1][2] * a[2]; return [W / 2 + x * sc, H / 2 - y * sc]; }
    function ortak(p) { gl.useProgram(p.p); gl.uniformMatrix3fv(p.u.R, false, [R[0][0], R[1][0], R[2][0], R[0][1], R[1][1], R[2][1], R[0][2], R[1][2], R[2][2]]); gl.uniform4f(p.u.G, 2 * sc / W, 2 * sc / H, .32 / (K.L + K.b - K.a), 1); gl.uniform3fv(p.u.O, O); }
    function hat(t, r, kalin, alfa, n0, n1) { if (!t || !t.n) return; ortak(PC); gl.uniform2f(PC.u.E, W, H); gl.uniform1f(PC.u.K, kalin); gl.uniform4f(PC.u.C, r[0], r[1], r[2], alfa); gl.bindVertexArray(t.v); gl.drawArrays(gl.TRIANGLES, n0 || 0, (n1 === undefined ? t.n : n1) - (n0 || 0)); }
    function ciz() {
      istek = 0; if (!W || gl.isContextLost()) return; bak();
      var zemin = renk(css("--surface")), koyu = renk(css("--text")), t = renk(css("--ar-2")), saydam = say || tur === "e", nn = eg ? Math.round(eg.s.length * son1 / 240) * 6 : 0;
      gl.viewport(0, 0, tuval.width, tuval.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      function hatlar(alfa) { hat(bEks, koyu, 1.6, alfa); hat(bKes, t, 3.4, alfa); if (bEg) { hat(bEg, t, 3.2, alfa, 0, nn); if (nn < bEg.n) hat(bEg, t, 2, alfa * .28, nn); } }
      function yuzler() {
        gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 2); bYuz.forEach(function (b, i) {
          if (!b || !b.n) return; ortak(PY); var c = renk(css(i ? "--ar-3" : "--ar-1")), m = c.map(function (v, j) { return v * .42 + Math.max(zemin[j], .55) * .58; });
          gl.uniform3fv(PY.u.C, m.map(function (v) { return Math.min(1, v * 1.12); })); gl.uniform3fv(PY.u.T, (koyu[0] > .5 ? c.map(function (v) { return v * .28; }) : c)); gl.uniform1f(PY.u.sf, saydam ? .38 : 1); gl.uniform1f(PY.u.px, 1 / sc / (window.devicePixelRatio || 1)); gl.uniform1f(PY.u.ad, adim(K.L / 3)); gl.bindVertexArray(b.v); gl.drawArrays(gl.TRIANGLES, 0, b.n);
        }); gl.disable(gl.POLYGON_OFFSET_FILL);
      }
      if (saydam) { hatlar(1); gl.depthMask(false); yuzler(); gl.depthMask(true); }
      else { yuzler(); gl.depthMask(false); gl.depthFunc(gl.GREATER); hatlar(.3); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); hatlar(1); }
      if (tur === "y" && kes >= 0) {
        var a = kes === 0 ? 1 : 0, b = kes === 2 ? 1 : 2, y1 = b === 2 ? K.a : -K.L, y2 = b === 2 ? K.b : K.L, v = []; [[-K.L, y1], [K.L, y1], [K.L, y2], [-K.L, y1], [K.L, y2], [-K.L, y2]].forEach(function (n) { var p = [0, 0, 0]; p[kes] = kv; p[a] = n[0]; p[b] = n[1]; v.push(p[0], p[1], p[2]); });
        var d = tampon(PD, new Float32Array(v), [["p", 3]]); ortak(PD); gl.uniform4f(PD.u.C, t[0], t[1], t[2], .2); gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, 0, 6); gl.depthMask(true); sil(d);
      }
      yazilar();
    }
    function yazilar() {
      var d = window.devicePixelRatio || 1, e = eksen(), h = adim(K.L / 2.2); c2.setTransform(d, 0, 0, d, 0, 0); c2.clearRect(0, 0, W, H); c2.textBaseline = "middle"; c2.textAlign = "center"; c2.lineJoin = "round";
      function yaz(s, x, y, r) { c2.lineWidth = 3.5; c2.strokeStyle = css("--surface"); c2.strokeText(s, x, y); c2.fillStyle = r; c2.fillText(s, x, y); }
      [0, 1, 2].forEach(function (i) {
        var p = [0, 0, 0], a, b, u, l; p[i] = e[i][1]; b = ekran(p); p[i] = 0; a = ekran(p); u = [b[0] - a[0], b[1] - a[1]]; l = Math.hypot(u[0], u[1]); if (l < 24) return; u = [u[0] / l, u[1] / l];
        c2.fillStyle = css("--text"); c2.beginPath(); c2.moveTo(b[0] + u[0] * 8, b[1] + u[1] * 8); c2.lineTo(b[0] - u[1] * 4.5, b[1] + u[0] * 4.5); c2.lineTo(b[0] + u[1] * 4.5, b[1] - u[0] * 4.5); c2.fill();
        c2.font = "italic 700 17px Georgia, serif"; yaz("xyz"[i], b[0] + u[0] * 19, b[1] + u[1] * 19, css("--text")); if (l / (e[i][1] / h) < 17) return;
        c2.font = "11px Inter, system-ui, sans-serif"; for (var v = Math.ceil((i < 2 ? -K.L : K.a) / h - 1e-9), n = (i < 2 ? K.L : K.b) / h + 1e-9; v <= n; v++) if (v) { p[i] = v * h; a = ekran(p); yaz(M.yaz(v * h, 4), a[0] - (i === 2 ? 12 : 0), a[1] + (i === 2 ? 0 : 11), css("--muted")); }
      });
      if (tur === "e" && eg && son1 < 240) { var n = ekran(eg.n(eg.a + (eg.b - eg.a) * son1 / 240)); if (isFinite(n[0])) { c2.fillStyle = css("--ar-2"); c2.strokeStyle = css("--surface"); c2.lineWidth = 2; c2.beginPath(); c2.arc(n[0], n[1], 6.5, 0, 7); c2.fill(); c2.stroke(); } }
    }
    function yenile() { if (!istek) istek = requestAnimationFrame(ciz); }

    // ---------- Girdiler ----------
    var gy = qa("[data-y]"), ge = qa("[data-e]"), gu = q("[data-ey]"), acik2 = false, elle = false;
    function dene(g, f) { var m = g.parentNode.querySelector("small"); m.textContent = ""; if (!g.value.trim()) return null; try { return f(g.value); } catch (x) { m.textContent = x.mesaj || "Yazımı anlayamadım"; return null; } }
    function yuzeyOku() {
      D.y = gy.map(function (g) { return g.value; }); Y.sakla(); F = gy.map(function (g) { return dene(g, oku); });
      var ad = F.map(function (f) { return f ? yuzeyAd(f) : ""; }), d = F.filter(Boolean).length; q(".ar-ad").innerHTML = d === 1 ? (ad[0] || ad[1] ? (/^(Bu|Yal)/.test(ad[0] || ad[1]) ? "" : "Bu yüzey: ") + "<b>" + (ad[0] || ad[1]) + "</b>" : "") : ad.filter(Boolean).map(function (a, i) { return i + 1 + ". " + a; }).join(" · "); sonra();
    }
    function kutuYaz() { pen.forEach(function (p, i) { p.value = M.yaz(D.k[i], 4).replace("−", "-"); p.classList.remove("ar-kotu"); }); }
    function aralikBul() {  // yazılan yüzey görünsün: ikinci derecede ölçüden, öbürlerinde boş kalırsa büyüterek
      if (elle) return; var L = 0, a = Infinity, b = -Infinity, d = F.filter(Boolean); if (!d.length) return;
      d.forEach(function (f) {
        var c = cozumle(f, 3), y0 = f([0, 0, 0]), U = D.k[0];
        if (c && !c.l.length) { if (y0) [0, 1, 2].forEach(function (i) { var p = [0, 0, 0]; p[i] = 1; var k = Math.abs(y0 / (f(p) - y0)); if (isFinite(k) && k > 1e-6) L = Math.max(L, k * 1.15); }); if (L) { a = Math.min(a, -L); b = Math.max(b, L); } return; }  // düzlem: eksenleri kestiği yerler görünsün
        if (f.z) {
          var l = [], i, j, z0 = f.z([0, 0, 0]), v; for (i = -10; i <= 10; i++) for (j = -10; j <= 10; j++) { v = f.z([U * i / 10, U * j / 10, 0]); if (isFinite(v)) l.push(v); } if (!l.length) return;
          l.sort(function (x, y) { return x - y; }); var lo = l[Math.floor(l.length * .03)], hi = l[Math.ceil(l.length * .97) - 1], h = 4 * U; if (l[l.length - 1] - hi < U) hi = l[l.length - 1]; if (lo - l[0] < U) lo = l[0];
          if (hi - lo > h) { if (!isFinite(z0)) z0 = (l[0] + l[l.length >> 1]) / 2; if (z0 - lo < h * .15) hi = lo + h; else if (hi - z0 < h * .15) lo = hi - h; else { lo = Math.max(lo, z0 - h / 2); hi = lo + h; } } if (hi - lo < U * .2) { lo -= U * .5; hi += U * .5; }
          L = Math.max(L, U); a = Math.min(a, lo); b = Math.max(b, hi); return;
        }
        if (!c || !c.q || !c.art) return; var r = Math.sqrt(Math.max.apply(0, c.l.map(function (v) { return Math.abs(c.q / v); }))), m = c.merkez, n = Math.max(Math.abs(m[0]), Math.abs(m[1]));
        if (c.art === 3) { L = Math.max(L, (n + r) * 1.07); a = Math.min(a, m[2] - r * 1.07); b = Math.max(b, m[2] + r * 1.07); }
        else if (n + r > .75 * D.k[0] || n + r < .15 * D.k[0]) { var y = n + 2 * r; L = Math.max(L, y); a = Math.min(a, m[2] - y * .85); b = Math.max(b, m[2] + y * .85); }
      });
      if (L) D.k = [L, a, b]; else for (var i = 0; i < 5 && !d.some(function (f) { return ag(f, { L: D.k[0], a: D.k[1], b: D.k[2] }, 14).length; }); i++) { var g = Math.max(D.k[0], Math.abs(D.k[1]), Math.abs(D.k[2])) * 2; D.k = [g, -g, g]; if (i === 4) D.k = [3, -3, 3]; }
      D.k = D.k.map(function (v) { return +v.toPrecision(3); }); kutuYaz(); kutuKur(); Y.sakla();
    }
    function kutuKur() { K = { L: D.k[0], a: D.k[1], b: D.k[2] }; kesAralik(); }
    function kesAralik() { if (kes < 0) return; var a = kes === 2 ? K.a : -K.L, b = kes === 2 ? K.b : K.L, h = adim((b - a) / 100); ky.step = h; ky.min = +(Math.ceil(a / h - 1e-9) * h).toPrecision(8); ky.max = +(Math.floor(b / h + 1e-9) * h).toPrecision(8); kv = Math.max(+ky.min, Math.min(+ky.max, kv)); ky.value = kv; kv = Math.abs(kv) < h / 1e3 ? 0 : kv; }
    function kesSec(i) { kes = i; qa("[data-kes]").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.kes === i); }); q("[data-kd]").hidden = i < 0; if (i >= 0) { kv = i === 2 ? adim((K.b - K.a) / 5) : 0; if (i === 2 && K.a > 0) kv = K.a; } kesAralik(); kesHesap(); yenile(); }
    function egriOku() {
      D.e = ge.map(function (g) { return g.value; }); D.u = gu.value; Y.sakla(); var f = ge.map(function (g) { return dene(g, function (s) { return M.derle(s.replace(/^\s*z\s*(\(\s*t\s*\))?\s*=/i, ""), { degisken: "t" }); }); }), s = D.s.map(Y.sayi); eg = null;
      F = [dene(gu, oku)]; q(".ar-ad").textContent = "";
      if (f[0] && f[1] && f[2] && s[0] < s[1]) {
        eg = { a: s[0], b: s[1], s: [], n: function (t) { return [f[0](t), f[1](t), f[2](t)]; } }; var N = 900, on = null, L = 0, a = 0, b = 0, i, p, hep = [];
        for (i = 0; i <= N; i++) { p = eg.n(s[0] + (s[1] - s[0]) * i / N); if (!isFinite(p[0] + p[1] + p[2])) p = null; else hep.push(p); eg.s.push(on && p ? [on, p] : [[0, 0, 0], [0, 0, 0]]); on = p; } eg.s.shift();
        var bk = hep.map(function (n) { return Math.hypot(n[0], n[1], n[2]); }).sort(function (x, y) { return x - y; }), en = bk[bk.length - 1], or = bk[bk.length >> 1]; if (or && en > 15 * or) { en = 4 * or; eg.s = eg.s.map(function (u) { return Math.hypot(u[0][0], u[0][1], u[0][2]) <= en && Math.hypot(u[1][0], u[1][1], u[1][2]) <= en ? u : [[0, 0, 0], [0, 0, 0]]; }); }
        hep.forEach(function (n) { if (Math.hypot(n[0], n[1], n[2]) > en) return; L = Math.max(L, Math.abs(n[0]), Math.abs(n[1])); a = Math.min(a, n[2]); b = Math.max(b, n[2]); }); L = Math.max(L * 1.04, (b - a) / 6) || 1; if (F[0]) { a -= .001 * L; b += .001 * L; } if (b - a < L * .5) { a -= L * .25; b += L * .25; } K = { L: L, a: a, b: b };
      }
      noktaYaz(); sonra();
    }
    function noktaYaz() {
      cubuk.value = son1; var y = q(".ar-nokta"); if (!eg) { y.textContent = ""; return; } var t = eg.a + (eg.b - eg.a) * son1 / 240, p = eg.n(t); function s(v) { return M.yaz(Math.abs(v) < 1e-12 ? 0 : v, 4); }
      y.innerHTML = "t = <b>" + (/π|pi/i.test(D.s.join("")) ? Y.piYaz(t) : s(t)) + '</b> &nbsp; <span class="ar-xy">(x ; y ; z) = (' + p.map(s).join(" ; ") + ")</span>";
    }
    function dur() { cancelAnimationFrame(oyun); oyun = 0; q("[data-oyna]").textContent = "▶ Çiz"; }
    function oyna() {
      if (oyun) return dur(); if (son1 >= 240) son1 = 0; var bas = performance.now() - son1 / 240 * 9000; q("[data-oyna]").textContent = "⏸ Durdur";
      oyun = requestAnimationFrame(function a1(z) { son1 = Math.max(0, Math.min(240, (z - bas) / 9000 * 240)); noktaYaz(); yenile(); if (son1 < 240) oyun = requestAnimationFrame(a1); else dur(); });
    }
    function doldur() { gy.forEach(function (g, i) { g.value = D.y[i]; }); acik2 = !!D.y[1].trim(); satirlar(); ge.forEach(function (g, i) { g.value = D.e[i]; }); gu.value = D.u; snr.forEach(function (g, i) { g.value = D.s[i]; g.classList.remove("ar-kotu"); }); kutuYaz(); }
    function satirlar() { gy[1].parentNode.hidden = !acik2; q("[data-yeni]").hidden = acik2; }
    function basa() { az = .62; el = .36; yak = 1; yenile(); }
    function turSec(a) {
      dur(); tur = a; son1 = 240; qa("[data-t]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.t === a); }); bolum.forEach(function (b) { b.hidden = b.dataset.b !== a; });
      q(".ar-hazir").innerHTML = (a === "y" ? YUZEY : EGRI).map(function (h, i) { return '<button type="button" data-hz="' + i + '">' + h[0] + "</button>"; }).join(""); son = a === "y" ? gy[0] : ge[0];
      eg = null; if (a === "y") { kutuKur(); yuzeyOku(); } else egriOku(); basa();
    }
    function hazir(h) { dur(); elle = false; son1 = 240; if (tur === "y") { D.y = h[1].concat("").slice(0, 2); D.k = h.slice(2, 5); doldur(); kutuKur(); if (kes >= 0) kesSec(kes); yuzeyOku(); } else { D.e = h.slice(1, 4); D.s = h.slice(4, 6); D.u = h[6]; doldur(); egriOku(); } basa(); }
    kok.addEventListener("focusin", function (e) { if (e.target.matches("[data-y], [data-e], [data-ey]")) son = e.target; });
    kok.addEventListener("input", function (e) {
      var t = e.target, d = t.dataset, v;
      if ("y" in d) { yuzeyOku(); aralikBul(); } else if ("e" in d || "ey" in d) egriOku();
      else if (t === ky) { kv = +ky.value; kesHesap(); yenile(); }
      else if (t === cubuk) { dur(); son1 = +cubuk.value; noktaYaz(); yenile(); }
      else if ("u" in d) { v = snr.map(function (g) { return Y.sayi(g.value); }); var kotu = !(v[0] < v[1]); snr.forEach(function (g) { g.classList.toggle("ar-kotu", kotu); }); if (!kotu) { D.s = snr.map(function (g) { return g.value; }); egriOku(); } }
      else if ("p" in d) { v = pen.map(function (g) { return Y.sayi(g.value); }); var k2 = !(v[0] > 0 && v[1] < v[2] && isFinite(v[0] + v[1] + v[2])); pen.forEach(function (g) { g.classList.toggle("ar-kotu", k2); }); if (!k2) { elle = true; D.k = v; Y.sakla(); kutuKur(); sonra(); } }
    });
    kok.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var d = b.dataset;
      if (d.t) { if (d.t !== tur) turSec(d.t); } else if (d.hz) hazir((tur === "y" ? YUZEY : EGRI)[+d.hz]);
      else if (d.ek) { Y.ekle(son, d.ek); son.focus(); if (tur === "y") { yuzeyOku(); aralikBul(); } else egriOku(); }
      else if ("yeni" in d) { acik2 = true; satirlar(); gy[1].focus(); } else if (d.z !== undefined) { if (+d.z) yaklas(+d.z); else basa(); }
      else if (d.kes) kesSec(+d.kes); else if ("say" in d) { say = !say; b.setAttribute("aria-pressed", say); yenile(); } else if ("oyna" in d) oyna();
    });

    // ---------- Döndürme ----------
    function yaklas(z) { yak = Math.max(.3, Math.min(12, yak * z)); yenile(); }
    function don(x, y) { az -= x; el = Math.max(-PI / 2, Math.min(PI / 2, el + y)); yenile(); }
    var pr = {};
    tuval.addEventListener("pointerdown", function (e) { tuval.setPointerCapture(e.pointerId); pr[e.pointerId] = [e.offsetX, e.offsetY]; });
    tuval.addEventListener("pointermove", function (e) {
      var es = pr[e.pointerId], n = Object.keys(pr), y = [e.offsetX, e.offsetY]; if (!es) return;
      if (n.length === 1) don((y[0] - es[0]) * .009, (y[1] - es[1]) * .009); else { var b = pr[n[0] === String(e.pointerId) ? n[1] : n[0]], u = Math.hypot(es[0] - b[0], es[1] - b[1]), v = Math.hypot(y[0] - b[0], y[1] - b[1]); if (u > 10 && v > 10) yaklas(v / u); } pr[e.pointerId] = y;
    });
    ["pointerup", "pointercancel"].forEach(function (a) { tuval.addEventListener(a, function (e) { delete pr[e.pointerId]; }); });
    tuval.addEventListener("wheel", function (e) { e.preventDefault(); yaklas(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .006)); }, { passive: false });
    tuval.addEventListener("keydown", function (e) { var k = { ArrowLeft: [-.09, 0], ArrowRight: [.09, 0], ArrowUp: [0, -.09], ArrowDown: [0, .09] }[e.key]; if (k) { e.preventDefault(); don(k[0], k[1]); } if (e.key === "+" || e.key === "-") yaklas(e.key === "+" ? 1.25 : .8); });
    tuval.addEventListener("webglcontextlost", function (e) { e.preventDefault(); });
    tuval.addEventListener("webglcontextrestored", function () { kurGl(); bYuz = []; bKes = bEks = bEg = null; hesapla(); yenile(); });
    function boy() { var g = kutu.clientWidth, y = kutu.clientHeight, d = window.devicePixelRatio || 1; if (!g || !y || (g === W && y === H)) return; W = g; H = y; tuval.width = ust.width = Math.round(g * d); tuval.height = ust.height = Math.round(y * d); ciz(); }
    var goz = new ResizeObserver(boy), kr = window.matchMedia("(prefers-color-scheme: dark)"); function tema() { kesHesap(); yenile(); } goz.observe(kutu); kr.addEventListener("change", tema);
    doldur(); kesSec(-1); turSec("y"); clearTimeout(saat); hesapla(); boy(); yenile();
    return { kapat: function () { dur(); clearTimeout(saat); cancelAnimationFrame(istek); goz.disconnect(); kr.removeEventListener("change", tema); var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } };
  };
})();
