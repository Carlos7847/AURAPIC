import { ERROR_MESSAGES } from "~/constants";

interface ApiErrorResponse {
  statusCode?: number;
  message?: string;
  error?: string;
}

/**
 * Maps raw API/network errors to user-friendly messages.
 * Prevents technical information leakage to UI.
 */
export function mapErrorToUserMessage(
  err: unknown,
  fallbackMessage: string,
): string {
  // Network errors (server unreachable, CORS, etc.)
  if (isNetworkError(err)) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }

  // Backend API responses with structured error
  const apiError = err as { data?: ApiErrorResponse; statusCode?: number };

  if (apiError.data?.message && !containsTechnicalInfo(apiError.data.message)) {
    return apiError.data.message;
  }

  // Status code based fallbacks
  if (apiError.statusCode === 401) {
    return ERROR_MESSAGES.UNAUTHORIZED;
  }
  if (apiError.statusCode === 403) {
    return ERROR_MESSAGES.FORBIDDEN;
  }
  if (apiError.statusCode === 404) {
    return ERROR_MESSAGES.NOT_FOUND;
  }
  if (apiError.statusCode && apiError.statusCode >= 500) {
    return ERROR_MESSAGES.SERVER_ERROR;
  }

  return fallbackMessage;
}

function isNetworkError(err: unknown): boolean {
  const message = (err as Error)?.message?.toLowerCase() ?? "";
  const networkErrorSubstrings = [
    "failed to fetch",
    "network",
    "no response",
    "econnrefused",
    "timeout",
  ];

  return networkErrorSubstrings.some((substring) =>
    message.includes(substring),
  );
}

function containsTechnicalInfo(message: string): boolean {
  const technicalPatterns = [
    // HTTP method prefixes
    /\[POST\]/i,
    /\[GET\]/i,
    /\[PUT\]/i,
    /\[DELETE\]/i,
    // Network/server details
    /localhost/i,
    /127\.0\.0\.1/,
    /api\/v\d/,
    /statusCode/i,
    /ECONNREFUSED/,
    /stack trace/i,
    // class-validator style messages (field validation)
    /must be a/i,
    /must be an/i,
    /must be valid/i,
    /should not be empty/i,
    /is not allowed/i,
    /property .+ should/i,
    /each value in/i,
    /must contain/i,
    /must match/i,
  ];
  return technicalPatterns.some((pattern) => pattern.test(message));
}
