import { io, type Socket } from "socket.io-client";
import type { Ref } from "vue";
import { STORAGE_KEYS } from "~/constants";

export interface CreditUpdateEvent {
  userId: string;
  creditsAdded: number;
  newTotal: number;
  paymentId: string;
}

/**
 * WebSocket connection for real-time credit update notifications
 *
 * Connects to the /jobs namespace which emits 'credits:updated' events
 * when the background worker processes approved payments.
 *
 * @example
 * const { connect, disconnect, creditsUpdated, isConnected } = useCreditNotifications();
 *
 * onMounted(() => {
 *   connect();
 *   watch(creditsUpdated, (updated) => {
 *     if (updated) {
 *       console.log('Credits have been updated!');
 *     }
 *   });
 * });
 */
export const useCreditNotifications = () => {
  const { user } = useAuth();
  const config = useRuntimeConfig();

  // State
  const socket: Ref<Socket | null> = ref(null);
  const isConnected = ref(false);
  const creditsUpdated = ref(false);
  const latestUpdate: Ref<CreditUpdateEvent | null> = ref(null);
  const error: Ref<string | null> = ref(null);

  /**
   * Connect to WebSocket server
   */
  const connect = () => {
    try {
      // Get token from cookie (same as useAuth)
      const token = useCookie(STORAGE_KEYS.ACCESS_TOKEN).value;

      if (!token) {
        console.warn(
          "[CREDIT WS] No authentication token found - skipping connection",
        );
        error.value = "No authentication token found";
        return;
      }

      // Determine WebSocket URL based on environment
      const wsUrl = String(config.public.wsUrl || "ws://localhost:3001");

      // Connect to /jobs namespace (extended with credit notifications)
      socket.value = io(`${wsUrl}/jobs`, {
        auth: { token },
        transports: ["websocket"],
      });

      // Connection established
      socket.value.on("connect", () => {
        isConnected.value = true;
        error.value = null;
        console.log("OPEN - WebSocket connected for credit notifications");
      });

      // Connection lost
      socket.value.on("disconnect", () => {
        isConnected.value = false;
        console.log("CLOSE - WebSocket disconnected");
      });

      // LISTEN FOR CREDIT UPDATES
      socket.value.on("credits:updated", (event: CreditUpdateEvent) => {
        console.log("Credits updated via WebSocket:", event);

        // Verify this event is for the current user
        if (user.value && user.value.userId === event.userId) {
          // Store event - component will handle refreshing user data
          creditsUpdated.value = true;
          latestUpdate.value = event;
        }
      });

      // Handle errors
      socket.value.on("connect_error", (err) => {
        console.error("WebSocket connection error:", err);
        error.value = err.message;
      });

      socket.value.on("error", (err) => {
        console.error("WebSocket error:", err);
        error.value = err.message || "WebSocket error occurred";
      });
    } catch (err: unknown) {
      const errorObj = err as Error;
      console.error("Failed to initialize WebSocket:", errorObj);
      error.value = errorObj.message;
    }
  };

  /**
   * Disconnect from WebSocket server
   */
  const disconnect = () => {
    if (socket.value) {
      socket.value.disconnect();
      socket.value = null;
      isConnected.value = false;
      console.log("WebSocket disconnected manually");
    }
  };

  /**
   * Reset state (useful for testing or re-connecting)
   */
  const reset = () => {
    creditsUpdated.value = false;
    latestUpdate.value = null;
    error.value = null;
  };

  onUnmounted(() => {
    disconnect();
  });

  return {
    isConnected: readonly(isConnected),
    creditsUpdated: readonly(creditsUpdated),
    latestUpdate: readonly(latestUpdate),
    error: readonly(error),

    connect,
    disconnect,
    reset,
  };
};
