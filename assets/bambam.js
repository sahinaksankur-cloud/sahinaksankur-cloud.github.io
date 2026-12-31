/* 💣 Bam Bam: konuya uygun kelimeler sırayla söylenir; bomba 15–120 saniye arasında belirsiz bir anda patlar. Kurallar site CLAUDE.md'de. */
(function () {
  "use strict";
  var kutu = document.getElementById("bb");
  if (!kutu) return;
  var EN_AZ = 15, EN_COK = 120, EL_SN = 10, sonKalp = 0;
  // Seviye: renk sınıfı, ad, açıklama
  var SEV = { a: ["sari", "Kolay", "küçükler de oynar"], b: ["mavi", "Orta", "bütün aile"], c: ["mor", "Zor", "kelime ustaları"], d: ["kirmizi", "Yılbaşı", "kış ve kutlama"] };
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-bambam-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { localStorage.setItem("kk-bambam-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/bambam/" + y, "Bam Bam"); }
  function ara(a, b) { return a + Math.random() * (b - a); }
  var A = Object.assign({ n: 4, sev: "a", can: 3, ceza: 1, ses: true }, oku("ayar", {}));
  var adlar = Array(10).fill(""), O = null, bitirSor = false, ac = null, cikis = null, gurultu = null, zaman = null, kilit = null;

  // Sesler dosyasız, Web Audio ile üretilir.
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  function sesAc() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      var sik = ac.createDynamicsCompressor(), son = ac.createGain(); son.gain.value = 0.76; sik.connect(son); son.connect(ac.destination); cikis = ac.createGain(); cikis.gain.value = 1.3; cikis.connect(sik);
      gurultu = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      for (var d = gurultu.getChannelData(0), i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ac.resume();
  }
  function zarf(g, t, guc, sure) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + sure); }
  function ton(f, f2, t, sure, guc, tip) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = tip; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    zarf(g, t, guc, sure); o.connect(g); g.connect(cikis); o.start(t); o.stop(t + sure + 0.02);
  }
  function hisir(t, sure, guc, tip, f, f2) {
    var s = ac.createBufferSource(), g = ac.createGain(), z = ac.createBiquadFilter();
    s.buffer = gurultu; s.loop = true; z.type = tip; z.frequency.setValueAtTime(f, t); z.frequency.exponentialRampToValueAtTime(f2, t + sure);
    zarf(g, t, guc, sure); s.connect(z); z.connect(g); g.connect(cikis); s.start(t); s.stop(t + sure + 0.02);
  }
  var SES = {
    // Tok saat vuruşu: tahta gövde + tık; hız arttıkça altına kalp atışı girer
    tik: function (t, tak, hiz) {
      var g = 0.55 + 0.35 * hiz;
      ton(tak ? 640 : 900, tak ? 380 : 540, t, 0.12, g, "triangle"); ton(tak ? 1500 : 2100, tak ? 900 : 1300, t, 0.05, g * 0.35, "square");
      hisir(t, 0.045, g, "bandpass", tak ? 2000 : 3200, 1500); ton(210, 95, t, 0.11, g * 0.8, "sine");
      if (hiz > 0.4 && t - sonKalp > 0.55 - 0.2 * hiz) { sonKalp = t; ton(92, 44, t, 0.2, 0.9 * hiz, "sine"); ton(80, 40, t + 0.16, 0.2, 0.6 * hiz, "sine"); }
    },
    bom: function (t) { hisir(t, 3.4, 1, "lowpass", 6000, 45); hisir(t + 0.35, 2.6, 0.5, "lowpass", 900, 40); hisir(t, 0.16, 0.9, "highpass", 1200, 600); ton(150, 28, t, 1.3, 1, "sine"); ton(70, 24, t + 0.04, 1.7, 0.8, "triangle"); },
    gec: function (t) { ton(520, 900, t, 0.13, 0.4, "triangle"); },
    doldu: function (t) { ton(300, 300, t, 0.16, 0.45, "square"); ton(210, 200, t + 0.18, 0.3, 0.45, "square"); },
    kazandi: function (t) { [523, 659, 784, 1047].forEach(function (f, i) { ton(f, f, t + i * 0.12, 0.35, 0.3, "triangle"); }); }
  };
  function cal(ad, a, b) { if (!A.ses) return; try { sesAc(); SES[ad](ac.currentTime, a, b); } catch (e) {} }
  function sesDene() { if (!A.ses) return; try { sesAc(); for (var i = 0; i < 6; i++) SES.tik(ac.currentTime + 0.05 + i * 0.3, i % 2, i / 6); SES.bom(ac.currentTime + 1.95); } catch (e) {} }

  // Tur boyunca ekran kararmasın.
  function uyanik(ac) {
    try {
      if (ac && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (k) { if (O && O.durum === "oyna" && !kilit) kilit = k; else k.release(); }, function () {});
      else if (!ac && kilit) { kilit.release(); kilit = null; }
    } catch (e) {}
  }

  // Tıklama planı: [saniye, iki tık arası]. Sakin → hızlan → birden yavaşla → … → hızlan → BOM.
  // Yalancı hızlanmalar sondakiyle aynı başlar; plan ekranda hiçbir yerde gösterilmez.
  function planla(T) {
    var son = 3.5, tirman = ara(4, 6), R = T - son - tirman, n = R < 12 ? 0 : Math.max(1, Math.round(R / ara(15, 24)));
    var d = [ara(3, 6)], i, top;
    for (i = 0; i < n; i++) d.push(ara(4, 8), ara(1.2, 3), ara(3, 8));
    top = d.reduce(function (a, b) { return a + b; }, 0); d = d.map(function (x) { return x * R / top; });
    var t = 0, yavas = ara(0.75, 0.95), p = [[0, yavas]];
    function ekle(sure, v) { t += sure; p.push([t, v]); }
    ekle(d[0], yavas * 0.95);
    for (i = 0; i < n; i++) {
      ekle(d[3 * i + 1], 0.25); ekle(d[3 * i + 2], ara(0.11, 0.2));
      yavas = ara(0.6, 0.95); ekle(Math.min(0.4, d[3 * i + 3] / 2), yavas); ekle(d[3 * i + 3] - Math.min(0.4, d[3 * i + 3] / 2), yavas);
    }
    ekle(tirman, 0.25); ekle(son, 0.075);
    return p;
  }
  function aralik(p, t) {
    for (var i = 1; i < p.length; i++) if (t <= p[i][0]) { var a = p[i - 1], b = p[i], k = (t - a[0]) / (b[0] - a[0] || 1); return a[1] * Math.pow(b[1] / a[1], k); }
    return p[p.length - 1][1];
  }

  function ad(i) { return adlar[i].trim() || (i + 1) + ". oyuncu"; }
  function karistir(d) { for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; } return d; }
  // Deste: önce hiç çıkmamış konular, sonra en eski çıkanlar.
  function deste() { var c = oku("cikan-" + A.sev, []); return karistir(window.KK_BAMBAM[A.sev].split("\n")).sort(function (x, y) { return c.indexOf(x) - c.indexOf(y); }); }
  function konuAc() {
    if (!O.deste.length) O.deste = deste();
    O.konu = O.deste.shift();
    var c = oku("cikan-" + A.sev, []).filter(function (k) { return k !== O.konu; }); c.push(O.konu); yaz("cikan-" + A.sev, c);
  }
  function kalanlar() { return O.can.map(function (_, i) { return i; }).filter(function (i) { return O.can[i] > 0; }); }
  function basla() {
    yaz("ayar", A);
    O = { can: Array(A.n).fill(A.can), ilk: Math.floor(Math.random() * A.n), tur: 1, deste: deste(), cezalar: [], geri: null, sonuc: null };
    hazir(); say("basla-" + A.sev);
  }
  function hazir() { O.durum = "hazir"; bitirSor = false; konuAc(); }
  function atesle() {
    O.sure = ara(EN_AZ, EN_COK); O.plan = planla(O.sure); O.gecen = 0; O.sayac = 0; O.geri = null; O.durum = "oyna";
    O.kimde = O.ilk; O.el = 0; O.haber = ""; uyanik(true); zaman = setTimeout(tikla, 350);
  }
  // Bomba elden ele: kelimeyi söyleyen geçirir; 10 saniyede söyleyemezse konu değişir, bomba yandakine geçer (kullanıcı, 27.12.2026)
  function ver(haber) {
    do O.kimde = (O.kimde + 1) % A.n; while (!O.can[O.kimde]);
    O.el = 0; O.haber = haber || ""; O.verildi = Date.now(); ciz();
    var b = document.getElementById("bb-bomba"); if (b) b.style.setProperty("--hiz", O.hiz || 0);
  }
  function gec() { if (Date.now() - (O.verildi || 0) > 350) { cal("gec"); ver(); } }
  var onceki = Date.now();
  setInterval(function () {
    var s = Date.now(), dt = Math.min(500, s - onceki); onceki = s;
    if (!O || O.durum !== "oyna") return;
    O.el += dt;
    if (O.el >= EL_SN * 1000) { var k = ad(O.kimde); cal("doldu"); konuAc(); ver("⏰ " + k + " bulamadı, yeni konu!"); return; }
    var c = document.getElementById("bb-el"); if (c) { c.style.width = 100 - O.el / EL_SN / 10 + "%"; c.classList.toggle("az", O.el > EL_SN * 700); }
  }, 100);
  function tikla() {
    var kalan = O.sure - O.gecen;
    if (kalan <= 0.03) { patla(); return; }
    var v = aralik(O.plan, O.gecen), hiz = Math.min(1, Math.max(0, (0.9 - v) / 0.8)), b = document.getElementById("bb-bomba");
    O.hiz = hiz.toFixed(2); cal("tik", O.sayac++ % 2, hiz);
    if (b) {
      b.style.setProperty("--hiz", hiz.toFixed(2));
      if (b.animate && !sakin()) {
        var x = (O.sayac % 2 ? 1 : -1) * (1 + 7 * hiz);
        b.animate([{ transform: "scale(" + (1.04 + 0.07 * hiz) + ") rotate(" + x + "deg)" }, { transform: "none" }], { duration: Math.min(260, v * 900), easing: "ease-out" });
      }
    }
    v = Math.min(v, kalan); O.gecen += v; zaman = setTimeout(tikla, v * 1000);
  }
  function sakin() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function patla() {
    O.durum = "bom"; O.patladi = Date.now(); uyanik(false); cal("bom");
    try { if (navigator.vibrate) navigator.vibrate([500, 80, 250]); } catch (e) {}
    ciz(); kutu.scrollIntoView();
    if (kutu.animate && !sakin()) kutu.animate([0, 14, -14, 11, -11, 7, -7, 3, 0].map(function (x, i) { return { transform: "translate(" + x + "px," + (i % 2 ? 6 : -6) * (x ? 1 : 0) + "px)" }; }), { duration: 650 });
  }
  function dur() { if (O && O.durum === "oyna") { clearTimeout(zaman); uyanik(false); O.durum = "dur"; } }
  function surdur() { O.durum = "oyna"; uyanik(true); zaman = setTimeout(tikla, 500); }
  function yandi(b) {
    var i = +b.dataset.i;
    O.geri = { can: O.can.slice(), ilk: O.ilk, tur: O.tur, kim: i };
    O.can[i]--; O.tur++;
    if (A.ceza) { O.kim = i; O.durum = "ceza"; cezaAc(); } else sonraki();
  }
  function cezaAc() { if (!O.cezalar.length) O.cezalar = karistir(window.KK_CEZA.split("\n")); O.cezasi = O.cezalar.pop(); }
  function sonraki() {
    var k = kalanlar(), i = O.geri.kim;
    if (k.length === 1) { O.sonuc = k[0]; O.durum = "bitti"; cal("kazandi"); say("bitti-" + A.sev); return; }
    O.ilk = i; while (!O.can[O.ilk]) O.ilk = (O.ilk + 1) % A.n;
    hazir();
  }
  function geriAl() { var g = O.geri; O.can = g.can; O.ilk = g.ilk; O.tur = g.tur; O.sonuc = null; O.geri = null; O.durum = "bom"; }

  var CIZIM = '<svg id="bb-bomba" class="bb-bomba" viewBox="0 0 200 210" aria-hidden="true"><path d="M128 62 C138 34 160 48 168 26" fill="none" stroke="#b98a4a" stroke-width="7" stroke-linecap="round"/>' +
    '<g class="bb-kivilcim"><path d="M168 2 L173 17 L188 12 L179 25 L192 34 L176 35 L175 50 L166 37 L152 44 L158 29 L146 20 L161 18 Z" fill="#ffb21c"/><circle cx="168" cy="26" r="7" fill="#fff6c9"/></g>' +
    '<rect x="104" y="54" width="42" height="26" rx="6" transform="rotate(24 125 67)" fill="#3a4152"/><circle cx="92" cy="128" r="70" fill="#232936"/><circle class="bb-kor" cx="92" cy="128" r="70" fill="#e0252f"/>' +
    '<path d="M48 108 A50 50 0 0 1 82 78" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="10" stroke-linecap="round"/></svg>';
  // Dokunmatikte telefonun kendisi bombadır, elden ele geçer; bilgisayarda ekran ortada durur (27.12.2026 kullanıcı)
  var ELDEN = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  var ELDEN_YAZI = '<p class="bb-elden"><span aria-hidden="true">💣</span><span><b>Telefonu elden ele dolaştırın!</b>Telefon bombadır. Kimin elinde patlarsa o yanar.</span></p>';
  function sec(k, d) { return '<div class="ky-sec bb-sec">' + d.map(function (x) { return '<button type="button" data-sec="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(A[k]) === String(x[0])) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function ayar() {
    var s = "";
    for (var i = 0; i < A.n; i++) s += '<input id="bb-ad' + i + '" maxlength="14" autocomplete="off" aria-label="' + (i + 1) + '. oyuncunun adı" placeholder="' + (i + 1) + '. oyuncu" value="' + esc(adlar[i]) + '">';
    return '<div class="ky-ayar">' + ELDEN_YAZI + '<div><h2>Kaç kişisiniz?</h2>' + sec("n", [2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return [n, n]; })) + "</div>" +
      '<div><h2>Adlar, oturma sırasıyla (istersen)</h2><div class="ky-ad">' + s + "</div></div>" +
      '<div><h2>Konular</h2><div class="yk-seviye">' + Object.keys(SEV).map(function (y) { var s = SEV[y]; return '<button type="button" class="ky-' + s[0] + '" data-sec="sev" data-v="' + y + '" aria-pressed="' + (A.sev === y) + '">' + s[1] + "<small>" + s[2] + "</small></button>"; }).join("") + "</div></div>" +
      "<div><h2>Herkesin kaç canı olsun?</h2>" + sec("can", [[1, "1"], [2, "2"], [3, "3"]]) + "</div>" +
      "<div><h2>Yanan ceza yapsın mı?</h2>" + sec("ceza", [[1, "Ceza olsun"], [0, "Ceza olmasın"]]) + "</div>" +
      '<button type="button" data-is="dene">🔊 Sesi dene</button>' +
      '<button type="button" class="ky-basla" data-is="basla">Oyunu başlat</button>' +
      '<ul class="ky-kural"><li><b>💣 Telefonu elden ele dolaştırın!</b> Kelimeni söyle, düğmeye bas, telefonu hemen yanındakine ver. Patladığında kimin elindeyse o yanar.</li><li>Bilgisayarda oynuyorsanız ekran ortada durur, bomba ekranda isimden isme geçer.</li><li>Telefonun sesini açın, sessizdeyse çıkarın.</li>' +
      "<li>Konu gelince bombayı ateşleyin. Sırayla herkes konuya uyan bir kelime söyler.</li>" +
      "<li>Kelimeyi söyleyince büyük sarı düğmeye (bilgisayarda boşluk tuşuna) basın, bomba yandakine geçer.</li><li>Herkesin " + EL_SN + " saniyesi var. Söyleyemezse konu kendiliğinden değişir, bomba yandakine geçer.</li><li>Söylenmiş kelime bir daha söylenmez. Kelimen kabul edilmezse sıra sende kalır, yenisini bul!</li>" +
      "<li>Bomba ne zaman patlar belli değil: hızlanır, yavaşlar, kandırır.</li>" +
      "<li>Patladığında sıra kimdeyse bir can kaybeder. Canı biten elenir, sona kalan kazanır.</li><li>Ceza açıksa yanan, ekrana gelen komik cezayı yapar. İstemezse başka ceza seçer.</li>" +
      "<li>Kelimenin uyup uymadığına masadakiler karar verir.</li></ul></div>";
  }
  function skor() {
    return '<div class="ky-skor bb-skor">' + O.can.map(function (c, i) {
      return '<div class="' + (O.durum === "hazir" && i === O.ilk ? "sira" : c ? "" : "bekler") + '"><span>' + esc(ad(i)) + '</span><b aria-label="' + c + ' can">' + (c ? "❤️".repeat(c) : "💀") + "</b></div>";
    }).join("") + "</div>";
  }
  function konu(m) { m = m || O.konu; var i = m.indexOf(" "); return '<div class="bb-konu"><span aria-hidden="true">' + m.slice(0, i) + "</span><h2>" + esc(m.slice(i + 1)) + "</h2></div>"; }
  function dugme(is, y, s) { return '<button type="button" class="' + (s || "ky-az") + '" data-is="' + is + '">' + y + "</button>"; }
  function alt() { return '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Oyunu bitir") + "</div>"; }
  function oyun() {
    var d = O.durum, ic;
    if (d === "hazir") ic = skor() + '<div class="ky-ust"><span>Tur ' + O.tur + "</span><span>" + SEV[A.sev][1] + "</span></div>" + konu() +
      '<div class="ky-sonuc"><p>İlk kelimeyi <b>' + esc(ad(O.ilk)) + "</b> söyler" + (ELDEN ? ", telefonu eline alsın" : "") + ".</p></div>" + (ELDEN ? ELDEN_YAZI : "") + dugme("atesle", "💣 Bombayı ateşle", "ky-basla") + dugme("baska", "Başka konu gelsin") + (O.geri ? dugme("geri", "Geri al: " + esc(ad(O.geri.kim)) + " yanmamıştı") : "") + alt();
    else if (d === "oyna") ic = '<p class="bb-haber" aria-live="polite">' + esc(O.haber || (ELDEN ? "Kelimeni söyle, düğmeye bas, telefonu ver!" : "Bir kelime söyle, bombayı ver!")) + "</p>" + konu() + '<div class="bb-kimde"><span>Bomba kimde?</span><b>' + esc(ad(O.kimde)) + '</b><div class="bb-sure"><i id="bb-el" style="width:' + (100 - O.el / EL_SN / 10) + '%"></i></div></div>' + CIZIM + dugme("gec", ELDEN ? "✅ Söyledim, al bombayı!" : "✅ Söyledi, sıradaki!", "ky-basla") + dugme("dur", "Durdur", "bb-sade");
    else if (d === "dur") ic = konu() + '<div class="ky-sonuc"><h2>Bomba durdu</h2><p>Kaldığı yerden tıklamaya devam edecek.</p></div>' + dugme("surdur", "Devam et", "ky-basla") + dugme("bos", "Bu turu bırak, yeni konu") + alt();
    else if (d === "ceza") ic = '<div class="ky-sonuc"><h2>' + esc(ad(O.kim)) + (O.can[O.kim] ? " yandı!" : " elendi!") + "</h2><p>" + (O.can[O.kim] ? "Kalan can: " + "❤️".repeat(O.can[O.kim]) : "Son bir ceza da var:") + "</p></div>" + konu(O.cezasi) + dugme("sonraki", "Ceza tamam, devam", "ky-basla") + dugme("cezaAc", "Başka ceza gelsin") + dugme("geri", "Geri al: bu kişi yanmamıştı");
    else ic = '<div class="ky-sonuc bb-bom" aria-live="assertive"><div aria-hidden="true">💥</div><h2>BOMMM!</h2><p>Bomba ' + Math.round(O.sure) + ' saniye dayandı.</p><p><b>' + esc(ad(O.kimde)) + "</b> yandı!</p></div>" + '<button type="button" class="ky-basla" data-is="yandi" data-i="' + O.kimde + '">' + esc(ad(O.kimde)) + " yandı, devam</button>" + '<div class="ky-kapan bb-kim"><b>Yanlış mı oldu? Kimdeydi?</b>' +
      kalanlar().filter(function (i) { return i !== O.kimde; }).map(function (i) { return '<button type="button" data-is="yandi" data-i="' + i + '">' + esc(ad(i)) + "<small>" + "❤️".repeat(O.can[i]) + "</small></button>"; }).join("") + "</div>" + dugme("bos", "Kimse yanmasın, yeni tur");
    return '<div class="ky-sahne ky-ortak bb-sahne bb-' + d + '">' + ic + "</div>";
  }
  function sonuc() {
    var s = O.sonuc;
    return '<div class="ky-sahne ky-ortak bb-sahne"><div class="ky-sonuc"><h2>' + (s == null ? "Oyun yarıda bitti" : "🏆 Kazanan: " + esc(ad(s)) + "!") + "</h2>" + (s == null ? "" : "<p>Bombadan sağ çıkan son kişi. Tebrikler!</p>") + "</div>" + skor() +
      dugme("basla", "Yeniden oyna", "ky-basla") + (O.geri && s != null ? dugme("geri", "Geri al: " + esc(ad(O.geri.kim)) + " yanmamıştı") : "") + dugme("ayar", "Ayarlara dön") + "</div>";
  }
  function ciz() { kutu.innerHTML = !O ? ayar() : O.durum === "bitti" ? sonuc() : oyun(); }
  var IS = {
    basla: basla, atesle: atesle, baska: konuAc, dur: dur, surdur: surdur, gec: gec, yandi: yandi, sonraki: sonraki, cezaAc: cezaAc, geri: geriAl, bos: hazir, ayar: function () { O = null; },
    dene: function () { A.ses = true; sesDene(); }, ses: function () { A.ses = !A.ses; yaz("ayar", A); },
    bitir: function () { if (bitirSor) { O.sonuc = null; O.geri = null; O.durum = "bitti"; } else bitirSor = true; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.sec, v = b.dataset.v;
    if (k) { A[k] = k === "sev" ? v : +v; ciz(); kutu.querySelector('[data-sec="' + k + '"][data-v="' + v + '"]').focus(); return; }
    var is = b.dataset.is;
    if (O && O.durum === "bom" && Date.now() - O.patladi < 700) return;   // patlama anındaki dokunuş ad seçmesin
    if (is === "atesle" || is === "surdur") try { if (A.ses) sesAc(); } catch (h) {}
    IS[is](b); if (is === "dene") return;
    ciz(); if (!/^(ses|bitir|baska|cezaAc|gec)$/.test(is)) kutu.scrollIntoView();
  });
  kutu.addEventListener("input", function (e) { var m = /^bb-ad(\d)$/.exec(e.target.id); if (m) adlar[+m[1]] = e.target.value; });
  // Bilgisayarda boşluk tuşu da bombayı yandakine geçirir
  document.addEventListener("keydown", function (e) {
    if (e.key !== " " || e.repeat || window.KK_KART || !O || O.durum !== "oyna" || /^(BUTTON|INPUT|A)$/.test(e.target.tagName)) return;
    e.preventDefault(); gec();
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden && O && O.durum === "oyna") { dur(); ciz(); } });
  window.addEventListener("kk-kart", function () { if (O && O.durum === "oyna") { dur(); ciz(); } });
  ciz();
})();
