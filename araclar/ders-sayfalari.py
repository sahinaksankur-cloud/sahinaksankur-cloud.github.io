#!/usr/bin/env python3
"""Her ders için ayrı, Google'ın okuyabildiği sayfa (konu/<adres>.html) ve site haritasını (sitemap.xml) üretir.

Çalıştır:  python3 araclar/ders-sayfalari.py
Kaynak: data/videos.csv (sıra, başlık, PDF) + data/ders-bilgi.json (adres, özet, konular, zaman damgaları).
- YouTube'da henüz herkese açık olmayan (planlanmış) videonun sayfası ÜRETİLMEZ; video yayınlanınca yeniden çalıştır.
- Yeni videonun ders-bilgi.json kaydı yoksa adresi başlıktan kurulur ve dosyaya yazılır. Adres sonradan DEĞİŞTİRİLMEZ.
"""
import concurrent.futures
import csv
import datetime
import html
import importlib.util
import json
import re
import subprocess
import urllib.error
import urllib.request
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
CIKTI = KOK / "konu"
BILGI = KOK / "data" / "ders-bilgi.json"
SITE = "https://kuzeykampuscalculus.com"
LISTELER = {  # id: (görünen ad, adres öneki, liste başlığı)
    "yks-tyt": ("TYT Matematik", "tyt", "TYT Matematik konu anlatımı"),
    "yks-ayt": ("AYT Matematik", "ayt", "AYT Matematik konu anlatımı"),
    "calc1": ("Calculus 1", "calculus-1", "Calculus 1 konu anlatımı"),
    "calc2": ("Calculus 2", "calculus-2", "Calculus 2 konu anlatımı"),
    "calc1-soru": ("Calculus Çalışma Soruları", "calculus-sorulari", "Calculus çalışma soruları ve çözümleri"),
}
HARITA_DISI = {"dilbilgisi.html", "olasilik.html", "yazilar.html", "ders.html", "404.html"}

_s = importlib.util.spec_from_file_location("makale", KOK / "araclar" / "makaleleri-olustur.py")
makale = importlib.util.module_from_spec(_s)
_s.loader.exec_module(makale)


def e(s):
    return html.escape(str(s), quote=True)


def adres_kur(onek, baslik, dolu):
    s = re.sub(r"^Calculus 1 ", "", baslik).replace("I", "ı").replace("İ", "i").lower()
    s = s.translate(str.maketrans("çğıöşüâîû", "cgiosuaiu")).replace("√", "kok-").replace("²", "-kare").replace("−", "eksi-")
    s = re.sub(r"[^a-z0-9]+", "-", re.sub(r"[’']", "", s)).strip("-")
    if len(s) > 80:
        s = s[:80].rsplit("-", 1)[0]
    temel = ad = f"{onek}-{s}"
    n = 2
    while ad in dolu:
        ad, n = f"{temel}-{n}", n + 1
    return ad


def acik_mi(vid):
    """Video herkese açık mı? Ağ hatasında dur: yarım liste üretme."""
    u = "https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + vid
    for deneme in range(3):
        try:
            with urllib.request.urlopen(u, timeout=20):
                return True
        except urllib.error.HTTPError as h:
            if h.code in (400, 401, 403, 404):
                return False
        except OSError:
            pass
    raise SystemExit(f"YouTube'a ulaşılamadı ({vid}); hiçbir şey yazılmadı, tekrar dene.")


def saniye(t):
    n = 0
    for p in t.split(":"):
        n = n * 60 + int(p)
    return n


def pdfler(hucre):
    for p in filter(None, (x.strip() for x in (hucre or "").split("|"))):
        ad, _, yol = p.partition("=")
        yield (ad.strip(), yol.strip()) if yol else ("PDF Ders Notu", ad.strip())


def ozet_yaz(v, k):
    if k.get("ozet"):
        return k["ozet"]
    ad = LISTELER[v["liste"]][0]
    if k.get("maddeler"):
        return f"{ad} dersi: {v['baslik']}. Bu derste: " + "; ".join(m.rstrip(".") for m in k["maddeler"][:3]) + "."
    tur = "çözümlü soru videosu" if v["liste"] == "calc1-soru" else "konu anlatımı videosu"
    return f"{v['baslik']} – {ad} {tur}. Ücretsiz, kayıt gerekmez."


def kisalt(s, n=158):
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0].rstrip(" ,;:–-") + "…"


def ders_sayfasi(v, k, onceki, sonraki, bilgi):
    ad, _, liste_ad = LISTELER[v["liste"]]
    ozet = ozet_yaz(v, k)
    vid = v["video"]
    site_ders = f"../ders.html?liste={v['liste']}#v={vid}"
    b = [f"""  <main class="wrap">
    <article class="article">
      <header class="article-head">
        <a class="article-series" href="index.html#{v['liste']}">{e(liste_ad)}</a>
        <h1>{e(v['baslik'])}</h1>
      </header>
      <div class="player"><iframe src="https://www.youtube-nocookie.com/embed/{vid}?rel=0" title="{e(v['baslik'])}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
      <div class="controls">
        <a class="btn primary" href="{site_ders}">Ders sayfasında aç</a>"""]
    for pad, yol in pdfler(v["pdf"]):
        b.append(f'        <a class="btn" href="{e(yol if yol.startswith("http") else "../" + yol)}" target="_blank" rel="noopener">📄 {e(pad)}</a>')
    b.append(f'      </div>\n      <div class="prose">\n        <p>{e(ozet)}</p>')
    for d in k.get("duzeltme", []):
        b.append(f"        <blockquote><p>⚠️ {e(d)}</p></blockquote>")
    if k.get("maddeler"):
        b.append("        <h2>Bu derste</h2>\n        <ul>" + "".join(f"<li>{e(m)}</li>" for m in k["maddeler"]) + "</ul>")
    if k.get("zaman"):
        b.append("        <h2>Dersin içindekiler</h2>\n        <ul>" + "".join(
            f'<li><a href="https://www.youtube.com/watch?v={vid}&amp;t={saniye(t)}s" target="_blank" rel="noopener">{t}</a> {e(y)}</li>'
            for t, y in k["zaman"]) + "</ul>")
    b.append("      </div>")
    sol = f'<a class="pn prev" href="{bilgi[onceki["video"]]["adres"]}.html"><span>← Önceki ders</span>{e(onceki["baslik"])}</a>' if onceki else "<span></span>"
    sag = f'<a class="pn next" href="{bilgi[sonraki["video"]]["adres"]}.html"><span>Sonraki ders →</span>{e(sonraki["baslik"])}</a>' if sonraki else "<span></span>"
    b.append(f'      <nav class="prevnext" aria-label="Önceki ve sonraki ders">{sol}{sag}</nav>\n    </article>\n  </main>')

    ek = '  <meta property="og:type" content="video.other">\n' \
         f'  <meta property="og:image" content="https://i.ytimg.com/vi/{vid}/hqdefault.jpg">\n'
    if k.get("tarih"):
        ld = {"@context": "https://schema.org", "@type": "VideoObject", "name": v["baslik"], "description": ozet,
              "thumbnailUrl": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", "uploadDate": k["tarih"] + "T12:00:00+03:00",
              "embedUrl": f"https://www.youtube.com/embed/{vid}", "inLanguage": "tr"}
        if k.get("sure"):
            ld["duration"] = f"PT{k['sure'] // 60}M{k['sure'] % 60}S"
        ek += '  <script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace("<", "\\u003c") + "</script>\n"
    return makale.sayfa(f"{v['baslik']} | {ad} – Kuzey Kampüs", kisalt(ozet), f"konu/{k['adres']}.html",
                        "\n".join(b), kok="../", aktif="dersler", ek_head=ek)


def liste_sayfasi(gruplar, bilgi):
    b = ["""  <main class="wrap">
    <section class="hero">
      <h1>Bütün dersler</h1>
      <p>Kuzey Kampüs'teki bütün video dersler konu sırasıyla. Derse dokun; videosu, PDF notu ve içindekiler açılır.</p>
    </section>
    <div class="series-wrap">"""]
    for lid, vs in gruplar.items():
        if not vs:
            continue
        m = "\n".join(f'          <li><a href="{bilgi[v["video"]]["adres"]}.html"><span class="num">{i}</span><span class="t">{e(v["baslik"])}</span></a></li>'
                      for i, v in enumerate(vs, 1))
        b.append(f"""      <details class="series" id="{lid}" open>
        <summary><span class="series-name">{e(LISTELER[lid][2])}</span><span class="series-count">{len(vs)} ders</span></summary>
        <ul class="series-list">
{m}
        </ul>
      </details>""")
    b.append("    </div>\n  </main>")
    return makale.sayfa("Bütün Dersler: TYT, AYT ve Calculus Konu Anlatımı – Kuzey Kampüs",
                        "TYT Matematik, AYT Matematik, Calculus 1 ve Calculus 2 konu anlatımı videoları ve PDF notları, konu sırasıyla. Ücretsiz, kayıt yok.",
                        "konu/index.html", "\n".join(b), kok="../", aktif="dersler")


def git_tarihi(yol):
    t = subprocess.run(["git", "log", "-1", "--format=%as", "--", str(yol)], cwd=KOK, capture_output=True, text=True).stdout.strip()
    return t or datetime.date.today().isoformat()


def harita(konular):
    sat = []
    for p in sorted(KOK.glob("*.html")):
        if p.name not in HARITA_DISI and not p.name.startswith("google"):
            sat.append((f"{SITE}/" + ("" if p.name == "index.html" else p.name), git_tarihi(p)))
    for p in sorted((KOK / "makaleler").glob("*.html")):
        sat.append((f"{SITE}/makaleler/{p.name}", git_tarihi(p)))
    for p in sorted((KOK / "kitap" / "provalar").glob("*.html")):  # Calculus 1 vize/final provaları (27.12.2026)
        sat.append((f"{SITE}/kitap/provalar/{p.name}", git_tarihi(p)))
    sat += [(f"{SITE}/konu/{ad}", None) for ad in konular]
    ic = "\n".join(f"  <url><loc>{e(u)}</loc>" + (f"<lastmod>{t}</lastmod>" if t else "") + "</url>" for u, t in sat)
    (KOK / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                     + ic + "\n</urlset>\n", encoding="utf-8")
    (KOK / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
    return len(sat)


def main():
    with open(KOK / "data" / "videos.csv", encoding="utf-8-sig", newline="") as f:
        videolar = [r for r in csv.DictReader(f) if r["liste"] in LISTELER and r["video"]]
    bilgi = json.loads(BILGI.read_text(encoding="utf-8"))
    with concurrent.futures.ThreadPoolExecutor(4) as x:
        acik = dict(zip((v["video"] for v in videolar), x.map(acik_mi, [v["video"] for v in videolar])))
    dolu = {k["adres"] for k in bilgi.values()}
    for v in videolar:
        if v["video"] not in bilgi:
            a = adres_kur(LISTELER[v["liste"]][1], v["baslik"], dolu)
            dolu.add(a)
            bilgi[v["video"]] = {"adres": a}
            print("Yeni kayıt (özet ve konuları data/ders-bilgi.json'a ekle):", v["baslik"])
    BILGI.write_text("{\n" + ",\n".join(json.dumps(i) + ": " + json.dumps(k, ensure_ascii=False) for i, k in bilgi.items()) + "\n}\n", encoding="utf-8")
    gruplar = {lid: sorted((v for v in videolar if v["liste"] == lid and acik[v["video"]]), key=lambda v: int(v["sira"])) for lid in LISTELER}
    CIKTI.mkdir(exist_ok=True)
    yazilan = {"index.html"}
    for vs in gruplar.values():
        for i, v in enumerate(vs):
            k = bilgi[v["video"]]
            ad = k["adres"] + ".html"
            (CIKTI / ad).write_text(ders_sayfasi(v, k, vs[i - 1] if i else None, vs[i + 1] if i + 1 < len(vs) else None, bilgi), encoding="utf-8")
            yazilan.add(ad)
    (CIKTI / "index.html").write_text(liste_sayfasi(gruplar, bilgi), encoding="utf-8")
    for p in CIKTI.glob("*.html"):
        if p.name not in yazilan:
            print("UYARI: artık listede olmayan sayfa:", p.name)
    n = harita(sorted("" if a == "index.html" else a for a in yazilan))
    print(len(yazilan) - 1, "ders sayfası,", n, "adresli site haritası.")
    for v in videolar:
        if not acik[v["video"]]:
            print("Henüz yayında değil, atlandı:", v["liste"], v["sira"], v["baslik"])


if __name__ == "__main__":
    main()
