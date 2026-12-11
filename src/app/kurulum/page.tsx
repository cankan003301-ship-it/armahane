import type { Metadata } from "next";
import Link from "next/link";
import { adminConfigured } from "@/lib/admin";
import { dbConfigured } from "@/lib/db";
import { paytrConfigured } from "@/lib/paytr";
import { SITE } from "@/lib/site";

/**
 * Kurulum kontrol listesi. Yalnızca ayarın girilip girilmediğini gösterir, hiçbir değeri göstermez.
 * Vercel > Project > Settings > Environment Variables; değişiklikten sonra Deployments > Redeploy.
 */
export const metadata: Metadata = { title: "Kurulum", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Step = { done: boolean; title: string; why: string; how: string[]; optional?: boolean };

export default function Page() {
  const env = (k: string) => Boolean(process.env[k]);
  const steps: Step[] = [
    { done: dbConfigured(), title: "Veritabanı (Neon)", why: "Sipariş ve talepler burada saklanır.",
      how: ["Vercel → Storage → Create → Neon → projeye bağla. DATABASE_URL kendiliğinden eklenir."] },
    { done: adminConfigured(), title: "Yönetim paneli ve sipariş imzası", why: "Bu olmadan online sipariş açılmaz ve /yonetim paneline girilemez.",
      how: ["ADMIN_PASSWORD = panele gireceğin şifre (en az 8 karakter)", "ADMIN_SECRET = en az 16 karakterlik rastgele metin (ör. bir şifre üreticisinden 32 karakter). Kimseyle paylaşma."] },
    { done: env("BANK_IBAN"), title: "Havale bilgileri", why: "Havale seçen müşteri IBAN'ı sipariş sayfasında görür.",
      how: ["BANK_ACCOUNT_NAME = hesap sahibi", "BANK_NAME = banka adı", "BANK_IBAN = TR ile başlayan IBAN"] },
    { done: Boolean(SITE.seller.title && SITE.seller.address), title: "Satıcı bilgileri (yasal zorunluluk)", why: "Mesafeli satış sözleşmesi ve KVKK metninde yazmak zorunda.",
      how: ["SELLER_TITLE = ad soyad veya şirket unvanı", "SELLER_ADDRESS = açık adres", "SELLER_TAX = vergi dairesi / no", "SELLER_PHONE = telefon"] },
    { done: Boolean(SITE.whatsapp), title: "WhatsApp", why: "Sitede WhatsApp düğmesi ve iletişim bağlantıları çıkar.",
      how: ["NEXT_PUBLIC_WHATSAPP = 905xxxxxxxxx (başında + ve 0 olmadan)", "İsteğe bağlı: NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_INSTAGRAM"] },
    { done: env("RESEND_API_KEY") && env("SHOP_NOTIFY_EMAIL"), title: "E-posta bildirimleri", why: "Yeni sipariş ve talepler sana, sipariş durumu müşteriye e-postayla gider.",
      how: ["resend.com'da ücretsiz hesap → API Keys → anahtar oluştur → RESEND_API_KEY", "SHOP_NOTIFY_EMAIL = bildirimlerin geleceği e-posta"] },
    { done: env("BLOB_READ_WRITE_TOKEN"), title: "Dosya yükleme (Vercel Blob)", why: "Müşteri logo yükleyebilir, sen tasarım önizlemesi gönderebilirsin.",
      how: ["Vercel → Storage → Create → Blob → projeye bağla. BLOB_READ_WRITE_TOKEN kendiliğinden eklenir."] },
    { done: paytrConfigured(), optional: true, title: "Kartla ödeme (PayTR)", why: "Kredi kartı ile ödeme. Girilmezse sadece havale çalışır.",
      how: ["PayTR Mağaza Paneli → Bilgi: PAYTR_MERCHANT_ID, PAYTR_MERCHANT_KEY, PAYTR_MERCHANT_SALT", "PAYTR_TEST_MODE = 1 (test bitince 0)",
        `PayTR → Ayarlar → Bildirim URL: ${SITE.url}/api/paytr/bildirim`] },
  ];
  const required = steps.filter((s) => !s.optional);
  const doneCount = required.filter((s) => s.done).length;
  const canSell = steps[0].done && steps[1].done && steps[2].done;

  return (
    <section className="section">
      <div className="narrow">
        <span className="eyebrow">Mağaza sahibi için</span>
        <h1>Kurulum</h1>
        <p className="lead">Zorunlu adımlar: {doneCount} / {required.length} tamam.</p>
        <div className={`alert ${canSell ? "ok" : "warn"}`}>
          {canSell ? "Site havale ile sipariş alabiliyor." : "Site şu an online sipariş alamıyor; müşteriler yalnızca sipariş talebi bırakabiliyor. İlk üç adım tamamlanınca satış açılır."}
        </div>
        <p className="small muted">Ayarlar Vercel → proje → Settings → Environment Variables bölümüne girilir. Her değişiklikten sonra Deployments → son sürüm → Redeploy.</p>
        <ol style={{ listStyle: "none", padding: 0, display: "grid", gap: 12 }}>
          {steps.map((s, i) => (
            <li key={s.title} className="card" style={s.done ? { opacity: 0.75 } : { borderColor: "var(--brand)" }}>
              <div className="row between">
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>{i + 1}. {s.title}{s.optional ? <span className="muted small"> (isteğe bağlı)</span> : null}</h2>
                <span className={`pill ${s.done ? "teslim" : "odeme-bekliyor"}`}>{s.done ? "Tamam" : "Eksik"}</span>
              </div>
              <p className="muted" style={{ margin: "6px 0" }}>{s.why}</p>
              {!s.done && <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>{s.how.map((h) => <li key={h} style={{ overflowWrap: "anywhere" }}><code>{h}</code></li>)}</ul>}
            </li>
          ))}
        </ol>
        <p style={{ marginTop: 20 }}>Kurulum bitince: <Link className="link" href="/yonetim">Yönetim paneli</Link> · README dosyasında ayrıntılar var.</p>
      </div>
    </section>
  );
}
