/* 👑 Word Path (word-path.html): ilkokul İngilizcesi, 1–4 kişi; Matematik Yolu'nun yolu ve akışı. taslak-word-path/uret.py üretir, elle değiştirilmez. */
(function () {
  "use strict";
  var kutu = document.getElementById("my"); if (!kutu) return;
  var ZIRVE = 20, ARA = 24, BOY = 590, UST = 78;   // UST: sarayın sığdığı ek gökyüzü
  var UNITE = [["Animal Bodies","Hayvanların vücudu"],["How Animals Live","Hayvanlar nasıl yaşar"],["Things Change","Katı, sıvı, gaz: her şey değişir"],["In the Kitchen","Mutfakta: yiyecekler, karışımlar"]];
  var KONU = [["kelime","Kelimeler","#1d5fbf"],["konu","has / have, them","#7a3fb5"],["kelime","Kelimeler","#15803d"],["konu","-s, always","#c2410c"],["kelime","Kelimeler","#0e7490"],["konu","was / were","#b3261e"],["kelime","Kelimeler","#b45309"],["konu","Was it? Were they?","#6d28d9"]], KSIRA = KONU.map(function (_, i) { return i; });   // ünite başına iki konu: kelimeler, dil konusu
  // Bölümler: [ad, tür, bölge ya da konu, anlatım]
  var BOLUM = [
    [["İlk 4 kelime",1,["cow","duck","lake","horse"],"Dokun, dinle, söyle!",["cow","duck","lake","horse"]],["4 kelime daha",1,["eye","ear","leg","head"],"Dokun, dinle, söyle!",["eye","ear","leg","head"]],["Bu ne?",0,["cow","duck","lake","horse","eye","ear","leg","head"],"Resme bak, kelimesini bul."],["Eksik harf",2,["cow","duck","lake","horse","eye","ear","leg","head"],"Bir harf kaçmış. Onu bul!"],["Cümlede kullan",3,["cow","duck","lake","horse","eye","ear","leg","head"],"Cümlenin Türkçesini oku, kelimeyi bul."],["İlk 8 karışık",4,["cow","duck","lake","horse","eye","ear","leg","head"],"Hepsini biliyorsun!"],["6 yeni kelime",0,["rabbit","parrot","friend","mouth","body","hurt"],"Dokun, dinle, söyle!",["rabbit","parrot","friend","mouth","body","hurt"]],["6 yeni kelime",0,["skin","fur","scales","feathers","wings","gills"],"Dokun, dinle, söyle!",["skin","fur","scales","feathers","wings","gills"]],["6 yeni kelime",0,["eggs","mammals","amphibians","soft","long","different"],"Dokun, dinle, söyle!",["eggs","mammals","amphibians","soft","long","different"]],["5 yeni kelime",0,["both","see","hear","eat","fly"],"Dokun, dinle, söyle!",["both","see","hear","eat","fly"]],["4 yeni kelime",0,["swim","live","breathe","lay eggs"],"Dokun, dinle, söyle!",["swim","live","breathe","lay eggs"]],["Dinle ve oku",1,[],"Dinle, oku, resmini bul."],["Bütün harfler",2,[],"Bir harf kaçmış. Onu bul!"],["Bütün cümleler",3,[],"Cümlenin Türkçesini oku, kelimeyi bul."],["Hepsi bir arada",4,[],"Bütün ünite karışık!"]],
    [["has mı, have mi?",5,0,"Bir hayvan ise <b>has</b>, birden çok ise <b>have</b>. I, you, we ve they ile de <b>have</b>."],["Kimi? Kime?",5,1,"Fiilden sonra <b>me, him, her, us, them</b> gelir: I like <b>them</b>."],["They mi, them mi?",5,2,"İşi yapan başta durur: <b>They</b> can fly. Öbürü fiilden sonra gelir: I like <b>them</b>."],["Hangisi doğru?",6,0,"Üç cümleyi de oku. Yalnız biri doğru yazılmış."],["Hepsi bir arada",7,0,"Bu ünitenin bütün konuları karışık."]],
    [["İlk 4 kelime",1,["worm","lion","tree","mouse"],"Dokun, dinle, söyle!",["worm","lion","tree","mouse"]],["4 kelime daha",1,["hunt","peck","wait","grass"],"Dokun, dinle, söyle!",["hunt","peck","wait","grass"]],["Bu ne?",0,["worm","lion","tree","mouse","hunt","peck","wait","grass"],"Resme bak, kelimesini bul."],["Eksik harf",2,["worm","lion","tree","mouse","hunt","peck","wait","grass"],"Bir harf kaçmış. Onu bul!"],["Cümlede kullan",3,["worm","lion","tree","mouse","hunt","peck","wait","grass"],"Cümlenin Türkçesini oku, kelimeyi bul."],["İlk 8 karışık",4,["worm","lion","tree","mouse","hunt","peck","wait","grass"],"Hepsini biliyorsun!"],["6 yeni kelime",0,["berries","pinecone","night","escape","creep","fight"],"Dokun, dinle, söyle!",["berries","pinecone","night","escape","creep","fight"]],["6 yeni kelime",0,["squawk","strong","gentle","patient","smart","calm"],"Dokun, dinle, söyle!",["squawk","strong","gentle","patient","smart","calm"]],["6 yeni kelime",0,["fierce","quiet","loud","run","walk","jump"],"Dokun, dinle, söyle!",["fierce","quiet","loud","run","walk","jump"]],["4 yeni kelime",0,["drink","near","always","usually"],"Dokun, dinle, söyle!",["drink","near","always","usually"]],["3 yeni kelime",0,["sometimes","never","hardly ever"],"Dokun, dinle, söyle!",["sometimes","never","hardly ever"]],["Dinle ve oku",1,[],"Dinle, oku, resmini bul."],["Bütün harfler",2,[],"Bir harf kaçmış. Onu bul!"],["Bütün cümleler",3,[],"Cümlenin Türkçesini oku, kelimeyi bul."],["Hepsi bir arada",4,[],"Bütün ünite karışık!"]],
    [["-s gelir mi?",5,0,"Bir hayvan ise fiile <b>-s</b> gelir: A cat hunt<b>s</b>. Birden çok ise gelmez: Cats hunt."],["Bir mi, çok mu?",5,1,"Çoğulda sona <b>-s</b> gelir: two lion<b>s</b>. Sonda ünsüz + y varsa <b>-ies</b> olur: berry, berr<b>ies</b>."],["always, never",5,2,"Yeşil kutuları say: 7 günün 7'si <b>always</b>, hiçbiri <b>never</b>. Bu kelimeler fiilden önce gelir."],["Hangisi doğru?",6,0,"Üç cümleyi de oku. Yalnız biri doğru yazılmış."],["Hepsi bir arada",7,0,"Bu ünitenin bütün konuları karışık."]],
    [["İlk 4 kelime",1,["cup","stone","kettle","candle"],"Dokun, dinle, söyle!",["cup","stone","kettle","candle"]],["4 kelime daha",1,["gas","ice","water","steam"],"Dokun, dinle, söyle!",["gas","ice","water","steam"]],["Bu ne?",0,["cup","stone","kettle","candle","gas","ice","water","steam"],"Resme bak, kelimesini bul."],["Eksik harf",2,["cup","stone","kettle","candle","gas","ice","water","steam"],"Bir harf kaçmış. Onu bul!"],["Cümlede kullan",3,["cup","stone","kettle","candle","gas","ice","water","steam"],"Cümlenin Türkçesini oku, kelimeyi bul."],["İlk 8 karışık",4,["cup","stone","kettle","candle","gas","ice","water","steam"],"Hepsini biliyorsun!"],["6 yeni kelime",0,["ice pop","balloon","popcorn","chocolate","solid","liquid"],"Dokun, dinle, söyle!",["ice pop","balloon","popcorn","chocolate","solid","liquid"]],["6 yeni kelime",0,["icicle","air","hot","cold","warm","hard"],"Dokun, dinle, söyle!",["icicle","air","hot","cold","warm","hard"]],["6 yeni kelime",0,["sweet","sun","winter","garden","heat","melt"],"Dokun, dinle, söyle!",["sweet","sun","winter","garden","heat","melt"]],["6 yeni kelime",0,["freeze","flow","move","juice","corn","again"],"Dokun, dinle, söyle!",["freeze","flow","move","juice","corn","again"]],["Dinle ve oku",1,[],"Dinle, oku, resmini bul."],["Bütün harfler",2,[],"Bir harf kaçmış. Onu bul!"],["Bütün cümleler",3,[],"Cümlenin Türkçesini oku, kelimeyi bul."],["Hepsi bir arada",4,[],"Bütün ünite karışık!"]],
    [["was mı, is mi?",5,0,"Önce öyleydi: <b>was</b>. Şimdi öyle: <b>is</b>. It <b>was</b> water. Now it <b>is</b> ice."],["was mı, were mü?",5,1,"Bir tane ise <b>was</b>, birden çok ise <b>were</b>. I, he, she, it ile <b>was</b>; we, you, they ile <b>were</b>."],["Önce ve şimdi",5,2,"İki cümleyi birlikte oku. Önceki hal <b>was / were</b>, şimdiki hal <b>is / are</b>."],["Hangisi doğru?",6,0,"Üç cümleyi de oku. Yalnız biri doğru yazılmış."],["Hepsi bir arada",7,0,"Bu ünitenin bütün konuları karışık."]],
    [["İlk 4 kelime",1,["apple","banana","orange","tomato"],"Dokun, dinle, söyle!",["apple","banana","orange","tomato"]],["4 kelime daha",1,["tea","soup","cake","salad"],"Dokun, dinle, söyle!",["tea","soup","cake","salad"]],["Bu ne?",0,["apple","banana","orange","tomato","tea","soup","cake","salad"],"Resme bak, kelimesini bul."],["Eksik harf",2,["apple","banana","orange","tomato","tea","soup","cake","salad"],"Bir harf kaçmış. Onu bul!"],["Cümlede kullan",3,["apple","banana","orange","tomato","tea","soup","cake","salad"],"Cümlenin Türkçesini oku, kelimeyi bul."],["İlk 8 karışık",4,["apple","banana","orange","tomato","tea","soup","cake","salad"],"Hepsini biliyorsun!"],["6 yeni kelime",0,["strawberry","carrot","pasta","coffee","fruit","vegetables"],"Dokun, dinle, söyle!",["strawberry","carrot","pasta","coffee","fruit","vegetables"]],["6 yeni kelime",0,["fridge","freezer","bowl","plastic bag","salt","sugar"],"Dokun, dinle, söyle!",["fridge","freezer","bowl","plastic bag","salt","sugar"]],["6 yeni kelime",0,["cream","mixture","open","closed","window","pour"],"Dokun, dinle, söyle!",["cream","mixture","open","closed","window","pour"]],["6 yeni kelime",0,["cut","taste","laugh","write","picnic","dinner"],"Dokun, dinle, söyle!",["cut","taste","laugh","write","picnic","dinner"]],["Dinle ve oku",1,[],"Dinle, oku, resmini bul."],["Bütün harfler",2,[],"Bir harf kaçmış. Onu bul!"],["Bütün cümleler",3,[],"Cümlenin Türkçesini oku, kelimeyi bul."],["Hepsi bir arada",4,[],"Bütün ünite karışık!"]],
    [["Was mı, Were mü?",5,0,"Soruda <b>Was</b> ya da <b>Were</b> başa geçer: It was hot. <b>Was</b> it hot? Birden çok ise <b>Were</b>."],["Evet mi, hayır mı?",5,1,"Kısa cevap: Yes, it <b>was</b>. No, it <b>wasn't</b>. Birden çok ise: Yes, they <b>were</b>. No, they <b>weren't</b>."],["Değildi",5,2,"was not kısalır, <b>wasn't</b> olur. were not kısalır, <b>weren't</b> olur. İkisi de değildi demek."],["Hangisi doğru?",6,0,"Üç cümleyi de oku. Yalnız biri doğru yazılmış."],["Hepsi bir arada",7,0,"Bu ünitenin bütün konuları karışık."]]
  ], GEC = 2;
  var BOLGE = ["Çiçek Bahçesi", "Mavi Göl", "Çam Ormanı", "Karlı Tepe", "Yıldız Zirvesi"];
  var RENK = ["#d62839", "#1769d1", "#12805c", "#7a3fb5", "#c2410c", "#c2257a"], RENK_AD = ["Kırmızı", "Mavi", "Yeşil", "Mor", "Turuncu", "Pembe"];

  // ---- Araçlar ----
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-wp-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem("kk-wp-" + k); else localStorage.setItem("kk-wp-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function ara(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function rast(d) { return d[ara(0, d.length - 1)]; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = ara(0, i), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  function iki(n) { return (n < 10 ? "0" : "") + n; }
  function st(h, m) { return ((h + 11) % 12 + 1) + "." + iki(m); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/word-path/" + y, "Word Path"); }
  var yavas = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Bir adım: soru, doğru şık, yanlış şık adayları (ilk iki farklısı alınır), ipucu. Şık yazı ya da {c: çizim} olur.
  function adim(s, dogru, yanlis, ipucu) {
    var o = [dogru], g = [JSON.stringify(dogru)];
    yanlis.forEach(function (y) { var j = JSON.stringify(y); if (o.length < 3 && g.indexOf(j) < 0) { o.push(y); g.push(j); } });
    karistir(o); return { s: s, o: o, d: o.map(function (x) { return JSON.stringify(x); }).indexOf(g[0]), i: ipucu };
  }

  // ---- Ses ----
  var A = Object.assign({ n: 2, bil: 0, ses: true, zor: 3, unite: 1, gw: {}, zw: {}, konu: [1, 1], sev: [], gor: [], kisi: [0, 1, 2, 3].map(function (i) { return { ad: "", renk: i, sekil: i }; }) }, oku("ayar", {}));
  KONU.forEach(function (_, i) { A.sev[i] = A.sev[i] || 0; if (A.gor[i] == null) A.gor[i] = -1; });
  if (A.ver !== 2) { A.sev = A.sev.map(function (v, k) { var e = Math.floor(v / GEC), L = BOLUM[k].length; if (k % 2 === 0 && e) e = e < 4 ? 5 + Math.min(e, L - 10) : Math.min(L, L - 8 + e); A.gor[k] = e ? e - 1 : -1; return e * GEC; }); A.ver = 2; yaz("oyun", null); yaz("ayar", A); }   // sonradan eklenen konular açık gelir
  var ac = null, GAM = [0, 2, 4, 7, 9];
  function nota(f, bas, sure, tip, guc, f2) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain();
    o.type = tip || "triangle"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc || 0.28, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + sure + 0.02);
  }
  function perde(b) { return 220 * Math.pow(2, (GAM[b % 5] + 12 * Math.floor(b / 5)) / 12 * 0.75); }   // yukarı çıktıkça incelir
  function hiz(b) { return 430 - Math.min(b, 17) * 10; }   // bir basamağın süresi (ms)
  var SES = {
    tik: function () { nota(640, 0, 0.06, "triangle", 0.2, 480); },
    dogru: function (b) { nota(perde(b), 0, 0.3); nota(perde(b) * 1.5, 0.1, 0.35, "triangle", 0.22); },
    yanlis: function () { nota(300, 0, 0.18, "sine", 0.25, 240); nota(240, 0.17, 0.25, "sine", 0.22, 200); },
    bozdur: function () { [0, 1, 2, 3, 4].forEach(function (i) { nota(1500 + i * 130, i * 0.06, 0.07, "square", 0.06); }); nota(1320, 0.36, 0.5, "triangle", 0.25); },
    yuru: function (b, n) {   // yükseldikçe hızlanır, üstüne ikinci ses ve davul biner
      var h = hiz(b) / 1000; for (var i = 1; i <= n; i++) { var t = (i - 1) * h, k = b + i; nota(170, t, 0.08, "triangle", 0.4, 90); nota(perde(k), t + 0.03, h * 0.86); if (k > 8) nota(perde(k) * 1.5, t + 0.06, h * 0.8, "sine", 0.14); if (k > 14) { nota(95, t, 0.16, "sine", 0.5, 48); nota(95, t + h / 2, 0.12, "sine", 0.35, 48); } }
    },
    bolge: function (k) { [0, 2, 4, 7].forEach(function (a, i) { nota(perde(k * 4 + a), i * 0.09, 0.3, "triangle", 0.24); }); nota(perde(k * 4 + 9), 0.38, 0.7, "sine", 0.22); },
    kalp: function () { [0, 0.22, 0.75, 0.97].forEach(function (t, i) { nota(i % 2 ? 62 : 78, t, 0.18, "sine", 0.55, 42); }); },
    fisek: function () { nota(500, 0, 0.5, "sine", 0.06, 1700); },
    patla: function () {
      var n = ac.sampleRate * 0.9, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), o = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      for (var i = 0; i < n; i++) { var u = i / n; d[i] = (Math.random() * 2 - 1) * (Math.pow(1 - u, 5) + (u > 0.25 && Math.random() < 0.012 ? (1 - u) * 1.6 : 0)); }
      f.type = "lowpass"; f.frequency.value = 1500 + Math.random() * 1500; g.gain.value = 0.32; o.buffer = b; o.connect(f); f.connect(g); g.connect(ac.destination); o.start(); nota(110, 0, 0.35, "sine", 0.35, 45);
    },
    zirve: function () { [392, 523, 659, 784, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.15, 0.34); nota(f / 2, i * 0.15, 0.3, "sine", 0.2); }); [1047, 1319, 1568].forEach(function (f) { nota(f, 1.15, 1.3, "triangle", 0.14); }); }
  };
  function cal(ad, a, b) { if (!A.ses) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SES[ad](a, b); } catch (e) {} }

  // ---- Çizim ----
  function P(d, f, k) { return '<path d="' + d + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function D(x, y, r, f, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function E(x, y, a, b, f, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function K(x, y, w, h, f, r, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '" ' + (k || "") + "/>"; }
  function T(x, y, b, f, s, k) { return '<text x="' + x + '" y="' + y + '" font-size="' + b + '" fill="' + f + '" text-anchor="middle" font-weight="700" ' + (k || "") + ">" + s + "</text>"; }
  function G(t, s, k) { return '<g transform="' + t + '" ' + (k || "") + ">" + s + "</g>"; }
  function C(r, w) { return 'stroke="' + r + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"'; }
  function svg(w, h, s, ad) { return '<svg viewBox="0 0 ' + w + " " + h + '" ' + (ad ? 'role="img" aria-label="' + esc(ad) + '"' : 'aria-hidden="true"') + ">" + s + "</svg>"; }
  var KY = "#2b2140";
  function goz(x1, x2, y) { return D(x1, y, 2.6, KY) + D(x2, y, 2.6, KY) + D(x1 + 0.9, y - 0.9, 0.9, "#fff") + D(x2 + 0.9, y - 0.9, 0.9, "#fff"); }
  // Hayvan başları: merkez (0,0), yarıçap ~16
  var HAYVAN = [
    ["Tilki", P("M-15-4L-14-19L-5-13ZM15-4L14-19L5-13Z", "#e8702a", C(KY, 1.6)) + P("M-12-8L-12-15L-7-12ZM12-8L12-15L7-12Z", "#3b2130") + P("M-16-4Q-14-14 0-14Q14-14 16-4Q12 10 0 15Q-12 10-16-4Z", "#f08a3c", C(KY, 1.6)) + P("M-15-2Q-7 0-4 6Q-2 12 0 14Q2 12 4 6Q7 0 15-2Q11 9 0 14Q-11 9-15-2Z", "#fff6e8") + goz(-6, 6, -2) + E(0, 8, 2.8, 2, KY)],
    ["Penguen", D(0, 0, 16, "#2f4a7a", C(KY, 1.6)) + P("M0-7Q-5-12-10-7Q-14 0-9 8Q-5 13 0 13Q5 13 9 8Q14 0 10-7Q5-12 0-7Z", "#fff") + goz(-5, 5, -2) + P("M-5 3Q0 0 5 3Q2 8 0 8Q-2 8-5 3Z", "#f6a623", C(KY, 1.2)) + E(-9, 4, 2.4, 1.6, "#f7a8b8") + E(9, 4, 2.4, 1.6, "#f7a8b8")],
    ["Kedi", P("M-15-2L-14-18L-4-13ZM15-2L14-18L4-13Z", "#8a8fa3", C(KY, 1.6)) + P("M-12-7L-12-14L-7-12ZM12-7L12-14L7-12Z", "#f7a8b8") + E(0, 1, 16, 14, "#a7adc0", C(KY, 1.6)) + P("M-3-13L-2-7M0-13V-6M3-13L2-7", "none", C("#747a90", 2)) + E(0, 6, 7, 5, "#fff") + goz(-7, 7, -1) + P("M-2 4H2L0 6.500Z", "#e8708a") + P("M0 6.500Q-3 10-5 8M0 6.500Q3 10 5 8M-11 5L-18 3M-11 7L-18 8M11 5L18 3M11 7L18 8", "none", C(KY, 1.2))],
    ["Baykuş", P("M-14-8L-15-18L-5-14ZM14-8L15-18L5-14Z", "#8a5a34", C(KY, 1.6)) + E(0, 0, 16, 15, "#a9713f", C(KY, 1.6)) + P("M-9 9Q0 4 9 9Q5 15 0 15Q-5 15-9 9Z", "#f2dcb8") + D(-6, -2, 6.5, "#fff6df", C(KY, 1.2)) + D(6, -2, 6.5, "#fff6df", C(KY, 1.2)) + goz(-6, 6, -2) + P("M-2.500 3H2.500L0 8Z", "#f6a623", C(KY, 1))],
    ["Tavşan", E(-6, -17, 4, 10, "#f4eef6", C(KY, 1.6) + ' transform="rotate(-10 -6 -17)"') + E(6, -17, 4, 10, "#f4eef6", C(KY, 1.6) + ' transform="rotate(10 6 -17)"') + E(-6, -17, 1.8, 7, "#f7a8b8", 'transform="rotate(-10 -6 -17)"') + E(6, -17, 1.8, 7, "#f7a8b8", 'transform="rotate(10 6 -17)"') + E(0, 1, 15, 13.5, "#f9f5fb", C(KY, 1.6)) + goz(-6, 6, -1) + P("M-2 3H2L0 5.500Z", "#e8708a") + P("M0 5.500V8M-2.500 8H2.500V12H-2.500Z", "#fff", C(KY, 1.1)) + E(-10, 5, 2.6, 1.7, "#f7c3d0") + E(10, 5, 2.6, 1.7, "#f7c3d0")],
    ["Panda", D(-12, -12, 5.5, KY) + D(12, -12, 5.5, KY) + E(0, 0, 16, 14.5, "#fff", C(KY, 1.6)) + E(-6.5, -1, 5, 5.8, KY, 'transform="rotate(25 -6.5 -1)"') + E(6.5, -1, 5, 5.8, KY, 'transform="rotate(-25 6.5 -1)"') + D(-6, -1.5, 2, "#fff") + D(6, -1.5, 2, "#fff") + E(0, 6, 2.6, 1.8, KY) + P("M-4 9Q0 12 4 9", "none", C(KY, 1.3))]
  ];
  function piyon(p) {   // taban (0,0)
    var r = RENK[p.renk];
    return E(0, 2, 15, 4.5, "#000", 'opacity=".25"') + P("M-13 1Q-13-6-7-8L-5-16H5L7-8Q13-6 13 1Q0 6-13 1Z", r, C("#fff", 1.8)) + P("M-9-15Q0-10 9-15L8-11Q0-7-8-11Z", "#ffd54a") + G("translate(0 -28)", HAYVAN[p.sekil][1]);
  }
  function piyonSvg(p) { return '<svg viewBox="-20 -58 40 66" aria-hidden="true">' + piyon(p) + "</svg>"; }

  // Yol: 0 en altta, 20 zirvede
  function tas(b) { return { x: 180 + (b === ZIRVE ? 0 : 104 * Math.sin(b * 0.78 + 0.3)), y: BOY - 42 - b * ARA }; }
  function yer(i, b) {   // aynı basamaktakiler yan yana, yalnız olan ortada
    var l = []; O.kisi.forEach(function (p, j) { if (j === i || p.adim === b) l.push(j); }); var t = tas(b);
    return { x: t.x + (l.indexOf(i) - (l.length - 1) / 2) * 25, y: t.y + 2 };
  }
  function cam(x, y, b, f, kar) { return K(x - b * 0.06, y - b * 0.2, b * 0.12, b * 0.2, "#6b4423") + [0, 1, 2].map(function (i) { var w = b * (0.4 - i * 0.09), t = y - b * (0.16 + i * 0.25); return P("M" + (x - w) + " " + t + "Q" + x + " " + (t + 5) + " " + (x + w) + " " + t + "L" + x + " " + (t - b * 0.36) + "Z", f) + (kar ? P("M" + (x - w * 0.45) + " " + (t - b * 0.2) + "L" + x + " " + (t - b * 0.36) + "L" + (x + w * 0.45) + " " + (t - b * 0.2) + "Q" + x + " " + (t - b * 0.13) + " " + (x - w * 0.45) + " " + (t - b * 0.2) + "Z", "#fff") : ""); }).join(""); }
  function cicek(x, y, f) { return P("M" + x + " " + y + "v12", "none", C("#3f7d36", 2)) + [0, 72, 144, 216, 288].map(function (a) { a = a * Math.PI / 180; return D((x + 4.2 * Math.sin(a)).toFixed(1), (y - 4.2 * Math.cos(a)).toFixed(1), 3.3, f); }).join("") + D(x, y, 2.6, "#ffd54a"); }
  function yildiz(x, y, r, f) { var d = ""; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + (x + q * Math.sin(a)).toFixed(1) + " " + (y - q * Math.cos(a)).toFixed(1); } return P(d + "Z", f); }
  function saray(x, y) {   // taban ortası (0,0), yükseklik ~130
    var A1 = C("#4a2f6b", 2), duvar = "#fbeed3", golge = "#e9d3ab", cati = "#d6407f", isik = "#ffd54a";
    function kule(a, g, b, c) {   // gövde, mazgal, sivri çatı, pencere, flama
      var u = -b, o = a + g / 2;
      return K(a, u, g, b, duvar, 0, A1) + K(a + g * 0.66, u + 1, g * 0.34 - 1, b - 1, golge) + K(a - 3, u - 6, g + 6, 8, duvar, 2, A1) +
        P("M" + (a - 5) + " " + (u - 6) + "Q" + (o - 2) + " " + (u - 16) + " " + o + " " + (u - 6 - c) + "Q" + (o + 2) + " " + (u - 16) + " " + (a + g + 5) + " " + (u - 6) + "Z", cati, A1) +
        P("M" + o + " " + (u - 6 - c) + "v-11", "none", C("#4a2f6b", 1.8)) + P("M" + o + " " + (u - 17 - c) + "l13 3.5l-13 4Z", isik, C("#8a5a00", 1)) +
        P("M" + (o - 3.5) + " " + (u + 19) + "v-7a3.5 3.5 0 0 1 7 0v7Z", isik, C("#8a5a00", 1.3));
    }
    var m = ""; for (var i = 0; i < 7; i++) m += K(-47 + i * 14.2, -48, 8.5, 8, duvar, 1, A1);
    return G("translate(" + x + " " + y + ")", '<g class="my-hale">' + D(0, -60, 74, "#ffe9a0", 'opacity=".13"') + D(0, -60, 54, "#ffe9a0", 'opacity=".13"') + "</g>" +
      kule(-40, 17, 66, 24) + kule(23, 17, 66, 24) + kule(-14, 28, 82, 34) + m + K(-50, -41, 100, 41, duvar, 0, A1) + K(-49, -8, 98, 7, golge) +
      kule(-72, 24, 50, 27) + kule(48, 24, 50, 27) +
      P("M-13 0V-17A13 13 0 0 1 13-17V0Z", "#8a4b22", A1) + P("M0 0V-30M-13-14H13", "none", C("#5b2f14", 1.5)) + D(-3, -8, 1.3, isik) + D(3, -8, 1.3, isik) +
      P("M-34-14v-9a4 4 0 0 1 8 0v9ZM26-14v-9a4 4 0 0 1 8 0v9Z", isik, C("#8a5a00", 1.3)));
  }
  var ZEMIN = (function () {
    var t = K(0, -UST, 360, BOY + UST, "#1d2355"), y = function (s) { return BOY - s * 118; };
    [[18, 24], [52, 66], [94, 20], [300, 30], [338, 74], [264, 58], [24, 104], [330, 16], [40, -40], [78, -14], [20, -8], [318, -44], [286, -14], [344, -20], [100, -58], [262, -62]].forEach(function (p, i) { t += yildiz(p[0], p[1], i % 3 ? 3 : 6, "#ffe9a0"); });
    t += D(312, 62, 19, "#fdf3c8") + D(304, 56, 16, "#1d2355");
    t += P("M0 150L50 92L92 132L180 46L262 124L312 86L360 138V260H0Z", "#4a5aa0") + P("M180 46L150 76L166 72L180 84L194 72L212 78ZM50 92L34 110L50 106L66 108ZM312 86L296 100L312 98L328 102Z", "#fff");
    t += P("M0 136Q60 112 130 134T270 128T360 136V300H0Z", "#dcebfa") + P("M0 176Q90 150 190 178T360 166V300H0Z", "#f4f9ff") + cam(30, 196, 46, "#3c7d76", 1) + cam(326, 190, 52, "#3c7d76", 1) + cam(66, 226, 38, "#3c7d76", 1);
    t += G("translate(-66 -6)", D(300, 224, 11, "#fff", C("#9db4cf", 1.5)) + D(300, 208, 8, "#fff", C("#9db4cf", 1.5)) + P("M300 208l8 2l-8 1Z", "#f08a3c") + D(297, 206, 1, KY) + D(302, 206, 1, KY) + P("M293 214Q300 218 307 214", "none", C("#d62839", 3)));
    t += P("M0 " + (y(3) + 6) + "Q80 " + (y(3) - 18) + " 170 " + y(3) + "T360 " + (y(3) - 6) + "V480H0Z", "#2f7d4f") + cam(24, 300, 58, "#1f5f3a") + cam(60, 322, 44, "#276b43") + cam(338, 296, 60, "#1f5f3a") + cam(300, 330, 46, "#276b43");
    t += P("M0 " + (y(2) + 4) + "Q90 " + (y(2) - 16) + " 190 " + (y(2) + 2) + "T360 " + (y(2) - 4) + "V590H0Z", "#58b7e6") + P("M20 384h34M60 402h26M286 388h36M310 410h30M18 438h30M300 444h40", "none", C("#c9ecfb", 3.5)) + G("translate(-16 2)", P("M28 418Q44 432 64 418L58 430H34Z", "#d9532c", C("#7a2a12", 1.5)) + P("M45 416V392L62 412Z", "#fff")) + E(322, 426, 12, 6, "#3c9a55") + D(326, 423, 3.5, "#f7a8d0");
    t += P("M0 " + (y(1) + 2) + "Q80 " + (y(1) - 20) + " 180 " + y(1) + "T360 " + (y(1) - 8) + "V590H0Z", "#8fd06b") + P("M0 540Q120 520 220 540T360 530V590H0Z", "#7bc25a");
    [[22, 496, "#f76c8f"], [50, 526, "#a56be0"], [334, 492, "#a56be0"], [310, 522, "#f76c8f"], [340, 556, "#fff"], [290, 564, "#ff9b3d"]].forEach(function (c) { t += cicek(c[0], c[1], c[2]); });
    var d = ""; for (var b = 0; b <= ZIRVE * 6; b++) { var q = tas(Math.min(b / 6, ZIRVE - 0.001)); if (b === ZIRVE * 6) q = tas(ZIRVE); if (b > (ZIRVE - 1) * 6) { var u = (b - (ZIRVE - 1) * 6) / 6, s = tas(ZIRVE - 1), e = tas(ZIRVE); q = { x: s.x + (e.x - s.x) * u, y: s.y + (e.y - s.y) * u }; } d += (b ? "L" : "M") + q.x.toFixed(1) + " " + q.y.toFixed(1); }
    t += P(d, "none", C("#8a6a3c", 27)) + P(d, "none", C("#f3dfb4", 21));
    for (b = 0; b < ZIRVE; b++) { var m = tas(b); t += E(m.x, m.y, 12.5, 9, b % 4 ? "#fffaf0" : "#ffd54a", C("#b9975b", 1.8)) + T(m.x, m.y + 4, 11, "#5b4420", b || "•"); }
    var z = tas(ZIRVE); t += saray(z.x, z.y - 4) + E(z.x, z.y + 1, 88, 16, "#ffd54a", C("#8a5a00", 2.5)) + T(z.x, z.y + 4.5, 12, "#5b3a00", "ZİRVE");
    BOLGE.forEach(function (a, i) { var yy = [574, 462, 344, 228, 112][i], sag = i % 2; if (i < 4) t += K(sag ? 246 : 8, yy - 13, 106, 19, "#2b2140", 9, 'opacity=".72"') + T(sag ? 299 : 61, yy + 1, 11.5, "#fff", a); });
    return t;
  })();
  function yol(yaya) {
    var t = ZEMIN;
    O.kisi.map(function (p, i) { return i; }).sort(function (a, b) { return O.kisi[b].adim - O.kisi[a].adim || (a === O.kim) - (b === O.kim); }).forEach(function (i) {
      var p = O.kisi[i], q = yer(i, p.adim);
      t += '<g class="my-p" data-p="' + i + '" transform="translate(' + q.x.toFixed(1) + " " + q.y.toFixed(1) + ')"><g class="' + (yaya === i ? "my-zipla" : "") + '">' + piyon(p) + "</g></g>";
    });
    return '<svg class="my-yol' + (O.kisi.some(function (p) { return p.adim >= 15; }) ? " yakin" : "") + '" viewBox="0 ' + -UST + " 360 " + (BOY + UST) + '" role="img" aria-label="' + esc(O.kisi.map(function (p) { return p.ad + " " + p.adim + ". basamakta"; }).join(", ")) + '">' + t + "</svg>";
  }

  // ---- İngilizce ses: cihazın kendi sesi ----
  function soyle(m, yavas) {
    var s = window.speechSynthesis; if (!s || !A.ses || !m) return;
    try { s.cancel(); var u = new SpeechSynthesisUtterance(m), l = s.getVoices().filter(function (v) { return v.lang.replace("_", "-") === "en-US"; }); u.lang = "en-US"; u.rate = yavas ? 0.65 : 0.85; var v = l.filter(function (v) { return /Samantha|Ava|Google US/.test(v.name); })[0] || l[0]; if (v) u.voice = v; s.speak(u); } catch (e) {}
  }

  // ---- Ünite verisi: kelime ve resimler obur-kelime-uNN.js (KK_OKU), cümle ve konu soruları word-path-uNN.js (KK_WP); gerekince iner ----
  var DEPO = window.KK_OKU = window.KK_OKU || {}, YOL = window.KK_WP = window.KK_WP || {}, KOD = document.currentScript ? document.currentScript.src : "", hataV = false;
  function hazir(u) { return !!(DEPO[u] && YOL[u] && (u < 2 || DEPO[u - 1])); }
  function indir(u, ol) {
    var is = [["obur-kelime", DEPO, u], ["word-path", YOL, u]], kalan = 0, bozuk = 0; if (u > 1) is.push(["obur-kelime", DEPO, u - 1]);
    is = is.filter(function (x) { return !x[1][x[2]]; }); kalan = is.length; if (!kalan) return ol(true);
    is.forEach(function (x) { var s = document.createElement("script"); s.src = KOD.replace("word-path.js", x[0] + "-u" + iki(x[2]) + ".js"); s.onload = s.onerror = function () { if (!x[1][x[2]]) { bozuk = 1; s.remove(); } if (!--kalan) ol(!bozuk); }; document.head.appendChild(s); });
  }
  function kel(w) { for (var u in DEPO) for (var i = 0; i < DEPO[u].k.length; i++) if (DEPO[u].k[i].e === w) return DEPO[u].k[i]; return null; }
  function resim(w, k) { var x = kel(w); return x ? '<img class="' + (k || "") + '" src="' + x.r + '" alt="' + (k === "wp-sikr" ? "" : esc(x.t)) + '">' : ""; }

  // ---- Sorular: {k: konu, b: başlık, a: 3 adım, l: son cümle}; adımda g: sahne verisi, w: sayılan kelime/cümle, on: açılınca, m: bilince okunan ----
  function ogretilen(u, z) { return [].concat.apply([], DEPO[u].b.slice(0, z + 1).map(function (b) { return b.ogren ? b.w : []; })); }   // yalnız öğretilen kelime sorulur
  function sec(l, n) {   // az görülen ve yanılınan kelime önce gelir
    var gor = {}; l = l.filter(function (w) { var c = typeof w === "string" ? w : w[0]; return gor[c] ? false : gor[c] = true; });
    return l.map(function (w) { var c = typeof w === "string" ? w : w[0]; return [w, (A.gw[c] || 0) - 2.5 * (A.zw[c] || 0) + Math.random() * 1.2]; }).sort(function (a, b) { return a[1] - b[1]; }).slice(0, n).map(function (x) { return x[0]; });
  }
  function celdir(u, w, havuz) {   // resmi ya da anlamı karışan kelime şık olmaz
    var l = [w], t = [kel(w).t]; karistir(havuz.slice()).concat(karistir(ogretilen(u, 9))).forEach(function (x) { if (l.length < 3 && l.indexOf(x) < 0 && t.indexOf(kel(x).t) < 0 && !l.some(function (y) { return DEPO[u].z.some(function (g) { return g.indexOf(x) >= 0 && g.indexOf(y) >= 0; }); })) { l.push(x); t.push(kel(x).t); } });
    return l.slice(1);
  }
  function harf(w) { return w.charAt(0) + " ile başlıyor, " + w.replace(/ /g, "").length + " harfli."; }
  function resimA(u, w, havuz) { var a = adim("Bu ne?", w, celdir(u, w, havuz), "Aradığın kelime " + harf(w)); a.g = { t: 0, w: w }; a.w = w; a.m = w; return a; }
  function dinleA(u, w, havuz) { var a = adim("Dinle, oku. <b>Hangi resim?</b>", { w: w }, celdir(u, w, havuz).map(function (x) { return { w: x }; }), "Türkçesi: " + kel(w).t); a.g = { t: 1, w: w }; a.w = w; a.on = w; a.m = w; return a; }
  function harfA(w) {
    var yer = [], i, c, sl = "aeiou"; for (i = 1; i < w.length; i++) if (w[i] !== " ") yer.push(i);
    var un = yer.filter(function (i) { return sl.indexOf(w[i]) >= 0; }); i = rast(un.length && Math.random() < 0.7 ? un : yer); c = w[i];
    var a = adim("Hangi harf <b>eksik</b>?", c, karistir((sl.indexOf(c) >= 0 ? sl : "bcdfghklmnprstwy").split("").filter(function (x) { return x !== c; })), "Kelimeyi dinle: " + w.charAt(0) + " ile başlıyor."); a.g = { t: 2, w: w, i: i }; a.w = w; a.on = w; a.m = w; return a;
  }
  function cumleA(u, w, havuz) { var c = rast(YOL[u].c[w]), a = adim("Boşluğa <b>hangisi</b> gelir?", w, celdir(u, w, havuz), "Türkçesine bak: " + kel(w).t + ". Kelime " + harf(w)); a.g = { t: 3, c: c[0], d: c[1], tr: c[2] }; a.w = w; a.m = c[0].replace("_", c[1]); return a; }
  function konuA(m, iki) { var a = adim("Boşluğa <b>hangisi</b> gelir?", m[1], iki === 2 ? m[2].slice(0, 1) : m[2], m[4]); a.g = { t: 3, c: m[0], d: m[1], tr: m[3], r: m[5] }; a.w = m[0]; a.m = m[0].replace("_", m[1]); return a; }
  function dogruA(m) { var t = function (x) { return m[0].replace("_", x); }, a = adim("<b>Hangisi doğru?</b>", t(m[1]), m[2].map(t), m[4]); a.g = { t: 4, c: t(m[1]), tr: m[3], r: m[5] }; a.w = m[0]; a.m = t(m[1]); return a; }
  // Bölüm türleri: 0 resimden kelime, 1 dinle ve oku, 2 eksik harf, 3 cümlede, 4 karışık kelime; 5 konu, 6 hangisi doğru, 7 karışık konu
  function uret(k, bo) {
    var u = Math.floor(k / 2) + 1, b = BOLUM[k][bo], t = b[1], hep = ogretilen(u, 9), havuz = t < 5 && b[2].length ? b[2] : hep, a, B = YOL[u].b, hepB = [].concat.apply([], B), s;
    if (t === 4) { s = sec(havuz, 3); var e = u > 1 && havuz === hep && Math.random() < 0.5 ? ogretilen(u - 1, 9).filter(function (w) { return hep.indexOf(w) < 0; }) : null; a = [e ? resimA(u - 1, sec(e, 1)[0], e) : resimA(u, s[0], havuz), dinleA(u, s[1], havuz), cumleA(u, s[2], havuz)]; }
    else if (t < 4) a = sec(havuz, 3).map(function (w) { return t === 0 ? resimA(u, w, havuz) : t === 1 ? dinleA(u, w, havuz) : t === 2 ? harfA(w) : cumleA(u, w, havuz); });
    else if (t === 7) { var on = {}; a = B.map(function (l, i) { var m = sec(l.filter(function (x) { return !on[x[0]]; }), 1)[0]; on[m[0]] = 1; return (i === 1 ? dogruA : konuA)(m); }); }
    else a = sec(t === 5 ? B[b[2]] : hepB, 3).map(function (m) { return t === 5 ? konuA(m, b[2] ? 3 : 2) : dogruA(m); });
    return { k: k, b: ["Bu ne?", "Dinle, oku, bul", "Eksik harfi bul", "Cümleyi tamamla", "Hepsi bir arada", b[0], "Hangisi doğru?", "Hepsi bir arada"][t], a: a, l: t < 4 ? a.map(function (x) { return x.w + ": " + kel(x.w).t; }).join(" · ") : a[2].m.replace(/[.!]$/, "") };
  }
  function sayac(q) { q.a.forEach(function (a) { A.gw[a.w] = (A.gw[a.w] || 0) + 1; }); }
  function zorla(w, n) { var z = Math.max(0, Math.min(4, (A.zw[w] || 0) + n)); if (z) A.zw[w] = z; else delete A.zw[w]; }

  // ---- Sahne: s = bakılan adım, c = cevabı göster ----
  function hop(m) { return '<button type="button" class="wp-ses" data-is="soyle" data-m="' + esc(m) + '" aria-label="Dinle">🔊</button>'; }
  function anlam(w) { var k = kel(w); return '<p class="wp-tr">' + esc(k.o) + " · <b>" + esc(k.t) + "</b></p>"; }
  function sahne(q, s, c) {
    var g = q.a[s].g, t = "", y = '<u class="wp-bos">?</u>';
    if (g.t === 0) t = resim(g.w, "wp-res") + '<div class="wp-yan">' + (c ? '<p class="wp-kel ok" lang="en">' + esc(g.w) + "</p>" + anlam(g.w) + hop(g.w) : '<p class="wp-kel">?</p>') + "</div>";
    else if (g.t === 1) t = hop(g.w) + '<div class="wp-yan"><p class="wp-kel' + (c ? " ok" : "") + '" lang="en">' + esc(g.w) + "</p>" + (c ? anlam(g.w) : '<p class="wp-tr">Dokun, dinle</p>') + "</div>";
    else if (g.t === 2) t = resim(g.w, "wp-res") + '<div class="wp-yan"><p class="wp-kel" lang="en">' + esc(g.w.slice(0, g.i)) + (c ? '<u class="wp-bos ok">' + g.w[g.i] + "</u>" : y) + esc(g.w.slice(g.i + 1)) + "</p>" + anlam(g.w).replace(/<p class="wp-tr">.*? · /, '<p class="wp-tr">') + hop(g.w) + "</div>";
    else {
      var p = (g.c || "").split("_"), m = g.t === 4 ? (c ? '<span class="ok">' + esc(g.c) + "</span>" : "") : esc(p[0]) + (c ? '<u class="wp-bos ok">' + esc(g.d) + "</u>" : y) + esc(p[1]);
      t = (g.r ? resim(g.r, "wp-res") : "") + '<div class="wp-yan">' + (m ? '<p class="wp-cum" lang="en">' + m + "</p>" : "") + '<p class="wp-tr">' + esc(g.tr) + "</p>" + (c ? hop(g.t === 4 ? g.c : g.c.replace("_", g.d)) : "") + "</div>";
    }
    return '<div class="wp-sahne">' + t + "</div>";
  }
  function kartlar() {   // yeni kelimeler önce kartlarda: resim, yazılış, okunuş, Türkçe; dokununca okur
    var b = BOLUM[O.tk][O.bo], u = O.unite, l = b[4];
    return '<div class="ky-sahne my-sahne my-soru my-ornek" style="--renk:' + KONU[O.tk][2] + '"><div class="my-ust"><span class="my-kitap">📖</span><span><b>' + KONU[O.tk][1] + "</b><small>" + bolumAd() + '</small></span></div><div class="my-kart"><p class="wp-not">' + b[3] + '</p><div class="wp-izgara">' + l.map(function (w) { var k = kel(w); return '<button type="button" data-is="soyle" data-m="' + esc(w) + '"><img src="' + k.r + '" alt=""><b lang="en"' + (w.length > 8 ? ' class="uzun"' : "") + ">" + esc(w) + "</b><small>" + esc(k.o) + "</small><span>" + esc(k.t) + "</span></button>"; }).join("") + "</div></div>" + dugme("atla", "Hazırım, soruya geç!", "ky-basla") + alt() + "</div>";
  }
  function sik(o) { return o.w ? resim(o.w, "wp-sikr") : '<span lang="en">' + esc(o) + "</span>"; }

  // ---- Oyun ----
  var O = null, bekle = 0, bitirSor = false, bastanSor = false, tam = false;
  function basla() {
    O = { kisi: A.kisi.slice(0, A.n).map(function (p, i) { return { ad: (p.ad || "").trim() || (A.n === 1 ? HAYVAN[p.sekil][0] : (i + 1) + ". oyuncu"), renk: p.renk, sekil: p.sekil, adim: 0, ilk: 0, top: 0 }; }), kim: ara(0, A.n - 1), tur: 1, sira: 0, deste: [], zor: A.zor, unite: A.unite, konu: KONU.map(function (_, i) { return Math.floor(i / 2) + 1 === A.unite && A.konu[i % 2]; }), q: null, durum: "sira", son: null };
    if (A.n === 1 && A.bil) { var k = O.kisi[0]; O.kisi.push({ ad: "Bilgisayar", bil: A.bil, renk: k.renk === 1 ? 4 : 1, sekil: (k.sekil + 1) % HAYVAN.length, adim: 0, ilk: 0, top: 0 }); }
    O.durum = turKonu() ? "ornek" : "sira"; say(A.n === 1 && A.bil ? "bilgisayar" : A.n + "-kisi");
  }
  function turKonu() {   // herkes turda aynı konudan, aynı türden soru çözer: yarış adil olur
    var l = KSIRA.filter(function (k) { return O.konu[k]; }); O.say = O.say || []; O.iyi = 0;
    if (O.zor === 3) {   // adım adım: en geride kalan konu önce; bir konuda bölüm geçilince ya da 3 tur sonra öbür konuya
      if (O.tk === undefined || O.gecti || ++O.kt > 3) { O.tk = konuSec(l, O.tk); O.kt = 1; } O.gecti = 0;
      O.bo = bolum(O.tk); if (A.gor[O.tk] < O.bo) { ornekAc(); return true; } return false;
    }
    if (!O.deste.length) O.deste = karistir(l);
    O.tk = O.deste.pop(); O.bo = ara(0, BOLUM[O.tk].length - 1); return false;
  }
  function konuSec(l, eski) { var j = l.indexOf(eski), en = -1, m = 9; for (var i = 1; i <= l.length; i++) { var k = l[(j + i + l.length) % l.length], u = Math.min(1, (bolumBitti(k) ? 1 : bolum(k) / BOLUM[k].length)) + (k === eski ? 0.001 : 0); if (u < m - 1e-9) { m = u; en = k; } } return en; }
  function bolum(k) { return Math.min(Math.floor(A.sev[k] / GEC), BOLUM[k].length - 1); }
  function bolumBitti(k) { return A.sev[k] >= BOLUM[k].length * GEC; }
  function soruUret() { var p = O.kisi[O.kim], i = O.zor === 3 && bolumBitti(O.tk) ? ara(0, BOLUM[O.tk].length - 1) : O.bo; if (p.kolay) { i = Math.max(0, i - 1); p.kolay = 0; } return uret(O.tk, i); }   // takılana bir bölüm kolayı gelir
  function ornekAc() { O.q = uret(O.tk, O.bo); O.ad = 0; O.durum = "ornek"; }
  function ornekBitti() { A.gor[O.tk] = Math.max(A.gor[O.tk], O.bo); yaz("ayar", A); O.q = null; O.durum = "sira"; if (O.kisi.length === 1) soruAc(); }
  // Tur sonu: oyuncuların en az yarısı 3 adımın 2'sini ilk denemede bildiyse bölümde bir yıldız
  function turSonu() { if (O.zor !== 3) return; var n = O.kisi.filter(function (p) { return !p.bil; }).length, e = bolum(O.tk), d = bolumBitti(O.tk); if (O.iyi * 2 >= n && !d) { A.sev[O.tk]++; yaz("ayar", A); if (bolum(O.tk) > e || bolumBitti(O.tk)) O.gecti = 1; } else if (d) O.gecti = 1; }
  function bolge(b) { return b > 16 ? 4 : b > 12 ? 3 : b > 7 ? 2 : b > 3 ? 1 : 0; }
  var VARIS = ["", "Mavi Göl'e vardın! ⛵", "Çam Ormanı'na girdin! 🌲", "Karlı Tepe'ye çıktın! ☃️", "Yıldızlara ulaştın! 🌠"], SURPRIZ = ["🦋", "🐟 🐬 🐠 💧", "🦋 🐿️ 🍄 🦉", "❄️ ⛄ ❄️ 🐧", "⭐ 🌟 🌠 ✨"];
  function kala(p) { var n = ZIRVE - p.adim; return n > 0 && n < 6 ? '<p class="my-az">🏰 Saraya yalnız ' + n + " basamak kaldı!</p>" : ""; }
  function soruAc() { O.q = soruUret(); O.ad = 0; O.kacan = 0; O.yan = []; O.ok = null; O.coz = 0; O.zorlandi = 0; O.durum = "soru"; sayac(O.q); cal(O.kisi[O.kim].adim > 14 ? "kalp" : "tik"); soyle(O.q.a[0].on); }
  function cevap(x) {
    var q = O.q.a[O.ad]; if (bekle || O.coz || O.yan.indexOf(x) >= 0) return;
    if (x !== q.d) { O.yan.push(x); if (O.yan.length === 1) { zorla(q.w, 2); yaz("ayar", A); } if (O.yan.length > 1) { O.coz = 1; O.zorlandi = 1; setTimeout(function () { soyle(q.m); }, 450); } cal("yanlis"); return ciz(); }
    var p = O.kisi[O.kim], ilk = !O.yan.length; p.top++; if (ilk) { p.ilk++; O.kacan++; zorla(q.w, -1); yaz("ayar", A); }
    O.ok = x; cal("dogru", Math.min(ZIRVE, p.adim + O.kacan)); setTimeout(function () { soyle(q.m); }, 450);
    bekle = 1; O.ad++; ciz(); var benim = O;
    setTimeout(function () { bekle = 0; if (O === benim) ilerle(); }, (O.ad === 3 ? 2300 : 1900) + (q.g.t > 2 ? 900 : 0));
  }
  function ilerle() {   // bitiren herkes en az 1 basamak çıkar
    O.ok = null; O.yan = []; O.coz = 0; if (O.ad < 3) { ciz(); return soyle(O.q.a[O.ad].on); }
    var p = O.kisi[O.kim], eski = p.adim; p.adim = Math.min(ZIRVE, eski + 1 + O.kacan); if (O.kacan > 1) O.iyi = (O.iyi || 0) + 1; p.kolay = O.zorlandi;
    O.son = { n: p.adim - eski, tam: O.kacan === 3, eski: eski, l: O.q.l, b: bolge(p.adim) > bolge(eski) ? bolge(p.adim) : 0 }; O.durum = "sonuc"; O.q = null;
    ciz(); basaDon(); yurut(O.kim, eski, p.adim);
  }
  // 🤖 Bilgisayar: sorusunu kendi çözer, her adımı seviyesine göre bilir ya da bilemez
  var robotZ = 0;
  function robot() {
    clearTimeout(robotZ); if (!O || O.durum !== "sira" || !O.kisi[O.kim].bil) return; var benim = O;
    robotZ = setTimeout(function () {
      if (O !== benim || O.durum !== "sira") return;
      var p = O.kisi[O.kim], q = soruUret(), n = 0, eski = p.adim; for (var i = 0; i < 3; i++) if (Math.random() < [0, 0.45, 0.68, 0.9][p.bil]) n++;
      p.top += 3; p.ilk += n; p.adim = Math.min(ZIRVE, eski + 1 + n); O.son = { n: p.adim - eski, tam: n === 3, eski: eski, l: q.l, b: 0 }; O.durum = "sonuc";
      ciz(); yurut(O.kim, eski, p.adim);
    }, 1700);
  }
  function siradaki() {
    O.sira++; O.kim = (O.kim + 1) % O.kisi.length; O.durum = "sira"; O.son = null;
    if (O.sira >= O.kisi.length) { O.sira = 0; O.tur++; turSonu(); if (O.kisi.some(function (p) { return p.adim >= ZIRVE; })) { O.durum = "bitti"; if (O.kisi.some(function (p) { return p.adim >= ZIRVE && !p.bil; })) { cal("zirve"); setTimeout(function () { senlik(12); }, 60); } return; } if (turKonu()) return; }
    if (O.kisi.length === 1) soruAc();
  }
  function yurut(i, a, b) {
    var h = hiz(a), son = O.son; if (b > a) cal("yuru", a, b - a);
    setTimeout(function () { if (!O || O.son !== son) return; if (b >= ZIRVE) { if (!O.kisi[i].bil) { cal("zirve"); senlik(6); } } else if (son.b) { cal("bolge", son.b); surpriz(i, b, son.b); } }, (b - a) * h + 120);
    var g = kutu.querySelector('[data-p="' + i + '"]'); if (!g || !g.animate || yavas || b <= a) return;
    var k = [], n = (b - a) * 8; for (var j = 0; j <= n; j++) { var u = a + j / 8, c = Math.floor(u), f = u - c, p = yer(i, c), q = yer(i, Math.min(b, c + 1)); k.push({ transform: "translate(" + (p.x + (q.x - p.x) * f) + "px," + (p.y + (q.y - p.y) * f - 15 * Math.sin(Math.PI * f)) + "px)" }); }
    g.animate(k, { duration: (b - a) * h, easing: "linear" });
  }

  // Yeni bölgeye girince piyonun çevresinden küçük sürprizler saçılır
  function surpriz(i, b, k) {
    var s = kutu.querySelector(".my-yol"), q = yer(i, b), l = SURPRIZ[k].split(" "); if (!s || yavas) return;
    for (var n = 0; n < 16; n++) {
      var t = document.createElementNS("http://www.w3.org/2000/svg", "text"), a = n * Math.PI / 8, u = 46 + (n % 3) * 26; t.textContent = l[n % l.length]; t.setAttribute("font-size", 15 + (n % 3) * 5); t.setAttribute("text-anchor", "middle"); s.appendChild(t);
      if (t.animate) t.animate([{ transform: "translate(" + q.x + "px," + (q.y - 25) + "px) scale(.2)", opacity: 0 }, { transform: "translate(" + (q.x + u * Math.cos(a)) + "px," + (q.y - 30 + u * Math.sin(a)) + "px) scale(1.2)", opacity: 1, offset: 0.35 }, { transform: "translate(" + (q.x + u * 1.25 * Math.cos(a)) + "px," + (q.y - 10 + u * 1.25 * Math.sin(a)) + "px) scale(.9)", opacity: 0 }], { duration: 1900 + (n % 4) * 200, easing: "ease-out", fill: "both" });
    }
  }
  // 🎆 Havai fişek: bütün ekranın üstünde, dokunmayı engellemez; ekran yenilenince kendiliğinden biter
  function senlik(adet) {
    if (yavas) return; var c = document.createElement("canvas"), x = c.getContext("2d"), W = innerWidth, H = innerHeight, R = Math.min(2, window.devicePixelRatio || 1), t0 = 0, son = 0, f = [], p = [], atilan = 0;
    c.className = "my-fisek"; c.width = W * R; c.height = H * R; x.scale(R, R); kutu.appendChild(c);
    function iz(a, b, u, v, renk, k) { x.strokeStyle = renk; x.lineWidth = k; x.beginPath(); x.moveTo(a, b); x.lineTo(u, v + 0.1); x.stroke(); }
    x.lineCap = "round"; requestAnimationFrame(function kare(t) {
      if (!c.isConnected) return; if (!t0) { t0 = t; son = t; } var d = Math.min(0.05, (t - son) / 1000); son = t;
      if (atilan < adet && t - t0 > atilan * 480) { atilan++; f.push({ x: W * (0.15 + Math.random() * 0.7), y: H, v: H * (0.95 + Math.random() * 0.25), h: H * (0.14 + Math.random() * 0.34), r: ara(0, 359) }); cal("fisek"); }
      x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.16)"; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "lighter";
      f = f.filter(function (a) {
        iz(a.x, a.y, a.x, a.y -= a.v * d, "#ffe9a0", 4); if (a.y > a.h) return true;
        var tur = ara(0, 2), B = Math.min(W, H) * (0.42 + Math.random() * 0.25); cal("patla");
        for (var i = 0; i < 90; i++) { var u = i * Math.PI / 45, k = tur === 1 ? 1 : tur === 2 ? 0.55 + 0.45 * Math.abs(Math.sin(u * 2.5)) : 0.3 + Math.random() * 0.7; p.push({ x: a.x, y: a.y, a: B * k * Math.cos(u), b: B * k * Math.sin(u), o: 1, s: 0.55 + Math.random() * 0.35, r: a.r + (i % 3 ? 0 : 50) }); } return false;
      });
      p = p.filter(function (a) { var ex = a.x, ey = a.y; a.x += a.a * d; a.y += a.b * d; a.a *= 1 - 1.5 * d; a.b = a.b * (1 - 1.5 * d) + 75 * d; a.o -= a.s * d; if (a.o <= 0) return false; iz(ex, ey, a.x, a.y, "hsla(" + a.r + ",100%," + (55 + a.o * 20) + "%," + a.o + ")", 4.5); return true; });
      if (atilan < adet || f.length || p.length) requestAnimationFrame(kare); else c.remove();
    });
  }

  // ---- Ekranlar ----
  function dugme(is, yazi, sinif, ek) { return '<button type="button" class="' + (sinif || "") + '" data-is="' + is + '"' + (ek || "") + ">" + yazi + "</button>"; }
  function kim(p) { return '<b class="my-ad" style="background:' + RENK[p.renk] + '">' + esc(p.ad) + "</b>"; }
  function simge(k) { return '<span class="my-kitap">' + (k % 2 ? "💬" : "🖼️") + "</span>"; }
  function ayar() {
    var s = "", kayit = oku("oyun", null);
    for (var i = 0; i < A.n; i++) { var p = A.kisi[i]; s += '<div class="my-kisi" style="--r:' + RENK[p.renk] + '"><span>' + piyonSvg(p) + '</span><input id="my-ad' + i + '" maxlength="12" autocomplete="off" aria-label="' + (i + 1) + '. oyuncunun adı" placeholder="' + (i + 1) + '. oyuncu" value="' + esc(p.ad) + '">' + dugme("renk", "Renk", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun rengi, şu an " + RENK_AD[p.renk] + '"') + dugme("sekil", "Hayvan", "", ' data-i="' + i + '" aria-label="' + (i + 1) + ". oyuncunun hayvanı, şu an " + HAYVAN[p.sekil][0] + '"') + "</div>"; }
    return '<div class="ky-ayar">' + (kayit ? dugme("surdur", "Yarım kalan oyuna devam et", "ky-basla") : "") +
      '<div><h2>Kaç kişi oynuyor?</h2><div class="ky-sec my-dort">' + [1, 2, 3, 4].map(function (n) { return dugme("n", n, "", ' data-n="' + n + '" aria-pressed="' + (A.n === n) + '"'); }).join("") + "</div>" + (A.n === 1 ? '<div class="ky-sec my-dort">' + ["Tek başına", "🤖 Kolay", "🤖 Orta", "🤖 Zor"].map(function (z, i) { return dugme("bil", z, "", ' data-n="' + i + '" aria-pressed="' + (A.bil === i) + '"'); }).join("") + '</div><p class="my-not">' + (A.bil ? "Bilgisayarla sırayla soru çözer, saraya yarışırsın." : "İstersen bilgisayarla da yarışabilirsin.") + "</p>" : "") + "</div>" +
      "<div><h2>Adını yaz, piyonunu seç</h2>" + s + "</div>" +
      '<div><h2>Hangi ünite?</h2><div class="ky-sec my-dort">' + UNITE.map(function (_, i) { return dugme("unite", "Unit " + (i + 1), "", ' data-n="' + (i + 1) + '" aria-pressed="' + (A.unite === i + 1) + '"'); }).join("") + '</div><p class="my-not"><b lang="en">' + UNITE[A.unite - 1][0] + "</b>: " + UNITE[A.unite - 1][1] + "</p></div>" +
      '<div><h2>Ne çalışalım?</h2><div class="my-konular">' + [2 * A.unite - 2, 2 * A.unite - 1].map(function (i) { var k = KONU[i]; return dugme("konu", simge(i) + "<span>" + k[1] + "</span>" + (A.zor === 3 ? "<small>" + (bolumBitti(i) ? "🏅 Hepsi bitti" : bolum(i) + 1 + "/" + BOLUM[i].length + " " + BOLUM[i][bolum(i)][0]) + "</small>" : ""), "", ' data-n="' + i + '" aria-pressed="' + !!A.konu[i % 2] + '"'); }).join("") + "</div></div>" +
      '<div><h2>Nasıl oynayalım?</h2><div class="ky-sec my-ikili">' + [3, 2].map(function (i) { var z = ["Kolay", "Zor", "Karışık", "📖 Adım adım"][i]; return dugme("zor", z, "", ' data-n="' + i + '" aria-pressed="' + (A.zor === i) + '"'); }).join("") + "</div><p class=\"my-not\">" + ["", "", "Bütün bölümlerden karışık soru gelir.", "Kolaydan başlar, kaldığın yeri hatırlar."][A.zor] + "</p>" + (A.zor === 3 && A.sev.some(Boolean) ? dugme("bastan", bastanSor ? "Emin misin? Bölümler 1'den başlasın" : "Bölümleri baştan başlat", "ky-az") : "") + "</div>" +
      dugme("basla", "Yola çık!", "ky-basla") + '<p class="my-not">Her soru 3 adım. İlk denemede bildiğin her adım 1 basamak, üçünü de bilirsen 1 basamak daha çıkarsın.</p>' + (hataV ? '<p class="my-not">Ünite yüklenemedi. İnternetini kontrol edip yeniden dene.</p>' : "") + "</div>";
  }
  function alt() { return '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç", "ky-az") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Oyunu bitir", "ky-az") + "</div>"; }
  function soru() {
    var p = O.kisi[O.kim], q = O.q, no = bekle ? O.ad - 1 : O.ad, a = q.a[no], yan = O.yan.length && !bekle, res = a.o.some(function (o) { return o.w; }), uzun = !res && a.o.some(function (o) { return typeof o === "string" && o.length > 8; });
    var coz = O.coz && !bekle, ser = ""; for (var i = 0; i < 3; i++) ser += '<i class="' + (i < O.kacan ? "d" : "") + '"></i>';
    return '<div class="ky-sahne my-sahne my-soru" style="--renk:' + KONU[q.k][2] + '"><div class="my-ust"><span class="my-kucuk">' + piyonSvg(p) + "</span><span>" + kim(p) + "<small>" + KONU[q.k][1] + " · Adım " + (no + 1) + "/3</small></span>" + '<span class="my-serit" aria-label="Bu soruda ' + O.kacan + ' basamak kazandın">' + ser + '</span></div><div class="my-kart"><h2>' + q.b + "</h2>" + sahne(q, no, bekle || coz) +
      '<p class="my-adim" aria-live="polite"><span>' + (bekle && O.ad === 3 ? "🎉 " + esc(q.l) : a.s) + '</span></p><div class="my-sik' + (res ? " resim" : uzun ? " uzun" : "") + '">' + a.o.map(function (o, x) { var y = O.yan.indexOf(x) >= 0 && !(bekle && O.ok === x); return dugme("cevap", sik(o), bekle && O.ok === x || coz && x === a.d ? "dogru" : y ? "yanlis" : "", ' data-n="' + x + '"' + (y || bekle || coz ? " disabled" : "")); }).join("") + "</div>" +
      '<p class="my-ipucu" aria-live="polite">' + (coz ? "Birlikte bulduk! " + esc(a.i) : yan ? "💡 " + esc(a.i) : bekle ? (O.yan.length ? "Şimdi oldu!" : "Doğru!") : "") + "</p>" + (coz ? dugme("anladim", "Anladım!", "ky-basla") : "") + "</div>" + alt() + "</div>";
  }
  function bolumAd() { return O.zor !== 3 ? "" : bolumBitti(O.tk) ? "Tekrar: bütün bölümler" : "Bölüm " + (O.bo + 1) + "/" + BOLUM[O.tk].length + ": " + BOLUM[O.tk][O.bo][0]; }
  function ornek() {
    if (BOLUM[O.tk][O.bo][4]) return kartlar();   // 📖 yeni bölüm: bir örnek adım adım birlikte çözülür
    var q = O.q, b = BOLUM[O.tk][O.bo], a = O.ad ? q.a[O.ad - 1] : null, c = a && a.o[a.d];
    return '<div class="ky-sahne my-sahne my-soru my-ornek" style="--renk:' + KONU[q.k][2] + '"><div class="my-ust"><span class="my-kitap">📖</span><span><b>' + KONU[O.tk][1] + "</b><small>" + bolumAd() + '</small></span></div><div class="my-kart"><h2>' + q.b + "</h2>" + (O.ad ? sahne(q, O.ad - 1, 1) : "") +
      '<p class="my-adim" aria-live="polite"><span>' + (a ? a.s : b[3]) + "</span></p>" + (a ? '<div class="my-cevap' + (typeof c === "object" ? " resim" : "") + '">' + sik(c) + '</div><p class="my-ipucu">💡 ' + esc(a.i) + (O.ad === 3 ? " <b>" + esc(q.l) + "</b>" : "") + "</p>" : "") + "</div>" + dugme("ileri", O.ad === 3 ? "Anladım, soruya geç!" : O.ad ? "Sonraki adım" : "Birlikte çözelim", "ky-basla") + (O.ad < 3 ? dugme("atla", "Örneği geç", "ky-az") : dugme("yeniornek", "Bir örnek daha", "ky-az")) + "</div>";
  }
  function oyun() {
    if (O.durum === "ornek") return ornek();
    var p = O.kisi[O.kim], u, s = O.son;
    if (O.durum === "soru") return soru();
    if (O.durum === "sira" && p.bil) u = "<h2>🤖 " + kim(p) + " çözüyor…</h2><p>Sorusunu düşünüyor.</p></div>";
    else if (O.durum === "sira") u = "<h2>Sıra: " + kim(p) + "</h2><p>" + "Unit " + O.unite + ": <b>" + KONU[O.tk][1] + "</b>" + (O.zor === 3 ? "<br>" + bolumAd() : "") + "</p>" + kala(p) + "</div>" + dugme("soru", "Soruyu aç", "ky-basla") + (O.zor === 3 ? dugme("ornek", "📖 Önce örneğe bak", "ky-az") : "");
    else { var son = O.kisi[(O.kim + 1) % O.kisi.length], sonT = O.sira === O.kisi.length - 1 && O.kisi.some(function (x) { return x.adim >= ZIRVE; }); u = "<h2>" + (p.bil ? (p.adim >= ZIRVE ? "Bilgisayar saraya ulaştı! 🏰" : s.tam ? "🤖 Hepsini bildi!" : s.n ? "🤖 Bilgisayar çıkıyor" : "🤖 Bu sefer bilemedi") : p.adim >= ZIRVE ? "Saraya ulaştın! 🏰" : s.b ? VARIS[s.b] : s.tam ? "Hepsi doğru! 🌟" : s.n ? "Güzel, çıkıyorsun! 👏" : "Bir dahaki sefere! 💪") + "</h2><p>" + kim(p) + " " + (s.n ? s.n + " basamak çıktı" : "yerinde kaldı") + ". " + esc(s.l) + (s.l.slice(-1) === "?" ? "" : ".") + "</p>" + kala(p) + "</div>" + dugme("devam", sonT ? "Sonucu gör" : O.kisi.length > 1 ? "Sıradaki: " + esc(son.ad) : "Sonraki soru", "ky-basla"); }
    return '<div class="ky-sahne my-sahne"><div class="ky-sonuc" aria-live="polite">' + u + yol(O.durum === "sira" ? O.kim : -1) + alt() + "</div>";
  }
  function bitti() {
    var en = Math.max.apply(0, O.kisi.map(function (p) { return p.adim; })), b = O.kisi.filter(function (p) { return p.adim === en; }), z = en >= ZIRVE;
    return '<div class="ky-sahne my-sahne"><div class="ky-sonuc" aria-live="polite"><h2>' + (!z ? "Oyun yarıda bitti" : "🏆 " + b.map(kim).join(" ve ") + (b.length > 1 ? " birlikte zirvede!" : " zirvede!")) + "</h2></div>" + yol(-1) + '<div class="ky-liste">' + O.kisi.slice().sort(function (a, c) { return c.adim - a.adim; }).map(function (p) { return "<div><b>" + esc(p.ad) + "</b><span>" + p.adim + ". basamak · " + p.top + " adımın " + p.ilk + " tanesi ilk denemede</span></div>"; }).join("") + "</div>" + dugme("basla", "Bir daha oyna", "ky-basla") + dugme("ayar", "Oyuncuları ve konuları değiştir", "ky-az") + "</div>";
  }
  function ciz() { kutu.innerHTML = '<div class="my-tamb">' + dugme("tam", tam ? "✕ Tam ekrandan çık" : "⛶ Tam ekran") + "</div>" + (!O ? ayar() : O.durum === "bitti" ? bitti() : oyun()); if (O && !bekle) yaz("oyun", O.durum === "bitti" ? null : O); robot(); }
  function basaDon() { if (tam) kutu.scrollTop = 0; else kutu.scrollIntoView(); }
  function degis(i, k, n) { var v = A.kisi[i][k], dolu = A.kisi.filter(function (_, j) { return j !== i; }).map(function (p) { return p[k]; }); do { v = (v + 1) % n; } while (dolu.indexOf(v) >= 0); A.kisi[i][k] = v; }
  // ⛶ Tam ekran: kutu bütün ekranı kaplar; tarayıcı gerçek tam ekranı vermezse (iPhone) sayfayı örter. Esc ya da aynı düğmeyle çıkılır.
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamYap(a) {
    tam = a; kutu.classList.toggle("tam", a); document.documentElement.classList.toggle("tam-ekranda", a);
    var b = kutu.querySelector('[data-is="tam"]'); if (b) b.textContent = a ? "✕ Tam ekrandan çık" : "⛶ Tam ekran";
    if (!a) kutu.scrollIntoView();
  }
  function tamDegis() {
    var f, s; if (tam) { if (tamEl()) { f = document.exitFullscreen || document.webkitExitFullscreen; s = f.call(document); } tamYap(false); }
    else { tamYap(true); f = kutu.requestFullscreen || kutu.webkitRequestFullscreen; if (f) try { s = f.call(kutu); } catch (e) {} }
    if (s && s.catch) s.catch(function () {});
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (t) { document.addEventListener(t, function () { if (!tamEl() && tam) tamYap(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && tam && !tamEl() && !document.querySelector("dialog[open]")) tamYap(false); });
  var IS = {
    n: function (b) { A.n = +b.dataset.n; }, bil: function (b) { A.bil = +b.dataset.n; }, renk: function (b) { degis(+b.dataset.i, "renk", RENK.length); }, sekil: function (b) { degis(+b.dataset.i, "sekil", HAYVAN.length); },
    konu: function (b) { var i = +b.dataset.n % 2; A.konu[i] = A.konu[i] ? 0 : 1; if (!A.konu.some(Boolean)) A.konu[i] = 1; }, unite: function (b) { A.unite = +b.dataset.n; }, zor: function (b) { A.zor = +b.dataset.n; },
    basla: function () { basla(); if (O.kisi.length === 1) { O.kim = 0; } cal("dogru", 5); }, surdur: function () { O = oku("oyun", null);  },
    anladim: function () { O.kisi[O.kim].top++; O.ad++; ilerle(); }, ileri: function () { if (O.ad < 3) { O.ad++; cal("dogru", O.ad * 2); var m = O.q.a[O.ad - 1].m; setTimeout(function () { soyle(m); }, 350); } else ornekBitti(); }, atla: ornekBitti, yeniornek: ornekAc, ornek: ornekAc, bastan: function () { if (bastanSor) { A.sev = KONU.map(function () { return 0; }); A.gor = KONU.map(function () { return -1; }); } bastanSor = !bastanSor; }, ayar: function () { O = null; },
    soru: soruAc, devam: siradaki, ses: function () { A.ses = !A.ses; }, bitir: function () { if (bitirSor) { O.durum = "bitti"; bitirSor = false; } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return; var is = b.dataset.is;
    if (is === "tam") return tamDegis();
    if (is === "soyle") return soyle(b.dataset.m, 1);
    if (is === "basla" || is === "surdur") { var g = is === "basla" ? A.unite : (oku("oyun", null) || A).unite; if (!hazir(g)) { b.disabled = true; b.textContent = "Ünite yükleniyor…"; return indir(g, function (t) { hataV = !t; ciz(); if (t) { var y = kutu.querySelector('[data-is="' + is + '"]'); if (y) y.click(); } }); } soyle("Let's go!"); }
    if (is === "cevap") return cevap(+b.dataset.n);
    if (bekle && is !== "ses") return;
    if (is !== "bitir") bitirSor = false; if (is !== "bastan") bastanSor = false;
    IS[is](b); yaz("ayar", A); if (/^(n|bil|renk|sekil|konu|zor|unite)$/.test(is)) cal("tik"); ciz();
    if (/^(basla|surdur|soru|devam|ayar|atla|ornek|yeniornek|ileri)$/.test(is) || (is === "bitir" && O.durum === "bitti")) basaDon();
    else { var y = kutu.querySelector('[data-is="' + is + '"]' + (b.dataset.i ? '[data-i="' + b.dataset.i + '"]' : b.dataset.n ? '[data-n="' + b.dataset.n + '"]' : "")); if (y) y.focus({ preventScroll: true }); }
  });
  kutu.addEventListener("input", function (e) { var m = /^my-ad(\d)$/.exec(e.target.id); if (m) { A.kisi[+m[1]].ad = e.target.value; yaz("ayar", A); } });
  window.KK_WPO = { KONU: KONU, DEPO: DEPO, YOL: YOL, kel: kel, indir: indir, BOLUM: BOLUM, A: A, O: function () { return O; }, uret: uret, sahne: sahne, sik: sik };
  ciz();
})();
