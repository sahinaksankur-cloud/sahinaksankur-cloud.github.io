/* Küçük Kuzey – Kelime Adası (taslak-kucuk-kuzey/1d, 3d); kucuk-kuzey.js gerekince yükler */
window.KK_KZK = function (A) {
  "use strict"; var EK = A.EK, BOLGE = A.BOLGE, GOREV = A.GOREV, rnd = A.rnd, rs = A.rs, karis = A.karis, elips = A.elips, kare = A.kare, yazi = A.yazi, P = A.P, EL = A.EL, cam = A.cam;

  // ==== Kelime Adası (İngilizce): her ünite bir bölge (BOLGE/GOREV 12–15). Kelime ve resimler obur-kelime-u0N.js dosyalarından (KK_OKU). ====
  // Görevler: heykel (doğru heykele çarp), kutu (resmin kelimesi), harf (harfleri sırayla topla), kutu + resim (hedef heykeli bul)
  var KEL = EK.kel = {}, SEC = null;
  [["Hayvan Çiftliği", "Animal Bodies", "🐴", "#2f8f5b", ["#8fd3f4", "#eafaf0"], ["#a9d8b8", "#84c19a"], "#9a6b45", "#f3fbff", "#3f9fd0"],
   ["Fısıltı Ormanı", "How Animals Live", "🌲", "#7a5a2e", ["#a9c7b0", "#f6efd2"], ["#7fae8c", "#5c9071"], "#6d5138", "#eaf6ee", "#4a8fa0"],
   ["Buhar Vadisi", "Things Change", "🧊", "#2b7cc4", ["#8fb8ee", "#ffe6d6"], ["#a8b8e6", "#8a9cd6"], "#5f74a8", "#e2f3ff", "#3c6fc0"],
   ["Mutfak Köyü", "In the Kitchen", "🍎", "#c2443c", ["#ffc8a8", "#fff3d8"], ["#f0b49a", "#e09a86"], "#b5683f", "#fff4e0", "#5aa9d0"]
  ].forEach(function (q, i) { BOLGE[12 + i] = { ad: q[0], en: q[1], islem: "Unit " + (i + 1), isaret: q[2], renk: q[3], gok: q[4], dag: q[5], yer: q[6], ust: q[7], su: q[8] }; GOREV[12 + i] = function (z) { return kelGorev(i + 1, z); }; });
  // Resimleri birbirine benzeyen kelimeler aynı soruda şık olmaz (ünite dosyasındaki listeye ek)
  var KARISIR = { 1: [["rabbit", "horse", "mammals", "fur", "soft"], ["lake", "swim", "live"], ["skin", "body"], ["gills", "scales"], ["friend", "body"]], 2: [["run", "escape", "walk"], ["gentle", "patient", "calm"], ["always", "usually"]], 3: [["melt", "ice", "flow"], ["cup", "water", "juice"]], 4: [["tea", "coffee", "soup"], ["cut", "salad"], ["salt", "sugar", "cream"]] };
  function unite(u) { var d = window.KK_OKU && window.KK_OKU[u]; if (d && !d.hz) { d.hz = true; d.k.forEach(function (w) { w.tr = w.t.split(";")[0]; w.u = u; KEL[w.e] = w; }); d.gr = d.b.filter(function (b) { return b.ogren; }).map(function (b) { return b.w; }); } return d; }
  function grup(u, z) { var g = unite(u).gr; return z === 0 ? g[0] : z === 1 ? g[1].concat(g[2]) : g[3].concat(g[4]); }
  function benzer(u, a, b) { return a === b || unite(u).z.concat(KARISIR[u]).some(function (g) { return g.indexOf(a) >= 0 && g.indexOf(b) >= 0; }); }
  function harfli(w, z) { return w.length > 2 && w.length < (z ? 7 : 6) && /^[a-z]+$/.test(w); }
  // Bölümün altı kelimesi: az görülen önce; harf avına uygun en az bir kelime olsun
  EK.sec = function (u, z) {
    var say = EK.gor || {}, l = karis(grup(u, z)).sort(function (a, b) { return (say[a] || 0) - (say[b] || 0); }), s = l.slice(0, 6), h;
    if (!s.some(function (w) { return harfli(w, z); })) { h = l.filter(function (w) { return harfli(w, z); })[0]; if (h) s[5] = h; }
    if (s.length < 6) s = s.concat(karis(unite(u).gr[0].concat(unite(u).gr[1])).filter(function (w) { return s.indexOf(w) < 0; }).slice(0, 6 - s.length));
    SEC = { u: u, z: z, w: karis(s), ilk: true }; return SEC;
  };
  function bil(u, w, n) { // w'nin yanına n yanlış: önce bu bölümün kelimeleri, sonra ünitede öğrenilenler
    var l = [w], z = SEC.z, ogr = [].concat.apply([], unite(u).gr.slice(0, z === 0 ? 1 : z === 1 ? 3 : 5));
    karis(SEC.u === u ? SEC.w : []).concat(karis(ogr), karis(unite(u).k.map(function (k) { return k.e; }))).forEach(function (x) { if (l.length <= n && !l.some(function (y) { return benzer(u, x, y); })) l.push(x); });
    return l.slice(1);
  }
  EK.img = function (w) { return '<img class="kz-kr" src="' + KEL[w].r + '" alt="">'; };
  function bilgi(w) { return w + " = " + KEL[w].tr; }
  function secenek(w, u, rsm) {
    var l = karis([w].concat(bil(u, w, 2)));
    return { s: rsm ? w : "Hangi kelime?", d: w, de: w, sec: l, dk: l.indexOf(w), rsm: rsm, res: rsm ? "" : EK.img(w), cev: bilgi(w), ipucu: function (x) { return rsm ? "O heykel " + x + ", yani " + KEL[x].tr + ". Biz " + w + " arıyoruz!" : x + " = " + KEL[x].tr + ". Resme bir daha bak!"; } };
  }
  function kelGorev(u, z) {
    if (!SEC || SEC.u !== u || SEC.z !== z) EK.sec(u, z);
    var w = SEC.ilk ? SEC.w : karis(SEC.w), h, hw, yan, l, i, t, son = [w[4], w[5]]; SEC.ilk = false;
    hw = w.filter(function (x) { return harfli(x, z); }); h = rs(hw);
    var hey = { tip: "heykel", kel: w[0], baslik: w[0], de: w[0], anlat: "3 tane <b>" + w[0] + "</b> heykeli bul ve ona çarp! Öbür heykellerin üstünden atla.", yanlis3: bil(u, w[0], 3) };
    t = { tip: "harf", kel: h, baslik: h, de: h, anlat: "Harfleri <b>sırayla</b> topla: " + h.split("").join(" · ") };
    yan = karis("abcdefghiklmnoprstuvwy".split("").filter(function (c) { return h.indexOf(c) < 0; })).slice(0, 2); l = h.split("").map(function (c) { return c; }); l.splice(rnd(1, l.length), 0, yan[0]); l.splice(rnd(1, l.length), 0, yan[1]); t.harfler = l;
    if (z === 2 && u > 1 && unite(u - 1)) { i = rs([].concat.apply([], unite(u - 1).gr)); son.push(i); } // önceki üniteden bir tekrar
    return [hey,
      { tip: "kutu", kw: 3, baslik: "Resmin kelimesi", anlat: "Resme bak, doğru kelimenin kutusuna alttan vur!", adimlar: [w[1], w[2], w[3]].map(function (x) { return secenek(x, u); }) },
      t,
      { tip: "kutu", kw: 3, hedef: true, baslik: "Büyük heykeller", anlat: "Kelimeyi dinle ve oku. Hangi heykel? Onun kutusuna alttan vur!", adimlar: son.map(function (x) { return secenek(x, KEL[x].u, true); }) }];
  }

  // ==== Kelime Adası çizimleri: heykel, harf, süsler, harita, araçlar ====
  var RES = {};
  function resimCiz(c, w, x, y, g, h) { // (x,y) resmin alt ortası
    var r = RES[w], o; if (!r) { // bazı tarayıcılar ölçüsüz SVG'yi tuvale çizmez: genişlik ve yükseklik eklenir
      r = RES[w] = new Image(); var s = atob(KEL[w].r.split(",")[1]), v = (s.match(/viewBox="([^"]+)"/) || [0, "0 0 200 150"])[1].trim().split(/[\s,]+/).map(Number); r.en = v[2]; r.boy = v[3];
      r.src = "data:image/svg+xml;base64," + btoa(/<svg[^>]*\swidth=/.test(s) ? s : s.replace("<svg ", '<svg width="' + v[2] * 2 + '" height="' + v[3] * 2 + '" ')); }
    if (!r.complete || !r.naturalWidth) return; o = Math.min(g / r.en, h / r.boy); c.drawImage(r, x - r.en * o / 2, y - r.boy * o, r.en * o, r.boy * o);
  }
  EK.onYukle = function (l) { l.forEach(function (w) { resimCiz({ drawImage: function () {} }, w, 0, 0, 9, 9); }); };
  function kaide(c, x, y, en) { kare(c, x - en / 2, y - 12, en, 12, 3); c.fillStyle = "#a9cfe8"; c.fill(); kare(c, x - en / 2 - 3, y - 15, en + 6, 6, 3); c.fillStyle = "#e6f6ff"; c.fill(); }
  EK.heykel = function (c, e, z) { // yerde duran buz heykel, e.y gövdenin ortası
    var y = e.y + 22, x = e.x; if (e.al && !e.g.acik) { if (e.ok) yazi(c, "♥", x, y - 26, 17, "#e2486b", "#fff"); else { c.globalAlpha = 0.3; kaide(c, x, y, 40); c.globalAlpha = 1; } return; } if (e.al) return;
    kaide(c, x, y, 40); kare(c, x - 25, y - 62, 50, 46, 9); c.fillStyle = "rgba(255,255,255,.92)"; c.fill(); c.strokeStyle = "#7db9dc"; c.lineWidth = 2; c.stroke(); resimCiz(c, e.kel, x, y - 19, 44, 40); c.fillStyle = "rgba(255,255,255,.9)"; c.fillRect(x - 20, y - 59, 12 + Math.sin(z * 2 + e.i) * 3, 2.5);
  };
  EK.harf = function (c, e, z) { if (e.al) return; var y = e.y + Math.sin(z * 2.4 + e.i) * 2.5; kare(c, e.x - 17, y - 17, 34, 34, 9); c.fillStyle = "#fff"; c.fill(); c.strokeStyle = ["#e8563f", "#2f7fb5", "#2f8f5b", "#8a63d2"][e.i % 4]; c.lineWidth = 3.5; c.stroke(); yazi(c, e.h, e.x, y + 1, 23, "#1d2433"); };
  EK.hedefCiz = function (c, w, x, y, son) { kare(c, x - 43, y - 84, 86, 78, 11); c.fillStyle = son ? "#e2f7ea" : "rgba(255,255,255,.95)"; c.fill(); c.strokeStyle = son ? "#2e9d5b" : "#7db9dc"; c.lineWidth = 3; c.stroke(); resimCiz(c, w, x, y - 11, 76, 68); };
  EK.dekorK = function (c, b, x, y, n) {
    if (b === 12) { if (n % 2) { c.fillStyle = "#b98a56"; c.fillRect(x - 15, y - 22, 4, 22); c.fillRect(x + 11, y - 22, 4, 22); c.fillRect(x - 18, y - 19, 36, 4); c.fillRect(x - 18, y - 10, 36, 4); } else { elips(c, x, y - 11, 16, 12, "#e9c25a"); c.strokeStyle = "#c79a33"; c.lineWidth = 2; c.beginPath(); c.arc(x, y - 11, 8, 0, 5); c.stroke(); } }
    else if (b === 13) { c.fillStyle = "#7a5233"; c.fillRect(x - 3, y - 12, 6, 12); [0, 1, 2].forEach(function (i) { c.fillStyle = ["#2f6d4d", "#3c8560", "#55a077"][i]; c.beginPath(); c.moveTo(x - 20 + i * 4, y - 9 - i * 13); c.lineTo(x, y - 34 - i * 12); c.lineTo(x + 20 - i * 4, y - 9 - i * 13); c.closePath(); c.fill(); }); }
    else if (b === 14) { elips(c, x, y + 1, 18, 5, "#8fd0ff"); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 5; c.lineCap = "round"; [-8, 1, 9].forEach(function (d, i) { var s = performance.now() / 500 + i; c.beginPath(); c.moveTo(x + d, y - 6); c.quadraticCurveTo(x + d + Math.sin(s) * 7, y - 18, x + d + Math.sin(s + 1) * 4, y - 30); c.stroke(); }); }
    else { c.fillStyle = "#e8b07a"; c.beginPath(); c.moveTo(x - 13, y - 14); c.lineTo(x - 9, y); c.lineTo(x + 9, y); c.lineTo(x + 13, y - 14); c.closePath(); c.fill(); elips(c, x - 6, y - 17, 8, 7, "#fff"); elips(c, x + 6, y - 17, 8, 7, "#fff"); elips(c, x, y - 24, 8, 7, n % 2 ? "#ffc1d6" : "#fff"); elips(c, x, y - 32, 3.5, 3.5, "#e2383f"); }
  };
  function tepe(x, y, r, h, u, a) { return P("M" + (x - r) + " " + y + "Q" + (x - r) + " " + (y + h) + " " + x + " " + (y + h) + "T" + (x + r) + " " + y + "Z", a) + EL(x, y, r, Math.max(9, r * 0.24), u); }
  function kutup(x, y, acik) { // Kelime Kütüphanesi: iglo ve üstünde kitap
    var s = '<g transform="translate(' + x + " " + y + ')">' + P("M-36 0A36 34 0 0 1 36 0Z", "#eef8ff") + '<path d="M-33-12H33M-25-23H25M-12-33V-23M12-33V-23M-20-23V-12M0-23V-12M20-23V-12M-28-12V0M28-12V0" stroke="#a9cfe8" stroke-width="1.6" fill="none"/>' + P("M-11 0V-8a11 11 0 0 1 22 0V0Z", "#355a86") + P("M-7 0V-7a7 7 0 0 1 14 0V0Z", acik ? "#ffe27a" : "#1f3a5c");
    s += '<g transform="translate(0 -36)">' + (acik ? P("M0 2Q-13-9-30-4V-25Q-13-29 0-19Q13-29 30-25V-4Q13-9 0 2Z", "#fff") + P("M0 2Q-13-9-30-4V0Q-13-5 0 6Q13-5 30 0V-4Q13-9 0 2Z", "#e2383f") + '<path d="M0 2V-19M-24-18q9-2 18 3M-24-12q9-2 18 3M24-18q-9-2-18 3M24-12q-9-2-18 3" stroke="#9db4c6" stroke-width="1.6" fill="none"/>' : '<rect x="-17" y="-9" width="34" height="11" rx="3" fill="#e2383f"/><rect x="-14" y="-6" width="31" height="5" fill="#fff"/>') + "</g>";
    return s + "</g>";
  }
  EK.manzaraK = function (n) {
    var s = EL(300, 62, 26, 26, "#fff3b8") + [[70, 60], [210, 40], [330, 150], [40, 190]].map(function (p) { return EL(p[0], p[1], 32, 10, "#fff", ' opacity=".7"') + EL(p[0] + 9, p[1] - 8, 16, 10, "#fff", ' opacity=".7"'); }).join("");
    s += '<rect y="530" width="360" height="80" fill="#4aa8d8"/>' + [[20, 596], [130, 602], [260, 595]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + 'q8-5 16 0t16 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>'; }).join("");
    s += P("M30 420L130 220Q170 170 215 220L330 420Z", "#a7bfe4") + P("M130 220Q170 170 215 220L232 250 205 240 180 262 152 242 112 256Z", "#f6fbff");
    s += tepe(150, 318, 106, 62, "#fff1dc", "#c9845c") + cupK(74, 306) + cupK(244, 306) + tepe(208, 388, 126, 62, "#e3f2ff", "#6c86bd") + EL(302, 384, 15, 6, "#7cc4f5") + P("M296 380q-5-10 2-18t0-16M306 380q-5-9 2-16t0-14", "none", ' stroke="#fff" stroke-width="4" opacity=".8" stroke-linecap="round"');
    s += tepe(150, 470, 132, 62, "#e5f3e6", "#6d5138") + [[36, 470], [70, 454], [214, 452], [274, 464]].map(function (p) { return cam(p[0], p[1], 0.9); }).join("");
    s += tepe(192, 552, 160, 52, "#dff2c8", "#9a6b45") + '<g transform="translate(58 556)"><rect x="-17" y="-22" width="34" height="22" fill="#d2483f"/>' + P("M-21-21L0-39 21-21Z", "#fff") + '<rect x="-6" y="-13" width="12" height="13" fill="#fff"/></g><path d="M262 564h52M262 556h52M268 550v20M288 550v20M308 550v20" stroke="#b98a56" stroke-width="3"/>';
    s += tepe(184, 180, 62, 40, "#f6fbff", "#9db8de");
    if (n === 4) s += '<g class="kz-par">' + [["h", 120, 70, "#e8563f"], ["e", 152, 46, "#2f7fb5"], ["l", 184, 36, "#2f8f5b"], ["l", 214, 46, "#8a63d2"], ["o", 244, 72, "#d28a10"]].map(function (q) { return '<text x="' + q[1] + '" y="' + q[2] + '" font-size="30" font-weight="800" text-anchor="middle" fill="' + q[3] + '" stroke="#fff" stroke-width="5" paint-order="stroke">' + q[0] + "</text>"; }).join("") + "</g>";
    return s + kutup(184, 180, n === 4);
  };
  function cupK(x, y) { return '<g transform="translate(' + x + " " + y + ')">' + P("M-11-10L-8 3H8L11-10Z", "#e8b07a") + EL(-5, -12, 7, 6, "#fff") + EL(5, -12, 7, 6, "#fff") + EL(0, -18, 6, 5, "#ffc1d6") + EL(0, -24, 2.6, 2.6, "#e2383f") + "</g>"; }
  EK.aracK = function (i) {
    if (i === 2) return '<g><path d="M-26 4H22q9 0 10-9" stroke="#7a5233" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-22" y="-8" width="40" height="8" rx="3" fill="#e8563f"/><path d="M26-4L46-4" stroke="#7a5233" stroke-width="1.6"/>' + EL(56, -5, 12, 7, "#8fa3c4") + EL(68, -12, 7, 6, "#9fb2d1") + P("M63-16l1-8 5 6z", "#7d92b6") + EL(70, -13, 1.3, 1.5, "#222") + '<path d="M49 1v7M63 1v7" stroke="#7d92b6" stroke-width="3"/></g>';
    if (i === 5) return '<g class="kz-kanat" style="animation:none">' + P("M-24 2Q-30-26 0-28 30-26 24 2Z", "#d64f8a") + '<path d="M-14-27q14-16 28 0" stroke="#7a5233" stroke-width="4" fill="none"/>' + P("M23-18q16-3 20-15l5 3q-4 20-24 22z", "#d64f8a") + EL(0, 2, 24, 5, "#b03a70") + EL(50, -44, 7, 5, "#fff", ' opacity=".8"') + EL(60, -56, 9, 6, "#fff", ' opacity=".6"') + "</g>";
    return "<g>" + P("M-34-6Q-28 18 0 18T34-6Z", "#4a90c4") + EL(0, -6, 34, 8, "#d5eefa") + P("M-52 2q-12-12 2-20 10 4 16 12zM52 2q12-12-2-20-10 4-16 12z", "#fff", ' class="kz-kanat"') + "</g>";
  };
};
