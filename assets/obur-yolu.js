/* Obur'un Yolu (Kuzey Kampüs): yiyerek tırmanma oyunu. Konular: kesirler (mide tam 1), eldeli toplama (10 birlik = 1 onluk), para (tutarı tam bul), çıkarma (yavru kuşlara dağıt, onluk boz), çarpma (eşit gruplar, sonra cevap), bölme (kuşlara eşit dağıt, kaç kuş, kaç arttı). Yeni konu: KONU'ya satır + fazlar(). Çizim ve ses kodla. */
(function () {
  "use strict";
  var kok = document.getElementById("oy"); if (!kok) return;
  var KAYIT = "kk-obur-yolu", U = 120, H = 720, LH = 900, ARA = 620, KAPI = LH + 680, TAU = Math.PI * 2;
  // p: böcek kesirleri (tekrar = daha sık), D: ortak payda, z: zemin rengi, s: süsler
  var LV = [
    { ad: "Toprak Altı", k: "1/10'ler", D: 10, p: "1/10 1/10 2/10 2/10 3/10", z: "#8a5a3a", s: "🪨🥔🥕" },
    { ad: "Çimenlik", k: "1/5'ler", D: 5, p: "1/5 1/5 2/5 3/5", z: "#6dbb4f", s: "🌱🍀🌼" },
    { ad: "Çiçek Bahçesi", k: "1/12'ler", D: 12, p: "1/12 2/12 2/12 3/12 4/12 5/12", z: "#e58fb4", s: "🌷🌸🌻" },
    { ad: "Göl Kıyısı", k: "1/8'ler", D: 8, p: "1/8 1/8 2/8 3/8 4/8", z: "#4fb3d9", s: "🪷🌿💧" },
    { ad: "Orman", k: "1/6'ler", D: 6, p: "1/6 1/6 2/6 3/6", z: "#2f8a5b", s: "🌲🍄🌳" },
    { ad: "Kumsal", k: "onda birler ve beşte birler", D: 10, p: "1/10 2/10 1/5 2/5 1/2", z: "#e9b75c", s: "🌴🐚🌵" },
    { ad: "Kırmızı Kayalar", k: "sekizde birler ve dörtte birler", D: 8, p: "1/8 2/8 3/8 1/4 1/2", z: "#d0694a", s: "🪨🌵🔥" },
    { ad: "Karlı Dağ", k: "altıda birler ve üçte birler", D: 6, p: "1/6 2/6 1/3 1/2 2/3", z: "#a9cdea", s: "❄️🏔️⛄" },
    { ad: "Bulutlar", k: "on ikide birlerle karışık", D: 12, p: "1/12 1/6 1/4 1/3 5/12", z: "#8fa6ee", s: "☁️🌈☁️" },
    { ad: "Yıldızlar", k: "hepsi karışık", D: 12, p: "1/12 1/6 1/4 1/3 1/2 3/4", z: "#2c2a63", s: "⭐🪐🌙" }
  ];
  var RENK = ["#e4572e", "#f3a712", "#4caf50", "#2f7ed8", "#9b5de5", "#00a6a6", "#e0559a"];
  // Toplama: n basamak, e: birlikte ve onlukta elde var mı
  var TP = [[1, [1], "birlikler"], [2, [0], "eldesiz toplama"], [2, [1], "eldeli toplama"], [2, [1], "eldeli toplama"], [2, [1], "eldeli toplama"], [2, [1], "eldeli toplama"], [3, [0, 0], "yüzlükler"], [3, [1, 0], "birlikte elde"], [3, [0, 1], "onlukta elde"], [3, [1, 1], "iki kez elde"]];
  var BAS = [["birlik", "#2f7ed8", [1, 2, 3, 4, 5, 6, 8]], ["onluk", "#2e9d5b", [1, 1, 2, 3, 4]], ["yüzlük", "#d6453d", [1, 1, 2, 3]]];
  // Para: [tür (1 tek eşya, 2 iki eşya, 3 para üstü, 4 iki eşya + para üstü), en az, en çok (tutar), adım, paralar, ad, verilen]
  var PR = [[1, 20, 50, 10, [10, 10, 20], "tutarı bul"], [1, 15, 50, 5, [5, 10, 10, 20], "tutarı bul"], [1, 55, 100, 5, [5, 10, 20, 20, 50], "büyük tutarlar"], [2, 30, 60, 5, [5, 10, 10, 20], "iki eşya"], [2, 65, 100, 5, [5, 10, 20, 20, 50], "iki eşya"], [2, 105, 150, 5, [5, 10, 20, 50, 50], "iki eşya"], [3, 10, 40, 5, [5, 10, 10, 20], "50 liranın üstü", 50], [3, 15, 85, 5, [5, 10, 20, 20, 50], "100 liranın üstü", 100], [3, 100, 145, 5, [5, 10, 20, 50, 50], "200 liranın üstü", 200], [4, 15, 65, 5, [5, 10, 20, 20, 50], "iki eşya ve para üstü", 100]];
  // Çıkarma: n basamak, e: birlikte ve onlukta bozma var mı
  var CP = [[1, [], "birlikler"], [2, [0], "bozmadan çıkarma"], [2, [1], "onluk bozma"], [2, [1], "onluk bozma"], [2, [1], "onluk bozma"], [2, [1], "onluk bozma"], [3, [0, 0], "yüzlükler"], [3, [1, 0], "onluk bozma"], [3, [0, 1], "yüzlük bozma"], [3, [1, 1], "iki kez bozma"]];
  // Çarpma: [gruptaki sayı, en az grup, en çok grup, ad]
  var CR = [[[2], 2, 6, "2'ler"], [[5], 2, 6, "5'ler"], [[10], 2, 7, "10'lar"], [[3], 3, 7, "3'ler"], [[4], 3, 7, "4'ler"], [[6], 3, 8, "6'lar"], [[7], 3, 8, "7'ler"], [[8], 3, 8, "8'ler"], [[9], 3, 9, "9'lar"], [[6, 7, 8, 9], 4, 9, "karışık"]];
  // Bölme: [kuş başına elma, en az kuş, en çok kuş, kalan var mı, ad]
  var BL = [[[2], 2, 5, 0, "2'şer dağıt"], [[5], 2, 6, 0, "5'er dağıt"], [[10], 2, 6, 0, "10'ar dağıt"], [[3], 3, 7, 0, "3'er dağıt"], [[4], 3, 7, 0, "4'er dağıt"], [[2, 3, 5], 2, 6, 1, "kalanlı bölme"], [[4, 5], 3, 7, 1, "kalanlı bölme"], [[6, 7], 3, 7, 1, "kalanlı bölme"], [[8, 9], 3, 7, 1, "kalanlı bölme"], [[6, 7, 8, 9], 4, 9, 1, "karışık"]];
  // ==== Kolay yol (01.01.2027, yedi ajanın ortak planı): her bölgede tek yenilik. Yukarıdaki eski tablolar "Usta yolu". ====
  // Kesir: p yenecek dilimler, yan başka dilim (yenmez), resim: yalnız resim, on: bir kısmı baştan dolu
  var KS2 = [{ k: "yarımlar", D: 2, p: "1/2", resim: 1 }, { k: "çeyrekler", D: 4, p: "1/4", yan: "1/2", resim: 1 }, { k: "yarım ve çeyrek", D: 4, p: "1/2 1/4 1/4", resim: 1 }, { k: "1/2 ve 1/4", D: 4, p: "1/2 1/4 1/4" }, { k: "1/3'ler", D: 3, p: "1/3", yan: "1/2 1/6" }, { k: "1/6'lar", D: 6, p: "1/6", yan: "1/3 1/4" }, { k: "1/8'ler", D: 8, p: "1/8", yan: "1/4 1/6" }, { k: "1/5'ler", D: 5, p: "1/5", yan: "1/3 1/10" }, { k: "1/10'lar", D: 10, p: "1/10", yan: "1/5 1/8" }, { k: "eksik dilimler", on: [4, 5, 6, 8] }];
  // Toplama: [a en az, en çok, b en az, en çok, elde olan basamaklar, toplam en az, en çok, ad]
  var TP2 = [[1, 8, 1, 8, [0], 2, 9, "10'a kadar"], [1, 9, 1, 9, [1], 10, 10, "10 yap"], [11, 17, 1, 8, [0], 12, 19, "20'ye kadar"], [3, 9, 2, 9, [1], 11, 18, "10'u geç"], [21, 68, 11, 35, [0], 32, 99, "eldesiz"], [14, 48, 3, 9, [1], 21, 60, "elde 1"], [14, 39, 12, 35, [1], 31, 60, "elde 1"], [25, 69, 15, 49, [1], 61, 99, "elde 1"], [111, 555, 111, 333, [0, 0], 222, 999, "yüzlükler"], [115, 555, 115, 335, [1, 0], 231, 999, "yüzlükler, elde 1"]];
  // Çıkarma: [a en az, en çok, b en az, en çok, bozulan basamaklar, ad]
  var CP2 = [[3, 9, 1, 8, [0], "10'dan küçük"], [13, 19, 1, 7, [0, 0], "20'den küçük"], [11, 17, 3, 9, [1, 0], "onluk boz"], [35, 89, 11, 45, [0, 0], "bozmadan"], [21, 55, 3, 9, [1, 0], "onluk boz"], [31, 59, 12, 29, [1, 0], "onluk boz"], [61, 95, 15, 58, [1, 0], "onluk boz"], [245, 899, 111, 455, [0, 0, 0], "yüzlükler"], [241, 895, 115, 449, [1, 0, 0], "onluk boz"], [315, 839, 141, 495, [0, 1, 0], "yüzlük boz"]];
  var PR2 = [[1, 10, 20, 5, [5, 5, 10], "20 liraya kadar"], [1, 15, 30, 5, [5, 10, 10], "5 ve 10 lira"], [1, 20, 50, 10, [10, 10, 20], "onar onar"], [1, 35, 50, 5, [5, 10, 10, 20], "20 lira da var"], [1, 55, 100, 5, [5, 10, 20, 20, 50], "50 lira da var"], [2, 20, 50, 5, [5, 10, 10, 20], "iki eşya"], [2, 55, 100, 5, [5, 10, 20, 20, 50], "iki eşya"], [3, 10, 40, 5, [5, 10, 10, 20], "50 liranın üstü", 50], [3, 15, 85, 5, [5, 10, 20, 20, 50], "100 liranın üstü", 100], [3, 100, 145, 5, [5, 10, 20, 50, 50], "200 liranın üstü", 200]];
  var CR2 = [[[2], 2, 5, "2'ler"], [[10], 2, 5, "10'lar"], [[5], 2, 5, "5'ler"], [[2, 5, 10], 2, 6, "2, 5 ve 10"], [[3], 2, 6, "3'ler"], [[4], 2, 6, "4'ler"], [[6], 2, 6, "6'lar"], [[7], 2, 6, "7'ler"], [[8], 2, 6, "8'ler"], [[9], 2, 6, "9'lar"]];
  var BL2 = [[[2], 2, 5, 0, "2'şer dağıt"], [[10], 2, 4, 0, "10'ar dağıt"], [[5], 2, 5, 0, "5'er dağıt"], [[3], 2, 6, 0, "3'er dağıt"], [[4], 2, 5, 0, "4'er dağıt"], [[2, 3, 4, 5], 3, 6, 0, "karışık"], [[2], 2, 5, 1, "artan var"], [[3, 4, 5], 2, 4, 1, "artan var"], [[6, 7], 2, 6, 0, "6 ve 7'şer"], [[8, 9], 2, 6, 0, "8 ve 9'ar"]];
  var ESYA = [["✏️", "Kalem", 5, 25], ["🥨", "Simit", 10, 20], ["🧃", "Meyve suyu", 15, 30], ["🍦", "Dondurma", 20, 50], ["📒", "Defter", 25, 60], ["🎨", "Boya", 45, 100], ["📕", "Kitap", 50, 100], ["⚽", "Top", 60, 100], ["🪁", "Uçurtma", 65, 100]];
  var PRENK = { 5: "#8b6fd6", 10: "#2f8fc4", 20: "#d65a8a", 50: "#3f9b62" };
  var KONU = [["🍕", "Kesirler", "Dilimleri ye, <b>1 bütün</b> yap!"], ["➕", "Toplama", "Önce birlikleri ye. <b>10 birlik, 1 onluk</b> eder!"], ["💰", "Para", "Paraları ye, tutarı <b>tam</b> bul!"],
    ["🐥", "Çıkarma", "<b>Yavru kuşlara</b> dağıt. Yetmezse onluğu sen kır!"], ["✖️", "Çarpma", "4 × 6 demek, <b>4 tane 6</b> demek!"], ["➗", "Bölme", "Elmaları kuşlara <b>eşit</b> dağıt!"]];
  var SIRA = [0, 1, 3, 4, 5, 2], KAYITLAR = ["", "top", "par", "cik", "car", "bol"];
  LV.forEach(function (l) { l.h = l.p.split(" ").map(function (t) { var a = t.split("/"); return { pay: +a[0], payda: +a[1], w: a[0] * U / a[1] }; }); });
  function oku() { var k; try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; } k.acik = k.acik || 0; k.yildiz = k.yildiz || []; if (k.ses === undefined) k.ses = true; k.konu = KONU[k.konu] ? +k.konu : 0; KAYITLAR.forEach(function (a) { if (a) k[a] = k[a] || { acik: 0, yildiz: [] }; });
    if (!k.kol) k.kol = KAYITLAR.map(function (a) { return { acik: a ? k[a].acik : k.acik, yildiz: [] }; }); k.usta = !!k.usta; k.al = k.al || []; k.giy = k.giy || []; k.har = k.har || 0; k.def = k.def || []; return k; }
  var K = oku();
  function kay(i) { if (i === undefined) i = K.konu; return K.usta ? i ? K[KAYITLAR[i]] : K : K.kol[i]; }
  function topla(l) { return l.reduce(function (a, b) { return a + (b || 0); }, 0); }
  function cuzdan() { var n = topla(K.yildiz) - K.har; KAYITLAR.forEach(function (a, i) { if (a) n += topla(K[a].yildiz); n += topla(K.kol[i].yildiz); }); return Math.max(0, n); }   // konunun ilerlemesi
  function yaz() { try { localStorage.setItem(KAYIT, JSON.stringify(K)); } catch (e) {} }

  // ---- Ses ----
  var ac = null;
  function nota(f, bas, sure, tip, g, f2) {
    if (!K.ses) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + bas;
      o.type = tip || "triangle"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g || 0.18, t + 0.015); v.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(v); v.connect(ac.destination); o.start(t); o.stop(t + sure + 0.03);
    } catch (e) {}
  }
  var SES = {
    ye: function (o) { var f = 330 * Math.pow(2, o * 1.5); nota(260, 0, 0.07, "square", 0.06, 480); nota(f, 0.06, 0.16); nota(f * 1.25, 0.15, 0.2); },
    fazla: function () { nota(300, 0, 0.45, "sawtooth", 0.09, 110); nota(200, 0.12, 0.4, "triangle", 0.12, 90); },
    tam: function () { [523, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.09, 0.26, "triangle", 0.2); }); nota(1568, 0.4, 0.6, "sine", 0.1); },
    tirman: function (o, w) { var n = Math.max(2, Math.round(w / 12)); for (var i = 0; i < n; i++) nota(294 * Math.pow(2, o + i / 12), 0.3 + i * 0.07, 0.08, "sine", 0.09); },
    bolge: function (i) { var k = Math.pow(2, i / 12); [392, 494, 587, 784].forEach(function (f, j) { nota(f * k, j * 0.11, 0.22, "triangle", 0.16); nota(f * k / 2, j * 0.11, 0.25, "sine", 0.08); }); },
    hop: function () { nota(392, 0.1, 0.12, "square", 0.08); nota(784, 0.2, 0.3, "triangle", 0.2, 1568); },
    patla: function () { nota(900, 0, 0.3, "sine", 0.05, 1700); nota(140, 0.3, 0.3, "sawtooth", 0.1, 50); },
    son: function () { [523, 523, 523, 659, 784, 1047, 1319].forEach(function (f, i) { nota(f, i * 0.15, 0.32, "triangle", 0.2); }); }
  };

  var KSES = { "1/2": "yarım", "1/4": "çeyrek", "1/3": "üçte bir", "1/5": "beşte bir", "1/6": "altıda bir", "1/8": "sekizde bir", "1/10": "onda bir" }, BOLEN = { 2: "iki", 3: "üç", 4: "dört", 5: "beş", 6: "altı", 8: "sekiz", 10: "on", 12: "on iki" };
  function duzYazi(h) { return h.replace(/<[^>]+>/g, "").replace(/(\d+)\/(\d+)/g, function (a, p, q) { return KSES[a] || BOLEN[q] + " bölü " + p; }).replace(/×/g, " çarpı ").replace(/÷/g, " bölü ").replace(/−/g, " eksi ").replace(/\+/g, " artı ").replace(/=/g, " eşittir ").replace(/[^\wçğıöşüÇĞİÖŞÜâ'.,:!? ]/g, " "); }
  function oku_(h) { try { if (!K.ses || !window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(duzYazi(h)); u.lang = "tr-TR"; u.rate = 0.92; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }

  // ---- Ekran ----
  kok.innerHTML =
    '<div class="oy-ust"><b id="oy-ad"></b><span id="oy-yildiz"></span><span class="oy-btns"><button type="button" data-is="tam">⛶ Tam ekran</button><button type="button" data-is="yol" aria-label="Bölgeler">🗺</button><button type="button" data-is="ses" aria-label="Sesi aç/kapat"></button></span></div>' +
    '<div class="oy-satir"><button type="button" data-is="dinle" aria-label="Dinle" title="Dinle">👂</button><div class="oy-islem" id="oy-islem" aria-live="polite"></div></div>' +
    '<div class="oy-alan" id="oy-alan"><canvas id="oy-tuval" aria-label="Oyun alanı"></canvas><div class="oy-perde" id="oy-perde"></div></div>';
  function el(id) { return document.getElementById(id); }
  var tuval = el("oy-tuval"), cx = tuval.getContext("2d"), alan = el("oy-alan"), perde = el("oy-perde"), W = 600, O = 1, tam = false;
  function boyutla() {
    var w = alan.clientWidth || 360, h = alan.clientHeight || 480, d = window.devicePixelRatio || 1, eski = W;
    O = h / H; W = w / O; tuval.width = Math.round(w * d); tuval.height = Math.round(h * d); cx.setTransform(O * d, 0, 0, O * d, 0, 0);
    if (G && eski !== W) { G.x = Math.min(G.x, W - 40); G.iz = []; G.b.forEach(function (b) { b.x = sik(b.x, sol() + 14, W - 40); }); }
    ciz();
  }
  function sik(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rs(l) { return l[Math.floor(Math.random() * l.length)]; }

  // ---- Oyun ----
  var G = null, t = 0, parca = [];
  function taban(i) { return i * (LH + ARA); }
  function kesirYaz(w, D) { return w * D / U + "/" + D; }
  function sol() { return K.konu ? 122 : 96; }
  function ust() { return K.konu ? 205 : 160; }   // üstte işlem tahtası / pizza durur, böcek altına girmez
  function faz() { return G.faz[G.f]; }
  function bolumSay(i) { return K.usta ? 1 : K.konu === 0 ? [3, 2, 3, 3, 3, 2, 2, 2, 1, 3][i] : K.konu > 3 ? 2 : i < 4 ? 3 : 2; }   // bölgede kaç kısa işlem
  function ic() { return (G.f + G.s / faz().T) / G.faz.length; }
  function kalan() { return faz().T - G.s; }
  function ilerleme() { return (G.tur + ic()) / G.tn; }
  function bas(x, k) { return Math.floor(x / Math.pow(10, k)) % 10; }
  function ara(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function uretKolay(q, eksi) { // basamaklar 1-9; elde / bozma tam istenen yerde
    var a, b, k, c, ok, e = q[4], n, m;
    do { a = ara(q[0], q[1]); b = ara(q[2], q[3]); n = String(a).length; m = String(b).length; c = 0; ok = m <= n && !/0/.test(a + "" + b) && (eksi ? a > b : a + b >= q[5] && a + b <= q[6]);
      for (k = 0; k < n && ok; k++) { var x = bas(a, k), y = bas(b, k); c = eksi ? x - c < y ? 1 : 0 : x + y + c > 9 ? 1 : 0; if (c !== (e[k] || 0)) ok = false; } } while (!ok);
    return { a: a, b: b, n: n };
  }
  function islemUret(i) {
    if (!K.usta) return uretKolay(TP2[i]);
    var n = TP[i][0], e = TP[i][1], a, b, k, c, ok;
    do {
      a = b = c = 0; ok = true;
      for (k = 0; k < n; k++) { var x = 1 + Math.floor(Math.random() * 9), y = 1 + Math.floor(Math.random() * 9), t = x + y + c; c = t > 9 ? 1 : 0; if (k < e.length ? c !== e[k] : c) ok = false; a += x * Math.pow(10, k); b += y * Math.pow(10, k); }
      if (i === 2 && a + b > 60 || i > 2 && i < 6 && a + b < 50) ok = false;
    } while (!ok);
    return { a: a, b: b, n: n };
  }
  function cikarUret(i) { if (!K.usta) return uretKolay(CP2[i], 1); // her basamakta 1-9; e[k] = 1 ise o basamak yetmez, soldakinden 1 bozulur
    var n = CP[i][0], e = CP[i][1], a, b, k, c, ok;
    do {
      a = b = c = 0; ok = true;
      for (k = 0; k < n; k++) { var x = 1 + Math.floor(Math.random() * 9), y = 1 + Math.floor(Math.random() * 9); c = x - c < y ? 1 : 0; if (c !== (e[k] || 0)) ok = false; a += x * Math.pow(10, k); b += y * Math.pow(10, k); }
      if (a - b < (n > 1 ? 10 : 1) || i === 2 && a > 60 || i > 2 && i < 6 && a < 50) ok = false;
    } while (!ok);
    return { a: a, b: b, n: n };
  }
  function carpFaz(i) {
    var q = (K.usta ? CR : CR2)[i], cok = K.usta ? 4 : i < 3 ? 2 : 3, b = rs(q[0]), a, c, l = [];
    do a = q[1] + Math.floor(Math.random() * (q[2] - q[1] + 1)); while (i > 2 && a === b && Math.random() < 0.7);
    c = a * b; [a + b, c + b, c - b, c + a, c - a, c + 10, c + 1, c + 2].forEach(function (x) { if (x > 0 && x !== c && l.indexOf(x) < 0 && l.length < cok) l.push(x); });
    G.car = { a: a, b: b, c: c };
    function g(n, yan) { return { w: 1, k: 0, elma: n, yazi: String(n), yan: yan }; }
    return [{ T: a, h: [g(b), g(b), g(b), g(b > 2 ? b - 1 : 3, 1), g(b > 2 ? b + 1 : 4, 1)] }, { T: 1, tek: 1, h: [{ w: 1, k: 0, yazi: String(c) }].concat(l.map(function (x) { return { w: 1, k: 0, yazi: String(x), yan: 1 }; })) }];
  }
  function bolFaz(i) { // 1) eşit dağıt 2) kaç kuş doydu 3) kaç elma arttı
    var q = (K.usta ? BL : BL2)[i], cok = K.usta ? 4 : i < 3 ? 2 : 3, d = rs(q[0]), b = q[1] + Math.floor(Math.random() * (q[2] - q[1] + 1)), k = q[3] ? 1 + Math.floor(Math.random() * (d - 1)) : 0;
    G.bol = { n: d * b + k, d: d, b: b, k: k };
    function g(n, yan) { return { w: 1, k: 0, elma: n, yazi: String(n), yan: yan }; }
    function cevap(c, l) { var o = []; l.forEach(function (x) { if (x >= 0 && x !== c && o.indexOf(x) < 0 && o.length < cok) o.push(x); }); return { T: 1, tek: 1, h: [{ w: 1, k: 0, yazi: String(c) }].concat(o.map(function (x) { return { w: 1, k: 0, yazi: String(x), yan: 1 }; })) }; }
    var l = [{ T: b, h: [g(d), g(d), g(d), g(d > 2 ? d - 1 : 3, 1), g(d > 2 ? d + 1 : 4, 1)] }, cevap(b, [b + 1, b - 1, d, b + 2, b + 3, b + 4])];
    if (k) l.push(cevap(k, [k + 1, k - 1, b, d, k + 2, k + 3, k + 4])); return l;
  }
  function sigar(q) { return !q.yan && q.w <= kalan(); }
  // Çıkarmada k. basamakta şu an kaç tane var (bozulanlarla); dağıtılanlar düşülmez
  function simdi(k) { var F = G.tum, v = F[k].x; function oldu(j) { return F[j] && F[j].boz && (j < G.f || j === G.f && G.bozT <= 0); } if (oldu(k)) v += 10; if (k && oldu(k - 1)) v--; return v; }
  function alisveris(i) {
    var q = (K.usta ? PR : PR2)[i], tur = q[0], iki = tur === 2 || tur === 4, ver = q[6] || 0, T, top, a, b, ea, eb;
    function sec(f) { return rs(ESYA.filter(function (e) { return f >= e[2] && f <= e[3]; })); }
    do {
      T = q[1] + q[3] * Math.floor(Math.random() * ((q[2] - q[1]) / q[3] + 1)); top = ver ? ver - T : T; b = 0;
      if (iki) b = 5 * (1 + Math.floor(Math.random() * (top / 5 - 1))); a = top - b;
      ea = a <= 100 && sec(a); eb = b && b <= 100 ? sec(b) : null;
    } while (!ea || iki && (!eb || ea === eb));
    return { T: T, a: a, b: b, ver: ver, e: eb ? [ea, eb] : [ea], soru: tur === 1 ? "" : tur === 2 ? a + " + " + b : ver + " − " + (b ? "(" + a + " + " + b + ")" : a), h: q[4].map(function (w) { return { w: w, k: 0, yazi: String(w) }; }) };
  }
  // Faz: tek seferde doldurulacak hedef. Kesirde bir tane (120 = 1), toplamada her basamak için bir tane
  function fazlar(i) {
    if (!K.konu) { if (K.usta) { G.D = LV[i].D; return [{ T: U, h: LV[i].h }]; }
      var q = KS2[i], dl = function (p, yan) { return p.split(" ").map(function (t) { var a = t.split("/"); return { pay: +a[0], payda: +a[1], w: a[0] * U / a[1], yan: yan }; }); }; G.D = q.D || rs(q.on); G.resim = q.resim;
      return [{ T: U, h: q.on ? dl("1/" + G.D).concat(dl(G.D === 4 ? "1/2" : "1/4", 1)) : dl(q.p).concat(q.yan ? dl(q.yan, 1) : []) }]; }
    if (K.konu === 2) return [alisveris(i)];
    if (K.konu === 4) return carpFaz(i); if (K.konu === 5) return bolFaz(i);
    var p = G.top, l = [], c = 0;
    if (K.konu === 3) { for (k = 0; k < p.n; k++) { x = bas(p.a, k); y = bas(p.b, k); var v = x - c, z = v < y ? 1 : 0; l.push({ T: y, x: x, y: y, var_: v, boz: z, h: BAS[k][2].map(function (w) { return { w: w, k: k, yazi: String(w * Math.pow(10, k)) }; }) }); c = z; } return l; }
    for (var k = 0; k < p.n; k++) { var x = bas(p.a, k), y = bas(p.b, k); l.push({ T: x + y, x: x, y: y, elde: c, h: BAS[k][2].map(function (w) { return { w: w, k: k, yazi: String(w * Math.pow(10, k)) }; }) }); c = x + y + c > 9 ? 1 : 0; }
    return l;
  }
  function kur() { // bölgenin sıradaki işlemi; çok zorlandıysa bir önceki bölgenin sayılarıyla
    var i = K.usta || !G.zor || !K.konu ? G.i : Math.max(0, G.i - 1), j, m; G.kb = i; G.f = 0; G.s = 0; G.ye = []; G.zor = 0; G.yrd = 0;
    if (K.konu === 1) G.top = islemUret(i); if (K.konu === 3) G.top = cikarUret(i); G.tum = fazlar(i); G.faz = G.tum.slice(); while (G.faz.length > 1 && G.faz[G.faz.length - 1].T === 0) G.faz.pop();
    if (!K.usta && !K.konu && KS2[i].on) { m = ara(1, G.D - 1 > 4 ? G.D - 2 : G.D - 1); for (j = 0; j < m; j++) G.ye.push({ pay: 1, payda: G.D, w: U / G.D, renk: RENK[j % 2] }); G.s = m * U / G.D; G.on = m; }
    G.bozT = faz().boz ? 1 : 0;
  }
  function basla(i) {
    G = { i: i, f: 0, s: 0, tur: 0, tn: bolumSay(i), ye: [], b: [], hata: 0, x: W / 2, y: 470, iz: [], cam: taban(i), camT: taban(i), hedef: null, hasta: 0, hareket: 0, durum: "oyun", bek: 0, yon: 1, dal: 0, bozT: 0, sur: { tip: (i + K.konu) % 4, x: 0, a: taban(i) + 560, t: 0 } };
    G.sur.x = sol() + 50 + Math.random() * Math.max(30, W - sol() - 110); kur(); G.camT = taban(i) + LH * ilerleme(); G.cam = G.camT;
    perde.hidden = true; perde.className = "oy-perde"; doldur(true); panel(); mesaj(gorev()); oku_(gorev());
  }
  function kir() { if (!G || G.durum !== "oyun" || G.bozT <= 0) return; G.bozT = 0; G.hop = 1; SES.hop(); patlat(W / 2 + 30, H / 2 - 20, BAS[G.f + 1][1], 26); mesaj("💥 1 " + BAS[G.f + 1][0] + " = <b>10 " + BAS[G.f][0] + "</b>. Şimdi <b>" + faz().T + "</b> " + BAS[G.f][0] + " ver!"); }
  function dAd(p, q) { return G.resim ? q === 2 ? "yarım" : "çeyrek" : p + "/" + q; }
  function gorev() {
    var f = faz(), m;
    if (!K.konu) return K.usta ? "Böcekleri ye, mideyi <b>tam 1</b> yap. Hepsini yeme!" : KS2[G.i].on ? "Pizza " + G.on + "/" + G.D + " dolu. Kaç tane <b>1/" + G.D + "</b> eksik? Tamamla!" : KS2[G.i].p.indexOf(" ") > 0 ? "Yarım ve çeyrek ye, <b>1 bütün</b> yap!" : "Kaç tane <b>" + dAd(1, G.D) + "</b> bir bütün eder? Ye ve say!";
    if (K.konu === 2) return f.e.map(function (e, i) { return e[0] + " " + e[1] + " <b>" + (i ? f.b : f.a) + "</b> lira"; }).join(", ") + ". " + (f.ver ? "<b>" + f.ver + "</b> lira verdin. Para üstünü ye!" : f.b ? "Toplamı kadar ye!" : "Tam o kadar ye!");
    if (K.konu === 4) { m = G.car; return G.f ? "<b>" + m.a + " tane " + m.b + "</b> kaç eder?" : "<b>" + m.a + " × " + m.b + "</b>: " + m.a + " tane " + m.b + " ye!"; }
    if (K.konu === 5) { m = G.bol; return !G.f ? "<b>" + m.n + " ÷ " + m.d + "</b>: Her kuşa <b>" + m.d + "</b> elma ver!" : G.f === 1 ? "<b>Kaç kuş doydu?</b>" : "<b>Kaç elma arttı?</b>"; }
    var ad = BAS[G.f][0];
    if (K.konu === 3) return (G.f ? "Şimdi " : G.top.a + " − " + G.top.b + ": ") + (f.boz ? (f.var_ ? f.var_ + " " + ad : "Hiç " + ad) + (f.var_ ? " yetmez. " : " yok. ") + "<b>1 " + BAS[G.f + 1][0] + " kır!</b>" : "<b>" + f.y + " " + ad + "</b> ver.");
    return (G.f ? "Şimdi " : G.top.n < 2 ? "" : G.top.a + " + " + G.top.b + ": ") + "<b>" + (f.y ? f.x + " + " + f.y : f.x) + "</b> " + ad + " ye." + (f.elde ? " Elde 1 midende!" : "");
  }
  function ek(n) { return { 2: "yi", 3: "ü", 4: "ü", 5: "i", 6: "yı", 7: "yi", 8: "i", 9: "u", 10: "u" }[n]; }
  // Ekranda her zaman en az iki sığan böcek olur; sayı azalınca en az bir tane de fazla gelen gelir.
  function secim() {
    var h = faz().h;
    if (faz().tek) return rs(h.filter(function (q) { return !G.b.some(function (b) { return b.yazi === q.yazi; }); })); // cevap aşaması: her sayı bir kez
    var sigan = h.filter(sigar), buyuk = h.filter(function (q) { return !sigar(q); }), n = G.b.filter(sigar).length;
    if (n < 2) return rs(sigan);
    if (buyuk.length && G.b.length - n < 2) return rs(buyuk);
    return rs(h);
  }
  function ekle(ilk) {
    var q = secim(), x, y, dene = 0;
    do {
      x = sol() + 24 + Math.random() * Math.max(40, W - sol() - 74); y = G.cam + (ilk ? 70 + Math.random() * (H - 75 - ust()) : H + 30 + Math.random() * 60); dene++;
    } while (dene < 25 && ((ilk && Math.hypot(x - G.x, H - (y - G.cam) - G.y) < 130) || G.b.some(function (b) { return Math.hypot(b.x - x, b.y - y) < 95; })));
    G.b.push({ pay: q.pay, payda: q.payda, yazi: q.yazi, k: q.k, yan: q.yan, elma: q.elma, pizza: !K.konu && (G.resim || Math.random() < 0.42), w: q.w, x: x, y: y, a: Math.random() * TAU, dus: ilk ? 0 : 1, renk: rs(RENK), don: 0, kac: 0 });
  }
  function doldur(ilk) {
    var n = faz().tek ? faz().h.length : K.usta ? Math.round(sik(W / 95, 5, 10)) : G.i < 3 ? 4 : Math.round(sik(W / 110, 5, 7)); while (G.b.length < n) ekle(ilk);
    for (var g = 0; g < 4 && !faz().tek && G.b.filter(sigar).length < 2; g++) ekle(ilk);
  }
  function ye(b) {
    var once = G.s, f = faz(), io = ilerleme(), ad = K.konu === 2 ? " lira" : K.konu ? " " + BAS[G.f][0] : ""; G.hedef = null;
    if (b.w > kalan() || b.yan) {
      G.hata++; G.yrd++; if (G.yrd > 1) G.zor = 1; G.hasta = 1.1; b.kac = 1.6; SES.fazla(); panel(); var m = G.car, v = +b.yazi, d = [], j, h;
      if (!K.konu) h = b.yan ? "Bu " + dAd(b.pay, b.payda) + ". Biz hep <b>" + dAd(1, G.D) + "</b> yiyoruz!" : K.usta ? "Bu biraz büyük: " + kesirYaz(once, G.D) + " + " + kesirYaz(b.w, G.D) + " = " + kesirYaz(once + b.w, G.D) + ". Boş yer <b>" + kesirYaz(kalan(), G.D) + "</b>." : "Bu biraz büyük. Yalnız bir <b>" + dAd(1, 4) + "</b> sığar!";
      else if (K.konu === 5) h = !G.f ? "Bu kuş " + b.elma + " istiyor. Her kuşa <b>" + G.bol.d + "</b> verelim!" : G.f === 1 ? (v === G.bol.d ? "Bu, bir kuşun elması. Kuşları say!" : Math.abs(v - G.bol.b) === 1 ? "Çok yakın! Kuşları tek tek say." : "Her satır bir kuş. Satırları say!") : v === G.bol.b ? "Bu, kuş sayısı. Artan elmaları say!" : "Sarı kutudaki elmaları say!";
      else if (K.konu === 4) { for (j = 1; j < m.a; j++) d.push(j * m.b); h = !G.f ? "Bunda " + b.elma + " var. Hep <b>" + m.b + "</b> ye!" : (v === m.a + m.b ? "Topladın! " + m.a + " tane " + m.b + " say: " : v === m.c - m.b ? "Bir grup eksik: " : v === m.c + m.b ? "Bir grup fazla: " : "Grup grup say: ") + "<b>" + d.join(", ") + ", ?</b>"; }
      else h = "Bu biraz büyük. <b>" + kalan() + "</b>" + ad + (K.konu === 3 ? " daha ver!" : " daha lazım!");
      mesaj("🙈 " + h + (G.yrd > 1 ? " ✨ Parlayana bak!" : "")); oku_(h); return false;
    }
    G.b.splice(G.b.indexOf(b), 1); G.s += b.w; if (G.ye.length && G.ye[G.ye.length - 1].renk === b.renk) b.renk = RENK[(RENK.indexOf(b.renk) + 1) % RENK.length];
    G.ye.push(b); G.camT = taban(G.i) + LH * ilerleme(); G.agiz = 0.3; G.yrd = 0;
    var hop = K.konu === 1 && once + f.elde < 10 && G.s + f.elde > 9; if (hop) { G.hop = 1; SES.hop(); }
    patlat(b.x, H - (b.y - G.cam), b.renk, 12); SES.ye(ilerleme()); if (G.s < f.T) SES.tirman(io, LH ? (ilerleme() - io) * U : 0); panel();
    var t = K.konu === 5 ? (G.f ? G.f === 1 ? "<b>" + G.bol.b + " kuş</b> doydu" : "" : G.s < f.T ? G.bol.n - (G.s - 1) * G.bol.d + " − " + G.bol.d + " = <b>" + (G.bol.n - G.s * G.bol.d) + "</b> elma kaldı" : G.bol.k ? "Kalan elma bir kuşa daha yetmiyor, dağıtma bitti" : "Bütün elmalar bitti") : K.konu === 4 ? (G.f ? "" : G.ye.map(function () { return G.car.b; }).join(" + ") + ": <b>" + G.s + " tane " + G.car.b + "</b>") : K.konu === 2 && G.ye.length > 6 ? "Midende <b>" + G.s + " lira</b> var" : K.konu ? G.ye.map(function (q) { return q.w; }).join(" + ") + (G.ye.length > 1 ? " = <b>" + G.s + "</b>" : "") + ad + (hop ? ". 🎩 Hop! 10 " + BAS[G.f][0] + " = <b>1 " + BAS[G.f + 1][0] + "</b>" : "") + (K.konu === 3 ? " verdin" : "") : "";
    if (G.s < f.T) { mesaj((t || sayim()) + (K.usta ? "" : "<br><small>" + gorev() + "</small>")); return true; }
    G.b.forEach(function (q) { patlat(q.x, H - (q.y - G.cam), q.renk, 5); }); G.b = [];
    if (G.f + 1 < G.faz.length) { G.durum = "ara"; G.bek = K.usta ? 2.2 : 1.6; SES.bolge(G.f * 3); mesaj(K.konu === 3 ? (f.var_ + 10 * f.boz) + " − " + f.y + " = <b>" + (f.var_ + 10 * f.boz - f.y) + "</b> " + BAS[G.f][0] + " kaldı ✓" : t + " ✓"); return true; }
    SES.tam(); var sonuc = K.konu === 2 ? (f.soru ? f.soru + " = " : "Tam ") + "<b>" + f.T + "</b> lira" : K.konu === 5 ? G.bol.n + " ÷ " + G.bol.d + " = <b>" + G.bol.b + "</b>" + (G.bol.k ? ", artan <b>" + G.bol.k + "</b>. Onu Obur yedi! 😋" : "") : K.konu === 4 ? G.car.a + " × " + G.car.b + " = <b>" + G.car.c + "</b>" : K.konu === 3 ? G.top.a + " − " + G.top.b + " = <b>" + (G.top.a - G.top.b) + "</b>" : K.konu ? G.top.a + " + " + G.top.b + " = <b>" + (G.top.a + G.top.b) + "</b>" : K.usta ? islem() + " = <b>1</b>" : sayim();
    G.sonuc = sonuc;
    if (G.tur + 1 < G.tn) { G.durum = "ara"; G.yeni = 1; G.bek = 2.4; mesaj(sonuc + " 🎉 <small>" + (G.tur + 1) + "/" + G.tn + "</small>"); for (var w = 0; w < 2; w++) patlat(W / 2 + (w - 0.5) * 160, 260, rs(RENK), 16); return true; }
    G.durum = "gecis"; G.bek = K.konu ? 3.4 : 2.6; G.camT = taban(G.i + 1);
    var y = !K.usta || G.hata === 0 ? 3 : G.hata < 3 ? 2 : 1, R = kay(); R.yildiz[G.i] = Math.max(R.yildiz[G.i] || 0, y); R.acik = Math.max(R.acik, Math.min(G.i + 1, LV.length - 1)); yaz();
    mesaj(sonuc + " 🎉 " + "⭐".repeat(y)); for (var k = 0; k < 4; k++) patlat(W / 2 + (k - 1.5) * 90, 260, rs(RENK), 18);
    return true;
  }
  function sayim() { // toplama değil sayma dili: 3 tane 1/4 = 3/4
    var ay = G.ye.every(function (b) { return b.payda === G.D && b.pay === 1; }), n = G.ye.length; if (K.usta) return islem() + (n > 1 ? " = <b>" + kesirYaz(G.s, G.D) + "</b>" : "");
    return (ay ? n + " tane " + dAd(1, G.D) : G.ye.map(function (b) { return dAd(b.pay, b.payda); }).join(" + ")) + (G.s === U ? " = <b>1 bütün</b>" : ay && !G.resim ? " = <b>" + n + "/" + G.D + "</b>" : "");
  }
  function islem() { return G.ye.map(function (b) { return b.pay + "/" + b.payda; }).join(" + "); }
  var sonM = ""; function mesaj(h) { sonM = h; el("oy-islem").innerHTML = h; }
  function bolgeAd(i) { return K.usta ? [LV[i].k, TP[i][2], PR[i][5], CP[i][2], CR[i][3], BL[i][4]][K.konu] : [KS2[i].k, TP2[i][7], PR2[i][5], CP2[i][5], CR2[i][3], BL2[i][4]][K.konu]; }
  function panel() {
    kok.querySelector('[data-is="ses"]').textContent = K.ses ? "🔊" : "🔇";
    el("oy-ad").textContent = G ? (G.i + 1) + ". " + LV[G.i].ad + " · " + bolgeAd(G.i) : "🐛 Obur'un Yolu";
    el("oy-yildiz").textContent = G ? K.usta ? G.hata === 0 ? "⭐⭐⭐" : G.hata < 3 ? "⭐⭐" : "⭐" : "●".repeat(G.tur + (G.durum === "gecis" ? 1 : 0)) + "○".repeat(Math.max(0, G.tn - G.tur - (G.durum === "gecis" ? 1 : 0))) : "⭐ " + cuzdan();
  }
  function patlat(x, y, r, n) { for (var i = 0; i < n; i++) { var a = Math.random() * TAU, v = 60 + Math.random() * 190; parca.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: r, o: 1, b: 2 + Math.random() * 4 }); } }

  var basili = {}, YON = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  function adim(dt) {
    t += dt;
    parca = parca.filter(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; p.o -= dt * 1.1; return p.o > 0; });
    if (!G) return;
    var fark = G.camT - G.cam; G.cam += Math.abs(fark) < 0.5 ? fark : fark * Math.min(1, dt * (G.durum === "oyun" ? 4.5 : 2.2));
    G.hop = Math.max(0, (G.hop || 0) - dt); G.hasta = Math.max(0, G.hasta - dt); G.agiz = Math.max(0, (G.agiz || 0) - dt);
    if (G.sur.t > 0) G.sur.t -= dt;
    var dx = 0, dy = 0, hiz = 340, k;
    if (G.durum === "oyun") {
      for (k in basili) { dx += YON[k][0]; dy += YON[k][1]; }
      if (dx || dy) G.hedef = null;
      else if (G.hedef) {
        var hx = G.hedef.b ? G.hedef.b.x : G.hedef.x, hy = G.hedef.b ? H - (G.hedef.b.y - G.cam) : G.hedef.y; dx = hx - G.x; dy = hy - G.y;
        if (!G.hedef.b && Math.hypot(dx, dy) < 8) { G.hedef = null; dx = dy = 0; }
      }
    } else if (G.durum !== "ara") { dx = W / 2 - G.x; dy = H * 0.5 - G.y; if (Math.hypot(dx, dy) < 8) dx = dy = 0; }
    var u = Math.hypot(dx, dy);
    if (u) { G.x = sik(G.x + dx / u * hiz * dt, sol(), W - 30); G.y = sik(G.y + dy / u * hiz * dt, 50, H - 45); if (Math.abs(dx) > 4) G.yon = dx > 0 ? 1 : -1; G.hareket = 0.12; } else G.hareket = Math.max(0, G.hareket - dt);
    G.iz.unshift([G.x, G.y - G.cam]); // gövde yolu dünyaya bağlı: tırmanınca aşağı uzar
    G.iz.length = Math.min(G.iz.length, 90);
    if (G.durum === "ara") { G.bek -= dt; if (G.bek <= 0) { if (G.yeni) { G.yeni = 0; G.tur++; kur(); panel(); G.camT = taban(G.i) + LH * ilerleme(); } else { G.f++; G.s = 0; G.ye = []; G.yrd = 0; G.bozT = faz().boz ? 1 : 0; } G.durum = "oyun"; doldur(false); mesaj(gorev()); oku_(gorev()); } return; }
    if (G.durum === "gecis") { G.bek -= dt; if (G.bek <= 0) { if (!K.usta) defterSor(); else if (G.i + 1 < LV.length) basla2(); else bitti(); } return; }
    if (G.durum === "defter") return;
    if (G.durum === "bitti") { G.bek -= dt; if (G.bek <= 0) { G.bek = 0.6; patlat(110 + Math.random() * (W - 150), 80 + Math.random() * 260, rs(RENK), 30); if (G.dal++ < 9) SES.patla(); } return; }
    var oa = H - G.y + G.cam, kayiyor = Math.abs(fark) > 25;
    for (var i = G.b.length - 1; i >= 0; i--) {
      var b = G.b[i], yakin = Math.hypot(b.x - G.x, b.y - oa); b.kac = Math.max(0, b.kac - dt); b.don -= dt;
      if (b.don <= 0) { b.don = 0.8 + Math.random() * 1.6; b.a += (Math.random() - 0.5) * 2.2; }
      var v = b.dus ? 120 : 34, secili = G.hedef && G.hedef.b === b;
      if (b.dus) { b.a = -Math.PI / 2; if (b.y < G.cam + H - ust() - 15 - (i % 4) * 70) { b.dus = 0; b.a = Math.random() * TAU; } }
      else if (b.kac || (yakin < 95 && !secili && (!G.hareket || G.hedef || kayiyor))) { b.a = Math.atan2(b.y - oa, b.x - G.x); v = 210; }
      b.x += Math.cos(b.a) * v * dt; b.y += Math.sin(b.a) * v * dt;
      if (b.x < sol() + 14 || b.x > W - 36) { b.x = sik(b.x, sol() + 14, W - 36); b.a = Math.PI - b.a; }
      if (!b.dus && b.y > G.cam + H - ust()) { b.y = G.cam + H - ust(); b.a = -Math.abs(b.a); }
      if (b.y < G.cam + 45 && !kayiyor) { b.y = G.cam + 45; b.a = Math.PI / 2; }
      if (b.y < G.cam - 50) { if (secili) G.hedef = null; G.b.splice(i, 1); continue; }
      if (yakin < 46 && G.bozT <= 0 && !b.dus && !b.kac && !G.hasta && !kayiyor && G.hareket && (!G.hedef || secili)) { ye(b); if (G.durum !== "oyun") return; break; }
    }
    G.b.forEach(function (b, i) { for (var j = 0; j < i; j++) { var c = G.b[j], ux = b.x - c.x, uy = (b.y - c.y) * 0.8, m = Math.hypot(ux, uy); if (m > 82) continue; if (m < 1) { ux = 1; uy = 0; m = 1; } var it = (82 - m) * 2.6 * dt; b.x = sik(b.x + ux / m * it, sol() + 14, W - 36); c.x = sik(c.x - ux / m * it, sol() + 14, W - 36); b.y += uy / m * it; c.y -= uy / m * it; } }); // üst üste binmesinler
    if (!kayiyor) doldur(false);
  }
  function basla2() { var x = G.x, y = G.y, iz = G.iz; basla(G.i + 1); G.x = x; G.y = y; G.iz = iz; SES.bolge(G.i); mesaj(gorev()); }
  function bitti() {
    G.durum = "bitti"; G.bek = 0.2; G.camT = taban(LV.length); SES.son(); if (window.KK_SAY) window.KK_SAY("olay/oyun/obur-yolu-bitti", "Obur'un Yolu bitti");
    var y = topla(kay().yildiz);
    mesaj("🎂 Obur büyük pastaya ulaştı! Toplam yıldız: <b>" + y + "/" + LV.length * 3 + "</b>");
    setTimeout(function () { if (G && G.durum === "bitti") { perde.className = "oy-perde alt"; perdeAc('<div class="oy-kart"><b>🎂 Yolun sonu: Büyük Pasta!</b><span>' + LV.length + [" bölgede mideyi tam 1 yaptın. ⭐ ", " toplamayı çözdün. ⭐ ", " alışverişi bitirdin. ⭐ ", " çıkarmayı çözdün. ⭐ ", " çarpmayı çözdün. ⭐ ", " bölmeyi çözdün. ⭐ "][K.konu] + y + "/" + LV.length * 3 + '</span><button type="button" data-is="yol">🗺 Bölgelere dön</button></div>'); } }, 3500);
  }

  // ---- Çizim ----
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  LV.forEach(function (l) { l.c = rgb(l.z); });
  function bolge(a) { return sik(Math.floor((a - KAPI + LH + ARA) / (LH + ARA)), 0, LV.length - 1); }
  function zemin(a) { // kapıdan hemen önce sıradaki renge yumuşak geçiş
    var i = bolge(a), g = taban(i) + KAPI, o = i < LV.length - 1 ? sik((a - g + 160) / 160, 0, 1) : 0, n = LV[Math.min(i + 1, LV.length - 1)].c;
    return "rgb(" + LV[i].c.map(function (v, j) { return Math.round(v + (n[j] - v) * o); }).join() + ")";
  }
  function daire(x, y, r, f) { cx.fillStyle = f; cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill(); }
  function oval(x, y, a, b, f) { cx.fillStyle = f; cx.beginPath(); cx.ellipse(x, y, a, b, 0, 0, TAU); cx.fill(); }
  function kutu(x, y, w, h, r, f) { cx.fillStyle = f; cx.beginPath(); if (cx.roundRect) cx.roundRect(x, y, w, h, r); else cx.rect(x, y, w, h); cx.fill(); }
  function metin(s, x, y, p, f, hiza) { cx.fillStyle = f; cx.font = "700 " + p + "px Inter, system-ui, sans-serif"; cx.textAlign = hiza || "center"; cx.textBaseline = "middle"; cx.fillText(s, x, y); }
  function pizza(x, y, r, l, D) { // l: yenen parçalar (w), D: eş dilim sayısı
    daire(x, y, r + 3, "#fff"); daire(x, y, r, "#e9dcc3"); var a = -Math.PI / 2;
    l.forEach(function (w) {
      var b = a + w / U * TAU; cx.fillStyle = "#c9772b"; cx.beginPath(); cx.moveTo(x, y); cx.arc(x, y, r, a, b); cx.fill(); cx.fillStyle = "#ffc93c"; cx.beginPath(); cx.moveTo(x, y); cx.arc(x, y, r * 0.84, a, b); cx.fill();
      for (var q = 0, n = Math.round(w * D / U); q < n; q++) { var o = a + (q + 0.5) * TAU / D; daire(x + Math.cos(o) * r * 0.58, y + Math.sin(o) * r * 0.58, r * 0.11, "#d23c2a"); } a = b;
    });
    cx.strokeStyle = "#7a4a1c"; cx.lineWidth = 1.6; cx.beginPath(); for (var i = 0; i < D; i++) { var c = i * TAU / D - Math.PI / 2; cx.moveTo(x, y); cx.lineTo(x + Math.cos(c) * r, y + Math.sin(c) * r); } cx.stroke(); cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.stroke();
  }
  function banknot(w, x, y, g) { // oyun parası: gerçek banknota benzemez, ortasında Obur
    var h = g * 0.56, c = PRENK[w]; kutu(x - g / 2, y - h / 2, g, h, 5, "#fff"); kutu(x - g / 2 + 2, y - h / 2 + 2, g - 4, h - 4, 4, c);
    daire(x + g * 0.27, y, h * 0.3, "rgba(255,255,255,.3)"); daire(x + g * 0.27, y, h * 0.22, "#f08bb0"); daire(x + g * 0.24, y - 1, 1.8, "#1d1420"); daire(x + g * 0.3, y - 1, 1.8, "#1d1420"); metin(w, x - g * 0.17, y + 1, g * 0.38, "#fff");
  }
  function kart(b, x, y) {
    if (K.konu === 2) { cx.save(); cx.shadowColor = "rgba(0,0,0,.35)"; cx.shadowBlur = 6; banknot(b.w, x, y, 64); cx.restore(); return; }
    if (b.elma) { cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 6; kutu(x - 35, y - 20, 70, 42, 9, "#fff"); cx.restore(); elma(x - 17, y + 2, 11); metin(b.yazi, x + 13, y + 2, 26, "#1d2433"); return; }
    if (b.pizza) return pizza(x, y - 4, 29, [b.w], b.payda);
    if (!b.yazi) return kesir(b, x, y);
    var g = 26 + b.yazi.length * 14; cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 6; kutu(x - g / 2, y - 18, g, 42, 9, "#fff"); cx.restore(); kutu(x - g / 2 + 5, y + 16, g - 10, 4, 2, BAS[b.k][1]); metin(b.yazi, x, y, 26, "#1d2433");
  }
  function kesir(b, x, y) { // alt alta kesir kartı
    var g = b.payda > 9 ? 42 : 34; cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 6; kutu(x - g / 2, y - 27, g, 54, 9, "#fff"); cx.restore();
    metin(b.pay, x, y - 13, 23, "#1d2433"); metin(b.payda, x, y + 15, 23, "#1d2433"); cx.fillStyle = b.renk; cx.fillRect(x - g / 2 + 6, y - 1.5, g - 12, 3);
  }
  function elma(x, y, r) { daire(x - r * 0.3, y, r * 0.75, "#e0392f"); daire(x + r * 0.3, y, r * 0.75, "#e0392f"); if (r > 6) { oval(x + r * 0.45, y - r * 0.95, r * 0.42, r * 0.22, "#4caf50"); oval(x - r * 0.45, y - r * 0.2, r * 0.16, r * 0.26, "rgba(255,255,255,.6)"); } }
  function civciv(b) { // yavru kuş: ağzı açık bekler
    var x = b.x, y = H - (b.y - G.cam) + 8, k = Math.sin(t * 10 + b.a) * 3, ac = Math.sin(t * 6 + b.w * 2) > -0.3 ? 5 : 1;
    if (G.hedef && G.hedef.b === b) { cx.strokeStyle = "rgba(255,255,255,.9)"; cx.lineWidth = 4; cx.setLineDash([9, 7]); cx.beginPath(); cx.arc(x, y - 22, 52, 0, TAU); cx.stroke(); cx.setLineDash([]); }
    oval(x, y + 22, 19, 5, "rgba(0,0,0,.18)"); cx.strokeStyle = "#e07a1f"; cx.lineWidth = 3; cx.lineCap = "round"; cx.beginPath(); cx.moveTo(x - 7, y + 14); cx.lineTo(x - 7, y + 22 + k * 0.5); cx.moveTo(x + 7, y + 14); cx.lineTo(x + 7, y + 22 - k * 0.5); cx.stroke();
    oval(x - 19, y + 2 + k, 6, 10, "#f2b21b"); oval(x + 19, y + 2 - k, 6, 10, "#f2b21b"); daire(x, y, 20, "#ffd84d"); oval(x, y + 8, 12, 9, "#fff0b0");
    daire(x - 7, y - 6, 3.2, "#1d1420"); daire(x + 7, y - 6, 3.2, "#1d1420"); daire(x - 8, y - 7, 1.1, "#fff"); daire(x + 6, y - 7, 1.1, "#fff"); oval(x, y + 2, 6, 2 + ac, "#f08a24"); if (ac > 1) oval(x, y + 2, 3.5, ac - 1, "#b3392c");
    kart(b, x, y - 48);
  }
  function bocek(b) {
    if (K.konu === 3 || K.konu === 5 && !faz().tek) return civciv(b);
    var x = b.x, y = H - (b.y - G.cam), i, k = Math.sin(t * 9 + b.w) * 3, sec = G.hedef && G.hedef.b === b;
    if (sec) { cx.strokeStyle = "rgba(255,255,255,.9)"; cx.lineWidth = 4; cx.setLineDash([9, 7]); cx.beginPath(); cx.arc(x, y - 14, 52, 0, TAU); cx.stroke(); cx.setLineDash([]); }
    oval(x, y + 29, 20, 5, "rgba(0,0,0,.18)"); cx.strokeStyle = "#2b2430"; cx.lineWidth = 2.6; cx.lineCap = "round"; cx.beginPath();
    for (i = -1; i < 2; i++) { cx.moveTo(x - 13, y + 12 + i * 8); cx.lineTo(x - 25, y + 12 + i * 11 + k * (i || 1)); cx.moveTo(x + 13, y + 12 + i * 8); cx.lineTo(x + 25, y + 12 + i * 11 - k * (i || 1)); } cx.stroke();
    oval(x, y + 12, 17, 19, b.renk); oval(x - 6, y + 5, 5, 6, "rgba(255,255,255,.35)"); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(x, y + 30); cx.stroke();
    daire(x, y - 6, 9, "#2b2430"); kart(b, x, y - 40);
  }
  function var_(k) { return K.giy.indexOf(k) >= 0; }
  function obur(ns) {
    var n = ns || 5 + Math.round((K.konu === 3 || K.konu === 5 ? 1 - ic() : ic()) * 5), ana = G.hasta ? "#9ccb6b" : "#f08bb0", koyu = G.hasta ? "#7fb04f" : "#d96a95", i;
    var x = G.x + (G.hasta ? Math.sin(t * 40) * 3 : 0), y = G.y, son = [x, y], nok = [], ad = 17;
    for (i = 1; i < G.iz.length && nok.length < n; i++) { var p = [G.iz[i][0], G.iz[i][1] + G.cam]; if (Math.hypot(p[0] - son[0], p[1] - son[1]) >= ad) { nok.push(p); son = p; } }
    while (nok.length < n) { son = [son[0] + Math.sin(t * 3 + nok.length * 0.9) * 4, son[1] + ad]; nok.push(son); }
    if (var_("pelerin")) { cx.fillStyle = "#7a52c0"; cx.beginPath(); cx.moveTo(x - 26, y + 6); cx.quadraticCurveTo(x - 52, y + 50 + Math.sin(t * 5) * 6, x - 34, y + 84); cx.lineTo(x + 34, y + 84); cx.quadraticCurveTo(x + 52, y + 50 - Math.sin(t * 5) * 6, x + 26, y + 6); cx.fill(); }
    for (i = n - 1; i >= 0; i--) { var r = 27 - i * 15 / n, nx = nok[i][0], ny = nok[i][1], yu = Math.sin(t * 9 + i) * (G.hareket ? 3 : 1);
      [-1, 1].forEach(function (s, q) { var ax = nx + s * (r + 5), ay = ny + 5 + yu * s; oval(ax, ay, 7, 5, koyu); if (var_("cizme")) { kutu(ax - 7, ay - 6, 14, 12, 4, "#ffc93c"); kutu(ax - 7, ay + 3, 14, 3, 1, "#d99a12"); } else if (var_("corap")) { oval(ax, ay, 8, 6, RENK[(i * 2 + q) % 7]); oval(ax + s * 2, ay, 2.5, 5.5, "#fff"); } });
      daire(nx, ny, r, i % 2 ? koyu : ana); if (var_("fiyonk") && i === n - 1) { cx.fillStyle = "#e0392f"; cx.beginPath(); cx.moveTo(nx, ny + r); cx.lineTo(nx - 15, ny + r - 8); cx.lineTo(nx - 15, ny + r + 9); cx.lineTo(nx, ny + r); cx.lineTo(nx + 15, ny + r - 8); cx.lineTo(nx + 15, ny + r + 9); cx.fill(); daire(nx, ny + r, 4, "#ffc93c"); } }
    if (K.konu !== 3 && K.konu !== 5 && !G.hasta) G.ye.slice(-n).forEach(function (b, q) { var p = nok[q]; if (!p) return; if (!K.konu) pizza(p[0], p[1], 9, [b.w], b.payda); else if (b.elma) elma(p[0], p[1], 8); else metin(b.yazi, p[0], p[1] + 1, 15, "#fff"); }); // yediği karnında görünür
    daire(x, y, 32, ana); oval(x - 10, y - 16, 10, 6, "rgba(255,255,255,.3)");
    [-1, 1].forEach(function (s) { daire(x + s * 11 + G.yon * 3, y - 8, 9, "#fff"); daire(x + s * 11 + G.yon * 6, y - 9, 4.5, "#1d1420"); oval(x + s * 21, y + 7, 6, 4, "rgba(255,90,120,.45)"); });
    if (G.agiz) daire(x + G.yon * 3, y + 13, 10, "#7a1f3d");
    else { cx.strokeStyle = "#7a1f3d"; cx.lineWidth = 3.5; cx.beginPath(); if (G.hasta) cx.arc(x + G.yon * 3, y + 21, 8, Math.PI * 1.15, Math.PI * 1.85); else cx.arc(x + G.yon * 3, y + 8, 9, 0.2, Math.PI - 0.2); cx.stroke(); }
    if (var_("gozluk")) { cx.strokeStyle = "#1d2433"; cx.lineWidth = 3; [-1, 1].forEach(function (s) { cx.beginPath(); cx.arc(x + s * 12 + G.yon * 3, y - 8, 12, 0, TAU); cx.stroke(); }); }
    if (var_("papyon")) { cx.fillStyle = "#2f7ed8"; cx.beginPath(); cx.moveTo(x, y + 31); cx.lineTo(x - 17, y + 22); cx.lineTo(x - 17, y + 40); cx.lineTo(x, y + 31); cx.lineTo(x + 17, y + 22); cx.lineTo(x + 17, y + 40); cx.fill(); daire(x, y + 31, 5, "#ffc93c"); }
    if (var_("anten")) { var yn = Math.sin(t * 5) * 0.3 + 0.7; [-1, 1].forEach(function (s) { cx.strokeStyle = "#a8456f"; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x + s * 10, y - 28); cx.quadraticCurveTo(x + s * 12, y - 44, x + s * 20, y - 50); cx.stroke(); daire(x + s * 20, y - 52, 13, "rgba(255,230,120," + yn * 0.4 + ")"); daire(x + s * 20, y - 52, 6, "#ffe14d"); }); }
    if (var_("sapka")) { oval(x, y - 27, 30, 7, "#2e9d5b"); cx.fillStyle = "#2e9d5b"; cx.beginPath(); cx.moveTo(x - 20, y - 28); cx.quadraticCurveTo(x - 14, y - 56, x + 12, y - 62); cx.quadraticCurveTo(x + 12, y - 42, x + 20, y - 28); cx.fill(); cx.strokeStyle = "#ffc93c"; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x - 19, y - 32); cx.lineTo(x + 19, y - 32); cx.stroke(); }
  }
  // Yolda sürpriz: dokununca konuşur, soru sormaz
  var SUR = ["Beş dakika daha!", "Hihihi, gıdıklandım!", "Pat! Konfeti!", "Fuuu… uçtu!"];
  function surpriz() {
    var q = G.sur, x = q.x, y = H - (q.a - G.cam), a = q.t > 0 ? Math.sin(t * 30) * 2 : 0, i; if (y < -80 || y > H + 80) return; x += a;
    oval(x, y + 20, 26, 5, "rgba(0,0,0,.18)");
    if (q.tip === 0) { oval(x + 4, y + 13, 30, 8, "#f2c48d"); daire(x + 28, y + 4, 8, "#f2c48d"); daire(x, y - 2, 18, "#8f6bd1"); cx.strokeStyle = "#fff"; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y - 2, 10, 0, 4.6); cx.stroke(); cx.strokeStyle = "#5a3b1e"; cx.lineWidth = 2; cx.beginPath(); cx.arc(x + 29, y + 3, 3, 0, Math.PI); cx.stroke(); if (q.t <= 0) metin("z z", x + 42, y - 18 + Math.sin(t * 2) * 4, 15, "#fff"); }
    if (q.tip === 1) { kutu(x - 8, y - 4, 16, 24, 7, "#fff3dc"); cx.fillStyle = "#e4572e"; cx.beginPath(); cx.arc(x, y - 2, 26, Math.PI, 0); cx.fill(); daire(x - 12, y - 12, 4, "#fff"); daire(x + 6, y - 17, 5, "#fff"); daire(x - 3, y + 6, 1.8, "#1d1420"); daire(x + 4, y + 6, 1.8, "#1d1420"); }
    if (q.tip === 2) { oval(x, y + 4, 19, 17, "#a9713f"); cx.strokeStyle = "#6f4420"; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(x, y - 13); cx.quadraticCurveTo(x + 5, y + 4, x, y + 21); cx.stroke(); }
    if (q.tip === 3) { cx.strokeStyle = "#2e7d46"; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x, y + 20); cx.lineTo(x, y - 4); cx.stroke(); if (!q.oldu || q.t > 0) for (i = 0; i < 5; i++) oval(x + Math.cos(i * 1.257) * 12, y - 12 + Math.sin(i * 1.257) * 12 - (q.t > 0 ? (2.4 - q.t) * 90 : 0), 9, 10, RENK[i]); daire(x, y - 10, 6, "#ffe14d"); }
    if (q.t > 0) { cx.font = "700 17px Inter, system-ui, sans-serif"; var g = cx.measureText(SUR[q.tip]).width || 120, bx = sik(x, sol() + g / 2 + 16, W - g / 2 - 16); kutu(bx - g / 2 - 11, y - 74, g + 22, 32, 11, "#fff"); metin(SUR[q.tip], bx, y - 57, 17, "#1d2433"); }
  }
  function dokunS() { var q = G.sur; if (q.t > 0) return; q.t = 2.4; q.oldu = 1; oku_(SUR[q.tip]); nota(q.tip ? 700 : 300, 0, 0.25, "sine", 0.14, q.tip ? 1300 : 180); patlat(q.x, H - (q.a - G.cam) - 10, rs(RENK), q.tip === 2 ? 40 : 10); if (q.tip === 2) for (var i = 0; i < 4; i++) patlat(q.x, H - (q.a - G.cam) - 10, RENK[i], 12); }
  function onlukKir() { // çocuk dokunup kırar
    var x = W / 2 + 30, y = H / 2 - 20, b = 1 + Math.sin(t * 6) * 0.04, i; kutu(x - 118, y - 96, 236, 196, 22, "rgba(15,18,35,.72)"); cx.save(); cx.translate(x, y - 22); cx.scale(b, b); cx.rotate(Math.sin(t * 9) * 0.03); kutu(-92, -24, 184, 48, 12, BAS[G.f + 1][1]); cx.fillStyle = "rgba(255,255,255,.75)"; for (i = 1; i < 10; i++) cx.fillRect(-92 + i * 18.4 - 1, -24, 2, 48); cx.restore();
    metin("1 " + BAS[G.f + 1][0], x, y - 70, 20, "#ffe9a0"); metin("Dokun, kır!", x, y + 34, 25, "#fff"); metin("👆", x, y + 74 + Math.sin(t * 6) * 5, 30, "#fff");
  }
  function cubuk() { // sayı doğrusu: dipte 0, tepede 1
    var l = { D: G.D }, x = 20, g = 40, ust = 96, h = H - ust - 46, y = ust + h, i;
    kutu(x - 8, ust - 46, g + 30, h + 84, 18, "rgba(15,18,35,.55)"); kutu(x, ust, g, h, 8, "rgba(255,255,255,.22)");
    G.ye.forEach(function (b) { var b0 = h * b.w / U; y -= b0; kutu(x, y + 1, g, b0 - 2, 6, b.renk); if (b0 > 28) metin(dAd(b.pay, b.payda), x + g / 2, y + b0 / 2, G.resim ? 11 : 15, "#fff"); });
    cx.strokeStyle = "rgba(255,255,255,.85)"; cx.lineWidth = 2; cx.beginPath(); for (i = 0; i <= l.D; i++) { cx.moveTo(x + g, ust + h * i / l.D); cx.lineTo(x + g + (i % l.D ? 8 : 14), ust + h * i / l.D); } cx.stroke();
    metin("1", x + g / 2 + 3, ust - 24, 30, "#ffd54a"); metin("0", x + g / 2 + 3, ust + h + 21, 22, "#fff");
    daire(x + g + 9, y, 10, "#f08bb0"); daire(x + g + 7, y - 2, 2.2, "#1d1420"); daire(x + g + 13, y - 2, 2.2, "#1d1420");
  }
  // Toplama midesi: her basamağın sütunu; 10 tane olunca yandaki sütuna 1 geçer
  function mide() {
    var eksi = K.konu === 3, ad = eksi ? 18 : 9, sl = 342 / ad, n = Math.max(2, G.top.n), g = 29, x0 = 14, yb = H - 52, k, q, c, e = [0, 0, 0, 0], bitik = G.durum === "gecis" || G.durum === "defter" || G.durum === "bitti";
    if (eksi) for (k = 0; k < G.top.n; k++) e[k] = simdi(k) - (k < G.f ? G.tum[k].T : k === G.f ? G.s : 0);
    else for (k = 0; k < G.top.n; k++) { c = k < G.f ? G.tum[k].T : k === G.f ? G.s : 0; e[k] += c; if (e[k] > 9) { e[k] -= 10; e[k + 1]++; } }
    kutu(x0 - 7, yb - 9 * 38 - 38, n * g + 14, 9 * 38 + 84, 16, "rgba(15,18,35,.6)");
    for (k = 0; k < n; k++) {
      var x = x0 + (n - 1 - k) * g; if (k === G.f && !bitik) kutu(x, yb - 9 * 38 - 32, g, 9 * 38 + 72, 9, "rgba(255,255,255,.2)");
      metin(["1", "10", "100"][k], x + g / 2, yb - 9 * 38 - 15, 14, "#ffe9a0"); metin(e[k], x + g / 2, yb + 23, e[k] > 9 ? 21 : 25, "#fff");
      for (q = 0; q < ad; q++) { var y = yb - (q + 1) * sl + 2, by = sl - 4; kutu(x + 3, y, g - 6, by, eksi ? 4 : 6, q < e[k] ? BAS[k][1] : eksi && q > 8 ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.1)"); if (q < e[k] && k && eksi) { cx.fillStyle = "rgba(255,255,255,.5)"; for (c = 1; c < 5; c++) cx.fillRect(x + 3 + c * 4.6, y + 1, 1, by - 2); } else if (q < e[k] && k) { cx.strokeStyle = "rgba(255,255,255,.55)"; cx.lineWidth = 1; cx.beginPath(); for (c = 1; c < 10; c++) { cx.moveTo(x + 4, y + c * 3.4); cx.lineTo(x + g - 4, y + c * 3.4); } if (k > 1) for (c = 1; c < 6; c++) { cx.moveTo(x + 3 + c * 3.8, y + 1); cx.lineTo(x + 3 + c * 3.8, y + 33); } cx.stroke(); } }
    }
    if (G.hop) { k = G.f + (eksi ? 0 : 1); cx.strokeStyle = "rgba(255,225,77," + G.hop + ")"; cx.lineWidth = 7; cx.beginPath(); cx.arc(x0 + (n - 1 - k) * g + g / 2, yb - (e[k] - 0.5) * sl, 20 + (1 - G.hop) * 40, 0, TAU); cx.stroke(); }
  }
  function kese() { // yenen paralar üst üste, altta toplam
    var ust = H - 400, dip = H - 62, n = G.ye.length, ad = Math.min(42, (dip - ust - 50) / Math.max(1, n - 1)); kutu(7, ust - 8, 92, 394, 16, "rgba(15,18,35,.6)"); metin("👛", 53, ust + 14, 22, "#fff");
    G.ye.forEach(function (b, i) { banknot(b.w, 53, dip - 20 - i * ad, 72); });
    metin(G.s, 53, dip + 17, 27, "#fff"); metin("lira", 53, dip + 38, 13, "#ffe9a0");
  }
  function fis() { // kasa fişi: eşyalar, toplam ya da para üstü
    var f = faz(), bitik = G.durum === "gecis" || G.durum === "defter" || G.durum === "bitti", l = f.e.map(function (e, i) { return [e[0], i ? f.b : f.a]; }), w = 138, x0 = W - w - 10;
    if (f.ver) l.push(["Verilen", f.ver], ["Üstü", bitik ? f.T : "?", 1]); else if (f.b) l.push(["Toplam", bitik ? f.T : "?", 1]);
    cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 8; kutu(x0, 8, w, l.length * 31 + 12, 12, "#fffdf5"); cx.restore();
    l.forEach(function (q, i) {
      var y = 30 + i * 31; if (q[2]) { cx.fillStyle = "#1d2433"; cx.fillRect(x0 + 8, y - 16, w - 16, 2); }
      metin(q[0], x0 + (q[0].length > 3 ? 40 : 28), y, q[0].length > 3 ? 16 : 22, "#1d2433"); metin(q[1], x0 + w - 32, y, 23, q[2] ? bitik ? "#15803d" : "#e4572e" : "#1d2433");
    });
  }
  function tahta() { // alt alta işlem
    var eksi = K.konu === 3, p = G.top, n = Math.max(2, p.n), g = 27, w = n * g + 40, x0 = W - w - 10, bitik = G.durum === "gecis" || G.durum === "defter" || G.durum === "bitti", son = eksi ? p.a - p.b : p.a + p.b, k;
    cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 8; kutu(x0, 8, w, 130, 12, "#fffdf5"); cx.restore();
    function sx(k) { return x0 + w - 20 - k * g; }
    if (!bitik) kutu(sx(G.f) - 13, 12, 26, 122, 7, "#ffe9a0");
    for (k = 0; k < p.n; k++) {
      if (G.tum[k].elde && k <= G.f) { daire(sx(k), 24, 10, "#e4572e"); metin("1", sx(k), 25, 15, "#fff"); }
      var v = eksi ? simdi(k) : 0, x = G.tum[k].x; metin(bas(p.a, k), sx(k), 50, 25, eksi && v !== x ? "#9aa3b5" : "#1d2433");
      if (eksi && v !== x) { cx.strokeStyle = "#e4572e"; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(sx(k) - 9, 59); cx.lineTo(sx(k) + 9, 41); cx.stroke(); metin(v, sx(k), 25, v > 9 ? 18 : 20, "#e4572e"); }
      if (k < String(p.b).length) metin(bas(p.b, k), sx(k), 78, 25, "#1d2433");
    }
    metin(eksi ? "−" : "+", x0 + 15, 78, 24, "#1d2433"); cx.fillStyle = "#1d2433"; cx.fillRect(x0 + 8, 94, w - 16, 3);
    for (k = 0; k < String(son).length; k++) if (bitik || k < G.f || k === G.f && G.durum === "ara") metin(bas(son, k), sx(k), 117, 26, "#15803d"); else metin("?", sx(k), 117, 22, "#9aa3b5");
  }
  function dizi() { // çarpma dizisi: her yenen grup bir satır
    var m = G.car, n = G.f ? m.a : G.s, sa = Math.min(34, 300 / m.a), su = Math.min(13, 84 / m.b), ust = H - 62 - m.a * sa, i, j;
    kutu(7, ust - 10, 92, m.a * sa + 64, 16, "rgba(15,18,35,.6)");
    for (i = 0; i < m.a; i++) { if (i < n && i % 2) kutu(10, ust + i * sa, 86, sa, 5, "rgba(255,255,255,.09)"); for (j = 0; j < m.b; j++) { var x = 53 + (j - (m.b - 1) / 2) * su, y = ust + (i + 0.5) * sa; if (i < n) elma(x, y, su * 0.46); else daire(x, y, su * 0.3, "rgba(255,255,255,.25)"); } }
    metin(n + " tane", 53, ust + m.a * sa + 16, 19, "#fff"); metin(m.b, 53, ust + m.a * sa + 38, 22, "#ffe9a0");
  }
  function bolDizi() { // doyan her kuş bir satır; altta midede kalan
    var m = G.bol, n = G.f ? m.b : G.s, sa = 32, su = Math.min(13, 62 / m.d), dip = H - 76, ust = dip - 9 * sa, i, j, son = G.f || n === m.b;
    kutu(7, ust - 10, 92, 9 * sa + 80, 16, "rgba(15,18,35,.6)");
    for (i = 0; i < n; i++) { var y = dip - (i + 0.5) * sa; kutu(10, y - sa / 2 + 1, 86, sa - 2, 6, "rgba(255,255,255,.14)"); daire(22, y, 8, "#ffd84d"); daire(19.5, y - 2, 1.4, "#1d1420"); daire(24.5, y - 2, 1.4, "#1d1420"); oval(22, y + 2, 2.6, 1.6, "#f08a24"); for (j = 0; j < m.d; j++) elma(64 + (j - (m.d - 1) / 2) * su, y, su * 0.46); }
    kutu(11, dip + 6, 84, 56, 9, son && m.k ? "#ffe9a0" : "rgba(255,255,255,.12)");
    if (!son) { metin(m.n - n * m.d, 53, dip + 27, 27, "#fff"); metin("elma", 53, dip + 50, 14, "#ffe9a0"); }
    else if (m.k && G.durum !== "gecis" && G.durum !== "defter" && G.durum !== "bitti") for (j = 0; j < m.k; j++) elma(53 + (j % 4 - (Math.min(4, m.k) - 1) / 2) * 18, dip + (m.k > 4 ? 22 : 34) + Math.floor(j / 4) * 23, 7.5); else if (!m.k) metin("bitti", 53, dip + 34, 18, "#fff");
  }
  function bolTahta() {
    var m = G.bol, bitik = G.durum === "gecis" || G.durum === "defter" || G.durum === "bitti", b = bitik || G.f > 1 || G.f === 1 && G.durum === "ara", w = 186, x0 = W - w - 10; cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 8; kutu(x0, 8, w, m.k ? 92 : 54, 12, "#fffdf5"); cx.restore();
    metin(m.n + " ÷ " + m.d + " =", x0 + w / 2 - 22, 36, 27, "#1d2433"); metin(b ? m.b : "?", x0 + w - 28, 36, 29, b ? "#15803d" : "#e4572e");
    if (m.k) { metin("kalan", x0 + w / 2 - 10, 76, 21, "#1d2433"); metin(bitik ? m.k : "?", x0 + w - 28, 76, 26, bitik ? "#15803d" : "#e4572e"); }
  }
  function carpTahta() {
    var m = G.car, bitik = G.durum === "gecis" || G.durum === "defter" || G.durum === "bitti", w = 176, x0 = W - w - 10; cx.save(); cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 8; kutu(x0, 8, w, 54, 12, "#fffdf5"); cx.restore();
    metin(m.a + " × " + m.b + " =", x0 + w / 2 - 24, 36, 27, "#1d2433"); metin(bitik ? m.c : "?", x0 + w - 32, 36, 29, bitik ? "#15803d" : "#e4572e");
  }
  function pasta(x, y) {
    var kat = [[150, "#f7a8c4"], [112, "#fff3d6"], [74, "#b58cf0"]];
    oval(x, y, 190, 20, "#f4d27a"); kat.forEach(function (k, i) {
      var b = y - 62 * (i + 1); kutu(x - k[0], b, k[0] * 2, 62, 12, k[1]); cx.fillStyle = "#fff"; for (var j = 0; j < 7; j++) { var q = x - k[0] + k[0] * 2 * (j + 0.5) / 7; oval(q, b + 6, k[0] / 7 + 1, 13, "#fff"); daire(q, b + 42, 5, RENK[(i + j) % 7]); }
    });
    for (var j = -1; j < 2; j++) { kutu(x + j * 34 - 5, y - 228, 10, 42, 4, RENK[j + 3]); oval(x + j * 34, y - 238 + Math.sin(t * 12 + j) * 2, 6, 11, "#ffb703"); }
    metin(["1", "+", "₺", "−", "×", "÷"][K.konu], x, y - 92, 44, "#e4572e");
  }
  function ciz() {
    var cam = G ? G.cam : 60 + Math.sin(t * 0.25) * 40, g = cx.createLinearGradient(0, H, 0, 0), i, k;
    for (i = 0; i <= 12; i++) g.addColorStop(i / 12, zemin(cam + H * i / 12)); cx.fillStyle = g; cx.fillRect(0, 0, W + 1, H);
    for (k = Math.floor(cam / 74) - 1; k < (cam + H) / 74 + 1; k++) {
      var r = Math.abs(Math.sin(k * 127.1 + 3) * 43758.5) % 1, r2 = Math.abs(Math.sin(k * 311.7 + 7) * 12543.3) % 1, a = k * 74, z = Array.from(LV[bolge(a)].s.replace(/\ufe0f/g, ""));
      oval(90 + r2 * (W - 90), H - (a + 30 - cam), 46 + r * 50, 12 + r * 12, "rgba(255,255,255,.07)");
      cx.globalAlpha = 0.5; cx.font = 30 + r2 * 20 + "px serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = "#fff"; cx.fillText(z[Math.abs(k) % z.length] + (/[❄☁]/.test(z[Math.abs(k) % z.length]) ? "\ufe0f" : ""), 100 + r * (W - 130), H - (a - cam)); cx.globalAlpha = 1;
    }
    if (!G) return;
    var kp = H - (taban(G.i) + KAPI - cam); // bölge kapısı: renkli kemer
    [kp, kp + LH + ARA].forEach(function (y, j) {
      if (y < -260 || y > H + 60) return; var n = G.i + 1 - j; if (n < 1) return;
      ["#e4572e", "#f3a712", "#ffe14d", "#4caf50", "#2f7ed8", "#9b5de5"].forEach(function (c, q) { cx.strokeStyle = c; cx.lineWidth = 13; cx.beginPath(); cx.arc(W / 2 + 20, y, 200 - q * 13, Math.PI, 0); cx.stroke(); });
      metin(n < LV.length ? LV[n].ad : "Büyük Pasta", W / 2 + 20, y - 40, 24, "#fff");
    });
    if (G.i === LV.length - 1) pasta(W / 2 + 20, H - (taban(LV.length) + 420 - cam));
    surpriz(); if (G.yrd > 1 && G.durum === "oyun") G.b.filter(sigar).forEach(function (b) { var q = H - (b.y - G.cam) - 12; daire(b.x, q, 54 + Math.sin(t * 7) * 5, "rgba(255,236,120,.5)"); daire(b.x, q, 42, "rgba(255,255,255,.35)"); });
    G.b.forEach(bocek); obur();
    parca.forEach(function (p) { cx.globalAlpha = Math.max(0, p.o); daire(p.x, p.y, p.b, p.r); }); cx.globalAlpha = 1; if (K.konu === 2) { kese(); fis(); } else if (K.konu === 4) { dizi(); carpTahta(); } else if (K.konu === 5) { bolDizi(); bolTahta(); } else if (K.konu) { mide(); tahta(); } else { cubuk(); pizza(W - 54, 54, 40, G.ye.map(function (b) { return b.w; }), G.D); }
    if (G.bozT > 0 && G.durum === "oyun") onlukKir();
  }

  // ---- Ekranlar ve tuşlar ----
  function perdeAc(h) { perde.innerHTML = h; perde.hidden = false; }
  function yol() {
    G = null; basili = {}; panel(); mesaj("Konunu seç, Obur'la yukarı tırman!"); perde.className = "oy-perde";
    var R = kay();
    perdeAc('<div class="oy-kart"><b>Obur ile matematik!</b><div class="oy-konu">' + SIRA.map(function (i) { var k = KONU[i]; return '<button type="button" data-konu="' + i + '" aria-pressed="' + (K.konu === i) + '"><i>' + k[0] + "</i>" + k[1] + "<small>⭐ " + topla(kay(i).yildiz) + "/" + LV.length * 3 + "</small></button>"; }).join("") + "</div><span>" + KONU[K.konu][2] + '</span><button type="button" class="ana" data-git="' + devam(R) + '">▶ ' + (topla(R.yildiz) ? "Devam et" : "Başla") + '</button><div class="oy-iki"><button type="button" data-is="dolap">🧦 Dolap <small>⭐ ' + cuzdan() + '</small></button><button type="button" data-is="defter">📒 Defter</button></div><div class="oy-iki oy-sec"><button type="button" data-yol="0" aria-pressed="' + !K.usta + '">🌱 Yol</button><button type="button" data-yol="1" aria-pressed="' + K.usta + '">🏆 Usta yolu</button></div><div class="oy-bolge">' +
      LV.map(function (l, i) { return '<button type="button" data-git="' + i + '"' + (i > R.acik ? " disabled" : "") + ' style="background:' + l.z + '"><b>' + (i > R.acik ? "🔒" : i + 1) + "</b><small>" + bolgeAd(i) + "</small><i>" + ("⭐".repeat(R.yildiz[i] || 0) || "·") + "</i></button>"; }).join("") + "</div></div>");
  }
  function devam(R) { for (var i = 0; i < R.acik; i++) if (!R.yildiz[i]) return i; return R.acik; } // yıldızsız ilk bölgeden sürer
  // 🧦 Dolap: yıldızla alınır, gerçek para yok
  var ESY = [["corap", "Renk renk çorap", 6], ["papyon", "Mavi papyon", 9], ["sapka", "Yeşil şapka", 12], ["gozluk", "Yuvarlak gözlük", 15], ["cizme", "Yağmur çizmesi", 18], ["fiyonk", "Kuyruk fiyongu", 21], ["pelerin", "Mor pelerin", 27], ["anten", "Işıklı anten", 33]], onK = null;
  function dolap() {
    panel(); mesaj("Yıldızınla Obur'u giydir!"); perde.className = "oy-perde"; perdeAc('<div class="oy-kart"><b>🧦 Obur\'un dolabı</b><span>⭐ <b>' + cuzdan() + '</b> yıldızın var</span><canvas class="oy-on" width="480" height="380" aria-label="Obur"></canvas><div class="oy-raf">' + ESY.map(function (e) { var a = K.al.indexOf(e[0]) >= 0; return '<button type="button" data-esya="' + e[0] + '" aria-pressed="' + var_(e[0]) + '"' + (!a && cuzdan() < e[2] ? ' class="yok"' : "") + ">" + e[1] + "<small>" + (a ? var_(e[0]) ? "✓ Üstünde" : "Giydir" : "⭐ " + e[2]) + "</small></button>"; }).join("") + '</div><button type="button" data-is="yol">🗺 Geri dön</button></div>');
    onK = perde.querySelector(".oy-on");
  }
  function onCiz() { if (!onK || !onK.isConnected) { onK = null; return; } var c0 = cx, g0 = G, k0 = K.konu; cx = onK.getContext("2d"); cx.setTransform(2, 0, 0, 2, 0, 0); cx.clearRect(0, 0, 240, 190); K.konu = 3; G = { x: 120, y: 66, iz: [], cam: 0, hasta: 0, yon: 1, ye: [], hareket: 1, agiz: 0 }; obur(6); cx = c0; G = g0; K.konu = k0; }
  function esyaAl(k) { var e = ESY.filter(function (q) { return q[0] === k; })[0], i; if (K.al.indexOf(k) < 0) { if (cuzdan() < e[2]) { nota(220, 0, 0.2); mesaj("Biraz daha yıldız lazım: <b>" + (e[2] - cuzdan()) + "</b>"); return; } K.har += e[2]; K.al.push(k); K.giy.push(k); SES.tam(); } else { i = K.giy.indexOf(k); if (i < 0) K.giy.push(k); else K.giy.splice(i, 1); nota(520, 0, 0.1); } if (k === "cizme" && var_(k)) K.giy = K.giy.filter(function (q) { return q !== "corap"; }); if (k === "corap" && var_(k)) K.giy = K.giy.filter(function (q) { return q !== "cizme"; }); yaz(); dolap(); }
  // 📒 Defter: bölge bitince yaptığı işleme ad verir
  var DAD = [["Pizza şenliği", "Dilim dilim"], ["Elma şenliği", "Karnım doydu"], ["Çarşı turu", "Kese doldu"], ["Kuş sofrası", "Hepsi benden"], ["Dev ziyafet", "Dizi dizi elma"], ["Eşit sofra", "Kuş kahvaltısı"]];
  function defterSor() { G.durum = "defter"; perde.className = "oy-perde alt"; perdeAc('<div class="oy-kart"><b>📒 ' + G.sonuc.replace(/ 😋/, "") + '</b><span>Bu resme bir ad ver!</span><div class="oy-iki">' + DAD[K.konu].map(function (d, i) { return '<button type="button" data-def="' + i + '">' + d + "</button>"; }).join("") + '</div><button type="button" class="ana" data-def="-1">' + (G.i + 1 < LV.length ? "▶ Yukarı!" : "🎂 Pastaya!") + "</button></div>"); oku_("Bu resme bir ad ver!"); }
  function defter() { panel(); perde.className = "oy-perde"; perdeAc('<div class="oy-kart"><b>📒 Obur\'un defteri</b>' + (K.def.length ? '<ul class="oy-def">' + K.def.slice().reverse().map(function (d) { return "<li><b>" + KONU[d[0]][0] + " " + DAD[d[0]][d[1]] + "</b><span>" + d[2] + "</span></li>"; }).join("") + "</ul>" : "<span>Bir bölge bitir, ilk resmini ekle!</span>") + '<button type="button" data-is="yol">🗺 Geri dön</button></div>'); }
  function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function tamYap(a) { tam = a; kok.classList.toggle("tam", a); document.documentElement.style.overflow = a ? "hidden" : ""; kok.querySelector('[data-is="tam"]').textContent = a ? "✕ Çık" : "⛶ Tam ekran"; boyutla(); }
  function tamDegis() {
    var f, s;
    if (tam) { if (tamEl()) { f = document.exitFullscreen || document.webkitExitFullscreen; s = f.call(document); } tamYap(false); }
    else { tamYap(true); f = kok.requestFullscreen || kok.webkitRequestFullscreen; if (f) try { s = f.call(kok); } catch (e) {} }
    if (s && s.catch) s.catch(function () {});
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (a) { document.addEventListener(a, function () { if (!tamEl() && tam) tamYap(false); }); });
  kok.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var is = b.getAttribute("data-is"); b.blur();
    if (b.hasAttribute("data-git")) { nota(440, 0, 0.1); basla(+b.getAttribute("data-git")); }
    else if (b.hasAttribute("data-konu")) { K.konu = +b.getAttribute("data-konu"); yaz(); nota(520, 0, 0.1); yol(); }
    else if (b.hasAttribute("data-yol")) { K.usta = b.getAttribute("data-yol") === "1"; yaz(); yol(); }
    else if (b.hasAttribute("data-esya")) esyaAl(b.getAttribute("data-esya"));
    else if (b.hasAttribute("data-def")) { var d = +b.getAttribute("data-def"); if (d >= 0) { K.def.push([K.konu, d, G.sonuc.replace(/<[^>]+>|😋/g, "").slice(0, 60)]); K.def = K.def.slice(-20); yaz(); } perde.hidden = true; perde.className = "oy-perde"; if (G.i + 1 < LV.length) basla2(); else bitti(); }
    else if (is === "dolap") dolap(); else if (is === "defter") defter(); else if (is === "dinle") { var ss = K.ses; K.ses = true; oku_(G && G.durum === "oyun" ? gorev() : sonM); K.ses = ss; }
    else if (is === "tam") tamDegis(); else if (is === "yol") yol(); else if (is === "ses") { K.ses = !K.ses; yaz(); panel(); }
  });
  var tut = false;
  function git(e, ilk) {
    if (!G || G.durum !== "oyun") return; if (G.bozT > 0) { if (ilk) kir(); return; } var r = tuval.getBoundingClientRect(), x = (e.clientX - r.left) / O, y = (e.clientY - r.top) / O, en = null, m = 62;
    G.b.forEach(function (b) { var u = Math.hypot(b.x - x, H - (b.y - G.cam) - 14 - y); if (u < m && !b.kac) { m = u; en = b; } });
    if (ilk && !en && Math.hypot(G.sur.x - x, H - (G.sur.a - G.cam) - y) < 46) { dokunS(); return; }
    if (en) G.hedef = { b: en }; else if (ilk || !(G.hedef && G.hedef.b)) G.hedef = { x: sik(x, sol(), W - 30), y: sik(y, 50, H - 45) };
  }
  tuval.addEventListener("pointerdown", function (e) { e.preventDefault(); tut = true; git(e, true); });
  tuval.addEventListener("pointermove", function (e) { if (tut) git(e, false); });
  ["pointerup", "pointercancel"].forEach(function (a) { window.addEventListener(a, function () { tut = false; }); });
  function tus(e) { return e.key.length === 1 ? e.key.toLowerCase() : e.key; }
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]") || (e.target.closest && e.target.closest("input, textarea, select"))) return;
    if (e.key === "Escape" && tam && !tamEl()) { tamYap(false); return; }
    var k = tus(e); if (G && G.durum === "oyun" && G.bozT > 0 && (YON[k] || k === " " || k === "Enter")) { e.preventDefault(); if (!e.repeat) kir(); return; } if (G && G.durum === "oyun" && YON[k]) { e.preventDefault(); basili[k] = 1; }
  });
  document.addEventListener("keyup", function (e) { delete basili[tus(e)]; });
  window.addEventListener("blur", function () { basili = {}; });
  window.addEventListener("resize", boyutla); if (window.ResizeObserver) new ResizeObserver(boyutla).observe(alan);

  var son = 0;
  function dongu(n) { var dt = Math.min(0.05, (n - son) / 1000 || 0); son = n; adim(dt); ciz(); if (onK) onCiz(); requestAnimationFrame(dongu); }
  boyutla(); yol(); requestAnimationFrame(dongu);
  window.KK_OY = { LV: LV, U: U, G: function () { return G; }, K: K, basla: basla, adim: adim, ciz: ciz, yol: yol, ilerleme: ilerleme, sigar: sigar, kir: kir, dolap: dolap, defterSor: defterSor };
})();
