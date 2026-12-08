// 🧩 Bulmacalar çekirdeği: oyun kartları, oyun ekranı, Günün Bulmacası, 🔥 seri, kayıt.
// Her oyun kendi dosyasında (assets/bulmaca/<dosya>.js) ve sadece açılınca yüklenir; KB.ekle(id, { baslat(govde, c) }) ile kaydolur.
// c: { sv, rnd(), tam(a, b), rs(liste), karistir(liste), bitti({ tam, yildiz, not }), gunluk }
// baslat isteğe bağlı olarak { dur() } döndürür (zamanlayıcı/klavye temizliği).
// Kayıt sadece cihazda: localStorage → kk-bulmaca-v1 → { cozum: { id: { kolay, orta, zor } }, yildiz: { id: n }, rekor: { "id:sv": ms }, gun: { tarih: id }, seri: { son, n } }
(function () {
  "use strict";
  var KAYIT = "kk-bulmaca-v1";
  var OYUNLAR = [
    { id: "sudoku", grup: "Sudoku", ikon: "🔢", ad: "Sudoku", kisa: "Klasik sudoku: Kolay 4×4, Orta 6×6, Zor 9×9.", dosya: "sudoku",
      kural: "Her <b>satırda</b>, her <b>sütunda</b> ve kalın çizgili her <b>bölgede</b> rakamlar birer kez bulunur (Kolay 1–4, Orta 1–6, Zor 1–9). Bir kutuya dokun, sonra alttan rakam seç. ✏️ Not ile olası rakamları küçük yaz; takılınca 🐧 Kuzey'e sor: rakamı söylemez, yolu gösterir." },
    { id: "ksudoku", grup: "Sudoku", ikon: "🐧", ad: "Kuzey'in Sudokusu", kisa: "Matematikli sudoku: verilen rakamlar işlem, kafeslerin toplamı verilmiş.", dosya: "sudoku",
      kural: "Sudoku kuralları geçerli: her satırda, sütunda ve kalın çizgili bölgede rakamlar birer kez. <b>🧮 Hesaplı</b>: mavi zeminli kutular işlemdir, sonucu o kutunun rakamıdır (2<sup>3</sup> − 1 → 7). <b>➕ Kafes</b>: kesik çizgili kafesteki rakamlar farklıdır ve toplamı (Zor'da bazen çarpımı ×) köşede yazar. Takılınca 🐧 Kuzey'e sor." },
    { id: "ekok", grup: "Sayılar", ikon: "🔢", ad: "EKOK–EBOB Kafesi", kisa: "Satırların EKOK'u, sütunların EBOB'u verilmiş; kutuları doldur.", dosya: "kafes",
      kural: "Her <b>satırın</b> sağında o satırdaki sayıların <b>EKOK</b>'u, her <b>sütunun</b> altında o sütundaki sayıların <b>EBOB</b>'u yazıyor. Koyu sayılar verilmiş. Bir kutuya dokun, sonra alttan sayı seç." },
    { id: "us", grup: "Sayılar", ikon: "⚡", ad: "Üs Kafesi", kisa: "Satır ve sütunların çarpımı üslü sayı olarak verilmiş.", dosya: "kafes",
      kural: "Kutulara 2'nin kuvvetlerini koy. Sağda satırın, altta sütunun <b>çarpımı</b> yazıyor. Aynı tabanlı sayılar çarpılınca üsler toplanır: 2<sup>3</sup> · 2<sup>2</sup> = 2<sup>5</sup>. Zor seviyede 4 ve 8 tabanı da çıkar: 8<sup>2</sup> = 2<sup>6</sup>." },
    { id: "kalan", grup: "Sayılar", ikon: "🎯", ad: "Kalan Kafesi", kisa: "Bölünebilme kuralları: satır ve sütunlardaki sayıların kalanları.", dosya: "kafes",
      kural: "Her satır soldan sağa, her sütun yukarıdan aşağıya üç basamaklı bir sayıdır. Sağda satırdaki sayının, altta sütundaki sayının bölümünden <b>kalanı</b> yazıyor. Bölünebilme kurallarını kullan: 3 ve 9 için rakamlar toplamı, 4 için son iki basamak, 5 için son basamak." },
    { id: "tugla", grup: "Problemler", ikon: "🧱", ad: "Tuğla Duvarı", kisa: "İşçi problemleri: duvarı tuğlayla (p) ör.", dosya: "tugla",
      kural: "İşçi problemlerini tuğlayla çöz: duvarı kaç tuğla (p) alacağına sen karar ver, sonra her işçinin saatte kaç tuğla koyduğunu bul. Sürelerin EKOK'unu seçersen ⭐ kazanırsın. Cevap doğruysa duvar gözünün önünde örülür." },
    { id: "havuz", grup: "Problemler", ikon: "💧", ad: "Havuz", kisa: "Havuz problemleri: dolduran ve boşaltan musluklar.", dosya: "tugla",
      kural: "Havuzu kaç parça su (p) alacağına sen karar ver, sonra her musluğun saatte kaç p doldurduğunu ya da boşalttığını bul. Boşaltan musluğun p'leri çıkarılır. Sürelerin EKOK'unu seçersen ⭐." },
    { id: "yol", grup: "Problemler", ikon: "🚗", ad: "Yol", kisa: "Hareket problemleri: karşılaşma ve yetişme.", dosya: "tugla",
      kural: "Yolu kaç parçaya (p) böleceğine sen karar ver, sonra her aracın saatte kaç p gittiğini bul. Karşılaşmada p'ler toplanır, yetişmede çıkarılır. Sürelerin EKOK'unu seçersen ⭐." },
    { id: "yuzde", grup: "Problemler", ikon: "💯", ad: "Yüzde Blokları", kisa: "Yüzde ve kâr–zarar: sayıyı 100x al.", dosya: "yuzde",
      kural: "Formül yok: sayıyı (ya da maliyeti) <b>100x</b> al. %20 fazlası 120x, %25 eksiği 75x olur. Adım adım git; bloklar her adımda büyüyüp küçülür." },
    { id: "terazi", grup: "Denklemler", ikon: "⚖️", ad: "Terazi", kisa: "Denklem çöz: terazinin dengesini bozmadan x'i yalnız bırak.", dosya: "terazi",
      kural: "Terazi dengede: iki kefe eşit. Bir <b>x kutusuna</b> ya da <b>1'lik ağırlığa</b> dokunursan iki kefeden de birer tane çıkar. Bir kefede sadece x'ler, öbüründe sadece ağırlıklar kalınca iki kefeyi böl. Dengeyi bozan hamle olmadan çözersen ⭐." },
    { id: "carpim", grup: "Denklemler", ikon: "✖️", ad: "Çarpım–Toplam", kisa: "Çarpanlara ayırma: çarpımı ve toplamı verilen iki sayı.", dosya: "carpim",
      kural: "x² + bx + c ifadesini çarpanlarına ayırmak için <b>çarpımı c, toplamı b</b> olan iki sayıyı bul. Her turda 5 ifade var. Hepsini ilk denemede bulursan ⭐." },
    { id: "uzaklik", grup: "Denklemler", ikon: "📏", ad: "Mutlak Değer", kisa: "Mutlak değer uzaklıktır: sayı doğrusunda işaretle.", dosya: "uzaklik",
      kural: "|x| sayının <b>0'a uzaklığı</b>, |x − 3| sayının <b>3'e uzaklığıdır</b>. Sayı doğrusunda uyan bütün tam sayılara dokun, sonra \"Kontrol et\". Çözüm yoksa \"Çözüm yok\" düğmesine bas. Her turda 5 soru." },
    { id: "makine", grup: "Fonksiyonlar", ikon: "⚙️", ad: "Fonksiyon Makinesi", kisa: "Makineye sayı at, kuralı bul.", dosya: "makine",
      kural: "Makinenin gizli bir kuralı var. İstediğin sayıyı at, çıkan sayıya bak; kuralı bulunca \"Kuralı buldum\" de ve soruları cevapla. Az denemeyle bulursan ⭐." }
  ];
  var GRUPLAR = ["Sudoku", "Sayılar", "Problemler", "Denklemler", "Fonksiyonlar"];
  var SEVIYE_AD = { kolay: "Kolay", orta: "Orta", zor: "Zor" };
  var BUL = {}; OYUNLAR.forEach(function (o) { BUL[o.id] = o; });
  var KAYITLI = {}, YUKLENEN = {};
  var surum = (function () {
    var s = document.querySelector('script[src*="assets/bulmaca.js"]');
    var m = s && s.getAttribute("src").match(/\?v=([^&]+)/);
    return m ? m[1] : String(Date.now());
  })();

  var $ = function (id) { return document.getElementById(id); };
  var girisEl = $("bulmaca-giris"), ekranEl = $("oyun-ekran"), govdeEl = $("oyun-govde"), sonucEl = $("oyun-sonuc");
  var sureEl = $("oyun-sure"), sayacEl = $("oyun-sayac"), gunlukEl = $("oyun-gunluk");

  // ---- Kayıt ----
  function oku() {
    var k;
    try { k = JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { k = {}; }
    k.cozum = k.cozum || {}; k.yildiz = k.yildiz || {}; k.rekor = k.rekor || {}; k.gun = k.gun || {};
    // Eski biçim (08.12.2026 ilk sürüm): ekok / tugla / tuglaYildiz
    if (k.ekok) { k.cozum.ekok = k.ekok; delete k.ekok; }
    if (k.tugla) { k.cozum.tugla = k.tugla; delete k.tugla; }
    if (k.tuglaYildiz) { k.yildiz.tugla = k.tuglaYildiz; delete k.tuglaYildiz; }
    return k;
  }
  function yaz(k) { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }
  function cozulen(k, id) { var c = k.cozum[id] || {}; return (c.kolay || 0) + (c.orta || 0) + (c.zor || 0); }

  // ---- Tarih (Türkiye saati) ----
  function tarih(gunFark) { return new Date(Date.now() + 3 * 3600e3 + (gunFark || 0) * 864e5).toISOString().slice(0, 10); }
  function gunNo(t) { return Math.round((Date.parse(t) - Date.parse("2026-12-08")) / 864e5); }
  function gunluk() {
    var t = tarih(), n = gunNo(t), N = OYUNLAR.length;
    var o = OYUNLAR[((n * 5) % N + N) % N], sv = ["kolay", "orta", "zor"][((n % 3) + 3) % 3];
    return { t: t, oyun: o, sv: sv };
  }
  function seriSay(k) {
    var s = k.seri;
    if (!s) return 0;
    return s.son === tarih() || s.son === tarih(-1) ? s.n : 0;
  }

  // ---- Rastgele (Günün Bulmacası'nda tohumlu: herkes aynı bulmacayı görür) ----
  function tohumlu(metin) {
    var h = 1779033703 ^ metin.length;
    for (var i = 0; i < metin.length; i++) { h = Math.imul(h ^ metin.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    var a = h >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function araclar(rnd) {
    return {
      rnd: rnd,
      tam: function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); },
      rs: function (l) { return l[Math.floor(rnd() * l.length)]; },
      karistir: function (l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
    };
  }

  // ---- Giriş: Günün Bulmacası ve kartlar ----
  function girisCiz() {
    var k = oku(), g = gunluk(), seri = seriSay(k), bugun = k.gun[g.t];
    $("gunluk-kutu").innerHTML =
      '<span class="gunluk-ust">📅 Günün Bulmacası</span>' +
      '<strong>' + g.oyun.ikon + " " + g.oyun.ad + " · " + SEVIYE_AD[g.sv] + "</strong>" +
      '<span class="gunluk-alt">Bugün herkes aynı bulmacayı çözüyor.' + (seri ? " 🔥 Serin: <b>" + seri + " gün</b>" : " Her gün çöz, 🔥 serin uzasın.") + "</span>" +
      '<span class="gunluk-btn">' + (bugun ? "✓ Bugünkünü çözdün" : "Çöz →") + "</span>";
    $("gunluk-kutu").classList.toggle("cozuldu", !!bugun);
    $("oyun-liste").innerHTML = GRUPLAR.map(function (gr) {
      return '<h2 class="oyun-grup">' + gr + '</h2><div class="oyun-kartlar">' + OYUNLAR.filter(function (o) { return o.grup === gr; }).map(function (o) {
        var c = cozulen(k, o.id), y = k.yildiz[o.id] || 0;
        return '<a class="oyun-kart" href="#' + o.id + '"><span class="oyun-kart-ikon">' + o.ikon + "</span><span><strong>" + o.ad + "</strong><small>" + o.kisa + "</small>" +
          (c ? '<em>✓ ' + c + " çözüldü" + (y ? " · ⭐ " + y : "") + "</em>" : "") + "</span></a>";
      }).join("") + "</div>";
    }).join("");
  }

  // ---- Oyun ekranı ----
  var aktif = null; // { o, sv, gunluk, c, kontrol, bas, bitti }
  var sureZ = null;

  function yukle(o, sonra) {
    if (KAYITLI[o.id]) { sonra(); return; }
    var d = o.dosya;
    if (!YUKLENEN[d]) {
      YUKLENEN[d] = [];
      var s = document.createElement("script");
      s.src = "assets/bulmaca/" + d + ".js?v=" + surum;
      s.onload = function () { var l = YUKLENEN[d]; YUKLENEN[d] = true; l.forEach(function (f) { f(); }); };
      s.onerror = function () { govdeEl.innerHTML = '<p class="bulmaca-durum">Oyun yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p>'; };
      document.head.appendChild(s);
    }
    if (YUKLENEN[d] === true) sonra(); else YUKLENEN[d].push(sonra);
  }

  function ac(id, gunlukMu) {
    var o = BUL[id];
    if (!o) return;
    var g = gunluk(), sv;
    if (gunlukMu) { o = g.oyun; sv = g.sv; }
    else sv = (aktif && aktif.o.id === o.id && !aktif.gunluk) ? aktif.sv : (oku().sonSv || {})[o.id] || "kolay";
    girisEl.hidden = true;
    ekranEl.hidden = false;
    $("oyun-baslik").textContent = o.ikon + " " + o.ad;
    $("oyun-kural").innerHTML = o.kural;
    govdeEl.innerHTML = '<p class="bulmaca-sayac">Yükleniyor…</p>';
    window.scrollTo(0, ekranEl.getBoundingClientRect().top + window.scrollY - 80);
    yukle(o, function () { baslat(o, sv, gunlukMu); });
  }

  function baslat(o, sv, gunlukMu) {
    if (aktif && aktif.kontrol && aktif.kontrol.dur) aktif.kontrol.dur();
    clearInterval(sureZ);
    var g = gunluk();
    var rnd = gunlukMu ? tohumlu(g.t + ":" + o.id + ":" + sv) : Math.random;
    var c = araclar(rnd);
    c.sv = sv; c.gunluk = !!gunlukMu;
    aktif = { o: o, sv: sv, gunluk: !!gunlukMu, c: c, bas: Date.now(), bitti: false };
    c.bitti = function (s) { bitir(aktif, s || {}); };
    document.querySelectorAll("#oyun-seviye [data-seviye]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-seviye") === sv ? "true" : "false");
      b.disabled = !!gunlukMu && b.getAttribute("data-seviye") !== sv;
    });
    gunlukEl.hidden = !gunlukMu;
    gunlukEl.innerHTML = gunlukMu ? "📅 Günün Bulmacası · " + g.t.split("-").reverse().join(".") + " · " + SEVIYE_AD[sv] : "";
    $("oyun-yeni").hidden = !!gunlukMu;
    sonucEl.hidden = true;
    // Her oyuna yeni bir kutu: eski oyunun dinleyicileri yenisine karışmasın.
    govdeEl.innerHTML = "";
    var kutu = document.createElement("div");
    govdeEl.appendChild(kutu);
    aktif.kontrol = KAYITLI[o.id].baslat(kutu, c) || {};
    if (!gunlukMu) { var k = oku(); k.sonSv = k.sonSv || {}; k.sonSv[o.id] = sv; yaz(k); }
    sureZ = setInterval(sureGoster, 1000);
    sureGoster();
    sayacGoster();
  }

  function sureYazi(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function sureGoster() { if (aktif && !aktif.bitti) sureEl.textContent = "⏱ " + sureYazi(Date.now() - aktif.bas); }

  function bitir(a, s) {
    if (a !== aktif || a.bitti) return;
    a.bitti = true;
    clearInterval(sureZ);
    var ms = Date.now() - a.bas, k = oku(), id = a.o.id, rk = id + ":" + a.sv, yeniRekor = false, msj;
    if (s.tam !== false) {
      k.cozum[id] = k.cozum[id] || {};
      k.cozum[id][a.sv] = (k.cozum[id][a.sv] || 0) + 1;
      if (s.yildiz) k.yildiz[id] = (k.yildiz[id] || 0) + 1;
      if (!k.rekor[rk] || ms < k.rekor[rk]) { yeniRekor = !!k.rekor[rk]; k.rekor[rk] = ms; }
      if (a.gunluk) {
        var t = tarih();
        if (!k.gun[t]) {
          k.gun[t] = id;
          var ss = k.seri;
          k.seri = { son: t, n: ss && ss.son === tarih(-1) ? ss.n + 1 : ss && ss.son === t ? ss.n : 1 };
        }
      }
      msj = "🎉 <b>Çözdün!</b> " + (s.yildiz ? "⭐ " : "") + "Süren: " + sureYazi(ms) +
        (yeniRekor ? " · 🏆 Yeni rekor!" : " · En iyi: " + sureYazi(k.rekor[rk])) +
        (a.gunluk ? " · 🔥 Seri: " + k.seri.n + " gün" : "");
      if (window.KK_SAY) window.KK_SAY("olay/bulmaca/" + id + "-" + a.sv, "Bulmaca çözüldü: " + a.o.ad + " " + SEVIYE_AD[a.sv]);
      if (a.gunluk && window.KK_SAY) window.KK_SAY("olay/bulmaca/gunluk", "Günün Bulmacası çözüldü");
    } else {
      msj = "Bu sefer yardımla çözdün; sayılmadı. " + (a.gunluk ? "Yarın yeni bir bulmaca var!" : "Yeni bir bulmacayla tekrar dene.");
    }
    yaz(k);
    sonucEl.innerHTML = "<span>" + msj + (s.not ? "<br><small>" + s.not + "</small>" : "") + "</span>" +
      (a.gunluk ? ' <a class="btn" href="#">Bütün bulmacalar</a>' : ' <button type="button" class="btn primary" data-yeni>Yeni bulmaca</button>');
    sonucEl.hidden = false;
    sayacGoster();
  }

  function sayacGoster() {
    if (!aktif) return;
    var k = oku(), c = k.cozum[aktif.o.id] || {}, top = cozulen(k, aktif.o.id), y = k.yildiz[aktif.o.id] || 0;
    var r = k.rekor[aktif.o.id + ":" + aktif.sv];
    sayacEl.textContent = top ? "Çözdüğün: " + top + " (Kolay " + (c.kolay || 0) + " · Orta " + (c.orta || 0) + " · Zor " + (c.zor || 0) + ")" +
      (y ? " · ⭐ " + y : "") + (r ? " · " + SEVIYE_AD[aktif.sv] + " rekorun " + sureYazi(r) : "") : "";
  }

  function kapat() {
    if (aktif && aktif.kontrol && aktif.kontrol.dur) aktif.kontrol.dur();
    clearInterval(sureZ);
    aktif = null;
    ekranEl.hidden = true;
    girisEl.hidden = false;
    govdeEl.innerHTML = "";
    girisCiz();
  }

  function adresten() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (h === "gunluk") ac(gunluk().oyun.id, true);
    else if (BUL[h]) ac(h, false);
    else kapat();
  }

  ekranEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-seviye]");
    if (b && aktif && !aktif.gunluk) baslat(aktif.o, b.getAttribute("data-seviye"), false);
    if (e.target.closest("[data-yeni]") || e.target.closest("#oyun-yeni")) { if (aktif && !aktif.gunluk) baslat(aktif.o, aktif.sv, false); }
  });
  window.addEventListener("hashchange", adresten);

  window.KB = {
    ekle: function (id, oyun) { KAYITLI[id] = oyun; },
    ebob: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; },
    ekok: function (a, b) { return a / KB.ebob(a, b) * b; },
    sureYazi: sureYazi,
    // Sayıya yönelme eki: 12'ye, 9'a, 30'a, 100'e
    ye: function (n) {
      var s = Math.abs(n), son = s % 10, onl = s % 100, ek;
      var BIR = { 1: "e", 2: "ye", 3: "e", 4: "e", 5: "e", 6: "ya", 7: "ye", 8: "e", 9: "a" };
      var ON = { 10: "a", 20: "ye", 30: "a", 40: "a", 50: "ye", 60: "a", 70: "e", 80: "e", 90: "a" };
      if (son) ek = BIR[son]; else if (onl) ek = ON[onl]; else if (s === 0) ek = "a"; else if (s % 1000) ek = "e"; else ek = "e";
      return (n < 0 ? "−" + (-n) : n) + "'" + ek;
    }
  };

  girisCiz();
  adresten();
})();
