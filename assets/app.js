(function () {
  "use strict";

  var CFG = window.KK_CONFIG;

  // 📊 Olay sayımı (GoatCounter "event"): kitle seçimi, sekme/dil seçimi, test başlatma, kamp ve yarışma katılımı.
  // Sadece "kaç kez" sayılır; kişisel veri ve çerez yok. Aynı olay bir sayfa açılışında bir kez sayılır.
  // Panelde "olay/…" adlarıyla görünür. localhost'ta GoatCounter saymaz.
  var sayilan = {};
  window.KK_SAY = function (yol, baslik) {
    if (!yol || sayilan[yol]) return;
    sayilan[yol] = 1;
    var n = 0;
    (function dene() {
      var gc = window.goatcounter;
      if (gc && gc.count) { try { gc.count({ path: "olay/" + yol, title: baslik || yol, event: true }); } catch (e) {} return; }
      if (++n < 20) setTimeout(dene, 500);   // sayaç betiği henüz yüklenmediyse bekle
    })();
  };
  // 👁 İki sayaç (08.12.2026 kullanıcı kararı): "kişi" = aynı cihaz günde (UTC) bir kez olay/ziyaret,
  // "sayfa" = her sayfa açılışı olay/sayfa. Tıklama olayları bu ikisine karışmaz.
  try {
    var zGun = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("kk-ziyaret") !== zGun) {
      localStorage.setItem("kk-ziyaret", zGun);
      window.KK_SAY("ziyaret", "Siteye giren kişi");
    }
  } catch (e) { window.KK_SAY("ziyaret", "Siteye giren kişi"); }
  window.KK_SAY("sayfa", "Açılan sayfa");

  // ---------- Veri ----------

  function parseCSV(text) {
    var rows = [], row = [], field = "", inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else inQuotes = false;
        } else field += c;
      } else if (c === '"') inQuotes = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); rows.push(row); row = []; field = "";
      } else field += c;
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }

    var header = (rows.shift() || []).map(function (h) { return h.trim().toLowerCase(); });
    return rows
      .filter(function (r) { return r.some(function (v) { return v.trim() !== ""; }); })
      .map(function (r) {
        var o = {};
        header.forEach(function (h, idx) { o[h] = (r[idx] || "").trim(); });
        return o;
      });
  }

  function videoId(value) {
    if (!value) return "";
    var m = value.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(value) ? value : "";
  }

  // Google Drive linkini, indirme düğmesi olmayan önizleme linkine çevirir.
  // Klasör linkleri, klasörün içeriğini gösteren listeye çevrilir.
  function pdfEmbedUrl(link) {
    var f = link.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([A-Za-z0-9_-]+)/);
    if (f) return "https://drive.google.com/embeddedfolderview?id=" + f[1] + "#list";
    var m = link.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([A-Za-z0-9_-]+)/);
    if (m) return "https://drive.google.com/file/d/" + m[1] + "/preview";
    return link;
  }

  // PDF'i indirme linki. Klasör linkinde klasörü Drive'da açar.
  function pdfDownloadUrl(link) {
    if (/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\//.test(link)) return link;
    var m = link.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([A-Za-z0-9_-]+)/);
    if (m) return "https://drive.google.com/uc?export=download&id=" + m[1];
    return link;
  }

  // "Boş PDF=pdf/calc1/045-bos.pdf | Çözümlü PDF=https://..." biçimini okur.
  // Link, sitedeki bir dosya (pdf/...) ya da Google Drive linki olabilir.
  // Etiket yazılmazsa "PDF 1", "PDF 2" kullanılır.
  function pdfList(value) {
    if (!value) return [];
    return value.split("|").map(function (s) { return s.trim(); }).filter(Boolean).map(function (s, i) {
      var m = s.match(/^([^=:/]+?)\s*=\s*(.+)$/);
      return m ? { ad: m[1].trim(), url: m[2].trim() } : { ad: "PDF " + (i + 1), url: s };
    });
  }

  // Sitenin kendi içindeki PDF mi (Drive değil)?
  function isLocalPdf(url) { return !/^https?:\/\//i.test(url); }

  // İndirilen dosyanın adı: "Kuzey Kampus - <video başlığı> - <PDF adı>.pdf"
  function pdfFileName(v, p) {
    var name = "Kuzey Kampus - " + v.baslik + (p.ad && !/^PDF( \d+)?$/.test(p.ad) ? " - " + p.ad.replace(/\s*PDF$/i, "") : "");
    return name.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 150) + ".pdf";
  }

  // PDF.js'i (assets/pdfjs) sadece gerektiğinde yükler.
  var pdfjsReady = null;
  function loadPdfjs() {
    if (pdfjsReady) return pdfjsReady;
    pdfjsReady = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "assets/pdfjs/pdf.min.js";
      s.onload = function () {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "assets/pdfjs/pdf.worker.min.js";
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { pdfjsReady = null; reject(new Error("pdf.js yüklenemedi")); };
      document.head.appendChild(s);
    });
    return pdfjsReady;
  }

  // PDF'i sayfa sayfa, ekrana geldikçe çizer. Her cihazda (telefon dahil) çalışır.
  // PDF içi bağlantılar (ÖRNEK → / ← ANLATIMA DÖN) tıklanır: hedef sayfaya kaydırır.
  // secenek.gizle: [{ s: sayfa, x, y, w, h: sayfaya oranla, t: düğme yazısı }] → o alan "Önce kendin dene" perdesiyle kapalı gelir.
  // secenek.akis (25.12.2026, bütün kitap tek PDF): { basla, son: gösterilen sayfa aralığı, bitis: en sona konacak öğe, ara: { sayfa: o sayfanın önüne konacak öğe },
  //   sayfaDegisti: fn(sayfa) }. Uzak sayfaların çizimi bellekten atılır, yaklaşınca yeniden çizilir.
  var pdfRenderToken = 0;
  function renderPdf(el, url, fallbackHtml, secenek) {
    var gizle = (secenek && secenek.gizle) || [];
    var akis = secenek && secenek.akis;
    var token = ++pdfRenderToken;
    el.innerHTML = '<div class="pdf-loading">PDF yükleniyor…</div>';
    loadPdfjs().then(function (pdfjsLib) {
      return pdfjsLib.getDocument(url).promise;
    }).then(function (doc) {
      // Sayfa boyu ilk sayfadan (29.12.2026): sabit oran kullanılınca sayfalar çizildikçe kayıyor, ÖRNEK / ANLATIMA DÖN komşu sayfaya düşüyordu.
      return doc.getPage(1).then(function (s1) { var v = s1.getViewport({ scale: 1 }); return [doc, v.width + " / " + v.height]; });
    }).then(function (acilan) {
      if (token !== pdfRenderToken) return;
      var doc = acilan[0], oran = acilan[1];
      el.innerHTML = "";
      var pages = [], bas = akis ? akis.basla : 1, bit = akis ? akis.son : doc.numPages;  // pages[sayfa - 1]; aralık dışı boş
      for (var i = bas; i <= bit; i++) {
        var holder = document.createElement("div");
        holder.className = "pdf-page";
        holder.setAttribute("data-page", i);
        holder.style.aspectRatio = oran;
        gizle.forEach(function (g) {
          if (g.s !== i) return;
          var o = document.createElement("div");
          o.className = "pdf-gizli" + (g.h > 0.2 ? " buyuk" : g.h < 0.04 ? " ince" : "");
          o.style.left = g.x * 100 + "%"; o.style.top = g.y * 100 + "%";
          o.style.width = g.w * 100 + "%"; o.style.height = g.h * 100 + "%";
          o.innerHTML = '<button type="button" aria-label="' + esc(g.t) + '"><span>👀<span class="yazi"> ' + esc(g.t) + "</span></span>" + (g.h > 0.2 ? "<small>Önce kendin dene</small>" : "") + "</button>";
          o.addEventListener("click", function () { o.remove(); });
          holder.appendChild(o);
        });
        if (akis && akis.ara[i]) el.appendChild(akis.ara[i]);
        el.appendChild(holder);
        pages[i - 1] = holder;
      }
      if (akis && akis.bitis) el.appendChild(akis.bitis);
      function draw(holder) {
        if (holder.getAttribute("data-done")) return;
        holder.setAttribute("data-done", "1");
        doc.getPage(+holder.getAttribute("data-page")).then(function (page) {
          if (token !== pdfRenderToken || !holder.getAttribute("data-done") || holder.querySelector("canvas")) return;
          var base = page.getViewport({ scale: 1 });
          var ratio = Math.min(window.devicePixelRatio || 1, 2);
          // Geniş ekranda sayfa 900 px'e kadar keskin çizilir: tam ekrana geçince bulanıklaşmasın (14.12.2026)
          var gen = holder.clientWidth || el.clientWidth || base.width;
          var scale = Math.max(gen, Math.min(900, (window.screen && screen.width) || 0) - 24) / base.width;
          var vp = page.getViewport({ scale: scale * ratio });
          var canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          holder.style.aspectRatio = base.width + " / " + base.height;
          holder.appendChild(canvas);
          page.render({ canvasContext: canvas.getContext("2d"), viewport: vp });
          page.getAnnotations().then(function (anns) {
            if (!holder.contains(canvas) || holder.querySelector(".pdf-bag")) return;
            var v = page.view, W = v[2] - v[0], H = v[3] - v[1];
            anns.forEach(function (a) {
              if (a.subtype !== "Link" || (!a.dest && !a.url)) return;
              var r = a.rect, l = document.createElement("a");
              l.className = "pdf-bag";
              l.style.left = (r[0] - v[0]) / W * 100 + "%"; l.style.top = (v[3] - r[3]) / H * 100 + "%";
              l.style.width = (r[2] - r[0]) / W * 100 + "%"; l.style.height = (r[3] - r[1]) / H * 100 + "%";
              if (a.url) { l.href = a.url; l.target = "_blank"; l.rel = "noopener"; }
              else {
                l.href = "#";
                l.setAttribute("aria-label", "Sayfaya git");
                l.addEventListener("click", function (e) { e.preventDefault(); sayfayaGit(a.dest, l); });
                if (secenek && secenek.cozumKutu) { cozumDugmesi(page, holder, l, a.dest); soruDugmesi(page, holder, l, a); }
              }
              holder.appendChild(l);
            });
          }).catch(function () {});
          if (secenek && secenek.calisma) calismaDugmeleri(page, holder);
        });
      }
      // SOLUTIONS sayfası (30.12.2026 kullanıcı): "EXAMPLE n" yazısının solundaki ▴, soruyu üstte kutuda gösterir; sayfa yerinde kalır.
      function soruDugmesi(page, holder, l, a) {
        Promise.all([page.getTextContent(), typeof a.dest === "string" ? doc.getDestination(a.dest) : a.dest]).then(function (g) {
          return Promise.resolve(typeof g[1][0] === "object" ? doc.getPageIndex(g[1][0]) : g[1][0]).then(function (hedef) {
            if (hedef + 1 >= +holder.getAttribute("data-page")) return;
            var orta = (a.rect[1] + a.rect[3]) / 2;
            var y = g[0].items.filter(function (t) { return t.str.trim() && t.transform[4] - page.view[0] < (page.view[2] - page.view[0]) * 0.12 && Math.abs(t.transform[5] + t.height * 0.36 - orta) < 14; })[0];
            if (!y) return;
            var v = page.view, W = v[2] - v[0], H = v[3] - v[1], b = document.createElement("button");
            b.type = "button";
            b.className = "pdf-coz-dugme pdf-soru-dugme";
            b.style.left = (y.transform[4] - v[0]) / W * 100 + "%";
            b.style.top = (v[3] - y.transform[5] - y.height * 0.36) / H * 100 + "%";
            b.style.setProperty("--yazi", y.width / W * 100 + "cqw");
            b.innerHTML = '<span aria-hidden="true">▴</span>';
            b.setAttribute("aria-label", "Show question");
            b.title = "Show question";
            b.addEventListener("click", function () { if (kutu && kutu.dugme === b) kutuKapat(); else soruKutu(b, hedef, y.str.trim()); });
            holder.appendChild(b);
            // "← Question" etiketi beyazla örtülür
            var o = document.createElement("div");
            o.className = "pdf-ort";
            ["left", "top", "width", "height"].forEach(function (k) { o.style[k] = l.style[k]; });
            l.style.display = "none";
            holder.appendChild(o);
          });
        }).catch(function () {});
      }
      function soruKutu(b, i, ad) {
        kutuKapat();
        var k = kutu = document.createElement("div");
        k.dugme = b;
        k.className = "pdf-ornek pdf-cozum";
        k.innerHTML = '<div class="pdf-ornek-ust"><strong>📌 ' + esc(ad) + '</strong><button type="button" class="pdf-ornek-x">✕ Kapat</button></div><div class="pdf-ornek-resim" tabindex="0"><span class="pdf-loading">Yükleniyor…</span></div>';
        k.querySelector(".pdf-ornek-resim").style.maxHeight = Math.max(200, Math.round(el.clientHeight * 0.45)) + "px";
        el.style.overflowAnchor = "none";
        el.insertBefore(k, el.firstChild);
        boyAyarla();
        k.querySelector(".pdf-ornek-x").onclick = kutuKapat;
        doc.getPage(i + 1).then(function (page) {
          return Promise.all([page.getTextContent(), sayfaCiz(page, el.clientWidth - 24)]).then(function (g) {
            if (kutu !== k) return;
            var v = page.view, H = v[3] - v[1], tam = g[1];
            var y = g[0].items.filter(function (t) { return t.str.trim() === "Solution"; })[0];
            // Sorunun bittiği yer: "Solution" yazısının üstü; yoksa alt bilginin üstü
            var alt = Math.floor(tam.height * (y ? (v[3] - y.transform[5] - y.height * 1.5) / H : 0.93));
            var ust = 0;
            // Aynı sayfada birkaç soru varsa ("ESKİ 2") yalnız o numaralı soru
            var sira = +(ad.match(/\d+$/) || [0])[0], no = y ? [] : g[0].items.filter(function (t) { return /^\d{1,2}$/.test(t.str.trim()) && t.transform[4] - v[0] < (v[2] - v[0]) * 0.12; }).sort(function (a, b) { return b.transform[5] - a.transform[5]; });
            var bu = no.filter(function (t) { return +t.str === sira; })[0];
            if (bu && no.length > 1) {
              var yer = function (t) { return Math.floor(tam.height * (v[3] - t.transform[5] - t.height * 1.6) / H); };
              ust = Math.max(0, yer(bu));
              var sonraki = no[no.indexOf(bu) + 1];
              if (sonraki) alt = Math.min(alt, yer(sonraki));
            }
            var px = tam.getContext("2d").getImageData(0, 0, tam.width, alt).data;
            function dolu(r) { for (var x = 0; x < tam.width; x += 2) { var q = (r * tam.width + x) * 4; if (px[q] < 244 || px[q + 1] < 244 || px[q + 2] < 244) return true; } return false; }
            var son = alt - 1, pay = Math.round(tam.height * 0.012);
            while (ust < son && !dolu(ust)) ust++;
            while (son > ust && !dolu(son)) son--;
            ust = Math.max(0, ust - pay); son = Math.min(alt, son + pay);
            var r = k.querySelector(".pdf-ornek-resim"); r.innerHTML = ""; r.appendChild(parca(tam, 0, ust, tam.width, son - ust));
            boyAyarla();
          });
        }).catch(function () { if (kutu === k) { kutuKapat(); sayfayaKay(i); } });
      }
      function sayfaCiz(page, en) {
        var oran = Math.min(window.devicePixelRatio || 1, 2), gen = Math.max(600, en || 600);
        var vp = page.getViewport({ scale: gen / page.getViewport({ scale: 1 }).width * oran }), tam = document.createElement("canvas");
        tam.width = Math.floor(vp.width); tam.height = Math.floor(vp.height);
        return page.render({ canvasContext: tam.getContext("2d"), viewport: vp }).promise.then(function () { return tam; });
      }
      function parca(tam, x, y, w, h) {
        var c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
        c.getContext("2d").drawImage(tam, x, y, w, h, 0, 0, c.width, c.height);
        return c;
      }
      // Çalışma soruları (30.12.2026 kullanıcı): soru numarasının solundaki ▾, cevabı tek basışta AÇIK olarak sorunun altına getirir.
      // Yer yoksa çözüm üstte kutuda açılır.
      // iki: iki sütunlu kart düzeni; ikinci sütunun numaraları da alınır.
      function numaralar(page, sinir, iki) {
        return page.getTextContent().then(function (t) {
          var v = page.view, W = v[2] - v[0], H = v[3] - v[1], l = t.items.filter(function (x) { return x.str.trim(); }).map(function (x) {
            return { s: x.str.trim(), x: (x.transform[4] - v[0]) / W, y: (v[3] - x.transform[5]) / H, h: x.height / H };
          });
          return { hepsi: l, no: l.filter(function (x) { return /^\d{1,2}$/.test(x.s) && (x.x < sinir || iki && x.x > 0.5 && x.x < 0.56) && x.y > 0.09 && x.y < 0.95; }) };
        });
      }
      // Soru ile cevap sırayla eşlenir (sayfa, yukarıdan aşağı); sayılar tutmazsa hiç düğme konmaz.
      var calismaHazir = null;
      function calismaSorulari() {
        if (calismaHazir) return calismaHazir;
        var s = [];
        for (var i = 1; i <= doc.numPages; i++) if (!gizle.some(function (g) { return g.s === i; })) s.push(i);
        function topla(iki) {
          return Promise.all(s.map(function (n) {
            return doc.getPage(n).then(function (p) { return numaralar(p, 0.085, iki); }).then(function (l) {
              // Kartta integral sınırı, kesir payı da numaraya benzer: gerçek numaralar sütunun en üstündekiyle aynı hizada ve boydadır
              if (iki === 2) {
                var hizali = function (t) {
                  var ilk = t.slice().sort(function (a, b) { return a.y - b.y; })[0];
                  return t.filter(function (z) { return Math.abs(z.x - ilk.x) < 0.004 && Math.abs(z.h - ilk.h) < 0.001; });
                };
                var sol = hizali(l.no.filter(function (z) { return z.x < 0.5; }));
                // Sağ sütundaki numaranın solunda, aynı satırda bir numara daha vardır
                l.no = sol.concat(hizali(l.no.filter(function (z) { return z.x > 0.5 && sol.some(function (u) { return Math.abs(u.y - z.y) < 0.004 && Math.abs(u.h - z.h) < 0.001; }); })));
              }
              return l.no.sort(function (a, b) { return Math.abs(a.y - b.y) < 0.01 ? a.x - b.x : a.y - b.y; }).map(function (q, j, t) {
                var alt = t.filter(function (z) { return z.y > q.y + 0.01 && (!iki || z.x > 0.5 === q.x > 0.5); })[0], o = { s: n, no: q.s, x: q.x, y: q.y, h: q.h, son: alt ? alt.y - 0.022 : 0.94 };
                // Kart düzeninde çözme alanı noktalıdır: çözümün yeri, karttaki son yazının altıdır
                if (iki) o.yazi = Math.max.apply(null, l.hepsi.filter(function (z) { return z.x > 0.5 === q.x > 0.5 && z.y >= q.y - 0.001 && z.y < o.son; }).map(function (z) { return z.y; })) + 0.014;
                return o;
              });
            });
          })).then(function (l) { return [].concat.apply([], l); });
        }
        return calismaHazir = topla(false).then(function (q) { return q.length === gizle.length ? q : topla(1); }).then(function (q) { return q.length === gizle.length ? q : topla(2); }).then(function (q) {
          return q.length === gizle.length ? q.map(function (x, k) {
            var g = gizle[k];
            // Calculus'ta perde bütün kutuyu örter: numara ve çerçeve çözüme girmesin
            x.g = g.w > 0.4 && g.w < 0.6 ? { s: g.s, x: g.x + 0.061, y: g.y + 0.006, w: g.w - 0.069, h: g.h - 0.01 }
              // Türkçe kart: sağdaki şekil kenara yapışmasın, kutunun iç payından biraz alınır
              : g.w < 0.4 ? { s: g.s, x: g.x, y: g.y - 0.003, w: g.w + 0.008, h: g.h + 0.003 } : g;
            return x;
          }) : [];
        });
      }
      function calismaDugmeleri(page, holder) {
        var s = +holder.getAttribute("data-page");
        if (!gizle.length || gizle.some(function (g) { return g.s === s; })) return;
        calismaSorulari().then(function (l) {
          if (holder.querySelector(".pdf-cevap-dugme")) return;
          l.filter(function (q) { return q.s === s; }).forEach(function (q) { cevapDugmesi(holder, q); });
        }).catch(function () {});
      }
      function cevapDugmesi(holder, q) {
        var b = document.createElement("button"), k = null;
        b.type = "button";
        b.className = "pdf-coz-dugme pdf-soru-dugme pdf-cevap-dugme";
        b.style.left = q.x * 100 + "%"; b.style.top = (q.y - q.h * 0.36) * 100 + "%";
        function durum(acik) {
          b.innerHTML = '<span aria-hidden="true">' + (acik ? "▴" : "▾") + "</span>";
          b.title = acik ? "Çözümü kapat" : "Çözümü göster";
          b.setAttribute("aria-label", q.no + ". soru: " + b.title);
          b.setAttribute("aria-expanded", acik ? "true" : "false");
        }
        durum(false);
        function kapat() { if (k) k.remove(); k = null; durum(false); if (acikCevap === kapat) acikCevap = null; }
        b.addEventListener("click", function () {
          if (kutu && kutu.dugme === b) { kutuKapat(); return; }
          if (k) { kapat(); return; }
          kutuKapat();
          if (acikCevap) acikCevap();
          durum(true);
          var bu = k = document.createElement("div");
          k.className = "pdf-cevap";
          acikCevap = kapat;
          if (q.g.w <= 0.6) {  // kart: büyütülmüş açılır
            cevapBuyuk(q.g, q.no).then(function (c) {
              if (k !== bu) return;
              var en = buyukEn(q.g), orn = holder.clientWidth / holder.clientHeight, h = c.height / c.width * en * orn;
              var alt = q.yazi || bosYer(holder, q).y, ust = q.y - q.h * 1.6 - 0.004;
              var y = alt + h <= 0.985 ? alt : ust - h >= 0.01 ? ust - h : -1;
              if (y < 0) { kapat(); cevapKutu(b, q, c, durum); durum(true); return; }
              k.classList.add("pdf-cevap-buyuk");
              k.style.width = en * 100 + "%";
              k.style.left = (1 - en) / 2 * 100 + "%";
              k.style.top = y * 100 + "%";
              k.appendChild(c);
              k.title = "Kapatmak için dokun";
              k.onclick = kapat;
              holder.appendChild(k);
              // Kart görünen alanın dışında kaldıysa PDF penceresi o kadar kayar
              var a = k.getBoundingClientRect(), z = el.getBoundingClientRect(), g1 = Math.max(z.top, 0), g2 = Math.min(z.bottom, window.innerHeight);
              if (a.bottom > g2 - 8) el.scrollTop += Math.min(a.bottom - g2 + 8, Math.max(0, b.getBoundingClientRect().top - g1 - 12));
              else if (a.top < g1 + 8) el.scrollTop -= g1 + 8 - a.top;
            }).catch(function () { if (k === bu) kapat(); });
            return;
          }
          cevapSayfasi(q.g.s).then(function (tam) {
            if (k !== bu) return;
            var g = q.g, c = parca(tam, g.x * tam.width, g.y * tam.height, g.w * tam.width, g.h * tam.height);
            var yer = bosYer(holder, q), h = c.height / tam.height;
            if (h > yer.h) { c = altKirp(c); h = c.height / tam.height; }
            if (h > yer.h) { kapat(); cevapKutu(b, q, c, durum); durum(true); return; }  // sığmadı: üstte kutuda açılır
            k.style.width = g.w * 100 + "%";
            if (g.w > 0.6) k.style.left = g.x * 100 + "%";
            k.style.top = yer.y * 100 + "%";
            k.appendChild(c);
            holder.appendChild(k);
          }).catch(function () { k = null; durum(false); });
        });
        holder.appendChild(b);
      }
      // Büyük çözüm kartı (30.12.2026 kullanıcı: "oka basıp da çözüm geldiğinde bu sefer büyük gelir"). Resim büyütülmez:
      // PDF'in yalnız o parçası büyük ölçekte çizilir, yazı net kalır. CEVAPLAR sayfası küçük kartlarla aynı durur.
      var acikCevap = null;
      function buyukEn(g) { return holderEni() < 560 ? 0.94 : Math.min(0.92, g.w * 2); }
      function cevapBuyuk(g, no) {
        return doc.getPage(g.s).then(function (p) {
          var t = p.getViewport({ scale: 1 }), oran = Math.min(window.devicePixelRatio || 1, 2);
          var o = Math.max(holderEni(), 480) * oran * buyukEn(g) / (g.w * t.width);
          var c = document.createElement("canvas");
          c.width = Math.round(g.w * t.width * o); c.height = Math.round(g.h * t.height * o);
          var vp = p.getViewport({ scale: o, offsetX: -g.x * t.width * o, offsetY: -g.y * t.height * o });
          return p.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise.then(function () { return numarali(altKirp(c), no); });
        });
      }
      // Kartın soluna soru numarası: iki sütunlu sayfada hangi sorunun çözümü olduğu belli olsun
      function numarali(c, no) {
        var pay = Math.round(c.width * 0.075), R = pay * 0.36, n = document.createElement("canvas"), x = n.getContext("2d");
        n.width = c.width + pay; n.height = c.height;
        var z = c.getContext("2d").getImageData(2, c.height >> 1, 1, 1).data;
        x.fillStyle = "rgb(" + z[0] + "," + z[1] + "," + z[2] + ")"; x.fillRect(0, 0, n.width, n.height);
        x.drawImage(c, pay, 0);
        x.fillStyle = "#552d4b"; x.beginPath(); x.arc(pay * 0.56, pay * 0.6, R, 0, 7); x.fill();
        x.fillStyle = "#fff"; x.font = "bold " + Math.round(R * 1.15) + "px Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(no, pay * 0.56, pay * 0.63);
        return n;
      }
      // Cevap sayfası bir kez çizilir; öbür soruların çözümü beklemeden açılır
      var cevapSayfa = {};
      function cevapSayfasi(s) {
        var en = holderEni(), e = cevapSayfa[s];
        if (e && e.en === en) return e.is;
        cevapSayfa[s] = e = { en: en, is: doc.getPage(s).then(function (p) { return sayfaCiz(p, en); }) };
        e.is.catch(function () { delete cevapSayfa[s]; });
        return e.is;
      }
      // Sorunun altındaki boş yer: çizilmiş sayfada, sonraki sorudan (varsa ayırma çizgisinden) yukarı doğru ilk dolu satır
      function bosYer(holder, q) {
        var c = holder.querySelector("canvas"), W = c.width, H = c.height, a = Math.round(q.y * H), z = Math.round(q.son * H);
        var px = c.getContext("2d").getImageData(0, a, W, z - a).data;
        // Yalnız çözümün geleceği sütuna bakılır: yandaki grafik engel sayılmaz
        var genis = q.g.w > 0.6, x0 = Math.round(W * (genis ? 0.03 : 0.09)), x1 = Math.round(W * (genis ? 0.97 : 0.105 + q.g.w));
        function dolu(r) { var n = 0; for (var x = x0; x < x1; x += 2) { var i = (r * W + x) * 4; if (px[i] < 244 || px[i + 1] < 244 || px[i + 2] < 244) n++; } return n * 2 / (x1 - x0); }
        var r = z - a - 1, son = r;
        while (r > 0 && !dolu(r)) r--;
        // Ayırma çizgisi: ince ve sayfa boyunca
        var c0 = r; while (r > 0 && dolu(r) > 0.6) r--;
        if (c0 - r > 0 && c0 - r < H * 0.004) { son = r; while (r > 0 && !dolu(r)) r--; } else r = c0;
        var pay = 0.008;
        return { y: (a + r) / H + pay, h: (son - r) / H - 2 * pay };
      }
      // Cevap kutusunun altındaki boşluk atılır
      function altKirp(c) {
        var W = c.width, H = c.height, px = c.getContext("2d").getImageData(0, 0, W, H).data;
        function duz(r) { var a = Math.round(W * 0.015), z = Math.round(W * 0.985), i0 = (r * W + a) * 4; for (var x = a; x < z; x += 2) { var i = (r * W + x) * 4; if (Math.abs(px[i] - px[i0]) + Math.abs(px[i + 1] - px[i0 + 1]) + Math.abs(px[i + 2] - px[i0 + 2]) > 24) return false; } return true; }
        var r = H - 1;
        while (r > H * 0.2 && r > H * 0.9) { if (!duz(r)) { r--; continue; } break; }
        while (r > H * 0.2 && duz(r)) r--;
        return parca(c, 0, 0, W, Math.min(H, r + Math.round(W * 0.02)));
      }
      function cevapKutu(b, q, c, durum) {
        kutuKapat();
        var k = kutu = document.createElement("div");
        k.dugme = b;
        k.kapaninca = function () { durum(false); };
        k.className = "pdf-ornek pdf-cozum";
        k.innerHTML = '<div class="pdf-ornek-ust"><strong>✏️ ' + esc(q.no) + '. sorunun çözümü</strong><button type="button" class="pdf-ornek-x">✕ Kapat</button></div><div class="pdf-ornek-resim" tabindex="0"></div>';
        var r = k.querySelector(".pdf-ornek-resim");
        r.style.maxHeight = Math.max(200, Math.round(el.clientHeight * 0.6)) + "px";
        if (q.g.w < 0.6) c.style.width = buyukEn(q.g) * 100 + "%";
        r.appendChild(c);
        el.style.overflowAnchor = "none";
        el.insertBefore(k, el.firstChild);
        boyAyarla();
        k.querySelector(".pdf-ornek-x").onclick = kutuKapat;
      }
      function holderEni() { return Math.min(900, el.clientWidth || 600); }
      // Ders notu (30.12.2026 kullanıcı): çözüm düğmesi sayfanın altında kalmasın, sorunun hemen altındaki "Solution" yazısının yerine de gelsin.
      // Ödev sayfalarında ("Sıra sende!") bu yazı yok; orada yalnız alttaki düğme kalır.
      function cozumDugmesi(page, holder, l, dest) {
        Promise.all([page.getTextContent(), typeof dest === "string" ? doc.getDestination(dest) : dest]).then(function (g) {
          return Promise.resolve(typeof g[1][0] === "object" ? doc.getPageIndex(g[1][0]) : g[1][0]).then(function (hedef) {
            if (hedef + 1 <= +holder.getAttribute("data-page") || holder.querySelector(".pdf-coz-dugme")) return;
            var y = g[0].items.filter(function (t) { return t.str.trim() === "Solution"; })[0];
            if (!y) return;
            var v = page.view, W = v[2] - v[0], H = v[3] - v[1], b = document.createElement("button");
            b.type = "button";
            b.className = "pdf-coz-dugme";
            b.style.left = (y.transform[4] + y.width - v[0]) / W * 100 + "%";
            b.style.top = (v[3] - y.transform[5] - y.height * 0.36) / H * 100 + "%";
            b.innerHTML = '<span aria-hidden="true">▾</span>';
            b.setAttribute("aria-label", "Show solution");
            b.title = "Show solution";
            // Yazının kendisi de tıklanır; görünüşü PDF'teki gibi kalır
            b.style.setProperty("--yazi", y.width / W * 100 + "cqw");
            b.setAttribute("aria-expanded", "false");
            b.addEventListener("click", function () { cozumYerinde(holder, b, hedef); });
            holder.appendChild(b);
            // Tek düğme (30.12.2026 kullanıcı): sayfanın altındaki "Solution →" etiketi beyazla örtülür
            var o = document.createElement("div");
            o.className = "pdf-ort";
            ["left", "top", "width", "height"].forEach(function (k) { o.style[k] = l.style[k]; });
            l.style.display = "none";
            holder.appendChild(o);
          });
        }).catch(function () {});
      }
      // Çözüm, sorunun altındaki boş yere açılır (soru görünür kalır); sığmazsa kendi içinde kayar. Düğmeye yeniden basınca kapanır.
      function cozumYerinde(holder, b, hedef) {
        var eski = holder.querySelector(".pdf-yerinde");
        b.innerHTML = '<span aria-hidden="true">' + (eski ? "▾" : "▴") + "</span>";
        b.setAttribute("aria-label", eski ? "Show solution" : "Hide solution");
        b.title = eski ? "Show solution" : "Hide solution";
        b.setAttribute("aria-expanded", eski ? "false" : "true");
        if (eski) { eski.remove(); return; }
        var k = document.createElement("div");
        k.className = "pdf-yerinde";
        k.tabIndex = 0;
        k.style.top = "calc(" + b.style.top + " + " + Math.ceil(b.offsetHeight / 2 + 4) + "px)";
        k.innerHTML = '<span class="pdf-loading">Yükleniyor…</span>';
        holder.appendChild(k);
        cozumYerleri(hedef, +holder.getAttribute("data-page")).then(function (yer) {
          if (!yer.length) throw 0;
          return cozumCiz(yer, holder.clientWidth);
        }).then(function (l) { k.innerHTML = ""; l.forEach(function (c) { k.appendChild(c); }); }).catch(function () { k.remove(); sayfayaKay(hedef); });
      }
      function cozumCiz(yer, en) {
        var oran = Math.min(window.devicePixelRatio || 1, 2), gen = Math.max(600, en || 600);
        return Promise.all(yer.map(function (y) {
          var vp = y.page.getViewport({ scale: gen / y.page.getViewport({ scale: 1 }).width * oran }), tam = document.createElement("canvas");
          tam.width = Math.floor(vp.width); tam.height = Math.floor(vp.height);
          return y.page.render({ canvasContext: tam.getContext("2d"), viewport: vp }).promise.then(function () { return cozumKes(tam, y); });
        }));
      }
      function sayfayaKay(i) {
        var h = pages[i];
        if (!h) return;
        draw(h);
        el.scrollTop += h.getBoundingClientRect().top - el.getBoundingClientRect().top - 6;
      }
      function sayfayaGit(dest, bag) {
        (typeof dest === "string" ? doc.getDestination(dest) : Promise.resolve(dest)).then(function (d) {
          if (!d) return;
          return (typeof d[0] === "object" ? doc.getPageIndex(d[0]) : Promise.resolve(d[0])).then(function (i) {
            // Hedef, çözümü gizli bir örnek sayfasıysa (gizle'de büyük perde): sayfaya gitme, sorusunu üstte kutuda göster
            var g = gizle.filter(function (x) { return x.s === i + 1 && x.h > 0.2; })[0];
            if (g) { ornekKutu(i, g); bakildi(i, bag); return; }
            // Ders notu (30.12.2026 kullanıcı): "Solution →" o örneğin çözümünü üstte kutuda açar, sayfaya götürmez
            var soru = secenek && secenek.cozumKutu && bag ? +bag.parentNode.getAttribute("data-page") : 0;
            if (!soru || i + 1 <= soru) { if (soru) kutuKapat(); sayfayaKay(i); return; }
            return cozumYerleri(i, soru).then(function (yer) { if (yer.length) cozumKutu(i, yer); else sayfayaKay(i); });
          });
        }).catch(function () {});
      }
      // 📌 Örnek kutusu (14.12.2026 kullanıcı, önce Rakamlar): anlatımdan "ÖRNEK n →" → örneğin yalnız soru kısmı
      // (sayfanın üstünden çözüm perdesine kadar) PDF'in üstünde yapışkan kutuda; ✕ Geç ya da anlatıma dokununca kapanır.
      var kutu = null;
      // Bakılan örnek (14.12.2026 kullanıcı): bu ziyarette kutuda bakılan örneğin sayfasında ince şerit, ÖRNEK düğmesinde ✓
      function bakildi(i, bag) {
        if (bag) bag.classList.add("bakildi");
        var h = pages[i];
        if (!h || h.querySelector(".pdf-bakildi")) return;
        var s = document.createElement("div");
        s.className = "pdf-bakildi";
        s.textContent = "📌 Bu örneğin sorusuna anlatımda baktın. Kendin çözebildin mi?";
        s.addEventListener("click", function () { s.remove(); });
        h.appendChild(s);
      }
      // Kutu akışın başına eklenir; okunan yer kaymasın diye kutunun yüksekliği kadar kaydırma düzeltilir
      var kutuBoy = 0;
      function boyAyarla() { if (!kutu) return; var b = kutu.offsetHeight + 8; el.scrollTop += b - kutuBoy; kutuBoy = b; }
      function kutuKapat() { if (kutu) { if (kutu.kapaninca) kutu.kapaninca(); kutu.remove(); kutu = null; el.scrollTop -= kutuBoy; kutuBoy = 0; } }
      function ornekKutu(i, g) {
        kutuKapat();
        var k = kutu = document.createElement("div");
        k.className = "pdf-ornek";
        k.innerHTML = '<div class="pdf-ornek-ust"><strong>📌 Örnek · önce kendin dene</strong><button type="button" class="pdf-ornek-x">✕ Geç</button></div><div class="pdf-ornek-resim"><span class="pdf-loading">Yükleniyor…</span></div>' +
          '<div class="pdf-ornek-alt"><button type="button" class="btn pdf-ornek-coz">Çözümüne git →</button></div>';
        el.style.overflowAnchor = "none"; // Chrome'un kendi kaydırma düzeltmesi bizimkiyle üst üste binmesin (Safari'de zaten yok)
        el.insertBefore(k, el.firstChild);
        boyAyarla();
        k.querySelector(".pdf-ornek-x").onclick = kutuKapat;
        k.querySelector(".pdf-ornek-coz").onclick = function () { kutuKapat(); sayfayaKay(i); };
        doc.getPage(i + 1).then(function (page) {
          if (kutu !== k) return;
          var base = page.getViewport({ scale: 1 });
          var ratio = Math.min(window.devicePixelRatio || 1, 2);
          var gen = (el.clientWidth || base.width) - 24;
          var vp = page.getViewport({ scale: gen / base.width * ratio });
          var tam = document.createElement("canvas");
          tam.width = Math.floor(vp.width); tam.height = Math.floor(vp.height);
          return page.render({ canvasContext: tam.getContext("2d"), viewport: vp }).promise.then(function () {
            if (kutu !== k) return;
            var yuk = Math.floor(tam.height * g.y), c = document.createElement("canvas");
            c.width = tam.width; c.height = yuk;
            c.getContext("2d").drawImage(tam, 0, 0, tam.width, yuk, 0, 0, tam.width, yuk);
            var r = k.querySelector(".pdf-ornek-resim"); r.innerHTML = ""; r.appendChild(c);
            boyAyarla();
          });
        }).catch(function () {});
      }
      // Çözüm kutusu: çözüm sayfasında her örneğin başında "← Question" bağlantısı var. Kutuya, bu soruya dönen bağlantının
      // başlığından sayfadaki bir sonraki başlığa kadar olan kısım girer; çözüm sonraki sayfada sürüyorsa o da eklenir.
      function cozumYerleri(i, soru) {
        var yer = [];
        function bak(n) {
          if (n >= doc.numPages) return yer;
          return doc.getPage(n + 1).then(function (page) {
            return page.getAnnotations().then(function (anns) {
              var H = page.view[3] - page.view[1], isler = anns.filter(function (a) { return a.subtype === "Link" && a.dest; }).map(function (a) {
                return Promise.resolve(typeof a.dest === "string" ? doc.getDestination(a.dest) : a.dest).then(function (d) {
                  return typeof d[0] === "object" ? doc.getPageIndex(d[0]) : d[0];
                }).then(function (h) { return { h: h + 1, y: (page.view[3] - (a.rect[1] + a.rect[3]) / 2) / H, r: a.rect }; });
              });
              return Promise.all(isler).then(function (l) {
                l = l.filter(function (x) { return x.h <= n; }).sort(function (a, b) { return a.y - b.y; });
                var bu = l.filter(function (x) { return x.h === soru; })[0];
                if (!bu) return yer;
                var sonra = l[l.indexOf(bu) + 1];
                yer.push({ page: page, r: bu.r, y: bu.y, son: sonra ? sonra.y : 0 });
                return sonra ? yer : bak(n + 1);
              });
            });
          });
        }
        return bak(i);
      }
      function cozumKes(tam, y) {
        var W = tam.width, H = tam.height, px = tam.getContext("2d").getImageData(0, 0, W, H).data, pt = H / 842;
        // Satırdaki dolu noktaların genişliği (0: boş satır)
        function dolu(r) { var a = -1, b = -1; for (var x = 0; x < W; x += 2) { var k = (r * W + x) * 4; if (px[k] < 244 || px[k + 1] < 244 || px[k + 2] < 244) { if (a < 0) a = x; b = x; } } return a < 0 ? 0 : b - a + 1; }
        function basi(oran) { var r = Math.round(oran * H), bos = 0; while (r > H * 0.112 && bos < 7 * pt) { bos = dolu(r) ? 0 : bos + 1; r--; } return r; }
        function yukari(r) { while (r > 0 && !dolu(r)) r--; return r; }
        var ust = basi(y.y), alt = yukari(y.son ? basi(y.son) : Math.floor(H * 0.95)), r = alt;
        // İki örneğin arasındaki ince ayırma çizgisi kutuya girmesin
        while (dolu(r)) r--;
        if (alt - r < 4 * pt && dolu(alt) > W * 0.7) alt = yukari(r);
        alt = Math.min(H, alt + Math.round(10 * pt));
        var c = document.createElement("canvas");
        c.width = W; c.height = Math.max(1, alt - ust);
        var g = c.getContext("2d"), v = y.page.view, b = W / (v[2] - v[0]);
        g.drawImage(tam, 0, ust, W, c.height, 0, 0, W, c.height);
        // Soru zaten ekranda: "← Question" etiketi kutuda basılmayan bir düğme gibi durmasın
        g.fillStyle = "#fff";
        g.fillRect((y.r[0] - v[0] - 3) * b, (v[3] - y.r[3] - 3) * b - ust, (y.r[2] - y.r[0] + 6) * b, (y.r[3] - y.r[1] + 6) * b);
        return c;
      }
      function cozumKutu(i, yer) {
        kutuKapat();
        var k = kutu = document.createElement("div");
        k.className = "pdf-ornek pdf-cozum";
        k.innerHTML = '<div class="pdf-ornek-ust"><strong>✏️ Çözüm</strong><button type="button" class="pdf-ornek-x">✕ Kapat</button></div><div class="pdf-ornek-resim" tabindex="0"><span class="pdf-loading">Yükleniyor…</span></div>' +
          '<div class="pdf-ornek-alt"><button type="button" class="btn pdf-ornek-coz">Çözüm sayfasına git →</button></div>';
        k.querySelector(".pdf-ornek-resim").style.maxHeight = Math.max(200, Math.round(el.clientHeight * 0.62)) + "px";
        el.style.overflowAnchor = "none";
        el.insertBefore(k, el.firstChild);
        boyAyarla();
        k.querySelector(".pdf-ornek-x").onclick = kutuKapat;
        k.querySelector(".pdf-ornek-coz").onclick = function () { kutuKapat(); sayfayaKay(i); };
        cozumCiz(yer, el.clientWidth - 24).then(function (l) {
          if (kutu !== k) return;
          var r = k.querySelector(".pdf-ornek-resim"); r.innerHTML = "";
          l.forEach(function (c) { r.appendChild(c); });
          boyAyarla();
        }).catch(function () { if (kutu === k) { kutuKapat(); sayfayaKay(i); } });
      }
      // Anlatıma (kutunun dışına) dokununca kutu kapanır; başka bir ÖRNEK bağlantısı yeni kutuyu açar
      el.addEventListener("click", function (e) {
        if (!kutu || kutu.contains(e.target) || (e.target.closest && e.target.closest(".pdf-bag, .pdf-soru-dugme"))) return;
        kutuKapat();
      });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); draw(e.target); } });
        }, { root: el, rootMargin: "600px 0px" });
        if (akis) {
          var uzak = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              var h = e.target;
              if (e.isIntersecting || !h.getAttribute("data-done")) return;
              h.removeAttribute("data-done");
              h.querySelectorAll("canvas, .pdf-bag").forEach(function (x) { x.remove(); });
              io.observe(h);
            });
          }, { root: el, rootMargin: "5000px 0px" });
          pages.forEach(function (p) { uzak.observe(p); });
          var son = 0, bekle = 0;
          var bak = function () {
            bekle = 0;
            var orta = el.getBoundingClientRect().top + el.clientHeight * 0.4, a = bas - 1, b = bit - 1;
            while (a < b) { var m = (a + b + 1) >> 1; if (pages[m].getBoundingClientRect().top <= orta) a = m; else b = m - 1; }
            if (a + 1 !== son) { son = a + 1; akis.sayfaDegisti(son); }
          };
          el.addEventListener("scroll", function () { if (token === pdfRenderToken && !bekle) bekle = requestAnimationFrame(bak); });
          bak();
        }
        pages.forEach(function (p) { io.observe(p); });
      } else {
        pages.forEach(draw);
      }
    }).catch(function () {
      if (token !== pdfRenderToken) return;
      el.innerHTML = fallbackHtml;
    });
  }

  window.KK_renderPdf = renderPdf; // Kitaplar sayfası da kullanır (assets/kitaplar.js)

  function loadVideos() {
    var sources = [];
    if (CFG.sheetCsvUrl) sources.push(CFG.sheetCsvUrl);
    sources.push("data/videos.csv?v=" + Date.now());

    function tryNext(i) {
      if (i >= sources.length) return Promise.resolve([]);
      return fetch(sources[i], { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (t) {
          var rows = parseCSV(t);
          if (!rows.length && i + 1 < sources.length) return tryNext(i + 1);
          return rows;
        })
        .catch(function () { return tryNext(i + 1); });
    }

    return tryNext(0).then(function (rows) {
      return rows
        .map(function (r) {
          return {
            liste: r.liste,
            sira: parseInt(r.sira, 10) || 0,
            baslik: r.baslik || "",
            id: videoId(r.video),
            pdfs: pdfList(r.pdf)
          };
        })
        .filter(function (v) { return v.id; });
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function norm(s) {
    return String(s).toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // ---------- Ana sayfa ----------

  function renderHome() {
    var box = document.getElementById("courses");
    // "Sen hangisisin?" (kk-kitle-v1) lise / sınav ise YKS dersleri önce gelir (11.12.2026 kullanıcı)
    var kitle = ""; try { kitle = localStorage.getItem("kk-kitle-v1") || ""; } catch (e) {}
    var dersler = CFG.dersler.slice();
    if (kitle === "lise" || kitle === "sinav") {
      dersler = dersler.filter(function (d) { return /^yks-/.test(d.id); })
        .concat(dersler.filter(function (d) { return !/^yks-/.test(d.id); }));
    }
    loadVideos().then(function (videos) {
      box.innerHTML = dersler.map(function (d) {
        var n = videos.filter(function (v) { return v.liste === d.id; }).length;
        // Ortak klasör linki "PDF'li ders" sayısına katılmaz; sadece derse özel PDF'ler sayılır.
        var withPdf = videos.filter(function (v) {
          return v.liste === d.id && v.pdfs.some(function (p) { return !/\/folders\//.test(p.url); });
        }).length;
        if (!d.aktif) {
          return '<div class="card soon"><span class="badge">Yakında</span><h3>' + esc(d.ad) +
            "</h3><p>" + esc(d.aciklama) + "</p></div>";
        }
        return '<a class="card" href="ders.html?liste=' + encodeURIComponent(d.id) + '">' +
          '<span class="badge">' + (d.dil === "en" ? "English" : "Türkçe") + "</span>" +
          "<h3>" + esc(d.ad) + "</h3><p>" + esc(d.aciklama) + "</p>" +
          '<div class="meta">' + (n ? n + " video" + (withPdf ? " · " + withPdf + " PDF'li ders" : "") : "Videolar ekleniyor") +
          "</div></a>";
      }).join("");
    });
  }

  // Ana sayfadaki Dersler kutusu: aktif dersler ve video sayıları
  function renderAnaDersler() {
    var box = document.getElementById("ana-dersler");
    loadVideos().then(function (videos) {
      box.innerHTML = CFG.dersler.filter(function (d) { return d.aktif; }).map(function (d) {
        var n = videos.filter(function (v) { return v.liste === d.id; }).length;
        return '<a href="ders.html?liste=' + encodeURIComponent(d.id) + '">' + esc(d.kisaAd || d.ad) +
          (n ? " <small>" + n + " video</small>" : "") + "</a>";
      }).join("");
    });
  }

  // ---------- Ders sayfası ----------

  // ✏️ Kendini test et: videoya bağlı çalışma soruları (data/video-sorular/<ders id>.js → window.KK_VS).
  // Öğrenci soruyu kâğıtta çözer, cevaba bakar, "Çözdüm" ya da "Çözemedim" der. Puan yok.
  // Kayıt sadece cihazda: localStorage "kk-ders-v1" → vs[video kimliği][soru no] = 1 çözdü | 0 çözemedi.
  var KT_DEPO = "kk-ders-v1";
  var SURUM = (function () {
    var sc = document.currentScript, m = sc && /[?&]v=(\w+)/.exec(sc.src);
    return m ? m[1] : String(Date.now());
  })();
  function ktOku() { try { return JSON.parse(localStorage.getItem(KT_DEPO)) || {}; } catch (e) { return {}; } }
  function ktYaz(k) { try { localStorage.setItem(KT_DEPO, JSON.stringify(k)); } catch (e) {} }
  function scriptYukle(src) {
    return new Promise(function (ok) {
      var el = document.createElement("script");
      el.src = src; el.onload = ok; el.onerror = ok;
      document.head.appendChild(el);
    });
  }

  function renderCourse() {
    var params = new URLSearchParams(location.search);
    var dersId = params.get("liste") || "calc1";
    var ders = CFG.dersler.filter(function (d) { return d.id === dersId; })[0];
    var main = document.getElementById("course");

    if (!ders) {
      main.innerHTML = '<div class="notice">Bu ders bulunamadı. <a href="dersler.html">Derslere dön</a></div>';
      return;
    }

    document.title = ders.ad + " – Kuzey Kampüs";
    document.getElementById("course-title").textContent = ders.ad;
    document.getElementById("course-desc").textContent = ders.aciklama;

    var soruYukle = ders.sorular ? scriptYukle("data/video-sorular/" + ders.id + ".js?v=" + SURUM) : Promise.resolve();
    Promise.all([loadVideos(), soruYukle]).then(function (sonuc) {
      var all = sonuc[0];
      var videos = all
        .filter(function (v) { return v.liste === ders.id; })
        .sort(function (a, b) { return a.sira - b.sira; });

      if (!videos.length) {
        var yt = ders.playlist ? ' Bu arada tüm dersleri <a href="https://www.youtube.com/playlist?list=' +
          esc(ders.playlist) + '" target="_blank" rel="noopener">YouTube oynatma listesinden</a> izleyebilirsiniz.' : "";
        main.innerHTML = '<div class="notice">Bu dersin videoları siteye ekleniyor.' + yt + "</div>";
        return;
      }

      var listEl = document.getElementById("list");
      var searchEl = document.getElementById("search");
      var countEl = document.getElementById("count");
      var current = 0;

      function hashIndex() {
        var m = location.hash.match(/v=([A-Za-z0-9_-]{11})/);
        if (!m) return 0;
        for (var i = 0; i < videos.length; i++) if (videos[i].id === m[1]) return i;
        return 0;
      }

      function drawList() {
        var q = norm(searchEl.value.trim());
        var shown = 0;
        listEl.innerHTML = videos.map(function (v, i) {
          if (q && norm(v.baslik).indexOf(q) === -1) return "";
          shown++;
          return '<li><button type="button" data-i="' + i + '"' + (i === current ? ' class="active"' : "") + ">" +
            '<span class="num">' + (i + 1) + "</span><span>" + esc(v.baslik) +
            (v.pdfs.length ? '<span class="pdf-dot">PDF</span>' : "") + "</span>" + ktIsaret(v) + "</button></li>";
        }).join("");
        countEl.textContent = q ? shown + " sonuç" : videos.length + " video";
      }

      // ---- ✏️ Kendini test et ----
      var KT = window.KK_VS || {}, GECME = (CFG.kendiniTest && CFG.kendiniTest.gecme) || 3;
      var ktEl = document.getElementById("kt"), ozetEl = document.getElementById("kt-ozet");
      var kt = null;   // süren tur: { v, deste, i, cozdu, acik }
      function ktSorular(v) { return (KT[v.id] && KT[v.id].sorular) || []; }
      function ktDurum(v) {
        var sor = ktSorular(v), kayit = (ktOku().vs || {})[v.id] || {}, c = 0, d = 0;
        sor.forEach(function (q) { if (kayit[q.no] === 1) c++; if (kayit[q.no] != null) d++; });
        var hedef = Math.min(GECME, sor.length);
        return { n: sor.length, cozulen: c, denendi: d > 0, hedef: hedef, tamam: sor.length > 0 && c >= hedef, kayit: kayit };
      }
      function ktIsaret(v) {
        var d = ktDurum(v);
        if (!d.n) return "";
        if (d.tamam) return '<span class="kt-isaret tamam" title="Ders tamam: soruları çözdün" aria-label="Ders tamam">✓</span>';
        if (d.denendi) return '<span class="kt-isaret yarim" title="Sorular bitmedi: ' + d.cozulen + " / " + d.hedef + '" aria-label="Sorular bitmedi, ' + d.cozulen + " / " + d.hedef + '">✗ ' + d.cozulen + "/" + d.hedef + "</span>";
        return '<span class="kt-isaret bos" title="' + d.n + ' soru seni bekliyor" aria-label="Sorular denenmedi"></span>';
      }
      function ktOzet() {
        var top = 0, coz = 0, tamam = 0, yarim = 0;
        videos.forEach(function (v) {
          var d = ktDurum(v);
          if (!d.n) return;
          top += d.n; coz += d.cozulen;
          if (d.tamam) tamam++; else if (d.denendi) yarim++;
        });
        if (!top) { ozetEl.hidden = true; return; }
        var yuzde = Math.round(coz * 100 / top);
        ozetEl.hidden = false;
        ozetEl.innerHTML = '<div class="kt-ozet-yazi"><strong>✏️ Çalışma soruları: %' + yuzde + " çözüldü</strong> <span>(" + coz + " / " + top + ")" +
          (tamam ? ' · <b class="kt-yesil">✓ ' + tamam + " ders tamam</b>" : "") + (yarim ? ' · <b class="kt-kirmizi">✗ ' + yarim + " ders yarım</b>" : "") + "</span></div>" +
          '<div class="kt-cubuk" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + yuzde + '"><div style="width:' + yuzde + '%"></div></div>';
      }
      function ktGiris(v) {
        kt = null;
        var d = ktDurum(v);
        if (!d.n) { ktEl.hidden = true; ktEl.innerHTML = ""; return; }
        var kalan = ktSorular(v).filter(function (q) { return d.kayit[q.no] !== 1; }).length;
        var hedefYazi = d.hedef === d.n ? (d.n === 1 ? "Soruyu" : d.n + " sorunun hepsini") : d.n + " sorudan " + d.hedef + " tanesini";
        ktEl.hidden = false;
        ktEl.className = "kt" + (d.tamam ? " tamam" : "");
        ktEl.innerHTML = '<div class="kt-bas"><h3>✏️ Kendini test et</h3>' + ktIsaret(v) + "</div>" +
          (d.tamam
            ? "<p>🟢 <strong>Bu ders tamam!</strong> " + d.cozulen + " / " + d.n + " soruyu çözdün." + (kalan ? " İstersen kalan " + kalan + " soruyu da çöz." : "") + "</p>"
            : "<p>Videoyu izledikten sonra kitaptaki çalışma sorularından " + d.n + " soruyu kâğıtta çöz" +
              (KT[v.id] && KT[v.id].kaynak ? " (" + esc(KT[v.id].kaynak) + ")" : "") + ". " +
              hedefYazi + " çözünce bu ders yeşil ✓ olur.</p>" + (d.denendi ? '<p class="kt-durum">Şu ana kadar ' + d.cozulen + " / " + d.n + " soru çözdün.</p>" : "")) +
          '<div class="kt-dugmeler"><button type="button" class="btn primary" data-kt="basla">' +
          (kalan ? (d.denendi ? "Kalan " + kalan + " soruyu çöz →" : "Teste başla →") : "🔁 Yeniden çöz") + "</button></div>";
        ktEl.querySelector('[data-kt="basla"]').addEventListener("click", function () { ktBasla(v); });
      }
      function ktBasla(v) {
        var d = ktDurum(v), sor = ktSorular(v);
        var kalan = sor.filter(function (q) { return d.kayit[q.no] !== 1; });
        kt = { v: v, deste: kalan.length ? kalan : sor.slice(), i: 0, cozdu: 0, onceTamam: d.tamam };
        ktSoru();
      }
      function ktSoru() {
        var q = kt.deste[kt.i], kaynak = (KT[kt.v.id] && KT[kt.v.id].kaynak) || "";
        ktEl.innerHTML = '<div class="kt-bas"><h3>✏️ Soru ' + (kt.i + 1) + " / " + kt.deste.length + "</h3>" +
          '<span class="kt-kaynak">' + esc(kaynak) + (q.no ? " · no. " + q.no : "") + "</span></div>" +
          '<div class="kt-soru">' + q.s + "</div>" +
          '<p class="kt-ipucu">Kâğıtta çöz, sonra cevaba bak.</p>' +
          '<div class="kt-dugmeler"><button type="button" class="btn primary" data-kt="goster">Cevabı göster</button></div>';
        ktEl.querySelector('[data-kt="goster"]').addEventListener("click", ktCevap);
        ktEl.querySelector('[data-kt="goster"]').focus({ preventScroll: true });
      }
      function ktCevap() {
        var q = kt.deste[kt.i];
        var dug = ktEl.querySelector(".kt-dugmeler");
        ktEl.querySelector(".kt-ipucu").remove();
        dug.insertAdjacentHTML("beforebegin", '<div class="kt-cevap"><div>Cevap: <strong>' + q.c + "</strong></div>" +
          (q.cozum ? '<div class="kt-cozum">' + q.cozum + "</div>" : "") + "</div>" + '<p class="kt-soru-alt">Sen de bunu buldun mu?</p>');
        dug.innerHTML = '<button type="button" class="btn kt-evet" data-kt="evet">✓ Çözdüm</button><button type="button" class="btn kt-hayir" data-kt="hayir">✗ Çözemedim</button>';
        dug.querySelector('[data-kt="evet"]').addEventListener("click", function () { ktIsle(true); });
        dug.querySelector('[data-kt="hayir"]').addEventListener("click", function () { ktIsle(false); });
        dug.querySelector('[data-kt="evet"]').focus({ preventScroll: true });
      }
      function ktIsle(cozdu) {
        var q = kt.deste[kt.i], k = ktOku();
        k.vs = k.vs || {};
        var vk = k.vs[kt.v.id] = k.vs[kt.v.id] || {};
        vk[q.no] = cozdu || vk[q.no] === 1 ? 1 : 0;   // çözülmüş soru çözülmüş kalır
        ktYaz(k);
        if (cozdu) kt.cozdu++;
        drawList(); ktOzet();
        kt.i++;
        if (kt.i < kt.deste.length) ktSoru(); else ktSon();
      }
      function ktSon() {
        var v = kt.v, d = ktDurum(v), m = kt.deste.length, yeniTamam = d.tamam && !kt.onceTamam;
        var sonraki = current < videos.length - 1;
        var pdfVar = v.pdfs.length > 0;
        ktEl.className = "kt" + (d.tamam ? " tamam" : "");
        ktEl.innerHTML = '<div class="kt-bas"><h3>' + (yeniTamam ? "🟢 Tebrikler, bu ders tamam!" : d.tamam ? "🟢 Bu ders tamam" : "✏️ Tur bitti") + "</h3>" + ktIsaret(v) + "</div>" +
          "<p>Bu turda " + m + " sorudan <strong>" + kt.cozdu + "</strong> tanesini çözdün. Toplam: " + d.cozulen + " / " + d.n + ".</p>" +
          (d.tamam ? "" : '<p class="kt-durum">Çözemediğin sorular için videonun ilgili kısmını tekrar izle, sonra yeniden dene. Ders, ' +
            (d.hedef === d.n ? "soruların hepsini" : d.hedef + " soruyu") + " çözünce yeşil ✓ olur.</p>") +
          (pdfVar ? '<p class="kt-durum">Daha fazla pratik istersen bütün çalışma soruları PDF\'te.</p>' : "") +
          '<div class="kt-dugmeler">' +
          (d.tamam && sonraki ? '<button type="button" class="btn primary" data-kt="sonraki">Sonraki derse geç →</button>' : "") +
          (!d.tamam ? '<button type="button" class="btn primary" data-kt="tekrar">Kalan soruları yeniden dene</button>' : "") +
          '<button type="button" class="btn" data-kt="kapat">Kapat</button></div>';
        var b;
        if ((b = ktEl.querySelector('[data-kt="sonraki"]'))) b.addEventListener("click", function () { select(current + 1, { scroll: true }); });
        if ((b = ktEl.querySelector('[data-kt="tekrar"]'))) b.addEventListener("click", function () { ktBasla(v); });
        ktEl.querySelector('[data-kt="kapat"]').addEventListener("click", function () { ktGiris(v); });
        if (yeniTamam && window.matchMedia && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) ktEl.classList.add("kutla");
      }

      // ---- 📝 Ödev sorusu: videonun sonundaki soru; öğrenci cevabını yazar, sonra çözüm açılır ----
      var odevEl = document.getElementById("odev");
      function odevSade(x) { return String(x).split("=").pop().replace(/[−–—]/g, "-").replace(/\s/g, "").replace(/^\+/, "").replace(/\.$/, ""); }
      function odevGoster(v) {
        var o = KT[v.id] && KT[v.id].odev;
        if (!odevEl) return;
        if (!o) { odevEl.hidden = true; odevEl.innerHTML = ""; return; }
        odevEl.hidden = false;
        odevEl.innerHTML = '<div class="kt-bas"><h3>📝 Ödev sorusu</h3><span class="kt-kaynak">videonun sonundaki soru</span></div>' +
          '<div class="kt-soru">' + o.s + "</div>" +
          '<form class="odev-satir">' + (o.kontrolsuz ? "" : '<input type="text" autocomplete="off" maxlength="20" placeholder="Cevabın" aria-label="Cevabın">' +
          '<button type="submit" class="btn primary">Kontrol et</button>') + '<button type="button" class="btn" data-odev="coz">Çözümü göster</button></form>' +
          '<p class="odev-sonuc" aria-live="polite" hidden></p>' +
          '<div class="kt-cevap" hidden><div>Cevap: <strong>' + o.c + '</strong></div><div class="kt-cozum">' + o.cozum + "</div></div>";
        var giris = odevEl.querySelector("input"), sonuc = odevEl.querySelector(".odev-sonuc"),
            cevap = odevEl.querySelector(".kt-cevap"), coz = odevEl.querySelector('[data-odev="coz"]');
        function ac() { cevap.hidden = false; coz.hidden = true; }
        coz.addEventListener("click", ac);
        odevEl.querySelector("form").addEventListener("submit", function (e) {
          e.preventDefault();
          if (!giris) { ac(); return; }
          if (!giris.value.trim()) { giris.focus(); return; }
          var dogru = odevSade(giris.value) === odevSade(o.c);
          sonuc.hidden = false;
          sonuc.className = "odev-sonuc " + (dogru ? "kt-yesil" : "kt-kirmizi");
          sonuc.textContent = dogru ? "✓ Doğru! Cevabını videonun yorumlarına da yaz." : "✗ Olmadı. Bir daha dene ya da çözüme bak.";
          if (dogru) ac();
        });
      }

      // kitaplar.js pdfKutu ile aynı düzen: tarayıcı izin verirse gerçek tam ekran, vermezse sayfayı kaplayan görünüm; Esc ya da ✕ ile çıkılır
      function tamEkranKur(kap, el, dugme) {
        function tamEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
        function oranla(f) { var o = el.scrollTop / (el.scrollHeight || 1); f(); requestAnimationFrame(function () { el.scrollTop = o * el.scrollHeight; }); }
        function tus(e) { if (e.key === "Escape" && !tamEl()) kapat(); }
        function degisti() { if (!tamEl()) kapat(); }
        function kapat() {
          document.removeEventListener("keydown", tus);
          document.removeEventListener("fullscreenchange", degisti);
          document.removeEventListener("webkitfullscreenchange", degisti);
          if (tamEl() === kap) {
            var s = (document.exitFullscreen || document.webkitExitFullscreen).call(document);
            if (s && s.catch) s.catch(function () {});
          }
          oranla(function () { kap.classList.remove("tam"); document.documentElement.classList.remove("tam-ekranda"); });
        }
        el.tabIndex = -1;
        kap.querySelector(".tam-kapat").onclick = kapat;
        dugme.onclick = function () {
          oranla(function () { kap.classList.add("tam"); document.documentElement.classList.add("tam-ekranda"); });
          document.addEventListener("keydown", tus);
          var iste = kap.requestFullscreen || kap.webkitRequestFullscreen;
          if (iste) try {
            var s = iste.call(kap);
            setTimeout(function () {
              document.addEventListener("fullscreenchange", degisti);
              document.addEventListener("webkitfullscreenchange", degisti);
            }, 0);
            if (s && s.catch) s.catch(function () {});
          } catch (e) {}
          el.focus({ preventScroll: true });
        };
      }

      function showPdf(v, k) {
        var box = document.getElementById("pdf");
        if (!v.pdfs.length) {
          box.innerHTML = '<header><strong>Ders notu</strong></header><div class="pdf-empty">Bu dersin PDF\'i yakında eklenecek.</div>';
          return;
        }
        var tabs = v.pdfs.length > 1 ? v.pdfs.map(function (p, j) {
          return '<button type="button" class="tab' + (j === k ? " active" : "") + '" data-k="' + j + '">' + esc(p.ad) + "</button>";
        }).join("") : "";
        var head = v.pdfs.length > 1 ? "Ders notları" : esc(v.pdfs[0].ad);
        var url = v.pdfs[k].url;
        var local = isLocalPdf(url);
        var folder = /\/folders\//.test(url);
        var dl = CFG.pdfIndirme === false ? "" : local ?
          '<a class="btn" href="' + esc(url) + '" download="' + esc(pdfFileName(v, v.pdfs[k])) + '">⬇ İndir</a>' :
          '<a class="btn" href="' + esc(pdfDownloadUrl(url)) + '" target="_blank" rel="noopener"' + (folder ? "" : " download") + ">" +
          (folder ? "Klasörü aç" : "⬇ İndir") + "</a>";
        // Tam ekran (30.12.2026 kullanıcı): PDF'in kendisi değil bu görünüm büyür, Solution düğmesi orada da çalışır
        document.documentElement.classList.remove("tam-ekranda");
        var openFull = local ? '<button type="button" class="btn ders-tam-ac">⛶ Tam ekran</button>' : "";
        box.innerHTML = "<header><strong>" + head + "</strong>" + tabs + openFull + dl + "</header>" +
          (local ? '<div class="kitap-pdf-kap"><button type="button" class="tam-kapat" aria-label="Tam ekrandan çık" title="Çık (Esc)">✕</button><div class="pdf-frame pdf-view" aria-label="' + esc(v.pdfs[k].ad) + '"></div></div>' :
          '<iframe class="pdf-frame" src="' + esc(pdfEmbedUrl(v.pdfs[k].url)) + '" title="' + esc(v.pdfs[k].ad) + '" loading="lazy"></iframe>');
        if (local) {
          renderPdf(box.querySelector(".pdf-view"), url,
            '<div class="pdf-empty">PDF burada gösterilemedi. <a href="' + esc(url) + '" target="_blank" rel="noopener">Yeni sekmede açın</a>.</div>', { cozumKutu: true });
          tamEkranKur(box.querySelector(".kitap-pdf-kap"), box.querySelector(".pdf-view"), box.querySelector(".ders-tam-ac"));
        }
        Array.prototype.forEach.call(box.querySelectorAll(".tab"), function (t) {
          t.addEventListener("click", function () { showPdf(v, +t.getAttribute("data-k")); });
        });
      }

      function select(i, opts) {
        current = Math.max(0, Math.min(videos.length - 1, i));
        var v = videos[current];
        document.getElementById("player").innerHTML =
          '<iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0" title="' + esc(v.baslik) +
          '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
        document.getElementById("now-title").textContent = v.baslik;
        document.getElementById("now-sub").textContent = (current + 1) + " / " + videos.length;
        document.getElementById("prev").disabled = current === 0;
        document.getElementById("next").disabled = current === videos.length - 1;
        document.getElementById("yt").href = "https://www.youtube.com/watch?v=" + v.id;
        showPdf(v, 0);
        ktGiris(v);
        odevGoster(v);
        if (!opts || !opts.fromHash) history.replaceState(null, "", "#v=" + v.id);
        drawList();
        if (opts && opts.scroll) window.scrollTo({ top: 0, behavior: "smooth" });
      }

      listEl.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-i]");
        if (b) select(+b.getAttribute("data-i"), { scroll: window.innerWidth <= 900 });
      });
      searchEl.addEventListener("input", drawList);
      document.getElementById("prev").addEventListener("click", function () { select(current - 1); });
      document.getElementById("next").addEventListener("click", function () { select(current + 1); });
      window.addEventListener("hashchange", function () { select(hashIndex(), { fromHash: true }); });

      ktOzet();
      select(hashIndex(), { fromHash: true });
    });
  }

  // ---------- İletişim sayfası ----------

  function renderContact() {
    var form = document.getElementById("contact-form");
    var mail = CFG.iletisimEposta;
    var line = document.getElementById("contact-email-line");
    line.innerHTML = mail
      ? 'E-posta: <a href="mailto:' + esc(mail) + '">' + esc(mail) + "</a>"
      : "E-posta adresi yakında eklenecek.";

    if (CFG.whatsapp) {
      var wa = document.getElementById("wa-btn");
      wa.href = "https://wa.me/" + CFG.whatsapp.replace(/\D/g, "") +
        "?text=" + encodeURIComponent("Merhaba, Kuzey Kampüs sitesinden yazıyorum.");
      wa.hidden = false;
    }

    // iletisim.html?konu=kampus gibi linkler konu seçimini doldurur
    var konuParam = new URLSearchParams(location.search).get("konu");
    var konuHarita = { "kampus": "Kampüsün İçinden – paylaşım", "kampus-okul": "Kampüsün İçinden – okulumu ekleyin",
      "kampus-sinav": "Kampüsün İçinden – geçmiş sınav gönderiyorum" };
    var okulHarita = { odtu: "ODTÜ", bogazici: "Boğaziçi", itu: "İTÜ" };
    if (konuParam && konuHarita[konuParam]) form.elements.konu.value = konuHarita[konuParam];
    if (konuParam === "kampus-sinav") {
      var okulAd = okulHarita[new URLSearchParams(location.search).get("okul")] || "";
      if (okulAd && !form.elements.okul.value) form.elements.okul.value = okulAd;
      if (!form.elements.mesaj.value) form.elements.mesaj.value = (okulAd ? okulAd + " " : "") +
        "geçmiş sınavlarını gönderiyorum (ders, yıl, vize/final):\n\n" +
        "Not: Sınav dosyalarını (PDF ya da fotoğraf) açılacak e-postaya ek olarak eklemeyi unutma.";
    }

    form.addEventListener("input", function () { document.getElementById("form-error").hidden = true; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var err = document.getElementById("form-error");
      if (!f.ad.value.trim() || !f.mesaj.value.trim()) { err.hidden = false; return; }
      err.hidden = true;
      if (!mail) { err.textContent = "E-posta adresi henüz eklenmedi."; err.hidden = false; return; }
      var subject = "[Kuzey Kampüs] " + f.konu.value + " – " + f.ad.value.trim();
      var body = [
        "Konu: " + f.konu.value,
        "Ad Soyad: " + f.ad.value.trim(),
        "Okul / Bölüm / Sınıf: " + f.okul.value.trim(),
        "",
        f.mesaj.value.trim()
      ].join("\n");
      location.href = "mailto:" + mail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("contact-form")) renderContact();
    var yt = document.querySelectorAll("[data-yt]");
    Array.prototype.forEach.call(yt, function (a) { a.href = CFG.youtubeKanal; });
    if (CFG.whatsappKanal) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-wa-kanal]"), function (a) {
        a.href = CFG.whatsappKanal;
        a.hidden = false;
      });
      Array.prototype.forEach.call(document.querySelectorAll("[data-wa-kanal-kutu]"), function (el) {
        el.hidden = false;
      });
    }
    // 📤 Paylaş düğmeleri (data-paylas="adres"): telefonda sistemin paylaşım menüsü, bilgisayarda link kopyalanır.
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-paylas]");
      if (!btn) return;
      e.preventDefault();
      var url = btn.getAttribute("data-paylas") || "https://kuzeykampuscalculus.com/";
      var metin = btn.getAttribute("data-paylas-metin") || "Kuzey Kampüs: matematiği ezberlemeden, anlayarak öğren.";
      var dokunmatik = window.matchMedia && matchMedia("(pointer: coarse)").matches;
      if (navigator.share && dokunmatik) {
        navigator.share({ title: "Kuzey Kampüs", text: metin, url: url }).catch(function () {});
        return;
      }
      var eski = btn.getAttribute("data-eski") || btn.innerHTML;
      btn.setAttribute("data-eski", eski);
      var tamam = function () {
        btn.textContent = "✓ Link kopyalandı";
        setTimeout(function () { btn.innerHTML = eski; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(tamam, function () { window.prompt("Linki kopyala:", url); });
      else window.prompt("Linki kopyala:", url);
    });
    var sayac = document.querySelector("[data-sayac]");
    // ⭐ Karşılama (sadece ana sayfa, [data-sayac] olan sayfa): kısacık yıldızlar + 3 sn'lik küçük yazı, sonra kaybolur.
    // Aynı cihazda günde bir kez (kk-karsilama → gun). Bugünkü ya da toplam sayı 100'ün katındaysa yazı tebrik olur
    // (her eşik cihazda bir kez: kk-karsilama → esik). Ekranı kaplamaz, tıklamayı engellemez; "hareketi azalt" açıksa yıldız yok.
    var karsilandi = false;
    var karsila = function (gun, toplam) {
      if (karsilandi) return;
      karsilandi = true;
      var k = {};
      try { k = JSON.parse(localStorage.getItem("kk-karsilama") || "{}") || {}; } catch (e) {}
      var d = new Date();
      var bugunYerel = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
      var f = function (n) { return n.toLocaleString("tr-TR"); };
      var metin = null, esik = null;
      if (gun && gun % 100 === 0) { esik = "g" + bugunYerel + ":" + gun; metin = "🎉 Bugün " + f(gun) + " kişiye ulaştık! Ders çalışmak için harika bir yerdesin."; }
      else if (toplam && toplam % 100 === 0) { esik = "t" + toplam; metin = "🎉 Toplam " + f(toplam) + ". ziyaretçiye ulaştık! Ders çalışmak için harika bir yerdesin."; }
      if (esik && k.esik === esik) metin = null;
      if (!metin && k.gun !== bugunYerel) metin = "⭐ Ders çalışmak için harika bir yere geldin!";
      if (!metin) return;
      k.gun = bugunYerel;
      if (esik) k.esik = esik;
      try { localStorage.setItem("kk-karsilama", JSON.stringify(k)); } catch (e) {}
      var azHareket = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!azHareket) {
        var kat = document.createElement("div");
        kat.className = "karsila-yildizlar";
        kat.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 18; i++) {
          var y = document.createElement("span");
          y.textContent = i % 3 ? "✦" : "⭐";
          y.style.left = (5 + Math.random() * 90) + "%";
          y.style.top = (20 + Math.random() * 50) + "%";
          y.style.fontSize = (12 + Math.random() * 16) + "px";
          y.style.animationDelay = (Math.random() * 0.35) + "s";
          y.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
          kat.appendChild(y);
        }
        document.body.appendChild(kat);
        setTimeout(function () { kat.remove(); }, 1800);
      }
      var yazi = document.createElement("div");
      yazi.className = "karsila-yazi";
      yazi.setAttribute("role", "status");
      yazi.textContent = metin;
      document.body.appendChild(yazi);
      setTimeout(function () { yazi.classList.add("gorun"); }, azHareket ? 0 : 500);
      setTimeout(function () { yazi.classList.remove("gorun"); }, (azHareket ? 0 : 500) + 3000);
      setTimeout(function () { yazi.remove(); }, (azHareket ? 0 : 500) + 3600);
    };
    if (sayac) setTimeout(function () { karsila(null, null); }, 2500);   // sayı geç gelirse karşılama beklemesin
    // 👁 Ana sayfanın altındaki küçük sayaç: GoatCounter'dan "Bugün X · Toplam Y" (tekil varsa o, yoksa görüntüleme).
    // Gün GoatCounter'a göre UTC'dir (Türkiye saatiyle 03.00–03.00); herkese açık sayaç saat kabul etmiyor (02.12.2026 kararı).
    // GoatCounter ayarlarında "Allow adding visitor counts on your website" açık olmalı; toplam alınamazsa hiç görünmez.
    if (sayac && window.fetch) {
      // 08.12.2026: iki sayı: kişi (olay/ziyaret) ve sayfa (olay/sayfa). Bu sayımlar 08.12.2026 ~16.00 UTC'de başladı;
      // öncesi için ONCEKI eklenir (24.11–08.12 arası tahmin: ana sayfa açılışı ≈ kişi, sayfa açılışı tıklamalar hariç).
      var ONCEKI = { kisi: 140, sayfa: 810 };
      var gcYol = function (y) { return "https://kuzeykampus.goatcounter.com/counter/" + encodeURIComponent(y) + ".json"; };
      var al = function (u) {
        return fetch(u, { cache: "no-store" })
          .then(function (r) { if (r.status === 404) return { count: 0 }; if (!r.ok) throw new Error(); return r.json(); })
          .then(function (d) { return parseInt(String(d.count == null ? "" : d.count).replace(/[^\d]/g, ""), 10) || 0; });
      };
      var bugun = new Date().toISOString().slice(0, 10);   // UTC tarihi
      var yok = function () { return null; };
      Promise.all([
        al(gcYol("olay/ziyaret")), al(gcYol("olay/ziyaret") + "?start=" + bugun).catch(yok),
        al(gcYol("olay/sayfa")), al(gcYol("olay/sayfa") + "?start=" + bugun).catch(yok)
      ]).then(function (s) {
          var kT = s[0] + ONCEKI.kisi, kG = s[1], sT = s[2] + ONCEKI.sayfa, sG = s[3];
          karsila(kG, kT);
          var f = function (n) { return n.toLocaleString("tr-TR"); };
          sayac.querySelector("span").textContent =
            (kG != null ? "Bugün " + f(kG) + " kişi, " + f(sG || 0) + " sayfa · " : "") +
            "Toplam " + f(kT) + " kişi, " + f(sT) + " sayfa";
          sayac.hidden = false;
        }).catch(function () { karsila(null, null); });
    } else if (sayac) karsila(null, null);
    // 💡 Biliyor muydun?: [data-ipucu] olan yere sitedeki bir özelliği tanıtan kısa satır (her açılışta rastgele, açılır pencere değil).
    // "sakla": o sayfada gösterilmez (öğrenci zaten oradadır; adı böyle başlayan sayfalar, "tam": sadece tam o sayfa). oyun.js test sonucunda KK_IPUCU.ciz() ile yeniler.
    var IPUCLARI = [
      { m: 'Yeni: <a href="madenler.html">⛏️ Kuzey\'in Madenleri</a>: madenleri al, ürettir, 💎 elmas topla. Bilgisayara ya da arkadaşlarına karşı strateji oyunu!', sakla: "madenler" },
      { m: 'Yeni: <a href="anlat.html">🤐 Anlat Anlatabilirsen</a>: kelimeyi takımına anlat, yasak kelimeleri sakın söyleme! 2–4 takım, 4 seviye.', sakla: "anlat" },
      { m: 'Yeni: <a href="lise-yolu.html">🏔️ Matematik Yolu: Lise</a>: mutlak değerin adımlarını bil, dağcın zirveye tırmansın! Bilgisayara karşı da oynanır.', sakla: "lise-yolu" },
      { m: 'Yeni: <a href="word-path.html">👑 Word Path</a>: İngilizce kelimeleri bil, piyonun saraya tırmansın! 1–4 kişi.', sakla: "word-path" },
      { m: 'Yeni: <a href="obur-kelime.html">🐛 Obur ile İngilizce</a>: kelimeleri gör, dinle, yaz, cümlede kullan!', sakla: "obur-kelime" },
      { m: 'Yeni: <a href="kucuk-kuzey.html">🐧 Küçük Kuzey</a>: <a href="kucuk-kuzey.html#kelime">Kelime Adası</a>\'nda koşarak İngilizce kelime öğren!', sakla: "kucuk-kuzey" },
      { m: 'Yeni: <a href="obur-yolu.html">🌈 Obur\'un Yolu</a>: kesirleri, toplamayı, çıkarmayı, çarpmayı, bölmeyi ve parayı Obur\'la öğren, gökkuşağından geçip yukarı tırman!', sakla: "obur-yolu" },
      { m: 'Yeni: <a href="matematik-yolu.html">🧮 Matematik Yolu</a>: 3. sınıflar için! Toplama, çıkarma, çarpma, bölme, para, kesir, saat; adımları bil, piyonun zirveye tırmansın. 1–4 kişi.', sakla: "matematik-yolu" },
      { m: 'Yeni: <a href="evet.html">🙊 Evet Deme Hayır De</a>: tuzak sorulara evet ve hayır demeden cevap ver, piyonun tahta yürüsün! Ailece 2–4 kişi.', sakla: "evet" },
      { m: 'Yeni: <a href="aile.html">🏠 Aile Oyunları</a> bir arada: çocuklarla, büyüklerle aynı masada oynayın.', sakla: "aile" },
      { m: 'Yeni: <a href="bil.html">🎙 Bil Bakalım</a>: sunucu tanımı okur, sen kelimeyi bil, harf açtır ya da pas de! 1–4 yarışmacı.', sakla: "bil" },
      { m: 'Yeni: <a href="dilim.html">🥧 Dilim Dilim</a>: zar at, soruyu bil, altı dilimi topla! 2–4 kişi, ekip ya da bilgisayara karşı.', sakla: "dilim" },
      { m: 'Yeni: <a href="bambam.html">💣 Bam Bam</a>: kelimeni söyle, sıranı sav, bomba sende patlamasın! Ailece 2–10 kişi.', sakla: "bambam" },
      { m: 'Yeni: <a href="kelime.html">🗣 Kelime Yarışması</a>: biri tanımı okur, öbürü kelimeyi bulur. Aileyle, arkadaşlarla oyna!', sakla: "kelime" },
      { m: 'Yeni: <a href="kivilcim.html">🔥 Kıvılcım</a>: kahramanını seç, kartlarını oyna, ayakta kal. Bilgisayara ya da arkadaşlarına karşı kart savaşı!', sakla: "kivilcim" },
      { m: 'Yeni: <a href="kervansaray.html">🐪 Kervansaray</a>: pul topla, baharat al, maden kur, siparişleri teslim et. Bilgisayara karşı strateji oyunu!', sakla: "kervansaray" },
      { m: 'Yeni: <a href="konusma.html#diyalog">💬 Conversation</a>: günlük konuşmalarda rolünü seç, karşılıklı konuş; doğru telaffuz ettiğin kelimeler yeşil yanar.', sakla: "konusma" },
      { m: 'Yeni: <a href="konusma.html#yol">📖 Reading Aloud · Sesli Okuma</a>: her gün bir metni sesli oku; bütün cümleler %100 doğru olunca sonraki seviye açılır. Masallar ya da matematik İngilizcesi, 50 seviye.', sakla: "konusma" },
      { m: 'Yeni: <a href="konusma.html#kendin">🗣 Speaking · Konuşma</a>: Türkçe cümleyi gör, İngilizcesini kendin kurup söyle. Her seviye bir kalıp; 50 seviye, 500 cümle.', sakla: "konusma" },
      { m: 'Yeni: <a href="bulmaca.html">🧩 Bulmacalar</a> sayfasında 15 oyun var: 🔢 Sudoku ve 🐧 Kuzey\'in Sudokusu (işlemli, kafesli), kafesler, tuğla-havuz-yol, yüzde, terazi, mutlak değer, fonksiyon makinesi. Her gün bir 📅 Günün Bulmacası!', sakla: "bulmaca" },
      { m: 'Yeni: <a href="obur.html">🐛 Obur</a>: yeraltında kaz, üstünde sayı yazan böcekleri ye. Midesi tam 1 olunca doyar ve büyür; beş katta beş boss!', sakla: "obur" },
      { m: 'Yeni: <a href="kule.html">🧱 Kesir Kulesi</a>: düşen blokların boyu üstündeki sayı kadar. Satırı tam doldur, toplam 1 olunca satır patlasın!', sakla: "kule" },
      { m: 'Yeni: <a href="masa.html">🎲 Masa Oyunları</a>: Mangala, Satranç, Amiral Battı, Tuğla Yolu, Go, Reversi… 12 oyun, bilgisayara karşı ya da arkadaşınla!', sakla: "masa" },
      { m: 'Yeni: <a href="penguen.html">🐧 Kuzey\'in Macerası</a>: penguenle koş, zıpla; doğru cevabın kutusuna alttan vur, kapıyı aç. Beş dünya, beş dev!', sakla: "penguen" },
      { m: 'Her gün sabah, öğle ve akşam <a href="kamp.html">🏕 Ders Çalışma Kampları</a> var: başka öğrencilerle aynı saatte ders çalış, molada zil çalsın.', sakla: "kamp", tam: true },
      { m: 'İngilizce\'de <a href="oyun.html#en-bolume-ozel">🎓 Bölüme Özel İngilizce</a> var: Calculus, Ekonomi, İşletme, Mühendislik, Psikoloji ve Siyaset Bilimi terimleri.' },
      { m: 'Her gün <a href="canli.html">🔴 Canlı Yarışma</a> var: herkes aynı anda aynı soruları çözer. Saatleri Hızlı Test sayfasındaki kırmızı şeritte.', sakla: "canli" },
      { m: 'Hızlı Test\'te kaçırdığın Calculus ve YKS soruları <a href="oyun.html#yks-zor">📌 Zorlandıklarım</a> destesinde toplanır; doğru yapınca desteden çıkar.' },
      { m: 'İngilizce\'de kaçırdığın kelimeler <a href="oyun.html#ingilizce">📌 Zorlandıklarım</a> destesinde toplanır; doğru yapınca desteden çıkar.' },
      { m: 'İngilizce kelimeleri <a href="oyun.html#ingilizce">✍️ klavyeyle yazarak</a> da çalışabilirsin; her grupta Boşluk, Ters yön ve Eş / Zıt testleri de var.' },
      { m: 'Hızlı Test\'te <a href="oyun.html#almanca">🇩🇪 Almanca</a>, <a href="oyun.html#fransizca">🇫🇷 Fransızca</a>, <a href="oyun.html#japonca">🇯🇵 Japonca</a> ve <a href="oyun.html#rusca">🇷🇺 Rusça</a> da var: Hızlı Test\'teki 🌍 Diller sekmesinden dilini seç. Kelimeleri sesiyle birlikte ezberle.' },
      { m: 'Hızlı Test\'te <a href="oyun.html#yks">📘 YKS</a> sekmesi var: Temel Kavramlar\'ın bütün konuları, 🔁 Konu Tekrarı ve ✅ Doğru / Yanlış.' },
      { m: 'Okulunun vize–final sınavını <a href="kampus.html">🏛 Kampüsün İçinden</a>\'den gönderebilirsin; okuluna özel hazırlık birlikte büyüyor.', sakla: "kampus" },
      { m: '🚩 Bir soruda hata görürsen cevaptan sonra çıkan "Hata bildir"e dokun; e-postan kendiliğinden hazırlanır.' },
      { m: 'Calculus derslerinin <a href="dersler.html">📚 videoları ve PDF notları</a> bir arada; her dersin notu videonun yanında.', sakla: "ders" }
    ];
    var sayfaAdi = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
    window.KK_IPUCU = {
      ciz: function (el) {
        if (!el) return;
        var l = IPUCLARI.filter(function (t) { return !t.sakla || (t.tam ? sayfaAdi !== t.sakla : sayfaAdi.indexOf(t.sakla) !== 0); });
        var t = l[Math.floor(Math.random() * l.length)];
        el.innerHTML = '<strong>💡 Biliyor muydun?</strong> ' + t.m;
        el.hidden = false;
      }
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-ipucu]"), function (el) { window.KK_IPUCU.ciz(el); });
    if (document.getElementById("courses")) renderHome();
    if (document.getElementById("ana-dersler")) renderAnaDersler();
    if (document.getElementById("course")) renderCourse();
  });
})();

// 🧰 Araçlar (27.12.2026 kullanıcı): ekranın solunda küçük düğme; dosyalar (araclar.js, arac-motor.js, araclar.css) yalnız basınca iner.
// Test, sınav, yarışma ve oyun sayfalarında yoktur (TYT/AYT'de hesap makinesi yasak); kitapta soru kartı ya da "Kendini test et" sorusu açıkken gizlenir.
(function () {
  "use strict";
  var ben = document.currentScript, kok = ben.src.replace(/assets\/app\.js.*$/, ""), v = (/\?.*$/.exec(ben.src) || [""])[0];
  var sayfa = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, ""), konu = /\/(konu|makaleler)\//.test(location.pathname);
  if (!konu && ["index", "dersler", "ders", "kitaplar", "kampus", "makaleler"].indexOf(sayfa) < 0) return;
  function yukle(tamam, hata) {
    if (window.KK_ARAC) return tamam();
    var c = document.createElement("link"); c.rel = "stylesheet"; c.href = kok + "assets/araclar.css" + v; c.onload = function () {
      var a = document.createElement("script"); a.src = kok + "assets/arac-motor.js" + v; a.onerror = hata; a.onload = function () { var b = document.createElement("script"); b.src = kok + "assets/araclar.js" + v; b.onload = tamam; b.onerror = hata; document.head.appendChild(b); }; document.head.appendChild(a);
    }; c.onerror = hata; document.head.appendChild(c);
  }
  function kur() {
    var b = document.createElement("button"); b.type = "button"; b.className = "arac-dugme"; b.setAttribute("aria-label", "Araçlar: hesap makinesi ve grafik çizici"); b.setAttribute("aria-expanded", "false");
    b.innerHTML = '<span aria-hidden="true">🧰</span><small>Araçlar</small>';
    b.onclick = function () { b.disabled = true; yukle(function () { b.disabled = false; window.KK_ARAC.menu(b); }, function () { b.disabled = false; }); };
    document.body.appendChild(b);
    var ana = document.querySelector("main"), bekle = 0; if (!ana) return;
    function bak() {
      bekle = 0; var s = !!document.querySelector('.ksr-kart, #kt .kt-soru, #sekme-denemeler[aria-selected="true"]');
      if (s === b.hidden) return; b.hidden = s; if (s && window.KK_ARAC) window.KK_ARAC.kapat();
    }
    new MutationObserver(function () { if (!bekle) bekle = setTimeout(bak, 80); }).observe(ana, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
    bak();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
})();

// 🎥 Tanıtım videoları (10.12.2026 kullanıcı): [data-tanitim="<YouTube kimliği>"] düğmesi videoyu sayfada pencerede açar.
// YouTube ancak dokununca yüklenir (youtube-nocookie). data-acilis="<ISO tarih>" varsa düğme o andan önce gizli kalır
// (YouTube'da planlanmış video). data-olay → GoatCounter "olay/tanitim/<olay>".
(function () {
  var dugmeler = document.querySelectorAll("[data-tanitim]");
  if (!dugmeler.length) return;
  var perde, son;
  function kapat() { if (perde) { perde.remove(); perde = null; document.removeEventListener("keydown", tus); if (son) son.focus(); } }
  function tus(e) { if (e.key === "Escape") kapat(); }
  function ac(btn) {
    if (perde) return;
    son = btn;
    perde = document.createElement("div");
    perde.className = "tanitim-perde";
    perde.setAttribute("role", "dialog"); perde.setAttribute("aria-modal", "true");
    var baslik = (btn.querySelector("strong") || btn).textContent;
    perde.setAttribute("aria-label", baslik);
    perde.innerHTML = '<div class="tanitim-kutu"><button type="button" class="tanitim-kapat" aria-label="Kapat">✕</button>' +
      '<div class="tanitim-video"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(btn.getAttribute("data-tanitim")) +
      '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></div>';
    perde.querySelector("iframe").title = baslik;
    perde.addEventListener("click", function (e) { if (e.target === perde || e.target.classList.contains("tanitim-kapat")) kapat(); });
    document.body.appendChild(perde);
    document.addEventListener("keydown", tus);
    perde.querySelector(".tanitim-kapat").focus();
    if (window.KK_SAY) window.KK_SAY("olay/tanitim/" + (btn.getAttribute("data-olay") || "izle"), "Tanıtım videosu: " + baslik);
  }
  Array.prototype.forEach.call(dugmeler, function (btn) {
    var acilis = btn.getAttribute("data-acilis");
    if (acilis) {
      var t = Date.parse(acilis);
      var goster = function () { btn.hidden = false; };
      if (Date.now() >= t) goster(); else if (t - Date.now() < 864e5) setTimeout(goster, t - Date.now());
    }
    btn.addEventListener("click", function () { ac(btn); });
  });
})();
