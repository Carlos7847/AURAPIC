import { ERROR_MESSAGES } from "~/constants";

import { useToken } from "./useToken";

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

export const useAuth = () => {
  const router = useRouter();
  const localePath = useLocalePath();

  // State
  const user = useState<User | null>("auth:user", () => null);

  // Use centralized token management
  const { accessToken, refreshToken, setTokens, clearTokens, refreshTokens } =
    useToken();

  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!user.value && !!accessToken.value);
  const isAdmin = computed(() => user.value?.role === "ADMIN");

  /**
   * Clear all auth state
   * @private
   */
  const clearAuthState = (): void => {
    user.value = null;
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
  function withLoadingAndError<TArgs extends unknown[], TReturn>(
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

  const api = useApi();

  async function register(data: RegisterData): Promise<void> {
    if (!data.email || !data.password || !data.fullName) {
      throw new Error("Todos los campos son obligatorios");
    }
    if (!data.email.includes("@")) {
      throw new Error("Email inválido");
    }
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

  async function login(credentials: LoginCredentials): Promise<void> {
    if (!credentials.email || !credentials.password) {
      throw new Error(ERROR_MESSAGES.LOGIN);
    }
    loading.value = true;
    error.value = null;

    try {
      // Get tokens from backend
      const tokens = await api.request<AuthTokens>("/auth/login", {
        method: "POST",
        body: credentials,
      });

      // Save tokens to state and storage
      setTokens(tokens.accessToken, tokens.refreshToken);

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
   * Refresh access token
   * Delegates to useToken singleton
   */
  async function refreshAccessToken(): Promise<boolean> {
    return await refreshTokens();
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

   * Initialize auth from storage (Cookies are auto-loaded by Nuxt)
   */
  async function initAuth(): Promise<void> {
    // If we have a token but no user profile, fetch it
    if (accessToken.value && !user.value) {
      try {
        await fetchUserProfile();
      } catch {
        // Token might be invalid
        clearAuthState();
      }
    }
  }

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
