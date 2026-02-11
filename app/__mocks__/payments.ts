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
    features: ["10 Créditos", "Calidad Estándar HD", "1 Usuario"],
  },
  {
    id: "pkg_pro",
    name: "Pro",
    credits: 60,
    price: 20,
    currency: "PEN",
    description: "Para vendedores profesionales.",
    active: true,
    features: [
      "60 Créditos",
      "Exportación 4K Ultra-Res",
      "Procesamiento por Lotes",
      "Soporte Prioritario",
      "Acceso API",
    ],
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
    features: [
      "150 Créditos",
      "Modelos Personalizados",
      "Servidor Dedicado",
      "Acuerdo SLA",
      "Marca Blanca",
    ],
    metadata: {
      discount: 0.33,
    },
  },
];
