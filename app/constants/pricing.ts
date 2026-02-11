import type { CreditPackage } from "~/composables/usePayments";

/**
 * Shared pricing formatting helpers.
 * Extracted to avoid duplicating logic across pages.
 */
export function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: currency || "PEN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function pricePerCredit(pkg: CreditPackage): string {
  return (pkg.price / pkg.credits).toFixed(2);
}
