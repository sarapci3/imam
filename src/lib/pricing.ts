// Havale / EFT ile ödemede uygulanan kampanya indirimi.
export const HAVALE_DISCOUNT_PERCENT = 15;

export function isHavaleMethod(label: string | null | undefined): boolean {
  const value = (label ?? "").toLocaleLowerCase("tr");
  return value.includes("havale") || value.includes("eft");
}

export function havaleDiscount(amount: number, paymentLabel: string | null | undefined): number {
  if (!isHavaleMethod(paymentLabel)) return 0;
  return Math.round((amount * HAVALE_DISCOUNT_PERCENT) / 100);
}

export function discountedUnitPrice(price: number): number {
  return Math.round((price * (100 - HAVALE_DISCOUNT_PERCENT)) / 100);
}
