/* 🥧 Dilim Dilim: zar kategoriyi seçer, bilinen kategorinin dilimi alınır; altı dilimi tamamlayan sırası gelince matematik sorusuyla kazanır. Kurallar site CLAUDE.md'de. */
(function () {
  "use strict";
  var kutu = document.getElementById("dd");
  if (!kutu) return;
  // Zarın yüzü: 1 Coğrafya … 6 Spor ve Hobiler
  var KAT = [["cog", "Coğrafya", "🌍", "#2f7fd6", "#fff"], ["eglence", "Sinema ve Eğlence", "🎬", "#d6458f", "#fff"], ["tarih", "Tarih", "🏛", "#f2c230", "#2b1c00"], ["sanat", "Sanat ve Edebiyat", "🎨", "#7a4fc0", "#fff"], ["bilim", "Bilim ve Doğa", "🔬", "#2a8f55", "#fff"], ["spor", "Spor ve Hobiler", "⚽", "#e07a1f", "#2b1c00"]];
  var MAT = ["mat", "Matematik finali", "🧮", "#1d1f24", "#fff"];
  var RENK = [["mavi", "Mavi"], ["kirmizi", "Kırmızı"], ["sari", "Sarı"], ["mor", "Mor"]];
  function oku(k, d) { try { var v = JSON.parse(localStorage.getItem("kk-dilim-" + k)); return v == null ? d : v; } catch (e) { return d; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem("kk-dilim-" + k); else localStorage.setItem("kk-dilim-" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("olay/dilim/" + y, "Dilim Dilim"); }
  var A = Object.assign({ n: 2, bil: 2, sev: ["b", "b", "b", "b"], ses: true }, oku("ayar", {}));
  var adlar = ["", "", "", ""], O = null, kayitli = oku("oyun", null), gecmis = [], bitirSor = false, donuyor = false, ac = null, cikis, gurultu;

  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  // Telefon hoparlörü 400 Hz altını neredeyse hiç vermez: zar sesi tok gövde + parlak tıkırtı (hışırtı) ile kurulur.
  function sesAc() {
    // Telefon görüşmesi/uygulama değişince iPhone sesi "interrupted" bırakabilir: yenisi kurulur
    if (ac && (ac.state === "interrupted" || ac.state === "closed")) { try { ac.close(); } catch (e) {} ac = null; }
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      var sik = ac.createDynamicsCompressor(), son = ac.createGain(); son.gain.value = 0.8; sik.connect(son); son.connect(ac.destination);
      cikis = ac.createGain(); cikis.gain.value = 1.8; cikis.connect(sik);
      gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      for (var d = gurultu.getChannelData(0), i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ac.resume();
  }
  function tik(bas, guc, f) {
    var t = ac.currentTime + bas, s = ac.createBufferSource(), z = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = gurultu; z.type = "bandpass"; z.Q.value = 1.4; z.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    s.connect(z); z.connect(g); g.connect(cikis); s.start(t, Math.random() * 0.8); s.stop(t + 0.09);
    nota(f * 0.55, bas, 0.06, guc * 0.5, f * 0.35);
  }
  function nota(f, bas, sure, guc, f2) {
    var t = ac.currentTime + bas, o = ac.createOscillator(), g = ac.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g); g.connect(cikis); o.start(t); o.stop(t + sure + 0.02);
  }
  function dizi(d, ara, guc) { d.forEach(function (f, i) { nota(f, i * ara, 0.35, guc); }); }
  var SES = {
    // Zar: masada tıkırdar, sonunda tok düşer; her kategorinin kendi giriş ezgisi var
    zar: function () { tik(0, 1, 1700 + Math.random() * 1500); tik(0.04 + Math.random() * 0.02, 0.7, 2300 + Math.random() * 1500); },
    dustu: function () { tik(0, 1, 1300); nota(300, 0, 0.16, 0.8, 110); tik(0.11, 0.8, 1900); tik(0.19, 0.5, 2500); },
    kat: function (z) { var k = [[392, 523, 659], [523, 659, 587, 784], [330, 392, 494], [440, 554, 659, 554], [587, 740, 880, 1175], [523, 523, 784]][z - 1]; dizi(k, 0.1, 0.32); },
    basla: function () { dizi([392, 523, 659, 784, 1047], 0.1, 0.32); },
    cevap: function () { nota(440, 0, 0.12, 0.3, 660); nota(880, 0.11, 0.3, 0.32); },
    sira: function () { nota(660, 0, 0.12, 0.28, 440); nota(494, 0.13, 0.22, 0.3, 587); },
    dilim: function () { dizi([523, 659, 784, 1047], 0.09, 0.3); }, bildi: function () { dizi([659, 880], 0.1, 0.28); },
    yok: function () { nota(330, 0, 0.3, 0.3, 300); nota(262, 0.25, 0.5, 0.3, 230); },
    davul: function () { for (var i = 0; i < 16; i++) nota(i % 2 ? 150 : 170, i * 0.07, 0.1, 0.16 + i * 0.02, 70); nota(110, 1.15, 0.9, 0.6, 45); },
    kazandi: function () { dizi([523, 659, 784, 1047, 784, 1047, 1319], 0.13, 0.3); }
  };
  function cal(ad, x) { if (!A.ses) return; try { sesAc(); SES[ad](x); } catch (e) {} }

  function ad(i) { return O ? O.ad[i] : RENK[i][1]; }
  // Soru: o destede önce hiç çıkmamışlar; hepsi çıktıysa deste baştan karışır.
  function soruCek(kat) {
    var lv = O.sev[O.kim], k = kat[0] + "-" + lv, d = window.KK_DILIM[kat[0]][lv].split("\n"), c = oku("cikan-" + k, []);
    var bos = d.filter(function (s) { return c.indexOf(s.split("|")[0]) < 0; });
    if (!bos.length) { c = c.slice(-5); bos = d.filter(function (s) { return c.indexOf(s.split("|")[0]) < 0; }); }
    var s = bos[Math.floor(Math.random() * bos.length)].split("|"); c.push(s[0]); yaz("cikan-" + k, c);
    O.soru = s[0]; O.cevap = s[1];
  }
  function basla() {
    yaz("ayar", A); gecmis = []; bitirSor = false;
    O = { ad: adlar.slice(0, A.n).map(function (a, i) { return a.trim() || RENK[i][1]; }), sev: A.sev.slice(0, A.n), dilim: Array.from({ length: A.n }, function () { return [0, 0, 0, 0, 0, 0]; }), kim: Math.floor(Math.random() * A.n), durum: "zar", zar: 0, not: "", kazanan: null };
    if (A.n === 1) { O.ad.push("Bilgisayar"); O.sev.push(A.sev[0]); O.dilim.push([0, 0, 0, 0, 0, 0]); O.bil = A.bil; }
    cal("basla"); say("basla");
  }
  function tam(i) { return O.dilim[i].every(Boolean); }
  function sakla() { gecmis.push(JSON.stringify(O)); }
  function gecis() { O.kim = (O.kim + 1) % O.ad.length; O.durum = tam(O.kim) ? "final" : "zar"; }
  function geldi(z) { sakla(); O.zar = z; O.mat = false; soruCek(KAT[z - 1]); O.durum = "soru"; O.not = ""; }
  function finalAc() { cal("davul"); sakla(); O.mat = true; soruCek(MAT); O.durum = "soru"; O.not = ""; }
  function bildi() {
    sakla(); var i = O.kim, z = O.zar - 1;
    if (O.mat) { O.kazanan = i; O.durum = "bitti"; cal("kazandi"); say("bitti"); return; }
    if (O.dilim[i][z]) { O.not = "Bildi! Bu dilim zaten vardı, bir daha zar atar."; O.durum = "zar"; cal("bildi"); return; }
    O.dilim[i][z] = 1; cal("dilim");
    if (tam(i)) { O.not = ad(i) + " altı dilimi tamamladı! Sırası yeniden gelince matematik sorusunu bilirse kazanır."; gecis(); }
    else { O.not = KAT[z][1] + " dilimini aldı! Bir daha zar atar."; O.durum = "zar"; }
  }
  function bilemedi() { sakla(); O.not = ad(O.kim) + " bilemedi, sıra geçti."; cal("yok"); setTimeout(cal, 850, "sira"); gecis(); }
  // 🤖 Tek kişilik oyunda ikinci renk bilgisayardır: zarını atar, düşünür, seviyesine göre bilir; cevabı okuyup "Devam"a oyuncu basar
  var robotZ = 0;
  function robotMu() { return !!O && !!O.bil && O.kim === 1 && O.durum !== "bitti"; }
  function robot() {
    clearTimeout(robotZ); if (!robotMu() || O.durum === "cevap") return; var d = O.durum;
    robotZ = setTimeout(function () {
      if (!robotMu() || O.durum !== d || donuyor) return;
      if (d === "zar") { zarAt(); return; }
      if (d === "final") finalAc(); else { O.rb = Math.random() < [0, 0.4, 0.58, 0.78][O.bil]; cal("cevap"); sakla(); O.durum = "cevap"; }
      ciz();
    }, d === "soru" ? 3200 : 1500);
  }
  function zarAt() {
    if (donuyor) return; donuyor = true; var kez = 0, son = 1 + Math.floor(Math.random() * 6), sakin = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    (function don() {
      if (!O || O.durum !== "zar") { donuyor = false; return; }
      var bit = ++kez >= 11, z = bit ? son : 1 + Math.floor(Math.random() * 6), e = document.getElementById("dd-zar");
      if (e && (bit || !sakin)) { e.innerHTML = zarCiz(z); e.style.transform = bit ? "none" : "rotate(" + (kez % 2 ? 14 : -14) + "deg)"; } cal(bit ? "dustu" : "zar");
      if (!bit) return setTimeout(don, 60 + kez * 9);
      setTimeout(function () { donuyor = false; if (O && O.durum === "zar") { geldi(son); cal("kat", son); ciz(); } }, 700);
    })();
  }

  var NOKTA = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  function zarCiz(z) {
    return '<svg viewBox="0 0 100 100" role="img" aria-label="Zar: ' + (z || "atılmadı") + '"><rect x="4" y="4" width="92" height="92" rx="20" fill="' + (z ? KAT[z - 1][3] : "#fff") + '" stroke="#fff" stroke-width="5"/>' +
      (z ? NOKTA[z - 1].map(function (n) { return '<circle cx="' + (27 + 23 * (n % 3)) + '" cy="' + (27 + 23 * Math.floor(n / 3)) + '" r="8.5" fill="' + KAT[z - 1][4] + '"/>'; }).join("") : '<text x="50" y="68" text-anchor="middle" font-size="52" font-weight="700" fill="#1d1f24">?</text>') + "</svg>";
  }
  function pasta(d) {
    var s = "";
    for (var i = 0; i < 6; i++) {
      var a = Math.PI * (i / 3 - 0.5), b = a + Math.PI / 3, f = function (x) { return (50 + 45 * Math.cos(x)).toFixed(1) + " " + (50 + 45 * Math.sin(x)).toFixed(1); };
      s += '<path d="M50 50 L' + f(a) + " A45 45 0 0 1 " + f(b) + ' Z" fill="' + (d[i] ? KAT[i][3] : "rgba(255,255,255,.13)") + '" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    return '<svg class="dd-pasta" viewBox="0 0 100 100" role="img" aria-label="' + d.reduce(function (t, x) { return t + x; }, 0) + ' dilim">' + s + "</svg>";
  }
  function dugme(is, y, s, ek) { return '<button type="button" class="' + (s || "ky-az") + '" data-is="' + is + '"' + (ek || "") + ">" + y + "</button>"; }
  function sec(k, d, v) { return '<div class="ky-sec">' + d.map(function (x) { return '<button type="button" data-sec="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(v) === String(x[0])) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function ayar() {
    var s = "";
    for (var i = 0; i < A.n; i++) s += '<div class="dd-takim ky-' + RENK[i][0] + '"><input id="dd-ad' + i + '" maxlength="16" autocomplete="off" aria-label="' + RENK[i][1] + ' rengin adı" placeholder="' + RENK[i][1] + '" value="' + esc(adlar[i]) + '">' + sec("sev" + i, [["a", "Çocuk"], ["b", "Büyük"]], A.sev[i]) + "</div>";
    return '<div class="ky-ayar">' + (kayitli ? dugme("surdur", "Yarım kalan oyuna devam et", "ky-basla") : "") + "<div><h2>Kaç renk yarışacak?</h2>" + sec("n", [[1, "🤖 1"], [2, "2"], [3, "3"], [4, "4"]], A.n) + "</div>" + (A.n === 1 ? "<div><h2>Bilgisayar nasıl oynasın?</h2>" + sec("bil", [[1, "Kolay"], [2, "Orta"], [3, "Zor"]], A.bil) + "</div>" : "") +
      '<div><h2>Adlar ve soru seviyesi</h2><p class="dd-aciklama">Her renk tek kişi ya da 2–3 kişilik ekip olabilir. Seviye her renge ayrı seçilir: çocuğa çocuk sorusu, büyüğe büyük sorusu gelir.</p>' + s + "</div>" +
      dugme("basla", "Oyunu başlat", "ky-basla") + dugme("dene", "🔊 Sesi dene") + '<div class="dd-kat">' + KAT.map(function (k, i) { return '<span style="background:' + k[3] + ";color:" + k[4] + '"><b>' + (i + 1) + "</b> " + k[2] + " " + k[1] + "</span>"; }).join("") + "</div>" +
      '<ul class="ky-kural"><li>Ekran masanın ortasında durur, sunucu gerekmez.</li><li>Sırası gelen zar atar. Ekrandaki zara dokunun ya da gerçek zar atıp gelen sayıya basın. Zar kategoriyi seçer.</li>' +
      "<li>Cevabını önce yüksek sesle söyle, sonra “Cevabı göster”e bas. Doğruysa “Bildi”, değilse “Bilemedi”.</li><li>Bilen o rengin dilimini alır ve bir daha zar atar. Dilim zaten varsa yalnız zar hakkı kazanır.</li>" +
      "<li>Bilemeyenin sırası geçer.</li><li>Altı dilimi tamamlayan, sırası yeniden geldiğinde bir matematik sorusu alır. Bilirse kazanır, bilemezse sonraki sırasını bekler.</li></ul></div>";
  }
  function skor() {
    return '<div class="ky-skor dd-skor dd-n' + O.ad.length + '">' + O.ad.map(function (a, i) { return '<div class="ky-' + RENK[i][0] + (O.durum !== "bitti" && i === O.kim ? " sira" : "") + '">' + pasta(O.dilim[i]) + "<span>" + esc(a) + "</span></div>"; }).join("") + "</div>";
  }
  function oyun() {
    var d = O.durum, i = O.kim, k = O.mat ? MAT : KAT[O.zar - 1], ic = O.not && (d === "zar" || d === "final") ? '<div class="ky-soyle" aria-live="polite">' + esc(O.not) + "</div>" : "";
    if (robotMu() && d !== "cevap") ic += d === "soru" ? "" : '<div class="ky-sonuc"><h2>' + (d === "zar" ? "🤖 Bilgisayar zar atıyor" : "🤖 Bilgisayar finalde!") + '</h2></div><div class="dd-zar"><span id="dd-zar">' + (d === "zar" ? zarCiz(0) : "") + "</span></div>";
    else if (d === "zar") ic += '<div class="ky-sonuc"><h2>Sıra: ' + esc(ad(i)) + '</h2></div><button type="button" class="dd-zar" data-is="zarAt" aria-label="Zar at"><span id="dd-zar">' + zarCiz(0) + "</span><b>Zar at</b></button>" +
      '<div class="dd-elle"><p>Gerçek zar attıysan gelen sayıya bas:</p><div>' + KAT.map(function (x, j) { return '<button type="button" data-is="elle" data-z="' + (j + 1) + '" aria-label="' + (j + 1) + ": " + x[1] + '" style="background:' + x[3] + ";color:" + x[4] + '">' + (j + 1) + "</button>"; }).join("") + "</div></div>";
    else if (d === "final") ic += '<div class="ky-sonuc"><h2>🧮 ' + esc(ad(i)) + " finalde!</h2><p>Altı dilim tamam. Matematik sorusunu bilirse kazanır.</p></div>" + dugme("finalAc", "Matematik sorusunu aç", "ky-basla");
    if (d === "soru" || d === "cevap") ic += '<div class="ky-soru dd-soru"><small style="background:' + k[3] + ";color:" + k[4] + '">' + k[2] + " " + k[1] + (O.mat ? "" : " · zar " + O.zar) + "</small><p>" + esc(O.soru) + "</p>" + (d === "cevap" ? '<div class="dd-cevap" aria-live="polite"><small>Cevap</small><b>' + esc(O.cevap) + "</b></div>" : "") + "</div>" +
      (robotMu() ? '<div class="ky-sonuc" aria-live="polite"><h2>' + (d === "soru" ? "🤖 Bilgisayar düşünüyor…" : O.rb ? "🤖 Bilgisayar bildi!" : "🤖 Bilgisayar bilemedi") + "</h2></div>" + (d === "cevap" ? dugme(O.rb ? "bildi" : "bilemedi", "Devam", "ky-basla") : "") :
        d === "soru" ? '<div class="ky-sonuc"><p><b>' + esc(ad(i)) + "</b>, önce cevabını söyle!</p></div>" + dugme("cevap", "Cevabı göster", "ky-basla") :
        '<div class="ky-iki">' + dugme("bilemedi", "Bilemedi", "ky-bilemedi") + dugme("bildi", "Bildi", "ky-bildi") + "</div>");
    return '<div class="ky-sahne ky-' + RENK[i][0] + '">' + skor() + ic + (gecmis.length ? dugme("geri", "Yanlış bastım, geri al") : "") + '<div class="ky-iki">' + dugme("ses", A.ses ? "Sesi kapat" : "Sesi aç") + dugme("bitir", bitirSor ? "Emin misin? Bitir" : "Oyunu bitir") + "</div></div>";
  }
  function bitti() {
    return '<div class="ky-sahne ky-' + RENK[O.kazanan][0] + '"><div class="ky-sonuc"><h2>🏆 Kazanan: ' + esc(ad(O.kazanan)) + "!</h2><p>Altı dilimi topladı, matematik sorusunu da bildi. Tebrikler!</p></div>" + skor() + dugme("basla", "Yeniden oyna", "ky-basla") + dugme("geri", "Yanlış bastım, geri al") + dugme("ayar", "Ayarlara dön") + "</div>";
  }
  function ciz() { kutu.innerHTML = !O ? ayar() : O.durum === "bitti" ? bitti() : oyun(); yaz("oyun", O && O.durum !== "bitti" ? O : kayitli && !O ? kayitli : null); robot(); }
  var IS = {
    basla: function () { kayitli = null; basla(); }, surdur: function () { O = kayitli; kayitli = null; gecmis = []; }, zarAt: zarAt, elle: function (b) { if (!donuyor) { geldi(+b.dataset.z); cal("kat", +b.dataset.z); } },
    finalAc: finalAc, cevap: function () { cal("cevap"); sakla(); O.durum = "cevap"; }, bildi: bildi, bilemedi: bilemedi, geri: function () { if (!donuyor) do O = JSON.parse(gecmis.pop()); while (robotMu() && gecmis.length); },
    dene: function () { A.ses = true; yaz("ayar", A); for (var i = 0; i < 10; i++) setTimeout(cal, i * 110, "zar"); setTimeout(cal, 1150, "dustu"); setTimeout(cal, 1700, "dilim"); },
    ses: function () { A.ses = !A.ses; yaz("ayar", A); }, ayar: function () { O = null; }, bitir: function () { if (bitirSor) O = null; }
  };
  kutu.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.dataset.sec, v = b.dataset.v;
    if (k) { if (k === "n" || k === "bil") A[k] = +v; else A.sev[+k.slice(3)] = v; ciz(); kutu.querySelector('[data-sec="' + k + '"][data-v="' + v + '"]').focus(); return; }
    var is = b.dataset.is; if (donuyor && is !== "ses") return;
    IS[is](b); bitirSor = is === "bitir" && !!O; if (is === "zarAt" || is === "dene") return;
    ciz(); if (/^(basla|ayar|surdur|bitir)$/.test(is) && kutu.getBoundingClientRect().top < 0) kutu.scrollIntoView();
  });
  kutu.addEventListener("input", function (e) { var m = /^dd-ad(\d)$/.exec(e.target.id); if (m) adlar[+m[1]] = e.target.value; });
  ciz();
})();
