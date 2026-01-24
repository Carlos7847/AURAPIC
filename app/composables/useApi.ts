export const useApi = () => {
  const config = useRuntimeConfig();

  /**
   * Generic API request wrapper with auto-auth and refresh token logic
   */
  const request = async <T>(
    endpoint: string,
    options: any = {},
  ): Promise<T> => {
    // Get auth composable lazily to avoid circular dependencies
    const { accessToken, refreshAccessToken } = useAuth();

    // Prepare headers
    const getHeaders = () => {
      const h = new Headers(options.headers);
      h.set("Content-Type", "application/json");
      h.set("Accept", "application/json");
      if (accessToken.value) {
        h.set("Authorization", `Bearer ${accessToken.value}`);
      }
      return h;
    };

    const url = `${config.public.apiBase}${endpoint}`;

    try {
      // Execute request
      return (await $fetch<T>(url, {
        ...options,
        headers: getHeaders(),
      })) as T;
    } catch (err: any) {
      // Handle 401 Unauthorized - Attempt Token Refresh
      if (
        (err.statusCode === 401 || err.response?.status === 401) &&
        !options._retry
      ) {
        console.warn("[API] 401 Detected, attempting refresh...");

        // Prevent infinite loops with _retry flag
        const refreshed = await refreshAccessToken();

        if (refreshed) {
          console.log("[API] Refresh successful, retrying request...");
          // Recursive retry
          return await request<T>(endpoint, { ...options, _retry: true });
        }
      }

      // If not 401 or refresh failed, throw error
      // Enhance error object if needed, or rethrow raw
      throw err;
    }
  };

  // REST methods helpers
  return {
    request,
    get: <T>(url: string, opts?: any) =>
      request<T>(url, { ...opts, method: "GET" }),

    post: <T>(url: string, body: any, opts?: any) =>
      request<T>(url, { ...opts, method: "POST", body: JSON.stringify(body) }),

    put: <T>(url: string, body: any, opts?: any) =>
      request<T>(url, { ...opts, method: "PUT", body: JSON.stringify(body) }),

    patch: <T>(url: string, body: any, opts?: any) =>
      request<T>(url, { ...opts, method: "PATCH", body: JSON.stringify(body) }),

    delete: <T>(url: string, body?: any, opts?: any) =>
      request<T>(url, {
        ...opts,
        method: "DELETE",
        body: body ? JSON.stringify(body) : undefined,
      }),
  };
};
