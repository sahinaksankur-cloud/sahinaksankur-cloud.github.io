// ✏️ Kendini test et: yks-tyt dersinin videolarına bağlı çalışma soruları (ders.html).
// Anahtar: YouTube video kimliği (data/videos.csv → video). Sorular kitaptaki ÇALIŞMA SORULARI sayfasından aynen,
// cevap ve kısa çözüm CEVAPLAR sayfasından alınır. Matematik HTML ile yazılır (<sup>, −, kesir: <span class="kesir">…).
// Biçim:
//   "VIDEO_KIMLIGI": {
//     kaynak: "Çalışma Soruları 1.1.1",
//     sorular: [
//       { no: 1, s: "f(x) = 5x − 4 olduğuna göre f(2) kaçtır?", c: "6", cozum: "5 · 2 − 4 = 6" },
//       ...
//     ]
//   },
// Ödev sorusu (videonun sonundaki soru, 16.12.2026): "VIDEO_KIMLIGI": { odev: { s: "soru", c: "tek sayı cevap", cozum: "çözüm" } }
// Kaynak: gizli depoda kitaplar/turkce/ODEV-COZUMLERI.md. Çalışma sorularıyla (sorular) aynı kayıtta birlikte durabilir.
window.KK_VS = window.KK_VS || {};
Object.assign(window.KK_VS, {
  // 1.3.1 Tam Sayılar ve Sayı Doğrusu
  "C53YnTVInNo": {
    odev: {
      s: "a, rakamları birbirinden farklı en küçük iki basamaklı tam sayıdır.<br>b, en büyük negatif tam sayının ters işaretlisidir.<br>Buna göre a + b kaçtır?",
      c: "−97",
      cozum: "En küçük iki basamaklı tam sayı −99'dur ama rakamları aynıdır.<br>Rakamları farklı olan: a = −98<br>En büyük negatif tam sayı −1'dir. Ters işaretlisi: b = 1<br>a + b = −98 + 1 = −97"
    }
  },
  // 1.3.2 Tam Sayılarda Dört İşlem
  "GYGkwLpiD_c": {
    odev: {
      s: "A = −3<sup>2</sup> + (−12) : 4 − (−5)<br>Sayı doğrusunda A ile 11'in tam ortasındaki sayı kaçtır?",
      c: "2",
      cozum: "−3<sup>2</sup> = −9 (parantez yok, üs yalnız 3'ün)<br>(−12) : 4 = −3<br>A = −9 − 3 + 5 = −7<br>Tam orta: (−7 + 11) : 2 = 4 : 2 = 2"
    }
  },
  // 1.4.1 Kesir Nedir? (iki şıklı soru: kontrolsuz = cevap kutusu yok, yalnız "Çözümü göster")
  "zGQ5Oy3ZQds": {
    odev: {
      kontrolsuz: true,
      s: "a) 12 eşit dilime bölünmüş bir pizzanın 5 dilimini Ali, 4 dilimini Elif yemiştir. Pizzanın kaçta kaçı kalmıştır?<br>b) Aşağıdakilerden hangisi rasyonel sayı değildir?<br>0/6, −4, 6/0, 9/2",
      c: "a) 3/12 (1/4 de doğrudur) &nbsp; b) 6/0",
      cozum: "a) Kalan dilim: 12 − 5 − 4 = 3<br>Bütün 12 eşit dilim olduğu için kalan 3/12'dir. Sadeleşirse 1/4 olur.<br>b) Payda 0 olamaz: 6/0 tanımsızdır.<br>0/6 = 0 ise rasyonel sayıdır."
    }
  },
  // 1.4.2 Kesir Türleri ve Karşılaştırma
  "jNhfam_H8Ms": {
    odev: {
      s: "x bir sayma sayısıdır.<br>x/9 basit kesir, x/5 bileşik kesir olduğuna göre x'in alabileceği değerlerin toplamı kaçtır?",
      c: "26",
      cozum: "x/9 basit kesir: x, 9'dan küçüktür.<br>x/5 bileşik kesir: x, 5'e eşit ya da 5'ten büyüktür.<br>x = 5, 6, 7, 8<br>Toplam: 5 + 6 + 7 + 8 = 26"
    }
  },
  // 1.4.3 Kesirlerde Dört İşlem
  "NkfgO8fOP_g": {
    odev: {
      s: "60 sayfalık bir kitabın önce 1/3'ünü, sonra kalan sayfaların 3/4'ünü okuyan Elif'in okumadığı kaç sayfa kalmıştır?",
      c: "10",
      cozum: "Önce okunan: 60 · 1/3 = 20 sayfa<br>Kalan: 60 − 20 = 40 sayfa<br>Sonra okunan: 40 · 3/4 = 30 sayfa<br>Okunmayan: 40 − 30 = 10 sayfa"
    }
  }
});
