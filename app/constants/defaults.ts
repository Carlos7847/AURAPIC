/**
 * Default values and fallback constants
 * Centralizes magic strings to avoid scattered hardcoded values
 */

export const DEFAULTS = {
  /** Fallback filename when original is not available */
  FILENAME: "Imagen Procesada",

  /** Default processing mode */
  MODE: "E-commerce Pro",

  /** Fallback for unavailable data */
  NOT_AVAILABLE: "N/A",

  /** Default average processing time (pending backend support) */
  AVG_PROCESSING_TIME: "1.8s",

  /** Currency for prices */
  CURRENCY: "PEN",

  /** Locale for formatting */
  LOCALE: "es-PE",
} as const;
