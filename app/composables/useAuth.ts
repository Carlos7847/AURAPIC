import type {
  User,
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
} from "~/types";

export const useAuth = () => {
  const config = useRuntimeConfig();
  const router = useRouter();
  const localePath = useLocalePath();

  // State
  const user = useState<User | null>("auth-user", () => null);
  const accessToken = useState<string | null>("auth-token", () => null);
  const refreshToken = useState<string | null>("auth-refresh", () => null);

  // Computed
  const isAuthenticated = computed(() => !!accessToken.value && !!user.value);
  const isEmailVerified = computed(() => !!user.value?.emailVerifiedAt);

  // Login
  async function login(credentials: LoginCredentials): Promise<void> {
    const response = await $fetch<AuthResponse>(
      `${config.public.apiBase}/auth/login`,
      {
        method: "POST",
        body: credentials,
      },
    );

    accessToken.value = response.accessToken;
    refreshToken.value = response.refreshToken;
    user.value = response.user;

    // Store in cookie for SSR
    const tokenCookie = useCookie("auth-token", {
      maxAge: 60 * 15, // 15 minutes
      secure: true,
      sameSite: "strict",
    });
    tokenCookie.value = response.accessToken;

    const refreshCookie = useCookie("auth-refresh", {
      maxAge: 60 * 60 * 24 * 7, // 7 days
      secure: true,
      sameSite: "strict",
    });
    refreshCookie.value = response.refreshToken;
  }

  // Register
  async function register(credentials: RegisterCredentials): Promise<void> {
    await $fetch(`${config.public.apiBase}/auth/register`, {
      method: "POST",
      body: credentials,
    });
    // After registration, user needs to verify email
  }

  // Logout
  async function logout(): Promise<void> {
    try {
      if (accessToken.value) {
        await $fetch(`${config.public.apiBase}/auth/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken.value}`,
          },
        });
      }
    } catch {
      // Ignore logout errors
    } finally {
      // Clear state
      user.value = null;
      accessToken.value = null;
      refreshToken.value = null;

      // Clear cookies
      const tokenCookie = useCookie("auth-token");
      const refreshCookie = useCookie("auth-refresh");
      tokenCookie.value = null;
      refreshCookie.value = null;

      // Redirect to login
      await router.push(localePath("/auth/login"));
    }
  }

  // Refresh access token
  async function refresh(): Promise<boolean> {
    if (!refreshToken.value) return false;

    try {
      const response = await $fetch<AuthResponse>(
        `${config.public.apiBase}/auth/refresh`,
        {
          method: "POST",
          body: { refreshToken: refreshToken.value },
        },
      );

      accessToken.value = response.accessToken;
      refreshToken.value = response.refreshToken;
      user.value = response.user;

      // Update cookies
      const tokenCookie = useCookie("auth-token", { maxAge: 60 * 15 });
      tokenCookie.value = response.accessToken;

      const refreshCookie = useCookie("auth-refresh", {
        maxAge: 60 * 60 * 24 * 7,
      });
      refreshCookie.value = response.refreshToken;

      return true;
    } catch {
      // Refresh failed, logout
      await logout();
      return false;
    }
  }

  // Fetch current user
  async function fetchUser(): Promise<void> {
    if (!accessToken.value) return;

    try {
      const response = await $fetch<User>(`${config.public.apiBase}/auth/me`, {
        headers: {
          Authorization: `Bearer ${accessToken.value}`,
        },
      });
      user.value = response;
    } catch {
      // Token invalid, try refresh
      const refreshed = await refresh();
      if (refreshed) {
        await fetchUser();
      }
    }
  }

  // Initialize from cookies (for SSR)
  function initFromCookies(): void {
    const tokenCookie = useCookie("auth-token");
    const refreshCookie = useCookie("auth-refresh");

    if (tokenCookie.value) {
      accessToken.value = tokenCookie.value;
    }
    if (refreshCookie.value) {
      refreshToken.value = refreshCookie.value;
    }
  }

  // Verify email
  async function verifyEmail(token: string): Promise<void> {
    await $fetch(`${config.public.apiBase}/auth/verify-email`, {
      method: "POST",
      body: { token },
    });
    // Refetch user to update status
    await fetchUser();
  }

  // Request password reset
  async function requestPasswordReset(email: string): Promise<void> {
    await $fetch(`${config.public.apiBase}/auth/forgot-password`, {
      method: "POST",
      body: { email },
    });
  }

  // Reset password
  async function resetPassword(token: string, password: string): Promise<void> {
    await $fetch(`${config.public.apiBase}/auth/reset-password`, {
      method: "POST",
      body: { token, password },
    });
  }

  return {
    // State
    user: readonly(user),
    accessToken: readonly(accessToken),

    // Computed
    isAuthenticated,
    isEmailVerified,

    // Methods
    login,
    register,
    logout,
    refresh,
    fetchUser,
    initFromCookies,
    verifyEmail,
    requestPasswordReset,
    resetPassword,
  };
};
