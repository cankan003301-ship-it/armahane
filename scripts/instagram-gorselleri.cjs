/**
 * Instagram gönderi görselleri (1080×1080 PNG) üretir.
 * Kullanım: npm run build && npx next start -p 3100   (ayrı terminalde)
 *           node scripts/instagram-gorselleri.cjs
 * Arma çizimleri sitenin kendi sayfalarından alınır; gerçek fotoğraflar gelince onlar tercih edilmeli.
 */
const { chromium } = require("playwright");
const path = require("node:path");

const BASE = process.env.BASE || "http://localhost:3100";
const OUT = path.join(__dirname, "..", "pazarlama", "instagram");

const POSTS = [
  { file: "01-tanisma.png", from: "/", sel: ".hero-art", title: "Logonu yükle,\narmanı biz işleyelim.", sub: "Tek adetten toplu üretime · fiyatı sitede anında gör" },
  { file: "02-kulup.png", from: "/kulup-armasi", sel: ".hero-art .p", title: "Kulübünün arması\nformada.", sub: "25 adette birim fiyat sitede · önizleme onaylı" },
  { file: "03-sirket.png", from: "/sirket-logosu-nakis", sel: ".hero-art .p", title: "Şirket logon,\nüniformada.", sub: "Kurumsal fatura · numune · toplu indirim" },
  { file: "04-isim.png", from: "/isim-yamasi", sel: ".hero-art .p", title: "Nakış isimlik.\nTek adetten.", sub: "Cırt cırt · ütüyle · dikilecek" },
  { file: "05-kackar.png", from: "/urun/kackar-zirve-3937", sel: ".gallery", title: "Kaçkar Zirve 3937", sub: "Zirveyi çantana taşı" },
  { file: "06-lale.png", from: "/urun/lale", sel: ".gallery", title: "Lale", sub: "Anadolu motifleri koleksiyonu" },
  { file: "07-motor.png", from: "/motor-yelek-armasi", sel: ".hero-art .p", title: "Yelek sırtına\n20 cm arma.", sub: "Motor kulüpleri için" },
  { file: "08-nazar.png", from: "/urun/nazar", sel: ".gallery", title: "Nazar", sub: "Küçük ama etkili · 5 cm" },
  { file: "09-okul.png", from: "/okul-armasi", sel: ".hero-art .p", title: "Mezuniyet arması\nhazır mı?", sub: "Sınıf sınıf paketliyoruz" },
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
  for (const p of POSTS) {
    await page.goto(BASE + p.from, { waitUntil: "networkidle" });
    const svg = await page.$eval(`${p.sel} svg`, (el) => el.outerHTML);
    const html = `<!doctype html><html><head><meta charset="utf-8">
      <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&family=Manrope:wght@500;700&display=swap" rel="stylesheet">
      <style>
        *{box-sizing:border-box;margin:0}
        body{width:1080px;height:1080px;background:#f6f1e7;font-family:Manrope,sans-serif;color:#1c2230;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:70px 70px 60px;position:relative}
        body:before{content:"";position:absolute;inset:28px;border:4px dashed #d9a441;border-radius:36px;opacity:.7}
        .art{width:560px;height:560px;display:grid;place-items:center;filter:drop-shadow(0 22px 30px rgba(28,34,48,.25))}
        .art svg{width:100%;height:100%}
        h1{font:700 74px/1.02 Oswald,sans-serif;text-align:center;white-space:pre-line}
        p{font-size:30px;color:#3a4252;text-align:center;margin-top:14px}
        .brand{position:absolute;top:58px;left:70px;font:700 30px Oswald;letter-spacing:.06em;color:#c8452c}
      </style></head><body><div class="brand">ARMAHANE</div><div class="art">${svg}</div>
      <div><h1>${p.title}</h1><p>${p.sub}</p></div></body></html>`;
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(OUT, p.file) });
    console.log("✓", p.file);
  }
  await browser.close();
})();
