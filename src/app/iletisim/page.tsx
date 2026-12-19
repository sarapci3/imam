"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { clientApiFetch } from "@/lib/client-api";

export default function ContactPage() {
  const { settings, notify } = useStore();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);
  const change = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await clientApiFetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { notify(data.error || "Mesajınız gönderilemedi."); return; }
      notify("Mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      notify("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container py-8 pb-16">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><span>İletişim</span></div>
      <h1 className="mb-6 text-2xl font-bold lg:text-3xl">İletişim</h1>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="border-custom rounded-custom p-6">
          <h2 className="mb-4 text-lg font-semibold">Adres &amp; İletişim</h2>
          <div className="flex flex-col gap-4 text-sm">
            <div><b>Adres</b><p className="mt-1 text-gray-600">{settings?.address ?? "Kale Altı Uzun Çarşı No:49, Şahinbey / Gaziantep"}</p></div>
            <div><b>Telefon</b><p className="mt-1"><a href={`tel:${(settings?.phone ?? "0342 220 45 45").replace(/\s/g, "")}`} className="text-[#ff6100]">{settings?.phone ?? "0342 220 45 45 - 220 70 80"}</a></p></div>
            <div><b>E-Posta</b><p className="mt-1"><a href={`mailto:${settings?.email ?? "bilgi@imamcagdas.com"}`} className="text-[#ff6100]">{settings?.email ?? "bilgi@imamcagdas.com"}</a></p></div>
            <div><b>Çalışma Saatleri</b><p className="mt-1 text-gray-600">Her gün 08:00 - 22:00 · Online siparişler 7/24</p></div>
          </div>
          <div className="mt-6 rounded-custom border border-[#ffd9c2] bg-[#fff7f2] p-4 text-sm">
            <b>Kargo Bilgisi</b><p className="mt-1 text-gray-600">MTN Kargo ile saat 15.00&apos;a kadar verilen siparişler aynı gün kargo çıkışı sağlanmaktadır. {settings?.freeCargoLimit ?? 2200} TL üzeri siparişlerde kargo ücretsizdir.</p>
          </div>
        </div>
        <div className="border-custom rounded-custom p-6">
          <h2 className="mb-4 text-lg font-semibold">Bize Yazın</h2>
          <form onSubmit={submit} className="flex flex-col gap-4">
            <div><label className="form-label">Ad Soyad *</label><input required className="form-control" value={form.name} onChange={(e) => change("name", e.target.value)} placeholder="Adınız Soyadınız" /></div>
            <div><label className="form-label">E-posta *</label><input required type="email" className="form-control" value={form.email} onChange={(e) => change("email", e.target.value)} placeholder="ornek@eposta.com" /></div>
            <div><label className="form-label">Telefon</label><input className="form-control" value={form.phone} onChange={(e) => change("phone", e.target.value)} placeholder="05xx xxx xx xx" /></div>
            <div><label className="form-label">Konu</label><input className="form-control" value={form.subject} onChange={(e) => change("subject", e.target.value)} placeholder="Mesaj konusu" /></div>
            <div><label className="form-label">Mesajınız *</label><textarea required className="form-control" value={form.message} onChange={(e) => change("message", e.target.value)} rows={5} placeholder="Mesajınızı yazınız..." /></div>
            <button type="submit" disabled={busy} className="btn btn-primary">{busy ? "Gönderiliyor..." : "Gönder"}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
