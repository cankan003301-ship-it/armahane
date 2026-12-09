# Kampanya ve kupon önerileri (Aralık 2026 – Şubat 2027)

Kuponlar `src/lib/pricing.ts` içindeki `COUPONS` listesinden yönetilir. `from` ve `until` (YYYY-AA-GG) verilen kupon o tarihlerde kendiliğinden açılır ve kapanır; süresi dolunca müşteri "Bu kampanyanın süresi doldu" uyarısını görür.

**Hiçbir kampanya kendiliğinden açılmadı.** Onayladıklarınızı söyleyin, ekleyeyim.

## Mevcut kuponlar

| Kod | İndirim | Alt limit | Amaç |
|---|---|---|---|
| HOSGELDIN10 | %10 | 300 ₺ | İlk sipariş (duyuru bandında yazıyor) |
| ARMA100 | 100 ₺ | 1.500 ₺ | Sepet tutarını büyütme |

## Önerilen kampanyalar

| # | Kod | İndirim | Alt limit | Tarih | Neden |
|---|---|---|---|---|---|
| 1 | YILBASI15 | %15 | 400 ₺ | 14–28 Aralık | Yılbaşı hediyesi (isimlik, nazar, lale). Kargo süresi düşünülerek 28 Aralık'ta biter. |
| 2 | EKIP250 | 250 ₺ | 2.500 ₺ | 1 Ocak – 15 Şubat | Yeni yıl üniforma ve iş kıyafeti yenileme dönemi; şirketlere yönelik. |
| 3 | SEZON2 | %5 ek | 1.000 ₺ | 5 Ocak – 15 Şubat | Spor kulüplerinin ikinci yarı formaları. Adet indirimine ek olarak. |
| 4 | MEZUN26 | %10 | 3.000 ₺ | 1 Mart – 31 Mayıs | Okul ve mezuniyet armaları; okul yönetimlerine teklifle birlikte. |

Koda eklenecek satır örneği (onaydan sonra):

```ts
{ code: "YILBASI15", label: "Yılbaşına özel %15", type: "percent", value: 0.15, minSubtotal: 400, from: "2026-12-14", until: "2026-12-28" },
```

## Kâr kontrolü

Kampanya fiyatı maliyetin altına düşmemeli. En kötü durum (havale %3 + kupon + 250+ adet indirimi %40) birlikte uygulanabilir. Kendi birim maliyetinizi (iplik, tela, makine süresi, kargo) bana iletirseniz her kampanya için en düşük kârı hesaplayıp tabloya ekleyeyim.

## Kampanyasız dönüşüm önerileri

1. **Teklif sonrası takip:** Teklif talebine 24 saat içinde dönülmediyse WhatsApp'tan hatırlatma. Yönetim panelindeki teklif durumları bunun için var.
2. **Numune paketi:** 5 farklı hazır armadan oluşan, kurumsal müşteriye kargolanan bir paket. Bedeli ilk siparişten düşülür.
3. **Tekrar sipariş:** Siparişten 3 ay sonra "aynı armadan tekrar ister misin?" e-postası. Dijitalleştirme ücreti alınmadığı için müşteriye avantajlı.
4. **Yorum toplama:** Teslimden 5 gün sonra fotoğraflı yorum isteği. Ürün sayfalarında yorum bölümü ancak gerçek yorumlar geldiğinde açılmalı; sahte veya boş yorum gösterilmemeli.
