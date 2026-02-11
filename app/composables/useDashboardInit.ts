/**
 * Composable that initializes dashboard-level services.
 *
 * Handles:
 * - Fetching the user profile on mount (ensures credits are loaded)
 * - Connecting/disconnecting the WebSocket for real-time credit updates
 * - Watching for credit update events to refresh the profile
 *
 * Should be called once at the layout level (`layouts/dashboard.vue`).
 */
export const useDashboardInit = (): void => {
  const { fetchUserProfile } = useAuth();
  const { connect, disconnect, creditsUpdated } = useCreditNotifications();

  onMounted(async () => {
    try {
      await fetchUserProfile();
    } catch (err) {
      console.error("[DashboardInit] Failed to fetch user profile:", err);
    }

    connect();
  });

  onUnmounted(() => {
    disconnect();
  });

  watch(creditsUpdated, async (updated) => {
    if (updated) {
      await fetchUserProfile();
    }
  });
};
