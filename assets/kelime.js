/* 🗣 Kelime Yarışması: okuyan ekrana bakar, yarışan tanımdan kelimeyi bulur. Kurallar site CLAUDE.md'de. */
(function () {
  "use strict";
  var kutu = document.getElementById("ky");
  if (!kutu) return;
  var UNLU = "AEIİOÖUÜ", PUAN = 10, BEDEL = { unlu: 3, unsuz: 2 }, ENCOK = 3, TUR = 15, HEDEF = 100;
  var KAPAN = { hedef: 50, soru: 25, ek: 5 };   // ⚡ İlk bilen kapar: 50 puan, en çok 25 soru + eşitlik için 5
  var RENK = [["mavi", "Mavi"], ["kirmizi", "Kırmızı"], ["sari", "Sarı"], ["mor", "Mor"]];
  var YAS = { a: ["6–8 yaş", 45], b: ["9–12 yaş", 30], c: ["13 yaş ve üstü", 20] };
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-kelime-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { localStorage.setItem("kk-kelime-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function say(y, b) { if (window.KK_SAY) window.KK_SAY(y, b); }
  var A = Object.assign({ tur: "takim", sis: "kapan", n: 2, yas: "b", sure: 30, ses: true }, oku("ayar", {}));
  var adlar = ["", "", "", ""], O = null, bitirSor = false, uyari = "";
  var ac = null;
  function bip() {
    if (!A.ses) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      [].forEach.call(arguments, function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.12;
        o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.23);
      });
    } catch (e) {}
  }
  // Tek nota: kayma (f2) ve titreşim (tit) ile. Sesler dosyasız, Web Audio ile üretilir.
  function nota(f, bas, sure, tip, guc, f2, tit) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain(), s = ac.createBiquadFilter();
    o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    if (tit) { var l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 6; lg.gain.value = tit; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + sure); }
    s.type = "lowpass"; s.frequency.value = tip === "sawtooth" ? 1300 : 9000;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(s); s.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + sure + 0.02);
  }
  var SES = {
    // Bildi: yükselen parlak arpej, sonunda akor ve pırıltı
    bildi: function () {
      [523, 659, 784].forEach(function (f, i) { nota(f, i * 0.09, 0.25, "triangle", 0.28); });
      [1047, 1319, 1568].forEach(function (f) { nota(f, 0.27, 0.8, "triangle", 0.14); });
      [2093, 2637, 3136].forEach(function (f, i) { nota(f, 0.4 + i * 0.07, 0.35, "sine", 0.07); });
    },
    // Bilemedi / süre doldu: alçalan "vah vah vah vaaah"
    bilemedi: function () {
      [311, 294, 277].forEach(function (f, i) { nota(f, i * 0.24, 0.25, "sawtooth", 0.24, f * 0.97); });
      nota(262, 0.72, 0.95, "sawtooth", 0.26, 233, 7);
    },
    // Ünlü harf: yumuşak "din-don"; ünsüz harf: kısa "tok tok"
    // Biri "buldum" dedi: kısa zil
    kap: function () { nota(988, 0, 0.12, "triangle", 0.35); nota(988, 0.13, 0.3, "triangle", 0.35); },
    sn: function (cift) { nota(cift ? 900 : 640, 0, 0.09, "triangle", 0.34, cift ? 540 : 380); nota(200, 0, 0.09, "sine", 0.28, 95); },
    unlu: function () { nota(880, 0, 0.3, "sine", 0.25); nota(1319, 0.11, 0.45, "sine", 0.22); },
    unsuz: function () { nota(520, 0, 0.1, "triangle", 0.4, 260); nota(700, 0.12, 0.12, "triangle", 0.4, 350); }
  };
  function cal(ad, x) {
    if (!A.ses) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SES[ad](x);
    } catch (e) {}
  }
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}   // iPhone sessizdeyken de çalsın
  function kapan() { return A.tur === "sunucu" && A.sis === "kapan"; }
  function modAd() { return kapan() ? "kapan" : A.tur; }
  function kisi() { return A.tur === "takim" ? 2 : A.n; }
  function varsayilan(i) { return A.tur === "takim" ? RENK[i][1] + " takım" : (i + 1) + ". yarışmacı"; }
  function ad(i) { return adlar[i].trim() || varsayilan(i); }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  function liste(y) { return window.KK_KELIMELER[y].split("\n").map(function (s) { var i = s.indexOf(":"); return { w: s.slice(0, i), d: s.slice(i + 1) }; }); }

  // Her turda herkese aynı uzunlukta kelime; turlar kısadan uzuna. Önce daha önce çıkmamış kelimeler.
  function sorular() {
    var n = kapan() ? 1 : kisi(), adet = kapan() ? KAPAN.soru + KAPAN.ek : TUR, cikan = oku("cikan-" + A.yas, []), grup = {}, turlar = [];
    karistir(liste(A.yas)).sort(function (x, y) { return cikan.indexOf(x.w) - cikan.indexOf(y.w); })
      .forEach(function (s) { (grup[s.w.length] = grup[s.w.length] || []).push(s); });
    Object.keys(grup).forEach(function (u) {
      for (var g = grup[u]; g.length >= n;) { var t = g.splice(0, n); turlar.push({ s: karistir(t), eski: Math.max.apply(null, t.map(function (x) { return cikan.indexOf(x.w); })) }); }
    });
    var secilen = karistir(turlar).sort(function (x, y) { return x.eski - y.eski; }).slice(0, adet)
      .map(function (t) { return t.s; }).sort(function (x, y) { return x[0].w.length - y[0].w.length; });
    return secilen;
  }
  function basla() {
    var n = kisi();
    O = { q: sorular(), tur: 0, kim: 0, puan: Array(n).fill(0), oynayan: Array.from({ length: n }, function (_, i) { return i; }), kayit: [], uzatma: false, son: null, kapan: kapan() };
    yaz("ayar", A); yeniSoru(); say("olay/kelime/basla-" + modAd() + "-" + A.yas, "Kelime Yarışması"); bip(440, 660);
  }
  function yeniSoru() { O.acik = []; O.deger = PUAN; O.kalan = A.sure; O.durum = "hazir"; O.sonHarf = ""; O.elenen = []; O.bilen = -1; bitirSor = false; }
  function yarisan() { return O.kapan ? O.bilen : O.oynayan[O.kim]; }
  function soru() { return O.q[O.tur][O.kapan ? 0 : yarisan()]; }
  function kapali(unlu) { var w = soru().w, r = []; for (var i = 0; i < w.length; i++) if (O.acik.indexOf(i) < 0 && (UNLU.indexOf(w[i]) >= 0) === unlu) r.push(i); return r; }
  function alabilir(unlu) { return O.durum === "sure" && O.acik.length < Math.min(ENCOK, soru().w.length - 1) && kapali(unlu).length > 0; }
  function harfAl(unlu) {
    if (!alabilir(unlu)) return;
    var k = kapali(unlu), i = k[Math.floor(Math.random() * k.length)];
    O.acik.push(i); O.deger -= unlu ? BEDEL.unlu : BEDEL.unsuz; O.sonHarf = (i + 1) + ". harf: " + soru().w[i]; cal(unlu ? "unlu" : "unsuz");
  }
  function karar(bildi, neden) {
    O.durum = "sonuc"; O.bildi = bildi; O.neden = neden || "";
    if (bildi) { O.puan[yarisan()] += O.deger; cal("bildi"); } else cal("bilemedi");
  }
  // ⚡ İlk bilen kapar: adına basılan cevaplar (süre durur); yanlışta o soruda bekler, ötekiler sürdürür.
  function kap(b) { var i = +b.dataset.i; if (O.durum !== "sure" || O.elenen.indexOf(i) >= 0) return; O.bilen = i; O.durum = "cevap"; cal("kap"); }
  function yanlis() {
    O.elenen.push(O.bilen); O.bilen = -1;
    if (O.elenen.length >= O.oynayan.length) return karar(false, "Kimse bilemedi");
    O.durum = "sure"; cal("bilemedi");
  }
  function vazgec() { O.bilen = -1; O.durum = "sure"; }
  function geriAl() {   // yanlış düğmeye basıldıysa: son kararı geri al
    if (O.durum === "sonuc" && O.bildi) { O.puan[O.bilen] -= O.deger; O.bildi = false; O.durum = "cevap"; return; }
    if (O.elenen.length && (O.durum === "sure" || O.elenen.length >= O.oynayan.length)) { O.bilen = O.elenen.pop(); O.durum = "cevap"; }
    else { O.durum = "sure"; O.kalan = Math.max(O.kalan, 5); }
  }
  // Soru bitince: 50'ye ulaşan kazanır; 25 soruda ulaşan yoksa en yüksek puan, eşitlikte yalnız eşit olanlar sürdürür.
  function soruSonu() {
    var enIyi = Math.max.apply(null, O.oynayan.map(function (i) { return O.puan[i]; }));
    var once = O.oynayan.filter(function (i) { return O.puan[i] === enIyi; }), bitti = O.tur + 1;
    if (enIyi >= KAPAN.hedef || bitti >= KAPAN.soru) {
      if (once.length === 1) return { kazanan: once[0] };
      if (bitti >= O.q.length) return { berabere: once };
      O.uzatma = true; O.oynayan = once;
    }
    return null;
  }
  function duzelt() { if (O.bildi) O.puan[yarisan()] -= O.deger; else O.puan[yarisan()] += O.deger; O.bildi = !O.bildi; O.neden = ""; }
  // Tur bitince: 100'e ulaşan varsa ya da 15 tur dolduysa en yüksek puan kazanır; eşitlikte eşit olanlar birer soru daha oynar.
  function turSonu() {
    var enIyi = Math.max.apply(null, O.oynayan.map(function (i) { return O.puan[i]; }));
    var once = O.oynayan.filter(function (i) { return O.puan[i] === enIyi; }), sonTur = O.tur + 1 >= O.q.length;
    if (O.uzatma || enIyi >= HEDEF || sonTur) {
      if (once.length === 1) return { kazanan: once[0] };
      if (sonTur) return { berabere: once };
      O.uzatma = true; O.oynayan = once;
    }
    return null;
  }
  function devam() {
    O.kayit.push({ w: soru().w, i: yarisan(), p: O.bildi ? O.deger : 0 });
    if (O.kapan) { O.son = soruSonu(); if (O.son) return bitti(); O.tur++; }
    else if (O.kim + 1 < O.oynayan.length) O.kim++;
    else { O.son = turSonu(); if (O.son) return bitti(); O.kim = 0; O.tur++; }
    yeniSoru();
  }
  function bitti() {
    O.durum = "bitti";
    var c = oku("cikan-" + A.yas, []), yeni = O.kayit.map(function (k) { return k.w; });
    yaz("cikan-" + A.yas, c.filter(function (w) { return yeni.indexOf(w) < 0; }).concat(yeni));
    if (O.son && O.kayit.length) { say("olay/kelime/bitti-" + modAd(), "Kelime Yarışması"); bip(523, 659, 784, 1047); }
  }

  function sec(k, d) { return '<div class="ky-sec">' + d.map(function (x) { return '<button type="button" data-sec="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(A[k]) === String(x[0])) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function ayar() {
    var t = A.tur === "takim", k = kapan(), s = "";
    for (var i = 0; i < kisi(); i++) s += '<input class="ky-' + RENK[i][0] + '" id="ky-ad' + i + '" maxlength="16" autocomplete="off" aria-label="' + varsayilan(i) + ' adı" placeholder="' + varsayilan(i) + '" value="' + esc(adlar[i]) + '">';
    return '<div class="ky-ayar"><div><h2>Nasıl oynuyorsunuz?</h2>' + sec("tur", [["takim", "İki takım"], ["sunucu", "Sunuculu"]]) + "</div>" +
      (t ? "" : "<div><h2>Oyun sistemi</h2>" + sec("sis", [["kapan", "İlk bilen kapar"], ["sira", "Sırayla"]]) + "</div><div><h2>Kaç yarışmacı var?</h2>" + sec("n", [[2, "2"], [3, "3"], [4, "4"]]) + "</div>") +
      '<div><h2>' + (t ? "Takım adları" : "Yarışmacı adları") + ' (istersen)</h2><div class="ky-ad">' + s + "</div></div>" +
      "<div><h2>Yaş grubu</h2>" + sec("yas", Object.keys(YAS).map(function (y) { return [y, YAS[y][0]]; })) + "</div>" +
      "<div><h2>Süre</h2>" + sec("sure", [[20, "20 saniye"], [30, "30 saniye"], [45, "45 saniye"]]) + "</div>" +
      '<button type="button" class="ky-basla" data-is="basla">Yarışmayı başlat</button>' +
      '<ul class="ky-kural"><li>' + (t ? "Her takımda iki kişi var: biri soruyu okur, öbürü bilir. Her soruda yer değiştirin." : k ? "Sunucu soruyu herkese okur. Bilen “buldum” der, sunucu onun adına basar ve süre durur." : "Sunucu soruları okur, yarışmacılar sırayla cevaplar.") + "</li>" +
      "<li>Ekrana yalnız okuyan bakar, çünkü cevap ekranda yazar.</li><li>Her kelime 10 puan. Ünlü harf 3, ünsüz harf 2 puan düşürür; en çok 3 harf alınır.</li>" +
      (k ? "<li>Doğru cevap puanı kapar. Yanlış söyleyen o soruda bekler, ötekiler devam eder.</li><li>Kimse bulamazsa sunucu harf açar; harfi herkes duyar.</li><li>" + KAPAN.hedef + " puana ilk ulaşan kazanır. " + KAPAN.soru + " soruda ulaşan olmazsa en yüksek puan kazanır; eşitlikte eşit olanlar devam eder.</li></ul></div>" :
      "<li>Yanlış cevap puan düşürmez, süre bitene kadar yeniden denenir.</li><li>Tur bitince 100 puana ulaşan kazanır; birden çok kişi ulaştıysa puanı yüksek olan.</li>" +
      "<li>Eşitlikte birer soru daha sorulur. 15 soruda 100'e ulaşan olmazsa en yüksek puan kazanır.</li></ul></div>");
  }
  function skor() { return '<div class="ky-skor">' + O.puan.map(function (p, i) { return '<div class="ky-' + RENK[i][0] + (O.durum !== "bitti" && i === yarisan() ? " sira" : "") + (O.durum !== "bitti" && O.kapan && (O.elenen.indexOf(i) >= 0 || O.oynayan.indexOf(i) < 0) ? " bekler" : "") + '"><span>' + esc(ad(i)) + "</span><b>" + p + "</b></div>"; }).join("") + "</div>"; }
  function oyun() {
    var s = soru(), i = yarisan(), d = O.durum, orta;
    var harfler = s.w.split("").map(function (h, j) { return '<span class="' + (O.acik.indexOf(j) >= 0 ? "acik" : "") + '">' + h + "</span>"; }).join("");
    if (d === "hazir") orta = '<button type="button" class="ky-basla" data-is="sure">Soruyu okudum, süreyi başlat</button>';
    else if (d === "cevap") orta = '<div class="ky-sonuc" aria-live="polite"><h2>' + esc(ad(i)) + ' cevaplıyor</h2><p>Süre durdu.</p></div>' +
      '<div class="ky-iki"><button type="button" class="ky-bilemedi" data-is="yanlis">Yanlış</button><button type="button" class="ky-bildi" data-is="bildi">Doğru +' + O.deger + "</button></div>" +
      '<button type="button" class="ky-az" data-is="vazgec">Yanlış kişiye bastım</button>';
    else if (d === "sure") orta = '<div class="ky-sure"><div class="ky-cubuk"><i id="ky-cubuk" style="width:' + O.kalan / A.sure * 100 + '%"></i></div><b id="ky-kalan">' + O.kalan + "</b></div>" +
      (O.sonHarf ? '<div class="ky-soyle" aria-live="polite">' + (O.kapan ? "Herkese söyle → " : "Yarışmacıya söyle → ") + O.sonHarf + "</div>" : "") +
      '<div class="ky-iki"><button type="button" data-is="unlu"' + (alabilir(true) ? "" : " disabled") + ">Ünlü harf<small>−3 puan</small></button>" +
      '<button type="button" data-is="unsuz"' + (alabilir(false) ? "" : " disabled") + ">Ünsüz harf<small>−2 puan</small></button></div>" +
      (O.kapan ? '<div class="ky-kapan"><b>Kim buldu?</b>' + O.oynayan.map(function (k) { var e = O.elenen.indexOf(k) >= 0; return '<button type="button" class="ky-' + RENK[k][0] + '" data-is="kap" data-i="' + k + '"' + (e ? " disabled" : "") + ">" + esc(ad(k)) + (e ? "<small>bu soruda bekliyor</small>" : "") + "</button>"; }).join("") + "</div>" +
        '<button type="button" class="ky-bilemedi" data-is="bilemedi">Kimse bilemedi</button>' + (O.elenen.length ? '<button type="button" class="ky-az" data-is="geri">Son “yanlış”ı geri al</button>' : "") :
      '<div class="ky-iki"><button type="button" class="ky-bilemedi" data-is="bilemedi">Bilemedi</button><button type="button" class="ky-bildi" data-is="bildi">Bildi +' + O.deger + "</button></div>");
    else orta = '<div class="ky-sonuc" aria-live="polite"><h2>' + (O.bildi ? (O.kapan ? esc(ad(i)) + " kaptı! +" : "Bildi! +") + O.deger + " puan" : (O.neden || (O.kapan ? "Kimse bilemedi" : "Bilemedi"))) + '</h2></div><button type="button" class="ky-basla" data-is="devam">Devam</button>' +
      (O.kapan ? '<button type="button" class="ky-az" data-is="geri">' + (O.kalan > 0 ? "Yanlış bastım: geri al" : "Geri al (5 saniye daha)") + "</button>" : '<button type="button" class="ky-az" data-is="duzelt">Yanlış bastım: ' + (O.bildi ? "bilemedi" : "bildi") + " say</button>");
    return '<div class="ky-sahne ky-' + (i < 0 ? "ortak" : RENK[i][0]) + '">' + skor() +
      '<div class="ky-ust"><span>' + (O.kapan ? "İlk bilen kapar" : "Sıra: " + esc(ad(i))) + "</span><span>" + (O.uzatma ? "Eşitlik bozma · " : "") + "Soru " + (O.tur + 1) + "/" + (O.kapan && !O.uzatma ? KAPAN.soru : O.q.length) + " · " + O.deger + " puan</span></div>" +
      '<div class="ky-soru"><small>Sesli oku: ' + s.w.length + " harfli</small><p>" + esc(s.d) + '</p><small>Cevap (yalnız okuyan görür)</small><div class="ky-harf">' + harfler + "</div></div>" + orta +
      '<div class="ky-iki"><button type="button" class="ky-az" data-is="ses">' + (A.ses ? "Sesi kapat" : "Sesi aç") + '</button><button type="button" class="ky-az" data-is="bitir">' + (bitirSor ? "Emin misin? Bitir" : "Yarışmayı bitir") + "</button></div></div>";
  }
  function sonuc() {
    var s = O.son, r = s && s.kazanan != null ? RENK[s.kazanan][0] : "mavi";
    var b = !s ? "Yarışma yarıda bitti" : s.berabere ? "Berabere! Kazanan yok." : "Kazanan: " + esc(ad(s.kazanan)) + "!";
    return '<div class="ky-sahne ky-' + r + '"><div class="ky-sonuc"><h2>' + b + "</h2>" + (s && s.kazanan != null ? "<p>" + O.puan[s.kazanan] + " puan. Tebrikler!</p>" : "") + "</div>" + skor() +
      (O.kayit.length ? '<div class="ky-liste">' + O.kayit.map(function (k) { return "<div><span>" + k.w + "</span><span>" + (k.i < 0 ? "Kimse bilemedi" : esc(ad(k.i)) + ": " + (k.p ? "+" + k.p : "0")) + "</span></div>"; }).join("") + "</div>" : "") +
      '<button type="button" class="ky-basla" data-is="basla">Yeni sorularla oyna</button><button type="button" class="ky-az" data-is="ayar">Ayarlara dön</button></div>';
  }
  function ciz() { kutu.innerHTML = !O ? ayar() : O.durum === "bitti" ? sonuc() : oyun(); }
  var IS = {
    basla: basla, ayar: function () { O = null; }, sure: function () { O.durum = "sure"; bip(660); },
    unlu: function () { harfAl(true); }, unsuz: function () { harfAl(false); },
    bildi: function () { karar(true); }, bilemedi: function () { karar(false); }, devam: devam, duzelt: duzelt,
    kap: kap, yanlis: yanlis, vazgec: vazgec, geri: geriAl,
    ses: function () { A.ses = !A.ses; yaz("ayar", A); },
    bitir: function () { if (bitirSor) { O.son = null; bitti(); } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.sec, v = b.dataset.v;
    if (k) { A[k] = k === "n" || k === "sure" ? +v : v; if (k === "yas") A.sure = YAS[v][1]; ciz(); kutu.querySelector('[data-sec="' + k + '"][data-v="' + v + '"]').focus(); return; }
    var is = b.dataset.is; IS[is](b); ciz();
    if (/^(basla|devam|ayar)$/.test(is) && kutu.getBoundingClientRect().top < 0) kutu.scrollIntoView();
  });
  kutu.addEventListener("input", function (e) { var m = /^ky-ad(\d)$/.exec(e.target.id); if (m) adlar[+m[1]] = e.target.value; });
  setInterval(function () {
    if (!O || O.durum !== "sure" || document.hidden || window.KK_KART) return;
    O.kalan--;
    if (O.kalan <= 0) { karar(false, "Süre doldu"); ciz(); return; }
    document.getElementById("ky-kalan").textContent = O.kalan;
    document.getElementById("ky-cubuk").style.width = O.kalan / A.sure * 100 + "%";
    if (O.kalan <= 5) bip(880); else cal("sn", O.kalan % 2 === 0);
  }, 1000);
  ciz();
})();
