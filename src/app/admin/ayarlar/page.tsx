"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import AdminShell from "@/components/admin/AdminShell";
import type { DeliveryType, PaymentMethod, SiteSettings } from "@/lib/server";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [message, setMessage] = useState("");
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });

  useEffect(() => {
    adminFetch("/api/admin/settings", { cache: "no-store" }).then((r) => r.json()).then((d) => setSettings(d.settings)).catch(() => {});
  }, []);

  const set = (key: keyof SiteSettings, value: SiteSettings[keyof SiteSettings]) => setSettings((s) => s ? { ...s, [key]: value } : s);

  const save = async () => {
    if (!settings) return;
    const res = await adminFetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(settings) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setMessage(data.error || "Kaydedilemedi."); return; }
    setSettings(data.settings);
    setMessage("Ayarlar kaydedildi. Site ve ödeme sayfası anında güncellenecektir.");
  };

  const changePassword = async () => {
    const res = await adminFetch("/api/admin/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(passwords) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setMessage(data.error || "Şifre değiştirilemedi."); return; }
    setPasswords({ currentPassword: "", newPassword: "" });
    setMessage("Yönetici şifreniz güncellendi.");
  };

  const updateMethod = (index: number, patch: Partial<PaymentMethod>) => {
    setSettings((s) => s ? { ...s, paymentMethods: s.paymentMethods.map((m, i) => i === index ? { ...m, ...patch } : m) } : s);
  };

  const updateDeliveryType = (index: number, patch: Partial<DeliveryType>) => {
    setSettings((s) => s ? { ...s, deliveryTypes: s.deliveryTypes.map((d, i) => i === index ? { ...d, ...patch } : d) } : s);
  };

  const addDeliveryType = () => {
    setSettings((s) => s ? {
      ...s,
      deliveryTypes: [...s.deliveryTypes, { id: `teslimat-${Date.now()}`, label: "Yeni Teslimat Tipi", enabled: true, description: "" }],
    } : s);
  };

  const removeDeliveryType = (index: number) => {
    setSettings((s) => s ? { ...s, deliveryTypes: s.deliveryTypes.filter((_, i) => i !== index) } : s);
  };

  if (!settings) return <AdminShell><div className="text-sm text-gray-500">Ayarlar yükleniyor...</div></AdminShell>;

  return (
    <AdminShell>
      <h1 className="mb-6 text-2xl font-bold">Site Ayarları</h1>
      {message && <div className="mb-4 rounded-custom border border-green-200 bg-green-50 p-3 text-sm text-green-700">{message}</div>}
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="flex flex-col gap-5">
          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold">Mağaza Bilgileri</h2>
            <div className="grid gap-4">
              <div><label className="form-label">Mağaza Adı</label><input className="form-control" value={settings.storeName} onChange={(e) => set("storeName", e.target.value)} /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="form-label">Telefon</label><input className="form-control" value={settings.phone} onChange={(e) => set("phone", e.target.value)} /></div>
                <div><label className="form-label">E-posta</label><input className="form-control" value={settings.email} onChange={(e) => set("email", e.target.value)} /></div>
              </div>
              <div><label className="form-label">Adres</label><textarea className="form-control" rows={2} value={settings.address} onChange={(e) => set("address", e.target.value)} /></div>
            </div>
          </section>

          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-1 font-semibold">WhatsApp Sipariş Numarası</h2>
            <p className="mb-4 text-xs text-gray-500">Müşteri “WhatsApp ile Sipariş Ver” seçeneğiyle sipariş verdiğinde sipariş numarası bu numaraya hazır mesaj olarak gönderilir. Örnek: 0532 123 45 67 veya 905321234567.</p>
            <input className="form-control" value={settings.whatsappNumber} onChange={(e) => set("whatsappNumber", e.target.value)} placeholder="05xx xxx xx xx" inputMode="tel" />
            {(() => {
              const digits = settings.whatsappNumber.replace(/\D/g, "");
              const mobile = /^(?:90)?5\d{9}$/.test(digits);
              return mobile ? (
                <p className="mt-2 text-xs font-medium text-[#128c4a]">✓ Numara WhatsApp için uygun biçimde (+90 5xx).</p>
              ) : (
                <p className="mt-2 text-xs text-[#b45309]">⚠ Bu numara cep telefonu gibi görünmüyor (0342 gibi sabit hatlar genellikle WhatsApp&apos;ta bulunmaz). WhatsApp hesabı olan bir cep numarası girmeniz önerilir.</p>
              );
            })()}
            <p className="mt-2 text-xs text-gray-500">Kaydettiğinizde WhatsApp bağlantısı anında bu numaraya yönlenir. (Numara +90 ülke koduyla açılır.)</p>
          </section>

          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold">Duyuru Barı</h2>
            <div className="flex flex-col gap-3">
              {settings.announcements.map((announcement, index) => (
                <input key={index} className="form-control" value={announcement} onChange={(e) => set("announcements", settings.announcements.map((a, i) => i === index ? e.target.value : a))} placeholder={`Duyuru ${index + 1}`} />
              ))}
            </div>
          </section>

          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold">Kargo ve Sipariş</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="form-label">Ücretsiz Kargo Limiti (TL)</label><input type="number" min="0" className="form-control" value={settings.freeCargoLimit} onChange={(e) => set("freeCargoLimit", Number(e.target.value))} /></div>
              <div><label className="form-label">Kargo Ücreti (TL)</label><input type="number" min="0" className="form-control" value={settings.cargoFee} onChange={(e) => set("cargoFee", Number(e.target.value))} /></div>
            </div>
            <label className="mt-4 flex items-center gap-3 text-sm">
              <input type="checkbox" checked={settings.guestCheckoutEnabled} onChange={(e) => set("guestCheckoutEnabled", e.target.checked)} style={{ accentColor: "#ff6100" }} />
              Üye olmadan sipariş vermeye izin ver
            </label>
          </section>
        </div>

        <div className="flex flex-col gap-5">
          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold">Ödeme Yöntemleri</h2>
            <div className="flex flex-col gap-4">
              {settings.paymentMethods.map((method, index) => (
                <div key={method.id} className="rounded-custom border border-gray-200 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <b className="text-sm">{method.label}</b>
                    <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={method.enabled} onChange={(e) => updateMethod(index, { enabled: e.target.checked })} style={{ accentColor: "#ff6100" }} /> Aktif</label>
                  </div>
                  <div className="grid gap-3">
                    <input className="form-control" value={method.label} onChange={(e) => updateMethod(index, { label: e.target.value })} placeholder="Yöntem adı" />
                    <input className="form-control" value={method.description} onChange={(e) => updateMethod(index, { description: e.target.value })} placeholder="Açıklama" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4"><label className="form-label">Havale / EFT Bilgileri</label><textarea className="form-control" rows={6} value={settings.bankInfo} onChange={(e) => set("bankInfo", e.target.value)} placeholder="Banka, IBAN, hesap sahibi ve açıklama" /></div>
          </section>

          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-1 font-semibold">Teslimat Tipleri</h2>
            <p className="mb-4 text-xs text-gray-500">Müşteri, ödeme adımından sonra bu seçeneklerden birini seçer. “Mağazadan Alacağım” seçeneğinde kargo ücreti alınmaz.</p>
            <div className="flex flex-col gap-4">
              {settings.deliveryTypes.map((type, index) => (
                <div key={type.id} className="rounded-custom border border-gray-200 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <b className="text-sm">{type.label}</b>
                    <span className="flex items-center gap-3">
                      <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={type.enabled} onChange={(e) => updateDeliveryType(index, { enabled: e.target.checked })} style={{ accentColor: "#ff6100" }} /> Aktif</label>
                      <button type="button" className="text-xs text-red-500 hover:underline" onClick={() => removeDeliveryType(index)}>Sil</button>
                    </span>
                  </div>
                  <div className="grid gap-3">
                    <input className="form-control" value={type.label} onChange={(e) => updateDeliveryType(index, { label: e.target.value })} placeholder="Teslimat tipi adı" />
                    <input className="form-control" value={type.description} onChange={(e) => updateDeliveryType(index, { description: e.target.value })} placeholder="Açıklama" />
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-outline-primary mt-4 w-full" onClick={addDeliveryType}>+ Yeni Teslimat Tipi Ekle</button>
          </section>

          <section className="rounded-custom border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold">Yönetici Şifresi</h2>
            <div className="grid gap-3">
              <input type="password" className="form-control" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} placeholder="Mevcut şifre" />
              <input type="password" className="form-control" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} placeholder="Yeni şifre (en az 6 karakter)" />
              <button className="btn btn-outline-primary" onClick={() => void changePassword()}>Şifreyi Değiştir</button>
            </div>
          </section>
        </div>
      </div>
      <button className="btn btn-primary mt-6 w-full sm:w-auto" onClick={() => void save()}>Ayarları Kaydet</button>
    </AdminShell>
  );
}
