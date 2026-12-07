import { NextResponse } from "next/server";
import { db, dbConfigured } from "@/lib/db";
import { CheckoutSchema, priceCheckout } from "@/lib/orders";
import { mailShop } from "@/lib/mail";
import { tl } from "@/lib/pricing";
import { clientIp, rateLimit } from "@/lib/ratelimit";

/**
 * Sipariş talebi: online ödeme kurulmadan önce sepet, fiyatı sunucuda yeniden hesaplanarak
 * "teklif talepleri" tablosuna kaydedilir. Yönetim > Teklif talepleri'nde görünür.
 */
export async function POST(req: Request) {
  if (!dbConfigured()) return NextResponse.json({ error: "Şu an talep alınamıyor." }, { status: 503 });
  if (!(await rateLimit("talep", clientIp(req), 5, 3600))) {
    return NextResponse.json({ error: "Çok fazla deneme yapıldı, lütfen biraz sonra tekrar deneyin." }, { status: 429 });
  }
  const parsed = CheckoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Bilgileri kontrol edin." }, { status: 400 });

  const d = parsed.data;
  const { lines, totals } = priceCheckout(d);
  const qty = lines.reduce((s, l) => s + l.qty, 0);
  const summary = [
    "SİPARİŞ TALEBİ (sepetten)",
    ...lines.map((l) => {
      const it = l.item;
      const extra = it.kind === "custom"
        ? ` [yazı: ${it.art.text ?? ""} / ${it.art.sub ?? ""}; renkler ${it.art.bg} ${it.art.border} ${it.art.fg}${it.fileName ? `; dosya: ${it.fileName}` : ""}${it.note ? `; not: ${it.note}` : ""}]`
        : "";
      return `• ${l.name} × ${l.qty} — ${tl(l.total)} (${l.detail})${extra}`;
    }),
    `Ara toplam ${tl(totals.subtotal)}${totals.couponDiscount ? `, kupon ${totals.coupon?.code} −${tl(totals.couponDiscount)}` : ""}, kargo ${tl(totals.shipping)}${totals.havaleDiscount ? `, havale indirimi −${tl(totals.havaleDiscount)}` : ""}`,
    `TOPLAM ${tl(totals.total)} · Ödeme tercihi: ${d.payment === "kart" ? "kart" : "havale"}`,
    `Adres: ${d.customer.address}, ${d.customer.district}/${d.customer.city}`,
    d.customer.invoice ? `Fatura: ${d.customer.invoice}` : "",
    d.note ? `Müşteri notu: ${d.note}` : "",
  ].filter(Boolean).join("\n").slice(0, 4000);

  try {
    const sql = await db();
    await sql`INSERT INTO quotes (name, company, phone, email, qty, message)
      VALUES (${d.customer.name}, ${null}, ${d.customer.phone}, ${d.customer.email}, ${qty}, ${summary})`;
  } catch (e) {
    console.error("talep kaydedilemedi", e);
    return NextResponse.json({ error: "Talep kaydedilemedi, lütfen tekrar deneyin." }, { status: 500 });
  }
  await mailShop(`Yeni sipariş talebi: ${d.customer.name} — ${tl(totals.total)}`, `${d.customer.phone} · ${d.customer.email}\n\n${summary}`);
  return NextResponse.json({ ok: true });
}
