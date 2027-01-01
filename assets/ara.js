// 🔍 Ana sayfa arama kutusu (09.12.2026, kullanıcı: öğrenci sitede aradığını bulsun).
// Sunucu yok: kitap dersleri (data/kitaplar.js), videolar (data/videos.csv) ve aşağıdaki sabit liste içinde arar.
// Veri ilk dokunuşta yüklenir. Aranan kelime hiçbir yere gönderilmez; sadece "arama kullanıldı" olayı sayılır.
// Menüdeki 🔍 (index.html#ara) bu kutuya getirir. Ayrıca kanal kartındaki resim son videonun resmi olur.
(function () {
  var form = document.getElementById("ara");
  if (!form) return;
  var giris = form.querySelector("[data-ara-giris]"), kutu = form.querySelector("[data-ara-sonuc]");
  var SURUM = (function () { var sc = document.currentScript, m = sc && /[?&]v=(\w+)/.exec(sc.src); return m ? m[1] : "1"; })();
  var LISTE_AD = { calc1: "Calculus 1", calc2: "Calculus 2", "calc1-soru": "Calculus Çalışma Soruları", "yks-tyt": "TYT", "yks-ayt": "AYT" };

  // Sabit kayıtlar: [ikon, tür, ad, ek arama kelimeleri, link]
  var SABIT = [
    ["📘", "Sayfa", "Kitaplar", "kitap fasikül pdf tyt ayt calculus", "kitaplar.html"],
    ["🌍", "Sayfa", "Uluslararası Sınavlar: ESAT, TMUA, TARA, SAT, AP Calculus", "uluslararası sınav esat tmua tara sat ap calculus ab bc yurt dışı ingiltere amerika hazırlık kitap", "sinavlar.html"],
    ["📝", "Sayfa", "Denemeler: TYT, AYT ve konu taramaları", "deneme sınavı tyt ayt konu tarama optik form net puan hesapla yks", "kitaplar.html#denemeler"],
    ["➗", "Sayfa", "TMUA Denemeleri", "tmua deneme sınavı paper uluslararası matematik mantık ispat ingiltere", "sinavlar.html#tmua"],
    ["📚", "Sayfa", "Dersler", "video konu anlatımı", "dersler.html"],
    ["⚡", "Sayfa", "Hızlı Test", "test soru puan konu testi doğru yanlış", "oyun.html"],
    ["📝", "Hızlı Test", "YKS testleri", "tyt ayt sınav", "oyun.html#yks"],
    ["🧭", "Hızlı Test", "Calculus'a Hazır mısın?", "üniversite hazırlık", "oyun.html"],
    ["📌", "Hızlı Test", "Zorlandıklarım", "yanlış kaçırdığım", "oyun.html#yks-zor"],
    ["🔴", "Sayfa", "Canlı Yarışma", "yarışma canlı", "canli.html"],
    ["🏕", "Sayfa", "Ders Çalışma Kampları", "kamp pomodoro birlikte çalış", "kamp.html"],
    ["🏛", "Sayfa", "Kampüsün İçinden", "odtü boğaziçi itü vize final", "kampus.html"],
    ["👤", "Sayfa", "Birebir Ders", "özel ders iletişim", "iletisim.html"],
    ["🧩", "Bulmaca", "Bulmacalar", "oyun bulmaca", "bulmaca.html"],
    ["📅", "Bulmaca", "Günün Bulmacası", "günlük", "bulmaca.html#gunluk"],
    ["🔢", "Bulmaca", "Sudoku", "", "bulmaca.html#sudoku"],
    ["🐧", "Bulmaca", "Kuzey'in Sudokusu", "sudoku kafes hesaplı", "bulmaca.html#ksudoku"],
    ["🔢", "Bulmaca", "EKOK–EBOB Kafesi", "ekok ebob", "bulmaca.html#ekok"],
    ["⚡", "Bulmaca", "Üs Kafesi", "üslü sayılar", "bulmaca.html#us"],
    ["🎯", "Bulmaca", "Kalan Kafesi", "bölme kalan", "bulmaca.html#kalan"],
    ["🧱", "Bulmaca", "Tuğla Duvarı", "işçi problemleri", "bulmaca.html#tugla"],
    ["💧", "Bulmaca", "Havuz", "havuz problemleri musluk", "bulmaca.html#havuz"],
    ["🚗", "Bulmaca", "Yol", "hareket problemleri hız", "bulmaca.html#yol"],
    ["💯", "Bulmaca", "Yüzde Blokları", "yüzde problemleri", "bulmaca.html#yuzde"],
    ["⚖️", "Bulmaca", "Terazi", "denklem", "bulmaca.html#terazi"],
    ["✖️", "Bulmaca", "Çarpım–Toplam", "çarpanlara ayırma ikinci derece", "bulmaca.html#carpim"],
    ["📏", "Bulmaca", "Mutlak Değer", "uzaklık", "bulmaca.html#uzaklik"],
    ["⚙️", "Bulmaca", "Fonksiyon Makinesi", "fonksiyon", "bulmaca.html#makine"],
    ["🧮", "Oyun", "Matematik Yolu", "oyun 1. sınıf 2. sınıf 3. sınıf ilkokul eldeli toplama çıkarma onluk bozma çarpma çarpım tablosu bölme kalanlı bölme para üstü kesir saat okuma çocuk aile", "matematik-yolu.html"],
    ["🧱", "Oyun", "Kesir Kulesi", "oyun kesir yüzde ondalık köklü üslü", "kule.html"],
    ["🖐", "Oyun", "Eşini Kap", "kesir yüzde üslü köklü mutlak değer logaritma trigonometri refleks kart eş değer", "kap.html#matematik"],
    ["🎨", "Oyun", "Eşini Kap – Karışık", "aile oyunu şekil simetri geometri türkçe eş anlamlı deyim dikkat görsel algı", "kap.html#karisik"],
    ["🔤", "Oyun", "Eşini Kap – İngilizce", "ingilizce kelime oyunu eş anlamlı zıt anlamlı düzensiz fiiller irregular verbs vocabulary", "kap.html#ingilizce"],
    ["🧒", "Oyun", "Küçüklere Eğitim", "ilkokul çocuk çocuklar için eğitici oyun matematik ingilizce 1. sınıf 2. sınıf 3. sınıf 4. sınıf", "bulmaca.html#kucuk"],
    ["🏔️", "Oyun", "Matematik Yolu: Lise", "oyun lise mutlak değer mutlak değerli denklem eşitsizlik uzaklık sayı doğrusu dağ zirve", "lise-yolu.html"],
    ["👑", "Oyun", "Word Path", "oyun ingilizce kelime yolu ezberleme vocabulary english kids çocuk ilkokul has have them they always never was were çoğul eksik harf cümle tamamlama aile saray", "word-path.html"],
    ["🐛", "Oyun", "Obur ile İngilizce", "oyun ingilizce kelime ezberleme vocabulary english kids çocuk ilkokul hayvanlar animals vücut always never sıklık was were katı sıvı gaz solid liquid dinleme okunuş cümle kurma they them has have", "obur-kelime.html"],
    ["🐴", "Oyun", "Küçük Kuzey: Kelime Adası", "oyun ingilizce kelime ezberleme vocabulary english kids penguen koşma zıplama platform harf avı hayvanlar animals mutfak yiyecekler food dinleme okunuş ilkokul 3. sınıf çocuk", "kucuk-kuzey.html#kelime"],
    ["🐦", "Oyun", "Küçük Kuzey: Beş Ada", "oyun penguen kedi pıtpıt koşma zıplama platform toplama çıkarma elde onluk bozma çarpma kule bölme paylaştırma kalan ritmik sayma saat para üstü kesir yarım çeyrek kuş orman deniz çarşı uzay adası ilkokul 1. sınıf 2. sınıf 3. sınıf çocuk", "bes-ada.html"],
    ["🐧", "Oyun", "Küçük Kuzey: Usta Adaları (zor)", "oyun penguen koşma zıplama platform eldeli toplama çıkarma onluk bozma çarpma bölme kalan dört işlem ritmik sayma saat okuma para üstü kesir problem kule adası yıldız adası üç basamaklı sayılar ilkokul 3. sınıf çocuk", "kucuk-kuzey.html"],
    ["🌈", "Oyun", "Obur'un Yolu", "oyun kesir kesirlerle toplama pizza eldeli toplama çıkarma onluk bozma çarpma çarpım tablosu bölme kalanlı bölme eşit paylaştırma onluk birlik para lira para üstü alışveriş ilkokul 3. sınıf ortaokul çocuk", "obur-yolu.html"],
    ["🐛", "Oyun", "Obur", "oyun kesir", "obur.html"],
    ["🐧", "Oyun", "Kuzey'in Macerası", "oyun penguen platform", "penguen.html"],
    ["⛏️", "Oyun", "Kuzey'in Madenleri", "oyun strateji", "madenler.html"],
    ["🧮", "Araç", "Hesap Makinesi", "bilimsel hesap makinesi basit işlem kök logaritma radyan derece", "hesap-makinesi.html#hesap"],
    ["📈", "Araç", "Grafik Çizici", "grafik çizici fonksiyon grafiği çiz sin cos parabol", "hesap-makinesi.html#grafik"],
    ["∫", "Araç", "Calculus Araçları", "türev teğet integral alan kök kesişim hesaplama calculus", "hesap-makinesi.html#calculus"],
    ["◯", "Araç", "Birim Çember", "birim çember sinüs kosinüs tanjant kotanjant açı radyan trigonometri", "hesap-makinesi.html#cember"],
    ["🗂", "Araç", "Formül ve Teorem Kartları", "formül teorem kart hatırlatma rolle ivt ara değer mean value türev integral koni hacim alan trigonometri", "hesap-makinesi.html#kart"],
    ["🎯", "Kitap", "Dikkat Puanı", "dikkat puanı puan kuzey testi tarama testi şık işaretle", "kitaplar.html#tyt/sayilar/kuzey"],
    ["🔥", "Oyun", "Kıvılcım", "oyun kart savaşı ejderha kahraman kül ayaz nane cıva", "kivilcim.html"],
    ["🐪", "Oyun", "Kervansaray", "oyun strateji kervan baharat", "kervansaray.html"],
    ["🗣", "Oyun", "Kelime Yarışması", "oyun kelime tanım harf takım parti çocuk", "kelime.html"],
    ["🤐", "Oyun", "Anlat Anlatabilirsen", "oyun yasak kelime anlatma takım parti", "anlat.html"],
    ["🙊", "Oyun", "Evet Deme Hayır De", "oyun evet hayır demek yasak soru tuzak kral yolu aile parti yılbaşı çocuk", "evet.html"],
    ["🏠", "Oyun", "Aile Oyunları", "oyun aile çocuk birlikte parti yılbaşı kelime", "aile.html"],
    ["🎙", "Oyun", "Bil Bakalım", "oyun kelime sunucu yarışma tanım harf aile çocuk", "bil.html"],
    ["🥧", "Oyun", "Dilim Dilim", "oyun bilgi yarışması genel kültür zar kategori soru tarih coğrafya sinema aile", "dilim.html"],
    ["💣", "Oyun", "Bam Bam", "oyun bomba bambam kelime ceza aile parti yılbaşı çocuk tik tak patlama", "bambam.html"],
    ["💬", "Sayfa", "Conversation · Karşılıklı Konuşma", "ingilizce konuşma köşesi telaffuz pronunciation dinleme tekrar repeat diyalog günlük konuşmalar kafe tanışma", "konusma.html#diyalog"],
    ["📖", "Sayfa", "Reading Aloud · Sesli Okuma", "günlük okuma yolu hikaye hikâyeler ingilizce sesli okuma diksiyon telaffuz pronunciation reading masal hikaye matematik ingilizcesi math english 50 seviye ielts toefl", "konusma.html#yol"],
    ["🗣", "Sayfa", "Speaking · Konuşma (Türkçeden İngilizce)", "kendin söyle ingilizce konuşma köşesi speaking cümle kurma çeviri türkçe ingilizce kalıp dilbilgisi grammar akıcılık fluency 50 seviye", "konusma.html#kendin"],
    ["🎲", "Oyun", "Masa Oyunları", "satranç go mangala xox reversi gomoku dokuz taş amiral battı gemi batırma battleship tuğla yolu", "masa.html"],
    ["🇬🇧", "Dil", "İngilizce kelimeler", "ingilizce english a1 a2 b1 b2 c1", "oyun.html#ingilizce"],
    ["🎯", "Dil", "IELTS · TOEFL", "ingilizce sınav", "oyun.html#en-sinav"],
    ["🇩🇪", "Dil", "Almanca kelimeler", "almanca deutsch", "oyun.html#almanca"],
    ["🇫🇷", "Dil", "Fransızca kelimeler", "fransızca français", "oyun.html#fransizca"],
    ["🇯🇵", "Dil", "Japonca kelimeler", "japonca hiragana", "oyun.html#japonca"],
    ["🇷🇺", "Dil", "Rusça kelimeler", "rusça", "oyun.html#rusca"],
    ["🎓", "Dil", "Bölüme Özel İngilizce", "ingilizce calculus ekonomi işletme mühendislik psikoloji siyaset", "oyun.html#en-bolume-ozel"]
  ];

  // Türkçe harfleri sadeleştir: "Türev" → "turev", "EBOB" → "ebob"
  function sade(t) {
    return String(t).toLocaleLowerCase("tr").replace(/[ıİ]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u")
      .replace(/ö/g, "o").replace(/ç/g, "c").replace(/[âà]/g, "a").replace(/[îì]/g, "i").replace(/[ûù]/g, "u")
      .replace(/[–—\-·,.:;!?()'’"]/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var KAYIT = SABIT.map(function (r) { return { ikon: r[0], tur: r[1], ad: r[2], ek: r[3], link: r[4], oncelik: 1 }; });
  var yuklendi = null;

  // Calculus kitapları İngilizce adlı: Türkçe aramada da çıksın
  var ESANLAM = [[/limit/i, "limit süreklilik"], [/continu/i, "süreklilik"], [/derivativ|differentia/i, "türev"], [/integra/i, "integral"],
    [/tangent/i, "teğet"], [/vector/i, "vektör"], [/optimi/i, "optimizasyon"], [/space|plane/i, "uzay düzlem"]];
  function tr(ad) { return ESANLAM.filter(function (e) { return e[0].test(ad); }).map(function (e) { return e[1]; }).join(" "); }

  function csvSatirlar(t) {
    var sat = [], alan = "", satir = [], tirnak = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (tirnak) { if (c === '"') { if (t[i + 1] === '"') { alan += '"'; i++; } else tirnak = false; } else alan += c; }
      else if (c === '"') tirnak = true;
      else if (c === ",") { satir.push(alan); alan = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; satir.push(alan); sat.push(satir); satir = []; alan = ""; }
      else alan += c;
    }
    if (alan || satir.length) { satir.push(alan); sat.push(satir); }
    return sat;
  }

  var videolar = fetch("data/videos.csv?v=" + SURUM).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
    var s = csvSatirlar(t).slice(1).filter(function (r) { return r.length >= 4 && r[3]; });
    // Kanal kartı: son eklenen videonun resmi
    var son = s[s.length - 1], img = document.querySelector("[data-son-video]");
    if (son && img && /^[\w-]{11}$/.test(son[3])) img.src = "https://i.ytimg.com/vi/" + son[3] + "/mqdefault.jpg";
    return s;
  }).catch(function () { return []; });

  function yukle() {
    if (yuklendi) return yuklendi;
    var kitap = window.KK_KITAPLAR ? Promise.resolve() : new Promise(function (ok) {
      var sc = document.createElement("script");
      sc.src = "data/kitaplar.js?v=" + SURUM; sc.onload = ok; sc.onerror = ok;
      document.head.appendChild(sc);
    });
    yuklendi = Promise.all([kitap, videolar]).then(function (son) {
      var K = window.KK_KITAPLAR;
      if (K && K.raflar) K.raflar.forEach(function (raf) {
        (raf.kitaplar || []).forEach(function (k) {
          var kok = "kitaplar.html#" + raf.id + "/" + k.id;
          KAYIT.push({ ikon: raf.ikon || "📘", tur: "Kitap", ad: k.ad, ek: (raf.kisa || raf.ad || "") + " " + tr(k.ad), link: kok, oncelik: 2 });
          (k.bolumler || []).forEach(function (b) {
            (b.dersler || []).forEach(function (d) {
              KAYIT.push({ ikon: "📖", tur: (raf.kisa || "Kitap") + " · " + d.no, ad: d.ad, ek: b.ad + " " + k.ad + " " + tr(d.ad + " " + b.ad + " " + k.ad), link: kok + "/" + d.no, oncelik: 3 });
            });
          });
        });
      });
      son[1].forEach(function (r) {
        KAYIT.push({ ikon: "🎥", tur: "Video · " + (LISTE_AD[r[0]] || r[0]), ad: r[2], ek: "", link: "ders.html?liste=" + encodeURIComponent(r[0]) + "#v=" + r[3], oncelik: 4 });
      });
      KAYIT.forEach(function (k) { k.s = sade(k.ad); k.t = sade(k.ad + " " + k.ek + " " + k.tur); });
    });
    return yuklendi;
  }

  function bul(q) {
    var p = sade(q).split(" ").filter(Boolean);
    if (!p.length) return [];
    return KAYIT.filter(function (k) { return k.t && p.every(function (w) { return k.t.indexOf(w) >= 0; }); })
      .map(function (k) {
        var puan = k.oncelik * 10;
        if (k.s.indexOf(p[0]) === 0) puan -= 6; else if (k.s.indexOf(" " + p[0]) >= 0) puan -= 4; else if (k.s.indexOf(p[0]) >= 0) puan -= 2;
        return { k: k, puan: puan };
      })
      .sort(function (a, b) { return a.puan - b.puan; })
      .slice(0, 8).map(function (x) { return x.k; });
  }

  var sayildi = false;
  function goster() {
    var q = giris.value;
    if (!q.trim()) { kutu.hidden = true; kutu.innerHTML = ""; return; }
    yukle().then(function () {
      if (giris.value !== q) return;
      var l = bul(q);
      kutu.innerHTML = l.length ? l.map(function (k, i) {
        return '<a class="ara-satir" role="option" href="' + esc(k.link) + '"' + (i === 0 ? ' data-ilk' : "") + '><span class="ara-ikon">' + k.ikon +
          '</span><span><strong>' + esc(k.ad) + "</strong><small>" + esc(k.tur) + "</small></span></a>";
      }).join("") : '<p class="ara-yok">Bulunamadı. Başka bir kelime dene: "türev", "EKOK", "fonksiyon"…</p>';
      kutu.hidden = false;
      if (!sayildi && window.KK_SAY) { sayildi = true; window.KK_SAY("ara/kullandi", "Ana sayfa arama kullanıldı"); }
    });
  }

  giris.addEventListener("focus", yukle);
  giris.addEventListener("input", goster);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ilk = kutu.querySelector("[data-ilk]");
    if (ilk) location.href = ilk.getAttribute("href");
  });
  giris.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { giris.value = ""; goster(); }
    if (e.key === "ArrowDown") { var a = kutu.querySelector("a"); if (a) { e.preventDefault(); a.focus(); } }
  });
  kutu.addEventListener("keydown", function (e) {
    var a = document.activeElement;
    if (e.key === "ArrowDown" && a.nextElementSibling) { e.preventDefault(); a.nextElementSibling.focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); (a.previousElementSibling || giris).focus(); }
  });
  document.addEventListener("click", function (e) { if (!form.contains(e.target)) kutu.hidden = true; });

  // Menüdeki 🔍: index.html#ara → kutuya git
  function hashBak() {
    if (location.hash === "#ara") {
      var git = function () {
        var ust = document.querySelector(".topbar"), h = ust && getComputedStyle(ust).position !== "static" ? ust.offsetHeight : 0;
        window.scrollTo(0, Math.max(0, form.getBoundingClientRect().top + window.pageYOffset - h - 12));
      };
      git(); giris.focus({ preventScroll: true });
      setTimeout(git, 350); // resimler yüklenince yer kayabilir
    }
  }
  window.addEventListener("hashchange", hashBak);
  hashBak();
})();
