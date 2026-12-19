export function normalizeWhatsappNumber(raw: string | null | undefined) {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("90") && digits.length >= 12) return digits.slice(0, 13);
  if (digits.startsWith("0")) return `90${digits.slice(1)}`.slice(0, 13);
  if (digits.length === 10) return `90${digits}`;
  return digits;
}

export type WhatsappOrderInfo = {
  orderNo: string;
  fullName?: string;
  total?: string | number;
  city?: string;
  address?: string;
  deliveryMethod?: string;
  items?: { name: string; variantLabel?: string; quantity: number; price?: string | number }[];
};

export function buildWhatsappOrderMessage(order: WhatsappOrderInfo) {
  const lines: string[] = [];
  lines.push("Merhaba, İmam Çağdaş'tan sipariş vermek istiyorum.");
  lines.push("");
  lines.push(`Sipariş No: ${order.orderNo}`);
  if (order.fullName) lines.push(`Ad Soyad: ${order.fullName}`);
  if (order.items?.length) {
    lines.push("");
    lines.push("Sipariş İçeriği:");
    order.items.forEach((item) => {
      const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
      const lineTotal = item.price !== undefined ? ` - ${Number(item.price) * item.quantity} TL` : "";
      lines.push(`- ${item.name}${variant} x${item.quantity}${lineTotal}`);
    });
  }
  if (order.total !== undefined) lines.push("", `Toplam: ${order.total} TL`);
  if (order.deliveryMethod) lines.push(`Teslimat Tipi: ${order.deliveryMethod}`);
  if (order.city || order.address) {
    lines.push("");
    lines.push(`Teslimat: ${order.address ?? ""}${order.city ? ` / ${order.city}` : ""}`);
  }
  lines.push("", "Siparişimin hazırlanmasını rica ederim.");
  return lines.join("\n");
}

export function buildWhatsappOrderUrl(rawNumber: string | null | undefined, order: WhatsappOrderInfo) {
  const phone = normalizeWhatsappNumber(rawNumber);
  const text = encodeURIComponent(buildWhatsappOrderMessage(order));
  return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function isWhatsappMethodLabel(label: string | null | undefined) {
  return (label ?? "").toLocaleLowerCase("tr").includes("whatsapp");
}
