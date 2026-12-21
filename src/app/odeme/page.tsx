"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/catalog";
import { havaleDiscount, isHavaleMethod, HAVALE_DISCOUNT_PERCENT } from "@/lib/pricing";
import { useStore } from "@/components/StoreProvider";
import { clientApiFetch } from "@/lib/client-api";
import type { SiteSettings } from "@/lib/server";
import { DEFAULT_DELIVERY_METHODS } from "@/lib/order-options";

export default function CheckoutPage() {
  const { cart, user, loading, syncError, notify, refresh, clearCart, settings } = useStore();
  const router = useRouter();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", city: "", district: "", address: "", note: "", paymentMethod: "", deliveryMethod: "MTN Kargo ile", cardHolder: "", cardNumber: "", cardExpiry: "", cardCvv: "" });
  const [submitting, setSubmitting] = useState(false);
  const [checking, setChecking] = useState(true);
  const submitLockRef = useRef(false);

  useEffect(() => {
    let active = true;
    if (cart.items.length) {
      setChecking(false);
      return () => { active = false; };
    }
    void refresh().finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [refresh, cart.items.length]);

  useEffect(() => {
    if (user) {
      setForm((f) => ({ ...f, fullName: f.fullName || user.name, email: f.email || user.email, phone: f.phone || user.phone || "" }));
    }
  }, [user]);

  useEffect(() => {
    const methods = settings?.paymentMethods.filter((m) => m.enabled) ?? [];
    if (methods.length && !form.paymentMethod) {
      setForm((f) => ({ ...f, paymentMethod: f.paymentMethod || methods[0].label }));
    }
  }, [settings, form.paymentMethod]);

  const change = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const methods = settings?.paymentMethods.filter((m) => m.enabled) ?? [];
  const selectedMethod = methods.find((m) => m.label === form.paymentMethod);
  const deliveryMethods = settings?.deliveryMethods ?? DEFAULT_DELIVERY_METHODS;
  const enabledDeliveryMethods = deliveryMethods.filter((method) => method.enabled);
  const guestCheckoutEnabled = settings?.guestCheckoutEnabled ?? true;
  const havaleSelected = isHavaleMethod(form.paymentMethod);
  const discountAmount = havaleDiscount(cart.subtotal, form.paymentMethod);
  const payableTotal = cart.subtotal - discountAmount + cart.cargo;

  useEffect(() => {
    const enabled = deliveryMethods.filter((method) => method.enabled);
    if (!enabled.length) return;
    const currentIsValid = enabled.some((method) => method.label === form.deliveryMethod || method.id === form.deliveryMethod);
    if (!currentIsValid) {
      const fallback = enabled.find((method) => method.id === "mtn-cargo") ?? enabled[0];
      setForm((current) => ({ ...current, deliveryMethod: fallback.label }));
    }
  }, [settings]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLockRef.current) return;
    if (!user && !guestCheckoutEnabled) {
      notify("Üye olmadan sipariş verme şu anda kapalıdır. Lütfen giriş yapın.");
      return;
    }
    submitLockRef.current = true;
    setSubmitting(true);
    try {
      const res = await clientApiFetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          cardNumber: isHavaleMethod(form.paymentMethod) || form.paymentMethod === "WhatsApp ile Sipariş Ver" ? "" : form.cardNumber,
          items: cart.items.map((item) => ({ productId: item.productId, variantId: item.variantId, quantity: item.quantity })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { notify(data.error || "Sipariş oluşturulamadı."); return; }
      try { sessionStorage.setItem("lastOrder", JSON.stringify(data.order)); } catch { /* ignore */ }
      await clearCart();
      await refresh();
      router.push(`/siparis-tamamlandi?no=${data.order.orderNo}`);
    } catch {
      notify("Bağlantı hatası, tekrar deneyin.");
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  if (loading || checking) return <div className="container py-20 text-center text-gray-500" role="status">Sipariş ve sepet bilgileriniz yükleniyor...</div>;
  if (syncError) return <div className="container py-20 text-center"><p className="mb-4 text-red-600">{syncError}</p><button className="btn btn-primary" onClick={() => void refresh()}>Tekrar Dene</button></div>;

  return (
    <div className="container pb-14">
      <div className="breadcrumb"><Link href="/">Ana Sayfa</Link><span>›</span><Link href="/sepet">Sepetim</Link><span>›</span><span>Ödeme</span></div>
      <h1 className="mb-6 text-2xl font-bold lg:text-3xl">Siparişi Tamamla</h1>
      {cart.items.length === 0 ? (
        <div className="empty-state border-custom rounded-custom"><p className="mb-4">Sepetiniz boş.</p><Link href="/kategori/baklavalar" className="btn btn-primary">Ürünleri İncele</Link></div>
      ) : (
        <>
          {!user && guestCheckoutEnabled && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-custom border border-[#ffd9c2] bg-[#fff7f2] p-4 text-sm">
              <span><b>Üye olmadan da sipariş verebilirsiniz.</b> Bilgilerinizi doldurmanız yeterli.</span>
              <span className="flex gap-2">
                <Link href="/uye-girisi-sayfasi?next=/odeme" className="btn btn-outline-primary btn-sm">Giriş Yap</Link>
                <Link href="/uye-kayit" className="btn btn-primary btn-sm">Kayıt Ol</Link>
              </span>
            </div>
          )}
          {user && (
            <div className="mb-5 rounded-custom border border-green-200 bg-green-50 p-4 text-sm">
              <b>{user.name}</b> olarak giriş yaptınız. Bilgileriniz otomatik dolduruldu; dilerseniz değiştirebilirsiniz.
            </div>
          )}
          <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="flex flex-col gap-5">
              <div className="border-custom rounded-custom p-5">
                <h2 className="mb-4 text-lg font-semibold">Teslimat Bilgileri</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="form-label">Ad Soyad *</label><input required className="form-control" value={form.fullName} onChange={(e) => change("fullName", e.target.value)} placeholder="Adınız Soyadınız" autoComplete="name" /></div>
                  <div><label className="form-label">E-posta *</label><input required type="email" className="form-control" value={form.email} onChange={(e) => change("email", e.target.value)} placeholder="ornek@eposta.com" autoComplete="email" /></div>
                  <div><label className="form-label">Telefon *</label><input required type="tel" className="form-control" value={form.phone} onChange={(e) => change("phone", e.target.value)} placeholder="05xx xxx xx xx" autoComplete="tel" /></div>
                  <div><label className="form-label">İl *</label><input required className="form-control" value={form.city} onChange={(e) => change("city", e.target.value)} placeholder="İl" autoComplete="address-level1" /></div>
                  <div><label className="form-label">İlçe</label><input className="form-control" value={form.district} onChange={(e) => change("district", e.target.value)} placeholder="İlçe" autoComplete="address-level2" /></div>
                  <div className="sm:col-span-2"><label className="form-label">Adres *</label><textarea required rows={3} className="form-control" value={form.address} onChange={(e) => change("address", e.target.value)} placeholder="Mahalle, cadde, sokak, bina ve daire no" autoComplete="street-address" /></div>
                  <div className="sm:col-span-2"><label className="form-label">Sipariş Notu</label><textarea rows={2} className="form-control" value={form.note} onChange={(e) => change("note", e.target.value)} placeholder="Kurye için notunuz (opsiyonel)" /></div>
                </div>
              </div>
              <div className="border-custom rounded-custom p-5">
                <h2 className="mb-4 text-lg font-semibold">Ödeme Yöntemi</h2>
                {methods.length === 0 ? (
                  <p className="text-sm text-red-600">Şu anda aktif ödeme yöntemi bulunmuyor. Lütfen daha sonra tekrar deneyin.</p>
                ) : (
                  <div className="flex flex-col gap-3 text-sm">
                    {methods.map((m) => (
                      <label key={m.id} className="flex cursor-pointer items-center gap-3 rounded-custom border border-gray-200 p-3 hover:border-[#ff6100]">
                        <input type="radio" name="payment" checked={form.paymentMethod === m.label} onChange={() => change("paymentMethod", m.label)} style={{ accentColor: "#ff6100" }} />
                        <span className="font-medium">{m.label}</span>
                        {isHavaleMethod(m.label) && <span className="havale-tag">%{HAVALE_DISCOUNT_PERCENT} İndirim</span>}
                        {m.description && <span className="ml-auto text-xs text-gray-500">{m.description}</span>}
                      </label>
                    ))}
                  </div>
                )}
                {selectedMethod?.id === "havale-eft" && settings && (
                  <div className="mt-4 rounded-custom border border-[#ffd9c2] bg-[#fff7f2] p-4 text-sm">
                    <b>Havale / EFT Bilgileri</b>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-6 text-gray-700">{settings.bankInfo}</pre>
                    <p className="mt-2 text-xs text-gray-500">Siparişinizi onayladıktan sonra havale/EFT açıklamasına sipariş numaranızı yazınız.</p>
                  </div>
                )}
                {selectedMethod?.id === "whatsapp" && (
                  <div className="mt-4 rounded-custom border border-[#d1fae5] bg-[#f0fdf4] p-4 text-sm">
                    <b className="text-[#128c4a]">WhatsApp ile Sipariş</b>
                    <p className="mt-1 text-xs leading-6 text-gray-700">
                      Siparişi onayladığınızda sipariş numaranız, ürünleriniz ve toplam tutarınız hazır mesaj olarak yazılır ve WhatsApp&apos;a yönlendirilirsiniz. Mesajı göndermeniz yeterlidir.
                    </p>
                    {settings?.whatsappNumber && (
                      <p className="mt-2 text-xs font-semibold text-[#128c4a]">WhatsApp numarası: {settings.whatsappNumber}</p>
                    )}
                  </div>
                )}
                {selectedMethod?.id === "kredi-karti" && (
                  <div className="mt-4 grid gap-3 rounded-custom border border-gray-200 p-4 text-sm sm:grid-cols-2">
                    <div className="sm:col-span-2"><label className="form-label">Kart Numarası *</label><input required className="form-control" placeholder="0000 0000 0000 0000" inputMode="numeric" autoComplete="cc-number" value={form.cardNumber} onChange={(e) => change("cardNumber", e.target.value)} /></div>
                    <div><label className="form-label">Kart Sahibi *</label><input required className="form-control" placeholder="Ad Soyad" autoComplete="cc-name" value={form.cardHolder} onChange={(e) => change("cardHolder", e.target.value)} /></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className="form-label">Son Kullanma *</label><input required className="form-control" placeholder="AA/YY" autoComplete="cc-exp" value={form.cardExpiry} onChange={(e) => change("cardExpiry", e.target.value)} /></div>
                      <div><label className="form-label">CVV *</label><input required className="form-control" placeholder="000" inputMode="numeric" autoComplete="cc-csc" value={form.cardCvv} onChange={(e) => change("cardCvv", e.target.value)} /></div>
                    </div>
                    <div className="sm:col-span-2 rounded-custom border border-[#ffd9c2] bg-[#fff7f2] p-3 text-xs leading-5">
                      <b>Mail Order ile ödeme:</b> Kart bilgileriniz siparişinizle birlikte kaydedilir ve yetkili personelimiz tarafından mail order yöntemiyle tahsil edilir. Kart bilgileriniz üçüncü kişilerle paylaşılmaz.
                    </div>
                  </div>
                )}
              </div>
              <div className="border-custom rounded-custom p-5">
                <h2 className="mb-1 text-lg font-semibold">Teslimat Tipi</h2>
                <p className="mb-4 text-xs text-gray-500">Siparişinizi nasıl almak istediğinizi seçin.</p>
                {enabledDeliveryMethods.length === 0 ? (
                  <p className="text-sm text-red-600">Aktif teslimat seçeneği bulunmuyor.</p>
                ) : (
                  <div className="flex flex-col gap-3 text-sm">
                    {enabledDeliveryMethods.map((method) => (
                      <label key={method.id} className="flex cursor-pointer items-start gap-3 rounded-custom border border-gray-200 p-3 hover:border-[#ff6100]">
                        <input type="radio" name="delivery" checked={form.deliveryMethod === method.label} onChange={() => change("deliveryMethod", method.label)} style={{ accentColor: "#ff6100", marginTop: 3 }} />
                        <span className="min-w-0">
                          <span className="block font-medium">{method.label}</span>
                          {method.description && <span className="mt-0.5 block text-xs text-gray-500">{method.description}</span>}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <aside className="h-fit rounded-custom border-custom p-5 lg:sticky lg:top-4">
              <h2 className="mb-4 text-lg font-semibold">Sipariş Özeti</h2>
              <div className="mb-4 flex max-h-[240px] flex-col gap-2 overflow-y-auto">
                {cart.items.map((i) => (
                  <div key={i.id} className="flex items-center gap-3 text-xs">
                    <img src={i.image} alt="" style={{ width: 40, height: 40, objectFit: "scale-down" }} />
                    <span className="grow line-clamp-2">{i.name}<span className="block text-[10px] font-medium text-[#ff6100]">{i.variantLabel}</span> <b>×{i.quantity}</b></span>
                    <span className="shrink-0 font-semibold">{formatPrice(i.lineTotal)} TL</span>
                  </div>
                ))}
              </div>
              <div className="mb-2 flex justify-between text-sm"><span className="text-gray-600">Ara Toplam</span><span>{formatPrice(cart.subtotal)} TL</span></div>
              <div className="mb-2 flex justify-between text-sm"><span className="text-gray-600">Kargo</span><span>{cart.cargo ? `${formatPrice(cart.cargo)} TL` : <span className="font-semibold text-green-600">Ücretsiz</span>}</span></div>
              {havaleSelected && (
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-[#128c4a]">Havale / EFT İndirimi (%{HAVALE_DISCOUNT_PERCENT})</span>
                  <span className="font-semibold text-[#128c4a]">-{formatPrice(discountAmount)} TL</span>
                </div>
              )}
              <div className="mb-2 flex justify-between gap-3 text-sm"><span className="text-gray-600">Teslimat</span><span className="text-right font-medium">{form.deliveryMethod || "Seçiniz"}</span></div>
              <div className="mt-3 flex justify-between border-t border-gray-200 pt-3 text-lg font-bold"><span>Toplam</span><span className="text-[#ff6100]">{formatPrice(payableTotal)} TL</span></div>
              {havaleSelected && <p className="mt-2 text-center text-xs text-[#128c4a]">Havale / EFT seçiminize özel %{HAVALE_DISCOUNT_PERCENT} indirim uygulandı.</p>}
              <button type="submit" disabled={submitting || methods.length === 0 || enabledDeliveryMethods.length === 0 || !form.deliveryMethod} className="btn btn-primary mt-5 w-full">{submitting ? "İşleniyor..." : "Siparişi Onayla"}</button>
              <p className="mt-3 text-center text-xs text-gray-500">Siparişi onaylayarak ön bilgilendirme ve mesafeli satış sözleşmesini kabul etmiş olursunuz.</p>
            </aside>
          </form>
        </>
      )}
    </div>
  );
}
