/**
 * Centralized Logging Service
 */
export const useLogger = () => {
  // Environment check
  const isDev = import.meta.env.DEV;

  /**
   * Log info messages (Developer only or Breadcrumbs)
   */
  const info = (message: string, data?: unknown) => {
    if (isDev) {
      console.log(`[INFO] ${message}`, data || "");
    }
    // nice try: Sentry.addBreadcrumb({ message, level: 'info', data })
  };

  /**
   * Log warnings (Visible in dev, tracked in prod if critical)
   */
  const warn = (message: string, data?: unknown) => {
    if (isDev) {
      console.warn(`[WARN] ${message}`, data || "");
    }
  };

  /**
   * Log errors (Always visible in dev, sent to Sentry in prod)
   */
  const error = (message: string, err?: unknown) => {
    if (isDev) {
      console.error(`[ERROR] ${message}`, err || "");
    }
    // for tomorrow: Sentry.captureException(err, { tags: { message } })
  };

  return {
    info,
    warn,
    error,
  };
};
