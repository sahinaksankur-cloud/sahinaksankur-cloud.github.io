// 🗂 Formül ve Teorem Kartları (27.12.2026 kullanıcı: kısa hatırlatma, anlatım yok). assets/araclar.js → kartlar() okur.
// "## Konu" · "* Kart adı | ders no | çizim | arama kelimeleri" · altındaki satırlar formül; "+ " numaralı madde, "> " sonuç, "! " dikkat.
// Yazım: {pay//payda}, ^{üst}, _{alt}, √{iç}, ∛{iç}. Ders no rafın kitabına bağlanır (tyt 5.1.2 → uslu-sayilar).
window.KK_KART = {
tyt: `
## Sayılar
* Kesirlerde Dört İşlem | 1.4.3 | | rasyonel toplama çarpma bölme
{a//b} + {c//d} = {ad + bc//bd}
{a//b} · {c//d} = {ac//bd}
{a//b} : {c//d} = {a//b} · {d//c}
* Devirli Ondalık Sayılar | 1.5.3 | | devreden
0,777… = {7//9}
0,2323… = {23//99}
0,1666… = {16 − 1//90}
* Sıfırla Bölme | 1.6.3 | | tanımsız belirsiz
{0//a} = 0  (a ≠ 0)
{a//0} tanımsız  (a ≠ 0)
{0//0} belirsiz
* Sayı Kümeleri | 1.6.2 | | doğal tam rasyonel irrasyonel reel
Doğal sayılar: 0, 1, 2, 3, …
Tam sayılar: …, −2, −1, 0, 1, 2, …
Rasyonel: {a//b} biçiminde yazılabilen sayılar  (a, b tam sayı, b ≠ 0)
İrrasyonel: böyle yazılamayan reel sayılar: √{2}, π, …
* Kesirleri Karşılaştırma | 1.4.2 | | sıralama pozitif kesir
Pozitif kesirlerde:
Paydalar eşitse payı büyük olan büyüktür.
Paylar eşitse paydası küçük olan büyüktür.
## Temel Kavramlar
* Tek ve Çift Sayılar | 2.1.1 | | T Ç
T ± T = Ç,  Ç ± Ç = Ç,  T ± Ç = T
T · T = T,  Ç · (tam sayı) = Ç
Tek sayının her pozitif kuvveti tektir.
* İşaretler | 2.2.1 | | pozitif negatif
(+) · (+) = (+),  (−) · (−) = (+),  (+) · (−) = (−)
Negatif sayının çift kuvveti pozitif, tek kuvveti negatiftir.
* Ardışık Sayılar | 2.4.2 | | terim sayısı toplam gauss
Terim sayısı = {son − ilk//ortak fark} + 1
Toplam = {(ilk + son) · terim sayısı//2}
1 + 2 + … + n = {n(n + 1)//2}
1 + 3 + 5 + … + (2n − 1) = n^{2}
2 + 4 + 6 + … + 2n = n(n + 1)
* Asal Sayılar | 2.5.1 | | aralarında asal
1'den büyük, yalnız 1'e ve kendisine bölünen sayılar: 2, 3, 5, 7, 11, …
Tek çift asal sayı 2'dir. 1 asal değildir.
* Faktöriyel | 2.6.1 | | n!
n! = 1 · 2 · 3 · … · n
n! = n · (n − 1)!
0! = 1,  1! = 1
* Sayı Basamakları | 2.7.1 | | çözümleme iki basamaklı
ab = 10a + b
abc = 100a + 10b + c
ab + ba = 11(a + b)
ab − ba = 9(a − b)
## Bölme ve Bölünebilme
* Bölme | 3.1.1 | | bölünen bölen kalan
A = B · C + K  (A bölünen, B bölen, C bölüm, K kalan)
0 ≤ K < B
* Bölünebilme Kuralları | 3.2.1 | | 3 4 8 9 11 kural
2: birler basamağı çift
3: rakamlar toplamı 3'ün katı
4: son iki basamak 4'ün katı
5: birler basamağı 0 ya da 5
8: son üç basamak 8'in katı
9: rakamlar toplamı 9'un katı
10: birler basamağı 0
11: rakamlar sağdan başlayarak +, −, +, − … işaretlenir; toplam 11'in katı
## EBOB – EKOK
* EBOB ve EKOK | 4.2.1 | | ortak bölen ortak kat
Asal çarpanlarına ayır.
EBOB: ortak asalların küçük üslüleri çarpılır.
EKOK: bütün asalların büyük üslüleri çarpılır.
EBOB(a, b) · EKOK(a, b) = a · b  (a, b pozitif)
Aralarında asalsa EBOB = 1, EKOK = a · b
* Bölen Sayısı | 4.1.2 | | pozitif bölen
A = a^{m} · b^{n} · c^{k}  (a, b, c farklı asallar)
Pozitif bölen sayısı = (m + 1)(n + 1)(k + 1)
Tam sayı bölen sayısı bunun 2 katıdır.
* EBOB mu, EKOK mu? | 4.1.3 | | problem ayırma birleştirme
Eşit ve en büyük parçalara ayırma: EBOB
Birleştirip bütün oluşturma, yeniden birlikte olma: EKOK
* Kalanlı Bölmede EKOK | 4.2.2 | | aynı kalan
Bölenlerin hepsinde kalan k ise: A − k, EKOK'un katıdır.
Kalan hep bölenden k eksikse: A + k, EKOK'un katıdır.
## Üslü Sayılar
* Üs Kavramı | 5.1.1 | | sıfırıncı kuvvet negatif üs
a^{0} = 1  (a ≠ 0)
a^{−n} = {1//a^{n}}  (a ≠ 0)
({a//b})^{−n} = ({b//a})^{n}
! −2^{4} = −16, (−2)^{4} = 16
* Üslü Sayılarda Çarpma ve Bölme | 5.1.2 | | taban üs
a^{m} · a^{n} = a^{m + n}
{a^{m}//a^{n}} = a^{m − n}
(a^{m})^{n} = a^{m · n}
a^{n} · b^{n} = (a · b)^{n}
{a^{n}//b^{n}} = ({a//b})^{n}
* Üslü Sayılarda Toplama | 5.1.3 | | ortak çarpan
x · a^{n} + y · a^{n} = (x + y) · a^{n}
! a^{m} + a^{n}, a^{m + n} değildir.
* Üslü Denklemler | 5.2.1 | | üs eşitliği
a^{x} = a^{y} ise x = y  (a ≠ −1, 0, 1)
a^{x} = 1 ise: x = 0 (a ≠ 0) ya da a = 1 ya da a = −1 ve x çift
* Üslü Sayılarda Sıralama | 5.2.2 | | büyük küçük karşılaştırma
a > 1: üssü büyük olan büyüktür.
0 < a < 1: üssü büyük olan küçüktür.
Üsler aynı ve pozitifse, a > b > 0 iken a^{n} > b^{n}
* Bilimsel Gösterim | 5.2.3 | | basamak sayısı 10'un kuvveti
a · 10^{n}  (1 ≤ |a| < 10, n tam sayı)
A, k basamaklı bir sayma sayısı ise A · 10^{n} sayısı k + n basamaklıdır.  (n doğal sayı)
## Köklü Sayılar
* Karekök | 6.1.1 | | mutlak değer
√{x} için x ≥ 0 olmalı ve √{x} ≥ 0'dır.
√{x^{2}} = |x|
! √{9} = 3; x^{2} = 9 denkleminin kökleri ise 3 ve −3'tür.
* Kök ve Üs | 6.1.2 | | kesirli üs
^{n}√{a^{m}} = a^{m/n}  (a > 0)
√{a} = a^{1/2},  ∛{a} = a^{1/3}
* Köklü Sayılarda Çarpma ve Bölme | 6.1.3 | | kök dışına çıkarma
√{a} · √{b} = √{a · b}  (a, b ≥ 0)
{√{a}//√{b}} = √{{a//b}}  (a ≥ 0, b > 0)
√{a^{2} · b} = a√{b}  (a, b ≥ 0)
* Toplama ve Eşlenik | 6.2.1 | | paydayı rasyonel yapma
x√{a} + y√{a} = (x + y)√{a}
{1//√{a}} = {√{a}//a}
(√{a} − √{b})(√{a} + √{b}) = a − b
{1//√{a} − √{b}} = {√{a} + √{b}//a − b}
* İç İçe Kökler | 6.2.3 | |
√{√{a}} = ^{4}√{a}
√{a + b + 2√{ab}} = √{a} + √{b}
√{a + b − 2√{ab}} = √{a} − √{b}  (a ≥ b)
* Köklü Sayılarda Sıralama | 6.2.2 | | yaklaşık değer
0 ≤ a < b ise √{a} < √{b}
a√{b} = √{a^{2}b}  (a, b ≥ 0): katsayı içeri alınıp karşılaştırılır.
n^{2} < x < (n + 1)^{2} ise n < √{x} < n + 1  (n ≥ 0)
## Denklemler ve Eşitsizlikler
* Birinci Dereceden Denklem | 7.1.3 | | ax + b = 0 çözüm kümesi
ax + b = 0
a ≠ 0 ise tek çözüm: x = −{b//a}
a = 0, b ≠ 0 ise çözüm yok
a = 0, b = 0 ise her reel sayı çözüm
* İki Bilinmeyenli Denklemler | 7.2.3 | | sistem çözüm sayısı
a_{1}x + b_{1}y = c_{1},  a_{2}x + b_{2}y = c_{2}
{a_{1}//a_{2}} ≠ {b_{1}//b_{2}} ise tek çözüm
{a_{1}//a_{2}} = {b_{1}//b_{2}} ≠ {c_{1}//c_{2}} ise çözüm yok
{a_{1}//a_{2}} = {b_{1}//b_{2}} = {c_{1}//c_{2}} ise sonsuz çözüm
* Eşitsizlikte Yön | 8.2.2 | | negatifle çarpma
a < b ise a + c < b + c
a < b ve c > 0 ise ac < bc
a < b ve c < 0 ise ac > bc
0 < a < b ise {1//a} > {1//b}
! Negatif sayıyla çarpınca ya da bölünce yön değişir.
* Aralıklar | 8.1.2 | | açık kapalı aralık sayı doğrusu
a < x < b: (a, b),  uçlar dahil değil
a ≤ x ≤ b: [a, b],  uçlar dahil
a ≤ x < b: [a, b)
* Aralıklarla İşlemler | 8.2.3 | | taraf tarafa toplama
a < x < b ve c < y < d ise
a + c < x + y < b + d
−d < −y < −c
x · y için: ac, ad, bc, bd'nin en küçüğü ile en büyüğü arası
! x − y için önce −y'nin aralığını bul, sonra topla.
## Mutlak Değer
* Mutlak Değer | 9.1.1 | | uzaklık
|x|: x'in 0'a uzaklığı
|x − a|: x'in a'ya uzaklığı
x ≥ 0 ise |x| = x,  x < 0 ise |x| = −x
|x · y| = |x| · |y|,  |−x| = |x|
|x + y| ≤ |x| + |y|
* Mutlak Değerli Denklem | 9.2.1 | |
|x − a| = b, b > 0 ise x = a + b ya da x = a − b
b = 0 ise x = a,  b < 0 ise çözüm yok
|x| = |y| ise x = y ya da x = −y
* Mutlak Değerli Eşitsizlik | 9.2.2 | |
|x − a| < b ise a − b < x < a + b  (b > 0)
|x − a| > b ise x < a − b ya da x > a + b  (b > 0)
* İki Mutlak Değer | 9.2.3 | | toplam fark en küçük değer
|x − a| + |x − b| ifadesinin en küçük değeri |a − b|
(x, a ile b arasındayken)
|x − a| − |x − b|: en küçük −|a − b|, en büyük |a − b|
## Çarpanlara Ayırma
* Tam Kare ve İki Kare Farkı | 10.1.2 | | özdeşlik
(a + b)^{2} = a^{2} + 2ab + b^{2}
(a − b)^{2} = a^{2} − 2ab + b^{2}
a^{2} − b^{2} = (a − b)(a + b)
a^{2} + b^{2} = (a + b)^{2} − 2ab
(a + b)^{2} − (a − b)^{2} = 4ab
* Küp Özdeşlikleri | 10.1.3 | | küpler farkı toplamı
(a + b)^{3} = a^{3} + 3a^{2}b + 3ab^{2} + b^{3}
(a − b)^{3} = a^{3} − 3a^{2}b + 3ab^{2} − b^{3}
a^{3} + b^{3} = (a + b)(a^{2} − ab + b^{2})
a^{3} − b^{3} = (a − b)(a^{2} + ab + b^{2})
* Üç Terimliler | 10.2.1 | | x² + bx + c
x^{2} + bx + c = (x + m)(x + n)
m + n = b,  m · n = c
* Ortak Çarpan ve Gruplandırma | 10.1.1 | | paranteze alma
ab + ac = a(b + c)
ax + ay + bx + by = (a + b)(x + y)
* ax² + bx + c | 10.2.2 | | çapraz çarpım
ax^{2} + bx + c = (mx + p)(nx + q)
m · n = a,  p · q = c,  m · q + n · p = b
* x ile 1/x | 10.2.3 | | ifadenin değeri
x^{2} + {1//x^{2}} = (x + {1//x})^{2} − 2
x^{2} + {1//x^{2}} = (x − {1//x})^{2} + 2
## Oran – Orantı
* Orantı Sabiti | 11.1.2 | | k
{a//b} = {c//d} = k ise a = bk, c = dk
{a//b} = {c//d} ise a · d = b · c
{a//b} = {c//d} = k ise {a + c//b + d} = k  (b + d ≠ 0)
* Doğru ve Ters Orantı | 11.2.2 | | çarpım sabit bölüm sabit
Doğru orantı: {y//x} = k  (bölüm sabit)
Ters orantı: x · y = k  (çarpım sabit)
* Bileşik Orantı | 11.2.3 | | doğru ters birlikte
y; x ile doğru, z ile ters orantılı ise
y = k · {x//z}
## Problemler
* Yüzde | 12.7.1 | | artış indirim
A'nın %20'si: A · {20//100}
A'nın %20 fazlası: A · {120//100}
A'nın %20 eksiği: A · {80//100}
* Hareket | 12.11.1 | | hız yol zaman
Yol = hız · zaman
Ortalama hız = {toplam yol//toplam zaman}
! Ortalama hız, hızların ortalaması değildir.
* Kâr ve Zarar | 12.8.1 | | maliyet satış
Kâr = satış − maliyet,  Zarar = maliyet − satış
%20 kârla satış = maliyet · {120//100}
%20 zararla satış = maliyet · {80//100}
! Kâr ve zarar yüzdesi, başka bir şey söylenmedikçe maliyete göredir.
* Karışım | 12.9.1 | | tuz şeker yüzde
Tuz yüzdesi = {tuz miktarı//toplam karışım} · 100
! Su eklenince ya da buharlaşınca tuz miktarı değişmez.
* Cümleden Denkleme | 12.1.1 | | denklem kurma kat fazla eksik sayı kesir
Sayının 3 fazlası: x + 3
3 katının 5 eksiği: 3x − 5
5 eksiğinin 3 katı: 3(x − 5)
Üçte birinin 2 fazlası: {x//3} + 2
2 fazlasının üçte biri: {x + 2//3}
* Yaş | 12.4.1 | | yaş farkı
İki kişinin yaş farkı hiç değişmez.
t yıl sonra: x + t,  t yıl önce: x − t
n kişinin yaşları toplamı t yılda n · t artar.
* İşçi ve Havuz | 12.5.1 | | musluk birlikte
İş (havuz) = sürelerin EKOK'u kadar p
Birinin 1 saatte yaptığı = {bütün iş//tek başına süresi}
Birlikte çalışınca p'ler toplanır, boşaltan musluk çıkarılır.
Süre = {bütün iş//1 saatte yapılan}
* Faiz | 12.10.1 | | ana para yıl ay basit faiz
Bir yılın faizi = ana para · {yıllık oran//100}
Her yıl eşit faiz gelir: n yılda n katı
Bir ayın faizi = {bir yılın faizi//12}
* İki Araç ve Tren | 12.11.2 | | karşılaşma yetişme tünel
Birbirine doğru: hızlar toplanır.
Aynı yönde: hızlar çıkarılır.
Tren tüneli geçerken aldığı yol = tünel + tren boyu
* Daire Grafiği | 12.12.2 | | açı yüzde
Merkez açı = 360° · {o parça//bütün}
Yüzde = 100 · {o parça//bütün}
## Mantık ve Kümeler
* Mantık Kuralları | 13.2.2 | | de morgan koşullu önerme
(p ∧ q)′ ≡ p′ ∨ q′
(p ∨ q)′ ≡ p′ ∧ q′
p ⇒ q ≡ p′ ∨ q
p ⇒ q ≡ q′ ⇒ p′
(p ⇒ q)′ ≡ p ∧ q′
* Alt Küme Sayısı | 14.1.2 | | öz alt küme
n elemanlı kümenin alt küme sayısı: 2^{n}
Öz alt küme sayısı: 2^{n} − 1
* Kümelerde İşlemler | 14.2.2 | | birleşim kesişim fark tümleyen
s(A ∪ B) = s(A) + s(B) − s(A ∩ B)
A \\ B = A ∩ B′
(A ∪ B)′ = A′ ∩ B′
(A ∩ B)′ = A′ ∪ B′
* Bağlaçlar | 13.1.2 | | ve veya ya da ise ancak ve ancak doğruluk tablosu
p ∧ q: yalnız ikisi de 1 iken 1
p ∨ q: yalnız ikisi de 0 iken 0
p ⊻ q: değerleri farklıysa 1
p ⇒ q: yalnız 1 ⇒ 0 iken 0
p ⇔ q: değerleri aynıysa 1
* Koşullu Önermenin Türevleri | 13.1.3 | | karşıt ters karşıt ters
p ⇒ q için
Karşıtı: q ⇒ p
Tersi: p′ ⇒ q′
Karşıt tersi: q′ ⇒ p′  (p ⇒ q'ya denktir)
* Totoloji ve Niceleyiciler | 13.2.3 | | çelişki her bazı değil
Totoloji: hep 1,  çelişki: hep 0
(∀x, P(x))′ ≡ ∃x, P(x)′
(∃x, P(x))′ ≡ ∀x, P(x)′
* Üç Kümenin Birleşimi | 14.2.4 | | küme problemleri
s(A ∪ B ∪ C) = s(A) + s(B) + s(C) − s(A ∩ B) − s(A ∩ C) − s(B ∩ C) + s(A ∩ B ∩ C)
* Kartezyen Çarpım | | | sıralı ikili
A × B: x ∈ A, y ∈ B olan bütün (x, y) ikilileri
s(A × B) = s(A) · s(B)
## Veri
* Ortalama, Medyan, Mod | | | istatistik aritmetik ortalama tepe değer ortanca
Aritmetik ortalama = {verilerin toplamı//veri sayısı}
Medyan: sıralanınca ortadaki; veri sayısı çiftse ortadaki ikisinin ortalaması
Mod: en çok tekrar eden veri
Açıklık = en büyük − en küçük
* Standart Sapma | | | yayılım
S = √{{(x_{1} − x̄)^{2} + … + (x_{n} − x̄)^{2}//n − 1}}
* Histogram | | | grup genişliği grup sayısı
Grup genişliği: {açıklık//grup sayısı} değerinden büyük en küçük doğal sayı
## Geometri: Doğruda Açılar
* Paralel Doğrularda Açılar | | | yöndeş ters iç ters karşı durumlu kesen
Z biçimi (iç ters): açılar eşit
U biçimi (karşı durumlu): toplam 180°
Yöndeş açılar eşit
Kırılma noktasından paralel çiz, Z ve U ara.
* Tümler ve Bütünler Açılar | | | ters açı komşu
Tümler: toplam 90°
Bütünler: toplam 180°
Ters açılar eşittir.
## Geometri: Üçgen
* Üçgende Açılar | | | iç açı dış açı
İç açılar toplamı 180°
Dış açılar toplamı 360°
Bir dış açı, kendisine komşu olmayan iki iç açının toplamıdır.
* Üçgen Eşitsizliği | | | kenar
|b − c| < a < b + c
Büyük açının karşısında büyük kenar bulunur.
* Pisagor Teoremi | | dik | hipotenüs dik üçgen
a^{2} + b^{2} = c^{2}  (c hipotenüs)
3-4-5,  5-12-13,  8-15-17,  7-24-25 ve katları
* Özel Dik Üçgenler | | ozel | 30 60 90 45
30°-60°-90°: a, a√{3}, 2a
45°-45°-90°: a, a, a√{2}
! a, 30°'nin karşısındaki kenardır.
* Öklid Bağıntıları | | oklid | dikme yükseklik
h^{2} = p · k
c^{2} = p · a,  b^{2} = k · a
a · h = b · c
* Benzerlik | | | benzerlik oranı alan oranı thales
Benzerlik oranı k ise: kenarlar, yükseklikler, çevreler oranı k
Alanlar oranı k^{2}
Benzerlik: Açı-Açı, Kenar-Açı-Kenar, Kenar-Kenar-Kenar
* Üçgende Alan | | ucgen | heron
Alan = {a · h_{a}//2}
Alan = {1//2} · a · b · sin C
Alan = √{u(u − a)(u − b)(u − c)},  u = {a + b + c//2}
Alan = u · r  (r iç teğet çemberin yarıçapı)
* Eşkenar Üçgen | | | yükseklik alan
Yükseklik = {a√{3}//2}
Alan = {a^{2}√{3}//4}
* Açıortay ve Kenarortay | | aciortay | ağırlık merkezi muhteşem üçlü
İç açıortay: {AB//AC} = {BD//DC}
Ağırlık merkezi kenarortayı köşeden 2k, kenardan k olarak böler.
Dik üçgende hipotenüse ait kenarortay, hipotenüsün yarısıdır.
* İkizkenar Üçgen | | | taban açıları dikme toplamı
Eşit kenarların karşısındaki açılar eşittir.
Tepeden inen yükseklik, açıortay ve kenarortaydır.
Tabandaki bir noktadan eşit kenarlara inen dikmelerin toplamı = eşit kenara ait yükseklik
* Eşlik | | | eş üçgenler
Kenar-Açı-Kenar,  Açı-Kenar-Açı,  Kenar-Kenar-Kenar
Eş üçgenlerde karşılıklı bütün kenarlar ve açılar eşittir.
* Thales (Temel Benzerlik) | | | paralel
ABC üçgeninde D, AB'de; E, AC'de ve DE ∥ BC ise
{AD//DB} = {AE//EC}
{AD//AB} = {AE//AC} = {DE//BC}
* Üçgenin Merkezleri | | | diklik merkezi orta dikme çevrel iç teğet çember
Kenarortaylar: ağırlık merkezi
İç açıortaylar: iç teğet çemberin merkezi
Kenar orta dikmeler: çevrel çemberin merkezi
Yükseklikler: diklik merkezi (dar açılıda içte, dikte dik köşede, geniş açılıda dışta)
* Dış Açıortay | | | açıortay
A'nın dış açıortayı BC'nin uzantısını D'de keserse
{DB//DC} = {AB//AC}
* Alan Oranı | | | aynı yükseklik taban
Yükseklikleri eşit üçgenlerin alanları tabanlarıyla orantılıdır.
Kenarortay alanı iki eşit parçaya böler.
## Geometri: Dörtgen ve Çokgen
* Çokgende Açılar | | | düzgün çokgen köşegen
İç açılar toplamı = (n − 2) · 180°
Dış açılar toplamı = 360°
Düzgün çokgenin bir dış açısı = {360°//n}
Köşegen sayısı = {n(n − 3)//2}
* Kare ve Dikdörtgen | | | köşegen alan
Kare: Alan = a^{2}, köşegen = a√{2}
Dikdörtgen: Alan = a · b, köşegen = √{a^{2} + b^{2}}
* Paralelkenar ve Eşkenar Dörtgen | | | alan
Paralelkenar: Alan = a · h_{a}
Eşkenar dörtgen: Alan = {e · f//2}  (e, f köşegenler)
Eşkenar dörtgende köşegenler dik kesişir ve birbirini ortalar.
* Yamuk ve Deltoid | | yamuk | orta taban
Yamuk: Alan = {(a + c) · h//2}
Orta taban = {a + c//2}
Deltoid: Alan = {e · f//2}
* Dörtgende Açı ve Alan | | | köşegen sinüs
İç açılar toplamı 360°
Alan = {1//2} · e · f · sin α  (e, f köşegenler, α aralarındaki açı)
* Paralelkenarın Özellikleri | | | köşegen açı
Karşılıklı kenarlar ve açılar eşittir.
Komşu açıların toplamı 180°
Köşegenler birbirini ortalar.
* İkizkenar Yamuk | | | köşegen
Taban açıları eşit, köşegenler eşittir.
* Düzgün Altıgen | | | alan köşegen
Bir iç açısı 120°
Alan = 6 · {a^{2}√{3}//4}
Uzun köşegen = 2a,  kısa köşegen = a√{3}
## Geometri: Çember ve Daire
* Çevre ve Alan | | dilim | daire dilimi yay uzunluğu
Çevre = 2πr
Alan = πr^{2}
Yay uzunluğu = 2πr · {α//360°}
Daire dilimi alanı = πr^{2} · {α//360°}
* Çemberde Açılar | | cevreaci | merkez açı çevre açı teğet kiriş
Merkez açı = gördüğü yay
Çevre açı = {gördüğü yay//2}
Teğet-kiriş açısı = {gördüğü yay//2}
Çapı gören çevre açı 90°
* Çemberde Uzunluk | | | teğet kuvvet kiriş
Merkezden kirişe inen dikme kirişi ortalar.
Dış noktadan çizilen iki teğet eşittir.
Kesişen kirişler: PA · PB = PC · PD
Teğet ve kesen: PT^{2} = PA · PB
* Çemberde İç ve Dış Açı | | | yay toplam fark
İç açı = {gördüğü iki yayın toplamı//2}
Dış açı = {büyük yay − küçük yay//2}
* Kirişin Uzunluğu | | | merkeze uzaklık
({kiriş//2})^{2} + d^{2} = r^{2}  (d: merkeze uzaklık)
Eşit kirişler merkeze eşit uzaklıktadır; uzun kiriş merkeze daha yakındır.
* Doğru ile Çember | | | teğet keser
d: merkezin doğruya uzaklığı
d < r: iki noktada keser
d = r: teğet  (yarıçap teğete diktir)
d > r: kesmez
## Geometri: Katı Cisimler
* Koni | | koni | hacim yanal alan
Hacim = {πr^{2}h//3}
Yanal alan = πrl
Tüm alan = πrl + πr^{2}
l^{2} = r^{2} + h^{2}
* Silindir | | silindir | hacim yanal alan
Hacim = πr^{2}h
Yanal alan = 2πrh
Tüm alan = 2πrh + 2πr^{2}
* Küre | | kure | hacim yüzey
Hacim = {4πr^{3}//3}
Yüzey alanı = 4πr^{2}
* Prizma, Küp | | prizma | dikdörtgenler prizması cisim köşegeni
Dik prizma: Hacim = taban alanı · yükseklik
Yanal alan = taban çevresi · yükseklik
Dikdörtgenler prizması: V = abc,  tüm alan = 2(ab + bc + ac)
Cisim köşegeni = √{a^{2} + b^{2} + c^{2}}
Küp: V = a^{3},  tüm alan = 6a^{2},  cisim köşegeni = a√{3}
* Piramit | | piramit | hacim
Hacim = {taban alanı · h//3}
Kare piramit: yan yüz yüksekliği^{2} = h^{2} + ({a//2})^{2}
* Koninin Açınımı | | | daire dilimi yan yüz
Yan yüz, yarıçapı l olan daire dilimidir.
{α//360°} = {r//l}
`,
ayt: `
## Fonksiyonlar
* Birebir, Örten, İçine | 1.3.2 | | fonksiyon türleri
Birebir: x_{1} ≠ x_{2} ise f(x_{1}) ≠ f(x_{2})
Örten: görüntü kümesi = değer kümesi
İçine: örten değil
* Tek ve Çift Fonksiyon | 1.3.8 | | simetri
Çift: f(−x) = f(x), grafik y eksenine göre simetrik
Tek: f(−x) = −f(x), grafik orijine göre simetrik
* Bileşke ve Ters Fonksiyon | 1.4.3 | | fog f⁻¹
(f ∘ g)(x) = f(g(x))
f(a) = b ise f^{−1}(b) = a
(f ∘ g)^{−1} = g^{−1} ∘ f^{−1}
f(x) = ax + b ise f^{−1}(x) = {x − b//a}  (a ≠ 0)
* Öteleme ve Yansıma | 1.5.3 | | grafik dönüşüm
y = f(x) + k: k birim yukarı  (k > 0)
y = f(x − h): h birim sağa  (h > 0)
y = −f(x): x eksenine göre yansıma
y = f(−x): y eksenine göre yansıma
* Fonksiyon Olma Şartları | 1.1.2 | | düşey doğru testi tanım
Tanım kümesinde açıkta eleman kalmaz.
Her eleman yalnız bir elemanla eşlenir.
Grafikte: her düşey doğru grafiği en çok bir noktada keser.
* Tanım Kümesi Bulma | 1.2.2 | | payda kök
{f(x)//g(x)}: g(x) ≠ 0
√{f(x)}: f(x) ≥ 0
∛{f(x)}: f'nin tanımlı olduğu her yer
* Sabit, Birim, Doğrusal Fonksiyon | 1.3.5 | | özdeşlik
Sabit: f(x) = c
Birim: f(x) = x
Doğrusal: f(x) = ax + b
* Fonksiyonlarda Dört İşlem | 1.4.1 | | toplam çarpım bölüm tanım kümesi
(f ± g)(x) = f(x) ± g(x)
(f · g)(x) = f(x) · g(x)
({f//g})(x) = {f(x)//g(x)}  (g(x) ≠ 0)
Tanım kümesi: ikisinin ortak tanım kümesi
* Mutlak Değerli Grafikler | 1.5.5 | | katlama
y = |f(x)|: x ekseninin altındaki kısım yukarı katlanır.
y = f(|x|): x ≥ 0 kısmı kalır, y eksenine göre yansıması eklenir.
* Tersinin Grafiği | 1.5.7 | | y = x simetri
y = f(x) ile y = f^{−1}(x), y = x doğrusuna göre simetriktir.
* Ortalama Değişim Hızı | | | kesen eğim
[a, b] aralığında: {f(b) − f(a)//b − a}
## Polinomlar
* Sabit Terim ve Katsayılar Toplamı | 2.2.2 | |
Sabit terim = P(0)
Katsayılar toplamı = P(1)
Çift dereceli terimlerin katsayıları toplamı = {P(1) + P(−1)//2}
Tek dereceli terimlerin katsayıları toplamı = {P(1) − P(−1)//2}
* Kalan Teoremi | 2.5.1 | | bölme kalan
P(x)'in x − a ile bölümünden kalan P(a)
P(x)'in ax + b ile bölümünden kalan P(−{b//a})
P(a) = 0 ise x − a, P(x)'in çarpanıdır.
* Bölme Eşitliği | 2.4.3 | | derece
P(x) = B(x) · Q(x) + K(x)
der K < der B  (ya da K = 0)
der (P · Q) = der P + der Q
* Polinom Olma Şartı | 2.1.1 | | derece başkatsayı
x'in üsleri doğal sayı olmalı.
Derece: en büyük üs,  başkatsayı: onun katsayısı
* Polinom Eşitliği | 2.3.1 | |
P(x) = Q(x) ise aynı dereceli terimlerin katsayıları eşittir.
* P(ax + b)'nin Kalanı | 2.5.2 | | P(ax + b) kalan bulma
P(ax + b)'nin x − c ile bölümünden kalan: P(ac + b)
## İkinci Dereceden Denklemler
* Kök Formülü | 3.2.2 | | delta diskriminant
ax^{2} + bx + c = 0  (a ≠ 0)
Δ = b^{2} − 4ac
x = {−b ± √{Δ}//2a}
* Diskriminant | 3.3.1 | | delta kök sayısı
Δ > 0: iki farklı reel kök
Δ = 0: çakışık (eşit) iki kök
Δ < 0: reel kök yok
* Kökler ile Katsayılar | 3.6.1 | | vieta kökler toplamı çarpımı
x_{1} + x_{2} = −{b//a}
x_{1} · x_{2} = {c//a}
|x_{1} − x_{2}| = {√{Δ}//|a|}  (Δ ≥ 0)
* Kökleri Verilen Denklem | 3.6.2 | |
x^{2} − (x_{1} + x_{2})x + x_{1} · x_{2} = 0
* Karmaşık Sayılar | 3.5.1 | | i eşlenik modül
i^{2} = −1,  i^{3} = −i,  i^{4} = 1
z = a + bi ise eşleniği a − bi
z · (eşleniği) = a^{2} + b^{2}
|z| = √{a^{2} + b^{2}}
* Değişken Değiştirme | 3.4.1 | | dördüncü derece
Tekrar eden ifadeye t de.
ax^{4} + bx^{2} + c = 0: x^{2} = t, t ≥ 0
! t'yi bulunca x'e dön.
## Parabol
* Tepe Noktası | 4.1.3 | | simetri ekseni T(r, k)
y = ax^{2} + bx + c
r = −{b//2a},  k = f(r) = {4ac − b^{2}//4a}
Simetri ekseni: x = r
a > 0: en küçük değer k,  a < 0: en büyük değer k
* Parabolün Denklemi | 4.3.1 | | tepe noktası kök
Tepe noktası T(r, k): y = a(x − r)^{2} + k
Kökler x_{1}, x_{2}: y = a(x − x_{1})(x − x_{2})
* Parabol ve Doğru | 4.4.1 | | teğet
Denklemler eşitlenir, Δ'ya bakılır.
Δ > 0: iki noktada keser
Δ = 0: teğet
Δ < 0: kesişmez
* Eksenleri Kestiği Noktalar | 4.2.1 | | kollar grafik
y = ax^{2} + bx + c
y ekseni: (0, c),  x ekseni: y = 0 denkleminin kökleri
a > 0: kollar yukarı,  a < 0: kollar aşağı
* y = ax² Grafiği | 4.1.1 | | kolların açıklığı
|a| büyüdükçe kollar daralır, küçüldükçe açılır.
* Toplamı Sabit İki Sayı | 4.5.1 | | en büyük çarpım problem
x + y = T ise çarpım en çok {T^{2}//4}
(x = y = {T//2} iken)
## Eşitsizlikler
* İşaret Tablosu | 5.1.1 | | tek çarpan ax + b
ax + b  (a ≠ 0): kökün sağında a'nın işareti, solunda tersi
Çarpım ve bölümde: çarpanların kökleri tabloya yazılır, işaretler çarpılır.
* Çift ve Tek Katlı Kökler | 5.2.1 | | katlı kök
(x − a)^{n}, n tek: a'da işaret değişir
(x − a)^{n}, n çift: a'da işaret değişmez
* İkinci Dereceden Eşitsizlik | 5.3.1 | | delta kökler arası
a > 0 ve kökler x_{1} < x_{2} ise:
ax^{2} + bx + c < 0: x_{1} < x < x_{2}
ax^{2} + bx + c > 0: x < x_{1} ya da x > x_{2}
* Her x İçin Aynı İşaret | 5.2.2 | | daima pozitif negatif
a > 0, Δ < 0: her x için ax^{2} + bx + c > 0
a < 0, Δ < 0: her x için ax^{2} + bx + c < 0
* Kesirli Eşitsizlik | 5.3.2 | | payda
{f(x)//g(x)} > 0 ile f(x) · g(x) > 0 aynı çözümü verir.
! Paydayı 0 yapan değer çözüme alınmaz.
! İşaretini bilmediğin ifadeyle iki tarafı çarpma.
* Köklerin İşareti | 5.4.3 | | zıt işaretli kökler
Ters işaretli iki kök: {c//a} < 0
İkisi de pozitif: Δ ≥ 0, {c//a} > 0, −{b//a} > 0
İkisi de negatif: Δ ≥ 0, {c//a} > 0, −{b//a} < 0
* Eşitsizlik Sistemi | 5.3.3 | | ortak çözüm
Her eşitsizlik ayrı çözülür, ortak aralık alınır.
* Mutlak Değer ve Kök İçeren Çarpanlar | 5.4.1 | | tanımlı
|f(x)|: kökü dışında hep pozitif, işaret değiştirmez.
√{f(x)}: f(x) ≥ 0 şartı ayrıca yazılır.
* Grafikten Eşitsizlik | 5.4.2 | | x ekseninin üstü altı
f(x) > 0: grafiğin x ekseninin üstünde olduğu yerler
f(x) < g(x): f'nin grafiğinin g'nin altında olduğu yerler
## Trigonometri
* Derece ve Radyan | 6.1.1 | | açı ölçü esas ölçü
{D//180} = {R//π}
180° = π radyan
Esas ölçü: 0° ≤ α < 360°
* Dik Üçgende Oranlar | 6.3.1 | | sin cos tan cot
sin α = {karşı//hipotenüs},  cos α = {komşu//hipotenüs}
tan α = {karşı//komşu},  cot α = {komşu//karşı}
* Özel Açılar | 6.3.1 | | 30 45 60
sin 30° = cos 60° = {1//2}
sin 60° = cos 30° = {√{3}//2}
sin 45° = cos 45° = {√{2}//2}
tan 30° = {√{3}//3},  tan 45° = 1,  tan 60° = √{3}
* Trigonometrik Özdeşlikler | 6.6.1 | | sec csc
sin^{2} x + cos^{2} x = 1
tan x = {sin x//cos x},  cot x = {cos x//sin x}
tan x · cot x = 1
1 + tan^{2} x = sec^{2} x
1 + cot^{2} x = cosec^{2} x
* İndirgeme | 6.4.2 | | tümler bütünler
sin (90° − x) = cos x,  tan (90° − x) = cot x
sin (180° − x) = sin x,  cos (180° − x) = −cos x
sin (180° + x) = −sin x,  cos (180° + x) = −cos x
sin (−x) = −sin x,  cos (−x) = cos x
* Kosinüs ve Sinüs Teoremleri | 6.5.1 | | üçgen alan
a^{2} = b^{2} + c^{2} − 2bc · cos A
{a//sin A} = {b//sin B} = {c//sin C} = 2R
Alan = {1//2} · bc · sin A
* Toplam ve Fark | 6.10.1 | | sin(a+b)
sin (a ± b) = sin a · cos b ± cos a · sin b
cos (a ± b) = cos a · cos b ∓ sin a · sin b
tan (a ± b) = {tan a ± tan b//1 ∓ tan a · tan b}
* İki Kat Açı | 6.11.1 | | yarım açı sin2x cos2x
sin 2x = 2 · sin x · cos x
cos 2x = cos^{2} x − sin^{2} x = 2cos^{2} x − 1 = 1 − 2sin^{2} x
tan 2x = {2 · tan x//1 − tan^{2} x}
* Periyot | 6.7.1 | |
sin (ax + b), cos (ax + b): T = {2π//|a|}
tan (ax + b), cot (ax + b): T = {π//|a|}
* Trigonometrik Denklemler | 6.12.1 | | sin x = a
sin x = sin α: x = α + 2kπ ya da x = π − α + 2kπ
cos x = cos α: x = ±α + 2kπ
tan x = tan α: x = α + kπ
(k tam sayı)
* Bölgelerde İşaretler | 6.2.3 | | sinüs kosinüs değer aralığı
−1 ≤ sin x ≤ 1,  −1 ≤ cos x ≤ 1
1. bölge: hepsi +
2. bölge: sin +,  cos, tan, cot −
3. bölge: tan, cot +,  sin, cos −
4. bölge: cos +,  sin, tan, cot −
* Sinüs ve Kosinüs Grafiği | 6.8.1 | | genlik periyot görüntü kümesi
y = a · sin (bx) + c ya da y = a · cos (bx) + c
Periyot = {2π//|b|},  genlik = |a|
Görüntü kümesi: [c − |a|, c + |a|]
* Ters Trigonometrik Fonksiyonlar | 6.9.1 | | arcsin arccos arctan
arcsin: [−1, 1] → [−{π//2}, {π//2}]
arccos: [−1, 1] → [0, π]
arctan: R → (−{π//2}, {π//2})
* Birim Çember | 6.1.2 | | sinüs kosinüs tanjant kotanjant ekseni
Çemberdeki nokta: (cos α, sin α)
tan α: x = 1 doğrusu üzerinde
cot α: y = 1 doğrusu üzerinde
* Eksen Üzerindeki Açılar | 6.3.3 | | 0 90 180 270
sin 0° = 0,  sin 90° = 1,  sin 180° = 0,  sin 270° = −1
cos 0° = 1,  cos 90° = 0,  cos 180° = −1,  cos 270° = 0
tan 90° ve tan 270° tanımsız
cot 0° ve cot 180° tanımsız
* 90° ve 270° ile İndirgeme | 6.4.1 | | ad değiştirme 360
sin (90° + x) = cos x,  cos (90° + x) = −sin x
sin (270° − x) = −cos x,  cos (270° − x) = −sin x
sin (270° + x) = −cos x,  cos (270° + x) = sin x
sin (360° − x) = −sin x,  cos (360° − x) = cos x
! 90° ve 270°'de ad değişir, 180° ve 360°'de değişmez.
* Tanjant ve Kotanjant Grafiği | 6.8.2 | | artan azalan tanımsız
tan x: x ≠ {π//2} + kπ, tanımlı olduğu her aralıkta artan
cot x: x ≠ kπ, tanımlı olduğu her aralıkta azalan
Periyot π, görüntü kümesi R
## Üstel ve Logaritma
* Logaritma Tanımı | 7.2.1 | | log ln
log_{a} b = c ise a^{c} = b
a > 0, a ≠ 1, b > 0
log_{a} a = 1,  log_{a} 1 = 0
log x = log_{10} x,  ln x = log_{e} x
* Logaritmanın Özellikleri | 7.4.1 | | çarpım bölüm üs
log_{a} (x · y) = log_{a} x + log_{a} y
log_{a} {x//y} = log_{a} x − log_{a} y
log_{a} x^{n} = n · log_{a} x
log_{a^{m}} x = {1//m} · log_{a} x
a^{log_{a} x} = x
* Taban Değiştirme | 7.4.2 | |
log_{a} b = {log_{c} b//log_{c} a}
log_{a} b = {1//log_{b} a}
log_{a} b · log_{b} c = log_{a} c
* Logaritmik Eşitsizlik | 7.5.3 | |
a > 1: log_{a} x < log_{a} y ise 0 < x < y
0 < a < 1: log_{a} x < log_{a} y ise x > y > 0
* Üstel Fonksiyon | 7.1.1 | | artan azalan grafik
f(x) = a^{x}  (a > 0, a ≠ 1)
a > 1: artan,  0 < a < 1: azalan
Görüntü kümesi (0, ∞),  grafik (0, 1)'den geçer
* Logaritma Grafiği | 7.3.1 | | artan azalan tanım kümesi
f(x) = log_{a} x: tanım kümesi (0, ∞)
a > 1: artan,  0 < a < 1: azalan
Grafik (1, 0)'dan geçer; y = a^{x} ile y = x'e göre simetrik
* Logaritmanın Tanım Aralığı | 7.2.2 | | taban içi
log_{g(x)} f(x) için:
f(x) > 0,  g(x) > 0,  g(x) ≠ 1
* Üstel ve Logaritmik Denklem | 7.5.2 | | çözüm
a^{x} = b ise x = log_{a} b  (a > 0, a ≠ 1, b > 0)
log_{a} f(x) = c ise f(x) = a^{c}
log_{a} f(x) = log_{a} g(x) ise f(x) = g(x) > 0
! Bulunan x, logaritmanın içini pozitif yapmalı.
* Basamak Sayısı | 7.4.3 | | log tam kısım
A sayma sayısı, n ≤ log A < n + 1  (n tam sayı) ise
A, n + 1 basamaklıdır.
## Diziler
* Aritmetik Dizi | 8.2.3 | | ortak fark
a_{n} = a_{1} + (n − 1)d
a_{n} = a_{k} + (n − k)d
S_{n} = {n(a_{1} + a_{n})//2}
Ardışık üç terim: ortadaki, iki yanındakinin ortalaması
* Geometrik Dizi | 8.2.4 | | ortak çarpan
a_{n} = a_{1} · r^{n − 1}
S_{n} = a_{1} · {1 − r^{n}//1 − r}  (r ≠ 1)
Ardışık üç terim: a_{2}^{2} = a_{1} · a_{3}
* Toplam ve Terim | 8.3.1 | | kısmi toplam
a_{1} = S_{1}
a_{n} = S_{n} − S_{n − 1}  (n ≥ 2)
* Fibonacci Dizisi | 8.2.2 | |
F_{1} = 1, F_{2} = 1
F_{n} = F_{n − 1} + F_{n − 2}  (n ≥ 3)
1, 1, 2, 3, 5, 8, 13, …
* Sabit, Artan, Azalan Dizi | 8.2.1 | | monoton
Her n için
a_{n + 1} > a_{n}: artan
a_{n + 1} < a_{n}: azalan
a_{n + 1} = a_{n}: sabit
* Toplam Sembolü | 8.3.4 | | sigma
Σ_{k = 1}^{n} a_{k} = a_{1} + a_{2} + … + a_{n}
Σ_{k = 1}^{n} c = n · c
Σ_{k = 1}^{n} k = {n(n + 1)//2}
## Sayma ve Olasılık
* Saymanın Temel İlkesi | 9.1.1 | | çarpma toplama
Her adımın seçeneklerini tespit et ve çarp.
"Ya da" ile ayrılan durumları topla.
* Permütasyon | 9.2.1 | | sıralama özdeş
n farklı nesne yan yana: n!
P(n, r) = {n!//(n − r)!}
Özdeş nesneler: {n!//a! · b! · c!}
* Kombinasyon | 9.3.1 | | seçme
C(n, r) = {n!//(n − r)! · r!}
C(n, r) = C(n, n − r)
C(n, 0) = C(n, n) = 1,  C(n, 1) = n
C(n, 0) + C(n, 1) + … + C(n, n) = 2^{n}
* Binom Açılımı | 9.4.2 | | pascal
(x + y)^{n} açılımında n + 1 terim vardır.
Baştan (r + 1). terim = C(n, r) · x^{n − r} · y^{r}
Katsayılar toplamı: değişkenlere 1 yaz
* Olasılık | 9.5.1 | | tümleyen
P(A) = {istenen durum sayısı//bütün durum sayısı}  (eş olasılıklı)
0 ≤ P(A) ≤ 1
P(A) + P(A′) = 1
P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
* Bağımsız ve Koşullu Olasılık | 9.5.7 | |
Bağımsız: P(A ∩ B) = P(A) · P(B)
Koşullu: P(A | B) = {P(A ∩ B)//P(B)}  (P(B) ≠ 0)
* Yan Yana Olanlar | 9.2.2 | | blok yan yana olmayan
n kişiden belli k kişi hep yan yana: (n − k + 1)! · k!
Belli iki kişi yan yana değil: n! − (n − 1)! · 2!
* En Kısa Yol | 9.2.6 | | özdeş yukarı sağa
m birim sağa, n birim yukarı: {(m + n)!//m! · n!}
* Fonksiyon Sayısı | 9.2.7 | | birebir
A'dan B'ye, s(A) = n, s(B) = m
Bütün fonksiyonlar: m^{n}
Birebir fonksiyonlar: P(m, n)  (m ≥ n)
* Özdeş Nesneleri Dağıtma | 9.3.5 | | ayraç
n özdeş nesne r kişiye:
C(n + r − 1, r − 1)
Herkese en az 1: C(n − 1, r − 1)
* Doğru, Üçgen, Dörtgen Sayısı | 9.3.6 | | nokta paralel
Herhangi üçü doğrusal olmayan n nokta:
Doğru: C(n, 2),  üçgen: C(n, 3)
m ve n paralel doğru kesişirse paralelkenar: C(m, 2) · C(n, 2)
* Pascal Üçgeni | 9.4.1 | | komşu toplam
C(n, r) + C(n, r + 1) = C(n + 1, r + 1)
* Para ve Zar | 9.5.2 | | örnek uzay
n para: 2^{n} durum,  n zar: 6^{n} durum
* En Az Bir | 9.5.5 | | tümleyen
P(en az bir) = 1 − P(hiç)
* Ayrık Olaylar | 9.5.6 | | ortak eleman yok
A ∩ B = ∅ ise P(A ∪ B) = P(A) + P(B)
* Tekrarlı Deneyler | 9.5.8 | | n denemede k kez
Olasılığı p olan olayın n bağımsız denemede tam k kez olması:
C(n, k) · p^{k} · (1 − p)^{n − k}
* Şekillerle ve Deneyle Olasılık | 9.5.9 | | geometrik deneysel teorik
Şekilde: {istenen alan//bütün alan}
Deneysel: {gerçekleşme sayısı//deneme sayısı}
## Analitik Geometri
* İki Nokta | | | uzaklık orta nokta ağırlık merkezi
|AB| = √{(x_{2} − x_{1})^{2} + (y_{2} − y_{1})^{2}}
Orta nokta: ({x_{1} + x_{2}//2}, {y_{1} + y_{2}//2})
Üçgenin ağırlık merkezi: ({x_{1} + x_{2} + x_{3}//3}, {y_{1} + y_{2} + y_{3}//3})
* Doğrunun Eğimi ve Denklemi | | | eğim paralel dik
m = {y_{2} − y_{1}//x_{2} − x_{1}} = tan α
y − y_{1} = m(x − x_{1})
ax + by + c = 0 ise m = −{a//b}
Eksenleri a ve b'de keser: {x//a} + {y//b} = 1
Paralel: m_{1} = m_{2},  Dik: m_{1} · m_{2} = −1
* Noktanın Doğruya Uzaklığı | | | paralel doğrular
d = {|ax_{0} + by_{0} + c|//√{a^{2} + b^{2}}}
Paralel iki doğru: d = {|c_{1} − c_{2}|//√{a^{2} + b^{2}}}
* Çemberin Denklemi | | | merkez yarıçap
Merkez M(a, b): (x − a)^{2} + (y − b)^{2} = r^{2}
x^{2} + y^{2} + Dx + Ey + F = 0 ise M(−{D//2}, −{E//2})
r = {1//2} · √{D^{2} + E^{2} − 4F}
* Nokta Dönüşümleri | | | simetri öteleme dönme
x eksenine göre: (x, −y),  y eksenine göre: (−x, y)
Orijine göre: (−x, −y)
y = x doğrusuna göre: (y, x)
Orijin çevresinde +90° dönme: (−y, x)
* Doğru Parçasını Bölen Nokta | | | içten dıştan oran
{AP//PB} = {m//n} ise
İçten: x = {n x_{1} + m x_{2}//m + n},  y = {n y_{1} + m y_{2}//m + n}
Dıştan: x = {m x_{2} − n x_{1}//m − n},  y = {m y_{2} − n y_{1}//m − n}  (m ≠ n)
* Özel Doğrular | | | eksenlere paralel orijin
y eksenine paralel: x = a  (eğim tanımsız)
x eksenine paralel: y = b  (eğim 0)
Orijinden geçen: y = mx
* Doğru ile Çemberin Durumu | | | teğet kesişim
d: merkezin doğruya uzaklığı
d < r: iki nokta,  d = r: teğet,  d > r: kesişmez
* Öteleme, Simetri, Dönme | | | noktaya göre alfa
a sağa, b yukarı öteleme: (x + a, y + b)
(a, b) noktasına göre: (2a − x, 2b − y)
Orijin çevresinde α dönme: (x cos α − y sin α, x sin α + y cos α)
## Limit
* Limitin Varlığı | | | sağdan soldan
Soldan limit = sağdan limit = L ise limit L'dir.
Limitin var olması için f(a)'nın tanımlı olması gerekmez.
* Süreklilik | | | sürekli
f, x = a'da sürekli ise:
+ f(a) tanımlı
+ x → a iken limit var
+ limit = f(a)
* Belirsizlik 0/0 | | | sadeleştirme eşlenik
{0//0} çıkarsa çarpanlarına ayırıp sadeleştir ya da eşleniğiyle genişlet.
* Limit Kuralları | | | toplam çarpım bölüm
lim (f ± g) = lim f ± lim g
lim (f · g) = lim f · lim g
lim {f//g} = {lim f//lim g}  (lim g ≠ 0)
! Limitler ayrı ayrı var olmalı.
## Türev
* Türevin Tanımı | | | teğet eğim
f′(a) = lim_{x → a} {f(x) − f(a)//x − a}
f′(a) = lim_{h → 0} {f(a + h) − f(a)//h}
f′(a), x = a'daki teğetin eğimidir.
* Türev Kuralları | | | çarpım bölüm zincir
(c)′ = 0,  (x^{n})′ = n · x^{n − 1}
(f · g)′ = f′ · g + f · g′
({f//g})′ = {f′ · g − f · g′//g^{2}}
(f(g(x)))′ = f′(g(x)) · g′(x)
* Teğet ve Normal | | | doğru denklemi
Teğet: y − f(a) = f′(a) · (x − a)
Normalin eğimi = −{1//f′(a)}  (f′(a) ≠ 0)
* Artan, Azalan, Ekstremum | | | maksimum minimum
f′ > 0: artan,  f′ < 0: azalan
f′ işareti + dan − ye geçerse yerel maksimum
f′ işareti − den + ya geçerse yerel minimum
f sürekli olmalı.
* Türevlenebilme | | | sağdan soldan türev köşe
f, a'da sürekli ve soldan türev = sağdan türev ise türevlidir.
Türevliyse süreklidir.
! Tersi doğru değil: |x|, 0'da sürekli ama türevli değildir.
* Maksimum ve Minimum Problemleri | | | mutlak ekstremum
En büyük ya da en küçük olacak ifadeyi tek değişkenle yaz.
f′(x) = 0 yap.
[a, b] aralığında: kritik noktalar ile f(a), f(b) karşılaştırılır.
* Konum, Hız, İvme | | | anlık değişim hareket
Konum s(t):  hız v(t) = s′(t),  ivme a(t) = v′(t)
## İntegral
* Belirsiz İntegral | | | kuvvet
∫ x^{n} dx = {x^{n + 1}//n + 1} + C  (n ≠ −1)
∫ k · f(x) dx = k ∫ f(x) dx
∫ (f + g) dx = ∫ f dx + ∫ g dx
* Belirli İntegral | | | sınır
F′ = f ise ∫_{a}^{b} f(x) dx = F(b) − F(a)
∫_{a}^{b} f dx = −∫_{b}^{a} f dx
∫_{a}^{b} f dx + ∫_{b}^{c} f dx = ∫_{a}^{c} f dx
* Alan | | | eğriler arasında
x ekseni ile: Alan = ∫_{a}^{b} |f(x)| dx
İki eğri arası (f ≥ g): Alan = ∫_{a}^{b} (f(x) − g(x)) dx
* İntegralde Değişken Değiştirme | | | u dönüşümü
u = g(x), du = g′(x) dx
∫ f(g(x)) · g′(x) dx = ∫ f(u) du
! Belirli integralde sınırlar da değişir.
* Riemann Toplamı | | | dikdörtgen yaklaşık alan
Δx = {b − a//n}
Alan ≈ f(x_{1})Δx + f(x_{2})Δx + … + f(x_{n})Δx  (f ≥ 0)
`,
calc: `
## Functions
* Transformations of Graphs (Öteleme ve Ölçekleme) | 1.2.8 | | shift scaling reflection
y = f(x) + k: k birim yukarı,  y = f(x − h): h birim sağa  (h, k > 0)
y = c f(x), c > 1: düşey gerilir
y = f(cx), c > 1: yatay sıkışır
y = −f(x): x eksenine,  y = f(−x): y eksenine göre yansıma
* Composite Function (Bileşke) | 1.2.3 | | domain tanım kümesi
(f ∘ g)(x) = f(g(x))
Domain: x, g'nin; g(x) de f'nin tanım kümesinde olmalı.
* Inverse Function (Ters Fonksiyon) | 1.4.2 | | one-to-one birebir
f one-to-one (birebir) olmalı.
f(a) = b ise f^{−1}(b) = a
Grafikler y = x'e göre simetriktir.
! f^{−1}(x), {1//f(x)} değildir.
* Trigonometric Identities (Özdeşlikler) | 1.3.9 | | sin2x cos2x double angle
sin^{2} x + cos^{2} x = 1
1 + tan^{2} x = sec^{2} x,  1 + cot^{2} x = csc^{2} x
sin 2x = 2 sin x cos x
cos 2x = cos^{2} x − sin^{2} x
sin (a ± b) = sin a cos b ± cos a sin b
cos (a ± b) = cos a cos b ∓ sin a sin b
* Law of Cosines (Kosinüs Teoremi) | 1.3.10 | | üçgen
c^{2} = a^{2} + b^{2} − 2ab cos C
* Logarithm Rules (Logaritma Kuralları) | | | ln log
ln (xy) = ln x + ln y,  ln {x//y} = ln x − ln y  (x, y > 0)
ln x^{r} = r ln x  (x > 0)
e^{ln x} = x  (x > 0),  ln e^{x} = x
log_{a} x = {ln x//ln a}
* Domain Rules (Tanım Kümesi) | 1.1.2 | | range payda kök
{f//g}: g ≠ 0
√{f}: f ≥ 0
ln f: f > 0
* Lines (Doğru) | 1.1.11 | | slope eğim linear
m = {y_{2} − y_{1}//x_{2} − x_{1}},  y − y_{1} = m(x − x_{1})
Parallel: m_{1} = m_{2},  Perpendicular: m_{1}m_{2} = −1
* Even and Odd Functions (Çift, Tek) | 1.1.10 | | simetri
Even: f(−x) = f(x), y eksenine göre simetrik
Odd: f(−x) = −f(x), orijine göre simetrik
* Floor and Ceiling | 1.1.8 | | greatest least integer tam değer
⌊x⌋: x'ten büyük olmayan en büyük tam sayı
⌈x⌉: x'ten küçük olmayan en küçük tam sayı
* Radians and Arc Length | 1.3.2 | | degree derece yay
π radyan = 180°
s = rθ  (θ radyan)
* Six Trigonometric Functions | 1.3.6 | | sec csc cot tanım unit circle
Unit circle: (cos θ, sin θ)
tan θ = {sin θ//cos θ},  cot θ = {cos θ//sin θ}
sec θ = {1//cos θ},  csc θ = {1//sin θ}
* Special Angles (Özel Açılar) | 1.3.7 | | 30 45 60
sin {π//6} = {1//2},  cos {π//6} = {√{3}//2},  tan {π//6} = {√{3}//3}
sin {π//4} = cos {π//4} = {√{2}//2},  tan {π//4} = 1
sin {π//3} = {√{3}//2},  cos {π//3} = {1//2},  tan {π//3} = √{3}
* Amplitude and Period (Genlik, Periyot) | 1.3.11 | |
y = a sin (bx) + c,  y = a cos (bx) + c
Amplitude = |a|,  period = {2π//|b|}
tan (bx): period = {π//|b|}
## Limits and Continuity
* Limit Laws (Limit Kuralları) | 2.3.1 | | toplam çarpım bölüm
lim (f ± g) = lim f ± lim g
lim (f · g) = lim f · lim g
lim {f//g} = {lim f//lim g}  (lim g ≠ 0)
! Limitler ayrı ayrı var olmalı.
* Squeeze Theorem (Sıkıştırma Teoremi) | 2.3.9 | | sandviç sandwich
+ a yakınında g(x) ≤ f(x) ≤ h(x)
+ lim_{x → a} g(x) = lim_{x → a} h(x) = L
> lim_{x → a} f(x) = L
* Special Limits (Özel Limitler) | 3.4.1 | | sinx/x
lim_{x → 0} {sin x//x} = 1
lim_{x → 0} {1 − cos x//x} = 0
lim_{x → 0} (1 + x)^{1/x} = e
lim_{x → ∞} (1 + {1//x})^{x} = e
* Continuity at a Point (Süreklilik) | 2.4.1 | | sürekli
+ f(a) tanımlı
+ lim_{x → a} f(x) var
+ lim_{x → a} f(x) = f(a)
> f, x = a noktasında süreklidir.
* Intermediate Value Theorem (Ara Değer Teoremi) | 2.4.4 | ivt | IVT
+ f, [a, b] aralığında sürekli
+ N, f(a) ile f(b) arasında bir sayı
> [a, b] içinde f(c) = N olan en az bir c vardır.
* Asymptotes (Asimptotlar) | 2.5.3 | | yatay düşey eğik vertical horizontal
Vertical: x → a^{±} iken f(x) → ±∞ ise x = a
Horizontal: x → ±∞ iken f(x) → L ise y = L
Oblique: x → ±∞ iken f(x) − (mx + n) → 0 ise y = mx + n  (m ≠ 0)
* Average Rate of Change | 2.1.1 | | secant kesen ortalama değişim
{f(b) − f(a)//b − a} = kesenin (secant) eğimi
* Existence of a Limit (Limitin Varlığı) | 2.2.3 | | one-sided sağdan soldan
lim_{x → a} f(x) = L ancak ve ancak
lim_{x → a^{−}} f(x) = lim_{x → a^{+}} f(x) = L
* Nonzero over Zero | 2.3.4 | | sonsuz limit
{c//0^{+}} → ∞,  {c//0^{−}} → −∞  (c > 0)
{0//0}: çarpanlara ayır, eşleniğiyle çarp ya da L'Hôpital
* Limits at Infinity (Sonsuzda Limit) | 2.5.1 | | rational function derece
Rasyonel fonksiyonda x → ±∞:
Payın derecesi küçükse limit 0
Dereceler eşitse başkatsayıların oranı
Payın derecesi büyükse ∞ ya da −∞
* Types of Discontinuity | 2.4.3 | | removable jump infinite süreksizlik
Removable: limit var ama f(a)'ya eşit değil ya da f(a) yok
Jump: sağdan ve soldan limitler farklı sayılar
Infinite: en az bir yandan ±∞
## Derivatives
* Definition of Derivative (Türevin Tanımı) | 3.1.1 | | limit
f′(a) = lim_{h → 0} {f(a + h) − f(a)//h}
f′(a) = lim_{x → a} {f(x) − f(a)//x − a}
* Tangent and Normal Lines (Teğet ve Normal) | 3.1.2 | |
Teğet: y = f(a) + f′(a)(x − a)
Normal: y = f(a) − {1//f′(a)}(x − a)  (f′(a) ≠ 0)
* Differentiability and Continuity | 3.2.3 | | türevlenebilir sürekli
> f, a'da türevlenebilirse a'da süreklidir.
! Tersi doğru değil: |x|, 0'da sürekli ama türevlenemez.
* Power, Product, Quotient Rules | 3.3.3 | | çarpım bölüm kuvvet kuralı
(x^{n})′ = n x^{n − 1}
(uv)′ = u′v + uv′
({u//v})′ = {u′v − uv′//v^{2}}
* Chain Rule (Zincir Kuralı) | 3.5.1 | | bileşke
(f(g(x)))′ = f′(g(x)) · g′(x)
{dy//dx} = {dy//du} · {du//dx}
* Trigonometric Derivatives | 3.4.1 | | sin cos tan sec türev
(sin x)′ = cos x,  (cos x)′ = −sin x
(tan x)′ = sec^{2} x,  (cot x)′ = −csc^{2} x
(sec x)′ = sec x tan x,  (csc x)′ = −csc x cot x
* Inverse Trigonometric Derivatives | 3.7.3 | | arcsin arctan
(arcsin x)′ = {1//√{1 − x^{2}}}
(arccos x)′ = −{1//√{1 − x^{2}}}
(arctan x)′ = {1//1 + x^{2}}
(arcsec x)′ = {1//|x|√{x^{2} − 1}}
* Exponential and Logarithmic Derivatives | 3.9.2 | | ln e üstel
(e^{x})′ = e^{x},  (a^{x})′ = a^{x} ln a
(ln x)′ = {1//x},  (log_{a} x)′ = {1//x ln a}
* Derivative of an Inverse (Ters Fonksiyonun Türevi) | 3.7.1 | |
f(a) = b ve f′(a) ≠ 0 ise
(f^{−1})′(b) = {1//f′(a)}
* Implicit Differentiation (Kapalı Türev) | 3.6.1 | | implicit
İki tarafın x'e göre türevini al; y'nin türevi y′ gelir.
F(x, y) = 0 ise {dy//dx} = −{F_{x}//F_{y}}  (F_{y} ≠ 0)
* Logarithmic Differentiation | | | logaritmik türev üslü
y = f(x)^{g(x)}, f(x) > 0 ise ln y = g(x) ln f(x)
{y′//y} = (g(x) ln f(x))′
* Related Rates (Bağlı Hızlar) | 3.10.1 | | zamana göre türev
+ Değişkenler arasındaki bağıntıyı yaz.
+ İki tarafın t'ye göre türevini al.
+ Verilen değerleri yerine koy.
! Değişen değerleri türev almadan önce yerine koyma.
* Where f′(a) Fails to Exist | 3.2.2 | | corner cusp köşe türev yok
Corner (köşe), cusp (sivri uç)
Vertical tangent (düşey teğet)
Discontinuity (süreksizlik)
* Straight-Line Motion (Doğrusal Hareket) | 3.3.5 | | hız ivme velocity acceleration
v = s′(t),  a = v′(t) = s″(t),  speed = |v|
v ile a aynı işaretliyse hızlanır, ters işaretliyse yavaşlar.
## Applications of Derivatives
* Extreme Value Theorem (Uç Değer Teoremi) | 4.1.1 | | EVT maksimum minimum
+ f, kapalı [a, b] aralığında sürekli
> f, [a, b]'de mutlak maksimum ve mutlak minimum değerini alır.
* Critical Point (Kritik Nokta) | 4.1.2 | |
Tanım kümesinin iç noktası olan c'de:
f′(c) = 0 ya da f′(c) yok
* Rolle's Theorem (Rolle Teoremi) | 4.2.1 | rolle | rol
+ f, [a, b] aralığında sürekli
+ f, (a, b) aralığında türevlenebilir
+ f(a) = f(b)
> (a, b) içinde f′(c) = 0 olan en az bir c vardır.
* Mean Value Theorem (Ortalama Değer Teoremi) | 4.2.2 | mvt | MVT
+ f, [a, b] aralığında sürekli
+ f, (a, b) aralığında türevlenebilir
> (a, b) içinde f′(c) = {f(b) − f(a)//b − a} olan en az bir c vardır.
* First Derivative Test (Birinci Türev Testi) | 4.3.3 | | yerel maksimum minimum
c kritik nokta, f sürekli
f′: + dan − ye geçerse yerel maksimum
f′: − den + ya geçerse yerel minimum
İşaret değişmezse yerel uç değer yok
* Second Derivative Test (İkinci Türev Testi) | 4.4.3 | | konkav
f′(c) = 0 ve f″ c yakınında sürekli
f″(c) > 0: yerel minimum
f″(c) < 0: yerel maksimum
f″(c) = 0: test sonuç vermez
* Concavity (Bükeylik) | 4.4.1 | | dönüm noktası inflection
f″ > 0: concave up,  f″ < 0: concave down
Inflection point: bükeyliğin değiştiği, teğeti olan nokta
* L'Hôpital's Rule | 4.5.1 | | lopital hospital belirsizlik
+ {f//g}, {0//0} ya da {∞//∞} biçiminde
+ a yakınında f ve g türevlenebilir, g′(x) ≠ 0
+ lim {f′(x)//g′(x)} var ya da ±∞
> lim {f(x)//g(x)} = lim {f′(x)//g′(x)}
* Newton's Method | 4.7.1 | | kök yaklaşım
x_{n + 1} = x_{n} − {f(x_{n})//f′(x_{n})}  (f′(x_{n}) ≠ 0)
* Linearization (Doğrusal Yaklaşım) | 3.1.2 | | lineer
L(x) = f(a) + f′(a)(x − a)
x, a'ya yakınken f(x) ≈ L(x)
* Optimization (En Büyük, En Küçük) | 4.6.1 | | maksimum minimum problemleri
+ En büyük ya da en küçük olacak niceliği yaz.
+ Koşulu kullanıp tek değişkene indir.
+ Tanım aralığını yaz.
+ Kritik noktaları bul, uçlarla birlikte karşılaştır.
* Closed Interval Method | 4.1.3 | | mutlak uç değer absolute extrema
f, [a, b]'de sürekli:
+ (a, b) içindeki kritik noktalarda f'yi hesapla.
+ f(a) ve f(b)'yi hesapla.
> En büyüğü mutlak maksimum, en küçüğü mutlak minimumdur.
* Increasing and Decreasing (Artan, Azalan) | 4.3.2 | | monotonic
Bir aralıkta f′ > 0: f artan
f′ < 0: f azalan
* Consequences of the MVT | 4.2.3 | | sabit fonksiyon
Bir aralıkta f′ = 0 ise f sabittir.
f′ = g′ ise f = g + C
* Other Indeterminate Forms | 4.5.4 | | 0·∞ ∞−∞ belirsiz kuvvet
0 · ∞: f · g = {f//1/g} yaz
∞ − ∞: tek kesirde topla ya da eşlenikle çarp
1^{∞}, 0^{0}, ∞^{0}: ln al; lim ln f = L ise lim f = e^{L}
* Profit and Marginals | 4.6.7 | | kâr marjinal business
Kâr = r(x) − c(x)
İç noktada en büyük kâr varsa r′(x) = c′(x)
## Integrals
* Basic Antiderivatives (Temel İntegraller) | 4.8.2 | | ilkel tablo
∫ x^{n} dx = {x^{n + 1}//n + 1} + C  (n ≠ −1)
∫ {1//x} dx = ln |x| + C
∫ e^{x} dx = e^{x} + C,  ∫ a^{x} dx = {a^{x}//ln a} + C
∫ sin x dx = −cos x + C,  ∫ cos x dx = sin x + C
∫ sec^{2} x dx = tan x + C,  ∫ csc^{2} x dx = −cot x + C
∫ sec x tan x dx = sec x + C
* Fundamental Theorem, Part 1 | 5.4.1 | | FTC temel teorem
+ f, [a, b] aralığında sürekli
+ F(x) = ∫_{a}^{x} f(t) dt
> F′(x) = f(x)
{d//dx} ∫_{a}^{g(x)} f(t) dt = f(g(x)) · g′(x)
* Fundamental Theorem, Part 2 | 5.4.2 | | FTC temel teorem
+ f, [a, b] aralığında sürekli
+ F′ = f
> ∫_{a}^{b} f(x) dx = F(b) − F(a)
* Average Value (Ortalama Değer) | 5.3.3 | | integraller için MVT
av(f) = {1//b − a} ∫_{a}^{b} f(x) dx
f sürekliyse [a, b] içinde f(c) = av(f) olan en az bir c vardır.
* Substitution (Değişken Değiştirme) | 5.6.1 | | u
u = g(x), du = g′(x) dx
∫_{a}^{b} f(g(x)) g′(x) dx = ∫_{g(a)}^{g(b)} f(u) du
* Riemann Sum | 5.2.3 | | sigma toplam
Δx = {b − a//n},  x_{k} = a + kΔx
∫_{a}^{b} f(x) dx = lim_{n → ∞} Σ_{k = 1}^{n} f(x_{k}) Δx
* Sum Formulas (Toplamlar) | 5.2.1 | | sigma
Σ_{k = 1}^{n} k = {n(n + 1)//2}
Σ_{k = 1}^{n} k^{2} = {n(n + 1)(2n + 1)//6}
Σ_{k = 1}^{n} k^{3} = ({n(n + 1)//2})^{2}
* Area Between Curves (İki Eğri Arasındaki Alan) | 5.6.2 | |
A = ∫_{a}^{b} (f(x) − g(x)) dx  (f ≥ g)
A = ∫_{c}^{d} (sağ − sol) dy
* Properties of Definite Integrals | 5.3.2 | | özellikler sınır
∫_{a}^{a} f dx = 0,  ∫_{b}^{a} f dx = −∫_{a}^{b} f dx
∫_{a}^{b} f dx + ∫_{b}^{c} f dx = ∫_{a}^{c} f dx
m ≤ f ≤ M ise m(b − a) ≤ ∫_{a}^{b} f dx ≤ M(b − a)  (a < b)
* Even and Odd Integrands | | | simetrik aralık
f çift: ∫_{−a}^{a} f dx = 2 ∫_{0}^{a} f dx
f tek: ∫_{−a}^{a} f dx = 0
* Net Change and Total Distance | 5.4.3 | | yer değiştirme alınan yol displacement
Net change: F(b) − F(a) = ∫_{a}^{b} F′(x) dx
Displacement = ∫_{a}^{b} v dt
Total distance = ∫_{a}^{b} |v| dt
## Applications of Integrals
* Disk and Washer (Disk ve Halka) | 6.1.3 | | hacim dönel cisim
Disk: V = ∫_{a}^{b} π(R(x))^{2} dx
Washer: V = ∫_{a}^{b} π(R(x)^{2} − r(x)^{2}) dx
Kesit alanı A(x): V = ∫_{a}^{b} A(x) dx
* Shell Method (Kabuk Yöntemi) | 6.2.1 | | hacim
V = ∫_{a}^{b} 2π · (yarıçap) · (yükseklik) dx
y ekseni çevresinde: V = ∫_{a}^{b} 2πx f(x) dx  (0 ≤ a, f ≥ 0)
* Arc Length (Yay Uzunluğu) | 6.3.1 | |
L = ∫_{a}^{b} √{1 + (f′(x))^{2}} dx
* Surface Area (Dönel Yüzey Alanı) | 6.4.1 | |
x ekseni çevresinde: S = ∫_{a}^{b} 2πy √{1 + (y′)^{2}} dx  (y ≥ 0)
* Work (İş) | 6.5.1 | | hooke yay
W = ∫_{a}^{b} F(x) dx
Yay: F = kx
* Centroid and Pappus | 6.6.3 | | ağırlık merkezi
f ≥ 0, eğri ile x ekseni arasındaki bölge için:
x̄ = {1//A} ∫_{a}^{b} x f(x) dx
ȳ = {1//A} ∫_{a}^{b} {1//2} f(x)^{2} dx
Pappus: V = 2πρA,  S = 2πρL
(ρ: ağırlık merkezinin eksene uzaklığı)
* Revolving About Other Lines | 6.1.4 | | y = c dönme ekseni
y = c çevresinde: yarıçap = |f(x) − c|
x = c çevresinde kabuk: yarıçap = |x − c|
* Pumping and Fluid Force | 6.5.3 | | su boşaltma sıvı basınç
Pumping: W = ∫ w · A(y) · (kaldırma mesafesi) dy
Fluid force: F = ∫ w · (derinlik) · L(y) dy
(w: birim hacmin ağırlığı)
* Center of Mass on a Line | 6.6.1 | | moment kütle merkezi
x̄ = {Σ m_{k}x_{k}//Σ m_{k}}
Sürekli: x̄ = {∫ xδ dx//∫ δ dx}
## Transcendental Functions
* Growth and Decay (Büyüme ve Azalma) | 7.2.2 | | üstel yarı ömür
{dy//dt} = ky ise y = y_{0}e^{kt}
Yarı ömür = {ln 2//|k|}
Newton soğuma: T − T_{s} = (T_{0} − T_{s})e^{−kt}
* Inverse Trigonometric Integrals | 7.3.3 | | arctan arcsin
∫ {dx//√{a^{2} − x^{2}}} = arcsin {x//a} + C  (a > 0)
∫ {dx//a^{2} + x^{2}} = {1//a} arctan {x//a} + C
∫ {dx//x√{x^{2} − a^{2}}} = {1//a} arcsec |{x//a}| + C  (a > 0)
* Hyperbolic Functions (Hiperbolik) | 7.4.2 | | sinh cosh
sinh x = {e^{x} − e^{−x}//2},  cosh x = {e^{x} + e^{−x}//2}
cosh^{2} x − sinh^{2} x = 1
(sinh x)′ = cosh x,  (cosh x)′ = sinh x
(tanh x)′ = sech^{2} x
* Relative Growth Rates (Büyüme Hızları) | 7.5.1 | | little oh faster
x → ∞ iken {f//g} → ∞: f daha hızlı büyür
{f//g} → 0: f daha yavaş büyür
{f//g} → L, 0 < L < ∞: aynı hızda
Yavaştan hızlıya: ln x,  x^{p} (p > 0),  a^{x} (a > 1)
* ln x as an Integral | 7.1.1 | | tanım
ln x = ∫_{1}^{x} {1//t} dt  (x > 0)
ln e = 1
* Inverse Trigonometric Ranges | 7.3.1 | | arcsin arccos arctan aralık
arcsin x: [−{π//2}, {π//2}]
arccos x: [0, π]
arctan x: (−{π//2}, {π//2})
* Inverse Hyperbolic Functions | 7.4.3 | | arsinh ters hiperbolik
sinh^{−1} x = ln (x + √{x^{2} + 1})
cosh^{−1} x = ln (x + √{x^{2} − 1})  (x ≥ 1)
tanh^{−1} x = {1//2} ln {1 + x//1 − x}  (|x| < 1)
(sinh^{−1} x)′ = {1//√{1 + x^{2}}}
* Little-oh and Big-oh | 7.5.2 | |
f = o(g): lim {f//g} = 0
f = O(g): yeterince büyük x için {f//g} ≤ M  (f, g > 0)
## Techniques of Integration
* Integration by Parts (Kısmi İntegrasyon) | 8.1.1 | | LAPTÜ
∫ u dv = uv − ∫ v du
∫ ln x dx = x ln x − x + C
* sec x and csc x Integrals | 7.1.3 | | tan cot integral
∫ tan x dx = ln |sec x| + C
∫ cot x dx = ln |sin x| + C
∫ sec x dx = ln |sec x + tan x| + C
∫ csc x dx = −ln |csc x + cot x| + C
* Powers of sin and cos | 8.2.1 | | yarım açı
sin^{2} x = {1 − cos 2x//2}
cos^{2} x = {1 + cos 2x//2}
Tek kuvvet varsa bir tanesini ayır, sin^{2} x + cos^{2} x = 1 kullan.
* Trigonometric Substitution | 8.3.1 | | trig dönüşüm
√{a^{2} − x^{2}}: x = a sin θ
√{a^{2} + x^{2}}: x = a tan θ
√{x^{2} − a^{2}}: x = a sec θ
* Partial Fractions (Basit Kesirler) | 8.4.1 | |
Payın derecesi paydadan küçük olmalı; değilse önce böl.
(x − r): {A//x − r}
(x − r)^{2}: {A//x − r} + {B//(x − r)^{2}}
Köksüz x^{2} + px + q: {Bx + C//x^{2} + px + q}
* Trapezoidal and Simpson | 8.6.2 | | yamuk sayısal
Δx = {b − a//n}
T = {Δx//2}(y_{0} + 2y_{1} + … + 2y_{n − 1} + y_{n})
S = {Δx//3}(y_{0} + 4y_{1} + 2y_{2} + … + 4y_{n − 1} + y_{n})  (n çift)
* Improper Integrals (Has Olmayan İntegral) | 8.7.1 | | genelleştirilmiş
∫_{a}^{∞} f(x) dx = lim_{b → ∞} ∫_{a}^{b} f(x) dx
∫_{1}^{∞} {dx//x^{p}}: p > 1 yakınsak, p ≤ 1 ıraksak
* Probability Density (Olasılık Yoğunluğu) | 8.8.2 | | mean variance ortalama varyans
f(x) ≥ 0,  ∫_{−∞}^{∞} f(x) dx = 1
P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx
Mean: μ = ∫_{−∞}^{∞} x f(x) dx
Variance: σ^{2} = ∫_{−∞}^{∞} (x − μ)^{2} f(x) dx
* Powers of tan and sec | 8.2.2 | | tanjant sekant kuvvet
sec'in kuvveti çift: sec^{2} x ayır, u = tan x
tan'ın kuvveti tek: sec x tan x ayır, u = sec x
tan^{2} x = sec^{2} x − 1
* Products of Sines and Cosines | 8.2.3 | | çarpımı toplama
sin A cos B = {1//2}(sin (A − B) + sin (A + B))
sin A sin B = {1//2}(cos (A − B) − cos (A + B))
cos A cos B = {1//2}(cos (A − B) + cos (A + B))
* Reduction Formulas (İndirgeme) | 8.1.3 | | kuvvet düşürme
∫ sin^{n} x dx = −{sin^{n − 1} x cos x//n} + {n − 1//n} ∫ sin^{n − 2} x dx
∫ cos^{n} x dx = {cos^{n − 1} x sin x//n} + {n − 1//n} ∫ cos^{n − 2} x dx
∫ tan^{n} x dx = {tan^{n − 1} x//n − 1} − ∫ tan^{n − 2} x dx
(n ≥ 2)
* Error Estimates (Hata Sınırı) | 8.6.3 | | trapezoidal simpson
|E_{T}| ≤ {M(b − a)^{3}//12n^{2}}  (|f″| ≤ M)
|E_{S}| ≤ {M(b − a)^{5}//180n^{4}}  (|f^{(4)}| ≤ M)
* Infinite Discontinuity | 8.7.2 | | improper süreksiz
f, b'de sonsuza gidiyorsa:
∫_{a}^{b} f dx = lim_{c → b^{−}} ∫_{a}^{c} f dx
∫_{0}^{1} {dx//x^{p}}: p < 1 yakınsak, p ≥ 1 ıraksak
* Comparison for Improper Integrals | 8.7.3 | | karşılaştırma
0 ≤ f ≤ g  (x ≥ a), f ve g sürekli:
∫_{a}^{∞} g yakınsaksa ∫_{a}^{∞} f yakınsak
∫_{a}^{∞} f ıraksaksa ∫_{a}^{∞} g ıraksak
## Differential Equations
* Separable Equations (Ayrılabilir) | 7.2.1 | | diferansiyel
{dy//dx} = g(x)h(y) ise ∫ {dy//h(y)} = ∫ g(x) dx  (h(y) ≠ 0)
* Linear Equation (Birinci Mertebe Lineer) | 9.2.1 | | integrating factor
y′ + P(x)y = Q(x)
μ = e^{∫ P(x) dx}
y = {1//μ} ∫ μ Q(x) dx
* Euler's Method | 9.1.3 | |
y_{n + 1} = y_{n} + f(x_{n}, y_{n}) Δx
* Logistic Growth (Lojistik Büyüme) | 9.4.3 | |
{dP//dt} = rP(M − P)
P = {M//1 + Ae^{−rMt}}
P = {M//2} iken en hızlı büyür.
* Second-Order Linear Equations | 17.1.2 | | karakteristik
ay″ + by′ + cy = 0,  ar^{2} + br + c = 0
r_{1} ≠ r_{2} reel: y = c_{1}e^{r_{1}x} + c_{2}e^{r_{2}x}
r çift kat: y = (c_{1} + c_{2}x)e^{rx}
r = α ± βi: y = e^{αx}(c_{1} cos βx + c_{2} sin βx)
* Mixture Problems (Karışım) | 9.3.3 | | tank
{dy//dt} = (giren madde hızı) − (çıkan madde hızı)
Çıkan madde hızı = {y(t)//V(t)} · (çıkış debisi)
* Orthogonal Trajectories (Dik Yörüngeler) | 9.3.2 | |
Ailenin eğimi y′ = f(x, y) ise dik yörüngeler: y′ = −{1//f(x, y)}
* Undetermined Coefficients | 17.2.1 | | nonhomogeneous özel çözüm
ay″ + by′ + cy = G(x):  y = y_{c} + y_{p}
G = e^{rx}: y_{p} = Ae^{rx}
G = sin kx ya da cos kx: y_{p} = B cos kx + C sin kx
G polinom: aynı dereceden polinom
! Tahmin y_{c}'nin içindeyse x ile, gerekirse x^{2} ile çarp.
* Variation of Parameters | 17.2.3 | | parametrelerin değişimi
y_{p} = v_{1}y_{1} + v_{2}y_{2}
v_{1}′y_{1} + v_{2}′y_{2} = 0
v_{1}′y_{1}′ + v_{2}′y_{2}′ = {G(x)//a}
* Vibrating Springs (Yay Titreşimi) | 17.3.1 | | damped sönümlü
my″ + δy′ + ky = 0  (δ: sönüm)
δ = 0: ω = √{{k//m}},  periyot = {2π//ω}
* Euler Equation | 17.4.1 | |
ax^{2}y″ + bxy′ + cy = 0  (x > 0)
y = x^{r}: ar^{2} + (b − a)r + c = 0
r_{1} ≠ r_{2} reel: y = c_{1}x^{r_{1}} + c_{2}x^{r_{2}}
r çift kat: y = x^{r}(c_{1} + c_{2} ln x)
r = α ± βi: y = x^{α}(c_{1} cos (β ln x) + c_{2} sin (β ln x))
* RL Circuit (Elektrik Devresi) | 9.2.2 | | akım
L {di//dt} + Ri = V
i(0) = 0 ise i = {V//R}(1 − e^{−Rt/L})
* Motion with Resistance | 9.3.1 | | direnç sürtünme
m {dv//dt} = −kv ise v = v_{0}e^{−(k/m)t}
Durana kadar alınan yol = {v_{0}m//k}
* Equilibria (Denge Değerleri) | 9.4.1 | | phase line kararlı stable
y′ = g(y),  denge: g(y) = 0
y artarken g'nin işareti + dan − ye geçiyorsa stable (kararlı)
− den + ya geçiyorsa unstable (kararsız)
* Damped Vibrations | 17.3.2 | | sönümlü overdamped critical
my″ + δy′ + ky = 0
δ^{2} < 4mk: underdamped, salınarak söner
δ^{2} = 4mk: critical damping
δ^{2} > 4mk: overdamped, salınmaz
* Power-Series Solutions | 17.5.1 | | kuvvet serisiyle çözüm
y = Σ c_{n}x^{n} yaz, türevlerini denkleme koy.
x'in her kuvvetinin katsayısını 0'a eşitle.
## Sequences and Series
* Geometric Series | 10.2.6 | | geometrik seri
Σ_{n = 0}^{∞} ar^{n} = {a//1 − r}  (|r| < 1)
|r| ≥ 1 ise ıraksak  (a ≠ 0)
* nth-Term Test | 10.2.7 | | genel terim ıraksaklık
> lim a_{n} ≠ 0 ya da yoksa Σ a_{n} ıraksaktır.
! lim a_{n} = 0 olması yakınsaklık için yetmez.
* p-Series | 10.3.3 | | harmonik
Σ_{n = 1}^{∞} {1//n^{p}}: p > 1 yakınsak, p ≤ 1 ıraksak
* Integral Test | 10.3.2 | | seri testi
+ f, x ≥ N için sürekli
+ pozitif
+ azalan, a_{n} = f(n)
> Σ a_{n} ile ∫_{N}^{∞} f(x) dx birlikte yakınsar ya da ıraksar.
* Comparison Tests (Karşılaştırma) | 10.4.2 | | limit comparison
0 ≤ a_{n} ≤ b_{n}: Σ b_{n} yakınsaksa Σ a_{n} yakınsak
0 ≤ a_{n} ≤ b_{n}: Σ a_{n} ıraksaksa Σ b_{n} ıraksak
a_{n}, b_{n} > 0 ve lim {a_{n}//b_{n}} = c, 0 < c < ∞: ikisi aynı davranır
* Ratio and Root Tests (Oran ve Kök) | 10.5.1 | |
Ratio: ρ = lim |{a_{n + 1}//a_{n}}|
Root: ρ = lim ^{n}√{|a_{n}|}
ρ < 1 mutlak yakınsak,  ρ > 1 ıraksak
ρ = 1: test sonuç vermez
* Alternating Series Test (Alterne Seri) | 10.6.1 | | leibniz
Σ (−1)^{n + 1} u_{n} için:
+ u_{n} > 0
+ u_{n} azalan (bir yerden sonra)
+ u_{n} → 0
> Seri yakınsaktır.
|Hata| ≤ atılan ilk terim
* Absolute and Conditional Convergence | 10.6.2 | | mutlak koşullu yakınsaklık
Absolute: Σ |a_{n}| yakınsak (o zaman Σ a_{n} de yakınsak)
Conditional: Σ a_{n} yakınsak, Σ |a_{n}| ıraksak
* Taylor and Maclaurin | 10.8.6 | |
Taylor serisi: Σ_{n = 0}^{∞} {f^{(n)}(a)//n!}(x − a)^{n}
Maclaurin: a = 0
R_{n}(x) → 0 ise seri f(x)'e eşittir.
|R_{n}(x)| ≤ M · {|x − a|^{n + 1}//(n + 1)!}  (|f^{(n + 1)}| ≤ M)
* Common Maclaurin Series | 10.8.4 | | e üzeri x sin cos seri
e^{x} = 1 + x + {x^{2}//2!} + {x^{3}//3!} + …
sin x = x − {x^{3}//3!} + {x^{5}//5!} − …
cos x = 1 − {x^{2}//2!} + {x^{4}//4!} − …
{1//1 − x} = 1 + x + x^{2} + …  (|x| < 1)
ln (1 + x) = x − {x^{2}//2} + {x^{3}//3} − …  (−1 < x ≤ 1)
arctan x = x − {x^{3}//3} + {x^{5}//5} − …  (|x| ≤ 1)
* Arithmetic and Geometric Sequences | 10.1.3 | | aritmetik geometrik dizi
Arithmetic: a_{n} = a_{1} + (n − 1)d
Geometric: a_{n} = a_{1} r^{n − 1}
* Limits of Sequences (Dizi Limitleri) | 10.1.4 | | özel limit
lim ^{n}√{n} = 1,  lim x^{1/n} = 1  (x > 0)
lim x^{n} = 0  (|x| < 1)
lim (1 + {x//n})^{n} = e^{x}
lim {x^{n}//n!} = 0
* Monotonic Sequence Theorem | 10.1.5 | | bounded sınırlı monoton
+ Dizi sınırlı
+ Dizi monoton (hep artan ya da hep azalan)
> Dizi yakınsaktır.
* Power Series (Kuvvet Serisi) | 10.7.2 | | radius interval yakınsaklık yarıçapı
Σ c_{n}(x − a)^{n}
lim |{c_{n + 1}//c_{n}}| = L ise R = {1//L}  (L = 0: R = ∞,  L = ∞: R = 0)
|x − a| < R: mutlak yakınsak,  |x − a| > R: ıraksak
! Uç noktalar x = a ± R ayrıca denenir.
* Binomial Series | 10.10.1 | | binom
(1 + x)^{m} = 1 + mx + {m(m − 1)//2!}x^{2} + {m(m − 1)(m − 2)//3!}x^{3} + …  (|x| < 1)
* Euler's Identity | 10.10.4 | | karmaşık
e^{iθ} = cos θ + i sin θ
* Partial Sums (Kısmi Toplam) | 10.2.4 | | sonlu geometrik aritmetik toplam
Arithmetic: S_{n} = {n(a_{1} + a_{n})//2}
Geometric: S_{n} = {a_{1}(1 − r^{n})//1 − r}  (r ≠ 1)
Σ a_{n} = lim S_{n}
* Telescoping Series | 10.2.8 | | teleskopik
Σ_{n = 1}^{∞} (b_{n} − b_{n + 1}) = b_{1} − lim b_{n}  (limit varsa)
* Integral Test Remainder | 10.3.4 | | kalan hata
Integral Test şartlarında, R_{n} = S − S_{n}:
∫_{n + 1}^{∞} f dx ≤ R_{n} ≤ ∫_{n}^{∞} f dx
* Term-by-Term Calculus | 10.7.5 | | seri türev integral
f(x) = Σ c_{n}(x − a)^{n},  |x − a| < R ise
f′(x) = Σ n c_{n}(x − a)^{n − 1}
∫ f dx = Σ c_{n} {(x − a)^{n + 1}//n + 1} + C
## Parametric and Polar
* Parametric Curves (Parametrik) | 11.2.1 | | eğim uzunluk
{dy//dx} = {dy/dt//dx/dt}  (dx/dt ≠ 0)
{d^{2}y//dx^{2}} = {dy′/dt//dx/dt},  y′ = dy/dx
L = ∫_{a}^{b} √{(dx/dt)^{2} + (dy/dt)^{2}} dt
* Polar Coordinates (Kutupsal) | 11.3.3 | | r theta
x = r cos θ,  y = r sin θ
r^{2} = x^{2} + y^{2},  tan θ = {y//x}
* Polar Area and Length | 11.5.1 | | kutupsal alan
A = ∫_{α}^{β} {1//2} r^{2} dθ
L = ∫_{α}^{β} √{r^{2} + (dr/dθ)^{2}} dθ
* Conic Sections (Konikler) | 11.6.1 | | elips hiperbol parabol
Parabola: x^{2} = 4py, focus (0, p)
Ellipse: {x^{2}//a^{2}} + {y^{2}//b^{2}} = 1,  c^{2} = a^{2} − b^{2}  (a > b)
Hyperbola: {x^{2}//a^{2}} − {y^{2}//b^{2}} = 1,  c^{2} = a^{2} + b^{2}
Eccentricity: e = {c//a}  (ellipse, hyperbola),  parabola: e = 1
* Circle and Ellipse, Parametric | 11.1.4 | | çember elips parametrik
Çember: x = h + r cos t,  y = k + r sin t
Elips: x = a cos t,  y = b sin t
0 ≤ t ≤ 2π
* Polar Symmetry (Kutupsal Simetri) | 11.4.6 | | simetri testi
(r, θ) grafikteyken şu nokta da grafikteyse:
x ekseni: (r, −θ)
y ekseni: (r, π − θ)
Orijin: (−r, θ)
* Polar Curves (Kutupsal Eğriler) | 11.4.8 | | cardioid rose lemniscate limaçon gül
Circle: r = a,  r = a cos θ,  r = a sin θ
Cardioid: r = a(1 ± cos θ),  r = a(1 ± sin θ)
Rose: r = a cos nθ,  n tek: n yaprak,  n çift: 2n yaprak  (n ≥ 2)
Lemniscate: r^{2} = a^{2} cos 2θ
* Slope of a Polar Curve | 11.4.11 | | eğim teğet
{dy//dx} = {r′ sin θ + r cos θ//r′ cos θ − r sin θ},  r′ = dr/dθ
* Conics in Polar Form | 11.7.6 | | directrix eccentricity
r = {ke//1 + e cos θ}  (odak orijinde, doğrultman x = k, k > 0)
e < 1: ellipse,  e = 1: parabola,  e > 1: hyperbola
* Parametric Tangents and Area | 11.2.2 | | yatay düşey teğet alan
Horizontal: dy/dt = 0, dx/dt ≠ 0
Vertical: dx/dt = 0, dy/dt ≠ 0
A = ∫_{a}^{b} y(t) x′(t) dt  (y ≥ 0, x artan)
* Parametric Surface of Revolution | 11.2.7 | | dönel yüzey
x ekseni: S = ∫_{a}^{b} 2πy √{(x′)^{2} + (y′)^{2}} dt  (y ≥ 0)
y ekseni: S = ∫_{a}^{b} 2πx √{(x′)^{2} + (y′)^{2}} dt  (x ≥ 0)
* Area Between Polar Curves | 11.5.5 | | iki kutupsal eğri
A = ∫_{α}^{β} {1//2}(r_{2}^{2} − r_{1}^{2}) dθ  (0 ≤ r_{1} ≤ r_{2})
* Hyperbola Asymptotes, Shifted Conics | 11.6.7 | | asimptot öteleme
{x^{2}//a^{2}} − {y^{2}//b^{2}} = 1: y = ±{b//a}x
Merkez (h, k): x yerine x − h, y yerine y − k
## Vectors and Space
* Dot Product (Skaler Çarpım) | 12.3.1 | | nokta çarpım izdüşüm
u · v = u_{1}v_{1} + u_{2}v_{2} + u_{3}v_{3} = |u||v| cos θ
u ⊥ v ise u · v = 0
proj_{v} u = {u · v//|v|^{2}} v
* Cross Product (Vektörel Çarpım) | 12.4.1 | |
|u × v| = |u||v| sin θ = paralelkenarın alanı
u × v, hem u'ya hem v'ye diktir.
|(u × v) · w| = paralelyüzün hacmi
* Lines and Planes | 12.5.3 | | düzlem doğru uzaklık
Doğru: x = x_{0} + at, y = y_{0} + bt, z = z_{0} + ct
Düzlem: A(x − x_{0}) + B(y − y_{0}) + C(z − z_{0}) = 0
Noktanın Ax + By + Cz = D düzlemine uzaklığı: {|Ax_{0} + By_{0} + Cz_{0} − D|//√{A^{2} + B^{2} + C^{2}}}
* Curvature (Eğrilik) | 13.4.1 | | teğet normal
T = {v//|v|},  κ = {|v × a|//|v|^{3}}
Eğrilik yarıçapı = {1//κ}
Yay uzunluğu: L = ∫_{a}^{b} |v| dt
* Distance and Sphere (Uzaklık ve Küre) | 12.1.2 | | uzay
d = √{(x_{2} − x_{1})^{2} + (y_{2} − y_{1})^{2} + (z_{2} − z_{1})^{2}}
Küre: (x − a)^{2} + (y − b)^{2} + (z − c)^{2} = r^{2}
* Vectors (Vektörler) | 12.2.3 | | unit vector birim uzunluk
|v| = √{v_{1}^{2} + v_{2}^{2} + v_{3}^{2}}
v yönündeki birim vektör = {v//|v|}  (v ≠ 0)
* Quadric Surfaces | 12.6.2 | | ellipsoid paraboloid hyperboloid koni
Ellipsoid: {x^{2}//a^{2}} + {y^{2}//b^{2}} + {z^{2}//c^{2}} = 1
Elliptical paraboloid: {z//c} = {x^{2}//a^{2}} + {y^{2}//b^{2}}
Elliptical cone: {z^{2}//c^{2}} = {x^{2}//a^{2}} + {y^{2}//b^{2}}
Hyperboloid, one sheet: {x^{2}//a^{2}} + {y^{2}//b^{2}} − {z^{2}//c^{2}} = 1
Hyperboloid, two sheets: {z^{2}//c^{2}} − {x^{2}//a^{2}} − {y^{2}//b^{2}} = 1
Hyperbolic paraboloid: {z//c} = {y^{2}//b^{2}} − {x^{2}//a^{2}}
* Velocity and Acceleration (Hız ve İvme) | 13.1.2 | | speed
v = r′(t),  a = v′(t) = r″(t)
Speed = |v|
* Projectile Motion (Atış Hareketi) | 13.2.3 | | menzil range height
x = (v_{0} cos α)t,  y = (v_{0} sin α)t − {1//2}gt^{2}
En büyük yükseklik = {(v_{0} sin α)^{2}//2g}
Uçuş süresi = {2v_{0} sin α//g}
Menzil = {v_{0}^{2} sin 2α//g}
(yerden atış, hava direnci yok)
* TNB Frame and Torsion | 13.5.4 | | binormal burulma ivme bileşenleri
N = {dT/dt//|dT/dt|},  B = T × N
a = a_{T}T + a_{N}N
a_{T} = {d//dt}|v|,  a_{N} = κ|v|^{2} = √{|a|^{2} − a_{T}^{2}}
Torsion: τ = {(v × a) · a′//|v × a|^{2}}
* Motion in Polar Coordinates | 13.6.1 | | kepler
v = r′u_{r} + rθ′u_{θ}
a = (r″ − r(θ′)^{2})u_{r} + (rθ″ + 2r′θ′)u_{θ}
* Cross Product as a Determinant | 12.4.2 | | bileşen
u × v = (u_{2}v_{3} − u_{3}v_{2}, u_{3}v_{1} − u_{1}v_{3}, u_{1}v_{2} − u_{2}v_{1})
v × u = −(u × v)
* Work and Torque (İş ve Tork) | 12.4.3 | | kuvvet moment
Work = F · D
|Torque| = |r × F| = |r||F| sin θ
* Point to Line, Angle Between Planes | 12.5.5 | | uzaklık düzlemler arası açı
S'nin, P'den geçen v yönlü doğruya uzaklığı: d = {|PS × v|//|v|}
Düzlemler arası açı: cos θ = {|n_{1} · n_{2}|//|n_{1}||n_{2}|}
* Vector Differentiation Rules | 13.1.3 | | türev kuralları
(u · v)′ = u′ · v + u · v′
(u × v)′ = u′ × v + u × v′
|r| sabitse r · r′ = 0
* Kepler's Laws | 13.6.2 | | gezegen
+ Yörünge elipstir, Güneş odaktadır.
+ Eşit sürede eşit alan taranır.
+ {T^{2}//a^{3}} = {4π^{2}//GM}
## Partial Derivatives
* Chain Rule (Çok Değişkenli) | 14.4.1 | | kısmi türev
{dw//dt} = f_{x} {dx//dt} + f_{y} {dy//dt}
* Gradient and Directional Derivative | 14.5.2 | | yönlü türev gradyan
∇f = (f_{x}, f_{y})
D_{u} f = ∇f · u  (|u| = 1)
En hızlı artış ∇f yönünde, büyüklüğü |∇f|
* Tangent Plane (Teğet Düzlem) | 14.6.1 | |
z = f(x_{0}, y_{0}) + f_{x}(x − x_{0}) + f_{y}(y − y_{0})
(türevler (x_{0}, y_{0}) noktasında)
* Second Derivative Test (İki Değişken) | 14.7.2 | | eyer noktası saddle
f_{x} = f_{y} = 0,  D = f_{xx}f_{yy} − f_{xy}^{2}
D > 0, f_{xx} > 0: yerel minimum
D > 0, f_{xx} < 0: yerel maksimum
D < 0: saddle point (eyer noktası)
D = 0: test sonuç vermez
* Lagrange Multipliers | 14.8.2 | | koşullu
∇f = λ∇g,  g = 0  (∇g ≠ 0)
* Two-Path Test (İki Yol Testi) | 14.2.2 | | limit iki değişken
> (x_{0}, y_{0})'a giden iki yolda limitler farklıysa limit yoktur.
! İki yolda aynı çıkması limitin var olduğunu göstermez.
* Mixed Partials (Karışık Türevler) | 14.3.3 | | clairaut kısmi türev
f_{x}: y sabit tutulur,  f_{y}: x sabit tutulur
f_{xy} ve f_{yx} sürekliyse f_{xy} = f_{yx}
* Taylor, Two Variables | 14.9.1 | | ikinci derece yaklaşım
Orijinde: f(x, y) ≈ f + xf_{x} + yf_{y} + {1//2}(x^{2}f_{xx} + 2xyf_{xy} + y^{2}f_{yy})
(türevler (0, 0) noktasında)
* Partial Derivative (Kısmi Türevin Tanımı) | 14.3.1 | | limit
f_{x}(x_{0}, y_{0}) = lim_{h → 0} {f(x_{0} + h, y_{0}) − f(x_{0}, y_{0})//h}
* Chain Rule, Two Parameters | 14.4.2 | | zincir r s
w = f(x, y), x ve y; r ve s'ye bağlı:
w_{r} = f_{x}x_{r} + f_{y}y_{r}
w_{s} = f_{x}x_{s} + f_{y}y_{s}
* Implicit Partial Derivatives | 14.4.3 | | kapalı türev z
F(x, y, z) = 0 ise  (F_{z} ≠ 0)
z_{x} = −{F_{x}//F_{z}},  z_{y} = −{F_{y}//F_{z}}
* Gradient and Level Curves | 14.5.3 | | seviye eğrisi normal
∇f, seviye eğrisine (yüzeyine) diktir.  (∇f ≠ 0)
* Total Differential | 14.6.3 | | linearization diferansiyel
L(x, y) = f + f_{x}(x − x_{0}) + f_{y}(y − y_{0})
df = f_{x} dx + f_{y} dy
* Absolute Extrema on a Region | 14.7.3 | | mutlak kapalı sınırlı bölge
Kapalı ve sınırlı bölgede f sürekli:
+ İçerideki kritik noktalarda f'yi hesapla.
+ Sınırdaki en büyük ve en küçük değerleri bul.
> En büyüğü ve en küçüğü mutlak uç değerlerdir.
* Two Constraints | 14.8.3 | | lagrange iki koşul
∇f = λ∇g_{1} + μ∇g_{2},  g_{1} = 0,  g_{2} = 0
## Multiple Integrals
* Fubini's Theorem | 15.1.2 | | iki katlı integral
+ f, R: a ≤ x ≤ b, c ≤ y ≤ d bölgesinde sürekli
> ∬_{R} f dA = ∫_{a}^{b}∫_{c}^{d} f dy dx = ∫_{c}^{d}∫_{a}^{b} f dx dy
* Polar, Cylindrical, Spherical | 15.7.2 | | küresel silindirik
Polar: dA = r dr dθ
Cylindrical: dV = r dz dr dθ
Spherical: dV = ρ^{2} sin φ dρ dφ dθ
x = ρ sin φ cos θ,  y = ρ sin φ sin θ,  z = ρ cos φ
* Jacobian | 15.8.1 | | değişken değiştirme
J = {∂(x, y)//∂(u, v)} = x_{u}y_{v} − x_{v}y_{u}
∬_{R} f(x, y) dx dy = ∬_{G} f(x(u, v), y(u, v)) |J| du dv
* Double Integrals over Regions | 15.2.2 | | sınır sıra değiştirme
Düşey kesit: ∫_{a}^{b}∫_{g_{1}(x)}^{g_{2}(x)} f dy dx
Yatay kesit: ∫_{c}^{d}∫_{h_{1}(y)}^{h_{2}(y)} f dx dy
! Dıştaki integralin sınırları sabit sayıdır.
* Area, Volume, Average | 15.3.2 | | alan hacim ortalama değer
Alan = ∬_{R} dA,  Hacim = ∭_{D} dV
av(f) = {1//R'nin alanı} ∬_{R} f dA
* Mass and Center of Mass (Kütle Merkezi) | 15.6.1 | | moment atalet
M = ∬_{R} δ dA  (δ: yoğunluk)
x̄ = {1//M} ∬_{R} xδ dA,  ȳ = {1//M} ∬_{R} yδ dA
I_{x} = ∬_{R} y^{2}δ dA,  I_{y} = ∬_{R} x^{2}δ dA
* Joint Probability Density | 15.6.3 | | beklenen değer olasılık
f ≥ 0,  bütün düzlemde ∬ f dA = 1
μ_{X} = ∬ x f dA,  μ_{Y} = ∬ y f dA
## Vector Calculus
* Line Integrals (Çizgisel İntegral) | 16.1.1 | | iş work
∫_{C} f ds = ∫_{a}^{b} f(r(t)) |r′(t)| dt
∫_{C} F · dr = ∫_{a}^{b} F(r(t)) · r′(t) dt
F = ∇f ise ∫_{C} F · dr = f(B) − f(A)
* Green's Theorem | 16.4.2 | |
+ C, R'yi çevreleyen basit kapalı, parçalı düzgün eğri; saat yönünün tersine
+ M ve N'nin kısmi türevleri R'yi içeren açık bölgede sürekli
> ∮_{C} M dx + N dy = ∬_{R} (N_{x} − M_{y}) dA
* Curl and Divergence | 16.7.1 | | rotasyonel diverjans
F = (M, N, P)
curl F = ∇ × F = (P_{y} − N_{z}, M_{z} − P_{x}, N_{x} − M_{y})
div F = ∇ · F = M_{x} + N_{y} + P_{z}
* Stokes' Theorem | 16.7.2 | |
+ S yönlü, parçalı düzgün yüzey; sınırı C, n'ye göre pozitif yönlü
+ F'nin bileşenlerinin kısmi türevleri sürekli
> ∮_{C} F · dr = ∬_{S} (∇ × F) · n dσ
* Divergence Theorem | 16.8.2 | | gauss
+ S, D cismini çevreleyen kapalı yüzey; n dışa dönük
+ F'nin bileşenlerinin kısmi türevleri sürekli
> ∬_{S} F · n dσ = ∭_{D} ∇ · F dV
* Circulation and Flux (Dolaşım ve Akı) | 16.2.3 | | sirkülasyon
F = (M, N), C kapalı ve saat yönünün tersine
Circulation = ∮_{C} M dx + N dy
Flux = ∮_{C} M dy − N dx
* Conservative Field (Korunumlu Alan) | 16.3.1 | | potential potansiyel path independence
F = ∇f ise F korunumludur, integral yoldan bağımsızdır.
Kapalı eğride ∮_{C} F · dr = 0
Basit bağlantılı bölgede test: curl F = 0
İki boyutta: N_{x} = M_{y}
* Surface Area (Yüzey Alanı) | 16.5.2 | | parametrik yüzey
A = ∬_{R} |r_{u} × r_{v}| du dv
z = f(x, y): A = ∬_{R} √{f_{x}^{2} + f_{y}^{2} + 1} dx dy
* Surface Integrals and Flux | 16.6.2 | | yüzey integrali akı
∬_{S} G dσ = ∬_{R} G(r(u, v)) |r_{u} × r_{v}| du dv
Flux = ∬_{S} F · n dσ = ∬_{R} F · (r_{u} × r_{v}) du dv
(n, r_{u} × r_{v} yönünde)
* Mass of a Wire | 16.1.2 | | tel kütle moment eğri
M = ∫_{C} δ ds
x̄ = {1//M} ∫_{C} xδ ds
* Exact Differential Form | 16.3.3 | | tam diferansiyel potansiyel
M dx + N dy + P dz tamdır ancak ve ancak  (basit bağlantılı bölgede)
P_{y} = N_{z},  M_{z} = P_{x},  N_{x} = M_{y}
* Green's Theorem, Flux Form | 16.4.1 | | akı diverjans
∮_{C} M dy − N dx = ∬_{R} (M_{x} + N_{y}) dA
Alan = {1//2} ∮_{C} x dy − y dx
* Implicit Surface Area | 16.5.3 | | kapalı yüzey
F(x, y, z) = c: A = ∬_{R} {|∇F|//|∇F · p|} dA
(p: R'nin düzlemine dik birim vektör)
* Curl and Divergence Identities | 16.7.3 | | curl grad
curl (∇f) = 0
div (curl F) = 0
(ikinci türevler sürekli)
`
};

// Dersin kitabı: ders no'nun ilk sayısı → data/kitaplar.js kitap id'si (calc: calculus-<n>)
window.KK_KART_KITAP = {
  tyt: ["sayilar", "temel-kavramlar", "bolme-bolunebilme", "ebob-ekok", "uslu-sayilar", "koklu-sayilar", "birinci-derece", "basit-esitsizlikler", "mutlak-deger", "carpanlara-ayirma", "oran-oranti", "problemler", "mantik", "kumeler"],
  ayt: ["fonksiyonlar", "polinomlar", "ikinci-derece", "parabol", "esitsizlikler", "trigonometri", "logaritma", "diziler", "sayma-olasilik"]
};
// Küçük çizimler (viewBox 0 0 160 116): sınıfsız çizgi yazı renginde; k = kesikli, m = vurgu, d = dolu nokta
window.KK_KART_CIZIM = {
  dik: '<path d="M25 95H130V20Z"/><path d="M120 95V85H130"/><text x="74" y="111">a</text><text x="137" y="62">b</text><text x="66" y="52">c</text>',
  ozel: '<path d="M8 92H86V47Z"/><path d="M78 92V84H86"/><path class="m" d="M86 92V47"/><text x="90" y="74">a</text><text x="34" y="107">a√3</text><text x="32" y="62">2a</text><text class="s" x="24" y="90">30°</text><path d="M108 92H152V48Z"/><path d="M144 92V84H152"/><text x="126" y="107">a</text><text x="110" y="66">a√2</text>',
  oklid: '<path d="M10 92H150L60.5 25.5Z"/><path class="m" d="M60.5 25.5V92"/><path d="M60.5 84H68.5V92"/><path d="M54 30.5L59 37.5L66 31"/><text x="65" y="64">h</text><text x="30" y="106">p</text><text x="100" y="106">k</text><text x="24" y="56">c</text><text x="110" y="54">b</text><text x="42" y="20">A</text><text x="0" y="106">B</text><text x="150" y="106">C</text>',
  ucgen: '<path d="M15 92H145L55 18Z"/><path class="k" d="M55 18V92"/><path d="M55 84H63V92"/><text x="60" y="62">h</text><text x="78" y="108">a</text><text x="24" y="54">c</text><text x="104" y="50">b</text><text x="144" y="106">C</text>',
  aciortay: '<path d="M15 92H145L55 18Z"/><path class="m" d="M55 18L68.4 92"/><path d="M48 25.5Q53 32 57 31"/><path d="M57 31Q61 31 64 25.5"/><text x="50" y="13">A</text><text x="4" y="104">B</text><text x="64" y="107">D</text><text x="146" y="104">C</text>',
  yamuk: '<path d="M15 95H145L115 25H50Z"/><path class="k" d="M50 25V95"/><path d="M50 87H58V95"/><text x="78" y="19">c</text><text x="78" y="111">a</text><text x="56" y="66">h</text>',
  dilim: '<circle cx="80" cy="58" r="46"/><path class="m" d="M80 58H126A46 46 0 0 0 103 18.2Z"/><path d="M92 58A12 12 0 0 0 86 47.6"/><text x="94" y="49">α</text><text x="98" y="72">r</text>',
  cevreaci: '<circle cx="80" cy="58" r="46"/><path d="M80 12L47.5 90.5M80 12L112.5 90.5"/><path class="m" d="M80 58L47.5 90.5M80 58L112.5 90.5"/><circle class="d" cx="80" cy="58" r="2.5"/><text x="75" y="36">α</text><text x="72" y="78">2α</text>',
  koni: '<path d="M80 10L38 90M80 10L122 90"/><path d="M38 90A42 11 0 0 0 122 90"/><path class="k" d="M38 90A42 11 0 0 1 122 90"/><path class="m" d="M80 10V90H122"/><text x="68" y="60">h</text><text x="96" y="87">r</text><text x="108" y="50">l</text>',
  silindir: '<ellipse cx="80" cy="20" rx="40" ry="11"/><path d="M40 20V94M120 20V94M40 94A40 11 0 0 0 120 94"/><path class="k" d="M40 94A40 11 0 0 1 120 94"/><path class="m" d="M80 20H120"/><text x="96" y="17">r</text><text x="126" y="62">h</text>',
  kure: '<circle cx="80" cy="58" r="46"/><path d="M34 58A46 13 0 0 0 126 58"/><path class="k" d="M34 58A46 13 0 0 1 126 58"/><path class="m" d="M80 58H126"/><text x="99" y="71">r</text>',
  prizma: '<path d="M20 40H105V98H20ZM20 40L50 15H135L105 40M135 15V73L105 98"/><path class="k" d="M20 98L50 73V15M50 73H135"/><path class="m" d="M20 98L135 15"/><text x="58" y="112">a</text><text x="124" y="95">b</text><text x="8" y="72">c</text>',
  piramit: '<path d="M20 92H100L140 68L80 10ZM80 10L100 92"/><path class="k" d="M20 92L60 68H140M60 68L80 10"/><path class="m" d="M80 10V80"/><text x="70" y="58">h</text><text x="56" y="107">a</text>',
  ivt: '<path d="M14 6V100H154"/><path class="m" d="M32 88C60 86 70 74 84 56S116 18 140 16"/><path class="k" d="M14 52H86V100M32 88V100M140 16V100"/><circle class="d" cx="86.500" cy="52" r="3"/><text x="2" y="56">N</text><text x="29" y="113">a</text><text x="83" y="113">c</text><text x="137" y="113">b</text>',
  rolle: '<path d="M14 6V100H154"/><path class="m" d="M32 76Q85 -20 138 76"/><path class="k" d="M32 76H138M32 76V100M138 76V100M85 28V100"/><path d="M52 28H118"/><circle class="d" cx="85" cy="28" r="3"/><text x="29" y="113">a</text><text x="82" y="113">c</text><text x="135" y="113">b</text>',
  mvt: '<path d="M14 6V100H154"/><path class="m" d="M32 88Q60 10 140 24"/><path d="M32 88L140 24M38 53.700L112 9.900"/><path class="k" d="M32 88V100M140 24V100M73 33V100"/><circle class="d" cx="73" cy="33" r="3"/><text x="29" y="113">a</text><text x="70" y="113">c</text><text x="137" y="113">b</text>'
};
