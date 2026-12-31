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

  // 🔍 Tanı ekranı: adrese ?tani=1 eklenirse tanımanın olayları sayfanın altında küçük bir kutuda yazılır (Safari sorunları için)
  var taniAcik = /[?&]tani=1/.test(location.search), izler = [], t00 = Date.now(), taniKutu = null;
  function iz(s) {
    if (!taniAcik) return;
    izler.push(((Date.now() - t00) / 1000).toFixed(1) + " " + s);
    if (izler.length > 24) izler.shift();
    if (!taniKutu) {
      taniKutu = document.createElement("pre");
      taniKutu.style.cssText = "position:fixed;left:6px;bottom:6px;z-index:99999;max-width:94vw;max-height:45vh;overflow:auto;margin:0;" +
        "padding:6px 8px;font:12px/1.35 monospace;white-space:pre-wrap;background:#111;color:#9f9;border-radius:6px;opacity:.92";
      document.body.appendChild(taniKutu);
    }
    taniKutu.textContent = "TANI · " + navigator.userAgent.replace(/^Mozilla\/5\.0 /, "") + "\n" + izler.join("\n");
    taniKutu.scrollTop = 1e6;
  }
  if (taniAcik) window.addEventListener("load", function () {
    iz("Tanima=" + (window.SpeechRecognition ? "SpeechRecognition" : window.webkitSpeechRecognition ? "webkit" : "YOK") +
      " ses=" + sesVar + " sesSayisi=" + (sesVar ? speechSynthesis.getVoices().length : 0));
  });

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
  // Safari notları: cancel() hemen ardından speak() bazen sesi yutar (yalnız konuşuyorsa iptal), onend bazen hiç gelmez
  // (kelime sayısından tahmini süreyle yedek bitiş).
  var okuSaat = null;
  function oku(metin, dil, hiz, bitince, ikinci) {
    if (!sesVar) { if (bitince) bitince(); return; }
    var u = new SpeechSynthesisUtterance(metin);
    u.lang = dil || "en-US"; u.rate = hiz || 0.9;
    var v = sesSec(u.lang, ikinci); if (v) u.voice = v;
    if (ikinci && !v) u.pitch = 0.8;
    var bitti = false;
    clearTimeout(okuSaat);
    function son() { if (bitti) return; bitti = true; clearTimeout(okuSaat); if (bitince) setTimeout(bitince, 0); }
    u.onend = son; u.onerror = son;
    var ss = window.speechSynthesis;
    if (ss.speaking || ss.pending) ss.cancel();
    if (ss.paused) ss.resume();
    ss.speak(u);
    var kelime = String(metin).split(/\s+/).length;
    okuSaat = setTimeout(son, 2500 + kelime * 650 / u.rate);
  }
  function sus() { clearTimeout(okuSaat); if (sesVar && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel(); }

  // ---- Dinleme ----
  // sonuc({ ok: true, metinler: [olasılıklar], sure }) ya da sonuc({ ok: false, hata, kod })
  // hata: "izin" (mikrofon izni yok ya da dokunmadan başlatılamadı), "servis" (Safari: Dikte/Siri kapalı), "mikrofon" (mikrofon yok),
  //       "sessiz" (ses duyulmadı), "yok" (tarayıcıda tanıma yok), "hata"; kod: tarayıcının hata adı
  // Safari'de sonuç bazen "isFinal" olmadan biter: ara sonuçlar da tutulur, bitişte en son duyulan kullanılır.
  function dinle(dil, sonuc, sade) {
    durdur();
    if (!Tanima) { sonuc({ ok: false, hata: "yok" }); return; }
    var r = new Tanima();
    iz("dinle " + (dil || "en-US") + (sade ? " (sade ayar)" : ""));
    r.onstart = function () { iz("onstart"); };
    r.onaudiostart = function () { iz("onaudiostart"); };
    r.onsoundstart = function () { iz("onsoundstart"); };
    r.onspeechend = function () { iz("onspeechend"); };
    r.onaudioend = function () { iz("onaudioend"); };
    r.onnomatch = function () { iz("onnomatch"); };
    r.lang = dil || "en-US"; r.continuous = false;
    // Safari bazı Mac'lerde hemen "aborted" veriyor: ikinci denemede tek olasılık, ara sonuç yok (sade ayar)
    if (!sade) { r.maxAlternatives = 5; r.interimResults = true; } else { r.maxAlternatives = 1; r.interimResults = false; }
    var bitti = false, t0 = 0, sonDuyulan = null, sonSaat = 0, bekci = null;
    function bit(v) {
      if (bitti) return; bitti = true; clearTimeout(bekci);
      iz("SONUÇ " + JSON.stringify(v));
      if (aktif === r) aktif = null;
      if (v.ok && t0) v.sure = (sonSaat || Date.now()) - t0;
      try { r.abort(); } catch (e) { /* zaten durmuş */ }
      sonuc(v);
    }
    r.onspeechstart = function () { iz("onspeechstart"); if (!t0) t0 = Date.now(); };
    r.onresult = function (e) {
      if (!t0) t0 = Date.now();
      var tum = [], son = true;
      for (var i = 0; i < e.results.length; i++) {
        var res = e.results[i], m = [];
        for (var j = 0; j < res.length; j++) if (res[j].transcript) m.push(res[j].transcript);
        tum.push(m);
        if (!res.isFinal) son = false;
      }
      // birden çok parça varsa en iyi olasılıkları birleştir
      var metinler = tum.length === 1 ? tum[0] : [tum.map(function (m) { return m[0] || ""; }).join(" ")];
      iz("onresult " + (son ? "SON" : "ara") + " " + JSON.stringify(metinler));
      if (!metinler.length || !metinler[0].trim()) return;
      sonDuyulan = metinler; sonSaat = Date.now();
      if (son) { bit({ ok: true, metinler: metinler }); return; }
      // Safari ara sonuçta takılırsa: 1,6 sn yeni bir şey gelmezse son duyulanı kullan
      clearTimeout(bekci);
      bekci = setTimeout(function () { if (sonDuyulan) bit({ ok: true, metinler: sonDuyulan }); }, 1600);
    };
    r.onerror = function (e) {
      iz("onerror " + e.error + (e.message ? " / " + e.message : ""));
      if (e.error === "aborted" && sonDuyulan) { bit({ ok: true, metinler: sonDuyulan }); return; }
      if (e.error === "aborted" && !sade && !bitti) {
        bitti = true; clearTimeout(bekci); if (aktif === r) aktif = null;
        r.onresult = r.onerror = r.onend = r.onspeechstart = null;
        iz("aborted → sade ayarla yeniden");
        setTimeout(function () { dinle(dil, sonuc, true); }, 350);
        return;
      }
      // Safari (Mac): Dikte hizmeti çalışmazsa hemen "aborted" gelir (kAFAssistantErrorDomain); bunu "servis" say
      var h = e.error === "not-allowed" ? "izin" : e.error === "service-not-allowed" ? "servis"
        : e.error === "aborted" ? "servis" : e.error === "no-speech" ? "sessiz"
        : e.error === "audio-capture" ? "mikrofon" : "hata";
      bit(sonDuyulan && h !== "izin" ? { ok: true, metinler: sonDuyulan } : { ok: false, hata: h, kod: e.error });
    };
    r.onend = function () { iz("onend"); bit(sonDuyulan ? { ok: true, metinler: sonDuyulan } : { ok: false, hata: "sessiz" }); };
    aktif = r;
    try { r.start(); iz("start() çağrıldı"); } catch (e) { iz("start() HATA " + e.name + " " + e.message); bit({ ok: false, hata: "izin", kod: e.name || "start" }); }
    // hiç ses gelmezse 9 sn sonra kapat
    setTimeout(function () { if (!bitti && !sonDuyulan) { iz("9 sn: stop()"); try { r.stop(); } catch (e) { /* */ } } }, 9000);
  }
  // Hata için öğrenciye gösterilecek kısa açıklama
  function hataYazi(r) {
    var safari = /Safari/.test(navigator.userAgent) && !/Chrome|CriOS|Edg|Firefox|FxiOS/.test(navigator.userAgent);
    if (r.hata === "servis") return safari
      ? "Safari'de konuşma tanıma çalışmadı. Mac: Sistem Ayarları → Klavye → Dikte'yi aç ve Dikte dillerine İngilizce (ABD) ekle; sonra Safari'yi kapatıp yeniden aç. iPhone/iPad: Ayarlar → Genel → Klavye → \"Dikte\"yi aç. Olmazsa Chrome'da dene."
      : "Bu tarayıcıda konuşma tanıma kapalı.";
    if (r.hata === "izin") return safari
      ? "Mikrofon izni yok. Safari'de adres çubuğundaki \"aA\" (Mac'te Safari → Ayarlar → Web Siteleri → Mikrofon) bölümünden bu siteye izin ver, sonra sayfayı yenile."
      : "Mikrofon izni yok. Adres çubuğundaki kilit simgesinden bu siteye mikrofon izni ver, sonra sayfayı yenile.";
    if (r.hata === "mikrofon") return "Mikrofon bulunamadı. Mikrofonun bağlı ve açık mı?";
    if (r.hata === "sessiz") return "Sesini duyamadım. Mikrofona yakın ve net söyle.";
    if (r.hata === "yok") return "Bu tarayıcı konuşmayı tanıyamıyor. Chrome, Edge ya da Safari'de dene.";
    return "Mikrofon şu an çalışmadı" + (r.kod ? " (" + r.kod + ")" : "") + ". Bir daha dene.";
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
    if (n < 1000000) return sayiYazi(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + sayiYazi(n % 1000) : "");
    return String(n);
  }
  // İngilizce: tanımanın farklı yazabildiği sesteş kelimeler ve harf adları tek biçime indirilir (iki taraf da aynı çevrilir)
  var ESDEG = {};
  [["to", "two", "too"], ["there", "their", "they're"], ["right", "write"], ["for", "four", "fore"], ["one", "won"], ["here", "hear"],
   ["no", "know"], ["c", "see", "sea"], ["by", "buy", "bye"], ["eight", "ate"], ["would", "wood"], ["our", "hour"], ["whole", "hole"],
   ["new", "knew"], ["sun", "son"], ["weather", "whether"], ["its", "it's"], ["your", "you're"], ["ok", "okay"], ["x", "ex", "eggs"],
   ["y", "why"], ["i", "eye"], ["r", "are"], ["u", "you"], ["b", "be", "bee"], ["t", "tea", "tee"], ["p", "pee", "pea"], ["d", "dee"],
   ["g", "gee"], ["m", "em"], ["n", "en"], ["s", "es"], ["f", "ef"], ["k", "kay"], ["q", "cue", "queue"], ["z", "zee", "zed"],
   ["v", "vee"], ["sine", "sign"], ["pi", "pie"], ["piece", "peace"], ["meet", "meat"], ["week", "weak"], ["road", "rode"],
   ["tail", "tale"], ["flower", "flour"], ["night", "knight"], ["not", "knot"], ["mail", "male"], ["plain", "plane"],
   ["pear", "pair", "pare"], ["sale", "sail"], ["steal", "steel"], ["wait", "weight"], ["way", "weigh"], ["blew", "blue"],
   ["threw", "through"], ["dear", "deer"], ["made", "maid"], ["grate", "great"], ["break", "brake"]].forEach(function (g) { g.forEach(function (w) { ESDEG[w] = g[0]; }); });
  var KISA = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "can't": "can not", "cannot": "can not",
    "won't": "will not", "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not", "aren't": "are not",
    "wasn't": "was not", "weren't": "were not", "haven't": "have not", "hasn't": "has not", "couldn't": "could not",
    "wouldn't": "would not", "shouldn't": "should not", "i'll": "i will", "you'll": "you will", "we'll": "we will", "they'll": "they will",
    "he'll": "he will", "she'll": "she will", "it'll": "it will", "i've": "i have", "we've": "we have", "you've": "you have",
    "they've": "they have", "i'd": "i would", "let's": "let us", "it's": "it is", "that's": "that is", "he's": "he is",
    "she's": "she is", "what's": "what is", "there's": "there is", "here's": "here is", "who's": "who is", "where's": "where is" };
  var SIRA = { "1st": "first", "2nd": "second", "3rd": "third", "4th": "fourth", "5th": "fifth", "6th": "sixth", "7th": "seventh",
    "8th": "eighth", "9th": "ninth", "10th": "tenth", "11th": "eleventh", "12th": "twelfth", "20th": "twentieth" };
  function ingilizceSade(s) {
    s = s.replace(/\b([a-z])\s?\(\s?([a-z0-9]+)\s?\)/g, "$1 of $2").replace(/(\d),(\d{3})/g, "$1$2")
      .replace(/(\d+)(st|nd|rd|th)\b/g, function (x) { return SIRA[x] ? " " + SIRA[x] + " " : x; })
      .replace(/(\d+):00\b/g, "$1 o'clock").replace(/(\d+):(\d+)/g, "$1 $2")
      .replace(/(\d+)\.(\d+)/g, function (x, a, b) { return a + " point " + b.split("").join(" "); })
      .replace(/²/g, " squared ").replace(/³/g, " cubed ").replace(/\^\s*2\b/g, " squared ").replace(/\^\s*3\b/g, " cubed ")
      .replace(/\^/g, " to the power of ").replace(/π/g, " pi ").replace(/√/g, " square root of ").replace(/∞/g, " infinity ")
      .replace(/=/g, " equals ").replace(/\+/g, " plus ").replace(/[−–]/g, " minus ").replace(/×/g, " times ").replace(/÷/g, " divided by ")
      .replace(/%/g, " percent ").replace(/(\S)\/(\S)/g, "$1 over $2").replace(/\bd(x|y|t|u)\b/g, "d $1");
    s = s.replace(/\d+/g, function (x) { return " " + sayiYazi(+x) + " "; });
    s = s.replace(/-/g, " ");
    return s;
  }
  function ingilizceKelime(w) {
    return (KISA[w] || w).split(" ").map(function (x) { return ESDEG[x] || x; }).join(" ");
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
    if (d === "en") s = ingilizceSade(s);
    s = s.replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
    if (d === "en") s = s.split(" ").map(ingilizceKelime).join(" ").replace(/'s\b/g, "s").replace(/'/g, "");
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
    var: !!Tanima, okuVar: sesVar, oku: oku, sus: sus, dinle: dinle, durdur: durdur, hataYazi: hataYazi,
    kelimeAyni: kelimeAyni, cumleKarsilastir: cumleKarsilastir, sade: sade
  };
})();
