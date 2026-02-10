import { io, type Socket } from "socket.io-client";
import type { Ref } from "vue";
import { STORAGE_KEYS } from "~/constants";

export interface JobStatusEvent {
  jobId: string;
  userId: string;
  status: "COMPLETED" | "FAILED" | "PROCESSING" | "QUEUED";
  resultUrl?: string;
  errorMessage?: string;
}

/**
 * WebSocket connection for real-time job status notifications
 *
 * Connects to the /jobs namespace which emits 'job:status' events
 * when jobs change state (queued → processing → completed/failed).
 *
 * @example
 * const { connect, disconnect, jobUpdated, latestJob } = useJobNotifications();
 *
 * onMounted(() => {
 *   connect();
 *   watch(jobUpdated, (updated) => {
 *     if (updated && latestJob.value) {
 *       console.log('Job updated:', latestJob.value);
 *     }
 *   });
 * });
 */
export const useJobNotifications = () => {
  const { user } = useAuth();
  const config = useRuntimeConfig();

  // State
  const socket: Ref<Socket | null> = ref(null);
  const isConnected = ref(false);
  const jobUpdated = ref(false);
  const latestJob: Ref<JobStatusEvent | null> = ref(null);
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
          "[JOB WS] No authentication token found - skipping connection",
        );
        error.value = "No authentication token found";
        return;
      }

      // Determine WebSocket URL based on environment
      const wsUrl = String(config.public.wsUrl || "ws://localhost:3001");

      // Connect to /jobs namespace
      socket.value = io(`${wsUrl}/jobs`, {
        auth: { token },
        transports: ["websocket"],
      });

      // Connection established
      socket.value.on("connect", () => {
        isConnected.value = true;
        error.value = null;
        console.log("[JOB WS] Connected to /jobs namespace");
      });

      // Connection lost
      socket.value.on("disconnect", () => {
        isConnected.value = false;
        console.log("[JOB WS] Disconnected");
      });

      // LISTEN FOR JOB STATUS UPDATES
      socket.value.on("job:status", (event: JobStatusEvent) => {
        console.log("[JOB WS] Job status updated:", event);

        // Verify this event is for the current user
        if (user.value && user.value.userId === event.userId) {
          // Store event - component will handle updating job list
          jobUpdated.value = true;
          latestJob.value = event;
        }
      });

      // Handle errors
      socket.value.on("connect_error", (err) => {
        console.error("[JOB WS] Connection error:", err);
        error.value = err.message;
      });

      socket.value.on("error", (err) => {
        console.error("[JOB WS] Error:", err);
        error.value = err.message || "WebSocket error occurred";
      });
    } catch (err: unknown) {
      const errorObj = err as Error;
      console.error("[JOB WS] Failed to initialize:", errorObj);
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
      console.log("[JOB WS] Disconnected manually");
    }
  };

  /**
   * Reset state (useful for testing or re-connecting)
   */
  const reset = () => {
    jobUpdated.value = false;
    latestJob.value = null;
    error.value = null;
  };

  onUnmounted(() => {
    disconnect();
  });

  return {
    isConnected: readonly(isConnected),
    jobUpdated: readonly(jobUpdated),
    latestJob: readonly(latestJob),
    error: readonly(error),

    connect,
    disconnect,
    reset,
  };
};
