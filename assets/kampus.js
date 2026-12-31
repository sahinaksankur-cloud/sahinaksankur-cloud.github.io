/* Kampüsün İçinden: dersler (Calculus). Yeni ders = DERSLER'e yeni kayıt + sayfada <section data-kampus-ders="id">.
   Liste yayına girince ilgili kaydın hazir: true yapılır; o zaman düğme oynatma listesini açar. */
(function () {
  var OKULLAR = [
    { id: "odtu", ad: "ODTÜ", tur: "acik" },
    { id: "bogazici", ad: "Boğaziçi", tur: "acik" },
    { id: "itu", ad: "İTÜ", tur: "test" },
    { id: "bilkent", ad: "Bilkent", tur: "acik" },
    { id: "diger", ad: "Başka okul", tur: "" }
  ];
  var TURLER = {
    acik: { ad: "Açık uçlu", bilgi: "Çözümünü adım adım yazdığın sınavlar" },
    test: { ad: "Test", bilgi: "Çoktan seçmeli sınavlar" }
  };
  var DERSLER = {
    calculus: [
      { id: "vize1", ad: "1. Vize", acik: { liste: "PLQzNVwZtrnjM", hazir: false }, test: { liste: "PLdk7e47-wQxc", hazir: false } },
      { id: "vize2", ad: "2. Vize", acik: { liste: "PLTyTUAb_8-Gc", hazir: false }, test: { liste: "PLJJyvpCPzvxo", hazir: false } },
      { id: "final", ad: "Final", acik: { liste: "PLRYj2ph7DxwQ", hazir: false }, test: { liste: "PLPdNnkZ4pn74", hazir: false } }
    ]
  };
  var ANAHTAR = "kk-kampus-okul";
  function oku() { try { return localStorage.getItem(ANAHTAR) || ""; } catch (e) { return ""; } }
  function yaz(v) { try { localStorage.setItem(ANAHTAR, v); } catch (e) {} }

  document.querySelectorAll("[data-kampus-ders]").forEach(function (kok) {
    var sinavlar = DERSLER[kok.getAttribute("data-kampus-ders")];
    if (!sinavlar) return;
    var okul = OKULLAR.filter(function (o) { return o.id === oku(); })[0] || null;
    var sinav = sinavlar[0];
    var okulKutu = kok.querySelector("[data-okullar]");
    var sekmeKutu = kok.querySelector("[data-sinavlar]");
    var panel = kok.querySelector("[data-panel]");

    function kart(tur) {
      var t = TURLER[tur], l = sinav[tur], secili = okul && okul.tur === tur;
      return '<article class="card kampus-liste' + (secili ? " secili" : "") + '">' +
        (secili ? '<span class="badge">' + okul.ad + " bu türde</span>" : "") +
        "<h3>" + t.ad + "</h3><p>" + t.bilgi + "</p>" +
        '<div class="kampus-satir"><span>▶ Canlı yayın çözümleri</span>' +
        (l.hazir
          ? '<a class="btn primary" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list=' + l.liste + '">Listeyi aç</a>'
          : '<span class="kampus-bekle">Hazırlık aşamasında</span>') + "</div>" +
        '<div class="kampus-satir"><span>✍️ Chapter chapter sorular</span><span class="kampus-bekle">Hazırlık aşamasında</span></div></article>';
    }
    function ciz() {
      okulKutu.innerHTML = OKULLAR.map(function (o) {
        return '<button type="button" class="btn" data-okul="' + o.id + '" aria-pressed="' + (okul === o) + '">' + o.ad + "</button>";
      }).join("");
      sekmeKutu.innerHTML = sinavlar.map(function (s) {
        return '<button type="button" role="tab" data-sinav="' + s.id + '" aria-selected="' + (s === sinav) + '">' + s.ad + "</button>";
      }).join("");
      var sira = okul && okul.tur === "test" ? ["test", "acik"] : ["acik", "test"];
      panel.setAttribute("aria-label", sinav.ad);
      panel.innerHTML = sira.map(kart).join("");
    }
    kok.addEventListener("click", function (e) {
      var b = e.target.closest("button"), odak;
      if (!b) return;
      if (b.dataset.okul) {
        okul = OKULLAR.filter(function (o) { return o.id === b.dataset.okul; })[0];
        yaz(okul.id); odak = '[data-okul="' + okul.id + '"]';
      } else if (b.dataset.sinav) {
        sinav = sinavlar.filter(function (s) { return s.id === b.dataset.sinav; })[0];
        odak = '[data-sinav="' + sinav.id + '"]';
      } else return;
      ciz(); kok.querySelector(odak).focus();
    });
    ciz();
  });
})();
