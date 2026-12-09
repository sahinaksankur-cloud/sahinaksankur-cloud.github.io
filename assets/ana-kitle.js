// Ana sayfa: kişiye özel karşılama (SITE-MASTER-PLAN 4, kullanıcı 06.12.2026).
// İlk girişte "Sen hangisisin?" (lise · sınav · üniversite · dil). Seçim cihazda: localStorage "kk-kitle-v1".
// Seçince: "Senin için" kutuları gelir, o kitlenin bölümleri (data-icin) öne alınır; diğerleri kaybolmaz, aşağıda kalır.
(function () {
  var DEPO = "kk-kitle-v1";
  var KITLE = {
    lise: {
      ad: "🏫 Lise", baslik: "Buradan başla",
      hero: "Lisede okuyan öğrenciler için matematik.",
      metin: "Okul derslerine destek: konu konu anlatım, kitaplar ve kısa testler. Ücretsiz, kayıt yok.",
      baglar: [
        ["📗", "TYT Kitapları", "Sayılar ve temel konular, ders ders", "kitaplar.html#tyt"],
        ["📘", "AYT Kitapları", "Fonksiyonlar, Polinomlar, Parabol ve fazlası", "kitaplar.html#ayt"],
        ["🎥", "Konu Anlatımı", "Lise matematiği videoları ve notları", "ders.html?liste=yks-ayt"],
        ["⚡", "Hızlı Test", "Her dersin kısa testi, puanın birikir", "oyun.html#yks"],
        ["🧩", "Bulmacalar", "13 bulmaca (Sudoku dahil) + Günün Bulmacası: oyna, düşün, öğren", "bulmaca.html"],
        ["🏕", "Ders Çalışma Kampı", "Her gün birlikte çalış: 08:00 · 13:00 · 19:00", "kamp.html"]
      ]
    },
    sinav: {
      ad: "🎯 Sınava hazırlık", baslik: "Buradan başla",
      hero: "Sınava hazırlanan öğrenciler için matematik.",
      metin: "TYT ve AYT konuları, kitaplar, testler ve her gün canlı yarışma. Ücretsiz, kayıt yok.",
      baglar: [
        ["📝", "Sınava Hazır mısın?", "TYT–AYT konu testleri", "oyun.html#yks"],
        ["📗", "TYT Kitapları", "Temel matematik, ders ders", "kitaplar.html#tyt"],
        ["📘", "AYT Kitapları", "İleri matematik, ders ders", "kitaplar.html#ayt"],
        ["🔴", "Canlı Yarışma", "Her gün YKS yarışması, herkes aynı soruları çözer", "canli.html"],
        ["🧩", "Bulmacalar", "Kuzey'in Sudokusu, EKOK–EBOB, işçi-havuz, yüzde, terazi…", "bulmaca.html"],
        ["🏕", "Ders Çalışma Kampı", "Pomodoro düzeniyle birlikte çalış", "kamp.html"]
      ]
    },
    uni: {
      ad: "🎓 Üniversite", baslik: "Buradan başla",
      hero: "Üniversitede okuyan öğrenciler için matematik.",
      metin: "Calculus 1–2 konu anlatımı, kitap, vize–final hazırlığı ve okuluna özel köşe. Ücretsiz, kayıt yok.",
      baglar: [
        ["🎥", "Calculus 1", "Limit, türev, integral: konu anlatımı", "ders.html?liste=calc1"],
        ["🎥", "Calculus 2", "İntegral teknikleri, seriler", "ders.html?liste=calc2"],
        ["📕", "Calculus Kitabı", "Ders ders PDF ve çalışma soruları", "kitaplar.html#universite"],
        ["🏛", "Kampüsün İçinden", "Okuluna özel vize–final hazırlığı", "kampus.html"],
        ["🧭", "Calculus'a Hazır mısın?", "Kısa testlerle kendini dene", "oyun.html"]
      ]
    },
    // 07.12.2026 kullanıcı: dil seçenekleri de ana sayfada bir kart olsun, resmi canlı ve renkli
    dil: {
      ad: "🌍 Diller", baslik: "Buradan başla",
      hero: "Dil öğrenenler için kelime çalışması.",
      metin: "İngilizce, Almanca, Fransızca, Japonca ve Rusça: kelime kartları, testler ve zorlandığın kelimeler. Ücretsiz, kayıt yok.",
      baglar: [
        ["🇬🇧", "İngilizce", "A1–C1, 1.500 kelime", "oyun.html#ingilizce"],
        ["🎯", "IELTS · TOEFL", "Akademik kelimeler, grafik anlatma, kampüs ve ders dili", "oyun.html#en-sinav"],
        ["🇩🇪", "Almanca", "A1–C1, 1.500 kelime", "oyun.html#almanca"],
        ["🇫🇷", "Fransızca", "A1–C1, 1.500 kelime", "oyun.html#fransizca"],
        ["🇯🇵", "Japonca", "N5–N1, 1.850 kelime, hiragana ve okunuşuyla", "oyun.html#japonca"],
        ["🇷🇺", "Rusça", "A1–A2, 600 kelime, okunuşuyla", "oyun.html#rusca"],
        ["🎓", "Bölüme Özel İngilizce", "Calculus, Ekonomi, İşletme, Mühendislik, Psikoloji, Siyaset Bilimi", "oyun.html#en-bolume-ozel"]
      ]
    }
  };
  var $ = function (s) { return document.querySelector(s); };
  var sec = $("[data-kitle-sec]"), senin = $("[data-senin-icin]");
  var kutu = $(".ana-bolumler");
  var hBaslik = $("[data-karsilama-baslik]"), hMetin = $("[data-karsilama-metin]"), hFoto = $(".karsilama-foto"), soru = $("[data-kitle-soru]");
  if (!sec || !senin || !kutu || !hBaslik) return;
  var ilkSira = Array.prototype.slice.call(kutu.children);
  var ilkBaslik = hBaslik.innerHTML, ilkMetin = hMetin.innerHTML;

  function oku() { try { return localStorage.getItem(DEPO) || ""; } catch (e) { return ""; } }
  function yaz(k) { try { if (k) localStorage.setItem(DEPO, k); else localStorage.removeItem(DEPO); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // 06.12.2026 kullanıcı: seçince büyük resim ve başlık o kitleninki olur; üç kart hep aynı boyutta görünür,
  // seçilen çerçeveli; başka karta dokunmak seçimi değiştirir.
  function goster(k) {
    var K = KITLE[k];
    document.body.setAttribute("data-kitle", K ? k : "");
    senin.hidden = !K;
    hBaslik.innerHTML = K ? esc(K.hero) : ilkBaslik;
    hMetin.innerHTML = K ? esc(K.metin) : ilkMetin;
    if (hFoto) hFoto.setAttribute("data-foto", K ? k : "karsilama");
    if (soru) soru.innerHTML = K ? 'Sen hangisisin? <small>Değiştirmek için başka karta dokun.</small>' : "Sen hangisisin?";
    sec.querySelectorAll("[data-kitle]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-kitle") === k ? "true" : "false"); });
    if (!K) {
      ilkSira.forEach(function (e) { kutu.appendChild(e); });
      return;
    }
    $("[data-senin-baslik]").textContent = K.baslik;
    $("[data-senin-baglar]").innerHTML = K.baglar.map(function (b) {
      return '<a class="senin-bag" href="' + b[3] + '"><span class="senin-ikon">' + b[0] + '</span><span><strong>' + esc(b[1]) +
        '</strong><small>' + esc(b[2]) + "</small></span></a>";
    }).join("");
    // Bu kitlenin bölümleri öne (ilk sırayı koruyarak), diğerleri arkaya
    var on = [], arka = [];
    ilkSira.forEach(function (e) { ((e.getAttribute("data-icin") || "").split(" ").indexOf(k) >= 0 ? on : arka).push(e); });
    on.concat(arka).forEach(function (e) { kutu.appendChild(e); });
  }

  sec.addEventListener("click", function (e) {
    var b = e.target.closest("[data-kitle]");
    if (!b) return;
    var k = b.getAttribute("data-kitle");
    if (window.KK_SAY) window.KK_SAY("kitle/" + k, "Ana sayfa kitle seçimi: " + k);
    var ilk = !oku();
    yaz(k);
    goster(k);
    if (ilk) senin.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  goster(oku());
})();

// 10.12.2026 kullanıcı: "Sen hangisisin?" yanında tanıtım videosu (YouTube, Kuzey Kampüs kanalı).
// YouTube ancak düğmeye dokununca yüklenir (youtube-nocookie); pencere Esc, ✕ ya da dışına dokununca kapanır.
(function () {
  var btn = document.querySelector("[data-tanitim]");
  if (!btn) return;
  var perde;
  function kapat() { if (perde) { perde.remove(); perde = null; document.removeEventListener("keydown", tus); btn.focus(); } }
  function tus(e) { if (e.key === "Escape") kapat(); }
  btn.addEventListener("click", function () {
    if (perde) return;
    perde = document.createElement("div");
    perde.className = "tanitim-perde";
    perde.setAttribute("role", "dialog"); perde.setAttribute("aria-modal", "true"); perde.setAttribute("aria-label", "Siteyi 1 dakikada tanı");
    perde.innerHTML = '<div class="tanitim-kutu"><button type="button" class="tanitim-kapat" aria-label="Kapat">✕</button>' +
      '<div class="tanitim-video"><iframe src="https://www.youtube-nocookie.com/embed/' + btn.getAttribute("data-tanitim") +
      '?autoplay=1&rel=0&playsinline=1" title="Kuzey Kampüs\'ü 1 dakikada tanı" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></div>';
    perde.addEventListener("click", function (e) { if (e.target === perde || e.target.classList.contains("tanitim-kapat")) kapat(); });
    document.body.appendChild(perde);
    document.addEventListener("keydown", tus);
    perde.querySelector(".tanitim-kapat").focus();
    if (window.KK_SAY) window.KK_SAY("olay/tanitim/izle", "Tanıtım videosu açıldı");
  });
})();
