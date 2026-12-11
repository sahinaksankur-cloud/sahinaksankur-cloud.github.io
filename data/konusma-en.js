// 🗣 Konuşma Köşesi (konusma.html) – İngilizce diyaloglar ve hikâyeler.
// Diyalog: { id, ikon, ad (İngilizce), tr (Türkçe ad), kisiler: [kişi 1, kişi 2], kisilerTr, serbest: [tanınmayabilecek adlar],
//            satirlar: [[konuşan 0 | 1, "İngilizce", "Türkçesi"], ...] }  — öğrenci bir kişiyi seçer, o kişinin cümlelerini söyler.
// Hikâye:  { id, ikon, ad, tr, serbest, cumleler: [["İngilizce", "Türkçesi"], ...] } — önce dinlenir, sonra öğrenci cümle cümle okur.
// serbest: özel adlar ve sesler (Leo, meow): tarayıcı yanlış yazsa da doğru sayılır.
// Seviye başına hedef: 12 konu × 2 diyalog (~10 cümle) ve 10 hikâye. Şu an A1 denemesi: 2 diyalog, 2 hikâye.
window.KK_KONUSMA = {
  seviyeler: [
    { id: "a1", ad: "A1 · Başlangıç", aciklama: "Kısa, basit cümleler." },
    { id: "a2", ad: "A2 · Temel", aciklama: "Günlük hayatın kalıpları." },
    { id: "b1", ad: "B1 · Orta", aciklama: "Soru sorma, tercih bildirme." },
    { id: "b2", ad: "B2 · İleri Orta", aciklama: "Sorun çözme, kibar konuşma." },
    { id: "c1", ad: "C1 · Akademik", aciklama: "Doğal ve akıcı konuşma." }
  ],
  diyaloglar: {
    a1: [
      {
        id: "a1-kafe", ikon: "☕", ad: "At the Café", tr: "Kafede",
        kisiler: ["Waiter", "Customer"], kisilerTr: ["Garson", "Müşteri"],
        satirlar: [
          [0, "Hello! Welcome to our café.", "Merhaba! Kafemize hoş geldiniz."],
          [1, "Hello! Can I see the menu, please?", "Merhaba! Menüyü görebilir miyim, lütfen?"],
          [0, "Sure. Here you are.", "Tabii. Buyurun."],
          [1, "Thank you. I'd like a coffee, please.", "Teşekkürler. Bir kahve istiyorum, lütfen."],
          [0, "Small or large?", "Küçük mü, büyük mü?"],
          [1, "Large, please.", "Büyük, lütfen."],
          [0, "Anything else?", "Başka bir şey?"],
          [1, "Yes, a piece of chocolate cake.", "Evet, bir dilim çikolatalı pasta."],
          [0, "Here you are. Enjoy!", "Buyurun. Afiyet olsun!"],
          [1, "Thank you very much!", "Çok teşekkür ederim!"]
        ]
      },
      {
        id: "a1-tanisma", ikon: "👋", ad: "Meeting a New Friend", tr: "Yeni Bir Arkadaşla Tanışma",
        kisiler: ["Emma", "Alex"], kisilerTr: ["Emma", "Alex"], serbest: ["Emma", "Alex"],
        satirlar: [
          [0, "Hi! I'm Emma. What's your name?", "Selam! Ben Emma. Senin adın ne?"],
          [1, "Hi, Emma. My name is Alex.", "Selam Emma. Benim adım Alex."],
          [0, "Nice to meet you, Alex.", "Tanıştığımıza memnun oldum, Alex."],
          [1, "Nice to meet you, too.", "Ben de memnun oldum."],
          [0, "Where are you from?", "Nerelisin?"],
          [1, "I'm from Istanbul. And you?", "İstanbulluyum. Ya sen?"],
          [0, "I'm from London. How old are you?", "Londralıyım. Kaç yaşındasın?"],
          [1, "I'm sixteen.", "On altı yaşındayım."],
          [0, "Me too! Do you like music?", "Ben de! Müzik sever misin?"],
          [1, "Yes, I love music. I play the guitar.", "Evet, müziği çok severim. Gitar çalarım."],
          [0, "Great! See you later, Alex.", "Harika! Sonra görüşürüz, Alex."],
          [1, "Bye, Emma!", "Hoşça kal, Emma!"]
        ]
      }
    ]
  },
  hikayeler: {
    a1: [
      {
        id: "a1-sabah", ikon: "🌅", ad: "My Morning", tr: "Benim Sabahım", serbest: ["Leo", "Sam"],
        cumleler: [
          ["My name is Leo, and I am twelve years old.", "Benim adım Leo ve on iki yaşındayım."],
          ["Every day, I wake up at seven o'clock.", "Her gün saat yedide uyanırım."],
          ["First, I wash my face and brush my teeth.", "Önce yüzümü yıkar, dişlerimi fırçalarım."],
          ["Then I have breakfast with my family.", "Sonra ailemle kahvaltı yaparım."],
          ["I usually eat bread, cheese and eggs.", "Genellikle ekmek, peynir ve yumurta yerim."],
          ["My sister drinks milk, but I drink tea.", "Kız kardeşim süt içer ama ben çay içerim."],
          ["At eight o'clock, I walk to school with my friend Sam.", "Saat sekizde arkadaşım Sam'le okula yürürüm."],
          ["We talk and laugh all the way.", "Yol boyunca konuşur ve güleriz."],
          ["I love my mornings!", "Sabahlarımı çok severim!"]
        ]
      },
      {
        id: "a1-kedi", ikon: "🐱", ad: "The Lost Cat", tr: "Kayıp Kedi", serbest: ["Mia", "Mia's", "Snow", "meow"],
        cumleler: [
          ["Mia has a small white cat.", "Mia'nın küçük, beyaz bir kedisi var."],
          ["Its name is Snow.", "Adı Snow (Kar)."],
          ["One day, Mia comes home from school, but Snow is not there.", "Bir gün Mia okuldan eve gelir ama Snow orada değildir."],
          ["She looks under the bed.", "Yatağın altına bakar."],
          ["She looks in the kitchen and in the garden.", "Mutfağa ve bahçeye bakar."],
          ["Mia is very sad.", "Mia çok üzgündür."],
          ["Then she hears a little sound: meow!", "Sonra küçük bir ses duyar: miyav!"],
          ["Snow is at the top of the big tree!", "Snow büyük ağacın tepesindedir!"],
          ["Mia's dad gets a ladder and brings Snow down.", "Mia'nın babası bir merdiven getirir ve Snow'u aşağı indirir."],
          ["Mia hugs her cat and smiles.", "Mia kedisine sarılır ve gülümser."]
        ]
      }
    ]
  }
};
