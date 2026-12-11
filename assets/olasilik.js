// 🎲 Olasılık Adası (11.12.2026): altıgen haritada zar ve olasılık oyunu. Saldırı yok, ticaret var.
// Kurallar kullanıcıyla birlikte yazıldı; hiçbir kutu oyununun kopyası değil (harita, kurallar, çizimler bizim).
// Resim/ses dosyası yok; harita SVG ile, sesler Web Audio ile kodla üretilir. Sen + 3 bilgisayar. Sunucu yok.
// Kayıt: kk-olasilik-v1 → { oyun (süren oyun), istat: { oyun, kazanma }, ses: { efekt, dalga } }
(function () {
  "use strict";
  const kok = document.getElementById("oa");
  if (!kok) return;
  const KAYIT = "kk-olasilik-v1";
  const ROWS = 7, COLS = 9, R = 37, W = Math.sqrt(3) * R, OX = 36, OY = 40, VW = 618, VH = 414;
  const RES = ["tugla", "tas", "demir", "odun"];
  const AD = { tugla: "Tuğla", tas: "Taş", demir: "Demir", odun: "Odun", altin: "Altın", isci: "İşçi" };
  const EM = { tugla: "🧱", tas: "🪨", demir: "⛏️", odun: "🌲", altin: "🪙", isci: "👷" };
  const YER = { tugla: "Tuğla ocağı", tas: "Taş ocağı", demir: "Demir madeni", odun: "Orman", l: "Boş arazi", w: "Wonder arazisi", gol: "Göl", pazar: "Pazar", darp: "Darphane" };
  const PROB = n => 6 - Math.abs(7 - n);
  const FIYAT = n => ({ 2: 1, 12: 1, 3: 2, 11: 2, 4: 3, 10: 3, 5: 4, 9: 4 })[n] || 5;
  const NUMS = [2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 10, 10, 10, 11, 11, 11, 12];
  const MAL = { yol: { tugla: 1, odun: 1 }, arazi: { tugla: 1, odun: 1, tas: 1 }, koy: { tas: 2, tugla: 1, odun: 1 }, sehir: { demir: 2, tas: 2, altin: 1 } };
  const ISCI = { yol: 0, arazi: 1, maden: 2, koy: 2, sehir: 3, wonder: 5 };
  const WONDER_ALTIN = 15, DEPO = 5, BOT_TAKAS = 3; // 11.12.2026 kullanıcı: zorlaştır → wonder 15🪙, bilgisayar turda en çok 3 kasa takası
  const OYUNCU = [{ ad: "Sen", renk: "#2f6fd0" }, { ad: "Kartal", renk: "#d9453b" }, { ad: "Tilki", renk: "#2f9e64" }, { ad: "Baykuş", renk: "#8e4ec6" }];
  const N = ROWS * COLS;
  const rc = i => [Math.floor(i / COLS), i % COLS];
  const NB = [];
  for (let i = 0; i < N; i++) {
    const [r, c] = rc(i);
    const d = r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]];
    NB.push(d.map(([a, b]) => [r + a, c + b]).filter(([a, b]) => a >= 0 && a < ROWS && b >= 0 && b < COLS).map(([a, b]) => a * COLS + b));
  }
  const XY = i => { const [r, c] = rc(i); return [OX + W * (c + 0.5 * (r % 2)), OY + R * 1.5 * r]; };
  const karis = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const zar = () => 1 + (Math.random() * 6 | 0);
  const say = (y, a) => { if (window.KK_SAY) window.KK_SAY(y, a); };
  const oku = () => { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } };
  const yaz = k => { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} };

  let O = null, sec = -1, bekle = false, zeminId = null, perde = null;
  let kasaV = "tugla", kasaA = "altin"; // kasadaki seçim, takastan sonra da kalır

  // ---------- Sesler (11.12.2026, kullanıcı: "oyunda ses de olmalı") — dosya yok, Web Audio ile üretilir ----------
  // Kayıt: kk-olasilik-v1 → ses: { efekt, dalga }. Ses bağlamı ilk dokunuşta açılır (iPhone). Bilgisayarın hamleleri daha kısık.
  const SES = (() => {
    let c = null, ana = null, dalga = null;
    const ayar = () => oku().ses || { efekt: true, dalga: true };
    function ac() {
      if (!c) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; c = new AC(); ana = c.createGain(); ana.gain.value = 0.5; ana.connect(c.destination); try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} }
      if (c.state === "suspended" && !document.hidden) c.resume();
      return c;
    }
    let kis = 1;
    function ton(f, f2, bas, sure, ses, tip) {
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + bas;
      o.type = tip || "sine"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses * kis, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
      o.connect(g); g.connect(ana); o.start(t); o.stop(t + sure + 0.05);
    }
    function gur(bas, sure, ses, frek, q) {
      const n = Math.floor(c.sampleRate * sure), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      f.type = "bandpass"; f.frequency.value = frek; f.Q.value = q || 1.2; g.gain.value = ses * kis;
      s.buffer = b; s.connect(f); f.connect(g); g.connect(ana); s.start(c.currentTime + bas);
    }
    const nota = (l, ad, sure, ses, tip) => l.forEach((f, i) => ton(f, 0, i * ad, sure, ses, tip || "triangle"));
    const EF = {
      tik: () => ton(1300, 900, 0, 0.05, 0.1, "triangle"),
      // zar: bardakta sallanma + masaya iki zarın düşüşü
      zar: () => { for (let k = 0; k < 7; k++) gur(k * 0.045 + Math.random() * 0.02, 0.03, 0.35, 2200 + Math.random() * 1500, 4); gur(0.38, 0.05, 0.6, 900, 2); gur(0.47, 0.04, 0.45, 1100, 2); ton(220, 140, 0.38, 0.08, 0.15); },
      urun: () => nota([988, 1319], 0.07, 0.25, 0.1, "sine"),
      yol: () => { [0, 0.16].forEach(b => { gur(b, 0.06, 0.55, 700, 3); ton(260, 160, b, 0.09, 0.2); }); },
      al: () => { gur(0, 0.08, 0.5, 400, 2); ton(150, 90, 0, 0.16, 0.25); nota([659, 880], 0.09, 0.22, 0.12); },
      kur: () => { gur(0, 0.07, 0.45, 450, 2); ton(170, 100, 0, 0.14, 0.22); },
      koy: () => nota([523, 659, 784], 0.08, 0.25, 0.13),
      sehir: () => { nota([392, 523, 659, 784, 1047], 0.07, 0.3, 0.12); gur(0, 0.1, 0.3, 500, 2); },
      takas: () => { ton(1568, 0, 0, 0.25, 0.08); ton(2093, 0, 0.08, 0.35, 0.08); gur(0, 0.05, 0.2, 5000, 3); },
      teklif: () => { [0, 0.18].forEach(b => { gur(b, 0.05, 0.6, 350, 2); ton(140, 100, b, 0.07, 0.2); }); },
      sira: () => { ton(784, 0, 0, 0.18, 0.09); ton(1175, 0, 0.12, 0.3, 0.09); },
      kazan: () => { nota([523, 659, 784, 1047, 784, 1047, 1319], 0.12, 0.35, 0.14); nota([262, 330, 392], 0.36, 0.5, 0.08, "sine"); },
      kaybet: () => nota([523, 466, 415, 349], 0.2, 0.4, 0.11)
    };
    function cal(ad, bot) { if (!ayar().efekt || !ac()) return; kis = bot ? 0.45 : 1; try { EF[ad](); } catch (e) {} kis = 1; }
    // Ada: arkada çok hafif deniz dalgası (yavaşça kabarıp çekilen gürültü)
    function dalgaBasla() {
      if (dalga || !ayar().dalga || !ac()) return;
      const n = c.sampleRate * 4, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      let son = 0; for (let i = 0; i < n; i++) { son = (son + 0.04 * (Math.random() * 2 - 1)) / 1.04; d[i] = son * 3; }
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
      s.buffer = b; s.loop = true; f.type = "lowpass"; f.frequency.value = 700; g.gain.value = 0.06;
      l.frequency.value = 0.11; lg.gain.value = 0.05; l.connect(lg); lg.connect(g.gain);
      s.connect(f); f.connect(g); g.connect(ana); s.start(); l.start(); dalga = [s, l];
    }
    function dalgaDur() { if (dalga) { dalga.forEach(x => { try { x.stop(); } catch (e) {} }); dalga = null; } }
    document.addEventListener("visibilitychange", () => { if (!c) return; if (document.hidden) c.suspend(); else c.resume(); });
    const dugmeler = () => { const a = ayar(); return `<button class="oa-btn" data-a="ses-efekt" aria-pressed="${a.efekt}">${a.efekt ? "🔊 Ses açık" : "🔇 Ses kapalı"}</button> <button class="oa-btn" data-a="ses-dalga" aria-pressed="${a.dalga}">🌊 Dalga ${a.dalga ? "açık" : "kapalı"}</button>`; };
    function degis(ne) { const k = oku(), a = ayar(); a[ne] = !a[ne]; k.ses = a; yaz(k); if (ne === "dalga") { if (a.dalga) dalgaBasla(); else dalgaDur(); } else if (a.efekt) cal("tik"); }
    return { cal, ac, dalgaBasla, dugmeler, degis };
  })();

  // ---------- Stil ----------
  const st = document.createElement("style");
  st.textContent = `
.oa-izgara{display:grid;grid-template-columns:minmax(0,1fr) 290px;grid-template-areas:"h p" "l p";gap:0 14px;align-items:start}
.oa-harita{grid-area:h;margin-bottom:10px}.oa-izgara>aside{grid-area:p}.oa-logk{grid-area:l}
@media(max-width:860px){.oa-izgara{grid-template-columns:1fr;grid-template-areas:"h" "p" "l"}}
.oa-harita svg{width:100%;height:auto;display:block;touch-action:manipulation;user-select:none}
.oa-harita [data-i]{cursor:pointer}
.oa-kutu{border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin-bottom:10px;background:var(--surface)}
.oa-kutu h3{margin:0 0 6px;font-size:14px}
.oa-oy{display:flex;align-items:center;gap:6px;font-size:13px;padding:4px 6px;border-radius:8px;flex-wrap:wrap}
.oa-oy.aktif{background:var(--accent-soft)}
.oa-oy b{min-width:52px}
.oa-nokta{width:11px;height:11px;border-radius:50%;display:inline-block;flex:none}
.oa-btn{font:inherit;font-size:13px;padding:6px 10px;border-radius:9px;border:1px solid var(--border);background:var(--surface);color:var(--text);cursor:pointer;margin:4px 4px 0 0}
.oa-btn.ana{background:var(--accent);color:var(--accent-text);border-color:var(--accent)}
.oa-btn:disabled{opacity:.45;cursor:default}
.oa-ust{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;font-size:14px}
.oa-zar{font-size:34px;line-height:1;letter-spacing:2px}
.oa-fiyat{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px;font-size:13px}.oa-fiyat span{background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:4px 8px;white-space:nowrap}@media(max-width:600px){.oa-fiyat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px;font-size:12px}.oa-fiyat span{padding:3px 6px;white-space:normal}.oa-fiyat small{display:none}}.oa-fiyat span.yeter{border-color:#2f9e64;box-shadow:inset 0 0 0 1px #2f9e64}.oa-fiyat small{color:var(--muted)}
.oa-mesaj{flex:1;min-width:220px;background:var(--accent-soft);border-radius:10px;padding:8px 12px}
.oa-lg{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:3px 0}
.oa-lg small{color:var(--muted)}
.oa-log{font-size:12.5px;color:var(--muted);margin:0;padding-left:16px}
.oa-log li{margin:2px 0}
.oa-sec{font-size:13px}
.oa-sec select{font:inherit;font-size:13px;padding:3px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text)}
.oa-not{font-size:12.5px;color:var(--muted);margin:4px 0 0}
.oa-perde{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:50;padding:16px}
.oa-perde>div{background:var(--surface);color:var(--text);border-radius:16px;padding:20px;max-width:400px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.3)}
.oa-giris{text-align:center;padding:10px 0}
.oa-giris ul{text-align:left;max-width:560px;margin:10px auto;font-size:14px;line-height:1.6}
@keyframes oaNabiz{50%{stroke-opacity:.2}}
.oa-aday{animation:oaNabiz 1.1s ease-in-out infinite}
`;
  document.head.appendChild(st);

  // ---------- Çizimler (dokular 58 px'lik altıgene göre, küçültülerek kullanılır) ----------
  let tohum = 1;
  const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  const hex = (x, y, r) => [0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 180 * (60 * i - 30); return (x + r * Math.cos(a)).toFixed(1) + "," + (y + r * Math.sin(a)).toFixed(1); }).join(" ");
  const zemin = renk => `<rect x="-60" y="-60" width="120" height="120" fill="${renk}"/>`;
  function tugla() {
    let o = zemin("#F0B89A");
    for (let r = 0; r < 10; r++) { const y = -60 + r * 13, off = r % 2 ? 13 : 0; for (let c = -1; c < 5; c++) o += `<rect x="${-60 + c * 27 + off}" y="${y}" width="25" height="11" rx="1.5" fill="${r % 3 ? "#C8623E" : "#B4532F"}"/>`; }
    return o;
  }
  function kaya(taban, renkler, parilti) {
    let o = zemin(taban);
    [[-28, -30], [10, -36], [34, -8], [-38, 6], [-14, 30], [24, 28], [0, -4]].forEach(([x, y], i) => {
      const s = 10 + rnd() * 6, c = renkler[i % renkler.length];
      o += `<polygon points="${x - s},${y + s * .6} ${x - s * .6},${y - s * .5} ${x + s * .2},${y - s * .8} ${x + s},${y - s * .1} ${x + s * .7},${y + s * .7}" fill="${c}"/><polygon points="${x - s * .6},${y - s * .5} ${x + s * .2},${y - s * .8} ${x},${y - s * .1}" fill="#fff" opacity=".25"/>`;
      if (parilti) o += `<circle cx="${x + s * .3}" cy="${y + s * .15}" r="2.2" fill="${parilti}"/><circle cx="${x - s * .35}" cy="${y + s * .3}" r="1.6" fill="${parilti}"/>`;
    });
    return o;
  }
  function orman() {
    let o = zemin("#A9D18E");
    [[-30, -34], [0, -42], [28, -30], [-42, -4], [40, 0], [-26, 26], [2, 34], [30, 30], [-12, -14], [16, -12]].forEach(([x, y], i) => {
      o += `<rect x="${x - 2}" y="${y + 6}" width="4" height="7" fill="#7A4E2A"/><polygon points="${x - 10},${y + 8} ${x},${y - 14} ${x + 10},${y + 8}" fill="${i % 2 ? "#3B6D11" : "#4F8A1E"}"/><polygon points="${x - 7},${y - 1} ${x},${y - 18} ${x + 7},${y - 1}" fill="${i % 2 ? "#4F8A1E" : "#639922"}"/>`;
    });
    return o;
  }
  function cimen() {
    let o = zemin("#F3E3B8");
    for (let i = 0; i < 12; i++) { const x = -45 + rnd() * 90, y = -38 + rnd() * 76; o += `<path d="M${x - 4} ${y}l2 -6M${x} ${y}v-8M${x + 4} ${y}l-2 -6" stroke="#B9A56A" stroke-width="1.6" stroke-linecap="round" fill="none"/>`; }
    return o;
  }
  function gol() {
    let o = zemin("#9CCBEF");
    for (let i = 0; i < 6; i++) { const y = -30 + i * 12, x = -30 + (i % 2) * 14; o += `<path d="M${x} ${y}q6 -5 12 0t12 0t12 0" stroke="#E6F1FB" stroke-width="1.8" fill="none" stroke-linecap="round"/>`; }
    return o;
  }
  function tapinak() {
    let o = zemin("#CECBF6") + `<polygon points="-30,-14 0,-32 30,-14" fill="#534AB7"/><rect x="-30" y="-14" width="60" height="5" fill="#534AB7"/>`;
    for (let i = 0; i < 4; i++) o += `<rect x="${-25 + i * 15}" y="-7" width="6" height="28" fill="#7F77DD"/>`;
    return o + `<rect x="-34" y="21" width="68" height="6" fill="#534AB7"/>`;
  }
  function pazar(darp) {
    let o = zemin(darp ? "#F7D28B" : "#F4C0D1");
    if (darp) {
      [[-14, 6], [10, -4], [0, 18], [18, 16]].forEach(([x, y]) => { o += `<ellipse cx="${x}" cy="${y}" rx="13" ry="5" fill="#BA7517"/><ellipse cx="${x}" cy="${y - 3}" rx="13" ry="5" fill="#EF9F27"/><ellipse cx="${x}" cy="${y - 3}" rx="7" ry="2.5" fill="#FAC775"/>`; });
      return o;
    }
    [[-18, -6], [18, 8]].forEach(([x, y]) => {
      o += `<rect x="${x - 16}" y="${y}" width="32" height="18" fill="#D4537E"/>`;
      for (let i = 0; i < 4; i++) o += `<polygon points="${x - 16 + i * 8},${y} ${x - 12 + i * 8},${y - 12} ${x - 8 + i * 8},${y}" fill="${i % 2 ? "#FBEAF0" : "#993556"}"/>`;
      o += `<rect x="${x - 16}" y="${y - 14}" width="32" height="3" fill="#72243E"/>`;
    });
    return o;
  }
  function doku(x) {
    if (x.tip === "m") return x.res === "tugla" ? tugla() : x.res === "tas" ? kaya("#D9D6CB", ["#A9A79E", "#8A887F", "#B8B6AD"]) : x.res === "demir" ? kaya("#8FA3B8", ["#4E5A68", "#5F6B78", "#3F4A57"], "#D7E4F2") : orman();
    return x.tip === "l" ? cimen() : x.tip === "w" ? tapinak() : x.tip === "gol" ? gol() : pazar(x.tip === "darp");
  }
  function pul(x, y, n) {
    const sik = n >= 6 && n <= 8, rk = sik ? "#A32D2D" : "#2C2C2A", p = PROB(n);
    let o = `<circle cx="${x}" cy="${y}" r="14" fill="#FFF8EC" stroke="#444441" stroke-opacity=".35"/><text x="${x}" y="${y - 2.5}" text-anchor="middle" dominant-baseline="central" style="font:600 13px system-ui,sans-serif;fill:${rk}">${n}</text>`;
    for (let i = 0; i < p; i++) o += `<circle cx="${(x - (p - 1) * 1.9 + i * 3.8).toFixed(1)}" cy="${y + 7.5}" r="1.25" fill="${rk}"/>`;
    return o;
  }
  // Yapılar (oyuncu renginde)
  const BEYAZ = "#ffffff";
  const cadir = (x, y, s, k) => `<polygon points="${x - 14 * s},${y + 10 * s} ${x},${y - 12 * s} ${x + 14 * s},${y + 10 * s}" fill="${k}" stroke="#fff" stroke-width="1"/><polygon points="${x - 4 * s},${y + 10 * s} ${x},${y + 2 * s} ${x + 4 * s},${y + 10 * s}" fill="${BEYAZ}"/>`;
  const ev = (x, y, s, k) => `<rect x="${x - 8 * s}" y="${y - 4 * s}" width="${16 * s}" height="${12 * s}" fill="${k}"/><polygon points="${x - 11 * s},${y - 4 * s} ${x},${y - 13 * s} ${x + 11 * s},${y - 4 * s}" fill="${k}"/><rect x="${x - 2.5 * s}" y="${y + 2 * s}" width="${5 * s}" height="${6 * s}" fill="${BEYAZ}"/>`;
  const koy = (x, y, s, k) => ev(x - 11 * s, y + 3 * s, s, k) + ev(x + 11 * s, y + s, s * .9, k);
  function sehir(x, y, s, k) {
    let o = `<rect x="${x - 21 * s}" y="${y - 5 * s}" width="${12 * s}" height="${17 * s}" fill="${k}"/><rect x="${x - 7 * s}" y="${y - 18 * s}" width="${14 * s}" height="${30 * s}" fill="${k}"/><polygon points="${x - 7 * s},${y - 18 * s} ${x},${y - 26 * s} ${x + 7 * s},${y - 18 * s}" fill="${k}"/><rect x="${x + 9 * s}" y="${y - 10 * s}" width="${12 * s}" height="${22 * s}" fill="${k}"/>`;
    [[-17, 0], [-3, -12], [-3, -3], [13, -5], [13, 3]].forEach(([a, b]) => { o += `<rect x="${x + a * s}" y="${y + b * s}" width="${4 * s}" height="${4 * s}" fill="${BEYAZ}"/>`; });
    return o;
  }
  const yolCiz = (x1, y1, x2, y2, k) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k}" stroke-width="7" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="1.3" stroke-dasharray="4 4"/>`;
  function mini(tip, res, id) {
    tohum = 11;
    return `<svg viewBox="-40 -40 80 80" width="30" height="30" aria-hidden="true"><defs><clipPath id="oa-lg${id}"><polygon points="${hex(0, 0, 38)}"/></clipPath></defs><g clip-path="url(#oa-lg${id})"><g transform="scale(.66)">${doku({ tip, res })}</g></g></svg>`;
  }

  // ---------- Harita ----------
  function harita() {
    for (let deneme = 0; deneme < 5000; deneme++) {
      const t = new Array(N).fill(null), id = (r, c) => r * COLS + c;
      t[id(3, 4)] = { tip: "gol" };
      [[2, 4], [2, 5], [4, 4], [4, 5]].forEach(([r, c]) => { t[id(r, c)] = { tip: "w" }; });
      t[id(3, 0)] = { tip: "pazar" }; t[id(3, 8)] = { tip: "darp" };
      let L = 0;
      for (const i of karis([...Array(N).keys()].filter(i => !t[i]))) {
        if (L >= 24) break;
        if (NB[i].filter(j => t[j] && t[j].tip === "l").length > 1) continue;
        t[i] = { tip: "l" }; L++;
      }
      if (L < 24) continue;
      const ms = [...Array(N).keys()].filter(i => !t[i]);
      if (ms.length !== 32) continue;
      ms.forEach(i => { t[i] = { tip: "m" }; });
      if (t.some((x, i) => x.tip === "l" && NB[i].filter(j => t[j].tip === "m").length < 2)) continue;
      const ty = karis(ms.map((_, k) => RES[k % 4]));
      let ok = false;
      for (let a = 0; a < 200 && !ok; a++) {
        const ns = karis(NUMS.slice());
        ms.forEach((i, k) => { t[i].res = ty[k]; t[i].num = ns[k]; });
        ok = ms.every(i => !(t[i].num === 6 || t[i].num === 8) || NB[i].every(j => !(t[j].tip === "m" && (t[j].num === 6 || t[j].num === 8))));
      }
      if (!ok) continue;
      t.forEach(x => { x.sahip = -1; x.sv = 0; });
      return t;
    }
  }

  // ---------- Kurallar ----------
  const ad = p => OYUNCU[p].ad;
  const kim = (p, o, sen) => p === 0 ? sen : `${ad(p)} ${o}`;
  const yerAd = x => x.tip === "m" ? YER[x.res] : YER[x.tip];
  const insa = x => x.tip === "l" || x.tip === "m" || x.tip === "w";
  const benim = (p, i) => O.t[i].sahip === p;
  const komsu = (p, tip) => { const i = O.t.findIndex(x => x.tip === tip); return NB[i].some(j => benim(p, j)); };
  const oran = p => komsu(p, "pazar") ? 3 : 4;
  const yolVar = (p, i) => O.yol.some(y => y.p === p && y.b === i);
  const verim = i => NB[i].reduce((a, j) => a + (O.t[j].tip === "m" ? PROB(O.t[j].num) : 0), 0);
  // Wonder arazisine yol ve satın alma için önce 3 şehir (11.12.2026 kullanıcı: bilgisayar hemen wonder yapıyordu)
  const SEHIR_SART = 3;
  const sehirSay = p => O.t.filter(x => x.tip === "l" && x.sahip === p && x.sv === 3).length;
  const wonderKapali = (p, x) => x.tip === "w" && sehirSay(p) < SEHIR_SART;
  function yolKaynak(p, i) {
    const x = O.t[i];
    if (!insa(x) || x.sahip >= 0 || yolVar(p, i) || wonderKapali(p, x)) return -1;
    const u = NB[i].find(j => benim(p, j));
    return u === undefined ? -1 : u;
  }
  function alinir(p, i) {
    const x = O.t[i];
    if (!insa(x) || x.sahip >= 0 || !yolVar(p, i) || wonderKapali(p, x)) return false;
    return !(x.tip === "w" && O.t.some(y => y.tip === "w" && y.sahip === p));
  }
  const alBedel = i => O.t[i].tip === "m" ? [{ altin: FIYAT(O.t[i].num) }, ISCI.maden] : [MAL.arazi, ISCI.arazi];
  function bedel(tur, i) {
    if (tur === "yol") return [MAL.yol, 0];
    if (tur === "al") return alBedel(i);
    if (tur === "wonder") return [{ altin: WONDER_ALTIN }, ISCI.wonder];
    return [MAL[tur], ISCI[tur]];
  }
  function uygun(p, tur, i) {
    const x = O.t[i];
    if (tur === "yol") return yolKaynak(p, i) >= 0;
    if (tur === "al") return alinir(p, i);
    if (tur === "koy" || tur === "sehir") return x.sahip === p && x.tip !== "m" && x.sv === (tur === "koy" ? 1 : 2);
    if (tur === "wonder") return x.sahip === p && x.tip === "w" && x.sv === 3;
    return false;
  }
  const yeter = (p, c, w) => O.oy[p].isci >= w && Object.keys(c).every(k => O.oy[p].h[k] >= c[k]);
  function ode(p, c, w) { Object.keys(c).forEach(k => { O.oy[p].h[k] -= c[k]; }); O.oy[p].isci -= w; }
  // Bilgisayar eksiğini kasada takasla tamamlar
  function botOde(p, c, w) {
    if (O.oy[p].isci < w) return false;
    const h = O.oy[p].h, ihtiyac = [], fazla = {};
    Object.keys(c).forEach(k => { for (let n = h[k]; n < c[k]; n++) ihtiyac.push(k); });
    RES.forEach(k => { const f = h[k] - (c[k] || 0); if (f > 0) fazla[k] = f; });
    const r = oran(p), dr = komsu(p, "darp") ? 2 : r, takas = [];
    for (const k of ihtiyac) {
      const rr = k === "altin" ? dr : r;
      let src = null, mx = 0;
      for (const s in fazla) if (fazla[s] > mx) { mx = fazla[s]; src = s; }
      if (!src || mx < rr) return false;
      fazla[src] -= rr; takas.push([src, rr, k]);
    }
    if ((O.btk || 0) + takas.length > BOT_TAKAS) return false;
    O.btk = (O.btk || 0) + takas.length;
    takas.forEach(([s, rr, k]) => { h[s] -= rr; h[k] += 1; });
    if (takas.length) { const say_ = {}; takas.forEach(([s, rr, k]) => { const a = `${rr}${EM[s]}→1${EM[k]}`; say_[a] = (say_[a] || 0) + 1; }); log(`${ad(p)} kasada ${Object.keys(say_).map(a => say_[a] > 1 ? `${a} ×${say_[a]}` : a).join(", ")} takas yaptı`); }
    ode(p, c, w);
    return true;
  }
  function eylem(p, tur, i, oto) {
    if (!uygun(p, tur, i)) return false;
    const [c, w] = bedel(tur, i), x = O.t[i], kaynak = tur === "yol" ? yolKaynak(p, i) : -1;
    if (oto) { if (!botOde(p, c, w)) return false; } else { if (!yeter(p, c, w)) return false; ode(p, c, w); }
    const nerede = x.tip === "m" ? `${x.num} numaralı ${yerAd(x).toLocaleLowerCase("tr")}` : yerAd(x).toLocaleLowerCase("tr");
    if (tur === "yol") { O.yol.push({ p, a: kaynak, b: i }); log(kim(p, `${nerede} yönüne yol yaptı`, `${nerede} yönüne yol yaptın`)); }
    else if (tur === "al") {
      x.sahip = p; x.sv = 1;
      const dusen = O.yol.filter(y => y.b === i && y.p !== p);
      O.yol = O.yol.filter(y => !(y.b === i && y.p !== p));
      log(kim(p, `satın aldı: ${nerede} (barınak kuruldu)`, `Satın aldın: ${nerede} (barınak kuruldu)`) + (dusen.length ? ` (${[...new Set(dusen.map(y => ad(y.p)))].join(", ")} yolu düştü)` : ""));
    }
    else if (tur === "koy" || tur === "sehir") { x.sv = tur === "koy" ? 2 : 3; log(kim(p, `${tur === "koy" ? "köy" : "şehir"} kurdu`, `${tur === "koy" ? "köy" : "şehir"} kurdun`)); }
    else if (tur === "wonder") { x.sv = 4; O.kazanan = p; O.faz = "bitti"; log("🏛️ " + kim(p, "wonder'ı kurdu!", "Wonder'ı kurdun!")); bitir(); }
    if (tur !== "wonder") SES.cal(tur, p !== 0);
    return true;
  }
  function log(s) { O.log.push(s); if (O.log.length > 40) O.log.shift(); }
  function kaydet() { const k = oku(); k.oyun = O; yaz(k); }

  // ---------- Akış ----------
  function yeniOyun() {
    O = { v: 2, id: Date.now(), t: harita(), yol: [], oy: OYUNCU.map(() => ({ h: { tugla: 0, tas: 0, demir: 0, odun: 0, altin: 0 }, isci: 2 })), faz: "kur", kur: [0, 1, 2, 3, 3, 2, 1, 0], sira: 0, zar: null, log: [], kazanan: -1, tur: 1, kaz: null };
    sec = -1; bekle = false;
    log("Oyun başladı. Herkes 2 barınağının yerini seçiyor.");
    say("olay/olasilik/basla", "Olasılık Adası başladı");
    kaydet(); akis();
  }
  const kurAday = i => O.t[i].tip === "l" && O.t[i].sahip < 0 && !NB[i].some(j => O.t[j].sahip >= 0);
  function kurYerlestir(p, i) {
    O.t[i].sahip = p; O.t[i].sv = 1; O.kur.shift();
    log(kim(p, "barınağını kurdu", "Barınağını kurdun")); SES.cal("kur", p !== 0);
    if (!O.kur.length) {
      O.oy.forEach(o => { o.h.tugla += 1; o.h.odun += 1; o.h.tas += 1; });
      O.faz = "oyun"; O.sira = 0;
      log("Herkese başlangıç için 1🧱 1🌲 1🪨 verildi.");
      turBasla(); return;
    }
    kaydet();
  }
  function botKurSec() {
    const ad_ = [...Array(N).keys()].filter(kurAday);
    const puan = i => verim(i) + new Set(NB[i].filter(j => O.t[j].tip === "m").map(j => O.t[j].res)).size * 1.5 + Math.random();
    return ad_.reduce((a, b) => puan(b) > puan(a) ? b : a);
  }
  function akis() {
    render();
    if (O.faz === "kur") {
      const p = O.kur[0];
      if (p !== 0 && !bekle) { bekle = true; setTimeout(() => { bekle = false; kurYerlestir(p, botKurSec()); akis(); }, 500); }
    } else if (O.faz === "oyun" && O.sira !== 0 && !bekle) botTur();
  }
  function turBasla() {
    const p = O.sira, d1 = zar(), d2 = zar(), s = d1 + d2;
    O.zar = [d1, d2]; O.btk = 0;
    const kaz = OYUNCU.map(() => ({}));
    const ekle = (k, r, n) => { k[r] = (k[r] || 0) + n; };
    O.t.forEach((x, i) => { if (x.tip === "m" && x.num === s) NB[i].forEach(j => { const y = O.t[j]; if (y.sahip >= 0) ekle(kaz[y.sahip], x.res, y.tip === "m" ? 1 : y.sv); }); });
    O.t.forEach(x => { if (x.tip === "m" && x.sahip === p) ekle(kaz[p], x.res, 1); });
    kaz.forEach((k, q) => Object.keys(k).forEach(r => { O.oy[q].h[r] += k[r]; }));
    const isc = O.t.reduce((a, x) => a + ((x.tip === "l" || x.tip === "w") && x.sahip === p ? x.sv : 0), 0);
    const once = O.oy[p].isci;
    O.oy[p].isci = Math.min(DEPO, once + isc);
    O.kaz = kaz;
    SES.cal("zar", p !== 0);
    if (Object.keys(kaz[0]).length) setTimeout(() => SES.cal("urun"), 600);
    if (p === 0) setTimeout(() => SES.cal("sira"), 1000);
    const ozet = kaz.map((k, q) => Object.keys(k).length ? `${ad(q)} ${Object.keys(k).map(r => k[r] + EM[r]).join(" ")}` : "").filter(Boolean).join(" · ");
    log(`${p === 0 ? "Senin zarın" : ad(p) + " zarı"}: ${d1} + ${d2} = ${s} (olasılık ${PROB(s)}/36)` + (ozet ? ` → ${ozet}` : " → kimse ürün almadı") + (O.oy[p].isci > once ? ` · +${O.oy[p].isci - once}👷` : ""));
    kaydet();
    if (p !== 0) botTur(); else render();
  }
  function turBitir() {
    if (O.faz !== "oyun") return;
    sec = -1;
    O.sira = (O.sira + 1) % 4;
    if (O.sira === 0) O.tur++;
    turBasla();
  }
  function botTur() {
    const p = O.sira;
    bekle = true; render();
    setTimeout(() => {
      const t = botTeklif(p);
      if (t) { O.teklif = t; kaydet(); render(); SES.cal("teklif"); return; }
      botDevam(p);
    }, 1100);
  }
  function botDevam(p) {
    botPlan(p);
    kaydet(); render();
    if (O.faz !== "oyun") { bekle = false; return; }
    setTimeout(() => { bekle = false; turBitir(); }, 900);
  }
  function yolAdim(p) {
    const dist = new Array(N).fill(1e9), ilk = new Array(N).fill(null), acik = [];
    O.t.forEach((x, i) => { if (x.sahip === p) { dist[i] = 0; acik.push(i); } });
    while (acik.length) {
      acik.sort((a, b) => dist[a] - dist[b]);
      const u = acik.shift();
      if (O.t[u].tip === "w" && O.t[u].sahip < 0) return ilk[u];
      for (const v of NB[u]) {
        const y = O.t[v];
        if (!insa(y) || y.sahip >= 0) continue;
        const d = dist[u] + (y.tip === "m" ? 1 + FIYAT(y.num) * .6 : 1);
        if (d < dist[v]) { dist[v] = d; ilk[v] = ilk[u] || [u, v]; if (!acik.includes(v)) acik.push(v); }
      }
    }
    return null;
  }
  const genis = (p, i) => yolVar(p, i) ? eylem(p, "al", i, 1) : eylem(p, "yol", i, 1);
  function botPlan(p) {
    for (let g = 0; g < 30 && O.faz === "oyun"; g++) {
      const wt = O.t.findIndex(x => x.tip === "w" && x.sahip === p);
      if (wt >= 0 && O.t[wt].sv === 3) { if (!eylem(p, "wonder", wt, 1)) botAltin(p); return; }
      const az = sehirSay(p) < SEHIR_SART;
      if (wt >= 0) { if (eylem(p, O.t[wt].sv === 1 ? "koy" : "sehir", wt, 1)) continue; }
      else if (!az) { const a = yolAdim(p); if (a && genis(p, a[1])) continue; }
      else {
        const ks = [...Array(N).keys()].filter(i => benim(p, i) && O.t[i].tip === "l" && O.t[i].sv === 2).sort((a, b) => verim(b) - verim(a));
        if (ks.length && eylem(p, "sehir", ks[0], 1)) continue;
        const bs = [...Array(N).keys()].filter(i => benim(p, i) && O.t[i].tip === "l" && O.t[i].sv === 1).sort((a, b) => verim(b) - verim(a));
        if (bs.length && ks.length + bs.length + sehirSay(p) >= SEHIR_SART && eylem(p, "koy", bs[0], 1)) continue;
      }
      const mo = [...Array(N).keys()].filter(i => O.t[i].tip === "m" && O.t[i].sahip < 0 && NB[i].some(j => benim(p, j)));
      mo.sort((a, b) => PROB(O.t[b].num) / FIYAT(O.t[b].num) - PROB(O.t[a].num) / FIYAT(O.t[a].num));
      if (mo.length && genis(p, mo[0])) continue;
      const ls = [...Array(N).keys()].filter(i => benim(p, i) && O.t[i].tip === "l" && O.t[i].sv === 1).sort((a, b) => verim(b) - verim(a));
      if (ls.length && eylem(p, "koy", ls[0], 1)) continue;
      const la = [...Array(N).keys()].filter(i => O.t[i].tip === "l" && O.t[i].sahip < 0 && NB[i].some(j => benim(p, j))).sort((a, b) => verim(b) - verim(a));
      if (la.length && genis(p, la[0])) continue;
      if (az && wt < 0) { const a = yolAdim(p); if (a && genis(p, a[1])) continue; }
      return;
    }
  }
  // Wonder için altın biriktir: turda kalan takas hakkıyla fazlayı altına çevir
  function botAltin(p) {
    const h = O.oy[p].h, rr = komsu(p, "darp") ? 2 : oran(p), say_ = {};
    while ((O.btk || 0) < BOT_TAKAS) {
      const k = RES.filter(x => h[x] >= rr).sort((a, b) => h[b] - h[a])[0];
      if (!k) break;
      h[k] -= rr; h.altin++; O.btk = (O.btk || 0) + 1; say_[k] = (say_[k] || 0) + 1;
    }
    const l = Object.keys(say_);
    if (l.length) log(`${ad(p)} kasada ${l.map(k => `${rr * say_[k]}${EM[k]}→${say_[k]}${EM.altin}`).join(", ")} takas yaptı`);
  }
  function botTeklif(p) {
    if (Math.random() > .45) return null;
    const h = O.oy[p].h, s = O.oy[0].h;
    const iste = RES.filter(k => h[k] === 0 && s[k] > 0);
    if (!iste.length) return null;
    const ver = RES.filter(k => h[k] >= 3 && k !== iste[0]);
    if (!ver.length) return null;
    return { p, ver: ver[0], al: iste[0] };
  }
  function teklifCevap(kabul) {
    const t = O.teklif; if (!t) return;
    O.teklif = null;
    if (kabul && O.oy[0].h[t.al] > 0 && O.oy[t.p].h[t.ver] > 0) {
      O.oy[0].h[t.al]--; O.oy[t.p].h[t.al]++; O.oy[t.p].h[t.ver]--; O.oy[0].h[t.ver]++;
      log(`Sen ${ad(t.p)} ile takas yaptın: 1${EM[t.al]} verdin, 1${EM[t.ver]} aldın`); SES.cal("takas");
    } else log(`${ad(t.p)} teklifini reddettin`);
    botDevam(t.p);
  }
  function bitir() {
    const k = oku(), is = k.istat || { oyun: 0, kazanma: 0 };
    is.oyun++; if (O.kazanan === 0) is.kazanma++;
    k.istat = is; k.oyun = O; yaz(k);
    SES.cal(O.kazanan === 0 ? "kazan" : "kaybet");
    say("olay/olasilik/bitti-" + (O.kazanan === 0 ? "kazandi" : "kaybetti"), "Olasılık Adası bitti");
  }

  // ---------- Çizim ----------
  const fmt = (c, w) => Object.keys(c).map(k => c[k] + EM[k]).join(" ") + (w ? ` · ${w}${EM.isci}` : "");
  function zeminCiz() {
    let s = `<defs><clipPath id="oa-hx"><polygon points="${hex(0, 0, 57)}"/></clipPath></defs>`;
    const k = R / 58;
    O.t.forEach((x, i) => {
      const [cx, cy] = XY(i);
      tohum = i * 97 + 13;
      const baslik = x.tip === "m" ? `${yerAd(x)} · numara ${x.num} · gelme olasılığı ${PROB(x.num)}/36` : yerAd(x);
      s += `<g data-i="${i}"><title>${baslik}</title><g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${k.toFixed(4)})" clip-path="url(#oa-hx)">${doku(x)}</g><polygon points="${hex(cx, cy, R)}" fill="none" stroke="var(--surface)" stroke-width="2.5"/>`;
      if (x.tip === "m") s += `<g class="oa-pul">${pul(cx, cy, x.num)}</g>`;
      s += `</g>`;
    });
    return s;
  }
  function ustCiz() {
    let s = "";
    const sum = O.zar ? O.zar[0] + O.zar[1] : 0;
    O.t.forEach((x, i) => { if (x.tip === "m" && x.num === sum && O.faz === "oyun") { const [cx, cy] = XY(i); s += `<circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="#F2B705" stroke-width="3.5"/>`; } });
    O.yol.forEach(y => {
      const [x1, y1] = XY(y.a), [x2, y2] = XY(y.b), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), u = 17 / L;
      s += yolCiz((x1 + dx * u).toFixed(1), (y1 + dy * u).toFixed(1), (x2 - dx * u).toFixed(1), (y2 - dy * u).toFixed(1), OYUNCU[y.p].renk);
    });
    O.t.forEach((x, i) => {
      if (x.sahip < 0) return;
      const [cx, cy] = XY(i), k = OYUNCU[x.sahip].renk;
      s += `<polygon points="${hex(cx, cy, R - 3)}" fill="none" stroke="${k}" stroke-width="3" stroke-opacity=".9" pointer-events="none"/>`;
      if (x.tip === "m") s += cadir(cx, cy + 22, .62, k);
      else if (x.sv === 1) s += cadir(cx, cy, .95, k);
      else if (x.sv === 2) s += koy(cx, cy, .85, k);
      else if (x.sv === 3) s += sehir(cx, cy, .8, k);
      else if (x.sv === 4) s += `<polygon points="${cx - 22},${cy - 4} ${cx},${cy - 20} ${cx + 22},${cy - 4}" fill="${k}"/><rect x="${cx - 22}" y="${cy - 4}" width="44" height="4" fill="${k}"/>` + [0, 1, 2, 3].map(n => `<rect x="${cx - 18 + n * 11}" y="${cy + 1}" width="4.5" height="16" fill="${k}"/>`).join("") + `<rect x="${cx - 25}" y="${cy + 17}" width="50" height="5" fill="${k}"/>`;
    });
    if (O.faz === "kur" && O.kur[0] === 0 && !bekle) O.t.forEach((x, i) => { if (kurAday(i)) { const [cx, cy] = XY(i); s += `<polygon class="oa-aday" points="${hex(cx, cy, R - 5)}" fill="none" stroke="${OYUNCU[0].renk}" stroke-width="3" stroke-dasharray="6 4" pointer-events="none"/>`; } });
    if (O.faz === "oyun" && O.sira === 0 && !bekle) O.t.forEach((x, i) => { if (alinir(0, i)) { const [cx, cy] = XY(i); s += `<polygon class="oa-aday" points="${hex(cx, cy, R - 6)}" fill="none" stroke="${OYUNCU[0].renk}" stroke-width="2.5" stroke-dasharray="5 4" pointer-events="none"/>`; } });
    if (sec >= 0) { const [cx, cy] = XY(sec); s += `<polygon points="${hex(cx, cy, R - 1)}" fill="none" stroke="#1d1f24" stroke-width="3.5" pointer-events="none"/><polygon points="${hex(cx, cy, R - 4)}" fill="none" stroke="#fff" stroke-width="1.5" pointer-events="none"/>`; }
    return s;
  }
  const ZAR = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  function mesaj() {
    if (O.faz === "bitti") return O.kazanan === 0 ? "🎉 Wonder'ı kurdun, kazandın!" : `🏛️ ${ad(O.kazanan)} wonder'ı kurdu.`;
    if (O.faz === "kur") return O.kur[0] === 0 ? `${O.kur.length > 4 ? "İlk" : "İkinci"} barınağının yerini seç: kesik mavi çerçeveli bir boş araziye dokun. İpucu: çevresinde sık gelen numaralar (çok noktalı pullar) olan yer daha çok üretir.` : `${ad(O.kur[0])} yer seçiyor…`;
    if (O.teklif) return `${ad(O.teklif.p)} sana ticaret teklif ediyor.`;
    if (O.sira !== 0) return `${ad(O.sira)} oynuyor…`;
    return "Sıra sende. Bir altıgene dokun: yol yap, satın al, köy ya da şehir kur. Kasa ve ticaret yan panelde. Bitince “Turu bitir”.";
  }
  // Haritanın hemen üstünde masraflar (11.12.2026 kullanıcı); yetenler yeşil çerçeveli
  function fiyatHTML() {
    const ben = O.oy[0], al = ben.h.altin, w = ben.isci;
    const k = (et, c, i, ok) => `<span class="${ok ? "yeter" : ""}">${et} ${fmt(c, i)}</span>`;
    return k("🛤️ Yol", MAL.yol, 0, yeter(0, MAL.yol, 0)) + k("🏕️ Barınak", MAL.arazi, ISCI.arazi, yeter(0, MAL.arazi, ISCI.arazi))
      + `<span class="${al >= 1 && w >= ISCI.maden ? "yeter" : ""}" title="Madenin fiyatı numarasının olasılığına göre">⛏️ Maden 1–5${EM.altin} · ${ISCI.maden}${EM.isci} <small>(madende yalnız barınak)</small></span>`
      + k("🏘️ Köy", MAL.koy, ISCI.koy, yeter(0, MAL.koy, ISCI.koy)) + k("🏙️ Şehir", MAL.sehir, ISCI.sehir, yeter(0, MAL.sehir, ISCI.sehir))
      + `<span class="${al >= WONDER_ALTIN && w >= ISCI.wonder ? "yeter" : ""}">🏛️ Wonder ${WONDER_ALTIN}${EM.altin} · ${ISCI.wonder}${EM.isci} <small>(3 şehirden sonra, wonder arazisindeki şehre)</small></span>`;
  }
  function oyuncularHTML() {
    return O.oy.map((o, p) => {
      const yer = O.t.filter(x => x.sahip === p).length;
      return `<div class="oa-oy${O.sira === p && O.faz === "oyun" ? " aktif" : ""}"><span class="oa-nokta" style="background:${OYUNCU[p].renk}"></span><b>${ad(p)}</b>${p === 0 ? RES.concat("altin").map(k => `<span title="${AD[k]}">${EM[k]}${o.h[k]}</span>`).join(" ") + ` <span title="İşçi (en çok ${DEPO})">${EM.isci}${o.isci}/${DEPO}</span>` : ""} <span title="Toprak sayısı">🏠${yer}</span> <span title="Boş arazideki şehir sayısı (wonder arazisi için ${SEHIR_SART} gerekir)">🏙️${sehirSay(p)}/${SEHIR_SART}</span></div>`;
    }).join("");
  }
  function secHTML() {
    if (sec < 0) return `<p class="oa-not">Bir altıgene dokun: adı, numarası, olasılığı ve yapabileceklerin burada görünür.</p>`;
    const x = O.t[sec];
    let s = `<div class="oa-lg">${mini(x.tip, x.res, "s")}<div><b>${yerAd(x)}</b>`;
    if (x.tip === "m") s += `<br><small>Numara ${x.num} · gelme olasılığı ${PROB(x.num)}/36 · fiyatı ${FIYAT(x.num)}${EM.altin}</small>`;
    s += `<br><small>${x.sahip >= 0 ? "Sahibi: " + ad(x.sahip) + (x.tip !== "m" ? ` (${["", "barınak", "köy", "şehir", "wonder"][x.sv]})` : "") : insa(x) ? "Sahibi yok" : x.tip === "pazar" ? "Komşu toprağın varsa kasada 3'e 1 takas" : x.tip === "darp" ? "Komşu toprağın varsa 2 aynı ürün → 1🪙" : "Geçilmez"}</small></div></div>`;
    if (O.faz !== "oyun" || O.sira !== 0 || bekle || O.teklif) return s;
    const tus = [];
    [["yol", "🛤️ Yol yap"], ["al", "🏕️ Satın al"], ["koy", "🏘️ Köy kur"], ["sehir", "🏙️ Şehir kur"], ["wonder", "🏛️ Wonder kur"]].forEach(([tur, et]) => {
      if (!uygun(0, tur, sec)) return;
      const [c, w] = bedel(tur, sec);
      tus.push(`<button class="oa-btn${tur === "al" || tur === "wonder" ? " ana" : ""}" data-a="e-${tur}" ${yeter(0, c, w) ? "" : "disabled"}>${et} <small>(${fmt(c, w)})</small></button>`);
    });
    if (tus.length) s += tus.join("");
    else if (insa(x) && x.sahip < 0) s += `<p class="oa-not">${x.tip === "w" && O.t.some(y => y.tip === "w" && y.sahip === 0) ? "En fazla bir wonder arazin olabilir." : wonderKapali(0, x) ? `Wonder arazisine yol yapmak ve satın almak için ${SEHIR_SART} şehrin olmalı (şu an ${sehirSay(0)}).` : "Buraya yol yapmak için kendi toprağına komşu olmalı."}</p>`;
    else if (x.sahip === 0 && x.tip === "m") s += `<p class="oa-not">Madende yalnız barınak olur. Her turunda sana 1${EM[x.res]} verir.</p>`;
    else if (x.sahip === 0 && x.sv === 3 && x.tip !== "w") s += `<p class="oa-not">Şehir en üst seviye. Wonder yalnız merkezdeki wonder arazilerinde kurulur.</p>`;
    return s;
  }
  // Toplu takas (11.12.2026 kullanıcı: tek tek değil, verdiğin kadarının hepsi bir seferde)
  const kasaOran = (v, al) => al === "altin" && komsu(0, "darp") ? 2 : oran(0);
  function kasaBilgi() {
    if (kasaV === kasaA) return `<p class="oa-not">Farklı iki ürün seç.</p>`;
    const r = kasaOran(kasaV, kasaA), var_ = O.oy[0].h[kasaV], en = Math.floor(var_ / r);
    return `<p class="oa-not" style="margin:4px 0">${r}${EM[kasaV]} → 1${EM[kasaA]} · Elinde ${var_}${EM[kasaV]}: en çok <b>${en}${EM[kasaA]}</b> alırsın.</p>`
      + `<button class="oa-btn ana" data-a="kasa-hep" ${en ? "" : "disabled"}>Hepsini çevir: ${en * r}${EM[kasaV]} → ${en}${EM[kasaA]}</button>`
      + (en > 1 ? ` <button class="oa-btn" data-a="kasa">Yalnız 1${EM[kasaA]}</button>` : "");
  }
  function kasaHTML() {
    if (O.faz !== "oyun" || O.sira !== 0 || bekle || O.teklif) return "";
    const sel = (id, ek, d) => `<select id="${id}">${RES.concat(ek ? ["altin"] : []).map(k => `<option value="${k}"${k === d ? " selected" : ""}>${EM[k]} ${AD[k]}</option>`).join("")}</select>`;
    return `<div class="oa-kutu oa-sec"><h3>🏦 Kasa</h3>Ver ${sel("oa-kv", 0, kasaV)} Al ${sel("oa-ka", 1, kasaA)}<div id="oa-kb">${kasaBilgi()}</div><span id="oa-ko" class="oa-not"></span>
<p class="oa-not">Kasa: 4 aynı ürün → 1 istediğin (altın dahil).${komsu(0, "pazar") ? " Pazar'a komşusun: 3'e 1." : ""}${komsu(0, "darp") ? " Darphane'ye komşusun: 2 aynı → 1🪙." : ""}</p></div>
<div class="oa-kutu oa-sec"><h3>🤝 Teklif et</h3>Ver <select id="oa-tn"><option>1</option><option>2</option></select> ${sel("oa-tv")} Al 1 ${sel("oa-ta")}<br><button class="oa-btn" data-a="teklif">Teklif et</button>
<p class="oa-not">Teklifin herkese gider; rakiplerin elinde ne olduğunu göremezsin. Kabul eden olursa takas onunla yapılır.</p></div>`;
  }
  function lejantHTML() {
    const L = [["m", "tugla", "Tuğla ocağı", "tuğla verir"], ["m", "tas", "Taş ocağı", "taş verir"], ["m", "demir", "Demir madeni", "demir verir"], ["m", "odun", "Orman", "odun verir"], ["l", 0, "Boş arazi", "işçi üretir; köy ve şehir kurulur"], ["w", 0, "Wonder arazisi", "3 şehirden sonra; şehir + 15🪙 + 5👷 → kazanırsın"], ["pazar", 0, "Pazar", "komşuysan kasada 3'e 1"], ["darp", 0, "Darphane", "komşuysan 2 aynı → 1🪙"], ["gol", 0, "Göl", "geçilmez"]];
    return L.map(([t, r, a, n], i) => `<div class="oa-lg">${mini(t, r, i)}<div><b>${a}</b><br><small>${n}</small></div></div>`).join("") +
      `<p class="oa-not">Pulun altındaki noktalar: 36 atışta o numara kaç kez gelir. 6, 7, 8 kırmızı (en sık).</p>`;
  }
  function render() {
    if (!O) return girisCiz();
    if (zeminId !== O.id) {
      kok.innerHTML = `<div class="oa-ust"><span class="oa-zar" id="oa-zar"></span><div class="oa-mesaj" id="oa-msj"></div></div>
<div class="oa-izgara"><div class="oa-harita"><div class="oa-fiyat" id="oa-fiyat"></div><svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Olasılık Adası haritası"><g id="oa-zemin">${zeminCiz()}</g><g id="oa-katman" pointer-events="none"></g></svg></div>
<div class="oa-kutu oa-logk"><h3>📜 Olanlar</h3><ul class="oa-log" id="oa-log"></ul></div>
<aside><div class="oa-kutu" id="oa-sec"></div><div class="oa-kutu"><button class="oa-btn ana" data-a="bitir" id="oa-bitir">Turu bitir ▶</button> <button class="oa-btn" data-a="yeni">Yeni oyun</button><div id="oa-ses"></div></div>
<div class="oa-kutu"><h3>Oyuncular · Tur <span id="oa-tur"></span></h3><div id="oa-oy"></div></div><div id="oa-kasa"></div>
<details class="oa-kutu"><summary><b>Haritadaki yerler</b></summary>${lejantHTML()}</details>
<details class="oa-kutu"><summary><b>Nasıl oynanır?</b></summary>${KURAL}</details></aside></div>`;
      zeminId = O.id;
    }
    const $ = id => document.getElementById(id);
    $("oa-katman").innerHTML = ustCiz();
    $("oa-zar").textContent = O.zar ? `${ZAR[O.zar[0]]}${ZAR[O.zar[1]]}` : "🎲";
    $("oa-zar").title = O.zar ? `${O.zar[0]} + ${O.zar[1]} = ${O.zar[0] + O.zar[1]}` : "";
    $("oa-msj").innerHTML = (O.zar && O.faz === "oyun" ? `<b>${O.sira === 0 ? "Zarı attın" : ad(O.sira) + " attı"}: ${O.zar[0]} + ${O.zar[1]} = ${O.zar[0] + O.zar[1]}</b> <small>(gelme olasılığı ${PROB(O.zar[0] + O.zar[1])}/36)</small><br>` : "") + mesaj();
    $("oa-tur").textContent = O.tur;
    $("oa-oy").innerHTML = oyuncularHTML();
    $("oa-fiyat").innerHTML = fiyatHTML();
    $("oa-sec").innerHTML = secHTML();
    $("oa-kasa").innerHTML = kasaHTML();
    $("oa-ses").innerHTML = SES.dugmeler();
    $("oa-bitir").disabled = !(O.faz === "oyun" && O.sira === 0 && !bekle && !O.teklif);
    $("oa-log").innerHTML = O.log.slice(-8).reverse().map(s => `<li>${s}</li>`).join("");
    perdeCiz();
  }
  function perdeCiz() {
    let html = "";
    if (O.teklif) {
      const t = O.teklif;
      html = `<h3 style="margin-top:0">🤝 ${ad(t.p)} teklif ediyor</h3><p>Sana <b>1${EM[t.ver]} ${AD[t.ver]}</b> verecek, karşılığında senden <b>1${EM[t.al]} ${AD[t.al]}</b> istiyor.</p><button class="oa-btn ana" data-a="kabul">Kabul</button> <button class="oa-btn" data-a="ret">Reddet</button>`;
    } else if (O.faz === "bitti") {
      const is = oku().istat || { oyun: 0, kazanma: 0 };
      html = `<h3 style="margin-top:0">${O.kazanan === 0 ? "🎉 Kazandın!" : "🏛️ " + ad(O.kazanan) + " kazandı"}</h3><p>${O.kazanan === 0 ? "Wonder'ı ilk sen kurdun" : ad(O.kazanan) + " wonder'ı ilk kurdu"}, ${O.tur}. turda.<br><small>Bu cihazda: ${is.oyun} oyun, ${is.kazanma} galibiyet.</small></p><button class="oa-btn ana" data-a="yeni">Yeni oyun</button> <button class="oa-btn" data-a="kapat">Haritaya bak</button>`;
      if (perde === "kapali") html = "";
    }
    let el = document.getElementById("oa-perde");
    if (!html) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "oa-perde"; el.className = "oa-perde"; kok.appendChild(el); }
    el.innerHTML = `<div>${html}</div>`;
  }
  const KURAL = `<ul class="oa-not" style="padding-left:16px;color:var(--text)">
<li>Başta herkes 2 barınağının yerini seçer (boş arazi).</li>
<li>Her turun başında bilgisayar 2 zar atar. Toplamın numarası olan madenler <b>komşularına</b> ürün verir: barınak 1, köy 2, şehir 3. Madendeki barınak 1 alır.</li>
<li>Sahibi olduğun her maden, senin turunda sana 1 ürün verir.</li>
<li>Boş arazideki yerleşimlerin her turunda işçi üretir: barınak 1, köy 2, şehir 3 (en çok 5).</li>
<li>Genişlemek için önce kendi toprağından komşu altıgene <b>yol</b> yap, sonra orayı <b>satın al</b> (otomatik barınak). Aynı yere başkası da yol yapabilir; satın alan olunca diğer yollar düşer.</li>
<li>Köy ve şehir yalnız boş arazide. Madende yalnız barınak olur; madenin fiyatı numarasının olasılığına göre 1–5🪙.</li>
<li>Altın madeni yok: altını kasada ürün satarak alırsın.</li>
<li>Wonder arazisine yol yapmak ve onu satın almak için önce <b>3 şehrin</b> olmalı (boş arazide).</li>
<li>Merkezdeki wonder arazisinden birini al, şehre çevir, sonra 15🪙 + 5👷 ile wonder kur: <b>ilk kuran kazanır.</b></li>
<li>Saldırı yok. Rakiplerin elinde ne olduğu görünmez. Ticaret teklifle olur: kendi turunda teklifini herkese yaparsın, kabul eden olursa takas onunla yapılır. Rakipler de sana teklif edebilir.</li></ul>`;
  function girisCiz() {
    const k = oku(), devam = k.oyun && k.oyun.v === 2 && k.oyun.faz !== "bitti";
    zeminId = null;
    kok.innerHTML = `<div class="oa-giris"><h2 style="margin:0 0 4px">🎲 Olasılık Adası</h2><p>Zar at, madenleri ele geçir, yollarla merkeze ulaş ve <b>wonder</b>'ı ilk sen kur. Sen ve 3 bilgisayar · yaklaşık 10 dakika.</p>
<button class="oa-btn ana" data-a="yeni">Yeni oyun</button>${devam ? ` <button class="oa-btn" data-a="devam">▶ Devam et</button>` : ""}
<div>${SES.dugmeler()}</div>
<details style="margin-top:12px"><summary><b>Nasıl oynanır?</b></summary>${KURAL}</details>${k.istat ? `<p class="oa-not">Bu cihazda ${k.istat.oyun} oyun, ${k.istat.kazanma} galibiyet.</p>` : ""}</div>`;
  }

  // ---------- Dokunuşlar ----------
  kok.addEventListener("click", e => {
    SES.ac(); SES.dalgaBasla();
    const g = e.target.closest("[data-i]");
    if (g && O) {
      const i = +g.dataset.i;
      if (O.faz === "kur" && O.kur[0] === 0 && !bekle) { if (kurAday(i)) { sec = -1; kurYerlestir(0, i); akis(); } return; }
      sec = sec === i ? -1 : i; SES.cal("tik"); render(); return;
    }
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const a = b.dataset.a;
    if (a === "ses-efekt" || a === "ses-dalga") { SES.degis(a.slice(4)); if (O) render(); else girisCiz(); return; }
    if (a === "yeni") { if (O && O.faz !== "bitti" && !confirm("Yeni oyun başlasın mı? Bu oyun silinir.")) return; perde = null; yeniOyun(); return; }
    if (a === "devam") { O = oku().oyun; sec = -1; bekle = false; perde = null; if (O.teklif) { const p = O.teklif.p; O.teklif = null; O.sira = p; } akis(); return; }
    if (a === "kapat") { perde = "kapali"; render(); return; }
    if (!O) return;
    if (a === "kabul" || a === "ret") { teklifCevap(a === "kabul"); return; }
    if (O.faz !== "oyun" || O.sira !== 0 || bekle || O.teklif) return;
    if (a === "bitir") { turBitir(); return; }
    if (a.startsWith("e-") && sec >= 0) { if (eylem(0, a.slice(2), sec, 0)) { kaydet(); render(); } return; }
    if (a === "kasa" || a === "kasa-hep") {
      const v = kasaV, al = kasaA, r = kasaOran(v, al), h = O.oy[0].h;
      const n = a === "kasa" ? 1 : Math.floor(h[v] / r);
      if (v === al || n < 1 || h[v] < n * r) return;
      h[v] -= n * r; h[al] += n; SES.cal("takas"); log(`Sen kasada ${n * r}${EM[v]} → ${n}${EM[al]} takas yaptın`); kaydet(); render(); return;
    }
    if (a === "teklif") {
      const n = +document.getElementById("oa-tn").value, v = document.getElementById("oa-tv").value, al = document.getElementById("oa-ta").value, h = O.oy[0].h;
      if (v === al || al === "altin" && false) return;
      if (h[v] < n) { log(`Teklif için ${n}${EM[v]} gerekiyor`); render(); return; }
      const kabul = [1, 2, 3].filter(p => O.oy[p].h[al] >= 2 && (n >= 2 || O.oy[p].h[v] <= 1));
      if (!kabul.length) { log(`Teklifini (${n}${EM[v]} → 1${EM[al]}) kimse kabul etmedi`); render(); return; }
      const q = kabul[Math.random() * kabul.length | 0];
      h[v] -= n; O.oy[q].h[v] += n; O.oy[q].h[al]--; h[al]++; SES.cal("takas");
      log(`${ad(q)} teklifini kabul etti: ${n}${EM[v]} verdin, 1${EM[al]} aldın`); kaydet(); render();
    }
  });
  kok.addEventListener("change", e => {
    if (e.target.id !== "oa-kv" && e.target.id !== "oa-ka") return;
    if (e.target.id === "oa-kv") kasaV = e.target.value; else kasaA = e.target.value;
    document.getElementById("oa-kb").innerHTML = kasaBilgi();
  });
  window.KK_OLASILIK = { yeni: yeniOyun };
  render();
})();
