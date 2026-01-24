import type { Ref } from "vue";
import { STORAGE_KEYS, ERROR_MESSAGES } from "~/constants";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface User {
  userId: string;
  email: string;
  role: string;
  fullName?: string;
  credits?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  newPassword: string;
}

export interface ApiError extends Error {
  statusCode?: number;
  data?: unknown;
}

// ============================================================================
// MODULE-LEVEL VARIABLES (Singleton Pattern)
// ============================================================================

/**
 * Singleton promise for token refresh to prevent race conditions
 * When multiple concurrent requests get 401, they all share the same refresh attempt
 */
let refreshPromise: Promise<boolean> | null = null;

// ============================================================================
// COMPOSABLE
// ============================================================================

export const useAuth = () => {
  const config = useRuntimeConfig();
  const router = useRouter();
  const localePath = useLocalePath();

  // State
  const user = useState<User | null>("auth:user", () => null);
  const accessToken = useState<string | null>("auth:accessToken", () => null);
  const refreshToken = useState<string | null>("auth:refreshToken", () => null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!user.value && !!accessToken.value);
  const isAdmin = computed(() => user.value?.role === "ADMIN");

  /**
   * Store tokens in localStorage
   * @private
   */
  const storeTokens = (tokens: AuthTokens): void => {
    if (!process.client) return;

    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  };

  /**
   * Clear tokens from localStorage
   * @private
   */
  const clearTokens = (): void => {
    if (!process.client) return;

    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  };

  /**
   * Clear all auth state
   * @private
   */
  const clearAuthState = (): void => {
    user.value = null;
    accessToken.value = null;
    refreshToken.value = null;
    clearTokens();
  };

  /**
   * Get user display name with fallback to email username
   * @private
   */
  const getUserDisplayName = (profile: {
    fullName?: string;
    email: string;
  }): string => {
    return profile.fullName ?? profile.email.split("@")[0] ?? "No name";
  };

  /**
   * Higher-Order Function to wrap auth methods with loading/error handling
   * @private
   */
  function withLoadingAndError<TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>,
    errorMessage: string,
  ): (...args: TArgs) => Promise<TReturn> {
    return async (...args: TArgs): Promise<TReturn> => {
      loading.value = true;
      error.value = null;

      try {
        return await fn(...args);
      } catch (err) {
        const apiError = err as Error;
        error.value = apiError.message || errorMessage;
        throw err;
      } finally {
        loading.value = false;
      }
    };
  }

  // ============================================================================
  // API HELPER
  // ============================================================================

  const api = useApi();

  // ============================================================================
  // AUTH METHODS
  // ============================================================================

  /**
   * Register new user
   */
  async function register(data: RegisterData): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      await api.request<{ id: string; email: string }>("/auth/register", {
        method: "POST",
        body: data,
      });
    } catch (err) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.REGISTER;
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Login user
   */
  async function login(credentials: LoginCredentials): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      // Get tokens from backend
      const tokens = await api.request<AuthTokens>("/auth/login", {
        method: "POST",
        body: credentials,
      });

      // Save tokens to state and storage
      accessToken.value = tokens.accessToken;
      refreshToken.value = tokens.refreshToken;
      storeTokens(tokens);

      // Fetch user profile
      await fetchUserProfile();

      // Redirect to app
      await router.push(localePath("/app"));
    } catch (err) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.LOGIN;
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Logout user
   */
  async function logout(): Promise<void> {
    try {
      // Call backend logout endpoint
      if (refreshToken.value) {
        await api
          .request("/auth/logout", {
            method: "POST",
            body: { refreshToken: refreshToken.value },
          })
          .catch((err) => {
            console.warn(
              "[Logout] Failed to invalidate session on backend:",
              err,
            );
            // Continue with local logout anyway
          });
      }
    } finally {
      clearAuthState();
      await router.push(localePath("/"));
    }
  }

  /**
   * Refresh access token with singleton pattern to prevent race conditions
   * If a refresh is already in progress, subsequent calls will await the same promise
   */
  async function refreshAccessToken(): Promise<boolean> {
    if (!refreshToken.value) return false;

    // If refresh is already in progress, return existing promise
    if (refreshPromise) {
      console.log(
        "[Auth] Token refresh already in progress, reusing existing promise",
      );
      return refreshPromise;
    }

    // Create new refresh promise
    refreshPromise = (async () => {
      try {
        const response = await fetch(`${config.public.apiBase}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken: refreshToken.value }),
        });

        if (!response.ok) return false;

        const data = await response.json();

        // Update tokens
        accessToken.value = data.accessToken;
        refreshToken.value = data.refreshToken;

        // Update storage
        storeTokens(data);

        return true;
      } catch (err) {
        console.error("[Token Refresh Error]", err);
        return false;
      } finally {
        // Clear promise to allow future refreshes
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  }

  /**
   * Fetch current user profile
   */
  async function fetchUserProfile(): Promise<void> {
    try {
      const profile = await api.request<User>("/auth/profile");

      // Map backend response to user state
      user.value = {
        userId: profile.userId,
        email: profile.email,
        role: profile.role,
        fullName: getUserDisplayName(profile), // Use consolidated helper
        credits: profile.credits ?? 0,
      };
    } catch (err) {
      console.error("[Profile Fetch Error]", err);
      throw new Error(ERROR_MESSAGES.PROFILE_FETCH);
    }
  }

  /**
   * Verify email with token
   * Using HOF for DRY code
   */
  const verifyEmail = withLoadingAndError(async (token: string) => {
    await api.request<{ message: string }>("/auth/verify-email", {
      method: "POST",
      body: { token },
    });
  }, ERROR_MESSAGES.VERIFY_EMAIL);

  /**
   * Request password reset
   * Using HOF for DRY code
   */
  const forgotPassword = withLoadingAndError(
    async (data: ForgotPasswordData) => {
      await api.request<{ message: string }>("/auth/forgot-password", {
        method: "POST",
        body: data,
      });
    },
    ERROR_MESSAGES.FORGOT_PASSWORD,
  );

  /**
   * Reset password with token
   * Using HOF for DRY code
   */
  const resetPassword = withLoadingAndError(async (data: ResetPasswordData) => {
    await api.request<{ message: string }>("/auth/reset-password", {
      method: "POST",
      body: data,
    });
  }, ERROR_MESSAGES.RESET_PASSWORD);

  /**
   * Initialize auth from storage (for SSR/client hydration)
   */
  function initAuth(): void {
    if (!process.client) return;

    const storedAccessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    const storedRefreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);

    if (storedAccessToken && storedRefreshToken) {
      accessToken.value = storedAccessToken;
      refreshToken.value = storedRefreshToken;

      // Fetch user profile
      fetchUserProfile().catch(() => {
        // If fetch fails, clear tokens
        clearAuthState();
      });
    }
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    // State (readonly to prevent external mutations)
    user: readonly(user),
    accessToken: readonly(accessToken), // Export for useApi
    loading: readonly(loading),
    error: readonly(error),

    // Computed
    isAuthenticated,
    isAdmin,

    // Methods
    register,
    login,
    logout,
    verifyEmail,
    forgotPassword,
    resetPassword,
    refreshAccessToken,
    fetchUserProfile,
    initAuth,
  };
};
