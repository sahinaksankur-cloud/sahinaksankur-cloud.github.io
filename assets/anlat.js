/* 🤐 Anlat Anlatabilirsen: anlatan, kelimeyi altındaki yasak kelimeleri kullanmadan takımına buldurur. Kurallar site CLAUDE.md'de. */
(function () {
  "use strict";
  var kutu = document.getElementById("yk");
  if (!kutu) return;
  var PAS = 3;
  var RENK = [["mavi", "Mavi"], ["kirmizi", "Kırmızı"], ["sari", "Sarı"], ["mor", "Mor"]];
  // Seviye: renk sınıfı, ad, zorluk, yasak kelime sayısı
  var YAS = { a: ["sari", "Sarı", "Kolay", 3], b: ["mavi", "Mavi", "Orta", 4], c: ["kirmizi", "Kırmızı", "Zor", 5], d: ["mor", "Mor", "Çok zor", 6] };
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-yasak-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { localStorage.setItem("kk-yasak-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/yasak/" + y, "Anlat Anlatabilirsen"); }
  var A = Object.assign({ n: 2, yas: "b", sure: 60, tur: 4, ses: true }, oku("ayar", {}));
  var adlar = ["", "", "", ""], O = null, bitirSor = false, ac = null;

  // Sesler dosyasız, Web Audio ile üretilir.
  function nota(f, bas, sure, tip, guc, f2) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain(), s = ac.createBiquadFilter();
    o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    s.type = "lowpass"; s.frequency.value = tip === "sawtooth" ? 1300 : 9000;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(s); s.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + sure + 0.02);
  }
  var SES = {
    basla: function () { nota(523, 0, 0.15, "triangle", 0.3); nota(784, 0.13, 0.3, "triangle", 0.3); },
    bildi: function () { [659, 784, 1047, 1319].forEach(function (f, i) { nota(f, i * 0.07, 0.3, "triangle", 0.26); }); },
    yasak: function () { nota(150, 0, 0.5, "sawtooth", 0.4, 120); nota(158, 0, 0.5, "sawtooth", 0.3, 126); },
    pas: function () { nota(600, 0, 0.18, "triangle", 0.3, 330); },
    tik: function () { nota(880, 0, 0.14, "triangle", 0.42); nota(200, 0, 0.12, "sine", 0.4, 90); },
    sn: function (cift) { nota(cift ? 900 : 640, 0, 0.09, "triangle", 0.34, cift ? 540 : 380); nota(200, 0, 0.09, "sine", 0.28, 95); },
    sure: function () { [0, 0.22, 0.44].forEach(function (t) { nota(740, t, 0.18, "triangle", 0.32); }); nota(494, 0.66, 0.8, "triangle", 0.35); },
    kazandi: function () { [523, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.12, 0.3, "triangle", 0.28); }); [1047, 1319, 1568].forEach(function (f) { nota(f, 0.5, 1, "triangle", 0.14); }); }
  };
  function cal(ad, x) {
    if (!A.ses) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SES[ad](x); } catch (e) {}
  }
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}

  function ad(i) { return adlar[i].trim() || RENK[i][1] + " takım"; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  // Deste: önce hiç çıkmamış kartlar, sonra en eski çıkanlar.
  function deste() {
    var c = oku("cikan-" + A.yas, []);
    return karistir(window.KK_YASAK[A.yas].split("\n").map(function (s) { var i = s.indexOf(":"); return { w: s.slice(0, i), y: s.slice(i + 1).split(",") }; }))
      .sort(function (x, y) { return c.indexOf(x.w) - c.indexOf(y.w); });
  }
  function kartAc() {
    if (!O.deste.length) O.deste = deste();
    O.kart = O.deste.shift();
    var c = oku("cikan-" + A.yas, []).filter(function (w) { return w !== O.kart.w; }); c.push(O.kart.w); yaz("cikan-" + A.yas, c);
  }
  function takim() { return O.oynayan[O.kim]; }
  function turPuani() { return O.liste.reduce(function (t, k) { return t + k.r; }, 0); }
  function basla() {
    yaz("ayar", A);
    O = { puan: Array(A.n).fill(0), oynayan: Array.from({ length: A.n }, function (_, i) { return i; }), tur: 0, kim: 0, uzatma: false, deste: deste(), sonuc: null };
    sira(); say("basla-" + A.yas);
  }
  function sira() { O.durum = "hazir"; O.liste = []; O.pas = PAS; O.kalan = A.sure; O.kart = null; bitirSor = false; }
  function sure() { O.durum = "oyna"; kartAc(); cal("basla"); }
  function isle(r, ses) { if (O.durum !== "oyna") return; O.liste.push({ w: O.kart.w, r: r }); cal(ses); kartAc(); }
  function pas() { if (O.pas > 0) { O.pas--; isle(0, "pas"); } }
  function sureBitti() { O.liste.push({ w: O.kart.w, r: 0, son: true }); O.durum = "ozet"; cal("sure"); }
  // Özette karta dokununca sonucu değişir: bildi → yasak → pas
  function degis(b) { var k = O.liste[+b.dataset.i]; k.r = k.r === 1 ? -1 : k.r === 0 ? 1 : 0; }
  function devam() {
    O.puan[takim()] += turPuani(); O.liste = [];
    if (O.kim + 1 < O.oynayan.length) O.kim++;
    else {
      O.kim = 0; O.tur++;
      if (O.tur >= A.tur) {
        var enIyi = Math.max.apply(null, O.oynayan.map(function (i) { return O.puan[i]; }));
        var once = O.oynayan.filter(function (i) { return O.puan[i] === enIyi; });
        if (once.length === 1) { O.sonuc = once[0]; O.durum = "bitti"; cal("kazandi"); say("bitti-" + A.yas); return; }
        O.uzatma = true; O.oynayan = once;
      }
    }
    sira();
  }

  function sec(k, d) { return '<div class="ky-sec">' + d.map(function (x) { return '<button type="button" data-sec="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(A[k]) === String(x[0])) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function ayar() {
    var s = "";
    for (var i = 0; i < A.n; i++) s += '<input class="ky-' + RENK[i][0] + '" id="yk-ad' + i + '" maxlength="16" autocomplete="off" aria-label="' + RENK[i][1] + ' takımın adı" placeholder="' + RENK[i][1] + ' takım" value="' + esc(adlar[i]) + '">';
    return '<div class="ky-ayar"><div><h2>Kaç takım var?</h2>' + sec("n", [[2, "2"], [3, "3"], [4, "4"]]) + "</div>" +
      '<div><h2>Takım adları (istersen)</h2><div class="ky-ad">' + s + "</div></div>" +
      "<div><h2>Seviye</h2>" + '<div class="yk-seviye">' + Object.keys(YAS).map(function (y) { var s = YAS[y]; return '<button type="button" class="ky-' + s[0] + '" data-sec="yas" data-v="' + y + '" aria-pressed="' + (A.yas === y) + '">' + s[1] + "<small>" + s[2] + " · " + s[3] + " yasak</small></button>"; }).join("") + "</div>" + "</div>" +
      "<div><h2>Bir sıra ne kadar sürsün?</h2>" + sec("sure", [[45, "45 saniye"], [60, "60 saniye"], [90, "90 saniye"]]) + "</div>" +
      "<div><h2>Her takım kaç kez anlatsın?</h2>" + sec("tur", [[2, "2"], [4, "4"], [6, "6"]]) + "</div>" +
      '<button type="button" class="ky-basla" data-is="basla">Oyunu başlat</button>' +
      '<ul class="ky-kural"><li>Her takımda en az iki kişi olsun. Biri anlatır, takımı kelimeyi bulur; her sırada anlatan değişir.</li>' +
      "<li>Anlatan, kartın altındaki yasak kelimeleri söyleyemez. Kelimenin kendisini, bir parçasını ya da başka dildeki karşılığını da söyleyemez.</li>" +
      "<li>El kol hareketi ve ses taklidi yok.</li><li>Rakip takımdan biri anlatanın yanında durup ekranı izler, yasak kelimeyi duyunca “Yasak!” der.</li>" +
      "<li>Bilinen kelime +1, yasak kelime −1 puan. Her sırada " + PAS + " pas hakkı var, pas puan düşürmez.</li>" +
      "<li>Sonunda en çok puanı toplayan takım kazanır; eşitlikte eşit takımlar birer kez daha anlatır.</li></ul></div>";
  }
  function skor() {
    return '<div class="ky-skor">' + O.puan.map(function (p, i) {
      var benim = O.durum !== "bitti" && i === takim();
      return '<div class="ky-' + RENK[i][0] + (benim ? " sira" : "") + '"><span>' + esc(ad(i)) + "</span><b>" + String(p + (benim ? turPuani() : 0)).replace("-", "−") + "</b></div>";
    }).join("") + "</div>";
  }
  function alt() { return '<div class="ky-iki"><button type="button" class="ky-az" data-is="ses">' + (A.ses ? "Sesi kapat" : "Sesi aç") + '</button><button type="button" class="ky-az" data-is="bitir">' + (bitirSor ? "Emin misin? Bitir" : "Oyunu bitir") + "</button></div>"; }
  function oyun() {
    var t = takim(), d = O.durum, orta;
    if (d === "hazir") orta = '<div class="ky-sonuc"><h2>Sıra: ' + esc(ad(t)) + '</h2><p>Telefonu anlatacak kişi alsın. Rakipten biri de ekranı görsün.</p></div><button type="button" class="ky-basla" data-is="sure">Hazırım, süreyi başlat</button>';
    else if (d === "oyna") orta = '<div class="ky-sure"><div class="ky-cubuk"><i id="yk-cubuk" style="width:' + O.kalan / A.sure * 100 + '%"></i></div><b id="yk-kalan">' + O.kalan + "</b></div>" +
      '<div class="yk-kart ky-' + YAS[A.yas][0] + '"><h2>' + esc(O.kart.w) + "</h2><small>Bunları söylemek yasak</small><ul>" + O.kart.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul></div>" +
      '<button type="button" class="ky-bildi" data-is="bildi">Bildi +1</button>' +
      '<div class="ky-iki"><button type="button" class="yk-yasak" data-is="yasak">Yasak! −1</button><button type="button" class="ky-bilemedi" data-is="pas"' + (O.pas ? "" : " disabled") + ">Pas<small>" + (O.pas ? O.pas + " hak kaldı" : "hak bitti") + "</small></button></div>";
    else {
      var p = turPuani();
      orta = '<div class="ky-sonuc" aria-live="polite"><h2>Süre bitti! ' + (p > 0 ? "+" + p : String(p).replace("-", "−")) + " puan</h2><p>Yanlış basılan varsa üstüne dokunup değiştir.</p></div>" +
        '<div class="ky-liste yk-ozet">' + O.liste.map(function (k, i) {
          return '<button type="button" data-is="degis" data-i="' + i + '" class="' + (k.r > 0 ? "iyi" : k.r < 0 ? "kotu" : "") + '"><span>' + esc(k.w) + "</span><b>" + (k.r > 0 ? "Bildi +1" : k.r < 0 ? "Yasak −1" : k.son ? "Yetişmedi" : "Pas") + "</b></button>";
        }).join("") + '</div><button type="button" class="ky-basla" data-is="devam">Tamam, devam</button>';
    }
    return '<div class="ky-sahne ky-ortak' + (d === "oyna" ? " yk-oyna" : "") + '">' + skor() + '<div class="ky-ust"><span class="yk-takim ky-' + RENK[t][0] + '">' + esc(ad(t)) + " anlatıyor</span><span>" + (O.uzatma ? "Eşitlik bozma" : YAS[A.yas][1] + " seviye · Tur " + (O.tur + 1) + "/" + A.tur) + (d === "oyna" ? " · <b>" + String(turPuani()).replace("-", "−") + " puan</b>" : "") + "</span></div>" + orta + (d === "oyna" ? "" : alt()) + "</div>";
  }
  function sonuc() {
    var s = O.sonuc;
    return '<div class="ky-sahne ky-' + (s == null ? "ortak" : RENK[s][0]) + '"><div class="ky-sonuc"><h2>' + (s == null ? "Oyun yarıda bitti" : "Kazanan: " + esc(ad(s)) + "!") + "</h2>" + (s == null ? "" : "<p>" + O.puan[s] + " puan. Tebrikler!</p>") + "</div>" + skor() +
      '<button type="button" class="ky-basla" data-is="basla">Yeni kartlarla oyna</button><button type="button" class="ky-az" data-is="ayar">Ayarlara dön</button></div>';
  }
  function ciz() { kutu.innerHTML = !O ? ayar() : O.durum === "bitti" ? sonuc() : oyun(); }
  var IS = {
    basla: basla, sure: sure, pas: pas, degis: degis, devam: devam, ayar: function () { O = null; },
    bildi: function () { isle(1, "bildi"); }, yasak: function () { isle(-1, "yasak"); },
    ses: function () { A.ses = !A.ses; yaz("ayar", A); },
    bitir: function () { if (bitirSor) { O.puan[takim()] += turPuani(); O.liste = []; O.sonuc = null; O.durum = "bitti"; } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.sec, v = b.dataset.v;
    if (k) { A[k] = k === "yas" ? v : +v; ciz(); kutu.querySelector('[data-sec="' + k + '"][data-v="' + v + '"]').focus(); return; }
    var is = b.dataset.is; IS[is](b); ciz();
    if (/^(basla|sure|devam|ayar)$/.test(is)) kutu.scrollIntoView();
  });
  kutu.addEventListener("input", function (e) { var m = /^yk-ad(\d)$/.exec(e.target.id); if (m) adlar[+m[1]] = e.target.value; });
  setInterval(function () {
    if (!O || O.durum !== "oyna" || document.hidden || window.KK_KART) return;
    O.kalan--;
    if (O.kalan <= 0) { sureBitti(); ciz(); kutu.scrollIntoView(); return; }
    document.getElementById("yk-kalan").textContent = O.kalan;
    document.getElementById("yk-cubuk").style.width = O.kalan / A.sure * 100 + "%";
    if (O.kalan <= 5) cal("tik"); else cal("sn", O.kalan % 2 === 0);
  }, 1000);
  ciz();
})();
