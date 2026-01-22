import type { Ref } from "vue";

export interface User {
  id?: string;
  userId: string;
  email: string;
  role: string;
  // Optional/Computed fields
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

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export const useAuth = () => {
  const config = useRuntimeConfig();
  const router = useRouter();
  const localePath = useLocalePath();

  // State
  const user: Ref<User | null> = useState("auth:user", () => null);
  const accessToken: Ref<string | null> = useState(
    "auth:accessToken",
    () => null,
  );
  const refreshToken: Ref<string | null> = useState(
    "auth:refreshToken",
    () => null,
  );
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  // Computed
  const isAuthenticated = computed(() => !!user.value && !!accessToken.value);
  const isAdmin = computed(() => user.value?.role === "ADMIN");

  /**
   * API call helper with automatic token refresh
   */
  const apiCall = async <T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    // Add auth token if available
    if (accessToken.value) {
      headers.Authorization = `Bearer ${accessToken.value}`;
    }

    try {
      const response = await fetch(`${config.public.apiBase}${endpoint}`, {
        ...options,
        headers,
      });

      // Handle 401 - Try to refresh token
      if (response.status === 401 && refreshToken.value) {
        const refreshed = await refreshAccessToken();
        if (refreshed) {
          // Retry request with new token
          headers.Authorization = `Bearer ${accessToken.value}`;
          const retryResponse = await fetch(
            `${config.public.apiBase}${endpoint}`,
            {
              ...options,
              headers,
            },
          );

          if (!retryResponse.ok) {
            throw new Error("Request failed after token refresh");
          }

          return await retryResponse.json();
        } else {
          // Refresh failed, logout
          await logout();
          throw new Error("Session expired. Please login again.");
        }
      }

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => ({ message: "Unknown error" }));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (err: any) {
      console.error("API call error:", err);
      throw err;
    }
  };

  /**
   * Register new user
   */
  async function register(data: RegisterData): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      // Backend returns only { id, email }, NOT tokens
      await apiCall<{ id: string; email: string }>("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      });

      // We do NOT simulate login here anymore strictly adhering to backend flow.
      // The UI will handle the redirect.
    } catch (err: any) {
      error.value = err.message || "Error al crear cuenta";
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
      // Backend returns directly only tokens { accessToken, refreshToken }
      const response = await apiCall<AuthTokens>("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      // Save tokens first
      accessToken.value = response.accessToken;
      refreshToken.value = response.refreshToken;

      if (process.client) {
        localStorage.setItem("aurapic_access_token", response.accessToken);
        localStorage.setItem("aurapic_refresh_token", response.refreshToken);
      }

      // Now fetch user profile separately since login response doesn't include it
      await fetchUserProfile();

      // Redirect to app
      await router.push(localePath("/app"));
    } catch (err: any) {
      error.value = err.message || "Error al iniciar sesión";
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
      // Call backend logout endpoint (optional)
      if (accessToken.value) {
        await apiCall("/auth/logout", {
          method: "POST",
        }).catch(() => {
          // Ignore errors on logout
        });
      }
    } finally {
      // Clear state
      user.value = null;
      accessToken.value = null;
      refreshToken.value = null;

      // Clear localStorage
      if (process.client) {
        localStorage.removeItem("aurapic_access_token");
        localStorage.removeItem("aurapic_refresh_token");
      }

      // Redirect to home
      await router.push(localePath("/"));
    }
  }

  /**
   * Refresh access token
   */
  async function refreshAccessToken(): Promise<boolean> {
    if (!refreshToken.value) return false;

    try {
      const response = await fetch(`${config.public.apiBase}/auth/refresh`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken: refreshToken.value }),
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      accessToken.value = data.accessToken;

      // Update localStorage
      if (process.client) {
        localStorage.setItem("aurapic_access_token", data.accessToken);
      }

      return true;
    } catch (err) {
      console.error("Token refresh failed:", err);
      return false;
    }
  }

  /**
   * Fetch current user profile
   */
  async function fetchUserProfile(): Promise<void> {
    try {
      const profile = await apiCall<User>("/auth/profile");
      // Map backend fields to frontend model
      user.value = {
        ...profile,
        fullName: profile.email.split("@")[0], // Default name from email
        credits: 10, // Default credits until billing integration
        id: profile.userId,
      };
    } catch (err) {
      console.error("Failed to fetch user profile:", err);
      throw err;
    }
  }

  /**
   * Initialize auth from storage (for SSR/client hydration)
   */
  function initAuth(): void {
    if (process.client) {
      const storedAccessToken = localStorage.getItem("aurapic_access_token");
      const storedRefreshToken = localStorage.getItem("aurapic_refresh_token");

      if (storedAccessToken && storedRefreshToken) {
        accessToken.value = storedAccessToken;
        refreshToken.value = storedRefreshToken;

        // Fetch user profile
        fetchUserProfile().catch(() => {
          // If fetch fails, clear tokens
          logout();
        });
      }
    }
  }

  /**
   * Verify email with token
   */
  async function verifyEmail(token: string): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      await apiCall("/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ token }),
      });
    } catch (err: any) {
      error.value = err.message || "Error al verificar email";
      throw err;
    } finally {
      loading.value = false;
    }
  }

  return {
    // State
    user: readonly(user),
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
    refreshAccessToken,
    fetchUserProfile,
    initAuth,
    apiCall,
  };
};
