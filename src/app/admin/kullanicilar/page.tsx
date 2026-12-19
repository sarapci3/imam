"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import { formatPrice } from "@/lib/catalog";
import AdminShell from "@/components/admin/AdminShell";

type Customer = { id: number; name: string; email: string; phone: string | null; role: string; createdAt: string; orderCount: number; totalSpent: number };

export default function AdminUsersPage() {
  const [users, setUsers] = useState<Customer[]>([]);
  const [q, setQ] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const res = await adminFetch(`/api/admin/users?q=${encodeURIComponent(q)}`, { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    setUsers(data.users ?? []);
  };
  useEffect(() => { void load(); }, []);

  const remove = async (user: Customer) => {
    if (!confirm(`${user.name} kullanıcısını silmek istediğinize emin misiniz? Siparişleri korunacaktır.`)) return;
    const res = await adminFetch(`/api/admin/users?id=${user.id}`, { method: "DELETE" });
    if (res.ok) { setUsers((prev) => prev.filter((u) => u.id !== user.id)); setMessage("Kullanıcı silindi."); }
  };

  return (
    <AdminShell>
      <h1 className="mb-6 text-2xl font-bold">Kullanıcılar</h1>
      {message && <div className="mb-4 rounded-custom border border-green-200 bg-green-50 p-3 text-sm text-green-700">{message}</div>}
      <div className="mb-5 flex gap-3">
        <input className="form-control !w-full sm:!w-[300px]" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ad, e-posta veya telefon ara" />
        <button className="btn btn-outline-primary" onClick={() => void load()}>Ara</button>
      </div>
      <div className="overflow-x-auto rounded-custom border border-gray-200 bg-white">
        <table className="order-table min-w-[720px]">
          <thead><tr><th>Ad Soyad</th><th>E-posta</th><th>Telefon</th><th>Sipariş</th><th>Toplam Harcama</th><th>Kayıt Tarihi</th><th>İşlem</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td><b>{u.name}</b>{u.role === "admin" && <span className="ml-2 rounded bg-[#111827] px-2 py-0.5 text-[10px] font-semibold text-white">Yönetici</span>}</td>
                <td><a className="text-[#ff6100]" href={`mailto:${u.email}`}>{u.email}</a></td>
                <td>{u.phone ? <a className="text-[#ff6100]" href={`tel:${u.phone.replace(/\s/g, "")}`}>{u.phone}</a> : "—"}</td>
                <td>{u.orderCount}</td>
                <td className="font-semibold">{formatPrice(u.totalSpent)} TL</td>
                <td className="text-xs text-gray-500">{new Date(u.createdAt).toLocaleDateString("tr-TR")}</td>
                <td>{u.role !== "admin" && <button className="text-sm text-red-500 hover:underline" onClick={() => void remove(u)}>Sil</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <div className="p-8 text-center text-sm text-gray-500">Kullanıcı bulunamadı.</div>}
      </div>
    </AdminShell>
  );
}
