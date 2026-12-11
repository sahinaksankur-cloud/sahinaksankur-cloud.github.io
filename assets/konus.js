// 🎤 Konuşma yardımcısı (kelime kartlarında "söyleyerek geç" ve 🗣 Konuşma Köşesi ortak kullanır).
// Okuma: tarayıcının sesi (speechSynthesis). Dinleme: tarayıcının konuşma tanıması (SpeechRecognition;
// Chrome, Edge ve Safari'de var, Firefox'ta yok). Site sesi kaydetmez, hiçbir yere göndermez; tanımayı tarayıcı yapar.
// window.KK_KONUS = { var, oku(metin, dil, hız, bitince), sus(), dinle(dil, sonuc), durdur(), kelimeAyni(hedef, duyulanlar, dil),
//                     cumleKarsilastir(hedef, duyulan, dil) }
(function () {
  "use strict";
  var Tanima = window.SpeechRecognition || window.webkitSpeechRecognition;
  var sesVar = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
  var aktif = null;

  // ---- Okuma ----
  var sesler = [];
  function sesleriAl() { if (sesVar) sesler = window.speechSynthesis.getVoices() || []; }
  if (sesVar) { sesleriAl(); if ("onvoiceschanged" in window.speechSynthesis) window.speechSynthesis.onvoiceschanged = sesleriAl; }
  // ikinci: diyalogda ikinci kişi için başka bir ses (varsa)
  function sesSec(dil, ikinci) {
    var uy = sesler.filter(function (v) { return v.lang && v.lang.replace("_", "-").toLowerCase().indexOf(dil.toLowerCase()) === 0; });
    if (!uy.length) return null;
    var iyi = uy.filter(function (v) { return /natural|premium|enhanced|google|samantha|daniel|karen|alex/i.test(v.name); });
    var liste = iyi.length > 1 ? iyi : uy;
    return liste[ikinci ? Math.min(1, liste.length - 1) : 0];
  }
  function oku(metin, dil, hiz, bitince, ikinci) {
    if (!sesVar) { if (bitince) bitince(); return; }
    var u = new SpeechSynthesisUtterance(metin);
    u.lang = dil || "en-US"; u.rate = hiz || 0.9;
    var v = sesSec(u.lang, ikinci); if (v) u.voice = v;
    if (ikinci && !v) u.pitch = 0.8;
    var bitti = false;
    function son() { if (bitti) return; bitti = true; if (bitince) bitince(); }
    u.onend = son; u.onerror = son;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  function sus() { if (sesVar) window.speechSynthesis.cancel(); }

  // ---- Dinleme ----
  // sonuc({ ok: true, metinler: [olasılıklar] }) ya da sonuc({ ok: false, hata: "izin" | "sessiz" | "yok" | "hata" })
  function dinle(dil, sonuc) {
    durdur();
    if (!Tanima) { sonuc({ ok: false, hata: "yok" }); return; }
    var r = new Tanima();
    r.lang = dil || "en-US"; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false;
    var bitti = false, t0 = 0;
    function bit(v) { if (bitti) return; bitti = true; if (aktif === r) aktif = null; sonuc(v); }
    r.onspeechstart = function () { t0 = Date.now(); };
    r.onresult = function (e) {
      var m = [], res = e.results[e.results.length - 1];
      for (var i = 0; i < res.length; i++) if (res[i].transcript) m.push(res[i].transcript);
      // sure: konuşmaya başladığı andan sonuca kadar (ms, yaklaşık; tanıma sonucu sessizlikten biraz sonra gelir)
      bit(m.length ? { ok: true, metinler: m, sure: t0 ? Date.now() - t0 : 0 } : { ok: false, hata: "sessiz" });
    };
    r.onerror = function (e) {
      var h = e.error === "not-allowed" || e.error === "service-not-allowed" ? "izin" : e.error === "no-speech" ? "sessiz" : "hata";
      bit({ ok: false, hata: h });
    };
    r.onend = function () { bit({ ok: false, hata: "sessiz" }); };
    aktif = r;
    try { r.start(); } catch (e) { bit({ ok: false, hata: "hata" }); }
  }
  function durdur() {
    if (!aktif) return;
    var r = aktif; aktif = null;
    r.onresult = r.onerror = r.onend = r.onspeechstart = null;
    try { r.abort(); } catch (e) { /* zaten durmuş */ }
  }

  // ---- Karşılaştırma ----
  var BIR = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
    "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  var ON = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function sayiYazi(n) {
    if (n < 20) return BIR[n];
    if (n < 100) return ON[Math.floor(n / 10)] + (n % 10 ? " " + BIR[n % 10] : "");
    if (n < 1000) return BIR[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + sayiYazi(n % 100) : "");
    return String(n);
  }
  function kataHira(s) { return s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
  // Karşılaştırma için sade yazı: küçük harf, aksanlar ve noktalama yok, rakamlar (İngilizcede) yazıyla
  function sade(s, dil) {
    var d = (dil || "en").slice(0, 2);
    s = String(s || "").toLowerCase();
    if (d === "ja") return kataHira(s).replace(/[\s、。・「」！？!?.,〜~ー]/g, "");
    s = s.replace(/[’‘`´]/g, "'").replace(/́/g, "").replace(/ё/g, "е");
    s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    s = s.replace(/ß/g, "ss");
    if (d === "en") s = s.replace(/\d+/g, function (x) { return " " + sayiYazi(+x) + " "; });
    s = s.replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
    return s;
  }
  function kelimeler(s, dil) { var x = sade(s, dil); return x ? x.split(" ") : []; }
  // Kartın kelimesinin kabul edilen hâlleri: kendisi, artikelsiz (der/die/das, le/la/les/l'), parantez içi olmadan
  function hedefler(w, dil) {
    var h = [w, w.replace(/\([^)]*\)/g, " "), w.replace(/[()]/g, "")];
    h.forEach(function (x) {
      var y = x.replace(/^(der|die|das|le|la|les|un|une|the|a|an|to)\s+/i, "").replace(/^l['’]/i, "");
      if (y !== x) h.push(y);
    });
    w.split(/\s*[\/;,]\s*/).forEach(function (x) { if (x && x !== w) h.push(x); });
    return h.map(function (x) { return sade(x, dil); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  }
  // Duyulan olasılıklardan biri hedefi (tek başına ya da cümlenin içinde) içeriyor mu?
  function kelimeAyni(w, duyulanlar, dil) {
    var hs = hedefler(w, dil), ja = (dil || "").slice(0, 2) === "ja";
    return duyulanlar.some(function (m) {
      var d = sade(m, dil);
      return hs.some(function (h) { return ja ? d.indexOf(h) >= 0 : (" " + d + " ").indexOf(" " + h + " ") >= 0; });
    });
  }
  // Cümle: hedefin her kelimesi duyulanda sırasıyla var mı (en uzun ortak dizi). Sonuç: [{ w: görünen kelime, ok }]
  function cumleKarsilastir(hedef, duyulan, dil) {
    var gor = String(hedef).split(/\s+/).filter(Boolean);
    var hs = gor.map(function (g) { return kelimeler(g, dil); });
    var dz = kelimeler(duyulan, dil);
    var duz = [], sahip = [];
    hs.forEach(function (p, i) { p.forEach(function (k) { duz.push(k); sahip.push(i); }); });
    var n = duz.length, m = dz.length, L = [];
    for (var i = 0; i <= n; i++) { L.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--)
      L[i][j] = duz[i] === dz[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var tut = new Array(n).fill(false); i = 0; j = 0;
    while (i < n && j < m) {
      if (duz[i] === dz[j]) { tut[i] = true; i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    var ok = gor.map(function () { return true; });
    sahip.forEach(function (g, k) { if (!tut[k]) ok[g] = false; });
    return gor.map(function (g, k) { return { w: g, ok: hs[k].length ? ok[k] : true }; });
  }

  window.KK_KONUS = {
    var: !!Tanima, okuVar: sesVar, oku: oku, sus: sus, dinle: dinle, durdur: durdur,
    kelimeAyni: kelimeAyni, cumleKarsilastir: cumleKarsilastir, sade: sade
  };
})();
