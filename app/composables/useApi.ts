import { useToken } from "~/composables/useToken";
import type { NitroFetchOptions } from "nitropack";

export const useApi = () => {
  const config = useRuntimeConfig();
  const { accessToken, refreshTokens } = useToken();

  // request wrapper with auto-auth and refresh token logic
  const request = async <T>(
    endpoint: string,
    options: NitroFetchOptions<string> = {},
  ): Promise<T> => {
    const getHeaders = () => {
      const h = new Headers(options.headers as HeadersInit);
      h.set("Content-Type", "application/json");
      h.set("Accept", "application/json");
      if (accessToken.value) {
        h.set("Authorization", `Bearer ${accessToken.value}`);
      }
      return h;
    };

    const url = `${config.public.apiBase}${endpoint}`;

    try {
      return (await $fetch<T>(url, {
        ...options,
        headers: getHeaders(),
      })) as T;
    } catch (err: unknown) {
      // Handle 401 Unauthorized - Attempt Token Refresh
      const apiError = err as {
        statusCode?: number;
        response?: { status?: number };
      };
      const isUnauthorized =
        apiError.statusCode === 401 || apiError.response?.status === 401;

      const retryOptions = options as NitroFetchOptions<string> & {
        _retry?: boolean;
      };

      if (isUnauthorized && !retryOptions._retry) {
        console.warn("[API] 401 Detected, attempting refresh...");

        // singleton pattern from useToken and prevent infinite loops with _retry flag
        const refreshed = await refreshTokens();

        if (refreshed) {
          console.log("[API] Refresh successful, retrying request...");
          // Recursive retry with _retry flag
          return await request<T>(endpoint, {
            ...options,
            _retry: true,
          } as NitroFetchOptions<string>);
        }
      }

      // If not 401 or refresh failed
      throw err;
    }
  };

  // REST methods helpers
  return {
    request,
    get: <T>(url: string, opts?: NitroFetchOptions<string>) =>
      request<T>(url, { ...opts, method: "GET" }),

    post: <T>(
      url: string,
      body: Record<string, unknown> | BodyInit | null | undefined,
      opts?: NitroFetchOptions<string>,
    ) => request<T>(url, { ...opts, method: "POST", body }),

    put: <T>(
      url: string,
      body: Record<string, unknown> | BodyInit | null | undefined,
      opts?: NitroFetchOptions<string>,
    ) => request<T>(url, { ...opts, method: "PUT", body }),

    patch: <T>(
      url: string,
      body: Record<string, unknown> | BodyInit | null | undefined,
      opts?: NitroFetchOptions<string>,
    ) => request<T>(url, { ...opts, method: "PATCH", body }),

    delete: <T>(
      url: string,
      body?: Record<string, unknown> | BodyInit | null | undefined,
      opts?: NitroFetchOptions<string>,
    ) =>
      request<T>(url, {
        ...opts,
        method: "DELETE",
        body,
      }),
  };
};
