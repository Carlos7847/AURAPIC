export interface FAQItem {
  question: string;
  answer: string;
}

export const PRICING_FAQ: FAQItem[] = [
  {
    question: "¿Qué son los créditos?",
    answer:
      "Cada crédito te permite procesar una imagen con IA. Los créditos no expiran y puedes usarlos cuando quieras.",
  },
  {
    question: "¿Cómo funciona el pago?",
    answer:
      "Procesamos pagos de forma segura a través de Mercado Pago. Aceptamos tarjetas de crédito/débito, transferencias bancarias y pagos en efectivo.",
  },
  {
    question: "¿Cuándo recibo mis créditos?",
    answer:
      "Los créditos se agregan automáticamente a tu cuenta en cuanto se confirma el pago. Para pagos con tarjeta, esto sucede al instante.",
  },
  {
    question: "¿Hay descuentos por volumen?",
    answer:
      "Sí, cuantos más créditos compres, menor es el precio por crédito. Consulta los paquetes disponibles arriba.",
  },
];
