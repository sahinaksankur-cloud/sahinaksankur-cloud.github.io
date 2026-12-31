// 🐪 Kervansaray (21.12.2026, Sürüm 2: madenler): kervan strateji oyunu. Pul topla, şehirde baharat al, siparişi teslim et.
// Hiçbir kutu oyununun kopyası değil: harita, kurallar ve çizimler bizim. Resim/ses dosyası yok; harita SVG ile kodla çizilir.
// Kurallar: halka yolda 8 şehir; her turda tek iş. Pul al → 1 şehir ilerle · Yola koyul → 2 şehir ilerle ·
// şehirde dur: alışveriş (2 aynı renk pul = 1 baharat) ya da sipariş teslimi. Biri 5 sipariş tamamlayınca tur biter.
// Rakip: bilgisayar (Çırak / Tüccar / Usta). Kayıt: kk-kervansaray-v1 → { oyun, seviye, istat }
(function () {
  "use strict";

  // ---------- Motor (ekransız; testte node ile de çalışır) ----------
  var SAD = ["Tuz", "Biber", "Zerdeçal"], PAD = ["beyaz", "kırmızı", "sarı"];
  // [ad, baharat, -de hâli, -e hâli]
  var SEHIR = [["Tuzla", 0, "Tuzla'da", "Tuzla'ya"], ["Kızılkent", 1, "Kızılkent'te", "Kızılkent'e"], ["Sarıçay", 2, "Sarıçay'da", "Sarıçay'a"], ["Akhisar", 0, "Akhisar'da", "Akhisar'a"],
    ["Biberli", 1, "Biberli'de", "Biberli'ye"], ["Tuzköy", 0, "Tuzköy'de", "Tuzköy'e"], ["Kızılhan", 1, "Kızılhan'da", "Kızılhan'a"], ["Sarıyurt", 2, "Sarıyurt'ta", "Sarıyurt'a"]];
  var N = SEHIR.length, HEDEF = 5, ELDE = 5, STOK = 5, IKILI = 3, BONUS = [3, 3, 1, 1];
  // Madenler (Sürüm 2): kurma ve geliştirme bedeli o şehrin renginde pul + o baharattan; oyun sonu puanı seviyeye göre
  var KERVAN = 10, TUR_SINIR = 160; // kervanda en çok 10 baharat; 80'er hamlede oyun biter
  var MADEN_PUL = [3, 2, 3], MADEN_SP = [0, 1, 2], MADEN_PUAN = [0, 2, 5, 9], EN_COK_MADEN = 2;

  function rngYap(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function karistir(a, r) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function siparisListesi() {
    var L = [];
    for (var a = 0; a <= 4; a++) for (var b = 0; a + b <= 4; b++) for (var c = 0; a + b + c <= 4; c++) {
      var n = a + b + c; if (n < 2) continue;
      var cesit = (a > 0) + (b > 0) + (c > 0);
      L.push({ req: [a, b, c], puan: 2 * a + 3 * b + 4 * c + (n === 4 ? 1 : 0) + (cesit === 3 ? 2 : 0) });
    }
    return L;
  }
  function oyuncu() { return { konum: 0, pul: [0, 0, 0], sp: [0, 0, 0], puan: 0, siparis: 0, bonus: 0, artan: 0, madenPuan: 0 }; }

  function yeniOyun(seed) {
    var r = rngYap(seed);
    var o = { stok: [STOK, STOK, STOK], oy: [oyuncu(), oyuncu()], sip: [], deste: karistir(siparisListesi(), r),
      bonus: BONUS.slice(), sira: 0, tur: 0, bitiyor: false, bitti: false, seed: seed, maden: [] };
    for (var m = 0; m < N; m++) o.maden.push({ s: -1, sv: 0 });
    var c = Math.floor(r() * 3); o.oy[1].pul[c] = 1; o.stok[c]--; // ikinci oyuncuya 1 pul telafi
    for (var i = 0; i < 4; i++) siparisAc(o, r, 0);
    return o;
  }
  function siparisAc(o, r, haric) {
    if (!o.deste.length) o.deste = karistir(siparisListesi(), r);
    var bos = [];
    for (var c = 0; c < N; c++) if (c !== haric && !o.sip.some(function (s) { return s.sehir === c; })) bos.push(c);
    var s = o.deste.pop();
    o.sip.push({ req: s.req.slice(), puan: s.puan, sehir: bos[Math.floor(r() * bos.length)] });
  }
  function siparisBurada(o, k) { for (var i = 0; i < o.sip.length; i++) if (o.sip[i].sehir === k) return o.sip[i]; return null; }
  function yeter(sp, req) { return sp[0] >= req[0] && sp[1] >= req[1] && sp[2] >= req[2]; }
  function mesafe(a, b) { return (b - a + N) % N; }
  function elToplam(p) { return p.pul[0] + p.pul[1] + p.pul[2]; }
  function spToplam(p) { return p.sp[0] + p.sp[1] + p.sp[2]; }
  function madenSay(o, i) { var n = 0; o.maden.forEach(function (m) { if (m.s === i) n++; }); return n; }
  // Bu şehirde maden kurulabilir mi? Değilse nedenini döndürür ("" = olur).
  function kurEngel(o) {
    var i = o.sira, p = o.oy[i], k = p.konum, sp = SEHIR[k][1], m = o.maden[k];
    if (m.s !== -1) return m.s === i ? "Bu maden zaten senin" : "Bu maden rakibin";
    if (madenSay(o, i) >= EN_COK_MADEN) return "En çok " + EN_COK_MADEN + " madenin olabilir";
    for (var j = 0; j < N; j++) if (o.maden[j].s === i && SEHIR[j][1] === sp) return "Zaten bir " + SAD[sp] + " madenin var";
    if (p.pul[sp] < MADEN_PUL[0]) return MADEN_PUL[0] + " " + PAD[sp] + " pul gerekir";
    return "";
  }
  function gelBedel(sv) { return { pul: MADEN_PUL[sv], sp: MADEN_SP[sv] }; } // sv: şimdiki seviye (1 → 2, 2 → 3)
  function gelEngel(o) {
    var i = o.sira, p = o.oy[i], k = p.konum, sp = SEHIR[k][1], m = o.maden[k];
    if (m.s !== i) return "Burada madenin yok";
    if (m.sv >= 3) return "Maden en üst seviyede";
    var b = gelBedel(m.sv);
    if (p.pul[sp] < b.pul || p.sp[sp] < b.sp) return b.pul + " " + PAD[sp] + " pul + " + b.sp + " " + SAD[sp] + " gerekir";
    return "";
  }
  function alEngel(o) {
    var i = o.sira, p = o.oy[i], k = p.konum, sp = SEHIR[k][1], m = o.maden[k];
    if (m.s !== -1 && m.s !== i) return "Bu şehrin madeni rakibin; buradan " + SAD[sp] + " alamazsın";
    if (p.pul[sp] < 2) return PAD[sp] + " pulun yok (2 pul = 1 " + SAD[sp] + ")";
    if (spToplam(p) >= KERVAN) return "Kervanın dolu (en çok " + KERVAN + " baharat)";
    return "";
  }
  // Oyuncu adım adım ilerler; her adımda madenleri üretir. Üretilenleri [tuz, biber, zerdeçal] olarak döndürür.
  function ilerle(o, p, i, adim) {
    var ur = [0, 0, 0];
    for (var a = 1; a <= adim; a++) {
      p.konum = (p.konum + 1) % N;
      for (var k = 0; k < N; k++) {
        var m = o.maden[k]; if (m.s !== i) continue;
        var sp = SEHIR[k][1];
        if ((m.sv >= 3 || (k === p.konum && (m.sv >= 2 || a === adim))) && spToplam(p) < KERVAN) { p.sp[sp]++; ur[sp]++; }
      }
    }
    return ur;
  }

  function pulYasal(o, al) {
    var p = o.oy[o.sira], top = al[0] + al[1] + al[2];
    if (top < 1 || elToplam(p) + top > ELDE) return false;
    for (var c = 0; c < 3; c++) if (al[c] > o.stok[c] || al[c] > 2) return false;
    if (Math.max(al[0], al[1], al[2]) === 2) return top === 2 && o.stok[al.indexOf(2)] >= IKILI;
    return true;
  }
  function hamleler(o) {
    var p = o.oy[o.sira], L = [];
    for (var m = 1; m < 8; m++) { var al = [m & 1, (m >> 1) & 1, (m >> 2) & 1]; if (pulYasal(o, al)) L.push({ t: "pul", al: al }); }
    for (var c = 0; c < 3; c++) { var a2 = [0, 0, 0]; a2[c] = 2; if (pulYasal(o, a2)) L.push({ t: "pul", al: a2 }); }
    if (!alEngel(o)) L.push({ t: "al" });
    if (!kurEngel(o)) L.push({ t: "maden" });
    if (!gelEngel(o)) L.push({ t: "gelistir" });
    var s = siparisBurada(o, p.konum);
    if (s && yeter(p.sp, s.req)) L.push({ t: "teslim" });
    L.push({ t: "yol", n: 1 }); L.push({ t: "yol", n: 2 });
    return L;
  }
  // Hamleyi uygular; ekranda yazılacak bilgiyi döndürür.
  function uygula(o, h, r) {
    var p = o.oy[o.sira], bilgi = { kim: o.sira, t: h.t };
    if (h.t === "pul") {
      for (var c = 0; c < 3; c++) { p.pul[c] += h.al[c]; o.stok[c] -= h.al[c]; }
      bilgi.ur = ilerle(o, p, o.sira, 1); bilgi.al = h.al.slice(); bilgi.konum = p.konum;
    } else if (h.t === "al") {
      var s = SEHIR[p.konum][1], n = Math.min(Math.floor(p.pul[s] / 2), KERVAN - spToplam(p));
      p.sp[s] += n; p.pul[s] -= 2 * n; o.stok[s] += 2 * n; bilgi.s = s; bilgi.n = n;
    } else if (h.t === "teslim") {
      var sp = siparisBurada(o, p.konum);
      for (var k = 0; k < 3; k++) p.sp[k] -= sp.req[k];
      var b = o.bonus.length ? o.bonus.shift() : 0;
      p.puan += sp.puan + b; p.bonus += b; p.siparis++;
      o.sip.splice(o.sip.indexOf(sp), 1); siparisAc(o, r, p.konum);
      bilgi.puan = sp.puan; bilgi.b = b; bilgi.req = sp.req;
      if (p.siparis >= HEDEF) o.bitiyor = true;
    } else if (h.t === "maden") {
      var ms = SEHIR[p.konum][1];
      p.pul[ms] -= MADEN_PUL[0]; o.stok[ms] += MADEN_PUL[0];
      o.maden[p.konum] = { s: o.sira, sv: 1 }; bilgi.s = ms; bilgi.k = p.konum;
    } else if (h.t === "gelistir") {
      var gs = SEHIR[p.konum][1], gm = o.maden[p.konum], gb = gelBedel(gm.sv);
      p.pul[gs] -= gb.pul; o.stok[gs] += gb.pul; p.sp[gs] -= gb.sp; gm.sv++;
      bilgi.s = gs; bilgi.k = p.konum; bilgi.sv = gm.sv;
    } else {
      bilgi.n = h.n || 2; bilgi.ur = ilerle(o, p, o.sira, bilgi.n); bilgi.konum = p.konum;
    }
    o.tur++; o.sira = 1 - o.sira;
    if ((o.bitiyor && o.sira === 0) || o.tur >= TUR_SINIR) bitir(o);
    return bilgi;
  }
  function bitir(o) {
    o.bitti = true;
    o.oy.forEach(function (p, i) {
      p.artan = p.sp[1] + p.sp[2]; p.madenPuan = 0;
      o.maden.forEach(function (m) { if (m.s === i) p.madenPuan += MADEN_PUAN[m.sv]; });
      p.puan += p.artan + p.madenPuan;
    });
  }
  function kazanan(o) {
    var a = o.oy[0], b = o.oy[1];
    if (a.puan !== b.puan) return a.puan > b.puan ? 0 : 1;
    if (a.siparis !== b.siparis) return a.siparis > b.siparis ? 0 : 1;
    return -1;
  }
  function kopya(o) {
    return { stok: o.stok.slice(), oy: o.oy.map(function (p) { return { konum: p.konum, pul: p.pul.slice(), sp: p.sp.slice(), puan: p.puan, siparis: p.siparis, bonus: p.bonus, artan: p.artan, madenPuan: p.madenPuan }; }),
      sip: o.sip.map(function (s) { return { req: s.req.slice(), puan: s.puan, sehir: s.sehir }; }), deste: o.deste.slice(),
      bonus: o.bonus.slice(), sira: o.sira, tur: o.tur, bitiyor: o.bitiyor, bitti: o.bitti, seed: o.seed,
      maden: o.maden.map(function (m) { return { s: m.s, sv: m.sv }; }) };
  }

  // ---------- Bilgisayar ----------
  function eksikHesap(p, req) { return [Math.max(0, req[0] - p.sp[0]), Math.max(0, req[1] - p.sp[1]), Math.max(0, req[2] - p.sp[2])]; }
  function pulIhtiyac(p, eksik) { return [0, 1, 2].map(function (c) { return Math.max(0, 2 * eksik[c] - p.pul[c]); }); }
  // Bir sipariş için kabaca kaç tur gerektiğini tahmin eder.
  function tahminiTur(p, s) {
    var e = eksikHesap(p, s.req), ih = pulIhtiyac(p, e), pg = ih[0] + ih[1] + ih[2];
    var dur = (e[0] > 0) + (e[1] > 0) + (e[2] > 0), d = mesafe(p.konum, s.sehir);
    var yol = Math.max(d, Math.ceil(pg / 2.5) + dur * 1.5);
    if (pg === 0 && dur === 0) yol = d === 0 ? 0 : Math.ceil(d / 2);
    return yol + dur + 1;
  }
  function hedefSec(o, i) {
    var p = o.oy[i], best = null, bv = -1, rak = o.oy[1 - i];
    o.sip.forEach(function (s) {
      var tt = tahminiTur(p, s), rt = tahminiTur(rak, s);
      var v = (s.puan + (o.bonus[0] || 0)) / tt;
      if (rt + 0.5 < tt) v *= 0.75; // rakip daha yakınsa biraz vazgeç
      if (v > bv) { bv = v; best = s; }
    });
    return best;
  }
  function tuccar(o, r, gurultu) {
    var i = o.sira, p = o.oy[i], L = hamleler(o), j;
    if (gurultu && r() < gurultu) return L[Math.floor(r() * L.length)];
    for (j = 0; j < L.length; j++) if (L[j].t === "teslim") return L[j];
    var h = hedefSec(o, i), e = eksikHesap(p, h.req), ih = pulIhtiyac(p, e), s = SEHIR[p.konum][1];
    var kalan = HEDEF - Math.max(o.oy[0].siparis, o.oy[1].siparis); // oyun sonuna yakınken yatırım yapma
    for (j = 0; j < L.length; j++) {
      if (L[j].t === "gelistir" && kalan >= (o.maden[p.konum].sv === 1 ? 2 : 3) && r() < MADEN_ISTEK) return L[j];
      if (L[j].t === "maden" && kalan >= 3 && r() < MADEN_ISTEK) return L[j];
    }
    var alH = null; for (j = 0; j < L.length; j++) if (L[j].t === "al") alH = L[j];
    if (alH && (e[s] > 0 || elToplam(p) >= ELDE - 1)) return alH;
    // ihtiyaç duyulan renklerde en çok pul getiren hamle
    var enIyi = null, ev = 0;
    L.forEach(function (m) {
      if (m.t !== "pul") return;
      var v = 0; for (var c = 0; c < 3; c++) v += Math.min(m.al[c], ih[c]) * 10 + m.al[c];
      if (v > ev) { ev = v; enIyi = m; }
    });
    var ihT = ih[0] + ih[1] + ih[2];
    if (ihT > 0 && enIyi && ev >= 10) return enIyi;
    // Pul tamam: en yakın işe git (alışveriş şehri ya da teslim şehri)
    var hedefK = -1, enYakin = 99;
    for (var k = 0; k < N; k++) {
      var ss = SEHIR[k][1], kapali = o.maden[k].s !== -1 && o.maden[k].s !== i;
      var is = (e[ss] > 0 && p.pul[ss] >= 2 && !kapali) || (k === h.sehir && e[0] + e[1] + e[2] === 0);
      var d = mesafe(p.konum, k);
      if (is && d > 0 && d < enYakin) { enYakin = d; hedefK = k; }
    }
    if (hedefK >= 0 && enYakin >= 2) return { t: "yol", n: 2 };
    if (hedefK >= 0 && enYakin === 1) return enIyi || { t: "yol", n: 1 };
    if (enIyi) return enIyi;
    return { t: "yol", n: 2 };
  }
  var MADEN_ISTEK = 0.8;
  function usta(o, r, K, gurultu) {
    var L = hamleler(o), ben = o.sira, best = L[0], bv = -1e9;
    if (L.length === 1) return L[0];
    L.forEach(function (h) {
      var top = 0;
      for (var k = 0; k < K; k++) {
        var c = kopya(o); karistir(c.deste, r);
        uygula(c, h, r);
        var sinir = o.tur + 140;
        while (!c.bitti && c.tur < sinir) uygula(c, tuccar(c, r, gurultu), r);
        var fark = c.oy[ben].puan - c.oy[1 - ben].puan;
        if (c.bitti) fark += kazanan(c) === ben ? 15 : (kazanan(c) === -1 ? 0 : -15);
        top += fark;
      }
      if (top > bv) { bv = top; best = h; }
    });
    return best;
  }
  var SEVIYE = {
    cirak: { ad: "Çırak", sec: function (o, r) { return tuccar(o, r, 0.3); } },
    tuccar: { ad: "Tüccar", sec: function (o, r) { return tuccar(o, r, 0.04); } },
    usta: { ad: "Usta", sec: function (o, r) { return usta(o, r, 12, 0.12); } }
  };

  var MOTOR = { SEHIR: SEHIR, SAD: SAD, N: N, HEDEF: HEDEF, ELDE: ELDE, KERVAN: KERVAN, TUR_SINIR: TUR_SINIR, yeniOyun: yeniOyun, hamleler: hamleler, uygula: uygula,
    kazanan: kazanan, kopya: kopya, kurEngel: kurEngel, gelEngel: gelEngel, alEngel: alEngel, MADEN_PUL: MADEN_PUL, MADEN_SP: MADEN_SP, MADEN_PUAN: MADEN_PUAN, rngYap: rngYap, SEVIYE: SEVIYE, tuccar: tuccar, usta: usta, pulYasal: pulYasal, siparisBurada: siparisBurada, yeter: yeter };
  if (typeof document === "undefined") { (typeof module !== "undefined" && module.exports) ? (module.exports = MOTOR) : (this.KS_MOTOR = MOTOR); return; }

  // ---------- Ekran ----------
  var kok = document.getElementById("ks");
  if (!kok) return;
  var KAYIT = "kk-kervansaray-v1";
  var PRENK = ["#f6f5f0", "#d8403a", "#f0b429"], PCIZ = ["#8d8a80", "#8e2520", "#a87508"];
  var BRENK = ["#ffffff", "#b8322a", "#e09a12"], BCIZ = ["#8a9099", "#6e1b16", "#8a5a05"];
  var STON = ["#eef1f5", "#fbe4e1", "#fdf1d2"];
  var OYR = ["#1f4e8c", "#d9822b"], OAD = ["Sen", "Bilgisayar"];
  var W = 720, H = 500, CX = 360, CY = 250, RX = 215, RY = 160;
  var k = oku(), o = k.oyun || null, sec = [0, 0, 0], bekle = false, log = k.log || [], gorKonum = null, ucan = null, msg = "";
  if (o && !o.maden) o = null; // Sürüm 1 kaydı madensiz: yeni oyun

  function oku() { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } }
  function yaz() { k.oyun = o && !o.bitti ? o : null; k.log = o && !o.bitti ? log.slice(-8) : []; try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/kervansaray/" + y, "Kervansaray"); }

  // --- sesler (Web Audio, dosya yok) ---
  var AC = null;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} // iPhone sessiz tuşunda da duyulsun
  function ses(t) {
    if (k.sessiz) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var notalar = { pul: [880, 1175], al: [523, 659], teslim: [523, 659, 784, 1047], yol: [330, 392], bitis: [523, 659, 784, 659, 1047] }[t] || [600];
      notalar.forEach(function (f, i) {
        var os = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + i * 0.09;
        os.type = t === "yol" ? "triangle" : "sine"; os.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.28, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        os.connect(g); g.connect(AC.destination); os.start(t0); os.stop(t0 + 0.25);
      });
    } catch (e) {}
  }

  // --- stil ---
  if (!document.getElementById("kv-stil")) {
    var st = document.createElement("style"); st.id = "kv-stil";
    st.textContent = [
      "#ks{padding:14px}",
      ".kv-ust{width:100%;box-sizing:border-box;max-width:780px;margin:0 auto 18px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}",
      ".kv-serit{position:relative;flex:1 1 320px;height:48px;border-radius:10px;background:linear-gradient(90deg,#f3e6cc,#e9d3a6);border:1px solid var(--border);overflow:visible}",
      ".kv-serit .kv-cent{position:absolute;top:0;bottom:0;width:1px;background:rgba(90,60,20,.25)}",
      ".kv-serit .kv-cent span{position:absolute;bottom:-15px;left:-8px;font-size:10px;color:var(--muted)}",
      ".kv-tas{position:absolute;top:2px;width:22px;height:22px;margin-left:-11px;border-radius:50%;color:#fff;font:700 10px/22px var(--font);text-align:center;transition:left .6s;box-shadow:0 1px 3px rgba(0,0,0,.3)}",
      ".kv-tas.b{top:24px}",
      ".kv-harita{width:100%;max-width:780px;margin:0 auto;height:auto;display:block;border-radius:14px;background:radial-gradient(ellipse at 50% 50%,#f7ecd3,#ecd7ad);border:1px solid var(--border)}",
      ".kv-harita text{font-family:var(--font)}",
      ".kv-harita .tik{cursor:pointer}",
      "@media (max-width:560px){#ks{padding:8px}.kv-harita .kv-ad{font-size:19px}.kv-harita .kv-bh{display:none}.kv-harita .kv-pl{display:none}}",
      ".kv-harita .kv-pls{display:none}@media (max-width:560px){.kv-harita .kv-pls{display:inline}}",
      ".kv-durum{margin:10px 0 6px;font-weight:700;font-size:1.05rem}",
      ".kv-durum.bil{color:" + OYR[1] + "}",
      ".kv-hamle{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}",
      ".kv-hamle button{padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:600 .95rem var(--font);cursor:pointer;text-align:left;line-height:1.3}",
      ".kv-hamle button small{display:block;font-weight:400;color:var(--muted);font-size:.8rem}",
      ".kv-hamle button:not(:disabled):hover{border-color:var(--accent);background:var(--accent-soft)}",
      ".kv-hamle button:not(:disabled){border:2px solid var(--accent)}",
      ".kv-hamle button.ana{background:#2f9e44;border-color:#2f9e44;color:#fff}",
      ".kv-hamle button.ana small{color:rgba(255,255,255,.9)}",
      ".kv-hamle button.ana:hover{background:#278a3b!important;border-color:#278a3b!important}",
      ".kv-hamle button:disabled{opacity:.7;cursor:default;background:transparent;border-style:dashed;color:var(--muted)}",
      ".kv-msg{min-height:1.3em;color:#b8322a;font-size:.9rem;margin:6px 0}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .kv-msg{color:#ff8a80}}",
      ".kv-ipucu{background:#fff4d6;color:#3b2a12;border-left:5px solid #e0a320;border-radius:10px;padding:9px 12px;margin:4px 0 10px;font-size:.95rem;line-height:1.45}",
      ".kv-ipucu b{color:#1d1f24}",
      ".kv-ipucu button,.kv-ipucu-ac{float:right;margin-left:8px;padding:3px 9px;border-radius:8px;border:1px solid #c9a24a;background:#fffaf0;color:#3b2a12;font:600 .8rem var(--font);cursor:pointer}",
      ".kv-ipucu-ac{float:none;margin:0 0 8px}",
      ".kv-oyuncular{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}",
      "@media (max-width:560px){.kv-oyuncular{grid-template-columns:1fr}}",
      ".kv-oy{border:2px solid var(--border);border-radius:12px;padding:8px 10px}",
      ".kv-oy.aktif{border-color:currentColor}",
      ".kv-oy h3{margin:0 0 6px;font-size:1rem;display:flex;justify-content:space-between}",
      ".kv-satir{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:.9rem;margin:3px 0;color:var(--text)}",
      ".kv-satir svg{vertical-align:middle}",
      ".kv-log{margin-top:10px;font-size:.85rem;color:var(--muted);border-top:1px solid var(--border);padding-top:6px}",
      ".kv-log div:last-child{color:var(--text);font-weight:600}",
      ".kv-alt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}",
      ".kv-alt button,.kv-giris button,.kv-sonuc button{padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:600 .9rem var(--font);cursor:pointer}",
      ".kv-giris{text-align:center}",
      ".kv-giris h2{font-family:var(--serif);margin:6px 0}",
      ".kv-sv{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0}",
      ".kv-sv button{min-width:150px;padding:14px 16px!important;font-size:1rem!important}",
      ".kv-sv button small{display:block;font-weight:400;color:var(--muted);font-size:.8rem;margin-top:3px}",
      ".kv-sv button:hover{border-color:var(--accent)}",
      ".kv-kural{text-align:left;max-width:640px;margin:10px auto;font-size:.93rem;line-height:1.55}",
      ".kv-kural li{margin:3px 0}",
      ".kv-ucan{position:fixed;z-index:50;font:800 1.6rem var(--font);color:#2f9e44;pointer-events:none;transition:transform 1s ease-out,opacity 1s;text-shadow:0 1px 2px #fff}",
      ".kv-sonuc table{margin:10px auto;border-collapse:collapse;font-size:.95rem}",
      ".kv-sonuc td,.kv-sonuc th{padding:5px 12px;border-bottom:1px solid var(--border);text-align:center}",
      ".kv-sonuc th:first-child,.kv-sonuc td:first-child{text-align:left}"
    ].join("\n");
    document.head.appendChild(st);
  }

  // --- küçük çizimler ---
  function pulSvg(c, r, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + PRENK[c] + '" stroke="' + PCIZ[c] + '" stroke-width="1.6"/>'; }
  function yiginSvg(c, s, x, y) {
    return '<ellipse cx="' + x + '" cy="' + (y + 0.15 * s) + '" rx="' + s * 1.05 + '" ry="' + s * 0.28 + '" fill="rgba(0,0,0,.15)"/>' +
      '<path d="M' + (x - s) + ' ' + (y + 0.15 * s) + ' Q' + (x - 0.35 * s) + ' ' + (y - 1.25 * s) + ' ' + x + ' ' + (y - 0.95 * s) + ' Q' + (x + 0.35 * s) + ' ' + (y - 1.25 * s) + ' ' + (x + s) + ' ' + (y + 0.15 * s) + ' Z" fill="' + BRENK[c] + '" stroke="' + BCIZ[c] + '" stroke-width="1.4"/>';
  }
  function mini(icerik, w, h) { return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + icerik + "</svg>"; }
  function pulYazi(a) { var s = []; for (var c = 0; c < 3; c++) if (a[c]) s.push(a[c] + " " + PAD[c]); return s.join(", "); }
  function reqYazi(req) { var s = []; for (var c = 0; c < 3; c++) if (req[c]) s.push(req[c] + " " + SAD[c]); return s.join(" + "); }

  function konumXY(i) { var t = (-112.5 + 45 * i) * Math.PI / 180; return { x: CX + RX * Math.cos(t), y: CY + RY * Math.sin(t), c: Math.cos(t), s: Math.sin(t), t: t }; }

  // --- harita ---
  function haritaSvg() {
    var p = o.oy[0], insanSira = o.sira === 0 && !bekle && !o.bitti, s = [];
    s.push('<svg class="kv-harita" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Kervansaray haritası">');
    s.push('<ellipse cx="' + CX + '" cy="' + CY + '" rx="' + RX + '" ry="' + RY + '" fill="none" stroke="#b08a52" stroke-width="16" opacity=".55"/>');
    s.push('<ellipse cx="' + CX + '" cy="' + CY + '" rx="' + RX + '" ry="' + RY + '" fill="none" stroke="#fff7e6" stroke-width="2" stroke-dasharray="8 9" opacity=".9"/>');
    for (var i = 0; i < N; i++) { // yön okları
      var t = (-90 + 45 * i) * Math.PI / 180, x = CX + RX * Math.cos(t), y = CY + RY * Math.sin(t);
      var a = Math.atan2(RY * Math.cos(t), -RX * Math.sin(t)) * 180 / Math.PI;
      s.push('<path transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ')" d="M-6 -6 L6 0 L-6 6 Z" fill="#7a5a2a" opacity=".75"/>');
    }
    // şehirler ve siparişler
    for (i = 0; i < N; i++) {
      var q = konumXY(i), sp = SEHIR[i][1], ben = insanSira && p.konum === i;
      s.push('<g><rect x="' + (q.x - 46) + '" y="' + (q.y - 28) + '" width="92" height="56" rx="12" fill="' + STON[sp] + '" stroke="' + (ben ? OYR[0] : "#8a6a3a") + '" stroke-width="' + (ben ? 3.5 : 1.5) + '"/>');
      s.push('<text x="' + q.x + '" y="' + (q.y - 10) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#3b2a12" class="kv-ad">' + SEHIR[i][0] + "</text>");
      s.push(yiginSvg(sp, 9, q.x - 24, q.y + 15));
      var md = o.maden[i];
      if (md.s < 0) s.push('<g opacity=".75"><rect x="' + (q.x + 22) + '" y="' + (q.y - 38) + '" width="30" height="20" rx="6" fill="#efe3c6" stroke="#a08458"/><text x="' + (q.x + 37) + '" y="' + (q.y - 23) + '" text-anchor="middle" font-size="12">⛏</text></g>');
      else s.push('<g><rect x="' + (q.x + 16) + '" y="' + (q.y - 40) + '" width="40" height="22" rx="7" fill="' + OYR[md.s] + '" stroke="#fff" stroke-width="2"/><text x="' + (q.x + 36) + '" y="' + (q.y - 24) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">⛏' + md.sv + "</text></g>");
      s.push('<text x="' + (q.x - 10) + '" y="' + (q.y + 16) + '" font-size="11" fill="#5a4426" class="kv-bh">' + SAD[sp] + "</text></g>");
      var sip = siparisBurada(o, i);
      if (sip) {
        var ox = q.x + q.c * 100, oy = q.y + q.s * 64, n = sip.req[0] + sip.req[1] + sip.req[2], tutar = yeter(o.oy[0].sp, sip.req);
        s.push('<g><rect x="' + (ox - 50) + '" y="' + (oy - 21) + '" width="100" height="42" rx="9" fill="#fffdf6" stroke="' + (tutar ? "#2f9e44" : "#b08a52") + '" stroke-width="' + (tutar ? 3 : 1.6) + '"/>');
        var xx = ox - 42, j = 0;
        for (var c = 0; c < 3; c++) for (var m = 0; m < sip.req[c]; m++) { s.push(yiginSvg(c, 7, xx + 8 + j * (n > 3 ? 13 : 15), oy + 6)); j++; }
        s.push('<text x="' + (ox + 38) + '" y="' + (oy + 6) + '" text-anchor="end" font-size="20" font-weight="800" fill="#1d1f24">' + sip.puan + "</text>");
        s.push('<text x="' + (ox + 38) + '" y="' + (oy + 17) + '" text-anchor="end" font-size="8" fill="#7a6a50">puan</text></g>');
      }
    }
    // pazar pulları (orta)
    s.push('<text x="' + CX + '" y="' + (CY - 52) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#5a4426">Pazar pulları</text>');
    for (c = 0; c < 3; c++) {
      var px = CX - 70 + 70 * c, py = CY - 8, adet = o.stok[c];
      s.push('<g class="tik" data-pul="' + c + '">');
      s.push('<rect x="' + (px - 30) + '" y="' + (py - 34) + '" width="60" height="72" rx="10" fill="' + (sec[c] ? "rgba(31,78,140,.12)" : "rgba(255,255,255,.35)") + '" stroke="' + (sec[c] ? OYR[0] : "transparent") + '" stroke-width="2.5"/>');
      for (var z = Math.min(adet, 5) - 1; z >= 0; z--) s.push(pulSvg(c, 15, px, py - z * 4));
      if (!adet) s.push('<circle cx="' + px + '" cy="' + py + '" r="15" fill="none" stroke="#b9a988" stroke-dasharray="3 3"/>');
      s.push('<text x="' + px + '" y="' + (py + 32) + '" text-anchor="middle" font-size="12" fill="#3b2a12" class="kv-pl">' + PAD[c] + " · " + adet + "</text>");
      s.push('<text x="' + px + '" y="' + (py + 34) + '" text-anchor="middle" font-size="20" font-weight="700" fill="#3b2a12" class="kv-pls">' + adet + "</text>");
      if (sec[c]) s.push('<circle cx="' + (px + 22) + '" cy="' + (py - 28) + '" r="11" fill="' + OYR[0] + '"/><text x="' + (px + 22) + '" y="' + (py - 24) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">+' + sec[c] + "</text>");
      s.push("</g>");
    }
    var bt = o.bonus.length ? "Bonus jetonları: " + o.bonus.map(function (b) { return "+" + b; }).join("  ") : "Bonus jetonları bitti";
    s.push('<text x="' + CX + '" y="' + (CY + 62) + '" text-anchor="middle" font-size="12" fill="#7a5a2a">' + bt + "</text>");
    // oyuncu taşları
    for (var oi = 0; oi < 2; oi++) {
      var kk = gorKonum && gorKonum[oi] != null ? gorKonum[oi] : o.oy[oi].konum, g = konumXY(kk);
      var tx = g.x - g.c * 54 + (oi ? 14 : -14), ty = g.y - g.s * 50 + (oi ? 4 : -4);
      s.push('<g><circle cx="' + tx + '" cy="' + ty + '" r="15" fill="' + OYR[oi] + '" stroke="#fff" stroke-width="2.5"/><text x="' + tx + '" y="' + (ty + 6) + '" text-anchor="middle" font-size="16">🐪</text></g>');
    }
    s.push("</svg>");
    return s.join("");
  }

  // --- puan şeridi ---
  function seritHtml() {
    var ust = Math.max(60, o.oy[0].puan + 5, o.oy[1].puan + 5), s = '<div class="kv-serit" aria-label="Puan şeridi">';
    for (var t = 10; t < ust; t += 10) s += '<div class="kv-cent" style="left:' + (t / ust * 100) + '%"><span>' + t + "</span></div>";
    for (var i = 0; i < 2; i++) s += '<div class="kv-tas' + (i ? " b" : "") + '" title="' + OAD[i] + ": " + o.oy[i].puan + ' puan" style="left:' + (Math.max(2, o.oy[i].puan / ust * 100)) + "%;background:" + OYR[i] + '">' + o.oy[i].puan + "</div>";
    return s + "</div>";
  }

  function oyuncuHtml(i) {
    var p = o.oy[i], s = '<div class="kv-oy' + (o.sira === i && !o.bitti ? " aktif" : "") + '" style="color:' + OYR[i] + '"><h3><span>🐪 ' + (i ? "Bilgisayar · " + SEVIYE[k.seviye].ad : "Sen") + "</span><span>" + p.puan + " puan</span></h3>";
    var pl = "", say2 = 0; for (var c = 0; c < 3; c++) for (var m = 0; m < p.pul[c]; m++) pl += pulSvg(c, 7, 9 + 17 * say2++, 10);
    s += '<div class="kv-satir">Pullar ' + (pl ? mini(pl, 5 * 17 + 4, 20) : "<i>yok</i>") + " <small>" + (p.pul[0] + p.pul[1] + p.pul[2]) + "/" + ELDE + "</small></div>";
    var bs = []; for (c = 0; c < 3; c++) bs.push(mini(yiginSvg(c, 8, 10, 15), 20, 20) + " " + p.sp[c]);
    s += '<div class="kv-satir">Baharat ' + bs.join(" &nbsp;") + "</div>";
    var ml = []; o.maden.forEach(function (m, j) { if (m.s === i) ml.push(SEHIR[j][0] + " (" + m.sv + ". seviye)"); });
    s += '<div class="kv-satir">⛏️ Madenler: ' + (ml.length ? ml.join(", ") : "<i>yok</i>") + "</div>";
    s += '<div class="kv-satir">📦 Sipariş ' + p.siparis + "/" + HEDEF + (p.bonus ? " · ⭐ bonus +" + p.bonus : "") + " · 📍 " + SEHIR[p.konum][0] + "</div>";
    return s + "</div>";
  }

  function hamleHtml() {
    if (o.bitti) return "";
    if (o.sira !== 0 || bekle) return '<div class="kv-durum bil">🐪 Bilgisayar düşünüyor…</div>';
    var p = o.oy[0], L = hamleler(o), s = '<div class="kv-durum">Sıra sende · ' + "📍 " + SEHIR[p.konum][2] + "</div>";
    var yas = pulYasal(o, sec), top = sec[0] + sec[1] + sec[2];
    s += ipucuHtml();
    s += '<div class="kv-hamle">';
    s += '<button data-h="pul"' + (yas ? ' class="ana"' : " disabled") + ">🪙 Pul al, 1 şehir ilerle<small>" + (top ? "Seçtiğin: " + pulYazi(sec) : "Ortadan pul seç: 3 farklı renk ya da aynı renkten 2") + "</small></button>";
    var sp = SEHIR[p.konum][1], n = Math.min(Math.floor(p.pul[sp] / 2), KERVAN - spToplam(p)), ae = alEngel(o);
    s += '<button data-h="al"' + (ae ? " disabled" : "") + ">🛒 Pazardan baharat al, burada kal<small>" + (ae ? "Burada " + SAD[sp] + " satılıyor. " + ae : 2 * n + " " + PAD[sp] + " pul ver → " + n + " " + SAD[sp] + " al") + "</small></button>";
    var md = o.maden[p.konum];
    if (md.s === 0) {
      var ge = gelEngel(o), gb = md.sv < 3 ? MADEN_PUL[md.sv] + " " + PAD[sp] + " pul + " + MADEN_SP[md.sv] + " " + SAD[sp] : "";
      s += '<button data-h="gelistir"' + (ge ? " disabled" : "") + ">⬆️ Madeni geliştir, burada kal<small>" + (md.sv >= 3 ? "Madenin en üst seviyede (3)" : (ge ? ge : gb + " ver → " + (md.sv + 1) + ". seviye") + " · " + ["", "", "2. seviye: üstünden geçerken de üretir", "3. seviye: her adımında üretir"][md.sv + 1 > 3 ? 3 : md.sv + 1]) + "</small></button>";
    } else {
      var ke = kurEngel(o);
      s += '<button data-h="maden"' + (ke ? " disabled" : "") + ">⛏️ Maden kur, burada kal<small>" + (ke ? ke : MADEN_PUL[0] + " " + PAD[sp] + " pul ver → " + SAD[sp] + " madeni senin") + "; buraya her gelişinde 1 " + SAD[sp] + " üretir</small></button>";
    }
    var sip = siparisBurada(o, p.konum), ok = L.some(function (h) { return h.t === "teslim"; });
    s += '<button data-h="teslim"' + (ok ? ' class="ana"' : " disabled") + ">📦 Siparişi teslim et, burada kal<small>" + (sip ? (ok ? reqYazi(sip.req) + " → +" + sip.puan + " puan" + (o.bonus.length ? " ve ⭐ +" + o.bonus[0] : "") : "Gerekli: " + reqYazi(sip.req)) : "Bu şehirde sipariş yok") + "</small></button>";
    s += '<button data-h="yol" data-n="1">🐪 1 şehir ilerle<small>Hiçbir şey almadan ' + SEHIR[(p.konum + 1) % N][3] + " git</small></button>";
    s += '<button data-h="yol" data-n="2">🐪🐪 2 şehir ilerle<small>Hiçbir şey almadan ' + SEHIR[(p.konum + 2) % N][3] + " kadar git</small></button>";
    return s + '</div><div class="kv-msg">' + msg + "</div>";
  }

  function ipucuHtml() {
    if (k.ipucuKapali) return '<button class="kv-ipucu-ac" data-a="ipucu">💡 İpucu göster</button>';
    var p = o.oy[0], h = tuccar(kopya(o), rngYap(1), 0), hd = hedefSec(o, 0), e = eksikHesap(p, hd.req), sp = SEHIR[p.konum][1], oneri;
    var tamam = e[0] + e[1] + e[2] === 0;
    var hedef = "🎯 <b>Hedefin:</b> " + SEHIR[hd.sehir][2] + "ki " + hd.puan + " puanlık sipariş (" + reqYazi(hd.req) + ")" +
      (tamam ? ". Baharatlar sende hazır!" : ". Eksik: " + reqYazi(e) + ".");
    if (h.t === "teslim") oneri = "Bu şehirdeki siparişin baharatları sende var. <b>Siparişi teslim et</b>, puanı al!";
    else if (h.t === "al") oneri = "Burada dur ve <b>pazardan baharat al</b>: " + PAD[sp] + " pulların " + ["Tuza", "Bibere", "Zerdeçala"][sp] + " dönüşsün" + (e[sp] > 0 ? ", hedefin için lazım." : ", elinde yer açılsın.");
    else if (h.t === "maden") oneri = "Bu şehrin madeni boş. <b>Maden kur</b>: buraya her gelişinde sana " + SAD[sp] + " üretsin, rakip de buradan " + SAD[sp] + " alamasın.";
    else if (h.t === "gelistir") oneri = "<b>Madenini geliştir</b>: seviyesi arttıkça daha sık " + SAD[sp] + " üretir ve oyun sonunda daha çok puan getirir.";
    else if (h.t === "pul") oneri = "Ortadan <b>" + pulYazi(h.al) + "</b> pul seç, sonra <b>Pul al</b> düğmesine bas.";
    else {
      var yer = -1;
      for (var d = 1; d < N && yer < 0; d++) { var kk2 = (p.konum + d) % N, s2 = SEHIR[kk2][1]; if ((e[s2] > 0 && p.pul[s2] >= 2) || (tamam && kk2 === hd.sehir)) yer = kk2; }
      oneri = "Pulların yeterli. <b>" + (h.n === 1 ? "1 şehir" : "2 şehir") + " ilerle</b>" + (yer >= 0 ? ", " + SEHIR[yer][3] + " doğru git." : ".");
    }
    return '<div class="kv-ipucu"><button data-a="ipucu">Gizle</button>' + hedef + "<br>💡 <b>Önerim:</b> " + oneri + "</div>";
  }

  function kuralHtml() {
    return '<ol class="kv-kural">' +
      "<li><b>Amaç:</b> Siparişleri teslim edip en çok puanı toplamak. Biri 5 sipariş teslim edince o tur biter.</li>" +
      "<li><b>Harita:</b> 8 şehir halka yolda. Herkes hep oklar yönünde ilerler. Her şehir tek bir baharat satar: Tuz, Biber ya da Zerdeçal.</li>" +
      "<li><b>Her turda tek iş yaparsın:</b><ul>" +
      "<li>🪙 <b>Pul al:</b> Ortadan 3 farklı renkten birer pul ya da aynı renkten 2 pul alırsın (o renkten ortada en az 3 varsa). Sonra 1 şehir ilerlersin. Elinde en çok 5 pul olabilir.</li>" +
      "<li>🛒 <b>Pazardan baharat al:</b> Bulunduğun şehrin pazarından baharat alırsın: 2 aynı renk pul = 1 baharat (beyaz → Tuz, kırmızı → Biber, sarı → Zerdeçal). Bu turda ilerlemezsin.</li>" +
      "<li>📦 <b>Siparişi teslim et:</b> Bulunduğun şehirdeki siparişin baharatları sende varsa teslim eder, puanı alırsın. Bu turda ilerlemezsin. Yerine başka bir şehirde yeni sipariş açılır.</li>" +
      "<li>⛏️ <b>Maden kur:</b> Şehrin madeni boşsa o şehrin renginden 3 pul verip madeni alırsın. Rakip artık o şehirden o baharatı alamaz. En çok 2 madenin olabilir, aynı baharattan tek maden.</li>" +
      "<li>⬆️ <b>Madeni geliştir:</b> Kendi madenindeyken: 2. seviye = 2 pul + 1 baharat, 3. seviye = 3 pul + 2 baharat (o şehrin renginden ve baharatından).</li>" +
      "<li>🐪 <b>İlerle:</b> Hiçbir şey almadan 1 ya da 2 şehir ilerlersin.</li></ul></li>" +
      "<li><b>Madenler üretir:</b> 1. seviye maden, sen o şehirde durunca 1 baharat verir. 2. seviye üstünden geçerken de verir. 3. seviye haritanın neresinde olursan ol, attığın her adımda verir.</li>" +
      "<li><b>Kervan:</b> En çok 10 baharat taşıyabilirsin.</li>" +
      "<li><b>Bonus:</b> İlk iki teslim +3, sonraki iki teslim +1 bonus kazanır.</li>" +
      "<li><b>Oyun sonu:</b> Biri 5 sipariş teslim edince (ya da 80'er hamle olunca) oyun biter. Madenler puan getirir: 1. seviye 2, 2. seviye 5, 3. seviye 9 puan. Elinde kalan her Biber ve Zerdeçal +1 puan. En çok puanı olan kazanır.</li></ol>";
  }

  function giris() {
    var ist = k.istat || { oyun: 0, kazanma: 0 }, s = '<div class="kv-giris"><h2>🐪 Kervansaray</h2>' +
      "<p>Pul topla, şehirlerde baharat al, maden kur, siparişleri teslim et. Her turda tek iş: durursan alışveriş ya da maden, yürürsen pul.</p>";
    if (o && !o.bitti) s += '<p><button data-a="devam">▶ Süren oyuna devam et</button></p>';
    s += '<p style="margin-bottom:0"><b>Rakibini seç:</b></p><div class="kv-sv">' +
      '<button data-sv="cirak">🌱 Çırak<small>Yeni başlayanlar için</small></button>' +
      '<button data-sv="tuccar">🧳 Tüccar<small>Düzgün oynar</small></button>' +
      '<button data-sv="usta">👳 Usta<small>Planlı, zorlu rakip</small></button></div>';
    if (ist.oyun) s += "<p><small>Bu cihazda " + ist.oyun + " oyun, " + ist.kazanma + " galibiyet</small></p>";
    s += "<details><summary>📖 Nasıl oynanır?</summary>" + kuralHtml() + "</details></div>";
    kok.innerHTML = s;
  }

  function ciz() {
    if (!o) return giris();
    var s = '<div class="kv-ust">' + seritHtml() + "</div>" + haritaSvg() + hamleHtml();
    s += '<div class="kv-oyuncular">' + oyuncuHtml(0) + oyuncuHtml(1) + "</div>";
    s += '<div class="kv-log">' + log.slice(-5).map(function (x) { return "<div>" + x + "</div>"; }).join("") + "</div>";
    if (o.bitti) s += sonucHtml();
    s += '<div class="kv-alt"><button data-a="yeni">🔄 Yeni oyun</button><button data-a="kural">📖 Kurallar</button><button data-a="ses">' + (k.sessiz ? "🔇 Ses kapalı" : "🔊 Ses açık") + "</button></div>";
    s += '<div id="kv-kural" hidden>' + kuralHtml() + "</div>";
    kok.innerHTML = s;
  }

  function sonucHtml() {
    var a = o.oy[0], b = o.oy[1], w = kazanan(o);
    var bas = w === 0 ? "🎉 Kazandın!" : w === 1 ? "Bilgisayar kazandı" : "Berabere!";
    function sat(ad, f) { return "<tr><td>" + ad + "</td><td>" + f(a) + "</td><td>" + f(b) + "</td></tr>"; }
    return '<div class="kv-sonuc card" style="margin-top:12px;text-align:center"><h2 style="margin:4px 0">' + bas + "</h2><table>" +
      "<tr><th></th><th>Sen</th><th>Bilgisayar</th></tr>" +
      sat("📦 Siparişler", function (p) { return p.siparis + " adet · " + (p.puan - p.bonus - p.artan - (p.madenPuan || 0)) + " puan"; }) +
      sat("⛏️ Madenler", function (p) { return "+" + (p.madenPuan || 0); }) +
      sat("⭐ Bonus", function (p) { return "+" + p.bonus; }) +
      sat("🌶️ Artan baharat", function (p) { return "+" + p.artan; }) +
      sat("<b>Toplam</b>", function (p) { return "<b>" + p.puan + "</b>"; }) +
      '</table><button data-a="tekrar">🔁 Aynı rakiple yeniden oyna</button></div>';
  }

  // --- hamle ve animasyon ---
  function kayitYaz(b) {
    var sen = !b.kim, kim = sen ? "Sen" : "Bilgisayar", n = sen ? "n" : "";
    if (b.t === "pul") return kim + " " + pulYazi(b.al) + " pul aldı" + n + ", " + SEHIR[b.konum][3] + " geçti" + n + ".";
    if (b.t === "al") return kim + " pazardan " + b.n + " " + SAD[b.s] + " aldı" + n + ".";
    if (b.t === "teslim") return kim + " siparişi teslim etti" + n + " (" + reqYazi(b.req) + "): +" + b.puan + (b.b ? " ve ⭐ +" + b.b : "") + " puan.";
    if (b.t === "maden") return kim + " " + SEHIR[b.k][2] + " " + SAD[b.s] + " madeni kurdu" + n + " ⛏️";
    if (b.t === "gelistir") return kim + " " + SEHIR[b.k][2] + "ki madeni " + b.sv + ". seviyeye çıkardı" + n + " ⬆️";
    return kim + " " + b.n + " şehir ilerledi" + n + ", " + SEHIR[b.konum][3] + " geçti" + n + ".";
  }
  function uretimYaz(b) {
    if (!b.ur || !(b.ur[0] + b.ur[1] + b.ur[2])) return "";
    var t = []; for (var c = 0; c < 3; c++) if (b.ur[c]) t.push("+" + b.ur[c] + " " + SAD[c]);
    return " ⛏️ Madenlerden " + t.join(", ") + ".";
  }
  function oyna(h, bitince) {
    var kim = o.sira, once = o.oy[kim].konum, r = rngYap((o.seed * 31 + o.tur * 7919) >>> 0);
    var b = uygula(o, h, r);
    log.push(kayitYaz(b) + uretimYaz(b)); ses(b.t === "maden" || b.t === "gelistir" ? "teslim" : b.t);
    var adim = b.t === "pul" ? 1 : b.t === "yol" ? b.n : 0;
    if (b.t === "teslim") puanUcur(b.puan + b.b, kim);
    var bitir = function () { gorKonum = null; yaz(); ciz(); if (o.bitti) oyunBitti(); else if (bitince) bitince(); };
    if (!adim) return bitir();
    var i = 0; gorKonum = [null, null];
    (function ad() {
      i++; gorKonum[kim] = (once + i) % N; ciz();
      if (i < adim) setTimeout(ad, 260); else setTimeout(bitir, 200);
    })();
  }
  function puanUcur(n, kim) {
    var el = document.createElement("div"); el.className = "kv-ucan"; el.textContent = "+" + n; el.style.color = OYR[kim];
    var r = kok.getBoundingClientRect(); el.style.left = (r.left + r.width / 2 - 20) + "px"; el.style.top = (Math.max(60, r.top + 220)) + "px";
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.style.transform = "translateY(-140px) scale(1.3)"; el.style.opacity = "0"; });
    setTimeout(function () { el.remove(); }, 1100);
  }
  function bilgisayar() {
    if (!o || o.bitti || o.sira !== 1) return;
    bekle = true; ciz();
    setTimeout(function () {
      var r = rngYap((o.seed * 17 + o.tur * 104729) >>> 0), h = SEVIYE[k.seviye].sec(o, r);
      oyna(h, function () { bekle = false; ciz(); });
    }, 650);
  }
  function oyunBitti() {
    bekle = false; ses("bitis");
    var w = kazanan(o); k.istat = k.istat || { oyun: 0, kazanma: 0 }; k.istat.oyun++; if (w === 0) k.istat.kazanma++;
    say("bitti-" + k.seviye + "-" + (w === 0 ? "kazandi" : w === 1 ? "kaybetti" : "berabere"));
    k.oyun = null; try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {}
    ciz();
  }
  function basla(sv) {
    k.seviye = sv; o = yeniOyun((Math.random() * 1e9) >>> 0); sec = [0, 0, 0]; log = ["Oyun başladı. Sen başlıyorsun; bilgisayar 1 pulla başladı."]; msg = ""; bekle = false;
    say("basla-" + sv); yaz(); ciz();
  }

  function pulSec(c) {
    msg = "";
    var p = o.oy[0], yer = ELDE - (p.pul[0] + p.pul[1] + p.pul[2]), y = sec.slice();
    if (y[c] === 0) { if (Math.max(y[0], y[1], y[2]) === 2) y = [0, 0, 0]; y[c] = 1; }
    else if (y[c] === 1 && y[0] + y[1] + y[2] === 1) y[c] = 2;
    else y[c] = 0;
    var top = y[0] + y[1] + y[2];
    if (top > yer) { msg = "Elinde en çok " + ELDE + " pul olabilir; şu an " + yer + " pul daha alabilirsin."; if (y[c] === 2) y[c] = 0; else y = sec.slice(); }
    else if (y[c] > o.stok[c]) { msg = "Ortada " + PAD[c] + " pul kalmadı."; y = sec.slice(); }
    else if (y[c] === 2 && o.stok[c] < 3) { msg = "Aynı renkten 2 pul için ortada o renkten en az 3 pul olmalı."; y[c] = 0; }
    sec = y; ciz();
  }

  kok.addEventListener("click", function (e) {
    var t = e.target.closest("[data-sv],[data-a],[data-h],[data-pul]");
    if (!t) return;
    if (t.dataset.sv) return basla(t.dataset.sv);
    var a = t.dataset.a;
    if (a === "devam") { ciz(); if (o.sira === 1) bilgisayar(); return; }
    if (a === "yeni") { if (o && !o.bitti && !t.dataset.emin) { t.dataset.emin = "1"; t.textContent = "⚠️ Emin misin? Bir daha bas"; return; } o = null; yaz(); return ciz(); }
    if (a === "tekrar") return basla(k.seviye);
    if (a === "kural") { var d = document.getElementById("kv-kural"); d.hidden = !d.hidden; return; }
    if (a === "ses") { k.sessiz = !k.sessiz; yaz(); return ciz(); }
    if (a === "ipucu") { k.ipucuKapali = !k.ipucuKapali; yaz(); return ciz(); }
    if (!o || o.bitti || o.sira !== 0 || bekle) return;
    if (t.dataset.pul != null) return pulSec(+t.dataset.pul);
    var h = t.dataset.h, L = hamleler(o), m = null;
    if (h === "pul") { if (!pulYasal(o, sec)) return; m = { t: "pul", al: sec.slice() }; }
    else L.forEach(function (x) { if (x.t === h && (h !== "yol" || x.n === +t.dataset.n)) m = x; });
    if (!m) return;
    sec = [0, 0, 0]; msg = ""; bekle = true;
    oyna(m, function () { bekle = false; bilgisayar(); });
  });

  window.KK_KERVANSARAY = MOTOR;
  ciz();
  if (o && !o.bitti && o.sira === 1) bilgisayar();
}).call(this);
