import { STORAGE_KEYS } from "~/constants";

let refreshPromise: Promise<boolean> | null = null;

export const useToken = () => {
  const config = useRuntimeConfig();

  const cookieOptions = {
    default: () => null,
    watch: true,
    secure: import.meta.env.PROD,
    sameSite: "lax" as const,
    maxAge: 7 * 24 * 60 * 60, // 7 days
  };

  const accessToken = useCookie<string | null>(
    STORAGE_KEYS.ACCESS_TOKEN,
    cookieOptions,
  );
  const refreshToken = useCookie<string | null>(
    STORAGE_KEYS.REFRESH_TOKEN,
    cookieOptions,
  );

  const setTokens = (newAccess: string, newRefresh: string) => {
    accessToken.value = newAccess;
    refreshToken.value = newRefresh;
  };

  const clearTokens = () => {
    accessToken.value = null;
    refreshToken.value = null;
  };

  // RT con singleton pattern example

  const refreshTokens = async (): Promise<boolean> => {
    if (!refreshToken.value) return false;

    // gives you existing promise if already refreshing
    if (refreshPromise) {
      return refreshPromise;
    }

    refreshPromise = (async () => {
      try {
        const response = await fetch(`${config.public.apiBase}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken: refreshToken.value }),
        });

        if (!response.ok) return false;

        const data = await response.json();
        setTokens(data.accessToken, data.refreshToken);
        return true;
      } catch (e) {
        console.error("[Token] Refresh failed", e);
        return false;
      } finally {
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  };

  return {
    accessToken,
    refreshToken,
    setTokens,
    clearTokens,
    refreshTokens,
  };
};
