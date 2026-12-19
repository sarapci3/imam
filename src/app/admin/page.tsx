"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { formatPrice } from "@/lib/catalog";
import AdminShell from "@/components/admin/AdminShell";

type Order = { id: number; orderNo: string; total: string; status: string; fullName: string; email: string; phone: string; guestCheckout: boolean; createdAt: string };

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<{ totalOrders: number; revenue: number; customers: number; pendingOrders: number; unreadMessages: number; guestOrders: number } | null>(null);
  const [recent, setRecent] = useState<Order[]>([]);

  useEffect(() => {
    adminFetch("/api/admin/stats", { cache: "no-store" }).then((r) => r.json()).then((d) => {
      setStats(d.stats);
      setRecent(d.recentOrders ?? []);
    }).catch(() => {});
  }, []);

  const cards = [
    { label: "Toplam Sipariş", value: stats?.totalOrders ?? "—", href: "/admin/siparisler" },
    { label: "Toplam Ciro", value: stats ? `${formatPrice(stats.revenue)} TL` : "—", href: "/admin/siparisler" },
    { label: "Kayıtlı Müşteri", value: stats?.customers ?? "—", href: "/admin/kullanicilar" },
    { label: "Hazırlanan Sipariş", value: stats?.pendingOrders ?? "—", href: "/admin/siparisler?status=Hazırlanıyor" },
    { label: "Misafir Siparişi", value: stats?.guestOrders ?? "—", href: "/admin/siparisler" },
    { label: "Okunmamış Mesaj", value: stats?.unreadMessages ?? "—", href: "/admin/mesajlar" },
  ];

  return (
    <AdminShell>
      <h1 className="mb-6 text-2xl font-bold">Genel Bakış</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="rounded-custom border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md">
            <div className="text-xs text-gray-500">{card.label}</div>
            <div className="mt-1 text-2xl font-bold text-[#ff6100]">{card.value}</div>
          </Link>
        ))}
      </div>
      <div className="rounded-custom border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Son Siparişler</h2>
          <Link href="/admin/siparisler" className="text-sm text-[#ff6100] hover:underline">Tümünü Gör</Link>
        </div>
        {recent.length === 0 ? <p className="text-sm text-gray-500">Henüz sipariş yok.</p> : (
          <div className="overflow-x-auto">
            <table className="order-table min-w-[640px]">
              <thead><tr><th>Sipariş No</th><th>Müşteri</th><th>İletişim</th><th>Tutar</th><th>Durum</th><th>Tarih</th></tr></thead>
              <tbody>
                {recent.map((o) => (
                  <tr key={o.id}>
                    <td><Link href="/admin/siparisler" className="font-semibold text-[#ff6100]">{o.orderNo}</Link>{o.guestCheckout && <span className="ml-2 rounded bg-[#fff1e8] px-2 py-0.5 text-[10px] font-semibold text-[#ff6100]">Misafir</span>}</td>
                    <td>{o.fullName}</td>
                    <td><div>{o.email}</div><div className="text-xs text-gray-500">{o.phone}</div></td>
                    <td className="font-semibold">{formatPrice(Number(o.total))} TL</td>
                    <td><span className="rounded-full bg-[#e0f2fe] px-2.5 py-1 text-xs font-semibold text-[#00719a]">{o.status}</span></td>
                    <td className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString("tr-TR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
