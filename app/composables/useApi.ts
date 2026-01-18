export const useApi = () => {
  const config = useRuntimeConfig();
  const { accessToken, refresh, logout } = useAuth();

  // Create a configured fetch instance
  const $api = $fetch.create({
    baseURL: config.public.apiBase,

    async onRequest({ options }) {
      // Add auth header if token exists
      if (accessToken.value) {
        const headers = new Headers(options.headers);
        headers.set("Authorization", `Bearer ${accessToken.value}`);
        options.headers = headers;
      }
    },

    async onResponseError({ response }) {
      // Handle 401 Unauthorized - try to refresh token
      if (response.status === 401) {
        const refreshed = await refresh();
        if (!refreshed) {
          await logout();
        }
        // Note: The original request is not automatically retried
        // The calling code should handle this case
      }
    },
  });

  return { $api };
};
