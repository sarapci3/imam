"use client";

import { usePathname } from "next/navigation";
import { useStore } from "@/components/StoreProvider";
import { normalizeWhatsappNumber } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const { settings } = useStore();
  if (pathname?.startsWith("/admin")) return null;

  const phone = normalizeWhatsappNumber(settings?.whatsappNumber || "0534 686 70 29");
  const message = "Merhaba, İmam Çağdaş ürünleri hakkında bilgi almak istiyorum.";
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="whatsapp-fab" aria-label="WhatsApp ile mesaj gönder">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a9.9 9.9 0 0 0-8.6 14.9L2 22l5.3-1.4A9.9 9.9 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4 0-.5.1-.7l.4-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1.1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.6 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
