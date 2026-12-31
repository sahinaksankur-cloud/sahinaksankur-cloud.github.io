// Kuzey Kampüs – kamp bildirimleri için servis çalışanı (04.12.2026).
// Yalnız bildirim düğmelerini dinler; sayfa ya da dosya isteklerine KARIŞMAZ (fetch dinleyicisi yok).
// Kapsamı dar ("./kamp-bildirim/"), hiçbir sayfayı denetlemez. kamp.js kaydeder.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var cevap = e.action || "tik";  // "ders" | "video" | "tik" (düğmesiz tarayıcıda bildirime tıklama)
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (liste) {
    liste.forEach(function (c) { if (c.url.indexOf("kamp.html") >= 0) c.postMessage({ tur: "kamp-bildirim", cevap: cevap }); });
  }));
});
