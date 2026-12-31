// Kuzey Kampüs – 📘 Sayma ve Olasılık kitabının Hızlı Test soruları. Üretildi: proje deposu kitaplar/turkce/hizli-test/birlestir-ek.py (burada elle düzenlenmez).
// yks-polinomlar.js ile aynı düzen; window.KK_YKS'ye ekler. Her soruda ders = kitaptaki ders no.
// sonra: konu listede bu konudan sonra durur ("@tyt" = son TYT konusundan sonra); yoksa sona eklenir.
(function () {
  var Y = window.KK_YKS = window.KK_YKS || { konular: [], sorular: {}, dogruYanlis: [] };
  Y.sorular = Y.sorular || {}; Y.dogruYanlis = Y.dogruYanlis || [];
  var konular = [
  {
    "id": "yks-say-1",
    "ad": "Saymanın Temel İlkesi",
    "ust": "📘 Sayma ve Olasılık · 9.1",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/sayma-olasilik/9.1",
    "baslik": "Sayma ve Olasılık"
  },
  {
    "id": "yks-say-2",
    "ad": "Permütasyon ve Sıralama",
    "ust": "📘 Sayma ve Olasılık · 9.2",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/sayma-olasilik/9.2"
  },
  {
    "id": "yks-say-3",
    "ad": "Kombinasyon",
    "ust": "📘 Sayma ve Olasılık · 9.3",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/sayma-olasilik/9.3"
  },
  {
    "id": "yks-say-4",
    "ad": "Binom Açılımı",
    "ust": "📘 Sayma ve Olasılık · 9.4",
    "sinav": "AYT",
    "sinif": 10,
    "kitap": "ayt/sayma-olasilik/9.4"
  },
  {
    "id": "yks-say-5",
    "ad": "Olasılık",
    "ust": "📘 Sayma ve Olasılık · 9.5",
    "sinav": "AYT",
    "sinif": 11,
    "kitap": "ayt/sayma-olasilik/9.5"
  }
];
  var sorular = {
  "yks-say-1": [
    {
      "ders": "9.1.1",
      "s": "3 pantolon ve 5 tişörtten bir pantolon ve bir tişört kaç farklı şekilde giyilir?",
      "c": [
        "15",
        "8",
        "35"
      ],
      "a": "Her pantolon için 5 tişört: 3 · 5."
    },
    {
      "ders": "9.1.1",
      "s": "6 ayakkabı ve 7 terlikten ayağına giyecek bir şey seçecek kişinin kaç seçeneği vardır?",
      "c": [
        "13",
        "42",
        "7"
      ],
      "a": "Ya ayakkabı ya terlik giyilir: toplanır."
    },
    {
      "ders": "9.1.1",
      "s": "\"Ve\" ile bağlanan seçimlerde seçenek sayılarına ne yapılır?",
      "c": [
        "Çarpılır",
        "Toplanır",
        "Çıkarılır"
      ],
      "a": "Birlikte yapılan seçimler çarpılır."
    },
    {
      "ders": "9.1.1",
      "s": "\"Ya bu ya o\" seçimlerinde seçenek sayılarına ne yapılır?",
      "c": [
        "Toplanır",
        "Çarpılır",
        "Bölünür"
      ],
      "a": "Aynı anda olmayan durumlar toplanır."
    },
    {
      "ders": "9.1.1",
      "s": "2 çorba, 4 yemek ve 3 tatlıdan birer tane seçilerek kaç farklı menü yapılır?",
      "c": [
        "24",
        "9",
        "12"
      ],
      "a": "2 · 4 · 3 = 24."
    },
    {
      "ders": "9.1.1",
      "s": "4 roman ve 3 hikâye kitabından 1 roman ve 1 hikâye kaç farklı şekilde alınır?",
      "c": [
        "12",
        "7",
        "34"
      ],
      "a": "4 · 3 = 12."
    },
    { "ders": "9.1.1", "s": "4 pantolon var. Üste 2 gömlek veya 3 tişörtten yalnız biri giyilecek. Kombin sayısını hangi işlem verir?", "c": ["4 · (2 + 3)", "4 · 2 · 3", "4 + 2 + 3"], "a": "Üst için \"veya\" toplanır, pantolon ile üst \"ve\" olduğundan çarpılır." },
    {
      "ders": "9.1.1",
      "s": "4 roman, 3 hikâye ve 6 şiir kitabından farklı türde iki kitap alınacak. Soru kaç duruma ayrılır?",
      "c": [
        "3",
        "2",
        "6"
      ],
      "a": "Roman–hikâye, roman–şiir, hikâye–şiir."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan B'ye 4, B'den C'ye 3 yol var. A'dan B'ye uğrayarak C'ye kaç yoldan gidilir?",
      "c": [
        "12",
        "7",
        "43"
      ],
      "a": "4 · 3 = 12."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan C'ye B üzerinden 12, direkt 2 yol var. A'dan C'ye toplam kaç yol vardır?",
      "c": [
        "14",
        "24",
        "10"
      ],
      "a": "Ya B üzerinden ya direkt: toplanır."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan B'ye 5 yol var. Gidip aynı yolu kullanmadan kaç farklı şekilde dönülür?",
      "c": [
        "20",
        "25",
        "10"
      ],
      "a": "Gidiş 5, dönüş 4 seçenek: 5 · 4."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan B'ye 5 yol var. Gidiş–dönüş, yol serbestken kaç farklı şekilde yapılır?",
      "c": [
        "25",
        "20",
        "10"
      ],
      "a": "Dönüşte de 5 seçenek vardır."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan B'ye 2, B'den C'ye 3, C'den D'ye 2 yol var. A'dan D'ye bu sırayla kaç yoldan gidilir?",
      "c": [
        "12",
        "7",
        "10"
      ],
      "a": "2 · 3 · 2 = 12."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan C'ye 12 farklı yol var. Dönüşte aynı yol da kullanılabilirse gidiş–dönüş kaç farklı şekilde yapılır?",
      "c": [
        "144",
        "24",
        "132"
      ],
      "a": "12 · 12; yol koşulu yok."
    },
    {
      "ders": "9.1.2",
      "s": "A'dan D'ye giden iki ayrı güzergâhta 4 ve 6 yol var. A'dan D'ye kaç yol vardır?",
      "c": [
        "10",
        "24",
        "2"
      ],
      "a": "Güzergâhlar toplanır."
    },
    {
      "ders": "9.1.2",
      "s": "B'den C'ye 3 yol var. Gidişte kullanılan yol dönüşte kapalıysa C'den B'ye kaç seçenek kalır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "3 − 1 = 2."
    },
    {
      "ders": "9.1.3",
      "s": "Numaralı 4 mektup 3 posta kutusuna kaç farklı şekilde atılır? (Bir kutuya birden çok mektup girebilir.)",
      "c": [
        "3<sup>4</sup>",
        "4<sup>3</sup>",
        "12"
      ],
      "a": "Her mektup için 3 kutu seçeneği: 3 · 3 · 3 · 3."
    },
    {
      "ders": "9.1.3",
      "s": "Mektup–kutu sorusunda seçeneği olan hangisidir?",
      "c": [
        "Mektup",
        "Kutu",
        "İkisi de"
      ],
      "a": "Her mektup mutlaka bir kutuya gider."
    },
    {
      "ders": "9.1.3",
      "s": "Numaralı 3 mektup, 5 kutuya her kutuda en çok bir mektup olacak biçimde kaç farklı şekilde atılır?",
      "c": [
        "60",
        "125",
        "15"
      ],
      "a": "5 · 4 · 3 = 60."
    },
    {
      "ders": "9.1.3",
      "s": "10 soruluk, 5 şıklı bir test boş bırakılmadan kaç farklı şekilde işaretlenir?",
      "c": [
        "5<sup>10</sup>",
        "10<sup>5</sup>",
        "50"
      ],
      "a": "Her soru için 5 şık vardır."
    },
    {
      "ders": "9.1.3",
      "s": "8 kişi evet ya da hayır oyu veriyor. Oylar kaç farklı şekilde verilebilir?",
      "c": [
        "2<sup>8</sup>",
        "8<sup>2</sup>",
        "16"
      ],
      "a": "Her kişinin 2 seçeneği var."
    },
    {
      "ders": "9.1.3",
      "s": "Bir takım 6 maç yapıyor; her maç galibiyet, beraberlik ya da mağlubiyet. Kaç farklı sonuç dizisi olur?",
      "c": [
        "3<sup>6</sup>",
        "6<sup>3</sup>",
        "18"
      ],
      "a": "Her maç için 3 sonuç."
    },
    {
      "ders": "9.1.3",
      "s": "5 şıklı testte art arda iki cevap aynı olmayacak. 2. soru için kaç seçenek vardır?",
      "c": [
        "4",
        "5",
        "3"
      ],
      "a": "İlk sorunun şıkkı çıkar."
    },
    {
      "ders": "9.1.3",
      "s": "5 kuş 5 kafese birer birer konacak; bir kafese yalnız belirli iki kuştan biri konabiliyor. Önce hangi yer doldurulur?",
      "c": [
        "Kısıtlı kafes",
        "1 numaralı kafes",
        "Fark etmez"
      ],
      "a": "Kısıtlı yer önce, serbest yerler sonra."
    },
    {
      "ders": "9.1.3",
      "s": "Altın, gümüş ve bronz madalya 4 ülkeye kaç farklı şekilde dağılır? (Bir ülke birden çok alabilir.)",
      "c": [
        "4<sup>3</sup>",
        "3<sup>4</sup>",
        "24"
      ],
      "a": "Her madalya için 4 ülke."
    },
    {
      "ders": "9.1.4",
      "s": "5 kişi yan yana 5 sandalyeye kaç farklı şekilde oturur?",
      "c": [
        "5!",
        "5<sup>5</sup>",
        "25"
      ],
      "a": "5 · 4 · 3 · 2 · 1 = 5!"
    },
    {
      "ders": "9.1.4",
      "s": "10 kişiden 3'ü yan yana 3 sandalyeye oturacak. Hangi çarpım yazılır?",
      "c": [
        "10 · 9 · 8",
        "10 · 10 · 10",
        "3 · 2 · 1"
      ],
      "a": "Her yerde seçenek bir azalır."
    },
    {
      "ders": "9.1.4",
      "s": "10 kişiden bir başkan ve bir sözcü seçilecek. Kaç farklı seçim yapılır?",
      "c": [
        "90",
        "100",
        "45"
      ],
      "a": "10 · 9 = 90; görevler farklı."
    },
    {
      "ders": "9.1.4",
      "s": "12 koşucuda ilk üç derece için hangi çarpım yazılır?",
      "c": [
        "12 · 11 · 10",
        "12 · 3",
        "12<sup>3</sup>"
      ],
      "a": "Bir koşucu iki derece alamaz."
    },
    {
      "ders": "9.1.4",
      "s": "0! kaçtır?",
      "c": [
        "1",
        "0",
        "Tanımsız"
      ],
      "a": "0! = 1 kabul edilir."
    },
    {
      "ders": "9.1.4",
      "s": "7! aşağıdakilerden hangisine eşittir?",
      "c": [
        "7 · 6!",
        "6 · 6!",
        "7 + 6!"
      ],
      "a": "Çarpımın kalanı 6!'dir."
    },
    {
      "ders": "9.1.4",
      "s": "6 kişi sıralanıyor, Ali birinci olmayacak. 1. yer için kaç seçenek vardır?",
      "c": [
        "5",
        "6",
        "1"
      ],
      "a": "Ali dışındaki 5 kişi."
    },
    {
      "ders": "9.1.4",
      "s": "6 kişinin sıralamalarının kaçında Ali birincidir?",
      "c": [
        "5!",
        "6!",
        "6"
      ],
      "a": "Ali yerinde, kalan 5 kişi dizilir."
    },
    {
      "ders": "9.1.4",
      "s": "4 kişi 4 yere dizilecek; Ece sonda duracak. Kaç farklı dizilme olur?",
      "c": [
        "6",
        "24",
        "4"
      ],
      "a": "Ece'nin yeri belli: 3 · 2 · 1."
    },
    {
      "ders": "9.1.5",
      "s": "Üç basamaklı kaç doğal sayı vardır?",
      "c": [
        "900",
        "1000",
        "999"
      ],
      "a": "9 · 10 · 10; başa 0 gelmez."
    },
    {
      "ders": "9.1.5",
      "s": "Üç basamaklı bir sayının yüzler basamağı için kaç rakam seçeneği vardır?",
      "c": [
        "9",
        "10",
        "8"
      ],
      "a": "0 gelemez."
    },
    {
      "ders": "9.1.5",
      "s": "Rakamları farklı üç basamaklı sayılarda yüzler yazıldıktan sonra onlar için kaç seçenek vardır?",
      "c": [
        "9",
        "8",
        "10"
      ],
      "a": "Yüzlerdeki rakam gider ama 0 gelir."
    },
    {
      "ders": "9.1.5",
      "s": "1, 2, 3, 4 rakamlarıyla iki basamaklı kaç sayı yazılır? (Rakamlar tekrar edebilir.)",
      "c": [
        "16",
        "12",
        "8"
      ],
      "a": "4 · 4 = 16."
    },
    {
      "ders": "9.1.5",
      "s": "1, 2, 3, 4 rakamlarıyla rakamları farklı iki basamaklı kaç sayı yazılır?",
      "c": [
        "12",
        "16",
        "6"
      ],
      "a": "4 · 3 = 12."
    },
    {
      "ders": "9.1.5",
      "s": "Bir sayının tek olduğu hangi basamaktan anlaşılır?",
      "c": [
        "Birler",
        "Yüzler",
        "Onlar"
      ],
      "a": "Son rakama bakılır."
    },
    {
      "ders": "9.1.5",
      "s": "İki basamaklı kaç tek sayı vardır?",
      "c": [
        "45",
        "50",
        "40"
      ],
      "a": "Onlar 9, birler 5 seçenek."
    },
    {
      "ders": "9.1.5",
      "s": "Çift sayı yazarken birler basamağına hangi rakamlar gelebilir?",
      "c": [
        "0, 2, 4, 6, 8",
        "2, 4, 6, 8",
        "1, 3, 5, 7, 9"
      ],
      "a": "0 da çift rakamdır."
    },
    {
      "ders": "9.1.5",
      "s": "700'den büyük üç basamaklı sayılarda yüzler basamağı için kaç seçenek vardır?",
      "c": [
        "3",
        "2",
        "4"
      ],
      "a": "7, 8, 9."
    },
    {
      "ders": "9.1.6",
      "s": "5'e bölünen bir sayının son rakamı neler olabilir?",
      "c": [
        "0 ya da 5",
        "Yalnız 5",
        "Yalnız 0"
      ],
      "a": "İki durum ayrı sayılır."
    },
    {
      "ders": "9.1.6",
      "s": "4'e bölünebilen sayıda hangi basamaklar birlikte seçilir?",
      "c": [
        "Son iki",
        "İlk iki",
        "Yalnız son"
      ],
      "a": "Son iki basamak 4'ün katı olmalı."
    },
    { "ders": "9.1.6", "s": "\"En çok iki basamaklı\" sayma sayıları bulunurken hangi durumlar toplanır?", "c": ["Bir ve iki basamaklılar", "Yalnız iki basamaklılar", "İki ve üç basamaklılar"], "a": "En çok iki basamak demek, bir ya da iki basamak demektir." },
    {
      "ders": "9.1.6",
      "s": "Üç basamaklı palindrom sayılarda yüzler basamağı yazıldıktan sonra birler için kaç seçenek kalır?",
      "c": [
        "1",
        "9",
        "10"
      ],
      "a": "Yüzler basamağıyla aynı olmalı."
    },
    {
      "ders": "9.1.6",
      "s": "Üç basamaklı kaç palindrom sayı vardır?",
      "c": [
        "90",
        "100",
        "900"
      ],
      "a": "Yüzler 9, onlar 10, birler 1 seçenek."
    },
    {
      "ders": "9.1.6",
      "s": "72 = 2<sup>3</sup> · 3<sup>2</sup> sayısının kaç pozitif böleni vardır?",
      "c": [
        "12",
        "6",
        "5"
      ],
      "a": "(3 + 1) · (2 + 1) = 12."
    },
    {
      "ders": "9.1.6",
      "s": "Tek bölenlerde 2'nin üssü kaç olmalıdır?",
      "c": [
        "0",
        "1",
        "2"
      ],
      "a": "2 çarpanı bulunmaz."
    },
    {
      "ders": "9.1.6",
      "s": "Rakamları çarpımı 4 olan iki basamaklı kaç sayı vardır?",
      "c": [
        "3",
        "2",
        "4"
      ],
      "a": "14, 41, 22."
    },
    {
      "ders": "9.1.6",
      "s": "\"En az iki rakamı aynı\" sayıları bulmak için tüm sayılardan ne çıkarılır?",
      "c": [
        "Rakamları farklı olanlar",
        "Rakamları aynı olanlar",
        "Tek sayılar"
      ],
      "a": "Tümleyen: hepsi farklı olanlar çıkar."
    }
  ],
  "yks-say-2": [
    {
      "ders": "9.2.1",
      "s": "P(6, 2) hangi çarpımdır?",
      "c": [
        "6 · 5",
        "6 · 2",
        "6<sup>2</sup>"
      ],
      "a": "6'dan başlayıp azalan 2 çarpan."
    },
    {
      "ders": "9.2.1",
      "s": "P(5, 3) kaçtır?",
      "c": [
        "60",
        "15",
        "125"
      ],
      "a": "5 · 4 · 3 = 60."
    },
    {
      "ders": "9.2.1",
      "s": "P(n, 2) hangisidir?",
      "c": [
        "n · (n − 1)",
        "n · (n + 1)",
        "2n"
      ],
      "a": "İki boşluk vardır."
    },
    {
      "ders": "9.2.1",
      "s": "8!/6! kaçtır?",
      "c": [
        "56",
        "2",
        "48"
      ],
      "a": "8 · 7 = 56."
    },
    {
      "ders": "9.2.1",
      "s": "(n + 1)!/n! hangisidir?",
      "c": [
        "n + 1",
        "n",
        "1"
      ],
      "a": "(n + 1)! = (n + 1) · n!"
    },
    {
      "ders": "9.2.1",
      "s": "3 kişi 5 koltuğa kaç farklı şekilde oturur?",
      "c": [
        "60",
        "15",
        "10"
      ],
      "a": "Kişiler koltuk seçer: 5 · 4 · 3."
    },
    {
      "ders": "9.2.1",
      "s": "P(7, 1) kaçtır?",
      "c": [
        "7",
        "1",
        "6"
      ],
      "a": "Tek boşluk, 7 seçenek."
    },
    {
      "ders": "9.2.1",
      "s": "Numaralı 5 mektup 6 kutuya kaç farklı şekilde atılır? (Bir kutuya birden çok mektup girebilir.)",
      "c": [
        "6<sup>5</sup>",
        "P(6, 5)",
        "5<sup>6</sup>"
      ],
      "a": "Seçenek azalmaz: her mektup için 6."
    },
    {
      "ders": "9.2.2",
      "s": "Yan yana olması istenen kişiler nasıl düşünülür?",
      "c": [
        "Bir kutuya konur",
        "Uçlara konur",
        "Sayılmaz"
      ],
      "a": "Kutu tek kişi sayılır."
    },
    {
      "ders": "9.2.2",
      "s": "5 kız ve 3 erkek dizilecek, erkekler yan yana. Kutuyla birlikte kaç nesne sıralanır?",
      "c": [
        "6",
        "8",
        "5"
      ],
      "a": "5 kız + 1 kutu."
    },
    {
      "ders": "9.2.2",
      "s": "Anne, baba ve 3 çocuk dizilecek; anne ile baba yan yana. Kutunun içi kaç farklı şekilde dizilir?",
      "c": [
        "2",
        "1",
        "4"
      ],
      "a": "Anne–baba ya da baba–anne."
    },
    { "ders": "9.2.2", "s": "4 kişi yan yana dizilecek, belirli 2'si yan yana olacak. Dizilme sayısını hangi işlem verir?", "c": ["3! · 2!", "4! · 2!", "3! + 2!"], "a": "İki kişi tek kutu olur: 3 nesne 3!, kutunun içi 2! farklı şekilde dizilir." },
    {
      "ders": "9.2.2",
      "s": "Matematik, fizik ve kimya kitapları tür tür yan yana dizilecek. Kaç kutu vardır?",
      "c": [
        "3",
        "1",
        "2"
      ],
      "a": "Her tür bir kutu."
    },
    { "ders": "9.2.2", "s": "Romanlar bir arada, şiir kitapları bir arada olacak. Hangi diziliş uygundur? (R: roman, Ş: şiir)", "c": ["RRŞŞ", "RŞRŞ", "RŞŞR"], "a": "Yalnız RRŞŞ dizilişinde iki tür de kendi içinde yan yanadır." },
    {
      "ders": "9.2.2",
      "s": "3 kız ve 4 erkek; kızlar bir arada, erkekler bir arada. Kutular kaç farklı sırada olur?",
      "c": [
        "2",
        "7",
        "12"
      ],
      "a": "Kızlar solda ya da sağda."
    },
    {
      "ders": "9.2.2",
      "s": "4 kişilik blok 6 sandalyelik sıraya kaç farklı yere konur?",
      "c": [
        "3",
        "2",
        "6"
      ],
      "a": "1–4, 2–5, 3–6."
    },
    {
      "ders": "9.2.3",
      "s": "Yan yana gelmeyecek kişiler ne zaman yerleştirilir?",
      "c": [
        "En son",
        "En başta",
        "Fark etmez"
      ],
      "a": "Önce ötekiler dizilir, sonra boşluklara konur."
    },
    {
      "ders": "9.2.3",
      "s": "5 kız dizilince aralarında ve uçlarda kaç boşluk oluşur?",
      "c": [
        "6",
        "5",
        "4"
      ],
      "a": "4 ara, 2 uç."
    },
    {
      "ders": "9.2.3",
      "s": "İki erkek yan yana gelmesin diye bir boşluğa en çok kaç erkek konur?",
      "c": [
        "1",
        "2",
        "3"
      ],
      "a": "İki kişi konursa yan yana gelirler."
    },
    {
      "ders": "9.2.3",
      "s": "3 kız dizildi. Yan yana gelmeyecek 2 erkek boşluklara kaç farklı şekilde konur?",
      "c": [
        "12",
        "6",
        "8"
      ],
      "a": "4 boşluk: 4 · 3."
    },
    {
      "ders": "9.2.3",
      "s": "5 erkek dizildi, her iki erkeğin arasına bir kız gelecek. Kaç boşluk kullanılır?",
      "c": [
        "4",
        "6",
        "5"
      ],
      "a": "Yalnız aralar."
    },
    {
      "ders": "9.2.3",
      "s": "Ali ile Ece yan yana olmasın denince tüm dizilişlerden ne çıkarılır?",
      "c": [
        "Yan yana olduğu dizilişler",
        "Uçta olduğu dizilişler",
        "Ali'nin başta olduğu dizilişler"
      ],
      "a": "Tümü − yan yana olanlar."
    },
    {
      "ders": "9.2.3",
      "s": "Sesli harfler iki sessiz arasında olacaksa hangi boşluklar kullanılmaz?",
      "c": [
        "Uçtakiler",
        "Aradakiler",
        "Hiçbiri"
      ],
      "a": "Uçtaki seslinin bir yanı boş kalır."
    },
    {
      "ders": "9.2.3",
      "s": "4 erkek ve 3 kız, bir erkek bir kız dizilecek. Uçlara kim gelir?",
      "c": [
        "Erkekler",
        "Kızlar",
        "Fark etmez"
      ],
      "a": "Sayısı fazla olan uçlardadır."
    },
    {
      "ders": "9.2.4",
      "s": "Ali ile Ece uçlarda olacak. Önce nereler doldurulur?",
      "c": [
        "Uçlar",
        "Orta yerler",
        "Fark etmez"
      ],
      "a": "Kısıtlı yer önce."
    },
    {
      "ders": "9.2.4",
      "s": "Ali ve Ece uçlara kaç farklı şekilde konur?",
      "c": [
        "2",
        "1",
        "4"
      ],
      "a": "Ali solda ya da sağda."
    },
    { "ders": "9.2.4", "s": "4 kişilik sırada Ali ile Ece uçlardaki yerlerine geçti. Kalan 2 arkadaş ortaya kaç farklı şekilde dizilir?", "c": ["2", "1", "4"], "a": "Ortadaki iki yere iki kişi 2 · 1 = 2 farklı şekilde dizilir." },
    {
      "ders": "9.2.4",
      "s": "Ali, Ece ve Can'ın kendi aralarında kaç farklı sırası vardır?",
      "c": [
        "6",
        "3",
        "9"
      ],
      "a": "3 · 2 · 1."
    },
    {
      "ders": "9.2.4",
      "s": "Ece, Ali ile Can'ın arasında olacak. Bu üçünün 6 sırasından kaçı uyar?",
      "c": [
        "2",
        "1",
        "3"
      ],
      "a": "Ali–Ece–Can ve Can–Ece–Ali."
    },
    {
      "ders": "9.2.4",
      "s": "6, 4 ve 2 soldan sağa bu sırayla bulunacak. Üçünün sıralarından kaçı uyar?",
      "c": [
        "1",
        "2",
        "6"
      ],
      "a": "Yalnız 6–4–2."
    },
    {
      "ders": "9.2.4",
      "s": "3 rakam yazılı. Çevrelerinde yeni bir rakam için kaç boşluk vardır?",
      "c": [
        "4",
        "3",
        "2"
      ],
      "a": "2 ara, 2 uç."
    },
    {
      "ders": "9.2.4",
      "s": "4 kişilik ön sırada iki kişi yan yana kaç farklı yer çiftine oturur?",
      "c": [
        "3",
        "4",
        "2"
      ],
      "a": "1–2, 2–3, 3–4."
    },
    {
      "ders": "9.2.4",
      "s": "5 kişiden 2'si iki kişilik banka kaç farklı şekilde oturur?",
      "c": [
        "20",
        "10",
        "25"
      ],
      "a": "5 · 4."
    },
    {
      "ders": "9.2.5",
      "s": "KAK kelimesinin harfleriyle kaç farklı diziliş yazılır?",
      "c": [
        "3",
        "6",
        "2"
      ],
      "a": "KAK, KKA, AKK."
    },
    {
      "ders": "9.2.5",
      "s": "Özdeş nesneler varken bulunan çarpım neye bölünür?",
      "c": [
        "Özdeşlerin kendi sıralamasına",
        "Toplam nesne sayısına",
        "2'ye, her zaman"
      ],
      "a": "Fazla sayılanlar silinir."
    },
    {
      "ders": "9.2.5",
      "s": "AABB harfleri kaç farklı şekilde dizilir?",
      "c": [
        "6",
        "24",
        "12"
      ],
      "a": "24/(2 · 2) = 6."
    },
    {
      "ders": "9.2.5",
      "s": "AAAB harfleri kaç farklı şekilde dizilir?",
      "c": [
        "4",
        "24",
        "3"
      ],
      "a": "B'nin yeri için 4 seçenek."
    },
    {
      "ders": "9.2.5",
      "s": "3 özdeş harf varsa sonuç neye bölünür?",
      "c": [
        "3!",
        "3",
        "2!"
      ],
      "a": "Üç özdeşin 3! sıralaması aynı görünür."
    },
    {
      "ders": "9.2.5",
      "s": "0, 0, 1, 4 rakamlarıyla dört basamaklı sayı yazılırken başa neler gelebilir?",
      "c": [
        "1 ya da 4",
        "0, 1 ya da 4",
        "Yalnız 4"
      ],
      "a": "0 başa gelmez."
    },
    {
      "ders": "9.2.5",
      "s": "Bir para 4 kez atıldı, 1 yazı geldi. Kaç farklı sırada gelmiş olabilir?",
      "c": [
        "4",
        "1",
        "16"
      ],
      "a": "Yazının yeri 4 atıştan biri."
    },
    {
      "ders": "9.2.5",
      "s": "K ile başlayıp K ile biten KELEBEK dizilişlerinde ortaya hangi harfler dizilir?",
      "c": [
        "E, L, E, B, E",
        "K, E, L, E, B",
        "E, L, B"
      ],
      "a": "İki K uçlarda kullanıldı."
    },
    {
      "ders": "9.2.6",
      "s": "B, A'nın sağ üstündeyse A'dan B'ye en kısa yolda hangi yönlere gidilir?",
      "c": [
        "Yalnız sağa ve yukarı",
        "Her yöne",
        "Yalnız sağa"
      ],
      "a": "B sağda ve yukarıdaysa geri dönülmez."
    },
    {
      "ders": "9.2.6",
      "s": "B, A'nın 2 birim sağında, 1 birim yukarısında. Kaç en kısa yol vardır?",
      "c": [
        "3",
        "2",
        "6"
      ],
      "a": "SSY dizilişleri: 3."
    },
    {
      "ders": "9.2.6",
      "s": "B, A'nın 2 birim sağında, 2 birim yukarısında. Kaç en kısa yol vardır?",
      "c": [
        "6",
        "4",
        "24"
      ],
      "a": "SSYY dizilişleri: 6."
    },
    {
      "ders": "9.2.6",
      "s": "Bir kavşağa soldan 4, alttan 6 yol geliyor. Kavşağa kaç yazılır?",
      "c": [
        "10",
        "24",
        "2"
      ],
      "a": "Soldaki + alttaki."
    },
    {
      "ders": "9.2.6",
      "s": "Yan yana 3 bölge 4 renkle boyanacak, komşular farklı. Kaç boyama vardır?",
      "c": [
        "36",
        "64",
        "24"
      ],
      "a": "4 · 3 · 3."
    },
    {
      "ders": "9.2.6",
      "s": "Bölge boyamaya hangi bölgeden başlanır?",
      "c": [
        "En çok komşusu olandan",
        "En küçükten",
        "En soldakinden"
      ],
      "a": "Kısıt en çok ondadır."
    },
    {
      "ders": "9.2.6",
      "s": "3 katlı bina 3 renkle boyanacak, üst üste katlar farklı. Kaç boyama vardır?",
      "c": [
        "12",
        "27",
        "6"
      ],
      "a": "3 · 2 · 2."
    },
    {
      "ders": "9.2.6",
      "s": "3 × 3 tabloda her satırda ve her sütunda tam bir kare boyanacak. Kaç boyama vardır?",
      "c": [
        "6",
        "9",
        "27"
      ],
      "a": "3 · 2 · 1."
    },
    {
      "ders": "9.2.7",
      "s": "A'da 3, B'de 2 eleman var. A'dan B'ye kaç fonksiyon yazılır?",
      "c": [
        "8",
        "9",
        "6"
      ],
      "a": "Her eleman için 2 seçenek: 2 · 2 · 2."
    },
    {
      "ders": "9.2.7",
      "s": "A'dan B'ye fonksiyonda seçeneği olan hangisidir?",
      "c": [
        "A'nın elemanları",
        "B'nin elemanları",
        "İkisi de"
      ],
      "a": "A'nın her elemanı bir görüntü seçer."
    },
    {
      "ders": "9.2.7",
      "s": "B'de 5 eleman varsa A'dan B'ye kaç sabit fonksiyon vardır?",
      "c": [
        "5",
        "1",
        "25"
      ],
      "a": "Hepsi aynı elemana gider: 5 seçenek."
    },
    {
      "ders": "9.2.7",
      "s": "A'da 3, B'de 5 eleman var. Kaç birebir fonksiyon yazılır?",
      "c": [
        "60",
        "125",
        "15"
      ],
      "a": "5 · 4 · 3."
    },
    {
      "ders": "9.2.7",
      "s": "A ve B 4'er elemanlıysa birebir ve örten fonksiyon sayısı kaçtır?",
      "c": [
        "4!",
        "4<sup>4</sup>",
        "4"
      ],
      "a": "4 · 3 · 2 · 1."
    },
    { "ders": "9.2.7", "s": "A'da 2, B'de 3 eleman var. A'dan B'ye neden örten fonksiyon yazılamaz?", "c": ["B'de boşta eleman kalır", "A'da boşta eleman kalır", "A'nın elemanları eşleşemez"], "a": "A'nın 2 elemanı en çok 2 görüntü verir, B'de en az bir eleman boşta kalır." },
    {
      "ders": "9.2.7",
      "s": "A'da 4, B'de 3 eleman varsa birebir fonksiyon sayısı kaçtır?",
      "c": [
        "0",
        "12",
        "24"
      ],
      "a": "4 eleman 3 farklı görüntü bulamaz."
    },
    {
      "ders": "9.2.7",
      "s": "B = {1, 2, 3} iken f(a) ≠ 1 koşulunda a için kaç seçenek vardır?",
      "c": [
        "2",
        "1",
        "3"
      ],
      "a": "2 ya da 3."
    },
    {
      "ders": "9.2.7",
      "s": "f(b) = f(c) koşulunda b seçildikten sonra c için kaç seçenek vardır?",
      "c": [
        "1",
        "2",
        "3"
      ],
      "a": "b'nin görüntüsünü almak zorunda."
    }
  ],
  "yks-say-3": [
    {
      "ders": "9.3.1",
      "s": "Alt küme yazarken {a, b} ile {b, a} için ne söylenir?",
      "c": [
        "Aynı kümedir",
        "Farklı kümelerdir",
        "İkisi de yazılır"
      ],
      "a": "Kümede sıra yoktur."
    },
    {
      "ders": "9.3.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>4</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> kaçtır?",
      "c": [
        "6",
        "8",
        "12"
      ],
      "a": "(4 · 3)/(2 · 1) = 6."
    },
    {
      "ders": "9.3.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>7</span><span>1</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> kaçtır?",
      "c": [
        "7",
        "1",
        "6"
      ],
      "a": "7 elemandan birini seçmenin 7 yolu vardır."
    },
    {
      "ders": "9.3.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>5</span><span>0</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> kaçtır?",
      "c": [
        "1",
        "0",
        "5"
      ],
      "a": "Hiç eleman seçmemenin tek yolu: boş küme."
    },
    {
      "ders": "9.3.1",
      "s": "Sıra vererek 3 kişi seçildi. Ekip sayısı için sonuç neye bölünür?",
      "c": [
        "3!",
        "3",
        "2!"
      ],
      "a": "Aynı ekip 3! kez sayılmıştır."
    },
    {
      "ders": "9.3.1",
      "s": "Aşağıdakilerden hangisinde sıra önemli değildir?",
      "c": [
        "2 temsilci seçmek",
        "Başkan ve yardımcı seçmek",
        "Birinci ve ikinciyi belirlemek"
      ],
      "a": "Temsilcilerin görevi aynıdır."
    },
    {
      "ders": "9.3.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>10</span><span>8</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> aşağıdakilerden hangisine eşittir?",
      "c": [
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>10</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>8</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>10</span><span>7</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>"
      ],
      "a": "8'ini seçmek, kalan 2'yi belirlemektir."
    },
    {
      "ders": "9.3.1",
      "s": "5 elemanlı bir kümenin tüm alt kümelerinin sayısı kaçtır?",
      "c": [
        "32",
        "25",
        "10"
      ],
      "a": "Her eleman var ya da yok: 2<sup>5</sup>."
    },
    {
      "ders": "9.3.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>9</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> hesaplanırken paya hangi çarpım yazılır?",
      "c": [
        "9 · 8 · 7",
        "9 · 3",
        "9 · 9 · 9"
      ],
      "a": "Üstten başlayıp 3 çarpan yazılır."
    },
    {
      "ders": "9.3.2",
      "s": "7 elemanlı kümenin 3 elemanlı alt kümelerinde a bulunacak. Geriye kaç yer kalır?",
      "c": [
        "2",
        "3",
        "6"
      ],
      "a": "a seçildi, bir yer doldu."
    },
    {
      "ders": "9.3.2",
      "s": "7 elemanlı kümenin a bulunmayan 3 elemanlı alt küme sayısı hangisidir?",
      "c": [
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>7</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>"
      ],
      "a": "a atılır, 6 elemandan 3 seçilir."
    },
    {
      "ders": "9.3.2",
      "s": "{a, b, c, d} kümesinin 2 elemanlı alt kümelerinin kaçında a vardır?",
      "c": [
        "3",
        "6",
        "2"
      ],
      "a": "Kalan 1 yer için 3 eleman."
    },
    {
      "ders": "9.3.2",
      "s": "{a, b, c, d} kümesinin 2 elemanlı alt kümelerinin kaçında a yoktur?",
      "c": [
        "3",
        "6",
        "4"
      ],
      "a": "b, c, d'den 2 seçilir."
    },
    {
      "ders": "9.3.2",
      "s": "\"a ve b birlikte bulunmasın\" için tüm alt kümelerden ne çıkarılır?",
      "c": [
        "İkisinin de bulunduğu",
        "İkisinin de bulunmadığı",
        "Yalnız a'nın bulunduğu"
      ],
      "a": "Tersi: ikisi birlikte."
    },
    {
      "ders": "9.3.2",
      "s": "\"a ile b'den en az biri bulunsun\" olayının tersi nedir?",
      "c": [
        "İkisi de yok",
        "İkisi de var",
        "Yalnız biri var"
      ],
      "a": "En az bir ↔ hiç."
    },
    { "ders": "9.3.2", "s": "\"En çok 1 elemanlı\" alt kümeler hangileridir?", "c": ["Boş küme ve 1 elemanlılar", "Yalnız 1 elemanlılar", "1 elemanlılar ve 2 elemanlılar"], "a": "En çok 1 eleman, 0 ya da 1 eleman demektir." },
    { "ders": "9.3.2", "s": "4 elemanlı bir kümenin \"en az 3 elemanlı\" alt kümeleri kaç elemanlı olabilir?", "c": ["3 ya da 4", "Yalnız 3", "1, 2 ya da 3"], "a": "En az 3 demek 3 ve daha fazlasıdır, küme de 4 elemanlıdır." },
    {
      "ders": "9.3.3",
      "s": "5 kız ve 4 erkekten 1 kız ve 1 erkek kaç farklı şekilde seçilir?",
      "c": [
        "20",
        "9",
        "10"
      ],
      "a": "5 · 4 = 20."
    },
    { "ders": "9.3.3", "s": "2 kız 6 farklı şekilde, 1 erkek 3 farklı şekilde seçilebiliyor. 2 kız ve 1 erkek kaç farklı şekilde seçilir?", "c": ["18", "9", "12"], "a": "\"Ve\" ile bağlanan seçimler çarpılır: 6 · 3 = 18." },
    {
      "ders": "9.3.3",
      "s": "10 kişiden 4 kişilik ekip seçilecek, Ali kesin ekipte. Kalan seçim hangisidir?",
      "c": [
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>9</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>9</span><span>4</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>10</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>"
      ],
      "a": "3 yer, 9 kişi kaldı."
    },
    {
      "ders": "9.3.3",
      "s": "8 kişiden 3 kişilik ekip seçilecek, Ece ekipte olmayacak. Hangisi hesaplanır?",
      "c": [
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>7</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>7</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>8</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>"
      ],
      "a": "Ece çıkar, 7 kişi kalır."
    },
    {
      "ders": "9.3.3",
      "s": "3 kişilik ekipte en az 2 kız olacak. Hangi durumlar toplanır?",
      "c": [
        "2 kız ve 3 kız",
        "1 kız ve 2 kız",
        "Yalnız 2 kız"
      ],
      "a": "En az 2: 2 ya da 3."
    },
    {
      "ders": "9.3.3",
      "s": "Kız ve erkeklerden seçilen ekipte \"en az bir erkek\" olayının tersi nedir?",
      "c": [
        "Hepsi kız",
        "Hepsi erkek",
        "Bir kız"
      ],
      "a": "Hiç erkek yok demektir."
    },
    {
      "ders": "9.3.3",
      "s": "Can ile Ece dahil 8 kişiden 3 kişi seçilecek. İkisi birlikteyken kaç ekip vardır?",
      "c": [
        "6",
        "56",
        "28"
      ],
      "a": "Kalan 1 yer için 6 kişi."
    },
    {
      "ders": "9.3.3",
      "s": "4 evli çiftten 3 kişi, hiçbiri eş olmadan seçilecek. Önce ne seçilir?",
      "c": [
        "3 çift",
        "3 kadın",
        "1 çift"
      ],
      "a": "Sonra her çiftten bir kişi alınır."
    },
    {
      "ders": "9.3.4",
      "s": "Ekip seçildikten sonra 3 kişiden biri başkan olacak. Başkan için kaç seçenek vardır?",
      "c": [
        "3",
        "1",
        "6"
      ],
      "a": "Ekipteki her kişi olabilir."
    },
    { "ders": "9.3.4", "s": "4 kişiden 6 farklı ikili ekip kurulabiliyor. Her ekipte iki kişiden biri başkan olacaksa kaç farklı sonuç vardır?", "c": ["12", "8", "6"], "a": "Her ekipte başkan için 2 seçenek vardır: 6 · 2 = 12." },
    {
      "ders": "9.3.4",
      "s": "Seçilen 3 farklı harf kaç farklı şekilde dizilir?",
      "c": [
        "3!",
        "3",
        "1"
      ],
      "a": "3 · 2 · 1."
    },
    {
      "ders": "9.3.4",
      "s": "Grupta 3 kişinin ehliyeti var. Arabada önce hangi koltuk doldurulur?",
      "c": [
        "Şoför koltuğu",
        "Ön yolcu koltuğu",
        "Arka koltuk"
      ],
      "a": "Kısıtlı yer önce."
    },
    {
      "ders": "9.3.4",
      "s": "a &lt; b &lt; c koşuluyla seçilen üç sayı kaç farklı şekilde yerleşir?",
      "c": [
        "1",
        "6",
        "3"
      ],
      "a": "En küçüğü a, en büyüğü c olur."
    },
    {
      "ders": "9.3.4",
      "s": "{1, 2, 3, 4} kümesinden a &lt; b olacak biçimde kaç (a, b) ikilisi yazılır?",
      "c": [
        "6",
        "12",
        "16"
      ],
      "a": "Yalnız 2 sayı seçilir: 6."
    },
    {
      "ders": "9.3.4",
      "s": "4 özdeş mavi boncuk dizildi. Kaç boşluk oluşur?",
      "c": [
        "5",
        "4",
        "3"
      ],
      "a": "3 ara, 2 uç."
    },
    { "ders": "9.3.4", "s": "4 kişi 2'şer kişilik adsız iki gruba ayrılacak. Önce Ali–Ece'yi, sonra Can–Su'yu seçmek ile bunun tersi için ne söylenir?", "c": ["Aynı ayırmadır", "İki farklı ayırmadır", "İkisi de geçersizdir"], "a": "Grupların adı olmadığından hangisinin önce seçildiği önemli değildir." },
    {
      "ders": "9.3.4",
      "s": "6 kişi, A ve B adlı 3'er kişilik iki gruba ayrılacak. Sonuç 2!'e bölünür mü?",
      "c": [
        "Bölünmez",
        "Bölünür",
        "3!'e bölünür"
      ],
      "a": "Grupların adı var, farklıdırlar."
    },
    {
      "ders": "9.3.5",
      "s": "Özdeş nesneler 3 kişiye dağıtılırken kaç ayraç kullanılır?",
      "c": [
        "2",
        "3",
        "1"
      ],
      "a": "3 bölme için 2 ayraç yeter."
    },
    { "ders": "9.3.5", "s": "Özdeş kalemler 7 nokta, paylaşım 2 ayraçla gösteriliyor. Noktalar ve ayraçlar yan yana kaç yer kaplar?", "c": ["9", "7", "14"], "a": "7 nokta ve 2 ayraç toplam 7 + 2 = 9 yer kaplar." },
    {
      "ders": "9.3.5",
      "s": "2 özdeş top 2 kişiye kaç farklı şekilde dağıtılır? (Biri hiç almayabilir.)",
      "c": [
        "3",
        "4",
        "2"
      ],
      "a": "(2, 0), (1, 1), (0, 2)."
    },
    {
      "ders": "9.3.5",
      "s": "x + y = 5 denkleminin kaç doğal sayı çözümü vardır?",
      "c": [
        "6",
        "5",
        "4"
      ],
      "a": "x: 0, 1, 2, 3, 4, 5."
    },
    {
      "ders": "9.3.5",
      "s": "x + y = 5 denkleminin kaç pozitif tam sayı çözümü vardır?",
      "c": [
        "4",
        "6",
        "5"
      ],
      "a": "x: 1, 2, 3, 4."
    },
    {
      "ders": "9.3.5",
      "s": "\"Herkes en az bir tane alsın\" denince önce ne yapılır?",
      "c": [
        "Herkese 1 verilir",
        "Hepsi birine verilir",
        "Ayraç eklenir"
      ],
      "a": "Kalan serbestçe dağıtılır."
    },
    {
      "ders": "9.3.5",
      "s": "x + y + z = 10 pozitif tam sayılarla çözülecek. Herkese 1 verince kaç kalır?",
      "c": [
        "7",
        "10",
        "9"
      ],
      "a": "10 − 3 = 7."
    },
    {
      "ders": "9.3.5",
      "s": "4 çeşit tosttan 7 tane alınacak. Kaç ayraç gerekir?",
      "c": [
        "3",
        "4",
        "7"
      ],
      "a": "4 çeşidi 3 ayraç ayırır."
    },
    {
      "ders": "9.3.6",
      "s": "Herhangi üçü doğrusal olmayan 5 noktadan kaç doğru geçer?",
      "c": [
        "10",
        "20",
        "5"
      ],
      "a": "(5 · 4)/2 = 10."
    },
    {
      "ders": "9.3.6",
      "s": "AB doğrusu ile BA doğrusu için ne söylenir?",
      "c": [
        "Aynı doğrudur",
        "Farklı doğrulardır",
        "Paraleldir"
      ],
      "a": "Sıra önemli değildir."
    },
    {
      "ders": "9.3.6",
      "s": "Aynı d doğrusu üzerindeki 4 nokta kaç farklı doğru belirtir?",
      "c": [
        "1",
        "6",
        "4"
      ],
      "a": "Hepsi d doğrusunu verir."
    },
    {
      "ders": "9.3.6",
      "s": "Herhangi üçü doğrusal olmayan 4 noktayla kaç üçgen çizilir?",
      "c": [
        "4",
        "6",
        "12"
      ],
      "a": "4 noktadan 3'ü seçilir."
    },
    {
      "ders": "9.3.6",
      "s": "Bir üçgenin üç köşesi aynı doğru üzerinde olabilir mi?",
      "c": [
        "Olamaz",
        "Olabilir",
        "Eşkenarsa olur"
      ],
      "a": "Doğrusal üç nokta üçgen vermez."
    },
    { "ders": "9.3.6", "s": "Köşeleri paralel d<sub>1</sub> ve d<sub>2</sub> doğruları üzerinde olan bir üçgenin iki köşesi d<sub>1</sub> üzerindedir. Üçüncü köşe nerededir?", "c": ["d<sub>2</sub> üzerinde", "d<sub>1</sub> üzerinde", "İki doğrunun arasında"], "a": "Üç köşe aynı doğru üzerinde olamaz, üçüncü köşe d<sub>2</sub> üzerindedir." },
    {
      "ders": "9.3.6",
      "s": "3 farklı doğru en çok kaç noktada kesişir?",
      "c": [
        "3",
        "6",
        "1"
      ],
      "a": "Her ikili bir nokta: 3 ikili."
    },
    {
      "ders": "9.3.6",
      "s": "Farklı iki çember en çok kaç noktada kesişir?",
      "c": [
        "2",
        "1",
        "4"
      ],
      "a": "Çember–çember: en çok 2."
    },
    {
      "ders": "9.3.6",
      "s": "Bir çember ile bir doğru en çok kaç noktada kesişir?",
      "c": [
        "2",
        "1",
        "3"
      ],
      "a": "Doğru çemberi en çok 2 yerde keser."
    },
    {
      "ders": "9.3.7",
      "s": "Çember üzerindeki 5 noktayla kaç dörtgen çizilir?",
      "c": [
        "5",
        "10",
        "20"
      ],
      "a": "5 noktadan 4'ü seçilir."
    },
    {
      "ders": "9.3.7",
      "s": "Çember üzerinden seçilen 4 nokta kaç dörtgen belirtir?",
      "c": [
        "1",
        "4",
        "6"
      ],
      "a": "Noktalar çember sırasıyla birleştirilir."
    },
    { "ders": "9.3.7", "s": "Paralelkenarın yatay kenarları için 3 yatay doğrudan 2'si kaç farklı şekilde seçilir?", "c": ["3", "6", "2"], "a": "İkililer 1–2, 1–3 ve 2–3'tür." },
    {
      "ders": "9.3.7",
      "s": "Paralelkenar için her paralel gruptan kaç doğru seçilir?",
      "c": [
        "2",
        "1",
        "4"
      ],
      "a": "Karşılıklı kenarlar paraleldir."
    },
    { "ders": "9.3.7", "s": "Yan yana bitişik çizilmiş iki eş karede toplam kaç dikdörtgen vardır? (Kare de dikdörtgendir.)", "c": ["3", "2", "4"], "a": "İki kare ve ikisinin birleşimi olan büyük dikdörtgen vardır." },
    {
      "ders": "9.3.7",
      "s": "2 × 2 karelik ızgarada kaç kare vardır?",
      "c": [
        "5",
        "4",
        "9"
      ],
      "a": "4 küçük, 1 büyük."
    },
    {
      "ders": "9.3.7",
      "s": "Yatayda 4, dikeyde 3 kare olan ızgarada kaç dikey çizgi vardır?",
      "c": [
        "5",
        "4",
        "3"
      ],
      "a": "4 sütunun 5 çizgisi olur."
    },
    {
      "ders": "9.3.7",
      "s": "Paralel iki doğrudan ikişer nokta seçilip çizilen dörtgen nedir?",
      "c": [
        "Yamuk",
        "Kare",
        "Eşkenar dörtgen"
      ],
      "a": "İki kenarı paraleldir."
    },
    {
      "ders": "9.3.7",
      "s": "Taralı kareyi içine alan dikdörtgen sayılırken kenar seçenekleri ne yapılır?",
      "c": [
        "Çarpılır",
        "Toplanır",
        "Çıkarılır"
      ],
      "a": "Dört kenar ayrı ayrı seçilir."
    }
  ],
  "yks-say-4": [
    {
      "ders": "9.4.1",
      "s": "Pascal üçgeninin her satırı hangi sayıyla başlar?",
      "c": [
        "1",
        "0",
        "Satır numarası"
      ],
      "a": "Hiç eleman seçmemenin tek yolu vardır."
    },
    {
      "ders": "9.4.1",
      "s": "Pascal üçgeninde her sayı nasıl bulunur?",
      "c": [
        "Üstündeki iki sayı toplanır",
        "Üstündeki iki sayı çarpılır",
        "Yanındaki iki sayı toplanır"
      ],
      "a": "1, 2, 1 satırından 1, 3, 3, 1 çıkar."
    },
    {
      "ders": "9.4.1",
      "s": "1, 4, 6, 4, 1 satırından sonraki satırın ikinci sayısı kaçtır?",
      "c": [
        "5",
        "4",
        "10"
      ],
      "a": "1 + 4 = 5."
    },
    {
      "ders": "9.4.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>4</span><span>1</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> + <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>4</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> toplamı hangisidir?",
      "c": [
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>5</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>5</span><span>1</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>8</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>"
      ],
      "a": "Üst 1 artar, alt büyük olan kalır."
    },
    {
      "ders": "9.4.1",
      "s": "Pascal üçgeninin 5. satırındaki sayıların toplamı kaçtır?",
      "c": [
        "32",
        "25",
        "10"
      ],
      "a": "2<sup>5</sup> = 32."
    },
    {
      "ders": "9.4.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>9</span><span>x</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> = <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>9</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> ise x, 2'den başka kaç olabilir?",
      "c": [
        "7",
        "11",
        "9"
      ],
      "a": "x + 2 = 9."
    },
    {
      "ders": "9.4.1",
      "s": "1, 3, 3, 1 satırı kaçıncı satırdır?",
      "c": [
        "3.",
        "4.",
        "2."
      ],
      "a": "En üstteki satır 0. satırdır."
    },
    {
      "ders": "9.4.1",
      "s": "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>0</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> + <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>1</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> + … + <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>6</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> toplamı kaçtır?",
      "c": [
        "2<sup>6</sup>",
        "6<sup>2</sup>",
        "6!"
      ],
      "a": "Bütün alt kümelerin sayısı."
    },
    {
      "ders": "9.4.1",
      "s": "1, 5, 10, 10, 5, 1 satırında <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>5</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> kaçtır?",
      "c": [
        "10",
        "5",
        "1"
      ],
      "a": "0, 1, 2, 3 diye sayılır: 4. sayı."
    },
    {
      "ders": "9.4.2",
      "s": "(a + b)<sup>3</sup> açılımında a<sup>2</sup>b teriminin katsayısı kaçtır?",
      "c": [
        "3",
        "1",
        "6"
      ],
      "a": "3 parantezin birinden b seçilir."
    },
    {
      "ders": "9.4.2",
      "s": "(a + b)<sup>5</sup> açılımında a<sup>3</sup>b<sup>2</sup> teriminin katsayısı kaçtır?",
      "c": [
        "10",
        "5",
        "6"
      ],
      "a": "5 parantezin 2'sinden b seçilir."
    },
    {
      "ders": "9.4.2",
      "s": "(x + y)<sup>8</sup> açılımında kaç terim vardır?",
      "c": [
        "9",
        "8",
        "16"
      ],
      "a": "Üs 0'dan 8'e: 9 değer."
    },
    {
      "ders": "9.4.2",
      "s": "(a + b)<sup>6</sup> açılımında her terimin üsleri toplamı kaçtır?",
      "c": [
        "6",
        "7",
        "12"
      ],
      "a": "6 parantezin her birinden bir harf seçilir."
    },
    {
      "ders": "9.4.2",
      "s": "(a + b)<sup>6</sup> açılımında baştan 3. terimde b'nin üssü kaçtır?",
      "c": [
        "2",
        "3",
        "4"
      ],
      "a": "b'nin üssü 0'dan başlar."
    },
    {
      "ders": "9.4.2",
      "s": "(2x + 3)<sup>2</sup> açılımının katsayılar toplamı kaçtır?",
      "c": [
        "25",
        "13",
        "5"
      ],
      "a": "x = 1 yazılır: 5<sup>2</sup>."
    },
    {
      "ders": "9.4.2",
      "s": "(x − 2)<sup>3</sup> açılımının sabit terimi kaçtır?",
      "c": [
        "−8",
        "8",
        "−6"
      ],
      "a": "x = 0 yazılır: (−2)<sup>3</sup>."
    },
    {
      "ders": "9.4.2",
      "s": "(x + 1/x)<sup>2</sup> açılımının sabit terimi kaçtır?",
      "c": [
        "2",
        "1",
        "0"
      ],
      "a": "x<sup>2</sup> + 2 + 1/x<sup>2</sup>."
    },
    {
      "ders": "9.4.2",
      "s": "(3x − 2y)<sup>10</sup> açılımının katsayılar toplamı kaçtır?",
      "c": [
        "1",
        "5<sup>10</sup>",
        "0"
      ],
      "a": "x = y = 1: (3 − 2)<sup>10</sup> = 1."
    },
    {
      "ders": "9.4.2",
      "s": "(x + 1/x)<sup>6</sup> açılımında k parantezden 1/x seçilirse x'in üssü kaçtır?",
      "c": [
        "6 − 2k",
        "6 − k",
        "k"
      ],
      "a": "k tane x sadeleşir."
    },
    {
      "ders": "9.4.2",
      "s": "(a + b + c)<sup>2</sup> açılımında kaç farklı terim vardır?",
      "c": [
        "6",
        "9",
        "3"
      ],
      "a": "a<sup>2</sup>, b<sup>2</sup>, c<sup>2</sup>, ab, ac, bc."
    }
  ],
  "yks-say-5": [
    {
      "ders": "9.5.1",
      "s": "Olabilecek tüm sonuçların kümesine ne denir?",
      "c": [
        "Örnek uzay",
        "Olay",
        "Deney"
      ],
      "a": "İstenen sonuçların kümesi ise olaydır."
    },
    {
      "ders": "9.5.1",
      "s": "Bir olayın olasılığı aşağıdakilerden hangisi olamaz?",
      "c": [
        "7/6",
        "0",
        "1"
      ],
      "a": "Olasılık 1'den büyük olmaz."
    },
    {
      "ders": "9.5.1",
      "s": "Zarın 7 gelmesi nasıl bir olaydır?",
      "c": [
        "İmkânsız",
        "Kesin",
        "Yarı yarıya"
      ],
      "a": "İstenen durum yok: olasılık 0."
    },
    {
      "ders": "9.5.1",
      "s": "Kesin olayın olasılığı kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "Bütün durumlar istenendir."
    },
    {
      "ders": "9.5.1",
      "s": "İki para atılınca kaç durum vardır?",
      "c": [
        "4",
        "3",
        "2"
      ],
      "a": "TT, TY, YT, YY."
    },
    {
      "ders": "9.5.1",
      "s": "İki paranın farklı gelme olasılığı kaçtır?",
      "c": [
        "1/2",
        "1/3",
        "1/4"
      ],
      "a": "TY ve YT: 2/4."
    },
    {
      "ders": "9.5.1",
      "s": "Üç para atılınca tam iki tura gelme olasılığı kaçtır?",
      "c": [
        "3/8",
        "1/4",
        "2/3"
      ],
      "a": "TTY, TYT, YTT."
    },
    {
      "ders": "9.5.1",
      "s": "5 para atılınca kaç durum vardır?",
      "c": [
        "32",
        "10",
        "25"
      ],
      "a": "2<sup>5</sup> = 32."
    },
    {
      "ders": "9.5.1",
      "s": "10 atışta tam 3 yazı gelen durum sayısı hangisidir?",
      "c": [
        "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>10</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>",
        "10 · 3",
        "3<sup>10</sup>"
      ],
      "a": "Yazıların geleceği 3 atış seçilir."
    },
    {
      "ders": "9.5.1",
      "s": "Çarkın yarısı kırmızı, dörtte biri mavi, dörtte biri yeşil. Kırmızı gelme olasılığı kaçtır?",
      "c": [
        "1/2",
        "1/3",
        "1/4"
      ],
      "a": "Renklerin şansı eşit değildir."
    },
    { "ders": "9.5.1", "s": "Yarışı A ile B'den biri kazanacak, A'nın kazanma olasılığı B'ninkinin 2 katı. İkisine de neden 1/2 yazılamaz?", "c": ["Sonuçlar eş olasılıklı değildir", "Yarışta yalnız iki kişi vardır", "Olasılıkların toplamı 1'dir"], "a": "1/2 yazmak için iki sonucun şansı eşit olmalıdır." },
    {
      "ders": "9.5.2",
      "s": "İki zar atılınca kaç durum vardır?",
      "c": [
        "36",
        "12",
        "18"
      ],
      "a": "6 · 6 = 36."
    },
    {
      "ders": "9.5.2",
      "s": "Hilesiz bir zarın asal sayı gelme olasılığı kaçtır?",
      "c": [
        "1/2",
        "1/3",
        "2/3"
      ],
      "a": "2, 3, 5: 3/6."
    },
    {
      "ders": "9.5.2",
      "s": "İki zarın toplamının 12 olma olasılığı kaçtır?",
      "c": [
        "1/36",
        "1/12",
        "1/6"
      ],
      "a": "Yalnız (6, 6)."
    },
    {
      "ders": "9.5.2",
      "s": "İki zarın toplamı 7 olan kaç durum vardır?",
      "c": [
        "6",
        "7",
        "3"
      ],
      "a": "(1, 6), (2, 5), …, (6, 1)."
    },
    {
      "ders": "9.5.2",
      "s": "İki zarın aynı gelme olasılığı kaçtır?",
      "c": [
        "1/6",
        "1/36",
        "1/3"
      ],
      "a": "6 durum: 6/36."
    },
    {
      "ders": "9.5.2",
      "s": "İki zarın çarpımı ne zaman tek olur?",
      "c": [
        "İkisi de tekse",
        "En az biri tekse",
        "İkisi farklıysa"
      ],
      "a": "Bir çift sayı çarpımı çift yapar."
    },
    {
      "ders": "9.5.2",
      "s": "İki zarın çarpımının çift olduğu durumları bulmak için 36'dan kaç çıkarılır?",
      "c": [
        "9",
        "18",
        "27"
      ],
      "a": "İki zar da tek: 3 · 3."
    },
    {
      "ders": "9.5.2",
      "s": "52'lik destede kaç kupa vardır?",
      "c": [
        "13",
        "4",
        "26"
      ],
      "a": "Her takımda 13 kart."
    },
    {
      "ders": "9.5.2",
      "s": "Desteden çekilen kartın kırmızı olma olasılığı kaçtır?",
      "c": [
        "1/2",
        "1/4",
        "1/13"
      ],
      "a": "Kupa ve karo: 26 kart."
    },
    {
      "ders": "9.5.2",
      "s": "Desteden çekilen kartın papaz olma olasılığı kaçtır?",
      "c": [
        "1/13",
        "1/4",
        "1/52"
      ],
      "a": "4/52 = 1/13."
    },
    {
      "ders": "9.5.2",
      "s": "Destede kaç resimli kart (J, Q, K) vardır?",
      "c": [
        "12",
        "3",
        "16"
      ],
      "a": "4 takımda 3'er tane."
    },
    {
      "ders": "9.5.3",
      "s": "Bir paranın iki atışta da tura gelme olasılığı kaçtır?",
      "c": [
        "1/4",
        "1/2",
        "1/3"
      ],
      "a": "1/2 · 1/2."
    },
    {
      "ders": "9.5.3",
      "s": "\"Hem o hem bu\" istenen art arda deneylerde olasılıklara ne yapılır?",
      "c": [
        "Çarpılır",
        "Toplanır",
        "Çıkarılır"
      ],
      "a": "Birbirini etkilemeyen adımlar çarpılır."
    },
    {
      "ders": "9.5.3",
      "s": "Hilesiz bir para 3 kez atılıyor. TTT gelme olasılığı kaçtır?",
      "c": [
        "1/8",
        "1/6",
        "3/8"
      ],
      "a": "1/2 · 1/2 · 1/2."
    },
    {
      "ders": "9.5.3",
      "s": "Bir para 3 kez atılıyor. Üçünün de aynı gelme olasılığı kaçtır?",
      "c": [
        "1/4",
        "1/8",
        "1/2"
      ],
      "a": "TTT ya da YYY: 1/8 + 1/8."
    },
    {
      "ders": "9.5.3",
      "s": "İki atışın aynı gelmesi isteniyor. Birinci atış ne gelirse gelsin uygunsa onun için olasılık kaç yazılır?",
      "c": [
        "1",
        "1/2",
        "1/4"
      ],
      "a": "Birinci atış ne gelirse olur."
    },
    {
      "ders": "9.5.3",
      "s": "Para yazı, zar 6: olasılığı kaçtır?",
      "c": [
        "1/12",
        "1/8",
        "2/3"
      ],
      "a": "1/2 · 1/6."
    },
    {
      "ders": "9.5.3",
      "s": "Bir para ve bir zar birlikte atılınca kaç durum vardır?",
      "c": [
        "12",
        "8",
        "36"
      ],
      "a": "2 · 6 = 12."
    },
    { "ders": "9.5.3", "s": "Bir zarın çift gelme olasılığı 1/2, 5'ten küçük gelme olasılığı 2/3'tür. İki zardan birincinin çift, ikincinin 5'ten küçük gelme olasılığı kaçtır?", "c": ["1/3", "1/2", "7/6"], "a": "İkisi birlikte istendiğinden çarpılır: 1/2 · 2/3 = 1/3." },
    {
      "ders": "9.5.4",
      "s": "Torbada 5 mavi, 4 yeşil, 3 sarı bilye var. Çekilen bilyenin mavi olma olasılığı kaçtır?",
      "c": [
        "5/12",
        "5/7",
        "1/3"
      ],
      "a": "12 bilyenin 5'i mavi."
    },
    {
      "ders": "9.5.4",
      "s": "5 mavi, 7 başka renk bilyeden bir mavi çekildi, geri konmadı. İkincinin mavi olma olasılığı kaçtır?",
      "c": [
        "4/11",
        "5/12",
        "4/12"
      ],
      "a": "11 bilye, 4 mavi kaldı."
    },
    {
      "ders": "9.5.4",
      "s": "Çekilen bilye geri konursa ikinci çekişte torba nasıldır?",
      "c": [
        "Eskisi gibi",
        "Bir eksik",
        "Bir fazla"
      ],
      "a": "Olasılıklar değişmez."
    },
    { "ders": "9.5.4", "s": "Torbada 3 kırmızı, 2 mavi bilye var. Geri koymadan art arda 2 kırmızı çekme olasılığını hangi çarpım verir?", "c": ["3/5 · 2/4", "3/5 · 3/5", "3/5 · 2/5"], "a": "İlk çekişten sonra 4 bilye, bunların içinde 2 kırmızı kalır." },
    {
      "ders": "9.5.4",
      "s": "Ağaç şemasında bir yol boyunca olasılıklara ne yapılır?",
      "c": [
        "Çarpılır",
        "Toplanır",
        "Bölünür"
      ],
      "a": "Önce o, sonra bu."
    },
    {
      "ders": "9.5.4",
      "s": "Ağaç şemasında bir noktadan çıkan dalların toplamı kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "Bütün seçenekleri kaplarlar."
    },
    {
      "ders": "9.5.4",
      "s": "Üç farklı renk çekilirken bir sıranın olasılığı kaçla çarpılır?",
      "c": [
        "3!",
        "3",
        "2"
      ],
      "a": "Renkler 3! farklı sırada gelebilir."
    },
    { "ders": "9.5.4", "s": "Torbadan iki bilyeyi birlikte çekmek, olasılık hesabında hangisiyle aynıdır?", "c": ["Geri koymadan art arda çekmek", "Geri koyarak art arda çekmek", "Yalnız bir bilye çekmek"], "a": "Birlikte çekilen iki bilyeden hiçbiri torbaya geri dönmez." },
    {
      "ders": "9.5.4",
      "s": "A'dan B'ye bir top atılıp B'den çekiliyor. Soru neye göre durumlara ayrılır?",
      "c": [
        "A'dan gelen topun rengine",
        "B'nin ilk top sayısına",
        "Çekiliş sırasına"
      ],
      "a": "B'nin içi buna bağlıdır."
    },
    {
      "ders": "9.5.5",
      "s": "Yağmur yağma olasılığı 0,3 ise yağmama olasılığı kaçtır?",
      "c": [
        "0,7",
        "0,3",
        "1,3"
      ],
      "a": "1 − 0,3."
    },
    {
      "ders": "9.5.5",
      "s": "Bir zarın 6 gelmeme olasılığı kaçtır?",
      "c": [
        "5/6",
        "1/6",
        "1/2"
      ],
      "a": "1 − 1/6."
    },
    {
      "ders": "9.5.5",
      "s": "P(A) + P(A′) toplamı kaçtır?",
      "c": [
        "1",
        "0",
        "1/2"
      ],
      "a": "Bir olay ya olur ya olmaz."
    },
    {
      "ders": "9.5.5",
      "s": "\"En az bir tura\" olayının tersi nedir?",
      "c": [
        "Hiç tura gelmemesi",
        "Hiç yazı gelmemesi",
        "Bir tura gelmesi"
      ],
      "a": "Yani hepsi yazı."
    },
    {
      "ders": "9.5.5",
      "s": "İki para atılıyor. En az bir tura gelme olasılığı kaçtır?",
      "c": [
        "3/4",
        "1/4",
        "1/2"
      ],
      "a": "1 − 1/4 (YY)."
    },
    {
      "ders": "9.5.5",
      "s": "Dört para atılıyor. En çok 3 tura olayının tersi nedir?",
      "c": [
        "4 tura",
        "3 tura",
        "0 tura"
      ],
      "a": "Tek durum: TTTT."
    },
    {
      "ders": "9.5.5",
      "s": "\"En az 2 tura\" olayının tersi nedir?",
      "c": [
        "En çok 1 tura",
        "En çok 2 tura",
        "En az 1 yazı"
      ],
      "a": "0 ya da 1 tura."
    },
    {
      "ders": "9.5.5",
      "s": "İki zarda hiç 6 gelmeyen kaç durum vardır?",
      "c": [
        "25",
        "30",
        "11"
      ],
      "a": "5 · 5 = 25."
    },
    { "ders": "9.5.5", "s": "İki zar atılınca hiç 6 gelmeme olasılığı 25/36'dır. En az bir 6 gelme olasılığı kaçtır?", "c": ["11/36", "1/36", "25/36"], "a": "Tümleyen: 1 − 25/36 = 11/36." },
    {
      "ders": "9.5.6",
      "s": "Aynı anda gerçekleşemeyen olaylara ne denir?",
      "c": [
        "Ayrık",
        "Bağımsız",
        "Kesin"
      ],
      "a": "Tek ve çift gelme gibi."
    },
    {
      "ders": "9.5.6",
      "s": "Birinin olması ötekinin olasılığını değiştirmiyorsa olaylar nasıldır?",
      "c": [
        "Bağımsız",
        "Ayrık",
        "İmkânsız"
      ],
      "a": "Para ile zar gibi."
    },
    {
      "ders": "9.5.6",
      "s": "Ayrık iki olaydan \"ya o ya bu\" olasılığı nasıl bulunur?",
      "c": [
        "Toplanır",
        "Çarpılır",
        "Çıkarılır"
      ],
      "a": "Ortak durum yoktur."
    },
    {
      "ders": "9.5.6",
      "s": "Desteden tek kart çekiliyor. Kupa veya maça olma olasılığı kaçtır?",
      "c": [
        "1/2",
        "1/16",
        "1/4"
      ],
      "a": "1/4 + 1/4."
    },
    {
      "ders": "9.5.6",
      "s": "Tek zarda hangi iki olay ayrıktır?",
      "c": [
        "Tek gelmesi, 4 gelmesi",
        "Çift gelmesi, 2 gelmesi",
        "Asal gelmesi, 3 gelmesi"
      ],
      "a": "4 çifttir; birlikte olamazlar."
    },
    {
      "ders": "9.5.6",
      "s": "İki zarda toplam 8 ve zarların aynı gelmesi olaylarında ortak durum hangisidir?",
      "c": [
        "(4, 4)",
        "(2, 6)",
        "(6, 6)"
      ],
      "a": "Toplamı 8, iki zar aynı."
    },
    {
      "ders": "9.5.6",
      "s": "A'yı kazanma 1/2, B'yi kazanma 1/3 ve bağımsız. İkisini de kazanma olasılığı kaçtır?",
      "c": [
        "1/6",
        "5/6",
        "2/5"
      ],
      "a": "1/2 · 1/3."
    },
    { "ders": "9.5.6", "s": "A ve B maçlarını kazanma olayları bağımsızdır. En az birini kazanma olasılığını P(A) + P(B) diye bulan öğrenci neyi çıkarmayı unutmuştur?", "c": ["İkisini de kazanma olasılığını", "İkisini de kaybetme olasılığını", "Yalnız A'yı kazanma olasılığını"], "a": "İkisini de kazanma durumu iki kez sayılmıştır, bir kez çıkarılır." },
    {
      "ders": "9.5.7",
      "s": "Zarın çift geldiği biliniyor. 2 gelme olasılığı kaçtır?",
      "c": [
        "1/3",
        "1/6",
        "1/2"
      ],
      "a": "Bilinen 3 durum: 2, 4, 6."
    },
    {
      "ders": "9.5.7",
      "s": "Koşullu olasılıkta paydaya ne yazılır?",
      "c": [
        "Bilinen durumların sayısı",
        "Tüm durumların sayısı",
        "İstenmeyen durumlar"
      ],
      "a": "Örnek uzay küçülür."
    },
    {
      "ders": "9.5.7",
      "s": "Zarın 3'ten büyük geldiği biliniyor. Tek gelme olasılığı kaçtır?",
      "c": [
        "1/3",
        "1/2",
        "1/6"
      ],
      "a": "4, 5, 6 içinden yalnız 5."
    },
    {
      "ders": "9.5.7",
      "s": "İki para atıldı, en az birinin tura olduğu biliniyor. İkisinin de tura olma olasılığı kaçtır?",
      "c": [
        "1/3",
        "1/4",
        "1/2"
      ],
      "a": "TT, TY, YT içinden TT."
    },
    {
      "ders": "9.5.7",
      "s": "10 gözlüklü öğrencinin 6'sı kız. Gözlüklü olduğu bilinenin kız olma olasılığı kaçtır?",
      "c": [
        "3/5",
        "2/5",
        "1/6"
      ],
      "a": "6/10 = 3/5."
    },
    {
      "ders": "9.5.7",
      "s": "16 kızın 6'sı gözlüklü. Kız olduğu bilinenin gözlüklü olma olasılığı kaçtır?",
      "c": [
        "3/8",
        "5/8",
        "3/5"
      ],
      "a": "6/16 = 3/8."
    },
    {
      "ders": "9.5.7",
      "s": "Çekilen kartın kırmızı olduğu biliniyor. Kupa olma olasılığı kaçtır?",
      "c": [
        "1/2",
        "1/4",
        "1/13"
      ],
      "a": "26 kırmızının 13'ü kupa."
    },
    {
      "ders": "9.5.7",
      "s": "İki zarın da çift geldiği biliniyor. Kaç durum kalır?",
      "c": [
        "9",
        "36",
        "18"
      ],
      "a": "3 · 3 = 9."
    },
    {
      "ders": "9.5.8",
      "s": "3 atışta tam 2 tura için kaç sıralama vardır?",
      "c": [
        "3",
        "2",
        "8"
      ],
      "a": "TTY, TYT, YTT."
    },
    {
      "ders": "9.5.8",
      "s": "Tekrarlı deneyde olasılık nasıl bulunur?",
      "c": [
        "Bir sıralama · sıralama sayısı",
        "Bir sıralama + sıralama sayısı",
        "Yalnız bir sıralama"
      ],
      "a": "Bütün sıralamaların olasılığı aynıdır."
    },
    {
      "ders": "9.5.8",
      "s": "Atıcının vurma olasılığı 3/4 ise ıskalama olasılığı kaçtır?",
      "c": [
        "1/4",
        "3/4",
        "1/2"
      ],
      "a": "1 − 3/4."
    },
    {
      "ders": "9.5.8",
      "s": "Tura olasılığı 1/3 olan hileli parada iki atışın da tura gelme olasılığı kaçtır?",
      "c": [
        "1/9",
        "1/4",
        "2/3"
      ],
      "a": "1/3 · 1/3."
    },
    { "ders": "9.5.8", "s": "Hileli bir para 2 kez atılıyor. TY gelme olasılığı 2/9, YT gelme olasılığı 2/9 ise tam 1 tura gelme olasılığı kaçtır?", "c": ["4/9", "2/9", "4/81"], "a": "İki ayrı durumun olasılıkları toplanır: 2/9 + 2/9 = 4/9." },
    {
      "ders": "9.5.8",
      "s": "4 atışta tam 1 kez vurmak için kaç sıralama vardır?",
      "c": [
        "4",
        "1",
        "6"
      ],
      "a": "Vuruşun yeri 4 atıştan biri."
    },
    {
      "ders": "9.5.8",
      "s": "5 şıklı bir soruyu rastgele işaretleyenin yanlış yapma olasılığı kaçtır?",
      "c": [
        "4/5",
        "1/5",
        "1/2"
      ],
      "a": "5 şıkkın 4'ü yanlış."
    },
    {
      "ders": "9.5.8",
      "s": "Bir para 50 kez atıldı, 29 tura geldi. Deneysel olasılık kaçtır?",
      "c": [
        "29/50",
        "1/2",
        "21/50"
      ],
      "a": "Gerçekleşme sayısı / deneme sayısı."
    },
    {
      "ders": "9.5.8",
      "s": "Deneme sayısı arttıkça deneysel olasılık neye yaklaşır?",
      "c": [
        "Teorik olasılığa",
        "0'a",
        "1'e"
      ],
      "a": "1000 atışta 0,5'e çok yaklaşır."
    },
    {
      "ders": "9.5.9",
      "s": "Hedef tahtasında olasılık hangi oranla bulunur?",
      "c": [
        "Alanların oranı",
        "Yarıçapların oranı",
        "Çevrelerin oranı"
      ],
      "a": "İstenen alan / tüm alan."
    },
    {
      "ders": "9.5.9",
      "s": "Yarıçapı 3 olan tahtada yarıçapı 1 olan ortadaki daireye gelme olasılığı kaçtır?",
      "c": [
        "1/9",
        "1/3",
        "1/6"
      ],
      "a": "π/9π."
    },
    { "ders": "9.5.9", "s": "Yuvarlak bir tahtanın ortasında küçük bir daire var. Tahtaya gelen atışın bu dairenin dışına düşme olasılığında paya hangi alan yazılır?", "c": ["Halkanın alanı", "Küçük dairenin alanı", "Bütün tahtanın alanı"], "a": "İstenen bölge, küçük dairenin dışında kalan halkadır." },
    { "ders": "9.5.9", "s": "Alanı 16 olan karenin içinde alanı π olan bir daire var. Kareye rastgele atılan nokta kaç olasılıkla dairenin içine düşer?", "c": ["π/16", "16/π", "1/16"], "a": "İstenen alan bütün alana bölünür: π/16." },
    {
      "ders": "9.5.9",
      "s": "Bir üçgenin tabanı karenin bir kenarı, tepesi karşı kenarın üzerinde. Kareye rastgele atılan nokta kaç olasılıkla üçgenin içine düşer?",
      "c": [
        "1/2",
        "1/4",
        "1/3"
      ],
      "a": "Üçgenin alanı karenin yarısıdır."
    },
    { "ders": "9.5.9", "s": "5 noktadan seçilebilen 10 üçlünün 9'u üçgen oluşturuyor. Rastgele seçilen bir üçlünün üçgen oluşturma olasılığı kaçtır?", "c": ["9/10", "1/10", "1/9"], "a": "İstenen durum 9, tüm durum 10'dur." },
    {
      "ders": "9.5.9",
      "s": "En kısa yollardan biri rastgele seçiliyor. C'den geçme olasılığında paya ne yazılır?",
      "c": [
        "C'den geçen yol sayısı",
        "Tüm yol sayısı",
        "C'ye uzaklık"
      ],
      "a": "Payda tüm en kısa yollardır."
    },
    {
      "ders": "9.5.9",
      "s": "Çember üzerinde eşit aralıklı 6 noktadan 2'si seçiliyor. Kaç seçim çap verir?",
      "c": [
        "3",
        "6",
        "15"
      ],
      "a": "Karşılıklı noktalar: 3 çift."
    },
    {
      "ders": "9.5.9",
      "s": "Çember üzerindeki 6 noktadan 2'si birleştiriliyor. Kaç kirişin bir ucu A'dır?",
      "c": [
        "5",
        "6",
        "15"
      ],
      "a": "Öteki uç kalan 5 noktadan biri."
    }
  ]
};
  var dy = {
  "yks-say-1": [
    [
      "9.1.1",
      "Ayakkabı ile terlik sayıları çarpılır, çünkü ikisi de ayağa giyilir.",
      false,
      "doğrusu: Aynı anda giyilmezler; toplanır."
    ],
    [
      "9.1.1",
      "Soruyu durumlara ayırınca durumların sonuçları toplanır.",
      true
    ],
    [
      "9.1.1",
      "5 gömlek ve 2 kravattan bir gömlek ve bir kravat 7 farklı şekilde seçilir.",
      false,
      "doğrusu: 5 · 2 = 10."
    ],
    [
      "9.1.2",
      "Bir güzergâhın parçalarının seçenekleri çarpılır.",
      true
    ],
    [
      "9.1.2",
      "B'ye uğrayan yollar ile direkt yollar çarpılır.",
      false,
      "doğrusu: Aynı anda kullanılmaz; toplanır."
    ],
    [
      "9.1.2",
      "Tek yönlü yolda dönüş aynı yoldan yapılabilir.",
      false,
      "doğrusu: Yalnız ok yönünde gidilir."
    ],
    [
      "9.1.3",
      "4 mektup ve 3 kutu için sonuç 4 · 4 · 4'tür.",
      false,
      "doğrusu: Seçen mektuptur: 3 · 3 · 3 · 3."
    ],
    [
      "9.1.3",
      "Her kutuya en çok bir mektup girerse her adımda seçenek bir azalır.",
      true
    ],
    [
      "9.1.3",
      "Bir kutu boş kalabilir.",
      true
    ],
    [
      "9.1.4",
      "5 farklı kitap bir rafa 5! farklı şekilde dizilir.",
      true
    ],
    [
      "9.1.4",
      "\"Ali birinci olmasın\" için 6! − 5! hesaplanabilir.",
      true
    ],
    [
      "9.1.4",
      "3! + 3! = 6!'dir.",
      false,
      "doğrusu: 6 + 6 = 12; 6! çok daha büyüktür."
    ],
    [
      "9.1.5",
      "045 üç basamaklı bir sayıdır.",
      false,
      "doğrusu: 45'tir, iki basamaklıdır."
    ],
    [
      "9.1.5",
      "Kısıtlı basamak önce doldurulur.",
      true
    ],
    [
      "9.1.5",
      "Rakamları farklı çift sayı yazarken birlerin 0 olup olmamasına göre durumlara ayrılır.",
      true
    ],
    [
      "9.1.6",
      "{1, 2, 3, 4, 5} ile yazılan rakamları farklı üç basamaklı sayıların 12'si 1 ile başlar.",
      true
    ],
    [
      "9.1.6",
      "5'e bölünme sorusunda son basamağa 2 seçenek yazıp tek çarpım yapmak, 0 varken de doğrudur.",
      false,
      "doğrusu: 0 ile 5 yüzler basamağını farklı etkiler; durumlara ayrılır."
    ],
    [
      "9.1.6",
      "3 · 5<sup>2</sup> sayısının 6 pozitif böleni vardır.",
      true
    ]
  ],
  "yks-say-2": [
    [
      "9.2.1",
      "6!/3! = 2!'dir.",
      false,
      "doğrusu: 6 · 5 · 4 = 120."
    ],
    [
      "9.2.1",
      "P(n, r)'de r tane çarpan vardır.",
      true
    ],
    [
      "9.2.1",
      "P(5, 3), 0, 1, 2, 3, 4 ile yazılan rakamları farklı üç basamaklı sayıların sayısıdır.",
      false,
      "doğrusu: 0 başa gelemez: 4 · 4 · 3."
    ],
    [
      "9.2.2",
      "Kutunun dışı ile içi çarpılır.",
      true
    ],
    [
      "9.2.2",
      "Anne–baba ile baba–anne aynı fotoğraf sayılır.",
      false,
      "doğrusu: İki ayrı diziliştir."
    ],
    [
      "9.2.2",
      "Kutu dışarıda tek nesne sayılır.",
      true
    ],
    [
      "9.2.3",
      "Aynı boşluğa giren iki kişi yan yana gelir.",
      true
    ],
    [
      "9.2.3",
      "\"Hepsi yan yana olmasın\" ile \"hiçbir ikisi yan yana olmasın\" aynıdır.",
      false,
      "doğrusu: İlkinde ikisi yan yana gelebilir."
    ],
    [
      "9.2.3",
      "3 kişi dizilince uçlar dahil 3 boşluk oluşur.",
      false,
      "doğrusu: 2 ara, 2 uç: 4 boşluk."
    ],
    [
      "9.2.4",
      "\"Arasında\" demek yan yana olmak zorunda demek değildir.",
      true
    ],
    [
      "9.2.4",
      "İki kişinin belirli sırada olduğu dizilişler, tüm dizilişlerin yarısıdır.",
      true
    ],
    [
      "9.2.4",
      "4 kişilik sırada Ali başta olacaksa 6 farklı dizilme vardır.",
      true
    ],
    [
      "9.2.5",
      "Özdeş iki harf yer değiştirince yeni kelime oluşur.",
      false,
      "doğrusu: Kelime aynı görünür."
    ],
    [
      "9.2.5",
      "AAA harfleri yalnız 1 farklı şekilde dizilir.",
      true
    ],
    [
      "9.2.5",
      "Harfleri farklı 4 harfli bir kelimede bölme gerekmez.",
      true
    ],
    [
      "9.2.6",
      "En alttaki sokakta her kavşağa 1 yazılır.",
      true
    ],
    [
      "9.2.6",
      "B, A'nın 3 birim sağında ve aynı sokaktaysa 3 en kısa yol vardır.",
      false,
      "doğrusu: Yalnız 1 en kısa yol vardır."
    ],
    [
      "9.2.6",
      "Boyamada komşu olmayan bölgeler aynı renk olabilir.",
      true
    ],
    [
      "9.2.7",
      "A'da 2, B'de 3 eleman varsa 2<sup>3</sup> fonksiyon vardır.",
      false,
      "doğrusu: 3 · 3 = 3<sup>2</sup> = 9."
    ],
    [
      "9.2.7",
      "Örten fonksiyonda B'de boşta eleman kalmaz.",
      true
    ],
    [
      "9.2.7",
      "Birebir fonksiyonda iki eleman aynı görüntüyü alabilir.",
      false,
      "doğrusu: Görüntüler farklı olmalı."
    ]
  ],
  "yks-say-3": [
    [
      "9.3.1",
      "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>6</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> = 6'dır.",
      false,
      "doğrusu: Hepsini seçmenin tek yolu vardır: 1."
    ],
    [
      "9.3.1",
      "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>8</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> ile <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>8</span><span>5</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> eşittir.",
      true
    ],
    [
      "9.3.1",
      "Kombinasyonda seçilenlerin sırası da sayılır.",
      false,
      "doğrusu: Yalnız kimlerin seçildiğine bakılır."
    ],
    [
      "9.3.2",
      "Bulunması istenen eleman seçilmiş sayılır.",
      true
    ],
    [
      "9.3.2",
      "\"a vardır, b yoktur\" koşulunda b kalan elemanlar arasında sayılır.",
      false,
      "doğrusu: b'nin üstü çizilir, atılır."
    ],
    [
      "9.3.2",
      "\"Yalnız biri bulunur\" ile \"aynı anda bulunmaz\" aynı şeydir.",
      false,
      "doğrusu: İkincisinde ikisinin de olmadığı kümeler de vardır."
    ],
    [
      "9.3.3",
      "Gruplardan yapılan seçimler çarpılır.",
      true
    ],
    [
      "9.3.3",
      "\"En az bir erkek\" için önce 1 erkek seçip kalanı herkesten seçmek doğrudur.",
      false,
      "doğrusu: Aynı ekip birden çok kez sayılır."
    ],
    [
      "9.3.3",
      "Ekip seçerken, görev yoksa kombinasyon kullanılır.",
      true
    ],
    [
      "9.3.4",
      "Özdeş boncuklar boşluklara konurken yalnız boşluklar seçilir.",
      true
    ],
    [
      "9.3.4",
      "7 kişi, 4 ve 3 kişilik iki gruba ayrılınca 2!'e bölünür.",
      false,
      "doğrusu: Büyüklükler farklı, bölme gerekmez."
    ],
    [
      "9.3.4",
      "Önce seçilir, sonra seçilenler dizilir.",
      true
    ],
    [
      "9.3.5",
      "Özdeş nesne dağıtırken önemli olan kimin kaç tane aldığıdır.",
      true
    ],
    [
      "9.3.5",
      "3 kişiye dağıtımda iki ayraç yan yana gelirse ortadaki kişi en az bir nesne alır.",
      false,
      "doğrusu: Ayraçların arası boştur; hiç almaz."
    ],
    [
      "9.3.5",
      "7 tost 4 çeşitten alınırken aynı çeşit birden çok kez alınabilir.",
      true
    ],
    [
      "9.3.6",
      "Paralel iki doğru kesim noktası vermez.",
      true
    ],
    [
      "9.3.6",
      "Doğru sayısı bulunurken aynı doğru üzerindeki noktaların ikilileri çıkarılıp 1 eklenir.",
      true
    ],
    [
      "9.3.6",
      "Aynı noktadan geçen 3 doğru 3 ayrı kesim noktası verir.",
      false,
      "doğrusu: Hepsi aynı noktayı verir: 1 nokta."
    ],
    [
      "9.3.7",
      "Kareler de dikdörtgen sayılır.",
      true
    ],
    [
      "9.3.7",
      "Bir dörtgenin üç köşesi aynı doğru üzerinde olabilir.",
      false,
      "doğrusu: O zaman dörtgen oluşmaz."
    ],
    [
      "9.3.7",
      "3 × 3 karelik ızgarada 1<sup>2</sup> + 2<sup>2</sup> + 3<sup>2</sup> = 14 kare vardır.",
      true
    ]
  ],
  "yks-say-4": [
    [
      "9.4.1",
      "Her satır baştan da sondan da aynı okunur.",
      true
    ],
    [
      "9.4.1",
      "<span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>2</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> + <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>6</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span> = <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>12</span><span>5</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>'tir.",
      false,
      "doğrusu: <span style=\"display:inline-flex;align-items:center;vertical-align:middle\"><span style=\"font-size:1.5em;line-height:1\">(</span><span style=\"display:inline-flex;flex-direction:column;align-items:center;font-size:.8em;line-height:1.05\"><span>7</span><span>3</span></span><span style=\"font-size:1.5em;line-height:1\">)</span></span>'tür."
    ],
    [
      "9.4.1",
      "Pascal üçgeninde her satırın toplamı, bir önceki satırın toplamının 2 katıdır.",
      true
    ],
    [
      "9.4.1",
      "Pascal üçgeninde en üstteki satır 1. satırdır.",
      false,
      "doğrusu: 0. satırdır."
    ],
    [
      "9.4.2",
      "(a + b)<sup>7</sup> açılımında 7 terim vardır.",
      false,
      "doğrusu: b'nin üssü 0'dan 7'ye: 8 terim."
    ],
    [
      "9.4.2",
      "Katsayılar toplamı için x = 0 yazılır.",
      false,
      "doğrusu: x = 1 (ve y = 1) yazılır."
    ],
    [
      "9.4.2",
      "(a + b)<sup>4</sup> açılımının katsayıları Pascal üçgeninin 4. satırıdır.",
      true
    ],
    [
      "9.4.2",
      "(a + b)<sup>6</sup> açılımında sondan 2. terimde a'nın üssü 2'dir.",
      false,
      "doğrusu: 1'dir; sondan k. terimde k − 1."
    ]
  ],
  "yks-say-5": [
    [
      "9.5.1",
      "TY ile YT aynı durumdur.",
      false,
      "doğrusu: İki ayrı durumdur."
    ],
    [
      "9.5.1",
      "Dört paranın dördünün de tura gelme olasılığı 1/16'dır.",
      true
    ],
    [
      "9.5.1",
      "Bütün sonuçların olasılıkları toplamı 1'dir.",
      true
    ],
    [
      "9.5.1",
      "Bir olayın olasılığı negatif olabilir.",
      false,
      "doğrusu: Olasılık 0 ile 1 arasındadır."
    ],
    [
      "9.5.2",
      "(2, 5) ile (5, 2) farklı durumlardır.",
      true
    ],
    [
      "9.5.2",
      "Toplamın 10 olduğu durumlar (4, 6), (5, 5), (6, 4)'tür.",
      true
    ],
    [
      "9.5.2",
      "İki zarda toplamın 1 gelme olasılığı 0'dır.",
      true
    ],
    [
      "9.5.2",
      "Kupanın resimli kartları da kupa sayılır.",
      true
    ],
    [
      "9.5.3",
      "Aynı anda olmayan durumların olasılıkları toplanır.",
      true
    ],
    [
      "9.5.3",
      "Sayarak ve çarparak bulunan sonuçlar farklı çıkar.",
      false,
      "doğrusu: İki yol aynı sonucu verir."
    ],
    [
      "9.5.3",
      "İki zarın aynı gelme olasılığı 1/6 · 1/6'dır.",
      false,
      "doğrusu: Birinci zar serbest: 1 · 1/6."
    ],
    [
      "9.5.4",
      "Geri koymadan çekişte torbada bir bilye eksilir.",
      true
    ],
    [
      "9.5.4",
      "Ağaçta istenen yollar birden çoksa sonuçları toplanır.",
      true
    ],
    [
      "9.5.4",
      "Biri kırmızı, biri mavi çekme olasılığında yalnız kırmızı–mavi sırası sayılır.",
      false,
      "doğrusu: Mavi–kırmızı da sayılır."
    ],
    [
      "9.5.5",
      "\"En az bir\" sorularında tümleyen çoğu zaman kısa yoldur.",
      true
    ],
    [
      "9.5.5",
      "A ile A′ aynı anda gerçekleşebilir.",
      false,
      "doğrusu: Biri olursa öbürü olmaz."
    ],
    [
      "9.5.5",
      "Üç para atılınca en az bir tura gelme olasılığı 7/8'dir.",
      true
    ],
    [
      "9.5.6",
      "Paranın tura gelmesi zarın 6 gelme olasılığını değiştirir.",
      false,
      "doğrusu: Bağımsızdırlar."
    ],
    [
      "9.5.6",
      "Ayrık olmayan olaylarda ortak durum bir kez sayılır.",
      true
    ],
    [
      "9.5.6",
      "Kart geri konursa ikinci çekiş birinciden bağımsızdır.",
      true
    ],
    [
      "9.5.7",
      "\"Gözlüklü olan kız mı?\" ile \"kız olan gözlüklü mü?\" aynı olasılıktır.",
      false,
      "doğrusu: Bilinen farklıdır, payda değişir."
    ],
    [
      "9.5.7",
      "Bilinen bilgi, bakılacak durumları azaltır.",
      true
    ],
    [
      "9.5.7",
      "Zarın tek geldiği biliniyorsa 4 gelme olasılığı 0'dır.",
      true
    ],
    [
      "9.5.8",
      "Hileli bir para 3 kez atılınca tam 2 tura olasılığı her zaman 3/8'dir.",
      false,
      "doğrusu: Durumların olasılıkları eşit değildir."
    ],
    [
      "9.5.8",
      "Teorik olasılık her deneyde değişir.",
      false,
      "doğrusu: Değişen deneysel olasılıktır."
    ],
    [
      "9.5.8",
      "\"En az bir kez vurma\", 1 − \"hiç vuramama\"dır.",
      true
    ],
    [
      "9.5.9",
      "Halkanın alanı, büyük daire alanından küçük daire alanı çıkarılarak bulunur.",
      true
    ],
    [
      "9.5.9",
      "Olasılığın içinde π bulunamaz.",
      false,
      "doğrusu: π/4 gibi sonuçlar çıkabilir."
    ],
    [
      "9.5.9",
      "Bir bölgenin dışına düşme olasılığı tümleyenle bulunabilir.",
      true
    ]
  ]
};
  konular.forEach(function (k) {
    if (!Y.konular.some(function (x) { return x.id === k.id; })) {
      var i = -1;
      if (k.sonra === "@tyt") Y.konular.forEach(function (x, j) { if (x.sinav === "TYT") i = j; });
      else if (k.sonra) Y.konular.forEach(function (x, j) { if (x.id === k.sonra) i = j; });
      if (i < 0) Y.konular.push(k); else Y.konular.splice(i + 1, 0, k);
    }
    Y.sorular[k.id] = sorular[k.id] || [];
    (dy[k.id] || []).forEach(function (r) {
      Y.dogruYanlis.push({ k: k.id, ders: r[0], s: r[1], d: r[2], n: r[3] || "" });
    });
  });
})();
