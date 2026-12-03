/** Rehber yazıları: Google'da "nasıl yapılır" aramalarından ziyaretçi getirmek için. */
import { ARTWORKS, ARTWORK_FREE_FROM_QTY, BACKINGS, QTY_DISCOUNTS, SHIPPING, SIZE_TIERS, quoteCustom } from "@/lib/pricing";

export type Block = { h?: string; p?: string; list?: string[] };
export type Guide = { slug: string; title: string; description: string; date: string; blocks: Block[] };

export const GUIDES: Guide[] = [
  {
    slug: "utuyle-yapisan-arma-nasil-yapistirilir",
    title: "Ütüyle yapışan arma nasıl yapıştırılır? (Adım adım)",
    description: "Ütüyle yapışan nakış armayı kumaşa kalıcı yapıştırmanın doğru sıcaklığı, süresi ve sık yapılan hatalar.",
    date: "2026-11-21",
    blocks: [
      { p: "Ütüyle yapışan armaların arkasında ısıyla eriyen bir yapıştırıcı tabaka vardır. Doğru ısı ve baskıyla pamuklu, kot ve polyester karışımlı kumaşlara dakikalar içinde yapışır." },
      { h: "İhtiyacın olanlar", list: ["Buharsız ütü (buhar kapalı)", "İnce pamuklu bez veya pişirme kağıdı", "Sert ve düz bir yüzey (ütü masası yerine masa daha iyi)"] },
      { h: "Adımlar", list: [
        "Kumaşı yıka ve kurut; yumuşatıcı yapıştırmayı zayıflatır.",
        "Ütüyü pamuk ayarına getir (yaklaşık 150–160°C), buharı kapat.",
        "Yapıştıracağın yeri 10 saniye ütüleyerek ısıt ve düzleştir.",
        "Armayı yerleştir, üzerine ince bezi koy.",
        "Ütüyü kaydırmadan, tüm ağırlığınla 25–30 saniye bastır.",
        "Kumaşı ters çevir, arkadan da 20 saniye ütüle.",
        "Soğumasını bekle (2–3 dakika); sıcakken kenarlarını kontrol etme.",
      ] },
      { h: "Sık yapılan hatalar", list: [
        "Ütüyü gezdirmek: arma kayar, yapıştırıcı eşit dağılmaz. Sadece bastır.",
        "Buhar açık bırakmak: nem yapışmayı zayıflatır.",
        "Naylon, deri, su geçirmez ve esnek spor kumaşlara ütülemek: bu kumaşlar ısıya dayanmaz; dikilecek veya cırt cırt seç.",
      ] },
      { h: "Daha uzun ömür için", p: "Yapıştırdıktan sonra kenarlardan birkaç dikiş at. 30°C'de ters çevirerek yıka ve kurutma makinesinde yüksek ısı kullanma." },
    ],
  },
  {
    slug: "nakis-arma-icin-logo-nasil-hazirlanir",
    title: "Nakış arma için logo nasıl hazırlanır?",
    description: "Logonu nakışa uygun hale getirmek için dosya formatı, renk sayısı, en küçük yazı boyutu ve çizgi kalınlığı rehberi.",
    date: "2026-11-21",
    blocks: [
      { p: "Nakış, baskıdan farklı olarak görüntüyü iplikle örer. Bu yüzden ekranda güzel görünen her detay iplikte aynı çıkmaz. Birkaç basit kuralla sonuç çok daha net olur." },
      { h: "En iyi dosya formatları", list: ["Vektör: AI, EPS, SVG veya vektörel PDF (en iyisi)", "Yüksek çözünürlüklü PNG (en az 1000 px, şeffaf zemin)", "Fotoğraf veya ekran görüntüsü de olur; düzenleme ücreti çıkabilir"] },
      { h: "Nakışta neler değişir?", list: [
        "Yazılar: Harf yüksekliği 5 mm'nin altındaysa okunmaz. Küçük armada yazıyı kısa tut.",
        "İnce çizgiler: 1 mm'den ince çizgiler kalınlaşır, birbirine yakın olanlar birleşir.",
        "Renk geçişi (gradyan) ve gölge: düz renklere bölünür.",
        "Çok küçük detaylar: birleştirilir veya çıkarılır.",
      ] },
      { h: "Renk sayısı", p: "Her renk ayrı bir iplik demektir. 3–5 renk çoğu logo için yeterlidir. Kurumsal rengin varsa Pantone kodunu sipariş notuna yaz; en yakın iplik tonunu eşleştiririz." },
      { h: "Emin değil misin?", p: "Logonu olduğu gibi gönder. Nakışa uyarlanmış önizlemeyi üretimden önce onayına sunuyoruz; onaylamadan üretmiyoruz." },
    ],
  },
  {
    slug: "arma-boyutu-nasil-secilir",
    title: "Arma boyutu nasıl seçilir? Kullanım yerine göre ölçüler",
    description: "Göğüs, kol, şapka, çanta ve sırt için önerilen nakış arma boyutları.",
    date: "2026-11-21",
    blocks: [
      { p: "Ölçü her zaman armanın en uzun kenarıdır. Yuvarlak armada çap, dikdörtgende uzun kenar." },
      { h: "Önerilen ölçüler", list: [
        "Göğüs (sol üst): 6–9 cm",
        "Kol / omuz: 7–9 cm",
        "Şapka önü: 5–6 cm yükseklik",
        "Çanta, sırt çantası: 6–10 cm",
        "Yelek / ceket sırtı: 15–25 cm",
        "Bebek ve çocuk kıyafetleri: 4–6 cm",
      ] },
      { h: "Küçük mü büyük mü?", p: "Logoda yazı varsa bir boy büyük seç; yazı okunaklı kalır. Sadece simgeyse küçük arma daha şık durur. Arma Tasarla sayfasındaki cetvel, seçtiğin boyutu madeni parayla karşılaştırır." },
    ],
  },
  {
    slug: "nakis-arma-mi-baski-mi",
    title: "Nakış arma mı, baskı mı? Hangisini seçmeli?",
    description: "Nakış arma ile DTF/serigrafi baskıyı dayanıklılık, görünüm ve maliyet açısından karşılaştırıyoruz.",
    date: "2026-11-21",
    blocks: [
      { h: "Nakış armanın avantajları", list: ["Çok dayanıklı: yüzlerce yıkamada solmaz, çatlamaz", "Kabartmalı, premium görünüm", "Tak-çıkar (cırt cırt) veya farklı kıyafetlere aktarma imkânı", "Kıyafet sökülmeden değiştirilebilir"] },
      { h: "Baskının avantajları", list: ["Fotoğraf ve renk geçişlerini birebir verir", "Çok büyük alanlarda daha ekonomik", "Kumaşla bütünleşik, ince his"] },
      { h: "Kısa karar", p: "Logo, arma, yazı ve uzun ömür istiyorsan nakış. Fotoğraf gibi detaylı ve geniş bir görsel istiyorsan baskı. Kurumsal üniformalarda en çok tercih edilen nakıştır; profesyonel görünür ve yıllarca dayanır." },
    ],
  },
];

const n = (x: number) => x.toLocaleString("tr-TR", { minimumFractionDigits: x % 1 ? 2 : 0, maximumFractionDigits: 2 });
const unit = (cm: number, qty: number) => n(quoteCustom({ cm, colors: 4, qty, backing: "dikis", artwork: "hazir" }).unit);

/** Fiyat rehberi: rakamlar pricing.ts'ten üretilir, fiyat değişince yazı da güncellenir. */
const PRICE_GUIDE: Guide = {
  slug: "nakis-arma-fiyatlari",
  title: "Nakış arma fiyatları 2026: adet, boyut ve renge göre",
  description: "Özel nakış arma ve yama fiyatları neye göre belirlenir? Boyut, renk sayısı, adet indirimi ve dijitalleştirme ücretiyle güncel fiyat tablosu.",
  date: "2026-12-03",
  blocks: [
    { p: "Nakış arma fiyatı dört şeye bağlıdır: boyut, renk sayısı, adet ve arka yüzey. Bunlara sipariş başına bir kez ödenen dijitalleştirme (tasarımı nakış makinesine aktarma) ücreti eklenir. Aşağıdaki rakamlar Armahane'nin güncel fiyatlarıdır." },
    { h: "Boyuta göre başlangıç fiyatları (1 adet, 4 renge kadar)", list: SIZE_TIERS.map((t, i) => `${i ? SIZE_TIERS[i - 1].maxCm + 1 : 3}–${t.maxCm} cm: ${n(t.price)} ₺`) },
    { h: "Adet arttıkça birim fiyat düşer", list: [...QTY_DISCOUNTS].reverse().map((d) => `${d.minQty}+ adet: %${Math.round(d.rate * 100)} indirim`) },
    { h: "Örnek: 7 cm, 4 renk, dikilecek arma", list: [1, 10, 50, 100, 250].map((q) => `${q} adet: birim ${unit(7, q)} ₺`) },
    { h: "Dijitalleştirme ücreti (sipariş başına bir kez)", list: [...ARTWORKS.map((a) => `${a.label}: ${n(a.fee)} ₺`), `${ARTWORK_FREE_FROM_QTY} adet ve üzeri siparişlerde ücretsiz; tekrar siparişte alınmaz.`] },
    { h: "Arka yüzey farkı (adet başı)", list: BACKINGS.map((b) => `${b.label}: ${b.perUnit ? `+${n(b.perUnit)} ₺` : "ek ücret yok"}`) },
    { h: "Fiyatı düşürmenin 4 yolu", list: [
      "Renk sayısını 4 ile sınırla; 5. renkten itibaren adet başı ücret eklenir.",
      "Adet eşiğine yakınsan (ör. 45 adet) bir sonraki basamağa çık; birim fiyat düşer.",
      "Logonun vektör dosyasını gönder; düzenleme gerektiren logolarda dijitalleştirme ücreti artar.",
      `Siparişi ${n(SHIPPING.freeFrom)} ₺ üzerine tamamla; kargo ücretsiz olur. Havale ile ödersen ayrıca %3 indirim.`,
    ] },
    { p: "Kendi seçimlerinle kesin fiyatı Arma Tasarla sayfasında anında görebilirsin." },
  ],
};

const MORE: Guide[] = [
  PRICE_GUIDE,
  {
    slug: "yama-nasil-dikilir",
    title: "Arma (yama) nasıl dikilir? Elde ve makinede adım adım",
    description: "Dikilecek nakış armayı ceket, çanta ve şapkaya elde veya dikiş makinesinde düzgünce dikmenin yolu; iplik ve iğne seçimi.",
    date: "2026-12-03",
    blocks: [
      { p: "Dikilecek arma en dayanıklı yöntemdir: yıkamada kalkmaz, deri ve naylon gibi ütü tutmayan kumaşlarda da kullanılır." },
      { h: "Gerekenler", list: ["Armanın kenar rengine uygun polyester iplik (ya da şeffaf misina iplik)", "İnce, keskin iğne; deri için deri iğnesi", "Toplu iğne veya kumaş yapıştırıcı (sabitlemek için)"] },
      { h: "Elde dikiş", list: [
        "Armayı yerleştir, 3–4 toplu iğneyle sabitle.",
        "İpliği ikiye katlayıp düğümle; iğneyi kumaşın arkasından, armanın kalın kenarının hemen içinden çıkar.",
        "Kenarın dışına doğru küçük, 3–4 mm aralıklı çapraz (kenar) dikişleriyle tüm çevreyi dolaş.",
        "Bitişte arkada 2–3 kez düğüm at.",
      ] },
      { h: "Makinede dikiş", list: [
        "Düz dikiş ayağı, orta uzunlukta (2,5–3 mm) düz dikiş seç.",
        "Kalın overlok kenarın hemen iç çizgisinden, yavaş hızla dön; köşelerde iğne aşağıdayken ayağı kaldırıp kumaşı çevir.",
        "Şapka ve dar kol gibi yerlerde makine yerine elde dikiş daha kolaydır.",
      ] },
      { h: "İpucu", p: "Ütüyle yapışan armayı da önce ütüleyip sonra kenarından dikebilirsin; en uzun ömürlü yöntem budur." },
    ],
  },
  {
    slug: "cirt-cirtli-arma-nedir",
    title: "Cırt cırtlı arma nedir, nerelerde kullanılır?",
    description: "Velcro (cırt cırt) arka yüzeyli nakış armanın avantajları, yelek ve çantaya uygulanması, erkek-dişi bant farkı.",
    date: "2026-12-03",
    blocks: [
      { p: "Cırt cırtlı armanın arkasında kancalı (sert) bant bulunur. Kıyafette ya da çantada ise tüylü (yumuşak) bant olur. İkisi birleşince arma sağlam tutar ama istenince saniyeler içinde sökülür." },
      { h: "Nerede kullanılır?", list: ["İş güvenliği yelekleri ve üniformalar (isim ve görev etiketi)", "Taktik ve outdoor çantalar, sırt çantaları", "Motor ve outdoor montları", "Kulüp ve takım çantaları (sezona göre değişen armalar)"] },
      { h: "Avantajları", list: ["Kıyafeti yıkarken armayı çıkarabilirsin; arma daha uzun yaşar.", "Bir armayı birden fazla kıyafette kullanırsın.", "Görev, isim veya ekip değişince sadece arma değişir."] },
      { h: "Karşı bant nasıl eklenir?", p: "Kıyafette tüylü bant yoksa, armanın boyutunda tüylü bandı kıyafete dikmen gerekir; ütüyle yapışan tüylü bantlar uzun ömürlü değildir. Karşı bant da istersen sipariş notuna yaz; fiyatını birlikte bildirelim." },
    ],
  },
];

GUIDES.push(...MORE);

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug) ?? null;
