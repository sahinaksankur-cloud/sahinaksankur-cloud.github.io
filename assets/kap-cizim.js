// 🖐 Eşini Kap çizimleri (28.12.2026; Karışık sürüm): Şekil, Simetri, Geometri dilimleri. Resim dosyası yok, hepsi SVG.
// window.KAP_CIZIM[seviye] = [Şekil, Simetri, Geometri]; konu = { ad, tur, ciz: true, L: aileler }; aile = { d: anahtar, g: şaşırtmaca grubu, T: [{ y: [yüz] }], tuzak }.
(function () {
  "use strict";
  var L = "#1c2647", ACIK = "#f6dfa0", ORTA = "#e6b63c", KOYU = "#c9952a", BEYAZ = "#fbeec8", CIZGI = " stroke='" + L + "' stroke-width='2.5' stroke-linejoin='round'";
  function svg(x) { return "<svg class='kp-ciz' viewBox='-60 -60 120 120' aria-hidden='true'>" + x + "</svg>"; }
  function n1(x) { return Math.round(x * 10) / 10; }
  function kutup(r, a) { a *= Math.PI / 180; return [n1(r * Math.sin(a)), n1(-r * Math.cos(a))]; }
  function yol(P, renk, ek) { return "<path d='M" + P.map(function (p) { return n1(p[0]) + " " + n1(p[1]); }).join("L") + "Z' fill='" + renk + "'" + CIZGI + (ek || "") + "/>"; }
  function yazi(x, y, t, b) { return "<text x='" + n1(x) + "' y='" + n1(y + 5) + "' font-size='" + (b || 16) + "' font-weight='700' text-anchor='middle' fill='" + L + "'>" + t + "</text>"; }

  // ---- Şekil: aynı desen, başka renk. Çeşitler birbirinin döndürülmüşü ya da yansıması DEĞİLDİR (tam · eksik · uç eksik · göbek boş · uç boş) ----
  var RENK = ["#3454c4", "#d2463a", "#2f8f4e", "#8a4bc0"];
  function uc(p, c, bos, kare) {
    var f = bos ? "fill='#fffdf6' stroke='" + c + "' stroke-width='4'" : "fill='" + c + "' stroke='" + c + "' stroke-width='4'";
    return kare ? "<rect x='" + n1(p[0] - 5) + "' y='" + n1(p[1] - 5) + "' width='10' height='10' " + f + "/>" : "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='5.5' " + f + "/>";
  }
  function gobek(c, bos, r) { return "<circle r='" + r + "' fill='" + (bos ? "#fffdf6" : c) + "' stroke='" + c + "' stroke-width='5'/>"; }
  var DESEN = {
    yildiz: function (c, v, n, kare) {
      var s = ""; for (var i = 0; i < n; i++) { if (v === "eksik" && i === 1) continue; var a = i * 360 / n; s += "<path d='M0 0L" + kutup(42, a) + "' stroke='" + c + "' stroke-width='5'/>"; if (!(v === "ucsuz" && i === 1)) s += uc(kutup(46, a), c, v === "ucbos" && i === 1, kare); }
      return s + gobek(c, v !== "gobek", 13);
    },
    cicek: function (c, v, n) {
      var s = ""; for (var i = 0; i < n; i++) { if (v === "eksik" && i === 1) continue; var a = i * 360 / n; s += "<ellipse cy='-33' rx='" + (n > 6 ? 9 : 12) + "' ry='18' transform='rotate(" + a + ")' fill='" + (v === "ucbos" && i === 1 ? "#fffdf6" : c) + "' stroke='" + c + "' stroke-width='4'/>"; }
      return s + gobek(c, v !== "gobek", 14);
    },
    karo: function (c, v, n) {
      var s = "<rect x='-48' y='-48' width='96' height='96' rx='4' fill='none' stroke='" + c + "' stroke-width='5'/><path d='M0-44L44 0L0 44L-44 0Z' fill='none' stroke='" + c + "' stroke-width='5'/>";
      if (n > 1) s += "<path d='M0-44V44M-44 0H44' stroke='" + c + "' stroke-width='4'/>";
      [[-34, -34], [34, -34], [34, 34], [-34, 34]].forEach(function (p, i) { if (v === "eksik" && i === 1) return; s += uc(p, c, v === "ucbos" && i === 1); });
      return s + gobek(c, v === "gobek", 11);
    },
    halka: function (c, v, n) {
      var s = "<circle r='50' fill='none' stroke='" + c + "' stroke-width='5'/>";
      for (var i = 0; i < n; i++) { if (v === "eksik" && i === 1) continue; s += uc(kutup(33, i * 360 / n), c, v === "ucbos" && i === 1); }
      return s + gobek(c, v === "gobek", 12);
    }
  };
  function sekil(M, V) {
    var F = []; M.forEach(function (m) { V.forEach(function (v) {
      if (m[0] !== "yildiz" && v === "ucsuz") return;
      var id = m.join("-"); F.push({ d: "s:" + id + ":" + v, g: id, T: RENK.map(function (c) { return { y: [svg(DESEN[m[0]](c, v, m[1], m[2]))] }; }) });
    }); });
    return F;
  }

  // ---- Simetri: aynı şeklin döndürülmüşü eştir, aynadaki görüntüsü değildir ----
  function duz(H) { var a = Math.min.apply(null, H.map(function (h) { return h[0]; })), b = Math.min.apply(null, H.map(function (h) { return h[1]; })); return H.map(function (h) { return [h[0] - a, h[1] - b]; }).sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; }); }
  function don(H) { return duz(H.map(function (h) { return [-h[1], h[0]]; })); }
  function ayna(H) { return duz(H.map(function (h) { return [-h[0], h[1]]; })); }
  function yonler(H) { var R = [duz(H)]; for (var i = 0; i < 3; i++) R.push(don(R[i])); return R; }
  function ad(H) { return H.join("|"); }
  function tek(H) { return yonler(H).map(ad).sort()[0]; }
  function parcalar(n) { // n karelik, aynası kendinden farklı ve dönme simetrisi olmayan bütün şekiller
    var S = { "0,0": [[0, 0]] };
    for (var k = 1; k < n; k++) {
      var Y = {}; Object.keys(S).forEach(function (a) { S[a].forEach(function (h) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (y) {
        var p = [h[0] + y[0], h[1] + y[1]]; if (S[a].some(function (q) { return q[0] === p[0] && q[1] === p[1]; })) return;
        var N = duz(S[a].concat([p])), t = [tek(N), tek(ayna(N))].sort()[0]; if (!Y[t]) Y[t] = N;
      }); }); }); S = Y;
    }
    return Object.keys(S).sort().map(function (a) { return S[a]; }).filter(function (H) { var R = yonler(H).map(ad); return tek(H) !== tek(ayna(H)) && R.every(function (r, i) { return R.indexOf(r) === i; }); });
  }
  function hucre(H, renk, enb) {
    var x = Math.max.apply(null, H.map(function (h) { return h[0]; })) + 1, y = Math.max.apply(null, H.map(function (h) { return h[1]; })) + 1, b = Math.min(enb || 27, 108 / Math.max(x, y));
    return svg(H.map(function (h) { return "<rect x='" + n1((h[0] - x / 2) * b) + "' y='" + n1((h[1] - y / 2) * b) + "' width='" + n1(b) + "' height='" + n1(b) + "' fill='" + renk + "'" + CIZGI + "/>"; }).join(""));
  }
  function parcaAile(P, renkli) {
    var F = [], R = ["#e6b63c", "#6fb7e0", "#e58a7b", "#8fce8a", "#c3a1e6", "#f0a35c"];
    P.forEach(function (H, i) { [H, ayna(H)].forEach(function (K, j) { F.push({ d: "p:" + tek(K), g: "p" + (renkli ? i : Math.floor(i / 2)), T: yonler(K).map(function (Y) { return { y: [hucre(Y, renkli ? R[i % 6] : ORTA)] }; }) }); }); });
    return F;
  }
  function daire(S) { // S: saat yönünde renk sırası; yalnız sıra önemlidir, dönüklük değil
    var w = 360 / S.length; return { d: "c:" + S.join(""), g: "c" + S.slice().sort().join(""), T: [10, 75, 160, 250].map(function (a) {
      return { y: [svg("<g transform='rotate(" + a + ")'>" + S.map(function (c, i) { return "<path d='M0 0L" + kutup(50, i * w) + "A50 50 0 0 1 " + kutup(50, i * w + w) + "Z' fill='" + c + "'" + CIZGI + "/>"; }).join("") + "</g>")] };
    }) };
  }
  function sira(L) { if (L.length < 2) return [L]; var R = []; L.forEach(function (x, i) { sira(L.filter(function (y, j) { return j !== i; })).forEach(function (r) { R.push([x].concat(r)); }); }); return R; }
  function daireler(S) { return sira(S.slice(1)).map(function (r) { return daire([S[0]].concat(r)); }); }
  var KR = "#d2463a", SR = "#f0c23c", MV = "#3454c4", YS = "#3c9d5a", MR = "#9a63cf";

  // ---- Geometri: çizim ölçülerden çizilir, değeri de o ölçülerden hesaplanır; aynı değer aynı aile olur ----
  function kok(n) { for (var k = Math.floor(Math.sqrt(n)); k > 1; k--) if (n % (k * k) === 0) return n === k * k ? "" + k : k + "√" + n / (k * k); return n === 1 ? "1" : "√" + n; }
  function sigdir(P, en, boy) { // noktaları kutuya sığdırır
    var x = P.map(function (p) { return p[0]; }), y = P.map(function (p) { return p[1]; }), a = Math.min.apply(null, x), b = Math.max.apply(null, x), c = Math.min.apply(null, y), d = Math.max.apply(null, y), o = Math.min(en / (b - a), boy / (d - c));
    return P.map(function (p) { return [(p[0] - (a + b) / 2) * o, (p[1] - (c + d) / 2) * o]; });
  }
  function isin(r, a) { a *= Math.PI / 180; return [r * Math.cos(a), -r * Math.sin(a)]; }
  function cizgi(p, q, ek) { return "<path d='M" + n1(p[0]) + " " + n1(p[1]) + "L" + n1(q[0]) + " " + n1(q[1]) + "' fill='none'" + CIZGI + (ek || "") + "/>"; }
  var KESIK = " stroke-dasharray='5 4'";
  function kose(p, a, b, t) { // p köşesinde a–b derece arasındaki açının yazısı
    var y = (b - a) / 2, r = Math.min(34, 12 / Math.sin(y * Math.PI / 180) + 5), q = isin(r, (a + b) / 2); return yazi(p[0] + q[0], p[1] + q[1], t, 14);
  }
  function ucgen(A, B, a, b, c) { // tabandaki açılar A, B; yazılar a, b, tepe c
    var r = Math.PI / 180, x = Math.tan(B * r) / (Math.tan(A * r) + Math.tan(B * r)); if (A === 90) x = 0; if (B === 90) x = 1;
    var h = A === 90 ? Math.tan(B * r) : x * Math.tan(A * r), P = sigdir([[0, 0], [1, 0], [x, -h]], 112, 104);
    return yol(P, ACIK) + kose(P[0], 0, A, a) + kose(P[1], 180 - B, 180, b) + kose(P[2], 180 + A, 360 - B, c);
  }
  function dikUcgen(a, b, ya, yb, yc, alt) { // dik kenarlar a (dikey), b (yatay)
    var k = 80 / Math.max(a, b), en = Math.max(46, b * k), h = Math.max(44, a * k), P = [[-34, 32], [-34 + en, 32], [-34, 32 - h]], m = (P[2][1] + 32) / 2;
    return yol(P, ACIK) + "<path d='M-34 21H-23V32' fill='none'" + CIZGI + "/>" + yazi(-47, m, ya) + yazi(-34 + en / 2, 46, yb) + yazi(-34 + en / 2 + 13, m - 9, yc) + (alt ? yazi(8, -44, alt, 14) : "");
  }
  function silindir(e, b) { return "<path d='M" + -e + " " + -b + "V" + b + "A" + e + " 9 0 0 0 " + e + " " + b + "V" + -b + "' fill='" + ORTA + "'" + CIZGI + "/><ellipse cy='" + -b + "' rx='" + e + "' ry='9' fill='" + BEYAZ + "'" + CIZGI + "/>"; }
  function koni(e, b) { return "<path d='M" + -e + " " + b + "L0 " + -b + "L" + e + " " + b + "' fill='" + ORTA + "'" + CIZGI + "/><path d='M" + -e + " " + b + "A" + e + " 9 0 0 0 " + e + " " + b + "' fill='" + ORTA + "'" + CIZGI + "/><path d='M" + -e + " " + b + "A" + e + " 9 0 0 1 " + e + " " + b + "' fill='none'" + CIZGI + KESIK + "/>"; }
  function kutu(en, boy, der) { // ön yüz en×boy, derinlik der
    var x = -(en + der) / 2, y = -(boy + der * .6) / 2 + der * .6, u = der * .6;
    return yol([[x, y], [x + en, y], [x + en, y + boy], [x, y + boy]], ORTA) + yol([[x, y], [x + der, y - u], [x + en + der, y - u], [x + en, y]], BEYAZ) + yol([[x + en, y], [x + en + der, y - u], [x + en + der, y - u + boy], [x + en, y + boy]], KOYU);
  }
  function cember(ek) { return "<circle r='50' fill='" + ACIK + "'" + CIZGI + "/><circle r='2.5' fill='" + L + "'/>" + ek; }
  function cokgen(n, d) { var P = []; for (var i = 0; i < n; i++) P.push(kutup(50, (d || 0) + i * 360 / n)); return yol(P, ACIK); }
  var G = { // ad: [değer, çizim]
    ucuncu: function (A, B) { return [180 - A - B + "°", ucgen(A, B, A + "°", B + "°", "?")]; },
    dogru: function (A) { var p = [0, 24]; return [180 - A + "°", cizgi([-54, 24], [54, 24]) + cizgi(p, [isin(66, A)[0], 24 + isin(66, A)[1]]) + kose(p, 0, A, A + "°") + kose(p, A, 180, "?")]; },
    dik: function (A) { var p = [-44, 44]; var q = isin(92, A); return [90 - A + "°", cizgi(p, [50, 44]) + cizgi(p, [-44, -50]) + cizgi(p, [p[0] + q[0], p[1] + q[1]]) + "<path d='M-44 34H-34V44' fill='none'" + CIZGI + "/>" + uzak(p, 0, A, A + "°") + uzak(p, A, 90, "?")]; },
    dikdortgen: function (a, b) { var o = 84 / Math.max(a, b), e = Math.max(44, a * o), h = Math.max(38, Math.min(76, b * o)); return ["" + a * b, "<rect x='" + n1(-e / 2 - 6) + "' y='" + n1(-h / 2 - 8) + "' width='" + n1(e) + "' height='" + n1(h) + "' fill='" + ACIK + "'" + CIZGI + "/>" + yazi(-6, h / 2 + 5, a) + yazi(e / 2 + 7, -8, b) + yazi(-6, -8, "Alan?", 14)]; },
    ucgenAlan: function (a, h) { return ["" + a * h / 2, yol([[-48, 28], [48, 28], [-12, -48]], ACIK) + cizgi([-12, -48], [-12, 28], KESIK) + yazi(0, 43, a) + yazi(0, 2, h) + yazi(34, -40, "Alan?", 14)]; },
    hipotenus: function (a, b) { return [kok(a * a + b * b), dikUcgen(a, b, a, b, "?")]; },
    dikKenar: function (a, c) { return [kok(c * c - a * a), dikUcgen(a, Math.sqrt(c * c - a * a), a, "?", c)]; },
    dikAlan: function (a, b) { return ["" + a * b / 2, dikUcgen(a, b, a, b, "", "Alan?")]; },
    kosegen: function (a) { return [kok(2 * a * a), "<rect x='-40' y='-48' width='80' height='80' fill='" + ACIK + "'" + CIZGI + "/>" + cizgi([-40, 32], [40, -48]) + yazi(0, 46, a) + yazi(50, -8, a) + yazi(-14, -18, "?")]; },
    eskenarAlan: function (a) { return [kok(3 * Math.pow(a * a / 4, 2)), yol([[-46, 30], [46, 30], [0, -49.7]], ACIK) + yazi(0, 45, a) + yazi(-36, -14, a) + yazi(36, -14, a) + yazi(0, 12, "Alan?", 14)]; },
    daireAlan: function (r) { return [r * r + "π", cember(cizgi([0, 0], [50, 0]) + yazi(25, -12, r) + yazi(0, 26, "Alan?", 14))]; },
    cevre: function (r) { return [2 * r + "π", cember(cizgi([0, 0], [50, 0]) + yazi(25, -12, r) + yazi(0, 26, "Çevre?", 14))]; },
    ceyrek: function (r) { return [r * r / 4 + "π", "<path d='M-44 40V-44A84 84 0 0 1 40 40Z' fill='" + ACIK + "'" + CIZGI + "/><path d='M-44 29H-33V40' fill='none'" + CIZGI + "/>" + yazi(-2, 53, r) + yazi(-10, 6, "Alan?", 14)]; },
    silindirH: function (r, h) { return [r * r * h + "π", "<g transform='translate(-6 -2)'>" + silindir(32, 34) + cizgi([0, -34], [32, -34]) + "</g>" + yazi(8, -51, r) + yazi(42, 0, h) + yazi(-6, 8, "Hacim?", 14)]; },
    koniH: function (r, h) { return [r * r * h / 3 + "π", koni(38, 34) + cizgi([0, -34], [0, 34], KESIK) + cizgi([0, 34], [38, 34], KESIK) + yazi(9, 8, h) + yazi(19, 53, r) + yazi(-34, -44, "Hacim?", 14)]; },
    kureH: function (r) { return [4 * r * r * r / 3 + "π", "<circle r='50' fill='" + ORTA + "'" + CIZGI + "/><path d='M-50 0A50 14 0 0 0 50 0' fill='none'" + CIZGI + "/><path d='M-50 0A50 14 0 0 1 50 0' fill='none'" + CIZGI + KESIK + "/>" + cizgi([0, 0], [50, 0]) + yazi(24, -21, r) + yazi(0, 30, "Hacim?", 14)]; },
    kutuH: function (a, b, c) { return ["" + a * b * c, "<g transform='translate(-3 -4)'>" + kutu(64, 44, 30) + "</g>" + yazi(-18, 45, a) + yazi(44, 29, b) + yazi(-57, 5, c) + yazi(-18, 5, "Hacim?", 14)]; },
    icAci: function (n) { return [(n - 2) * 180 / n + "°", cokgen(n, 180 / n) + "<circle cx='" + kutup(50, 180 / n)[0] + "' cy='" + kutup(50, 180 / n)[1] + "' r='4' fill='" + L + "'/>" + yazi(kutup(33, 180 / n)[0], kutup(33, 180 / n)[1], "?") + yazi(0, 10, "düzgün", 13)]; },
    merkez: function (C) { return [2 * C + "°", cevreAci(2 * C, "?", C + "°")]; },
    cevreA: function (M) { return [M / 2 + "°", cevreAci(M, M + "°", "?")]; }
  };
  function uzak(p, a, b, t) { var r = Math.max(46, 11 / Math.sin((b - a) / 2 * Math.PI / 180) + 8), q = isin(Math.min(74, r), (a + b) / 2); return yazi(p[0] + q[0], p[1] + q[1], t, 14); }
  function cevreAci(M, m, c) { // merkez açı M (alta bakar), çevre açı tepede
    var p = isin(50, 270 - M / 2), q = isin(50, 270 + M / 2), t = [0, -50];
    return "<circle r='50' fill='" + ACIK + "'" + CIZGI + "/>" + cizgi(t, p) + cizgi(t, q) + cizgi([0, 0], p) + cizgi([0, 0], q) + "<circle r='3' fill='" + L + "'/>" + yazi(0, M > 150 ? 14 : 21, m, 14) + yazi(0, M > 150 ? -20 : M <= 90 ? -11 : -17, c, M <= 90 ? 12 : 13);
  }
  function sayili(S, gr) {
    var F = {}, o = [];
    S.forEach(function (s) { var r = G[s[0]].apply(null, s.slice(1)); if (!F[r[0]]) { o.push(r[0]); F[r[0]] = { d: "g:" + r[0], g: gr(r[0]), deger: r[0], T: [{ y: [r[0]] }] }; } F[r[0]].T.push({ y: [svg(r[1])] }); });
    return o.map(function (k) { return F[k]; });
  }
  function adli(d, g, Y, tuzak) { return { d: "a:" + d, g: g, deger: d, tuzak: !!tuzak, T: Y.map(function (y) { return { y: [].concat(y) }; }) }; }
  var KUP = [[[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]]];
  var KUPDEGIL = [[[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]]];
  function ag(H) { return hucre(H, ACIK, 27); }
  function aciCiz(a) { var p = a > 90 ? [0, 14] : [-34, 30], q = isin(a > 90 ? 52 : 78, a); return svg(cizgi(p, [p[0] + (a > 90 ? 52 : 82), p[1]]) + cizgi(p, [p[0] + q[0], p[1] + q[1]]) + (a === 90 ? "<path d='M-34 17H-21V30' fill='none'" + CIZGI + "/>" : "<path d='M" + n1(p[0] + 18) + " " + p[1] + "A18 18 0 0 0 " + n1(p[0] + isin(18, a)[0]) + " " + n1(p[1] + isin(18, a)[1]) + "' fill='none'" + CIZGI + "/>") + "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='3.5' fill='" + L + "'/>"); }
  function r4(x, y, w, h) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' fill='" + ACIK + "'" + CIZGI + "/>"; }
  var CISIM = [
    adli("küp", "cisim", [svg("<path d='M0-46L40-23L0 0L-40-23Z' fill='" + BEYAZ + "'" + CIZGI + "/><path d='M-40-23L0 0V46L-40 23Z' fill='" + ORTA + "'" + CIZGI + "/><path d='M40-23L0 0V46L40 23Z' fill='" + KOYU + "'" + CIZGI + "/>"), KUP.map(ag), "küp"]),
    adli("küp olmaz", "cisim", [KUPDEGIL.map(ag)], true),
    adli("silindir", "cisim", [svg(silindir(28, 36)), svg("<circle cy='-36' r='14' fill='" + ACIK + "'" + CIZGI + "/><circle cy='36' r='14' fill='" + ACIK + "'" + CIZGI + "/>" + r4(-44, -22, 88, 44)), "silindir"]),
    adli("koni", "cisim", [svg(koni(34, 38)), svg("<path d='M0-54L34.7 5.4A68.8 68.8 0 0 1 -34.7 5.4Z' fill='" + ACIK + "'" + CIZGI + "/><circle cy='32' r='17.2' fill='" + ACIK + "'" + CIZGI + "/>"), "koni"]),
    adli("kare piramit", "cisim", [svg(yol([[-46, 22], [4, 44], [0, -46]], ORTA) + yol([[4, 44], [46, 18], [0, -46]], KOYU) + cizgi([-46, 22], [-4, 2], KESIK) + cizgi([-4, 2], [46, 18], KESIK) + cizgi([-4, 2], [0, -46], KESIK)), svg(yol([[-19, -19], [19, -19], [0, -54]], ACIK) + yol([[19, -19], [19, 19], [54, 0]], ACIK) + yol([[-19, 19], [19, 19], [0, 54]], ACIK) + yol([[-19, -19], [-19, 19], [-54, 0]], ACIK) + r4(-19, -19, 38, 38)), "kare piramit"]),
    adli("üçgen prizma", "cisim", [svg(yol([[-46, 34], [-8, 34], [-27, 1]], ORTA) + yol([[-27, 1], [27, -34], [46, -1], [-8, 34]], KOYU)), svg(r4(-48, -17, 32, 34) + r4(-16, -17, 32, 34) + r4(16, -17, 32, 34) + yol([[-16, -17], [16, -17], [0, -44.7]], ACIK) + yol([[-16, 17], [16, 17], [0, 44.7]], ACIK)), "üçgen prizma"])
  ];
  var ACILAR = [
    adli("dik açı", "aci", [aciCiz(90), "90°", "dik açı"]), adli("doğru açı", "aci", [aciCiz(180), "180°", "doğru açı"]),
    adli("dar açı", "aci", [[aciCiz(40), aciCiz(55)], "dar açı", "90°'den küçük açı"]), adli("geniş açı", "aci", [[aciCiz(125), aciCiz(140)], "geniş açı", "90° ile 180° arası açı"]),
    adli("tam açı", "aci", [svg(cizgi([0, 0], [52, 0]) + "<path d='M20 0A20 20 0 1 0 19.7 3.5' fill='none'" + CIZGI + "/><circle r='3.5' fill='" + L + "'/>"), "360°", "tam açı"])
  ];
  var COKGEN = [
    adli("üçgen", "cokgen", [svg(yol([[-48, 34], [46, 34], [-20, -42]], ACIK)), "üçgen", "3 kenarlı şekil"]), adli("kare", "cokgen", [svg(r4(-40, -40, 80, 80)), "kare", "4 eş kenar, 4 dik açı"])
  ].concat([[5, "beşgen"], [6, "altıgen"], [7, "yedigen"], [8, "sekizgen"]].map(function (x) { return adli(x[1], "cokgen", [svg(cokgen(x[0], 180 / x[0])), x[1], x[0] + " kenarlı şekil"]); }));

  var aciAlan = function (v) { return /°/.test(v) ? "aci" : /π/.test(v) ? "pi" : "sayi"; };
  var ORTAG = [["ucuncu", 60, 50], ["dogru", 110], ["dik", 20], ["ucuncu", 80, 60], ["dogru", 140], ["dik", 50], ["ucuncu", 70, 60], ["dogru", 130], ["dik", 40], ["ucuncu", 70, 50], ["dogru", 120], ["dik", 30], ["ucuncu", 45, 55], ["dogru", 100], ["ucuncu", 50, 40], ["ucuncu", 50, 50], ["ucuncu", 70, 70], ["ucuncu", 90, 60], ["dogru", 150], ["dik", 60],
    ["dikdortgen", 4, 3], ["ucgenAlan", 6, 4], ["dikdortgen", 6, 2], ["dikdortgen", 6, 4], ["ucgenAlan", 8, 6], ["dikdortgen", 8, 3], ["dikdortgen", 5, 4], ["ucgenAlan", 10, 4], ["dikdortgen", 6, 3], ["ucgenAlan", 9, 4], ["dikdortgen", 4, 4], ["ucgenAlan", 8, 4], ["dikdortgen", 8, 2], ["dikdortgen", 6, 5], ["ucgenAlan", 10, 6], ["dikdortgen", 5, 2], ["ucgenAlan", 5, 4]];
  var ILERIG = [["hipotenus", 3, 4], ["dikKenar", 12, 13], ["hipotenus", 6, 8], ["dikKenar", 24, 26], ["hipotenus", 5, 12], ["dikKenar", 5, 13], ["dikKenar", 9, 15], ["hipotenus", 9, 12], ["dikKenar", 8, 17], ["dikKenar", 15, 17], ["dikKenar", 6, 10], ["dikKenar", 8, 10], ["dikAlan", 3, 4], ["dikAlan", 6, 8], ["kutuH", 4, 3, 2], ["dikAlan", 5, 12], ["kutuH", 5, 3, 2], ["dikAlan", 5, 4],
    ["kosegen", 5], ["hipotenus", 5, 5], ["kosegen", 3], ["hipotenus", 3, 3], ["eskenarAlan", 4], ["dikKenar", 4, 8], ["eskenarAlan", 6], ["dikKenar", 9, 18],
    ["daireAlan", 3], ["ceyrek", 6], ["daireAlan", 4], ["ceyrek", 8], ["daireAlan", 6], ["kureH", 3], ["silindirH", 3, 4], ["silindirH", 2, 3], ["koniH", 3, 4], ["cevre", 6], ["cevre", 8], ["silindirH", 2, 5], ["cevre", 10],
    ["icAci", 6], ["merkez", 60], ["ucuncu", 60, 60], ["cevreA", 120], ["merkez", 45], ["cevreA", 90], ["ucuncu", 90, 45], ["icAci", 5], ["merkez", 54], ["merkez", 40], ["cevreA", 80], ["cevreA", 160], ["ucuncu", 60, 40]];
  function konu(ad, tur, F) { return { ad: ad, tur: tur, ciz: true, L: F }; }
  var P5 = parcalar(5), P6 = parcalar(6);
  window.KAP_CIZIM = {
    kolay: [konu("Şekil", "sekil", sekil([["yildiz", 4], ["yildiz", 6], ["cicek", 5], ["cicek", 6], ["karo", 1], ["halka", 5]], ["tam", "eksik", "gobek"])),
      konu("Simetri", "simetri", parcaAile(parcalar(4).concat(P5), true).concat(daireler([KR, SR, MV]), daireler([YS, SR, MR]))), konu("Geometri", "geo", CISIM.concat(ACILAR, COKGEN))],
    orta: [konu("Şekil", "sekil", sekil([["yildiz", 8], ["yildiz", 6, 1], ["cicek", 6], ["cicek", 8], ["karo", 1], ["karo", 2], ["halka", 6]], ["tam", "eksik", "ucsuz", "gobek", "ucbos"])),
      konu("Simetri", "simetri", parcaAile(P5.concat(P6.slice(0, 6))).concat(daireler([KR, SR, MV, YS]))), konu("Geometri", "geo", sayili(ORTAG, aciAlan).concat(CISIM))],
    ileri: [konu("Şekil", "sekil", sekil([["yildiz", 10], ["yildiz", 9, 1], ["cicek", 9], ["karo", 2], ["halka", 8], ["halka", 9]], ["tam", "eksik", "ucsuz", "gobek", "ucbos"])),
      konu("Simetri", "simetri", parcaAile(P6).concat(daireler([KR, SR, MV, YS]), daireler([KR, SR, MV, YS, MR]).slice(0, 12))), konu("Geometri", "geo", sayili(ILERIG, aciAlan))]
  };
})();
