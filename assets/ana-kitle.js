// Ana sayfa: kişiye özel karşılama (SITE-MASTER-PLAN 4, kullanıcı 06.12.2026).
// İlk girişte "Sen hangisisin?" (lise · sınav · üniversite). Seçim cihazda: localStorage "kk-kitle-v1".
// Seçince: "Senin için" kutuları gelir, o kitlenin bölümleri (data-icin) öne alınır; diğerleri kaybolmaz, aşağıda kalır.
(function () {
  var DEPO = "kk-kitle-v1";
  var KITLE = {
    lise: {
      ad: "🏫 Lise", baslik: "Lisede okuyan öğrenciler için",
      baglar: [
        ["📗", "TYT Kitapları", "Sayılar ve temel konular, ders ders", "kitaplar.html#tyt"],
        ["📘", "AYT Kitapları", "Fonksiyonlar, Polinomlar, Parabol ve fazlası", "kitaplar.html#ayt"],
        ["🎥", "Konu Anlatımı", "Lise matematiği videoları ve notları", "ders.html?liste=yks-ayt"],
        ["⚡", "Hızlı Test", "Her dersin kısa testi, puanın birikir", "oyun.html#yks"],
        ["🏕", "Ders Çalışma Kampı", "Her gün birlikte çalış: 08:00 · 13:00 · 19:00", "kamp.html"]
      ]
    },
    sinav: {
      ad: "🎯 Sınava hazırlık", baslik: "Sınava hazırlanan öğrenciler için",
      baglar: [
        ["📝", "Sınava Hazır mısın?", "TYT–AYT konu testleri", "oyun.html#yks"],
        ["📗", "TYT Kitapları", "Temel matematik, ders ders", "kitaplar.html#tyt"],
        ["📘", "AYT Kitapları", "İleri matematik, ders ders", "kitaplar.html#ayt"],
        ["🔴", "Canlı Yarışma", "Her gün YKS yarışması, herkes aynı soruları çözer", "canli.html"],
        ["🏕", "Ders Çalışma Kampı", "Pomodoro düzeniyle birlikte çalış", "kamp.html"]
      ]
    },
    uni: {
      ad: "🎓 Üniversite", baslik: "Üniversitede okuyan öğrenciler için",
      baglar: [
        ["🎥", "Calculus 1", "Limit, türev, integral: konu anlatımı", "ders.html?liste=calc1"],
        ["🎥", "Calculus 2", "İntegral teknikleri, seriler", "ders.html?liste=calc2"],
        ["📕", "Calculus Kitabı", "Ders ders PDF ve çalışma soruları", "kitaplar.html#universite"],
        ["🏛", "Kampüsün İçinden", "Okuluna özel vize–final hazırlığı", "kampus.html"],
        ["🧭", "Calculus'a Hazır mısın?", "Kısa testlerle kendini dene", "oyun.html"]
      ]
    }
  };
  var $ = function (s) { return document.querySelector(s); };
  var sec = $("[data-kitle-sec]"), senin = $("[data-senin-icin]"), durum = $("[data-kitle-durum]");
  var kutu = $(".ana-bolumler");
  if (!sec || !senin || !kutu) return;
  var ilkSira = Array.prototype.slice.call(kutu.children);

  function oku() { try { return localStorage.getItem(DEPO) || ""; } catch (e) { return ""; } }
  function yaz(k) { try { if (k) localStorage.setItem(DEPO, k); else localStorage.removeItem(DEPO); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function goster(k) {
    var K = KITLE[k];
    document.body.setAttribute("data-kitle", K ? k : "");
    sec.hidden = !!K;
    senin.hidden = !K;
    durum.hidden = !K;
    if (!K) {
      ilkSira.forEach(function (e) { kutu.appendChild(e); });
      return;
    }
    durum.innerHTML = "Sayfa senin için düzenlendi: <strong>" + esc(K.ad) + "</strong> · <button type=\"button\" class=\"kitle-degistir\">değiştir</button>";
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
    yaz(b.getAttribute("data-kitle"));
    goster(b.getAttribute("data-kitle"));
    senin.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  durum.addEventListener("click", function (e) {
    if (!e.target.closest(".kitle-degistir")) return;
    yaz("");
    goster("");
    sec.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  goster(oku());
})();
