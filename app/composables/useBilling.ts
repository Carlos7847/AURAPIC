import type { Ref } from "vue";
import { ERROR_MESSAGES } from "~/constants";
import { withAsyncState } from "~/utils/withAsyncState";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface BillingSubscription {
  id: string;
  userId?: string;
  plan: string;
  status: string;
  creditsRemaining: number;
  currentPeriodEnd: string | null;
  planName?: string;
  planType?: "free" | "starter" | "pro" | "business";
  renewsAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ============================================================================
// COMPOSABLE
// ============================================================================

/**
 * Manage user billing and subscription information
 *
 * @example
 * const { subscription, refresh } = useBilling();
 * onMounted(() => refresh());
 */
export const useBilling = () => {
  const api = useApi();

  // State
  const subscription: Ref<BillingSubscription | null> = useState(
    "billing:subscription",
    () => null,
  );
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  // ============================================================================
  // PUBLIC METHODS (using withAsyncState HOF)
  // ============================================================================

  /**
   * Fetch current user's billing/subscription info
   * Note: Uses withAsyncState HOF to eliminate boilerplate
   */
  const fetchSubscription = withAsyncState(
    async (): Promise<BillingSubscription> => {
      const response = await api.request<BillingSubscription>(
        "/billing/subscription",
      );
      subscription.value = response;
      return response;
    },
    { loading, error },
    ERROR_MESSAGES.FETCH_SUBSCRIPTION_FAILED,
  );

  function clearSubscription(): void {
    subscription.value = null;
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    subscription: readonly(subscription),
    loading: readonly(loading),
    error: readonly(error),

    fetchSubscription,
    refresh: fetchSubscription,
    clearSubscription,
  };
};
