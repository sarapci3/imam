"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";
import { clientApiFetch } from "@/lib/client-api";

type OrderItem = { id: number; name: string; variantLabel?: string; image: string | null; price: string; quantity: number };
type Order = { id: number; orderNo: string; total: string; cargo: string; status: string; deliveryType?: string | null; fullName: string; address: string; city: string; paymentMethod: string; createdAt: string; note: string | null; items: OrderItem[] };

export default function OrdersPage() {
  const { user, loading } = useStore();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => { if (!loading && !user) router.push("/uye-girisi-sayfasi?next=/uye-siparisleri"); }, [loading, user, router]);
  useEffect(() => {
    if (!user) return;
    clientApiFetch("/api/orders", { cache: "no-store" }).then((r) => r.json()).then((d) => setOrders(d.orders ?? [])).finally(() => setLoadingOrders(false));
  }, [user]);

  if (!user) return <div className="container py-20 text-center text-gray-500">Yönlendiriliyorsunuz...</div>;

  return (
    <div className="container py-8 pb-16">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>Siparişlerim</span></div>
      <h1 className="text-2xl lg:text-3xl font-bold mb-6">Siparişlerim</h1>
      {loadingOrders ? <div className="text-gray-500 text-sm">Siparişler yükleniyor...</div> : orders.length === 0 ? (
        <div className="empty-state border-custom rounded-custom">
          <div className="text-5xl mb-4">📦</div>
          <h2 className="text-xl font-semibold mb-2">Henüz siparişiniz yok</h2>
          <p className="text-gray-600 text-sm mb-5">İlk siparişinizi vererek 1887&apos;den gelen lezzeti deneyin.</p>
          <Link href="/kategori/baklavalar" className="btn btn-primary">Ürünleri İncele</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((o) => (
            <div key={o.id} className="border-custom rounded-custom overflow-hidden">
              <button className="w-full flex flex-wrap items-center justify-between gap-3 bg-[#f9fafb] px-4 py-3 text-left" onClick={() => setOpen(open === o.id ? null : o.id)}>
                <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
                  <span><b>Sipariş No:</b> {o.orderNo}</span>
                  <span className="text-gray-500">{new Date(o.createdAt).toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" })}</span>
                  <span><b>{formatPrice(Number(o.total))} TL</b></span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-[#e0f2fe] text-[#00719a] px-3 py-1 rounded-full font-semibold">{o.status}</span>
                  <span className="text-[#ff6100] text-sm">{open === o.id ? "▲" : "▼"}</span>
                </div>
              </button>
              {open === o.id && (
                <div className="p-4">
                  <div className="flex flex-col gap-3 mb-4">
                    {(o.items ?? []).map((i) => (
                      <div key={i.id} className="flex gap-3 items-center text-sm">
                        {i.image && <img src={i.image} alt="" style={{ width: 56, height: 56, objectFit: "scale-down", border: "1px solid #e5e7eb", borderRadius: 8 }} />}
                        <span className="grow">{i.name}{i.variantLabel && <span className="block text-xs font-medium text-[#ff6100]">{i.variantLabel}</span>} <b>×{i.quantity}</b></span>
                        <span className="font-semibold">{formatPrice(Number(i.price) * i.quantity)} TL</span>
                      </div>
                    ))}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm bg-[#f9fafb] rounded-custom p-4">
                    <div><b>Teslimat:</b> {o.fullName} · {o.city}</div>
                    <div><b>Ödeme:</b> {o.paymentMethod}</div>
                    {o.deliveryType && <div><b>Teslimat Tipi:</b> {o.deliveryType}</div>}
                    <div className="sm:col-span-2"><b>Adres:</b> {o.address}</div>
                    <div><b>Kargo:</b> {Number(o.cargo) === 0 ? "Ücretsiz" : `${formatPrice(Number(o.cargo))} TL`}</div>
                    <div><b>Durum:</b> {o.status}</div>
                    {o.note && <div className="sm:col-span-2"><b>Not:</b> {o.note}</div>}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
