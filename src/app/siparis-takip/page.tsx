"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/catalog";
import { clientApiFetch } from "@/lib/client-api";

type Order = { orderNo: string; total: string; cargo: string; status: string; paymentStatus: string; deliveryType?: string | null; fullName: string; city: string; address: string; paymentMethod: string; createdAt: string; items: { name: string; variantLabel?: string; price: string; quantity: number }[] };

export default function OrderTrackingPage() {
  const [form, setForm] = useState({ orderNo: "", email: "", phone: "" });
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setOrder(null);
    try {
      const res = await clientApiFetch("/api/orders/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || "Sipariş bulunamadı."); return; }
      setOrder(data.order);
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container py-10 pb-20">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>Sipariş Takip</span></div>
      <div className="mx-auto max-w-[560px]">
        <h1 className="mb-2 text-center text-[28px] font-bold">SİPARİŞ TAKİP</h1>
        <p className="mb-8 text-center text-sm text-gray-600">Sipariş numaranız ile e-posta adresinizi veya telefonunuzu girerek siparişinizi sorgulayabilirsiniz.</p>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <input required className="form-control !h-[46px]" value={form.orderNo} onChange={(e) => setForm({ ...form, orderNo: e.target.value })} placeholder="Sipariş Numarası (örn: IC12345678)" />
          <input type="email" className="form-control !h-[46px]" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="E-posta" />
          <input type="tel" className="form-control !h-[46px]" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telefon" />
          {error && <div className="rounded-custom border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</div>}
          <button disabled={busy} className="btn btn-primary w-full uppercase">{busy ? "SORGULANIYOR..." : "Siparişi Sorgula"}</button>
        </form>
        {order && (
          <div className="mt-8 rounded-custom border-custom p-5 text-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <b className="text-base">{order.orderNo}</b>
              <span className="rounded-full bg-[#e0f2fe] px-3 py-1 text-xs font-semibold text-[#00719a]">{order.status}</span>
            </div>
            <div className="mb-4 flex flex-col gap-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between gap-3"><span>{item.name}{item.variantLabel ? ` · ${item.variantLabel}` : ""} <b>×{item.quantity}</b></span><span className="font-semibold">{formatPrice(Number(item.price) * item.quantity)} TL</span></div>
              ))}
            </div>
            <div className="grid gap-2 border-t border-gray-100 pt-4">
              <div className="flex justify-between"><span className="text-gray-500">Kargo</span><span>{Number(order.cargo) === 0 ? "Ücretsiz" : `${formatPrice(Number(order.cargo))} TL`}</span></div>
              <div className="flex justify-between font-bold"><span>Toplam</span><span className="text-[#ff6100]">{formatPrice(Number(order.total))} TL</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Ödeme</span><span>{order.paymentMethod} · {order.paymentStatus}</span></div>
              {order.deliveryType && <div className="flex justify-between"><span className="text-gray-500">Teslimat Tipi</span><span>{order.deliveryType}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Teslimat</span><span>{order.fullName} · {order.city}</span></div>
              <div><span className="text-gray-500">Adres: </span>{order.address}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
