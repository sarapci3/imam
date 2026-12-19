"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { clientApiFetch, withSessionToken } from "@/lib/client-api";

export default function RegisterPage() {
  const router = useRouter();
  const { refresh, notify, applySession } = useStore();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [accept, setAccept] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (form.password !== form.confirm) { setError("Şifreler eşleşmiyor."); return; }
    if (!accept) { setError("Üyelik sözleşmesini onaylamalısınız."); return; }
    setBusy(true);
    try {
      const res = await clientApiFetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Kayıt oluşturulamadı."); return; }
      applySession(data.user, data.token);
      await refresh();
      notify("Üyeliğiniz oluşturuldu. Hoş geldiniz!");
      router.push(withSessionToken("/hesabim", data.token));
      router.refresh();
    } catch { setError("Bağlantı hatası."); }
    finally { setBusy(false); }
  };

  return (
    <div className="container py-10 pb-20">
      <div className="max-w-[530px] mx-auto">
        <h1 className="text-center text-[28px] font-bold mb-8">ÜYE OL</h1>
        <h2 className="font-semibold mb-5">Üyelik Bilgileri</h2>
        <p className="sr-only">İmam Çağdaş ailesine katılın, siparişlerinizi kolayca takip edin.</p>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-custom p-3 mb-4">{error}</div>}
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="form-label">Ad Soyad *</label><input required className="form-control" value={form.name} onChange={(e) => change("name", e.target.value)} placeholder="Adınız Soyadınız" /></div>
          <div className="sm:col-span-2"><label className="form-label">E-posta *</label><input required type="email" className="form-control" value={form.email} onChange={(e) => change("email", e.target.value)} placeholder="ornek@eposta.com" /></div>
          <div className="sm:col-span-2"><label className="form-label">Telefon</label><input className="form-control" value={form.phone} onChange={(e) => change("phone", e.target.value)} placeholder="05xx xxx xx xx" /></div>
          <div><label className="form-label">Şifre *</label><input required minLength={6} type="password" className="form-control" value={form.password} onChange={(e) => change("password", e.target.value)} placeholder="En az 6 karakter" /></div>
          <div><label className="form-label">Şifre Tekrar *</label><input required minLength={6} type="password" className="form-control" value={form.confirm} onChange={(e) => change("confirm", e.target.value)} placeholder="Şifrenizi tekrarlayın" /></div>
          <label className="sm:col-span-2 flex items-start gap-2 text-xs text-gray-600">
            <input type="checkbox" checked={accept} onChange={(e) => setAccept(e.target.checked)} style={{ accentColor: "#ff6100", marginTop: 3 }} />
            <span><Link href="/hakkimizda" className="text-[#ff6100] underline">Üyelik Sözleşmesi</Link> ve <Link href="/hakkimizda" className="text-[#ff6100] underline">K.V.K.K. Aydınlatma Metni</Link>&apos;ni okudum, onaylıyorum.</span>
          </label>
          <button disabled={busy} className="btn btn-primary w-full sm:col-span-2">{busy ? "KAYIT OLUŞTURULUYOR..." : "ÜYE OL"}</button>
        </form>
        <div className="text-center text-sm mt-6 pt-5 border-t border-gray-100">
          Zaten üye misiniz? <Link href="/uye-girisi-sayfasi" className="text-[#ff6100] font-semibold hover:underline">Giriş Yap</Link>
        </div>
      </div>
    </div>
  );
}
