// ✏️ Kendini test et: yks-ayt dersinin videolarına bağlı çalışma soruları (ders.html).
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
window.KK_VS = window.KK_VS || {};
Object.assign(window.KK_VS, {
  // 1.2.1 Fonksiyonlarda Değer Bulma
  "LjlMUS6pLWk": {
    odev: {
      s: "f(2x − 1) = x² + ax ve f(3) = 10 olduğuna göre f(5) kaçtır?",
      c: "18",
      cozum: "f(3) için: 2x − 1 = 3, x = 2<br>2² + 2a = 10 olduğundan a = 3<br>f(5) için: 2x − 1 = 5, x = 3<br>f(5) = 3² + 3 · 3 = 18"
    }
  },
  // 1.2.2 Tanım ve Görüntü Kümesi Bulma
  "Hp_1vaqE624": {
    odev: {
      s: "f(x) = <span class='kesir'><span>√(12 − 3x)</span><span>x − 1</span></span> fonksiyonunun tanım kümesinde kaç tane doğal sayı vardır?",
      c: "4",
      cozum: "Kökün içi negatif olamaz: 12 − 3x ≥ 0, x ≤ 4<br>Payda 0 olamaz: x ≠ 1<br>Doğal sayılar: 0, 2, 3, 4<br>4 tane doğal sayı vardır."
    }
  },
  // 1.3.1 Birebir Fonksiyon
  "BGKOT8Ns-ZI": {
    odev: {
      s: "f : ℝ → ℝ birebir bir fonksiyondur.<br>f(x) = ax − 3 ve f(2a − 1) = f(a + 4) olduğuna göre f(2) kaçtır?",
      c: "7",
      cozum: "f birebir olduğundan görüntüler eşitse elemanlar da eşittir.<br>2a − 1 = a + 4, a = 5<br>f(x) = 5x − 3<br>f(2) = 5 · 2 − 3 = 7"
    }
  },
  // 1.3.2 Örten ve İçine Fonksiyon
  "zyYl3vJwwOs": {
    odev: {
      s: "A = {0, 1, 2, 3} ve B = {−1, 2, m, n} olmak üzere<br>f : A → B, f(x) = 3x − 1<br>fonksiyonu örten olduğuna göre m + n toplamı kaçtır?",
      c: "13",
      cozum: "f(0) = −1, f(1) = 2, f(2) = 5, f(3) = 8<br>f örten olduğundan B kümesinde açıkta eleman kalmaz: m ve n, 5 ile 8'dir.<br>m + n = 5 + 8 = 13"
    }
  },
  // 1.3.3 Birim Fonksiyon
  "NWi_OcBnQz4": {
    odev: {
      s: "f(x) = (a − 4)x + b − 6 fonksiyonu birim fonksiyondur.<br>f(2k) = a · b olduğuna göre k kaçtır?",
      c: "15",
      cozum: "Birim fonksiyonda f(x) = x olur.<br>a − 4 = 1, a = 5<br>b − 6 = 0, b = 6<br>f(2k) = 2k = 5 · 6 = 30, k = 15"
    }
  },
  // 1.3.4 Sabit Fonksiyon
  "wsHYjukgtV4": {
    odev: {
      s: "f(x) = (2a − 6)x + a + 4 fonksiyonu sabit fonksiyondur.<br>Buna göre f(1) + f(2) + f(3) + … + f(10) toplamı kaçtır?",
      c: "70",
      cozum: "Sabit fonksiyonda x'li terim kalmaz.<br>2a − 6 = 0, a = 3<br>f(x) = 3 + 4 = 7<br>Toplamda 10 terim var ve hepsi 7'dir.<br>10 · 7 = 70"
    }
  },
  // 1.3.5 Doğrusal Fonksiyon
  "2XYKhf7FWr8": {
    odev: {
      s: "Doğrusal bir f fonksiyonunun grafiği x eksenini (3, 0), y eksenini (0, −6) noktasında kesiyor.<br>Buna göre f(5) kaçtır?",
      c: "4",
      cozum: "f(x) = ax + b olsun.<br>f(0) = −6 olduğundan b = −6<br>f(3) = 0 olduğundan 3a − 6 = 0, a = 2<br>f(x) = 2x − 6<br>f(5) = 2 · 5 − 6 = 4"
    }
  }
});
