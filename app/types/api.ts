/**
 * Shared API types used across composables
 * Centralized to avoid duplication
 */

export interface ApiError extends Error {
  statusCode?: number;
  data?: ApiErrorResponse;
  response?: { status?: number };
}

export interface ApiErrorResponse {
  message?: string;
  error?: string;
  statusCode?: number;
}

/**
 * Type guard for ApiError
 * Validates that an unknown error has API error structure
 */
export function isApiError(err: unknown): err is ApiError {
  return (
    err !== null &&
    typeof err === "object" &&
    ("statusCode" in err || "response" in err || "data" in err)
  );
}

/**
 * HTTP response with pagination
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}
