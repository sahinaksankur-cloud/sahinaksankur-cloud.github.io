// 🎧 İngilizce Dilbilgisi · Sesli Çalışma (14.12.2026, kullanıcı: kitaptaki kelimeleri dinle ve söyle, alıştırmaları sesle çöz).
// Kitabın kendisi sitede YOK (yalnız iCloud); bu sayfa kitaptaki bağlantı ve QR kodlarıyla açılır, menüde ve aramada yok.
// Adres: dilbilgisi.html#u1-kelime · #u1-alistirma · #u1-1.3 (o alıştırmadan başlar).
// Veri data/dilbilgisi/uNN.js (window.KK_DB[n]; gizli depoda kitaplar/dilbilgisi/calisma/siteye.py üretir).
// Konuşma assets/konus.js (KK_KONUS). Kayıt cihazda: kk-dilbilgisi-v1 = { "1": { k: { kelime: 1|0 }, a: { "1.1-0": 1|0 } } }.
(function () {
  "use strict";
  var UNITELER = [[1, "Kişi zamirleri"], [2, "am / is / are: olumlu"], [3, "am / is / are: olumsuz, soru, kısa cevap"],
    [4, "a / an ve tekil isimler"], [5, "my, your, his, her …"], [6, "this / that"], [7, "what, where, who ile sorular"]];
  var KELIMESIZ = { 3: 1 };
  var K = window.KK_KONUS || {}, MIK = !!K.var;
  var kutu = document.getElementById("dbc");
  if (!kutu) return;
  // Kart başka pencereye (📌 kitabın üstünde) taşınabildiği için öğeler kutunun içinde aranır
  function $(id) { return kutu.querySelector("#" + id); }
  var surum = (function () { var s = document.querySelector('script[src*="dilbilgisi.js"]'); var m = s && s.src.match(/v=([\w-]+)/); return m ? m[1] : ""; })();
  var KAYIT = "kk-dilbilgisi-v1", kayit = {};
  try { kayit = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { kayit = {}; }
  function kaydet() { try { localStorage.setItem(KAYIT, JSON.stringify(kayit)); } catch (e) { /* */ } }
  function uk(n) { return kayit[n] || (kayit[n] = { k: {}, a: {} }); }
  function say(y) { if (window.KK_SAY) window.KK_SAY("dilbilgisi/" + y); }
  function h(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function iki(n) { return n < 10 ? "0" + n : "" + n; }
  var ses = { ac: null };
  function bip(iyi) {
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      if (!ses.ac) ses.ac = new A();
      var c = ses.ac, t = c.currentTime;
      (iyi ? [660, 880] : [220, 165]).forEach(function (f, i) {
        var o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = iyi ? "sine" : "triangle";
        g.gain.setValueAtTime(0.0001, t + i * 0.12); g.gain.exponentialRampToValueAtTime(0.18, t + i * 0.12 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.2); o.connect(g); g.connect(c.destination); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.22);
      });
    } catch (e) { /* */ }
  }

  // ---- Veri ----
  function yukle(n, cb) {
    if (window.KK_DB && window.KK_DB[n]) { cb(window.KK_DB[n]); return; }
    var s = document.createElement("script");
    s.src = "data/dilbilgisi/u" + iki(n) + ".js" + (surum ? "?v=" + surum : "");
    s.onload = function () { if (window.KK_DB && window.KK_DB[n]) cb(window.KK_DB[n]); else kutu.innerHTML = "<p>Bu ünitenin sesli çalışması yakında.</p>"; };
    s.onerror = function () { kutu.innerHTML = "<p>Bu ünitenin sesli çalışması yakında.</p>" + geriHtml(); };
    document.head.appendChild(s);
  }
  // ek: maddeye özel başka doğru söyleyişler (uNN.json'da maddenin 3. elemanı)
  function hedefMi(U, cevap, metinler, ek) {
    var hs = [cevap].concat(ek || [], (U.kabul && U.kabul[cevap.toLowerCase()]) || []);
    return hs.some(function (x) { return K.kelimeAyni(x, metinler, "en-US"); });
  }
  // Alıştırmada sesli cevap: hedefin bütün kelimeleri sırasıyla duyulmalı (a/an, his/her ayrılır; kart karşılaştırması a/an'ı yok sayar)
  function tamMi(U, cevap, metinler, ek) {
    if (!K.cumleKarsilastir) return hedefMi(U, cevap, metinler, ek);
    var hs = [cevap].concat(ek || [], (U.kabul && U.kabul[cevap.toLowerCase()]) || []);
    return hs.some(function (x) { return metinler.some(function (d) { return K.cumleKarsilastir(x, d, "en-US").every(function (o) { return o.ok; }); }); });
  }
  function yaziAyni(U, cevap, yazilan, ek) {
    var y = K.sade ? K.sade(yazilan, "en") : yazilan.trim().toLowerCase();
    return [cevap].concat(ek || [], (U.kabul && U.kabul[cevap.toLowerCase()]) || []).some(function (x) {
      var c = K.sade ? K.sade(x, "en") : x.toLowerCase();
      return (" " + y + " ").indexOf(" " + c + " ") >= 0;
    });
  }
  function yalin(s) { return String(s).replace(/\s*\([^)]*\)/g, "").trim(); }

  // ---- Giriş ----
  function geriHtml() { return '<p class="dbc-geri"><a href="#">← Üniteler</a></p>'; }
  function giris() {
    ekran++;
    K.sus && K.sus(); K.durdur && K.durdur();
    kutu.innerHTML = '<h2 class="dbc-baslik">Üniteler</h2><div class="dbc-liste">' + UNITELER.map(function (u) {
      var r = uk(u[0]), kb = Object.keys(r.k).filter(function (x) { return r.k[x]; }).length;
      return '<div class="dbc-unite"><div><strong>Ünite ' + u[0] + '</strong> · ' + h(u[1]) +
        (kb ? '<br><small>✓ ' + kb + ' kelime doğru söylendi</small>' : "") + '</div>' +
        (KELIMESIZ[u[0]] ? "" : '<a class="btn" href="#u' + u[0] + '-kelime">📇 Kelimeler</a> ') + '<a class="btn" href="#u' + u[0] + '-alistirma">🎤 Alıştırmalar</a></div>';
    }).join("") + "</div>";
  }

  // Ünite başlığı + sekmeler + "Başla" (ses ve mikrofon dokunuşla açılır)
  function ust(U, mod) {
    return '<div class="dbc-ust"><div class="dbc-ad">Ünite ' + U.no + ' · ' + h(U.ad) + '</div>' +
      '<div class="dbc-sekme">' + (U.kelimeler.length ? '<a href="#u' + U.no + '-kelime"' + (mod === "kelime" ? ' class="sec"' : "") + '>📇 Kelimeler</a>' : "") +
      '<a href="#u' + U.no + '-alistirma"' + (mod === "alistirma" ? ' class="sec"' : "") + '>🎤 Alıştırmalar</a></div></div>';
  }
  var ekran = 0; // her yeni kart ekranında artar; eski zamanlayıcılar yeni ekranı ilerletmesin
  function basla(U, mod, tek) {
    ekran++;
    if (mod === "kelime" && !U.kelimeler.length) { location.replace("#u" + U.no + "-alistirma"); return; }
    var yazi = mod === "kelime"
      ? "Her kelime önce okunur, sonra sen söylersin. Doğru söyleyince kelime öğrenildi sayılır. İstersen söylemeden de geçebilirsin."
      : (tek != null ? "<strong>Alıştırma " + h(U.alistirmalar[tek].no) + "</strong> · " + h(U.alistirmalar[tek].yonerge) + "<br>" : "") + "Cevabı söyle, sistem kontrol etsin. İstersen yazarak cevapla ya da okumadan geç.";
    kutu.innerHTML = ust(U, mod) + '<div class="dbc-kart dbc-basla"><p>' + yazi + '</p>' +
      (MIK ? "" : '<p class="kn-uyari">🎤 Bu tarayıcı konuşmayı tanıyamıyor (ör. Firefox). Dinleyebilir, ' + (mod === "kelime" ? "kendin tekrar edebilirsin" : "yazarak cevaplayabilirsin") + '; sesle çalışmak için Chrome, Edge ya da telefonda aç.</p>') +
      (safariNot() ? '<div class="kn-uyari dbc-safari" id="dbc-safari"><button class="dbc-safari-x" id="dbc-safari-x" aria-label="Kapat">✕</button>🧭 <strong>Safari kullanıyorsun.</strong> Safari\'de küçük kart PDF\'e tıklayınca arkaya geçer, mikrofon da bazı Mac\'lerde çalışmaz. <strong>Chrome\'da</strong> kart video gibi hep üstte kalır ve sesle çözme çalışır: bu sayfanın adresini Chrome\'da aç. <button class="btn" id="dbc-safari-kopya">🔗 Adresi kopyala</button></div>' : "") +
      (pinOlur() ? '<p><button class="btn primary" id="dbc-pin">📌 Kitabın üstünde aç</button><br><small class="dbc-pin-not">Kart küçük bir pencerede kitabının yanında durur.</small></p>' : "") +
      (mod === "alistirma" && tek == null ? '<p class="dbc-secin">Hangi alıştırmayı çözmek istersin?</p><div class="dbc-alis-liste">' + U.alistirmalar.map(function (e, ei) {
        var r = uk(U.no).a, d = e.maddeler.filter(function (_, i) { return r[e.no + "-" + i] === 1; }).length;
        return '<button class="btn" data-ei="' + ei + '"><strong>' + h(e.no) + '</strong> · ' + e.maddeler.length + ' soru' + (d ? ' <small>✓ ' + d + '</small>' : "") + '</button>';
      }).join("") + '</div>' : '<button class="btn primary" id="dbc-basla">▶ Başla</button>') + '</div>' + geriHtml();
    function git(ei) { say("u" + U.no + "-" + mod); if (mod === "kelime") kelime(U, 0); else alistirma(U, ilkSoru(U, ei), ei); }
    var sx = $("dbc-safari-x"); if (sx) sx.onclick = function () { kayit.safariNot = Date.now(); kaydet(); $("dbc-safari").remove(); };
    var sk = $("dbc-safari-kopya"); if (sk) sk.onclick = function () {
      var bitti = function () { sk.textContent = "✓ Kopyalandı, Chrome'a yapıştır"; };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(bitti, function () { prompt("Adres:", location.href); }); else prompt("Adres:", location.href);
    };
    var pb = $("dbc-pin"); if (pb) pb.onclick = function () { ustteAc(); };
    var bb = $("dbc-basla"); if (bb) bb.onclick = function () { git(tek); };
    Array.prototype.forEach.call(kutu.querySelectorAll("[data-ei]"), function (b) { b.onclick = function () { git(+b.getAttribute("data-ei")); }; });
  }

  // ---- Kelimeler ----
  // 18.12.2026 kullanıcı: "görme ve duyma beraber" → kelime kartında ve alıştırma maddesinde (uNN.json resimler) resim
  function resimHtml(ad) { return '<img class="dbc-resim" src="assets/dilbilgisi/resim/' + ad + '.svg' + (surum ? "?v=" + surum : "") + '" alt="">'; }
  function kelime(U, i, deneme) {
    K.sus && K.sus(); K.durdur && K.durdur();
    var L = U.kelimeler, benim = ++ekran;
    if (!L.length) { location.hash = "#u" + U.no + "-alistirma"; return; }
    if (i >= L.length) return kelimeSon(U);
    deneme = deneme || 0;
    var w = L[i];
    kutu.innerHTML = ust(U, "kelime") + '<div class="dbc-kart"><div class="dbc-sira">' + (i + 1) + " / " + L.length + '</div>' +
      resimHtml(w[2]) +
      '<div class="dbc-kelime">' + h(w[0]) + '</div><div class="dbc-tr">' + h(w[1]) + '</div>' +
      '<div class="kn-durum" id="dbc-durum"><p id="dbc-yazi"></p><div class="kn-durum-dugmeler" id="dbc-dug"></div></div></div>' + geriHtml();
    function dug(liste) {
      var d = $("dbc-dug"); d.innerHTML = "";
      liste.forEach(function (b) { var e = document.createElement("button"); e.className = "btn" + (b[2] ? " primary" : ""); e.textContent = b[0]; e.onclick = b[1]; d.appendChild(e); });
    }
    function durum(s, sinif) { var d = $("dbc-durum"); if (!d) return; d.className = "kn-durum" + (sinif ? " " + sinif : ""); $("dbc-yazi").innerHTML = s; }
    var sonra = function () { kelime(U, i + 1); };
    var gec = ["Söylemeden geç →", sonra];
    function dinle() {
      if (!MIK) { durum("Dinle ve kendin tekrar et."); dug([["🔈 Bir daha dinle", oku], ["Sonraki →", sonra, true]]); return; }
      durum("🎤 Dinliyorum… <strong>" + h(w[0]) + "</strong> de.", "dinliyor"); dug([gec]);
      K.dinle("en-US", function (r) {
        if (!$("dbc-durum")) return;
        if (r.ok && hedefMi(U, w[0], r.metinler)) {
          uk(U.no).k[w[0]] = 1; kaydet(); bip(true);
          durum("✓ Harika, doğru söyledin!", "tamam"); setTimeout(function () { if ($("dbc-durum") && benim === ekran) sonra(); }, 1100);
          return;
        }
        if (!r.ok && r.hata !== "sessiz") { durum(K.hataYazi(r)); dug([["🎤 Tekrar", dinle, true], ["🔈 Dinle", oku], gec]); return; }
        deneme++; bip(false);
        if (uk(U.no).k[w[0]] !== 1) { uk(U.no).k[w[0]] = 0; kaydet(); }
        durum((r.ok ? "Duyduğum: <em>" + h(r.metinler[0]) + "</em>. " : "Sesini duyamadım. ") + "Dinle ve bir daha söyle.", "sonuc");
        var b = [["🎤 Bir daha dene", dinle, true], ["🔈 Yavaşça dinle", function () { K.oku(w[0], "en-US", 0.6); }]];
        b.push(deneme >= 3 ? ["Yine de geç →", sonra] : gec);
        dug(b);
        K.oku(w[0], "en-US", 0.6);
      });
    }
    function oku() { durum("🔈 Dinle…", "okuyor"); dug([gec]); K.oku(w[0], "en-US", 0.8, function () { if ($("dbc-durum")) dinle(); }); }
    if (K.okuVar === false) dinle(); else oku();
  }
  function kelimeSon(U) {
    var r = uk(U.no), d = U.kelimeler.filter(function (w) { return r.k[w[0]] === 1; }).length;
    say("bitti-u" + U.no + "-kelime");
    kutu.innerHTML = ust(U, "kelime") + '<div class="dbc-kart dbc-son"><p class="dbc-buyuk">' + (d === U.kelimeler.length ? "🎉 " : "") +
      U.kelimeler.length + " kelimeden " + d + " tanesini doğru söyledin.</p>" +
      '<p><a class="btn primary" href="#u' + U.no + '-alistirma">🎤 Alıştırmalara geç</a> <button class="btn" id="dbc-yine">↻ Yeniden</button></p></div>' + geriHtml();
    $("dbc-yine").onclick = function () { kelime(U, 0); };
  }

  // ---- Alıştırmalar ----
  function sira(U) { var s = []; U.alistirmalar.forEach(function (e, ei) { e.maddeler.forEach(function (m, mi) { s.push([ei, mi]); }); }); return s; }
  function ilkSoru(U, ei) { var S = sira(U); for (var i = 0; i < S.length; i++) if (S[i][0] === ei) return i; return 0; }
  function alistirma(U, j, tek) {
    K.sus && K.sus(); K.durdur && K.durdur();
    var S = sira(U), benim = ++ekran;
    if (j >= S.length || (tek != null && S[j][0] !== tek)) return alistirmaSon(U, tek);
    var e = U.alistirmalar[S[j][0]], mi = S[j][1], m = e.maddeler[mi], anahtar = e.no + "-" + mi;
    var sec = e.tur === "sec", deneme = 0, adim = sec ? "oku" : "cevap";
    var bosVar = m[0].indexOf("___") >= 0, ayriSatir = !sec && (e.etiket || bosVar || m[0].indexOf("→") >= 0);
    var soru = sec ? h(m[0]) : h(m[0]).replace(/___/g, '<span class="dbc-bosluk">___</span>') + (ayriSatir ? "" : " → <span class='dbc-bos'>___</span>");
    kutu.innerHTML = ust(U, "alistirma") + '<div class="dbc-kart"><div class="dbc-alis"><span class="dbc-no">' + h(e.no) + '</span> ' + h(e.yonerge) + '</div>' +
      (e.ornek && mi === 0 ? '<div class="dbc-ornek">Örnek: ' + h(e.ornek[0]) + (sec ? " → " : (e.etiket ? " · doğrusu: " : (e.ornek[0].indexOf("→") >= 0 || e.ornek[0].indexOf("___") >= 0 ? " · cevap: " : " → "))) + "<strong>" + h(e.ornek[1]) + "</strong></div>" : "") +
      '<div class="dbc-sira">' + (mi + 1) + " / " + e.maddeler.length + '</div>' +
      (e.resimler && e.resimler[mi] ? resimHtml(e.resimler[mi]) : "") +
      '<div class="dbc-soru" id="dbc-soru">' + soru + (ayriSatir ? '<div class="dbc-alt">' + h(e.etiket || "Cevap") + ': <span class="dbc-bos">___</span></div>' : "") + '</div>' +
      '<div class="dbc-secenek" id="dbc-sec" hidden></div>' +
      '<div class="dbc-yaz" id="dbc-yazkutu" hidden><input id="dbc-girdi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz"><button class="btn primary" id="dbc-kontrol">Kontrol et</button></div>' +
      '<div class="kn-durum" id="dbc-durum"><p id="dbc-yazi"></p><div class="kn-durum-dugmeler" id="dbc-dug"></div></div></div>' + geriHtml();
    function dug(liste) {
      var d = $("dbc-dug"); d.innerHTML = "";
      liste.forEach(function (b) { var x = document.createElement("button"); x.className = "btn" + (b[2] ? " primary" : ""); x.textContent = b[0]; x.onclick = b[1]; d.appendChild(x); });
    }
    function durum(s, sinif) { var d = $("dbc-durum"); if (!d) return; d.className = "kn-durum" + (sinif ? " " + sinif : ""); $("dbc-yazi").innerHTML = s; }
    var sonraki = function () { alistirma(U, j + 1, tek); };
    function sonuc(dogru, gosterildi) {
      var r = uk(U.no).a; if (r[anahtar] !== 1) r[anahtar] = dogru ? 1 : 0; kaydet();
      $("dbc-yazkutu").hidden = true;
      var bos = kutu.querySelectorAll("#dbc-soru .dbc-bos"); var b = bos[bos.length - 1];
      if (b) { b.textContent = m[1]; b.className = "dbc-bos " + (dogru ? "iyi" : "kotu"); }
      if (dogru) {
        bip(true); dug([]); durum("✓ Doğru! <strong>" + h(m[1]) + "</strong>", "tamam");
        K.oku(m[1], "en-US", 0.85); setTimeout(function () { if ($("dbc-durum") && benim === ekran) sonraki(); }, 1500);
      } else {
        durum((gosterildi ? "" : "Doğrusu: ") + "<strong>" + h(m[1]) + "</strong>" + (MIK ? " · Dinle, sonra sen de söyle." : ""), "sonuc");
        K.oku(m[1], "en-US", 0.8);
        dug((MIK ? [["🎤 Söyle", function () { dinle(m[1], function (ok) { if (ok) { bip(true); durum("✓ Güzel! Şimdi doğru söyledin.", "tamam"); setTimeout(function () { if (benim === ekran) sonraki(); }, 1100); } }); }]] : []).concat([["Sonraki →", sonraki, true]]));
      }
    }
    // Dinle: hedefi duyarsa ok(true); değilse ekranda söyler
    function dinle(hedef, ok, ek) {
      durum("🎤 Dinliyorum… söyle.", "dinliyor"); dug([["Vazgeç", function () { K.durdur(); cevapDugmeleri(); }]]);
      K.dinle("en-US", function (r) {
        if (!$("dbc-durum")) return;
        if (r.ok && tamMi(U, hedef, r.metinler, ek)) { ok(true); return; }
        if (!r.ok && r.hata !== "sessiz") { durum(K.hataYazi(r)); cevapDugmeleri(); return; }
        ok(false, r);
      });
    }
    function yanlis(r) {
      deneme++; bip(false);
      durum((r && r.ok ? "Duyduğum: <em>" + h(r.metinler[0]) + "</em>. " : "Sesini duyamadım. ") + "Doğru değil, bir daha dene.", "sonuc");
      cevapDugmeleri();
    }
    function cevapDugmeleri() {
      var b = [];
      if (adim === "oku") {
        if (MIK) b.push(["🎤 Oku", function () { dinle(yalin(m[0]), function (ok, r) { if (ok) { bip(true); secimeGec("✓ Doğru okudun! Şimdi Türkçesini seç."); } else yanlis(r); }); }, true]);
        b.push(["🔈 Dinle", function () { K.oku(yalin(m[0]), "en-US", 0.75); }]);
        b.push(["Okumadan geç →", function () { secimeGec("Türkçesini seç."); }]);
      } else {
        if (MIK) b.push(["🎤 Söyle", function () { dinle(m[1], function (ok, r) { if (ok) sonuc(true); else yanlis(r); }, m[2]); }, true]);
        b.push(["⌨️ Yazarak", yazAc]);
        if (deneme >= 2) b.push(["👀 Cevabı göster", function () { sonuc(false, true); }]);
        b.push(["Okumadan geç →", function () { sonuc(false, true); }]);
      }
      dug(b);
    }
    function yazAc() {
      var k = $("dbc-yazkutu"), g = $("dbc-girdi"); k.hidden = false; g.focus();
      var kontrol = function () { if (!g.value.trim()) return; if (yaziAyni(U, m[1], g.value, m[2])) sonuc(true); else { g.value = ""; yanlis(null); durum("Doğru değil, bir daha dene.", "sonuc"); } };
      $("dbc-kontrol").onclick = kontrol;
      g.onkeydown = function (ev) { if (ev.key === "Enter") kontrol(); };
    }
    function secimeGec(yazi) {
      adim = "sec"; durum(yazi); dug([]);
      var d = $("dbc-sec"); d.hidden = false;
      d.innerHTML = e.secenek.map(function (s) { return '<button class="btn">' + h(s) + "</button>"; }).join("");
      Array.prototype.forEach.call(d.children, function (b) {
        b.onclick = function () {
          var dogru = b.textContent === m[1];
          Array.prototype.forEach.call(d.children, function (x) { x.disabled = true; if (x.textContent === m[1]) x.classList.add("iyi"); });
          if (!dogru) b.classList.add("kotu");
          var r = uk(U.no).a; if (r[anahtar] !== 1) r[anahtar] = dogru ? 1 : 0; kaydet();
          bip(dogru); durum(dogru ? "✓ Doğru!" : "Doğrusu: <strong>" + h(m[1]) + "</strong>", dogru ? "tamam" : "sonuc");
          if (dogru) setTimeout(function () { if ($("dbc-durum") && benim === ekran) sonraki(); }, 1100); else dug([["Sonraki →", sonraki, true]]);
        };
      });
    }
    if (sec) { durum(MIK ? "Önce zamiri sesli oku." : "Zamiri dinle, sonra Türkçesini seç."); K.oku(yalin(m[0]), "en-US", 0.8); }
    else durum(MIK ? "Cevabı söyle." : "Cevabı yaz.");
    cevapDugmeleri();
    if (!MIK && !sec) yazAc();
  }
  function alistirmaSon(U, tek) {
    var r = uk(U.no).a, L = U.alistirmalar;
    var liste = tek != null ? [L[tek]] : L;
    say("bitti-u" + U.no + "-" + (tek != null ? L[tek].no : "alistirma"));
    var sonr = tek != null && tek + 1 < L.length ? tek + 1 : null;
    kutu.innerHTML = ust(U, "alistirma") + '<div class="dbc-kart dbc-son"><p class="dbc-buyuk">' + (tek != null ? "Alıştırma " + h(L[tek].no) + " bitti." : "Alıştırmalar bitti.") + '</p><ul class="dbc-ozet">' +
      liste.map(function (e) {
        var d = e.maddeler.filter(function (_, i) { return r[e.no + "-" + i] === 1; }).length;
        return "<li><strong>" + h(e.no) + "</strong> · " + e.maddeler.length + " sorudan " + d + " doğru</li>";
      }).join("") + '</ul><p>' + (sonr != null ? '<button class="btn primary" id="dbc-sonr">Sonraki alıştırma: ' + h(L[sonr].no) + ' →</button> ' : "") +
      '<button class="btn" id="dbc-yine">↻ Yeniden çöz</button> <a class="btn" href="#u' + U.no + '-alistirma">📋 Alıştırma listesi</a></p></div>' + geriHtml();
    $("dbc-yine").onclick = function () { alistirma(U, tek != null ? ilkSoru(U, tek) : 0, tek); };
    if (sonr != null) $("dbc-sonr").onclick = function () { location.hash = "#u" + U.no + "-" + L[sonr].no; };
  }

  // ---- 📌 Kitabın üstünde (14.12.2026 kullanıcı: yalnız kart, PDF'in üstünde küçük pencere) ----
  // Chrome/Edge masaüstü: Document Picture-in-Picture (her zaman üstte). Öbürleri (Safari): sağ üstte küçük açılır pencere.
  // Dokunmatik cihazlarda yok (iPad'de Slide Over). Zaten küçük penceredeyse düğme yok.
  var PIP = null, kucukPencere = window.name === "kk-dilbilgisi";
  // 14.12.2026 kullanıcı: Safari ile açtıklarını fark edersek Chrome'u söyleyelim (sürekli değil): yalnız masaüstü Safari, ✕ → 7 gün görünmez
  function safariNot() {
    var ua = navigator.userAgent;
    if (!/Safari\//.test(ua) || /Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua)) return false;
    if (!pinOlur() && !kucukPencere) return false;
    return !(kayit.safariNot && Date.now() - kayit.safariNot < 7 * 864e5);
  }
  function pinOlur() {
    if (PIP || kucukPencere) return false;
    if (window.matchMedia && !matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
    return true;
  }
  // Küçük penceredeki iç bağlantılar (#u1-kelime …) ana sayfanın adresini değiştirir
  kutu.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (PIP && a) { e.preventDefault(); location.hash = a.getAttribute("href"); }
  });
  function ustteAc() {
    var adres = location.href;
    if (window.documentPictureInPicture) {
      documentPictureInPicture.requestWindow({ width: 460, height: 420 }).then(function (w) {
        PIP = w;
        Array.prototype.forEach.call(document.querySelectorAll('link[rel="stylesheet"], style'), function (n) { w.document.head.appendChild(n.cloneNode(true)); });
        var th = document.documentElement.getAttribute("data-theme"); if (th) w.document.documentElement.setAttribute("data-theme", th);
        w.document.title = document.title;
        w.document.body.className = "dbc-mini dbc-pip";
        var yer = document.createComment("dbc"); kutu.parentNode.insertBefore(yer, kutu);
        var m = w.document.createElement("main"); m.className = "wrap"; m.appendChild(kutu); w.document.body.appendChild(m);
        var bilgi = document.createElement("div"); bilgi.className = "dbc-kart dbc-pip-bilgi";
        bilgi.innerHTML = "<p>📌 Kart küçük pencerede açık. Kapatınca buraya geri gelir.</p>";
        yer.parentNode.insertBefore(bilgi, yer);
        ac();
        w.addEventListener("pagehide", function () { K.sus && K.sus(); K.durdur && K.durdur(); bilgi.remove(); yer.parentNode.insertBefore(kutu, yer); yer.remove(); PIP = null; ac(); });
      }).catch(function () { pencereAc(adres); });
      return;
    }
    pencereAc(adres);
  }
  function pencereAc(adres) {
    var g = 460, y = 440, x = Math.max(0, (screen.availLeft || 0) + screen.availWidth - g - 20), t = (screen.availTop || 0) + 40;
    var w = window.open(adres, "kk-dilbilgisi", "popup=yes,width=" + g + ",height=" + y + ",left=" + x + ",top=" + t);
    if (w) { kutu.innerHTML = '<div class="dbc-kart"><p>📌 Kart küçük pencerede açıldı. Bu sekmeyi kapatabilirsin.</p></div>'; try { w.focus(); } catch (e) { /* */ } }
  }

  // ---- Adres ----
  function ac() {
    var m = (location.hash || "").match(/^#u(\d+)-(kelime|alistirma|[\d.]+)$/);
    // Kitaptan gelince kısa görünüm: menü, başlık, alt yazı yok; kart küçük pencereye (iPad Slide Over, PDF'in yanındaki pencere) sığar
    document.body.classList.toggle("dbc-mini", !!m);
    if (!m) { giris(); return; }
    var n = +m[1];
    yukle(n, function (U) {
      if (m[2] === "kelime" || m[2] === "alistirma") { basla(U, m[2], null); return; }
      var ei = 0;
      U.alistirmalar.forEach(function (e, i) { if (e.no === m[2]) ei = i; });
      basla(U, "alistirma", ei);
    });
  }
  window.addEventListener("hashchange", ac);
  ac();
})();
