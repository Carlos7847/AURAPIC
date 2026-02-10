// ============================================================================
// APP CONSTANTS
// ============================================================================

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "aurapic_access_token",
  REFRESH_TOKEN: "aurapic_refresh_token",
} as const;

export const ERROR_MESSAGES = {
  // Auth
  REGISTER: "Error al crear cuenta",
  LOGIN: "Error al iniciar sesión",
  VERIFY_EMAIL: "Error al verificar email",
  FORGOT_PASSWORD: "Error al solicitar restablecimiento",
  RESET_PASSWORD: "Error al restablecer contraseña",
  SESSION_EXPIRED: "Sesión expirada. Por favor, inicia sesión nuevamente.",
  PROFILE_FETCH: "Error al cargar perfil de usuario",

  // Network & Generic
  NETWORK_ERROR:
    "No se pudo conectar al servidor. Verifica tu conexión a internet.",
  SERVER_ERROR: "Error del servidor. Por favor, intenta más tarde.",
  UNAUTHORIZED: "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.",
  FORBIDDEN: "No tienes permisos para realizar esta acción.",
  NOT_FOUND: "El recurso solicitado no fue encontrado.",
  UNKNOWN_ERROR: "Ocurrió un error inesperado. Por favor, intenta nuevamente.",

  // Jobs
  CREATE_JOB_FAILED: "Error al crear el trabajo de procesamiento",
  FETCH_JOBS_FAILED: "Error al cargar los trabajos",
  FETCH_JOB_FAILED: "Error al cargar el trabajo",
  CANCEL_JOB_FAILED: "Error al cancelar el trabajo",
  SEARCH_FAILED: "Error al buscar trabajos",
  INSUFFICIENT_CREDITS: "Créditos insuficientes para procesar la imagen",

  // Payments
  FETCH_PROVIDERS_FAILED: "Error al cargar proveedores de pago",
  FETCH_PACKAGES_FAILED: "Error al cargar paquetes de créditos",
  FETCH_SUBSCRIPTION_FAILED: "Error al cargar información de suscripción",
  CREATE_PREFERENCE_FAILED: "Error al crear la preferencia de pago",
  FETCH_HISTORY_FAILED: "Error al cargar el historial de pagos",

  // Uploads
  INVALID_FILE_TYPE:
    "Tipo de archivo no permitido. Solo se aceptan JPEG, PNG y WebP.",
  FILE_TOO_LARGE: "El archivo es demasiado grande. Máximo 10MB.",
  PRESIGN_FAILED: "Error al generar URL de subida",
  UPLOAD_FAILED: "Error al subir el archivo",
  FETCH_GALLERY_FAILED: "Error al cargar la galería",
  DELETE_FAILED: "Error al eliminar la imagen",

  // Dashboard
  FETCH_STATS_FAILED: "Error al cargar estadísticas",
  FETCH_ACTIVITY_FAILED: "Error al cargar actividad reciente",
} as const;

export const JOBS_CONFIG = {
  POLL_INTERVAL_MS: 3000, // 3 seconds
  MAX_POLL_ATTEMPTS: 200, // 10 minutes
} as const;

export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_CONTENT_TYPES: ["image/jpeg", "image/png", "image/webp"] as const,
} as const;

export const PLAN_LIMITS = {
  FREE: {
    CREDITS: 10,
  },
} as const;
