// Ana sayfa: alt alta bölüm butonları (11.12.2026 kullanıcı).
// Öğrenci hangi butona daha çok tıkladıysa o buton üstte görünür; eşitlikte son tıklanan önce.
// Sayılar sadece bu cihazda: localStorage "kk-ana-v1" = { n: { id: tıklama }, t: { id: son tıklama zamanı } }.
(function () {
  var DEPO = "kk-ana-v1";
  var liste = document.querySelector("[data-ana-liste]");
  if (!liste) return;
  function oku() { try { var k = JSON.parse(localStorage.getItem(DEPO) || "{}"); k.n = k.n || {}; k.t = k.t || {}; return k; } catch (e) { return { n: {}, t: {} }; } }
  function yaz(k) { try { localStorage.setItem(DEPO, JSON.stringify(k)); } catch (e) {} }

  var ilk = Array.prototype.slice.call(liste.querySelectorAll("[data-ana]"));
  function sirala() {
    var k = oku();
    ilk.map(function (el, i) { var id = el.getAttribute("data-ana"); return { el: el, i: i, n: k.n[id] || 0, t: k.t[id] || 0 }; })
      .sort(function (a, b) { return (b.n - a.n) || (b.t - a.t) || (a.i - b.i); })
      .forEach(function (x) { liste.appendChild(x.el); });
  }
  sirala();

  // Tıklama (orta tuşla yeni sekmede açma dahil) sayılır; sıra bir sonraki gelişte değişir (öğrencinin önünde kaymasın).
  function say(e) {
    var a = e.target.closest && e.target.closest("[data-ana]");
    if (!a || (e.type === "auxclick" && e.button !== 1)) return;
    var id = a.getAttribute("data-ana"), k = oku();
    k.n[id] = (k.n[id] || 0) + 1;
    k.t[id] = Date.now();
    yaz(k);
    if (window.KK_SAY) window.KK_SAY("ana/" + id, "Ana sayfa butonu: " + id);
  }
  liste.addEventListener("click", say);
  liste.addEventListener("auxclick", say);
  // Geri tuşuyla dönünce (sayfa önbellekten gelir) güncel sıra
  window.addEventListener("pageshow", function (e) { if (e.persisted) sirala(); });
})();
