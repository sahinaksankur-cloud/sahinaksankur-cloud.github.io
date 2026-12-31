/* 🎙 Bil Bakalım: sunucu tanımı okur; aynı soru yarışmacıları sırayla dolaşır (bil / bir rastgele harf aç / pas). Kelimeler data/kelimeler.js. Kurallar site CLAUDE.md'de. */
(function () {
  "use strict";
  var kutu = document.getElementById("bk");
  if (!kutu) return;
  var PUAN = 10, BEDEL = 2, SURE = 20, SON = 5, DOLAS = 2;   // soru herkese en çok DOLAS kez gelir
  var RENK = [["mavi", "Mavi"], ["kirmizi", "Kırmızı"], ["sari", "Sarı"], ["mor", "Mor"]];
  var SEV = { a: ["sari", "Kolay", "6–8 yaş"], b: ["mavi", "Orta", "9–12 yaş"], c: ["kirmizi", "Zor", "13 yaş ve üstü"] };
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/bil/" + y, "Bil Bakalım"); }
  var A = Object.assign({ n: 3, sev: "a", adet: 12, ses: true }, oku("kk-bil-ayar", {}));
  var adlar = ["", "", "", ""], O = null, Q = null, gecmis = [], goster = false, bitirSor = false, ac = null, saat = null, kilit = 0;

  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  function nota(f, bas, sure, guc, f2) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + sure + 0.02);
  }
  var SES = {
    bildi: function () { [523, 659, 784, 1047].forEach(function (f, i) { nota(f, i * 0.09, 0.35, 0.3); }); },
    harf: function () { nota(880, 0, 0.25, 0.28); nota(1319, 0.11, 0.4, 0.25); },
    pas: function () { nota(520, 0, 0.18, 0.3, 330); },
    tik: function () { nota(O.kalan % 2 ? 988 : 880, 0, 0.16, 0.4); },
    doldu: function () { nota(233, 0, 0.32, 0.45, 220); nota(175, 0.3, 0.6, 0.45, 147); },
    yok: function () { [392, 349, 294].forEach(function (f, i) { nota(f, i * 0.2, 0.3, 0.3, f * 0.95); }); },
    basla: function () { [392, 523, 659, 784].forEach(function (f, i) { nota(f, i * 0.1, 0.35, 0.3); }); },
    kazandi: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { nota(f, i * 0.12, 0.35, 0.3); }); }
  };
  function cal(ad) { if (!A.ses) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SES[ad](); } catch (e) {} }

  // Süre işlerken (son saniyelere kadar) alttan gerilim müziği: yürüyen bas + hafif saat
  var BAS = [110, 0, 110, 131, 110, 0, 98, 104], adim = 0;
  setInterval(function () {
    if (!A.ses || !ac || !O || O.durum !== "soru" || !O.isliyor || O.kalan <= SON || document.hidden || window.KK_KART) { adim = 0; return; }
    var f = BAS[adim % 8]; if (f) { nota(f, 0, 0.42, 0.34); nota(f * 2, 0, 0.3, 0.14); }
    nota(adim % 2 ? 1250 : 1700, 0, 0.05, 0.12); if (adim % 16 === 14) nota(523, 0, 0.5, 0.07, 554);
    adim++;
  }, 450);
  // Her sıraya SURE saniye. Sunucu tanımı okuyunca başlatır; sıra geçince kendiliğinden yeniden başlar.
  function sayac() {
    clearInterval(saat);
    saat = setInterval(function () {
      if (!O || O.durum !== "soru" || !O.isliyor || document.hidden || window.KK_KART) return;
      O.kalan--;
      if (O.kalan <= 0) { kilit = Date.now() + 900; bitirSor = false; pas(true); ciz(); return; }
      var b = document.getElementById("bk-kalan"); b.textContent = O.kalan; b.className = O.kalan <= SON ? "bk-son" : "";
      document.getElementById("bk-cubuk").style.width = O.kalan / SURE * 100 + "%";
      if (O.kalan <= SON) cal("tik");
    }, 1000);
  }
  function ad(i) { return adlar[i].trim() || RENK[i][1]; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  // Çıkan kelimelerin kaydı Kelime Yarışması ile ortak: önce iki oyunda da çıkmamış kelimeler gelir.
  function cikan() { return oku("kk-kelime-cikan-" + A.sev, []); }
  function sorular() {
    var c = cikan();
    return karistir(window.KK_KELIMELER[A.sev].split("\n").map(function (s) { var i = s.indexOf(":"); return { w: s.slice(0, i), d: s.slice(i + 1) }; }))
      .sort(function (x, y) { return c.indexOf(x.w) - c.indexOf(y.w); });
  }
  function basla() {
    yaz("kk-bil-ayar", A);
    Q = sorular(); gecmis = []; goster = false; bitirSor = false;
    var ilk = Q.splice(0, A.adet).sort(function (x, y) { return x.w.length - y.w.length; }); Q = ilk.concat(Q);
    O = { no: 0, puan: Array(A.n).fill(0), oynayan: Array.from({ length: A.n }, function (_, i) { return i; }), ilk: 0, uzatma: false, kazanan: null, kayit: [] };
    yeniSoru(); cal("basla"); say("basla-" + A.sev);
  }
  function yeniSoru() {
    O.acik = []; O.aldi = []; O.adim = 0; O.durum = "soru"; O.bilen = -1; O.kalan = SURE; O.isliyor = false; O.haber = "";
    var w = Q[O.no].w, c = cikan().filter(function (x) { return x !== w; }); c.push(w); yaz("kk-kelime-cikan-" + A.sev, c);
  }
  function sira() { var k = O.oynayan; return k[(O.ilk + O.adim) % k.length]; }
  function deger() { return PUAN - BEDEL * O.acik.length; }
  function harfVar() { return O.aldi.indexOf(sira()) < 0 && O.acik.length < Q[O.no].w.length - 1; }
  function sakla() { gecmis.push(JSON.stringify(O)); }
  function harf() {
    if (!harfVar()) return;
    sakla(); O.haber = "";
    var k = []; for (var i = 0; i < Q[O.no].w.length; i++) if (O.acik.indexOf(i) < 0) k.push(i);
    O.acik.push(k[Math.floor(Math.random() * k.length)]); O.aldi.push(sira()); cal("harf");
  }
  function bildi() { sakla(); O.haber = ""; O.bilen = sira(); O.puan[O.bilen] += deger(); sonuc("bildi"); }
  // doldu === true: süre bitti, sıradaki yarışmacı bilemedi sayılır
  function pas(doldu) {
    doldu = doldu === true; sakla();
    O.haber = doldu ? "Süre doldu! " + ad(sira()) + " bilemedi." : ""; O.adim++;
    if (O.adim >= DOLAS * O.oynayan.length) { sonuc(doldu ? "doldu" : "yok"); return; }
    O.kalan = SURE; O.isliyor = true; sayac(); cal(doldu ? "doldu" : "pas");
  }
  function sonuc(ses) { O.durum = "sonuc"; goster = false; O.kayit.push({ w: Q[O.no].w, i: O.bilen, p: O.bilen < 0 ? 0 : deger() }); cal(ses); }
  // Sorular bitince en yüksek puan kazanır; eşitlikte yalnız eşit olanlara birer soru daha sorulur.
  function devam() {
    sakla(); O.no++; O.ilk = (O.ilk + 1) % O.oynayan.length;
    if (O.no >= A.adet && O.ilk === (O.uzatma ? 0 : A.adet % O.oynayan.length)) {
      var enIyi = Math.max.apply(null, O.oynayan.map(function (i) { return O.puan[i]; })), once = O.oynayan.filter(function (i) { return O.puan[i] === enIyi; });
      if (once.length === 1 || O.no >= Q.length) { O.kazanan = once; O.durum = "bitti"; cal("kazandi"); say("bitti-" + A.sev); return; }
      O.uzatma = true; O.oynayan = once; O.ilk = 0;
    }
    if (O.no >= Q.length) { O.kazanan = []; O.durum = "bitti"; return; }
    yeniSoru();
  }
  function geri() { if (!gecmis.length) return; O = JSON.parse(gecmis.pop()); O.isliyor = false; O.kalan = Math.max(O.kalan, SON); O.haber = ""; }

  function sec(k, d) { return '<div class="ky-sec">' + d.map(function (x) { return '<button type="button" data-sec="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(A[k]) === String(x[0])) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function dugme(is, y, s, ek) { return '<button type="button" class="' + (s || "ky-az") + '" data-is="' + is + '"' + (ek || "") + ">" + y + "</button>"; }
  function ayar() {
    var s = "";
    for (var i = 0; i < A.n; i++) s += '<input class="ky-' + RENK[i][0] + '" id="bk-ad' + i + '" maxlength="14" autocomplete="off" aria-label="' + RENK[i][1] + ' yarışmacının adı" placeholder="' + RENK[i][1] + '" value="' + esc(adlar[i]) + '">';
    return '<div class="ky-ayar"><div><h2>Sunucudan başka kaç yarışmacı var?</h2>' + sec("n", [[1, "1"], [2, "2"], [3, "3"], [4, "4"]]) + "</div>" +
      '<div><h2>Yarışmacı adları (istersen)</h2><div class="ky-ad">' + s + "</div></div>" +
      '<div><h2>Kelimeler</h2><div class="yk-seviye">' + Object.keys(SEV).map(function (y) { var s = SEV[y]; return '<button type="button" class="ky-' + s[0] + '" data-sec="sev" data-v="' + y + '" aria-pressed="' + (A.sev === y) + '">' + s[1] + "<small>" + s[2] + "</small></button>"; }).join("") + "</div></div>" +
      "<div><h2>Kaç soru olsun?</h2>" + sec("adet", [[12, "12 soru"], [24, "24 soru"]]) + "</div>" + dugme("basla", "Yarışmayı başlat", "ky-basla") +
      '<ul class="ky-kural"><li>Bir kişi sunucu olur. Telefon ya da bilgisayar hep ondadır, çünkü cevap ekranda yazar.</li>' +
      "<li>Sunucu kelimenin kaç harfli olduğunu ve tanımını okur.</li>" +
      "<li>Sırası gelen yarışmacı cevabı söyler, bir harf açtırır ya da pas der. Harf açtırınca yine cevap verebilir.</li>" +
      "<li>Harf rastgele açılır ve herkes için açık kalır. Bir soruda herkesin tek harf hakkı var.</li>" +
      "<li>Sunucu tanımı okuyunca süreyi başlatır. Her sırada " + SURE + " saniye var, son " + SON + " saniyede sayaç öter. Süre dolarsa bilemedi sayılır.</li>" +
      "<li>Bilemeyenin sırası geçer, soru herkese en çok iki kez gelir. Yanlış cevap puan düşürmez.</li>" +
      "<li>Her kelime " + PUAN + " puan. Açılan her harf " + BEDEL + " puan düşürür.</li>" +
      "<li>Sorular bitince en çok puanı toplayan kazanır, eşitlikte eşit olanlar devam eder.</li></ul></div>";
  }
  function skor() {
    return '<div class="ky-skor">' + O.puan.map(function (p, i) {
      return '<div class="ky-' + RENK[i][0] + (O.durum === "soru" && i === sira() ? " sira" : "") + (O.durum !== "bitti" && O.oynayan.indexOf(i) < 0 ? " bekler" : "") + '"><span>' + esc(ad(i)) + "</span><b>" + p + "</b></div>";
    }).join("") + "</div>";
  }
  function kutular(gizli) {
    var w = Q[O.no].w;
    return '<div class="ky-harf bk-harf">' + w.split("").map(function (h, j) { var a = O.acik.indexOf(j) >= 0; return '<span class="' + (a ? "acik" : "") + '">' + (gizli && !a ? '<i aria-label="kapalı harf"></i>' : h) + "</span>"; }).join("") + "</div>";
  }
  function sure() {
    if (!O.isliyor) return dugme("sure", O.kalan < SURE ? "Süreyi devam ettir (" + O.kalan + " saniye)" : "Tanımı okudum, süreyi başlat", "ky-basla");
    return '<div class="ky-sure"><div class="ky-cubuk"><i id="bk-cubuk" style="width:' + O.kalan / SURE * 100 + '%"></i></div><b id="bk-kalan"' + (O.kalan <= SON ? ' class="bk-son"' : "") + ">" + O.kalan + "</b></div>";
  }
  function haber() { return O.haber ? '<div class="ky-soyle" aria-live="polite">' + esc(O.haber) + "</div>" : ""; }
  function oyun() {
    var s = Q[O.no], d = O.durum, i = d === "soru" ? sira() : O.bilen, ust = '<div class="ky-ust"><span>' + (O.uzatma ? "Eşitlik bozma" : "Soru " + (O.no + 1) + "/" + A.adet) + "</span><span>" + deger() + " puan</span></div>";
    if (goster) return '<div class="ky-sahne ky-' + RENK[i][0] + '">' + ust + '<div class="ky-soru bk-goster"><small>' + s.w.length + " harfli</small><p>" + esc(s.d) + "</p>" + kutular(true) + "</div>" + haber() + '<div class="ky-sonuc"><h2>Sıra: ' + esc(ad(i)) + "</h2></div>" + sure() + dugme("goster", "Sunucuya dön (cevap görünür)", "ky-basla") + "</div>";
    var orta;
    if (d === "soru") {
      var son = O.acik.length ? O.acik[O.acik.length - 1] : -1, hak = O.aldi.indexOf(i) < 0;
      orta = '<div class="ky-sonuc"><h2>Sıra: ' + esc(ad(i)) + "</h2></div>" + haber() + sure() +
        (son >= 0 ? '<div class="ky-soyle" aria-live="polite">Herkese söyle → ' + (son + 1) + ". harf: " + s.w[son] + "</div>" : "") +
        dugme("bildi", "Bildi +" + deger(), "ky-bildi") +
        '<div class="ky-iki">' + dugme("harf", "Harf aç<small>" + (!hak ? "hakkını kullandı" : harfVar() ? "rastgele, −" + BEDEL + " puan" : "açılacak harf kalmadı") + "</small>", "bk-harfac", harfVar() ? "" : " disabled") + dugme("pas", "Pas<small>ya da bilemedi</small>", "ky-bilemedi") + "</div>" +
        dugme("goster", "Kutuları yarışmacılara göster (cevap gizlenir)");
    } else orta = '<div class="ky-sonuc" aria-live="polite"><h2>' + (i < 0 ? "Kimse bilemedi" : esc(ad(i)) + " bildi! +" + deger()) + "</h2>" + (O.haber ? "<p>" + esc(O.haber) + "</p>" : "") + "<p>Cevap: <b>" + s.w + "</b></p></div>" + dugme("devam", O.no + 1 >= A.adet ? "Devam" : "Sıradaki soru", "ky-basla");
    return '<div class="ky-sahne ky-' + (i < 0 ? "ortak" : RENK[i][0]) + '">' + skor() + ust +
      '<div class="ky-soru"><small>Sesli oku: ' + s.w.length + " harfli</small><p>" + esc(s.d) + "</p><small>Cevabı yalnız sunucu görür, sarı harfler açıldı</small>" + kutular(false) + "</div>" + orta +
      (gecmis.length ? dugme("geri", "Yanlış bastım, geri al") : "") +
      '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Yarışmayı bitir") + "</div></div>";
  }
  function bitti() {
    var k = O.kazanan, tek = k && k.length === 1, b = !k || !k.length ? "Yarışma bitti" : A.n === 1 ? "Tebrikler " + esc(ad(0)) + "!" : tek ? "🏆 Kazanan: " + esc(ad(k[0])) + "!" : "Berabere!";
    return '<div class="ky-sahne ky-' + (tek ? RENK[k[0]][0] : "ortak") + '"><div class="ky-sonuc"><h2>' + b + "</h2>" + (tek ? "<p>" + O.puan[k[0]] + " puan topladı.</p>" : "") + "</div>" + skor() +
      (O.kayit.length ? '<div class="ky-liste">' + O.kayit.map(function (x) { return "<div><span>" + x.w + "</span><span>" + (x.i < 0 ? "Kimse bilemedi" : esc(ad(x.i)) + ": +" + x.p) + "</span></div>"; }).join("") + "</div>" : "") +
      dugme("basla", "Yeni sorularla oyna", "ky-basla") + dugme("ayar", "Ayarlara dön") + "</div>";
  }
  function ciz() { kutu.innerHTML = !O ? ayar() : O.durum === "bitti" ? bitti() : oyun(); }
  var IS = {
    basla: basla, harf: harf, bildi: bildi, pas: pas, devam: devam, geri: geri, sure: function () { O.isliyor = true; O.haber = ""; sayac(); cal("harf"); }, ayar: function () { O = null; },
    goster: function () { goster = !goster; }, ses: function () { A.ses = !A.ses; yaz("kk-bil-ayar", A); },
    bitir: function () { if (bitirSor) { O.kazanan = null; O.durum = "bitti"; } }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.sec, v = b.dataset.v;
    if (k) { A[k] = k === "sev" ? v : +v; ciz(); kutu.querySelector('[data-sec="' + k + '"][data-v="' + v + '"]').focus(); return; }
    if (Date.now() < kilit && /^(bildi|harf|pas)$/.test(b.dataset.is)) return;   // süre tam dolarken basılan düğme sıradakine yazılmasın
    var is = b.dataset.is; IS[is](b); bitirSor = is === "bitir" && O.durum !== "bitti"; ciz();
    if (/^(basla|devam|ayar)$/.test(is) && kutu.getBoundingClientRect().top < 0) kutu.scrollIntoView();
  });
  kutu.addEventListener("input", function (e) { var m = /^bk-ad(\d)$/.exec(e.target.id); if (m) adlar[+m[1]] = e.target.value; });
  ciz();
})();
