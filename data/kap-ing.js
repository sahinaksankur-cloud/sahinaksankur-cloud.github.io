// 🖐 Eşini Kap İngilizce kartları (28.12.2026). Her satır bir aile, "|" ile ayrılan her parça ayrı kart ve birbirinin eşidir (resim de kart olur).
// esa "Türkçesi | kelime | kelime | 🖼" · zit "kelime=Türkçesi | zıddı=Türkçesi" · resim, tanim "kelime=Türkçesi | karşılığı | 🖼"
// gecmis "fiil=Türkçesi | geçmişi" · tr "kelime | Türkçesi | 🖼". "hot~🥵": resim o kelimenin yerine geçer.
// Kural: aynı dilimde iki satır birbirine eş ya da zıt sayılabilecek kelime taşımaz (masada ikinci bir doğru cevap çıkmasın).
// Birbirine benzeyenler alt alta durur: şaşırtmaca kartları yakın satırlardan gelir.
window.KAP_ING = {
  kolay: [
    { ad: "Eş Anlamlı", tur: "esa", satir: `
başlamak | begin | start
büyük | big | large
mutlu | happy | glad | 😀
hızlı | fast | quick
kapatmak | shut | close
konuşmak | speak | talk | 🗣️
zor | difficult | hard
akıllı | clever | smart
hasta | ill | sick | 🤒
küçük | small | little
hediye | gift | present | 🎁
fotoğraf | photo | picture | 📷
film | film | movie | 🎬
dükkân | shop | store | 🏪
şeker | sweets | candy | 🍬
tatil | holiday | vacation | 🏖️
sonbahar | autumn | fall | 🍂
bitirmek | finish | end
kızgın | angry | mad | 😡
güzel | beautiful | pretty
üzgün | sad | unhappy | 😢
çocuk | child | kid
anne | mother | mum
baba | father | dad
harika | wonderful | amazing
yanlış | wrong | incorrect | ❌
doğru | right | correct | ✅
sessiz | quiet | silent | 🤫
taş | stone | rock
yol | road | street | 🛣️` },
    { ad: "Zıt Anlamlı", tur: "zit", satir: `
hot~🥵=sıcak | cold~🥶=soğuk
big=büyük | small=küçük
fast=hızlı | slow=yavaş
happy~😀=mutlu | sad~😢=üzgün
day~🌞=gündüz | night~🌃=gece
open~🔓=açık | closed~🔒=kapalı
clean=temiz | dirty=kirli
rich~🤑=zengin | poor=fakir
early=erken | late=geç
up~⬆️=yukarı | down~⬇️=aşağı
love~❤️=sevmek | hate=nefret etmek
buy=satın almak | sell=satmak
win=kazanmak | lose=kaybetmek
push=itmek | pull=çekmek
question~❓=soru | answer=cevap
strong~💪=güçlü | weak=zayıf
wet=ıslak | dry=kuru
full=dolu | empty=boş
cheap=ucuz | expensive=pahalı
young~👶=genç | old~👴=yaşlı
always=her zaman | never=asla
near=yakın | far=uzak
first=ilk | last=son
inside=içeride | outside=dışarıda
beautiful=güzel | ugly=çirkin
black~⬛=siyah | white~⬜=beyaz
easy=kolay | difficult=zor
begin=başlamak | finish=bitirmek` },
    { ad: "Kelime ve Resmi", tur: "resim", satir: `
apple=elma | 🍎
pear=armut | 🍐
banana=muz | 🍌
grapes=üzüm | 🍇
lemon=limon | 🍋
cat=kedi | 🐱
dog=köpek | 🐶
horse=at | 🐴
cow=inek | 🐮
fish=balık | 🐟
bird=kuş | 🐦
rabbit=tavşan | 🐰
lion=aslan | 🦁
monkey=maymun | 🐵
sun=güneş | ☀️
moon=ay | 🌙
star=yıldız | ⭐
tree=ağaç | 🌳
flower=çiçek | 🌸
car=araba | 🚗
bus=otobüs | 🚌
plane=uçak | ✈️
train=tren | 🚆
house=ev | 🏠
book=kitap | 📖
key=anahtar | 🔑
egg=yumurta | 🥚
bread=ekmek | 🍞
milk=süt | 🥛
cake=pasta | 🍰
shoe=ayakkabı | 👟
hat=şapka | 🎩
ear=kulak | 👂
nose=burun | 👃
hand=el | ✋` },
    { ad: "Fiilin Geçmişi", tur: "gecmis", satir: `
go=gitmek | went
see~👀=görmek | saw
eat~🍽️=yemek | ate
drink~🥤=içmek | drank
come=gelmek | came
give=vermek | gave
take=almak | took
have=sahip olmak | had
make=yapmak | made
do=yapmak, etmek | did
say=söylemek | said
get=almak, elde etmek | got
write~✍️=yazmak | wrote
run~🏃=koşmak | ran
swim~🏊=yüzmek | swam
sing~🎤=şarkı söylemek | sang
sit=oturmak | sat
buy~🛒=satın almak | bought
tell=anlatmak | told
find=bulmak | found
think~🤔=düşünmek | thought
know=bilmek | knew
sleep~😴=uyumak | slept
speak=konuşmak | spoke
meet=buluşmak | met
drive~🚗=araba kullanmak | drove` },
    { ad: "Kelime ve Türkçesi", tur: "tr", satir: `
bridge | köprü | 🌉
river | nehir
mountain | dağ | 🏔️
sea | deniz | 🌊
rain | yağmur | 🌧️
snow | kar | ❄️
school | okul | 🏫
student | öğrenci
friend | arkadaş
family | aile | 👪
city | şehir | 🏙️
village | köy
door | kapı | 🚪
window | pencere
table | masa
money | para | 💰
month | ay
food | yemek
sister | kız kardeş
brother | erkek kardeş
hungry | aç
tired | yorgun
tiger | kaplan | 🐯
bear | ayı | 🐻
sheep | koyun | 🐑
chicken | tavuk | 🐔
mouse | fare | 🐭
ant | karınca | 🐜
penguin | penguen | 🐧
orange | portakal | 🍊
tomato | domates | 🍅
potato | patates | 🥔
onion | soğan | 🧅
leaf | yaprak | 🍃
rose | gül | 🌹
spoon | kaşık | 🥄
bag | çanta | 👜
bed | yatak | 🛏️
phone | telefon | 📱
pencil | kurşun kalem | ✏️
ring | yüzük | 💍` },
    { ad: "Kelime ve Tanımı", tur: "tanim", satir: `
doctor=doktor | helps sick people | 👨‍⚕️
teacher=öğretmen | helps students learn | 👩‍🏫
kitchen=mutfak | you cook here
bedroom=yatak odası | you sleep here
library=kütüphane | you borrow books here
umbrella=şemsiye | keeps you dry in the rain | ☂️
fridge=buzdolabı | keeps food cold
clock=saat | shows the time | 🕒
winter=kış | the coldest season
summer=yaz | the hottest season
Monday=pazartesi | the day after Sunday
breakfast=kahvaltı | the first meal of the day
pilot=pilot | flies a plane | 👨‍✈️
farmer=çiftçi | grows food | 👨‍🌾
baby=bebek | a very young child | 👶
key=anahtar | opens a door | 🔑
scissors=makas | you cut paper with them | ✂️
glasses=gözlük | help you see better | 👓
airport=havaalanı | planes land here
bakery=fırın | sells bread
elephant=fil | a grey animal with a trunk | 🐘
dentist=diş hekimi | looks after your teeth
chair=sandalye | you sit on it | 🪑
rabbit=tavşan | has long ears and eats carrots | 🐰
bee=arı | an insect that makes honey | 🐝
cow=inek | an animal that gives milk | 🐮
penguin=penguen | a bird that swims but can't fly | 🐧
candle=mum | gives light when it burns | 🕯️
banana=muz | a long yellow fruit | 🍌` }
  ],
  orta: [
    { ad: "Eş Anlamlı", tur: "esa", satir: `
satın almak | buy | purchase | 🛒
yardım etmek | help | assist
cevap | answer | reply
ünlü | famous | well-known
tehlikeli | dangerous | risky
garip | strange | weird
önemli | important | significant
yorgun | tired | exhausted
izin vermek | allow | permit
tamir etmek | repair | fix | 🔧
berbat | terrible | awful
yeterli | enough | sufficient
seçmek | choose | select
zıplamak | jump | leap
ağlamak | cry | weep | 😭
korkmuş | afraid | scared | 😱
sinir bozucu | annoying | irritating
sık sık | often | frequently
nadiren | rarely | seldom
belki | maybe | perhaps
neredeyse | almost | nearly
kurtarmak | rescue | save
meslek | job | occupation
kibar | polite | courteous
lezzetli | delicious | tasty | 😋
pahalı | expensive | costly
saklamak | hide | conceal
toplamak | collect | gather
mahvetmek | destroy | ruin
sahip olmak | own | possess
gerçekleşmek | happen | occur
bütün | entire | whole
misafir | guest | visitor` },
    { ad: "Zıt Anlamlı", tur: "zit", satir: `
accept=kabul etmek | refuse=reddetmek
arrive=varmak | depart=ayrılmak
brave=cesur | cowardly=korkak
increase~📈=artmak | decrease~📉=azalmak
ancient=çok eski | modern=modern
lend=ödünç vermek | borrow=ödünç almak
generous=cömert | stingy=cimri
success=başarı | failure=başarısızlık
deep=derin | shallow=sığ
sharp=keskin | blunt=kör, kesmeyen
guilty=suçlu | innocent=suçsuz
polite=kibar | rude=kaba
permanent=kalıcı | temporary=geçici
public=herkese açık | private=özel
safe=güvenli | dangerous~☠️=tehlikeli
lazy=tembel | hard-working=çalışkan
remember=hatırlamak | forget=unutmak
wide=geniş | narrow=dar
smooth=pürüzsüz | rough=pürüzlü
friend=dost | enemy=düşman
import=ithal etmek | export=ihraç etmek
maximum=en çok | minimum=en az
optimist=iyimser | pessimist=kötümser
attack=saldırmak | defend=savunmak
majority=çoğunluk | minority=azınlık
build=inşa etmek | destroy=yıkmak
appear=ortaya çıkmak | disappear=kaybolmak` },
    { ad: "Kelime ve Resmi", tur: "resim", satir: `
umbrella=şemsiye | ☂️
scissors=makas | ✂️
carrot=havuç | 🥕
mushroom=mantar | 🍄
strawberry=çilek | 🍓
pineapple=ananas | 🍍
cherry=kiraz | 🍒
watermelon=karpuz | 🍉
corn=mısır | 🌽
cheese=peynir | 🧀
turtle=kaplumbağa | 🐢
snail=salyangoz | 🐌
frog=kurbağa | 🐸
snake=yılan | 🐍
bee=arı | 🐝
butterfly=kelebek | 🦋
spider=örümcek | 🕷️
duck=ördek | 🦆
owl=baykuş | 🦉
whale=balina | 🐳
shark=köpek balığı | 🦈
dolphin=yunus | 🐬
candle=mum | 🕯️
rainbow=gökkuşağı | 🌈
volcano=yanardağ | 🌋
ship=gemi | 🚢
helicopter=helikopter | 🚁
tractor=traktör | 🚜
bicycle=bisiklet | 🚲
lock=kilit | 🔒
glasses=gözlük | 👓
crown=taç | 👑
drum=davul | 🥁
violin=keman | 🎻
snowman=kardan adam | ⛄
tent=çadır | ⛺
camel=deve | 🐫` },
    { ad: "Fiilin Geçmişi", tur: "gecmis", satir: `
bring=getirmek | brought
teach~👩‍🏫=öğretmek | taught
catch=yakalamak | caught
fight~🥊=dövüşmek | fought
choose=seçmek | chose
lose=kaybetmek | lost
leave=ayrılmak | left
feel=hissetmek | felt
fall=düşmek | fell
hide=saklamak | hid
break=kırmak | broke
steal=çalmak | stole
wake~⏰=uyanmak | woke
wear=giymek | wore
throw=fırlatmak | threw
grow=büyümek | grew
blow~🌬️=üflemek | blew
draw=çizmek | drew
fly=uçmak | flew
ride~🚴=binmek | rode
rise=yükselmek | rose
shake=sallamak | shook
build~🏗️=inşa etmek | built
spend=harcamak | spent
lend=ödünç vermek | lent
send=göndermek | sent
keep=saklamak, tutmak | kept
hold=tutmak | held
win~🏆=kazanmak | won
begin=başlamak | began
forget=unutmak | forgot
freeze~🥶=donmak | froze` },
    { ad: "Kelime ve Türkçesi", tur: "tr", satir: `
environment | çevre
knowledge | bilgi
experience | deneyim
advice | tavsiye
opportunity | fırsat
responsibility | sorumluluk
decision | karar
solution | çözüm
health | sağlık
freedom | özgürlük
truth | gerçek
lie | yalan
dream | rüya
fear | korku | 😨
hope | umut
law | yasa
war | savaş
peace | barış | 🕊️
science | bilim
weather | hava durumu
customer | müşteri
education | eğitim
secret | sır | 🤫
promise | söz vermek
mistake | hata
habit | alışkanlık
goat | keçi | 🐐
turkey | hindi | 🦃
bull | boğa | 🐂
wolf | kurt | 🐺
fox | tilki | 🦊
deer | geyik | 🦌
parrot | papağan | 🦜
lizard | kertenkele | 🦎
crab | yengeç | 🦀
cucumber | salatalık | 🥒
peanut | yer fıstığı | 🥜
coconut | hindistan cevizi | 🥥
peach | şeftali | 🍑
sunflower | ayçiçeği | 🌻
hammer | çekiç | 🔨
torch | el feneri | 🔦
envelope | zarf | ✉️
calendar | takvim | 📅` },
    { ad: "Kelime ve Tanımı", tur: "tanim", satir: `
passenger=yolcu | a person travelling in a vehicle
witness=tanık | someone who saw a crime
neighbour=komşu | lives next door to you
deadline=son teslim tarihi | the last time to finish something
recipe=yemek tarifi | instructions for cooking
thief=hırsız | steals things
volunteer=gönüllü | works without being paid
orphan=yetim | a child with no parents
desert=çöl | a dry place covered with sand | 🏜️
island=ada | land with water all around it | 🏝️
author=yazar | writes books
ceiling=tavan | the top part of a room
century=yüzyıl | a hundred years
decade=on yıl | ten years
receipt=fiş | shows what you paid | 🧾
luggage=bagaj | bags you travel with | 🧳
audience=seyirciler | people watching a show
souvenir=hatıra eşyası | reminds you of a trip
earthquake=deprem | the ground shakes
drought=kuraklık | a long time without rain
nightmare=kâbus | a frightening dream
blind=görme engelli | unable to see
deaf=işitme engelli | unable to hear
vegetarian=vejetaryen | eats no meat
referee=hakem | controls a football match
employer=işveren | gives people jobs
giraffe=zürafa | the tallest animal | 🦒
owl=baykuş | a bird that hunts at night | 🦉
kangaroo=kanguru | carries its baby in a pouch | 🦘
camel=deve | an animal with a hump | 🐫
cactus=kaktüs | a plant with sharp spines | 🌵
onion=soğan | makes you cry when you cut it | 🧅
hammer=çekiç | you hit nails with it | 🔨
compass=pusula | shows you where north is | 🧭
thermometer=termometre | measures temperature | 🌡️` }
  ],
  ileri: [
    { ad: "Eş Anlamlı", tur: "esa", satir: `
azaltmak | reduce | diminish
geçici | temporary | provisional
bol | abundant | plentiful
hayati | crucial | vital
kesin, doğru | accurate | precise
kaçınılmaz | inevitable | unavoidable
kısa ve öz | concise | succinct
inatçı | stubborn | obstinate
çalışkan | diligent | industrious
kapsamlı | comprehensive | thorough
konuşkan | talkative | loquacious
düşmanca | hostile | antagonistic
belirsiz | vague | unclear
engellemek | hinder | impede
başarmak | achieve | accomplish
kolaylaştırmak | facilitate | make easier
vurgulamak | emphasize | stress
saf, kolay kanan | naive | gullible
kanıt | proof | evidence
yasaklamak | prohibit | ban | 🚫
hızlandırmak | accelerate | speed up
acımasız | ruthless | merciless
yetkin | competent | capable
övmek | praise | commend | 👏
tahmin etmek | predict | forecast
sürdürmek | maintain | sustain
değiştirmek | alter | modify
çürütmek | refute | disprove
endişeli | anxious | apprehensive
cesur | courageous | valiant
gizli | covert | secret
terk etmek | abandon | desert
hızlı | rapid | swift` },
    { ad: "Zıt Anlamlı", tur: "zit", satir: `
scarce=kıt | abundant=bol
expand=genişlemek | contract=daralmak
hostile=düşmanca | friendly=dostça
voluntary=isteğe bağlı | compulsory=zorunlu
praise=övmek | criticize=eleştirmek
transparent=saydam | opaque=ışık geçirmez
ascend=yükselmek | descend=alçalmak
humble=alçakgönüllü | arrogant=kibirli
flexible=esnek | rigid=katı
abstract=soyut | concrete=somut
conceal=gizlemek | reveal=açığa çıkarmak
superficial=yüzeysel | profound=derin
artificial=yapay | natural=doğal
reluctant=isteksiz | eager=istekli
unite=birleştirmek | divide=bölmek
inferior=daha aşağı | superior=üstün
interior=iç | exterior=dış
prosperity=refah | poverty=yoksulluk
acquit=aklamak | convict=suçlu bulmak
accelerate=hızlanmak | decelerate=yavaşlamak
objective=nesnel | subjective=öznel
vertical~↕️=dikey | horizontal~↔️=yatay
explicit=açıkça belirtilen | implicit=örtük
deteriorate=kötüleşmek | improve=iyileşmek
predecessor=öncel | successor=ardıl
prohibit=yasaklamak | permit=izin vermek
retain=elde tutmak | discard=atmak
cautious=tedbirli | reckless=pervasız
lengthy=uzun | brief=kısa
barren=çorak | fertile=verimli
novice=acemi | expert=uzman` },
    { ad: "Kelime ve Resmi", tur: "resim", satir: `
anchor=çapa | ⚓
hedgehog=kirpi | 🦔
squirrel=sincap | 🐿️
peacock=tavus kuşu | 🦚
lobster=ıstakoz | 🦞
octopus=ahtapot | 🐙
scorpion=akrep | 🦂
swan=kuğu | 🦢
bat=yarasa | 🦇
eagle=kartal | 🦅
leopard=leopar | 🐆
rhinoceros=gergedan | 🦏
crocodile=timsah | 🐊
microscope=mikroskop | 🔬
telescope=teleskop | 🔭
compass=pusula | 🧭
scales=terazi | ⚖️
magnet=mıknatıs | 🧲
syringe=şırınga | 💉
bricks=tuğlalar | 🧱
stethoscope=stetoskop | 🩺
hourglass=kum saati | ⏳
gear=dişli çark | ⚙️
shield=kalkan | 🛡️
swords=kılıçlar | ⚔️
jigsaw=yapboz | 🧩
parachute=paraşüt | 🪂
satellite=uydu | 🛰️
abacus=abaküs | 🧮
fountain=çeşme, fıskiye | ⛲
cactus=kaktüs | 🌵
clover=yonca | 🍀
chestnut=kestane | 🌰
aubergine=patlıcan | 🍆
garlic=sarımsak | 🧄
tornado=hortum | 🌪️
thread=iplik | 🧵` },
    { ad: "Fiilin Geçmişi", tur: "gecmis", satir: `
seek=aramak | sought
weave=dokumak | wove
tread=basmak, ayak basmak | trod
cling=sıkıca tutunmak | clung
fling=savurmak | flung
bind=bağlamak | bound
wind=sarmak, kurmak | wound
grind=öğütmek | ground
forbid=yasaklamak | forbade
flee=kaçmak | fled
shrink=küçülmek, çekmek | shrank
spring=fırlamak | sprang
sting~🐝=sokmak (arı) | stung
swear=yemin etmek | swore
tear=yırtmak | tore
withdraw=geri çekmek | withdrew
undergo=geçirmek, maruz kalmak | underwent
overcome=üstesinden gelmek | overcame
foresee=öngörmek | foresaw
mislead=yanıltmak | misled
breed=üremek, yetiştirmek | bred
creep=sürünmek | crept
sweep~🧹=süpürmek | swept
weep~😭=ağlamak | wept
sink=batmak | sank
stride=uzun adımlarla yürümek | strode
arise=ortaya çıkmak | arose
withstand=dayanmak | withstood` },
    { ad: "Kelime ve Türkçesi", tur: "tr", satir: `
consequence | sonuç
evidence | kanıt
assumption | varsayım
conscience | vicdan
consciousness | bilinç
inheritance | miras
justice | adalet
prejudice | önyargı
revolution | devrim
evolution | evrim
persuade | ikna etmek
neglect | ihmal etmek
hesitate | tereddüt etmek
compromise | uzlaşma
sacrifice | fedakârlık
gratitude | minnettarlık
patience | sabır
perception | algı
tendency | eğilim
dignity | onur
integrity | dürüstlük
resilience | dayanıklılık
ambition | hırs
debt | borç
treaty | antlaşma
threat | tehdit
obstacle | engel
contradiction | çelişki
imagination | hayal gücü
curiosity | merak
famine | kıtlık
raccoon | rakun | 🦝
otter | su samuru | 🦦
sloth | tembel hayvan | 🦥
cricket | cırcır böceği | 🦗
ladybird | uğur böceği | 🐞
caterpillar | tırtıl | 🐛
wheat | buğday | 🌾
paper clip | ataç | 📎
razor | ustura | 🪒
wrench | İngiliz anahtarı | 🔧
chains | zincir | ⛓️
trophy | kupa | 🏆
broom | süpürge | 🧹
sponge | sünger | 🧽
bow and arrow | ok ve yay | 🏹` },
    { ad: "Kelime ve Tanımı", tur: "tanim", satir: `
archaeologist=arkeolog | studies ancient remains
hypothesis=hipotez | an idea to be tested
bankrupt=iflas etmiş | unable to pay debts
bilingual=iki dilli | speaks two languages fluently
ambiguous=iki anlamlı | having more than one meaning
autobiography=özyaşam öyküsü | the story of your own life
sceptical=kuşkucu | doubting that something is true
inevitable=kaçınılmaz | certain to happen
predecessor=öncel | the person before you in a job
consensus=görüş birliği | general agreement
plagiarism=intihal | copying someone else's work
nostalgia=geçmişe özlem | missing the past
altruism=özgecilik | caring about others first
procrastinate=ertelemek | to keep putting off work
extinct=soyu tükenmiş | died out as a species
obsolete=modası geçmiş | out of date, no longer used
epidemic=salgın | a fast-spreading disease
sibling=kardeş | a brother or sister
insomnia=uykusuzluk | trouble sleeping
hospitable=konuksever | kind to guests
paradox=paradoks | a statement that contradicts itself
bias=yanlılık | an unfair preference
illiterate=okuma yazma bilmeyen | unable to read or write
monopoly=tekel | one company controls the market
refugee=mülteci | forced to leave their country
octopus=ahtapot | a sea animal with eight arms | 🐙
scorpion=akrep | has a sting at the end of its tail | 🦂
hedgehog=kirpi | a small animal covered with spines | 🦔
bat=yarasa | the only mammal that can fly | 🦇
microscope=mikroskop | makes tiny things look bigger | 🔬
parachute=paraşüt | slows your fall from a plane | 🪂
hourglass=kum saati | measures time with sand | ⏳
magnet=mıknatıs | attracts iron | 🧲
satellite=uydu | goes round a planet | 🛰️
abacus=abaküs | an old tool for counting | 🧮` }
  ]
};
