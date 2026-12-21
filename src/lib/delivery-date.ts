export type DeliveryDateRange = {
  from: string;
  to: string;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

// Local calendar days: today and tomorrow, regardless of weekday/weekend.
export function getDeliveryDateRange(now = new Date()): DeliveryDateRange {
  const from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const to = new Date(from);
  to.setDate(to.getDate() + 1);
  return { from: formatDate(from), to: formatDate(to) };
}
