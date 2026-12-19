"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { formatPrice } from "@/lib/catalog";
import { clientApiFetch } from "@/lib/client-api";
import { buildWhatsappOrderUrl, isWhatsappMethodLabel } from "@/lib/whatsapp";
import { useStore } from "@/components/StoreProvider";

type OrderItem = { name: string; variantLabel?: string; price?: string | number; quantity: number };
type Order = { orderNo: string; total: string; status: string; fullName: string; city: string; address?: string; paymentMethod?: string; paymentStatus?: string; deliveryMethod?: string; items?: OrderItem[] };

function SuccessContent() {
  const params = useSearchParams();
  const no = params.get("no") ?? "";
  const { user, settings } = useStore();
  const [order, setOrder] = useState<Order | null>(null);
  const openedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("lastOrder");
      if (raw) {
        const parsed = JSON.parse(raw) as Order & { accessToken?: string };
        if (parsed.orderNo === no) { setOrder(parsed); return; }
      }
    } catch { /* ignore */ }
    clientApiFetch("/api/orders", { cache: "no-store" }).then((r) => r.json()).then((d) => {
      const found = (d.orders ?? []).find((o: Order) => o.orderNo === no);
      if (found) setOrder(found);
    }).catch(() => {});
  }, [no]);

  const isWhatsapp = !!order && isWhatsappMethodLabel(order.paymentMethod);
  const waUrl = useMemo(() => {
    if (!order || !isWhatsapp) return "";
    return buildWhatsappOrderUrl(settings?.whatsappNumber, {
      orderNo: order.orderNo,
      fullName: order.fullName,
      total: Number(order.total),
      city: order.city,
      address: order.address,
      deliveryMethod: order.deliveryMethod,
      items: (order.items ?? []).map((item) => ({
        name: item.name, variantLabel: item.variantLabel, quantity: item.quantity,
        price: item.price !== undefined ? Number(item.price) * item.quantity : undefined,
      })),
    });
  }, [order, isWhatsapp, settings?.whatsappNumber]);

  // Try to open WhatsApp automatically once; the visible button below is the reliable fallback.
  useEffect(() => {
    if (!waUrl || openedRef.current) return;
    openedRef.current = true;
    try { window.open(waUrl, "_blank", "noopener,noreferrer"); } catch { /* popup blocked -> button remains */ }
  }, [waUrl]);

  return (
    <div className="mx-auto max-w-[640px] text-center">
      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">✓</div>
      <h1 className="mb-2 text-2xl font-bold lg:text-3xl">Siparişiniz Alındı!</h1>
      <p className="mb-6 text-sm text-gray-600">Teşekkür ederiz. Siparişiniz en kısa sürede özenle hazırlanıp kargoya teslim edilecektir.</p>

      {isWhatsapp && waUrl && (
        <div className="mb-6 rounded-custom border border-[#c7f0d8] bg-[#f0fdf4] p-5 text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.4 0-.6.1-.8l.5-.6c.2-.2.2-.4.3-.6s0-.5-.1-.7l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4a3.6 3.6 0 0 0-1.1 2.6 6.3 6.3 0 0 0 1.3 3.3 13.4 13.4 0 0 0 5.3 4.7c.7.3 1.3.5 1.8.6a4.2 4.2 0 0 0 1.9.2 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.6-.4ZM12 21.5a9.5 9.5 0 0 1-4.8-1.3L2 21.5l1.3-5A9.5 9.5 0 1 1 12 21.5Z"/></svg>
            </span>
            <div>
              <div className="font-semibold text-[#128c4a]">Siparişinizi WhatsApp&apos;tan tamamlayın</div>
              <div className="text-xs text-gray-600">Sipariş numaranız hazır mesaja eklendi. WhatsApp açıldıysa &quot;Gönder&quot;e basmanız yeterlidir.</div>
            </div>
          </div>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn mt-4 w-full bg-[#25D366] text-white hover:bg-[#1eb457]">
            WhatsApp&apos;tan Siparişi Gönder ({order?.orderNo})
          </a>
          <p className="mt-2 text-center text-[11px] text-gray-500">WhatsApp penceresi açılmadıysa bu butona dokunun.</p>
        </div>
      )}

      {order && (
        <div className="mb-6 rounded-custom border-custom p-5 text-left text-sm">
          <div className="mb-3 flex justify-between border-b border-gray-100 pb-3"><span className="text-gray-500">Sipariş No</span><b>{order.orderNo}</b></div>
          <div className="mb-3 flex justify-between border-b border-gray-100 pb-3"><span className="text-gray-500">Durum</span><span className="font-semibold text-[#00719a]">{order.status}</span></div>
          {order.paymentMethod && <div className="mb-3 flex justify-between border-b border-gray-100 pb-3"><span className="text-gray-500">Ödeme</span><span>{order.paymentMethod}{order.paymentStatus ? ` · ${order.paymentStatus}` : ""}</span></div>}
          {order.deliveryMethod && <div className="mb-3 flex justify-between border-b border-gray-100 pb-3"><span className="text-gray-500">Teslimat Tipi</span><span>{order.deliveryMethod}</span></div>}
          <div className="mb-3 flex justify-between border-b border-gray-100 pb-3"><span className="text-gray-500">Toplam</span><b className="text-base text-[#ff6100]">{formatPrice(Number(order.total))} TL</b></div>
          <div className="flex justify-between"><span className="text-gray-500">Teslimat</span><span>{order.fullName} · {order.city}</span></div>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {user ? <Link href="/uye-siparisleri" className="btn btn-primary">Siparişlerimi Gör</Link> : <Link href="/siparis-takip" className="btn btn-primary">Siparişimi Takip Et</Link>}
        <Link href="/" className="btn btn-outline-primary">Alışverişe Devam Et</Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return <div className="container py-14 pb-20"><Suspense><SuccessContent /></Suspense></div>;
}
