/**
 * Composable for settings page logic: sessions management
 */

export interface SessionInfo {
  id: string;
  deviceInfo: string | null;
  ipAddress: string | null;
  lastActiveAt: string;
  createdAt: string;
  isCurrent: boolean;
}

export function useSettings() {
  const api = useApi();

  // Sessions state
  const sessions = ref<SessionInfo[]>([]);
  const isLoadingSessions = ref(false);
  const isRevokingSession = ref<string | null>(null);

  async function fetchSessions(): Promise<void> {
    isLoadingSessions.value = true;
    try {
      const response = await api.request<SessionInfo[]>("/auth/sessions", {
        method: "GET",
      });
      sessions.value = response ?? [];
    } catch (err) {
      console.error("Error fetching sessions:", err);
    } finally {
      isLoadingSessions.value = false;
    }
  }

  async function revokeSession(sessionId: string): Promise<void> {
    isRevokingSession.value = sessionId;
    try {
      await api.request(`/auth/sessions/${sessionId}`, {
        method: "DELETE",
      });
      sessions.value = sessions.value.filter((s) => s.id !== sessionId);
    } catch (err) {
      console.error("Error revoking session:", err);
    } finally {
      isRevokingSession.value = null;
    }
  }

  return {
    // State
    sessions,
    isLoadingSessions,
    isRevokingSession,
    // Actions
    fetchSessions,
    revokeSession,
  };
}
