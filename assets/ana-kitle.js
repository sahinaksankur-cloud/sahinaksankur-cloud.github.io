// Ana sayfa: kişiye özel karşılama (SITE-MASTER-PLAN 4, kullanıcı 06.12.2026).
// İlk girişte "Sen hangisisin?" (lise · sınav · üniversite · dil). Seçim cihazda: localStorage "kk-kitle-v1".
// Seçince: "Buradan başla" kutuları gelir. (Alttaki bölüm butonlarının sırası ana-liste.js'te, tıklamaya göre.)
(function () {
  var DEPO = "kk-kitle-v1";
  var KITLE = {
    lise: {
      ad: "🏫 Lise", baslik: "Buradan başla",
      hero: "Lisede okuyan öğrenciler için matematik.",
      metin: "Okul derslerine destek: konu konu anlatım, kitaplar ve kısa testler. Ücretsiz, kayıt yok.",
      baglar: [
        ["📐", "Altyapını Ölç", "Eksiğin hangi konuda? 10 soruda gör", "altyapi.html"],
        ["📗", "TYT Kitapları", "Sayılar ve temel konular, ders ders", "kitaplar.html#tyt"],
        ["📘", "AYT Kitapları", "Fonksiyonlar, Polinomlar, Parabol ve fazlası", "kitaplar.html#ayt"],
        ["🎥", "Konu Anlatımı", "Lise matematiği videoları ve notları", "ders.html?liste=yks-ayt"],
        ["⚡", "Hızlı Test", "Her dersin kısa testi, puanın birikir", "oyun.html#yks"],
        ["🧩", "Bulmacalar", "13 bulmaca (Sudoku dahil) + Günün Bulmacası: oyna, düşün, öğren", "bulmaca.html"],
        ["🏕", "Ders Çalışma Kampı", "Her gün birlikte çalış: 08:00 · 13:00 · 19:00", "kamp.html"]
      ]
    },
    sinav: {
      // 18.12.2026 kullanıcı: önce iki kutu, Ulusal (TYT · AYT) ve Uluslararası (ESAT, TMUA, TARA, SAT, AP Calculus); dokununca alt kutular.
      ad: "🎯 Sınava hazırlık", baslik: "Buradan başla", geri: "← Sınavlar",
      hero: "Sınava hazırlanan öğrenciler için matematik.",
      metin: "TYT, AYT ve uluslararası sınavlar: kitaplar, denemeler, testler ve her gün canlı yarışma. Ücretsiz, kayıt yok.",
      baglar: [
        ["📐", "Altyapını Ölç", "Netlerin neden artmıyor? Temelini kontrol et", "altyapi.html"],
        ["🇹🇷", "Ulusal Sınavlar", "TYT · AYT: kitaplar, denemeler, konu testleri", "kitaplar.html#tyt", "ulusal"],
        ["🌍", "Uluslararası Sınavlar", "ESAT · TMUA · TARA · SAT · AP Calculus", "sinavlar.html", "uluslararasi"],
        ["🔴", "Canlı Yarışma", "Her gün YKS yarışması, herkes aynı soruları çözer", "canli.html"],
        ["🧩", "Bulmacalar", "Kuzey'in Sudokusu, EKOK–EBOB, işçi-havuz, yüzde, terazi…", "bulmaca.html"],
        ["🏕", "Ders Çalışma Kampı", "Pomodoro düzeniyle birlikte çalış", "kamp.html"]
      ],
      alt: {
        ulusal: { baslik: "🇹🇷 Ulusal Sınavlar · TYT · AYT", baglar: [
          ["📗", "TYT Kitapları", "Temel matematik, ders ders", "kitaplar.html#tyt"],
          ["📘", "AYT Kitapları", "İleri matematik, ders ders", "kitaplar.html#ayt"],
          ["📝", "Denemeler", "TYT ve AYT denemesi, konu taramaları", "kitaplar.html#denemeler"],
          ["⚡", "Sınava Hazır mısın?", "TYT–AYT konu testleri", "oyun.html#yks"]
        ] },
        uluslararasi: { baslik: "🌍 Uluslararası Sınavlar", baglar: [
          ["⚙️", "ESAT", "Mathematics 1 kitabı", "sinavlar.html#esat"],
          ["➗", "TMUA", "5 deneme: gerçek sınav düzeninde, süreli", "sinavlar.html#tmua"],
          ["🧠", "TARA", "Problem Solving ve Critical Thinking kitapları", "sinavlar.html#tara"],
          ["🇺🇸", "SAT", "SAT Math kitabı", "sinavlar.html#sat"],
          ["📐", "AP Calculus", "AB · BC: Calculus kitabından yalnız AP dersleri", "sinavlar.html#ap"]
        ] }
      }
    },
    uni: {
      ad: "🎓 Üniversite", baslik: "Buradan başla",
      hero: "Üniversitede okuyan öğrenciler için matematik.",
      metin: "Calculus 1–2 konu anlatımı, kitap, vize–final hazırlığı ve okuluna özel köşe. Ücretsiz, kayıt yok.",
      baglar: [
        ["📐", "Altyapını Ölç", "Calculus için cebirin yeterli mi?", "altyapi.html"],
        ["🎥", "Calculus 1", "Limit, türev, integral: konu anlatımı", "ders.html?liste=calc1"],
        ["🎥", "Calculus 2", "İntegral teknikleri, seriler", "ders.html?liste=calc2"],
        ["📕", "Calculus Kitabı", "Ders ders PDF ve çalışma soruları", "kitaplar.html#universite"],
        ["🏛", "Kampüsün İçinden", "Okuluna özel vize–final hazırlığı", "kampus.html"],
        ["🧭", "Calculus'a Hazır mısın?", "Kısa testlerle kendini dene", "oyun.html"]
      ]
    },
    // 07.12.2026 kullanıcı: dil seçenekleri de ana sayfada bir kart olsun, resmi canlı ve renkli
    dil: {
      // 13.12.2026 kullanıcı: önce yalnız diller; İngilizceye dokununca aynı boyutta beceri kutuları (Vocabulary, Speaking …).
      ad: "🌍 Diller", baslik: "Buradan başla",
      hero: "Dil öğrenenler için kelime ve konuşma çalışması.",
      metin: "İngilizce, Almanca, Fransızca, Japonca ve Rusça: kelime kartları, testler, İngilizcede konuşma ve sesli okuma. Ücretsiz, kayıt yok.",
      baglar: [
        ["🇬🇧", "İngilizce", "Kelime, konuşma, sesli okuma, IELTS · TOEFL", "oyun.html#ingilizce", "en"],
        ["🇩🇪", "Almanca", "A1–C1, 1.500 kelime", "oyun.html#almanca"],
        ["🇫🇷", "Fransızca", "A1–C1, 1.500 kelime", "oyun.html#fransizca"],
        ["🇯🇵", "Japonca", "N5–N1, 1.850 kelime, hiragana ve okunuşuyla", "oyun.html#japonca"],
        ["🇷🇺", "Rusça", "A1–C1, 1.500 kelime, okunuşuyla", "oyun.html#rusca"]
      ],
      alt: {
        en: { baslik: "🇬🇧 İngilizce", baglar: [
          ["📇", "Vocabulary · Kelime", "A1–C1, 1.500 kelime: kartlar, testler, zorlandığın kelimeler", "oyun.html#ingilizce"],
          ["🗣", "Speaking · Konuşma", "Türkçe cümleyi gör, İngilizcesini kendin kur ve söyle: 50 seviye", "konusma.html#kendin"],
          ["💬", "Conversation · Karşılıklı Konuşma", "Kafede, tanışırken…: rolünü seç, karşılıklı konuş", "konusma.html#diyalog"],
          ["📖", "Reading Aloud · Sesli Okuma", "Her gün bir metni sesli oku, telaffuzun yeşil–kırmızı görünür: masallar ya da matematik", "konusma.html#yol"],
          ["🎯", "IELTS · TOEFL", "Akademik kelimeler, grafik anlatma, kampüs ve ders dili", "oyun.html#en-sinav"],
          ["🎓", "English for Your Major · Bölüme Özel", "Calculus, Ekonomi, İşletme, Mühendislik, Psikoloji, Siyaset Bilimi", "oyun.html#en-bolume-ozel"]
        ] }
      }
    }
  };
  var $ = function (s) { return document.querySelector(s); };
  var sec = $("[data-kitle-sec]"), senin = $("[data-senin-icin]");
  var hBaslik = $("[data-karsilama-baslik]"), hMetin = $("[data-karsilama-metin]"), hFoto = $(".karsilama-foto"), soru = $("[data-kitle-soru]");
  if (!sec || !senin) return;
  // 11.12.2026 kullanıcı: büyük başlık ve fotoğraf kalktı; varsa (eski sayfa) yine değişir.
  var ilkBaslik = hBaslik ? hBaslik.innerHTML : "", ilkMetin = hMetin ? hMetin.innerHTML : "";

  function oku() { try { return localStorage.getItem(DEPO) || ""; } catch (e) { return ""; } }
  function yaz(k) { try { if (k) localStorage.setItem(DEPO, k); else localStorage.removeItem(DEPO); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // 06.12.2026 kullanıcı: seçince büyük resim ve başlık o kitleninki olur; üç kart hep aynı boyutta görünür,
  // seçilen çerçeveli; başka karta dokunmak seçimi değiştirir.
  function goster(k) {
    var K = KITLE[k];
    document.body.setAttribute("data-kitle", K ? k : "");
    senin.hidden = !K;
    if (hBaslik) hBaslik.innerHTML = K ? esc(K.hero) : ilkBaslik;
    if (hMetin) hMetin.innerHTML = K ? esc(K.metin) : ilkMetin;
    if (hFoto) hFoto.setAttribute("data-foto", K ? k : "karsilama");
    if (soru) soru.innerHTML = K ? 'Sen hangisisin? <small>Değiştirmek için başka karta dokun.</small>' : "Sen hangisisin?";
    sec.querySelectorAll("[data-kitle]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-kitle") === k ? "true" : "false"); });
    if (!K) return;
    altAc(K, null);
  }

  // İkinci adım (dil kartında İngilizce → beceri kutuları; sınav kartında Ulusal / Uluslararası). Kutunun 5. elemanı alt listenin adı.
  function altAc(K, a) {
    var A = a && K.alt && K.alt[a];
    var bas = $("[data-senin-baslik]");
    if (A) bas.innerHTML = '<button type="button" class="senin-geri" data-senin-geri>' + esc(K.geri || "← Diller") + '</button> ' + esc(A.baslik);
    else bas.textContent = K.baslik;
    $("[data-senin-baglar]").innerHTML = (A ? A.baglar : K.baglar).map(function (b) {
      var ic = '<span class="senin-ikon">' + b[0] + '</span><span><strong>' + esc(b[1]) + '</strong><small>' + esc(b[2]) + "</small></span>";
      return b[4] && K.alt && K.alt[b[4]] ? '<a class="senin-bag" href="' + b[3] + '" data-senin-alt="' + b[4] + '">' + ic + "</a>"
        : '<a class="senin-bag" href="' + b[3] + '">' + ic + "</a>";
    }).join("");
  }
  senin.addEventListener("click", function (e) {
    var K = KITLE[oku()];
    if (!K) return;
    var g = e.target.closest("[data-senin-geri]"), b = e.target.closest("[data-senin-alt]");
    if (g) { altAc(K, null); return; }
    if (b) {
      e.preventDefault();
      var on = oku() === "dil" ? "dil-alt/" : oku() + "-alt/";  // sınav kartı: olay/sinav-alt/<id>
      if (window.KK_SAY) window.KK_SAY(on + b.getAttribute("data-senin-alt"), "Ana sayfa alt kutu: " + b.getAttribute("data-senin-alt"));
      if (oku() === "sinav") try { localStorage.setItem("kk-kitle-alt", b.getAttribute("data-senin-alt")); } catch (x) {}  // ulusal | uluslararasi: Formül Kartları
      altAc(K, b.getAttribute("data-senin-alt"));
    }
  });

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
