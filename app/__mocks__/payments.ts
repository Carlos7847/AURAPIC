import type { CreditPackage } from "~/composables/usePayments";

/**
 * Mock data for development/fallback purposes
 * ONLY used when API fails or in development mode
 *
 * @internal This file should not be imported in production flows
 */
export const MOCK_CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: "pkg_starter",
    name: "Starter",
    credits: 10,
    price: 10,
    currency: "PEN",
    description: "Perfecto para probar el motor.",
    active: true,
  },
  {
    id: "pkg_pro",
    name: "Pro",
    credits: 60,
    price: 20,
    currency: "PEN",
    description: "Para vendedores profesionales.",
    active: true,
    metadata: {
      popular: true,
      badge: "Más Popular",
      discount: 0.17,
    },
  },
  {
    id: "pkg_business",
    name: "Business",
    credits: 150,
    price: 40,
    currency: "PEN",
    description: "Alto volumen de operaciones.",
    active: true,
    metadata: {
      discount: 0.33,
    },
  },
];
