// 🔥 Kıvılcım (Kutu Oyunları, 01.01.2027): 2–4 kahramanlı kart savaşı; bilgisayara karşı ya da aynı ekranda. Kendi oyunumuz: ad, kahraman, kart, çizim bize ait.
// ELLE DÜZENLENMEZ: kaynak KuzeyKampus-OBS/kivilcim/deneme/sablon.html, `python3 yap.py` üretir. Kurallar ve denge: kivilcim/KIVILCIM.md. Stil Shadow DOM içinde.
(function () {
"use strict";
const ev = document.getElementById("kv"); if (!ev) return;
const kok = ev.attachShadow({ mode: "open" });
kok.innerHTML = "<style>" + "\n*{box-sizing:border-box;min-width:0}\n[hidden]{display:none!important}\n:host{color-scheme:dark;background:#34152f;color:#fff3e2;font:600 16px/1.4 Nunito,\"Avenir Next\",sans-serif;}\nbutton{font:inherit;font-weight:800;color:inherit;border:0;border-radius:12px;min-height:44px;padding:8px 14px;background:#5b2c52;cursor:pointer;touch-action:manipulation}\nbutton:focus-visible{outline:3px solid #ffd34d;outline-offset:2px}\n.ana{background:#ffb52e;color:#33122a}\n#sayfa{max-width:760px;position:relative;margin:auto;padding:8px 10px 14px;min-height:var(--kv-boy,min(740px,calc(100vh - 76px)));display:flex;flex-direction:column;gap:8px}\nheader{display:flex;align-items:center;gap:6px}\nh1{font-size:24px;line-height:1.05;margin:0;font-weight:900}\n#tur{flex:1;white-space:nowrap;font-size:14px;color:#e9bfd0;padding-left:4px}\nheader button{padding:6px 11px;font-size:14px}\nh2{font-size:30px;line-height:1.1;margin:0;font-weight:900}\np{margin:0}\n/* kurulum */\n#kur{display:grid;gap:12px}\n#kahramanlar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.kh{background:var(--k);border-radius:16px;overflow:hidden;border:4px solid var(--a)}\n.kh svg{display:block;width:100%;height:auto}\n.kh.yok svg{filter:grayscale(1);opacity:.45}\n.kh b{display:block;font-size:19px;padding:4px 10px 0}\n.kh i{display:block;font-style:normal;font-size:13px;line-height:1.3;padding:0 10px 6px;min-height:42px}\n.sec{display:flex}\n.sec button{flex:1 1 auto;padding:4px 2px;font-size:13px;letter-spacing:-.2px;border-radius:0;background:#0004}\n.sec button[aria-pressed=true]{background:#fff3e2;color:#33122a}\n/* masa */\n#masa{flex:1;display:flex;flex-direction:column;gap:8px}\n#rakip{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}\n.o{position:relative;background:var(--k);border:3px solid var(--a);border-radius:14px;padding:5px;display:grid;gap:3px;align-content:start}\n.o .yuz{border-radius:9px;overflow:hidden;height:74px}\n.o .yuz svg{width:100%;height:100%;display:block}\n.o.sirada{box-shadow:0 0 0 3px #ffd34d}\n.o.olu{filter:grayscale(1);opacity:.5}\n.ad{display:flex;justify-content:space-between;gap:4px;font-size:15px;font-weight:900}\n.ad small{font-size:13px;font-weight:600;opacity:.85}\n.bar{height:7px;border-radius:9px;background:#0006;overflow:hidden}.bar i{display:block;height:100%;background:#ff5b6e;transition:width .4s}\n.st{display:flex;flex-wrap:wrap;gap:2px 9px;font-size:15px;font-weight:900;align-items:center}\n.st span{display:inline-flex;align-items:center;gap:3px}.st svg{width:18px;height:18px}\n.kv{letter-spacing:1px;color:#ffd34d}.kv u{text-decoration:none;opacity:.3}\n.et{background:#fff3e2;color:#33122a;border-radius:7px;padding:0 6px;font-size:13px}\n#rakip .o:only-child{grid-template-columns:150px minmax(0,1fr);column-gap:12px;align-items:center}#rakip .o:only-child .yuz{grid-row:span 3;height:104px}\n#ben .o{grid-template-columns:78px minmax(0,1fr);column-gap:9px;align-items:center}\n#ben .yuz{grid-row:span 3;height:66px}\n.uc{position:absolute;right:8px;top:14px;font-size:30px;font-weight:900;text-shadow:0 2px 0 #000,0 0 8px #000;animation:uc 1.5s both;pointer-events:none}\n.uc+.uc{top:46px}\n@keyframes uc{from{transform:translateY(14px) scale(.6)}25%{transform:scale(1.25)}to{transform:translateY(-18px);opacity:0}}\n.sars{animation:sars .4s}@keyframes sars{25%{transform:translateX(-6px)}50%{transform:translateX(6px)}75%{transform:translateX(-4px)}}\n#orta{flex:1;min-height:196px;display:grid;grid-template-columns:118px minmax(0,1fr);gap:12px;align-items:center;background:#260d22;border-radius:16px;padding:10px}\n#yazi{display:grid;gap:8px;align-content:center}\n#yazi b{font-size:19px;line-height:1.15}\n#yazi ul{margin:0;padding:0;list-style:none;font-size:15px;line-height:1.35;display:grid;gap:3px}\n#yazi li:last-child{color:#ffd98a}\n#dugme{display:grid;gap:6px}\n.kart{position:relative;border-radius:12px;background:#fbf3e0;color:#2b2430;border:4px solid var(--a);outline:2px solid var(--k);overflow:hidden;padding:0;min-height:0;display:flex;flex-direction:column;align-items:stretch;text-align:center}\n.kart h3{margin:0;background:var(--k);color:#fff;font-size:15px;line-height:1.15;font-weight:900;padding:5px 2px;min-height:36px;display:grid;place-items:center}\n.kart .rz{display:flex;justify-content:center;padding:4px 0}.rz svg{width:42px;height:42px}\n.kart .rs svg,.kart .sahne{display:block;width:100%;height:auto;flex:none}\n.kart.ozel{border-color:#ffc83d;outline-color:#8a5a00}.kart.ozel h3{background:linear-gradient(#8a5a00,#5c3a00)}\n.kart.buzlu .sahne{filter:saturate(.3) brightness(1.15)}.kart em{position:absolute;inset:auto 0 0;background:#3b82c4;color:#fff;font:800 12px/1.2 Nunito,sans-serif;padding:3px 1px}\n#orta .kart{min-height:176px}#orta .kart p{font-size:13px;line-height:1.2;padding:0 5px 7px}#orta .rz{padding:3px 0 2px}#orta .rz svg{width:36px;height:36px}\n.ters{background:repeating-linear-gradient(45deg,#5b2c52 0 9px,#74406a 9px 18px);display:grid;place-items:center;font-size:44px;--a:#ffb52e;--k:#33122a}\n#el{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;min-height:118px;align-items:stretch}\n#el .kart{height:100%;min-height:114px;width:100%;transition:transform .15s}\n#el .kart h3{font-size:12px;letter-spacing:-.4px;overflow-wrap:anywhere;hyphens:manual;min-height:36px;padding:2px 1px}\n#el .rz{padding:1px 0}#el .rz svg{width:29px;height:29px}#el .rz.iki svg{width:25px;height:25px}\n#el .kart[aria-pressed=true]{transform:translateY(-8px);box-shadow:0 0 0 3px #ffd34d}\n#el .kart:disabled{filter:brightness(.72)}\n#el p{grid-column:1/-1;text-align:center;align-self:center;color:#e9bfd0}\n#sis{display:inline-flex;align-items:center;gap:4px;font-weight:900;font-size:14px;color:#a9ece6}#sis[hidden]{display:none}#sis svg{height:34px;width:27px;transition:opacity .4s}\n#sisac{display:flex;align-items:center;gap:12px;text-align:left;width:100%;padding:8px 14px}#sisac svg{width:44px;height:54px;flex:none}#sisac span{display:grid}#sisac i{font-style:normal;font-weight:600;font-size:14px;opacity:.85}\n#guc{width:100%;background:#ffb52e;color:#33122a}\n/* perde, kurallar */\n#perde{position:absolute;inset:0;background:#34152f;z-index:5;display:grid;place-items:center;padding:20px;overflow:auto}\n#perde>div{display:grid;gap:14px;text-align:center;width:min(100%,420px)}\n#perde svg{width:100%;border-radius:18px;display:block}\n#perde ul{margin:0;padding:12px 14px;list-style:none;text-align:left;background:#260d22;border-radius:14px;font-size:15px;display:grid;gap:4px}\ndialog{border:0;border-radius:18px;background:#fbf3e0;color:#2b2430;max-width:620px;width:calc(100% - 20px);max-height:88vh;padding:16px;color-scheme:light}\ndialog::backdrop{background:#000a}dialog h2{font-size:24px}dialog ul{padding-left:20px;margin:8px 0}dialog li{margin:5px 0}\ndialog summary{font-weight:900;font-size:17px;min-height:44px;display:flex;align-items:center;cursor:pointer}\n@media(min-width:700px){#kahramanlar{grid-template-columns:repeat(4,minmax(0,1fr))}.o .yuz{height:120px}#ben .yuz{height:78px}#orta{grid-template-columns:150px minmax(0,1fr)}#el .kart h3{font-size:15px}#rakip .o:only-child{grid-template-columns:190px minmax(0,1fr)}#rakip .o:only-child .yuz{height:130px}}\n@media(max-width:699px){#tam{display:none}}\n@media(min-width:900px) and (min-height:780px){:host(.tam) #sayfa{max-width:1060px}:host(.tam) #orta{grid-template-columns:min(230px,20vh) minmax(0,1fr);gap:24px}:host(.tam) #orta .kart p{font-size:16px;padding-bottom:12px}:host(.tam) #yazi b{font-size:26px}:host(.tam) #yazi ul{font-size:19px}:host(.tam) #el{max-width:min(860px,80vh);width:100%;margin:auto}:host(.tam) #el .rz svg{width:38px;height:38px}:host(.tam) #dugme{max-width:460px}}\n@media(min-width:900px) and (max-height:870px){:host(.tam) #rakip .o .yuz,:host(.tam) #rakip .o:only-child .yuz{height:72px}:host(.tam) #ben .yuz{height:56px}:host(.tam) #orta{grid-template-columns:148px minmax(0,1fr)}:host(.tam) #orta .kart p{font-size:13px;padding-bottom:6px}:host(.tam) #el{max-width:min(600px,72vh)}:host(.tam) #el .kart h3{font-size:13px;min-height:28px}:host(.tam) #el .rz svg{width:29px;height:29px}}\n@media(max-height:720px) and (max-width:699px){#sayfa{gap:6px;padding-top:4px}#masa{gap:6px}.o .yuz{height:54px}#rakip .o:only-child{grid-template-columns:96px minmax(0,1fr)}#rakip .o:only-child .yuz{height:64px}#ben .yuz{height:58px}#orta{min-height:190px;padding:6px 10px}}\n@media(prefers-reduced-motion:reduce){*{animation-duration:.01s!important;transition:none!important}.uc{animation:none;opacity:0}}\n" + "</style>" + "<svg style=\"position:absolute;width:0;height:0\" aria-hidden=\"true\"><defs>/*DEFS*/\n<symbol id=\"hasar\" viewBox=\"-36 -36 72 72\"><polygon points=\"0.0,-34.0 7.7,-23.8 20.0,-27.5 20.2,-14.7 32.3,-10.5 25.0,-0.0 32.3,10.5 20.2,14.7 20.0,27.5 7.7,23.8 0.0,34.0 -7.7,23.8 -20.0,27.5 -20.2,14.7 -32.3,10.5 -25.0,0.0 -32.3,-10.5 -20.2,-14.7 -20.0,-27.5 -7.7,-23.8\" fill=\"#e63d1f\" stroke=\"#7d1608\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><text x=\"0\" y=\"12\" font-size=\"34\" font-weight=\"800\" fill=\"#fff\" text-anchor=\"middle\"></text></symbol><symbol id=\"can\" viewBox=\"-36 -36 72 72\"><path d=\"M0 32Q-36 6-34-12Q-30-32-13-28Q-4-26 0-15Q4-26 13-28Q30-32 34-12Q36 6 0 32Z\" fill=\"#e8455a\" stroke=\"#8c1f33\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><text x=\"0\" y=\"12\" font-size=\"34\" font-weight=\"800\" fill=\"#fff\" text-anchor=\"middle\"></text></symbol><symbol id=\"kalkan\" viewBox=\"-36 -36 72 72\"><path d=\"M0-33Q14-24 31-24Q34 16 0 34Q-34 16-31-24Q-14-24 0-33Z\" fill=\"#3b82c4\" stroke=\"#16406b\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><text x=\"0\" y=\"12\" font-size=\"34\" font-weight=\"800\" fill=\"#fff\" text-anchor=\"middle\"></text></symbol><symbol id=\"kart\" viewBox=\"-36 -36 72 72\"><rect x=\"-31\" y=\"-27\" width=\"40\" height=\"54\" rx=\"6\" fill=\"#4c2a83\" stroke=\"#231a3a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"  transform=\"rotate(-10)\"/><rect x=\"-14\" y=\"-29\" width=\"42\" height=\"57\" rx=\"6\" fill=\"#7d4fc0\" stroke=\"#231a3a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"  transform=\"rotate(8)\"/><text x=\"6\" y=\"12\" font-size=\"34\" font-weight=\"800\" fill=\"#fff\" text-anchor=\"middle\"></text></symbol>\n<symbol id=\"tuzak\" viewBox=\"-36 -36 72 72\"><rect x=\"-25\" y=\"-33\" width=\"50\" height=\"66\" rx=\"8\" fill=\"#33122a\" stroke=\"#ffb52e\" stroke-width=\"5\"/></symbol>\n<symbol id=\"zehir\" viewBox=\"-36 -36 72 72\"><path d=\"M0-33Q27 2 24 13A24 22 0 0 1-24 13Q-27 2 0-33Z\" fill=\"#5fae3a\" stroke=\"#1f4a2a\" stroke-width=\"4\"/></symbol>\n<symbol id=\"buz2\" viewBox=\"-36 -36 72 72\"><circle r=\"33\" fill=\"#3b82c4\"/><path d=\"M0-25V25M-22-12L22 12M22-12L-22 12\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\"/></symbol>\n</defs></svg>\n<div id=\"sayfa\">\n<header><span id=\"tur\"></span><span id=\"sis\" hidden></span><button id=\"tam\">Tam ekran</button><button id=\"ses\">Sesli</button><button id=\"kural\">Kurallar</button><button id=\"yeni\" hidden>Yeni</button></header>\n<section id=\"kur\"><h2>Kim savaşıyor?</h2><p>Her kahramanın altından seç. En az iki kahraman, en az bir oyuncu gerekir.</p>\n<div id=\"kahramanlar\"></div><button id=\"sisac\"></button><button class=\"ana\" id=\"basla\">Oyuna başla</button><button id=\"devam\" hidden>Yarım kalan oyuna dön</button></section>\n<main id=\"masa\" hidden><div id=\"rakip\"></div><div id=\"orta\"><div id=\"buyukkart\"></div><div id=\"yazi\" aria-live=\"polite\"></div></div><div id=\"ben\"></div><button id=\"guc\" hidden></button><div id=\"el\"></div></main>\n</div>\n<div id=\"perde\" hidden></div>\n<dialog id=\"kitap\"><h2>Kurallar</h2><ul>\n<li><b>Amaç:</b> Ayakta kalan son kahraman kazanır.</li>\n<li><b>Sıran gelince</b> elin 5 karta tamamlanır, bir kart oynarsın.</li>\n<li><b>Kalkan</b> hasarı candan önce karşılar, en çok 8 birikir.</li>\n<li><b>Tuzak</b> kapalı durur, sana vurulunca açılır. Aynı anda en çok 1 tane olur, yenisi eskisinin yerine geçer.</li>\n<li><b>Kıvılcım:</b> Rakibin kartı canını azaltınca 1 kazanırsın, bir sırada en çok 1. Üç kıvılcımla kart yerine Büyük Gücünü kullanabilirsin.</li>\n<li><b>Zehir</b> iki sıra boyunca 1’er can götürür, kalkan durdurmaz.</li>\n<li><b>Donan</b> bir sıra bekler. Kimse üst üste iki kez donmaz.</li>\n<li>Rakibini eleyen 2 can kazanır.</li>\n<li><b>Fırtına</b> 7. turda başlar: herkes sırasının başında 1 can kaybeder.</li>\n<li><b>Özel kartlar</b> altın çerçevelidir. Her destede iki özel kart vardır, ikisi de birer tanedir.</li>\n<li><b>Hayalet Sis:</b> Masada kaybedilen canlar toplanır. Sayaç dolunca (iki kişiyle 10 can, üç kişiyle 14, dört kişiyle 18) Sis gelir ve bir kart açar. Kimseyi elemez, canı en az 1’de bırakır. İstemezsen oyundan önce kapat.</li>\n<li>İki kişilik oyunda ikinci başlayan 1 kalkanla başlar.</li></ul><div id=\"desteler\"></div><button class=\"ana\" id=\"kapat\">Kapat</button></dialog>".replace("/*DEFS*/", window.KV_RESIM || "");
const $=i=>kok.getElementById(i), bekleMs=ms=>new Promise(r=>setTimeout(r,ms));
const h=(n,m)=>['hasar',n,m], rz=(...a)=>a;
// [ad, adet, etki, açıklama, rozetler]
const K={
kul:{ad:'Kül',can:12,a:'#d9532c',k:'#5c1c14',e:'Kül’e',i:'Kül’ü',in:'Kül’ün',den:'Kül’den',soz:'En sert o vurur, bazen kendi de yanar.',guc:['Yanardağ',{h:6},'Bütün rakiplere 6 hasar ver.'],w:[0.97,1.33,1.13,1.46,1.93,4.03],d:[
['Alev Soluğu',3,{d:3},'Bir rakibe 3 hasar ver.',[['hasar',3]]],['Pençe',3,{d:2},'Bir rakibe 2 hasar ver.',[['hasar',2]]],['Kor Yağmuru',2,{h:2,oz:1},'Bütün rakiplere 2 hasar ver, kendin 1 can kaybet.',[['hasar',2]]],['Harlan',2,{d:5,oz:1},'Bir rakibe 5 hasar ver, kendin 1 can kaybet.',[['hasar',5]]],['Sıcak Kabuk',2,{s:3},'3 kalkan al.',[['kalkan',3]]],['Kızgın Pul',2,{t:'pul'},'Tuzak: Sana vurana 3 hasar.',[['tuzak','?']]],['Lav Seli',1,{lav:1,h:1},'Bütün rakiplerin kalkanını erit, sonra hepsine 1 hasar ver.',[['kalkan','×'],['hasar',1]]],['Son Kor',1,{kor:[3,6]},'3 hasar ver. Canın 4 ya da daha azsa 6 hasar ver.',[['hasar','3+']]]]},
ayaz:{ad:'Ayaz',can:11,a:'#3b82c4',k:'#14345c',e:'Ayaz’a',i:'Ayaz’ı',in:'Ayaz’ın',den:'Ayaz’dan',soz:'Kalkan kurar, rakibini dondurur.',guc:['Kutup Gecesi',{s:6,don:1},'6 kalkan al, bir rakibi dondur.'],w:[1.61,1.16,0.93,2.41,3.84,8.68],d:[
['Buz Mızrağı',3,{d:2},'Bir rakibe 2 hasar ver.',[['hasar',2]]],['Buz Duvarı',2,{s:4},'4 kalkan al.',[['kalkan',4]]],['Çığ',3,{cig:6},'Kalkanın kadar hasar ver, en çok 6. Kalkanın sende kalır.',[['hasar','?']]],['Dondur',2,{d:2,don:1},'2 hasar ver. Rakip bir sıra bekler.',[['hasar',2],['buz2','']]],['Dolu',2,{h:2,s:2},'Bütün rakiplere 2 hasar ver, 2 kalkan al.',[['hasar',2],['kalkan',2]]],['Buz Aynası',2,{t:'ayna'},'Tuzak: Sana yapılan saldırı boşa gider.',[['tuzak','?']]],['Buzluk',1,{bz:1},'Bir rakibin eline bak, bir kartını 2 sıra dondur.',[['buz2',''],['kart','1']]],['Buz Patlaması',1,{pat:2},'Kalkanını patlat: Her 2 kalkan için bütün rakiplere 1 hasar.',[['kalkan','×'],['hasar','?']]]]},
nane:{ad:'Nane',can:9,a:'#4c9a55',k:'#1f4a2a',e:'Nane’ye',i:'Nane’yi',in:'Nane’nin',den:'Nane’den',soz:'Can toplar, dikeniyle zehirler.',guc:['Bahar',{c:3,hz:1},'3 can topla, bütün rakipleri zehirle.'],w:[1.18,0.37,0.76,0.84,6.3,1.79],d:[
['Diken',3,{d:3},'Bir rakibe 3 hasar ver.',[['hasar',3]]],['Şifalı Çay',2,{c:3},'3 can topla. Canın 9’u geçmez.',[['can',3]]],['Zehirli Mantar',3,{z:1},'Bir rakibi zehirle: 2 sıra boyunca 1’er can kaybeder.',[['zehir',2]]],['Can Suyu',2,{d:2,c:1},'2 hasar ver, 1 can topla.',[['hasar',2],['can',1]]],['Kök Sal',2,{s:3,c:2},'3 kalkan al, 2 can topla.',[['kalkan',3],['can',2]]],['Dikenli Çit',2,{t:'cit'},'Tuzak: Sana vuran zehirlenir.',[['tuzak','?']]],['Kökler',1,{kok:3,em:1},'Zehirli her rakip 3 can kaybeder, sen her biri için 1 can alırsın.',[['zehir',3],['can',1]]],['Tohum',1,{toh:5},'2 sıra sonra 5 can verir. O arada bir vuruş canını azaltırsa ezilir.',[['can',5]]]]},
civa:{ad:'Cıva',can:11,a:'#7d4fc0',k:'#33205c',e:'Cıva’ya',i:'Cıva’yı',in:'Cıva’nın',den:'Cıva’dan',soz:'Kart çalar, kalkanını kapar.',guc:['Altın Formül',{kopya:1},'Bir rakibin Büyük Gücünü kullan.'],w:[0.58,0.51,0.11,0.17,0.9,9.15],d:[
['Cam Şişe',3,{d:2},'Bir rakibe 2 hasar ver.',[['hasar',2]]],['Karışım',3,{d:1,yine:1},'1 hasar ver, bir kart daha oyna.',[['hasar',1],['kart','+1']]],['El Çabukluğu',2,{cal:1},'Rakibin elinden rastgele bir kart al, hemen oyna.',[['kart','?']]],['Takas',2,{al:1},'Rakibin bütün kalkanını al. Kalkanı yoksa 3 hasar ver.',[['kalkan','?']]],['Duman',2,{s:2},'2 kalkan al.',[['kalkan',2]]],['Kukla',2,{t:'kukla'},'Tuzak: Saldırının 1’i sana, kalanı vurana.',[['tuzak','?']]],['Haraç',1,{har:1},'Her rakipten birer kart al, tek rakipten iki. Birini oyna.',[['kart','+']]],['Kopya',1,{kopyala:3},'Son sırandan beri oynanan en sert saldırıyı sen de yap. Yoksa 3 hasar ver.',[['hasar','?']]]]}
};
const AD=Object.keys(K), TUZ={pul:'Kızgın Pul',ayna:'Buz Aynası',cit:'Dikenli Çit',kukla:'Kukla'};
const karis=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- KURALLAR (ekrandan bağımsız) ---- */
let P=[],tur=0,sira=0,L=[];
const kb=c=>K[c[0]].d[c[1]], canli=()=>P.map((p,i)=>i).filter(i=>P[i].can>0), ismi=i=>K[P[i].k].ad;
const yaz=s=>L.push(s);
function kur(kad,bot){
  P=kad.map((k,i)=>({k,bot:bot[i],can:K[k].can,kal:0,kiv:0,zeh:0,don:0,muaf:0,tuz:null,aldi:0,toh:0,duy:null,el:[],at:[],d:karis(K[k].d.flatMap((c,x)=>Array.from({length:c[1]},()=>[k,x])))}));
  if(P.length==2)P[1].kal=1; tur=1;sira=0;L=[];P.forEach(cek);sisKur();
}
function cek(p){while(p.el.length<5){if(!p.d.length){p.d=karis(p.at);p.at=[];if(!p.d.length)return}p.el.push(p.d.pop())}}
function vur(p,d,kv){const k=Math.min(p.kal,d);p.kal-=k;d-=k;if(d>0){p.can-=d;p.toh=0;if(kv&&p.kiv<3&&!p.aldi){p.kiv++;p.aldi=1}}}
// kartın o anki gerçek etkisi (Son Kor, Buz Patlaması, Kopya)
let sonAd='';
function gercekE(i,e){const b=P[i];
  if(e.kor)return{d:e.kor[b.can<=4?1:0]};
  if(e.pat)return{h:b.kal/e.pat|0,patla:1};
  if(e.kopyala)return b.duy?{[b.duy.t]:b.duy.n}:{d:e.kopyala};
  return e}
const at=(p,c)=>p.at.push([c[0],c[1]]);
function uygula(S,i,j,e,gercek){
  const b=S[i],r=S[j];
  if(e.al&&!r.kal)e={d:3};
  if(gercek==1&&(e.d||e.cig||e.h)){const n=e.h||e.d||Math.min(b.kal,e.cig),t=e.h?'h':'d';S.forEach((q,x)=>{if(x!=i&&(!q.duy||n>q.duy.n||n==q.duy.n&&t=='h'))q.duy={t,n,ad:sonAd}})}
  if(e.patla)b.kal=0;
  if(e.lav)S.forEach((q,x)=>{if(x!=i)q.kal=0});
  if(e.kok)S.forEach((q,x)=>{if(x!=i&&q.can>0&&q.zeh){const k=q.kal;q.kal=0;vur(q,e.kok,1);q.kal=k;b.can=Math.min(K[b.k].can,b.can+e.em)}});
  if(e.toh)b.toh=2;
  if(e.d||e.cig){
    let d=e.d||Math.min(b.kal,e.cig);
    if(gercek&&r.tuz&&d>0){
      const t=r.tuz;r.tuz=null;yaz(`Tuzak! ${ismi(j)}: ${TUZ[t]}.`);
      if(t=='ayna'){d=0;e={...e,don:0};yaz('Saldırı boşa gitti.')}
      if(t=='kukla'){vur(b,d-1);d=1;yaz(`Vuruşun 1’i ${K[r.k].e}, kalanı ${K[b.k].e} gitti.`)}
      if(t=='cit'){b.zeh=2;yaz(`${ismi(i)} zehirlendi.`)}
      if(t=='pul'){vur(b,3);yaz(`${ismi(i)} 3 hasar aldı.`)}
    }
    vur(r,d,1);
  }
  if(e.h)S.forEach((q,x)=>{if(x!=i&&q.can>0)vur(q,e.h,1)});
  if(e.oz)b.can-=e.oz;
  if(e.s)b.kal=Math.min(8,b.kal+e.s);
  if(e.c)b.can=Math.min(K[b.k].can,b.can+e.c);
  if(e.don){if(!r.muaf){r.don=r.muaf=1;if(gercek)yaz(`${ismi(j)} dondu, bir sıra bekleyecek.`)}else if(gercek)yaz(`${ismi(j)} yeni donmuştu, bir daha donmadı.`)}
  if(e.z)r.zeh=2;
  if(e.hz)S.forEach((q,x)=>{if(x!=i)q.zeh=2});
  if(e.al){const x=r.kal;r.kal=0;b.kal=Math.min(8,b.kal+x)}
}
// sıra başı: 'oyna' | 'dondu' | 'oldu'
function siraBasi(i){const d=siraBasi0(i);sisSay();return d}
function siraBasi0(i){
  const b=P[i];
  if(b.toh&&!--b.toh){b.can=Math.min(K[b.k].can,b.can+TOHUM());yaz(`Tohum açtı: ${ismi(i)} ${TOHUM()} can aldı.`)}
  if(tur>6){b.can--;yaz(`Fırtına: ${ismi(i)} 1 can kaybetti.`)}
  if(b.zeh){b.zeh--;b.can--;yaz(`Zehir: ${ismi(i)} 1 can kaybetti.`)}
  if(b.can<=0){yaz(`${ismi(i)} elendi.`);return'oldu'}
  if(canli().length==1)return'oldu';
  if(b.don){b.don=0;yaz(`${ismi(i)} donmuş, bu sırayı bekliyor.`);return'dondu'}
  b.muaf=0;b.oyn=1;cek(b);P.forEach(p=>p.aldi=0);return'oyna';
}
const TOHUM=()=>K.nane.d[7][2].toh;
const hedefli=e=>e.bz||e.d||e.cig||e.don||e.z||e.al||e.cal;
function hedefYazi(e,j){const q=K[P[j].k];
  if(e.bz)return`${q.in} eline bak`; if(e.cal)return`${q.den} kart al`; if(e.al)return P[j].kal?`${q.in} ${P[j].kal} kalkanını al`:`${q.e} 3 vur`;
  if(e.z)return`${q.i} zehirle`; if(e.d||e.cig)return`${q.e} vur`; return`${q.i} dondur`}
const hedefler=(i,e,x,on='')=>hedefli(e)?canli().filter(j=>j!=i).map(j=>({x,e,j,yazi:on+hedefYazi(e,j)})):[{x,e,j:canli().find(j=>j!=i),yazi:on?on.slice(0,-2):e.t?'Tuzağı kur':'Oyna'}];
function gucler(i){const g=K[P[i].k].guc;
  if(!g[1].kopya)return hedefler(i,g[1],-1);
  return canli().filter(j=>j!=i).flatMap(j=>{const q=K[P[j].k].guc;return hedefler(i,q[1],-1,q[0]+': ')})}
// oynar; {tekrar, calinan, kimden}
function hamle(i,s){
  const b=P[i],once=canli().length;let c,r={};
  geri=s.at?null:{ad:s.x<0?'Büyük Güç':kb(b.el[s.x])[0],p:P.map(p=>({...p}))};buzKart=null;
  if(s.x<0){b.kiv=0;yaz(`${ismi(i)} Büyük Gücünü kullandı!`);uygula(P,i,s.j,s.e,2)}
  else{
    c=b.el.splice(s.x,1)[0];at(b,c);const ad=kb(c)[0],e=s.e;
    if(s.at){yaz(`${ismi(i)} bir kart attı.`);return r}
    if(e.cal||e.har){const l=[],ra=e.cal?[s.j]:canli().filter(j=>j!=i);if(e.har&&ra.length==1)ra.push(ra[0]);
      ra.forEach(j=>{const q=P[j];if(q.el.length)l.push({c:q.el.splice(Math.random()*q.el.length|0,1)[0],j})});
      if(l.length)r.calinan=l;yaz(e.cal?`${ismi(i)}, ${K[P[s.j].k].den} bir kart kaptı.`:`${ismi(i)} haraç topladı: ${l.length} kart.`)}
    else if(e.bz){r.buz=s.j;yaz(`${ismi(i)}, ${K[P[s.j].k].in} eline baktı.`)}
    else if(e.t){b.tuz=e.t;yaz(`${ismi(i)} masaya kapalı bir tuzak koydu.`)}
    else{yaz(`${ismi(i)}: ${ad}${hedefli(e)&&P.length>2?' → '+ismi(s.j):''}.`);sonAd=ad;const tv=P.map(p=>p.toh);uygula(P,i,s.j,e,1);ezik(tv);r.tekrar=!!e.yine}
  }
  odul(i,once);sisSay();return r;
}
const ezik=tv=>P.forEach((p,x)=>{if(tv[x]&&!p.toh)yaz(`${K[p.k].in} tohumu ezildi.`)});
// l: kapılan kartlar [{c,j}], s.q: oynanan; {buz} dönebilir
function calinan(i,l,s){
  const once=canli().length,b=P[i],r={};l.forEach(q=>at(P[q.j],q.c));
  if(!s||s.at)yaz(`${ismi(i)} kaptığı kartı attı.`);
  else if(s.e.t){b.tuz=s.e.t;yaz(`${ismi(i)} kaptığı tuzağı masaya koydu.`)}
  else{sonAd=kb(l[s.q].c)[0];yaz(`${ismi(i)} kaptığı kartı oynadı: ${sonAd}.`);const tv=P.map(p=>p.toh);if(s.e.bz)r.buz=s.j;else{uygula(P,i,s.j,s.e,1);ezik(tv)}}
  odul(i,once);sisSay();return r;
}
const calSec=(i,l)=>l.flatMap((q,n)=>hedefler(i,gercekE(i,kb(q.c)[2]),0).map(s=>({...s,q:n})));
// Buzluk: j'nin elindeki x. kart iki sıra oynanamaz
function buzla(i,j,x){const c=P[j].el[x];if(c){c[2]=2;buzKart=c;yaz(`${K[P[j].k].in} bir kartı 2 sıra dondu.`)}}
const kartDeg=c=>{const e=kb(c)[2];return(c[2]?-9:0)+(c[1]>5?2:0)+(e.d||0)+1.4*(e.h||0)+(e.cig?3:0)+.9*(e.c||0)+.7*(e.s||0)+(e.don?2:0)+(e.t||e.z||e.cal?2.4:0)+(e.yine?1.5:0)};
const buzSec=j=>P[j].el.reduce((iyi,c,x,l)=>kartDeg(c)>kartDeg(l[iyi])?x:iyi,0);
function odul(i,once){const n=once-canli().length,b=P[i];if(n>0){P.forEach((p,x)=>{if(p.can<=0&&!p.yazildi){p.yazildi=1;yaz(`${ismi(x)} elendi.`)}});if(b.can>0){b.can=Math.min(K[b.k].can,b.can+2*n);yaz(`${ismi(i)} ödül olarak 2 can aldı.`)}}}
/* Sis: masanın hayaleti. Kaybedilen canlar toplanınca gelir, bir kart açar, kimseyi elemez (canı en az 1'de bırakır) */
const SK=[
['Soğuk Nefes','Herkesten 1 can gider.',[['hasar',1]]],['Sıcak Rüzgâr','Herkes 1 can alır.',[['can',1]]],['Sis Perdesi','Herkes 2 kalkan alır.',[['kalkan',2]]],
['Taç Hırsızı','Can çubuğu en dolu olandan 3 can gider.',[['hasar',3]]],['Kalkan Avcısı','En güçlü kalkan yok olur.',[['kalkan','×']]],['Yardım Eli','Can çubuğu en boş olan 3 can alır.',[['can',3]]],['Geri Sar','Son oynanan kartın etkisi silinir.',[['kart','×']]]];
const SAY={2:10,3:14,4:18}, ALAN=['can','kal','kiv','zeh','don','muaf','tuz','toh'];
let sisli=1,SIS={ac:0,n:0,c:[],d:[]},geri=null,buzKart=null;
const sinir=()=>SAY[canli().length]||SAY[2];
const sisKur=()=>{SIS={ac:sisli,n:0,c:P.map(p=>p.can),d:[]};geri=buzKart=null};
const sisSay=()=>P.forEach((p,i)=>{const c=Math.max(0,p.can);if(SIS.c[i]>c)SIS.n+=SIS.c[i]-c;SIS.c[i]=c});
const sisVakti=()=>SIS.ac&&canli().length>1&&SIS.n>=sinir();
function sisEtki(n){ // etkisi yoksa 0
  const dolu=p=>p.can/K[p.k].can,c=canli(),uc=(f,en)=>{const v=c.map(i=>f(P[i])),m=en(...v),l=c.filter((i,x)=>v[x]==m);return l[Math.random()*l.length|0]},al=(p,k)=>p.can=Math.min(K[p.k].can,p.can+k),ver=(p,k)=>p.can=Math.max(1,p.can-k);
  const izi=()=>P.map(p=>ALAN.map(a=>p[a]).join()).join('|'),ilk=izi();let y='';
  if(n==0){c.forEach(i=>ver(P[i],1));y='Herkesten 1 can gitti.'}
  if(n==1){c.forEach(i=>al(P[i],1));y='Herkes 1 can aldı.'}
  if(n==2){c.forEach(i=>P[i].kal=Math.min(8,P[i].kal+2));y='Herkes 2 kalkan aldı.'}
  if(n==3){const i=uc(dolu,Math.max),e=P[i].can;ver(P[i],3);const e3=e-P[i].can;y=`${ismi(i)} öndeydi, ${e3} can kaybetti.`}
  if(n==4){const i=uc(p=>p.kal,Math.max);y=`${K[P[i].k].in} ${P[i].kal} kalkanı yok oldu.`;P[i].kal=0}
  if(n==5){const i=uc(dolu,Math.min),e=P[i].can;al(P[i],3);y=`${ismi(i)} gerideydi, ${P[i].can-e} can aldı.`}
  if(n==6&&geri){c.forEach(i=>ALAN.forEach(a=>P[i][a]=geri.p[i][a]));if(buzKart)buzKart[2]=0;y=`${geri.ad} hiç oynanmamış gibi oldu.`}
  if(ilk==izi()&&!(n==6&&buzKart))return 0;yaz(`Sis: ${SK[n][0]}!`);yaz(y);return 1}
// Sis gelir; açtığı kartın numarası (etkili kart yoksa -1)
function sisGel(){SIS.n=0;let k=-1;for(let q=0;q<14&&k<0;q++){if(!SIS.d.length)SIS.d=karis(SK.map((_,x)=>x));const n=SIS.d.pop();if(sisEtki(n))k=n}geri=buzKart=null;SIS.c=P.map(p=>Math.max(0,p.can));return k}
const kazanan=i=>{const c=canli();return c.length==1?c[0]:c.length?-1:i};

/* bilgisayar oyuncusu: yalnız masada görüneni kullanır */
const deger=(p,w)=>p.can<=0?-7:p.can+w[1]*p.kal+w[2]*p.kiv-w[3]*p.zeh-(p.don?w[4]:0)+(p.toh?1.8:0);
const kop=p=>({k:p.k,can:p.can,kal:p.kal,kiv:p.kiv,zeh:p.zeh,don:p.don,muaf:p.muaf,aldi:p.aldi,tuz:p.tuz,toh:p.toh});
function dusun(i,sec){
  const w=K[P[i].k].w,ra=canli().filter(j=>j!=i),tb=P.map(p=>deger(p,w)),f=P.map(()=>1);let en=-1e9,iyi=null;
  if(ra.length>1){const o=ra.reduce((t,k)=>t+Math.max(1,tb[k]),0)/ra.length;ra.forEach(k=>f[k]=Math.min(1.6,Math.max(.6,Math.max(1,tb[k])/o))*(.75+Math.random()*.5))}
  for(const s of sec){const e=s.e;let v;
    if(e.t)v=P[i].tuz?-9:w[5];else if(e.cal)v=2.2;else if(e.har)v=2.9;else if(e.bz)v=2.4+.25*w[4]/3;
    else{const T=P.map(kop);uygula(T,i,s.j,e);if(T[i].can<=0)continue;v=deger(T[i],w)-tb[i];
      for(const k of ra)v+=w[0]*(tb[k]-deger(T[k],w))*(T[k].can>0?f[k]:1.2);
      if((e.d||e.cig)&&P[s.j].tuz)v-=.9;if(e.yine)v+=2}
    v+=Math.random()*.35;if(v>en){en=v;iyi=s}}
  return iyi}
const kartSec=i=>P[i].el.flatMap((c,x)=>c[2]?[]:hedefler(i,gercekE(i,kb(c)[2]),x));
const botSec=(i,ilk)=>dusun(i,[...kartSec(i),...(ilk&&P[i].kiv>2?gucler(i):[])])||{x:Math.max(0,P[i].el.findIndex(c=>!c[2])),at:1,e:{}};
const sonraki=()=>{geri=buzKart=null;const b=P[sira];if(b.oyn){b.oyn=0;b.duy=null}b.el.forEach(c=>{if(c[2])c[2]--});sira++;if(sira>=P.length){sira=0;tur++}};
// ekransız deneme: aynı kurallarla n oyun
const SG={t:0};
function deneme(kad,n,bak){const g={};kad.forEach(k=>g[k]=0);let T=0;
  for(let q=0;q<n;q++){kur(karis([...kad]),kad.map(()=>1));let k=-1,say=0;
    while(k<0&&say++<900){const i=sira;L=[];
      if(P[i].can>0){const d=siraBasi(i);k=kazanan(i);
        if(k<0&&d=='oyna'){let ilk=1,tek=1;while(tek&&P[i].el.length){const r=hamle(i,botSec(i,ilk));ilk=0;tek=r.tekrar&&P[i].can>0;
          if(r.calinan)Object.assign(r,calinan(i,r.calinan,dusun(i,calSec(i,r.calinan))));if(r.buz!=null)buzla(i,r.buz,buzSec(r.buz));
          k=kazanan(i);if(k>=0)break}}
        if(k<0&&sisVakti()){const n=sisGel();if(n>=0)SG[n]=(SG[n]||0)+1;SG.t++}
        if(bak)bak(P)}
      if(k<0)sonraki()}
    g[P[k].k]++;T+=tur}
  return{g,tur:T/n}}

/* ---- SES ---- */
let sesli=1,ac;
function ses(t){if(!sesli)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const z=ac.currentTime;
  const n=(f,g,s,d,v=.16,tip='triangle')=>{const o=ac.createOscillator(),a=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,z+s);o.frequency.exponentialRampToValueAtTime(g,z+s+d);a.gain.setValueAtTime(v,z+s);a.gain.exponentialRampToValueAtTime(.001,z+s+d);o.connect(a).connect(ac.destination);o.start(z+s);o.stop(z+s+d)};
  ({kart:()=>n(520,700,0,.07,.08),vur:()=>{n(190,45,0,.25,.3,'square');n(90,40,.02,.3,.3)},kalkan:()=>{n(420,400,0,.25);n(840,800,.03,.3,.08)},can:()=>[523,659,784].forEach((f,x)=>n(f,f,x*.09,.2,.12)),tuzak:()=>{n(300,900,0,.14,.12,'sawtooth');n(900,200,.14,.25,.12,'sawtooth')},sis:()=>{n(330,520,0,.45,.12,'sine');n(520,247,.4,.7,.12,'sine');n(262,392,.15,.9,.05,'sine')},guc:()=>{n(110,880,0,.5,.2,'sawtooth');n(80,40,.45,.6,.35)},bitti:()=>[523,659,784,1047,784,1047].forEach((f,x)=>n(f,f,x*.14,.3,.15))})[t]()}catch(e){}}

/* ---- EKRAN ---- */
let sisAn=0,oyun=0,bakan=0,secili=null,coz=null,liste=[],ortaKart=null,gizli=0,ozet=[],onceki=null,ayar={kul:'o',ayaz:'b',nane:'y',civa:'y'},kayit=null,sonGor={};
const ikon=(t,n='')=>`<svg viewBox="-36 -36 72 72"><use href="#${t}" x="-36" y="-36" width="72" height="72"/><text y="11" font-size="31" font-weight="900" fill="#fff" text-anchor="middle">${n}</text></svg>`;
const sahne=(k,x)=>`<svg class="sahne" viewBox="0 0 372 290"><use href="#s-${k}-${x}"/></svg>`;
const yuz=(k,kes)=>kes?`<svg viewBox="20 20 250 180" preserveAspectRatio="xMidYMid slice"><use href="#s-${k}-${k=='kul'?0:1}"/></svg>`:sahne(k,k=='kul'?0:1);
const renk=k=>`style="--a:${K[k].a};--k:${K[k].k}"`;
const cins=c=>(c[1]>5?' ozel':'')+(c[2]?' buzlu':'');
const kartIc=(c,uzun)=>{const q=kb(c);return`<h3>${q[0].replace('Çabukluğu','Çabuk\u00ADluğu')}</h3>${sahne(...c)}<div class="rz${q[4].length>1?' iki':''}">${q[4].map(r=>ikon(...r)).join('')}</div>${uzun?`<p>${q[3]}</p>`:''}`};
const sisKart=n=>`<div class="kart" style="--a:#7fd6cf;--k:#17474d"><h3>${SK[n][0]}</h3>${sahne('sis',n)}<div class="rz">${SK[n][2].map(r=>ikon(...r)).join('')}</div><p>${SK[n][1]}</p></div>`;
const insanlar=()=>P.filter(p=>!p.bot).length;
function oyuncu(i,ben){const p=P[i],k=K[p.k],eski=onceki&&onceki[i];let uc='';
  if(eski){const d=p.can-eski.can,s=p.kal-eski.kal;if(d)uc+=`<div class="uc" style="color:${d<0?'#ff8080':'#8ff0a0'}">${d>0?'+':'−'}${Math.abs(d)}</div>`;if(s)uc+=`<div class="uc" style="color:#9fd0ff">${s>0?'+':'−'}${Math.abs(s)}</div>`}
  return`<div class="o${i==sira?' sirada':''}${p.can<=0?' olu':''}${eski&&p.can<eski.can?' sars':''}" ${renk(p.k)}><div class="yuz">${yuz(p.k,1)}</div><div class="ad">${k.ad}<small>${p.can<=0?'elendi':p.bot?'bilgisayar':ben&&insanlar()==1?'sen':''}</small></div><div class="bar"><i style="width:${Math.max(0,p.can)/k.can*100}%"></i></div><div class="st"><span>${ikon('can')}${Math.max(0,p.can)}</span><span>${ikon('kalkan')}${p.kal}</span><span class="kv" title="Kıvılcım" aria-label="${p.kiv} kıvılcım">${'✦'.repeat(p.kiv)}<u>${'✦'.repeat(3-p.kiv)}</u></span>${p.tuz?`<span class="et">${ben&&!gizli?'Tuzak: '+TUZ[p.tuz]:'Tuzak'}</span>`:''}${p.zeh?`<span class="et">Zehir ${p.zeh}</span>`:''}${p.don?'<span class="et">Dondu</span>':''}${p.toh?`<span class="et">Tohum ${p.toh}</span>`:''}</div>${uc}</div>`}
function ciz(){
  $('tur').textContent=`${tur}. tur`;$('tur').style.color=tur>6?'#ffb52e':'';
  const sn=sinir(),sv=Math.min(SIS.n,sn);$('sis').hidden=!SIS.ac;$('sis').title=`Sis ${sn-sv} can kaybı sonra gelir`;$('sis').innerHTML=`<svg viewBox="0 0 200 250" style="opacity:${sisAn?1:.6+.4*sv/sn}"><use href="#z-sg"/></svg><span>${sv}/${sn}</span>`;
  $('rakip').innerHTML=P.map((p,i)=>i==bakan?'':oyuncu(i)).join('');$('ben').innerHTML=oyuncu(bakan,1);onceki=P.map(kop);
  const benim=coz&&!P[sira].bot;
  const el=benim&&coz.calik?coz.calik.map(q=>q.c):benim&&coz.buz!=null?P[coz.buz].el:P[bakan].el;
  $('el').innerHTML=P[bakan].can<=0?'<p>Elendin, savaşı izliyorsun.</p>':gizli?'<p>Kartlar gizli.</p>':el.map((c,x)=>`<button class="kart${cins(c)}" ${renk(c[0])} data-x="${x}" aria-pressed="${secili===x}" ${benim&&!c[2]?'':'disabled'}>${kartIc(c)}${c[2]?`<em>${c[2]} sıra buzda</em>`:''}</button>`).join('');
  const g=benim&&coz.guc;$('guc').hidden=!g;if(g)$('guc').textContent=`Büyük Güç: ${K[P[bakan].k].guc[0]}`;
  let k=ortaKart,html='';
  const bas=sisAn?'Sis geldi!':!benim?`${ismi(sira)} oynuyor`:coz.calik?(coz.calik.length>1?'Kaptığın kartlardan birini seç':'Bu kartı kaptın!'):coz.buz!=null?`${K[P[coz.buz].k].in} eli: dondurulacak kartı seç`:coz.tekrar?'Bir kart daha oyna':'Sıra sende, bir kart seç';
  if(benim&&secili!==null){
    const guc=secili==='g',c=guc?null:el[secili],e=c&&kb(c)[2];
    liste=guc?gucler(sira):coz.buz!=null?[{x:secili,yazi:'Bu kartı dondur'}]:coz.calik?hedefler(sira,gercekE(sira,e),0).map(s=>({...s,q:secili})):hedefler(sira,gercekE(sira,e),secili);
    if(!guc&&coz.buz==null)liste.push({x:secili,at:1,e:{},yazi:'Oynamadan at'});
    k=guc?{guc:P[bakan].k}:{c};
    const oldu=liste.find(s=>s.e&&s.e.oz&&P[sira].can<=s.e.oz),g=e&&!(coz.buz!=null)&&gercekE(sira,e);
    const simdi=!g||g===e?'':e.kopyala?`Şu an: ${P[sira].duy?P[sira].duy.ad+', '+P[sira].duy.n+' hasar'+(g.h?' (herkese)':''):g.d+' hasar'}`:`Şu an: ${g.h!=null?'herkese '+g.h:g.d} hasar`;
    html=`${coz.calik||coz.buz!=null?`<b>${bas}</b>`:''}${simdi?`<p>${simdi}</p>`:''}${oldu?'<p>Dikkat: Bu kart seni de eler.</p>':''}<div id="dugme">${liste.map((s,x)=>`<button data-s="${x}" class="${s.at?'':'ana'}">${s.yazi}</button>`).join('')}</div>`;
  }else html=`<b>${bas}</b>`+(benim&&(coz.calik||coz.buz!=null)?'':`<ul>${(benim&&!coz.tekrar?ozet:L).slice(-5).map(s=>`<li>${s}</li>`).join('')}</ul>`);
  $('yazi').innerHTML=html;
  $('buyukkart').innerHTML=k&&k.sis!=null?sisKart(k.sis):!k?'<div class="kart ters">✦</div>':k.ters?'<div class="kart ters">?</div>':k.guc?`<div class="kart" ${renk(k.guc)}><h3>${K[k.guc].guc[0]}</h3><div class="rs">${yuz(k.guc)}</div><p>${K[k.guc].guc[2]}</p></div>`:`<div class="kart${cins([...k.c].slice(0,2))}" ${renk(k.c[0])}>${kartIc(k.c,1)}</div>`;
}
function insanSec(o){return new Promise(r=>{coz={...o,r};secili=o.calik&&o.calik.length==1?0:null;ciz()})}
function verSec(s){const c=coz;coz=null;secili=null;c.r(s)}
function perde(html,dugmeler){return new Promise(r=>{$('perde').innerHTML=`<div>${html}${dugmeler.map((d,x)=>`<button data-p="${x}" class="${x?'':'ana'}">${d}</button>`).join('')}</div>`;$('perde').hidden=false;$('perde').onclick=e=>{const b=e.target.closest('[data-p]');if(b){$('perde').hidden=true;ses('kart');r(+b.dataset.p)}}})}
function goster(oncesi,c){ // hamleden sonra: kart, ses
  const e=c&&c.c?kb(c.c)[2]:{};ortaKart=c&&!P[sira].bot?c:e.t?{ters:1}:c;
  const az=P.some((p,i)=>p.can<oncesi[i].can||p.kal<oncesi[i].kal);
  ses(c&&c.sis!=null?'sis':L.some(s=>s.startsWith('Tuzak!'))?'tuzak':c&&c.guc?'guc':az?'vur':P.some((p,i)=>p.can>oncesi[i].can)?'can':P.some((p,i)=>p.kal>oncesi[i].kal)?'kalkan':'kart');ciz()}
async function sisSahne(biriktir){L=[];const b=P.map(kop),n=sisGel();if(n<0)return 0;sisAn=1;gizli=insanlar()>1?1:0;goster(b,{sis:n});biriktir(L);return 1}
async function don(no){
  const dur=()=>no!=oyun, biriktir=s=>P.forEach((p,i)=>{if(i!=sira)(sonGor[i]=sonGor[i]||[]).push(...s)});
  for(;;){
    const i=sira;let k=-1;
    if(P[i].can>0){
      sakla();const p=P[i];L=[];
      if(insanlar()>1)gizli=1;else bakan=P.findIndex(q=>!q.bot);
      const a=P.map(kop),d=siraBasi(i);k=kazanan(i);
      if(L.length){goster(a);biriktir(L);await bekleMs(1900);if(dur())return}
      if(k<0&&d=='oyna'){
        if(!p.bot&&insanlar()>1){
          const g=(sonGor[i]||[]).slice(-9);
          await perde(`<h2>Telefonu ${K[p.k].e} ver</h2>${yuz(p.k)}${g.length?`<ul>${g.map(s=>`<li>${s}</li>`).join('')}</ul>`:''}`,[`${K[p.k].ad} benim, kartlarımı aç`]);
          if(dur())return;bakan=i;gizli=0;onceki=null}
        ozet=sonGor[i]||[];sonGor[i]=[];let ilk=1,tek=1;
        while(tek&&p.el.length){
          if(p.bot){ciz();await bekleMs(900);if(dur())return}
          const s=p.bot?botSec(i,ilk):await insanSec({guc:ilk&&p.kiv>2,tekrar:!ilk});if(dur())return;
          const b=P.map(kop),c=s.x<0?{guc:p.k}:{c:p.el[s.x]};L=[];ilk=0;
          const r=hamle(i,s);goster(b,s.at?null:c);biriktir(L);await bekleMs(p.bot?2300:1500);if(dur())return;
          if(r.calinan){
            const t=p.bot?dusun(i,calSec(i,r.calinan)):await insanSec({calik:r.calinan});if(dur())return;
            const b2=P.map(kop);L=[];const kk=t&&!t.at?r.calinan[t.q].c:null;r.buz=calinan(i,r.calinan,t).buz;goster(b2,kk&&{c:kk});biriktir(L);await bekleMs(p.bot?2400:1500);if(dur())return}
          if(r.buz!=null){
            const x=p.bot?buzSec(r.buz):(await insanSec({buz:r.buz})).x;if(dur())return;
            const b3=P.map(kop);L=[];buzla(i,r.buz,x);goster(b3,ortaKart);ses('kalkan');biriktir(L);await bekleMs(p.bot?1800:1200);if(dur())return}
          k=kazanan(i);tek=k<0&&r.tekrar&&p.can>0;
        }
        if(insanlar()>1&&!p.bot){gizli=1;ciz()}
      }
    }
    if(k>=0){ses('bitti');sil();ciz();const z=P[k],kim=insanlar()==1&&!z.bot?'Kazandın!':`${K[z.k].ad} kazandı!`;
      const r=await perde(`<h2>${kim}</h2>${yuz(z.k)}<p>${tur} tur sürdü, ${K[z.k].in} ${z.can>0?z.can:0} canı kaldı.</p>`,['Bir el daha','Kahraman değiştir']);if(dur())return;
      return r?kurulum():yeni(1)}
    if(sisVakti()&&await sisSahne(biriktir)){await bekleMs(3200);sisAn=0;if(dur())return}
    sonraki();
  }
}
/* kayıt: sıranın başı */
function sakla(){kayit={v:1,P,tur,sira,SIS};kayit=JSON.parse(JSON.stringify(kayit));try{localStorage.setItem('kk-kivilcim-v1',JSON.stringify(kayit))}catch(e){}}
function sil(){kayit=null;try{localStorage.removeItem('kk-kivilcim-v1')}catch(e){}}
function oku(){try{const k=JSON.parse(localStorage.getItem('kk-kivilcim-v1'));return k&&k.v==1?k:null}catch(e){return null}}
function masayiAc(){oyun++;sisAn=0;coz=null;secili=null;ortaKart=null;onceki=null;sonGor={};gizli=insanlar()>1?1:0;bakan=P.findIndex(p=>!p.bot);$('kur').hidden=true;$('masa').hidden=false;$('yeni').hidden=false;$('perde').hidden=true;ciz();if(!ev.classList.contains("tam"))ev.scrollIntoView();don(oyun)}
function yukle(k){({P,tur,sira}=k);geri=buzKart=null;SIS=k.SIS||{ac:0,n:0,c:P.map(p=>p.can),d:[]};L=[];masayiAc()}
let sonSira=null;
function yeni(rovans){let k=AD.filter(k=>ayar[k]!='y');if(rovans&&sonSira)k=[...sonSira.slice(1),sonSira[0]];else karis(k);sonSira=k;kur(k,k.map(x=>ayar[x]=='b'));if(window.KK_SAY)KK_SAY('olay/kivilcim/'+k.length+(k.some(x=>ayar[x]=='b')?'-bilgisayar':'-arkadas'),'Kıvılcım başladı');masayiAc()}
function kurulum(){oyun++;$('kur').hidden=false;$('masa').hidden=true;$('yeni').hidden=true;$('perde').hidden=true;$('tur').textContent='';$('sis').hidden=true;$('sisac').innerHTML=`<svg viewBox="0 0 200 250" style="opacity:${sisli?1:.35}"><use href="#z-sg"/></svg><span><b>Hayalet Sis: ${sisli?'açık':'kapalı'}</b><i>Canlar azaldıkça gelir, masayı karıştırır.</i></span>`;$('sisac').setAttribute('aria-pressed',!!sisli);$('devam').hidden=!oku();
  $('kahramanlar').innerHTML=AD.map(k=>`<div class="kh ${ayar[k]=='y'?'yok':''}" ${renk(k)}>${yuz(k)}<b>${K[k].ad}</b><i>${K[k].soz}</i><div class="sec">${[['o','Oyuncu'],['b','Bilgisayar'],['y','Yok']].map(([v,t])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${ayar[k]==v}">${t}</button>`).join('')}</div></div>`).join('');
  const v=Object.values(ayar);$('basla').disabled=v.filter(x=>x!='y').length<2||!v.includes('o');$('basla').style.opacity=$('basla').disabled?.45:1}
$('kahramanlar').onclick=e=>{const b=e.target.closest('[data-k]');if(b){ayar[b.dataset.k]=b.dataset.v;ses('kart');kurulum()}};
try{sisli=localStorage.getItem('kk-kivilcim-sis')==='0'?0:1}catch(e){}
$('sisac').onclick=()=>{sisli^=1;ses('kart');try{localStorage.setItem('kk-kivilcim-sis',sisli)}catch(e){}kurulum()};
$('basla').onclick=()=>{ses('kart');yeni()};$('devam').onclick=()=>{const k=oku();if(k){k.P.forEach(p=>ayar[p.k]=p.bot?'b':'o');sonSira=k.P.map(p=>p.k);yukle(k)}};
$('el').onclick=e=>{const b=e.target.closest('[data-x]');if(b&&coz){secili=secili===+b.dataset.x?null:+b.dataset.x;ses('kart');ciz()}};
$('guc').onclick=()=>{secili=secili==='g'?null:'g';ses('kart');ciz()};
$('yazi').onclick=e=>{const b=e.target.closest('[data-s]');if(b&&coz)verSec(liste[+b.dataset.s])};
const sesYaz=()=>$('ses').textContent=sesli?'Sesli':'Sessiz';
try{sesli=localStorage.getItem('kk-kivilcim-ses')==='0'?0:1}catch(e){}sesYaz();
$('ses').onclick=()=>{sesli^=1;sesYaz();try{localStorage.setItem('kk-kivilcim-ses',sesli)}catch(e){}};
const tamEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
function tamYap(a){ev.classList.toggle('tam',a);document.documentElement.classList.toggle('tam-ekranda',a);$('tam').textContent=a?'Tam ekrandan çık':'Tam ekran'}
const tamKapat=()=>{if(tamEl())try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}tamYap(false)};
$('tam').onclick=()=>{if(ev.classList.contains('tam'))return tamKapat();tamYap(true);const f=ev.requestFullscreen||ev.webkitRequestFullscreen;if(f)try{const s=f.call(ev);if(s&&s.catch)s.catch(()=>{})}catch(e){}};
for(const t of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(t,()=>{if(!tamEl())tamYap(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!tamEl()&&ev.classList.contains('tam')&&!$('kitap').open)tamKapat()});
$('kural').onclick=()=>$('kitap').showModal();$('kapat').onclick=()=>$('kitap').close();
let emin=0;$('yeni').onclick=()=>{if(emin){emin=0;$('yeni').textContent='Yeni';kurulum()}else{emin=1;$('yeni').textContent='Çıkılsın mı?';setTimeout(()=>{emin=0;$('yeni').textContent='Yeni'},2500)}};
$('desteler').innerHTML=`<details><summary>Sis: 7 kart</summary><ul>${SK.map(c=>`<li><b>${c[0]}:</b> ${c[1]}</li>`).join('')}</ul></details>`+AD.map(k=>`<details><summary>${K[k].ad}: ${K[k].can} can, 16 kart</summary><ul>${K[k].d.map(c=>`<li><b>${c[0]}${c[1]>1?' ×'+c[1]:' (özel)'}:</b> ${c[3]}</li>`).join('')}<li><b>Büyük Güç, ${K[k].guc[0]}:</b> ${K[k].guc[2]}</li></ul></details>`).join('');
kurulum();
})();
