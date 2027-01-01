/* 📖 "Nasıl oynanır?" kartı (27.12.2026 kullanıcı): her oyunda başlığın altındaki düğme; ilk girişte bir kez kendiliğinden açılır.
   Kart açılınca "kk-kart" olayı gider, süreli oyunlar durur. Yeni oyun = KART satırı + sayfaya bu dosya. */
(function () {
  "use strict";
  var KART = {
    bambam: ["Bomba sendeyken patlamasın!", ["Ekrana bir konu gelir, bombayı ateşleyin.", "Bomba kimdeyse konuya uyan <b>bir</b> kelime söyler, büyük düğmeye basar ve telefonu hemen yanındakine verir.", "Söylenen kelime bir daha söylenmez. Kelimen kabul edilmezse sıra sende kalır.", "⏰ 10 saniyede söyleyemezsen konu kendiliğinden değişir. Telefonu yine yanındakine ver.", "💥 Bomba kimde patlarsa o bir can kaybeder.", "Canı biten elenir, sona kalan kazanır."], "Bilgisayarda oynuyorsanız ekran ortada durur, bomba ekranda isimden isme geçer.", ["💣", "Cep telefonuyla oynuyorsanız bombanız telefon!", "Telefonu elden ele dolaştırın. Kimin elinde patlarsa o yanar."]],
    bil: ["Tanımdan kelimeyi bul!", ["Bir kişi sunucu olur, ekrana yalnız o bakar.", "Sunucu kelimenin kaç harfli olduğunu ve tanımını okur.", "Sırası gelen cevabı söyler, bir harf açtırır ya da pas der. Süre 20 saniye.", "Bilemezse ya da süre dolarsa aynı soru sıradakine geçer.", "Kelime 10 puan, açılan her harf 2 puan düşürür. En çok puanı toplayan kazanır."]],
    anlat: ["Yasak kelimeleri söylemeden anlat!", ["Takımlara ayrılın. Biri anlatır, takımı kelimeyi bulur.", "Kartın altındaki yasak kelimeleri söylemek, el kol hareketi ve ses taklidi yasak.", "Rakip takımdan biri ekranı izler, yasak kelimeyi duyunca “Yasak!” der.", "Bilinen kelime +1, yasak kelime −1 puan. Her sırada 3 pas hakkı var.", "En çok puanı toplayan takım kazanır."]],
    "matematik-yolu": ["Adımları bil, zirveye tırman!", ["Kaç kişi olduğunuzu ve hangi konuların sorulacağını seç. Tek kişiysen bilgisayarla yarışabilirsin.", "<b>📖 Adım adım:</b> Her konu kolaydan zora ilerler. Yeni bölümde önce bir örneği birlikte çözersiniz.", "Her soru 3 adım. İlk denemede bildiğin her adım <b>1 basamak</b>, üçünü de bilirsen 1 basamak daha.", "Yanlışta ipucu çıkar, yeniden denersin. Geri düşmek yok, süre yok.", "Biri zirveye varınca tur tamamlanır, herkes aynı sayıda soru çözmüş olur."]],
    evet: ["“Evet” ve “hayır” demeden tahta ulaş!", ["Herkes köyden başlar. Kartı kimin okuyacağını oyun rastgele seçer, telefonu o alır.", "Sorulara “evet” ya da “hayır” demeden cevap ver. “Hı hı” ve kafa sallamak da yasak.", "Kartı atlatan <b>bir adım ilerler</b>, yanan yerinde kalır. İki durumda da sıra geçer.", "“Olabilir, belki, bilmiyorum” gibi kaçamaklar kart başına 2 kez serbest, üçüncüde yanarsın. 3 saniye susmak da kaçamaktır.", "👑 Kral Yolu'nda bir kaçamak kelime gizlice tamamen yasaktır, onu yalnız okuyan görür.", "Kral Yolu'nu geçen tahta oturur, oyunu kazanır!"]],
    kelime: ["Tanımı dinle, kelimeyi bul!", ["Ekrana yalnız soruyu okuyan bakar, çünkü cevap orada yazar.", "Okuyan tanımı söyler, yarışan süre bitmeden kelimeyi bulur.", "Takılan harf alır: ünlü harf 3, ünsüz harf 2 puan düşürür. En çok 3 harf.", "Her kelime 10 puan.", "Takımla ya da sırayla oynarken hedef 100 puan, ilk bilen kaparken 50 puan."]],
    dilim: ["Altı dilimi topla, pastayı tamamla!", ["2–4 kişi ya da ekip oynar, tek kişi bilgisayara karşı yarışır. Sırası gelen zar atar, zar kategoriyi seçer.", "Cevabını önce yüksek sesle söyle, sonra <b>Cevabı göster</b>'e bas.", "Bildiysen o rengin dilimini alır, bir daha atarsın. Bilemediysen sıra geçer.", "Altı dilimi tamamlayana, sırası yeniden gelince bir matematik sorusu çıkar.", "🏆 Matematik sorusunu bilen kazanır!"]],
    madenler: ["Elmasları ilk sen topla!", ["Sıran gelince madenlerin kendiliğinden ürün verir.", "Sonra <b>tek hamle</b> yaparsın: pazardan 2 farklı ürün al, maden al, madenini geliştir, elmas al ya da sürpriz kart çek.", "Bir elmas = 1 tuğla + 1 kömür + 1 bakır.", "Önce ucuz madenler kur, üretimin artsın.", "Biri hedefe ulaşınca el tamamlanır, en çok 💎 toplayan kazanır."], "Fiyatlar ve sürpriz kartlar oyundaki <b>Kurallar</b> düğmesinde."],
    kivilcim: ["Ayakta kalan son kahraman sen ol!", ["Sıran gelince elin 5 karta tamamlanır, <b>bir kart</b> oynarsın.", "⭐ hasar verir, ❤️ can toplar, 🛡️ kalkan hasarı senin yerine karşılar.", "Tuzak kartı masada kapalı bekler, sana vurulunca açılır.", "Canın azaldıkça kıvılcım kazanırsın. Üç kıvılcımla <b>Büyük Güç</b> düğmesi çıkar.", "Altın çerçeveli özel kartlar destede birer tanedir, iyi zamanı bekle!", "Canlar azaldıkça hayalet <b>Sis</b> yaklaşır, gelince masayı karıştırır. İstemezsen oyundan önce kapat."], "Bütün kurallar ve desteler oyundaki <b>Kurallar</b> düğmesinde."],
    kervansaray: ["Baharatları topla, siparişleri teslim et!", ["Her turda <b>tek iş</b> yaparsın: pul al, baharat al, sipariş teslim et, maden kur, madenini geliştir ya da ilerle.", "Pul alınca 1 şehir ilerlersin. 2 aynı renk pul 1 baharat eder.", "Her şehir tek baharat satar: beyaz pul Tuz, kırmızı Biber, sarı Zerdeçal alır.", "Siparişin baharatlarını topla, siparişin şehrine gidip teslim et.", "Biri 5 sipariş teslim edince oyun biter, en çok puanı olan kazanır."], "Maden ve puan ayrıntıları oyundaki <b>Kurallar</b> düğmesinde."],
    kule: ["Satırı tam doldur, patlat!", ["Her bloğun boyu üstündeki sayı kadar.", "Blokları sağa sola kaydır, bir satırı tam doldur. Toplam hedefe ulaşınca satır patlar.", "Gri bloklar toplanamaz, 🗑 ile at.", "💥 ile istediğin bir satırı silebilirsin, ama hakkın az.", "Bloklar tepeye ulaşırsa oyun biter."], "Bilgisayarda ← → kaydırır, ↓ indirir, boşluk hemen bırakır. Telefonda parmağınla kaydır."],
    kap: ["Kartın bir başkasınınkiyle eşse ilk sen kap!", ["Kartları seç: Karışık, Matematik ya da İngilizce. Çark o elin konusunu belirler.", "Herkesin kendi renginde tek kartı var, kartlar sırayla açılır. Kartın başka bir oyuncunun kartıyla <b>eş</b> olunca kendi <b>KAP!</b> düğmene ya da kendi kartına bas: √49 ile |−7| eştir, ikisi de 7. İngilizcede apple ile 🍎 eştir. Şekilde renge aldanma, simetride aynadakine!", "Eş kartların iki sahibinden ilk basan o konunun dilimini alır. Kartı eş olmadığı hâlde basan o eli kaybeder.", "Altı dilimi ilk toplayan kazanır."]],
    "obur-kelime": ["Kelimeleri ye, İngilizce öğren!", ["Önce kartlara dokun, kelimeleri dinle ve sen de söyle.", "Böceğe dokun ya da ok tuşlarını kullan, Obur gidip yer.", "Bazı bölgelerde kelimeyi hem duyar hem okursun, resmini bulursun. Yeniden duymak için üstteki karta dokun.", "Harfleri ve cümlenin kelimelerini <b>sırayla</b> ye. Yanılırsan ipucu gelir, geri düşmezsin."]],
    "obur-yolu": ["Konunu seç, Obur'la yukarı tırman!", ["Böceğe dokun ya da ok tuşlarını kullan, Obur gidip yer.", "<b>🍕 Kesirler:</b> Mideyi tam 1 yap. Pizza resmi de bir kesirdir: 5 dilimden 1'i, 1/5.", "<b>➕ Eldeli toplama:</b> Önce birlikleri, sonra onlukları ye. 10 birlik olunca 1 onluk olur, elde 1!", "<b>🐥 Çıkarma:</b> Yavru kuşlara dağıt. Birlik yetmezse 1 onluk bozulur, 10 birlik olur.", "<b>✖️ Çarpma:</b> Eşit sayıda elma taşıyan böcekleri ye, sonra kaç elma olduğunu bul.", "<b>➗ Bölme:</b> Elmaları kuşlara eşit dağıt. Kaç kuş doydu, kaç elma arttı, sen bul.", "<b>💰 Para:</b> Paraları ye, tutarı tam bul. Yukarılarda para üstünü hesapla.", "Fazla gelen böceği yeme: geri düşmezsin ama yıldızın azalır."], "Engel yok, süre yok. 10 bölgenin sonunda büyük pasta var!"],
    obur: ["Obur'u tam doyur, fazla yedirme!", ["Toprağı kaz, üstünde sayı yazan böcekleri ye.", "Midesindeki toplam <b>tam</b> hedef olunca Obur doyar ve büyür.", "Hedefi geçersen midesi bulanır, bir can gider.", "5 kez doyunca boss gelir. Kalkanındaki sayıyla midendeki toplam hedefi tutunca ona çarp.", "3 kalkanı da kır, sonraki kata geç."], "Yön tuşunu ya da düğmesini basılı tut, bırakınca durur."],
    penguen: ["Kapıları doğru cevapla aç!", ["Kuzey'i koştur, zıplat, yıldızları topla.", "Yolu kapatan kapının önünde soru çıkar. Doğru cevabın kutusuna <b>alttan</b> vur, kapı açılır.", "Canavarların üstüne zıpla, yandan değersen can gider.", "Çukura düşersen son açtığın kapıdan devam edersin.", "Her dünyanın sonunda bir dev var: 3 doğru cevapla yen."], "Bilgisayarda ← → ile yürü, ↑ ya da boşlukla zıpla. Telefonda alttaki düğmeler."]
  };
  var kim = (location.pathname.split("/").pop() || "").replace(/\.html$/, ""), masa = kim === "masa", hero = document.querySelector(".hero");
  if (!hero || !window.HTMLDialogElement || (!KART[kim] && !masa)) return;
  var ad = hero.querySelector("h1").textContent, dg = document.createElement("dialog"), b = document.createElement("button");
  dg.className = "nasil"; dg.setAttribute("aria-labelledby", "nasil-ad");
  b.type = "button"; b.className = "btn nasil-dugme"; b.textContent = "📖 Nasıl oynanır?";
  hero.appendChild(b); document.body.appendChild(dg);

  function sekme() { return document.querySelector('.mo-ad:not([data-id=""])'); }
  function ac() {
    var k = KART[kim], ic, bas = ad;
    if (masa) {
      var d = document.querySelector(".mo-kural"); if (!d) return;
      var kop = d.cloneNode(true), s = kop.querySelector("summary"), sek = sekme();
      if (s) s.remove(); ic = kop.innerHTML; if (sek) bas = sek.textContent;
    } else ic = '<p class="nasil-amac">' + k[0] + "</p>" + (k[3] ? '<p class="bb-elden"><span aria-hidden="true">' + k[3][0] + "</span><span><b>" + k[3][1] + "</b>" + k[3][2] + "</span></p>" : "") + "<ol><li>" + k[1].join("</li><li>") + "</li></ol>" + (k[2] ? '<p class="nasil-not">' + k[2] + "</p>" : "");
    dg.innerHTML = '<h2 id="nasil-ad"></h2>' + ic + '<button type="button" class="btn primary" autofocus>Anladım, oynayalım!</button>';
    dg.querySelector("h2").textContent = bas;
    window.KK_KART = true; window.dispatchEvent(new Event("kk-kart"));
    dg.showModal(); dg.scrollTop = 0;
  }
  b.addEventListener("click", ac);
  dg.addEventListener("click", function (e) { if (e.target === dg || e.target.closest("button")) dg.close(); });
  dg.addEventListener("close", function () { window.KK_KART = false; });
  ["keydown", "keyup"].forEach(function (t) { dg.addEventListener(t, function (e) { e.stopPropagation(); }); });
  if (masa) {   // Oyun kutularında, Satranç ve Go'da düğme yok (kullanıcı: gerek yok)
    var bak = function () { var s = sekme(); b.hidden = !s || /^(satranc|go)$/.test(s.dataset.id); };
    window.addEventListener("hashchange", bak); document.addEventListener("click", function () { setTimeout(bak, 0); }); bak();
  } else {
    var gor = {}; try { gor = JSON.parse(localStorage.getItem("kk-nasil")) || {}; } catch (e) {}
    if (!gor[kim]) { ac(); gor[kim] = 1; try { localStorage.setItem("kk-nasil", JSON.stringify(gor)); } catch (e) {} }
  }
})();
