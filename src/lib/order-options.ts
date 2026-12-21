export type DeliveryMethod = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

export const DEFAULT_DELIVERY_METHODS: DeliveryMethod[] = [
  {
    id: "store-pickup",
    label: "Mağazadan alacağım",
    description: "Siparişinizi mağaza adresinden teslim alın.",
    enabled: true,
  },
  {
    id: "same-day-bus",
    label: "Aynı Gün Otobüs",
    description: "Aynı gün otobüs ile gönderim.",
    enabled: true,
  },
  {
    id: "mtn-cargo",
    label: "MTN Kargo ile",
    description: "Adresinize MTN Kargo ile teslimat.",
    enabled: true,
  },
];

export function normalizeDeliveryMethods(list: DeliveryMethod[] | undefined): DeliveryMethod[] {
  if (!Array.isArray(list)) return DEFAULT_DELIVERY_METHODS.map((method) => ({ ...method }));
  return list
    .filter((method) => method && typeof method.id === "string" && typeof method.label === "string")
    .map((method) => ({
      id: method.id.trim(),
      label: method.label.trim(),
      description: String(method.description ?? "").trim(),
      enabled: method.enabled === true,
    }))
    .filter((method) => method.id && method.label);
}

export function findDeliveryMethod(methods: DeliveryMethod[], value: string) {
  const normalized = value.trim().toLocaleLowerCase("tr");
  return methods.find((method) =>
    method.id.toLocaleLowerCase("tr") === normalized || method.label.toLocaleLowerCase("tr") === normalized
  );
}
