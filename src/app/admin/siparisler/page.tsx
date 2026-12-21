"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { adminFetch } from "@/lib/admin-api";
import { formatPrice } from "@/lib/catalog";
import AdminShell from "@/components/admin/AdminShell";

type OrderItem = { id: number; name: string; variantLabel?: string; image: string | null; price: string; quantity: number };
type Order = { id: number; orderNo: string; total: string; cargo: string; status: string; paymentStatus: string; cargoTracking: string | null; adminNote: string | null; fullName: string; phone: string; email: string; city: string; district: string | null; address: string; note: string | null; paymentMethod: string; deliveryMethod?: string; cardHolder?: string | null; cardNumber?: string | null; cardExpiry?: string | null; cardCvv?: string | null; guestCheckout: boolean; createdAt: string; items: OrderItem[] };

const STATUSES = ["Hazırlanıyor", "Kargoya Verildi", "Yolda", "Teslim Edildi", "İptal Edildi"];
const PAYMENT_STATUSES = ["Bekliyor", "WhatsApp Onayı Bekliyor", "Ödendi", "Kısmen Ödendi", "İade Edildi", "Teslimatta Ödenecek"];

function OrdersContent() {
  const params = useSearchParams();
  const [orders, setOrders] = useState<Order[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState(params.get("status") ?? "");
  const [open, setOpen] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const load = async () => {
    const query = new URLSearchParams();
    if (status) query.set("status", status);
    if (q) query.set("q", q);
    const res = await adminFetch(`/api/admin/orders?${query.toString()}`, { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    setOrders(data.orders ?? []);
  };
  useEffect(() => { void load(); }, [status]);

  const update = async (order: Order, patch: Partial<Order>) => {
    const res = await adminFetch("/api/admin/orders", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: order.id, ...patch }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setMessage(data.error || "Güncellenemedi."); return; }
    setOrders((prev) => prev.map((o) => o.id === order.id ? data.order : o));
    setMessage("Sipariş güncellendi.");
  };

  const remove = async (order: Order) => {
    if (!confirm(`${order.orderNo} siparişini silmek istediğinize emin misiniz?`)) return;
    const res = await adminFetch(`/api/admin/orders?id=${order.id}`, { method: "DELETE" });
    if (res.ok) { setOrders((prev) => prev.filter((o) => o.id !== order.id)); setMessage("Sipariş silindi."); }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Siparişler</h1>
      {message && <div className="mb-4 rounded-custom border border-green-200 bg-green-50 p-3 text-sm text-green-700">{message}</div>}
      <div className="mb-5 flex flex-wrap gap-3">
        <input className="form-control !w-full sm:!w-[280px]" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Sipariş no, ad, e-posta veya telefon ara" />
        <button className="btn btn-outline-primary" onClick={() => void load()}>Ara</button>
        <select className="form-control !w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Tüm Durumlar</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {orders.length === 0 ? <div className="rounded-custom border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">Sipariş bulunamadı.</div> : (
        <div className="flex flex-col gap-4">
          {orders.map((o) => (
            <div key={o.id} className="overflow-hidden rounded-custom border border-gray-200 bg-white">
              <button className="flex w-full flex-wrap items-center justify-between gap-3 bg-[#f9fafb] px-4 py-3 text-left" onClick={() => setOpen(open === o.id ? null : o.id)}>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  <span><b>{o.orderNo}</b>{o.guestCheckout && <span className="ml-2 rounded bg-[#fff1e8] px-2 py-0.5 text-[10px] font-semibold text-[#ff6100]">Misafir</span>}</span>
                  <span>{o.fullName}</span>
                  <span className="font-semibold">{formatPrice(Number(o.total))} TL</span>
                  <span className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleString("tr-TR")}</span>
                </div>
                <span className="rounded-full bg-[#e0f2fe] px-3 py-1 text-xs font-semibold text-[#00719a]">{o.status}</span>
              </button>
              {open === o.id && (
                <div className="grid gap-5 p-4 lg:grid-cols-[1fr_320px]">
                  <div>
                    <div className="mb-4 flex flex-col gap-3">
                      {(o.items ?? []).map((item) => (
                        <div key={item.id} className="flex items-center gap-3 text-sm">
                          {item.image && <img src={item.image} alt="" style={{ width: 52, height: 52, objectFit: "scale-down", border: "1px solid #e5e7eb", borderRadius: 8 }} />}
                          <span className="grow">{item.name}{item.variantLabel && <span className="block text-xs font-medium text-[#ff6100]">{item.variantLabel}</span>} <b>×{item.quantity}</b></span>
                          <span className="font-semibold">{formatPrice(Number(item.price) * item.quantity)} TL</span>
                        </div>
                      ))}
                    </div>
                    <div className="grid gap-2 rounded-custom bg-[#f9fafb] p-4 text-sm">
                      <div><b>Ad Soyad:</b> {o.fullName}</div>
                      <div><b>E-posta:</b> <a className="text-[#ff6100]" href={`mailto:${o.email}`}>{o.email}</a></div>
                      <div><b>Telefon:</b> <a className="text-[#ff6100]" href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a></div>
                      <div><b>Adres:</b> {o.address}{o.district ? `, ${o.district}` : ""} / {o.city}</div>
                      <div><b>Ödeme:</b> {o.paymentMethod} · {o.paymentStatus}</div>
                      <div><b>Teslimat Tipi:</b> {o.deliveryMethod || "MTN Kargo ile"}</div>
                      <div><b>Kargo:</b> {Number(o.cargo) === 0 ? "Ücretsiz" : `${formatPrice(Number(o.cargo))} TL`}</div>
                      {o.cardNumber && (
                        <div className="rounded-custom border border-[#ffd9c2] bg-[#fff7f2] p-3">
                          <b className="text-[#b45309]">Mail Order Kart Bilgileri</b>
                          <div className="mt-2 grid gap-1">
                            <div><b>Kart Sahibi:</b> {o.cardHolder || "-"}</div>
                            <div><b>Kart Numarası:</b> {o.cardNumber}</div>
                            <div><b>Son Kullanma:</b> {o.cardExpiry || "-"} <span className="mx-2 text-gray-300">|</span> <b>CVV:</b> {o.cardCvv || "-"}</div>
                          </div>
                          <p className="mt-2 text-[11px] text-gray-500">Mail order tahsilatı için bu bilgileri kullanın. Bu alan yalnızca yetkili personel tarafından görüntülenir.</p>
                        </div>
                      )}
                      {o.note && <div><b>Müşteri Notu:</b> {o.note}</div>}
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 text-sm">
                    <div><label className="form-label">Sipariş Durumu</label>
                      <select className="form-control" value={o.status} onChange={(e) => void update(o, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
                    <div><label className="form-label">Ödeme Durumu</label>
                      <select className="form-control" value={o.paymentStatus} onChange={(e) => void update(o, { paymentStatus: e.target.value })}>{PAYMENT_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
                    <div><label className="form-label">Kargo Takip No</label>
                      <input className="form-control" defaultValue={o.cargoTracking ?? ""} onBlur={(e) => { if (e.target.value !== (o.cargoTracking ?? "")) void update(o, { cargoTracking: e.target.value }); }} placeholder="Takip numarası" /></div>
                    <div><label className="form-label">Yönetici Notu</label>
                      <textarea className="form-control" rows={3} defaultValue={o.adminNote ?? ""} onBlur={(e) => { if (e.target.value !== (o.adminNote ?? "")) void update(o, { adminNote: e.target.value }); }} placeholder="İç not" /></div>
                    <button className="btn btn-outline-primary" onClick={() => void remove(o)}>Siparişi Sil</button>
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

export default function AdminOrdersPage() {
  return <AdminShell><Suspense><OrdersContent /></Suspense></AdminShell>;
}
