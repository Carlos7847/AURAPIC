import type { Ref } from "vue";
import { ERROR_MESSAGES } from "~/constants";
import { mapErrorToUserMessage } from "~/utils/errorMapper";
import { MOCK_CREDIT_PACKAGES } from "~/__mocks__/payments";
// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface PaymentProvider {
  code: string;
  name: string;
  displayName: string;
  supportedCurrencies: string[];
  fees: number;
  isHealthy: boolean;
}

export interface PaymentTransaction {
  id: string;
  providerCode: string;
  amount: number;
  currency: string;
  status: string;
  description?: string;
  creditsAmount: number;
  packageId?: string;
  paymentMethodId?: string;
  paymentTypeId?: string;
  createdAt: string;
  approvedAt?: string;
  // Frontend-enriched fields (from package data)
  creditPackage?: {
    name: string;
    credits: number;
  };
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  currency: string;
  description?: string;
  active?: boolean;
  features?: readonly string[];
  metadata?: {
    popular?: boolean;
    discount?: number;
    badge?: string;
  };
}

export interface CreatePreferenceRequest {
  providerCode?: string;
  packageId: string;
  successUrl?: string;
  failureUrl?: string;
  pendingUrl?: string;
}

export interface CreatePreferenceResponse {
  preferenceId: string;
  initPoint: string;
  paymentId: string;
}

// ============================================================================
// COMPOSABLE
// ============================================================================

/**
 * Manage credit packages and payment preferences
 *
 * Handles fetching available payment providers, credit packages,
 * and creating payment preferences for checkout.
 *
 * @example
 * const { packages, fetchPackages, createPaymentPreference } = usePayments();
 *
 * onMounted(async () => {
 *   await fetchPackages();
 * });
 *
 * async function buyCredits(packageId: string) {
 *   const { initPoint } = await createPaymentPreference({ packageId });
 *   window.location.href = initPoint;
 * }
 */
export const usePayments = () => {
  const api = useApi();
  const localePath = useLocalePath();

  // State
  const providers: Ref<PaymentProvider[]> = useState(
    "payments:providers",
    () => [],
  );
  const packages: Ref<CreditPackage[]> = useState(
    "payments:packages",
    () => [],
  );
  const paymentHistory: Ref<PaymentTransaction[]> = useState(
    "payments:history",
    () => [],
  );
  const selectedPackage: Ref<CreditPackage | null> = useState(
    "payments:selected",
    () => null,
  );
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  // ============================================================================
  // PUBLIC METHODS
  // ============================================================================

  /**
   * Fetch available payment providers
   * KISS: Simple list retrieval
   */
  async function fetchProviders(): Promise<PaymentProvider[]> {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.request<{ providers: PaymentProvider[] }>(
        "/payments/providers",
      );
      providers.value = response.providers;
      return response.providers;
    } catch (err) {
      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.FETCH_PROVIDERS_FAILED,
      );
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Fetch available credit packages
   * Falls back to mock data in development if API fails
   */
  async function fetchPackages(): Promise<CreditPackage[]> {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.request<{ packages: CreditPackage[] }>(
        "/payments/packages",
      );

      if (response.packages.length === 0 && import.meta.dev) {
        console.warn(
          "[Payments] Empty API response. Using mock data (dev only).",
        );
        packages.value = MOCK_CREDIT_PACKAGES;
        return MOCK_CREDIT_PACKAGES;
      }

      packages.value = response.packages;
      return response.packages;
    } catch (err: unknown) {
      // Only use mock data in development mode
      if (import.meta.dev) {
        console.warn("[Payments] API failed. Using mock data (dev only).", err);
        packages.value = MOCK_CREDIT_PACKAGES;
        return MOCK_CREDIT_PACKAGES;
      }

      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.FETCH_PACKAGES_FAILED,
      );
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Create payment preference and get checkout URL
   *
   * This creates a Payment record in the backend (status: PENDING)
   * and generates a Mercado Pago preference URL for checkout.
   *
   * SECURITY: All payment validation happens server-side via webhook.
   * The frontend only initiates the preference creation.
   */
  async function createPaymentPreference(
    request: CreatePreferenceRequest,
  ): Promise<CreatePreferenceResponse> {
    loading.value = true;
    error.value = null;

    try {
      // Build callback URLs with defaults
      const baseUrl = window.location.origin;
      const payload = {
        providerCode: request.providerCode || "mercadopago",
        packageId: request.packageId,
        successUrl:
          request.successUrl || `${baseUrl}${localePath("/payment/success")}`,
        failureUrl:
          request.failureUrl || `${baseUrl}${localePath("/payment/failure")}`,
        pendingUrl:
          request.pendingUrl || `${baseUrl}${localePath("/payment/pending")}`,
      };

      const response = await api.request<CreatePreferenceResponse>(
        "/payments/create-preference",
        {
          method: "POST",
          body: payload, // api.request handles JSON stringify automatically if body is object
        },
      );

      return response;
    } catch (err) {
      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.CREATE_PREFERENCE_FAILED,
      );
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Redirect to payment checkout
   * Helper method to open Mercado Pago checkout
   */
  function redirectToCheckout(initPoint: string): void {
    window.location.href = initPoint;
  }

  /**
   * Fetch user payment history
   * @param limit - Number of items per page (default 20)
   * @param offset - Pagination offset (default 0)
   */
  async function fetchPaymentHistory(
    limit: number = 20,
    offset: number = 0,
  ): Promise<{ data: PaymentTransaction[]; total: number }> {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.request<{
        data: PaymentTransaction[];
        total: number;
      }>(`/payments?limit=${limit}&offset=${offset}`);

      paymentHistory.value = response.data;
      return response;
    } catch (err) {
      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.FETCH_HISTORY_FAILED,
      );
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Clear packages cache
   * Helper for forcing refresh
   */
  function clearPackages(): void {
    packages.value = [];
    selectedPackage.value = null;
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    // State (readonly to prevent external mutations)
    providers: readonly(providers),
    packages: readonly(packages),
    paymentHistory: readonly(paymentHistory),
    selectedPackage: readonly(selectedPackage),
    loading: readonly(loading),
    error: readonly(error),

    // Methods
    fetchProviders,
    fetchPackages,
    fetchPaymentHistory,
    createPaymentPreference,
    redirectToCheckout,
    clearPackages,
  };
};
